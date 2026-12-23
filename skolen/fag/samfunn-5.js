/* Stjernereisen: samfunnsfag, 5. trinn, del 1: Europa, fortiden og de første storsamfunnene. Formatet står i OPPSKRIFT.md, og planen i plan/samfunn-5.js. */
{
/* ---------- Hjelpere (de samme står i samfunn-5.js og samfunn-5b.js) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG eller et bilde)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
// liten1 lar navn beholde den store bokstaven. pkt setter punktum hvis det mangler. sit setter ikke anførselstegn utenpå tekst som begynner med dem
const EGENNAVN = new RegExp(`^(Colosseum|${Object.values(LAND).map(x => x.navn).join("|")})(?![a-zæøå])`);
const stor1 = s => /^[ef]\.Kr/.test(s) ? s : s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅ][a-zæøå ]/.test(s) && !EGENNAVN.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => s.endsWith(".") ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const em = (e, s = 62) => { const k = [...new Intl.Segmenter("nb", { granularity: "grapheme" }).segment(e)].length; return F.svg(k * 84 + 8, 84, `<text x="${k * 42 + 4}" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: k * 100 + 20 }); };
const FIG = {}, figur = f => !f ? undefined : FIG[f] ? FIG[f]() : em(f);
const femte = o => ferdighet({ fag: "samfunn", trinn: 5, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}.`).join("\n") }; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?» (bare ved tre eller flere kurver), f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1 }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    s: (n, r) => { const l = av(n), br = r.bland([...new Set(l.map(x => x.k))]), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [x.t, br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(x.t).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(x.t)}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(x.t), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(x => x.t), feil: nei.map(x => x.t), hint, losning: [...ja, ...nei].map(x => `${sit(x.t)} er ${ja.includes(x) ? "med" : "**ikke** med"}. ${x.h}`).join("\n") }; }
  };
};
// Ord og forklaringer: p par, o finn ordet, h hva betyr det
const begreper = (tekst, hint = "Ta først dem du er sikker på.") => {
  const L = R(tekst).map(([o, f, g]) => ({ o, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    p: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.o, x.f]), hint, losning: l.map(x => `**${stor1(x.o)}:** ${pkt(x.f)}`).join("\n") }; },
    o: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hvilket ord passer?\n\n«${stor1(x.f)}»`, svar: x.o, feil: f.map(y => y.o), hint: "Les forklaringen en gang til, og prøv ordene ett for ett.", losning: `Det heter **${x.o}**${x.o.endsWith(".") ? "" : "."} ${f.map(y => `«${stor1(y.o)}» er noe annet: ${pkt(y.f)}`).slice(0, 2).join(" ")}` }; },
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva betyr «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Kjenner du igjen en del av ordet?", losning: `**${stor1(x.o)}** betyr: ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: { t: los || "Slik henger det sammen:", f: F.flyt(D(l)) } }; }; };

/* ---------- Europa: landene ---------- */
const L1 = "NO SE FI DK IS GB FR DE ES IT".split(" "), L2 = [...L1, ..."PT IE PL GR UA NL BE CH AT RO".split(" ")], L3 = [...L2, ..."CZ HU SK EE LV LT HR RS BG BY RU".split(" ")], L4 = [...L3, ..."SI BA AL MK MD ME LU MT".split(" ")], SMAA = "AD LI MC SM VA".split(" ");
const NAVN = k => LAND[k].navn, HS = k => LAND[k].hovedstad;
const GAATE = Object.fromEntries(R(`
NO # Et langt land med fjorder. Det har grense mot Sverige, Finland og Russland.
SE # Landet i midten av Skandinavia. Det har den lengste grensen mot Norge.
FI # Landet blir kalt «De tusen sjøers land», og det grenser til både Norge, Sverige og Russland.
DK # Én halvøy og mange øyer mellom Nordsjøen og Østersjøen.
IS # En øy langt ute i Atlanterhavet, med vulkaner, isbreer og varme kilder.
GB # Et øyrike som består av England, Skottland, Wales og Nord-Irland.
IE # Øystaten rett vest for Storbritannia.
FR # Landet grenser til både Spania, Belgia og Italia, og har kyst mot to hav.
DE # Et stort land midt i Europa med ni naboland, fra Danmark i nord til Østerrike i sør.
ES # Det største landet på Den iberiske halvøya, sørvest i Europa.
PT # Landet lengst vest på Den iberiske halvøya. Det har bare ett naboland.
IT # Landet ser ut som en støvel på kartet.
PL # Landet ligger ved Østersjøen, mellom Tyskland i vest og Belarus i øst.
GR # Et land lengst sør på Balkan, med flere tusen øyer. Her lå Aten og Sparta i antikken.
UA # Et stort land nord for Svartehavet, kjent for svart og fruktbar jord.
NL # Et flatt land ved Nordsjøen, der store områder ligger lavere enn havet. Diker holder vannet ute.
BE # Landet ligger mellom Frankrike og Nederland. EU har mange av kontorene sine her.
CH # Et land uten kyst i Alpene, med fire offisielle språk.
AT # Alpeland øst for Sveits. Elva Donau renner gjennom hovedstaden Wien.
RO # Landet ligger ved Svartehavet, mellom Ukraina og Bulgaria. Karpatene ligger som en bue gjennom landet.
CZ # Et land uten kyst, mellom Tyskland, Polen, Slovakia og Østerrike.
HU # Et land uten kyst, der Donau deler hovedstaden i Buda og Pest.
SK # Et land uten kyst, rett sør for Polen og rett nord for Ungarn.
EE # Det nordligste av de tre baltiske landene.
LV # Det midterste av de tre baltiske landene.
LT # Det sørligste av de tre baltiske landene.
HR # Landet har en lang kyst mot Adriaterhavet, med over tusen øyer.
RS # Et land uten kyst på Balkan. Donau renner gjennom hovedstaden Beograd.
BG # Landet ligger ved Svartehavet, rett sør for Romania.
BY # Et land uten kyst mellom Polen og Russland.
RU # Verdens største land. Det strekker seg fra Europa og helt til Stillehavet.
SI # Et lite land mellom Italia, Østerrike, Ungarn og Kroatia.
BA # Et fjelland på Balkan, med Kroatia rundt seg i nord og vest og Serbia i øst.
AL # Landet ligger ved kysten, rett nord for Hellas og tvers over havet fra hælen på støvelen.
MK # Et land uten kyst, rett nord for Hellas.
MD # Et land uten kyst mellom Romania og Ukraina.
ME # Et lite land ved Adriaterhavet, mellom Bosnia-Hercegovina og Albania.
LU # Et lite land mellom Belgia, Frankrike og Tyskland.
MT # En liten øystat i Middelhavet, sør for Sicilia.
AD # Et lite land høyt oppe i Pyreneene, mellom Frankrike og Spania.
LI # Et lite land klemt inn mellom Sveits og Østerrike.
MC # En bystat ved Middelhavet, omgitt av Frankrike på land.
SM # En liten fjellrepublikk inne i Italia.
VA # Verdens minste stat. Den ligger inne i byen Roma.`));
const lett = n => n < 2 ? L1 : n < 3 ? L2 : n < 4 ? L3 : L4;
const himmel = k => { const { b, l } = LAND[k], ns = b > 55 ? "nord" : b < 45.5 ? "sør" : "", ov = l < 6 ? "vest" : l > 19 ? "øst" : ""; return ns && ov ? ns + ov : ns || ov || "midten"; };
const hvor = k => (himmel(k) === "midten" ? "midt" : himmel(k)) + " i Europa", letI = k => `Let ${hvor(k)}.`;
const BALKAN = [38, 12, 48.5, 30], ALPENE = [42, 4, 50, 18];
const utsnittFor = k => ["AL", "MK", "ME", "BA", "SI"].includes(k) ? { utsnitt: BALKAN } : ["AD", "MT"].includes(k) ? { rundt: ["ES", "IT"] } : SMAA.includes(k) ? { utsnitt: [41, 4, 49, 17] } : k === "LU" ? { utsnitt: [46, 1, 54, 14] } : {};
const vis1 = (k, mer = {}) => F.kart("europa", { farg: { [k]: "gronn" }, navn: [k], ...utsnittFor(k), ...mer });
const NABOER = k => LAND[k].naboer.filter(x => kartLand("europa").includes(x));
const naermest = (k, l) => l.filter(x => x !== k).sort((a, b) => Math.hypot(LAND[a].b - LAND[k].b, (LAND[a].l - LAND[k].l) * .6) - Math.hypot(LAND[b].b - LAND[k].b, (LAND[b].l - LAND[k].l) * .6));
const GRUPPER = [   // [spørsmål, land, grad, forklaring, utsnitt]
  ["de tre landene i Skandinavia", "NO SE DK", "23", "Skandinavia er Norge, Sverige og Danmark. Når Finland og Island er med, heter det Norden."],
  ["de fem landene i Norden", "NO SE DK FI IS", "34", "Norden er Norge, Sverige, Danmark, Finland og Island."],
  ["de tre baltiske landene", "EE LV LT", "345", "De baltiske landene ligger øst for Østersjøen: Estland, Latvia og Litauen, fra nord til sør."],
  ["de tre landene som har grense mot Norge", "SE FI RU", "2345", "Sverige har den lengste grensen mot Norge. Finland og Russland grenser til Norge lengst nord."],
  ["de to største landene på Den iberiske halvøya", "ES PT", "234", "Den iberiske halvøya ligger lengst sørvest i Europa. Spania er størst, og Portugal ligger ved Atlanterhavet."],
  ["de tre øystatene i Atlanterhavet", "IS IE GB", "234", "Island, Irland og Storbritannia har hav rundt seg. Nord-Irland, som hører til Storbritannia, har landegrense mot Irland."],
  ["de to landene som har grense mot Estland", "LV RU", "45", "Latvia ligger rett sør for Estland, og Russland rett øst."],
  ["de fire nabolandene til Tsjekkia", "DE PL SK AT", "45", "Tyskland i vest, Polen i nord, Slovakia i øst og Østerrike i sør."],
  ["de fire nabolandene til Belgia", "FR NL DE LU", "5", "Frankrike, Luxembourg, Tyskland og Nederland ligger rundt Belgia.", [46, -2, 55, 13]],
  ["de to landene som har grense mot Moldova", "RO UA", "45", "Romania i vest og Ukraina i øst."],
  ["de fem nabolandene til Belarus", "LV LT PL UA RU", "5", "Latvia og Litauen i nordvest, Polen i vest, Ukraina i sør og Russland i øst."],
  ["de fire nabolandene til Slovenia", "IT AT HU HR", "5", "Italia i vest, Østerrike i nord, Ungarn i nordøst og Kroatia i sør.", [39, 5, 49.5, 28]],
  ["de to landene som har grense mot Nederland", "BE DE", "345", "Belgia i sør og Tyskland i øst."],
  ["de tre nabolandene til Finland", "NO SE RU", "34", "Norge i nord, Sverige i vest og Russland i øst."],
  ["de fire nabolandene til Litauen", "LV BY PL RU", "5", "Latvia i nord, Belarus i øst og Polen i sør. I sørvest ligger Kaliningrad, en liten bit av Russland."]
];
const REISER = R(`
234 # Du kjører fra Norge til Italia. Hvilken rekkefølge kommer landene i? # Norge|Sverige|Danmark|Tyskland|Østerrike|Italia # Over broen fra Sverige kommer du til Danmark.
34 # Du tar toget fra Portugal til Polen. Hvilken rekkefølge kommer landene i? # Portugal|Spania|Frankrike|Tyskland|Polen
234 # Du sykler fra Spania til Nederland. Hvilken rekkefølge kommer landene i? # Spania|Frankrike|Belgia|Nederland
45 # Du kjører fra Finland til Polen langs Østersjøen, og tar ferge først. Hvilken rekkefølge? # Finland|Estland|Latvia|Litauen|Polen # De baltiske landene ligger alfabetisk fra nord til sør.
45 # Du følger Donau fra kilden mot havet. Hvilken rekkefølge kommer landene i? # Tyskland|Østerrike|Slovakia|Ungarn|Serbia|Romania # Elva renner østover, mot Svartehavet.
45 # Du reiser fra Tyskland til Hellas. Hvilken rekkefølge kommer landene i? # Tyskland|Østerrike|Ungarn|Serbia|Nord-Makedonia|Hellas # Du reiser hele tiden mot sørøst.
345 # Du kjører fra Irland til Sveits med to ferger. Hvilken rekkefølge? # Irland|Storbritannia|Frankrike|Sveits
5 # Du reiser fra Italia til Ukraina. Hvilken rekkefølge kommer landene i? # Italia|Slovenia|Ungarn|Ukraina
5 # Du reiser langs Adriaterhavet, fra støvelen til Hellas. Hvilken rekkefølge? # Italia|Slovenia|Kroatia|Montenegro|Albania|Hellas
45 # Du kjører fra Sverige til Ungarn. Hvilken rekkefølge kommer landene i? # Sverige|Danmark|Tyskland|Tsjekkia|Slovakia|Ungarn`);
const LANDSPM = lesQ(`
2345 # Du står i Tyskland og reiser rett østover. Hvilket land kommer du til? # Polen # Frankrike ~ Frankrike ligger vest for Tyskland.|Danmark ~ Danmark ligger nord for Tyskland.|Italia # Polen ligger øst for Tyskland. Øst er til høyre på et vanlig kart. # Øst er til høyre på kartet.
234 # Du seiler rett vestover fra Bergen. Hvilke øyer kommer du til først? # Shetland # Sicilia ~ Sicilia ligger i Middelhavet.|Gotland ~ Gotland ligger i Østersjøen.|Kreta ~ Kreta ligger i Middelhavet. # Shetland er noen øyer rett vest for Bergen. De hører til Storbritannia.
45 # Hvilket land må du gjennom hvis du skal kjøre fra Spania til Tyskland? # Frankrike # Italia|Portugal|Sveits # Frankrike fyller hele plassen mellom Spania og resten av Europa. # Se etter landet som sperrer veien.
45 # Hvilket land har grense mot både Norge og Estland? # Russland # Sverige|Finland ~ Finland har hav mellom seg og Estland.|Latvia # Russland grenser til Norge lengst nord og til Estland lenger sør.
345 # Hvilket av disse landene ligger lengst sør? # Hellas # Romania|Østerrike|Kroatia # Hellas stikker ut i Middelhavet, helt sør på Balkan.
345 # Hvilket av disse landene ligger lengst nord? # Finland # Estland|Danmark|Irland # Finland går helt opp til 70 grader nord.
5 # Hvorfor er det vanskelig å si akkurat hvor mange land det er i Europa? # Noen land ligger både i Europa og Asia # Kartene er tegnet i ulike farger|Noen land har kyst og andre har ikke|Alle landene bytter navn hvert tiår # Russland og Tyrkia ligger i begge verdensdelene. Noen steder er det også uenighet om grensene. Derfor sier vi gjerne «rundt femti land».
5 # Mange av de minste landene i Europa ligger i fjellene. Hva kan være en grunn? # Fjellene gjorde det vanskelig å erobre dem # Folk i fjellene vil ikke ha flere naboer|Det finnes nesten ikke andre steder å bo|Fjell krymper litt for hvert eneste år # Andorra og Liechtenstein lå avsides og var vanskelige å ta. Da kunne de fortsette å styre seg selv.
45 # Hvilken setning stemmer om Sveits og Østerrike? # De ligger i Alpene og har ikke kyst # De ligger på hver sin side av Nordsjøen|De er de to sørligste landene i Europa|De ligger på Den iberiske halvøya # Begge er innlandsstater i Alpene, midt i Europa.
5 # En lastebil skal fra Ungarn til havet på kortest vei. Hvilket naboland bør den kjøre gjennom? # Kroatia # Slovakia ~ Slovakia har ikke kyst.|Østerrike ~ Østerrike har ikke kyst.|Serbia ~ Serbia har ikke kyst. # Av disse er det bare Kroatia som har kyst. # Hvilke av landene ligger ved havet?`);
const KYST = kurvene(["Har kyst", "Har ikke kyst"], `
${"NO SE FI DK IS GB IE FR ES PT IT GR PL DE NL BE UA RO BG HR EE LV LT AL ME SI BA MT".split(" ").map(k => `0 # {${k}} # ${{ SI: "Slovenia har en kort bit kyst mot Adriaterhavet.", BA: "Bosnia-Hercegovina har bare en liten bit kyst.", BE: "Belgia har en kort kyst mot Nordsjøen." }[k] || "{" + k + "} ligger ved havet."} # ${["SI", "BA"].includes(k) ? "5" : L2.includes(k) ? "12345" : "345"}`).join("\n")}
${"CH AT CZ HU SK RS BY MK MD LU AD LI SM".split(" ").map(k => `1 # {${k}} # {${k}} har bare land rundt seg. Det kalles en innlandsstat. # ${"CH AT CZ".includes(k) ? "12345" : "345"}`).join("\n")}`.replace(/\{([A-Z]{2})\}/g, (_, k) => LAND[k].navn), { sp: "Har landet kyst eller ikke?", hint: "Se for deg kartet. Når landet havet noe sted?", en: x => x, alle: k => `Velg alle landene som **${k.toLowerCase()}**.` });
const EU = {
  t: (n, r) => { const k = r.av(n > 4 ? [...L4, ...SMAA] : lett(n)); return { type: "kart", kart: "europa", sp: `Trykk på **${NAVN(k)}**.`, svar: k, ...utsnittFor(k), hint: n < 4 ? letI(k) : GAATE[k], losning: { t: GAATE[k], f: vis1(k) } }; },
  f: (n, r) => { const l = lett(n), k = r.av(l), f = r.trekk(naermest(k, l).slice(0, 6), 3); return { type: "valg", sp: "Hvilket land er farget?", fig: F.kart("europa", { farg: [k], d: -9, ...utsnittFor(k) }), svar: NAVN(k), feil: f.map(NAVN), hint: "Se på formen, og på hvilke hav og land som ligger rundt.", losning: { t: `${GAATE[k]}`, f: vis1(k) } }; },
  g: (n, r) => { const k = r.av(n > 4 ? [...L4, ...SMAA] : lett(n)); return { type: "kart", kart: "europa", sp: `Hvilket land er dette? Trykk på det.\n\n«${GAATE[k]}»`, svar: k, ...utsnittFor(k), hint: letI(k), losning: { t: `Det er **${NAVN(k)}**.`, f: vis1(k) } }; },
  n: (n, r) => { const k = r.av(lett(n).filter(x => NABOER(x).length > 1)), N = NABOER(k).filter(x => L4.includes(x)), s = r.av(N), f = r.trekk(naermest(k, L4).filter(x => !LAND[k].naboer.includes(x)).slice(0, 7), 3); return { type: "valg", sp: `Hvilket av disse landene har grense mot ${NAVN(k)}?`, svar: NAVN(s), feil: f.map(NAVN), hint: "Se for deg kartet, eller tenk på hvilken vei du måtte kjørt.", losning: { t: `${NAVN(k)} har grense mot ${k === "RU" ? "blant annet " : ""}${og(NABOER(k).map(NAVN))}.`, f: F.kart("europa", { farg: { [k]: "oransje", [s]: "gronn" }, navn: [k, s], rundt: [k, s], luft: .4 }) } }; },
  m: (n, r) => { const [t, l, , los, u] = r.av(GRUPPER.filter(x => x[2].includes(n))), s = l.split(" "); return { type: "kart", kart: "europa", sp: `Trykk på ${t}.`, svar: s, utsnitt: u, hint: `Ett av dem er ${NAVN(s[0])}.`, losning: { t: los, f: F.kart("europa", { farg: Object.fromEntries(s.map(k => [k, "gronn"])), utsnitt: u }) } }; },
  r: (n, r) => { const [, sp, l, hint] = r.av(REISER.filter(x => x[0].includes(n))), s = D(l), kode = s.map(x => LANDLISTE.find(y => y.navn === x).k); return { type: "rekke", sp, svar: s, hint: hint || "Følg reisen på kartet i hodet ditt, land for land.", losning: { t: `Rekkefølgen er ${og(s)}.`, f: F.kart("europa", { farg: Object.fromEntries(kode.map(k => [k, "gul"])), linje: [{ p: kode.map(k => [LAND[k].b, LAND[k].l]) }] }) } }; },
  q: spm(LANDSPM, "Se for deg kartet over Europa."), k: KYST.s, a: KYST.f
};
femte({
  id: "sf5-europa", kap: "Oppdag Europa", navn: "Landene i Europa", ikon: "🗺️", om: "Finn landene på kartet, og se hvem som er naboer.",
  forklar: () => [
    { t: "**Europa** er en verdensdel med rundt femti land. Noen er store, som Frankrike. Andre er så små at de nesten ikke synes på kartet, som Monaco.", f: F.kart("europa", { navn: true }) },
    { t: "Begynn med dem du kjenner. **Norden** er Norge, Sverige, Danmark, Finland og Island. Rett over Østersjøen ligger **de baltiske landene**: Estland, Latvia og Litauen. De står alfabetisk fra nord til sør!", f: F.kart("europa", { farg: { NO: "bla", SE: "bla", DK: "bla", FI: "bla", IS: "bla", EE: "oransje", LV: "oransje", LT: "oransje" } }) },
    { t: "**Se på formen.** Italia ligner en støvel som sparker til en ball. Spania og Portugal ligger på en firkantet halvøy. Norge og Sverige ligger side om side på en lang halvøy.", f: F.kart("europa", { farg: { IT: "rod", ES: "oransje", PT: "gul" }, navn: ["IT", "ES"], utsnitt: [35, -11, 48, 20] }) },
    { t: "**Bruk naboene.** Kan du plassere Tyskland, finner du mange andre: Danmark i nord, Polen i øst, Østerrike i sør og Frankrike i vest.", f: F.kart("europa", { farg: { DE: "lilla", DK: "gul", PL: "gul", AT: "gul", FR: "gul" }, navn: ["DE", "DK", "PL", "AT", "FR"], utsnitt: [43, -3, 58, 25] }) },
    { t: "Noen land har **ikke kyst**. De kalles innlandsstater. Sveits, Østerrike og Tsjekkia er tre av dem. Varer til og fra havet må fraktes gjennom et naboland.", f: F.kart("europa", { farg: { CH: "rod", AT: "rod", CZ: "rod" }, navn: ["CH", "AT", "CZ"], utsnitt: [42, 1, 55, 22] }) },
    { t: "**Vanlig feil:** Å blande land som høres like ut. Slovakia ligger ved Polen, Slovenia ligger ved Italia. Latvia er i midten av de tre baltiske landene, Litauen ligger sørligst.", f: F.kart("europa", { farg: { SK: "bla", SI: "gronn", LV: "oransje", LT: "rosa" }, navn: ["SK", "SI", "LV", "LT"], utsnitt: [43, 8, 59, 31] }) }
  ],
  oppgave: blanding(["ttff", "tfgnk", "ttgnkmrq", "tggnmrqa", "tggmrqk"], EU)
});

/* ---------- Hovedsteder og flagg ---------- */
const HL = n => lett(n).filter(k => HS(k) !== NAVN(k)), FL = n => HL(n).filter(k => KARTET.flagg[k]);
const BYFAKTA = Object.fromEntries(R(`
NO # Byen ligger innerst i en fjord.
SE # Byen er bygd på fjorten øyer, der innsjøen Mälaren møter Østersjøen.
DK # Byen ligger på øya Sjælland, og en lang bro går herfra til Sverige.
FI # Byen ligger ved Finskebukta, rett over vannet for Tallinn.
IS # Verdens nordligste hovedstad i et selvstendig land.
GB # Elva Themsen renner gjennom byen.
IE # Byen ligger ved elva Liffey og ble startet av vikinger.
FR # Elva Seinen renner gjennom byen, der Eiffeltårnet står.
DE # Byen var delt av en mur fra 1961 til 1989.
ES # Byen ligger høyt og midt i landet.
PT # Byen ligger der elva Tejo møter Atlanterhavet.
IT # Her står Colosseum, og Vatikanstaten ligger midt i byen.
PL # Elva Wisła renner gjennom byen.
GR # Byen har tempelet Parthenon på toppen av en klippe.
UA # Byen ligger ved elva Dnipro.
NL # Byen er kjent for kanaler og sykler.
BE # Mange av kontorene til EU ligger her.
CH # Byen er mindre enn både Zürich og Genève, som mange tror er hovedstaden.
AT # Donau renner gjennom byen, som er kjent for musikk av Mozart og Strauss.
CZ # Byen har en berømt steinbro med statuer, Karlsbroen.
HU # Byen ligger på begge sider av Donau, med åser på den ene siden og flatt land på den andre.
SK # Byen ligger ved Donau, helt inntil grensen mot Østerrike.
EE # Byen har en gammel bymur og ligger rett over vannet for Helsingfors.
LV # Byen ligger der elva Daugava når Østersjøen.
RU # Byen med festningen Kreml og Den røde plass.`));
const alleFlagg = k => F.flagg(k, { b: 130 });
const FLAGGTYPE = [   // [beskrivelse, land som passer, land som ikke passer, forklaring]
  ["har et nordisk kors", "NO SE DK FI IS", "FR DE PL CH GR GB UA", "Alle de nordiske landene har et kors som ligger litt til venstre. Det danske flagget er eldst, og de andre er laget etter det."],
  ["har tre stående striper", "FR IT IE BE RO", "DE NL HU PL NO ES BG", "Stående striper går ovenfra og ned. Frankrike, Italia, Irland, Belgia og Romania har tre."],
  ["har tre liggende striper", "DE NL HU BG EE LT AT", "FR IT IE BE PL UA DK", "Liggende striper går fra side til side. Polen og Ukraina har bare to."],
  ["bare har rødt og hvitt", "DK PL AT CH", "NO GB HU FR ES NL IT", "Danmark, Polen, Østerrike og Sveits har bare rødt og hvitt i flagget."]
];
const LIKE = [["IT", "IE"], ["NO", "IS"], ["RO", "BE"], ["SI", "SK"], ["NL", "FR"], ["HU", "BG"], ["HU", "IT"], ["EE", "LT"], ["AT", "LV"], ["PL", "AT"], ["RU", "SI"], ["RS", "SI"], ["DE", "BE"], ["DK", "CH"], ["SE", "UA"], ["GR", "FI"], ["HR", "RS"], ["NL", "HR"], ["LV", "PL"], ["RU", "NL"]];
const FLAGGSPM = lesQ(`
12 # Hvilke land har et kors som ligger litt til venstre i flagget? # De nordiske landene # Landene ved Middelhavet|Landene i Alpene|De baltiske landene # Det kalles et nordisk kors. Danmark hadde det først. # Tenk på det norske flagget.
345 # Hvorfor ligner flaggene til Norge, Sverige, Danmark, Finland og Island på hverandre? # De er laget etter det danske # De ble tegnet av den samme personen|Et flagg må ha kors for å være gyldig|De ble valgt i en felles konkurranse # Danmarks flagg er det eldste. Landene har en lang felles historie, og det viser de med korset.
45 # Flagget til Storbritannia er satt sammen av tre kors. Hva forteller det? # At flere land gikk sammen til ett # At landet har hatt tre konger på en gang|At det er tre ganger så stort som Irland|At flagget ble tegnet av tre malere # Korsene er for England, Skottland og Irland. Nord-Irland er fortsatt med i Storbritannia.
45 # EU-flagget har tolv gule stjerner. Hva betyr tallet tolv her? # Helhet og samarbeid # Det er tolv land i EU ~ Det er mange flere land i EU, og tallet på stjerner endres ikke.|Det er tolv språk i EU|EU har tolv presidenter # Stjernene står i ring som et tegn på at landene hører sammen. Tallet blir ikke endret når nye land blir med. # Tallet på stjerner har vært det samme hele tiden, selv om nye land er blitt med.
345 # Mange sier at Ukrainas flagg viser et landskap. Hvilket landskap passer med blått øverst og gult nederst? # Himmel over en kornåker # Hav med en båt på|Fjell med snø på toppen|Skog om høsten # Blå himmel over gult korn. Ukraina er et av de landene i verden som dyrker mest korn.
5 # Irlands flagg er grønt, hvitt og oransje. Grønt og oransje står for to grupper som lenge var i konflikt. Hva betyr det hvite i midten? # Fred mellom dem # Snøen om vinteren|At landet er en øy|Melk og kyr # Grønt står for katolikkene og oransje for protestantene. Det hvite mellom dem er et håp om fred.
2345 # Hvilken hovedstad er **ikke** i Norden? # Riga # Reykjavik|Helsingfors|København # Riga er hovedstaden i Latvia, som er et av de baltiske landene.
45 # Elva Donau renner gjennom fire hovedsteder. Hvilken by ligger **ikke** ved Donau? # Praha # Wien|Budapest|Beograd # Donau renner gjennom Wien, Bratislava, Budapest og Beograd. Praha ligger ved elva Vltava.
345 # Hvilken av disse er en stor by, men **ikke** en hovedstad? # Barcelona # Madrid|Lisboa|Aten ~ Aten er hovedstaden i Hellas. # Hovedstaden i Spania er Madrid. Barcelona er landets nest største by. # Hvilke to av byene ligger i samme land?
45 # Hva er det som gjør en by til hovedstaden i et land? # Landet har bestemt at den er det # Den er alltid den største byen i landet|Den ligger alltid midt i landet|Den er alltid den eldste byen i landet # Ofte er hovedstaden størst, men ikke alltid. Bern i Sveits er mindre enn Zürich.
345 # Hvorfor ligger så mange gamle hovedsteder ved en elv? # Elva ga vann, mat og en vei for båter # Det er alltid varmere ved en elv|Elver lager gull som folk kan selge|Det var forbudt å bygge andre steder # Folk trengte drikkevann, og det var lettere å frakte varer med båt enn på dårlige veier.`);
const HO = {
  h: (n, r) => { const k = r.av(HL(n)), f = r.trekk(naermest(k, HL(Math.max(n, 2))).slice(0, 9), 3); return { type: "valg", sp: `Hva heter hovedstaden i ${NAVN(k)}?`, svar: HS(k), feil: f.map(HS), hint: BYFAKTA[k] || `Byen ligger ${hvor(k)}.`, losning: { t: `Hovedstaden i ${NAVN(k)} er **${HS(k)}**. ${BYFAKTA[k] || ""}`, f: F.kart("europa", { farg: [k], punkt: [[HS(k), LAND[k].b, LAND[k].l]], ...utsnittFor(k) }) }, hvis: Object.fromEntries(f.map(x => [HS(x), `${HS(x)} er hovedstaden i ${NAVN(x)}.`])) }; },
  l: (n, r) => { const k = r.av(HL(n)), f = r.trekk(naermest(k, HL(Math.max(n, 2))).slice(0, 9), 3); return { type: "valg", sp: `Hvilket land er **${HS(k)}** hovedstad i?`, svar: NAVN(k), feil: f.map(NAVN), hint: BYFAKTA[k] || "Tenk på hvilken del av Europa byen ligger i.", losning: { t: `${HS(k)} er hovedstaden i **${NAVN(k)}**.`, f: F.kart("europa", { farg: [k], punkt: [[HS(k), LAND[k].b, LAND[k].l]], ...utsnittFor(k) }) }, hvis: Object.fromEntries(f.map(x => [NAVN(x), `Hovedstaden i ${NAVN(x)} er ${HS(x)}.`])) }; },
  p: (n, r) => { const l = r.trekk(HL(n), Math.min(6, n + 2)); return { type: "par", sp: "Hvilken hovedstad hører til hvilket land?", par: l.map(k => [NAVN(k), HS(k)]), hint: "Ta dem du er sikker på først.", losning: l.map(k => `${NAVN(k)}: **${HS(k)}**.`).join(" ") }; },
  b: (n, r) => { const l = []; for (const k of r.bland(HL(n))) { const q = kartPunkt("europa", LAND[k].b, LAND[k].l); if (l.length < 4 + (n > 3) && !l.some(x => Math.hypot(x[1][0] - q[0], x[1][1] - q[1]) < 46)) l.push([k, q]); } const s = l[0][0]; return { type: "kart", kart: "europa", sp: n > 3 ? `Hvor ligger hovedstaden i **${NAVN(s)}**, ${HS(s)}?` : `Trykk på **${HS(s)}**.`, punkt: r.bland(l.map(([k]) => [HS(k), LAND[k].b, LAND[k].l])), svar: HS(s), hint: n > 3 ? BYFAKTA[s] || letI(s) : `Byen ligger i ${NAVN(s)}.`, losning: { t: `${HS(s)} ligger i ${NAVN(s)}. ${BYFAKTA[s] || ""}`, f: F.kart("europa", { farg: [s], punkt: l.map(([k]) => [HS(k), LAND[k].b, LAND[k].l]) }) } }; },
  f: (n, r) => { const k = r.av(FL(n)), f = r.trekk(naermest(k, FL(Math.max(n, 2))).filter(x => !["NL", "LU"].includes(x) || !["NL", "LU"].includes(k)).slice(0, 10), 3); return { type: "valg", sp: "Hvilket land har dette flagget?", fig: F.flagg(k, { b: 200 }), svar: NAVN(k), feil: f.map(NAVN), hint: `Landet ligger ${hvor(k)}.`, losning: { t: `Flagget er fra ${NAVN(k)}. ${FLAGGTYPE.filter(x => x[1].includes(k)).map(x => x[3])[0] || ""}`, f: vis1(k) } }; },
  g: (n, r) => { const par = r.av(LIKE), k = n > 3 ? r.av(par) : r.av(FL(n)), a = n > 3 ? par.filter(x => x !== k) : [], f = [...a, ...r.trekk(FL(Math.max(n, 2)).filter(x => x !== k && !a.includes(x) && !["LU", "NL"].includes(x)), 3 - a.length)]; return { type: "valg", sp: `Hvilket flagg hører til **${NAVN(k)}**?`, svar: { f: alleFlagg(k) }, feil: f.map(x => ({ f: alleFlagg(x) })), hint: "Tenk på fargene, og på om stripene står eller ligger.", losning: { t: `Dette er flagget til ${NAVN(k)}.`, f: F.flagg(k, { b: 200 }) } }; },
  k: (n, r) => { const k = r.av(FL(n - 1)), f = r.trekk(naermest(k, HL(3)).slice(0, 9), 3); return { type: "valg", sp: "Hva heter hovedstaden i landet som har dette flagget?", fig: F.flagg(k, { b: 200 }), svar: HS(k), feil: f.map(HS), hint: "Finn først ut hvilket land flagget hører til.", losning: { t: `Flagget er fra **${NAVN(k)}**, og hovedstaden der er **${HS(k)}**.`, f: F.kart("europa", { farg: [k], punkt: [[HS(k), LAND[k].b, LAND[k].l]] }) }, hvis: Object.fromEntries(f.map(x => [HS(x), `${HS(x)} er hovedstaden i ${NAVN(x)}, og det flagget ser annerledes ut.`])) }; },
  a: (n, r) => { const [t, ja, nei, los] = r.av(FLAGGTYPE), a = r.trekk(ja.split(" "), r.hel(2, 3)), b = r.trekk(nei.split(" "), 3); return { type: "flervalg", sp: `Velg alle flaggene som **${t}**.`, riktige: a.map(k => ({ f: alleFlagg(k) })), feil: b.map(k => ({ f: alleFlagg(k) })), hint: "Se på ett flagg om gangen.", losning: `${los} Her var det ${og(a.map(NAVN))}.` }; },
  q: spm(FLAGGSPM, "Hva vet du om landet fra før?")
};
femte({
  id: "sf5-hovedsteder", kap: "Oppdag Europa", navn: "Hovedsteder og flagg", ikon: "🏛️", om: "Hvilken by hører til hvilket land og hvilket flagg?",
  forklar: () => [
    { t: "**Hovedstaden** er byen der landet styres fra. Som regel ligger parlamentet og regjeringen der. I Norge er det Oslo.", f: F.kart("europa", { farg: { NO: "bla" }, punkt: [["Oslo", 59.91, 10.75]] }) },
    { t: "Lær dem i små grupper. De nordiske er **Oslo, Stockholm, København, Helsingfors** og **Reykjavik**.", f: F.kart("europa", { punkt: ["NO", "SE", "DK", "FI", "IS"].map(k => [HS(k), LAND[k].b, LAND[k].l, "rod", k === "NO" ? "v" : "h"]), utsnitt: [54, -22, 68, 36] }) },
    { t: "Så tar du noen av de største landene: Storbritannia, Frankrike, Tyskland, Spania og Italia.", f: F.kart("europa", { punkt: ["GB", "FR", "DE", "ES", "IT"].map(k => [HS(k), LAND[k].b, LAND[k].l]), utsnitt: [36, -11, 57, 22] }) },
    { t: "**Flagg** har mønstre. De nordiske flaggene har et kors som ligger litt til venstre. Det danske er eldst.", f: `<div class="fflaggrad" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${["DK", "NO", "SE", "FI", "IS"].map(k => `<span style="width:88px">${F.flagg(k, { b: 88 })}</span>`).join("")}</div>` },
    { t: "Andre flagg har tre striper. Sjekk først om de **står** eller **ligger**, så fargene. Italia har grønt, hvitt og rødt som står. Ungarn har de samme fargene som ligger.", f: `<div style="display:flex;gap:18px;justify-content:center">${["IT", "HU"].map(k => `<span style="width:130px;text-align:center">${F.flagg(k)}<b>${NAVN(k)}</b></span>`).join("")}</div>` },
    { t: "**Vanlig feil:** Å tro at den største eller mest kjente byen alltid er hovedstad. I Sveits er det ikke Zürich, men Bern. I Tyrkia er det ikke Istanbul, men Ankara.", f: F.kart("europa", { farg: { CH: "oransje" }, punkt: [["Bern", 46.95, 7.45], ["Zürich", 47.38, 8.54, "graa"]], utsnitt: [44.5, 3, 49.5, 14] }) }
  ],
  oppgave: blanding(["hlbfga", "hlpbfga", "hlpbfgkaq", "hpbfgkkaq", "hpbgkkq"], HO),
  rask: (r, n) => { const k = r.av(HL(n).filter(x => HS(x).length < 14 && NAVN(x).length < 14)), f = r.trekk(naermest(k, HL(Math.max(2, n))).filter(x => HS(x).length < 14).slice(0, 9), 3); return { q: `Hovedstad: ${NAVN(k)}`, svar: HS(k), feil: f.map(HS) }; }
});

/* ---------- Gradnett og målestokk ---------- */
const spenn = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
const nett = (B, L, [b0, b1], [l0, l1], farge = "graa") => [...B.map(b => ({ p: spenn(l0, l1, 24).map(l => [b, l]), farge, pil: false })), ...L.map(l => ({ p: spenn(b0, b1, 14).map(b => [b, l]), farge, pil: false }))];
const NS = b => b === 0 ? "0°" : `${Math.abs(b)}° ${b > 0 ? "nord" : "sør"}`, OV = l => l === 0 ? "0°" : `${Math.abs(l)}° ${l > 0 ? "øst" : "vest"}`, KO = (b, l) => `${NS(b)}, ${OV(l)}`;
// Et lite sjøkart med rutenett. Bokstavene er steder man kan peke ut
const sjokart = (pkt, { b0 = 60, l0 = 4, s = 1, ns = 1, ov = 1, spor = [], d = -9 } = {}) => {
  const X = i => 58 + i * 56, Y = i => 262 - i * 46, kort = (v, p, m) => v === 0 ? "0°" : `${Math.abs(v)}° ${v > 0 ? p : m}`; let g = "";
  for (let i = 0; i < 6; i++) g += `<line x1="${X(0)}" x2="${X(5)}" y1="${Y(i)}" y2="${Y(i)}" stroke="var(--kart-strek)" stroke-opacity=".5"/>` + F.tx(X(0) - 7, Y(i) + 5, kort(b0 + i * s * ns, "N", "S"), { s: 14, a: "end" });
  for (let i = 0; i < 6; i++) g += `<line y1="${Y(0)}" y2="${Y(5)}" x1="${X(i)}" x2="${X(i)}" stroke="var(--kart-strek)" stroke-opacity=".5"/>` + F.tx(X(i), Y(0) + 21, kort(l0 + i * s * ov, "Ø", "V"), { s: 14 });
  const vei = spor.length ? `<path d="M${spor.map(([x, y]) => X(x) + " " + Y(y)).join("L")}" fill="none" stroke="${FARGE.rod}" stroke-width="3" stroke-dasharray="7 6"/>` : "";
  return F.svg(372, 292, `<rect class="k-hav" x="${X(0)}" y="${Y(5)}" width="${X(5) - X(0)}" height="${Y(0) - Y(5)}"/><path d="M92 70Q130 44 178 62T262 84Q318 96 306 140T270 214Q230 244 182 226T112 206Q76 176 92 138T92 70Z" fill="var(--kart-land)" stroke="var(--kart-strek)" stroke-width="1.5"/>${g}${vei}` + pkt.map(([n, x, y], i) => { const t = `<circle cx="${X(x)}" cy="${Y(y)}" r="13" fill="${FARGE[["rod", "bla", "gronn", "lilla", "oransje"][i % 5]]}" stroke="var(--kort)" stroke-width="2"/><text x="${X(x)}" y="${Y(y) + 5}" font-size="15" font-weight="800" text-anchor="middle" fill="#fff">${n}</text>`; return d < 0 ? t : A.inn(t, d + i * .4); }).join(""), { maks: 430 });
};
const BYER = R(`Oslo#60#11|Tromsø#70#19|Reykjavik#64#-22|London#52#0|Kairo#30#31|New York#41#-74|Sydney#-34#151|Rio de Janeiro#-23#-43|Cape Town#-34#18|Tokyo#36#140|Nairobi#-1#37|Beijing#40#116|Buenos Aires#-35#-58|Singapore#1#104|Mumbai#19#73|Mexico by#19#-99|Moskva#56#38|Lima#-12#-77|Wellington#-41#175|Anchorage#61#-150|Honolulu#21#-158|Jakarta#-6#107|Dakar#15#-17|Accra#6#0`.replace(/\|/g, "\n")).map(([n, b, l]) => [n, +b, +l]);
const MAAL5 = [[10000, 100, "m"], [20000, 200, "m"], [25000, 250, "m"], [50000, 500, "m"], [100000, 1, "km"], [200000, 2, "km"], [500000, 5, "km"], [1000000, 10, "km"], [5000000, 50, "km"]];   // målestokk, og hva 1 cm er i virkeligheten
const mst = m => `1 : ${tall(m)}`;
const maalstav = (cm, tekst) => { const b = Math.max(60 + cm * 30, tekst.length * 9 + 16), v = (b - cm * 30) / 2; return F.svg(b, 62, `<rect x="${v}" y="16" width="${cm * 30}" height="14" fill="none" stroke="${FARGE.ink}" stroke-width="2"/>` + Array.from({ length: cm }, (_, i) => i % 2 ? "" : `<rect x="${v + i * 30}" y="16" width="30" height="14" fill="${FARGE.ink}"/>`).join("") + F.tx(b / 2, 52, tekst, { s: 16 }), { maks: b * 1.15 }); };
const HT = k => [k, HAV[k].b, Math.min(HAV[k].l, 44.4)];   // navnet på havet, så det får plass på kartet
const STED2 = [["hytta", "vannet"], ["skolen", "skogen"], ["fyret", "havna"], ["leiren", "toppen"], ["gården", "brua"], ["kirka", "stasjonen"], ["byen", "flyplassen"], ["stranda", "campingplassen"], ["parkeringen", "utsikten"], ["idrettsbanen", "biblioteket"]];
const GRADORD = begreper(`
ekvator # linjen midt rundt jorda, på 0 grader bredde
breddegrad # forteller hvor langt nord eller sør et sted ligger
lengdegrad # forteller hvor langt øst eller vest et sted ligger
nullmeridianen # linjen på 0 grader lengde, som går gjennom Greenwich i London
nordpolen # stedet på 90 grader nord
sørpolen # stedet på 90 grader sør
polarsirkelen # nord for denne linjen er det midnattssol midt på sommeren # 2345
målestokk # forteller hvor mye mindre kartet er enn virkeligheten
koordinater # to tall som sammen peker ut ett sted
GPS # bruker satellitter til å finne ut hvor du er
den nordlige halvkulen # halve jorda, fra ekvator og nordover # 2345
kompassrose # figur på kartet som viser himmelretningene # 2345`);
const GRADSPM = lesQ(`
12 # Hvilken linje går rundt jorda midt mellom Nordpolen og Sørpolen? # Ekvator # Nullmeridianen ~ Nullmeridianen går fra pol til pol.|Polarsirkelen|Grensen mellom øst og vest # Ekvator ligger på 0 grader bredde og deler jorda i en nordlig og en sørlig halvkule. #  # 🌍
12 # Hvilken vei går breddegradene på kartet? # Bortover, som trinnene på en stige # Oppover, fra pol til pol ~ Det er lengdegradene som går slik.|På skrå, fra hjørne til hjørne|I ring rundt hver hovedstad # **Bredde** går bortover på kartet. Tenk på en stige: Jo høyere trinn, jo lenger nord. # Tenk på hva linjene forteller: nord eller sør.
1 # Hva forteller en lengdegrad? # Hvor langt øst eller vest et sted ligger # Hvor høyt over havet et sted ligger|Hvor langt nord eller sør et sted ligger ~ Det er breddegraden som forteller det.|Hvor varmt det er på et sted om vinteren # Lengdegradene teller øst og vest fra London.
1 # Hvor mange grader nord ligger Nordpolen? # 90 # 0 ~ 0 grader er ekvator.|45|180 ~ Lengdegradene går til 180, breddegradene bare til 90. # Breddegradene går fra 0 ved ekvator til 90 ved polene. Lenger nord kan man ikke komme.
12 # Hva sier vi først når vi oppgir koordinater? # Breddegraden # Lengdegraden|Høyden over havet|Navnet på landet # Vi sier bredde først, så lengde: 60 grader nord, 11 grader øst.
23 # Hva betyr målestokk 1 : 50 000? # 1 cm på kartet er 50 000 cm i virkeligheten # Kartet viser 50 000 ulike steder|Kartet er tegnet for 50 000 år siden|50 000 cm på kartet er 1 cm i virkeligheten ~ Da ville kartet vært mye større enn landskapet. # 50 000 cm er det samme som 500 meter. En centimeter på kartet er altså 500 meter ute.
3 # Hvilke to av disse stedene er like langt nord: Oslo (60° N, 11° Ø), Bergen (60° N, 5° Ø), Tromsø (70° N, 19° Ø)? # Oslo og Bergen # Oslo og Tromsø|Bergen og Tromsø|Ingen av dem # Oslo og Bergen har samme breddegrad, rundt 60° nord. # Se på tallet foran N.
345 # Du trenger et kart til en fottur i skogen. Hvilken målestokk er best? # 1 : 50 000 # 1 : 5 000 000 ~ Det kartet viser nesten hele Norge på ett ark.|1 : 1 000 000 ~ Da er en hel dagstur bare et par centimeter.|1 : 20 000 000 ~ Det er et verdenskart. # Turkart må ha med stier, bekker og små topper. Da må ikke kartet være forminsket for mye. # Hvilket kart har med flest detaljer?
345 # Et verdenskart og et bykart er like store på papiret. Hva er forskjellen? # Bykartet viser et mindre område med flere detaljer # Verdenskartet viser et mindre område med flere detaljer|Bykartet er alltid tegnet på en eldre måte|Bare verdenskartet har en målestokk nederst # Et bykart har kanskje målestokk 1 : 10 000. Et verdenskart kan ha 1 : 50 000 000 og må hoppe over nesten alt.
45 # Hvorfor er det nok med to tall for å peke ut ett sted på hele jorda? # Bare ett sted ligger der de to linjene krysser # Alle land har fått hvert sitt tall fra FN|Hvert sted har en egen satellitt over seg|Kartet er delt i like mange ruter som land # En breddegrad er en hel linje med steder. Lengdegraden krysser den i ett punkt.
45 # Et skip melder at det er på 0° bredde og 0° lengde. Hvor er det? # I havet vest for Afrika # Midt i London ~ London ligger på 0 grader lengde, men langt nord for ekvator.|På Nordpolen|Rett ved Island # Der ekvator og nullmeridianen krysser, er det bare hav, i Guineabukta utenfor Afrika. # Finn stedet der ekvator og linjen gjennom London krysser.
45 # Tromsø ligger på 70° nord. Hvilket sted på jorda ligger like langt fra ekvator, men på den andre siden? # Et sted på 70° sør # Et sted på 20° nord|Et sted på 70° øst|Et sted på 0° bredde # Avstanden fra ekvator er like mange grader, men mot sør. På 70° sør ligger Antarktis.
5 # Hvorfor er det kaldere på 70° nord enn ved ekvator? # Sollyset kommer på skrå og blir spredt utover # Det ligger mye nærmere månen om natta|Det er alltid høyere fjell langt mot nord|Vinden blåser bare på den nordlige halvkulen # Ved ekvator står sola nesten rett over. Langt mot nord kommer strålene på skrå, og den samme varmen må dekke mer land.
5 # Før GPS fant sjøfolk ut hvor langt nord de var, ved å måle hvor høyt Nordstjernen sto. Hvor står den når du er på Nordpolen? # Rett over hodet ditt # Nede ved horisonten ~ Slik er det ved ekvator.|Midt på himmelen i sør|Bak månen # Nordstjernen står nesten rett over Nordpolen. Høyden på himmelen er omtrent lik breddegraden din.
45 # Kari sier: «Punktet er på 8° øst, 61° nord.» Hvorfor bør hun bytte rekkefølge? # Vi er blitt enige om å si bredden først # Øst er en finere retning enn nord|Tallet 61 er større enn tallet 8|Lengdegrader skal ikke sies høyt # Når alle gjør det likt, blir det ikke misforståelser. For et redningshelikopter kan det være viktig.`);
const GR = {
  // Les av et sjøkart
  a: (n, r) => { const o = n < 3 ? { b0: r.hel(56, 66), l0: r.hel(1, 9) } : n < 5 ? { b0: 5 * r.hel(4, 9), l0: 5 * r.hel(0, 4), s: 5 } : { b0: -r.av([10, 20, 15]), l0: -r.av([10, 20, 15]), s: 5 }, s = o.s || 1, pk = []; while (pk.length < 4) { const x = r.hel(0, 5), y = r.hel(0, 5); if (!pk.some(p => Math.abs(p[1] - x) + Math.abs(p[2] - y) < 2)) pk.push(["ABCD"[pk.length], x, y]); } const [nv, x, y] = r.av(pk), B = o.b0 + y * s, L = o.l0 + x * s;
    if (r.sjanse(.5)) return { type: "valg", sp: `Hvilket punkt ligger på **${KO(B, L)}**?`, fig: sjokart(pk, o), valg: ["A", "B", "C", "D"], svar: nv, hint: "Finn først breddegraden på siden. Følg linjen bortover til riktig lengdegrad.", losning: `Gå først til ${NS(B)} på siden. Følg linjen til ${OV(L)}. Der ligger punkt ${nv}.` };
    const f = r.bland([[B, L + s], [B + s, L], [B - s, L], [B, L - s], [B + s, L - s]]).slice(0, 3).map(([b, l]) => KO(b, l)); return { type: "valg", sp: `Hvilke koordinater har punkt ${nv}?`, fig: sjokart(pk, o), svar: KO(B, L), feil: f, hint: "Les av på siden først (nord eller sør), så under (øst eller vest).", losning: `Fra punkt ${nv} rett til siden står det ${NS(B)}. Rett ned står det ${OV(L)}. Altså ${KO(B, L)}.` }; },
  // Sett punktet selv
  p: (n, r) => { const m = n < 4 ? 0 : 5, x = m ? r.ikke0(-m, m) : r.hel(1, 7), y = m ? r.ikke0(-m, m) : r.hel(1, 7), hva = r.av(["skipet", "fyret", "skatten", "hvalen", "øya", "bøyen", "ubåten"]); return { type: "plott", sp: `Radioen melder at ${hva} er på **${KO(y, x)}**. Sett punktet på kartet.`, x: [-m, m || 8], y: [-m, m || 8], svar: [[x, y]], graf: { xnavn: "øst", ynavn: "nord" }, hint: m ? "Sør er under null, og vest er til venstre for null." : "Nord er oppover, og øst er bortover til høyre.", losning: `Nord og sør går opp og ned: ${NS(y)}. Øst og vest går bortover: ${OV(x)}. Punktet er der de møtes.` }; },
  // Ekte kart over Europa
  e: (n, r) => { const alle = [40, 50, 60, 70].flatMap(b => [-10, 0, 10, 20, 30].map(l => [b, l])).filter(([b, l]) => b < 70 || l === 10), pk = r.trekk(alle, 5), [B, L] = pk[0]; return { type: "kart", kart: "europa", sp: `Trykk på punktet som ligger på **${KO(B, L)}**.`, punkt: r.bland(pk).map(([b, l]) => [KO(b, l), b, l]), svar: KO(B, L), linje: nett([40, 50, 60, 70], [-10, 0, 10, 20, 30], [37, 71], [-19, 40]), tekst: [...[40, 50, 60, 70].map(b => [`${b}° N`, b, b === 70 ? -19 : -19, "ink", 13]), ...[[-10, "10° V"], [0, "0°"], [10, "10° Ø"], [20, "20° Ø"], [30, "30° Ø"]].map(([l, t]) => [t, 35.6, l, "ink", 13])], hint: "Følg den buede linjen for breddegraden først.", losning: `Finn linjen for ${NS(B)}, og følg den til den krysser linjen for ${OV(L)}.` }; },
  // Byer i en tabell
  t: (n, r) => { const l = r.trekk(BYER, 4), tab = F.tabell([["By", "Bredde", "Lengde"], ...l.map(([a, b, c]) => [a, NS(b), OV(c)])]), sp = r.av(n < 4 ? ["nord", "sør", "ekv"] : ["nord", "sør", "ekv", "øst", "vest", "halv"]);
    if (sp === "halv") { const s = l.filter(x => x[1] < 0); if (s.length && s.length < 4) return { type: "flervalg", sp: "Hvilke av byene ligger på den **sørlige** halvkulen?", fig: tab, riktige: s.map(x => x[0]), feil: l.filter(x => !s.includes(x)).map(x => x[0]), hint: "Se i kolonnen for bredde. Står det nord eller sør?", losning: `${og(s.map(x => `${x[0]} (${NS(x[1])})`))} ligger sør for ekvator.` }; }
    const v = { nord: x => x[1], sør: x => -x[1], ekv: x => -Math.abs(x[1]), øst: x => x[2], vest: x => -x[2], halv: x => x[1] }[sp], o = l.slice().sort((a, b) => v(b) - v(a)); if (v(o[0]) === v(o[1])) return GR.t(n, r);
    const tk = { nord: "lengst nord", sør: "lengst sør", ekv: "nærmest ekvator", øst: "lengst øst", vest: "lengst vest", halv: "lengst nord" }[sp]; return { type: "valg", sp: `Hvilken av byene ligger **${tk}**?`, fig: tab, svar: o[0][0], feil: o.slice(1).map(x => x[0]), hint: /øst|vest/.test(sp) ? "Se i kolonnen for lengde. Tell ut fra 0 grader." : "Se i kolonnen for bredde. Sør for ekvator er lenger sør enn alt som er nord.", losning: { ekv: `Ekvator er 0 grader. Det minste tallet for bredde er ${o[0][0]} med ${NS(o[0][1])}.` }[sp] || `Riktig rekkefølge er ${og(o.map(x => `${x[0]} (${/øst|vest/.test(sp) ? OV(x[2]) : NS(x[1])})`))}.` }; },
  // Regn med målestokk
  m: (n, r) => { const [m, en, enh] = r.av(n < 3 ? MAAL5.filter(x => [10000, 100000, 1000000].includes(x[0])) : n < 4 ? MAAL5.slice(0, 7) : MAAL5), [a, b] = r.av(STED2), cm = n < 3 ? r.hel(2, 9) : r.hel(3, 12);
    if (n > 3 && r.sjanse(.4)) return { type: "tall", sp: `På et kart er 1 cm det samme som ${tall(en)} ${enh}. Fra ${a} til ${b} er det **${tall(cm * en)} ${enh}**.\n\nHvor mange centimeter er det på kartet?`, svar: cm, enhet: "cm", hint: `Hvor mange ganger går ${tall(en)} opp i ${tall(cm * en)}?`, losning: `Del avstanden på det 1 cm er verdt: ${tall(cm * en)} : ${tall(en)} = ${cm}. Det er ${cm} cm på kartet.` };
    if (n > 4 && r.sjanse(.5)) return { type: "tall", sp: `Kartet har målestokk **${mst(m)}**. En løype går først ${cm} cm, så ${cm - 2} cm på kartet.\n\nHvor lang er hele løypa i virkeligheten?`, svar: (2 * cm - 2) * en, enhet: enh, hint: "Legg sammen centimeterne først. Regn så ut hva 1 cm er.", losning: `Sammen er det ${2 * cm - 2} cm. 1 cm på kartet er ${tall(m)} cm i virkeligheten, altså ${tall(en)} ${enh}. Løypa er ${2 * cm - 2} · ${tall(en)} = ${tall((2 * cm - 2) * en)} ${enh}.` };
    return { type: "tall", sp: `Kartet har målestokk **${mst(m)}**.${n < 4 ? ` Det betyr at 1 cm på kartet er ${tall(en)} ${enh} ute.` : ""}\n\nFra ${a} til ${b} er det ${cm} cm på kartet. Hvor langt er det i virkeligheten?`, fig: n < 4 ? maalstav(Math.min(cm, 10), `1 cm = ${tall(en)} ${enh}`) : undefined, svar: cm * en, enhet: enh, hint: n < 4 ? `Hvor mye blir ${cm} ganger ${tall(en)}?` : `${tall(m)} cm er ${tall(m / 100)} meter. Hvor mange ${enh} er det?`, losning: `1 cm på kartet er ${tall(en)} ${enh} i virkeligheten. Da er ${cm} cm det samme som ${cm} · ${tall(en)} = ${tall(cm * en)} ${enh}.` }; },
  q: spm(GRADSPM, "Bredde går bortover og teller nord og sør. Lengde går fra pol til pol og teller øst og vest."), b: GRADORD.p, o: GRADORD.o, h: GRADORD.h
};
femte({
  id: "sf5-gradnett", kap: "Oppdag Europa", navn: "Gradnett og målestokk", ikon: "🧭", om: "Finn et sted med to tall, og regn ut hvor langt det er.",
  forklar: () => [
    { t: "Hvordan forklarer du nøyaktig hvor et skip er, midt på havet? Vi har lagt et nett av linjer rundt hele jorda. Det heter **gradnettet**.", f: F.kart("verden", { linje: nett([-60, -30, 0, 30, 60], [-120, -60, 0, 60, 120], [-80, 80], [-179, 179]) }) },
    { t: "**Breddegradene** går bortover, som trinnene på en stige. De forteller hvor langt **nord** eller **sør** du er. Ekvator er 0 grader, og polene er 90.", f: F.kart("verden", { linje: [...nett([-60, -30, 30, 60], [], [-80, 80], [-179, 179], "bla"), ...nett([0], [], [0, 0], [-179, 179], "rod")], tekst: [["Ekvator", 5, -25, "rod", 15], ["60° N", 64, -40, "bla", 14], ["30° S", -40, -10, "bla", 14]] }) },
    { t: "**Lengdegradene** går fra pol til pol. De forteller hvor langt **øst** eller **vest** du er. Tellingen starter i London. Den linjen heter nullmeridianen.", f: F.kart("verden", { linje: [...nett([], [-120, -60, 60, 120], [-80, 80], [0, 0], "gronn"), ...nett([], [0], [-80, 80], [0, 0], "rod")], tekst: [["0°", -50, 9, "rod", 15], ["60° V", -50, -72, "gronn", 14], ["60° Ø", -50, 74, "gronn", 14]] }) },
    { t: "Vi sier alltid **bredden først**. Punkt A ligger på 62° nord, 6° øst. Finn 62 på siden, og følg linjen bort til 6.", f: sjokart([["A", 2, 2]], { spor: [[0, 2], [2, 2]], d: .4 }) },
    { t: "**Målestokken** forteller hvor mye kartet er krympet. 1 : 50 000 betyr at 1 cm på kartet er 50 000 cm ute. Det er 500 meter. Da er 4 cm det samme som 2000 meter, eller 2 km.", f: maalstav(4, "4 cm på kartet = 2 km ute") },
    { t: "**Vanlig feil:** Å bytte om bredde og lengde. Husk stigen: Du klatrer opp trinnene (nord), og så går du bortover (øst). Og jo **mindre** tall etter kolon, jo flere detaljer er det på kartet." }
  ],
  oppgave: blanding(["aapqqbm", "aaepqbomm", "aeptmmqbo", "aeptmmqh", "aeptmmqh"], GR),
  rask: raskAv(`Linjen på 0° bredde # Ekvator
90° nord # Nordpolen
90° sør # Sørpolen
Teller nord og sør # Breddegrad
Teller øst og vest # Lengdegrad
Går gjennom London # Nullmeridianen
Deler jorda i nord og sør # Ekvator
0° lengde # Nullmeridianen
Hvor mye kartet er krympet # Målestokk
Viser retningene på kartet # Kompassrose
Bruker satellitter # GPS
Midnattssol nord for denne # Polarsirkelen`)
});

/* ---------- Naturen i Europa ---------- */
const HAV = Object.fromEntries(R(`
Nordsjøen # 56.3 # 3.2 # Den ligger mellom Norge, Danmark og Storbritannia. Her henter vi opp olje og gass.
Østersjøen # 56 # 18.6 # Den ligger mellom Sverige, Finland, de baltiske landene og Polen. Vannet er mindre salt enn i andre hav.
Middelhavet # 36.1 # 18.6 # Den ligger mellom Europa og Afrika.
Svartehavet # 43.2 # 34 # Den ligger mellom Ukraina i nord og Tyrkia i sør.
Norskehavet # 66.5 # 3 # Den ligger mellom Norge og Island.
Barentshavet # 72.3 # 36 # Den ligger nord for Finnmark og Russland, og er rik på fisk.
Atlanterhavet # 46 # -14 # Det er det store havet mellom Europa og Amerika.
Adriaterhavet # 42.7 # 16.2 # Det ligger mellom Italia og Kroatia.
Det kaspiske hav # 42 # 50.6 # Det er verdens største innsjø, langt øst. Volga renner ut her.`).map(([n, b, l, t]) => [n, { b: +b, l: +l, t: t.replace(/^Den ligger/, "Havet ligger") }]));
const ELV = Object.fromEntries(R(`
Donau # Svartehavet # 47.6 # 18.5 # Den renner gjennom eller langs ti land, fra Tyskland til Svartehavet.
Rhinen # Nordsjøen # 49 # 8.4 # Den kommer fra Alpene og renner gjennom Tyskland og Nederland. Her går det mange lastebåter.
Volga # Det kaspiske hav # 56 # 46 # Den er Europas lengste elv og renner bare i Russland.
Themsen # Nordsjøen # 51.7 # -1 # Den renner gjennom London.
Seinen # Atlanterhavet # 48.4 # 3 # Den renner gjennom Paris og ut i Den engelske kanal, som er en del av Atlanterhavet.
Elben # Nordsjøen # 51.8 # 12.5 # Den renner fra Tsjekkia gjennom Tyskland, forbi Hamburg.
Dnipro # Svartehavet # 48.6 # 34.5 # Den renner gjennom Kyiv og videre sørover i Ukraina.`).map(([n, h, b, l, t]) => [n, { h, b: +b, l: +l, t }]));
const FJELL = Object.fromEntries(R(`
Alpene # 46.6 # 9.8 # Alpene ligger midt i Europa, i blant annet Sveits, Østerrike, Italia og Frankrike. Det høyeste fjellet heter Mont Blanc.
Pyreneene # 42.6 # 0.8 # Pyreneene er grensen mellom Frankrike og Spania.
Karpatene # 47.4 # 25 # Karpatene ligger som en bue fra Slovakia til Romania.
Ural # 60 # 59.3 # Ural regnes som grensen mellom Europa og Asia.
Kaukasus # 42.8 # 44 # Kaukasus ligger mellom Svartehavet og Det kaspiske hav.
Skandinavia # 62 # 9.5 # Den skandinaviske fjellkjeden følger grensen mellom Norge og Sverige nordover.`).map(([n, b, l, t]) => [n, { b: +b, l: +l, t }]));
const NATORD = begreper(`
fjellkjede # mange fjell på rekke
halvøy # land med hav på nesten alle kanter
delta # flatt land av sand og slam der elva møter havet # 2345
slette # stort og flatt område
innsjø # vann med land rundt hele
vulkan # fjell der det kan komme ut lava
dike # voll som holder vannet ute
klima # været slik det pleier å være gjennom mange år
kilde # stedet der elva begynner # 345
munning # stedet der elva renner ut
sund # smalt hav mellom to landområder
isbre # is som blir liggende hele året og sakte flyter nedover`);
// Middeltemperatur i januar og juli, normalene for 1991–2020, avrundet til hele grader
const KLIMABY = [["Aten", 10, 29, "m"], ["Napoli", 9, 26, "m"], ["Roma", 8, 25, "m"], ["Palermo", 12, 27, "m"], ["Bergen", 3, 16, "k"], ["Stavanger", 2, 16, "k"], ["Dublin", 5, 15, "k"], ["Reykjavik", 1, 12, "k"], ["Moskva", -6, 20, "i"], ["Kyiv", -3, 21, "i"], ["Warszawa", -1, 20, "i"], ["Minsk", -4, 19, "i"]];
const KLIMATYPE = { m: ["ved Middelhavet", "Ved Middelhavet er somrene varme og tørre, og vintrene milde."], k: ["ved kysten i nordvest", "Ved kysten varmer havet om vinteren og kjøler om sommeren. Da blir det liten forskjell."], i: ["langt inne i landet i øst", "Langt fra havet blir det kaldt om vinteren og varmt om sommeren. Da blir det stor forskjell."] };
const NATLIV = kurvene(["Ved Middelhavet", "Langs kysten i nordvest", "I Alpene"], `
0 # Oliventrær på tørre åser # Oliventreet tåler tørke, men ikke streng frost.
0 # Appelsiner som modnes om vinteren # Vintrene er så milde at sitrusfrukt kan vokse ute.
0 # Lange, varme og tørre somre # Det er typisk for middelhavsklima.
0 # Mange butikker holder stengt midt på dagen, når det er varmest # Heten midt på dagen gjør at mange heller jobber tidlig og sent.
0 # Hvite husvegger som kaster varmen tilbake # Hvitt holder huset kjølig i sterk sol. # 2345
0 # Skogbranner er en fare om sommeren # Tørr skog og sterk varme gjør at det lett brenner. # 2345
1 # Mye regn hele året # Vinden tar med seg fuktig luft fra havet.
1 # Milde vintre selv om det er langt nord # Varmt havvann fra Golfstrømmen gjør vinteren mildere.
1 # Mange lever av torsk, sild og oppdrett av laks # Kysten har fjorder, øyer og kaldt vann med mye fisk.
1 # Regnvåte, grønne beiter ut mot havet # Regnet gjør at gresset vokser godt.
1 # Isfrie havner selv helt nord ved polarsirkelen # Det varme havvannet holder isen unna.
1 # Vindmøller på åser ut mot havet # Det blåser mye ved Nordsjøen og Atlanterhavet. # 2345
2 # Skiturister om vinteren og fotturister om sommeren # Snø og fjell trekker folk til.
2 # Lange togtunneler mellom Sveits og Italia # Uten tunneler måtte alle kjørt over høye pass.
2 # Kyr med bjeller beiter høyt oppe i fjellet om sommeren # Dalene er trange, så dyra sendes til beite oppe i fjellet.
2 # Fare for snøskred # Bratte fjellsider og mye snø gir skred.
2 # Husene har solide tak som tåler mye snø # Tung snø kan knekke svake tak. # 2345
2 # Store elver begynner her # Snø og is smelter og blir til elver som Rhinen. # 2345`, { sp: "Hvor passer det best?", en: t => `Hvor i Europa passer dette best?\n\n«${t}»`, alle: k => `Velg alt som passer best **${k.toLowerCase().replace("alpene", "Alpene").replace("middelhavet", "Middelhavet")}**.`, hint: "Tenk på varme, regn, høyde og hav." });
const NATSPM = lesQ(`
12 # Hva er forskjellen på en øy og en halvøy? # En halvøy henger fast i land på én side # En halvøy er alltid halvparten så stor|En øy har aldri fjell eller elver|En halvøy finnes bare i innsjøer # Italia og Danmark har halvøyer. Island er en øy, med hav rundt hele. # Hvor må du ha båt for å komme inn?
12 # Hva er det høyeste fjellet i Alpene? # Mont Blanc # Galdhøpiggen ~ Galdhøpiggen er Norges høyeste fjell.|Etna ~ Etna er en vulkan på Sicilia.|Vesuv ~ Vesuv er en vulkan ved Napoli. # Mont Blanc er rundt 4800 meter høyt. Det er nesten dobbelt så høyt som Galdhøpiggen. # Navnet er fransk og betyr det hvite fjellet. # 🏔️
12 # Hvor i Europa finner du flest vulkaner? # På Island og i Italia # I Polen og Tyskland|I Danmark og Sverige|I Irland og Belgia # Island har mange vulkaner. I Italia ligger Etna og Vesuv. #  # 🌋
123 # Hvor ble de største byene i Europa ofte bygd? # Ved elver og kyster # På toppen av høye fjell|Midt inne i store skoger|På øyer uten trær # Vannet ga mat, drikke og en vei for varer. London, Paris, Wien og Roma ligger alle ved elver.
23 # Hvorfor er vinteren mildere i Bergen enn i Moskva, selv om Bergen ligger lenger nord? # Havet varmer luften ved kysten # Bergen ligger nærmere sola|Moskva har for mange hus og biler|Det finnes ingen fjell ved Bergen # Havet holder på varmen om vinteren. Moskva ligger langt fra havet. # Hva har Bergen rett ved seg, som Moskva ikke har?
23 # Nederland er flatt, og store områder ligger lavere enn havet. Hva har folk gjort for å bo trygt der? # Bygd diker og pumpet ut vann # Flyttet hele landet lenger øst|Laget høye fjell av sand rundt byene|Bygd alle husene om til båter # Dikene holder havet ute, og pumper og vindmøller har fått vannet vekk. # Hva kan stoppe vann?
23 # Hvorfor går det så mange lastebåter på Rhinen? # Den binder industribyer sammen med havet # Den er den eneste elva i Europa|Den renner rundt i en ring|Den er så grunn at bilene kan kjøre # Båter kan ta med mye på en gang. Ved munningen ligger Rotterdam, den største havna i Europa.
234 # Hvorfor dyrkes det mye hvete i Ukraina? # Det er store sletter med svart og fruktbar jord # Det er bratte fjell med mye snø|Det er øyer med salt jord|Det er tett regnskog med varme # Den svarte jorda er noe av den beste jorda i verden, og på flate sletter er det lett å bruke store maskiner.
34 # På Island varmes mange hus opp uten olje og gass. Hva bruker de? # Varmt vann fra bakken # Varm luft fra ørkenen|Brennende is fra breene|Lava som bæres inn i bøtter # Vulkanene gjør at grunnen er varm. Det varme vannet ledes i rør til husene. # Tenk på vulkanene.
34 # Folk på Sicilia bor nær vulkanen Etna, selv om den kan få utbrudd. Hva er en viktig grunn? # Jorda ved vulkanen er svært fruktbar # Det er alltid kjølig ved en vulkan|Lava er et billig brensel til matlaging|Vulkaner har aldri utbrudd om dagen # Aske og lava blir til god jord etter lang tid. Bøndene dyrker druer, appelsiner og pistasjnøtter.
345 # Hvilken følge kan det få at Middelhavslandene får enda varmere og tørrere somre? # Det blir mangel på vann til åkrene # Det blir mer snø i skianleggene|Det blir flere isbreer i fjellene|Det blir færre skogbranner # Tørre somre gjør at elver og brønner minker. Da må folk spare på vannet.
345 # En fabrikk trenger mye billig strøm. Hvorfor er det lurt å bygge den i Norge ved en fjord? # Fjellene og regnet gir vannkraft, og båter når fram # Fjorden er så varm at den gir strøm av seg selv|Fjellene holder maskinene kalde hele året|Det er forbudt å bygge fabrikker andre steder # Vann som faller fra høye fjell, gir strøm. I fjorden kan båter hente og bringe varer.
45 # Mange grenser i Europa følger fjell og elver. Hvorfor? # De var vanskelige å krysse og lette å se # De ble laget for å være grenser|Folk har aldri bodd ved elver|Kongene likte å bade i dem # Pyreneene deler Frankrike og Spania. En fjellkjede eller en elv var en tydelig og naturlig grense.
45 # To land deler en elv. Landet øverst bygger en stor demning. Hva kan skje i landet nedenfor? # Det kan få mindre vann til åker og drikke # Det får høyere fjell og flere isbreer|Elva begynner å renne andre veien|Det merker ingenting, for elva er like lang # Vannet som holdes tilbake, når ikke fram. Derfor må land som deler en elv, samarbeide. # Hva skjer med vannet når noen stenger for det?
45 # Hvorfor bor det mange flere mennesker i Nederland enn i Norge, selv om Norge er mye større? # Nesten alt land der kan brukes til jord og byer # Det er kaldere i Nederland enn i Norge|Norge har mye mindre vann enn Nederland|Det er forbudt å flytte til Norge # I Norge er det mye fjell. I Nederland er landet flatt, og nesten overalt kan man bygge eller dyrke.
5 # Et land har lang kyst, lite god jord og mye fisk. Hvilken gammel levemåte passer best? # Fiske og litt husdyr på samme gård # Store kornåkrer og ingen båter|Bare gruver langt inne i landet|Kameler som frakter varer # Langs norskekysten kombinerte folk fiske og en liten gård. De brukte det naturen ga. # Hvor er det mest mat å hente i et slikt land?
5 # Hva er det beste eksempelet på at mennesker har forandret naturen, og ikke omvendt? # Nederlenderne har laget nytt land der det var hav # Bøndene i Alpene sender kyrne opp om sommeren|Folk i Hellas hviler når det er varmest|Fiskere blir hjemme når det stormer # I de tre andre eksemplene tilpasser folk seg naturen. I Nederland har de endret selve landskapet. # Let etter noe folk har bygd eller laget.`);
const NATFLYT = rekkene(`
23 # Hvordan blir en elv til? Sett i rekkefølge. # Snø og regn faller i fjellene|Vannet samler seg i små bekker|Bekkene møtes og blir til en elv|Elva renner ut i havet # Vannet renner alltid nedover.
34 # Hvorfor er vinteren mild på Vestlandet? Sett årsak og virkning i rekkefølge. # Golfstrømmen fører varmt vann nordover|Vannet varmer opp luften over havet|Vinden blåser den milde luften inn over land|Kysten får milde vintre # Begynn med varmen, langt sør.
345 # Hva kan skje når det ikke regner? Sett årsak og virkning i rekkefølge. # Det regner nesten ikke hele sommeren|Jorda tørker ut|Kornet visner på åkrene|Maten blir dyrere i butikken # Begynn med været.
345 # Hvordan fikk Nederland nytt land? Sett i rekkefølge. # Folk bygger en dike rundt et stykke hav|Pumper får vannet vekk fra innsiden|Den nakne bunnen tørker|Bønder kan dyrke på den nye jorda # Hva må være på plass før man kan pumpe?
45 # Hvorfor er jorda rundt en vulkan god? Sett i rekkefølge. # Vulkanen får et utbrudd|Aske og lava legger seg på bakken|Vær og vind bryter det ned i mange år|Jorda blir full av næring|Bønder dyrker druer og frukt der # Det tar lang tid før lava blir jord.`);
const punktene = (O, navn) => navn.map(n => [n, O[n].b, O[n].l]);
const valgPunkt = (O, r, antall, forst) => { const l = [forst]; for (const n of r.bland(Object.keys(O))) { const p = kartPunkt("europa", O[n].b, O[n].l); if (l.length < antall && !l.includes(n) && !l.some(m => { const q = kartPunkt("europa", O[m].b, O[m].l); return Math.hypot(p[0] - q[0], p[1] - q[1]) < 42; })) l.push(n); } return r.bland(l); };
const NA = {
  h: (n, r) => { const l = Object.keys(HAV), k = r.av(n < 2 ? l.slice(0, 5) : l); return { type: "kart", kart: "europa", sp: n > 3 ? `Hvilket hav er dette? Trykk på det.\n\n«${HAV[k].t}»` : `Trykk på **${k}**.`, punkt: punktene(HAV, valgPunkt(HAV, r, 6, k)), svar: k, hint: n > 3 ? "Finn landene som er nevnt, først." : HAV[k].t, losning: { t: `${k}: ${HAV[k].t}`, f: F.kart("europa", { tekst: [HT(k)] }) } }; },
  e: (n, r) => { const l = Object.keys(ELV), k = r.av(l.filter(x => x !== "Themsen")), hav = [...new Set(l.map(x => ELV[x].h))]; if (n > 2 && r.sjanse(.5)) return { type: "valg", sp: "Følg elva på kartet. Hvilket hav renner den ut i?", fig: F.kart("europa", { elver: [k], d: -9 }), svar: ELV[k].h, feil: r.trekk([...hav, "Østersjøen", "Norskehavet"].filter(x => x !== ELV[k].h), 3), hint: "Elva har to ender. Den ene er i fjell eller høyt land, den andre ved havet.", losning: { t: `Dette er **${k}**. ${ELV[k].t} Den ender i ${ELV[k].h}.`, f: F.kart("europa", { elver: [k], tekst: [HT(ELV[k].h)] }) } }; return { type: "valg", sp: "Hvilken elv er tegnet på kartet?", fig: F.kart("europa", { elver: [k], d: -9 }), svar: k, feil: r.trekk(l.filter(x => x !== k), 3), hint: "Hvilke land renner den gjennom, og hvilket hav ender den i?", losning: ELV[k].t }; },
  f: (n, r) => { const l = Object.keys(FJELL), k = r.av(l); if (r.sjanse(.5)) return { type: "valg", sp: "Hvilken fjellkjede er tegnet på kartet?", fig: F.kart("europa", { fjell: [k], d: -9 }), svar: k === "Skandinavia" ? "Den skandinaviske fjellkjeden" : k, feil: r.trekk(l.filter(x => x !== k), 3).map(x => x === "Skandinavia" ? "Den skandinaviske fjellkjeden" : x), hint: "Hvilke land ligger rundt fjellene?", losning: FJELL[k].t }; const s = r.av(l.filter(x => x !== "Skandinavia")); return { type: "kart", kart: "europa", sp: `Trykk på fjellene som heter **${s}**.`, fjell: l, punkt: punktene(FJELL, valgPunkt(FJELL, r, 5, s)), svar: s, hint: n < 4 ? FJELL[s].t : "Tenk på hvilke land eller hav som ligger på hver side.", losning: { t: FJELL[s].t, f: F.kart("europa", { fjell: [s] }) } }; },
  p: (n, r) => { const l = r.trekk(Object.keys(ELV), 6), ut = []; for (const x of l) if (!ut.some(y => ELV[y].h === ELV[x].h) && ut.length < 4) ut.push(x); return { type: "par", sp: "Hvor renner elvene ut?", par: ut.map(x => [x, ELV[x].h]), hint: "Se for deg hvor elva ligger. Hvilket hav er nærmest?", losning: ut.map(x => `**${x}:** ${ELV[x].t}`).join("\n") }; },
  k: (n, r) => { const t = r.bland(["m", "k", "i"]).map(x => r.av(KLIMABY.filter(b => b[3] === x))), i = r.hel(0, 2), s = t[i]; return { type: "valg", sp: `Tabellen viser omtrent hvor varmt det pleier å være i tre byer.\n\nHvilken by ligger **${KLIMATYPE[s[3]][0]}**?`, fig: F.tabell([["", "Januar", "Juli"], ...t.map((b, j) => [`By ${"ABC"[j]}`, `${tall(b[1])} °C`, `${tall(b[2])} °C`])]), valg: ["By A", "By B", "By C"], svar: `By ${"ABC"[i]}`, hint: "Se på hvor stor forskjell det er mellom januar og juli.", losning: `${KLIMATYPE[s[3]][1]} By ${"ABC"[i]} er ${s[0]}. ${t.filter(b => b !== s).map(b => `By ${"ABC"[t.indexOf(b)]} er ${b[0]}, som ligger ${KLIMATYPE[b[3]][0]}.`).join(" ")}` }; },
  q: spm(NATSPM, "Tenk på hva naturen gir folk, og hva den gjør vanskelig."), s: NATLIV.s, v: NATLIV.v, a: NATLIV.f, r: NATFLYT, b: NATORD.p, o: NATORD.o
};
femte({
  id: "sf5-europanatur", kap: "Oppdag Europa", navn: "Naturen i Europa", ikon: "🏔️", om: "Hav, fjell, elver og klima, og hvordan folk lever med dem.",
  forklar: () => [
    { t: "Europa er nesten omringet av hav. **Atlanterhavet** ligger i vest, **Middelhavet** i sør og **Østersjøen** og **Nordsjøen** i nord.", f: F.kart("europa", { tekst: [...["Atlanterhavet", "Middelhavet", "Svartehavet"].map(k => [k, HAV[k].b, HAV[k].l]), ["Nordsjøen", 58.6, 0], ["Østersjøen", 55.4, 21]] }) },
    { t: "Midt i Europa ligger **Alpene**. Snøen der smelter og blir til store elver. **Donau** renner østover til Svartehavet, og **Rhinen** renner nordover til Nordsjøen.", f: F.kart("europa", { fjell: ["Alpene"], elver: ["Donau", "Rhinen"], tekst: [["Alpene", 45.1, 10.5, "ink"], ["Donau", 47.8, 20.5], ["Rhinen", 50.4, 5.2]], utsnitt: [41, -2, 55, 32] }) },
    { t: "Hvorfor er vinteren mild i Bergen, men iskald i Moskva? **Havet** holder på varmen og gir den fra seg om vinteren. Moskva ligger for langt inne i landet. (Tabellen viser omtrent hvor varmt det pleier å være.)", f: F.tabell([["By", "Januar", "Juli"], ["Bergen (kyst)", "3 °C", "16 °C"], ["Moskva (innland)", "−6 °C", "20 °C"], ["Aten (Middelhavet)", "10 °C", "29 °C"]]) },
    { t: "Naturen påvirker hvordan folk lever. Slik kan det henge sammen ved kysten i Norge:", f: F.flyt(["Lite flat jord, men mye fisk i havet", "Folk fisker og har en liten gård", "Det vokser fram tettsteder ved havnene"]) },
    { t: "Folk forandrer også naturen. I **Nederland** ligger store områder lavere enn havet. Der har folk bygd diker og pumpet ut vannet, så de kan bo og dyrke jorda.", f: F.svg(360, 150, `<rect class="k-hav" x="0" y="46" width="150" height="104"/><path d="M0 150V128H130L158 34h22l32 86H360v30z" fill="var(--kart-land)" stroke="var(--kart-strek)" stroke-width="2"/><rect x="262" y="84" width="44" height="36" fill="${FARGE.rod}"/><path d="M256 86l28-24 28 24z" fill="${FARGE.brun}"/>` + F.tx(62, 90, "Havet", { s: 17, f: "bla" }) + F.tx(170, 24, "Dike", { s: 17 }) + F.tx(262, 142, "Land lavere enn havet", { s: 15 }), { maks: 460 }) },
    { t: "**Vanlig feil:** Å tro at det alltid er kaldere lenger nord. Havet, høyden og avstanden til kysten betyr mye. På en høy fjelltopp i Italia kan det ligge snø hele året." }
  ],
  oppgave: blanding(["hhefbqs", "hefbpqqsv", "hefpkqqsvr", "hefkqqsvra", "hekqqqrao"], NA),
  rask: raskAv(`Ligger i Sveits # Alpene
Deler Frankrike og Spania # Pyreneene
Mellom Europa og Asia # Ural
Renner gjennom Paris # Seinen
Renner gjennom London # Themsen
Renner gjennom Wien # Donau
Europas lengste elv # Volga
Mellom Europa og Afrika # Middelhavet
Mellom Norge og Danmark # Nordsjøen
Nord for Finnmark # Barentshavet
Sør for Ukraina # Svartehavet
Høyest i Alpene # Mont Blanc
Vulkan på Sicilia # Etna
Holder havet ute # Dike
Is som ligger hele året # Isbre
Vann med land rundt # Innsjø
Hav på nesten alle kanter # Halvøy`)
});

/* ---------- Tidsregning ---------- */
const HEND = R(`
-3200 # Skriften blir oppfunnet i Mesopotamia # skriften
-2560 # Kheopspyramiden blir bygd i Egypt # pyramiden
-1750 # Kong Hammurabi får hogd lover i stein # lovsteinen
-776 # De første olympiske lekene vi vet årstallet på # de første olympiske lekene
-508 # Aten får demokrati # demokratiet i Aten
-323 # Aleksander den store dør # Aleksanders død
-44 # Julius Cæsar blir drept # drapet på Cæsar
79 # Vulkanen Vesuv begraver Pompeii # utbruddet ved Pompeii
313 # De kristne får lov til å tro fritt i Romerriket # friheten for de kristne
476 # Den siste keiseren i Vest-Roma blir avsatt # slutten på Vestromerriket
793 # Vikinger angriper klosteret på Lindisfarne # angrepet på Lindisfarne
1349 # Svartedauden kommer til Norge # svartedauden
1492 # Columbus kommer til Amerika # Columbus' reise
1814 # Norge får sin egen grunnlov # Grunnloven
1913 # Norske kvinner får stemme på lik linje med menn # stemmeretten for kvinner
1969 # De første menneskene går på månen # månelandingen`).map(([a, t, k]) => ({ a: +a, t, k }));
const eKr = v => v < 0 ? `${-v} f.Kr.` : `${v} e.Kr.`;
const TIDNORGE = [["Steinalderen", -9500, -1800], ["Bronsealderen", -1800, -500], ["Jernalderen", -500, 1050], ["Middelalderen", 1050, 1500]];
const TIDORD = begreper(`
f.Kr. # før Kristus ble født
e.Kr. # etter at Kristus ble født
århundre # hundre år
årtusen # tusen år
tiår # ti år
periode # en tid i historien som har fått et navn
kronologisk # i den rekkefølgen det skjedde # 2345
antikken # tiden da grekerne og romerne hadde makt # 2345
samtid # tiden vi lever i nå # 2345
fortid # alt som har skjedd før nå
fvt. # før vår tidsregning, og betyr det samme som f.Kr. # 345`);
const TIDSPM = lesQ(`
12 # Hva betyr f.Kr.? # Før Kristus # Fram til krigen|For Kristian|Første kristne # Årene før Kristus' fødsel telles bakover, omtrent som minusgrader. # Tenk på hvem Kr. er.
12 # Hvilket år kom først? # 800 f.Kr. # 300 f.Kr. ~ 300 f.Kr. er nærmere vår tid enn 800 f.Kr.|300 e.Kr.|800 e.Kr. # Før Kristus betyr et stort tall at det er lenge siden. 800 f.Kr. er 500 år før 300 f.Kr. # Tenk på et termometer: Hva er lavest av minus 8 og minus 3?
23 # En krukke er fra 600 f.Kr., og en annen fra 200 f.Kr. Hvilken er eldst? # Den fra 600 f.Kr. # Den fra 200 f.Kr. ~ Før Kristus er det største tallet eldst.|De er like gamle|Det går ikke an å vite # Årene før Kristus teller nedover mot fødselen. 600 f.Kr. er lengst unna oss.
23 # Hvor lenge varer et århundre? # Hundre år # Ti år ~ Det er et tiår.|Tusen år ~ Det er et årtusen.|Så lenge en konge lever # Hundre er skjult i ordet: år-hundre.
234 # Hvilke år er med på 1700-tallet? # Fra 1700 til 1799 # Fra 1600 til 1699 ~ Det er 1600-tallet.|Fra 1770 til 1779 ~ Det er 1770-årene.|Fra 1750 til 1850 # Alle årene som begynner med 17, er på 1700-tallet. # Hva begynner årstallene med?
34 # I en bok står det «500 fvt.». Hva betyr det? # Det samme som 500 f.Kr. # 500 år før boka ble skrevet|500 år før din egen fødsel|500 år før vikingtiden # Fvt. betyr «før vår tidsregning». Mange fagfolk bruker det i stedet for f.Kr. Årstallet er det samme.
45 # Hva er spesielt med året null? # Det finnes ikke # Det varte dobbelt så lenge|Da ble alle bøker skrevet om|Det var året da Roma ble grunnlagt # Etter år 1 f.Kr. kom år 1 e.Kr. Den som laget tidsregningen, brukte romertall, og de har ikke noe tegn for null.
45 # Cæsar ble drept i år 44 f.Kr. Hvorfor kan ikke det stå på en mynt som er laget samme år? # Ingen visste at Kristus skulle bli født 44 år senere # Mynter hadde aldri tall eller bokstaver på seg|Romerne telte bare i måneder og uker, aldri i år|Det er for lite plass til fire tegn # Tidsregningen vår ble laget flere hundre år senere. Finner du en mynt med «44 f.Kr.» på, er den falsk. # Når ble det bestemt at vi skulle telle fra Kristus?
345 # Hvorfor deler vi historien inn i perioder som steinalder og middelalder? # Det gjør det lettere å snakke om en lang tid # Folk som levde da, bestemte navnene|Alle land har helt de samme periodene|Alt forandret seg på én dag # Navnene er laget lenge etterpå. De hjelper oss å holde orden, men forandringene gikk sakte.
5 # Bronsealderen i Egypt begynte over tusen år før bronsealderen i Norge. Hvorfor? # Kunnskapen om metall brukte lang tid på å spre seg # Egypterne holdt metallet hemmelig i tusen år|Det var for kaldt til å telle år i Norge|Egypterne eide all bronsen i verden # Nye ideer fulgte med folk som reiste og byttet varer. Fra Midtøsten til Norge er det langt.
5 # Hvilken setning er mest nøyaktig? # Pompeii ble begravd i år 79 e.Kr. # Pompeii ble begravd for lenge siden|Pompeii ble begravd i gamle dager|Pompeii ble begravd en gang i antikken # Et årstall sier nøyaktig når det var. De andre setningene er ikke gale, men de er mye mer upresise.
345 # Fra år 1 til i dag er det litt over 2000 år. Hvor mange århundrer er det omtrent? # 20 # 2 ~ Det er antall årtusener.|200 ~ Det er antall tiår.|2000 # 2000 delt på 100 er 20.`);
const TI = {
  l: (n, r) => { const bred = n > 2, fra = bred ? -2000 : 0, st = bred ? 200 : 100, v = bred ? 200 * r.hel(-9, 9) || 200 : 100 * r.hel(1, 19), til = 2000; if (n > 3 && r.sjanse(.6)) { const a = 200 * r.hel(-4, 6) || 200, d = 200 * r.hel(2, 5), f = r.sjanse(.5) ? -1 : 1, s = a + f * d; if (s) return { type: "tallinje", sp: `Et skip sank i **${eKr(a)}** Et annet skip sank ${d} år **${f < 0 ? "tidligere" : "senere"}**.\n\nSett merket på året da det andre skipet sank.`, fra, til, steg: 200, vis: 1000, snapp: 200, fmt: aar, svar: s, hint: "Én strek er 200 år. Tell til venstre for tidligere og til høyre for senere.", losning: `Start på ${eKr(a)} Gå ${d} år, som er ${d / 200} streker, mot ${f < 0 ? "venstre" : "høyre"}. Da havner du på ${eKr(s)}` }; } return { type: "tallinje", sp: `Sett merket på årstallet **${eKr(v)}**`, fra, til, steg: st, vis: bred ? 1000 : 500, snapp: st, fmt: aar, svar: v, hint: bred ? "Én strek er 200 år. Før Kristus ligger til venstre for null." : "Én strek er 100 år.", losning: `${eKr(v)} ligger ${v < 0 ? "til venstre for" : "til høyre for"} Kristus' fødsel. Tell ${Math.abs(v) / st} streker på ${st} år.` }; },
  h: (n, r) => { const f = n > 3 && r.sjanse(.5), v = f ? r.hel(110, 990) : r.hel(n < 3 ? 1100 : 300, 1999), h = Math.floor(v / 100) * 100, e = f ? " f.Kr." : ""; return { type: "valg", sp: `På hvilket hundretall er året **${v}${e}**?`, svar: `${h}-tallet${e}`, feil: [h + 100, h - 100 || h + 200, f ? h : h + 200].map((x, i) => f && i === 2 ? `${x}-tallet e.Kr.` : `${x}-tallet${e}`), hint: "Bytt ut de to siste sifrene med to nuller.", losning: `${v} ligger mellom ${h} og ${h + 99}. Det er på ${h}-tallet${e || "."}` }; },
  r: (n, r) => { const l = r.trekk(HEND, n < 3 ? 3 : n < 5 ? 4 : 5).sort((a, b) => a.a - b.a); return { type: "rekke", sp: n < 4 ? "Sett hendelsene i rekkefølge, fra eldst til nyest." : "Sett årstallene i rekkefølge, fra eldst til nyest.", svar: l.map(x => n < 4 ? `${x.t} (${eKr(x.a)})` : eKr(x.a)), hint: "Før Kristus er det største tallet eldst. Etter Kristus er det minste tallet eldst.", losning: { t: "Slik ligger de på tidslinja:", f: F.tidslinje(l.slice(0, 5).map(x => [x.a, stor1(x.k)])) } }; },
  d: (n, r) => { const kryss = n > 3; let a, b; do { [a, b] = r.trekk(HEND, 2).sort((x, y) => x.a - y.a); } while (kryss ? a.a > 0 || b.a < 0 : a.a < 0 !== b.a < 0); const v = b.a - a.a; return { type: "tall", sp: `Hvor mange år gikk det mellom ${a.k} (${eKr(a.a)}) og ${b.k} (${eKr(b.a)})?${kryss ? "\n\nDu trenger ikke å tenke på at år 0 mangler." : ""}`, svar: v, tol: kryss ? 1 : undefined, enhet: "år", fig: n < 5 ? F.tidslinje([[a.a, stor1(a.k)], [b.a, stor1(b.k)]], { d: -9 }) : undefined, hint: kryss ? "Regn først fram til Kristus' fødsel, og så videre. Legg de to tallene sammen." : "Trekk det minste tallet fra det største.", losning: kryss ? `Fra ${eKr(a.a)} til Kristus' fødsel er det ${-a.a} år. Så er det ${b.a} år til. ${-a.a} + ${b.a} = ${v}. (Fordi året null ikke finnes, er det egentlig ett år mindre. Begge svar godtas.)` : a.a < 0 ? `Begge er før Kristus: ${-a.a} − ${-b.a} = ${v} år.` : `Begge er etter Kristus: ${b.a} − ${a.a} = ${v} år.` }; },
  e: (n, r) => { const ting = r.trekk(["krukken", "mynten", "øksa", "ringen", "statuen", "veggmaleriet", "spydspissen", "perlen", "skoen", "båten"], 4), aarene = new Set(); while (aarene.size < 4) aarene.add(10 * (n < 3 ? r.hel(-90, 120) : r.hel(-150, 150)) || 50); const y = [...aarene], eldst = r.sjanse(.6), s = eldst ? Math.min(...y) : Math.max(...y), i = y.indexOf(s); return { type: "valg", sp: `Arkeologene har funnet fire ting. Hvilken er **${eldst ? "eldst" : "nyest"}**?`, fig: F.tabell([["Funn", "Årstall"], ...ting.map((t, j) => [stor1(t), eKr(y[j])])]), svar: stor1(ting[i]), feil: ting.filter((_, j) => j !== i).map(stor1), hint: "Se først etter f.Kr. og e.Kr.", losning: `Fra eldst til nyest: ${og(y.map((v, j) => [v, ting[j]]).sort((a, b) => a[0] - b[0]).map(([v, t]) => `${t} (${eKr(v)})`))}.` }; },
  p: (n, r) => { const [nv, a, b] = r.av(TIDNORGE), v = 50 * r.hel(Math.ceil((a + 100) / 50), Math.floor((b - 100) / 50)) || 50; return { type: "valg", sp: `Et funn i Norge er fra **${eKr(v)}** Hvilken periode er det fra?`, fig: F.tabell([["Periode i Norge", "Omtrent når"], ...TIDNORGE.map(([x, y, z]) => [x, `${eKr(y)} til ${eKr(z)}`])]), valg: TIDNORGE.map(x => x[0]), svar: nv, hint: "Finn raden der årstallet ligger mellom det første og det siste.", losning: `${eKr(v)} ligger mellom ${eKr(a)} og ${eKr(b)} Funnet er fra ${nv.toLowerCase()}.` }; },
  s: (n, r) => { const l = r.trekk(HEND, 6); if (new Set(l.map(x => x.a < 0)).size < 2) return TI.s(n, r); return { type: "sorter", sp: "Skjedde det før eller etter Kristus?", kurver: ["Før Kristus", "Etter Kristus"], ting: l.map(x => [x.t, +(x.a > 0)]), hint: "Egypt, Mesopotamia og Hellas i antikken kom først. Vikinger og månereiser kom lenge etter.", losning: `**Før Kristus:** ${l.filter(x => x.a < 0).map(x => `${x.k} (${eKr(x.a)})`).join(", ")}.\n**Etter Kristus:** ${l.filter(x => x.a > 0).map(x => `${x.k} (${eKr(x.a)})`).join(", ")}.` }; },
  q: spm(TIDSPM, "Tenk på en tidslinje med Kristus' fødsel i midten."), b: TIDORD.p, o: TIDORD.o
};
femte({
  id: "sf5-tid", kap: "Detektiv i fortiden", navn: "Før og etter Kristus", ikon: "⏳", om: "Tidslinjer, århundrer og årstall som teller bakover.",
  forklar: () => [
    { t: "Når historikere forteller om fortiden, trenger de et sted å telle fra. Vi teller fra året da man mente at **Kristus** ble født. Alt etterpå er **e.Kr.**, og alt før er **f.Kr.**", f: F.tidslinje([[-500, "500 år før"], [1, "Her begynner tellingen", "rod"], [500, "500 år etter"]], { fra: -1000, til: 1000, b: 340 }) },
    { t: "Før Kristus teller årene **bakover**, omtrent som minusgrader på et termometer. Derfor er 800 f.Kr. eldre enn 300 f.Kr.", f: F.tidslinje([[-800, "Eldst"], [-300, "Yngre"], [300, "Yngst"]], { fra: -1000, til: 600, b: 340 }) },
    { t: "Et **århundre** er hundre år. 1700-tallet er alle årene fra 1700 til 1799. Triks: Bytt ut de to siste sifrene med nuller. 1746 blir 1700-tallet.", f: F.tabell([["År", "Hundretall"], ["1746", "1700-tallet"], ["1349", "1300-tallet"], ["476", "400-tallet"]]) },
    { t: "Hvor lang tid er det fra 300 f.Kr. til 200 e.Kr.? Gå først fram til Kristus: 300 år. Så 200 år til. Til sammen er det omtrent 500 år.", f: F.tidslinje([[-300, "Start"], [1, "300 år har gått"], [200, "200 år til"]], { fra: -400, til: 300, b: 340 }) },
    { t: "Lange tider får egne navn. Slik deler vi tiden før år 1500 i Norge. Årstallene er omtrentlige, for forandringene gikk sakte.", f: F.tabell([["Periode", "Omtrent når"], ["Steinalderen", "9500–1800 f.Kr."], ["Bronsealderen", "1800–500 f.Kr."], ["Jernalderen", "500 f.Kr.–1050 e.Kr."], ["Middelalderen", "1050–1500 e.Kr."]]) },
    { t: "**Vanlig feil:** Å tro at det største tallet alltid er nyest. Se etter **f.Kr.** først! I noen bøker står det **fvt.** (før vår tidsregning). Det betyr det samme som f.Kr." }
  ],
  oppgave: blanding(["lheeqbs", "lheerqbsp", "lhherqdps", "lhrdeqpo", "lhrdeqqo"], TI),
  rask: r => { if (r.sjanse(.5)) { const v = r.hel(301, 1999), h = Math.floor(v / 100); return { q: `Året ${v}`, svar: `${h}00-tallet`, feil: [`${h + 1}00-tallet`, `${h - 1}00-tallet`, `${h + 2}00-tallet`] }; } const l = r.trekk([900, 800, 700, 600, 500, 400, 300, 200, 100], 2), y = r.trekk([200, 400, 600, 800], 1); return { q: "Hva er eldst?", svar: `${Math.max(...l)} f.Kr.`, feil: [`${Math.min(...l)} f.Kr.`, `${y[0]} e.Kr.`] }; }
});

/* ---------- Kilder ---------- */
const KSLAG = kurvene(["Skriftlig kilde", "Muntlig kilde", "Gjenstand", "Bilde"], `
0 # Et brev fra en soldat # Brevet er skrevet, og vi kan lese det.
0 # En lov hogd inn i en stein # Teksten er skriften. At den står på stein, forandrer ikke det.
0 # En gammel kokebok # Den er skrevet.
0 # Et skoleblad fra 1950 # Bladet har tekst vi kan lese.
0 # En handleliste funnet i en jakkelomme # Også korte lapper er skriftlige kilder.
0 # En leirtavle med kileskrift # Tegnene i leira er skrift.
0 # Dagboka til en skipsgutt # Han skrev ned det han opplevde.
0 # Folketellingen fra 1900 # Der står navn, alder og yrke skrevet ned.
1 # Bestemor forteller om da hun var liten # Hun forteller med stemmen.
1 # Et sagn som er blitt fortalt i bygda i mange år # Sagnet har gått fra munn til munn.
1 # Et intervju på radio med en gammel fisker # Vi hører ham fortelle.
1 # Naboen forteller om flommen i 1995 # Han forteller med egne ord.
1 # En joik som er lært bort fra mor til barn # Joiken er blitt sunget og husket, ikke skrevet.
1 # Oldefar synger en vise han lærte som gutt # Visen er husket og sunget.
2 # En øks av stein # Øksa er en ting folk har brukt.
2 # Et par sko fra middelalderen # Sko er ting vi kan ta på og undersøke.
2 # En mynt funnet i en åker # Mynten er en ting, selv om det kan stå noe på den.
2 # Restene av et bål # Kull og aske er spor vi kan undersøke.
2 # En lekebil fra 1960 # Leken er en ting fra den tiden.
2 # En leirkrukke fra en grav # Krukken er laget og brukt av folk.
2 # Et skip som lå gravd ned i en haug # Skipet er en stor gjenstand.
3 # Et fotografi av en skoleklasse i 1910 # Fotografiet viser hvordan de så ut.
3 # En helleristning av en båt # Den er hogd i fjellet, men den viser et motiv.
3 # Et maleri av en konge # Maleren viser oss kongen, kanskje litt finere enn han var.
3 # En film fra en 17. mai-feiring # Film er levende bilder.
3 # Et postkort med en gate i Bergen # Bildet viser hvordan gata så ut.
3 # Et hulemaleri av en hest # Det er malt på fjellveggen.`, { sp: "Hva slags kilde er det?", en: t => `Hva slags kilde er dette?\n\n«${t}»`, alle: k => `Velg alle som er **${{ "Skriftlig kilde": "skriftlige kilder", "Muntlig kilde": "muntlige kilder", Gjenstand: "gjenstander", Bilde: "bilder" }[k]}**.`, hint: "Leser du den, hører du den, tar du på den eller ser du på den?" });
const KHAAND = kurvene(["Førstehåndskilde", "Andrehåndskilde"], `
0 # En jente skriver i dagboka om brannen hun så # Hun var der selv.
0 # En video tatt med mobil mens stormen herjet # Den ble tatt mens det skjedde.
0 # Loggboka som kapteinen førte om bord # Kapteinen skrev mens reisen pågikk.
0 # En astronaut forteller om sin egen romferd # Astronauten opplevde det selv.
0 # Fingeravtrykk i en gammel leirkrukke # Sporet kommer rett fra den som laget krukken.
0 # Et brev fra en utvandrer til familien hjemme # Den som skrev, opplevde reisen selv.
0 # Referatet fra et møte, skrevet av en som var der # Hun som skrev, satt i møterommet.
0 # Bildet en fotograf tok under et kongebesøk # Fotografen var til stede.
0 # En mynt som ble brukt i Romerriket # Mynten kommer rett fra den tiden.
0 # Det du selv så på kampen i går # Du var der.
0 # Kong Hammurabis lover på den gamle steinen # Steinen ble laget mens kongen levde. # 345
0 # Et intervju med en som gikk på skolen under krigen # Personen forteller om sitt eget liv. # 345
1 # En lærebok om Egypt # Forfatteren har lest om Egypt i andre kilder.
1 # En film om vikinger som er laget i år # Filmskaperen har aldri møtt en viking.
1 # En elev holder foredrag om svartedauden # Eleven har lest det andre har skrevet.
1 # En artikkel om pyramidene i et leksikon # Den er skrevet lenge etterpå, ut fra andre kilder.
1 # Broren din gjenforteller en kamp han bare har hørt om # Han så ikke kampen selv.
1 # En tegning av et steinalderhus, laget av en tegner i dag # Tegneren har brukt funn og forskning.
1 # En bok om Kleopatra skrevet i 2015 # Forfatteren levde to tusen år senere.
1 # En podkast der to venner snakker om Titanic # De var ikke om bord.
1 # En avis skriver om noe en annen avis har skrevet # Journalisten var ikke der, men leste om det.
1 # Et dataspill fra Romerriket # Spillet er laget av folk som lever nå.
1 # Et skuespill om 1814 # Skuespillet er skrevet lenge etterpå. # 345
1 # En historiker skriver om et brev hun har funnet # Brevet er førstehånds, men det historikeren skriver om det, er andrehånds. # 345`, { sp: "Er kilden fra en som var der, eller fra en som har hørt eller lest om det?", en: x => x, alle: (k, i) => `Velg alle som er **${i ? "andrehåndskilder" : "førstehåndskilder"}**.`, hint: "Var den som laget kilden, til stede da det skjedde?" });
const KS = (t, o) => F.kilde(t, o);
const SAKER = [   // to kilder om samme sak, og spørsmål: [grad, spørsmål, svar, gale, hvorfor]
  { a: ["Det luktet røyk da jeg våknet. Mor bar Lillebror ut. Hele gata lyste! Vi sov på gulvet hos tante, og jeg gråt fordi dukken min var borte.", { slag: "dagbok", hvem: "Anna, 10 år", naar: "1893 (oppdiktet)" }], b: ["Natt til søndag brant 23 hus ned ved havna. Brannen startet i et bakeri. Ingen liv gikk tapt. 140 mennesker mangler nå tak over hodet.", { slag: "avis", naar: "1893 (oppdiktet)" }], q: [
    [12, "Hvem av kildene var selv midt i brannen?", "Anna, som skrev dagboka", ["Den som skrev i avisen", "Bakeren med bakeriet", "Tante, som hadde gulvplass"], "Anna forteller hva hun så, luktet og følte."],
    [23, "Du vil vite hvor mange hus som brant. Hvilken kilde er best?", "Avisen, for den har tallet", ["Dagboka, for Anna var der", "Dagboka, for den er kortest", "Ingen av dem sier noe om det"], "I avisen står det at 23 hus brant ned. Anna visste nok ikke det."],
    [345, "Hva kan dagboka fortelle, som avisen ikke gjør?", "Hvordan det føltes for et barn", ["Hvor brannen startet", "Hvor mange som mistet hjemmet", "Hvilken dag i uka det var"], "Avisen har fakta og tall. Anna forteller om frykt og savn."],
    [45, "Hvorfor er det nyttig å ha begge kildene?", "De viser ulike sider ved samme hendelse", ["Da kan vi velge den som er finest", "Da vet vi at én av dem lyver", "Da slipper vi å lese så nøye"], "Den ene gir oversikt, og den andre lar oss forstå hvordan det var å være der."]] },
  { a: ["Vi vant fordi vi var modigst. Fienden løp som harer. Kongen vår red først, uten å være redd et øyeblikk.", { slag: "Fra kongens egen bok", hvem: "Skriveren til kong Rolf (oppdiktet)" }], b: ["Vi var trøtte og sultne og bare halvparten så mange som dem. Vi gikk hjem for å redde dem som var igjen.", { slag: "brev", hvem: "En soldat på den andre siden (oppdiktet)" }], q: [
    [23, "Hva er kildene **enige** om?", "At kong Rolfs side vant", ["At kongen var modig", "At soldatene løp som harer", "At begge hærene var like store"], "Den ene sier at de vant, den andre at de gikk hjem."],
    [345, "Hvorfor roser skriveren kong Rolf så mye?", "Kongen betaler ham og leser boka", ["Han har glemt hvem som vant", "Han kjenner ikke kongen", "Han vil at den andre siden skal vinne"], "Den som får lønn av kongen, skriver neppe noe stygt om ham."],
    [345, "Hvilken ny opplysning gir soldaten, som skriveren har hoppet over?", "At den andre hæren var mye mindre", ["At kongen red på en hest", "At kampen varte i tre dager", "At det regnet hele tiden"], "Det gjør seieren mindre imponerende. Derfor er det kanskje utelatt."],
    [45, "Hva er det lureste å gjøre når to kilder er uenige?", "Lete etter flere kilder om det samme", ["Tro på den som er lengst", "Tro på den som skriver finest", "Kaste begge og gjette selv"], "Flere uavhengige kilder gjør det lettere å se hva som trolig er sant."]] },
  { a: ["Den nye veien blir en gave til byen! Raskere til jobb, mindre kø og flere kunder i butikkene.", { slag: "nett", adresse: "nyveinaa.example", hvem: "Firmaet som skal bygge veien (oppdiktet)" }], b: ["Veien går rett gjennom Lunden, der barna leker og fuglene hekker. Ingen har spurt oss som bor her.", { slag: "avis", tittel: "Leserinnlegg", hvem: "En nabo (oppdiktet)" }], q: [
    [23, "Hvem tjener penger på at veien blir bygd?", "Firmaet på nettsiden", ["Naboen i avisen", "Fuglene i Lunden", "Barna som leker der"], "Firmaet får betalt for å bygge. Da vil de gjerne at folk skal like planen."],
    [345, "Hva har firmaet **ikke** skrevet noe om?", "At veien går gjennom et lekeområde", ["At det blir mindre kø", "At det går raskere til jobb", "At butikkene kan få flere kunder"], "En kilde kan påvirke deg med det den lar være å si."],
    [45, "Er dette fakta eller mening: «Den nye veien blir en gave til byen»?", "Mening, for ordet «gave» vurderer veien", ["Fakta, for det står på en nettside", "Fakta, for et firma har skrevet det", "Verken eller, for veien er ikke ferdig"], "«Gave» er et rosende ord. Man kan ikke måle om det stemmer."],
    [45, "Du skal skrive om veien i skoleavisa. Hva bør du gjøre?", "La begge sidene få komme til orde", ["Bare bruke firmaets tekst", "Bare bruke naboens tekst", "Skrive at ingen har rett"], "Da får leserne selv se hva folk er uenige om."]] },
  { a: ["Første skoledag: 31 barn møtte. To manglet sko. Rutet papir er bestilt.", { slag: "Fra lærerens protokoll", naar: "1923 (oppdiktet)" }], b: ["Jeg husker at læreren var streng, og at det var minst femti av oss. Sola skinte alltid i de dager!", { slag: "intervju", hvem: "Olav, 88 år", naar: "2005 (oppdiktet)" }], q: [
    [12, "Hvilken av kildene er skrevet samme dag som det skjedde?", "Protokollen", ["Intervjuet", "Begge to", "Ingen av dem"], "Protokollen er fra 1923. Intervjuet ble gjort over åtti år senere."],
    [234, "Kildene er uenige om hvor mange barn det var. Hvem har trolig rett?", "Læreren, som telte og skrev det ned", ["Olav, for han husker det godt", "Olav, for femti er flest", "Læreren, for lærere er strenge"], "Tallet ble skrevet ned samme dag. Etter åtti år kan man huske feil."],
    [345, "Olav sier at sola alltid skinte. Hvorfor bør vi være litt forsiktige?", "Hukommelsen gjør ofte barndommen lysere", ["Gamle mennesker lyver som regel", "Været ble aldri skrevet ned før", "Det fantes ikke sol i 1923"], "Vi husker noe og glemmer annet. Det betyr ikke at Olav lyver."],
    [45, "Hva er Olavs fortelling likevel svært god til?", "Å vise hvordan det var å være elev", ["Å fortelle nøyaktig hvor mange de var", "Å bevise hvordan været var hver dag", "Å vise hva læreren bestilte av papir"], "Protokollen har tall. Olav kan fortelle hvordan det kjentes."]] },
  { a: ["Helveterne var et krigersk folk i Gallia, og de var fiender av Roma. Cæsar så at det ville bli farlig å få dem som naboer. Derfor samlet han hæren og gikk mot dem.", { slag: "Gjenfortalt etter Cæsars egen bok om krigen", hvem: "Julius Cæsar, som skrev om seg selv som «Cæsar»" }], b: ["Vi har funnet gallernes byer, med smykker, mynter og verksteder. De var dyktige håndverkere og handlet med folk langt unna.", { slag: "Fra et museum", hvem: "En arkeolog i dag (oppdiktet, men slike funn er ekte)" }], q: [
    [23, "Hvem av de to har selv kjempet mot gallerne?", "Cæsar", ["Arkeologen", "Begge to", "Ingen av dem"], "Cæsar ledet hæren. Helveterne var et av folkene i Gallia, og romerne kalte folkene der for gallere. Arkeologen undersøker det som er igjen."],
    [345, "Hvorfor kan Cæsar ha overdrevet hvor farlige gallerne var?", "Han ville at romerne skulle være for krigen", ["Han hadde aldri vært i Gallia", "Han var egentlig galler selv", "Han ville at romerne skulle flytte dit"], "Cæsar trengte støtte hjemme. Da passet det å beskrive motstanderen som farlig."],
    [45, "Gallerne skrev nesten ingenting selv. Hva har det ført til?", "Vi vet mest om dem fra fienden deres", ["Vi vet at de aldri fantes", "Vi vet at Cæsar alltid fortalte sant", "Vi kan ikke finne ut noe om dem"], "Den som skriver, får fortelle historien. Derfor er arkeologenes funn så viktige."],
    [45, "Hva gjør arkeologens funn med bildet Cæsar ga oss?", "De viser at gallerne var mer enn krigere", ["De beviser at krigen aldri skjedde", "De viser at Cæsar tapte krigen", "De gjør at vi ikke trenger å lese Cæsar"], "Cæsar skriver om fiender og fare. Funnene viser at gallerne også hadde byer, verksteder og handel."]] },
  { a: ["VERDENS BESTE KAMP! Dommeren var elendig, og målet deres var klar offside. Vi var best i 90 minutter!", { slag: "post", hvem: "Supporter av Lia (oppdiktet)" }], b: ["Lia tapte 0–1 mot Moen. Målet kom etter 71 minutter. Moen hadde åtte skudd på mål, Lia fem.", { slag: "avis", tittel: "Kampreferat", hvem: "Lokalavisen (oppdiktet)" }], q: [
    [12, "Hvilken kilde forteller hva kampen endte?", "Avisen", ["Innlegget på nettet", "Begge kildene", "Ingen av kildene"], "I avisen står resultatet: 0–1."],
    [12, "Hvilken av disse setningene er en mening?", "Dommeren var elendig", ["Målet kom etter 71 minutter", "Lia hadde fem skudd på mål", "Kampen endte 0–1"], "«Elendig» er en vurdering. De andre kan man telle eller måle."],
    [345, "Hvorfor kan vi ikke bare stole på supporteren?", "Hen vil gjerne at Lia skal være best", ["Hen så ikke kampen", "Innlegget har for mange ord", "Supportere kan ikke reglene"], "Når vi heier på noen, ser vi lett bare den ene siden."],
    [45, "Hva kan supporterens innlegg likevel være en god kilde til?", "Hva supporterne følte etter kampen", ["Om målet virkelig var offside", "Hvor mange skudd det var", "Hvem som er verdens beste lag"], "En kilde kan være dårlig til én ting og god til en annen."]] },
  { a: ["Kom til Amerika! God jord til alle, høy lønn og korte dager. Kjøp billett hos oss.", { slag: "plakat", hvem: "Et dampskipsselskap", naar: "1882 (oppdiktet)" }], b: ["Kjære mor. Jorda er god, men vi må rydde den selv, og vinteren er hard. Jeg savner fjorden.", { slag: "brev", hvem: "Johannes", naar: "1884 (oppdiktet)" }], q: [
    [12, "Hva ville selskapet at folk skulle gjøre etter å ha sett plakaten?", "Kjøpe en billett", ["Skrive et brev hjem", "Rydde jord i Norge", "Bli hjemme ved fjorden"], "Plakaten er reklame. Selskapet tjente penger på hver reisende."],
    [23, "Hva er plakaten og brevet **enige** om?", "At jorda er god", ["At vinteren er mild", "At arbeidsdagen er kort", "At det er lett å reise hjem"], "Plakaten skriver «god jord til alle». Johannes skriver at jorda er god."],
    [345, "Hva er den viktigste grunnen til at brevet virker mer ærlig?", "Johannes har ikke noe å selge til moren", ["Brevet er skrevet for hånd", "Brevet er skrevet to år senere", "Mødre blir aldri lurt"], "Spør alltid: Hva vil avsenderen oppnå?"],
    [45, "Hva bør vi huske på, også når vi leser brevet fra Johannes?", "Det viser hva én person opplevde", ["At brev alltid er oppdiktet", "At alle i Amerika hadde det likt", "At plakater er sannere enn brev"], "Andre kan ha hatt det bedre eller verre. Mange brev til sammen gir et bedre bilde."]] },
  { a: ["Hedningene kom med skip fra nord og spredte seg som ulver. De ødela kirken på Lindisfarne og tok alle skattene.", { slag: "Gjenfortalt etter en engelsk munk", hvem: "Simeon av Durham, om angrepet i 793", naar: "skrevet tidlig på 1100-tallet" }], b: ["Tolv vekter, tre vektskåler og ni slags mynter fra fjerne land ble funnet i en vikingby.", { slag: "Funnliste fra en utgraving", hvem: "Oppdiktet liste, men slike ting er funnet i Kaupang i Vestfold" }], q: [
    [23, "Hvordan framstår vikingene i teksten til munken?", "Som farlige røvere", ["Som dyktige handelsfolk", "Som gode naboer", "Som fredelige bønder"], "Han sammenligner dem med ulver. «Hedninger» var et ord kristne brukte om dem som ikke var kristne."],
    [345, "Hva tyder vektene og myntene på?", "At vikingene også drev med handel", ["At vikingene aldri røvet noen", "At vikingene bodde i kirker", "At vikingene ikke kunne telle"], "Med vektskåler veide de sølv når de kjøpte og solgte."],
    [345, "Hvorfor skrev munkene mest om overfallene?", "Det var munkene som ble angrepet", ["De likte spennende historier", "De hadde aldri sett en viking", "De ville skryte av vikingene"], "Folk skriver om det som rammer dem selv. I klostrene ble historiene om overfallene fortalt videre i flere hundre år. Vikingene skrev lite selv."],
    [45, "Hvilken setning passer best når vi bruker **begge** kildene?", "Noen vikinger røvet, og mange drev handel", ["Alle vikinger var røvere", "Ingen vikinger var røvere", "Kildene er uenige, så vi vet ingenting"], "To kilder kan være ulike uten at én av dem lyver. De viser hver sin del."]] }
].map(s => ({ ...s, q: s.q.map(([g, sp, svar, feil, los]) => ({ g: String(g), sp, svar, feil, los })) }));
const KILDEORD = begreper(`
kilde # noe som gir oss informasjon
førstehåndskilde # fra en som var der selv
andrehåndskilde # fra en som har lest eller hørt om det
levning # en rest fra fortiden, som en ting eller et bygg # 2345
arkeolog # en som graver fram og undersøker spor fra fortiden
historiker # en som forsker på fortiden
arkiv # sted der gamle papirer og bilder blir tatt vare på
avsender # den som har laget kilden
muntlig # fortalt, ikke skrevet
fakta # noe som kan sjekkes
mening # det noen synes`);
const KILDESPM = lesQ(`
12 # Hva er en kilde i samfunnsfag? # Noe som gir oss informasjon # Bare gamle bøker|Bare nettsider|Et svar som alltid er sant # En kilde kan være en tekst, en ting, et bilde eller et menneske som forteller.
12 # Hvem kan fortelle deg mest om hvordan det var på skolen for femti år siden? # En som gikk på skolen da # En som begynner på skolen i år|En som jobber på en ny skole|En som har sett en film om skolen # Den som var der, er en førstehåndskilde. # Hvem var der selv?
123 # Du finner et gammelt bilde på loftet. Hvilket spørsmål bør du stille først? # Hvem tok bildet, og når? # Hvor dyr er rammen?|Er det pent nok til stua?|Hvem har fargelagt det? # Uten å vite hvem og når, er det vanskelig å bruke bildet som kilde.
234 # Arkeologene finner en søppelhaug fra jernalderen. Hvorfor blir de glade? # Avfallet viser hva folk spiste og brukte # De kan selge avfallet dyrt|Søppel er alltid lett å datere til en dag|Den viser hva folk drømte om # Bein, skall og ødelagte ting forteller om hverdagen. Det skrev nesten ingen ned.
345 # Et museum viser hvordan et vikinghus så ut inni. Hvor sikre kan vi være på fargene på veggene? # Ganske usikre, for farge blir sjelden bevart # Helt sikre, for det er på museum|Helt sikre, for vikinger likte rødt|Helt usikre, for ingen hus fra den tiden er funnet # Stolpehull og tepperester forteller noe. Resten må forskerne tenke seg til. # Hva blir borte når noe ligger tusen år i jorda?
45 # Hvorfor finnes det flest gamle tekster om konger og rike folk? # Det var de som kunne skrive eller få noe skrevet # De fattige hadde ikke noe interessant å si|Det bodde nesten bare rike folk før|Alle tekster om fattige ble brent # Å skrive var dyrt og for få. Derfor må vi bruke ting og graver for å finne ut om vanlige folk.
5 # En konge får laget en stor stein der det står at han er rettferdig og elsket av alle. Hva er steinen en sikker kilde til? # Hva kongen ville at folk skulle tro # At kongen var rettferdig|At alle elsket kongen|At steinhoggeren likte kongen # Steinen viser hvordan kongen ønsket å framstå. Om det var sant, må vi sjekke i andre kilder.
5 # To lærebøker fra to land forteller ulikt om den samme krigen. Hva kan grunnen være? # Hvert land legger vekt på sin egen side # Bare én av bøkene kan ha riktige årstall|Lærebøker inneholder aldri fakta|Krigen skjedde på to ulike tidspunkt # Begge kan ha riktige fakta, men velge ut forskjellige ting. Derfor er det lurt å lese mer enn én.
45 # Et bilde på nettet ser gammelt ut. Hvordan kan du best sjekke om det er ekte? # Finne ut hvor det først ble lagt ut, og av hvem # Se etter om det er brunt og flekkete|Telle hvor mange som har likt det og delt det|Spørre en venn om hen tror på det # Det er lett å gjøre et nytt bilde brunt, eller å lage et bilde med kunstig intelligens. Opphavet er viktigst.`);
const KI5 = {
  z: (n, r) => { const s = r.av(SAKER.filter(x => x.q.some(q => q.g.includes(n)))), q = r.av(s.q.filter(q => q.g.includes(n))); return { type: "valg", sp: q.sp, fig: `<div style="display:grid;gap:10px">${KS(...s.a)}${KS(...s.b)}</div>`, svar: q.svar, feil: q.feil, hint: "Les begge kildene en gang til. Hvem har laget dem, og hva ville de?", losning: q.los }; },
  s: KSLAG.s, v: KSLAG.v, f: KSLAG.f, t: KHAAND.s, u: KHAAND.f, q: spm(KILDESPM, "Hvem har laget kilden, når og hvorfor?"), b: KILDEORD.p, o: KILDEORD.o
};
femte({
  id: "sf5-kilder", kap: "Detektiv i fortiden", navn: "Kilder: Hvem var der?", ikon: "🔍", om: "Førstehånd, andrehånd og to historier om det samme.",
  forklar: () => [
    { t: "Ingen av oss har vært i steinalderen. Alt vi vet, kommer fra **kilder**: tekster, ting, bilder og mennesker som forteller.", f: F.tabell([["Slags kilde", "Eksempel"], ["Skriftlig", "et brev"], ["Muntlig", "bestemor forteller"], ["Gjenstand", "en steinøks"], ["Bilde", "en helleristning"]]) },
    { t: "En **førstehåndskilde** kommer fra en som var der selv. En **andrehåndskilde** er laget av en som har hørt eller lest om det. (Kilder som er laget til øving, er merket «oppdiktet».)", f: `<div style="display:grid;gap:10px">${KS("Hele gata lyste, og jeg løp!", { slag: "dagbok", hvem: "Anna, som så brannen", naar: "1893 (oppdiktet)" })}${KS("Brannen i 1893 var den største i byen.", { slag: "Fra en bok", hvem: "En forfatter", naar: "2010 (oppdiktet)" })}</div>` },
    { t: "Er førstehånd alltid best? Nei! Anna vet hvordan brannen føltes. Forfatteren har kanskje lest hundre kilder og vet mer om alt som skjedde. De er gode til **ulike ting**.", f: F.tabell([["Jeg vil vite …", "Beste kilde"], ["hvordan brannen føltes", "dagboka til Anna"], ["hvor mye som brant", "boka"]]) },
    { t: "Spør alltid: **Hvem** har laget kilden? **Når**? Og **hvorfor**? Et skipsselskap som selger billetter, skriver ikke at reisen er farlig.", f: KS("Kom til Amerika! God jord til alle!", { slag: "plakat", hvem: "Et dampskipsselskap", naar: "1882 (oppdiktet)" }) },
    { t: "Forteller to kilder ulikt om det samme, betyr det ikke at én lyver. De kan ha sett hver sin del. Let etter **flere kilder**, og se hva de er enige om.", f: F.flyt(["Les begge kildene", "Hva er de enige om?", "Hva er de uenige om, og hvorfor?", "Let etter en kilde til"]) },
    { t: "**Vanlig feil:** Å tro at noe er sant fordi det er gammelt, eller fordi det står i en bok. Også konger skrøt av seg selv for tusen år siden." }
  ],
  oppgave: blanding(["svztbqf", "svztubqz", "zzztuqos", "zzzztuqs", "zzzztuq"], KI5),
  rask: raskAv(`Bestemor forteller # Muntlig kilde
En steinøks # Gjenstand
Et gammelt brev # Skriftlig kilde
En helleristning # Bilde
Et sagn i bygda # Muntlig kilde
En mynt i jorda # Gjenstand
En lovbok # Skriftlig kilde
Et fotografi # Bilde
En dagbok # Skriftlig kilde
En leirkrukke # Gjenstand
Et maleri # Bilde
En joik mor lærte bort # Muntlig kilde`)
});

/* ---------- Fra jakt til jordbruk ---------- */
const LEVE = kurvene(["Jegere og sankere", "Bønder i yngre steinalder"], `
0 # Flytter etter dyra gjennom året # Dyra flytter seg, og da må jegerne følge etter.
0 # Bor i telt av skinn som er lette å ta med # Når man flytter ofte, må huset være lett.
0 # Spiser bær, nøtter, fisk og vilt # De spiste det naturen ga dem.
0 # Eier bare det de kan bære # Den som flytter mye, kan ikke ha mange tunge ting.
0 # Bor sammen i små grupper # Naturen ga ikke mat til så mange på ett sted.
0 # Lager pilspisser og fiskekroker av bein # Redskapene er laget for jakt og fiske.
0 # Må finne ny mat nesten hver dag # De hadde lite lager.
0 # Kjenner sporene til alle dyr i skogen # Den kunnskapen trengte de for å jakte. # 2345
0 # Vet hvilke ville planter som er giftige # Den som sanker mat, må kunne plantene godt. # 2345
0 # Venter ved elva når laksen kommer # De brukte stedene der maten var til hver årstid. # 345
1 # Sår korn om våren og høster om høsten # Åkeren må passes hele sommeren.
1 # Bor i samme hus hele året # Åkeren kan ikke flyttes, så da bygger man hus som varer.
1 # Lager store leirkrukker til korn # Tunge krukker passer for folk som ikke flytter.
1 # Holder sauer og geiter i et gjerde # Tamme dyr gir melk, ull og kjøtt.
1 # Maler korn til mel på en stein # Kvernsteinen gjør korn til mel.
1 # Har et lager med mat til vinteren # Korn kan tørkes og spares i mange måneder.
1 # Hogger ned trær for å lage åker # Åkeren trenger lys og plass.
1 # Lever flere sammen i en landsby # En åker kan gi mat til mange på et lite område.
1 # Vever klær av ull # Ulla kom fra sauene de holdt. # 2345
1 # Krangler om hvem som eier jorda # Når man har ryddet en åker, vil man beholde den. # 345
1 # Kan miste alt hvis kornet visner # Den som bare har én slags mat, er sårbar. # 345`, { sp: "Hvem levde slik?", en: x => x, alle: k => `Velg alt som passer for **${k.toLowerCase()}**.`, hint: "Hvem må flytte på seg, og hvem må bli på ett sted?" });
const FUNN = [["Jakt, fiske og sanking", ["en harpun av bein", "mange nøtteskall", "pilspisser av flint", "bein fra elg og bever", "skjell og fiskebein i en haug", "spor etter et lite telt", "en fiskekrok av bein", "en kniv av skifer", "et ildsted som ble brukt noen få uker"]], ["Jordbruk og husdyr", ["forkullet korn", "en sigd til å kutte korn med", "en stein til å male mel på", "bein fra sau og geit", "store leirkrukker", "stolpehull etter et langt hus", "spor etter pløying", "et vevlodd til å veve ull", "et gjerde rundt et lite jorde"]], ["Handel og håndverk i en by", ["mynter fra mange land", "en vektskål", "verkstedet til en gullsmed", "en havn med steinbrygge", "en gate med hus tett i tett", "en leirtavle med regnskap", "segl til å merke varer med", "en mur med port rundt husene"]]];
const VEKST = R(`
hvete # MO # Midtøsten # Vill hvete vokste i Den fruktbare halvmånen.
linser # MO # Midtøsten # Linser var blant de aller første plantene som ble dyrket.
sauer som husdyr # MO # Midtøsten # Sauer og geiter ble temmet i fjellene i Midtøsten.
ris # KI # Kina # Ris ble først dyrket ved den store elva Chang Jiang.
soyabønner # KI # Kina # Soya har vært dyrket i Øst-Asia i flere tusen år.
te # KI # Kina # Te ble drukket i Kina lenge før den kom til Europa.
mais # ME # Mexico # Folk i Mexico dyrket fram mais fra et lite vilt gress.
gresskar # ME # Mexico # Gresskar er en av de eldste matplantene i Amerika.
chili # ME # Mexico # Chili kom til resten av verden etter 1492.
poteter # AN # Andesfjellene # Folk i Andes har dyrket hundrevis av potetsorter.
lamaer som husdyr # AN # Andesfjellene # Lamaen bar varer og ga ull høyt oppe i fjellet.
kaffe # ET # Etiopia # Kaffebusken vokste vilt i Etiopia.
bananer # NG # Ny-Guinea # På Ny-Guinea dyrket folk bananer for flere tusen år siden.
sukkerrør # NG # Ny-Guinea # Sukkerrør spredte seg herfra til Asia og resten av verden.`);
const VSTED = { MO: ["Midtøsten", 34, 41], KI: ["Kina", 31, 111], ME: ["Mexico", 19, -99], AN: ["Andesfjellene", -13, -73], ET: ["Etiopia", 8, 38], NG: ["Ny-Guinea", -6, 143] };
FIG.folk = () => F.tabell([["Når", "Så mange levde på jorda (anslag)"], ["10 000 f.Kr.", "5 millioner"], ["År 1", "250 millioner"], ["1500", "500 millioner"], ["1800", "1 milliard"], ["2022", "8 milliarder"]]);
FIG.halvmaane = () => F.kart("midtosten", { elver: ["Eufrat", "Tigris", "Nilen"], tekst: [["Den fruktbare halvmånen", 37.6, 41, "gronn", 13]], utsnitt: [22, 25, 41, 55], linje: [{ p: [[31.3, 34.8], [33.5, 36], [36, 37], [37, 40], [36.3, 43], [34, 45], [31.5, 47]], farge: "gronn", pil: false }] });
const JORDORD = begreper(`
nomade # en som flytter fra sted til sted
bofast # bor på samme sted hele året
sigd # krum kniv til å høste korn med
husdyr # dyr som mennesker har temmet
å temme # å få ville dyr til å leve sammen med folk
avling # det du høster fra åkeren
overskudd # mer mat enn du trenger selv # 2345
arbeidsdeling # folk har ulike yrker og bytter med hverandre # 2345
kunstig vanning # å lede vann til åkeren gjennom kanaler # 2345
å sanke # å samle bær, nøtter og planter i naturen
ard # enkel plog som lager furer i jorda # 2345
Den fruktbare halvmånen # området i Midtøsten der jordbruket startet tidlig # 2345`);
const JORDSPM = lesQ(`
12 # Hva levde alle mennesker av før noen begynte å dyrke jorda? # Jakt, fiske og sanking # Handel i butikker|Å holde høns og griser|Å dyrke poteter # I det meste av historien har mennesker jaktet, fisket og samlet mat i naturen. #  # 🏹
12 # Hvilket dyr var det første mennesker temmet? # Hunden # Katten|Kua|Hesten # Hunden kommer fra ulven. Den ble temmet av jegere, lenge før jordbruket. # Hvem kunne hjelpe til på jakt?
12 # Hva måtte bøndene gjøre når de hadde sådd korn? # Bli boende ved åkeren # Reise bort til neste sommer|Spise kornet med en gang|Flytte åkeren med seg # Åkeren må passes mot dyr og ugress helt til høsten. #  # 🌾
23 # I hvilket område startet jordbruket for rundt 12 000 år siden? # Den fruktbare halvmånen # Slettene på Østlandet|Regnskogen i Sør-Amerika|Øyene i Stillehavet # I Midtøsten vokste det vill hvete og bygg, og der levde ville sauer og geiter. # Hvor vokste det ville kornsorter?
23 # Hvorfor kunne bønder ha mange tunge leirkrukker, når jegere hadde få? # Bønder flyttet ikke rundt # Jegere likte ikke mat i krukker|Leire fantes bare på gårder|Krukker var et tegn for konger # Den som flytter ofte, vil ha lette ting som ikke knuser.
234 # Hva er et overskudd av mat? # Mer mat enn man trenger selv # Mat som er blitt dårlig|Mat som mangler salt|Mat som bare barn får # Overskudd kan lagres, byttes bort eller gis til noen som gjør en annen jobb. # Tenk på hva det betyr å ha noe til overs.
234 # Hva skjedde da noen gårder fikk mer mat enn de trengte? # Noen kunne leve av andre yrker # Alle sluttet å dyrke jorda|Folk begynte å jakte igjen|Dyra ble ville på nytt # Når bonden har mat til flere, kan andre bli pottemakere, smeder eller prester. # Måtte alle jobbe på åkeren da?
34 # De første bøndene var ofte lavere og sykere enn jegerne. Hva kan forklare det? # De spiste ensidig og bodde tett # De jobbet mindre og ble svake i musklene|De bodde for langt fra sola|Korn er giftig for mennesker # Skjeletter viser dette. Jegerne spiste mange slags mat. Bøndene levde mest av korn, og sykdom spredte seg lett i landsbyen. # Tenk på hva de spiste, og på hvor mange som bodde sammen.
34 # Hvis livet som bonde var hardt, hvorfor fortsatte folk med det? # Åkeren ga mat til mange flere # Det var forbudt å jakte|Alle ville ha tamme dyr til kos|Det regnet bare på åkrene # Et lite område med åker kan gi mat til mange flere mennesker enn samme område med skog. Da ble det snart for mange til å leve av jakt. # Hva gir mest mat: en åker eller et like stort stykke skog?
345 # Se på tabellen. Hvor mange ganger så mange mennesker levde det i år 1 som i 10 000 f.Kr.? # Rundt 50 ganger så mange # Rundt dobbelt så mange|Rundt 5 ganger så mange|Like mange # 250 millioner delt på 5 millioner er 50. Tallene er anslag, for ingen telte folk den gangen. Men forskerne er enige om at jordbruket ga mat til mange flere. # Hvor mange ganger går 5 opp i 250? # folk
345 # Se på tabellen. Mellom hvilke to årstall økte folketallet med flest mennesker? # 1800 og 2022 # 10 000 f.Kr. og år 1|År 1 og 1500|1500 og 1800 # Fra 1 til 8 milliarder er 7 milliarder flere. Nye maskiner, kunstgjødsel og medisiner er viktige grunner. # Regn ut forskjellen mellom radene. # folk
345 # Se på tabellen. Omtrent hvor lang tid tok det før folketallet ble doblet fra 250 til 500 millioner? # Rundt 1500 år # Rundt 100 år|Rundt 300 år|Rundt 10 000 år # Tabellen viser 250 millioner i år 1 og 500 millioner i 1500. # Finn de to tallene i tabellen. # folk
45 # Jordbruket startet flere steder i verden uten at folk kjente til hverandre. Hvordan vet vi det? # De temmet helt ulike planter # De skrev brev om det|De hadde de samme krukkene|De tegnet kart over hele jorda # I Midtøsten var det hvete, i Kina ris og i Mexico mais. Hadde de lært det av hverandre, ville plantene vært de samme. # Hvilke planter begynte de med i Midtøsten, Kina og Mexico?
45 # De første sporene av jordbruk i Norge er rundt 6000 år gamle. Hvorfor kom jordbruket så mye senere hit enn til Midtøsten? # Kunnskapen spredte seg sakte nordover # Det bodde ingen i Norge før da|Bøndene gikk alltid først mot sør|Norge hadde forbud mot korn # Folk bodde her og jaktet i mange tusen år før det. Korn og husdyr måtte fraktes hit, og plantene måtte tåle kulde. # Hvor langt er det fra Midtøsten til Norge?
45 # Hvordan førte jordbruket til større forskjell på rik og fattig? # Noen fikk mer jord og større lager enn andre # Alle fikk nøyaktig like stor åker|Jegerne tok betalt av alle som ville jakte i skogen|Korn ble delt likt mellom alle # Jegere eide lite. Med jordbruket kunne noen samle mye og bestemme over andre. # Hva kunne en bonde eie og spare, som en jeger ikke kunne?
5 # Samer som driver med rein, flytter med dyra mellom vinterbeite og sommerbeite. Hvordan skiller det seg fra jegerne i steinalderen? # Reinen er tam og har eiere # Steinalderjegerne brukte snøscooter|Reindrift er å sanke bær|Reinen flytter seg aldri # Jegere følger ville dyr. I reindrift er dyra tamme og merket. Reindrift er et moderne yrke, og de fleste samer jobber med andre ting. # Hvem eier reinen, og hvem eide dyra som jegerne jaktet på?
5 # En forsker sier: «Jordbruket er den største forandringen i menneskets historie.» Hvilket argument støtter henne best? # Uten jordbruk hadde vi ikke hatt byer # Korn smaker bedre enn fisk|Bønder var høyere enn jegere|Alle mennesker ble friskere av å dyrke korn # Byer kan bare finnes når noen dyrker mat til dem som ikke er bønder. Slik ble skoler, skrift og konger mulig. # Hva ville manglet i dag hvis ingen dyrket mat?
5 # I dag jobber bare noen få prosent i Norge med jordbruk, men de lager mat til mange. Hva har gjort det mulig? # Traktorer, maskiner og kunstgjødsel # At nordmenn spiser mye mindre|At åkrene er blitt varmere enn før|At barna gjør arbeidet # Før trengtes nesten alle på gården. Med maskiner kan én bonde gjøre jobben til mange. Da flyttet folk til byene. # Hva har en bonde i dag, som en bonde i steinalderen ikke hadde?
4 # Hva er en viktig forskjell på vill hvete og hveten bøndene dyrket fram? # Den dyrkede har større korn # Den dyrkede vokser bare i vann|Den ville er lagd i en fabrikk|Den ville kan ikke spises # Bøndene sådde kornene fra de beste plantene, år etter år. Slik forandret planten seg litt etter litt. # Hvilke korn ville du spart på og sådd året etter?`);
const JORDREK = rekkene(`
123 # Hvordan ble kornet til brød? Sett i rekkefølge. # Bonden sår kornet om våren|Kornet blir høstet med sigd|Kornet blir malt til mel|Melet blir til deig og stekt # Hva må gjøres om våren?
234 # Hvordan førte jordbruket til de første byene? Sett i rekkefølge. # Folk begynner å dyrke korn|De blir boende på ett sted|Åkrene gir mer mat enn de trenger|Noen får andre yrker enn bonde|Landsbyen vokser til en by # Først må noen begynne å dyrke.
345 # Hvordan kan ulven ha blitt til hund? Sett i rekkefølge. # Ville ulver kommer nær leiren for å finne matrester|De minst redde ulvene får være i nærheten|Valpene deres blir vant til mennesker|Etter mange generasjoner er de blitt hunder # Det begynner med ville ulver.
345 # Hva kan skje når avlingen svikter? Sett årsak og virkning i rekkefølge. # Det kommer nesten ikke regn|Kornet tørker bort|Lageret blir tomt før vinteren er over|Folk må flytte for å finne mat # Begynn med været.
45 # Hvordan ble jordbruket forandret av maskiner? Sett i rekkefølge. # Traktoren kommer til gårdene|Færre folk trengs på hver gård|Mange unge mangler arbeid på bygda|De flytter til byen og får jobb der # Hva kom først, maskinen eller flyttingen?`);
const JO = {
  g: (n, r) => { const i = r.hel(0, n < 3 ? 1 : 2), [svar, l] = FUNN[i], t = r.trekk(l, n < 4 ? 3 : 2), blandet = n > 3 ? r.trekk(FUNN[i ? 0 : 1][1].filter(x => /bein fra elg|nøtteskall|sau og geit/.test(x)), 1) : []; return { type: "valg", sp: n > 3 ? "Arkeologene har gravd ut en boplass. Hva levde folk **mest** av?" : "Arkeologene har gravd ut en boplass. Hva levde folk av?", fig: F.ark(r.bland([...t, ...blandet]).map(x => "• " + stor1(x)).join("\n"), { tittel: "Funnliste", farge: "oransje" }), valg: FUNN.map(x => x[0]), svar, hint: "Hva ble hver ting brukt til?", losning: `${stor1(og(t))} tyder på **${svar.toLowerCase()}**.${blandet.length ? ` Ett funn (${blandet[0]}) peker en annen vei, men mange levde av litt av hvert. Vi går etter det som er flest.` : ""}` }; },
  k: (n, r) => { const [v, k, sted, los] = r.av(VEKST), l = [k, ...r.trekk(Object.keys(VSTED).filter(x => x !== k), n < 3 ? 3 : 5)]; if (r.sjanse(.3)) return { type: "valg", sp: `Hvor i verden begynte folk med **${v}**?`, svar: sted, feil: r.trekk(Object.values(VSTED).map(x => x[0]).filter(x => x !== sted), 3), hint: "Tenk på hvor maten er vanlig i dag. Det er ofte et godt spor, men ikke alltid.", losning: los }; return { type: "kart", kart: "verden", sp: `Trykk på området der folk først begynte med **${v}**.`, punkt: r.bland(l).map(x => VSTED[x]), svar: sted, hint: `Det var i ${sted.replace("Andesfjellene", "fjellene i Sør-Amerika").replace("Midtøsten", "området ved Eufrat og Tigris").replace("Kina", "Øst-Asia").replace("Mexico", "landet rett sør for USA").replace("Etiopia", "Øst-Afrika").replace("Ny-Guinea", "øyriket nord for Australia")}.`, losning: { t: los, f: F.kart("verden", { punkt: [VSTED[k]] }) } }; },
  p: (n, r) => { const l = []; for (const x of r.bland(VEKST)) if (!l.some(y => y[1] === x[1]) && l.length < (n < 4 ? 3 : 5)) l.push(x); return { type: "par", sp: "Hvor kommer det fra?", par: l.map(x => [stor1(x[0]), x[2]]), hint: "Tenk på hvor maten er vanlig i dag. Ta dem du er sikker på først.", losning: l.map(x => x[3]).join(" ") }; },
  s: LEVE.s, a: LEVE.f, q: spm(JORDSPM, "Hva blir annerledes når man ikke lenger flytter?"), r: JORDREK, b: JORDORD.p, o: JORDORD.o
};
JO.k = (g => (n, r) => { const o = g(n, r); return o.type === "kart" && o.punkt.length < 3 ? g(n, r) : o; })(JO.k);
femte({
  id: "sf5-jordbruk", kap: "De første bøndene og byene", navn: "Fra jakt til jordbruk", ikon: "🌾", om: "Da mennesker ble bønder, ble nesten alt annerledes.",
  forklar: () => [
    { t: "I mesteparten av historien var alle mennesker **jegere og sankere**. De jaktet, fisket og samlet bær og nøtter. Når maten tok slutt ett sted, flyttet de.", f: em("🦌🐟🍓🌰") },
    { t: "For rundt 12 000 år siden begynte noen i **Midtøsten** å så korn med vilje. Der vokste det vill hvete, og der levde ville sauer og geiter. Området kalles Den fruktbare halvmånen.", f: FIG.halvmaane() },
    { t: "Hvorfor var det så viktig? En åker kan ikke flyttes. Da måtte folk **bo fast**. Og åkeren kunne gi mer mat enn familien spiste. Se hva det førte til:", f: F.flyt(["Folk dyrker korn og bor fast", "Maten gir overskudd", "Noen kan bli smed, pottemaker eller prest", "Landsbyer vokser til byer"]) },
    { t: "Det skjedde flere steder i verden, uten at folk visste om hverandre. I Kina var det ris, i Mexico mais og i Andes poteter.", f: F.kart("verden", { punkt: [["Hvete", 34, 41, "rod", "v"], ["Ris", 31, 111, "gronn"], ["Mais", 19, -99, "oransje"], ["Poteter", -13, -73, "lilla", "v"]] }) },
    { t: "Alt ble ikke bedre. Bøndene jobbet hardt, spiste mindre variert og ble lettere syke. Men de ble **mange flere** enn jegerne.", f: F.tabell([["Fordeler", "Ulemper"], ["mat til mange", "mye hardt arbeid"], ["lager til vinteren", "sult hvis avlingen svikter"], ["nye yrker", "større forskjell på folk"]]) },
    { t: "**Vanlig feil:** Å tro at alle ble bønder på en gang. Forandringen tok tusenvis av år. Til Norge kom jordbruket først for rundt 6000 år siden, og lenge levde folk av både jakt, fiske og åker." }
  ],
  oppgave: blanding(["ssagkbrq", "sagkboqrp", "sgkbqqrpa", "gkqqqrpos", "gqqqqrpo"], JO),
  rask: raskAv(`Hvete kom først fra # Midtøsten
Ris kom først fra # Kina
Mais kom først fra # Mexico
Poteter kom først fra # Andes
Kaffe kom først fra # Etiopia
Krum kniv til korn # Sigd
Samle bær og nøtter # Sanke
Flytter rundt # Nomade
Bor på ett sted # Bofast
Det første tamme dyret # Hund
Mer mat enn man trenger # Overskudd
En enkel plog # Ard
Det du høster # Avling`)
});

/* ---------- Mesopotamia og Egypt ---------- */
// Egyptiske talltegn: strek = 1, bue = 10, spiral = 100, lotus = 1000
const tegn1 = (x, y, h) => `<line x1="${x}" x2="${x}" y1="${y - 26}" y2="${y}" stroke="${FARGE.ink}" stroke-width="5" stroke-linecap="round"/>`;
const tegn10 = (x, y) => `<path d="M${x - 10} ${y}V${y - 14}a10 10 0 0 1 20 0V${y}" fill="none" stroke="${FARGE.bla}" stroke-width="5" stroke-linecap="round"/>`;
const tegn100 = (x, y) => `<path d="M${x + 11} ${y}C${x + 15} ${y - 14} ${x + 9} ${y - 27} ${x - 1} ${y - 26}C${x - 11} ${y - 25} ${x - 12} ${y - 12} ${x - 3} ${y - 10}C${x + 4} ${y - 9} ${x + 5} ${y - 18} ${x - 1} ${y - 18}" fill="none" stroke="${FARGE.rod}" stroke-width="4.500" stroke-linecap="round"/>`;
const tegn1000 = (x, y) => `<path d="M${x} ${y}V${y - 13}M${x - 11} ${y}H${x + 11}" stroke="${FARGE.gronn}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M${x} ${y - 11}C${x - 14} ${y - 14} ${x - 13} ${y - 24} ${x - 11} ${y - 29}L${x - 4} ${y - 22}L${x} ${y - 31}L${x + 4} ${y - 22}L${x + 11} ${y - 29}C${x + 13} ${y - 24} ${x + 14} ${y - 14} ${x} ${y - 11}Z" fill="${FARGE.gronn}"/>`;
const egyptisk = (v, { d = -9 } = {}) => { let x = 10, ut = "", nr = 0; const mest = Math.max(...String(v).split("").map(Number)), R1 = mest > 5 ? 3 : mest > 3 ? 2 : 1, s = String(v).padStart(4, "0").split("").map(Number), B = [30, 34, 29, 14]; [tegn1000, tegn100, tegn10, tegn1].forEach((g, i) => { const a = s[i]; if (!a) return; const rader = a > 5 ? 3 : a > 3 ? 2 : 1, per = Math.ceil(a / rader); for (let j = 0; j < a; j++) { const t = g(x + B[i] / 2 + (j % per) * B[i], 36 + Math.floor(j / per) * 36 + (R1 - rader) * 18); ut += d < 0 ? t : A.vis(t, d + nr * .2); nr++; } x += per * B[i] + 14; }); return F.svg(x, 14 + R1 * 36, ut, { maks: Math.max(150, x * 1.35) }); };
const EGNOKKEL = () => { const k = [[tegn1, "1"], [tegn10, "10"], [tegn100, "100"], [tegn1000, "1000"]]; return F.svg(340, 84, k.map(([g, t], i) => `<rect x="${4 + i * 84}" y="3" width="78" height="76" rx="12" fill="var(--felt)" stroke="var(--kant)" stroke-width="2"/>` + g(43 + i * 84, 42) + F.tx(43 + i * 84, 68, t, { s: 18 })).join(""), { maks: 400 }); };
const ELVEFOLK = kurvene(["Egypt", "Mesopotamia", "Begge"], `
0 # Skrev med hieroglyfer # Hieroglyfer er små bilder og tegn. Mesopotamia hadde kileskrift.
0 # Bygde pyramider som graver for kongen # Den største er Kheopspyramiden i Giza.
0 # Kongen ble kalt farao # Farao ble regnet som en gud på jorda.
0 # Skrev på papyrus # Papyrus ble laget av en plante som vokste ved Nilen.
0 # Lagde mumier # De ville bevare kroppen til livet etter døden.
0 # Fikk nytt slam på åkrene når elva flommet hver sommer # Nilen flommet på nesten samme tid hvert år. # 2345
0 # Hadde ørken på begge sider som beskyttet landet # Ørkenen gjorde det vanskelig å angripe. # 345
1 # Skrev med kileskrift # Tegnene ble trykket inn i våt leire med et siv.
1 # Skrev på leirtavler # Leire var det mest av. Stein og tre var det lite av.
1 # Lå mellom Eufrat og Tigris # Navnet betyr landet mellom elvene.
1 # Hadde byen Babylon # Babylon lå ved Eufrat, i dagens Irak.
1 # Hadde kong Hammurabi og de berømte lovene hans # Hammurabi styrte fra Babylon.
1 # Bygde trappetårn med tempel på toppen # Trappetårnet heter ziggurat. # 2345
1 # Brukte et tallsystem bygd på 60 # Vi har det igjen i klokka: 60 sekunder og 60 minutter. # 345
2 # Ledet vann til åkrene gjennom kanaler # Begge steder regnet det lite, så vannet måtte hentes fra elva.
2 # Dyrket mye korn # Elvene ga vann og god jord.
2 # Hadde egne folk som levde av å skrive # Skriverne holdt orden på varer og skatt.
2 # Trodde på mange guder # De hadde guder for blant annet sola og krigen.
2 # Hadde slaver # Mange ble slaver etter krig eller gjeld. # 2345
2 # Samlet inn korn som skatt # Kornet ga mat til soldater, håndverkere og prester. # 345`, { sp: "Hvor passer det?", en: t => `Hvor passer dette?\n\n«${t}»`, alle: k => k === "Begge" ? "Velg alt som passer for **både** Egypt og Mesopotamia." : `Velg alt som bare passer for **${k}**.`, hint: "Egypt lå ved Nilen. Mesopotamia lå mellom Eufrat og Tigris." });
const ELVEORD = begreper(`
farao # kongen i det gamle Egypt
hieroglyfer # skrifttegnene i det gamle Egypt
kileskrift # tegn som ble trykket inn i leire
papyrus # noe å skrive på, laget av en plante
ziggurat # trappetårn med tempel på toppen # 2345
mumie # en død kropp som er bevart
sivilisasjon # stort samfunn med byer, skrift og lover # 2345
skriver # en som levde av å skrive og regne
slam # våt og næringsrik jord som elva legger fra seg
Mesopotamia # landet mellom elvene
bystat # en by som styrer seg selv og landet rundt # 345
Rosettasteinen # hjalp forskere å lese hieroglyfer # 2345`);
const HAMM = ["«Hvis en mann er for lat til å stelle demningen sin, og vannet ødelegger naboens åker, skal han betale for kornet som gikk tapt.»", "«Hvis en dommer dømmer og siden endrer dommen, skal han betale tolv ganger summen og aldri mer få være dommer.»", "«Den som slår ut øyet på en fri mann, skal selv miste øyet. Slår han ut øyet på en slave, skal han betale med sølv.»"];
HAMM.forEach((t, i) => { FIG["lov" + i] = () => F.kilde(t, { slag: "lov", hvem: "Hammurabi av Babylon, gjenfortalt", naar: "rundt 1750 f.Kr." }); });
FIG.elver = () => F.kart("midtosten", { elver: ["Eufrat", "Tigris", "Nilen"], utsnitt: [22, 26, 38, 50], tekst: [["Nilen", 26.6, 30.2], ["Eufrat", 32.4, 42], ["Tigris", 36.6, 45.2], ["Egypt", 28.6, 28.6, "ink", 14], ["Mesopotamia", 34.6, 41.4, "ink", 14]] });
FIG.rosetta = () => F.tabell([["Rosettasteinen"], ["hieroglyfer (ingen kunne lese dem)"], ["demotisk (egyptisk hverdagsskrift)"], ["gresk (den kunne forskerne lese)"]]);
const ELVESPM = lesQ(`
12 # Hvilken elv var livsviktig for det gamle Egypt? # Nilen # Donau|Tigris ~ Tigris renner gjennom Mesopotamia.|Amazonas # Nilen ga vann, fisk, god jord og en vei for båter, midt i ørkenen.
12 # Hva betyr navnet Mesopotamia? # Landet mellom elvene # Byen ved havet|Folket i ørkenen|Landet med pyramidene # De to elvene er Eufrat og Tigris. Mesteparten av området ligger i dagens Irak. # Se for deg kartet. Hva har landet på hver side?
12 # Hva ble pyramidene i Giza brukt til? # Graver for faraoer # Lager for korn|Skoler for skrivere|Utkikkstårn mot fiender # Egypterne trodde at farao levde videre etter døden, og graven skulle beskytte ham. # Hva trodde egypterne at skjedde med farao etter døden? # 🔺
23 # Hvorfor vokste de første store byene fram ved elver? # Der var det vann til åkrene # Der var det best utsikt|Der var det aldri krig|Der var det mest regn # I Egypt og Mesopotamia regnet det lite. Med vann fra elva kunne bøndene dyrke mat til en hel by.
23 # Hva ble de første skrifttegnene i Mesopotamia mest brukt til? # Å holde orden på korn og dyr # Å skrive spennende fortellinger|Å sende brev til Norge|Å lage navn på barna # De eldste leirtavlene er mest lister og regnskap. Fortellingene kom senere. # Hva trenger man å huske når mange leverer varer?
234 # Hva skjedde når Nilen flommet over hver sommer? # Åkrene fikk nytt, næringsrikt slam # Alle byene ble ødelagt og måtte bygges på nytt|Pyramidene fløt bort|Elva tørket helt ut # Flommen var stort sett god. Når vannet trakk seg tilbake, lå det igjen svart og fruktbar jord. # Hva legger en flom igjen på bakken?
234 # Forskere fant en stein med samme tekst på tre måter. Hvorfor ble Rosettasteinen så viktig? # De kunne gresk og kunne sammenligne # Den var laget av rent gull|Den var den tyngste steinen i Egypt|Den viste vei til en skatt # Ved å sammenligne den greske teksten med hieroglyfene klarte de å løse koden i 1822. # Hva kan du gjøre når den samme teksten også står på et språk du kan? # rosetta
345 # Hva forteller loven om livet i Babylon? # At det var kanaler og demninger mellom åkrene # At det regnet så mye at ingen dyrket korn|At folk aldri hadde naboer|At bare kongen dyrket jorda # Loven snakker om en demning og en åker. Da vet vi at folk ledet vann til jorda, og at de måtte samarbeide. # Hva måtte finnes der for at noen skulle trenge en slik lov? # lov0
345 # Hvorfor er denne loven lurt laget? # Den får alle til å passe på demningen # Den gjør at det regner mer|Den gir korn til dem som er for late til å jobbe|Den sørger for at ingen eier noe # Én lat bonde kunne ødelegge for alle. Når man må betale, passer man bedre på. # Hva ville du gjort hvis du måtte betale for skaden? # lov0
345 # Hvem handler denne loven om? # Dommerne # Bøndene|Barna|Slavene # Dommere måtte være til å stole på. Fikk de lov til å ombestemme seg etterpå, kunne noen betale dem for det. # Let etter yrket som er nevnt i loven. # lov1
45 # Hva viser loven om samfunnet på Hammurabis tid? # Folk var ikke like mye verdt for loven # Alle ble behandlet helt likt|Slaver hadde bedre vern enn frie menn|Sølv var det samme som korn # Straffen var mindre når offeret var slave. I dag skal loven være lik for alle. #  # lov2
45 # Hammurabi fikk lovene hogd i en stor stein som alle kunne se. Hva var bra med det? # Ingen kunne endre lovene i hemmelighet # Alle i byen kunne lese alt som sto der|Steinen gjorde lovene rettferdige|Da trengte de ikke dommere lenger # Når lovene er skrevet ned, er de de samme fra dag til dag. Men de fleste kunne ikke lese, og lovene var strenge. # Tenk deg at bare kongen visste hva som sto i loven.
345 # Hvorfor trengte de skrivere i Egypt? # Noen måtte holde orden på skatt og lager # Alle måtte skrive dagbok om livet sitt hver kveld|Farao likte ikke å snakke høyt|Det var for mange barn på skolen # Et stort rike trenger oversikt. Skriverne noterte hvor mye korn hver bonde ga. # Hvem kan huske hvor mye korn hver eneste bonde har gitt?
45 # Egypt manglet gode trær til skip. De hentet sedertre fra Libanon. Hva kaller vi det? # Handel mellom land # Kunstig vanning|Arbeidsdeling i en familie|Folkevandring # Egypterne ga blant annet papyrus, gull og korn. Med varene fulgte også nye ideer. # De ga noe og fikk noe tilbake.
45 # Vi har 60 minutter i en time og 360 grader i en sirkel. Hvor kommer det fra? # Mesopotamia, der de telte med 60 # Norge, der vikingene telte med 60|Egypt, der de telte med 60|Kina, der de telte med 12 # Babylonerne brukte et tallsystem med 60. Tallet er praktisk, for det kan deles på 2, 3, 4, 5 og 6. # Det kommer fra et av de eldste samfunnene med skrift.
5 # I dag er det en stor demning i Nilen ved Aswan, og flommen kommer ikke lenger. Hva har blitt en ulempe for bøndene? # De får ikke nytt slam og må bruke gjødsel # De får for mye slam på åkrene|De har mistet all strømmen til pumpene sine|De må flytte til Mesopotamia # Demningen gir strøm og jevnt med vann. Men slammet blir liggende bak demningen. # Hva la flommen igjen på åkrene før?
5 # Hva har de første sivilisasjonene i Egypt, Mesopotamia, Indusdalen og Kina til felles? # De vokste fram ved store elver # De ble startet av samme konge|De brukte det samme alfabetet|De lå ved Middelhavet # Nilen, Eufrat og Tigris, Indus og Huang He ga vann og god jord til mange mennesker. # Tenk på Nilen, Eufrat og Tigris.
5 # Hvorfor kunne ikke Kheopspyramiden vært bygd av et lite folk med jegere? # Den krevde mat og ledelse til tusenvis av arbeidere # Jegere var for lave til å løfte stein|Jegere hadde ikke lov til å bygge noe som var så høyt|Pyramider kan bare bygges av bønder # Noen måtte dyrke maten, noen måtte planlegge, og noen måtte lede arbeidet. Det klarer bare et stort og organisert samfunn. # Hvem skulle gi mat til alle som bygde?
34 # Hvem jobbet på pyramidene, etter det arkeologene har funnet ut? # Arbeidere som bodde i egne landsbyer # Fanger som var hentet fra Hellas og Roma|Romvesener med store maskiner|Farao og familien hans # Ved Giza er det funnet bakerier, senger og gravene til arbeiderne. Mange var trolig bønder som jobbet der når åkrene sto under vann. # Ved pyramidene er det funnet både hus og bakerier.`);
const ELVEREK = rekkene(`
123 # Hva skjedde ved Nilen gjennom året? Sett i rekkefølge fra flommen. # Nilen flommer over åkrene|Vannet synker og slammet ligger igjen|Bøndene sår korn i den våte jorda|Kornet blir høstet # Vannet må synke før bonden kan så.
234 # Hvordan lagde skriveren i Mesopotamia en leirtavle? Sett i rekkefølge. # Skriveren former en tavle av våt leire|Han trykker inn tegn med et siv|Tavla tørker og blir hard|Tavla blir lagt i arkivet # Når er leira myk nok til å skrive i?
234 # Slik var samfunnet i Egypt ordnet. Sett dem som hadde mest makt, øverst. # Farao|Prester og høye embetsmenn|Skrivere|Håndverkere|Slaver # Hvem bestemte over alle? # Farao hadde mest makt. Under kom presten og embetsmannen, så skriveren, så håndverkeren. Slavene hadde minst. Bøndene, som det var flest av, hadde også lite makt.
345 # Hvordan ble de første byene til? Sett årsak og virkning i rekkefølge. # Bøndene graver kanaler fra elva|Åkrene gir mer korn enn før|Noen slipper å være bønder|Flere yrker samler seg i en by|Byen trenger lover og skrivere # Alt begynner med vannet.
345 # Hvordan ble hieroglyfene forstått igjen? Sett i rekkefølge. # Folk slutter å bruke hieroglyfer|I mange hundre år kan ingen lese dem|Soldater finner Rosettasteinen i 1799|En forsker sammenligner tegnene med gresk|Hieroglyfene kan leses igjen # Først måtte de bli glemt.`);
const EL = {
  t: (n, r) => { const v = n < 2 ? 10 * r.hel(1, 5) + r.hel(1, 6) : n < 3 ? 10 * r.hel(2, 9) + r.hel(1, 9) : n < 4 ? 100 * r.hel(1, 5) + 10 * r.hel(0, 7) + r.hel(1, 9) : 1000 * r.hel(1, 3) + 100 * r.hel(0, 6) + 10 * r.hel(0, 7) + r.hel(0, 9), f = String(v).padStart(4, "0").split("").map(Number), ord = ["lotus", "spiraler", "buer", "streker"]; if (n > 1 && r.sjanse(.4)) { const g = [...new Set([v + 10, v - 10, v + (n > 2 ? 100 : 1), +String(v).split("").reverse().join("")])].filter(x => x > 0 && x !== v && x < 4000 && String(x).length <= 4); return { type: "valg", sp: `En skriver i Egypt skal skrive tallet **${tall(v)}**. Hvilken er riktig?\n\nStrek = 1, bue = 10${n > 2 ? ", spiral = 100" : ""}${n > 3 ? ", lotus = 1000" : ""}.`, svar: { f: egyptisk(v) }, feil: g.slice(0, 3).map(x => ({ f: egyptisk(x) })), hint: "Del tallet i tusener, hundrere, tiere og enere først.", losning: { t: `${tall(v)} er ${f.map((a, i) => a ? `${a} ${["tusen", "hundre", "tiere", "enere"][i]}` : "").filter(Boolean).join(", ")}.`, f: egyptisk(v, { d: .2 }) } }; } return { type: "tall", sp: "Hvilket tall har skriveren skrevet?", fig: `<div>${EGNOKKEL()}${egyptisk(v)}</div>`, svar: v, hint: "Tell hvor mange det er av hvert tegn.", losning: `${f.map((a, i) => a ? `${a} ${a === 1 ? ["lotus", "spiral", "bue", "strek"][i] : ord[i]} er ${tall(a * [1000, 100, 10, 1][i])}` : "").filter(Boolean).join(", ")}. Til sammen er det ${tall(v)}.` }; },
  k: (n, r) => { const P = [["Kairo", 30.04, 31.24, "Ved Kairo står pyramidene i Giza."], ["Theben", 25.7, 32.64, "Theben lå langt sør ved Nilen. Der er Kongenes dal."], ["Babylon", 32.54, 44.42, "Babylon lå ved Eufrat, i dagens Irak. Her styrte Hammurabi."], ["Ur", 30.96, 46.1, "Ur var en by lengst sør i Mesopotamia, nær havet."], ["Jerusalem", 31.78, 35.22, "Jerusalem ligger mellom Egypt og Mesopotamia."], ["Ninive", 36.36, 43.15, "Ninive lå ved Tigris, langt nord i Mesopotamia."]], sp = { Kairo: "stedet der de store pyramidene i Giza står", Theben: "byen Theben, langt sør ved Nilen", Babylon: "Hammurabis by, ved Eufrat", Ur: "byen Ur, lengst sør i Mesopotamia", Ninive: "byen Ninive, ved Tigris langt nord" }, s = r.av(P.filter(x => sp[x[0]] && (n > 2 || !["Theben", "Ninive"].includes(x[0])))), andre = r.trekk(P.filter(x => x !== s && !(["Ur", "Babylon"].includes(x[0]) && ["Ur", "Babylon"].includes(s[0]))), 4).filter((x, i, l) => !(x[0] === "Ur" && l.some(y => y[0] === "Babylon"))); return { type: "kart", kart: "midtosten", sp: `Trykk på ${sp[s[0]]}.`, punkt: r.bland([s, ...andre]).map(x => x.slice(0, 3)), svar: s[0], elver: ["Nilen", "Eufrat", "Tigris"], utsnitt: [22, 25, 39, 51], hint: "Nilen er elva i vest. Eufrat og Tigris er de to elvene i øst, og Tigris ligger lengst øst.", losning: { t: s[3], f: F.kart("midtosten", { elver: ["Nilen", "Eufrat", "Tigris"], punkt: [s.slice(0, 3)], utsnitt: [22, 25, 39, 51] }) } }; },
  e: (n, r) => { const [k, t, f] = r.av([["Nilen", "Nilen renner nordover gjennom Egypt og ut i Middelhavet.", ["Eufrat", "Tigris", "Donau"]], ["Eufrat", "Eufrat er elva i vest av de to i Mesopotamia. Den renner gjennom Syria og Irak.", ["Tigris", "Nilen", "Jordan"]], ["Tigris", "Tigris er elva i øst av de to i Mesopotamia. Bagdad ligger ved Tigris.", ["Eufrat", "Nilen", "Jordan"]]]); return { type: "valg", sp: "Hvilken elv er tegnet på kartet?", fig: F.kart("midtosten", { elver: [k], d: -9, utsnitt: [20, 25, 39, 51] }), svar: k, feil: f, hint: "Huskeregel: **T**igris ligger lengst mot soloppgangen, i øst.", losning: { t, f: FIG.elver() } }; },
  s: ELVEFOLK.s, v: ELVEFOLK.v, a: ELVEFOLK.f, q: spm(ELVESPM, "Tenk på hva elva ga folk."), r: ELVEREK, b: ELVEORD.p, o: ELVEORD.o
};
femte({
  id: "sf5-elver", kap: "De første bøndene og byene", navn: "Mesopotamia og Egypt", ikon: "🐪", om: "Byer, skrift, lover og pyramider ved de store elvene.",
  forklar: () => [
    { t: "For over 5000 år siden vokste de første store byene fram ved elver. **Mesopotamia** lå mellom Eufrat og Tigris. **Egypt** lå langs Nilen.", f: FIG.elver() },
    { t: "Hvorfor ved elver? Det regnet nesten ikke. Med vann fra elva kunne bøndene dyrke så mye at det ble mat til en hel by.", f: F.flyt(["Bøndene leder vann til åkrene", "Det blir mer korn enn de trenger", "Noen kan bli håndverkere, prester og soldater", "En by vokser fram"]) },
    { t: "En by må holde orden på mye korn og mange folk. Derfor ble **skriften** oppfunnet. I Mesopotamia trykket de tegn i leire (kileskrift). I Egypt brukte de bildetegn (hieroglyfer).", f: F.tabell([["", "Mesopotamia", "Egypt"], ["Skrift", "kileskrift", "hieroglyfer"], ["Skrev på", "leirtavler", "papyrus og stein"], ["Konge", "for eksempel Hammurabi", "farao"], ["Store bygg", "trappetårn", "pyramider"]]) },
    { t: "Egypterne hadde egne tegn for tall. Tegnene kunne stå flere ganger etter hverandre. Dette er 2 spiraler, 3 buer og 4 streker: 200 + 30 + 4 = **234**.", f: `<div>${EGNOKKEL()}${egyptisk(234, { d: .6 })}</div>` },
    { t: "Kong **Hammurabi** i Babylon fikk lovene sine hogd i stein. Da visste folk hva som gjaldt. Men lovene var strenge, og de var ikke like for alle.", f: FIG.lov0() },
    { t: "**Vanlig feil:** Å blande de to landene. Huskeregel: **P**yramider, **p**apyrus og farao hører til Egypt. **M**ellom elvene er **M**esopotamia." }
  ],
  oppgave: blanding(["tsvekbqqr", "ttsvkeqqbr", "ttsvkqqqar", "ttskqqqqar", "ttqqqqrsoa"], EL),
  rask: raskAv(`Kongen i Egypt # Farao
Skrift i Egypt # Hieroglyfer
Skrift i leire # Kileskrift
Skriveark av en plante # Papyrus
Elva i Egypt # Nilen
Landet mellom elvene # Mesopotamia
Bevart død kropp # Mumie
Hammurabis by # Babylon
Trappetårn # Ziggurat
Grav for farao # Pyramide
Elv nær Tigris # Eufrat
Levde av å skrive # Skriver`)
});

/* ---------- Hellas ---------- */
const MENN = "Nikias Damon Filon Lysias Kleon Timon Ariston Krates Zenon Kimon".split(" "), KVINNER = "Myrto Filina Kallisto Melitta Eirene Xanthe Dafne Korinna".split(" ");
const BORGER = {   // [hvem, hvorfor]
  ja: [["fri bonde født i Aten, 40 år", "Bønder var borgere på lik linje med rike."], ["pottemaker født i Aten, 33 år", "Han er en fri, voksen mann fra Aten. Yrket betyr ikke noe."], ["fattig fisker født i Aten, 51 år", "Også fattige menn fra Aten fikk stemme."], ["rik skipseier født i Aten, 47 år", "Han er en fri, voksen mann fra Aten."], ["skomaker født i Aten, 29 år", "Han er en fri, voksen mann fra Aten."], ["lege født i Aten, 38 år", "Han er en fri, voksen mann fra Aten."], ["soldat født i Aten, 25 år", "Han er en fri, voksen mann fra Aten."], ["gammel lærer født i Aten, 66 år", "Det var ingen øvre aldersgrense."]],
  k: [["kvinne født i Aten, 35 år", "Kvinner fikk ikke stemme, selv om de var født i Aten."], ["prestinne født i Aten, 50 år", "Hun hadde en viktig stilling, men kvinner fikk ikke stemme."], ["rik enke født i Aten, 42 år", "Penger hjalp ikke. Kvinner fikk ikke stemme."], ["veverske født i Aten, 28 år", "Kvinner fikk ikke stemme."]],
  m: [["slave i et verksted, 30 år", "Slaver var ikke frie og hadde ingen stemme."], ["slave i sølvgruvene, 24 år", "Slaver var ikke frie og hadde ingen stemme."], ["kjøpmann som har flyttet fra Korint, 45 år", "Innflyttere fikk bo og jobbe i Aten, men ikke stemme."], ["smed som har flyttet fra Egypt, 39 år", "Innflyttere fikk ikke stemme, selv om de hadde bodd der lenge."], ["gutt født i Aten, 12 år", "Han er for ung. Bare voksne menn fikk stemme."], ["gjest fra Sparta, 41 år", "Han hører til en annen bystat."]]
};
const folkIAten = (r, ja, nei) => { const M = r.bland(MENN), K = r.bland(KVINNER), k = r.trekk([...BORGER.k.map(x => [...x, 1]), ...BORGER.m.map(x => [...x, 0])], nei); return [...r.trekk(BORGER.ja, ja).map(x => ({ t: `${M.pop()}, ${x[0]}`, h: x[1], ok: true })), ...k.map(x => ({ t: `${x[2] ? K.pop() : M.pop()}, ${x[0]}`, h: x[1], ok: false }))]; };
const ATENSPARTA = kurvene(["Aten", "Sparta"], `
0 # Folkeforsamlingen stemte over nye lover # Aten var et demokrati.
0 # Kjent for teater, kunst og filosofi # Mange av de kjente dramaene ble skrevet i Aten.
0 # Hadde en stor flåte og drev mye handel # Aten lå nær havet og havna Pireus.
0 # Bygde tempelet Parthenon på Akropolis # Tempelet står der fortsatt.
0 # Her levde filosofen Sokrates # Han gikk rundt på torget og stilte spørsmål.
0 # Rike gutter lærte lesing, musikk og sport # Målet var å bli en god borger.
0 # Trakk lodd om hvem som skulle få mange av stillingene # De mente at det var mest rettferdig. # 345
0 # Kvinnene skulle helst holde seg hjemme # Kvinnene i Aten hadde lite frihet. # 345
1 # Gutter flyttet i kaserne og trente fra de var sju år # De skulle bli soldater.
1 # Hadde to konger samtidig # Kongene ledet hæren og holdt øye med hverandre.
1 # Kjent for å ha de beste soldatene i Hellas # Alt i samfunnet handlet om hæren.
1 # Jentene trente også sport # De mente at sterke mødre fikk sterke barn.
1 # Folk levde enkelt og uten luksus # Vi bruker fortsatt ordet «spartansk» om noe enkelt.
1 # Holdt et helt folk, helotene, i ufrihet for å dyrke jorda # Derfor var de alltid redde for opprør. # 2345
1 # Kvinner kunne eie mye jord # Spartanske kvinner hadde mer frihet enn de i Aten. # 345`, { sp: "Aten eller Sparta?", en: x => x, alle: k => `Velg alt som passer for **${k}**.`, hint: "Den ene bystaten er kjent for demokrati og kultur, den andre for soldater." });
const DANAA = kurvene(["Aten i antikken", "Norge i dag", "Begge"], `
0 # Folk møttes ute på en høyde og stemte med hånda # Det ble kalt folkeforsamlingen.
0 # Bare frie menn kunne stemme # Kvinner, slaver og innflyttere fikk ikke være med.
0 # Folk stemte over hver enkelt lov selv # Det kalles direkte demokrati.
0 # De trakk lodd om hvem som skulle sitte i rådet # Vi bruker valg i stedet.
0 # De kunne stemme en mann ut av byen i ti år # De skrev navnet på et potteskår. # 2345
1 # Vi velger noen som bestemmer for oss på Stortinget # Det kalles representativt demokrati.
1 # Både kvinner og menn kan stemme # Norske kvinner fikk stemmerett i 1913.
1 # Man stemmer i hemmelighet med en stemmeseddel # Da kan ingen presse deg.
1 # Aldersgrensen for å stemme er 18 år # Man kan stemme i det året man fyller 18.
1 # Folk stemmer på partier # Partiene hadde ikke de i Aten. # 345
2 # Folk kan være uenige og diskutere åpent # Diskusjon er en viktig del av alle demokratier.
2 # Den som er rik, har ikke flere stemmer enn andre # Én person har én stemme.
2 # Flertallet avgjør når det stemmes # Det gjelder både i Aten og på Stortinget.
2 # Barn får ikke stemme # Begge steder må man være voksen. # 345`, { sp: "Aten i antikken, Norge i dag, eller begge?", en: t => `Passer dette til Aten i antikken, Norge i dag eller begge?\n\n«${t}»`, alle: k => k === "Begge" ? "Velg alt som passer for **både** Aten i antikken og Norge i dag." : `Velg alt som bare passer for **${k}**.`, hint: "Hvem får være med, og hvem stemmer over lovene?" });
const GUDER = begreper(`
Zevs # øverste gud, med tordenkile
Hera # dronning over gudene og gudinne for ekteskap
Poseidon # gud for havet og jordskjelv
Athene # gudinne for klokskap, og byen Aten har navnet hennes
Afrodite # gudinne for kjærlighet
Ares # gud for krig
Hades # gud for dødsriket
Hermes # gudenes budbringer, med vinger på skoene
Artemis # gudinne for jakt og ville dyr
Apollon # gud for musikk og lys
Demeter # gudinne for korn og åkrer # 345
Hefaistos # gud for ild og smeder # 345`);
const HELLASORD = begreper(`
demokrati # folket styrer
bystat # en by som styrer seg selv # 
folkeforsamling # møtet der borgerne i Aten stemte
borger # en som har rettigheter i staten sin
diktatur # én eller få bestemmer alt
Akropolis # høyden i Aten med templer
filosof # en som tenker over store spørsmål
Olympia # stedet der de første olympiske lekene ble holdt
direkte demokrati # folk stemmer selv over hver sak # 345
representativt demokrati # folk velger noen som bestemmer for dem # 345
myte # gammel fortelling om guder og helter
koloni # en by som er grunnlagt av folk fra et annet sted # 345`.replace("seg selv # \n", "seg selv\n"));
const GBOK = Object.fromEntries("Αa Βb Γg Δd Εe Ζz Ηe Θth Ιi Κk Λl Μm Νn Ξks Οo Πp Ρr Σs Τt Υy Φf Ψps Ωo".split(" ").map(x => [x[0], x.slice(1)]));
const GORD = R(`
12 # ΝΙΚΗ # nike # seiersgudinnen
12 # ΠΑΝ # pan # guden for hyrder
12 # ΑΡΗΣ # ares # krigsguden
12 # ΔΡΑΜΑ # drama # teaterstykke
12 # ΔΕΛΤΑ # delta # både en bokstav og flatt land ved en elvemunning
12 # ΑΓΟΡΑ # agora # torget i byen
123 # ΑΤΛΑΣ # atlas # kjempen som bar himmelen
123 # ΠΟΛΙΣ # polis # bystat
123 # ΔΗΜΟΣ # demos # folket. Demokrati betyr at folket styrer
123 # ΡΟΔΟΣ # rodos # en stor gresk øy
234 # ΣΠΑΡΤΑ # sparta # bystaten med de sterke soldatene
234 # ΚΟΣΜΟΣ # kosmos # verdensrommet
234 # ΠΛΑΤΩΝ # platon # en berømt filosof
234 # ΣΟΛΩΝ # solon # en mann som lagde lover i Aten
234 # ΝΕΚΤΑΡ # nektar # drikken til gudene
345 # ΑΘΗΝΑ # athena|atena # gudinnen Athene
345 # ΑΡΤΕΜΙΣ # artemis # gudinnen for jakt
345 # ΑΠΟΛΛΩΝ # apollon # guden for musikk
345 # ΟΛΥΜΠΟΣ # olympos # fjellet der gudene bodde
345 # ΜΑΡΑΘΩΝ # marathon|maraton # stedet som har gitt navn til løpet
45 # ΠΟΣΕΙΔΩΝ # poseidon # havguden
45 # ΚΥΚΛΩΨ # kyklops # en kjempe med ett øye
45 # ΓΕΩΜΕΤΡΙΑ # geometria # geometri, som betyr å måle jorda
45 # ΚΛΕΟΠΑΤΡΑ # kleopatra # dronningen i Egypt, som var av gresk slekt
45 # ΔΙΟΓΕΝΗΣ # diogenes # filosofen som skal ha bodd i en stor krukke
5 # ΑΡΙΣΤΟΤΕΛΗΣ # aristoteles # filosofen som var lærer for Aleksander
5 # ΜΗΤΡΟΠΟΛΙΣ # metropolis # moderby. En storby kalles fortsatt en metropol
5 # ΑΛΕΞΑΝΔΡΟΣ # aleksandros|alexandros # kongen vi kaller Aleksander den store`);
const HELLASSPM = lesQ(`
12 # Hva betyr ordet demokrati? # Folket styrer # Kongen styrer|De eldste styrer|Hæren styrer # Demos betyr folk, og kratos betyr makt. # Ordet er gresk. «Demos» betyr folk.
12 # Hvordan var Hellas delt i antikken? # I mange små bystater # I ett stort kongerike|I to like store øyer|I fem fylker # Hver by styrte seg selv, med egne lover og egen hær. Fjell og hav skilte byene fra hverandre. # Fjell og hav skilte byene fra hverandre.
12 # Hvilken bystat er mest kjent for å ha funnet opp demokratiet? # Aten # Sparta ~ Sparta er mest kjent for soldatene sine.|Troja|Roma # Rundt år 508 f.Kr. fikk Aten et styre der borgerne stemte over lovene. # Den andre kjente bystaten var mest opptatt av krig.
23 # Hvor ble de første olympiske lekene holdt, og for hvem? # I Olympia, for guden Zevs # I Aten, for gudinnen Athene|I Sparta, for soldatene|I Roma, for keiseren # Lekene ble holdt hvert fjerde år, og vi kjenner dem fra 776 f.Kr. # Navnet på stedet ligner på navnet på lekene.
23 # Hvorfor vokste det fram mange små stater i Hellas, og ikke ett rike? # Fjell og hav skilte byene # Alle snakket ulike språk ~ De snakket gresk, med ulike dialekter.|Det var for flatt til veier|Kongen likte små byer best # Mellom byene lå høye fjell og hav. Da ble det naturlig at hver by styrte seg selv. # Hvordan ser landskapet i Hellas ut?
234 # De som ville ha noen ut av Aten, kunne skrive navnet på et potteskår. Fikk én nok stemmer, måtte han bort i ti år. Hvorfor gjorde de dette? # For å hindre at én fikk for mye makt # For å spare penger på mat til de rike|For å lære folk å skrive pent|For å spare på papyrus # Atenerne var redde for at en mektig mann skulle ta over alene.
234 # Hvem hadde **ikke** noe å si når Aten stemte? # Kvinner, slaver og innflyttere # Bønder, fiskere og håndverkere|Alle menn over førti år|De som var fattige # Bare frie, voksne menn med foreldre fra Aten fikk stemme. Ingen vet nøyaktig hvor mange de var, men trolig var de færre enn en tredel av de voksne.
345 # Var Aten et ekte demokrati? Hvilket svar har med begge sider? # Delvis, for bare noen fikk være med # Ja, for alle i byen fikk stemme|Nei, for de hadde en konge|Ja, for det var veldig lenge siden # Det var nytt at vanlige bønder fikk bestemme like mye som rike. Samtidig fikk ikke kvinner, slaver og innflyttere være med. # Hvem fikk være med, og hvem fikk ikke?
345 # Hvorfor kan ikke Norge styres slik som Aten, med alle på ett torg? # Vi er altfor mange # Vi har for dårlig vær|Vi har ikke noe torg|Vi er for uenige # I Aten møtte kanskje noen tusen. I Norge er det rundt fire millioner som kan stemme. Derfor velger vi noen til å møte for oss. # Hvor mange måtte ha møtt opp?
345 # Aleksander den store erobret land helt til India. Hva ble resultatet for kulturen? # Gresk språk og kunst spredte seg # Alle glemte det greske språket|Hellas ble en øy|Folk sluttet å bygge byer # Han grunnla mange byer, som Alexandria i Egypt. Der møttes folk fra mange land og lærte av hverandre. # Hva tar folk med seg når de flytter til et nytt land?
345 # Grekerne lærte bokstavene av fønikerne og la til vokaler. Hva viser det? # At folk lærer av hverandre når de møtes # At grekerne fant opp skriften alene|At fønikerne ikke kunne snakke|At vokaler er vanskelige å si # Fønikerne var handelsfolk fra Midtøsten. Alfabetet vårt bygger videre på det greske. # Hvem lærte av hvem?
45 # Sokrates stilte spørsmål om alt, også om guder og makt. Han ble dømt til døden for det. Hva forteller det om Aten? # Friheten til å si sin mening hadde grenser # Ingen i Aten likte spørsmål om vær|Alle i Aten var enige med Sokrates om gudene|Sokrates var egentlig fra Sparta # Aten var et demokrati, men flertallet kunne være hardt mot en som tenkte annerledes. I dag er ytringsfriheten vernet av Grunnloven. # Var det lov å spørre om alt?
45 # Hva er forskjellen på direkte og representativt demokrati? # I det ene stemmer folk selv over sakene # I det ene er det konge og ikke i det andre|I det ene er stemmingen hemmelig|I det ene får barn også stemme # I et direkte demokrati stemmer folk over hver lov. I et representativt velger de noen til å gjøre det. Norge bruker mest det siste, men har også folkeavstemninger. # Hvem stemmer over lovene?
5 # Aten trakk lodd om mange stillinger. Hva er det beste argumentet **for** loddtrekning? # Alle får samme sjanse, også de fattige # Den som er flinkest, får jobben|Det går raskere enn å spise frokost|De rike får mer makt # Ved valg vinner ofte de som er kjente eller rike. Ved loddtrekning kan hvem som helst bli trukket ut. # Hvem har sjanse til å bli trukket ut?
5 # Og hva er det beste argumentet **mot** loddtrekning? # Man kan trekke ut en som ikke egner seg # De rike vinner alltid|Det er vanskelig å telle så mange stemmer|Det blir for mange som stemmer # Loddet tar ikke hensyn til kunnskap. Derfor valgte Aten hærførerne ved avstemning. # Hva vet vi om den som blir trukket ut?
5 # I Aten kunne en dyktig taler få folk til å stemme for en krig samme dag. Hva gjør vi annerledes i dag? # Store saker blir diskutert lenge først # Bare de beste talerne får stemme|Vi lar kongen avgjøre alle de store sakene|Vi stemmer over krig på skolen # På Stortinget går saker gjennom en komité og flere runder. Da er det lettere å oppdage feil. # Hvor lang tid tar det å lage en ny lov hos oss?`);
const HELLASREK = rekkene(`
234 # Hva skjedde når Aten skulle lage en ny lov? Sett i rekkefølge. # Et råd på 500 menn lager et forslag|Borgerne møtes til folkeforsamling|Flere holder taler for og imot|Borgerne rekker opp hånda og stemmer # Hva må være klart før man kan diskutere?
345 # Sett hendelsene i rekkefølge, fra eldst til nyest. # De første olympiske lekene, 776 f.Kr.|Aten får demokrati, 508 f.Kr.|Aleksander den store dør, 323 f.Kr.|Romerne tar over Hellas, 146 f.Kr. # Før Kristus er det største tallet eldst.
45 # Hvordan kom demokratiet til oss? Sett i rekkefølge. # Borgerne i Aten stemmer selv over lover|Rike og konger i Europa bestemmer i mange hundre år|Folk leser om antikken og krever å få være med|Norge får en grunnlov i 1814|Alle voksne i Norge får stemmerett # Start i antikken.
12 # Hvordan foregikk teateret i Aten? Sett i rekkefølge. # En dikter skriver et skuespill|Skuespillerne øver med masker|Publikum setter seg i steintrappene|Dommerne kårer det beste stykket # Hva må finnes før man kan øve?`);
const GPUNKT = [["Aten", 37.98, 23.73, "Aten er størst i dag også, og er hovedstaden i Hellas."], ["Sparta", 37.08, 22.43, "Sparta lå inne i landet, langt sør på halvøya Peloponnes."], ["Olympia", 37.64, 21.4, "Olympia ligger vest på Peloponnes. Her var de første olympiske lekene."], ["Knossos", 35.3, 25.16, "Knossos ligger på øya Kreta, langt sør."], ["Troja", 39.96, 26.24, "Troja lå på kysten av det som nå er Tyrkia."], ["Olympos", 40.09, 22.36, "Olympos er Hellas' høyeste fjell, i nord. Der bodde gudene, trodde grekerne."]];
const HE = {
  v: (n, r) => { const l = r.bland(folkIAten(r, 2 + (n > 2), 2 + (n > 1))); return { type: "sorter", sp: "Aten, rundt 430 f.Kr. Hvem får stemme i folkeforsamlingen?\n\n(De som er født i Aten her, har også foreldre derfra.)", kurver: ["Får stemme", "Får ikke stemme"], ting: l.map(x => [x.t, +!x.ok]), hint: "Tre krav: fri, voksen mann og født i Aten av foreldre fra Aten.", losning: l.map(x => `${x.t.split(",")[0]}: **${x.ok ? "ja" : "nei"}**. ${x.h}`).join("\n") }; },
  e: (n, r) => { const l = folkIAten(r, 1, 3), i = l[0]; return { type: "valg", sp: "Bare én av disse får stemme i Aten rundt 430 f.Kr. Hvem?\n\n(De som er født i Aten her, har også foreldre derfra.)", svar: i.t, feil: l.slice(1).map(x => x.t), hint: "Finn dem som er frie. Så dem som er menn, voksne og født i Aten.", losning: l.map(x => `${x.t.split(",")[0]}: ${x.ok ? "**ja**" : "nei"}. ${x.h}`).join("\n"), hvis: Object.fromEntries(l.slice(1).map(x => [x.t, x.h])) }; },
  a: (n, r) => { const [, g, o, m] = r.av(GORD.filter(x => x[0].includes(n))), b = r.bland([...new Set([...g, ...r.trekk(Object.keys(GBOK), 1)])]).slice(0, 12), halv = Math.ceil(b.length / 2), rad = l => [l.map(x => `**${x}**`), l.map(x => GBOK[x])]; return { type: "tekst", sp: `Skriv ordet med våre bokstaver:\n\n**${g}**`, fig: `<div style="display:grid;gap:8px">${b.length > 7 ? F.tabell(rad(b.slice(0, halv)), { topp: false }) + F.tabell(rad(b.slice(halv)), { topp: false }) : F.tabell(rad(b), { topp: false })}</div>`, svar: D(o), hint: "Noen ligner på våre, men er noe annet. Finn hver bokstav i tabellen.", losning: `${[...g].map(x => `${x} = ${GBOK[x]}`).join(", ")}. Ordet blir **${D(o)[0]}**: ${m}.` }; },
  k: (n, r) => { const s = r.av(GPUNKT); return { type: "kart", kart: "europa", sp: n < 3 ? `Trykk på **${s[0]}**.` : `Hvilket sted er dette? Trykk på det.\n\n«${s[3].replace(new RegExp(s[0] === "Olympos" ? "^Olympos" : `^${s[0]}`), "Stedet")}»`.replace("Stedet er størst i dag også, og er", "Stedet er fortsatt en storby. Det er"), punkt: r.bland(GPUNKT).map(x => x.slice(0, 3)), svar: s[0], utsnitt: [34.4, 17, 42, 31], hint: n < 3 ? s[3] : "Er det i nord, sør, øst eller vest?", losning: { t: s[3], f: F.kart("europa", { punkt: GPUNKT.map(x => x.slice(0, 3)), utsnitt: [34.4, 17, 42, 31] }) } }; },
  s: ATENSPARTA.s, t: ATENSPARTA.f, d: DANAA.s, f: DANAA.v, g: GUDER.p, u: GUDER.o, q: spm(HELLASSPM, "Tenk på hvem som bestemte, og hvem som ikke fikk være med."), r: HELLASREK, b: HELLASORD.p, o: HELLASORD.o
};
femte({
  id: "sf5-hellas", kap: "Hellas og Roma", navn: "Hellas og demokratiet", ikon: "🏺", om: "Bystater, guder og de første som stemte over lovene.",
  forklar: () => [
    { t: "I antikken var Hellas ikke ett land, men mange **bystater**. Fjell og hav skilte dem fra hverandre. De to mest kjente var **Aten** og **Sparta**.", f: F.kart("europa", { punkt: [GPUNKT[0].slice(0, 3), GPUNKT[1].slice(0, 3)], utsnitt: [34.4, 17, 42, 31] }) },
    { t: "De var svært ulike. I Aten diskuterte borgerne lover. I Sparta trente de til krig.", f: F.tabell([["Aten", "Sparta"], ["borgerne stemte", "to konger og et råd"], ["teater og filosofi", "trening og hær"], ["handel på havet", "jord dyrket av ufrie"]]) },
    { t: "I 508 f.Kr. fikk Aten et nytt styre. Borgerne møttes på en høyde, hørte på taler og rakk opp hånda. Det kalles **demokrati**: *demos* betyr folk, og *kratos* betyr makt.", f: F.flyt(["Et råd lager et forslag", "Borgerne møtes og diskuterer", "Alle borgerne rekker opp hånda", "Flertallet bestemmer"]) },
    { t: "Men hvem var borgere? Bare **frie, voksne menn** med foreldre fra Aten. Kvinner, slaver og innflyttere fikk ikke stemme. De fleste var altså utestengt. (Figuren viser et anslag. Ingen vet det nøyaktig.)", f: F.sektor([["Kunne stemme", 1, "gronn"], ["Kunne ikke stemme", 4, "graa"]], { vis: () => "" }) },
    { t: "I Norge stemmer vi ikke over hver lov selv. Vi **velger noen** som gjør det for oss på Stortinget. Til gjengjeld får alle norske borgere fra 18 år være med.", f: F.tabell([["", "Aten", "Norge i dag"], ["Hvem stemmer?", "frie menn", "alle fra 18 år"], ["Om hva?", "hver lov", "hvem som skal bestemme"]]) },
    { t: "**Vanlig feil:** Å si at «alle» fikk stemme i Aten. Spør alltid: Hvem fikk være med, og hvem ble holdt utenfor? Det er et godt spørsmål til alle samfunn, også vårt." }
  ],
  oppgave: blanding(["vesaaqkgb", "vesaqqkudr", "vesadfqqkur", "vedfaqqqkto", "vdfaqqqqoru"], HE),
  rask: raskAv(`Gud for havet # Poseidon
Øverste gud # Zevs
Gud for krig # Ares
Gudinne for klokskap # Athene
Gudinne for kjærlighet # Afrodite
Budbringer for gudene # Hermes
Gud for dødsriket # Hades
Folket styrer # Demokrati
Hadde de beste soldatene # Sparta
Fikk demokrati først # Aten
Høyde med templer # Akropolis
Her startet OL # Olympia`)
});

/* ---------- Roma ---------- */
const ROM = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
const romer = v => { let s = ""; for (const [t, b] of ROM) while (v >= t) { s += b; v -= t; } return s; };
const romDeler = v => { const l = []; for (const [t, b] of ROM) while (v >= t) { l.push([b, t]); v -= t; } return l; };
const romTall = (n, r) => n < 2 ? r.hel(1, 20) : n < 3 ? r.hel(11, 50) : n < 4 ? r.hel(30, 150) : n < 5 ? r.hel(90, 900) : r.hel(1000, 2026);
const ROMRIKE = { inne: "IT ES PT FR GB BE CH GR TR HR BG RO RS AL HU AT EG TN SY".split(" "), ute: "NO SE DK FI IS IE PL EE LV LT BY".split(" ") };
const RINNE = ROMRIKE.inne.filter(k => kartLand("europa").includes(k)), RKART = [...RINNE, "SI", "BA", "ME", "MK", "XK", "LU", "CY", "MT"];
const LATIN = R(`
aqua # vann # akvarium # et glass med vann til fisk
centum # hundre # prosent # av hundre
video # jeg ser # video # noe du ser på
audio # jeg hører # auditorium # en stor sal der folk hører på foredrag
porta # port # portal # en inngang
murus # vegg # mur # en vegg av stein
scribere # å skrive # skrive # å lage bokstaver
familia # husholdning # familie # de du hører sammen med
mare # hav # marinen # skipene til forsvaret
sol # sol # solarium # sted der man soler seg
octo # åtte # oktober # den åttende måneden i den gamle kalenderen
decem # ti # desember # den tiende måneden i den gamle kalenderen
manus # hånd # manuelt # gjort for hånd
pes # fot # pedal # noe du trår på med foten
terra # jord # terreng # slik landskapet er
liber # bok # libretto # teksten til en opera
planta # plante # plante # noe som vokser i jorda
vinum # vin # vin # drikke av druer
nasus # nese # nasal # en lyd som går gjennom nesen
circus # ring # sirkus # forestilling i en rund manesje
circulus # liten ring # sirkel # en rund figur
unus # én # unik # det finnes bare én av den
spectare # å se på # spektakulært # noe det er verdt å se på`);
const ROMARV = kurvene(["Fra Hellas", "Fra Roma", "Fra Egypt eller Mesopotamia"], `
0 # Ordet demokrati # Ordet er gresk og betyr at folket styrer.
0 # De olympiske leker # De første lekene var i Olympia.
0 # Teater med skuespillere og masker # Teateret vokste fram i Aten.
0 # Filosofene Sokrates og Platon # De levde i Aten.
0 # Historiene om Zevs og Poseidon # Romerne lånte gudene, men ga dem nye navn.
0 # Ordene geometri og atom # Mange ord i matte og naturfag er greske. # 345
1 # Månedsnavnene juli og august # Etter Julius Cæsar og keiser Augustus.
1 # Romertall som X og V # De står fortsatt på klokker og bygninger.
1 # Vannledninger på høye buer # En slik vannledning kalles en akvedukt.
1 # Språk som spansk, fransk og italiensk # De kommer fra latin, språket i Roma.
1 # Det latinske alfabetet, som vi skriver med # Romerne bygde på det greske alfabetet. Vi har lagt til æ, ø og å.
1 # Colosseum # Den store arenaen ble ferdig rundt år 80 e.Kr.
1 # Ordene senat og keiser # Ordet keiser kommer fra navnet Cæsar. # 345
2 # Pyramidene i Giza # De er graver for faraoer i Egypt.
2 # Kileskrift på leirtavler # Den kommer fra Mesopotamia.
2 # Papyrus # Det ble laget av en plante ved Nilen.
2 # At en time har 60 minutter # Det kommer fra tallsystemet i Mesopotamia.
2 # Kong Hammurabis lover # Han styrte i Babylon i Mesopotamia.`, { sp: "Hvor kommer det fra?", en: t => `Hvor kommer dette fra?\n\n«${t}»`, alle: k => `Velg alt som kommer **${k.toLowerCase().replace("hellas", "Hellas").replace("roma", "Roma").replace("egypt", "Egypt").replace("mesopotamia", "Mesopotamia")}**.`, hint: "Greske guder og ord, romerske veier og bokstaver, egyptiske graver …" });
const ROMORD = begreper(`
republikk # stat uten konge, der noen er valgt til å styre
keiser # hersker over et stort rike
senatet # rådet av mektige menn i Roma
latin # språket til romerne
akvedukt # vannledning på høye buer
provins # et område romerne hadde erobret # 2345
gladiator # kriger som kjempet for publikum
legion # stor avdeling i den romerske hæren
forum # torget midt i byen
konsul # en av de to som ledet republikken i ett år # 2345
Colosseum # den store arenaen i Roma
Pompeii # byen som ble dekket av aske`);
FIG.sokker = () => F.kilde("Jeg har sendt deg … par sokker, to par sandaler og to par underbukser. Hils alle vennene dine.", { slag: "brev", hvem: "Til en romersk soldat i Britannia, gjenfortalt", naar: "litt etter år 100 e.Kr." });
FIG.bursdag = () => F.kilde("Kjære Lepidina! Den 11. september feirer jeg bursdagen min. Jeg håper så inderlig at du kommer. Det blir mye finere om du er der.", { slag: "brev", hvem: "Claudia Severa, gift med en romersk offiser, gjenfortalt", naar: "rundt år 100 e.Kr." });
FIG.riket = () => F.kart("europa", { farg: Object.fromEntries(RKART.map(k => [k, "rosa"])), tekst: [["Roma", 42.4, 12.4, "ink"]], utsnitt: [32, -12, 60, 42] });
FIG.styre = () => F.tidslinje([[-509, "Republikk"], [-27, "Første keiser"], [476, "Vest-Roma faller"]], { perioder: [[-753, -509, "Konger", "oransje"], [-509, -27, "Republikk", "bla"], [-27, 476, "Keisere", "lilla"]], d: -9 });
const ROMSPM = lesQ(`
12 # Hvilket språk snakket romerne? # Latin # Italiensk ~ Italiensk kom senere, og bygger på latin.|Gresk|Engelsk # Spansk, fransk, italiensk og portugisisk stammer alle fra latin. # Flere språk i Sør-Europa bygger på det.
12 # Hva heter den store arenaen der gladiatorene kjempet? # Colosseum # Akropolis ~ Akropolis er høyden i Aten.|Forum|Pantheon # Colosseum ble ferdig rundt år 80 e.Kr. og hadde plass til rundt 50 000 tilskuere. # Den ligger midt i Roma, og mange turister besøker den. # 🏟️
12 # Hva skjedde med byen Pompeii i år 79? # Den ble dekket av aske fra en vulkan # Den ble flyttet til Roma|Den ble brent ned av fiender fra Hellas|Den ble hovedstad i riket # Vulkanen Vesuv fikk utbrudd. Asken bevarte hus, brød og malerier, så vi vet mye om hverdagen der. #  # 🌋
123 # Hvorfor bygde romerne så mange rette veier? # Hæren og varene skulle fram raskt # Folk likte å løpe om kapp|Det var forbudt å svinge|Veiene skulle vise hvor nord var # Veiene bandt sammen riket. Man sier fortsatt: «Alle veier fører til Rom.» # Hvem trengte å komme fort fram i et stort rike?
23 # Hva var en akvedukt? # En vannledning på høye buer # En båt med mange årer|En skole for gladiatorer|Et våpen for soldater # Vannet rant av seg selv hele veien, for ledningen heldet litt nedover. Slik fikk byene rent vann fra fjellene. # Aqua betyr vann.
234 # Se på tidslinja. Hvem styrte Roma i år 100 f.Kr.? # Valgte menn og senatet # En konge alene ~ Kongene var borte fra 509 f.Kr.|En keiser og hæren ~ Den første keiseren kom i 27 f.Kr.|En farao fra Egypt # År 100 f.Kr. ligger mellom 509 og 27 f.Kr. Da var Roma en republikk. # Finn stedet på linja, litt til venstre for keiserne. # styre
234 # Se på tidslinja. Omtrent hvor lenge var det keisere i Vest-Roma? # Rundt 500 år # Rundt 50 år|Rundt 100 år|Rundt 2000 år # Fra 27 f.Kr. til 476 e.Kr. er det omtrent 27 + 476 = 503 år. # Legg sammen årene før og etter Kristus. # styre
234 # Hvorfor ville ikke romerne ha konge i republikken? # De ville ikke at én mann skulle ha all makt # De mente at kongen måtte komme fra Hellas|Kongen bodde for langt unna|De fant ingen som ville ha jobben # To konsuler styrte sammen, og bare i ett år. Da kunne de passe på hverandre.
345 # Dette brevet ble funnet i en leir helt nord i England. Hva kan vi lære av det? # Soldatene kunne få klær sendt til seg # Soldatene måtte sy alle klærne sine selv|Soldatene kunne ikke lese|Soldatene hadde ingen venner i leiren # Noen har sendt sokker, sandaler og underbukser, og hilser til vennene i leiren. Britannia var kaldt og vått, så varme sokker var nok fint å få. Hvem som sendte pakken, vet vi ikke. # Hva har den som skriver, gjort for soldaten? # sokker
345 # Hva forteller dette brevet om livet i en romersk leir? # Offiserer kunne ha familien med seg # Bare offiserer fikk lov til å skrive brev|Det var forbudt å ha fest|Ingen kjente hverandre # Kvinnen som skriver, bor ved grensen i nord. Det er et av de eldste brevene vi har på latin fra en kvinne. #  # bursdag
45 # Hvorfor er slike små brev så verdifulle for historikere? # De viser hvordan hverdagen kunne være # De er skrevet av keiseren selv|De forteller hvem som vant alle krigene|De er laget av gull # Bøkene fra den tiden handler mest om keisere og krig. Her hører vi om en bursdag. # Hva handler brevet om? # bursdag
345 # Se på kartet. Romerriket lå rundt et hav. Hvorfor var havet så nyttig for romerne? # Det var raskere å frakte korn med skip enn på vei # Det holdt alle fiendene unna for alltid|Det ga nok drikkevann til alle byene langs kysten|Det var så grunt at de kunne gå over # Middelhavet bandt riket sammen. Korn fra Egypt kom til Roma med skip. # Hvordan fikk en million mennesker i Roma mat? # riket
345 # Folk i Spania, Egypt og Syria levde i samme rike. Hva kunne spre seg lett da? # Ideer, varer og religioner # Bare sykdommer|Bare språket i Egypt|Ingenting, for folk reiste aldri # Veier, skip og fred gjorde det lett å reise. Slik spredte også kristendommen seg.
45 # Kristne ble lenge forfulgt i Romerriket. Hva forandret seg etter år 313? # De fikk lov til å tro det de ville # De måtte flytte til Norge|De ble utnevnt til gladiatorer|De fikk ikke lenger lese bøker # Keiser Konstantin ga religionsfrihet. Mot slutten av 300-tallet ble kristendommen rikets offisielle religion. # Keiser Konstantin var selv blitt interessert i den nye troen.
45 # Romerne erobret Hellas, men begynte å lære gresk og kopierte statuene. Hva viser det? # Den som vinner en krig, kan også lære av taperen # Grekerne vant krigen likevel|Den som taper en krig, slutter å lage kunst og bøker|Statuer var forbudt i Roma # Rike romere hadde greske lærere. Kulturen til de erobrede forandret dem som erobret. # Hvem lærte av hvem?
45 # Vest-Roma falt i 476. Hvilken grunn regner historikere med? # Riket var blitt for stort til å forsvare # Alle romerne flyttet til byene i Egypt|En vulkan ødela hovedstaden og hæren|Folk glemte å velge en keiser # Det var flere grunner samtidig: lange grenser, dyr hær, kamp om makten og folk som presset på utenfra. Øst-Roma levde videre i nesten tusen år. # Hvor lang grense måtte hæren passe på?
5 # Romerne var aldri herrer i Norge, men i norske graver er det funnet romerske glass og bronsekar. Hva er den beste forklaringen? # Varer ble byttet videre nordover fra folk til folk # Romerne bodde i Norge i hemmelighet|Glassene drev i land med havstrømmer fra Italia|Nordmenn kopierte alt de så # Handel nådde lenger enn hæren. Skinn, rav og pels gikk sørover, og fine glass kom nordover. # Hvordan kan en ting komme lenger enn hæren?
5 # Svært mange i Romerriket var slaver. Hvorfor er det viktig å ta med når vi forteller om Roma? # De gjorde mye av arbeidet som gjorde riket rikt # Slavene bestemte hvem som skulle bli ny keiser|Slavene skrev alle bøkene om keiserne|Det gjør at vi slipper å snakke om keiserne # De store bygningene er imponerende, men mange som jobbet, var ikke frie. En ærlig historie har med begge deler. # Hvem bygde, dyrket jorda og jobbet i gruvene?
5 # Augustus sa at han hadde gitt makten tilbake til senatet og folket, men han bestemte det meste selv. Hvorfor sa han det? # Romerne likte ikke tanken på en konge # Han hadde glemt at han var keiser|Han ville at noen andre skulle styre|Han kunne ikke bestemme seg # Cæsar var blitt drept fordi noen fryktet at han ville bli konge. Augustus beholdt senatet, så det så ut som før. # Hvordan gikk det med Cæsar, som ville bestemme alt alene?`);
const ROMREK = rekkene(`
234 # Slik forandret styret i Roma seg. Sett i rekkefølge fra eldst til nyest. # Konger styrer byen|Kongen blir jaget, og Roma blir republikk|Julius Cæsar tar makten og blir drept|Augustus blir den første keiseren|Vest-Roma går under # Hvem styrte aller først?
12 # Hvordan fikk en romersk by rent vann? Sett i rekkefølge. # Vannet kommer fra en kilde i fjellet|Det renner langs buene i akvedukten|Det havner i en stor tank i byen|Folk henter det ved brønner og i bad # Hvor er vannet før det kommer til byen?
345 # Hvordan ble et område en del av Romerriket? Sett årsak og virkning i rekkefølge. # Hæren erobrer området|Soldatene bygger veier og leirer|Folk begynner å handle med romerne|Mange lærer latin og romerske skikker # Hva kommer først, soldatene eller handelen?
345 # Hvordan vet vi så mye om Pompeii? Sett i rekkefølge. # Vesuv får utbrudd|Asken dekker hele byen|Byen blir glemt i mange hundre år|Arkeologer graver den fram|Vi kan gå i de gamle gatene # Asken bevarte byen.`);
const RPUNKT = [["Roma", 41.9, 12.5, "Byen der alt begynte, og som hele riket er oppkalt etter"], ["Konstantinopel", 41.01, 28.98, "Hovedstaden i øst, ved det smale sundet mellom Europa og Asia. I dag heter byen Istanbul"], ["Londinium", 51.51, -.13, "Romersk by ved Themsen, på en øy langt i nordvest"], ["Lutetia", 48.86, 2.35, "Romersk by ved Seinen. I dag heter den Paris"], ["Aten", 37.98, 23.73, "Greske filosofer kom herfra, og rike romere sendte sønnene sine hit for å studere"], ["Hispalis", 37.39, -5.98, "Romersk by langt i sørvest. I dag heter den Sevilla"], ["Vindobona", 48.21, 16.37, "Romersk leir ved grensen, ved elva Donau. I dag heter byen Wien"]];
const RO = {
  t: (n, r) => { const v = romTall(n, r), s = romer(v), l = romDeler(v), los = l.length === 1 ? `${s} er ${tall(v)}.` : `Del det opp: ${l.map(([b, t]) => `${b} = ${t}`).join(", ")}. Til sammen: ${v}.`; const slag = r.hel(0, 2); if (slag === 0 && s.length > 1 && s.length < 9) return { type: "bygg", sp: `Skriv **${v}** med romertall.`, svar: s.split(""), ekstra: r.trekk("IVXLCDM".slice(0, n < 3 ? 4 : n < 5 ? 6 : 7).split(""), 2), hint: "Start med det største tallet. Står et lite tegn foran et større, skal det trekkes fra.", losning: `${los} Svaret er **${s}**.` }; if (slag === 1) return { type: "valg", sp: `Hva er **${s}** med våre tall?`, svar: String(v), feil: r.valgTall(v, 4, [v + 2, v - 2, v + 10, v + 5].filter(x => x > 0), { min: 1, vis: String }).filter(x => x !== String(v)).slice(0, 3), hint: "I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.", losning: los }; return { type: "tall", sp: n > 4 ? `Over døra på en bygning står det **${s}**. Hvilket år ble den bygd?` : `Hvilket tall er **${s}**?`, svar: v, aar: n > 4 || undefined, fig: n < 3 ? F.tabell([["I", "V", "X", "L"], ["1", "5", "10", "50"]]) : undefined, hint: "I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Et lite tegn foran et større skal trekkes fra.", losning: los }; },
  i: (n, r) => { const a = r.trekk(n < 3 ? ["IT", "ES", "FR", "GR", "PT", "GB"] : ROMRIKE.inne, 3), b = r.trekk(n < 3 ? ["NO", "SE", "FI", "IS"] : ROMRIKE.ute, 2 + (n > 2)); return r.sjanse(.5) ? { type: "sorter", sp: "Romerriket var størst rundt år 117. Lå området til disse landene i riket eller utenfor?", kurver: ["Helt eller delvis i riket", "Utenfor"], ting: r.bland([...a.map(k => [NAVN(k), 0]), ...b.map(k => [NAVN(k), 1])]), hint: "Riket lå rundt hele Middelhavet. Hvilke land ligger langt fra det?", losning: { t: `Inne i riket: ${og(a.map(NAVN))}. Utenfor: ${og(b.map(NAVN))}.`, f: FIG.riket() } } : { type: "flervalg", sp: "Hvilke av dagens land lå helt eller delvis i Romerriket da det var størst?", riktige: a.map(NAVN), feil: b.map(NAVN), hint: "Tenk på Middelhavet, og husk at riket også nådde til Britannia.", losning: { t: `${og(a.map(NAVN))} lå i riket. ${og(b.map(NAVN))} lå utenfor.`, f: FIG.riket() } }; },
  l: (n, r) => { const L = LATIN.filter(x => x[0] !== x[2]); if (r.sjanse(.4)) { const l = r.trekk(L, n < 3 ? 3 : 4); return { type: "par", sp: "Hvilket norsk ord kommer fra hvilket latinske ord?", par: l.map(x => [x[0], x[2]]), hint: "Si ordene høyt, og hør etter det som er likt.", losning: l.map(x => `**${x[0]}** betyr ${x[1]}. ${stor1(x[2])}: ${x[3]}.`).join("\n") }; } const x = r.av(L.filter(y => y[1] !== y[2])), f = r.trekk(L.filter(y => y !== x && y[1] !== x[1]), 3); return { type: "valg", sp: `Ordet «${x[2]}» (${x[3]}) kommer fra det latinske ordet *${x[0]}*. Hva tror du *${x[0]}* betyr?`, svar: x[1], feil: f.map(y => y[1]), hint: "Bruk forklaringen i parentesen.", losning: `*${stor1(x[0])}* betyr ${x[1]}. ${stor1(x[2])}: ${x[3]}.` }; },
  k: (n, r) => { const s = r.av(RPUNKT.slice(0, n < 3 ? 5 : 7)); return { type: "kart", kart: "europa", sp: n < 3 ? `Trykk på byen **${s[0]}**.` : `Hvilken by i Romerriket er dette? Trykk på den.\n\n«${s[3]}.»`, punkt: r.bland(RPUNKT).map(x => x.slice(0, 3)), svar: s[0], farg: RKART, utsnitt: [31, -12, 60, 42], hint: n < 3 ? s[3] + "." : "Finn først elva, havet eller himmelretningen som er nevnt.", losning: { t: `${s[0]}: ${s[3]}.`, f: F.kart("europa", { punkt: [s.slice(0, 3)], farg: Object.fromEntries(RKART.map(k => [k, "rosa"])), utsnitt: [31, -12, 60, 42] }) } }; },
  s: ROMARV.s, v: ROMARV.v, a: ROMARV.f, q: spm(ROMSPM, "Tenk på veier, hær, språk og hvem som bestemte."), r: ROMREK, b: ROMORD.p, o: ROMORD.o
};
femte({
  id: "sf5-roma", kap: "Hellas og Roma", navn: "Romerriket", ikon: "🏟️", om: "Fra en liten by til et rike rundt hele Middelhavet.",
  forklar: () => [
    { t: "Roma begynte som noen landsbyer ved en elv. Etter hvert erobret romerne land etter land. Rundt år 117 var riket på sitt største. Da gikk det rundt **hele Middelhavet**, også der kartet er kuttet i sør. De fargede landene var helt eller delvis med. Det var også litt av Tyskland og Nederland.", f: F.kart("europa", { farg: Object.fromEntries(RKART.map(k => [k, "rosa"])), punkt: [["Roma", 41.9, 12.5]], utsnitt: [32, -12, 60, 42] }) },
    { t: "Først hadde Roma konger. Så ble byen en **republikk**, der valgte menn og senatet styrte. Til slutt tok **keiserne** makten.", f: F.tidslinje([[-509, "Republikk"], [-27, "Første keiser"], [476, "Vest-Roma faller"]], { perioder: [[-753, -509, "Konger", "oransje"], [-509, -27, "Republikk", "bla"], [-27, 476, "Keisere", "lilla"]] }) },
    { t: "Hvordan holder man sammen et så stort rike? Med **veier, hær, lover og ett språk** (latin). Da kunne soldater, varer og ideer reise raskt.", f: F.flyt(["Hæren erobrer et område", "Soldatene bygger veier", "Varer og folk begynner å reise", "Latin og nye ideer sprer seg"]) },
    { t: "**Romertall:** I er 1, V er 5, X er 10, L er 50, C er 100, D er 500 og M er 1000. Legg sammen fra venstre. Men står et **lite tegn foran et større**, trekker du fra: IX er 10 − 1 = 9.", f: F.tabell([["Tegn", "Slik regner du", "Tall"], ["XVI", "10 + 5 + 1", "16"], ["XIV", "10 + (5 − 1)", "14"], ["XLII", "(50 − 10) + 2", "42"]]) },
    { t: "Romerne lærte mye av grekerne, og vi har lært av begge. Bokstavene du leser nå, er romerske. Juli har navn etter Julius Cæsar, og august etter keiser Augustus.", f: F.tabell([["Latin", "Betyr", "Norsk ord"], ["aqua", "vann", "akvarium"], ["centum", "hundre", "prosent"], ["mare", "hav", "marine"]]) },
    { t: "**Vanlig feil:** Å tro at Roma falt på én dag. Vest-Roma gikk under i 476 etter lang tid med problemer, og Øst-Roma levde videre i nesten tusen år til." }
  ],
  oppgave: blanding(["ttilkqqb", "ttilkqqrbs", "ttilkqqrvs", "ttikqqqrva", "ttikqqqqosa"], RO),
  rask: (r, n) => { const v = r.hel(1, n < 3 ? 20 : n < 5 ? 60 : 100), f = [v + 1, v - 1, v + 2, v + 5, v + 10].filter(x => x > 0); return r.sjanse(.5) ? { q: romer(v), svar: String(v), feil: r.trekk(f, 3).map(String) } : { q: `Romertall for ${v}`, svar: romer(v), feil: r.trekk(f, 3).map(romer) }; }
});
}
