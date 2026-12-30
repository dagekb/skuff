/* Spansk, 8. trinn (første møte, tall og tid, folk og dyr). Formatet står i OPPSKRIFT.md, planen i plan/spansk-8.js og hjelperne i tegn/spansk.js. */
{
/* ---------- Skrivemåten i filene til spansk på 8. trinn (denne delen er lik i spansk-8, b og c) ----------
   <español> i norske tekster blir {es:español}. Valg, svar og tekster som er spanske i seg selv, står uten merke, og oppgaven får sprak: "es".
   ord(…)      gloser, én per linje: «el perro | hund | Mi [perro] es negro. | Hunden min er svart.»
   setninger   «Yo [hablo|habla] español. | Jeg snakker spansk. | regel | (hablar) | = annen riktig setning / +annet ord som passer i hullet». ~ deler setningen i to biter som kan bytte plass
   sp(…)       «123N Spørsmål | riktig | feil | feil || forklaring || hint». Tallene er gradene. Kodene står ved lesSp()
   samtaler    «@12 Situasjon», så «Lucía: ¡Hola! = Hei!» på hver linje, «…» der replikken mangler, og «= riktig | feil | feil || forklaring» */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean), stor = s => s.replace(/\p{L}/u, x => x.toUpperCase()), liten = s => s.replace(/\p{L}/u, x => x.toLowerCase());
const del = (s, d = "|") => { const ut = [""]; let i = 0, k = 0; for (; i < s.length; i++) { const c = s[i]; if (c === "[") k++; if (c === "]") k--; if (!k && s.startsWith(d, i)) { ut.push(""); i += d.length - 1; } else ut[ut.length - 1] += c; } return ut.map(x => x.trim()); };   // deler på d, men ikke inni [a|b]
const e = s => typeof s === "string" ? s.replace(/<([^<>]+)>/g, "{es:$1}") : s, ES = { sprak: "es" };
const dyp = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(dyp) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k === "f" ? k : e(k), k === "f" ? v : dyp(v)])) : x;
const vask = o => { if (o.deler) return { ...o, deler: o.deler.map(vask) }; const { fig, tekst, ...m } = o, ut = dyp(m); if (fig) ut.fig = fig; if (tekst) ut.tekst = tekst; return ut; };
const ferd = f => ferdighet({ fag: "spansk", trinn: 8, ...f, forklar: () => f.forklar().map(x => ({ ...x, t: e(x.t) })), oppgave: (n, r) => vask(f.oppgave(n, r)), ...(f.rask ? { rask: (r, n) => dyp(f.rask(r, n)) } : {}) });
const vindu = (l, n, min = 10, andel = .5) => { const b = Math.min(l.length, Math.max(min, Math.ceil(l.length * andel))), k = Math.round((n - 1) / 4 * (l.length - b)); return l.slice(k, k + b); };   // grad 1 får starten av lista, grad 5 slutten
const grader = g => (n, r) => r.av(g[n - 1])(r, n);   // en liste med oppgavelagere per grad
const TO = x => F.es.tall(x), FE = () => F.es, hel = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, "$1").replace(/\s*~\s*/, " ").trim(), rett1 = s => /\[([^|\]]+)/.exec(s)[1], feilene = s => { const m = /\[([^\]]+)\]/.exec(s); return m[1].split("|").slice(1); }, medFeil = (s, f) => hel(s.replace(/\[[^\]]+\]/, f === "–" ? "" : f)).replace(/ {2,}/g, " ").replace(/ ([.,?!])/g, "$1");
const G5 = (l, n) => l.filter(x => x.g.includes(String(n)));

/* ---------- Godtatte måter å skrive en setning på ---------- */
const BYTT = [["el ordenador", "la computadora"], ["un ordenador", "una computadora"], ["ordenador", "computadora"], ["móvil", "celular"], ["zumo", "jugo"], ["coche", "carro"], ["coche", "auto"], ["patatas", "papas"], ["el autobús", "el bus"], ["al baloncesto", "al básquetbol"], ["al baloncesto", "al básquet"], ["gafas", "lentes"], ["bolígrafo", "boli"], ["bolígrafo", "lapicero"], ["los deberes", "la tarea"], ["la tarta", "el pastel"], ["bocadillo", "sándwich"], ["español", "castellano"], ["tomar", "beber"], ["la educación física", "educación física"], ["mi madre", "mi mamá"], ["mi padre", "mi papá"]];
let FORMER = null; const formene = () => { if (FORMER) return FORMER; FORMER = {}; for (const v of Object.keys(FE().VERB)) for (const p of [0, 1, 3, 4]) { const f = FE().verb(v, p); (FORMER[f] = FORMER[f] || new Set()).add(p); } return FORMER; };
const JEGDU = [["yo"], ["tú"], [], ["nosotros", "nosotras"], ["vosotros", "vosotras"]], VOS = v => v === "ser" ? "sos" : v === "ir" || v === "estar" || v === "dar" || v === "ver" ? null : v.slice(0, -2) + { a: "á", e: "é", i: "í" }[FE().uten(v).slice(-2, -1)] + "s";
let TUVOS = null; const tuvos = w => { if (!TUVOS) { TUVOS = {}; for (const v of Object.keys(FE().VERB)) { const x = VOS(v); if (x) TUVOS[FE().verb(v, 1)] = x; } } return TUVOS[w]; };
const ARTORD = /^(el|la|los|las|un|una|unos|unas|mis?|tus?|sus?|dos|tres)$/i;   // etter disse er ordet ikke et verb (las casas)
// Med og uten personord, de to bitene i motsatt rekkefølge, og ordene de bruker i Latin-Amerika
const utgaver = (s, alt = []) => {
  const ut = [], sjelden = []; for (const x of [s, ...alt]) { const h = hel(x); ut.push(h); const m = /^([¿¡]?)(.+?)\s*~\s*(.+?)([.?!]*)$/.exec(x.replace(/\[([^|\]]+)[^\]]*\]/g, "$1")); if (m) ut.push(m[1] + stor(m[3]) + " " + liten(m[2]).replace(/,$/, "") + m[4]); }
  for (const x of [...ut]) { const u = x.replace(/^([¿¡]?)(Yo|Tú|Él|Ella|Nosotros|Nosotras|Vosotros|Vosotras|Ellos|Ellas) (?!y )/, "$1"); if (u !== x) ut.push(stor(u));
    const o = u.replace(/[¿¡]/g, "").split(" "), i = o.findIndex((w, k) => k < 4 && !(k && ARTORD.test(o[k - 1])) && formene()[w.toLowerCase().replace(/[^\p{L}]/gu, "")]); if (i >= 0 && !/ (yo|tú|nosotr|vosotr)/i.test(x)) for (const p of formene()[o[i].toLowerCase().replace(/[^\p{L}]/gu, "")]) for (const pr of JEGDU[p]) { let for0 = i; while (for0 && /^(no|me|te|se|nos|os)$/i.test(o[for0 - 1])) for0--; const rein = o[i].replace(/[^\p{L}]/gu, ""), tegn = o[i].slice(rein.length); const foran = /^[¿¡]/.test(u) ? u[0] : "", en = foran + stor([...o.slice(0, for0), pr, ...o.slice(for0)].join(" ")), to = foran + [...o.slice(0, i), rein, pr + tegn, ...o.slice(i + 1)].join(" "), spr = foran && for0; if (!spr) ut.push(en); ut.push(to); if (o.length < 6 && !/,/.test(u)) ut.push(u.replace(/([.?!]*)$/, " " + pr + "$1")); if (spr) sjelden.push(en); } }
  for (const x of [...ut]) for (const [a, b] of BYTT) for (const [c, d] of [[a, b], [b, a]]) { const y = x.replace(new RegExp(`(^|[ ¿¡])${c}(?=[ ,.?!]|$)`, "gi"), (m, f) => f + d); if (y !== x) ut.push(y); }
  for (const x of [...ut]) { const y = x.split(" ").map((d, k, a) => k && ARTORD.test(a[k - 1]) ? d : d.replace(/\p{L}+/gu, w => tuvos(w) || w)).join(" ").replace(/(^|[ ¿])tú(?=[ ?.]|$)/gi, "$1vos"); if (y !== x) ut.push(y); }
  ut.push(...sjelden);   // «¿Cómo tú te llamas?» sies i Karibia: godtas, men vises ikke først
  const sett = new Set(), nk1 = s => s.toLowerCase().replace(/[¿¡.?!,]/g, ""); return ut.filter(x => !sett.has(nk1(x)) && sett.add(nk1(x))).slice(0, 80);
};

/* ---------- Oppgaver av en setningsbank ---------- */
const setninger = (tekst, regler = {}) => L(tekst).map(x => { const [s, nb, k = "", cue = "", alt = ""] = del(x); if (!nb || !/\[/.test(s)) throw new Error("Setning: " + x); const a = alt ? alt.replace(/^=/, "").split(" / ").map(y => y.trim()) : []; return { s, nb, regel: regler[k] || k, cue: cue.replace(/[()]/g, ""), alt: [...a.filter(y => y[0] !== "+"), ...a.filter(y => y[0] === "+").map(y => s.replace(/\[[^\]]+\]/, y.slice(1)))], pluss: a.filter(y => y[0] === "+").map(y => y.slice(1)) }; });
const losS = x => [{ t: `<${hel(x.s)}> (${x.nb})` }, ...(x.regel ? [{ t: x.regel }] : [])], brikker = s => /^[¿¡]/.test(s) || /[?!]/.test(s) ? s.split(" ") : (/^(Ana|Lucía|Mateo|Camila|Thiago|Jonas|Amina|Hugo|Churro|Taco|Carmen|Andrés|Pablo|Marta|Elena|Diego|Madrid|España|México|Oslo|Noruega|Sevilla|Bogotá|Colombia|Argentina)\b/.test(s) ? s : liten(s)).replace(/\.$/, "").split(" ");
const S = {
  fyll: l => (r, n) => { const x = r.av(vindu(l, n)); return { type: "fyll", ...ES, sp: `Hvilket ord passer? «${x.nb}»`, tekst: x.s.replace(/\s*~\s*/, " "), losning: losS(x) }; },
  fylle: (l, k = 3) => (r, n) => { const v = r.trekk(vindu(l, n), k); return { type: "fyll", ...ES, sp: `Fyll ut hullene. ${v.map((x, i) => `${i + 1}) ${x.nb}`).join(" ")}`, tekst: v.map(x => x.s.replace(/\s*~\s*/, " ")).join("\n"), losning: v.flatMap(losS) }; },
  velg: l => (r, n) => { const x = r.av(vindu(l, n)); return { type: "valg", ...ES, sp: `Hvilken setning er riktig? «${x.nb}»`, svar: hel(x.s), feil: feilene(x.s).map(f => medFeil(x.s, f)), losning: losS(x) }; },
  skriv: l => (r, n) => { const x = r.av(vindu(l, n)), ok = rett1(x.s); return { type: "fyll", ...ES, sp: `Skriv ordet som mangler${x.cue ? ` (<${x.cue}>)` : ""}. «${x.nb}»`, tekst: x.s.replace(/\s*~\s*/, " ").replace(/\[[^\]]+\]/, `[${ok}]`), godta: x.pluss.length ? [x.pluss] : undefined, hint: x.cue ? `Du skal bruke riktig form av <${x.cue}>.` : `Ordet begynner på «${ok[0]}» og har ${ok.length} bokstaver.`, losning: losS(x) }; },
  finn: l => (r, n) => { const v = vindu(l, n).filter(x => /^[\p{L}]+$/u.test(rett1(x.s)) && feilene(x.s).some(f => /^[\p{L}]+$/u.test(f))), x = r.av(v), f = r.av(feilene(x.s).filter(f => /^[\p{L}]+$/u.test(f))); return { type: "merk", ...ES, sp: `Ett ord er feil. Trykk på det. «${x.nb}»`, tekst: x.s.replace(/\s*~\s*/, " ").replace(/\[[^\]]+\]/, `[${f}]`), losning: [{ t: `Feilen er <${f}>. Det skal være <${rett1(x.s)}>.` }, ...losS(x)] }; },
  rett: l => (r, n) => { const x = r.av(vindu(l, n)), f = r.av(feilene(x.s)); return { type: "tekst", ...ES, sp: `Ett ord er feil. Skriv hele setningen riktig. «${x.nb}»`, start: medFeil(x.s, f), svar: utgaver(x.s, x.alt).filter(y => y.toLowerCase().replace(/[^\p{L} ]/gu, "") !== medFeil(x.s, f).toLowerCase().replace(/[^\p{L} ]/gu, "")), losning: [{ t: f === "–" ? `Det mangler et ord: <${rett1(x.s)}>.` : `Feilen er <${f}>. Det skal være <${rett1(x.s)}>.` }, ...losS(x)] }; },
  bygg: l => (r, n) => { const v = vindu(l, n).filter(x => { const k = hel(x.s).split(" ").length; return k > 2 && k < 10; }), x = r.av(v), b = brikker(hel(x.s)), har = b.map(w => w.toLowerCase().replace(/[^\p{L}]/gu, "")), ekstra = n > 2 ? feilene(x.s).filter(f => /^[\p{L}]+$/u.test(f) && !har.includes(f.toLowerCase())).slice(0, n > 4 ? 2 : 1).map(f => /^\p{Lu}/u.test(b[0]) ? f : liten(f)) : [], kan = a => { const q = [...b, ...ekstra]; return a.split(" ").every(w => { const i = q.indexOf(w); return i >= 0 && q.splice(i, 1); }); }; return { type: "bygg", ...ES, skille: " ", sp: `Sett sammen setningen på spansk: «${x.nb}»`, svar: b, ekstra, ogsaa: utgaver(x.s, x.alt).slice(1).map(y => brikker(y).join(" ")).filter(kan), losning: losS(x) }; },
  oversett: l => (r, n) => { const v = vindu(l, n).filter(x => hel(x.s).split(" ").length < 9), x = r.av(v), ord = hel(x.s).split(" "); return { type: "tekst", ...ES, sp: `Skriv på spansk: «${x.nb}»`, svar: utgaver(x.s, x.alt), hint: `Setningen kan ha ${ord.length} ord og begynne med <${ord[0].replace(/[¿¡.,?!]/g, "")}>.`, losning: losS(x) }; },
  diktat: l => (r, n) => { const v = vindu(l, n).filter(x => hel(x.s).split(" ").length < 9), x = r.av(v), h = hel(x.s); return { type: "tekst", ...ES, sp: "Hør setningen, og skriv den.", lyd: `<${h}>`, lydtekst: `Skriv denne setningen på spansk: «${x.nb}» Ordene er, i alfabetisk rekkefølge: <${h.replace(/[¿?¡!.,]/g, "").toLowerCase().split(/\s+/).sort((a, b) => a.localeCompare(b, "es")).join(", ")}>`, svar: [h, ...utgaver(x.s, x.alt).slice(1).filter(y => y.toLowerCase().replace(/[^\p{L} ]/gu, "").split(" ").sort().join() === h.toLowerCase().replace(/[^\p{L} ]/gu, "").split(" ").sort().join())], losning: losS(x) }; },
  betyr: l => (r, n) => { const v = vindu(l, n), x = r.av(v), f = r.trekk([...new Set(v.map(y => y.nb))].filter(y => y !== x.nb), 3); return { type: "valg", sp: `Hva betyr dette?\n\n<${hel(x.s)}>`, svar: x.nb, feil: f, losning: losS(x) }; },
  hor: l => (r, n) => { const v = vindu(l, n), x = r.av(v), f = r.trekk([...new Set(v.map(y => y.nb))].filter(y => y !== x.nb), 3); return { type: "valg", sp: "Hør setningen. Hva betyr den?", lyd: `<${hel(x.s)}>`, lydtekst: `<${hel(x.s)}>`, svar: x.nb, feil: f, losning: losS(x) }; },
  rask: l => (r, n) => { const x = r.av(vindu(l, n)); return { q: `<${medFeil(x.s, "___")}>`, svar: rett1(x.s), feil: feilene(x.s).slice(0, 3) }; }
};

/* ---------- Enkeltspørsmål ----------  Store bokstaver: svarene er spanske. Små: svarene er norske (eller merket med <…>)
   E/N velg ett     F/f velg alle: riktig ; riktig | feil ; feil     T/t skriv: svar / annet svar     A skriv, aksentene teller     P par: spansk = norsk / …     Q/p par på samme språk
   R/r rekkefølge: først / så / til slutt     C/c sorter: kurv: a ; b / kurv: c     G/g fyll: tekst med [riktig|feil]     W bygg: bit / bit | ekstra | også riktig ; også riktig
   O hør og velg skrivemåten: lydskrift | riktig | feil
   M trykk på ordene i [klammer]     m trykk på setninger: a / b / c | nummer på de riktige fra 0     D diktat: betydning | setning     L/l hør: det som sies | spørsmål | riktig | feil */
const FIGUR = {}, lesSp = linje => {
  const m = /^([1-5]+)([A-Za-z]) (.+)$/.exec(linje); if (!m) throw new Error("Spørsmål: " + linje); const [, g, k] = m, [a, h = "", hint, fig] = del(m[3], "||").map(s => s.replace(/\s*¶\s*/g, "\n")), [sp, ...x] = del(a), D = (s, d) => s.split(d).map(y => y.trim()), es = k === k.toUpperCase() ? ES : {}, w = s => `<${s}>`;
  if (!h) throw new Error("Forklaring mangler: " + linje); if (!x.length) throw new Error("Felt mangler: " + linje); const mer = { sp, losning: h, ...(hint ? { hint } : {}), ...(fig ? { figur: fig } : {}) };
  const lag = () => { switch (k) {
    case "E": case "N": return { type: "valg", svar: x[0], feil: x.slice(1), ...(k === "E" ? ES : {}), ...mer };
    case "F": case "f": return { type: "flervalg", riktige: D(x[0], " ; "), feil: D(x[1], " ; "), ...es, ...mer };
    case "T": case "t": case "A": return { type: "tekst", svar: D(x[0], " / "), ...(k === "t" ? { haand: false } : ES), ...(k === "A" ? { aksent: true } : {}), ...mer };
    case "P": return { type: "par", par: D(x[0], " / ").map(p => D(p, " = ")).map(([a, b]) => [w(a), b]), ...mer };
    case "Q": case "p": return { type: "par", par: D(x[0], " / ").map(p => D(p, " = ")), ...es, ...mer };
    case "R": case "r": return { type: "rekke", svar: D(x[0], " / "), ...es, ...mer };
    case "C": case "c": { const kv = D(x[0], " / ").map(z => [z.slice(0, z.indexOf(":")).trim(), D(z.slice(z.indexOf(":") + 1), " ; ")]); return { type: "sorter", kurver: kv.map(z => z[0]), ting: kv.flatMap((z, i) => z[1].map(q => [k === "C" ? w(q) : q, i])), ...mer }; }
    case "G": case "g": return { type: "fyll", tekst: x[0], ...(x[1] ? { godta: x[1].split(";").map(q => q.trim() ? q.split("/").map(y => y.trim()) : []) } : {}), ...es, ...mer };
    case "W": return { type: "bygg", svar: D(x[0], " / "), ekstra: x[1] ? D(x[1], " / ") : [], ...(x[2] ? { ogsaa: D(x[2], " ; ") } : {}), skille: " ", ...ES, ...mer };
    case "M": return { type: "merk", tekst: x[0], ...ES, ...mer };
    case "m": return { type: "merk", biter: D(x[0], " / "), svar: x[1].split(",").map(Number), ...mer };
    case "D": return { type: "tekst", ...ES, ...mer, sp: "Hør, og skriv det du hører.", lyd: w(D(x[0], " / ")[0]), lydtekst: `Skriv denne setningen på spansk: «${sp}» Ordene er, i alfabetisk rekkefølge: ${w(D(x[0], " / ")[0].replace(/[¿?¡!.,]/g, "").toLowerCase().split(/\s+/).sort((a, b) => a.localeCompare(b, "es")).join(", "))}`, svar: D(x[0], " / ") };
    case "L": case "l": return { type: "valg", ...mer, sp: x[0], lyd: w(sp), lydtekst: w(sp), svar: x[1], feil: x.slice(2), ...(k === "l" ? ES : {}) };
    case "O": return { type: "valg", ...ES, ...mer, sp: "Hør ordet. Hvordan skrives det?", lyd: w(x[0]), lydtekst: `Det høres omtrent ut som «${sp}».`, svar: x[0], feil: x.slice(1) };
  } throw new Error("Ukjent kode: " + linje); };
  return { g, o: lag() };
};
const sp = t => L(t).map(lesSp), av = l => (r, n) => { const { figur, ...o } = r.av(G5(l, n)).o; return figur ? { ...o, fig: FIGUR[figur]() } : o; };

/* ---------- Samtaler ---------- */
const prat = (l, nb) => F.esDialog(l.map(x => [x[0], x[1]]), nb ? { nb: l.map(x => x[2] || null) } : {});
const samtaler = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b), m = /^@([1-5]+)(!?) (.+)$/.exec(l[0]), s = l.find(x => x[0] === "="), rep = l.slice(1).filter(x => x[0] !== "=").map(x => { const i = x.indexOf(":"), [a, nb = ""] = x.slice(i + 1).split(" = "); return [x.slice(0, i), a.trim(), nb.trim()]; }); if (!m) throw new Error("Samtale: " + l[0]); const [v, h = ""] = s ? del(s.slice(1), "||") : ["", ""], [svar, ...feil] = del(v); return { g: m[1], rekke: !!m[2], om: m[3], l: rep, svar, feil, h }; });
const DI = {
  svar: l => (r, n) => { const x = r.av(G5(l, n).filter(x => x.svar)); return { type: "valg", ...ES, sp: `${x.om} Hvilken replikk mangler?`, fig: prat(x.l, n < 3), svar: x.svar, feil: x.feil, losning: `<${x.svar}> ${x.h}` }; },
  rekke: l => (r, n) => { const x = r.av(G5(l, n).filter(x => x.rekke)), full = x.l.map(q => q[1] === "…" ? [q[0], x.svar, ""] : q); return { type: "rekke", ...ES, sp: `${x.om} Sett samtalen i riktig rekkefølge.`, svar: full.map(q => `${q[0]}: ${q[1]}`), losning: full.map(q => ({ t: `${q[0]}: <${q[1]}>${q[2] ? ` (${q[2]})` : ""}` })) }; }
};

/* ---------- Bilder ----------  navnene kommer fra tegningen, og den norske betydningen fra glosene */
const BI = (bilde, nokler, G) => {
  const K = L(nokler.replace(/ /g, "\n")), navn = k => BILDER[bilde].deler[k][0], nb = k => { const g = G.find(x => x[0].split("|").includes(navn(k))); return g ? g[1].split("|")[0] : ""; }, los = k => `<${navn(k)}>${nb(k) ? ` betyr **${nb(k)}**.` : ""}`, velg = (r, n) => r.av(K);
  return {
    trykk: (r, n) => { const k = velg(r, n); return { type: "trykk", bilde, svar: k, blant: K, sp: `Trykk på <${navn(k)}>.`, losning: los(k) }; },
    hor: (r, n) => { const k = velg(r, n); return { type: "trykk", bilde, svar: k, blant: K, sp: "Hør ordet, og trykk på det i bildet.", lyd: `<${navn(k)}>`, lydtekst: `<${navn(k)}>`, losning: los(k) }; },
    spor: (r, n) => { const k = velg(r, n), f = r.trekk(K.filter(q => navn(q) !== navn(k)), 3); return { type: "valg", ...ES, sp: "Hva heter det som er merket med spørsmålstegn?", fig: F.bilde(bilde, { spor: k, alt: "Tegning der én ting er merket med spørsmålstegn." }), svar: navn(k), feil: f.map(navn), losning: los(k) }; },
    skriv: (r, n) => { const k = velg(r, n), g = G.find(x => x[0].split("|").includes(navn(k))), a = g ? g[0].split("|") : [navn(k)]; return { type: "tekst", ...ES, sp: "Hva heter det som er merket med spørsmålstegn? Skriv ordet på spansk.", fig: F.bilde(bilde, { spor: k, alt: "Tegning der én ting er merket med spørsmålstegn." }), svar: [...new Set(a.flatMap(x => [x, x.replace(/^(el|la|los|las) /, ""), x.replace(/^el /, "un ").replace(/^la /, "una ").replace(/^los /, "unos ").replace(/^las /, "unas ")]))], hint: `Ordet begynner på «${navn(k).replace(/^(el|la|los|las) /, "")[0]}».`, losning: los(k) }; },
    sagt: t => { const l = L(t).map(x => { const [k, s, no, ny] = del(x.replace(/^\d+ /, "")), g = x.split(" ")[0]; return { g, k, s, no, ny }; }); return (r, n) => { const x = r.av(G5(l, n)); return { type: "trykk", bilde, svar: x.k.includes(",") ? x.k.split(",") : x.k, blant: K, sp: `Les, og trykk på det setningen handler om.${nyeOrd(x.ny)}\n\n<${x.s}>`, losning: `<${x.s}> (${x.no})` }; }; }
  };
};
// Skriver man et annet ord for det samme i hullet (boli, celular), er det også riktig, så lenge artikkelen foran passer
const SAMME = { encantado: ["encantada"], "perdón": ["perdone", "disculpe"], "adiós": ["chao"], luego: ["pronto"], inteligente: ["listo"], guapo: ["lindo"], "simpático": ["amable"], perezoso: ["vago", "flojo"], mayor: ["vieja"], "marrón": ["café"], "castaño": ["marrón", "café"], naranja: ["anaranjado"], rosa: ["rosado"], morado: ["violeta", "lila"], comer: ["almorzar", "cenar"], beber: ["tomar"], ver: ["mirar"], "aquí tiene": ["aquí está"] };
const godtaGlo = (G, o) => { const m = /\[([^|\]]+)\]/.exec(o.tekst), g = G.find(x => x[0].split("|")[0] === o.glose); if (!m || !g) return o; const w = m[1].toLowerCase(), [f, ...andre] = g[0].split("|"), art = (/^(el|la|los|las) /.exec(f) || [""])[0], l = [...(art && f.slice(art.length) === w ? andre.filter(x => x.startsWith(art)).map(x => x.slice(art.length)) : []), ...(SAMME[w] || [])]; return l.length ? { ...o, godta: [l] } : o; };
const ord = t => L(t).map(x => { const g = x.split(/\s\|\s/).map(y => y.trim()); if (g.length !== 2 && (g.length !== 4 || !/\[/.test(g[2]))) throw new Error("Glose: " + x); return g; }), likStor = t => t.replace(/\[([^\]]+)\]/g, (m, x) => { const [a, ...b] = x.split("|"), f = /^\p{Lu}/u.test(a) ? stor : liten; return `[${[...new Set([a, ...b.map(f)])].join("|")}]`; }), glo = G => (r, n) => { const o = F.es.gloser(G, n, r); return o.type === "fyll" ? godtaGlo(G, { ...o, tekst: likStor(o.tekst) }) : o; }, raskG = G => (r, n) => F.es.raskGlose(G, r, n);

const bøy = v => (r, n) => { const o = F.es.boying(v, "presente", n, r); return { ...o, sp: o.sp.replace("(være, hvem, hva)", "(være)").replace("Tid: presente.", "(nåtid)") }; };

/* ---------- Snakke og skrive selv ---------- */
const snakk = t => { const l = L(t).map(x => { const [q, svar, betyr, s] = del(x.replace(/^\d+ /, "")), g = x.split(" ")[0]; if (!s) throw new Error("Snakk: " + x); return { g, q, svar, betyr, s: s.split(" ; ") }; }); return (r, n) => { const x = r.av(G5(l, n)), skjul = x.q[0] === "!"; return { type: "snakk", sp: skjul ? x.q.slice(1).trim() : x.q, svar: x.svar, betyr: x.betyr, sjekk: x.s, ...(skjul ? { skjul: true } : {}), losning: `<${x.svar}> (${x.betyr})` }; }; };
const fri = t => { const l = L(t).map(x => { const [q, min, s, eks, nb] = del(x.replace(/^\d+ /, "")), g = x.split(" ")[0]; if (!nb) throw new Error("Fri: " + x); return { g, q, min: +min, s: s.split(" ; "), eks, nb }; }); return (r, n) => { const x = r.av(G5(l, n)); return { type: "fri", ...ES, sp: x.q, min: x.min, sjekk: x.s, eksempel: `<${x.eks}>`, losning: `Eksempelet på norsk: ${x.nb}`, hint: "Bruk setninger du kan fra før. Korte og riktige setninger er bedre enn lange og uklare." }; }; };

// Ord i oppgaven som ikke er lært ennå, med betydning: «plumas = fjær ; patas = bein»
const nyeOrd = l => l ? ` Nye ord: ${l.split(" ; ").map(x => x.split(" = ")).map(([a, b]) => `<${a}> = ${b}`).join(", ")}.` : "";

/* ---------- Figurer til forklaringene ---------- */
const TT = s => T(e(s)), hx = f => FARGE[f] || f, an = (k, d, v = .5) => `class="a-${k}" style="--d:${rd(d)}s;--v:${v}s;`, tab = (l, o) => F.tabell(l.map(r => r.map(e)), o);
const brik = (t, f = "bla", under = "", d = 0) => `<span ${an("inn", d)}display:inline-block;margin:3px 2px;padding:3px 9px;border-radius:8px;border:2px solid ${hx(f)};background:${hx(f)}22;line-height:1.3;vertical-align:top">${T(`{es:${t}}`)}${under ? `<small style="display:block;font-size:13px;font-weight:600;opacity:.85">${TT(under)}</small>` : ""}</span>`;
const linje = (l, { d = .2, p = .5, s = 18 } = {}) => { let n = d - p; return `<div style="font-size:${s}px;font-weight:600;line-height:2.1;text-align:center;padding:4px 2px">` + l.map(x => typeof x === "string" ? T(`{es:${x}}`) : brik(x[0], x[1], x[2], n += p)).reduce((a, b, i) => a + (i && !(typeof l[i] === "string" && /^[.,?!;:]/.test(l[i])) ? " " : "") + b, "") + "</div>"; };   // spansk setning av biter: "tekst" eller ["ord", farge, merkelapp]
const linjer = (l, { d = .2, p = .8, s = 17 } = {}) => l.map((x, i) => `<div ${an("vis", d + i * p)}">${linje(x, { d: d + i * p + .2, s })}</div>`).join("");
const bokser = (l, { d = .2, p = .6 } = {}) => l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:520px;padding:8px 12px;border-radius:8px;border-left:5px solid ${hx(f)};background:${hx(f)}18;font-size:16px;line-height:1.45"><b>${TT(a)}</b>${b ? "<br>" + TT(b) : ""}</div>`).join("");
const feilrett = (l, { d = .2, p = .9 } = {}) => l.map(([a, b], i) => `<div ${an("vis", d + i * p)}margin:8px auto;max-width:480px;text-align:left;font-size:17px;font-weight:600;line-height:1.5"><div style="color:var(--rod)">✗ <s style="text-decoration-thickness:1.5px">${T(`{es:${a}}`)}</s></div><div ${an("inn", d + i * p + .4)}color:var(--gronn)">✓ ${T(`{es:${b}}`)}</div></div>`).join("");
const samt = t => prat(L(t).map(x => { const i = x.indexOf(":"), [a, nb = ""] = x.slice(i + 1).split(" = "); return [x.slice(0, i), a.trim(), nb.trim()]; }), true);

/* ============================================================ FØRSTE MØTE ============================================================ */
const HILSE = ord(`hola | hei | ¡[Hola], Lucía! | Hei, Lucía!
buenos días | god morgen|god dag | [Buenos] días, señora Romero. | God morgen, fru Romero.
buenas tardes | god ettermiddag | Buenas [tardes], señor García. | God ettermiddag, herr García.
buenas noches | god natt|god kveld | Buenas [noches], mamá. | God natt, mamma.
adiós|chao | ha det | [Adiós], Mateo. | Ha det, Mateo.
hasta luego|hasta pronto|nos vemos | vi ses | Hasta [luego], Ana. | Vi ses, Ana.
hasta mañana | vi ses i morgen | Hasta [mañana], Camila. | Vi ses i morgen, Camila.
gracias | takk | Muy bien, [gracias]. | Veldig bra, takk.
muchas gracias | tusen takk | [Muchas] gracias, Jonas. | Tusen takk, Jonas.
de nada | bare hyggelig|ingen årsak | De [nada], Amina. | Bare hyggelig, Amina.
por favor | vær så snill | Un café, por [favor]. | En kaffe, vær så snill.
perdón|perdona|perdone|disculpa|disculpe|lo siento | unnskyld | [Perdón], señora. | Unnskyld, frue.
sí | ja | [Sí], gracias. | Ja, takk.
no | nei | [No], gracias. | Nei, takk.
bien | bra | Estoy [bien], gracias. | Jeg har det bra, takk.
muy bien | veldig bra | [Muy] bien, ¿y tú? | Veldig bra, og du?
mal | dårlig | Hoy estoy [mal]. | I dag har jeg det dårlig.
regular|más o menos | sånn passe | Estoy [regular], ¿y tú? | Jeg har det sånn passe, og du?
señor | herr | Buenos días, [señor] García. | God morgen, herr García.
señora | fru | Adiós, [señora] Rojas. | Ha det, fru Rojas.
encantado|encantada|mucho gusto | hyggelig å møte deg | ¡[Encantado], Lucía! | Hyggelig å møte deg, Lucía!`);
const HILSESP = sp(`1N Du møter en venn på gata midt på dagen. Hva passer? | <¡Hola!> | <¡Adiós!> | <De nada.> || <Hola> betyr hei, og passer hele dagen.
1N Du går hjem fra skolen. Hva sier du til vennene dine? | <¡Adiós!> | <¡Hola!> | <Por favor.> || <Adiós> betyr ha det.
1N Noen gir deg en gave. Hva sier du? | <¡Gracias!> | <¡Adiós!> | <De nada.> || <Gracias> betyr takk. <De nada> er det den andre svarer.
1N Hvordan høres bokstaven h i <hola> ut? | Den er stum, så ordet begynner på o | Som h i norsk «hei» | Som en k || H er alltid stum på spansk: <hola> uttales «ola».
12N Hva er spesielt med spørsmål og utrop på spansk? | De har et tegn opp ned foran også: <¿Qué tal?> <¡Hola!> | De skrives med bare store bokstaver | De har to spørsmålstegn etter hverandre til slutt || Tegnet foran varsler at nå kommer det et spørsmål eller et utrop.
12N Klokka er åtte om morgenen. Hvordan hilser du på læreren? | <Buenos días.> | <Buenas noches.> | <Hasta mañana.> || <Buenos días> brukes fram til lunsj, som er rundt klokka to i Spania. I mye av Latin-Amerika skifter man klokka tolv.
12N Klokka er fem på ettermiddagen. Hva sier du når du går inn i en butikk? | <Buenas tardes.> | <Buenos días.> | <De nada.> || Fra lunsj til det blir mørkt sier man <buenas tardes>.
23N Klokka er ti om kvelden. Hva betyr <buenas noches> når du *kommer* til noen? | God kveld | God natt | Ha det bra || <Buenas noches> brukes både som god kveld og god natt.
2P Hva hører sammen? | hola = hei / adiós = ha det / gracias = takk / por favor = vær så snill || De fire ordene kommer du langt med.
23P Hva hører sammen? | buenos días = god morgen / buenas tardes = god ettermiddag / buenas noches = god natt / hasta mañana = vi ses i morgen || <Días> er dager, <tardes> ettermiddager og <noches> netter.
23C Sorter: sier du det når du kommer eller når du går? | Når du kommer: hola ; buenos días ; ¿qué tal? / Når du går: adiós ; hasta luego ; hasta mañana || <Hasta> betyr «til»: <hasta mañana> er «til i morgen».
34C Sorter etter hva du vil si. | Hilse: hola ; buenas tardes / Være høflig: gracias ; por favor ; perdón / Ta farvel: chao ; hasta luego ; adiós || <Chao> (fra italiensk) brukes over hele den spansktalende verden, mest i Latin-Amerika.
34R Sett samtalen i rekkefølge. | Hola, ¿qué tal? / Muy bien, gracias. ¿Y tú? / Yo, regular. Hasta luego. / Adiós, hasta mañana. || Først hilser man, så svarer man og spør tilbake, og til slutt tar man farvel.
3T Noen sier <gracias> til deg. Skriv et høflig svar på spansk. | de nada / no hay de qué / por nada / no es nada / con gusto / con mucho gusto / a ti / a usted / gracias a ti || <De nada> betyr ordrett «for ingenting».
34T Hvordan spør du «Hvordan går det?» på spansk? | ¿Qué tal? / ¿Cómo estás? / ¿Cómo te va? / ¿Cómo está? / ¿Cómo está usted? / ¿Qué tal estás? / ¿Cómo va? / ¿Cómo vas? / ¿Cómo andas? / ¿Qué tal todo? / ¿Qué tal te va? / Hola, ¿qué tal? || <¿Qué tal?> og <¿Cómo estás?> betyr det samme. <¿Qué tal?> er kortest.
45T Klokka er ti om formiddagen, og du møter naboen, fru Romero. Skriv en høflig hilsen på spansk. | buenos días, señora Romero / buenos días / buenos días, señora / hola, buenos días || Om formiddagen er det <buenos días>. <Señora> gjør det ekstra høflig.
45T Du skal legge deg. Hva sier du til familien? Skriv på spansk. | buenas noches / hasta mañana / buenas noches a todos / buenas noches, hasta mañana / buenas noches, familia || <Buenas noches> brukes når man legger seg.
45T Svar på spansk: <¿Qué tal?> Du har det veldig bra, og du sier takk. | muy bien, gracias / estoy muy bien, gracias / genial, gracias / fenomenal, gracias / yo muy bien, gracias / bien, muy bien, gracias / muy bien, muchas gracias / muy bien, gracias, ¿y tú? / muy bien, gracias, ¿y usted? / estoy muy bien, muchas gracias / estoy muy bien, gracias, ¿y tú? / estupendo, gracias / excelente, gracias / gracias, muy bien || <Muy bien, gracias.> Vil du holde samtalen i gang, legger du til <¿Y tú?>
45G Fyll ut samtalen. | – ¡[Hola], Mateo! ¿Qué [tal]?¶– Muy [bien], gracias. ¿Y [tú]? | ;;;vos || <¡Hola, Mateo! ¿Qué tal?> <Muy bien, gracias. ¿Y tú?> || Du skal bruke hei, «tal», bra og du.
45G Fyll ut det som mangler. | Buenos [días], señora. Un café, por [favor]. Muchas [gracias]. || God morgen, frue. En kaffe, vær så snill. Tusen takk. || Om morgenen, og høflig.
5N Du skal si «hyggelig å møte deg». Når sier man <encantada> i stedet for <encantado>? | Når den som snakker, er jente eller kvinne | Når man snakker til en jente eller kvinne | Når man snakker til flere samtidig | Når man møter noen om kvelden || Ordet retter seg etter den som *snakker*. Amina sier <encantada>, og Jonas sier <encantado>. <Mucho gusto> passer for alle.
5F Hvilke svar passer på <¿Qué tal?> | Muy bien, ¿y tú? ; Regular. ; Mal, muy mal. | De nada. ; Hasta mañana. ; Por favor. || Man svarer hvordan man har det: veldig bra, sånn passe, dårlig.
5F Hva passer når du *forlater* noen? | Hasta luego. ; Chao. ; Adiós, hasta mañana. | Encantado. ; ¿Qué tal? ; De nada. || <Hasta luego> brukes også når man ikke har noen avtale om å ses.
4N Hvorfor heter det <buenos días>, men <buenas noches>? | <Día> er hankjønn og <noche> er hunkjønn, og ordet foran retter seg etter det | <Buenos> brukes når det er lyst ute, og <buenas> brukes når det er mørkt | <Buenos> sier man til menn, og <buenas> sier man til kvinner || Det handler om ordene, ikke om hvem du snakker til. Mer om kjønn senere.`);
const HILSEDI = samtaler(`@12 Lucía møter Ana på skolen.
Lucía: ¡Hola, Ana! ¿Qué tal? = Hei, Ana! Hvordan går det?
Ana: …
= Muy bien, gracias. | Adiós, Lucía. | De nada. || (Veldig bra, takk.) Lucía spør hvordan det går, så Ana sier hvordan hun har det.
@12 Hugo får en is av Lucía.
Lucía: Hugo, ¡un helado! = Hugo, en is!
Hugo: …
= ¡Muchas gracias! | ¡Buenas noches! | ¡Hasta mañana! || (Tusen takk!) Man takker når man får noe.
@12 Mateo og Diego går hver til sitt etter skolen.
Mateo: ¡Hasta mañana, Diego! = Vi ses i morgen, Diego!
Diego: …
= ¡Adiós, Mateo! | ¡Hola, Mateo! | ¡Encantado, Mateo! || (Ha det, Mateo!) Mateo tar farvel, og da gjør Diego det også.
@123 I butikken.
Señora: Muchas gracias, Camila. = Tusen takk, Camila.
Camila: …
= De nada, señora. | Por favor, señora. | Perdón, señora. || (Bare hyggelig, frue.) Det er svaret på takk.
@1234! Jonas møter Lucía for første gang.
Jonas: ¡Hola! Soy Jonas. = Hei! Jeg er Jonas.
Lucía: Hola, Jonas. Soy Lucía. = Hei, Jonas. Jeg er Lucía.
Jonas: …
Lucía: Igualmente. = I like måte.
= Encantado, Lucía. | De nada, Lucía. | Buenas noches, Lucía. || (Hyggelig å møte deg, Lucía.) <Igualmente> betyr «i like måte».
@2345! Jonas ringer til Lucía i Sevilla.
Lucía: ¿Sí? = Ja?
Jonas: Hola, Lucía. Soy Jonas. = Hei, Lucía. Det er Jonas.
Lucía: ¡Hola, Jonas! ¿Cómo estás? = Hei, Jonas! Hvordan har du det?
Jonas: …
= Regular. ¿Y tú? | Hasta luego. ¿Y tú? | De nada. ¿Y tú? || (Sånn passe. Og du?) <¿Cómo estás?> betyr det samme som <¿Qué tal?>
@345 Amina går inn på en kafé i Sevilla klokka fem.
Camarero: …
Amina: Buenas tardes. Un chocolate, por favor. = God ettermiddag. En sjokolade, takk.
= Buenas tardes. | Buenas noches. | Hasta la noche. || (God ettermiddag.) Klokka fem er det fremdeles ettermiddag i Spania.
@345 Jonas dulter borti en dame på bussen.
Jonas: …
Señora: No pasa nada. = Det går bra.
= Perdón, señora. | De nada, señora. | Encantado, señora. || (Unnskyld, frue.) <No pasa nada> betyr «det gjør ingenting».
@45! Fru Romero treffer Mateo i gangen.
Señora Romero: Buenos días, Mateo. ¿Qué tal? = God morgen, Mateo. Hvordan går det?
Mateo: …
Señora Romero: Muy bien también. Hasta luego. = Veldig bra, jeg også. Vi ses.
Mateo: Adiós, señora Romero. = Ha det, fru Romero.
= Bien, gracias. ¿Y usted? | Bien, por favor. ¿Y tú? | De nada. ¿Y usted? || (Bra, takk. Og De?) <Usted> er den høflige formen av <tú>. Den brukes til voksne man ikke kjenner godt.`);
ferd({ id: "es8-hilse", kap: "Første møte", navn: "¡Hola! Hilse og være høflig", ikon: "¡H!", om: "De første ordene: hei, ha det, takk og hvordan går det?",
  forklar: () => [
    { t: "Det første ordet er <¡Hola!> Det betyr hei. Bokstaven **h er stum**, så du sier «ola». Legg merke til utropstegnet opp ned foran: spansk har tegn både foran og bak.", f: samt("Lucía: ¡Hola! = Hei!\nMateo: ¡Hola, Lucía! = Hei, Lucía!") },
    { t: "Hilsenen følger klokka. **God morgen** varer til lunsj, og lunsjen er rundt klokka to i Spania. I mye av Latin-Amerika går skillet klokka tolv.", f: tab([["Når?", "Spansk", "Norsk"], ["til lunsj", "<Buenos días>", "god morgen, god dag"], ["fra lunsj til det blir mørkt", "<Buenas tardes>", "god ettermiddag"], ["kveld og natt", "<Buenas noches>", "god kveld, god natt"]]) },
    { t: "Så spør du hvordan det går. <¿Qué tal?> passer til alle du kjenner. Svar med ett ord, og spør tilbake med <¿Y tú?> (og du?).", f: samt("Camila: ¿Qué tal? = Hvordan går det?\nMateo: Muy bien, gracias. ¿Y tú? = Veldig bra, takk. Og du?\nCamila: Regular. = Sånn passe.") },
    { t: "Fem høflige ord redder de fleste situasjoner.", f: bokser([["<por favor>", "vær så snill", "bla"], ["<gracias>", "takk", "gronn"], ["<de nada>", "bare hyggelig (svaret på takk)", "gronn"], ["<perdón>", "unnskyld", "oransje"], ["<sí> / <no>", "ja / nei", "lilla"]]) },
    { t: "Når du går, sier du <adiós> (ha det) eller <hasta luego> (vi ses). <Hasta mañana> betyr «til i morgen».", f: samt("Jonas: Adiós, Amina. = Ha det, Amina.\nAmina: ¡Hasta mañana! = Vi ses i morgen!") }
  ], oppgave: grader([[glo(HILSE), glo(HILSE), av(HILSESP), DI.svar(HILSEDI)], [glo(HILSE), glo(HILSE), av(HILSESP), DI.svar(HILSEDI)], [glo(HILSE), glo(HILSE), av(HILSESP), DI.svar(HILSEDI), DI.rekke(HILSEDI)], [glo(HILSE), glo(HILSE), av(HILSESP), DI.svar(HILSEDI)], [glo(HILSE), glo(HILSE), av(HILSESP), av(HILSESP), DI.rekke(HILSEDI)]]), rask: raskG(HILSE) });

/* ---------- Uttale ---------- */
// ord med stavelser: «ca-mi-sa 2 | skjorte» (stavelsen som har trykk)
const TRYKKORD = L(`ho-la 1 | hei
ca-sa 1 | hus
ga-to 1 | katt
a-mi-go 2 | venn
li-bro 1 | bok
fa-mi-lia 2 | familie
gui-ta-rra 2 | gitar
cho-co-la-te 3 | sjokolade
se-ñor 2 | herr
fa-vor 2 | tjeneste, i <por favor>
Ma-drid 2 | hovedstaden i Spania
es-pa-ñol 3 | spansk
pro-fe-sor 3 | lærer
ho-tel 2 | hotell
a-diós 2 | ha det
ca-fé 2 | kaffe
per-dón 2 | unnskyld
Bo-go-tá 3 | hovedstaden i Colombia
Mé-xi-co 1 | Mexico
mú-si-ca 1 | musikk
fút-bol 1 | fotball
Áf-ri-ca 1 | Afrika
te-lé-fo-no 2 | telefon
to-ma-te 2 | tomat
ma-ña-na 2 | i morgen
no-ches 1 | netter
tar-des 1 | ettermiddager
ac-ti-vi-dad 4 | aktivitet
lá-piz 1 | blyant
ú-ni-co 1 | eneste`).map(x => { const [a, nb] = del(x), [st, k] = a.split(" "); return { st: st.split("-"), k: +k - 1, ord: st.replace(/-/g, ""), nb }; });
const trykkregel = x => /[áéíóú]/.test(x.ord.toLowerCase()) ? "Aksenten viser hvor trykket er." : /[aeiouns]$/.test(x.ord) ? `Ordet slutter på ${/[ns]$/.test(x.ord) ? `konsonanten ${x.ord.slice(-1)}` : "en vokal"} og har ingen aksent. Da er trykket på **nest siste** stavelse.` : `Ordet slutter på ${x.ord.slice(-1)}, altså en annen konsonant enn n og s. Da er trykket på **siste** stavelse.`;
const TR = {
  valg: (r, n) => { const x = r.av(vindu(TRYKKORD.filter(x => x.st.length > (n > 2 ? 2 : 1) && new Set(x.st).size === x.st.length), n, 14)); return { type: "valg", sp: `Hvor er trykket i <${x.ord}> (${x.nb})? Orddelingen er ${x.st.join("-")}.`, lyd: `<${x.ord}>`, lydtekst: "Bruk reglene: aksent, vokal/n/s til slutt, eller en annen konsonant til slutt.", valg: x.st.map(y => y.toLowerCase()), svar: x.st[x.k].toLowerCase(), losning: trykkregel(x) }; },
  sorter: (r, n) => { const f = x => x.st.length - 1 - x.k, a = r.trekk(TRYKKORD.filter(x => f(x) === 0), 3), b = r.trekk(TRYKKORD.filter(x => f(x) === 1), 3); return { type: "sorter", sp: "Hvor er trykket? Bruk reglene, og sorter.", kurver: ["Siste stavelse", "Nest siste stavelse"], ting: r.bland([...a.map(x => [`<${x.ord}>`, 0]), ...b.map(x => [`<${x.ord}>`, 1])]), losning: [...a, ...b].slice(0, 6).map(x => ({ t: `<${x.ord}>: ${trykkregel(x)}` })) }; }
};
const LYDSP = sp(`1N Hvordan uttales h i <hotel>? | Den er stum | Som norsk h | Som sj | Som g || H er alltid stum på spansk.
1N Hvordan uttales ñ i <España>? | Som nj | Som n | Som m | Som ng || <España> høres ut som «espanja». Det er samme lyd som nj i «linje».
1N Hvordan uttales ll i <paella>? | Som norsk j | Som to l-er | Som en lang l | Som k || Dobbel l er omtrent som j: «pa-e-ja». Bokstaven y har samme lyd: <yo> (jeg).
1N Hvordan uttales j i <Jorge>? | Som ch i tysk «ach» | Som norsk j i «jakke» | Som engelsk j i «jump» | Den er helt stum her || J på spansk er en raspete lyd bak i halsen. I Karibia, Colombia og Mellom-Amerika er den mykere, nesten som norsk h.
12N Hvordan uttales vokalen u i <uno> (en)? | Som norsk o i «sol» | Som norsk u i «hus» | Som norsk y | Som norsk å || Spansk u er alltid som o i «sol», aldri som norsk u.
12N Hvordan uttales o i <no>? | Som norsk å i «gått» | Som norsk o i «sol» | Som norsk u i «hus» | Som norsk ø i «søt» || Spansk o er kort og rund, omtrent som å i «gått».
12N Hvor mange vokallyder har spansk? | Fem: a, e, i, o, u | Ni, som på norsk | Sju: a, e, i, o, u, y, å | Tre: a, i, u || Bare fem, og de uttales likt hver gang. Det gjør spansk lettere å lese høyt enn engelsk.
12N Hvordan uttales v i <vino> (vin)? | Som b | Som norsk v | Som f | Som engelsk w || B og v uttales likt på spansk. <Vino> høres ut som «bino».
12P Hvordan uttales bokstaven? | ñ = nj / ll = j / qu = k / h = stum || <Qu> er alltid k, og u-en høres ikke: <¿qué?> er «ke».
23P Hvordan høres ordet omtrent ut? | queso (ost) = keso / hijo (sønn) = icho / niño (gutt) = ninjo / calle (gate) = kaje || Her er ch den raspete lyden i tysk «ach».
23N <Zumo> (juice) uttales ulikt i Spania og Latin-Amerika. Hvordan er z i det meste av Spania? | Som th i engelsk «think» | Som s i norsk «sol» | Som ts i «pizza» | Som stemt z i engelsk «zoo» || I det meste av Spania er z, og c foran e og i, lik th i «think». I Latin-Amerika og deler av Sør-Spania sier de s.
23N Hvordan uttales c i <cine> (kino) i Mexico? | Som s | Som k | Som th i «think» | Som sj || Foran e og i er c en s-lyd i Latin-Amerika. I det meste av Spania er den som th i «think».
23N Hvordan uttales c i <casa> (hus)? | Som k | Som s | Som th i «think» | Som g || Foran a, o og u er c alltid k.
23N Hvordan uttales g i <gente> (folk)? | Som spansk j i <hijo> | Som g i norsk «gate» | Som norsk j i «jente» | Som sj i «sjel» || Foran e og i er g lik spansk j. Foran a, o og u er den som norsk g: <gato>.
23C Hvilken lyd har bokstaven c? | Som k: casa ; coche ; cuna / Som s eller th: cine ; cena ; cinco || Foran a, o, u er c som k. Foran e og i er den som s (Latin-Amerika) eller th (det meste av Spania).
23C Hvilken lyd har bokstaven g? | Som norsk g: gato ; amigo ; guitarra / Som spansk j: gente ; Argentina ; página || I <guitarra> er u-en stum. Den står der bare for at g skal være hard.
34C Sorter etter r-lyden. | Kort r (ett slag): pero ; caro ; tres / Rullende r: perro ; rojo ; guitarra || Rullende r har du i <rr>, og når r er først i ordet.
34N Hva er forskjellen på <pero> og <perro>? | <Pero> betyr «men», og <perro> betyr «hund» | De betyr det samme, men <perro> brukes i Spania | <Pero> er én hund, og <perro> er flere hunder || R-en skiller ordene. <Perro> har den rullende r-en.
2345O gato (katt) | gato | jato | cato | gatto || <Gato> (katt) har g foran a, og da er lyden som norsk g.
2345O ninjo (gutt) | niño | nino | ninjo | nigno || <Niño> (gutt) skrives med ñ.
2345O jamar (ringe, kalle) | llamar | jamar | yamar | lamar || <Llamar> skrives med ll, som i <me llamo>. Y har samme lyd, men <yamar> finnes ikke.
2345O keso (ost) | queso | keso | ceso | cueso || <Queso> (ost). K-lyden foran e og i skrives qu.
2345O ola (hei) | hola | ola | jola | holla || <Hola> (hei) har stum h. <Ola> uten h finnes også: det betyr «bølge».
345O be-inte (tjue) | veinte | beinte | vente | viente || <Veinte> skrives med v, men uttales med b-lyd. E og i høres begge to, i samme stavelse.
345O rojo, med raspete lyd i midten (rød) | rojo | roho | roco | royo || <Rojo> (rød) har spansk j i midten.
345O gitarra (gitar) | guitarra | gitarra | quitarra | guitara || <Guitarra> har stum u og rullende r.
345O pa-e-ja (en risrett) | paella | paeya | paela | pajella || <Paella> skrives med ll.
4N I hvilket ord er u-en *ikke* stum? | <agua> (vann) | <guitarra> (gitar) | <queso> (ost) | <quince> (femten) || U er stum i que, qui, gue og gui. I <agua> hører du den.
4N Hvilket ord har samme j-lyd som <hijo>? | <general> (generell) | <gusto> (glede) | <guerra> (krig) | <gracias> (takk) || G foran e og i er lik spansk j. I <guerra> er g hard, fordi det står en stum u etter.
45N Noen i Madrid sier <gracias> og noen i Bogotá sier <gracias>. Hva er forskjellen? | I Madrid er c-en som th i «think», og i Bogotá som s | I Madrid er g-en helt stum, og i Bogotá er den hard | I Madrid er trykket på siste stavelse, og i Bogotá på første || Begge er helt riktige. Velg den ene måten, og hold deg til den.
45N Hvorfor må <perdón> ha aksent? | Uten aksent ville trykket vært på <per> | Alle ord som slutter på n, skal ha aksent | Aksenten gjør o-en lang, som i norsk || Ordet slutter på n. Uten aksent har ord på vokal, n eller s trykket på nest siste stavelse.
45N Hvordan ville ordet <cafe> blitt uttalt uten aksent? | Med trykket på <ca> | Med trykket på <fe> | Likt på begge stavelsene || Ordet slutter på vokal. Uten aksent faller trykket på nest siste, altså <ca>.
45F Hvilke ord har rullende r? | rosa ; perro ; Roma | caro ; pero ; tres || R er rullende først i ordet og når den er dobbel.
45F Hvilke ord uttales med spansk j-lyd? | jamón ; gente ; hijo | gato ; guitarra ; agua || J er alltid slik, og g er det foran e og i.
5T Skriv et spansk ord som uttales «ola» og betyr «hei». | hola || H er stum, men den må skrives. <Ola> uten h betyr bølge.
5T Hør, og skriv ordet. Det betyr «i morgen» og uttales omtrent «manjana». | mañana || Lyden nj skrives ñ.
5T Ordet uttales omtrent «ke» og betyr «hva». Skriv det med aksent. | qué || K-lyden foran e skrives qu: <qué>.
5T Ordet uttales omtrent «kaje» og betyr «gate». Skriv det. | calle / la calle || J-lyden skrives ll: <calle>.`);
ferd({ id: "es8-lyder", kap: "Første møte", navn: "Slik høres spansk ut", ikon: "ñ ll", om: "Stum h, raspete j, ñ, ll og hvor trykket skal ligge.",
  forklar: () => [
    { t: "Gode nyheter: spansk uttales nesten alltid slik det skrives. Det er bare **fem vokallyder**, og de er like hver gang.", f: tab([["Bokstav", "Som i norsk", "Eksempel"], ["a", "a i «katt»", "<casa> (hus)"], ["e", "e i «hest»", "<tres> (tre)"], ["i", "i i «sitt»", "<sí> (ja)"], ["o", "å i «gått»", "<no> (nei)"], ["u", "o i «sol»", "<uno> (en)"]]) },
    { t: "Noen konsonanter må du lære på nytt. Trykk på ordene for å høre dem.", f: tab([["Skrives", "Høres ut som", "Eksempel"], ["h", "ingenting, den er stum", "<hola> (hei)"], ["ñ", "nj", "<niño> (gutt)"], ["ll og y", "j", "<calle> (gate), <yo> (jeg)"], ["j", "ch i tysk «ach»", "<rojo> (rød)"], ["ch", "tsj, som i «cheese»", "<noche> (natt)"], ["qu", "k, u-en er stum", "<queso> (ost)"], ["v", "b", "<vino> (vin)"]]) },
    { t: "Noen lyder varierer. I Buenos Aires og Uruguay høres ll og y ut som sj: «kasje» for <calle>. I Karibia, Colombia og Mellom-Amerika er j mykere, nesten som norsk h. Alt er riktig spansk.", f: tab([["", "Mange steder", "Noen steder"], ["<calle> (gate)", "«kaje»", "«kasje»"], ["<rojo> (rød)", "raspete j", "myk h"]]) },
    { t: "**C** og **g** skifter lyd etter hvilken vokal som kommer etter. C foran e og i, og z, uttales på to måter: som th i «think» i det meste av Spania, og som s i Latin-Amerika og deler av Sør-Spania. Begge er riktige. I **gue** og **gui** er u-en stum: den viser bare at g er hard.", f: tab([["", "foran a, o, u", "foran e, i"], ["c", "k: <casa>", "s eller th: <cine>"], ["g", "g: <gato>", "spansk j: <gente>"], ["gu", "", "g: <guitarra>"]]) },
    { t: "En enkel r er ett lite slag med tungen. **Rr**, og r først i ordet, skal rulle. Det skiller ord fra hverandre.", f: linjer([[["pero", "bla", "men"], ["perro", "oransje", "hund"]], [["caro", "bla", "dyr (om pris)"], ["carro", "oransje", "bil i Latin-Amerika"]]]) },
    { t: "Trykket følger tre regler. Aksenttegnet vinner alltid.", f: bokser([["1. Aksent: trykket er der", "<café, música, adiós>", "oransje"], ["2. Slutter på vokal, n eller s: nest siste stavelse", "<casa, amigo, tardes>", "bla"], ["3. Slutter på en annen konsonant: siste stavelse", "<señor, hotel, Madrid>", "gronn"]]) }
  ], oppgave: grader([[av(LYDSP), av(LYDSP), TR.valg], [av(LYDSP), av(LYDSP), TR.valg], [av(LYDSP), av(LYDSP), TR.valg, TR.sorter], [av(LYDSP), av(LYDSP), TR.valg, TR.sorter], [av(LYDSP), av(LYDSP), TR.sorter, TR.valg]]) });

/* ---------- Alfabetet ---------- */
const ABC = "a:a b:be c:ce d:de e:e f:efe g:ge h:hache i:i j:jota k:ka l:ele m:eme n:ene ñ:eñe o:o p:pe q:cu r:erre s:ese t:te u:u v:uve w:uve_doble x:equis y:ye z:zeta".split(" ").map(x => x.replace("_", " ").split(":"));
const BNAVN = Object.fromEntries(ABC), stav = s => s.toLowerCase().split("").map(c => BNAVN[c] || (c === "á" ? "a con acento" : c === "é" ? "e con acento" : c === "í" ? "i con acento" : c === "ó" ? "o con acento" : "u con acento")).join(", ");
const NAVNENE = "Ana Eva Lola Pablo Diego Marta Hugo Nuria Raúl Iván Sofía Tomás José Lucía Carmen Javier Begoña Íñigo Ximena Joaquín Jorge Martín Yolanda Nicolás".split(" ");
const nesten = (s, r) => { const v = new Set(), bytt = { a: "e", e: "a", i: "e", o: "a", u: "o", n: "m", m: "n", r: "l", l: "r", v: "b", b: "v", g: "j", j: "g", s: "z", z: "s", í: "i", ú: "u", á: "a", ó: "o", é: "e", ñ: "n", t: "d", d: "t", p: "b", c: "s", y: "i", x: "j", h: "j" }; for (let i = 0; i < 40 && v.size < 3; i++) { const k = r.hel(0, s.length - 1), c = s[k].toLowerCase(), y = s.slice(0, k) + (bytt[c] || "a") + s.slice(k + 1); if (stor(y) !== s) v.add(stor(y)); } return [...v]; };
const AB = {
  navn: (r, n) => { const v = n < 2 ? ABC.filter(x => "abdefilmnopstu".includes(x[0])) : ABC, [b, na] = r.av(v), f = r.trekk(v.filter(x => x[1] !== na), 3); return { type: "valg", sp: `Hva heter bokstaven **${b}** på spansk?`, svar: `<${na}>`, feil: f.map(x => `<${x[1]}>`), losning: `Bokstaven ${b} heter <${na}>.` }; },
  hor: (r, n) => { const v = n < 2 ? ABC.filter(x => "abdefilmnopstu".includes(x[0])) : ABC, [b, na] = r.av(v), f = r.trekk(v.filter(x => x[1] !== na), 3); return { type: "valg", sp: "Hør navnet på bokstaven. Hvilken er det?", lyd: `<${na}>`, lydtekst: `<${na}>`, svar: b, feil: f.map(x => x[0]), losning: `<${na}> er navnet på bokstaven ${b}.` }; },
  par: k => (r) => { const v = r.trekk(ABC, k); return { type: "par", sp: "Koble bokstaven til navnet.", par: v.map(x => [x[0], `<${x[1]}>`]), losning: v.map(x => `${x[0]} = <${x[1]}>`).join(", ") + "." }; },
  velgNavn: (r, n) => { const s = r.av(vindu(NAVNENE, n)); return { type: "valg", ...ES, sp: "Noen staver navnet sitt. Hvilket navn er det?", lyd: `<${stav(s)}>`, lydtekst: `<${stav(s)}>`, svar: s, feil: nesten(s, r), losning: `<${stav(s)}> blir ${s}.` }; },
  skrivNavn: (r, n) => { const s = r.av(vindu(NAVNENE, n)); return { type: "tekst", ...ES, sp: "Hør, og skriv navnet som blir stavet.", lyd: `<${stav(s)}>`, lydtekst: `<${stav(s)}>`, svar: s, aksent: true, hint: "Skriv én bokstav om gangen. <Con acento> betyr «med aksent».", losning: `<${stav(s)}> blir ${s}.` }; },
  rekke: (r, n) => { const i = r.hel(0, 27 - 5), v = n < 4 ? ABC.slice(i, i + 5) : r.trekk(ABC, 5).sort((a, b) => ABC.indexOf(a) - ABC.indexOf(b)); return { type: "rekke", liggende: true, sp: "Sett bokstavene i rekkefølgen de har i det spanske alfabetet.", svar: v.map(x => x[0]), losning: "Rekkefølgen er som på norsk, men **ñ** kommer rett etter n, og alfabetet slutter med z." }; }
};
const ABCSP = sp(`12N Hvor mange bokstaver har det spanske alfabetet? | 27 | 29 | 26 | 24 || Det er de 26 du kjenner fra engelsk, og ñ.
12N Hvilken bokstav finnes i det spanske alfabetet, men ikke i det norske? | ñ | w | q | z || Ñ er en egen bokstav, ikke en n med pynt.
12N Hvilke norske bokstaver finnes *ikke* på spansk? | æ, ø og å | q, w og x | c, z og k | j, h og v || Æ, ø og å finnes ikke. Folk i Spania skriver ofte ø som o og å som a.
23N Hvor står ñ i ordboka? | Rett etter n | Helt til slutt | Sammen med n, som om det var samme bokstav | Rett etter m || Ñ er en egen bokstav mellom n og o.
23N Hva heter tegnet over ñ på spansk? | <la tilde> eller <la virgulilla> | <el acento> | <la coma> | <la eñe> || Spanskkyndige bruker <tilde> både om streken over ñ og om aksenttegnet.
23N Hva spør du om med <¿Cómo se escribe?> | Hvordan skrives det? | Hvordan uttales det? | Hva heter du? | Hva betyr det? || <Escribir> er å skrive. Setningen er fin når du skal notere et navn.
3N Noen staver: <be, a, erre, ce, e, ele, o, ene, a.> Hvilken by er det? | Barcelona | Bilbao | Badajoz | Bogotá || <be> b, <ce> c, <erre> r, <ele> l, <ene> n.
34T Noen staver et dyr: <ge, a, te, o.> Skriv ordet. | gato / el gato || <Ge> er g, <te> er t: <gato> (katt).
34T Noen staver en farge: <erre, o, jota, o.> Skriv ordet. | rojo || <Erre> er r og <jota> er j: <rojo> (rød).
34T Noen staver et land: <pe, e, erre, u con acento.> Skriv det. | Perú || <U con acento> er ú: <Perú>.
45T Noen staver en by: <eme, a, de, erre, i, de.> Skriv navnet. | Madrid || <Eme> er m, <de> er d, <erre> er r.
45T Noen staver en by: <ese, e, uve, i, ele, ele, a.> Skriv navnet. | Sevilla || <Uve> er v, <ele, ele> er dobbel l.
4N Hva betyr <ele doble> eller <doble ele>? | To l-er etter hverandre: ll | En stor L | L og så e | En l med aksent || <Doble> betyr dobbel.
45N Hva gjør aksenttegnet i <papá> (pappa) mot <papa> (potet i Latin-Amerika)? | Det viser at trykket er på siste stavelse, og det skiller ordene | Det gjør a-en lang, akkurat som to a-er på norsk | Det er bare pynt, og kan sløyfes i alle ord || <Papá> har trykket sist. Uten aksent faller trykket på nest siste stavelse.
45N Hvorfor skrives <tú> (du) med aksent, når ordet bare har én stavelse? | For å skille det fra <tu>, som betyr «din» | For å vise at u-en skal være lang | Fordi alle ord på u har aksent || <Tú> er «du», og <tu> er «din». På samme måte er <sí> «ja», og <si> betyr «hvis».
45N Hva er riktig om <ch> og <ll>? | De er to bokstaver som sammen gir én lyd | De er egne bokstaver og står sist i alfabetet | De finnes bare i ord fra Latin-Amerika || De var egne bokstaver i eldre ordbøker, men ble tatt ut av alfabetet i 2010.
5N Du skal stave «Bjørn» for en resepsjonist i Spania. Hva er lurest å si om ø? | <Se escribe con o>, det skrives med o | <Eñe con acento>, n med aksent | <No hay problema>, det er ikke noe problem || Tastaturet mangler ø. <Se escribe con o> («det skrives med o») løser det.
5A Skriv ordet for «ja» på spansk. Husk aksenten, ellers betyr det «hvis». | sí || <Sí> med aksent er ja. <Si> uten aksent er hvis.
5A Skriv ordet for «du» på spansk. Husk aksenten, ellers betyr det «din». | tú || <Tú> med aksent er du. <Tu> uten aksent er din.
5A Skriv navnet på landet som staves <pe, a, ene, a, eme, a con acento.> | Panamá || Trykket er sist, og ordet slutter på vokal. Derfor må det ha aksent: <Panamá>.`);
ferd({ id: "es8-alfabet", kap: "Første møte", navn: "Alfabetet og aksentene", ikon: "ABC", om: "Stave navnet ditt, og vite når é er noe annet enn e.",
  forklar: () => [
    { t: "Det spanske alfabetet har **27 bokstaver**: de samme som det engelske, og **ñ** rett etter n. Æ, ø og å finnes ikke.", f: tab([["", "Navn", "", "Navn", "", "Navn"], ...Array.from({ length: 9 }, (_, i) => [0, 9, 18].flatMap(k => [`**${ABC[i + k][0]}**`, `<${ABC[i + k][1]}>`]))]) },
    { t: "Noen navn er ulike rundt om i verden. V heter <uve> i Spania, men ofte <ve corta> i Latin-Amerika. W og y har også flere navn. Alle er riktige.", f: tab([["", "Navn i boka", "Hører du også"], ["v", "<uve>", "<ve, ve corta>"], ["w", "<uve doble>", "<doble ve, doble u>"], ["y", "<ye>", "<i griega>"]]) },
    { t: "Skal du oppgi navnet ditt, trenger du to setninger.", f: samt("Recepcionista: ¿Cómo se escribe? = Hvordan skrives det?\nJonas: Jota, o, ene, a, ese. = J, o, n, a, s.") },
    { t: "Bare vokalene kan få **aksent**: á, é, í, ó, ú. Aksenten forteller hvor trykket er. Når du staver, sier du <con acento> (med aksent).", f: linjer([[["Lucía", "bla", "ele, u, ce, i con acento, a"]]]) },
    { t: "I noen små ord skiller aksenten to betydninger.", f: tab([["Med", "Uten"], ["<tú> = du", "<tu> = din"], ["<sí> = ja", "<si> = hvis"], ["<él> = han", "<el> = bestemt form, <el gato> (katten)"]]) }
  ], oppgave: grader([[AB.navn, AB.hor, AB.par(4), av(ABCSP)], [AB.navn, AB.hor, AB.par(5), AB.velgNavn, av(ABCSP)], [AB.velgNavn, AB.rekke, AB.par(6), av(ABCSP), AB.skrivNavn], [AB.skrivNavn, AB.rekke, av(ABCSP), AB.velgNavn], [AB.skrivNavn, AB.skrivNavn, av(ABCSP)]]) });

/* ---------- Navn, land og alder ---------- */
const NAVN = setninger(`Me [llamo|llama|llamas] Jonas. | Jeg heter Jonas. | lla | (llamarse) | = Soy Jonas. / Mi nombre es Jonas.
¿Cómo te [llamas|llamo|llama]? | Hva heter du? | lla | (llamarse) | = ¿Cuál es tu nombre? / ¿Cómo se llama? / ¿Cómo se llama usted?
[Soy|Eres|Es] de Noruega. | Jeg er fra Norge. | ser | (ser)
¿De dónde [eres|soy|somos]? | Hvor er du fra? | ser | (ser) | = ¿De dónde es? / ¿De dónde es usted? / ¿De qué país eres?
[Vivo|Vive|Vives] en Oslo. | Jeg bor i Oslo. | viv | (vivir)
¿Dónde [vives|vivo|vivimos]? | Hvor bor du? | viv | (vivir) | = ¿Dónde vive? / ¿Dónde vive usted? / ¿En dónde vives?
[Tengo|Tiene|Tienes] trece años. | Jeg er 13 år. | ten | (tener) | = Tengo 13 años.
¿Cuántos años [tienes|tengo|tenemos]? | Hvor gammel er du? | ten | (tener) | = ¿Cuántos años tiene? / ¿Cuántos años tiene usted? / ¿Qué edad tienes?
Mi amiga se [llama|llamo|llamas] Camila. | Venninnen min heter Camila. | lla | (llamarse) | = El nombre de mi amiga es Camila.
Mateo [es|soy|eres] de México. | Mateo er fra Mexico. | ser | (ser)
Camila [vive|vivo|vives] en Bogotá. | Camila bor i Bogotá. | viv | (vivir)
Thiago [tiene|tengo|tienes] trece años. | Thiago er 13 år. | ten | (tener) | = Thiago tiene 13 años.
Lucía es [de|en|y] Sevilla. | Lucía er fra Sevilla. | prep
Vivo [en|de|a] Noruega. | Jeg bor i Norge. | prep
Soy de Noruega, pero [vivo|soy|tengo] en España. | Jeg er fra Norge, men jeg bor i Spania. | viv | (vivir)
¿Cómo se [llama|llamas|llamo] tu amigo? | Hva heter vennen din? | lla | (llamarse) | = ¿Cuál es el nombre de tu amigo? / ¿Tu amigo cómo se llama?
Mi profesora [es|tiene|vive] de Colombia. | Læreren min er fra Colombia. | ser | (ser)
Amina tiene trece [años|anos|año] y vive en Oslo. | Amina er 13 år og bor i Oslo. | ano || = Amina tiene 13 años y vive en Oslo.`, {
  lla: "<Me llamo> er ordrett «jeg kaller meg». <Me llamo, te llamas, se llama>: jeg heter, du heter, han eller hun heter.", ser: "<Soy de, eres de, es de>: jeg er fra, du er fra, han eller hun er fra.",
  viv: "<Vivo, vives, vive>: jeg bor, du bor, han eller hun bor.", ten: "På spansk *har* man år: <tengo, tienes, tiene>. «Jeg er 13 år» blir ordrett «jeg har 13 år».", prep: "<De> er «fra», og <en> er «i».", ano: "<Años> med ñ og s betyr «år» i flertall. <Ano> uten ñ er et helt annet ord, nemlig rumpehull. Derfor er tegnet over n viktig." });
NAVN.forEach(x => { if (!x.regel) throw new Error("Regel: " + x.s); });
const NAVNSP = sp(`12P Hvilket svar hører til spørsmålet? | ¿Cómo te llamas? = <Me llamo Ana.> / ¿De dónde eres? = <Soy de Chile.> / ¿Dónde vives? = <Vivo en Santiago.> / ¿Cuántos años tienes? = <Tengo catorce años.> || <Cómo> er hvordan, <dónde> er hvor, og <cuántos> er hvor mange.
12N Hva betyr <Me llamo Lucía>? | Jeg heter Lucía | Ring meg, Lucía | Hun heter Lucía | Hei, Lucía || Ordrett: «jeg kaller meg Lucía».
12N Hva betyr <¿De dónde eres?> | Hvor er du fra? | Hvor bor du? | Hvem er du? | Hvor gammel er du? || <De dónde> er «fra hvor», og <eres> er «du er».
123N Du vil vite hvor gammel noen er. Hva spør du? | <¿Cuántos años tienes?> | <¿Cómo te llamas?> | <¿Dónde vives?> | <¿De dónde eres?> || Ordrett: «hvor mange år har du?»
23C Hva forteller setningen om? | Navn: Me llamo Diego. ; Soy Marta. / Sted: Vivo en Lima. ; Soy de Perú. / Alder: Tengo trece años. ; Tiene quince años. || <Tengo> og <tiene> sammen med <años> er alltid alder.
23R Sett samtalen i rekkefølge. | ¡Hola! ¿Cómo te llamas? / Me llamo Mateo. ¿Y tú? / Yo soy Amina. ¿De dónde eres? / Soy de México. || Hvert svar passer til spørsmålet rett før.
34G Fyll ut det Camila skriver om seg selv. | ¡Hola! Me [llamo|llama|soy] Camila. [Soy|Tengo|Vivo] de Colombia y [vivo|soy|tengo] en Bogotá. [Tengo|Soy|Vivo] trece años. || <Me llamo, soy de, vivo en, tengo … años>: de fire setningene du trenger for å presentere deg.
34E Hvordan sier du «Jeg er 14 år»? | Tengo catorce años. | Soy catorce años. | Estoy catorce años. | Me llamo catorce años. || På spansk *har* man år. Du kan ikke bruke <soy>.
34G Skriv om til «han»: Jeg heter Hugo, er fra Spania og bor i Sevilla. | Se [llama], [es] de España y [vive] en Sevilla. || Med han og hun: <se llama, es, vive>. || Bruk formene for han og hun.
45G Fyll ut samtalen. | – ¿Cómo te [llamas]?¶– Me [llamo] Thiago.¶– ¿De [dónde] eres?¶– [Soy] de Argentina. | llamás;;; || <¿Cómo te llamas?> <Me llamo Thiago.> <¿De dónde eres?> <Soy de Argentina.>
45N Thiago fra Argentina spør: <¿Cómo te llamás? ¿De dónde sos?> Hva er annerledes? | Han bruker <vos> i stedet for <tú>. Det er vanlig i Argentina, og helt riktig | Han snakker høflig til en voksen person, og da endrer verbene seg | Han har glemt et par bokstaver, slik folk ofte gjør i meldinger || I Argentina, Uruguay og flere land sier man <vos> til venner: <vos sos, vos tenés, vos vivís>.
45N Du snakker med en eldre dame du ikke kjenner. Hva er mest høflig? | <¿Cómo se llama usted?> | <¿Cómo te llamas tú?> | <¿Cómo me llamo yo?> || <Usted> er høflig «du», og bruker samme verbform som han og hun. Med ungdommer sier du <tú>.
5T Svar på spansk med en hel setning. Du heter Jonas: <¿Cómo te llamas?> | Me llamo Jonas. / Soy Jonas. / Yo me llamo Jonas. / Mi nombre es Jonas. / Yo soy Jonas. || <Me llamo Jonas.> eller <Soy Jonas.>
5T Svar på spansk med en hel setning. Du er fra Norge: <¿De dónde eres?> | Soy de Noruega. / Yo soy de Noruega. / Soy noruego. / Soy noruega. / Vengo de Noruega. || <Soy de Noruega.>
5T Svar på spansk med en hel setning. Du er 13 år: <¿Cuántos años tienes?> | Tengo trece años. / Yo tengo trece años. / Tengo 13 años. / Yo tengo 13 años. || <Tengo trece años.>
5T Still spørsmålet på spansk. Svaret er <Vivo en Bogotá.> | ¿Dónde vives? / ¿Dónde vives tú? / ¿Tú dónde vives? / ¿En dónde vives? / ¿En qué ciudad vives? / ¿Dónde vive usted? / ¿Dónde vive? / ¿Dónde vivís? || <Dónde> er «hvor», og <vives> er «du bor».`);
const NAVNDI = samtaler(`@12 Jonas skriver til Mateo for første gang.
Jonas: Hola, me llamo Jonas. ¿Y tú? = Hei, jeg heter Jonas. Og du?
Mateo: …
= Me llamo Mateo. | Vivo en México. | Tengo trece años. || (Jeg heter Mateo.) Jonas sa navnet sitt, og <¿Y tú?> spør om det samme.
@12 Amina og Camila snakker sammen på nettet.
Amina: ¿De dónde eres? = Hvor er du fra?
Camila: …
= Soy de Colombia. | Soy Camila. | Tengo trece años. || (Jeg er fra Colombia.) <De dónde> spør om hvor man er fra.
@123 Lucía møter en ny jente i klassen.
Lucía: ¿Cuántos años tienes? = Hvor gammel er du?
Elena: …
= Tengo trece años. | Soy trece años. | Me llamo Elena. || (Jeg er 13 år.) Alder går alltid med <tener> (ha).
@234! Mateo og Jonas blir kjent.
Mateo: Hola, soy Mateo, de México. = Hei, jeg er Mateo, fra Mexico.
Jonas: ¡Hola! Yo soy Jonas. = Hei! Jeg er Jonas.
Mateo: …
Jonas: Vivo en Oslo, en Noruega. = Jeg bor i Oslo, i Norge.
= ¿Dónde vives, Jonas? | ¿Cómo te llamas? | ¿Cuántos años tienes? || (Hvor bor du, Jonas?) Svaret handler om stedet han bor.
@345! Lucía spør om en gutt på et bilde.
Lucía: ¿Quién es? = Hvem er det?
Mateo: Es mi amigo. = Det er vennen min.
Lucía: ¿Cómo se llama? = Hva heter han?
Mateo: …
Lucía: ¿Es de México también? = Er han fra Mexico også?
Mateo: No, es de Perú. = Nei, han er fra Peru.
= Se llama Diego. | Me llamo Diego. | Te llamas Diego. || (Han heter Diego.) Når man snakker om noen andre, er formen <se llama>.
@345 Amina snakker med en voksen dame i Sevilla.
Señora: ¿De dónde eres? = Hvor er du fra?
Amina: Soy de Noruega. …
Señora: Yo soy de aquí, de Sevilla. = Jeg er herfra, fra Sevilla.
= ¿Y usted? | ¿Y yo? | ¿Y ella? || (Og De?) <Usted> er høflig «du».`);
NAVNDI.forEach(x => x.l.forEach(q => { if (/ …$/.test(q[1])) q[2] = "Jeg er fra Norge. …"; }));
ferd({ id: "es8-navn", kap: "Første møte", navn: "Hvem er du?", ikon: "¿?", om: "Si hva du heter, hvor du er fra, hvor du bor og hvor gammel du er.",
  forklar: () => [
    { t: "Fire setninger er nok til å presentere seg. Lær dem utenat først. Hvorfor verbene ser slik ut, kommer senere.", f: bokser([["<Me llamo Jonas.>", "Jeg heter Jonas.", "bla"], ["<Soy de Noruega.>", "Jeg er fra Norge.", "gronn"], ["<Vivo en Oslo.>", "Jeg bor i Oslo.", "oransje"], ["<Tengo trece años.>", "Jeg er 13 år.", "lilla"]]) },
    { t: "Spørsmålene ser slik ut. Verbet får **-s** når du snakker til en venn.", f: samt("Amina: ¿Cómo te llamas? = Hva heter du?\nCamila: Me llamo Camila. = Jeg heter Camila.\nAmina: ¿De dónde eres? = Hvor er du fra?\nCamila: Soy de Colombia. = Jeg er fra Colombia.") },
    { t: "Alder er annerledes enn på norsk og engelsk. På spansk **har** man år.", f: feilrett([["Soy trece años.", "Tengo trece años."]]) },
    { t: "Slik blir det når du snakker om deg selv, til noen og om noen.", f: tab([["", "jeg", "du", "han, hun"], ["hete", "<me llamo>", "<te llamas>", "<se llama>"], ["være fra", "<soy de>", "<eres de>", "<es de>"], ["bo i", "<vivo en>", "<vives en>", "<vive en>"], ["være … år", "<tengo>", "<tienes>", "<tiene>"]]) },
    { t: "Til venner sier du <tú>. Til voksne du ikke kjenner, sier du <usted>, som er høfligere. I Argentina sier de <vos> til venner. Du trenger ikke bruke det selv, bare kjenne det igjen.", f: samt("Thiago: ¿De dónde sos vos? = Hvor er du fra?\nJonas: Soy de Noruega. ¿Y tú? = Jeg er fra Norge. Og du?") }
  ], oppgave: grader([[S.betyr(NAVN), S.fyll(NAVN), av(NAVNSP), DI.svar(NAVNDI)], [S.fyll(NAVN), S.hor(NAVN), S.velg(NAVN), av(NAVNSP), DI.svar(NAVNDI)], [S.skriv(NAVN), S.bygg(NAVN), S.fyll(NAVN), av(NAVNSP), DI.svar(NAVNDI), DI.rekke(NAVNDI)], [S.skriv(NAVN), S.bygg(NAVN), S.finn(NAVN), av(NAVNSP), DI.svar(NAVNDI)], [S.oversett(NAVN), S.diktat(NAVN), S.rett(NAVN), av(NAVNSP)]]), rask: S.rask(NAVN) });

/* ---------- Si det høyt ---------- */
const SNAKK = snakk(`1 Hør, og si det høyt. | ¡Hola! | Hei! | H-en er stum: «ola» ; Trykket er på «o»
1 Hør, og si det høyt. | Buenos días. | God morgen. | «Bue» er én stavelse, og u-en er som o i «sol» ; Trykket er på «í» i «días»
1 Hør, og si det høyt. | Gracias. | Takk. | Trykket er på «gra» ; C-en er som s eller som th i «think»
1 Hør, og si det høyt. | ¿Qué tal? | Hvordan går det? | «Qué» høres ut som «ke», uten u ; «Tal» får trykk
1 Hør, og si det høyt. | Adiós. | Ha det. | Trykket er sist, på «diós»
1 Hør, og si det høyt. | Muy bien, gracias. | Veldig bra, takk. | «Muy» er én stavelse, med u som o i «sol» ; Setningen flyter uten lange pauser
1 Hør, og si det høyt. | Hasta mañana. | Vi ses i morgen. | H-en er stum ; Ñ høres ut som nj
12 Hør, og si det høyt. | Buenas noches. | God natt. | Ch er som i engelsk «cheese» ; Trykket er på «no»
12 Hør, og si det høyt. | Por favor. | Vær så snill. | V-en høres ut som en myk b ; Trykket er sist, på «vor»
12 Hør, og si det høyt. | De nada. | Bare hyggelig. | D-en i «nada» er myk, nesten som i engelsk «the»
12 Si setningen med ditt eget navn på slutten. | Me llamo Amina. | Jeg heter Amina. | Ll høres ut som j ; Du brukte ditt eget navn
12 Si setningen høyt. | Soy de Noruega. | Jeg er fra Norge. | U-en i «Noruega» er som o i «sol» ; Trykket er på «rue»
2 Si setningen høyt. | Vivo en Oslo. | Jeg bor i Oslo. | Begge v-ene høres ut som b ; «vivo en» flyter sammen
2 Si setningen høyt. | Tengo trece años. | Jeg er 13 år. | Ñ høres ut som nj ; C-en er som s eller th
2 Si spørsmålet høyt. | ¿Cómo te llamas? | Hva heter du? | Trykket er på «có» og «lla» ; Ll høres ut som j
2 Si spørsmålet høyt. | ¿De dónde eres? | Hvor er du fra? | Trykket er på «dón» ; R-en er ett lite slag
2 Si spørsmålet høyt. | ¿Dónde vives? | Hvor bor du? | V-ene høres ut som myke b-er
2 Si spørsmålet høyt. | ¿Cuántos años tienes? | Hvor gammel er du? | «Cuántos años» flyter sammen ; Ñ er nj
23 Øv på rullende r. Overdriv gjerne. | El perro corre rápido. | Hunden løper fort. | R-en ruller i «perro», «corre» og «rápido» ; Trykket i «rápido» er på «rá»
23 Øv på den raspete j-en. | El jamón es de Jerez. | Skinken er fra Jerez. | J-en kommer bak i halsen, som ch i tysk «ach» ; Trykket er på «món» og «rez»
23 Øv på forskjellen på kort og rullende r. | Pero el perro es caro. | Men hunden er dyr (i pris). | Kort r i «pero» og «caro» ; Rullende r i «perro»
23 Øv på ñ og ll. | La niña se llama Begoña. | Jenta heter Begoña. | Ñ er nj ; Ll er j
23 Hør, og si det høyt. | Encantado. Soy Jonas. | Hyggelig å møte deg. Jeg er Jonas. | Trykket er på «ta» i «encantado» ; Er du jente, sier du «encantada»
3 ! Si hei og hva du heter. | ¡Hola! Me llamo Jonas. | Hei! Jeg heter Jonas. | Du sa «hola» uten h ; Du brukte «me llamo» eller «soy»
3 ! Si hvor du er fra, og hvor du bor. | Soy de Noruega y vivo en Bergen. | Jeg er fra Norge og bor i Bergen. | Du brukte «soy de» ; Du brukte «vivo en»
3 ! Si hvor gammel du er. | Tengo trece años. | Jeg er 13 år. | Du brukte «tengo», ikke «soy» ; Du sa ñ i «años»
3 ! Noen sier <¿Qué tal?> Svar, og spør tilbake. | Muy bien, gracias. ¿Y tú? | Veldig bra, takk. Og du? | Du svarte hvordan det går ; Du spurte tilbake
3 ! Spør noen hva de heter. | ¿Cómo te llamas? | Hva heter du? | Du sa «llamas» med s til slutt ; Det hørtes ut som et spørsmål
34 ! Ta høflig farvel med en lærer. Klokka er to. | Adiós, profesora. Hasta mañana. | Ha det, lærer. Vi ses i morgen. | Du brukte en avskjedshilsen ; Uttalen av ñ er nj
34 Si begge setningene uten å stoppe for lenge. | Me llamo Camila y soy de Colombia. | Jeg heter Camila og er fra Colombia. | Ll er j ; «y» høres ut som i
34 Les replikken som om du var på telefonen. | Hola, soy Thiago. ¿Está Camila? | Hei, det er Thiago. Er Camila der? | Stemmen går opp i spørsmålet ; H-en er stum
4 ! Presenter deg: navn, alder og hvor du bor. | Hola, me llamo Amina. Tengo trece años y vivo en Oslo. | Hei, jeg heter Amina. Jeg er 13 år og bor i Oslo. | Du sa navn, alder og sted ; Du brukte «tengo» om alderen ; Du sa det uten å lese
4 ! Still tre spørsmål til en du nettopp har møtt. | ¿Cómo te llamas? ¿De dónde eres? ¿Cuántos años tienes? | Hva heter du? Hvor er du fra? Hvor gammel er du? | Verbene slutter på s ; Du sa spørreordene tydelig
4 ! Presenter en venn eller venninne. | Mi amigo se llama Mateo. Es de México. | Vennen min heter Mateo. Han er fra Mexico. | Du brukte «se llama» ; Du brukte «es de»
4 ! Du kommer for sent. Si unnskyld, og si god morgen. | Perdón. Buenos días. | Unnskyld. God morgen. | Trykket er sist i «perdón» ; Trykket er på «í» i «días»
4 Si tungekrøllen sakte først, så fortere. | Tres tristes tigres. | Tre triste tigre. | R-ene er korte ; G-en er hard, som i «gate»
4 Si tungekrøllen sakte først, så fortere. | El cielo está enladrillado. | Himmelen er mursteinslagt (en kjent tungekrøll). | Ll er j ; Trykket er på «lla»
45 ! Si tre ting du har i sekken. Ord du kan bruke: <un libro> (bok), <un lápiz> (blyant), <una manzana> (eple), <un móvil> (mobil), <una botella de agua> (vannflaske). | Tengo un libro, un lápiz y una manzana. | Jeg har ei bok, en blyant og et eple. | Du brukte «tengo» ; Du brukte «un» eller «una» foran hvert ord ; «Lápiz» har trykk på «lá»
45 ! Si tre ting om en i familien din. Du kan begynne med <mi madre> (moren min), <mi padre> (faren min), <mi abuela> (bestemoren min) eller <mi hermano> (broren min). | Mi abuela se llama Carmen, tiene setenta años y es de México. | Bestemoren min heter Carmen, er sytti år og er fra Mexico. | Du brukte «se llama», «tiene» eller «es» ; Du sa «mi» foran personen
45 Les hele replikken med innlevelse. | ¡Hola, buenas tardes! Un zumo de naranja, por favor. | Hei, god ettermiddag! En appelsinjuice, takk. | J-en i «naranja» er raspete ; Z-en er som s eller th
5 ! Presenter deg med minst fire opplysninger, uten manus. | ¡Hola! Me llamo Jonas, tengo trece años, soy de Noruega y vivo en Oslo. ¿Y tú? | Hei! Jeg heter Jonas, er 13 år, er fra Norge og bor i Oslo. Og du? | Du sa minst fire ting ; Du sa «tengo» om alderen ; Du avsluttet med et spørsmål ; Det gikk uten lange stopp
5 ! Du ringer til en venn i Mexico. Hils, si hvem du er, og spør hvordan det går. | ¡Hola, Mateo! Soy Amina, de Noruega. ¿Qué tal? | Hei, Mateo! Det er Amina, fra Norge. Hvordan går det? | Du hilste ; Du sa hvem du er ; Du spurte hvordan det går
5 ! Presenter to personer for hverandre. <Él es> betyr «han er», og <ella es> betyr «hun er». | Lucía, él es Jonas. Jonas, ella es Lucía. | Lucía, dette er Jonas. Jonas, dette er Lucía. | «Él es» om en gutt, «ella es» om en jente ; Trykket i Lucía er på «í»
5 ! Du møter læreren til en venn. Vær høflig, og bruk <usted>. | Buenos días, señora. ¿Cómo está usted? | God morgen, frue. Hvordan har De det? | Du brukte en hilsen som passer til tiden på dagen ; Du sa «usted»
5 ! Stav fornavnet ditt på spansk. | Jota, o, ene, a, ese. Jonas. | J, o, n, a, s. Jonas. | Du brukte de spanske navnene på bokstavene ; Du sa navnet til slutt
5 ! Fortell om en venn: navn, alder, land og by. | Mi amiga se llama Camila. Tiene trece años. Es de Colombia y vive en Bogotá. | Venninnen min heter Camila. Hun er 13 år. Hun er fra Colombia og bor i Bogotá. | Du brukte «se llama», «tiene», «es» og «vive» ; Du sa det uten å lese
5 ! Ta farvel med gjestene etter et besøk. Det er sent. | Adiós y muchas gracias. ¡Buenas noches! | Ha det, og tusen takk. God natt! | Du takket ; Du sa «buenas noches»
5 Si den kjente tungekrøllen. | Pablito clavó un clavito. | Lille Pablo slo inn en liten spiker. | V-ene høres ut som myke b-er ; Trykket er på «vó» og «vi»
5 Si dette i ett drag, med god flyt. | ¿De dónde eres y dónde vives ahora? | Hvor er du fra, og hvor bor du nå? | «dónde eres» flyter sammen ; H-en i «ahora» er stum`);
ferd({ id: "es8-snakk", kap: "Første møte", navn: "Si det høyt", ikon: "🗣️", om: "Hør, si det selv, ta opp og sammenlikn.", lang: true, uprovd: true, unike: 11, former: 3,
  forklar: () => [
    { t: "Man lærer ikke å snakke av å lese. Her sier du ting høyt. Hør først, så si det samme. Vil du, kan du ta opp deg selv og sammenlikne. Opptaket blir bare her på siden." },
    { t: "Hør etter tre ting: **lydene** (ñ, ll, j, r), **trykket** og **flyten**. Spansk har jevn rytme, og ord som slutter og begynner på vokal, glir sammen.", f: linjer([[["vivo en Oslo", "bla", "vivoen-Oslo"]], [["¿Cuántos años?", "oransje", "cuántosaños"]]]) },
    { t: "Et spørsmål høres på stemmen. I spørsmål man kan svare ja eller nei på, går den tydelig **opp** til slutt. Begynner spørsmålet med et spørreord, som <¿Dónde vives?>, går den ofte ned.", f: samt("Jonas: ¿Vives en Sevilla? = Bor du i Sevilla?\nLucía: Sí, vivo en Sevilla. = Ja, jeg bor i Sevilla.") },
    { t: "Den korte r-en er ett raskt slag med tungespissen bak fortennene, som i «bare» på østnorsk. Den rullende er flere slag på rad: slipp tungespissen løs, og blås. Bruker du skarre-r på norsk, må du kanskje øve litt ekstra. Folk forstår deg uansett." }
  ], oppgave: (n, r) => SNAKK(r, n) });

/* ============================================================ TALL OG TID ============================================================ */
const blandet = { 2: 12, 12: 2, 20: 12, 3: 13, 13: 30, 30: 13, 4: 14, 14: 40, 40: 14, 5: 15, 15: 50, 50: 15, 6: 7, 7: 6, 16: 6, 17: 7, 60: 70, 70: 60, 80: 18, 18: 80, 90: 19, 19: 90, 8: 18, 9: 19, 1: 11, 11: 1, 10: 2, 0: 10 };
const naerTall = (x, r, min, maks) => { const k = [blandet[x], x > 30 && x % 10 ? x % 10 * 10 + Math.floor(x / 10) : null, blandet[x - x % 10] !== undefined && x > 30 ? blandet[x - x % 10] + x % 10 : null, x + 1, x - 1, x + 10, x - 10, x + 2, x - 2].filter(y => y !== null && y !== undefined && y >= min && y <= maks && y !== x); const s = [...new Set(k)]; return r.trekk(s.slice(0, 5), 3); };
const omf = (r, n) => { const [a, b] = [[0, 15], [0, 20], [0, 30], [16, 100], [0, 100]][n - 1]; return [r.hel(a, b), a, b]; };
const tallforklar = x => x < 16 ? `${x} heter <${TO(x)}>. Tallene fra 0 til 15 må læres utenat.` : x < 20 ? `${x} heter <${TO(x)}>: <diez y …> skrevet i ett ord.` : x === 20 ? "20 heter <veinte>." : x < 30 ? `${x} heter <${TO(x)}>. Fra 21 til 29 skrives tallet i ett ord, og det begynner på <veinti->.` : x === 100 ? "100 heter <cien>." : x % 10 ? `${x} heter <${TO(x)}>. Fra 31 skrives tallet i tre ord med <y> (og) i midten.` : `${x} heter <${TO(x)}>.`;
const TL = {
  tilOrd: (r, n) => { const [x, a, b] = omf(r, n); return { type: "valg", ...ES, sp: `Hvordan sier du **${x}** på spansk?`, svar: TO(x), feil: naerTall(x, r, a, b).map(TO), losning: tallforklar(x) }; },
  tilTall: (r, n) => { const [x, a, b] = omf(r, n); return n < 3 ? { type: "valg", sp: `Hvilket tall er <${TO(x)}>?`, svar: String(x), feil: naerTall(x, r, a, b).map(String), losning: tallforklar(x) } : { type: "tall", sp: `Skriv tallet med sifre: <${TO(x)}>`, svar: x, losning: tallforklar(x) }; },
  hor: (r, n) => { const [x, a, b] = omf(r, n); return n < 3 ? { type: "valg", sp: "Hør tallet. Hvilket er det?", lyd: `<${TO(x)}>`, lydtekst: `<${TO(x)}>`, svar: String(x), feil: naerTall(x, r, a, b).map(String), losning: tallforklar(x) } : { type: "tall", sp: "Hør tallet, og skriv det med sifre.", lyd: `<${TO(x)}>`, lydtekst: `<${TO(x)}>`, svar: x, losning: tallforklar(x) }; },
  par: k => (r, n) => { const v = new Set(); while (v.size < k) v.add(omf(r, n)[0]); const l = [...v]; return { type: "par", sp: "Koble tallet til ordet.", par: l.map(x => [String(x), `<${TO(x)}>`]), losning: l.map(x => `${x} = <${TO(x)}>`).join(", ") + "." }; },
  rekke: (r, n) => { const v = new Set(); while (v.size < (n < 4 ? 4 : 5)) v.add(omf(r, n)[0]); const l = [...v].sort((a, b) => a - b); return { type: "rekke", ...ES, sp: "Sett tallene i rekkefølge, minst først.", svar: l.map(TO), losning: l.map(x => `<${TO(x)}> er ${x}`).join(", ") + "." }; },
  skriv: (r, n) => { const [x] = omf(r, n); return { type: "tekst", ...ES, sp: `Skriv **${x}** med bokstaver på spansk.`, svar: TO(x), hint: x > 30 && x % 10 ? "Tre ord, med <y> i midten." : x > 20 && x < 30 ? "Ett ord som begynner på <veinti->." : `Tallet begynner på «${TO(x)[0]}».`, losning: tallforklar(x) }; },
  regn: (r, n) => { const m = n < 4 ? 15 : 50, a = r.hel(1, m), b = r.hel(1, m), pluss = r.sjanse(.5) || a === b, [x, y] = pluss ? [a, b] : [Math.max(a, b), Math.min(a, b)], s = pluss ? x + y : x - y; return { type: "tekst", ...ES, sp: `Regn ut, og skriv svaret med bokstaver: <${TO(x)} ${pluss ? "más" : "menos"} ${TO(y)}>`, svar: [TO(s), String(s)].slice(0, 1), hint: "<Más> er pluss, og <menos> er minus.", losning: `${x} ${pluss ? "+" : "−"} ${y} = ${s}, altså <${TO(s)}>.` }; },
  neste: (r, n) => { const st = n < 4 ? r.av([1, 2]) : r.av([2, 5, 10]), a = r.hel(n < 4 ? 1 : 10, n < 4 ? 14 : 45), l = [0, 1, 2, 3].map(i => a + i * st); return { type: "valg", ...ES, sp: `Hvilket tall kommer nå? <${l.slice(0, 3).map(TO).join(", ")} …>`, svar: TO(l[3]), feil: naerTall(l[3], r, 0, 100).map(TO), losning: `Tallene øker med ${st}: ${l.join(", ")}. ${l[3]} heter <${TO(l[3])}>.` }; },
  telefon: (r, n) => { const f = r.av([[6], [7]])[0], par = Array.from({ length: 4 }, () => r.hel(11, 99)), s = `${f}${r.hel(10, 99)}`, vis1 = `${s} ${par.slice(0, 3).join(" ")}`, tale1 = [TO(+s[0]), TO(+s.slice(1)), ...par.slice(0, 3).map(TO)].join(", "), feil = [0, 1, 2].map(i => { const p = par.slice(0, 3), bytt = naerTall(p[i], r, 11, 99)[0]; p[i] = bytt === undefined ? p[i] + 1 : bytt; return `${s} ${p.join(" ")}`; }); return { type: "valg", sp: "Noen leser opp et mobilnummer i Spania: først ett siffer, så to og to. Hvilket nummer er det?", lyd: `<${tale1}>`, lydtekst: `<${tale1}>`, svar: vis1, feil: [...new Set(feil)].filter(x => x !== vis1), losning: `<${tale1}> blir ${vis1}.` }; }
};
const TALLSP = sp(`23G Velg riktig form av «en, ett». | Tengo [un|una|uno] hermano y [una|un|uno] hermana. || <Uno> er tellingen. Foran et ord blir det <un> (hankjønn) eller <una> (hunkjønn): <un hermano> (en bror), <una hermana> (en søster). || <Hermano> er hankjønn, og <hermana> er hunkjønn.
23N Hva betyr <más> i et regnestykke? | Pluss | Minus | Er lik | Gange || <Dos más tres son cinco> er 2 + 3 = 5.
23N Hva betyr <menos> i et regnestykke? | Minus | Pluss | Er lik | Delt på || <Diez menos uno son nueve> er 10 − 1 = 9.
34N Hvilket tall er skrevet riktig? | <treinta y dos> | <treintidós> | <treinta dos> | <trenta y dos> || Fra 31 og oppover skrives tallene i tre ord med <y>.
34N Hvilket tall er skrevet riktig? | <veintiséis> | <veinte y seis> | <veintiseis> | <vientiséis> || 21 til 29 skrives i ett ord, og <veintidós, veintitrés> og <veintiséis> har aksent.
34G Velg riktig form. | En mi clase hay [veintiún|veintiuno|veintiuna] chicos. || Foran et ord i hankjønn blir <veintiuno> til <veintiún>: <veintiún chicos> (21 gutter). || <Chicos> er hankjønn.
45G Velg riktig form. | En la escuela hay [treinta y una|treinta y uno|treinta y un] profesoras. || <Uno> retter seg etter kjønnet: <treinta y una profesoras> (31 kvinnelige lærere). || <Profesoras> er hunkjønn.
45N Hva er forskjellen på <sesenta> og <setenta>? | <Sesenta> er 60 og <setenta> er 70 | <Sesenta> er 70 og <setenta> er 60 | <Sesenta> er 16 og <setenta> er 17 || Husk <seis> med s (60) og <siete> med t (70).
45T Skriv svaret med bokstaver: <¿Cuántos días hay en una semana?> (Hvor mange dager er det i ei uke?) | siete / hay siete / siete días / hay siete días / en una semana hay siete días || Ei uke har <siete días>.
45T Skriv med bokstaver: <¿Cuántas horas hay en un día?> (Hvor mange timer er det i et døgn?) | veinticuatro / hay veinticuatro / veinticuatro horas / hay veinticuatro horas / en un día hay veinticuatro horas || Et døgn har 24 timer: <veinticuatro>.
5T Skriv med bokstaver: <¿Cuántos minutos hay en una hora?> (Hvor mange minutter er det i en time?) | sesenta / hay sesenta / sesenta minutos / hay sesenta minutos / en una hora hay sesenta minutos || En time har <sesenta minutos>.
12P Hva hører sammen? | uno = 1 / dos = 2 / tres = 3 / cuatro = 4 / cinco = 5 || En hånd full: <uno, dos, tres, cuatro, cinco>.
1P Hva hører sammen? | seis = 6 / siete = 7 / ocho = 8 / nueve = 9 / diez = 10 || <Seis> og <siete> forveksles lett. Se på t-en i <siete>.
2P Hva hører sammen? | once = 11 / doce = 12 / trece = 13 / catorce = 14 / quince = 15 || Alle fem slutter på <-ce>.
4C Er tallet over eller under 50? | Under 50: cuarenta y nueve ; quince ; treinta y ocho / Over 50: cincuenta y uno ; sesenta y dos ; noventa || Se på det første ordet: <treinta, cuarenta> er 30 og 40, <sesenta, noventa> er 60 og 90.`);
ferd({ id: "es8-tall", kap: "Tall og tid", navn: "Tallene fra 0 til 100", ikon: "123", om: "Telle, regne og forstå et telefonnummer.",
  forklar: () => [
    { t: "Tallene fra 0 til 15 må læres utenat. Lær fem om gangen, og si dem høyt.", f: tab([["", "", "", "", "", ""], ...Array.from({ length: 6 }, (_, i) => [0, 6, 12].flatMap(k => i + k < 16 ? [`**${i + k}**`, `<${TO(i + k)}>`] : ["", ""]))].slice(1), { topp: false }) },
    { t: "Fra 16 til 29 bygger du tallet av ti eller tjue pluss resten, i **ett ord**. Fire av dem får aksent: 16, 22, 23 og 26.", f: tab([["Tall", "Bygd av", "Ordet"], ["16", "<diez y seis>", "<dieciséis>"], ["18", "<diez y ocho>", "<dieciocho>"], ["21", "<veinte y uno>", "<veintiuno>"], ["22", "<veinte y dos>", "<veintidós>"], ["26", "<veinte y seis>", "<veintiséis>"]]) },
    { t: "Fra 31 er det lettere: tier + <y> + ener, i **tre ord**.", f: linje([["treinta", "bla", "30"], ["y", "graa", "og"], ["cinco", "oransje", "5"]]) + tab([["30", "40", "50", "60"], ["<treinta>", "<cuarenta>", "<cincuenta>", "<sesenta>"], ["**70**", "**80**", "**90**", "**100**"], ["<setenta>", "<ochenta>", "<noventa>", "<cien>"]]) },
    { t: "**Én** heter <uno> når du teller, men <un> foran et ord i hankjønn og <una> foran hunkjønn.", f: linjer([[["uno, dos, tres", "graa", "telle"]], [["un hermano", "bla", "en bror"], ["una hermana", "rosa", "en søster"]]]) },
    { t: "Du trenger tallene hele tiden: alder, klokka, pris og telefonnummer. Mobilnumre i Spania har ni siffer. De leses på flere måter, ofte ett siffer først og så to og to." }
  ], oppgave: grader([[TL.tilOrd, TL.tilTall, TL.hor, TL.par(4), av(TALLSP)], [TL.tilOrd, TL.tilTall, TL.hor, TL.par(5), TL.neste, av(TALLSP)], [TL.tilTall, TL.hor, TL.skriv, TL.rekke, TL.neste, av(TALLSP)], [TL.skriv, TL.tilTall, TL.hor, TL.regn, TL.rekke, av(TALLSP)], [TL.skriv, TL.regn, TL.telefon, TL.neste, av(TALLSP)]]),
  rask: (r, n) => { const [x, a, b] = omf(r, n), t = r.sjanse(.5); return t ? { q: String(x), svar: `<${TO(x)}>`, feil: naerTall(x, r, a, b).map(y => `<${TO(y)}>`) } : { q: `<${TO(x)}>`, svar: String(x), feil: naerTall(x, r, a, b).map(String) }; } });

/* ---------- Dager, måneder og årstider ---------- */
const DAGER = "lunes martes miércoles jueves viernes sábado domingo".split(" "), DAGNB = "mandag tirsdag onsdag torsdag fredag lørdag søndag".split(" "), MND = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(" "), MNDNB = "januar februar mars april mai juni juli august september oktober november desember".split(" ");
const DATOG = ord(`el lunes | mandag | El [lunes] tengo español. | På mandag har jeg spansk.
el martes | tirsdag | El [martes] tengo inglés. | På tirsdag har jeg engelsk.
el miércoles | onsdag | Hoy es [miércoles]. | I dag er det onsdag.
el jueves | torsdag | Mañana es [jueves]. | I morgen er det torsdag.
el viernes | fredag | ¡Por fin es [viernes]! | Endelig er det fredag!
el sábado | lørdag | El [sábado] hay fiesta. | På lørdag er det fest.
el domingo | søndag | El [domingo] es tranquilo. | Søndagen er rolig.
enero | januar | En [enero] hace frío. | I januar er det kaldt.
febrero | februar | [Febrero] tiene veintiocho días. | Februar har 28 dager.
marzo | mars | Mi cumpleaños es en [marzo]. | Bursdagen min er i mars.
abril | april | [Abril] tiene treinta días. | April har 30 dager.
mayo | mai | El diecisiete de [mayo] es fiesta en Noruega. | 17. mai er festdag i Norge.
junio | juni | En [junio] termina el curso. | I juni slutter skoleåret.
julio | juli | En [julio] no hay clase. | I juli er det ikke skole.
agosto | august | En [agosto] hace calor en Sevilla. | I august er det varmt i Sevilla.
septiembre | september | El curso empieza en [septiembre]. | Skoleåret begynner i september.
octubre | oktober | En [octubre] llueve mucho. | I oktober regner det mye.
noviembre | november | [Noviembre] tiene treinta días. | November har 30 dager.
diciembre | desember | La Navidad es en [diciembre]. | Jula er i desember.
la primavera | vår | En [primavera] hay flores. | Om våren er det blomster.
el verano | sommer | En [verano] hace calor. | Om sommeren er det varmt.
el otoño | høst | En [otoño] llueve mucho. | Om høsten regner det mye.
el invierno | vinter | En [invierno] hay nieve. | Om vinteren er det snø.
hoy | i dag | [Hoy] es lunes. | I dag er det mandag.
mañana | i morgen | [Mañana] es martes. | I morgen er det tirsdag.
la semana | uke | La [semana] tiene siete días. | Uka har sju dager.
el mes | måned | Un [mes] tiene treinta días. | En måned har tretti dager.
el año | år | El [año] tiene doce meses. | Året har tolv måneder.
el fin de semana | helg | ¡Buen [fin] de semana! | God helg!
el cumpleaños | bursdag | Hoy es mi [cumpleaños]. | I dag er det bursdagen min.
la fecha | dato | ¿Qué [fecha] es hoy? | Hvilken dato er det i dag?`);
const datoer = (d, m) => [...new Set([`el ${TO(d)} de ${MND[m]}`, `${TO(d)} de ${MND[m]}`, `el ${d} de ${MND[m]}`, `${d} de ${MND[m]}`, ...(d === 1 ? [`el primero de ${MND[m]}`, `primero de ${MND[m]}`, `el 1 de ${MND[m]}`] : [])])];
const DT = {
  hvilken: (r, n) => { const d = r.hel(1, 28), m = r.hel(0, 11), m2 = (m + r.av([1, 11, 6])) % 12, d2 = d > 14 ? d - 10 : d + 10; return { type: "valg", sp: `Hvilken dato er <el ${TO(d)} de ${MND[m]}>?`, svar: `${d}. ${MNDNB[m]}`, feil: [`${d}. ${MNDNB[m2]}`, `${d2}. ${MNDNB[m]}`, `${d2}. ${MNDNB[m2]}`], losning: `<${TO(d)}> er ${d}, og <${MND[m]}> er ${MNDNB[m]}.` }; },
  hor: (r, n) => { const d = r.hel(1, 31 - (n < 4)), m = r.hel(0, 11), m2 = (m + r.av([1, 11, 6])) % 12, d2 = naerTall(d, r, 1, 31)[0], s = `Mi cumpleaños es el ${TO(d === 31 || d === 30 ? 28 : d)} de ${MND[m]}.`, D = d === 31 || d === 30 ? 28 : d, E2 = d2 === D || d2 === undefined || d2 > 28 ? (D + 7) % 28 + 1 : d2; return { type: "valg", sp: "Når har personen bursdag? Hør, og velg.", lyd: `<${s}>`, lydtekst: `<${s}>`, svar: `${D}. ${MNDNB[m]}`, feil: [`${D}. ${MNDNB[m2]}`, `${E2}. ${MNDNB[m]}`, `${E2}. ${MNDNB[m2]}`], losning: `<${s}> Bursdagen er ${D}. ${MNDNB[m]}.` }; },
  skriv: (r, n) => { const d = r.hel(1, n < 5 ? 20 : 28), m = r.hel(0, 11); return { type: "tekst", ...ES, sp: `Skriv datoen på spansk, med bokstaver: **${d}. ${MNDNB[m]}**`, svar: datoer(d, m), hint: "Mønsteret er <el … de …>.", losning: `<El ${TO(d)} de ${MND[m]}.> Først tallet, så <de>, så måneden med liten bokstav.${d === 1 ? " I Latin-Amerika sier mange <el primero>." : ""}` }; },
  nesteDag: (r, n) => { const i = r.hel(0, 6), fram = n < 3 || r.sjanse(.5), j = (i + (fram ? 1 : 6)) % 7; return { type: "valg", ...ES, sp: fram ? `<Hoy es ${DAGER[i]}.> Hvilken dag er det i morgen?` : `<Hoy es ${DAGER[i]}.> Hvilken dag var det i går?`, svar: DAGER[j], feil: r.trekk(DAGER.filter((_, k) => k !== i && k !== j), 3), losning: `<${stor(DAGER[i])}> er ${DAGNB[i]}. Da er svaret ${DAGNB[j]}: <${DAGER[j]}>.` }; },
  nesteDagS: (r, n) => { const i = r.hel(0, 6), j = (i + 1) % 7; return { type: "tekst", ...ES, sp: `Skriv dagen som mangler: <Hoy es ${DAGER[i]} y mañana es ____.>`, svar: [DAGER[j], `${DAGER[j]}`], hint: "<Mañana> er i morgen.", losning: `Etter ${DAGNB[i]} kommer ${DAGNB[j]}: <${DAGER[j]}>.` }; },
  rekkeD: (r) => { const i = r.hel(0, 2), l = DAGER.slice(i, i + 5); return { type: "rekke", ...ES, sp: `Sett dagene i rekkefølge. Begynn med ${DAGNB[i]}.`, svar: l, losning: `<${l.join(", ")}>. Uka begynner på mandag, som i Norge.` }; },
  rekkeM: (r, n) => { const i = r.hel(0, 7), l = n < 4 ? MND.slice(i, i + 5) : r.trekk(MND, 6).sort((a, b) => MND.indexOf(a) - MND.indexOf(b)); return { type: "rekke", ...ES, sp: "Sett månedene i samme rekkefølge som i kalenderen.", svar: l, losning: `<${l.join(", ")}>.` }; }
};
const DATOSP = sp(`12N Hva er annerledes med dager og måneder på spansk enn på engelsk? | De skrives med liten forbokstav, som på norsk | De har alltid stor forbokstav | De har aldri artikkel || <lunes> og <enero> har liten bokstav, akkurat som mandag og januar.
12P Hvilken årstid er det i Norge? | enero = vinter / abril = vår / julio = sommer / octubre = høst || <Enero> er januar, <abril> april, <julio> juli og <octubre> oktober.
23P Hva betyr årstidene? | la primavera = våren / el verano = sommeren / el otoño = høsten / el invierno = vinteren || Bare <la primavera> er hunkjønn.
23E Hvordan sier du «på mandag»? | el lunes | en lunes | a lunes | de lunes || «På» oversettes ikke. <El lunes> er «på mandag», og <los lunes> er «på mandager, hver mandag».
34N Hva er forskjellen på <el sábado> og <los sábados>? | <El sábado> er på lørdag, og <los sábados> er hver lørdag | <El sábado> er hver lørdag, og <los sábados> er på lørdag | <El sábado> er i går, og <los sábados> er i morgen || Flertall betyr at det skjer hver uke: <Los sábados no hay clase>, det er ikke skole på lørdager.
34E Hvordan sier du «1. januar»? | el uno de enero | el uno enero | enero uno | en uno de enero || Tallet, så <de>, så måneden. Mange i Latin-Amerika sier <el primero de enero>.
34N Thiago bor i Buenos Aires. Hvilken årstid er det der i januar? | Sommer | Vinter | Vår | Høst || Argentina ligger sør for ekvator, så årstidene er motsatt av våre. Den lange skoleferien er i januar og februar.
45T Svar på spansk med en hel setning: <¿Qué día es hoy?> I dag er det torsdag. | Hoy es jueves. / Es jueves. / Es jueves hoy. / Hoy estamos a jueves. / Estamos a jueves. || <Hoy es jueves.>
45T Svar på spansk med en hel setning: <¿Cuándo es tu cumpleaños?> Du har bursdag 10. mai. | Mi cumpleaños es el diez de mayo. / Es el diez de mayo. / El diez de mayo. / Mi cumpleaños es el 10 de mayo. / Es el 10 de mayo. / El 10 de mayo. || <Mi cumpleaños es el diez de mayo.>
45T Still spørsmålet på spansk: Når har du bursdag? | ¿Cuándo es tu cumpleaños? / ¿Cuándo cumples años? / ¿Tu cumpleaños cuándo es? / ¿Qué día es tu cumpleaños? || <Cuándo> er «når»: <¿Cuándo es tu cumpleaños?>
3G Fyll ut det Lucía skriver. | Mi cumpleaños [es|está|tiene] el cuatro [de|en|a] abril, en [primavera|invierno|otoño]. || Bursdagen min er 4. april, om våren.
4G Skriv ordene som mangler: «I dag er det fredag, og i morgen er det lørdag.» | Hoy es [viernes] y mañana es [sábado]. || <Viernes> er fredag, og <sábado> er lørdag.
5G Skriv ordene som mangler: «Festen er 24. juni, om sommeren.» | La fiesta es el veinticuatro [de] [junio], en [verano]. || Mønsteret er <el … de …>.
5F Hvilke måneder har 30 dager? | abril ; junio ; septiembre ; noviembre | enero ; julio ; octubre || April, juni, september og november har 30 dager.
12R Sett dagene i rekkefølge. | lunes / martes / miércoles / jueves / viernes || Mandag til fredag: <de lunes a viernes>.
4N Hva betyr <de lunes a viernes>? | Fra mandag til fredag | Mandag eller fredag | Bare mandager og fredager | Hver uke || <De … a …> er «fra … til …».`);
ferd({ id: "es8-dato", kap: "Tall og tid", navn: "Dager, måneder og bursdag", ikon: "📅", om: "Si hvilken dag det er, og når du har bursdag.",
  forklar: () => [
    { t: "Uka begynner på **mandag**, og dagene skrives med liten bokstav, som på norsk. Alle er hankjønn: <el lunes>.", f: tab([["Spansk", "Norsk"], ...DAGER.map((d, i) => [`<${d}>`, DAGNB[i]])]) },
    { t: "Månedene ligner på de norske. Pass på <enero> (januar) og <julio> (juli, med raspete j).", f: tab([["", "", "", ""], ...[0, 1, 2, 3, 4, 5].map(i => [`<${MND[i]}>`, MNDNB[i], `<${MND[i + 6]}>`, MNDNB[i + 6]])].slice(1), { topp: false }) },
    { t: "Datoen er alltid **tallet + de + måneden**.", f: linje(["el", ["diecisiete", "bla", "17"], ["de", "graa", "ordrett «av»"], ["mayo", "oransje", "mai"]]) },
    { t: "Slik snakker man om bursdag. <Cumpleaños> betyr ordrett «fyller år».", f: samt("Jonas: ¿Cuándo es tu cumpleaños? = Når har du bursdag?\nCamila: Es el veinte de julio. = Den er 20. juli.\nJonas: ¡Feliz cumpleaños! = Gratulerer med dagen!") },
    { t: "«På mandag» er <el lunes>, og «på mandager» er <los lunes>. Årstidene heter <primavera, verano, otoño> og <invierno>. Sør for ekvator, som i Argentina og Chile, er de motsatt av våre." }
  ], oppgave: grader([[glo(DATOG), glo(DATOG), DT.nesteDag, av(DATOSP), DT.rekkeD], [glo(DATOG), glo(DATOG), DT.nesteDag, DT.hvilken, av(DATOSP)], [glo(DATOG), DT.hvilken, DT.hor, DT.rekkeM, av(DATOSP), DT.nesteDag], [glo(DATOG), DT.skriv, DT.hor, DT.nesteDagS, av(DATOSP), DT.rekkeM], [glo(DATOG), DT.skriv, DT.hor, av(DATOSP), av(DATOSP)]]), rask: raskG(DATOG) });

/* ---------- Klokka ---------- */
const KT = (h, m) => F.es.klokka(h, m), kortKl = (h, m) => KT(h, m).replace(/^(Es|Son) /, "");
const klsvar = (h, m) => { const k = KT(h, m), ut = [k, kortKl(h, m)], t = h === 1 ? "la una" : "las " + TO(h), v = h === 1 ? "Es " : "Son "; if (m) ut.push(`${v}${t} y ${TO(m)}`, `${t} y ${TO(m)}`); if (m > 30) { const nh = h % 12 + 1, nt = nh === 1 ? "la una" : "las " + TO(nh), d = m === 45 ? ["un cuarto", "cuarto", "quince"] : [TO(60 - m)]; d.forEach(x => ut.push(`${x} para ${nt}`, `Es ${x} para ${nt}`, `Son ${x} para ${nt}`, `Falta ${x} para ${nt}`, `Faltan ${x} para ${nt}`)); } if (m === 45) { const nh = h % 12 + 1, nt = nh === 1 ? "la una" : "las " + TO(nh); ut.push(`${nh === 1 ? "Es" : "Son"} ${nt} menos quince`, `${nt} menos quince`); } if (m === 0) ut.push(k + " en punto", kortKl(h, m) + " en punto"); return [...new Set(ut)]; };
const klnb = (h, m) => { const N = x => ["", "ett", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni", "ti", "elleve", "tolv"][(x + 11) % 12 + 1]; return m === 0 ? N(h) : m === 30 ? "halv " + N(h + 1) : m === 15 ? "kvart over " + N(h) : m === 45 ? "kvart på " + N(h + 1) : m === 25 ? "fem på halv " + N(h + 1) : m === 35 ? "fem over halv " + N(h + 1) : m < 30 ? `${tallord(m)} over ${N(h)}` : `${tallord(60 - m)} på ${N(h + 1)}`; };
const kltid = (r, n) => [r.hel(1, 12), r.av([[0], [0, 30, 30], [0, 30, 15, 45, 15, 45], [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55], [5, 10, 15, 20, 25, 35, 40, 45, 50, 55]][n - 1])];
const klforklar = (h, m) => `${m > 30 ? `Etter halv sier man neste time minus minuttene: ${60 - m} minutter før ${(h % 12) + 1}. ` : m === 30 ? `Halv telles fra timen som er *gått*: ${h}.30 er <${kortKl(h, m)}>, ordrett «${h} og en halv». ` : m ? `${m} minutter over ${h}. ` : ""}<${KT(h, m)}.>`;
const klfeil = (h, m, r) => { const f = [[h % 12 + 1, m], [(h + 10) % 12 + 1, m], ...(m ? [[h, 60 - m]] : [[h, 30]]), ...(m === 30 ? [[h, 0]] : [])].filter(([a, b]) => !(a === h && b === m) && b < 60); const s = new Set(); return r.bland(f).filter(([a, b]) => { const k = a + ":" + b; return !s.has(k) && s.add(k); }).slice(0, 3); };
const KL = {
  velg: (r, n) => { const [h, m] = kltid(r, n); return { type: "valg", ...ES, sp: "<¿Qué hora es?> Hva er klokka?", fig: F.klokke(h, m, { s: 150, d: 0 }), svar: KT(h, m) + ".", feil: klfeil(h, m, r).map(([a, b]) => KT(a, b) + "."), losning: klforklar(h, m) }; },
  still: (r, n) => { const [h, m] = kltid(r, n); return { type: "klokke", sp: `Still klokka: <${KT(h, m)}.>`, svar: [h, m], losning: klforklar(h, m) }; },
  hor: (r, n) => { const [h, m] = kltid(r, n); return { type: "klokke", sp: "Hør, og still klokka.", lyd: `<${KT(h, m)}.>`, lydtekst: `<${KT(h, m)}.>`, svar: [h, m], losning: klforklar(h, m) }; },
  norsk: (r, n) => { const [h, m] = kltid(r, n); return { type: "valg", sp: `Hva betyr <${KT(h, m)}>?`, svar: `Klokka er ${klnb(h, m)}`, feil: klfeil(h, m, r).map(([a, b]) => `Klokka er ${klnb(a, b)}`), losning: klforklar(h, m) }; },
  skriv: (r, n) => { const [h, m] = kltid(r, n), nb = r.sjanse(.5); return { type: "tekst", ...ES, sp: nb ? `Skriv på spansk: «Klokka er ${klnb(h, m)}.»` : "Hva er klokka? Skriv på spansk.", ...(nb ? {} : { fig: F.klokke(h, m, { s: 150, d: 0 }) }), svar: klsvar(h, m), hint: m > 30 ? "Bruk neste time og <menos>." : m ? "Bruk timen og <y>." : h === 1 ? "Ett er entall: <es>." : "Begynn med <son las>.", losning: klforklar(h, m) }; },
  par: (r, n) => { const v = [], s = new Set(); while (v.length < 4) { const t = kltid(r, n), k = t.join(); if (!s.has(k)) { s.add(k); v.push(t); } } return { type: "par", sp: "Koble klokkeslettene.", par: v.map(([h, m]) => [`${h}.${String(m).padStart(2, "0")}`, `<${kortKl(h, m)}>`]), losning: v.map(([h, m]) => ({ t: klforklar(h, m) })) }; }
};
const KLSP = sp(`12N Hvorfor heter det <Es la una>, men <Son las dos>? | Klokka ett er entall, alle andre timer er flertall | Klokka ett er om natta, alle andre timer er om dagen | <Es> er høflig, og <son> brukes blant venner || <Es> er «er» i entall, og <son> er «er» i flertall: «det er én time», «det er to timer».
12N Hvorfor heter det <las> dos og ikke <los> dos? | Ordet «time», <hora>, er hunkjønn | Tallet to er alltid hunkjønn | <Los> brukes bare i Mexico || <Las dos> er kort for <las dos horas>.
23N <Son las tres y media.> Hva er klokka? | Halv fire (3.30) | Halv tre (2.30) | Tre (3.00) | Kvart på fire (3.45) || Farlig felle for nordmenn: spansk teller fra timen som er gått, «tre og en halv».
23T Hvordan spør du hva klokka er på spansk? | ¿Qué hora es? / ¿Qué horas son? / ¿Tienes hora? / ¿Tiene hora? / ¿Qué hora tienes? / ¿Qué hora tiene? / ¿Me dices la hora? || <¿Qué hora es?> er det vanlige. I Mexico og flere land sier mange også <¿Qué horas son?>
34G Velg riktig ord. | ¿[A|En|De] qué hora es la clase? – [A|En|De] las nueve. || «Klokka ni» om når noe skjer, er <a las nueve>. <Son las nueve> er hva klokka er nå. || Når skjer det?
34N Hva betyr <a las ocho de la tarde>? | Klokka åtte på kvelden (20.00) | Klokka åtte om morgenen (8.00) | Åtte timer om ettermiddagen | Kvart på åtte || <De la mañana> er om morgenen, <de la tarde> om ettermiddagen og tidlig kveld, <de la noche> sent på kvelden. I Latin-Amerika sier mange <las ocho de la noche>.
34N Hva er riktig om <de la mañana> og <de la noche>? | De sier om det er morgen eller kveld, siden mange sier klokka 1–12 | De brukes bare i bryllup og andre fester | De betyr «i morgen» og «i går kveld» || <Las diez de la mañana> er 10.00, og <las diez de la noche> er 22.00.
45G Fyll ut samtalen. | – ¿A qué [hora] es el partido?¶– A [las] cinco y [media].¶– ¡Ay, ya [son] las cinco! | ;;treinta; || Kampen er halv seks, og klokka er alt fem. <A las> sier når noe skjer, <son las> hva klokka er nå.
45N Lucía skriver: <Nos vemos a las seis menos cuarto.> Når skal dere møtes? | 17.45 | 18.15 | 6.15 | 18.45 || <Seis menos cuarto> er kvart på seks. Vi møtes på ettermiddagen.
45T Svar på spansk: <¿A qué hora es la clase de español?> Den er klokka ti. | A las diez. / Es a las diez. / La clase es a las diez. / La clase de español es a las diez. / La clase empieza a las diez. / La clase de español empieza a las diez. / Empieza a las diez. / A las diez en punto. / Es a las diez en punto. || <A las diez.> Når noe skjer, trenger du <a>.
5N Mateo i Mexico sier <Faltan diez para las cuatro.> Hva er klokka? | 3.50 | 4.10 | 4.00 | 10.04 || I store deler av Latin-Amerika sier man «det mangler ti til fire» i stedet for <las cuatro menos diez>. Begge deler er riktig.
5T Skriv på spansk: Kampen er klokka åtte om kvelden. (Kampen = <el partido>) | El partido es a las ocho de la tarde. / El partido es a las ocho de la noche. / El partido es a las ocho. / El partido empieza a las ocho. / El partido empieza a las ocho de la tarde. / El partido empieza a las ocho de la noche. || Når noe skjer: <es a las ocho>. I Spania sier mange <de la tarde> om klokka 20, i Latin-Amerika <de la noche>.
12P Koble til riktig klokkeslett. | las ocho de la mañana = 8.00 / la una de la tarde = 13.00 / las seis de la tarde = 18.00 / las once de la noche = 23.00 || <Mañana> er morgen, <tarde> ettermiddag og <noche> kveld og natt.`);
ferd({ id: "es8-klokka", kap: "Tall og tid", navn: "Hva er klokka?", ikon: "🕒", om: "Hel, halv og kvarter, og når noe skjer.",
  forklar: () => [
    { t: "<¿Qué hora es?> betyr «hva er klokka?». Hele timer er enkle: <son las> + tallet. Klokka ett er entall: <es la una>.", f: F.klokke(3, 0, { s: 130 }) + tab([["3.00", "<Son las tres.>"], ["1.00", "<Es la una.>"]], { topp: false }) },
    { t: "Første halvdel av timen bruker <y> (og): timen som er gått, og det som har kommet i tillegg. **Halv** er <y media>. 3.30 er altså «tre og en halv», ikke «halv fire».", f: F.klokke(3, 30, { s: 130 }) + tab([["3.10", "<las tres y diez>"], ["3.15", "<las tres y cuarto>"], ["3.30", "<las tres y media>"]], { topp: false }) },
    { t: "Andre halvdel bruker neste time og <menos> (minus).", f: F.klokke(3, 45, { s: 130 }) + tab([["3.40", "<las cuatro menos veinte>"], ["3.45", "<las cuatro menos cuarto>"], ["3.55", "<las cuatro menos cinco>"]], { topp: false }) },
    { t: "Når noe **skjer**, bytter du ut <son> med <a>.", f: samt("Hugo: ¿A qué hora es el partido? = Når er kampen?\nLucía: A las cinco y media. = Klokka halv seks.") },
    { t: "Vil du si om det er morgen eller kveld, legger du til <de la mañana, de la tarde> eller <de la noche>. I Latin-Amerika hører du også <cuarto para las cuatro> (kvart på fire)." }
  ], oppgave: grader([[KL.velg, KL.still, KL.norsk, KL.par, av(KLSP)], [KL.velg, KL.still, KL.norsk, KL.hor, av(KLSP)], [KL.velg, KL.still, KL.norsk, KL.hor, KL.par, av(KLSP)], [KL.skriv, KL.hor, KL.still, av(KLSP), KL.par], [KL.skriv, KL.skriv, KL.hor, av(KLSP)]]), unike: 20 });

/* ============================================================ FOLK OG DYR ============================================================ */
const FAM = ord(`el padre|papá | far|pappa | Mi [padre] se llama Antonio. | Faren min heter Antonio.
la madre|mamá | mor|mamma | Mi [madre] es de Sevilla. | Moren min er fra Sevilla.
los padres | foreldre | Mis [padres] viven en Oslo. | Foreldrene mine bor i Oslo.
el hermano | bror | Hugo es mi [hermano]. | Hugo er broren min.
la hermana | søster | Mi [hermana] tiene diez años. | Søsteren min er ti år.
los hermanos | søsken | Tengo dos [hermanos]: Ana y Luis. | Jeg har to søsken: Ana og Luis.
el abuelo | bestefar | Mi [abuelo] tiene setenta años. | Bestefaren min er sytti år.
la abuela | bestemor | Mi [abuela] Carmen vive con nosotros. | Bestemor Carmen bor hos oss.
los abuelos | besteforeldre | Mis [abuelos] viven en Chile. | Besteforeldrene mine bor i Chile.
el hijo | sønn | Es el [hijo] de Marta. | Han er sønnen til Marta.
la hija | datter | Marta tiene una [hija]. | Marta har en datter.
el tío | onkel | Mi [tío] Pablo es muy divertido. | Onkel Pablo er veldig morsom.
la tía | tante | Mi [tía] vive en Madrid. | Tanten min bor i Madrid.
el primo | fetter | Mi [primo] tiene un gato. | Fetteren min har en katt.
la prima | kusine | Mi [prima] se llama Elena. | Kusinen min heter Elena.
el marido | ektemann | El [marido] de Ana es de Perú. | Mannen til Ana er fra Peru.
la mujer | kvinne|kone | Es una [mujer] muy simpática. | Hun er en veldig hyggelig kvinne.
el hombre | mann | Es un [hombre] de cuarenta años. | Han er en mann på førti år.
el nieto | barnebarn (gutt)|barnebarn | Carmen tiene un [nieto]: Mateo. | Carmen har et barnebarn: Mateo.
el chico | gutt | El [chico] se llama Diego. | Gutten heter Diego.
la chica | jente | La [chica] es de Bogotá. | Jenta er fra Bogotá.
el bebé | baby | El [bebé] tiene tres meses. | Babyen er tre måneder.
el amigo | venn | Mi mejor [amigo] es de Chile. | Den beste vennen min er fra Chile.
la amiga | venninne | Mi [amiga] tiene un perro. | Venninnen min har en hund.
la familia | familie | Mi [familia] es muy grande. | Familien min er veldig stor.
mayor | eldre|eldst | Mi hermano [mayor] tiene veinte años. | Storebroren min er tjue år.
menor|pequeño|pequeña | yngre|yngst | Mi hermana [menor] tiene seis años. | Lillesøsteren min er seks år.`);
const FAMI = BI("es-familia", "abuelo abuela padre madre tio tia hermano prima perro", [...FAM, ["el perro", "hund"]]), FAMSAGT = FAMI.sagt(`12 hermano | Es el hermano de Lucía. | Det er broren til Lucía.
12 abuela | Es la abuela de Lucía. | Det er bestemoren til Lucía.
12 perro | No es una persona. Se llama Churro. | Det er ikke en person. Han heter Churro.
123 tio | Es el padre de la prima de Lucía. | Det er faren til kusinen til Lucía.
234 abuelo | Es el padre de la madre de Lucía. | Det er faren til moren til Lucía.
3 padre,madre | Son los padres de Hugo. | Det er foreldrene til Hugo.
34 abuelo,abuela | Son los abuelos de Hugo. | Det er besteforeldrene til Hugo.
345 prima | Es la hija del tío de Lucía. | Det er datteren til onkelen til Lucía.
45 madre | Es la mujer del padre de Hugo. | Det er kona til faren til Hugo.
45 tio,tia | Son los padres de la prima. | Det er foreldrene til kusinen.
5 hermano | Es el nieto de los abuelos y el primo de la prima. | Han er barnebarnet til besteforeldrene og fetteren til kusinen.`);
const GAATE = L(`El padre de mi padre es mi ____. | abuelo | Faren til faren min er bestefaren min.
La madre de mi padre es mi ____. | abuela | Moren til faren min er bestemoren min.
El hermano de mi madre es mi ____. | tío | Broren til moren min er onkelen min.
La hermana de mi padre es mi ____. | tía | Søsteren til faren min er tanten min.
El hijo de mi tía es mi ____. | primo | Sønnen til tanten min er fetteren min.
La hija de mi tío es mi ____. | prima | Datteren til onkelen min er kusinen min.
La hija de mis padres es mi ____. | hermana | Datteren til foreldrene mine er søsteren min.
El hijo de mis padres es mi ____. | hermano | Sønnen til foreldrene mine er broren min.
La mujer de mi abuelo es mi ____. | abuela | Kona til bestefaren min er bestemoren min.
El marido de mi tía es mi ____. | tío | Mannen til tanten min er onkelen min.
La madre de mi hermano es mi ____. | madre | Moren til broren min er moren min.
El padre de mi hermana es mi ____. | padre | Faren til søsteren min er faren min.
El hermano de mi hermana es mi ____. | hermano | Broren til søsteren min er broren min.
La hermana de mi prima es mi ____. | prima | Søsteren til kusinen min er kusinen min.
La hija de mi abuela y hermana de mi madre es mi ____. | tía | Datteren til bestemoren min og søsteren til moren min er tanten min.`).map(x => del(x));
const FAMSLEKT = "padre madre hermano hermana abuelo abuela tío tía primo prima".split(" "), GA = {
  velg: r => { const [q, s, nb] = r.av(GAATE); return { type: "valg", ...ES, sp: `Hvem er det? <${q}>`, svar: s, feil: r.trekk(FAMSLEKT.filter(x => x !== s), 3), losning: `${nb} Altså <${s}>.` }; },
  skriv: r => { const [q, s, nb] = r.av(GAATE); return { type: "tekst", ...ES, sp: `Skriv ordet som mangler: <${q}>`, svar: [s, "mi " + s, (/a$|madre/.test(s) ? "la " : "el ") + s, ...(s === "madre" ? ["mamá"] : s === "padre" ? ["papá"] : [])], hint: "Tegn familien opp på et ark, og følg <de> (til) ett steg om gangen.", losning: `${nb} Altså <${s}>.` }; }
};
const FAMSP = sp(`12p Hvilke ord er et par? | <el hermano> = <la hermana> / <el tío> = <la tía> / <el primo> = <la prima> / <el hijo> = <la hija> || Bytt -o med -a, så blir gutten til en jente: bror og søster, onkel og tante.
12N Hva betyr <los hermanos>? | Søsken, eller brødre | Bare brødre | Bare søstre | Foreldre || Når det er både gutter og jenter, brukes hankjønn flertall. <Mis hermanos> kan være en bror og en søster.
23N Hva betyr <los padres>? | Foreldrene | Besteforeldrene | Søsknene | Barna || <El padre> er faren, og <los padres> er vanligvis mor og far. Ordet kan også bety «fedrene».
12C Er det en gutt/mann eller en jente/kvinne? | Gutt eller mann: el tío ; el abuelo ; el hijo / Jente eller kvinne: la prima ; la abuela ; la hija || Se på <el> og <la>, og på siste bokstav.
23N <Mi hermano mayor> – hvem er det? | Storebroren min | Lillebroren min | Broren til faren min | Den beste vennen min || <Mayor> er eldre, <menor> er yngre.
23E Hvordan sier du «broren til Lucía»? | el hermano de Lucía | Lucía hermano | el hermano a Lucía | la Lucías hermano || Spansk har ingen eie-s. Man sier «broren av Lucía»: <el hermano de Lucía>.
34E Hvordan sier du «navnet til hunden»? | el nombre del perro | el nombre de el perro | el perro nombre | el nombre al perro || <De + el> smelter alltid sammen til <del>.
34G Velg <de>, <del> eller <de la>. | Hugo es el hermano [de|del|de la] Lucía. Churro es el perro [de la|del|de] familia Romero. || <Del> er <de + el>. Foran navn på personer står det bare <de>. || <Familia> er hunkjønn.
45T Skriv på spansk: Marta er tanten til Hugo. | Marta es la tía de Hugo. || Ordrett «tanten av Hugo»: <la tía de Hugo>.
45T Skriv på spansk: Broren min heter Pablo. | Mi hermano se llama Pablo. / El nombre de mi hermano es Pablo. || <Mi hermano> er broren min, og <se llama> er «heter».
34R Sett dem i rekkefølge, eldst først. | la abuela / la madre / la hija mayor / la hija menor || Bestemor, mor, eldste datter, yngste datter.
45G Fyll ut det Mateo skriver. | Vivo con mi [madre] y mi [abuela] Carmen. No tengo [hermanos], pero tengo un gato. | mamá || Jeg bor med moren min og bestemor Carmen. Jeg har ikke søsken, men jeg har en katt. || Mor, bestemor og søsken.
45G Fyll ut det Camila skriver. | Andrés es mi [hermano]. Tenemos trece [años]. Somos gemelos. | gemelo || Andrés er broren min. Vi er tretten år. Vi er tvillinger. || <Gemelos> er tvillinger.
45N Thiago skriver: <Mis padres están divorciados. Vivo una semana con mi madre y una semana con mi padre.> Hva forteller han? | Foreldrene er skilt, og han bor annenhver uke hos dem | Foreldrene er på reise, og han bor hos besteforeldrene | Foreldrene jobber mye, og han ser dem bare i helgene || <Divorciados> er skilt. <Una semana con mi madre y una semana con mi padre>: annenhver uke.
5N Folk i Spania og Latin-Amerika har som regel *to* etternavn. Hvor kommer de fra? | Det første er vanligvis fra faren og det andre fra moren | Det ene er et kallenavn, og det andre står bare i passet | Kvinner får mannens navn i tillegg til sitt eget når de gifter seg || Heter noen Lucía Romero Díaz, er Romero vanligvis fra faren og Díaz fra moren. I Spania kan foreldrene velge rekkefølgen, og de fleste beholder navnene sine når de gifter seg.`);
const FAMDI = samtaler(`@123 Jonas ser på et bilde sammen med Lucía.
Jonas: ¿Quién es? = Hvem er det?
Lucía: …
= Es mi hermano Hugo. | Tengo trece años. | Vivo con mis padres. || (Det er broren min, Hugo.) <¿Quién es?> spør om en person.
@12 Amina vil vite mer om familien til Camila.
Amina: ¿Tienes hermanos? = Har du søsken?
Camila: …
= Sí, tengo un hermano. | Sí, tengo trece años. | No, soy de Colombia. || (Ja, jeg har en bror.) <¿Tienes …?> betyr «har du …?»
@234! Mateo forteller om bestemoren sin.
Camila: ¿Cómo se llama tu abuela? = Hva heter bestemoren din?
Mateo: Se llama Carmen. = Hun heter Carmen.
Camila: ¿Y cuántos años tiene? = Og hvor gammel er hun?
Mateo: …
Camila: ¡Como mi abuelo! = Som bestefaren min!
= Tiene setenta años. | Tengo setenta años. | Es de Puebla. || (Hun er sytti år.) <Tiene> er «hun har».
@345! Lucía og Jonas snakker om familie.
Lucía: ¿Tienes una familia grande? = Har du en stor familie?
Jonas: No, es pequeña: mis padres y yo. = Nei, den er liten: foreldrene mine og jeg.
Lucía: …
Jonas: No, soy hijo único. = Nei, jeg er enebarn.
= ¿No tienes hermanos? | ¿No tienes padres? | ¿No tienes trece años? || (Har du ikke søsken?) <Hijo único> er enebarn, så hun spør om søsken.`);
ferd({ id: "es8-familie", kap: "Folk og dyr", navn: "Familien", ikon: "👪", om: "Fortell hvem som er i familien din, og hvem som eier hva.",
  forklar: () => [
    { t: "Familieordene kommer i par. Hankjønn slutter ofte på **-o**, hunkjønn på **-a**. Bytt én bokstav, så har du to ord.", f: tab([["Gutt, mann", "Jente, kvinne"], ["<el hermano> (bror)", "<la hermana> (søster)"], ["<el abuelo> (bestefar)", "<la abuela> (bestemor)"], ["<el tío> (onkel)", "<la tía> (tante)"], ["<el primo> (fetter)", "<la prima> (kusine)"], ["<el padre> (far)", "<la madre> (mor)"]]) },
    { t: "Dette er familien til Lucía. Trykk på personene.", f: F.bilde("es-familia", { utforsk: true }) },
    { t: "Flertall i hankjønn brukes om begge kjønn sammen. <Los padres> er foreldrene, og <los hermanos> er søsken.", f: linjer([[["el padre", "bla", "far"], "+", ["la madre", "rosa", "mor"], "=", ["los padres", "gronn", "foreldre"]], [["un hermano", "bla", "en bror"], "+", ["una hermana", "rosa", "en søster"], "=", ["dos hermanos", "gronn", "to søsken"]]]) },
    { t: "Spansk har ingen eie-s. «Broren til Hugo» eller «Hugos bror» blir alltid med <de>. Og <de + el> blir <del>.", f: feilrett([["Lucías hermano", "el hermano de Lucía"], ["el perro de el tío", "el perro del tío"]]) },
    { t: "<Mi> betyr «min», og <mis> er «mine». Slik spør og svarer man om familie.", f: samt("Amina: ¿Tienes hermanos? = Har du søsken?\nThiago: No, soy hijo único. = Nei, jeg er enebarn.\nAmina: Yo tengo una hermana mayor. = Jeg har en storesøster.") }
  ], oppgave: grader([[glo(FAM), glo(FAM), FAMI.trykk, FAMI.spor, av(FAMSP), DI.svar(FAMDI)], [glo(FAM), glo(FAM), FAMI.hor, FAMSAGT, GA.velg, av(FAMSP), DI.svar(FAMDI)], [glo(FAM), glo(FAM), GA.velg, FAMSAGT, av(FAMSP), FAMI.skriv, DI.svar(FAMDI)], [glo(FAM), glo(FAM), GA.skriv, FAMSAGT, av(FAMSP), DI.rekke(FAMDI)], [glo(FAM), GA.skriv, av(FAMSP), FAMSAGT, glo(FAM)]]), rask: raskG(FAM) });

/* ---------- Farger og dyr ---------- */
const FARG = ord(`rojo|roja | rød | El tomate es [rojo]. | Tomaten er rød.
azul | blå | El mar es [azul]. | Havet er blått.
verde | grønn | El árbol es [verde]. | Treet er grønt.
amarillo|amarilla | gul | El plátano es [amarillo]. | Bananen er gul.
negro|negra | svart | Mi gato es [negro]. | Katten min er svart.
blanco|blanca | hvit | El caballo es [blanco]. | Hesten er hvit.
gris | grå | El elefante es [gris]. | Elefanten er grå.
marrón|café | brun | Mi perro es [marrón]. | Hunden min er brun.
naranja|anaranjado|anaranjada | oransje | El tigre es negro y [naranja]. | Tigeren er svart og oransje.
rosa|rosado|rosada | rosa | El cerdo es [rosa]. | Grisen er rosa.
morado|morada|violeta|lila | lilla | El color [morado] es mi favorito. | Fargen lilla er favoritten min.
el perro | hund | Mi [perro] se llama Churro. | Hunden min heter Churro.
el gato | katt | El [gato] de Mateo se llama Taco. | Katten til Mateo heter Taco.
el caballo | hest | El [caballo] es muy rápido. | Hesten er veldig rask.
la vaca | ku | La [vaca] es blanca y negra. | Kua er hvit og svart.
el cerdo | gris | El [cerdo] come mucho. | Grisen spiser mye.
la gallina | høne | La [gallina] tiene plumas. | Høna har fjær.
el pez | fisk | El [pez] vive en el agua. | Fisken lever i vannet.
el pájaro | fugl | El [pájaro] canta. | Fuglen synger.
el conejo | kanin | El [conejo] tiene orejas largas. | Kaninen har lange ører.
la tortuga | skilpadde | La [tortuga] es muy lenta. | Skilpadda er veldig langsom.
el ratón | mus | El [ratón] es muy pequeño. | Musa er veldig liten.
la oveja | sau | La [oveja] tiene lana. | Sauen har ull.
la serpiente | slange | La [serpiente] no tiene patas. | Slangen har ikke bein.
el león | løve | El [león] vive en África. | Løven lever i Afrika.
el elefante | elefant | El [elefante] es enorme. | Elefanten er enorm.
el mono | ape | El [mono] come plátanos. | Apen spiser bananer.
el oso | bjørn | El [oso] duerme en invierno. | Bjørnen sover om vinteren.
la mascota | kjæledyr | ¿Tienes una [mascota]? | Har du et kjæledyr?
el color | farge | ¿Qué [color] te gusta? | Hvilken farge liker du?`);
const DYRI = BI("es-animales", "perro gato caballo vaca cerdo gallina pez pajaro conejo tortuga", FARG), DYRSAGT = DYRI.sagt(`12 pez | Vive en el agua y no tiene patas. | Den lever i vannet og har ikke bein.
12 pajaro | Canta y vuela. | Den synger og flyr. | canta = synger ; vuela = flyr
12 tortuga | Es muy lenta. | Den er veldig langsom. | lenta = langsom
123 conejo | Tiene las orejas muy largas. | Den har veldig lange ører. | las orejas = ørene ; largas = lange
123 perro | Es el mejor amigo del hombre. | Den er menneskets beste venn. | el mejor amigo = den beste vennen ; el hombre = mennesket
234 vaca | Es grande y da leche. | Den er stor og gir melk. | da leche = gir melk
234 gallina | Tiene plumas y pone huevos. | Den har fjær og legger egg. | plumas = fjær ; pone huevos = legger egg
345 cerdo | Es rosa, vive en la granja y come mucho. | Den er rosa, bor på gården og spiser mye. | la granja = gården ; come mucho = spiser mye
345 caballo | Es grande y rápido, y puedes montar en él. | Den er stor og rask, og du kan ri på den. | puedes montar = du kan ri
45 gato | Le gustan los ratones y no le gustan los perros. | Den liker mus og liker ikke hunder. | le gustan = den liker ; los ratones = mus
45 pajaro,gallina | Tienen plumas y dos patas. | De har fjær og to bein. | plumas = fjær ; patas = bein (på dyr)
45 tortuga | Lleva su casa con ella. | Den bærer huset sitt med seg. | lleva = bærer ; su casa = huset sitt`);
const HEX = { rojo: "#d32f2f", azul: "#1e5fbf", verde: "#2e8b3d", amarillo: "#f7d51d", negro: "#111111", blanco: "#ffffff", gris: "#8c8c8c", "marrón": "#6b4226", naranja: "#f57c00", rosa: "#f48fb1", morado: "#7b3fa0" }, FNB = { rojo: "rød", azul: "blå", verde: "grønn", amarillo: "gul", negro: "svart", blanco: "hvit", gris: "grå", "marrón": "brun", naranja: "oransje", rosa: "rosa", morado: "lilla" };
const lapp = (...f) => F.svg(60 + f.length * 90, 96, f.map((x, i) => `<rect x="${30 + i * 90}" y="10" width="76" height="76" rx="10" fill="${HEX[x]}" stroke="var(--ink)" stroke-width="2.5"/>`).join(""), { alt: "Fargeprøve", maks: 60 + f.length * 80 });
const BLAND = [["azul", "amarillo", "verde"], ["rojo", "amarillo", "naranja"], ["rojo", "azul", "morado"], ["blanco", "negro", "gris"], ["rojo", "blanco", "rosa"]], FG = {
  velg: r => { const k = r.av(Object.keys(HEX)); return { type: "valg", ...ES, sp: "<¿Qué color es?> Hvilken farge er det?", fig: lapp(k), svar: k, feil: r.trekk(Object.keys(HEX).filter(x => x !== k), 3), losning: `<${stor(k)}> er ${FNB[k]}.` }; },
  finn: r => { const k = r.av(Object.keys(HEX)), f = r.trekk(Object.keys(HEX).filter(x => x !== k), 3); return { type: "valg", sp: `Trykk på fargen <${k}>.`, svar: { f: lapp(k) }, feil: f.map(x => ({ f: lapp(x) })), losning: `<${stor(k)}> er ${FNB[k]}.` }; },
  bland: r => { const [a, b, s] = r.av(BLAND); return { type: "valg", ...ES, sp: `Bland malingen: <${a} + ${b} = ?>`, svar: s, feil: r.trekk(Object.keys(HEX).filter(x => ![a, b, s].includes(x)), 3), losning: `${stor(FNB[a])} og ${FNB[b]} blir ${FNB[s]}: <${s}>.` }; },
  skriv: r => { const k = r.av(Object.keys(HEX)), g = FARG.find(x => x[0].split("|")[0] === k); return { type: "tekst", ...ES, sp: "Hva heter fargen på spansk?", fig: lapp(k), svar: [...g[0].split("|"), "el " + k], hint: `Den begynner på «${k[0]}» og har ${k.length} bokstaver.`, losning: `<${stor(k)}> er ${FNB[k]}.` }; },
  to: r => { const [a, b] = r.trekk(Object.keys(HEX), 2); return { type: "tekst", ...ES, sp: "Hvilke to farger ser du? Skriv dem på spansk med <y> (og) mellom, fra venstre.", fig: lapp(a, b), svar: FARG.filter(x => x[0].split("|")[0] === a).flatMap(x => x[0].split("|")).flatMap(p => FARG.find(x => x[0].split("|")[0] === b)[0].split("|").map(q => `${p} y ${q}`)), losning: `<${stor(a)} y ${b}>: ${FNB[a]} og ${FNB[b]}.` }; }
};
const FARGSP = sp(`12p Hvilket dyr har hvilken farge? | <el elefante> = <gris> / <el cerdo> = <rosa> / <el león> = <amarillo> / <el oso polar> = <blanco> || Isbjørnen (<el oso polar>) er hvit, grisen rosa, løven gulaktig og elefanten grå.
12N Hvilken farge har snø (<la nieve>)? | <blanca> | <negra> | <verde> | <roja> || Snø er hvit. <Nieve> er hunkjønn, derfor <blanca> med -a.
23N Hvorfor heter det <la casa roja>, men <el coche rojo>? | Fargen retter seg etter om ordet er hankjønn eller hunkjønn | Hus og biler har ulike røde farger på spansk | <Roja> er flertall, og <rojo> er entall || <Casa> er hunkjønn og får -a. <Coche> er hankjønn og får -o. Du lærer mer om det i kapitlet om språket.
23N Hvor står fargen på spansk? | Etter ordet: <un gato negro> | Foran ordet: <un negro gato> | Hvor som helst i setningen || På norsk kommer fargen først, på spansk sist: «en katt svart».
23C Hvor hører dyret helst til? Sorter. | Kjæledyr hjemme: el gato ; el perro ; el pez / På gården: la vaca ; la oveja ; el cerdo / I Afrika: el león ; el elefante || <En casa> hjemme, <en la granja> på gården, <en África> i Afrika.
34C Har dyret fjær, fire bein eller ingen bein? | Fjær: el pájaro ; la gallina / Fire bein: el caballo ; el conejo ; el ratón / Ingen bein: la serpiente ; el pez || <Plumas> er fjær, og <patas> er bein på dyr.
34E Hvordan sier du «en svart hund»? | un perro negro | un negro perro | una perra negro | un perro negra || Fargen står etter, og <perro> er hankjønn: <negro>.
34E Hvordan sier du «ei hvit ku»? | una vaca blanca | una vaca blanco | una blanca vaca | un vaca blanco || <Vaca> er hunkjønn, så både <una> og <blanca> får -a.
34F Hvilke farger er like i hankjønn og hunkjønn? | verde ; azul ; gris | rojo ; blanco ; negro || Farger på -o får -a i hunkjønn. De andre er like: <un gato gris, una casa gris>.
45T Skriv på spansk: Katten min er svart. | Mi gato es negro. / Mi gata es negra. / El gato mío es negro. || <Mi gato es negro.> Er katten en hunnkatt, sier man <Mi gata es negra>.
45T Skriv på spansk: Jeg har en brun hest. | Tengo un caballo marrón. / Yo tengo un caballo marrón. / Tengo un caballo café. / Tengo un caballo castaño. || Fargen står etter: <un caballo marrón>. I Latin-Amerika sier mange <café> om brunt.
45T Svar med ett ord: <¿Qué animal dice «miau»?> (Hvilket dyr sier «miau»?) | el gato / gato / un gato / la gata / una gata || Katten sier <miau> på spansk også. Hunden sier <guau>, og hanen sier <quiquiriquí>.
45N Hva sier hunden på spansk? | <¡Guau, guau!> | <¡Vov, vov!> | <¡Quiquiriquí!> | <¡Miau!> || <Guau> uttales omtrent «gwau». <Quiquiriquí> er hanen.
45G Fyll ut det Lucía skriver. | Tengo un [perro]. Se llama Churro. Es [marrón] y [blanco]. | ;café; || Hunden heter Churro, og han er brun og hvit. || Hund, brun og hvit.
45N Hvilket flagg er <rojo, amarillo y rojo>, i vannrette striper? | Spania | Mexico | Argentina | Norge || Det spanske flagget er rødt, gult og rødt. Mexico har <verde, blanco y rojo>, og Argentina har <celeste y blanco> (lyseblått og hvitt).
5N Hva betyr <azul claro> og <azul oscuro>? | Lyseblå og mørkeblå | Himmelblå og sjøgrønn | Blå om dagen og blå om natta || <Claro> er lys, og <oscuro> er mørk. De settes etter fargen.
5N En <príncipe azul> er ordrett en «blå prins». Hva mener man? | En drømmeprins | En trist person | En ekte adelsmann | En som liker havet || Uttrykket brukes om den perfekte kjæresten, som i eventyrene.`);
ferd({ id: "es8-farger", kap: "Folk og dyr", navn: "Farger og dyr", ikon: "🎨", om: "Elleve farger, sytten dyr, og hvor fargen står i setningen.",
  forklar: () => [
    { t: "Her er fargene. De på **-o** får **-a** når ordet de hører til, er hunkjønn: <un gato negro, una vaca negra>.", f: tab([["Skifter o og a", "Alltid like"], ["<rojo, roja> (rød)", "<azul> (blå)"], ["<amarillo, amarilla> (gul)", "<verde> (grønn)"], ["<blanco, blanca> (hvit)", "<gris> (grå)"], ["<negro, negra> (svart)", "<marrón> (brun)"], ["<morado, morada> (lilla)", "<rosa, naranja> (rosa, oransje)"]]) },
    { t: "Fargen står **etter** ordet, motsatt av norsk.", f: linje(["un", ["gato", "bla", "katt"], ["negro", "graa", "svart"]]) + linje(["una", ["casa", "rosa", "hus"], ["blanca", "graa", "hvit"]], { d: 1.6 }) },
    { t: "Trykk på dyrene, og hør hva de heter.", f: F.bilde("es-animales", { utforsk: true }) },
    { t: "Slik snakker man om kjæledyr. <¿De qué color es?> betyr «hvilken farge har den?»", f: samt("Mateo: ¿Tienes una mascota? = Har du et kjæledyr?\nLucía: Sí, tengo un perro. = Ja, jeg har en hund.\nMateo: ¿De qué color es? = Hvilken farge har den?\nLucía: Es marrón y blanco. = Den er brun og hvit.") }
  ], oppgave: grader([[glo(FARG), glo(FARG), FG.velg, FG.finn, DYRI.trykk, av(FARGSP)], [glo(FARG), glo(FARG), DYRI.hor, DYRI.spor, FG.bland, DYRSAGT, av(FARGSP)], [glo(FARG), glo(FARG), FG.skriv, FG.bland, DYRSAGT, av(FARGSP)], [glo(FARG), glo(FARG), FG.skriv, DYRI.skriv, DYRSAGT, av(FARGSP)], [glo(FARG), glo(FARG), FG.to, DYRSAGT, av(FARGSP), av(FARGSP)]]), rask: raskG(FARG) });

/* ---------- Utseende og personlighet ---------- */
const UTS = ord(`alto|alta | høy | Mi padre es muy [alto]. | Faren min er veldig høy.
bajo|baja | lav | El abuelo es [bajo]. | Bestefar er lav.
guapo|guapa|lindo|linda | pen | Tu hermano es muy [guapo]. | Broren din er veldig pen.
joven | ung | El profesor es [joven]. | Læreren er ung.
mayor|viejo|vieja | gammel | Mi abuela es [mayor]. | Bestemoren min er gammel.
fuerte | sterk | El caballo es [fuerte]. | Hesten er sterk.
simpático|simpática|amable | hyggelig | Jonas es muy [simpático]. | Jonas er veldig hyggelig.
antipático|antipática | uvennlig | El vecino es [antipático]. | Naboen er uvennlig.
divertido|divertida | morsom | Mi tío es [divertido]. | Onkelen min er morsom.
tímido|tímida | sjenert | Mateo es un poco [tímido]. | Mateo er litt sjenert.
inteligente|listo|lista | smart | Taco es un gato [inteligente]. | Taco er en smart katt.
trabajador|trabajadora | flittig | Es un chico [trabajador]. | Han er en flittig gutt.
perezoso|perezosa|vago|vaga|flojo|floja | lat | Los domingos soy muy [perezoso]. | På søndager er jeg veldig lat.
serio|seria | alvorlig | El profesor es muy [serio]. | Læreren er veldig alvorlig.
tranquilo|tranquila | rolig | Mi hermano es [tranquilo]. | Broren min er rolig.
hablador|habladora | pratsom | Hugo es muy [hablador]. | Hugo er veldig pratsom.
generoso|generosa | gavmild | Mi abuelo es [generoso]. | Bestefaren min er gavmild.
el pelo|el cabello | hår | Lucía tiene el [pelo] largo. | Lucía har langt hår.
los ojos | øyne | Thiago tiene los [ojos] verdes. | Thiago har grønne øyne.
las gafas|los lentes|los anteojos | briller | Thiago lleva [gafas]. | Thiago bruker briller.
la barba | skjegg | Mi tío tiene [barba]. | Onkelen min har skjegg.
las pecas | fregner | Jonas tiene [pecas]. | Jonas har fregner.
castaño|castaña|marrón|café | brun (om hår)|brun|brunt | Lucía tiene el pelo [castaño]. | Lucía har brunt hår.
rubio|rubia | blond|lys | Jonas tiene el pelo [rubio]. | Jonas har lyst hår.
moreno|morena | mørk (hår eller hud)|mørkhåret | Mi primo es [moreno]. | Fetteren min er mørkhåret.
pelirrojo|pelirroja | rødhåret | Mi prima no es [pelirroja]. | Kusinen min er ikke rødhåret.
largo|larga | lang | Amina tiene el pelo [largo]. | Amina har langt hår.
corto|corta | kort | Mateo tiene el pelo [corto]. | Mateo har kort hår.
rizado|rizada | krøllete | Camila tiene el pelo [rizado]. | Camila har krøllete hår.
liso|lisa | glatt | Mateo tiene el pelo [liso]. | Mateo har glatt hår.`);
const FOLK = ["Lucía", "Mateo", "Camila", "Thiago", "Jonas", "Amina"], HVEMER = L(`1 Jonas | Es un chico. Es rubio. | Han er en gutt. Han er blond.
1 Jonas | Tiene los ojos azules. | Han har blå øyne.
1 Thiago | Lleva gafas. | Han bruker briller. | lleva gafas = bruker briller
1 Thiago | Tiene los ojos verdes. | Han har grønne øyne.
12 Amina | Es una chica. Tiene dos trenzas. | Hun er en jente. Hun har to fletter. | trenzas = fletter
12 Lucía | Es una chica. Lleva un jersey rojo. | Hun er en jente. Hun har på seg en rød genser. | lleva = har på seg ; un jersey = en genser
12 Mateo | Es un chico. Lleva una sudadera verde. | Han er en gutt. Han har på seg en grønn hettegenser. | lleva = har på seg ; una sudadera = en hettegenser
12 Camila | Es una chica. Tiene el pelo muy rizado. | Hun er en jente. Hun har veldig krøllete hår.
234 Jonas | Es rubio y tiene pecas. | Han er blond og har fregner.
234 Lucía | Tiene el pelo largo, liso y castaño. No lleva gafas. | Hun har langt, glatt og brunt hår. Hun bruker ikke briller.
234 Mateo | Tiene el pelo corto y negro. No lleva gafas. | Han har kort og svart hår. Han bruker ikke briller.
234 Amina | Tiene el pelo negro y largo, en dos trenzas. | Hun har svart og langt hår, i to fletter. | trenzas = fletter
345 Camila | Tiene el pelo negro y rizado, con una cinta amarilla. | Hun har svart og krøllete hår, med et gult bånd. | una cinta = et bånd
345 Thiago | Tiene el pelo ondulado y los ojos verdes, y lleva gafas. | Han har bølgete hår og grønne øyne, og han bruker briller. | ondulado = bølgete
345 Jonas | No es moreno. Tiene los ojos azules y el pelo corto. | Han er ikke mørkhåret. Han har blå øyne og kort hår.
45 Mateo | Es un chico moreno. No tiene pecas y no lleva gafas. | Han er en mørkhåret gutt. Han har ikke fregner og bruker ikke briller.
45 Lucía | Es una chica. No tiene el pelo rizado y no tiene trenzas. | Hun er en jente. Hun har ikke krøllete hår, og hun har ikke fletter. | trenzas = fletter
45 Amina | Es una chica con los ojos marrones. Lleva un jersey morado. | Hun er en jente med brune øyne. Hun har på seg en lilla genser. | un jersey = en genser`).map(x => { const [a, s, nb, ny] = del(x), [g, k] = a.split(" "); return { g, k, s, nb, ny }; });
const PO = k => F.esFolk(k, { b: 96, alt: `Portrett av en ungdom (${FOLK.indexOf(k) + 1})` }), UT = {
  finn: (r, n) => { const x = r.av(G5(HVEMER, n)); return { type: "valg", sp: `Hvem er det snakk om?${nyeOrd(x.ny)}\n\n<${x.s}>`, svar: { f: PO(x.k) }, feil: r.trekk(FOLK.filter(y => y !== x.k), 3).map(y => ({ f: PO(y) })), losning: `<${x.s}> (${x.nb}) Det er ${x.k}.` }; },
  hor: (r, n) => { const x = r.av(G5(HVEMER, n)); return { type: "valg", sp: `Hør beskrivelsen. Hvem er det snakk om?${nyeOrd(x.ny)}`, lyd: `<${x.s}>`, lydtekst: `<${x.s}>`, svar: { f: PO(x.k) }, feil: r.trekk(FOLK.filter(y => y !== x.k), 3).map(y => ({ f: PO(y) })), losning: `<${x.s}> (${x.nb}) Det er ${x.k}.` }; }
};
const UTSET = setninger(`Mi hermano [es|tiene|tengo] alto. | Broren min er høy. | ser | (ser)
Lucía [tiene|es|soy] el pelo largo. | Lucía har langt hår. | ten | (tener)
Jonas [tiene|es|tienes] los ojos azules. | Jonas har blå øyne. | ten | (tener)
Mi madre es muy [simpática|simpático]. | Moren min er veldig hyggelig. | kj | (simpático) | +amable
Mi padre es muy [divertido|divertida]. | Faren min er veldig morsom. | kj | (divertido) | +gracioso
Thiago [lleva|es|soy] gafas. | Thiago bruker briller. | lle | (llevar) | = Thiago usa gafas. / Thiago tiene gafas. / +usa / +tiene
Camila [es|tiene|soy] inteligente y divertida. | Camila er smart og morsom. | ser | (ser)
Mi abuela [es|tiene|tengo] baja y muy fuerte. | Bestemoren min er lav og veldig sterk. | ser | (ser)
Mateo es un poco [tímido|tímida]. | Mateo er litt sjenert. | kj | (tímido)
Amina no es [tímida|tímido]. | Amina er ikke sjenert. | kj | (tímido)
Mi tío [tiene|es|tengo] barba y poco pelo. | Onkelen min har skjegg og lite hår. | ten | (tener) | = Mi tío tiene poco pelo y barba.
¿Cómo [es|tiene|eres] tu hermana? | Hvordan er søsteren din? | ser | (ser) | = ¿Tu hermana cómo es?
Mi prima [es|tiene|son] pelirroja y tiene pecas. | Kusinen min er rødhåret og har fregner. | ser | (ser)
Mi profesora es [trabajadora|trabajador] y muy seria. | Læreren min er flittig og veldig alvorlig. | kj | (trabajador) | = Mi profesora es muy seria y trabajadora.
Lucía [tiene|es|tengo] el pelo castaño, pero su madre es rubia. | Lucía har brunt hår, men moren hennes er blond. | cas | (tener) | = Lucía tiene el pelo marrón, pero su madre es rubia. / Lucía es castaña, pero su madre es rubia.
Soy alto, pero mi hermano es más [alto|alta|altos]. | Jeg er høy, men broren min er høyere. | mas | (alto)`, {
  ser: "Hvordan noen **er**, sier du med <ser>: <es alto, es simpática>.", ten: "Hår, øyne, skjegg og fregner er noe man **har**: <tiene el pelo largo>. Spansk bruker <el> og <los> der norsk ikke har noe.", kj: "Ordet retter seg etter hvem det handler om: -o om en gutt eller mann, -a om en jente eller kvinne.", mas: "<Más alto> er «høyere», ordrett «mer høy». Ordet handler om broren, og får derfor -o.", cas: "Hår er noe man **har**. Om brunt hår sier man oftest <castaño>. <Marrón> passer til det meste annet.", lle: "Briller og klær er noe man har på seg: <lleva gafas>." });
const UTSP = sp(`1p Hvilke ord er motsetninger? | <alto> = <bajo> / <largo> = <corto> / <joven> = <mayor> / <rubio> = <moreno> || Høy og lav, lang og kort, ung og gammel, lys og mørk.
12C Utseende eller personlighet? | Utseende: alto ; rubio ; guapo / Personlighet: tímido ; generoso ; simpático || <¿Cómo es?> kan spørre om begge deler.
2p Hvilke ord er motsetninger? | <simpático> = <antipático> / <trabajador> = <perezoso> / <hablador> = <callado> / <divertido> = <aburrido> || <Callado> er stille, og <aburrido> er kjedelig.
23N Hva spør man om med <¿Cómo es tu amigo?> | Hvordan vennen din er | Hvordan vennen din har det | Hvor vennen din er | Hva vennen din heter || <¿Cómo es?> spør om utseende og personlighet. <¿Cómo está?> spør hvordan noen har det.
23C Hvilket verb passer? | es: alta ; simpático ; joven / tiene: el pelo corto ; los ojos verdes ; barba || Man *er* høy, men *har* kort hår.
34E Hvordan sier du «Hun har blå øyne»? | Tiene los ojos azules. | Es los ojos azules. | Tiene los ojos azul. | Tiene ojo azul. || Spansk bruker <los>, og fargen står etter og er i flertall.
34E Hvordan sier du «en flittig jente»? | una chica trabajadora | una trabajadora chica | una chica trabajador | un chica trabajadora || Beskrivelsen står etter ordet, og <chica> gir <una> og <trabajadora>.
34F Hvilke ord kan brukes uendret om både en gutt og en jente? | inteligente ; fuerte ; joven | alto ; tímida ; simpático || Ord på -e, og de fleste på konsonant, er like i hankjønn og hunkjønn. <Trabajador> og <hablador> er unntak: de får -a.
45T Skriv det motsatte: <Mi hermana es alta.> | Mi hermana es baja. / Mi hermana no es alta. / Es baja. || <Alta> er høy, og <baja> er lav. Husk -a, for det handler om en jente.
45T Skriv om til en jente: <Es simpático, alto y rubio.> | Es simpática, alta y rubia. / Ella es simpática, alta y rubia. || Alle tre ordene får -a.
5T Skriv om til en gutt: <Es tímida, morena y muy trabajadora.> | Es tímido, moreno y muy trabajador. / Él es tímido, moreno y muy trabajador. || <Trabajadora> blir <trabajador>, uten vokal til slutt.
5G Fyll ut det Lucía skriver om broren. | Mi hermano Hugo tiene diez años. [Es] bajo y [tiene] el pelo corto. Es muy [divertido], pero un poco perezoso. | ;lleva;gracioso || Han er lav og har kort hår. Han er veldig morsom, men litt lat. || Er, har og morsom.
45G Velg riktig form. | Mis amigas son [altas|altos|alta] y [divertidas|divertidos|divertida]. || <Amigas> er hunkjønn og flertall, så begge får -as. || Det er flere jenter.
4N Hvorfor er <mayor> et fint ord om eldre mennesker? | Det er høfligere enn <viejo>, som kan virke uhøflig | Det betyr «klok», og ikke noe om alder | Det brukes bare om folk over hundre år || <Una persona mayor> er en eldre person. <Viejo> brukes helst om ting.`);
ferd({ id: "es8-utseende", kap: "Folk og dyr", navn: "Hvordan ser folk ut, og hvordan er de?", ikon: "👤", om: "Beskriv hår, øyne og personlighet.",
  forklar: () => [
    { t: "Du trenger to verb. Det noen **er**, tar <es>. Det noen **har**, tar <tiene>.", f: tab([["<es> …", "<tiene> …"], ["<alto, alta> (høy)", "<el pelo largo> (langt hår)"], ["<rubio, rubia> (blond)", "<los ojos verdes> (grønne øyne)"], ["<simpático, simpática> (hyggelig)", "<barba> (skjegg)"], ["<joven> (ung)", "<el pelo castaño> (brunt hår)"]]) },
    { t: "Slutter ordet på **-o**, får det **-a** når du snakker om en jente eller kvinne. Ord på -e og de fleste på konsonant er like.", f: linjer([["Jonas es", ["simpático", "bla", "gutt"]], ["Lucía es", ["simpática", "rosa", "jente"]], ["Jonas y Lucía son", ["inteligentes", "gronn", "flertall: -s"]]]) },
    { t: "Slik beskriver du noen. Se på bildet, og les teksten under. <Lleva gafas> betyr «bruker briller».", f: `<div style="text-align:center">${F.esFolk("Thiago", { b: 130 })}</div>` + bokser([["<Se llama Thiago. Es moreno y tiene los ojos verdes. Lleva gafas.>", "Han heter Thiago. Han er mørkhåret og har grønne øyne. Han bruker briller.", "bla"]]) },
    { t: "<¿Cómo es?> spør hvordan noen er. Legg til <muy> (veldig) eller <un poco> (litt), så blir svaret mer presist.", f: samt("Amina: ¿Cómo es tu hermano? = Hvordan er broren din?\nLucía: Es muy divertido, pero un poco perezoso. = Han er veldig morsom, men litt lat.") },
    { t: "Vær grei når du beskriver andre. Om eldre mennesker sier man <mayor>, ikke <viejo>." }
  ], oppgave: grader([[glo(UTS), glo(UTS), UT.finn, S.betyr(UTSET), av(UTSP)], [glo(UTS), glo(UTS), UT.finn, UT.hor, S.fyll(UTSET), av(UTSP)], [glo(UTS), glo(UTS), UT.finn, S.fyll(UTSET), S.bygg(UTSET), av(UTSP)], [glo(UTS), UT.hor, S.skriv(UTSET), S.finn(UTSET), S.bygg(UTSET), av(UTSP)], [glo(UTS), UT.hor, S.oversett(UTSET), S.rett(UTSET), av(UTSP)]]), rask: raskG(UTS) });
}
