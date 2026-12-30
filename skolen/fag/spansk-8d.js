/* Spansk, 8. trinn (landene, Spania og festene). Formatet står i OPPSKRIFT.md, planen i plan/spansk-8.js og hjelperne i tegn/spansk.js. */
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
    sagt: t => { const l = L(t).map(x => { const [k, s, no] = del(x.replace(/^\d+ /, "")), g = x.split(" ")[0]; return { g, k, s, no }; }); return (r, n) => { const x = r.av(G5(l, n)); return { type: "trykk", bilde, svar: x.k.includes(",") ? x.k.split(",") : x.k, blant: K, sp: `Les, og trykk på det setningen handler om.\n\n<${x.s}>`, losning: `<${x.s}> (${x.no})` }; }; }
  };
};
const ord = t => L(t).map(x => { const g = x.split(/\s\|\s/).map(y => y.trim()); if (g.length !== 2 && (g.length !== 4 || !/\[/.test(g[2]))) throw new Error("Glose: " + x); return g; }), likStor = t => t.replace(/\[([^\]]+)\]/g, (m, x) => { const [a, ...b] = x.split("|"), f = /^\p{Lu}/u.test(a) ? stor : liten; return `[${[...new Set([a, ...b.map(f)])].join("|")}]`; }), glo = G => (r, n) => { const o = F.es.gloser(G, n, r); return o.type === "fyll" ? { ...o, tekst: likStor(o.tekst) } : o; }, raskG = G => (r, n) => F.es.raskGlose(G, r, n);

const bøy = v => (r, n) => { const o = F.es.boying(v, "presente", n, r); return { ...o, sp: o.sp.replace("(være, hvem, hva)", "(være)").replace("Tid: presente.", "(nåtid)") }; };

/* ---------- Snakke og skrive selv ---------- */
const snakk = t => { const l = L(t).map(x => { const [q, svar, betyr, s] = del(x.replace(/^\d+ /, "")), g = x.split(" ")[0]; if (!s) throw new Error("Snakk: " + x); return { g, q, svar, betyr, s: s.split(" ; ") }; }); return (r, n) => { const x = r.av(G5(l, n)), skjul = x.q[0] === "!"; return { type: "snakk", sp: skjul ? x.q.slice(1).trim() : x.q, svar: x.svar, betyr: x.betyr, sjekk: x.s, ...(skjul ? { skjul: true } : {}), losning: `<${x.svar}> (${x.betyr})` }; }; };
const fri = t => { const l = L(t).map(x => { const [q, min, s, eks, nb] = del(x.replace(/^\d+ /, "")), g = x.split(" ")[0]; if (!nb) throw new Error("Fri: " + x); return { g, q, min: +min, s: s.split(" ; "), eks, nb }; }); return (r, n) => { const x = r.av(G5(l, n)); return { type: "fri", ...ES, sp: x.q, min: x.min, sjekk: x.s, eksempel: `<${x.eks}>`, losning: `Eksempelet på norsk: ${x.nb}`, hint: "Bruk setninger du kan fra før. Korte og riktige setninger er bedre enn lange og uklare." }; }; };

/* ---------- Tekster å lese og høre ----------  «#123 Tittel», avsnitt, «* nytt ord = betydning ; …» når teksten har ord som ikke er lært, så spørsmålene */
const nyeOrd = l => l.filter(x => x.startsWith("* ")).flatMap(x => x.slice(2).split(" ; ")).map(x => x.split(" = ")).map(([a, b]) => `<${a}> = ${b}`).join(", ");
const tekster = t => t.trim().split(/\n(?=#[1-5]+ )/).map(b => { const l = b.trim().split("\n").map(x => x.trim()), m = /^#([1-5]+) (.+)$/.exec(l[0]), i = l.findIndex(x => /^[1-5]+[A-Za-z] /.test(x)); return { g: m[1], tittel: m[2], x: l.slice(1, i).filter(x => !x.startsWith("* ")).join("\n").trim(), ny: nyeOrd(l), q: l.slice(i).filter(Boolean).map(lesSp) }; });
const lesing = l => (r, n) => { const x = r.av(G5(l, n)), q = G5(x.q, n), v = r.trekk(q.map((_, i) => i), Math.min(4, q.length)); return { passasje: { tittel: x.tittel, tekst: x.x, ...(x.ny ? { fig: `<p lang="nb" style="font-size:.88em;line-height:1.5;margin:0 0 10px;padding:6px 10px;border-left:4px solid var(--kant)"><b>Nye ord:</b> ${T(e(x.ny))}</p>` } : {}), ...ES }, deler: q.filter((_, i) => v.includes(i)).map(y => y.o) }; };

// Det man hører: «#12 Hvem og hva», det som sies, «= på norsk», kanskje «* nytt ord = betydning», så spørsmålene
const opptak = t => t.trim().split(/\n(?=#[1-5]+ )/).map(b => { const l = L(b), m = /^#([1-5]+) (.+)$/.exec(l[0]); if (l[2][0] !== "=") throw new Error("Opptak: " + l[0]); return { g: m[1], om: m[2], s: l[1], nb: l[2].slice(1).trim(), ny: nyeOrd(l), q: l.slice(3).filter(x => !x.startsWith("* ")).map(lesSp) }; });
const lytting = l => (r, n) => { const x = r.av(l.filter(y => G5(y.q, n).length && y.g.includes(String(n)))), q = r.av(G5(x.q, n)).o; return { ...q, sp: `${x.om}${x.ny ? ` Nye ord: ${x.ny}.` : ""}\n\n${q.sp}`, lyd: `<${x.s}>`, lydtekst: `<${x.s}>`, losning: `${[].concat(q.losning)[0]} Du hørte: <${x.s}> (${x.nb})` }; };

/* ---------- Figurer til forklaringene ---------- */
const TT = s => T(e(s)), hx = f => FARGE[f] || f, an = (k, d, v = .5) => `class="a-${k}" style="--d:${rd(d)}s;--v:${v}s;`, tab = (l, o) => F.tabell(l.map(r => r.map(e)), o);
const brik = (t, f = "bla", under = "", d = 0) => `<span ${an("inn", d)}display:inline-block;margin:3px 2px;padding:3px 9px;border-radius:8px;border:2px solid ${hx(f)};background:${hx(f)}22;line-height:1.3;vertical-align:top">${T(`{es:${t}}`)}${under ? `<small style="display:block;font-size:13px;font-weight:600;opacity:.85">${TT(under)}</small>` : ""}</span>`;
const linje = (l, { d = .2, p = .5, s = 18 } = {}) => { let n = d - p; return `<div style="font-size:${s}px;font-weight:600;line-height:2.1;text-align:center;padding:4px 2px">` + l.map(x => typeof x === "string" ? T(`{es:${x}}`) : brik(x[0], x[1], x[2], n += p)).reduce((a, b, i) => a + (i && !(typeof l[i] === "string" && /^[.,?!;:]/.test(l[i])) ? " " : "") + b, "") + "</div>"; };   // spansk setning av biter: "tekst" eller ["ord", farge, merkelapp]
const linjer = (l, { d = .2, p = .8, s = 17 } = {}) => l.map((x, i) => `<div ${an("vis", d + i * p)}">${linje(x, { d: d + i * p + .2, s })}</div>`).join("");
const bokser = (l, { d = .2, p = .6 } = {}) => l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:520px;padding:8px 12px;border-radius:8px;border-left:5px solid ${hx(f)};background:${hx(f)}18;font-size:16px;line-height:1.45"><b>${TT(a)}</b>${b ? "<br>" + TT(b) : ""}</div>`).join("");
const feilrett = (l, { d = .2, p = .9 } = {}) => l.map(([a, b], i) => `<div ${an("vis", d + i * p)}margin:8px auto;max-width:480px;text-align:left;font-size:17px;font-weight:600;line-height:1.5"><div style="color:var(--rod)">✗ <s style="text-decoration-thickness:1.5px">${T(`{es:${a}}`)}</s></div><div ${an("inn", d + i * p + .4)}color:var(--gronn)">✓ ${T(`{es:${b}}`)}</div></div>`).join("");
const samt = t => prat(L(t).map(x => { const i = x.indexOf(":"), [a, nb = ""] = x.slice(i + 1).split(" = "); return [x.slice(0, i), a.trim(), nb.trim()]; }), true);

/* ============================================================ DER DE SNAKKER SPANSK ============================================================ */
const LA = L(`ES|España|Madrid|Madrid|Det eneste landet i Europa der spansk er offisielt språk.
MX|México|Ciudad de México|Mexico by|Landet med flest spansktalende i verden.
GT|Guatemala|Ciudad de Guatemala|Guatemala by|Over tjue mayaspråk lever ved siden av spansk.
SV|El Salvador|San Salvador|San Salvador|Navnet betyr «Frelseren».
HN|Honduras|Tegucigalpa|Tegucigalpa|Her ligger mayabyen Copán.
NI|Nicaragua|Managua|Managua|Har den største innsjøen i Mellom-Amerika.
CR|Costa Rica|San José|San José|Navnet betyr «rik kyst». Landet har ikke hatt hær siden slutten av 1940-årene.
PA|Panamá|Ciudad de Panamá|Panama by|Kanalen her knytter sammen Atlanterhavet og Stillehavet.
CU|Cuba|La Habana|Havanna|Den største øya i Karibia.
DO|República Dominicana|Santo Domingo|Santo Domingo|Deler øya Hispaniola med Haiti.
CO|Colombia|Bogotá|Bogotá|Det eneste landet i Sør-Amerika med kyst mot både Stillehavet og Det karibiske hav.
VE|Venezuela|Caracas|Caracas|Her er Salto Ángel, verdens høyeste fossefall.
EC|Ecuador|Quito|Quito|Navnet betyr «ekvator».
PE|Perú|Lima|Lima|Her ligger inkabyen Machu Picchu.
BO|Bolivia|Sucre|Sucre|Har ikke kyst. Regjeringen holder til i La Paz.
PY|Paraguay|Asunción|Asunción|De to offisielle språkene er spansk og guaraní.
CL|Chile|Santiago|Santiago|Over 4000 km langt og veldig smalt.
AR|Argentina|Buenos Aires|Buenos Aires|Det største spansktalende landet, regnet i areal.
UY|Uruguay|Montevideo|Montevideo|Det minste spansktalende landet i Sør-Amerika.
GQ|Guinea Ecuatorial|Ciudad de la Paz|Ciudad de la Paz|Det eneste landet i Afrika sør for Sahara med spansk som offisielt språk.`).map(x => { const [k, s, h, nh, fakta] = del(x); return { k, s, h, nh, fakta, kart: k === "ES" ? "europa" : k === "GQ" ? "afrika" : "AR BO CL CO EC PE PY UY VE".includes(k) ? "soramerika" : "mellomamerika" }; });
const lnb = x => LAND[x.k].navn, LETT = "ES MX CO AR PE CL CU".split(" "), MID = [...LETT, ..."VE EC UY BO PY PA CR DO".split(" ")], lv = n => LA.filter(x => (n < 2 ? LETT : n < 4 ? MID : LA.map(y => y.k)).includes(x.k)), hovedV = n => lv(n).filter(x => !["BO", "GQ"].includes(x.k)), FLAGG = "ES CO AR PE CL UY VE HN CR PA CU".split(" "), LKODE = LA.map(x => x.k);
const kartet = x => F.kart(x.kart, { farg: { [x.k]: "oransje" }, alt: "Kart der ett land er farget" }), SPREG = { mellomamerika: "Mexico, Mellom-Amerika eller Karibia", soramerika: "Sør-Amerika", europa: "Europa", afrika: "Afrika" };
const GEO = {
  finn: (r, n) => { const l = lv(n).filter(x => x.k !== "GQ" && x.k !== "ES"), x = r.av(l); return { type: "kart", kart: x.kart, sp: `Trykk på <${x.s}> på kartet.`, svar: x.k, losning: `<${x.s}> er ${lnb(x)} på norsk. ${x.fakta}` }; },
  hvilket: (r, n) => { const x = r.av(lv(n)), l = LA.filter(y => y !== x && (x.kart === "europa" || x.kart === "afrika" || y.kart === x.kart)); return { type: "valg", sp: "Hvilket land er farget på kartet?", fig: kartet(x), svar: `<${x.s}>`, feil: r.trekk(l, 3).map(y => `<${y.s}>`), losning: `Det er <${x.s}>. ${x.fakta}` }; },
  hoved: (r, n) => { const x = r.av(hovedV(n)), snu = r.sjanse(.5), a = r.trekk(hovedV(Math.max(n, 2)).filter(y => y !== x), 3); return { type: "valg", sp: snu ? `<${x.h}> er hovedstaden i …` : `Hva heter hovedstaden i <${x.s}>?`, svar: `<${snu ? x.s : x.h}>`, feil: a.map(y => `<${snu ? y.s : y.h}>`), losning: `Hovedstaden i <${x.s}> er <${x.h}>${x.nh !== x.h ? ` (${x.nh})` : ""}. ${x.fakta}` }; },
  hovedPar: (r, n) => { const l = r.trekk(hovedV(n).filter(x => n < 3 || !x.h.includes(x.s)), 4); return { type: "par", ...ES, sp: "Koble land og hovedstad.", par: l.map(x => [x.s, x.h]), losning: l.map(x => ({ t: `<${x.s}>: <${x.h}>. ${x.fakta}` })) }; },
  hovedSk: (r, n) => { const x = r.av(hovedV(n)); return { type: "tekst", ...ES, sp: `Skriv navnet på hovedstaden i <${x.s}>.`, svar: [...new Set([x.h, x.nh, x.h.replace("Ciudad de ", ""), ...(x.k === "CU" ? ["Habana"] : x.k === "CL" ? ["Santiago de Chile"] : x.k === "MX" ? ["Mexico City", "Mexico by", "CDMX"] : x.k === "GT" ? ["Guatemala City"] : x.k === "PA" ? ["Panama City"] : x.k === "CO" ? ["Santafé de Bogotá", "Bogotá D. C."] : [])])], hint: x.nh !== x.h ? `På norsk skriver vi ${x.nh}.`.replace(/skriver vi .*/, `begynner navnet på «${x.nh[0]}».`) : `Navnet begynner på «${x.h[0]}» og ${x.h.includes(" ") ? `består av ${x.h.split(" ").length === 2 ? "to" : "flere"} ord` : `har ${x.h.length} bokstaver`}.`, losning: `<${x.h}>${x.nh !== x.h ? `, ${x.nh} på norsk` : ""}. ${x.fakta}` }; },
  flagg: (r, n) => { const k = r.av(n < 2 ? FLAGG.filter(y => LETT.includes(y)) : FLAGG), x = LA.find(y => y.k === k); return { type: "valg", sp: "Hvilket land har dette flagget?", fig: F.flagg(k, { b: 170, alt: "Et flagg" }), svar: `<${x.s}>`, feil: r.trekk(LA.filter(y => y !== x && !(["CO", "VE", "EC"].includes(k) && y.k === "EC") && !(k === "HN" && ["SV", "NI"].includes(y.k))), 3).map(y => `<${y.s}>`), losning: `Det er flagget til <${x.s}>. ${x.fakta}` }; },
  fakta: (r, n) => { const x = r.av(lv(n)); return { type: "valg", sp: `Hvilket land er dette? ${x.fakta}`, svar: `<${x.s}>`, feil: r.trekk(lv(Math.max(n, 2)).filter(y => y !== x), 3).map(y => `<${y.s}>`), losning: `Det er <${x.s}>, ${lnb(x)} på norsk.` }; },
  region: (r, n) => { const a = r.trekk(lv(Math.max(n, 2)).filter(x => x.kart === "soramerika"), 3), b = r.trekk(lv(Math.max(n, 2)).filter(x => x.kart === "mellomamerika"), 3); return { type: "sorter", sp: "Hvor ligger landene?", kurver: ["Sør-Amerika", "Mexico, Mellom-Amerika og Karibia"], ting: r.bland([...a.map(x => [`<${x.s}>`, 0]), ...b.map(x => [`<${x.s}>`, 1])]), losning: `Sør-Amerika: <${a.map(x => x.s).join(", ")}>. Lenger nord: <${b.map(x => x.s).join(", ")}>.` }; },
  nabo: (r, n) => { const x = r.av(LA.filter(y => y.kart === "soramerika")), na = LA.filter(y => LAND[x.k].naboer.includes(y.k)), ikke = LA.filter(y => y.kart === "soramerika" && y !== x && !na.includes(y)); if (na.length < 2 || ikke.length < 1) return GEO.hoved(r, n); return { type: "flervalg", sp: `Hvilke av landene grenser til <${x.s}>?`, fig: kartet(x), riktige: r.trekk(na, Math.min(3, na.length)).map(y => `<${y.s}>`), feil: r.trekk(ikke, Math.min(2, ikke.length)).map(y => `<${y.s}>`), losning: `<${x.s}> grenser til ${LAND[x.k].naboer.map(k => LAND[k] ? LAND[k].navn : "").filter(Boolean).join(", ").replace(/, ([^,]+)$/, " og $1")}.` }; }
};
FIGUR.reyes = () => F.bilde("es-reyes"); FIGUR.pinata = () => F.bilde("es-pinata"); FIGUR.flamenco = () => F.bilde("es-flamenco"); FIGUR.tango = () => F.bilde("es-tango"); FIGUR.machu = () => F.bilde("es-machu"); FIGUR.chichen = () => F.bilde("es-chichen"); FIGUR.andes = () => F.bilde("es-andes"); FIGUR.habana = () => F.bilde("es-habana"); FIGUR.alhambra = () => F.bilde("es-alhambra"); FIGUR.sagrada = () => F.bilde("es-sagrada");
const LANDSP = sp(`23N Dansen på bildet oppsto i havnestrøkene i Buenos Aires og Montevideo på 1800-tallet. Hva heter den? | Tango | Flamenco | Salsa | Vals || <El tango> hører til både Argentina og Uruguay. Instrumentet heter <bandoneón>, et slags trekkspill. || || tango
12N I hvor mange selvstendige land er spansk offisielt språk? | 20 | 5 | 12 | 45 || 18 i Amerika, Spania i Europa og Ekvatorial-Guinea i Afrika. I tillegg kommer Puerto Rico, som hører til USA.
12N I hvilket land bor det flest som snakker spansk? | Mexico | Spania | Argentina | Colombia || Mexico har mer enn 120 millioner innbyggere. Spania har rundt 50 millioner (2026).
12N Hvilket land i Sør-Amerika har portugisisk som hovedspråk? | Brasil | Chile | Peru | Colombia || Brasil var portugisisk koloni. De fleste nabolandene var spanske.
12N Bildet viser en gammel inkaby. Hvilket land ligger den i? | Peru | Spania | Cuba | Mexico || Machu Picchu ble bygd av inkaene på 1400-tallet. || || machu
23N Bildet viser en pyramide som mayaene bygde. Hvilket land ligger den i? | Mexico | Peru | Argentina | Spania || Chichén Itzá ligger på Yucatán-halvøya i Mexico. || || chichen
12N Hvilken by er dette, med gamle amerikanske biler langs sjøen? | Havanna på Cuba | Madrid i Spania | Lima i Peru | Bogotá i Colombia || Strandpromenaden i Havanna heter <el Malecón>. || || habana
23N Fjellkjeden på bildet går gjennom hele den vestlige delen av Sør-Amerika. Hva heter den? | Andes | Alpene | Pyreneene | Rocky Mountains || Andes, <los Andes>, går gjennom sju land, fra Venezuela til Chile og Argentina. || || andes
23N Hvorfor snakker så mange i Amerika spansk? | Spania koloniserte store områder fra slutten av 1400-tallet | Mange turister fra Spania ble værende | Landene valgte det mest talte språket i verden || Kolonitiden varte i rundt 300 år. Millioner av urfolk døde av sykdom, krig og tvangsarbeid, og mange språk forsvant. Andre lever fortsatt.
34F Hvilke av språkene ble snakket i Amerika før spanjolene kom, og snakkes fortsatt? | quechua ; guaraní ; nahuatl | latin ; portugisisk || Quechua i Andes, guaraní i Paraguay, nahuatl i Mexico.
34N I hvilket land er spansk og <guaraní> de offisielle språkene? | Paraguay | Mexico | Cuba | Costa Rica || Mange i Paraguay bruker begge til daglig, også folk uten urfolksbakgrunn.
34P Hva betyr navnene? | Costa Rica = rik kyst / Ecuador = ekvator / El Salvador = Frelseren / Puerto Rico = rik havn || Flere steder fikk navn av spanjolene.
34P Hvor bor vennene våre? | Lucía = España / Mateo = México / Camila = Colombia / Thiago = Argentina || Sevilla, Mexico by, Bogotá og Buenos Aires.
34F Hvilke land har ikke kyst? | Bolivia ; Paraguay | Perú ; Ecuador ; Uruguay || Bolivia og Paraguay er de eneste landene i Sør-Amerika uten kyst.
45N Omtrent hvor mange i verden har spansk som morsmål? | 500 millioner | 50 millioner | 150 millioner | 3 milliarder || Rundt 520 millioner ifølge Instituto Cervantes (2025). Mandarin har klart flere.
45N Puerto Rico er ikke med på lista over land. Hvorfor? | Det hører til USA, men har spansk som offisielt språk | De snakker bare engelsk der | Det er en by på Cuba || Puerto Rico har eget styre og både spansk og engelsk som offisielle språk.
45N Bolivia har to byer som begge kalles hovedstad. Hvilke? | Sucre og La Paz | Lima og Cusco | Quito og Guayaquil | Asunción og Potosí || Sucre er hovedstad i grunnloven. Regjeringen og nasjonalforsamlingen holder til i La Paz.
45R Sett byene i rekkefølge fra nord til sør. | Ciudad de México / Bogotá / Lima / Buenos Aires || Mexico by ligger lengst nord og Buenos Aires lengst sør.
45N Et <jugo de naranja>, en <celular> og en <computadora>. Hvor er du sannsynligvis? | I Latin-Amerika | I Spania | I Portugal || I Spania ville du hørt <zumo, móvil> og <ordenador>. Begge deler er riktig spansk.
5T Svar på spansk med hel setning: <¿Cuál es la capital de Perú?> | La capital de Perú es Lima. / Es Lima. / La capital del Perú es Lima. / Lima es la capital de Perú. / Lima es la capital del Perú. || <La capital> er hovedstaden.
5T Skriv på spansk: Bogotá ligger i Colombia. | Bogotá está en Colombia. / Bogotá es una ciudad de Colombia. / La ciudad de Bogotá está en Colombia. || Steder «er» et sted med <estar>: <está en>.
5N Spansk er ikke offisielt språk i USA. Omtrent hvor mange der snakker likevel spansk hjemme? | Over 40 millioner | Rundt 400 000 | Omtrent 4 millioner | Ingen vet det || Rundt 45 millioner (2024). Det er flere enn i de fleste landene der spansk er offisielt språk.`);
const sorSp = ["AR", "BO", "CL", "CO", "EC", "PE", "PY", "UY", "VE"];
ferd({ id: "es8-land", kap: "Der de snakker spansk", navn: "Land og hovedsteder", ikon: "🌎", om: "Tjue land på tre kontinenter.",
  forklar: () => [
    { t: "Spansk er offisielt språk i 20 land. Ett ligger i Europa, ett i Afrika og resten i Amerika.", f: F.kart("verden", { farg: Object.fromEntries(LKODE.map(k => [k, "oransje"])), alt: "Verdenskart der de spansktalende landene er farget" }) },
    { t: "I Sør-Amerika snakker ni land spansk. Det store landet i øst, Brasil, snakker portugisisk.", f: F.kart("soramerika", { farg: Object.fromEntries(sorSp.map(k => [k, "oransje"])), navn: sorSp.filter(k => !["UY", "EC"].includes(k)), alt: "Kart over Sør-Amerika med de spansktalende landene farget" }) },
    { t: "Lenger nord ligger Mexico, seks land i Mellom-Amerika og to øyland i Karibia: Cuba og Den dominikanske republikk.", f: F.kart("mellomamerika", { farg: Object.fromEntries(["MX", "GT", "SV", "HN", "NI", "CR", "PA", "CU", "DO"].map(k => [k, "oransje"])), navn: ["MX", "CU", "HN", "NI"], alt: "Kart over Mellom-Amerika og Karibia med de spansktalende landene farget" }) },
    { t: "Språket kom med spanske erobrere fra 1492 og utover. Det var en voldsom tid for dem som bodde der fra før. Likevel lever hundrevis av urfolksspråk, som <quechua>, <guaraní> og <náhuatl>.", f: F.bilde("es-machu") },
    { t: "Seks navn å begynne med.", f: tab([["Land", "Hovedstad"], ...["ES", "MX", "CO", "PE", "AR", "CL"].map(k => { const x = LA.find(y => y.k === k); return [`<${x.s}>`, `<${x.h}>`]; })]) }
  ], oppgave: grader([[GEO.finn, GEO.hvilket, GEO.flagg, GEO.hoved, av(LANDSP)], [GEO.finn, GEO.hvilket, GEO.flagg, GEO.hoved, GEO.region, av(LANDSP)], [GEO.finn, GEO.hvilket, GEO.hovedPar, GEO.hoved, GEO.fakta, av(LANDSP)], [GEO.finn, GEO.hovedSk, GEO.hovedPar, GEO.region, GEO.nabo, av(LANDSP)], [GEO.finn, GEO.hovedSk, GEO.hovedSk, GEO.nabo, av(LANDSP), av(LANDSP)]]),
  rask: (r, n) => { const x = r.av(hovedV(Math.max(n, 2))), a = r.trekk(hovedV(Math.max(n, 2)).filter(y => y !== x), 3); return { q: `Hovedstaden i <${x.s}>`, svar: `<${x.h}>`, feil: a.map(y => `<${y.h}>`) }; } });

/* ---------- Spania ---------- */
const BY = [["Madrid", 40.42, -3.7, "hovedstaden, midt i landet"], ["Barcelona", 41.39, 2.17, "storby ved Middelhavet, nordøst i landet"], ["Valencia", 39.47, -.38, "byen på østkysten som er kjent for paella og Las Fallas"], ["Sevilla", 37.39, -5.98, "den største byen i Andalucía, sørvest i landet"], ["Bilbao", 43.26, -2.93, "den største byen i Baskerland, helt nord"], ["Granada", 37.18, -3.6, "byen med Alhambra, ved fjellene i sør"], ["Santiago de Compostela", 42.88, -8.54, "målet for pilegrimer, helt i nordvest"], ["Málaga", 36.72, -4.42, "havneby ved Middelhavet, helt i sør"], ["Pamplona", 42.82, -1.64, "byen i Navarra, i nord, med San Fermín-festen"]], UTS = [35.5, -10, 44.2, 5];
const SPK = {
  by: (r, n) => { const x = r.av(BY.slice(0, n < 3 ? 5 : 9)), l = [x]; for (const y of r.bland(BY.slice(0, n < 3 ? 5 : 9))) if (l.length < 5 && l.every(z => Math.hypot(z[1] - y[1], z[2] - y[2]) > 1.7)) l.push(y); return { type: "kart", kart: "europa", utsnitt: UTS, punkt: r.bland(l.map(y => y.slice(0, 3))), sp: `Hvor ligger <${x[0]}>? Trykk på punktet på kartet.`, svar: x[0], losning: `<${x[0]}> er ${x[3]}.` }; },
  hva: (r, n) => { const x = r.av(BY.slice(0, n < 3 ? 6 : 9)); return { type: "valg", sp: `Hvilken by er dette? ${stor(x[3])}.`, svar: `<${x[0]}>`, feil: r.trekk(BY.filter(y => y !== x), 3).map(y => `<${y[0]}>`), losning: `<${x[0]}> er ${x[3]}.` }; },
  punkt: (r, n) => { const x = r.av(BY.slice(0, n < 3 ? 5 : 9)); return { type: "valg", sp: "Hvilken by er merket på kartet?", fig: F.kart("europa", { farg: { ES: "gul" }, utsnitt: UTS, punkt: [["?", x[1], x[2], "rod"]], alt: "Kart over Spania med ett punkt" }), svar: `<${x[0]}>`, feil: r.trekk(BY.filter(y => y !== x && Math.hypot(x[1] - y[1], x[2] - y[2]) > 1.7), 3).map(y => `<${y[0]}>`), losning: `Det er <${x[0]}>, ${x[3]}.` }; }
};
const SPASP = sp(`12N Musikken og dansen på bildet kommer fra Andalucía, og mange av de store artistene har vært romfolk. Hva heter den? | Flamenco | Tango | Salsa | Polka || <El flamenco> er sang, gitar, dans og taktfast klapping. || || flamenco
12N Hva heter hovedstaden i Spania? | Madrid | Barcelona | Sevilla | Valencia || Madrid ligger nesten midt i landet og har rundt 3,5 millioner innbyggere (2026).
12F Hvilke land grenser til Spania på fastlandet i Europa? | Portugal ; Frankrike ; Andorra | Italia ; Hellas || Mot Frankrike går grensen i fjellene Pyreneene. Lille Andorra ligger midt i dem.
12N Hva heter øygruppen i Middelhavet, med Mallorca og Ibiza? | Balearene | Kanariøyene | Kykladene | Azorene || <Las Islas Baleares>: Mallorca, Menorca, Ibiza og Formentera.
12N Hva heter øygruppen vest for Afrika, med Tenerife og Gran Canaria? | Kanariøyene | Balearene | Kapp Verde | Maldivene || <Las Islas Canarias> ligger omtrent 100 km fra Afrika og rundt 1000 km fra det spanske fastlandet.
12N Palasset på bildet ble bygd av muslimske herskere i Granada. Hva heter det? | Alhambra | Sagrada Família | Prado | Camp Nou || Muslimske riker styrte deler av Spania i nesten 800 år, fram til 1492. || || alhambra
12N Denne kirken i Barcelona har vært under bygging siden 1882. Hva heter den? | Sagrada Família | Alhambra | Notre-Dame | Santiago-katedralen || Arkitekten Antoni Gaudí jobbet med den til han døde i 1926. || || sagrada
12F Hvilke farger er det i det spanske flagget? | rødt ; gult | grønt ; blått || To røde striper og en bred, gul stripe i midten, med riksvåpenet på.
23N Hvor mange bor det i Spania? | Nesten 50 millioner | Rundt 10 millioner | Over 100 millioner | Omtrent 25 millioner || Rundt 49,6 millioner i 2026, omtrent ni ganger så mange som i Norge.
23F Hvilke språk er offisielle i deler av Spania, i tillegg til spansk? | katalansk ; baskisk ; galisisk | portugisisk ; italiensk || <El catalán, el euskera, el gallego>. I Valencia kalles språket <valenciano>. I Arandalen i Catalonia er også oksitansk (<aranés>) offisielt.
23P Hvor snakkes språkene? | catalán = Catalonia / gallego = Galicia / euskera = Baskerland || Barnehager, skoler, skilt og TV bruker disse språkene ved siden av spansk.
23C Hvilken øygruppe? | Balearene: Mallorca ; Ibiza ; Menorca / Kanariøyene: Tenerife ; Gran Canaria ; Lanzarote || Balearene ligger i Middelhavet, Kanariøyene i Atlanterhavet.
34N Hva er spesielt med baskisk, <el euskera>? | Det er ikke i slekt med noe annet kjent språk | Det er en dialekt av spansk | Det er i slekt med norsk | Det skrives med arabiske bokstaver || Spansk, katalansk og galisisk kommer fra latin. Hvor baskisk kommer fra, vet ingen sikkert.
34N Hva heter det høyeste fjellet i Spania? | Teide på Tenerife | Mulhacén ved Granada | Aneto i Pyreneene | Montserrat ved Barcelona || Teide er en vulkan på 3715 meter. Mulhacén er høyest på fastlandet.
34N Hva heter halvøya der Spania og Portugal ligger? | Den iberiske halvøy | Balkan | Den arabiske halvøy | Krim || <La península ibérica>. Spania tar det meste av den.
34N Klokka er 15 i Madrid. Hva er klokka på Tenerife? | 14 | 15 | 16 | 12 || Kanariøyene ligger én time etter. På radioen i Spania sier de ofte <una hora menos en Canarias>.
34N Hvor stort er Spania sammenliknet med Fastlands-Norge? | Større, omtrent halvannen gang | Omtrent like stort | Halvparten så stort | Ti ganger så stort || Spania er rundt 506 000 km². Fastlands-Norge er rundt 324 000 km².
34F Hva er typisk for klimaet i Spania? | regn og mye grønt i nord ; varme, tørre somre i sør ; kalde vintre midt i landet | snø hele året ved Middelhavet || Landet er stort og har høye fjell. Det kan være 40 grader i Sevilla og 22 i Bilbao samme dag.
45N Hva er en <comunidad autónoma>? | En region med eget parlament | Et slott som eies av kongefamilien | En by uten biler | En klubb for katalanere || Spania har 17 slike regioner og to selvstyrte byer, Ceuta og Melilla, på kysten av Nord-Afrika.
45N Noen i Catalonia vil at regionen skal bli et eget land, andre vil ikke. Hvordan er situasjonen i dag? | Catalonia er en del av Spania, med eget parlament | Catalonia er et selvstendig land | Catalonia hører til Frankrike || Folk er uenige, også innad i Catalonia. I en samtale er det lurt å spørre og lytte heller enn å anta.
45P Koble regionen til en by der. | Andalucía = Sevilla / Cataluña = Barcelona / País Vasco = Bilbao / Galicia = Santiago de Compostela || Alle fire er selvstyrte regioner.
45N Mange spanske ord begynner på al-, som <almohada, algodón> og <alfombra>. Hvorfor? | Mange kommer fra arabisk | De kommer fra norsk | De er forkortelser | De er nye ord fra engelsk || <Almohada> er pute, <algodón> bomull og <alfombra> teppe. <Al> er arabisk for «den, det». Arabisk ble snakket på halvøya i mange hundre år.
45N Mange butikker i små byer holder stengt mellom klokka 14 og 17. Hva gjør folk da? | Spiser dagens største måltid | Sover i tre timer, både store og små | Går på skolen eller tar kveldskurs || <La comida> er hovedmåltidet. En kort hvil heter <la siesta>, men de fleste i arbeid tar den ikke til daglig.
5T Skriv på spansk: Sevilla ligger i sør. (i sør = en el sur) | Sevilla está en el sur. / Sevilla está en el sur de España. / Sevilla está al sur. || <Está> om hvor noe er.
5T Skriv på spansk: I Barcelona snakker de katalansk og spansk. (katalansk = catalán) | En Barcelona hablan catalán y español. / En Barcelona la gente habla catalán y español. / En Barcelona se habla catalán y español. / En Barcelona hablan español y catalán. / Hablan catalán y español en Barcelona. / En Barcelona se habla español y catalán. / En Barcelona hablan catalán y castellano. / En Barcelona ellos hablan catalán y español. || Spansk kalles også <castellano>.
5N Hvorfor kaller mange spansk for <castellano>? | Språket oppsto i Castilla | Det er et annet språk enn spansk | Det brukes bare i gamle slott || Castilla var et kongerike nord og midt i landet. Begge navnene er riktige. I regioner med flere språk er <castellano> ofte det vanligste.
5R Sett byene i rekkefølge fra nord til sør. | Bilbao / Madrid / Granada / Málaga || Bilbao ligger ved Atlanterhavet i nord, Málaga ved Middelhavet i sør.`);
ferd({ id: "es8-spania", kap: "Der de snakker spansk", navn: "Spania", ikon: "🏰", om: "Byene, øyene og de fire språkene.",
  forklar: () => [
    { t: "Spania ligger på Den iberiske halvøy sammen med Portugal. Hovedstaden Madrid ligger nesten midt i landet.", f: F.kart("europa", { farg: { ES: "gul" }, utsnitt: UTS, punkt: [["Madrid", 40.42, -3.7, "rod"], ["Barcelona", 41.39, 2.17], ["Valencia", 39.47, -.38], ["Sevilla", 37.39, -5.98], ["Bilbao", 43.26, -2.93]], alt: "Kart over Spania med Madrid, Barcelona, Valencia, Sevilla og Bilbao" }) },
    { t: "To øygrupper hører til landet: **Balearene** i Middelhavet (Mallorca, Menorca, Ibiza) og **Kanariøyene** i Atlanterhavet, utenfor Afrika (Tenerife, Gran Canaria). På Kanariøyene er klokka én time etter Madrid." },
    { t: "Det snakkes flere språk i Spania. Slik sier de «god morgen» og «takk».", f: tab([["Språk", "God morgen", "Takk"], ["spansk (<castellano>)", "<buenos días>", "<gracias>"], ["katalansk", "bon dia", "gràcies"], ["galisisk", "bos días", "grazas"], ["baskisk", "egun on", "eskerrik asko"]]) },
    { t: "Muslimske riker styrte deler av halvøya i nesten 800 år. Alhambra i Granada er fra den tiden, og det er også mange arabiske ord i spansk: <azúcar, aceite, almohada>.", f: F.bilde("es-alhambra") },
    { t: "I Barcelona står Sagrada Família, tegnet av Antoni Gaudí. Den har vært under bygging siden 1882.", f: F.bilde("es-sagrada") }
  ], oppgave: grader([[SPK.by, SPK.hva, SPK.punkt, av(SPASP), av(SPASP)], [SPK.by, SPK.hva, SPK.punkt, av(SPASP), av(SPASP)], [SPK.by, SPK.hva, SPK.punkt, av(SPASP), av(SPASP)], [SPK.by, SPK.punkt, SPK.hva, av(SPASP), av(SPASP)], [SPK.by, SPK.punkt, av(SPASP), av(SPASP), av(SPASP)]]),
  rask: (r, n) => { const x = r.av(BY), a = r.trekk(BY.filter(y => y !== x), 3); return { q: stor(x[3]), svar: `<${x[0]}>`, feil: a.map(y => `<${y[0]}>`) }; } });

/* ---------- Fester ---------- */
const storT = t => /^\d/.test(t) ? t : stor(t);
const FEST = L(`Nochebuena|julaften, 24. desember|desember|Familien spiser et stort måltid sammen om kvelden.
Navidad|juledag, 25. desember|desember|<¡Feliz Navidad!> betyr god jul.
Nochevieja|nyttårsaften, 31. desember|desember|I Spania spiser mange tolv druer til de tolv klokkeslagene.
los Reyes Magos|6. januar|januar|I Spania kommer de tre kongene med gaver natt til 6. januar.
las Fallas|15.–19. mars i Valencia|mars|Store figurer av papp og tre brennes den siste natta.
Semana Santa|uka før påske|mars eller april|Lange prosesjoner går gjennom gatene.
San Juan|natt til 24. juni|juni|I Spania tenner mange bål, ofte på stranda.
San Fermín|6.–14. juli i Pamplona|juli|Kjent for okseløpet, som mange er imot.
la Tomatina|den siste onsdagen i august i Buñol|august|Tusenvis kaster modne tomater på hverandre.
Día de Muertos|1. og 2. november i Mexico|november|Familier minnes sine døde med blomster, mat og lys.`).map(x => { const [s, naar, mnd, hva] = del(x); return { s, naar, mnd, hva }; });
const fev = n => FEST.slice(0).filter(x => n > 2 || !["San Juan", "Semana Santa", "la Tomatina"].includes(x.s)), FES = {
  naar: (r, n) => { const x = r.av(fev(n)), a = r.trekk(FEST.filter(y => y !== x), 3); return { type: "valg", sp: `Når feires <${x.s}>?`, svar: storT(x.naar), feil: a.map(y => storT(y.naar)), losning: `<${stor(x.s)}>: ${x.naar}. ${x.hva}` }; },
  hva: (r, n) => { const x = r.av(fev(n)), a = r.trekk(FEST.filter(y => y !== x), 3); return { type: "valg", sp: `Hvilken fest er dette? ${x.hva}`, svar: `<${stor(x.s)}>`, feil: a.map(y => `<${stor(y.s)}>`), losning: `Det er <${x.s}>, ${x.naar}.` }; },
  par: (r, n) => { const l = r.trekk(fev(n).filter(x => x.s !== "Navidad"), 4); return { type: "par", sp: "Koble festen til det som skjer.", par: l.map(x => [`<${stor(x.s)}>`, x.hva]), losning: l.map(x => ({ t: `<${stor(x.s)}>: ${x.naar}.` })) }; },
  rekke: r => { const O = ["los Reyes Magos", "las Fallas", "San Juan", "San Fermín", "la Tomatina", "Día de Muertos", "Nochebuena", "Nochevieja"], l = O.map((_, i) => i), v = r.trekk(l, 4).sort((a, b) => a - b).map(i => FEST.find(y => y.s === O[i])); return { type: "rekke", ...ES, sp: "Sett festene i rekkefølge gjennom året, fra januar til desember.", svar: v.map(x => stor(x.s)), losning: v.map(x => ({ t: `<${stor(x.s)}>: ${x.naar}.` })) }; }
};
const FESP = sp(`12N Hva betyr <¡Feliz Navidad!>? | God jul! | Godt nytt år! | Gratulerer med dagen! | God påske! || Godt nytt år er <¡Feliz Año Nuevo!>, og gratulerer med dagen er <¡Feliz cumpleaños!>
12P Hva sier du? | ¡Feliz Navidad! = i jula / ¡Feliz Año Nuevo! = 1. januar / ¡Feliz cumpleaños! = i bursdagen / ¡Buen viaje! = før en reise || <Feliz> er «lykkelig, glad».
12N Hva gjør mange i Spania ved midnatt på nyttårsaften? | Spiser tolv druer | Hopper i havet | Brenner juletreet | Kaster tomater || Én drue for hvert klokkeslag, <las doce uvas>. Det skal gi hell i alle de tolv månedene.
12N På bildet kjører de gjennom gatene 5. januar og kaster godteri. Hvem er de? | De hellige tre konger | Borgermesteren og familien | Tre skuespillere fra Madrid | Julenissene || <Los Reyes Magos>: Melchor, Gaspar og Baltasar. De kommer med gaver til barna om natta. Mange familier får også besøk av <Papá Noel>. || || reyes
23N Hva får de som ikke har vært snille, ifølge tradisjonen i Spania? | Kull | Poteter | Ingenting | Druer || I dag er kullet, <el carbón>, laget av sukker.
23N Hva er <el roscón de Reyes>? | En rund kake med en figur inni | En gullfarget hatt med tre tagger | Et tog med konger på kameler | En julesang || Den spises 6. januar. Den som finner figuren, får ofte en papirkrone.
23N Hva er <Día de Muertos> i Mexico først og fremst? | En dag for å minnes de døde | Den meksikanske utgaven av Halloween | En dag for skrekkfilmer | En sørgedag uten mat || Mange venter at de døde kommer på besøk. Derfor er stemningen både varm og høytidelig.
23F Hva finner du på et alter, <una ofrenda>, til <Día de Muertos>? | bilder av de døde ; lys ; oransje blomster ; mat de likte | juletre ; tolv druer || Blomstene heter <cempasúchil>. Fargen og lukten skal vise de døde veien hjem.
34N <Día de Muertos> bygger på to tradisjoner. Hvilke? | Urfolks skikker og katolske helligdager | Amerikansk Halloween og karneval | Spansk nyttår og norsk jul || Datoene faller sammen med de katolske dagene for helgener og døde. Festen står på UNESCOs liste over immateriell kulturarv.
23P Hvilken by eller hvilket land hører festen til? | Las Fallas = Valencia / San Fermín = Pamplona / La Tomatina = Buñol / Día de Muertos = México || Tre spanske steder og ett land.
34R Hva skjer under <Las Fallas>? Sett i rekkefølge. | Kunstnere bygger figurer i månedsvis / Figurene settes opp i gatene / Folk går rundt og ser på dem i flere dager / Figurene brennes den siste natta || Den siste natta, 19. mars, kalles <la cremà>. Figurene lager ofte narr av kjente folk.
34N Hva skjer med figurene under <Las Fallas>? | Nesten alle brennes | De selges til turistene | De kastes i havet | De sendes til Madrid || Publikum stemmer på forhånd fram en stor og en liten figur som skal reddes. De kalles <ninot indultat> og havner på museum.
34F Hva kjennetegner påskeuka, <Semana Santa>, i Sevilla? | prosesjoner som varer i timevis ; store bårer med figurer ; musikk og trommer | påskekrim ; skirenn || Bårene, <los pasos>, kan veie over tusen kilo og bæres av titalls mennesker.
34N <San Fermín> er omstridt. Hvorfor? | Oksene blir drept i arenaen samme dag | Festen er bare for turister | Musikken er for høy | Det er forbudt å kle seg i hvitt || Dyrevernere demonstrerer hvert år, og mennesker blir skadet i løpet. Andre mener festen er en viktig tradisjon. Selve okseløpet er bare en liten del av programmet.
45N Hva mener folk i Spania om tyrefekting? | De er svært uenige | Alle er for | Alle er imot | Ingen bryr seg || Noen ser det som kultur, andre som dyreplageri. Regionene har ulike regler, og på Kanariøyene har det ikke vært tyrefekting siden 1980-årene.
45N 28. desember lurer folk i Spania og Latin-Amerika hverandre. Hva likner det på? | 1. april | Halloween | 17. mai | Fastelavn || Dagen heter <el Día de los Santos Inocentes>. En spøk kalles <una inocentada>.
45N I Mexico går folk fra hus til hus 16.–24. desember og synger om å få komme inn. Hva heter skikken? | <Las Posadas> | <Las Fallas> | <La Tomatina> | <Los Reyes> || <Una posada> er et herberge. Sangene handler om Maria og Josef som leter etter et sted å sove.
45N Hva er <una quinceañera>? | Ei jente som fyller 15 år | En femten år gammel vin | En sang med 15 vers | En fest 15. mai || Mange feirer dagen med en stor fest, <la fiesta de quince años>, i Mexico og andre land i Latin-Amerika. <Quince> er femten.
34N Bildet viser en bursdagslek med <una piñata>. Hva er det? | En figur full av godteri som man slår i stykker | En kake med stearinlys | En hatt til karneval | Et musikkinstrument || Den som slår, har bind for øynene. Den er vanlig på bursdager i Mexico og andre land. || || pinata
45T Skriv på spansk: Gratulerer med dagen, Mateo! | ¡Feliz cumpleaños, Mateo! / Feliz cumpleaños Mateo / ¡Mateo, feliz cumpleaños! / ¡Felicidades, Mateo! / ¡Muchas felicidades, Mateo! || <Cumpleaños> skrives i ett ord og slutter alltid på -s.
45T Skriv på spansk: Godt nytt år! | ¡Feliz Año Nuevo! / ¡Feliz año nuevo! / ¡Feliz año! / ¡Próspero Año Nuevo! || Pass på ñ-en: <ano> uten strek betyr noe helt annet.
5T Skriv på spansk: Vi spiser tolv druer. (druer = uvas) | Comemos doce uvas. / Tomamos doce uvas. / Nosotros comemos doce uvas. / Nosotras comemos doce uvas. || <Comemos> er vi-formen av <comer>.
5T Svar på spansk: <¿Cuándo es Nochebuena?> | El 24 de diciembre. / El veinticuatro de diciembre. / Es el 24 de diciembre. / Es el veinticuatro de diciembre. / Nochebuena es el 24 de diciembre. / Nochebuena es el veinticuatro de diciembre. / 24 de diciembre || Dato sies med <el … de …>.
5G Skriv ordene som mangler om jula i Spania. | En Nochevieja comemos [doce] uvas. El seis de [enero] es el día de los [Reyes]. | ;;reyes/Reyes Magos/reyes magos || På nyttårsaften spiser vi tolv druer. Sjette januar er dagen til kongene.`);
const MUO = ord(`la vela | stearinlys | Hay una [vela]. | Det er et stearinlys der.
la foto|la fotografía | bilde | La [foto] es de mi abuelo. | Bildet er av bestefaren min.
la calavera | hodeskalle | La [calavera] es de azúcar. | Hodeskallen er av sukker.
el pan de muerto | de dødes brød | El [pan de muerto] es dulce. | De dødes brød er søtt.
las flores | blomster | Las [flores] son naranjas. | Blomstene er oransje.
el papel picado | papir med utklipte mønstre | Hay [papel picado] de colores. | Det henger fargerikt papir med mønstre der.`), MU = BI("es-muertos", "papel foto vela calavera pan flores", MUO), MUN = { papel: "papiret med utklipte mønstre", foto: "bildet", vela: "stearinlyset", calavera: "hodeskallen", pan: "brødet", flores: "blomstene" };
const MUS = { norsk: (r, n) => { const o = MU.trykk(r, n); return { ...o, sp: `Dette er et alter til <Día de Muertos>. ${o.sp.replace(/\.$/, "")} (${MUN[o.svar]}).` }; }, sagt: MU.sagt(`345 flores | Son naranjas y muy bonitas. | De er oransje og veldig fine.
345 foto | Es de una persona de la familia. | Det er av en i familien.
345 pan | Comemos uno con un chocolate caliente. | Vi spiser et til en varm sjokolade.
345 calavera | Es de azúcar y es blanca. | Den er av sukker og er hvit.
345 papel | No es comida y tiene muchos colores. | Det er ikke mat, og det har mange farger.
45 vela | Por la noche, sin electricidad, necesito una. | Om natta, uten strøm, trenger jeg ett.`) };
const FETEKST = tekster(`#12 Lucía om jula
En Navidad como con mis abuelos, mis tíos y mis primos. El 31 de diciembre comemos doce uvas. El 5 de enero por la noche pongo mis zapatos en el balcón, y el día 6 hay regalos. Mi hermano Hugo tiene carbón cada año. ¡Es de azúcar!
* pongo = jeg setter ; los zapatos = skoene ; el balcón = balkongen ; los regalos = gavene ; el carbón = kullet
12N Når får Lucía gaver? | 6. januar | 31. desember | 24. desember | 1. januar || <El día 6 hay regalos>: gavene kommer med de tre kongene.
12N Hvor setter hun skoene? | På balkongen | Under juletreet | På kjøkkenet | Hos besteforeldrene || <Pongo mis zapatos en el balcón>.
12N Hva får Hugo hvert år? | Kull av sukker | Nye sko | Druer | Ingenting || <Carbón … de azúcar>. Kull er en spøk til dem som ikke har vært helt snille.
12f Hvem spiser hun med i jula? | besteforeldre ; onkler og tanter ; søskenbarn | naboer ; lærere || <Mis abuelos, mis tíos y mis primos>.
2T Hvor mange druer spiser de? Skriv tallet på spansk. | doce / doce uvas || <Doce uvas>, én for hvert klokkeslag.
#234 Thiago om jul i Buenos Aires
En Argentina es verano en diciembre. En Nochebuena hace mucho calor: a veces hay treinta grados. Cenamos en el jardín con toda la familia: carne fría, ensaladas y helado. A las doce hay fuegos artificiales. Papá Noel tiene un abrigo muy grueso. ¡Pobre!
* cenamos = vi spiser kveldsmat ; hace calor = det er varmt ; el verano = sommeren ; el abrigo = frakken ; grueso = tykk ; ¡pobre! = stakkar!
234N Hvilken årstid er det i Argentina i desember? | Sommer | Vinter | Høst | Vår || <Diciembre es verano>. Sør for ekvator er årstidene motsatt av våre.
234N Hvor spiser de? | I hagen | På stranda | På restaurant | På kjøkkenet || <Cenamos en el jardín>.
234N Hvorfor synes Thiago synd på Papá Noel? | Han har tykk frakk i varmen | Han må jobbe alene hele natta | Han får ikke is | Han er redd for raketter || <Un abrigo muy grueso> er en veldig tykk frakk.
234f Hva spiser de? | kaldt kjøtt ; salater ; is | suppe ; tolv druer || <Carne fría, ensaladas y helado>.
34T Hva skjer klokka tolv? Skriv det på spansk. | fuegos artificiales / hay fuegos artificiales / los fuegos artificiales / a las doce hay fuegos artificiales || <Fuegos artificiales>, ordrett «kunstige ilder», er fyrverkeri.
4N Hva betyr <a veces>? | av og til | aldri | alltid | i går || <A veces hay treinta grados>: av og til er det tretti grader.
#45 To meninger om San Fermín
Pablo: Me gusta San Fermín. Mi familia es de Pamplona y para nosotros es la mejor semana del año. Hay música, baile y comida en la calle.
Elena: A mí me gusta la música, pero no me gusta el encierro. Es peligroso para las personas y muy malo para los toros. Quiero una fiesta sin toros.
Pablo: Mi hermana piensa como tú. En casa hablamos mucho de eso.
* la mejor semana del año = årets beste uke ; el encierro = okseløpet ; los toros = oksene ; malo para = dårlig for ; piensa como = tenker som ; eso = det
45c Hvem mener hva? | Pablo: dette er årets beste uke ; familien er fra Pamplona / Elena: vil ha en fest uten okser ; løpet er farlig || Elena liker musikken, men ikke okseløpet, <el encierro>.
45N Hva er Pablo og Elena enige om? | At musikken er bra | At løpet er farlig | At festen bør avlyses | At oksene har det bra || <A mí me gusta la música>, sier Elena, og Pablo nevner musikken først.
45N Hva mener søsteren til Pablo? | Det samme som Elena | Det samme som Pablo | Ingenting | At musikken er dårlig || <Mi hermana piensa como tú>: hun tenker som deg.
45T Skriv på spansk hva Elena ønsker seg: En fest uten … | sin toros / una fiesta sin toros / fiesta sin toros / quiere una fiesta sin toros / toros || <Una fiesta sin toros>. <Sin> er «uten».
5N Elena sier at løpet er <peligroso para las personas>. Hva betyr <peligroso>? | farlig | dyrt | morsomt | gammelt || <Es peligroso para las personas>: det er farlig for menneskene.
#5 En invitasjon
¡Hola, Diego! El viernes es el cumpleaños de Hugo. ¡Once años! Hacemos una fiesta en el patio a las cinco y media. Hay una piñata con forma de dinosaurio, tarta de chocolate y demasiados niños. Necesito ayuda. Por favor, ven. Trae música y paciencia. Lucía
* el patio = bakgården ; con forma de = formet som ; la ayuda = hjelp ; ven = kom ; trae = ta med ; la paciencia = tålmodighet
5N Hvor gammel blir Hugo? | 11 | 10 | 12 | 8 || <¡Once años!>
5N Hvorfor vil Lucía at Diego skal komme? | Hun trenger hjelp | Han er god til å bake | Han har en piñata | Han er bestevennen til Hugo || <Necesito ayuda>: jeg trenger hjelp.
5f Hva skal Diego ta med? | musikk ; tålmodighet | kake ; en dinosaur || <Trae música y paciencia>.
5N Når begynner festen? | 17.30 | 16.30 | 17.05 | 18.30 || <A las cinco y media>.
5T Hva betyr <demasiados niños>? Skriv på norsk. | for mange barn / alt for mange barn / altfor mange barn || <Demasiados> er «for mange».
#345 Mateo om Día de Muertos
El 1 y el 2 de noviembre recordamos a nuestros muertos. En la sala hay una mesa con flores, velas, pan y fotos. En una foto está mi abuelo Ramón. Mi abuela pone su comida favorita: mole con pollo. También hay calaveras de azúcar con nuestros nombres. No es un día triste. Hablamos de mi abuelo, comemos y escuchamos su música.
* nuestros muertos = våre døde ; la sala = stua ; las velas = stearinlysene ; pone = setter fram ; las calaveras = hodeskallene ; nuestros nombres = navnene våre
345N Hvem er på bildet? | Bestefaren til Mateo | Den eldste broren til Mateo | En sanger | En nabo || <En una foto está mi abuelo Ramón>.
345N Hvordan er dagen for Mateo? | Ikke trist | Veldig trist | Kjedelig | Skummel || <No es un día triste>: de prater, spiser og hører på musikk.
345f Hva er på bordet? | blomster ; lys ; brød ; bilder | gaver ; druer || <Una mesa con flores, velas, pan y fotos>.
345N Hva er hodeskallene laget av? | Sukker | Papir | Stein | Tre || <Calaveras de azúcar>: hodeskaller av sukker.
45T Skriv på spansk: Hvilken mat setter bestemoren fram? | mole con pollo / mole / pollo / pollo con mole / el mole con pollo / pone mole con pollo / su comida favorita || <Mole con pollo> er kylling i en mørk saus, ofte med chili og litt kakao.
45N Hva betyr <recordamos>? Bruk sammenhengen. | Vi minnes | Vi glemmer | Vi begraver | Vi tegner || <Recordar> er «å huske, å minnes».`);
FETEKST.forEach(t => t.q.forEach(q => { if (/Skriv på norsk/.test(q.o.sp)) { delete q.o.sprak; q.o.haand = false; } }));
ferd({ id: "es8-fester", kap: "Der de snakker spansk", navn: "Fester og høytider", ikon: "🎆", om: "Tolv druer, tre konger og besøk av de døde.",
  forklar: () => [
    { t: "Jula i Spania varer til 6. januar.", f: tab([["Dag", "Navn", "Hva skjer"], ["24. desember", "<Nochebuena>", "middag med familien"], ["31. desember", "<Nochevieja>", "tolv druer ved midnatt"], ["6. januar", "<Reyes>", "gaver fra de tre kongene"]]) },
    { t: "I Mexico er **Día de Muertos** 1. og 2. november. Familier pynter et alter med bilder, lys, blomster og maten den døde likte. Det er ikke Halloween, selv om datoene ligger tett. Trykk på tingene, og hør hva de heter.", f: F.bilde("es-muertos", { utforsk: true }) },
    { t: "Mange fester hører til én by.", f: tab([["Fest", "Sted", "Når"], ["<Las Fallas>", "Valencia", "mars"], ["<San Fermín>", "Pamplona", "juli"], ["<La Tomatina>", "Buñol", "august"]]) },
    { t: "Noen tradisjoner er omstridt. I okseløpet i Pamplona blir folk skadet, og oksene drepes senere samme dag. Mange spanjoler er imot, andre vil beholde det." },
    { t: "Tre gratulasjoner du kan bruke med en gang.", f: tab([["Norsk", "Spansk"], ["God jul!", "<¡Feliz Navidad!>"], ["Godt nytt år!", "<¡Feliz Año Nuevo!>"], ["Gratulerer med dagen!", "<¡Feliz cumpleaños!>"]]) }
  ], oppgave: grader([[FES.naar, FES.hva, FES.par, MUS.norsk, av(FESP), av(FESP), lesing(FETEKST)], [FES.naar, FES.hva, FES.par, MU.hor, MU.spor, av(FESP), av(FESP), lesing(FETEKST)], [FES.naar, FES.hva, FES.rekke, MU.spor, MUS.sagt, av(FESP), av(FESP), lesing(FETEKST)], [FES.naar, FES.rekke, FES.par, MUS.sagt, av(FESP), av(FESP), lesing(FETEKST)], [FES.naar, FES.rekke, av(FESP), av(FESP), lesing(FETEKST)]]),
  rask: (r, n) => { const x = r.av(FEST), a = r.trekk(FEST.filter(y => y !== x), 3); return { q: `<${stor(x.s)}>`, svar: storT(x.naar), feil: a.map(y => storT(y.naar)) }; } });
}
