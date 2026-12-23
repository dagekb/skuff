/* Kjemi 1 (VG2), del 3: energi, reaksjonsfart, likevekt, syrer og baser, analyse, grønn kjemi og kilder. */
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
}
