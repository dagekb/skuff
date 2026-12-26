/* Stjernereisen: mat og helse, 2. trinn, andre del (jord og gård, sammen rundt bordet, ta vare på maten). Første del er mathelse-2.js. */
{
/* ---------- Hjelpere (de samme øverst i mathelse-2.js) ---------- */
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
const rad = l => `<div style="display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap">${l.map(x => `<div style="flex:0 1 auto;min-width:50px;max-width:190px;text-align:center">${x}</div>`).join("")}</div>`;
const fg = (e, b) => { if (!e) return undefined; const l = e.split(" ").filter(Boolean); return l.length < 2 ? tegn1(l[0], b || 160) : rad(l.map(x => tegn1(x, b || (l.length > 3 ? 74 : l.length > 2 ? 94 : 120)))); };
// Bilder med tekst under, på rad: [["m:melk", "melk"], …]
const medTekst = (l, b = 90) => rad(l.map(([x, t]) => `${tegn1(x, b)}<div style="font-weight:700;font-size:.95rem">${t}</div>`));
const NAVN = ["Mia", "Ali", "Emma", "Noah", "Sara", "Jonas", "Amina", "Lukas", "Ella", "Yusuf", "Ingrid", "Mateo", "Leah", "Elias", "Zofia", "Isak", "Ánne", "Samir", "Nora", "Theo"];
// Spørsmål, ett på hver linje: spørsmål ; svar ; galt|galt|galt ; løsning ; hint ; bilder. «galt=melding» gir egen melding til det svaret. @ blir et navn.
const spm = s => linjer(s).map(l => { const [sp, svar, feil, los, hint, e] = l.split(";").map(x => x.trim()), f = del(feil).map(x => x.split("=").map(y => y.trim())); return { sp, svar, feil: f.map(x => x[0]), hvis: Object.fromEntries(f.filter(x => x[1])), los, hint, e }; });
const still = (q, n, r, o = {}) => { const navn = r.av(NAVN), s = x => x && x.replace(/@/g, navn), feil = r.trekk(q.feil, n > 2 ? 3 : 2), hvis = Object.fromEntries(feil.filter(x => q.hvis[x]).map(x => [x, s(q.hvis[x])])); return { type: "valg", sp: s(q.sp), fig: fg(q.e), svar: val(s(q.svar)), feil: feil.map(x => val(s(x))), hint: s(q.hint), losning: s(q.los), ...(Object.keys(hvis).length ? { hvis } : {}), ...o }; };
// Påstander: «+» stemmer, «-» stemmer ikke. Etter «=» står det som er riktig i stedet.
const paast = s => linjer(s).map(l => { const [t, los] = l.slice(1).split("=").map(x => x.trim()); return { ok: l[0] === "+", t, los }; });
const stemmer = (l, n, r, sp = "Stemmer det, eller stemmer det ikke?") => { const ja = r.trekk(l.filter(x => x.ok), r.hel(1, 2) + (n > 3)), nei = r.trekk(l.filter(x => !x.ok), n < 3 ? 2 : r.hel(2, 3)); return { type: "sorter", sp, kurver: ["👍 Stemmer", "👎 Stemmer ikke"], ting: r.bland([...ja.map(x => [x.t, 0]), ...nei.map(x => [x.t, 1])]), hint: "Ta én setning om gangen. Er du helt sikker på den?", losning: `${ja.map(x => "👍 " + x.t).join("\n")}\n${nei.map(x => "👎 " + x.los).join("\n")}` }; };
// Ting som skal i to til fire kurver. l er én liste per kurv
const sort = (sp, kurver, l, n, r, hint, los, o = {}) => { const m = kurver.length > 3 ? 2 : Math.min(3, 2 + (n > 2)), v = l.map((q, i) => r.trekk(q, i || r.sjanse(.5) ? m : m - 1)); return { type: "sorter", sp, kurver, ting: r.bland(v.flatMap((q, i) => q.map(x => [val(x, 90), i]))), hint, losning: (los ? los + "\n" : "") + v.map((q, i) => `**${kurver[i]}:** ${q.map(ren).join(" · ")}`).join("\n"), ...o }; };
// Riktig rekkefølge: trekker m av stegene, men beholder rekkefølgen
const rekke = (sp, l, m, r, hint, los) => { const nr = r.trekk(l.map((_, i) => i), Math.min(m, l.length)).sort((a, b) => a - b), v = nr.map(i => l[i]); return { type: "rekke", sp, svar: v.map(x => val(x, 110)), hint, losning: (los ? los + "\n" : "") + v.map((x, i) => `**${i + 1}.** ${stor1(ren(x))}`).join("\n") }; };
// Trykk på bildet: DELER = { del: "det du skal trykke på ; forklaring" }
const trykk = (bilde, DELER, r, { sp = "Trykk på", hint, bare, o, fig } = {}) => { const alle = Object.keys(DELER), k = r.av(bare || alle), [hva, los] = DELER[k].split(";").map(x => x.trim()); return { type: "trykk", bilde, svar: k, blant: alle, sp: `${sp} **${hva}**.`, hint, losning: los, ...(fig ? { fig } : {}), o: { nr: false, ...o } }; };
// Egne, korte tekster til rutene i en bildeoppskrift (for utforsk)
const stegtekst = (id, l) => Object.fromEntries(Object.keys(BILDER[id].deler).map((k, i) => [k, [BILDER[id].deler[k][0], l[i]]]));
// En tegning lagt inn i en annen
const inni = (svg, x, y, b, h) => svg.replace(/^<svg /, `<svg x="${x}" y="${y}" width="${b}" height="${h}" `).replace(/ class="fig[^"]*"/, "").replace(/ style="[^"]*"/, "").replace(/ role="img" aria-label="[^"]*"/, "");
/* ---------- Kapittel 4: Fra jord og gård ---------- */
const K4 = "Fra jord og gård";
// Delene av planten: ordet, maten, og hva delen gjør
const PD = {
  rot: ["rot", del("m:gulrot|m:reddik|m:bete|m:kalrot"), "Rota vokser nede i jorda. Den suger opp vann og lagrer mat til planten."],
  stilk: ["stilk", del("m:asparges|m:selleri"), "Stilken løfter bladene opp mot lyset."],
  blad: ["blad", del("m:salat|m:spinat|m:gronnkal|m:hodekal|m:rodkal|m:basilikum|m:persille|m:koriander"), "Bladene fanger lyset fra sola og lager mat til planten."],
  blomst: ["blomst", del("m:brokkoli|m:blomkal"), "Vi spiser blomsten før knoppene har åpnet seg."],
  frukt: ["frukt", del("m:eple|m:paere|m:tomat|m:agurk|m:paprika|m:squash|m:plomme|m:vannmelon|m:appelsin|m:drue"), "Frukten er den delen som har frø inni."],
  fro: ["frø", del("m:erter|m:linser|m:kikerter|m:solsikkefro|m:sesamfro|m:linfro|m:kidneybonner|m:hvitebonner|m:mais"), "Et frø kan bli til en ny plante."]
};
const PK = Object.keys(PD), PIK = { rot: "🥕 Rot", stilk: "🎋 Stilk", blad: "🍃 Blad", blomst: "🌼 Blomst", frukt: "🍎 Frukt", fro: "🌱 Frø" };
const UNDER = del("m:gulrot|m:reddik|m:bete|m:kalrot|m:potet|m:peanott"), OVER = del("m:tomat|m:eple|m:salat|m:brokkoli|m:erter|m:agurk|m:paprika|m:spinat|m:mais|m:squash|m:jordbaer|m:hodekal");
const PSP = spm(`Hvor vokser gulrota?;Nede i jorda;Oppe i et tre|Under et egg|På en stein i vannet;Gulrota er en rot. Den vokser nedover i jorda.;Hva må vi gjøre for å få den opp?;k:hostegulrot
Hva gjør rota for planten?;Suger opp vann;Fanger sollys=Det gjør bladene.|Lokker på bier=Det gjør blomsten.|Synger for jorda;Rota drikker vann fra jorda og holder planten fast.;Hva finnes nede i jorda?;m:bete
Hva gjør bladene for planten?;Fanger lys;Suger opp vann fra jorda=Det gjør rota.|Holder den fast i bakken|Lager frø;Med lys fra sola lager bladene mat til planten.;Hva skinner på bladene?;m:salat
Hva finner du inni en frukt?;Frø;Røtter|Blader|Bier;Frøene kan bli til nye planter.;Del et eple og kikk i midten.;m:eple
Hvilken er en **rot**?;m:gulrot;m:salat|m:eple|m:erter|m:brokkoli;Gulrota vokser nede i jorda.;Hvilken må vi dra opp av jorda?;
Hvilken er et **blad**?;m:spinat;m:gulrot|m:tomat|m:kikerter|m:asparges;Spinat er grønne blader.;Hvilken er tynn, flat og grønn?;
Hvilken er en **blomst**?;m:brokkoli;m:gulrot|m:spinat|m:paprika|m:linser;Brokkoli er mange små knopper. Får den stå, blir den full av gule blomster!;Se etter små, tette knopper.;
Hvilken er et **frø**?;m:kikerter;m:reddik|m:hodekal|m:agurk|m:asparges;Legger du en kikert i jorda, kan den bli til en plante.;Hvilken er liten og kan spire?;
Hvilken er en **stilk**?;m:asparges;m:bete|m:rodkal|m:tomat|m:solsikkefro;Asparges er unge stilker som skyter opp av jorda om våren.;Hvilken er lang og rett?;
Hva blir en brokkoli til hvis den får stå lenge i hagen?;Gule blomster;En stor gulrot|Et epletre|En sopp;Brokkoli er blomster som ikke har åpnet seg ennå.;Hva er alle de små knoppene?;m:brokkoli
Tomaten har frø inni. Hva er den for **planten**?;En frukt;En rot|Et blad=Bladene er flate og grønne.|En stilk;Alt som har frø inni, er plantens frukt. På kjøkkenet kaller vi tomaten en grønnsak.;Hva kaller vi den delen som har frø inni?;m:tomat
Hvorfor smaker gulrota litt søtt?;Planten lagrer mat i rota;Bonden drysser sukker på den|Den har ligget ved siden av jordbær|Den er malt med saft;Planten sparer mat i rota, så den kan vokse videre neste år. Det er den maten vi spiser!;Hva sparer planten på?;m:gulrot
Hva må til for at et frø skal spire?;Vann og litt varme;Bare mørke og stillhet|Salt og pepper|Musikk hele dagen;Frøet suger til seg vann. Så stikker en liten spire fram.;Hva gir du en plante i en potte?;m:erter
Hvorfor er det lurt å spise ulike deler av planter?;De gir kroppen ulike ting;Da blir vi grønne i ansiktet|Da slipper vi å tygge|Alle delene smaker akkurat likt;Røtter, blader og frø har ulike byggesteiner. Med litt av hvert får kroppen det den trenger.;Er rota og bladet helt like?;m:reddik m:spinat m:linser
Kan vi spise alle deler av alle planter?;Nei, noen er giftige;Ja, alt som er grønt, er mat=Noen grønne planter er farlige å spise.|Ja, hvis vi skyller dem|Nei, bare de som er røde;Spis bare det du vet er mat. Spør alltid en voksen.;Kan en plante være farlig?;🌿
Maiskolben er full av gule korn. Hva er kornene?;Frø;Blader|Små røtter|Blomster som sover;Hvert maiskorn er et frø. Noen av dem blir til popkorn!;Hva kan vokse opp av et maiskorn?;m:mais
Poteten vokser nede i jorda, men er ikke en rot. Hva er den?;En tykk stilk under jorda;Et frø med skall på|Et rundt blad som har falt ned|En frukt som bonden har gravd ned;Poteten er en del av stilken som blir tykk nede i jorda. Der lagrer planten mat. Derfor kan den få grønne spirer.;De små øynene på poteten blir til nye stilker.;m:potet
Hva kommer først på et epletre?;Blomsten;Eplet|Kjernen i eplet|Eplejuicen;Først kommer blomsten. Når bier har besøkt den, vokser det fram et eple.;Hva ser du på trærne om våren?;m:eple`);
const PPAA = paast(`+Gulrota er en rot.
-Salat er en rot.=Salat er blader.
+Et eple har frø inni.
-Erter er blader.=Erter er frø.
+Brokkoli er små knopper som kan bli til blomster.
-Rota fanger sollys.=Bladene fanger sollys. Rota suger opp vann.
+Asparges er stilker.
-Et frø kan aldri bli til en plante.=Et frø kan spire og bli til en ny plante.
+For planten er tomaten en frukt.
-Alle planter i skogen kan spises.=Noen planter er giftige. Spør en voksen.
+Spinat er blader.
-Reddik vokser i trær.=Reddik er en rot og vokser i jorda.
+Linser og bønner er frø.
-Vi spiser bare røttene på planter.=Vi spiser også stilker, blader, blomster, frukter og frø.`);
ferdighet({
  id: "mh2-plantedeler", fag: "mathelse", trinn: 2, kap: K4, navn: "Hvilken del spiser vi?", ikon: "🥕", om: "Rot, stilk, blad, blomst, frukt eller frø: finn delen på tallerkenen.",
  forklar: () => [
    { t: "Ta tak i det grønne og dra. **Plopp!** Der kom gulrota opp av jorda.\nGulrota er **rota** til en plante. Når vi spiser grønnsaker, spiser vi ulike deler av planter.", f: F.kjedesteg("hostegulrot", { b: 300, alt: "En hånd drar en gulrot opp av jorda" }) },
    { t: "Her er en hel plante. Trykk på delene!\nVi spiser ikke denne planten. Men de samme delene finner du på tallerkenen din.", f: F.bilde("planten", { utforsk: { hovedrot: ["rota", "Den suger opp vann og lagrer mat. Vi spiser rota på gulrot og reddik."], stengel: ["stilken", "Den løfter bladene mot lyset. Asparges er stilker."], blad: ["bladet", "Det fanger sollys og lager mat til planten. Salat og spinat er blader."], blomst: ["blomsten", "Her blir frøene til. Brokkoli er mange små knopper."] } }) },
    { t: "Hvorfor er gulrota **søt**? Planten sparer mat i rota, så den kan vokse videre neste år.\nVi er lure og spiser matpakka til planten!", f: medTekst([["m:gulrot", "rot"], ["m:asparges", "stilk"], ["m:spinat", "blad"], ["m:brokkoli", "blomst"]], 76) },
    { t: "Når blomsten er ferdig, kommer **frukten**. Inni ligger **frøene**.\nPå kjøkkenet kaller vi tomat og agurk for grønnsaker. Men for planten er de frukter, for de har frø inni! Erter og bønner er bare frøene.", f: medTekst([["m:eple", "frukt"], ["m:tomat", "frukt"], ["m:erter", "frø"], ["m:linser", "frø"]], 76) },
    { t: "**Prøv på kjøkkenet:** Klarer du å få alle seks delene på ett fat?\nHver del gir kroppen litt ulike ting. Derfor er det fint med mange slag.", f: F.oppskrift({ tittel: "Hele planten på et fat", porsjoner: 4, tid: "15 min", voksen: true, bilde: F.rett("salat"), ting: [[2, "", "gulrøtter (rot)"], [2, "", "stilker selleri (stilk)"], [1, "", "liten brokkoli (blomst)"], [4, "", "blader salat (blad)"], [1, "", "paprika (frukt)"], [2, "ss", "solsikkefrø (frø)"]], utstyr: ["skreller", "skjærefjøl", "kniv", "stort fat"], steg: ["Skyll alt i kaldt vann.", "Skrell gulrøttene.", "Kutt alt sammen med en voksen.", "Legg salaten på fatet. Legg resten oppå.", "Strø på frøene. Finn alle seks!"], bildesteg: [F.redskap("dorslag"), F.redskap("skreller"), F.bildesteg("kutt", 2, { alt: "Staver av gulrot" }), F.mat("salat"), F.mat("solsikkefro")], tips: "Hva har dere hjemme? Bytt gulrot med reddik, eller brokkoli med blomkål." }) }
  ],
  oppgave(n, r) {
    const deler = n < 2 ? ["rot", "blad", "frukt"] : n < 3 ? ["rot", "blad", "frukt", "fro"] : PK;
    const hvilken = () => { const k = r.av(deler), x = r.av(PD[k][1]), feil = r.trekk(deler.filter(y => y !== k), n < 3 ? 2 : 3); return { type: "valg", sp: `Hvilken del av planten er **${ordet(x)}**?`, fig: tegn1(x, 150), svar: PIK[k], feil: feil.map(y => PIK[y]), hint: "Vokser den i jorda? Er den flat? Har den frø inni?", losning: `Det er en del av planten som heter **${PD[k][0]}**. ${PD[k][2]}` }; };
    const finn = () => { const k = r.av(deler), x = r.av(PD[k][1]), feil = r.trekk(deler.filter(y => y !== k && !(k === "stilk" && y === "blomst")), n < 3 ? 2 : 3).map(y => r.av(PD[y][1])); return { type: "valg", sp: `Når spiser vi **${{ rot: "rota", stilk: "stilken", blad: "bladene", blomst: "blomsten", frukt: "frukten", fro: "frøene" }[k]}** til en plante? Når vi spiser …`, svar: val(x), feil: feil.map(y => val(y)), hint: PD[k][2], losning: `**${stor1(ordet(x))}** er riktig. ${PD[k][2]}` }; };
    const sorter = () => { const v = r.trekk(deler, n < 3 ? 2 : n < 5 ? 3 : 4); return sort("Hvilken del av planten er det? Sorter!", v.map(k => PIK[k]), v.map(k => PD[k][1]), n < 3 ? n : 2, r, "Tenk på hvordan den vokser.", "", {}); };
    const plante = () => { const D = { rot: "hovedrot", stilk: "stengel", blad: "blad", blomst: "blomst" }, k = r.av(Object.keys(D)), x = r.av(PD[k][1]); return { type: "trykk", bilde: "planten", svar: D[k], blant: ["blomst", "stengel", "blad", "hovedrot"], sp: `Hvilken del av planten er **${ordet(x)}**? Trykk på den delen her.`, fig: tegn1(x, 100), hint: "Er den under jorda, eller strekker den seg mot lyset?", losning: PD[k][2], o: { nr: false } }; };
    const jord = () => sort("Hva vokser **under** jorda, og hva vokser **over** jorda?", ["⬇️ Under jorda", "⬆️ Over jorda"], [UNDER, OVER], n, r, "Hva må vi grave eller dra opp?");
    const fat = () => { const v = r.trekk(PK, 3), m = v.map(k => r.av(PD[k][1])); return { type: "flervalg", sp: `${r.av(NAVN)} lager et fat med ${og(m.map(ordet))}. Hvilke **tre deler** av planten er med?`, fig: rad(m.map(x => tegn1(x, 94))), riktige: v.map(k => PIK[k]), feil: PK.filter(k => !v.includes(k)).map(k => PIK[k]), hint: "Ta én matvare om gangen. Hvor på planten satt den?", losning: m.map((x, i) => `${stor1(ordet(x))}: **${PD[v[i]][0]}**`).join("\n") }; };
    const sist = () => { const v = r.bland(PK), k = v[0], har = v.slice(1), m = har.map(x => r.av(PD[x][1])); return { type: "valg", sp: "Vi vil ha **alle seks** delene på fatet: rot, stilk, blad, blomst, frukt og frø. Én mangler! Hva må vi hente?", fig: rad(m.map(x => tegn1(x, 62))), svar: val(r.av(PD[k][1])), feil: r.trekk(har, 3).map(x => val(r.av(PD[x][1].filter(y => !m.includes(y)).concat(PD[x][1].length < 2 ? PD[x][1] : [])))), hint: "Sett navn på delene du ser. Hvilken er ikke der?", losning: `På fatet lå ${og(har.map(x => PD[x][0]))}. **${stor1(PD[k][0])}** manglet.` }; };
    return velg(r, [[3, hvilken], [n < 5 ? 3 : 1, finn], [n < 5 ? 2 : 3, sorter], [2, plante], [1.5, jord], [n > 2 ? 2 : 0, fat], [n > 3 ? 3 : 0, sist], [3, () => still(r.av(vindu(PSP, n, .6)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(PPAA, n, .7), n, r)]]);
  },
  rask: (r, n) => { const d = n < 3 ? ["rot", "blad", "frukt", "fro"] : PK, k = r.av(d); return { q: ordet(r.av(PD[k][1])), svar: PD[k][0], feil: r.trekk(d.filter(x => x !== k), 3).map(x => PD[x][0]) }; }
});

const MELKVEI = del("k:kubeite~Kua spiser gress|k:melking~Kua blir melket|k:tankbilen~Tankbilen henter melka|k:meieri~Meieriet varmer og tapper|k:butikkmelk~Melka står i butikken|k:melkeglasset~Vi drikker melka");
const KORNVEI = del("k:aker~Kornet vokser på åkeren|k:tresking~Skurtreskeren høster|k:molle~Mølla maler kornet til mel|k:bakeri~Bakeren baker brød|k:butikkbrod~Brødet selges i butikken|k:brodmat~Vi spiser brødskiver");
const HVORFORSTEG = { "k:kubeite": "Kua må spise for å lage melk.", "k:melking": "Kua melkes to eller flere ganger om dagen.", "k:tankbilen": "Tanken holder melka kald på turen.", "k:meieri": "Melka varmes kort. Da dør bakteriene som kan gjøre oss syke.", "k:butikkmelk": "I butikken står melka i en kald disk.", "k:melkeglasset": "Nå er melka framme på bordet.", "k:aker": "Bonden sår om våren. Kornet er modent og gult på slutten av sommeren.", "k:tresking": "Skurtreskeren kutter stråene og rister løs kornene.", "k:molle": "Kornene er harde. Mølla knuser dem til mel.", "k:bakeri": "Bakeren blander mel, vann og gjær til deig.", "k:butikkbrod": "Brødet kjøres til butikken.", "k:brodmat": "Nå er kornet blitt til mat på bordet." };
const MDEL = { kubeite: "kua på beite;Her starter reisen. Kua spiser gress og lager melk.", melking: "stedet der kua blir **melket**;Melka går rett inn i en ren tank.", tankbilen: "bilen som **henter** melka;Tankbilen holder melka kald.", meieri: "stedet der melka blir **varmet opp** og fylt på kartong;På meieriet dør bakteriene av varmen. Så blir melka kjølt ned.", butikkmelk: "stedet der vi **kjøper** melka;I butikken står melka kaldt.", melkeglasset: "stedet der melka er **framme**;Nå kan vi drikke den!" };
const KDEL = { aker: "stedet der kornet **vokser**;Kornet vokser på åkeren.", tresking: "maskinen som **høster** kornet;Den heter skurtresker.", molle: "stedet der kornet blir til **mel**;Mølla knuser kornene.", bakeri: "stedet der deigen blir til **brød**;Bakeren steker brødene i en varm ovn.", butikkbrod: "stedet der vi **kjøper** brødet;Butikken får brød fra bakeriet.", brodmat: "stedet der brødet er **framme**;Nå er kornet blitt til mat på bordet." };
const AVMELK = del("m:smor|m:hvitost|m:yoghurt|m:romme|m:flote|m:brunost|m:cottagecheese|🍦~iskrem"), AVKORN = del("m:loff|m:knekkebrod|m:pasta|m:havregryn|m:rundstykke|m:grovbrod|m:couscous|m:flatbrod|m:pita"), AVHONE = del("m:koktegg|r:eggerore|r:omelett|m:egg");
const YRKE = [["🧑‍🌾 Bonden", "steller kuene og sår kornet"], ["🚛 Sjåføren", "kjører melka til meieriet"], ["🥛 Meieriet", "varmer og kjøler melka"], ["⚙️ Mølla", "maler korn til mel"], ["🧑‍🍳 Bakeren", "elter og steker brød"], ["🏪 Butikken", "selger maten til oss"]];
const GSP = spm(`Hvilket dyr gir oss melka i kartongen?;🐄 Kua;🐔 Høna|🐷 Grisen|🐶 Hunden;Det meste av melka i Norge kommer fra kuer. Geiter gir også melk.;Hvem sier mø?;m:melk
Hva er brød laget av?;Mel fra korn;Sand fra stranda|Hvit ull fra sauen|Knuste egg;Mel er korn som er malt.;Hva vokser på åkeren?;m:grovbrod
Hva er laget av melk?;m:hvitost;m:pasta|m:potet|m:knekkebrod|m:eple;Ost er laget av melk.;Hvilken henter vi i kjøledisken?;
Hva er laget av korn?;m:pasta;m:smor|m:yoghurt|m:egg|m:gulrot;Pasta er laget av hvetemel og vann.;Hvilken er laget av mel?;
Hva spiser kua mest av?;🌿 Gress;🍕 Pizza|🐟 Fisk|🍌 Bananer;Kua spiser gress om sommeren og tørket gress om vinteren. Bonden gir den også korn.;Hva vokser på beitet?;k:kubeite
Hva heter stedet der kornet blir til mel?;Mølla;Meieriet=Dit kommer melka.|Fjøset|Banken;På mølla blir kornene knust.;Hva maler den?;m:hvetemel
Hva heter stedet der melka blir varmet og fylt på kartong?;Meieriet;Mølla=Dit kommer kornet.|Bakeriet|Åkeren;På meieriet lager de også ost, smør og yoghurt.;Det begynner på m.;m:melk
Hvorfor er det kaldt i tanken på tankbilen?;Så melka holder seg frisk;Så sjåføren ikke skal sovne|Så melka blir til snø|Så bilen kan kjøre fortere;I varm melk vokser bakterier fort. Kulda bremser dem.;Hva liker ikke bakterier?;k:tankbilen
Hvorfor varmer meieriet opp melka?;For å drepe farlige bakterier;For å lage kakao av den|For å få den til å lukte godt|For å gjøre den blå;Melka blir veldig varm i noen sekunder. Så kjøles den ned igjen.;Hva dør av varme?;k:meieri
Hvorfor må kornet på mølla?;Kornene er harde;Kornene er redde for regn|Kornene må få nye navn|Kornene er for kalde;Vi klarer ikke å bake av hele, harde korn. De må males først.;Hvordan er det å tygge på et tørt korn?;k:molle
Hva heter maskinen som høster kornet?;Skurtresker;Støvsuger|Gravemaskin|Oppvaskmaskin;Skurtreskeren kutter stråene og rister løs kornene.;Den kjører på åkeren om høsten.;k:tresking
Når er kornet modent?;Når det er gult;Når det er grønt=Da må det vokse mer.|Når det er blått|Når det snør på det;Om sommeren er åkeren grønn. Når kornet er modent, blir den gul.;Hvilken farge har åkeren om høsten?;k:aker
Hva skjer når vi rister kremfløte lenge?;Det blir smør;Det blir brød|Det blir juice|Det blir egg;Når fløten blir ristet, klumper fettet seg sammen til smør.;Du kan ha det på brødskiva!;m:flote
Det regner hele høsten. Hva kan skje med kornet?;Det kan bli dårlig på åkeren;Det blir til ris|Det drikker seg like stort som et tre|Det blir til melk av alt vannet;Kornet må være tørt når det skal høstes og lagres.;Er vått korn godt å lagre?;k:aker 🌧️
Strømmen er borte på gården. Hva blir vanskelig?;Å holde melka kald;Å gå ut på jordet|Å få gresset til å være grønt|Å snakke med kuene;Tanken på gården bruker strøm til å kjøle melka. Mange bønder har en maskin som lager strøm.;Hva trenger strøm?;k:melking
Hvorfor koster et brød penger?;Mange har jobbet med det;Fordi det er rundt|Fordi butikken liker mynter|Fordi korn er laget av gull;Bonden, mølla, sjåføren, bakeren og butikken har alle gjort en jobb.;Hvem har vært med på reisen?;m:grovbrod
@ tåler ikke gluten. Hvilket korn kan @ spise?;m:ris;m:hvetemel=I hvete er det gluten.|m:rugmel|m:byggryn;Ris og mais har ikke gluten. Hvete, rug og bygg har gluten.;Hvilket kornslag vokser i vann?;
Finnes det andre dyr som gir melk vi lager ost av?;Ja, både geit og sau;Nei, det er bare kua|Ja, høna|Ja, fisken;Geitost er laget av melk fra geit. I andre land lager noen ost av bøffelmelk.;Tenk på dyr med jur.;m:hvitost`);
const GPAA = paast(`+Melk kommer fra kua.
-Brød vokser på trær.=Brød er bakt av mel, og mel er malt korn.
+Smør er laget av melk.
-På mølla blir melka til ost.=På mølla blir korn til mel. Ost lages på meieriet.
+Kornet vokser på åkeren.
-Tankbilen kjører med mel.=Tankbilen henter melka på gården.
+Bakeren steker brødene i en varm ovn.
-Pasta er laget av melk.=Pasta er laget av hvetemel og vann.
+Meieriet varmer melka så bakteriene dør.
-Melka kommer rett fra kua til butikken.=Den må innom meieriet først.
+Mange mennesker har jobbet med brødet ditt.
-Kornet er modent når det er grønt.=Kornet er modent når det er gult og tørt.`);
ferdighet({
  id: "mh2-gaard", fag: "mathelse", trinn: 2, kap: K4, navn: "Fra gården til bordet", ikon: "🐄", om: "Følg melka og brødet hele veien.",
  forklar: () => [
    { t: "Du heller melk i et glass og tar en brødskive. Hvor har maten vært før den kom til deg?\nBli med på en reise! Vi starter på **gården**.", f: rad([F.mat("melkeglass", { b: 100 }), em("❓", 44, 60), F.kjedesteg("kubeite", { b: 170, alt: "En ku på beite" })]) },
    { t: "Slik reiser **melka**. Trykk på bildene i rekkefølge!\nHvorfor må den innom meieriet? Der blir den veldig varm i noen sekunder. Da dør bakteriene som kan gjøre oss syke.", f: F.bilde("melkvei", { utforsk: { kubeite: ["kua", "Kua spiser gress og lager melk."], melking: ["melking", "Bonden melker kua to eller flere ganger om dagen."], tankbilen: ["tankbilen", "Den henter melka og holder den kald."], meieri: ["meieriet", "Melka blir varmet, kjølt ned og fylt på kartong."], butikkmelk: ["butikken", "Her står melka i en kald disk."], melkeglasset: ["glasset", "Nå er melka framme hos deg!"] } }) },
    { t: "Slik reiser **brødet**. Det starter som små korn på en åker.\nHvorfor må kornet på mølla? Kornene er harde som små steiner. Mølla knuser dem til mel.", f: F.bilde("kornvei", { utforsk: { aker: ["åkeren", "Bonden sår om våren. Når kornet er gult, er det modent."], tresking: ["skurtreskeren", "Den kutter stråene og rister løs kornene."], molle: ["mølla", "Kornene blir knust til mel."], bakeri: ["bakeriet", "Bakeren lager deig og steker brød."], butikkbrod: ["butikken", "Brødet kommer hit fra bakeriet."], brodmat: ["brødskiva", "Nå er kornet blitt til mat!"] } }) },
    { t: "Melk kan bli til mye: smør, ost, yoghurt og rømme.\nKorn kan bli til brød, pasta, havregryn og knekkebrød. Se i kjøleskapet og skapet. Hva finner du?", f: `${medTekst([["m:melk", "melk"], ["m:smor", "smør"], ["m:hvitost", "ost"], ["m:yoghurt", "yoghurt"]], 68)}${medTekst([["m:havregryn", "korn"], ["m:grovbrod", "brød"], ["m:pasta", "pasta"], ["m:knekkebrod", "knekkebrød"]], 68)}` },
    { t: "**Prøv selv:** Lag ditt eget smør! Rist og rist til det sier **klunk**.\nHvorfor skjer det? I fløten er det bitte små dråper av fett. Når du rister, klistrer de seg sammen til en klump.", f: F.oppskrift({ tittel: "Ristet smør", porsjoner: 4, tid: "15 min", bilde: F.mat("smor"), ting: [[2, "dl", "kremfløte"], [1, "krm", "salt"], ["", "", "brød til å smøre på"]], utstyr: ["syltetøyglass med tett lokk", "sil", "skje"], steg: ["La fløten stå framme en halv time.", "Hell den i glasset. Skru lokket godt på.", "Rist i omtrent ti minutter. Bytt på!", "Hell av væsken gjennom en sil.", "Rør inn saltet. Smør på brødet."], bildesteg: [F.mat("flote"), F.redskap("glass"), F.redskap("minuttur"), F.redskap("sil"), F.mat("smor")], tips: "Væsken som renner av, heter kjernemelk. Spis smøret samme dag, eller sett det kaldt. Smøret er laget av melk, så det passer ikke for den som er allergisk mot melk." }) }
  ],
  oppgave(n, r) {
    const vei = r.sjanse(.5) ? ["melk", MELKVEI, "melka"] : ["korn", KORNVEI, "brødet"];
    const rekk = () => rekke(`Følg **${vei[2]}** fra gården til bordet. Hva kommer først?`, vei[1], n < 2 ? 3 : n < 4 ? 4 : 6, r, "Start der maten vokser eller blir til.", "");
    const neste = () => { const l = vei[1], i = r.hel(0, 4), feil = r.trekk(l.filter((_, j) => j !== i && j !== i + 1), n < 3 ? 2 : 3); return { type: "valg", sp: `Vi følger ${vei[2]}. Nå er vi her: **${ren(l[i])}**. Hva skjer etterpå?`, fig: tegn1(l[i].split("~")[0], 170), svar: val(l[i + 1], 100), feil: feil.map(x => val(x, 100)), hint: "Hvor må maten nå, for å komme nærmere bordet?", losning: `Etterpå: **${ren(l[i + 1])}**. ${HVORFORSTEG[l[i + 1].split("~")[0]]}` }; };
    const hull = () => { const l = vei[1], i = r.hel(1, 4), a = l.slice(Math.max(0, i - 1), i + 2); return { type: "valg", sp: `Et bilde mangler på reisen til ${vei[2]}! Hva skjer der spørsmålstegnet er?`, fig: rad(a.map((x, j) => j === i - Math.max(0, i - 1) ? em("❓", 52, 80) : tegn1(x.split("~")[0], 88))), svar: ren(l[i]), feil: r.trekk(l.filter((_, j) => j < i - 1 || j > i + 1), n < 3 ? 2 : 3).map(ren), hint: "Se på bildet før og bildet etter.", losning: `Her mangler **${liten1(ren(l[i]))}**. ${HVORFORSTEG[l[i].split("~")[0]]}` }; };
    const tr = () => vei[0] === "melk" ? trykk("melkvei", MDEL, r, { hint: "Følg pilene fra kua.", o: { navn: false } }) : trykk("kornvei", KDEL, r, { hint: "Følg pilene fra åkeren.", o: { navn: false } });
    const av = () => n < 3 ? sort("Er det laget av **melk** eller av **korn**?", ["🐄 Melk", "🌾 Korn"], [AVMELK, AVKORN], n, r, "Det som er laget av melk, står ofte i kjøleskapet.") : sort("Hvor kommer maten fra? Sorter.", ["🐄 Melk", "🌾 Korn", "🐔 Høna"], [AVMELK, AVKORN, AVHONE], 2, r, "Hva er laget av mel? Hva står i kjøledisken?");
    const jobb = () => { const v = r.trekk(YRKE, n < 3 ? 3 : 4); return { type: "par", sp: "Hvem gjør hva?", par: v, hint: "Tenk på hvor de jobber.", losning: v.map(x => `**${x[0]}** ${x[1]}.`).join("\n") }; };
    return velg(r, [[3, rekk], [2.5, neste], [n > 1 ? 2.5 : 0, hull], [2, tr], [2.5, av], [n > 1 ? 1.5 : 0, jobb], [4, () => still(r.av(vindu(GSP, n, .6)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(GPAA, n, .7), n, r)]]);
  }
});
}
