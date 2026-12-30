/* Spansk, 8. trinn (verb, spørsmål, lese, lytte og skrive). Formatet står i OPPSKRIFT.md, planen i plan/spansk-8.js og hjelperne i tegn/spansk.js. */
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

/* ============================================================ VERB I NÅTID ============================================================ */
const ARV = "hablar estudiar escuchar cantar bailar comprar cocinar nadar trabajar viajar dibujar tomar mirar visitar ganar".split(" ");
const ARSET = setninger(`Yo [hablo|habla|hablas] español. | Jeg snakker spansk. | yo | (hablar)
Lucía [baila|bailo|bailas] flamenco. | Lucía danser flamenco. | el | (bailar)
Tú [cantas|canto|canta] muy bien. | Du synger veldig bra. | tu | (cantar) | = Cantás muy bien.
Mi padre [trabaja|trabajo|trabajan] en un hospital. | Faren min jobber på et sykehus. | el | (trabajar)
Yo [escucho|escucha|escuchan] música. | Jeg hører på musikk. | yo | (escuchar)
¿[Estudias|Estudio|Estudian] inglés? | Lærer du engelsk på skolen? | tu | (estudiar)
Camila [monta|monto|montan] en bici. | Camila sykler. | el | (montar) | = Camila anda en bici.
Nosotros [cocinamos|cocinan|cocináis] pasta. | Vi lager pasta. | nos | (cocinar)
Mis abuelos [viajan|viajamos|viaja] a Chile. | Besteforeldrene mine reiser til Chile. | ellos | (viajar)
Mateo y yo [dibujamos|dibujan|dibujo] un gato. | Mateo og jeg tegner en katt. | nos2 | (dibujar) | = Yo y Mateo dibujamos un gato.
¿Vosotros [habláis|hablan|hablamos] noruego? | Snakker dere norsk? | vos | (hablar) | = ¿Ustedes hablan noruego?
Los chicos [nadan|nada|nadamos] en el mar. | Guttene svømmer i havet. | ellos | (nadar)
Yo no [compro|compra|compras] café. | Jeg kjøper ikke kaffe. | yo | (comprar)
Thiago y Camila [hablan|hablamos|habla] por teléfono. | Thiago og Camila snakker i telefonen. | ellos | (hablar) | = Camila y Thiago hablan por teléfono.
¿[Tomas|Toman|Tomo] el autobús? | Tar du bussen? | tu | (tomar) | = ¿Coges el autobús?
Mi equipo [gana|gano|ganan] el partido. | Laget mitt vinner kampen. | el2 | (ganar)
Lucía y tú [bailáis|bailan|bailas] muy bien. | Du og Lucía danser veldig bra. | vos | (bailar) | = Tú y Lucía bailáis muy bien. / Tú y Lucía bailan muy bien. / Lucía y tú bailan muy bien.
Hoy [cenamos|cena|cenáis] a las nueve. | I dag spiser vi kveldsmat klokka ni. | nos | (cenar) | = Cenamos a las nueve hoy.
Mis amigos [estudian|estudia|estudiamos] en Madrid. | Vennene mine studerer i Madrid. | ellos | (estudiar)`, {
  yo: "Jeg-formen slutter på **-o**: <hablo>.", tu: "Du-formen slutter på **-as**: <hablas>. (I Argentina: <vos hablás>.)", el: "Han- og hun-formen slutter på **-a**: <habla>.", el2: "Laget er entall, så verbet slutter på **-a**: <gana>.", nos: "Vi-formen slutter på **-amos**: <hablamos>.", nos2: "<Mateo y yo> er «vi»: **-amos**.", vos: "Dere-formen slutter på **-áis**: <habláis>. I Latin-Amerika sier man <ustedes hablan>.", ellos: "De-formen slutter på **-an**: <hablan>." });
["¿Vosotros", "Lucía y tú"].forEach(q => { const x = ARSET.find(y => y.s.startsWith(q)); if (q[0] === "L") { x.s = x.s.replace("|bailan|", "|bailamos|"); x.pluss.push("bailan"); } });
const VEND = (rot, l) => l.map((x, i) => [F.es.PRON[i].split(",")[0], `<${rot}><**${x}**>`]);
const slutt = (v, navn) => tab([["Hvem", `<${v}>`, "Endelse"], ...[0, 1, 2, 3, 4, 5].map(i => { const f = F.es.verb(v, i, "presente"), rot = v.slice(0, -2); return [`<${F.es.PRON[i].split(",")[0]}> (${["jeg", "du", "han", "vi", "dere", "de"][i]})`, `<${f}>`, `**-${f.slice(rot.length)}**`]; })]);
const hvemEr = V => (r, n) => { const v = r.av(V), i = r.hel(0, 5), f = F.es.verb(v, i, "presente"), H = ["Jeg", "Du", "Han eller hun", "Vi", "Dere", "De"]; return { type: "valg", sp: `Hvem gjør det? <${stor(f)}.> (<${v}> = ${F.es.betyr(v).split(/[,(]/)[0].trim()})`, svar: H[i], feil: r.trekk(H.filter((_, k) => k !== i && !(i === 4 && k === 1)), 3), losning: `Endelsen **-${f.slice(v.length - 2)}** viser hvem det er: ${H[i].toLowerCase()}.${i === 5 ? " Formen brukes også med <ustedes>." : ""}` }; };
const endelse = V => (r, n) => { const v = r.av(V), i = r.hel(0, 5), P = ["yo", "tú", "ella", "nosotros", "vosotros", "ellos"], ok = F.es.verb(v, i, "presente"), rot = v.slice(0, -2), f = [0, 1, 2, 3, 4, 5].filter(k => k !== i).map(k => F.es.verb(v, k, "presente").slice(rot.length)); return { type: "fyll", ...ES, sp: `Velg riktig endelse av <${v}> (${F.es.betyr(v).split(/[,(]/)[0].trim()}).`, tekst: `${P[i]} ${rot}-[${[ok.slice(rot.length), ...r.trekk(f, 3)].join("|")}]`, losning: `<${P[i]} ${ok}>: ta bort **-${v.slice(-2)}**, og legg til **-${ok.slice(rot.length)}**.` }; };
const ARSP = sp(`12N Hva gjør du for å bøye <hablar> i nåtid? | Tar bort -ar og legger til en endelse | Legger endelsen etter hele verbet | Bytter ut det første ordet i setningen || <Hablar> uten -ar er <habl->. Så legger du til <-o, -as, -a …>
12N Norsk sier «jeg snakker, du snakker, vi snakker». Hva er annerledes på spansk? | Verbet får ny endelse for hver person | Verbet står alltid sist i setningen | Verbet får bare endelse i spørsmål || <Hablo, hablas, hablamos>: seks personer, seks former.
12P Hvilken endelse hører til hvem? | -o = jeg / -as = du / -amos = vi / -an = de || <Hablo, hablas, hablamos, hablan>.
23N Lucía skriver <Bailo flamenco>, uten <yo>. Er det riktig? | Ja, -o viser at det er «jeg» | Nei, <yo> må alltid være med | Ja, men bare i sanger og dikt || Personordet sløyfes til vanlig. Det tas med når man vil understreke hvem.
34N Hva er forskjellen på <canto> og <cantó>? | <Canto> er «jeg synger», <cantó> er «han eller hun sang» | De betyr det samme, men trykket er ulikt | <Canto> er «han eller hun synger», <cantó> er «jeg sang» || Aksenten skiller nåtid fra fortid. Fortid lærer du på 10. trinn.
34R Sett formene av <hablar> i rekkefølge: jeg, du, han, vi, dere, de. | hablo / hablas / habla / hablamos / habláis / hablan || Slik står de alltid i lærebøker og ordbøker.
45G Skriv riktig form av verbene. (<estudiar, escuchar, bailar>) | Por la tarde yo [estudio], mi hermana [escucha] música y mis padres [bailan] salsa. || Om ettermiddagen lærer jeg lekser, søsteren min hører på musikk, og foreldrene mine danser salsa. || Jeg: -o. Hun: -a. De: -an.
45G Skriv riktig form av verbene. (<viajar, visitar, nadar>) | En verano mi familia y yo [viajamos] a Málaga, [visitamos] a mis primos y [nadamos] en el mar. || Om sommeren reiser familien min og jeg til Málaga, besøker søskenbarna mine og svømmer i havet. || <Mi familia y yo> er «vi».
45T Svar på spansk med hel setning: <¿Hablas inglés?> Ja, du snakker engelsk og norsk. | Sí, hablo inglés y noruego. / Sí, yo hablo inglés y noruego. / Sí, hablo noruego e inglés. / Hablo inglés y noruego. || <Hablas> i spørsmålet blir <hablo> i svaret. (Foran i- blir <y> til <e>: <noruego e inglés>.)
45T Skriv spørsmålet på spansk: Danser du salsa? | ¿Bailas salsa? / ¿Tú bailas salsa? / ¿Bailas la salsa? / ¿Bailás salsa? / ¿Vos bailás salsa? || Spørsmål trenger bare tonen og spørsmålstegnene: <¿Bailas salsa?>
45T Rett setningen: <Mis hermanos escucha música.> | Mis hermanos escuchan música. || Flere personer: -an.
5T Rett setningen: <Mi madre y yo cocinan.> | Mi madre y yo cocinamos. / Cocinamos mi madre y yo. || <Mi madre y yo> er «vi»: -amos.
5N Hva er spesielt med <estudiamos>, <hablamos> og <nadamos>? | Formen er lik i nåtid og fortid, så sammenhengen avgjør | Formen er lik for «vi» og «dere» | Formen brukes bare i spørsmål || <Hablamos> kan bety både «vi snakker» og «vi snakket».`);
ferd({ id: "es8-ar", kap: "Slik virker språket", navn: "Verb på -ar i nåtid", ikon: "-ar", om: "Hablar, cantar og de fleste andre verbene.",
  forklar: () => [
    { t: "De fleste spanske verb slutter på **-ar** i ordboka. På norsk er «snakker» likt for alle. På spansk får verbet ny endelse for hver person.", f: slutt("hablar") },
    { t: "Oppskriften: ta bort **-ar**, og legg til endelsen.", f: linjer([["cantar", "→", ["cant-", "graa", "stammen"]], [["cant-", "graa"], "+", ["o", "bla", "jeg"], "→", ["canto", "gronn", "jeg synger"]], [["cant-", "graa"], "+", ["amos", "bla", "vi"], "→", ["cantamos", "gronn", "vi synger"]]]) },
    { t: "Endelsen forteller hvem det er. Derfor kan <yo, tú, nosotros> sløyfes.", f: samt("Camila: ¿Hablas español? = Snakker du spansk?\nJonas: Sí, hablo un poco. = Ja, jeg snakker litt.") },
    { t: "Er det flere personer, må du tenke over hvem de er til sammen.", f: tab([["Hvem", "Altså", "Endelse"], ["<Mateo y yo>", "vi", "-amos"], ["<Lucía y Hugo>", "de", "-an"], ["<mi equipo>", "det (ett lag)", "-a"]]) },
    { t: "I Spania sier man <vosotros habláis> til flere venner. I Latin-Amerika sier man <ustedes hablan>. I Argentina sier man dessuten <vos hablás> til én venn. Siden godtar alle." }
  ], oppgave: grader([[bøy(ARV), endelse(ARV), hvemEr(ARV), S.fyll(ARSET), av(ARSP)], [bøy(ARV), endelse(ARV), hvemEr(ARV), S.fyll(ARSET), S.betyr(ARSET), S.bygg(ARSET), av(ARSP)], [bøy(ARV), S.fylle(ARSET), S.skriv(ARSET), S.bygg(ARSET), S.hor(ARSET), av(ARSP)], [bøy(ARV), S.skriv(ARSET), S.finn(ARSET), S.bygg(ARSET), av(ARSP)], [bøy(ARV), S.oversett(ARSET), S.rett(ARSET), S.diktat(ARSET), av(ARSP), av(ARSP)]]), rask: S.rask(ARSET) });

/* ---------- -er og -ir ---------- */
const ERV = "comer beber leer aprender correr comprender vender".split(" "), IRV = "vivir escribir abrir recibir compartir".split(" "), EIV = [...ERV, ...IRV];
const EISET = setninger(`Yo [vivo|vives|vive] en Oslo. | Jeg bor i Oslo. | yo | (vivir)
Yo [como|comes|come] pan con queso. | Jeg spiser brød med ost. | yo | (comer)
Thiago [lee|leo|lees] un libro. | Thiago leser ei bok. | el | (leer)
Mateo [vive|vivo|vives] en México. | Mateo bor i Mexico. | el | (vivir)
¿[Bebes|Beben|Bebo] café? | Drikker du kaffe? | tu | (beber)
Nosotros [comemos|comimos|coméis] a las dos. | Vi spiser klokka to. | nosE | (comer)
Nosotros [vivimos|vivemos|viven] en una casa pequeña. | Vi bor i et lite hus. | nosI | (vivir)
Mis primos [viven|vive|vivimos] en Bergen. | Søskenbarna mine bor i Bergen. | ellos | (vivir) | = Mis primas viven en Bergen.
¿Dónde [vives|vivo|vive] tú? | Hvor bor du? | tu | (vivir)
Camila [escribe|escribo|escribes] un mensaje. | Camila skriver en melding. | el | (escribir)
Los alumnos [aprenden|aprende|aprendemos] español. | Elevene lærer spansk. | ellos | (aprender)
Yo no [comprendo|comprende|comprendes] la pregunta. | Jeg forstår ikke spørsmålet. | yo | (comprender) | = No entiendo la pregunta.
Hugo y yo [compartimos|compartemos|comparten] la habitación. | Hugo og jeg deler rom. | nosI | (compartir) | = Yo y Hugo compartimos la habitación. / Hugo y yo compartimos habitación.
¿Vosotros [corréis|corrís|corren] en el parque? | Løper dere i parken? | vosE | (correr) | = ¿Ustedes corren en el parque? / ¿Vosotros corréis por el parque?
¿Vosotros [vivís|vivéis|viven] cerca? | Bor dere i nærheten? | vosI | (vivir) | = ¿Ustedes viven cerca?
La tienda [abre|abro|abren] a las diez. | Butikken åpner klokka ti. | el | (abrir)
Mis abuelos [leen|lee|leemos] el periódico. | Besteforeldrene mine leser avisen. | ellos | (leer) | = Mis abuelos leen el diario.
Nosotras [escribimos|escribemos|escriben] en español. | Vi (bare jenter) skriver på spansk. | nosI | (escribir)`, {
  yo: "Jeg-formen slutter på **-o**, akkurat som ved -ar-verbene.", tu: "Du-formen slutter på **-es**.", el: "Han- og hun-formen slutter på **-e**.", nosE: "Vi-formen av -er-verb slutter på **-emos**.", nosI: "Vi-formen av -ir-verb slutter på **-imos**.", vosE: "Dere-formen av -er-verb slutter på **-éis**.", vosI: "Dere-formen av -ir-verb slutter på **-ís**.", ellos: "De-formen slutter på **-en**." });
const EISP = sp(`12N Hvor er -er-verb og -ir-verb ulike i nåtid? | Bare i «vi» og «dere» | I alle de seks formene | Bare i «jeg» || <Comemos, coméis> og <vivimos, vivís>. De andre endelsene er like.
12P Hvilken endelse hører til hvem? | -o = jeg / -es = du / -e = han eller hun / -en = de || <Como, comes, come, comen>.
12C Hvilken gruppe hører verbet til? | -ar: cantar ; estudiar / -er: leer ; beber / -ir: escribir ; vivir || Gruppa ser du på de to siste bokstavene i ordboka.
23C Hvilken vokal får du-formen? | -as: hablar ; bailar ; comprar / -es: comer ; vivir ; leer || -ar-verb har a i endelsen: <hablas>. De to andre gruppene har e: <comes, vives>.
23P Koble spørsmål og svar. | ¿Dónde vives? = Vivo en Oslo. / ¿Qué comes? = Como una manzana. / ¿Qué lees? = Leo un libro. / ¿Qué bebéis? = Bebemos agua. || Du spør med -es, og svarer med -o. «Dere» blir «vi» i svaret.
34N <Comemos pescado.> Hvem spiser fisk? | Vi | De | Dere | Du || -emos er alltid «vi».
34N Lucía sier <vivís>, og Camila sier <viven> om det samme. Hvem snakker de til? | Flere venner | Én venn | En ukjent voksen | Seg selv || «Dere» er <vosotros vivís> i Spania og <ustedes viven> i Latin-Amerika.
34R Sett formene av <vivir> i rekkefølge: jeg, du, hun, vi, dere, de. | vivo / vives / vive / vivimos / vivís / viven || Bare <vivimos> og <vivís> har i i endelsen.
45G Skriv riktig form av verbene. (<vivir, leer, beber>) | Mi abuela [vive] en un pueblo. Por la mañana [lee] el periódico y [bebe] café. | ;;toma || Bestemoren min bor i en landsby. Om morgenen leser hun avisen og drikker kaffe. || Hun: -e.
45G Skriv riktig form av verbene. (<comer, aprender, escribir>) | En el instituto [comemos] a las once y media. [Aprendemos] español y [escribimos] textos cortos. || På skolen spiser vi halv tolv. Vi lærer spansk og skriver korte tekster. || Alt handler om «vi»: -emos og -imos.
45T Svar på spansk med hel setning: <¿Dónde vives?> Du bor i Bergen. | Vivo en Bergen. / Yo vivo en Bergen. || <Vives> blir <vivo>.
45T Skriv på spansk: Broren min forstår ikke. | Mi hermano no comprende. / Mi hermano no entiende. || <No> står rett foran verbet.
45T Rett setningen: <Mis padres vive en Madrid.> | Mis padres viven en Madrid. || To personer: -en.
5T Rett setningen: <Nosotros vivemos en Noruega.> | Nosotros vivimos en Noruega. / Vivimos en Noruega. || -ir-verb har -imos i vi-formen.
5T Skriv på spansk: Hva spiser du til frokost? (Bruk <para el desayuno>.) | ¿Qué comes para el desayuno? / ¿Para el desayuno qué comes? / ¿Qué comés para el desayuno? / ¿Tú qué comes para el desayuno? / ¿Qué comes en el desayuno? / ¿Qué comes de desayuno? / ¿Qué tomas para el desayuno? / ¿Qué desayunas? / ¿Qué desayunás? || Mange sier bare <¿Qué desayunas?>
5N Hvilken setning kan bare handle om nåtid? | <Comemos a las dos.> | <Vivimos en Oslo.> | <Hablamos español.> || <Vivimos> og <hablamos> er like i nåtid og fortid. <Comemos> er nåtid, fortid er <comimos>.`);
ferd({ id: "es8-erir", kap: "Slik virker språket", navn: "Verb på -er og -ir i nåtid", ikon: "-er", om: "Comer og vivir, og hvor de er ulike.",
  forklar: () => [
    { t: "De to andre gruppene slutter på **-er** og **-ir**. De er nesten like.", f: tab([["Hvem", "<comer> (spise)", "<vivir> (bo)"], ...[0, 1, 2, 3, 4, 5].map(i => [`<${F.es.PRON[i].split(",")[0]}>`, i === 3 || i === 4 ? `**<${F.es.verb("comer", i)}>**` : `<${F.es.verb("comer", i)}>`, i === 3 || i === 4 ? `**<${F.es.verb("vivir", i)}>**` : `<${F.es.verb("vivir", i)}>`])]) },
    { t: "Bare «vi» og «dere» er ulike: **-emos, -éis** mot **-imos, -ís**.", f: linjer([[["comemos", "bla", "vi spiser"], ["vivimos", "gronn", "vi bor"]], [["coméis", "bla", "dere spiser"], ["vivís", "gronn", "dere bor"]]]) },
    { t: "Sammenlikn med -ar-verbene: der -ar har **a** i endelsen, har disse **e**.", f: tab([["", "-ar", "-er, -ir"], ["du", "<habl**as**>".replace(/\*\*/g, ""), "<comes, vives>"], ["han, hun", "<habla>", "<come, vive>"], ["de", "<hablan>", "<comen, viven>"]]) },
    { t: "Når noen spør deg med -es, svarer du med -o.", f: samt("Mateo: ¿Dónde vives? = Hvor bor du?\nAmina: Vivo en Oslo. ¿Y tú? = Jeg bor i Oslo. Og du?\nMateo: Yo vivo en la Ciudad de México. = Jeg bor i Mexico by.") }
  ], oppgave: grader([[bøy(EIV), endelse(EIV), hvemEr(EIV), S.fyll(EISET), av(EISP)], [bøy(EIV), endelse(EIV), hvemEr(EIV), S.fyll(EISET), S.betyr(EISET), S.bygg(EISET), av(EISP)], [bøy(EIV), S.fylle(EISET), S.skriv(EISET), S.bygg(EISET), S.hor(EISET), av(EISP)], [bøy([...EIV, "hablar", "cantar"]), S.skriv(EISET), S.finn(EISET), S.bygg(EISET), av(EISP)], [bøy([...EIV, "hablar", "estudiar"]), S.oversett(EISET), S.rett(EISET), S.diktat(EISET), av(EISP), av(EISP)]]), rask: S.rask(EISET) });

/* ---------- Gustar ---------- */
const GTING = L(`el fútbol fotball e
el chocolate sjokolade e
la música musikk e
la pizza pizza e
el queso ost e
el español spansk e
la playa stranda e
el invierno vinteren e
los gatos katter f
las fresas jordbær f
los libros bøker f
los deportes idrett f
las matemáticas matematikk f
los churros churros f
los videojuegos dataspill f
los perros hunder f
leer å~lese i
bailar å~danse i
nadar å~svømme i
cocinar å~lage~mat i
jugar~al~fútbol å~spille~fotball i
dibujar å~tegne i
escuchar~música å~høre~på~musikk i
viajar å~reise i`).map(x => { const w = x.split(" "), k = w.pop(), nb = w.pop().replace(/~/g, " "); return { k, nb, s: w.join(" ").replace(/~/g, " ") }; });
const GP = [["me", "jeg", "Jeg liker", "A mí"], ["te", "du", "Du liker", "A ti"], ["le", "Mateo", "Mateo liker", "A Mateo"], ["nos", "vi", "Vi liker", "A nosotros"], ["os", "dere", "Dere liker", "A vosotros"], ["les", "foreldrene mine", "Foreldrene mine liker", "A mis padres"]], gform = k => k === "f" ? "gustan" : "gusta";
const GFOR = x => x.k === "f" ? "Det man liker, er flertall, derfor <gustan>." : x.k === "i" ? "Foran et verb brukes alltid <gusta>." : "Det man liker, er entall, derfor <gusta>.";
const gvelgT = (r, n) => r.av(n === 1 ? GTING.filter(x => x.k !== "f").concat(GTING.filter(x => x.k === "f").slice(0, 4)) : GTING), gpers = (r, n) => GP[n < 3 ? r.hel(0, 1) : n < 4 ? r.hel(0, 2) : r.hel(0, 5)];
const gset = (p, x, nei) => `${p[0] === "le" || p[0] === "les" ? p[3] + " " : ""}${nei ? "no " : ""}${p[0]} ${gform(x.k)} ${x.s}`, gnb = (p, x, nei) => `${p[2]} ${nei ? "ikke " : ""}${x.nb}`;
const GU = {
  gustan: (r, n) => { const x = gvelgT(r, n), p = gpers(r, n); return { type: "fyll", ...ES, sp: `Hvilken form er riktig? «${gnb(p, x)}.»`, tekst: `${stor(gset(p, x)).replace(/gustan?/, `[${gform(x.k)}|${x.k === "f" ? "gusta" : "gustan"}|gusto]`)}.`, losning: `<${stor(gset(p, x))}.> ${GFOR(x)}` }; },
  velg: (r, n) => { const x = gvelgT(r, n), p = gpers(r, n), g = gform(x.k); return { type: "valg", ...ES, sp: `Hvordan sier du «${gnb(p, x)}»?`, svar: `${stor(gset(p, x))}.`, feil: [stor(gset(p, x)).replace(g, g === "gusta" ? "gustan" : "gusta") + ".", `Yo gusto ${x.s}.`, `${stor(p[0])} gusto ${x.s}.`], losning: `<${stor(gset(p, x))}.> ${GFOR(x)}` }; },
  person: (r, n) => { const x = gvelgT(r, n), i = n < 3 ? r.hel(0, 1) : r.hel(0, 5), p = GP[i], f = r.trekk(GP.filter((q, k) => k !== i && !(i === 2 && k === 5) && !(i === 5 && k === 2)), 3); return { type: "fyll", ...ES, sp: `Hvilket ord mangler? «${gnb(p, x)}.»`, tekst: `${i === 2 || i === 5 ? p[3] + " " : ""}[${[p[0], ...f.map(q => q[0])].map(w => i === 2 || i === 5 ? w : stor(w)).join("|")}] ${gform(x.k)} ${x.s}.`, losning: `<${stor(gset(p, x))}.> <${stor(p[0])}> viser at det er ${p[1]}.` }; },
  skriv: (r, n) => { const x = gvelgT(r, n), p = gpers(r, n), nei = r.sjanse(.4), s = gset(p, x, nei), uten = x.s.replace(/^(el|la|los|las) /, ""); return { type: "tekst", ...ES, sp: `Skriv på spansk: «${gnb(p, x, nei)}.»`, svar: [s, `${p[3]} ${s.replace(p[3] + " ", "")}`, s.replace(p[3] + " ", ""), ...(p[0] === "le" || p[0] === "les" ? [`${nei ? "no " : ""}${p[0]} ${gform(x.k)} ${x.s} ${liten(p[3])}`, `${nei ? "no " : ""}${p[0]} ${gform(x.k)} ${liten(p[3])} ${x.s}`] : []), ...(x.s === "los deportes" ? [s.replace("gustan los deportes", "gusta el deporte")] : x.s === "jugar al fútbol" ? [s.replace("al fútbol", "fútbol")] : x.s === "el español" ? [s.replace("español", "castellano")] : []), ...(p[0] === "os" ? [s.replace("os ", "les "), "A ustedes " + s.replace("os ", "les ")] : p[0] === "nos" ? ["A nosotras " + s] : p[0] === "te" ? ["A vos " + s] : [])].map(y => stor(y) + "."), hint: `${x.k === "f" ? "Det er flertall." : "Det er entall eller et verb."} «${stor(x.nb)}» er <${x.s}>.`, losning: `<${stor(s)}.> ${GFOR(x)}${nei ? " <No> står foran <me, te, le …>" : ""}` }; },
  sorter: r => { const a = r.trekk(GTING.filter(x => x.k !== "f"), 4), b = r.trekk(GTING.filter(x => x.k === "f"), 3); return { type: "sorter", sp: "<Me gusta> eller <me gustan>?", kurver: ["<Me gusta …>", "<Me gustan …>"], ting: r.bland([...a.map(x => [`<${x.s}>`, 0]), ...b.map(x => [`<${x.s}>`, 1])]), losning: `Entall og verb: <me gusta>. Flertall: <me gustan ${b.map(x => x.s).join(", ")}>.` }; },
  bygg: (r, n) => { const x = gvelgT(r, n), p = gpers(r, n), nei = r.sjanse(.4), s = gset(p, x, nei); return { type: "bygg", ...ES, skille: " ", sp: `Sett sammen setningen på spansk: «${gnb(p, x, nei)}»`, svar: s.split(" "), ekstra: [x.k === "f" ? "gusta" : "gustan", ...(n > 3 ? ["gusto"] : [])], ...(p[0] === "le" || p[0] === "les" ? { ogsaa: [`${nei ? "no " : ""}${p[0]} ${gform(x.k)} ${x.s} ${p[3]}`, `${nei ? "no " : ""}${p[0]} ${gform(x.k)} ${p[3]} ${x.s}`] } : {}), losning: `<${stor(s)}.> ${GFOR(x)}` }; },
  hor: (r, n) => { const x = gvelgT(r, n), p = gpers(r, n), nei = r.sjanse(.5), a = GTING.filter(y => y !== x), y = r.av(a); return { type: "valg", sp: "Hør setningen. Hva betyr den?", lyd: `<${stor(gset(p, x, nei))}.>`, lydtekst: `<${stor(gset(p, x, nei))}.>`, svar: gnb(p, x, nei), feil: [gnb(p, x, !nei), gnb(p, y, nei), gnb(p, y, !nei)], losning: `<${stor(gset(p, x, nei))}.> ${nei ? "<No> foran <me, te, le> gjør setningen nektende." : "Uten <no> er det noe man liker."}` }; }
};
const GUSP = sp(`12N Hva betyr <me gusta el chocolate> ordrett? | «Sjokolade behager meg» | «Jeg har sjokolade» | «Min sjokolade er god» | «Gi meg sjokolade» || Sjokoladen er den som gjør noe: den behager deg. Derfor retter verbet seg etter sjokoladen.
12N Når bruker du <gustan> og ikke <gusta>? | Når det du liker, er flertall | Når det er flere som liker noe | Når du liker noe veldig godt || <Me gustan los gatos>: kattene er flertall. <Nos gusta el fútbol>: fotball er entall, selv om vi er flere.
23G Velg riktig ord: «Jeg liker å danse. Og du?» «Jeg også.» | – Me [gusta|gustan] bailar. ¿Y a [ti|tú|te]?¶– A mí [también|tampoco|muy]. || «Jeg også» er <a mí también>.
23N Noen sier <Me gusta la pizza>, og du er enig. Hva svarer du? | <A mí también.> | <A mí no.> | <Yo soy pizza.> | <A mí tampoco.> || <También> er «også». <A mí no> er «ikke jeg».
34N Noen sier <No me gusta el café>, og du er enig. Hva svarer du? | <A mí tampoco.> | <A mí también.> | <Sí, me gusta.> | <Yo no.> || <Tampoco> er «heller ikke».
34N Hvor sterkt er det? Hvilket uttrykk er sterkest? | <Me encanta el fútbol.> | <Me gusta el fútbol.> | <Me gusta mucho el fútbol.> | <Me gusta un poco el fútbol.> || <Me encanta> er «jeg elsker». Det følger samme mønster: <me encantan los gatos>.
34R Sett dem i rekkefølge, fra liker minst til liker best. | no me gusta nada / no me gusta mucho / me gusta / me encanta || <Nada> er «ikke i det hele tatt».
34N Hvem liker flamenco? <A Lucía le gusta el flamenco.> | Lucía | Jeg | Flamencoen | Alle || <A Lucía> og <le> viser til den samme personen.
45T Svar på spansk med hel setning: <¿Te gusta el queso?> Ja. | Sí, me gusta el queso. / Me gusta el queso. / Sí, me gusta. / Sí, me gusta mucho. / Sí, me gusta mucho el queso. / Sí, me encanta el queso. / Sí, me encanta. / Sí, el queso me gusta. / Sí, a mí me gusta el queso. || <Te> i spørsmålet blir <me> i svaret.
45T Skriv spørsmålet på spansk: Liker du katter? | ¿Te gustan los gatos? / ¿A ti te gustan los gatos? / ¿Te gustan los gatos a ti? / ¿A vos te gustan los gatos? / ¿Le gustan los gatos? / ¿A usted le gustan los gatos? || Kattene er flertall: <gustan>. Artikkelen må være med på spansk.
45T Rett setningen: <Me gusta los perros.> | Me gustan los perros. / A mí me gustan los perros. || Flertall: <gustan>.
45T Rett setningen: <Yo gusto la música.> | Me gusta la música. / A mí me gusta la música. || Det er musikken som «behager»: <me gusta>.
5T Rett setningen: <Me gusta fútbol.> | Me gusta el fútbol. / A mí me gusta el fútbol. || Når du snakker om det du liker, må artikkelen være med: <el fútbol>.
5G Skriv ordene som mangler. | A mi hermana [le] gusta cantar, pero a mis vecinos no [les] [gustan] sus canciones. || Søsteren min liker å synge, men naboene mine liker ikke sangene hennes. || En person, flere personer, flere sanger.
45N Hva betyr <Me gusta Pablo> hvis Pablo er en person? | At du er litt forelsket i Pablo | At du synes Pablo er flink | At Pablo er broren din || Om venner sier man heller <Me cae bien Pablo>, jeg liker Pablo. Greit å vite før du sier det høyt.`);
ferd({ id: "es8-gustar", kap: "Slik virker språket", navn: "Å like: me gusta", ikon: "♥", om: "Verbet som er snudd på hodet, og hva du liker å gjøre.",
  forklar: () => [
    { t: "«Jeg liker sjokolade» er <me gusta el chocolate>. Ordrett: «sjokoladen behager meg». Det er altså sjokoladen som styrer verbet.", f: linje([["Me", "bla", "meg"], ["gusta", "gronn", "behager"], ["el chocolate", "oransje", "sjokoladen"], "."]) },
    { t: "Derfor finnes det bare to former du trenger: <gusta> om én ting og om verb, <gustan> om flere.", f: tab([["Entall eller verb", "Flertall"], ["<Me gusta el queso.>", "<Me gustan los gatos.>"], ["<Me gusta bailar.>", "<Me gustan las fresas.>"]]) },
    { t: "Det lille ordet foran forteller **hvem** som liker det.", f: tab([["", "jeg", "du", "han, hun"], ["entall", "<me gusta>", "<te gusta>", "<le gusta>"], ["", "**vi**", "**dere**", "**de**"], ["flertall", "<nos gusta>", "<os gusta>", "<les gusta>"]]) },
    { t: "Vil du si navnet, må du ha <a> foran: <A Mateo le gusta dibujar>. Nektelsen <no> står foran det lille ordet.", f: linjer([[["A Mateo", "graa"], ["le", "bla"], "gusta dibujar."], [["No", "rod", "ikke"], ["me", "bla"], "gusta el café."]]) },
    { t: "Slik er du enig: <también> (også) eller <tampoco> (heller ikke).", f: samt("Camila: Me gusta el helado. = Jeg liker is.\nAmina: A mí también. = Jeg også.\nCamila: No me gustan los exámenes. = Jeg liker ikke prøver.\nAmina: A mí tampoco. = Ikke jeg heller.") }
  ], oppgave: grader([[GU.gustan, GU.sorter, GU.velg, GU.person, av(GUSP)], [GU.gustan, GU.sorter, GU.velg, GU.person, GU.hor, av(GUSP)], [GU.gustan, GU.person, GU.bygg, GU.hor, av(GUSP), av(GUSP)], [GU.skriv, GU.bygg, GU.person, GU.hor, av(GUSP)], [GU.skriv, GU.skriv, GU.bygg, av(GUSP), av(GUSP)]]),
  rask: (r, n) => { const x = gvelgT(r, n); return { q: `<Me ___ ${x.s}>`, svar: `<${gform(x.k)}>`, feil: [`<${x.k === "f" ? "gusta" : "gustan"}>`, "<gusto>"] }; } });

/* ---------- Spørsmål og nektelse ---------- */
const SPO = ord(`¿Qué? | Hva?
¿Quién? | Hvem? (én person)|Hvem?
¿Quiénes? | Hvem? (flere)|Hvem?
¿Dónde? | Hvor?
¿Adónde? | Hvor hen?|Hvor?
¿De dónde? | Hvor fra?|Hvorfra?
¿Cuándo? | Når?
¿Cómo? | Hvordan?
¿Por qué? | Hvorfor?
¿Cuánto? | Hvor mye?
¿Cuántos? | Hvor mange?
¿Cuál? | Hvilken?`), SPQ = L(`Dónde | vives | Vivo en Sevilla. | Hvor bor du? | 1
Cómo | te llamas | Me llamo Hugo. | Hva heter du? | 1
Cuántos | años tienes | Tengo diez años. | Hvor gammel er du? | 1
Cuándo | es tu cumpleaños | Es en mayo. | Når har du bursdag? | 1
Qué | hora es | Son las tres. | Hva er klokka? | 1
De dónde | eres | Soy de Noruega. | Hvor er du fra? | 1
Quién | es ella | Es mi hermana. | Hvem er hun? | 1
Cuánto | cuesta | Tres euros. | Hvor mye koster det? | 1
Por qué | estudias español | Porque quiero viajar a México. | Hvorfor lærer du spansk? | 2
Qué | comes | Una manzana. | Hva spiser du? | 1
Cuál | es tu color favorito | El verde. | Hva er favorittfargen din? | 2
Quiénes | son ellos | Son mis primos. | Hvem er de? | 2
Cómo | es tu profesora | Es muy simpática. | Hvordan er læreren din? | 2
Cuántas | hermanas tienes | Tengo dos. | Hvor mange søstre har du? | 2
Dónde | está mi mochila | Está en la silla. | Hvor er sekken min? | 2
Cuándo | empieza la clase | A las ocho. | Når begynner timen? | 2`).map(x => { const [q, rest, svar, nb, k] = del(x); return { q, rest, svar, nb, k: +k }; }), SPALLE = ["Qué", "Quién", "Dónde", "De dónde", "Cuándo", "Cómo", "Por qué", "Cuánto", "Cuántos", "Cuál"];
const spk = n => SPQ.filter(x => n > 1 || x.k === 1), SQ = {
  ord: (r, n) => { const x = r.av(spk(n)), f = r.trekk(SPALLE.filter(q => q !== x.q && !(x.rest === "te llamas" && q === "Por qué") && !(x.q === "Cuándo" && ["Cómo", "Por qué", "Dónde"].includes(q)) && !(x.rest === "vives" && ["Cómo", "Por qué"].includes(q))), 3); return { type: "fyll", ...ES, sp: `Hvilket spørreord passer? «${x.nb}»`, tekst: `– ¿[${[x.q, ...f].join("|")}] ${x.rest}?\n– ${x.svar}`, losning: `<¿${x.q} ${x.rest}?> ${x.nb} Svaret er <${x.svar}>` }; },
  svar: (r, n) => { const x = r.av(spk(n)), f = r.trekk(SPQ.filter(y => y.svar !== x.svar && y.q !== x.q && !(x.q + y.q).match(/Cuánt[oa]sCuánt[oa]s/)), 3); return { type: "valg", ...ES, sp: `Hvilket svar passer til spørsmålet? <¿${x.q} ${x.rest}?>`, svar: x.svar, feil: f.map(y => y.svar), losning: `<¿${x.q} ${x.rest}?> betyr «${x.nb}» Svaret er <${x.svar}>` }; },
  spm: (r, n) => { const x = r.av(spk(n)), f = r.trekk(SPQ.filter(y => y !== x && y.q !== x.q && !(x.q + y.q).match(/Cuánt[oa]sCuánt[oa]s/)), 3); return { type: "valg", ...ES, sp: `Svaret er <${x.svar}> Hva var spørsmålet?`, svar: `¿${x.q} ${x.rest}?`, feil: f.map(y => `¿${y.q} ${y.rest}?`), losning: `<¿${x.q} ${x.rest}?> ${x.nb}` }; },
  par: (r, n) => { const l = []; for (const x of r.bland(spk(n))) if (l.length < 4 && !l.some(y => y.q === x.q)) l.push(x); return { type: "par", ...ES, sp: "Koble spørsmål og svar.", par: l.map(x => [`¿${x.q} ${x.rest}?`, x.svar]), losning: l.map(x => ({ t: `<¿${x.q} ${x.rest}?> ${x.nb} <${x.svar}>` })) }; },
  skriv: (r, n) => { const x = r.av(spk(n)), s = `¿${x.q} ${x.rest}?`; return { type: "tekst", ...ES, sp: `Skriv spørsmålet på spansk: «${x.nb}»`, svar: utgaver(s, { "te llamas": ["¿Cuál es tu nombre?"], "años tienes": ["¿Qué edad tienes?"], "cuesta": ["¿Cuánto es?", "¿Cuánto vale?", "¿Qué precio tiene?"], "es tu color favorito": ["¿Qué color es tu favorito?", "¿Cuál es tu color preferido?"], "es tu cumpleaños": ["¿Cuándo cumples años?"], "estudias español": ["¿Por qué aprendes español?"], "empieza la clase": ["¿Cuándo comienza la clase?", "¿A qué hora empieza la clase?"], "son ellos": ["¿Quiénes son?"], "es ella": ["¿Quién es?"], "hora es": ["¿Qué horas son?"], "es tu profesora": ["¿Cómo es tu profesor?", "¿Cómo es tu maestra?", "¿Cómo es tu maestro?"] }[x.rest] || []), hint: `Spørreordet er <${x.q.toLowerCase()}>.`, losning: `<${s}> Mulig svar: <${x.svar}>` }; }
};
const NEI = setninger(`[No|Nada] tengo gato. | Jeg har ikke katt. | no |  | = No tengo un gato. / No tengo gatos. / No tengo ningún gato.
Mateo [no|nada] come carne. | Mateo spiser ikke kjøtt. | no | 
[No|Nada] me gusta el café. | Jeg liker ikke kaffe. | me |  | = A mí no me gusta el café.
Lucía [no|nada] es de México. | Lucía er ikke fra Mexico. | no | 
¿[Tienes|Eres|Haces] hermanos? | Har du søsken? | sp | (tener)
[Nunca|Siempre|Nada] bebo café. | Jeg drikker aldri kaffe. | nu |  | = No bebo nunca café. / No bebo café nunca. / No tomo café nunca.
No, no [hablo|hablas|habla] francés. | Nei, jeg snakker ikke fransk. | nono | (hablar)
¿No [quieres|quiero|quieren] un helado? | Vil du ikke ha en is? | sp | (querer)
No [comemos|come|como] pescado. | Vi spiser ikke fisk. | no | (comer)
No hay [nada|nunca|no] en la mochila. | Det er ingenting i sekken. | na |  | = En la mochila no hay nada.
No [veo|ver|ves] nada. | Jeg ser ingenting. | na | (ver)
No conozco a [nadie|nada|no] aquí. | Jeg kjenner ingen her. | nad |  | = Aquí no conozco a nadie.`, {
  no: "<No> står rett foran verbet.", me: "<No> står foran <me, te, le> også: <no me gusta>.", sp: "Et ja/nei-spørsmål har samme rekkefølge som en vanlig setning. Tonen og spørsmålstegnene gjør det til et spørsmål.", nu: "<Nunca> er «aldri». Det kan stå foran verbet alene, eller etter med <no> foran.", nono: "Det første <no> er «nei», det andre er «ikke».", na: "Spansk har dobbel nektelse: <no … nada> er «ikke noe, ingenting».", nad: "<No … nadie> er «ingen». Foran personer kommer <a>." });
const SPSP = sp(`12N Hva er spesielt med spørsmålstegn på spansk? | Det står ett opp ned foran også | Det står to etter hverandre til slutt | Det brukes bare når man skriver til voksne || <¿Cómo estás?> Da vet leseren fra starten at det kommer et spørsmål. Det samme gjelder utrop: <¡Hola!>
12P Koble spørreordet til typen svar. | ¿Dónde? = i Sevilla / ¿Cuándo? = i mai / ¿Quién? = Hugo / ¿Cuántos? = tre || Sted, tid, person og antall.
23N Hva er forskjellen på <¿por qué?> og <porque>? | <¿Por qué?> spør «hvorfor», <porque> svarer «fordi» | <¿Por qué?> svarer «fordi», <porque> spør «hvorfor» | De betyr det samme, men det ene er slang || To ord med aksent når du spør, ett ord uten aksent når du svarer.
23N Hvordan lager du et ja/nei-spørsmål av <Tienes un perro>? | <¿Tienes un perro?> | <¿Haces tienes un perro?> | <¿Un perro tienes tú sí?> || Du trenger ikke noe hjelpeverb som engelsk «do». Stemmen går opp på slutten.
34N Hvorfor har spørreordene aksent, <qué, dónde, cómo>? | For å skille dem fra samme ord uten spørsmål, som <que> (som, at) | Fordi trykket alltid er på siste stavelse | For at de skal se penere ut || <Donde>, <como> og <que> finnes også uten aksent, med andre betydninger.
34G Velg riktig form. | ¿[Cuántos|Cuántas|Cuánto] libros tienes? ¿Y [cuántas|cuántos|cuánto] sillas hay? || <Cuánto> retter seg etter det som kommer etter: <libros> er hankjønn flertall, <sillas> hunkjønn flertall.
45T Svar nektende på spansk med hel setning: <¿Hablas italiano?> | No, no hablo italiano. / No hablo italiano. / No, yo no hablo italiano. || To ganger <no>: «nei» og «ikke».
45T Svar nektende på spansk med hel setning: <¿Eres de España?> | No, no soy de España. / No soy de España. / No, yo no soy de España. / No, soy de Noruega. / No, no soy de España, soy de Noruega. / No, soy noruego. / No, soy noruega. / No, no soy español. / No, no soy española. || To ganger <no>: «nei» og «ikke».
45T Gjør om til et spørsmål: <Lucía juega al fútbol.> | ¿Lucía juega al fútbol? / ¿Juega Lucía al fútbol? / ¿Juega al fútbol Lucía? || Rekkefølgen kan være den samme. Husk <¿> foran.
5T Rett setningen: <Yo como no carne.> | Yo no como carne. / No como carne. || <No> står foran verbet, ikke etter som på norsk.
5G Skriv spørreordene som mangler. | – ¿[Dónde] vives?¶– En Bogotá.¶– ¿Con [quién] vives?¶– Con mis padres.¶– ¿[Cuántos] años tienes?¶– Trece. | ;quiénes; || Hvor bor du, hvem bor du sammen med, og hvor gammel er du? || Sted, person og antall.
45M Trykk på alle spørreordene. | ¿[Cómo] se llama el chico y [de dónde] es? – No sé. ¿[Por qué] no preguntas? || Hvordan, hvorfra og hvorfor.
5N Hvilken setning betyr «Jeg har aldri lekser på fredager»? | <Nunca tengo deberes los viernes.> | <No tengo siempre deberes los viernes.> | <Tengo nunca deberes los viernes.> || <Nunca> foran verbet, eller <No tengo nunca …>. <No … siempre> er «ikke alltid».`);
ferd({ id: "es8-spor", kap: "Slik virker språket", navn: "Spørre og si nei", ikon: "¿?", om: "Spørreordene, spørsmål uten «do» og ordet no.",
  forklar: () => [
    { t: "Alle spørreordene har aksent, og spørsmålet begynner med et opp-ned-tegn.", f: tab([["Spør om", "Spørreord"], ["ting", "<¿Qué?> (hva)"], ["person", "<¿Quién?> (hvem)"], ["sted", "<¿Dónde?> (hvor), <¿De dónde?> (hvorfra)"], ["tid", "<¿Cuándo?> (når)"], ["måte", "<¿Cómo?> (hvordan)"], ["grunn", "<¿Por qué?> (hvorfor)"], ["mengde", "<¿Cuánto?, ¿Cuántos?> (hvor mye, hvor mange)"]]) },
    { t: "Ja/nei-spørsmål er enklere enn på norsk og engelsk. Samme rekkefølge, bare ny tone.", f: linjer([["Tienes un perro", ["." , "graa", "Du har en hund."]], [["¿", "bla"], "Tienes un perro", ["?", "bla", "Har du en hund?"]]]) },
    { t: "«Ikke» er <no>, og det står rett **foran** verbet.", f: feilrett([["Como no carne.", "No como carne."], ["Me no gusta el café.", "No me gusta el café."]]) },
    { t: "Svarer du nei, blir det ofte to <no> på rad: ett for «nei» og ett for «ikke».", f: samt("Hugo: ¿Hablas francés? = Snakker du fransk?\nThiago: No, no hablo francés. = Nei, jeg snakker ikke fransk.") },
    { t: "Pass på <¿por qué?> (hvorfor) og <porque> (fordi). I <¿Cuántos?> må endelsen passe: <¿cuántos libros?>, <¿cuántas sillas?>" }
  ], oppgave: grader([[SQ.ord, SQ.svar, SQ.par, S.betyr(NEI), av(SPSP)], [SQ.ord, SQ.svar, SQ.spm, SQ.par, S.fyll(NEI), av(SPSP)], [SQ.ord, SQ.spm, S.fyll(NEI), S.bygg(NEI), av(SPSP)], [SQ.skriv, SQ.spm, S.skriv(NEI), S.bygg(NEI), av(SPSP)], [SQ.skriv, S.oversett(NEI), S.rett(NEI), av(SPSP), av(SPSP)]]),
  rask: (r, n) => { const x = r.av(SPO), f = r.trekk(SPO.filter(y => y !== x && y[1].split("|").every(z => !x[1].split("|").includes(z))), 3); return { q: `<${x[0]}>`, svar: x[1].split("|")[0], feil: f.map(y => y[1].split("|")[0]) }; } });

/* ============================================================ LESE, LYTTE OG SKRIVE ============================================================ */
const OPPT = opptak(`#12 Lucía presenterer seg.
Hola, me llamo Lucía. Tengo trece años y soy de Sevilla.
= Hei, jeg heter Lucía. Jeg er tretten år og fra Sevilla.
12N Hvor gammel er Lucía? | 13 | 3 | 30 | 12 || <Trece> er 13. <Treinta> er 30.
12N Hvor er hun fra? | Sevilla | Madrid | Bogotá | Oslo || <Soy de Sevilla>: jeg er fra Sevilla.
2f Hva forteller hun om? | navnet ; alderen ; byen | familien ; skolen || <Me llamo …, tengo … años, soy de …>
#123 Mateo forteller om familien.
Vivo con mi madre y mi abuela. No tengo hermanos, pero tengo un gato. Se llama Taco.
= Jeg bor sammen med moren min og bestemoren min. Jeg har ikke søsken, men jeg har en katt. Den heter Taco.
123N Hvem bor Mateo sammen med? | Moren og bestemoren | Moren, faren og en katt | Bestemoren og en bror | Bare katten || <Con mi madre y mi abuela>.
123N Hvem er Taco? | Katten | Broren | Bestefaren | Hunden || <Tengo un gato. Se llama Taco.>
23f Hva har Mateo? | en katt ; en bestemor | en bror ; en søster ; en hund || <No tengo hermanos>: han har ikke søsken.
#123 På en kafé.
– Buenos días. ¿Qué desea? – Un chocolate y dos churros, por favor. – Son tres euros con cincuenta.
= – God morgen. Hva vil du ha? – En sjokolade og to churros, takk. – Det blir tre euro og femti.
123N Hva bestiller gjesten? | En sjokolade og to churros | To sjokolader og en churro | En kaffe og to churros | En sjokolade og en is || <Un chocolate y dos churros>.
123N Hvor mye koster det? | 3,50 € | 13,50 € | 3,15 € | 2,50 € || <Tres euros con cincuenta> er 3,50.
23r Sett det som skjer, i rekkefølge. | Servitøren hilser / Gjesten bestiller / Servitøren sier prisen || <Buenos días>, så bestillingen, så <son tres euros …>
#234 Camila legger igjen en talemelding.
Hola, Amina. ¿Quieres ir al cine el sábado? La película empieza a las seis y media. Mi hermano viene también. ¡Hasta luego!
= Hei, Amina. Vil du gå på kino på lørdag? Filmen begynner halv sju. Broren min kommer også. Vi ses!
* viene = han kommer
234N Når begynner filmen? | Halv sju (18.30) | Halv seks (17.30) | Seks (18.00) | Kvart på sju (18.45) || <Las seis y media> er «seks og en halv», altså halv sju.
234N Hvilken dag? | Lørdag | Søndag | Fredag | Torsdag || <El sábado> er på lørdag.
34N Hvem skal være med? | Camila, broren hennes og kanskje Amina | Camila og foreldrene | Bare Amina og broren | Hele klassen || <Mi hermano viene también>: broren min kommer også.
34f Hva sier Camila noe om? | dagen ; klokkeslettet ; hvem som kommer | prisen ; navnet på filmen || Hun nevner hverken tittel eller pris.
#234 Thiago forteller om uka si.
Los lunes y los miércoles juego al baloncesto. Los viernes toco la guitarra con un amigo. Los domingos no hago nada: leo en la cama.
= På mandager og onsdager spiller jeg basketball. På fredager spiller jeg gitar med en venn. På søndager gjør jeg ingenting: jeg leser i senga.
* la cama = senga
234N Hva gjør Thiago på fredager? | Spiller gitar | Spiller basketball | Leser i senga | Er på kino || <Los viernes toco la guitarra>.
234f Hvilke dager spiller han basketball? | mandag ; onsdag | fredag ; søndag ; tirsdag || <Los lunes y los miércoles>.
34c Koble dagen til det han gjør. | basketball: mandag ; onsdag / gitar: fredag / leser: søndag || <Juego al baloncesto, toco la guitarra, leo en la cama>.
#345 Beskjed på en skole i Spania.
Atención, por favor. Hoy la clase de música no es en el aula cinco, es en el aula doce. El examen de inglés es mañana a las diez menos cuarto.
= Hør etter, vær så snill. I dag er musikktimen ikke i rom fem, den er i rom tolv. Engelskprøven er i morgen kvart på ti.
* el aula = klasserommet
345N Hvor er musikktimen i dag? | I rom 12 | I rom 5 | I rom 2 | I rom 10 || <No es en el aula cinco, es en el aula doce>.
345N Når er engelskprøven? | I morgen klokka 9.45 | I dag klokka 9.45 | I morgen klokka 10.15 | I dag klokka 10.45 || <Mañana a las diez menos cuarto>: kvart på ti.
45r Hvilken rekkefølge kommer opplysningene i? | Rommet timen ikke er i / Rommet timen er i / Når prøven er || Først rom fem, så rom tolv, til slutt prøven.
#345 Amina ringer vertsfamilien i Málaga.
Hola, soy Amina, de Noruega. Soy vegetariana: no como carne, pero como pescado y huevos. No me gustan las aceitunas. Llego el martes a las siete de la tarde.
= Hei, dette er Amina, fra Norge. Jeg er vegetarianer: jeg spiser ikke kjøtt, men jeg spiser fisk og egg. Jeg liker ikke oliven. Jeg kommer på tirsdag klokka sju om kvelden.
* llego = jeg kommer fram
345f Hva kan familien servere Amina? | fisk ; egg | kjøtt ; oliven || <Como pescado y huevos>, men ikke <carne> og ikke <aceitunas> (oliven).
345N Når kommer hun? | Tirsdag kl. 19 | Torsdag kl. 19 | Tirsdag kl. 17 | Tirsdag kl. 7 || <El martes a las siete de la tarde>. <De la tarde> sier at det er ettermiddag eller kveld.
45T Hva heter oliven på spansk? Skriv ordet slik Amina sier det. | aceitunas / las aceitunas / aceituna / la aceituna || <Las aceitunas>. Ordet kommer fra arabisk, som mange andre matord.
#45 Værmeldingen på radio.
Buenos días. Hoy en Madrid hace sol y hay veintiocho grados. En Bilbao llueve y hay dieciséis grados. En Sevilla hace mucho calor: treinta y nueve grados.
= God morgen. I dag er det sol og 28 grader i Madrid. I Bilbao regner det, og det er 16 grader. I Sevilla er det veldig varmt: 39 grader.
* hace sol = det er sol ; llueve = det regner ; hace calor = det er varmt ; grados = grader
45N Hvor regner det? | I Bilbao | I Madrid | I Sevilla | Ingen steder || <En Bilbao llueve>: i Bilbao regner det.
45N Hvor varmt er det i Sevilla? | 39 grader | 29 grader | 28 grader | 36 grader || <Treinta y nueve> er 39.
45r Sett byene i rekkefølge, kaldest først. | Bilbao / Madrid / Sevilla || 16, 28 og 39 grader.
#45 Hugo beskriver kjæledyrene hos besteforeldrene.
Mis abuelos viven en el campo. Tienen dos perros, tres gatos y una tortuga muy vieja. La tortuga se llama Velocidad, pero es muy lenta.
= Besteforeldrene mine bor på landet. De har to hunder, tre katter og en veldig gammel skilpadde. Skilpadda heter Fart, men er veldig langsom.
* el campo = landet (ikke byen) ; la velocidad = farten ; lento, lenta = langsom
45N Hvor mange dyr har besteforeldrene til sammen? | Seks | Fem | Tre | Sju || <Dos perros, tres gatos y una tortuga>: 2 + 3 + 1.
45N Hvorfor er navnet på skilpadda morsomt? | Hun heter «Fart», men er langsom | Hun heter «Gammel», men er ung | Hun heter det samme som Hugo | Hun har samme navn som en by || <Velocidad> betyr fart, og <lenta> er langsom.
45f Hvilke dyr har de? | hunder ; katter ; ei skilpadde | hester ; kaniner || <Perros, gatos, una tortuga>.`);
const LYSP = sp(`12L ¿Cómo te llamas? | Hør spørsmålet. Hva spør personen om? | Navnet ditt | Alderen din | Hvor du bor | Hvordan du har det || <¿Cómo te llamas?> Hva heter du?
12L ¿Cuántos años tienes? | Hør spørsmålet. Hva spør personen om? | Alderen din | Navnet ditt | Bursdagen din | Telefonnummeret ditt || <¿Cuántos años tienes?> Hvor gammel er du?
12L ¿Dónde vives? | Hør spørsmålet. Hva spør personen om? | Hvor du bor | Hvor gammel du er | Hva du liker | Når du kommer || <¿Dónde vives?> Hvor bor du?
12l ¿De dónde eres? | Hør spørsmålet. Hva kan du svare? | Soy de Noruega. | Tengo trece años. | Me llamo Ana. | Muy bien, gracias. || <¿De dónde eres?> er «hvor er du fra?»
123l ¿Qué tal? | Hør spørsmålet. Hva kan du svare? | Muy bien, ¿y tú? | De nada. | Soy de Oslo. | A las dos. || <¿Qué tal?> er «hvordan går det?»
123l ¿Tienes hermanos? | Hør spørsmålet. Hva kan du svare? | Sí, una hermana. | Sí, son las tres. | No, soy Mateo. | Sí, en Madrid. || <¿Tienes hermanos?> er «har du søsken?»
234l ¿Cuándo es tu cumpleaños? | Hør spørsmålet. Hva kan du svare? | El cinco de junio. | Tengo catorce años. | A las cinco. | En Bergen. || <¿Cuándo es tu cumpleaños?> er «når har du bursdag?»
234l ¿Qué te gusta hacer? | Hør spørsmålet. Hva kan du svare? | Me gusta nadar. | Me llamo Andrés. | Es muy alto. | Son dos euros. || <¿Qué te gusta hacer?> er «hva liker du å gjøre?»
345l ¿Por qué no comes? | Hør spørsmålet. Hva kan du svare? | Porque no tengo hambre. | Porque son mis hermanos. | Sí, dos manzanas. | En la cocina. || <¿Por qué no comes?> er «hvorfor spiser du ikke?» Svaret begynner gjerne med <porque>.
345l ¿A qué hora empieza el partido? | Hør spørsmålet. Hva kan du svare? | A las cinco y cuarto. | El domingo. | Son cinco. | En el parque. || <¿A qué hora …?> spør om klokkeslett: <a las …>
2D Jeg heter Camila. | Me llamo Camila. || <Me llamo Camila.> Dobbel l uttales omtrent som norsk j.
3D Jeg har en svart katt. | Tengo un gato negro. || <Tengo un gato negro.>
3D Hvor er boka? | ¿Dónde está el libro? || <¿Dónde está el libro?> Aksent på <dónde> og <está>.
34D Broren min spiller gitar. | Mi hermano toca la guitarra. || <Mi hermano toca la guitarra.> H-en er stum, og <gui> uttales med hard g og uten u-lyd.
4D Vi bor i et lite hus. | Vivimos en una casa pequeña. || <Vivimos en una casa pequeña.> v og b høres like ut på spansk.
45D Klokka er kvart over to. | Son las dos y cuarto. || <Son las dos y cuarto.>
45D Jeg liker ikke matematikk. | No me gustan las matemáticas. || <No me gustan las matemáticas.> Flertall: <gustan>.
5D Søsteren min har grønne øyne. | Mi hermana tiene los ojos verdes. || <Mi hermana tiene los ojos verdes.> j er en raspete lyd bak i munnen.
5D Hva spiser du på søndager? | ¿Qué comes los domingos? || <¿Qué comes los domingos?>`);
const LFYLL = L(`2 Hola, me llamo [Lucía|Mateo] y soy de [España|México]. | Hei, jeg heter Lucía og er fra Spania.
23 Tengo [dos|doce] gatos y un [perro|pez]. | Jeg har to katter og en hund.
23 Mi [abuela|abuelo] tiene [setenta|sesenta] años. | Bestemoren min er sytti år.
34 El [martes|jueves] tengo [música|matemáticas] a las [diez|dos]. | På tirsdag har jeg musikk klokka ti.
34 Quiero un [zumo|vaso] de [naranja|manzana], por favor. | Jeg vil ha en appelsinjuice, takk.
345 Mi cumpleaños es el [seis|siete] de [julio|junio]. | Bursdagen min er 6. juli.
45 Son las [nueve|nueva] menos [cuarto|cuatro]. | Klokka er kvart på ni.
45 Mis primos [viven|vivimos] en una casa [pequeña|pequeño] y [blanca|blanco]. | Søskenbarna mine bor i et lite, hvitt hus.`).map(x => { const [g, ...o] = x.split(" "), [s, nb] = del(o.join(" ")); return { g, s, nb }; });
const lfyll = (r, n) => { const x = r.av(G5(LFYLL, n)), h = hel(x.s); return { type: "fyll", ...ES, sp: "Hør setningen, og velg ordene du hører.", lyd: `<${h}>`, lydtekst: `Setningen betyr: «${x.nb}»`, tekst: x.s, losning: `<${h}> (${x.nb})` }; };
const TLH = (r, n) => { const m = [15, 30, 60, 99, 99][n - 1], x = r.hel(1, m), f = [...new Set([x + 1, x - 1, x + 10, x - 10, { 2: 12, 12: 2, 3: 13, 13: 3, 6: 7, 7: 6, 16: 60, 60: 70, 17: 7 }[x], x + 2].filter(y => y > 0 && y !== x))]; return { ...(n < 4 ? { type: "valg", svar: String(x), feil: r.trekk(f, 3).map(String) } : { type: "tall", svar: x }), sp: n < 4 ? "Hør setningen. Hvilket tall er med?" : "Hør setningen, og skriv tallet du hører, med sifre.", ...(s => ({ lyd: `<${s}>`, lydtekst: `<${s}>`, losning: `<${s}> ${x} heter <${TO(x)}>.` }))(r.av([`Tengo ${F.es.tall(x, "m")} libros.`, `Son ${F.es.tall(x, "m")} euros.`, `Hay ${F.es.tall(x, "m")} alumnos.`]).replace(/^Tengo un libros/, "Tengo un libro").replace(/^Son un euros/, "Es un euro").replace(/^Hay un alumnos/, "Hay un alumno")) }; };
const KLH = (r, n) => { const h = r.hel(1, 12), m = r.av([[0], [0, 30], [0, 15, 30, 45], [10, 15, 30, 45, 50], [5, 10, 20, 35, 45, 50, 55]][n - 1]), k = F.es.klokka(h, m), kort = k.replace(/^(Es|Son) /, ""), s = r.av([`La clase es a ${kort}.`, `El partido empieza a ${kort}.`, `Ya ${k.toLowerCase()}.`, `Comemos a ${kort}.`]); return { type: "klokke", sp: "Hør setningen, og still klokka på tidspunktet du hører.", lyd: `<${s}>`, lydtekst: `<${s}>`, svar: [h, m], losning: `<${s}> Klokka er ${h}.${String(m).padStart(2, "0")}${m === 30 ? ", for <y media> er en halv time over" : m > 30 ? ", for <menos> trekker minuttene fra neste time" : ""}.` }; };
ferd({ id: "es8-lytt", kap: "Lese, lytte og skrive", navn: "Lytte etter det viktigste", ikon: "🎧", om: "Talemeldinger, kafeer og beskjeder.",
  forklar: () => [
    { t: "Du trenger ikke forstå alt. Les spørsmålet først, så vet du hva du skal lytte etter: et tall, en dag eller et sted.", f: bokser([["1. Før", "Hva spør de om? Hvilke ord venter du?", "bla"], ["2. Første gang", "Hva handler det om?", "oransje"], ["3. Andre gang", "Finn akkurat det du trenger.", "gronn"]]) },
    { t: "Lytt etter ord du kjenner. Her holder det med tre.", f: linje(["Hola, soy Hugo.", ["El sábado", "oransje", "når"], "juego al", ["fútbol", "bla", "hva"], "a las", ["once", "gronn", "klokka"], "."]) },
    { t: "Noen ord høres nesten like ut. Vær ekstra våken på disse.", f: tab([["Hører du …", "… eller?"], ["<dos> (2)", "<doce> (12)"], ["<sesenta> (60)", "<setenta> (70)"], ["<martes> (tirsdag)", "<marzo> (mars)"], ["<cuatro> (4)", "<cuarto> (kvart)"]]) },
    { t: "Pass på <no> og <pero> (men). De snur ofte meningen: <No es en el aula cinco, es en el aula doce>." }
  ], oppgave: grader([[lytting(OPPT), lytting(OPPT), av(LYSP), av(LYSP), TLH, KLH], [lytting(OPPT), lytting(OPPT), av(LYSP), lfyll, TLH, KLH], [lytting(OPPT), lytting(OPPT), av(LYSP), lfyll, TLH, KLH], [lytting(OPPT), lytting(OPPT), av(LYSP), av(LYSP), lfyll, KLH], [lytting(OPPT), lytting(OPPT), av(LYSP), av(LYSP), lfyll, KLH]]) });

/* ---------- Lese ---------- */
const LES = tekster(`#1 Fire korte hilsener
¡Hola! Me llamo Amina. Soy de Noruega. Tengo trece años.

¡Buenos días! Soy Thiago, de Argentina. Tengo trece años y me gusta el baloncesto.

¡Hola! Me llamo Carmen. Soy la abuela de Mateo. Tengo setenta años.

¡Guau! Me llamo Churro. Soy un perro. Tengo cuatro años.
* guau = voff ; la abuela = bestemoren
1N Hvem er fra Norge? | Amina | Thiago | Carmen | Churro || <Soy de Noruega>: jeg er fra Norge.
1N Hvem er eldst? | Carmen | Thiago | Amina | Churro || <Setenta> er 70.
1N Hvem er et dyr? | Churro | Carmen | Amina | Thiago || <Soy un perro>: jeg er en hund.
1N Hva liker Thiago? | Basketball | Fotball | Hunder | Musikk || <Me gusta el baloncesto>.
1P Hvor gamle er de? | Carmen = 70 / Amina = 13 / Churro = 4 || <Setenta, trece, cuatro>.
1M Trykk på navnet på dyret. | Me llamo [Churro]. Soy un perro. || <Un perro> er en hund.
1f Hvem er tretten år? | Amina ; Thiago | Carmen ; Churro || <Tengo trece años> står i to av hilsenene.
#12 Rommet til Hugo
Me llamo Hugo y esta es mi habitación. Hay una cama, una mesa y una silla azul. En la mesa hay un ordenador y tres libros. Mi perro está en la cama. ¡No es su cama!
* la cama = senga ; esta es = dette er
12N Hvem ligger i senga? | Hunden | Hugo | Katten | Ingen || <Mi perro está en la cama>.
12N Hvilken farge har stolen? | Blå | Rød | Hvit | Grønn || <Una silla azul>.
12f Hva er på bordet? | en datamaskin ; bøker | en hund ; en stol || <En la mesa hay un ordenador y tres libros>.
2N Hva betyr den siste setningen, <¡No es su cama!>? | Det er ikke hundens seng! | Det er ikke Hugos egen hund! | Det er ingen seng på rommet! || <Su> er «hans, hennes, dens». Hugo synes hunden skal ligge et annet sted.
12T Hvor mange bøker er det på bordet? Skriv tallet på spansk. | tres / tres libros || <Tres libros>.
2G Velg ordet som passer med teksten. | En la habitación hay una [silla|puerta|pizarra] azul. || <Una silla azul> er en blå stol.
#12 Klassen til Lucía
En mi clase hay veintiséis alumnos: catorce chicas y doce chicos. El profesor de música se llama Pablo. Es muy simpático. Mi mejor amiga es Elena. Es alta y tiene el pelo rubio.
* los alumnos = elevene ; mejor amiga = beste venninne
12N Hvor mange elever er det i klassen? | 26 | 14 | 12 | 36 || <Veintiséis> er 26: 14 jenter og 12 gutter.
12N Hvem er Elena? | Venninnen til Lucía | Den nye musikklæreren | Søsteren til Pablo | Moren til Lucía || <Mi mejor amiga es Elena>.
12N Hvordan er Pablo? | Hyggelig | Streng | Høy | Blond || <Es muy simpático>.
12f Hvordan ser Elena ut? | høy ; blond | lav ; svarthåret || <Es alta y tiene el pelo rubio>.
2T Hvilket fag underviser Pablo i? Skriv det på spansk. | música / la música / de música || <El profesor de música>.
2G Velg ordet som passer med teksten. | En la clase hay [catorce|doce|cuarenta] chicas. || <Catorce chicas y doce chicos>: 14 og 12.
#12 Fire lapper på kjøkkenbordet
Mamá: estoy en el parque con Churro. Hugo

Hugo: la comida está en el horno. Papá

Lucía: ¿dónde están mis zapatillas? Hugo

Hugo: tus zapatillas están debajo de tu cama. ¡Siempre! Lucía
* el horno = ovnen ; las zapatillas = joggeskoene ; debajo de = under ; la cama = senga
12N Hvor er Hugo når han skriver til mamma? | I parken | På skolen | I senga | På kjøkkenet || <Estoy en el parque>.
12N Hvor er maten? | I ovnen | I kjøleskapet | På bordet | I parken || <En el horno> er «i ovnen».
12N Hva leter Hugo etter? | Joggeskoene | Hunden | Maten | Senga || <¿Dónde están mis zapatillas?>
12P Hvem har skrevet hva? | At maten er i ovnen = Papá / At han er i parken = Hugo / Hvor skoene er = Lucía || Navnet til slutt er den som skriver.
2N Hvorfor skriver Lucía <¡Siempre!>? | Skoene ligger alltid der | Hun er alltid sulten | Hugo er alltid i parken || <Siempre> er «alltid».
#23 Uka til Thiago
Lunes: baloncesto a las seis.
Martes: examen de historia.
Miércoles: baloncesto a las seis.
Jueves: cine con papá.
Viernes: guitarra con Nico.
Sábado: partido de baloncesto a las once.
Domingo: ¡nada!
* el partido = kampen
23N Når på dagen er kampen? | Om formiddagen | Om ettermiddagen | Om kvelden || <A las once> er klokka elleve.
23N Hvem skal han på kino med? | Faren sin | Nico | Laget | Ingen || <Cine con papá>.
23f Hvilke dager er det noe med basketball? | mandag ; onsdag ; lørdag | tirsdag ; torsdag || Trening mandag og onsdag, kamp lørdag.
23N Når bør han lese til historieprøven? | På mandag | På onsdag | På torsdag | På lørdag || Prøven er tirsdag (<martes>), så mandag er den siste muligheten av disse.
23T Hvilken dag er ledig? Skriv den på spansk. | domingo / el domingo / los domingos || <Domingo: ¡nada!> Søndag: ingenting.
#34 Fra klassechatten
Elena: ¿Quién tiene los deberes de inglés?
Pablo: Yo no. ¿Hay deberes?
Lucía: Sí, la página veintidós, los ejercicios tres y cuatro.
Elena: ¡Gracias, Lucía! ¿Estudiamos juntas en la biblioteca?
Lucía: Vale. ¿A las cinco?
Pablo: ¿Y yo?
Lucía: Tú también, pero sin guitarra, por favor.
* la página = siden ; los ejercicios = oppgavene ; juntas = sammen (om jenter) ; sin = uten
34N Hva er leksa? | Side 22, oppgave 3 og 4 | Side 12, oppgave 3 og 4 | Side 34, oppgave 2 | Side 22, alle oppgavene || <La página veintidós, los ejercicios tres y cuatro>.
34N Hvor skal de møtes? | På biblioteket | På skolen | Hjemme hos Lucía | På en kafé || <En la biblioteca>. Obs: <la librería> er en bokhandel.
34N Hvem visste ikke at de hadde lekse? | Pablo | Elena | Lucía | Ingen || <¿Hay deberes?>
34N Hva må Pablo la ligge hjemme? | Gitaren | Mobilen | Lekseboka | Søsteren || <Sin guitarra>: uten gitar.
34T Hvilket ord bruker Lucía for «ok»? | vale || <Vale> brukes hele tiden i Spania. I Latin-Amerika sier man heller <bueno, dale> eller <está bien>.
#45 Camila på sykkel
Los domingos por la mañana, en Bogotá no hay coches en muchas calles grandes. Las calles son para las bicis y para las personas que corren o caminan. Se llama la Ciclovía. Camila y su padre salen a las ocho, porque a las diez hay mucha gente. En el parque compran una arepa y un jugo de mango. Andrés no va con ellos: ¡duerme hasta las once!
* las calles = gatene ; corren = løper ; caminan = går til fots ; salen = drar av gårde ; mucha gente = mange folk ; no va con ellos = blir ikke med ; duerme hasta = sover til
45N Hva er <la Ciclovía>? | Gater som er stengt for biler på søndager | En sykkelbutikk i et kjøpesenter | Et sykkelritt for proffer | En park || <No hay coches en muchas calles grandes. Las calles son para las bicis …>
45N Hvorfor drar de klokka åtte? | Fordi det blir folksomt klokka ti | Fordi Andrés våkner og vil bli med klokka ti | Fordi butikken åpner da | Fordi bilene kommer klokka ti || <Porque a las diez hay mucha gente>: mye folk.
45N Hva gjør Andrés? | Sover til klokka elleve | Sykler alene en annen vei | Kjøper mat | Løper i parken || <Duerme hasta las once>.
45f Hvem kan bruke gatene da? | syklister ; de som løper ; de som går | bilister || <Las bicis … las personas que corren o caminan>.
45T Hva drikker de? Skriv det på spansk. | jugo de mango / un jugo de mango / jugo / el jugo de mango / zumo de mango / un zumo de mango || I Colombia sier man <jugo>, i Spania <zumo>.
45N <Una arepa> er mat. Hva slags mat er det mest sannsynlig? | Et flatt, varmt brød av mais | En kald drikk med is | En type sykkel || Teksten sier at de kjøper den i parken sammen med jus. <Arepas> av mais er vanlige i Colombia og Venezuela.
#5 Annonsen
Se busca gato. Es gris y blanco, muy gordo y un poco antipático. Se llama Capitán. Tiene un ojo verde y un ojo azul. No le gustan los perros, los niños, los vecinos ni la música. Le encanta el jamón. Si lo ves, no lo toques: llama a mi abuela. Está muy triste. Yo, no tanto.
* gordo = tjukk ; un ojo = et øye ; si lo ves = hvis du ser ham ; tocar = ta på ; llamar a = ringe til ; no tanto = ikke så veldig
5N Hva slags tekst er det? | En etterlysning | En matoppskrift | Et bursdagskort | En reklame for skinke || <Se busca gato> betyr «katt etterlyses».
5N Hva er spesielt med øynene til katten? | De har ulik farge | De er begge to grønne | Han har bare ett | De er grå || <Un ojo verde y un ojo azul>.
5N Hva skal du gjøre hvis du ser katten? | Ringe bestemoren, og ikke ta på katten | Gi katten til en nabo | Ta katten med hjem og gi den mat | Lokke katten med musikk || <No lo toques: llama a mi abuela>: ikke rør den, ring til bestemoren min.
5N Hva mener den som skriver, med <Yo, no tanto>? | At hen ikke er så lei seg | At hen er enda mer lei seg enn bestemoren | At hen eier katten | At hen ikke liker bestemoren || Bestemoren <está muy triste>, veldig lei seg. <Yo, no tanto>: jeg, ikke så mye.
5T Hva kan du lokke katten med? Skriv ordet på spansk. | jamón / el jamón / con jamón || <Le encanta el jamón>: han elsker skinke.
5f Hva liker katten ikke? | hunder ; barn ; musikk | skinke || <No le gustan los perros, los niños, los vecinos ni la música>.
#2 Lucía skriver til Amina
Hola, Amina:
¿Qué tal? Hoy es sábado y no hay clase. Por la mañana juego al fútbol con mi equipo. A las dos como con mi familia: hay paella. Por la tarde estudio un poco, porque el lunes tengo un examen de inglés. ¿Y tú? ¿Qué haces los sábados?
Un beso,
Lucía
* no hay clase = det er ikke skole ; el examen = prøven
2N Hva gjør Lucía om formiddagen? | Spiller fotball | Leser til prøve | Er på skolen | Lager paella || <Por la mañana juego al fútbol>.
2N Når spiser hun lunsj? | Klokka to | Klokka tolv | Klokka ti | Klokka fire || <A las dos como con mi familia>.
2N Hvorfor leser hun om ettermiddagen? | Hun har engelskprøve på mandag | Hun har glemt en matteprøve på fredag | Moren hennes er lærer | Laget har fri || <Porque el lunes tengo un examen de inglés>.
2N <Un beso> betyr «et kyss». Hvorfor skriver hun det? | Det er en vanlig hilsen mellom venner | Hun er forelsket og vil si det på en morsom måte | Hun er sur på Amina || Venner og familie slutter ofte med <un beso> eller <un abrazo> (en klem).
2r Sett dagen til Lucía i rekkefølge. | Spiller fotball / Spiser paella / Leser engelsk || <Por la mañana>, <a las dos>, <por la tarde>.
2T Hvilken dag er det i brevet? Skriv den på spansk. | sábado / el sábado / es sábado / hoy es sábado || <Hoy es sábado>.
#3 Camila og Andrés
Camila y Andrés son gemelos, pero son muy diferentes. Camila es habladora y activa. Le gustan la bici y la guitarra, y tiene muchos amigos. Andrés es tranquilo y un poco tímido. No le gusta el deporte, pero le encanta el ajedrez. Los dos tienen el pelo negro y los ojos marrones. ¡Y los dos hablan mucho cuando tienen hambre!
* gemelos = tvillinger ; diferentes = ulike ; habladora = pratsom ; el ajedrez = sjakk ; cuando = når
3N Hva er Camila og Andrés? | Tvillinger | Venner fra skolen | Fettere | Naboer || <Son gemelos>.
3N Hvem liker sjakk? | Andrés | Camila | Begge | Ingen av dem || <Le encanta el ajedrez> står om Andrés.
3c Hvem passer beskrivelsen til? | Camila: snakker mye ; sykler / Andrés: er litt sjenert ; liker sjakk / Begge: har svart hår || <Los dos> betyr «begge to».
3N Når snakker begge mye? | Når de er sultne | Når de sykler sammen | Når de er trøtte | Når de har bursdag || <Cuando tienen hambre>.
3G Fyll ut etter teksten. | Camila es [habladora|tímida|perezosa]. A Andrés no le gusta el [deporte|ajedrez|pelo]. || Hun er pratsom, og han liker ikke idrett.
3T Skriv på spansk: Hvilken farge har håret deres? | negro / el pelo negro / es negro / pelo negro / tienen el pelo negro / color negro || <Los dos tienen el pelo negro>.
#34 Meny på kafé El Gato Azul
Desayunos: café con leche y tostada, 3 euros. Zumo de naranja, 2 euros con 50.
Comidas (de 13:00 a 16:00): menú del día, 12 euros. Hoy: sopa de tomate, pollo con patatas y fruta.
Meriendas: chocolate con churros, 4 euros.
Los lunes está cerrado. No aceptamos tarjetas.
* la tostada = det ristede brødet ; cerrado = stengt ; no aceptamos = vi tar ikke ; la tarjeta = bankkortet
34N Hva koster dagens meny? | 12 euro | 3 euro | 4 euro | 16 euro || <Menú del día, 12 euros>.
34N Du vil spise der på en mandag. Hva er problemet? | De har stengt på mandager | De har bare suppe på mandager | De åpner ikke før klokka fire på mandager || <Los lunes está cerrado>: stengt på mandager.
34N Hvordan må du betale? | Kontant | Med kort | Med mobilen | Du kan velge || <No aceptamos tarjetas>: vi tar ikke kort.
34f Hva er med i dagens meny? | tomatsuppe ; kylling ; frukt | churros ; juice ; kaffe || <Sopa de tomate, pollo con patatas y fruta>.
34T Hva heter måltidet mellom lunsj og kveldsmat på spansk? Finn ordet i menyen. | merienda / la merienda / meriendas / las meriendas || <La merienda> er mellommåltidet rundt klokka fem eller seks.
4N Klokka er 16.30. Hva kan du få? | Sjokolade med churros | Dagens meny med suppe og frukt | Kylling med poteter || Lunsjen serveres fra 13 til 16. <Merienda> er på ettermiddagen.
#45 Mateo og bestemoren
En mi casa somos tres personas y un gato. Mi madre trabaja en una farmacia y llega a casa a las siete. Por eso, después de la escuela estoy con mi abuela Carmen. Ella cocina y yo dibujo en la mesa de la cocina. A veces dibujo a Taco, pero nunca está tranquilo. Mi abuela no sabe usar el celular, y yo no sé cocinar. Así que tenemos un plan: los viernes ella me enseña una receta y yo le enseño una aplicación.
* la farmacia = apoteket ; llega a casa = kommer hjem ; después de = etter ; a veces = av og til ; no sabe usar = kan ikke bruke ; me enseña = lærer meg ; la receta = oppskriften ; la aplicación = appen
45N Hvorfor er Mateo sammen med bestemoren etter skolen? | Moren kommer ikke hjem før klokka sju | Moren bor i en annen by enn dem | Bestemoren er lærer | Katten er syk || <Mi madre trabaja … y llega a casa a las siete. Por eso …> <Por eso> er «derfor».
45N Hvorfor er Taco vanskelig å tegne? | Han ligger aldri stille | Han er helt svart i pelsen | Han er aldri hjemme | Han liker ikke Mateo || <Nunca está tranquilo>: han er aldri rolig.
45N Hva er planen på fredager? | De lærer hverandre noe nytt, hun matlaging og han mobil | De lager middag til moren | De tegner sammen på kjøkkenet | De kjøper ny mobil || <Ella me enseña una receta y yo le enseño una aplicación>.
45N Hva betyr <así que>? | Så, derfor | Aldri | Kanskje | Fordi || <Así que tenemos un plan>: så vi har en plan.
45c Hvem kan hva? | Bestemoren: lage mat / Mateo: bruke mobilen ; tegne || <Mi abuela no sabe usar el celular, y yo no sé cocinar>.
45T Svar på spansk med hel setning: <¿Dónde trabaja la madre de Mateo?> | Trabaja en una farmacia. / La madre de Mateo trabaja en una farmacia. / En una farmacia. / Ella trabaja en una farmacia. / La madre trabaja en una farmacia. / Su madre trabaja en una farmacia. || <Trabaja en una farmacia>: hun jobber på et apotek.
45T Hvilket ord i teksten viser at Mateo er fra Latin-Amerika? (Det betyr «mobil».) | celular / el celular || I Spania sier man <el móvil>.
#5 En liten historie: Sekken
Es lunes por la tarde. Diego llega a la biblioteca, abre la mochila y no comprende nada. No hay libros. No hay cuaderno. Hay un vestido de flamenco, unas zapatillas y una botella de agua. En ese momento suena su móvil. Es Lucía: «Diego, estoy en la clase de baile y tengo un problema. En mi mochila hay tres libros de matemáticas y un bocadillo de queso. ¡El bocadillo está muy rico, gracias!»
* llega a = kommer til ; la biblioteca = biblioteket ; abre = åpner ; un vestido = en kjole ; las zapatillas = skoene ; en ese momento = akkurat da ; suena = ringer ; muy rico = veldig godt
5N Hva har skjedd? | Diego og Lucía har byttet sekk | Diego har glemt sekken hjemme på kjøkkenet | Lucía har tatt mobilen til Diego | Diego skal danse flamenco || I sekken til Diego ligger dansetøyet, og i Lucías sekk ligger bøkene hans.
5N Hva har Lucía gjort med matpakka? | Spist av den | Kastet den i søpla | Gitt den til en lærer | Lagt den i kjøleskapet || <¡El bocadillo está muy rico, gracias!> Den smaker godt, og hun takker.
5f Hva finner Diego i sekken? | en kjole ; sko ; vann | bøker ; en baguett ; en skrivebok || <Un vestido de flamenco, unas zapatillas y una botella de agua>.
5r Sett hendelsene i rekkefølge. | Diego kommer til biblioteket / Han åpner sekken / Han finner en kjole / Lucía ringer || <Llega, abre, hay un vestido, suena su móvil>.
5T Skriv på spansk: Hvor er Lucía når hun ringer? | en la clase de baile / está en la clase de baile / en clase de baile / Lucía está en la clase de baile / en una clase de baile || <Estoy en la clase de baile>.
5T Hva betyr <suena su móvil>? Skriv på norsk. | mobilen hans ringer / telefonen hans ringer / mobilen ringer / telefonen ringer / mobilen til Diego ringer / det ringer på mobilen hans / mobiltelefonen hans ringer || <Suena> er «ringer, lyder», og <su móvil> er «mobilen hans».`);
LES.forEach(t => t.q.forEach(q => { if (q.o.sp.startsWith("Hva betyr <suena")) { delete q.o.sprak; q.o.haand = false; } }));
ferd({ id: "es8-lese", kap: "Lese, lytte og skrive", navn: "Lese korte tekster", ikon: "📖", om: "Meldinger, en meny og små fortellinger.",
  forklar: () => [
    { t: "Les hele teksten én gang uten å stoppe. Mange ord ligner på norsk og engelsk, og resten kan du ofte gjette.", f: tab([["I teksten", "Du kan gjette"], ["<música, chocolate, familia>", "musikk, sjokolade, familie"], ["<interesante, problema>", "interessant, problem"], ["<momento, persona>", "øyeblikk (moment), person"]]) },
    { t: "Så leser du spørsmålet, og leter opp **stedet** i teksten der svaret står.", f: bokser([["Når spiser hun lunsj?", "<Por la mañana juego al fútbol. **A las dos como** con mi familia.>".replace(/\*\*/g, ""), "bla"]]) },
    { t: "Disse småordene binder teksten sammen. De forteller hva som er årsak, motsetning og rekkefølge.", f: tab([["Ord", "Betyr"], ["<porque>", "fordi"], ["<pero>", "men"], ["<por eso>, <así que>", "derfor, så"], ["<después>", "etterpå"], ["<también>", "også"]]) },
    { t: "Husk at verbet kan stå uten person. <Trabaja en una farmacia> er «hun jobber på et apotek». Se bakover for å finne ut hvem det er." }
  ], oppgave: grader([1, 2, 3, 4, 5].map(() => [lesing(LES)])) });

/* ---------- Skrive ---------- */
const FRI = fri(`1 Skriv en melding til Lucía. Si hei, hva du heter, og hvor du er fra. | 6 | Du begynner med en hilsen ; Du bruker «me llamo» eller «soy» ; Du bruker «soy de» | ¡Hola, Lucía! Me llamo Jonas. Soy de Noruega. | Hei, Lucía! Jeg heter Jonas. Jeg er fra Norge.
1 Skriv en kort presentasjon: navn, alder og hvor du bor. | 7 | Du bruker «tengo» om alderen ; Du bruker «vivo en» ; Setningene begynner med stor bokstav | Me llamo Amina. Tengo trece años. Vivo en Oslo. | Jeg heter Amina. Jeg er 13 år. Jeg bor i Oslo.
1 Skriv tre setninger om dyr du har, eller gjerne vil ha. | 8 | Du bruker «tengo» eller «quiero» ; Du har med <un> eller <una> ; Hver setning slutter med punktum | Tengo un perro. Se llama Churro. Es marrón. | Jeg har en hund. Den heter Churro. Den er brun.
1 Skriv en handleliste med fem ting på spansk. | 5 | Du har med fem ting ; Du har sjekket skrivemåten ; Du har med tall eller mengde på minst én | pan, leche, cuatro manzanas, queso y agua | brød, melk, fire epler, ost og vann
1 Skriv tre ting du liker, i hele setninger. | 9 | Du bruker «me gusta» eller «me gustan» ; Artikkelen er med: el, la, los, las | Me gusta la música. Me gusta el fútbol. Me gustan los gatos. | Jeg liker musikk. Jeg liker fotball. Jeg liker katter.
12 Skriv om en i familien: navn, alder og én ting personen er. | 9 | Du bruker «se llama» ; Du bruker «tiene … años» ; Adjektivet passer til personen | Mi hermano se llama Hugo. Tiene diez años. Es muy simpático. | Broren min heter Hugo. Han er ti år. Han er veldig hyggelig.
2 Beskriv rommet ditt med minst fire ting som er der. | 12 | Du bruker «hay» ; Du skriver hvor minst én ting er ; Du bruker en farge | En mi habitación hay una cama, una mesa y dos sillas. El ordenador está en la mesa. Las sillas son azules. | På rommet mitt er det en seng, et bord og to stoler. Datamaskinen står på bordet. Stolene er blå.
2 Skriv til Mateo hva du gjør på en vanlig lørdag. | 12 | Du bruker minst to verb i jeg-form (-o) ; Du skriver når på dagen ; Du avslutter med et spørsmål | Por la mañana juego al fútbol. Por la tarde escucho música y leo. ¿Y tú? | Om formiddagen spiller jeg fotball. Om ettermiddagen hører jeg på musikk og leser. Og du?
2 Inviter en venn på kino. Skriv dag og klokkeslett. | 9 | Du bruker «¿Quieres …?» ; Dagen har «el» foran ; Klokkeslettet begynner med «a las» eller «a la» | ¡Hola, Pablo! ¿Quieres ir al cine el viernes a las seis? | Hei, Pablo! Vil du gå på kino på fredag klokka seks?
23 Beskriv deg selv: hår, øyne og to ting du er. | 11 | Du bruker «tengo» om hår og øyne ; Du bruker «soy» om hvordan du er ; Adjektivene passer | Tengo el pelo corto y los ojos marrones. Soy tranquila y un poco tímida. | Jeg har kort hår og brune øyne. Jeg er rolig og litt sjenert.
3 Skriv om skoledagen: når den begynner, hva du liker, og hva du ikke liker. | 16 | Du har med et klokkeslett ; Du bruker «pero» eller «porque» ; Du bruker «no me gusta» | Mi primera clase es a las ocho y media. Me gusta la historia porque es interesante, pero no me gustan los exámenes. | Den første timen min er klokka halv ni. Jeg liker historie fordi det er interessant, men jeg liker ikke prøver.
3 Du er på kafé med en venn. Skriv samtalen med servitøren, minst fire replikker. | 14 | Dere hilser og takker ; Dere bestiller med «quiero» eller «para mí» ; Dere spør om prisen | – Buenas tardes. Un café con leche, por favor. – ¿Y para ti? – Para mí, un zumo de naranja. ¿Cuánto es? – Son cuatro euros. | – God ettermiddag. En kaffe med melk, takk. – Og til deg? – En appelsinjuice til meg. Hvor mye blir det? – Det blir fire euro.
3 Skriv en presentasjon av en figur du har funnet på. | 16 | Du skriver navn, alder og bosted ; Du beskriver utseendet ; Du skriver hva figuren liker | Se llama Capitán Calcetín. Tiene cien años y vive en una mochila. Es verde y muy pequeño. Le gustan los churros. | Han heter Kaptein Sokk. Han er hundre år og bor i en sekk. Han er grønn og veldig liten. Han liker churros.
34 Skriv tre spørsmål til Camila, og de svarene du tror hun gir. | 16 | Alle spørsmål har ¿ foran og ? bak ; Spørreordene har aksent ; Svarene er hele setninger | ¿Dónde vives? Vivo en Bogotá. ¿Qué te gusta hacer? Me gusta tocar la guitarra. ¿Cuántos hermanos tienes? Tengo un hermano. | Hvor bor du? Jeg bor i Bogotá. Hva liker du å gjøre? Jeg liker å spille gitar. Hvor mange søsken har du? Jeg har en bror.
4 Sammenlikn to i familien eller to venner. Hva er likt, og hva er ulikt? | 18 | Du bruker «pero» ; Du bruker «los dos» eller «también» ; Verbene passer til personene | Mi hermana es alta y habladora, pero mi hermano es bajo y tranquilo. Los dos tienen el pelo negro y los dos comen mucho. | Søsteren min er høy og pratsom, men broren min er lav og rolig. Begge har svart hår, og begge spiser mye.
4 Svar på meldingen fra Lucía: <¡Hola! ¿Qué haces los domingos? ¿Te gusta cocinar?> | 16 | Du svarer på begge spørsmålene ; Du gir en grunn med «porque» ; Du spør om noe tilbake | ¡Hola, Lucía! Los domingos leo y escucho música. No me gusta cocinar porque la cocina es un caos. ¿Y tú? ¿Cocinas? | Hei, Lucía! På søndager leser jeg og hører på musikk. Jeg liker ikke å lage mat fordi kjøkkenet er et kaos. Og du? Lager du mat?
4 Skriv en ukeplan i hele setninger, minst fire dager. | 20 | Dagene har «el» eller «los» foran og liten bokstav ; Verbene står i jeg-form ; Du varierer verbene | Los lunes estudio español. Los martes juego al baloncesto. Los jueves cocino con mi padre. Los sábados no hago nada. | På mandager lærer jeg spansk. På tirsdager spiller jeg basketball. På torsdager lager jeg mat med faren min. På lørdager gjør jeg ingenting.
45 Skriv en liten historie på nåtid om et dyr som gjør noe det ikke skal. | 22 | Historien har en begynnelse og en slutt ; Du bruker minst fire ulike verb ; Du bruker «pero» eller «porque» | Son las doce de la noche. El perro abre la nevera y come el jamón. Mi madre entra en la cocina, pero el perro no está. Solo está el gato. | Klokka er tolv om natta. Hunden åpner kjøleskapet og spiser skinka. Moren min kommer inn på kjøkkenet, men hunden er ikke der. Bare katten er der.
5 Skriv en e-post til en vertsfamilie i Spania. Presenter deg, og fortell om mat du liker og ikke liker. | 28 | Du begynner og slutter høflig ; Du forteller om deg selv ; Du skriver om mat med «me gusta» og «no me gusta» ; Du stiller minst ett spørsmål | Hola, familia Romero: Me llamo Jonas y tengo trece años. Vivo en Oslo con mi madre y mi hermana. Me gustan el pescado y la fruta, pero no me gusta la leche. ¿Tienen animales? Un saludo, Jonas | Hei, familien Romero. Jeg heter Jonas og er 13 år. Jeg bor i Oslo sammen med moren min og søsteren min. Jeg liker fisk og frukt, men jeg liker ikke melk. Har dere dyr? Hilsen Jonas
5 Skriv om Norge til en klasse i Mexico: hvor det er, hvordan været er, og hva folk liker. | 26 | Du bruker «está en» og «es» ; Du bruker «hace frío» eller andre ord for været ; Du bruker «nos gusta» | Noruega es un país largo y está en el norte de Europa. En invierno hace mucho frío y hay nieve. Nos gusta esquiar y nos gusta mucho el café. | Norge er et langt land og ligger nord i Europa. Om vinteren er det veldig kaldt, og det er snø. Vi liker å gå på ski, og vi liker kaffe veldig godt.
5 Skriv om en person du beundrer. Du trenger ikke skrive hvem det er. | 26 | Du beskriver hvordan personen er ; Du skriver hva personen gjør ; Du forklarer hvorfor med «porque» | Mi abuela tiene setenta y cinco años y vive en el campo. Es muy fuerte y divertida. Trabaja en el jardín, lee mucho y habla tres idiomas. Me gusta porque siempre tiene tiempo. | Bestemoren min er 75 år og bor på landet. Hun er veldig sterk og morsom. Hun jobber i hagen, leser mye og snakker tre språk. Jeg liker henne fordi hun alltid har tid.
5 Skriv en samtale mellom to som er uenige om hva de skal spise. | 22 | Begge sier hva de liker ; Dere bruker «a mí también», «a mí no» eller «a mí tampoco» ; Dere blir enige til slutt | – ¿Comemos pizza? – No, no me gusta el queso. ¿Comemos pescado? – A mí no me gusta el pescado. ¿Te gustan los tacos? – ¡Sí, me encantan! – Vale, tacos para los dos. | – Skal vi spise pizza? – Nei, jeg liker ikke ost. Skal vi spise fisk? – Jeg liker ikke fisk. Liker du taco? – Ja, jeg elsker det! – Ok, taco til begge.`);
const SKSP = sp(`1R Sett meldingen i rekkefølge: hilsen, hvem du er, et spørsmål og farvel. | ¡Hola, Mateo! / Soy Jonas, de Noruega. / ¿Qué tal? / ¡Hasta luego! || Hei, Mateo! Jeg er Jonas, fra Norge. Hvordan går det? Vi ses!
1N Hvilken av disse åpner en melding til en venn? | ¡Hola, Camila! | Hasta luego, | Un beso, | De nada. || De andre brukes når du slutter eller svarer på en takk.
12G Velg bindeordet: «Jeg heter Lucía og er fra Sevilla.» | Me llamo Lucía [y|pero|porque] soy de Sevilla. || <Y> er «og».
12G Velg bindeordet: «Jeg liker ost, men jeg liker ikke melk.» | Me gusta el queso, [pero|porque|y] no me gusta la leche. || <Pero> er «men».
23G Velg bindeordet: «Jeg spiser ikke baguetten fordi jeg ikke er sulten.» | No como el bocadillo [porque|pero|y] no tengo hambre. || <Porque> er «fordi».
12P Hva betyr bindeordene? | y = og / pero = men / porque = fordi / también = også || Med disse fire kan du binde sammen nesten alt på 8. trinn.
23C Hilsen først eller sist i en melding? | Først: ¡Hola! ; Querida Ana: ; Buenos días, / Sist: Un beso, ; Hasta pronto, ; Un saludo, || <Querida Ana> er «kjære Ana». <Un saludo> er «hilsen».
2N Hvilken setning er skrevet riktig? | Los lunes estudio español. | Los Lunes estudio Español. | Los lunes estudio Español. | Los Lunes estudio español. || Dager, måneder og språk har liten bokstav på spansk.
23N Hvilken setning er skrevet riktig? | ¿Qué hora es? | Qué hora es? | ¿Que hora es? | ¿Qué hora es || <¿> foran, <?> bak, og aksent på spørreordet.
3R Bygg avsnittet i denne rekkefølgen: hva jeg har, navnet, hvordan han er, og en vending med «men». (<miedo de> = redd for) | Tengo un gato. / Se llama Taco. / Es negro y muy grande. / Pero tiene miedo de los pájaros. || Først hva, så navnet, så hvordan den er, og til slutt vendingen med <pero>.
34W Bind sammen til én setning: «Jeg er sulten, men jeg liker ikke fisk.» | Tengo hambre, / pero / no / me / gusta / el pescado. | porque || <Pero> er «men».
34T Bind sammen med <porque>: «Jeg er hjemme fordi det regner.» (hjemme = en casa, det regner = llueve) | Estoy en casa porque llueve. / Yo estoy en casa porque llueve. / Estoy en casa porque está lloviendo. || <Estar> om hvor man er.
34A Rett meldingen. Pass på store bokstaver og aksenter: <hola lucia, que tal> | ¡Hola, Lucía! ¿Qué tal? / Hola, Lucía, ¿qué tal? / Hola, Lucía. ¿Qué tal? || <Lucía> og <qué> skal ha aksent. Husk også <¡> og <¿> foran.
4N Hvorfor heter det <español e inglés>, og ikke <español y inglés>? | <Y> blir <e> foran i-lyd | <E> brukes mellom to språk | <E> er høfligere enn <y> || To i-lyder etter hverandre er tungt å si. Det samme skjer i <padre e hijo>.
45T Bytt ut gjentakelsen. Skriv som én setning med <y>: <Lucía canta. Lucía baila.> | Lucía canta y baila. / Lucía baila y canta. || Personen trenger bare å stå én gang.
45N Hvilken tekst flyter best? | <Me gusta nadar porque es divertido, pero no me gusta correr.> | <Me gusta nadar. Es divertido. No me gusta correr. No es divertido.> | <Me gusta nadar y es divertido y no me gusta correr y es malo.> || Bindeordene viser hvordan tankene henger sammen: grunn og motsetning.
45W Lag én setning: «Fordi det er søndag, leser jeg i senga.» | Leo / en la cama / porque / es / domingo. | pero || <Porque> står på spansk helst midt i setningen, ikke først.
4C Venn eller voksen du ikke kjenner? | Til en venn: ¿Qué tal, tío? ; Un beso, / Til en ukjent voksen: Estimada señora López: ; Un saludo cordial, || <Estimada> er høflig «kjære». <Tío> (egentlig «onkel») er slang for «kompis» i Spania.
5T Rett setningen: <Me gusta el fútbol pero no me gusta los deberes.> | Me gusta el fútbol, pero no me gustan los deberes. || <Los deberes> er flertall: <gustan>.
5T Oversett: Jeg liker katter, men jeg har en hund. | Me gustan los gatos, pero tengo un perro. / A mí me gustan los gatos, pero tengo un perro. / Me gustan los gatos, pero yo tengo un perro. || Flertall: <gustan los gatos>.
5M Trykk på alle bindeordene. | Estudio español [porque] quiero viajar a Chile, [pero] mi hermano estudia francés [y] alemán. || <Porque, pero, y>.
1P Hva kan du svare? | ¿Cómo te llamas? = Me llamo Ana. / ¿De dónde eres? = Soy de Oslo. / ¿Cuántos años tienes? = Tengo trece. / ¿Qué tal? = Muy bien. || Kan du disse fire svarene, kan du skrive en hel presentasjon.
1G Velg ordet som mangler i presentasjonen. | Hola, me [llamo|soy|tengo] Pablo. [Tengo|Soy|Vivo] trece años y [vivo|llamo|tengo] en Málaga. || Hei, jeg heter Pablo. Jeg er tretten år og bor i Málaga.
1W Sett sammen setningen: «Jeg er tretten år og bor i Oslo.» | Tengo / trece / años / y / vivo / en / Oslo. | soy || Alder sies med <tengo>.
2W Sett sammen setningen: «På lørdager spiller jeg fotball.» | Los / sábados / juego / al / fútbol. | en || «På lørdager» er <los sábados>, uten noe ord for «på».
2T Skriv på spansk: Hilsen Amina (til en venn, med «en klem»; klem = abrazo). | Un abrazo, Amina / Un abrazo Amina / Un abrazo, Amina. / Abrazos, Amina || <Un abrazo> er en vanlig avslutning til venner og familie.
3G Velg ordene som binder teksten sammen: «Jeg liker skolen fordi lærerne er gode, men timene begynner veldig tidlig. Jeg liker også kantina.» | Me gusta mi escuela [porque|pero] los profesores son buenos, [pero|porque] las clases empiezan muy temprano. [También|Y] me gusta el comedor. || <Porque> gir en grunn, <pero> en motsetning, og <también> legger til noe.
3T Skriv på spansk: Jeg har også en katt. | También tengo un gato. / Yo también tengo un gato. / Tengo también un gato. / Tengo un gato también. / Tengo un gato, también. || <También> står ofte først eller rett foran verbet.
4G Rett verbene: Skriv formen som passer til «hun». (Teksten var: <Soy alta, tengo el pelo rubio y vivo en Cádiz.>) | Elena [es] alta, [tiene] el pelo rubio y [vive] en Cádiz. || Fra «jeg» til «hun»: <soy, tengo, vivo> blir <es, tiene, vive>.
4R Bygg e-posten: hilsen, hvem du er, spørsmålet, takk og avslutning. (<piscina> = svømmebasseng, <cerca de> = i nærheten av) | Estimado señor Romero: / Me llamo Amina y soy de Noruega. / ¿Hay una piscina cerca de su casa? / Muchas gracias. / Un saludo cordial, || «Kjære herr Romero: Jeg heter Amina og er fra Norge. Er det et svømmebasseng i nærheten av huset deres? Tusen takk. Vennlig hilsen»
5G Skriv bindeordene som mangler: «Jeg går ikke til parken fordi det regner, men i morgen er det sol, og da drar vi alle sammen.» | No voy al parque [porque] llueve, [pero] mañana hace sol [y] vamos todos. || Grunn: <porque>. Motsetning: <pero>. Tillegg: <y>.
5T Skriv om fra «jeg» til «hun»: <Vivo en Oslo y me gusta leer.> Begynn med <Amina>. | Amina vive en Oslo y le gusta leer. / Amina vive en Oslo y a ella le gusta leer. / Amina vive en Oslo, y le gusta leer. || <Vivo> blir <vive>, og <me> blir <le>.
5W Lag setningen: «Lucía danser, og broren hennes sover fordi han er trøtt.» | Lucía / baila / y / su / hermano / duerme / porque / está / cansado. | pero || <Está cansado>: slik han har det akkurat nå. (<Duerme> er «sover», og <cansado> er «trøtt».)
5N Du har skrevet en tekst. Hva sjekker du først? | At verbene passer til personene | At teksten er lang nok | At hver setning har et vanskelig ord || Verbene bærer setningen. Se også etter <el/la> og om adjektivene passer.`);
ferd({ id: "es8-skrive", kap: "Lese, lytte og skrive", navn: "Skrive selv", ikon: "✍️", om: "Meldinger, beskrivelser og små historier.", lang: true, uprovd: true, unike: 11, former: 3,
  forklar: () => [
    { t: "Skriv med ord du kan. En kort og riktig setning er bedre enn en lang som du har oversatt ord for ord.", f: feilrett([["Yo soy trece años viejo.", "Tengo trece años."], ["Yo gusto música.", "Me gusta la música."]]) },
    { t: "Bind setningene sammen med fire ord.", f: tab([["Ord", "Betyr", "Eksempel"], ["<y>", "og", "<Canto y bailo.>"], ["<pero>", "men", "<Canto, pero mal.>"], ["<porque>", "fordi", "<Canto porque me gusta.>"], ["<también>", "også", "<También toco la guitarra.>"]]) },
    { t: "En melding til en venn har tre deler: hilsen, det du vil si, og en avslutning.", f: bokser([["Hilsen", "<¡Hola, Lucía!>", "bla"], ["Det du vil si", "<¿Quieres ir al cine el sábado?>", "oransje"], ["Avslutning", "<Un beso, Amina>", "gronn"]]) },
    { t: "Sjekk til slutt: passer verbet til personen? Passer <el, la> og adjektivet til ordet? Er ¿ og ¡ med? Har dager og språk liten bokstav?", f: linje([["¿", "rod"], ["Estudias", "bla", "du"], ["español", "gronn", "liten e"], "los", ["lunes", "gronn", "liten l"], ["?", "rod"]]) },
    { t: "Når du er ferdig med en skriveoppgave, sammenlikner du med eksempelet og går gjennom punktene. Siden kan ikke rette frie tekster, så vær ærlig med deg selv." }
  ], oppgave: grader([1, 2, 3, 4, 5].map(() => [(r, n) => FRI(r, n), av(SKSP), av(SKSP)])) });

/* ---------- Strategier ---------- */
const FALSK = L(`vaso|glass|vase|Un vaso de agua, por favor.|Et glass vann, takk.
sopa|suppe|såpe|La sopa está caliente.|Suppa er varm.
ropa|klær|tau|Compro ropa en el centro.|Jeg kjøper klær i sentrum.
gato|katt|gate|El gato duerme en la silla.|Katten sover på stolen.
largo|lang|stor|Tiene el pelo largo.|Hun har langt hår.
librería|bokhandel|bibliotek|Compro el libro en la librería.|Jeg kjøper boka i bokhandelen.
carpeta|mappe, perm|teppe|El ejercicio está en la carpeta.|Oppgaven ligger i permen.
éxito|suksess|utgang|La fiesta es un éxito.|Festen er en suksess.
constipado|forkjølet|treg i magen|Estoy en casa porque estoy constipado.|Jeg er hjemme fordi jeg er forkjølet.
once|elleve|en gang|Son las once.|Klokka er elleve.
pie|fot|pai|Tengo un pie grande y un pie pequeño.|Jeg har en stor fot og en liten fot.
red|nett|rød|El balón está en la red.|Ballen ligger i nettet.
sin|uten|sin|Un café sin leche, por favor.|En kaffe uten melk, takk.
mal|dårlig|mal, mønster|Canto muy mal.|Jeg synger veldig dårlig.
fin|slutt|pen|Es el fin de la película.|Det er slutten på filmen.
gris|grå|gris|Mi perro es gris.|Hunden min er grå.
sal|salt|en stor sal|La sopa necesita sal.|Suppa trenger salt.
leer|å lese|å le|Me gusta leer.|Jeg liker å lese.
idioma|språk|idiom|El español es un idioma.|Spansk er et språk.
actual|nåværende|egentlig|El profesor actual es muy bueno.|Den nåværende læreren er veldig god.
sensible|følsom|fornuftig|Hugo es muy sensible.|Hugo er veldig følsom.
parientes|slektninger|foreldre|Mis parientes viven en Chile.|Slektningene mine bor i Chile.
embarazada|gravid|flau|Mi tía está embarazada.|Tanta mi er gravid.
dato|opplysning|dato|Es un dato interesante.|Det er en interessant opplysning.`).map(x => { const [s, nb, tro, eks, eksNb] = del(x); return { s, nb, tro, eks, eksNb }; });
const LIKE = L(`información|informasjon
situación|situasjon
universidad|universitet
estación|stasjon
teléfono|telefon
música|musikk
hospital|sykehus
problema|problem
interesante|interessant
importante|viktig
diferente|forskjellig
chocolate|sjokolade
farmacia|apotek
familia|familie
persona|person
animal|dyr
difícil|vanskelig
posible|mulig
minuto|minutt
momento|øyeblikk
color|farge
visitar|å besøke
estudiante|student
matemáticas|matematikk
profesor|lærer
planeta|planet
energía|energi
electricidad|elektrisitet
activo|aktiv
fantástico|fantastisk`).map(x => del(x));
const falskV = n => FALSK.slice(0, n < 3 ? 16 : 24), OPPSL = L(`comemos|comer|spise|verb
hablas|hablar|snakke|verb
viven|vivir|bo|verb
escribo|escribir|skrive|verb
bailan|bailar|danse|verb
leéis|leer|lese|verb
abre|abrir|åpne|verb
pequeñas|pequeño|liten|adj
rojas|rojo|rød|adj
altos|alto|høy|adj
bonita|bonito|pen, fin|adj
simpáticas|simpático|hyggelig|adj
lápices|lápiz|blyant|sub
ciudades|ciudad|by|sub
canciones|canción|sang|sub
peces|pez|fisk|sub
relojes|reloj|klokke|sub`).map(x => del(x)), OPPG = { verb: "Verb står i grunnform, med **-ar, -er** eller **-ir**.", adj: "Adjektiv står i hankjønn entall.", sub: "Substantiv står i entall." };
const lagFeil = ([s, o, , k], r) => { const l = k === "verb" ? [o.slice(0, -2) + { ar: "er", er: "ir", ir: "er" }[o.slice(-2)], s.replace(/s$|n$/, "") + "r", o.slice(0, -2) + "o"] : k === "adj" ? [o.slice(0, -1) + "a", o + "s", o.slice(0, -1) + "as"] : [s.replace(/s$/, ""), s, o + "s"]; return r.trekk([...new Set(l)].filter(x => x !== o && x !== s), 2); };
const ABC = ["ana", "año", "arroz", "bici", "boca", "calle", "casa", "coche", "chico", "dedo", "fiesta", "gato", "hijo", "huevo", "jamón", "lápiz", "leche", "luna", "llave", "mano", "mesa", "naranja", "nube", "ojo", "pan", "pato", "perro", "queso", "rojo", "ropa", "sol", "taza", "uva", "vaca", "vaso", "zumo"].slice(1), esSort = (a, b) => a.localeCompare(b, "es");
const ST = {
  falsk: (r, n) => { const x = r.av(falskV(n)), a = r.trekk(FALSK.filter(y => y !== x && y.nb !== x.tro), 2); return { type: "valg", sp: `Hva betyr <${x.s}>? <${x.eks}>`, svar: x.nb, feil: [x.tro, ...a.map(y => y.nb)], losning: `<${stor(x.s)}> er ${x.nb}${x.tro === x.nb ? "" : `, ikke «${x.tro}»`}. Setningen betyr: ${x.eksNb} En falsk venn ser kjent ut, men betyr noe annet.` }; },
  falskPar: (r, n) => { const x = r.trekk(falskV(n), 4); return { type: "par", sp: "Falske venner: Koble ordet til det det **egentlig** betyr.", par: x.map(y => [`<${y.s}>`, y.nb]), losning: x.map(y => ({ t: `<${y.s}> = ${y.nb}, ikke «${y.tro}». <${y.eks}> (${y.eksNb})` })) }; },
  falskSk: (r, n) => { const x = r.av(falskV(n)); return { type: "tekst", haand: false, sp: `Skriv på norsk hva ordet <${x.s}> betyr: <${x.eks}>`, svar: [...x.nb.split(", "), ...({ glass: ["et glass"], suppe: ["suppa", "suppen"], katt: ["katten", "en katt"], "å lese": ["lese"], bokhandel: ["bokhandelen", "bokbutikk"], språk: ["et språk"], forkjølet: ["forkjøla"], suksess: ["en suksess"], nett: ["nettet", "et nett", "målnettet"], "nåværende": ["nå", "som er nå"], følsom: ["sensitiv", "vår"], fot: ["en fot"], slutt: ["slutten"], "mappe, perm": ["mappa", "mappen", "permen", "ringperm"], opplysning: ["en opplysning", "informasjon", "fakta"], slektninger: ["slekt", "slekta", "slektningene"], salt: ["saltet"], dårlig: ["dårleg"], klær: ["klærne", "tøy"], lang: ["langt"], grå: ["grått"], elleve: ["11"] }[x.nb] || [])], hint: `Det betyr ikke «${x.tro}». Bruk resten av setningen.`, losning: `<${stor(x.s)}> er ${x.nb}. Setningen betyr: ${x.eksNb}` }; },
  gjett: r => { const x = r.av(LIKE), f = r.trekk(LIKE.filter(y => y !== x), 3); return { type: "valg", sp: `Tenk deg at du aldri har sett ordet <${x[0]}> før. Hva betyr det mest sannsynlig?`, svar: x[1], feil: f.map(y => y[1]), losning: `<${stor(x[0])}> er ${x[1]}. ${x[0] === "chocolate" ? "Ordet kom til Europa med spanjolene, fra Mexico." : "Mange ord har samme opphav i flere språk, ofte latin eller gresk."}` }; },
  likPar: r => { const x = r.trekk(LIKE, 4); return { type: "par", sp: "Gjett deg fram: Koble de ordene som hører sammen.", par: x.map(y => [`<${y[0]}>`, y[1]]), losning: x.map(y => ({ t: `<${y[0]}> = ${y[1]}` })) }; },
  oppslag: r => { const x = r.av(OPPSL); return { type: "valg", ...ES, sp: `Du leser <${x[0]}> i en tekst. Hvilket ord slår du opp i ordboka?`, svar: x[1], feil: lagFeil(x, r), losning: `Slå opp <${x[1]}> (${x[2]}). ${OPPG[x[3]]}` }; },
  oppslagSk: r => { const x = r.av(OPPSL); return { type: "tekst", ...ES, sp: `Du leser <${x[0]}> i en tekst. Skriv formen du må slå opp i ordboka.`, svar: x[3] === "sub" ? [x[1], `el ${x[1]}`, `la ${x[1]}`] : [x[1]], hint: OPPG[x[3]], losning: `Slå opp <${x[1]}> (${x[2]}). ${OPPG[x[3]]}` }; },
  abc: (r, n) => { const l = r.trekk(ABC, n < 3 ? 3 : 4).sort(esSort); return { type: "rekke", ...ES, sp: "Sett ordene i alfabetisk rekkefølge, slik de står i ordboka.", svar: l, losning: `<${l.join(", ")}>. Ñ har sin egen plass etter n. Ch og ll sorteres nå som vanlig c + h og l + l.` }; }
};
const STSP = sp(`12N Hva bør du skrive når du lærer et nytt substantiv? | <la mesa> – bord | <mesa> – bord | <mesas> – bord | <mesa la> – bord || Lær artikkelen sammen med ordet, så kan du kjønnet med en gang.
12N Du skal lære 20 gloser til fredag. Hva virker best? | Litt hver dag | Alt sammen torsdag kveld | Å lese lista én gang nøye | Å skrive av lista uten å tenke || Hjernen husker bedre når du må hente fram ordene flere ganger med tid imellom.
12N Hva hjelper mest når du øver på gloser? | Å dekke til ordene og teste deg selv | Å lese lista om og om igjen | Å streke under alle ordene | Å ha på TV i bakgrunnen || Når du må **hente fram** ordet, sitter det bedre enn når du bare ser det.
12F Hva kan hjelpe deg å huske <la mariposa> (sommerfugl)? | si ordet høyt ; lage en setning med ordet ; tegne den | bla forbi ordet || Jo flere måter du bruker ordet på, jo lettere finner du det igjen.
12P Norsk og spansk ligner. Koble endelsene. | -ción = -sjon / -dad = -tet / -ista = -ist / -logía = -logi || <Información, universidad, artista, biología>.
23P Koble ordene som følger mønsteret. | nación = nasjon / electricidad = elektrisitet / turista = turist / psicología = psykologi || <-ción, -dad, -ista, -logía>.
23N Spanske ord begynner ikke med s + konsonant. Hva blir «stasjon»? | <estación> | <stación> | <setación> | <sestación> || Spansk setter e foran: <España, escuela, estudiante, estación>.
23T Spansk setter e foran s + konsonant. Skriv «Spania» på spansk. | España || <España>, med ñ.
23P Hva betyr forkortelsene i ordboka? | m. = hankjønn / f. = hunkjønn / pl. = flertall / adj. = adjektiv || Slik ser du at <mano> er <f.>: <la mano>.
23N I ordboka står det «mano f. hånd». Hva heter «hånda»? | <la mano> | <el mano> | <las mano> | <el manos> || <F.> betyr hunkjønn, selv om ordet slutter på -o.
3N Du slår opp «time» og finner <hora> og <clase>. Hva heter «spansktime»? | <clase de español> | <hora de español> | <tiempo de español> || <Hora> er en time på 60 minutter, <clase> er en skoletime. Les alltid eksemplene i ordboka.
34N Du slår opp «mine» og finner <mis> og <mina>. Hva passer i «vennene mine»? | <mis> | <mina> || <Mina> er en gruve eller en mine som eksploderer. Det første treffet er ikke alltid det rette.
34N Når er det smart å ikke slå opp et ord? | Når du skjønner setningen uten | Når ordet er langt | Når du aldri har sett ordet før | Når ordet står først i teksten || Slå opp ord som er nødvendige for å forstå, ikke alle.
34F Hva kan du bruke en oversetter på nettet til? | sjekke et enkelt ord ; høre uttalen ; få en idé om hva en vanskelig tekst handler om | lære grammatikk uten å tenke selv || Oversetteren kan spare tid, men den lærer ikke spansk for deg. Følg reglene på skolen din.
34N Du ber en oversetter om «Jeg er varm». Den foreslår <Soy caliente>. Hva gjør du? | Sjekker uttrykket i en ordbok | Bruker det, maskinen vet best | Bytter til engelsk || Man sier <tengo calor>. <Soy caliente> betyr noe helt annet, og er flaut å si.
45N Hvilket ord gir best treff i ordboka for «løper» i «Hun løper»? | å løpe | løper | løp | en løper || Verb slås opp i grunnform også på norsk. «En løper» kan være en person eller et teppe.
45T Mønster: <información> er informasjon. Skriv «operasjon» på spansk. | operación / la operación || -sjon blir <-ción>, med aksent på ó.
45T Mønster: <universidad> er universitet. Skriv «realitet» på spansk. | realidad / la realidad || -tet blir ofte <-dad>: <la realidad>. Disse ordene er hunkjønn.
45N Spansk har bare fire doble konsonanter i vanlige ord. Hvilket ord må være feil skrevet? | <proffesor> | <perro> | <calle> | <diccionario> || Bare c, r, l og (sjelden) n kan være doble. Det heter <profesor>. (Lånord som <pizza> er unntak.)
45N Du mangler ordet for «paraply» i en samtale. Hva er smartest? | Forklare: <la cosa para la lluvia> | Bytte til norsk | Slutte å snakke | Si «paraply» høyere || «Tingen til regnet». Slik holder du samtalen i gang. Ordet er <el paraguas>.
45N Hva betyr <paraguas> ordrett, når <para> kommer av «stopper» og <aguas> er «vann»? | «stopper vann» | «mye vann» | «vannflaske» | «under vann» || Sammensatte ord kan ofte gjettes. <El paraguas> er altså paraply.
5T Gjett ut fra mønsteret: <lavar> = vaske, <platos> = tallerkener. Hva er <un lavaplatos>? Skriv på norsk. | oppvaskmaskin / en oppvaskmaskin / oppvaskmaskinen / en maskin som vasker tallerkener / en maskin som vasker opp || «Vasker tallerkener». I Spania sier mange <lavavajillas>.
5N Du leser <Se me ha perdido el móvil y no sé qué hacer.> Du kan <móvil> og <no sé>. Hva er det beste neste steget? | Slå opp <perder>, for det forklarer resten | Slå opp hvert eneste ord | Gi opp setningen | Slå opp <móvil> en gang til || <Perder> er «å miste». Da faller resten på plass: mobilen er borte, og personen vet ikke hva hen skal gjøre.`);
STSP.forEach(x => { if (/Skriv på norsk/.test(x.o.sp)) { delete x.o.sprak; x.o.haand = false; } });
ferd({ id: "es8-strategi", kap: "Lese, lytte og skrive", navn: "Lære språk smartere", ikon: "🔎", om: "Like ord, falske venner, ordbok og gloser som sitter.",
  forklar: () => [
    { t: "Du kan flere spanske ord enn du tror. Mange kommer fra latin og gresk og finnes på norsk og engelsk også.", f: tab([["Norsk", "Spansk", "Eksempel"], ["-sjon", "<-ción>", "<información>"], ["-tet", "<-dad>", "<universidad>"], ["-ist", "<-ista>", "<turista>"], ["s + konsonant", "<es->", "<España, escuela>"]]) },
    { t: "Men noen ord lurer deg. De kalles **falske venner**.", f: tab([["Ordet", "Ser ut som", "Betyr"], ["<el gato>", "gate", "katt"], ["<la ropa>", "tau (engelsk «rope»)", "klær"], ["<la librería>", "bibliotek (engelsk «library»)", "bokhandel"], ["<once>", "en gang (engelsk «once»)", "elleve"]]) },
    { t: "I ordboka står verbene i grunnform, substantivene i entall og adjektivene i hankjønn entall.", f: linjer([[["comemos", "graa", "i teksten"], "→", ["comer", "gronn", "i ordboka"]], [["pequeñas", "graa", "i teksten"], "→", ["pequeño", "gronn", "i ordboka"]], [["lápices", "graa", "i teksten"], "→", ["lápiz", "gronn", "i ordboka"]]]) },
    { t: "Gloser sitter når du **henter dem fram**, ikke når du ser på dem.", f: bokser([["Dekk til", "Se på norsk, si det på spansk.", "bla"], ["Vent litt", "Prøv igjen i morgen og om noen dager.", "oransje"], ["Bruk ordet", "Lag en setning. Gjerne en rar en.", "gronn"]]) },
    { t: "Mangler du et ord når du snakker? Pek, tegn eller forklar det. <La cosa para la lluvia> (tingen til regnet) er god spansk." }
  ], oppgave: grader([[ST.falsk, ST.gjett, ST.likPar, ST.falskPar, av(STSP)], [ST.falsk, ST.gjett, ST.falskPar, ST.oppslag, ST.abc, av(STSP)], [ST.falsk, ST.falskPar, ST.oppslag, ST.abc, av(STSP), av(STSP)], [ST.falskSk, ST.oppslagSk, ST.falskPar, ST.abc, av(STSP), av(STSP)], [ST.falskSk, ST.oppslagSk, av(STSP), av(STSP), av(STSP)]]),
  rask: (r, n) => { const x = r.av(falskV(n)), a = r.trekk(FALSK.filter(y => y !== x && y.nb !== x.tro), 2); return { q: `<${x.s}>`, svar: x.nb, feil: [x.tro, ...a.map(y => y.nb)] }; } });
}
