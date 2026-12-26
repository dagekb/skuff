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
/* Bilder skrives som korte koder: m:gulrot (matvare), r:taco (rett), u:visp (redskap), k:melking (steg fra gård til bord), s:grotsteg/3 (rute i en bildeoppskrift), f:jul (festbord), d:mat (dunk), p:mais (pakning).
   Alt annet er emoji. «kode~tekst» gir bilde med tekst under. Uten tekst får bildet ordet sitt med seg, så det kan leses høyt. */
const navnet = id => { const v = F.matvarer[id]; return (v.art ? v.art + " " : "") + v.navn; };
const KODER = {
  m: [(id, b) => F.mat(id, { b }), navnet], r: [(id, b) => F.rett(id, { b: Math.round(b * 1.25) }), id => F.retter[id].navn], u: [(id, b) => F.redskap(id, { b: Math.round(b * .95) }), id => F.REDSKAP[id].navn],
  k: [(id, b) => F.kjedesteg(id, { b: Math.round(b * 1.2), alt: "Et bilde" }), id => F.KJEDESTEG[id].navn.replace(/-\n/g, "").replace(/\n/g, " ")],
  s: [(x, b) => { const [id, nr] = x.split("/"); return F.bildesteg(id, +nr, { b: Math.round(b * 1.15), alt: "Et bilde" }); }, x => { const [id, nr] = x.split("/"); return F.bildestegtekst(id)[nr - 1][0].replace(/^\d+\. /, ""); }],
  f: [(id, b) => { const i = ["jul", "id", "paske", "diwali", "same", "nouruz"].indexOf(id); return F.bilde("hoytidsmat", { utsnitt: [6 + 128 * (i % 3), i < 3 ? 7 : 153, 122, 119], maks: Math.round(b * 1.1), alt: "Et festbord" }); }, () => "et festbord"],
  p: [(id, b) => { const [navn, bilde, slag, farge] = PAKKE[id]; return F.vare({ navn, bilde, slag, farge, side: "foran", b: Math.round(b * .8), alt: "En pakning" }); }, id => PAKKE[id][0]],
  d: [(id, b) => F.dunk(id, { b: Math.round(b * .8), alt: "En dunk" }), id => "dunken til " + F.dunk.navn[id]]
};
// Pakninger til sorteringen
const PAKKE = { brus: ["Brus", "appelsin", "boks", "#e0852b"], brod: ["Brød", "grovbrod", "pose", "#c98a3c"], gulrot: ["Gulrot", "gulrot", "pose", "#3f9a5a"], havre: ["Havregryn", "havregryn", "eske", "#3d7fc4"], pasta: ["Pasta", "pasta", "eske", "#c4563d"], yoghurt: ["Yoghurt", "bringebaer", "beger", "#d9709a"], drue: ["Druer", "drue", "beger", "#7a5bb8"], mais: ["Mais", "mais", "boks", "#d6a21f"], tomat: ["Tomat", "tomat", "boks", "#b8423a"], bonner: ["Bønner", "kidneybonner", "boks", "#4b7f52"] };
const erKode = x => /^[mruksdfp]:[a-z]+(\/\d)?$/.test(x);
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
/* ---------- Kapittel 4: Fra jord og gård ---------- */
const K4 = "Fra jord og gård";
// Delene av planten: ordet, maten, og hva delen gjør
const PD = {
  rot: ["rot", del("m:gulrot|m:reddik|m:bete|m:kalrot"), "Rota vokser nede i jorda. Den suger opp vann og lagrer mat til planten."],
  stilk: ["stilk", del("m:asparges|m:selleri"), "Stilken løfter bladene opp mot lyset."],
  blad: ["blad", del("m:salat|m:spinat|m:gronnkal|m:hodekal|m:rodkal|m:basilikum"), "Bladene fanger lyset fra sola og lager mat til planten."],
  blomst: ["blomst", del("m:brokkoli|m:blomkal"), "Vi spiser blomsten før knoppene har åpnet seg."],
  frukt: ["frukt", del("m:eple|m:paere|m:tomat|m:agurk|m:paprika|m:squash|m:plomme|m:vannmelon|m:appelsin|m:drue"), "Frukten er den delen som har frø inni."],
  fro: ["frø", del("m:erter|m:linser|m:kikerter|m:solsikkefro|m:sesamfro|m:linfro|m:kidneybonner|m:hvitebonner|m:mais"), "Et frø kan bli til en ny plante."]
};
// Deler som kan forveksles: asparges har knopper i toppen, og på blomkål følger det med litt stilk
const NAER = { stilk: ["blad", "blomst"], blomst: ["stilk", "blad"], blad: ["stilk"] };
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
    const hvilken = () => { const k = r.av(deler), x = r.av(PD[k][1]), feil = r.trekk(deler.filter(y => y !== k && !(NAER[k] || []).includes(y)), n < 3 ? 2 : 3); return { type: "valg", sp: `Hvilken del av planten er **${ordet(x)}**?`, fig: tegn1(x, 150), svar: PIK[k], feil: feil.map(y => PIK[y]), hint: "Vokser den i jorda? Er den flat? Har den frø inni?", losning: `Riktig svar er **${PD[k][0]}**. ${PD[k][2]}` }; };
    const finn = () => { const k = r.av(deler), x = r.av(PD[k][1]), feil = r.trekk(deler.filter(y => y !== k && !(NAER[k] || []).includes(y)), n < 3 ? 2 : 3).map(y => r.av(PD[y][1])); return { type: "valg", sp: `Hvilken mat er **${{ rot: "rota", stilk: "stilken", blad: "bladene", blomst: "blomsten", frukt: "frukten", fro: "frøene" }[k]}** til en plante?`, svar: val(x), feil: feil.map(y => val(y)), hint: PD[k][2], losning: `**${stor1(ordet(x))}** er riktig. ${PD[k][2]}` }; };
    const sorter = () => { const v = r.trekk(deler, n < 3 ? 2 : n < 5 ? 3 : 4); return sort("Hvilken del av planten er det? Sorter!", v.map(k => PIK[k]), v.map(k => PD[k][1]), n < 3 ? n : 2, r, "Tenk på hvordan den vokser.", "", {}); };
    const plante = () => { const D = { rot: "hovedrot", stilk: "stengel", blad: "blad", blomst: "blomst" }, k = r.av(Object.keys(D)), x = r.av(PD[k][1]); return { type: "trykk", bilde: "planten", svar: D[k], blant: ["blomst", "stengel", "blad", "hovedrot"], sp: `Hvilken del av planten er **${ordet(x)}**? Trykk på den delen her.`, fig: tegn1(x, 100), hint: "Er den under jorda, eller strekker den seg mot lyset?", losning: PD[k][2], o: { nr: false } }; };
    const jord = () => sort("Hva vokser **under** jorda, og hva vokser **over** jorda?", ["⬇️ Under jorda", "⬆️ Over jorda"], [UNDER, OVER], n, r, "Hva må vi grave eller dra opp?");
    const fat = () => { const v = r.trekk(PK, 3), m = v.map(k => r.av(PD[k][1])); return { type: "flervalg", sp: `${r.av(NAVN)} lager et fat med ${og(m.map(ordet))}. Hvilke **tre deler** av planten er med?`, fig: rad(m.map(x => tegn1(x, 94))), riktige: v.map(k => PIK[k]), feil: PK.filter(k => !v.includes(k) && !v.some(x => (NAER[x] || []).includes(k))).map(k => PIK[k]), hint: "Ta én matvare om gangen. Hvor på planten satt den?", losning: m.map((x, i) => `${stor1(ordet(x))}: **${PD[v[i]][0]}**`).join("\n") }; };
    const sist = () => { const v = r.bland(PK), k = v[0], har = v.slice(1), m = har.map(x => r.av(PD[x][1])); return { type: "valg", sp: "Vi vil ha **alle seks** delene på fatet: rot, stilk, blad, blomst, frukt og frø. Én mangler! Hva må vi hente?", fig: rad(m.map(x => tegn1(x, 62))), svar: val(r.av(PD[k][1])), feil: r.trekk(har, 3).map(x => val(r.av(PD[x][1].filter(y => !m.includes(y)).concat(PD[x][1].length < 2 ? PD[x][1] : [])))), hint: "Sett navn på delene du ser. Hvilken er ikke der?", losning: `På fatet lå ${og(har.map(x => PD[x][0]))}. **${stor1(PD[k][0])}** manglet.` }; };
    return velg(r, [[3, hvilken], [n < 5 ? 3 : 1, finn], [n < 5 ? 2 : 3, sorter], [2, plante], [1.5, jord], [n > 2 ? 2 : 0, fat], [n > 3 ? 3 : 0, sist], [3, () => still(r.av(vindu(PSP, n, .6)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(PPAA, n, .7), n, r)]]);
  },
  rask: (r, n) => { const d = n < 3 ? ["rot", "blad", "frukt", "fro"] : PK, k = r.av(d); return { q: ordet(r.av(PD[k][1])), svar: PD[k][0], feil: r.trekk(d.filter(x => x !== k), 3).map(x => PD[x][0]) }; }
});

const MELKVEI = del("k:kubeite~Kua spiser gress|k:melking~Kua blir melket|k:tankbilen~Tankbilen henter melka|k:meieri~Meieriet varmer melka|k:butikkmelk~Melka står i butikken|k:melkeglasset~Vi drikker melka");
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
    const hull = () => { const l = vei[1], i = r.hel(1, 4), a = l.slice(Math.max(0, i - 1), i + 2); return { type: "valg", sp: `Et bilde mangler på reisen til ${vei[2]}! Hva skjer der spørsmålstegnet er?`, fig: rad(a.map((x, j) => j === i - Math.max(0, i - 1) ? em("❓", 52, 80) : tegn1(x.split("~")[0], 88))), svar: ren(l[i]), feil: r.trekk(l.filter((_, j) => j < i - 1 || j > i + 1), n < 3 ? 2 : 3).map(ren), hint: "Se på bildet før og bildet etter.", losning: `Her mangler bildet der **${liten1(ren(l[i]))}**. ${HVORFORSTEG[l[i].split("~")[0]]}` }; };
    const tr = () => vei[0] === "melk" ? trykk("melkvei", MDEL, r, { hint: "Følg pilene fra kua.", o: { navn: false } }) : trykk("kornvei", KDEL, r, { hint: "Følg pilene fra åkeren.", o: { navn: false } });
    const av = () => n < 3 ? sort("Er det laget av **melk** eller av **korn**?", ["🐄 Melk", "🌾 Korn"], [AVMELK, AVKORN], n, r, "Det som er laget av melk, står ofte i kjøleskapet.") : sort("Hvor kommer maten fra? Sorter.", ["🐄 Melk", "🌾 Korn", "🐔 Høna"], [AVMELK, AVKORN, AVHONE], 2, r, "Hva er laget av mel? Hva står i kjøledisken?");
    const jobb = () => { const v = r.trekk(YRKE, n < 3 ? 3 : 4); return { type: "par", sp: "Hvem gjør hva?", par: v, hint: "Tenk på hvor de jobber.", losning: v.map(x => `**${x[0]}** ${x[1]}.`).join("\n") }; };
    return velg(r, [[3, rekk], [2.5, neste], [n > 1 ? 2.5 : 0, hull], [2, tr], [2.5, av], [n > 1 ? 1.5 : 0, jobb], [4, () => still(r.av(vindu(GSP, n, .6)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(GPAA, n, .7), n, r)]]);
  }
});

/* ---------- Kapittel 5: Sammen rundt bordet ---------- */
const K5 = "Sammen rundt bordet";
const HDEL = { jul: "festen med **juletre** og stekt ribbe;Det er **jul**. Mange kristne feirer at Jesus ble født. Mange andre feirer også jul.", id: "festen med **måne**, lykt og dadler;Det er **id**. Muslimer feirer id når fastemåneden ramadan er over.", paske: "festen med **malte egg** og en appelsin;Det er **påske**. I Norge tar mange med appelsiner på tur.", diwali: "festen med mange **små lamper** og runde søtsaker;Det er **diwali**, lysfesten til blant andre hinduer.", same: "festen med **sameflagget** og en varm gryte;Det er **samefolkets dag**, 6. februar. Gryta heter bidos.", nouruz: "festen med **speil** og grønne spirer;Det er **nouruz**, nyttår den første vårdagen." };
const HMAT = [["Id", "dadler og kaker"], ["Samefolkets dag", "bidos og gáhkku"], ["Diwali", "laddu og andre søtsaker"], ["Jul i Norge", "ribbe, pinnekjøtt eller fisk"], ["17. mai", "is og pølser"], ["Bursdag i Norge", "kake med lys"], ["Fastelavn", "boller med krem"], ["Lucia, 13. desember", "gule lussekatter"], ["Jødisk påske", "flatt brød som heter matza"], ["Kinesisk nyttår", "små deigputer med fyll"], ["Nouruz", "ris med urter og fisk"], ["Påske i Norge", "appelsiner på tur"]];
const FBORD = {
  festjul: ["Her er et julebord.", { ribbe: "**ribba** med sprø svor;Ribbe er stekt kjøtt fra gris. Mange spiser det på julaften.", kaker: "**pepperkakene**;Pepperkaker lukter av kanel og nellik.", tytte: "det **røde syltetøyet** av bær;Det er tyttebær. De er syrlige og passer til ribba.", pynt: "**juletreet**;Lys og grønt pynter opp når det er mørkt ute." }],
  festid: ["Her er et bord til id.", { dadler: "de brune, søte **dadlene**;Dadler vokser på palmer. De er veldig søte.", baklava: "**baklava**: små ruter i mange lag;Baklava har tynne lag av deig med nøtter og sirup.", te: "**teen**;Gjester får gjerne te og kaker.", pynt: "**lyktene**;Lyktene lyser opp til fest." }],
  festsame: ["Her er et bord på samefolkets dag.", { bidos: "**bidos**, den varme gryta;Bidos er gryte med reinkjøtt, poteter og gulrøtter.", gahkku: "de runde brødene, **gáhkku**;Gáhkku er mykt brød stekt i panne eller ved bålet.", kjott: "det **tørkede reinkjøttet**;Kjøttet skjæres i tynne skiver.", multer: "de gule **multene**;Multer vokser på myra." }],
  festdiwali: ["Her er et bord til diwali.", { diya: "en av de små **lampene**;Lampene heter diya. De lyser opp i mørket.", laddu: "**laddu**, de runde kulene;Laddu er søte kuler av mel, smør og sukker.", samosa: "**samosa**, trekantene med fyll;Samosa er ofte fylt med poteter og erter.", rangoli: "det fargerike **mønsteret**;Mønsteret heter rangoli. Det lages av farget pulver, ris eller blomster." }],
  festnouruz: ["Her er et bord til nouruz.", { sabzeh: "de **grønne spirene**;Spirene står for nytt liv. Våren er her!", sib: "**eplene**;Eplene står for god helse.", speil: "**speilet**;Speilet og lysene pynter bordet.", egg: "de **malte eggene**;Mange maler egg til nouruz, akkurat som andre gjør til påske." }],
  festpaske: ["Her er et påskebord.", { lam: "**lammesteken**;Mange spiser lam i påsken.", egg: "de **malte eggene**;Egget er et tegn på nytt liv.", brod: "det høye, søte **påskebrødet**;Slike brød baker mange i Øst-Europa.", appelsin: "**appelsinene**;I Norge hører appelsiner til påsketuren." }]
};
const GJEST = del("Si takk for maten|Spørre om du kan hjelpe til|Vente til alle har fått|Smake hvis du har lyst|Si fra om du er allergisk|Vaske hendene før du spiser|Spørre hva retten heter|Sende fatet videre|Spørre hvordan de pleier å spise den"), UGJEST = del("Si «æsj» til maten|Ta alt det beste selv|Begynne før de andre|Le av hvordan andre spiser|Leke med mobilen ved bordet|Peke på noen og hviske|Gå fra bordet uten å si noe");
const HSP = spm(`Hvorfor lager vi ekstra god mat til fest?;For å feire sammen;For å slippe å snakke med noen|For å bli fort ferdig|For å få vaske opp mer;Maten viser at dagen er spesiell, og at vi er glade i hverandre.;Hva er det beste med en fest?;🎉
Hva heter den samiske gryta med reinkjøtt?;Bidos;Baklava=Baklava er søte ruter med nøtter.|Laddu|Taco;Bidos er festmat hos mange samer. Den har reinkjøtt, poteter og gulrøtter.;Det begynner på b og slutter på s.;r:bidos
Når er samefolkets dag?;6. februar;17. mai=Da er det Norges nasjonaldag.|24. desember|1. april;6. februar er samenes nasjonaldag. Da heises sameflagget.;Det er en dag om vinteren.;f:same
Hva heter måneden da mange muslimer faster om dagen?;Ramadan;Desember|Diwali|Karneval;I ramadan spiser de som faster, når sola har gått ned. Etterpå kommer id.;Det kommer rett før id.;🌙
Hva feirer mange muslimer når ramadan er over?;Id;Diwali|Fastelavn|Lucia;Da er det fest med god mat, kaker og nye klær.;Ordet har bare to bokstaver.;f:id
Hvilken fest kalles **lysfesten**?;Diwali;Id|Påske|17. mai;Til diwali tenner mange små lamper og deler søtsaker.;Se på alle de små lampene.;f:diwali
Hva er **gáhkku**?;Et mykt, rundt brød;En suppe med fisk|En søt kake med krem|En ost fra geit;Gáhkku er samisk brød. Det stekes i panne eller ved bålet.;Det stekes i en panne.;r:gahkku
Når er nouruz?;Den første vårdagen;Den mørkeste vinterdagen|Midt på sommeren|På julaften;Nouruz er nyttår for mange fra Iran, Afghanistan og Kurdistan. Det kommer i mars.;Hvorfor er det grønne spirer på bordet?;f:nouruz
@ er i bursdag og tåler ikke melk. Hva gjør den som har bursdag?;Har også noe uten melk;Ber @ om å gå hjem|Later som ingenting=Det kan gjøre @ syk.|Sier at litt melk går bra=Selv litt kan være farlig for noen.;Da kan @ være med og kose seg. Fruktspyd passer for mange!;Hvordan kan alle være med?;r:blotkake
@ spiser ikke gris. Hva kan stå på festbordet, så alle finner noe?;Flere slags mat;Bare skinke og bacon=Det er kjøtt fra gris.|Ingenting|Bare ketchup;Noen spiser ikke gris, noen spiser ikke kjøtt. Med flere retter finner alle noe godt.;Hva skjer når det er mye å velge i?;🍲 🥗 🍚
Du er på besøk og får en rett du ikke kjenner. Hva kan du si?;«Hva er det i den?»;«Den ser rar ut!»|«Kan du kaste den?»|«Hjemme har vi bedre mat!»;Å spørre viser at du er nysgjerrig. Den som har laget maten, blir ofte glad.;Hva hadde du blitt glad for å høre?;🍲
Noen spiser med gaffel. Hva annet bruker mange?;Pinner eller fingre;Bare føttene sine|Saks og litt lim|Bare tannbørsten;I mange land spiser folk med pinner. Andre bruker høyre hånd eller et stykke brød.;Hva spiser mange sushi med?;🥢
Feirer alle i Norge jul på samme måte?;Nei, vi feirer ulikt;Ja, alle spiser akkurat det samme|Ja, det er en regel|Nei, ingen feirer jul;Noen spiser ribbe, noen spiser fisk, og noen feirer ikke jul. Alt er like fint.;Er alle familier like?;f:jul
Hva spiser mange i Norge på **17. mai**?;🍦 Is;🥣 Kald grøt|🥕 Bare rå gulrot|🧅 Hel løk;På 17. mai er det tog, flagg, is og leker.;Hva er kaldt og søtt?;🇳🇴
Hva er **matza**?;Flatt brød uten gjær;En kake med mye krem|En suppe med nudler|En drikk av honning;Jøder spiser matza i påsken. Brødet får ikke heve, så det blir helt flatt.;Hva skjer med brød som ikke får heve?;🫓
Hvorfor er mange festretter gamle?;Oppskriften går i arv;Maten har stått i skapet lenge|Ingen klarer å lage noe nytt|Det er bare gamle som fester;Barn lærer av foreldre og besteforeldre. Slik lever oppskriften videre.;Hvem har lært bort oppskriften?;👵
@ skal feire bursdag. Hva må @ vite om gjestene før maten lages?;Om noen har allergi;Hvor høye de er|Hvilken farge de liker best|Om de kan svømme;Da kan alle spise trygt på festen.;Hva kan gjøre noen syke?;🎂`);
const HPAA = paast(`+Bidos er en samisk gryte med reinkjøtt.
-Alle i verden feirer jul.=Mange feirer jul, men mange feirer andre fester.
+Til diwali tenner mange små lamper.
-Id er en fest med juletre.=Juletre hører til jul. Id feires etter ramadan.
+Samefolkets dag er 6. februar.
-Det er fint å si «æsj» når vi er på besøk.=Si heller «nei takk» eller «hva er det i denne?».
+Oppskrifter kan gå i arv fra besteforeldre.
-Bare voksne kan lære en ny festrett.=Barn kan lære festretter også.
+Mange spiser med pinner eller med fingrene.
-Nouruz er midt på vinteren.=Nouruz er den første vårdagen.
+Vi spør gjestene om allergi før festen.
-Gáhkku er en slags fisk.=Gáhkku er et mykt, rundt brød.`);
ferdighet({
  id: "mh2-festmat", fag: "mathelse", trinn: 2, kap: K5, navn: "Festmat", ikon: "🎉", om: "Jul, id, diwali, samefolkets dag og mange flere fester.",
  forklar: () => [
    { t: "Lyset tennes. Det lukter godt fra kjøkkenet, og noen ringer på døra. Det er **fest**!\nHvilken mat tenker du på når du hører ordet fest?", f: medTekst([["🎂", "bursdag"], ["🍦", "17. mai"], ["🎄", "jul"]], 96) },
    { t: "Folk feirer ulike fester. Trykk på festene her!\nKjenner du igjen noen av dem?", f: F.bilde("hoytidsmat", { utforsk: { jul: ["jul", "Ribbe, pinnekjøtt eller fisk, og mange slags kaker."], id: ["id", "Fest etter ramadan. Dadler, kaker og mye god mat."], paske: ["påske", "Egg og lam. I Norge også appelsiner på tur."], diwali: ["diwali", "Lysfest. Små lamper og mange søtsaker."], same: ["samefolkets dag", "6. februar. Bidos og gáhkku."], nouruz: ["nouruz", "Nyttår den første vårdagen. Grønne spirer på bordet."] } }) },
    { t: "Den 6. februar er **samefolkets dag**. Mange samer lager **bidos**, en gryte med reinkjøtt, poteter og gulrøtter. Til den er **gáhkku** godt. Det er mykt, rundt brød.\nTrykk på bordet!", f: F.bilde("festsame", { utforsk: { bidos: ["bidos", "Varm gryte med reinkjøtt."], gahkku: ["gáhkku", "Mykt brød, stekt i panne eller ved bålet."], kjott: ["tørket reinkjøtt", "Skjæres i tynne skiver."], multer: ["multer", "Gule bær fra myra."], kaffe: ["kaffe", "De voksne tar gjerne en kopp."], flagg: ["sameflagget", "Det heises på samefolkets dag."] } }) },
    { t: "Hvorfor har vi festmat? Maten sier: Denne dagen er **spesiell**, og vi er sammen.\nMange oppskrifter er gamle. Besteforeldre lærer dem bort til barn, og barna lærer dem bort igjen.", f: F.chat([["Amina", "Bestemor lærte meg å lage kakene til id!"], ["Elias", "Så gøy! Vi baker pepperkaker med morfar."], ["Ánne", "Pappa og jeg steker gáhkku."]]) },
    { t: "Er du **gjest**? Vent til alle har fått. Smak hvis du har lyst. Spør gjerne: «Hva er det i denne?»\nSi fra om du er allergisk, og takk for maten.", f: F.bilde("maltid", { navn: false }) },
    { t: "**Lag noe til en fest:** Fruktspyd passer for mange, også for den som ikke tåler melk, egg eller gluten.\nSpør likevel gjestene om de tåler frukten.", f: F.oppskrift({ tittel: "Fruktspyd", porsjoner: 6, tid: "20 min", voksen: true, bilde: F.rett("fruktsalat"), ting: [[2, "", "bananer"], [12, "", "jordbær eller druer"], [2, "", "kiwi"], ["¼", "", "vannmelon"]], utstyr: ["6 grillspyd av tre", "skjærefjøl", "kniv", "fat"], steg: ["Vask hendene. Skyll frukten.", "Del frukten i biter sammen med en voksen.", "Tre bitene på spydene.", "Legg spydene på et fat og server."], bildesteg: [F.redskap("sape"), F.redskap("gronnsakskniv"), F.mat("jordbaer"), F.mat("vannmelon")], tips: "Del druer på langs til små barn. Klipp gjerne av spissen på spydene." }) }
  ],
  oppgave(n, r) {
    const tr = () => trykk("hoytidsmat", HDEL, r, { hint: "Se på maten og pynten i hver rute.", o: { navn: false } });
    const bord = () => { const k = r.av(Object.keys(FBORD)), [sp, D] = FBORD[k]; return trykk(k, D, r, { sp: sp + " Trykk på", hint: "Se på hele bordet. Hva passer til ordet?", o: { navn: false } }); };
    const par = () => { const v = r.trekk(n < 3 ? HMAT.slice(0, 7) : HMAT, n < 3 ? 3 : 4); return { type: "par", sp: "Hva spiser mange på disse festene?", par: v, hint: "Begynn med den festen du kjenner best.", losning: v.map(x => `**${x[0]}:** ${x[1]}`).join("\n") }; };
    const navn = () => { const N = { jul: "Jul", id: "Id", paske: "Påske", diwali: "Diwali", same: "Samefolkets dag", nouruz: "Nouruz" }, k = r.av(Object.keys(N)); return { type: "valg", sp: "Hvilken fest er dette?", fig: tegn1("f:" + k, 230), svar: N[k], feil: r.trekk(Object.keys(N).filter(x => x !== k), n < 3 ? 2 : 3).map(x => N[x]), hint: "Se på pynten: lys, flagg, egg, måne eller speil?", losning: HDEL[k].split(";")[1] }; };
    const gjest = () => sort("Du er på besøk hos noen som feirer. Hva er en god gjest?", ["💛 God gjest", "🙁 Ikke så fint"], [GJEST, UGJEST], n, r, "Hva blir de som har laget maten, glade for?");
    const regn = () => { const g = r.hel(3, n < 4 ? 6 : 9), p = r.hel(2, n < 4 ? 3 : 4), hva = r.av([["fruktspyd", "🍢"], ["boller", "🥯"], ["dadler", "🌴"], ["pepperkaker", "🍪"], ["samosaer", "🥟"]]); return r.sjanse(.6) ? { type: "tall", sp: `Det kommer **${g}** gjester. Hver gjest skal få **${p}** ${hva[0]}. Hvor mange ${hva[0]} må vi lage?`, fig: rad(Array.from({ length: g }, () => em("🍽️", 44, 48))), svar: g * p, hint: `Tell ${p} for hver tallerken.`, losning: `${Array(g).fill(p).join(" + ")} = **${g * p}**.` } : { type: "tall", sp: `Vi har laget **${g * p}** ${hva[0]}. Det kommer **${g}** gjester. Hvor mange kan hver få, når alle får like mange?`, fig: rad(Array.from({ length: g }, () => em("🍽️", 44, 48))), svar: p, hint: "Del ut én og én til alle er borte.", losning: `Alle får **${p}**. ${Array(g).fill(p).join(" + ")} = ${g * p}.` }; };
    return velg(r, [[2.5, tr], [3, bord], [n > 1 ? 2.5 : 0, par], [2, navn], [2, gjest], [n > 2 ? 1.5 : 0, regn], [4, () => still(r.av(vindu(HSP, n, .6)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(HPAA, n, .7), n, r)]]);
  }
});

const SDEL = { grovt: "matboksen med **brødskivene**;Grovt brød metter lenge.", gront: "matboksen med **grønnsakene**;Grønnsaker er sprøtt og friskt i matpausen.", drikke: "det de kan **drikke**;Vann og melk passer til matpakka.", vask: "stedet der de **vasker hendene**;Rene hender først, så mat!", tid: "det som viser **hvor lang tid** de har;Når det er god tid, rekker alle å bli mette." };
const MDELE = { brod: "**brødskivene**;Grovt brød metter lenge.", gront: "**grønnsakene**;Gulrot, paprika og agurk knaser godt.", frukt: "rommet med **frukt og bær**;Eplebåter, druer og blåbær er søtt og friskt.", protein: "rommet med **egg og kikerter**;Egg og kikerter hjelper kroppen med å vokse.", vann: "**det du drikker**;Vann er best når du er tørst." };
const RO = del("Sitte ned mens vi spiser|Snakke med rolig stemme|Noen leser høyt for klassen|Rydde vekk bøkene først|Ha god tid|Vente på tur ved vasken|Spørre en venn om dagen|Tørke av pulten etterpå"), URO = del("Løpe rundt med maten|Rope over hele rommet|Kaste brødskorper|Kommentere matpakka til andre|Bytte plass hele tiden|Stresse med å bli først ferdig|Spille høy musikk|Dulte borti den ved siden av");
const SREK = [["Rydd pulten", "Vask hendene", "Åpne matboksen", "Spis i ro", "Tørk av pulten"], ["Vask hendene", "Åpne matboksen", "Spis til du er mett", "Legg resten i boksen", "Gå ut og lek"], ["Sett deg ned", "Vent til alle har fått satt seg", "Spis og prat", "Kast skallet i matavfallet", "Gå ut og lek"]];
const MSP = spm(`Hva gjør vi rett **før** vi spiser matpakka?;🧼 Vasker hendene;🏃 Løper en tur|😴 Sover litt|✏️ Spisser blyanten;På hendene er det bakterier fra lek og bøker.;Hva har hendene tatt på i dag?;u:matboks
@ sitter alene i matpausen. Hva kan du gjøre?;Spørre om å sitte sammen;Se en annen vei|Hviske til de andre om det|Ta med @ sin stol bort;Det skal lite til for at noen får en bedre dag.;Hva hadde du selv ønsket deg?;🪑
@ har mat du aldri har sett før. Hva er fint å si?;«Hva heter den?»;«Så rar mat du har!»|«Æsj, den lukter!»|«Hvorfor har du ikke brød?»;Det er greit å være nysgjerrig. Vi har ulik mat, og det er fint.;Hva er et vennlig spørsmål?;u:matboks
Hvorfor skal vi ikke bytte mat uten å spørre en voksen?;Noen kan ha allergi;Maten kan bli lei seg|Boksene kan bli forvekslet|Da blir det for stille;For noen er bare litt nøtt, melk eller egg farlig.;Hva kan gjøre noen syke?;🥜
@ er allergisk mot nøtter. Hva gjør klassen?;Tar ikke med nøtter;Gjemmer nøttene i sekken|Spiser nøttene ekstra fort|Ber @ om å gå ut;Selv smuler kan være farlige for noen. Da hjelper alle til.;Hvordan kan alle være trygge?;m:hasselnott
Hva kjenner du når du er mett?;At magen har fått nok;At tærne begynner å fryse|At håret vokser fortere|At ørene er varme;Når vi spiser rolig, rekker magen å si fra.;Hvor i kroppen kjenner du det?;😌
Hvorfor er det bra med ro når vi spiser?;Da rekker alle å bli mette;Da blir maten mye varmere|Da slipper vi å tygge maten|Da blir matpakka større;Med ro og tid kjenner vi når vi er sultne og når vi er mette.;Er det lett å spise når mange løper rundt?;🤫
@ er ferdig før de andre. Hva passer?;Sitte og prate rolig;Riste i bordet til alle er ferdige|Løpe mellom pultene|Ta mat fra naboen;Da får de andre også ro til å spise.;Hva gjør at de andre får ro?;⏱️
Hva gir krefter lenge i en matpakke?;m:grovbrod;m:sukker|m:honning|m:ketchup;Grovt brød metter lenger enn søt mat.;Hvilken har hele korn?;
Hva er sprøtt og lett å ta med i matboksen?;m:gulrot;m:honning|m:yoghurt|m:rapsolje;Gulrot tåler å ligge i sekken.;Hva sier **knas**?;
Hva passer best å drikke til matpakka?;m:vann;m:energidrikk|m:brus|m:eddik;Vann er best når du er tørst.;Hva har du i flaska?;
@ har ris og linser i matboksen. @2 har brødskiver. Hvilken matpakke er riktig?;Begge to;Bare den med brød=Matpakker kan være helt ulike.|Bare den med ris|Ingen av dem;Det finnes mange slags gode matpakker.;Må alle ha det samme?;m:ris m:linser m:grovbrod
En i klassen faster i ramadan og spiser ikke i matpausen. Hva er fint å gjøre?;Finne på noe sammen;Le av den som faster|Lure den som faster, til å spise|Si at det er galt å faste;Noen barn prøver å faste litt. Vi viser respekt og er gode venner.;Hvordan er en god venn?;🌙
Matboksen har ligget i sola hele dagen. Det er skinke i den. Hva gjør du?;Spiser den ikke;Spiser den fort|Lukter litt og spiser alt|Gir den til en venn;Når kjøttpålegg blir varmt lenge, kan bakterier vokse. Spør en voksen.;Hva liker bakterier?;☀️
@ har glemt matpakka. Hva er lurt?;Si fra til en voksen;Ikke si det til noen|Ta mat fra en annens boks|Gå hjem alene;Alle kan glemme. De voksne på skolen hjelper til.;Hvem kan hjelpe?;🎒
Hvordan holder matboksen seg kald på en varm dag?;Med en kjølebrikke;Med en varm lue rundt|Med en lommelykt oppi|Med litt salt utenpå;Kjølebrikken gjør at bakteriene vokser saktere.;Hva legger vi i en kjølebag?;u:matboks
Hvor lenge bør alle få sitte og spise på skolen?;Minst tjue minutter;Ett minutt|Bare til den første er ferdig|Minst fem timer;Da rekker også de som spiser sakte, å bli mette.;Hvor lang tid bruker du?;🕐`);
MSP.forEach(q => { ["sp", "los"].forEach(k => { q[k] = q[k].replace("@2 har", "En annen har"); }); });
const MPAA = paast(`+Vi vasker hendene før vi spiser.
-Alle matpakker må være like.=Matpakker kan være ulike, og det er fint.
+Grovt brød metter lenge.
-Vi kan bytte mat uten å spørre en voksen.=Noen er allergiske. Spør en voksen først.
+Det er lettere å spise når det er ro.
-Vi skal spise så fort vi kan.=Vi skal ha god tid, så magen rekker å si fra.
+Vi kan spørre en som sitter alene, om å bli med.
-Det er greit å si «æsj» til maten til andre.=Det kan gjøre noen lei seg.
+Noen kan bli syke av litt nøtter.
-Når vi er mette, må vi spise litt til.=Når vi er mette, kan vi stoppe.
+Vann passer godt til matpakka.
-Skall og epleskrott skal ligge igjen på pulten.=Vi rydder og kaster det i matavfallet.`);
ferdighet({
  id: "mh2-matpause", fag: "mathelse", trinn: 2, kap: K5, navn: "En god matpause", ikon: "🥪", om: "Ro, rene hender, ulike matpakker og plass til alle.",
  forklar: () => [
    { t: "Klokka ringer, og magen rumler. Endelig **matpause**!\nI en god matpause blir alle mette, og alle har noen å være sammen med.", f: rad([em("🔔", 58, 84), F.redskap("matboks", { b: 130 }), em("😋", 58, 84)]) },
    { t: "Se på denne klassen. Hva gjør matpausen god?\nTrykk og finn det ut!", f: F.bilde("skolemaaltid", { utforsk: { vask: ["rene hender", "Vi vasker hendene før vi spiser."], tid: ["god tid", "Alle bør få minst tjue minutter til å spise."], grovt: ["grovt brød", "Det metter lenge."], gront: ["grønnsaker", "De er sprø og friske."], drikke: ["vann eller melk", "Det passer til maten."], egen: ["ulik mat", "Vi har ulik mat, og det er fint."] } }) },
    { t: "Hvorfor trenger vi **ro**? Magen bruker litt tid på å si: «Nå er jeg mett!»\nHvis vi stresser, hører vi den ikke. Med rolige stemmer og god tid rekker alle å spise.", f: medTekst([["🪑", "sitte"], ["🤫", "rolig stemme"], ["⏱️", "god tid"]], 90) },
    { t: "Noen har brødskiver. Noen har ris, lefse eller pasta. **Matpakker er ulike**, og alle er like bra.\nNoen har **allergi**. For dem kan litt nøtt, melk eller egg være farlig. Derfor bytter vi ikke mat uten å spørre en voksen.", f: medTekst([["r:matpakke", "brødskiver"], ["m:ris", "ris"], ["m:pasta", "pasta"], ["m:lefse", "lefse"]], 74) },
    { t: "Se deg rundt. Sitter noen **alene**?\nEt lite spørsmål kan gjøre hele dagen bedre.", f: F.chat([["Theo", "Vil du sitte her hos oss?"], ["Zofia", "Ja, gjerne!"], ["Theo", "Hva har du i matboksen? Det lukter godt!"]]) },
    { t: "**Lag matpakka selv:** Lomperull er lett å rulle og god å ta med.\nTåler du ikke melk? Bruk hummus. Tåler du ikke gluten? Finn en lompe som er merket glutenfri.", f: F.oppskrift({ tittel: "Lomperull", porsjoner: 1, tid: "5 min", bilde: F.mat("lompe"), ting: [[2, "", "lomper"], [2, "ss", "kremost eller hummus"], [2, "skiver", "ost eller skinke"], [4, "", "staver agurk eller paprika"]], utstyr: ["smørekniv", "matboks"], steg: ["Vask hendene.", "Smør kremost på lompene.", "Legg på ost og agurk.", "Rull stramt. Legg rullene i matboksen."], bildesteg: [F.redskap("sape"), F.redskap("kniv"), F.mat("agurk"), F.redskap("matboks")], tips: "Kutt rullene i to, så er de lettere å spise. Hold matboksen kald." }) }
  ],
  oppgave(n, r) {
    const ro = () => sort("Hva gir **ro** i matpausen, og hva gir **uro**?", ["🤫 Ro", "📢 Uro"], [RO, URO], n, r, "Er det lett for de andre å spise da?");
    const tr = () => r.sjanse(.5) ? trykk("skolemaaltid", SDEL, r, { hint: "Se på bordet, veggen og vasken.", o: { navn: false } }) : trykk("matpakken", MDELE, r, { sp: "Her er en matpakke. Trykk på", hint: "Se i alle rommene i boksen.", o: { navn: false } });
    const tid = () => { const s = r.av([[11, 0], [11, 15], [11, 30], [10, 45], [12, 0]]), min = r.av(n < 4 ? [20, 30] : [20, 25, 30, 35]), brukt = r.av([5, 10, 15]); if (r.sjanse(.5)) return { type: "tall", sp: `Klassen har **${min} minutter** til å spise. Nå har det gått **${brukt} minutter**. Hvor mange minutter er igjen?`, fig: em("⏱️", 66, 120), svar: min - brukt, enhet: "minutter", hint: `Start på ${min} og gå ${brukt} tilbake.`, losning: `${min} − ${brukt} = **${min - brukt} minutter**.` }; const t = s[0] * 60 + s[1] + (min === 25 || min === 35 ? 30 : min === 20 && s[1] % 30 ? 15 : min), v = t - s[0] * 60 - s[1]; return { type: "klokke", sp: `Matpausen starter når klokka viser dette. Den varer i **${v} minutter**. Still klokka på når den er **slutt**.`, fig: F.klokke(s[0], s[1]), svar: [Math.floor(t / 60) > 12 ? Math.floor(t / 60) - 12 : Math.floor(t / 60), t % 60], hint: `Flytt den lange viseren ${v} minutter framover.`, losning: `Den lange viseren går ${v} minutter fram. Da er klokka **${Math.floor(t / 60) > 12 ? 1 : Math.floor(t / 60)}.${String(t % 60).padStart(2, "0")}**.` }; };
    const rekk = () => rekke("Sett matpausen i riktig rekkefølge.", r.av(SREK), n < 3 ? 3 : n < 4 ? 4 : 5, r, "Hva må være gjort før vi kan spise?");
    const pakke = () => { const G = { "noe grovt": del("m:grovbrod|m:knekkebrod"), "frukt eller grønt": del("m:gulrot|m:eple|m:paprika|m:banan|m:agurk|m:paere|m:tomat"), "pålegg": del("m:hvitost|m:hummus|m:koktegg|m:skinke|m:leverpostei"), "drikke": del("m:vann|m:melkeglass") }, K = Object.keys(G), k = r.av(K), har = K.filter(x => x !== k), b = har.map(x => r.av(G[x])), f = Object.fromEntries(har.map((x, i) => [x, r.av(G[x].filter(y => y !== b[i]))])); return { type: "valg", sp: `${r.av(NAVN)} vil ha noe grovt, pålegg, frukt eller grønt og drikke. Dette er pakket. Hva **mangler**?`, fig: rad(b.map(x => tegn1(x, 90))), svar: val(r.av(G[k])), feil: har.slice(0, n < 3 ? 2 : 3).map(x => val(f[x])), hint: "Pek på bildene og si hva slags mat det er.", losning: `Her manglet **${k}**.` }; };
    const lik = () => { const v = r.trekk(NAVN, 3), t = r.trekk([["nøtter", "m:hasselnott"], ["melk", "m:hvitost"], ["egg", "m:koktegg"], ["fisk", "m:makrell"]], 3), i = r.hel(0, 2), trygg = r.av(["m:gulrot", "m:eple", "m:agurk", "m:drue"]); return { type: "valg", sp: `${v.map((x, j) => `${x} tåler ikke ${t[j][0]}.`).join("\n")}\nHva kan **${v[i]} ikke** spise?`, svar: val(t[i][1]), feil: [...t.filter((_, j) => j !== i).map(x => val(x[1])), val(trygg)].slice(0, n < 3 ? 2 : 3), hint: `Les linja om ${v[i]} en gang til.`, losning: `${v[i]} tåler ikke ${t[i][0]}, og det er det i **${ordet(t[i][1])}**.` }; };
    return velg(r, [[3, ro], [2.5, tr], [n > 2 ? 2 : 0, tid], [2, rekk], [2, pakke], [n > 1 ? 2 : 0, lik], [4, () => still(r.av(vindu(MSP, n, .6)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(MPAA, n, .7), n, r)]]);
  }
});

/* ---------- Kapittel 6: Ta vare på maten ---------- */
const K6 = "Ta vare på maten";
// Rest ; ny rett ; forklaring
// Tall-parene i KRASJ er rester som også kunne passet i retten til den andre, så de står aldri i samme oppgave
const KRASJ = [[0, 6], [6, 7], [1, 3], [1, 5], [2, 3], [2, 5], [3, 4], [3, 5], [4, 5]];
const NYRETT = [["m:banan~brune bananer", "r:pannekaker~bananpannekaker", "Brune bananer er ekstra søte og lette å mose."], ["m:loff~tørt brød", "🍲~brødbiter i suppa", "Tørt brød blir sprøtt når vi rister det i panna."], ["m:potet~kokte poteter", "🍳~stekte poteter med egg", "Kalde, kokte poteter er lette å steke."], ["m:gulrot~myke gulrøtter", "r:suppe~grønnsakssuppe", "I suppa blir gulrøttene myke uansett."], ["m:ris~kald ris", "🍚~stekt ris", "Kald ris er god å steke. Den må stå kaldt til neste dag."], ["m:torsk~kokt fisk", "r:fiskesuppe~fiskesuppe", "Fisken kan legges i suppa helt til slutt."], ["m:jordbaer~myke bær", "r:smoothie~smoothie", "I en smoothie gjør det ingenting at bærene er myke."], ["m:eple~rynkete epler", "🥧~eplekake", "I ovnen blir eplene myke og søte."]];
const SPIS = del("m:banan~brun banan|m:loff~tørt brød uten mugg|m:gulrot~myk gulrot|m:eple~eple med et merke|m:agurk~bøyd agurk|m:potet~kokte poteter fra i går|m:paprika~skrukkete paprika|m:yoghurt~yoghurt som lukter godt"), KAST = del("🍞~brød med mugg|🍓~bær med mugg|m:melk~melk som lukter vondt|🍗~kylling som lukter rart|m:syltetoy~syltetøy med mugg|🥣~yoghurt med mugg|🍚~ris som sto framme i natt");
const LURT = del("Ta litt først, og mer etterpå|Legge resten i en boks|Skrive dato på boksen|Bruke det eldste først|Se i kjøleskapet før vi handler|Lage suppe av myke grønnsaker|Fryse brødet som blir til overs|Dele et stort eple med noen"), ULURT = del("Fylle hele tallerkenen med en gang|La resten stå framme hele natta|Kaste bananen fordi den er brun|Glemme maten bakerst i kjøleskapet|Kjøpe mye mer enn vi trenger|Kaste maten når datoen var i går, uten å lukte|Åpne tre pakker på en gang");
const RESTDEL = { brod: "ruta der **tørt brød** får et nytt liv;Ristede brødbiter er gode i suppe.", potet: "ruta der **poteter** fra i går blir ny mat;Poteter med egg i panna blir en ny middag.", banan: "ruta der **bananene** blir til noe nytt;Brune bananer er søte. De er perfekte til baking.", gront: "ruta der **myke grønnsaker** blir ny mat;I suppe gjør det ingenting at de er myke." };
const TSP = spm(`Hva betyr **matsvinn**?;God mat blir kastet;Mat som smaker av svin|Maten er blitt borte i skapet|Maten er veldig varm;Matsvinn er mat som kunne vært spist, men som havner i søpla.;Hva skjer med maten i dunken?;🗑️
Hvor mye er lurt å ta første gang?;Litt;Så mye det er plass til=Da er det vanskelig å vite om du orker alt.|Mer enn alle andre|Alt som er igjen;Er du fortsatt sulten, kan du ta mer.;Kan du forsyne deg én gang til?;u:tallerken
Du er mett, men det er mat igjen på fatet. Hva gjør dere?;Legger maten i en boks;Presser i oss resten=Når vi er mette, kan vi stoppe.|Kaster den i søpla|Lar den stå framme til i morgen;I kjøleskapet holder resten seg i to til fire dager.;Hvordan kan maten bli til lunsj i morgen?;r:gryterett
Bananen har fått brune flekker. Kan vi spise den?;Ja, den er bare ekstra søt;Nei, den er farlig=Brune flekker er ikke mugg.|Nei, brun mat er råtten|Bare hvis vi maler den gul;Bananen blir søtere når den blir brun.;Er brune flekker det samme som mugg?;m:banan
Brødet har en grønn, lodden flekk. Hva gjør vi?;Kaster hele brødet;Skjærer bort flekken=Muggen kan ha tråder langt inn i brødet.|Rister det litt|Spiser det fort;Det grønne er mugg. I mykt brød kan muggen vokse på innsiden også.;Er mugg det samme som å være tørr?;🍞
Hva kan vi lage av brune bananer?;Pannekaker;Fiskesuppe med poteter|Tomatsaus|Knekkebrød;Brune bananer er søte og lette å mose.;Hva smaker søtt og er lett å mose?;m:banan
Hva sjekker vi med når datoen «best før» er passert?;Øyne, nese og tunge;Bare ørene våre|En linjal og en saks|En lommelykt;Se, lukt og smak litt. Ofte er maten like god.;Hvilke sanser bruker vi?;m:yoghurt
Hvorfor er det dumt å kaste god mat?;Mange har jobbet med den;Søpla blir altfor glad for den|Maten kan bli lei seg|Kjøleskapet får vondt;Bonden, sjåføren og butikken har jobbet. Vann, jord og penger er brukt.;Tenk på reisen fra gården til bordet.;🚜
Hvor i Norge blir det kastet mest mat?;Hjemme;På skolen|I butikken|På gården;Hjemme kan vi gjøre mye. Det begynner i kjøleskapet!;Hvor er det flest kjøleskap?;🏠
Hva står det på lappen vi setter på boksen med rester?;Hva det er, og datoen;Hva hunden i nabohuset heter|Hvor mye det regnet i går|Hvem som er høyest;Da vet alle hva det er, og hvor gammelt det er.;Hva er lurt å vite når du åpner boksen?;u:matboks
Hvor skal det **eldste** pålegget stå i kjøleskapet?;Fremst;Bakerst=Da glemmer vi det.|Under grønnsakene|På toppen av kjøleskapet;Det vi ser først, spiser vi først.;Hva ser du når du åpner døra?;m:hvitost
Dere har mye brød til overs. Hva er lurt?;Skjære det opp og fryse det;La det ligge til det mugner|Gi alt til fuglene hver dag|Legge det i solveggen;I fryseren holder brødet seg i flere uker. Skivene kan tines én og én.;Hva stopper bakterier og mugg?;m:grovbrod
Hva gjør vi **før** vi går til butikken?;Ser hva vi har hjemme;Kaster alt i kjøleskapet|Spiser oss veldig sultne|Lukker øynene og gjetter;Da kjøper vi bare det vi trenger.;Hvordan vet vi hva vi trenger?;u:kjoleskap
@ orket ikke hele matpakka på skolen. Hva er lurt?;Ta resten med hjem;Kaste den i busken|Gjemme den i pulten|Presse den i seg;Kanskje kan resten spises etter skolen. Og så vet dere hvor mye som passer i morgen.;Hvem kan spise resten senere?;u:matboks
Gulrøttene er blitt myke. Hva kan vi gjøre?;Legge dem i vann;Kaste dem med en gang|Tørke dem med en hårføner|Male dem oransje;Bruk kaldt vann. Da blir de ofte sprø igjen. De passer også i suppe.;Hva har gulrøttene mistet?;m:gulrot
Hva betyr **best før**?;Maten er best til den datoen;Maten er farlig dagen etter|Maten må spises før frokost|Maten er best når den er fersk fra ovnen;Etter datoen er maten ofte like god. Se, lukt og smak.;Hvilket ord står først?;m:melk
Hva betyr **siste forbruksdag**?;Vi spiser den ikke etterpå;Den er best dagen etter|Vi kan lukte og så spise den|Butikken er stengt etterpå;Det står på mat som fort blir farlig, som rå kylling og kjøttdeig.;Hva slags mat blir fort dårlig?;m:kjottdeig`);
const TPAA = paast(`+En brun banan kan bli til pannekaker.
-Når vi er mette, må vi spise opp likevel.=Vi stopper når vi er mette. Resten kan spares.
+Det er lurt å ta litt mat først.
-Brød med mugg er trygt hvis vi skjærer bort flekken.=Hele brødet må kastes.
+Rester kan bli til en ny middag.
-«Best før» betyr at maten er farlig dagen etter.=Maten er ofte god lenge etter. Se, lukt og smak.
+Rester må i kjøleskapet.
-Bøyde agurker smaker vondt.=Bøyde agurker smaker akkurat som rette.
+Vi bør bruke det eldste først.
-Det meste av matsvinnet kommer fra butikkene.=Det meste blir kastet hjemme.
+Myke gulrøtter er fine i suppe.
-Vi kan ikke fryse brød.=Brød er fint å fryse.`);
ferdighet({
  id: "mh2-takepassemengde", fag: "mathelse", trinn: 2, kap: K6, navn: "Ta passe mye", ikon: "🍽️", om: "Mindre mat i søpla, og nye retter av rester.",
  forklar: () => [
    { t: "Det lukter så godt at du fyller hele tallerkenen. Men magen er mett lenge før tallerkenen er tom!\nØynene var større enn magen. Det har alle prøvd.", f: rad([em("👀", 60, 84), F.rett("gryterett", { b: 150 }), em("😅", 60, 84)]) },
    { t: "Et godt triks: **Ta litt først.** Kjenn etter. Er du fortsatt sulten, tar du mer.\nEr du mett, kan du stoppe. Resten på fatet kan vi spare til i morgen.", f: medTekst([["🥄", "ta litt"], ["🤔", "kjenn etter"], ["u:matboks", "spar resten"]], 90) },
    { t: "God mat som blir kastet, heter **matsvinn**. Hvorfor er det dumt?\nBonden har jobbet, bilen har kjørt, og vi har betalt. Alt det blir også kastet! Tegningen viser hvor mange kilo det blir for hver person i Norge på ett år. Hvor er det mest?", f: F.bilde("matsvinn", { navn: false, utforsk: { hjemme: ["hjemme", "35 kilo! Her blir det kastet mest. Og her kan vi gjøre mest."], butikk: ["butikken", "7 kilo. Noen varer blir for gamle."], industri: ["fabrikken", "12 kilo. Noe går galt når maten lages."], gaard: ["gården", "8 kilo. Noen grønnsaker blir liggende på jordet."] } }) },
    { t: "**Rester** kan bli til helt ny mat. Trykk på rutene!\nHva kunne du tenke deg å lage?", f: F.bilde("rester", { utforsk: { brod: ["tørt brød", "Rist biter i panna og legg dem i suppa."], potet: ["kokte poteter", "Stek dem i panna med egg."], banan: ["brune bananer", "De er ekstra søte. Mos dem i kake eller pannekaker."], gront: ["myke grønnsaker", "Kok suppe av dem."] } }) },
    { t: "Når er maten for gammel? Bruk **sansene**: se, lukt og smak litt.\nTørt brød og brune bananer er fine. Mat med **mugg** på, som brød og bær, må kastes. Står det **siste forbruksdag**, spiser vi den ikke etter den datoen.", f: medTekst([["👀", "se"], ["👃", "lukt"], ["👅", "smak litt"]], 90) },
    { t: "**Redd en banan:** Har dere en brun banan? Da kan dere lage pannekaker uten mel!\nTåler du ikke egg? Lag heller smoothie av bananen.", f: F.oppskrift({ tittel: "Bananpannekaker", porsjoner: 1, tid: "15 min", voksen: true, bilde: F.rett("pannekaker"), ting: [[1, "", "moden banan"], [2, "", "egg"], [1, "ts", "olje eller margarin"], [1, "dl", "bær"]], utstyr: ["bolle", "gaffel", "stekepanne", "stekespade"], steg: ["Mos bananen med en gaffel.", "Knekk i eggene. Rør godt.", "En voksen varmer panna med litt olje.", "Stek små kaker, omtrent to minutter på hver side.", "Spis dem med bær."], bildesteg: [F.mat("banan"), F.mat("egg"), F.redskap("stekepanne"), F.redskap("stekespade"), F.mat("blabaer")], tips: "Lag små kaker, så er de lettere å snu. Vask hendene når du har tatt på rå egg." }) }
  ],
  oppgave(n, r) {
    const ny = () => { const v = []; for (const x of r.bland(NYRETT)) if (v.length < (n < 3 ? 3 : 4) && !v.some(y => KRASJ.some(k => k.includes(NYRETT.indexOf(x)) && k.includes(NYRETT.indexOf(y))))) v.push(x); return r.sjanse(.5) ? { type: "par", sp: "Hva kan resten bli til? Finn parene.", par: v.map(x => [val(x[0], 90), val(x[1], 90)]), hint: "Hva er lett å mose? Hva passer i en gryte?", losning: v.map(x => `**${stor1(ren(x[0]))}** blir til ${ren(x[1])}.`).join("\n") } : { type: "valg", sp: `Vi har **${ren(v[0][0])}** til overs. Hva passer best å lage?`, fig: tegn1(v[0][0].split("~")[0], 150), svar: val(v[0][1]), feil: v.slice(1).map(x => val(x[1])), hint: "Hvilken rett har den samme maten i seg?", losning: `Vi lager **${ren(v[0][1])}**! ${v[0][2]}` }; };
    const kast = () => sort("Kan vi spise maten, eller må den kastes?", ["😋 Kan spises", "🗑️ Må kastes"], [SPIS, KAST], n, r, "Se etter mugg og rar lukt.", "Brunt, bøyd og tørt er helt greit. Mugg og vond lukt er ikke greit.");
    const lurt = () => sort("Hva er lurt når vi vil kaste **mindre** mat?", ["💚 Lurt", "🗑️ Ikke så lurt"], [LURT, ULURT], n, r, "Blir maten spist, eller havner den i søpla?");
    const tr = () => trykk("rester", RESTDEL, r, { hint: "Se på det som ligger til venstre for pila.", o: { navn: false } });
    const regn = () => { const p = r.hel(3, n < 4 ? 5 : 8), e = r.hel(2, 3), x = r.av([["pannekaker", "🥞"], ["fiskekaker", "r:fiskekaker"], ["poteter", "m:potet"], ["kjøttkaker", "r:kjottkaker"], ["lomper", "m:lompe"]]), k = r.hel(0, n < 4 ? 1 : 2), f = n < 3 ? rad(Array.from({ length: p }, () => em("🍽️", 44, 48))) : fg(x[1]); if (k === 0) return { type: "tall", sp: `Vi er **${p}** til middag. Alle vil ha **${e}** ${x[0]}. Hvor mange er **passe** å lage?`, fig: f, svar: p * e, hint: `Tell ${e} for hver person.`, losning: `${Array(p).fill(e).join(" + ")} = **${p * e}** ${x[0]}.` }; if (k === 1) { const lag = p * e + r.hel(1, 5); return { type: "tall", sp: `Vi laget **${lag}** ${x[0]}. Vi spiste **${p * e}**. Hvor mange kan vi legge i boksen til i morgen?`, fig: fg(x[1]), svar: lag - p * e, hint: `Regn ${lag} minus ${p * e}.`, losning: `${lag} − ${p * e} = **${lag - p * e}**. God lunsj i morgen!` }; } const rest = r.hel(1, p - 1), alt = p * e + rest; return { type: "tall", sp: `Vi er **${p}**. Det er **${alt}** ${x[0]} på fatet. Alle får like mange, så mange som mulig. Hvor mange blir det **til overs**?`, fig: fg(x[1]), svar: rest, hint: "Del ut én runde om gangen til det ikke er nok til alle.", losning: `Alle får ${e}. Det er ${p * e}. ${alt} − ${p * e} = **${rest}** til overs.` }; };
    const mod = () => { const q = r.av(n < 3 ? [["hvetemel", 2, "person", 6, "dl hvetemel"]] : [["egg", 2, "", 6, "egg"]]), rett = r.av(["pannekaker", "suppe"]), p = r.av(rett === "suppe" ? [2, 3, 5, 6, 7, 8] : [2, 6, 8, 10]); if (n < 4 || rett === "suppe") return { type: "sim", sim: "porsjoner", start: { n: 4, rett }, vis: ["n"], maal: { n: [p, p] }, riktige: { n: p }, sp: `Det kommer **${p}** til middag. Still inn riktig antall, så vi lager **passe** ${rett === "suppe" ? "mye suppe" : "mange pannekaker"}.`, hint: "Dra i glideren og tell hodene.", losning: `Med **${p}** personer får vi passe mye. Se hvordan mengdene endrer seg!` }; const m = r.av([[4, 3], [8, 6], [12, 9]].slice(1)); return { type: "sim", sim: "porsjoner", start: { n: 4, rett: "pannekaker" }, vis: ["n"], maal: { egg: [m[1], m[1]] }, riktige: { n: m[0] }, sp: `Vi har **${m[1]} egg** som må brukes. Hvor mange personer passer oppskriften til da? Still inn.`, hint: "Dra i glideren og følg med på eggene.", losning: `**${m[1]} egg** passer til **${m[0]}** personer.` }; };
    const uke = () => { const d = ["Man", "Tir", "Ons", "Tor", "Fre"], v = r.trekk(Array.from({ length: n < 3 ? 6 : 9 }, (_, i) => i + 1), 5), s = d.map((x, i) => [x, v[i]]), o = { Man: "mandag", Tir: "tirsdag", Ons: "onsdag", Tor: "torsdag", Fre: "fredag" }, f = F.soyler(s, { h: 200, over: n < 4 }), k = r.hel(0, n < 3 ? 1 : 2), sr = s.slice().sort((a, b) => a[1] - b[1]), st = "En klasse talte hvor mange **matpakker** som ble kastet hver dag. "; if (k === 0) { const m = r.sjanse(.6), x = m ? sr[0] : sr[4]; return { type: "valg", sp: st + `Hvilken dag ble det kastet **${m ? "minst" : "mest"}**?`, fig: f, valg: d.map(y => stor1(o[y])), svar: stor1(o[x[0]]), hint: `Finn den ${m ? "laveste" : "høyeste"} søyla.`, losning: `**${stor1(o[x[0]])}** ble det kastet ${x[1]}.` }; } if (k === 1) { const x = r.av(s); return { type: "tall", sp: st + `Hvor mange ble kastet på **${o[x[0]]}**?`, fig: f, svar: x[1], hint: "Følg toppen av søyla bort til tallene.", losning: `Det ble kastet **${x[1]}** på ${o[x[0]]}.` }; } return { type: "tall", sp: st + `Hvor mange **flere** ble kastet på ${o[sr[4][0]]} enn på ${o[sr[0][0]]}?`, fig: f, svar: sr[4][1] - sr[0][1], hint: "Trekk det minste tallet fra det største.", losning: `${sr[4][1]} − ${sr[0][1]} = **${sr[4][1] - sr[0][1]}**.` }; };
    return velg(r, [[2.5, ny], [2.5, kast], [2.5, lurt], [n < 4 ? 1.5 : .8, tr], [n > 1 ? 3 : 1, regn], [1.2, mod], [n > 1 ? 2 : 0, uke], [4, () => still(r.av(vindu(TSP, n, .6)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(TPAA, n, .7), n, r)]]);
  }
});

const DK = {
  mat: ["matavfall", del("🍌~bananskall|🍎~epleskrott|🥔~potetskrell|🥚~eggeskall|☕~kaffegrut|🍞~brød med mugg|🐟~fiskebein|🍊~appelsinskall|🥕~skrell fra gulrot|🧅~løkskall")],
  papir: ["papp og papir", del("m:melk~tom melkekartong|📦~pappeske|📰~avis|🧃~tom juicekartong|p:havre~tom eske|p:pasta~tom pastaeske|📝~handleliste")],
  plast: ["plastemballasje", del("p:drue~tomt plastbeger|p:brod~brødpose av plast|p:gulrot~tom plastpose|p:yoghurt~tomt yoghurtbeger|m:ketchup~tom ketchupflaske")],
  glass: ["glass og metall", del("m:syltetoy~tomt syltetøyglass|p:mais~tom maisboks|m:makrell~tom makrellboks|p:tomat~tom tomatboks|m:kaviar~tom kaviartube|m:honning~tomt honningglass|p:bonner~tom bønneboks")],
  rest: ["restavfall", del("u:oppvaskkost~utslitt oppvaskkost|🍽️~knust tallerken|📄~brukt bakepapir|🩹~brukt plaster|🧹~støv fra gulvet")],
  pant: ["pant", del("m:brus~tom brusflaske med pant|p:brus~tom brusboks med pant|💧~tom vannflaske med pant")]
};
const DLOS = { mat: "Skall, skrell og matrester er **matavfall**. Det kan bli til gass som busser kjører på, og til gjødsel.", papir: "Det er laget av **papp eller papir**. Det kan bli til nye esker.", plast: "Det er laget av **plast**. Mye plast kan bli til nye ting.", glass: "Det er **glass eller metall**. Det kan smeltes og bli til nytt, om og om igjen.", rest: "Dette kan ikke sorteres. Det er **restavfall**.", pant: "Vi **panter** flasker og bokser i butikken. Da får vi penger igjen." };
const DDEL = { mat: "dunken til **bananskall**;Bananskall er matavfall.", papir: "dunken til **melkekartongen**;Kartong er papp. Skyll og brett den først.", plast: "dunken til **brødposen** av plast;Tom og ren plast går her.", glass: "dunken til **syltetøyglasset**;Glass og metall går sammen.", rest: "dunken til den **knuste tallerkenen**;Tallerkener kan ikke smeltes som glass. De er restavfall." };
const BLIRTIL = [["🍌 Bananskall", "gass til bussen og gjødsel"], ["🍓 Syltetøyglass", "nytt glass"], ["🥫 Hermetikkboks", "nytt metall"], ["🥛 Melkekartong", "nye esker av papp"], ["🪙 Flaske med pant", "en ny flaske"]];
const DREK = [["Spis opp yoghurten", "Skyll begeret i kaldt vann", "La vannet renne av", "Legg det i plasten"], ["Drikk opp melka", "Skyll kartongen", "Brett den flat", "Legg den i papiret"], ["Skrell gulrøttene", "Samle skrellet i en bolle", "Tøm bollen i matavfallet", "Vask bollen"], ["Drikk opp vannet", "Skru korken på flaska", "Ta med flaska til butikken", "Putt den i automaten", "Ta kvitteringen"]];
const SORSP = spm(`Hvor skal bananskallet?;d:mat;d:glass|d:papir|d:rest;Skall er matavfall.;Er skallet en slags mat eller en slags pose?;🍌
Hvor skal det tomme syltetøyglasset?;d:glass;d:mat|d:papir|d:plast;Glass og metall går i samme dunk.;Hva er det laget av?;🍓
Hvor skal den tomme brusflaska med pant?;Til automaten i butikken;I matavfallet|I vasken|Under senga;Da får vi penger igjen, og flaska kan bli til en ny flaske.;Hvor får vi penger for flaska?;m:brus
Hva kan matavfall bli til?;Gass og gjødsel;Nye tallerkener|Brus på flaske|Klær til dukker;Gassen kan få busser til å kjøre. Gjødsla hjelper plantene til å vokse.;Hva hjelper plantene til å vokse?;d:mat
Hvorfor skyller vi yoghurtbegeret?;Så det ikke lukter vondt;Så det blir større|Så det kan svømme|Så det blir til glass;Matrester lukter og gjør det vanskelig å lage ny plast av begeret.;Hva skjer med yoghurt som står varmt?;m:yoghurt
Hva gjør vi med melkekartongen før den går i dunken?;Skyller og bretter den;Fyller den med vann|Limer den igjen|Maler den blå;Da lukter den ikke, og den tar liten plass.;Hvordan blir det plass til flere?;m:melk
@ er usikker på hvilken dunk som er riktig. Hva er lurt?;Se på merket på dunken;Kaste det ute|Gjemme det i en sko|Legge det i den nærmeste;Merket viser hva som skal i dunken. Mange steder i landet bruker de samme merkene.;Hva er tegnet på dunken?;🗑️
Er sorteringen helt lik overalt i Norge?;Nei, den er litt ulik;Ja, helt lik i alle byer og bygder|Ja, for alle dunker er grønne|Nei, ingen andre sorterer;Kommunene kan ha litt ulike regler. Derfor sjekker vi hva som gjelder der vi er.;Har alle steder like mange dunker?;🗺️
Tallerkenen gikk i gulvet! Hvor skal de knuste bitene?;d:rest;d:glass=En tallerken er ikke laget av samme slags glass.|d:mat|d:papir;Knuste tallerkener er restavfall. La en voksen ta bitene, de er skarpe.;Er tallerkenen en tom boks eller et tomt glass?;🍽️
Hva er aller best for naturen?;Å spise opp maten vi har;Å kaste mat i riktig dunk|Å kaste maten i skogen|Å kjøpe mer enn vi trenger;Det er bra å sortere. Men det er enda bedre når det blir lite å kaste.;Hva er bedre enn å sortere mat?;💚
Hvorfor kaster vi ikke plast i matavfallet?;Plast råtner ikke;Plast er for tung til å løfte|Plast smaker vondt|Plast er alltid våt;Plast blir ikke til gjødsel. Den blir liggende i jorda som små biter.;Hva skjer med plast i jorda?;🛍️
Hva kan vi bruke et tomt syltetøyglass til?;Ha blyanter i det;Ingenting, det er bare søppel|Knuse det mot en stein|Spille ball med det;Når vi bruker ting på nytt, blir det mindre avfall.;Hva kan du legge oppi?;m:syltetoy
Hva kan vi ha matpakka i for å få lite avfall?;En boks som kan vaskes;En ny plastpose hver dag|Mye folie i flere lag|Tre papirposer;Matboksen kan vi bruke hver dag i mange år.;Hva kan brukes mange ganger?;u:matboks
Dere har spist taco. Hva gjør dere med resten av kjøttdeigen?;Setter den kaldt i en boks;Kaster den i dunken med en gang|Lar den stå i panna til i morgen|Skyller den ned i vasken;Først ser vi etter det som kan spises. Så sorterer vi det andre.;Kan den bli til lunsj?;r:taco
Hva kan metallboksen bli til når den smeltes?;En ny boks;En banan|En pappeske|Et glass vann;Metall kan smeltes og brukes om og om igjen.;Hva er boksen laget av?;🥫
Litt matolje er til overs i panna. Hva gjør vi?;Tørker den opp med papir;Heller den i vasken=Fett kan tette rørene.|Heller den i blomsterpotta|Lar den renne ut på gulvet;Fett i vasken blir stivt og kan tette rørene.;Hva skjer med fett når det blir kaldt?;u:stekepanne`);
const DPAA2 = paast(`+Potetskrell er matavfall.
-Melkekartongen skal i matavfallet.=Melkekartongen er papp.
+Glass kan smeltes og bli til nytt glass.
-Vi trenger ikke skylle yoghurtbegeret.=Vi skyller det, så det ikke lukter.
+Matavfall kan bli til gass som busser kjører på.
-Knuste tallerkener skal sammen med syltetøyglass.=Knuste tallerkener er restavfall.
+Vi får penger igjen når vi panter.
-Plast blir til gjødsel i jorda.=Plast råtner ikke.
+Det er best når det blir lite å kaste.
-Alle steder i Norge har helt like regler.=Reglene kan være litt ulike.
+Vi bretter kartonger, så de tar liten plass.
-En matboks kan bare brukes én gang.=En matboks kan brukes i mange år.`);
ferdighet({
  id: "mh2-dunkene", fag: "mathelse", trinn: 2, kap: K6, navn: "Rydde og sortere på kjøkkenet", ikon: "♻️", om: "Skall, kartong, glass og plast: finn riktig dunk.",
  forklar: () => [
    { t: "Middagen er ferdig. På benken ligger det skall, en tom boks og en kartong.\nEr det **søppel**? Nei, mye av det kan bli til noe nytt!", f: rad([em("🍌", 52, 72), tegn1("p:tomat", 72), tegn1("m:melk", 72), em("📦", 52, 72)]) },
    { t: "Under benken står dunkene. Trykk på dem!\nReglene kan være litt ulike fra sted til sted. Se derfor på **merket** på dunken.", f: F.bilde("sorteringskjokken", { utforsk: { mat: ["matavfall", "Skall, skrell og rester. Kan bli til gass og gjødsel."], papir: ["papp og papir", "Kartonger og esker. Skyll og brett dem flate."], plast: ["plast", "Poser og bokser. De må være tomme og rene."], glass: ["glass og metall", "Syltetøyglass og tomme bokser."], rest: ["restavfall", "Bare det som ikke passer andre steder."] } }) },
    { t: "Hva skjer med bananskallet? Det blir til **gass** som busser kan kjøre på. Det som er igjen, blir **gjødsel** til åkeren.\nDa kan det vokse ny mat!", f: medTekst([["🍌", "skall"], ["🚌", "gass"], ["🌾", "gjødsel"], ["🍞", "ny mat"]], 74) },
    { t: "Hvorfor må vi **skylle**? Matrester lukter vondt og ødelegger for det nye.\nKaldt vann er nok. **Brett** kartongen flat, så blir det plass til flere.", f: medTekst([["💧", "skyll"], ["📦", "brett"], ["d:papir", "sorter"]], 90) },
    { t: "Aller best er det når det blir **lite** å kaste. Spar restene. Bruk matboks. Bruk et tomt glass på nytt.\n**Prøv i dag:** Vær sorteringssjef etter middag! Finn én ting til hver dunk.", f: medTekst([["u:matboks", "bruk om igjen"], ["d:pant", "pant"], ["♻️", "sorter"]], 96) }
  ],
  oppgave(n, r) {
    const K = n < 2 ? ["mat", "papir", "glass"] : n < 3 ? ["mat", "papir", "glass", "plast"] : ["mat", "papir", "glass", "plast", "rest", "pant"], EM = { mat: "🍌 Matavfall", papir: "📦 Papp og papir", plast: "🛍️ Plast", glass: "🥫 Glass og metall", rest: "🗑️ Restavfall", pant: "💰 Pant" };
    const sorter = () => { const v = r.trekk(K, n < 2 ? 2 : n < 4 ? 3 : 4); return sort("Middagen er ferdig! Sorter det som ligger på benken.", v.map(k => EM[k]), v.map(k => DK[k][1]), n < 3 ? n : 2, r, "Hva er det laget av? Pant er det vi får penger igjen for."); };
    const hvor = () => { const k = r.av(K), x = r.av(DK[k][1]); return { type: "valg", sp: `Hvor skal dette? **${stor1(ren(x))}**`, fig: tegn1(x.split("~")[0], 130), svar: val("d:" + k, 130), feil: r.trekk(K.filter(y => y !== k), n < 3 ? 2 : 3).map(y => val("d:" + y, 130)), hint: "Hva er det laget av?", losning: DLOS[k] }; };
    const tr = () => trykk("sorteringskjokken", DDEL, r, { hint: "Se på merket på dunken.", o: { navn: false } });
    const tell = () => { const k = r.av(K), a = r.hel(1, n < 3 ? 3 : 4), alle = [...r.trekk(DK[k][1], Math.min(a, DK[k][1].length)).map(x => [x, 1]), ...r.trekk(K.filter(y => y !== k).flatMap(y => DK[y][1]), n < 3 ? 2 : 3).map(x => [x, 0])], v = r.bland(alle), ja = v.filter(x => x[1]); return { type: "tall", sp: `Hvor mange av tingene skal i **${DK[k][0] === "pant" ? "panten" : "dunken til " + DK[k][0]}**?`, fig: medTekst(v.map(x => [x[0].split("~")[0], ren(x[0])]), 62), svar: ja.length, hint: "Ta én ting om gangen. Hva er den laget av?", losning: `Det er **${ja.length}**: ${og(ja.map(x => ren(x[0])))}.` }; };
    const feil = () => { const k = r.av(K.filter(y => DK[y][1].length > 3)), g = r.trekk(DK[k][1], 3), andre = r.av(K.filter(y => y !== k)), x = r.av(DK[andre][1]); return { type: "valg", sp: `Her er det som ligger i **dunken til ${DK[k][0]}**. Én ting ligger feil! Hvilken?`, fig: tegn1("d:" + k, 130), svar: val(x), feil: (n < 3 ? g.slice(0, 2) : g).map(y => val(y)), hint: `Hvilken er ikke ${DK[k][0]}?`, losning: `**${stor1(ren(x))}** ligger feil. ${DLOS[andre]}` }; };
    const blir = () => { const v = r.trekk(BLIRTIL, n < 4 ? 3 : 4); return { type: "par", sp: "Hva kan det bli til?", par: v, hint: "Glass blir til glass. Hva blir de andre til?", losning: v.map(x => `**${x[0]}** kan bli ${x[1].startsWith("gass") ? "til " : "til "}${x[1]}.`).join("\n") }; };
    const rekk = () => rekke("Hva gjør vi først? Sett i riktig rekkefølge.", r.av(DREK), n < 3 ? 3 : n < 5 ? 4 : 5, r, "Hva må være gjort før det går i dunken?");
    const pant = () => { const a = r.hel(1, 4), b = r.hel(1, n < 4 ? 3 : 5), s = 2 * a + 3 * b; return { type: "tall", sp: `Vi får **2 kroner** for en liten flaske og **3 kroner** for en stor. Vi har **${a}** ${a === 1 ? "liten" : "små"} og **${b}** ${b === 1 ? "stor" : "store"}. Hvor mange kroner får vi?`, fig: tegn1("d:pant", 150), svar: s, enhet: "kroner", hint: "Regn ut de små først. Så de store.", losning: `Små: ${2 * a} kroner. Store: ${3 * b} kroner. ${2 * a} + ${3 * b} = **${s} kroner**.` }; };
    return velg(r, [[3, sorter], [3, hvor], [n < 4 ? 1.5 : .7, tr], [2, tell], [n > 1 ? 2.5 : 0, feil], [n > 1 ? 1.2 : 0, blir], [1.5, rekk], [n > 2 ? 1.5 : 0, pant], [4, () => still(r.av(vindu(SORSP, n, .6)), n, r)], [n > 1 ? 1.5 : 1, () => stemmer(vindu(DPAA2, n, .7), n, r)]]);
  }
});
}
