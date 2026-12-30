/* Spansk, 8. trinn (skole, fritid, mat og grammatikk). Formatet står i OPPSKRIFT.md, planen i plan/spansk-8.js og hjelperne i tegn/spansk.js. */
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

/* ============================================================ SKOLE OG FRITID ============================================================ */
const SKO = ord(`el instituto|la escuela|el colegio | skole|ungdomsskole | Voy al [instituto] en autobús. | Jeg tar buss til skolen.
la clase | klasse|time | Mi [clase] tiene veinticinco alumnos. | Klassen min har 25 elever.
el profesor | lærer (mann)|lærer | El [profesor] de música es simpático. | Musikklæreren er hyggelig.
la profesora | lærer (kvinne)|lærer | La [profesora] habla español. | Læreren snakker spansk.
el alumno|el estudiante | elev (gutt)|elev | Jonas es un buen [alumno]. | Jonas er en flink elev.
el libro | bok | El [libro] está en la mesa. | Boka ligger på bordet.
el cuaderno | skrivebok | Escribo en el [cuaderno]. | Jeg skriver i skriveboka.
el bolígrafo|el boli | penn|kulepenn | Escribo con un [bolígrafo] azul. | Jeg skriver med en blå penn.
el lápiz | blyant | Dibujo con un [lápiz]. | Jeg tegner med en blyant.
la goma | viskelær | ¿Tienes una [goma]? | Har du et viskelær?
la regla | linjal | La [regla] mide treinta centímetros. | Linjalen er tretti centimeter lang.
las tijeras | saks | Necesito unas [tijeras]. | Jeg trenger ei saks.
el estuche | pennal | El lápiz está en el [estuche]. | Blyanten ligger i pennalet.
la mochila | ryggsekk|skolesekk | Mi [mochila] es muy grande. | Ryggsekken min er veldig stor.
la mesa | bord|pult | La [mesa] es de madera. | Bordet er av tre.
la silla | stol | La [silla] es azul. | Stolen er blå.
la pizarra | tavle | La profesora escribe en la [pizarra]. | Læreren skriver på tavla.
el ordenador|la computadora | datamaskin|pc | Trabajo con el [ordenador]. | Jeg jobber med datamaskinen.
el papel | papir|ark | Necesito [papel] y un lápiz. | Jeg trenger papir og en blyant.
las matemáticas | matematikk|matte | Las [matemáticas] son difíciles. | Matematikk er vanskelig.
el noruego | norsk | Hoy tenemos [noruego] y español. | I dag har vi norsk og spansk.
el inglés | engelsk | La clase de [inglés] es a las nueve. | Engelsktimen er klokka ni.
la historia | historie | La [historia] es interesante. | Historie er interessant.
la geografía | geografi | En [geografía] estudiamos los países. | I geografi lærer vi om landene.
las ciencias naturales|las ciencias | naturfag | En [ciencias] hacemos experimentos. | I naturfag gjør vi forsøk.
la música | musikk | En [música] cantamos. | I musikk synger vi.
la educación física|la gimnasia | kroppsøving|gym | En [educación física] corremos mucho. | I kroppsøving løper vi mye.
el arte|la plástica | kunst|kunst og håndverk | En la clase de [arte] pintamos. | I kunsttimen maler vi.
la asignatura|la materia | fag | ¿Cuál es tu [asignatura] favorita? | Hva er favorittfaget ditt?
el horario | timeplan | Tengo un [horario] nuevo. | Jeg har en ny timeplan.
el recreo | friminutt | El [recreo] es a las once. | Friminuttet er klokka elleve.
los deberes|la tarea | lekser|lekse | Hoy tengo muchos [deberes]. | I dag har jeg mye lekser.
el examen | prøve | El [examen] es el viernes. | Prøven er på fredag.
la nota | karakter | Tengo una buena [nota] en inglés. | Jeg har en god karakter i engelsk.
fácil | lett | El ejercicio es [fácil]. | Oppgaven er lett.
difícil | vanskelig | El examen es [difícil]. | Prøven er vanskelig.
interesante | interessant | El libro es muy [interesante]. | Boka er veldig interessant.
aburrido|aburrida | kjedelig | El vídeo es un poco [aburrido]. | Videoen er litt kjedelig.`);
const KLASI = BI("es-clase", "pizarra mesa silla mochila libro cuaderno boligrafo lapiz regla tijeras reloj papelera estuche", [...SKO, ["el reloj", "klokke"], ["la papelera", "papirkurv|søppelbøtte"]]), KLASAGT = KLASI.sagt(`12 pizarra | La profesora escribe aquí. | Læreren skriver her.
12 silla | Es para sentarse. | Den er til å sitte på. | sentarse = å sette seg
123 reloj | Son las cuatro. | Klokka er fire.
23 mochila | Llevas los libros aquí. | Du har bøkene her. | llevas = du bærer ; aquí = her
234 regla | Mide treinta centímetros. | Den er tretti centimeter lang. | mide = måler ; treinta = tretti
234 tijeras | Son para cortar papel. | De er til å klippe papir med. | cortar = å klippe
234 estuche | Es pequeño y es para los lápices. | Det er lite og er til blyantene.
345 papelera | El papel viejo va aquí. | Det gamle papiret skal hit. | viejo = gammelt ; va aquí = skal hit
345 lapiz | Es para escribir y dibujar, pero no es un bolígrafo. | Den er til å skrive og tegne med, men er ikke en penn. | dibujar = å tegne
45 cuaderno | No es un libro, pero tiene hojas para escribir. | Det er ikke en bok, men har sider til å skrive på. | hojas = ark
45 libro | Tiene muchas páginas para leer. | Den har mange sider å lese. | páginas = sider ; leer = å lese`);
const PLAN8 = [["lunes", ["noruego", "matemáticas", "inglés", "música"]], ["martes", ["español", "historia", "educación física", "ciencias"]], ["miércoles", ["matemáticas", "arte", "noruego", "inglés"]], ["jueves", ["ciencias", "español", "geografía", "matemáticas"]], ["viernes", ["inglés", "noruego", "historia", "arte"]]], TIMER = ["8:30", "9:30", "11:00", "12:00"], FAGNB = { noruego: "norsk", "matemáticas": "matematikk", "inglés": "engelsk", "música": "musikk", "español": "spansk", historia: "historie", "educación física": "kroppsøving", ciencias: "naturfag", arte: "kunst", "geografía": "geografi" }, KLT = ["ocho y media", "nueve y media", "once", "doce"];
const MYK = { "matemáticas": "mate\u00admáticas", "educación física": "educa\u00adción física", "geografía": "geo\u00adgrafía", "miércoles": "miér\u00adcoles" }, myk = o => `{es:${MYK[o] || o}}`;   // myk bindestrek, så hele planen får plass
const timeplan = () => F.tabell([["", ...TIMER], ...PLAN8.map(d => [`**${myk(d[0])}**`, ...d[1].map(myk)])]).replace("<table", '<table style="-webkit-hyphens:manual;hyphens:manual"').replace(/<(t[dh])>/g, '<$1 style="padding:6px 4px">');
const TP = {
  naar: r => { const d = r.av(PLAN8), i = r.hel(0, 3), u = PLAN8.map(x => x[0]), f = d[1][i], riktige = PLAN8.filter(x => x[1].includes(f)).map(x => x[0]), feil = u.filter(x => !riktige.includes(x)); return riktige.length > 1 ? { type: "flervalg", ...ES, sp: `Se på timeplanen til Amina. <¿Qué días tiene ${f}?>`, fig: timeplan(), riktige, feil, losning: `${stor(FAGNB[f])} (<${f}>) står på <${riktige.join(" y ")}>.` } : { type: "valg", ...ES, sp: `Se på timeplanen til Amina. <¿Qué día tiene ${f}?>`, fig: timeplan(), svar: riktige[0], feil: feil.slice(0, 3), losning: `${stor(FAGNB[f])} (<${f}>) står på <${riktige[0]}>.` }; },
  hva: r => { const d = r.av(PLAN8), i = r.hel(0, 3); return { type: "valg", ...ES, sp: `Se på timeplanen til Amina. <¿Qué clase tiene el ${d[0]} a las ${KLT[i]}?>`, fig: timeplan(), svar: d[1][i], feil: r.trekk(Object.keys(FAGNB).filter(x => x !== d[1][i]), 3), losning: `<El ${d[0]} a las ${KLT[i]}> (${TIMER[i].replace(":", ".")}) har hun <${d[1][i]}>, altså ${FAGNB[d[1][i]]}.` }; },
  sant: r => { const d = r.av(PLAN8), i = r.hel(0, 3), f = d[1][i], ok = `El ${d[0]} tiene ${f} a las ${KLT[i]}.`, gal = [`El ${d[0]} tiene ${f} a las ${KLT[(i + 1) % 4]}.`, `El ${d[0]} tiene ${r.av(Object.keys(FAGNB).filter(x => !d[1].includes(x)))} a las ${KLT[i]}.`, (() => { const e2 = r.av(PLAN8.filter(x => x[1][i] !== f)); return `El ${e2[0]} tiene ${f} a las ${KLT[i]}.`; })()]; return { type: "valg", ...ES, sp: "Se på timeplanen til Amina. Hvilken setning stemmer?", fig: timeplan(), svar: ok, feil: gal, losning: `<${stor(d[0])}> klokka ${TIMER[i].replace(":", ".")} står det <${f}>.` }; },
  skriv: r => { const d = r.av(PLAN8), i = r.hel(0, 3), f = d[1][i], a = ["matemáticas", "ciencias"].includes(f) ? "las " : /a$/.test(f) ? "la " : "el "; return { type: "tekst", ...ES, sp: `Se på timeplanen til Amina, og skriv faget: <El ${d[0]} a las ${KLT[i]} tiene ____.>`, fig: timeplan(), svar: [f, a + f, "clase de " + f, `El ${d[0]} a las ${KLT[i]} tiene ${f}.`], losning: `<${stor(d[0])}> klokka ${TIMER[i].replace(":", ".")} er det <${f}>, altså ${FAGNB[f]}.` }; }
};
const SKOSET = setninger(`[Tengo|Tienes|Tiene] clase a las ocho. | Jeg har time klokka åtte. | ten | (tener) | = Yo tengo clase a las ocho. / A las ocho tengo clase.
Mi asignatura favorita [es|está|son] el inglés. | Favorittfaget mitt er engelsk. | ser | (ser) | = El inglés es mi asignatura favorita. / Mi asignatura favorita es inglés. / Mi asignatura preferida es el inglés. / Mi materia favorita es el inglés.
[Necesito|Necesitas|Necesita] un lápiz. | Jeg trenger en blyant. | jeg | (necesitar)
El libro está [en|con|a] la mochila. | Boka er i sekken. | pre | 
¿[Tienes|Tengo|Tenemos] una goma? | Har du et viskelær? | ten | (tener)
Hoy no [hay|es|tiene] clase. | I dag er det ikke skole. | hay |  | = Hoy no tenemos clase. / No hay clase hoy. / Hoy no hay escuela.
Las matemáticas [son|es|está] difíciles. | Matematikk er vanskelig. | mat | (ser) | = Las mates son difíciles.
El examen de historia es [el|en|a] martes. | Historieprøven er på tirsdag. | dag | 
Escribo [con|en|de] un bolígrafo. | Jeg skriver med en penn. | pre |  | = Yo escribo con un bolígrafo.
[En|A|De] la clase hay una pizarra. | I klasserommet er det en tavle. | pre |  | = Hay una pizarra en la clase. / En el aula hay una pizarra.
Tenemos español dos [veces|horas|días] por semana. | Vi har spansk to ganger i uka. | gang |  | = Nosotros tenemos español dos veces por semana. / Tenemos español dos veces a la semana.
La clase [empieza|termina|necesita] a las ocho y media. | Timen begynner halv ni. | beg |  | = La clase comienza a las ocho y media. / +comienza
No tengo [mis|mi|un] deberes. | Jeg har ikke leksene mine. | mis |  | = No tengo mi tarea. / No tengo los deberes. / +los`, {
  ten: "<Tengo> jeg har, <tienes> du har, <tiene> han eller hun har, <tenemos> vi har.", ser: "Å si hva noe **er**, gjør du med <ser>: <es> i entall, <son> i flertall.", jeg: "<Necesito> er «jeg trenger». Endelsen -o viser at det er jeg.", pre: "<En> er i eller på, <con> er med, <a> er til, og <de> er av eller fra.", hay: "<Hay> betyr «det er» eller «det finnes».", mat: "<Las matemáticas> er flertall på spansk, så verbet blir <son>.", dag: "«På tirsdag» er <el martes>.", gang: "<Dos veces por semana> er «to ganger i uka».", beg: "<Empieza> begynner, <termina> slutter.", mis: "<Los deberes> er flertall, så det blir <mis> (mine)." });
const SKOSP = sp(`12C Er det et fag eller en ting i sekken? | Fag: la historia ; el inglés ; la música / Ting: el cuaderno ; la regla ; la goma || Fagene står på timeplanen, tingene ligger i sekken.
12C Hva skriver du med, og hva skriver du på? | Skriver med: el bolígrafo ; el lápiz / Skriver på: el cuaderno ; la pizarra ; el papel || <Con> et eller annet, <en> et eller annet: <Escribo con un lápiz en el papel>.
23N Hvorfor heter det <las matemáticas> med <las>? | Ordet er flertall på spansk | Faget er obligatorisk for alle elever | Ordet er fellesord for gutter og jenter || Spansk har flere slike ord: <las matemáticas, las tijeras> (saks), <las gafas> (briller).
34N I Spania går 13-åringer i <2.º de la ESO>. Hva er ESO? | Den obligatoriske ungdomsskolen, fire år | En egen skole for de flinkeste elevene | Et fag med idrett og friluftsliv | Den siste klassen på barneskolen || <Educación Secundaria Obligatoria> varer fra 12 til 16 år. Skolen kalles <el instituto>.
34N Prøver i Spania får vanligvis poeng fra 0 til 10. Hva er det laveste for å stå? | 5 | 2 | 1 | 8 || 5 er bestått: <aprobado>. <Un diez> er det beste man kan få. På karakterkortet står det ord, fra <insuficiente> (ikke bestått) til <sobresaliente> (fremragende).
23N Hva er <el recreo>? | Friminuttet | En rekrutt | Skolegården | Timen før lunsj || <Recreo> er pausen. Mange spiser <un bocadillo> da.
34E Hva sier du når du ikke vet svaret i timen? | No lo sé. | No lo es. | No soy. | No hay. || <No lo sé> betyr «jeg vet ikke».
34E Hvordan spør du om å få låne en penn? | ¿Me dejas un bolígrafo? | ¿Me llamo un bolígrafo? | ¿Dónde es bolígrafo? | ¿Eres un bolígrafo? || <¿Me dejas …?> er «kan jeg få låne …?» I Latin-Amerika sier mange <¿Me prestas …?>
45T Skriv på spansk: Favorittfaget mitt er musikk. | Mi asignatura favorita es la música. / Mi asignatura favorita es música. / La música es mi asignatura favorita. / Mi materia favorita es la música. / Mi materia favorita es música. / Mi clase favorita es la música. / Mi clase favorita es música. / Mi asignatura preferida es la música. / Mi asignatura preferida es música. || <Asignatura> er hunkjønn, derfor <favorita>.
45T Svar på spansk: <¿A qué hora es el recreo?> Det er halv elleve. | A las diez y media. / Es a las diez y media. / El recreo es a las diez y media. || Halv elleve er «ti og en halv»: <a las diez y media>.
45G Fyll ut det Thiago skriver. | Los lunes tengo matemáticas [a] las ocho. No me gusta, porque es muy [difícil|fácil|corto]. El [recreo|examen|libro] es a las diez, ¡por fin! || På mandager har jeg matematikk klokka åtte. Jeg liker det ikke, for det er veldig vanskelig. Friminuttet er klokka ti, endelig! || <Porque> betyr «fordi».
45C Hva hører til hvilket fag? | las ciencias: los experimentos ; las plantas / la geografía: los países ; el mapa / la educación física: el balón ; correr || Forsøk og planter, land og kart, ball og løping.
5N Camila i Bogotá sier <la tarea> og <la computadora>. Hva sier Lucía i Sevilla? | <los deberes> og <el ordenador> | <el examen> og <el ordenador> | <los deberes> og <el cuaderno> || Begge måtene er riktige. I Spania er <deberes> og <ordenador> vanlig, i Latin-Amerika <tarea> og <computadora>.
12E Læreren sier: <Abrid el libro.> Hvilken ting trenger du? | el libro | la regla | el lápiz | la silla || <Abrid el libro> betyr «åpne boka».`);
const SKODI = samtaler(`@123 Amina har glemt pennalet hjemme.
Amina: ¿Tienes un bolígrafo? = Har du en penn?
Hugo: …
= Sí, toma. | Son las diez. | Es mi hermano. || (Ja, vær så god.) <Toma> betyr «ta den, vær så god».
@123 Lucía og Jonas snakker om fag.
Lucía: ¿Cuál es tu asignatura favorita? = Hva er favorittfaget ditt?
Jonas: …
= La música. | A las nueve. | Mi mochila. || (Musikk.) Hun spør om et fag.
@345! Mateo og Camila går til timen.
Mateo: ¿Qué clase tenemos ahora? = Hvilken time har vi nå?
Camila: Historia, con Marta. = Historie, med Marta.
Mateo: ¿Tenemos deberes? = Har vi lekser?
Camila: …
Mateo: ¡Ay, no! = Å nei!
= Sí, la página veinte. | No, son las doce. | Sí, tengo trece años. || (Ja, side tjue.) Mateo har glemt leksene.
@45! Thiago leter etter noe.
Thiago: ¿Dónde está mi cuaderno? = Hvor er skriveboka mi?
Lucía: ¿No está en la mochila? = Er den ikke i sekken?
Thiago: …
Lucía: ¡Mira, está debajo de la mesa! = Se, den er under bordet!
= No, no está. | No, no soy. | No, no hay clase. || (Nei, den er ikke der.) <Estar> brukes om hvor noe er.`);
ferd({ id: "es8-skole", kap: "Skole og fritid", navn: "I klasserommet og på timeplanen", ikon: "🎒", om: "Ting i sekken, fag og når du har hva.",
  forklar: () => [
    { t: "Trykk på tingene i klasserommet, og hør hva de heter.", f: F.bilde("es-clase", { utforsk: true }) },
    { t: "Mange fag ligner på norsk og engelsk. De som ikke gjør det, må læres.", f: tab([["Ligner", "Må læres"], ["<las matemáticas>", "<las ciencias> (naturfag)"], ["<la historia, la geografía>", "<el noruego> (norsk)"], ["<la música, el arte>", "<la educación física> (kroppsøving)"]]) },
    { t: "Med <tengo> og et klokkeslett kan du fortelle om dagen. «På mandag» er <el lunes>.", f: linje([["El lunes", "graa", "på mandag"], ["tengo", "bla", "har jeg"], ["español", "oransje", "spansk"], ["a las nueve", "gronn", "klokka ni"], "."]) },
    { t: "<Hay> betyr «det er, det finnes». <Está> sier hvor en bestemt ting er.", f: linjer([[["Hay", "gronn", "det er"], "un libro en la mesa."], ["El libro", ["está", "bla", "er, ligger"], "en la mesa."]]) },
    { t: "I Spania sier man <el ordenador> og <los deberes>. I Latin-Amerika sier man <la computadora> og <la tarea>. Begge deler er riktig, og siden godtar begge." }
  ], oppgave: grader([[glo(SKO), glo(SKO), KLASI.trykk, TP.naar, av(SKOSP), DI.svar(SKODI)], [glo(SKO), glo(SKO), KLASI.hor, KLASAGT, TP.hva, av(SKOSP), DI.svar(SKODI)], [glo(SKO), glo(SKO), KLASI.skriv, KLASAGT, TP.hva, S.fyll(SKOSET), av(SKOSP), DI.svar(SKODI)], [glo(SKO), glo(SKO), TP.sant, S.skriv(SKOSET), S.bygg(SKOSET), av(SKOSP), DI.rekke(SKODI)], [glo(SKO), TP.skriv, S.oversett(SKOSET), av(SKOSP), av(SKOSP), S.rett(SKOSET)]]), rask: raskG(SKO) });

/* ---------- Fritid ---------- */
const FRI = ord(`el fútbol | fotball | Lucía juega al [fútbol]. | Lucía spiller fotball.
el baloncesto|el básquetbol|el básquet | basketball|basket | Thiago juega al [baloncesto]. | Thiago spiller basketball.
el balonmano | håndball | El [balonmano] es popular en Noruega. | Håndball er populært i Norge.
el tenis | tennis | Mi madre juega al [tenis]. | Moren min spiller tennis.
la natación | svømming | La [natación] es mi deporte favorito. | Svømming er favorittidretten min.
el deporte | idrett|sport | El [deporte] es bueno para la salud. | Idrett er bra for helsa.
el equipo | lag | Mi [equipo] tiene once jugadores. | Laget mitt har elleve spillere.
el partido | kamp | El [partido] es el sábado. | Kampen er på lørdag.
la guitarra | gitar | Camila toca la [guitarra]. | Camila spiller gitar.
la bicicleta|la bici | sykkel | Camila monta en [bicicleta]. | Camila sykler.
la película|la peli | film | Hoy vemos una [película]. | I dag ser vi en film.
el videojuego | dataspill|videospill | Es un [videojuego] nuevo. | Det er et nytt dataspill.
el móvil|el celular|el teléfono | mobil|mobiltelefon | Mi [móvil] no funciona. | Mobilen min virker ikke.
el tiempo libre | fritid | En mi [tiempo] libre leo mucho. | I fritida leser jeg mye.
jugar | spille (sport og spill)|leke|spille | Me gusta [jugar] al ajedrez. | Jeg liker å spille sjakk.
tocar | spille (et instrument)|spille | Mateo quiere [tocar] el piano. | Mateo vil spille piano.
bailar | danse | Me gusta [bailar] flamenco. | Jeg liker å danse flamenco.
cantar | synge | Mi abuela canta y yo no sé [cantar]. | Bestemor synger, og jeg kan ikke synge.
dibujar | tegne | A Mateo le gusta [dibujar]. | Mateo liker å tegne.
leer | lese | A Thiago le gusta [leer]. | Thiago liker å lese.
nadar | svømme | En verano me gusta [nadar] en el mar. | Om sommeren liker jeg å svømme i havet.
correr | løpe | Me gusta [correr] en el parque. | Jeg liker å løpe i parken.
esquiar | gå på ski | En Noruega es normal [esquiar]. | I Norge er det vanlig å gå på ski.
escuchar música | høre på musikk | Me gusta [escuchar] música en el autobús. | Jeg liker å høre på musikk på bussen.
ver la tele|ver la televisión | se på TV | Hoy quiero [ver] la tele. | I dag vil jeg se på TV.
salir con amigos | være ute med venner|gå ut med venner | El sábado quiero [salir] con amigos. | På lørdag vil jeg ut med venner.
ir al cine | gå på kino | ¿Quieres [ir] al cine? | Vil du gå på kino?
viajar | reise | Mis padres quieren [viajar] a Perú. | Foreldrene mine vil reise til Peru.
cocinar | lage mat | No me gusta [cocinar]. | Jeg liker ikke å lage mat.
descansar | hvile|slappe av | El domingo quiero [descansar]. | På søndag vil jeg hvile.
siempre | alltid | Hugo [siempre] gana. | Hugo vinner alltid.
a veces | noen ganger|av og til | [A veces] juego al ajedrez. | Noen ganger spiller jeg sjakk.
nunca | aldri | [Nunca] veo la tele. | Jeg ser aldri på TV.`);
const DEPI = BI("es-deportes", "futbol baloncesto natacion tenis ciclismo esqui baile guitarra", [...FRI, ["el ciclismo", "sykling"], ["el esquí", "skisport"], ["el baile", "dans"], ["la danza", "dans"]]), DEPSAGT = DEPI.sagt(`12 futbol | Hay once jugadores en el equipo. | Det er elleve spillere på laget. | jugadores = spillere ; el equipo = laget
12 guitarra | No es un deporte. Es para tocar música. | Det er ikke en idrett. Den er til å spille musikk på. | es para tocar = er til å spille på
12 natacion | Necesitas agua. | Du trenger vann. | necesitas = du trenger
123 ciclismo | Necesitas una bicicleta. | Du trenger en sykkel. | necesitas = du trenger
234 esqui | Es un deporte de invierno. | Det er en vinteridrett. | invierno = vinter
234 baloncesto | Hay cinco jugadores en el equipo y usan las manos. | Det er fem spillere på laget, og de bruker hendene. | jugadores = spillere ; las manos = hendene
345 baile | Necesitas música, pero no tocas un instrumento. | Du trenger musikk, men du spiller ikke et instrument. | necesitas = du trenger ; pero = men
345 tenis | Hay dos o cuatro jugadores y una pelota pequeña. | Det er to eller fire spillere og en liten ball. | jugadores = spillere ; una pelota = en ball
45 futbol | No puedes tocar el balón con las manos, solo el portero. | Du kan ikke ta ballen med hendene, bare keeperen. | no puedes = du kan ikke ; las manos = hendene ; solo el portero = bare keeperen
45 futbol,baloncesto,tenis | Juegas con un balón o una pelota. | Du spiller med en ball.`);
const FRISET = setninger(`Yo [juego|toco|hago] al fútbol. | Jeg spiller fotball. | jug | (jugar)
Camila [toca|juega|hace] la guitarra. | Camila spiller gitar. | toc | (tocar)
Jonas [juega|toca|hace] al balonmano. | Jonas spiller håndball. | jug | (jugar)
Mi hermano [hace|juega|toca] deporte. | Broren min driver med idrett. | hac | (hacer)
Mateo [dibuja|dibujo|dibujas] muy bien. | Mateo tegner veldig bra. | han | (dibujar)
Yo [escucho|escucha|escuchas] música. | Jeg hører på musikk. | jeg | (escuchar)
¿[Tocas|Juegas|Haces] el piano? | Spiller du piano? | toc | (tocar)
Lucía [baila|bailo|bailas] flamenco. | Lucía danser flamenco. | han | (bailar)
Thiago juega [al|el|la] baloncesto. | Thiago spiller basketball. | al | 
Jugamos [al|el|en] tenis los martes. | Vi spiller tennis på tirsdager. | al |  | = Los martes jugamos al tenis. / Nosotros jugamos al tenis los martes.
A veces [veo|ve|ves] una película. | Noen ganger ser jeg en film. | jeg | (ver) | = Veo una película a veces.
[Nunca|Siempre|A veces] juego con el móvil. | Jeg spiller aldri på mobilen. | ofte |  | = No juego nunca con el móvil. / Yo nunca juego con el móvil.
Mi equipo [juega|toca|jugamos] el sábado. | Laget mitt spiller på lørdag. | jug | (jugar) | = El sábado juega mi equipo. / El sábado mi equipo juega.
En invierno [esquío|esquía|esquías] con mi padre. | Om vinteren går jeg på ski med faren min. | jeg | (esquiar) | = Esquío con mi padre en invierno.
Los domingos [salimos|salgo|salen] con amigos. | På søndager er vi ute med venner. | vi | (salir) | = Salimos con amigos los domingos. / Los domingos salimos con los amigos.`, {
  jug: "<Jugar> brukes om sport og spill: <juego al fútbol>.", toc: "<Tocar> brukes om instrumenter: <toco la guitarra>.", hac: "<Hacer deporte> er å drive med idrett.", jeg: "Jeg-formen slutter på -o: <escucho, veo, esquío>.", han: "Han- og hun-formen av -ar-verb slutter på -a: <dibuja, baila>.", al: "Etter <jugar> kommer <a>, og <a + el> blir <al>: <jugar al tenis>. I Latin-Amerika hører du også <jugar tenis>.", ofte: "<Siempre> alltid, <a veces> noen ganger, <nunca> aldri.", vi: "<Salimos> er «vi går ut»." });
FRISET.forEach(x => { if (/^Thiago juega|^Jugamos/.test(x.s)) x.alt.push(x.s.replace(/\[[^\]]+\] /, "[–] ").replace("[–] ", "")); });
const FRISP = sp(`123C <Jugar> eller <tocar>? | jugar: al tenis ; al fútbol ; al ajedrez / tocar: el piano ; la guitarra ; la flauta || Norsk har ett ord, «spille». Spansk har to: <jugar> om sport og spill, <tocar> om instrumenter.
12E Jeg spiller piano. Hvilket verb? | toco | juego | hago | veo || <Tocar> brukes om instrumenter: <Toco el piano>.
12E Jeg spiller tennis. Hvilket verb? | juego | toco | canto | leo || <Jugar> brukes om sport og spill: <Juego al tenis>.
12R Sett dem i rekkefølge, fra aldri til alltid. | nunca / a veces / siempre || Aldri, noen ganger, alltid.
23N Hvorfor heter det <juego al fútbol>? | <a + el> smelter sammen til <al> | <Al> betyr «alltid» når det gjelder sport | <Al> er en kortform av <balón> || Etter <jugar> kommer <a>, og <a + el> blir <al>.
23P Koble personen til det de gjør. | Lucía juega al fútbol = Hun spiller fotball / Mateo dibuja = Han tegner / Camila monta en bici = Hun sykler / Thiago lee mucho = Han leser mye || <Montar en bici> er å sykle.
34N <Quiero ir al cine.> Hva vil personen? | Gå på kino | Lage en film | Se på TV hjemme | Kjøpe popkorn || <Quiero> er «jeg vil», og <ir al cine> er å gå på kino.
34N Hva er forskjellen på <me gusta el fútbol> og <juego al fútbol>? | Den første sier at jeg liker fotball, den andre at jeg spiller | Den første sier at jeg spiller, den andre at jeg ser på | De betyr det samme, men den andre er høfligere || Man kan like fotball uten å spille selv.
34G Fyll ut det Camila skriver. | En mi tiempo libre [toco|juego|hago] la guitarra y [monto|toco|veo] en bici. Mi hermano [juega|toca|canta] al ajedrez. || Gitar: <tocar>. Sykkel: <montar en bici>. Sjakk: <jugar al ajedrez>.
45G Skriv verbene som mangler. | Yo [juego] al balonmano y mi hermana [toca] el violín. | ; || Jeg spiller håndball, og søsteren min spiller fiolin. || Sport og instrument har hvert sitt verb.
45T Svar på spansk: <¿Tocas un instrumento?> Ja, du spiller gitar. | Sí, toco la guitarra. / Sí, yo toco la guitarra. / Toco la guitarra. / Sí, toco guitarra. / Sí, la guitarra. || <Tocas> er «du spiller», <toco> er «jeg spiller».
45T Svar på spansk: <¿Juegas al fútbol?> Nei, du spiller basketball. | No, juego al baloncesto. / No, yo juego al baloncesto. / No, juego al básquetbol. / No, juego al básquet. / No, juego baloncesto. / No, juego básquetbol. / No, juego básquet. / No, no juego al fútbol. Juego al baloncesto. || <No, juego al baloncesto.> Samme verb i svaret, men i jeg-form.
45T Skriv spørsmålet på spansk: Vil du gå på kino? | ¿Quieres ir al cine? / ¿Tú quieres ir al cine? / ¿Querés ir al cine? / ¿Quiere ir al cine? / ¿Vamos al cine? / ¿Te apetece ir al cine? / ¿Quieres venir al cine? || <Quieres> er «du vil», og <a + el cine> blir <al cine>.
5N Hugo skriver: <Quedamos a las cinco en el parque.> Hva mener han? | De møtes klokka fem i parken | De blir i parken til klokka fem | De har spilt fem kamper i parken || <Quedar> brukes mye i Spania når man avtaler å møtes.
45N <Mi hermano nunca pierde al ajedrez.> Hva betyr det? | Broren min taper aldri i sjakk | Broren min mister alltid sjakkbrettet | Broren min spiller aldri sjakk | Broren min lærer meg sjakk || <Perder> er å tape eller miste, og <nunca> er aldri.
34F Hva kan du gjøre alene, uten nett, ball og andre folk? | leer ; dibujar ; correr | jugar un partido de fútbol ; salir con amigos || Lese, tegne og løpe.
5T Skriv på spansk: Jeg spiller gitar og basketball. (Husk to ulike verb.) | Toco la guitarra y juego al baloncesto. / Juego al baloncesto y toco la guitarra. / Yo toco la guitarra y juego al baloncesto. / Toco guitarra y juego baloncesto. / Toco la guitarra y juego baloncesto. / Toco la guitarra y juego al básquetbol. / Toco la guitarra y juego al básquet. || Instrument: <tocar>. Sport: <jugar a>.`);
const FRIDI = samtaler(`@123 Camila vil bli kjent med Jonas.
Camila: ¿Qué haces en tu tiempo libre? = Hva gjør du i fritida?
Jonas: …
= Juego al balonmano. | Tengo trece años. | Soy de Oslo. || (Jeg spiller håndball.) Hun spør hva han gjør.
@123 Lucía foreslår noe.
Lucía: ¿Quieres jugar al fútbol? = Vil du spille fotball?
Amina: …
= ¡Sí, vale! | Es azul. | Tengo dos hermanas. || (Ja, greit!) <Vale> betyr «ok» i Spania. I Mexico sier man <¡Órale!> eller <sale>, i Colombia <¡listo!>, i Argentina <¡dale!>
@345! Diego og Mateo avtaler noe.
Diego: ¿Quieres ir al cine el sábado? = Vil du gå på kino på lørdag?
Mateo: No puedo. Tengo un partido. = Jeg kan ikke. Jeg har kamp.
Diego: …
Mateo: ¡Sí! El domingo está bien. = Ja! Søndag er fint.
Diego: Perfecto. A las seis en mi casa. = Perfekt. Klokka seks hjemme hos meg.
= ¿Y el domingo? | ¿Y tu hermano? | ¿Y qué hora es? || (Og på søndag?) Mateo svarer <el domingo está bien>.
@345! Amina ringer Camila.
Amina: ¿Tocas algún instrumento? = Spiller du et instrument?
Camila: Sí, la guitarra. ¿Y tú? = Ja, gitar. Og du?
Amina: …
Camila: ¡Entonces tenemos un grupo! = Da har vi et band!
= Yo canto. | Yo cocino. | Yo duermo. || (Jeg synger.) Da passer det at Camila sier at de har et band (<un grupo>).`);
ferd({ id: "es8-fritid", kap: "Skole og fritid", navn: "Fritid og sport", ikon: "⚽", om: "Fortell hva du gjør etter skolen, og foreslå noe.",
  forklar: () => [
    { t: "«Spille» er to verb på spansk. **Jugar** er for sport og spill, **tocar** er for instrumenter.", f: linjer([["Lucía", ["juega", "gronn", "sport"], "al fútbol."], ["Camila", ["toca", "lilla", "instrument"], "la guitarra."]]) },
    { t: "Etter <jugar> kommer <a>. Sammen med <el> blir det <al>.", f: linje(["Juego", ["a + el", "graa"], "→", ["al", "bla"], "tenis."]) },
    { t: "Trykk på bildene, og hør ordene.", f: F.bilde("es-deportes", { utforsk: true }) },
    { t: "Slik sier du hva du gjør, og hvor ofte. Jeg-formen slutter nesten alltid på **-o**.", f: tab([["Jeg …", "Hvor ofte"], ["<escucho música> (hører på musikk)", "<siempre> (alltid)"], ["<leo> (leser)", "<a veces> (noen ganger)"], ["<monto en bici> (sykler)", "<nunca> (aldri)"]]) },
    { t: "Med <¿Quieres …?> og et verb foreslår du noe.", f: samt("Hugo: ¿Quieres jugar al ajedrez? = Vil du spille sjakk?\nJonas: ¡Vale! Pero tú siempre ganas. = Greit! Men du vinner alltid.") }
  ], oppgave: grader([[glo(FRI), glo(FRI), DEPI.trykk, DEPSAGT, av(FRISP), DI.svar(FRIDI)], [glo(FRI), glo(FRI), DEPI.hor, DEPSAGT, S.fyll(FRISET), av(FRISP), DI.svar(FRIDI)], [glo(FRI), glo(FRI), DEPSAGT, S.fyll(FRISET), S.bygg(FRISET), av(FRISP), DI.svar(FRIDI)], [glo(FRI), glo(FRI), S.skriv(FRISET), S.finn(FRISET), av(FRISP), DI.rekke(FRIDI)], [glo(FRI), S.oversett(FRISET), S.diktat(FRISET), av(FRISP), av(FRISP), S.rett(FRISET)]]), rask: raskG(FRI) });

/* ============================================================ MAT OG DRIKKE ============================================================ */
const MATO = ord(`el pan | brød | Compro el [pan] en la panadería. | Jeg kjøper brød hos bakeren.
el queso | ost | Me gusta el pan con [queso]. | Jeg liker brød med ost.
el jamón | skinke | Quiero un bocadillo de [jamón]. | Jeg vil ha en baguett med skinke.
la carne | kjøtt | Los vegetarianos no comen [carne]. | Vegetarianere spiser ikke kjøtt.
el pollo | kylling | Hoy comemos [pollo] con arroz. | I dag spiser vi kylling med ris.
el pescado | fisk (som mat)|fisk | En Noruega comemos mucho [pescado]. | I Norge spiser vi mye fisk.
el huevo | egg | La tortilla lleva [huevo]. | Det er egg i tortillaen.
el arroz | ris | La paella es un plato de [arroz]. | Paella er en risrett.
la sopa | suppe | La [sopa] está caliente. | Suppa er varm.
la ensalada | salat | La [ensalada] lleva tomate y lechuga. | Det er tomat og salat i salaten.
la patata|la papa | potet | La [patata] es de América. | Poteten kommer fra Amerika.
el tomate | tomat | El [tomate] es rojo. | Tomaten er rød.
la cebolla | løk | La [cebolla] me hace llorar. | Løk får meg til å gråte.
la zanahoria | gulrot | El conejo come una [zanahoria]. | Kaninen spiser en gulrot.
la lechuga | salat (bladene)|salat | La [lechuga] es verde. | Salaten er grønn.
la manzana | eple | Como una [manzana] al día. | Jeg spiser et eple om dagen.
la naranja | appelsin | El zumo es de [naranja]. | Juicen er av appelsin.
el plátano|la banana|el banano | banan | El [plátano] es amarillo. | Bananen er gul.
la fresa|la frutilla | jordbær | El helado es de [fresa]. | Isen har jordbærsmak.
la uva | drue | La [uva] es pequeña y dulce. | Druen er liten og søt.
el limón | sitron | El [limón] es muy ácido. | Sitronen er veldig sur.
la sandía | vannmelon | En verano comemos [sandía]. | Om sommeren spiser vi vannmelon.
la fruta | frukt | La [fruta] es barata en el mercado. | Frukten er billig på markedet.
la verdura | grønnsak|grønnsaker | Como [verdura] todos los días. | Jeg spiser grønnsaker hver dag.
el agua | vann | Bebo un vaso de [agua]. | Jeg drikker et glass vann.
la leche | melk | Tomo la [leche] fría. | Jeg drikker melka kald.
el zumo|el jugo | juice | Quiero un [zumo] de naranja. | Jeg vil ha en appelsinjuice.
el café | kaffe | Mi padre toma [café] con leche. | Faren min drikker kaffe med melk.
el chocolate | sjokolade | El [chocolate] viene del cacao. | Sjokolade kommer fra kakao.
el helado | is | En verano como mucho [helado]. | Om sommeren spiser jeg mye is.
el azúcar | sukker | El café no lleva [azúcar]. | Det er ikke sukker i kaffen.
la sal | salt | Las patatas llevan [sal]. | Det er salt på potetene.
el desayuno | frokost | El [desayuno] es a las ocho. | Frokosten er klokka åtte.
la comida | mat|måltid | La [comida] está muy buena. | Maten er veldig god.
el almuerzo|la comida | lunsj | El [almuerzo] es a las dos. | Lunsjen er klokka to.
la cena | middag (om kvelden)|kveldsmat|middag | En España la [cena] es a las nueve. | I Spania er kveldsmaten klokka ni.
comer | spise | ¿Qué quieres [comer]? | Hva vil du spise?
beber|tomar | drikke | ¿Qué quieres [beber]? | Hva vil du drikke?
rico|rica|delicioso|deliciosa | god (om mat)|god | El helado está muy [rico]. | Isen er veldig god.`);
const FRUI = BI("es-fruteria", "manzana platano naranja fresa uva tomate zanahoria lechuga patata cebolla limon sandia", MATO), FRUSAGT = FRUI.sagt(`12 platano | Es largo y amarillo. | Den er lang og gul.
12 sandia | Es muy grande: verde por fuera y roja por dentro. | Den er veldig stor: grønn utenpå og rød inni. | por fuera = utenpå ; por dentro = inni
12 limon | Es amarillo y muy ácido. | Den er gul og veldig sur. | ácido = sur
123 zanahoria | Es larga y naranja, y le gusta al conejo. | Den er lang og oransje, og kaninen liker den. | larga = lang ; el conejo = kaninen
234 fresa | Es pequeña y roja, y no es un tomate. | Den er liten og rød, og det er ikke en tomat.
234 patata | Las patatas fritas son de esta verdura. | Pommes frites er laget av denne. | fritas = stekt i olje ; esta verdura = denne grønnsaken
345 cebolla | Muchas personas lloran con ella en la cocina. | Mange gråter av den på kjøkkenet. | lloran = gråter ; la cocina = kjøkkenet
345 lechuga | Es verde y está en muchas ensaladas. | Den er grønn og er i mange salater. | ensaladas = salater
45 uva | En España comen doce en Nochevieja. | I Spania spiser de tolv av dem på nyttårsaften. | doce = tolv ; Nochevieja = nyttårsaften
45 tomate | El gazpacho es una sopa fría y roja de esta verdura. | Gazpacho er en kald, rød suppe av denne. | una sopa fría = en kald suppe ; esta verdura = denne grønnsaken
45 naranja | Valencia es famosa por esta fruta. | Valencia er kjent for denne frukten. | famosa por = kjent for ; esta fruta = denne frukten`);
const MATSET = setninger(`Yo [como|come|comes] pan con queso. | Jeg spiser brød med ost. | jeg | (comer)
Mi hermana [bebe|bebo|bebes] leche. | Søsteren min drikker melk. | han | (beber) | = Mi hermana toma leche. / +toma
No [como|come|bebo] carne. | Jeg spiser ikke kjøtt. | jeg | (comer)
Quiero un vaso [de|con|en] agua. | Jeg vil ha et glass vann. | de | 
El zumo es [de|con|a] naranja. | Juicen er av appelsin. | de | 
¿[Quieres|Quiero|Queremos] un helado? | Vil du ha en is? | quer | (querer) | = ¿Quiere un helado?
Tomo café [con|sin|de] leche. | Jeg drikker kaffe med melk. | con |  | = Bebo café con leche.
La ensalada [lleva|es|lleve] tomate y cebolla. | Det er tomat og løk i salaten. | lle | (llevar) | = La ensalada lleva cebolla y tomate. / La ensalada tiene tomate y cebolla. / +tiene
En España [comemos|comen|como] a las dos. | I Spania spiser vi klokka to. | vi | (comer) | = Comemos a las dos en España.
El helado [está|tiene|son] muy rico. | Isen er veldig god. | esta | (estar) | = El helado está riquísimo. / El helado está muy bueno. / El helado está delicioso.
Mi padre toma el café [sin|con|de] azúcar. | Faren min drikker kaffen uten sukker. | con |  | = Mi padre toma café sin azúcar. / Mi padre bebe el café sin azúcar. / Mi padre bebe café sin azúcar.
Mateo [desayuna|cena|bebe] fruta a las siete de la mañana. | Mateo spiser frukt til frokost klokka sju om morgenen. | des |  | = Mateo come fruta a las siete de la mañana. / +come
Yo no [bebo|bebe|como] café, bebo zumo. | Jeg drikker ikke kaffe, jeg drikker juice. | jeg | (beber) | = No tomo café, tomo zumo. / Yo no tomo café, tomo zumo. / +tomo`, {
  jeg: "<Como> jeg spiser, <bebo> jeg drikker. Endelsen -o er «jeg».", han: "<Bebe, come>: han eller hun drikker, spiser.", de: "<De> forteller hva noe er laget av, og hva det er i glasset: <un vaso de agua, zumo de naranja>.", quer: "<Quiero> jeg vil, <quieres> du vil.", con: "<Con> er «med», og <sin> er «uten».", lle: "<Lleva> brukes om hva det er i en matrett.", vi: "<Comemos> er «vi spiser».", esta: "Når mat smaker godt, bruker man <está>: <está muy rico>.", des: "<Desayunar> er å spise frokost, <cenar> å spise om kvelden." });
FIGUR.paella = () => F.bilde("es-paella"); FIGUR.tacos = () => F.bilde("es-tacos"); FIGUR.tapas = () => F.bilde("es-tapas");
const MATSP = sp(`12N Retten på bildet er fra Valencia og lages i en flat panne. Hva heter den? | <la paella> | <la sopa> | <el helado> | <el bocadillo> || <Paella> er ris med for eksempel kylling, bønner eller skalldyr. Ll uttales som j. || || paella
23N Mateo spiser dette i Mexico by. Hva er de sammenbrettede flate brødene laget av? | Mais | Poteter | Ris | Egg || <Los tacos> lages av små <tortillas>, som regel av mais. De ligner lite på taco på fredag i Norge. || || tacos
23N På en bar i Spania deler vennene mange små retter. Hva heter det? | <tapas> | <tacos> | <postres> | <churros> || Man bestiller flere fat og deler. <Una tapa> er én liten rett. || || tapas
12C Frukt eller grønnsak på markedet? | la fruta: la manzana ; el plátano ; la uva / la verdura: la cebolla ; la zanahoria ; la lechuga || Sånn sorterer grønnsakhandleren dem.
12C Mat eller drikke? | Mat: el pan ; el arroz ; el queso / Drikke: el agua ; el zumo ; la leche || <Comer> å spise, <beber> å drikke.
23C Kommer det fra et dyr eller en plante? | Dyr: la leche ; el huevo ; el jamón / Plante: el arroz ; la patata ; el tomate || Melk, egg og skinke kommer fra dyr.
23N Lucía sier <Tengo hambre>. Hva betyr det? | Jeg er sulten | Jeg har en hammer | Jeg er mann | Jeg er tørst || Ordrett «jeg har sult». <Tengo sed> er «jeg er tørst».
34N Hva er <una tortilla> i Spania? | En tykk omelett med egg og potet | Et tynt, flatt brød av mais | En suppe med tomat | En kake med sjokolade || I Mexico er <tortilla> det flate brødet av mais eller hvete. Samme ord, helt ulik mat.
34N I Spania er <la comida> dagens største måltid. Når spiser mange det? | Mellom to og halv fire | Mellom elleve og tolv | Mellom fem og seks || Lunsjen er sen og stor, og kveldsmaten, <la cena>, kommer ofte først rundt klokka ni.
23P Hva spiser man når? | por la mañana = <el desayuno> / a las dos = <la comida> / por la noche = <la cena> || Frokost, lunsj og kveldsmat. Tidene er spanske. I Spania betyr <la comida> både «maten» og «lunsjen», og mange i Latin-Amerika sier <el almuerzo> om lunsjen.
34P Hva er maten laget av? | la paella = ris / el gazpacho = tomat / el guacamole = avokado / la tortilla española = egg og potet || <Arroz>, <tomate>, <aguacate>, og <huevo> med <patata>.
45N Lucía sier <zumo> og <patata>. Hva sier Camila i Bogotá? | <jugo> og <papa> | <jugo> og <plata> | <suco> og <batata> || I hele Latin-Amerika heter det <jugo> og <papa>. <La papa> er poteten, <el papa> er paven.
45N Hvorfor heter det <el agua>, men <el agua fría>? | <Agua> er hunkjønn, men får <el> i entall fordi det er lettere å uttale | <Agua> er hankjønn, men <fría> er et unntak | <Agua> kan være begge kjønn, og man velger selv || Ord som begynner på trykksterk a, får <el> i entall: <el agua fría>, men <las aguas frías>.
45T Skriv på spansk: Jeg er sulten. | Tengo hambre. / Yo tengo hambre. / Tengo mucha hambre. || Man *har* sult på spansk: <Tengo hambre>.
45T Skriv på spansk: Jeg spiser ikke fisk. | No como pescado. / Yo no como pescado. || <No> står rett foran verbet. Fisk på tallerkenen heter <pescado>, mens fisk i vannet heter <pez>.
45T Skriv på spansk: et glass melk | un vaso de leche || <Un vaso de …>: glasset er «av» melk.
45G Fyll ut det Amina skriver til vertsfamilien. | Soy vegetariana. No [como] carne, pero me gusta mucho la [verdura|ventana|carne]. Para [desayunar|dormir|jugar] tomo pan con queso. || Jeg er vegetarianer. Jeg spiser ikke kjøtt, men jeg liker grønnsaker veldig godt. Til frokost spiser jeg brød med ost.
34N Hugo sier: <Soy alérgico a los huevos.> Hva må vertsfamilien unngå? | Omelett | Appelsinjuice | Eplekake uten egg | Ris || <Huevos> er egg. Allergi er viktig å kunne si: <Soy alérgico a …>, og jenter sier <alérgica>.
5N Spansk har fått ordene <arroz, azúcar, naranja> og <zanahoria> fra samme språk. Hvilket? | Arabisk | Gresk | Tysk | Keltisk || Store deler av Spania var under muslimsk styre i flere hundre år fra 711. Folk der dyrket ris, sukker og sitrusfrukter, og de arabiske ordene ble igjen.
5N Hvilken av disse kom til Europa fra Amerika etter 1492? | el tomate | el arroz | el queso | la naranja || Tomat, potet, mais og kakao kom fra Amerika. Ris og appelsin kom fra Asia, og ost var her fra før.
45N Hva er forskjellen på <Me gusta el pescado> og <Me gustan los peces>? | Den første handler om mat, den andre om levende fisk | Den første handler om én fisk, den andre om mange retter | Den første er høflig, den andre er slang || <Pescado> er fisk som er fanget og skal spises, <pez> er den som svømmer.`);
ferd({ id: "es8-mat", kap: "Mat og drikke", navn: "Mat og drikke", ikon: "🍎", om: "Frukt, grønnsaker, måltider og det du ikke spiser.",
  forklar: () => [
    { t: "Trykk på frukten og grønnsakene, og hør hva de heter.", f: F.bilde("es-fruteria", { utforsk: true }) },
    { t: "<Comer> er å spise og <beber> er å drikke. I Latin-Amerika sier de fleste <tomar> om å drikke.", f: tab([["", "<comer>", "<beber>"], ["jeg", "<como>", "<bebo>"], ["du", "<comes>", "<bebes>"], ["han, hun", "<come>", "<bebe>"]]) },
    { t: "Med <de> sier du hva noe er laget av, eller hva det er i glasset.", f: linjer([["un vaso", ["de", "bla", "av, med"], "agua"], ["un zumo", ["de", "bla", "av"], "naranja"], ["un bocadillo", ["de", "bla", "med"], "jamón"]]) },
    { t: "Å være sulten og tørst **har** man på spansk.", f: bokser([["<Tengo hambre.>", "Jeg er sulten. (Ordrett: Jeg har sult.)", "oransje"], ["<Tengo sed.>", "Jeg er tørst.", "bla"]]) },
    { t: "Måltidene i Spania er senere enn i Norge. Den store lunsjen er ofte rundt klokka to, og kveldsmaten rundt klokka ni.", f: tab([["Måltid", "Omtrent når"], ["<el desayuno>", "7–9"], ["<la comida>", "14–15.30"], ["<la cena>", "21–22"]]) }
  ], oppgave: grader([[glo(MATO), glo(MATO), FRUI.trykk, FRUI.hor, av(MATSP)], [glo(MATO), glo(MATO), FRUI.spor, FRUSAGT, S.fyll(MATSET), av(MATSP)], [glo(MATO), glo(MATO), FRUI.skriv, FRUSAGT, S.bygg(MATSET), av(MATSP)], [glo(MATO), glo(MATO), S.skriv(MATSET), FRUSAGT, S.bygg(MATSET), av(MATSP)], [glo(MATO), S.oversett(MATSET), S.diktat(MATSET), av(MATSP), av(MATSP)]]), rask: raskG(MATO) });

/* ---------- På kafé ---------- */
const KAFG = ord(`el camarero|el mesero|el mozo | servitør (mann)|servitør|kelner | El [camarero] trae el agua. | Servitøren kommer med vannet.
la camarera|la mesera|la moza | servitør (kvinne)|servitør | La [camarera] es muy amable. | Servitøren er veldig hyggelig.
la carta|el menú | meny | ¿Me trae la [carta], por favor? | Kan jeg få menyen, takk?
la cuenta | regning | La [cuenta], por favor. | Regningen, takk.
el bocadillo|el sándwich | baguett med pålegg|påsmurt baguett|baguett | Quiero un [bocadillo] de queso. | Jeg vil ha en baguett med ost.
la tortilla | omelett | La [tortilla] lleva patatas y huevos. | Det er poteter og egg i omeletten.
los churros | friterte deigstenger|churros | Los [churros] con chocolate son típicos. | Churros med sjokolade er typisk.
la tarta|el pastel|la torta | kake | Un trozo de [tarta], por favor. | Et kakestykke, takk.
las patatas fritas|las papas fritas | pommes frites|chips | Una ración de [patatas fritas], por favor. | En porsjon pommes frites, takk.
el refresco|la gaseosa | brus | Un [refresco] de limón, por favor. | En sitronbrus, takk.
el vaso | glass | Un [vaso] de agua, por favor. | Et glass vann, takk.
la taza | kopp | Una [taza] de chocolate. | En kopp sjokolade.
el precio | pris | El [precio] está en la carta. | Prisen står på menyen.
el euro | euro | Son tres [euros]. | Det blir tre euro.
caro|cara | dyr | El café es muy [caro] aquí. | Kaffen er veldig dyr her.
barato|barata | billig | El pan es [barato]. | Brødet er billig.
por favor | vær så snill|takk (når du ber om noe) | Dos cafés, [por favor]. | To kaffe, takk.
gracias | takk | Muchas [gracias]. | Tusen takk.
de nada | vær så god (når noen har takket)|ingen årsak|bare hyggelig | – Gracias. – [De nada]. | – Takk. – Bare hyggelig.
aquí tiene | her er det|vær så god (når du gir noe) | [Aquí tiene] su zumo. | Vær så god, her er juicen din.
para mí | til meg|for meg | [Para mí], una tortilla. | En omelett til meg.
quiero | jeg vil ha|jeg vil | [Quiero] un helado de chocolate. | Jeg vil ha en sjokoladeis.
pagar | betale | ¿Puedo [pagar] con tarjeta? | Kan jeg betale med kort?
la tarjeta | kort (til å betale med)|kort|bankkort | Pago con [tarjeta]. | Jeg betaler med kort.
el dinero | penger | No tengo [dinero]. | Jeg har ikke penger.
la propina | tips|driks | Dejamos una [propina]. | Vi legger igjen tips.
la mesa | bord | Una [mesa] para cuatro, por favor. | Et bord til fire, takk.
frío|fría | kald | El agua está muy [fría]. | Vannet er veldig kaldt.
caliente | varm | El chocolate está [caliente]. | Sjokoladen er varm.
otro|otra | en til|en annen | [Otro] zumo, por favor. | En juice til, takk.`);
const KAFI = BI("es-cafe", "cafe zumo agua bocadillo tortilla churros chocolate helado cuenta", [...KAFG, ...MATO]);
const MENY = [["un café", 1, 50], ["un zumo de naranja", 3, 0], ["un agua", 2, 0], ["un chocolate", 2, 50], ["un bocadillo de jamón", 5, 0], ["un bocadillo de queso", 4, 50], ["una ración de tortilla", 4, 0], ["un helado", 3, 50], ["unos churros", 3, 0]], pris = c => { const e1 = Math.floor(c / 100), s = c % 100, h = `${e1 === 1 ? "un euro" : TO(e1) + " euros"}`; return s ? `${h} con ${TO(s)}` : h; }, sif = c => `${Math.floor(c / 100)},${String(c % 100).padStart(2, "0")} €`, cent = x => x[1] * 100 + x[2], sonEs = c => Math.floor(c / 100) === 1 ? "Es" : "Son", prisfeil = (c, r) => r.trekk([c + 100, c + 50, c - 50, c + 200, c - 100, c + 150].filter(x => x >= 100 && x !== c), 3);
const meny = () => F.tabell([["{es:La carta}", "€"], ...MENY.map(x => [`{es:${stor(x[0].replace(/^(unos|unas|una|un) (ración de )?/, ""))}}`, sif(cent(x)).replace(" €", "")])]);
const KP = {
  kva: (r, n) => { const x = r.av(MENY), c = cent(x); return { type: "valg", sp: `Hør prisen. Hvor mye koster det?`, lyd: `<${sonEs(c)} ${pris(c)}.>`, lydtekst: `<${sonEs(c)} ${pris(c)}.>`, svar: sif(c), feil: prisfeil(c, r).map(sif), losning: `<${pris(c)}> er ${sif(c)}. <Con> skiller euro og cent.` }; },
  les: (r, n) => { const x = r.av(MENY); return { type: "valg", ...ES, sp: `Se på menyen. <¿Cuánto cuesta${x[0].startsWith("unos") ? "n" : ""} ${x[0]}?>`, fig: meny(), svar: pris(cent(x)), feil: prisfeil(cent(x), r).map(pris), losning: `${sif(cent(x))} leses <${pris(cent(x))}>.` }; },
  sum: (r, n) => { const [a, b] = r.trekk(MENY, 2), c = cent(a) + cent(b); return { type: "valg", ...ES, sp: `Se på menyen, og regn ut. <${stor(a[0])} y ${b[0]}. ¿Cuánto es?>`, fig: meny(), svar: `${sonEs(c)} ${pris(c)}.`, feil: prisfeil(c, r).map(x => `${sonEs(x)} ${pris(x)}.`), losning: `${sif(cent(a))} + ${sif(cent(b))} = ${sif(c)}: <${pris(c)}>.` }; },
  skriv: (r, n) => { const x = r.av(MENY); return { type: "tekst", ...ES, sp: `Du er på kafé i Sevilla. Bestill **${{ "un café": "en kaffe", "un zumo de naranja": "en appelsinjuice", "un agua": "et vann", "un chocolate": "en sjokolade", "un bocadillo de jamón": "en baguett med skinke", "un bocadillo de queso": "en baguett med ost", "una ración de tortilla": "en porsjon omelett", "un helado": "en is", "unos churros": "churros" }[x[0]]}** på spansk, og vær høflig.`, svar: (() => { const v = [x[0], ...(x[0] === "un agua" ? ["una botella de agua", "un vaso de agua", "agua"] : x[0] === "unos churros" ? ["churros", "una ración de churros", "churros con chocolate"] : x[0] === "una ración de tortilla" ? ["una tortilla", "un pincho de tortilla", "una porción de tortilla"] : x[0] === "un chocolate" ? ["un chocolate caliente", "una taza de chocolate"] : x[0].includes("zumo") ? ["un jugo de naranja"] : x[0].includes("bocadillo") ? [x[0].replace("bocadillo", "sándwich")] : [])]; return v.flatMap(z => [`${stor(z)}, por favor.`, ...["Quiero", "Quisiera", "Para mí", "Me pone", "Me trae", "Póngame", "Quería", "Hola", "Buenos días", "Buenas tardes", "Me gustaría", "¿Me da", "Deme", "Hola, quiero", "Hola, quisiera", "Yo quiero", "Voy a querer", "Me da", "Me pones", "Ponme", "Me traes", "Me das", "Tomo", "Hola, me pones"].map(q => `${q} ${z}, por favor.`), `Por favor, ${z}.`, `Quisiera ${z}.`, `Quería ${z}.`, `Me gustaría ${z}.`]); })(), hint: "Tingen + <por favor> er nok. Du kan også begynne med <quiero>.", losning: `<${stor(x[0])}, por favor.> eller <Quiero ${x[0]}, por favor.>` }; }
};
const KAFSP = sp(`12E Du vil betale. Hva sier du? | La cuenta, por favor. | El menú, por favor. | Buenas noches. | De nada. || <La cuenta> er regningen.
12N Servitøren spør: <¿Qué desea?> Hva er det spørsmål om? | Hva du vil ha | Hva du heter | Hvor du bor | Hvor gammel du er || <¿Qué desea?> er høflig: «Hva ønsker De?» Du hører også <¿Qué va a tomar?>
12P Hvem sier hva på kafeen? | La carta, por favor. = Gjesten vil se menyen / ¿Qué desea? = Servitøren tar bestilling / Son cinco euros. = Servitøren sier prisen / La cuenta, por favor. = Gjesten vil betale || Mønsteret er det samme på hver eneste kafé.
12E Noen sier <gracias>. Hva svarer du? | De nada. | Por favor. | La cuenta. | Hola. || <De nada> er «bare hyggelig».
23R Sett kafébesøket i rekkefølge. | Buenos días. / La carta, por favor. / Un zumo y un bocadillo, por favor. / La cuenta, por favor. / Adiós, gracias. || Hilse, meny, bestille, betale, ha det.
23N Når passer <¿Cuánto cuesta?> og når passer <¿Cuánto cuestan?> | <Cuesta> om én ting, <cuestan> om flere | <Cuesta> om mat, <cuestan> om drikke | <Cuesta> i Spania, <cuestan> i Mexico || <¿Cuánto cuesta el helado?>, men <¿Cuánto cuestan los churros?>
23G Velg riktig form. | ¿Cuánto [cuestan|cuesta] los churros? ¿Y cuánto [cuesta|cuestan] el chocolate? || Flere churros: <cuestan>. Én sjokolade: <cuesta>.
34E Hvilken bestilling er mest høflig? | Quisiera un café, por favor. | Un café. | ¡Dame un café! | Café, café. || <Quisiera> er «jeg ville gjerne ha». <Quiero …, por favor> er også helt greit.
34G Fyll ut bestillingen. | – Buenos días. ¿Qué [desea|es|está]?¶– [Quiero|Soy|Estoy] un bocadillo de queso, por [favor|nada|gracias].¶– ¿Y para [beber|dormir|leer]?¶– Un agua. || «Og å drikke?» er <¿Y para beber?>
45G Skriv ordene som mangler. | – ¿Cuánto [es]?¶– Son siete [euros].¶– Aquí [tiene]. Muchas gracias.¶– De [nada]. | cuesta;;tienes/tienen; || Hvor mye blir det? Sju euro. Her. Tusen takk. Bare hyggelig.
45T Skriv på spansk: Hva koster det? | ¿Cuánto cuesta? / ¿Cuánto es? / ¿Cuánto vale? / ¿Cuánto cuesta esto? / ¿Cuánto cuesta eso? / ¿Cuánto sale? / ¿Qué precio tiene? / ¿Cuánto vale esto? / ¿Cuánto es esto? || <¿Cuánto cuesta?>, <¿cuánto vale?> og <¿cuánto es?> er alle vanlige.
45T Skriv på spansk: Regningen, takk. | La cuenta, por favor. / Por favor, la cuenta. / ¿Me trae la cuenta, por favor? / ¿Nos trae la cuenta, por favor? / ¿Me traes la cuenta, por favor? / ¿Nos traes la cuenta, por favor? / ¿Me cobra, por favor? / ¿Me cobras, por favor? / Quiero la cuenta, por favor. || Når du ber om noe, er «takk» <por favor>, ikke <gracias>.
45T Skriv på spansk: Et bord til to, takk. | Una mesa para dos, por favor. / Por favor, una mesa para dos. / Una mesa para dos personas, por favor. || <Para> er «til, for»: <para dos>.
45N På en bar i Spania hører du ofte bestillinger uten <por favor>. Er det uhøflig? | Nei, vennlig tone er nok, men <por favor> er alltid trygt | Ja, og da kan servitøren nekte å ta imot bestillingen | Nei, for <por favor> brukes bare i Latin-Amerika || <Por favor> er alltid trygt. Mange i Spania sier rett ut <¿Me pones un café?> til vanlig, og det er ikke uhøflig.
5N Hvordan er det med tips (<propina>) i Spania og Mexico? | I Spania er det frivillig og ofte bare småpenger, i Mexico er 10–15 prosent vanlig | I Spania er 25 prosent påbudt, i Mexico er det forbudt | I begge land legges 15 prosent alltid automatisk til på regningen || I Spania runder mange bare opp. I Mexico er tips også frivillig, men de fleste gir det, og servitørene regner med det.
34N På menyen står <menú del día>. Hva er det? | Et fast måltid med flere retter til én pris | En oversikt over dagens åpningstider | Bare drikke og kaffe | Frokost til hele dagen || <Menú del día> har som regel forrett, hovedrett, og dessert eller kaffe, og er vanlig til lunsj.
5G Fyll ut det Amina sier. | Perdone, yo no [como] carne. ¿El bocadillo [lleva] jamón? | ;tiene || Unnskyld, jeg spiser ikke kjøtt. Er det skinke på baguetten? || Spise, og «har på seg, inneholder».`);
const KAFDI = samtaler(`@123 Lucía sitter på en kafé.
Camarera: Buenos días. ¿Qué desea? = God morgen. Hva vil du ha?
Lucía: …
= Un chocolate, por favor. | Tengo trece años. | Me llamo Lucía. || (En sjokolade, takk.) Ting + <por favor> er en hel bestilling.
@123 Mateo vil betale.
Mateo: La cuenta, por favor. = Regningen, takk.
Camarero: …
= Son ocho euros. | Son las ocho. | Es un gato. || (Det blir åtte euro.) <Son las ocho> er klokka åtte.
@234 Jonas har bestilt mat.
Jonas: Un bocadillo de jamón, por favor. = En baguett med skinke, takk.
Camarero: …
Jonas: Un zumo de naranja. = En appelsinjuice.
= ¿Y para beber? | ¿Y tu hermano? | ¿Qué hora es? || (Og å drikke?) Svaret handler om drikke.
@345! Camila og Andrés bestiller.
Camarero: Hola, ¿qué van a tomar? = Hei, hva skal dere ha?
Camila: Para mí, un helado de fresa. = En jordbæris til meg.
Andrés: Y para mí, …
Camarero: Muy bien. ¿Algo más? = Fint. Noe mer?
Camila: No, gracias. Nada más. = Nei takk, det var alt.
= un café con leche | la cuenta | una mesa || (en kaffe med melk) De bestiller fortsatt.
@345! Amina bestiller lunsj i Madrid.
Amina: Perdone, ¿la tortilla lleva carne? = Unnskyld, er det kjøtt i omeletten?
Camarera: No, solo huevos, patatas y cebolla. = Nei, bare egg, poteter og løk.
Amina: …
Camarera: Aquí tiene. Son cuatro euros. = Vær så god. Det blir fire euro.
Amina: Gracias. ¿Puedo pagar con tarjeta? = Takk. Kan jeg betale med kort?
= Entonces quiero una, por favor. | Entonces no como huevos. | Entonces es tarde. || (Da vil jeg ha en, takk.) <Entonces> betyr «da, i så fall».`);
KAFDI.filter(x => x.svar.startsWith("un café")).forEach(x => { x.l.forEach(q => { if (/…$/.test(q[1])) q[1] = "…"; }); x.svar = "Y para mí, un café con leche."; x.feil = ["Y para mí, la cuenta.", "Y para mí, una mesa."]; });
ferd({ id: "es8-kafe", kap: "Mat og drikke", navn: "På kafé", ikon: "☕", om: "Bestille, spørre om prisen og betale, høflig.",
  forklar: () => [
    { t: "Slik går et kafébesøk. Du kommer langt med navnet på tingen og <por favor>.", f: samt("Camarero: Buenas tardes. ¿Qué desea? = God ettermiddag. Hva vil du ha?\nLucía: Un zumo de naranja, por favor. = En appelsinjuice, takk.\nCamarero: Aquí tiene. = Vær så god.\nLucía: Gracias. ¿Cuánto es? = Takk. Hvor mye blir det?\nCamarero: Son tres euros. = Det blir tre euro.") },
    { t: "Norsk «takk» er to ting på spansk: <por favor> når du ber om noe, og <gracias> når du har fått det.", f: bokser([["<Un café, por favor.>", "En kaffe, takk. (Du ber.)", "bla"], ["<Gracias.>", "Takk. (Du har fått.)", "gronn"], ["<De nada.>", "Bare hyggelig.", "graa"]]) },
    { t: "Trykk på det som står på bordet.", f: F.bilde("es-cafe", { utforsk: true }) },
    { t: "**Priser**: euro først, så <con> og cent. Du kan også bare si de to tallene.", f: tab([["Skrevet", "Sagt"], ["1,00 €", "<un euro>"], ["3,00 €", "<tres euros>"], ["2,50 €", "<dos euros con cincuenta>, <dos cincuenta>"]]) },
    { t: "Vil du være ekstra høflig, bytter du <quiero> (jeg vil ha) med <quisiera> (jeg ville gjerne ha)." }
  ], oppgave: grader([[glo(KAFG), glo(KAFG), KAFI.trykk, KP.kva, av(KAFSP), DI.svar(KAFDI)], [glo(KAFG), KAFI.hor, KAFI.spor, KP.les, KP.kva, av(KAFSP), DI.svar(KAFDI)], [glo(KAFG), glo(KAFG), KP.les, KP.sum, KP.kva, av(KAFSP), DI.svar(KAFDI)], [glo(KAFG), KP.sum, KP.skriv, av(KAFSP), DI.rekke(KAFDI), glo(KAFG)], [glo(KAFG), KP.skriv, KP.sum, av(KAFSP), DI.rekke(KAFDI), av(KAFSP)]]), rask: raskG(KAFG) });

/* ============================================================ SLIK VIRKER SPRÅKET ============================================================ */
const SUB = L(`libro m bok 1
casa f hus 1
gato m katt 1
mesa f bord 1
perro m hund 1
silla f stol 1
amigo m venn 1
abuela f bestemor 1
tomate m tomat 3
naranja f appelsin 1
zumo m juice 1
escuela f skole 1
cuaderno m skrivebok 1
ventana f vindu 1
queso m ost 1
bicicleta f sykkel 1
coche m bil 3
noche f natt 3
clase f klasse 3
padre m far 3
madre f mor 3
leche f melk 3
pan m brød 3
flor f blomst 3
lápiz m blyant 3
canción f sang 2
habitación f rom 2
estación f stasjon 2
ciudad f by 2
universidad f universitet 2
edad f alder 2
televisión f TV 2
profesor m lærer 2
color m farge 2
ordenador m datamaskin 2
viaje m reise 2
garaje m garasje 2
día m dag 4
mapa m kart 4
problema m problem 4
idioma m språk 4
programa m program 4
mano f hånd 4
foto f bilde 4
moto f motorsykkel 4
planeta m planet 4
clima m klima 4`).map(x => { const [w, g, ...m] = x.split(" "); return { w, g, nb: m.slice(0, -1).join(" "), k: +m[m.length - 1] }; });
const NBF = Object.fromEntries("bok:ei:boka hus:et:huset katt:en:katten bord:et:bordet hund:en:hunden stol:en:stolen venn:en:vennen bestemor:ei:bestemora tomat:en:tomaten appelsin:en:appelsinen juice:en:juicen skole:en:skolen skrivebok:ei:skriveboka vindu:et:vinduet ost:en:osten sykkel:en:sykkelen bil:en:bilen natt:ei:natta klasse:en:klassen far:en:faren mor:ei:mora melk:ei:melka brød:et:brødet blomst:en:blomsten blyant:en:blyanten sang:en:sangen rom:et:rommet stasjon:en:stasjonen by:en:byen universitet:et:universitetet alder:en:alderen TV:en:TV-en lærer:en:læreren farge:en:fargen datamaskin:en:datamaskinen reise:ei:reisa garasje:en:garasjen dag:en:dagen kart:et:kartet problem:et:problemet språk:et:språket program:et:programmet hånd:ei:hånda bilde:et:bildet motorsykkel:en:motorsykkelen planet:en:planeten klima:et:klimaet".split(" ").map(x => { const [a, b, c] = x.split(":"); return [a, [`${b} ${a}`, c]]; })), NO = (x, b) => NBF[x.nb][b ? 1 : 0];
const KJR = x => x.k === 1 ? `Ord på **-${x.w.slice(-1)}** er vanligvis ${x.g === "m" ? "hankjønn" : "hunkjønn"}.` : x.k === 2 ? `Ord på **-${/ción$/.test(x.w) ? "ción" : /sión$/.test(x.w) ? "sión" : /dad$/.test(x.w) ? "dad" : /aje$/.test(x.w) ? "aje" : "or"}** er vanligvis ${x.g === "m" ? "hankjønn" : "hunkjønn"}.` : x.k === 3 ? "Endelsen avslører ikke kjønnet her. Lær ordet sammen med artikkelen." : x.g === "m" ? "Dette er et unntak: ordet slutter på -a, men er hankjønn." : "Dette er et unntak: ordet slutter på -o, men er hunkjønn.";
const ELLA = x => x.g === "m" ? ["el", "un"] : ["la", "una"], KG = n => SUB.filter(x => n === 1 ? x.k === 1 : n === 2 ? x.k < 3 : n === 3 ? x.k < 4 : true), klos = x => `<${ELLA(x)[0]} ${x.w}> (${x.nb}) er ${x.g === "m" ? "hankjønn" : "hunkjønn"}. ${KJR(x)}`;
const KJ = {
  art: (r, n) => { const x = r.av(KG(n)), b = r.sjanse(.5), [a, u] = ELLA(x), f = ELLA({ g: x.g === "m" ? "f" : "m" }); return { type: "fyll", ...ES, sp: `Velg riktig artikkel: «${NO(x, b)}».`, tekst: `[${b ? a : u}|${b ? f[0] : f[1]}] ${x.w}`, losning: klos(x) }; },
  sorter: (r, n) => { const h = r.trekk(KG(n).filter(x => x.g === "m"), 3), d = r.trekk(KG(n).filter(x => x.g === "f"), 3); return { type: "sorter", sp: "Sorter ordene etter kjønn.", kurver: ["Hankjønn: <el>", "Hunkjønn: <la>"], ting: r.bland([...h.map(x => [`<${x.w}>`, 0]), ...d.map(x => [`<${x.w}>`, 1])]), losning: [...h, ...d].map(x => `<${ELLA(x)[0]} ${x.w}>`).join(", ") + (n > 3 ? ". Husk unntakene, som <el día, el mapa, la mano, la foto>." : ".") }; },
  bytt: (r, n) => { const x = r.av(KG(n)), b = r.sjanse(.5), [a, u] = ELLA(x), fra = b ? u : a, til = b ? a : u; return { type: "tekst", ...ES, sp: `<${stor(fra)} ${x.w}> er «${NO(x, !b)}». Hva er «${NO(x, b)}»?`, svar: [`${til} ${x.w}`, til], hint: "<Un> hører sammen med <el>, og <una> med <la>.", losning: `<${u} ${x.w}> (${x.nb}, ubestemt) og <${a} ${x.w}> (bestemt). ${KJR(x)}` }; },
  skriv: (r, n) => { const x = r.av(KG(n)), b = r.sjanse(.5); return { type: "tekst", ...ES, sp: `Skriv artikkelen som mangler. «${NO(x, b)}»: <____ ${x.w}>`, svar: [ELLA(x)[b ? 0 : 1], `${ELLA(x)[b ? 0 : 1]} ${x.w}`], losning: klos(x) }; },
  ulik: (r, n) => { const g = r.av(["m", "f"]), l = KG(n), a = r.trekk(l.filter(x => x.g === g), 3), b = r.av(l.filter(x => x.g !== g)); return { type: "valg", ...ES, sp: `Tre av ordene er ${g === "m" ? "hankjønn" : "hunkjønn"}. Hvilket er ikke det?`, svar: b.w, feil: a.map(x => x.w), losning: `${klos(b)} De andre: ${a.map(x => `<${ELLA(x)[0]} ${x.w}>`).join(", ")}.` }; },
  feil: (r, n) => { const l = r.trekk(KG(n), 4), i = r.hel(0, 3), biter = l.map((x, k) => `<${ELLA(k === i ? { g: x.g === "m" ? "f" : "m" } : x)[k % 2]} ${x.w}>`); return { type: "merk", sp: "Ett av ordene har fått feil artikkel. Trykk på det.", biter, svar: [i], losning: klos(l[i]) }; }
};
const KJSET = setninger(`Tengo [un|una] gato. | Jeg har en katt. | m | 
Hay [una|un] silla en la clase. | Det er en stol i klasserommet. | f | 
[La|El] casa es blanca. | Huset er hvitt. | f | 
[El|La] libro está en la mesa. | Boka er på bordet. | m | 
Quiero [un|una] zumo de naranja. | Jeg vil ha en appelsinjuice. | m | 
[La|El] ciudad es muy grande. | Byen er veldig stor. | f2 | 
Es [una|un] canción nueva. | Det er en ny sang. | f2 | 
[El|La] coche de mi madre es rojo. | Bilen til moren min er rød. | u | 
[La|El] leche está en la mesa. | Melka er på bordet. | u | 
Hoy es [un|una] día especial. | I dag er en spesiell dag. | um | 
[El|La] mapa de España está en la pared. | Kartet over Spania er på veggen. | um | 
Tengo [un|una] problema. | Jeg har et problem. | um | 
Mira [la|el] foto de mi abuela. | Se på bildet av bestemoren min. | uf | 
Escribo con [la|el] mano derecha. | Jeg skriver med høyre hånd. | uf | 
El español es [un|una] idioma bonito. | Spansk er et vakkert språk. | um | `, {
  m: "Ord på -o er vanligvis hankjønn: <el, un>.", f: "Ord på -a er vanligvis hunkjønn: <la, una>.", f2: "Ord på -dad og -ción er hunkjønn: <la ciudad, la canción>.", u: "Ord på -e kan være begge deler: <el coche>, men <la leche>. Lær artikkelen sammen med ordet.", um: "Et unntak: <día, mapa, problema> og <idioma> slutter på -a, men er hankjønn.", uf: "Et unntak: <mano> og <foto> slutter på -o, men er hunkjønn. <Foto> er kort for <fotografía>." });
const KJSP = sp(`12N Hvor mange kjønn har spanske substantiv? | To: hankjønn og hunkjønn | Tre, som på norsk | Ingen, som engelsk | Fem, ett for hver vokal || Det finnes ikke intetkjønn på spanske substantiv. «Et hus» er <una casa>, hunkjønn.
12P Hva hører sammen? | el libro = boka / un libro = ei bok / la mesa = bordet / una mesa = et bord || <El> og <la> er bestemt form, <un> og <una> ubestemt.
12N Hvilken artikkel får ord på **-o** vanligvis? | <el> | <la> | <una> || <El libro, el gato, el queso>.
23C Hvilken endelse gir hvilket kjønn? | Vanligvis hankjønn: -o ; -or ; -aje / Vanligvis hunkjønn: -a ; -ción ; -dad || <El color, el viaje>, <la canción, la ciudad>.
34N <Un problema, un programa, un idioma>. Hva er spesielt? | Ordene kommer fra gresk og er hankjønn selv om de slutter på -a | Ordene er hunkjønn, men kan bare brukes med <un> | Ordene er engelske og har ikke kjønn || Mange ord på -ma er greske og hankjønn: <el problema, el tema, el clima>.
34N Hvorfor heter det <la foto> med -o? | Det er en kortform av <la fotografía> | Alle ord med f er hunkjønn | Det er en skrivefeil som er blitt vanlig || <La moto> er på samme måte kort for <la motocicleta>.
45N Hva er forskjellen på <el capital> og <la capital>? | <El capital> er penger, <la capital> er hovedstaden | <El capital> er hovedstaden, <la capital> er pengene | De betyr det samme || Noen få ord skifter betydning med kjønnet. <Madrid es la capital de España>.
45F Hvilke av ordene er hankjønn? | día ; mapa ; planeta | mano ; foto ; moto || <El día, el mapa, el planeta>, men <la mano, la foto, la moto>.
45T Skriv på spansk: et problem | un problema || <Problema> er hankjønn, enda det slutter på -a.
45T Skriv på spansk: hånda | la mano || <La mano> er hunkjønn, enda det slutter på -o.
5T Skriv på spansk: et kart og et bilde (fotografi) | un mapa y una foto / un mapa y una fotografía || To unntak i én oppgave: <un mapa>, <una foto>.
5T Skriv på spansk: byen og stasjonen | la ciudad y la estación || Ord på -dad og -ción er hunkjønn.`);
ferd({ id: "es8-kjonn", kap: "Slik virker språket", navn: "Hankjønn og hunkjønn", ikon: "el", om: "Når det heter el og la, un og una.",
  forklar: () => [
    { t: "Alle substantiv på spansk er **hankjønn** eller **hunkjønn**. Intetkjønn finnes ikke. Kjønnet bestemmer artikkelen.", f: tab([["", "Hankjønn", "Hunkjønn"], ["bestemt (boka, huset)", "<el libro>", "<la casa>"], ["ubestemt (ei bok, et hus)", "<un libro>", "<una casa>"]]) },
    { t: "Artikkelen står alltid **foran** ordet, også når norsk setter den bakerst.", f: linjer([[["el", "bla"], "gato"], [["la", "rosa"], "mesa"]]) + bokser([["Norsk: bakerst", "katt**en**, bord**et**", "graa"], ["Spansk: foran", "<el gato, la mesa>", "bla"]], { d: 1.8 }) },
    { t: "Endelsen hjelper deg nesten alltid.", f: tab([["Vanligvis hankjønn", "Vanligvis hunkjønn"], ["-o: <el queso>", "-a: <la silla>"], ["-or: <el color>", "-ción, -sión: <la canción>"], ["-aje: <el viaje>", "-dad: <la ciudad>"]]) },
    { t: "Ord på **-e** og konsonant kan være begge deler: <el coche, la noche, el pan, la flor>. Lær dem sammen med artikkelen, som om det var ett ord." },
    { t: "Noen vanlige ord bryter regelen. Disse må du kunne.", f: tab([["-a, men hankjønn", "-o, men hunkjønn"], ["<el día> (dagen)", "<la mano> (hånda)"], ["<el mapa> (kartet)", "<la foto> (bildet)"], ["<el problema> (problemet)", "<la moto> (motorsykkelen)"]]) }
  ], oppgave: grader([[KJ.art, KJ.sorter, KJ.ulik, av(KJSP)], [KJ.art, KJ.sorter, KJ.ulik, S.fyll(KJSET), av(KJSP)], [KJ.sorter, KJ.skriv, KJ.feil, S.fylle(KJSET), av(KJSP)], [KJ.skriv, KJ.bytt, KJ.feil, S.finn(KJSET), av(KJSP)], [KJ.bytt, KJ.feil, S.oversett(KJSET), S.rett(KJSET), av(KJSP)]]),
  rask: (r, n) => { const x = r.av(KG(n)), b = r.sjanse(.5); return { q: `___ <${x.w}>`, svar: `<${ELLA(x)[b ? 0 : 1]}>`, feil: b ? [`<${x.g === "m" ? "la" : "el"}>`, "<los>"] : [`<${x.g === "m" ? "una" : "un"}>`, "<unos>"] }; } });

/* ---------- Flertall ---------- */
const FLE = L(`el gato | kattene | 1
la casa | husene | 1
el libro | bøkene | 1
la mesa | bordene | 1
el amigo | vennene | 1
la manzana | eplene | 1
el coche | bilene | 1
la clase | klassene | 1
el tomate | tomatene | 1
el año | årene | 1
el profesor | lærerne | 2
la ciudad | byene | 2
el color | fargene | 2
el papel | papirene | 2
la flor | blomstene | 2
el árbol | trærne | 2
el ordenador | datamaskinene | 2
el mes | månedene | 2
el animal | dyrene | 2
la mujer | kvinnene | 2
el lápiz | blyantene | 3
el pez | fiskene | 3
la voz | stemmene | 3
la vez | gangene | 3
el juez | dommerne | 3
la canción | sangene | 4
la estación | stasjonene | 4
el ratón | musene | 4
el jardín | hagene | 4
el limón | sitronene | 4
el autobús | bussene | 4
el inglés | engelskmennene | 4
la habitación | rommene | 4
el calcetín | sokkene | 4
el león | løvene | 4`).map(x => { const [s, nb, k] = del(x); return { s, nb, k: +k, o: s.split(" ")[1], fem: s.startsWith("la") }; });
const FLR = ["", "Slutter ordet på vokal, legger du til **-s**.", "Slutter ordet på konsonant, legger du til **-es**.", "-z blir til -c- foran -es: <lápiz, lápices>.", "Med -es på slutten trenger ordet ikke aksenten lenger: <canción, canciones>. Trykket er på samme sted."], FL = (x) => F.es.flertall(x.s), FLO = x => FL(x).split(" ")[1], FLK = n => FLE.filter(x => x.k <= [1, 2, 3, 4, 4][n - 1] && (n < 5 || x.k > 1)), ub = x => x.fem ? "unas" : "unos", bf = x => x.fem ? "las" : "los";
const flfeil = x => [...new Set([x.o + "s", x.o + "es", x.o + "ses", x.o.replace(/z$/, "zes"), F.es.uten(x.o) + "es", x.o.replace(/s?$/, "ses"), x.o])].filter(w => w !== FLO(x));
const FT = {
  velg: (r, n) => { const x = r.av(FLK(n)); return { type: "valg", ...ES, sp: `Hva er flertall av <${x.s}>?`, svar: FL(x), feil: r.trekk([`${bf(x)} ${flfeil(x)[0]}`, `${bf(x)} ${flfeil(x)[1]}`, `${x.fem ? "la" : "el"} ${FLO(x)}`, `${x.fem ? "los" : "las"} ${FLO(x)}`], 3), losning: `<${x.s}, ${FL(x)}> (${x.nb}). ${FLR[x.k]} Artikkelen blir <${bf(x)}>.` }; },
  skriv: (r, n) => { const x = r.av(FLK(n)), u = n > 3 && r.sjanse(.4), sing = u ? `${x.fem ? "una" : "un"} ${x.o}` : x.s, fl = u ? `${ub(x)} ${FLO(x)}` : FL(x); return { type: "tekst", ...ES, ...(n > 3 ? { aksent: true } : {}), sp: `Skriv i flertall${u ? "" : `, altså «${x.nb}»`}: <${sing}>`, svar: [fl], hint: u ? "<Un> blir <unos>, og <una> blir <unas>." : "Både artikkelen og ordet må endres.", losning: `<${sing}, ${fl}>. ${FLR[x.k]}` }; },
  en: (r, n) => { const x = r.av(FLK(n)); return { type: "tekst", ...ES, sp: `Skriv i entall: <${FL(x)}>`, svar: [x.s, x.o], losning: `<${FL(x)}> er flertall av <${x.s}>. ${FLR[x.k]}` }; },
  par: (r, n) => { const l = r.trekk(FLK(n), 4); return { type: "par", ...ES, sp: "Koble entall og flertall.", par: l.map(x => [x.s, FL(x)]), losning: l.map(x => `<${x.s}, ${FL(x)}>`).join(". ") + "." }; },
  sorter: (r, n) => { const a = r.trekk(FLE.filter(x => x.k === 1), 3), b = r.trekk(FLE.filter(x => x.k === 2), 3), c = r.trekk(FLE.filter(x => x.k === 3), 2), tre = n > 2; return { type: "sorter", sp: "Hva skjer med ordet i flertall?", kurver: ["Får <-s>", "Får <-es>", ...(tre ? ["<-z> blir <-ces>"] : [])], ting: r.bland([...a.map(x => [`<${x.o}>`, 0]), ...b.map(x => [`<${x.o}>`, 1]), ...(tre ? c.map(x => [`<${x.o}>`, 2]) : [])]), losning: `Vokal får -s, konsonant får -es${tre ? ", og -z blir -ces" : ""}: <${[...a, ...b, ...(tre ? c : [])].map(FLO).join(", ")}>.` }; },
  art: (r, n) => { const x = r.av(FLK(n)); return { type: "fyll", ...ES, sp: `Velg artikkelen i flertall. (${stor(x.nb)}, og «noen …».)`, tekst: `[${bf(x)}|${x.fem ? "los" : "las"}|${x.fem ? "la" : "el"}] ${FLO(x)} y [${ub(x)}|${x.fem ? "unos" : "unas"}|${x.fem ? "una" : "un"}] ${FLO(x)}`, losning: `<${x.s}> er ${x.fem ? "hunkjønn" : "hankjønn"}, så flertall er <${bf(x)}> og <${ub(x)}>.` }; },
  antall: (r, n) => { const x = r.av(FLK(n)), t = r.hel(2, 12); return { type: "tekst", ...ES, sp: `Skriv på spansk, med tallet i bokstaver: **${t}** og flertall av <${x.o}>`, svar: [`${TO(t)} ${FLO(x)}`], hint: `Begynn med <${TO(t)}>, og sett så ordet i flertall uten artikkel.`, losning: `<${stor(TO(t))} ${FLO(x)}>. ${FLR[x.k]}` }; }
};
const FLSET = setninger(`Tengo dos [gatos|gato|gates]. | Jeg har to katter. | s | (gato)
Los [libros|libro|libres] están en la mesa. | Bøkene er på bordet. | s | (libro)
Compro cinco [manzanas|manzana|manzanos]. | Jeg kjøper fem epler. | s | (manzana)
[Las|Los|La] casas son blancas. | Husene er hvite. | a | (la)
[Los|El|Las] profesores son simpáticos. | Lærerne er hyggelige. | a | (el)
Madrid y Bogotá son [ciudades|ciudads|ciudad]. | Madrid og Bogotá er byer. | es | (ciudad)
Las [flores|flors|flor] son amarillas. | Blomstene er gule. | es | (flor)
Necesito tres [papeles|papels|papel]. | Jeg trenger tre papirer. | es | (papel)
En el jardín hay [unos|unas|un] árboles. | I hagen er det noen trær. | u | (un) | = Hay unos árboles en el jardín.
El año tiene doce [meses|mes|mesos]. | Året har tolv måneder. | es | (mes)
Tengo dos [lápices|lápizes|lápiz] rojos. | Jeg har to røde blyanter. | z | (lápiz)
Los [peces|pezes|pez] viven en el agua. | Fiskene lever i vannet. | z | (pez)
Canto las [canciones|cancións|canción] de Navidad. | Jeg synger julesangene. | ak | (canción)
Los [autobuses|autobús|autobúses] son verdes. | Bussene er grønne. | ak | (autobús)`, {
  s: "Vokal på slutten: legg til -s.", a: "Artikkelen må også i flertall: <el> blir <los>, <la> blir <las>.", es: "Konsonant på slutten: legg til -es.", u: "<Un> blir <unos>, og <una> blir <unas>. Det betyr «noen».", z: "-z blir -c- foran -es.", ak: "Med -es på slutten trenger ordet ikke aksenten lenger." });
const FLSP = sp(`12N Hvordan får <casa> flertall? | <casas> | <casaes> | <casan> | <casar> || Vokal på slutten: bare -s.
12N Hvordan får <flor> flertall? | <flores> | <flors> | <florer> | <floras> || Konsonant på slutten: -es.
12P Artiklene i entall og flertall | el = los / la = las / un = unos / una = unas || <El> blir <los>, ikke «els».
23N Hvorfor kan <los hermanos> bety både «brødrene» og «søsknene»? | Hankjønn flertall brukes også om grupper med begge kjønn | Ordet har to ulike uttaler på spansk | Det er bare en skrivefeil i ordbøkene || Med én bror i flokken blir det <los hermanos>. Bare søstre er <las hermanas>.
34N Hvilket ord er skrevet riktig? | <los lápices> | <los lápizes> | <los lápiz> | <los lapizes> || -z blir -c- foran e. Uttalen er den samme.
34E Det er mandag i dag. Hvordan sier du «på mandager»? | los lunes | los luneses | las lunes | los lunas || Ukedagene fra mandag til fredag slutter på -s og er like i entall og flertall: <el lunes, los lunes>. Men: <los sábados>.
45F Hvilke ord får **ikke** ny endelse i flertall? | el lunes ; el paraguas ; el cumpleaños | el lápiz ; el autobús ; el mes || <Los lunes, los paraguas> (paraplyene), <los cumpleaños>. Ord med trykksvak siste stavelse på -s er like.
45A Skriv i flertall: <el joven> (den unge) | los jóvenes || Trykket blir på samme sted, og derfor må aksenten *inn*: <joven, jóvenes>. Det samme skjer i <examen, exámenes>.
45T Skriv på spansk: tre byer | tres ciudades || Konsonant på slutten gir -es: <ciudad, ciudades>.
45T Skriv på spansk: noen venninner | unas amigas / algunas amigas || <Una amiga> blir <unas amigas>.
5T Skriv hele setningen i flertall: <El gato es negro.> | Los gatos son negros. || Alt skifter: artikkel, substantiv, verb og adjektiv.
5T Skriv hele setningen i flertall: <La flor es roja.> | Las flores son rojas. || Alt skifter: <la> blir <las>, <flor> blir <flores>, <es> blir <son>, <roja> blir <rojas>.
5T Skriv hele setningen i entall: <Los coches son caros.> | El coche es caro. || <Los> blir <el>, <son> blir <es>.`);
ferd({ id: "es8-flertall", kap: "Slik virker språket", navn: "Flertall", ikon: "+s", om: "Én bok, mange bøker, og hva som skjer med artikkelen.",
  forklar: () => [
    { t: "Regelen er kort. Vokal på slutten: **-s**. Konsonant på slutten: **-es**.", f: linjer([["el gato", "→", ["los gatos", "gronn", "vokal: -s"]], ["la flor", "→", ["las flores", "bla", "konsonant: -es"]]]) },
    { t: "Artikkelen må også i flertall. <Unos> og <unas> betyr «noen».", f: tab([["Entall", "Flertall"], ["<el>", "<los>"], ["<la>", "<las>"], ["<un>", "<unos>"], ["<una>", "<unas>"]]) },
    { t: "Slutter ordet på **-z**, blir den til **-c-**. Slutter det på **-ción**, forsvinner aksenten.", f: feilrett([["los lápizes", "los lápices"], ["las canciónes", "las canciones"]]) },
    { t: "Er det både gutter og jenter i gruppa, brukes hankjønn: <los amigos> kan være venner og venninner. Noen velger heller å skrive <los amigos y las amigas>, eller et ord som passer for alle, som <la clase>." },
    { t: "I en setning må alt som hører sammen, stå i flertall.", f: linje([["Los", "bla"], ["gatos", "bla"], ["son", "gronn"], ["negros", "bla"], "."]) }
  ], oppgave: grader([[FT.velg, FT.par, FT.art, FT.sorter, av(FLSP)], [FT.velg, FT.par, FT.sorter, S.fyll(FLSET), FT.art, av(FLSP)], [FT.velg, FT.skriv, FT.sorter, S.fylle(FLSET), av(FLSP)], [FT.skriv, FT.en, S.skriv(FLSET), S.finn(FLSET), av(FLSP)], [FT.skriv, FT.antall, S.oversett(FLSET), S.rett(FLSET), av(FLSP), av(FLSP)]]),
  rask: (r, n) => { const x = r.av(FLK(n)); return { q: `<${x.o} →>`, svar: `<${FLO(x)}>`, feil: flfeil(x).slice(0, 3).map(w => `<${w}>`) }; } });

/* ---------- Adjektiv ---------- */
const ADJ = L(`rojo rød
blanco hvit
negro svart
pequeño liten
bonito pen
nuevo ny
alto høy
simpático hyggelig
caro dyr
divertido morsom
largo lang
barato billig
grande stor
verde grønn
inteligente smart
interesante interessant
fuerte sterk
azul blå
gris grå
fácil lett
difícil vanskelig
joven ung
español spansk
noruego norsk
trabajador flittig
feliz glad`).map(x => x.split(" ")), abøy = (a, fem, fl) => { const s = a === "español" || a === "trabajador" ? (fem ? a + "a" : a) : fem && a.endsWith("o") ? a.slice(0, -1) + "a" : a; return !fl ? s : a === "joven" ? "jóvenes" : s.endsWith("z") ? s.slice(0, -1) + "ces" : /[aeo]$/.test(s) ? s + "s" : s + "es"; }, afire = a => [abøy(a), abøy(a, 1), abøy(a, 0, 1), abøy(a, 1, 1)];
const AGR = a => a.endsWith("o") || a === "español" || a === "trabajador" ? `<${stor(a)}> har fire former: <${afire(a).join(", ")}>.` : `<${stor(a)}> er likt i hankjønn og hunkjønn. Flertall er <${abøy(a, 0, 1)}>.`;
const APAR = L(`casa f blanco bonito pequeño nuevo caro grande gris
coche m rojo negro nuevo caro pequeño azul verde
gato m negro blanco pequeño bonito gris grande
silla f rojo negro nuevo barato azul verde
libro m interesante nuevo divertido largo caro difícil español
chica f alto simpático divertido inteligente joven noruego trabajador
chico m alto simpático divertido inteligente joven noruego trabajador
profesora f simpático español joven inteligente noruego divertido
canción f bonito nuevo largo español noruego divertido
ciudad f grande bonito pequeño interesante caro español noruego
examen m fácil difícil largo interesante
bicicleta f nuevo rojo caro barato verde azul
perro m pequeño negro blanco grande inteligente fuerte feliz
flor f amarillo rojo blanco bonito pequeño azul`).map(x => { const [w, g, ...a] = x.split(" "); return { w, f: g === "f" ? 1 : 0, a: a.filter(q => ADJ.some(y => y[0] === q)) }; });
const SNB = { casa: "hus", coche: "bil", gato: "katt", silla: "stol", libro: "bok", chica: "jente", chico: "gutt", profesora: "lærer (kvinne)", "canción": "sang", ciudad: "by", examen: "prøve", bicicleta: "sykkel", perro: "hund", flor: "blomst" }, SFL = w => w === "examen" ? "exámenes" : F.es.flertall("la " + w).split(" ")[1], anb = a => ADJ.find(x => x[0] === a)[1];
const atrekk = (r, n, fl = n > 1 && r.sjanse(.5)) => { const x = r.av(APAR), a = r.av(n < 3 ? x.a.filter(q => q.endsWith("o")).concat(x.a.filter(q => q === "grande")).slice(0, 6).concat(x.a.every(q => !q.endsWith("o")) ? x.a : []) : x.a); return { x, a, fl, ok: abøy(a, x.f, fl), art: (fl ? (x.f ? "unas " : "unos ") : x.f ? "una " : "un "), w: fl ? SFL(x.w) : x.w }; };
const alos = t => `<${stor(t.art)}${t.w} ${t.ok}>: <${t.w}> er ${t.x.f ? "hunkjønn" : "hankjønn"} og ${t.fl ? "flertall" : "entall"}. ${AGR(t.a)}`;
const ETTER = /^(rojo|blanco|negro|verde|azul|gris|español|noruego)$/;   // farger og nasjonaliteter står alltid etter; «una bonita casa» er derimot også riktig spansk
const AT = {
  fyll: (r, n) => { const t = atrekk(r, n), f = [...new Set([...afire(t.a), t.a.endsWith("o") ? t.a.slice(0, -1) + "e" : t.a + "s"])].filter(q => q !== t.ok); return { type: "fyll", ...ES, sp: `Velg riktig form av <${t.a}> (${anb(t.a)}).`, tekst: `${t.art}${t.w} [${[t.ok, ...r.trekk(f, 3)].join("|")}]`, losning: alos(t) }; },
  skriv: (r, n) => { const t = atrekk(r, n); return { type: "tekst", ...ES, sp: `Skriv riktig form av <${t.a}> (${anb(t.a)}): <${t.art}${t.w} ____>`, svar: [t.ok, `${t.art}${t.w} ${t.ok}`], hint: `<${stor(t.w)}> er ${t.x.f ? "hunkjønn" : "hankjønn"}. Er det én eller flere?`, losning: alos(t) }; },
  sorter: (r) => { const a = r.trekk(ADJ.filter(x => x[0].endsWith("o")), 4), b = r.trekk(ADJ.filter(x => /[eslz]$/.test(x[0]) && x[0] !== "español"), 3); return { type: "sorter", sp: "Får ordet egen form i hunkjønn, eller er det likt?", kurver: ["Skifter -o til -a", "Likt i begge kjønn"], ting: r.bland([...a.map(x => [`<${x[0]}>`, 0]), ...b.map(x => [`<${x[0]}>`, 1])]), losning: `Ord på -o får -a: <${a.map(x => abøy(x[0], 1)).join(", ")}>. Ord på -e og de fleste på konsonant er like: <${b.map(x => x[0]).join(", ")}>.` }; },
  plass: (r, n) => { const x = r.av(APAR.filter(y => y.a.some(q => ETTER.test(q)))), a = r.av(x.a.filter(q => ETTER.test(q))), t = { x, a, fl: false, ok: abøy(a, x.f, false), art: x.f ? "una " : "un ", w: x.w }, gal = abøy(t.a, !t.x.f), l = [`${t.art}${t.ok} ${t.w}`, gal !== t.ok ? `${t.art}${t.w} ${gal}` : `${t.x.f ? "un" : "una"} ${t.w} ${t.ok}`, `${t.x.f ? "un " : "una "}${t.ok} ${t.w}`]; return { type: "valg", ...ES, sp: `Hvordan skriver du dette riktig? (${SNB[t.x.w]} + ${anb(t.a)})`, svar: `${t.art}${t.w} ${t.ok}`, feil: l, losning: `Beskrivelsen står etter substantivet. ${alos(t)}` }; },
  feil: (r, n) => { const l = r.trekk(APAR, 4).map(x => { const a = r.av(x.a.filter(q => q.endsWith("o")).concat(x.a).slice(0, 5)); return { x, a }; }), i = l.findIndex(t => t.a.endsWith("o")), biter = l.map((t, k) => `<${t.x.f ? "una" : "un"} ${t.x.w} ${abøy(t.a, k === i ? !t.x.f : t.x.f)}>`); return i < 0 ? AT.fyll(r, n) : { type: "merk", sp: "Ett av uttrykkene har feil form. Trykk på det.", biter, svar: [i], losning: `<${l[i].x.f ? "una" : "un"} ${l[i].x.w} ${abøy(l[i].a, l[i].x.f)}>. ${AGR(l[i].a)}` }; },
  par: (r) => { const a = r.av(ADJ.filter(x => x[0].endsWith("o")).map(x => x[0])), o = afire(a), ting = [["un coche", "una silla", "unos coches", "unas sillas"], ["el libro", "la casa", "los libros", "las casas"]], folk = [["el chico", "la chica", "los chicos", "las chicas"]], w = r.av(a === "largo" ? [["el examen", "la canción", "los exámenes", "las canciones"]] : /^(simpático|divertido|alto|noruego)$/.test(a) ? folk : /^(blanco|negro|bonito|pequeño)$/.test(a) ? [...ting, ["un gato", "una gata", "unos gatos", "unas gatas"]] : ting); return { type: "par", ...ES, sp: `Koble hver form av <${a}> til riktig ord.`, par: w.map((q, i) => [q, o[i]]), losning: AGR(a) }; }
};
const ADSET = setninger(`Mi casa es [blanca|blanco|blancos]. | Huset mitt er hvitt. | f | (blanco)
Tengo un perro [negro|negra|negros]. | Jeg har en svart hund. | m | (negro)
La profesora es [simpática|simpático|simpáticas]. | Læreren er hyggelig. | f | (simpático)
Es una ciudad [bonita|bonito|bonitas]. | Det er en pen by. | f | (bonito)
Los libros son [caros|caras|caro]. | Bøkene er dyre. | mf | (caro)
Mis amigas son [divertidas|divertidos|divertida]. | Venninnene mine er morsomme. | ff | (divertido)
Tengo una bicicleta [verde|verda|verdes]. | Jeg har en grønn sykkel. | e | (verde)
Las sillas son [rojas|rojos|roja]. | Stolene er røde. | ff | (rojo)
Los exámenes son [difíciles|difícil|difícilos]. | Prøvene er vanskelige. | k | (difícil)
Compro dos camisetas [azules|azul|azulas]. | Jeg kjøper to blå T-skjorter. | k | (azul)
Tus primos son [altos|altas|alto]. | Fetterne dine er høye. | mf | (alto)
Es una canción [española|español|españolas]. | Det er en spansk sang. | esp | (español)
Mi hermana es muy [trabajadora|trabajador|trabajadoras]. | Søsteren min er veldig flittig. | esp | (trabajador)
Los perros [grandes|grande|grandos] son tranquilos. | De store hundene er rolige. | e | (grande)
Tenemos muchos amigos [noruegos|noruegas|noruego]. | Vi har mange norske venner. | mf | (noruego)`, {
  f: "Hunkjønn entall: -o blir -a.", m: "Hankjønn entall: -o. Beskrivelsen står etter substantivet.", mf: "Hankjønn flertall: -os.", ff: "Hunkjønn flertall: -as.", e: "Ord på -e er like i begge kjønn, og får -s i flertall.", k: "Ord på konsonant er like i begge kjønn, og får -es i flertall.", esp: "<Español> og <trabajador> er unntak blant ordene på konsonant: de får -a i hunkjønn." });
const ADSP = sp(`12N Hvor står adjektivet vanligvis på spansk? | Etter substantivet | Foran substantivet | Først i setningen || <Un gato negro>: katten først, fargen etter.
12P Hva hører sammen? | un chico alto = en høy gutt / una chica alta = en høy jente / unos chicos altos = noen høye gutter / unas chicas altas = noen høye jenter || -o, -a, -os, -as.
23N Jonas og Amina er hyggelige. Hvilken form av <simpático> bruker du? | <simpáticos> | <simpáticas> | <simpática> | <simpático> || En gutt og en jente sammen: hankjønn flertall.
23N Lucía og Camila er høye. Hvilken form av <alto> bruker du? | <altas> | <altos> | <alta> | <alto> || Bare jenter: hunkjønn flertall.
34N Hva er forskjellen på <un amigo viejo> og <un viejo amigo>? | Den første er gammel av år, den andre har du kjent lenge | Den første har du kjent lenge, den andre er gammel av år | De betyr det samme, men den andre er høfligere || Noen få adjektiv kan stå foran, og da skifter betydningen.
34N Hvorfor heter det <un buen amigo> og ikke <un bueno amigo>? | <Bueno> mister -o foran et ord i hankjønn entall | <Buen> er et annet ord som betyr «eneste» | <Bueno> brukes bare om mat || <Bueno> og <malo> blir <buen> og <mal> foran hankjønn entall: <un buen libro, un mal día>.
45G Fyll ut med riktig form av <bueno> og <grande>. | Es un [buen|bueno|buena] libro. Barcelona es una [gran|grande|granda] ciudad. || Foran substantivet blir <bueno> til <buen> i hankjønn, og <grande> blir <gran>. <Una gran ciudad> er en flott by. || Begge kortes ned foran substantivet.
45T Skriv i flertall: <la chica noruega> | las chicas noruegas || Alle tre ordene får flertall.
45T Skriv i hunkjønn: <un chico alto y simpático> | una chica alta y simpática || Artikkel, substantiv og begge adjektivene skifter.
45T Skriv på spansk: et pent hus | una casa bonita / una casa linda / una casa hermosa / una casa preciosa / una bonita casa / una linda casa / una hermosa casa || <Casa> er hunkjønn: <bonita>. I Latin-Amerika sier mange <linda>.
45T Skriv på spansk: to røde biler | dos coches rojos / dos carros rojos / dos autos rojos || Flertall: <rojos>, og etter substantivet.
5T Rett setningen: <Mis hermanas son alto y rubio.> | Mis hermanas son altas y rubias. || <Hermanas> er hunkjønn flertall: <altas y rubias>.
5T Rett setningen: <Es una difícil examen.> | Es un examen difícil. || <Examen> er hankjønn, og adjektivet står etter.
5G Fyll ut det Mateo skriver om byen sin. (<grande, bonito, simpático>) | La Ciudad de México es muy [grande]. El centro es [bonito], y las personas son [simpáticas]. || Mexico by er en veldig stor by. Sentrum er pent, og menneskene er hyggelige. || <Centro> er hankjønn, og <personas> er hunkjønn flertall.`);
ferd({ id: "es8-adjektiv", kap: "Slik virker språket", navn: "Adjektiv: hvitt hus, casa blanca", ikon: "-o/a", om: "Beskrivelsen står etter ordet og retter seg etter det.",
  forklar: () => [
    { t: "To ting er annerledes enn på norsk. Adjektivet står **etter** substantivet, og det retter seg etter både kjønn og tall.", f: linje(["una", ["casa", "rosa", "hus, hunkjønn"], ["blanca", "rosa", "hvit, hunkjønn"]]) },
    { t: "Ord på **-o** har fire former.", f: tab([["", "Entall", "Flertall"], ["hankjønn", "<un gato negro>", "<dos gatos negros>"], ["hunkjønn", "<una casa negra>", "<dos casas negras>"]]) },
    { t: "Ord på **-e** og **konsonant** er like i begge kjønn. De har bare entall og flertall.", f: tab([["Entall", "Flertall"], ["<un coche verde>, <una casa verde>", "<coches verdes>, <casas verdes>"], ["<un libro azul>, <una silla azul>", "<libros azules>, <sillas azules>"]]) },
    { t: "Nasjonaliteter på konsonant og ord på **-dor** er unntak. De får **-a** i hunkjønn.", f: tab([["Hankjønn", "Hunkjønn"], ["<español>", "<española> (spansk)"], ["<inglés>", "<inglesa> (engelsk)"], ["<trabajador>", "<trabajadora> (flittig)"]]) },
    { t: "Regelen gjelder også når det står <es> eller <son> imellom.", f: feilrett([["Lucía es simpático.", "Lucía es simpática."], ["Los libros son caro.", "Los libros son caros."]]) },
    { t: "<Bueno> (god) og <grande> (stor) kan også stå foran. Da blir <bueno> til <buen> i hankjønn, og <grande> blir <gran> i begge kjønn. <Una gran ciudad> er en flott by.", f: tab([["Etter", "Foran"], ["<un libro bueno>", "<un buen libro>"], ["<una idea buena>", "<una buena idea>"], ["<una ciudad grande> (stor)", "<una gran ciudad> (flott)"]]) }
  ], oppgave: grader([[AT.fyll, AT.plass, AT.par, AT.sorter, av(ADSP)], [AT.fyll, AT.plass, AT.par, S.fyll(ADSET), AT.sorter, av(ADSP)], [AT.fyll, AT.skriv, AT.feil, S.fyll(ADSET), av(ADSP), AT.sorter], [AT.skriv, AT.feil, S.skriv(ADSET), S.finn(ADSET), av(ADSP)], [AT.skriv, S.oversett(ADSET), S.rett(ADSET), av(ADSP), av(ADSP)]]),
  rask: (r, n) => { const t = atrekk(r, n), f = afire(t.a).filter((q, i, l) => q !== t.ok && l.indexOf(q) === i); return { q: `<${t.art}${t.w}> + <${t.a}>`, svar: `<${t.ok}>`, feil: [...f, t.a + (t.a.endsWith("o") ? "n" : "as"), t.a.slice(0, -1) + "is"].filter((q, i, l) => q !== t.ok && l.indexOf(q) === i).slice(0, 3).map(q => `<${q}>`) }; } });

/* ---------- Ser og tener ---------- */
const SERSET = setninger(`Yo [soy|eres|es] Lucía. | Jeg er Lucía. | s | (ser)
Mateo [es|soy|eres] de México. | Mateo er fra Mexico. | s | (ser)
Yo [tengo|tienes|soy] un perro. | Jeg har en hund. | t | (tener)
¿[Eres|Soy|Somos] de Colombia? | Er du fra Colombia? | s | (ser) | = ¿Es de Colombia? / ¿Es usted de Colombia? / ¿Usted es de Colombia?
Camila [tiene|tengo|es] una guitarra. | Camila har en gitar. | t | (tener)
[Tengo|Soy|Tiene] trece años. | Jeg er tretten år. | al | (tener)
Mi hermano [tiene|es|tengo] diez años. | Broren min er ti år. | al | (tener)
Nosotros [somos|sois|son] amigos. | Vi er venner. | s | (ser)
¿[Tienes|Tengo|Eres] hermanos? | Har du søsken? | t | (tener) | = ¿Tiene hermanos? / ¿Tiene usted hermanos? / ¿Usted tiene hermanos?
Mis padres [son|es|somos] simpáticos. | Foreldrene mine er hyggelige. | s | (ser)
Nosotros [tenemos|tenéis|somos] clase de español. | Vi har spansktime. | t | (tener) | = Tenemos clase de español.
[Tengo|Soy|Estoy] hambre. | Jeg er sulten. | hs | (tener)
Lucía y Hugo [son|es|sois] hermanos. | Lucía og Hugo er søsken. | s | (ser)
¿Vosotros [sois|somos|son] de Madrid? | Er dere fra Madrid? | s | (ser) | = ¿Ustedes son de Madrid?
Ellos [tienen|tiene|son] una casa grande. | De har et stort hus. | t | (tener)
Mi abuela [tiene|es|tienen] sed. | Bestemoren min er tørst. | hs | (tener)
¿[Tenéis|Tenemos|Sois] un mapa, chicos? | Har dere et kart, folkens? | t | (tener) | = ¿Chicos, tenéis un mapa? / Chicos, ¿tenéis un mapa? / +Tienen
No [tenemos|somos|tienes] deberes hoy. | Vi har ikke lekser i dag. | t | (tener) | = Hoy no tenemos deberes.
Mis hermanas [tienen|son|tiene] quince y dieciocho años. | Søstrene mine er femten og atten år. | al | (tener)`, {
  s: "<Ser> er «å være» om hvem noen er, hvordan de er, og hvor de er fra: <soy, eres, es, somos, sois, son>.", t: "<Tener> er «å ha»: <tengo, tienes, tiene, tenemos, tenéis, tienen>.", al: "Alder **har** man på spansk: <Tengo trece años>, ordrett «jeg har tretten år».", hs: "Sult og tørst **har** man: <tengo hambre, tengo sed>." });
const SERSP = sp(`12C <Es> eller <tiene>? | es: simpático ; de Bogotá ; mi hermano / tiene: trece años ; un gato ; los ojos verdes || Hvem, hvordan og hvorfra: <es>. Ting, alder og utseende man *har*: <tiene>.
12N Hvordan sier du hvor gammel du er på spansk? | «Jeg har tretten år» | «Jeg er tretten år» | «Jeg fyller tretten» | «Min alder er tretten» || <Tengo trece años.> Alder er noe man har.
12N Hvorfor kan <yo> droppes i <soy de Oslo>? | Verbet viser allerede hvem det er | Det er uhøflig å snakke om seg selv | <Yo> brukes bare i spørsmål || <Soy> kan bare bety «jeg er». Personordet brukes når du vil understreke hvem.
23P Hvem er det? | soy = jeg / eres = du / somos = vi / son = de || <Son> brukes også med <ustedes>.
23P Hvem er det? | tengo = jeg / tienes = du / tenemos = vi / tienen = de || Legg merke til at <e> blir <ie> i <tienes, tiene, tienen>.
23F Hvilke av disse uttrykkes med <tener> på spansk? | å være tretten år ; å være sulten ; å ha en hund | å være fra Norge ; å være høy || <Tengo trece años, tengo hambre, tengo un perro>, men <soy de Noruega, soy alto>.
34G Velg riktig verb. | Thiago [es|tiene] de Buenos Aires, [tiene|es] trece años y [tiene|es] los ojos verdes. || Han *er* fra, men *har* år og øyne.
34N Thiago fra Argentina sier <vos sos> og <vos tenés>. Hva betyr det? | Du er, og du har | Vi er, og vi har | De er, og de har | Dere er, og dere har || I Argentina, Uruguay og flere andre land brukes <vos> i stedet for <tú>. <Tú eres> og <tú tienes> blir forstått overalt.
34N Når du snakker til to venner i Spania, sier du <sois>. Hva sier Camila i Bogotá til to venner? | <ustedes son> | <vosotros sois> | <ellos somos> | <vos sos> || I Latin-Amerika brukes <ustedes> om «dere», også til venner.
45T Svar på spansk med hel setning: <¿Cuántos años tienes?> Du er fjorten. | Tengo catorce años. / Yo tengo catorce años. / Tengo catorce. || Alder har man: <Tengo catorce años>.
45T Svar på spansk med hel setning: <¿De dónde eres?> Du er fra Norge. | Soy de Noruega. / Yo soy de Noruega. / Soy noruego. / Soy noruega. || <Ser de> er å være fra et sted.
45T Skriv spørsmålet på spansk: Hvor gammel er søsteren din? | ¿Cuántos años tiene tu hermana? / ¿Qué edad tiene tu hermana? / ¿Tu hermana cuántos años tiene? || Ordrett «hvor mange år har søsteren din?»
45G Skriv riktig form av <ser> eller <tener>. | [Soy] Amina. [Tengo] trece años y [soy] de Oslo. Mis padres [son] muy simpáticos. No [tengo] perro. || Jeg er Amina. Jeg er 13 år og fra Oslo. Foreldrene mine er veldig hyggelige. Jeg har ikke hund. || Navn, sted og egenskaper: <ser>. Alder og kjæledyr: <tener>.
5G Skriv riktig form av <ser> eller <tener>. | Nosotros [somos] cinco en casa. Mi abuelo [tiene] ochenta años y [es] muy fuerte. Mis hermanas [tienen] un conejo. || Vi er fem hjemme. Bestefaren min er åtti år og veldig sterk. Søstrene mine har en kanin. || Antall personer: <somos cinco>.
5T Rett setningen: <Mi primo es doce años.> | Mi primo tiene doce años. || Alder tar alltid <tener>.
5T Rett setningen: <Nosotros son de Noruega.> | Nosotros somos de Noruega. / Somos de Noruega. / Nosotras somos de Noruega. / Ellos son de Noruega. || Med <nosotros> heter det <somos>.`);
ferd({ id: "es8-ser", kap: "Slik virker språket", navn: "Å være og å ha: ser og tener", ikon: "ser", om: "To uregelmessige verb du bruker hele tiden.",
  forklar: () => [
    { t: "<Ser> betyr å **være**: hvem noen er, hvordan de er, og hvor de er fra. Formene må læres utenat.", f: F.es.skjema("ser", "presente") },
    { t: "<Tener> betyr å **ha**. <Tengo> har fått en g, og <e> blir <ie> i tre av formene.", f: F.es.skjema("tener", "presente") },
    { t: "Verbet viser hvem det er. Derfor trenger du sjelden <yo, tú> og de andre.", f: linjer([[["Soy", "bla", "jeg er"], "de Oslo."], [["Tienes", "gronn", "du har"], "un gato."]]) },
    { t: "Her er det lett å tenke norsk. På spansk **har** man alder, sult og tørst.", f: feilrett([["Soy trece años.", "Tengo trece años."], ["Soy hambre.", "Tengo hambre."]]) },
    { t: "Det finnes ett verb til for å være: <estar>, om hvor noe er og hvordan noen har det (<¿Cómo estás?>). Det lærer du mer om på 9. trinn." }
  ], oppgave: grader([[bøy(["ser", "tener"]), S.fyll(SERSET), S.betyr(SERSET), av(SERSP)], [bøy(["ser", "tener"]), S.fyll(SERSET), S.hor(SERSET), S.bygg(SERSET), av(SERSP)], [bøy(["ser", "tener"]), S.fylle(SERSET), S.bygg(SERSET), S.skriv(SERSET), av(SERSP)], [bøy(["ser", "tener"]), S.skriv(SERSET), S.finn(SERSET), S.bygg(SERSET), av(SERSP)], [bøy(["ser", "tener"]), S.oversett(SERSET), S.rett(SERSET), S.diktat(SERSET), av(SERSP), av(SERSP)]]), rask: S.rask(SERSET) });
}
