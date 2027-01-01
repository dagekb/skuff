/* Skolen: spansk, VG2. Konjunktiven i bruk, og tenkte situasjoner og fortid. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-12.js. */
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
const prat = (l, nb) => F.esDialog ? F.esDialog(l, nb ? { nb } : {}) : F.chat(l.map(([n, t]) => [n, t === "…" ? "…" : `{es:${t}}`]));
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
const snakk = tekst => { const l = L(tekst).map(x => { const [q, svar, betyr, s] = del(x); if (!s) throw new Error("Snakk: " + x); return { q, svar, betyr, s: s.split(" ; ") }; }); return skjul => (r, n) => { const x = r.av(vindu(l, n)); return { type: "snakk", sp: x.q, svar: x.svar, betyr: x.betyr, sjekk: x.s, ...(skjul ? { skjul: true } : {}), ...ES, losning: `<${x.svar}> (${x.betyr})`, hint: skjul ? "Si det først med dine egne ord. Se på eksempelet etterpå." : "Hør hele setningen først, og ta så ett ledd om gangen." }; }; };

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
const tidslinje = (l, { naa = 80, d = .3, lapp = "ahora" } = {}) => F.svg(440, 128, F.linje(10, 68, 430, 68, { pil: true }) + F.linje(20 + naa * 4, 54, 20 + naa * 4, 82, { b: 4 }) + F.tx(20 + naa * 4, 102, lapp, { s: 18 }) + l.map(([x, t, f, o, v], i) => { const X = 20 + x * 4, m = X + (v || 0) * 2; return A.inn((v ? `<line x1="${X}" y1="68" x2="${X + v * 4}" y2="68" stroke="${fv(f)}" stroke-width="9" stroke-linecap="round"/>` : `<circle cx="${X}" cy="68" r="8" fill="${fv(f)}"/>`) + F.tx(m, o === "under" ? 104 : 42, t, { s: 17, f: "ink", a: m > 340 ? "end" : m < 90 ? "start" : "middle" }), d + i * .7); }).join(""), { alt: "Tidslinje", maks: 520 });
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

/* ==================== Konjunktiven i bruk ==================== */
const K1 = "Konjunktiven i bruk";
/* ---------- Konjunktiv eller ikke ---------- */
const RRE = {
  onske: "Et ønske om at **noen andre** skal gjøre noe: <querer que, esperar que, preferir que, ojalá> + konjunktiv.",
  samme: "Er det samme person i begge ledd, brukes infinitiv uten <que>: <Quiero ir.> Ikke <Quiero que yo vaya>.",
  folelse: "Følelsen i hovedsetningen styrer: <me alegro de que, me molesta que, es una pena que> + konjunktiv, også når det er sant.",
  vurd: "En vurdering med <que>: <es importante que, es normal que, es mejor que> + konjunktiv.",
  gen: "Gjelder det folk flest, og ingen bestemt person, brukes infinitiv: <Es importante dormir.>",
  tvil: "Tvil og nektet tro: <dudar que, no creer que, es posible que, no es verdad que> + konjunktiv.",
  tror: "Den som sier <creo que, pienso que, me parece que>, påstår noe. Da brukes vanlig form (indikativ).",
  sikker: "Det er et faktum for den som snakker: <sé que, es verdad que, está claro que, es obvio que> + vanlig form.",
  quiza: "<Quizás> og <tal vez> foran verbet får oftest konjunktiv når man er usikker. Står de etter verbet, brukes vanlig form."
};
const REM = maler(`Quiero que {venir:su!} conmigo. | Jeg vil at {1} skal bli med meg. | onske | tu el vosotros ellos
Creo que {tener:pr!} razón. | Jeg tror {1} har rett. | tror | tu el vosotros ellos
Es importante que {dormir:su!} bien antes del examen. | Det er viktig at {1} sover godt før eksamen. | vurd
Sé que {decir:pr!} la verdad. | Jeg vet at {1} snakker sant. | sikker | tu el vosotros ellos
Espero que {poder:su!} descansar. | Jeg håper {1} får hvilt. | onske | tu el vosotros ellos | pr inf im
Me alegro de que {estar:su!} mejor. | Jeg er glad for at {1} har det bedre. | folelse | tu el vosotros ellos
No creo que {tener:su!} tiempo hoy. | Jeg tror ikke {1} har tid i dag. | tvil | tu el vosotros ellos
Es verdad que {trabajar:pr!} demasiado. | Det er sant at {1} jobber for mye. | sikker
Me molesta que {hablar:su!} tan alto. | Det irriterer meg at {1} snakker så høyt. | folelse | tu el vosotros ellos
Ojalá {llegar:su!} a tiempo. | Jeg håper inderlig at {1} kommer fram i tide. | onske | | pr inf fu
Es probable que {perder:su!} el tren. | Det er sannsynlig at {1} mister toget. | tvil
Está claro que {necesitar:pr!} ayuda. | Det er tydelig at {1} trenger hjelp. | sikker
Dudo que {saber:su!} la respuesta. | Jeg tviler på at {1} vet svaret. | tvil | tu el vosotros ellos
No es verdad que {querer:su!} dejar los estudios. | Det er ikke sant at {1} vil slutte på skolen. | tvil
Es una pena que no {conocer:su!} a mi abuela. | Det er synd at {1} ikke kjenner bestemoren min. | folelse | tu el vosotros ellos
Me parece que {pedir:pr!} demasiado. | Jeg synes {1} krever for mye. | tror | tu el vosotros ellos`, RRE, "Påstår hovedsetningen noe, eller viser den ønske, følelse eller tvil?");
const REB = bank(`Mi madre quiere que [llame|llamo|llamar] al dentista hoy. | Moren min vil at jeg skal ringe tannlegen i dag. | onske | llamar, yo
Quiero [aprender|que yo aprenda|que aprendo] a conducir. | Jeg vil lære å kjøre bil. | samme | aprender
Creo que el museo [está|esté|estar] cerrado los lunes. | Jeg tror museet er stengt på mandager. | tror | estar
Espero que no [llueva|llueve|llover] durante el concierto. | Jeg håper det ikke regner under konserten. | onske | llover
Es necesario [reservar|que reservar|reserve] con antelación. | Man må bestille på forhånd. | gen | reservar
Me preocupa que mi hermano [duerma|duerme|dormir] tan poco. | Det bekymrer meg at broren min sover så lite. | folelse | dormir
Es evidente que este piso [necesita|necesite|necesitar] una reforma. | Det er tydelig at denne leiligheten trenger oppussing. | sikker | necesitar
No me parece justo que siempre [friegue|friego|fregar] yo. | Jeg synes ikke det er rettferdig at det alltid er jeg som vasker opp. | vurd
Es posible que el avión [salga|sale|saldrá] con retraso. | Det er mulig at flyet går forsinket. | tvil | salir
Prefiero [quedarme|que me quede|me quedo] en casa esta noche. | Jeg vil heller bli hjemme i kveld. | samme
Supongo que ya [sabes|sepas|saber] la noticia. | Jeg antar at du alt har hørt nyheten. | tror | saber, tú
¡Qué raro que Camila no [conteste|contesta|contestar]! | Så rart at Camila ikke svarer! | folelse | contestar
Mateo no cree que la película [valga|vale|valer] la pena. | Mateo tror ikke filmen er verdt det. | tvil | valer
Te prometo que no [voy|vaya|ir] a contárselo a nadie. | Jeg lover at jeg ikke skal fortelle det til noen. | sikker | ir, yo
Es normal que [estés|estás|estar] nervioso antes de una entrevista. | Det er normalt at du er nervøs før et intervju. | vurd | estar, tú
Me da pena que [cierren|cierran|cerrar] la librería del barrio. | Jeg synes det er trist at de stenger bokhandelen i nabolaget. | folelse | cerrar, ellos
Ojalá [haya|hay|habrá] entradas para el sábado. | Jeg håper inderlig at det finnes billetter til lørdag. | onske | haber
Es mejor que [hables|hablas|hablar] con ella antes de decidir. | Det er best at du snakker med henne før du bestemmer deg. | vurd | hablar, tú
Mis padres prefieren que [vuelva|vuelvo|volver] en taxi. | Foreldrene mine vil helst at jeg tar taxi hjem. | onske | volver, yo
No es que no [quiera|quiero|querer] ir, es que no puedo. | Det er ikke det at jeg ikke vil, men jeg kan ikke. | tvil | querer, yo
Me gusta que la gente [sea|es|ser] puntual. | Jeg liker at folk er presise. | folelse | ser
Lo que está claro es que los alquileres [suben|suban|subir] cada año. | Det som er klart, er at husleiene går opp hvert år. | sikker | subir
Es imposible que lo [hagan|hacen|hacer] en una semana. | Det er umulig at de klarer det på en uke. | tvil | hacer, ellos
Me sorprende que nadie [proteste|protesta|protestar]. | Det overrasker meg at ingen protesterer. | folelse | protestar
Quizás [sea|es que|ser] demasiado tarde para cambiar de plan. | Kanskje det er for sent å endre planen. | quiza`, RRE, "Påstår hovedsetningen noe, eller viser den ønske, følelse eller tvil?");
const REG = GR(gruppebank(`konjunktiv | Quiero que ; Espero que ; No creo que ; Es posible que ; Me alegro de que ; Dudo que ; Es importante que ; Me molesta que ; Ojalá ; Es una pena que ; No es verdad que ; Me extraña que || Ønske, følelse, vurdering eller tvil.
vanlig form | Creo que ; Sé que ; Es verdad que ; Me parece que ; Está claro que ; Pienso que ; Supongo que ; Es obvio que ; Veo que ; Dicen que ; Te prometo que ; Resulta que || Noe blir påstått, fortalt eller sett.
infinitiv | Quiero ; Prefiero ; Es importante ; Me gustaría ; Es necesario ; Espero ; Me encanta ; Es mejor ; Necesito || Uten <que>, og med samme person eller folk flest.`), { sorter: "Hva slags verb kommer etter?", hvilke: "Hvilke av disse følges av **#**?" }, "Se etter <que> først. Spør så: Er dette en påstand?");
const RES = spm(`v Hva er forskjellen på <Quiero salir> og <Quiero que salgas>? | I den andre er det en annen som skal gå ut | Den første er høfligere | Den andre er i fortid | De betyr det samme || To ulike personer gir <que> + konjunktiv.
s Etter <creo que> kommer alltid konjunktiv, fordi man ikke er helt sikker. | F || På spansk er <creo que> en påstand. Det er <no creo que> som gir konjunktiv.
v Hvorfor står det konjunktiv i <Me alegro de que estés aquí>, når du faktisk er her? | Hovedsetningen uttrykker en følelse | Det er ikke sikkert at du er her | <estar> er uregelrett | Setningen handler om framtid || Konjunktiv betyr ikke «usant». Følelsen i hovedsetningen styrer formen.
v Hvilken setning betyr «Jeg håper jeg består»? | <Espero aprobar.> | <Espero que apruebas.> | <Espero que yo aprobar.> | <Espero apruebo.> || Samme person: <espero> + infinitiv.
v Hvilken setning betyr «Jeg håper du består»? | <Espero que apruebes.> | <Espero aprobar.> | <Espero que apruebas.> | <Espero aprobarte.> || To personer: <espero que> + konjunktiv.
M Trykk på setningen som er feil. | Creo que es tarde. / No creo que sea tarde. / Creo que sea tarde. / Sé que es tarde. | 2 || <Creo que> + vanlig form: <Creo que es tarde.>
M Trykk på setningen som er feil. | Quiero que vienes. / Quiero venir. / Espero que vengas. / Sé que vienes. | 0 || <Quiero que vengas.>
M Trykk på setningen som er feil. | Es importante comer bien. / Es importante que comas bien. / Es importante que comer bien. / Es verdad que comes bien. | 2 || Enten <que> + konjunktiv, eller infinitiv uten <que>.
V ¿Cómo sigue la frase? «Me molesta que…» | la gente hable en el cine. | la gente habla en el cine. | hablar la gente en el cine. | la gente hablará en el cine. || <Me molesta que> + konjunktiv.
V ¿Cómo sigue la frase? «Es obvio que…» | no están preparados. | no estén preparados. | no estar preparados. | no estuvieran preparados. || <Es obvio que> er en påstand: vanlig form.
F ¿Qué frases llevan subjuntivo? | Ojalá tengas suerte. ; No pienso que sea fácil. ; Es raro que no escriba. | Sé que tienes suerte. ; Pienso que es fácil. ; Veo que no escribe. || <Tengas, sea, escriba> er konjunktiv.
F ¿Qué frases son correctas? | Me alegro de verte. ; Me alegro de que vengas. | Me alegro de que vienes. ; Me alegro de que verte. || Samme person: infinitiv. Ulike personer: <que> + konjunktiv.
C Påstand, eller ønske, følelse og tvil? | påstand: Es cierto que está enfermo. ; Me han dicho que está enfermo. ; Resulta que está enfermo. / ønske, følelse, tvil: Es posible que esté enfermo. ; Siento que esté enfermo. ; Temo que esté enfermo. || <Siento que> + konjunktiv betyr «det er leit at».
v <Siento que esté enfermo.> Hva betyr <siento> her? | Det er leit at | Jeg hører at | Jeg sitter mens | Jeg er sikker på at || Med konjunktiv betyr <siento que> «jeg er lei for at». Med vanlig form kan det bety «jeg merker at».
V —¿Vendrá Lucía? —… | Quizás venga más tarde. | Quizás que venga más tarde. | Quizás venir más tarde. | Quizás de venir más tarde. || <Quizás> trenger ikke <que>.
G Completa el mensaje. | Hola, Camila: Creo que [tienes|tengas|tener] razón. Es mejor que no [vayamos|vamos|ir] a la playa, porque es posible que [llueva|llueve|llover]. ¿Quieres [ir|que vas|vayas] al cine? Un beso, Andrés. || <Creo que tienes, es mejor que no vayamos, es posible que llueva, ¿quieres ir?>
G Completa el correo. | Estimada profesora: Siento que no [pueda|puedo|podré] entregar el trabajo hoy. Sé que el plazo [termina|termine|terminar] a las doce, pero espero que [entienda|entiende|entender] la situación. || <Siento que … pueda, sé que … termina, espero que entienda>.
G Completa el comentario. | Me parece que el autor [exagera|exagere|exagerar]. Es cierto que los jóvenes [pasan|pasen|pasar] muchas horas delante de la pantalla, pero no creo que eso [sea|es|ser] el fin del mundo. || <Me parece que exagera, es cierto que pasan, no creo que sea>.
G Escribe los verbos (ser, tener, estar). | No creo que [sea] verdad. Estoy segura de que Raúl [tiene] una explicación. Me alegro de que todos [estén] bien. || <No creo que sea, estoy segura de que tiene, me alegro de que estén>.
G Escribe los verbos (venir, poder, hacer). | Dicen que mañana [vienen] los técnicos. Ojalá [puedan] arreglarlo, porque me molesta que [haga] tanto frío en clase. || <Dicen que vienen, ojalá puedan, me molesta que haga>.`);
const REO = OV(obank(`Jeg vil at du kommer. | Quiero que vengas (tú). | vienes/venir
Jeg tror det er sant. | (Yo) [creo/pienso] que es [verdad/cierto]. | sea/está
Jeg tror ikke det er sant. | (Yo) no [creo/pienso] que sea [verdad/cierto]. = Creo que no es [verdad/cierto]. | es/está
Jeg håper dere har det bra. | (Yo) espero que estéis bien. = (Yo) espero que estén bien. = (Yo) espero que [os/les] vaya bien. | estáis/seáis
Det er viktig å lytte. | Es importante escuchar. | que/escuche
Det er viktig at vi lytter. | Es importante que escuchemos. = Es importante que nosotros escuchemos. | escuchamos/escuchar
Jeg er glad for at du er her. | Me alegro de que estés aquí. = Me alegra que estés aquí. = Estoy [contento/contenta/feliz] de que estés aquí. | estás/eres
Det er mulig at de ikke vet det. | Es posible que no lo sepan. = Puede (ser) que no lo sepan. = Es posible que (ellos) no lo sepan. | saben/la
Jeg tviler på at han kommer. | (Yo) dudo (de) que (él) venga. = (Yo) dudo (de) que (él) vaya a venir. | viene/venir
Det er synd at du ikke kan komme. | Es una pena que no puedas venir. = Es una lástima que no puedas venir. = [Qué pena/Qué lástima] que no puedas venir. | puedes/poder
Jeg vet at hun har rett. | (Yo) sé que (ella) tiene razón. | tenga/está
Foreldrene mine vil at jeg skal studere. | Mis padres quieren que (yo) estudie. = Mis padres quieren que (yo) estudie más. | estudio/estudiar
Det overrasker meg at ingen svarer. | Me sorprende que nadie [conteste/responda]. = Me extraña que nadie [conteste/responda]. | contesta/alguien`));
ferd({ id: "es12-repaso", kap: K1, navn: "Konjunktiv eller ikke", ikon: "¿sub?", om: "Ønske, følelse, tvil eller påstand: finn ut hva hovedsetningen gjør.",
  forklar: () => [
    { t: "Konjunktiven står nesten alltid i en leddsetning etter <que>. Du trenger ikke lure på om innholdet er sant. Spør heller: **Hva gjør hovedsetningen?**", f: spalter([["Påstår", "bla", ["<Creo que …>", "<Sé que …>", "<Es verdad que …>", "→ vanlig form"]], ["Ønsker, føler, tviler", "rod", ["<Quiero que …>", "<Me alegro de que …>", "<No creo que …>", "→ konjunktiv"]]]) },
    { t: "Samme innhold, to hovedsetninger:", f: linjer([[["Sé que", "bla", "påstand"], "Ana", ["tiene", "bla"], "razón."], [["Dudo que", "rod", "tvil"], "Ana", ["tenga", "rod"], "razón."]]) },
    { t: "Er det **samme person** som vil og gjør, trenger du verken <que> eller konjunktiv. Det er som på norsk: «Jeg vil dra», men «Jeg vil at du skal dra».", f: linjer([["Quiero", ["ir", "gronn", "samme person"], "."], ["Quiero", ["que vayas", "rod", "en annen"], "."]]) },
    { t: "En nektelse kan snu alt: <Creo que es fácil.> → <No creo que sea fácil.> Omvendt blir tvil til sikkerhet: <No dudo que es verdad> og <No dudo que sea verdad> brukes begge." },
    { t: "Tre feil som går igjen i norske stiler:", f: feilrett([["Quiero que tú vienes.", "Quiero que vengas."], ["Creo que sea difícil.", "Creo que es difícil."], ["Es importante que dormir.", "Es importante dormir."]]) }
  ],
  oppgave: grader([[M.fyll(REM), REG.sorter(2, 3), av(RES), B.fyll(REB)], [M.fyll(REM), M.velg(REM), REG.sorter(2, 4), av(RES), B.fyll(REB)], [M.skriv(REM), M.fyll(REM), B.velg(REB), av(RES), REG.sorter(3, 2), REO.bygg], [M.skriv(REM), M.rett(REM), B.skriv(REB), av(RES), REO.bygg, B.fylle(REB, 3)], [M.rett(REM), B.skriv(REB), av(RES), REO.skriv, REO.skriv, B.rett(REB), M.skriv(REM)]]),
  rask: M.rask(REM) });

/* ---------- Cuando: framtid, vane og fortid ---------- */
const RCU = {
  fram: "Det har ikke skjedd ennå: <cuando, en cuanto, hasta que, el día que> + konjunktiv. Hovedsetningen står i futuro, <ir a> eller imperativ.",
  vane: "Det skjer som regel, hver gang: <cuando, siempre que, cada vez que> + vanlig nåtid.",
  fortid: "Det har skjedd: <cuando, en cuanto, hasta que> + vanlig fortid.",
  antes: "<Antes de que> får alltid konjunktiv, også om vaner. Er det samme person, brukes <antes de> + infinitiv.",
  mientras: "<Mientras> + konjunktiv betyr «så lenge» (en betingelse). <Mientras> + vanlig form betyr «mens».",
  spor: "<¿Cuándo?> med aksent er et spørreord, også i <no sé cuándo …>. Da brukes vanlig form, gjerne futuro.",
  inf: "Samme person: <antes de, después de, hasta> + infinitiv uten <que>."
};
const CUM = maler(`Cuando {llegar:su!} a casa, {cenar:fu!}. | Når {1} kommer hjem, skal {1} spise middag. | fram
Cuando {tener:pr!} tiempo, siempre {leer:pr!} el periódico. | Når {1} har tid, leser {1} alltid avisen. | vane
En cuanto {terminar:su!} el examen, {ir:fu!} a la playa. | Så snart {1} er ferdig med eksamen, skal {1} på stranda. | fram
Cuando {llegar:in!} a casa, no había nadie. | Da {1} kom hjem, var det ingen der. | fortid
No {salir:fu!} hasta que {acabar:su!} el trabajo. | {1} skal ikke gå ut før {1} er ferdig med arbeidet. | fram
Cada vez que {S1} {cocinar:pr!}, salta la alarma. | Hver gang {1} lager mat, går alarmen. | vane
Cuando {vivir:im!} en Lima, {comer:im!} pescado todas las semanas. | Da {1} bodde i Lima, spiste {1} fisk hver uke. | fortid
{S1} {esperar:fu!} hasta que {S2} {volver:su:2!}. | {1} skal vente til {2} kommer tilbake. | fram
Siempre que {viajar:pr!}, {traer:pr!} queso a casa. | Hver gang {1} reiser, tar {1} med seg ost hjem. | vane
Antes de que {S2} {llegar:su:2!}, {S1} {recoger:fu!} el salón. | Før {2} kommer, skal {1} rydde stua. | antes
El día que {tener:su!} dinero, {comprar:fu!} un barco. | Den dagen {1} får penger, skal {1} kjøpe en båt. | fram
Mientras {vivir:su!} aquí, {pagar:fu!} una parte del alquiler. | Så lenge {1} bor her, skal {1} betale en del av leia. | mientras | | fu inf im
Cuando {S2} {saber:su:2!} la verdad, {S1} {dormir:fu!} mejor. | Når {2} får vite sannheten, kommer {1} til å sove bedre. | fram
En cuanto {oír:in!} la noticia, {llamar:in!} a la policía. | Så snart {1} hørte nyheten, ringte {1} politiet. | fortid
Cuando {cumplir:su!} dieciocho años, {poder:fu!} votar. | Når {1} fyller atten, kan {1} stemme. | fram | yo tu el nosotros vosotros ellos`, RCU, "Har det skjedd, skjer det hver gang, eller ligger det fram i tid?");
const CUB = bank(`Te aviso cuando [llegue|llego|llegar] el paquete. | Jeg sier fra når pakken kommer. | fram | llegar
Cuando [hace|haga|hacer] calor, dormimos con la ventana abierta. | Når det er varmt, sover vi med åpent vindu. | vane | hacer
Cuando [era|sea|ser] pequeña, Camila quería ser astronauta. | Da hun var liten, ville Camila bli astronaut. | fortid | ser
No firmes nada hasta que lo [leas|lees|leer] todo. | Ikke skriv under på noe før du har lest alt. | fram | leer, tú
Nos quedamos en el bar hasta que nos [echaron|echen|echar]. | Vi ble på baren til de kastet oss ut. | fortid
Avísame en cuanto [puedas|puedes|poder]. | Si fra så snart du kan. | fram | poder, tú
Lávate las manos antes de [comer|que comes|comas]. | Vask hendene før du spiser. | inf | comer
Vámonos antes de que [empiece|empieza|empezar] a llover. | La oss dra før det begynner å regne. | antes | empezar
No sé cuándo [volverá|vuelva|volver] mi hermana. | Jeg vet ikke når søsteren min kommer tilbake. | spor | volver | vuelve
Cuando [seas|eres|ser] mayor, lo entenderás. | Når du blir stor, vil du forstå det. | fram | ser, tú
Cuando [estoy|esté|estar] nervioso, hablo demasiado rápido. | Når jeg er nervøs, snakker jeg for fort. | vane | estar, yo
En cuanto Jonas [abrió|abra|abrir] la puerta, el gato se escapó. | Så snart Jonas åpnet døra, stakk katten av. | fortid | abrir
Puedes usar mi coche mientras no [fumes|fumas|fumar] dentro. | Du kan bruke bilen min så lenge du ikke røyker i den. | mientras
Mientras tú [pones|pongas|poner] la mesa, yo termino la ensalada. | Mens du dekker bordet, gjør jeg ferdig salaten. | mientras | poner
¿Qué vas a hacer cuando [termines|terminas|terminar] el bachillerato? | Hva skal du gjøre når du er ferdig med videregående? | fram | terminar, tú
Después de [cenar|cenando|cenamos], salimos a dar un paseo. | Etter middagen går vi en tur. | inf
Salimos siempre antes de que [salga|sale|salir] el sol. | Vi drar alltid før sola står opp. | antes | salir
Cuando Lucía [se enfada|se enfade|enfadarse], no dice nada en toda la tarde. | Når Lucía blir sint, sier hun ikke et ord hele ettermiddagen. | vane | enfadarse
Dale este sobre a Thiago cuando lo [veas|ves|ver]. | Gi Thiago denne konvolutten når du ser ham. | fram | ver, tú
No pararemos hasta que nos [escuchen|escuchan|escuchar]. | Vi gir oss ikke før de hører på oss. | fram | escuchar, ellos
Cuando me [jubile|jubilo|jubilar], viviré cerca del mar. | Når jeg blir pensjonist, skal jeg bo nær havet. | fram
El perro ladra cada vez que alguien [sube|suba|subir] la escalera. | Hunden bjeffer hver gang noen går opp trappa. | vane | subir
Me pregunto cuándo [sabremos|sepamos|saber] el resultado. | Jeg lurer på når vi får vite resultatet. | spor | saber, nosotros
Quiero terminar esto antes de que [cierren|cierran|cerrar] la biblioteca. | Jeg vil bli ferdig med dette før de stenger biblioteket. | antes | cerrar, ellos
Hablaremos cuando te [hayas|has|haber] calmado. | Vi snakkes når du har roet deg. | fram
No dejó de protestar hasta que le [devolvieron|devuelvan|devolver] el dinero. | Hun sluttet ikke å klage før hun fikk pengene tilbake. | fortid | devolver, ellos`, RCU, "Har det skjedd, skjer det hver gang, eller ligger det fram i tid?");
const CUS = spm(`v <Cuando llegue Ana, comemos.> Har Ana kommet? | Nei, vi venter på henne | Ja, hun kom nettopp | Ja, hun kommer alltid til samme tid | Det sier setningen ikke noe om || Konjunktiv: Det har ikke skjedd ennå.
v <Cuando llega Ana, comemos.> Hva betyr det? | Vi spiser hver gang Ana kommer | Vi spiste da Ana kom | Vi skal spise hvis Ana kommer i dag | Vi spiser selv om Ana ikke kommer || Vanlig nåtid: det er slik det pleier å være.
v <Cuando llegó Ana, comimos.> Hva betyr det? | Vi spiste da Ana hadde kommet | Vi spiser hver gang Ana kommer | Vi skal spise når Ana kommer | Ana kom mens vi spiste || Fortid i begge ledd: Ana kom, og så spiste vi.
s På norsk bruker vi «når» både om vane og framtid. Spansk skiller de to. | V || <Cuando vengo> (pleier) og <cuando venga> (ikke ennå).
V ¿Qué frase habla del futuro? | Cuando salga, te llamo. | Cuando salgo, te llamo. | Cuando salí, te llamé. | Cuando salía, te llamaba. || <Salga> er konjunktiv. <Te llamo> er nåtid, men handler om framtida her.
V ¿Qué frase habla de una costumbre? | Cuando voy al cine, compro palomitas. | Cuando vaya al cine, compraré palomitas. | Cuando fui al cine, compré palomitas. | Cuando vaya al cine, compra palomitas. || <Costumbre> = vane. Nåtid i begge ledd.
V —¿Cuándo me devuelves el libro? —… | En cuanto lo termine. | En cuanto lo termino. | En cuanto lo terminaré. | En cuanto lo terminar. || Hun er ikke ferdig ennå: konjunktiv.
V —¿Cuándo supiste la noticia? —… | Cuando me llamó mi madre. | Cuando me llame mi madre. | Cuando me llamará mi madre. | Cuando me llamara mi madre. || Det har skjedd: vanlig fortid.
M Trykk på setningen som er feil. | Cuando tengo sed, bebo agua. / Cuando tenga sed, beberé agua. / Cuando tendré sed, beberé agua. / Cuando tenía sed, bebía agua. | 2 || Aldri futuro etter <cuando> når det betyr «når» i en leddsetning: <Cuando tenga sed …>
M Trykk på setningen som er feil. | Antes de salir, apaga la luz. / Antes de que salgas, apaga la luz. / Antes de que sales, apaga la luz. / Después de salir, cierra la puerta. | 2 || <Antes de que> + konjunktiv.
F ¿En qué frases no ha pasado todavía? | Espera hasta que te avise. ; En cuanto pueda, voy. ; El día que gane, lo celebramos. | Esperé hasta que me avisó. ; En cuanto pudo, vino. || <Avise, pueda, gane> er konjunktiv: Det har ikke skjedd ennå.
C Når skjer det? | har skjedd: Cuando me vio, sonrió. ; Hasta que llegó, no comimos. / pleier å skje: Cuando me ve, sonríe. ; Cada vez que llueve, se inunda. / ikke ennå: Cuando me vea, se reirá. ; Cuando llueva, estaremos dentro. || Fortid, nåtid og konjunktiv viser hver sin tid.
C Hvilken form kommer etter? | konjunktiv: antes de que ; para que / infinitiv: antes de ; después de ; hasta (samme person) / futuro eller nåtid: no sé cuándo ; me pregunto cuándo || <Cuándo> med aksent er et spørreord.
G Completa el plan de Amina. | Cuando [termine|termino|terminaré] el curso, trabajaré dos meses. En cuanto [tenga|tengo|tendré] dinero, me compraré un billete a Colombia. Camila me recogerá cuando [llegue|llego|llegaré] al aeropuerto. || Alt ligger fram i tid: konjunktiv etter <cuando> og <en cuanto>.
G Completa la rutina de Thiago. | Cuando [suena|suene|sonará] el despertador, Thiago lo apaga y sigue durmiendo. Cuando su madre [entra|entre|entrará], se levanta. Mañana, cuando [suene|suena|sonará], su madre no estará en casa. || De to første er vaner. Den siste ligger fram i tid.
G Completa la historia. | Cuando [salimos|salgamos|saldremos] del hotel, llovía. Esperamos en la puerta hasta que [paró|pare|parará]. «Cuando [lleguemos|llegamos|llegaremos] al museo, va a estar cerrado», dijo Nuria. || Det som er fortalt, står i fortid. Det Nuria sier om framtida, får konjunktiv.
G Escribe los verbos (llegar, terminar, querer). | Cuando [llegue] el verano, descansaremos. Hasta que no [termine] el curso, no hay vacaciones. Después, cada uno hará lo que [quiera]. || <Cuando llegue el verano, hasta que no termine el curso, lo que quiera>.`);
const CUO = OV(obank(`Ring meg når du kommer hjem. | Llámame cuando llegues a casa. | llegas/llegar
Når jeg har tid, leser jeg. (en vane) | Cuando tengo tiempo, leo. | tenga/leer
Når jeg får tid, skal jeg lese den. (<el libro>) | Cuando tenga tiempo, lo leeré. = Cuando tenga tiempo, voy a leerlo. = Cuando tenga tiempo, lo voy a leer. = Cuando tenga tiempo, lo leo. | tengo/la
Så snart jeg vet det, sier jeg det til deg. (<saber, decir>) | En cuanto lo sepa, te lo digo. = En cuanto lo sepa, te lo diré. = En cuanto lo sepa, te lo voy a decir. = En cuanto lo sepa, voy a decírtelo. = Tan pronto como lo sepa, te lo diré. = Tan pronto como lo sepa, te lo digo. | sé/la
Vent til jeg er ferdig. (<esperar, terminar>; <tú>) | Espera (a) que termine. = Espera hasta que termine. = Espera hasta que [acabe/haya terminado/haya acabado]. = Espérame hasta que [termine/acabe]. = [Espera/Espérate] a que [termine/acabe]. | termino/antes
La oss gå før det regner. | Vámonos antes de que llueva. = Vamos antes de que llueva. = Salgamos antes de que llueva. = [Vámonos/Vamos/Salgamos] antes de que empiece a llover. = Vayámonos antes de que llueva. | llueve/llover
Jeg vet ikke når hun kommer. (<venir>) | No sé cuándo (ella) [viene/vendrá]. = No sé cuándo va a venir (ella). = No sé cuándo [viene/vendrá] ella. | venga/cuando
Da jeg bodde i Spania, spiste jeg middag klokka ti. | Cuando vivía en España, cenaba a las diez. | viva/viví
Når du blir atten, kan du stemme. (<cumplir, votar>) | Cuando cumplas dieciocho años, podrás votar. = Cuando cumplas dieciocho, podrás votar. = Cuando cumplas dieciocho años, puedes votar. = Cuando cumplas dieciocho, puedes votar. = Cuando cumplas dieciocho años, vas a poder votar. | cumples/eres
Jeg skal ikke dra før du svarer. (<irse, contestar>) | No me iré hasta que contestes. = No me voy hasta que contestes. = No me voy a ir hasta que contestes. = No me iré hasta que me contestes. = No me voy hasta que me contestes. = No voy a irme hasta que (me) contestes. = No me voy a ir hasta que me contestes. | contestas/antes`));
ferd({ id: "es12-cuando", kap: K1, navn: "Når det skjer: cuando", ikon: "⏳", om: "Vane, fortid eller framtid: verbet etter cuando viser hvilken av dem det er.",
  forklar: () => [
    { t: "«Når jeg kommer hjem, ringer jeg deg.» Pleier du å gjøre det, eller lover du noe for i kveld? På norsk må vi gjette. På spansk ser du det på verbet:", f: linjer([["Cuando", ["llego", "bla", "pleier"], "a casa, te llamo."], ["Cuando", ["llegue", "rod", "ikke ennå"], "a casa, te llamo."], ["Cuando", ["llegué", "gronn", "har skjedd"], "a casa, te llamé."]]) },
    { t: "Regelen er den samme for <en cuanto> (så snart), <hasta que> (til), <después de que> og <el día que>. Er det **ikke skjedd ennå**, kommer konjunktiven.", f: tab([["Uttrykk", "Har skjedd", "Ikke ennå"], ["<en cuanto>", "<En cuanto llamó, salí.>", "<En cuanto llame, saldré.>"], ["<hasta que>", "<Esperé hasta que vino.>", "<Esperaré hasta que venga.>"]]) },
    { t: "Ett uttrykk tar aldri hensyn til tid: <antes de que> får **alltid** konjunktiv. Før noe skjer, er det jo ikke skjedd.", f: linjer([["Siempre salimos", ["antes de que", "rod"], ["salga", "rod"], "el sol."]]) },
    { t: "Er det samme person i begge ledd, er det enklere å bruke infinitiv: <Lávate las manos antes de comer.> <Después de cenar, damos un paseo.>" },
    { t: "Aldri futuro rett etter <cuando> i slike setninger. Spørreordet <cuándo> (med aksent) er noe annet: <No sé cuándo vendrá.>", f: feilrett([["Cuando tendré dinero, viajaré.", "Cuando tenga dinero, viajaré."], ["Cuando seré mayor …", "Cuando sea mayor …"]]) }
  ],
  oppgave: grader([[M.fyll(CUM), av(CUS), B.fyll(CUB), B.fyll(CUB)], [M.fyll(CUM), B.fyll(CUB), av(CUS), M.velg(CUM)], [M.fyll(CUM), M.skriv(CUM), B.velg(CUB), av(CUS), CUO.bygg, B.fylle(CUB, 2)], [M.skriv(CUM), B.skriv(CUB), M.rett(CUM), av(CUS), CUO.bygg, B.fylle(CUB, 3)], [M.skriv(CUM), B.rett(CUB), CUO.skriv, av(CUS), B.skriv(CUB), CUO.skriv]]),
  rask: M.rask(CUM) });

/* ---------- Hensikt, betingelse og innvending ---------- */
const RHE = {
  para: "<Para que> + konjunktiv når to ulike personer er med: den ene gjør noe for at den andre skal …",
  parainf: "Samme person: <para> + infinitiv.",
  sin: "<Sin que> + konjunktiv: uten at noen andre … Samme person: <sin> + infinitiv.",
  antes: "<Antes de que> får alltid konjunktiv.",
  menos: "<A menos que> (med mindre) får alltid konjunktiv.",
  con: "<Con tal de que> og <siempre que> (på betingelse av at) får konjunktiv.",
  caso: "<En caso de que> (i tilfelle) får konjunktiv. <Por si> (i tilfelle) får vanlig form.",
  aunfakta: "<Aunque> + vanlig form: selv om det **er** slik. Du forteller noe nytt.",
  auntenkt: "<Aunque> + konjunktiv: selv om det **skulle være** slik, eller uansett om det er slik."
};
const HEM = maler(`{S1} {cerrar:pr!} la puerta para que {S2} {poder:su:2!} dormir. | {1} lukker døra for at {2} skal få sove. | para
{S1} {trabajar:pr!} más para que {S2} {trabajar:su:2!} menos. | {1} jobber mer for at {2} skal jobbe mindre. | para
Hablo despacio para que {S1} me {entender:su!}. | Jeg snakker sakte for at {1} skal forstå meg. | para | tu el vosotros ellos
Iré a la fiesta a menos que {S1} {tener:su!} otros planes. | Jeg drar på festen med mindre {1} har andre planer. | menos | tu el vosotros ellos
No haremos nada sin que {S1} lo {saber:su!}. | Vi skal ikke gjøre noe uten at {1} vet det. | sin | tu el vosotros ellos
Nos vamos antes de que {S1} {volver:su!}. | Vi drar før {1} kommer tilbake. | antes | tu el vosotros ellos
A menos que {S1} {decir:su!} lo contrario, empezamos a las ocho. | Med mindre {1} sier noe annet, begynner vi klokka åtte. | menos | tu el vosotros ellos
Aceptaremos el trato con tal de que {S1} {pagar:su!} los gastos. | Vi godtar avtalen på betingelse av at {1} betaler utgiftene. | con | tu el vosotros ellos
En caso de que {S1} {perder:su!} el tren, hay un autobús a las once. | I tilfelle {1} mister toget, går det en buss klokka elleve. | caso
{salir:in!} de la reunión sin que nadie {decir:si:2!} nada. | {1} gikk fra møtet uten at noen sa noe. | sin | yo-el tu-el nosotros-el vosotros-el ellos-el
Reservo una mesa para que {S1} no {tener:su!} que esperar. | Jeg bestiller bord så {1} slipper å vente. | para | tu el vosotros ellos
No cambiaré de opinión a menos que {S1} me {dar:su!} una buena razón. | Jeg skifter ikke mening med mindre {1} gir meg en god grunn. | menos | tu el vosotros ellos
{S1} {repetir:pr!} la pregunta para que {S2} la {oír:su:2!} bien. | {1} gjentar spørsmålet for at {2} skal høre det godt. | para
Os ayudaremos con tal de que {S1} {hacer:su!} su parte. | Vi skal hjelpe dere på betingelse av at {1} gjør sin del. | con | el ellos`, RHE, "Er det to ulike personer? Hvilket bindeord står foran verbet?");
const HEB = bank(`Ahorro para [viajar|que viajo|viaje] en verano. | Jeg sparer for å reise til sommeren. | parainf | viajar
Mis padres ahorran para que mi hermana [estudie|estudia|estudiar] en el extranjero. | Foreldrene mine sparer for at søsteren min skal studere i utlandet. | para | estudiar
Salió sin [despedirse|que se despida|se despidió] de nadie. | Hun gikk uten å si ha det til noen. | sin
Aunque [llueve|llovería|llover], hay gente en la playa. | Selv om det regner nå, er det folk på stranda. | aunfakta | llover | llueva
Aunque mañana [llueva|llovía|llover], iremos a la playa. | Selv om det skulle regne i morgen, drar vi på stranda. | auntenkt | llover
Pon el móvil en silencio para que no [moleste|molesta|molestar] a nadie. | Sett mobilen på lydløs så den ikke forstyrrer noen. | para | molestar
No se puede entrar a menos que [tengas|tienes|tener] invitación. | Man slipper ikke inn med mindre man har invitasjon. | menos | tener, tú
Llévate una chaqueta por si [hace|haga|hacer] frío. | Ta med en jakke i tilfelle det blir kaldt. | caso | hacer
Llévate una chaqueta en caso de que [haga|hace|hará] frío. | Ta med en jakke i tilfelle det blir kaldt. | caso | hacer
Puedes quedarte en mi casa con tal de que no [traigas|traes|traer] al perro. | Du kan bo hos meg på betingelse av at du ikke tar med hunden. | con | traer, tú
Ayer, aunque [estaba|estaría|estar] enfermo, Jonas fue a clase. | I går gikk Jonas på skolen selv om han var syk. | aunfakta | estar
Te lo digo para que lo [sepas|sabes|saber]. | Jeg sier det så du vet det. | para | saber, tú
Jonas copió la tarea sin que el profesor lo [viera~|vio|veía]. | Jonas skrev av leksa uten at læreren så det. | sin | ver
Llámame antes de que [sea|es|será] demasiado tarde. | Ring meg før det er for sent. | antes | ser
Te ayudo siempre que tú [hagas|haces|hacer] tu parte. | Jeg hjelper deg på betingelse av at du gjør din del. | con | hacer, tú
Aunque [fuera~|es|será] gratis, no lo querría. | Selv om den var gratis, ville jeg ikke hatt den. | auntenkt | ser
No puedo concentrarme sin que alguien me [interrumpa|interrumpe|interrumpir]. | Jeg får ikke konsentrert meg uten at noen avbryter meg. | sin | interrumpir
Abre la ventana para que [entre|entra|entrar] un poco de aire. | Åpne vinduet så det kommer inn litt luft. | para | entrar
Aunque [hablo|hablaría|hablar] español todos los días, todavía cometo errores. | Selv om jeg snakker spansk hver dag, gjør jeg fortsatt feil. | aunfakta | hablar, yo | hable
El museo abre los lunes, a menos que [sea|es|será] festivo. | Museet har åpent på mandager, med mindre det er helligdag. | menos | ser
Lo escribí todo para que nadie lo [olvidara~|olvidó|olvidar]. | Jeg skrev ned alt så ingen skulle glemme det. | para | olvidar
Deja la mochila aquí para que no te [moleste|molesta|molestar]. | La sekken ligge her, så den ikke er i veien for deg. | para
El grupo ensaya por la tarde para no [despertar|despierten|despiertan] a los vecinos. | Bandet øver på ettermiddagen for ikke å vekke naboene. | parainf`, RHE, "Er det to ulike personer? Hvilket bindeord står foran verbet?");
const HEG = GR(gruppebank(`alltid konjunktiv | para que ; sin que ; antes de que ; a menos que ; con tal de que ; en caso de que ; a fin de que || Det som følger, er en hensikt, en betingelse eller noe som ikke er skjedd.
infinitiv | para ; sin ; antes de ; después de ; a pesar de ; en vez de || En preposisjon uten <que> følges av infinitiv.
vanlig form | porque ; ya que ; por si ; puesto que ; así que ; mientras (= mens) || Årsak, følge og fakta.`), { sorter: "Hva kommer etter bindeordet?", hvilke: "Hvilke av disse følges av **#**?" }, "Se om uttrykket slutter på <que>, og om det handler om noe som alt er sant.");
const HES = spm(`v <Aunque es caro, lo voy a comprar.> Hva vet vi? | Den er dyr, og jeg forteller det som noe nytt | Den er kanskje dyr, jeg vet ikke prisen | Den er ikke dyr | Den blir dyr senere || <Aunque> + vanlig form melder et faktum.
v <Aunque sea caro, lo voy a comprar.> Hvordan skal det forstås? | Prisen spiller ingen rolle, jeg kjøper den | Jeg kjøper den fordi den er dyr | Jeg kjøper den bare hvis den er dyr | Den er billig, så jeg kjøper den || Konjunktiv: «selv om den så er dyr». Enten jeg vet prisen eller ikke, er den ikke viktig.
s <Aunque> får alltid konjunktiv. | F || <Aunque> tar begge deler. Vanlig form melder noe, konjunktiv skyver det til side.
v <Lo hice sin que nadie me ayudara.> Hva betyr det? | Jeg gjorde det uten at noen hjalp meg | Jeg gjorde det uten å hjelpe noen | Jeg gjorde det så ingen kunne hjelpe meg | Jeg gjorde det selv om noen hjalp meg || <Sin que> + konjunktiv: uten at.
v Hvilken setning betyr «Jeg gikk uten å si noe»? | <Me fui sin decir nada.> | <Me fui sin que dijera nada.> | <Me fui sin dije nada.> | <Me fui sin que decir nada.> || Samme person: <sin> + infinitiv.
V ¿Cómo sigue? «Te dejo mis apuntes para que…» | puedas estudiar. | puedes estudiar. | poder estudiar. | podrás estudiar. || <Para que> + konjunktiv.
V ¿Cómo sigue? «No voy a la excursión a menos que…» | vengas tú también. | vienes tú también. | venir tú también. | vendrás tú también. || <A menos que> + konjunktiv.
V ¿Cómo sigue? «Voy a la biblioteca para…» | estudiar en silencio. | que estudio en silencio. | estudiando en silencio. | estudie en silencio. || Samme person: <para> + infinitiv.
P Para hva? Koble de to delene. | Te presto un jersey = para que no tengas frío / Tomo café = para no dormirme / Escribo en la pizarra = para que lo vea toda la clase / Salgo temprano = para no llegar tarde || <Para no> når det er samme person, <para que no> når det er en annen.
P Koble ordene med det de betyr. | a menos que = med mindre / con tal de que = på betingelse av at / sin que = uten at / en caso de que = i tilfelle / para que = for at / aunque = selv om || Alle disse kan innlede en leddsetning med konjunktiv.
M Trykk på setningen som er feil. | Te llamo para que vengas. / Te llamo para decirte algo. / Te llamo para que vienes. / Te llamo porque quiero verte. | 2 || <Para que vengas.>
M Trykk på setningen som er feil. | Salí sin hacer ruido. / Salí sin que me oyeran. / Salí sin que me oyeron. / Salí sin decir adiós. | 2 || <Sin que> krever konjunktiv, også i fortid: <sin que me oyeran>.
F ¿Qué frases son correctas? | Entra antes de que cierren. ; Entra antes de pagar. | Entra antes de que cierran. ; Entra antes que pagar. || <Antes de que> + konjunktiv, <antes de> + infinitiv.
C Er det sikkert at det er slik? | ja, det er et faktum: Aunque está cansada, sigue corriendo. ; Aunque hacía frío, nadie se fue. / nei, det er tenkt: Aunque esté cansada mañana, correrá. ; Aunque hiciera mucho frío, nadie se iría. || Verbet etter <aunque> viser det.
G Completa las normas del piso. | Puedes usar la cocina siempre que la [dejes|dejas|dejar] limpia. Nadie entra en tu habitación sin que lo [sepas|sabes|saber]. No se hacen fiestas, a menos que todos [estén|están|estar] de acuerdo. || Alle tre er betingelser eller <sin que>: konjunktiv.
G Completa el correo. | Te escribo para [contarte|que te cuente|te cuento] un problema. He hablado con el banco para que me [devuelvan|devuelven|devolver] el dinero, pero no harán nada a menos que [mande|mando|mandar] los recibos. || <Para contarte> (samme person), <para que me devuelvan>, <a menos que mande>.
G Completa la conversación. | —Aunque no [sea|es que|ser] asunto mío, creo que te equivocas. —Lo sé, pero prefiero decidirlo yo sin que nadie me [presione|presiona|presionar]. —Vale. Te lo digo solo para que lo [pienses|piensas|pensar]. || <Aunque no sea asunto mío> er en fast vending: «selv om det ikke er min sak».
G Escribe los verbos (entender, hacer, llegar). | Lo repito para que todos lo [entiendan]. No acepto excusas a menos que alguien [haga] el trabajo por ti. Bueno, vámonos antes de que [llegue] el jefe. || <Para que, a menos que, antes de que> får alltid konjunktiv.`);
const HEO = OV(obank(`Jeg åpner vinduet så katten kan gå ut. | Abro la ventana para que el gato pueda salir. = Abro la ventana para que salga el gato. = Abro la ventana para que el gato salga. = Abro la ventana para que pueda salir el gato. | puede/por
Jeg jobber for å tjene penger. (<ganar>) | (Yo) trabajo para ganar dinero. | que/gane
Jeg kommer, med mindre det regner. | Vengo a menos que llueva. = Vendré a menos que llueva. = Voy a menos que llueva. = Iré a menos que llueva. = Voy a ir a menos que llueva. = Voy a venir a menos que llueva. | llueve/para
Hun gikk ut uten at jeg hørte henne. | (Ella) salió sin que (yo) la oyera~. = (Ella) se fue sin que (yo) la oyera~. = (Ella) salió sin que (yo) la escuchara~. | oí/le
Selv om jeg er trøtt, må jeg studere. (det er et faktum) | Aunque estoy [cansado/cansada], tengo que estudiar. = Aunque estoy [cansado/cansada], debo estudiar. = Aunque tengo sueño, tengo que estudiar. = Aunque tengo sueño, debo estudiar. | esté/soy
Du kan komme på betingelse av at du hjelper til. (<con tal de que>) | Puedes venir con tal de que ayudes. = Puedes venir con tal de que (nos/me) ayudes. = Podrás venir con tal de que ayudes. | ayudas/sin
Jeg sier det til deg så du ikke blir bekymret. (<preocuparse>) | Te lo digo para que no te preocupes. | preocupas/me
Ta med en paraply i tilfelle det regner. (<llevarse, por si>) | Llévate un paraguas por si llueve. = Lleva un paraguas por si llueve. | llueva/que
Vi snakker lavt for ikke å vekke barna. | Hablamos en voz baja para no despertar a los niños. = Hablamos bajo para no despertar a los niños. = Hablamos bajito para no despertar a los niños. | que/despertemos
Vi går før de stenger. | Nos vamos antes de que cierren. = Salimos antes de que cierren. = Vamos antes de que cierren. = Nos iremos antes de que cierren. = Nos vamos antes que cierren. | cierran/cerrar`.replace("(nos/me)", "[nos/me]")));
ferd({ id: "es12-hensikt", kap: K1, navn: "For at, uten at, selv om", ikon: "🎯", om: "Para que, sin que, a menos que og aunque: slik binder du sammen hensikt, betingelse og innvending.",
  forklar: () => [
    { t: "Noen bindeord får **alltid** konjunktiv. De handler om det man vil oppnå, unngå eller kreve, altså ikke om noe som er et faktum.", f: tab([["Bindeord", "Norsk", "Eksempel"], ["<para que>", "for at", "<Te lo digo para que lo sepas.>"], ["<sin que>", "uten at", "<Entró sin que lo viera nadie.>"], ["<antes de que>", "før", "<Vete antes de que vuelva.>"], ["<a menos que>", "med mindre", "<Iré, a menos que llueva.>"], ["<con tal de que>", "på betingelse av at", "<Ven, con tal de que ayudes.>"]]) },
    { t: "Er det **samme person** i begge ledd, dropper du <que> og bruker infinitiv:", f: linjer([["Ahorro", ["para viajar", "gronn", "jeg sparer, jeg reiser"], "."], ["Ahorro", ["para que viajes", "rod", "jeg sparer, du reiser"], "."]]) },
    { t: "<Aunque> (selv om) tar begge former, og de betyr ikke helt det samme. Vanlig form forteller et faktum. Konjunktiv sier «uansett» eller «selv om det skulle være slik».", f: spalter([["Faktum", "bla", ["<Aunque llueve, salgo.>", "Det regner, men jeg går ut."]], ["Tenkt / uansett", "rod", ["<Aunque llueva, saldré.>", "Regn eller ikke, jeg går ut."]]]) },
    { t: "Går fortellingen i fortid, går konjunktiven også i fortid: <Lo escribí para que no lo olvidaras.> Denne formen (imperfecto de subjuntivo) har sin egen side i neste kapittel." },
    { t: "Pass på to som ligner: <por si> får vanlig form, <en caso de que> får konjunktiv. Begge betyr «i tilfelle».", f: feilrett([["por si haga frío", "por si hace frío"], ["para que entiendes", "para que entiendas"], ["sin que decir nada", "sin decir nada"]]) }
  ],
  oppgave: grader([[M.fyll(HEM), B.fyll(HEB), av(HES), HEG.sorter(2, 3)], [M.fyll(HEM), B.fyll(HEB), M.velg(HEM), av(HES), HEG.sorter(2, 4)], [M.skriv(HEM), B.velg(HEB), av(HES), HEO.bygg, HEG.hvilke, B.fylle(HEB, 2)], [M.skriv(HEM), B.skriv(HEB), M.rett(HEM), HEO.bygg, av(HES), B.fylle(HEB, 3)], [M.skriv(HEM), B.rett(HEB), HEO.skriv, av(HES), B.skriv(HEB), HEO.skriv]]),
  rask: M.rask(HEM) });

/* ---------- Det man leter etter: relativsetninger ---------- */
const RSO = {
  ukjent: "Du vet ikke om det finnes, eller hvilken det blir. Da er det en egenskap du leter etter: konjunktiv.",
  kjent: "Det finnes, og den som snakker, vet hvilken det er: vanlig form.",
  ingen: "Det finnes ingen slik: <no hay nadie que, no conozco a nadie que, no hay nada que> + konjunktiv.",
  finnes: "<¿Hay alguien que …? ¿Conoces a alguien que …?> Den som spør, vet ikke om det finnes: konjunktiv.",
  uansett: "<Lo que quieras, donde quieras, como quieras>: «hva du vil», «hvor du vil». Det er ikke bestemt ennå: konjunktiv.",
  a: "Personlig <a> brukes om en bestemt person: <Busco a una chica que se llama Irene.> Er personen ukjent, sløyfes den som regel: <Busco una persona que sepa ruso.>",
  flest: "<Hay gente que, hay personas que, algunos que> forteller at noen finnes: vanlig form."
};
const SOM = maler(`{S1} {buscar:pr} un piso que {tener:su:2!} terraza. | {1} ser etter en leilighet som har terrasse. (en eller annen) | ukjent | yo-el tu-el el-el nosotros-el vosotros-el ellos-el
No conozco a nadie que {hablar:su!} cinco idiomas. | Jeg kjenner ingen som snakker fem språk. | ingen | el
¿Hay alguien que {saber:su!} arreglar esto? | Er det noen som kan reparere dette? | finnes | el
Tengo un vecino que {tocar:pr!} la trompeta por la noche. | Jeg har en nabo som spiller trompet om natta. | kjent | el
{S1} {necesitar:pr} un trabajo que no {empezar:su:2!} a las seis. | {1} trenger en jobb som ikke begynner klokka seks. | ukjent | yo-el tu-el el-el nosotros-el vosotros-el ellos-el
Vamos a comer donde {S1} {querer:su!}. | Vi skal spise der {1} vil. (ikke bestemt ennå) | uansett | tu el vosotros ellos
Quiero unos zapatos que no {costar:su!} demasiado. | Jeg vil ha noen sko som ikke koster for mye. | ukjent | ellos
No hay nada que me {gustar:su!} en esta tienda. | Det er ingenting jeg liker i denne butikken. | ingen | el
Conozco a una mujer que {vivir:pr!} en un faro. | Jeg kjenner en kvinne som bor i et fyrtårn. | kjent | el
Haz lo que {S1} te {decir:su!}. | Gjør det {1} kommer til å si til deg. (det er ikke sagt ennå) | uansett | el ellos
{S1} {querer:pr} un profesor que {explicar:su:2!} las cosas con calma. | {1} vil ha en lærer som forklarer ting rolig. (en eller annen) | ukjent | yo-el tu-el el-el nosotros-el vosotros-el ellos-el
Hay personas que nunca {pedir:pr!} ayuda. | Det finnes folk som aldri ber om hjelp. | flest | ellos
¿Conoces algún bar que {abrir:su!} los lunes? | Vet du om noen bar som har åpent på mandager? | finnes | el
No hay nadie aquí que {poder:su!} ayudarnos. | Det er ingen her som kan hjelpe oss. | ingen | el`, RSO, "Vet den som snakker, hvilken det er? Eller leter de fortsatt?");
const SOB = bank(`Busco un libro que [explique|explica|explicar] bien la gramática. ¿Tienen alguno? | Jeg ser etter en bok som forklarer grammatikken godt. Har dere noen? | ukjent | explicar
Busco el libro que [está|esté|estar] siempre en esta mesa. ¿Dónde lo habéis puesto? | Jeg leter etter den boka som alltid ligger på dette bordet. Hvor har dere lagt den? | kjent | estar
Se necesita camarero que [tenga|tiene|tener] experiencia. | Servitør med erfaring søkes. | ukjent | tener
Tenemos un camarero que [habla|hable|hablar] japonés. Se llama Kenji. | Vi har en servitør som snakker japansk. Han heter Kenji. | kjent | hablar
No hay ningún tren que [salga|sale|salir] antes de las seis. | Det går ingen tog før klokka seks. | ingen | salir
¿Conoces a alguien que [alquile|alquila|alquilar] habitaciones por semanas? | Kjenner du noen som leier ut rom ukevis? | finnes | alquilar
Ponte lo que [quieras|quieres|querer]. Es una cena informal. | Ta på deg det du vil. Det er en uformell middag. | uansett | querer, tú
Quiero vivir en una ciudad donde no [llueva|llueve|llover] tanto. ¿Alguna idea? | Jeg vil bo i en by der det ikke regner så mye. Noen forslag? | ukjent | llover
Vivo en una ciudad donde [llueve|llueva|llover] doscientos días al año. | Jeg bor i en by der det regner to hundre dager i året. | kjent | llover
Siéntate donde [puedas|puedes|poder]. Hoy está lleno. | Sett deg der du kan. Det er fullt i dag. | uansett | poder, tú
El primero que [llegue|llega|llegar] mañana, que encienda la calefacción. | Den første som kommer i morgen, kan slå på varmen. | ukjent | llegar
En mi clase hay un chico que [hace|haga|hacer] magia. | I klassen min er det en gutt som tryller. | kjent | hacer
Mi abuela dice que no hay nadie que [cocine|cocina|cocinar] como ella. | Bestemoren min sier at det ikke er noen som lager mat som hun. | ingen | cocinar
Estamos buscando una cantante que [pueda|puede|poder] ensayar los jueves. | Vi ser etter en sanger som kan øve på torsdager. (vi har ingen ennå) | ukjent | poder
¿Conoces algún sitio que [tenga|tiene|tener] wifi gratis? | Vet du om et sted som har gratis wifi? | finnes | tener
Dibujad la casa como [queráis|queréis|querer]. | Tegn huset slik dere vil. | uansett | querer, vosotros
Esta es la foto que más me [gusta|guste|gustar]. | Dette er det bildet jeg liker best. | kjent | gustar
No encuentro ninguna camisa que no [esté|está|estar] arrugada. | Jeg finner ingen skjorte som ikke er krøllete. | ingen | estar
Hay gente que [prefiere|prefiera|preferir] viajar sola. | Det finnes folk som helst vil reise alene. | flest | preferir
Prometieron contratar a alguien que [supiera~|sabía|saber] árabe. | De lovet å ansette en som kunne arabisk. (de hadde ingen ennå) | ukjent | saber
Necesito un método con el que [aprenda|aprendo|aprender] rápido. ¿Existe? | Jeg trenger en metode som jeg lærer fort med. Finnes det? | ukjent | aprender, yo
Quédate el tiempo que [haga|hace|hacer] falta. | Bli så lenge det trengs. | uansett | hacer
La película que [vimos|viéramos|ver] anoche dura tres horas. | Filmen vi så i går kveld, varer i tre timer. | kjent | ver, nosotros
Lo que [dice|diga|decir] el periódico de hoy no es cierto. | Det som står i dagens avis, er ikke sant. | kjent | decir`, RSO, "Vet den som snakker, hvilken det er? Eller leter de fortsatt?");
const SOS = spm(`v <Busco a una chica que tiene un perro blanco.> Hva vet vi? | Jeg leter etter en bestemt jente | Jeg vil gjerne bli kjent med en jente med hund | Jeg vet ikke om jenta finnes | Jeg selger hunder || Personlig <a> og vanlig form: en bestemt person.
v <Busco un compañero de piso que tenga perro.> Hva vet vi? | Jeg har ingen bestemt i tankene | Jeg leter etter en jeg kjenner | Romkameraten har gått seg bort med hunden | Jeg vil ikke ha hund i leiligheten || Konjunktiv: Det er et krav, ikke en opplysning.
v En kollega sier: <Haz lo que te dice el jefe.> Hva betyr det? | Gjør det sjefen sier, altså det han nå har sagt | Gjør det sjefen måtte finne på å si | Gjør det du vil | Sjefen sier at du gjør det || Vanlig form: Sjefen har alt sagt det.
s Etter <una persona que> kommer alltid konjunktiv. | F || Det kommer an på om personen er kjent. <Conozco a una persona que vive allí>, men <Busco una persona que viva allí>.
V ¿Qué dice alguien que ya sabe cuál quiere? | Quiero la camisa que está en el escaparate. | Quiero una camisa que esté de oferta. | Quiero alguna camisa que combine con esto. | Quiero una camisa que no se arrugue. || <Está>: Skjorta finnes, og kunden peker på den. <El escaparate> er utstillingsvinduet.
V Lee el anuncio: «Familia busca persona que cuide a dos gatos en agosto.» ¿Qué sabemos? | La familia todavía no ha encontrado a nadie. | La familia conoce a la persona. | La persona ya cuida a los gatos. | Los gatos se han perdido. || <Cuide> er konjunktiv: De leter fortsatt.
V ¿Cómo sigue? «No hay nadie en mi familia que…» | sepa conducir un tractor. | sabe conducir un tractor. | saber conducir un tractor. | sabrá conducir un tractor. || <No hay nadie que> + konjunktiv.
V ¿Cómo sigue? «En mi familia hay una persona que…» | sabe conducir un tractor. | sepa conducir un tractor. | saber conducir un tractor. | supiera conducir un tractor. || Personen finnes: vanlig form.
V —¿Dónde quieres que cenemos? —… | Donde tú quieras. | Donde tú quieres. | Donde tú querer. | Dónde tú quieras. || «Der du vil»: ikke bestemt ennå. <Donde> uten aksent, for det er ikke et spørsmål.
F ¿Qué frases hablan de algo que existe seguro? | Tengo un amigo que vive en Quito. ; El piso que alquilamos es caro. ; Hay gente que no duerme nunca. | Quiero un piso que no sea caro. ; ¿Conoces a alguien que viva en Quito? || Vanlig form viser at det finnes.
F Una empresa busca a alguien. ¿Qué frases pueden estar en el anuncio? | Buscamos una persona que hable francés. ; Necesitamos a alguien que tenga carné de conducir. | Buscamos una persona que habla francés. ; Necesitamos a alguien que tiene carné de conducir. || Krav i en annonse står i konjunktiv.
M Trykk på setningen som er feil. | Busco algo que sea barato. / Tengo algo que es barato. / No hay nada que es barato. / ¿Hay algo que sea barato? | 2 || <No hay nada que sea barato.>
M Trykk på setningen som er feil. | Puedes venir cuando quieras. / Puedes sentarte donde quieras. / Puedes vestirte como quieras. / Mañana puedes llegar cuando quieres. | 3 || «Når du vil» er ikke bestemt ennå: <cuando quieras>.
C Kjent eller ukjent? | den som snakker, kjenner det: la casa que tiene un balcón azul ; un amigo que cocina muy bien ; el bar que está en la esquina / leter fortsatt: una casa que tenga balcón ; alguien que cocine bien ; un bar que esté cerca || <Tiene, cocina, está> er fakta. <Tenga, cocine, esté> er ønsker og krav.
G Completa el anuncio. | Grupo de rock busca batería que [viva|vive|vivir] en Bogotá y que [pueda|puede|poder] ensayar dos tardes por semana. No importa la edad. Tenemos un local que [está|esté|estar] en el centro y una cantante que [compone|componga|componer] las canciones. || De leter etter trommeslageren (konjunktiv), men lokalet og sangeren har de (vanlig form).
G Completa la conversación en la agencia. | —Buscamos un hotel que [esté|está|estar] cerca de la playa y que no [cueste|cuesta|costar] más de cien euros. —Tengo uno que [cuesta|cueste|costar] noventa, pero no hay ninguno que [incluya|incluye|incluir] el desayuno. || Ønsket og det som ikke finnes, får konjunktiv. Det ene hotellet finnes: <cuesta>.
G Completa el mensaje de Camila. | Necesito un vestido que no [sea|es|ser] negro. Mi prima tiene uno que me [encanta|encante|encantar], pero no me lo presta. ¿Sabes de alguna tienda que [alquile|alquila|alquilar] ropa? || <Un vestido que no sea> (leter), <uno que me encanta> (finnes), <alguna tienda que alquile> (spør om det finnes).
G Escribe los verbos (hablar, tener, querer). | Buscamos un guía que [hable] portugués. El que trabaja con nosotros [tiene] gripe. Pagamos bien, y el guía puede elegir la ruta que [quiera]. || <Un guía que hable> (ukjent), <el que trabaja … tiene> (kjent), <la ruta que quiera> (ikke bestemt ennå).`);
const SOO = OV(obank(`Jeg ser etter et hotell som ligger i nærheten av stranda. (et eller annet) | (Yo) busco un hotel que esté cerca de la playa. | está/sea
Vi bor på et hotell som ligger i nærheten av stranda. (<estar> to ganger) | Estamos en un hotel que está cerca de la playa. = [Nos alojamos/Nos quedamos] en un hotel que está cerca de la playa. | esté/es
Er det noen som snakker norsk? | ¿Hay alguien que hable noruego? = ¿Alguien habla noruego? = ¿Hay alguien que sepa noruego? | habla/quién
Jeg kjenner ingen som bor i Lima. | (Yo) no conozco a nadie que viva en Lima. | vive/alguien
Jeg har en venn som bor i Lima. | (Yo) tengo [un amigo/una amiga] que vive en Lima. | viva/quien
Gjør det du vil. (<tú>) | Haz lo que quieras. = Haz lo que te [apetezca/guste]. | quieres/que
Det er ingenting som er gratis. | No hay nada que sea gratis. = No hay nada que sea gratuito. = Nada es gratis. | es/algo
De trenger en person som kan bruke dataprogrammet. (<saber usar>) | (Ellos) necesitan una persona que sepa usar el programa. = (Ellos) necesitan a una persona que sepa usar el programa. = (Ellos) necesitan (a) alguien que sepa usar el programa. | sabe/puede
Jeg vil ha en telefon som ikke går i stykker. (<romperse>) | (Yo) quiero un [móvil/teléfono/celular] que no se rompa. | rompe/rompo
Vi kan spise der dere vil. (<querer>) | Podemos comer donde queráis. = Podemos comer donde quieran. = Podemos cenar donde queráis. = Podemos comer donde vosotros queráis. = Podemos cenar donde quieran. | queréis/dónde`));
ferd({ id: "es12-sokt", kap: K1, navn: "En som finnes, eller en du leter etter", ikon: "🔎", om: "Busco un piso que tenga balcón: slik beskriver du noe du ikke har funnet ennå.",
  forklar: () => [
    { t: "Du ser etter en leilighet. Har du sett en bestemt, eller har du bare en ønskeliste? Verbet etter <que> avgjør.", f: linjer([["Busco", ["el piso que tiene", "bla", "jeg vet hvilken"], "terraza."], ["Busco", ["un piso que tenga", "rod", "bare et ønske"], "terraza."]]) },
    { t: "Regelen gjelder også når det **ikke finnes**, og når du spør **om** det finnes:", f: tab([["Situasjon", "Spansk", "Form"], ["Det finnes", "<Hay una chica que habla ruso.>", "vanlig"], ["Det finnes ikke", "<No hay nadie que hable ruso.>", "konjunktiv"], ["Finnes det?", "<¿Hay alguien que hable ruso?>", "konjunktiv"]]) },
    { t: "«Som du vil», «hva du vil», «når du vil» er fulle av slike setninger. Ingenting er bestemt ennå:", f: bokser([["<lo que quieras>", "hva du vil", "rod"], ["<donde quieras>", "hvor du vil", "bla"], ["<cuando quieras>", "når du vil", "gronn"], ["<como quieras>", "slik du vil", "gul"]]) },
    { t: "En detalj for dem som vil ha alt riktig: Om en **bestemt** person brukes personlig <a>: <Busco a un hombre que lleva sombrero.> Om en ukjent sløyfes den ofte: <Busco un hombre que lleve sombrero.> Med <alguien> og <nadie> er <a> alltid med når de er objekt: <No conozco a nadie.>" },
    { t: "Jobbannonser og romannonser er gode steder å øve. Kravene står i konjunktiv: <Se busca persona que tenga carné y que pueda viajar.>" }
  ],
  oppgave: grader([[M.fyll(SOM), B.fyll(SOB), av(SOS), B.fyll(SOB)], [M.fyll(SOM), B.fyll(SOB), B.velg(SOB), av(SOS)], [M.skriv(SOM), B.velg(SOB), B.fylle(SOB, 2), av(SOS), SOO.bygg, B.fyll(SOB)], [B.skriv(SOB), M.skriv(SOM), M.rett(SOM), av(SOS), SOO.bygg, B.fylle(SOB, 3)], [B.rett(SOB), B.skriv(SOB), SOO.skriv, av(SOS), SOO.skriv, B.fylle(SOB, 3)]]),
  rask: B.rask(SOB) });

/* ---------- Be, råde, kreve ---------- */
const RMA = {
  be: "Du vil påvirke noen: <pedir que, aconsejar que, recomendar que, exigir que, prohibir que> + konjunktiv.",
  pron: "Den som får beskjeden, står som <me, te, le, nos, os, les>, og verbet etter <que> bøyes etter samme person.",
  decir1: "<Decir que> med vanlig form gjengir en opplysning: «hun sier at …».",
  decir2: "<Decir que> med konjunktiv gjengir en beskjed: «hun sier at du skal …».",
  nekt: "Nektet bydeform får konjunktiv: <No vengas.> Bydeform for <usted> og <ustedes> er også konjunktiv: <Venga. Vengan.>",
  que: "<Que> + konjunktiv alene er en beskjed eller et ønske: <Que pase. Que te mejores.>",
  inf: "Med <dejar, permitir, prohibir, aconsejar, recomendar> kan man også bruke infinitiv: <Te aconsejo ir en tren.>"
};
const MAM = maler(`{S1} {i2} {pedir:pr!} que {esperar:su:2!}. | {1} ber {2o} vente. | be
La profesora {i1} aconseja que {leer:su!} más. | Læreren råder {1o} til å lese mer. | pron
El médico {i1} recomienda que {dormir:su!} ocho horas. | Legen anbefaler at {1} sover åtte timer. | pron
{S1} {i2} {decir:pr} que {venir:su:2!} enseguida. | {1} sier til {2o} at {2} skal komme med en gang. | decir2 | | fu inf im
Mis padres no {i1} dejan que {salir:su!} entre semana. | Foreldrene mine nekter {1o} å gå ut på hverdager. | pron | yo tu nosotros vosotros
El entrenador {i1} exige que {correr:su!} todos los días. | Treneren krever at {1} løper hver dag. | pron
{S1} {i2} {aconsejar:pr!} que no {decir:su:2!} nada. | {1} råder {2o} til ikke å si noe. | be
Las normas prohíben que {S1} {usar:su!} el móvil en clase. | Reglene forbyr at {1} bruker mobilen i timen. | be
La jefa {i1} ruega que {hacer:su!} menos ruido. | Sjefen ber {1o} innstendig om å bråke mindre. | pron | yo tu nosotros vosotros ellos
{S1} {i2} {sugerir:pr} que {buscar:su:2!} otro piso. | {1} foreslår at {2} finner en annen leilighet. | be`, RMA, "Hvem skal gjøre det? Se på <me, te, le, nos, os, les> foran verbet.");
const MAB = bank(`Te pido que me [escuches|escuchas|escuchar] un momento. | Jeg ber deg høre på meg et øyeblikk. | be | escuchar
Mi hermana dice que [está|esté|estar] cansada. | Søsteren min sier at hun er sliten. | decir1 | estar
Mi madre dice que [bajes|bajas|bajar] la música. | Moren min sier at du skal skru ned musikken. | decir2 | bajar, tú
Os aconsejo que [reservéis|reserváis|reservar] con tiempo. | Jeg råder dere til å bestille i god tid. | pron | reservar
No me [digas|dices|di] eso, por favor. | Ikke si det til meg, er du snill. | nekt | decir, tú
Señora Ortiz, [siéntese|siéntate|se sienta], por favor. | Sitt ned, fru Ortiz. | nekt | sentarse
El cartel prohíbe que la gente [entre|entra|entrará] con comida. | Skiltet forbyr folk å gå inn med mat. | be | entrar
Dile a Mateo que me [llame|llama|llamará]. | Si til Mateo at han skal ringe meg. | decir2 | llamar
Dile a Mateo que lo [espero|espere|esperar] en la puerta. | Si til Mateo at jeg venter på ham ved døra. | decir1 | esperar, yo
Que te [mejores|mejoras|mejorar] pronto. | God bedring. | que | mejorar
Nos exigen que [entreguemos|entregamos|entregar] el trabajo mañana. | De krever at vi leverer oppgaven i morgen. | pron | entregar
Mis padres no permiten que mi hermano [conduzca|conduce|conducir] de noche. | Foreldrene mine tillater ikke at broren min kjører om natta. | be | conducir
No [olvidéis|olvidáis|olvidad] las llaves. | Ikke glem nøklene. (til to venner) | nekt | olvidar, vosotros
Te sugiero que lo [pienses|piensas|pensar] bien. | Jeg foreslår at du tenker godt over det. | be | pensar
Los vecinos piden que el ayuntamiento [arregle|arregla|arreglar] las farolas. | Naboene ber om at kommunen reparerer gatelyktene. | be | arreglar
Por favor, [vengan|vienen|venid] todos ustedes antes de las nueve. | Vær så snill å komme før klokka ni, alle sammen. (<ustedes>) | nekt | venir, ustedes
La guía nos recomienda que [llevemos|llevamos|llevar] agua. | Guiden anbefaler at vi har med vann. | pron | llevar
El médico le ha prohibido que [fume|fuma|fumar]. | Legen har forbudt ham å røyke. | pron | fumar
Insisto en que [vengas|vienes|venir] a cenar. | Jeg insisterer på at du kommer på middag. | be | venir, tú
¡Que [pase|pasa|pasar] el siguiente! | Neste, vær så god! | que | pasar
La policía recomienda que los conductores no [salgan|salen|salir] hoy. | Politiet anbefaler at bilister ikke legger ut på veien i dag. | be | salir
¡Que [aproveche|aprovecha|aprovechar]! | Velbekomme! | que
El tribunal exige que la empresa [pague|paga|pagar] la multa. | Domstolen krever at selskapet betaler boten. | be | pagar`, RMA, "Er det en opplysning, eller skal noen gjøre noe?");
const MAP = PAR(parbank(`Pedir un favor = Te pido que me ayudes. || Jeg ber deg om hjelp.
Dar un consejo = Yo que tú, hablaría con ella. || Hvis jeg var deg, ville jeg snakket med henne.
Dar una orden = ¡Sal de aquí ahora mismo! || Kom deg ut herfra med en gang!
Prohibir algo = No se permite que entren perros. || Det er ikke tillatt med hunder.
Desear algo bueno = Que tengas un buen viaje. || God tur.
Hacer una propuesta = ¿Y si vamos al cine? || Hva om vi går på kino?
Insistir = Ya sé que me has dicho que no, pero piénsalo otra vez. || Jeg vet at du har sagt nei, men tenk over det en gang til.
Transmitir un mensaje = Dice tu padre que lo llames. || Faren din sier at du skal ringe ham.
Rechazar un consejo = Gracias, pero no pienso hacerlo. || Takk, men det har jeg ikke tenkt å gjøre.
Dar permiso = Por mí, podéis quedaros. || For min del kan dere bli.`), { par: "Hva gjør den som snakker? Koble sammen.", a: "Hva gjør den som sier dette?", b: "Hvilken setning passer?" }, "", "Se på verbet: <pedir> be, <aconsejar> råde, <prohibir> forby.");
const MAS = spm(`v <Lucía dice que viene.> og <Lucía dice que vengas.> Hva er forskjellen? | I den første kommer Lucía, i den andre skal du komme | I den første er hun usikker | Den andre er høfligere | Det er ingen forskjell || <Decir que> + konjunktiv er en beskjed til noen.
v Hvem skal vaske opp? <Mamá os pide que freguéis los platos.> | Dere | Mamma | De | Vi || <Os> og <freguéis> hører begge til <vosotros>.
V ¿Cómo transmites este mensaje? La profesora a ti: «Trae el libro.» | La profesora dice que traiga el libro. | La profesora dice que traigo el libro. | La profesora dice que trae el libro. | La profesora dice que traer el libro. || Beskjeden gjelder deg selv: «at jeg skal ta med». <Que traiga> (yo) er konjunktiv.
V ¿Cómo transmites este mensaje? Tu amigo: «Estoy en el metro.» | Dice que está en el metro. | Dice que esté en el metro. | Dice que estar en el metro. | Dice que estás en el metro. || Det er en opplysning, ikke en beskjed: vanlig form.
V ¿Qué consejo es correcto? | Te aconsejo que vayas al médico. | Te aconsejo que vas al médico. | Te aconsejo que ve al médico. | Te aconsejo que irás al médico. || <Aconsejar que> + konjunktiv. Også <Te aconsejo ir al médico> er riktig.
V ¿Qué frase es la más suave? | ¿Te importaría cerrar la ventana? | Cierra la ventana. | Te exijo que cierres la ventana. | ¡Que cierres la ventana! || <¿Te importaría …?> Ville du hatt noe imot å …? Det er den høfligste måten.
V ¿Qué frase es la más fuerte? | Te exijo que me devuelvas el dinero. | Te pido que me devuelvas el dinero. | Te ruego que me devuelvas el dinero. | Me gustaría recuperar el dinero. || <Exigir> er å kreve. <Rogar> er å be pent og inntrengende.
V «¡Que te vaya bien!» ¿Cuándo se dice? | Al despedirse de alguien. | Al entrar en casa. | Al pedir la cuenta. | Al contestar al teléfono. || «Ha det bra», «lykke til». <Que> + konjunktiv er et ønske.
R Ordena de suave a fuerte. | ¿Podrías ayudarme? / Te pido que me ayudes. / Te exijo que me ayudes. || <Podrías> er mildest, <exigir> er sterkest.
M Trykk på setningen som er feil. | No hables tan alto. / Habla más bajo. / No habla tan alto, por favor, hijo. / Te pido que hables más bajo. | 2 || Nektet bydeform til <tú>: <No hables.>
M Trykk på setningen som er feil. | Te recomiendo este libro. / Te recomiendo que leas este libro. / Te recomiendo que lees este libro. / Te recomiendo leer este libro. | 2 || <Te recomiendo que leas …>
F ¿Qué frases son consejos? | Yo que tú, descansaría. ; Te recomiendo que descanses. ; Deberías descansar. | Dicen que descansa mucho. ; No dejan que descanse. || <Yo que tú>: «hvis jeg var deg».
C Opplysning eller beskjed? | opplysning: Dice que hace frío. ; Dice que no puede venir. ; Me escribe que está bien. / beskjed: Dice que no hagas ruido. ; Dice que vayamos ya. ; Me escribe que compre pan. || Beskjeder får konjunktiv.
G Completa la nota en la nevera. | Hugo: Mamá dice que [compres|compras|comprar] leche y que no [olvides|olvidas|olvidar] el pan. La abuela dice que [llega|llegue|llegar] a las seis. Lucía. || To beskjeder (konjunktiv) og én opplysning (<llega>).
G Completa el correo del instituto. | Rogamos a las familias que [lean|leen|leer] la información y que [firmen|firman|firmar] la autorización. Recordamos que la excursión [empieza|empiece|empezar] a las nueve. || <Rogar que> + konjunktiv. <Recordar que> minner om et faktum: vanlig form.
G Completa los consejos de Camila. | Si vienes a Bogotá, te recomiendo que [traigas|traes|traer] un paraguas y que no [lleves|llevas|llevar] el móvil en la mano. Y prueba el ajiaco: todo el mundo dice que [está|esté|estar] buenísimo. || Råd får konjunktiv. «Alle sier at den er god» er en opplysning. <El ajiaco> er en suppe med kylling og poteter.
G Escribe los verbos (hacer, repetir, ser). | La directora nos pide que no [hagamos] ruido. Dice que no lo va a [repetir] y que [seamos] responsables. || <Nos pide que no hagamos>, <va a> + infinitiv, og beskjeden <que seamos responsables>.`);
const MAO = OV(obank(`Jeg ber deg vente. | Te pido que esperes. = Te pido que me esperes. | esperas/esperar
Legen sier at jeg skal hvile. (<descansar>) | El médico (me) dice que descanse. = La médica (me) dice que descanse. = [El médico/La médica] (me) dice que tengo que descansar. = [El médico/La médica] (me) dice que debo descansar. | descanso/te
Si til Ana at hun skal ringe meg. (<tú>) | Dile a Ana que me llame. | llama/la
Ikke si det til noen. (<tú>) | No se lo digas a nadie. = No lo digas a nadie. | dices/alguien
Vi råder dere til å studere mer. | Os aconsejamos que estudiéis más. = Os aconsejamos estudiar más. = Os recomendamos que estudiéis más. = Os recomendamos estudiar más. = Les aconsejamos que estudien más. = Les recomendamos que estudien más. = Les aconsejamos estudiar más. = Les recomendamos estudiar más. | estudiáis/les
Hun lar meg ikke snakke. (<dejar>) | (Ella) no me deja hablar. = (Ella) no me deja que hable. = (Ella) no deja que (yo) hable. | hablo/mi
De krever at vi betaler i dag. | (Ellos) nos exigen que paguemos hoy. = (Ellos) exigen que paguemos hoy. = (Ellos) exigen que nosotros paguemos hoy. | pagamos/pagar
Ha det gøy! (<que, divertirse>; til en venn) | ¡Que te diviertas! = ¡Que te diviertas mucho! = ¡Diviértete! | diviertes/se
Det er forbudt å parkere her. (<aparcar, prohibido>) | Está prohibido aparcar aquí. = Aquí está prohibido aparcar. = Prohibido aparcar aquí. = Se prohíbe aparcar aquí. = Está prohibido estacionar aquí. | que/aparque
Jeg foreslår at vi tar toget. (<sugerir, tomar>) | (Yo) sugiero que tomemos el tren. = (Yo) sugiero que cojamos el tren. = (Yo) sugiero tomar el tren. = (Yo) sugiero que vayamos en tren. | tomamos/en`));
ferd({ id: "es12-mandato", kap: K1, navn: "Be, råde og gi beskjed", ikon: "📨", om: "Pedir, aconsejar og exigir: få andre til å gjøre noe, og send beskjeder videre.",
  forklar: () => [
    { t: "Når du vil påvirke noen, står verbet etter <que> i konjunktiv. Styrken ligger i det første verbet:", f: tab([["Styrke", "Spansk", "Norsk"], ["mildt", "<Te sugiero que esperes.>", "Jeg foreslår at du venter."], ["råd", "<Te aconsejo que esperes.>", "Jeg råder deg til å vente."], ["bønn", "<Te pido que esperes.>", "Jeg ber deg vente."], ["krav", "<Te exijo que esperes.>", "Jeg krever at du venter."]]) },
    { t: "Pronomenet og verbet må passe sammen. Den som får beskjeden, er også den som skal gjøre det:", f: linjer([["Mi jefa", ["me", "bla", "til meg"], "pide que", ["llegue", "bla", "jeg"], "antes."], ["Mi jefa", ["os", "rod", "til dere"], "pide que", ["lleguéis", "rod", "dere"], "antes."]]) },
    { t: "<Decir que> kan være to ting. Her er det verbformen som skiller mellom en opplysning og en beskjed:", f: spalter([["Opplysning", "bla", ["<Dice que viene.>", "Hun sier at hun kommer."]], ["Beskjed", "rod", ["<Dice que vengas.>", "Hun sier at du skal komme."]]]) },
    { t: "Husk bydeformene: <Ven.> → <No vengas.> Når du sier noe til <usted>, bruker du konjunktiv både med og uten nektelse: <Venga. No venga.>" },
    { t: "En setning som begynner med <que> + konjunktiv, er ofte et ønske på vegne av noen: <Que te mejores.> God bedring. <Que aproveche.> Velbekomme. <Que pase el siguiente.> Neste, vær så god." }
  ],
  oppgave: grader([[M.fyll(MAM), B.fyll(MAB), av(MAS), MAP.par(4)], [M.fyll(MAM), B.fyll(MAB), M.velg(MAM), av(MAS), MAP.a], [M.skriv(MAM), B.velg(MAB), av(MAS), MAO.bygg, MAP.b, B.fylle(MAB, 2)], [M.skriv(MAM), B.skriv(MAB), M.rett(MAM), MAO.bygg, av(MAS)], [M.skriv(MAM), B.rett(MAB), MAO.skriv, B.skriv(MAB), av(MAS), MAO.skriv]]),
  rask: M.rask(MAM) });

/* ==================== Tenkte situasjoner og fortid ==================== */
const K2 = "Tenkte situasjoner og fortid";
/* ---------- Formene: imperfecto de subjuntivo ---------- */
const RSI = {
  lag: "Slik lager du den: ta <ellos>-formen i <indefinido>, fjern <-ron>, og sett på <-ra, -ras, -ra, -ramos, -rais, -ran> (eller <-se, -ses, -se …>).",
  onske: "Ønsket lå i fortid: <quería que, esperaba que, me pidió que> + <imperfecto de subjuntivo>.",
  folelse: "Følelsen eller vurderingen lå i fortid: <me alegré de que, era importante que> + <imperfecto de subjuntivo>.",
  tvil: "Tvilen eller frykten lå i fortid: <no creía que, dudaba que, temía que> + <imperfecto de subjuntivo>.",
  ellers: "Ord som <para que, antes de que, no había nadie que> og <buscaba un … que> krever konjunktiv. Fortellingen er i fortid, og da blir det <imperfecto de subjuntivo>.",
  comosi: "<Como si> (som om) får alltid <imperfecto de subjuntivo> om det som ikke er sant nå.",
  gustaria: "<Me gustaría que, preferiría que, sería mejor que> + <imperfecto de subjuntivo>, også når det gjelder framtida.",
  hoflig: "<Quisiera> er en høflig måte å si <quiero> på.",
  ojala: "<Ojalá> + <imperfecto de subjuntivo>: et ønske om noe som neppe er slik.",
  naa: "Hovedsetningen står i nåtid, så konjunktiven står også i nåtid."
};
const SIM = maler(`Mis padres querían que {S1} {estudiar:si!} medicina. | Foreldrene mine ville at {1} skulle studere medisin. | onske | yo tu el nosotros vosotros ellos | pr co im
Me gustaría que {S1} {venir:si!} con nosotros. | Jeg skulle ønske at {1} ble med oss. | gustaria | tu el vosotros ellos | pr fu im
Habla como si lo {saber:si!} todo. | Hun snakker som om hun visste alt. | comosi | el | pr su im
Esperaba que {S1} me {llamar:si!}. | Jeg håpet at {1} ville ringe meg. | onske | tu el vosotros ellos | pr im in
Era importante que {S1} {llegar:si!} a tiempo. | Det var viktig at {1} kom tidsnok. | folelse | | pr in im
No creía que {S1} {ser:si!} capaz de hacerlo. | Hun trodde ikke at {1} var i stand til å gjøre det. | tvil | yo tu nosotros vosotros ellos | pr fu pe
Me alegré de que {S1} {poder:si!} descansar. | Jeg ble glad for at {1} fikk hvile. | folelse | tu el vosotros ellos | pr in co
Ojalá {S1} {tener:si!} más tiempo. | Jeg skulle ønske at {1} hadde mer tid. | ojala | | pr im co
El director pidió que {S1} {hacer:si!} menos ruido. | Rektor ba om at {1} bråkte mindre. | onske | | pr in co
Sería mejor que {S1} {decir:si!} la verdad. | Det ville vært bedre om {1} sa sannheten. | gustaria | | pr in fu
Me trataban como si {ser:si!} un niño. | De behandlet meg som om jeg var et barn. | comosi | yo | pr im co
Nadie quería que {S1} {irse:si!} tan pronto. | Ingen ville at {1} skulle dra så tidlig. | onske | | pr in co
Temían que {S1} no {volver:si!}. | De fryktet at {1} ikke ville komme tilbake. | tvil | yo tu el nosotros vosotros | pr in fu
Preferiría que {S1} no {traer:si!} al perro. | Jeg ville foretrukket at {1} ikke tok med hunden. | gustaria | tu el vosotros ellos | pr im fu`, RSI, "Er hovedsetningen i fortid eller i <condicional>? Da går konjunktiven også i fortid.");
const SIB = bank(`[Quisiera~|Querré|Quise] hablar con la directora, por favor. | Jeg vil gjerne snakke med rektor, takk. | hoflig | querer, yo
Me miró como si yo [fuera~|era|soy] un fantasma. | Hun så på meg som om jeg var et spøkelse. | comosi | ser
Quiero que me [ayudes|ayudaras|ayudas] ahora mismo. | Jeg vil at du skal hjelpe meg nå med en gang. | naa | ayudar, tú
Quería que me [ayudaras~|ayudabas|ayudas]. | Jeg ville at du skulle hjelpe meg. | onske | ayudar, tú
Cuando era pequeño, mi madre no dejaba que [jugara~|juego|jugaba] en la calle. | Da jeg var liten, lot ikke moren min meg leke i gata. | onske | jugar
Lo escondimos para que nadie lo [encontrara~|encuentra|encontró]. | Vi gjemte den for at ingen skulle finne den. | ellers | encontrar
Buscaban un intérprete que [hablara~|habla|habló] quechua. | De lette etter en tolk som snakket quechua. | ellers | hablar
Nos fuimos antes de que [empezara~|empezó|empieza] la tormenta. | Vi dro før uværet begynte. | ellers | empezar
No había nadie que [conociera~|conoce|conoció] el camino. | Det var ingen som kjente veien. | ellers | conocer
Mi abuela siempre quiso que [aprendiéramos|aprendemos|aprendimos] a cocinar. | Bestemoren min ville alltid at vi skulle lære å lage mat. | onske | aprender, nosotros | aprendiésemos
Jonas gasta dinero como si [fuera~|es|sea] rico. | Jonas bruker penger som om han var rik. | comosi | ser
Ojalá [viviéramos|vivimos|viviríamos] más cerca. | Jeg skulle ønske vi bodde nærmere. | ojala | vivir, nosotros | viviésemos
Me gustaría que mis hijos [hablaran~|hablan|hablarán] dos idiomas. | Jeg skulle ønske at barna mine snakket to språk. | gustaria | hablar
Le dijeron que [esperara~|espera|esperó] en la sala. | De sa til ham at han skulle vente i rommet. | onske | esperar
Me extrañó que Thiago no [dijera~|dice|dijo] nada. | Jeg syntes det var rart at Thiago ikke sa noe. | folelse | decir
Llovía como si no [fuera~|era|es] a parar nunca. | Det regnet som om det aldri skulle slutte. | comosi | ir
Era una pena que el museo [estuviera~|estaba|está] cerrado. | Det var synd at museet var stengt. | folelse | estar
Sería una buena idea que lo [pusierais|ponéis|pondríais] por escrito. | Det ville vært en god idé om dere skrev det ned. | gustaria | poner, vosotros | pusieseis
Insistió en que [pagáramos|pagamos|pagaríamos] a medias. | Hun insisterte på at vi skulle dele regninga. | onske | pagar, nosotros | pagásemos
El guía nos pidió que no [tocáramos|tocamos|tocábamos] nada. | Guiden ba oss om ikke å røre noe. | onske | tocar, nosotros | tocásemos`, RSI, "Er hovedsetningen i fortid eller i <condicional>? Da går konjunktiven også i fortid.");
const SIV = ["tener", "ser", "ir", "estar", "hacer", "decir", "venir", "poder", "querer", "poner", "saber", "traer", "dar", "ver", "pedir", "sentir", "dormir", "leer", "vivir", "hablar", "comer", "llegar", "conocer"], SIL = ["hablar", "vivir", "comer", "llegar", "tener", "ser", "estar", "hacer", "poder", "decir"];
// Fra «ellos dijeron» til «yo dijera»
const siLag = (r, n) => { const v = r.av(n < 2 ? SIL : SIV), p = r.hel(0, 5), b = F.es.verb(v, "ellos", "indefinido"), R = F.es.verb(v, p, "subjimperfecto"), S = seForm(R), pr = ["yo", "tú", "ella", "nosotros", "vosotros", "ellos"][p];
  return n < 3 && r.sjanse(.6) ? V(`<ellos ${b}> → <que ${pr} …>\n\nHvilken form er riktig? Verbet er <${v}> (${F.es.betyr(v)}).`, R, [F.es.verb(v, p, "condicional"), F.es.verb(v, p, "subjuntivo"), F.es.verb(v, p, "imperfecto"), F.es.verb(v, (p + 1) % 6, "subjimperfecto")].filter((x, i, a) => x !== R && a.indexOf(x) === i).slice(0, 3), [{ t: `<${b}> uten <-ron>, pluss endelsen: <${R}> (eller <${S}>).` }], { ...ES, hint: "Ta bort <-ron>, og legg til <-ra> med endelsen for personen." })
    : TE(n > 1 ? `<Escribe la forma que falta: ellos ${b} → que ${pr} …>` : `<ellos ${b}> → <que ${pr} …>\n\nSkriv formen som mangler.`, [R, S, `que ${pr} ${R}`, `que ${pr} ${S}`, `${pr} ${R}`, `${pr} ${S}`], [{ t: `<${b}> uten <-ron>, pluss endelsen: <${R}> (eller <${S}>).` }, ...(p === 3 ? [{ t: "<Nosotros> har alltid aksent på vokalen foran <-ramos>." }] : []), { t: RSI.lag }], { ...ES, hint: `Ta bort <-ron>, og legg til <-ra> med endelsen for personen.${p === 3 ? " Husk aksenten." : ""}` }); };
const SIS = spm(`v Hvilken form bygger <imperfecto de subjuntivo> på? | <ellos> i <indefinido> (<tuvieron>) | <yo> i <presente> (<tengo>) | <yo> i <imperfecto> (<tenía>) | infinitiv (<tener>) || <Tuvieron> → <tuvie-> → <tuviera>.
s <Tuviera> og <tuviese> betyr det samme. | V || Begge er riktige. <-ra> er vanligst når folk snakker, særlig i Latin-Amerika.
v <Quisiera un café.> Hva er dette? | En høflig bestilling | Et minne fra i går | En klage | En ordre || <Quisiera> er mildere enn <quiero>.
V ¿De qué verbo es «fuera» en «como si fuera de noche»? | ser | ir | estar | hacer || <Ser de noche> = være natt. <Fuera> kan også komme av <ir>: <Me pidió que fuera al médico.>
V ¿De qué verbo es «fuera» en «quería que fuera al dentista»? | ir | ser | estar | venir || Gå til tannlegen: <ir al dentista>. <Ser> og <ir> er like her.
V ¿Qué frase es la más educada? | Quisiera hacerle una pregunta. | Quiero hacerle una pregunta. | Te quiero hacer una pregunta. | Una pregunta. || <Quisiera> og <le> (<usted>) gir den høfligste tonen.
V ¿Cómo sigue? «Mi profesor quería que nosotros…» | escribiéramos un diario. | escribimos un diario. | escribíamos un diario. | escribir un diario. || <Quería que> + <imperfecto de subjuntivo>.
V ¿Cómo sigue? «Mi profesor quiere que nosotros…» | escribamos un diario. | escribiéramos un diario. | escribimos un diario. | escribir un diario. || Hovedsetningen er i nåtid, og da er konjunktiven det også.
V ¿Cómo sigue? «Me gustaría que mañana…» | hiciera sol. | hace sol. | hará sol. | hacer sol. || <Me gustaría que> får <imperfecto de subjuntivo> selv om det gjelder i morgen.
P Relaciona el indefinido con la forma de subjuntivo. | tuvieron = tuviera / fueron = fuera / dijeron = dijera / hicieron = hiciera / pudieron = pudiera / durmieron = durmiera || Uregelrettheten følger med fra <indefinido>.
P Koble setningene i nåtid og fortid. | Quiero que vengas. = Quería que vinieras. / Espero que llames. = Esperaba que llamaras. / Me pide que lea. = Me pidió que leyera. / No creo que sepa. = No creía que supiera. || Går hovedsetningen i fortid, følger konjunktiven etter.
M Trykk på setningen som er feil. | Me pidió que fuera. / Me pide que vaya. / Me pidió que iba. / Me gustaría que fueras. | 2 || <Me pidió que fuera.>
M Trykk på setningen som er feil. | Habla como si fuera mi jefe. / Actúa como si tuviera prisa. / Corre como si tiene miedo. / Come como si no hubiera un mañana. | 2 || <Como si tuviera miedo.>
F ¿Qué formas son del imperfecto de subjuntivo? | quisieras ; hablásemos ; fueran ; pusiera | querrías ; hablaremos ; fueron ; pondría || Se etter <-ra> eller <-se> med stammen fra <indefinido>.
F ¿Qué frases son correctas? | Quería que lo supieras. ; Quiero que lo sepas. | Quería que lo sabes. ; Quiero que lo supieras ya. || Nåtid med nåtid, fortid med fortid.
C Hvilken form kommer etter? | presente de subjuntivo: Es necesario que … ; Espero que … ; Dile que … / imperfecto de subjuntivo: Era necesario que … ; Me gustaría que … ; Le dije que … (en beskjed) ; Como si … || Nåtid styrer nåtid. Fortid og <condicional> styrer <imperfecto de subjuntivo>.
G Completa la historia de Camila. | Mi abuela quería que yo [aprendiera|aprendo|aprendí] a bailar. Me llevó a una clase donde todos bailaban como si lo [hubieran|han|habían] hecho siempre. El profesor me pidió que no [mirara|miro|miraba] al suelo. || <Quería que, como si, me pidió que> krever konjunktiv i fortid. <Hubieran hecho> er «hadde gjort» i konjunktiv. Den formen kommer i «Hvis jeg hadde visst det».
G Completa el correo formal. | Estimado señor Vidal: [Quisiera|Quiero que|Querré que] pedirle un favor. Me gustaría que me [enviara|envía|enviará] el programa del curso. Sería útil que [incluyera|incluye|incluirá] las fechas de los exámenes. || Formelle e-poster er fulle av denne formen, fordi den er høflig.
G Escribe los verbos (ser, hacer, tener). | Me trataba como si [fuera=fuese] su hermano pequeño. Un día le pedí que no me [hiciera=hiciese] más la cama. Me gustaría que mi casa [tuviera=tuviese] una habitación más. || <Como si fuera, le pedí que no hiciera, me gustaría que tuviera>.
G Escribe los verbos (poder, decir, ir). | Ojalá [pudiera=pudiese] quedarme. Mi jefe me pidió que no [dijera=dijese] nada y que [fuera=fuese] a su despacho. || <Ojalá pudiera, me pidió que no dijera, que fuera>.`);
const SIO = OV(obank(`Jeg vil gjerne ha et bord til to. (høflig, <querer>) | (Yo) [quisiera/querría/quería] una mesa para dos. | quise/que
Hun ville at jeg skulle komme. | (Ella) quería que (yo) viniera~. = (Ella) quería que (yo) fuera~. = (Ella) quería que (yo) llegara~. | venga/venía
Han snakker som om han var sjefen. | (Él) habla como si fuera~ el jefe. | es/sea
Jeg skulle ønske at du var her. | Me gustaría que (tú) estuvieras~ aquí. = Ojalá estuvieras~ aquí. = Quisiera que estuvieras~ aquí. | estás/fueras
Læreren ba oss lese boka. | El profesor nos pidió que leyéramos el libro. = El profesor nos pidió que leyésemos el libro. = La profesora nos pidió que leyéramos el libro. = La profesora nos pidió que leyésemos el libro. = [El profesor/La profesora] nos pidió leer el libro. | leímos/leamos
Jeg håpet at det ikke ville regne. | (Yo) esperaba que no lloviera~. = (Yo) esperaba que no fuera~ a llover. | llueva/llovía
Det var ingen som visste svaret. | No había nadie que supiera~ la respuesta. = Nadie sabía la respuesta. | sepa/supo
De behandler meg som om jeg var et barn. | (Ellos) me tratan como si (yo) fuera~ [un niño/una niña]. = (Ellos) me tratan como si (yo) fuera~ [un crío/una cría]. | soy/estuviera
Vi dro før de kom. (<irse, llegar>) | Nos fuimos antes de que (ellos) llegaran~. = Nos fuimos antes de que (ellos) vinieran~. | llegaron/lleguen
Det ville vært bedre om du sov mer. | Sería mejor que (tú) durmieras~ más. = Sería mejor si (tú) durmieras~ más. | duermes/dormirías`));
ferd({ id: "es12-subjimp", kap: K2, navn: "Formene: tuviera, fuera, dijera", ikon: "-ra", om: "Imperfecto de subjuntivo: konjunktiven du trenger om fortid, drømmer og høflige ønsker.",
  forklar: () => [
    { t: "Formen ser ny ut, men du kan den nesten alt. Ta <ellos>-formen i <indefinido>, kutt <-ron>, og sett på <-ra>:", f: tab([["ellos, indefinido", "kutt", "ny form"], ["<hablaron>", "<habla->", "<hablara>"], ["<tuvieron>", "<tuvie->", "<tuviera>"], ["<dijeron>", "<dije->", "<dijera>"], ["<fueron>", "<fue->", "<fuera>"]]) },
    { t: "Alle verb følger den regelen, uten unntak. Merk aksenten på <nosotros>.", f: F.es.skjema("tener", "subjimperfecto") },
    { t: "Det finnes også en form på <-se>: <tuviese, tuvieses, tuviese …> Den betyr det samme. Velg <-ra>, men kjenn igjen begge.", f: bokser([["<tuviera>", "vanligst i tale", "bla"], ["<tuviese>", "like riktig, mest i Spania og i skrift", "gronn"]]) },
    { t: "Når brukes den? Når hovedsetningen som styrer konjunktiven, står i fortid eller i <condicional>:", f: linjer([[["Quiero", "bla", "nå"], "que", ["vengas", "bla"], "."], [["Quería", "rod", "da"], "que", ["vinieras", "rod"], "."], [["Me gustaría", "gul", "ville likt"], "que", ["vinieras", "gul"], "."]]) },
    { t: "Og alltid etter <como si> (som om): <Habla como si lo supiera todo.> Den høflige formen <quisiera> kjenner du fra restauranter: <Quisiera reservar una mesa.>" }
  ],
  oppgave: grader([[siLag, M.fyll(SIM), av(SIS), siLag, B.fyll(SIB)], [siLag, M.fyll(SIM), B.fyll(SIB), av(SIS), M.velg(SIM)], [siLag, M.skriv(SIM), B.velg(SIB), av(SIS), SIO.bygg, B.fylle(SIB, 2)], [M.skriv(SIM), B.skriv(SIB), av(SIS), M.rett(SIM), SIO.bygg, siLag], [M.rett(SIM), B.skriv(SIB), SIO.skriv, av(SIS), SIO.skriv, B.rett(SIB)]]),
  rask: (r, n) => { const v = r.av(SIV), p = r.hel(0, 5), f = t => F.es.verb(v, p, t), R = f("subjimperfecto"), pr = ["yo", "tú", "ella", "nosotros", "vosotros", "ellos"][p]; return { q: `<Quería que ${pr} ___> (<${v}>)`, svar: R, feil: [...new Set([f("subjuntivo"), f("condicional"), f("imperfecto")])].filter(x => x !== R) }; } });

/* ---------- Hvis … : tenkt situasjon nå ---------- */
const RHV = {
  tenkt: "Det er ikke slik: <si> + <imperfecto de subjuntivo>, og <condicional> i hovedsetningen.",
  ekte: "Det kan godt skje: <si> + nåtid, og nåtid, <futuro> eller imperativ i hovedsetningen.",
  aldri: "Etter <si> (hvis) står det aldri <condicional>, <futuro> eller konjunktiv i nåtid.",
  raad: "<Yo que tú, yo en tu lugar> + <condicional>: «hvis jeg var deg, ville jeg …».",
  sporsi: "Her betyr <si> «om» (<no sé si, me pregunto si>). Da kan <futuro> og <condicional> brukes."
};
const HVM = maler(`Si {tener:si!} más dinero, {viajar:co!} más. | Hvis {1} hadde mer penger, ville {1} reist mer. | tenkt
Si {ser:si!} invisible, {escuchar:co!} a los vecinos. | Hvis {1} var usynlig, ville {1} lyttet til naboene. | tenkt | yo tu el
Si {vivir:si!} en el centro, no {necesitar:co!} coche. | Hvis {1} bodde i sentrum, ville {1} ikke trengt bil. | tenkt
Si {tener:pr!} tiempo mañana, {ir:fu!} al museo. | Hvis {1} har tid i morgen, skal {1} gå på museet. | ekte
Si {saber:si!} cantar, {empezar:co!} un grupo. | Hvis {1} kunne synge, ville {1} startet et band. | tenkt
Si {S2} {estar:si:2!} aquí, {S1} {estar:co!} más tranquilo. | Hvis {2} var her, ville jeg vært roligere. | tenkt | yo-tu yo-el yo-vosotros yo-ellos
{dormir:co!} mejor si {apagar:si!} el móvil. | {1} ville sovet bedre hvis {1} slo av mobilen. | tenkt
Si {S2} me {pedir:si:2!} perdón, lo {olvidar:co!} todo. | Hvis {2} ba meg om unnskyldning, ville jeg glemt alt. | tenkt | yo-tu yo-el yo-vosotros yo-ellos
Si {perder:pr!} el autobús, {llamar:fu!} a un taxi. | Hvis {1} mister bussen, ringer {1} etter en taxi. | ekte
Si {poder:si!} elegir, {trabajar:co!} desde casa. | Hvis {1} kunne velge, ville {1} jobbet hjemmefra. | tenkt
¿Qué {hacer:co!} si {encontrar:si!} una cartera en la calle? | Hva ville {1} gjort hvis {1} fant en lommebok på gata? | tenkt | tu el vosotros ellos
Si no {trabajar:si!} los sábados, {aprender:co!} a tocar el violín. | Hvis {1} ikke jobbet på lørdager, ville {1} lært å spille fiolin. | tenkt
Si {decir:si!} lo que {pensar:pr}, {tener:co!} problemas. | Hvis {1} sa det {1} tenker, ville {1} fått problemer. | tenkt`, RHV, "Er det noe som kan skje, eller noe du bare tenker deg?");
const HVB = bank(`Si [fuera~|sería|soy] tú, aceptaría el trabajo. | Hvis jeg var deg, ville jeg sagt ja til jobben. | tenkt | ser, yo
Si mañana hace buen tiempo, [comeremos|comeríamos|comiéramos] en el jardín. | Hvis det blir fint vær i morgen, spiser vi i hagen. | ekte | comer, nosotros, futuro | comemos
Yo que tú, no [diría|dijera|digo] nada. | Hvis jeg var deg, ville jeg ikke sagt noe. | raad | decir, yo
Si la casa no [costara~|costaría|cuesta] tanto, la compraríamos hoy. | Hvis huset ikke kostet så mye, ville vi kjøpt det i dag. | tenkt | costar
Si [tienes|tendrás|tengas] frío, cierra la ventana. | Hvis du fryser, så lukk vinduet. | ekte | tener, tú
No sé si [vendrá|viniera|venir] mucha gente. | Jeg vet ikke om det kommer mye folk. | sporsi | venir, futuro | viene
¿Qué [harías|hicieras|haces] si te quedaras sin trabajo? | Hva ville du gjort hvis du mistet jobben? | tenkt | hacer, tú
Si todo el mundo [pensara~|pensaría|piensa] igual, la vida sería muy aburrida. | Hvis alle tenkte likt, ville livet vært veldig kjedelig. | tenkt | pensar
Si Andrés me lo [pidiera~|pediría|pida], le ayudaría. | Hvis Andrés ba meg om det, ville jeg hjulpet ham. | tenkt | pedir
Yo en tu lugar [hablaría|hablara|hablo] con un abogado. | I ditt sted ville jeg snakket med en advokat. | raad | hablar
Si no [estudias|estudiarás|estudies], no aprobarás. | Hvis du ikke studerer, består du ikke. | ekte | estudiar, tú
Si [hubiera~|habría|hay] un tren nocturno, no iríamos en avión. | Hvis det fantes et nattog, ville vi ikke tatt fly. | tenkt | haber
Si te [tocara~|tocaría|toque] la lotería, ¿dejarías el trabajo? | Hvis du vant i lotto, ville du sluttet i jobben? | tenkt | tocar
El mundo sería mejor si la gente [escuchara~|escucharía|escucha] más. | Verden ville vært bedre hvis folk lyttet mer. | tenkt | escuchar
Me pregunto si [sabrán|supieran|saber] la verdad. | Jeg lurer på om de vet sannheten. | sporsi | saber, ellos, futuro | saben
Si mi habitación [tuviera~|tendría|tiene] ventana, no me quejaría. | Hvis rommet mitt hadde vindu, ville jeg ikke klaget. | tenkt | tener
Si [pudieras|podrías|puedes] cenar con una persona del pasado, ¿a quién invitarías? | Hvis du kunne spise middag med en person fra fortida, hvem ville du invitert? | tenkt | poder, tú | pudieses
Camila [se iría|se fuera|se va] a vivir a la costa si encontrara trabajo allí. | Camila ville flyttet til kysten hvis hun fant arbeid der. | tenkt | irse
Si nadie [usara~|usaría|use] el coche, se oirían los pájaros. | Hvis ingen brukte bil, ville man hørt fuglene. | tenkt | usar
Si [llegáis|llegaréis|lleguéis] tarde, no esperaremos. | Hvis dere kommer for sent, venter vi ikke. | ekte | llegar, vosotros`, RHV, "Er det noe som kan skje, eller noe du bare tenker deg?");
const HVS = spm(`v <Si gano, te invito.> og <Si ganara, te invitaría.> Hva er forskjellen? | Den andre er mye mindre sannsynlig | Den andre er i fortid | Den første er høfligere | Det er ingen forskjell || Nåtid: Det kan skje. <Imperfecto de subjuntivo>: Du bare tenker deg det.
s <Si tendría dinero, viajaría> er riktig spansk. | F || Man hører det i noen områder, men i skriftlig standardspråk heter det <si tuviera>. Aldri <condicional> etter <si> når det betyr «hvis».
v <Si no fuera por ti, no estaría aquí.> Hva betyr det? | Hadde det ikke vært for deg, var jeg ikke her | Hvis du ikke drar, blir jeg | Jeg er her for å hente deg | Uten deg ville jeg hatt det bedre || <Si no fuera por …> er et fast uttrykk.
v <Yo que tú, lo dejaría.> Hva er dette? | Et råd | Et løfte | Et spørsmål | En ordre || <Yo que tú> = hvis jeg var deg.
V ¿Cómo sigue? «Si tuviera tres deseos,…» | pediría tiempo, salud y una bicicleta. | pido tiempo, salud y una bicicleta. | pidiera tiempo, salud y una bicicleta. | pediré tiempo, salud y una bicicleta. || Hovedsetningen får <condicional>.
V ¿Cómo sigue? «Si mañana me siento mejor,…» | iré a clase. | iría a clase. | fuera a clase. | he ido a clase. || Det kan godt skje: nåtid + <futuro>.
V ¿Cómo sigue? «No me aburriría tanto si…» | viviera en otra ciudad. | viviría en otra ciudad. | vivo en otra ciudad. | viva en otra ciudad. || Etter <si>: <imperfecto de subjuntivo>.
V ¿Qué frase es un consejo? | Yo en tu lugar, no firmaría. | Si firmo, te aviso. | No sé si firmar. | Si firmaran todos, ganaríamos. || <Yo en tu lugar>: «i ditt sted».
V ¿En qué frase «si» significa «om» y no «hvis»? | No sé si tengo tiempo. | Si tengo tiempo, voy. | Si tuviera tiempo, iría. | Voy si tengo tiempo. || <No sé si …> er et indirekte spørsmål.
P Koble delene. | Si fuera más alta, = jugaría al baloncesto. / Si hace frío, = ponte el abrigo. / Si supiera su número, = la llamaría. / Si me levanto tarde, = no desayuno. || Se på verbet etter <si>: konjunktiv går med <condicional>, nåtid med nåtid eller imperativ.
P Koble delene. | Si tuviera jardín, = plantaría tomates. / Si no tienes prisa, = quédate a comer. / Si hablaras más despacio, = te entendería. / Si llueve el domingo, = veremos una serie. || <Tuviera, hablaras> går med <condicional>. <Tienes, llueve> går med imperativ og <futuro>.
M Trykk på setningen som er feil. | Si quieres, vamos. / Si quisieras, iríamos. / Si querrías, iríamos. / Iríamos si quisieras. | 2 || Aldri <condicional> etter <si>: <Si quisieras, iríamos.>
M Trykk på setningen som er feil. | Si llueve, me quedo. / Si lloverá, me quedaré. / Si lloviera, me quedaría. / No sé si lloverá. | 1 || Aldri <futuro> etter <si> = hvis. I <No sé si lloverá> betyr <si> «om».
F ¿Qué frases hablan de algo imaginario? | Si fuera rico, no trabajaría. ; Si tuviéramos un barco, daríamos la vuelta al mundo. | Si eres amable, te ayudarán. ; Si tengo hambre, como. || <Fuera, tuviéramos> er tenkt.
F ¿Qué frases son correctas? | ¿Qué harías si fueras yo? ; Si pudiera, te lo diría. ; Si puedo, te lo diré. | Si podría, te lo diría. || Aldri <condicional> etter <si> = hvis.
C Kan det skje, eller er det bare tenkt? | kan skje: Si apruebo, lo celebramos. ; Si me llamas, voy. ; Si nieva, no hay clase. / bare tenkt: Si fuera pájaro, volaría al sur. ; Si me llamaras, iría. ; Si nevara en Sevilla, nadie lo creería. || Nåtid etter <si>: kan skje. <Imperfecto de subjuntivo>: tenkt.
G Completa el artículo de la revista escolar. | ¿Qué haríamos si un día no [hubiera|habría|hay] internet? La mayoría [hablaría|hablara|habla] más con su familia, según nuestra encuesta. «Yo [dormiría|durmiera|duermo] todo el día», dice un alumno de segundo. || Alt er tenkt. <Hubiera> etter <si>, ellers <condicional>.
G Completa el chat. | —Si [tienes|tuvieras|tendrías] un rato esta tarde, llámame. —Si no [tuviera|tendría|tenga] examen mañana, te llamaría ahora mismo. —Entonces, si [apruebas|aprobaras|aprobarás], cenamos el viernes. || Første og siste kan skje. Den midterste er tenkt: Hun har faktisk eksamen.
G Completa el consejo. | Yo que tú, [hablaría|hablara|hablo] con la casera. Si no te [hiciera|haría|haga] caso, buscaría otra habitación. Y si [necesitas|necesitarás|necesites] ayuda con la mudanza, avísame. || <Yo que tú> + <condicional>, tenkt situasjon, og til slutt noe som kan skje. <La casera> er hun som leier ut.
G Escribe los verbos (ser, vivir, tener). | Si mi abuelo [fuera=fuese] más joven, [viviría] en el campo. Siempre dice: «Si [tienes] salud, lo tienes todo». || To tenkte situasjoner, og et ordtak i nåtid.
G Escribe los verbos (poder, hacer, ser). | Si [pudiera=pudiese] cambiar una cosa del instituto, [haría] las clases más cortas. También [sería] buena idea empezar a las nueve. || <Si pudiera>, og <condicional> i resten.`);
const HVT = L(`Si tengo tiempo, leo. | Si [tuviera~] tiempo, [leería]. | Hvis jeg hadde tid, ville jeg lest.
Si hace sol, comemos fuera. | Si [hiciera~] sol, [comeríamos] fuera. | Hvis det var sol, ville vi spist ute.
Si me llamas, voy. | Si me [llamaras~], [iría]. | Hvis du ringte meg, ville jeg kommet.
Si puedo, te ayudo. | Si [pudiera~], te [ayudaría]. | Hvis jeg kunne, ville jeg hjulpet deg.
Si lo sabemos, lo decimos. | Si lo [supiéramos=supiésemos], lo [diríamos]. | Hvis vi visste det, ville vi sagt det.
Si vienen pronto, cenan con nosotros. | Si [vinieran~] pronto, [cenarían] con nosotros. | Hvis de kom tidlig, ville de spist middag med oss.
Si eres amable, tienes amigos. | Si [fueras~] amable, [tendrías] amigos. | Hvis du var hyggelig, ville du hatt venner.
Si hay nieve, esquiamos. | Si [hubiera~] nieve, [esquiaríamos]. | Hvis det var snø, ville vi gått på ski.
Si dormís más, aprendéis mejor. | Si [durmierais~] más, [aprenderíais] mejor. | Hvis dere sov mer, ville dere lært bedre.
Si pongo la mesa, Hugo friega. | Si [pusiera~] la mesa, Hugo [fregaría]. | Hvis jeg dekket bordet, ville Hugo vasket opp.
Si Ana conduce, llegamos antes. | Si Ana [condujera~], [llegaríamos] antes. | Hvis Ana kjørte, ville vi kommet tidligere fram.
Si quieren, pueden hacerlo. | Si [quisieran~], [podrían] hacerlo. | Hvis de ville, kunne de gjort det.
Si no tienes prisa, te quedas. | Si no [tuvieras~] prisa, te [quedarías]. | Hvis du ikke hadde det travelt, ville du blitt.
Si vemos una estrella fugaz, pedimos un deseo. | Si [viéramos=viésemos] una estrella fugaz, [pediríamos] un deseo. | Hvis vi så et stjerneskudd, ville vi ønsket oss noe.
Si traes el postre, hago café. | Si [trajeras~] el postre, [haría] café. | Hvis du tok med dessert, ville jeg laget kaffe.`).map(x => del(x));
// Gjør setningen om fra noe som kan skje, til noe man bare tenker seg
const hvTenk = (r, n) => { const [a, t, nb] = r.av(HVT), ren = t.replace(/\[([^\]=~]+)[^\]]*\]/g, "$1"); return FY(n > 1 ? `<Ahora es solo un sueño. Transforma la frase: «${a}»>` : `Gjør om «<${a}>» til noe man bare tenker seg.`, t, [{ t: `<${ren}> (${nb})` }, { t: RHV.tenkt }], { hint: `På norsk: «${nb}» Først konjunktiven, så <condicional>.` }); };
const HVO = OV(obank(`Hvis jeg var deg, ville jeg sovet. | Si (yo) fuera~ tú, dormiría. = Yo que tú, dormiría. = Yo en tu lugar, dormiría. | sería/soy
Hvis jeg hadde tid, ville jeg lest mer. | Si (yo) tuviera~ tiempo, leería más. | tendría/leyera
Hvis det regner, blir vi hjemme. | Si llueve, nos quedamos en casa. = Si llueve, nos quedaremos en casa. = Si llueve, nos vamos a quedar en casa. | lloviera/llueva
Hva ville du gjort? | ¿Qué harías (tú)? = ¿Qué hubieras hecho (tú)? = ¿Qué habrías hecho (tú)? | hicieras/haces
Hvis vi bodde i Sevilla, ville vi spist middag ute hver dag. (<cenar fuera>) | Si viviéramos en Sevilla, cenaríamos fuera todos los días. = Si viviésemos en Sevilla, cenaríamos fuera todos los días. = Si viviéramos en Sevilla, cenaríamos fuera cada día. | viviríamos/vivimos
Jeg ville kjøpt den hvis den var billigere. (<el coche>) | (Yo) lo compraría si fuera~ más barato. = Si fuera~ más barato, lo compraría. | sería/la
Hvis du vil, kan vi gå på kino. | Si quieres, podemos ir al cine. | quisieras/querrías
Jeg vet ikke om hun kommer. | (Yo) no sé si (ella) [viene/vendrá]. = (Yo) no sé si (ella) va a venir. | vengo/viniera
Hvis alle hjalp til, ville vi blitt ferdige før. (<ayudar, terminar>) | Si todos ayudaran~, terminaríamos antes. = Si todo el mundo ayudara~, terminaríamos antes. = Si todos ayudáramos, terminaríamos antes. = Si todos ayudásemos, terminaríamos antes. | ayudarían/terminamos
I ditt sted ville jeg sagt sannheten. | (Yo) en tu lugar, diría la verdad. = Yo que tú, diría la verdad. = Si (yo) fuera~ tú, diría la verdad. | dijera/digo`));
ferd({ id: "es12-hvis", kap: K2, navn: "Hvis jeg hadde tid, ville jeg …", ikon: "si …", om: "Si tuviera tiempo, viajaría: snakk om det som ikke er slik, men kunne vært det.",
  forklar: () => [
    { t: "Spansk har to slags «hvis». Enten kan det godt skje, eller så bare tenker du deg det.", f: linjer([[["Si tengo", "bla", "nåtid"], "tiempo,", ["iré", "bla", "futuro"], "al cine."], [["Si tuviera", "rod", "imperfecto de subjuntivo"], "tiempo,", ["iría", "rod", "condicional"], "al cine."]]) },
    { t: "Den andre sier samtidig: «Men jeg har ikke tid.» Oppskriften er fast, og leddene kan bytte plass: <Iría al cine si tuviera tiempo.> Kommaet trengs bare når <si> står først.", f: bokser([["<si> + <tuviera>", "det som ikke er slik", "rod"], ["<iría>", "det som da ville skjedd", "gul"]]) },
    { t: "<Si> og <condicional> skal aldri stå i samme ledd. Det er den vanligste feilen, fordi «ville» og «hadde» ligner på norsk.", f: feilrett([["Si tendría dinero, viajaría.", "Si tuviera dinero, viajaría."], ["Si seré rico, …", "Si soy rico, … / Si fuera rico, …"]]) },
    { t: "Til råd brukes ofte en kortform uten <si>: <Yo que tú, hablaría con él.> <Yo en tu lugar, esperaría.> Begge betyr «hvis jeg var deg».", f: prat([["Mateo", "No sé si aceptar el trabajo."], ["Lucía", "Yo que tú, lo aceptaría."]]) },
    { t: "Når <si> betyr «om» i et indirekte spørsmål, gjelder ikke regelen: <No sé si vendrá.> <Me preguntó si iría.>" }
  ],
  oppgave: grader([[M.fyll(HVM), B.fyll(HVB), av(HVS), M.fyll(HVM)], [M.fyll(HVM), M.velg(HVM), B.fyll(HVB), av(HVS), hvTenk], [M.skriv(HVM), hvTenk, B.velg(HVB), av(HVS), HVO.bygg, B.fylle(HVB, 2)], [M.skriv(HVM), B.skriv(HVB), M.rett(HVM), av(HVS), HVO.bygg, hvTenk], [M.skriv(HVM), B.rett(HVB), HVO.skriv, av(HVS), HVO.skriv, M.skriv(HVM)]]),
  rask: M.rask(HVM) });

/* ---------- Hvis … hadde: det er for sent ---------- */
const RHH = {
  sent: "Det er for sent å endre: <si> + <hubiera> + partisipp, og <habría> eller <hubiera> + partisipp i hovedsetningen.",
  naa: "Årsaken ligger i fortid, men følgen er nå: <si> + <hubiera> + partisipp, og <condicional> i hovedsetningen.",
  burde: "«Burde ha», «kunne ha»: <debería haber>, <podría haber> eller <tendría que haber> + partisipp.",
  bebreid: "<Haber> + partisipp i <condicional> alene: «ville ha gjort». Resten av tanken er underforstått.",
  ojala: "<Ojalá> + <hubiera> + partisipp: «jeg skulle ønske at … hadde».",
  desi: "<De haber> + partisipp kan erstatte <si hubiera> + partisipp: <De haberlo sabido …>",
  part: "Partisippet etter <haber> endrer seg aldri: <Ella habría venido.>"
};
const HHM = maler(`Si {estudiar:sp!} más, {conseguir:cp!} la beca. | Hvis {1} hadde studert mer, ville {1} ha fått stipendet. | sent
Si {salir:sp!} antes, no {perder:cp!} el tren. | Hvis {1} hadde dratt tidligere, ville {1} ikke ha mistet toget. | sent
Si lo {saber:sp!}, no {decir:cp!} nada. | Hvis {1} hadde visst det, ville {1} ikke ha sagt noe. | sent
Si {S2} me {llamar:sp:2!}, yo {ir:cp!} enseguida. | Hvis {2} hadde ringt meg, ville jeg ha kommet med en gang. | sent | yo-tu yo-el yo-vosotros yo-ellos
Si {comer:sp!} algo, ahora no {tener:co!} hambre. | Hvis {1} hadde spist noe, ville {1} ikke vært sulten nå. | naa | | pr fu pe
{comprar:cp!} las entradas si {tener:sp!} dinero. | {1} ville ha kjøpt billettene hvis {1} hadde hatt penger. | sent
Si no {beber:sp!} tanto café, {dormir:cp!} mejor. | Hvis {1} ikke hadde drukket så mye kaffe, ville {1} ha sovet bedre. | sent
Si {leer:sp!} el mensaje, no {llegar:cp!} tan tarde. | Hvis {1} hadde lest meldingen, ville {1} ikke ha kommet så sent. | sent
Si {S2} no me {ayudar:sp:2!}, yo no {terminar:cp!} nunca. | Hvis {2} ikke hadde hjulpet meg, ville jeg aldri ha blitt ferdig. | sent | yo-tu yo-el yo-vosotros yo-ellos
Si {elegir:sp!} ese trabajo, ahora {vivir:co!} en Chile. | Hvis {1} hadde valgt den jobben, ville {1} bodd i Chile nå. | naa | | pr fu pe
Si {ver:sp!} el cartel, {seguir:cp!} otro camino. | Hvis {1} hadde sett skiltet, ville {1} ha fulgt en annen vei. | sent
Ojalá {hacer:sp!} más preguntas. | Jeg skulle ønske at {1} hadde stilt flere spørsmål. | ojala | tu el vosotros ellos
Si {escuchar:sp!} el pronóstico, {traer:cp!} un paraguas. | Hvis {1} hadde hørt på værmeldingen, ville {1} ha tatt med paraply. | sent
Si no {acostarse:sp!} tan tarde, no {perder:cp!} el avión. | Hvis {1} ikke hadde lagt seg så sent, ville {1} ikke ha mistet flyet. | sent | el ellos`, RHH, "Er det for sent å endre på det? Da trengs <hubiera> eller <habría> og et partisipp.");
const HHB = bank(`Si [hubiera|habría|había] hecho más frío, el río se habría helado. | Hvis det hadde vært kaldere, ville elva ha frosset til. | sent | haber | hubiese
Yo no lo [habría hecho|haré hecho|había hacer] así. | Jeg ville ikke ha gjort det slik. | bebreid | hacer, yo | hubiera hecho / hubiese hecho
[Deberías haber|Debes haber que|Deberías] llamado antes. | Du burde ha ringt før. | burde
Si no fuera tan tímido, ya te [habría hablado|hablo|hablara]. | Hvis han ikke var så sjenert, ville han ha snakket til deg alt. | bebreid | hablar, él | hubiera hablado / hubiese hablado
Ojalá no lo [hubiera dicho|habría dicho|he dicho]. | Jeg skulle ønske jeg ikke hadde sagt det. | ojala | decir, yo | hubiese dicho
Si Amina no hubiera aprendido español, no [habría conocido|conoce|conociera] a Camila. | Hvis Amina ikke hadde lært spansk, ville hun ikke ha blitt kjent med Camila. | sent | conocer | hubiera conocido / hubiese conocido
Si me hubieras escuchado, ahora no [estarías|estés|estuviste] en este lío. | Hvis du hadde hørt på meg, ville du ikke vært i denne knipa nå. | naa | estar, tú
Podríamos [haber cogido|haber coger|haciendo cogido] un taxi. | Vi kunne ha tatt en taxi. | burde | coger | haber tomado
Me habría gustado [conocer|conocido|conocí] a mi bisabuela. | Jeg skulle gjerne ha kjent oldemoren min. | bebreid | conocer | haber conocido
De [haberlo sabido|saberlo sabido|habría sabido], me habría quedado en casa. | Hadde jeg visst det, ville jeg ha blitt hjemme. | desi
Nadie [habría imaginado|imaginara|había imaginar] un final así. | Ingen ville ha tenkt seg en slik slutt. | bebreid | imaginar | hubiera imaginado / hubiese imaginado
Si el capitán no [hubiera visto|habría visto|ha visto] el iceberg, el barco se habría hundido. | Hvis kapteinen ikke hadde sett isfjellet, ville skipet ha sunket. | sent | ver | hubiese visto
Si las chicas hubieran [venido|venidas|venir], lo habríamos pasado mejor. | Hvis jentene hadde kommet, ville vi hatt det morsommere. | part | venir
Tendrías que haberme [avisado|avisar|avisando]. | Du skulle ha sagt fra til meg. | burde | avisar
Si no hubiéramos tenido mapa, todavía [estaríamos|estamos|estemos] en la montaña. | Hvis vi ikke hadde hatt kart, ville vi fortsatt vært på fjellet. | naa | estar, nosotros
Sin tu ayuda no lo [habría conseguido|he conseguir|consiguiera]. | Uten hjelpen din ville jeg ikke ha klart det. | bebreid | conseguir, yo | hubiera conseguido / hubiese conseguido`, RHH, "Har det alt skjedd, så det er for sent å endre?");
const HHT = L(`No me llamaste y no fui. | Si me [hubieras llamado=hubieses llamado], [habría ido=hubiera ido=hubiese ido]. | Hvis du hadde ringt meg, ville jeg ha kommet.
No estudió y suspendió. | Si [hubiera estudiado=hubiese estudiado], no [habría suspendido=hubiera suspendido=hubiese suspendido]. | Hvis hun hadde studert, ville hun ikke ha strøket.
Llovió y cancelaron el concierto. | Si no [hubiera llovido=hubiese llovido], no [habrían cancelado=hubieran cancelado=hubiesen cancelado] el concierto. | Hvis det ikke hadde regnet, ville de ikke ha avlyst konserten.
Salimos tarde y perdimos el vuelo. | Si [hubiéramos salido=hubiésemos salido] antes, no [habríamos perdido=hubiéramos perdido=hubiésemos perdido] el vuelo. | Hvis vi hadde dratt tidligere, ville vi ikke ha mistet flyet.
No leí el correo y no me enteré. | Si [hubiera leído=hubiese leído] el correo, me [habría enterado=hubiera enterado=hubiese enterado]. | Hvis jeg hadde lest e-posten, ville jeg ha fått det med meg.
Comieron demasiado y se pusieron malos. | Si no [hubieran comido=hubiesen comido] tanto, no se [habrían puesto=hubieran puesto=hubiesen puesto] malos. | Hvis de ikke hadde spist så mye, ville de ikke ha blitt dårlige.
No me dijiste la verdad y me enfadé. | Si me [hubieras dicho=hubieses dicho] la verdad, no me [habría enfadado=hubiera enfadado=hubiese enfadado]. | Hvis du hadde sagt meg sannheten, ville jeg ikke ha blitt sint.
Había mucho tráfico y llegasteis tarde. | Si no [hubiera habido=hubiese habido] tanto tráfico, no [habríais llegado=hubierais llegado=hubieseis llegado] tarde. | Hvis det ikke hadde vært så mye trafikk, ville dere ikke ha kommet for sent.
Dejé la ventana abierta y entró un pájaro. | Si no [hubiera dejado=hubiese dejado] la ventana abierta, no [habría entrado=hubiera entrado=hubiese entrado] un pájaro. | Hvis jeg ikke hadde latt vinduet stå åpent, ville det ikke ha kommet inn en fugl.
Perdiste el móvil y no viste mi mensaje. | Si no [hubieras perdido=hubieses perdido] el móvil, [habrías visto=hubieras visto=hubieses visto] mi mensaje. | Hvis du ikke hadde mistet mobilen, ville du ha sett meldingen min.
Hacía sol y nos quedamos en la playa. | Si no [hubiera hecho=hubiese hecho] sol, no nos [habríamos quedado=hubiéramos quedado=hubiésemos quedado] en la playa. | Hvis det ikke hadde vært sol, ville vi ikke ha blitt på stranda.
Vendieron la casa y se mudaron. | Si no [hubieran vendido=hubiesen vendido] la casa, no se [habrían mudado=hubieran mudado=hubiesen mudado]. | Hvis de ikke hadde solgt huset, ville de ikke ha flyttet.`).map(x => del(x));
// Fra det som skjedde, til det som kunne ha skjedd
const hhOm = (r, n) => { const [a, t, nb] = r.av(HHT), ren = t.replace(/\[([^\]=]+)[^\]]*\]/g, "$1"); return FY(n > 1 ? `<Esto pasó: «${a}» ¿Y si hubiera sido diferente? Escribe dos palabras en cada hueco.>` : `Dette skjedde: «<${a}>» Skriv hva som ellers ville ha skjedd, med to ord i hvert hull.`, t, [{ t: `<${ren}> (${nb})` }, { t: RHH.sent }], { hint: `På norsk: «${nb}» To ord i hvert hull: <hubiera> eller <habría>, og et partisipp.` }); };
const HHS = spm(`v <Si me lo hubieras pedido, te habría ayudado.> Hva skjedde? | Du ba ikke om hjelp, og jeg hjalp ikke | Du ba om hjelp, og jeg hjalp deg | Du ba om hjelp, men jeg sa nei | Jeg hjalp deg uten at du ba || Alt etter <hubiera> er det motsatte av det som skjedde.
v <Si no hubiera llovido, la cosecha se habría perdido.> Hva skjedde? | Det regnet, og avlingen ble reddet | Det regnet ikke, og avlingen gikk tapt | Det regnet, og avlingen gikk tapt | Det regnet ikke, og avlingen ble reddet || <No hubiera llovido> → det regnet. <Se habría perdido> → den gikk ikke tapt.
v <Podrías haberme avisado.> Hvordan låter det? | Som en bebreidelse | Som en takk | Som et løfte om framtida | Som et nøytralt spørsmål || «Du kunne ha sagt fra.» Det er litt surt.
s I hovedsetningen kan man si både <habría ido> og <hubiera ido>. | V || Begge er riktige. Etter <si> er det bare <hubiera> (eller <hubiese>).
V ¿Cómo sigue? «Si hubiera nacido hace cien años,…» | no habría tenido móvil. | no tuve móvil. | no tendré móvil. | no hube tenido móvil. || Tenkt fortid: <habría> + partisipp.
V ¿Cómo sigue? «Nos habríamos perdido si…» | no hubiéramos tenido mapa. | no habríamos tenido mapa. | no teníamos mapa. | no hemos tenido mapa. || Etter <si>: <hubiéramos> + partisipp.
V ¿Cómo sigue? «Si no me hubiera roto la pierna, ahora…» | estaría esquiando. | estuve esquiando. | he estado esquiando. | esté esquiando. || <Ahora> viser at følgen er nå: <condicional>.
V ¿Qué frase expresa arrepentimiento? | No debería haberlo comprado. | No lo compraré nunca. | No me dejan comprarlo. | No sé si comprarlo. || <El arrepentimiento> er anger: «Jeg burde ikke ha kjøpt den».
V ¿Qué significa «Ojalá lo hubiera sabido antes»? | No lo sabía. | Ya lo sabía. | Lo sabré pronto. | No quiero saberlo. || «Jeg skulle ønske jeg hadde visst det før»: Hun visste det ikke.
P Koble det som skjedde, med angeren. | Me acosté a las cuatro. = Debería haberme acostado antes. / No cogí el paraguas. = Tendría que haber cogido el paraguas. / Me comí toda la tarta. = No debería haber comido tanto. / No hice la reserva. = Podría haber reservado mesa. || <Debería haber, tendría que haber, podría haber> + partisipp.
P Koble delene. | Si hubiéramos ahorrado, = habríamos podido viajar. / Si Mateo no hubiera salido, = no se habría mojado. / Si hubieras venido, = te habrías reído mucho. / Si el árbitro lo hubiera visto, = habría pitado penalti. || <El árbitro> er dommeren, og <pitar> er å blåse i fløyta.
M Trykk på setningen som er feil. | Si lo hubiera sabido, habría venido. / Si lo hubiera sabido, hubiera venido. / Si lo habría sabido, habría venido. / De haberlo sabido, habría venido. | 2 || Aldri <habría> rett etter <si>.
M Trykk på setningen som er feil. | Lo habría hecho yo. / Lo habría hacido yo. / Lo hubiera hecho yo. / Lo haría yo. | 1 || <Hacer> har partisippet <hecho>.
F «Si no hubieras gritado, no me habría despertado.» ¿Qué pasó? | Gritaste. ; Me desperté. | No gritaste. ; Seguí durmiendo. || Snu begge leddene: Du ropte, og jeg våknet.
F ¿Qué frases son correctas? | Si hubiera tenido tiempo, habría cocinado. ; Si hubiese tenido tiempo, hubiera cocinado. | Si habría tenido tiempo, hubiera cocinado. ; Si hubiera tener tiempo, habría cocinado. || <Si> + <hubiera> eller <hubiese> + partisipp.
C Kan det fortsatt endres? | ja: Si estudio, apruebo. ; Si estudiara, aprobaría. / nei, det er for sent: Si hubiera estudiado, habría aprobado. ; Tendría que haber estudiado. ; Ojalá hubiera estudiado. || <Hubiera> og <haber> + partisipp handler om noe som er over.
G Completa la historia de Jonas. | Si [hubiera mirado|habría mirado|he mirado] el calendario, no [habría llegado|llegó|llegue] un día tarde a la entrevista. La secretaria me dijo: «[Debería haber|Debe|Debería] venido ayer». || <Si hubiera mirado>, <no habría llegado>, og <debería haber venido> til <usted>.
G Completa la conversación. | —¿Por qué no me [dijiste|dijeras|dirías] que era tu cumpleaños? Te [habría comprado|compré|comprara] algo. —Si te lo [hubiera dicho|habría dicho|he dicho], habrías hecho una tarta de atún otra vez. || Et vanlig spørsmål om fortid, og så to tenkte situasjoner. <El atún> er tunfisk.
G Completa el artículo. | Si los vecinos no [hubieran avisado|habrían avisado|avisarán], el fuego [habría llegado|llegó|llegue] al bosque. «Hoy no [tendríamos|tuvimos|tengamos] casa», dice una mujer del pueblo. || To ting som ikke skjedde, og én følge i dag.
G Escribe «hubiera, habría» o la forma que corresponda. | Si los romanos no [hubieran=hubiesen] llegado a la península, hoy no hablaríamos español. Y si Colón no [hubiera=hubiese] cruzado el Atlántico, la historia de América [habría=hubiera=hubiese] sido otra. || Kontrafaktisk historie. Etter <si> står alltid <hubiera> (<hubieran> i flertall).
G Escribe los participios (decir, poner, volver). | Si me lo hubieras [dicho], no habría [puesto] la mesa tan pronto y no habría [vuelto] corriendo a casa. || Uregelrette partisipper: <dicho, puesto, vuelto>.`);
const HHO = OV(obank(`Hvis jeg hadde visst det, ville jeg ha kommet. | Si (yo) lo hubiera~ sabido, [habría/hubiera/hubiese] [venido/ido]. = De haberlo sabido, [habría/hubiera/hubiese] [venido/ido]. | habrías/sabía
Jeg ville ikke ha gjort det. | (Yo) no lo [habría/hubiera/hubiese] hecho. | hacido/haría
Du burde ha ringt meg. | (Tú) deberías haberme llamado. = (Tú) me deberías haber llamado. = (Tú) tendrías que haberme llamado. = (Tú) me tendrías que haber llamado. = (Tú) [debías/debiste] haberme llamado. = (Tú) tenías que haberme llamado. | llamar/habría
Hvis vi hadde dratt før, ville vi ikke ha mistet bussen. | Si hubiéramos salido antes, no [habríamos/hubiéramos/hubiésemos] perdido el [autobús/bus]. = Si hubiésemos salido antes, no [habríamos/hubiéramos/hubiésemos] perdido el [autobús/bus]. = Si nos hubiéramos ido antes, no [habríamos/hubiéramos] perdido el [autobús/bus]. | habíamos/perder
Jeg skulle ønske jeg hadde studert mer. (<ojalá>) | Ojalá (yo) hubiera~ estudiado más. | habría/estudiara
Hva ville du ha gjort i mitt sted? | ¿Qué [habrías/hubieras/hubieses] hecho (tú) en mi lugar? = ¿Tú qué [habrías/hubieras/hubieses] hecho en mi lugar? | harás/mío
Hvis du hadde hørt på meg, ville vi vært hjemme nå. (<escuchar>) | Si me hubieras~ escuchado, [ahora/ya] estaríamos en casa. = Si me hubieras~ escuchado, estaríamos en casa ahora. = Si me hubieras~ hecho caso, [ahora/ya] estaríamos en casa. | habrías/seríamos
Vi kunne ha vunnet. | (Nosotros) podríamos haber ganado. = (Nosotros) habríamos podido ganar. = (Nosotros) hubiéramos podido ganar. = (Nosotros) pudimos haber ganado. = (Nosotros) podíamos haber ganado. | ganar/pudiéramos
Uten deg ville jeg ha gått meg bort. (<perderse>) | Sin ti, me [habría/hubiera/hubiese] perdido. = Me [habría/hubiera/hubiese] perdido sin ti. | tú/perdí`));
ferd({ id: "es12-hvishadde", kap: K2, navn: "Hvis jeg hadde visst det", ikon: "⏪", om: "Si lo hubiera sabido: anger, bebreidelser og alt som kunne ha gått annerledes.",
  forklar: () => [
    { t: "Toget er gått, og det er for sent. Da må begge leddene ett hakk lenger tilbake i tid:", f: linjer([[["Si saliera", "gul", "kan ennå skje"], "antes,", ["cogería", "gul"], "el tren."], [["Si hubiera salido", "rod", "for sent"], "antes,", ["habría cogido", "rod"], "el tren."]]) },
    { t: "Byggeklossene er de samme som i norsk «hadde» og «ville ha», pluss et partisipp:", f: tab([["Person", "etter <si>", "i den andre delen"], ["<yo>", "<hubiera salido>", "<habría llegado>"], ["<tú>", "<hubieras salido>", "<habrías llegado>"], ["<nosotros>", "<hubiéramos salido>", "<habríamos llegado>"], ["<ellos>", "<hubieran salido>", "<habrían llegado>"]]) },
    { t: "I hovedsetningen er også <hubiera> riktig: <Si lo hubiera sabido, hubiera venido.> Etter <si> er derimot <habría> alltid feil.", f: feilrett([["Si lo habría sabido …", "Si lo hubiera sabido …"], ["habría hacido", "habría hecho"]]) },
    { t: "Har det en følge **nå**, står hovedsetningen i vanlig <condicional>:", f: tidslinje([[20, "hubiera desayunado", "rod", "over"], [75, "no tendría hambre", "bla", "over"]]) },
    { t: "Vil du angre eller klage, trenger du ikke <si>: <Debería haber llamado.> Jeg burde ha ringt. <Podrías haberme avisado.> Du kunne ha sagt fra." }
  ],
  oppgave: grader([[M.fyll(HHM), B.fyll(HHB), av(HHS), M.fyll(HHM)], [M.fyll(HHM), M.velg(HHM), B.fyll(HHB), av(HHS)], [M.skriv(HHM), hhOm, B.velg(HHB), av(HHS), HHO.bygg, B.fylle(HHB, 2)], [M.skriv(HHM), B.skriv(HHB), M.rett(HHM), av(HHS), HHO.bygg, hhOm], [M.skriv(HHM), hhOm, HHO.skriv, av(HHS), HHO.skriv, B.rett(HHB)]]),
  rask: M.rask(HHM) });

/* ---------- Alle fortidene i én fortelling ---------- */
const RFO = {
  d: "<Indefinido> driver fortellingen videre: Det skjedde, og så skjedde det neste.",
  i: "<Imperfecto> er bakgrunnen: slik var det, slik pleide det å være, eller det som var i gang.",
  p: "<Pluscuamperfecto> går ett steg lenger tilbake: Det hadde skjedd før det andre i fortellingen.",
  c: "<Condicional> er framtida sett fra fortida: «han visste at det ville …».",
  s: "<Imperfecto de subjuntivo>, fordi hovedsetningen er et ønske, en hensikt eller et <antes de que> i fortid.",
  e: "<Perfecto>: noe som har skjedd, og som har noe å si nå.",
  g: "<Estar> i <imperfecto> + <gerundio>: det som var i gang akkurat da."
};
/* Fortellinger med mange mulige hull: [riktig|galt;galt|infinitiv|regel]. Hver oppgave åpner bare noen av dem, resten av teksten står ferdig */
const historier = tekst => tekst.trim().split(/\n\s*\n/).map(b => { const l = L(b), [tit, nb] = del(l[0]); return { tit, nb, b: l.slice(1).join("\n").split(/(\[[^\]]+\])/).map(x => { if (x[0] !== "[") return x; const [R, f, v, k, g = ""] = x.slice(1, -1).split("|"); if (!RFO[k]) throw new Error("Historie: " + x); return { R, f: f.split(";"), v, k, g: g ? g.split(";") : [] }; }) }; });
const HI = l => { const lag = (x, v, f) => x.b.map(b => typeof b === "string" ? b : v.includes(b) ? f(b) : b.R).join(""), hull = (x, r, k) => { const h = x.b.filter(b => b.R); const i = r.hel(0, h.length - k), v = r.trekk(h, k); return v.sort((a, b) => h.indexOf(a) - h.indexOf(b)); }, los = v => [...new Set(v.map(b => b.k))].map(k => ({ t: `${v.filter(b => b.k === k).map(b => `<${b.R}>`).join(", ")}: ${RFO[k]}` })); return {
  velg: k => (r, n) => { const x = r.av(l), v = hull(x, r, k); return FY(`${n > 1 ? "<Lee y elige el tiempo correcto.>" : "Les fortellingen, og velg riktig tid."} «${x.nb}»`, lag(x, v, b => `[${[b.R, ...b.f].join("|")}]`), los(v), { hint: `${n > 1 ? "Les, og velg riktig tid. " : ""}Spør for hvert hull: Hva skjedde? Hvordan var det? Eller hadde det alt skjedd?` }); },
  skriv: k => (r, n) => { const x = r.av(l), v = hull(x, r, k); return FY(`<Escribe los verbos en el tiempo correcto: ${v.map(b => b.v).join(", ")}.> «${x.nb}»`, lag(x, v, b => `[${[b.R, ...b.g].join("=")}]`), los(v), { hint: "Verbene står i samme rekkefølge som hullene. Spør for hvert hull: Hva skjedde? Hvordan var det? Eller hadde det alt skjedd?" }); },
  hvorfor: (r, n) => { const x = r.av(l), b = r.av(x.b.filter(q => q.R && q.k !== "e" && q.k !== "g")), K = { d: "Det er en hendelse som driver fortellingen videre", i: "Det er bakgrunn, en vane eller noe som var i gang", p: "Det hadde skjedd før det andre i fortellingen", c: "Det er framtid sett fra fortida", s: "Det er konjunktiv, styrt av et ønske, en hensikt eller <antes de que>" }; const hele = lag(x, [b], q => `**${q.R}**`), set = hele.split(/(?<=[.!?»])\s+/).find(s => s.includes(`**${b.R}**`)) || hele; return V(`Hvorfor står **<${b.R}>** i denne formen?\n\n<${set.replace(/\*\*/g, "")}>`, K[b.k], andre(r, Object.values(K), K[b.k]).slice(0, 3), [{ t: RFO[b.k] }, { t: `Verbet er <${b.v}>.` }], { hint: "Se på det som står rundt verbet. Hva kommer først i tid?" }); }
}; };
const FOH = historier(`El piso vacío | Andrés kommer hjem til en tom leilighet
Cuando Andrés [abrió|abría;había abierto|abrir|d] la puerta, el piso [estaba|estuvo;ha estado|estar|i] completamente vacío. Alguien se [había llevado|llevaba;llevara|llevar|p|llevó] hasta las cortinas. En el suelo solo [quedaba|quedó;ha quedado|quedar|i] una nota de su compañero: se [había mudado|mudaba;ha mudado|mudar|p] a Cali esa misma mañana. Andrés [llamó|llamaba;había llamado|llamar|d] a su hermana y le [pidió|pedía;había pedido|pedir|d] que le [prestara|prestaba;prestó|prestar|s|prestase] una silla.

La radio de la abuela | Bestemoren til Mateo og en gammel radio
Mi abuela Carmen [tenía|tuvo;había tenido|tener|i] una radio que no [funcionaba|funcionó;ha funcionado|funcionar|i] desde hacía veinte años. Su marido se la [había regalado|regalaba;regala|regalar|p|regaló] cuando eran novios. Una tarde, mientras ella [dormía|durmió;había dormido|dormir|i], mi primo [decidió|decidía;había decidido|decidir|d] arreglarla. La desmontó pieza por pieza, y de repente se [oyó|oía;había oído|oír|d] un bolero. La abuela se [despertó|despertaba;había despertado|despertar|d], escuchó un minuto y dijo que esa canción era la de su boda.

Una noche en la estación | Irene sitter fast på stasjonen en vinternatt
[Hacía|Hizo;Había hecho|hacer|i] un frío terrible y el último tren ya [había salido|salía;sale|salir|p]. Irene no [conocía|conoció;ha conocido|conocer|i] a nadie en aquel pueblo. Se [sentó|sentaba;había sentado|sentar|d] en un banco y sacó un libro. A medianoche, el guardia se [acercó|acercaba;había acercado|acercar|d] y le [ofreció|ofrecía;había ofrecido|ofrecer|d] una taza de café. Le explicó que antes, cuando la fábrica [estaba|está;ha estado|estar|i|estuvo] abierta, los trenes [pasaban|pasaron;habían pasado|pasar|i] cada hora.

El discurso | Jonas skal holde tale på spansk
Jonas [llevaba|llevó;había llevado|llevar|i] semanas preparando el discurso. Lo [había escrito|escribía;escribiera|escribir|p] en noruego y después lo había traducido palabra por palabra. Aquella mañana, cuando se [levantó|levante;había levantado|levantar|d] delante de todos, se dio cuenta de que [tenía|tuvo;ha tenido|tener|i] en la mano la lista de la compra. No había tiempo para volver a casa. [Respiró|Respiraba;Había respirado|respirar|d] hondo y [empezó|empezaba;había empezado|empezar|d] a hablar sin papeles. Fue el mejor discurso que [había hecho|hacía;haga|hacer|p|hizo] en su vida.

El eclipse | Landsbyen ser solformørkelsen
Los mayores del pueblo ya [habían visto|veían;verían|ver|p|vieron] un eclipse en los años cincuenta, pero para los niños era el primero. A las once [empezó|empiece;ha empezado|empezar|d|empezaba] a oscurecer. Los pájaros [dejaron|dejaban;dejen|dejar|d] de cantar y los perros se [escondieron|escondían;habían escondido|esconder|d] debajo de las mesas. Durante dos minutos nadie [dijo|decía;había dicho|decir|d] nada. Después [volvió|volvía;había vuelto|volver|d] la luz, y una niña preguntó cuándo [sería|sea;fuera|ser|c|iba a ser=será] el siguiente.

El examen de conducir | Camila og oppkjøringen
Camila [había suspendido|suspendía;suspende|suspender|p] dos veces el examen de conducir y no [quería|ha querido;quisiera|querer|i] repetirlo. Su hermano le [prometió|prometiera;prometería|prometer|d|había prometido] que esta vez la [acompañaría|acompañara;acompañará|acompañar|c|iba a acompañar]. El día del examen [llovía|ha llovido;haya llovido|llover|i|llovió] tanto que casi no se [veía|vio;había visto|ver|i] la calle. La examinadora le pidió que [aparcara|aparcaba;aparcó|aparcar|s|aparcase] entre dos camiones. Camila [aparcó|aparcaba;había aparcado|aparcar|d] a la primera.

La carta | Et brev som kom femti år for sent
En 1974, un marinero llamado Tomás le [escribió|escribía;ha escrito|escribir|d] una carta a su novia. Quería que ella lo [esperara|esperaba;esperó|esperar|s|esperase]. La carta nunca [llegó|llegaba;llegue|llegar|d], porque alguien la [había metido|metía;metiera|meter|p|metió] en el saco equivocado. Cincuenta años después, una empleada de correos la [encontró|encontraba;había encontrado|encontrar|d] mientras [limpiaba|limpió;había limpiado|limpiar|i] un almacén. Buscó la dirección y fue hasta la casa. Allí [vivía|vivió;había vivido|vivir|i] todavía la misma mujer. «Ya [era|fue;ha sido|ser|i] hora», dijo.

El perro de la playa | En hund dukker opp på stranda
De pequeños, Lucía y Hugo [pasaban|han pasado;pasaran|pasar|i|pasaron] todos los veranos en Cádiz. Un agosto, el segundo día, un perro sin collar los [siguió|siga;ha seguido|seguir|d] hasta casa. [Estaba|Estuvo;Había estado|estar|i] muy delgado y [tenía|tuvo;había tenido|tener|i] miedo de todo. Su madre dijo que solo se [quedaría|quedara;quedará|quedar|c|iba a quedar] una noche. Pusieron carteles para que el dueño lo [encontrara|encontraba;encontró|encontrar|s|encontrase], pero nadie [llamó|llame;llamara|llamar|d|llamaba]. Un mes más tarde, cuando [volvieron|vuelvan;han vuelto|volver|d|volvían] a Sevilla, el perro iba en el asiento de atrás.

La huelga | Dagen fabrikken stoppet
La mañana del lunes las máquinas no [hacían|hagan;han hecho|hacer|i|hicieron] ruido, y eso era raro. Los trabajadores [habían decidido|decidían;decidieran|decidir|p|decidieron] la huelga el viernes anterior. A las ocho [llegó|llegaba;había llegado|llegar|d] el director y [preguntó|preguntaba;había preguntado|preguntar|d] qué pasaba. Nadie contestó. Una mujer que [trabajaba|trabajó;ha trabajado|trabajar|i] allí desde los dieciséis años le [dio|daba;había dado|dar|d] una hoja con tres peticiones. Dijo que no [volverían|volvieran;volverán|volver|c|iban a volver] hasta que las leyera.

El vecino de arriba | Nora og lydene fra etasjen over
Durante meses, Nora oyó pasos en el piso de arriba. Lo extraño era que el piso estaba vacío: el último inquilino se [había ido|iba;fuera|ir|p] en enero. Una noche, antes de que [empezaran|empezaban;empezaron|empezar|s|empezasen] los ruidos, [subió|subía;había subido|subir|d] la escalera con una linterna. La puerta no [estaba|estuvo;ha estado|estar|i] cerrada. Dentro, una familia de gatos [estaba durmiendo|estuvo durmiendo;ha dormido|dormir (estar + gerundio)|g|dormía] en un sofá viejo. La ventana se [había roto|rompía;rompiera|romper|p|rompió] con una tormenta.`);
const FH = HI(FOH);
const FOB = bank(`Mientras [cocinaba|cociné|he cocinado], se fue la luz. | Mens jeg lagde mat, gikk strømmen. | i | cocinar, yo | estaba cocinando
Ayer [fuimos|íbamos|hemos ido] al teatro y después cenamos fuera. | I går gikk vi i teateret, og etterpå spiste vi ute. | d | ir, nosotros
Cuando llegamos, la película ya [había empezado|empezaba|empezó]. | Da vi kom, hadde filmen alt begynt. | p | empezar
De niño, Mateo [dormía|durmió|ha dormido] siempre con la luz encendida. | Som barn sov Mateo alltid med lyset på. | i | dormir
Este año [he leído|leía|había leído] doce novelas. | I år har jeg lest tolv romaner. | e | leer, yo | leí
Me prometió que me [llamaría|llame|llamara] al día siguiente. | Hun lovet at hun skulle ringe meg dagen etter. | c | llamar | iba a llamar
Le di mi número para que me [llamara|llamaba|llamó]. | Jeg ga ham nummeret mitt for at han skulle ringe meg. | s | llamar | llamase
Nunca [había visto|veía|vi] tanta nieve hasta aquel invierno. | Jeg hadde aldri sett så mye snø før den vinteren. | p | ver, yo
En 2010 España [ganó|ganaba|había ganado] el Mundial de fútbol. | I 2010 vant Spania fotball-VM. | d | ganar
Como no [tenía|tuve|haya tenido] dinero, volví andando. | Siden jeg ikke hadde penger, gikk jeg hjem. | i | tener, yo
[Estaba|Estuve|He estado] duchándome cuando sonó el timbre. | Jeg sto i dusjen da det ringte på. | i | estar, yo
Vivimos en Quito tres años y luego nos [mudamos|mudábamos|habíamos mudado] a Lima. | Vi bodde i Quito i tre år, og så flyttet vi til Lima. | d | mudar, nosotros
Antes la gente [escribía|escribió|ha escrito] muchas cartas. | Før i tida skrev folk mange brev. | i | escribir
No fui al concierto porque [había perdido|perdía|pierda] la entrada. | Jeg gikk ikke på konserten fordi jeg hadde mistet billetten. | p | perder, yo
[Eran|Fueron|Han sido] las tres de la mañana cuando sonó el teléfono. | Klokka var tre om natta da telefonen ringte. | i | ser
Salimos antes de que [amaneciera|amaneció|amanecía]. | Vi dro før det ble lyst. | s | amanecer | amaneciese`, RFO, "Driver verbet fortellingen videre, eller er det bakgrunn? Eller hadde det alt skjedd?");
const FOS = spm(`v <Cuando llegué, Ana se iba.> Hva skjedde? | Vi møttes i døra, for hun var på vei ut | Hun hadde alt gått | Hun gikk fordi jeg kom, etterpå | Hun kom etter meg || <Se iba>: Hun var i ferd med å gå.
v <Cuando llegué, Ana se había ido.> Hva skjedde? | Jeg traff henne ikke, for hun var alt borte | Vi møttes i døra | Hun gikk da hun så meg | Hun kom litt senere || <Se había ido>: Det skjedde før jeg kom.
v <Cuando llegué, Ana se fue.> Hva skjedde? | Jeg kom, og så gikk hun | Hun var gått før jeg kom | Hun var på vei ut da jeg kom | Hun ble der || To hendelser etter hverandre.
v Hva er forskjellen på <conocí a Ana> og <conocía a Ana>? | Jeg ble kjent med Ana / jeg kjente Ana fra før | De betyr det samme | Jeg kjente Ana fra før / jeg ble kjent med Ana | Jeg husker Ana / jeg har glemt Ana || <Conocer> i <indefinido> er å bli kjent. Det samme gjelder <supe> (fikk vite) og <sabía> (visste).
v Hva er forskjellen på <no quiso venir> og <no quería venir>? | Ville ikke og kom ikke / hadde ikke lyst, men kom kanskje likevel | Ingen forskjell | Kunne ikke / ville ikke | Kom for sent / kom ikke || <No quiso> sier også hvordan det gikk: Hun nektet.
V ¿Qué frase es el final de una historia? | Y nunca volvieron a hablar del tema. | Era una tarde de otoño. | La casa tenía tres pisos. | Mi abuelo había nacido allí. || <Volvieron> (<indefinido>) avslutter. De andre gir bakgrunn.
V ¿Qué frase puede empezar una historia y crear ambiente? | Era de noche y no se oía nada. | De repente se abrió la puerta. | Al final ganamos. | Me lo contó ayer. || <Era, se oía>: Bakgrunnen males i <imperfecto>.
R Ordena los hechos desde el más antiguo. «Cuando Raúl volvió a casa, vio que su hermana había cocinado. Cenaron juntos.» | Su hermana cocinó. / Raúl volvió a casa. / Raúl vio la comida. / Cenaron juntos. || <Había cocinado> viser at hun gjorde det før han kom hjem.
R Ordena los hechos desde el más antiguo. «Encontré la cartera que había perdido en la boda de Inés. La llevé a casa y dormí tranquila.» | Perdió la cartera. / Encontró la cartera. / Volvió a casa. / Durmió. || <Había perdido> er det eldste.
C Hva gjør verbet i fortellingen? | bakgrunn: Llovía. ; La calle estaba oscura. ; Yo tenía doce años. / hendelse: Oí un grito. ; Corrí hacia la puerta. ; Alguien la cerró. / før det andre: Había olvidado las llaves. ; Ya se habían acostado. || <Imperfecto>, <indefinido> og <pluscuamperfecto>.
C Hvilken tid passer sammen med ordet? | indefinido: de repente ; anoche ; en 1999 / imperfecto: mientras ; todos los veranos ; de pequeño / perfecto: hoy ; esta semana ; todavía no || Det er en hjelp, ikke en lov. I Latin-Amerika brukes <indefinido> også med <hoy>.
M Trykk på setningen som er feil. | Cuando era pequeña, vivía en Lima. / Ayer comía paella y después dormí la siesta. / Mientras comía, sonó el teléfono. / Siempre comíamos a las tres. | 1 || Hendelsene kommer etter hverandre: <Ayer comí paella y después dormí la siesta.>
M Trykk på setningen som er feil. | Ya había cenado cuando llegaste. / Ya cené cuando llegaste mañana. / Cené y me acosté. / Cenaba cuando llegaste. | 1 || <Mañana> er framtid og kan ikke stå med fortid.
F ¿Qué verbos dan el ambiente y no la acción? «Era domingo. Hacía calor. Salí al balcón y vi un globo. La gente miraba hacia arriba.» | era ; hacía ; miraba | salí ; vi || <Imperfecto> gir stemningen. <Salí> og <vi> er det som skjer.
G Completa el final. | Así [terminó|terminaba|había terminado] todo. Nadie [volvió|volvía|vuelva] a ver al hombre del sombrero, aunque los vecinos contaban que por las noches todavía se [oía|oyó|ha oído] su guitarra. || To avslutninger i <indefinido>, og en vane i <imperfecto>.`);
const FOO = OV(obank(`Mens jeg ventet på bussen, begynte det å regne. | Mientras [esperaba/estaba esperando] el [autobús/bus/colectivo], empezó a llover. = Mientras [esperaba/estaba esperando] el [autobús/bus], comenzó a llover. | esperé/llovía
Da jeg kom hjem, hadde de alt spist. | Cuando llegué a casa, (ellos) ya [habían comido/habían cenado]. | comían/llegaba
Da hun var liten, hadde hun en rød sykkel. | Cuando era pequeña, tenía una bicicleta roja. = Cuando era pequeña, tenía una bici roja. = De pequeña, tenía una bicicleta roja. = De niña, tenía una bicicleta roja. | fue/tuvo
Han sa at han ikke hadde sett noen. (<decir, ver>) | (Él) dijo que no había visto a nadie. | decía/veía
Plutselig åpnet noen døra. | De repente(,) alguien abrió la puerta. = De pronto(,) alguien abrió la puerta. | abría/había
Jeg visste ikke at du var her. (<estar>) | (Yo) no sabía que (tú) estabas aquí. = (Yo) no sabía que (tú) estuvieras~ aquí. | supe/eras
Vi bodde i Bogotá i fem år. | (Nosotros) vivimos [cinco años/durante cinco años] en Bogotá. = (Nosotros) vivimos en Bogotá [cinco años/durante cinco años/por cinco años]. | vivíamos/hace
Det var natt, og det var ingen på gata. | Era de noche y no había nadie en la calle. = Era de noche, y no había nadie en la calle. | fue/hubo`.replace(/\(,\)/g, ",")));
ferd({ id: "es12-fortider", kap: K2, navn: "Alle fortidene i én fortelling", ikon: "🎞", om: "Hendelse, bakgrunn og det som hadde skjedd før: la tidene fortelle historien.",
  forklar: () => [
    { t: "I en god fortelling bruker du flere fortider om hverandre. Hver av dem har sin jobb:", f: tab([["Jobb", "Tid", "Eksempel"], ["bakgrunn", "<imperfecto>", "<Era de noche.>"], ["det som skjer", "<indefinido>", "<Sonó el timbre.>"], ["det som var skjedd", "<pluscuamperfecto>", "<Alguien había estado allí.>"]]) },
    { t: "Tenk på en film. <Imperfecto> er kulissene. <Indefinido> er handlingen. <Pluscuamperfecto> er tilbakeblikket.", f: tidslinje([[20, "había perdido la llave", "gul", "over"], [45, "llovía", "bla", "under", 32], [62, "abrió la ventana", "rod", "over"]]) },
    { t: "Et skifte av tid kan endre hele scenen:", f: linjer([[["Cuando llegué, Ana", ""], ["se iba", "bla", "var på vei ut"], "."], [["Cuando llegué, Ana", ""], ["se había ido", "gul", "var alt borte"], "."], [["Cuando llegué, Ana", ""], ["se fue", "rod", "gikk etterpå"], "."]]) },
    { t: "Noen verb skifter betydning. I <indefinido> er de en hendelse, i <imperfecto> en tilstand:", f: tab([["", "indefinido", "imperfecto"], ["<saber>", "<supe>: fikk vite", "<sabía>: visste"], ["<conocer>", "<conocí>: ble kjent med", "<conocía>: kjente"], ["<querer>", "<no quiso>: nektet", "<no quería>: hadde ikke lyst"]]) },
    { t: "Sett fra fortida kan du også se framover, med <condicional> eller <iba a>: <Dijo que volvería. Nadie sabía lo que iba a pasar.>" }
  ],
  oppgave: grader([[FH.velg(3), B.fyll(FOB), av(FOS), FH.hvorfor], [FH.velg(4), B.fyll(FOB), av(FOS), FH.hvorfor, FH.velg(4)], [FH.velg(5), FH.skriv(2), av(FOS), B.velg(FOB), FOO.bygg, FH.hvorfor], [FH.skriv(3), FH.velg(6), B.skriv(FOB), av(FOS), FOO.bygg, FH.hvorfor], [FH.skriv(5), FH.skriv(4), FOO.skriv, av(FOS), B.rett(FOB), FH.hvorfor]]),
  rask: B.rask(FOB) });
}
