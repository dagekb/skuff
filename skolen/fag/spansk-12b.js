/* Skolen: spansk, VG2. Gjengi andre, og tone og stil. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-12.js. */
{
/* ---------- Skrivemåten i denne filen ----------
   <spansk> i spørsmål, hint, løsninger og forklaringer blir {es:spansk}. Valg, brikker og tekster som er spanske i seg selv, står uten merke, med sprak: "es".
   Listene går fra lett til vanskelig, og vindu() gir hver grad sitt utsnitt. Fra grad 2 er instruksjonen på enkel spansk, med norsk i hintet. */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean);                       // én ting per linje
const del = (s, d = "|") => { const ut = [""]; let i = 0, k = 0; for (; i < s.length; i++) { const c = s[i]; if (c === "[") k++; if (c === "]") k--; if (!k && s.startsWith(d, i)) { ut.push(""); i += d.length - 1; } else ut[ut.length - 1] += c; } return ut.map(x => x.trim()); };   // deler på d, men ikke inni [a|b]
const linjeskift = s => s.replace(/\s*¶\s*/g, "\n"), ES = { sprak: "es" };
const e = s => typeof s === "string" ? s.replace(/<([^<>]+)>/g, "{es:$1}") : s;
const dyp = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(dyp) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k === "f" ? k : e(k), k === "f" ? v : dyp(v)])) : x;
const vask = o => { if (o.deler) return { ...o, deler: o.deler.map(vask) }; const { fig, tekst, o: valg, ...m } = o, ut = dyp(m); if (fig) ut.fig = fig; if (tekst) ut.tekst = tekst; if (valg) ut.o = valg; return ut; };
const ferd = f => ferdighet({ fag: "spansk", trinn: 12, ...f, forklar: () => f.forklar().map(x => ({ ...x, t: e(x.t) })), oppgave: (n, r) => vask(f.oppgave(n, r)), ...(f.rask ? { rask: (r, n) => dyp(f.rask(r, n)) } : {}) });
// Et utsnitt av en liste som går fra lett til vanskelig: grad 1 får starten, grad 5 slutten
const vindu = (l, n, min = 10, andel = .5) => { const b = Math.min(l.length, Math.max(min, Math.ceil(l.length * andel))), k = Math.round((n - 1) / 4 * (l.length - b)); return l.slice(k, k + b); };
const andre = (r, l, ikke, k = 3) => r.trekk([...new Set(l)].filter(x => ![].concat(ikke).includes(x)), k);
const grader = g => (n, r) => r.av(g[n - 1])(r, n);                                            // grader([[lag, lag], …]): en liste med oppgavelagere per grad
const SP = {                                                                                  // [norsk, spansk]
  fyll: ["Velg det som passer.", "Elige la opción correcta."], fylle: ["Fyll ut alle hullene.", "Completa las frases."], velg: ["Hvilken setning er riktig?", "¿Qué frase es correcta?"],
  rett: ["Det er én feil i setningen. Skriv hele setningen riktig.", "Hay un error. Escribe la frase correcta."], finn: ["Ett ord er feil. Trykk på det.", "Hay una palabra incorrecta. Márcala."], flere: ["Hvilke setninger er riktige?", "¿Qué frases son correctas?"],
  skriv: ["Skriv verbet i riktig form.", "Escribe la forma correcta del verbo."], ord: ["Skriv ordet som mangler.", "Escribe la palabra que falta."], par: ["Finn det som hører sammen.", "Relaciona."], bygg: ["Bygg setningen på spansk.", "Ordena la frase."], over: ["Skriv på spansk.", "Traduce al español."],
  diktat: ["Lytt, og skriv det du hører.", "Escucha y escribe la frase."], lytt: ["Lytt, og svar på spørsmålet.", "Escucha y contesta."], replikk: ["Hva passer best å svare?", "¿Qué respuesta es la mejor?"], samtale: ["Sett samtalen i riktig rekkefølge.", "Pon el diálogo en orden."],
  stemmer: ["Stemmer dette med teksten?", "¿Verdadero o falso?"], sorter: ["Sorter i riktig gruppe.", "Clasifica."]
}, sp = (k, n) => n > 1 ? `<${SP[k][1]}>` : SP[k][0], hj = (k, n, h = "") => (n > 1 ? `Oppgaven på norsk: ${SP[k][0]} ` : "") + h;

/* ---------- Oppgaver ---------- */
const V = (q, svar, feil, losning, mer) => ({ type: "valg", sp: q, svar, feil, losning, ...mer });
const FV = (q, riktige, feil, losning, mer) => ({ type: "flervalg", sp: q, riktige, feil, losning, ...mer });
const TE = (q, svar, losning, mer) => ({ type: "tekst", sp: q, svar, losning, ...mer });
// Hull eleven skriver i selv: [fuera=fuese]. Det første er fasiten, resten godtas
const FY = (q, tekst0, losning, mer) => { const g = []; const tekst = tekst0.replace(/\[([^\]]+)\]/g, (m, x) => { if (x.includes("|")) { g.push([]); return m; } const l = x.split("=").flatMap(y => /~$/.test(y) ? [y.slice(0, -1), seForm(y.slice(0, -1))] : [y]); g.push(l.slice(1)); return `[${l[0]}]`; }).replace(/~/g, ""); return { type: "fyll", sp: q, tekst, losning, ...(g.some(x => x.length) ? { godta: g } : {}), ...ES, ...mer }; };
const RE = (q, svar, losning, mer) => ({ type: "rekke", sp: q, svar, losning, ...mer });
const PA = (q, par, losning, mer) => ({ type: "par", sp: q, par, losning, ...mer });
const SO = (q, kurver, ting, losning, mer) => ({ type: "sorter", sp: q, kurver, ting, losning, ...mer });
const hor = (s, tekst) => ({ lyd: `<${s}>`, lydtekst: tekst || `<${s}>` });                     // «Hør»-knapp, og teksten for enheter uten stemme

/* ---------- Setninger som kan sies på flere måter ----------
   (Yo) = kan være med eller ikke, [a/b] = begge er riktige, « = » mellom to hele setninger. Tidsuttrykk kan stå først eller sist. */
const seForm = w => w.replace(/r(a|as|amos|ais|an)$/, (m, x) => "s" + x.replace("a", "e").replace("amos", "emos").replace("ais", "eis")), ra = s => s.replace(/(\p{L}+)~/gu, (m, w) => `[${w}/${seForm(w)}]`), utenT = s => s.replace(/~/g, "");   // tuviera~ = tuviera eller tuviese
const utvid = s => { const m = /\(([^()]*)\)|\[([^\[\]]*)\]/.exec(s); if (!m) return [s.replace(/\s+/g, " ").replace(/ ([.,?!])/g, "$1").replace(/([¿¡]) /g, "$1").trim().replace(/^([¿¡]*)(\p{L})/u, (m, a, b) => a + b.toUpperCase())]; return (m[2] !== undefined ? m[2].split("/") : ["", m[1]]).flatMap(x => utvid(s.slice(0, m.index) + x + s.slice(m.index + m[0].length))); };
const DAG = "lunes|martes|miércoles|jueves|viernes|sábado|domingo", TIDSL = `(?:ayer|anoche|anteayer|hoy(?! en)|mañana|esta (?:mañana|tarde|noche|semana)|este (?:año|mes|fin de semana|verano)|el (?:año|mes|fin de semana|verano|invierno|${DAG})(?: pasado| próximo)?|(?:la semana|el mes|el año) que viene|la semana pasada|los (?:${DAG}|sábados|domingos|fines de semana)|en (?:verano|invierno|20\\d\\d|19\\d\\d)|de (?:pequeñ[oa]|niñ[oa])|(?<!desde )hace [a-záéíóú]+ (?:años?|días?|mes(?:es)?|semanas?|horas?)|todos los (?:días|veranos|años|sábados|domingos)|normalmente|a veces|por la (?:mañana|tarde|noche)|después(?! de)|luego)`;
const T1 = new RegExp(`^(${TIDSL}),? (.+)$`, "i"), T2 = new RegExp(`^(.+?),? (${TIDSL})$`, "i"), ordrens = s => s.replace(/[¿?¡!.,;:«»"]/g, "").replace(/\s+/g, " ").trim();
const flytt = s => { if (/[¿?]| (pero|cuando|porque|aunque|si|que|y|mientras) /i.test(s)) return [s]; const t = ordrens(s), a = T1.exec(t), b = / (a|con|de|en|hasta|para|por)$/i.test((T2.exec(t) || ["", ""])[1]) ? null : T2.exec(t); return [s, ...(a ? [snu(a[2], a[1])] : []), ...(b ? [snu(b[2], b[1])] : [])]; };
const snu = (a, b) => { const l = EGNE.test(b.split(" ")[0]) ? b : b[0].toLowerCase() + b.slice(1); return a[0].toUpperCase() + a.slice(1) + " " + l; };
const kjonn = s => /[ai]dos\b/i.test(s) || !/\b(nosotros|vosotros|ellos)\b/i.test(s) ? [s] : [s, s.replace(/\b([NnVv]osotr|[Ee]ll)os\b/g, "$1as")];   // jenter sier nosotras
// Leddsetningen kan stå først eller sist: «Cuando llegue, te llamo» og «Te llamo cuando llegue»
const LEDD = "cuando|si|aunque|hasta que|en cuanto|para que|antes de que|después de que|a menos que|con tal de que|sin que|mientras", LA = new RegExp(`^(${LEDD}) ([^,]+), ([^,]+)$`, "i"), LB = new RegExp(`^([^,]+?),? (${LEDD}) ([^,]+)$`, "i"), lite = t => EGNE.test(t.split(" ")[0]) ? t : t[0].toLowerCase() + t.slice(1), stort = t => t[0].toUpperCase() + t.slice(1);
const bytt = s => { if (/[¿?;:]/.test(s)) return [s]; const t = s.replace(/[.!¡]/g, ""), a = LA.exec(t), b = a ? null : LB.exec(t); if (b && /(sé|sabe|saber|sabía|preguntó|pregunté|preguntaron|como|por|incluso|ni|y|pero)$/i.test(b[1])) return [s]; return a ? [s, `${stort(a[3])} ${a[1].toLowerCase()} ${a[2]}`] : b ? [s, `${stort(b[2])} ${b[3]}, ${lite(b[1])}`] : [s]; };
const alle = s => [...new Set(del(ra(s), " = ").flatMap(utvid).flatMap(kjonn).flatMap(flytt).flatMap(bytt))];
const EGNE = /^(Lucía|Mateo|Camila|Thiago|Jonas|Amina|Hugo|Andrés|Carmen|Churro|Taco|Ana|Pablo|Marta|Diego|Elena|Sara|Juan|María|Daniel|Laura|Sevilla|Madrid|Barcelona|Oslo|Bogotá|Bergen|México|España|Noruega|Colombia|Argentina|Perú|Chile|Cuba|Granada|Valencia|Buenos|Picasso|Goya|Gaudí|Frida|Colón|Europa|América|Navidad|Lima|Quito|Valparaíso|Cádiz|Trondheim|Tromsø|Salamanca|Bilbao|Irene|Sofía|Nuria|Álvaro|Raúl|Inés|Pilar|Rosa|Javier|Clara|Iván|Nora|Emil)$/;
const brikker = s => ordrens(s).split(" ").map((w, i) => i || EGNE.test(w) ? w : w[0].toLowerCase() + w.slice(1));
// Bygg av brikker: uten stor bokstav og tegn, så alle riktige rekkefølger godtas
const BY = (q, rette, ekstra, losning, mer) => { const svar = brikker(rette[0]), har = [...svar, ...ekstra].map(w => w.toLowerCase()), kan = a => { const b = har.slice(); return a.every(w => { const i = b.indexOf(w.toLowerCase()); return i >= 0 && b.splice(i, 1); }); }; const ogsaa = [...new Set(rette.slice(1).map(brikker).filter(kan).map(a => a.map(w => [...svar, ...ekstra].find(x => x.toLowerCase() === w.toLowerCase())).join(" ")))].filter(x => x !== svar.join(" ")); return { type: "bygg", sp: q, svar, ekstra, skille: " ", ...(ogsaa.length ? { ogsaa } : {}), losning, ...ES, ...mer }; };

/* ---------- Setningsbank ----------  «Ayer [fui|voy|iba] al cine. | norsk | regel | (infinitiv eller tips) | annet riktig / annet riktig». Første i klammen er riktig.
   Fjerde felt må være med når eleven kan skrive formen selv. */
const hel = s => utenT(s).replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), feilene = s => /\[([^\]]+)\]/.exec(utenT(s))[1].split("|").slice(1), medFeil = (s, f) => f === "–" ? s.replace(/\[[^\]]+\] ?/, "").replace(/^(¿?¡?)(.)/, (m, a, b) => a + b.toUpperCase()) : s.replace(/\[[^\]]+\]/, f), rett1 = s => /\[([^|\]]+)/.exec(utenT(s))[1];
const bank = (tekst, regler, hint) => L(tekst).map(x => { const [s0, nb, k, cue = "", alt0 = ""] = del(x), tt = /\[(\p{L}+)~/u.exec(s0), s = utenT(s0), alt = [alt0, tt ? seForm(tt[1]) : ""].filter(Boolean).join("/"); if (!regler[k]) throw new Error("Mangler regel " + k + " for: " + s); if (!/\[/.test(s)) throw new Error("Mangler hull: " + s); return { s, nb, regel: regler[k], k, cue, alt: alt ? alt.split("/").map(y => y.trim()) : [], hint: hint || "Les hele setningen, og se etter ordene som bestemmer formen." }; });
const vis = x => [{ t: `<${hel(x.s)}> (${x.nb})` }, { t: x.regel }];
const B = {   // lager oppgaver av en setningsbank l
  fyll: l => (r, n) => { const x = r.av(vindu(l, n)); return FY(`${sp("fyll", n)} «${x.nb}»`, x.s, vis(x), { hint: hj("fyll", n, x.hint), hvis: Object.fromEntries(feilene(x.s).map(f => [f, x.regel])) }); },
  fylle: (l, k = 2) => (r, n) => { const v = r.trekk(vindu(l, n), k); return FY(`${sp("fylle", n)}\n${v.map(x => `«${x.nb}»`).join("\n")}`, v.map(x => x.s).join("\n"), v.map(x => ({ t: `<${hel(x.s)}> ${x.regel}` })), { hint: hj("fylle", n, v[0].hint) }); },
  velg: l => (r, n) => { const x = r.av(vindu(l, n)); return V(`${sp("velg", n)} «${x.nb}»`, hel(x.s), feilene(x.s).map(f => medFeil(x.s, f)), vis(x), { ...ES, hint: hj("velg", n, x.hint) }); },
  rett: l => (r, n) => { const x = r.av(vindu(l, n)), alleF = feilene(x.s), uinf = alleF.filter(f => !/([aei]r|[aei]rse)$/.test(f)), f = r.av(uinf.length ? uinf : alleF); return TE(`${sp("rett", n)} «${x.nb}»`, [hel(x.s), ...x.alt.map(a => medFeil(x.s, a))], [{ t: `Feilen er <${f}>. Her skal det stå <${rett1(x.s)}>.` }, ...vis(x)], { ...ES, start: medFeil(x.s, f), hint: hj("rett", n, x.hint) }); },
  finn: l0 => { const ett = s => feilene(s).filter(f => /^[^ –]+$/.test(f)), l = l0.filter(x => /^[^ –]+$/.test(rett1(x.s)) && ett(x.s).length); return (r, n) => { const x = r.av(vindu(l, n, 8)), f = r.av(ett(x.s)); return { type: "merk", sp: `${sp("finn", n)} «${x.nb}»`, tekst: medFeil(x.s, `[${f}]`), ...ES, hint: hj("finn", n, x.hint), losning: [{ t: `Feilen er <${f}>. Her skal det stå <${rett1(x.s)}>.` }, ...vis(x)] }; }; },
  rask: l => (r, n) => { const x = r.av(vindu(l, n)); return { q: `<${medFeil(x.s, "___")}> (${x.nb})`, svar: rett1(x.s), feil: feilene(x.s) }; },
  flere: l => (r, n) => { const v = r.trekk(vindu(l, n), n > 3 ? 5 : 4), k = r.hel(2, n > 3 ? 3 : 2); return FV(sp("flere", n), v.slice(0, k).map(x => `<${hel(x.s)}> (${x.nb})`), v.slice(k).map(x => `<${medFeil(x.s, r.av(feilene(x.s)))}> (${x.nb})`), v.slice(k).map(x => ({ t: `Riktig: <${hel(x.s)}> (${x.nb}) ${x.regel}` })), { hint: hj("flere", n, "Det norske er riktig. Sjekk om den spanske setningen sier det samme, uten feil.") }); },
  skriv: (l0, tid) => { const l = l0.filter(x => x.cue); return (r, n) => { const x = r.av(vindu(l, n)); return FY(`${sp("skriv", n)} (<${x.cue}>${tid ? `, ${tid}` : ""}) «${x.nb}»`, medFeil(x.s, `[${rett1(x.s)}]`), vis(x), { godta: [x.alt], hint: hj("skriv", n, x.hint) }); }; },
  bygg: l => (r, n) => { const x = r.av(vindu(l.filter(x => { const k = hel(x.s).split(" ").length; return k > 2 && k < 12; }), n)), har = brikker(hel(x.s)).map(w => w.toLowerCase()), ekstra = feilene(x.s).filter(f => /^[^ –]+$/.test(f) && !har.includes(f.toLowerCase())).slice(0, n > 3 ? 2 : 1); return BY(`${sp("bygg", n)} «${x.nb}»`, alle(hel(x.s).replace(/ = /g, " ")), ekstra, vis(x), { hint: hj("bygg", n, ekstra.length ? "Det er brikker som ikke skal være med." : "") || x.hint }); }
};
/* ---------- Oversett ----------  «norsk | spansk (med valgfrie ord) = annen måte | ekstra brikke / brikke || forklaring» */
const obank = tekst => L(tekst).map(x => { const [a, h = ""] = del(x, "||"), [nb, es, mer = ""] = del(a); if (!es) throw new Error("Oversett: " + x); return { nb, es: alle(es), mer: mer ? mer.split("/").map(y => y.trim()) : [], h }; });
const OV = (l, tid) => { const los = x => [{ t: `<${x.es[0]}>` }, ...(x.h ? [{ t: x.h }] : [])]; return {
  bygg: (r, n) => { const x = r.av(vindu(l.filter(x => x.es[0].split(" ").length < 12), n)); return BY(`${sp("bygg", n)}${tid ? ` Bruk ${tid}.` : ""} «${x.nb}»`, x.es, x.mer.slice(0, n > 3 ? 3 : 1), los(x), { hint: hj("bygg", n, x.mer.length ? "Det er brikker som ikke skal være med." : `Setningen begynner med <${brikker(x.es[0])[0]}>.`) }); },
  skriv: (r, n) => { const x = r.av(vindu(l, n)); return TE(`${sp("over", n)}${tid ? ` Bruk ${tid}.` : ""} «${x.nb}»`, x.es, los(x), { ...ES, hint: hj("over", n, `Setningen kan begynne med <${brikker(x.es[0]).slice(0, 2).join(" ")}>.`) }); }
}; };
/* ---------- Samtaler ----------
   @ Hva som skjer
   Lucía: ¡Hola!
   Tú: …                       «…» er replikken som mangler
   = riktig | feil | feil || hvorfor */
const rep = l => l.map(x => [x.slice(0, x.indexOf(":")), x.slice(x.indexOf(":") + 1).trim()]);
const prat = (l, nb) => F.esDialog ? F.esDialog(l, nb ? { nb } : {}) : F.chat(l.map(([n, t]) => [n, t === "…" ? "…" : `{es:${t}}`]));
const samtaler = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b), s = l.find(x => x[0] === "="), [v, h] = del((s || "").slice(1), "||"), [svar, ...feil] = del(v); if (!h || feil.length < 2) throw new Error("Samtale: " + b); return { om: l[0].slice(1).trim(), l: rep(l.slice(1).filter(x => x[0] !== "=")), svar, feil, h }; });
const replikk = l => (r, n) => { const x = r.av(vindu(l, n)); return V(`${x.om} ${sp("replikk", n)}`, x.svar, x.feil, [{ t: `<${x.svar}>` }, { t: x.h }], { ...ES, fig: prat(x.l), hint: hj("replikk", n, "Les hele samtalen. Hva svarer man på, og hvem snakker man til?") }); };

/* ---------- Spørsmål på én linje ----------  «kode spørsmål | felt | felt || forklaring || hint || tittel :: tekst på et ark». ¶ gir ny linje.
   Stor bokstav: svarene er spanske. Liten: norske. Spørsmål som begynner med ¿, er spanske.
   V v velg ett: riktig | feil | feil …     F f flere: riktig ; riktig | feil ; feil     P p par: a = b / a = b     C c sorter: kurv: a ; b / kurv: c     R r rekke: først / så / sist
   T t skriv: svar / annet svar     G fyll: tekst med [riktig|feil]     W bygg: setning = annen | ekstra / ekstra     M trykk på setning: a / b / c | nummer fra 0     A tall eller årstall: svar | enhet
   S påstand på spansk | V, F eller N     s påstand på norsk | V eller F     O ord fra teksten | betydning | feil …     K kart: kartet | svar | utsnitt */
const TF = ["Verdadero", "Falso", "No se dice"], HINT = { S: "", F: "Les hvert alternativ for seg. Flere kan være riktige.", P: "Begynn med dem du er sikker på.", C: "Begynn med dem du er sikker på.", R: "Finn det som må komme først.", V: "Stryk først det du vet er galt.", O: "Finn ordet i teksten, og les hele setningen det står i.", K: "Trykk på kartet for å velge." };
const lesSp = (linje, tekst, r) => {
  const k = linje[0], K = k.toUpperCase(), es = k === K, [a, h0 = "", tips, ark] = del(linje.slice(1), "||").map(linjeskift), h = h0 || (K === "O" ? (([o, b]) => `<${o}> betyr «${b}» her.`)(del(a)) : ""), [sp0, ...x] = del(a), D = (s, d) => s.split(d).map(y => y.trim()), q = /^¿/.test(sp0) || es && /¿[^?]+\?$/.test(sp0) && !/[<æøå]|«¿/.test(sp0) ? `<${sp0}>` : sp0;
  if (!h) throw new Error("Forklaring mangler: " + linje); if (x.length < 1) throw new Error("Felt mangler: " + linje);
  const mer = { ...(es ? ES : {}), hint: tips || (tekst && !HINT[K] || tekst && K === "V" ? "Finn stedet i teksten som handler om dette, og les det en gang til." : HINT[K] || "Tenk på det du nettopp leste i forklaringen.") }; if (ark) { const [t, b] = ark.includes("::") ? D(ark, "::") : ["", ark]; mer.fig = F.ark(b.split(/\n\s*\n/).map(p => p.split("\n").map(z => `{es:${z}}`).join("\n")).join("\n\n"), { tittel: t }); }
  switch (K) {
    case "V": return V(q, x[0], x.slice(1), h, mer);
    case "F": return FV(q, D(x[0], " ; "), D(x[1], " ; "), h, mer);
    case "P": return PA(q, D(x[0], " / ").map(p => D(p, " = ")), h, mer);
    case "C": { const kv = D(x[0], " / ").map(z => [z.slice(0, z.indexOf(":")).trim(), D(z.slice(z.indexOf(":") + 1), " ; ")]); return SO(q, kv.map(z => z[0]), kv.flatMap((z, i) => z[1].map(w => [w, i])), h, mer); }
    case "R": return RE(q, D(x[0], " / "), h, mer);
    case "T": return TE(q, D(x[0], " / ").flatMap(y => utvid(ra(y))), h, mer);
    case "G": return FY(q, x[0], h, { ...mer, hint: tips || "Les hele teksten før du fyller ut. Ordene rundt hullet bestemmer formen." });
    case "W": return BY(q, alle(x[0]), x[1] ? D(x[1], " / ") : [], h, mer);
    case "M": { const b = D(x[0], " / "), i0 = b.map((_, i) => i), o = /som er feil/.test(q) ? r.bland(i0) : i0; return { type: "merk", sp: q, biter: o.map(i => b[i]), svar: x[1].split(",").map(i => o.indexOf(+i)), losning: h, ...mer }; }
    case "A": return { type: "tall", sp: q, svar: +x[0], ...(x[1] ? { enhet: x[1] } : { aar: true }), losning: h, hint: mer.hint };
    case "O": return V(`Hva betyr <${sp0}> i teksten?`, x[0], x.slice(1), h, { hint: HINT.O });
    case "E": return { ...V(x[0][0] === "¿" ? `<${x[0]}>` : x[0], x[1], x.slice(2), h, mer), fig: /^[A-Z]{2}$/.test(sp0) ? F.flagg(sp0) : F.bilde(sp0) };
    case "K": return { type: "kart", sp: q, kart: x[0], svar: x[1].includes(",") ? x[1].split(",") : x[1], ...(x[2] ? { rundt: x[2] } : {}), losning: h, hint: mer.hint };
    case "S": { const sv = { V: TF[0], F: TF[1], N: TF[2] }[x[0]]; if (!sv) throw new Error("S: " + linje); return es ? { type: "valg", sp: `${tekst ? "<¿Verdadero, falso o no se dice?>" : "<¿Verdadero o falso?>"}\n\n<${sp0}>`, valg: tekst ? TF : TF.slice(0, 2), svar: sv, losning: h, ...ES, hint: tekst ? "<No se dice> betyr at teksten verken sier ja eller nei." : tips || "Les nøye. Ett ord kan avgjøre." } : { type: "valg", sp: `Er dette riktig?\n\n${sp0}`, valg: ["Ja", "Nei"], svar: x[0] === "V" ? "Ja" : "Nei", losning: h, hint: tips || "Les nøye. Ett ord kan avgjøre." }; }
  }
  throw new Error("Ukjent spørsmål: " + linje);
};
const KODE = /^[EeVvFfPpCcRrTtGWMASsOK] /, spm = t => L(t), av = l => (r, n) => lesSp(r.av(vindu(l, n)), false, r);
/* ---------- Lesetekster ----------  «# Tittel», «~ ordhjelp», avsnitt skilt med tom linje, og så spørsmålene, fra det som står rett fram til det man må tenke seg til */
const tekster = t => t.trim().split(/\n(?=# )/).map(b => { const l = b.trim().split("\n").map(x => x.trim()), i = l.findIndex((x, j) => j && KODE.test(x) && x.includes(" | ")), h = l.find(x => x[0] === "~"); return { tittel: l[0].slice(1).trim(), hjelp: h && h.slice(1).trim(), tab: l.slice(1, i).filter(x => x[0] === "+").map(x => x.slice(1).split(" ; ").map(y => y.trim())), x: l.slice(1, i).filter(x => !/^[~+]/.test(x)).join("\n").trim(), q: l.slice(i).filter(Boolean) }; });
const ordhjelp = h => h ? `<p class="ordhj" lang="nb" style="font-size:15px;line-height:1.5;margin:4px 0 10px;padding:6px 10px;border-left:4px solid var(--kant)">${T(e("**Ordhjelp:** " + h))}</p>` : undefined;
// Linjer som begynner med + er rader i en tabell
// Grad 1 får de letteste spørsmålene til en tekst, grad 5 de vanskeligste
/* ---------- Lytting ----------  «det som sies | spørsmål | riktig | feil | feil || forklaring» */
const lytt = tekst => { const l = L(tekst).map(x => { const [a, h] = del(x, "||"), [s, q, svar, ...feil] = del(a); if (!h || !feil.length) throw new Error("Lytt: " + x); return { s, q, svar, feil, h }; }); return (r, n) => { const x = r.av(vindu(l, n)), es = /^¿/.test(x.q); return V(es ? `<${x.q}>` : x.q, x.svar, x.feil, [{ t: `<${x.s}>` }, { t: x.h }], { ...(es ? ES : {}), ...hor(x.s), hint: "Les spørsmålet først, og hør så en gang til. Lytt bare etter det du trenger." }); }; };
/* ---------- Trykk i bildet ----------  «delen | setningen | på norsk || hvorfor». hort: setningen leses, og står bare i lydteksten */
const diktat = tekst => { const l = L(tekst).map(x => del(x)); return (r, n) => { const [s, nb] = r.av(vindu(l, n)); return TE(sp("diktat", n), s, `<${s}> (${nb})`, { ...ES, ...hor(s, `Skriv denne setningen på spansk: «${nb}» Ordene, i tilfeldig rekkefølge: <${tilfeldig(s.length * 7).bland(ordrens(s).toLowerCase().split(" ")).join(" / ")}>`), hint: hj("diktat", n, "Hør én gang for å forstå, og én gang til mens du skriver.") }); }; };
/* ---------- Par som kan blandes fritt ----------  «a = b || forklaring». norsk: siden som er på norsk ("a", "b" eller "ab") */
const parbank = tekst => L(tekst).map(x => { const [p, h = ""] = del(x, "||"), i = p.indexOf(" = "); if (i < 0) throw new Error("Par: " + x); return { a: p.slice(0, i).trim(), b: p.slice(i + 3).trim(), h }; });
const PAR = (l, q, norsk = "b", hint) => {   // q: { par, a, b }. «a» spør etter a når b er gitt
  const A = s => norsk.includes("a") ? s : `<${s}>`, Bb = s => norsk.includes("b") ? s : `<${s}>`, los = x => [{ t: `${A(x.a)}${/[.?!…]$/.test(x.a) ? " →" : ":"} ${Bb(x.b)}` }, ...(x.h ? [{ t: x.h }] : [])], W = n => vindu(l, n, 12), art = s => /…/.test(s) ? 1 : /\?/.test(s) ? 2 : 0, lik = (n, x, k) => { const o = W(n).filter(y => y.a !== x.a && y.b !== x.b), li = o.filter(y => art(y[k]) === art(x[k])); return (li.length > 2 ? li : o).map(y => y[k]); };
  return { par: k => (r, n) => { const v = []; r.bland(W(n)).forEach(x => { if (v.length < k && !v.some(y => y.a === x.a || y.b === x.b)) v.push(x); }); return PA(q.par, v.map(x => [A(x.a), Bb(x.b)]), v.map(x => ({ t: `${A(x.a)}${/[.?!…]$/.test(x.a) ? " →" : ":"} ${Bb(x.b)}` })), { ...(norsk === "" ? ES : {}), hint: hint || HINT.P }); },
    b: (r, n) => { const x = r.av(W(n)); return V(`${q.b}\n\n${A(x.a)}`, x.b, andre(r, lik(n, x, "b"), x.b), los(x), { ...(norsk.includes("b") ? {} : ES), hint: hint || HINT.V }); },
    a: (r, n) => { const x = r.av(W(n)); return V(`${q.a}\n\n${Bb(x.b)}`, x.a, andre(r, lik(n, x, "a"), x.a), los(x), { ...(norsk.includes("a") ? {} : ES), hint: hint || HINT.V }); } };
};
/* ---------- Grupper ----------  «navn | ting ; ting ; ting || forklaring». Sorter, og «hvilke hører til …». nb: tingene er norske */
const gruppebank = tekst => L(tekst).map(x => { const [p, h = ""] = del(x, "||"), [navn, l] = del(p); return { navn, o: l.split(" ; ").map(y => y.trim()), h }; });
const samle = l => { const u = l.map(y => y.replace(/\.$/, "")), s = u.some(y => /[,?!]/.test(y)) ? " · " : ", "; return u.join(s); }, slutt = l => /[?!]$/.test(l[l.length - 1]) ? "" : ".";
const GR = (g, q, hint, nb) => { const M = s => nb ? s : `<${s}>`, S = nb ? {} : ES; return {   // q: { sorter, hvilke }, «hvilke» med # der navnet skal stå
  sorter: (k = 2, m = 3) => (r, n) => { const v = r.trekk(g, Math.min(k, g.length)), t = r.bland(v.flatMap((x, i) => r.trekk(vindu(x.o, n, 6), m).map(w => [w, i]))); return SO(q.sorter, v.map(x => x.navn), t, v.map((x, i) => ({ t: `**${x.navn}:** ${M(samle(t.filter(z => z[1] === i).map(z => z[0])))}${slutt(t.filter(z => z[1] === i).map(z => z[0]))} ${x.h}` })), { ...S, hint: hint || HINT.C }); },
  hvilke: (r, n) => { const x = r.av(g), a = r.trekk(vindu(x.o, n, 6), r.hel(2, 3)), b = r.trekk(g.filter(y => y !== x).flatMap(y => vindu(y.o, n, 6)).filter(y => !x.o.includes(y)), 5 - a.length); return FV(q.hvilke.replace("#", x.navn), a, b, [{ t: `**${x.navn}:** ${M(samle(a))}${slutt(a)} ${x.h}` }], { ...S, hint: hint || HINT.F }); }
}; };
/* ---------- Snakke og skrive fritt ---------- */

/* ---------- Figurer til forklaringene (HTML, så linjene brytes på mobil) ---------- */
const TT = s => T(e(s)), hx = f => FARGE[f] || f, an = (k, d, v = .5) => `class="a-${k}" style="--d:${rd(d)}s;--v:${v}s;`;
const brik = (t, f = "bla", under = "", d = 0) => `<span ${an("inn", d)}display:inline-block;margin:3px 2px;padding:3px 9px;border-radius:8px;border:2px solid ${hx(f)};background:${hx(f)}22;line-height:1.3;vertical-align:top">${T(`{es:${t}}`)}${under ? `<small style="display:block;font-size:13px;font-weight:600;opacity:.85">${TT(under)}</small>` : ""}</span>`;
// Spansk setning av biter: "tekst" eller ["ord", farge, merkelapp]
const setn = (l, { d = .2, p = .5, s = 18 } = {}) => { let n = d - p; return `<div style="font-size:${s}px;font-weight:600;line-height:2.1;text-align:center;padding:4px 2px">` + l.map(x => typeof x === "string" ? T(`{es:${x}}`) : brik(x[0], x[1], x[2], n += p)).reduce((a, b, i) => a + (i && !(typeof l[i] === "string" && /^[.,?!;:]/.test(l[i])) ? " " : "") + b, "") + "</div>"; };
const linjer = (l, { d = .2, p = .8, s = 17 } = {}) => l.map((x, i) => `<div ${an("vis", d + i * p)}">${setn(x, { d: d + i * p + .2, s })}</div>`).join("");
// Bokser under hverandre: [[tittel, tekst, farge], …]
const bokser = (l, { d = .2, p = .7 } = {}) => l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:520px;padding:8px 12px;border-radius:8px;border-left:5px solid ${hx(f)};background:${hx(f)}18;font-size:16px;line-height:1.45"><b>${TT(a)}</b>${b ? "<br>" + TT(b) : ""}</div>`).join("");
// Vanlige feil: [[feil, riktig], …]
const feilrett = (l, { d = .2, p = .9 } = {}) => l.map(([a, b], i) => `<div ${an("vis", d + i * p)}margin:8px auto;max-width:480px;text-align:left;font-size:17px;font-weight:600;line-height:1.5"><div style="color:var(--rod)">✗ <s style="text-decoration-thickness:1.5px">${T(`{es:${a}}`)}</s></div><div ${an("inn", d + i * p + .4)}color:var(--gronn)">✓ ${T(`{es:${b}}`)}</div></div>`).join("");
// Kolonner: [[overskrift, farge, [linjer]], …]
const spalter = (l, { d = .1, p = .25 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:flex-start">${l.map(([t, f, o]) => `<div ${an("inn", d + k++ * p)}flex:1 1 120px;max-width:230px;border:1.5px solid var(--kant);border-radius:8px;overflow:hidden;background:var(--felt);font-size:16px;line-height:1.4"><b style="display:block;padding:4px 8px;border-bottom:3px solid ${hx(f)}">${TT(t)}</b>${o.map(x => `<span ${an("vis", d + k++ * p)}display:block;padding:3px 8px">${TT(x)}</span>`).join("")}</div>`).join("")}</div>`; };
// Tidslinje: [[plass 0–100, tekst, farge, "over"/"under", lengde], …]. Med lengde blir det en strek over tid
const tab = (l, o) => F.tabell(l.map(r => r.map(e)), o);
// Glosetrening blandet med egne oppgaver: andel er hvor ofte de egne kommer

/* ---------- Setningsmaler ----------  Én mal blir mange setninger: verbene boydes i F.es.verb, og personen trekkes.
   «Si {tener:si!} más tiempo, {leer:co!} más. | Hvis {1} hadde mer tid, ville {1} lest mer. | regel | personer»
   {infinitiv:tid} boydes etter person 1, {infinitiv:tid:2} etter person 2. ! = kan være hull. {S1} {S2}: subjektet skrevet ut, {i1} {i2}: me te le nos os les. På norsk: {1} {2} subjekt, {1o} {2o} objekt.
   Personene: «yo tu» eller par «yo-tu». Uten: alle seks, eller en fast blanding av par. */
const TID = { pr: "presente", su: "subjuntivo", si: "subjimperfecto", co: "condicional", fu: "futuro", im: "imperfecto", in: "indefinido", pe: "perfecto", pl: "pluscuamperfecto", inf: "", sp: "", cp: "" }, TIDNB = { pr: "nåtid (<presente>)", su: "konjunktiv (<subjuntivo>)", si: "<imperfecto de subjuntivo>", co: "<condicional>", fu: "<futuro>", im: "<imperfecto>", in: "<indefinido>", pe: "<perfecto>", pl: "<pluscuamperfecto>", inf: "infinitiv", sp: "<pluscuamperfecto de subjuntivo> (<hubiera> + partisipp)", cp: "<condicional compuesto> (<habría> + partisipp)" };
const SIN = { su: ["pr", "fu", "inf", "im"], si: ["co", "pr", "su", "im"], co: ["fu", "si", "pr"], pr: ["su", "inf", "si"], fu: ["su", "im", "inf"], im: ["su", "co", "fu"], in: ["su", "co", "fu"], pl: ["co", "fu", "su"], pe: ["su", "fu", "co"], inf: ["su", "pr", "fu"], sp: ["cp", "pl", "pe"], cp: ["pe", "fu", "si"] };
const P6 = ["yo", "tu", "el", "nosotros", "vosotros", "ellos"], NBS = ["jeg", "du", "hun", "vi", "dere", "de"], NBO = ["meg", "deg", "henne", "oss", "dere", "dem"], IND = ["me", "te", "le", "nos", "os", "les"], SUBJ = ["yo", "tú", "", "nosotros", "vosotros", ""], HAN = [["Ana", "Ana"], ["Mateo", "Mateo"], ["mi hermana", "søsteren min"], ["el profesor", "læreren"], ["Camila", "Camila"], ["mi padre", "faren min"], ["la jefa", "sjefen"]], DEI = [["mis padres", "foreldrene mine"], ["mis amigos", "vennene mine"], ["los vecinos", "naboene"], ["Lucía y Hugo", "Lucía og Hugo"], ["mis abuelos", "besteforeldrene mine"]];
const PARENE = "yo-tu yo-el yo-vosotros yo-ellos el-yo el-nosotros el-ellos nosotros-tu nosotros-ellos nosotros-el ellos-yo ellos-nosotros ellos-tu".split(" ");
const boyd = (v, p, t) => t === "inf" ? v : t === "sp" || t === "cp" ? (/se$/.test(v) ? IND[p].replace(/^les?$/, "se") + " " : "") + F.es.verb("haber", p, t === "sp" ? "subjimperfecto" : "condicional") + " " + F.es.participio(v) : F.es.verb(v, p, TID[t]);
const maler = (tekst, regler, hint) => L(tekst).map(x => { const [es, nb, k, pers = "", feil = "", alt = ""] = del(x); if (!regler[k]) throw new Error("Mangler regel " + k + " for: " + es); const to = /:2!?\}|\{S2\}|\{i2\}/.test(es); return { es, nb, regel: regler[k], hint: hint || "Les hele setningen, og finn ordet som bestemmer formen.", to, pers: pers ? pers.split(" ") : to ? PARENE : P6, feil: feil ? feil.split(" ") : null, alt: alt ? alt.split(" ") : [] }; });
const STOR = s => s.replace(/^([¿¡]*)(\p{L})/u, (m, a, b) => a + b.toUpperCase());
const fraMal = (m, r) => {   // -> biter: tekst eller { rett, tid, v, p, feil }
  const q = r.av(m.pers).split("-").map(x => P6.indexOf(x)); if (q.length < 2) q.push(q[0]); const navn = q.map((p, i) => p === 2 ? r.av(HAN.filter((h, j) => j % 2 === i && !m.es.includes(h[0].split(" ").pop()))) : p === 5 ? r.av(DEI.filter((h, j) => j % 2 === i && !m.es.includes(h[0]))) : null);
  const S = i => navn[i] ? navn[i][0] : SUBJ[q[i]], harS = i => m.es.includes(`{S${i + 1}}`), nbS = i => navn[i] && harS(i) ? navn[i][1] : NBS[q[i]];
  const biter = m.es.split(/(\{[^}]+\})/).filter(Boolean).map(b => { if (b[0] !== "{") return b; const t = b.slice(1, -1); if (/^S[12]$/.test(t)) return S(t[1] - 1); if (/^i[12]$/.test(t)) return IND[q[t[1] - 1]]; const [, v, tid, p, hull] = /^(\p{L}+):(\w+?)(?::(2))?(!?)$/u.exec(t) || (() => { throw new Error("Mal: " + b); })(), pp = q[p ? 1 : 0]; return { rett: boyd(v, pp, tid), tid, v, p: pp, hull: !!hull, alt: hull ? m.alt : [], hvem: !harS(p ? 1 : 0) && new Set(m.pers.map(z => z.split("-")[p ? 1 : 0])).size < 2 ? "" : harS(p ? 1 : 0) && navn[p ? 1 : 0] ? S(p ? 1 : 0) : ["yo", "tú", "ella", "nosotros", "vosotros", "ellos"][pp] }; });
  const nb = STOR(m.nb.replace(/\{([12])(o?)\}/g, (x, i, o) => o ? navn[i - 1] && harS(i - 1) ? navn[i - 1][1] : NBO[q[i - 1]] : nbS(i - 1)));
  return { biter, nb, regel: m.regel, hint: m.hint, feil: m.feil };
};
const galt = (r, b, k, feil) => { const ut = []; for (const t of r.bland(feil || SIN[b.tid])) { const f = boyd(b.v, b.p, t); if (f !== b.rett && !ut.includes(f) && ut.length < k) ut.push(f); } return ut; };
const sett = (o, f) => STOR(o.biter.map(b => typeof b === "string" ? b : f(b)).join("").replace(/\s+/g, " ").replace(/ ([.,?!;:])/g, "$1").trim());
const parent = b => { const x = [b.hvem, b.tid === "fu" && "futuro"].filter(Boolean).join(", "); return x && ` (${x})`; };
// Alle riktige former: tuviera/tuviese, hubiera/hubiese ido, habría/hubiera/hubiese ido
const former0 = b => { return b.tid === "si" ? [b.rett, b.rett.replace(/\p{L}+$/u, w => seForm(w))] : b.tid === "sp" ? [b.rett, b.rett.replace(/hubi[eé]ra\p{L}*/u, w => seForm(w))] : b.tid === "cp" ? [b.rett, boyd(b.v, b.p, "sp"), boyd(b.v, b.p, "sp").replace(/hubi[eé]ra\p{L}*/u, w => seForm(w))] : [b.rett]; };
const former = b => [...new Set([...former0(b), ...b.alt.map(t => t === "iba" ? F.es.verb("ir", b.p, "imperfecto") + " a " + b.v : boyd(b.v, b.p, t))])];   // siste felt i malen er andre tider som også godtas (iba = iba a + infinitiv)
const kryss = (o, v) => o.biter.reduce((ut, b) => { const l = typeof b === "string" ? [b] : v.includes(b) ? former(b) : [b.rett]; return ut.flatMap(x => l.map(y => x + y)); }, [""]).map(x => STOR(x.replace(/\s+/g, " ").replace(/ ([.,?!;:])/g, "$1").trim()));
const M = {
  fyll: l => (r, n) => { const o = fraMal(r.av(vindu(l, n, 6, .6)), r), h = r.av(o.biter.filter(b => b.hull)), fs = galt(r, h, n < 2 ? 2 : 3, o.feil); return FY(`${sp("fyll", n)} «${o.nb}»`, sett(o, b => b === h ? `[${[b.rett, ...fs].join("|")}]` : b.rett).replace(/^\[([^\]]+)\]/, (m, x) => `[${x.split("|").map(STOR).join("|")}]`), [{ t: `<${sett(o, b => b.rett)}> (${o.nb})` }, { t: o.regel }], { hint: hj("fyll", n, o.hint) }); },
  skriv: l => (r, n) => { const o = fraMal(r.av(vindu(l, n, 6, .6)), r), h = o.biter.filter(b => b.hull), v = n > 4 ? h : [r.av(h)]; return FY(`${n > 1 ? `<Completa con la forma correcta: ${v.map(b => `${b.v}${parent(b)}`).join(", ")}.>` : `Skriv riktig form: ${v.map(b => `<${b.v}${parent(b)}>`).join(", ")}.`} «${o.nb}»`, sett(o, b => v.includes(b) ? `[${former(b).join("=")}]` : b.rett).replace(/^\[([^\]]+)\]/, (m, x) => `[${x.split("=").map(STOR).join("=")}]`), [{ t: `<${sett(o, b => b.rett)}> (${o.nb})` }, { t: o.regel }, { t: v.map(b => `<${b.rett}>: <${b.v}> i ${TIDNB[b.tid]}.`).join(" ") }], { hint: (n > 1 ? "Skriv verbet i riktig form. " : "") + o.hint }); },
  rett: l => (r, n) => { const o = fraMal(r.av(vindu(l, n, 6, .6)), r), h = r.av(o.biter.filter(b => b.hull)), f = galt(r, h, 1, (o.feil || SIN[h.tid]).filter(t => t !== "inf"))[0], R = sett(o, b => b.rett); return TE(`${sp("rett", n)} «${o.nb}»`, [...new Set([R, ...kryss(o, o.biter.filter(b => b.rett))])], [{ t: `Feilen er <${f}>. Her skal det stå <${h.rett}>.` }, { t: `<${R}> (${o.nb})` }, { t: o.regel }], { ...ES, start: sett(o, b => b === h ? f : b.rett), hint: hj("rett", n, o.hint) }); },
  velg: l => (r, n) => { const o = fraMal(r.av(vindu(l, n, 6, .6)), r), h = r.av(o.biter.filter(b => b.hull)), R = sett(o, b => b.rett); return V(`${sp("velg", n)} «${o.nb}»`, R, galt(r, h, 3, o.feil).map(f => sett(o, b => b === h ? f : b.rett)), [{ t: `<${R}> (${o.nb})` }, { t: o.regel }], { ...ES, hint: hj("velg", n, o.hint) }); },
  rask: l => (r, n) => { const o = fraMal(r.av(l), r), h = r.av(o.biter.filter(b => b.hull)); return { q: `<${sett(o, b => b === h ? "___" : b.rett)}> (${[h.v, h.hvem].filter(Boolean).join(", ")})`, svar: h.rett, feil: galt(r, h, 3, o.feil) }; }
};

/* ---------- Gjengi hva andre sa ---------- */
const K2 = "Tenkte situasjoner og fortid";
const RSA = {
  pr: "Nåtid blir <imperfecto>: <«Estoy cansada.»> → <Dijo que estaba cansada.>",
  fu: "Framtid blir <condicional> (eller <iba a>): <«Vendré.»> → <Dijo que vendría.>",
  pa: "Fortid blir <pluscuamperfecto>: <«He perdido el tren.»> → <Dijo que había perdido el tren.>",
  be: "En oppfordring blir <que> + <imperfecto de subjuntivo>: <«Ven.»> → <Me dijo que viniera.>",
  si: "Et ja/nei-spørsmål gjengis med <si> (om): <«¿Tienes hambre?»> → <Me preguntó si tenía hambre.>",
  hv: "Et spørsmål med spørreord beholder ordet, med aksent: <«¿Dónde vives?»> → <Me preguntó dónde vivía.>",
  im: "<Imperfecto> blir stående: <«Era tarde.»> → <Dijo que era tarde.>",
  nek: "<Negar que> får konjunktiv, for det blir jo ikke påstått. I fortid: <imperfecto de subjuntivo>.",
  naa: "Står <dice> i nåtid, endres ikke tiden: <«Estoy aquí.»> → <Dice que está aquí.>",
  ord: "Ord for tid og sted må ofte byttes: <hoy> → <ese día>, <mañana> → <al día siguiente>, <ayer> → <el día anterior>, <aquí> → <allí>."
};
const SAM = maler(`Me dijeron que {S1} {estar:im!} de vacaciones. | De sa til meg at {1} var på ferie. | pr | tu el vosotros ellos | su co fu
El médico dijo que {S1} {necesitar:im!} descansar. | Legen sa at {1} trengte hvile. | pr | | su co fu
Ana prometió que {S1} {recibir:co!} una respuesta. | Ana lovet at {1} skulle få et svar. | fu | | su si pe | iba
Mateo me contó que {S1} {perder:pl!} las llaves. | Mateo fortalte meg at {1} hadde mistet nøklene. | pa | tu el vosotros ellos | su co fu | in
La profesora {i1} dijo que {leer:si!} el capítulo tres. | Læreren sa at {1} skulle lese kapittel tre. | be | | pr im co
La policía preguntó si {S1} {conocer:im!} a la víctima. | Politiet spurte om {1} kjente offeret. | si | | su fu si
Nadie sabía dónde {vivir:im!} {S1}. | Ingen visste hvor {1} bodde. | hv | | su fu si
{i1} pidieron que no {hacer:si!} fotos. | De ba {1o} om ikke å ta bilder. | be | | pr im co
Camila explicó que {S1} {ayudar:pl!} a organizar la fiesta. | Camila forklarte at {1} hadde hjulpet til med å organisere festen. | pa | | su co fu | in
El periódico decía que los precios {subir:co!} en otoño. | Avisen skrev at prisene ville stige til høsten. | fu | ellos | su si pe | iba im
Mi jefa quería saber cuándo {poder:co!} empezar {S1}. | Sjefen min ville vite når {1} kunne begynne. | hv | | su si pe | iba im
Mi abuela siempre {i1} decía que {comer:si!} más. | Bestemoren min sa alltid at {1} skulle spise mer. | be | | pr im co
Thiago aseguró que {S1} no {decir:pl!} nada. | Thiago forsikret om at {1} ikke hadde sagt noe. | pa | tu el vosotros ellos | su co fu`, RSA, "Hva ble egentlig sagt? En opplysning, et spørsmål eller en beskjed?");
// «ordrett» | hvem spør/sier | gjengitt, med hull | norsk | regel. Hullene er formene som endrer seg
const SAD = L(`«Tengo mucho trabajo.» | Ana | Ana dijo que [tenía] mucho trabajo. | Ana sa at hun hadde mye å gjøre. | pr | Tendré mucho trabajo. ; He tenido mucho trabajo. ; No tengo mucho trabajo.
«No quiero discutir.» | Mateo | Mateo dijo que no [quería] discutir. | Mateo sa at han ikke ville krangle. | pr | No discutiré. ; No he querido discutir. ; Quiero discutir.
«Volveré pronto.» | Lucía | Lucía dijo que [volvería=iba a volver] pronto. | Lucía sa at hun snart skulle komme tilbake. | fu | He vuelto pronto. ; ¿Volverás pronto? ; Vuelve pronto.
«He perdido mi maleta.» | Jonas | Jonas dijo que [había perdido] su maleta. | Jonas sa at han hadde mistet kofferten sin. | pa | Perderé mi maleta. ; ¿Has perdido tu maleta? ; Siempre pierdo mi maleta.
«¿Tienes hambre?» | La abuela | La abuela me preguntó si [tenía] hambre. | Bestemor spurte om jeg var sulten. | si | Tengo hambre. ; ¿Has tenido hambre? ; ¿Por qué tienes hambre?
«¿Dónde trabajas?» | El vecino | El vecino me preguntó dónde [trabajaba]. | Naboen spurte hvor jeg jobbet. | hv | ¿Trabajas aquí? ; ¿Dónde has trabajado? ; ¿Dónde trabajarás?
«Cierra la ventana.» | Camila | Camila me pidió que [cerrara~] la ventana. | Camila ba meg lukke vinduet. | be | He cerrado la ventana. ; Cerraré la ventana. ; ¿Has cerrado la ventana?
«No me esperéis.» | Hugo | Hugo nos dijo que no lo [esperáramos=esperásemos]. | Hugo sa at vi ikke skulle vente på ham. | be | No os esperaré. ; No me habéis esperado. ; ¿No me esperáis?
«Vivo solo desde enero.» | Andrés | Andrés me contó que [vivía] solo desde enero. | Andrés fortalte at han hadde bodd alene siden januar. | pr | Viviré solo desde enero. ; He vivido solo desde enero. ; ¿Vives solo desde enero?
«Os llamaré por la tarde.» | La doctora | La doctora dijo que nos [llamaría=iba a llamar] por la tarde. | Legen sa at hun skulle ringe oss om ettermiddagen. | fu | Llamadme por la tarde. ; Os he llamado por la tarde. ; ¿Me llamaréis por la tarde?
«No hemos visto nada.» | Los testigos | Los testigos declararon que no [habían visto] nada. | Vitnene forklarte at de ikke hadde sett noe. | pa | No vemos nada. ; No veremos nada. ; ¿No habéis visto nada?
«¿Habéis reservado mesa?» | El camarero | El camarero nos preguntó si [habíamos reservado] mesa. | Kelneren spurte om vi hadde bestilt bord. | si | ¿Queréis reservar mesa? ; Hemos reservado mesa. ; Reservad mesa.
«¿Cuándo saldrá el tren?» | Una señora | Una señora me preguntó cuándo [saldría=iba a salir] el tren. | En dame spurte meg når toget skulle gå. | hv | ¿Cuándo ha salido el tren? ; ¿Saldrá el tren? ; El tren saldrá pronto.
«Ponte el casco.» | Mi madre | Mi madre me dijo que me [pusiera~] el casco. | Moren min sa at jeg skulle ta på meg hjelmen. | be | Me pondré el casco. ; ¿Te has puesto el casco? ; No te pongas el casco.
«La casa es demasiado cara.» | Amina | Amina pensaba que la casa [era] demasiado cara. | Amina syntes huset var for dyrt. | pr | La casa será demasiado cara. ; La casa ha sido demasiado cara. ; ¿La casa es demasiado cara?
«Nunca he estado en Perú.» | Irene | Irene me confesó que nunca [había estado] en Perú. | Irene innrømmet at hun aldri hadde vært i Peru. | pa | Nunca estaré en Perú. ; ¿Has estado en Perú? ; Estoy en Perú.
«Ganaremos el partido.» | El entrenador | El entrenador aseguró que [ganaríamos=íbamos a ganar] el partido. | Treneren forsikret om at vi skulle vinne kampen. | fu | Hemos ganado el partido. ; Ganad el partido. ; ¿Ganaremos el partido?
«¿Qué te pasa?» | Mi hermano | Mi hermano me preguntó qué me [pasaba]. | Broren min spurte hva som var i veien med meg. | hv | ¿Te pasa algo? ; ¿Qué te ha pasado? ; ¿Qué te pasará?
«No toquéis los cuadros.» | El guía | El guía nos pidió que no [tocáramos=tocásemos] los cuadros. | Guiden ba oss om ikke å røre maleriene. | be | No tocaré los cuadros. ; ¿Habéis tocado los cuadros? ; No habéis tocado los cuadros.
«¿Puedes prestarme tu bici?» | Nuria | Nuria me preguntó si [podía] prestarle mi bici. | Nuria spurte om jeg kunne låne henne sykkelen min. | si | ¿Puedo prestarte mi bici? ; Préstame tu bici. ; ¿Has podido prestarme tu bici?
«Haz lo que quieras.» | Raúl | Raúl me dijo que [hiciera~] lo que [quisiera~]. | Raúl sa at jeg skulle gjøre som jeg ville. | be | Haré lo que quiera. ; ¿Harás lo que quieras? ; Haces lo que quieres.
«Me fui porque estaba aburrida.» | Clara | Clara dijo que se [había ido=fue] porque [estaba] aburrida. | Clara sa at hun hadde gått fordi hun kjedet seg. | pa | Me iré porque estoy aburrida. ; Me voy si me aburro. ; ¿Te fuiste porque estabas aburrida?
«Os ayudaré si tengo tiempo.» | Iván | Iván dijo que nos [ayudaría=iba a ayudar] si [tenía] tiempo. | Iván sa at han skulle hjelpe oss hvis han hadde tid. | fu | Os he ayudado porque tenía tiempo. ; Ayudadme si tenéis tiempo. ; Os ayudo cuando tengo tiempo.
«Dile a Ana que me espere.» | Thiago | Thiago me pidió que le [dijera~] a Ana que lo [esperara~]. | Thiago ba meg si til Ana at hun skulle vente på ham. | be | Ana me espera. ; Le diré a Ana que te espere. ; ¿Le has dicho a Ana que me espere?`).map(x => { const [d, hvem, g, nb, k, gal] = del(x); return { d, hvem, g, nb, k, gal: gal.split(" ; ") }; });
const rensa = g => g.replace(/\[([^\]=~]+)[^\]]*\]/g, "$1");
const saGj = (r, n) => { const x = r.av(vindu(SAD, n, 12, .6)); return FY(n > 1 ? `<¿Qué ${/^(Los|Las) /.test(x.hvem) ? "dijeron" : "dijo"} ${x.hvem[0].toLowerCase() === x.hvem[0] || EGNE.test(x.hvem) ? x.hvem : x.hvem[0].toLowerCase() + x.hvem.slice(1)}? Completa: ${x.d}>` : `Gjengi det som ble sagt: <${x.d}>`, x.g, [{ t: `<${rensa(x.g)}> (${x.nb})` }, { t: RSA[x.k] }], { hint: `På norsk: «${x.nb}» ${{ pr: "Nåtid går til <imperfecto>.", fu: "Framtid går til <condicional>.", pa: "«Har gjort» går til «hadde gjort».", be: "Det er en beskjed: konjunktiv i fortid.", si: "Et spørsmål i nåtid går til fortid.", hv: "Spørreordet blir stående, og verbet går til fortid." }[x.k]}` }); };
const saHel = (r, n) => { const x = r.av(vindu(SAD, n, 12, .6)), v = x.g.match(/\[[^\]]+\]/g), alt = v.reduce((ut, h) => ut.flatMap(s => h.slice(1, -1).split("=").flatMap(f => /~$/.test(f) ? [f.slice(0, -1), seForm(f.slice(0, -1))] : [f]).map(f => s.replace(h, f))), [x.g]), start = x.g.slice(0, x.g.search(/ (que|si|dónde|qué|cuándo) /) + 1).trim(); return TE(`<Pasa a estilo indirecto: ${x.d} Empieza con «${start}».>`, [...new Set(alt.flatMap(s => utvid(s)).flatMap(s => /podía prestarle/.test(s) ? [s, s.replace("podía prestarle", "le podía prestar")] : / lo esper/.test(s) ? [s, s.replace(" lo esper", " le esper")] : [s]))], [{ t: `<${rensa(x.g)}> (${x.nb})` }, { t: RSA[x.k] }], { ...ES, hint: `Gjør det om til gjengitt tale. På norsk: «${x.nb}»` }); };
const saOrd = (r, n) => { const l = vindu(SAD, n, 12, .6), x = r.av(l); return V(n > 1 ? `<¿Qué dijo exactamente? «${rensa(x.g)}»>` : `Hva ble egentlig sagt?\n\n<${rensa(x.g)}>`, x.d.replace(/[«»]/g, ""), r.trekk(x.gal, n > 1 ? 3 : 2), [{ t: `<${x.d}> → <${rensa(x.g)}>` }, { t: RSA[x.k] }], { ...ES, hint: `${n > 1 ? "Finn det som ble sagt ordrett. " : ""}Hva slags setning var det: en opplysning, et spørsmål eller en beskjed?` }); };
const SAB = bank(`Dijo que [volvería|volver|volviera] antes de las diez. | Hun sa at hun skulle være tilbake før klokka ti. | fu | volver | iba a volver / volvía
Me preguntó [si|que|cuando] quería café. | Han spurte om jeg ville ha kaffe. | si
Me preguntó [cuántos|cuantos|que] años tenía. | Hun spurte hvor gammel jeg var. | hv
Les dije que [se callaran|se callan|se callaron]. | Jeg sa til dem at de skulle tie stille. | be | callarse | se callasen
Dice que [está|estaba|esté] en el metro ahora mismo. | Hun sier at hun er på t-banen akkurat nå. | naa | estar
Nos explicó que el museo [había cerrado|ha cerrado|cerrara] el año anterior. | Han forklarte at museet hadde stengt året før. | pa | cerrar | cerró
Mi madre me pidió que [comprara~|compro|compraría] pan. | Moren min ba meg kjøpe brød. | be | comprar
Dijo que había llegado [el día anterior|el día siguiente|mañana]. | Hun sa at hun hadde kommet dagen før. | ord
Dijo que se iría [al día siguiente|el día anterior|anoche]. | Hun sa at hun skulle dra dagen etter. | ord
No me dijo [dónde|donde|que] había puesto las llaves. | Hun sa ikke hvor hun hadde lagt nøklene. | hv
El ministro negó que el hospital [fuera~|será|es] a cerrar. | Ministeren avviste at sykehuset skulle stenges. | nek | ir
Le pregunté qué [iba|vaya|irá] a hacer en verano. | Jeg spurte hva hun skulle gjøre til sommeren. | hv | ir
Andrés comentó que la película [duraba|dure|durase] tres horas. | Andrés nevnte at filmen varte i tre timer. | pr | durar | dura
Contestó que no lo [sabía|sepa|supiera]. | Hun svarte at hun ikke visste det. | pr | saber
Nos advirtieron que no [bebiéramos|bebemos|bebíamos] agua del grifo. | De advarte oss mot å drikke vann fra springen. | be | beber, nosotros | bebiésemos
Quería saber por qué no la [había llamado|llame|llamara]. | Hun ville vite hvorfor jeg ikke hadde ringt henne. | pa | llamar | llamé
Aseguró que de pequeño [vivía|viva|viviría] en un barco. | Han forsikret om at han bodde i en båt som liten. | im | vivir | había vivido`, RSA, "Hva ble egentlig sagt? En opplysning, et spørsmål eller en beskjed?");
const SAS = spm(`v <Me dijo que venía.> og <Me dijo que viniera.> Hva er forskjellen? | I den andre er det jeg som skal komme | I den første er det jeg som skal komme | Den andre er høfligere | Det er ingen forskjell || <Venía>: «at hun kom». <Viniera>: «at jeg skulle komme».
s Etter <preguntó> må det alltid stå <que> på spansk. | F || Ved ja/nei-spørsmål brukes <si>. I tale hører man også <me preguntó que si …>, men da er <si> med.
V ¿Cómo se cuenta al día siguiente? Ana: «Hoy no puedo ir.» | Ana dijo que ese día no podía ir. | Ana dijo que hoy no puede ir. | Ana dijo que mañana no podía ir. | Ana dijo que ese día no pueda ir. || <Hoy> → <ese día>, <puedo> → <podía>.
V ¿Cómo se cuenta una semana después? Mateo: «Nos vemos mañana aquí.» | Dijo que nos veíamos al día siguiente allí. | Dijo que nos vemos mañana aquí. | Dijo que nos viéramos ayer allí. | Dijo que nos veríamos el día anterior aquí. || <Mañana> → <al día siguiente>, <aquí> → <allí>.
V ¿Qué verbo encaja? «Yo no he sido», … el niño. | negó | preguntó | ordenó | felicitó || <Negar> = benekte.
V ¿Qué verbo encaja? «Te devolveré el dinero el lunes», me … Raúl. | prometió | preguntó | negó | ordenó || <Prometer> = love.
V ¿Qué verbo encaja? «¡Salgan todos del edificio!», … el bombero. | ordenó | confesó | preguntó | dudó || <Ordenar> = beordre.
V ¿Qué verbo encaja? «La verdad es que me comí yo el pastel», … Hugo. | confesó | prometió | preguntó | prohibió || <Confesar> = innrømme, tilstå.
P Koble det som ble sagt, med måten å si det på. | «Lo siento.» = pidió perdón / «No vayas.» = le aconsejó que no fuera / «Yo lo hice.» = admitió que había sido él / «¡Enhorabuena!» = la felicitó || Ofte er det bedre å velge et verb som sier hva slags ytring det var, enn å skrive <dijo> hver gang.
P Koble ordene i direkte og gjengitt tale. | hoy = ese día / ayer = el día anterior / mañana = al día siguiente / aquí = allí / esta semana = esa semana || Endringen trengs når man forteller det senere, eller et annet sted.
M Trykk på setningen som er feil. | Me preguntó si tenía frío. / Me preguntó qué hora era. / Me preguntó que tenía frío. / Me preguntó dónde estaba el baño. | 2 || <Me preguntó si tenía frío.>
M Trykk på setningen som er feil. | Nos dijo que esperáramos. / Nos dijo que había esperado. / Nos dijo que esperaría. / Nos dijo que esperad. | 3 || Bydeformen kan ikke gjengis direkte: <Nos dijo que esperáramos.>
F «Ven a las ocho y no traigas nada.» ¿Cómo lo cuentas después? | Me dijo que fuera a las ocho y que no llevara nada. ; Me pidió que fuera a las ocho sin llevar nada. | Me dijo que iba a las ocho y que no llevaba nada. ; Me preguntó si iba a las ocho sin nada. || <Ven> blir ofte <fuera>, og <traigas> blir <llevara>, når man er et annet sted.
C Hva ble gjengitt? | opplysning: dijo que llovía ; contó que se había casado ; explicó que era médico / spørsmål: quería saber si llovía ; preguntó cuándo nos íbamos / beskjed: le dijo que se callara ; nos pidió que entráramos || Beskjeder får konjunktiv, spørsmål får <si> eller et spørreord.
G Completa el resumen de la entrevista. | La cantante explicó que [vivía|viva|vivirá] en el campo y que [había dejado|ha de dejar|deje] las redes sociales. Le preguntamos si [echaba|eche|echará] de menos la ciudad y contestó que no. Nos pidió que no [publicáramos|publicamos|publicaríamos] su dirección. || Opplysning, fortid, spørsmål og til slutt en beskjed (konjunktiv).
G Completa el mensaje a una amiga. | Ayer hablé con Thiago. Me dijo que [estaba|esté|estuviera] harto del trabajo y que [iba|vaya|fuera] a buscar otro. Me preguntó si yo [conocía|conozca|conociera] a alguien en el periódico. Le dije que [mandara|mandaba|manda] su currículum. || Opplysninger og spørsmål i <imperfecto>, og en oppfordring i konjunktiv.
G Completa el acta de la reunión. | La directora informó de que el comedor [estaría|estuviera|esté] cerrado en mayo. Un alumno preguntó [si|que|cuando] se podía comer en clase. La directora respondió que lo [pensaría|piense|pensara] y pidió a todos que [fueran|iban|irían] puntuales. || <El acta> er referatet. Framtid blir <condicional>, og beskjeden blir konjunktiv: <fueran> av <ser>.`);
const SAO = OV(obank(`Hun sa at hun var sliten. | (Ella) dijo que estaba cansada. | está/era
De spurte om jeg var norsk. | (Ellos) me preguntaron si (yo) era [noruego/noruega]. = (Ellos) preguntaron si (yo) era [noruego/noruega]. | que/estaba
Han sa at han skulle ringe. | (Él) dijo que llamaría. = (Él) dijo que iba a llamar. = (Él) dijo que me [llamaría/iba a llamar]. | llamará/llamara
Jeg sa at du skulle vente. (<te>) | (Yo) te dije que esperaras~. = (Yo) te dije que me esperaras~. | esperabas/espera
Læreren spurte hvorfor jeg ikke hadde gjort leksa. (<los deberes>) | [El profesor/La profesora] me preguntó por qué no había hecho los deberes. = [El profesor/La profesora] preguntó por qué no había hecho los deberes. = [El profesor/La profesora] me preguntó por qué (yo) no había hecho los deberes. | porque/hice
Hun sa at hun aldri hadde vært i Spania. | (Ella) dijo que nunca había estado en España. = (Ella) dijo que no había estado nunca en España. | ha/estaba
Jeg ba dem om ikke å røyke. | (Yo) les pedí que no fumaran~. | fuman/los
Ingen visste når toget gikk. (<salir>) | Nadie sabía cuándo salía el tren. = Nadie sabía cuándo [saldría/iba a salir] el tren. = Nadie sabía a qué hora salía el tren. | cuando/salga`));
ferd({ id: "es12-sagt", kap: K2, navn: "Gjengi hva andre sa", ikon: "💬", om: "Dijo que, preguntó si og me pidió que: fortell videre uten å bruke anførselstegn.",
  forklar: () => [
    { t: "Når du forteller hva noen **sa**, flytter tidene ett hakk bakover. Det er som på norsk: «Jeg er sliten.» → Hun sa at hun **var** sliten.", f: tab([["Ordrett", "Gjengitt", ""], ["<«Estoy aquí.»>", "<Dijo que estaba allí.>", "nåtid → imperfecto"], ["<«Lo he visto.»>", "<Dijo que lo había visto.>", "fortid → pluscuamperfecto"], ["<«Llamaré.»>", "<Dijo que llamaría.>", "framtid → condicional"]]) },
    { t: "Et **spørsmål** trenger <si> (om) eller et spørreord. Spørretegnene forsvinner, men aksenten blir stående:", f: linjer([["Me preguntó", ["si", "bla", "om"], "tenía hambre."], ["Me preguntó", ["dónde", "gronn", "hvor"], "vivía."]]) },
    { t: "En **beskjed** får konjunktiv i fortid. Det er her de fleste bommer:", f: linjer([["«Espera.» →", "Me dijo", ["que esperara", "rod", "at jeg skulle"], "."], ["«No vayas.» →", "Me pidió", ["que no fuera", "rod", "at jeg ikke skulle"], "."]]) },
    { t: "Ordene for tid og sted må ofte følge med: <hoy> → <ese día>, <mañana> → <al día siguiente>, <ayer> → <el día anterior>, <aquí> → <allí>. Og <mi> kan bli <su>." },
    { t: "Gjelder det fortsatt, kan nåtid bli stående: <Dijo que vive en Lima> (og det gjør hun ennå). Står verbet i nåtid, <dice que>, endres ingenting. Varier også verbet: <explicó, negó, prometió, confesó, contestó>." }
  ],
  oppgave: grader([[M.fyll(SAM), B.fyll(SAB), av(SAS), saOrd], [M.fyll(SAM), B.fyll(SAB), av(SAS), saOrd, M.velg(SAM)], [saGj, M.skriv(SAM), av(SAS), SAO.bygg, B.fylle(SAB, 2), B.velg(SAB)], [saGj, M.skriv(SAM), B.skriv(SAB), av(SAS), SAO.bygg, M.rett(SAM)], [saHel, saGj, SAO.skriv, av(SAS), M.skriv(SAM), saHel]]),
  rask: M.rask(SAM) });

/* ==================== Tone og stil ==================== */
const K3 = "Tone og stil";
/* ---------- Avisspråk: se vende, fue construido ---------- */
const RPA = {
  se: "<Se> + verb: Det er ikke viktig hvem som gjør det. Verbet retter seg etter det som selges, snakkes eller lages: <Se vende piso. Se venden pisos.>",
  upers: "Uten noe som kan være subjekt, står verbet i entall: <Se vive bien aquí.> «Man» eller «folk» på norsk.",
  sea: "Gjelder det bestemte personer, brukes <a>, og verbet står i entall: <Se busca a los dueños.>",
  ser: "<Ser> + partisipp: Noe ble gjort av noen. Partisippet retter seg etter subjektet: <La torre fue construida. Los puentes fueron construidos.>",
  por: "Den som gjorde det, kommer etter <por>: <fue escrito por una niña>.",
  estar: "<Estar> + partisipp: resultatet, slik det er nå. <La tienda está cerrada.>",
  ellos: "I dagligtale brukes ofte <ellos>-formen uten subjekt: <Han robado el banco.> «De har ranet banken.»"
};
// verket | norsk | kjønn og tall | verb | norsk partisipp | hvem | norsk hvem | år
const PAL = L(`el puente | brua | ms | construir | bygd | los romanos | romerne
la catedral | katedralen | fs | construir | bygd | los habitantes del pueblo | innbyggerne i landsbyen
los cuadros | maleriene | mp | pintar | malt | una artista chilena | en chilensk kunstner
las cartas | brevene | fp | escribir | skrevet | un soldado | en soldat
la novela | romanen | fs | escribir | skrevet | dos hermanas | to søstre
el virus | viruset | ms | descubrir | oppdaget | un equipo de Salamanca | et forskerteam fra Salamanca
las murallas | bymurene | fp | destruir | ødelagt | el terremoto | jordskjelvet
los premios | prisene | mp | entregar | delt ut | la directora | rektor
la ley | loven | fs | votar | stemt over | el Parlamento | nasjonalforsamlingen
el documental | dokumentaren | ms | grabar | tatt opp | tres estudiantes | tre studenter
las mesas | bordene | fp | hacer | laget | un carpintero del barrio | en snekker i nabolaget
los perros | hundene | mp | encontrar | funnet | la policía | politiet
la canción | sangen | fs | traducir | oversatt | el coro | koret
el museo | museet | ms | abrir | åpnet | la alcaldesa | ordføreren
las fotos | bildene | fp | publicar | publisert | una revista | et magasin
los árboles | trærne | mp | cortar | hogd | el ayuntamiento | kommunen`).map(x => { const [s, nb, k, v, pnb, h, hnb] = del(x); return { s, nb, k, v, pnb, h, hnb }; }).filter(x => x.v !== "entregar" && x.v !== "votar");
const PE = ["ms", "fs", "mp", "fp"], ende = (p, k) => p.replace(/o$/, k[0] === "m" ? "o" : "a") + (k[1] === "p" ? "s" : ""), fue = k => k[1] === "p" ? "fueron" : "fue";
const paVelg = (r, n) => { const x = r.av(PAL), p = F.es.participio(x.v), R = ende(p, x.k), feil = PE.filter(k => k !== x.k).map(k => ende(p, k)); return n > 2 && r.sjanse(.5) ? FY(`${sp("fyll", n)} «${STOR(x.nb)} ble ${x.pnb} av ${x.hnb}.»`, `${STOR(x.s)} [${fue(x.k)}|${fue(x.k) === "fue" ? "fueron" : "fue"}|${x.k[1] === "p" ? "han" : "ha"}] [${[R, ...feil].join("|")}] [por|para|de] ${x.h}.`, [{ t: `<${STOR(x.s)} ${fue(x.k)} ${R} por ${x.h}.>` }, { t: RPA.ser }, { t: RPA.por }], { hint: hj("fyll", n, "Finn kjønn og tall på det første ordet.") })
  : FY(`${sp("fyll", n)} «${STOR(x.nb)} ble ${x.pnb} av ${x.hnb}.»`, `${STOR(x.s)} ${fue(x.k)} [${[R, ...feil].slice(0, n > 1 ? 4 : 3).join("|")}] por ${x.h}.`, [{ t: `<${STOR(x.s)}> er ${{ m: "hankjønn", f: "hunkjønn" }[x.k[0]]} ${x.k[1] === "p" ? "flertall" : "entall"}: <${R}>.` }, { t: RPA.ser }], { hint: hj("fyll", n, "Finn kjønn og tall på det første ordet.") }); };
const akt = x => { const f = F.es.verb(x.v, /^(los|las|dos|tres)/.test(x.h) ? "ellos" : "el", "indefinido"); return `${STOR(x.h)} ${f} ${x.s}.`; };
const paOm = (r, n) => { const x = r.av(PAL), R = `${STOR(x.s)} ${fue(x.k)} ${ende(F.es.participio(x.v), x.k)} por ${x.h}.`; return n > 3 && r.sjanse(.5) ? TE(`<Escribe la frase en voz pasiva (ser + participio): «${akt(x)}»>`, R, [{ t: `<${R}> (${STOR(x.nb)} ble ${x.pnb} av ${x.hnb}.)` }, { t: RPA.ser }], { ...ES, start: STOR(x.s) + " ", hint: `Skriv i passiv. Begynn med <${x.s}>. På norsk: «${STOR(x.nb)} ble ${x.pnb} av ${x.hnb}.»` })
  : FY(n > 1 ? `<Transforma la frase a voz pasiva: «${akt(x)}»>` : `Gjør om til passiv: <«${akt(x)}»>`, `${STOR(x.s)} [${fue(x.k)}] [${ende(F.es.participio(x.v), x.k)}] por ${x.h}.`, [{ t: `<${R}> (${STOR(x.nb)} ble ${x.pnb} av ${x.hnb}.)` }, { t: RPA.ser }], { hint: `Først <fue> eller <fueron>, så partisippet av <${x.v}>. På norsk: «${STOR(x.nb)} ble ${x.pnb} av ${x.hnb}.»` }); };
// Skilt og annonser med se
const PSE = L(`vender | selge | bicicletas de segunda mano=p=brukte sykler ; piso con terraza=s=leilighet med terrasse ; libros antiguos=p=gamle bøker
alquilar | leie ut | habitación para estudiantes=s=rom til studenter ; coches=p=biler ; local en el centro=s=lokale i sentrum
necesitar | trenge | camareros=p=servitører ; cocinera con experiencia=s=kokk med erfaring ; voluntarios=p=frivillige
buscar | søke | dependiente=s=butikkmedarbeider ; actores para un corto=p=skuespillere til en kortfilm ; profesora de guitarra=s=gitarlærer
hablar | snakke | noruego=s=norsk ; cuatro idiomas=p=fire språk ; quechua=s=quechua
comprar | kjøpe | oro=s=gull ; muebles usados=p=brukte møbler ; ropa vieja=s=gamle klær
servir | servere | desayunos hasta las doce=p=frokost til klokka tolv ; cena todos los días=s=middag alle dager ; menús infantiles=p=barnemenyer
aceptar | godta | tarjetas=p=kort ; dinero en efectivo=s=kontanter ; devoluciones=p=retur av varer`).flatMap(x => { const [v, nb, l] = del(x); return l.split(" ; ").map(y => { const [s, k, n2] = y.split("="); return { v, nb, s, k, n2 }; }); }).filter(x => x.v !== "aceptar").concat([{ v: "admitir", nb: "slippe inn", s: "perros", k: "p", n2: "hunder", f: ["admiten", "admite"] }]);
const paSe = (r, n) => { const x = r.av(PSE), f = x.f || [F.es.verb(x.v, "ellos", "presente"), F.es.verb(x.v, "el", "presente")], R = f[x.k === "p" ? 0 : 1], G = f[x.k === "p" ? 1 : 0]; return n > 2 ? FY(`<Completa el cartel con el verbo «${x.v}».>`, `Se [${R}] ${x.s}.`, [{ t: `<Se ${R} ${x.s}.> (<${x.v}>: ${x.nb}; ${x.n2})` }, { t: RPA.se }], { hint: `Fyll ut skiltet. Er «${x.n2}» ett eller flere?` }) : FY(`${sp("fyll", n)} Et skilt om ${x.n2}.`, `Se [${[R, G, ...(n > 1 ? [F.es.participio(x.v === "admitir" ? "vivir" : x.v).replace("vivido", "admitido")] : [])].join("|")}] ${x.s}.`, [{ t: `<Se ${R} ${x.s}.> (<${x.v}>: ${x.nb}; ${x.n2})` }, { t: RPA.se }], { hint: hj("fyll", n, "Er det én eller flere av det som står på skiltet?") }); };
const PAB = bank(`En este restaurante se [come|comen|comer] muy bien. | På denne restauranten spiser man godt. | upers | comer
Se [buscan|busca|buscando] voluntarios para el sábado. | Frivillige søkes til lørdag. | se | buscar
La biblioteca [está|es|fue] cerrada los domingos. | Biblioteket er stengt på søndager. | estar | estar
El accidente fue [causado|causada|causando] por la niebla. | Ulykken ble forårsaket av tåka. | ser | causar
Aquí no se [puede|pueden|poder] fumar. | Her kan man ikke røyke. | upers | poder
El cuadro fue robado [por|para|de] un falso turista. | Maleriet ble stjålet av en falsk turist. | por
[Han|Ha|Hay] robado el coche de mi tía. | Noen har stjålet bilen til tanta mi. | ellos
Las entradas ya [están|son|fueron] agotadas. | Billettene er utsolgt. | estar | estar
Se [ve|ven|ver] que no has dormido. | Man ser at du ikke har sovet. | upers | ver
Se han [vendido|vendidas|vendiendo] todas las casas de la calle. | Alle husene i gata er solgt. | se | vender
Los resultados [serán|habrán|se] publicados el lunes. | Resultatene blir offentliggjort på mandag. | ser | ser, futuro
En Paraguay se [hablan|habla|hablar] dos lenguas oficiales. | I Paraguay snakkes det to offisielle språk. | se | hablar
Se [busca|buscan|buscando] al dueño de este perro. | Eieren av denne hunden søkes. | sea | buscar
La carta [estaba|era|estando] escrita en catalán. | Brevet var skrevet på katalansk. | estar | estar
El nuevo hospital [será|está|habrá] inaugurado por la reina. | Det nye sykehuset skal åpnes av dronningen. | ser | ser, futuro
Se [dice|dicen|diga] que el edificio está embrujado. | Det sies at det spøker i bygningen. | upers | decir
Varias personas [han sido|ha sido|han] detenidas esta mañana. | Flere personer er blitt pågrepet i formiddag. | ser
Se [construyeron|construyó|construyendo] mil viviendas en un año. | Det ble bygd tusen boliger på ett år. | se | construir, indefinido
La decisión no fue [aceptada|aceptado|aceptar] por los vecinos. | Avgjørelsen ble ikke godtatt av naboene. | ser | aceptar
Se [invitó|invitaron|invitando] a todos los alumnos. | Alle elevene ble invitert. | sea | invitar, indefinido
Cuando llegaron los bomberos, la puerta ya [estaba|era|ha] abierta. | Da brannfolkene kom, var døra alt åpen. | estar | estar
Me [han|ha|hay] dicho que te casas. | Noen har fortalt meg at du skal gifte deg. | ellos`, RPA, "Hvem gjør det? Nevnes det, eller er det uviktig? Finn så ordet verbet skal rette seg etter.");
const PAS = spm(`v Hvorfor bruker aviser så ofte <se> og <ser> + partisipp? | Fordi saken er viktigere enn hvem som gjorde det | Fordi det er høfligere | Fordi det er lettere å uttale | Fordi det bare kan brukes i fortid || «Huset ble solgt» forteller om huset, ikke om selgeren.
s <Ser> + partisipp er svært vanlig i dagligtale på spansk. | F || Det er skriftspråk. Når folk snakker, bruker de heller <se> eller <ellos>-formen: <Se vendió la casa. Han vendido la casa.>
v Hva er forskjellen på <La puerta fue cerrada> og <La puerta estaba cerrada>? | I den første lukker noen døra, i den andre er den alt lukket | I den andre lukker noen døra | Den første er i nåtid | Ingen forskjell || <Ser> gir handlingen, <estar> gir resultatet.
V ¿Qué titular es correcto? | Detenidos tres hombres por robar jamones. | Detenido tres hombres por robar jamones. | Detenidas tres hombres por robar jamones. | Detener tres hombres por robar jamones. || I overskrifter sløyfes ofte <han sido>. Partisippet må fortsatt passe: <tres hombres … detenidos>.
V ¿Qué titular es correcto? | Encontrada una tortuga en el metro. | Encontrado una tortuga en el metro. | Encontradas una tortuga en el metro. | Encontrar una tortuga en el metro. || <Una tortuga> er hunkjønn entall: <encontrada>.
V ¿Cómo se dice «Man spiser sent i Spania»? | En España se come tarde. | En España se comen tarde. | En España es comido tarde. | En España come tarde. || Upersonlig <se> + entall.
V ¿Cómo lo diría un amigo en la calle? «El banco fue robado ayer.» | Ayer robaron el banco. | El banco hubo sido robado ayer. | Ayer el robo del banco fue efectuado. | El banco está robando ayer. || I tale: <ellos>-form uten subjekt.
V ¿Qué frase cuenta un resultado y no una acción? | Las ventanas están rotas. | Las ventanas fueron rotas por el viento. | El viento rompió las ventanas. | Se rompieron las ventanas. || <Estar> + partisipp: slik er de nå.
M Trykk på setningen som er feil. | Se venden naranjas. / Se vende miel. / Se vende naranjas. / Se vendían naranjas. | 2 || <Las naranjas> er flertall: <Se venden naranjas.>
M Trykk på setningen som er feil. | La torre fue construida en 1390. / Las torres fueron construidas en 1390. / La torre fue construido en 1390. / La torre se construyó en 1390. | 2 || <La torre> er hunkjønn: <construida>.
P Koble skiltet med stedet. | No se admiten devoluciones = una tienda / Se ruega silencio = una biblioteca / Se alquilan patines = la playa o el parque / Se prohíbe dar de comer a los animales = el zoo || Skilt bruker nesten alltid <se>.
P Koble overskriften med saken. | Aprobada la nueva ley de vivienda = En ny lov er vedtatt / Hallado un barco del siglo XVI = Noe gammelt er funnet / Suspendido el partido por lluvia = En kamp er avlyst / Rescatados dos montañeros = Noen er reddet || <Aprobada, hallado, suspendido, rescatados> er partisipper uten <ha sido>.
F ¿Qué frases no dicen quién lo hizo? | Se vendió la casa en un día. ; Me han robado la bici. ; El cuadro fue pintado en 1620. | Mi tío vendió la casa. ; El cuadro fue pintado por su hija. || <Se>, <ellos> uten subjekt og passiv uten <por> sier ikke hvem.
C Handling eller resultat? | handling (ser): fue abierto a las nueve ; fueron detenidos por la policía ; será traducida al noruego / resultat (estar): está escrito a mano ; estaban cansados ; está prohibido || <Ser> + partisipp: noe skjer. <Estar> + partisipp: slik er det.
G Completa la noticia. | Un tesoro del siglo XVII ha sido [encontrado|encontrada|encontrando] cerca de la costa. Las monedas fueron [llevadas|llevados|llevado] al museo, donde se [pueden|puede|poder] ver desde mañana. La zona [está|es|hay] cerrada para evitar robos. || <Un tesoro … encontrado>, <las monedas … llevadas>, <se pueden ver (las monedas)>, <está cerrada> er resultatet.
G Completa la noticia. | Esta noche [han robado|ha robado|fueron robado] cuarenta quesos en una fábrica de Albacete. La puerta no estaba [rota|roto|romper], según la policía. Se [cree|creen|creyendo] que los ladrones tenían llave. || <Han robado> uten subjekt, <la puerta … rota>, <se cree que>: man tror at.
G Completa el cartel de la piscina. | Se [prohíbe|prohíben|prohibido] correr. Se [alquilan|alquila|alquilar] toallas. No se [admiten|admite|admitiendo] balones. [Está|Hay|Son] permitido comer solo en la terraza. || <Se prohíbe correr> (entall), <se alquilan toallas>, <no se admiten balones>, <está permitido>.
G Escribe los participios (publicar, traducir, leer). | La obra fue [publicada] en dos partes, en 1605 y en 1615, y ha sido [traducida] a más de cien lenguas. Todavía es [leída] en todo el mundo. || <La obra> er hunkjønn. Verket er <Don Quijote>.
T Escribe el titular completo: «Detenido un hombre por vender aire de Madrid en latas.» Empieza con «Un hombre …». | Un hombre ha sido detenido por vender aire de Madrid en latas / Un hombre fue detenido por vender aire de Madrid en latas || Legg til det som mangler: <ha sido> eller <fue>. || Skriv hele setningen. I overskriften mangler hjelpeverbet <ser>.`);
const PAO = OV(obank(`Det snakkes norsk her. | Aquí se habla noruego. = Se habla noruego aquí. = Aquí hablan noruego. | es/hablan
Hus til salgs. (<se>, flertall) | Se venden casas. | vende/vendidas
Brua ble bygd i 1920. | El puente fue construido en 1920. = El puente se construyó en 1920. = Construyeron el puente en 1920. | construida/estuvo
Romanen ble skrevet av en lærer. | La novela fue escrita por [un profesor/una profesora]. | escrito/para
Butikken er stengt. | La tienda está cerrada. | es/cerrado
Noen har stjålet sykkelen min. | Me han robado la [bici/bicicleta]. = Han robado mi [bici/bicicleta]. = Alguien me ha robado la [bici/bicicleta]. = Alguien ha robado mi [bici/bicicleta]. = Me robaron la [bici/bicicleta]. | ha/es
Man vet ikke hvem han er. | No se sabe quién es. | saben/quien
Her spiser man middag klokka ti. | Aquí se cena a las diez. = Se cena a las diez aquí. = Aquí se cena a las diez de la noche. = Aquí cenan a las diez. | cenan/es
Bildene ble tatt av en nabo. (<hacer>) | Las fotos fueron hechas por [un vecino/una vecina]. = Las fotos las hizo [un vecino/una vecina]. | hechos/estaban
Det sies at hun bor i Peru. | Se dice que (ella) vive en (el) Perú. = Dicen que (ella) vive en (el) Perú. | dicho/viva`));
ferd({ id: "es12-pasiva", kap: K3, navn: "Se vende og fue construido", ikon: "📰", om: "Avisspråk, skilt og annonser: når det som skjer, er viktigere enn hvem som gjør det.",
  forklar: () => [
    { t: "«Leilighet til salgs», «Rømt fange pågrepet», «Her snakkes det norsk». Avsenderen vil fram til **saken**, ikke til personen. Spansk har tre måter:", f: tab([["Måte", "Eksempel", "Hvor"], ["<se> + verb", "<Se vende piso.>", "skilt, aviser, tale"], ["<ser> + partisipp", "<Fue vendido en mayo.>", "aviser, historie"], ["<ellos>-form", "<Han vendido el piso.>", "tale"]]) },
    { t: "Med <se> retter verbet seg etter det som selges:", f: linjer([["Se", ["vende", "bla"], ["piso", "bla", "én"], "."], ["Se", ["venden", "rod"], ["pisos", "rod", "flere"], "."]]) },
    { t: "Med <ser> retter partisippet seg også etter kjønnet. Den som gjorde det, står etter <por>:", f: linjer([["El puente", ["fue construido", "bla"], ["por", "gul", "av"], "los romanos."], ["Las murallas", ["fueron construidas", "rod"], ["por", "gul", "av"], "los romanos."]]) },
    { t: "<Estar> + partisipp er noe annet. Da ser du bare resultatet: <La tienda fue cerrada por la policía.> (noen stengte den) <La tienda está cerrada.> (den er stengt nå)", f: spalter([["ser: handling", "rod", ["<fue abierto>", "<será traducido>"]], ["estar: resultat", "bla", ["<está abierto>", "<está escrito>"]]]) },
    { t: "Norsk «man» blir som regel <se>, med verbet i entall: <Se vive bien aquí.> <No se puede fumar.> I overskrifter kuttes <ha sido>: <Detenidos dos ladrones.>" }
  ],
  oppgave: grader([[paVelg, paSe, av(PAS), B.fyll(PAB)], [paVelg, paSe, paOm, av(PAS), B.fyll(PAB), B.velg(PAB)], [paVelg, paOm, paSe, av(PAS), B.velg(PAB), PAO.bygg, B.fylle(PAB, 2)], [paOm, B.skriv(PAB), av(PAS), B.rett(PAB), PAO.bygg, B.fylle(PAB, 3)], [paOm, B.rett(PAB), PAO.skriv, av(PAS), B.skriv(PAB), PAO.skriv]]),
  rask: (r, n) => { const x = r.av(PAL), p = F.es.participio(x.v), R = ende(p, x.k); return r.sjanse(.6) ? { q: `<${STOR(x.s)} ${fue(x.k)} ___> (<${x.v}>)`, svar: R, feil: PE.map(k => ende(p, k)).filter(f => f !== R) } : B.rask(PAB)(r, n); } });

/* ---------- Ser og estar med ulik betydning, og «bli» ---------- */
const RSE = {
  ser: "<Ser> forteller hva noen eller noe er: egenskap, yrke, opphav, tid.",
  estar: "<Estar> forteller hvordan det er akkurat nå, eller hvor det er.",
  ulik: "Noen adjektiv betyr to ulike ting: <ser listo> (smart), <estar listo> (klar).",
  evento: "Et arrangement <es> et sted: <La fiesta es en mi casa.> Ting og folk <están> et sted.",
  ponerse: "<Ponerse> + adjektiv: et raskt skifte i humør, farge eller helse, som går over: <ponerse rojo, nervioso, enfermo>.",
  volverse: "<Volverse> + adjektiv: en varig forandring i personlighet, ofte uventet: <volverse loco, egoísta, desconfiado>.",
  hacerse: "<Hacerse> + yrke, tro eller gruppe: noe man selv går inn for: <hacerse médico, vegetariano, rico>. Også <hacerse tarde, hacerse viejo>.",
  quedarse: "<Quedarse> + adjektiv: tilstanden man sitter igjen med: <quedarse solo, sordo, dormido, sin dinero>.",
  convertir: "<Convertirse en> + substantiv: bli til noe annet: <convertirse en un problema>.",
  llegar: "<Llegar a ser>: bli noe etter lang tid og mye arbeid: <llegar a ser ministra>."
};
const SEB = bank(`Thiago [es|está|se pone] muy listo: aprendió a leer a los tres años. | Thiago er veldig smart: Han lærte å lese som treåring. | ulik | ser
¿[Estás|Eres|Haces] lista? El taxi nos espera. | Er du klar? Taxien venter på oss. | ulik | estar, tú
La reunión [es|está|hay] en el aula de música. | Møtet er i musikkrommet. | evento | ser
No comas esos plátanos, todavía [están|son|se hacen] verdes. | Ikke spis de bananene, de er ikke modne ennå. | ulik | estar
Me [puse|volví|quedé en] rojo cuando dijeron mi nombre. | Jeg ble rød da de sa navnet mitt. | ponerse | ponerse, yo
Esta sopa [está|hace|se pone] buenísima. ¿Quién la ha hecho? | Denne suppa smaker kjempegodt. Hvem har laget den? | ulik | estar
Mi tía se [hizo|puso|quedó] budista a los cincuenta años. | Tanta mi ble buddhist da hun var femti. | hacerse | hacerse
El abuelo se [quedó|puso|hizo] dormido delante de la tele. | Bestefar sovnet foran tv-en. | quedarse | quedarse
No cierres la ventana, que [estoy|soy|me vuelvo] malo y necesito aire. | Ikke lukk vinduet, for jeg er syk og trenger luft. | ulik | estar, yo
El malo de la película siempre [es|está|se queda] el más elegante. | Skurken i filmen er alltid den mest elegante. | ulik | ser
Desde que ganó la lotería, se ha [vuelto|puesto en|quedado en] muy desconfiado. | Siden han vant i lotto, er han blitt veldig mistroisk. | volverse | volverse
La clase [era|estaba|se ponía] tan aburrida que dos alumnos se durmieron. | Timen var så kjedelig at to elever sovnet. | ulik | ser, imperfecto
Los niños [estaban|eran|hacían] aburridos porque no había internet. | Barna kjedet seg fordi det ikke var internett. | ulik | estar, imperfecto
Con el tiempo, el pueblo se convirtió [en|a|de] una ciudad. | Med tida ble landsbyen til en by. | convertir
Nos [quedamos|pusimos|hicimos] sin gasolina en medio del desierto. | Vi gikk tom for bensin midt i ørkenen. | quedarse | quedarse, nosotros
Vámonos, se está [haciendo|poniendo de|quedando] tarde. | La oss dra, det begynner å bli sent. | hacerse | hacerse
Su hija llegó a [ser|estar|hacer] presidenta del tribunal. | Datteren hennes ble etter hvert president i domstolen. | llegar
La final [fue|estuvo|hubo] en Montevideo. | Finalen ble spilt i Montevideo. | evento | ser, indefinido
Mi primo [está|es|se hace] de camarero este verano, pero es abogado. | Fetteren min jobber som servitør i sommer, men han er advokat. | estar | estar
Después del concierto me [quedé|puse|hice] sordo durante dos días. | Etter konserten var jeg døv i to dager. | quedarse | quedarse, yo
Camila se [pone|vuelve|hace] nerviosa antes de cada examen. | Camila blir nervøs før hver eksamen. | ponerse | ponerse`, RSE, "Er det en egenskap eller en tilstand? Og betyr «bli» noe raskt, varig eller selvvalgt?");
const SEP = PAR(parbank(`ser listo = smart
estar listo = klar, ferdig
ser aburrido = kjedelig
estar aburrido = lei, kjeder seg
ser rico = rik
estar rico = god på smak
ser malo = ond, dårlig
estar malo = syk
ser verde = grønn
estar verde = umoden
ser vivo = livlig, kvikk
estar vivo = i live
ser orgulloso = hovmodig, stolt av seg
estar orgulloso = stolt av noen
ser atento = omtenksom
estar atento = følge med
ser seguro = trygg, til å stole på
estar seguro = sikker på noe
ser despierto = oppvakt
estar despierto = våken
ser cerrado = innesluttet
estar cerrado = stengt`), { par: "Samme ord, to betydninger. Koble uttrykket med det norske.", a: "Hvilket uttrykk betyr dette?", b: "Hva betyr uttrykket?" }, "b", "<Ser> er hva noe er. <Estar> er hvordan det er nå.");
const SEG = GR(gruppebank(`ponerse | rojo ; nervioso ; celoso ; enfermo ; de mal humor ; furioso || Raskt skifte som går over.
hacerse | médico ; abogado ; socio del club ; policía ; bombero ; voluntario || Noe man går inn for, eller en gruppe man blir med i.
quedarse | dormido ; viudo ; sin dinero ; en blanco ; calvo ; embarazada || Tilstanden man sitter igjen med. <Quedarse en blanco> = få jernteppe.
convertirse en | un problema ; una estrella ; una ciudad moderna ; un símbolo ; una costumbre || Alltid <en> + substantiv.
volverse | loco ; egoísta ; arrogante ; desconfiado ; muy tacaño || Varig endring i personligheten.`), { sorter: "«Bli» på spansk. Hvilket verb passer best?", hvilke: "Hvilke passer best sammen med **#**?" }, "Går det fort over, er det varig, eller er det noe man har valgt?");
const SES = spm(`v Hva er forskjellen på <Juan es aburrido> og <Juan está aburrido>? | Den første er kjedelig, den andre kjeder seg | Den første kjeder seg, den andre er kjedelig | Ingen forskjell | Den andre er mer høflig || <Ser> er egenskapen, <estar> er tilstanden.
v <La tortilla está rica.> Hva betyr det? | At den smaker godt | At den er dyr | At hun som lager den, er rik | At den er ferdig || <Estar rico> om mat: god på smak.
v <¿Dónde es el concierto?> Hvorfor <es> og ikke <está>? | Et arrangement finner sted, det ligger ikke der | Fordi konserten er fast | Fordi det er et spørsmål | Det er en feil || Om arrangementer brukes <ser> = finne sted.
v Jonas sier <Soy caliente> når han mener at han er varm. Hva er problemet? | Det betyr noe seksuelt. Han skulle sagt <Tengo calor> | Det er for høflig | Det betyr at han har feber | Det er helt riktig || <Tengo calor> = jeg er varm. <Estoy caliente> er også risikabelt.
V ¿Qué frase significa «Besteforeldrene mine lever»? | Mis abuelos están vivos. | Mis abuelos son vivos. | Mis abuelos se hacen vivos. | Mis abuelos se quedan vivos. || <Estar vivo> = være i live. <Ser vivo> = være kvikk.
V ¿Qué frase significa «Hun er enke»? | Es viuda. | Es viudo. | Se pone viuda. | Está de viudo. || <Ser viuda> er sivilstanden. <Estar viuda> høres også. «Bli enke» er <quedarse viuda>.
V ¿Qué frase expresa un cambio rápido que pasará pronto? | Se puso pálido al ver la sangre. | Se hizo cirujano. | Se volvió muy religioso. | Llegó a ser ministro. || <Ponerse pálido>: bli blek.
V ¿Qué frase expresa el resultado de años de esfuerzo? | Llegó a ser la mejor arquitecta del país. | Se puso contenta. | Se quedó callada. | Se volvió loca. || <Llegar a ser>: bli til slutt.
v Hvordan sier du «Jeg fikk jernteppe på eksamen»? | <Me quedé en blanco en el examen.> | <Me puse de blanco en el examen.> | <Me hice blanco en el examen.> | <Estuve blanco en el examen.> || <Quedarse en blanco> er et fast uttrykk.
M Trykk på setningen som er feil. | La fiesta es en casa de Ana. / Ana está en casa. / La casa de Ana está en el centro. / La fiesta está a las ocho en casa de Ana. | 3 || Tid og sted for et arrangement: <La fiesta es a las ocho en casa de Ana.>
M Trykk på setningen som er feil. | Se puso enfermo. / Se hizo abogado. / Se quedó solo. / Se hizo triste. | 3 || <Ponerse triste>.
M Trykk på setningen som er feil. | Estoy orgulloso de ti. / Estoy seguro de eso. / Soy seguro de eso. / Es un barrio seguro. | 2 || Være sikker på noe: <estar seguro de>.
F ¿Qué frases describen cómo está algo ahora? | La sopa está fría. ; Estás muy guapo con ese traje. ; La puerta está abierta. | La nieve es fría. ; Mi abuela es muy guapa. || <Estás guapo>: i dag, med den dressen.
F ¿Qué palabras van bien con «quedarse»? | dormido ; sin trabajo ; en blanco | vegetariano ; un símbolo || <Hacerse vegetariano, convertirse en un símbolo>.
P Koble setningen med den norske. | Se puso furioso. = Han ble rasende. / Se volvió loco. = Han ble gal. / Se hizo actor. = Han ble skuespiller. / Se quedó sin amigos. = Han ble uten venner. / Se convirtió en un héroe. = Han ble en helt. || Ett norsk ord, fem spanske verb.
G Completa la historia de Raúl. | De niño, Raúl [era|estaba|se hacía] tímido. Se [ponía|hacía|volvía en] rojo cada vez que alguien le hablaba. A los veinte años se [hizo|puso|quedó] actor, y con el tiempo [llegó a ser|se puso|se quedó] famoso. || Egenskap, raskt skifte, yrke og noe som tok tid.
G Completa el mensaje. | La cena [es|está|hay] en el restaurante de Nuria, a las nueve. El restaurante [está|es|queda en] detrás del mercado. Ven pronto, que la paella se [queda|hace|pone en] fría enseguida. || Arrangementet <es>, restauranten <está>, og paellaen <se queda fría> (blir stående kald).
G Completa la crítica de la película. | El guion [es|está|se pone] bueno, pero los actores [están|son|se hacen] un poco perdidos. La protagonista se [vuelve|pone en|convierte] loca en la última escena, y el público se [queda|hace|vuelve] con la boca abierta. || <Es bueno> (kvalitet), <están perdidos> (tilstand), <se vuelve loca>, <se queda con la boca abierta> (står igjen med åpen munn).
G Escribe la forma correcta de «ser» o «estar». | Hoy [es] martes y [estamos] en Quito. Irene [está] un poco mareada por la altura, pero la ciudad [es] preciosa. || Dag og egenskap: <ser>. Sted og tilstand: <estar>. Quito ligger på rundt 2850 meter.
G Escribe la forma correcta de «ser» o «estar». | El examen [es] en el aula 12. Todos [están] nerviosos menos Clara, que [es] una chica muy tranquila y siempre [está] preparada. || Arrangement: <es>. Tilstand: <están, está>. Egenskap: <es una chica tranquila>.`);
const SEO = OV(obank(`Er du klar? (til en jente) | ¿Estás lista? = ¿Ya estás lista? = ¿Estás preparada? | eres/listo
Maten smaker veldig godt. | La comida está muy [buena/rica]. = La comida está [buenísima/riquísima/deliciosa]. | es/rico
Festen er hjemme hos meg. (<en mi casa>) | La fiesta es en mi casa. | está/hay
Jeg blir nervøs når jeg snakker. | (Yo) me pongo [nervioso/nerviosa] cuando hablo. = (Yo) me pongo [nervioso/nerviosa] al hablar. | hago/vuelvo
Broren min ble vegetarianer. | Mi hermano se hizo vegetariano. = Mi hermano se ha hecho vegetariano. = Mi hermano se volvió vegetariano. | puso/quedó
Hun sovnet i timen. (<quedarse>) | (Ella) se quedó dormida en clase. = (Ella) se quedó dormida en la clase. = (Ella) se ha quedado dormida en clase. | puso/dormido
Jeg kjeder meg. (<estar>) | (Yo) estoy [aburrido/aburrida]. | soy/hago
Det begynner å bli sent. (<hacerse>) | Se está haciendo tarde. = Se hace tarde. = Está haciéndose tarde. | poniendo/es
Vi er stolte av deg. | (Nosotros) estamos [orgullosos/orgullosas] de ti. | somos/tú
Det ble et problem. (<convertirse>) | Se convirtió en un problema. = Se ha convertido en un problema. = Eso se convirtió en un problema. = Esto se convirtió en un problema. | a/hizo`));
ferd({ id: "es12-serestar2", kap: K3, navn: "Ser, estar og å bli noe", ikon: "≠", om: "Listo er ikke alltid listo. Og «bli» har minst fem oversettelser.",
  forklar: () => [
    { t: "Du kan hovedregelen: <ser> er hva noe er, <estar> er hvordan det er nå. Med noen adjektiv gir det to helt ulike ord på norsk:", f: tab([["Ord", "med <ser>", "med <estar>"], ["<listo>", "smart", "klar"], ["<aburrido>", "kjedelig", "kjeder seg"], ["<malo>", "ond, dårlig", "syk"], ["<rico>", "rik", "god på smak"], ["<verde>", "grønn", "umoden"]]) },
    { t: "Om steder: Ting og folk <están>. Arrangementer <son>, for de **finner sted**.", f: linjer([["El teatro", ["está", "bla", "ligger"], "en el centro."], ["El concierto", ["es", "rod", "finner sted"], "en el teatro."]]) },
    { t: "Norsk «bli» må du velge ut fra **hva slags forandring** det er:", f: tab([["Forandring", "Verb", "Eksempel"], ["rask, går over", "<ponerse>", "<Me puse nervioso.>"], ["varig, i personligheten", "<volverse>", "<Se volvió egoísta.>"], ["valgt: yrke, tro, gruppe", "<hacerse>", "<Se hizo médica.>"], ["det man står igjen med", "<quedarse>", "<Se quedó solo.>"], ["til noe annet", "<convertirse en>", "<Se convirtió en un mito.>"]]) },
    { t: "Etter lang tid og mye arbeid: <llegar a ser>. <Llegó a ser directora.> Grensene er ikke skarpe, og du vil se <volverse famoso> og <hacerse famoso> om hverandre." },
    { t: "To klassiske feil for nordmenn:", f: feilrett([["Soy caliente.", "Tengo calor."], ["La fiesta está en mi casa.", "La fiesta es en mi casa."]]) }
  ],
  oppgave: grader([[SEP.par(4), SEP.b, B.fyll(SEB), av(SES), SEG.sorter(2, 3)], [SEP.par(5), SEP.a, B.fyll(SEB), av(SES), SEG.sorter(3, 2), B.velg(SEB)], [B.velg(SEB), SEG.sorter(3, 2), av(SES), SEO.bygg, B.fylle(SEB, 2), SEG.hvilke], [B.fylle(SEB, 3), B.skriv(SEB), SEG.sorter(3, 3), av(SES), SEO.bygg, SEP.a], [B.skriv(SEB), B.rett(SEB), SEO.skriv, av(SES), SEO.skriv, B.fylle(SEB, 3)]]),
  rask: B.rask(SEB) });

/* ---------- Bindeord og avsnitt ---------- */
const BOG = GR(gruppebank(`tillegg | además ; asimismo ; también ; incluso ; igualmente || Mer av det samme.
motsetning | sin embargo ; no obstante ; en cambio ; pero ; ahora bien || Noe annet enn man skulle vente.
følge | por eso ; por lo tanto ; así que ; en consecuencia ; de ahí que || Det ene fører til det andre.
årsak | porque ; ya que ; puesto que ; debido a ; gracias a || Hvorfor det er slik.
forklaring | es decir ; o sea ; en otras palabras ; por ejemplo ; en concreto || Samme tanke én gang til, eller et eksempel.
avslutning | en conclusión ; en resumen ; para terminar ; en definitiva ; por último || Det siste leseren skal huske.`), { sorter: "Hva gjør bindeordet i teksten?", hvilke: "Hvilke av disse viser **#**?" }, "Prøv å sette inn et norsk ord: også, men, derfor, fordi, altså, til slutt.");
const BOP = PAR(parbank(`por un lado … por otro lado = på den ene siden … på den andre siden
sin embargo = likevel
mientras tanto = i mellomtida
además = dessuten
es decir = det vil si
por lo tanto = altså, følgelig
ya que = siden, ettersom
en cuanto a = når det gjelder
en conclusión = konklusjonen er
a pesar de = til tross for
en cambio = derimot, til gjengjeld
debido a = på grunn av
de hecho = faktisk
en primer lugar = for det første
por último = til slutt
según = ifølge
en general = stort sett
sobre todo = særlig
por ejemplo = for eksempel
en lugar de = i stedet for
en otras palabras = med andre ord
a diferencia de = i motsetning til`), { par: "Koble bindeordet med det norske.", a: "Hvilket bindeord betyr dette?", b: "Hva betyr bindeordet?" }, "b", "Se etter ord du kjenner inni uttrykket: <embargo>, <lugar>, <conclusión>.");
const RBO = {
  mot: "Det som kommer, er i motsetning til det som står før: <sin embargo, no obstante, en cambio, aun así>.",
  apesar: "<A pesar de> + substantiv eller infinitiv. <Aunque> + verb.",
  folge: "Det som kommer, er en følge: <por eso, por lo tanto, así que, en consecuencia>.",
  arsak: "Det som kommer, er årsaken: <ya que, puesto que, porque> + verb, <debido a, gracias a> + substantiv.",
  til: "Det som kommer, er ett argument til: <además, asimismo, por otra parte>.",
  fork: "Det samme sies på en annen måte: <es decir, o sea, en otras palabras>.",
  eks: "Det som kommer, er et eksempel: <por ejemplo>.",
  tema: "<En cuanto a> innfører et nytt tema: «når det gjelder».",
  slutt: "Det er oppsummeringen: <en resumen, en conclusión, en definitiva>.",
  stedet: "<En lugar de, en vez de> + infinitiv: «i stedet for å …».",
  hecho: "<De hecho> underbygger det som nettopp er sagt: «faktisk».",
  ulik: "<A diferencia de> + substantiv setter to ting opp mot hverandre: «i motsetning til».",
  rekke: "Argumentene telles opp: <en primer lugar, en segundo lugar, por último>."
};
const BOB = bank(`El transporte público es barato. [Sin embargo|Además|Por eso], mucha gente sigue usando el coche. | Kollektivtransport er billig. Likevel bruker mange fortsatt bil. | mot
El transporte público es barato. [Además|Sin embargo|Por ejemplo], contamina menos que el coche. | Kollektivtransport er billig. Dessuten forurenser det mindre enn bil. | til
Había una huelga de trenes. [Por eso|Sin embargo|Es decir], llegamos en autobús. | Det var togstreik. Derfor kom vi med buss. | folge
Es una ciudad bilingüe, [es decir|en cambio|por último], se hablan dos lenguas. | Det er en tospråklig by, det vil si at man snakker to språk. | fork
El concierto se canceló [debido a|ya que|a pesar] la lluvia. | Konserten ble avlyst på grunn av regnet. | arsak
El concierto se canceló, [ya que|debido a|gracias a] llovía mucho. | Konserten ble avlyst siden det regnet mye. | arsak
[A pesar de|Aunque|Sin embargo] la lluvia, nadie se fue. | Til tross for regnet gikk ingen. | apesar
[Aunque|A pesar de|Sin embargo] llovía, nadie se fue. | Selv om det regnet, gikk ingen. | apesar
[En cuanto a|A causa|En cambio] los precios, este año han subido poco. | Når det gjelder prisene, har de steget lite i år. | tema
Andrés es muy puntual. Su hermana, [en cambio|es decir|por lo tanto], siempre llega tarde. | Andrés er veldig presis. Søsteren hans kommer derimot alltid for sent. | mot
Algunas frutas, [por ejemplo|por lo tanto|no obstante] la piña, vienen de América. | Noen frukter, for eksempel ananas, kommer fra Amerika. | eks
[En primer lugar|En conclusión|Por último], voy a presentar el problema. Después daré mi opinión. | For det første skal jeg presentere problemet. Etterpå sier jeg hva jeg mener. | rekke
[En resumen|En primer lugar|Por ejemplo], el proyecto tiene más ventajas que inconvenientes. | Kort sagt har prosjektet flere fordeler enn ulemper. | slutt
Conseguimos el local [gracias a|debido que|a pesar] la ayuda de los vecinos. | Vi fikk lokalet takket være hjelpen fra naboene. | arsak
La fábrica cerró en marzo. [En consecuencia|Asimismo|No obstante], cien familias perdieron sus ingresos. | Fabrikken stengte i mars. Som følge av det mistet hundre familier inntekten. | folge
El estudio es interesante. [No obstante|Por lo tanto|Es decir], solo participaron veinte personas. | Studien er interessant. Ikke desto mindre var det bare tjue personer med. | mot
[En lugar de|A diferencia|En cuanto] prohibir los móviles, el instituto creó normas. | I stedet for å forby mobilene laget skolen regler. | stedet
Estudié toda la noche. [Aun así|Por eso|Además], suspendí. | Jeg leste hele natta. Likevel strøk jeg. | mot
[A diferencia de|A pesar|En lugar] los gatos, los perros necesitan salir todos los días. | I motsetning til katter trenger hunder å gå ut hver dag. | ulik
Este pueblo tiene mucha historia. [De hecho|En cambio|Aun así], su iglesia es la más antigua de la región. | Denne landsbyen har mye historie. Faktisk er kirken den eldste i regionen. | hecho`, RBO, "Hvordan henger de to delene sammen? Sett inn et norsk ord i hullet først.");
// Avsnitt som skal settes i rekkefølge: «tema | setning / setning …»
const BOA = L(`Skolen bør begynne senere | En primer lugar, los adolescentes se duermen más tarde que los adultos. / Por eso, a las ocho de la mañana todavía tienen sueño. / Sin embargo, casi todos los institutos empiezan a esa hora. / En conclusión, sería mejor empezar a las nueve.
Dyrehager | Por un lado, los zoológicos ayudan a salvar especies en peligro. / Por otro lado, muchos animales viven en espacios pequeños. / Además, algunos nunca vuelven a la naturaleza. / En definitiva, solo deberían existir los que investigan y protegen.
Å bo i kollektiv | Muchos estudiantes comparten piso, ya que los alquileres son altos. / Así gastan menos y nunca cenan solos. / No obstante, hay que ponerse de acuerdo sobre la limpieza. / En resumen, es barato, pero exige paciencia.
Turisme i gamlebyen | El turismo da trabajo a miles de personas en la ciudad. / Sin embargo, también ha hecho subir los alquileres. / En consecuencia, algunos vecinos han tenido que irse. / Por lo tanto, el ayuntamiento quiere poner límites.
Papirbok eller skjerm | Leer en papel y leer en pantalla no es lo mismo. / Por ejemplo, en una pantalla es más fácil distraerse. / En cambio, un libro no tiene notificaciones. / Por último, nadie se queda sin batería con una novela.
Norsk pålegg i Madrid | Cuando Jonas llegó a Madrid, echaba de menos el queso marrón. / Por eso, su madre le mandó un paquete. / Sin embargo, su compañero de piso pensó que era chocolate. / Desde entonces, Jonas lo guarda en un cajón.
Siesta | Mucha gente cree que todos los españoles duermen la siesta. / De hecho, la mayoría no la duerme nunca entre semana. / Muchos trabajan lejos de casa y solo tienen una hora para comer. / Es decir, la siesta es más un tópico que una costumbre diaria.
Frivillig arbeid | En nuestro barrio hay una biblioteca que solo funciona con voluntarios. / En primer lugar, abren cada tarde de lunes a viernes. / Además, organizan clases gratuitas de idiomas. / Gracias a ellos, los mayores también aprenden a usar internet.
Elsykkel | Hace un año vendí el coche y compré una bicicleta eléctrica. / Al principio tenía miedo de la lluvia y del frío. / Sin embargo, con buena ropa no hay problema. / Ahora, en cambio, lo que me da miedo es volver a los atascos.
Dialekter i Spania | En España no todo el mundo habla igual. / Por ejemplo, en muchas zonas de Andalucía no se pronuncia la ese final. / Eso no significa que hablen mal. / Simplemente, tienen otra manera de pronunciar.
Plastposer | Desde hace años hay que pagar por las bolsas de plástico. / Al principio, muchos clientes protestaron. / Poco a poco, sin embargo, empezaron a llevar sus propias bolsas. / Hoy, por lo tanto, se usan muchas menos que antes.
En uke uten telefon | Nuestra clase decidió pasar una semana sin móvil. / Los dos primeros días fueron horribles, sobre todo en el autobús. / A partir del tercero, en cambio, empezamos a hablar más. / En conclusión, todos querríamos repetirlo, pero no este mes.`).map(x => { const [t, s] = del(x); return { t, s: s.split(" / ") }; });
const boRekke = (r, n) => { const x = r.av(vindu(BOA, n, 8, .7)); return RE(`${n > 1 ? "<Ordena las frases y forma un párrafo.>" : "Sett setningene i rekkefølge, så de blir et avsnitt."} Tema: ${x.t}.`, x.s, [{ t: `<${x.s.join(" ")}>` }, { t: "Bindeordet viser hva setningen må stå etter: <sin embargo> trenger noe å være uenig i, og <en conclusión> kommer sist." }], { ...ES, hint: `${n > 1 ? "Sett setningene i rekkefølge. " : ""}Finn setningen som kan stå helt først, uten å peke tilbake på noe.` }); };
// Den samme setningen med et bindeord som gjør tanken gal, så det ikke er nok å kjenne igjen temaet
const BOBYTT = [[/^(Por otro lado|Sin embargo|No obstante|En cambio), /, "Por lo tanto"], [/^(Por eso|En consecuencia|Por lo tanto), /, "Por ejemplo"], [/^(Por ejemplo|De hecho), /, "Por lo tanto"], [/^(Además), /, "En resumen"], [/^(En conclusión|En definitiva|En resumen), /, "Por ejemplo"], [/^(Por último|Es decir), /, "Sin embargo"], [/^Así /, "Sin embargo"], [/^Gracias a ellos, /, "A pesar de ellos"]], boGalt = s => { const b = BOBYTT.find(([re]) => re.test(s)); return b ? s.replace(b[0], b[1] + ", ") : ""; };
const boSist = (r, n) => { const x = r.av(vindu(BOA, n, 8, .7)), i = r.hel(1, 3), g = boGalt(x.s[i]), andre3 = [...(g ? [g] : []), ...r.trekk(BOA.filter(y => y !== x), 3).map(y => y.s[i])].slice(0, 3); return V(`${n > 1 ? "<¿Qué frase falta?>" : "Hvilken setning mangler?"}\n\n<${x.s.map((s, j) => j === i ? "(…)" : s).join(" ")}>`, x.s[i], andre3, [{ t: `<${x.s.join(" ")}>` }], { ...ES, hint: `${n > 1 ? "Hvilken setning mangler? " : ""}Temaet er: ${x.t.toLowerCase()}. Se på setningen før og etter.` }); };
const BOS = spm(`v Hva skiller <sin embargo> fra <aunque>? | <Sin embargo> begynner en ny setning, <aunque> binder sammen to ledd | <Aunque> er mer formelt | <Sin embargo> følges alltid av konjunktiv | Det er ingen forskjell || <Llovía. Sin embargo, salimos.> og <Aunque llovía, salimos.>
v Hvor mange bindeord bør det være i et avsnitt? | Så mange at leseren ser sammenhengen, ofte ett i annenhver setning | Ett i hver setning, uansett | Ingen, for de er fyll | Bare i innledningen || Bindeord er veiskilt. Et skilt hver tiende meter gjør ingen klokere.
s Etter <sin embargo>, <además> og <por lo tanto> først i setningen kommer et komma. | V || <Sin embargo, no vino.>
s Skriver du <por un lado>, venter leseren på <por otro lado>. | V || Har du vist fram den ene siden, venter leseren på den andre.
V ¿Qué conector es el más formal? | no obstante | pero | así que | o sea || <No obstante> hører hjemme i artikler og formelle brev.
V ¿Qué conector es informal? | o sea | es decir | asimismo | en consecuencia || <O sea> er muntlig. I en tekst er <es decir> bedre.
V ¿Qué puedes escribir en lugar de «pero» en un artículo? | Sin embargo | O sea | Ya que | Por ejemplo || <Sin embargo> eller <no obstante> gir bedre variasjon.
V ¿Qué frase abre mejor la conclusión? | En definitiva, creo que la medida es necesaria. | Por ejemplo, la medida es necesaria. | En primer lugar, la medida es necesaria. | En cambio, la medida es necesaria. || <En definitiva> = alt i alt.
V ¿Qué conector falta? «No tengo coche, … no me hace falta aparcar.» | así que | sin embargo | aunque | en cambio || Det er en følge: <así que>.
V ¿Qué conector falta? «No tengo coche. …, todos mis amigos tienen uno.» | En cambio | Por lo tanto | Es decir | Por eso || Det er en motsetning: <en cambio>.
M Trykk på setningen som er feil. | Aunque llovía, salimos. / A pesar de la lluvia, salimos. / A pesar de llovía, salimos. / Llovía, pero salimos. | 2 || <A pesar de> følges av substantiv eller infinitiv, eller av <que> + verb.
M Trykk på setningen som er feil. | Cerró debido a la crisis. / Cerró porque había crisis. / Cerró debido a había crisis. / Cerró ya que había crisis. | 2 || <Debido a> + substantiv.
R Ordena las partes de un artículo de opinión. | presentar el tema / dar argumentos a favor / dar argumentos en contra / resumir y concluir || Først leseren, så argumentene, og konklusjonen til slutt.
F ¿Qué conectores expresan una causa? | ya que ; debido a ; puesto que | por lo tanto ; no obstante ; es decir || <Por lo tanto> er følgen, ikke årsaken.
F ¿Qué conectores pueden empezar un segundo argumento? | Además, ; Por otra parte, ; En segundo lugar, | En conclusión, ; Es decir, || De to siste avslutter eller forklarer.
G Completa el párrafo. | [Por un lado|Por último|Es decir], trabajar desde casa ahorra tiempo. [Por otro lado|Por un lado|Por ejemplo], muchas personas se sienten solas. [Por eso|Aunque|En cambio], algunas empresas combinan los dos sistemas. || To sider, og så følgen av begge.
G Completa el párrafo. | El agua del grifo es buena en casi todo el país. [Sin embargo|Además|Por eso], compramos millones de botellas al año. [En cuanto a|Ya que|Aunque] el precio, la diferencia es enorme. [En resumen|En primer lugar|Por ejemplo], pagamos por el plástico. || Motsetning, nytt tema og oppsummering.
G Completa el párrafo. | [En primer lugar|Por último|No obstante], el carnaval une al barrio. [Además|Sin embargo|Es decir], atrae a visitantes. [No obstante|Por lo tanto|Asimismo], los vecinos se quejan del ruido, [ya que|debido a|aunque] la música dura hasta las seis. || Argument, ett til, en innvending og årsaken til den.
G Completa el párrafo. | [Según|En cuanto|Ya que] una encuesta de nuestro instituto, la mayoría de los jóvenes lee en el móvil. [Es decir|Sin embargo|Por último], el papel ya no es lo normal. [Aun así|Por lo tanto|Por ejemplo], la biblioteca sigue llena. || Kilde, forklaring og en motsetning.`);
const BOO = OV(obank(`Likevel kom ingen. (<sin embargo>) | Sin embargo, nadie vino. = Sin embargo, no vino nadie. | alguien/venía
Dessuten er det dyrt. | Además, es caro. | está/también
Til tross for regnet gikk vi ut. | A pesar de la lluvia, salimos. = Salimos a pesar de la lluvia. | aunque/llueve
Hun snakker tre språk, det vil si at hun lett finner jobb. | (Ella) habla tres idiomas, es decir, encuentra trabajo fácilmente. = (Ella) habla tres idiomas, es decir, encuentra fácilmente trabajo. = (Ella) habla tres idiomas, es decir, que encuentra trabajo con facilidad. = (Ella) habla tres idiomas, es decir, encuentra trabajo con facilidad. = (Ella) habla tres idiomas, es decir, que encuentra trabajo fácilmente. | fácil/trabaja
Ifølge avisen er prisene høye. | Según el periódico, los precios [son/están] altos. | segundo/caros
Når det gjelder maten, var den god. (<en cuanto a>) | En cuanto a la comida, estaba [buena/rica]. = En cuanto a la comida, era [buena/rica]. | cuando/hay
Konklusjonen er at jeg er enig. | En conclusión, estoy de acuerdo. = La conclusión es que estoy de acuerdo. | soy/con
På den ene siden er det nyttig, på den andre siden er det farlig. (<por un lado>) | Por un lado, es útil; por otro (lado), es peligroso. = Por un lado, es útil y, por otro (lado), es peligroso. | está/para`));
ferd({ id: "es12-bindeord2", kap: K3, navn: "Bindeord og avsnitt", ikon: "⛓", om: "Por un lado, no obstante, es decir: gi teksten en tråd leseren kan følge.",
  forklar: () => [
    { t: "To tekster kan ha de samme argumentene og likevel få ulik vurdering. Forskjellen ligger ofte i **bindeordene**. De forteller leseren hva hver setning er til for.", f: tab([["Jobb", "Bindeord", "Norsk"], ["legge til", "<además, asimismo>", "dessuten"], ["motsette", "<sin embargo, no obstante>", "likevel"], ["følge", "<por lo tanto, en consecuencia>", "derfor"], ["forklare", "<es decir>", "det vil si"], ["avslutte", "<en conclusión>", "konklusjonen er"]]) },
    { t: "Et avsnitt har **én** hovedtanke: først påstanden, så begrunnelsen eller et eksempel, og gjerne en innvending.", f: bokser([["påstand", "<Los institutos deberían empezar más tarde.>", "bla"], ["begrunnelse", "<Según los médicos, los jóvenes duermen poco.>", "gronn"], ["innvending", "<No obstante, muchas familias trabajan pronto.>", "rod"]]) },
    { t: "Pass på hva som kan stå etter. Noen trenger et substantiv, andre et verb:", f: spalter([["+ substantiv", "gul", ["<debido a la lluvia>", "<gracias a ti>", "<a pesar del frío>"]], ["+ verb", "bla", ["<ya que llovía>", "<porque viniste>", "<aunque hacía frío>"]]]) },
    { t: "Veksle mellom dem. Skriver du <pero> fem ganger, bytt ut to av dem med <sin embargo> og <en cambio>. Skriver du <y> i hver setning, sett punktum og begynn på nytt med <además>." },
    { t: "<De ahí que> (derav følger at) er svært formelt og får konjunktiv: <De ahí que nadie lo sepa.> De andre i denne listen får vanlig form." }
  ],
  oppgave: grader([[BOP.par(4), BOP.b, B.fyll(BOB), BOG.sorter(2, 3), boRekke], [BOP.par(5), BOP.a, B.fyll(BOB), BOG.sorter(3, 2), boRekke, av(BOS)], [B.fylle(BOB, 2), BOG.sorter(3, 3), boRekke, boSist, av(BOS), BOO.bygg], [B.fylle(BOB, 3), BOG.hvilke, boSist, av(BOS), BOO.bygg, boRekke], [B.fylle(BOB, 4), boSist, av(BOS), BOO.skriv, BOO.skriv, B.rett(BOB)]]),
  rask: B.rask(BOB) });

/* ---------- Tone: formelt, uformelt og respekt ---------- */
const RGO = L(`Me gustaría saber si aún hay plazas libres. | formal
¿Queda sitio o qué? | informal
Estimada señora Ibáñez: | formal
¡Ey, tía! | informal
Le agradezco su rápida respuesta. | formal
Gracias por contestar tan rápido, crack. | informal
Quedo a la espera de sus noticias. | formal
Ya me dirás algo. | informal
¿Sería tan amable de enviarme el programa? | formal
Mándame el programa, porfa. | informal
Lamento comunicarle que no podré asistir. | formal
Al final no voy, lo siento. | informal
Adjunto mi currículum y una carta de presentación. | formal
Te paso mi currículum. | informal
Un cordial saludo, | formal
Un besito, | informal
Me dirijo a ustedes para solicitar información. | formal
Oye, una pregunta. | informal
¿Podría indicarme dónde está la secretaría? | formal
¿Dónde está la secretaría, sabes? | informal
Disculpe las molestias. | formal
Perdona el rollo. | informal
No estoy de acuerdo con su propuesta por dos motivos. | formal
Qué va, eso no mola nada. | informal`);
const rgListe = k => RGO.map(x => del(x)).filter(x => x[1] === k).map(x => x[0]).join(" ; ");
const RG = GR(gruppebank(`formelt | ${rgListe("formal")} || <Usted>, hele setninger og høflige former som <podría> og <le agradezco>.
uformelt | ${rgListe("informal")} || <Tú>, korte setninger og slang.`), { sorter: "Formelt eller uformelt?", hvilke: "Hvilke av disse er **#**?" }, "Se etter <le/su> eller <te/tu>, og etter slang som <porfa> og <mola>.");
const RGP = PAR(parbank(`Me gustaría solicitar información. = Oye, ¿me cuentas cómo va esto?
Le ruego que me disculpe. = Perdona, tío.
¿Podría repetirlo, por favor? = ¿Qué? No te he oído.
Le agradezco su ayuda. = ¡Gracias, eres genial!
No me será posible asistir. = No puedo ir.
Quedo a su disposición. = Si necesitas algo, dime.
¿Le importaría esperar un momento? = Espera un segundo, porfa.
Lamento el retraso. = Siento llegar tarde.
Estimado señor Cano: = ¡Hola, Pedro!
Atentamente, = Un abrazo,
Desearía presentar una queja. = Esto es una vergüenza, ¿eh?
Tengo el placer de invitarle. = ¿Te vienes?
Me pondré en contacto con usted. = Te llamo.
No dude en escribirme. = Escríbeme cuando quieras.
¿En qué puedo ayudarle? = ¿Qué te pasa?`.split("\n").map(x => x + " || Samme innhold, ulik tone.").join("\n")), { par: "Koble den formelle setningen med den uformelle.", a: "Hvordan sier man dette til en man ikke kjenner?", b: "Hvordan sier man dette til en venn?" }, "", "Hva er budskapet, når du ser bort fra tonen?");
const SLANG = PAR(parbank(`guay (España) = kult
majo (España) = hyggelig
currar (España) = å jobbe
chaval (España) = gutt
pasta (España) = penger
flipar (España) = bli helt satt ut
lío (España) = rot, trøbbel
chido (México) = kult
güey (México) = kompis || Bare mellom venner. Til en du ikke kjenner, er det uhøflig.
neta (México) = sannheten
chamba (México) = jobb
chévere (Colombia y Caribe) = kult
parcero (Colombia) = kompis
camello (Colombia) = jobb
laburo (Argentina) = jobb
pibe (Argentina) = gutt
bondi (Argentina) = buss
guita (Argentina) = penger`), { par: "Slang fra ulike land. Koble ordet med betydningen.", a: "Hvilket ord betyr dette?", b: "Hva betyr ordet i uformell tale?" }, "b", "Slang skifter fra land til land. I en søknad skal ingen av dem være med.");
const RGB = bank(`Estimado señor López: [Le|Te|Lo que] escribo para pedir información. | Kjære herr López, jeg skriver til Dem for å be om informasjon. | usted
[Quisiera|Quiero que|Queriendo] saber cuánto cuesta el curso. | Jeg ville gjerne vite hva kurset koster. | hof
¿[Podría|Puedes|Pudo] usted enviarme el formulario? | Kunne De sende meg skjemaet? | hof
Le agradecería que me [respondiera~|responde|respondería] antes del viernes. | Jeg ville vært takknemlig om De svarte før fredag. | hof
[Quedo|Queda|Quédate] a la espera de su respuesta. | Jeg ser fram til å høre fra Dem. | fast
Me dirijo a usted [para|por que|de] solicitar una beca. | Jeg henvender meg til Dem for å søke om stipend. | fast
[Adjunto|Junto|Ajusto] mi carta de motivación. | Jeg legger ved motivasjonsbrevet mitt. | fast
Disculpe, señora, ¿esta silla es [suya|tuya|mía de usted]? | Unnskyld, frue, er denne stolen Deres? | usted
Don Emilio, ¿[quiere|quieres|quiera] usted un café? | Don Emilio, vil De ha en kaffe? | usted | querer
Chicos, ¿[venís|viene|vengan] esta noche? (España) | Kommer dere i kveld, folkens? | tu | venir, vosotros
Señores pasajeros, [abróchense|abrochaos|abróchate] los cinturones. | Mine damer og herrer, fest setebeltene. | usted
Lamento [informarle|informarte|informar a él] de que el plazo ha terminado. | Jeg må dessverre meddele Dem at fristen er ute. | usted
Muchas gracias por [su|tu|vuestro] interés, señor Vidal. | Mange takk for interessen, herr Vidal. | usted
Abuela, ¿me [pasas|pasa usted que|pasaría que] la sal? | Bestemor, kan du sende meg saltet? | tu | pasar
Señora directora: le [pido|pides|pidas] disculpas por mi comportamiento. | Kjære rektor, jeg ber om unnskyldning for oppførselen min. | usted | pedir, yo
Reciba un [cordial|cordialmente|corazón] saludo, | Med vennlig hilsen | fast
No dude [en|a|que] ponerse en contacto conmigo. | Ta gjerne kontakt med meg. | fast
Che, ¿vos [tenés|tiene|tenéis] guita? (Argentina) | Du, har du penger? | tu | tener, vos`, {
  usted: "Til en man ikke kjenner: <usted> med <le, su> og verbet i <él>-form. Bland ikke med <tú>.",
  hof: "<Podría, quisiera> og <le agradecería que> + imperfekt konjunktiv demper det du ber om.",
  fast: "Dette er en fast vending i formelle brev. Lær den hel.",
  tu: "Til venner og familie: <tú>, i Spania <vosotros> i flertall, og <vos> i blant annet Argentina."
}, "Hvem snakker man til? Velg <tú> eller <usted>, og hold deg til det.");
const RGS = spm(`v Du skriver til rektor ved en skole i Salamanca. Hvordan begynner du? | <Estimada señora directora:> | <¡Hola, guapa!> | <Hey:> | <Querida mía:> || <Estimado/Estimada> er trygt. Etter hilsenen kommer det kolon på spansk.
v Hvilket tegn står etter åpningen i et spansk brev? | kolon | komma | utropstegn | ingenting || <Estimado señor Ruiz:> Komma er en vanlig feil, lånt fra engelsk og norsk.
v I Colombia sier noen <usted> også til venner og søsken. Hva forteller det? | At <usted> ikke alltid betyr avstand | At de er sinte på hverandre | At de snakker feil | At Colombia er mer formelt enn alle andre land || Bruken av <tú, usted> og <vos> varierer. Hør etter hva de andre gjør.
v En ekspeditør i Madrid sier <tú> til deg. Hva betyr det som regel? | Ingenting spesielt, <tú> er vanlig blant unge og i butikker i Spania | At hun er uhøflig | At dere kjenner hverandre | At hun vil ha drikkepenger || I Spania brukes <tú> mye. I mange land i Latin-Amerika er <usted> tryggere.
s I Latin-Amerika brukes <ustedes> også til venner. | V || <Vosotros> brukes i det meste av Spania. I Latin-Amerika sier man <ustedes> til alle.
s En søknad blir mer personlig med litt slang, som <mola> og <guay>. | F || Den blir bare uproff. Vær konkret i stedet: Hva har du gjort, og hva kan du?
V ¿Qué frase pide lo mismo de la forma más educada? | ¿Le importaría bajar un poco la música? | Baja la música. | ¿Bajas la música o qué? | La música está altísima. || <¿Le importaría …?> = Ville De ha noe imot å …
V Un cliente está enfadado. ¿Qué respuesta es la más adecuada? | Entiendo su malestar. Ahora mismo lo solucionamos. | Tranqui, tío, no es para tanto. | No es mi problema. | Cálmate ya. || Vis at du forstår, og si hva du gjør med det.
V ¿Qué despedida es adecuada para una carta al ayuntamiento? | Atentamente, | Besos, | ¡Chao! | Hasta luego, || <Atentamente> og <Un cordial saludo> passer alltid.
V ¿Qué frase mezcla «tú» y «usted»? | Le escribo para pedirte un favor. | Le escribo para pedirle un favor. | Te escribo para pedirte un favor. | Les escribo para pedirles un favor. || <Le … pedirte> blander. Velg én og hold deg til den.
V ¿Qué expresión es lenguaje de la calle? | Estoy sin blanca. | No tengo dinero. | No dispongo de recursos. | Carezco de medios económicos. || Alle betyr «jeg har ikke penger». <Estar sin blanca> er uformelt.
M Trykk på linjen som har feil tone i en jobbsøknad. | Estimada señora Rubio: / Me interesa mucho el puesto de monitora. / El verano pasado curré en un campamento, súper guay. / Quedo a su disposición para una entrevista. | 2 || Bedre: <El verano pasado trabajé en un campamento y aprendí mucho.>
M Trykk på linjen som har feil tone i en melding til en venn. | ¡Hola, Mateo! / ¿Qué tal el examen? / Le ruego que me comunique su resultado. / Un abrazo, Amina | 2 || Til en venn: <Cuéntame qué nota has sacado.>
R Ordena las partes de una carta formal. | Estimado señor Cruz: / Le escribo en relación con la oferta de trabajo publicada en su web. / Tengo experiencia con niños y hablo tres idiomas. / Quedo a la espera de su respuesta. / Atentamente, Camila Rojas || Hilsen, hvorfor du skriver, hva du kan, hva du ønsker, avslutning.
F ¿Qué frases puedes escribir a una profesora que no conoces? | ¿Podría darme más tiempo? ; Le agradezco su paciencia. ; Disculpe el retraso. | Dame más tiempo, porfa. ; Tía, lo siento. || <Podría, le, disculpe> er <usted>.
F ¿Qué palabras no van en un texto formal? | guay ; currar ; porfa | adjuntar ; solicitar ; lamentar || De tre første er slang.
G Completa el correo formal. | [Estimado|Querido|Hola] señor Fuentes: [Me dirijo|Me voy|Me hablo] a usted porque he visto su anuncio. [Me gustaría|Quiero que|Me gusta] trabajar en su hotel este verano. [Adjunto|Pego|Tengo] mi currículum. [Atentamente|Besitos|Chao], Jonas || Hver formel har sin faste plass.
G Completa el mensaje a una amiga. | ¡Hola, Lucía! ¿[Te|Le|Se] apetece ir al cine el jueves? [Dime|Dígame|Diga] algo pronto, que [tengo|tiene|tenga] que comprar las entradas. Un [beso|cordial|atento]. || <Tú> hele veien.
G Cambia el mensaje a «usted»: «Hola, Ana. Te escribo para saber si puedes ayudarme.» | Estimada señora Ana Ríos: [Le] escribo para saber si [puede=podría] ayudarme. || <Te> blir <le>, og <puedes> blir <puede> eller <podría>.
T Hazlo más educado con «podría»: «Señor, repita la pregunta.» | Señor, ¿podría repetir la pregunta? / Señor, ¿podría repetir la pregunta, por favor? / Señor, ¿podría usted repetir la pregunta? / Señor, ¿podría usted repetir la pregunta, por favor? / ¿Podría repetir la pregunta, señor? / ¿Podría repetir la pregunta, por favor, señor? || <Podría> + infinitiv gjør en ordre til et høflig spørsmål. || Gjør det høfligere. Begynn med <Señor, ¿podría …>.
T Hazlo más educado con «podría»: «Señora, hable más despacio.» | Señora, ¿podría hablar más despacio? / Señora, ¿podría hablar más despacio, por favor? / Señora, ¿podría usted hablar más despacio? / Señora, ¿podría usted hablar más despacio, por favor? / ¿Podría hablar más despacio, señora? / ¿Podría hablar más despacio, por favor, señora? || <Podría> + infinitiv gjør en ordre til et høflig spørsmål. || Gjør det høfligere. Begynn med <Señora, ¿podría …>.`);
const RGA = samtaler(`@ Lucía møter den nye rektoren i gangen.
LA DIRECTORA: Buenos días. Tú eres Lucía, ¿verdad?
LUCÍA: …
= Sí, buenos días. Encantada de conocerla. | Qué pasa, tía. | Sí, soy Lucía. ¿Y tú quién eres? || Hun kan si <tú> til deg, men du svarer høflig med <la> = Dem.
@ Jonas ringer et hotell i Cádiz.
RECEPCIÓN: Hotel Marina, buenas tardes. ¿En qué puedo ayudarle?
JONAS: …
= Buenas tardes. Quisiera reservar una habitación doble. | Dame una habitación. | Hola, guapa, ¿qué haces? || <Quisiera> er den vanlige, høflige måten å be om noe på.
@ Thiago får en melding fra en kompis i Rosario.
EL AMIGO: Che, ¿venís al partido?
THIAGO: …
= Dale, llevo unas empanadas. | Le agradezco la invitación. | No dude en llamarme. || Uformelt spørsmål, uformelt svar. <Dale> = greit, kjør på.
@ Camila har klaget på en vare.
LA VENDEDORA: Lo siento, sin el recibo no puedo hacer nada.
CAMILA: …
= Lo entiendo, pero ¿podría hablar con la encargada? | Eres una inútil. | Vale, tía, guay. || Man kan være bestemt og høflig samtidig.
@ Mateo er på jobbintervju.
LA JEFA: Cuénteme, ¿por qué le interesa este trabajo?
MATEO: …
= Me interesa porque me gusta tratar con la gente. | Pues por la lana, güey. | Porque mi mamá me obliga. || Ærlig er bra, men velg hva du sier først. <Lana> er penger på meksikansk slang.
@ Amina skal spørre en eldre mann på bussen.
EL SEÑOR: ¿Se baja usted en la próxima?
AMINA: …
= Sí. ¿Me deja pasar, por favor? | Sí, quita. | ¿Y a ti qué te importa? || <¿Me deja pasar?> er <usted>, slik han også snakker.
@ Lucía får ros av naboen, en pensjonert lærer.
EL VECINO: Enhorabuena por la nota, Lucía. Se lo merece.
LUCÍA: …
= Muchas gracias, don Emilio. Es usted muy amable. | Gracias, colega. | Ya lo sé. || <Don> + fornavn er høflig og varmt på én gang.
@ Andrés skriver til en lærer som er kort i tonen.
LA PROFESORA: Su trabajo llega con tres días de retraso.
ANDRÉS: …
= Tiene razón. Le pido disculpas. ¿Podría explicarle el motivo? | Ay, no seas así. | Pues vale. || Innrøm først, forklar etterpå.`);
ferd({ id: "es12-registro", kap: K3, navn: "Riktig tone", ikon: "✉", om: "Tú eller usted, slang eller søknadsspråk: samme innhold, ny tone.",
  forklar: () => [
    { t: "Den samme beskjeden kan være helt riktig til en venn og helt feil til en rektor. Ordene du velger, heter **register**:", f: tab([["Til en venn", "Til en du ikke kjenner"], ["<¿Me ayudas?>", "<¿Podría ayudarme?>"], ["<Perdona el retraso.>", "<Disculpe el retraso.>"], ["<Te paso la foto.>", "<Le adjunto la foto.>"]]) },
    { t: "Det viktigste valget er <tú> eller <usted>. <Usted> tar verbet i <él>-form og har <le, su>. Bland dem ikke:", f: feilrett([["Le escribo para pedirte ayuda.", "Le escribo para pedirle ayuda."]]) },
    { t: "I Spania sier folk fort <tú>. I mange land i Latin-Amerika er <usted> vanligere, og i Argentina heter det <vos>. Er du i tvil, begynn med <usted> og hør hva den andre gjør." },
    { t: "Et formelt brev har faste deler:", f: bokser([["hilsen", "<Estimada señora Rubio:>", "bla"], ["grunn", "<Le escribo para solicitar …>", "gronn"], ["ønske", "<Le agradecería que me respondiera.>", "gul"], ["slutt", "<Atentamente,>", "bla"]]) },
    { t: "Det som gjør en bønn høflig, er avstand i verbet: <quiero> → <quisiera>, <¿puede?> → <¿podría?> Du kjenner formene fra kondisjonalis og konjunktiv." },
    { t: "Slang er nyttig å **forstå**, men er lokalt og blir fort gammelt: <guay> i Spania, <chido> i Mexico, <chévere> i Colombia. Alle betyr «kult»." }
  ],
  oppgave: grader([[RG.sorter(2, 3), B.fyll(RGB), SLANG.b, replikk(RGA), av(RGS)], [RGP.par(4), B.fyll(RGB), RG.hvilke, SLANG.par(4), replikk(RGA), av(RGS)], [RGP.a, B.velg(RGB), av(RGS), B.fylle(RGB, 2), replikk(RGA), RGP.par(4)], [RGP.b, B.fylle(RGB, 3), av(RGS), B.skriv(RGB), RG.sorter(2, 5), SLANG.a], [B.rett(RGB), av(RGS), B.skriv(RGB), B.fylle(RGB, 4), RGP.a, B.rett(RGB)]]),
  rask: B.rask(RGB) });

/* ---------- Nøyaktighet: feilene nordmenn gjør ---------- */
const RNO = {
  prep: "Verbet bestemmer preposisjonen. Lær dem sammen: <soñar con, depender de, pensar en, casarse con>.",
  a: "Bestemte personer får <a>: <Veo a Ana.> Ting får det ikke: <Veo la casa.>",
  falsk: "Falske venner ligner, men betyr noe annet.",
  kj: "Ord på <-ma> fra gresk er ofte hankjønn: <el problema, el tema, el clima>. <La mano> og <la foto> er hunkjønn.",
  agua: "Ord som begynner på trykksterk <a>, får <el> i entall, men er hunkjønn: <el agua fría>.",
  orden: "Adjektivet står som regel etter substantivet: <una casa roja>.",
  buen: "<Bueno, malo, primero, tercero> mister <-o> foran hankjønnsord i entall: <un buen día>.",
  aks: "Aksenten skiller ord: <él/el, tú/tu, sí/si, más/mas, sé/se, qué/que>.",
  trykk: "Aksenten viser trykket: <hablo> (jeg snakker), <habló> (han snakket).",
  art: "Når noe gjelder generelt, har spansk artikkel: <La paciencia es importante. Me gustan los perros.>",
  uten: "Yrke etter <ser> står uten artikkel: <Soy estudiante.>",
  gustar: "Med <gustar> er det som blir likt, subjektet: <Me gustan las películas.>",
  muy: "<Muy> står foran adjektiv og adverb, <mucho> etter verb og foran substantiv.",
  por: "<Por> er årsak, vei og bytte. <Para> er mål, mottaker og frist.",
  gente: "<La gente> er entall på spansk: <La gente habla mucho.>",
  inf: "Etter preposisjon står infinitiv, aldri <-ndo>: <antes de salir>.",
  neg: "Står <nada, nadie, nunca> etter verbet, må <no> stå foran: <No vino nadie.>"
};
const NOB = bank(`Sueño [con|de|sobre] vivir junto al mar. | Jeg drømmer om å bo ved havet. | prep
Todo depende [del|en el|con el] tiempo que haga. | Alt kommer an på været. | prep
Mi hermana se casó [con|a|de] un panadero. | Søsteren min giftet seg med en baker. | prep
¿En qué estás pensando? —Pienso [en|a|sobre] las vacaciones. | Hva tenker du på? Jeg tenker på ferien. | prep
Me alegro [de|por que|sobre] verte. | Det er hyggelig å se deg. | prep
Llegamos [a|en|hacia en] Bogotá a medianoche. | Vi kom til Bogotá ved midnatt. | prep
Este verano voy [a|de|por a] Cádiz en tren. | I sommer drar jeg til Cádiz med tog. | prep
Busco [a|de|en] mi abuelo. ¿Lo ha visto usted? | Jeg leter etter bestefaren min. Har De sett ham? | a
¿Conoces [a|con|de] la nueva entrenadora? | Kjenner du den nye treneren? | a
Mi prima está [embarazada|avergonzada|vergonzosa]: el bebé nacerá en mayo. | Kusina mi er gravid: Babyen kommer i mai. | falsk
He [realizado|dado cuenta|asistido] tres proyectos este curso. | Jeg har gjennomført tre prosjekter i år. | falsk
De momento vivo con mis padres, pero [en realidad|actualmente|actual] quiero mudarme. | Foreløpig bor jeg hos foreldrene mine, men egentlig vil jeg flytte. | falsk
Nos dieron una mala [noticia|notas|notificada]. | Vi fikk en dårlig nyhet. | falsk
Es [un problema|una problema|uno problema] muy viejo. | Det er et veldig gammelt problem. | kj
[El clima|La clima|Lo clima] está cambiando. | Klimaet er i endring. | kj
Tiene [las manos frías|los manos fríos|las manos fríos]. | Hun er kald på hendene. | kj
El agua está demasiado [fría|frío|fríos]. | Vannet er altfor kaldt. | agua
Era un [buen|bueno|buena] hombre. | Han var en god mann. | buen
Hoy es el [tercer|tercero|tres] día de huelga. | I dag er den tredje streikedagen. | buen
No sé [qué|que|cuál que] hacer. | Jeg vet ikke hva jeg skal gjøre. | aks
[Él|El|Lo] no quiere venir. | Han vil ikke komme. | aks
Ayer [trabajó|trabajo|trabaja] hasta las once. | I går jobbet han til klokka elleve. | trykk | trabajar, él
[La libertad|Libertad|El libertad] no es gratis. | Frihet er ikke gratis. | art
Mi madre es [enfermera|una enfermera|la enfermera]. | Moren min er sykepleier. | uten
Me [encantan|encanto|encanta] las novelas policíacas. | Jeg elsker kriminalromaner. | gustar | encantar
La gente [cree|creen|creo] lo que lee. | Folk tror på det de leser. | gente | creer
Estoy [muy|mucho|mucha] cansada. | Jeg er veldig trøtt. | muy
Este verano he leído [mucho|muy|muchos]. | I sommer har jeg lest mye. | muy
Gracias [por|para|de] tu ayuda. | Takk for hjelpen. | por
El informe es [para|por|de] el lunes. | Rapporten skal være ferdig til mandag. | por
Antes de [salir|saliendo|salgo], apaga la luz. | Slå av lyset før du går. | inf | salir
[No vino|Vino|Vino no] nadie a la reunión. | Det kom ingen på møtet. | neg`, RNO, "Hvilken feil er lett å gjøre her: preposisjon, kjønn, aksent eller et falskt ord?");
const NOF = PAR(parbank(`embarazada = gravid || «Embarrassed» heter <avergonzado>.
actualmente = for tiden || «Actually» heter <en realidad>.
éxito = suksess || «Exit» heter <salida>.
largo = lang || «Large» heter <grande>.
carpeta = mappe || «Carpet» heter <alfombra>.
constipado = forkjølet || Slik brukes det i Spania. «Constipated» heter <estreñido>.
asistir = være til stede || «Assist» heter <ayudar>.
realizar = gjennomføre || «Realize» heter <darse cuenta>.
discutir = krangle || «Discuss» er ofte <hablar de> eller <debatir>.
molestar = plage, forstyrre || Har ikke den engelske betydningen.
sensible = følsom || «Sensible» på engelsk heter <sensato>.
pretender = ha til hensikt || «Pretend» heter <fingir>.
recordar = huske || «Record» heter <grabar>.
librería = bokhandel || «Library» heter <biblioteca>.
ropa = klær || «Rope» heter <cuerda>.
compromiso = forpliktelse || «Kompromiss» heter ofte <acuerdo>.
gracioso = morsom || «Gracious» heter <amable>.
delito = lovbrudd || «Delight» heter <placer>.
vaso = glass || «Vase» heter <jarrón>.
fábrica = fabrikk || «Fabric» heter <tela>. Her hjelper norsken.`), { par: "Ord som lurer deg. Koble ordet med det det faktisk betyr.", a: "Hvilket ord betyr dette?", b: "Hva betyr ordet egentlig?" }, "b", "Ikke stol på engelsken. Tenk på en setning der du har sett ordet.");
const NOV = GR(gruppebank(`de | depender ; acordarse ; enamorarse ; quejarse ; olvidarse ; despedirse || <Enamorarse de>: bli forelsket i.
en | pensar ; confiar ; insistir ; fijarse ; tardar ; creer || <Confiar en>: stole på.
con | soñar ; casarse ; contar ; encontrarse ; hablar por teléfono ; comparar || <Contar con>: regne med.
a | acostumbrarse ; negarse ; atreverse ; parecerse ; invitar ; ayudar || <Atreverse a>: tørre å.`), { sorter: "Hvilken preposisjon hører til verbet?", hvilke: "Hvilke verb tar **#**?" }, "Lag en kort setning med verbet, og hør hva som lyder kjent.");
const NOK = GR(gruppebank(`hankjønn (el) | problema ; tema ; sistema ; día ; mapa ; planeta ; clima ; idioma ; programa ; sofá || Ofte greske ord på <-ma>, og noen enkeltord.
hunkjønn (la) | mano ; foto ; moto ; noche ; costumbre ; imagen ; verdad ; canción ; serie ; leche || <-ción, -dad> og <-umbre> er hunkjønn. <Foto> og <moto> er kortformer av <fotografía> og <motocicleta>.`), { sorter: "Hankjønn eller hunkjønn?", hvilke: "Hvilke ord er **#**?" }, "Endingen kan lure deg. Tenk på <el problema> og <la mano>.");
const NOS = spm(`v Hva er galt med <Estoy excitado por el viaje>? | <Excitado> brukes mest seksuelt. Si <Tengo muchas ganas de viajar> eller <Estoy ilusionado> | <Por> skulle vært <para> | Det mangler aksent | Ingenting || <Ilusionado, con muchas ganas>: spent og glad.
v Du vil si at du er flau. Hva sier du? | <Qué vergüenza.> | <Estoy embarazada.> | <Estoy constipado.> | <Tengo éxito.> || <Embarazada> er gravid. Historien om den feilen finnes i alle spanskklasser.
v Hvorfor heter det <el agua>, men <las aguas>? | <El> brukes bare for å unngå to like a-lyder på rad | <Agua> er hankjønn i entall | <Aguas> er et annet ord | Det er et unntak fra Mexico || <La agua> ville gitt to trykksterke a-er. Adjektivet er fortsatt hunkjønn: <el agua fría>.
v Hvor mangler det en aksent? <¿Te gusta el te?> | <té> | <gustá> | <él> | <Té gusta> || <Té> = te, <te> = deg.
V ¿Qué frase está bien escrita? | Tú sabes que sí. | Tu sabes que sí. | Tú sabes que si. | Tú sabés qué si. || <Tú> = du, <sí> = ja.
V ¿Qué frase está bien escrita? | Mi primo habló con el director ayer. | Mi primo hablo con el director ayer. | Mi primo habló con él director ayer. | Mi primo hábló con el director ayer. || <Habló> = han snakket, <el> = artikkel.
V ¿Qué palabra está bien escrita? | exámenes | examenes | éxamenes | examénes || Trykket ligger på <xa>: i <examen> uten aksent, i <exámenes> med.
V ¿Qué palabra está bien escrita? | jóvenes | jovenes | jovénes | jovenés || <Joven> uten aksent, <jóvenes> med.
V ¿Qué palabra está bien escrita? | Noruega | noruega (el país) | Norruega | Noruéga || Land har stor bokstav. Språk og nasjonaliteter har liten: <noruego>.
V ¿Qué frase está bien escrita? | El martes estudio francés. | El Martes estudio Francés. | El martes estudio Francés. | El Martes estudio francés. || Dager, måneder og språk skrives med liten bokstav.
V ¿En qué pareja cambia el significado según el orden? | un viejo amigo / un amigo viejo | una mesa roja / una roja mesa | un coche nuevo y caro / un coche caro y nuevo | dos perros / perros dos || <Un viejo amigo>: en venn man har hatt lenge. <Un amigo viejo>: en venn som er gammel.
M Trykk på setningen som er feil. | Me gusta el café. / Me gustan los gatos. / Me gusta los gatos. / Me gusta bailar. | 2 || <Los gatos> er flertall: <Me gustan los gatos.>
M Trykk på setningen som er feil. | La gente es amable. / Mucha gente vino. / La gente son amables. / Hay gente en la calle. | 2 || <La gente> er entall.
M Trykk på setningen som er feil. | Tengo quince años. / Soy quince años. / Hoy cumplo quince años. / ¿Cuántos años tienes? | 1 || Alder: <tener>.
M Trykk på setningen som er feil. | Hace dos años que vivo aquí. / Vivo aquí desde hace dos años. / Vivo aquí para dos años. / Llevo dos años aquí. | 2 || «I to år» fram til nå: <desde hace, hace … que, llevar>.
M Trykk på setningen som er feil. | No quiero nada. / Quiero nada. / No he visto a nadie. / Nadie lo sabe. | 1 || <Nada> etter verbet krever <no>.
P Samme ord, med og uten aksent. | él = han / el = bestemt artikkel / sé = jeg vet / se = seg / más = mer / tu = din || Liten strek, ny mening.
P Hvor står adjektivet? | un gran hombre = en stor personlighet / un hombre grande = en stor mann / una pobre mujer = en stakkars kvinne / una mujer pobre = en fattig kvinne || Foran: en vurdering. Etter: en egenskap.
F ¿Qué frases están bien? | Es un problema serio. ; Hace mucho calor. ; Busco a mi hermana. | Es una problema seria. ; Hace muy calor. || <El problema>, <mucho calor> (substantiv) og <a> foran personer.
F ¿Qué frases están bien? | Soy estudiante. ; Voy a la playa. ; La vida es corta. | Tengo que tomar un decisión. ; Vida es corta. || Yrke uten artikkel, <ir a> og artikkel i generelle utsagn.
G Corrige la noticia: elige la forma buena. | [El|La] problema del agua es [grave|grava]. [La gente|Las gentes] [necesita|necesitan] soluciones, pero el ayuntamiento no ha dicho [nada|algo]. || <El problema, la gente necesita, no … nada>.
G Corrige el texto de Jonas: elige la forma buena. | [Soy|Estoy|Tengo] de Oslo y [tengo|soy|estoy] diecisiete años. [Me gustan|Me gusta|Gusto] los idiomas y sueño [con|de|sobre] trabajar en Chile. || <Ser de, tener … años, gustan los idiomas, soñar con>.
G Corrige el correo: elige la forma buena. | Gracias [por|para] la invitación. Llegaré [a|en] la estación [a|en] las ocho. Estoy [muy|mucho] contento [de|con que] volver a veros. || <Gracias por, llegar a, a las ocho, muy contento de>.
G Pon las palabras que faltan (preposiciones). | Mi abuela se enamoró [de] un marinero y se casó [con] él. Cada noche pensaba [en] el mar. || <Enamorarse de, casarse con, pensar en>.
G Escribe con o sin acento (él/el, tú/tu, sé/se, sí/si). | No [sé] si [él] va a venir. ¿[Tú] qué crees? || <Sé> = vet, <él> = han, <Tú> = du.
T Falta un acento. Escribe la frase correcta: «Mi hermano no esta en casa.» | Mi hermano no está en casa. || <Está> (er) og <esta> (denne). || Én aksent mangler. Skriv hele setningen.
T Falta un acento. Escribe la frase correcta: «¿Donde vive tu prima?» | ¿Dónde vive tu prima? || Spørreord har aksent. || Én aksent mangler. Skriv hele setningen.
T Falta un acento. Escribe la frase correcta: «Ayer comí más que tu.» | Ayer comí más que tú. || <Tú> = du. || Én aksent mangler. Skriv hele setningen.
T Falta un acento. Escribe la frase correcta: «El café es para el, no para mi madre.» | El café es para él, no para mi madre. || <Para él> = til ham. || Én aksent mangler. Skriv hele setningen.`);
// Språkvask: setninger slik nordmenn ofte skriver dem
const NOT = L(`Estoy interesado de la historia. | (Yo) estoy interesado en la historia. = (Yo) estoy interesado por la historia. = (A mí) me interesa la historia. | <Interesado en>.
Hay muchos gentes en la plaza. | Hay mucha gente en la plaza. | <Gente> er entall og hunkjønn.
Soy diecisiete años. | (Yo) tengo diecisiete años. | Alder: <tener>.
Me gusta mucho las películas mexicanas. | (A mí) me gustan mucho las películas mexicanas. | Det man liker, er subjektet: flertall, <gustan>.
Es más bueno que el otro. | Es mejor que el otro. | <Bueno> gradbøyes uregelmessig: <mejor>.
Voy al trabajo en pie. | (Yo) voy al trabajo a pie. = (Yo) voy a pie al trabajo. = (Yo) voy al trabajo andando. = (Yo) voy andando al trabajo. = (Yo) voy caminando al trabajo. = (Yo) voy al trabajo caminando. | <A pie>, men <en tren, en bici>.
Tengo que hacer una decisión. | (Yo) tengo que tomar una decisión. = Debo tomar una decisión. | Man tar beslutninger på spansk også: <tomar una decisión>.
Mi padre trabaja como un cocinero. | Mi padre trabaja como cocinero. = Mi padre trabaja de cocinero. = Mi padre es cocinero. | Yrke uten artikkel.
Quiero ir a España para aprender la español. | (Yo) quiero ir a España para aprender español. = (Yo) quiero ir a España para aprender el español. = (Yo) quiero ir a España a aprender español. | Språk er hankjønn og står ofte uten artikkel.
Yo veo mi amiga cada día. | (Yo) veo a mi amiga [cada día/todos los días]. | Bestemte personer får <a>.
Hace muy frío en Noruega. | Hace mucho frío en Noruega. = En Noruega hace mucho frío. | <Frío> er et substantiv her: <mucho>.
Estoy vegetariana. | (Yo) soy vegetariana. | Det er noe du er, ikke en tilstand.
No conozco nadie aquí. | No conozco a nadie aquí. = Aquí no conozco a nadie. = No conozco a ninguna persona aquí. | <Nadie> er en person og får <a>.
Después de comiendo, salimos. | Después de comer, salimos. = Salimos después de comer. | Infinitiv etter preposisjon.
El primero día fue difícil. | El primer día fue difícil. | <Primero> mister <-o> foran hankjønnsord.
Lleva una azul camisa. | (Ella) lleva una camisa azul. = (Ella) tiene una camisa azul. | Ha på seg: <llevar>. Fargen står etter.
He olvidado mi móvil. Es en casa. | He olvidado [mi/el] móvil. Está en casa. = (Me) he olvidado el móvil. Está en casa. = Se me ha olvidado el móvil. Está en casa. | Hvor noe er: <estar>.
Muchas personas piensa así. | Muchas personas piensan así. = Mucha gente piensa así. | <Personas> er flertall: <piensan>.
Este problema es muy común. Yo tengo la mismo. | Este problema es muy común. Yo tengo el mismo. = Este problema es muy común. Tengo el mismo. | <El problema> er hankjønn: <el mismo>.
Estoy buscando para un piso. | (Yo) estoy buscando (un) piso. = (Yo) busco (un) piso. | <Buscar> har preposisjonen innebygd: «lete etter».`).map(x => { const [f, s, h] = del(x); return { f, s: s.split(" = ").flatMap(utvid), h }; });
const noVask = (r, n) => { const x = r.av(NOT); return { ...TE(n > 3 ? "<Corrige la frase. Hay un error.>" : "Rett setningen. Det er én feil.", x.s, [{ t: `<${x.s[0]}>` }, { t: x.h }], { ...ES, start: x.f, hint: "Det er én feil i setningen. Se etter preposisjon, kjønn, entall og flertall, og valget mellom to verb." }) }; };
const noHvorfor = (r, n) => { const x = r.av(NOT); return V(`${n > 2 ? "<¿Cómo se corrige esta frase?>" : "Hva er rett?"}\n\n<✗ ${x.f}>`, x.s[0], NOFEIL[x.f], [{ t: `<${x.s[0]}>` }, { t: x.h }], { ...ES, hint: "Se på ordet som høres litt norsk ut." }); };
const NOFEIL = Object.fromEntries(L(`Estoy interesado de la historia. | Estoy interesado a la historia. | Soy interesado de la historia.
Hay muchos gentes en la plaza. | Hay muchas gente en la plaza. | Son mucha gente en la plaza.
Soy diecisiete años. | Estoy diecisiete años. | Hago diecisiete años viejo.
Me gusta mucho las películas mexicanas. | Gusto mucho las películas mexicanas. | Me gusto mucho las películas mexicanas.
Es más bueno que el otro. | Es más mejor que el otro. | Es mejor de el otro.
Voy al trabajo en pie. | Voy al trabajo con pies. | Voy al trabajo por pie.
Tengo que hacer una decisión. | Tengo que tomar un decisión. | Tengo que hacer decisión.
Mi padre trabaja como un cocinero. | Mi padre trabaja un cocinero. | Mi padre trabaja por cocinero.
Quiero ir a España para aprender la español. | Quiero ir en España para aprender español. | Quiero ir a España para aprendiendo español.
Yo veo mi amiga cada día. | Veo mi amiga todos los días. | Veo por mi amiga cada día.
Hace muy frío en Noruega. | Es muy frío en Noruega hoy. | Está mucho frío en Noruega.
Estoy vegetariana. | Estoy una vegetariana. | Hago vegetariana.
No conozco nadie aquí. | Conozco a nadie aquí. | No sé a nadie aquí.
Después de comiendo, salimos. | Después de comemos, salimos. | Después comiendo, salimos.
El primero día fue difícil. | El primera día fue difícil. | El uno día fue difícil.
Lleva una azul camisa. | Lleva una azula camisa. | Lleva un camisa azul.
He olvidado mi móvil. Es en casa. | He olvidado mi móvil. Hay en casa. | He olvidado mi móvil. Estar en casa.
Muchas personas piensa así. | Mucha personas piensan así. | Mucho personas piensan así.
Este problema es muy común. Yo tengo la mismo. | Este problema es muy común. Yo tengo la misma. | Este problema es muy común. Yo tengo mismo.
Estoy buscando para un piso. | Estoy buscando por un piso. | Estoy buscando a un piso.`).map(x => { const [f, ...g] = del(x); return [f, g]; }));
ferd({ id: "es12-noyaktig", kap: K3, navn: "Feilene nordmenn gjør", ikon: "✓", om: "Preposisjoner, falske venner, kjønn og aksenter. Siste vask før du leverer.",
  forklar: () => [
    { t: "Alle språk har sine typiske feil. Når du vet hvilke du gjør, kan du lete etter dem. Disse går igjen hos dem som har norsk som førstespråk:", f: tab([["Felle", "Feil", "Riktig"], ["preposisjon", "<soñar de>", "<soñar con>"], ["person uten <a>", "<Veo mi amiga.>", "<Veo a mi amiga.>"], ["kjønn", "<la problema>", "<el problema>"], ["entall", "<la gente son>", "<la gente es>"]]) },
    { t: "Lær **verb og preposisjon sammen**, som ett ord:", f: spalter([["de", "bla", ["<depender de>", "<enamorarse de>", "<acordarse de>"]], ["en", "gul", ["<pensar en>", "<confiar en>", "<tardar en>"]], ["con", "gronn", ["<soñar con>", "<casarse con>", "<contar con>"]], ["a", "rod", ["<atreverse a>", "<negarse a>", "<parecerse a>"]]]) },
    { t: "**Falske venner** ligner på engelsk, men betyr noe annet: <embarazada> er gravid, <éxito> er suksess, og <carpeta> er en mappe.", f: feilrett([["Estoy embarazada, dije tu nombre mal.", "Qué vergüenza, dije mal tu nombre."]]) },
    { t: "**Aksenten** er en del av ordet. Den skiller <él> fra <el>, <tú> fra <tu> og <habló> fra <hablo>.", f: linjer([["Él", ["habló", "bla", "snakket"], "ayer."], ["Yo", ["hablo", "rod", "snakker"], "hoy."]]) },
    { t: "Vask teksten i **fire runder**, én ting om gangen: 1) verbene: person og tid, 2) kjønn og tall, 3) preposisjonene, 4) aksenter og tegn. Leter du etter alt på én gang, finner du lite.", f: bokser([["1", "verb", "bla"], ["2", "kjønn og tall", "rod"], ["3", "preposisjoner", "gul"], ["4", "aksenter og ¿ ¡", "gronn"]]) }
  ],
  oppgave: grader([[NOK.sorter(2, 3), B.fyll(NOB), NOF.par(4), av(NOS), NOV.sorter(2, 3)], [NOF.par(5), NOV.sorter(3, 2), B.fyll(NOB), noHvorfor, av(NOS), B.velg(NOB)], [B.fylle(NOB, 2), noHvorfor, NOF.b, NOV.sorter(3, 3), av(NOS), noVask], [B.fylle(NOB, 3), noVask, NOK.sorter(2, 5), av(NOS), B.rett(NOB), NOV.hvilke], [noVask, B.rett(NOB), av(NOS), B.fylle(NOB, 4), noVask, NOF.a]]),
  rask: B.rask(NOB) });
}
