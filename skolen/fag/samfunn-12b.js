/* Historie VG2, del 2: handel, tidlig nytid, samisk historie, religion og makt, og fortiden i oss. */
{
/* ---------- Hjelpere (de samme står i samfunn-12.js og samfunn-12b.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   H  årstall # kort navn # hva som skjedde # slingring i år (bare når årstallet er omtrentlig)
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring
   A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring
   M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }
   K  [kilden, spørsmålene som i Q] …     kilden vises over hvert spørsmål
   X  [[grader, vekt, (r, n) => oppgave], …]
   Kildene er laget for oppgavene og merket «tenkt kilde» når det ikke står noe annet. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, HINT = { flervalg: "Vurder hver påstand for seg. Ord som «alle», «bare» og «aldri» er ofte et faresignal.", rekke: "Finn det leddet som må komme først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først, så blir det færre igjen.", sorter: "Hva kjennetegner hver kurv? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tekst: "Ordet er et av fagbegrepene fra forklaringen.", tall: "Tenk på hva som skjedde rett før og rett etter. Hvilket århundre er vi i?" };
const hundre = v => `${Math.floor(Math.abs(v) / 100) * 100}-tallet${v < 0 ? " f.Kr." : ""}`;
const his = o => {
  const les = s => rader(s), Q = les(o.Q), P = les(o.P), B = les(o.B), H = les(o.H).map(h => [+h[0], h[1], h[2], +h[3] || 0]), R = les(o.R), AA = les(o.A), Y = les(o.Y), M = les(o.M), RA = les(o.rask);
  const S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), K = (o.K || []).flatMap(([f, q]) => rader(q).map(x => [...x.slice(0, 5), x[5] || "", f]));
  const paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2)), tid = x => (x[3] ? "rundt " : "") + aar(x[0]);
  const spm = (r, x, tips) => { const [, sp, svar, feil, los, hint, fig] = x, hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || (fl ? undefined : tips), losning: los, fig: fig ? typeof fig === "function" ? fig() : FIG[fig]() : undefined }; };
  const L = {
    q: (r, n) => spm(r, r.av(paa(Q, n)), o.tips),
    k: (r, n) => spm(r, r.av(paa(K, n)), "Les kilden en gang til. Hvem står bak, når, for hvem, og hvorfor?"),
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); if (k === 1) return { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), hint: "Se etter det som er for sterkt sagt, og sjekk hvem, hva og når.", losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; return { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall(), hint = "Hva handler forklaringen om: en person, en ordning, en ting eller en tenkemåte? Stryk det som ikke kan passe.";
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv begrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), hint, losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), hint, hvis: Object.fromEntries(andre.map(y => [y[2], `Det er forklaringen på «${y[1]}».`])), losning: los };
    },
    h: (r, n) => {
      const k = r.tall(), vis = l => l.slice().sort((a, b) => a[0] - b[0]).map(x => `${stor(tid(x))}: ${pkt(stor(x[2]))}`).join("\n"), ulikt = l => { const ut = []; r.bland(l).forEach(y => { if (!ut.some(z => z[0] === y[0])) ut.push(y); }); return ut; }, x = r.av(H), andre = ulikt(H.filter(y => y[0] !== x[0]));
      if (k < .3) { const l = ulikt(H).slice(0, [3, 4, 4, 5, 6][n - 1]).sort((a, b) => a[0] - b[0]); return { type: "rekke", sp: "Sett hendelsene i rekkefølge. Den eldste skal først.", svar: l.map(y => y[1]), losning: vis(l) }; }
      if (k < .58) { const l = [x, ...andre.slice(0, 3)]; return { type: "valg", sp: "Hvilken hendelse hører til spørsmålstegnet på tidslinjen?", fig: F.tidslinje(l.map((y, i) => [y[0], i ? y[1] : "?", i ? "bla" : "rod"])), svar: x[1], feil: ulikt(H.filter(y => !l.includes(y) && y[0] !== x[0])).slice(0, 3).map(y => y[1]), hint: "Se på årstallet, og på hva som skjedde rett før og rett etter.", losning: vis(l) }; }
      if (n > 3) { const g = Math.max(n === 4 ? 25 : 10, x[3]), fkr = x[0] < 0; return { type: "tall", sp: `Omtrent når var det? ${pkt(stor(x[2]))}\n\nSvar med et årstall${fkr ? " før Kristus" : ""}. Inntil ${g} år feil godtas.`, svar: Math.abs(x[0]), aar: true, tol: g, ...(fkr ? { enhet: "f.Kr." } : {}), losning: `${pkt(stor(x[2]))} Det var ${x[3] ? "" : "i "}${tid(x)}. Det viktige er å vite omtrent når, og hva som kom før og etter.` }; }
      if (n > 1 && k < .8 && x[0] > -1000 && Math.abs(x[0]) >= 100 && hundre(x[0] - x[3]) === hundre(x[0] + x[3])) { const q = [-2, -1, 1, 2, 3].map(d => x[0] < 0 ? x[0] - d * 100 : x[0] + d * 100).filter(v => x[0] < 0 ? v < -99 : v > 99 && v < 1900).map(hundre).filter(t => t !== hundre(x[0])); return { type: "valg", sp: `Hvilket århundre er vi i? ${pkt(stor(x[2]))}`, svar: hundre(x[0]), feil: r.trekk(q, 3), hint: x[0] < 0 ? "Før Kristus teller årene nedover mot null." : "1300-tallet er årene fra 1300 til 1399.", losning: `${stor(tid(x))}: ${pkt(stor(x[2]))} Det er ${hundre(x[0])}.` }; }
      const l = [x, ...andre.slice(0, 3)]; return r.sjanse(.5) ? { type: "valg", sp: `Hva skjedde ${x[3] ? "" : "i "}${tid(x)}?`, svar: stor(x[2]), feil: l.slice(1).map(y => stor(y[2])), hint: "Hvilket århundre er det? Hva annet vet du om den tiden?", losning: vis(l) } : { type: "valg", sp: `Når var det? ${pkt(stor(x[2]))}`, svar: stor(tid(x)), feil: l.slice(1).map(y => stor(tid(y))), hint: "Plasser hendelsen i riktig periode først.", losning: vis(l) };
    },
    r: (r, n) => { const x = r.av(paa(R, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(AA, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som gjør teksten faglig riktig.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.25) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n«${x[0]}»`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(stor(x[2])) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${pkt(t[0])} ${pkt(stor(t[2]))}` })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    }
  };
  const lager = n => [[5, "q", paa(Q, n)], [2.2, "k", paa(K, n)], [1.4, "p", nar(P, n)], [n < 3 ? 2 : 1.1, "b", B], [n > 4 ? .7 : 1.3, "h", H], [1, "r", paa(R, n)], [1, "a", paa(AA, n)], [1, "y", paa(Y, n)], [1, "m", paa(M, n)], [1.4, "s", S.filter(s => s.g.includes(n))]].filter(x => x[2].length).map(x => [x[0], L[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const f = {}; for (const k of ["id", "navn", "ikon", "om", "forklar", "lang", "uprovd"]) if (o[k] !== undefined) f[k] = o[k];
  ferdighet({ fag: "samfunn", trinn: 12, kap: "Historie", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] || "Stryk først de svarene du er sikker på er feil." }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
// Et samfunn i lag, fra toppen: lagdelt([["Konge", "gul", "eier i prinsippet alt"], …])
const lagdelt = (l, { d = .1 } = {}) => { const h = 48, n = l.length, B = 150; return F.svg(390, n * h + 6, l.map(([t, f, u], i) => { const a = 18 + (B - 18) * i / n, b = 18 + (B - 18) * (i + 1) / n, y = 3 + i * h, m = B / 2 + 4; return A.vis(`<path d="M${rd(m - a / 2)} ${y}L${rd(m + a / 2)} ${y}L${rd(m + b / 2)} ${y + h - 4}L${rd(m - b / 2)} ${y + h - 4}z" fill="${FARGE[f]}"/>` + F.tx(168, y + 20, t, { s: 16, a: "start" }) + F.tx(168, y + 37, u, { s: 13, a: "start", v: 500 }), d + i * .35); }).join("")); };
const kilde = (t, slag, hvem, naar = "", mer = {}) => () => F.kilde(t, { slag, hvem, naar, ...mer }), TENKT = "tenkt kilde";
const DAGENS = "Kartet viser dagens grenser.";
// Trykk på landet: rader «grad # landkode # spørsmål # forklaring», og eventuelt «# utsnitt» når landet er lite på verdenskartet
const landK = (kart, s, mer = {}) => { const l = rader(s); return (r, n) => { const x = r.av(l.filter(y => [...y[0]].some(g => Math.abs(g - n) < 2))); return { type: "kart", kart, svar: del(x[1]).length > 1 ? del(x[1]) : x[1], sp: `${x[2]} ${DAGENS}`, losning: x[3], hint: "Finn området først: hvilket hav og hvilke store land ligger rundt?", ...mer, ...(x[4] ? { utsnitt: x[4].split(" ").map(Number) } : {}) }; }; };
// Trykk på stedet: P = stedene som vises, liste = [[sted, spørsmål, forklaring], …]
const stedK = (kart, P, liste, mer = {}) => r => { const [s, sp, los] = r.av(liste); return { type: "kart", kart, punkt: P.map(p => Array.isArray(p) ? p.slice(0, 3) : STED(p).slice(0, 3)), svar: s, sp: `${sp} ${DAGENS}`, losning: los, hint: "Tenk på hvilken kyst, elv eller handelsvei stedet lå ved.", ...mer }; };
const MIDDELHAV = [34, -9, 47.5, 41], ATLANTEN = [-40, -100, 60, 60];

/* ============================== HANDEL ============================== */
FIG.silke = () => F.kart("asia", { utsnitt: [-3, 27.5, 47, 122], linje: [{ p: [[34.3, 108.9], [40.1, 94.7], [39.5, 76], [39.65, 66.96], [35.7, 51.4], [33.3, 44.4], [36.2, 36.2]], farge: "rod" }, { p: [[22, 113.8], [10, 110], [1.3, 104.3], [3.3, 100.4], [6, 95], [5.3, 80.5], [8, 76.5], [15, 60], [12.8, 45]], farge: "bla" }], tekst: [["Silkeveien", 43.5, 85, "rod"], ["Sjøveien", 2.5, 87, "bla"]], punkt: [["Chang’an", 34.3, 108.9], ["Samarkand", 39.65, 66.96], ["Bagdad", 33.3, 44.4]] });
FIG.hansa = () => F.kart("europa", { utsnitt: [50, -2, 64, 34], punkt: [["Lübeck", 53.87, 10.69, "rod", "v"], ["Bergen", 60.39, 5.32], ["Novgorod", 58.52, 31.27, "bla", "v"], ["Visby", 57.64, 18.3], ["Brügge", 51.2, 3.22], ["London", 51.5, -.12], ["Danzig", 54.35, 18.65, "bla", "h"]] });
his({
  id: "sf12-handel", navn: "Handel som bandt verden sammen", ikon: "⚖️", om: "Silkeveien, Østersjøen, Hansaen og Bergen: hvem tjente på handelen?", tips: "Følg varen fra den som lager den, til den som bruker den. Hvem tar betalt underveis?",
  forklar: () => [
    { t: "Lenge før seilskipene krysset Atlanterhavet, hang Asia, Afrika og Europa sammen gjennom handel. **Silkeveien** var et nett av karavaneveier. Få reiste hele veien. Varene skiftet eier mange ganger, og prisen steg for hvert ledd. Navnet er fra 1800-tallet.", f: FIG.silke() },
    { t: "Med varene fulgte **ideer og sykdommer**: papir, krutt, tallsystem, buddhisme, islam og pest. Norden var med: I Birka og Kaupang er det funnet sølv, glassperler og silke fra øst. Nordboere solgte pelsverk, rav, jern og mennesker.", f: F.kart("europa", { utsnitt: [38, 0, 67, 54], linje: [{ p: [[59.3, 17.5], [59.9, 30], [58.5, 31.3], [50.45, 30.5], [46.5, 31], [41, 29]], farge: "bla", navn: "Elvene i øst" }], punkt: [["Kaupang", 59.03, 10.03, "rod", "v"], ["Birka", 59.33, 17.54], ["Hedeby", 54.49, 9.57, "rod", "v"], ["Kyiv", 50.45, 30.52], ["Konstantinopel", 41.01, 28.98]] }) },
    { t: "Fra 1200-tallet tok byene i **Hansaforbundet** over mye av handelen i Østersjøen og Nordsjøen, med Lübeck som den viktigste. De hadde store skip, kreditt og felles privilegier. De sendte korn, øl og tøy nordover og hentet fisk, pels og voks.", f: FIG.hansa() },
    { t: "**Bergen** fikk et eget kontor på Bryggen rundt 1360. Fiskere i nord fikk korn og utstyr på **kreditt** og betalte med tørrfisk. Det ga trygg tilgang på mat, men også gjeld som bandt fiskeren til kjøpmannen. Hanseatene formet dessuten språket: arbeid, handel og regne er lavtyske lånord.", f: F.flyt(["Fisker i nord fanger torsk", "Tørrfisk til Bergen", "Hanseat selger i Europa", "Korn og utstyr sendes nordover på kreditt"], { ring: true, farger: ["bla", "turkis", "oransje", "gul"] }) },
    { t: "Fra 1500-tallet mente mange stater at rikdom besto av gull og sølv, og at landet måtte selge mer enn det kjøpte. Dette kalles **merkantilisme**. Staten ga **monopoler** og **privilegier**, og kompanier som det nederlandske ostindiske (1602) fikk føre krig på egen hånd.", f: spalter([["Merkantilisme", "lilla", ["stor eksport, liten import", "toll og monopol", "kolonier skaffer råvarer"]], ["Frihandel (senere ideal)", "gronn", ["få hindringer", "fri konkurranse", "prisen settes i markedet"]]]) },
    { t: "**I Norge** ga trelasten inntekter fra 1500-tallet, særlig etter at oppgangssaga kom. I 1688 fikk bare noen sagbruk lov til å sage for eksport. **Vanlig feil:** å tro at handel enten er bytte til beste for alle eller ren utnytting. Undersøk makten mellom partene hver gang." }
  ],
  H: `800 # Kaupang # en av de første byene i Norge vokste fram i Vestfold # 15
1271 # Marco Polo reiser # Marco Polo dro fra Venezia mot Kina
1360 # Kontoret i Bergen # Hansaen fikk fast kontor på Bryggen # 10
1429 # Øresundstollen # den danske kongen krevde toll av skip gjennom sundet # 2
1602 # VOC # det nederlandske ostindiske kompani ble grunnlagt
1688 # Sagbruksprivilegier # bare utvalgte sagbruk fikk sage for eksport
1754 # Slutt for hanseatene # Hansakontoret i Bergen ble avviklet`,
  Q: `1 # Hva var Silkeveien? # Et nett av handelsveier mellom Kina og Middelhavet # En brolagt vei romerne bygde fra Roma til Konstantinopel|En skipsrute mellom Norge og England|En kanal gravd ut mellom to kinesiske elver # Navnet «Silkeveien» ble først brukt på 1800-tallet.
1 # Hva var Hansaforbundet? # Et forbund av nordtyske handelsbyer # En hær som beskyttet pilegrimer i øst|Et lag av fiskere i Nord-Norge|En orden av munker # Lübeck var den viktigste byen, og over hundre byer var med i kortere eller lengre tid.
1 # Hvilken vare fra Norge var viktigst for hanseatene i Bergen? # Tørrfisk # Silke|Pepper|Bomull # Tørket torsk fra Nord-Norge tålte lang lagring og reise, og den ble spist i fastetiden.
1 # Hva fikk nordnorske fiskere mest av i bytte? # Korn og mel # Fisk og salt|Gull og juveler|Bøker # Klimaet i nord ga lite korn, og fisken ga råd til å kjøpe det.
2 # Hvorfor ble silke så dyr når den kom til Europa? # Mange mellomledd tok fortjeneste og toll # Den kinesiske keiseren forbød all handel|Den ble sydd om i hver by på veien|Bare konger hadde lov til å eie silke # En vare kunne skifte eier mange ganger. Risiko, dyr og toll kostet også.
2 # Hva betyr det å handle på kreditt? # Å få varen nå og betale senere # Å bytte varer uten å bruke penger|Å betale dobbel pris for å få varen først|Å gi varen bort som gave # Kreditt gir den som låner bort, makt over den som skylder.
2 # Hvor var knutepunktene for tidlig handel i Norden på 800-tallet? # Kaupang, Birka og Hedeby # Bergen, Oslo og Stavanger|Lübeck, London og Brügge|Røros, Kongsberg og Narvik # De vokste fram ved kysten eller innsjøer der skip kunne legge til.
2 # Hva er et monopol? # At bare én har lov til å handle med en vare # At alle i landet kan handle fritt med hverandre|At prisen settes av kundene i fellesskap|At varer byttes uten penger # Kongen kunne selge eller gi bort monopoler for å styre handelen og skaffe inntekter.
2 # Hva var hovedtanken i merkantilismen? # Landet burde selge mer enn det kjøpte # Alle land burde avskaffe tollen|Handel var syndig og burde begrenses|Bøndene burde eie alle skipene # Overskuddet skulle samle gull og sølv i landet, og styrke stat og hær.
2 # Hvorfor ble språket i Bergen så sterkt påvirket av tysk? # Mange nedertyskere bodde og handlet i byen # Kongen, som bodde i Bergen, snakket bare tysk|Skolene i byen underviste bare på tysk|Byen lå under Lübeck i 200 år # Mange hverdagsord i hele Norden er lånt fra lavtysk, for eksempel arbeid, snakke og begynne.
3 # Hvorfor kunne hanseatene ta over mye av utenrikshandelen fra norske kjøpmenn? # De hadde kapital, store skip og kontakter # De var de eneste som visste hvor Norge lå|Norske kjøpmenn hadde ikke lov til å bruke båt|De solgte alle varene gratis de første årene # Koggene tok mye last, og forbundet ga trygghet og privilegier. Kongen trengte dessuten kornet de brakte.
3 # Hvem hadde størst risiko når fiskeprisen falt? # Fiskeren som skyldte for korn og utstyr # Kjøpmannen i Lübeck, som eide mange skip|Kongen, som tok fast avgift|Munkene, som spiste fisk i fasten # Med gjeld måtte han levere mer fisk for det samme kornet, og kunne vanskelig bytte handelspartner.
3 # Hvorfor lønte det seg for den danske kongen å kreve toll i Øresund? # Skip mellom Østersjøen og Nordsjøen måtte forbi der # Sundet var det eneste stedet i Norden det var fisk å få|Paven hadde gitt ham sundet som len|Han ville stanse all handel i Østersjøen # Tollen var en av de viktigste inntektene til kongen fra 1429 til 1857.
3 # Hva skjedde med småsagene på bygda etter sagbruksprivilegiene i 1688? # Mange bønder mistet lov til å sage for eksport # Alle bønder fikk bygge så mange sager de ville|All skog ble fredet|Bøndene overtok bysagene # Trelasthandelen ble samlet hos borgere og noen store bruk. Det skapte rikdom for få og misnøye hos mange.
3 # Hva spredte seg langs handelsveiene uten at noen ville det? # Sykdommer # Papir|Krydder|Religiøse skrifter # Svartedauden fulgte trolig handelsveiene fra Sentral-Asia til Svartehavet og videre.
4 # På samme tid fikk Bergen velstand og fiskere i nord gjeld. Hva er en god måte å vurdere hanseatenes rolle på? # Å spørre hvem som tjente, og hva alternativet var # Å telle hvor mange hus hanseatene bygde på Bryggen|Å bruke bare kilder som er skrevet av hanseatene selv|Å avgjøre om tyskere var bedre handelsfolk enn nordmenn # Kreditten kunne redde familier i et dårlig år. Samme avtale bandt dem i de neste.
4 # Hva skiller et handelskompani som VOC fra et vanlig firma i dag? # Det kunne føre krig og styre områder # Det hadde aksjonærer|Det ønsket å tjene penger|Det brukte skip til å frakte varer # Kompaniet hadde makt som ellers hører til en stat. I Asia ble den brukt til å tvinge fram monopol på krydder, blant annet med vold.
4 # Funn av silke og arabisk sølv i Norden brukes ofte som bevis på langreiser. Hva er en god innvending? # Varene kan ha gått gjennom mange hender # Silke kan ha vært laget i Norge|Sølvet er for gammelt til å dateres|Ingen nordboere reiste utenfor Norden # Noen reiste langt, det vet vi av skriftlige kilder. Men gjenstanden alene beviser det ikke.
5 # Hva er mest likt mellom Silkeveien og dagens varekjeder? # Mange ledd skiller den som lager varen, fra kunden # Varene kommer fram til kunden på noen få dager|Staten eier alle varene mens de er underveis|Kunden vet nøyaktig hvem som har laget varen, og hva de fikk betalt # Avstanden gjør det vanskelig å se hvem som får lite betalt. Farten og mengden er derimot helt ulik.
5 # Et land legger toll på utenlandske varer for å verne egne bedrifter. Hvilket historisk økonomisk system ligner det på? # Merkantilismen # Føydalismen|Naturalhusholdningen|Trellesystemet # Begrunnelsen kan være annerledes i dag, men virkemiddelet er det samme. Fordelen er vern av arbeidsplasser og egen produksjon. Ulempen er høyere priser og fare for mottiltak.
5 # Hva er den beste forklaringen på at Norge importerte korn og eksporterte fisk? # Å utnytte det naturen ga best vilkår for # At nordmenn ikke likte fisk|At korn ikke kan dyrkes i Norge|At kongen forbød fiske til eget bruk # Dette kalles arbeidsdeling mellom områder. Det gir velstand, men gjør landet sårbart når handelen stanser.
34 # Hva fulgte med varene langs handelsveiene? # religioner|teknikker som papir og krutt|ord fra andre språk|sykdommer # telefonlinjer|menneskerettigheter # Handel er alltid også et kulturmøte.
45 # Hvilke forhold ga hanseatene makt i Bergen? # de kontrollerte kornet|fiskere sto i gjeld til dem|de hadde privilegier fra kongen # de ble valgt av innbyggerne|de eide alt fisket i havet # Makten var økonomisk, og den bygde på at andre trengte det de hadde.`,
  P: `1 # Hanseatene i Bergen kjøpte tørrfisk. # Hanseatene i Bergen kjøpte silke av fiskere.
2 # Få kjøpmenn reiste hele Silkeveien selv. # De fleste kjøpmenn reiste hele Silkeveien hvert år.
2 # Norsk har mange ord fra lavtysk. # Norsk fikk de fleste lånordene fra kinesisk i middelalderen.
3 # Den som gir kreditt, får også makt. # Den som gir kreditt, blir avhengig av kundene, men aldri omvendt.
3 # Privilegier ga noen få fordeler i handelen. # Privilegier ga alle like muligheter i handelen.
4 # Nordboere solgte også mennesker som varer. # Slavehandel fantes ikke i vikingtiden.
5 # Bytte kan gi begge parter noe, selv om den ene har mest makt. # Når begge parter får noe, har de alltid like mye makt.`,
  B: `1 # tørrfisk # torsk som er tørket ute uten salt # =
1 # karavane # følge av folk og lastedyr på en handelsreise # =
1 # hanseat # en kjøpmann fra Hansaforbundet # hanseater
2 # kreditt # å få varer eller penger nå og betale senere # =
2 # monopol # enerett til å handle med noe # =
2 # toll # avgift på varer som krysser en grense # =
2 # privilegium # en særrett som bare noen få har # privilegier
3 # merkantilisme # tanken om at landet bør eksportere mer enn det importerer # =
3 # kogge # et bredt handelsskip som tok mye last
4 # trelast # planker og tømmer som handelsvare # =`,
  R: `2 # Følg tørrfisken. Sett leddene i rekkefølge. # Torsken fanges i Lofoten|Fisken henger ute til tørk|Jekter frakter den til Bergen|Hanseater kjøper og sorterer den|Den spises i fasten i Tyskland # Reisen kunne ta mange måneder. Tørrfisk holder seg i årevis.`,
  A: `23 # Koble byen til varen eller rollen. # Bergen = tørrfisk fra nord|Novgorod = pelsverk fra skogene i øst|Lübeck = ledende hansaby|Venezia = krydder fra Asia|Røros = kobber # Byer vokste ofte der varer måtte lastes om.`,
  Y: `3 # En fisker fikk korn på [kreditt|tomhånd|gave] og måtte levere [tørrfisk|sølv|tømmer] senere. Når prisen på fisk falt, økte [gjelden|friheten|kornavlingen]. # Slik kunne en nyttig avtale bli til avhengighet.
4 # Merkantilister ville ha stor [eksport|import|arbeidsledighet] og brukte [toll og monopol|fri konkurranse|gratis varer] for å styrke [staten|kirken|nabolandet]. # Kolonienes oppgave var å levere billige råvarer.`,
  S: [{ g: [1, 2, 3], sp: "Hvilken vei gikk varen i handelen mellom Bergen og Hansaen?", k: ["Ut av Norge", "Inn til Norge"], t: `0 # tørrfisk
0 # tran
0 # pelsverk
0 # trelast
1 # korn og mel
1 # øl
1 # fint tøy
1 # krydder
1 # salt`, hint: "Hva hadde Norge mye av, og hva manglet?" },
    { g: [3, 4, 5], sp: "Er dette merkantilisme eller frihandel?", k: ["Merkantilisme", "Frihandel"], t: `0 # Bare ett kompani får handle med Asia.
0 # Høy toll skal hindre import.
0 # Kolonien får bare selge til moderlandet.
0 # Staten vil samle gull og sølv.
0 # Bare noen få sagbruk får lov til å eksportere.
1 # Hvem som helst kan starte handel.
1 # Tollen fjernes mellom landene.
1 # Prisen avgjøres av tilbud og etterspørsel.
1 # Monopolene oppheves.`, hint: "Styrer staten handelen med særretter, eller kan alle delta?" }],
  K: [[kilde("I høst fikk vi tolv våger mel, og nå sier han at fisken bare er verd åtte. Han skriver fire våger i boken til neste år. Går jeg til en annen, krever han alt på dagen.", "brev", "Fisker fra Nordland, " + TENKT, "rundt 1500"), `2 # Hva har fiskeren fått? # Kreditt # En gave|Lønn|Toll # Han har fått mel som skal betales med fisk, og en del av gjelden blir stående.
3 # Hvorfor kan han ikke bare bytte kjøpmann? # Hele gjelden må da betales med en gang # Det finnes ingen andre kjøpmenn i Bergen|Kongen har forbudt ham å bytte kjøpmann|Han kan ikke seile dit # Gjelden binder ham til den ene kjøpmannen.
5 # Hva ville du helst ha hatt i tillegg for å vurdere saken rettferdig? # Regnskapet til kjøpmannen # Et kart over Nordland|En oppskrift på tørrfisk|En roman om livet på Bryggen # Regnskapet kan vise priser, risiko og hvor mange som hadde gjeld. Da får vi begge sider.`]],
  X: [[[1, 2, 3, 4], 1, stedK("europa", [["Lübeck", 53.87, 10.69], "Bergen", ["Visby", 57.64, 18.3], ["Brügge", 51.2, 3.22], ["Novgorod", 58.52, 31.27]], [["Lübeck", "Trykk på byen som ledet Hansaforbundet.", "Lübeck ligger nord i Tyskland, ved Østersjøen."], ["Bergen", "Trykk på byen der hanseatene kjøpte tørrfisk.", "Kontoret på Bryggen var ett av fire store kontorer i utlandet."], ["Novgorod", "Trykk på byen i øst der hanseatene kjøpte pelsverk og voks.", "Novgorod ligger i dagens Russland og var knyttet til elvene i øst."], ["Visby", "Trykk på handelsbyen på øya Gotland.", "Visby lå midt i Østersjøen og var viktig særlig på 1200-tallet."], ["Brügge", "Trykk på byen i vest som var kjent for klede og marked.", "Brügge ligger i dagens Belgia. Også her hadde Hansaen kontor."]], { utsnitt: [50, -2, 64, 34] })]],
  rask: `Leder i Hansaen # Lübeck # Bergen|London|Visby
Fra nord til Bergen # tørrfisk # silke|korn|øl
Betale senere # kreditt # toll|monopol|leie
Enerett til handel # monopol # frihandel|kreditt|laug
Avgift ved grensen # toll # tiende|landskyld|rente
Stor eksport, liten import # merkantilisme # frihandel|føydalisme|humanisme
Hansaens skipstype # kogge # langskip|jekt|karavell
Kontoret i Bergen # Bryggen # Akershus|Birka|Kaupang`
});

/* ============================== RENESSANSEN ============================== */
his({
  id: "sf12-renessanse", navn: "Renessansen og ny kunnskap", ikon: "🎨", om: "Boktrykk, humanisme og et nytt bilde av verden. Hvor nytt var det?", tips: "Skill mellom det folk i samtiden sa var nytt, og det som faktisk endret seg for folk flest.",
  forklar: () => [
    { t: "På 1300- og 1400-tallet var byer som **Firenze** og **Venezia** rike på handel og bankdrift. Rike familier betalte kunstnere og lærde for å vise makt og smak. De hentet forbilder fra antikken. Ordet **renessanse** betyr gjenfødelse.", f: F.kart("europa", { utsnitt: [37, 5, 47.5, 20], punkt: [STED("Firenze"), STED("Venezia"), STED("Roma"), STED("Genova", "graa", "v")] }) },
    { t: "**Humanistene** studerte språk, historie og filosofi fra antikken. De var ikke mot Gud, de fleste var troende. Men de la vekt på hva mennesket selv kan skape og forstå, og de gikk **til kildene**. I 1440 viste Lorenzo Valla at et gavebrev pavene hadde brukt for å begrunne makten sin, var falskt.", f: F.flyt(["Finn den eldste teksten", "Undersøk språket", "Sammenlign med andre kilder", "Avslør feil og forfalskninger"], { farger: ["bla", "turkis", "gronn", "oransje"] }) },
    { t: "**Boktrykkerkunsten.** I Europa begynte Gutenberg i Mainz å trykke med løse metalltyper rundt 1450. Teknikker for trykking var eldre i Kina og Korea. Bøker ble mange, like og langt billigere. Nye ideer kunne ikke lenger stanses ved å brenne én bok.", f: F.soyler([["Rundt 1450", 100, "graa"], ["Rundt 1500", 30, "rod"]], { enhet: "pris på en bok (1450 = 100), grovt anslag" }) },
    { t: "**Et nytt verdensbilde.** I 1543 skrev Kopernikus at jorden går rundt sola. Galilei så med teleskop at Jupiter hadde egne måner. Kirken dømte ham i 1633. Metoden ble like viktig som svarene: **observer, mål, prøv på nytt**, i stedet for bare å vise til gamle autoriteter.", f: spalter([["Geosentrisk", "graa", ["jorden i midten", "støttet av Aristoteles og kirken"]], ["Heliosentrisk", "gul", ["sola i midten", "støttet av beregninger og observasjoner"]]]) },
    { t: "**Hvor stort var bruddet?** Mye var eldre enn det så ut til. Universitetene kom i middelalderen, og mange antikke verk var bevart i klostre og i den arabiske verden. For bønder og de fleste kvinner endret renessansen lite. **Vanlig feil:** å gjenta renessansens eget bilde av en «mørk» middelalder." }
  ],
  H: `1088 # Universitetet i Bologna # tradisjonelt regnet som Europas eldste universitet
1440 # Falskt pavebrev # Lorenzo Valla avslørte en forfalskning
1450 # Boktrykk i Europa # Gutenberg trykte med løse typer i Mainz # 5
1513 # Fyrsten # Machiavelli skrev om hvordan makt vinnes og holdes
1543 # Kopernikus # boken om at jorden går rundt sola kom ut
1610 # Galileis stjernebok # han beskrev månene rundt Jupiter
1633 # Galilei dømmes # kirken tvang ham til å ta avstand fra læren
1687 # Newton # loven om tyngdekraften ble publisert`,
  Q: `1 # Hva betyr ordet renessanse? # Gjenfødelse # Opplysning|Revolusjon|Reform # Det var antikken som skulle bli født på ny.
1 # Hvor begynte renessansen? # I byene i Italia # Ved hoffet i København|På landsbygda i England|I klostrene på Island # Byene var rike på handel og hadde ruiner og skrifter fra antikken nær seg.
1 # Hva er Gutenberg kjent for? # Trykking med løse typer # Oppfinnelsen av papiret|Den første kikkerten|Maleriet av Mona Lisa # Han arbeidet i Mainz rundt 1450.
1 # Hva hevdet Kopernikus i 1543? # At jorden går rundt sola # At jorden er flat|At månen er laget av is|At sola går rundt jorden # Dette kalles det heliosentriske verdensbildet.
2 # Hva var humanistene mest opptatt av? # Antikkens tekster og menneskets evner # Å avskaffe kirken og all religion|Å samle inn penger til de fattige|Å føre krig mot paven # Ordet humanisme brukes i dag også om et livssyn, men i renessansen var det først og fremst et studieprogram.
2 # Hvorfor lot rike familier som Medici store kunstverk bli laget? # De viste rikdom, tro og makt # Kunst var den eneste lovlige varen|Loven krevde ett maleri i hvert hus|De ville selge dem til bønder # Å støtte kunst på denne måten kalles å være mesén.
2 # Hvor fantes det trykkekunst før Gutenberg? # I Kina og Korea # I Norge og Island|I Amerika|I det gamle Roma # Løse typer av metall ble brukt i Korea på 1300-tallet. Om teknikken i Europa ble utviklet uavhengig, er usikkert.
2 # Hva så Galilei i teleskopet som skapte problemer for det gamle verdensbildet? # Måner som gikk rundt Jupiter # Byer og elver på månen|At jorden lå helt i midten|En sol nummer to bak Mars # Når noe gikk rundt en annen planet, kunne ikke alt gå rundt jorden.
2 # Hva handler Machiavellis bok «Fyrsten» om? # Hvordan en hersker kan vinne og beholde makt # Hvordan man oppdrar en prins til å bli snill|Hvordan kirken skal lede verden|Hvordan bøkene skal trykkes # Han beskrev politikk slik han mente den var, ikke bare slik den burde være.
3 # Hvorfor gjorde boktrykk det vanskeligere å stanse en idé? # Mange eksemplarer kunne spres på kort tid # Trykte bøker kunne ikke brenne|Alle i Europa lærte å lese med en gang|Kirken hadde ikke lov til å forby bøker # Myndighetene innførte sensur og forbudslister, men det fantes alltid flere eksemplarer.
3 # Valla så at språket i et gammelt pavebrev ikke passet til tiden det skulle være fra. Hva kaller vi en slik feil? # En anakronisme # En legitimering|En monarkisme|En periodisering # En anakronisme er noe som er plassert i feil tid. Brevet brukte ord som først kom flere hundre år senere.
3 # Hvorfor møtte Galilei motstand? # Læren utfordret kirkens tolkning av Bibelen # Han hadde stjålet teleskopet sitt fra paven|Kirken var imot alle former for matematikk|Han nektet å skrive på et språk folk kunne forstå # Kirken støttet også mye forskning. Striden handlet både om bevis, makt og hvem som hadde rett til å tolke.
3 # Hva var nytt i den vitenskapelige metoden på 1600-tallet? # At påstander skulle prøves med målinger og forsøk # At man begynte å tenke på naturen|At all kunnskap måtte finnes hos Aristoteles|At bare prester kunne forske # Folk hadde tenkt og målt før, men nå ble systematisk prøving et krav.
3 # Hvem merket minst til renessansen mens den varte? # Bønder og folk flest på landet # Rike kjøpmenn i Firenze|Studenter ved universitetene|Kunstnere ved fyrstehoff # Leseferdigheten var lav, og hverdagen fulgte årstidene som før.
4 # Renessansens lærde kalte tiden før seg for «mørk». Hva bør vi si om det? # Det var et partsinnlegg som løftet fram dem selv # Det er riktig, for ingen kunne lese i middelalderen|Det var et nøytralt faguttrykk uten vurdering|Det var paven som fant på uttrykket # Den som skaper et brudd, får sin egen tid til å skinne. Middelalderen ga blant annet universiteter, katedraler og ny teknikk.
4 # En historiker spør om kvinner hadde noen renessanse. Hva er poenget med spørsmålet? # At perioder kan se annerledes ut for ulike grupper # At kvinner ikke fantes i kildene fra 1400-tallet|At renessansen ble oppfunnet av kvinner|At periodeinndelinger er forbudt i dag # Spørsmålet er kjent fra historikeren Joan Kelly. Hun mente at mange kvinner fikk færre muligheter i denne perioden.
4 # Hvordan henger renessansen sammen med kulturmøter? # Den bygde også på arabisk og bysantinsk kunnskap # Den ble til i Europa helt uten kontakt med andre kulturer|Den kom til Europa med Columbus i 1492|Den stanset all handel med øst # Greske håndskrifter kom fra Bysants, og arabiske verk i medisin og matematikk var pensum ved universitetene.
5 # Hva er den beste sammenligningen mellom boktrykk og internett? # Begge gjorde det billig å spre både kunnskap og feil # Begge førte raskt til mer fred og enighet mellom land|Begge ble oppfunnet av kirken for å spre Bibelen|Begge gjorde sensur helt umulig # Også trykkpressen spredte rykter og hets. Trykte håndbøker om hekseri er ett eksempel.
5 # Et skilt på en utstilling sier: «Her begynte den moderne verden.» Hva er den beste kritiske kommentaren? # At utviklingen var gradvis, med røtter flere steder # At den moderne verden egentlig begynte i middelalderen i Norge|At skiltet burde ha stått på latin|At bare kunstnere kan si hva som er moderne # Tydelige begynnelser gjør historien enkel å fortelle, men de skjuler kontinuitet og andre bidrag.
5 # Hva viser saken mot Galilei best i dag? # At kunnskap og makt kan komme i konflikt # At religion og vitenskap alltid er fiender|At forskere alltid får rett med en gang|At matematikk er farlig for samfunnet # Han var selv troende, og flere i kirken støttet ham. Et enkelt fiendebilde passer dårlig med kildene.
34 # Hvilke følger fikk boktrykket? # bøker ble billigere|like utgaver gjorde det lettere å rette feil|nye ideer spredte seg raskere # alle i Europa lærte å lese i løpet av ti år|håndskrift forsvant helt # Leseferdigheten økte langsomt over flere hundre år.
45 # Hva kan brukes som argument for at renessansen var et brudd? # ny vekt på å prøve påstander|boktrykket|nytt verdensbilde # at bøndene levde omtrent som før|at universitetene alt var 300 år gamle # De to siste taler for kontinuitet. En god drøfting tar med begge.`,
  P: `1 # Renessansen begynte i Italia. # Renessansen begynte i Norge.
2 # Mange humanister var troende kristne. # Humanistene i renessansen var mot all religion.
2 # Det fantes trykkekunst i Asia før Gutenberg. # Gutenberg var den første i verden som trykte noe på papir.
3 # Livet til bøndene endret seg lite på grunn av renessansen. # Renessansen ga de fleste bønder et helt nytt liv.
3 # Trykte bøker spredte både kunnskap og fordommer. # Trykte bøker spredte bare kunnskap som var prøvd.
4 # Middelalderen hadde universiteter. # De første universitetene kom etter renessansen.
5 # En periode kan både ha brudd og kontinuitet. # Når en ny periode begynner, er alt fra den gamle borte.`,
  B: `1 # renessanse # gjenfødelse av antikkens kunst og tanker # renessansen
1 # boktrykk # masseproduksjon av tekst med typer og presse # boktrykkerkunsten
2 # humanisme # studiet av antikkens tekster med mennesket i sentrum # =
2 # mesén # en rik person som støtter kunstnere
2 # heliosentrisk # verdensbilde med sola i sentrum # =
2 # geosentrisk # verdensbilde med jorden i sentrum # =
3 # anakronisme # noe som er plassert i feil tid # =
3 # sensur # at myndigheter hindrer ytringer i å bli spredt # =
3 # observasjon # å undersøke noe ved å iaktta det nøye # =
4 # empiri # kunnskap som bygger på erfaring og observasjon`,
  R: `23 # Sett oppdagelsene i rekkefølge. Den eldste skal først. # Gutenberg trykker med løse typer|Kopernikus plasserer sola i midten|Galilei beskriver månene rundt Jupiter|Newton publiserer loven om tyngdekraften # Ca. 1450, 1543, 1610 og 1687. Den ene bygde på den andre.`,
  A: `23 # Koble personen til bidraget. # Gutenberg = trykkpresse med løse typer|Kopernikus = sola i sentrum|Galilei = observasjoner med teleskop|Machiavelli = politikk slik den er|Valla = avsløring av en forfalskning # Alle utfordret på hver sin måte en gammel autoritet.`,
  Y: `3 # Valla avslørte et falskt brev ved å undersøke [språket|papiret|seglet]. Brevet inneholdt ord fra en [senere|tidligere|ukjent] tid, altså en [anakronisme|renessanse|allianse]. # Dette er kildekritikk, nesten 600 år før din egen.
4 # Renessansen var et [brudd|ukjent begrep|forbud] i kunst og kunnskap for noen, men preget av [kontinuitet|revolusjon|flukt] for de fleste. Svaret avhenger av [hvem vi spør om|hvilken farge vi velger|hvor mange malerier som finnes]. # Slik blir en drøfting mer presis.`,
  S: [{ g: [2, 3, 4, 5], sp: "Peker dette mot brudd eller kontinuitet?", k: ["Brudd", "Kontinuitet"], t: `0 # Bøker kan trykkes i hundrevis av like eksemplarer.
0 # Sola plasseres i sentrum av verdensbildet.
0 # Forskere krever at påstander skal prøves.
0 # Malere tar i bruk sentralperspektiv.
1 # De fleste lever fortsatt av jordbruk.
1 # Universitetene underviser fortsatt på latin.
1 # Kongen styrer fortsatt av Guds nåde.
1 # De fleste kvinner har fortsatt få rettigheter.
1 # Kirken preger fortsatt hverdag og høytid.`, hint: "Er det noe nytt, eller noe som fortsetter?" }],
  K: [[kilde("Min håndverksbror ler av meg fordi jeg har kjøpt en bok. Hva skal en skomaker med bok? Men den kostet meg to dagers lønn, og min fars prest betalte en ku for sin.", "dagbok", "Skomaker i en tysk by, " + TENKT, "rundt 1520"), `2 # Hva forteller kilden om prisen på bøker? # De var blitt billigere # De var blitt dyrere|De var gratis for håndverkere|De kunne bare kjøpes av prester # Han sammenligner to dagers lønn med prisen på en ku.
3 # Hva sier latteren til håndverksbroren om samfunnet? # Lesing var fortsatt uvanlig i den gruppen # Det var forbudt for håndverkere å eie bøker|Skomakere tjente bedre enn prester|Alle håndverkere kunne lese # Teknikken endret seg raskere enn vanene.
5 # Kilden er tenkt. Hvilken ekte kilde kunne best ha prøvd påstanden om pris? # Regnskapet til en bokhandler # Et portrett av en skomaker|En roman fra vår tid|Et bykart # Regnskaper og testamenter viser hvem som eide bøker, og hva de kostet.`]],
  rask: `Betyr gjenfødelse # renessanse # reformasjon|revolusjon|reaksjon
Løse typer i Mainz # Gutenberg # Luther|Galilei|Valla
Sola i midten # heliosentrisk # geosentrisk|demokratisk|empirisk
Jorden i midten # geosentrisk # heliosentrisk|historisk|empirisk
Skrev «Fyrsten» # Machiavelli # Kopernikus|Luther|Newton
Støtter kunstnere # mesén # vasall|hanseat|asket
Feil i tid # anakronisme # empirisme|monopol|anarki
Dømt av kirken i 1633 # Galilei # Newton|Kopernikus|Gutenberg`
});

/* ============================== OPPDAGELSENE ============================== */
FIG.reiser = () => F.kart("verden", { utsnitt: [-38, -100, 60, 95], linje: [{ p: [[37.2, -7], [28, -16], [24, -74.5]], farge: "rod", navn: "Columbus 1492" }, { p: [[38.7, -9.2], [15, -24], [-20, -20], [-34.6, 18.5], [-15, 41], [11.3, 75.8]], farge: "bla", navn: "Da Gama 1498" }] });
FIG.utveksling = () => spalter([["Fra Amerika", "gronn", ["mais og potet", "tomat og bønner", "kakao og tobakk"]], ["Til Amerika", "rod", ["hest, ku og gris", "hvete og sukkerrør", "kopper og meslinger"]]]);
his({
  id: "sf12-oppdagelser", navn: "Oppdagelser og kolonier", ikon: "⛵", om: "Hva skjedde da verdensdelene ble knyttet sammen etter 1492?", tips: "Spør alltid hvem som «oppdaget» hva. Det bodde folk der fra før.",
  forklar: () => [
    { t: "Mot slutten av 1400-tallet lette **Portugal** og **Spania** etter sjøveier til krydder og gull i Asia. I 1492 kom **Columbus** til Karibia. I 1498 nådde **Vasco da Gama** India rundt Afrika. Kompass, kart, bedre skip og kunnskap fra arabiske og asiatiske sjøfolk gjorde reisene mulige.", f: FIG.reiser() },
    { t: "**«Oppdaget»** er sett fra Europa. I Amerika levde kanskje rundt 60 millioner mennesker, i alt fra små samfunn til riker som **aztekernes** og **inkaenes**. Nordboere hadde vært i Nord-Amerika rundt år 1000. Mange historikere sier heller møte, invasjon eller kolonisering.", f: F.tidslinje([[1000, "Nordboere", "graa"], [1492, "Columbus", "rod"], [1521, "Aztekerriket faller", "oransje"], [1532, "Inkariket angripes", "lilla"]], { fra: 950, til: 1600 }) },
    { t: "**Hvorfor vant få spanjoler over store riker?** Sykdommer urfolk ikke hadde motstandskraft mot, var viktigst. I tillegg fikk Cortés hjelp av titusener av soldater fra folk som var fiender av aztekerne eller styrt av dem. Hester og stål betydde også noe.", f: F.tabell([["Grunn", "Hva den betydde"], ["Sykdom", "svært mange døde, også ledere"], ["Allierte", "titusener av soldater"], ["Hester og stål", "en fordel i kamp"]]) },
    { t: "**Den columbianske utvekslingen.** Planter, dyr og sykdommer krysset havet. Potet og mais ga mer mat i Europa, Afrika og Asia. I Amerika falt folketallet kanskje med opptil ni tideler på litt over hundre år. Det er en av de største befolkningskatastrofene vi kjenner.", f: FIG.utveksling() },
    { t: "**Koloniene** skulle gi rikdom til hjemlandet. Sølv fra **Potosí** i dagens Bolivia betalte for kriger i Europa og varer fra Kina. Urfolk ble tvunget til å arbeide i gruvene. Presten **Las Casas** protesterte og fikk i stand en debatt om urfolks rettigheter.", f: F.flyt(["Tvangsarbeid i Potosí", "Sølv til Spania", "Betaler kriger og varer", "Sølv ender ofte i Kina"], { farger: ["rod", "graa", "lilla", "gul"] }) },
    { t: "**Bærekraft:** Sukkerplantasjer krevde hogst av skog og slitte ut jorden på få tiår. Så flyttet man videre til neste øy. **Vanlig feil:** å framstille urfolk bare som ofre. De forhandlet, gjorde motstand, tilpasset seg, og mange av folkene finnes i dag." }
  ],
  H: `1000 # Nordboere i Vinland # folk fra Grønland bodde en kort tid i Nord-Amerika # 25
1415 # Ceuta # Portugal erobret en by i Nord-Afrika
1492 # Columbus # tre spanske skip nådde Karibia
1494 # Tordesillas # Spania og Portugal delte verden mellom seg på et kart
1498 # Vasco da Gama # portugisiske skip nådde India rundt Afrika
1521 # Aztekerriket faller # Cortés og hans allierte inntok Tenochtitlán
1522 # Første jordomseiling # et av skipene fra Magellans ferd kom hjem
1545 # Sølv i Potosí # spanjolene begynte gruvedrift i Andesfjellene`,
  Q: `1 # Hvor kom Columbus i 1492? # Til Karibia # Til India|Til Brasil|Til Japan # Han trodde selv at han var kommet til Asia. Derfor ble urfolk kalt «indianere».
1 # Hvem fant sjøveien fra Europa til India rundt Afrika? # Vasco da Gama # Marco Polo|Leiv Eiriksson|Hernán Cortés # Han nådde Calicut i India i 1498, blant annet med hjelp av en lokal los.
1 # Hvilken plante kom fra Amerika til Europa? # Potet # Hvete|Ris|Sukkerrør # Poteten kom fra Andesfjellene. De andre kom den motsatte veien.
1 # Hvilket rike hadde hovedstaden Tenochtitlán? # Aztekerriket # Inkariket|Romerriket|Songhai # Byen lå der Mexico by ligger i dag, og var større enn de fleste byer i Europa.
2 # Hva var hovedmålet for de portugisiske reisene rundt Afrika? # Å handle direkte med Asia og Afrika # Å bevise at jorden er rund|Å finne land til fattige bønder|Å lete etter vikingenes bosetninger # Krydder og gull ble dyrt gjennom mellomledd. Lærde i Europa visste for lengst at jorden er rund.
2 # Hva var avtalen i Tordesillas i 1494? # Spania og Portugal delte nye områder # Urfolk i Amerika fikk beholde landet sitt|Slavehandel ble forbudt i hele Europa|England fikk styre hele Nord-Amerika # Ingen av dem som bodde i områdene, ble spurt.
2 # Hva var den viktigste årsaken til at så mange urfolk døde? # Nye sykdommer # Uår og tørke|Krig mellom Spania og Portugal|Vulkanutbrudd # Kopper, meslinger og influensa rammet folk uten motstandskraft. Krig, sult og tvangsarbeid gjorde det verre.
2 # Hva ble hentet ut fra Potosí? # Sølv # Kaffe|Bomull|Olje # Gruvebyen i Andes var på 1600-tallet en av de største byene i Amerika.
2 # Hvem var Las Casas? # En prest som forsvarte urfolk mot overgrep # En kaptein som var med på den første ferden rundt jorden|En konge som sendte skip fra Portugal|En aztekisk hærfører # Han skrev skarpt om det han hadde sett i koloniene. Boken kom ut i 1552. Tidlig foreslo han å bruke afrikanske slaver i stedet for urfolk. Det angret han på senere.
3 # Hvorfor allierte Tlaxcala seg med spanjolene mot aztekerne? # Aztekerne var en gammel og mektig fiende # De ønsket å bli undersåtter av den spanske kongen|De trodde spanjolene ville avskaffe all krig|De hadde fått ordre om det fra Columbus # Urfolk hadde sin egen politikk. Uten allierte hadde Cortés neppe lyktes.
3 # Hvorfor ga poteten og maisen stor vekst i folketallet andre steder i verden? # De ga mye mat på lite jord # De kunne bare dyrkes av rike|De tålte ikke frost og måtte spises fort|De erstattet all annen mat i løpet av ett år # I Norge ble poteten vanlig først rundt 1800.
3 # Hva var problemet med at Spania fikk så mye sølv? # Prisene steg, og pengene gikk til krig # Sølvet forsvant på bunnen av havet|Ingen andre land ville ta imot sølv|Sølvet var falskt # Prisveksten på 1500-tallet rammet folk med fast lønn. Spania bygde lite egen produksjon.
3 # Hvordan skadet sukkerproduksjonen naturen på øyene i Karibia? # Skog ble hogd, og jorden ble utpint # Havet ble så salt at fisken forsvant|Skogen vokste seg for tett til å dyrke noe|Det ble for kaldt til å dyrke mat # Kokingen av sukker krevde enorme mengder ved. Da jorden var brukt opp, flyttet produksjonen videre.
3 # Hva ga europeiske makter seg selv som begrunnelse for koloniene? # Kristendom, ære og økonomisk gevinst # At urfolk hadde bedt dem komme|At Amerika var helt uten mennesker|At alle folk er like mye verd # Religionen ga erobringen en god samvittighet, samtidig som den også ga motstemmer som Las Casas.
4 # I Kina sendte keiseren store flåter ut i Det indiske hav fra 1405 til 1433, og så stanset det. Hva lærer det oss? # At teknikk alene ikke avgjør hvem som koloniserer # At Kina aldri klarte å bygge skip som tålte åpent hav|At det var i Europa kompasset først ble oppfunnet|At Kina ikke visste om andre land # Zheng Hes skip var trolig langt større enn Columbus sine. Politiske valg og mål betydde mer enn teknikk.
4 # Hvordan henger folketapet i Amerika sammen med slavehandelen fra Afrika? # Kolonistene manglet arbeidskraft og brukte tvang # Folk fra Afrika flyttet frivillig til gårder som sto tomme|Slavehandelen førte til at urfolk fikk tilbake jorden|Det er ingen sammenheng mellom de to # Plantasjer og gruver krevde mye arbeid. Løsningen ble en av historiens største forbrytelser.
4 # De fleste skriftlige kildene om erobringen er skrevet av spanjoler. Hva finnes ellers? # Tekster og bilder laget av urfolk selv # Bare arkeologiske funn, uten noen form for tekst|Brev fra aztekerne til paven i Roma|Dagboken til kongen i Tenochtitlán # Blant annet beretninger på nahuatl, samlet på 1500-tallet, forteller om erobringen fra den andre siden.
4 # Hvorfor er ordet «kolonisering» mer presist enn «oppdagelse» for tiden etter 1500? # Det sier at noen tok makt over andres land # Det er et nyere ord og derfor mer riktig|Det gjelder bare områder uten mennesker|Det handler om hvem som tegnet kartet først # Ordvalget bestemmer hvem som er hovedperson i setningen.
5 # I flere land er Columbus-dagen omdøpt til en dag for urfolk. Hva er dette et eksempel på? # Historiebruk som gir andre stemmer plass # At forskere har bevist at Columbus aldri har levd|At kildene om 1492 er blitt borte|At historien nå er ferdig diskutert # Fortiden er den samme. Det som endres, er hva vi velger å feire, og hvem sin erfaring som teller.
5 # Hva er den beste parallellen mellom sukkerøyene og miljøproblemer i dag? # Kostnaden rammer et annet sted enn der varen brukes # Sukker er fortsatt den største miljøtrusselen|Naturen retter seg alltid opp igjen av seg selv|Bare fattige land forurenser # Den som kjøpte sukker i Europa, så aldri den utpinte jorden. Lange varekjeder skjuler følgene også i dag.
5 # En tekst sier: «Europeerne vant fordi de var mest utviklet.» Hva er den beste innvendingen? # Den overser sykdom og allierte, og rangerer folk # Europeerne tapte egentlig alle slagene mot aztekerne og inkaene|Aztekerne hadde nøyaktig de samme våpnene og dyrene|Historikere skal ikke prøve å forklare hvorfor noen vant # Tenochtitlán hadde vannforsyning og orden som imponerte spanjolene. Påstanden gjør et resultat til en rangering av folk.
34 # Hva bidro til at aztekerriket falt? # allierte blant andre urfolk|kopper|hester og stålvåpen # at spanjolene var flere enn aztekerne|at riket var ubebodd # Cortés hadde bare noen hundre egne menn da han kom.
45 # Hva hører med i den columbianske utvekslingen? # mais til Afrika|hester til Amerika|potet til Europa|meslinger til Amerika # silke til Romerriket|vikingskip til Grønland # Begrepet gjelder utvekslingen over Atlanterhavet etter 1492.`,
  P: `1 # Det bodde millioner av mennesker i Amerika før 1492. # Amerika var nesten tomt for mennesker før 1492.
2 # Hester kom til Amerika med europeerne. # Aztekerne red på hester da spanjolene kom.
2 # Columbus trodde at han var kommet til Asia. # Columbus visste at han hadde funnet en ukjent verdensdel.
3 # Urfolk var ofte uenige seg imellom om hvordan de skulle møte spanjolene. # Alle urfolk sto samlet mot spanjolene.
3 # Mange lærde i Europa visste at jorden var rund lenge før Columbus. # Alle i Europa trodde at jorden var flat til 1492.
4 # Sølv fra Amerika knyttet sammen handelen i Europa og Asia. # Sølvet fra Amerika ble brukt bare i Amerika.
5 # Urfolk i Amerika lever i dag og bruker egne språk. # Urfolkene i Amerika forsvant helt på 1500-tallet.`,
  B: `1 # koloni # et område som styres av et annet land # kolonier
1 # urfolk # folk med røtter i et område fra før andre tok makten der # =
2 # conquistador # spansk erobrer i Amerika
2 # den columbianske utvekslingen # utveksling av planter, dyr og sykdommer etter 1492
2 # kolonisering # å ta kontroll over andres land og folk # =
2 # misjon # arbeid for å få andre til å ta imot en religion # =
3 # tributt # varer eller arbeid et underlagt folk må betale til herskeren
3 # inflasjon # at prisene stiger over tid # =
3 # monokultur # at store områder brukes til bare én plante # =
4 # eurosentrisk # å se verden bare fra Europas synsvinkel # =`,
  R: `23 # Sett hendelsene i rekkefølge. Den eldste skal først. # Nordboere bor en tid i Vinland|Columbus når Karibia|Vasco da Gama når India|Aztekerriket faller|Gruvedriften i Potosí begynner # Rundt 1000, 1492, 1498, 1521 og 1545.`,
  A: `23 # Koble personen til det han er kjent for. # Columbus = seilte vestover og kom til Karibia|Vasco da Gama = fant sjøveien til India|Cortés = ledet krigen mot aztekerne|Las Casas = forsvarte rettighetene til urfolk|Magellan = ledet ferden som ble den første rundt jorden # Magellan ble selv drept på Filippinene. Skipet kom hjem uten ham.`,
  Y: `3 # Folketallet i Amerika falt mest på grunn av [sykdommer|uår|utvandring]. Kolonistene løste mangelen på arbeidere med [tvang|høy lønn|maskiner], først av [urfolk|kinesere|spanjoler] og så av mennesker fra Afrika. # Befolkning, økonomi og makt henger sammen.
4 # Ordet «oppdagelse» ser hendelsen fra [Europa|Amerika|Kina]. Ordet «invasjon» ser den fra [urfolks|kongens|kapteinens] side. Historikeren må gjøre rede for [synsvinkelen|været|skipstypen]. # Et ord kan være riktig og likevel ensidig.`,
  S: [{ g: [1, 2, 3], sp: "Hvilken vei gikk det over Atlanterhavet etter 1492?", k: ["Fra Amerika", "Til Amerika"], t: `0 # potet
0 # mais
0 # tomat
0 # kakao
0 # tobakk
0 # sølv
1 # hest
1 # hvete
1 # storfe
1 # kopper
1 # sukkerrør`, hint: "Hva fantes i Europa, Asia og Afrika fra før?" },
    { g: [3, 4, 5], sp: "Er setningen skrevet fra Europas synsvinkel, fra urfolks, eller prøver den å se begge?", k: ["Fra Europa", "Fra urfolk", "Begge sider"], t: `0 # «Columbus oppdaget Amerika i 1492.»
0 # «Den nye verden lå klar for modige menn.»
0 # «Vi brakte sivilisasjonen over havet.»
1 # «Fremmede kom og tok landet vårt.»
1 # «Etter at de kom, ble landsbyene våre stille.»
1 # «De kaller det funn. Vi kaller det tap.»
2 # «I 1492 møttes to verdensdeler, med svært ulike følger.»
2 # «Spansk rikdom og urfolks tap var to sider av samme gruve.»
2 # «Erobringen lyktes delvis fordi noen urfolk så en fordel i den.»`, hint: "Hvem er «vi» eller hovedpersonen i setningen?" }],
  K: [[kilde("Gruven spiser mennesker. Åtti fra landsbyen min gikk dit, og jeg teller nitten som kom hjem. Presten sier at vi er frie. Hva kaller han da den som henter oss?", "Fortalt til en skriver", "Mann fra en landsby i Andes, " + TENKT, "rundt 1580"), `2 # Hva slags arbeid beskriver kilden? # Tvangsarbeid # Lønnet sesongarbeid|Frivillig misjon|Krigstjeneste # Landsbyene måtte sende menn til gruvene etter tur.
4 # Hva er motsetningen kilden peker på? # Frie i ord, tvunget i praksis # Fattige i gruven, rike i landsbyen|Kristne i ord, men uten kirke|Friske før, men syke etterpå # Spanske lover ga urfolk et visst vern. Praksis i gruvene var en annen.
5 # Hva må du gjøre før du bruker en slik kilde om forholdene i Potosí? # Sammenligne med lister og andre vitnemål # Oversette den til spansk og så tilbake igjen|Fjerne alt som viser følelser, fra teksten|Finne ut hva gruven heter i dag # Vitnemål gir innblikk i opplevelsen. Lister og regnskap viser hvor vanlig den var.`]],
  X: [[[1, 2, 3, 4, 5], .9, landK("verden", `12 # PT # Vasco da Gama seilte ut herfra i 1497. Trykk på landet. # Da Gama seilte fra Lisboa i Portugal. # 20 -25 62 40
12 # MX # Her lå aztekernes hovedstad Tenochtitlán. Trykk på landet. # Tenochtitlán lå der Mexico by ligger i dag.
23 # BO # Her ligger sølvbyen Potosí. Trykk på landet. # Potosí ligger høyt i Andesfjellene i Bolivia. # -56 -118 33 -25
23 # PE # Her lå Cusco, hovedstaden i Inkariket. Trykk på landet. # Cusco ligger i Peru. Inkariket strakte seg over store deler av Andes. # -56 -118 33 -25
34 # BR # Avtalen i Tordesillas gjorde at dette landet ble portugisisk. Trykk på landet. # Grensen gikk slik at kysten av Brasil havnet på den portugisiske siden. Derfor snakker folk portugisisk der.
45 # IN # Portugiserne fikk handelsstasjoner her for å kjøpe pepper. Trykk på landet. # Goa og Calicut var viktige havner i India.`)]],
  rask: `Til Karibia i 1492 # Columbus # Cortés|da Gama|Magellan
Til India i 1498 # da Gama # Columbus|Cortés|Pizarro
Erobret aztekerriket # Cortés # Columbus|Las Casas|Magellan
Sølvbyen i Andes # Potosí # Cusco|Lisboa|Sevilla
Delte verden i 1494 # Tordesillas # Roskilde|Westfalen|Augsburg
Kom fra Amerika # mais # hvete|ris|sukkerrør
Kom til Amerika # hest # potet|kakao|tomat
Forsvarte urfolk # Las Casas # Pizarro|Columbus|Cortés`
});

/* ============================== SLAVEHANDELEN ============================== */
FIG.trekant = () => F.kart("verden", { utsnitt: ATLANTEN, linje: [{ p: [[51, 0], [35, -14], [14, -20], [5.5, -.2]], farge: "bla", navn: "Våpen, tøy, alkohol" }, { p: [[5.5, -.2], [3, -25], [18.3, -64.9]], farge: "rod", navn: "Mennesker" }, { p: [[18.3, -64.9], [36, -45], [51, 0]], farge: "gronn", navn: "Sukker, bomull, rom" }] });
FIG.maal = () => F.soyler([["Brasil", 4.9, "gronn"], ["Karibia", 4.5, "rod"], ["Spansk fastland", .5, "oransje"], ["Nord-Amerika", .4, "bla"]], { enhet: "millioner (avrundede anslag)" });
his({
  id: "sf12-slavehandel", navn: "Slavehandelen over Atlanteren", ikon: "⛓️", om: "Et økonomisk system bygd på tvang. Hvem tjente, hvem gjorde motstand, og hvordan minnes vi det?", tips: "Bruk presise ord og tall. Tenk på både system og mennesker: økonomi, makt, motstand og ansvar.",
  forklar: () => [
    { t: "Fra 1500-tallet til midten av 1800-tallet ble rundt **12,5 millioner** mennesker tvunget om bord i skip i Afrika. Omtrent **10,7 millioner** overlevde reisen over Atlanterhavet. I tillegg døde svært mange på veien til kysten. Mange sier «slavegjort» i stedet for «slave», for å minne om at noen gjorde dette mot dem.", f: F.soyler([["Tvunget om bord", 12.5, "rod"], ["Nådde fram i live", 10.7, "oransje"]], { enhet: "millioner" }) },
    { t: "Handelen kalles ofte **trekanthandelen**. Skip fra Europa brakte våpen, tøy og alkohol til Afrika, mennesker til Amerika, og sukker og andre varer hjem igjen. Modellen er forenklet: Mange skip gikk direkte mellom Brasil og Afrika.", f: FIG.trekant() },
    { t: "**Hvem drev den?** Portugal, Storbritannia, Frankrike, Spania og Nederland var størst. Også afrikanske herskere og kjøpmenn deltok og tjente på salget. Men det var etterspørselen fra plantasjene i Amerika som drev systemet, og store deler av Afrika tapte mennesker, trygghet og arbeidskraft.", f: FIG.maal() },
    { t: "**Danmark–Norge var med.** Staten hadde fort på Gullkysten i dagens Ghana og sukkerøyene St. Thomas, St. Jan og St. Croix i Karibia. Rundt 100 000 mennesker ble fraktet på dansk-norske skip. Slaveskipet **Fredensborg** forliste ved Arendal i 1768, på vei hjem. Forbudet mot handelen ble vedtatt i 1792 og gjaldt fra 1803.", f: F.tidslinje([[1672, "St. Thomas blir koloni", "bla"], [1768, "Fredensborg forliser", "graa"], [1803, "Handelen forbys", "oransje"], [1848, "Slaveriet oppheves på øyene", "gronn"]], { fra: 1650, til: 1870 }) },
    { t: "**Motstand hele veien.** Slavegjorte gjorde opprør på skip og plantasjer, rømte, holdt på språk og tro og skrev sin egen historie. I Haiti vant de frihet og egen stat i 1804. På St. Croix tvang et opprør fram friheten i 1848. Også kampanjer i Europa betydde mye.", f: F.flyt(["Rømming og stille motstand", "Opprør på skip og plantasjer", "Bøker, taler og underskrifter", "Slaveriet blir forbudt"], { farger: ["gronn", "rod", "bla", "gul"] }) },
    { t: "**Rasisme som begrunnelse.** Ideen om at mennesker kan deles i mer og mindre verdifulle raser, vokste fram sammen med slaveriet og skulle forsvare det. Den er vitenskapelig feil. **Vanlig feil:** å tro at slaveriet tok slutt fordi noen få snille makthavere ombestemte seg." }
  ],
  H: `1518 # Direkte handel # den spanske kongen tillot frakt av slavegjorte rett fra Afrika til Amerika # 2
1672 # St. Thomas # St. Thomas i Karibia ble en dansk-norsk koloni # 1
1768 # Fredensborg # et slaveskip forliste utenfor Arendal på vei hjem
1789 # Boken til Equiano # en tidligere slavegjort ga ut sin livshistorie i London
1803 # Dansk-norsk forbud # det ble forbudt å frakte slavegjorte på dansk-norske skip
1804 # Haiti # en stat ble grunnlagt av tidligere slavegjorte
1848 # Frihet på øyene # slaveriet ble opphevet på St. Croix, St. Thomas og St. Jan
1888 # Brasil # slaveriet ble forbudt i det siste landet i Amerika`,
  Q: `1 # Omtrent hvor mange mennesker ble tvunget om bord i slaveskip over Atlanterhavet? # Rundt 12,5 millioner # Rundt 12 500|Rundt 125 000|Rundt 1,2 millioner # Tallet bygger på en stor database over flere titusen reiser.
1 # Hvilken vare fra plantasjene i Karibia var viktigst? # Sukker # Korn|Te|Silke # Sukker ble en hverdagsvare i Europa, laget av mennesker uten frihet.
1 # Hvor lå de dansk-norske sukkerøyene? # I Karibia # I Middelhavet|Utenfor India|Ved Island # St. Thomas, St. Jan og St. Croix. Danmark solgte dem til USA i 1917.
1 # Hva het slaveskipet som forliste ved Arendal i 1768? # Fredensborg # Mayflower|Santa Maria|Christian Radich # Vraket ble funnet i 1974 og er en av de best dokumenterte slaveskipsreisene.
2 # Hvorfor sier mange «slavegjort» i stedet for «slave»? # Det viser at noen ble fratatt friheten # Det er kortere å skrive|Det gjelder bare dem som rømte|Det er det ordet loven brukte på 1700-tallet # Ordet «slave» kan få det til å se ut som en egenskap ved personen.
2 # Hvilket område tok imot flest slavegjorte? # Brasil # Dagens USA|Mexico|De dansk-norske øyene # Nesten halvparten av dem som ble ført over havet, kom til Brasil.
2 # Når trådte det dansk-norske forbudet mot slavehandel i kraft? # I 1803 # I 1537|I 1660|I 1905 # Det ble vedtatt i 1792, men plantasjeeierne fikk over ti år på seg. Selve slaveriet fortsatte til 1848.
2 # Hva var det dansk-norske fortet Christiansborg? # Et handelssted på kysten av dagens Ghana # Et slott der kongen holdt fest i Christiania|En festning ved grensen til Sverige|Et sykehus for sjøfolk i København # Mennesker ble holdt fanget der før de ble ført om bord.
3 # Forbudet fra 1792 ga ti års utsettelse. Hva var hensikten? # At plantasjene skulle rekke å skaffe flere arbeidere # At kongen skulle rekke å bygge nye skip til handel med Kina|At de slavegjorte skulle få tid til å reise hjem|At bøndene i Norge skulle få si sin mening # Målet var at befolkningen på øyene skulle bli stor nok til at handelen ikke trengtes. Økonomi veide tungt også i reformen.
3 # Hvordan kan slavehandelen kalles et økonomisk system? # Skip, banker, plantasjer og kunder hang sammen # Noen få kapteiner sto bak alt og var de eneste som tjente på det|Alle varene ble delt likt mellom dem som deltok|Den gikk helt uten penger, bare med bytte av sukker # Mange tjente uten å møte dem som betalte prisen. Derfor er spørsmålet om ansvar vanskelig og viktig.
3 # Hvilken virkning hadde slavehandelen på mange samfunn i Vest-Afrika? # Mer krig, utrygghet og tap av unge voksne # Raskere vekst i folketallet enn i Europa|Slutt på all handel mellom afrikanske riker|At alle områder ble styrt av Danmark–Norge # Etterspørselen gjorde det lønnsomt å ta fanger. Virkningene var ulike fra område til område.
3 # Hvordan ble slaveriet forsvart i samtiden? # Med rasistiske ideer og økonomiske argumenter # Med at de slavegjorte selv hadde stemt for det|Med vitenskapelige bevis som fortsatt gjelder|Med at ingen i Europa visste om det # Menneskesyn ble formet for å passe med inntektene. Slike ideer levde videre lenge etter forbudet.
3 # Hva var viktigst for at Haiti ble fritt i 1804? # Opprøret til de slavegjorte selv # Et vedtak i det britiske parlamentet|En gave fra den franske kongen|Hjelp fra den spanske kirken # Opprøret begynte i 1791. Det skremte plantasjeeiere og inspirerte slavegjorte i hele Amerika.
4 # Afrikanske herskere solgte også mennesker. Hva er en god måte å ta det med på? # Som en del av systemet, uten å frita kjøperne # Som et bevis på at europeere ikke hadde noe ansvar for handelen|Det bør utelates, for det passer ikke i fortellingen|Som et bevis på at alle i Afrika støttet handelen # Mange afrikanere var ofre eller gjorde motstand. Ansvar kan deles uten å bli like stort for alle.
4 # Skipslister og regnskap er viktige kilder til slavehandelen. Hva er en svakhet ved dem? # De slavegjortes egne stemmer mangler # De ble skrevet av slavegjorte og er derfor ensidige|De ble laget lenge etter at handelen var slutt|De nevner aldri hvor mange som var om bord # Derfor er beretninger, sanger, arkeologi og muntlig tradisjon viktige tillegg.
4 # Hva hadde slavehandelen med folk i Norge å gjøre? # Sjøfolk, varer og skattepenger knyttet landet til den # Ingenting, for den foregikk bare i Karibia|Norge hadde egne kolonier utenfor kongens kontroll|De fleste norske bønder eide plantasjer # Nordmenn arbeidet på skip, på fortene og på øyene. Sukker ble spist her, og Danmark–Norge var én stat.
4 # Hvorfor er 1803 et dårlig svar på når slaveriet tok slutt i Danmark–Norge? # Bare handelen ble forbudt, ikke slaveriet # Forbudet ble aldri undertegnet av kongen selv|Forbudet gjaldt bare skip som kom fra Sverige|Slaveriet var alt opphevet i 1660 # Handel med mennesker og det å eie mennesker var to ulike spørsmål i loven.
5 # En by diskuterer en statue av en kjøpmann som tjente på slavehandel. Hva bør en historiker bidra med? # Kunnskap om mannen og om hvorfor statuen kom # En gjennomgang av hvilken stein statuen er laget av|Et råd om å glemme alt som er ubehagelig fra fortiden|En avgjørelse som alle innbyggerne må godta # Avgjørelsen er politisk. Historikeren kan gjøre debatten bedre ved å skille hendelsen fra minnet om den.
5 # Hva er den beste sammenhengen mellom slavehandelen og rasisme i dag? # Ideer og ulikhet kan leve videre etter at loven er endret # Det er ingen sammenheng, for slaveriet er forbudt i alle land nå|Alle fordommer i dag stammer fra tiden med plantasjer|Rasismen forsvant da handelen ble forbudt # Dette kaller vi ofte ettervirkninger. De må undersøkes konkret i hvert samfunn.
5 # På 1790-tallet sluttet mange husholdninger i Storbritannia å kjøpe sukker laget av slavegjorte. Andre fortsatte. Hva kan vi lære av å studere begge gruppene? # Hvordan vanlige valg inngikk i et stort system # At de som kjøpte sukker, hadde hele skylden alene|At sukker ble regnet som usunt også den gangen|At ingen i Europa visste hva som foregikk # Boikotten viser at kunnskapen fantes, og at folk kunne velge ulikt.
34 # Hvilke former for motstand brukte slavegjorte? # rømming|opprør|å bevare egne språk og tradisjoner|å skrive om sitt eget liv # å stemme ved valg i Europa|å sende ambassadører til FN # Motstand kan være åpen eller skjult.
45 # Hva bidro til at slavehandelen til slutt ble forbudt? # opprør blant slavegjorte|kampanjer og underskrifter|endrede økonomiske interesser # at alle plantasjeeiere ønsket det|et påbud fra Romerriket # Historikere er uenige om hvor mye hver årsak betydde.
34 # Hva viser figuren om hvor de slavegjorte ble ført? # De fleste kom til Brasil og Karibia # De fleste kom til dagens USA|Alle områder tok imot omtrent like mange|Nesten ingen kom til Karibia # USA får mye plass i film og bøker, men tok imot under en tjuedel av dem som kom fram. # Sammenlign de to høyeste søylene med de to laveste. # maal`,
  P: `1 # Danmark–Norge deltok i slavehandelen over Atlanterhavet. # Danmark–Norge var aldri innblandet i slavehandelen.
2 # Rundt 100 000 mennesker ble ført over havet på dansk-norske skip. # Dansk-norske skip fraktet aldri mennesker, bare sukker.
2 # Slaveriet på de dansk-norske øyene fortsatte etter 1803. # Slaveriet på de dansk-norske øyene tok slutt i 1803.
3 # Slavegjorte gjorde motstand på mange måter. # Slavegjorte gjorde aldri motstand.
3 # Nesten halvparten av de slavegjorte ble ført til Brasil. # Nesten alle slavegjorte ble ført til dagens USA.
4 # Rasistiske ideer ble brukt til å forsvare slaveriet. # Rasistiske ideer bygger på god vitenskap fra 1700-tallet.
5 # Minnet om slavehandelen angår også norsk historie. # Slavehandelen er bare en del av amerikansk historie.`,
  B: `1 # slavegjort # et menneske som er fratatt friheten og behandlet som eiendom # slavegjorte
1 # plantasje # et stort jordbruk som dyrker én vare for salg # plantasjer
2 # trekanthandelen # handel mellom Europa, Afrika og Amerika # =
2 # abolisjonist # en som arbeidet for å avskaffe slaveriet
2 # midtpassasjen # reisen over Atlanterhavet med slavegjorte mennesker
2 # rasisme # å mene at noen mennesker er mindre verd på grunn av opphav # =
3 # boikott # å la være å kjøpe noe i protest # boikotte
3 # diaspora # et folk som er spredt langt fra hjemlandet # =
4 # ettervirkning # en følge som varer lenge etter at hendelsen er over # ettervirkninger`,
  R: `23 # Sett hendelsene i dansk-norsk historie i rekkefølge. # St. Thomas blir koloni|Fredensborg forliser ved Arendal|Kongen vedtar et forbud mot slavehandelen|Forbudet trer i kraft|Slaveriet oppheves på øyene # 1672, 1768, 1792, 1803 og 1848.`,
  A: `34 # Hvem kan ha sagt dette på 1700-tallet? # plantasjeeier = «Uten tvang blir det ikke noe sukker.»|abolisjonist = «Ingen pris på sukker kan rettferdiggjøre dette.»|sjømann = «Jeg tok hyre uten å vite hva lasten var.»|slavegjort som rømte = «De skrev et tall. Jeg har et navn.»|kjøpmann = «Investeringen er god, men risikoen er høy.» # Ingen av setningene er sitater. De viser hvor ulike posisjonene i systemet var.`,
  Y: `3 # Forbudet i 1792 gjaldt [handelen|slaveriet|sukkeret], men ikke [slaveriet|skipene|kongen]. Det tok over [50|5|500] år før menneskene på øyene ble frie. # Fra 1792 til 1848 er det 56 år.
4 # Regnskapene viser [antall og priser|tanker og håp|drømmer], men sier lite om [erfaringene til|vekten av|alderen på] menneskene. Derfor trengs også [beretninger|valutakurser|værmeldinger]. # Ulike kilder svarer på ulike spørsmål.`,
  S: [{ g: [2, 3, 4], sp: "Er dette en årsak til, en del av eller en følge av slavehandelen?", k: ["Årsak", "Del av systemet", "Følge"], t: `0 # Plantasjeeiere vil ha billig arbeidskraft.
0 # Etterspørselen etter sukker vokser i Europa.
0 # Mange urfolk i Amerika er døde av sykdom.
1 # Fort på kysten av Vest-Afrika
1 # Forsikring av skip og last
1 # Skip som seiler mellom tre verdensdeler
1 # Regnskap over mennesker som last
2 # Afrikansk musikk og språk preger Brasil.
2 # Mange samfunn i Vest-Afrika mister unge voksne.
2 # Rasistiske ideer lever videre etter forbudet.`, hint: "Kom det før og drev det fram, skjedde det underveis, eller kom det etterpå?" }],
  K: [[kilde("Jeg sto på kaien da skipet kom hjem. Alle snakket om lasten, om sukkeret og elfenbeinet. Ingen sa hva det hadde hatt om bord imellom. Da jeg spurte far, ba han meg holde munn.", "erindring", "Datter av en skipsreder, " + TENKT, "rundt 1780"), `2 # Hva er det ingen vil si? # At skipet hadde fraktet mennesker # At sukkeret var ødelagt av sjøvann|At skipet var stjålet fra kongen|At faren hadde vært syk # Tausheten viser at noen visste at dette ikke tålte dagens lys.
4 # Hva viser kilden om kunnskap og ansvar? # At folk kunne vite uten å snakke om det # At ingen i Europa hadde hørt om handelen|At barn drev handelen|At ansvaret bare lå hos kapteinen # Stillhet er også et spor. Historikere spør derfor hva kildene lar være å si.`]],
  X: [[[1, 2, 3, 4, 5], .9, landK("verden", `12 # GH # Her hadde Danmark–Norge fort på kysten. Trykk på landet. # Christiansborg lå i Accra i dagens Ghana.
23 # BR # Dette landet tok imot flest slavegjorte og forbød slaveriet sist i Amerika, i 1888. Trykk på landet. # Brasil tok imot nesten fem millioner mennesker.
34 # HT # Her vant slavegjorte frihet og egen stat i 1804. Trykk på landet. # Haiti var en fransk koloni som het Saint-Domingue. # 4 -95 34 -52
34 # US # Dette landet kjøpte de tidligere dansk-norske øyene i 1917. Trykk på landet. # Øyene heter i dag De amerikanske jomfruøyene.`, { utsnitt: ATLANTEN })]]
});

/* ============================== REFORMASJONEN ============================== */
his({
  id: "sf12-reformasjon", navn: "Reformasjonen", ikon: "📜", om: "Hvordan en strid om tro ble en omveltning i makt, språk og økonomi.", tips: "Skill mellom troen (hva Luther mente) og makten (hvem som tjente på bruddet med paven).",
  forklar: () => [
    { t: "Rundt 1500 var Vest-Europa samlet i én kirke under paven. Kirken eide mye jord og hadde egne lover. Mange kritiserte den, blant annet for salg av **avlat**, brev som skulle korte ned straffen for synd. I **1517** skrev munken **Martin Luther** 95 teser mot avlatshandelen i Wittenberg.", f: F.kart("europa", { utsnitt: [41, -3, 61, 24], punkt: [["Wittenberg", 51.87, 12.65], STED("Roma", "lilla"), ["Worms", 49.63, 8.36, "graa", "v"], ["Genève", 46.2, 6.14, "gronn", "v"], STED("København", "bla", "v")] }) },
    { t: "Luther mente at mennesket blir frelst **ved tro**, ikke ved gode gjerninger eller penger. **Bibelen** var høyeste autoritet, ikke paven. Da trengte folk å forstå den. Han oversatte Bibelen til tysk, og boktrykkerne spredte skriftene hans i store opplag.", f: spalter([["Katolsk lære", "lilla", ["paven leder kirken", "sju sakramenter", "helgener og klostre"]], ["Luthersk lære", "bla", ["Bibelen er høyeste autoritet", "to sakramenter", "prester kan gifte seg"]]]) },
    { t: "**Hvorfor støttet fyrstene ham?** Noen av overbevisning, men de kunne også ta over kirkens jord, inntekter og makt. Kirken ble en del av staten. I **Augsburg i 1555** ble det bestemt at fyrsten avgjorde troen i sitt område.", f: F.flyt(["Luther bryter med paven", "Fyrsten beskytter Luther", "Fyrsten tar over kirkens jord", "Kirken blir en del av staten"], { farger: ["bla", "gul", "oransje", "rod"] }) },
    { t: "**I Norge kom reformasjonen ovenfra.** Christian 3. vant en borgerkrig i Danmark og innførte den nye troen i 1536. Den siste erkebiskopen, **Olav Engelbrektsson**, flyktet i 1537. Norge mistet riksrådet og ble i praksis styrt fra København. Kirken eide over 40 prosent av all jord i landet. Kongen tok jorden til biskopene og klostrene, og fikk kontroll over resten.", f: F.soyler([["Før: kirken", 44, "lilla"], ["Før: kongen", 4, "gul"], ["Kongen i 1661", 31, "oransje"]], { enhet: "% av jorden (anslag)" }) },
    { t: "**Følger på kort og lang sikt.** Klostre ble lagt ned, og helgendyrking ble forbudt, men mange holdt på gamle skikker i generasjoner. Bibelen kom på dansk i 1550, og dansk ble skriftspråket. Kravet om å kunne katekismen førte til konfirmasjon i 1736 og skole for alle på landet i 1739.", f: F.tidslinje([[1537, "Reformasjonen i Norge", "bla"], [1550, "Bibel på dansk"], [1736, "Konfirmasjon", "gronn"], [1739, "Skole på landet", "oransje"]], { fra: 1500, til: 1760 }) },
    { t: "**Vanlig feil:** å tro at reformasjonen ga religionsfrihet. Den nye kirken var like streng: I Danmark–Norge var bare den lutherske læren lovlig, og katolske prester risikerte dødsstraff. Den katolske kirken svarte med egne reformer, og religion og makt ga Europa over hundre år med kriger." }
  ],
  H: `1517 # Luthers teser # en munk i Wittenberg kritiserte avlatshandelen
1521 # Worms # Luther nektet å trekke tilbake skriftene sine
1534 # Bibel på tysk # hele Bibelen kom ut i Luthers oversettelse
1537 # Norge blir luthersk # erkebiskopen flyktet, og kongen tok over kirken
1555 # Augsburg # fyrstene fikk bestemme troen i sine områder
1618 # Trettiårskrigen # en lang krig om makt og tro begynte
1648 # Westfalen # fredsavtaler avsluttet krigen i Tyskland
1736 # Konfirmasjon # alle unge måtte lære katekismen og bli bekreftet i kirken`,
  Q: `1 # Hvem skrev 95 teser mot avlat i 1517? # Martin Luther # Olav Engelbrektsson|Christian 3.|Jean Calvin # Han var munk og professor i Wittenberg.
1 # Hva var avlat? # Brev som skulle korte ned straffen for synd # En skatt til kongen på salt og andre varer|En bot for å komme for sent til gudstjenesten|Et løfte om å bli prest # Pengene gikk blant annet til å bygge Peterskirken i Roma.
1 # Når ble reformasjonen innført i Norge? # I 1537 # I 1349|I 1660|I 1814 # Det skjedde etter påbud fra kongen i København.
1 # Hva mente Luther var den høyeste autoriteten i trosspørsmål? # Bibelen # Paven|Kongen|Erkebiskopen # Derfor ble det viktig at folk kunne høre og lese den på sitt eget språk.
2 # Hvem var Olav Engelbrektsson? # Den siste katolske erkebiskopen i Nidaros # Den første lutherske kongen over Danmark–Norge|En boktrykker i Wittenberg|En dansk hærfører # Han ledet også det norske riksrådet og prøvde å verne både kirken og riket. Han flyktet i 1537.
2 # Hva skjedde med jorden til kirken i Norge? # Kongen tok den # Bøndene fikk den gratis|Paven solgte den til Sverige|Klostrene beholdt den # Kongen ble med ett den største jordeieren. Bøndene fikk ny landherre, ikke egen jord.
2 # Hvilket språk ble brukt i kirken i Norge etter reformasjonen? # Dansk # Norrønt|Tysk|Samisk # Bibel og salmebok kom på dansk. Norsk skriftspråk hadde alt vært på retur siden 1300-tallet.
2 # Hva ble avgjort i Augsburg i 1555? # Fyrsten bestemte troen i sitt område # Alle mennesker fikk religionsfrihet|Paven fikk tilbake all jord|Tyskland ble samlet til ett rike # Den som var uenig, måtte tilpasse seg eller flytte. Det var toleranse mellom fyrster, ikke mellom mennesker.
2 # Hva var motreformasjonen? # Den katolske kirkens fornyelse og motangrep # Luthers andre forsøk på å reformere den katolske kirken|En krig mellom Danmark og Norge om bispesetene|En lov som forbød katolske skoler # Et langt kirkemøte i Trient (1545–1563) ryddet opp i misbruk og slo læren fast. Jesuittordenen ble viktig i undervisningen.
3 # Hvorfor lyktes Luther når tidligere kritikere var blitt stanset? # Han hadde boktrykket og fyrster på sin side # Han var den aller første som våget å kritisere kirken|Paven var enig med ham i det meste han skrev|Han hadde en egen hær av munker # Jan Hus ble brent i 1415 for lignende kritikk. Nå kunne ideene spres raskere, og fyrster ga vern.
3 # Hvorfor kan vi si at reformasjonen i Norge kom ovenfra? # Kongen innførte den uten et krav fra folket # Den begynte i fjellbygdene og spredte seg ned til byene|Den ble vedtatt av bøndene på alle tingene|Den ble innført av erkebiskopen i Nidaros # Det fantes noe interesse i Bergen, der mange tyskere bodde. Men avgjørelsen ble tatt i København.
3 # Hvordan påvirket reformasjonen kongens makt? # Den økte, fordi kongen ble leder for kirken # Den falt, fordi prestene fikk egen hær|Den var uendret, fordi tro ikke har med makt å gjøre|Den ble delt likt med bøndene # Kongen fikk jord, inntekter og prester som talte hans sak hver søndag.
3 # Hva er sammenhengen mellom reformasjonen og skolen i Norge? # Alle skulle kunne katekismen, og da måtte de lære å lese # Skolene ble stengt fordi de var katolske|Klostrene ble gjort om til universiteter i alle byer|Luther var lærer i Bergen # Konfirmasjonen i 1736 krevde kunnskap. Skoleloven i 1739 skulle gi barna på landet undervisning.
3 # Hva mistet mange vanlige folk ved reformasjonen? # Helgener, klostre og kjente ritualer # Retten til å eie og arve jord etter foreldrene|Muligheten til å gifte seg i kirken|Dåp og nattverd # Klostrene hadde også hjulpet fattige og syke. Dåp og nattverd fortsatte.
4 # I Danmark var reformasjonen folkelig i byene, i Norge kom den som påbud. Hvordan kan forskjellen merkes i kildene? # I klager over at folk holdt på gamle skikker # I at den første danske Bibelen ble trykt i Norge|I at norske bønder skrev egne teser mot paven|I at de norske klostrene fortsatte som før # Langt inn på 1600-tallet klaget prester over at folk ba til helgener og holdt gamle helligdager.
4 # Hvordan bør vi vurdere motivene til Christian 3.? # Tro og politisk interesse kan ha virket sammen # Han må ha vært uten egen tro, siden han tjente på det|Han kan ikke ha tenkt på penger, siden han var religiøs|Motiver er uten betydning for historikere # Han var overbevist lutheraner, og han trengte penger etter en kostbar krig. Det ene utelukker ikke det andre.
4 # Hva gjorde boktrykket med den religiøse striden? # Den ble offentlig og vanskelig å stanse # Den ble begrenset til noen få lærde|Den ble løst i løpet av kort tid|Den ble flyttet til Asia # Korte skrifter med bilder nådde også dem som ikke kunne lese godt.
5 # Hva er mest holdbart om reformasjonen og Norges selvstendighet? # Den gjorde Norge mer underlagt København # Den ga Norge egen konge for første gang|Den førte rett til Grunnloven i 1814|Den hadde ingen virkning på forholdet til Danmark # Riksrådet og erkebispesetet var de siste felles norske institusjonene. Norge beholdt likevel navnet kongerike og egne lover.
5 # Er det riktig å kalle Luther en talsmann for religionsfrihet? # Nei, men bruddet åpnet senere for flere trosretninger # Ja, for han krevde at alle mennesker skulle få tro det de ville|Ja, for han fikk paven til å innføre den i hele Europa|Nei, for han ønsket å beholde paven som leder for kirken # Luther skrev også svært hardt mot jøder og andre han var uenig med. Utilsiktede følger er noe annet enn hensikter.
5 # Hva er den beste parallellen mellom Luthers småskrifter og sosiale medier? # Korte budskap med bilder kunne nå mange raskt # Begge ble betalt av kirken|Begge ble lest av alle i Europa samme dag|Begge var fri for hets og overdrivelser # Skriftene var fulle av karikaturer og harde ord. Ny teknikk endrer hvem som kan nå fram, og hvordan.
34 # Hvem hadde fordel av reformasjonen i Danmark–Norge? # kongen|embetsmenn i kongens tjeneste|boktrykkere # munker i klostrene|erkebiskopen i Nidaros # Spør hvem som fikk jord, makt eller oppdrag, og hvem som mistet dem.
45 # Hvilke forhold kan forklare at reformasjonen spredte seg i Europa? # misnøye med kirken|boktrykk|fyrster som ville ha mer makt # at alle kunne lese latin|at paven støttet den # Religiøse, tekniske og politiske årsaker virket sammen.`,
  P: `1 # Luther var kritisk til avlatshandelen. # Luther solgte avlat for paven.
2 # I Norge ble reformasjonen innført av kongen. # I Norge ble reformasjonen innført etter krav fra bøndene.
2 # Lutherske prester kunne gifte seg. # Lutherske prester måtte leve uten ektefelle.
3 # Kongen ble rikere av reformasjonen. # Kongen mistet det meste av jorden sin ved reformasjonen.
3 # Mange nordmenn holdt lenge på katolske skikker. # Alle nordmenn skiftet tro og skikker i 1537.
4 # Etter 1537 var bare den lutherske læren tillatt i Norge. # Etter 1537 kunne hver nordmann velge tro selv.
5 # Reformasjonen fikk følger Luther ikke hadde ønsket. # Alt som skjedde etter 1517, var planlagt av Luther.`,
  B: `1 # avlat # brev eller handling som skulle korte ned straffen for synd # =
1 # reformasjon # bruddet med paven og fornyelsen av kirken på 1500-tallet # reformasjonen
2 # protestant # kristen som tilhører en kirke fra reformasjonen # protestanter
2 # sakrament # hellig handling, som dåp og nattverd # =
2 # katekisme # lærebok i kristendommens viktigste punkter # =
2 # statskirke # en kirke som er en del av staten # =
3 # motreformasjon # den katolske kirkens svar på protestantismen # motreformasjonen
3 # sekularisering av kirkegods # at kongen tok over kirkens jord
3 # konfesjon # trosretning med egen bekjennelse, for eksempel luthersk
4 # riksråd # rådet av stormenn og biskoper som styrte sammen med kongen # riksrådet`,
  R: `2 # Sett hendelsene i rekkefølge. Den eldste skal først. # Luther kritiserer avlaten|Luther nekter å trekke seg i Worms|Erkebiskopen flykter fra Norge|Bibelen kommer på dansk|Konfirmasjon blir påbudt # 1517, 1521, 1537, 1550 og 1736.
4 # Hvordan førte reformasjonen til mer skole i Norge? Sett leddene i rekkefølge. # Bibelen blir høyeste autoritet|Folk skal kjenne læren selv|Alle må kunne katekismen for å bli konfirmert|Barn må lære å lese|Det kommer en lov om skole på landet # Det tok 200 år fra første til siste ledd. Pietismen på 1700-tallet ga det endelige støtet.`,
  A: `34 # Hvem kan ha ment dette i 1537? # Christian 3. = «Kirkens jord hører til riket og kongen.»|Olav Engelbrektsson = «Mister vi kirken, mister vi også riket.»|en munk i Bergen = «Klosteret er hjemmet mitt. Hvor skal jeg gå?»|en luthersk prest = «Nå kan folk høre ordet på et språk de forstår.» # Setningene er laget for oppgaven og viser fire posisjoner.`,
  Y: `3 # Kongen overtok kirkens [jord|språk|gjeld] og ble selv leder for [kirken|bøndene|hansaen]. Slik styrket reformasjonen [statsmakten|pavemakten|klostrene]. # Tro og statsbygging hang sammen.
4 # På kort sikt førte reformasjonen til [tvang|religionsfrihet|folkestyre]. På svært lang sikt gjorde splittelsen det [lettere|umulig|forbudt] å tenke seg flere trosretninger i ett land. # Forskjellen mellom kort og lang sikt er viktig når følger skal vurderes.`,
  S: [{ g: [2, 3, 4, 5], sp: "Er dette mest en religiøs, politisk eller kulturell side ved reformasjonen?", k: ["Religiøs", "Politisk og økonomisk", "Språk og kultur"], t: `0 # Frelse ved tro alene
0 # To sakramenter i stedet for sju
0 # Ingen helgener å be til
0 # Paven er ikke lenger leder
1 # Kongen tar kirkens jord.
1 # Det norske riksrådet forsvinner.
1 # Kongen utnevner biskoper.
1 # Fyrsten velger tro for området.
2 # Bibelen kommer på dansk.
2 # Salmesang på et språk folk forstår
2 # Flere må lære å lese.
2 # Dansk blir eneste skriftspråk i Norge.`, hint: "Handler det om lære, makt og penger, eller om språk og opplæring?" }],
  K: [[kilde("De nye herrene kom og bar sølvet ut av kirken. De sa at vi ikke skulle be til St. Olav mer. Men når åkeren tørker, går vi fortsatt til kilden hans, og presten later som om han ikke ser det.", "Fortalt til en visitator", "Bonde i en dalbygd, " + TENKT, "rundt 1570"), `2 # Hva viser kilden om troen i bygda? # Gamle skikker levde videre # Alle var blitt overbeviste lutheranere|Folk hadde sluttet med religion|Presten var fortsatt katolsk # Et påbud kan endre reglene raskt, men ikke vanene.
3 # Hvorfor later presten som om han ikke ser det? # Han vil trolig unngå konflikt i bygda # Han har fått hemmelig ordre om det fra paven|Han vet ikke hvem St. Olav var|Han er redd for vannet i kilden # Prester var avhengige av å leve godt med menigheten. Slik ble påbud ofte tilpasset lokalt.
5 # Hva gjør kilden interessant for spørsmålet om når reformasjonen «skjedde»? # Den viser at vedtak og hverdag kan ha ulik tidslinje # Den beviser at årstallet 1537 er feil|Den viser at reformasjonen aldri kom til Norge|Den viser at bønder bestemte over kirken # I 1537 ble Norge luthersk i loven. I folks praksis tok det generasjoner.`]],
  rask: `Skrev 95 teser # Luther # Calvin|Hus|Machiavelli
Avlat er # brev mot straff # en salme|et kloster|en bibel
Reformasjon i Norge # 1537 # 1349|1660|1814
Siste erkebiskop # Engelbrektsson # Lagabøte|Las Casas|von Westen
Fikk kirkens jord # kongen # bøndene|paven|adelen
Høyest for Luther # Bibelen # paven|kongen|konsilet
Fyrsten velger tro # Augsburg # Worms|Trient|Wittenberg
Påbudt i 1736 # konfirmasjon # dåp|avlat|skriftemål`
});

/* ============================== ENEVELDET ============================== */
FIG.skatt = () => F.soyler([["Rundt 1590", 10, "bla"], ["Rundt 1650", 280, "rod"]], { enhet: "tusen riksdaler i året (anslag)" });
his({
  id: "sf12-enevelde", navn: "Eneveldet i Danmark–Norge", ikon: "👑", om: "Hvordan én konge fikk all makt, og hvor langt makten rakk i praksis.", tips: "Skill mellom hva kongen hadde rett til på papiret, og hva han kunne få til i praksis.",
  forklar: () => [
    { t: "Fram til 1660 delte den danske kongen makten med **adelen** gjennom riksrådet. Før han ble kronet, måtte han skrive under på en **håndfestning** med løfter. Så kom flere tapte kriger mot Sverige. Norge måtte gi fra seg Jemtland, Herjedalen og Båhuslen, og statskassen var tom.", f: F.kart("norden", { utsnitt: [55, 4, 67, 24], tekst: [["Jemtland", 63.3, 14.5, "rod"], ["Herjedalen", 62.1, 13.6, "rod"], ["Båhuslen", 58.5, 11.7, "rod"]], punkt: [STED("København", "bla")] }) },
    { t: "I **1660** kalte Frederik 3. sammen stendene i København. Borgere og geistlige ville at også adelen skulle betale skatt. Med hæren rundt byen gikk adelen med på **arvekongedømme**. Kongen fikk rett til å skrive en ny forfatning, og det ble **enevelde**: all makt hos én.", f: F.flyt(["Krig og tom statskasse", "Strid om hvem som skal betale skatt", "Borgere og prester støtter kongen", "Arvekongedømme i 1660", "Kongeloven i 1665"], { farger: ["rod", "oransje", "bla", "lilla", "gul"] }) },
    { t: "**Kongeloven av 1665** ga kongen all makt til å lage, tolke og oppheve lover. Han sto bare til ansvar for Gud. Loven var hemmelig og ble trykt først i 1709. Slike ideer fantes i store deler av Europa, særlig i Frankrike under **Ludvig 14.**", f: F.flyt(["Gud", "Kongen: lov, dom, krig og skatt", "Embetsmenn", "Undersåtter"], { farger: ["gul", "lilla", "bla", "gronn"] }) },
    { t: "**Staten vokste.** Krigene på 1600-tallet gjorde at skattene ble mangedoblet. Diagrammet viser skatten fra Norge. Staten fikk fast hær, **embetsmenn** med fast lønn, manntall og felles lover. Christian 5.s norske lov kom i **1687**. Historikere kaller dette overgangen til en **skattestat** og **militærstat**.", f: FIG.skatt() },
    { t: "**Grenser i praksis.** København lå langt unna. Kongen trengte lokale lensmenn, bønder på tinget og borgere med penger. Bønder kunne skrive **supplikker**, bønnskrifter, til kongen. Noen ganger fikk de medhold mot embetsmenn. Det dempet uro og ga kongen et rykte som rettferdig.", f: spalter([["På papiret", "lilla", ["ingen kan overprøve kongen", "all lov kommer ovenfra"]], ["I praksis", "gronn", ["lange avstander", "avhengig av embetsmenn", "klager og forhandlinger"]]]) },
    { t: "**England gikk en annen vei.** I 1689 måtte kongen godta at parlamentet vedtok lover og skatter. På samme tid skrev Locke at makt må bygge på samtykke fra folket. Senere skrev Montesquieu at makten må deles. **Vanlig feil:** å tro at enevelde er det samme som et moderne diktatur. Kongen var bundet av tro, sedvane og Kongeloven selv, men folk hadde ingen rett til å avsette ham." }
  ],
  H: `1536 # Norge mister riksrådet # Christian 3. lovte at Norge skulle være en del av Danmark
1645 # Jemtland og Herjedalen # Jemtland og Herjedalen gikk til Sverige etter en tapt krig
1660 # Eneveldet innføres # adelen gikk med på at kongemakten ble arvelig
1665 # Kongeloven # kongen fikk all makt i en egen lov
1687 # Christian 5.s norske lov # Norge fikk en ny felles lovbok
1689 # Bill of Rights # kongen i England måtte dele makten med parlamentet
1718 # Karl 12. faller # den svenske kongen ble skutt ved Halden
1735 # Kornmonopolet # bare dansk korn kunne selges i Sør-Norge`,
  Q: `1 # Hva er enevelde? # Et styre der én hersker har all makt # Et styre der adelen velger konge hvert år|Et styre der folket vedtar lovene|Et styre der kirken har all makt # Ordet betyr at én har veldet, altså makten.
1 # Når ble eneveldet innført i Danmark–Norge? # I 1660 # I 1537|I 1814|I 1349 # Kongen het Frederik 3.
1 # Hvor satt kongen som styrte Norge på 1600-tallet? # I København # I Bergen|I Stockholm|I London # I Norge var han representert ved stattholder og andre embetsmenn.
1 # Hvilken fransk konge er blitt selve bildet på eneveldet? # Ludvig 14. # Karl den store|Napoleon|Henrik 4. # Han bygde slottet i Versailles og styrte fra 1643 til 1715.
2 # Hva var en håndfestning? # Løfter kongen måtte gi for å bli valgt # En borg som skulle verne grensen til Sverige|En skatt på håndverkere i byene|En avtale mellom to bønder om jord # Den begrenset kongens makt. Den ble erklært ugyldig i 1660.
2 # Hvem støttet kongen mot adelen i 1660? # Borgerne og de geistlige # De frie bøndene i Norge|Den svenske kongen|Hanseatene i Bergen # De ville at adelen også skulle betale skatt og miste særretter.
2 # Hva var en embetsmann? # En tjenestemann utnevnt av kongen # En adelsmann som hadde arvet stillingen sin|En bonde som var valgt til tinget|En kjøpmann med monopol # Prester, sorenskrivere, fogder og offiserer var embetsmenn. Utdanning og lojalitet ble viktigere enn slekt.
2 # Hva var en supplikk? # Et bønnskrift til kongen # En ny skatt på eiendom|En avtale om fred|En dom i Høyesterett # Vanlige folk kunne klage over urett. Tusenvis av slike brev er bevart i arkivene.
2 # Hva var kornmonopolet i Sør-Norge fra 1735? # Bare korn fra Danmark kunne selges der # Bare bønder i Norge fikk dyrke korn|Alle fikk korn gratis av kongen|Kornet kunne bare selges til Sverige # Ordningen hjalp danske godseiere og gjorde brødet dyrere i uår.
3 # Hvorfor førte krig til en sterkere stat? # Hær og flåte krevde skatter og kontroll # Soldatene fikk velge kongen når krigen var over|Krig gjorde at folk ønsket seg en konge|Fienden betalte alltid for krigen # Når staten først hadde bygd opp skatt og kontroll, ble systemet værende også i fredstid.
3 # Hva var fordelen for kongen ved å utnevne borgerlige embetsmenn i stedet for adel? # De skyldte ham stillingen og var mer lojale # De arbeidet gratis og levde av egne gods|De kunne ikke lese og stilte derfor ingen spørsmål|De hadde egne hærer han kunne bruke # Gamle adelsslekter hadde egne maktbaser. En embetsmann kunne avsettes.
3 # Hvorfor ble Kongeloven holdt hemmelig? # Åpenhet kunne ha gitt motstand og debatt # Den var ikke skrevet ferdig|Den var skrevet på et språk ingen forsto|Den gjaldt bare i utlandet # Først i 1709 ble den trykt, i en praktutgave for noen få.
3 # Hvorfor besvarte kongen supplikker fra bønder? # Det ga ham kontroll og dempet uro # Bøndene hadde stemmerett ved kongevalg|Loven krevde at bønder alltid fikk rett|Kongen hadde få andre oppgaver # Kongen kunne framstå som far for folket, mens fogden fikk skylden.
3 # Hva begrunnet kongen eneveldet med? # At makten kom fra Gud # At han hadde vunnet et valg|At paven hadde utpekt ham|At adelen eide landet # Dette kalles kongedømme av Guds nåde. Prestene minnet folk om det fra prekestolen.
4 # Hvem kom dårligst ut av endringene i 1660? # Den gamle danske adelen # Borgerne som bodde i København|Embetsmennene|Kongefamilien # Den mistet riksrådet, enerett til høye stillinger og full skattefrihet. En ny adel av embetsmenn og grever ble laget.
4 # Noen sier at Norge fikk det bedre under eneveldet enn før. Hva kan være et argument for det? # Norge og Danmark ble mer likestilte # Norge fikk eget storting og egen konge|Skattene ble fjernet for norske bønder|Norge slapp å delta i kriger # Den danske adelen mistet makt over Norge. Til gjengjeld ble skattene høye og styret mer sentralisert.
4 # Hobbes skrev i 1651 at folk bør gi all makt til én for å unngå alles kamp mot alle. Hva er nytt sammenlignet med «Guds nåde»? # Makten begrunnes med nytte for folk # Han mente at kongen skulle velges hvert år|Han ville avskaffe all statsmakt|Han mente at kirken skulle styre # Argumentet kan snus: Hvis makten er til for folk, kan folk også kreve noe av den. Locke gjorde nettopp det.
4 # Hvorfor er «skattestat» et nyttig begrep for 1600-tallet? # Det viser hvordan krig og skatt bygde opp staten # Det viser at alle grupper i samfunnet betalte like mye i skatt|Det viser at kongen klarte seg uten egne inntekter|Det viser at skatt ble funnet opp på denne tiden # Skatter fantes før, men ikke så faste, så høye og så godt kontrollert.
5 # Hva er en holdbar sammenligning mellom eneveldet og et moderne diktatur? # Begge samler makten, men teknikk og ideologi er ulike # De er like, for begge har hemmelig politi og partier|Eneveldet var et demokrati sammenlignet med alt annet|De kan ikke sammenlignes, for det ene er i fortiden # Moderne diktaturer kan overvåke og mobilisere hele befolkningen. Kongen i 1700 hadde forholdsvis få embetsmenn i Norge.
5 # Kongeloven sa at kongen sto over alle menneskelige lover. Hva setter Grunnloven i 1814 i stedet? # Fordeling av makten på flere organer # En ny enevoldskonge som var født i Norge|Et styre der bare domstolene bestemmer|En kirke som er over staten # Ideene kom blant annet fra Montesquieu og erfaringer fra Amerika og Frankrike.
5 # Folketellinger, kirkebøker og matrikler vokste fram under eneveldet. Hva er et godt perspektiv på det? # Statens behov for kontroll ga oss gode kilder # Kongen ville hjelpe slektsforskere|Kildene er verdiløse fordi de ble laget av staten|Folk førte dem selv for å huske bedre # De ble laget for skatt, krig og kirketukt. Nå bruker vi dem til å forstå vanlige menneskers liv.
34 # Hvem eller hva begrenset den eneveldige kongen i praksis? # lange avstander|avhengighet av embetsmenn|behovet for å unngå opprør # et folkevalgt storting|en fri presse # Rett til all makt er ikke det samme som evne til å bruke den.
45 # Hva kan forklare at eneveldet kom i 1660? # tapte kriger og gjeld|strid mellom stendene|kontroll over hæren i København # at alle bønder krevde det|at adelen foreslo det først # Krisen ga kongen en mulighet, og alliansen med borgerne gjorde den til virkelighet.`,
  P: `1 # Under eneveldet hadde kongen all lovgivende makt. # Under eneveldet delte kongen makten med et folkevalgt storting.
2 # Kongeloven ble holdt hemmelig i mange år. # Kongeloven ble lest opp på alle ting i Norge i 1665.
2 # Embetsmenn ble utnevnt av kongen. # Embetsmenn ble valgt av bøndene.
3 # Skattene økte kraftig på 1600-tallet. # Skattene falt kraftig på 1600-tallet.
3 # Bønder kunne sende klager til kongen. # Bønder hadde ingen måte å nå kongen på.
4 # Eneveldet svekket den gamle adelen. # Eneveldet ga den gamle adelen mer makt enn før.
5 # Kongens makt på papiret var større enn makten i praksis. # Alt kongen bestemte, ble alltid gjennomført i hele riket.`,
  B: `1 # enevelde # styre der én person har all makt # eneveldet
1 # adel # en stand med arvede særretter # adelen
2 # embetsmann # tjenestemann utnevnt av kongen # embetsmenn
2 # håndfestning # løfter kongen måtte gi for å bli valgt # =
2 # Kongeloven # loven fra 1665 som ga kongen all makt # =
2 # supplikk # bønnskrift eller klage til kongen # supplikker
2 # arvekongedømme # at kronen går i arv og ikke krever valg # =
3 # skattestat # en stat som bygger på faste skatter
3 # stattholder # kongens fremste representant i Norge # =
4 # maktfordeling # at lovgivning, styring og dom er skilt fra hverandre # maktfordelingsprinsippet`,
  R: `23 # Slik ble eneveldet til. Sett leddene i rekkefølge. # Danmark–Norge taper krigen mot Sverige|Stendene kalles inn til møte i København|Adelen godtar arvekongedømme|Kongen får rett til å lage ny forfatning|Kongeloven skrives # Fra 1658 til 1665.
4 # Hvordan kunne krig gi en sterkere stat? Sett leddene i rekkefølge. # Kongen fører krig og trenger soldater|Soldatene må ha lønn og utstyr|Nye skatter blir skrevet ut|Embetsmenn må kreve inn og holde oversikt|Staten får fast kontroll over innbyggerne # Historikeren Charles Tilly sa det kort: Krig laget staten, og staten laget krig.`,
  A: `23 # Koble personen til tittelen eller rollen. # Frederik 3. = innførte eneveldet i Danmark–Norge|Ludvig 14. = Solkongen i Versailles|Karl 12. = svensk konge som falt ved Halden|Montesquieu = skrev om fordeling av makten|Christian 4. = grunnla Kongsberg og Christiania # Både konger og tenkere preget synet på makt.`,
  Y: `3 # I 1660 ble Danmark–Norge et [arvekongedømme|valgkongedømme|demokrati]. Kongen støttet seg på [borgere og geistlige|adelen|bøndene i Norge], som ville at [adelen|kirken|kongen] også skulle betale skatt. # Alliansen avgjorde maktkampen.
4 # På papiret var kongen [uten grenser|valgt|avsatt], men i praksis var han avhengig av [embetsmenn|paven|hanseater]. Derfor bør vi skille mellom [formell og reell|gammel og ny|dansk og norsk] makt. # Skillet er nyttig for alle styreformer.`,
  S: [{ g: [2, 3, 4, 5], sp: "Kjennetegner dette tiden før 1660, eller eneveldet etterpå?", k: ["Før 1660", "Eneveldet"], t: `0 # Riksrådet har mye makt.
0 # Kongen må skrive under på en håndfestning.
0 # Adelen har enerett til de høyeste stillingene.
0 # Kongen blir formelt valgt.
1 # Kronen går i arv.
1 # Kongeloven gjelder.
1 # Borgerlige kan bli høye embetsmenn.
1 # Ingen kan lovlig si nei til kongen.
1 # Christian 5.s norske lov trer i kraft.`, hint: "Må kongen dele makten med noen, eller ikke?" }],
  K: [[kilde("Fogden krever skatt av en gård som gikk i skredet i fjor. Vi har ingen jord igjen, bare stein. Derfor faller vi på kne for Deres Majestet og ber om rett, for vi vet at kongen ikke har hørt om dette.", "supplikk", "Tre bønder i en dal, " + TENKT, "rundt 1710"), `2 # Hva ber bøndene om? # Å slippe skatt for en ødelagt gård # Å få velge en annen konge enn ham|Å bli embetsmenn i stedet for fogden|Å få stemme på tinget # De klager på fogden og ber kongen gripe inn.
4 # Hvorfor skriver de at kongen «ikke har hørt om dette»? # Da kan de klage uten å kritisere kongen # Fordi kongen er døv|Fordi brevet er skrevet på spøk|Fordi de vil true kongen med opprør # Det var tryggere å legge skylden på embetsmannen. Slik holdt bildet av den rettferdige kongen seg.
5 # Hva viser kilden om makten under eneveldet? # Undersåtter kunne påvirke, men bare ved å be # Bønder hadde rett til å si nei til skatter de ikke likte|Kongen hadde ingen makt over embetsmenn i Norge|Fogden var valgt av bøndene # En bønn er ikke det samme som en rettighet. Likevel ga den litt rom for å påvirke.`]],
  rask: `Eneveldet kom i # 1660 # 1537|1814|1349
Solkongen # Ludvig 14. # Karl 12.|Christian 4.|Frederik 3.
Loven fra 1665 # Kongeloven # Landsloven|Grunnloven|Jyske lov
Klage til kongen # supplikk # avlat|tiende|matrikkel
Utnevnt av kongen # embetsmann # leilending|laugsmester|odelsbonde
Løfter før kroning # håndfestning # supplikk|testamente|toll
Falt ved Halden # Karl 12. # Karl den store|Ludvig 14.|Frederik 3.
Kongens mann i Norge # stattholder # konsul|kalif|erkebiskop`
});

/* ============================== SAMISK HISTORIE ============================== */
his({
  id: "sf12-samisk", navn: "Samisk historie fram til 1751", ikon: "🦌", om: "Handel, næringer, tro og grenser i Sápmi før nasjonalstatene.", tips: "Samene var aktive parter: handelsfolk, skattebetalere, håndverkere og eiere av store områder.",
  forklar: () => [
    { t: "**Sápmi** er det samiske området i det som nå er Norge, Sverige, Finland og Russland. Språk, funn og skriftlige kilder viser en samisk kultur med røtter fra lenge før vikingtiden. Det finnes flere samiske språk, og kulturen er levende i dag. Sápmi går omtrent fra Kolahalvøya i nordøst til Femunden i sør.", f: F.kart("europa", { utsnitt: [60.5, 4, 71.5, 41], tekst: [["Sápmi", 66.2, 18.5, "rod", 18], ["Kola", 67.6, 36, "ink", 13]], punkt: [["Varanger", 70.1, 28.9], ["Tysfjord", 68.1, 16.2], ["Røros", 62.57, 11.38, "graa"]] }) },
    { t: "Rundt år 890 fortalte høvdingen **Ottar** til den engelske kong Alfred om skatten han fikk av samene: skinn, fjær, hvalbein og skipstau. Kilden viser både makt og avhengighet: Nordboerne trengte varene og kunnskapen samene hadde.", f: F.flyt(["Samer jakter og lager varer", "Høvdinger får skatt og bytter varer", "Pelsverk og hvalross til Europa"], { farger: ["bla", "oransje", "gronn"] }) },
    { t: "**Siidaen** var et fellesskap av familier som brukte et område sammen og avgjorde fordelingen av jakt, fiske og beite. Noen levde ved kysten av fiske og husdyr, andre av jakt på villrein. Fra slutten av 1500-tallet ble tamreindrift med store flokker vanligere, mens villreinen gikk tilbake.", f: spalter([["Ved kysten", "bla", ["fiske", "husdyr", "båtbygging"]], ["Innlandet", "gronn", ["jakt på villrein", "senere reindrift", "pelsverk"]]]) },
    { t: "**Flere konger krevde skatt.** Danmark–Norge, Sverige og Russland krevde alle skatt i nord, og noen samer måtte betale til to eller tre. Skatten ble et argument: Den som skatter folket, eier landet. Striden var en av grunnene til Kalmarkrigen i 1611–1613.", f: F.flyt(["Konge vil ha land i nord", "Fogden krever skatt av samene", "Skatten brukes som bevis for eierskap", "Krig og grenseavtaler"], { farger: ["gul", "oransje", "lilla", "rod"] }) },
    { t: "**Grensen i 1751** delte Danmark–Norge og Sverige. Et tillegg, **lappekodisillen**, slo fast at samer med rein fortsatt kunne flytte over grensen vår og høst, og at de skulle være nøytrale i krig. Ordet «lapp» sto i tidens dokumenter, men regnes nå som nedsettende. Vi sier **same**.", f: F.tidslinje([[1613, "Fred etter Kalmarkrigen"], [1692, "Rettssak mot en noaide", "rod"], [1716, "Samemisjonen", "lilla"], [1751, "Grense og kodisill", "gronn"]], { fra: 1580, til: 1780 }) },
    { t: "**Misjon og press.** Den samiske religionen hadde egne guder og religiøse spesialister, **noaider**, som brukte tromme. På 1600-tallet ble noen dømt for trolldom. Fra 1716 ledet **Thomas von Westen** en misjon, der trommer ble samlet inn og ødelagt. Han brukte likevel samisk språk. **Vanlig feil:** å tro at fornorskingen begynte her. Den harde språkpolitikken kom på 1800-tallet." }
  ],
  H: `890 # Ottar i England # en høvding fra nord fortalte om samene og skatten # 10
1595 # Teusina # Sverige og Russland gjorde avtaler om skatt i nord
1613 # Knærød # Sverige ga opp kravet på kysten i nord etter Kalmarkrigen
1716 # Samemisjonen # Thomas von Westen begynte å lede misjonen
1751 # Grense mellom rikene # samene fikk sikret retten til å flytte med rein over grensen`,
  Q: `1 # Hva er Sápmi? # Det samiske området i nord # En by på kysten av Finnmark|En samisk høytid om våren|En skatt til kongen # Sápmi ligger i Norge, Sverige, Finland og Russland.
1 # Hvem fortalte kong Alfred av England om samene rundt år 890? # Ottar # Snorre|Harald Hårfagre|Thomas von Westen # Teksten er en av de eldste skriftlige kildene om samene.
1 # Hva var en siida? # Et samisk fellesskap som brukte et område sammen # En type båt som ble brukt på kysten av Finnmark|En skatt samene betalte til tre konger samtidig|En tromme # Siidaen avgjorde fordelingen av jakt, fiske og beite.
1 # Hva var en noaide? # En religiøs spesialist i den samiske religionen # En fogd som krevde inn skatt til kongen i nord|En prest som var sendt fra København|En leder for reindriften # Noaiden brukte blant annet en tromme for å få kontakt med åndeverdenen.
2 # Hvilke varer betalte samene i skatt til Ottar? # Skinn, fjær, hvalbein og skipstau # Korn, smør og øl fra egne gårder|Sølvmynter fra Bagdad|Silke, krydder og salt # Varene var ettertraktet i store deler av Europa.
2 # Hva endret seg i næringen til mange samer på 1600-tallet? # Reindrift med store flokker ble vanligere # Alle samer ble korndyrkere på store gårder|Fiske ble forbudt langs hele kysten|Villreinen ble så tallrik at tamrein var unødvendig # Bestanden av villrein gikk ned, og jakt ble vanskeligere å leve av.
2 # Hvilke stater krevde skatt i nord på 1600-tallet? # Danmark–Norge, Sverige og Russland # England, Skottland og Island|Bare Danmark–Norge|Polen, Finland og Nederland # Finland var den gang en del av Sverige.
2 # Hva sikret tillegget til grenseavtalen i 1751? # At samer kunne flytte over grensen med rein # At alle samer måtte bli norske borgere og bo i ro|At reindrift ble forbudt i Sverige|At samene fikk egen konge # Avtalen kalles lappekodisillen og er fortsatt viktig i samisk rett.
2 # Hvem ledet misjonen blant samene fra 1716? # Thomas von Westen # Olav Engelbrektsson|Martin Luther|Hans Nielsen Hauge # Han reiste tre ganger nordover og samlet også opplysninger om samisk religion.
3 # Hvorfor ønsket flere konger å skattlegge samene? # Skatt ga både inntekter og argument for eierskap # Kongene ville hjelpe samene med å føre regnskap|De måtte gjøre det ifølge en avtale med paven|Samene hadde bedt alle tre om å bestemme # Skattlegging var et tegn på overhøyhet. Derfor ble skattelister brukt i forhandlinger om grenser.
3 # Hvorfor kunne nye grenser bli et problem for familier som flyttet med rein? # Beiteområdene kunne ligge i hver sin stat # Reinen kunne ikke gå på samme sti to ganger|Det var forbudt å eie rein i Sverige|Grensen var en mur ingen kunne passere # Mange hadde vinterbeite inne i landet og sommerbeite ved kysten. Avtalen fra 1751 tok hensyn til det.
3 # Hva viser Ottars fortelling om forholdet mellom nordboere og samer? # Både handel, samarbeid og skattlegging # At de nesten aldri hadde kontakt med hverandre|Bare krig og gjensidig plyndring|At samene styrte over Ottar # Ottar fortalte også at han eide tamrein. Det tyder på nær kontakt.
3 # Von Westen ville at prester skulle bruke samisk. Hva var hensikten? # At samene skulle forstå og ta imot kristendommen # At samisk skulle bli kirkespråket i hele Danmark–Norge|At samisk religion skulle bevares|At nordmenn skulle bli reindriftsfolk # Språket var et middel for misjonen. Likevel fikk det betydning for samisk som skriftspråk.
3 # Hvorfor finnes det få samiske trommer fra før 1750 igjen? # Mange ble tatt og ødelagt av misjonen # De ble brukt opp fordi de var laget av papir|Samene brukte ikke trommer før på 1800-tallet|Alle ble solgt til samlere i Kina # Noen få er bevart i museer. Tilbakeføring til samiske museer er et viktig spørsmål i dag.
4 # Det meste vi leser om samisk religion på 1700-tallet, er skrevet av misjonærer. Hva betyr det for bruken? # De må leses med tanke på at de ville endre troen # De er verdiløse, for misjonærer løy om alt|De er nøytrale, for prester hadde god utdanning|De er skrevet av samene selv # Kildene gir mye informasjon, men den er valgt og tolket av noen som så religionen som feil.
4 # Hvorfor er det misvisende å si at Finnmark var «tomt» før statene tok kontroll? # Samer brukte og kjente hele området # Finnmark var fullt av byer og veier|Det bodde bare russere der|Ingen har noensinne bodd i Finnmark # Bruk av land kan være styrt av sedvane uten at det står i en kongelig jordebok.
4 # Hva er likt i skattleggingen av samene og måten kolonimakter brukte tributt i Amerika? # Skatt ble et tegn på makt over folk og land # I begge tilfeller ble skatten betalt i sølv fra gruver|I begge tilfeller var alle innbyggerne slavegjorte|I begge tilfeller var det Spania som sto bak # Likheten gjelder skatt som maktmiddel. Omfanget av vold og folketap i Amerika var et helt annet.
5 # Avtalen fra 1751 brukes i rettssaker i dag. Hva viser det? # At gamle dokumenter kan ha rettslig kraft # At lovene i Norge ikke har endret seg siden 1751|At Norge og Sverige fortsatt er i krig|At bare konger kan bestemme over beite # Rettighetene bygger både på avtalen og på lang tids bruk.
5 # En lærebok fra 1900-tallet nevner samene bare i et kapittel om Finnmark. Hva er den beste kritikken? # Den gjør samisk historie til noe utenfor den norske # Den burde ikke ha nevnt samene i det hele tatt i en norsk bok|Den burde ha brukt ordene fra 1700-tallet for å være tidsriktig|Den er feil fordi det aldri har bodd samer i Finnmark # Samisk bosetning går langt sør, blant annet til Røros-området og Hedmark. Hva en lærebok utelater, er også historiebruk.
5 # Hva er den mest presise begrunnelsen for å skille mellom misjonen på 1700-tallet og fornorskingen på 1800-tallet? # Målet var først ny tro, senere nytt språk og ny identitet # Misjonen var frivillig, mens fornorskingen ikke hadde noen virkning|Misjonen skjedde i Sverige, fornorskingen i Danmark|Det er ingen forskjell, begge var ledet av von Westen # Begge deler presset samisk kultur, men med ulike mål og virkemidler. Å skille dem gjør forklaringen bedre.
34 # Hvilke påstander om samisk historie før 1751 stemmer? # samer drev både kystfiske, jakt og reindrift|samer handlet med varer som nådde Europa|flere stater krevde skatt av samene # alle samer drev med reindrift|samene kom til landet etter svartedauden # Næringene var ulike fra kyst til innland, slik de er i dag.
45 # Hva kan brukes som kilder til samisk historie før 1700? # arkeologiske funn av boplasser og graver|stedsnavn|skattelister|muntlig tradisjon # samiske aviser fra 1500-tallet|folketellingen fra 1250 # Når skriftlige kilder kommer utenfra, blir de andre sporene ekstra viktige.`,
  P: `1 # Sápmi strekker seg over fire stater. # Sápmi ligger bare i Norge.
2 # Mange samer levde av fiske og husdyr ved kysten. # Alle samer har alltid levd av reindrift.
2 # Samene hadde sin egen religion før misjonen. # Samene hadde ingen religion før misjonen.
3 # Samiske varer var viktige i handelen i nord. # Samene levde helt uten kontakt med andre.
3 # Tillegget til grenseavtalen i 1751 tok hensyn til reindriften. # Grenseavtalen i 1751 forbød all flytting med rein.
4 # Skattlegging ble brukt som argument for å eie land. # Skattlegging hadde ingenting med grenser å gjøre.
5 # Samisk historie er mer enn historien om undertrykking. # Samisk historie begynner med fornorskingen.`,
  B: `1 # Sápmi # det samiske området i nord # =
1 # siida # samisk fellesskap som brukte et område sammen # =
2 # noaide # religiøs spesialist i samisk religion # noaiden
2 # reindrift # å leve av å holde flokker av tamrein # =
2 # misjon # arbeid for å få andre til å ta imot en religion # =
2 # finneskatt # skatt høvdinger og konger krevde av samene
3 # sedvanerett # rett som bygger på lang tids bruk # =
3 # lappekodisillen # tillegget fra 1751 om flytting over grensen
4 # overhøyhet # retten til å ha makt over et område og folket der`,
  R: `23 # Sett hendelsene i rekkefølge. Den eldste skal først. # Ottar forteller om samene i England|Kalmarkrigen avsluttes med fred i Knærød|Von Westen begynner å lede misjonen|Grensen mot Sverige blir fastsatt # Rundt 890, 1613, 1716 og 1751.`,
  A: `23 # Koble kilden til det den kan vise om samisk historie. # Ottars beretning = skatt og varer på 800-tallet|skattelister = hvem som betalte til hvilken konge|misjonærens rapport = religionen sett utenfra|stedsnavn på samisk = hvor samer har brukt landet|offerplasser = religiøs praksis # Ingen enkelt kilde gir hele bildet.`,
  Y: `3 # Kongene brukte [skatt|gaver|språk] som argument for å eie området. Noen samer måtte betale til [flere|ingen|alle sine egne] stater samtidig. Avtalen i 1751 satte en [grense|toll|skole], men lot reindriften [krysse den|opphøre|bli sørpå]. # Statene ble tydeligere, men tok fortsatt hensyn til eldre bruk.
4 # Rapportene fra misjonærene er [verdifulle|verdiløse|nøytrale] fordi de beskriver religionen, men [ensidige|samiske|hemmelige] fordi forfatterne ville [avskaffe|bevare|lære bort] den. # Samme kilde kan være både viktig og farget.`,
  S: [{ g: [2, 3, 4], sp: "Er dette mest om næring, tro eller forholdet til statene?", k: ["Næring", "Tro", "Statene"], t: `0 # Siidaen fordeler fiskeplasser.
0 # Familier følger reinen til kysten.
0 # Villrein jages mot fangstgroper.
0 # Pelsverk byttes mot mel og jern.
1 # Noaiden bruker tromme.
1 # Det blir ofret ved en hellig stein.
1 # Misjonærer samler inn trommer.
2 # Fogden krever skatt til kongen.
2 # En grenseavtale sikrer retten til å flytte.
2 # Tre riker gjør krav på de samme bygdene.`, hint: "Handler det om å leve, om det hellige eller om konger og grenser?" }],
  K: [[kilde("Først kom fogden fra Vardøhus, og vi betalte. Så kom svenskens mann, og vi betalte. Nå sitter det en russer i døren og sier at far hans alltid fikk skinn her. Hvem av dem skal verne oss mot de andre?", "muntlig fortelling", "Same fra Varanger, " + TENKT, "rundt 1600"), `2 # Hva klager fortelleren over? # Å måtte betale skatt til tre # Å ikke ha noen skinn igjen|At fogden aldri kommer|At grensen er stengt # Slik dobbel og tredobbel skatt var et kjent problem i nord.
3 # Hva burde skatten ha gitt tilbake, ifølge fortelleren? # Vern # Mer land|En egen konge|Billigere korn # Skatt skulle svare til beskyttelse. Når alle krever, men ingen verner, mister kravet sin rett.
5 # Hva viser kilden om statene i nord rundt 1600? # At grensene ikke var avklart # At det bodde få mennesker der|At russerne eide hele området|At kongen i København var populær # Statene hadde overlappende krav. Først i 1751 og 1826 ble de fleste grensene trukket.`]],
  X: [[[1, 2, 3, 4], .7, stedK("norden", [["Varanger", 70.1, 28.9], ["Tysfjord", 68.1, 16.2], ["Røros", 62.57, 11.38], ["Bergen", 60.39, 5.32], ["Stockholm", 59.33, 18.07]], [["Varanger", "Trykk på området i øst der både Danmark–Norge, Sverige og Russland krevde skatt.", "Varanger ligger lengst øst i Finnmark, nær grensen til Russland."], ["Tysfjord", "Trykk på fjorden lengst sør på den kysten Sverige ga opp kravet på i 1613.", "Tysfjord ligger nord i Nordland og har et lulesamisk miljø. Avtalen gjaldt kysten fra Tysfjord til Varanger."], ["Røros", "Trykk på bergstaden som ligger i et sørsamisk område.", "Sørsamene har brukt områdene rundt Røros lenge før gruvene ble åpnet i 1644."]], { utsnitt: [57.5, 3, 71.5, 33] })]],
  rask: `Samisk område # Sápmi # Lofoten|Birka|Hålogaland
Samisk fellesskap # siida # laug|len|leidang
Religiøs spesialist # noaide # fogd|kateket|prest
Fortalte om samene # Ottar # Snorre|Luther|Sverre
Ledet misjonen # von Westen # Ottar|Engelbrektsson|Calvin
Grensen mot Sverige # 1751 # 1349|1537|1905
Rett etter lang bruk # sedvanerett # monopol|toll|enevelde
Freden i 1613 # Knærød # Roskilde|Augsburg|Kiel`
});

/* ============================== RELIGION OG MAKT ============================== */
his({
  id: "sf12-tro", navn: "Religion og makt til i dag", ikon: "🕯️", om: "Hvordan tro har formet lover, selvbilde og synet på andre, fra middelalderen til nå.", tips: "Spør: Bruker makten religionen, eller bruker de troende religionen mot makten? Begge deler finnes.",
  forklar: () => [
    { t: "Religion har gitt mennesker mening, trøst og fellesskap. Den har også vært **makt**: til å styre, dømme og avgjøre hvem som hører til. I middelalderen fulgte kirken folk fra dåp til grav, og helligdagene delte inn året. Å være kristen og å være en del av samfunnet var nesten det samme.", f: F.flyt(["Dåp", "Skriftemål og messe", "Ekteskap", "Grav i kristen jord"], { farger: ["bla", "lilla", "rosa", "graa"] }) },
    { t: "**Tro som begrunnelse for makt:** Kongen styrte av Guds nåde, og presten leste kongens påbud fra prekestolen. **Tro som motstand:** Las Casas forsvarte urfolk med kristne argumenter. Senere brukte Hans Nielsen Hauge troen til å utfordre prestenes enerett til å preke.", f: spalter([["Støtter makten", "lilla", ["konge av Guds nåde", "lydighet som plikt"]], ["Utfordrer makten", "gronn", ["alle er like for Gud", "samvittighet foran påbud"]]]) },
    { t: "**Synet på andre.** Å tilhøre den rette troen ga et «vi», men også et «de». Jøder og romanifolk ble stengt ute, og samisk religion ble forfulgt. På 1500- og 1600-tallet ble rundt 300 mennesker henrettet for **trolldom** i Norge, de fleste kvinner. Mange av dommene bygde på forestillinger om djevelen fra lærde bøker.", f: F.flyt(["Felles tro gir trygghet", "Den som er annerledes, blir mistenkt", "Lov og kirke støtter mistanken", "Forfølgelse"], { farger: ["gronn", "gul", "oransje", "rod"] }) },
    { t: "**Frihet i små steg.** Grunnloven av 1814 slo fast at riket var luthersk, og at jøder ikke hadde adgang. Kristne utenfor statskirken fikk lov til å danne menigheter i **1845**. Jødeforbudet ble opphevet i **1851**, etter mange års innsats fra blant andre dikteren Henrik Wergeland. I **1964** kom religionsfriheten inn i Grunnloven.", f: F.tidslinje([[1814, "Jøder stenges ute", "rod"], [1851, "Forbudet oppheves", "gronn"], [1964, "Religionsfrihet i Grunnloven", "bla"], [2012, "Stat og kirke endres", "lilla"]], { fra: 1790, til: 2030 }) },
    { t: "**I dag** har Norge mange trosretninger og livssyn. I 2012 ble Grunnloven endret, slik at staten ikke lenger har en egen religion, og fra 2017 er Den norske kirke skilt ut fra staten. Kirken omtales fortsatt som folkekirke. Mange kaller utviklingen **sekularisering**, men troen er viktig for mange.", f: spalter([["1814", "graa", ["staten har én religion", "jøder nektes adgang"]], ["I dag", "bla", ["alle har fri religionsutøvelse", "tros- og livssynssamfunn skal støttes likt"]]]) },
    { t: "**Vanlig feil:** å forklare historiske handlinger med religion alene, eller å se bort fra den. I trolldomssakene virket tro, lov, krise og nabokonflikter sammen. Spør hva troen betydde for dem som levde da, uten å dømme dagens troende etter hva andre gjorde for 400 år siden." }
  ],
  H: `1104 # Eget erkebispesete i Norden # Lund ble kirkelig sentrum for hele Norden # 1
1537 # Luthersk stat # bare den lutherske læren ble tillatt i Norge
1741 # Forbud mot møter # religiøse møter uten prestens tillatelse ble forbudt
1845 # Dissenterloven # kristne utenfor statskirken fikk danne menigheter
1851 # Jødeforbudet oppheves # jøder fikk adgang til Norge
1964 # Religionsfrihet # retten til fri religionsutøvelse kom inn i Grunnloven
2012 # Ny ordning # staten hadde ikke lenger en egen religion`,
  Q: `1 # Hva betyr det at en konge styrer av Guds nåde? # Makten hans er begrunnet med religion # Han er valgt av prestene i landet|Han har bodd i et kloster som ung|Han har gitt fra seg all makt til kirken # Den som var uenig med kongen, var da også ulydig mot Gud.
1 # Hva er religionsfrihet? # Retten til å velge og utøve tro, eller la være # Retten til å bestemme hva alle andre skal tro|Retten til å slippe å følge alle lover i landet|Retten til gratis kirkebygg # Friheten gjelder også dem som ikke tror.
1 # Når ble forbudet mot jøder i Grunnloven opphevet? # I 1851 # I 1537|I 1814|I 1964 # Tre tidligere forsøk hadde fått for få stemmer på Stortinget.
1 # Hvem kjempet særlig for at jøder skulle få adgang til Norge? # Henrik Wergeland # Christian Magnus Falsen|Ludvig Holberg|Snorre Sturlason # Han døde i 1845, seks år før loven ble endret.
2 # Hva ga dissenterloven i 1845 rett til? # Å danne kristne menigheter utenfor statskirken # Å være uten religion og slippe all skatt|Å innføre den katolske troen i hele landet|Å bygge synagoger og moskeer # Loven gjaldt bare kristne. Jøder måtte vente til 1851, da de fikk de samme rettighetene.
2 # Hva betyr sekularisering? # At religion får mindre plass i samfunnet # At alle i landet skifter til samme religion|At kirken får mer makt over staten|At religion blir forbudt ved lov # Ordet brukes om lover, skole, vaner og tro. Utviklingen er ikke lik i alle land.
2 # Hvilken gruppe utgjorde de fleste av dem som ble henrettet for trolldom i Norge? # Kvinner # Prester|Barn|Adelsmenn # Rundt fire av fem var kvinner. Blant dem som ble dømt i Finnmark, var det også flere samer, de fleste menn.
2 # Hva kritiserte Hans Nielsen Hauge rundt år 1800? # At bare prester fikk holde religiøse møter # At folk leste for mye i Bibelen hjemme|At kongen hadde innført religionsfrihet|At bønder drev med handel og industri # Han satt flere år i fengsel. Bevegelsen ga mange bønder erfaring med å tale og organisere seg.
2 # Hva skjedde med forholdet mellom staten og Den norske kirke i 2012 og 2017? # Kirken ble skilt ut, og staten har ingen egen religion # Kirken ble lagt ned, og alle prester mistet jobben sin samme år|Kirken fikk bestemme over Stortinget i saker om tro og ekteskap|Kongen ble leder for alle trossamfunn # Kirken er nå et eget rettssubjekt, men er fortsatt omtalt i Grunnloven.
3 # Hvordan kunne religion påvirke selvoppfatningen til en bonde på 1600-tallet? # Livet, plassen og ulykkene ble forstått som Guds vilje # Han så seg selv først og fremst som velger|Han mente at samfunnet burde styres av vitenskap|Han mente at han kunne velge mellom mange religioner # En slik forståelse kunne gi trøst og mening, men også gjøre det vanskeligere å kreve forandring.
3 # Hvorfor var det mest i perioder med uro at mange ble anklaget for trolldom? # Folk lette etter noen å gi skylden # Det var da det fantes flest trollmenn|Domstolene var stengt i fredstid|Kirken var imot rettssaker # Uår, sykdom og skipsforlis ble forklart med onde krefter. Tortur og angiveri fikk sakene til å vokse.
3 # Hva var argumentene for å stenge jøder ute i 1814? # Fordommer om at de ikke ville være lojale # At det ikke var plass til flere folk i landet|At Bibelen forbød handel med Danmark|At de hadde angrepet Norge i en krig # Lignende fordommer var vanlige i Europa. Paragrafen var strengere enn praksis hadde vært før 1814.
3 # Hvorfor fikk Hauges bevegelse betydning utenfor kirken? # Vanlige folk lærte å tale og organisere seg # Den gjorde det mulig for alle bønder å bli embetsmenn|Den innførte stemmerett for kvinner|Den tok over regjeringsmakten i 1814 # Tre av eidsvollsmennene regnes som haugianere, og senere folkebevegelser bygde på erfaringene.
3 # Hvordan ble religion brukt på begge sider av debatten om slaveri? # Bibelen ble brukt både for og mot det # Bare motstanderne av slaveri var religiøse|Ingen kirker uttalte seg om slaveri|Alle kristne ville avskaffe det med en gang # Den samme teksten kan tolkes ulikt. Derfor er det menneskers bruk av religionen vi må undersøke.
4 # Hva er den viktigste forskjellen på religionens rolle i Norge i 1300 og i 2026? # Tro er gått fra å være felles plikt til å bli et valg # I 1300 trodde folk, i 2026 tror ingen|I 1300 var kirken svak, i 2026 er den mektig|I 1300 var det mange religioner, i 2026 er det én # Endringen gjelder både lov og hverdag. Men religion spiller fortsatt en rolle i høytider, verdier og identitet.
4 # Er stat og religion helt skilt i Norge i dag? # Nei, Grunnloven nevner kirken og krever støtte til tro # Ja, for staten har ikke lenger noen lover som handler om religion|Ja, for all religion er flyttet ut av det offentlige rom|Nei, for alle som bor i Norge, må fortsatt være medlem av kirken # Grunnloven omtaler Den norske kirke som folkekirke. Tros- og livssynssamfunn skal støttes på lik linje.
4 # Hva sier trolldomssakene om forholdet mellom lærde og folk flest? # Lærde ideer om djevelen møtte gammel folketro # Bare folk uten skolegang trodde på trolldom|Lærde menn i Norge var alle motstandere av sakene|Folketroen ble hentet fra vitenskapelige bøker # Tanken om en pakt med djevelen kom fra lærde skrifter og myndigheter. I bygda handlet det oftere om sykdom og naboskap.
4 # Hvorfor er 1964 et bedre årstall enn 1814 for religionsfrihet i Norge? # Først da sto retten for alle i Grunnloven # Først da ble det lov å gå i kirken|Først da kom de første katolikkene|Først da ble Bibelen oversatt til norsk # I praksis kom friheten gradvis. Munkeordener var forbudt til 1897 og jesuitter til 1956.
5 # En politiker sier: «Norge har alltid vært et kristent land.» Hvordan bør en historiker svare? # Peke på tiden før, samisk religion og mangfoldet i dag # Si at kristendommen aldri har hatt betydning|Si at påstanden er riktig, for loven sa det i 1537|Si at bare teologer kan svare på spørsmålet # Kristendommen har preget lover og kultur i tusen år. «Alltid» stemmer likevel ikke, og setningen sier også noe om hvem som regnes med.
5 # Hva er det beste eksempelet på at religion kan forme synet på andre i positiv retning? # Hjelp begrunnet med at alle er like mye verd # Hjelp som bare blir gitt til dem med samme tro|En regel om at alle med en annen tro skal overvåkes|At troende slipper å følge loven # Den samme overbevisningen kan både åpne og lukke fellesskapet. Historikeren må se på handlingene.
5 # Vi bør være varsomme med å kalle fortidens mennesker «overtroiske». Hvorfor? # Ordet dømmer dem uten å forklare dem # Ordet betyr nøyaktig det samme som religiøs|Alle hadde rett i det de trodde den gangen|Det finnes ingen kilder til hva folk trodde # For dem var forklaringene fornuftige ut fra det de visste. Å forstå er ikke det samme som å være enig.
45 # Hva kan regnes som spor av kristendommen i det norske samfunnet i dag? # helligdager midt i uken|korset i flagget|ordet folkekirke i Grunnloven # inndelingen i fylker|kravet om sikkerhetsbelte # Sporene kan være viktige også for mennesker som ikke er troende.
34 # Hvem ble stengt ute eller straffet fordi de hadde en annen tro enn statens? # jøder|kvekere|samer som fulgte den gamle religionen|katolske prester # lutherske biskoper|embetsmenn i København # I en stat med én påbudt tro ble annerledes tro sett på som et problem for hele riket.`,
  P: `1 # I middelalderen fulgte kirken mennesker gjennom hele livet. # I middelalderen hadde kirken lite å si for folk flest.
2 # Jøder hadde ikke adgang til Norge etter Grunnloven av 1814. # Grunnloven av 1814 ga alle religionsfrihet.
2 # De fleste som ble dømt for trolldom i Norge, var kvinner. # Bare menn ble dømt for trolldom i Norge.
3 # Religion har blitt brukt både til å støtte og til å utfordre makt. # Religion har alltid vært på de mektiges side.
3 # Haugianerne lærte å organisere seg. # Haugianerne var embetsmenn utnevnt av kongen.
4 # Religionsfriheten i Norge kom gradvis. # Religionsfriheten i Norge kom ferdig i 1814.
5 # Vi kan forklare trolldomssakene uten å si at de var rettferdige. # Å forklare trolldomssakene er det samme som å forsvare dem.`,
  B: `1 # religionsfrihet # retten til å velge og utøve tro, eller la være # =
1 # statskirke # en kirke som er en del av staten # =
2 # sekularisering # at religion får mindre betydning i samfunnet # =
2 # dissenter # kristen som sto utenfor statskirken # dissentere
2 # lekpredikant # en som preker uten å være prest # =
2 # synagoge # jødisk bygning for bønn og samling # =
3 # livssyn # grunnleggende syn på liv og verden, religiøst eller ikke # =
3 # toleranse # å godta at andre tror og lever annerledes # =
3 # antisemittisme # fordommer og hat mot jøder # =
4 # pietisme # retning som la vekt på personlig tro og et strengt liv`,
  R: `23 # Sett stegene mot religionsfrihet i Norge i rekkefølge. # Bare luthersk lære er tillatt|Kristne utenfor kirken får danne menigheter|Jøder får adgang til riket|Fri religionsutøvelse kommer inn i Grunnloven|Kirken blir skilt ut fra staten # 1537, 1845, 1851, 1964 og 2017.`,
  A: `34 # Koble situasjonen til religionens rolle. # kongen blir salvet = gir makten legitimitet|Las Casas protesterer = utfordrer urett|jøder nektes adgang = trekker grenser mellom vi og de|menigheten hjelper fattige = skaper fellesskap # Religion har ikke én rolle, men mange.`,
  Y: `3 # I 1814 var religionen en [plikt|privatsak|umulighet] i Norge. I dag er den et [valg|forbud|krav]. Overgangen kalles ofte [sekularisering|reformasjon|kolonisering]. # Prosessen gjelder både lover og vaner.
4 # Trolldomssakene kan ikke forklares med tro [alene|i det hele tatt|i Norge]. Også [kriser og nabostrid|valgkamp|folketellinger] og [rettspraksis|fri presse|velstand] spilte en rolle. # Flere årsaker virket sammen, og ulikt fra sak til sak.`,
  S: [{ g: [2, 3, 4, 5], sp: "Støtter religionen makten her, utfordrer den makten, eller skiller den mellom vi og de?", k: ["Støtter makten", "Utfordrer makten", "Skiller vi og de"], t: `0 # Prester leser opp kongens påbud.
0 # Farao dyrkes som en gud.
0 # Kongen salves av biskopen.
0 # Lydighet mot herren regnes som en kristen plikt.
1 # Las Casas anklager kolonistene.
1 # Hauge preker uten å spørre presten.
1 # Kristne og andre skriver under mot slavehandel.
2 # Jøder nektes adgang i 1814.
2 # Samiske trommer samles inn.
2 # Katolske prester trues med straff.`, hint: "Hvem har nytte av at religionen brukes slik?" }],
  K: [[kilde("Alle innbyggere i riket har fri religionsutøvelse. Den norske kirke, en evangelisk-luthersk kirke, forblir Norges folkekirke og understøttes som sådan av staten. (…) Alle tros- og livssynssamfunn skal understøttes på lik linje.", "lov", "Grunnloven § 16, utdrag", "slik den lyder etter 2012"), `2 # Hvem har rett til fri religionsutøvelse? # Alle innbyggere # Bare medlemmer av folkekirken|Bare norske statsborgere over 18 år|Bare kristne # Ordet er innbyggere, ikke statsborgere.
4 # Hvilke to hensyn prøver paragrafen å forene? # Kirkens historiske plass og likebehandling av alle # Kongens makt og kirkens rett til å dømme folk|Jødeforbudet og dissenterloven|Skolens og kommunens økonomi # Ordet «forblir» viser til historien. «På lik linje» viser til dagens mangfold.
5 # Hva kan en kritiker mene er en spenning i teksten? # At én kirke er nevnt spesielt, selv om alle skal støttes likt # At religion ikke er nevnt noe sted i den|At bare ett trossamfunn har lov til å finnes|At staten ikke skal gi støtte til noen # Andre mener at det er rimelig ut fra størrelse og historie. Her finnes det flere saklige syn.`], [kilde("Hos oss er de fleste gode naboer. Men når torsken blir borte, begynner de å hviske. Søsteren min kunne lege feber med urter. I vår var hun til hjelp. I høst var hun mistenkt.", "erindring", "Kvinne fra et fiskevær i nord, " + TENKT, "rundt 1660"), `3 # Hva utløser mistanken i kilden? # At fisket svikter # At søsteren har stjålet mat|At naboene er nyinnflyttet|At presten er død # Kriser fikk folk til å lete etter en skyldig.
4 # Hva viser vendingen «I vår … I høst …»? # Samme kunnskap kunne bli takket og fryktet # Søsteren hadde sluttet å bruke urter|Fisket var bedre om høsten enn om våren|Kvinnen husker årstidene feil # Skillet mellom hjelp og trolldom lå i hvordan andre tolket det.`]],
  rask: `Jødeforbudet bort # 1851 # 1814|1964|1537
Religionsfrihet i loven # 1964 # 1814|1851|1905
Kristen utenfor kirken # dissenter # noaide|legat|munk
Religion får mindre plass # sekularisering # misjon|reformasjon|pietisme
Lekpredikant # Hauge # Wergeland|Holberg|Luther
Kjempet for jødene # Wergeland # Falsen|Hauge|Holberg
Jødisk bygning # synagoge # moské|kapell|katedral
Kirke i staten # statskirke # frikirke|dissenter|kloster`
});

/* ============================== MINNER ============================== */
his({
  id: "sf12-minner", navn: "Hvordan fortiden minnes", ikon: "🗿", om: "Monumenter, merkedager og museer forteller om fortiden og om dem som laget dem.", tips: "Still tre spørsmål til et minne: Hva handler det om? Når ble det laget? Hvem ville vi skulle huske det, og hvorfor?",
  forklar: () => [
    { t: "Et minnesmerke har alltid **to tider**: tiden det handler om, og tiden det ble laget. Monumentet over Harald Hårfagre ved Haugesund handler om 800-tallet, men er fra **1872**. Det forteller mest om hvordan 1800-tallet ville bygge en nasjon.", f: F.tidslinje([[872, "Slaget, tradisjonelt år", "graa"], [1872, "Monumentet avdukes", "rod"]], { fra: 800, til: 2026 }) },
    { t: "**Historiebruk** er all bruk av fortiden: monumenter, skolebøker, film, slektsforskning, reklame og taler. Noen vil **forstå**, noen vil **samle** en gruppe, noen vil **selge** og noen vil **overbevise**. Hensikten avgjør hva som blir tatt med, og hva som blir utelatt.", f: spalter([["Forstå", "bla", ["forskning", "museum"]], ["Samle", "gronn", ["17. mai", "monumenter"]], ["Selge", "gul", ["vikingfestival", "suvenirer"]], ["Overbevise", "rod", ["politiske taler"]]]) },
    { t: "**Nasjonalt og lokalt.** Stiklestad er et nasjonalt minnested, med et spel hvert år siden 1954. Lokalt finnes bygdemuseer, bautaer, gravhauger, gatenavn og sagn. Ofte er det lokale minnet et annet enn det nasjonale: I en bygd kan pesten, en gruveulykke eller en grunnlegger bety mer enn kongene.", f: F.kart("norge", { punkt: [["Haugesund", 59.41, 5.27], ["Stiklestad", 63.8, 11.56], ["Vardø", 70.37, 31.1, "lilla", "v"], ["Tromøya", 58.45, 8.87, "bla"]] }) },
    { t: "**Hvem blir husket?** Lenge fikk konger og krigere statuene. I nyere tid har andre fått plass: **Steilneset** i Vardø fra 2011 minnes 91 mennesker som ble dømt til døden for trolldom i Finnmark. Funnet av slaveskipet Fredensborg har gjort Danmark–Norges rolle i slavehandelen mer kjent.", f: F.flyt(["Noen velger et minne", "Det får plass i byen eller boken", "Folk vokser opp med det", "Senere stiller noen nye spørsmål", "Minnet endres eller får selskap"], { ring: true, farger: ["bla", "gronn", "gul", "oransje", "lilla"] }) },
    { t: "**Vern:** Etter kulturminneloven er alle faste spor fra før 1537 **automatisk fredet**. Det samme gjelder samiske spor fra 1917 eller tidligere. Grensen ble satt ved reformasjonen, og for samiske minner var den lenge hundre år. Også lover viser hva et samfunn mener er verd å ta vare på.", f: F.brikker(["Hva?", "Når laget?", "Av hvem?", "Hva mangler?"], { s: 18, anim: false }) },
    { t: "**Slik undersøker du et minne der du bor:** 1. Fotografer det og les teksten. 2. Finn ut når det kom, og hvem som betalte. 3. Let i lokalaviser og bygdebøker. 4. Spør hvem som ikke er nevnt. **Vanlig feil:** å bruke et monument som kilde til hendelsen i stedet for til tiden det ble satt opp." }
  ],
  H: `1030 # Stiklestad # Olav Haraldsson falt, og stedet ble senere et viktig minnested
1872 # Haraldshaugen # et nasjonalt monument ble avduket ved Haugesund
1954 # Spelet om Heilag Olav # det første spelet ble satt opp på Stiklestad
1974 # Fredensborg funnet # vraket av slaveskipet ble oppdaget ved Arendal
1983 # Sverd i fjell # et monument om samling og fred ble avduket ved Hafrsfjord
2011 # Steilneset # minnestedet for dem som ble dømt for trolldom, åpnet i Vardø`,
  Q: `1 # Hva er et kulturminne? # Et spor etter menneskers virksomhet i fortiden # En fortelling som helt sikkert er oppdiktet|En lov om hvordan vi skal feire helligdager|Et bilde av naturen # Det kan være alt fra en helleristning til en fabrikk.
1 # Hva heter minnestedet i Vardø for ofrene for trolldomssakene? # Steilneset # Haraldshaugen|Stiklestad|Bryggen # Det ble åpnet i 2011.
1 # Hvilken hendelse minnes på Stiklestad hvert år? # At Olav Haraldsson falt i 1030 # At Grunnloven ble vedtatt i 1814|At svartedauden kom til landet i 1349|At unionen med Sverige ble oppløst # Spelet er satt opp rundt olsok, 29. juli.
1 # Hva er historiebruk? # All bruk av fortiden i nåtiden # Bare det som står i lærebøker|Å slutte å tenke på fortiden|Å oppbevare gamle ting i en kjeller # Også filmer, dataspill, reklame og taler er historiebruk.
2 # Monumentet på Haraldshaugen er fra 1872. Hvorfor akkurat da? # Det var tusen år etter det tradisjonelle året for Hafrsfjord # Arkeologer hadde nettopp funnet navnet til kongen på en stein i graven|Den svenske kongen døde det året og skulle hedres|Loven krevde at alle byer satte opp et monument # Feiringen skjedde mens Norge var i union med Sverige og nasjonalfølelsen sterk.
2 # Hvilke spor er automatisk fredet i Norge? # Faste kulturminner fra før 1537 # Alle bygninger som er eldre enn femti år|Bare kirker og slott som er bygd i stein|Alt som står på et museum # Samiske kulturminner fra 1917 eller eldre er også automatisk fredet.
2 # Hva skiller et bygdemuseum fra et nasjonalmuseum? # Det forteller mest om livet i ett område # Det viser bare kopier av gjenstander fra utlandet|Det har ikke lov til å samle inn gjenstander|Det drives alltid av kongehuset # Mange bygdemuseer har samlet hus, redskaper og fortellinger fra vanlige folk.
2 # Hva heter det dansk-norske slaveskipet som ble funnet ved Tromøya i 1974? # Fredensborg # Osebergskipet|Fram|Christiansborg # Skipet forliste i 1768 på vei hjem fra Karibia.
3 # Hva kan et monument over en konge fra 800-tallet, satt opp i 1872, være en god kilde til? # Tankene om nasjonen på 1800-tallet # Hvordan kongen så ut|Hva kongen sa i slaget|Hvor mange som bodde i Norge i 872 # Monumentet er en levning fra 1872 og en usikker beretning om 800-tallet.
3 # Hvorfor er det viktig å spørre hvem som betalte for et monument? # Det kan si noe om hensikten # Prisen avgjør om monumentet er sant|Bare monumenter staten har betalt for, er lovlige|Den som betaler, er alltid kunstneren # Konge, kommune, forening og bedrift kan ha ulike grunner til å ville minnes.
3 # Hvorfor tror du et minnested for trolldomssakene kom først i 2011? # Synet på hvem som bør huskes, har endret seg # Kildene fra rettssakene ble skrevet i 2010|Det var forbudt å snakke om sakene til da|Ingen visste at sakene hadde skjedd # Rettsprotokollene har vært kjent lenge. Det nye var ønsket om å gi navn og verdighet til dem som ble dømt.
3 # Hva kan stedsnavnet Ødegården fortelle? # At gården trolig lå øde etter pesten # At gården lå der det en gang var ørken|At eieren het Øde til etternavn|At ingen har bodd der noen gang # Navn på gårder er små lokale minner om store hendelser. Navnet må sjekkes mot andre kilder.
3 # En gate får nytt navn fordi mannen den var oppkalt etter, tjente på slavehandel. Hva skjer da? # Dagens verdier virker inn på hva vi hedrer # Fortiden blir endret slik at det ikke har skjedd|Alle kildene om mannen blir slettet|Byen mister retten til å skrive om saken # Å fjerne en hedersplass er ikke det samme som å fjerne kunnskapen. Noen foretrekker å beholde navnet og sette opp et skilt som forklarer.
4 # Hva er forskjellen på å minnes og å forske? # Minnet velger ut, forskningen må også prøve det ubehagelige # Minnet er alltid falskt, mens forskningen aldri tar feil|Forskning handler om landet, mens minner bare handler om familien|Det er ingen forskjell, for begge bygger på følelser # De to påvirker hverandre. Et minnested kan bygge på god forskning, og minner kan gi forskere nye spørsmål.
4 # På Stiklestad fortelles historien om en konge som døde for troen. Hva kan falle ut av en slik fortelling? # At hæren mot ham også hadde kristne i seg # At Olav i det hele tatt hadde vært konge i Norge|At slaget sto på en gård i Trøndelag|At Olav ble regnet som helgen # Konflikten handlet mye om makt. Nyere utstillinger og forestillinger prøver å vise flere sider.
4 # Samiske kulturminner har en egen fredningsgrense i loven. Hva kan være begrunnelsen? # Skriftlige kilder er få, så sporene betyr mer # Samiske spor er alltid eldre enn alle andre spor i landet|Det finnes ingen samiske spor fra etter 1537|Loven er skrevet i Sverige # Mange samiske spor er dessuten vanskelige å se, som ildsteder og fangstgroper.
4 # To bygder har ulike sagn om samme slag. Hva er det beste neste steget for historikeren? # Å spørre hva hver bygd hadde å vinne på sin versjon # Å velge sagnet som er mest spennende å høre på|Å slå sagnene sammen til én ny fortelling|Å se bort fra begge, for sagn sier ingenting # Sagnene kan være svake beretninger om slaget, men gode levninger om bygdene.
5 # En kommune vil ha et nytt minnesmerke. Hvilket spørsmål bør historikeren be dem svare på først? # Hvem og hva skal huskes, og hvorfor nå? # Hvilken steinsort er billigst?|Hvor høyt er minnesmerket i nabokommunen?|Hvordan kan vi unngå all debatt? # Svaret viser hvilke verdier minnesmerket skal stå for, og hvem som blir hørt.
5 # Monumentet Sverd i fjell fra 1983 handler om samling av riket, men er også omtalt som et symbol på fred. Hvordan kan det være begge deler? # Sverdene står fast i fjellet og kan ikke brukes # Slaget i Hafrsfjord var egentlig et fredelig møte|Kunstneren visste ikke hva slags slag det handlet om|Sverdene peker mot nabolandene # Kunst kan gi en gammel hendelse ny mening.
5 # Hva er mest problematisk med å si at å flytte en omstridt statue er «å slette historien»? # Statuen er en hyllest, kunnskapen finnes også andre steder # Ingen statuer handler egentlig om personer som har levd på ordentlig|Historien kan ikke diskuteres når den først er hogd i stein|Det er forbudt å flytte statuer som er eldre enn hundre år # Det finnes gode argumenter på flere sider. Skillet mellom hyllest og kunnskap gjør debatten klarere.
34 # Hvilke spørsmål hjelper deg å undersøke et minnesmerke? # Når ble det satt opp?|Hvem bestemte teksten?|Hvem er ikke nevnt? # Er det pent?|Hvor mange liker det på nettet? # De tre første handler om hensikt og utvalg.
45 # Hva kan være grunner til at et samfunn endrer måten det minnes på? # ny forskning|nye grupper får stemme|verdiene endrer seg # fortiden forandrer seg selv|gamle kilder blir usanne etter hundre år # Det som skjedde, ligger fast. Det vi vet, spør om og legger vekt på, endrer seg.`,
  P: `1 # Et monument kan være mye yngre enn hendelsen det handler om. # Et monument er alltid like gammelt som hendelsen det handler om.
2 # Kulturminner fra før 1537 er automatisk fredet i Norge. # Kulturminner kan fjernes fritt hvis de ligger på egen eiendom.
2 # Et gatenavn kan være historiebruk. # Gatenavn har ingenting med historie å gjøre.
3 # Det vi velger å minnes, viser verdier i vår egen tid. # Det vi velger å minnes, er bestemt en gang for alle.
3 # Et lokalt minne kan være viktigere for en bygd enn et nasjonalt. # Bare nasjonale minner er ekte historie.
4 # Det er ikke bevist at Harald Hårfagre ligger i Haraldshaugen. # Arkeologer har bevist at Harald Hårfagre ligger i Haraldshaugen.
5 # Taushet kan også være en form for historiebruk. # Det som ikke blir minnet, har ikke skjedd.`,
  B: `1 # historiebruk # all bruk av fortiden i nåtiden # =
1 # kulturminne # spor etter menneskers virksomhet i fortiden # kulturminner
1 # bauta # oppreist stein til minne om noen eller noe # =
2 # monument # byggverk eller kunstverk som skal minne om noe # monumenter
2 # merkedag # dag da noe bestemt blir minnet eller feiret # =
2 # kollektivt minne # fortellinger om fortiden som en gruppe deler # =
2 # fredning # vern som gjør det ulovlig å skade eller endre noe # =
3 # sagn # muntlig fortelling knyttet til et sted eller en person # =
3 # nasjonsbygging # arbeid for å skape følelsen av å være ett folk # =
4 # tilbakeføring # at gjenstander gis tilbake til dem de kom fra`,
  R: `23 # Hvordan undersøker du et minnesmerke der du bor? Sett stegene i rekkefølge. # Se på minnesmerket og les teksten|Finn ut når det ble satt opp|Let etter hvem som tok initiativet|Vurder hvorfor de ville minnes akkurat dette|Skriv en slutning med kilder # Begynn med det du kan se, og slutt med det du må tolke.`,
  A: `23 # Koble minnestedet til det som blir minnet. # Steilneset = ofre for trolldomssaker|Stiklestad = Olav Haraldssons død|Haraldshaugen = Harald Hårfagre og rikssamlingen|Bryggen i Bergen = handelen med hanseatene|Røros = gruvedrift og livet i en bergstad # Bryggen og Røros står på UNESCOs verdensarvliste.
45 # Hva er trolig den viktigste hensikten? # vikingmarked om sommeren = opplevelse og inntekter|tale på 17. mai = styrke fellesskapet|utstilling om slavehandelen = ta et oppgjør|bygdebok med gårdshistorie = dokumentere det lokale # Ett tiltak kan ha flere hensikter samtidig.`,
  Y: `3 # Et monument er en [levning|beretning alene|forfalskning] fra tiden det ble laget. Haraldshaugen forteller derfor mest om [1800-tallet|800-tallet|1500-tallet]. # Spør alltid hvilken tid du vil bruke kilden til å forstå.
4 # Minner er alltid et [utvalg|gjennomsnitt|bevis]. Derfor er det nyttig å spørre hvem som er [utelatt|høyest|eldst], og hvilken [hensikt|farge|vekt] minnet har. # Det gjelder både i en familie og i en nasjon.`,
  S: [{ g: [1, 2, 3, 4], sp: "Er dette mest et lokalt eller et nasjonalt minne?", k: ["Lokalt", "Nasjonalt"], t: `0 # bauta over en lensmann i bygda
0 # sagnet om skredet i dalen
0 # museum om det gamle sagbruket i bygda
0 # gatenavn etter en lærer i byen
0 # skilt om ødegården bak skolen
1 # feiringen av 17. mai
1 # spelet på Stiklestad
1 # Haraldshaugen
1 # Eidsvollsbygningen
1 # kongegravene på Akershus`, hint: "Hvem er minnet ment å samle: en bygd eller hele landet?" },
    { g: [3, 4, 5], sp: "Hva er den viktigste hensikten med historiebruken?", k: ["Forstå", "Samle", "Selge eller underholde"], t: `0 # En forsker gir ut rettsprotokoller med forklaringer.
0 # Et museum viser flere syn på en hendelse.
0 # En elev undersøker hvem som bygde en gammel vei.
1 # En ordfører taler på tusenårsjubileet.
1 # Et idrettslag velger navn etter en sagakonge.
1 # En minoritet markerer en egen merkedag.
2 # Et bryggeri setter en viking på etiketten.
2 # Et dataspill legger handlingen til Roma.
2 # En butikk selger hjelmer av plast.`, hint: "Hva ønsker avsenderen at du skal gjøre eller føle etterpå?" }],
  K: [[kilde("Reist av bygdens menn til minne om de tapre fedre som fant malmen og la grunnen for vår velstand.", "Tekst på en bauta", "Bauta i en tidligere gruvebygd, " + TENKT, "satt opp 1923"), `2 # Hvem blir hedret på bautaen? # Mennene som fant malmen # Alle som bodde i bygda|Kvinnene som drev gårdene|Barna som arbeidet i gruven # Teksten sier «de tapre fedre».
3 # Hvem kan mangle i fortellingen? # Kvinner, barn og de som ble skadet i gruven # Mennene som fant malmen|De som reiste bautaen|Ingen, for en bauta er alltid fullstendig # Et minnesmerke er kort og viser et utvalg. Lønnslister og kirkebøker kan fylle ut.
5 # Hva er bautaen best egnet som kilde til? # Hvordan bygda så på seg selv i 1923 # Hvor mye malm som ble tatt ut|Hvem som oppdaget malmen først|Hvordan det var å være barn i gruven # Den er en levning fra 1923. For de andre spørsmålene trengs andre kilder.`]],
  X: [[[1, 2, 3, 4], .8, stedK("norge", [["Haugesund", 59.41, 5.27], ["Stiklestad", 63.8, 11.56], ["Vardø", 70.37, 31.1], ["Bergen", 60.39, 5.32], ["Røros", 62.57, 11.38], ["Arendal", 58.46, 8.77]], [["Vardø", "Trykk på byen med minnestedet Steilneset.", "Vardø ligger lengst øst i Finnmark."], ["Haugesund", "Trykk på byen der monumentet over Harald Hårfagre står.", "Haraldshaugen ligger rett nord for Haugesund sentrum."], ["Stiklestad", "Trykk på stedet for det årlige spelet om Olav den hellige.", "Spelet har vært satt opp siden 1954."], ["Arendal", "Trykk på byen der slaveskipet Fredensborg forliste like ved.", "Skipet gikk ned ved Tromøya i 1768 og ble funnet i 1974."], ["Røros", "Trykk på bergstaden som er verdensarv.", "Kobberverket på Røros ble drevet i over 300 år."]])]],
  rask: `Bruk av fortiden # historiebruk # kildekritikk|arkeologi|geologi
Stein til minne # bauta # segl|annal|matrikkel
Fredet: eldre enn # 1537 # 1814|1905|1945
Minnested i Vardø # Steilneset # Stiklestad|Røros|Moster
Haraldshaugen er fra # 1872 # 872|1030|1954
Slaveskip funnet 1974 # Fredensborg # Oseberg|Fram|Gokstad
Skape ett folk # nasjonsbygging # maktfordeling|misjon|fredning
Fortelling om et sted # sagn # lov|testamente|kvittering`
});

/* ============================== SPOR AV FORTIDEN I OSS ============================== */
his({
  id: "sf12-spor", navn: "Fortiden i oss", ikon: "👣", om: "Språk, lover, tro, grenser og vaner: hvordan former fortiden hvem vi er?", tips: "Spør når og hvorfor noe ble til, og om det er like selvsagt andre steder i verden.",
  forklar: () => [
    { t: "Vi er født inn i noe som var der før oss: språk, land, høytider, lover og fordommer. Mye av det føles naturlig, men har en **historie**. Når du ser hvordan noe ble til, ser du også at det kunne vært annerledes.", f: F.flyt(["Noe skjer i fortiden", "Det blir en vane, lov eller fortelling", "Nye generasjoner lærer det", "Det føles selvsagt"], { farger: ["bla", "turkis", "gronn", "gul"] }) },
    { t: "**Språket er fullt av historie.** Tirsdag, onsdag, torsdag og fredag er oppkalt etter norrøne guder. Kirke, prest og engel kom med kristendommen, arbeid og snakke med hanseatene, og sjokolade og potet har røtter i språk i Amerika.", f: spalter([["Norrønt", "bla", ["torsdag", "ting", "sky"]], ["Med kirken", "lilla", ["prest", "engel", "skole"]], ["Lavtysk", "oransje", ["arbeid", "snakke", "betale"]], ["Fra Amerika", "gronn", ["potet", "sjokolade", "tomat"]]]) },
    { t: "**Stedsnavn er kilder.** Navn som slutter på **-vin** og **-heim** er svært gamle, mange fra før vikingtiden. Navn på **-rud** og **-rød** forteller om nye gårder som ble ryddet i middelalderen. Samiske og kvenske navn viser hvem som har brukt landet.", f: F.tidslinje([[300, "-vin og -heim", "bla"], [900, "-set og -tveit", "gronn"], [1200, "-rud og -rød", "oransje"]], { fra: 0, til: 1400 }) },
    { t: "**Identitet** er svaret på hvem vi mener at vi er. En gruppe deler gjerne fortellinger om fortiden, et **kollektivt minne**. Det gir tilhørighet, men kan også lukke andre ute. En person kan ha flere historier samtidig: samisk, norsk, polsk, muslimsk, bygdejente og byborger.", f: F.brikker(["språk", "familie", "sted", "tro", "fortellinger"], { s: 17, anim: false }) },
    { t: "**Valgene er formet, men ikke bestemt.** Fortiden gir oss et **handlingsrom**: noe er lett, noe er vanskelig, og noe tenker vi ikke på. Skrivemaskinens tastatur styrer fortsatt mobilen din. Når en løsning først er valgt, blir den dyr å endre. Det kalles **stiavhengighet**.", f: spalter([["Formet av fortiden", "graa", ["språket du tenker på", "grenser og lover", "forventninger"]], ["Dine valg", "gronn", ["hva du stiller spørsmål ved", "hva du fører videre"]]]) },
    { t: "**Historiebevissthet** er å se sammenhengen mellom fortid, nåtid og framtid. **To vanlige feil:** å tro at alt i fortiden ledet fram til oss, og å tro at mennesker før tenkte akkurat som vi gjør. Prøv å tenke: Hva vil noen om 300 år undre seg over ved oss?" }
  ],
  H: `-46 # Cæsars kalender # Julius Cæsar innførte et år med 365 dager og skuddår
1024 # Kristenrett på Moster # lover om dåp og helligdager ble etter tradisjonen vedtatt på Moster # 3
1274 # Landsloven # Magnus Lagabøte ga én lov for hele landet
1450 # Boktrykk i Europa # Gutenberg trykte med løse typer, og tekster kunne spres raskt # 5
1550 # Bibel på dansk # hele Bibelen kom på dansk, som ble kirkespråket i Norge
1700 # Ny kalender # Danmark–Norge gikk over til den gregorianske kalenderen
1739 # Skole på landet # en lov sa at barna på bygdene skulle gå på skole`,
  Q: `1 # Hva er torsdag oppkalt etter? # Guden Tor # Kong Tore|Ordet torsk|Måneden mars # Navnet har levd videre i nesten tusen år etter at Norge ble kristnet.
1 # Hvilket folk lånte vi ordene arbeid, handel og snakke fra? # Hanseatene # Romerne|Samene|Spanjolene # Lavtyske ord kom inn i norsk særlig fra 1200- til 1500-tallet.
1 # Hvor kommer potet og tomat opprinnelig fra? # Amerika # Norge|Kina|Hellas # Både plantene og navnene kom til Europa etter 1492.
1 # Hva er identitet? # Hvem man oppfatter seg selv som # En liste over alt man har gjort i livet|Evnene man er født med|Navnet på hjemstedet # Identitet kan ha mange deler og endre seg gjennom livet.
2 # Hva forteller et gårdsnavn som slutter på -rud eller -rød? # At gården trolig ble ryddet i middelalderen # At gården alltid har vært eid av kirken|At det bodde en småkonge på gården i vikingtiden|At jorden der er rød # Endelsen betyr rydning. Slike navn er vanligst på Østlandet.
2 # Hva er et kollektivt minne? # En fortelling om fortiden som en gruppe deler # Noe viktig som bare én person husker fra barndommen|En samling av gamle papirer på rådhuset|En drøm mange har samtidig # 17. mai-feiringen er et eksempel: Ingen som lever, var på Eidsvoll, men mange kjenner fortellingen.
2 # Hva betyr historiebevissthet? # Å se sammenhengen mellom fortid, nåtid og framtid # Å kunne ramse opp mange årstall uten å se i en bok|Å mene at alt var bedre før enn det er nå|Å være interessert i konger og kriger # Den gjør at vi kan forstå hvordan vår egen tid er blitt til.
2 # Hvorfor har vi måneder som heter juli og august? # De er oppkalt etter to romerske herskere # De er navn på norske helgener|Det er latinske ord for sol og varme sommerdager|De ble bestemt på et møte i 1814 # Julius Cæsar og Augustus. Romernes kalender er grunnlaget for vår.
2 # Hva er stiavhengighet? # At tidligere valg gjør noen løsninger lettere # At alle veiene i Europa ble bygd av romerne|At mennesker aldri kan endre noe som er bestemt|At man følger den samme stien i skogen # Kjørebane på høyre side, tastaturet og sporvidden på togene er gode eksempler.
3 # Mange norske gårder har hatt samme navn i over tusen år. Hvorfor er navnene nyttige for historikere? # De kan fortelle om tid, natur og bosetning # De er skrevet på nøyaktig samme måte i alle kilder|De forteller hvem som eier gården i dag|De ble bestemt av kongen i København # Skrivemåten er ofte forvansket. Derfor sammenligner forskere med de eldste formene.
3 # Et ord som «naturlig» brukes ofte om skikker. Hva bør du spørre om da? # Når den oppsto, og om den finnes overalt # Om den er morsom, kjedelig eller for dyr for de fleste|Om dyr i naturen har den samme skikken|Om det er flertall for å fortsette # Mange «evige» tradisjoner er under 200 år gamle, for eksempel juletreet i norske hjem.
3 # Hvordan kan en familiehistorie forme en ungdom i dag? # Den kan gi verdier, forventninger og spørsmål # Den bestemmer yrket fra fødselen av|Den har ingen betydning før man selv er blitt gammel|Den gjelder bare dem med kjente slekter # Fortellinger om flukt, arbeid, krig eller slit gir ofte rammer for hva vi ser som viktig.
3 # Hvorfor tenkte en bonde i 1300 trolig ikke at han var «norsk» på samme måte som mange gjør i dag? # Slekt, bygd og tro betydde mer for ham # Det fantes ikke noe som het Norge på den tiden|Han hadde ikke lov til å bruke ordet|Han snakket et språk ingen andre forsto # Den sterke nasjonale identiteten vokste særlig fram på 1800-tallet, med skole, aviser og sanger.
3 # Hvordan påvirker svært gamle lover oss i dag? # Prinsipper om likhet og ansvar er bygd videre på # Alle lovene fra 1274 gjelder fortsatt uendret|Gamle lover har aldri påvirket nye|Domstolene bruker bare romerske lover når de skal dømme # Noen få bestemmelser fra eldre lover gjelder ennå. Viktigere er tenkemåtene.
4 # Hva er farlig med å si at «alt i historien ledet fram til oss»? # Vi overser at det kunne gått annerledes # Vi blir for opptatt av å spå om framtiden|Vi glemmer å feire viktige merkedager|Vi får for mange kilder å lese # Dette kalles et teleologisk syn. Mennesker i fortiden visste ikke hvordan det ville gå.
4 # En film om vikingtiden lar en ung kvinne si: «Jeg vil realisere meg selv.» Hva er problemet? # Et moderne ideal legges inn i fortiden # Kvinner snakket ikke i vikingtiden|Filmer kan ikke handle om fortiden|Vikinger hadde ikke unge kvinner # Det er en anakronisme i tenkemåten, ikke i en gjenstand. Slike er vanskeligere å oppdage.
4 # Fordommer mot en gruppe kan leve i flere hundre år. Hva forklarer det best? # De overføres i fortellinger, lover og vaner # De er medfødt og kan ikke endres|De bygger alltid på egne erfaringer|De oppstår på nytt i hver generasjon uten grunn # Når vi kan vise hvor en fordom kommer fra, blir det lettere å avsløre den.
4 # Hvordan former fortiden også det vi ikke snakker om? # Taushet i familier og bøker går i arv # Det vi ikke snakker om, har ingen virkning|Alt ubehagelig blir glemt i løpet av et år|Bare statens hemmeligheter kan forme oss # Fornorsking, krig og skam er eksempler på noe som har preget barn og barnebarn uten å bli fortalt.
5 # Hvilket spørsmål viser mest historiebevissthet? # Hva vil andre undre seg over ved oss om 300 år? # Hvem var den beste og hvem var den verste kongen i Norge?|Hvor mange slag var det i Norge i middelalderen?|Hvilket år døde Magnus Lagabøte? # Spørsmålet ser vår egen tid som en tid blant andre.
5 # Noen hevder at vi er helt formet av fortiden, andre at vi er helt frie. Hva er den mest holdbare mellomposisjonen? # Fortiden gir rammer, men mennesker kan endre dem # Fortiden former bare dem som leser historie|Vi er frie til vi er voksne, og deretter formet|Spørsmålet kan avgjøres med en folketelling # Avskaffelsen av slaveriet og stemmerett for kvinner viser at sterke rammer kan endres av mennesker.
5 # En familie har feiret både jul, id og samisk nasjonaldag. Hva viser det best? # At én person kan bære flere historier samtidig # At høytider har mistet all mening|At man må velge én identitet før man blir voksen|At historie bare handler om religion # Kulturmøter skjer ikke bare mellom land, men også inne i familier og enkeltmennesker.
45 # Hva er gode eksempler på at fortiden former tenkemåten vår? # vi deler uken i sju dager|vi forventer å kunne lese|mange tar helligdager som en selvfølge # vi blir tørste når det er varmt|vi trenger søvn # De siste er biologi. De første er vaner og forventninger med en historie.
34 # Hvilke spor kan du finne i norsk hverdag i dag? # ukedager med navn etter norrøne guder|romerske månedsnavn|lavtyske lånord|tall fra India # veiskilt skrevet med hieroglyfer|måneder oppkalt etter norske konger # Kalenderen din rommer spor fra minst tre kulturer.`,
  P: `1 # Mange hverdagsord i norsk er lånt fra andre språk. # Alle ord i norsk er laget i Norge.
2 # Stedsnavn kan være historiske kilder. # Stedsnavn er tilfeldige og forteller ingenting.
2 # Tradisjoner kan være yngre enn vi tror. # Tradisjoner har alltid vært slik de er i dag.
3 # Mennesker i fortiden kunne tenke annerledes enn oss. # Mennesker har til alle tider hatt de samme verdiene.
3 # En person kan ha flere identiteter samtidig. # En person kan bare ha én identitet.
4 # Fortiden former oss, men avgjør ikke alt. # Fortiden bestemmer alt vi gjør og tenker.
5 # Også vår egen tid vil bli gransket som historie. # Vår egen tid er den første som ser verden helt nøytralt.`,
  B: `1 # identitet # hvem man oppfatter seg selv som # =
1 # tradisjon # skikk eller kunnskap som går i arv # =
2 # kollektivt minne # fortellinger om fortiden som en gruppe deler # =
2 # historiebevissthet # å se sammenhengen mellom fortid, nåtid og framtid # =
2 # lånord # ord som er hentet fra et annet språk # =
3 # stiavhengighet # at tidligere valg styrer hva som er lett å velge nå # =
3 # mentalitet # tenkemåter og holdninger som er vanlige i en tid # =
3 # kontinuitet # at noe fortsetter over lang tid # =
4 # teleologi # å forklare historien som om den hadde et bestemt mål
4 # handlingsrom # det en person kan gjøre innenfor rammene i sin tid # =`,
  R: `2 # Sett endelsene i gårdsnavn i rekkefølge, fra den eldste gruppen til den yngste. # -vin, som i Bryn og Løken|-set, mange fra vikingtiden|-rud og -rød, fra middelalderen # -vin-navnene er mange steder fra tiden før vikingene. Rydningsnavnene på -rud og -rød er flest fra middelalderen.
34 # Hvordan blir noe til en tradisjon? Sett leddene i rekkefølge. # Noen gjør noe for første gang|Andre synes det er nyttig eller fint og gjør det samme|Det blir gjentatt til faste tider|Barna lærer at slik gjør vi det|Ingen husker at det en gang var nytt # Derfor føles unge tradisjoner ofte eldgamle.`,
  A: `12 # Koble sporet til opphavet. # tirsdag = guden Ty|august = keiser Augustus|tallene 0 til 9 = India, gjennom arabiske verk|prest og kirke = kristningen|betale og regne = handelen med hanseatene # Hver rad er et lite kulturmøte.
34 # Koble eksempelet til begrepet. # vi kjører på samme side av veien fordi noen valgte det for lenge siden = stiavhengighet|en bygd forteller om den store flommen = kollektivt minne|en vikingfilm der alle tenker som i dag = anakronisme|skoleår med lang sommerferie = kontinuitet # Begrepene hjelper deg å se fortiden i nåtiden.`,
  Y: `3 # Når noe føles [naturlig|nytt|ulovlig], bør historikeren spørre [når|hvor dyrt|hvor pent] det oppsto. Mange tradisjoner er [yngre|eldre|dyrere] enn vi tror. # Å se at noe har en historie, er å se at det kan endres.
4 # Fortiden gir oss et [handlingsrom|fasitsvar|gjennomsnitt]. Det betyr at vi er [formet|bestemt|upåvirket], men at vi også kan [endre|glemme|kopiere] det vi har arvet. # Slik unngår du både full skjebnetro og tanken om at vi starter på null.`,
  S: [{ g: [1, 2, 3], sp: "Hvilken del av historien kommer sporet fra?", k: ["Norrøn tid", "Kristendommen", "Hansatiden", "Møtet med Amerika"], t: `0 # torsdag
0 # ordet ting
0 # navn som Tor og Sigrid
1 # fri på første juledag
1 # ordet prest
1 # navn som Maria og Peter
2 # ordet arbeid
2 # ordet snakke
2 # Bryggen i Bergen
3 # potet til middag
3 # ordet sjokolade
3 # tomat på pizzaen`, hint: "Tenk på hvem som brakte ordet, skikken eller varen hit." },
    { g: [3, 4, 5], sp: "Er dette arvet fra fortiden eller felles for alle mennesker til alle tider?", k: ["Har en historie", "Felles for alle"], t: `0 # at uken har sju dager
0 # at vi feirer bursdager med kake
0 # at barn går på skole i ti år
0 # at håndskrift går fra venstre mot høyre
0 # at vi spiser med gaffel
1 # at vi trenger mat og søvn
1 # at små barn trenger omsorg
1 # at vi blir eldre
1 # at mennesker bruker språk`, hint: "Finnes det steder eller tider der det var annerledes?" }],
  K: [[kilde("Farmor sa alltid at vi ikke skulle snakke om språket hennes. Først da jeg var voksen, skjønte jeg at sangene hun nynnet, var på samisk. Nå lærer jeg datteren min dem. Hun synes det er helt vanlig.", "erindring", "Mann fra en kystbygd i Troms, " + TENKT, "vår tid"), `2 # Hva hadde farmoren skjult? # At hun hadde samisk som språk # At hun ikke kunne synge|At hun kom fra et annet land|At hun var redd for havet # Mange familier sluttet å snakke samisk eller kvensk på grunn av fornorskingen.
4 # Hvordan viser teksten at fortiden former tre generasjoner ulikt? # Taushet, leting og ny selvfølge # Rikdom, fattigdom og flukt over havet|Krig, fred og ny krig|Skole, arbeid og pensjon # Den ene skjulte, den andre fant igjen, den tredje vokser opp med det som vanlig.
5 # Hva sier teksten om forholdet mellom fortiden og valgene våre? # Vi arver noe, men kan velge hva vi fører videre # Vi må gjenta det foreldrene gjorde|Fortiden forsvinner når ingen snakker om den|Bare barn kan endre en familie # Mannen kan ikke endre det som skjedde med farmoren, men han kan endre hva som skjer videre.`]],
  rask: `Torsdag kommer fra # Tor # Ty|Odin|Cæsar
Onsdag kommer fra # Odin # Tor|Frigg|Ty
Juli kommer fra # Cæsar # Augustus|Nero|Cicero
Ordet arbeid kom fra # lavtysk # latin|samisk|arabisk
Sjokolade kom fra # Amerika # Kina|India|Egypt
Navn på -rud # rydning # røyk|elv|slott
Går i arv # tradisjon # nyhet|trend|vedtak
Ser fortid og framtid # historiebevissthet # stiavhengighet|statistikk|mentalitet`
});

/* ============================== DRØFTE HISTORISK ============================== */
FIG.avsnitt = () => F.flyt(["Påstand: svar på problemstillingen", "Belegg: kilde, eksempel eller tall", "Forklaring: hvorfor støtter det påstanden?", "Motargument: hva taler imot?", "Delkonklusjon: hvor sterkt står påstanden nå?"], { farger: ["bla", "gronn", "turkis", "oransje", "lilla"] });
// Skriveoppgaver: grad # oppgave # minst antall ord # ting å se etter # eksempel # begynnelse
const FRI = rader(`1 # Hva var den viktigste følgen av svartedauden i Norge? Skriv to eller tre setninger, og begrunn svaret. # 20 # Du nevner én følge|Du begrunner hvorfor den var viktig|Du bruker minst ett fagord # Den viktigste følgen var at folketallet falt så kraftig. Mange gårder ble ødegårder, og jordeierne tjente mindre fordi leien falt. Det svekket både adelen, kirken og kongen. # Den viktigste følgen var
1 # Var Athen et demokrati? Svar kort, og gi én grunn for og én grunn mot. # 20 # Du har én grunn for|Du har én grunn mot|Du sier hva du selv konkluderer med # Athen var et demokrati fordi borgerne selv vedtok lovene. Samtidig sto kvinner, slaver og innflyttere utenfor. Jeg vil derfor kalle det et demokrati for et mindretall. # Athen var
12 # Skriv en god problemstilling om reformasjonen i Norge, og forklar kort hvorfor den er mulig å undersøke. # 20 # Den er et åpent spørsmål|Den er avgrenset i tid eller tema|Du nevner en kilde som kan brukes # Hvordan påvirket reformasjonen kongens makt i Norge mellom 1537 og 1600? Spørsmålet er avgrenset, og jeg kan bruke lister over jorden som kongen tok over fra kirken. # Hvordan
2 # Forklar hvorfor kongene i middelalderen støttet kirken. Bruk minst to grunner. # 30 # Du har to ulike grunner|Hver grunn er forklart|Du bruker et eksempel fra Norge # Kongene støttet kirken fordi den hadde folk som kunne lese og skrive, og det trengtes for å styre et stort rike. Kirken ga også makten et hellig preg. I Norge styrte senere konger som arvinger etter Olav den hellige. # Kongene støttet kirken fordi
2 # Sammenlign hvordan folk kunne delta i politikken i Athen og i Norge i dag. Ta med én likhet og én forskjell. # 30 # Likheten gjelder samme punkt i begge samfunn|Forskjellen er tydelig|Du forklarer hvorfor de er ulike # Både i Athen og i Norge kan borgere tale og stemme, men i begge samfunn er noen holdt utenfor. En viktig forskjell er at athenerne avgjorde sakene selv, mens vi velger representanter. Det henger blant annet sammen med at vi er så mange flere. # Både i Athen og i Norge
3 # Forklar en årsakskjede fra svartedauden til et svakere norsk styre på 1400-tallet. # 45 # Leddene kommer i riktig rekkefølge|Du forklarer overgangen mellom leddene|Du nevner minst én annen årsak enn pesten # Pesten gjorde at folketallet falt, og mange gårder ble stående tomme. Da måtte jordeierne senke leien. Adelen fikk mindre inntekter og ble færre, og det ble vanskelig å finne nordmenn til å styre landet. Pesten er likevel ikke eneste årsak, for unionene kom også av at kongeslektene arvet hverandre. # Pesten gjorde at
3 # Hvordan ble makten til kongen begrunnet i middelalderen og under eneveldet? Pek på noe som endret seg, og noe som var likt. # 45 # Du nevner religion som begrunnelse|Du viser en tydelig endring|Du bruker minst to fagord # I begge periodene ble makten begrunnet med Gud. I middelalderen ble kongen salvet, men han måtte også ha støtte fra stormenn og kirke. Under eneveldet sa Kongeloven at kongen bare sto til ansvar for Gud, og riksrådet var borte. Legitimiteten var altså lik, men grensene for makten var langt færre. # I begge periodene
3 # Velg et minnesmerke du kjenner, og skriv hva det forteller om tiden det ble laget i. # 40 # Du sier når det ble laget, eller hvordan du kan finne det ut|Du skiller mellom hendelsen og minnet|Du nevner noe som er utelatt # Monumentet på Haraldshaugen handler om Harald Hårfagre, men det ble satt opp i 1872. Da var Norge i union med Sverige, og mange ønsket å vise at landet hadde en gammel egen historie. Monumentet sier ingenting om dem som tapte mot kongen, eller om at gravstedet er usikkert. # Minnesmerket
4 # Drøft: Var rikssamlingen av Norge fullført i 1030? Skriv et avsnitt med argumenter for og mot, og avslutt med en konklusjon. # 60 # Du sier hva du mener med «fullført»|Du har minst ett argument på hver side|Konklusjonen følger av argumentene # Svaret avhenger av hva vi mener med fullført. For påstanden taler at flere konger da hadde hatt makt over store deler av landet, og at Olav ble en felles helgen etter sin død. Mot taler at landet verken hadde fast tronfølge eller en felles lov, og at borgerkrigene på 1100-tallet viste hvor skjør samlingen var. Jeg mener derfor at rikssamlingen var godt i gang, men at den først var fullført med landsloven i 1274. # Svaret avhenger av
4 # Drøft: Var religion eller makt viktigst for reformasjonen i Danmark–Norge? # 60 # Du har argumenter på begge sider|Du bruker minst ett konkret eksempel|Du viser hvordan årsakene kan henge sammen # Mye taler for at makt var viktigst. Kongen trengte penger etter en borgerkrig, og han overtok jorden til kirken i 1537. I Norge kom reformen uten et bredt krav fra folket. Samtidig var Christian 3. overbevist lutheraner, og Luthers lære hadde støtte i flere danske byer. Jeg mener at troen gjorde reformasjonen mulig, mens de politiske interessene forklarer hvorfor den ble gjennomført så raskt og ovenfra. # Mye taler for at
4 # Vurder en kilde: Hvordan kan Snorres kongesagaer brukes til å undersøke vikingtiden, og hvor må vi være forsiktige? # 60 # Du nevner avstanden i tid|Du skiller mellom beretning og levning|Du foreslår en annen kilde å sammenligne med # Snorre skrev rundt 1230, flere hundre år etter mange av hendelsene. Som beretning om vikingtiden er sagaene derfor usikre, særlig når de gjengir samtaler og tanker. De bygger likevel delvis på eldre skaldedikt, som kan være nærmere i tid. Som levning er sagaene svært gode, for de viser hvordan en mektig islending på 1200-tallet så på kongemakt. Jeg ville sammenlignet med runesteiner, mynter og utgravninger. # Snorre skrev
5 # Drøft påstanden: «Uten svartedauden ville Norge vært et sterkt og selvstendig rike på 1400-tallet.» # 90 # Du viser hva som taler for påstanden|Du viser hva som taler mot|Du sier noe om hvor sikkert vi kan svare på «hva hvis»|Du har en tydelig konklusjon # Påstanden har noe for seg. Pesten reduserte folketallet kraftig, og inntektene til konge, kirke og adel falt. Uten en sterk adel ble det lettere for danske stormenn å overta styret. Mot påstanden taler at unionen med Sverige i 1319 kom før pesten, og at arv mellom kongeslektene avgjorde også unionen i 1380. I tillegg var Norge et land med få folk og lite jord allerede før 1349. Vi kan aldri vite sikkert hva som ville skjedd, for vi kan ikke prøve historien på nytt. Min konklusjon er at pesten svekket Norge mer enn nabolandene, men at den ikke alene avgjorde hvem som skulle styre. # Påstanden har noe for seg
5 # Drøft: Er «oppdagelsene» et godt navn på tiden rundt 1500? # 80 # Du forklarer hvem sin synsvinkel ordet har|Du har minst ett argument for å beholde det|Du foreslår og begrunner et alternativ # Ordet oppdagelser er innarbeidet, og det beskriver hvordan europeere selv opplevde møtet med verdensdeler de ikke kjente. Det kan derfor være nyttig når vi skriver om hva de trodde og ønsket. Problemet er at ordet gjør millioner av mennesker i Amerika usynlige. De hadde byer, handel og historie fra før, og for dem var 1492 begynnelsen på en katastrofe. Et navn som europeisk ekspansjon sier mer om hva som skjedde, både handel, erobring og kolonisering. Jeg vil derfor bruke det ordet, men forklare hvorfor det gamle navnet finnes. # Ordet
5 # Drøft hvorfor historikere er uenige om når middelalderen sluttet. Bruk minst to ulike kriterier. # 80 # Du nevner minst to kriterier|Du knytter et årstall til hvert av dem|Du forklarer hvorfor uenigheten er faglig nyttig # Svaret avhenger av hva vi synes er viktigst. Bruker vi politikk som kriterium, er 1453 et mulig skille, for da falt Konstantinopel. Legger vi vekt på kontakten mellom verdensdelene, passer 1492 bedre. I Norge velger mange 1537, fordi reformasjonen endret både kirken og styret av landet. For en bonde som drev jorden som før, betydde trolig ingen av årene et tydelig skille. Uenigheten er nyttig fordi den tvinger oss til å si hva vi mener driver historien framover. En periode er et redskap, ikke et funn. # Svaret avhenger av`);
const skriv = (r, n) => { const x = r.av(FRI.filter(y => y[0].includes(n))); return { type: "fri", sp: x[1], min: +x[2], sjekk: del(x[3]), eksempel: x[4], start: x[5] }; };
his({
  id: "sf12-drofte", navn: "Skrive og drøfte historie", ikon: "✍️", om: "Fra problemstilling til konklusjon: slik bygger du et godt historisk argument.", tips: "Skill mellom påstand, belegg og forklaring. Et godt argument har alle tre.", lang: true, uprovd: true,
  forklar: () => [
    { t: "**Å redegjøre** er å fortelle hva som skjedde. **Å drøfte** er å veie argumenter mot hverandre og komme fram til et begrunnet svar. En god drøfting begynner med en **problemstilling** som ikke kan besvares med ja, nei eller et årstall.", f: spalter([["Redegjør", "bla", ["Hva skjedde i 1660?"]], ["Forklar", "gronn", ["Hvorfor kom eneveldet?"]], ["Drøft", "lilla", ["I hvilken grad skyldtes eneveldet krig?"]]]) },
    { t: "**Bygg avsnittet** rundt én tanke. Først påstanden, så belegget, og så forklaringen på hvorfor belegget støtter påstanden. Mange glemmer det siste. Ta med det som taler imot, og si hvor sterkt påstanden står etterpå.", f: FIG.avsnitt() },
    { t: "**Bruk kriterier.** «Var Athen et demokrati?» kan ikke avgjøres før du sier hva et demokrati er. Velg to eller tre målestokker, for eksempel hvor mange som kan delta, og hvor mye de får bestemme. Da blir uenighet mulig å diskutere.", f: F.tabell([["Kriterium", "Taler for", "Taler mot"], ["Hvem deltar?", "også fattige borgere", "ikke kvinner og slaver"], ["Hva avgjør de?", "nesten alt", "få grenser for flertallet"]]) },
    { t: "**Årsaker veier ulikt.** Skill mellom **bakenforliggende** årsaker, som virker lenge, og **utløsende** årsaker, som setter noe i gang. Spør: Ville det skjedd uten denne årsaken? Vær forsiktig med «hva hvis». Det kan klargjøre tanken, men aldri bevises.", f: F.flyt(["Bakenforliggende: mange kriger og høy gjeld", "Utløsende: stendermøtet i 1660", "Følge: enevelde"], { farger: ["graa", "oransje", "lilla"] }) },
    { t: "**Vær presis om hvor sikker du er.** Bruk ord som «trolig», «mye tyder på» og «kildene er tause om». Vis hvor opplysningene er fra. **Vanlige feil:** å bruke ord som «alle» og «alltid», å dømme fortiden uten å si at du gjør det, og å skrive en konklusjon som ikke følger av argumentene.", f: F.brikker(["sikkert", "mye tyder på", "kanskje", "vet ikke"], { s: 17, anim: false }) }
  ],
  Q: `1 # Hva vil det si å drøfte? # Å veie argumenter for og mot # Å fortelle hva som skjedde, i riktig rekkefølge|Å skrive så langt som mulig om et tema|Å gjengi en kilde ord for ord # Målet er et begrunnet svar, ikke bare en oppramsing.
1 # Hva er belegg? # Det som støtter en påstand # Den siste setningen i teksten|En mening uten begrunnelse|Overskriften på et avsnitt # Kilder, eksempler og tall kan være belegg.
1 # Hvilket spørsmål egner seg best til å drøfte? # I hvilken grad endret svartedauden Norge? # Når kom svartedauden til Norge, og med hvilket skip?|Hva heter bakterien som ga svartedauden?|Kom svartedauden til Bergen? # De andre har korte, faste svar.
1 # Hva hører hjemme i en konklusjon? # Et svar på problemstillingen # Et helt nytt argument med nye kilder|En liste over alle årstallene i teksten|En unnskyldning for at teksten er kort # Svaret skal følge av argumentene du alt har lagt fram.
2 # Hva er forskjellen på en utløsende og en bakenforliggende årsak? # Den utløsende setter noe i gang, den andre har virket lenge # Den utløsende er alltid viktigst, den andre er tilfeldig|Den utløsende er dokumentert, den andre er gjetning|Det er to ord for nøyaktig det samme # Avlatshandelen i 1517 var utløsende. Misnøye med kirken var bakenforliggende.
2 # Hva mangler i dette avsnittet? «Kongen ble sterkere i 1537. Han fikk jorden til kirken.» # En forklaring på hvorfor jorden ga ham makt # En påstand om kongen og makten hans|Et årstall som viser når det skjedde|Et eksempel på noe kongen fikk # Jorden ga inntekter, og inntekter gjorde det mulig å betale soldater og embetsmenn. Det må du skrive.
2 # Hvilket ord viser at forfatteren er passe forsiktig? # «Trolig» # «Selvsagt»|«Åpenbart»|«Alltid» # De andre ordene påstår mer enn de fleste kilder kan støtte.
2 # Hva er et kriterium? # En målestokk du vurderer noe etter # En kilde som er skrevet for hånd|En kritikk av en annen historiker|En hendelse som forandret alt # Når leseren kjenner målestokken, kan hun prøve vurderingen din.
3 # «Romerriket falt i 476. Kort tid før var skattene høye. Altså falt det på grunn av skattene.» Hva er feilen? # At noe kom før, betyr ikke at det er årsaken # At skatter aldri har betydning i historien|At årstallet er oppgitt uten en kilde|At setningene er for korte til å være et argument # Tidsrekkefølge er nødvendig, men ikke nok. Du må vise hvordan skattene førte til fallet.
3 # Hvilken setning drøfter, i stedet for bare å redegjøre? # «Krigene var viktige, men uten striden mellom stendene ville de neppe ført til enevelde.» # «I 1660 møttes adel, borgere og geistlige i København, og kongen fikk arverett til tronen.»|«Kongeloven ble skrevet i 1665 og trykt i 1709, og den hadde førti artikler.»|«Frederik 3. var konge fra 1648 til 1670 og ble etterfulgt av sønnen Christian 5.» # Den veier to årsaker mot hverandre. De andre gir riktige opplysninger uten å vurdere dem.
3 # Du finner to historikere som er uenige om hvor mange som døde i 1349. Hva gjør du i teksten? # Viser begge syn og sier hva forskjellen skyldes # Velger det høyeste tallet, siden det gjør mest inntrykk|Skriver gjennomsnittet uten å nevne at de er uenige|Lar være å skrive noe om dødstall # Uenighet er en del av faget. Leseren skal få vite hva den bygger på.
3 # Hvorfor er «alle bønder var fattige» en svak påstand? # Ett unntak er nok til å velte den # Den handler om vanlige folk|Den er for kort til å stå alene|Den mangler et fremmedord # Skriv heller «mange» eller «de fleste», og vis hva du bygger på.
4 # Hvilket belegg er sterkest for at reformasjonen økte kongens inntekter i Norge? # Lister over jord før og etter 1537 # Et portrett av Christian 3. i fine klær|Et brev der kongen sier at han er from|En tysk bok om Luthers barndom # Listene kan måle endringen direkte. De må likevel leses kritisk, for også slike lister har feil og hull.
4 # En elev konkluderer: «Eneveldet var dårlig.» Hva bør læreren be om? # Et kriterium: dårlig for hvem, og målt med hva? # En sterkere formulering, som «forferdelig»|At eleven fjerner konklusjonen helt|At eleven skriver at eneveldet var bra # Svaret kan bli ulikt for bønder, borgere og adel, og ulikt målt med rettigheter eller stabilitet.
4 # Hvorfor tar gode historikere med motargumenter? # Det prøver påstanden og gjør svaret mer troverdig # Det gjør at teksten blir lang nok til å bli godkjent|Det viser at historikeren egentlig ikke har noen mening|Det gjør at leseren glemmer den første påstanden # En påstand som tåler innvendinger, står sterkere enn en som later som de ikke finnes.
4 # Hva kjennetegner en god bruk av tall i en drøfting? # Tallet er forklart, kildefestet og satt i sammenheng # Tallet er så nøyaktig som mulig, også når det er gjettet|Tallet står alene, slik at leseren kan tolke det selv|Tallet er valgt fordi det passer med konklusjonen # «Kanskje halvparten, ifølge anslag» er bedre enn «49,7 prosent» når ingen telte.
5 # Hvilken konklusjon passer best til en drøfting med gode argumenter på begge sider? # «Alt i alt veier de økonomiske årsakene tyngst, men de virket sammen med troen.» # «Det finnes ingen svar i historiefaget, og derfor er alle meninger like gode.»|«Jeg har nå bevist at det bare fantes én årsak, og at alle andre historikere tar feil.»|«Som nevnt innledningsvis skjedde dette på 1500-tallet, og mange var med på det.» # Den tar stilling og viser samtidig at det finnes nyanser.
5 # Hva er en rimelig bruk av «hva hvis» i historie? # Å prøve hvor viktig én årsak var # Å bevise hva som ville ha skjedd|Å lage en morsommere slutt på hendelsen|Å vise at fortiden kunne vært unngått # Spørsmålet «ville det skjedd uten?» hjelper deg å veie årsaker. Svaret er alltid usikkert.
5 # To elever leser den samme kilden og kommer til ulike svar. Hva er mest sannsynlig? # De har stilt ulike spørsmål til kilden # Den ene må ha lest feil språk|Kilden er forfalsket og må kastes|Historie er bare synsing uten metode # Tolkninger kan være ulike og likevel gode. Men de må kunne begrunnes i kilden.
45 # Hva må være med i en god drøfting? # en tydelig problemstilling|belegg fra kilder|argumenter som taler imot|en konklusjon som følger av argumentene # flest mulig årstall|en dom over menneskene i fortiden # Årstall kan være nyttige, men de er ikke et mål i seg selv.
23 # Hvilke setninger er påstander som kan drøftes? # Boktrykket var viktigere for reformasjonen enn Luther selv.|Hansaen gjorde mer godt enn vondt for Nord-Norge. # Luther skrev 95 teser i 1517.|Bergen hadde et hansakontor. # De to første kan man være uenig i og begrunne. De to siste er opplysninger som kan sjekkes.`,
  P: `1 # En problemstilling bør være et åpent spørsmål. # En problemstilling bør kunne besvares med ja eller nei.
2 # Et argument trenger både belegg og forklaring. # Et argument er sterkt nok når påstanden er tydelig.
2 # Vi kan bruke både primær- og sekundærkilder i samme tekst. # Vi må velge enten primærkilder eller sekundærkilder.
3 # En drøfting kan ende med en konklusjon og likevel vise tvil. # En drøfting skal ende uten at du tar stilling.
3 # To hendelser kan følge etter hverandre uten at den ene er årsaken. # Det som kommer først, er alltid årsaken til det neste.
4 # Vår tids verdier kan brukes i en vurdering hvis vi sier fra om det. # Vi skal dømme fortiden etter våre verdier uten å nevne det.
5 # Uenighet mellom historikere kan skyldes ulike kriterier. # Når historikere er uenige, lyver minst én av dem.`,
  B: `1 # problemstilling # spørsmålet teksten skal svare på # =
1 # argument # påstand med begrunnelse # =
2 # belegg # det som støtter en påstand, for eksempel en kilde # =
2 # kriterium # målestokk for en vurdering # kriterier
2 # nyansere # å vise at noe er mer sammensatt enn det ser ut til # =
2 # å redegjøre # å gjøre rede for hva som skjedde, uten å veie argumenter
3 # utløsende årsak # det som setter en hendelse i gang # =
3 # bakenforliggende årsak # forhold som har virket over lang tid før hendelsen # =
3 # kontrafaktisk # som handler om hva som kunne ha skjedd, men ikke skjedde
4 # perspektiv # synsvinkelen noe blir sett fra # synsvinkel`,
  R: `12 # Slik arbeider du med en historieoppgave. Sett stegene i rekkefølge. # Lag en problemstilling|Finn kilder som kan gi svar|Vurder hvor gode kildene er|Skriv drøftingen med belegg|Trekk en konklusjon # Noen ganger må du tilbake og endre problemstillingen når du ser hva kildene kan svare på.
345 # Sett setningene i rekkefølge, slik at de blir et godt avsnitt. # Eneveldet ble til særlig fordi staten manglet penger.|Etter krigene mot Sverige var gjelden stor, og adelen slapp skatt.|Derfor fikk kongen støtte fra borgere og geistlige som ville endre ordningen.|Likevel var ikke penger nok alene, for kongen hadde også hæren på sin side.|Økonomien ga altså muligheten, mens militærmakten sikret resultatet. # Påstand, belegg, forklaring, motargument og delkonklusjon.
345 # Sett setningene i rekkefølge, slik at de blir et godt avsnitt. # Reformasjonen i Norge kom i hovedsak ovenfra.|Den ble innført av kongen, og den siste erkebiskopen måtte flykte i 1537.|Det viser at avgjørelsen ikke bygde på et krav fra folk i bygdene.|Noen i Bergen kan riktignok ha vært interessert i den nye læren tidligere.|Men uten kongens vilje er det lite trolig at Norge hadde skiftet tro da. # Ordene «det viser», «riktignok» og «men» viser hvor i avsnittet setningene hører hjemme.`,
  A: `23 # Koble setningen til oppgaven den har i avsnittet. # «Svartedauden endret maktforholdene i Norge.» = påstand|«Landskylden falt til omtrent en firedel.» = belegg|«Når leien faller, mister jordeierne inntekter.» = forklaring|«Likevel hadde noen problemer begynt før 1349.» = motargument # Når du vet hvilken oppgave en setning har, ser du også hva som mangler.
45 # Koble svakheten til rådet. # «Alle vet at vikingene var modige.» = vis til en kilde|«Kongen var ond.» = si hvilket kriterium du bruker|«Pesten kom, og så kom unionen.» = vis sammenhengen mellom leddene|«Det skjedde mye i 1537.» = vær mer presis # Slike råd kan du også gi deg selv når du leser gjennom.`,
  Y: `2 # En drøfting begynner med en [problemstilling|konklusjon|kildeliste] og slutter med en [konklusjon|påstand uten svar|overskrift]. Underveis må påstandene få [belegg|farger|utropstegn]. # Rekkefølgen hjelper leseren å følge tanken.
4 # «Athen var et demokrati» er en vurdering som krever et [kriterium|årstall|kart]. Med deltakelse som målestokk taler det [mot|for|ikke om] påstanden at kvinner og slaver var [utestengt|velkomne|valgt]. # Samme spørsmål kan få et annet svar med en annen målestokk.`,
  S: [{ g: [1, 2, 3, 4], sp: "Er setningen en opplysning som kan sjekkes, eller en vurdering som må begrunnes?", k: ["Opplysning", "Vurdering"], t: `0 # Kongeloven er fra 1665.
0 # Bibelen kom på dansk i 1550.
0 # Bergen hadde et hansakontor.
0 # Hammurabi var konge i Babylon.
0 # Slaveskipet Fredensborg forliste i 1768.
1 # Kongeloven var et tilbakeskritt.
1 # Reformasjonen var viktigere enn renessansen.
1 # Augustus var en klok leder.
1 # Hansaen utnyttet fiskerne.
1 # Landsloven var forut for sin tid.`, hint: "Kan to flinke historikere være uenige om setningen, selv om de kjenner de samme kildene?" },
    { g: [3, 4, 5], sp: "Hva slags årsak er dette til at eneveldet ble innført i 1660?", k: ["Bakenforliggende", "Utløsende"], t: `0 # Konge og adel har strides om makten i generasjoner.
0 # Hæren er blitt dyrere å holde.
0 # Borgerne er blitt rikere og vil ha innflytelse.
0 # Ideen om kongemakt av Guds nåde står sterkt.
1 # Stendene samles i København høsten 1660.
1 # Kongen lar byportene stenge under møtet.
1 # Borgere og geistlige foreslår at kronen skal gå i arv.
1 # Adelen nekter å betale den nye skatten.`, hint: "Har det virket over lang tid, eller skjer det rett før?" }],
  M: `3 # Hvilke setninger er belegg, altså noe som støtter påstanden om at folketallet falt etter 1349? # Mange tenker på pesten som skremmende.|*Over halvparten av gårdene i noen bygder lå øde rundt 1500.|*Landskylden var mye lavere enn før pesten.|Middelalderen var en spennende tid.|Jeg synes dette temaet er viktig. # Ødegårder og lav leie viser at det var få folk som trengte jord. De andre setningene er følelser og meninger.
45 # Hvilke setninger bør eleven endre fordi de sier mer enn kildene kan vise? # *Alle i Norge ble kristne fordi Olav Haraldsson tvang dem.|Kristne graver finnes på Vestlandet før hans tid.|*Vikingene var lykkeligere før kristendommen kom.|Kirken fikk etter hvert store eiendommer.|Snorre skrev om dette to hundre år senere. # «Alle» er for sterkt, og lykke kan vi ikke måle. De andre setningene er presise og kan sjekkes.`,
  X: [[[1, 2], 1.6, (r, n) => skriv(r, n)], [[3, 4, 5], 3, (r, n) => skriv(r, n)]]
});
}
