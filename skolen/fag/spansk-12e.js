/* Skolen: spansk, VG2. Klar for eksamen. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-12.js. */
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
const velgSp = (r, q, n, k = 4) => { const b = Math.min(q.length, k + 1), s = Math.round((n - 1) / 4 * (q.length - b)), i = r.trekk(Array.from({ length: b }, (_, j) => s + j), Math.min(k, b)); return q.filter((_, j) => i.includes(j)); };
const leseopp = (l, ekstra, vb = 5) => (n, r) => { if (ekstra && r.sjanse(.25)) return r.av([].concat(ekstra))(r, n); const k = Math.round((n - 1) / 4 * (l.length - vb)), x = r.av(l.slice(k, k + vb)); return { passasje: { tittel: x.tittel, tekst: x.x, fig: (x.tab.length ? `<style>.sptab *{hyphens:none!important;-webkit-hyphens:none!important;overflow-wrap:normal!important}</style><div class="sptab">${F.tabell(x.tab.map((q, i) => q.map(y => `{es:${i ? y : `**${y}**`}}`)))}</div>` : "") + (ordhjelp(x.hjelp) || "") || undefined, ...ES }, deler: velgSp(r, x.q, n).map(q => lesSp(q, true, r)) }; };
const lesing = (o, l, ekstra, vb) => ferd({ lang: true, ...o, oppgave: leseopp(l, ekstra, vb) });
/* ---------- Oppgaver til en tegning ----------  «1-3 X …»: grad 1 til 3, og så slaget. Tegningen vises uten navn.
   X delen | setningen | på norsk || hvorfor     S påstand | V eller F || hvorfor     G norsk | setning med [riktig|feil|feil] || regel     O norsk | spansk (som i obank) | ekstra brikker || regel (bygges på grad 3 og 4, skrives på grad 5) */
const bildeopp = (bilde, tekst) => { const l = L(tekst).map(x => { const m = /^(\d)-(\d) ([XSGO]) (.+)$/.exec(x), [a, h] = m ? del(m[4], "||") : [], d = a ? del(a) : []; if (!h || d.length < 2) throw new Error("Bildeoppgave: " + x); return { fra: +m[1], til: +m[2], k: m[3], d, h, o: m[3] === "O" && OV(obank(m[4])) }; });
  return (r, n) => { const x = r.av(l.filter(y => y.fra <= n && n <= y.til)), [a, b, c] = x.d; if (x.k === "X") return { type: "trykk", bilde, svar: a, sp: `Les, og trykk på det som passer.\n\n<${b}>`, losning: [{ t: `<${b}> (${c})` }, { t: x.h }], hint: "Let etter ett eller to ord du kjenner. De holder ofte." };
    const fig = F.bilde(bilde); if (x.k === "S") return { type: "valg", sp: `<¿Verdadero o falso?>\n\n<${a}>`, valg: TF.slice(0, 2), svar: b === "V" ? TF[0] : TF[1], losning: x.h, ...ES, fig, hint: "Finn det setningen handler om, i bildet." };
    return x.k === "G" ? FY(`${sp("fyll", n)} «${a}»`, b, [{ t: `<${hel(b)}> (${a})` }, { t: x.h }], { fig, hint: hj("fyll", n, "Se på bildet, og les den norske setningen en gang til.") }) : { ...x.o[n > 4 ? "skriv" : "bygg"](r, n), fig }; }; };
// Omtrent hver femte oppgave handler om en tegning
const medBilde = (b, g, p = .2) => b ? (n, r) => r.sjanse(p) ? r.av([].concat(b))(r, n) : g(n, r) : g;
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
const fri = tekst => { const l = L(tekst).map(x => { const [q, min, s, eks, nb, bilde] = del(x).map(linjeskift); if (!eks || (q[0] === "<" && !nb)) throw new Error("Fri: " + x); return { q, min: +min, s: s.split(" ; "), eks, nb, bilde }; }); return (r, n) => { const x = r.av(vindu(l, n, 6, .4)); return { type: "fri", sp: x.q, min: x.min, sjekk: x.s, eksempel: `<${x.eks}>`, ...(x.bilde ? { fig: F.bilde(x.bilde) } : {}), ...ES, hint: (x.nb ? `${x.nb} ` : "") + "Lag stikkord først, én linje per avsnitt. Skriv så med ord du er sikker på, og bruk de siste minuttene på å rette." }; }; };

/* ---------- Figurer til forklaringene (HTML, så linjene brytes på mobil) ---------- */
const TT = s => T(e(s)), hx = f => FARGE[f] || f, an = (k, d, v = .5) => `class="a-${k}" style="--d:${rd(d)}s;--v:${v}s;`;
const brik = (t, f = "bla", under = "", d = 0) => `<span ${an("inn", d)}display:inline-block;margin:3px 2px;padding:3px 9px;border-radius:8px;border:2px solid ${hx(f)};background:${hx(f)}22;line-height:1.3;vertical-align:top">${T(`{es:${t}}`)}${under ? `<small style="display:block;font-size:13px;font-weight:600;opacity:.85">${TT(under)}</small>` : ""}</span>`;
// Spansk setning av biter: "tekst" eller ["ord", farge, merkelapp]
const setn = (l, { d = .2, p = .5, s = 18 } = {}) => { let n = d - p; return `<div style="font-size:${s}px;font-weight:600;line-height:2.1;text-align:center;padding:4px 2px">` + l.map(x => typeof x === "string" ? T(`{es:${x}}`) : brik(x[0], x[1], x[2], n += p)).reduce((a, b, i) => a + (i && !(typeof l[i] === "string" && /^[.,?!;:]/.test(l[i])) ? " " : "") + b, "") + "</div>"; };
const linjer = (l, { d = .2, p = .8, s = 17 } = {}) => l.map((x, i) => `<div ${an("vis", d + i * p)}">${setn(x, { d: d + i * p + .2, s })}</div>`).join("");
// Bokser under hverandre: [[tittel, tekst, farge], …]
const bokser = (l, { d = .2, p = .7 } = {}) => l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:520px;padding:8px 12px;border-radius:8px;border-left:5px solid ${hx(f)};background:${hx(f)}18;font-size:16px;line-height:1.45"><b>${TT(a)}</b>${b ? "<br>" + TT(b) : ""}</div>`).join("");
// Vanlige feil: [[feil, riktig], …]
// Kolonner: [[overskrift, farge, [linjer]], …]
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
const boyd = (v, p, t) => t === "inf" ? v : t === "sp" || t === "cp" ? (/se$/.test(v) ? IND[p].replace(/^les?$/, "se") + " " : "") + F.es.verb("haber", p, t === "sp" ? "subjimperfecto" : "condicional") + " " + F.es.participio(v) : F.es.verb(v, p, TID[t]);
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

/* ==================== Klar for eksamen ==================== */
const K7 = "Klar for eksamen";
/* ---------- Lytting ----------  «# det som sies», og så linjer «spørsmål | riktig | feil | feil || forklaring» */
const opptak = t => t.trim().split(/\n(?=# )/).map(b => { const l = L(b); return { s: l[0].slice(1).trim(), q: l.slice(1).map(x => { const [a, h] = del(x, "||"), [q, svar, ...feil] = del(a); if (!h || feil.length < 2) throw new Error("Opptak: " + x); return { q, svar, feil, h }; }) }; });
const hoer = (l, min = 12) => (r, n) => { const x = r.av(vindu(l, n, min)), q = r.av(x.q), es = q.q[0] === "¿"; return V(es ? `<${q.q}>` : q.q, q.svar, q.feil, [{ t: `<${x.s}>` }, { t: q.h }], { ...(es ? ES : {}), ...hor(x.s), hint: es ? "Les spørsmålet, og finn spørreordet først. Hør så etter akkurat det: hvem, hvor, når, hvor mye eller hvorfor." : "Les spørsmålet først, og hør så en gang til. Lytt bare etter det du trenger." }); };
const LT = opptak(`# Atención, por favor. El tren con destino a Zaragoza de las diez y cuarto saldrá con veinte minutos de retraso. La salida será por la vía siete, y no por la vía cuatro. Disculpen las molestias.
Når går toget? | 10.35 | 10.15 | 10.20 || Kvart over ti pluss tjue minutter.
Hvilket spor går toget fra? | spor 7 | spor 4 | spor 20 || <Por la vía siete, y no por la vía cuatro.>
Hvor går toget? | til Zaragoza | til Salamanca | til Valencia || <Con destino a> = til.
# Hola, Lucía, soy tu tía. Mira, que al final no puedo llevarte al dentista, porque tengo una reunión. Te va a llevar Hugo en la moto. ¡Ponte el casco! Y llámame cuando salgas.
Hvem kjører Lucía? | Hugo | tanta | tannlegen || <Te va a llevar Hugo en la moto.>
Hva skal Lucía gjøre etterpå? | ringe tanta | ta med hjelmen til tanta | dra på et møte || <Llámame cuando salgas.>
Hvorfor kan ikke tanta kjøre? | Hun har et møte | Hun har mistet hjelmen | Mopeden er ødelagt || <Porque tengo una reunión.>
# Buenas tardes. Le llamo de la biblioteca de San Telmo. Tiene usted tres libros prestados desde marzo. Dos ya los puede renovar por internet, pero la novela la espera otra lectora. Tráigala antes del viernes, por favor.
Hva må gjøres med romanen? | Den må leveres før fredag | Den kan fornyes på nettet | Den må betales || <Tráigala antes del viernes.>
Hvorfor kan ikke romanen fornyes? | En annen venter på den | Den er ødelagt | Den er lånt siden i fjor || <La espera otra lectora.>
Hvor mange bøker kan fornyes? | to | tre | én || <Dos ya los puede renovar por internet.>
# Mañana empezará soleado en toda la costa. Por la tarde llegarán nubes desde el oeste, y por la noche lloverá con fuerza en Galicia. En el sur, en cambio, no caerá ni una gota, y se alcanzarán los treinta grados.
Hvor regner det? | i Galicia | i sør | langs hele kysten || <Lloverá con fuerza en Galicia.>
Når kommer skyene? | om ettermiddagen | om morgenen | om natta || <Por la tarde llegarán nubes.>
¿Cómo estará el sur? | seco y caluroso | lluvioso y fresco | nublado y frío || <No caerá ni una gota>, og tretti grader.
# —¿Qué tal la entrevista? —Pues mira, llegué tarde, me equivoqué de piso y llamé Marta a la jefa, que se llama Mónica. —Madre mía. ¿Y? —Empiezo el lunes.
Hvordan gikk intervjuet? | Hun fikk jobben, tross alt | Hun fikk ikke jobben | Hun får vite det på mandag || <Empiezo el lunes.> = Jeg begynner på mandag.
Hva heter sjefen? | Mónica | Marta | Mercedes || Hun sa feil navn: <llamé Marta a la jefa, que se llama Mónica>.
¿Qué NO le pasó? | Olvidó el currículum. | Llegó tarde. | Se equivocó de piso. || CV-en nevnes ikke.
# —Perdone, ¿para ir al Museo de Cerámica? —Uy, está lejos para ir andando. Siga recto hasta la plaza y coja el autobús quince, no el cinco. Bájese en la tercera parada. Y dese prisa, que cierran a las dos.
Hvilken buss skal man ta? | nummer 15 | nummer 5 | nummer 3 || <El quince, no el cinco.>
Hvor går man av? | på tredje holdeplass | på plassen | på femte holdeplass || <En la tercera parada.>
Hvorfor må man skynde seg? | Museet stenger klokka to | Bussen går om to minutter | Det begynner å regne || <Que cierran a las dos.>
# Me llamo Rubén y soy pastor. Sí, pastor de ovejas, con veintiséis años. Antes trabajaba en un banco en Valencia. Ganaba el doble, pero dormía la mitad. Mis amigos pensaban que volvería en un mes. Ya llevo tres años.
Hva gjorde Rubén før? | Han jobbet i bank | Han var student | Han var gjeter i Valencia || <Trabajaba en un banco.>
Hva var verre før? | søvnen | lønna | vennene || <Dormía la mitad> = sov halvparten.
¿Cuánto tiempo lleva de pastor? | tres años | un mes | veintiséis años || <Ya llevo tres años.>
# Señoras y señores, en unos minutos tocaremos la última canción. Si alguien ha perdido unas llaves con un pez de madera, las tenemos detrás del escenario. Y el dueño del coche rojo que está delante de la salida, que lo mueva, por favor, o no nos vamos ninguno.
Hva er funnet? | nøkler | en fisk | en bil || <Unas llaves con un pez de madera>: nøkler med en trefisk.
Hva er problemet med den røde bilen? | Den står foran utgangen | Den er meldt stjålet | Lysene på den står på || <Delante de la salida.>
Hvor er nøklene? | bak scenen | i bilen | ved utgangen || <Detrás del escenario.>
# —¿Vienes el viernes al teatro? —Me encantaría, pero trabajo. ¿Y el sábado? —El sábado ya no quedan entradas. El domingo sí, a las seis. —Pues el domingo. Yo pongo el coche.
Når skal de i teateret? | søndag klokka seks | fredag | lørdag klokka seks || <Pues el domingo.>
Hva er galt med lørdag? | Det er utsolgt | En av dem jobber | Teateret er stengt || <Ya no quedan entradas.>
¿Cómo van a ir? | en coche | en autobús | andando || <Yo pongo el coche.> = Jeg stiller med bil.
# En mi familia nadie tira el pan duro. Mi abuela hacía sopa de ajo, mi madre hace torrijas y yo, que no sé cocinar, se lo doy a las gallinas de la vecina. Ella me da huevos. Creo que soy el que mejor lo ha entendido.
Hva gjør fortelleren med det tørre brødet? | gir det til høner | lager suppe | kaster det || <Se lo doy a las gallinas de la vecina.>
Hva får han igjen? | egg | suppe | høner || <Ella me da huevos.>
¿Quién hacía sopa? | la abuela | la madre | la vecina || <Mi abuela hacía sopa de ajo.>
# El ayuntamiento ha decidido cerrar el centro a los coches los domingos. La medida empezará en abril y durará seis meses. Los comerciantes están divididos: unos creen que venderán más, y otros temen perder clientes. Los autobuses funcionarán como siempre.
Når blir sentrum stengt for biler? | på søndager fra april | hver dag fra april | på søndager om seks måneder || <Los domingos … empezará en abril.>
Hva mener de som har butikker? | De er uenige | Alle er for | Alle er mot || <Están divididos.>
¿Qué pasará con los autobuses? | Nada, seguirán igual. | No habrá los domingos. | Serán gratis. || <Funcionarán como siempre.>
# Hola, chicos. Os recuerdo que el trabajo se entrega el día doce, no el veintidós. Podéis hacerlo solos o en parejas, pero en grupos de tres, no. Y quien copie de internet tendrá un cero, aunque esté muy bien copiado.
Når er innleveringen? | den 12. | den 22. | den 2. || <El día doce, no el veintidós.>
Hva er ikke lov? | å være tre på gruppa | å jobbe to og to sammen | å jobbe helt alene || <En grupos de tres, no.>
Hva sier læreren om å kopiere? | Det gir null, uansett hvor godt det er gjort | Det er greit hvis det er godt gjort | Det gir null bare hvis det er dårlig gjort || <Aunque esté muy bien copiado.>
# —¿Diga? —Buenos días, llamo por el piso de la calle Olmo. ¿Sigue libre? —Sí, pero no es un piso, es una habitación. Son trescientos ochenta al mes, con gastos. —¿Y admiten animales? —Peces, sí. Gatos, depende del gato.
Hva er det som leies ut? | et rom | en leilighet | et helt hus || <No es un piso, es una habitación.>
Hva koster det? | 380 euro med utgifter | 380 euro uten utgifter | 318 euro med utgifter || <Trescientos ochenta al mes, con gastos.>
¿Qué dice del gato? | Que tal vez. | Que no. | Que sí, sin problema. || <Depende del gato.>
# Cuando llegué a Noruega, la gente me decía que eran fríos. No es verdad. Son tímidos. Mi vecino tardó dos años en saludarme, pero el día que se me rompió la calefacción, estaba en mi puerta con una estufa antes de que yo llamara a nadie.
Hva mener hun om nordmenn? | De er sjenerte, ikke kalde | De er kalde mot utlendinger | De er altfor nysgjerrige || <No es verdad. Son tímidos.>
Hva gjorde naboen da varmen gikk? | Han kom med en ovn | Han ringte etter hjelp | Han hilste for siste gang || <Con una estufa.>
¿Cuánto tardó el vecino en saludarla? | dos años | dos días | un invierno || <Tardó dos años en saludarme.>
# La exposición reúne sesenta fotografías hechas por niños de un barrio de Lima. Nadie les dijo qué tenían que fotografiar. Casi ninguno retrató la pobreza, que es lo que esperaban los periodistas. Fotografiaron a sus perros, a sus madres y, sobre todo, partidos de fútbol.
Hva overrasket journalistene? | Nesten ingen tok bilder av fattigdom | Mange av bildene var uskarpe | Nesten alle tok bilder av seg selv || <Casi ninguno retrató la pobreza, que es lo que esperaban los periodistas.>
Hva hadde barna fått beskjed om å ta bilde av? | De fikk velge selv | mødrene sine på jobb | fattigdommen i gata || <Nadie les dijo qué tenían que fotografiar.>
Hva tok de flest bilder av? | fotballkamper | hunder | journalister || <Sobre todo, partidos de fútbol.>
# —Yo prohibiría los móviles en el instituto. —¿También en el recreo? —En el recreo, sobre todo. En clase ya los controla el profesor. Es en el patio donde nadie habla con nadie. —Pues yo en el patio no hablaría con nadie ni sin móvil.
Hvor er det viktigst å forby mobilen, mener den første? | i friminuttet | i timen | hjemme || <En el recreo, sobre todo.>
Hvorfor? | Fordi ingen snakker sammen der | Fordi lærerne ikke ser dem der | Fordi det er så mye bråk der || <Es en el patio donde nadie habla con nadie.>
Hva sier den andre om seg selv? | Jeg ville ikke snakket med noen uansett | Jeg ville savnet mobilen min altfor mye | Jeg snakker med alle i friminuttet || <Ni sin móvil> = ikke uten mobil heller.
# Dicen que el español es una lengua, pero a mí me parecen veinte. Trabajé en un hotel en Panamá, y pedí una toalla para secarme. Hasta ahí, bien. Luego pedí «una manta» y me miraron raro. Allí se dice «cobija». Pasé la noche con dos toallas.
Hva ville hun egentlig ha? | et teppe | et håndkle til | et rom til || <Una manta> = et teppe, som heter <cobija> mange steder i Latin-Amerika.
Hvordan endte det? | Hun sov med to håndklær | Hun fikk til slutt et teppe | Hun byttet til et annet hotell || <Pasé la noche con dos toallas.>
Hva er poenget hennes? | Spansk varierer mye fra land til land | Hotellene i Panama er for kalde | Spansk er likt i alle landene || <A mí me parecen veinte.>
# Este verano no hubo vacaciones. Mi padre se rompió una pierna el primer día, al bajar del coche. Al bajar del coche, digo, no escalando. Así que nos quedamos en casa jugando a las cartas. Si me preguntas, fue el mejor verano de mi vida, pero a él no se lo digas.
Hvordan brakk faren beinet? | Han gikk ut av bilen | Han klatret | Han spilte fotball || <Al bajar del coche.>
Hva mener fortelleren om sommeren? | at den var den beste | at den var ødelagt | at den var kjedelig || <El mejor verano de mi vida.>
¿Qué no debe saber el padre? | que al hijo le gustó el verano | que su hijo se rompió la pierna | que en casa jugaron a las cartas || <A él no se lo digas.>
# Según un estudio de la universidad, los alumnos que tomaron apuntes a mano recordaban más que los que escribieron en el ordenador. Ahora bien, los investigadores avisan: la diferencia era pequeña, y solo participaron cuarenta personas.
Hva viste undersøkelsen? | Notater for hånd ga litt bedre hukommelse | Notater på PC ga mye bedre hukommelse | Det var ingen forskjell på gruppene || <Recordaban más>, men <la diferencia era pequeña>.
Hvorfor ber forskerne oss være forsiktige? | Få deltok, og forskjellen var liten | Studien er over tjue år gammel | Studentene visste hva de testet || <Solo participaron cuarenta personas.>
¿Qué significa «ahora bien» aquí? | pero | por eso | por ejemplo || <Ahora bien> innleder et forbehold.
# El alcalde dijo ayer que el puente estaría terminado en junio. Lo mismo dijo el año pasado. Y el anterior. Los vecinos han puesto un cartel en la entrada de la obra: «Felicidades, puente, hoy cumples cinco años».
Hva er tonen i nyheten? | ironisk | stolt | sørgmodig || Skiltet gratulerer brua med fem år som byggeplass.
Hva lovet ordføreren? | at brua er ferdig i juni | at brua er fem år | at naboene får en ny vei || <Estaría terminado en junio.>
¿Qué opinan los vecinos? | Que las obras duran demasiado. | Que el puente quedará muy bonito. | Que el cartel es demasiado feo. || Ironien viser at de er lei.
# —Si hubiera sabido que era tan difícil, no habría empezado. —¿Te arrepientes? —Qué va. Solo digo que no habría empezado, y que menos mal que no lo sabía.
Angrer han? | Nei, han er glad for at han begynte | Ja, han ville ha sluttet med en gang | Litt, for det tok for mye tid || <Qué va> = slett ikke. <Menos mal que no lo sabía> = heldigvis visste jeg det ikke.
Hva visste han ikke på forhånd? | at det var så vanskelig | at han kom til å angre | når det begynte || <Si hubiera sabido que era tan difícil …>
¿Qué significa «menos mal»? | por suerte | qué pena | no está bien || <Menos mal> = heldigvis.`);
const LTP = L(`pero | perro | El perro duerme. | <rr> er en lang, rullende lyd.
caro | carro | El carro es nuevo. | Én <r> mellom vokaler er kort, <rr> er lang.
hablo | habló | Ayer habló con Ana. | Trykket på siste stavelse: <habló>, fortid.
trabajo | trabajó | Trabajó hasta tarde. | <Trabajó>: han eller hun, i fortid.
esta | está | Está cansado. | <Está> har trykk på siste stavelse.
ano | año | Cumple un año. | <ñ> høres ut som «nj».
llego | llegó | Llegó el martes. | <Llegó>: fortid, trykk på slutten.
compraría | compraré | Compraré la bici. | <-ré>: framtid. <-ría>: ville.
vendría | vendrá | Vendrá mañana. | <Vendrá>: kommer til å komme.
tuviera | tuviéramos | Si tuviéramos tiempo… | <-éramos>: vi.
casa | caza | Mi abuelo caza conejos. | Mange i Spania skiller dem: <caza> har th-lyd. I Latin-Amerika høres de like ut, og da må setningen hjelpe deg.
mesa | misa | Van a misa los domingos. | <Misa> = gudstjeneste.`).map(x => { const [a, b, s, h] = del(x); return { a, b, s, h, r: [a, b].find(w => ordrens(s).toLowerCase().split(" ").includes(w)) }; });
const ltpar = (r, n) => { const x = r.av(LTP), f = x.r === x.a ? x.b : x.a, hull = x.s.replace(new RegExp(x.r, "i"), "___"); return V(`${n > 1 ? "<Escucha. ¿Qué palabra oyes?>" : "Hør. Hvilket ord sies?"} (<${hull}>)`, x.r, [f], [{ t: `<${x.s}>` }, { t: x.h }], { ...ES, ...hor(x.s), hint: "Hør etter hvor trykket ligger, og les setningen: Hva gir mening?" }); };
const LTD = diktat(`¿A qué hora sale el último tren? | Når går det siste toget?
Me gustaría que vinieras con nosotros. | Jeg skulle gjerne sett at du ble med oss.
Todavía no me han contestado. | De har ikke svart meg ennå.
Si pudiera, me quedaría aquí. | Hvis jeg kunne, ville jeg blitt her.
No creo que llueva esta tarde. | Jeg tror ikke det regner i ettermiddag.
Cuando llegamos, ya habían cerrado. | Da vi kom, hadde de alt stengt.
Dice que no sabía nada. | Hun sier at hun ikke visste noe.
Hace años que no lo veo. | Det er mange år siden jeg har sett ham.
Hay que entregarlo antes del jueves. | Det må leveres før torsdag.
Se fue sin decir adiós. | Han dro uten å si ha det.
Por un lado es barato, pero está lejos. | På den ene siden er det billig, men det ligger langt unna.
Me alegro de que hayas venido. | Jeg er glad for at du har kommet.
Lo habría hecho de otra manera. | Jeg ville gjort det på en annen måte.
No sé qué decirte. | Jeg vet ikke hva jeg skal si til deg.`);
const LTS = spm(`v Opptaket på en prøve går for fort. Hva er lurest? | Finne nøkkelord, og ta resten neste gang | Skrive ned alt ord for ord | Slutte å høre etter første ukjente ord | Oversette hver setning til norsk i hodet || Du trenger sjelden alt. Spørsmålet sier hva du skal lete etter.
v Du hører <dieciséis> og <sesenta>. Hvordan skiller du lettest 16 og 60? | <Dieciséis> har trykket på slutten, <sesenta> på midten | De uttales likt, så du må se på sammenhengen | <Sesenta> har flere stavelser enn <dieciséis> | <Dieciséis> har trykket på <die->, <sesenta> på <se-> || Si dem høyt: <dieciSÉIS> og <seSENta>. Begge har tre stavelser.
V ¿Qué expresión anuncia un cambio de opinión? | Pensándolo bien… | Por ejemplo… | Como ya he dicho… | En primer lugar… || <Pensándolo bien> = når jeg tenker meg om.
V En una conversación oyes «¡Qué va!». ¿Qué significa? | No, en absoluto. | Sí, claro. | ¿Adónde va? | Tal vez. || <¡Qué va!> = slett ikke. Vanlig i Spania.
V Alguien dice «¡Menos mal!». ¿Cómo se siente? | aliviado | enfadado | triste | aburrido || <Menos mal> = heldigvis, for et hell.
V Oyes «Ya te digo». ¿Qué quiere decir? | Está de acuerdo. | Va a contarte algo. | No te cree. | Te pide silencio. || <Ya te digo> = du sier noe, helt enig.
v I Buenos Aires hører du «sjo me sjamo». Hva sier personen? | <Yo me llamo> | <Yo me amo> | <Ya me llamó> | <Yo me ducho> || <Y> og <ll> blir en sj-lyd i store deler av Argentina og Uruguay.
v I Sevilla hører du «lo niño». Hva betyr det som regel? | <los niños>, med s-er som faller bort | <lo niño>, «det barnslige» | <el niño>, med feil artikkel | <dos niños>, sagt veldig fort || I Andalucía, Karibia og flere andre steder blir s-en svak eller borte sist i stavelsen.
P Hva forteller ordet deg når du lytter? | en cambio = nå kommer det motsatte / o sea = nå kommer en forklaring / total, que … = nå kommer konklusjonen / por cierto = nå kommer et nytt tema || Slike ord er veiskilt i talen.
S Cuando no entiendes una palabra, tienes que parar el audio siempre. | F || <El contexto> hjelper ofte noen sekunder senere.`);
ferd({ id: "es12-lytt", kap: K7, navn: "Lytte til vanlig tale", ikon: "🎧", om: "Beskjeder, nyheter og samtaler i normal fart, med ironi og aksenter.", unike: 40,
  forklar: () => [
    { t: "På dette nivået er målet ikke å høre **alt**, men å finne det du trenger og få med deg tonen. Les spørsmålet først, og bestem deg for hva slags svar du leter etter.", f: bokser([["Før", "Tall, sted, person eller grunn?", "bla"], ["Første gang", "Hvem snakker, og hvorfor?", "gronn"], ["Andre gang", "Akkurat det de spør om", "gul"]]) },
    { t: "Ofte nevnes det **gale** svaret også. Småordene avgjør:", f: linjer([["El quince,", ["no", "rod", "ikke"], "el cinco."], ["No es un piso,", ["es", "gronn", "det er"], "una habitación."], ["El sábado", ["ya no", "rod", "ikke lenger"], "quedan entradas."]]) },
    { t: "Lytt etter **verbtiden**. <Habló> og <hablo> skilles bare av trykket, og <compraré> (skal) og <compraría> (ville) av én vokal." },
    { t: "Ironi høres på innholdet: <Felicidades, puente, hoy cumples cinco años.> Ingen gratulerer en byggeplass på alvor. Spør deg: Kan dette være bokstavelig ment?" },
    { t: "Folk snakker ulikt. Hør på nyheter, podkaster og serier fra flere land, gjerne ti minutter om dagen med spansk tekst. Det er den beste treningen som finnes.", f: tab([["Hvor", "Det du hører"], ["det meste av Spania", "<gracias> med th-lyd"], ["Latin-Amerika", "<gracias> med s-lyd"], ["Buenos Aires", "<yo> ≈ «sjo»"], ["Andalucía, Karibia", "s-en svekkes: <los amigos> → «loh amigo»"]]) }
  ],
  oppgave: grader([[hoer(LT), hoer(LT), ltpar, LTD, av(LTS)], [hoer(LT), hoer(LT), LTD, av(LTS), ltpar], [hoer(LT), hoer(LT), LTD, hoer(LT), ltpar], [hoer(LT), hoer(LT), LTD, av(LTS)], [hoer(LT), hoer(LT), LTD, hoer(LT)]]) });

/* ---------- Diskutere uten å ha forberedt seg ---------- */
const DEG = GR(gruppebank(`si hva du mener | En mi opinión ; Desde mi punto de vista ; A mí me parece que ; Yo diría que ; Estoy convencida de que || Etter <me parece que> kommer vanlig form, etter <no me parece que> konjunktiv.
være uenig | No lo veo así ; No estoy de acuerdo ; Yo lo veo de otra manera ; Siento llevarte la contraria ; Eso no es del todo cierto || Si at du er uenig i saken, ikke i personen.
være litt enig | Tienes razón, pero ; Hasta cierto punto ; Entiendo lo que dices, aunque ; Puede ser, pero ; En parte sí || Å gi den andre litt rett gjør ditt eget svar sterkere.
be om ordet | ¿Puedo decir algo? ; Perdona que te interrumpa ; Déjame añadir una cosa ; Si me permites ; Una cosa más || <Perdona que> + konjunktiv: <que te interrumpa>.
vinne tid | A ver ; Pues mira ; Buena pregunta ; Déjame pensar ; Nunca lo había pensado || Slike småord gir deg tre sekunder, og det høres spansk ut.
spørre tilbake | ¿Y tú qué opinas? ; ¿A qué te refieres? ; ¿Por qué lo dices? ; ¿Tienes algún ejemplo? ; ¿Estás segura? || Et godt spørsmål er også et bidrag.`), { sorter: "Hva bruker du uttrykket til i en diskusjon?", hvilke: "Hvilke uttrykk bruker du for å **#**?" }, "Prøv å si uttrykket høyt med «…» etter. Hva kommer naturlig etterpå?");
const DEA = PAR(parbank(`Los zoológicos protegen especies. = Sí, pero los animales viven encerrados.
El coche eléctrico contamina menos. = Depende de cómo se produzca la electricidad.
Los deberes ayudan a aprender. = No a quien no tiene a nadie que le ayude en casa.
Viajar en avión abre la mente. = También se puede conocer mundo en tren.
Hay que prohibir los patinetes en la acera. = Entonces hacen falta más carriles bici.
Los jóvenes no leen. = Leen muchísimo, pero en el móvil.
La siesta es de vagos. = Hay estudios que dicen que descansar mejora la concentración.
El deporte en la tele aburre. = A mí me emociona más que una película.
Los museos deberían ser gratis. = ¿Y quién paga entonces a los vigilantes?
Con dieciséis años se debería poder votar. = Muchos a esa edad todavía no siguen las noticias.
El uniforme evita las diferencias. = Las diferencias se ven también en los zapatos.
Comer carne es natural. = Que algo sea natural no significa que sea necesario.
Las redes sociales unen a la gente. = A veces uno se siente más solo después de usarlas.
Estudiar idiomas es perder el tiempo, hay traductores. = Un traductor no te cuenta un chiste en la cena.`.split("\n").map(x => x + " || Innvendingen svarer på akkurat det den første sier.").join("\n")), { par: "<Relaciona cada opinión con la respuesta adecuada.>", a: "<¿A qué opinión contesta esta frase?>", b: "<¿Qué respuesta contradice mejor esta opinión?>" }, "", "Koble hver mening med innvendingen som passer. Se etter samme tema.");
const DEC = GR(gruppebank(`a favor | Las clases empezarían con alumnos despiertos ; Los adolescentes dormirían más ; Habría menos retrasos por la mañana || Argumenter for at skolen skal begynne senere.
en contra | Las actividades de la tarde acabarían de noche ; Los padres que trabajan temprano tendrían problemas ; El autobús escolar costaría más || Argumenter mot at skolen skal begynne senere.`), { sorter: "<Propuesta: el instituto debería empezar a las diez. ¿A favor o en contra?>", hvilke: "<Propuesta: el instituto debería empezar a las diez. ¿Qué argumentos están #?>" }, "Forslag: Skolen bør begynne klokka ti. Hvilke argumenter er for, og hvilke er mot?");
const DEC2 = GR(gruppebank(`a favor | Sin móvil, la gente hablaría más en el recreo ; Habría menos distracciones ; Nadie grabaría a otros sin permiso ; Los profesores perderían menos tiempo || Argumenter for et mobilforbud.
en contra | Es útil para buscar información ; Hay que aprender a usarlo bien, no a esconderlo ; Las familias quieren poder llamar ; La prohibición sería difícil de controlar || Argumenter mot et mobilforbud.`), { sorter: "<Propuesta: prohibir el móvil en el instituto. ¿A favor o en contra?>", hvilke: "<Propuesta: prohibir el móvil en el instituto. ¿Qué argumentos están #?>" }, "Forslag: mobilforbud på skolen. Hvilke argumenter er for, og hvilke er mot?");
const DEC3 = GR(gruppebank(`a favor | Los jóvenes vivirán más años con las decisiones de hoy ; A los dieciséis ya se puede trabajar y pagar impuestos ; Así la política se acercaría a los institutos ; Votar se aprende votando || Argumenter for stemmerett for sekstenåringer.
en contra | A esa edad es fácil dejarse influir ; Muchos todavía dependen de sus padres ; Sería raro no poder conducir y sí elegir un gobierno ; Es posible que muy pocos fueran a votar || Argumenter mot stemmerett for sekstenåringer.`), { sorter: "<Propuesta: votar a los dieciséis años. ¿A favor o en contra?>", hvilke: "<Propuesta: votar a los dieciséis años. ¿Qué argumentos están #?>" }, "Forslag: stemmerett for sekstenåringer. Hvilke argumenter er for, og hvilke er mot?");
const DER = samtaler(`@ Dere diskuterer turisme i klassen.
LUCÍA: El turismo solo trae problemas.
TÚ: …
= Entiendo lo que dices, aunque también da trabajo a mucha gente. | Cállate, que tú no sabes nada de economía ni de turismo. | El turismo es muy interesante y hay turistas en todas partes. || Litt enig, og så et motargument. Da fortsetter samtalen.
@ Mateo har snakket lenge, og du vil si noe.
MATEO: … y además, la ciudad es cara, y además…
TÚ: …
= Perdona que te interrumpa. ¿Puedo decir algo? | ¡Basta ya, Mateo! Ahora me toca a mí, ¿vale? | Sí, sí, sí, ya lo hemos entendido todos. || <Perdona que te interrumpa> er den høflige måten å bryte inn på.
@ Du skjønner ikke helt hva Camila mener.
CAMILA: Para mí, la libertad también es aburrirse.
TÚ: …
= ¿A qué te refieres? ¿Puedes poner un ejemplo? | Eso que dices no tiene ningún sentido. | Sí, claro, estoy de acuerdo con todo. || Spør før du er uenig.
@ Læreren spør om noe du aldri har tenkt på.
PROFESOR: ¿Debería tener derechos un río?
TÚ: …
= Buena pregunta. Nunca lo había pensado. A ver… | No sé, no he preparado esa pregunta. | No sé nada de eso. ¿He terminado ya? || Du vinner tid på spansk. Et nakent <no sé> stopper samtalen.
@ Jonas har misforstått deg.
JONAS: Entonces, ¿tú quieres prohibir todos los coches?
TÚ: …
= No, no es eso. Lo que digo es que en el centro sobran. | Sí, todos los coches. Hasta los de juguete, si hace falta. | Nunca me escuchas, así que contigo no hablo. || <Lo que digo es que …> retter opp uten å bli sur.
@ Thiago har et godt poeng, men du er ikke overbevist.
THIAGO: Che, con más bicis habría menos ruido.
TÚ: …
= En eso te doy la razón, pero ¿y las personas mayores? | Nunca tenés razón, así que mejor ni contesto. | Sí, tenés razón en todo. No digo nada más. || <Darle la razón a alguien> = gi noen rett. Så kommer innvendingen.
@ Diskusjonen er i ferd med å bli en krangel.
ANDRÉS: ¡Siempre dices lo mismo!
TÚ: …
= Vamos a calmarnos. Creo que en el fondo queremos lo mismo. | ¡Y tú más! Además, fuiste tú quien empezó todo esto. | Pues yo me voy. Con vosotros no se puede hablar. || Å finne fellesnevneren er en språkhandling man kan øve på.
@ Du vil ha med en som ikke har sagt noe.
LUCÍA: Bueno, pues ya está claro.
TÚ: …
= Espera. Amina, ¿tú qué opinas? | Amina no habla nunca, así que sigamos. | Bueno, pues ya hemos hablado todos. || Å slippe andre til er også å delta.
@ Du merker at du har sagt noe feil.
MATEO: ¿Cómo que el treinta por ciento? Yo he leído el trece.
TÚ: …
= Tienes razón, me he equivocado. Es el trece. | Da igual, los números no le importan a nadie. | Pues yo sigo diciendo treinta, y punto. || Den som retter seg selv, blir trodd neste gang.
@ Noen spør om kilden din.
CAMILA: ¿Y eso quién lo dice?
TÚ: …
= Lo leí en un informe de la universidad de este año. | Lo sabe todo el mundo, no hace falta ninguna fuente. | Lo dice mi primo, y él nunca se equivoca en nada. || Si hvor du har det fra. «Alle vet» er ingen kilde.`);
const DEB = bank(`No creo que [sea|es|será] tan sencillo. | Jeg tror ikke det er så enkelt. | nc | ser
Creo que el ayuntamiento [debería|deba|debiera que] escuchar a los vecinos. | Jeg synes kommunen burde høre på naboene. | cr | deber, condicional
Es importante que [hablemos|hablamos|hablaremos] de esto. | Det er viktig at vi snakker om dette. | vur | hablar, nosotros
Me parece injusto que unos [paguen|pagan|pagarán] más que otros. | Jeg synes det er urettferdig at noen betaler mer enn andre. | vur | pagar
Está claro que el problema [existe|exista|existiera]. | Det er klart at problemet finnes. | cr | existir
No digo que [tengas|tienes|tendrás] culpa, digo que hay que hacer algo. | Jeg sier ikke at det er din skyld, jeg sier at noe må gjøres. | nc | tener, tú
Si [prohibiéramos~|prohibimos|prohibiríamos] los coches, ¿cómo iría la gente mayor? | Hvis vi forbød bilene, hvordan skulle de eldre komme seg fram? | si | prohibir, nosotros
Perdona que te [interrumpa|interrumpo|interrumpir], pero eso no es verdad. | Unnskyld at jeg avbryter, men det stemmer ikke. | vur | interrumpir, yo
Dudo que la medida [funcione|funciona|funcionará]. | Jeg tviler på at tiltaket virker. | nc | funcionar
Lo que me preocupa es que nadie [diga|dice|dirá] nada. | Det som bekymrer meg, er at ingen sier noe. | vur | decir
Estoy de acuerdo [contigo|con tú|con ti] en casi todo. | Jeg er enig med deg i nesten alt. | fast
[Depende|Depende en|Dependo] de la edad. | Det kommer an på alderen. | fast
No estoy [en contra de|contra que|en contrario] los cambios, pero sí de las prisas. | Jeg er ikke imot endringer, men jeg er imot hastverk. | fast
Tienes [razón|la verdad de|correcto], no lo había visto así. | Du har rett, jeg hadde ikke sett det sånn. | fast
Me gustaría que los mayores nos [escucharan~|escuchan|escucharían]. | Jeg skulle ønske de voksne hørte på oss. | si | escuchar, ellos`, {
  nc: "Etter <no creo que, no digo que, dudo que> kommer konjunktiv.", cr: "Etter <creo que> og <está claro que> kommer vanlig form: Du sier at det er sånn.",
  vur: "Du vurderer eller reagerer på noe: konjunktiv.", si: "Tenkt situasjon eller ønske: imperfekt konjunktiv.", fast: "Et fast uttrykk i diskusjoner."
}, "Sier du at noe er sånn, eller tviler, vurderer eller tenker du deg noe?");
const DES = snakk(`<¿Debería ser obligatorio votar?> Si hva du mener, og gi én grunn. | Yo creo que no debería ser obligatorio. Votar es un derecho, y también se puede decir algo quedándose en casa. | Jeg synes ikke det burde være obligatorisk. Å stemme er en rettighet, og man kan også si noe ved å bli hjemme. | sa tydelig hva jeg mente ; brukte <debería> ; ga en grunn
Du er uenig med en som sier <Los jóvenes no se interesan por nada>. Svar høflig. | No lo veo así. Muchos jóvenes son voluntarios o participan en manifestaciones. Quizá se interesan por otras cosas. | Jeg ser det ikke slik. Mange unge er frivillige eller deltar i demonstrasjoner. Kanskje de bryr seg om andre ting. | var uenig i saken, ikke i personen ; ga et eksempel
<¿Campo o ciudad?> Gi den andre siden litt rett før du svarer. | Entiendo que el campo es más tranquilo, pero yo prefiero la ciudad, porque todo está cerca y siempre pasa algo. | Jeg skjønner at landet er roligere, men jeg foretrekker byen, for alt er nært, og det skjer alltid noe. | ga den andre litt rett ; brukte <pero> eller <aunque>
Vinn tid, og svar: <¿Qué cambiarías de tu instituto?> | A ver, déjame pensar… Yo cambiaría los horarios. Si empezáramos más tarde, estaríamos más despiertos. | La meg se, la meg tenke … Jeg ville endret timeplanen. Hvis vi begynte senere, ville vi vært mer våkne. | fylte pausen på spansk ; brukte kondisjonalis
Be en annen om å forklare uttrykket <una vida normal>. | Perdona, ¿a qué te refieres con «una vida normal»? ¿Puedes poner un ejemplo? | Unnskyld, hva mener du med «et normalt liv»? Kan du gi et eksempel? | spurte høflig ; ba om et eksempel
<¿Habría que prohibir los animales en los circos?> Gi to grunner. | Sí, yo lo prohibiría. En primer lugar, viven encerrados. Además, hay circos sin animales que son estupendos. | Ja, jeg ville forbudt det. For det første lever de innestengt. Dessuten finnes det flotte sirkus uten dyr. | to grunner ; bandt dem sammen
Du har misforstått tallene. Rett deg selv. | Perdón, me he equivocado. Quería decir trece, no treinta. | Unnskyld, jeg tok feil. Jeg mente tretten, ikke tretti. | rettet feilen ; brukte <quería decir>
<¿La tecnología nos hace más felices?> Nevn begge sider. | Depende. Por un lado, podemos hablar con gente de todo el mundo. Por otro, a veces nos sentimos más solos. | Det kommer an på. På den ene siden kan vi snakke med folk fra hele verden. På den andre siden føler vi oss av og til mer ensomme. | viste begge sider ; brukte <por un lado … por otro>
Få med en som ikke har sagt noe. | Andrés, tú todavía no has dicho nada. ¿Cómo lo ves? | Andrés, du har ikke sagt noe ennå. Hvordan ser du på det? | brukte navnet ; stilte et åpent spørsmål
<¿Qué opinas de los exámenes?> Bruk <no creo que>. | No creo que los exámenes muestren todo lo que sabemos. Yo preferiría más trabajos en grupo. | Jeg tror ikke eksamener viser alt vi kan. Jeg ville heller hatt flere gruppearbeider. | konjunktiv etter <no creo que> ; kom med et alternativ
Diskusjonen står fast. Foreslå et kompromiss. | ¿Y si probamos las dos cosas? Un mes sin móviles y otro mes con normas más claras. Luego comparamos. | Hva om vi prøver begge deler? En måned uten mobiler og en måned med tydeligere regler. Så sammenligner vi. | kom med et forslag ; var konkret
Oppsummer en diskusjon om bil i sentrum. | En resumen, todos queremos un centro más tranquilo, pero no estamos de acuerdo en cómo conseguirlo. | Kort sagt vil alle ha et roligere sentrum, men vi er ikke enige om hvordan vi skal få det til. | sa hva dere er enige om ; sa hva dere er uenige om
<¿Es mejor ver una película en casa o en el cine?> Overbevis en som er uenig. | Entiendo que en casa es más barato, pero en el cine no miras el móvil. Además, la gente se ríe contigo. | Jeg skjønner at det er billigere hjemme, men på kino ser du ikke på mobilen. Dessuten ler folk sammen med deg. | møtte argumentet til den andre ; kom med et nytt
<¿Debe un famoso hablar de política?> Svar på direkten. | Pues mira, como ciudadano tiene derecho a hablar. Otra cosa es que le hagamos caso solo porque canta bien. | Altså, en kjendis har rett til å snakke som alle andre. Noe annet er om vi skal høre etter bare fordi noen synger godt. | svarte uten å stoppe ; skilte mellom to ting`);
const DET = spm(`v Hva gjør en spontan samtale lettere på eksamen? | At du kan vendinger som gir deg tid og holder samtalen i gang | At du har pugget lange svar | At du svarer så kort som mulig | At du bytter til norsk når det blir vanskelig || Pugger du hele svar, passer de sjelden til spørsmålet. Vendinger passer alltid.
v En annen sier noe du er sterkt uenig i. Hva er det beste første steget? | Vise at du har forstått, og så si hva du mener | Si at det er feil, og så gjenta det du mente | Bytte tema før det blir ubehagelig | Le litt, så alle skjønner at det er dumt || <Entiendo lo que dices, pero …>
s Du må alltid si det du faktisk mener i en språkprøve. | F || Det er språket som vurderes, ikke standpunktet. Velg siden du har flest ord til.
V ¿Qué frase es más respetuosa? | No comparto tu opinión. | Qué tontería. | Eso es mentira. | Estás equivocadísimo. || <No comparto tu opinión> = jeg deler ikke synet ditt.
V ¿Qué puedes decir si olvidas una palabra? | ¿Cómo se dice…? Es una cosa que sirve para abrir botellas. | Perdón, no hablo bien español. No puedo seguir. | Da igual. Hablemos de otra cosa más fácil. | La palabra está en el diccionario, búscala tú. || Forklar ordet: hva det brukes til, hvor man finner det.
V «Eso es harina de otro costal.» ¿Qué significa? | que es otro tema | que es demasiado caro | que es una mentira | que es muy fácil || Ordrett «det er mel fra en annen sekk»: en helt annen sak.
V «No hay que mezclar churras con merinas.» ¿Cuándo se dice? | cuando alguien compara dos cosas muy distintas | cuando alguien habla demasiado de comida | cuando alguien llega tarde a una reunión | cuando por fin todos están de acuerdo || <Churras> og <merinas> er to saueraser. Man skal ikke blande ting som ikke hører sammen.
R Ordena una buena intervención. | Entiendo lo que dices, / pero yo lo veo de otra manera. / Por ejemplo, en mi barrio el carril bici ha reducido el ruido. / ¿Tú no lo has notado en el tuyo? || Anerkjenn, si din mening, gi et eksempel, og kast ballen tilbake.
R Ordena la discusión. | Yo cerraría el centro a los coches. / ¿Y cómo llegarían los mayores al médico? / Los taxis y los autobuses podrían entrar. / Así sí me parece bien. || Forslag, innvending, løsning, enighet.
F ¿Qué frases mantienen viva la conversación? | ¿Y tú cómo lo ves? ; Cuéntame más. ; ¿Por qué piensas eso? | No sé. ; Pues vale. || Åpne spørsmål får den andre til å fortsette.
G Completa la discusión. | —Los deberes son inútiles. —No [lo|le|la] veo así. Creo que [ayudan|ayuden|ayudarán a que] a repasar. —Puede ser, pero no creo que todos [tengan|tienen|tendrán] tiempo. || <No lo veo así>, <creo que> + vanlig form, <no creo que> + konjunktiv.
G Completa la discusión. | —Perdona que te [interrumpa|interrumpo|interrumpiera]. ¿De dónde [has sacado|hayas sacado|sacarás] ese número? —De un artículo. —Me sorprende que [sea|es|será] tan alto. || <Perdona que, me sorprende que> + konjunktiv, spørsmålet i vanlig form.`);
const BDB = bildeopp("es-debate", `1-2 X publico | Está sentado de espaldas a nosotros y escucha. | Det sitter med ryggen til oss og hører etter. || Publikum: <el público>.
1-3 X microfono | Sin él, la última fila no oiría nada. | Uten den ville ikke den bakerste raden hørt noe. || Mikrofonen: <el micrófono>.
2-4 X moderador | No participa en la discusión: reparte los turnos de palabra. | Han deltar ikke i diskusjonen: Han fordeler taletiden. || Ordstyreren: <el moderador>.
2-4 X atril | Encima se dejan los papeles para no tenerlos en la mano. | Oppå den legger man papirene for å slippe å ha dem i hånda. || Talerstolen: <el atril>.
3-5 X moderador | Si alguien se pasa de tiempo, tendrá que interrumpirlo. | Hvis noen bruker for lang tid, må han avbryte. || Klokka står foran ordstyreren: <el moderador>.
1-3 S El tema del debate es el móvil en clase. | V || Det står på skjermen: <¿Móvil en clase?>
2-4 S El moderador está de pie entre los dos jóvenes. | F || Han sitter ved et bord: <está sentado>.
2-4 S Los dos jóvenes están hablando a la vez. | F || Bare jenta til venstre snakker. Den andre venter på tur: <espera su turno>.
3-5 S Alguien del público ha pedido la palabra. | V || Én i salen rekker opp hånda. <Pedir la palabra> = be om ordet.
1-3 G Ordstyreren sitter mellom dem. | El moderador está sentado [entre|detrás|encima de] los dos. || <Entre> = mellom.
2-4 G Nå er det din tur til å snakke. | Ahora te toca [a ti|a tú|para ti] hablar. || <Tocarle a alguien>: etter <a> heter det <ti>.
3-5 G Hun synes ikke at det er en god idé å forby mobilen. | No cree que [sea|es|será] buena idea prohibir el móvil. || <No creer que> gir konjunktiv.
4-5 G Ordstyreren ba dem om ikke å avbryte hverandre. | El moderador les pidió que no se [interrumpieran|interrumpían|interrumpir]. || <Pedir que> i fortid: <interrumpieran> (eller <interrumpiesen>).
3-5 O Publikum hører på debatten. | El público [escucha/está escuchando] el debate. | escuchan/oye || <El público> er entall: <escucha>.
4-5 O Jeg er ikke enig med deg. | (Yo) no estoy de acuerdo contigo. | con/soy || <Estar de acuerdo con>. «Med deg» blir <contigo>.
4-5 O Jeg synes at mobilen distraherer i timen. | (Yo) [creo/pienso/opino] que el [móvil/celular/teléfono] distrae en [clase/la clase]. = [Me parece/A mí me parece] que el [móvil/celular/teléfono] distrae en [clase/la clase]. = En [clase/la clase](,) el [móvil/celular/teléfono] distrae(,) [creo/en mi opinión]. = En mi opinión(,) el [móvil/celular/teléfono] distrae en [clase/la clase]. | distraiga/distraer || <Creo que> gir vanlig form: <distrae>.`);
ferd({ id: "es12-debate", kap: K7, navn: "Diskutere på direkten", ikon: "💬", om: "Være uenig, få ordet og vinne tid, uten å ha forberedt deg. Det meste sies høyt.", uprovd: true, unike: 40,
  forklar: () => [
    { t: "I en spontan samtale rekker du ikke å bygge lange setninger i hodet. Da hjelper det å ha **ferdige vendinger** for det som alltid skjer i en diskusjon:", f: tab([["Du vil", "Si"], ["mene noe", "<Yo diría que …>"], ["være uenig", "<Yo lo veo de otra manera.>"], ["bryte inn", "<Perdona que te interrumpa.>"], ["vinne tid", "<A ver, déjame pensar …>"], ["spørre tilbake", "<¿A qué te refieres?>"]]) },
    { t: "En debatt har faste roller. <El moderador> gir ordet: <Tiene usted la palabra.> Vil du inn, ber du om det: <Quería añadir una cosa.> Blir du avbrutt, kan du si: <Déjame terminar, por favor.>", f: F.bilde("es-debate", { navn: true }) },
    { t: "Den tryggeste oppskriften har fire ledd:", f: bokser([["anerkjenn", "<Entiendo lo que dices,>", "bla"], ["mening", "<pero yo lo veo de otra manera.>", "gronn"], ["eksempel", "<Por ejemplo, en mi barrio …>", "gul"], ["spørsmål", "<¿Tú qué opinas?>", "rod"]]) },
    { t: "Grammatikken du trenger mest, er denne: **mener** du noe, bruker du vanlig form. **Avviser eller vurderer** du, kommer konjunktiv.", f: linjer([["Creo que", ["es", "bla", "er"], "justo."], ["No creo que", ["sea", "rod", "er"], "justo."], ["Me parece raro que", ["sea", "rod", "er"], "gratis."]]) },
    { t: "Mangler du et ord, forklar det: <Es una cosa que sirve para …>, <Es lo contrario de …>, <Es como …, pero más …>. Det er en ferdighet, ikke en nødløsning." },
    { t: "Det er språket som vurderes, ikke hva du mener. Har du ingen mening om duer i byen, lån en." }
  ],
  oppgave: medBilde(BDB, grader([[DEG.sorter(2, 3), replikk(DER), DES(false), B.fyll(DEB), DEA.par(3)], [DEG.sorter(3, 2), replikk(DER), DES(false), DEC.sorter(2, 3), DEA.par(4), B.fyll(DEB)], [DEG.sorter(3, 3), DEA.b, DES(true), DEC2.sorter(2, 3), av(DET), B.velg(DEB)], [DES(true), DEA.a, DEC3.sorter(2, 4), av(DET), B.skriv(DEB), DEG.hvilke], [DES(true), DES(true), av(DET), B.rett(DEB), DEC3.sorter(2, 4), DEA.b]])) });
/* ---------- Holde en presentasjon ---------- */
const PRU = PAR(parbank(`Voy a hablarles de … = Jeg skal snakke til dere om …
He elegido este tema porque … = Jeg har valgt dette temaet fordi …
Mi presentación tiene tres partes. = Presentasjonen min har tre deler.
Empezaré por … = Jeg begynner med …
Pasemos ahora a … = La oss gå over til …
Como pueden ver en esta imagen, … = Som dere ser på dette bildet, …
Según los datos de … = Ifølge tall fra …
Esto nos lleva a … = Det fører oss til …
Me gustaría destacar que … = Jeg vil gjerne framheve at …
Para que se hagan una idea, … = For å gi dere et inntrykk, …
Volveré a este punto más tarde. = Jeg kommer tilbake til dette punktet.
Resumiendo, … = For å oppsummere, …
Lo que me llevo de este trabajo es … = Det jeg tar med meg fra dette arbeidet, er …
Gracias por su atención. = Takk for oppmerksomheten.
Si tienen preguntas, adelante. = Har dere spørsmål, så kom med dem.
No dispongo de ese dato. = Det tallet har jeg ikke.
Si he entendido bien la pregunta, … = Hvis jeg har forstått spørsmålet riktig, …`), { par: "Koble vendingen med det norske.", a: "Hvordan sier du dette i en presentasjon?", b: "Hva betyr vendingen?" }, "b", "Se etter verbet: <empezar, pasar, volver, resumir>.");
const PRB = GR(gruppebank(`åpne | Buenos días a todos ; Hoy quiero hablarles de un río ; Mi presentación tiene tres partes ; ¿Saben cuántas lenguas se hablan en México? || Et spørsmål eller et bilde fanger folk bedre enn <Mi presentación es sobre …>
gå videre | Pasemos ahora a la segunda parte ; Esto nos lleva a las causas ; Veamos un ejemplo ; En cuanto a la economía || Si fra når du bytter tema. Den som hører på, kan ikke bla tilbake.
avslutte | Resumiendo ; Para terminar, una última idea ; Gracias por su atención ; Si tienen preguntas, adelante || Slutt med en tanke, ikke med <y eso es todo>.`), { sorter: "Hvor i presentasjonen hører setningen hjemme?", hvilke: "Hvilke setninger passer når du skal **#**?" }, "Begynner man på noe, fortsetter man, eller runder man av?");
const PRS = snakk(`Åpne en presentasjon om et sted du liker. Begynn med et spørsmål. | ¿Han estado alguna vez en un pueblo donde solo viven doce personas? Hoy quiero hablarles del pueblo de mi abuelo. | Har dere noen gang vært i en landsby der det bare bor tolv mennesker? I dag vil jeg snakke om bygda til bestefaren min. | fanget lytteren ; sa hva temaet er
Si hvilke deler presentasjonen har. | Mi presentación tiene tres partes. Primero contaré la historia, después hablaré de la situación actual y al final daré mi opinión. | Presentasjonen min har tre deler. Først forteller jeg historien, så snakker jeg om situasjonen i dag, og til slutt sier jeg hva jeg mener. | tre deler ; brukte framtid
Gå over fra én del til den neste. | Hasta aquí, la historia. Pasemos ahora a la situación actual. | Så langt historien. La oss nå gå over til situasjonen i dag. | avsluttet den første delen ; sa hva som kommer
Forklar et bilde du viser. | Como pueden ver en esta foto, las casas están pintadas de colores muy vivos. Se pintaron así para que los pescadores las reconocieran desde el mar. | Som dere ser på dette bildet, er husene malt i sterke farger. De ble malt slik for at fiskerne skulle kjenne dem igjen fra sjøen. | beskrev bildet ; forklarte hvorfor det er med
Oppgi en kilde mens du snakker. | Según un informe de la universidad de 2025, casi la mitad de los jóvenes lee en el móvil. | Ifølge en rapport fra universitetet fra 2025 leser nesten halvparten av de unge på mobilen. | sa hvem som står bak ; sa årstallet
Fortell hvorfor du har valgt temaet. | He elegido este tema porque mi vecina es de Chile y me ha contado muchas cosas que no salen en los libros. | Jeg har valgt dette temaet fordi naboen min er fra Chile og har fortalt meg mye som ikke står i bøkene. | ga en personlig grunn
Du har mistet tråden. Finn tilbake. | Perdón, he perdido el hilo. Estaba hablando de las causas. La segunda causa es la economía. | Unnskyld, jeg mistet tråden. Jeg snakket om årsakene. Den andre årsaken er økonomien. | løste det på spansk ; fant tilbake til temaet
Avslutt med en tanke som folk husker. | Para terminar, una última idea: una lengua no muere cuando nadie la escribe, sino cuando nadie la habla con sus hijos. Gracias. | Til slutt en siste tanke: Et språk dør ikke når ingen skriver det, men når ingen snakker det med barna sine. Takk. | sa at du avslutter ; sluttet med en tanke
Sensor spør: <¿De dónde ha sacado la información?> | He usado dos artículos y una entrevista. Los artículos son de este año, y la entrevista la hice yo. | Jeg har brukt to artikler og et intervju. Artiklene er fra i år, og intervjuet har jeg gjort selv. | nevnte kildene ; sa noe om hvor gode de er
Sensor spør: <¿Qué es lo que más le ha sorprendido?> | Lo que más me ha sorprendido es que hace cincuenta años casi nadie hablara de este problema. | Det som overrasket meg mest, er at nesten ingen snakket om dette problemet for femti år siden. | begynte med <lo que más …> ; var konkret
Sensor spør om noe du ikke vet. | No dispongo de ese dato, pero supongo que ha aumentado, porque cada vez hay más turistas. | Det tallet har jeg ikke, men jeg antar at det har økt, for det kommer stadig flere turister. | var ærlig ; resonnerte videre
Sensor spør: <¿Y cómo es en Noruega?> | En Noruega es diferente. Aquí hay menos gente y más espacio, pero tenemos un problema parecido con las casas vacías. | I Norge er det annerledes. Her er det færre folk og mer plass, men vi har et lignende problem med tomme hus. | nevnte en forskjell ; nevnte noe som er likt
Du forsto ikke spørsmålet. | Perdone, no estoy segura de haber entendido la pregunta. ¿Me pregunta por las causas o por las consecuencias? | Unnskyld, jeg er ikke sikker på at jeg forsto spørsmålet. Spør De om årsakene eller om følgene? | brukte <usted> ; foreslo to tolkninger
Sensor er uenig med deg. | Es una buena observación. Aun así, creo que el ejemplo de Bogotá muestra lo contrario. | Det er en god innvending. Likevel tror jeg at eksempelet fra Bogotá viser det motsatte. | tok imot innvendingen ; sto for meningen med et eksempel
Presenter et dikt, en sang eller en film på tre setninger. | La película cuenta la historia de una mujer que vuelve a su pueblo después de treinta años. Lo mejor son los silencios. Me hizo pensar en mi propia familia. | Filmen forteller om en kvinne som vender tilbake til hjemstedet etter tretti år. Det beste er stillheten. Den fikk meg til å tenke på min egen familie. | sa hva den handler om ; sa hva jeg la merke til ; sa hva den gjorde med meg
Gi ett konkret eksempel på en påstand. | Mucha gente se va del campo. Por ejemplo, en el pueblo de mi abuelo la escuela cerró porque solo quedaban tres niños. | Mange flytter fra landsbygda. I bygda til bestefaren min ble for eksempel skolen lagt ned fordi det bare var tre barn igjen. | påstand og eksempel henger sammen`);
const PRT = spm(`v Hva bør stå på lysbildet ditt? | Et bilde eller noen få stikkord | Hele teksten, så alle kan lese med | Ingenting, aldri | Kildene med liten skrift og resten med stor || Står alt der, leser publikum i stedet for å høre på deg.
v Hvor mye bør du lese opp fra manus? | Nesten ingenting. Bruk stikkord | Alt, så det blir riktig | Bare innledningen og avslutningen | Alt, men fort || Opplest tekst viser ikke at du kan snakke. Stikkord gjør det.
v Du har øvd på presentasjonen, og den varer i to minutter mer enn avtalt. Hva gjør du? | Kutter et helt punkt | Snakker fortere | Hopper over avslutningen | Håper at ingen merker det || Ett punkt mindre er bedre enn alt i dobbel fart.
s Det er lurt å tenke ut hvilke spørsmål du kan få, og øve på dem. | V || De fleste spørsmålene er enkle å gjette: hvorfor, hvordan er det i Norge, hva synes du, hvor har du det fra.
V ¿Qué comienzo despierta más interés? | ¿Cuántas veces han tirado comida esta semana? | Mi presentación es sobre la comida. | Hola, no he tenido mucho tiempo. | Bueno, pues nada. || Et spørsmål får folk til å tenke på seg selv.
V ¿Cuál es la mejor respuesta si no sabes algo? | No lo sé con seguridad, pero creo que depende de la región. | No sé. | Eso no estaba en el libro. | ¿Podemos cambiar de tema? || Vær ærlig, og resonner videre.
V ¿Qué frase sirve para presentar una fuente? | Según un informe de 2025, … | Dicen por ahí que … | Todo el mundo sabe que … | Me suena que … || <Según> + hvem + når.
R Ordena la presentación. | ¿Qué harían si su pueblo desapareciera? / Mi presentación trata de los pueblos vacíos y tiene dos partes. / En primer lugar, hablaré de las causas. / Pasemos ahora a las soluciones. / En conclusión, un pueblo necesita trabajo y una escuela. / Gracias. ¿Tienen alguna pregunta? || Fang dem, vis veien, del 1, del 2, konklusjon, spørsmål.
R Ordena la respuesta a una pregunta difícil. | Es una pregunta interesante. / No tengo el dato exacto, / pero en mi barrio se nota mucho. / Por ejemplo, han cerrado dos tiendas este año. || Vinn tid, vær ærlig, si det du vet, gi et eksempel.
F ¿Qué ayuda al público a seguirte? | decir qué parte empieza ; hacer pausas ; repetir la idea principal | leer muy rápido ; usar palabras que no conoces || Publikum kan ikke bla tilbake. Gi dem skilt og pauser.
P Koble spørsmålet med svaret. | ¿Por qué eligió este tema? = Porque mi abuela lo vivió. / ¿De dónde son esos datos? = De un informe de este año. / ¿Qué le sorprendió más? = Que nadie hablara de ello. / ¿Cómo es en Noruega? = Parecido, pero con menos gente. || Hør etter spørreordet: <por qué, de dónde, qué, cómo>.
G Completa el comienzo de la presentación. | Buenos días. Hoy voy a [hablarles|hablarte|hablándoles] de la emigración. [He elegido|Haya elegido|Elija] este tema [porque|para|por] mi familia también emigró. Primero [explicaré|explicara|explicando] las causas. || <Hablarles> (dere), perfektum, <porque> + verb og framtid.
G Completa el final de la presentación. | [Para terminar|En primer lugar|Por ejemplo], quiero [destacar|destaque|destacando] una idea: nadie se va de su casa sin motivo. Gracias por su [atención|intención|tensión]. Si [tienen|tengan|tendrían] preguntas, adelante. || <Para terminar>, <querer> + infinitiv, <atención>, <si> + presens.`);
const PRI = fri(`<Escribe las palabras clave (no frases) para una presentación de cinco minutos sobre una ciudad de América Latina.> | 20 | har en åpning som fanger ; tre hoveddeler ; minst ett tall med kilde og år ; en avslutning | Apertura: ¿ciudad a 3600 metros? · La Paz, Bolivia ¶ 1. Lugar: montañas, teleférico, frío ¶ 2. Gente: mercados, aimara y español ¶ 3. Problema: agua, lluvias ¶ Dato: fuente + año ¶ Final: «una ciudad vertical» | Skriv stikkord (ikke setninger) til en presentasjon på fem minutter om en by i Latin-Amerika.
<Escribe tres preguntas difíciles que te podrían hacer sobre tu tema, y contesta a una.> | 40 | tre spørsmål med <¿ ?> ; et svar på minst to setninger ; en grunn eller et eksempel | 1. ¿Por qué la gente sigue yéndose? ¶ 2. ¿Qué hace el gobierno? ¶ 3. ¿Pasa lo mismo en Noruega? ¶ A la tercera: Sí, hasta cierto punto. En el norte también cierran escuelas. Sin embargo, la gente se va a ciudades noruegas, no a otro país. | Skriv tre vanskelige spørsmål du kan få om temaet ditt, og svar på ett av dem.
<Escribe el principio de una presentación: saludo, tema, motivo y partes.> | 45 | hilsen ; tema og grunn ; sier hvilke deler som kommer ; verb i framtid eller <voy a> | Buenos días a todos. Hoy voy a hablarles del café. He elegido este tema porque en Noruega bebemos muchísimo y casi nadie sabe de dónde viene. Primero les contaré cómo se cultiva. Después hablaré de quién gana dinero con él. Al final les diré qué café compro yo ahora. | Skriv begynnelsen på en presentasjon: hilsen, tema, grunn og deler.
<Escribe el final de una presentación sobre la música y la política.> | 30 | oppsummerer i én setning ; en egen tanke ; takk og åpning for spørsmål | En resumen, una canción no cambia una ley, pero puede cambiar a la persona que la escucha. Eso es lo que me llevo de este trabajo. Gracias por su atención. Si tienen preguntas, adelante. | Skriv slutten på en presentasjon om musikk og politikk.`);
ferd({ id: "es12-presentar", kap: K7, navn: "Holde en presentasjon", ikon: "🎤", om: "Åpne godt, lede publikum gjennom det du sier, og svare på spørsmål etterpå.", uprovd: true, unike: 40,
  forklar: () => [
    { t: "En presentasjon er ikke en tekst du leser høyt. Det er noe du **forteller** med stikkord foran deg. De som hører på, kan ikke bla tilbake, så du må si hvor du er.", f: bokser([["åpning", "<¿Saben cuántas …?>", "bla"], ["oversikt", "<Tiene tres partes: …>", "gronn"], ["overgang", "<Pasemos ahora a …>", "gul"], ["slutt", "<Resumiendo, …>", "rod"]]) },
    { t: "Begynn med noe konkret: et spørsmål, et bilde, et tall eller en liten historie. <Mi presentación es sobre …> kan komme som setning nummer to." },
    { t: "Oppgi kilder mens du snakker. Det tar tre sekunder: <Según un informe de 2025, …>" },
    { t: "Spørsmålene etterpå er halve jobben. Nesten alle får noen av disse:", f: tab([["Spørsmål", "Start på svaret"], ["<¿Por qué eligió este tema?>", "<Porque …>"], ["<¿Cómo es en Noruega?>", "<Se parece en que …>"], ["<¿Qué le sorprendió?>", "<Lo que más me sorprendió es que …>"], ["<¿De dónde es ese dato?>", "<Lo saqué de …>"]]) },
    { t: "Vet du ikke svaret, si det, og tenk høyt videre: <No lo sé con seguridad, pero supongo que …> Det viser mer språk enn et riktig tall." },
    { t: "Øv med klokka på, høyt, og gjerne for noen. Ta opp én gjennomgang og hør etter: Hvor stopper du? Der trenger du en vending." }
  ],
  oppgave: grader([[PRU.par(4), PRB.sorter(3, 2), PRS(false), PRS(false), av(PRT)], [PRU.par(5), PRU.b, PRB.sorter(3, 2), PRS(false), av(PRT)], [PRU.a, PRS(true), PRS(true), av(PRT), PRB.sorter(3, 3)], [PRS(true), PRU.par(6), PRU.a, av(PRT), PRI, PRB.hvilke], [PRS(true), PRS(true), av(PRT), PRI, PRU.a, PRB.hvilke, PRU.par(6)]]) });

/* ---------- Lese lengre tekster ---------- */
const LET = tekster(`# Folleto: una noche en el faro
~ el farero = fyrvokteren · la linterna = lommelykta (her også: lyktehuset i et fyr) · apto = egnet · la tormenta = stormen
¿Ha soñado alguna vez con dormir en un faro? El faro de Punta Sola, construido en 1868, abre sus puertas a los visitantes de mayo a septiembre.

**Qué incluye:** cena con pescado de la zona, visita guiada con el antiguo farero, una cama en la casa del faro y desayuno frente al mar. Las noches sin nubes, el farero apaga las luces del patio y enseña a leer las estrellas.

**Qué no incluye:** wifi, televisión ni ascensor. Hay 142 escalones hasta la linterna. Si no puede subirlos, no se preocupe: la mejor vista está en la cocina.

**Precio:** 65 € por persona. Los menores de doce años pagan la mitad. Los grupos de más de seis personas deben reservar por teléfono.

**Cómo llegar:** el último kilómetro solo se puede hacer a pie. Traiga calzado cómodo, ropa de abrigo también en agosto y una linterna.

**Importante:** en caso de tormenta, la visita se cancela y se devuelve el dinero. Si ya está dentro cuando empieza la tormenta, enhorabuena: nadie la ve mejor que usted.
V ¿En qué meses se puede dormir en el faro? | de mayo a septiembre | todo el año | solo en agosto | de septiembre a mayo || <Abre sus puertas … de mayo a septiembre.>
V ¿Cuánto paga una niña de diez años? | 32,50 € | 65 € | 12 € | nada || Under tolv år: halv pris av 65 euro.
S Se puede llegar en coche hasta la puerta del faro. | F || <El último kilómetro solo se puede hacer a pie.>
v Hva skal man ta med seg, også om sommeren? | varme klær | badetøy | egen mat | sovepose || <Ropa de abrigo también en agosto.>
S El farero actual vive en el faro todo el año. | N || Teksten nevner bare <el antiguo farero>, og ikke hvor han bor.
V ¿Qué pasa si hay tormenta antes de la visita? | Se cancela y se recupera el dinero. | Se cambia la fecha y se paga más. | La visita se hace igual. | Se pierde el dinero. || <Se cancela y se devuelve el dinero.>
v Hva slags tone har brosjyren? | vennlig, med litt tørr humor | strengt formell | skremmende | trist || «Den beste utsikten er på kjøkkenet» og gratulasjonen til dem som havner i stormen.
# Noticia: un puente inaugurado por cabras
~ inaugurar = åpne høytidelig · la cinta = båndet, snora · el pastor = gjeteren · el discurso = talen
**Peñalba del Río.** Todo estaba preparado: la banda de música, la cinta roja y unas tijeras nuevas. A las doce en punto, la alcaldesa iba a inaugurar el puente que el pueblo esperaba desde hacía veinte años. Pero alguien llegó antes.

A las doce menos cinco, unas ochenta cabras cruzaron el puente, rompieron la cinta y se comieron las flores de la mesa. El pastor, Anselmo Rey, de setenta y un años, aseguró que no lo había hecho a propósito. «Mis cabras no leen el periódico», explicó. «Siempre pasamos por aquí a esta hora, antes por el agua y ahora por el puente.»

La alcaldesa, que tenía preparado un discurso de quince minutos, lo resumió en una frase: «Declaro inaugurado el puente, y que quede claro quién lo ha estrenado». Los vecinos aplaudieron, y la banda tocó dos canciones más de las previstas.

El ayuntamiento ha decidido colocar una placa. Según varios vecinos, en ella no aparecerá el nombre de ningún político, sino el dibujo de una cabra. La alcaldesa no lo ha confirmado, pero tampoco lo ha negado.
V ¿Quién cruzó primero el puente? | unas cabras | la alcaldesa | la banda de música | los vecinos || <Unas ochenta cabras cruzaron el puente.>
V ¿Cuánto tiempo esperó el pueblo el puente? | veinte años | quince minutos | setenta y un años | cinco minutos || <Esperaba desde hacía veinte años.>
v Hvorfor gikk geitene der akkurat da? | De går der alltid på den tida | Gjeteren ville protestere | Musikken lokket dem | Ordføreren hadde invitert dem || <Siempre pasamos por aquí a esta hora.>
S La alcaldesa dio su discurso de quince minutos. | F || Hun oppsummerte det i én setning.
V ¿Qué significa «estrenar» en el texto? | usar por primera vez | romper | pagar | construir || <Estrenar> = ta i bruk for første gang.
S El ayuntamiento ha confirmado que habrá una cabra en la placa. | F || <La alcaldesa no lo ha confirmado, pero tampoco lo ha negado.>
v Hva sier setningen «Mis cabras no leen el periódico» om gjeteren? | Han forsvarer seg med humor | Han er sint på avisa | Han kan ikke lese | Han angrer || Et tørt svar: Geitene visste ikke om åpningen.
# Blog: Tres meses en Valparaíso
~ el cerro = høyden, åsen · el ascensor = heisen (her: en skinneheis opp bakken) · la pendiente = bakken · cachái = «skjønner du?» (chilensk)
Soy Amina, tengo diecisiete años y desde hace tres meses vivo en Valparaíso, Chile. Antes de venir estudié español cuatro años. En el aeropuerto descubrí que había estudiado otro.

Aquí la gente se come las eses, habla a la velocidad del viento y termina las frases con «¿cachái?». Las dos primeras semanas contesté «sí» a todo. Así me apunté, sin saberlo, a un equipo de remo.

La ciudad está hecha de cerros. Mi casa está en lo alto de uno, a 214 escalones del supermercado. Los he contado muchas veces, sobre todo con leche. Hay ascensores antiguos que suben la pendiente como una caja con ruedas, pero el de mi calle está en reparación desde antes de que yo naciera, según mi familia de acogida.

Lo que más me gusta es que nadie tiene prisa por terminar de comer. Lo que menos, que las casas no tienen calefacción. En julio, que aquí es invierno, hice los deberes con guantes.

¿He aprendido español? Ayer, un señor me preguntó por una calle. Se la expliqué, y al final le dije «¿cachái?». Me miró y me dijo: «¿Usted es del sur?». Fue el mejor día del año.
V ¿Cuánto tiempo lleva Amina en Chile? | tres meses | cuatro años | dos semanas | un año || <Desde hace tres meses vivo en Valparaíso.>
V ¿Por qué se apuntó a un equipo de remo? | porque contestaba «sí» sin entender | porque quería conocer gente nueva | porque la obligó su familia de allí | porque ya remaba en Noruega || <Contesté «sí» a todo.> <El remo> = roing.
v Hva er problemet med heisen i gata hennes? | Den har vært under reparasjon i årevis | Den er blitt altfor dyr for naboene | Den er bare åpen for turister | Den stopper ikke lenger i gata hennes || <Desde antes de que yo naciera> er en morsom overdrivelse.
S En Valparaíso hace frío en julio. | V || Chile ligger på den sørlige halvkule: <julio, que aquí es invierno>.
V ¿Qué quiere decir «descubrí que había estudiado otro»? | que el español de Chile le sonaba muy diferente | que había estudiado portugués sin saberlo | que su profesora no sabía hablar español | que se había equivocado de libro || Hun mener <otro español>.
v Hvorfor ble hun så glad for spørsmålet til mannen? | Han trodde hun var chilener | Han ga henne penger | Han kjente igjen laget hennes | Han snakket sakte || <¿Usted es del sur?>: Han hørte ikke at hun var utlending.
F ¿Qué cosas menciona Amina como difíciles? | la velocidad al hablar ; los escalones ; el frío dentro de casa | la comida ; los profesores || Mat og lærere nevnes ikke som vanskelig.
# Encuesta de clase: ¿qué hacemos los domingos?
~ encuestar = spørre ut · el doble = dobbelt så mye · los encuestados = de spurte · aburrirse = kjede seg
+ Actividad ; Alumnos (17 años) ; Abuelos
+ Dormir hasta tarde ; 21 ; 2
+ Comer con la familia ; 14 ; 23
+ Ver una serie ; 19 ; 11
+ Hacer deberes o trabajar en casa ; 16 ; 9
+ Pasear o hacer deporte ; 8 ; 17
+ Aburrirse ; 12 ; 0
Para la clase de español preguntamos a 25 compañeros y a 25 de nuestros abuelos qué hacen normalmente los domingos. Podían elegir varias respuestas.

La primera diferencia no sorprende a nadie: veintiún alumnos duermen hasta tarde, mientras que solo dos abuelos lo hacen. Uno de ellos añadió: «Pero es por el perro. Él también duerme».

Más interesante es el paseo. Los abuelos salen a caminar o hacen deporte más del doble que nosotros. En cambio, vemos más series, aunque once abuelos también marcaron esa respuesta. Una abuela nos pidió que no se lo contáramos a su médico.

La última línea es la que más hemos discutido. Doce alumnos dicen que se aburren los domingos. Ningún abuelo lo dice. Hay dos explicaciones posibles: o la gente mayor no se aburre nunca, o no le parece un problema. Cuando les preguntamos, una abuela contestó: «Aburrirse es para los que tienen tiempo».

Nuestra encuesta es pequeña y no se puede aplicar a todo el país. Pero este domingo, seis de nosotros vamos a salir a caminar.
V ¿Cuántos abuelos comen con la familia los domingos? | 23 | 14 | 11 | 17 || Se på rad to, siste kolonne.
V ¿Qué actividad es la más frecuente entre los alumnos? | dormir hasta tarde | ver una serie | comer con la familia | hacer deberes || 21 av 25.
S Ningún abuelo ve series. | F || Elleve har krysset av for serier.
S Cada persona podía elegir solo una respuesta. | F || <Podían elegir varias respuestas.>
v Hva kan man **ikke** slutte av undersøkelsen? | hvordan hele landet bruker søndagen | at besteforeldrene går mer tur enn elevene | at elevene sover lenger enn de voksne | at noen av elevene kjeder seg || <Nuestra encuesta es pequeña y no se puede aplicar a todo el país.>
V ¿Qué quiere decir la abuela con «aburrirse es para los que tienen tiempo»? | que ella siempre tiene algo que hacer | que se aburre mucho | que los jóvenes trabajan demasiado | que el domingo es corto || Hun har ikke tid til å kjede seg.
v Hva har undersøkelsen ført til? | Seks elever vil ut og gå | Besteforeldrene ser færre serier | Skolen har gitt mindre lekser | En hund sover lenger || Siste setning.
# Carta al director: el mar no necesita canción
~ el altavoz = høyttaleren · la ola = bølgen · la toalla = håndkleet · los auriculares = høretelefonene · molestar = plage
Señor director:

El domingo pasado fui a la playa con un libro. Leí exactamente dos páginas. A mi derecha, un grupo escuchaba reguetón. A mi izquierda, una familia había elegido canciones de los ochenta. Detrás, un chico practicaba la trompeta. Solo me faltaba alguien delante, pero delante estaba el mar, que por suerte no se puede apagar.

No tengo nada contra la música. Lo que no entiendo es por qué la gente cree que su música es un regalo para los demás. Nadie pondría su comida en el plato de un desconocido. ¿Por qué sí ponemos nuestras canciones en sus oídos?

Algunos ayuntamientos han prohibido los altavoces en la arena. A mí las prohibiciones no me gustan, y dudo que la policía tenga que perseguir a nadie por bailar en bañador. Pero existe un invento barato, pequeño y maravilloso: los auriculares.

Ya sé lo que me van a contestar: que la playa es de todos. Precisamente. Si es de todos, también es de los que queremos oír las olas.

P. D.: El de la trompeta tenía talento. Que conste.

Irene Sáez, Alicante
v Hva er Irene irritert over? | musikken til de andre | bølgene | at stranda er full av søppel | politiet || Høyttalere og trompet på stranda.
V ¿Cuánto consiguió leer? | dos páginas | un libro | dos libros | nada || <Leí exactamente dos páginas.>
V ¿Qué solución propone? | usar auriculares | prohibir la música | llamar a la policía | cerrar la playa || <Existe un invento barato, pequeño y maravilloso: los auriculares.>
S Irene está a favor de prohibir los altavoces. | F || <A mí las prohibiciones no me gustan.>
v Hvorfor sammenligner hun musikk med mat på andres tallerken? | For å vise hvor rart det er å dele uten å spørre | For å vise at musikk er like nødvendig som mat | Fordi maten på stranda ofte blir ødelagt av sand | Fordi folk både spiser og bråker for mye der || Det virker absurd med mat. Da ser vi at det er like rart med lyd.
V ¿A qué responde «Precisamente»? | a la idea de que la playa es de todos | a la idea de que la música es un arte | a la pregunta de un ayuntamiento | a la persona que toca la trompeta || Hun snur motargumentet: Nettopp fordi stranda er for alle.
v Hva gjør etterskriften (P. D.) med tonen? | Den gjør henne vennligere og mer rettferdig | Den gjør henne sintere | Den trekker tilbake alt | Den er en trussel || Hun roser trompetisten.
# Entrevista: el relojero de la torre
~ la torre = tårnet · dar cuerda = trekke opp (en klokke) · la pieza = delen · jubilarse = gå av med pensjon · el campanario = klokketårnet
Cada lunes, desde hace treinta y ocho años, Evaristo Lobo sube a la torre del ayuntamiento para dar cuerda al reloj. Hablamos con él entre campanada y campanada.

**¿Por qué no es automático?**
—Me lo preguntan todos los alcaldes. Y todos, cuando ven el precio del motor, me dicen que siga.

**¿Alguna vez se ha olvidado?**
—Una vez. En 1999 tuve la gripe. El reloj se paró a las cuatro y veinte, y en el pueblo estuvieron dos días sin saber qué hora era. Bueno, la sabían, todo el mundo tiene reloj. Pero decían que no la sentían.

**¿Qué es lo más difícil del trabajo?**
—Las palomas. Y las piezas. La fábrica cerró antes de que yo naciera, así que si se rompe algo, tengo que hacerlo yo.

**¿Quién subirá cuando usted se jubile?**
—Una chica del instituto, Nora. Vino un lunes para hacer un trabajo de clase y no se ha ido. Tiene mejor oído que yo. El otro día me dijo: «Evaristo, hoy suena triste». Y tenía razón: le faltaba aceite.

**¿Qué hora es ahora?**
—(Mira por la ventana.) La que diga el reloj.
V ¿Con qué frecuencia sube Evaristo a la torre? | una vez por semana | todos los días | una vez al mes | cada hora || <Cada lunes.>
V ¿Por qué no han puesto un motor? | porque es caro | porque está prohibido | porque no cabe | porque hace ruido || <Cuando ven el precio del motor, me dicen que siga.>
v Hva skjedde i 1999? | Klokka stoppet fordi han var syk | Klokka ble byttet ut med en ny | Han gikk av med pensjon etter 30 år | Klokka stoppet på grunn av lynet || <Tuve la gripe. El reloj se paró.>
S Evaristo fabrica él mismo las piezas rotas. | V || <Si se rompe algo, tengo que hacerlo yo.>
S Nora es la nieta de Evaristo. | N || Vi får bare vite at hun går på skolen og kom for en oppgave. Slekt nevnes ikke.
v Hva mener folk med at de ikke «følte» hva klokka var? | De savnet lyden de er vant til | De hadde ikke egne klokker hjemme | De trodde at klokka gikk feil | De hadde for dårlig tid den uka || <La sabían … pero decían que no la sentían.> Klokka er en del av livet i bygda.
V ¿Por qué sonaba triste el reloj? | Le faltaba aceite. | Estaba roto. | Había palomas. | Nora estaba triste. || <Le faltaba aceite.> = Det manglet olje.
# Pescar niebla
~ la niebla = tåka · la red = nettet · la gota = dråpen · el litro = literen · el desierto = ørkenen · sediento = tørst
En el norte de Chile está el desierto de Atacama, uno de los lugares más secos del mundo. Hay zonas donde pasan años sin que llueva. Y, sin embargo, muchas mañanas los pueblos de la costa se despiertan envueltos en niebla. En la zona la llaman «camanchaca».

La niebla es agua, pero no cae: flota. Para recogerla, hace falta algo que la pare. La solución es tan sencilla que parece una broma: una red de plástico entre dos palos. El viento empuja la niebla contra la red, las gotas se pegan a los hilos, se juntan y bajan por su propio peso hasta un tubo. No se necesita electricidad. Solo paciencia.

Estas redes se llaman «atrapanieblas» y se han usado en Chile desde la segunda mitad del siglo XX. Con el agua se han regado árboles y huertos, y en algún lugar se ha fabricado incluso cerveza. Hoy hay proyectos parecidos en Perú, en Marruecos y en las islas Canarias.

No es una solución perfecta. Las redes se rompen con el viento, hay que limpiarlas, y cuando un proyecto se queda sin dinero o sin nadie que lo cuide, el agua deja de llegar. La niebla es gratis. Lo caro es acordarse de ella cada día.
V ¿Qué es la «camanchaca»? | una niebla | un desierto | una red | una cerveza || <Niebla … En la zona la llaman «camanchaca».>
V ¿De qué están hechas las redes? | de plástico | de metal | de lana | de cristal || <Una red de plástico entre dos palos.>
R Ordena el proceso. | El viento empuja la niebla. / Las gotas se pegan a la red. / Las gotas se juntan y bajan. / El agua llega a un tubo. || Rekkefølgen står i andre avsnitt.
S Los atrapanieblas funcionan con electricidad. | F || <No se necesita electricidad.>
S En Noruega también se usan atrapanieblas. | N || Teksten nevner Peru, Marokko og Kanariøyene.
v Hva er det svake punktet ved prosjektene? | Noen må stelle med nettene over tid | Det er blitt for lite tåke på kysten | Vannet kan ikke brukes til dyrking | Nettene er for dyre å kjøpe inn || <Cuando un proyecto se queda sin dinero o sin nadie que lo cuide, el agua deja de llegar.>
v Hva mener forfatteren med at «det dyre er å huske den hver dag»? | At vedlikeholdet koster mer enn vannet | At tåka kommer for sjelden til landsbyen | At folk glemmer å betale for vannet | At nettene var dyrere enn de trodde || Tåka er gratis, men arbeidet tar aldri slutt.
# El ascensor
~ quedarse atascado = bli sittende fast · el vecino de arriba = naboen over · el ruido = bråket · taconear = trampe med hælene · callarse = tie stille
El ascensor se paró entre el segundo y el tercero. Dentro estábamos el vecino de arriba, yo y una bolsa de naranjas.

Yo llevaba dos meses odiando a ese hombre. Nunca le había visto la cara, pero conocía sus zapatos: cada noche, a las once, caminaba de un lado a otro sobre mi techo. Le había dejado cuatro notas en el buzón. En la última había escrito la palabra «inhumano».

—Van a tardar cuarenta minutos —dijo él, después de hablar con la empresa—. ¿Quiere una naranja?

Comimos naranjas sentados en el suelo. Me contó que era cartero y que se levantaba a las cinco. Le pregunté, con toda la mala intención del mundo, por qué caminaba entonces a las once de la noche.

—Es mi hija —dijo—. Tiene dos meses. Solo se duerme si la llevo en brazos y camino. Si me paro, llora. —Se quedó callado un momento—. Alguien del edificio me deja notas. Tiene una letra preciosa.

Yo miré mucho rato la naranja.

Cuando por fin se abrió la puerta, él me preguntó en qué piso vivía. Pude decirle la verdad. Le dije que en el quinto, que está encima del suyo.

Esa noche, a las once, oí los pasos. Once, doce, trece. Me dormí antes que la niña.
V ¿Dónde ocurre casi toda la historia? | en un ascensor | en una escalera | en un piso | en una oficina de correos || Første setning.
V ¿Por qué estaba enfadado el narrador con el vecino? | por el ruido de sus pasos | por las naranjas | por las cartas que traía | por el ascensor || <Caminaba de un lado a otro sobre mi techo.>
v Hvorfor går naboen fram og tilbake om natta? | for å få babyen til å sove | for å trene | fordi han står opp klokka fem | for å ta hevn || <Solo se duerme si la llevo en brazos y camino.>
S El vecino sabe quién escribió las notas. | F || Han sier <alguien del edificio>. Han vet det ikke, og fortelleren sier ingenting.
v Fortelleren sier «i femte etasje». Hva forstår vi? | at det er en løgn, for naboen bor over | at naboen egentlig bor i kjelleren | at heisen gikk feil vei den kvelden | at fortelleren nettopp har flyttet inn || Skrittene kom fra taket. Da kan ikke fortelleren bo over naboen.
v Hvorfor ser fortelleren lenge på appelsinen? | av skam | av sult | fordi den er råtten | av kjedsomhet || Naboen har nettopp rost håndskriften på de sinte lappene.
V ¿Qué ha cambiado al final? | La manera de oír los pasos. | El ruido. | El piso del narrador. | La hora a la que camina el vecino. || Skrittene er de samme, men nå sovner fortelleren av dem.
# La orquesta de los objetos perdidos
~ el vertedero = søppelfyllinga · la lata = boksen · el tenedor = gaffelen · el violonchelo = celloen · el técnico ambiental = miljøteknikeren
A las afueras de Asunción, la capital de Paraguay, está el barrio de Cateura. Se encuentra junto a un gran vertedero, y muchas familias han vivido durante años de lo que otros tiran: separan el plástico, el cartón y el metal, y los venden.

A principios de este siglo llegó al barrio Favio Chávez, un técnico ambiental que también era músico. Empezó a dar clases a los niños en su tiempo libre, pero pronto hubo más alumnos que instrumentos. Además, llevarse un violín a casa podía ser un problema: en el barrio, un violín valía más que una vivienda.

Entonces un vecino, Nicolás Gómez, al que todos llamaban Cola, empezó a ayudarlo. Si uno sabe encontrar cosas útiles en la basura, ¿por qué no buscar allí la música? Construyó violines con latas y tenedores, y violonchelos con bidones de aceite. No suenan igual que los de una tienda. Tampoco suenan mal.

La Orquesta de Reciclados de Cateura ha tocado en muchos países, y sobre ella se ha hecho una película documental. Pero a Chávez no le gusta que se hable solo de los instrumentos raros. Lo importante, suele explicar, no es convertir a los niños en músicos, sino en personas que pueden imaginar otra vida.
V ¿Dónde está Cateura? | cerca de la capital de Paraguay | en el centro de Asunción | en Uruguay | lejos de cualquier ciudad || <A las afueras de Asunción.>
V ¿De qué vivían muchas familias? | de vender materiales de la basura | de tocar música en la calle | de la pesca y del turismo | de construir casas en la ciudad || <Separan el plástico, el cartón y el metal, y los venden.>
v Hva var problemet da musikktimene begynte? | Det var for få instrumenter | Barna ville heller spille fotball | Læreren ville ha mer betalt | Ingen kunne lese noter || <Pronto hubo más alumnos que instrumentos.>
v Hvorfor var det vanskelig å la barna ta med fioliner hjem? | En fiolin var verdt mer enn et hus der | Foreldrene syntes det bråkte for mye | Barna glemte å ta dem med tilbake | Fiolinene tålte ikke fuktigheten der || <Un violín valía más que una vivienda.>
S Cola aprendió a construir violines en Italia. | N || Teksten sier ikke hvordan han lærte det.
V ¿Qué es lo más importante para Chávez? | que los niños puedan imaginar otra vida | que los instrumentos sean raros | que todos sean músicos profesionales | que la película tenga éxito || <No es convertir a los niños en músicos, sino en personas que pueden imaginar otra vida.>
v «No suenan igual … Tampoco suenan mal.» Hva oppnår forfatteren med de to korte setningene? | å være ærlig og rosende på samme tid | å gjøre narr av orkesteret | å vise at instrumentene er ubrukelige | å reklamere for en butikk || De skjønnmaler ikke, men avviser også fordommen.
# Columna: en defensa de los que llegan tarde
~ puntual = presis · la cita = avtalen · el reloj = klokka · el andén = perrongen · culpable = skyldig · el mérito = fortjenesten
Llego tarde. Lo digo ya, para que no pierda usted tiempo esperando el final de la columna.

Los puntuales nos miran como si hubiéramos robado algo. Y en parte tienen razón: diez minutos de su vida no se devuelven. Pero permítame explicar cómo funciona mi cabeza. Cuando quedo a las seis, no pienso «tengo que salir a las cinco y media». Pienso «tengo hasta las seis». Entre esas dos frases está toda mi vida.

Mi amiga Rosa, que es puntual como un tren japonés, me dio una vez un consejo: adelantar el reloj diez minutos. Lo hice. Ahora sé que el reloj miente y llego tarde con más calma.

No pretendo que esto sea una virtud. Solo digo que los puntuales también tienen sus defectos. Llegan antes de la hora, se aburren y luego nos hacen culpables de su aburrimiento. Además, gracias a nosotros han leído muchos más libros: en los cafés, en los andenes, en la puerta del cine.

Mañana he quedado con Rosa a las siete. Me ha dicho que la reserva es a las siete. El camarero, que es amigo mío, me ha contado que es a las siete y media.

Por fin alguien me entiende.
V ¿De qué tema habla la columna? | de la impuntualidad | de los trenes | de los libros | de la amistad en Japón || <Llego tarde.>
V ¿Qué consejo le dio Rosa? | adelantar el reloj | comprar un reloj | salir a las cinco y media | leer en los cafés || <Adelantar el reloj diez minutos.>
S El consejo de Rosa funcionó. | F || <Ahora sé que el reloj miente y llego tarde con más calma.>
v Hva er forskjellen på de to setningene forfatteren nevner? | Den ene regner med reisetida, den andre ikke | Den ene er høfligere enn den andre | Den ene brukes på jobb, den andre hjemme | Den ene er et løfte, den andre et spørsmål || Den presise tenker på når man må dra, den upresise på fristen.
v Hva har de presise «å takke» dem som kommer for sent for? | at de har fått lest mer | at de har fått flere venner | at de har lært japansk | at de slipper å betale || Ironi: De har lest mens de ventet.
v Hvorfor har Rosa sagt at bordet er bestilt klokka sju? | Hun regner med at den andre blir forsinket | Hun har blandet sammen to avtaler | Hun vil ha tid til å snakke med kelneren | Hun vet at restauranten stenger tidlig || Bordet er bestilt til halv åtte. Hun har lagt inn forsinkelsen.
V ¿Qué tono tiene el texto? | irónico | trágico | científico | enfadado || Forfatteren gjør narr av seg selv.
# Una coma que salva vidas
~ la coma = kommaet · el perdón = benådningen · la condena = dommen · imposible = umulig · la leyenda = legenden · el mensaje = meldingen
Cuenta una leyenda que un rey tenía que decidir si perdonaba a un condenado a muerte. Sobre la mesa había una frase escrita por su secretario: «Perdón imposible, que cumpla su condena». El rey, antes de firmar, movió la coma: «Perdón, imposible que cumpla su condena». Y el hombre vivió.

Seguramente la historia es falsa. Se atribuye a varios reyes, lo que nunca es buena señal. Pero la lección es verdadera: un signo de un milímetro puede cambiarlo todo.

En español hay muchos ejemplos. «No, quiero ir» y «No quiero ir» son dos respuestas contrarias. «Vamos a comer, niños» es una invitación, mientras que «Vamos a comer niños» es un delito. Y «Mi hermano, que vive en Lima, es cocinero» significa que tengo un solo hermano. Sin comas, significa que tengo varios, y que hablo del de Lima.

En los mensajes de móvil, muchos han dejado de poner comas. Dicen que se entiende igual. Casi siempre es verdad. El problema es ese «casi». El mes pasado le escribí a mi jefe: «No puedo ir mañana». Quería decir: «No, puedo ir mañana». Él buscó a otra persona, y yo perdí un viaje a Cartagena.

Desde entonces pongo comas hasta en la lista de la compra.
V ¿Qué hizo el rey? | Cambió una coma de sitio. | Firmó sin leer. | Escribió otra carta. | Condenó al secretario. || <Movió la coma.>
S El autor cree que la historia del rey ocurrió de verdad. | F || <Seguramente la historia es falsa.>
V ¿Qué significa «No, quiero ir»? | que quiere ir | que no quiere ir | que no sabe | que ya ha ido || <No> svarer på noe annet, og så: «jeg vil dra».
v «Mi hermano, que vive en Lima, es cocinero.» Hva forteller kommaene? | at han bare har én bror | at han har flere brødre | at broren har flyttet | at broren er død || Med komma er opplysningen ekstra. Uten komma peker den ut én av flere.
v Hvorfor mistet forfatteren reisen? | Meldingen manglet et komma | Sjefen leste aldri meldingen | Meldingen ble sendt for sent | Noen andre ville også dra || <«No puedo ir mañana». Quería decir: «No, puedo ir mañana».>
V ¿Por qué dice que «nunca es buena señal»? | Porque una historia así suele ser inventada. | Porque los reyes no escribían sus cartas. | Porque la coma está en un lugar equivocado. | Porque al final el condenado murió igualmente. || Når den samme historien fortelles om flere konger, er den neppe sann.
F ¿Qué frases del texto cambian de sentido con una coma? | No quiero ir ; Vamos a comer niños ; Mi hermano que vive en Lima es cocinero | Se entiende igual ; Y el hombre vivió || De tre første er eksemplene i teksten.
# Carta para abrir dentro de veinte años
~ el cajón = skuffen · el sobre = konvolutten · orgulloso = stolt · arrepentirse = angre · la promesa = løftet
Hola, Andrés:

Si estás leyendo esto, es que mamá no ha tirado el cajón. Te escribo desde nuestra habitación, con diecisiete años, y con Camila protestando porque tengo la luz encendida. Supongo que ya no comparten habitación. Espero que sigan hablando.

La profesora nos ha pedido que escribamos a la persona que seremos. Me parece un ejercicio absurdo: tú ya sabes todo lo que te voy a contar, y yo no sé nada de ti. Así que, en lugar de contar, voy a preguntar.

¿Terminaste la carrera o la dejaste? ¿Aprendiste por fin a nadar? ¿Te casaste con alguien que se ríe de tus chistes o con alguien que los entiende? ¿Sigue existiendo la tienda de don Hernán?

No te pido que seas rico ni famoso. Te pido tres cosas. Que no te hayas vuelto uno de esos adultos que dicen «en mis tiempos». Que llames a la abuela, y si ya no está, que hagas su ajiaco los domingos. Y que, si algo salió mal, no me eches la culpa a mí. Yo hice lo que pude con lo que sabía.

Un abrazo. O un apretón de manos, no sé cómo saludas ahora.

Andrés
V ¿A quién escribe Andrés? | a sí mismo en el futuro | a su hermana | a su profesora | a su abuela || <A la persona que seremos.>
V ¿Quién pidió que escribieran la carta? | la profesora | la madre | Camila | don Hernán || <La profesora nos ha pedido que escribamos …>
S Andrés sabe nadar. | F || <¿Aprendiste por fin a nadar?> Da kan han det ikke nå.
v Hvorfor synes han oppgaven er absurd? | Den andre vet alt om ham, men ikke omvendt | Det er så lenge til at brevet blir borte | Læreren kommer aldri til å lese det | Han har ikke noe å fortelle om seg selv || <Tú ya sabes todo lo que te voy a contar, y yo no sé nada de ti.>
V ¿Qué es el ajiaco, según el texto? | una comida de la abuela | un baile | un juego | una canción || <Que hagas su ajiaco los domingos.> <Hacer>: noe man lager. Det er en suppe fra Bogotá.
v Hva er det han egentlig ber om med det siste av de tre ønskene? | at den voksne skal være snill mot den han var | at den voksne skal skrive et svar til ham | at den voksne skal glemme ungdomstida si | at søsteren skal få skylda for det som gikk galt || <No me eches la culpa a mí. Yo hice lo que pude con lo que sabía.>
v Hva forteller avslutningen («o un apretón de manos») om forholdet mellom de to? | at de er samme person, men likevel fremmede | at de har kranglet, men er blitt venner | at de kjenner hverandre fra før av | at brevet egentlig er til søsteren || Han vet ikke engang hvordan han selv kommer til å hilse.
# Las llaves de Berta
~ el manojo = knippet · la cerradura = låsen · el gancho = kroken · regar = vanne · mudarse = flytte · el cartel = plakaten
Berta Molina tenía las llaves de toda la calle Almendro. Nadie recordaba cuándo había empezado. Un vecino se fue de vacaciones y le pidió que regara las plantas. Otro perdió las suyas dos veces en un mes. Una madre quería que su hijo pudiera entrar después del colegio. Con los años, en la cocina de Berta llegó a haber treinta y un ganchos, cada uno con un nombre escrito a lápiz.

No era una mujer simpática. Nunca sonreía y daba las llaves sin decir una palabra. Pero jamás preguntó a nadie por qué volvía tan tarde, ni por qué lloraba.

Cuando murió, en febrero, su sobrina llegó de la ciudad para vaciar la casa. Encontró los ganchos y puso un cartel en la puerta: «Pasen a recoger sus llaves, por favor». Vinieron todos. Recogieron las llaves, dieron las gracias y volvieron a casa.

Aquella noche, en la calle Almendro, treinta y una familias miraron sus llaves sobre la mesa y pensaron lo mismo. ¿A quién se las damos ahora?

Por la mañana, la sobrina, que tenía el billete de tren para las doce, abrió la puerta. En el suelo había un sobre. Dentro había una llave, y un papel con un nombre escrito a lápiz. Detrás del sobre había otro. Y otro.

Cambió el billete.
V ¿Qué había en la cocina de Berta? | llaves de los vecinos | plantas de los vecinos | cartas antiguas | billetes de tren || <Treinta y un ganchos, cada uno con un nombre.>
F ¿Por qué tenía Berta las llaves? | para regar plantas ; porque alguien las perdía ; para que un niño pudiera entrar | para vender las casas ; para vigilar a la gente || De tre første står i første avsnitt.
S Berta era muy habladora. | F || <Daba las llaves sin decir una palabra.>
v Hvorfor stolte naboene på henne, selv om hun ikke var blid? | Hun spurte aldri og blandet seg ikke inn | Hun hadde bodd der lenger enn alle andre | Hun hadde vært låsesmed hele livet | Hun fortalte dem alltid hva hun visste || <Jamás preguntó a nadie por qué volvía tan tarde, ni por qué lloraba.>
V ¿Qué piden los vecinos con los sobres? | que la sobrina guarde las llaves | que la sobrina se vaya pronto | que la sobrina venda la casa | que les devuelva sus cartas || De gjør det samme som de gjorde med Berta.
v Hva betyr «Cambió el billete»? | Hun blir, i hvert fall en stund | Hun drar tidligere enn planlagt | Hun har mistet toget sitt | Hun har gitt billetten til en nabo || Teksten sier det ikke rett ut, men hun reiser ikke klokka tolv.
v Hva handler fortellingen om, dypest sett? | tillit | innbrudd | arv | ensomhet på toget || Nøklene er et bilde på tilliten i gata.`);
const LEO = spm(`v Du leser <La entrada es gratuita salvo los sábados.> Hva betyr <salvo>? | unntatt | særlig | trygt | også || <Salvo> = <excepto, menos>.
v <Apenas había gente.> Hvor mange var det? | nesten ingen | ganske mange | akkurat nok | fullt || <Apenas> = knapt.
v <El museo lleva cerrado desde marzo.> Når stengte det? | i mars, og det er fortsatt stengt | i mars, men det er åpnet igjen nå | det er åpent fram til mars | det åpner først i mars || <Llevar> + partisipp: en tilstand som fortsatt varer.
v <Dejó de fumar.> Hva gjorde han? | sluttet å røyke | lot noen røyke | begynte å røyke | glemte å røyke || <Dejar de> + infinitiv = slutte å.
v <Volvió a llamar.> Hva gjorde hun? | ringte igjen | ringte tilbake fra ferie | sluttet å ringe | kom for å ringe || <Volver a> + infinitiv = gjøre noe på nytt.
v <Acabo de llegar.> Når kom jeg? | nettopp | for lenge siden | jeg kommer snart | til slutt || <Acabar de> + infinitiv = nettopp ha gjort noe.
v <No solo canta, sino que también compone.> Hva gjør hun? | synger og skriver musikk | skriver musikk, men synger ikke | synger, men skriver ikke musikk | verken synger eller skriver || <No solo … sino que también> = ikke bare … men også.
v <Cuanto más lo pienso, menos lo entiendo.> Hva er norsk for <cuanto más … menos>? | jo mer … jo mindre | så mye … som mulig | hvor mye … eller lite | mer … enn || <Cuanto más, menos>: jo mer, jo mindre.
v Du leser om <una decisión impopular>, og lurer på om forfatteren er for eller mot. Hva må du se etter? | begrunnelsene og de verdiladede ordene | hvor mange avsnitt teksten har | om teksten har bilder og tabeller | når på dagen den ble lagt ut || Ordvalg som <por desgracia, por fin, supuesto> røper holdningen.
v En tekst sier <supuestamente>. Hva vil forfatteren ha fram? | at det påstås, men ikke er bevist | at det er helt sikkert og bevist | at alle er enige om det | at det skjedde for lenge siden || <Supuestamente> = angivelig.
v <Le echaron la culpa.> Hva skjedde? | Han fikk skylda | Han ble kastet ut | Han tilsto | Han ble frikjent || <Echar la culpa a alguien> = gi noen skylda.
v <A pesar de todo, mereció la pena.> Hva er konklusjonen? | Det var verdt det | Det var synd | Det var for dyrt | Det ble straffet || <Merecer la pena> = være verdt det.`);
lesing({ id: "es12-lese", kap: K7, navn: "Lese på eksamensnivå", ikon: "📖", om: "Brosjyre, nyhet, intervju, statistikk, meninger og noveller. Og det som står mellom linjene.",
  forklar: () => [
    { t: "Tretten tekster i ulike sjangrer. Begynn med å spørre **hva slags tekst** det er, for det avgjør hvordan du leser:", f: tab([["Sjanger", "Se etter"], ["brosjyre, tabell", "tall, tider, unntak (<salvo, excepto>)"], ["nyhetssak", "hvem, hva, hvor, når, og hvem som siteres"], ["leserinnlegg, spalte", "hovedpåstanden, og om det er ironi"], ["novelle", "det som **ikke** blir sagt"]]) },
    { t: "Les i tre omganger:", f: bokser([["1", "Skum: tittel, første og siste setning", "bla"], ["2", "Les spørsmålene, og finn stedet", "gronn"], ["3", "Les den setningen nøye", "gul"]]) },
    { t: "Tre uttrykk med infinitiv lurer mange, for de norske oversettelsene ligner ikke:", f: tab([["Spansk", "Norsk"], ["<dejar de trabajar>", "slutte å jobbe"], ["<volver a trabajar>", "jobbe igjen"], ["<acabar de trabajar>", "nettopp ha jobbet"]]) },
    { t: "<No se dice> velger du når teksten verken bekrefter eller avviser det. Det kan godt være sant i virkeligheten." },
    { t: "På spørsmål om hva noen **egentlig** mener, finn beviset: et ord, en gjentakelse eller noe personen lar være å si. Kan du ikke peke på noe i teksten, gjetter du." }
  ] }, LET, av(LEO), 6);

/* ---------- Skrive på eksamensnivå ---------- */
const SKF = fri(`<Tu instituto quiere quitar la cantina y poner máquinas de comida. Escribe un correo formal a la dirección con tu opinión.> | 100 | formell åpning og avslutning med <usted/ustedes> hele veien ; klart standpunkt ; minst to grunner ; et forslag ; et verb i kondisjonalis | Estimada directora: ¶  ¶ Me dirijo a usted para expresar mi preocupación por el plan de cerrar la cantina. ¶  ¶ En primer lugar, la cantina es mucho más que un lugar para comer. Es el único sitio donde alumnos de distintas clases se encuentran. En segundo lugar, las máquinas venden sobre todo dulces y bebidas, y no creo que eso ayude a nadie a concentrarse por la tarde. ¶  ¶ Entiendo que la cantina cuesta dinero. Por eso propongo otra solución: los alumnos del último curso podríamos trabajar allí una hora a la semana. Aprenderíamos algo útil y el instituto ahorraría. ¶  ¶ Le agradecería que nos escuchara antes de tomar una decisión. ¶  ¶ Atentamente, ¶ Jonas | Skolen vil bytte ut kantina med matautomater. Skriv en formell e-post til ledelsen og si hva du mener.
<Escribe un artículo para la revista del instituto: «Una costumbre noruega explicada a un extranjero».> | 120 | en tittel som vekker interesse ; forklarer ord leseren ikke kan ; <se>-former om hva man gjør ; minst fire bindeord ; en egen kommentar | La merienda que no es merienda ¶  ¶ En Noruega casi todo el mundo lleva la comida en una caja. Se llama «matpakke», y es exactamente lo que parece: dos o tres rebanadas de pan con queso, separadas por un papel. ¶  ¶ Se come en diez minutos, normalmente a las once y media. Para un español, eso no es comer, sino esperar la comida. Sin embargo, tiene sus ventajas. Es barato, no produce casi basura y nadie tiene que cocinar al mediodía. Además, a las cuatro la gente ya está en casa. ¶  ¶ ¿Está rico? Depende del queso. Yo la he comido durante once años y todavía no me he quejado. Eso sí: cuando viajo a España y veo un plato de lentejas a las tres de la tarde, entiendo que hay otra manera de vivir. | Skriv en artikkel til skoleavisa: «En norsk skikk forklart for en utlending».
<Un periódico pregunta a sus lectores: «¿Debería ser gratis el transporte público para los jóvenes?» Escribe una carta al director.> | 100 | standpunktet tidlig i teksten ; to argumenter med eksempel ; et motargument du svarer på ; en avslutning som setter seg | Señora directora: ¶  ¶ Cada mañana gasto en el autobús lo mismo que en el desayuno. Por eso leo con interés que algunas ciudades quieren que los jóvenes viajen gratis. Yo estoy a favor. ¶  ¶ Por un lado, quien se acostumbra al autobús a los quince años no compra un coche a los veinte. Por otro, hay familias con tres hijos para las que el billete es un problema real. ¶  ¶ Algunos dirán que nada es gratis y que alguien tiene que pagarlo. Es verdad. Pero también pagamos las carreteras, y nadie pregunta cuánto cuestan. ¶  ¶ No pido un regalo. Pido una inversión con ruedas. ¶  ¶ Amina, Oslo | Ei avis spør leserne: Bør kollektivtransport være gratis for unge? Skriv et leserinnlegg.
<Escribe un cuento corto que empiece así: «Cuando abrí la puerta, no había nadie, pero en el suelo…»> | 120 | bakgrunn i imperfecto, hendelser i indefinido ; minst ett verb i pluscuamperfecto ; replikker med tankestrek ; en slutt som ikke forklarer alt | Cuando abrí la puerta, no había nadie, pero en el suelo estaba mi bufanda roja. ¶  ¶ La había perdido hacía dos años en un tren de Bergen a Oslo. La reconocí por el agujero. Alguien lo había cosido con hilo azul. ¶  ¶ Miré a los dos lados de la calle. Nevaba, y solo se veían unas huellas que llegaban hasta mi casa y luego se iban. Las seguí. Pasaban por delante de la panadería, cruzaban el puente y terminaban en la estación. ¶  ¶ —¿Ha salido ya algún tren? —pregunté. ¶  ¶ —Hace un minuto —dijo el revisor—. ¿Ha perdido algo? ¶  ¶ Pensé un momento. ¶  ¶ —No —contesté—. Al revés. ¶  ¶ Volví a casa despacio. En el bolsillo de la bufanda, porque las bufandas no tienen bolsillos pero esta ahora sí, había un billete de vuelta. | Skriv en kort novelle som begynner slik: «Da jeg åpnet døra, var det ingen der, men på golvet …»
<Has visto una oferta: «Buscamos jóvenes para un campamento de verano en Asturias. Julio. Se ofrece alojamiento y comida.» Escribe una solicitud.> | 100 | sier hvor du har sett annonsen ; erfaring med konkrete eksempler ; hvorfor akkurat denne jobben ; hva du lurer på ; formell avslutning | Estimados señores: ¶  ¶ Les escribo en relación con la oferta de trabajo que he visto en su página web. Me llamo Amina, tengo diecisiete años y vivo en Noruega. ¶  ¶ Hablo noruego, inglés y español, y desde hace dos años entreno a un equipo de balonmano de niñas de diez años. De ellas he aprendido a tener paciencia y a llevar siempre tiritas. El verano pasado trabajé también en una cafetería, así que estoy acostumbrada a levantarme pronto. ¶  ¶ Me gustaría trabajar con ustedes porque quiero mejorar mi español y conocer el norte de España. Quisiera saber cuántas horas se trabaja al día y si hay algún día libre. ¶  ¶ Adjunto mi currículum y quedo a su disposición para una entrevista. ¶  ¶ Un cordial saludo, ¶ Amina | Du har sett en annonse: Ungdommer søkes til sommerleir i Asturias i juli, med kost og losji. Skriv en søknad.
<Escribe un ensayo breve sobre la frase: «Viajar es cambiar de ojos».> | 120 | sier hva du mener setningen betyr ; et eget eksempel ; en innvending ; <por un lado … por otro> eller tilsvarende ; en konklusjon som ikke bare gjentar | Dicen que viajar es cambiar de ojos. Creo que la frase es bonita y que es verdad solo a medias. ¶  ¶ Por un lado, es cierto que fuera de casa se mira mejor. Cuando estuve en Bogotá, me fijé en los autobuses, en los saludos, en cómo la gente corta la fruta. En Oslo también se corta fruta, pero nunca lo había mirado. ¶  ¶ Por otro lado, conozco a personas que han visitado treinta países y siempre cuentan lo mismo: el hotel, el precio, el calor. Han cambiado de lugar, pero no de ojos. En cambio, mi abuela casi no ha salido de su pueblo y se da cuenta de todo. ¶  ¶ Quizá no sea el viaje lo que nos cambia, sino la atención. Viajar ayuda porque todo es nuevo y no hay más remedio que mirar. Lo difícil es hacer lo mismo un martes, en la parada del autobús. | Skriv et kort essay om setningen «Å reise er å bytte øyne».
<Escribe una reseña de una película, serie o libro para una página web española.> | 100 | tittel og hva slags verk det er ; handlingen uten å røpe slutten ; noe bra og noe mindre bra ; hvem du anbefaler det til | «El último invierno» ¶  ¶ Esta novela cuenta la historia de dos hermanos que heredan una casa en la montaña. Uno quiere venderla y el otro quiere vivir en ella. Así de simple es el argumento, y así de complicada la relación. ¶  ¶ Lo mejor son los diálogos. Los hermanos hablan de tejados y de dinero, pero en realidad hablan de su padre. También me gustó que nadie fuera completamente malo. ¶  ¶ Sin embargo, el principio es lento. Hay veinte páginas sobre la nieve, y yo, que soy noruego, ya sabía cómo era. ¶  ¶ Se la recomendaría a quien haya discutido alguna vez con un hermano. Es decir, a casi todo el mundo. | Skriv en anmeldelse av en film, serie eller bok til en spansk nettside.
<Lee el mensaje y contesta: «¡Hola! Voy a pasar un mes en tu ciudad en febrero. ¿Qué ropa llevo? ¿Qué puedo hacer gratis? ¿Es fácil hablar con la gente? Mateo».> | 80 | svarer på alle de tre spørsmålene ; uformell tone med <tú> ; imperativ eller <te recomiendo que> + konjunktiv ; spør om noe tilbake | ¡Hola, Mateo! ¶  ¶ ¡Qué bien que vengas! Te aviso: en febrero hace mucho frío. Trae un buen abrigo, guantes y botas que no resbalen. Lo demás te lo presto yo. ¶  ¶ Gratis hay muchas cosas. Puedes patinar en el centro, pasear por el bosque y entrar en la biblioteca nueva, que es enorme y tiene hasta un estudio de música. Te recomiendo que vayas un martes, porque hay menos gente. ¶  ¶ ¿Que si es fácil hablar con los noruegos? Al principio, no. No te asustes si nadie te habla en el autobús. Si quieres conocer gente, apúntate a algo: un coro, un club de esquí, lo que sea. ¶  ¶ ¿Sabes esquiar? Dime que no, por favor, que quiero verlo. ¶  ¶ Un abrazo, ¶ Jonas | Les meldingen og svar: Mateo skal være en måned i byen din i februar. Hva slags klær, hva er gratis, og er det lett å snakke med folk?
<Escribe un texto argumentativo: «¿Hay que aprender idiomas si existen los traductores automáticos?»> | 120 | innledning som viser hvorfor spørsmålet er aktuelt ; argumenter fra begge sider ; <aunque>, <sin embargo> og <por lo tanto> ; en tydelig konklusjon | Hoy cualquiera puede leer un menú en japonés con el teléfono. Entonces, ¿para qué pasar cinco años estudiando verbos irregulares? ¶  ¶ Los que defienden los traductores tienen parte de razón. Son rápidos, son gratis y cada año cometen menos errores. Para pedir un café o entender una carta del banco, son perfectos. ¶  ¶ Sin embargo, un idioma no es solo información. Cuando hablo con la abuela de Camila, me corrige, se ríe y me cuenta historias que no le contaría a una máquina. Además, aprender una lengua cambia la manera de ver la propia. Hasta que no estudié español, nunca había pensado que en noruego no hay subjuntivo. Bueno, casi no hay. ¶  ¶ Por lo tanto, creo que los traductores no van a sustituir a los idiomas, aunque sí van a cambiar la razón por la que los estudiamos. Ya no los aprenderemos para entender las palabras, sino para entender a las personas. | Skriv en argumenterende tekst: Trenger vi å lære språk når det finnes automatiske oversettere?
<Hubo un error con tu pedido: compraste una tienda de campaña y te enviaron una mesa. Escribe una queja.> | 80 | formell tone ; hva du kjøpte og når ; hva som er galt ; hva du vil at de skal gjøre ; høflig, men bestemt | Estimados señores: ¶  ¶ El pasado 3 de mayo compré en su página web una tienda de campaña para tres personas. Ayer recibí el paquete, pero dentro había una mesa de jardín. ¶  ¶ Es una mesa bonita. No obstante, dudo que podamos dormir debajo de ella durante una semana en los Pirineos. ¶  ¶ Salimos de viaje el día 20. Por eso les pido que me envíen la tienda antes de esa fecha y que recojan la mesa sin coste para mí. Si no fuera posible, quisiera que me devolvieran el dinero. ¶  ¶ Adjunto una foto del contenido del paquete y el recibo. ¶  ¶ Quedo a la espera de su respuesta. ¶  ¶ Atentamente, ¶ Jonas | Du kjøpte et telt og fikk et bord. Skriv en klage.
<Escribe un texto sobre una persona que te ha enseñado algo importante.> | 120 | beskriver personen med detaljer, ikke bare adjektiv ; en bestemt hendelse i fortid ; veksler mellom imperfecto og indefinido ; hva du lærte | Mi vecino Olav no hablaba mucho. Tenía ochenta y seis años, una bicicleta verde y un perro más viejo que él, según decía. ¶  ¶ Un invierno, cuando yo tenía doce años, rompí el cristal de su ventana con una bola de nieve. Podía haberme escapado, porque nadie me había visto. Llamé a su puerta y se lo dije. Olav miró el cristal, me miró a mí y fue a buscar dos escobas. ¶  ¶ Limpiamos sin hablar. Después midió la ventana y me llevó a la tienda. Aquella tarde me enseñó a poner un cristal nuevo. Tardamos tres horas. Él lo habría hecho en veinte minutos. ¶  ¶ Cuando terminamos, dijo la única frase larga que le oí en mi vida: «Lo que se rompe no importa tanto como lo que se hace después». Ahora, cada vez que meto la pata, busco una escoba. | Skriv en tekst om en person som har lært deg noe viktig.
<Un blog pide textos con el título «Lo que habría hecho de otra manera». Escribe el tuyo.> | 120 | minst tre former av typen <habría hecho> ; én <si hubiera …>-setning ; forteller hva som faktisk skjedde ; slutter i nåtid eller framtid | Hace dos años me ofrecieron un papel en la obra de teatro del instituto. Dije que no. Dije que tenía mucho que estudiar. ¶  ¶ La verdad es que tenía miedo. Si hubiera dicho que sí, habría tenido que cantar una canción delante de trescientas personas. Me habría olvidado de la letra, seguro. Me habría puesto roja. Y después, creo, me habría reído. ¶  ¶ Fui a ver la obra con mi madre. La chica que hizo mi papel también se olvidó de la letra. Se paró, miró al público y dijo: «Un momento, que ahora viene lo bueno». La gente aplaudió más que en toda la noche. ¶  ¶ No me arrepiento de haber estudiado. Me arrepiento de haber mentido sobre el motivo. Este año hay otra obra. Las audiciones son el jueves, y ya he empezado a ponerme roja. | En blogg ber om tekster med tittelen «Det jeg ville ha gjort annerledes». Skriv din.`);
const SKR2 = spm(`R Ordena las partes de una carta al director. | presentar el problema con un ejemplo / decir claramente qué opinas / dar razones / contestar a los que piensan lo contrario / terminar con una frase que se recuerde || Eksempel, standpunkt, grunner, motargument, avslutning.
R Ordena los pasos para escribir en un examen. | leer la tarea dos veces y marcar qué piden / apuntar ideas y palabras en español / escribir el texto / revisar verbos, género y acentos || Svarer du ikke på oppgaven, hjelper det lite at språket er godt. Les den to ganger.
R Ordena los párrafos de un correo. | Estimado señor Peña: / Le escribo porque compré unas botas en su tienda en enero. / Después de dos semanas, se rompió la suela. / Le agradecería que me devolviera el dinero. / Atentamente, Jonas || Hilsen, hvorfor du skriver, hva som er galt, hva du ønsker, avslutning.
R Ordena el principio del cuento. | Aquella mañana hacía un frío terrible. / El abuelo ya había salido con el perro. / De repente, sonó el teléfono. / Era una voz que no conocía. || Bakgrunn, det som hadde skjedd før, hendelsen, og hva den førte til.
v Oppgaven ber om et brev til rektor, og du skriver en fin novelle om en rektor. Hva skjer? | Den svarer ikke på oppgaven, og det trekker kraftig ned | Du får ekstra for kreativitet | Det teller bare som stavefeil | Ingenting || Sjanger og mottaker er en del av oppgaven.
v Hva er et godt råd når du ikke kan et ord? | Skriv det samme med ord du kan | Skriv det norske ordet i kursiv | Hopp over poenget | Lag et spansk ord selv || «Hun er sta» → <No cambia de opinión nunca.>
v Hva gjør et eksempel bedre? | At det er konkret: navn, sted, tall, en liten hendelse | At det gjelder alle mennesker | At det er langt | At det er på engelsk || <Mucha gente> sier lite. <Mi vecina, que tiene ochenta años,> gir et bilde.
v Når passer det å bruke <yo> i teksten? | Når du forteller eller sier hva du mener | Aldri | Bare i formelle brev | Bare én gang per tekst || På spansk er <yo> ofte unødvendig foran verbet, men du kan godt skrive i første person.
V ¿Qué título es mejor para un artículo sobre los perros en la ciudad? | ¿Quién pasea a quién? | Los perros | Texto sobre perros | Mi artículo || En tittel som gjør leseren nysgjerrig.
V ¿Qué frase termina mejor una carta al director? | Si el parque es de todos, que también lo limpiemos todos. | Y eso es todo lo que tengo que decir. | No sé qué más escribir. | Gracias por leer mi texto en español. || Siste setning skal bli sittende.
V ¿Qué frase da más información? | Mi tío, que es pescador, se levanta a las tres. | Mi tío es interesante. | Mi tío es una persona muy, muy buena. | Mi tío es normal. || Vis det med en detalj i stedet for et adjektiv.
V Quieres evitar la repetición: «Compré un libro. Leí el libro en un día.» ¿Qué escribes? | Compré un libro y lo leí en un día. | Compré un libro y leí el libro en un día. | Compré un libro y le leí en un día. | Compré un libro y leí en un día. || <Lo> erstatter <el libro>.
V ¿Cómo se marca un diálogo en un cuento en español? | con una raya: —Hola —dijo. | con asteriscos: *Hola* | con paréntesis: (Hola) | sin ningún signo || Tankestrek foran replikken, og en ny foran <dijo>. Anførselstegn brukes mest til tanker og sitater.
M Trykk på setningen som ikke passer i en formell klage. | Compré el billete el 2 de junio. / El tren llegó con tres horas de retraso. / Solicito la devolución del importe. / Sois un desastre. | 3 || Beskriv saken og ikke personene. Dessuten er det <vosotros>.
M Trykk på setningen som er på feil sted i argumentasjonen. | En primer lugar, es más barato. / En conclusión, estoy a favor. / Además, no hace ruido. / Por otra parte, es más sano. | 1 || Konklusjonen kommer sist.
M Trykk på setningen med feil tid i fortellingen. | Era de noche y llovía. / De repente oí un ruido. / Abro la puerta. / No había nadie. | 2 || Fortellingen går i fortid: <Abrí la puerta.>
F ¿Qué frases pueden empezar un texto de opinión? | ¿Cuántas horas pasas delante de una pantalla? ; Ayer vi algo que me hizo pensar. ; Cada vez más ciudades cierran el centro a los coches. | En conclusión, estoy en contra. ; Atentamente, || Et spørsmål, en hendelse eller en utvikling.
F ¿Qué tienes que revisar al final? | la persona y el tiempo de los verbos ; el género de los adjetivos ; los acentos y los signos ¿ ¡ | el número de chistes ; si el texto es igual que el ejemplo || Én ting om gangen.
G Completa la queja. | Les escribo [para|por|porque] informarles de un problema. El hotel no [era|estaba|fuera] como en las fotos y el agua caliente no [funcionaba|funcione|funcionaría]. Les pido que me [devuelvan|devuelven|devolver] parte del dinero. || <Para> + infinitiv, beskrivelse i imperfecto, <pedir que> + konjunktiv.
G Completa el principio del cuento. | [Eran|Fueron|Son] las tres de la mañana y todos [dormían|durmieron|duermen]. De pronto, alguien [llamó|llamaba|llame] a la puerta. Mi padre, que [había trabajado|trabajara|trabaja] todo el día, no se despertó. || Bakgrunn, hendelse og det som var skjedd før.
G Completa el texto de opinión. | No creo que las redes [sean|son|serán] el problema. El problema [es|sea|fuera] cómo las usamos. Si [pasáramos~|pasamos|pasaríamos] menos tiempo en ellas, dormiríamos mejor. || <No creo que> + konjunktiv, et faktum, og en tenkt situasjon.
T Une las dos frases con «aunque» (es un hecho): «Estaba cansada. Fui a la fiesta.» | Aunque estaba cansada, fui a la fiesta. / Fui a la fiesta aunque estaba cansada. / Fui a la fiesta, aunque estaba cansada. || Et faktum: vanlig form etter <aunque>. || Bind sammen med <aunque>. Skriv hele setningen.
T Une las dos frases con «que»: «Tengo un vecino. El vecino toca el violín.» | Tengo un vecino que toca el violín. || <Que> = som. || Bind sammen med <que>. Skriv hele setningen.
T Escribe la frase sin repetir «la carta»: «Escribí la carta y envié la carta.» | Escribí la carta y la envié. || <La> erstatter <la carta>. || Bruk et pronomen i stedet for å gjenta. Skriv hele setningen.
T Escribe la frase de forma impersonal, con «se»: «En Chile la gente come mucho pan.» | En Chile se come mucho pan. / Se come mucho pan en Chile. || <Se> + verb: man spiser. || Skriv hele setningen med <se>.`);
const SKM = PAR(parbank(`Me sacó de mis casillas. = Me enfadó mucho. || Ordrett ut av rutene sine: gjorde meg rasende.
Metí la pata. = Me equivoqué. || Tråkke i salaten.
Me costó un ojo de la cara. = Fue carísimo. || Det kostet skjorta.
Está en las nubes. = No presta atención. || Være et helt annet sted i tankene.
No pegué ojo. = No dormí nada. || Ikke lukke et øye.
Me quedé de piedra. = Me sorprendió muchísimo. || Bli målløs.
Es pan comido. = Es muy fácil. || Lett som en plett.
Tiró la toalla. = Se rindió. || Kaste inn håndkleet.
Se me hizo la boca agua. = Me dio mucha hambre al verlo. || Få vann i munnen.
Estoy hasta las narices. = Ya no lo aguanto más. || Være drittlei. Uformelt.
Lo dijo sin pelos en la lengua. = Habló con total sinceridad. || Snakke rett fra levra.
Llueve a cántaros. = Llueve muchísimo. || Det pøsregner.`), { par: "<Relaciona la expresión con su significado.>", a: "<¿Qué expresión significa lo mismo?>", b: "<¿Qué significa la expresión?>" }, "", "Koble uttrykket med betydningen. Ett godt uttrykk på rett sted løfter en tekst. Fem ødelegger den.");
ferd({ id: "es12-skrive", kap: K7, navn: "Skrive på eksamensnivå", ikon: "✍", om: "Artikkel, leserinnlegg, essay, novelle, søknad og klage, med sjekkliste og eksempel.", uprovd: true, lang: true, per: 6, unike: 20,
  forklar: () => [
    { t: "De fleste oppgavene sier tre ting: **hva slags tekst**, **hvem** som skal lese den, og **hva** den skal få til. Svar på alle tre før du tenker på grammatikk.", f: tab([["Sjanger", "Leser", "Kjennetegn"], ["<carta al director>", "avislesere", "standpunkt, eksempel, sterk slutt"], ["<correo formal>", "en du ikke kjenner", "<usted>, kort og konkret"], ["<ensayo>", "nysgjerrige lesere", "undersøker et spørsmål fra flere sider"], ["<cuento>", "alle", "fortid, replikker, noe som endrer seg"]]) },
    { t: "Bruk det spansken du har. Tenker du en avansert setning på norsk, si det samme enklere før du oversetter:", f: tab([["Du tenker", "Du skriver"], ["Det er hevet over tvil at …", "<Está claro que …>"], ["Hun lar seg ikke rikke.", "<No cambia de opinión.>"], ["Det falt i god jord.", "<A todos les gustó.>"]]) },
    { t: "Vis bredden uten å tvinge den. En god tekst på nivå II har gjerne en fortid, en <aunque>- eller <sin embargo>-setning, en konjunktiv og en <si>-setning.", f: linjer([["No creo que", ["sea", "rod", "konjunktiv"], "fácil."], ["Si", ["tuviera", "rod", "tenkt"], "tiempo,", ["iría", "bla", "ville"], "más."]]) },
    { t: "I noveller: <era, llovía> tegner bakgrunnen, <sonó, abrí> driver historien, og <había salido> går ett steg lenger tilbake. Replikker får tankestrek: <—Pasa —dijo.>" },
    { t: "Sett av ti minutter til slutt. Les fire ganger: verb, kjønn og tall, preposisjoner, aksenter. Eksempelteksten viser **én** måte å løse oppgaven på. Lån gjerne vendinger, men skriv din egen tekst." }
  ],
  oppgave: grader([[SKF, av(SKR2), SKF, SKM.par(4)], [SKF, av(SKR2), SKF, SKM.par(5)], [SKF, av(SKR2), SKM.b, SKF, SKM.par(5)], [SKF, av(SKR2), SKM.a, SKF, SKM.par(6)], [SKF, av(SKR2), SKF, SKM.a, SKM.par(6)]]) });

/* ---------- Ut fra bilde, sitat og statistikk ---------- */
// «id | riktig ; riktig … | galt ; galt … | riktig tolkning = gal = gal || forklaring» Setningene beskriver bildene i tegn/esbilder.js
const BIL = L(`es-habana | Al fondo hay un faro. ; Las casas son de colores claros. ; Dos personas están sentadas junto al mar. ; En primer plano se ve una ola. ; Por la calle pasan dos coches antiguos. | Las casas de la calle son todas blancas. ; Al fondo hay una montaña con nieve. ; La calle está llena de autobuses. ; Está lloviendo mucho en la ciudad. ; Es de noche y no hay luz. | Parece un día tranquilo de buen tiempo. = Debe de haber una tormenta muy fuerte. = Seguramente es invierno en el norte de Europa. || Himmelen er blå, og folk sitter ute. Bildet viser strandpromenaden i Havanna.
es-andes | La pastora lleva un sombrero oscuro. ; Al fondo hay montañas con nieve. ; En el lago se ve una barca. ; A la izquierda hay una casa pequeña. ; Algunas llamas llevan telas de colores. | La pastora está sentada en la hierba. ; Las montañas no tienen nieve. ; Hay un pueblo grande junto al lago. ; La pastora está rodeada de caballos. ; El cielo está completamente gris. | Debe de ser un lugar alto y poco poblado. = Debe de ser una playa llena de turistas. = Parece el centro de una ciudad muy grande. || Snø på toppene, lamaer og bare ett hus.
es-tango | Un hombre toca un instrumento sentado. ; La mujer lleva un vestido rojo. ; Las fachadas son de muchos colores. ; La farola está encendida. ; La pareja baila en la calle. | La pareja baila en un teatro. ; El músico está de pie. ; La mujer lleva pantalones. ; Es mediodía. ; Hay mucha gente alrededor de la pareja. | Los dos parecen muy concentrados en el baile. = Parece que los dos están discutiendo por algo. = Parece que tienen prisa por coger un autobús. || De danser tett, og hun har lukkede øyne.
es-flamenco | La mujer del centro tiene un abanico. ; A la izquierda hay un guitarrista. ; Una mujer acompaña el baile con palmas. ; Del techo cuelga una lámpara. ; El vestido tiene lunares. | El guitarrista está de pie. ; La escena ocurre en la playa. ; La bailaora lleva un vestido azul. ; Hay cuatro músicos. ; La mujer de la derecha canta sentada. | Seguramente es un espectáculo de flamenco. = Seguramente es un concierto de música clásica. = Debe de ser una boda en una iglesia. || Kjolen, gitaren og håndklappingen viser det.
es-reyes | Los reyes lanzan caramelos. ; Encima de los reyes brilla una estrella. ; Los niños levantan los brazos. ; En la calle hay luces de colores. ; Es de noche. | Los niños están durmiendo. ; Solo hay dos reyes en la calle. ; Los reyes van a caballo. ; Está saliendo el sol. ; La calle está vacía. | Debe de ser la noche del cinco de enero. = Debe de ser una tarde calurosa de julio. = Parece la mañana de un día normal de clase. || Opptoget med de tre kongene er kvelden før 6. januar.
es-tapas | Hay un plato de aceitunas. ; Las gambas están en una cazuela. ; A la derecha hay dos vasos. ; Las patatas llevan salsa roja. ; Los cubiertos están sobre una servilleta. | Todos los platos están vacíos. ; Hay una tarta de chocolate. ; Solo hay un plato en la mesa. ; Los vasos están a la izquierda. ; Alguien está cortando pan. | Parece comida para compartir entre varias personas. = Parece el desayuno de un niño pequeño con prisa. = Debe de ser comida preparada para un avión. || Mange små fat midt på bordet: man deler.
es-calle | El semáforo está en rojo. ; Un tren pasa por encima de un puente. ; El metro va por debajo de la calle. ; Una persona va en bicicleta. ; En el mar hay un barco. | El semáforo está en verde. ; No hay transporte público. ; El autobús de la calle es amarillo. ; El avión está en el suelo. ; La persona de la moto no lleva casco. | Es una ciudad con muchas formas de moverse. = Es un pueblo sin carreteras. = Es una ciudad donde solo se puede ir a pie. || Fly, båt, tog, buss, taxi, t-bane og sykkel i samme bilde.
es-pinata | Un niño lleva los ojos tapados. ; La piñata tiene forma de estrella. ; Por el suelo hay caramelos. ; Los demás niños miran la escena. ; De las cuerdas cuelga papel de colores. | Todos los niños llevan los ojos tapados. ; La fiesta es dentro de una casa. ; La piñata ya está en el suelo. ; Los niños están leyendo cuentos. ; La piñata tiene forma de caballo. | Los niños parecen divertirse. = Los niños parecen aburridos. = Parece que los niños tienen miedo de la fiesta. || De smiler og jubler mens piñataen sprekker.
es-machu | Las casas son de piedra. ; Detrás de las ruinas hay una montaña muy alta. ; En primer plano hay una llama. ; Hay nubes cerca de la montaña. ; El terreno tiene terrazas, como escalones. | Las casas están junto al mar. ; La llama está dentro de una casa. ; Hay edificios modernos entre las ruinas. ; El terreno es completamente plano. ; Las casas tienen tejados rojos. | Debe de ser difícil llegar hasta allí. = Parece que está al lado de una autopista. = Seguramente se construyó hace diez años. || Ruinene ligger høyt oppe mellom bratte fjell.
es-estacion | Una mujer mayor abraza a un joven. ; Dos personas esperan en un banco. ; En el panel se leen tres salidas. ; La mujer de rojo tiene una maleta al lado. ; El autobús es rojo y blanco. | El banco está vacío. ; La escena ocurre dentro de un avión. ; Nadie lleva equipaje. ; El autobús ya se ha ido. ; La niña del banco está de pie. | Debe de ser una despedida importante. = Parece que los dos se acaban de conocer. = Seguramente están esperando a que empiece un concierto. || De holder rundt hverandre med lukkede øyne, og han har ryggsekk på. Begge deler tyder på en lang reise.
es-manifestacion | La pancarta pide agua para todos. ; Una persona habla por un megáfono. ; A los dos lados de la calle hay edificios. ; En algunos carteles hay una hoja verde. ; Varias personas sujetan la pancarta. | Los manifestantes van en bicicleta. ; La calle está casi vacía. ; La pancarta es negra. ; Todos los carteles tienen el mismo dibujo. ; Es de noche y está lloviendo. | Parece que no están contentos con la situación actual. = Debe de ser la cola de un cine. = Seguramente están celebrando una boda. || Banneret, plakatene og megafonen viser at de krever noe.
es-mural | La artista está subida a un andamio. ; La mujer del mural tiene flores en el pelo. ; El mural todavía no está terminado. ; Dos personas miran la pared desde la acera. ; En el suelo hay tres cubos de pintura. | La artista está sentada en el suelo. ; En la calle no hay nadie. ; El mural representa una ciudad de noche. ; La mujer del mural tiene el pelo rubio. ; El mural está dentro de un museo. | Debe de llevar varios días trabajando en él. = Parece que están borrando el mural. = Seguramente lo ha pintado en diez minutos. || Veggen er stor, og bare en del er ferdig. Hun maler fortsatt.
es-debate | Hay dos atriles en el escenario. ; Una persona del público levanta la mano. ; El moderador está sentado. ; En la pantalla hay una pregunta. ; La chica de amarillo está hablando. | El público está de pie. ; En el escenario solo hay una persona. ; El debate se celebra al aire libre. ; No hay ningún micrófono. ; El moderador lleva una camisa blanca. | Parece que los dos defienden posturas distintas. = Parece que están ensayando una canción. = Debe de ser una clase de cocina. || De står på hver sin side, og skjermen viser <SÍ> og <NO>.`).map(x => { const [a, h] = del(x, "||"), [id, j, n, t] = del(a); return { id, j: j.split(" ; "), n: n.split(" ; "), t: t.split(" = "), h }; });
const biV = (r, n) => { const x = r.av(BIL), R = r.av(x.j); return { ...V(n > 1 ? "<¿Qué frase describe la imagen?>" : "Hvilken setning stemmer med bildet?", R, r.trekk(x.n, n > 2 ? 3 : 2), [{ t: `<${R}>` }], { ...ES, hint: n > 1 ? "Hvilken setning stemmer med bildet? Sjekk ett ord om gangen: hvem, hvor, farge, antall." : "Sjekk ett ord om gangen: hvem, hvor, farge, antall." }), fig: F.bilde(x.id) }; };
const biF = (r, n) => { const x = r.av(BIL), a = r.trekk(x.j, r.hel(2, 3)), b = r.trekk(x.n, 5 - a.length); return { ...FV(n > 1 ? "<¿Qué frases son verdaderas según la imagen?>" : "Hvilke setninger stemmer med bildet?", a, b, [{ t: `<${a.join(" ")}>` }], { ...ES, hint: "Velg alle som stemmer med bildet. Les hver setning for seg." }), fig: F.bilde(x.id) }; };
const biT = (r, n) => { const x = r.av(BIL); return { ...V("<¿Qué interpretación es la más razonable?>", x.t[0], x.t.slice(1), [{ t: `<${x.t[0]}>` }, { t: x.h }], { ...ES, hint: "Hvilken tolkning er mest rimelig? <Debe de> og <parece que> betyr at man slutter seg til noe ut fra det man ser." }), fig: F.bilde(x.id) }; };
const biFinn = (r, n) => { const x = r.av(BIL), f = r.av(x.n), a = r.trekk(x.j, 3), i = r.hel(0, 3), b = [...a.slice(0, i), f, ...a.slice(i)]; return { type: "merk", sp: n > 1 ? "<Toca la frase que no corresponde a la imagen.>" : "Trykk på setningen som ikke stemmer med bildet.", biter: b.map(s => `<${s}>`), svar: [i], losning: [{ t: `Denne stemmer ikke: <${f}>` }], hint: "Trykk på setningen som ikke stemmer. Tre av dem er riktige.", fig: F.bilde(x.id) }; };
// «tittel = navn:tall, … | riktig ; … | galt ; …»
const STA = L(`¿Cómo va al instituto? (100 alumnos) = A pie:20, En bici:10, Autobús:40, Coche:25, Tren:5 | El autobús es el transporte más usado. ; Uno de cada cinco alumnos va a pie. ; La cuarta parte llega en coche. ; El doble de alumnos va a pie que en bici. ; Solo el cinco por ciento va en tren. | La mayoría de los alumnos va en coche. ; Nadie va en tren. ; La mitad de los alumnos va a pie. ; Más alumnos van en bici que a pie. ; La bici es el transporte menos usado.
Horas de sueño entre semana (100 alumnos) = Menos de 6:10, 6–7:35, 7–8:40, 8–9:12, Más de 9:3 | La mayoría duerme entre seis y ocho horas. ; Uno de cada diez duerme menos de seis horas. ; Muy pocos duermen más de nueve horas. ; El grupo más grande duerme entre siete y ocho horas. ; Menos de la mitad duerme entre siete y ocho horas. | La mitad duerme más de ocho horas. ; Nadie duerme menos de seis horas. ; La mayoría duerme más de nueve horas. ; El grupo más grande duerme entre seis y siete horas. ; Un tercio duerme más de nueve horas.
¿Dónde leen las noticias? (100 alumnos) = Redes:58, Webs:20, Televisión:12, Radio:4, No leen:6 | Más de la mitad se informa en las redes. ; La radio es el medio menos usado. ; Uno de cada cinco usa las webs de noticias. ; La televisión tiene el triple que la radio. ; Una minoría no lee noticias. | La televisión es el medio más usado. ; La mitad no lee noticias. ; Casi nadie lee noticias en las redes. ; La radio y la televisión tienen los mismos usuarios. ; Un tercio usa las webs de noticias.
Lengua que quieren aprender (80 alumnos) = Español:32, Francés:16, Alemán:8, Japonés:16, Otra:8 | El español es la lengua más elegida. ; El francés y el japonés tienen los mismos votos. ; El español tiene el doble que el francés. ; El alemán tiene la mitad que el japonés. ; Menos de la mitad eligió español. | Más de la mitad eligió español. ; El alemán tiene más votos que el francés. ; El japonés es la lengua menos elegida. ; Nadie quiere aprender alemán. ; El francés tiene el triple que el alemán.
Gastos de un mes (100 euros) = Comida:45, Transporte:15, Ropa:20, Ocio:15, Ahorro:5 | Casi la mitad se gasta en comida. ; La quinta parte se va en ropa. ; El transporte y el ocio cuestan lo mismo. ; Lo que menos dinero recibe es el ahorro. ; En comida se gasta el triple que en transporte. | El ahorro es la parte más grande. ; La ropa cuesta más que la comida. ; La mitad se gasta en ocio. ; Este mes no se ahorra nada. ; El ocio cuesta el doble que la ropa.
Visitantes del museo por día = Martes:40, Miércoles:60, Jueves:60, Viernes:90, Sábado:180 | El sábado hay el doble de visitantes que el viernes. ; El martes es el día más tranquilo. ; El miércoles y el jueves vienen los mismos visitantes. ; El número sube a partir del jueves. ; El sábado vienen el triple de personas que el jueves. | El viernes es el día con más visitantes. ; El número de visitantes baja cada día. ; El martes vienen más personas que el miércoles. ; El jueves viene la mitad que el martes. ; El sábado el museo está cerrado.`).map(x => { const [a, j, n] = del(x), i = a.lastIndexOf(" = "); return { t: a.slice(0, i), d: a.slice(i + 3).split(", ").map(y => { const k = y.lastIndexOf(":"); return [y.slice(0, k), +y.slice(k + 1)]; }), j: j.split(" ; "), n: n.split(" ; ") }; });
const stFig = x => F.soyler(x.d, { over: true });
const stV = (r, n) => { const x = r.av(STA), R = r.av(x.j); return { ...V(`<${x.t}>\n\n${n > 1 ? "<¿Qué frase es correcta según el gráfico?>" : "Hvilken setning stemmer med diagrammet?"}`, R, r.trekk(x.n, n > 2 ? 3 : 2), [{ t: `<${R}>` }, { t: `Tallene: ${x.d.map(y => `<${y[0]}> ${y[1]}`).join(", ")}.` }], { ...ES, hint: "<La mitad> = halvparten, <el doble> = dobbelt så mange, <uno de cada cinco> = én av fem. Sjekk mot tallene." }), fig: stFig(x) }; };
const stF = (r, n) => { const x = r.av(STA), a = r.trekk(x.j, r.hel(2, 3)), b = r.trekk(x.n, 5 - a.length); return { ...FV(`<${x.t}>\n\n${n > 1 ? "<¿Qué frases son correctas según el gráfico?>" : "Hvilke setninger stemmer med diagrammet?"}`, a, b, [{ t: `<${a.join(" ")}>` }, { t: `Tallene: ${x.d.map(y => `<${y[0]}> ${y[1]}`).join(", ")}.` }], { ...ES, hint: "Velg alle som stemmer. Regn etter: halvparten, en tredel, det dobbelte." }), fig: stFig(x) }; };
const BIP = PAR(parbank(`en primer plano = i forgrunnen
al fondo = i bakgrunnen
en el centro = i midten
en la esquina = i hjørnet
a la derecha de = til høyre for
encima de = over, oppå
debajo de = under
alrededor de = rundt
la mitad de = halvparten av
un tercio de = en tredel av
el doble de = dobbelt så mange som
la mayoría de = de fleste av
uno de cada diez = én av ti
ha aumentado = har økt
ha disminuido = har gått ned
se mantiene igual = holder seg stabilt
parece que = det ser ut til at
debe de ser = det må være, det er nok
la imagen transmite = bildet formidler
me llama la atención = jeg legger særlig merke til`), { par: "Ord til bilder og tall. Koble uttrykket med det norske.", a: "Hvilket uttrykk betyr dette?", b: "Hva betyr uttrykket?" }, "b", "Se etter ord du kjenner: <fondo> (bunn), <medio> (midt), <disminuir> (mindre).");
const BIB = bank(`En la foto una mujer [está mirando|es mirando|mira a mirar] por la ventana. | På bildet ser en kvinne ut av vinduet. | ger
Al [fondo|final|fin] se ven las montañas. | I bakgrunnen ser man fjellene. | sted
La niña sonríe como si [supiera~|sabe|sabría] un secreto. | Jenta smiler som om hun visste en hemmelighet. | como | saber
[Debe|Hay|Tiene] de hacer mucho frío, porque llevan guantes. | Det må være veldig kaldt, for de har på seg votter. | debe
Parece que nadie [vive|viva|viviera] en la casa. | Det ser ut til at ingen bor i huset. | parece | vivir
La mayoría de los alumnos [come|coma|comiendo] en el instituto. | De fleste elevene spiser på skolen. | mayor
El número de turistas ha [aumentado|aumentada|aumentando] desde 2020. | Antallet turister har økt siden 2020. | tall
Según el gráfico, los jóvenes leen más [que|de|como] los adultos. | Ifølge diagrammet leser de unge mer enn de voksne. | tall
Más [de|que|como] la mitad vive en ciudades. | Mer enn halvparten bor i byer. | tall2
Lo que más me [llama|llamo|llaman] la atención es la luz. | Det jeg legger mest merke til, er lyset. | fast
La imagen me [recuerda|recuerdo|recuerdan] a mi infancia. | Bildet minner meg om barndommen min. | fast
Quizá la mujer [esté|está siendo|estuve] esperando a alguien. | Kanskje kvinnen venter på noen. | quiza
El hombre está [sentado|sentando|siéntate] en un banco. | Mannen sitter på en benk. | part
Hay [tres personas|tres persona|tres personas están] en la foto. | Det er tre personer på bildet. | hay
El consumo de agua ha bajado [un|a un|el de] diez por ciento. | Vannforbruket har gått ned med ti prosent. | tall3
No se ve a nadie, pero la puerta [está|es|hay] abierta. | Man ser ingen, men døra er åpen. | part | estar`, {
  ger: "Det som skjer på bildet akkurat nå: <estar> + <-ndo>.", sted: "<Al fondo> = i bakgrunnen, <en primer plano> = i forgrunnen.", como: "<Como si> får alltid imperfekt konjunktiv.",
  debe: "<Debe de> + infinitiv: du slutter deg til noe ut fra det du ser.", parece: "<Parece que> + vanlig form: slik ser det ut.", mayor: "<La mayoría de> + flertall: Verbet står i entall, men flertall (<comen>) er også vanlig.",
  tall: "<Ha aumentado, ha bajado>, og <más que> når du sammenligner to ting.", tall2: "Foran et tall eller en brøk: <más de>.", tall3: "<Subir/bajar un diez por ciento>: uten preposisjon.",
  fast: "<Me llama la atención, me recuerda a>: faste uttrykk i beskrivelser.", quiza: "<Quizá> foran verbet får som regel konjunktiv: Du er ikke sikker.", part: "Stilling og tilstand: <estar> + partisipp.", hay: "<Hay> + det som finnes."
}, "Beskriver du det du ser, gjetter du, eller leser du av tall?");
const CIT = spm(`V «Camarón que se duerme, se lo lleva la corriente.» ¿Qué idea expresa? | Hay que estar atento y actuar a tiempo. | El mar es peligroso para los niños. | Dormir es bueno para la salud. | La comida del mar es cara. || Reka som sovner, blir tatt av strømmen: Den som ikke følger med, går glipp av sjansen.
V «No hay mal que por bien no venga.» ¿Qué idea expresa? | Algo malo puede traer algo bueno. | Todo sale siempre mal. | Las personas malas ganan. | Es mejor no hacer nada. || Omtrent «ikke så galt at det ikke er godt for noe».
V «Cada uno cuenta la feria según le va en ella.» ¿Qué idea expresa? | La opinión depende de la experiencia de cada uno. | Las fiestas son caras. | Hay que contar el dinero en la feria. | Todos pensamos igual. || Hver og en forteller om markedet etter hvordan det gikk med dem.
V «Más vale prevenir que curar.» ¿Con qué tema va mejor? | la salud | el amor | los idiomas | la música || Bedre å forebygge enn å kurere.
V «Quien mucho abarca, poco aprieta.» ¿A quién se lo dirías? | a alguien que hace demasiadas cosas a la vez | a alguien que no quiere hacer nada nunca | a alguien que come poco y duerme mucho | a alguien que siempre llega tarde a clase || Den som favner for mye, får dårlig tak: ikke ta på deg for mye.
V «Dime con quién andas y te diré quién eres.» ¿Qué idea expresa? | Los amigos dicen mucho de una persona. | Es importante caminar. | No hay que hablar con desconocidos. | Los amigos siempre mienten. || Si meg hvem du går med, så skal jeg si deg hvem du er.
V «El que calla, otorga.» ¿Qué idea expresa? | Si no protestas, parece que estás de acuerdo. | El silencio vale más que las palabras. | Las personas tímidas son más listas. | Hay que hablar bajo para que te escuchen. || Den som tier, samtykker.
V «Nunca es tarde si la dicha es buena.» ¿Cuándo se dice? | cuando algo bueno llega después de mucho tiempo | cuando alguien pierde el tren por poco | cuando alguien se va sin decir adiós | cuando ya no se puede hacer nada || Bedre sent enn aldri. <La dicha> = lykken.
V Te piden que escribas sobre la cita «Una ventana es un cuadro que cambia». ¿Qué idea puedes desarrollar? | que lo cotidiano también se puede mirar como arte | que las ventanas son caras | que los cuadros son mejores que las ventanas | que hay que limpiar más || En idétekst må utvikle tanken i sitatet, ikke bare gjenta ordene.
v Du får et sitat du er uenig i. Hva gjør du? | Forklarer det, og begrunner hvorfor jeg er uenig | Later som om jeg er enig, for det er tryggest | Skriver at det er feil, og går videre til neste | Skriver om et annet sitat som jeg liker bedre || Vis at du har forstått, og diskuter.
v Hva er riktig rekkefølge når du beskriver et bilde? | Først det du ser, så det du tror, til slutt det du mener | Først det du mener, så resten hvis det er tid til det | Først historien bak bildet, så hvem som laget det | Først fargene, så antall personer, og så er du ferdig || <Se ve … Parece que … A mí me transmite …>
v Diagrammet viser at 40 av 100 elever tar buss. Hva er en **feil** konklusjon? | De fleste elevene tar buss | Flere tar buss enn sykkel, hvis ti sykler | 60 elever tar ikke buss | Fire av ti tar buss || 40 er under halvparten. <La mayoría> krever mer enn 50.
v Hva må alltid være med når du bruker tall? | Hva som er talt, blant hvem, og kilden | Alle tallene, også de som ikke er viktige | Bare det høyeste og det laveste tallet | Hva du selv ville ha svart || Uten det kan ikke leseren vurdere tallet.
R Ordena la descripción de una imagen. | En la imagen se ve una estación vacía. / En primer plano hay una maleta abierta. / Parece que alguien se ha ido con mucha prisa. / A mí me transmite una sensación de misterio. || Helheten, detaljen, tolkningen, din reaksjon.
R Ordena el comentario de un gráfico. | El gráfico muestra cómo van los alumnos al instituto. / El transporte más usado es el autobús. / En cambio, muy pocos van en bici. / Una posible explicación es que viven lejos. || Hva det viser, det største, kontrasten, forklaringen.
G Completa la descripción. | En la imagen se [ve|ven|vio] una plaza. En primer [plano|lugar|piso] hay una niña que [está|es|hay] comiendo un helado. Al [fondo|final|suelo], dos hombres juegan al ajedrez. Parece que [es|sea|fuera] verano. || <Se ve una plaza>, <en primer plano>, <está comiendo>, <al fondo>, <parece que es>.
G Completa el comentario del gráfico. | El gráfico [muestra|mira|enseñó a] cuántas horas duermen los jóvenes. [La mayoría|Mayor|Más] duerme menos de ocho horas. Solo [uno de|una de|un de] cada diez duerme más de nueve. Estos datos me [sorprenden|sorprende|sorprendo], porque yo duermo diez. || <El gráfico muestra>, <la mayoría>, <uno de cada diez>, <los datos me sorprenden> (flertall).`);
const BIO = OV(obank(`I forgrunnen ser man en hund. | En primer plano se ve un perro. = En primer plano hay un perro. = En primer plano vemos un perro. = En primer plano se puede ver un perro. = Se ve un perro en primer plano. | ven/fondo
I bakgrunnen er det fjell. | Al fondo hay montañas. = Hay montañas al fondo. = Al fondo se ven montañas. = Al fondo hay unas montañas. = Hay unas montañas al fondo. = Al fondo se ven unas montañas. = Al fondo vemos montañas. | final/están
Kvinnen sitter ved et bord. | La mujer está sentada a una mesa. = La mujer está sentada en una mesa. = La mujer está sentada a la mesa. = La mujer está sentada en la mesa. = La mujer está sentada junto a una mesa. = La mujer está sentada junto a la mesa. | sentando/es
Det ser ut til at de er glade. (<parece>) | Parece que están [contentos/contentas/felices/alegres]. = Parecen [contentos/contentas/felices/alegres]. = Parece que son felices. | estén/son
Halvparten av elevene går. (<ir a pie>) | La mitad de los [alumnos/estudiantes] va a pie. = La mitad de los [alumnos/estudiantes] van a pie. = La mitad de las alumnas va a pie. = La mitad de las alumnas van a pie. | medio/en
Antallet har økt. | El número ha aumentado. = El número ha subido. = El número ha crecido. = La cantidad ha aumentado. = La cantidad ha subido. = La cantidad ha crecido. | aumentada/han
Bildet minner meg om sommeren. (<recordar>) | La [imagen/foto] me recuerda al verano. = El cuadro me recuerda al verano. = Esta [imagen/foto] me recuerda al verano. | recuerdo/de
Det må være veldig sent. (<debe>) | Debe de ser muy tarde. = Debe ser muy tarde. = Debe de ser tardísimo. | hay/está
Én av fire leser hver dag. | Uno de cada cuatro lee [todos los días/cada día]. = Uno de cada cuatro lee a diario. = Uno de cada cuatro lee diariamente. = Cada día lee uno de cada cuatro. = Una de cada cuatro lee [todos los días/cada día]. | leen/por`));
ferd({ id: "es12-bilde", kap: K7, navn: "Bilde, sitat og statistikk", ikon: "🖼", om: "Beskrive, tolke og kommentere det du får utdelt, slik oppgavene ofte ber om.",
  forklar: () => [
    { t: "Mange oppgaver begynner med noe du skal reagere på: et bilde, et sitat eller et diagram. Et godt svar går i **tre trinn**:", f: bokser([["ser", "<En la imagen se ve …>", "bla"], ["tror", "<Parece que … / Debe de …>", "gul"], ["mener", "<A mí me transmite …>", "gronn"]]) },
    { t: "Prøv på dette. Hva **ser** du? <Una pastora, unas llamas, un lago.> Hva **tror** du? <Debe de hacer frío por la noche.>", f: F.bilde("es-andes") },
    { t: "Steder i bildet: <en primer plano> (foran), <en el centro>, <al fondo> (bak), <a la izquierda>, <en la esquina>. Det som skjer, får <estar> + <-ndo>: <está tocando la guitarra>." },
    { t: "Diagram: Finn det største, det minste og det som overrasker. Ikke les opp alle tallene.", f: tab([["Tall", "Si"], ["50 %", "<la mitad>"], ["over 50 %", "<la mayoría>"], ["33 %", "<un tercio>"], ["10 av 100", "<uno de cada diez>"], ["20 mot 10", "<el doble>"]]) },
    { t: "Sitat: Forklar det med egne ord, gi et eksempel fra livet, og si om du er enig. Du trenger ikke være det: <La frase es bonita, pero no siempre es verdad.>" }
  ],
  oppgave: grader([[biV, stV, BIP.par(4), B.fyll(BIB), biFinn], [biF, stV, BIP.par(5), av(CIT), B.fyll(BIB), biFinn], [biF, stF, av(CIT), BIO.bygg, biT, B.velg(BIB)], [stF, biT, av(CIT), B.skriv(BIB), BIO.bygg, B.fylle(BIB, 3), biF], [stF, BIO.skriv, av(CIT), B.rett(BIB), biF, BIO.skriv]]) });

/* ---------- Eksamen på nivå II ----------
   Kilder (Udir, lest 1. januar 2027, av forfatter og kontrollør): «Endringer i eksamen» (3.11.2026), «Administrere eksamen» (7.10.2026), «Eksamen i sikker nettleser» (6.11.2026), «Regler for muntlig eksamen» (5.1.2026),
   «Digital skriving i fremmedspråk» (13.1.2025), eksamensplanen for FSP6222 og læreplanen FSP01-04. Ses over én gang i året: tid, vekting, hjelpemidler og oppgavetyper. */
const EXO = PAR(parbank(`Elige la respuesta correcta. = Velg riktig svar.
Justifica tu respuesta. = Begrunn svaret ditt.
Resume el texto con tus propias palabras. = Oppsummer teksten med egne ord.
Relaciona cada título con su párrafo. = Koble hver overskrift med avsnittet sitt.
Escribe entre 150 y 200 palabras. = Skriv mellom 150 og 200 ord.
Pon un ejemplo. = Gi et eksempel.
Compara las dos opiniones. = Sammenlign de to meningene.
Contesta a todas las preguntas del mensaje. = Svar på alle spørsmålene i meldingen.
Basándote en la imagen, escribe un relato. = Skriv en fortelling ut fra bildet.
Indica si la frase es verdadera o falsa. = Si om setningen er sann eller usann.
Ponle un título a tu texto. = Gi teksten din en tittel.
Explica a qué se refiere la autora. = Forklar hva forfatteren sikter til.
Según el texto, … = Ifølge teksten …
Elige una de las tareas. = Velg én av oppgavene.
al menos dos razones = minst to grunner`), { par: "Instruksjoner du kan møte på en prøve. Koble dem med det norske.", a: "Hvilken instruksjon betyr dette?", b: "Hva ber instruksjonen deg om?" }, "b", "Se på verbet først. Det er i imperativ og sier hva du skal gjøre.");
const EXS = spm(`v Hvor lenge varer skriftlig eksamen i spansk nivå II? (regler fra 2026) | fire timer | to timer | fem timer | 24 timer || Fra klokka 9 til 13, uten egen forberedelsesdag. Sjekk eksamensplanen på udir.no for ditt år.
v Hvilke to deler har den skriftlige eksamenen? (regler fra 2026) | lesing og skriving | lytting og snakking | grammatikk og glosetest | oversettelse og presentasjon || Du leser tekster og svarer på oppgaver, og du skriver egne tekster.
v Hvor mye teller hver av de to delene på nivå II? (regler fra 2026) | like mye, 50 prosent hver | bare skriving gir karakter | lesing 80 og skriving 20 prosent | det bestemmer læreren din || Og begge delene må være bestått for å få karakteren 2 eller bedre. Ikke bruk all tida på den ene.
v Hvem retter den skriftlige eksamenen? | sensorer, og leseoppgavene skåres automatisk | læreren din, sammen med en annen på skolen | et dataprogram retter hele besvarelsen | fylkeskommunen, etter en egen mal || Den er laget og sensurert sentralt. Skrivedelen leses av sensor ut fra kjennetegnene i eksamensveiledningen.
v Hvor lang forberedelse får elever til muntlig eksamen? (regler fra 2026) | 24 timer | en time | en uke | ingen || Faget får du vite på forhånd. Forberedelsen er en skoledag der du har rett til veiledning. Den blir ikke vurdert.
v Hvor lenge kan en muntlig eksamen vare per elev? | inntil 30 minutter | inntil 5 minutter | 2 timer | så lenge du vil || Det er en samtale, og en presentasjon er noe du kan velge, ikke noe du må.
v Hva slags ordbok kan du bruke på skriftlig eksamen? (regler fra 2026) | papirordbok, og det som er lenket i oppgavesettet | hvilken som helst ordbok-app på telefonen | en oversetter som tar hele setninger om gangen | ingen, alt må tas fra hukommelsen || Hvilke digitale hjelpemidler som er med, står i eksamensveiledningen. Den kan endres fra år til år.
v Kan du bruke oversettelsesprogrammer eller kunstig intelligens på skriftlig eksamen? | nei | ja, hvis du sier fra | ja, til skrivedelen | bare den siste timen || Det er språket **ditt** som skal vurderes. Det er heller ikke lov å kommunisere med andre.
v Hva skjer hvis teksten din er god, men ikke svarer på oppgaven? | Det som er utenfor oppgaven, gir ingen uttelling | Du får full uttelling for språket uansett | Den blir sendt til en ekstra sensor | Det trekker bare hvis teksten er for kort || Les oppgaven to ganger. Strek under: sjanger, mottaker, innhold, lengde.
v Hvorfor er det dumt å kopiere setninger fra leseteksten inn i din egen tekst? | Kopiert tekst viser ikke hva du kan selv | Leseteksten har ofte språkfeil som er lagt inn | Da blir teksten din alltid for lang | Sensor får ikke lov til å lese leseteksten || Bruk gjerne ordene, men bygg setningene selv. Siterer du, så marker det, og si hvor det er fra.
v Hva ser sensor etter på muntlig eksamen? | hva du kan, fra så mye av faget som mulig | hvor mange grammatiske feil du gjør | om du husker presentasjonen ordrett | om du snakker helt uten norsk aksent || Derfor spør de også om noe annet enn det du har forberedt. Det er en sjanse, ikke en felle.
v Hvor finner du reglene som gjelder akkurat ditt år? | i eksamensveiledningen på udir.no | i et oppgavesett fra i fjor | på et nettforum for elever | i denne øvingen, for den er alltid ny || Her står hovedtrekkene, slik de var ved inngangen til 2027. Veiledningen er fasiten.
v Når får du vite karakteren på muntlig eksamen? | rett etter eksamen | etter en måned | på vitnemålet først | den blir ikke gitt || Og du kan bare klage på formelle feil, ikke på selve vurderingen.
s En elev på videregående kan bli trukket ut til både skriftlig og muntlig eksamen. | V || Du kan bli trukket til den ene, den andre, begge eller ingen. Privatister må ta begge.
s Du må holde en presentasjon på muntlig eksamen. | F || Presentasjonen er frivillig. Du kan gå rett på samtalen.
s Du kan lime inn en tekst du har skrevet i et annet program, på skriftlig eksamen. | F || Svarene skrives rett i eksamensløsningen. Å lime inn utenfra kan regnes som juks.
s På muntlig eksamen kan du be om å få spørsmålet én gang til. | V || <¿Podría repetir la pregunta, por favor?> Det er god bruk av språket.
v Du har brukt en time på leseoppgavene og står fast på to spørsmål. Hva gjør du? | Velger det mest sannsynlige og går videre | Blir sittende til jeg er sikker på begge to | Lar dem stå tomme, for de teller sikkert lite | Starter helt på nytt med leseoppgavene || Skrivedelen teller like mye. Et tomt felt gir aldri poeng.
v Hva bør du gjøre de siste ti minuttene? | Lese gjennom én ting om gangen: verb, samsvar, aksenter | Skrive et helt nytt avsnitt, så teksten blir lengre | Bytte ut alle de korte ordene med lange og sjeldne | Sitte stille, for endringer gjør alltid teksten verre || Verbene først. Der ligger de feilene som forstyrrer mest.
v Hvordan skriver du <ñ, ¿> og <¡> hvis tastaturet mangler dem? | Jeg bruker tegnknappen i eksamensløsningen | Jeg skriver n og ? i stedet, for det betyr ikke noe | Jeg lar plassen stå tom, så sensor ser det | Jeg kopierer dem fra en nettside jeg kan || Den er merket Ω. Prøv en eksempeloppgave på udir.no først, så du vet hvor tegnene er.
R Hvordan løser du en leseoppgave? | Les tittelen og se hva slags tekst det er. / Les spørsmålet og finn nøkkelordet. / Finn stedet i teksten og les det nøye. / Velg svaret og sjekk det mot teksten. || Svaret skal kunne begrunnes med et sted i teksten.
R Fordel de fire timene. | Les hele settet raskt. / Løs leseoppgavene. / Skriv tekstene, med stikkord først. / Les gjennom og rett. || Gi lesing og skriving omtrent like mye tid, for de teller like mye.
R Ordena un comentario de una fuente. | El gráfico es de un informe de 2025. / Muestra que el consumo de agua ha bajado. / Sin embargo, solo incluye las ciudades grandes. / Por eso no sabemos qué pasa en el campo. || Hvor det er fra, hva det viser, hva som mangler, og hva det betyr.
F Hva hører med når du bruker en kilde i teksten eller samtalen? | hvem som står bak ; når den er fra ; hva den sier | hvor lang den er ; hvilken skrift den har || <Según un informe de … de 2025, …>
F Hva kan du øve på i god tid før en muntlig eksamen? | å svare med eksempler ; å forklare ord du mangler ; å snakke om flere temaer fra året | å lese opp et manus ord for ord ; å svare så kort som mulig || Øv på å snakke, ikke på å framføre.
P Koble det sensor ser etter, med det du kan gjøre. | svarer på oppgaven = streke under hva den ber om / variert språk = bruke flere tider og bindeord / god sammenheng = ett tema per avsnitt / riktig tone = tenke på hvem som skal lese || Kjennetegnene står i eksamensveiledningen.
V «Resume el texto en tres frases.» ¿Qué NO debes hacer? | copiar frases enteras | usar tus propias palabras | buscar la idea principal | dejar fuera los detalles || En oppsummering er kort og formulert av deg.
V «Escribe a tu vecina para invitarla a una fiesta y explícale qué tiene que llevar.» ¿Qué tiene que aparecer en tu texto? | la invitación y lo que tiene que llevar | la invitación, pero no lo que debe llevar | una descripción larga de tu casa nueva | la historia de la vecina y de su familia || To ting er bedt om: å invitere og å forklare hva hun skal ta med.
V «Una revista juvenil busca opiniones sobre el voluntariado. Da al menos dos razones.» ¿Qué tipo de texto escribes? | un texto de opinión | un cuento | una receta | una carta de queja || <Opiniones> og <razones> viser vei.
V «Compara tu rutina con la de Diego.» ¿Qué necesitas sobre todo? | expresiones como «en cambio» e «igual que» | expresiones como «estimado señor Diego» | verbos en subjuntivo en todas las frases | un final que sorprenda a los lectores || <Comparar>: hva er likt, hva er ulikt?
G Completa las instrucciones. | Lee el texto y [contesta|contestas|contestar] a las preguntas. [Escribe|Escribes|Escribir] entre 150 y 200 palabras. No [copies|copias|copiar] frases del texto. || Imperativ: <contesta, escribe>, og nektende <no copies>.
G Completa la respuesta en un examen oral. | No estoy [segura|seguro que|según] de haber entendido la pregunta. ¿[Podría|Pudo|Poder] repetirla? Ah, ya. Pues yo [diría|diré que no|decía] que sí, aunque [depende|dependa|depender] del país. || Be om gjentakelse, vinn tid, svar, nyanser.`);
const EXR = samtaler(`@ Muntlig eksamen. Du har snakket om klima, og sensor bytter tema.
SENSORA: Muy bien. Cambiemos de tema. ¿Has leído algo en español este año?
TÚ: …
= Sí, un cuento sobre una mujer que guarda las llaves de sus vecinos. Me gustó el final. | No he preparado ese tema. Solo sé hablar del clima, lo siento. | El clima está cambiando mucho, como he dicho antes en mi presentación. || Sensor vil høre mer av det du kan. Ta imot det nye temaet.
@ Du har glemt ordet for «bærekraftig».
SENSOR: ¿Y qué solución propones?
TÚ: …
= Un turismo que no haga daño al lugar, para que dentro de cincuenta años siga siendo bonito. | Un turismo… no sé la palabra en español, así que mejor hablamos de otra cosa. | Un turismo «bærekraftig». Es una palabra noruega muy importante en mi país. || Forklar tanken med ord du har.
@ Sensor følger opp et svar.
SENSORA: Dices que las redes son un problema. ¿Siempre?
TÚ: …
= No, siempre no. A mi abuela le han servido para encontrar a una amiga de la infancia. | Sí, siempre. Las redes son un problema, como ya he dicho antes. | Ya lo he dicho. No tengo nada más que decir sobre las redes, gracias. || Et oppfølgingsspørsmål er en invitasjon til å nyansere.
@ Du sa <Yo sabo> og merket det selv.
SENSOR: Ajá…
TÚ: …
= Perdón, quería decir «yo sé». | Perdón, mi español es horrible. | Yo sabo, yo sabo. || Rett feilen kort, og gå videre. Det teller positivt.
@ Du får spørsmål om et bilde.
SENSORA: ¿Qué te sugiere esta foto?
TÚ: …
= Se ve una calle vacía. Parece que es muy temprano. A mí me transmite tranquilidad. | Es una foto de una calle. No sé quién la hizo ni cuándo. ¿Siguiente pregunta? | Es una calle, un coche, una casa, un árbol, otra casa, una ventana y una puerta. || Se, tro, mene. Ikke bare ramse opp.
@ Sensor spør om forskjeller mellom landene.
SENSOR: ¿Se vive igual en Noruega que en México?
TÚ: …
= En algunas cosas sí. En los dos países la familia es importante, pero los horarios son muy distintos. | No lo sé, porque nunca he estado en México y por eso no puedo comparar los dos países. | México es más grande que Noruega y tiene muchos más habitantes, más playas y más sol. || Noe likt og noe ulikt. Da har du noe å snakke videre om.
@ Samtalen nærmer seg slutten.
SENSORA: ¿Quieres añadir algo más?
TÚ: …
= Sí, una cosa. Antes he dicho que nadie protestó, pero hubo estudiantes que sí lo hicieron. | No, ya está, qué alivio. ¿Me puede decir ahora mismo qué nota tengo, por favor? | No, creo que ya he hablado bastante por hoy, y además tengo un poco de hambre. || En siste sjanse til å vise noe du kan, eller til å rette deg selv.
@ Du skjønte halve spørsmålet.
SENSOR: ¿Hasta qué punto crees que influye la publicidad en lo que compramos?
TÚ: …
= ¿Me pregunta si la publicidad influye mucho o poco? Pues creo que bastante. | ¿Qué? No he entendido nada. ¿Podemos pasar a otra pregunta, por favor? | Sí, me gusta mucho comprar ropa los sábados con mis amigas del instituto. || Gjenta det du forsto, med egne ord. Sensor retter deg hvis det er feil.`);
const EXM = snakk(`Sensor: <Preséntate brevemente.> Ikke bare navn og alder. | Me llamo Amina, tengo diecisiete años y toco la batería en un grupo que todavía no tiene nombre. Estudio español porque me gustaría trabajar en Chile. | Jeg heter Amina, er sytten år og spiller trommer i et band som ennå ikke har noe navn. Jeg lærer spansk fordi jeg har lyst til å jobbe i Chile. | fortalte noe man husker ; brukte kondisjonalis eller framtid
Sensor: <¿Qué tema del curso te ha interesado más?> | El que más me ha interesado es la memoria histórica. No sabía que tantas familias siguieran buscando a sus abuelos. | Det som har interessert meg mest, er historisk minne. Jeg visste ikke at så mange familier fortsatt lette etter besteforeldrene sine. | nevnte et tema ; sa hvorfor ; én konjunktiv
Sensor: <¿Por qué es importante saber idiomas?> | Porque cuando hablas la lengua de otra persona, no solo entiendes lo que dice, sino también cómo piensa. | Fordi når du snakker språket til et annet menneske, forstår du ikke bare hva det sier, men også hvordan det tenker. | svarte med hel setning ; brukte <no solo … sino también>
Sensor: <¿Qué harías si fueras alcalde de tu ciudad por un día?> | Si fuera alcalde por un día, abriría las bibliotecas toda la noche y pondría sopa gratis en la entrada. | Hvis jeg var ordfører for en dag, ville jeg holdt bibliotekene åpne hele natta og hatt gratis suppe i inngangen. | <si> + imperfekt konjunktiv ; kondisjonalis i hovedsetningen
Sensor: <Cuéntame algo que salió mal y que ahora te hace gracia.> | El año pasado quería pedir una sopa en Sevilla y pedí un «sapo». El camarero me dijo muy serio que ese día no quedaban. | I fjor skulle jeg bestille suppe i Sevilla og bestilte en «padde». Kelneren sa helt alvorlig at det var tomt den dagen. | fortalte i fortid ; hadde et poeng
Sensor: <¿Qué diferencia hay entre una noticia y una opinión?> | La noticia cuenta lo que ha pasado y dice de dónde viene la información. La opinión explica lo que alguien piensa de eso. | Nyheten forteller hva som har skjedd, og sier hvor opplysningene kommer fra. Meningen forklarer hva noen synes om det. | sammenlignet de to ; forklarte med egne ord
Sensor: <¿Cómo ha cambiado tu manera de ver América Latina?> | Antes pensaba que era un solo lugar con mucha música. Ahora sé que son veinte países con historias muy diferentes. | Før trodde jeg at det var ett sted med mye musikk. Nå vet jeg at det er tjue land med svært ulike historier. | før og nå ; imperfecto og presens
Sensor: <¿Estás de acuerdo con la frase «El pasado es otro país»?> | En parte sí. El pasado tiene otras costumbres y otra lengua. Pero no se puede ir allí de vacaciones, hay que estudiarlo. | Delvis. Fortida har andre skikker og et annet språk. Men man kan ikke dra dit på ferie, man må studere den. | forklarte sitatet ; tok stilling
Sensor: <¿Qué consejo le darías a alguien que empieza a estudiar español?> | Le diría que hable desde el primer día, aunque cometa errores. Y que escuche canciones, pero que no se crea la gramática de todas. | Jeg ville sagt at man skal snakke fra første dag, selv om man gjør feil. Og høre på sanger, men ikke stole på grammatikken i alle. | råd med konjunktiv ; <aunque> + konjunktiv
Sensor: <¿Qué papel tienen los jóvenes en la política?> | Creo que tienen más del que parece. Quizá no voten todavía, pero organizan protestas y hacen que los adultos hablen de ciertos temas. | Jeg tror de har større rolle enn det ser ut til. Kanskje de ikke stemmer ennå, men de organiserer protester og får de voksne til å snakke om visse temaer. | sa hva jeg mener ; ga eksempler ; holdt meg unna partinavn`);
const EXF = fri(`<Mira la imagen. Escribe un relato que empiece o termine en este lugar.> | 100 | stedet er beskrevet i imperfecto ; en hendelse i indefinido ; minst én replikk ; fortellingen har en vending | El músico no miraba a los que bailaban. Tenía los ojos cerrados, como siempre. ¶  ¶ Aquella noche, una pareja llegó a la plaza cuando ya no quedaba nadie. Ella llevaba un vestido rojo y él unos zapatos demasiado nuevos. Bailaban mal. Se pisaban, se reían, empezaban otra vez. ¶  ¶ El músico tocó más despacio. Después, más despacio todavía. Poco a poco, los dos dejaron de contar los pasos. ¶  ¶ —¿Cómo sabía usted lo que necesitábamos? —le preguntó ella al final. ¶  ¶ —Porque los oía —contestó él—. Los que bailan bien no hacen ruido. Ustedes, al principio, sonaban como dos caballos. ¶  ¶ Ahora, muy bajito, como dos personas. | Se på bildet. Skriv en fortelling som begynner eller slutter på dette stedet. | es-tango
<Mira la imagen. Una revista quiere un texto breve sobre la vida en lugares aislados. Escríbelo.> | 90 | beskriver bildet kort ; minst én fordel og én ulempe ; <debe de> eller <parece que> ; en egen mening | Lejos de todo, cerca de qué ¶  ¶ En la imagen se ve a una mujer con sus llamas, un lago y una sola casa. Debe de hacer mucho frío por la noche, y la tienda más cercana debe de estar a varias horas. ¶  ¶ Vivir así tiene ventajas. No hay tráfico, el aire es limpio y nadie llega tarde porque nadie espera. Sin embargo, también hay problemas serios: el médico está lejos y los niños tienen que irse para estudiar. ¶  ¶ Muchos miramos la foto y pensamos «qué paz». Yo también. Pero sospecho que ella, al ver una foto de mi calle, pensaría «qué cómodo». Quizá los dos tengamos razón. | Et magasin vil ha en kort tekst om livet på avsidesliggende steder. Skriv den. | es-andes
<Escribe un comentario sobre estos datos: en un instituto de 100 alumnos, 40 van en autobús, 25 en coche, 20 a pie, 10 en bici y 5 en tren. Propón una mejora.> | 90 | det viktigste tallet først ; minst én sammenligning (<el doble, la mitad, uno de cada …>) ; en mulig forklaring ; et forslag med kondisjonalis | Cuatro de cada diez alumnos de nuestro instituto van en autobús, que es el transporte más usado. Lo que más me llama la atención, sin embargo, es otro dato: la cuarta parte llega en coche, mientras que solo uno de cada diez usa la bici. ¶  ¶ Una posible explicación es que las calles cercanas son peligrosas. Otra, que no hay dónde dejar las bicicletas. ¶  ¶ Yo propondría algo sencillo: un aparcamiento cubierto para bicis y un carril desde la plaza. Si diez alumnos más fueran en bici, habría menos coches delante de la puerta por la mañana. No es una revolución, pero se notaría. | Kommenter tallene, og foreslå en forbedring.
<Explica la frase «Quien tiene un amigo, tiene un tesoro» y di si estás de acuerdo.> | 90 | forklarer setningen med egne ord ; et eksempel ; en innvending eller nyanse ; en konklusjon | La frase compara a un amigo con un tesoro. Supongo que quiere decir que la amistad vale más que el dinero, y que no se encuentra todos los días. ¶  ¶ Estoy de acuerdo, pero con un matiz. Un tesoro se guarda en una caja y no cambia. Un amigo, en cambio, cambia, se enfada, se muda a otra ciudad. Si solo lo guardas, lo pierdes. ¶  ¶ El año pasado estuve tres meses sin hablar con mi mejor amigo por una tontería. No lo recuperé buscando, sino llamando. Por eso yo cambiaría un poco la frase: quien cuida a un amigo, tiene un tesoro. | Forklar ordtaket «Den som har en venn, har en skatt», og si om du er enig.
<Lee: «Nuestra biblioteca cerrará los sábados por falta de dinero.» Escribe un mensaje a la biblioteca: pide una explicación y ofrece una solución.> | 80 | formell tone ; viser til beskjeden ; spør om en forklaring ; kommer med et konkret forslag | Estimados señores: ¶  ¶ He leído que la biblioteca cerrará los sábados por falta de dinero. Les escribo porque para muchos estudiantes el sábado es el único día en que podemos ir. ¶  ¶ Me gustaría saber cuánto cuesta abrir ese día y si la decisión es definitiva. ¶  ¶ Además, quisiera proponerles una idea. Varios alumnos de mi instituto estaríamos dispuestos a ayudar como voluntarios, siempre que hubiera una persona responsable. Así podrían abrir al menos por la mañana. ¶  ¶ Les agradecería una respuesta. ¶  ¶ Atentamente, ¶ Amina | Biblioteket skal holde stengt på lørdager fordi det mangler penger. Be om en forklaring, og foreslå en løsning.
<Escribe un texto con el título «Lo que no sale en las noticias».> | 100 | tolker tittelen på din egen måte ; konkrete eksempler ; varierte bindeord ; en avslutning som griper tilbake til tittelen | Lo que no sale en las noticias ¶  ¶ Esta mañana, el autobús número 37 ha llegado a su hora. Una señora ha encontrado una cartera y la ha devuelto. En mi clase, un chico que nunca habla ha levantado la mano. ¶  ¶ Nada de eso va a salir en el periódico, y es normal. Las noticias cuentan lo que cambia o lo que se rompe. Si contaran todo lo que funciona, serían larguísimas. ¶  ¶ El problema es que, de tanto leer lo que va mal, acabamos pensando que nada va bien. No digo que haya que cerrar los ojos. Digo que conviene recordar el autobús 37. ¶  ¶ Mañana, si todo va bien, tampoco saldrá en las noticias. | Skriv en tekst med tittelen «Det som ikke kommer i nyhetene».`);
ferd({ id: "es12-eksamen", kap: K7, navn: "Slik er eksamen", ikon: "⏱", om: "Oppgavetyper, tid, hjelpemidler, kilder og vurdering, skriftlig og muntlig, med oppgaver å øve på.", uprovd: true, unike: 20,
  forklar: () => [
    { t: "Dette er hovedtrekkene for spansk nivå II, slik reglene var ved inngangen til 2027. **De kan endres.** Sjekk alltid eksamensveiledningen og eksamensplanen på udir.no, og spør læreren din.", f: tab([["", "Skriftlig", "Muntlig"], ["tid", "4 timer", "inntil 30 minutter"], ["forberedelse", "ingen egen dag", "24 timer"], ["innhold", "lesing og skriving", "samtale, eventuelt med presentasjon"], ["hvem vurderer", "sentral sensur", "lærer og sensor"]]) },
    { t: "På den skriftlige teller **lesing og skriving like mye**, og begge må være bestått. Del tida omtrent likt, og sett av ti minutter til å rette.", f: bokser([["oversikt", "10 min", "bla"], ["lesing", "ca. 105 min", "gronn"], ["skriving", "ca. 115 min", "gul"], ["retting", "10 min", "rod"]]) },
    { t: "På den skriftlige er ordbøker og notater på papir tillatt, og noen digitale hjelpemidler er lenket i oppgavesettet. På den muntlige bestemmer fylket eller skolen hvilke hjelpemidler du kan ha. Oversettelsesprogrammer og kunstig intelligens er ikke tillatt. Øv derfor med de samme hjelpemidlene som du får bruke." },
    { t: "Før du skriver, finn fire ting i oppgaven. Mangler én av dem i teksten din, kan det bety mer enn flere aksentfeil:", f: bokser([["sjanger", "brev? artikkel?", "bla"], ["mottaker", "<tú> eller <usted>?", "gronn"], ["innhold", "alt det blir spurt om", "gul"], ["lengde", "antall ord", "rod"]]) },
    { t: "Muntlig er en **samtale**. Sensor leter etter det du kan, fra så mye av faget som mulig. Ha to–tre eksempler klare fra hvert tema i året: en person, en tekst, et tall, en sammenligning med Norge." },
    { t: "Kilder: si hvem, når og hva. <Según un informe de 2025, …> Skriver du av en setning, skal den stå i «anførselstegn» med kilden etter." }
  ],
  oppgave: grader([[EXO.par(4), EXO.b, av(EXS), replikk(EXR), EXM(false)], [EXO.par(5), av(EXS), av(EXS), replikk(EXR), EXM(false)], [EXO.a, av(EXS), av(EXS), replikk(EXR), EXM(true)], [av(EXS), EXM(true), EXF, replikk(EXR), EXO.a], [EXM(true), EXF, av(EXS), EXF, EXM(true)]]) });
}
