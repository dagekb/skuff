/* Kjemi 1 (VG2), del 2: stoffmengde, reaksjoner, laben, løsninger og felling. */
{
/* ---------- Hjelpere (de samme står i alle kjemi-12-filene) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Formler står mellom krøllalfaer: @H2SO4@, @SO4^2-@ og @2 H2 + O2 -> 2 H2O@ går gjennom kjem().
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring
   A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring
   M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }
   X  [[grader, vekt, (r, n) => oppgave], …]     vekt sier hvor ofte den trekkes (Q har 5) */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, HINT = { flervalg: "Vurder hver påstand for seg. Hvilken regel eller forklaring gjelder her?", rekke: "Finn det som må komme først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først, så blir det færre igjen.", sorter: "Hva kjennetegner hver gruppe? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tekst: "Ordet er et av fagbegrepene fra forklaringen.", tall: "Skriv opp det du kjenner, med enheter, og velg formelen som gir det du skal finne." };
// Kjemiske formler mellom krøllalfaer, i alle tekstene i en oppgave (ikke i ferdige figurer)
const kj = s => s.replace(/@([^@]+)@/g, (_, x) => kjem(x.replace("*", "·"))), kjAlt = x => typeof x === "string" ? (x[0] === "<" ? x : kj(x)) : Array.isArray(x) ? x.map(kjAlt) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([a, b]) => [kj(a), kjAlt(b)])) : x;
// Tall med n gjeldende siffer: gs(0.0856, 2) = «0,086», store og små tall på standardform. gt() er det samme inne i en formel
const siffer = (x, n) => { x = +x * (1 + 1e-12); const a = +x.toPrecision(n), e = a ? Math.floor(Math.log10(Math.abs(a)) + 1e-12) : 0; return [a, e]; }, hevet = n => [...String(n)].map(c => ({ "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³" })[c] || String.fromCharCode(0x2070 + +c)).join("");
const gs = (x, n = 3) => { const [a, e] = siffer(x, n); return e > 4 || e < -3 ? tall(a / 10 ** e, n - 1) + " · 10" + hevet(e) : tall(a, Math.max(0, n - 1 - e)); };
const gt = (x, n = 3) => { const [a, e] = siffer(x, n); return e > 4 || e < -3 ? tall(a / 10 ** e, n - 1) + " \\cdot 10^{" + e + "}" : tall(a, Math.max(0, n - 1 - e)); };
const enh = e => e ? `\\text{ ${e}}` : "", br = (a, b) => `\\frac{${a}}{${b}}`, tkst = s => `\\text{${kj(s)}}`;
// Regneoppgave: spørsmål, svar, enhet og utregningen linje for linje. Litt avrunding underveis godtas (1,2 %)
const regneoppg = (sp, svar, enhet, linjer, { n = 3, hint, hvis, fig, tol, t = `Skriv opp formelen, sett inn, og rund av til slutt: **${gs(svar, n)} ${enhet}**.`, uten = false, ...mer } = {}) => { const v = siffer(svar, n)[0]; return { type: "tall", sp: uten ? sp : `${sp}\n\nSvar med ${tallord(n)} gjeldende siffer.`, svar: v, enhet, tol: tol === undefined ? Math.max(Math.abs(v) * .012, 1e-9) : tol, hint, hvis, fig, losning: [{ t, f: F.steg(linjer.map(l => Array.isArray(l) ? l.map(kj) : kj(l))) }], ...mer }; };
// Atommassene (u) med to desimaler, de samme som i periodesystemet på siden, og molmassen til en formel
const AM = { H: 1.01, He: 4, Li: 6.94, C: 12.01, N: 14.01, O: 16, F: 19, Na: 22.99, Mg: 24.31, Al: 26.98, Ti: 47.87, Si: 28.09, P: 30.97, S: 32.06, Cl: 35.45, K: 39.1, Ca: 40.08, Cr: 52, Mn: 54.94, Fe: 55.85, Ni: 58.69, Cu: 63.55, Zn: 65.38, Br: 79.9, Ag: 107.87, I: 126.9, Ba: 137.33, Pb: 207.2 };
const atomene = f => { const [a, v] = f.split("*"), ut = atomer(a); if (v) { const n = parseInt(v); ut.H = (ut.H || 0) + 2 * n; ut.O = (ut.O || 0) + n; } return ut; };
const molmasse = f => Math.round(Object.entries(atomene(f)).reduce((s, [a, k]) => a === "+" ? s : s + AM[a] * k, 0) * 100) / 100, mm = f => tall(molmasse(f), 2);
const Mt = f => molmasse(f), siste = l => l[l.length - 1];
const side = (...l) => `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:flex-end">${l.map(x => `<div style="flex:1 1 ${l.length > 2 ? 92 : 130}px;max-width:${l.length > 2 ? 150 : 260}px">${x}</div>`).join("")}</div>`;
const under = (...l) => `<div style="display:grid;gap:8px;width:100%">${l.map(x => `<div>${x}</div>`).join("")}</div>`;
// Punkter [[x, y], …] til F.graf: gjennom() er rette linjer mellom dem, pkter() er punktene
const gjennom = p => x => { for (let i = 1; i < p.length; i++) if (x >= p[i - 1][0] && x <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return NaN; }, pkter = (p, farge = "rod") => p.map(([x, y]) => ({ x, y, farge, d: 0 }));
// Oppgaver om delene på en tegning: trykk på delen, finn delen som passer til forklaringen, eller navngi delen med spørsmålstegn
const paaBilde = (b, nokler, o = {}) => (r, n) => {
  const B = BILDER[b].deler, l = nokler || Object.keys(B), k = r.av(l), navn = delRen(B[k][0]), q = r.tall(), los = `**${stor(navn)}**: ${B[k][3]}`;
  if (q < .34 && !o.bareSpor) return { type: "trykk", bilde: b, blant: l, svar: k, sp: `Trykk på **${navn}**.`, hint: "Tenk på hva delen gjør, og hvor den da må være.", losning: los };
  if (q < .67 && !o.bareSpor) return { type: "trykk", bilde: b, blant: l, svar: k, sp: `Trykk på delen som passer til forklaringen:\n\n«${B[k][3]}»`, hint: "Hva er nøkkelordet i forklaringen?", losning: los };
  return { type: "valg", sp: o.sp || "Hva heter delen med spørsmålstegn?", fig: F.bilde(b, { spor: k }), svar: navn, feil: r.trekk([...new Set(l.filter(x => x !== k).map(x => delRen(B[x][0])))].filter(x => x !== navn), 3), hint: "Hva gjør denne delen? Følg det som skjer på tegningen.", losning: los };
}, delRen = t => t.replace(/-\n/g, "").replace(/\n/g, " ");
const kjemi = o => {
  const les = s => rader(s), Q = les(o.Q), P = les(o.P), B = les(o.B), R = les(o.R), AA = les(o.A), Y = les(o.Y), M = les(o.M), RA = typeof o.rask === "function" ? [] : les(o.rask);
  const S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2));
  const L = {
    q: (r, n) => { const [, sp, svar, feil, los, hint, fig] = r.av(paa(Q, n)), hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || (fl ? undefined : o.tips), losning: los, fig: fig ? FIG[fig]() : undefined }; },
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); return k === 1 ? { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), hint: "Sjekk hver påstand mot det du vet. Hva er byttet om eller overdrevet?", losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) } : { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall(), hint = "Stryk det som ikke kan passe. Hva er kjernen i forklaringen?";
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv begrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), hint, losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), hint, hvis: Object.fromEntries(andre.map(y => [y[2], `Det er forklaringen på «${y[1]}».`])), losning: los };
    },
    r: (r, n) => { const x = r.av(paa(R, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(AA, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som gjør teksten faglig riktig.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${t[0]}. ${pkt(stor(t[2]))}` })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    }
  };
  const lager = n => [[5, "q", paa(Q, n)], [1.4, "p", nar(P, n)], [n < 3 ? 1.8 : 1.1, "b", B], [1, "r", paa(R, n)], [1, "a", paa(AA, n)], [1, "y", paa(Y, n)], [1, "m", paa(M, n)], [1.4, "s", S.filter(s => s.g.includes(n))]].filter(x => x[2].length).map(x => [x[0] * ((o.vekt || {})[x[1]] ?? 1), L[x[1]]]).concat((o.X || []).filter(x => String(x[0]).includes(n)).map(x => [x[1], x[2]]));
  const f = {}; for (const k of ["id", "navn", "ikon", "om", "lang", "uprovd", "faa"]) if (o[k] !== undefined) f[k] = o[k];
  ferdighet({ fag: "kjemi", trinn: 12, kap: "Kjemi", ...f, forklar: () => kjAlt(o.forklar()), oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = kjAlt(l[i][1](r, n)); return { ...d, hint: d.hint || HINT[d.type] || "Stryk først de svarene du er sikker på er feil." }; }, ...(typeof o.rask === "function" ? { rask: (r, n) => kjAlt(o.rask(r, n)) } : RA.length ? { rask: r => { const x = r.av(RA); return kjAlt({ q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }); } } : {}) });
};
// Reaksjonslikning fra tekst: rx("2 H2 + O2 -> 2 H2O") gir venstre, hoyre og koeffisientene
const ledd1 = s => { const m = s.trim().match(/^(\d+) (.+)$/); return m ? [+m[1], m[2]] : [1, s.trim()]; }, rx = s => { const [v, h] = s.split(/<=>|->/).map(d => d.split(" + ").map(ledd1)); return { s, venstre: v.map(x => x[1]), hoyre: h.map(x => x[1]), k: [...v, ...h].map(x => x[0]) }; };
const kjemf = s => `\\text{${kjem(s)}}`;
// Reaksjonslikninger under hverandre med en liten forklaring til hver
const likninger = l => `<div style="display:grid;gap:9px;width:100%">${l.map(([a, b]) => `<div style="text-align:center;line-height:1.35"><b>${kjem(a)}</b>${b ? `<br><small>${kj(b)}</small>` : ""}</div>`).join("")}</div>`;
const NA = 6.022e23; FIG.vekt = () => F.bilde("vekt"); FIG.ps = () => F.periodesystem({ utsnitt: "start", vis: "alt", farg: "ingen" });
// Stoffer til mengderegning: formel, navn, tilstand ved romtemperatur
const STF = [["H2O", "vann"], ["NaCl", "natriumklorid"], ["CO2", "karbondioksid"], ["CaCO3", "kalsiumkarbonat"], ["NaOH", "natriumhydroksid"], ["C6H12O6", "glukose"], ["Fe2O3", "jern(III)oksid"], ["CuSO4", "kobber(II)sulfat"], ["NH3", "ammoniakk"], ["C2H5OH", "etanol"], ["Mg", "magnesium"], ["Al", "aluminium"], ["NaHCO3", "natriumhydrogenkarbonat"], ["CaCl2", "kalsiumklorid"], ["KNO3", "kaliumnitrat"], ["MgO", "magnesiumoksid"], ["CH4", "metan"], ["C12H22O11", "sukrose"], ["Fe", "jern"], ["Cu", "kobber"], ["K2CO3", "kaliumkarbonat"], ["Ca(OH)2", "kalsiumhydroksid"], ["Al2O3", "aluminiumoksid"], ["C3H8", "propan"]];
const GASS = [["CO2", "karbondioksid"], ["O2", "oksygen"], ["H2", "hydrogen"], ["N2", "nitrogen"], ["CH4", "metan"], ["NH3", "ammoniakk"], ["C3H8", "propan"], ["He", "helium"]];
const EMP = [["CH2O", 2, "C2H4O2"], ["CH2O", 6, "C6H12O6"], ["CH2", 4, "C4H8"], ["CH3", 2, "C2H6"], ["C3H4O3", 2, "C6H8O6"], ["NO2", 2, "N2O4"], ["HO", 2, "H2O2"], ["CH", 6, "C6H6"], ["C2H5", 2, "C4H10"], ["C2H4O", 2, "C4H8O2"]];
const f1 = f => Object.values(atomene(f)).reduce((a, b) => a + b, 0), eln2 = s => ({ C: "karbon", O: "oksygen", N: "nitrogen", Na: "natrium", Mg: "magnesium", Al: "aluminium", Si: "silisium", P: "fosfor", S: "svovel", Cl: "klor", K: "kalium", Ca: "kalsium" })[s];
const leddM = f => Object.entries(atomene(f)).map(([a, k]) => k > 1 ? `${k} \\cdot ${tall(AM[a], 2)}` : tall(AM[a], 2)).join("+"), atab = f => F.tabell([["Grunnstoff", ...Object.keys(atomene(f))], ["g/mol", ...Object.keys(atomene(f)).map(a => tall(AM[a], 2))]]);
kjemi({
  id: "kj1-mol", navn: "Stoffmengde og molmasse", ikon: "⚖️", om: "Mol er bindeleddet mellom gram og antall partikler.",
  tips: "Stoffmengden n er alltid midt i regnestykket: fra masse, volum eller antall går du via mol.",
  forklar: () => [
    { t: "Egg selges i dusin og papir i pakker på 500. Kjemikere teller i **mol**. Atomer er så små at vi trenger en enorm pakke: 1 mol er **6,022 · 10²³** partikler. Det er omtrent så mange vannmolekyler som det er i en spiseskje vann.", f: F.bilde("vekt") },
    { t: "Hvorfor akkurat det tallet? Fordi 1 mol av et stoff da veier like mange **gram** som atommassen er i u. Ett karbonatom veier 12,01 u, og 1 mol karbon veier 12,01 g. Tallene i periodesystemet er altså også **molmasser**. Finn natrium: 22,99 g/mol.", f: F.periodesystem({ utsnitt: "start", vis: "alt", farg: "ingen", merk: ["Na"] }) },
    { t: "**Molmassen M** til en forbindelse finner du ved å legge sammen atomene i formelen. For kalsiumkarbonat, @CaCO3@, er det ett kalsium, ett karbon og tre oksygen.", f: F.steg([[`M(\\text{CaCO}_3)=${leddM("CaCO3")}`, "ett Ca, ett C, tre O"], [`M(\\text{CaCO}_3)=${mm("CaCO3")} \\text{ g/mol}`, "legg sammen"]]) },
    { t: "Nå kommer den viktigste formelen i kjemien: **stoffmengde = masse delt på molmasse**. Kritt er kalsiumkarbonat. Hvor mange mol er det i 5,00 g?", f: F.steg([[`n=${br("m", "M")}`, "formelen"], [`n=${br("5,00 \\text{ g}", mm("CaCO3") + " \\text{ g/mol}")}`, "sett inn"], [`n=${gt(5 / molmasse("CaCO3"))} \\text{ mol}`, "tre gjeldende siffer"]]) },
    { t: "Skal du veie opp en bestemt stoffmengde, snur du formelen: **m = n · M**. Et triks er å se på enhetene: mol · g/mol = g. Går ikke enhetene opp, har du brukt formelen feil vei.", f: F.steg([["m=n \\cdot M", "snudd"], [`m=0,250 \\text{ mol} \\cdot ${mm("NaCl")} \\text{ g/mol}`, "0,250 mol natriumklorid"], [`m=${gt(.25 * molmasse("NaCl"))} \\text{ g}`, "vei opp dette"]]) },
    { t: "**Antall partikler:** gang med avogadrokonstanten, N = n · 6,022 · 10²³ mol⁻¹. **Gasser:** 1 mol av *alle* gasser tar omtrent like stor plass, for avstanden mellom molekylene er mye større enn molekylene. Ved 25 °C og vanlig lufttrykk er molvolumet ca. **24,5 L/mol**, og ved 0 °C **22,4 L/mol**.", f: F.bilde("partikler", { navn: true }) },
    { t: "**Masseprosent** forteller hvor mye av massen som kommer fra et grunnstoff. Gjødsel av ammoniumnitrat, @NH4NO3@, har to nitrogenatomer: 28,02 av 80,06 g er nitrogen, altså 35,0 %.", f: F.steg([[`\\% \\text{ N}=${br("2 \\cdot 14,01", mm("NH4NO3"))} \\cdot 100 \\%`, "massen av N delt på hele massen"], [`\\% \\text{ N}=${gt(2802 / molmasse("NH4NO3"))} \\%`, "tre gjeldende siffer"]]) },
    { t: "**Gjeldende siffer:** svaret kan ikke være mer nøyaktig enn målingene. Har du målt 5,00 g (tre siffer), skal svaret ha tre siffer: 0,0500 mol. Nuller foran teller ikke, men nuller bak gjør det. Regn med alle sifrene underveis, og rund av til slutt." },
    "**Husk:** n = m / M. Fra gram til mol deler du, fra mol til gram ganger du. Skriv alltid enhetene."
  ],
  Q: `
1 # Hva er 1 mol? # 6,022 · 10²³ partikler # 1 gram av stoffet ~ Massen av 1 mol er ulik for hvert stoff.|1 liter av stoffet|100 partikler # Mol er et antall, på samme måte som et dusin er 12. Tallet kalles avogadrokonstanten.
1 # Hvilken enhet har molmasse? # g/mol # mol/g|g|mol/L ~ Det er enheten for konsentrasjon. # Molmassen er massen av ett mol av stoffet, altså gram per mol.
1 # Hvor finner du molmassen til et grunnstoff? # i periodesystemet, som atommassen # i sikkerhetsdatabladet under førstehjelp|ved å telle elektronene i det ytterste skallet|ved å lese av nummeret på gruppen # Atommassen i u og molmassen i g/mol har samme tallverdi. Natrium er 22,99 u og 22,99 g/mol.
12 # Hva veier mest: 1 mol jern eller 1 mol aluminium? # 1 mol jern # 1 mol aluminium|De veier like mye, for det er like mange atomer ~ Antallet er likt, men hvert jernatom er tyngre.|Det kan vi ikke vite uten å måle volumet # Jern har molmassen 55,85 g/mol og aluminium 26,98 g/mol.
2 # Hvilken formel gir stoffmengden når du kjenner massen? # $n=\\frac{m}{M}$ # $n=m \\cdot M$ ~ Se på enhetene: g · g/mol blir ikke mol.|$n=\\frac{M}{m}$|$n=\\frac{m}{V}$ ~ Masse delt på volum er tetthet. # Gram delt på gram per mol gir mol.
23 # To ballonger har samme volum, trykk og temperatur. Den ene har helium og den andre karbondioksid. Hva stemmer? # Det er like mange molekyler (partikler) i dem # Ballongen med karbondioksid har flest partikler|Ballongen med helium har flest partikler, siden de er små ~ Størrelsen på partiklene betyr nesten ingenting, for det er mest tomrom i en gass.|Ballongene veier like mye # Samme volum av gasser ved samme trykk og temperatur har like mange partikler (Avogadros lov). Massen er derimot ulik.
3 # Hvorfor er molvolumet større ved 25 °C enn ved 0 °C? # Partiklene beveger seg raskere og trenger mer plass ved samme trykk # Partiklene blir større når de varmes opp ~ Partiklene har samme størrelse. Det er avstanden som øker.|Det blir flere partikler i ett mol når det er varmt|Gassen går over til å bli flytende ved 0 °C # Når temperaturen øker, støter partiklene hardere mot veggene, og gassen utvider seg til trykket er det samme.
3 # En elev regner ut at 10,0 g vann er 180 mol. Hva er den mest sannsynlige feilen? # Eleven ganget med molmassen i stedet for å dele # Eleven brukte feil molmasse for vann|Eleven glemte å gange med avogadrokonstanten|Eleven rundet av for tidlig i utregningen # 10,0 · 18,02 = 180. Riktig er 10,0 / 18,02 = 0,555 mol. 1 mol vann veier 18 g, så 10 g må være under 1 mol.
34 # Hvilken av disse prøvene har flest *atomer*? # 1 mol @C2H5OH@ # 1 mol @H2O@|1 mol Fe|1 mol @CO2@ # Alle har like mange formelenheter. Ett etanolmolekyl har ni atomer, vann og karbondioksid har tre, og jern har ett.
4 # To stoffer har begge massen 10,0 g. Stoff A har dobbelt så stor molmasse som B. Hva kan du si om stoffmengden? # A har halvparten så stor stoffmengde som B # A har dobbelt så stor stoffmengde som B ~ Vi deler på molmassen. Større M gir mindre n.|De har like stor stoffmengde fordi massen er lik|Det kan vi ikke vite uten formlene # n = m / M. Når M dobles og m er lik, blir n halvert.
4 # Hva er forskjellen på empirisk formel og molekylformel? # Den empiriske viser bare forholdet mellom atomene # Den empiriske viser hvordan atomene er bundet sammen ~ Det gjør en strukturformel.|Den empiriske gjelder bare for salter|De er alltid helt like for alle stoffer # Glukose, @C6H12O6@, har den empiriske formelen @CH2O@. Molekylformelen er seks ganger så stor.
45 # @CuSO4*5H2O@ varmes opp til alt krystallvannet er borte. Hvor stor del av massen forsvinner? # omtrent 36 % # omtrent 5 % ~ Tallet 5 er antall vannmolekyler, ikke prosent.|omtrent 64 % ~ Det er det som blir igjen.|omtrent 83 % ~ 5 av 6 enheter er vann, men de er mye lettere enn saltet. # Molmassen er 249,71 g/mol, og vannet utgjør 5 · 18,02 = 90,10 g/mol. 90,10 / 249,71 = 36,1 %.
5 # Du skal måle opp 0,0100 mol av et salt. Vekta viser to desimaler, og molmassen er 58,44 g/mol. Hvor mange gjeldende siffer får du i massen? # to # tre ~ Beregnet masse er 0,584 g, men vekta kan bare vise 0,58 g.|ett|fem # Massen er 0,584 g. Vekta viser 0,58 g, altså to gjeldende siffer. For å få tre siffer må du ha en bedre vekt eller mer stoff.
5 # Hvordan kan du finne massen til ett vannmolekyl? # Del molmassen på avogadrokonstanten # Gang molmassen med avogadrokonstanten ~ Da får du et enormt tall, og ett molekyl er svært lett.|Vei ett molekyl på en analysevekt|Del avogadrokonstanten på molmassen # 18,02 g/mol delt på 6,022 · 10²³ mol⁻¹ gir omtrent 2,99 · 10⁻²³ g.
5 # Et oksid av jern er 69,9 % jern. Hvilken formel har det? # @Fe2O3@ # @FeO@ ~ FeO har 77,7 % jern.|@Fe3O4@ ~ Dette oksidet har 72,4 % jern.|@FeO2@ # I 100 g er det 69,9 / 55,85 = 1,25 mol Fe og 30,1 / 16,00 = 1,88 mol O. Forholdet er 1 : 1,5, altså 2 : 3.`,
  P: `
12 # 1 mol av to ulike stoffer har like mange partikler. # 1 mol av to ulike stoffer har alltid lik masse.
12 # Molmassen til @O2@ er dobbelt så stor som til O. # Molmassen til @O2@ er den samme som til O.
23 # Tallet 0,0500 har tre gjeldende siffer. # Tallet 0,0500 har fem gjeldende siffer.
23 # 1 mol gass tar omtrent like stor plass for alle gasser ved samme forhold. # 1 mol av en tung gass tar mye større plass enn 1 mol av en lett gass.
34 # Avrunding skal gjøres til slutt i utregningen. # Avrunding skal gjøres etter hvert steg i utregningen.
45 # Masseprosenten av et grunnstoff er den samme uansett hvor mye stoff du har. # Masseprosenten av et grunnstoff dobles når du har dobbelt så mye stoff.`,
  B: `
1234 # mol # enheten for stoffmengde, 6,022 · 10²³ partikler # =
1234 # molmasse # massen av ett mol av et stoff, målt i g/mol # molmassen|molar masse
1234 # stoffmengde # hvor mange partikler det er, målt i mol # stoffmengden
234 # avogadrokonstanten # antall partikler per mol # Avogadros konstant|Avogadros tall|avogadrotallet
234 # molvolum # volumet av ett mol gass # molvolumet|molart volum
34 # empirisk formel # det enkleste forholdet mellom atomene i et stoff # empiriske formelen|empirisk
34 # masseprosent # hvor stor del av massen som kommer fra ett grunnstoff # masseprosenten`,
  X: [
    ["12", 2.6, (r, n) => { const [f, navn] = r.av(n < 2 ? STF.filter(x => Object.keys(atomene(x[0])).length > 1 && !/\(/.test(x[0]) && f1(x[0]) < 8) : STF.concat([["Al2(SO4)3", "aluminiumsulfat"], ["(NH4)2CO3", "ammoniumkarbonat"], ["CuSO4*5H2O", "kobber(II)sulfat med krystallvann"], ["Mg(NO3)2", "magnesiumnitrat"]]).filter(x => Object.keys(atomene(x[0])).length > 1)), M = molmasse(f); return { type: "tall", sp: `Regn ut molmassen til ${navn}, @${f}@.\n\nSvar med to desimaler.`, fig: atab(f), svar: M, tol: .021, enhet: "g/mol", hint: "Tell atomene av hvert slag, og gang med molmassen til grunnstoffet.", losning: { t: Object.entries(atomene(f)).map(([a, k]) => `${k} ${a}`).join(", ") + ".", f: F.steg([[`M=${leddM(f)}`, "antall atomer ganger molmasse"], [`M=${mm(f)} \\text{ g/mol}`, "legg sammen"]]) } }; }],
    ["123", 2.6, (r, n) => { const [f, navn] = r.av(STF), M = molmasse(f), nm = siffer(r.hel(20, 900) / 1000, 3)[0], m = siffer(nm * M, 3)[0], til = r.sjanse(.5); return til ? regneoppg(`Hvor mange mol er det i ${gs(m)} g ${navn}, @${f}@? Molmassen er ${mm(f)} g/mol.`, m / M, "mol", [[`n=${br("m", "M")}`, "formelen"], [`n=${br(`${gt(m)} \\text{ g}`, `${mm(f)} \\text{ g/mol}`)}`, "sett inn"], [`n=${gt(m / M)} \\text{ mol}`, "tre gjeldende siffer"]], { hint: "Del massen på molmassen.", hvis: { [tall(siffer(m * M, 3)[0])]: "Du har ganget. Se på enhetene: gram skal deles på gram per mol." } }) : regneoppg(`Hvor mange gram ${navn}, @${f}@, må du veie opp for å få ${gs(nm)} mol? Molmassen er ${mm(f)} g/mol.`, nm * M, "g", [["m=n \\cdot M", "formelen"], [`m=${gt(nm)} \\text{ mol} \\cdot ${mm(f)} \\text{ g/mol}`, "sett inn"], [`m=${gt(nm * M)} \\text{ g}`, "tre gjeldende siffer"]], { hint: "Gang stoffmengden med molmassen." }); }],
    ["23", 1.4, (r, n) => { const l = [["0,0250", 3], ["1,50", 3], ["0,008", 1], ["120,5", 4], ["0,30", 2], ["5,00", 3], ["0,1000", 4], ["32,1", 3], ["0,0407", 3], ["2,0", 2], ["14,007", 5], ["0,60", 2], ["7,25", 3], ["0,0090", 2]], [t, k] = r.av(l), e = r.av(["g", "mol", "L", "mL"]); return { type: "tall", sp: `Hvor mange gjeldende siffer har målingen ${t} ${e}?`, svar: k, hint: "Nuller foran det første sifferet som ikke er null, teller ikke. Nuller bak teller.", losning: `Begynn å telle ved det første sifferet som ikke er null. ${t} har ${tallord(k)} gjeldende siffer${/^0/.test(t) ? ". Nullene foran viser bare hvor kommaet står" : ""}.` }; }],
    ["34", 2, (r, n) => { const [f, navn] = r.av(GASS), Vm = r.av([24.5, 22.4]), nm = siffer(r.hel(40, 950) / 1000, 3)[0], V = siffer(nm * Vm, 3)[0], M = molmasse(f), k = r.hel(0, 2), tk = `ved ${Vm === 24.5 ? "25" : "0"} °C, der molvolumet er ${tall(Vm)} L/mol`; if (k === 0) return regneoppg(`Hvor stort volum har ${gs(nm)} mol ${navn} ${tk}?`, nm * Vm, "L", [["V=n \\cdot V_m", "formelen"], [`V=${gt(nm)} \\text{ mol} \\cdot ${tall(Vm)} \\text{ L/mol}`, "sett inn"], [`V=${gt(nm * Vm)} \\text{ L}`, "tre gjeldende siffer"]], { hint: "Gang stoffmengden med molvolumet." }); if (k === 1) return regneoppg(`Hvor mange mol er det i ${gs(V)} L ${navn} ${tk}?`, V / Vm, "mol", [[`n=${br("V", "V_m")}`, "formelen"], [`n=${br(`${gt(V)} \\text{ L}`, `${tall(Vm)} \\text{ L/mol}`)}`, "sett inn"], [`n=${gt(V / Vm)} \\text{ mol}`, "tre gjeldende siffer"]], { hint: "Del volumet på molvolumet." }); return regneoppg(`Hva er massen av ${gs(V)} L ${navn}, @${f}@, ${tk}? Molmassen er ${mm(f)} g/mol.`, V / Vm * M, "g", [[`n=${br(`${gt(V)} \\text{ L}`, `${tall(Vm)} \\text{ L/mol}`)}=${gt(V / Vm, 4)} \\text{ mol}`, "stoffmengden først"], [`m=${gt(V / Vm, 4)} \\text{ mol} \\cdot ${mm(f)} \\text{ g/mol}`, "så massen"], [`m=${gt(V / Vm * M)} \\text{ g}`, "tre gjeldende siffer"]], { hint: "Gå via mol: først fra liter til mol, så fra mol til gram." }); }],
    ["34", 1.6, (r, n) => { const [f, navn] = r.av([["NH4NO3", "ammoniumnitrat"], ["CO(NH2)2", "urea"], ["Fe2O3", "jern(III)oksid"], ["CaCO3", "kalsiumkarbonat"], ["Al2O3", "aluminiumoksid"], ["C6H12O6", "glukose"], ["NaHCO3", "natriumhydrogenkarbonat"], ["CuSO4", "kobber(II)sulfat"], ["KNO3", "kaliumnitrat"], ["Fe3O4", "magnetitt"], ["ZnS", "sinksulfid"], ["Ca3(PO4)2", "kalsiumfosfat"]]), at = atomene(f), a = r.av(Object.keys(at).filter(x => x !== "H")), M = molmasse(f), p = at[a] * AM[a] / M * 100; return regneoppg(`Hvor mange masseprosent ${{ N: "nitrogen", Fe: "jern", Ca: "kalsium", C: "karbon", O: "oksygen", Al: "aluminium", Na: "natrium", Cu: "kobber", S: "svovel", K: "kalium", Zn: "sink", P: "fosfor" }[a]} er det i ${navn}, @${f}@? Molmassene er ${tall(AM[a], 2)} g/mol for ${a} og ${mm(f)} g/mol for forbindelsen.`, p, "%", [[`\\%=${br(`${at[a] > 1 ? at[a] + " \\cdot " : ""}${tall(AM[a], 2)}`, mm(f))} \\cdot 100 \\%`, `${tallord(at[a])} ${a} i hver formelenhet`], [`\\%=${gt(p)} \\%`, "tre gjeldende siffer"]], { hint: `Hvor mange ${a}-atomer er det i formelen? Ta med alle.` }); }],
    ["4", 1.4, (r, n) => { const [f, navn] = r.av(STF.filter(x => !["Mg", "Al", "Fe", "Cu", "NaCl", "CaCO3"].includes(x[0]) && !/^(Na|K|Ca|Cu|Fe|Mg|Al)/.test(x[0]))), nm = siffer(r.hel(20, 900) / 1000, 3)[0], N = nm * NA, e = siffer(N, 3)[1]; return regneoppg(`Hvor mange molekyler er det i ${gs(nm)} mol ${navn}? Avogadrokonstanten er 6,022 · 10²³ mol⁻¹. Skriv tallet foran tierpotensen.`, N / 10 ** e, `· 10${hevet(e)}`, [["N=n \\cdot N_A", "formelen"], [`N=${gt(nm)} \\cdot 6,022 \\cdot 10^{23}`, "sett inn"], [`N=${gt(N)}`, "tre gjeldende siffer"]], { hint: "Gang stoffmengden med avogadrokonstanten, og flytt kommaet så tallet foran blir mellom 1 og 10." }); }],
    ["45", 2, (r, n) => { const [e, k, m] = r.av(EMP), M = molmasse(m), alle = [m, ...[1, 2, 3, 4, 6].filter(x => x !== k).map(x => Object.entries(atomene(e)).map(([a, c]) => a + (c * x > 1 ? c * x : "")).join(""))]; return { type: "valg", sp: `Et stoff har den empiriske formelen @${e}@ og molmassen ${tall(M, 2)} g/mol. Hva er molekylformelen?`, svar: `@${m}@`, feil: r.trekk(alle.slice(1).filter(x => x !== m), 3).map(x => `@${x}@`), hint: "Regn ut molmassen til den empiriske formelen. Hvor mange ganger går den opp i molmassen?", losning: { t: `Molekylformelen er @${m}@.`, f: F.steg([[`M(${tkst("@" + e + "@")})=${mm(e)} \\text{ g/mol}`, "den empiriske formelen"], [`${br(tall(M, 2), mm(e))}=${k}`, `${k} ganger så stor`]]) } }; }],
    ["5", 2.4, r => { const [f, navn, a, b] = r.av([["Fe2O3", "jernoksid", "Fe", "O"], ["Fe3O4", "jernoksid", "Fe", "O"], ["SO2", "svoveloksid", "S", "O"], ["SO3", "svoveloksid", "S", "O"], ["Al2O3", "aluminiumoksid", "Al", "O"], ["CuS", "kobbersulfid", "Cu", "S"], ["Cu2S", "kobbersulfid", "Cu", "S"], ["N2O3", "nitrogenoksid", "N", "O"], ["N2O5", "nitrogenoksid", "N", "O"], ["MnO2", "manganoksid", "Mn", "O"], ["P2O5", "fosforoksid", "P", "O"], ["CrO3", "kromoksid", "Cr", "O"], ["Cr2O3", "kromoksid", "Cr", "O"]]), at = atomer(f), M = molmasse(f), pa = Math.round(at[a] * AM[a] / M * 1000) / 10, pb = Math.round((100 - pa) * 10) / 10, na = pa / AM[a], nb = pb / AM[b], mi = Math.min(na, nb), fm = (i, j) => `@${a}${i > 1 ? i : ""}${b}${j > 1 ? j : ""}@`, sv = fm(at[a], at[b]); return { type: "valg", sp: `Et ${navn} er analysert og inneholder ${tall(pa)} % ${a} og ${tall(pb)} % ${b}. Hva er den empiriske formelen? Molmassene er ${tall(AM[a], 2)} g/mol (${a}) og ${tall(AM[b], 2)} g/mol (${b}).`, svar: sv, feil: r.trekk([[1, 1], [1, 2], [2, 1], [2, 3], [3, 4], [1, 3], [2, 5]].map(([i, j]) => fm(i, j)).filter(x => x !== sv), 3), hint: "Tenk deg 100 g av stoffet. Hvor mange mol er det av hvert grunnstoff?", losning: { t: `Forholdet er ${at[a]} : ${at[b]}, så formelen er ${sv}.`, f: F.steg([[`n(\\text{${a}})=${br(tall(pa), tall(AM[a], 2))}=${gt(na)} \\text{ mol}`, "i 100 g av stoffet"], [`n(\\text{${b}})=${br(tall(pb), tall(AM[b], 2))}=${gt(nb)} \\text{ mol}`, ""], [`${gt(na / mi)} : ${gt(nb / mi)}`, "del begge på det minste tallet"]]) } }; }],
    ["1", 1.4, r => { const l = r.trekk(["C", "O", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "K", "Ca", "N"], 4), a = l[0]; return { type: "valg", sp: `Les av periodesystemet: Hva er molmassen til ${eln2(a)}?`, fig: F.periodesystem({ utsnitt: "start", vis: "alt", farg: "ingen" }), svar: `${tall(AM[a], 2)} g/mol`, feil: l.slice(1).map(x => `${tall(AM[x], 2)} g/mol`), hint: `Symbolet er ${a}. Tallet under symbolet er massen.`, losning: `${stor(eln2(a))} (${a}) har atommassen ${tall(AM[a], 2)} u, og da er molmassen ${tall(AM[a], 2)} g/mol.` }; }]
  ],
  rask: (r, n) => { const k = r.tall(); if (k < .5) { const [f, M] = r.av([["H2O", 18], ["CO2", 44], ["NaCl", 58.5], ["O2", 32], ["N2", 28], ["CH4", 16], ["NH3", 17], ["H2", 2], ["CaCO3", 100], ["NaOH", 40], ["CuO", 79.5], ["MgO", 40]]); return { q: `@M(${f})@ ≈ ?`.replace("@M(", "M(@").replace(")@", "@)"), svar: `${tall(M)} g/mol`, feil: r.trekk([2, 16, 17, 18, 28, 32, 40, 44, 58.5, 79.5, 100].filter(x => x !== M), 3).map(x => `${tall(x)} g/mol`) }; } const m = r.av([["36 g vann", 2], ["9 g vann", .5], ["44 g CO₂", 1], ["88 g CO₂", 2], ["8 g CH₄", .5], ["80 g NaOH", 2], ["64 g O₂", 2], ["14 g N₂", .5], ["50 g CaCO₃", .5], ["6 g H₂", 3], ["20 g NaOH", .5], ["34 g NH₃", 2]]); return { q: `${m[0]} ≈ ? mol`, svar: `${tall(m[1])} mol`, feil: r.trekk([.25, .5, 1, 2, 3, 4].filter(x => x !== m[1]), 3).map(x => `${tall(x)} mol`) }; }
});
// Likninger etter hvor krevende de er: [nivå, likning, hva som skjer]
const LIK = `
1 # 2 H2 + O2 -> 2 H2O # Hydrogen brenner til vann
1 # 2 Mg + O2 -> 2 MgO # Magnesium brenner med et sterkt hvitt lys
1 # N2 + 3 H2 -> 2 NH3 # Ammoniakk lages av grunnstoffene
1 # 2 Na + Cl2 -> 2 NaCl # Natrium og klor gir bordsalt
1 # 2 CO + O2 -> 2 CO2 # Karbonmonoksid brenner
1 # CH4 + 2 O2 -> CO2 + 2 H2O # Metan brenner
1 # 2 H2O2 -> 2 H2O + O2 # Hydrogenperoksid spaltes
1 # 2 SO2 + O2 -> 2 SO3 # Svoveldioksid reagerer videre med oksygen
2 # 4 Al + 3 O2 -> 2 Al2O3 # Aluminium får et lag av oksid
2 # 4 Fe + 3 O2 -> 2 Fe2O3 # Jern reagerer med oksygen
2 # C3H8 + 5 O2 -> 3 CO2 + 4 H2O # Propan brenner i grillen
2 # C2H5OH + 3 O2 -> 2 CO2 + 3 H2O # Etanol brenner
2 # Mg + 2 HCl -> MgCl2 + H2 # Magnesium løses i saltsyre
2 # 2 Al + 6 HCl -> 2 AlCl3 + 3 H2 # Aluminium løses i saltsyre
2 # CaCO3 + 2 HCl -> CaCl2 + CO2 + H2O # Kalk bruser i syre
2 # C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O # Glukose forbrennes i cellene
2 # Fe2O3 + 3 CO -> 2 Fe + 3 CO2 # Jern lages i masovnen
2 # 2 NaHCO3 -> Na2CO3 + CO2 + H2O # Natron spaltes i ovnen
3 # 2 C3H7OH + 9 O2 -> 6 CO2 + 8 H2O # Propan-2-ol brenner
3 # 2 C2H6 + 7 O2 -> 4 CO2 + 6 H2O # Etan brenner
3 # H2SO4 + 2 NaOH -> Na2SO4 + 2 H2O # Svovelsyre nøytraliseres
3 # H3PO4 + 3 NaOH -> Na3PO4 + 3 H2O # Fosforsyre nøytraliseres
3 # 2 AgNO3 + CaCl2 -> 2 AgCl + Ca(NO3)2 # Sølvklorid felles ut
3 # Pb(NO3)2 + 2 KI -> PbI2 + 2 KNO3 # Gult blyjodid felles ut
3 # 3 CaCl2 + 2 Na3PO4 -> Ca3(PO4)2 + 6 NaCl # Kalsiumfosfat felles ut
3 # 2 C2H2 + 5 O2 -> 4 CO2 + 2 H2O # Etyn brenner med svært varm flamme
3 # 4 NH3 + 5 O2 -> 4 NO + 6 H2O # Første trinn når salpetersyre lages
3 # Fe2(SO4)3 + 6 NaOH -> 2 Fe(OH)3 + 3 Na2SO4 # Jernhydroksid felles ut
4 # Ag^+ + Cl^- -> AgCl # Sølvklorid felles ut
4 # Cu + 2 Ag^+ -> Cu^2+ + 2 Ag # Kobber løses, og sølv legger seg på
4 # Zn + 2 H^+ -> Zn^2+ + H2 # Sink løses i syre
4 # 2 Al + 3 Cu^2+ -> 2 Al^3+ + 3 Cu # Aluminium løses, og kobber legger seg på
4 # Fe^3+ + 3 OH^- -> Fe(OH)3 # Jern(III)hydroksid felles ut
4 # 3 Ca^2+ + 2 PO4^3- -> Ca3(PO4)2 # Kalsiumfosfat felles ut
4 # Pb^2+ + 2 I^- -> PbI2 # Blyjodid felles ut
4 # CO3^2- + 2 H^+ -> CO2 + H2O # Karbonat reagerer med syre
4 # 2 Al + 6 H^+ -> 2 Al^3+ + 3 H2 # Aluminium løses i syre
4 # Mg + 2 Ag^+ -> Mg^2+ + 2 Ag # Magnesium løses, og sølv legger seg på
4 # Cl2 + 2 Br^- -> 2 Cl^- + Br2 # Klor tar elektroner fra bromid
4 # 2 Fe^3+ + 2 I^- -> 2 Fe^2+ + I2 # Jern(III) tar elektroner fra jodid`.trim().split("\n").map(l => l.split("#").map(x => x.trim())).map(([g, s, t]) => ({ g: +g, t, ...rx(s) }));
const lnivaa = n => LIK.filter(x => n < 2 ? x.g === 1 : n === 2 ? x.g < 3 : n === 3 ? x.g === 2 || x.g === 3 : n === 4 ? x.g > 2 : x.g > 2 && Math.max(...x.k) > 1);
const opptelling = x => { const nv = x.venstre.length, tell = (l, k) => { const s = {}; l.forEach((f, i) => { const a = atomer(f); for (const e in a) s[e] = (s[e] || 0) + a[e] * k[i]; }); return s; }, v = tell(x.venstre, x.k.slice(0, nv)), h = tell(x.hoyre, x.k.slice(nv)), q = z => z ? (Math.abs(z) > 1 ? Math.abs(z) : "") + (z > 0 ? "+" : "−") : "0"; return F.tabell([["", "Venstre", "Høyre"], ...Object.keys(v).filter(e => e !== "+").map(e => [e, String(v[e]), String(h[e])]), ...("+" in v || "+" in h ? [["ladning", q(v["+"] || 0), q(h["+"] || 0)]] : [])]); };
FIG.massebev = () => F.bilde("massebevaring");
kjemi({
  id: "kj1-balansering", navn: "Balanserte likninger", ikon: "🟰", om: "Like mange atomer og lik ladning på begge sider.",
  tips: "Tell atomene av hvert slag på begge sider. Bare tallene foran formlene kan endres.",
  forklar: () => [
    { t: "En brusetablett i et lukket glass veier like mye før og etter at den har løst seg. Ingen atomer blir borte, og ingen nye blir til. De bytter bare plass. En reaksjonslikning må derfor ha **like mange atomer av hvert slag** på begge sider. Trykk på vekta.", f: F.bilde("massebevaring", { utforsk: true }) },
    { t: "Til venstre står **reaktantene**, til høyre **produktene**. Tallene foran formlene kalles **koeffisienter**. 2 @H2O@ betyr to vannmolekyler: til sammen 4 H og 2 O. Tallet nede i formelen sier hva stoffet *er*, og det må vi aldri endre. Gjør vi @H2O@ om til @H2O2@, har vi fått et helt annet stoff.", f: side(F.molekyl("vann", { navn: true }), F.molekyl("hydrogenperoksid", { navn: true })) },
    { t: "**Eksempel: propan brenner.** Skriv først riktige formler: @C3H8 + O2 -> CO2 + H2O@. Ta karbon: 3 C til venstre krever 3 @CO2@. Så hydrogen: 8 H krever 4 @H2O@. Vent med oksygen til slutt.", f: likninger([["C3H8 + O2 -> 3 CO2 + H2O", "karbon er i orden"], ["C3H8 + O2 -> 3 CO2 + 4 H2O", "hydrogen er i orden"], ["C3H8 + 5 O2 -> 3 CO2 + 4 H2O", "3 · 2 + 4 · 1 = 10 O, altså 5 oksygenmolekyler"]]) },
    { t: "**Kontroller alltid** med en opptelling. Her stemmer alt.", f: opptelling(rx("C3H8 + 5 O2 -> 3 CO2 + 4 H2O")) },
    { t: "**Når oksygen ikke går opp:** butan gir 4 @CO2@ og 5 @H2O@, altså 13 O. Det trengs 6,5 @O2@, og halve molekyler vil vi ikke ha. Gang hele likningen med 2.", f: likninger([["C4H10 + 6,5 O2 -> 4 CO2 + 5 H2O", "nesten"], ["2 C4H10 + 13 O2 -> 8 CO2 + 10 H2O", "alt ganget med 2"]]) },
    { t: "**Sammensatte ioner** som er like på begge sider, kan telles som én enhet. I @3 CaCl2 + 2 Na3PO4 -> Ca3(PO4)2 + 6 NaCl@ er det to fosfationer på hver side. Det går raskere enn å telle P og O hver for seg.", f: opptelling(rx("3 CaCl2 + 2 Na3PO4 -> Ca3(PO4)2 + 6 NaCl")) },
    { t: "**Ioner:** er det ladninger i likningen, må også den **samlede ladningen** være lik på begge sider. I @Cu + Ag^+ -> Cu^2+ + Ag@ stemmer atomene, men ladningen er 1+ til venstre og 2+ til høyre. Riktig er @Cu + 2 Ag^+ -> Cu^2+ + 2 Ag@.", f: opptelling(rx("Cu + 2 Ag^+ -> Cu^2+ + 2 Ag")) },
    { t: "**Tilstandssymboler** forteller hvilken form stoffene har: (s) fast, (l) flytende, (g) gass og (aq) løst i vann. Forbokstavene kommer fra engelsk (solid, liquid, gas) og latin (aqua).", f: F.bilde("partikler", { navn: true }) },
    "**Husk rekkefølgen:** riktige formler, så metaller og karbon, så hydrogen, oksygen til slutt, og kontroller med opptelling."
  ],
  Q: `
1 # Hvorfor må en reaksjonslikning være balansert? # Atomer verken forsvinner eller blir til i en reaksjon # Det må være like mange molekyler på begge sider ~ Antall molekyler kan endre seg. Det er atomene som må stemme.|Det må være like mange stoffer på begge sider|Likningen må være like lang på begge sider # Atomene bytter bare partnere. Derfor er massen også den samme før og etter.
1 # Hvilke tall kan du endre når du balanserer? # tallene foran formlene # tallene nede i formlene ~ Da endrer du hvilket stoff det er.|ladningen på ionene|atomnummeret til grunnstoffene # Koeffisientene sier hvor mange det er av hver partikkel. Formelen ligger fast.
1 # Hva betyr (aq) etter en formel? # Stoffet er løst i vann # Stoffet er flytende ~ Flytende skrives (l).|Stoffet er en gass|Stoffet er fast # Aq kommer av det latinske ordet for vann. @NaCl(aq)@ er saltvann, og @NaCl(l)@ er smeltet salt.
12 # Hvor mange oksygenatomer er det til sammen i 3 @Ca(NO3)2@? # 18 # 6 ~ Det er i én formelenhet. Her er det tre.|9 ~ Husk 2-tallet utenfor parentesen.|12 # 3 formelenheter · 2 nitrationer · 3 oksygenatomer = 18.
2 # Hva er galt med å balansere @H2 + O2 -> H2O@ ved å skrive @H2 + O2 -> H2O2@? # Produktet er blitt et annet stoff # Det er fortsatt for få hydrogenatomer til høyre ~ Atomene stemmer, men det er feil stoff.|Oksygen skal alltid stå først i likningen|Likningen mangler tilstandssymboler # @H2O2@ er hydrogenperoksid. Vi må beholde @H2O@ og endre tallene foran: @2 H2 + O2 -> 2 H2O@.
23 # 10 g av stoff A reagerer fullstendig med 4 g av stoff B i en lukket beholder. Hva er massen av produktene? # 14 g # 10 g|6 g|mindre enn 14 g, for noe blir til gass ~ Gassen er fortsatt i den lukkede beholderen. # Massen er bevart: 10 g + 4 g = 14 g. Det gjelder uansett hvilke stoffer som dannes. # # massebev
3 # En stålullbit veier *mer* etter at den har brent i luft. Hvordan passer det med massebevaring? # Jernet har bundet oksygen fra lufta # Varmen har gjort atomene i jernet tyngre|Det er en målefeil, for brenning gjør alltid ting lettere|Stålull inneholder vann som blir til is # @4 Fe + 3 O2 -> 2 Fe2O3@. Massen til oksygenet som ble bundet, legges til. Tar vi med lufta, er massen den samme.
3 # Hvorfor bør oksygen vanligvis balanseres til slutt i en forbrenning? # @O2@ står alene og kan justeres uten å endre andre atomer # Oksygen er det letteste grunnstoffet i likningen|Oksygen er alltid i overskudd i reaksjonen|Oksygen har høyest elektronegativitet av alle # Endrer du tallet foran @CO2@ eller @H2O@, påvirkes flere grunnstoffer. Tallet foran @O2@ påvirker bare oksygen.
34 # Hva er summen av koeffisientene når @C2H6 + O2 -> CO2 + H2O@ er balansert med minste hele tall? # 19 # 9,5 ~ Koeffisientene skal være hele tall. Gang med 2.|11|15 # @2 C2H6 + 7 O2 -> 4 CO2 + 6 H2O@, og 2 + 7 + 4 + 6 = 19.
4 # Hvorfor er @Al + Cu^2+ -> Al^3+ + Cu@ ikke balansert? # Ladningen er 2+ til venstre og 3+ til høyre # Det er ulikt antall aluminiumatomer på hver side ~ Det er ett på hver side.|Kobber kan ikke være uten ladning|Det mangler oksygen på begge sider # Minste felles tall for 2 og 3 er 6: @2 Al + 3 Cu^2+ -> 2 Al^3+ + 3 Cu@. Da er ladningen 6+ på begge sider.
4 # I likningen @X + 5 O2 -> 3 CO2 + 4 H2O@ er X ett molekyl. Hvilken formel har det? # @C3H8@ # @C3H4@ ~ Tell hydrogen: 4 @H2O@ har 8 H.|@C3H8O@ ~ Oksygen stemmer uten noe O i X: 10 på begge sider.|@C6H8@ # Til høyre er det 3 C, 8 H og 10 O. Oksygenet er alt gjort rede for med 5 @O2@, så X er @C3H8@.
45 # Hva må stå for X i @2 X -> 2 KCl + 3 O2@? # @KClO3@ # @KClO@|@KClO6@ ~ Det er 6 O til sammen, men de er fordelt på to X.|@K2Cl2O3@ # Til høyre er det 2 K, 2 Cl og 6 O. Fordelt på to blir det ett K, ett Cl og tre O.
5 # En elev har skrevet @4 H2 + 2 O2 -> 4 H2O@. Hva er det beste å si? # Den er balansert, men tallene kan deles på 2 # Den er feil, for atomene stemmer ikke|Den er riktig og kan ikke skrives enklere|Den er feil, for koeffisientene må være oddetall # Vi bruker de minste hele tallene: @2 H2 + O2 -> 2 H2O@.
5 # Når @NH4NO3@ varmes, kan det gi @N2O@ og ett stoff til. Hvilket? # vann, @H2O@ # hydrogen, @H2@ ~ Da mangler det oksygen til høyre.|ammoniakk, @NH3@ ~ Tell nitrogen: begge N-atomene er alt i @N2O@.|oksygen, @O2@ # Til venstre er det 2 N, 4 H og 3 O. Når @N2O@ er tatt ut, er det 4 H og 2 O igjen, altså 2 @H2O@.`,
  P: `
12 # Koeffisienten ganger hele formelen som står etter. # Koeffisienten gjelder bare det første atomet i formelen.
12 # Massen er den samme før og etter en reaksjon i et lukket system. # Massen blir mindre når det dannes gass i et lukket system.
23 # Antall molekyler kan endre seg i en reaksjon. # Antall molekyler er alltid det samme på begge sider.
34 # I en ionelikning må den samlede ladningen være lik på begge sider. # I en ionelikning må den samlede ladningen være null på begge sider.
45 # Hele likningen kan ganges med samme tall uten at den blir feil. # Hele likningen blir feil hvis alle tallene ganges med 2.`,
  B: `
1234 # reaktanter # stoffene som reagerer, til venstre for pilen # reaktant|utgangsstoffer
1234 # produkter # stoffene som dannes, til høyre for pilen # produkt
1234 # koeffisient # tallet foran en formel i en reaksjonslikning # koeffisienten|koeffisienter
234 # massebevaring # at massen er den samme før og etter reaksjonen # loven om massebevaring
34 # tilstandssymbol # bokstaven som viser om et stoff er fast, flytende, gass eller løst i vann # tilstandssymboler`,
  A: `
12 # Koble tilstandssymbolet til betydningen. # (s) = fast stoff|(l) = væske|(g) = gass|(aq) = løst i vann #`,
  R: `
23 # Sett i rekkefølge: Slik balanserer du forbrenningen av et hydrokarbon. # Skriv riktige formler for alle stoffene|Balanser karbon med @CO2@|Balanser hydrogen med @H2O@|Balanser oksygen med @O2@|Tell alle atomene en gang til # Karbon og hydrogen finnes bare i ett produkt hver. Derfor tas de først.`,
  X: [
    ["12345", 5, (r, n) => { const x = r.av(lnivaa(n)), en = x.k.every(q => q === 1); return { type: "balanser", sp: `${x.t}. Balanser likningen med minste hele tall.`, venstre: x.venstre, hoyre: x.hoyre, svar: x.k, ...(n < 3 ? { tell: true } : {}), ...(en ? { lett: true } : {}), hint: x.g > 3 ? "Både atomene og ladningen må stemme." : "Ta det grunnstoffet som bare finnes i ett stoff på hver side, først.", losning: { t: `@${x.s}@. Opptellingen viser at alt stemmer.`, f: opptelling(x) } }; }],
    ["12", 1.6, (r, n) => { const [f, k] = [r.av(["H2O", "CO2", "Fe2O3", "Ca(OH)2", "H2SO4", "Al2O3", "C3H8", "NH4NO3", "Mg(NO3)2", "Na3PO4", "C2H5OH"]), r.hel(2, 5)], at = atomer(f), a = r.av(Object.keys(at)); return { type: "tall", sp: `Hvor mange ${a}-atomer er det til sammen i ${k} @${f}@?`, svar: k * at[a], hint: "Tell først i én formel, og gang med tallet foran.", losning: `Det er ${at[a]} ${a} i hver @${f}@: ${k} · ${at[a]} = ${k * at[a]}.` }; }],
    ["34", 1.6, (r, n) => { const x = r.av(lnivaa(n).filter(y => y.g < 4 && y.k.length > 3)), nv = x.venstre.length, i = r.hel(0, x.k.length - 1), vis = x.k.map((k, j) => j === i ? "? " + (j < nv ? x.venstre[j] : x.hoyre[j - nv]) : (k > 1 ? k + " " : "") + (j < nv ? x.venstre[j] : x.hoyre[j - nv])), skriv = l => l.map(q => q[0] === "?" ? "**?** @" + q.slice(2) + "@" : "@" + q + "@").join(" + "); return { type: "tall", sp: `Hvilket tall skal stå for spørsmålstegnet?\n\n${skriv(vis.slice(0, nv))} → ${skriv(vis.slice(nv))}`, svar: x.k[i], hint: "Velg et grunnstoff som finnes i stoffet med spørsmålstegn, og tell det på begge sider.", losning: { t: `Tallet er ${x.k[i]}: @${x.s}@.`, f: opptelling(x) } }; }],
    ["5", 2.4, r => { const [t, c] = r.av([["alkan", 1], ["alkan", 2], ["alkan", 3], ["alkan", 5], ["alkohol", 1], ["alkohol", 2], ["alkohol", 3], ["alkohol", 4], ["alkohol", 6], ["syre", 1], ["syre", 2], ["syre", 3], ["syre", 4], ["syre", 6]]), H = t === "syre" ? 2 * c : 2 * c + 2, O = { alkan: 0, alkohol: 1, syre: 2 }[t], o2 = (2 * c + H / 2 - O) / 2, g = Number.isInteger(o2) ? 1 : 2, el = (a, k) => a + (k > 1 ? k : ""), f = el("C", c) + el("H", H) + el("O", O).replace(/^O$/, O ? "O" : ""), k = [g, o2 * g, c * g, H / 2 * g]; return { type: "balanser", sp: `Stoffet @${f}@ brenner fullstendig. Balanser likningen med minste hele tall.`, venstre: [f, "O2"], hoyre: ["CO2", "H2O"], svar: k, hint: O ? "Husk oksygenet som alt er i stoffet." : "Går ikke oksygen opp, ganger du hele likningen med 2.", losning: { t: `${c} C gir ${c} @CO2@, og ${H} H gir ${H / 2} @H2O@. Da trengs ${tall(o2)} @O2@${O ? ` når vi trekker fra ${O} O i stoffet` : ""}.${g > 1 ? " Gang alt med 2." : ""}`, f: opptelling({ venstre: [f, "O2"], hoyre: ["CO2", "H2O"], k }) } }; }],
    ["5", 1.6, r => { const x = r.av(LIK.filter(y => y.g < 4 && y.k.length > 3)), nv = x.venstre.length, i = r.hel(0, nv - 1), f = x.venstre[i], andre = r.trekk([...new Set(LIK.flatMap(y => y.venstre.concat(y.hoyre)).filter(z => !/\^/.test(z) && !x.venstre.includes(z) && !x.hoyre.includes(z)))], 3), l = x.venstre.map((q, j) => (x.k[j] > 1 ? x.k[j] + " " : "") + (j === i ? "**X**" : "@" + q + "@")).join(" + "), h = x.hoyre.map((q, j) => `@${(x.k[nv + j] > 1 ? x.k[nv + j] + " " : "") + q}@`).join(" + "); return { type: "valg", sp: `Hvilket stoff er **X** i den balanserte likningen?\n\n${l} → ${h}`, svar: `@${f}@`, feil: andre.map(z => `@${z}@`), hint: "Tell atomene til høyre, og trekk fra dem du ser til venstre.", losning: { t: `Atomene som mangler, passer med @${f}@.`, f: opptelling(x) } }; }]
  ],
  rask: (r, n) => { const [f, k] = [r.av(["H2O", "CO2", "O2", "NH3", "CH4", "Fe2O3", "H2SO4", "C3H8", "N2O4"]), r.hel(2, 4)], at = atomer(f), a = r.av(Object.keys(at)), s = k * at[a]; return { q: `Antall ${a} i ${k} @${f}@`, svar: String(s), feil: r.trekk([...new Set([at[a], s + 1, s + 2, k + at[a], s * 2, k])].filter(x => x !== s), 3).map(String) }; }
});
FIG.redoksna = () => F.bilde("ion"); FIG.forbr = () => F.bilde("forbrenning", { navn: true });
// Reaksjoner med type: f felling, s syre-base, r redoks
const RTY = `
f # Ag^+(aq) + Cl^-(aq) -> AgCl(s) # To ioner danner et tungtløselig salt
f # Ba^2+(aq) + SO4^2-(aq) -> BaSO4(s) # Det dannes et hvitt bunnfall
f # Pb^2+(aq) + 2 I^-(aq) -> PbI2(s) # Det dannes et gult bunnfall
f # Ca^2+(aq) + CO3^2-(aq) -> CaCO3(s) # Kalk felles ut, som i en vannkoker
f # Fe^3+(aq) + 3 OH^-(aq) -> Fe(OH)3(s) # Det dannes et brunt bunnfall
f # Cu^2+(aq) + 2 OH^-(aq) -> Cu(OH)2(s) # Det dannes et blått bunnfall
s # HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l) # Et proton går fra syren til hydroksidionet
s # NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq) # Ammoniakk tar imot et proton
s # HNO3(aq) + H2O(l) -> H3O^+(aq) + NO3^-(aq) # Salpetersyre gir fra seg et proton
s # CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l) # Etansyre gir fra seg et proton
s # HCO3^-(aq) + H3O^+(aq) -> CO2(g) + 2 H2O(l) # Hydrogenkarbonat tar imot et proton og spaltes
s # NH3(g) + HCl(g) -> NH4Cl(s) # Et proton går fra HCl til ammoniakk
r # 2 Mg(s) + O2(g) -> 2 MgO(s) # Magnesium gir elektroner til oksygen
r # Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s) # Sink gir to elektroner til kobberionet
r # CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(g) # Forbrenning: oksygen blir redusert
r # Mg(s) + 2 H^+(aq) -> Mg^2+(aq) + H2(g) # Magnesium gir elektroner til hydrogenionene
r # 2 Na(s) + Cl2(g) -> 2 NaCl(s) # Natrium gir elektroner til klor
r # Cu(s) + 2 Ag^+(aq) -> Cu^2+(aq) + 2 Ag(s) # Kobber gir elektroner til sølvionene
r # 4 Fe(s) + 3 O2(g) -> 2 Fe2O3(s) # Jern gir elektroner til oksygen
r # Cl2(aq) + 2 Br^-(aq) -> 2 Cl^-(aq) + Br2(aq) # Bromid gir elektroner til klor`.trim().split("\n").map(l => l.split("#").map(x => x.trim())), RTN = { f: "felling", s: "syre-base", r: "redoks" };
const HVORDAN = { f: "Ioner i løsning går sammen til et fast stoff, (s).", s: "Et proton, @H^+@, flytter seg fra ett stoff til et annet.", r: "Elektroner flytter seg. Et stoff får endret ladning, eller et grunnstoff reagerer." };
const REDP = [["Zn", "Zn^2+", 2, "Cu^2+", "Cu", 2, "sink", "kobberionene"], ["Mg", "Mg^2+", 2, "Zn^2+", "Zn", 2, "magnesium", "sinkionene"], ["Fe", "Fe^2+", 2, "Cu^2+", "Cu", 2, "jern", "kobberionene"], ["Cu", "Cu^2+", 2, "Ag^+", "Ag", 1, "kobber", "sølvionene"], ["Zn", "Zn^2+", 2, "Ag^+", "Ag", 1, "sink", "sølvionene"], ["Al", "Al^3+", 3, "Cu^2+", "Cu", 2, "aluminium", "kobberionene"], ["Mg", "Mg^2+", 2, "Fe^2+", "Fe", 2, "magnesium", "jernionene"], ["Al", "Al^3+", 3, "Ag^+", "Ag", 1, "aluminium", "sølvionene"]];
const redl = ([a, ai, q, bi, b, p]) => { const g = sfd(q, p), i = p / g, j = q / g, k = (n, x) => (n > 1 ? n + " " : "") + x; return `${k(i, a)} + ${k(j, bi)} -> ${k(i, ai)} + ${k(j, b)}`; };
const sfd = (a, b) => b ? sfd(b, a % b) : a;
kjemi({
  id: "kj1-reaksjonstyper", navn: "Reaksjonstyper", ikon: "🔄", om: "Felling, syre-base og redoks, og hvordan du kjenner dem igjen.",
  tips: "Hva flytter seg i reaksjonen: ioner som setter seg sammen, protoner eller elektroner?",
  forklar: () => [
    { t: "Det finnes utallige reaksjoner, men de fleste du møter i kjemi 1, hører til **tre familier**. Hvilken det er, avgjøres av hva som flytter seg: hele ioner, protoner eller elektroner.", f: F.tabell([["Type", "Hva skjer?"], ["felling", "ioner danner et fast stoff"], ["syre-base", "et proton flytter seg"], ["redoks", "elektroner flytter seg"]]) },
    { t: "**Felling:** når to klare løsninger blandes og det kommer **bunnfall**, har ioner funnet sammen i et salt som nesten ikke løser seg. Kjennetegn i likningen: (aq) + (aq) gir (s). Kalken i vannkokeren er et slikt stoff.", f: likninger([["Ca^2+(aq) + CO3^2-(aq) -> CaCO3(s)", "kalk felles ut"]]) },
    { t: "**Syre-base (protolyse):** et proton, @H^+@, går fra en syre til en base. Her gir hydrogenklorid et proton til ammoniakk. Kjennetegn: et stoff mister H og blir ett hakk mer negativt, og et annet får H.", f: likninger([["HCl(g) + NH3(g) -> NH4Cl(s)", "protonet går fra HCl til @NH3@"], ["H3O^+(aq) + OH^-(aq) -> 2 H2O(l)", "nøytralisering"]]) },
    { t: "**Redoks:** elektroner går fra ett stoff til et annet. Trykk og følg elektronet fra natrium til klor. Stoffet som *avgir* elektroner, blir **oksidert**. Stoffet som *tar opp* elektroner, blir **redusert**. De to skjer alltid samtidig.", f: F.bilde("ion", { utforsk: true }) },
    { t: "Vi kan dele en redoksreaksjon i to **halvreaksjoner** og se elektronene. Antall elektroner som avgis, må være lik antallet som tas opp. Huskeregel: oksidasjon **avgir**, reduksjon **tar opp**.", f: likninger([["Zn(s) -> Zn^2+(aq) + 2 e^-", "oksidasjon"], ["Cu^2+(aq) + 2 e^- -> Cu(s)", "reduksjon"], ["Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)", "samlet"]]) },
    { t: "**Forbrenning** er en rask redoksreaksjon med oksygen. Hydrokarboner gir @CO2@ og @H2O@ når det er nok oksygen. Er det for lite, dannes også karbonmonoksid, CO, og sot. CO er en giftig gass uten lukt. Derfor skal grill aldri brukes innendørs.", f: F.bilde("forbrenning", { utforsk: true }) },
    { t: "**Slik identifiserer du typen:** 1. Er et rent grunnstoff med på bare én side? Da er det redoks. 2. Går ioner i (aq) sammen til (s) uten at ladningen endres? Felling. 3. Har et @H^+@ byttet eier? Syre-base.", f: F.flyt(["Fritt grunnstoff på én side? Redoks", "Ioner blir til (s)? Felling", "H⁺ byttet eier? Syre-base"]) },
    { t: "**Observasjoner** gir hint, men er ikke bevis alene. Bobler kan komme fra både syre-base (@CO2@ fra natron) og redoks (@H2@ fra metall i syre). Ny farge, varme og bunnfall må tolkes sammen med det du vet om stoffene." },
    "**Husk:** ioner som finner sammen: felling. Protoner: syre-base. Elektroner: redoks. Se på likningen, ikke bare på hva du ser i glasset."
  ],
  Q: `
1 # Hva kjennetegner en fellingsreaksjon? # Det dannes et fast stoff fra ioner i løsning # Det dannes en gass som bobler ut av løsningen ~ Bobler kan komme av både syre-base- og redoksreaksjoner.|Et fast stoff løser seg opp i vann|Løsningen skifter alltid temperatur # To klare løsninger blir til en blanding med bunnfall. I likningen ser vi (aq) + (aq) → (s).
1 # Hva flytter seg i en syre-base-reaksjon? # et proton, @H^+@ # et elektron ~ Da er det en redoksreaksjon.|et nøytron|et oksygenmolekyl # Syren gir et proton, og basen tar imot. Slike reaksjoner kalles også protolyse.
1 # Hva er en redoksreaksjon? # En reaksjon der elektroner flytter seg # En reaksjon der protoner flytter seg ~ Det er en syre-base-reaksjon.|En reaksjon der bare gasser er med|En reaksjon som alltid krever lys # Navnet er satt sammen av **red**uksjon og **oks**idasjon.
12 # Hva skjer med et stoff som blir oksidert? # Det avgir elektroner # Det tar opp elektroner ~ Da blir det redusert.|Det avgir protoner|Det må ha reagert med oksygen ~ Ordet kommer fra oksygen, men brukes også når oksygen ikke er med. # Når sink blir til @Zn^2+@, har det avgitt to elektroner. Sink er oksidert.
2 # Hva dannes når metan brenner med nok oksygen? # karbondioksid og vann # karbonmonoksid og hydrogen ~ Karbonmonoksid dannes når det er for lite oksygen.|karbon og vann|karbondioksid og hydrogen # @CH4 + 2 O2 -> CO2 + 2 H2O@. Slik er det for alle hydrokarboner som brenner fullstendig. # # forbr
2 # Hvilken reaksjonstype er rusting? # redoks # felling ~ Rust er et fast stoff, men det starter med at jernet avgir elektroner til oksygen.|syre-base|ingen av dem # Jern avgir elektroner, og oksygen tar dem opp.
23 # Hvilket stoff blir redusert i @Mg + 2 H^+ -> Mg^2+ + H2@? # hydrogenionene # magnesium ~ Magnesium avgir elektroner og blir oksidert.|begge|ingen av dem # Hvert @H^+@ tar opp et elektron og blir til hydrogengass.
3 # Hvorfor kan ikke oksidasjon skje uten reduksjon? # Elektronene som avgis, må tas opp av noe # Begge krever høy temperatur for å starte|Begge krever at det er oksygen til stede|Atomene ville forsvunnet uten reduksjon # Frie elektroner blir ikke liggende igjen i en løsning. Det ene stoffet avgir like mange som det andre tar opp.
3 # Magnesium i saltsyre bobler. Natron i saltsyre bobler også. Hva er forskjellen? # Den første er redoks med @H2@, den andre syre-base med @CO2@ # Begge er syre-base-reaksjoner som gir @H2@|Den første er felling, den andre er redoks|Det er ingen forskjell, for begge gir samme gass # Magnesium gir elektroner til @H^+@. I natron tar hydrogenkarbonat imot @H^+@ og spaltes til @CO2@ og vann.
3 # En kobberplate ligger i en løsning med sølvioner. Det vokser fram sølvkrystaller, og løsningen blir blå. Hva er den blå fargen? # kobberioner som er dannet # sølvioner som har løst seg ~ Sølvioner er fargeløse.|kobber som har smeltet|vann som har reagert med sølv # @Cu + 2 Ag^+ -> Cu^2+ + 2 Ag@. Kobber avgir elektroner og går ut i løsningen som @Cu^2+@.
34 # Hvilken observasjon er det sikreste tegnet på en *fellingsreaksjon*? # To klare løsninger gir et bunnfall når de blandes # Temperaturen stiger når løsningene blandes ~ Varme kan komme fra alle reaksjonstypene.|Det bobler når et fast stoff legges i syre|En fast bit blir borte i løsningen # Et bunnfall fra to klare løsninger må komme av at ioner danner et tungtløselig stoff.
4 # Hvorfor er @2 Na + Cl2 -> 2 NaCl@ redoks, men ikke @Ag^+ + Cl^- -> AgCl@? # I den første får atomene ny ladning, i den andre ikke # I den første dannes et salt, i den andre ikke ~ Begge gir et salt.|Den andre reaksjonen er ikke balansert|Den første skjer i vann, den andre i luft # Natrium går fra 0 til 1+ og klor fra 0 til 1−. Sølv og klorid har samme ladning før og etter.
4 # Hvor mange elektroner flytter seg når @2 Al + 3 Cu^2+ -> 2 Al^3+ + 3 Cu@ skjer slik den står? # seks # to|tre ~ Tre er det hvert aluminiumatom avgir. Det er to av dem.|fem # To aluminiumatomer avgir tre hver: 6. Tre kobberioner tar opp to hver: 6.
45 # Når eddik helles på kalk, @CaCO3@, bobler det. Hva slags reaksjon er det? # syre-base, og gassen er @CO2@ # redoks, og gassen er @H2@ ~ Da måtte det vært et uedelt metall der.|redoks, og gassen er @O2@|felling, og gassen er luft # Karbonationet tar imot protoner fra etansyren og blir til karbondioksid og vann.
45 # Sink reagerer med kobberioner, men kobber reagerer ikke med sinkioner. Hva forteller det? # Sink avgir elektroner lettere enn kobber # Kobber avgir elektroner lettere enn sink|Sink er tyngre enn kobber og synker til bunns|Kobber danner aldri ioner i vann # Det metallet som lettest gir fra seg elektroner, blir til ioner. Vi sier at sink er mindre edelt enn kobber.
5 # En løsning gir gult bunnfall med @Pb^2+@ og blir brun når det tilsettes klorvann. Hvilket ion er i løsningen? # jodid # klorid ~ Blyklorid er hvitt.|sulfat ~ Blysulfat er hvitt.|nitrat ~ Nitrat gir aldri bunnfall med bly. # @PbI2@ er gult. Klor tar elektroner fra jodid, og det brune er jod: @Cl2 + 2 I^- -> 2 Cl^- + I2@.
5 # Hvorfor er @CO2 + H2O -> H2CO3@ ikke en redoksreaksjon? # Ingen av atomene endrer antall elektroner de rår over # Det er ikke noe oksygen med i reaksjonen|Reaksjonen skjer for sakte til å være redoks|Karbondioksid er en gass og ikke et ion # Karbon er bundet bare til oksygen både før og etter, og hydrogen og oksygen er også som før. Ingen grunnstoffer er i fri form, og ingen elektroner bytter eier.`,
  P: `
12 # Forbrenning er en redoksreaksjon. # Forbrenning er en fellingsreaksjon.
12 # Et stoff som tar opp elektroner, blir redusert. # Et stoff som tar opp elektroner, blir oksidert.
23 # Oksidasjon kan skje uten at oksygen er med. # Oksidasjon krever alltid at oksygen er med.
23 # Når et metall løses i syre, dannes det hydrogengass. # Når et metall løses i syre, dannes det karbondioksid.
34 # I en fellingsreaksjon beholder ionene ladningen sin. # I en fellingsreaksjon mister ionene ladningen sin.
45 # Bobler alene er ikke nok til å bestemme reaksjonstypen. # Bobler betyr alltid at reaksjonen er en redoksreaksjon.`,
  B: `
1234 # fellingsreaksjon # ioner i en løsning danner et tungtløselig stoff # felling|fellingsreaksjonen
1234 # oksidasjon # å avgi elektroner # =
1234 # reduksjon # å ta opp elektroner # =
234 # protolyse # overføring av et proton fra en syre til en base # syre-base-reaksjon
234 # forbrenning # en rask reaksjon med oksygen som gir varme og lys #
34 # halvreaksjon # en likning som viser bare oksidasjonen eller bare reduksjonen, med elektroner # halvreaksjonen
34 # bunnfall # det faste stoffet som skilles ut fra en løsning # bunnfallet`,
  S: [{ g: "123", sp: "Hvilken reaksjonstype er dette?", k: ["felling", "syre-base", "redoks"], hint: "Se etter (aq) som blir (s), etter H⁺ som bytter eier, og etter grunnstoffer uten ladning.", t: `
0 # kalk som setter seg i kaffetrakteren # Kalsiumioner og karbonat blir til fast @CaCO3@
0 # sølvioner og klorid gir hvitt bunnfall # @AgCl@ er tungtløselig
0 # kloakkvann renses ved at fosfat felles ut med aluminiumioner # Det dannes fast aluminiumfosfat
1 # natron nøytraliserer magesyre # Hydrogenkarbonat tar imot @H^+@
1 # saltsyre og natriumhydroksid gir vann # @H^+@ går til @OH^-@
1 # ammoniakk løses i vann og gir @OH^-@ # Ammoniakk tar et proton fra vann
2 # bensin brenner i en motor # Oksygen tar opp elektroner
2 # en spiker ruster # Jern avgir elektroner
2 # sink løses i saltsyre # Sink gir elektroner til @H^+@
2 # et batteri driver en lommelykt # Elektronene går gjennom lampen
2 # glukose forbrennes i cellene # Glukose blir oksidert av oksygen` }],
  X: [
    ["1234", 2.4, (r, n) => { const x = r.av(RTY); return { type: "valg", sp: `Hvilken reaksjonstype er dette?\n\n@${x[1]}@`, svar: RTN[x[0]], feil: Object.values(RTN).filter(y => y !== RTN[x[0]]), hint: "Endrer noe ladning? Bytter et proton eier? Eller setter ioner seg bare sammen?", losning: `${x[2]}. ${HVORDAN[x[0]]}` }; }],
    ["34", 1.6, (r, n) => { const t = r.av(["f", "s", "r"]), k = r.hel(2, 3), a = r.trekk(RTY.filter(x => x[0] === t), k), b = r.trekk(RTY.filter(x => x[0] !== t), 5 - k); return { type: "flervalg", sp: `Velg alle ${{ f: "fellingsreaksjonene", s: "syre-base-reaksjonene", r: "redoksreaksjonene" }[t]}.`, riktige: a.map(x => `@${x[1]}@`), feil: b.map(x => `@${x[1]}@`), hint: HVORDAN[t], losning: a.map(x => ({ t: `@${x[1]}@: ${x[2]}.` })) }; }],
    ["23", 1.8, (r, n) => { const x = r.av(REDP), ox = r.sjanse(.5); return { type: "valg", sp: `Hva blir ${ox ? "oksidert" : "redusert"} i reaksjonen?\n\n@${redl(x)}@`, svar: `@${ox ? x[0] : x[3]}@`, feil: [`@${ox ? x[3] : x[0]}@`, `@${x[1]}@`, `@${x[4]}@`], hint: `Å bli ${ox ? "oksidert er å avgi" : "redusert er å ta opp"} elektroner. Se på ladningen før og etter.`, hvis: { [`@${ox ? x[3] : x[0]}@`]: `Det stoffet blir ${ox ? "redusert" : "oksidert"}.`, [`@${x[1]}@`]: "Det er et produkt. Spør hva som reagerer.", [`@${x[4]}@`]: "Det er et produkt. Spør hva som reagerer." }, losning: `${stor(x[6])} går fra 0 til ${x[2]}+ og avgir elektroner (oksidasjon). ${stor(x[7])} tar dem opp (reduksjon).` }; }],
    ["45", 2, (r, n) => { const x = r.av(REDP), g = sfd(x[2], x[5]), tot = x[2] * x[5] / g; if (r.sjanse(.5)) return { type: "tall", sp: `Hvor mange elektroner flytter seg når reaksjonen skjer slik den står?\n\n@${redl(x)}@`, svar: tot, hint: "Hvor mange elektroner avgir hvert atom, og hvor mange atomer er det?", losning: { t: `Det avgis ${tot} og tas opp ${tot} elektroner.`, f: likninger([[`${x[0]} -> ${x[1]} + ${x[2]} e^-`, `oksidasjon, skjer ${tot / x[2]} gang${tot / x[2] > 1 ? "er" : ""}`], [`${x[3]} + ${x[5] > 1 ? x[5] + " " : ""}e^- -> ${x[4]}`, `reduksjon, skjer ${tot / x[5]} gang${tot / x[5] > 1 ? "er" : ""}`]]) } }; const l = rx(redl(x)); return { type: "balanser", sp: `Balanser redoksreaksjonen. Husk at ladningen også må stemme.`, venstre: l.venstre, hoyre: l.hoyre, svar: l.k, ...(l.k.every(q => q === 1) ? { lett: true } : {}), hint: "Antall elektroner som avgis, må være likt antallet som tas opp.", losning: `Hvert ${x[0]} avgir ${x[2]} elektroner, og hvert @${x[3]}@ tar opp ${x[5]}. Da blir det @${redl(x)}@.` }; }],
    ["5", 1.6, r => { const x = r.av(REDP), a = r.sjanse(.5), riktig = a ? `${x[0]} -> ${x[1]} + ${x[2]} e^-` : `${x[3]} + ${x[5] > 1 ? x[5] + " " : ""}e^- -> ${x[4]}`, e = q => q > 1 ? q + " e^-" : "e^-", feil = a ? [`${x[0]} + ${e(x[2])} -> ${x[1]}`, `${x[0]} -> ${x[1]} + ${e(x[2] === 2 ? 3 : 2)}`, `${x[1]} + ${e(x[2])} -> ${x[0]}`] : [`${x[3]} -> ${x[4]} + ${e(x[5])}`, `${x[4]} -> ${x[3]} + ${e(x[5])}`, `${x[3]} + ${e(x[5] === 2 ? 1 : 2)} -> ${x[4]}`]; return { type: "valg", sp: `Hvilken halvreaksjon viser ${a ? "oksidasjonen" : "reduksjonen"} i denne reaksjonen?\n\n@${redl(x)}@`, svar: `@${riktig}@`, feil: feil.map(y => `@${y}@`), hint: `${a ? "Oksidasjon: elektronene står til høyre, som et produkt." : "Reduksjon: elektronene står til venstre og tas opp."} Sjekk også ladningen.`, losning: `Riktig er @${riktig}@. Ladningen er lik på begge sider.` }; }],
    ["12", 1, paaBilde("forbrenning", ["oksygen", "co2", "vann", "flamme", "stearin"])]
  ],
  rask: `
Elektroner flytter seg # redoks # felling|syre-base
Et proton flytter seg # syre-base # felling|redoks
(aq) + (aq) → (s) # felling # redoks|syre-base
Å avgi elektroner # oksidasjon # reduksjon|protolyse|felling
Å ta opp elektroner # reduksjon # oksidasjon|protolyse|felling
Propan brenner # redoks # felling|syre-base
HCl + NaOH # syre-base # felling|redoks
Ag⁺ + Cl⁻ # felling # redoks|syre-base
Zn + Cu²⁺ # redoks # felling|syre-base
Gass fra Mg i syre # H₂ # CO₂|O₂|Cl₂
Gass fra kalk i syre # CO₂ # H₂|O₂|N₂
Jern ruster # redoks # felling|syre-base
Fe → Fe²⁺ + 2 e⁻ # oksidasjon # reduksjon|felling|protolyse`
});
// Reaksjoner til regneoppgaver: likning, [navn i samme rekkefølge], hverdag
const STO = [
  ["2 Mg + O2 -> 2 MgO", ["magnesium", "oksygen", "magnesiumoksid"]], ["CH4 + 2 O2 -> CO2 + 2 H2O", ["metan", "oksygen", "karbondioksid", "vann"]], ["C3H8 + 5 O2 -> 3 CO2 + 4 H2O", ["propan", "oksygen", "karbondioksid", "vann"]],
  ["2 C8H18 + 25 O2 -> 16 CO2 + 18 H2O", ["oktan", "oksygen", "karbondioksid", "vann"]], ["C2H5OH + 3 O2 -> 2 CO2 + 3 H2O", ["etanol", "oksygen", "karbondioksid", "vann"]], ["CaCO3 -> CaO + CO2", ["kalsiumkarbonat", "kalsiumoksid", "karbondioksid"]],
  ["Fe2O3 + 3 CO -> 2 Fe + 3 CO2", ["jern(III)oksid", "karbonmonoksid", "jern", "karbondioksid"]], ["N2 + 3 H2 -> 2 NH3", ["nitrogen", "hydrogen", "ammoniakk"]], ["2 NaHCO3 -> Na2CO3 + CO2 + H2O", ["natriumhydrogenkarbonat", "natriumkarbonat", "karbondioksid", "vann"]],
  ["Mg + 2 HCl -> MgCl2 + H2", ["magnesium", "hydrogenklorid", "magnesiumklorid", "hydrogen"]], ["4 Al + 3 O2 -> 2 Al2O3", ["aluminium", "oksygen", "aluminiumoksid"]], ["C6H12O6 -> 2 C2H5OH + 2 CO2", ["glukose", "etanol", "karbondioksid"]],
  ["CaCO3 + 2 HCl -> CaCl2 + CO2 + H2O", ["kalsiumkarbonat", "hydrogenklorid", "kalsiumklorid", "karbondioksid", "vann"]], ["C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O", ["glukose", "oksygen", "karbondioksid", "vann"]], ["2 H2 + O2 -> 2 H2O", ["hydrogen", "oksygen", "vann"]], ["2 Al2O3 -> 4 Al + 3 O2", ["aluminiumoksid", "aluminium", "oksygen"]]
].map(([s, navn]) => { const x = rx(s); return { ...x, navn, f: x.venstre.concat(x.hoyre), nv: x.venstre.length }; });
const faktor = (a, b) => a === b ? "1" : `\\frac{${b}}{${a}}`, forh = (x, i, j) => `Forholdet ${x.navn[i]} : ${x.navn[j]} er ${x.k[i]} : ${x.k[j]}.`;
FIG.forh = () => F.partikkelboks({ N2: 2, H2: 6 }, { merk: true });
// Masse til masse, i tre steg
const mtilm = (x, i, j, m, o = {}) => { const Mi = molmasse(x.f[i]), Mj = molmasse(x.f[j]), ni = m / Mi, nj = ni * x.k[j] / x.k[i], sv = nj * Mj; return { sv, linjer: [[`n(${tkst("@" + x.f[i] + "@")})=${br(`${gt(m)} \\text{ g}`, `${mm(x.f[i])} \\text{ g/mol}`)}=${gt(ni, 4)} \\text{ mol}`, "1. fra gram til mol"], [`n(${tkst("@" + x.f[j] + "@")})=${gt(ni, 4)} \\text{ mol}${x.k[i] === x.k[j] ? "" : ` \\cdot ${faktor(x.k[i], x.k[j])}`}=${gt(nj, 4)} \\text{ mol}`, `2. molforholdet er ${x.k[i]} : ${x.k[j]}`], [`m(${tkst("@" + x.f[j] + "@")})=${gt(nj, 4)} \\text{ mol} \\cdot ${mm(x.f[j])} \\text{ g/mol}=${gt(sv)} \\text{ g}`, "3. fra mol til gram, tre gjeldende siffer"]] }; };
kjemi({
  id: "kj1-stokiometri", navn: "Støkiometri", ikon: "🧮", om: "Regn ut hvor mye som reagerer, og hvor mye som dannes.",
  tips: "Gå alltid via mol: gram til mol, bruk forholdet i likningen, og mol til gram.",
  forklar: () => [
    { t: "En oppskrift på vafler sier 2 egg til 4 dl melk. Lager du dobbelt så mye, dobler du alt. En balansert likning er også en oppskrift, men den er skrevet i **mol**, ikke i gram.", f: likninger([["N2 + 3 H2 -> 2 NH3", "1 mol nitrogen trenger 3 mol hydrogen og gir 2 mol ammoniakk"]]) },
    { t: "Se på boksen: to nitrogenmolekyler trenger seks hydrogenmolekyler. Koeffisientene gir **molforholdet** 1 : 3 : 2. Det er antall partikler som følger likningen. Massen gjør det ikke, for partiklene veier ulikt mye.", f: F.partikkelboks({ N2: 2, H2: 6 }, { merk: true }) },
    { t: "Derfor går alle regnestykker i **tre steg**. Først fra det du vet til mol. Så molforholdet. Til slutt fra mol til det du vil vite.", f: F.flyt(["masse av A", "mol A (del på M)", "mol B (bruk forholdet)", "masse av B (gang med M)"]) },
    { t: "**Eksempel:** Hvor mye karbondioksid dannes når 22,0 g propan brenner? Likningen er @C3H8 + 5 O2 -> 3 CO2 + 4 H2O@. 1 mol propan gir 3 mol @CO2@.", f: F.steg(mtilm(STO[2], 0, 2, 22).linjer) },
    { t: "Overrasker det deg at @CO2@ veier tre ganger så mye som propanen? Oksygenet kommer fra lufta. Massen er fortsatt bevart: propan + oksygen = karbondioksid + vann.", f: F.bilde("forbrenning", { utforsk: true }) },
    { t: "**Hvilken vei skal forholdet?** Spør: «Hvor mange mol B for hver mol A?» Det du vil finne, står øverst i brøken.", f: F.steg([["n(B)=n(A) \\cdot \\frac{\\text{koeffisient B}}{\\text{koeffisient A}}", "det du søker, øverst"]]) },
    { t: "**Gasser** kan du regne med volum. Med molvolumet V_m blir V = n · V_m. Og siden like volumer av gasser har like mange partikler, kan du for gasser bruke molforholdet direkte på volumene.".replace(/V_m/g, "$V_m$"), f: F.steg([["V=n \\cdot V_m", "24,5 L/mol ved 25 °C"], ["V(\\text{CO}_2)=0,200 \\text{ mol} \\cdot 24,5 \\text{ L/mol}=4,90 \\text{ L}", "0,200 mol karbondioksid"]]) },
    { t: "**Kontroller svaret:** Er det rimelig? Er enhetene riktige? Har du like mange gjeldende siffer som i det minst nøyaktige tallet i oppgaven? Koeffisientene i likningen er nøyaktige tall og begrenser ikke antall siffer." },
    "**Husk:** balansert likning, mol, forhold, svar. Aldri gram mot gram direkte."
  ],
  Q: `
1 # Hva forteller koeffisientene i en balansert likning? # forholdet mellom stoffmengdene # forholdet mellom massene ~ Partiklene veier ulikt mye, så massene følger ikke koeffisientene.|hvor fort reaksjonen går|hvor mye varme som dannes # @2 H2 + O2 -> 2 H2O@ betyr 2 mol hydrogen for hver mol oksygen.
1 # I @N2 + 3 H2 -> 2 NH3@: Hvor mange mol hydrogen trengs til 1 mol nitrogen? # 3 mol # 1 mol|2 mol ~ To er koeffisienten til ammoniakk.|6 mol # Koeffisientene er 1 for nitrogen og 3 for hydrogen. # # forh
1 # Hva er det første du gjør når du skal regne på en reaksjon? # skrive en balansert likning # gjøre om volum til masse|runde av tallene i oppgaven|anta at stoffene reagerer gram mot gram # Uten riktige koeffisienter blir molforholdet feil, og da blir svaret feil.
2 # Hvorfor går vi via mol når vi skal finne massen av et produkt? # Likningen gir forholdet mellom antall partikler, ikke masser # Mol er en mer nøyaktig enhet enn gram ~ Enheten har ingenting med nøyaktigheten å gjøre.|Massen er ikke bevart i reaksjoner|Det er umulig å veie stoffene direkte # 1 mol @O2@ veier 32,00 g og 1 mol @H2@ veier 2,02 g. Bare antallet følger likningen.
23 # 1 mol karbon brenner til karbondioksid. Hva kan du si om massen av @CO2@? # Den er omtrent 44 g, altså større enn massen av karbonet # Den er omtrent 12 g, siden massen er bevart ~ Massen av *alt* er bevart. Oksygenet må regnes med.|Den er omtrent 28 g, siden bare ett oksygenatom blir med|Den er null, siden gasser ikke har masse # Karbonet veier 12,01 g og oksygenet som bindes 32,00 g. Til sammen 44,01 g.
3 # I @2 CO + O2 -> 2 CO2@ er alle stoffene gasser ved samme trykk og temperatur. Hvor mye @O2@ trengs til 10 L CO? # 5 L # 10 L ~ Forholdet CO : @O2@ er 2 : 1.|20 L ~ Forholdet er snudd.|24,5 L # Like volumer har like mange partikler, så molforholdet gjelder også for volumene: 10 L / 2 = 5 L.
3 # En elev skal finne massen av @CO2@ fra 10 g @CaCO3@ og svarer 10 g. Hva er feilen? # Eleven har brukt molforholdet 1 : 1 på gram # Eleven har glemt å balansere likningen ~ @CaCO3 -> CaO + CO2@ er balansert.|Eleven har regnet med feil antall gjeldende siffer|Eleven har brukt avogadrokonstanten feil # Forholdet 1 : 1 gjelder mol. 10 g er 0,100 mol, og 0,100 mol @CO2@ veier 4,4 g.
34 # Hvor mange mol atomer er det i 2 mol @H2SO4@? # 14 mol # 7 mol ~ Det er i 1 mol.|2 mol|8 mol ~ Det er bare oksygenatomene. # Hver formelenhet har 2 + 1 + 4 = 7 atomer. 2 mol · 7 = 14 mol.
4 # To like store masser metan og oktan brenner. Hvilken gir mest @CO2@ per gram? # oktan # metan ~ Metan har mer hydrogen per karbonatom og gir mindre @CO2@ per gram.|like mye, for massen er lik|det kan ikke regnes ut # Metan er 75 % karbon og oktan 84 %. Mer karbon per gram gir mer @CO2@: 2,74 g mot 3,08 g.
4 # Når @CaCO3@ varmes i en åpen digel, minker massen fra 5,00 g til 2,80 g. Hva har skjedd? # Alt er spaltet, for 2,20 g @CO2@ er gått ut # Halvparten er spaltet, for massen er nesten halvert ~ Regn ut hvor mye @CO2@ som *kan* dannes.|Stoffet har smeltet uten å reagere|Digelen har lekket fast stoff # 5,00 g er 0,0500 mol, som kan gi 0,0500 · 44,01 = 2,20 g @CO2@. Det stemmer med massetapet.
5 # Hva bør du gjøre hvis du skal finne formelen til et oksid av magnesium med forsøk? # veie metallet før og oksidet etter forbrenningen # måle temperaturen i flammen under hele forsøket|måle volumet av metallet før forsøket|telle hvor mange gnister som kommer # Forskjellen i masse er oksygenet. Regn begge om til mol, og finn det enkleste forholdet.
5 # Magnesium brennes i en digel med lokk. Resultatet viser *for lite* oksygen i oksidet. Hva kan forklare det? # Noe av magnesiumet brant ikke, eller noe oksid forsvant som røyk # Magnesiumet tok opp mer oksygen enn det skulle|Digelen ble veid med for høy temperatur begge ganger|Magnesium reagerer aldri med oksygen i luft # Blir metall igjen eller støv borte, måler vi for liten masse etter reaksjonen, og oksygenet ser ut til å være for lite.`,
  P: `
12 # Koeffisientene gir forholdet mellom stoffmengdene. # Koeffisientene gir forholdet mellom massene.
12 # Total masse før og etter reaksjonen er lik. # Total stoffmengde før og etter reaksjonen er alltid lik.
23 # For gasser ved samme trykk og temperatur følger volumene koeffisientene. # For alle stoffer, også faste, følger volumene koeffisientene.
34 # Koeffisienter er nøyaktige tall og begrenser ikke antall gjeldende siffer. # Koeffisienten 2 gjør at svaret bare kan ha ett gjeldende siffer.
45 # Et stoff med stor molmasse gir færre mol per gram. # Et stoff med stor molmasse gir flere mol per gram.`,
  B: `
1234 # støkiometri # beregning av mengder i kjemiske reaksjoner # støkiometrien
1234 # molforhold # forholdet mellom stoffmengdene, gitt av koeffisientene # molforholdet
1234 # koeffisient # tallet foran en formel i en likning # koeffisienten
234 # stoffmengde # antall partikler målt i mol # stoffmengden
234 # molmasse # massen av ett mol av et stoff # molmassen`,
  R: `
1234 # Sett i rekkefølge: Fra massen av A til massen av B. # Skriv og balanser likningen|Regn massen av A om til mol|Bruk molforholdet til å finne mol B|Regn mol B om til masse|Rund av og sett på enhet # Alt går via mol, og avrundingen kommer til slutt.`,
  X: [
    ["12", 3, (r, n) => { const x = r.av(STO.filter(y => y.f.length > 2 && (n > 1 || Math.max(...y.k) < 7))), i = r.hel(0, x.nv - 1), j = r.av(x.f.map((_, q) => q).filter(q => q !== i)), t = x.k[i] * r.hel(1, 4) * r.av([.1, .5, 1, .2]), a = +t.toFixed(3), b = a * x.k[j] / x.k[i], ut = j >= x.nv; return { type: "tall", sp: `@${x.s}@\n\nHvor mange mol ${x.navn[j]} ${ut ? "dannes av" : "trengs til"} ${tall(a)} mol ${x.navn[i]}?`, svar: +b.toFixed(4), tol: b * .006, enhet: "mol", hint: `Les av koeffisientene til ${x.navn[i]} og ${x.navn[j]}.`, losning: { t: forh(x, i, j), f: F.steg([[`n=${tall(a)} \\text{ mol} \\cdot ${faktor(x.k[i], x.k[j])}=${tall(+b.toFixed(4))} \\text{ mol}`, "det du søker, øverst i brøken"]]) } }; }],
    ["34", 3.6, (r, n) => { const x = r.av(STO), i = r.hel(0, x.nv - 1), j = r.av(x.f.map((_, q) => q).filter(q => q !== i && (q >= x.nv || n > 3))), m = siffer(r.hel(200, 4000) / 100, 3)[0], u = mtilm(x, i, j, m); return regneoppg(`@${x.s}@\n\nHvor mange gram ${x.navn[j]} ${j >= x.nv ? "dannes når" : "trengs når"} ${gs(m)} g ${x.navn[i]} reagerer fullstendig? Molmassene er ${mm(x.f[i])} g/mol (@${x.f[i]}@) og ${mm(x.f[j])} g/mol (@${x.f[j]}@).`, u.sv, "g", u.linjer, { hint: "Tre steg: gram til mol, molforholdet, mol til gram.", hvis: x.k[i] !== x.k[j] ? { [tall(siffer(m / molmasse(x.f[i]) * molmasse(x.f[j]), 3)[0])]: "Du har glemt molforholdet i likningen." } : undefined }); }],
    ["45", 2, (r, n) => { const x = r.av(STO.filter(y => y.f.some(f => ["CO2", "H2", "O2", "NH3"].includes(f)))), j = r.av(x.f.map((_, q) => q).filter(q => ["CO2", "H2", "O2"].includes(x.f[q]))) ?? x.f.length - 1, i = r.av(x.f.map((_, q) => q).filter(q => q !== j && q < x.nv && !["CO2", "H2", "O2", "N2", "CO"].includes(x.f[q]))) ?? (j === 0 ? 1 : 0), m = siffer(r.hel(100, 2500) / 100, 3)[0], M = molmasse(x.f[i]), ni = m / M, nj = ni * x.k[j] / x.k[i], V = nj * 24.5; return regneoppg(`@${x.s}@\n\nHvor mange liter ${x.navn[j]} ${j >= x.nv ? "dannes av" : "går med til"} ${gs(m)} g ${x.navn[i]}, målt ved 25 °C? Molmassen til @${x.f[i]}@ er ${mm(x.f[i])} g/mol, og molvolumet er 24,5 L/mol.`, V, "L", [[`n(${tkst("@" + x.f[i] + "@")})=${br(`${gt(m)} \\text{ g}`, `${mm(x.f[i])} \\text{ g/mol}`)}=${gt(ni, 4)} \\text{ mol}`, "fra gram til mol"], [`n(${tkst("@" + x.f[j] + "@")})=${gt(ni, 4)} \\text{ mol} \\cdot ${faktor(x.k[i], x.k[j])}=${gt(nj, 4)} \\text{ mol}`, "molforholdet"], [`V=${gt(nj, 4)} \\text{ mol} \\cdot 24,5 \\text{ L/mol}=${gt(V)} \\text{ L}`, "fra mol til volum"]], { hint: "Samme tre steg som ellers, men til slutt ganger du med molvolumet." }); }],
    ["5", 2, r => { const [me, navn, q] = r.av([["Mg", "magnesium", 1], ["Zn", "sink", 1], ["Ca", "kalsium", 1], ["Fe", "jern", 1]]), m = siffer(r.hel(120, 900) / 1000, 3)[0], V = siffer(m / AM[me] * 24.5 * 1000, 3)[0], M = m / (V / 1000 / 24.5); const and = [["Mg", "magnesium"], ["Zn", "sink"], ["Ca", "kalsium"], ["Fe", "jern"]].filter(x => x[0] !== me); return { type: "valg", sp: `Et ukjent metall X løses i syre: @X + 2 H^+ -> X^2+ + H2@. ${gs(m)} g av metallet gir ${gs(V)} mL hydrogen ved 25 °C (24,5 L/mol). Hvilket metall er det?`, svar: `${navn} (${tall(AM[me], 2)} g/mol)`, feil: and.map(x => `${x[1]} (${tall(AM[x[0]], 2)} g/mol)`), hint: "Finn mol hydrogen. Molforholdet er 1 : 1. Regn så ut molmassen, M = m / n.", losning: { t: `Molmassen passer med ${navn}.`, f: F.steg([[`n(\\text{H}_2)=${br(`${gt(V / 1000, 3)} \\text{ L}`, "24,5 \\text{ L/mol}")}=${gt(V / 24500)} \\text{ mol}`, "samme stoffmengde metall"], [`M=${br(`${gt(m)} \\text{ g}`, `${gt(V / 24500)} \\text{ mol}`)}=${gt(m / siffer(V / 24500, 3)[0])} \\text{ g/mol}`, "sammenlign med periodesystemet"]]) } }; }],
    ["5", 1.6, r => { const f = r.av([["CuSO4*5H2O", "CuSO4", 5], ["MgSO4*7H2O", "MgSO4", 7], ["CaCl2*2H2O", "CaCl2", 2], ["Na2CO3*10H2O", "Na2CO3", 10], ["CaSO4*2H2O", "CaSO4", 2]]), m = siffer(r.hel(200, 900) / 100, 3)[0], n = m / molmasse(f[0]), ms = Math.round(n * molmasse(f[1]) * 1000) / 1000, mv = m - ms, ns = ms / molmasse(f[1]), nv = mv / 18.02; return { type: "tall", sp: `${gs(m)} g av et salt med krystallvann, @${f[1]}@ · *x* @H2O@, varmes til vannet er borte. Da er det igjen ${tall(ms, 2)} g. Hva er *x*? Molmassene er ${mm(f[1])} g/mol for det vannfrie saltet og 18,02 g/mol for vann.`, svar: f[2], hint: "Finn massen av vannet, regn begge om til mol, og del.", losning: { t: `x = ${f[2]}.`, f: F.steg([[`n(\\text{vann})=${br(`${tall(m - +ms.toFixed(2), 2)} \\text{ g}`, "18,02 \\text{ g/mol}")}=${gt(nv)} \\text{ mol}`, "massen som forsvant"], [`n(\\text{salt})=${br(`${tall(ms, 2)} \\text{ g}`, `${mm(f[1])} \\text{ g/mol}`)}=${gt(ns)} \\text{ mol}`, "det som er igjen"], [`x=${br(gt(nv), gt(ns))} \\approx ${f[2]}`, "nærmeste hele tall"]]) } }; }]
  ],
  rask: (r, n) => { const x = r.av(STO.filter(y => Math.max(...y.k) < 7)), i = r.hel(0, x.nv - 1), j = r.hel(x.nv, x.f.length - 1), a = x.k[i], b = x.k[j]; return { q: `@${x.f[i]}@ : @${x.f[j]}@ i\n@${x.s}@`, svar: `${a} : ${b}`, feil: r.trekk([...new Set([`${b} : ${a}`, `${a + 1} : ${b}`, `${a} : ${b + 1}`, `${a + 1} : ${b + 2}`, "1 : 1", "3 : 1"])].filter(y => y !== `${a} : ${b}` && !(() => { const [p, q] = y.split(" : ").map(Number); return p * b === q * a; })()), 3) }; }
});
// Reaksjoner med to reaktanter til oppgaver om begrensende reaktant: likning, navn, hvilket produkt vi ser på
const BEG = [["N2 + 3 H2 -> 2 NH3", ["nitrogen", "hydrogen", "ammoniakk"], 2], ["2 H2 + O2 -> 2 H2O", ["hydrogen", "oksygen", "vann"], 2], ["2 Mg + O2 -> 2 MgO", ["magnesium", "oksygen", "magnesiumoksid"], 2], ["Fe + S -> FeS", ["jern", "svovel", "jern(II)sulfid"], 2], ["2 Al + 3 Cl2 -> 2 AlCl3", ["aluminium", "klor", "aluminiumklorid"], 2], ["CaCO3 + 2 HCl -> CaCl2 + CO2 + H2O", ["kalsiumkarbonat", "hydrogenklorid", "kalsiumklorid", "karbondioksid", "vann"], 3], ["CH4 + 2 O2 -> CO2 + 2 H2O", ["metan", "oksygen", "karbondioksid", "vann"], 2], ["4 Al + 3 O2 -> 2 Al2O3", ["aluminium", "oksygen", "aluminiumoksid"], 2], ["Fe2O3 + 3 CO -> 2 Fe + 3 CO2", ["jern(III)oksid", "karbonmonoksid", "jern", "karbondioksid"], 2]].map(([s, navn, p]) => { const x = rx(s); return { ...x, navn, p, f: x.venstre.concat(x.hoyre), nv: x.venstre.length }; });
const ATOK = [["CH4 + 2 O2 -> CO2 + 2 H2O", 0], ["C2H4 + H2O -> C2H5OH", 2, "etanol", "etanol fra eten"], ["C6H12O6 -> 2 C2H5OH + 2 CO2", 1, "etanol", "etanol ved gjæring av glukose"], ["Fe2O3 + 3 CO -> 2 Fe + 3 CO2", 2, "jern", "jern i en masovn"], ["CaCO3 -> CaO + CO2", 1, "kalsiumoksid", "brent kalk fra kalkstein"], ["2 Al2O3 -> 4 Al + 3 O2", 1, "aluminium", "aluminium ved elektrolyse"], ["N2 + 3 H2 -> 2 NH3", 2, "ammoniakk", "ammoniakk av grunnstoffene"], ["CH4 + H2O -> CO + 3 H2", 3, "hydrogen", "hydrogen fra metan og damp"], ["2 H2O -> 2 H2 + O2", 1, "hydrogen", "hydrogen ved elektrolyse av vann"], ["TiCl4 + 2 Mg -> Ti + 2 MgCl2", 2, "titan", "titan med magnesium"], ["CuO + H2 -> Cu + H2O", 2, "kobber", "kobber fra kobberoksid"]].slice(1).map(([s, i, navn, hva]) => { const x = rx(s), f = x.venstre.concat(x.hoyre); return { ...x, f, i, navn, hva, sum: x.venstre.reduce((a, g, q) => a + x.k[q] * Mt(g), 0), pr: x.k[i] * Mt(f[i]) }; });
FIG.over = () => F.partikkelboks({ O2: 5, H2: 4 }, { merk: true });
kjemi({
  id: "kj1-utbytte", navn: "Begrensende reaktant og utbytte", ikon: "🎯", om: "Hva stopper reaksjonen, hvor mye kan det bli, og hvor mye fikk vi?",
  tips: "Regn alt om til mol, og del på koeffisienten. Den reaktanten som gir lavest tall, er begrensende.",
  forklar: () => [
    { t: "Du har 10 brødskiver og 3 osteskiver, og hver ostesmørbrød skal ha to brødskiver og én osteskive. Du får tre smørbrød. Osten tar slutt først, så den **begrenser**. Brødet er i **overskudd**. Slik er det i kjemien også.".replace("hver ostesmørbrød", "hvert smørbrød"), f: F.tabell([["", "Har", "Trenger til ett", "Holder til"], ["brød", "10", "2", "5"], ["ost", "3", "1", "3"]]) },
    { t: "I boksen er det 4 hydrogenmolekyler og 5 oksygenmolekyler. Reaksjonen er @2 H2 + O2 -> 2 H2O@. Hydrogen holder til 4 / 2 = 2 omganger, oksygen til 5. Da er det **hydrogen** som begrenser, og 3 @O2@ blir igjen.", f: F.partikkelboks({ O2: 5, H2: 4 }, { merk: true }) },
    { t: "**Slik finner du den begrensende reaktanten:** regn begge om til mol, og del på koeffisienten i likningen. Lavest tall begrenser. Vi har 8,40 g @N2@ og 1,50 g @H2@ i @N2 + 3 H2 -> 2 NH3@:", f: F.steg([["n(\\text{N}_2)=\\frac{8,40}{28,02}=0,2998 \\text{ mol}", "delt på 1: 0,2998"], ["n(\\text{H}_2)=\\frac{1,50}{2,02}=0,7426 \\text{ mol}", "delt på 3: 0,2475"], ["0,2475 < 0,2998", "hydrogen begrenser"]]) },
    { t: "Alt av produkt regnes ut fra den **begrensende** reaktanten. Det gir **teoretisk utbytte**, det meste vi kan få. Her: 0,7426 mol @H2@ gir to tredeler så mye @NH3@.", f: F.steg([["n(\\text{NH}_3)=0,7426 \\text{ mol} \\cdot \\frac{2}{3}=0,4950 \\text{ mol}", "molforholdet"], ["m(\\text{NH}_3)=0,4950 \\text{ mol} \\cdot 17,04 \\text{ g/mol}=8,44 \\text{ g}", "teoretisk utbytte"]]) },
    { t: "På laben får vi nesten alltid mindre: noe henger igjen i filteret, noe reagerer til andre stoffer, og noen reaksjoner stopper før alt er brukt. **Prosentvis utbytte** sammenligner det vi fikk, med det vi kunne fått.", f: F.steg([["\\text{utbytte}=\\frac{\\text{faktisk masse}}{\\text{teoretisk masse}} \\cdot 100 \\%", "formelen"], ["\\text{utbytte}=\\frac{6,33 \\text{ g}}{8,44 \\text{ g}} \\cdot 100 \\%=75,0 \\%", "hvis vi fikk 6,33 g"]]) },
    { t: "Får du *over* 100 %? Da er det ikke skapt noe nytt stoff. Produktet er trolig vått eller urent. Tørk det til massen ikke endrer seg lenger.", f: F.bilde("sugfilter", { utforsk: true }) },
    { t: "Et høyt utbytte er ikke det samme som lite avfall. **Atomøkonomi** sier hvor stor del av massen til *reaktantene* som ender i produktet vi vil ha. Når jern lages i en masovn, havner bare 45,8 % av massen i jernet. Resten blir @CO2@.", f: F.steg([["\\text{atomøkonomi}=\\frac{M(\\text{ønsket produkt})}{M(\\text{alle reaktantene})} \\cdot 100 \\%", "med koeffisientene"], ["\\text{Fe: } \\frac{2 \\cdot 55,85}{159,70+3 \\cdot 28,01} \\cdot 100 \\%=45,8 \\%", "masovnen"]]) },
    "**Husk:** Begrensende reaktant bestemmer hvor mye. Utbytte sier hvor flinke vi var. Atomøkonomi sier hvor god selve reaksjonen er."
  ],
  Q: `
1 # Hva er den begrensende reaktanten? # Stoffet som tar slutt først # Stoffet vi har minst masse av ~ Det kan være, men trenger ikke. Molmasse og molforhold avgjør.|Stoffet som reagerer saktest|Stoffet som blir til overs # Når den ene reaktanten er brukt opp, stopper reaksjonen, uansett hvor mye det er av den andre.
1 # Hva er teoretisk utbytte? # Den største mengden produkt som er mulig # Den mengden produkt vi faktisk veier ~ Det er det faktiske utbyttet.|Den mengden reaktant som blir til overs|Den mengden vi pleier å få på laben # Vi regner det ut fra den begrensende reaktanten og likningen, som om alt går perfekt.
1 # Du veier 8,0 g produkt. Det teoretiske utbyttet er 10,0 g. Hva er utbyttet i prosent? # 80 % # 125 % ~ Brøken er snudd: faktisk skal deles på teoretisk.|18 %|20 % ~ Det er tapet. # 8,0 / 10,0 · 100 % = 80 %.
12 # I @2 H2 + O2 -> 2 H2O@ har vi 4 @H2@ og 5 @O2@. Hvor mange @O2@ blir igjen? # 3 # 0|1 ~ Oksygen brukes i forholdet 1 for hver 2 @H2@.|2 ~ To brukes opp. # 4 @H2@ trenger 2 @O2@. Da er det 5 − 2 = 3 igjen. # # over
2 # Hva skjer hvis du bruker mer av reaktanten som alt er i overskudd? # Mengden produkt blir den samme # Mengden produkt dobles|Reaksjonen går baklengs|Den andre reaktanten blir til overs # Den begrensende reaktanten er fortsatt den samme mengden, og den bestemmer hvor mye produkt det blir.
23 # Hva er den vanligste grunnen til at utbyttet er over 100 %? # Produktet er vått eller forurenset # Reaksjonen har laget ekstra atomer ~ Atomer blir ikke til i kjemiske reaksjoner.|Den begrensende reaktanten var i overskudd|Molforholdet er ulikt 1 : 1 # Vann eller urenheter veier med. Tørk stoffet til konstant masse, og vei på nytt.
3 # Hvorfor bruker man ofte overskudd av den billigste reaktanten? # Da blir mer av den dyre reaktanten brukt opp # Da blir atomøkonomien bedre ~ Overskuddet endrer ikke atomøkonomien i likningen, og gir mer rester.|Da stopper reaksjonen tidligere|Da trenger man ikke balansere likningen # Er den ene i overskudd, blir den dyre den begrensende. Mest mulig av den blir til produkt.
3 # Hvilket tap øker når du skyller bunnfallet på filteret med veldig mye vann? # Noe av produktet løser seg og går i filtratet # Noe av produktet fordamper fra filteret|Produktet reagerer med filterpapiret|Vannet gjør at reaktantene blir dannet på nytt # Også tungtløselige stoffer løser seg litt. Derfor skyller vi med små mengder kaldt løsemiddel.
34 # Hvilken reaksjon har 100 % atomøkonomi? # @C2H4 + H2O -> C2H5OH@ # @C6H12O6 -> 2 C2H5OH + 2 CO2@|@CaCO3 -> CaO + CO2@|@CuO + H2 -> Cu + H2O@ # Det er bare ett produkt, så alle atomene havner i det. I de andre blir det dannet et stoff til.
4 # En reaksjon har 95 % utbytte og 40 % atomøkonomi. Hva er riktig? # Det blir mye avfall selv om reaksjonen går godt # Det blir lite avfall fordi utbyttet er høyt ~ Utbyttet måler bare det ønskede produktet mot det som er mulig.|Tallene kan ikke stemme, for de skal være like|60 % av reaktantene reagerer ikke # Nesten alt reagerer, men 60 % av massen går til biprodukter som må brukes til noe eller håndteres.
4 # To elever lager det samme stoffet. Den ene får 92 % og den andre 65 %. Hvorfor kan 65 % likevel være det beste resultatet? # Produktet kan være renere # Lavt utbytte betyr alltid at stoffet er rent ~ «Alltid» er for sterkt. Lavt utbytte kan også skyldes søl.|65 % er nærmere halvparten av teoretisk utbytte|Atomøkonomien er høyere når utbyttet er lavt # Et stoff som er omkrystallisert, mister litt masse, men blir renere. Utbyttet må ses sammen med for eksempel smeltepunktet.
45 # En syntese har tre trinn med 90 % utbytte hver. Hva er det samlede utbyttet? # omtrent 73 % # 90 % ~ Tapet skjer i hvert trinn.|270 %|omtrent 30 % # 0,90 · 0,90 · 0,90 = 0,729. Derfor er korte synteser ofte bedre enn lange.
5 # Du blander like mange gram magnesium og svovel, og de reagerer til MgS. Hva er begrensende? # svovel # magnesium ~ Magnesium er lettest per mol, så samme masse gir flest mol.|ingen, for massene er like|det kan ikke avgjøres # Molmassen er 24,31 for Mg og 32,06 for S. Samme masse gir færre mol svovel, og forholdet er 1 : 1.
5 # Hvordan kan du vise med et forsøk hvilken reaktant som var i overskudd? # Ta ut litt av løsningen og test om en av reaktantene fortsatt er der # Vei produktet to ganger og regn ut gjennomsnittet|Mål temperaturen før og etter reaksjonen|Se om løsningen er klar eller uklar # Finner du rester av et stoff når reaksjonen er ferdig, var det i overskudd. Er den andre helt borte, var den begrensende.`,
  P: `
12 # Den begrensende reaktanten bestemmer hvor mye produkt det blir. # Reaktanten i overskudd bestemmer hvor mye produkt det blir.
12 # Prosentvis utbytte er faktisk masse delt på teoretisk masse. # Prosentvis utbytte er teoretisk masse delt på faktisk masse.
23 # Stoffet med minst masse trenger ikke være det begrensende. # Stoffet med minst masse er alltid det begrensende.
34 # En reaksjon med bare ett produkt har 100 % atomøkonomi. # En reaksjon med 100 % utbytte har alltid 100 % atomøkonomi.
45 # Mange trinn i en syntese gir ofte lavt samlet utbytte. # Mange trinn i en syntese gir alltid høyere samlet utbytte.`,
  B: `
1234 # begrensende reaktant # stoffet som blir brukt opp først og stopper reaksjonen # den begrensende reaktanten
1234 # overskudd # når det er mer av et stoff enn det som kan reagere # overskuddet
1234 # teoretisk utbytte # den største mengden produkt likningen tillater # teoretiske utbyttet
234 # prosentvis utbytte # det vi fikk, delt på det vi kunne fått, ganger 100 % # prosentutbytte
34 # atomøkonomi # hvor stor del av massen til reaktantene som havner i det ønskede produktet # atomøkonomien
34 # biprodukt # et stoff som dannes i tillegg til det vi vil ha # biprodukter|biproduktet`,
  R: `
234 # Sett i rekkefølge: Slik finner du prosentvis utbytte. # Balanser likningen|Regn reaktantene om til mol|Finn den begrensende reaktanten|Regn ut teoretisk masse av produktet|Vei det tørre produktet|Del faktisk masse på teoretisk masse # Uten den begrensende reaktanten blir den teoretiske massen feil.`,
  X: [
    ["12", 2.6, (r, n) => { const x = r.av(BEG.slice(0, n < 2 ? 4 : 9)), g = [r.hel(1, 4), r.hel(1, 4)]; if (g[0] === g[1]) g[1]++; const a = x.k[0] * g[0] + (g[0] > g[1] ? r.hel(0, x.k[0] - 1) : 0), b = x.k[1] * g[1] + (g[1] > g[0] ? r.hel(0, x.k[1] - 1) : 0), i = g[0] < g[1] ? 0 : 1, m = Math.min(...g); return r.sjanse(.5) ? { type: "valg", sp: `@${x.s}@\n\nVi har ${a} mol ${x.navn[0]} og ${b} mol ${x.navn[1]}. Hva er den begrensende reaktanten?`, svar: x.navn[i], feil: [x.navn[1 - i], "ingen av dem, alt reagerer"], hint: "Del antall mol på koeffisienten for hvert stoff.", losning: `${stor(x.navn[0])}: ${a} / ${x.k[0]} = ${tall(a / x.k[0], 2)}. ${stor(x.navn[1])}: ${b} / ${x.k[1]} = ${tall(b / x.k[1], 2)}. Lavest tall begrenser: ${x.navn[i]}.` } : { type: "tall", sp: `@${x.s}@\n\nVi har ${a} mol ${x.navn[0]} og ${b} mol ${x.navn[1]}. Hvor mange mol ${x.navn[x.p]} kan dannes?`, svar: m * x.k[x.p], enhet: "mol", hint: "Finn den begrensende reaktanten først.", losning: `${stor(x.navn[i])} begrenser og holder til ${m} ${m > 1 ? "omganger" : "omgang"} av likningen. Hver omgang gir ${x.k[x.p]} mol: ${m} · ${x.k[x.p]} = ${m * x.k[x.p]} mol.` }; }],
    ["123", 1.8, (r, n) => { const t = siffer(r.hel(200, 5000) / 100, 3)[0], p = r.hel(45, 97), f = siffer(t * p / 100, 3)[0]; return regneoppg(`Det teoretiske utbyttet er ${gs(t)} g. Etter tørking veier produktet ${gs(f)} g. Hva er det prosentvise utbyttet?`, f / t * 100, "%", [["\\text{utbytte}=\\frac{\\text{faktisk}}{\\text{teoretisk}} \\cdot 100 \\%", "formelen"], [`\\text{utbytte}=${br(`${gt(f)} \\text{ g}`, `${gt(t)} \\text{ g}`)} \\cdot 100 \\%=${gt(f / t * 100)} \\%`, "tre gjeldende siffer"]], { hint: "Det du fikk, delt på det du kunne fått." }); }],
    ["34", 2.6, (r, n) => { const x = r.av(BEG), M = x.f.map(Mt), base = r.hel(8, 60) / 100, q = r.av([.55, .65, .75, 1.3, 1.5, 1.8]), ma = siffer(base * x.k[0] * M[0], 3)[0], mb = siffer(base * q * x.k[1] * M[1], 3)[0], na = ma / M[0], nb = mb / M[1], i = na / x.k[0] < nb / x.k[1] ? 0 : 1, nl = Math.min(na / x.k[0], nb / x.k[1]), sv = nl * x.k[x.p] * M[x.p]; return regneoppg(`@${x.s}@\n\nVi blander ${gs(ma)} g ${x.navn[0]} og ${gs(mb)} g ${x.navn[1]}. Hva er det teoretiske utbyttet av ${x.navn[x.p]} i gram? Molmassene er ${tall(M[0], 2)}, ${tall(M[1], 2)} og ${tall(M[x.p], 2)} g/mol for @${x.f[0]}@, @${x.f[1]}@ og @${x.f[x.p]}@.`, sv, "g", [[`${br(gt(ma), tall(M[0], 2))}=${gt(na, 4)} \\text{ mol}, \\quad ${br(gt(na, 4), x.k[0])}=${gt(na / x.k[0], 4)}`.replace("\\quad ", "\\text{ }"), x.navn[0]], [`${br(gt(mb), tall(M[1], 2))}=${gt(nb, 4)} \\text{ mol}, \\text{ }${br(gt(nb, 4), x.k[1])}=${gt(nb / x.k[1], 4)}`, `${x.navn[1]}. Lavest tall: ${x.navn[i]} begrenser`], [`m=${gt(nl, 4)} \\cdot ${x.k[x.p]} \\cdot ${tall(M[x.p], 2)} \\text{ g}=${gt(sv)} \\text{ g}`, "ganger koeffisient og molmasse"]], { hint: "Regn begge om til mol, del på koeffisienten, og bruk det laveste tallet videre." }); }],
    ["45", 2.2, (r, n) => { const x = r.av(ATOK), p = x.pr / x.sum * 100; return regneoppg(`Regn ut atomøkonomien når vi lager ${x.hva}:\n\n@${x.s}@\n\nMolmasser (g/mol): ${x.f.filter((f, i, l) => i < x.venstre.length || i === x.i).map(f => `@${f}@ ${tall(Mt(f), 2)}`).join(", ")}.`, p, "%", [["\\frac{\\text{ønsket produkt}}{\\text{alle reaktantene}} \\cdot 100 \\%", "med koeffisientene"], [`${br(`${x.k[x.i] > 1 ? x.k[x.i] + " \\cdot " : ""}${tall(Mt(x.f[x.i]), 2)}`, x.venstre.map((f, q) => `${x.k[q] > 1 ? x.k[q] + " \\cdot " : ""}${tall(Mt(f), 2)}`).join("+"))} \\cdot 100 \\%=${gt(p)} \\%`, "tre gjeldende siffer"]], { hint: "Ta med koeffisientene både over og under brøkstreken.", ...(p > 99.5 ? { tol: 1 } : {}) }); }],
    ["5", 2.2, r => { const x = r.av(BEG.filter(y => y.f[0] !== "Fe")), i = 0, M0 = Mt(x.f[0]), Mp = Mt(x.f[x.p]), m = siffer(r.hel(200, 1500) / 100, 3)[0], teo = m / M0 / x.k[0] * x.k[x.p] * Mp, p = r.hel(55, 96), f = siffer(teo * p / 100, 3)[0]; return regneoppg(`@${x.s}@\n\n${gs(m)} g ${x.navn[0]} reagerer med ${x.navn[1]} i overskudd. Vi får ${gs(f)} g ${x.navn[x.p]}. Hva er utbyttet i prosent? Molmassene er ${tall(M0, 2)} g/mol (@${x.f[0]}@) og ${tall(Mp, 2)} g/mol (@${x.f[x.p]}@).`, f / teo * 100, "%", [[`n=${br(`${gt(m)} \\text{ g}`, `${tall(M0, 2)} \\text{ g/mol}`)}=${gt(m / M0, 4)} \\text{ mol}`, x.navn[0]], [`m=${gt(m / M0, 4)} \\cdot \\frac{${x.k[x.p]}}{${x.k[0]}} \\cdot ${tall(Mp, 2)} \\text{ g}=${gt(teo, 4)} \\text{ g}`, "teoretisk utbytte"], [`\\frac{${gt(f)}}{${gt(teo, 4)}} \\cdot 100 \\%=${gt(f / teo * 100)} \\%`, "prosentvis utbytte"]], { hint: "Finn først det teoretiske utbyttet av produktet." }); }],
    ["5", 1, r => { const k = r.hel(2, 5), p = r.av([80, 85, 90, 95, 70]), s = Math.pow(p / 100, k) * 100; return regneoppg(`Et legemiddel lages i ${tallord(k)} trinn. Hvert trinn har ${p} % utbytte. Hva er det samlede utbyttet?`, s, "%", [[`\\left(\\frac{${p}}{100}\\right)^{${k}} \\cdot 100 \\%`.replace("\\left(", "(").replace("\\right)", ")"), "gang trinnene sammen"], [`=${gt(s)} \\%`, "tre gjeldende siffer"]], { hint: "Gjør om til desimaltall og gang trinnene med hverandre." }); }],
    ["12", .8, paaBilde("sugfilter", ["trakt", "krystaller", "papir", "kolbe", "filtrat", "slange"])]
  ]
});
// Faresetninger (H) med norsk ordlyd, og merket de vanligvis hører sammen med
const HSET = `
H220 # Ekstremt brannfarlig gass # brannfarlig
H225 # Meget brannfarlig væske og damp # brannfarlig
H226 # Brannfarlig væske og damp # brannfarlig
H272 # Kan forsterke brann; oksiderende # oksiderende
H280 # Inneholder gass under trykk; kan eksplodere ved oppvarming # gass
H290 # Kan være etsende for metaller # etsende
H301 # Giftig ved svelging # giftig
H331 # Giftig ved innånding # giftig
H302 # Farlig ved svelging # helsefare
H314 # Gir alvorlige etseskader på hud og øyne # etsende
H315 # Irriterer huden # helsefare
H318 # Gir alvorlig øyeskade # etsende
H319 # Gir alvorlig øyeirritasjon # helsefare
H335 # Kan forårsake irritasjon av luftveiene # helsefare
H350 # Kan forårsake kreft # kronisk
H400 # Meget giftig for liv i vann # miljofare
H410 # Meget giftig, med langtidsvirkning, for liv i vann # miljofare
H411 # Giftig, med langtidsvirkning, for liv i vann # miljofare`.trim().split("\n").map(l => l.split("#").map(x => x.trim())), HGR = h => h[1] === "2" ? "fysisk fare" : h[1] === "3" ? "helsefare" : "miljøfare";
const SDB = [["1", "Identifikasjon av stoffet og leverandøren", "telefonnummeret til den som selger stoffet"], ["2", "Fareidentifikasjon", "faremerker, H-setninger og P-setninger"], ["3", "Sammensetning", "hvor mye det er av hvert stoff i blandingen"], ["4", "Førstehjelpstiltak", "hva du gjør hvis noen får stoffet i øynene"], ["5", "Brannslokkingstiltak", "om vann eller pulver skal brukes ved brann"], ["6", "Tiltak ved utilsiktede utslipp", "hvordan søl skal samles opp"], ["7", "Håndtering og lagring", "hva stoffet ikke må lagres sammen med"], ["8", "Eksponeringskontroll og verneutstyr", "hvilken type hansker som tåler stoffet"], ["9", "Fysiske og kjemiske egenskaper", "kokepunkt, flammepunkt og tetthet"], ["10", "Stabilitet og reaktivitet", "hvilke stoffer det kan reagere kraftig med"], ["11", "Toksikologiske opplysninger", "hvordan stoffet virker på kroppen"], ["12", "Økologiske opplysninger", "om stoffet brytes ned i naturen"], ["13", "Sluttbehandling", "hvordan rester og avfall skal leveres"], ["14", "Transportopplysninger", "hvordan stoffet er klassifisert når det fraktes"], ["15", "Opplysninger om regelverk", "hvilke lover og forskrifter som gjelder"]];
FIG.verne = () => F.bilde("verneutstyr"); FIG.merker = () => F.bilde("faremerker"); FIG.etsmerke = () => F.fare("etsende"); FIG.oksmerke = () => F.fare("oksiderende"); FIG.giftm = () => F.fare("giftig"); FIG.kronm = () => F.fare("kronisk");
kjemi({
  id: "kj1-sikkerhet", navn: "Sikkerhetsdatablad og HMS", ikon: "🥽", om: "Les faremerker og sikkerhetsdatablad, og vurder risikoen før du starter.",
  tips: "Skill mellom fare (hva stoffet *kan* gjøre) og risiko (hvor sannsynlig det er at det skjer her).",
  forklar: () => [
    { t: "Se på en flaske avløpsåpner eller en boks tennvæske. Det røde faremerket forteller med én gang hva som er farlig. Merkene er de samme i store deler av verden. Trykk på merkene og les hva de betyr.", f: F.bilde("faremerker", { utforsk: true }) },
    { t: "Under merket står **H-setninger** (fra engelsk *hazard*, fare). Det første sifferet sier hva slags fare det er: **H2** er fysiske farer som brann, **H3** er helse, og **H4** er miljø. **P-setninger** (*precaution*, forholdsregel) sier hva du skal gjøre.", f: F.tabell([["Kode", "Betyr", "Eksempel"], ["H225", "fysisk fare", "Meget brannfarlig væske og damp"], ["H319", "helsefare", "Gir alvorlig øyeirritasjon"], ["H411", "miljøfare", "Giftig, med langtidsvirkning, for liv i vann"], ["P273", "forholdsregel", "Unngå utslipp til miljøet"]]) },
    { t: "Vil du vite mer, bruker du **sikkerhetsdatabladet** (SDB). Det har alltid **16 avsnitt** i samme rekkefølge, så du finner fram i alle. De du trenger oftest på skolelaben, er 2, 4, 6, 7, 8 og 13.", f: F.tabell([["Nr.", "Avsnitt"], ["2", "fareidentifikasjon"], ["4", "førstehjelp"], ["6", "søl og utslipp"], ["7", "håndtering og lagring"], ["8", "verneutstyr"], ["13", "sluttbehandling av avfall"]]) },
    { t: "**Fare er ikke det samme som risiko.** Et stoff med samme fare kan gi liten risiko når det er lite av det, godt fortynnet, i avtrekk og med briller på. Risiko handler om *hvor sannsynlig* det er at noe går galt, og *hvor alvorlig* det blir.", f: F.steg([["\\text{risiko}=\\text{sannsynlighet} \\cdot \\text{konsekvens}", "slik vurderer vi"]]) },
    { t: "**Konsentrasjonen avgjør merkingen.** Vanlig 7 % eddik på kjøkkenet er mat. Konsentrert etansyre er både etsende og brennbar. Derfor må du slå opp databladet for *den* løsningen du bruker, ikke bare for stoffet." },
    { t: "**Reduser risikoen i riktig rekkefølge:** Kan stoffet byttes ut med et mindre farlig? Kan vi bruke mindre? Kan vi jobbe i avtrekk? Verneutstyret er det *siste* laget, ikke det første.", f: F.bilde("verneutstyr", { utforsk: true }) },
    { t: "**Avfall:** Noe kan skylles ned med mye vann, for eksempel saltvann. Tungmetaller, halogenerte løsemidler og stoffer med miljømerket skal i merkede dunker. Databladets avsnitt 13 og læreren sier hvilken." },
    { t: "**Hvis uhellet er ute:** Si fra til læreren med en gang. Får du noe i øynene, skyll med lunkent vann og fortsett lenge. Ta med etiketten eller databladet til helsepersonell. Giftinformasjonen svarer hele døgnet på **22 59 13 00**." },
    "**Husk:** merke, H-setning, datablad, risikovurdering. Gjør vurderingen *før* forsøket, og skriv den ned."
  ],
  Q: `
1 # Hva betyr faremerket på figuren? # etsende # brannfarlig|oksiderende|kronisk helsefare # Merket viser væske som ødelegger både metall og hud. # # etsmerke
1 # Hva er et sikkerhetsdatablad? # Et dokument med farer, vernetiltak og førstehjelp for et stoff # En oversikt over alle uhell på laben|En liste over elever som har lov til å bruke laben|En oppskrift på hvordan stoffet lages # Det har 16 avsnitt i fast rekkefølge, og den som selger farlige stoffer på arbeidsplasser, må levere det med.
1 # Hva forteller en P-setning? # hvordan du beskytter deg og andre # hvor farlig stoffet er ~ Det er H-setningen som sier hva faren er.|hvor mye stoffet koster|hvor stoffet er produsert # P står for *precautionary*, altså forholdsregel. P273 sier «Unngå utslipp til miljøet».
12 # I hvilken gruppe hører H314, «Gir alvorlige etseskader på hud og øyne»? # helsefarer # fysiske farer ~ De starter med H2.|miljøfarer ~ De starter med H4.|forholdsregler ~ De starter med P. # Sifferet 3 betyr helse. H2 er fysiske farer, og H4 er miljø.
2 # Du har sølt en syre på benken. Hvilket avsnitt i databladet sier hva du skal gjøre med sølet? # avsnitt 6, utilsiktede utslipp # avsnitt 4, førstehjelp ~ Det gjelder når noen har fått stoffet på seg.|avsnitt 9, egenskaper|avsnitt 14, transport # Avsnitt 6 beskriver oppsamling og rensing. Avsnitt 13 sier hva som skjer med avfallet etterpå.
2 # Hva er forskjellen på fare og risiko? # Fare er hva stoffet kan gjøre, risiko er hvor sannsynlig og alvorlig det er her # Fare gjelder helse, og risiko gjelder miljø|Det er to ord for det samme|Risiko er hva stoffet kan gjøre, og fare er hvor ofte det skjer ~ Det er snudd. # En tiger er farlig. I et bur er risikoen liten. Slik er det med kjemikalier i avtrekk også.
23 # Hvilket tiltak bør vurderes *først* når et forsøk bruker et kreftfremkallende stoff? # Bytte det ut med et mindre farlig stoff # Bruke tykkere hansker ~ Verneutstyr er det siste laget.|Åpne et vindu|Be bare én elev gjøre forsøket # Fjernes faren, trenger vi ikke stole på at utstyr og mennesker aldri svikter. # # kronm
23 # Hvorfor har konsentrert og fortynnet saltsyre ulik merking? # Faren avhenger av konsentrasjonen # Fortynnet saltsyre er et annet stoff ~ Det er de samme ionene, bare færre per liter.|Merkingen bestemmes av produsenten selv|Vann nøytraliserer syren helt # Jo flere @H3O^+@ per liter, desto raskere og kraftigere skade. Under visse grenser faller merkingen bort.
3 # Hvorfor skal oksiderende stoffer lagres for seg selv, unna brennbare? # De kan gjøre en brann mye kraftigere # De brenner lettere enn alle andre stoffer ~ De brenner ofte ikke selv. De forsyner brannen med oksygen.|De ødelegger etikettene på de andre flaskene|De må stå kjøligere enn alle andre stoffer # Oksiderende stoffer kan ta opp elektroner fra brennstoffet, slik oksygen gjør. Da hjelper det lite å stenge lufta ute. # # oksmerke
3 # Hvorfor er vernebriller påbudt også når *andre* gjør forsøket? # Sprut kan treffe alle som er i nærheten # Brillene skjermer mot lukt|Det er bare for å ligne på forskere|Brillene gjør at du ser fargene bedre # Øyeskader kan bli varige. Du styrer ikke hva som skjer på nabobenken. # # verne
3 # Et løsemiddel har flammepunkt 13 °C. Hva betyr det på en lab med 21 °C? # Dampen kan ta fyr av en gnist # Væsken tar fyr av seg selv ved 13 °C ~ Flammepunktet krever en tennkilde. Selvantennelse skjer ved mye høyere temperatur.|Væsken koker ved 13 °C|Væsken er trygg så lenge den er under 100 °C # Over flammepunktet er det nok damp over væsken til at den kan antennes. Derfor: ingen flammer eller gnister i nærheten.
34 # To løsninger har H-setningene: A: H319 og H335. B: H314. Hvilken er alvorligst for øynene? # B, for den kan gi varige etseskader # A, for den har to setninger ~ Antallet setninger sier ikke hvor alvorlig det er.|De er like, for begge starter med H3|A, for irritasjon er verre enn etsing # Etsing ødelegger vev. Irritasjon går som regel over.
4 # En elev vil helle kobbersulfatløsning i vasken. Etiketten har miljømerket. Hva er riktig? # Samle den i dunken for tungmetaller # Helle den i vasken med mye vann ~ Fortynning fjerner ikke kobberionene.|La den stå åpen til alt har fordampet|Blande den med syre og helle den ut # Kobberioner er giftige for liv i vann og brytes ikke ned. De skal ut av kretsløpet og leveres som farlig avfall.
4 # Hvilken opplysning i databladet er viktigst når du skal velge *hansker*? # hvilket materiale som tåler stoffet, og hvor lenge # kokepunktet til stoffet|hvor mye stoffet koster per liter|hvilken farge stoffet har # Avsnitt 8 oppgir materiale og gjennombruddstid. En hanske som er fin mot syrer, kan slippe et løsemiddel rett gjennom.
45 # Lukten av et løsemiddel er svak, og en elev mener at det derfor er trygt uten avtrekk. Hva er best å svare? # Lukt er ikke et mål på farlighet # Svak lukt betyr at stoffet er ufarlig ~ Karbonmonoksid har ingen lukt og er dødelig.|Lukten forsvinner når man blir vant til den, og da er det trygt|Det er bare sterk lukt som kan gi hodepine # Databladet og grenseverdiene for lufta avgjør. Luktesansen blir dessuten sløv etter kort tid.
5 # En gruppe velger mellom to løsemidler. A: H225 og H319. B: H350 og H411. Begge virker like godt. Hvilken vurdering er best begrunnet? # Velg A med avtrekk og uten tennkilder, for faren kan kontrolleres # Velg B, for det er ikke brannfarlig ~ Kreft og langtidsvirkning i vann er alvorlige og vanskelige å oppdage.|Det spiller ingen rolle, for begge har to H-setninger|Velg B, for H-numrene er høyere # H225 er en fare vi kan hindre med avtrekk og avstand til flammer. H350 og H411 er skader som kommer sent og ikke kan rettes opp.
5 # Databladet til et stoff er fra 2009. Hvorfor bør du finne et nyere? # Klassifiseringen kan være endret etter ny forskning # Stoffet er blitt mer giftig med årene|Molmassen kan ha endret seg|Datablad har alltid ett års varighet # Nye studier kan føre til strengere merking, og reglene for merking er også endret siden da. Bruk den siste versjonen fra leverandøren.`,
  P: `
12 # H-setninger beskriver faren ved stoffet. # H-setninger beskriver hvordan du skal beskytte deg.
12 # Alle sikkerhetsdatablad har de samme 16 avsnittene. # Hver produsent velger selv hvilke avsnitt databladet skal ha.
23 # Samme fare kan gi ulik risiko i to forsøk. # Risikoen er den samme uansett mengde og utstyr.
23 # Verneutstyr er det siste tiltaket, etter å ha redusert faren. # Verneutstyr er det første og viktigste tiltaket.
34 # Et stoff kan være farlig selv om det ikke lukter. # Et stoff som ikke lukter, er ufarlig å puste inn.
45 # En risikovurdering skal gjøres før forsøket starter. # En risikovurdering skal bare gjøres hvis noe går galt.`,
  B: `
1234 # sikkerhetsdatablad # dokument med 16 avsnitt om farer, vern og førstehjelp for et stoff # sikkerhetsdatabladet|SDB|HMS-datablad
1234 # H-setning # standardisert setning som beskriver en fare # H-setninger|faresetning|H-setningen
1234 # P-setning # standardisert setning som sier hvordan man skal beskytte seg # P-setninger|sikkerhetssetning|P-setningen
234 # flammepunkt # laveste temperatur der dampen over en væske kan antennes # flammepunktet
234 # risiko # hvor sannsynlig det er at noe går galt, og hvor alvorlig det blir # risikoen
34 # risikovurdering # gjennomgang av hva som kan gå galt, og hvilke tiltak som trengs # risikovurderingen
34 # substitusjon # å bytte ut et farlig stoff med et mindre farlig #`,
  R: `
234 # Sett tiltakene i rekkefølge, fra det beste til det siste. # Bytt ut det farlige stoffet|Bruk mindre av det|Arbeid i avtrekk|Bruk hansker og briller # Jo tidligere vi stopper faren, desto mindre avhenger sikkerheten av at alle gjør alt riktig.
345 # Sett i rekkefølge: En risikovurdering av et forsøk. # Finn hvilke stoffer og hvor mye som brukes|Slå opp farene i sikkerhetsdatabladene|Vurder hva som kan gå galt, og hvor alvorlig det er|Bestem tiltak|Gjør forsøket|Noter hva som kan bli bedre neste gang # Vurderingen kommer før forsøket, og erfaringene brukes videre.`,
  S: [
    { g: "12", sp: "Hva slags setning er dette?", k: ["fare (H)", "forholdsregel (P)"], hint: "Beskriver setningen hva stoffet gjør, eller hva du skal gjøre?", t: `
0 # Giftig ved svelging # H301
0 # Irriterer huden # H315
0 # Meget brannfarlig væske og damp # H225
0 # Kan forårsake kreft # H350
0 # Meget giftig for liv i vann # H400
1 # Oppbevares utilgjengelig for barn # P102
1 # Hold beholderen tett lukket # P233
1 # Unngå utslipp til miljøet # P273
1 # Benytt vernehansker # En del av P280
1 # Oppbevares på et godt ventilert sted # P403` },
    { g: "345", sp: "Øker eller minker tiltaket *risikoen* i et forsøk?", k: ["øker", "minker"], hint: "Tenk på både sannsynlighet og konsekvens.", t: `
1 # bruke en tidel av mengden # Mindre stoff gir mindre skade hvis noe går galt
1 # flytte forsøket til avtrekk # Færre puster inn damp
1 # bytte til en mer fortynnet løsning # Den etser saktere og er ofte merket mildere
1 # sette opp langt hår # Mindre sjanse for at det tar fyr
1 # øve på oppsettet med vann først # Færre feil når det gjelder
0 # helle rester tilbake i originalflasken # Flasken kan bli forurenset, og stoffer kan reagere
0 # bruke en flaske uten etikett # Du vet ikke hva du håndterer
0 # la flere forsøk stå på samme benk # Mer søl og flere som kan støte borti
0 # varme en brannfarlig væske over åpen flamme # Dampen kan antennes
0 # jobbe alene på laben # Ingen kan hjelpe hvis noe skjer` }
  ],
  X: [
    ["12", 2.2, paaBilde("faremerker")], ["12", 1, paaBilde("verneutstyr")],
    ["12", 1.6, (r, n) => { const id = r.av(Object.keys(F.fare.navn)), an = r.trekk(Object.keys(F.fare.navn).filter(x => x !== id), 3); return n < 2 ? { type: "valg", sp: "Hva betyr dette faremerket?", fig: F.fare(id), svar: F.fare.navn[id], feil: an.map(x => F.fare.navn[x]), hint: "Se på symbolet inne i ruten.", losning: `**${stor(F.fare.navn[id])}**: ${F.fare.om[id]}` } : { type: "valg", sp: "Hvilken beskrivelse passer til merket?", fig: F.fare(id), svar: F.fare.om[id], feil: an.map(x => F.fare.om[x]), hint: "Hva heter merket?", losning: `**${stor(F.fare.navn[id])}**: ${F.fare.om[id]}` }; }],
    ["23", 1.8, (r, n) => { const x = r.av(HSET), t = r.trekk([...new Set(HSET.map(y => y[2]))].filter(y => y !== x[2] && !(x[2] === "helsefare" && y === "etsende")), 3); return { type: "valg", sp: `Hvilket faremerke hører sammen med ${x[0]}, «${x[1]}»?`, svar: F.fare.navn[x[2]], feil: t.map(y => F.fare.navn[y]), hint: `${x[0][1] === "2" ? "Det er en fysisk fare." : x[0][1] === "3" ? "Det er en helsefare. Hvor alvorlig er den?" : "Det gjelder miljøet."}`, losning: { t: `**${stor(F.fare.navn[x[2]])}**: ${F.fare.om[x[2]]}`, f: F.fare(x[2], { b: 110 }) } }; }],
    ["12", 1.2, (r, n) => { const x = r.av(HSET); return { type: "valg", sp: `Hva slags fare gjelder ${x[0]}?`, svar: HGR(x[0]), feil: ["fysisk fare", "helsefare", "miljøfare"].filter(y => y !== HGR(x[0])), hint: "Se på det første sifferet: 2, 3 eller 4.", losning: `${x[0]}: ${x[1]}. H2 er fysiske farer, H3 helse og H4 miljø.` }; }],
    ["2345", 2.4, (r, n) => { const x = r.av(SDB), a = r.trekk(SDB.filter(y => y !== x), 3); return { type: "valg", sp: `I hvilket avsnitt i sikkerhetsdatabladet finner du ${x[2]}?`, svar: `${x[0]}. ${x[1]}`, feil: a.map(y => `${y[0]}. ${y[1]}`), hint: "Hvilken overskrift dekker det du leter etter?", losning: `Avsnitt ${x[0]}, «${x[1]}», har ${x[2]}.` }; }],
    ["34", 1.4, (r, n) => { const l = r.trekk(SDB, 4); return { type: "par", sp: "Hvilket avsnitt i sikkerhetsdatabladet har svaret?", par: l.map(y => [stor(y[2]), y[1]]), losning: l.map(y => `Avsnitt ${y[0]}: **${y[1]}** har ${y[2]}.`).join("\n") }; }],
    ["45", 2.4, (r, n) => { const [a, b] = r.trekk(HSET.filter(x => x[0] !== "H290"), 2).sort((p, q) => p[0] < q[0] ? -1 : 1), T = { brannfarlig: "holde det unna flammer og gnister", oksiderende: "holde det unna brennbare stoffer", gass: "sikre flasken og holde den unna varme", etsende: "bruke briller og hansker som tåler stoffet", giftig: "arbeide i avtrekk, og aldri smake eller spise på laben", helsefare: "bruke briller og unngå kontakt med huden", kronisk: "bytte ut stoffet om det går, ellers bruke lukket system eller avtrekk", miljofare: "samle rester i egen dunk og ikke bruke vasken" }, andre = r.trekk(Object.keys(T).filter(k => k !== a[2] && k !== b[2] && !(["helsefare", "etsende", "giftig"].includes(k) && ["helsefare", "etsende", "giftig"].some(z => z === a[2] || z === b[2]))), 2), rett = [...new Set([a[2], b[2]])]; return { type: "flervalg", sp: `Et stoff er merket med ${a[0]} («${a[1]}») og ${b[0]} («${b[1]}»). Velg tiltakene som følger av denne merkingen.`, riktige: rett.map(k => stor(T[k])), feil: andre.map(k => stor(T[k])), hint: "Finn hva slags fare hver setning gjelder, og hva som stopper akkurat den.", losning: rett.map(k => ({ t: `${stor(F.fare.navn[k])}: ${T[k]}.` })) }; }]
  ],
  rask: `
H2 betyr # fysisk fare # helsefare|miljøfare
H3 betyr # helsefare # fysisk fare|miljøfare
H4 betyr # miljøfare # fysisk fare|helsefare
H-setning # fare # forholdsregel|førstehjelp|lagring
P-setning # forholdsregel # fare|formel|konsentrasjon
Avsnitt 4 i databladet # førstehjelp # verneutstyr|transport|brann
Avsnitt 8 i databladet # verneutstyr # førstehjelp|regelverk|lagring
Avsnitt 2 i databladet # farer # avfall|transport|førstehjelp
Avsnitt 13 i databladet # avfall # farer|førstehjelp|egenskaper
Antall avsnitt i SDB # 16 # 9|12|20
Første tiltak # bytte stoffet # hansker|briller|avtrekk
Siste lag med vern # verneutstyr # bytte stoffet|mindre mengde|avtrekk`
});
}
