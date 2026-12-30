/* ==================== Kunst og håndverk 3. trinn: fra naturen, bilder med dybde ====================
   Planen med kapitler, rekkefølge og mål ligger i plan/kunst-3.js. Fakta om materialer og teknikker følger tegnefilene (tegn/handverk.js, design.js, kunst.js). */
{
/* ---------- Hjelpere (de samme står i alle filene for kunst og håndverk på 3. trinn) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |.
   Bildekoder: v:sag (verktøy) · s:never (materiale) · t:tove:2 (steg i en teknikk) · r:kniv (trygt) · f:kniv (farlig) · g:tine (gjenstand) · h:lavvo (bygg) · d:tak_sal (bygningsdel) · p:hund (piktogram)
   x:hund (forbudsskilt) · o:gresk (ornament) · m:fugl (motiv) · j:tapp (skjøt) · u:barn (utsnitt) · k:ramme:fyr (komposisjon) · op:jeans:til · rep:sokk:for · dr:sari (drakt) · w:bolgen (kunstverk) · eller et navn i FIG.
   En ting med bilde skrives «never @ s:never». «@ s:never» er bare bildet.
   Spørsmål:  grad # spørsmål # svar # feil|feil >> hvorfor det er feil|feil # forklaring # hint # bildekode
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Ting:      kurvnummer # ting # hvorfor den hører til der */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {};
// Ekte kunstverk uten tittel, med en nøytral tekst for skjermlesere så svaret ikke røpes
const VERK = (id, b, o = {}) => F.kunstverk(id, { liten: !!b && b < 200, maks: b || 320, alt: "Et kunstverk", ...o });
const figur = (f, b) => { if (!f) return undefined; const [k, id, d] = f.split(":").map(q => q.trim()), a = { alt: "Tegning", ...(b ? { b } : {}) }; if (id === undefined) return FIG[k](b);
  return { v: () => F.verktoy(id, { b: b || 130 }), s: () => F.stoffprove(id, { b: b || 130, alt: "Et materiale" }), t: () => F.teknikk(id, +d, { b: b || 300, nr: false, alt: "Et steg i arbeidet" }), r: () => F.trygg(id, true, { b: b || 300, alt: "Slik gjør du det trygt" }), f: () => F.trygg(id, false, { b: b || 300, alt: "Noe her er farlig" }), g: () => F.gjenstand(id, a), h: () => F.bygg(id, { b: b || 230, alt: "Et bygg" }), d: () => F.bygningsdel(id, a), p: () => F.piktogram([id], { slag: "skilt" }), x: () => F.piktogram([id], { slag: "forbud" }), o: () => F.ornament(id, { alt: "Et mønster" }), m: () => F.motiv(id), j: () => F.treskjot(id, { b: b || 240, vis: d || "fra", alt: "To trebiter som skal settes sammen" }), u: () => F.utsnitt(id), k: () => F.komposisjon(id, d || "fyr"), op: () => F.oppsirkulert(id, { vis: d || "begge", ...a }), rep: () => F.reparasjon(id, d || "for", a), dr: () => F.drakt(id, a), w: () => VERK(id, b) }[k](); };
const ord = s => s.split("@")[0].trim();
const X = (s, b = 120) => { const [t, f] = s.split("@").map(x => x.trim()); return f ? (t ? { f: figur(f, b), t } : { f: figur(f, b) }) : t; };
const Xs = (l, b) => l.map(x => X(x, b));
// Flere figurer side om side, med tekst under: rad([["v:sag", "sag"], …])
const rad = (l, b = 120) => `<div style="display:flex;flex-wrap:wrap;gap:10px 16px;justify-content:center;align-items:flex-end">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center;font-weight:700;font-size:16px;line-height:1.25">${f[0] === "<" ? f : figur(f, b)}${t ? `<div>${escT(t)}</div>` : ""}</div>`).join("")}</div>`;
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => { const f = D(feil).map(x => x.split(">>").map(y => y.trim())); return { n: +n, sp, svar, feil: f.map(x => x[0]), hvis: Object.fromEntries(f.filter(x => x[1])), los, hint, fig }; });
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const lesT = s => R(s).map(([k, t, h]) => [t, +k, h]);
// ---------- Oppgavene: hver av disse gir en funksjon (n, r) => oppgave ----------
const spm = (Q, hint) => (n, r) => { const q = r.av(Q.filter(x => x.n === n)), f = r.trekk(q.feil, 3), h = Object.fromEntries(f.filter(x => q.hvis[x]).map(x => [x, q.hvis[x]])); return { type: "valg", sp: q.sp, svar: X(q.svar), feil: Xs(f), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, ...(Object.keys(h).length ? { hvis: h } : {}) }; };
const sant = (S, hint, sp = "Hvilke setninger er sanne?") => (n, r) => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
const sort = (sp, kurver, T0, antall, hint, b = 84) => (n, r) => { const br = r.bland(kurver.map((_, i) => i)), m = typeof antall === "function" ? antall(n) : antall, ut = kurver.flatMap((_, i) => r.trekk(T0.filter(t => t[1] === i), 1)); for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t); return { type: "sorter", sp, kurver: br.map(i => kurver[i]), ting: r.bland(ut).map(t => [X(t[0], b), br.indexOf(t[1])]), hint, losning: kurver.map((k, i) => { const l = ut.filter(t => t[1] === i).map(t => ord(t[0])); return `**${k}:** ${l.some(x => /[.!?]$/.test(x)) ? l.join(" ") : og(l) + "."}`; }).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") }; };
const parO = (sp, L, antall, hint, b = 100) => (n, r) => { const l = []; for (const x of r.bland(L)) if (l.length < (typeof antall === "function" ? antall(n) : antall) && !l.some(y => y[0] === x[0] || y[1] === x[1])) l.push(x); return { type: "par", sp, par: l.map(([a, c]) => [X(a, b), X(c, b)]), hint, losning: l.map(([a, c, h]) => h || `${stor1(ord(a) || "Bildet")}: ${pkt(ord(c))}`).join("\n") }; };
// Steg i en teknikk: [id, navn, korte setninger (én til hvert bilde i F.teknikk(id)), laveste grad, 1 = rekkefølgen er ikke fast]
const steg = (LL, hint = "Tenk: hva må være ferdig før du kan gjøre det neste?") => (n, r) => { const [id, navn, L, , fri] = r.av(LL.filter(x => (x[3] || 1) <= n)), i = r.hel(0, L.length - 1), slag = n === 1 || fri ? r.av(["bilde", "tekst"]) : n === 2 ? r.av(["bilde", "rekke", "neste"]) : r.av(["rekke", "rekke", "neste", "for"]), los = `${stor1(navn)}, steg for steg:\n` + L.map((x, j) => `${j + 1}. ${x}`).join("\n");
  if (slag === "bilde") return { type: "valg", sp: `Hvilket bilde passer til dette?\n«${L[i]}»`, svar: { f: figur(`t:${id}:${i + 1}`, 160) }, feil: L.map((_, j) => j).filter(j => j !== i).map(j => ({ f: figur(`t:${id}:${j + 1}`, 160) })), hint: "Se på hendene og redskapene.", losning: los };
  if (slag === "tekst") return { type: "valg", sp: "Hva skjer på bildet?", fig: figur(`t:${id}:${i + 1}`), svar: L[i], feil: L.filter((_, j) => j !== i), hint: "Se på hendene og redskapene.", losning: los };
  if (slag === "rekke") return { type: "rekke", sp: `${stor1(navn)}: sett ${n < 4 ? "bildene" : "stegene"} i riktig rekkefølge.`, svar: L.map((x, j) => n < 3 ? { f: figur(`t:${id}:${j + 1}`, 150), t: x } : n === 3 ? { f: figur(`t:${id}:${j + 1}`, 170) } : x), hint, losning: los };
  const j = slag === "for" ? r.hel(1, L.length - 1) : r.hel(0, L.length - 2), k = slag === "for" ? j - 1 : j + 1; return { type: "valg", sp: slag === "for" ? `${stor1(navn)}. Hva gjorde du rett før dette?\n«${L[j]}»` : `${stor1(navn)}. Nå har du gjort dette:\n«${L[j]}»\nHva er neste steg?`, fig: n < 4 ? figur(`t:${id}:${j + 1}`) : undefined, svar: L[k], feil: L.filter((_, q) => q !== j && q !== k), hint, losning: los }; };
// En plan der ett eller to steg er gale. P = [[navn, [riktige steg i rekkefølge]]], G = [[galt steg, hvorfor]]
const feilO = (P, G, hint) => (n, r) => { const [navn, l] = r.av(P), g = r.trekk(G, n > 4 ? 2 : 1), ut = r.trekk(l.map((_, i) => i), 4).sort((a, b) => a - b).map(i => l[i]); g.forEach(x => ut.splice(r.hel(0, ut.length), 0, x[0])); return { type: "merk", sp: `${navn} Trykk på ${g.length > 1 ? "de to setningene som er gale" : "setningen som er gal"}.`, biter: ut, svar: g.map(x => ut.indexOf(x[0])).sort((a, b) => a - b), hint, losning: g.map(x => `«${x[0]}» er galt. ${x[1]}`).join("\n") }; };
const rekkeO = (L, hint) => (n, r) => { const [, sp, l, h] = r.av(L.filter(x => Math.abs(x[0] - n) < 2)); return { type: "rekke", sp, svar: Xs(l, 120), hint: h || hint, losning: l.map((x, i) => `${i + 1}. ${ord(x)}`).join("\n") }; };
const trykkO = L => (n, r) => { const [, bilde, del, sp, los, hint, blant] = r.av(L.filter(x => Math.abs(x[0] - n) < 2)); return { type: "trykk", sp, bilde, svar: del, ...(blant ? { blant } : {}), losning: los, hint }; };
const tegnO = L => (n, r) => { const [, sp, sjekk, los, o] = r.av(L.filter(x => Math.abs(x[0] - n) < 2)); return { type: "tegnfelt", sp, sjekk, losning: los, ...o }; };
const raskO = L => (r, n) => { const [q, s, nok] = r.av(L); return { q, svar: s, feil: r.trekk([...new Set(L.filter(x => x[1] !== s && (!nok || x[2] === nok)).map(x => x[1]))], 3) }; };
// Hvilke slags oppgaver som trekkes på hver grad
const velg = o => (n, r) => r.av(o[n])(n, r);
const NAVN = ["Amina", "Jonas", "Sara", "Emil", "Leila", "Oskar", "Nora", "Yusuf", "Ida", "Tobias", "Mei", "Elias", "Fatima", "Henrik", "Aslak", "Zofia", "Ravi", "Tiril", "Adam", "Hanna"];

/* ================= MATERIALER FRA NATUREN ================= */
const MA_FRA = [["never", "barken på bjørk"], ["horn", "geviret til reinen"], ["skinn", "huden til dyr"], ["raaull", "pelsen til sauen"], ["vier", "unge greiner av selje og vier"], ["siv", "planter ved vannet"], ["bein", "knokler fra dyr"], ["leirevaat", "svært fint slitt stein"], ["gran", "stammen på grantrær"], ["skjell", "dyr i sjøen"], ["lin", "stengler på en plante"], ["bomull", "frøhår på en plante"], ["kongle", "gran og furu"], ["silke", "tråden til en larve"]];
const MNAVN = k => F.STOFF[k].navn;
const MA_Q = lesQ(`
1 # Hvilket tre har hvit bark? # bjørk # gran|furu|eik # Den ytterste barken på bjørk heter never. # Tenk på et tre med hvit stamme og svarte flekker.
1 # Hva heter den ytterste, tynne barken på bjørk? # never # skinn|lær|siv # Never kan flettes, sys og brukes på tak. # Den rimer på «lever».
1 # Hvor kommer ull fra? # @ s:raaull;sauer # planter|fjellet|havet # Sauen klippes, og ulla vokser ut igjen. # Det er pelsen til et dyr.
1 # Hvilket av disse kommer fra et dyr? # @ s:skinn # @ s:furu|@ s:siv|@ s:never # Skinn er huden til dyr. De andre er planter. # De andre har vokst i skogen eller ved vannet.
1 # Hvilket av disse kommer fra et tre? # @ s:never # @ s:raaull|@ s:horn|@ s:skjell # Never er barken på bjørk. # Hva har bark?
1 # Hva er et naturmateriale? # noe vi finner i naturen # noe som er laget av plast|noe vi skrur sammen|noe vi laster ned # Tre, bark, ull, horn, stein og leire er naturmaterialer. # Ordet forteller det nesten selv.
2 # Hvorfor er never fint under et torvtak? # Never slipper ikke vann gjennom. # Never er tungt som stein.|Never lukter vondt for fugler.|Never er mykt som ull. # Neveren holder regnet ute, og torva holder neveren på plass. # Hva må et tak stoppe?
2 # Når er greiner av vier lettest å flette? # når de er bløtlagt # når de er tørre og gamle|når de er frosne|når de er brent # Vann gjør greinene myke, så de bøyer seg uten å knekke. # Hva skjer med en tørr kvist når du bøyer den?
2 # Hvilket materiale er varmest i en vott? # ull # never|skjell|horn # Ull holder på luft, og lufta holder på varmen. # Det er mykt og krøllete.
2 # Hva kan du trygt ta med hjem fra skogen uten å spørre? # kongler på bakken # barken på et levende tre|greiner du brekker av|et ungt tre med rot # Bark og greiner på levende trær må du spørre grunneieren om. # Hva har treet allerede sluppet?
2 # Hvorfor tar vi ikke never av et tilfeldig tre? # Treet kan bli skadet, og noen eier det. # Never vokser ut igjen på én dag.|Never er farlig å ta på.|Never finnes bare i butikken. # Bruk never fra trær som er felt, eller spør den som eier skogen. # Hva er barken for treet?
2 # Hva skjer med geviret til reinen hvert år? # Det faller av og vokser ut igjen. # Det blir til bein og faller aldri av.|Det blir litt tyngre hvert eneste år.|Det blir mykt og kan klippes som ull. # Reinen feller geviret, så folk kan bruke det uten å skade dyret. # Er det det samme geviret hele livet?
3 # Du skal lage en eske til knekkebrød. Hvorfor passer never? # Den er lett, bøyelig og tåler fukt. # Den er gjennomsiktig som glass.|Den er tung og kald som stål.|Den smelter hvis du bretter den. # Never kan brettes og sys uten å brekke når den er god og fersk. # Hva må en eske kunne?
3 # Hvorfor er skaftet på en øks av bjørk og ikke av gran? # Bjørk er hardere og seigere. # Bjørk er mykere.|Bjørk kan ikke ta fyr.|Bjørk er lettere å få tak i ved sjøen. # Et skaft må tåle mange slag uten å knekke. # Hva må skaftet tåle?
3 # Hva er lin? # tråder fra stengelen på en plante # ull fra en geit som bor på fjellet|den innerste barken på en gran|tynn plast som er trukket ut # Stenglene bløtes og bankes, og så kan fibrene spinnes. # Duker og skjorter kan være av lin. Det vokser i en åker.
3 # Hvorfor er horn godt til knapper og knivskaft? # Det er hardt og tåler slit. # Det er mykt som smør.|Det er gjennomsiktig.|Det løser seg opp i vann. # Horn er tett ytterst og kan pusses blankt. # Hva må en knapp tåle?
3 # Hva er forskjellen på skinn og lær? # Lær er skinn som er garvet så det varer. # Lær er vevd av bomullstråd.|Skinn er mye nyere enn lær.|De er fra to ulike planter. # Garving gjør at huden ikke råtner. Mange sier skinn om begge deler. # Hva må til for at huden skal holde seg?
3 # En planke brekker lettest når fibrene går på tvers av den. Hvorfor? # Da er det ingen lange fibre som holder. # Da er planken alltid våt og tung.|Da blir planken lengre for hvert år.|Da er planken laget av gammel stein. # Lange fibre på langs holder som tau. # Tenk på en bunt med spagetti.
4 # Du skal lage en båt som flyter. Hva velger du? # et stykke bark # en flat stein|et stykke våt leire|en lang jernspiker # Tre og bark er lettere enn vann. # Hva flyter i vannet?
4 # Hvorfor kan vi kalle tre et fornybart materiale? # Nye trær vokser opp. # Tre varer evig uten stell.|Tre er laget av olje.|Tre ruster ikke. # Planter vi nye og hogger passe mye, tar ikke skogen slutt. # Hva skjer der et tre er hogd?
4 # To kurver er like, men den ene er av vier og den andre av plast. Hva er sant? # Den av vier kan råtne og bli til jord. # Den av plast er flettet av trerøtter.|Begge er laget av huden til et dyr.|Den av vier varer alltid lengst. # Plast brytes svært sakte ned i naturen. # Hva skjer med en grein som ligger lenge på bakken?
4 # Hvorfor er en skje oftere av bjørk enn av furu? # Furu kan sette smak og har harpiks. # Bjørk vokser fortere i sjøen.|Furu er for hard til å skjære i.|Bjørk er alltid billigst. # Bjørk er tett og hard og gir lite smak. # Hva skal skjeen være i?
4 # Hvorfor laget folk ofte ting av det som fantes like ved? # Det var tungt og dyrt å frakte ting langt. # Det var forbudt å gå ut av bygda.|Alt langt borte var laget av plast.|De kunne bare lage én eneste ting. # Ved kysten brukte man det man fant der, og i skogen brukte man tre og bark. # Tenk på en tid uten lastebiler.
4 # Du skal flette, men sivet knekker. Hva gjør du? # legger det i vann en god stund # tørker det i ovnen|bruker mye mer kraft|maler det først # Fuktig siv bøyer seg uten å brekke. # Hva gjør planter myke?
5 # Du skal lage en paraply av naturmaterialer. Hva passer best til taket? # never sydd sammen # løs, kardet ull|tørt siv med hull mellom|bomull rett fra planten # Never er vanntett. Ull og siv slipper gjennom vann. # Hva må den stoppe?
5 # Hva passer minst til en tallerken som skal vaskes hver dag? # tovet ull # tett bjørk|glasert leire|bein # Ulla suger vann og fett og blir aldri helt ren. # Hvilket suger mest?
5 # «Alt fra naturen er bra for naturen, så da kan vi ta så mye vi vil.» Hva er galt med det? # Tar vi for mye, rekker det ikke å vokse ut igjen. # Naturmaterialer finnes ikke lenger.|Bare plast kommer fra naturen.|Trær vokser ut på én eneste dag. # Ta litt, spør først, og bruk alt du tar. # Hvor fort vokser et tre?
5 # Hvorfor er et tau av bast laget av mange tynne tråder? # Mange tråder deler på vekten. # Én tynn tråd er alltid sterkest.|Tynne tråder er tyngre.|Bast kan ikke tvinnes. # Bast er hinnen under barken, særlig på lind. Tvinnet sammen blir trådene sterke. # Hva er lettest å slite av: én eller mange?
5 # En kniv har skaft av bjørk, never og horn. Hvorfor bruke flere slag? # Hvert materiale har sin egen styrke. # Da blir kniven alltid billigere.|Da trenger den ikke slire.|Fordi ett materiale er forbudt. # Never gir godt grep, bjørk er seig, og horn er hardt i endene. # Hva er hvert av dem bra til?
5 # En skål av fersk bjørk ble oval etter noen uker. Hva har skjedd? # Veden krympet mer den ene veien. # Veden vokste videre i skåla.|Fibrene ble borte av lufta.|Skåla smeltet av varme hender. # Tre krymper mest på tvers av fibrene når det tørker. # Hva skjer når fersk ved tørker?
`.replace("@ s:raaull;sauer", "fra sauer").replace("# planter|fjellet|havet # Sauen", "# fra planter|fra fjellet|fra havet # Sauen"));
const MA_S = lesS(`
1 # Never er bark fra bjørk. # Never er bark fra gran.
1 # Ull kommer fra sau. # Ull kommer fra siv.
1 # Skinn kommer fra dyr. # Skinn kommer fra trær.
2 # Never stopper vann. # Never suger opp vann som en svamp.
2 # Våte viergreiner er lette å bøye. # Tørre viergreiner er lettest å bøye.
2 # Reinen får nytt gevir hvert år. # Reinen har det samme geviret hele livet.
3 # Bjørk er hardere enn gran. # Gran er hardere enn bjørk.
3 # Horn kan pusses blankt. # Horn kan vevs som tråd.
3 # Lin kommer fra en plante. # Lin kommer fra en sau.
4 # Tre kan vokse på nytt. # Plast kan vokse på nytt.
4 # Spør grunneieren før du tar bark. # Bark kan du alltid ta uten å spørre.
5 # Mange tynne tråder sammen er sterke. # Én tynn tråd er sterkere enn mange.
5 # Tre krymper når det tørker. # Tre vokser når det tørker.
`);
const MA_T = lesT(`
0 # never @ s:never
0 # siv @ s:siv
0 # vier @ s:vier
0 # furu @ s:furu
0 # kongler @ s:kongle
0 # lin @ s:lin
0 # bomull @ s:bomull
1 # horn @ s:horn
1 # skinn @ s:skinn
1 # ull @ s:raaull
1 # bein @ s:bein
1 # skjell @ s:skjell
1 # silke @ s:silke
2 # stein @ s:stein
2 # leire @ s:leirevaat
2 # glass @ s:glass # Glass smeltes av sand.
2 # kobber @ s:kobber # Kobber kommer fra stein i fjellet.
`);
const MA_VALG = [["en sekk som holder vannet ute", "never", ["garn", "bomull", "leirevaat"], "Never er lett og vanntett."], ["et varmt teppe", "tovet", ["never", "skjell", "stein"], "Ull holder på luft og varme."], ["en liten kniv til å åpne brev, uten metall", "horn", ["raaull", "siv", "skinn"], "Horn er hardt og kan pusses tynt og glatt."], ["en flettet kurv", "vier", ["stein", "horn", "leirevaat"], "Myke greiner kan bøyes rundt hverandre."], ["sko som bøyer seg med foten", "skinn", ["stein", "horn", "glass"], "Skinn er seigt og bøyelig."], ["en skål du brenner i ovnen", "leirevaat", ["never", "raaull", "siv"], "Leire blir hard når den brennes."], ["en skje til gryta", "bjork", ["raaull", "siv", "skinn"], "Bjørk er hard og tåler varme og vann en stund."], ["en myk ball", "kardet", ["horn", "stein", "never"], "Kardet ull kan toves til en ball."], ["et sterkt skaft til en hammer", "bjork", ["never", "raaull", "kongle"], "Bjørk er seig og tåler slag."], ["små, blanke knapper", "skjell", ["raaull", "siv", "leirevaat"], "Skjell er hardt og blankt inni."]];
const velgmat = (n, r) => { const [t, k, f, l] = r.av(MA_VALG); return { type: "valg", sp: `Hva passer best til ${t}?`, svar: X(`${MNAVN(k)} @ s:${k}`), feil: r.trekk(f, n < 3 ? 2 : 3).map(x => X(`${MNAVN(x)} @ s:${x}`)), hint: "Hva må tingen tåle eller kunne?", losning: l }; };
const fibersim = (n, r) => { const last = r.av([55, 60, 70, 80, 90]), hvem = r.av(NAVN); return { type: "sim", sp: r.av([`Hvordan får ${hvem} planken til å knekke? Still på modellen til den ryker.`, "Finn ut når en planke brekker lett. Prøv begge retningene."]), sim: "fibre", start: { fiber: "langs", last: r.av([0, 20, 40]) }, maal: { knakk: 1 }, riktige: { fiber: "tvers", last }, hint: "Prøv begge knappene, og trykk hardere og hardere.", losning: "Planken knekker når fibrene går **på tvers** og du trykker hardt. Går fibrene på langs, bøyer den seg bare. Derfor går fibrene alltid på langs i en god planke." }; };
ferdighet({
  id: "kh3-materialer", fag: "kunst", trinn: 3, kap: "Fra naturen", navn: "Materialer fra naturen", ikon: "🌲", om: "Tre, bark, horn, skinn og ull: hvor det kommer fra, og hva det er godt til.",
  forklar: () => [
    { t: "Før det fantes plast, laget folk nesten alt av det de fant i naturen. Mye lages slik i dag også.", f: rad([["s:never", "never"], ["s:horn", "horn"], ["s:skinn", "skinn"], ["s:raaull", "ull"]], 100) },
    { t: "Noe kommer fra **planter**: tre, never, siv, vier, lin og bomull. **Never** er den ytterste barken på bjørk. Den er tynn og seig, og den slipper ikke vann gjennom.", f: rad([["s:never", "never"], ["s:vier", "vier"], ["s:siv", "siv"]], 110) },
    { t: "Noe kommer fra **dyr**: ull, skinn, horn og bein. Reinen feller geviret hvert år og får et nytt.", f: rad([["s:horn", "horn"], ["s:bein", "bein"], ["s:skinn", "skinn"]], 110) },
    { t: "Noe kommer fra **grunnen**: leire, stein og metaller som kobber. Glass blir laget av sand som smeltes.", f: rad([["s:leirevaat", "leire"], ["s:stein", "stein"], ["s:kobber", "kobber"], ["s:glass", "glass"]], 110) },
    { t: "Tre har **fibre** på langs. Prøv selv: Når knekker planken?", f: F.sim("fibre", { fiber: "langs", last: 30 }) },
    { t: "Når du skal velge, spør du: Hva må tingen **tåle**? Skal den være myk, hard, varm, tett eller lett? Så velger du materialet som kan akkurat det." },
    { t: "Kongler og greiner på bakken kan du plukke. Bark og greiner på levende trær må du **spørre grunneieren** om, for treet kan bli skadet. Ta litt, og bruk alt du tar.", f: F.stoffprove("kongle", { b: 170 }) },
    { t: "**Nå er det din tur.** Lag et lite museum over naturmaterialer. Du trenger en eggekartong, lapper og blyant. Finn seks ting ute som ligger løst på bakken, og legg én i hvert rom. Skriv hva det er, hvor det kom fra, og et ord for hvordan det kjennes. Sett av en time. Det virker når en venn kan lukke øynene, kjenne på en ting og finne riktig lapp.", f: rad([["s:kongle", "kongle"], ["s:stein", "stein"], ["s:skjell", "skjell"]], 110) }
  ],
  oppgave: velg({
    1: [spm(MA_Q), spm(MA_Q), sant(MA_S), velgmat, sort("Kommer det fra en plante eller et dyr?", ["Plante", "Dyr"], MA_T.filter(t => t[1] < 2), 4, "Har det vokst i jorda eller på et dyr?"), parO("Hvor kommer det fra?", MA_FRA.slice(0, 6).map(([k, t]) => ["@ s:" + k, t, `${stor1(MNAVN(k))}: ${t}.`]), 3, "Tenk på hvordan det ser ut i naturen.")],
    2: [spm(MA_Q), spm(MA_Q), sant(MA_S), velgmat, velgmat, sort("Hvor kommer det fra?", ["Plante", "Dyr", "Grunnen"], MA_T, 6, "Har det vokst i jorda, på et dyr, eller ligget i jorda?"), parO("Hvor kommer det fra?", MA_FRA.map(([k, t]) => ["@ s:" + k, t, `${stor1(MNAVN(k))}: ${t}.`]), 4, "Tenk på hvordan det ser ut i naturen.")],
    3: [spm(MA_Q), spm(MA_Q), sant(MA_S), velgmat, fibersim, sort("Hvor kommer det fra?", ["Plante", "Dyr", "Grunnen"], MA_T, 8, "Har det vokst i jorda, på et dyr, eller ligget i jorda?"), parO("Hvor kommer det fra?", MA_FRA.map(([k, t]) => [stor1(MNAVN(k)), t]), 5, "Tenk på hvordan det ser ut i naturen.")],
    4: [spm(MA_Q), spm(MA_Q), spm(MA_Q), sant(MA_S), fibersim, parO("Hva er materialet spesielt godt til?", [["never", "holde vann ute"], ["ull", "holde på varmen"], ["horn", "tåle slit i knapper"], ["vier", "bøyes til en kurv"], ["leire", "formes og brennes"], ["skinn", "bøye seg med foten"], ["bjørk", "tåle slag i et skaft"], ["lin", "spinnes til sterk tråd"]].map(([a, b]) => [stor1(a), b]), 5, "Hva må tingen kunne?"), feilO([["Zofia vil lage noe av naturmaterialer.", ["Tenk ut hva tingen skal brukes til.", "Velg et materiale som tåler det.", "Plukk det som ligger løst på bakken.", "Spør grunneieren om resten.", "Bruk alt du har tatt med."]]], [["Skrell barken rundt hele stammen på et levende tre.", "Treet kan dø. Bruk bark fra felte trær, og spør først."], ["Ta mye mer enn du trenger.", "Ta litt, så naturen rekker å vokse."], ["Velg et materiale bare etter fargen.", "Tenk først på hva tingen må tåle."]], "Hva er best for både tingen og naturen?")],
    5: [spm(MA_Q), spm(MA_Q), spm(MA_Q), sant(MA_S), velgmat, feilO([["Elias skal lage en vannflaske av naturmaterialer.", ["Tenk ut hva den må tåle.", "Finn et materiale som holder på vann.", "Prøv med litt vann først.", "Skriv ned hvor det lekker.", "Forbedre skjøtene."]], ["Mei skal flette en kurv av vier.", ["Spør grunneieren om lov.", "Klipp unge, lange greiner.", "Bløtlegg greinene.", "Flett over og under.", "La kurven tørke."]]], [["Bruk løs ull, for den er tett som glass.", "Ull slipper vann gjennom og suger det til seg."], ["Tørk greinene i ovnen før du begynner.", "Tørre greiner knekker. De må være myke."], ["Velg det materialet som er dyrest.", "Prisen sier ikke om det passer. Tenk på hva det må tåle."]], "Hva vet du om materialet?"), tegnO([[5, "Tegn en ting til turen som bare er laget av naturmaterialer. Vis hva hver del er laget av.", ["Tingen har minst to ulike materialer.", "Jeg har skrevet navnet på hvert materiale.", "Jeg kan si hvorfor jeg valgte dem."], "Det finnes mange gode svar. Never er bra til å holde vann ute, bjørk til skaft, ull til varme og skinn til reimer.", { format: "liggende" }]])]
  }),
  rask: raskO([["Barken på bjørk", "never"], ["Fra sauen", "ull"], ["Reinen feller det", "geviret"], ["Bark som slipper ikke vann", "never"], ["Huden til dyr", "skinn"], ["Greiner til kurver", "vier"], ["Tråd fra en plante", "lin"], ["Fint slitt stein og vann", "leire"], ["Går på langs i treet", "fibre"]].filter((_, i) => i !== 3))
});

/* ================= TRADISJON ================= */
const GJ = [["tine", "tine", "en eske til mat", "tynt tre, sydd med rot"], ["neverkont", "neverkont", "en ryggsekk", "flettet never"], ["kurv", "kurv", "å bære egg og bær i", "greiner og røtter"], ["rokk", "rokk", "å spinne ull til garn", "tre"], ["tvare", "tvare", "å røre i grøten", "toppen på et lite tre"], ["mangletre", "mangletre", "å glatte tøy", "tre"], ["kiste", "kiste", "å ha klær i", "furu og jern"], ["olbolle", "bolle", "å drikke av i fest", "tre med maling"], ["selbuvott", "selbuvotter", "å holde hendene varme", "ullgarn"], ["primstav", "primstav", "å holde rede på dagene", "tre"]];
const TR_Q = lesQ(`
1 # Hva er dette? # en ryggsekk # en hatt|en stol|en lampe # Den heter neverkont og er flettet av never fra bjørk. # Se på remmene. # g:neverkont
1 # Hva er dette? # en kurv # en lue|et hjul|en skje # Kurven er flettet av greiner eller røtter. # Du kan ha bær i den. # g:kurv
1 # Hvem lærer oss ofte gammelt håndverk? # noen som kan det # bare roboter|ingen, for alt er glemt|en maskin på fabrikken # Mye håndverk læres ved å se på og prøve sammen med en som kan det. # Hvordan lærte du å knyte sko?
1 # Hvilket materiale er denne sekken laget av? # never # glass|ull|stein # Never er lett, og regnet slipper ikke inn. # Det er barken på bjørk. # g:neverkont
1 # Hva ble denne brukt til? # å røre i grøten # å børste håret|å male hus|å fiske # Den heter tvare. Greinene i toppen av et lite tre blir en visp. # Den hører til på kjøkkenet. # g:tvare
1 # Hva gjør en rokk? # spinner ull til garn # sager lange planker|koker graut og suppe|måler tida på dagen # Når du tråkker på pedalen, går hjulet rundt og tvinner garnet. # Den har et stort hjul. # g:rokk
2 # Hva heter denne esken? # en tine # en tvare|en rokk|en gamme # Lokket klemmes fast mellom to stolper. # Det rimer på «mine». # g:tine
2 # Hvorfor brukte folk never i ryggsekker? # Den er lett og holder regnet ute. # Den er tung og varm.|Den er myk som en pute.|Den er lett å få øye på om natta. # I sekken lå det ofte mat, og den måtte holde seg tørr. # Hva ville skje med maten i regn?
2 # Hvordan fletter du? # over én og under den neste # over alle sammen hele tiden|under alle sammen hele tiden|rundt fingeren til det stopper # Neste rad går motsatt vei, så strimlene låser hverandre. # Tenk på et rutemønster.
2 # Hva er tradisjonshåndverk? # noe folk har lært videre lenge # noe som ble funnet på i dag|noe bare maskiner kan|noe som er helt forbudt # Kunnskapen går fra den ene til den andre, ofte i mange hundre år. # «Tradisjon» betyr noe vi fører videre.
2 # Hva heter kalenderen skåret i en flat trestav? # primstav # linjal|tine|rokk # Den har én strek for hver dag og små tegn for viktige dager. # Se på strekene. # g:primstav
2 # Hvorfor er mange gamle kopper og skåler av tre? # Det var lett å få tak i. # Tre var dyrere enn gull.|Tre kan ikke ta fyr.|Det fantes ikke leire i verden. # I Norge er det mye skog. # Hva vokste rundt gården?
3 # Hvorfor ligger torva oppå neveren på et torvtak? # Den holder neveren på plass. # Den gjør neveren vanntett.|Den farger neveren grønn.|Den gjør taket lettere. # Neveren stopper vannet, og torva er tung og isolerer. # Hva ville vinden gjort med løs never?
3 # Hvorfor er det rosemaling på noen gamle kister? # Kista skulle være fin å se på. # Malingen gjorde kista lettere.|Malingen var et kart over gården.|Det var et tegn på fare. # Ofte står det navn og årstall på kista også. # Hvorfor pynter vi ting? # g:kiste
3 # Hva gjør du før du fletter med never? # skjærer den i like brede strimler # knuser den i små biter|koker den til grøt|blander den med lim # Like brede strimler gir en jevn og tett fletting. # Se for deg et rutemønster.
3 # Hvorfor er noen kurver tette og andre åpne? # Det kommer an på hva de skal bære. # Åpne kurver er alltid feil.|Tette kurver er bare til pynt.|Det kommer an på været den dagen. # Egg og bær trenger tett kurv. Ull og ved kan ligge i en åpen. # Hva ville falt ut?
3 # Hva er forskjellen på en rokk og en håndtein? # Rokken har hjul og går fortere. # Rokken brukes bare til lin.|Håndteinen har motor.|Håndteinen er mye større. # Begge tvinner ull til garn. Håndteinen snurrer du med fingrene. # Se etter hjulet.
3 # Hvorfor er lokket på en tine lett å ta av og på? # Det klemmes fast mellom to stolper. # Det sitter fast med sterkt trelim.|Det skrus på med fire skruer.|Det holdes fast av en magnet. # Stolpene fjærer litt og holder lokket. # Se på sidene av esken. # g:tine
4 # Hva kan vi lære av en 200 år gammel kurv? # hvordan den er flettet # hva eieren tenkte på hver dag|hvor mange biler gården hadde|hvilket fjernsyn de så på # Vi kan se etter slitasje, reparasjoner og hvordan den er laget. # Hva kan du se på selve kurven?
4 # Hvorfor er det fint at noen fortsatt kan lage tiner og kurver? # Da kan flere lære det og reparere ting. # Da slipper vi å ha skog.|Da kan ingen kjøpe esker.|Da blir alt likt overalt. # Når ingen kan håndverket lenger, er det vanskelig å finne det igjen. # Hva skjer når den siste som kan noe, slutter?
4 # En kurv er ikke helt jevn. Hva kan det fortelle? # at den er laget for hånd # at den er ødelagt|at den er av plast|at den ikke kan brukes # Hver kurv får litt preg av den som lagde den. # Hvordan ser ting fra en fabrikk ut?
4 # Hvorfor er tradisjoner i håndverk forskjellige fra sted til sted? # Folk brukte det som fantes der de bodde. # Alle steder hadde akkurat de samme trærne.|Det var tilfeldig og byttet hver dag.|Naboer fikk ikke lov til å snakke sammen. # Ved sjøen, i skogen og på fjellet er det ulike materialer. # Hva vokser hvor?
4 # Hva har en flettet kurv og et vevd stoff til felles? # Noe går over og under noe annet. # Begge er laget av tynne trebiter.|Begge er limt sammen i kantene.|Begge må ha en maskin med strøm. # Fletting og veving bygger på den samme ideen. # Følg én strimmel eller én tråd.
4 # Er det lov å forandre på en gammel oppskrift når du lager noe? # Ja, slik har håndverk alltid utviklet seg. # Nei, det har aldri skjedd før.|Bare hvis du er over 80 år.|Nei, da blir det ulovlig. # Tradisjoner lever når folk bruker dem og legger til noe eget. # Tror du alle kurver var like?
5 # Fatima lager en kurv av gamle aviser rullet til pinner. Er det tradisjon eller nytt? # begge deler: gammel teknikk, nytt materiale # bare nytt, for ingen har flettet før|bare gammelt, for aviser vokser i skogen|ingen av delene # Hun bruker en svært gammel teknikk på noe vi har mye av i dag. # Se på teknikken og materialet hver for seg.
5 # Hvilket spørsmål er best å stille når du ser en gammel ting på museum? # Hvem brukte denne, og til hva? # Hvor mange biler har museet?|Er den dyrere enn en is i dag?|Hvorfor er den ikke helt ny? # Da finner du ut noe om livet til dem som eide den. # Hva vil du vite om folk?
5 # En kont av never er 100 år og tett. En pappeske er oppløst etter én regnskur. Hva viser det? # Materialet må passe til bruken. # Papp er alltid et dårlig valg.|Gamle ting er alltid best.|Regn ødelegger all never. # Papp er fint når det er tørt og lett. # Når er pappesken et godt valg?
5 # Hvis du skulle lage en tine i dag, hva kan du ikke bytte ut uten at den slutter å virke som en tine? # stolpene ved lokket # fargen på veden|navnet på lokket|størrelsen på esken # Det er stolpene som gjør at lokket sitter. # Hva gjør en tine til en tine? # g:tine
5 # Hvorfor sydde folk med tynne røtter og ikke bare med spiker? # Røtter er seige og gratis. # Røtter er hardere enn jern.|Spiker var ikke oppfunnet.|Røtter lyser i mørket. # Spiker var dyrt, og i tynt tre lager den sprekker. # Hva skjer når du slår spiker i en tynn plate?
5 # Klassen skal vise fram håndverk fra mange familier. Hva er en god regel? # Spør om lov, og fortell hvem du har lært det av. # Si at alt kommer fra samme sted.|Vis bare fram ting som er dyre.|Ta med ting uten å spørre noen. # Da får de som eier kunnskapen, æren for den. # Hvordan ville du likt det?
`);
const TR_S = lesS(`
1 # En neverkont er en ryggsekk. # En neverkont er en stol.
1 # En rokk lager garn. # En rokk lager planker.
1 # Mye håndverk læres ved å se og prøve. # Håndverk kan bare læres av en maskin.
2 # En tine er en eske. # En tine er en hatt.
2 # I fletting går strimlene over og under. # I fletting limes strimlene i en haug.
3 # Never på taket stopper vannet. # Never på taket skal slippe vann inn.
3 # Rosemaling ble brukt som pynt. # Rosemaling ble brukt som lim.
4 # Kurver kan være ulike fra sted til sted. # Alle kurver i verden er helt like.
4 # Håndverk forandrer seg over tid. # Håndverk har aldri forandret seg.
5 # Gammel teknikk kan brukes på nye materialer. # Gammel teknikk virker bare på gamle ting.
5 # Slitasje kan fortelle hvordan noe ble brukt. # Slitasje forteller ingenting om bruken.
`);
const flettfig = (n, r) => { const A = r.av(["o", "g", "b"]), B = r.av(["r", "h", "s"].filter(x => x !== A)), m = n > 3 ? 6 : 4, hel = Array.from({ length: 4 }, (_, y) => Array.from({ length: m }, (_, x) => (x + y) % 2 ? A : B).join("")), hull = r.trekk(Array.from({ length: 4 * m }, (_, i) => i), n < 3 ? 3 : n < 5 ? 5 : 8), start = hel.map((q, y) => [...q].map((c, x) => hull.includes(y * m + x) ? "." : c).join("")); return { type: "monsterrute", sp: "Dette er en flettet matte sett ovenfra. Fyll inn rutene som mangler, så det går over og under hele veien.", start, svar: hel, farger: [A, B], vev: true, hint: "Naborutene skal aldri ha samme farge.", losning: "I fletting går strimmelen over den ene og under den neste. Derfor bytter fargen for hver rute, og neste rad begynner motsatt." }; };
const never = (n, r) => { const v = r.av(["stri", "tid", "alder"]), hvem = r.av(NAVN); if (v === "stri") { const b = r.av([2, 3]), k = r.hel(4, 9); return { type: "tall", sp: `${hvem} har et stykke never som er ${b * k} cm bredt. Det skal skjæres i strimler på ${b} cm. Hvor mange strimler blir det?`, svar: k, enhet: "strimler", hint: `Hvor mange ganger går ${b} i ${b * k}?`, losning: `${k} · ${b} = ${b * k}, så det blir ${k} strimler.` }; }
  if (v === "tid") { const a = r.hel(5, 9), k = r.hel(3, 6); return { type: "tall", sp: `En kurv har ${tallord(k)} runder. ${hvem} bruker ${a} minutter på hver runde. Hvor mange minutter tar kurven?`, svar: a * k, enhet: "minutter", hint: "Like lang tid på hver runde.", losning: `${k} · ${a} = ${a * k} minutter.` }; }
  const a = r.av([1850, 1880, 1900, 1920, 1950]), b = 2020 - a; return { type: "tall", sp: `Det står ${a} på ei kiste. Hvor gammel var kista i 2020?`, svar: b, enhet: "år", hint: `Hvor langt er det fra ${a} til 2000, og så til 2020?`, losning: `Fra ${a} til 2020 er det ${b} år.` }; };
ferdighet({
  id: "kh3-tradisjon", fag: "kunst", trinn: 3, kap: "Fra naturen", navn: "Gammelt håndverk", ikon: "🧺", om: "Never, kurver og ull: ting folk har laget i hundrevis av år.",
  forklar: () => [
    { t: "Noe håndverk har folk lært videre i hundrevis av år. Det kaller vi **tradisjonshåndverk**. Du lærer det best av en som kan det: Du ser på, og så prøver du selv.", f: F.gjenstand("kurv", { b: 230, alt: "En flettet kurv" }) },
    { t: "En **neverkont** er en ryggsekk av never. Den er lett, og regnet kommer ikke inn. Neveren er skåret i strimler og flettet.", f: F.gjenstand("neverkont", { b: 230, alt: "En ryggsekk av flettet never" }) },
    { t: "Når du **fletter**, går hver strimmel over én og under den neste. Neste rad går motsatt. Da låser strimlene hverandre, helt uten lim.", f: F.monsterrute(["orororor", "rorororo", "orororor", "rorororo"], { vev: true }) },
    { t: "En **tine** er en eske av tynt, bøyd tre. Lokket klemmes fast mellom to stolper. Tiner ble brukt til smør og niste.", f: F.gjenstand("tine", { b: 230, alt: "En tine med lokk" }) },
    { t: "Ull ble til klær. En **rokk** har et stort hjul som tvinner ulla til garn.", f: F.gjenstand("rokk", { b: 230, alt: "En rokk med hjul" }) },
    { t: "Folk brukte det de hadde rundt seg: bjørk og gran i skogen, siv ved vannet, ull fra egne sauer. Derfor er håndverket litt ulikt fra sted til sted." },
    { t: "Tradisjoner lever når noen bruker dem. Du kan bruke en gammel teknikk på et nytt materiale, for eksempel flette av gamle aviser." },
    { t: "**Nå er det din tur.** Flett en brikke. Du trenger to farger papir, saks og litt lim. Klipp åtte strimler av hver farge, 2 cm brede og 20 cm lange. Legg åtte ved siden av hverandre, og flett de andre inn: over, under, over, under. Skyv dem tett sammen, og lim endene. Det tar en halvtime. Brikken virker når du kan løfte den i ett hjørne uten at strimlene glir ut.", f: F.monsterrute(["gwgwgw", "wgwgwg", "gwgwgw", "wgwgwg"].map(x => x.replace(/w/g, "b")), { vev: true, maks: 260 }) }
  ],
  oppgave: velg({
    1: [spm(TR_Q), spm(TR_Q), sant(TR_S), flettfig, parO("Hva ble tingen brukt til?", GJ.slice(0, 5).map(([k, , t]) => ["@ g:" + k, t]), 3, "Se etter håndtak, hjul og remmer.", 120)],
    2: [spm(TR_Q), spm(TR_Q), sant(TR_S), flettfig, parO("Hva ble tingen brukt til?", GJ.map(([k, , t]) => ["@ g:" + k, t]), 4, "Se etter håndtak, hjul og remmer.", 120), parO("Hva heter tingen?", GJ.filter(g => g[0] !== "olbolle").map(([k, t]) => ["@ g:" + k, t]), 3, "Hva ligner tingen på?", 120)],
    3: [spm(TR_Q), spm(TR_Q), sant(TR_S), flettfig, never, parO("Hva er tingen laget av?", GJ.filter(g => !["rokk", "mangletre", "primstav", "olbolle"].includes(g[0])).map(([, t, , m]) => [stor1(t), m]), 4, "Se for deg tingen."), rekkeO([[3, "Å flette en matte av never: Sett i rekkefølge.", ["Ta never fra et felt tre.", "Skjær den i like brede strimler.", "Legg strimler ved siden av hverandre.", "Flett nye strimler over og under.", "Fest kantene."]], [3, "Fra sau til vott: Sett i rekkefølge.", ["Klipp sauen.", "Vask ulla.", "Kard ulla.", "Spinn garn.", "Strikk votten."]], [3, "Et torvtak bygges nedenfra og opp. Sett i rekkefølge.", ["tømmer og bord", "never", "torv", "gress som vokser"]]], "Hva må være klart før du kan gjøre det neste?")],
    4: [spm(TR_Q), spm(TR_Q), spm(TR_Q), sant(TR_S), flettfig, never, parO("Gammel ting og ting i dag. Hva hører sammen?", [["neverkont", "tursekk"], ["primstav", "kalender på veggen"], ["mangletre", "strykejern"], ["tine", "matboks"], ["tvare", "visp"], ["kiste", "klesskap"], ["rokk", "spinnemaskin i en fabrikk"], ["kurv", "handlenett"]].map(([a, b]) => ["@ g:" + a, b, `${stor1(GJ.find(g => g[0] === a)[1])} og ${b} gjør nesten samme jobb.`]), 4, "Hvilken jobb gjør tingen?", 120)],
    5: [spm(TR_Q), spm(TR_Q), spm(TR_Q), sant(TR_S), flettfig, feilO([["Oskar skal lage en kurv av avispapir.", ["Rull avisene til tynne pinner.", "Lag en bunn med pinnene på kryss.", "Bøy pinnene opp.", "Flett over og under rundt kanten.", "Fest enden, så den ikke løsner."]], ["Nora skal fortelle om en gammel tine.", ["Se etter hvordan den er laget.", "Spør den som eier den, om lov til å ta bilde.", "Finn ut hva den ble brukt til.", "Se etter merker av slitasje.", "Skriv hvem du har snakket med."]]], [["Gå over alle pinnene hele veien.", "Du må gå over og under. Ellers holder det ikke."], ["Vask bort alle spor av bruk først.", "Sporene forteller om livet til tingen. La dem være."], ["Si at du fant på teknikken selv.", "Fortell hvem du har lært det av."]], "Vil det holde, og er det riktig å gjøre?"), tegnO([[5, "Tegn en ny ting som kan flettes. Den skal løse et problem du har i dag.", ["Jeg har skrevet hva tingen skal brukes til.", "Jeg har vist hvor det er flettet.", "Jeg har skrevet hvilket materiale jeg vil bruke."], "Fletting er gammelt, men passer til mye nytt: en holder til flaska, et etui eller en lampeskjerm. Det viktige er at materialet kan bøyes.", { format: "kvadrat" }]])]
  }),
  rask: raskO([["Ryggsekk av never", "neverkont"], ["Eske med lokk og stolper", "tine"], ["Spinner ull til garn", "rokk"], ["Rører i grøten", "tvare"], ["Kalender av tre", "primstav"], ["Over og under", "flette"], ["Glatter tøy", "mangletre"], ["Pynt malt på kister", "rosemaling"], ["Bærer egg og bær", "kurv"]])
});

/* ================= DUODJI ================= */
const DU = [["guksi", "guksi", "å drikke av på tur", "bjørk"], ["niibi", "niibi", "å skjære med", "stål, bjørk og horn"], ["komse", "gietkka", "å bære et lite barn i", "tre og skinn"], ["komager", "gápmagat", "å gå i", "skinn"], ["band", "boagán", "å ha rundt livet", "ullgarn"], ["nahppi", "náhppi", "å melke i", "bjørk"]];
const DUN = { guksi: "kopp", niibi: "kniv", komse: "komse (vugge)", komager: "sko (kommager)", band: "belte", nahppi: "melkebolle" };
const DU_Q = lesQ(`
1 # Hva er duodji? # samisk håndverk # en norsk rett|et dyr på fjellet|en slags dans # Ordet er nordsamisk. Duodji lages og brukes i dag også. # Det er noe man lager med hendene.
1 # Hva brukes denne til? # å drikke av # å skjære med|å ha på hodet|å sitte på # Koppen heter guksi på nordsamisk. # Du kan ha den med på tur. # g:guksi
1 # Hva brukes denne til? # å skjære med # å drikke av|å måle med|å tegne med # Kniven heter niibi på nordsamisk. # Den har en slire. # g:niibi
1 # Hvem har ligget i denne? # et lite barn # en reinkalv|en stor hund|en ung bjørn # Den heter gietkka på nordsamisk og komse på norsk. Den kan bæres og henges opp. # Se på størrelsen og snorene. # g:komse
1 # Hvilket dyr gir horn og skinn til mye duodji? # reinen # hesten|katten|hvalen # Folk bruker skinn, horn, bein og sener, så lite går til spille. # Det har gevir.
1 # Hvor hører disse til på kroppen? # på føttene # på hendene|på hodet|rundt halsen # Skoene heter gápmagat på nordsamisk og kommager på norsk. # Se på formen. # g:komager
2 # Hva heter koppen av tre på nordsamisk? # guksi # niibi|gietkka|boagán # Den skjæres av en rund utvekst på bjørka. # Ordet begynner på g. # g:guksi
2 # Hva heter den som lager duodji, på nordsamisk? # duojár # guksi|lavvo|ullu # En duojár kan arbeide med tre, horn, skinn eller tekstil. # Ordet ligner på duodji.
2 # Hvilke materialer er vanlige i duodji? # tre, horn, skinn og ull # plast, gips og metall|glass, sand og lim|papp, teip og stifter # Materialene kommer fra naturen og fra reinen. # Hva finnes på vidda og i skogen?
2 # Når lages duodji? # både før og nå # bare for tusen år siden|bare i eventyr|først om hundre år # Duodji er levende håndverk. Mange lærer det og lever av det i dag. # Finnes det duojárer i dag?
2 # Hva er slira på denne kniven ofte laget av? # reinhorn og bjørk # glass og sølvpapir|papir og trelim|ull og tørt siv # Horn er hardt og kan pusses blankt. # Reinen feller det hvert år. # g:niibi
2 # Hva er en guksi laget av? # en rund utvekst på bjørk # en flat stein fra elva|to planker som er limt|tykk papp med lakk på # Utveksten heter rirkule. Der går fibrene hulter til bulter, og koppen sprekker ikke så lett. # Den vokser på et tre med hvit bark. # g:guksi
3 # Hvorfor er en kule på bjørka god å lage kopp av? # Fibrene går på kryss og tvers. # Den er like myk som ull å ta på.|Den er allerede hul inni.|Den er vanntett som plast. # Når fibrene ikke går samme vei, sprekker ikke koppen så lett. # Hvor sprekker vanlig tre?
3 # Kommager brukes mest om sommeren. Hva er skaller? # vintersko av skinn med pels # sommersko av tre|votter av bomull|sokker av silke # Skaller har pels, og de er varme i tørr snø. # Hva må sko om vinteren ha?
3 # Hvorfor surres et bånd rundt skinnskoene? # så snø og vann ikke kommer inn # så skoene blir tyngre|så man kan henge dem opp|så de lager lyd # Båndene heter vuoddagat på nordsamisk. Mange er vevd med vakre mønstre. # Hva kan komme inn over kanten? # g:komager
3 # Hva mener vi med hard og myk duodji? # Hard er tre og horn, myk er skinn. # Hard er vanskelig, myk er lett.|Hard er for voksne, myk er for barn.|Hard er gammelt, myk er nytt. # På nordsamisk heter det garraduodji og dipmaduodji. # Kjenn på materialene i tankene.
3 # Hvem kan lage duodji av tre og horn? # alle som lærer det # bare gutter|bare gamle menn|bare de som bor alene # Alle kjønn lager både hard og myk duodji. # Har det noe å si hvem du er?
3 # Hva er gákti? # samiske klær # en samisk kopp|et samisk hus|en samisk kniv # På norsk sier mange kofte. Farger, bånd og snitt kan vise hvor man hører til. # Du kan ha den på deg.
3 # Hva heter belte på nordsamisk? # boagán # guksi|náhppi|niibi # Mange belter er vevd av ullgarn i sterke farger. # Se på bildet. # g:band
4 # Hvorfor er det dumt å bruke gákti som kostyme på karneval? # Den er ekte klær, ikke en utkledning. # Den er altfor varm å ha på om vinteren.|Den finnes bare i størrelser for voksne.|Den er laget av papir og tåler ikke regn. # Gákti viser hvem man er og hvor man hører til. # Hva betyr et kostyme, og hva betyr gákti?
4 # Klassen vil veve bånd slik man gjør i duodji. Hva er en god idé? # lage sitt eget mønster # kopiere et bånd som hører til en familie|si at båndet er ekte samisk|selge båndene som duodji # Dere kan lære teknikken og bruke egne mønstre. Noen bånd hører til et sted eller en slekt. # Hvem eier mønsteret?
4 # Hva viser merket «Sámi Duodji» på en ting? # at en same har laget den # at den er laget av plast|at den er den billigste|at den er vasket # Merket hjelper kjøpere å finne ekte samisk håndverk. # Hvem har laget den?
4 # Hvorfor har mange duodji-ting både god form og fine mønstre? # De skal være nyttige og vakre samtidig. # Mønstrene gjør dem tyngre.|De er bare til å se på.|Mønstrene er tilfeldige riper. # I duodji hører det praktiske og det vakre sammen. # Må du velge mellom nyttig og fint?
4 # Hvorfor bruker en duojár nesten alt fra reinen? # Da går lite til spille. # Da slipper man å ha kniv.|Da blir reinen levende igjen.|Da blir tingene like store. # Skinn blir klær og sko, horn blir skaft, og sener kan bli tråd. # Hva er respektfullt mot dyr og natur?
4 # Hva er forskjellen på språkordene duodji, duodje og duedtie? # De er samme ord på tre samiske språk. # De er navn på tre helt ulike kopper.|To av dem er bare stavefeil fra gamle dager.|De er navn på tre byer. # Duodji er nordsamisk, duodje er lulesamisk, og duedtie er sørsamisk. # Det finnes flere samiske språk.
5 # En butikk selger plastkopper som ligner på en guksi og kaller dem «ekte duodji». Hva er galt? # De er ikke samisk håndverk. # Kopper kan ikke selges i butikk.|Duodji må alltid være gratis.|Plast er for tungt. # Da får kjøperen feil informasjon, og de som lager ekte duodji, taper på det. # Hva er duodji?
5 # En duojár lager smykker av horn og sølv med helt ny form. Er det duodji? # Ja, duodji utvikler seg hele tiden. # Nei, alt må se gammelt ut.|Nei, smykker regnes ikke med.|Ja, men bare hvis ingen bruker dem. # Tradisjon og nye ideer går sammen. # Er håndverket levende?
5 # Du skar en kopp av en vanlig planke, og den sprakk. Hva kan du lære av en guksi? # å velge ved der fibrene går på kryss og tvers # å lage koppen mye tyngre|å male koppen på utsiden|å gjøre koppen firkantet # Rirkule sprekker sjelden. # Hvor kommer vannet ut?
5 # Hva bør dere spørre om når dere får besøk av en duojár? # Hvordan lærte du dette, og hva betyr mønsteret? # Kan vi få alt gratis?|Hvorfor bruker du ikke en maskin til alt?|Kan du late som om du er fra gamle dager? # Gode spørsmål viser respekt og gir ny kunnskap. # Hva vil du vite som bare den personen kan svare på?
5 # Dere skal pusse et stykke horn. Hva må dere bruke? # maske og avsug # bare tynne hansker|badebriller og sokker|en vifte som blåser støvet rundt # Hornstøv er fint og skal ikke pustes inn. La en voksen hjelpe. # Hva kommer ut i lufta når du pusser?
5 # Ei jente i klassen har gákti på samefolkets dag. Hva er en fin måte å vise interesse på? # si at den er fin og spørre om hun vil fortelle #  dra i båndene for å kjenne på dem|spørre om å låne den til karneval|si at den ser ut som et kostyme # Hun bestemmer selv om hun vil fortelle. # Hvordan ville du likt å bli spurt?
`);
const DU_S = lesS(`
1 # Duodji er samisk håndverk. # Duodji er en samisk matrett.
1 # En guksi er en kopp. # En guksi er en sko.
1 # Niibi betyr kniv på nordsamisk. # Niibi betyr hatt på nordsamisk.
2 # Duodji lages i dag. # Ingen lager duodji lenger.
2 # Reinen gir skinn og horn. # Reinen gir silke og bomull.
3 # Tre og horn er hard duodji. # Skinn og ull er hard duodji.
3 # Alle kan lære både hard og myk duodji. # Bare gutter kan lære hard duodji.
4 # Gákti er ekte klær. # Gákti er et kostyme.
4 # Duedtie er sørsamisk. # Duedtie er engelsk.
5 # Duodji kan få nye former. # Duodji må alltid se helt gammelt ut.
5 # Lag ditt eget mønster når du prøver teknikken. # Kopier gjerne et bånd som hører til en slekt.
`);
const DU_T = lesT(`
0 # en kopp av bjørk
0 # et knivskaft av horn
0 # en skål av tre
0 # en slire av horn
0 # en nål av bein
0 # et kamskaft av bein
1 # sko av skinn
1 # et vevd belte av ull
1 # en pose av skinn
1 # en vott av ull
1 # et bånd til skoene
1 # klær av pels
`);
const eget = (n, r) => { const [A, B] = r.trekk(["b", "g", "o", "r"], 2), rap = r.av([`${A}${B}${B}${A}`, `${A}${A}${B}`, `${A}${B}`, `${A}${B}${B}`]), m = 8, rad1 = rap.repeat(8).slice(0, m), rad2 = r.sjanse(.5) ? [...rad1].reverse().join("") : (rap.slice(1) + rap[0]).repeat(8).slice(0, m), hel = [rad1, rad2, rad1], vis1 = n < 3 ? 5 : 4, start = hel.map((q, y) => y === 2 && n > 2 ? ".".repeat(m) : y === 1 ? q : q.slice(0, Math.max(vis1, rap.length + 1)) + ".".repeat(m - Math.max(vis1, rap.length + 1))); return { type: "monsterrute", sp: n > 2 ? "Vi prøver teknikken med et eget mønster. Den øverste raden gjentar seg. Fyll den ut, og lag den nederste raden helt lik den øverste." : "Vi prøver teknikken med et eget mønster. Den øverste og den nederste raden er like og gjentar seg. Fyll dem ut.", start, svar: hel, farger: [...new Set(hel.join(""))], vev: true, hint: "Finn biten som gjentar seg i den øverste raden.", losning: `Biten som gjentar seg, er ${rap.length} ruter lang. Fortsett den til kanten, og gjør det samme nederst. Et eget mønster er helt fint å veve.` }; };
ferdighet({
  id: "kh3-duodji", fag: "kunst", trinn: 3, kap: "Fra naturen", navn: "Duodji", ikon: "🦌", om: "Samisk håndverk av tre, horn og skinn.",
  forklar: () => [
    { t: "**Duodji** er samisk håndverk. Ordet er nordsamisk. På lulesamisk heter det duodje, og på sørsamisk duedtie. Folk lager og bruker duodji i dag også.", f: rad([["g:guksi", ""], ["g:niibi", ""], ["g:komager", ""]], 130) },
    { t: "En **guksi** er en kopp. Den skjæres av en rund kule som vokser på bjørka. Der går fibrene på kryss og tvers, så koppen sprekker ikke så lett.", f: F.gjenstand("guksi", { b: 230, alt: "En guksi av bjørk" }) },
    { t: "Kniven heter **niibi** på nordsamisk. Skaft og slire lages gjerne av bjørk og reinhorn. Tre, bein og horn kalles **hard** duodji, eller garraduodji.", f: F.gjenstand("niibi", { b: 230, alt: "En kniv med slire" }) },
    { t: "Skinn, pels og ull kalles **myk** duodji, eller dipmaduodji. **Gápmagat** er sko av skinn. Et vevd bånd surres rundt, så snøen ikke kommer inn.", f: F.gjenstand("komager", { b: 230, alt: "Sko av skinn med vevde bånd" }) },
    { t: "En **gietkka** er en vugge til et lite barn. Den er av tre og skinn og kan bæres og henges opp.", f: F.gjenstand("komse", { b: 230, alt: "En komse med hette" }) },
    { t: "Den som lager duodji, heter **duojár**. Alle kan lære både hard og myk duodji. En duojár bruker så mye som mulig av reinen, så lite går til spille." },
    { t: "**Gákti** er samiske klær. Farger, bånd og snitt kan vise hvor man hører til. Den er ikke et kostyme. Noen mønstre hører til et sted eller en slekt. Vi kan lære **teknikken**, men lager våre **egne** mønstre." },
    { t: "**Nå er det din tur.** Lag et flettet bånd til en nøkkel. Du trenger seks tråder ullgarn på 50 cm i tre farger du velger selv, to av hver farge. Knyt dem sammen i toppen, og flett med dobbel tråd: høyre inn over midten, venstre inn over midten. Tråden skal være like stram hele veien. Sett av et kvarter. Båndet virker når det bærer nøkkelen, og når fletten er like bred i begge ender.", f: F.teknikk("flette3", 4) }
  ],
  oppgave: velg({
    1: [spm(DU_Q), spm(DU_Q), sant(DU_S), eget, parO("Hva brukes tingen til?", DU.filter(d => d[0] !== "nahppi").map(([k, , t]) => ["@ g:" + k, t]), 3, "Se på formen: Er den hul, spiss eller lang?", 120)],
    2: [spm(DU_Q), spm(DU_Q), sant(DU_S), eget, parO("Hva brukes tingen til?", DU.map(([k, , t]) => ["@ g:" + k, t]), 4, "Se på formen: Er den hul, spiss eller lang?", 120), parO("Hva heter tingen på nordsamisk?", DU.slice(0, 5).map(([k, t]) => ["@ g:" + k, t, `${stor1(DUN[k])} heter ${t} på nordsamisk.`]), 3, "Kopp er guksi, og kniv er niibi.", 120)],
    3: [spm(DU_Q), spm(DU_Q), sant(DU_S), eget, sort("Hard eller myk duodji?", ["Hard duodji", "Myk duodji"], DU_T, 6, "Tre, bein og horn er hardt. Skinn, pels og ull er mykt."), parO("Nordsamisk og norsk: Hva hører sammen?", [["guksi", "kopp"], ["niibi", "kniv"], ["boagán", "belte"], ["gápmagat", "sko av skinn"], ["muorra", "tre"], ["ullu", "ull"], ["čoarvi", "horn"], ["gietkka", "vugge"], ["duojár", "den som lager duodji"]], 4, "Noen av ordene ligner på de norske.")],
    4: [spm(DU_Q), spm(DU_Q), spm(DU_Q), sant(DU_S), eget, sort("Hard eller myk duodji?", ["Hard duodji", "Myk duodji"], DU_T, 8, "Tre, bein og horn er hardt. Skinn, pels og ull er mykt."), parO("Nordsamisk og norsk: Hva hører sammen?", [["guksi", "kopp"], ["niibi", "kniv"], ["boagán", "belte"], ["gápmagat", "sko av skinn"], ["muorra", "tre"], ["ullu", "ull"], ["čoarvi", "horn"], ["gietkka", "vugge"], ["duojár", "den som lager duodji"], ["vuoddagat", "bånd til skoene"]], 5, "Noen av ordene ligner på de norske.")],
    5: [spm(DU_Q), spm(DU_Q), spm(DU_Q), sant(DU_S), eget, feilO([["Klassen skal lære om duodji.", ["Inviter en duojár, og still gode spørsmål.", "Lær ordene, og skriv hvilket språk de er fra.", "Prøv å flette et bånd.", "Lag et eget mønster.", "Fortell hvem dere har lært det av."]], ["Ida skal lage en plakat om duodji.", ["Skriv at duodji er samisk håndverk.", "Vis ting av både tre, horn og skinn.", "Skriv navnet på dem som har laget tingene.", "Spør før du bruker bilder av folk.", "Fortell at duodji lages i dag."]]], [["Skriv at samene laget ting før, men har sluttet.", "Duodji lages og brukes i dag."], ["Kopier et bånd som hører til en familie.", "Lag heller et eget mønster."], ["Kle dere ut i liksom-gákti av papir.", "Gákti er ekte klær, ikke et kostyme."], ["Skriv at bare menn kan arbeide med horn.", "Alle kan lære både hard og myk duodji."]], "Er det sant, og viser det respekt?"), tegnO([[5, "Tegn en kopp du kan ha i beltet på tur. Finn på din egen form og ditt eget mønster.", ["Koppen har et håndtak.", "Jeg har vist hvordan den festes i beltet.", "Mønsteret er mitt eget."], "En god turkopp er lett, tåler støt og er lett å holde i. Mønsteret kan komme fra noe du liker, for eksempel fjellet eller bølgene.", { format: "kvadrat" }]])]
  }),
  rask: raskO([["Samisk håndverk", "duodji"], ["Kopp på nordsamisk", "guksi"], ["Kniv på nordsamisk", "niibi"], ["Den som lager duodji", "duojár"], ["Belte på nordsamisk", "boagán"], ["Samiske klær", "gákti"], ["Vugge på nordsamisk", "gietkka"], ["Dyret som gir horn", "reinen"], ["Treet guksi lages av", "bjørk"]])
});

/* ================= OVERLAPPING ================= */
// Tre former som alle dekker litt av hverandre. rekke[0] er nærmest
const FORMN = { sirkel: "sirkelen", firkant: "firkanten", trekant: "trekanten", stjerne: "stjerna", hjerte: "hjertet" };
const FORMT = { sirkel: "M0 -46A46 46 0 1 1 -.1 -46Z", firkant: "M-42 -42H42V42H-42Z", trekant: "M0 -52L54 42H-54Z", stjerne: "M0 -54L15 -18L54 -16L24 9L34 48L0 26L-34 48L-24 9L-54 -16L-15 -18Z", hjerte: "M0 46C-62 2 -46 -46 -18 -44C-6 -43 0 -32 0 -26C0 -32 6 -43 18 -44C46 -46 62 2 0 46Z" };
const FFARGE = ["var(--rod)", "var(--gul)", "var(--bla)", "var(--gronn)", "var(--lilla)"];
const stabel = (rekke, farger, luft = 0) => { const P = [[84, 74], [150, 78], [116, 128]].map(([x, y], i) => luft ? [70 + i * 130, 80] : [x, y]); return F.svg(luft ? 400 : 240, luft ? 160 : 190, [...rekke].reverse().map(([f, p], i) => `<path d="${FORMT[f]}" transform="translate(${P[p]})" fill="${farger[p]}" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`).join(""), { alt: "Tre former", maks: luft ? 420 : 280 }); };
const lagstabel = r => { const f = r.trekk(Object.keys(FORMT), 3), farger = r.trekk(FFARGE, 3), rekke = r.bland([0, 1, 2]).map(p => [f[p], p]); return { rekke, farger, navn: rekke.map(x => FORMN[x[0]]) }; };
const stabelO = (n, r) => { const { rekke, farger, navn } = lagstabel(r), fig = stabel(rekke, farger), slag = r.av(n === 1 ? ["foran"] : n === 2 ? ["foran", "bak"] : n === 3 ? ["bak", "midt", "rekke"] : ["rekke", "rekke", "midt"]); const tre = r.bland(navn);
  if (slag === "rekke") return { type: "rekke", sp: "Se hvem som dekker hvem. Begynn med formen som er nærmest deg.", fig, svar: navn, hint: "Den som ikke blir dekket av noe, er nærmest.", losning: `Nærmest er ${navn[0]}, så ${navn[1]}, og bakerst er ${navn[2]}.` };
  const i = { foran: 0, midt: 1, bak: 2 }[slag]; return { type: "valg", sp: { foran: "Hvilken form er nærmest deg?", midt: "Tenk at formene er papirbiter i en bunke. Hvilken ligger under den øverste og over den nederste?", bak: "Hvilken form er bakerst?" }[slag], fig, svar: navn[i], feil: tre.filter(x => x !== navn[i]), hint: "Den som er foran, dekker litt av den som er bak.", losning: `Nærmest er ${navn[0]}, så ${navn[1]}, og bakerst er ${navn[2]}.` }; };
const dekkerO = (n, r) => { const { rekke, farger, navn } = lagstabel(r), fig = stabel(rekke, farger), P = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => [`${stor1(navn[a])} er foran ${navn[b]}.`, `${stor1(navn[b])} er foran ${navn[a]}.`]), k = r.hel(1, 2), l = r.bland(P); return { type: "flervalg", sp: "Hva stemmer om bildet?", fig, riktige: l.slice(0, k).map(x => x[0]), feil: l.slice(k).map(x => x[1]), hint: "Se på kanten der to former møtes. Hvem har hele kanten synlig?", losning: `Nærmest er ${navn[0]}, så ${navn[1]}, og bakerst er ${navn[2]}.` }; };
FIG.epler = () => F.overlapping(); FIG.epler0 = () => F.overlapping({ paa: false }); FIG.fjell = () => F.scene("fjell"); FIG.strand = () => F.scene("strand");
const OV_Q = lesQ(`
1 # Hvilket eple er nærmest deg? # det røde # det gule|det grønne|alle er like nær # Det røde eplet dekker litt av begge de andre. # Hvilket eple ser du hele av? # epler
1 # Hva betyr overlapping? # Noe dekker litt av noe annet. # Noe er tegnet to ganger.|Noe er klippet i to.|Noe er malt med samme farge. # Som fiskeskjell eller takstein: Den ene ligger litt oppå den andre. # Tenk på takstein.
1 # En katt sitter foran en busk. Hva ser du mest av? # katten # det bak busken|jorda under|ingenting # Katten er foran og dekker litt av busken. # Hvem står i veien for hvem?
1 # Du legger hånda foran ansiktet. Hva er nærmest den som ser på deg? # hånda # nesa|håret|ryggen # Hånda dekker ansiktet, så den er foran. # Hva dekker hva?
1 # Hvilket bilde viser overlapping? # @ epler # @ epler0 # Der dekker eplene hverandre. # Hvor ser du bare en del av et eple?
2 # Eplene på dette bildet dekker ikke hverandre. Hvordan virker de? # som om de står på rad # som om ett er langt unna|som om de er oppå et tak|som om de er usynlige # Uten overlapping er det vanskelig å se hvem som er foran. # Er det noe foran og noe bak? # epler0
2 # Du tegner et hus bak et tre. Hva må du gjøre? # la være å tegne den delen treet dekker # tegne huset gjennom treet|tegne treet inni huset|viske bort treet # Det treet dekker, kan vi ikke se. # Hva ser du ikke når noe står i veien?
2 # Hvilket er lurest å tegne først når noe skal være foran? # det som er foran # det som er bak|himmelen|navnet ditt # Tegner du det forreste først, vet du hvor strekene til det bakerste skal stoppe. # Hva skal være helt?
2 # Hvorfor tegner vi noe foran noe annet? # Da ser bildet dypt ut. # Da blir papiret tykkere.|Da blir fargene varmere.|Da går det alltid fortere. # Vi får en følelse av at vi kan gå inn i bildet. # Hva skjer med det flate arket?
2 # Hva er foran på bildet? # turgåeren # fjellet|skyene|sola # Turgåeren dekker litt av stien og gresset bak. # Hvem dekker det som er bak? # fjell
3 # Du klipper ut et hus, et tre og en hund til en collage. Hunden skal være nærmest. Når limer du på hunden? # til slutt # først|i midten|det er det samme # Det du limer på sist, legger seg over det andre. # Hva havner øverst?
3 # Et barn holder en ballong foran ansiktet. Hva må du ikke tegne? # det ballongen dekker # ballongen|hånda|snora # Vi ser bare det som ikke er dekket. # Hva er gjemt?
3 # To fjell overlapper. Det ene har hel kant, og det andre mangler en bit. Hvilket er nærmest? # det med hel kant # det som mangler en bit|begge er like nær|det høyeste # Det nærmeste blir ikke dekket. # Hvem dekker hvem?
3 # Når du maler med tykk maling, hva maler du gjerne først? # det som er langt bak # det som er helt foran|bare kantene|rammen # Da kan du male det nærmeste oppå, og det dekker av seg selv. # Hva skal ligge øverst?
3 # Hvorfor står folk tett og litt bak hverandre på et klassebilde? # Da får alle plass i bildet. # Da blir alle usynlige.|Da ser alle like høye ut.|Da blir kameraet lettere. # Radene overlapper, men ansiktene synes. # Hvor mange får plass på én rad?
3 # Hva skjer med stolbeinet bak en kasse? # Det blir borte bak kassen. # Det blir tegnet oppå kassen.|Det blir dobbelt så langt.|Det bytter farge til kassens. # Vi ser det igjen på den andre siden av kassen. # Kan du se gjennom kassen?
4 # Trærne på tegningen din står på rad uten å røre hverandre. Hvordan får du skogen til å virke dyp? # lar noen trær dekke andre # tegner alle like store på én linje|visker bort halve arket|farger alle svarte # Trær foran og trær bak gir dybde. # Hvordan ser en ekte skog ut?
4 # En hest står bak et gjerde. Hva dekker hva? # Gjerdet dekker litt av hesten. # Hesten dekker hele gjerdet.|Ingen av dem dekker noe.|Hesten dekker halve gjerdet. # Gjerdet er nærmest deg. Hesten synes mellom plankene. # Hvem er nærmest?
4 # Hvordan viser du at en ball ligger i en kasse og ikke foran den? # Kanten på kassen dekker ballen. # Ballen dekker hele kassen.|Ballen blir tegnet utenfor.|Kassen blir gjennomsiktig. # Den nærmeste veggen på kassen skjuler nederste del av ballen. # Hva står i veien?
4 # To figurer rører hverandre akkurat i kanten. Hvorfor virker det rart? # Vi ser ikke hvem som er foran. # De blir usynlige.|Fargene blandes av seg selv.|Bildet blir tyngre. # La dem overlappe tydelig, eller la det være luft mellom. # Hva mangler øyet?
4 # Kan noe lite være foran noe stort? # Ja, det kommer an på hva som dekker. # Nei, det store er alltid foran.|Nei, det lille er alltid bak.|Ja, men bare hvis det er rødt. # En flue på vinduet er foran hele fjellet. # Tenk på en flue på vinduet.
5 # En bil dekker et hus, og huset dekker et fjell. Hva vet du om bilen og fjellet? # Bilen er nærmere enn fjellet. # Fjellet er nærmere enn bilen.|De er like langt unna.|Vi kan ikke vite noe. # Bilen er foran huset, og huset er foran fjellet. # Sett dem på rekke fra deg.
5 # Du ser bare halen på en katt bak en stol. Hvordan vet du at resten finnes? # Øyet fyller ut det som er dekket. # Katter er alltid bare en hale.|Stolen er gjennomsiktig.|Halen er tegnet to ganger. # Vi er vant til at ting fortsetter bak det som dekker. # Hva har du sett mange ganger før?
5 # Mei har tegnet en fisk foran tang, men strekene til tangen går gjennom fisken. Hva bør hun viske? # tangstrekene inni fisken # hele fisken|tangen utenfor fisken|øyet på fisken # Fisken er foran, så tangen bak skal ikke synes gjennom. # Hva skulle vært skjult?
5 # Hvordan kan du vise tre avstander i ett bilde? # la det første dekke det andre, og det andre det tredje # tegne tre ruter|bruke tre blyanter|skrive 1, 2 og 3 på arket # Da får du noe foran, noe i midten og noe bak. # Hvem dekker hvem?
5 # Et vindu av glass er foran en blomst. Du ser hele blomsten. Hvordan viser du at glasset er foran? # tegner rammen og et lite skinn foran blomsten # tegner blomsten foran rammen|lar være å tegne vinduet|gjør blomsten større enn huset # Rammen dekker, og et lyst skinn viser glasset. # Hvilken del av vinduet kan du se?
`);
const OV_S = lesS(`
1 # Det som dekker, er foran. # Det som dekker, er bak.
1 # Et eple kan dekke et annet eple. # To epler kan aldri dekke hverandre på en tegning.
2 # Det som er gjemt, tegner du ikke. # Det som er gjemt, tegner du oppå.
2 # Overlapping gir dybde i bildet. # Overlapping gjør bildet flatt.
3 # Det du limer på sist, ligger øverst. # Det du limer på først, ligger øverst.
3 # Den som har hel kant, er nærmest. # Den som mangler en bit, er nærmest.
4 # Noe lite kan være foran noe stort. # Noe stort er alltid foran noe lite.
4 # Gjerdet foran dekker litt av hesten. # Hesten bak dekker litt av gjerdet.
5 # Vi kan se tre avstander med overlapping. # Vi kan bare vise én avstand på papir.
5 # Øyet fyller ut det som er gjemt. # Det som er gjemt, finnes ikke.
`);
const limO = rekkeO([[3, "Du lager en collage av en bukt. Hva limer du på først? Sett i rekkefølge, og begynn bakerst.", ["himmelen", "fjellet", "sjøen", "båten", "måken helt foran"]], [3, "Du maler en skog. Begynn med det som er bakerst.", ["himmelen", "trærne langt borte", "trærne i midten", "steinen foran"]], [3, "Du lager en collage av et rom. Begynn bakerst.", ["veggen", "bildet på veggen", "sofaen foran bildet", "katten foran sofaen"]], [4, "Bordet er dekket. Hva ligger nederst? Begynn nederst.", ["bordet", "duken", "tallerkenen", "pannekaken", "bærene"]], [4, "Du lager en collage av en gate. Begynn bakerst.", ["himmelen", "husene", "treet foran husene", "sykkelen foran treet"]], [4, "Hvem er nærmest deg i køen? Du står bakerst og ser framover. Begynn med den nærmeste.", ["gutten rett foran deg", "mannen foran gutten", "kvinnen foran mannen", "kassen"]], [5, "En fugl dekker en gren, grenen dekker et vindu, og vinduet er på et hus. Begynn med det nærmeste.", ["fuglen", "grenen", "vinduet", "rommet inni huset"]], [5, "I et akvarium dekker en fisk tangen, og tangen dekker en stein. Begynn med det nærmeste.", ["glasset i akvariet", "fisken", "tangen", "steinen"]], [5, "Et tre dekker en låve, og låven dekker et fjell. En hund dekker treet. Begynn bakerst.", ["fjellet", "låven", "treet", "hunden"]]], "Det som dekkes, må være på plass før det som dekker.");
const DYBT = (deler, sp) => [2, "dybdebilde", ...deler, sp];
const dybdetrykk = trykkO([[2, "dybdebilde", "for", "Trykk på det som er nærmest oss.", "Det som er nærmest, kalles forgrunnen. Det er størst og dekker det som er bak.", "Hva dekker noe annet?", ["bak", "mellom", "for"]], [2, "dybdebilde", "bak", "Trykk på det som er lengst borte.", "Det som er lengst borte, kalles bakgrunnen.", "Hva blir dekket av alt det andre?", ["bak", "mellom", "for"]], [2, "dybdebilde", "mellom", "Trykk på det som er midt imellom nært og fjernt.", "Det kalles mellomgrunnen.", "Ikke det største og ikke det fjerneste.", ["bak", "mellom", "for"]]]);
const tegnOv = tegnO([[1, "Tegn tre epler som dekker litt av hverandre.", ["Jeg ser hele det forreste eplet.", "De to andre er litt gjemt.", "Det er ingen streker gjennom det forreste."], "Tegn det forreste først. La strekene til de andre stoppe der de møter det.", { format: "liggende" }], [3, "Tegn en katt som titter fram bak en kasse.", ["Kassen er hel.", "Bare en del av katten synes.", "Det er ingen kattestreker gjennom kassen."], "Tegn kassen først. Så tegner du ørene, øynene eller halen som stikker fram.", { format: "liggende" }], [5, "Tegn en gate der noe er foran, noe er i midten og noe er bak.", ["Noe dekker noe annet minst to steder.", "Jeg kan peke på det som er nærmest.", "Jeg kan peke på det som er lengst borte."], "Begynn med det forreste. Da vet du hvor de andre strekene skal stoppe.", { format: "liggende" }]]);
ferdighet({
  id: "kh3-overlapping", fag: "kunst", trinn: 3, kap: "Bilder med dybde", navn: "Foran og bak", ikon: "🍎", om: "Vis hva som er nærmest, ved å la noe dekke noe annet.",
  forklar: () => [
    { t: "Et ark er helt flatt. Likevel kan vi få en tegning til å se dyp ut. Det enkleste trikset er å la noe **dekke** noe annet.", f: F.overlapping() },
    { t: "Her ligger eplene på rad. Hvem er nærmest? Det er ikke lett å se.", f: F.overlapping({ paa: false }) },
    { t: "Når noe dekker litt av noe annet, heter det **overlapping**. Det du ser **hele** av, er foran. Det som er litt gjemt, er bak.", f: stabel([["sirkel", 0], ["firkant", 2], ["trekant", 1]], [FFARGE[0], FFARGE[2], FFARGE[1]]) },
    { t: "Slik gjør du det: Tegn det som er **foran**, først. Når du tegner det bak, stopper du streken der den møter det forreste, og fortsetter på den andre siden.", f: F.svg(300, 170, `${A.vis(`<path d="${FORMT.firkant}" transform="translate(115 100)" fill="var(--gul)" stroke="var(--ink)" stroke-width="3"/>`, .2)}${A.tegn(`<path d="M157 62A46 46 0 1 1 157 118" fill="none" stroke="var(--rod)" stroke-width="5" stroke-linecap="round"/>`, 1.4, 2)}`, { alt: "En firkant, og en sirkel som stopper ved kanten av firkanten" }) },
    { t: "Lager du en **collage** eller maler, gjør du motsatt: Det som er langt bak, kommer først. Det du limer på til slutt, havner øverst.", f: F.scene("strand") },
    { t: "Et stort bilde kan ha noe foran, noe i midten og noe bak. Prøv å finne ting som dekker hverandre her.", f: F.scene("fjell") },
    { t: "Pass på to vanlige feller: streker som går tvers gjennom det forreste, og ting som bare rører hverandre i kanten. La dem overlappe tydelig." },
    { t: "**Nå er det din tur.** Finn tre ting på pulten, for eksempel en kopp, en bok og et eple. Sett dem så de dekker litt av hverandre. Tegn dem med blyant på et ark, og begynn med den forreste. Bruk ti minutter. Tegningen virker når en venn kan si hvilken ting som er nærmest, uten å se på pulten." }
  ],
  oppgave: velg({
    1: [spm(OV_Q), spm(OV_Q), sant(OV_S), stabelO, stabelO, dekkerO, tegnOv],
    2: [spm(OV_Q), spm(OV_Q), sant(OV_S), stabelO, stabelO, dekkerO, dybdetrykk],
    3: [spm(OV_Q), spm(OV_Q), sant(OV_S), stabelO, stabelO, dekkerO, limO, tegnOv],
    4: [spm(OV_Q), spm(OV_Q), sant(OV_S), stabelO, dekkerO, limO, limO],
    5: [spm(OV_Q), spm(OV_Q), sant(OV_S), stabelO, limO, limO, feilO([["Jonas tegner en hund foran et hus.", ["Tegn hunden først.", "La strekene til huset stoppe ved hunden.", "Fortsett huset på den andre siden.", "Se om hunden har hel kant.", "Fargelegg hunden og huset."]], ["Sara lager en collage av en skog.", ["Lim på himmelen først.", "Lim på trærne langt borte.", "Lim på trærne i midten.", "Lim på reven til slutt.", "Se om noe dekker noe annet."]]], [["Tegn alt som er gjemt, oppå det som er foran.", "Det som er gjemt, skal ikke synes."], ["La alle tingene stå hver for seg uten å dekke noe.", "Da mister du dybden. La noe dekke noe annet."], ["Visk bort det som er nærmest.", "Det nærmeste skal være helt og tydelig."]], "Hva skal vi kunne se hele av?"), tegnOv]
  }),
  rask: raskO([["Noe dekker noe annet", "overlapping"], ["Det du ser hele av, er", "foran"], ["Det som er litt gjemt, er", "bak"], ["Limes på til slutt", "det forreste"], ["Limes på først", "det bakerste"], ["Bilde av utklipp", "collage"], ["Nærmest i bildet", "forgrunn"], ["Lengst borte i bildet", "bakgrunn"]])
});

/* ================= FORMINSKNING ================= */
// Trær på en slette. p = hvor langt under horisonten stammen står. k = eget mål på størrelsen (ellers riktig)
const HOR = 62;
const SLETTE = (T0, { tall: tl = true, topp = "" } = {}) => F.svg(420, 240, `<rect width="420" height="${HOR}" fill="#cfe9f7"/><rect y="${HOR}" width="420" height="${240 - HOR}" fill="#b9dca0"/><path d="M0 ${HOR}H420" stroke="#6f9a5d" stroke-width="2"/>` + [...T0].map((t, i) => ({ ...t, i })).sort((a, b) => a.p - b.p).map(t => { const y = HOR + t.p, k = t.k || t.p * .0103, x = t.x; return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-6" y="-26" width="12" height="28" fill="#8a5a2b"/><path d="M0 -112L30 -62H16L38 -22H-38L-16 -62H-30Z" fill="#2f7d4a" stroke="#1d4f2f" stroke-width="${2 / Math.max(k, .5)}" stroke-linejoin="round"/></g>${tl ? `<circle cx="${x}" cy="${y + 15}" r="11" fill="#fff" stroke="#22304a" stroke-width="1.5"/><text x="${x}" y="${y + 20}" font-size="15" font-weight="800" text-anchor="middle" fill="#22304a">${t.i + 1}</text>` : ""}`; }).join("") + topp, { alt: "En slette med grantrær som har nummer", maks: 460 });
const SX = [58, 158, 258, 358], DYB = [22, 50, 92, 145];
const slette = (n, r) => { const d = r.bland(DYB), x = r.bland(SX), T0 = x.map((q, i) => ({ x: q, p: d[i] })).sort((a, b) => a.x - b.x), orden = T0.map((t, i) => [i + 1, t.p]).sort((a, b) => b[1] - a[1]).map(q => q[0]), slag = r.av(n === 1 ? ["naer", "fjern"] : n === 2 ? ["naer", "fjern", "rekke"] : n < 5 ? ["rekke", "feil"] : ["feil", "feil", "rekke"]);
  if (slag === "feil") { const i = r.hel(0, 3), stort = T0[i].p < 60, t2 = T0.map((t, j) => j === i ? { ...t, k: { 22: .7, 50: .98, 92: .3, 145: .36 }[t.p] } : t); return { type: "valg", sp: "Alle trærne er like høye i virkeligheten. Ett av dem er tegnet med feil størrelse. Hvilket?", fig: SLETTE(t2), valg: ["1", "2", "3", "4"], svar: String(i + 1), hint: "Se hvor stammen står. Langt oppe mot horisonten skal trærne være små.", losning: `Tre ${i + 1} står ${stort ? "langt borte, men er tegnet stort" : "nær oss, men er tegnet lite"}. Jo nærmere horisonten et tre står, jo mindre skal det være.` }; }
  if (slag === "rekke") return { type: "rekke", sp: "Alle trærne er like høye i virkeligheten. Begynn med det som er nærmest deg.", fig: SLETTE(T0), svar: orden.map(i => "tre " + i), hint: "Det nærmeste er størst og står lengst ned.", losning: `Fra nærmest til fjernest: ${orden.map(i => "tre " + i).join(", ")}. Trærne blir mindre jo lenger borte de er.` };
  return { type: "valg", sp: slag === "naer" ? "Alle trærne er like høye i virkeligheten. Hvilket er nærmest deg?" : "Alle trærne er like høye i virkeligheten. Hvilket er lengst borte?", fig: SLETTE(T0), valg: ["1", "2", "3", "4"], svar: String(slag === "naer" ? orden[0] : orden[3]), hint: slag === "naer" ? "Det nærmeste ser størst ut." : "Det fjerneste ser minst ut.", losning: slag === "naer" ? `Tre ${orden[0]} er størst og står lengst ned på sletta. Da er det nærmest.` : `Tre ${orden[3]} er minst og står like ved horisonten. Da er det lengst borte.` }; };
const avstand = (n, r) => { const v = r.av(n < 4 ? ["halv", "flere"] : ["halv", "flere", "tre"]), hva = r.av([["Lyktestolpen", "lyktestolper"], ["Treet", "trær"], ["Gjerdestolpen", "gjerdestolper"], ["Seilbåten", "seilbåter"]]); if (v === "halv") { const a = r.hel(3, 9) * 2; return { type: "tall", sp: `${hva[0]} foran på tegningen er ${a} cm høy${hva[0] === "Treet" ? "t" : ""}. Den neste er dobbelt så langt unna og skal tegnes halvparten så høy. Hvor mange cm?`.replace("høyt. Den neste", "høyt. Det neste").replace(/Det neste er dobbelt så langt unna og skal tegnes halvparten så høy\./, "Det neste er dobbelt så langt unna og skal tegnes halvparten så høyt."), svar: a / 2, enhet: "cm", hint: "Halvparten er å dele i to like deler.", losning: `Halvparten av ${a} cm er ${a / 2} cm. Dobbelt så langt unna ser ting halvparten så høye ut.` }; }
  if (v === "flere") { const a = r.av([16, 24, 32, 40]); return { type: "tall", sp: `Du tegner tre ${hva[1]}. Den første er ${a} cm høy, og hver av de neste er halvparten så høy som den forrige. Hvor høy er den tredje?`.replace("tre trær. Den første er", "tre trær. Det første er").replace("tre trær. Det første er " + a + " cm høy, og hver av de neste er halvparten så høy", "tre trær. Det første er " + a + " cm høyt, og hvert av de neste er halvparten så høyt").replace(hva[1] === "trær" ? "Hvor høy er den tredje?" : "§", "Hvor høyt er det tredje?").replace(hva[1] === "trær" ? "som den forrige" : "§", "som det forrige"), svar: a / 4, enhet: "cm", hint: "Halver to ganger.", losning: `Først ${a} cm, så ${a / 2} cm, og så ${a / 4} cm.` }; }
  const a = r.hel(4, 9), k = r.hel(2, 3); return { type: "tall", sp: `Et hus er 6 meter høyt, og en mann er 2 meter. Mannen står rett ved huset. På tegningen er mannen ${k} cm høy. Hvor høyt skal huset være på tegningen?`, svar: 3 * k, enhet: "cm", hint: "Hvor mange menn oppå hverandre er like høyt som huset?", losning: `Huset er like høyt som tre menn. ${k} + ${k} + ${k} = ${3 * k} cm. Når to ting står like langt unna, tegner vi dem med riktig forhold.` }; };
FIG.dyp = () => F.scene("fjell"); FIG.feilfjell = () => F.scene("fjell", { storrelse: false });
const FO_Q = lesQ(`
1 # En bil kjører bort fra deg. Hva skjer med den slik du ser det? # Den ser mindre og mindre ut. # Den ser større og større ut.|Den ser akkurat like stor ut.|Den bytter farge. # Bilen er like stor, men den ser liten ut når den er langt unna. # Tenk på en bil på en lang, rett vei.
1 # To venner er like høye. Den ene står langt borte. Hvem ser minst ut? # den som er langt borte # den som er nærmest|begge ser like store ut|den som har lue # Jo lenger unna, jo mindre ser vi ting. # Hvem er lengst unna?
1 # Hvordan tegner du et tre som er langt borte? # lite # stort|opp ned|rødt # Ting langt borte ser små ut. # Se på trær gjennom vinduet.
1 # Hvorfor kan du dekke et helt fjell med tommelen? # Fjellet er langt unna. # Fjellet er mykt.|Tommelen vokser.|Fjellet er av papir. # Det som er langt borte, ser lite ut. # Prøv selv med et hus i det fjerne.
1 # Hva heter streken der himmelen møter havet eller bakken? # horisonten # kanten|rammen|skyggen # Horisonten er alltid i høyde med øynene dine. # Du ser den tydelig ved havet.
2 # Hva heter det når vi tegner det fjerne mindre? # forminskning # forstørrelse|speiling|fletting # Ordet kommer av «mindre». # Hør etter ordet «min» inni.
2 # Du tegner to like hus på en vei. Det ene er langt borte. Hvor på arket tegner du det? # høyere opp, nærmere horisonten # helt nederst på arket|oppå himmelen|utenfor arket # På flat mark flytter ting seg opp mot horisonten når de er lenger unna. # Hvor slutter veien?
2 # Hvilket er nærmest når alle båtene er like store i virkeligheten? # den som er tegnet størst # den som er tegnet minst|den som er blå|den som ligger midt på # Stor på tegningen betyr nær. # Hva ser vi stort?
2 # Hvor tydelig ser du blader på et tre langt borte? # Jeg ser bare en grønn form. # Jeg ser hvert eneste blad.|Jeg ser åre og stilk på alle.|Jeg ser baksiden av bladene. # Langt borte forsvinner detaljene. Tegn mange detaljer bare på det som er nært. # Se ut av vinduet.
2 # En flue sitter på vinduet, og en fugl flyr langt borte. Fluen ser størst ut. Hvorfor? # Fluen er mye nærmere. # Fluen er større enn fuglen.|Fuglen har krympet i regnet.|Vinduet gjør alt lite. # Avstanden avgjør hvor stort noe ser ut. # Er fluen egentlig størst?
3 # En lang, rett vei blir smalere og smalere på en tegning. Hvorfor? # Veien er lengre unna oppe på arket. # Veien er bygd for smal.|Blyanten går tom.|Bilene trenger ikke plass der. # Veien er like bred hele veien, men langt borte ser alt mindre ut. # Er veien egentlig smal der borte?
3 # Lyktestolpene langs veien tegnes kortere og kortere. Hva mer må du gjøre? # tegne dem tettere sammen # tegne dem lenger fra hverandre|tegne dem tykkere|tegne dem over veien # Mellomrommene ser også mindre ut langt borte. # Hva skjer med avstanden mellom dem?
3 # Hvordan får du en elefant til å virke langt borte? # tegner den liten og nær horisonten # tegner den stor og nederst|tegner den med mange rynker|tegner den foran et tre # Liten størrelse og plass høyt på bakken gir avstand. # Hva gjør avstand med størrelsen?
3 # Barnet er tegnet like høyt som huset bak. Hva kan det bety? # Barnet står mye nærmere oss. # Barnet er blitt til en kjempe.|Huset er malt feil farge.|Barnet er inne i huset. # Det nære ser stort ut ved siden av det fjerne. # Hvor står barnet?
3 # Du vil at en fisk skal virke nær. Hva gjør du? # tegner den stor med tydelige skjell # tegner den liten og lys|tegner den bak alt annet|tegner bare halen langt borte # Det nære er stort og har detaljer. # Hva ser du godt på nært hold?
4 # Alle på tegningen er like store, men de skal stå langt fra hverandre på en mark. Hva mangler? # forminskning # flere farger|en ramme|en overskrift # De som er langt unna, må tegnes mindre. # Hva skjer med størrelsen?
4 # Hva er sant om horisonten når du sitter på huk? # Den følger øyehøyden din og flytter seg ned. # Den blir stående på samme sted i fjellet.|Den forsvinner alltid.|Den kommer over hodet ditt. # Horisonten er alltid i øyehøyde. Du ser det best ved havet. # Hvor er øynene dine?
4 # Hvilke to triks sammen gir mest dybde? # overlapping og forminskning # ramme og navn|glitter og lim|linjal og viskelær # Noe dekker, og noe blir mindre. Sammen er det lett å se hva som er nært. # Hva har du lært om foran og bak?
4 # Et tårn er tegnet lite, men det dekker en stor bjørn. Hva må være sant? # Tårnet er foran bjørnen. # Bjørnen er foran tårnet.|Tårnet er langt bak bjørnen.|Begge er like langt unna. # Det som dekker, er alltid foran, også når det er lite. Kanskje er det et leketårn. # Hvem dekker hvem?
4 # Fjell langt borte tegnes ofte lyse og blå. Hvorfor? # Lufta mellom gjør dem utydelige. # Alle fjell er av blå stein.|Fjell er blå for å pynte.|Blå blyanter er lettest å finne. # Det ligger mye luft mellom deg og fjellet, og den gjør fargene lysere og kaldere. # Hva er det mellom deg og fjellet?
5 # Du skal lage et bilde der en maur ser større ut enn en hund. Hvordan? # Mauren helt nær og hunden langt borte. # Mauren bak hunden.|Begge like langt unna.|Hunden nær og mauren ved horisonten. # Det nære ser stort ut. Slik lager også fotografer morsomme bilder. # Hvor må mauren være?
5 # Hanna tegner et tog som kjører mot oss. Hvilken vogn skal være størst? # den første, nærmest oss # den siste, lengst borte|den midterste|alle like store # Vognene blir mindre bakover. # Hvem er nærmest?
5 # Henrik tegnet små trær nederst og store trær oppe ved horisonten. Hva har skjedd? # Størrelsene er byttet om. # Trærne har for mange greiner.|Han har brukt feil papir.|Ingenting, slik ser vi en mark. # Nederst er nært og skal være stort. Ved horisonten er det langt unna og lite. # Hvor er det nært, og hvor er det fjernt?
5 # En fugl flyr høyt på himmelen og nærmer seg oss. Hvor på arket flytter vi den? # lenger opp og gjør den større # ned til horisonten og gjør den mindre|ut av arket og gjør den lik|ned på bakken og gjør den lys # På himmelen er det motsatt av på bakken: Det fjerne er nær horisonten, og det nære er høyt oppe. # Hvor er fugler langt borte: høyt oppe eller nede ved horisonten?
5 # Et foto viser en mann som «holder» sola mellom to fingre. Hvordan er det gjort? # Sola er langt unna og ser liten ut. # Sola er blitt mindre.|Mannen er svært høy.|Fotoet er tatt om natta. # Fingrene er nær kameraet, og sola er svært langt borte. # Hva er nært, og hva er fjernt?
`);
const FO_S = lesS(`
1 # Det som er langt borte, ser lite ut. # Det som er langt borte, ser stort ut.
1 # Tegn det nærmeste størst. # Tegn det nærmeste minst.
2 # Himmel og hav møtes i horisonten. # Himmel og hav møtes i rammen.
2 # Langt borte ser vi få detaljer. # Langt borte ser vi flest detaljer.
3 # En rett vei ser smalere ut langt borte. # En rett vei ser bredere ut langt borte.
3 # Mellomrommene blir også mindre langt borte. # Mellomrommene blir større langt borte.
4 # Fjell i det fjerne tegnes gjerne lyse. # Fjell i det fjerne tegnes gjerne mørkest.
4 # Horisonten er i høyde med øynene dine. # Horisonten er alltid nederst på arket.
5 # En maur nær deg kan dekke et helt hus. # En maur er alltid minst på et bilde.
5 # Hvor stort vi tegner noe, kan vise avstanden. # Hvor stort vi tegner noe, sier aldri noe om avstanden.
`);
const FO_T = lesT(`
0 # tegnes stort
0 # har mange detaljer
0 # står langt nede på marka
0 # dekker det som er bak
0 # har sterke, tydelige farger
1 # tegnes lite
1 # har få detaljer
1 # står like ved horisonten
1 # blir dekket av det som er foran
1 # har lyse og litt blå farger
`);
const tegnFo = tegnO([[2, "Tegn en rett vei som går langt bort. Tegn tre like trær langs veien.", ["Veien er bred nederst og smal ved horisonten.", "Det nærmeste treet er størst.", "Det fjerneste treet er minst."], "Tegn horisonten først. Trærne blir mindre jo nærmere horisonten de står.", { format: "liggende", bunn: "dybde" }], [4, "Tegn to like hus. Det ene er nært, og det andre er langt borte.", ["Det nære huset er størst og har flest detaljer.", "Det fjerne huset står nærmere horisonten.", "Jeg har bare enkle former på det fjerne huset."], "Vinduer og dørhåndtak hører til på det nære huset. Langt borte ser vi bare formen.", { format: "liggende" }]].map(x => { const o = { ...x[4] }; delete o.bunn; return [...x.slice(0, 4), o]; }));
ferdighet({
  id: "kh3-forminskning", fag: "kunst", trinn: 3, kap: "Bilder med dybde", navn: "Stort nært, lite langt borte", ikon: "🌲", om: "Tegn det fjerne mindre, så bildet får dybde.",
  forklar: () => [
    { t: "Lukk det ene øyet og hold opp tommelen. Nå kan du dekke et helt hus! Det som er langt borte, ser **lite** ut. Det som er nært, ser **stort** ut." },
    { t: "Disse trærne er like høye i virkeligheten. Tre 1 er nærmest, og tre 4 er lengst borte. Å tegne det fjerne mindre heter **forminskning**.", f: SLETTE([{ x: 60, p: 145 }, { x: 170, p: 92 }, { x: 268, p: 50 }, { x: 358, p: 22 }]) },
    { t: "Streken der himmel og jord møtes, heter **horisonten**. Den er i høyde med øynene dine. Langt borte står trærne nær horisonten. Nært står de lenger ned.", f: F.scene("fjell", { linje: true }) },
    { t: "Bladene på et tre nær deg kan du telle. Langt borte ser du bare en grønn form. Gi derfor **detaljer** til det som er nært, og hold det fjerne enkelt." },
    { t: "En lang vei blir smalere og smalere, og stolpene kommer tettere. Alt blir mindre med avstanden, også mellomrommene.", f: F.svg(400, 220, `<rect width="400" height="80" fill="#cfe9f7"/><rect y="80" width="400" height="140" fill="#b9dca0"/><path d="M90 220L196 80H204L310 220Z" fill="#8b919c"/>` + [[62, 208, .92], [131, 144, .46], [165.5, 112, .23], [183, 96, .115]].map(([x, y, k], i) => A.inn(`<path d="M${x} ${y}v${-205 * k}" stroke="#4a3520" stroke-width="${9 * k + 1}"/><circle cx="${x}" cy="${y - 205 * k}" r="${11 * k + 1}" fill="#ffd84d" stroke="#4a3520"/>`, .3 + i * .5)).join(""), { alt: "En rett vei med lyktestolper som blir mindre" }) },
    { t: "Her er størrelsene feil: Trærne langt borte er like store som det nærmeste. Ser du at bildet blir flatt?", f: F.scene("fjell", { storrelse: false }) },
    { t: "Bruk to triks sammen: Noe **dekker** noe annet, og det fjerne blir **mindre**. Da ser alle hva som er nært." },
    { t: "**Nå er det din tur.** Finn et sted der du ser langt, for eksempel ved et vindu. Tegn horisonten først. Tegn så én ting som er nær, én midt på og én langt borte. Bruk blyant og et kvarter. Mål med tommelen: Hvor mange tomler høy er hver ting? Tegningen virker når en venn kan peke på det nærmeste og det fjerneste med en gang." }
  ],
  oppgave: velg({
    1: [spm(FO_Q), spm(FO_Q), sant(FO_S), slette, slette, sort("Nært eller langt borte?", ["Nært", "Langt borte"], FO_T, 4, "Det du ser godt, er nært.")],
    2: [spm(FO_Q), spm(FO_Q), sant(FO_S), slette, slette, sort("Nært eller langt borte?", ["Nært", "Langt borte"], FO_T, 6, "Det du ser godt, er nært."), tegnFo],
    3: [spm(FO_Q), spm(FO_Q), sant(FO_S), slette, slette, avstand, sort("Nært eller langt borte?", ["Nært", "Langt borte"], FO_T, 8, "Det du ser godt, er nært."), tegnFo],
    4: [spm(FO_Q), spm(FO_Q), sant(FO_S), slette, slette, avstand, avstand, tegnFo],
    5: [spm(FO_Q), spm(FO_Q), sant(FO_S), slette, slette, avstand, feilO([["Amina tegner en strand med tre båter.", ["Tegn horisonten først.", "Tegn den nærmeste båten størst.", "Tegn den fjerneste like ved horisonten.", "Gi den nærmeste båten flest detaljer.", "Hold den fjerneste båten enkel."]], ["Emil tegner en vei med lyktestolper.", ["Tegn horisonten på tvers av arket.", "La veien bli smalere oppover.", "Tegn den nærmeste stolpen høyest.", "La stolpene komme tettere langt borte.", "Tegn de fjerneste stolpene tynne."]]], [["Tegn den fjerneste med flest detaljer.", "Langt borte forsvinner detaljene."], ["Bruk linjal, så alle blir nøyaktig like høye.", "Det fjerne skal være mindre."], ["Sett det nærmeste helt oppe ved horisonten.", "Det nærmeste står langt nede på arket."]], "Hva skjer med størrelse og detaljer langt borte?")]
  }),
  rask: raskO([["Langt borte tegnes", "lite"], ["Nært tegnes", "stort"], ["Der himmel møter hav", "horisonten"], ["Å tegne det fjerne mindre", "forminskning"], ["Langt borte ser vi få", "detaljer"], ["Halvparten av 12 cm", "6 cm"], ["Dekker noe annet", "overlapping"], ["Fjerne fjell er ofte", "lyse og blå"]])
});

/* ================= UTSNITT ================= */
const UT_Q = lesQ(`
1 # Hva er et utsnitt? # den delen vi velger å vise # et hull midt i et papir|en tegning av ei saks|et bilde helt uten farger # Når du tar et bilde, velger du hva som får være med. # Tenk på en ramme du flytter rundt.
1 # Hva ser vi mest av her? # hunden # måka|benken|havet # Fotografen har gått nær hunden. # Hva fyller bildet? # u:hund
1 # Hva ser vi mest av her? # barnet med is # benken i solen|hunden|måka på taket # Utsnittet er nært, så vi ser ansiktet godt. # Hva fyller bildet? # u:barn
1 # Hva ser vi mest av her? # måka # hunden|isen|benken # Resten av stranda er klippet bort. # Hva fyller bildet? # u:måke
1 # Hva må du gjøre før du tar bilde av en venn? # spørre om det er greit # telle høyt til hundre|gjemme deg bak et tre|be om penger for det # Alle bestemmer selv om de vil være med på bilde. # Hvem bestemmer over ansiktet ditt?
1 # Du vil at blomsten skal fylle hele bildet. Hva gjør du? # går nærmere # går lenger bort|lukker øynene|snur ryggen til # Nær motivet blir det stort i bildet. # Hva skjer når du går bort?
2 # Hva kaller vi et bilde tatt helt nede fra bakken og opp? # froskeperspektiv # fugleperspektiv|rumpetrollperspektiv|fiskeperspektiv # Vi ser som en frosk. # Hvilket dyr sitter på bakken?
2 # Hva kaller vi et bilde tatt høyt oppe fra og ned? # fugleperspektiv # froskeperspektiv|museperspektiv|katteperspektiv # Vi ser som en fugl. # Hvem ser verden ovenfra?
2 # Hvordan er dette bildet tatt? # nede fra bakken og opp # høyt oppe og ned|fra siden i vanlig høyde|gjennom et nøkkelhull # Personen ser høy ut, og vi ser mye himmel. # Hvor var kameraet? # frosk
2 # Hvordan er dette bildet tatt? # høyt oppe og ned # nede fra bakken og opp|fra siden i vanlig høyde|gjennom et nøkkelhull # Vi ser bakken rundt, og personen ser liten ut. # Hvor var kameraet? # fugl
2 # Hva er et motiv? # det bildet handler om # rammen rundt bildet|en knapp på kameraet|den som ser på bildet # Motivet kan være en person, et dyr eller en ting. # Hva vil fotografen vise?
2 # Bildet ditt er blitt uskarpt. Hva hjelper mest? # holde kameraet helt i ro # riste litt på kameraet|løpe mens du tar det|ta det med lukkede øyne # Støtt armene mot kroppen eller mot et bord. # Hva skjer når noe rister?
3 # Hvordan virker en person fotografert i froskeperspektiv? # stor og mektig # liten og alene|usynlig|akkurat som ellers # Vi må se opp på personen. # Tenk på hvordan en voksen ser ut for et lite barn. # frosk
3 # Hvordan virker en person fotografert i fugleperspektiv? # liten # svært stor|farlig nær|akkurat som ellers # Vi ser ned på personen, og bakken fyller mye. # Hvordan ser folk ut fra et tårn? # fugl
3 # Hvorfor går vi ned på kne når vi tar bilde av et lite barn eller en hund? # Da ser vi ansiktet i øyehøyde. # Da blir kameraet varmere.|Da blir bildet alltid svart-hvitt.|Da slipper vi å spørre om lov. # I samme høyde møter vi blikket, og bildet kjennes nært. # Hvor er øynene til hunden?
3 # Hva gjør en port foran motivet i et bilde? # Den lager en ramme rundt motivet. # Den skjuler hele motivet.|Den gjør bildet uskarpt.|Den bytter ut himmelen. # Det mørke rundt leder blikket inn mot fyret. # Hvor går blikket ditt? # k:ramme:fyr
3 # Fyret står ikke midt i bildet, men litt til siden. Hva gir det? # luft og plass til havet # et fyr som ser ødelagt ut|en feil vi må klippe bort|et bilde uten motiv # Mange setter motivet en tredel inn fra kanten. Da får det plass rundt seg. # Hva mer får du se? # k:tredel:fyr
3 # Hva er tomrom i et bilde? # rolig plass rundt motivet # et hull i arket|en feil i kameraet|det mørkeste stedet i bildet # Mye plass får motivet til å virke lite og stille. # Se på alt som er tomt. # k:tomrom:fyr
4 # Du vil vise at en sti er lang. Hva er lurt? # la stien gå fra kanten og innover i bildet # ta bilde av bare én stein|snu kameraet mot himmelen|dekke stien med hånda # Linjer leder blikket inn i bildet. # Hvor vil du at blikket skal gå?
4 # På bildet av bestemor stikker det en lampe opp bak hodet. Hva gjør du? # flytter deg et skritt til siden # tar det samme bildet en gang til|ber henne om å holde pusten|lukker det ene øyet # Se alltid på bakgrunnen før du trykker. # Hva kan du endre på selv?
4 # Hva er bra med bryggen på dette bildet? # Den leder blikket mot fyret. # Den skjuler fyret helt.|Den gjør bildet rundt.|Den er mye mindre enn båten. # Linjene på bryggen peker innover. # Følg plankene med øynene. # k:linjer:fyr
4 # To like halvdeler speiler hverandre. Hva heter det? # symmetri # tomrom|utsnitt|diagonal # Da kjennes bildet rolig og stødig. # Du har det i ansiktet ditt også. # k:symmetri:fyr
4 # En venn sier nei til at du deler bildet. Hva gjør du? # lar være å dele det # deler det bare med tre|deler det uten navn|venter til i morgen og deler det # Nei betyr nei. Når det gjelder barn, skal foresatte også spørres. # Hvem er på bildet?
4 # Du klipper bort mye av bakgrunnen på et bilde. Hva skjer? # Motivet blir viktigere. # Motivet blir borte.|Bildet får flere farger.|Kameraet blir bedre. # Det heter å beskjære. Det vi ikke trenger, tar vi bort. # Hva er igjen å se på?
5 # Et bilde i avisa viser fem folk tett sammen. Et større bilde viser en tom plass rundt. Hva kan utsnittet gjøre? # få det til å se fullt ut # lage flere folk på plassen|endre været den dagen|skrive en ny overskrift # Utsnittet bestemmer hva vi får vite. Spør alltid: Hva er utenfor bildet? # Hva så vi ikke først?
5 # Du skal lage en plakat om en liten bille. Hvilket utsnitt velger du? # helt nært, så vi ser beina og skallet # hele skogen med billen et sted|bare himmelen over billen|baksiden av et tre # Nært viser detaljer vi ellers ikke ser. # Hva er spesielt med billen?
5 # Bildet av klatreveggen skal virke høyt og litt skummelt. Hvor står du? # nederst og tar bildet oppover # langt unna på en benk|rett foran i vanlig høyde|med ryggen til veggen # Da ruver veggen over oss. # Hvilken vinkel får ting til å virke store?
5 # Du har tatt ti bilder av det samme. Hva er et godt neste steg? # velge det beste og si hvorfor # dele alle ti|slette alle uten å se|velge det første uten å se på resten # Fotografer tar mange bilder og velger. Å velge er en del av jobben. # Hva gjør et godt bilde godt?
5 # Hvorfor kan to personer ta helt ulike bilder av samme strand? # De velger ulikt utsnitt og ulik vinkel. # Stranda flytter seg hele tiden.|Bare ett av bildene kan være ekte.|Kameraet bestemmer alt selv. # Et bilde viser også hva fotografen synes er viktig. # Hva bestemmer fotografen?
`);
FIG.frosk = () => F.kameravinkel("frosk"); FIG.fugl = () => F.kameravinkel("fugl"); FIG.normal = () => F.kameravinkel("normal");
const UT_S = lesS(`
1 # Går du nærmere, blir motivet større. # Går du nærmere, blir motivet mindre.
1 # Spør før du tar bilde av noen. # Du trenger ikke spørre før du tar bilde av noen.
2 # Fugleperspektiv er sett ovenfra. # Fugleperspektiv er sett nedenfra.
2 # Froskeperspektiv er sett nedenfra. # Froskeperspektiv er sett ovenfra.
3 # Motivet trenger ikke stå midt i bildet. # Motivet må alltid stå midt i bildet.
3 # Tomrom kan gi ro i et bilde. # Tomrom ødelegger alltid et bilde.
4 # Linjer kan lede blikket mot motivet. # Linjer i et bilde må alltid viskes bort.
4 # Å beskjære er å klippe bort litt av bildet. # Å beskjære er å male over hele bildet.
5 # Utsnittet kan endre hva vi tror. # Et foto viser alltid hele sannheten.
5 # Den som er på bildet, kan si nei til deling. # Den som tok bildet, kan alltid dele det.
`);
const UTB = [["hund", "hunden"], ["barn", "barnet som spiser is"], ["måke", "måka"], ["benk", "den som sitter på benken"]];
const HVORDAN = { frosk: "nedenfra og opp", normal: "i øyehøyde", fugl: "ovenfra og ned" };
const utvalg = (n, r) => { if (r.sjanse(.5)) { const [k, t] = r.av(UTB); return { type: "valg", sp: `Du vil fortelle om ${t}. Hvilket utsnitt passer best?`, svar: { f: F.utsnitt(k) }, feil: r.trekk(UTB.filter(x => x[0] !== k), n < 3 ? 2 : 3).map(x => ({ f: F.utsnitt(x[0]) })), hint: "Hvem fyller bildet?", losning: `I det riktige utsnittet er ${t} stor og tydelig, og resten er klippet bort.` }; }
  const [k, t] = r.av(n < 3 ? [["frosk", "Hvilket bilde er tatt nede fra bakken?"], ["fugl", "Hvilket bilde er tatt høyt ovenfra?"], ["normal", "Hvilket bilde er tatt i øyehøyde?"]] : [["frosk", "Du vil at personen skal virke stor og mektig. Hvilket bilde velger du?"], ["fugl", "Du vil at personen skal virke liten og alene. Hvilket bilde velger du?"], ["normal", "Du vil at personen skal virke som en venn du møter. Hvilket bilde velger du?"]]); return { type: "valg", sp: t, svar: { f: FIG[k]() }, feil: ["frosk", "normal", "fugl"].filter(x => x !== k).map(x => ({ f: FIG[x]() })), hint: "Hvor høyt er kameraet?", losning: { frosk: "Froskeperspektiv er sett nedenfra. Da virker personen stor.", fugl: "Fugleperspektiv er sett ovenfra. Da virker personen liten.", normal: "I øyehøyde møter vi personen som en venn." }[k] }; };
const KOMPN = [["ramme", "noe rundt lager en ramme"], ["symmetri", "to halvdeler som er like"], ["tomrom", "mye stille plass"], ["linjer", "linjer som peker innover"], ["diagonal", "en skrå linje over bildet"]];
const kompar = (n, r) => { const m = r.av(["fyr", "tre"]), l = r.trekk(KOMPN, n < 4 ? 3 : 4); return { type: "par", sp: "Hva er spesielt med hvert bilde?", par: l.map(([k, t]) => [{ f: F.komposisjon(k, m) }, t]), hint: "Se på det som er rundt motivet.", losning: l.map(([k, t]) => `${stor1(t)}: ${{ ramme: "blikket ledes inn mot motivet.", symmetri: "bildet kjennes rolig og stødig.", tomrom: "motivet virker lite og alene.", linjer: "blikket følger linjene.", diagonal: "bildet får fart."}[k]}`).join("\n") }; };
const utsim = (n, r) => { if (r.sjanse(.5)) { const stor = r.sjanse(.5), z = stor ? r.av([84, 90, 96]) : r.av([28, 32, 36]); return { type: "sim", sp: stor ? r.av(["Bildet skal vise hele stranda. Still inn størrelsen på rammen.", "Vi skal se hvor barnet er. Lag en oversikt med rammen."]) : r.av(["Bildet skal vise noe helt nært. Still inn størrelsen på rammen.", "Klipp bort det meste, så utsnittet blir nært."]), sim: "utsnitt", start: { x: 62, y: 66, z: stor ? r.av([24, 30, 40]) : r.av([80, 90, 100]) }, maal: { storrelse: stor ? [76, 100] : [24, 42] }, riktige: { z }, vis: ["z"], hint: "Les av hva utsnittet heter mens du drar.", losning: stor ? "En stor ramme tar med nesten alt. Det heter en oversikt, og den viser hvor vi er." : "En liten ramme tar bare med en bit. Da er utsnittet nært, og vi ser detaljer." }; }
  const k = r.av(["frosk", "fugl", "normal"]), h = { frosk: r.av([.2, .3, .4]), fugl: r.av([3, 3.4, 3.8]), normal: r.av([1.4, 1.5, 1.6]) }[k]; return { type: "sim", sp: { frosk: "Still inn kameraet så personen virker stor og mektig.", fugl: "Still inn kameraet så personen virker liten og alene.", normal: "Still inn kameraet så vi møter personen i øyehøyde." }[k], sim: "kameravinkel", start: { hoy: k === "normal" ? r.av([.2, 3.6]) : k === "frosk" ? r.av([1.5, 3]) : r.av([.3, 1.5]) }, maal: { hoyde: { frosk: [.1, .7], fugl: [2.1, 4], normal: [.8, 2] }[k] }, riktige: { hoy: h }, hint: "Dra kameraet opp og ned, og se hva som skjer.", losning: { frosk: "Lavt kamera er froskeperspektiv. Personen ruver over oss.", fugl: "Høyt kamera er fugleperspektiv. Personen ser liten ut.", normal: "Rundt halvannen meter er omtrent øyehøyde." }[k] }; };
const tegnUt = tegnO([[2, "Tegn det samme eplet to ganger: først hele eplet med bordet rundt, så bare en bit av det, helt nært.", ["Det første bildet viser hele eplet.", "I det andre går eplet ut over kanten.", "Jeg har tegnet flere detaljer i det nære bildet."], "Nært kan du ta med flekker, stilken og lyset som blinker. Kanten av arket klipper av resten.", { format: "liggende" }], [4, "Tegn et hus sett nede fra bakken, slik en frosk ser det.", ["Døra er stor og nær.", "Huset blir smalere oppover.", "Jeg ser mye himmel."], "Sett horisonten langt nede på arket. Det som er høyt oppe, er lenger unna og blir smalere.", { format: "staaende" }]]);
ferdighet({
  id: "kh3-utsnitt", fag: "kunst", trinn: 3, kap: "Bilder med dybde", navn: "Velg utsnitt", ikon: "📷", om: "Bestem hva som får være med i bildet, og hvor du ser det fra.",
  forklar: () => [
    { t: "Her er en brygge ved stranda, og det skjer mye. En fotograf kan ikke vise alt like godt. Hun må **velge**.", f: F.utsnitt("hele") },
    { t: "Den delen du velger, heter **utsnitt**. Her har fotografen gått nær barnet. Nå handler bildet om isen.", f: F.utsnitt("barn") },
    { t: "Samme sted, et annet utsnitt. Nå handler bildet om hunden. **Motivet** er det bildet handler om.", f: F.utsnitt("hund") },
    { t: "Dra i gliderne, så flytter du rammen. Finn ditt eget bilde. Hva vil du fortelle?", f: F.sim("utsnitt", { z: 50 }, { vis: ["x", "y", "z"] }) },
    { t: "Du kan også velge **hvor du ser fra**. Nede fra bakken heter det **froskeperspektiv**, og da virker folk store. Høyt oppe fra heter det **fugleperspektiv**, og da virker de små.", f: `<div style="display:flex;gap:8px;justify-content:center">${F.kameravinkel("frosk", { navn: true })}${F.kameravinkel("fugl", { navn: true })}</div>` },
    { t: "Motivet trenger ikke stå midt i bildet. Litt til siden gir plass og luft. En port kan være ramme, og linjer kan lede blikket.", f: rad([["k:tredel:fyr", "litt til siden"], ["k:ramme:fyr", "port som ramme"]], 165) },
    { t: "**Spør alltid** før du tar bilde av noen, og spør igjen før du deler det. Når det er barn på bildet, skal foresatte også spørres. Nei betyr nei." },
    { t: "**Nå er det din tur.** Klipp et hull på 6 × 9 cm midt i et ark. Det er rammen din. Velg én ting, for eksempel en sko. Se på den gjennom rammen: helt nært, langt borte, nedenfra og ovenfra. Ta bilde av de fire utsnittene, eller tegn dem. Bruk tjue minutter. Det virker når en venn kan si hva som er forskjellig på bildene, og hvilket som er mest spennende." }
  ],
  oppgave: velg({
    1: [spm(UT_Q), spm(UT_Q), sant(UT_S), utvalg, utvalg, utsim],
    2: [spm(UT_Q), spm(UT_Q), sant(UT_S), utvalg, utvalg, utsim, tegnUt],
    3: [spm(UT_Q), spm(UT_Q), sant(UT_S), utvalg, utsim, kompar, kompar, tegnUt],
    4: [spm(UT_Q), spm(UT_Q), sant(UT_S), utvalg, utsim, kompar, rekkeO([[4, "Ta et godt bilde: Sett i rekkefølge.", ["Finn et motiv, og spør om lov hvis det er folk med.", "Velg utsnitt og vinkel.", "Hold kameraet i ro, og ta bildet.", "Velg det beste bildet."]], [4, "Fra langt unna til nært: Sett utsnittene i rekkefølge.", ["hele stranda", "barnet og hunden", "ansiktet til barnet", "tunga på isen"]], [4, "Kameraet går fra gulvet til taket. Begynn nederst.", ["helt nede ved gulvet", "øyehøyden til en hund", "øyehøyden til et barn", "rett under taket"]]], "Hva kommer først?")],
    5: [spm(UT_Q), spm(UT_Q), sant(UT_S), utvalg, utsim, kompar, feilO([["Yusuf skal ta bilde av lagkameratene.", ["Spør alle om det er greit.", "Se etter rot i bakgrunnen.", "Gå ned i øyehøyde.", "Hold kameraet i ro.", "Velg det beste bildet sammen med dem."]], ["Tiril skal ta bilde av en liten blomst.", ["Gå helt nær.", "Legg deg ned i gresset.", "Finn en rolig bakgrunn.", "Prøv flere utsnitt.", "Se på bildene, og velg ett."]]], [["Del bildet på nettet med en gang uten å spørre.", "Spør alltid før du deler bilder av noen."], ["Rist litt på kameraet idet du trykker.", "Da blir bildet uskarpt."], ["Gå så langt bort at motivet blir en prikk.", "Da ser vi ikke hva bildet handler om."]], "Blir bildet tydelig, og er det greit for alle?")]
  }),
  rask: raskO([["Sett ovenfra", "fugleperspektiv"], ["Sett nedenfra", "froskeperspektiv"], ["Det bildet handler om", "motivet"], ["Delen vi velger å vise", "utsnitt"], ["To like halvdeler", "symmetri"], ["Stille plass rundt", "tomrom"], ["Klippe bort litt av bildet", "beskjære"], ["Gjør dette før du tar bilde", "spør om lov"]])
});
}
