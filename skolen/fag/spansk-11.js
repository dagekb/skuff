/* Skolen: spansk, VG1. Inn igjen i spansken, og framtid, ønsker og høflighet. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-11.js. */
{
/* ---------- Skrivemåten i denne filen ----------
   <spansk> i spørsmål, hint, løsninger og forklaringer blir {es:spansk}. Valg, brikker og tekster som er spanske i seg selv, står uten merke, med sprak: "es".
   Listene går fra lett til vanskelig, og vindu() gir hver grad sitt utsnitt. Fra grad 4 er instruksjonen på enkel spansk, med norsk i hintet. */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean);                       // én ting per linje
const del = (s, d = "|") => { const ut = [""]; let i = 0, k = 0; for (; i < s.length; i++) { const c = s[i]; if (c === "[") k++; if (c === "]") k--; if (!k && s.startsWith(d, i)) { ut.push(""); i += d.length - 1; } else ut[ut.length - 1] += c; } return ut.map(x => x.trim()); };   // deler på d, men ikke inni [a|b]
const linjeskift = s => s.replace(/\s*¶\s*/g, "\n"), ES = { sprak: "es" };
const e = s => typeof s === "string" ? s.replace(/<([^<>]+)>/g, "{es:$1}") : s;
const dyp = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(dyp) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k === "f" ? k : e(k), k === "f" ? v : dyp(v)])) : x;
const vask = o => { if (o.deler) return { ...o, deler: o.deler.map(vask) }; const { fig, tekst, o: valg, ...m } = o, ut = dyp(m); if (fig) ut.fig = fig; if (tekst) ut.tekst = tekst; if (valg) ut.o = valg; return ut; };
const ferd = f => ferdighet({ fag: "spansk", trinn: 11, ...f, forklar: () => f.forklar().map(x => ({ ...x, t: e(x.t) })), oppgave: (n, r) => vask(f.oppgave(n, r)), ...(f.rask ? { rask: (r, n) => dyp(f.rask(r, n)) } : {}) });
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
}, sp = (k, n) => n > 3 ? `<${SP[k][1]}>` : SP[k][0], hj = (k, n, h = "") => (n > 3 ? `Oppgaven på norsk: ${SP[k][0]} ` : "") + h;

/* ---------- Oppgaver ---------- */
const V = (q, svar, feil, losning, mer) => ({ type: "valg", sp: q, svar, feil, losning, ...mer });
const FV = (q, riktige, feil, losning, mer) => ({ type: "flervalg", sp: q, riktige, feil, losning, ...mer });
const TE = (q, svar, losning, mer) => ({ type: "tekst", sp: q, svar, losning, ...mer });
const FY = (q, tekst, losning, mer) => ({ type: "fyll", sp: q, tekst, losning, ...ES, ...mer });
const RE = (q, svar, losning, mer) => ({ type: "rekke", sp: q, svar, losning, ...mer });
const PA = (q, par, losning, mer) => ({ type: "par", sp: q, par, losning, ...mer });
const SO = (q, kurver, ting, losning, mer) => ({ type: "sorter", sp: q, kurver, ting, losning, ...mer });
const hor = (s, tekst) => ({ lyd: `<${s}>`, lydtekst: tekst || `<${s}>` });                     // «Hør»-knapp, og teksten for enheter uten stemme

/* ---------- Setninger som kan sies på flere måter ----------
   (Yo) = kan være med eller ikke, [a/b] = begge er riktige, « = » mellom to hele setninger. Tidsuttrykk kan stå først eller sist. */
const utvid = s => { const m = /\(([^()]*)\)|\[([^\[\]]*)\]/.exec(s); if (!m) return [s.replace(/\s+/g, " ").replace(/ ([.,?!])/g, "$1").replace(/([¿¡]) /g, "$1").trim().replace(/^([¿¡]*)(\p{L})/u, (m, a, b) => a + b.toUpperCase())]; return (m[2] !== undefined ? m[2].split("/") : ["", m[1]]).flatMap(x => utvid(s.slice(0, m.index) + x + s.slice(m.index + m[0].length))); };
const DAG = "lunes|martes|miércoles|jueves|viernes|sábado|domingo", TIDSL = `(?:ayer|anoche|anteayer|hoy(?! en)|mañana|esta (?:mañana|tarde|noche|semana)|este (?:año|mes|fin de semana|verano)|el (?:año|mes|fin de semana|verano|invierno|${DAG})(?: pasado| próximo)?|(?:la semana|el mes|el año) que viene|la semana pasada|los (?:${DAG}|sábados|domingos|fines de semana)|en (?:verano|invierno|20\\d\\d|19\\d\\d)|de (?:pequeñ[oa]|niñ[oa])|(?<!desde )hace [a-záéíóú]+ (?:años?|días?|mes(?:es)?|semanas?|horas?)|todos los (?:días|veranos|años|sábados|domingos)|normalmente|a veces|por la (?:mañana|tarde|noche)|después(?! de)|luego)`;
const T1 = new RegExp(`^(${TIDSL}),? (.+)$`, "i"), T2 = new RegExp(`^(.+?),? (${TIDSL})$`, "i"), ordrens = s => s.replace(/[¿?¡!.,;:«»"]/g, "").replace(/\s+/g, " ").trim();
const flytt = s => { if (/[¿?]| (pero|cuando|porque|aunque|si|que|y|mientras) /i.test(s)) return [s]; const t = ordrens(s), a = T1.exec(t), b = / (a|con|de|en|hasta|para|por)$/i.test((T2.exec(t) || ["", ""])[1]) ? null : T2.exec(t); return [s, ...(a ? [snu(a[2], a[1])] : []), ...(b ? [snu(b[2], b[1])] : [])]; };
const snu = (a, b) => { const l = EGNE.test(b.split(" ")[0]) ? b : b[0].toLowerCase() + b.slice(1); return a[0].toUpperCase() + a.slice(1) + " " + l; };
const kjonn = s => /[ai]dos\b/i.test(s) || !/\b(nosotros|vosotros|ellos)\b/i.test(s) ? [s] : [s, s.replace(/\b([NnVv]osotr|[Ee]ll)os\b/g, "$1as")];   // jenter sier nosotras
const alle = s => [...new Set(del(s, " = ").flatMap(utvid).flatMap(kjonn).flatMap(flytt))];
const EGNE = /^(Lucía|Mateo|Camila|Thiago|Jonas|Amina|Hugo|Andrés|Carmen|Churro|Taco|Ana|Pablo|Marta|Diego|Elena|Sara|Juan|María|Daniel|Laura|Sevilla|Madrid|Barcelona|Oslo|Bogotá|Bergen|México|España|Noruega|Colombia|Argentina|Perú|Chile|Cuba|Granada|Valencia|Buenos|Picasso|Goya|Gaudí|Frida|Colón|Europa|América|Internet|Navidad)$/;
const brikker = s => ordrens(s).split(" ").map((w, i) => i || EGNE.test(w) ? w : w[0].toLowerCase() + w.slice(1));
// Bygg av brikker: uten stor bokstav og tegn, så alle riktige rekkefølger godtas
const BY = (q, rette, ekstra, losning, mer) => { const svar = brikker(rette[0]), har = [...svar, ...ekstra].map(w => w.toLowerCase()), kan = a => { const b = har.slice(); return a.every(w => { const i = b.indexOf(w.toLowerCase()); return i >= 0 && b.splice(i, 1); }); }; const ogsaa = [...new Set(rette.slice(1).map(brikker).filter(kan).map(a => a.map(w => [...svar, ...ekstra].find(x => x.toLowerCase() === w.toLowerCase())).join(" ")))].filter(x => x !== svar.join(" ")); return { type: "bygg", sp: q, svar, ekstra, skille: " ", ...(ogsaa.length ? { ogsaa } : {}), losning, ...ES, ...mer }; };

/* ---------- Setningsbank ----------  «Ayer [fui|voy|iba] al cine. | norsk | regel | (infinitiv eller tips) | annet riktig / annet riktig». Første i klammen er riktig.
   Fjerde felt må være med når eleven kan skrive formen selv. */
const hel = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), feilene = s => /\[([^\]]+)\]/.exec(s)[1].split("|").slice(1), medFeil = (s, f) => f === "–" ? s.replace(/\[[^\]]+\] ?/, "").replace(/^(¿?¡?)(.)/, (m, a, b) => a + b.toUpperCase()) : s.replace(/\[[^\]]+\]/, f), rett1 = s => /\[([^|\]]+)/.exec(s)[1];
const bank = (tekst, regler, hint) => L(tekst).map(x => { const [s, nb, k, cue = "", alt = ""] = del(x); if (!regler[k]) throw new Error("Mangler regel " + k + " for: " + s); if (!/\[/.test(s)) throw new Error("Mangler hull: " + s); return { s, nb, regel: regler[k], k, cue, alt: alt ? alt.split("/").map(y => y.trim()) : [], hint: hint || "Les hele setningen, og se etter ordene som bestemmer formen." }; });
const nbp = x => x.nb.includes("(") ? `– ${x.nb}` : `(${x.nb})`;   // ingen parentes inni parentes
const vis = x => [{ t: `<${hel(x.s)}> ${nbp(x)}` }, { t: x.regel }];
const B = {   // lager oppgaver av en setningsbank l
  fyll: l => (r, n) => { const x = r.av(vindu(l, n)); return FY(`${sp("fyll", n)} «${x.nb}»`, x.s, vis(x), { hint: hj("fyll", n, x.hint), hvis: Object.fromEntries(feilene(x.s).map(f => [f, x.regel])) }); },
  fylle: (l, k = 2) => (r, n) => { const v = r.trekk(vindu(l, n), k); return FY(`${sp("fylle", n)}\n${v.map(x => `«${x.nb}»`).join("\n")}`, v.map(x => x.s).join("\n"), v.map(x => ({ t: `<${hel(x.s)}> ${x.regel}` })), { hint: hj("fylle", n, v[0].hint) }); },
  velg: l => (r, n) => { const x = r.av(vindu(l, n)); return V(`${sp("velg", n)} «${x.nb}»`, hel(x.s), feilene(x.s).map(f => medFeil(x.s, f)), vis(x), { ...ES, hint: hj("velg", n, x.hint) }); },
  rett: l => (r, n) => { const x = r.av(vindu(l, n)), f = r.av(feilene(x.s)); return TE(`${sp("rett", n)} «${x.nb}»`, [hel(x.s), ...x.alt.map(a => medFeil(x.s, a))], [{ t: `Feilen er <${f}>. Her skal det stå <${rett1(x.s)}>.` }, ...vis(x)], { ...ES, start: medFeil(x.s, f), hint: hj("rett", n, x.hint) }); },
  finn: l0 => { const ett = s => feilene(s).filter(f => /^[^ –]+$/.test(f)), l = l0.filter(x => /^[^ –]+$/.test(rett1(x.s)) && ett(x.s).length); return (r, n) => { const x = r.av(vindu(l, n, 8)), f = r.av(ett(x.s)); return { type: "merk", sp: `${sp("finn", n)} «${x.nb}»`, tekst: medFeil(x.s, `[${f}]`), ...ES, hint: hj("finn", n, x.hint), losning: [{ t: `Feilen er <${f}>. Her skal det stå <${rett1(x.s)}>.` }, ...vis(x)] }; }; },
  rask: l0 => (r, n) => { const l = l0.filter(x => feilene(x.s).length > 1), x = r.av(vindu(l, n)); return { q: `<${medFeil(x.s, "___")}> ${nbp(x)}`, svar: rett1(x.s), feil: feilene(x.s) }; },
  flere: l => (r, n) => { const v = r.trekk(vindu(l, n), n > 3 ? 5 : 4), k = r.hel(2, n > 3 ? 3 : 2); return FV(sp("flere", n), v.slice(0, k).map(x => `<${hel(x.s)}> ${nbp(x)}`), v.slice(k).map(x => `<${medFeil(x.s, r.av(feilene(x.s)))}> ${nbp(x)}`), v.slice(k).map(x => ({ t: `Riktig: <${hel(x.s)}> ${nbp(x)} ${x.regel}` })), { hint: hj("flere", n, "Det norske er riktig. Sjekk om den spanske setningen sier det samme, uten feil.") }); },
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
const samtaler2 = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b); return { om: l[0].slice(1).trim(), l: rep(l.slice(1)) }; });
const samtaleRekke = l => (r, n) => { const x = r.av(vindu(l, n, 6)); return RE(`${x.om} ${sp("samtale", n)}`, x.l.map(([a, b]) => `${a}: ${b}`), x.l.map(([a, b]) => ({ t: `${a}: <${b}>` })), { ...ES, hint: hj("samtale", n, "Finn hilsenen eller det første spørsmålet. Se så etter svar som hører til spørsmålene.") }); };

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
    case "T": return TE(q, D(x[0], " / "), h, mer);
    case "G": return FY(q, x[0], h, mer);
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
// De faste instruksjonene til linjespørsmålene, på enkel spansk fra grad 4
const INSTR = { "Fyll ut samtalen.": "Completa el diálogo.", "Fyll ut teksten.": "Completa el texto.", "Fyll ut meldingen.": "Completa el mensaje.", "Trykk på setningen som er feil.": "Marca la frase incorrecta.", "Hvilke setninger er riktige?": "¿Qué frases son correctas?", "Hvilken setning er riktig?": "¿Qué frase es correcta?" };
const paaSpansk = (o, n) => n > 3 && INSTR[o.sp] ? { ...o, sp: `<${INSTR[o.sp]}>`, hint: `Oppgaven på norsk: ${o.sp} ${o.hint || ""}` } : o;
const KODE = /^[EeVvFfPpCcRrTtGWMASsOK] /, spm = t => L(t), av = l => (r, n) => paaSpansk(lesSp(r.av(vindu(l, n)), false, r), n);
const forst = (l, a, b) => (r, n) => lesSp(r.av(l.slice(a, b)), false, r);
/* ---------- Lesetekster ----------  «# Tittel», «~ ordhjelp», avsnitt skilt med tom linje, og så spørsmålene, fra det som står rett fram til det man må tenke seg til */
const tekster = t => t.trim().split(/\n(?=# )/).map(b => { const l = b.trim().split("\n").map(x => x.trim()), i = l.findIndex((x, j) => j && KODE.test(x) && x.includes(" | ")), h = l.find(x => x[0] === "~"); return { tittel: l[0].slice(1).trim(), hjelp: h && h.slice(1).trim(), tab: l.slice(1, i).filter(x => x[0] === "+").map(x => x.slice(1).split(" ; ").map(y => y.trim())), x: l.slice(1, i).filter(x => !/^[~+]/.test(x)).join("\n").trim(), q: l.slice(i).filter(Boolean) }; });
const ordhjelp = h => h ? `<p class="ordhj" lang="nb" style="font-size:15px;line-height:1.5;margin:4px 0 10px;padding:6px 10px;border-left:4px solid var(--kant)">${T(e("**Ordhjelp:** " + h))}</p>` : undefined;
// Linjer som begynner med + er rader i en tabell
// Grad 1 får de letteste spørsmålene til en tekst, grad 5 de vanskeligste
const velgSp = (r, q, n, k = 4) => { const b = Math.min(q.length, k + 1), s = Math.round((n - 1) / 4 * (q.length - b)), i = r.trekk(Array.from({ length: b }, (_, j) => s + j), Math.min(k, b)); return q.filter((_, j) => i.includes(j)); };
const medArk = l => (r, n) => { const x = r.av(l), q = lesSp(velgSp(r, x.q, n, 1)[0], true, r); return { ...q, fig: `<div style="width:100%;max-width:640px">${ordhjelp(x.hjelp) || ""}${F.ark(x.x.split(/\n\s*\n/).map(p => p.split("\n").map(z => z ? `{es:${z}}` : "").join("\n")).join("\n\n"), { tittel: `{es:${x.tittel}}` })}</div>` }; };
/* ---------- Trykk i bildet ----------  «delen | setningen | på norsk || hvorfor». hort: setningen leses, og står bare i lydteksten */
const ibilde = (bilde, tekst, hort) => { const l = L(tekst).map(x => { const [a, h] = del(x, "||"); return [...del(a), h]; }); return (r, n) => { const [k, s, nb, h] = r.av(vindu(l, n)); return { type: "trykk", bilde, svar: k, blant: [...new Set(l.map(x => x[0]))], sp: hort ? "Hør, og trykk på det som passer." : `Les, og trykk på det som passer.\n\n<${s}>`, ...(hort ? hor(s) : {}), losning: [{ t: `<${s}> (${nb})` }, { t: h }], hint: "Let etter ett eller to ord du kjenner. De holder ofte." }; }; };
const diktat = tekst => { const l = L(tekst).map(x => del(x)); return (r, n) => { const [s, nb] = r.av(vindu(l, n)); return TE(sp("diktat", n), s, `<${s}> (${nb})`, { ...ES, ...hor(s, `Skriv denne setningen på spansk: «${nb}» Ordene, i tilfeldig rekkefølge: <${tilfeldig(s.length * 7).bland(ordrens(s).toLowerCase().split(" ")).join(" / ")}>`), hint: hj("diktat", n, "Hør én gang for å forstå, og én gang til mens du skriver.") }); }; };
/* ---------- Par som kan blandes fritt ----------  «a = b || forklaring». norsk: siden som er på norsk ("a", "b" eller "ab") */
const parbank = tekst => L(tekst).map(x => { const [p, h = ""] = del(x, "||"), i = p.indexOf(" = "); if (i < 0) throw new Error("Par: " + x); return { a: p.slice(0, i).trim(), b: p.slice(i + 3).trim(), h }; });
const PAR = (l, q, norsk = "b", hint) => {   // q: { par, a, b }. «a» spør etter a når b er gitt
  const A = s => norsk.includes("a") ? s : `<${s}>`, Bb = s => norsk.includes("b") ? s : `<${s}>`, los = x => [{ t: `${A(x.a)}: ${Bb(x.b)}` }, ...(x.h ? [{ t: x.h }] : [])], W = n => vindu(l, n, 12), art = s => /…/.test(s) ? 1 : /\?/.test(s) ? 2 : 0, lik = (n, x, k) => { const o = W(n).filter(y => y.a !== x.a && y.b !== x.b), li = o.filter(y => art(y[k]) === art(x[k])); return (li.length > 2 ? li : o).map(y => y[k]); };
  return { par: k => (r, n) => { const v = []; r.bland(W(n)).forEach(x => { if (v.length < k && !v.some(y => y.a === x.a || y.b === x.b)) v.push(x); }); return PA(q.par, v.map(x => [A(x.a), Bb(x.b)]), v.map(x => ({ t: `${A(x.a)}: ${Bb(x.b)}` })), { ...(norsk === "" ? ES : {}), hint: hint || HINT.P }); },
    b: (r, n) => { const x = r.av(W(n)); return V(`${q.b}\n\n${A(x.a)}`, x.b, andre(r, lik(n, x, "b"), x.b), los(x), { ...(norsk.includes("b") ? {} : ES), hint: hint || HINT.V }); },
    a: (r, n) => { const x = r.av(W(n)); return V(`${q.a}\n\n${Bb(x.b)}`, x.a, andre(r, lik(n, x, "a"), x.a), los(x), { ...(norsk.includes("a") ? {} : ES), hint: hint || HINT.V }); } };
};
/* ---------- Grupper ----------  «navn | ting ; ting ; ting || forklaring». Sorter, og «hvilke hører til …». nb: tingene er norske */
const gruppebank = tekst => L(tekst).map(x => { const [p, h = ""] = del(x, "||"), [navn, l] = del(p); return { navn, o: l.split(" ; ").map(y => y.trim()), h }; });
const GR = (g, q, hint, nb) => { const M = s => nb ? s : `<${s}>`, S = nb ? {} : ES; return {   // q: { sorter, hvilke }, «hvilke» med # der navnet skal stå
  sorter: (k = 2, m = 3) => (r, n) => { const v = r.trekk(g, Math.min(k, g.length)), t = r.bland(v.flatMap((x, i) => r.trekk(vindu(x.o, n, 6), m).map(w => [w, i]))); return SO(q.sorter, v.map(x => x.navn), t, v.map((x, i) => ({ t: `**${x.navn}:** ${M(t.filter(z => z[1] === i).map(z => z[0].replace(/\.$/, "")).join(", "))}. ${x.h}` })), { ...S, hint: hint || HINT.C }); },
  hvilke: (r, n) => { const x = r.av(g), a = r.trekk(vindu(x.o, n, 6), r.hel(2, 3)), b = r.trekk(g.filter(y => y !== x).flatMap(y => vindu(y.o, n, 6)).filter(y => !x.o.includes(y)), 5 - a.length); return FV(q.hvilke.replace("#", x.navn), a, b, [{ t: `**${x.navn}:** ${M(a.map(y => y.replace(/\.$/, "")).join(", "))}. ${x.h}` }], { ...S, hint: hint || HINT.F }); }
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

/* ==================== Inn igjen i spansken ==================== */
/* ---------- Nåtid ---------- */
const RPR = {
  reg: "Regelrette verb: <-ar> gir <-o, -as, -a, -amos, -áis, -an>. <-er> gir <-o, -es, -e, -emos, -éis, -en>. <-ir> er likt, bortsett fra <-imos> og <-ís>.",
  bytt: "Vokalen i stammen skifter når trykket ligger på den: <quiero, puedes, piden>. I <nosotros> og <vosotros> ligger trykket på endelsen, og da skifter den ikke: <queremos, podéis>.",
  go: "Noen verb får <-go> i yo-formen: <tengo, hago, pongo, salgo, vengo, digo, traigo>. Resten av formene får det ikke.",
  zco: "Verb på <-cer> og <-cir> får <-zco> i yo-formen: <conozco, parezco, conduzco, traduzco>.",
  yo: "Bare yo-formen er uregelrett: <sé, doy, veo>.",
  ser: "<Ser> = hvem og hva noe er: navn, yrke, opphav, egenskaper, klokkeslett.",
  est: "<Estar> = hvor noe er, og hvordan det har det akkurat nå.",
  hay: "<Hay> = det finnes, det er. Det er alltid entall, også med flere ting.",
  ten: "Spansk bruker <tener> (ha) der norsk ofte bruker «være»: <tener hambre, sueño, prisa, dieciséis años>.",
  refl: "Refleksive verb trenger det lille ordet som passer til personen: <me, te, se, nos, os, se>.",
  ir: "<Ir> er helt uregelrett: <voy, vas, va, vamos, vais, van>.",
  desde: "Noe som begynte før og fortsatt varer, står i **nåtid** på spansk: <Vivo aquí desde hace dos años> = jeg har bodd her i to år.",
  snart: "En avtale i nær framtid kan stå i nåtid, akkurat som på norsk: <Mañana te llamo.>"
};
const PRB = bank(`[Tengo|Teno|Tiene] dieciséis años y estudio en Oslo. | Jeg er seksten år og går på skole i Oslo. | go | tener
¿A qué hora [empieza|empeza|empiezo] la primera clase? | Når begynner den første timen? | bytt | empezar
Los viernes no [hay|son|están] clase por la tarde. | På fredager er det ikke undervisning om ettermiddagen. | hay |
Lucía [juega|juga|juegan] en el equipo del barrio. | Lucía spiller på laget i nabolaget. | bytt | jugar
Yo no [conozco|conoco|conoce] a nadie en esta fiesta. | Jeg kjenner ingen på denne festen. | zco | conocer
Mis padres [trabajan|trabaja|trabajamos] hasta las seis. | Foreldrene mine jobber til klokka seks. | reg | trabajar
¿[Puedes|Poder|Puede] bajar la música, tía? | Kan du skru ned musikken, du? | bytt | poder | Podés
[Estoy|Soy|Tengo] en el autobús. Llego en diez minutos. | Jeg er på bussen. Jeg er framme om ti minutter. | est | estar
Mi instituto [es|está|hay] bastante moderno. | Skolen min er ganske moderne. | ser | ser
No [salgo|salo|sale] entre semana porque entreno. | Jeg går ikke ut på hverdager, fordi jeg trener. | go | salir
¿[Tienes|Eres|Estás] hambre? Hay tortilla en la nevera. | Er du sulten? Det er tortilla i kjøleskapet. | ten | tener | Tenés
Me [levanto|levanta|levanto me] a las siete menos cuarto. | Jeg står opp kvart på sju. | refl | levantarse
Camila y Andrés [viven|vivimos|viveis] en Bogotá. | Camila og Andrés bor i Bogotá. | reg | vivir
Los fines de semana [hago|haco|hace] la compra con mi padre. | I helgene handler jeg sammen med faren min. | go | hacer
Nosotros [queremos|quieremos|quieren] cambiar de mesa, por favor. | Vi vil gjerne bytte bord, takk. | bytt | querer
No [sé|sabo|sabe] dónde está el aula 12. | Jeg vet ikke hvor rom 12 er. | yo | saber
¿Cómo [os|se|nos] llamáis? —Yo soy Jonas, y ella es Amina. | Hva heter dere? – Jeg er Jonas, og hun er Amina. | refl |
Esta tarde [vamos|van|imos] al centro. ¿Te vienes? | I ettermiddag skal vi til sentrum. Blir du med? | ir | ir
El café [cuesta|costa|cuestan] un euro con veinte. | Kaffen koster én euro og tjue. | bytt | costar
Siempre [digo|dezo|dice] lo que pienso, y a veces es un problema. | Jeg sier alltid det jeg mener, og av og til er det et problem. | go | decir
[Llevo|Lleva|Estoy] gafas desde los ocho años. | Jeg har brukt briller siden jeg var åtte. | desde | llevar
Mateo [prefiere|prefere|prefiero] dibujar a mano. | Mateo foretrekker å tegne for hånd. | bytt | preferir
En mi clase [hay|están|son] tres personas nuevas. | I klassen min er det tre nye personer. | hay |
Yo [traigo|trayo|trae] las bebidas y tú traes la música. | Jeg tar med drikke, og du tar med musikk. | go | traer
¿Por qué no [os sentáis|se sentamos|sentáis os] aquí, chicos? | Hvorfor setter dere dere ikke her, folkens? | refl | sentarse | se sientan
[Son|Están|Hay] las once y todavía tengo deberes. | Klokka er elleve, og jeg har fortsatt lekser. | ser | ser
Thiago [duerme|dorme|duermo] hasta las doce los domingos. | Thiago sover til klokka tolv på søndager. | bytt | dormir
Mis abuelos [piden|peden|pide] siempre lo mismo en ese restaurante. | Besteforeldrene mine bestiller alltid det samme på den restauranten. | bytt | pedir
Yo [conduzco|conduco|conduce] muy despacio, porque estoy aprendiendo. | Jeg kjører veldig sakte, for jeg holder på å lære. | zco | conducir
Mañana te [llamo|llamaba|llamé] y lo hablamos con calma. | Jeg ringer deg i morgen, så tar vi det i ro og mak. | snart | llamar | llamaré
Nosotros [podemos|puedemos|pueden] dormir en el sofá. | Vi kan sove på sofaen. | bytt | poder
[Estudio|Estudié|Estudiaba] español desde hace cuatro años, y sigo. | Jeg har lært spansk i fire år, og fortsetter. | desde | estudiar
¿Vosotros [entendéis|entiendéis|entendemos] lo que dice el profe? | Skjønner dere hva læreren sier? | bytt | entender
Te [doy|do|da] mi número y me escribes. | Du får nummeret mitt, så skriver du til meg. | yo | dar
Mi hermana [se|le|es] parece mucho a mi abuela. | Søsteren min ligner mye på bestemor. | refl |
[Somos|Tenemos|Hay] cinco en casa, y solo tenemos un baño. | Vi er fem hjemme, og vi har bare ett bad. | ser | ser
¿Qué os [parece|parecen|parecéis] la idea de cenar fuera? | Hva synes dere om å spise middag ute? | sak | parecer
Yo no [parezco|pareco|parece] noruego, pero nací en Tromsø. | Jeg ser ikke norsk ut, men jeg er født i Tromsø. | zco | parecer
Jonas y yo nos [conocemos|conozcemos|conocen] desde primaria. | Jonas og jeg har kjent hverandre siden barneskolen. | desde | conocer
El profesor [corrige|correge|corrija] los exámenes en el tren. | Læreren retter prøvene på toget. | bytt | corregir
La reunión [es|está|hay] en la sala de profesores, a las tres. | Møtet er på lærerværelset klokka tre. | sted | ser
Hace un mes que no [veo|vé|vi] a mis primos. | Jeg har ikke sett fetterne mine på en måned. | desde | ver
Cuando [tengo|tenía|teno] sueño, no me concentro. | Når jeg er trøtt, klarer jeg ikke å konsentrere meg. | ten | tener`,
  { ...RPR, sak: "<Parecer> følger det man synes noe om, akkurat som <gustar>. <La idea> er entall, altså <parece>.", sted: "Når noe **foregår** et sted, brukes <ser>: <La fiesta es en mi casa.> Når en ting eller person **befinner seg** et sted, brukes <estar>: <El libro está en mi casa.>" }, "Hvem gjør det, og er verbet regelrett? Si hele bøyningen inni deg.");
const PRO = OV(obank(`Jeg vet ikke hva klokka er. | (Yo) no sé qué hora es. = (Yo) no sé la hora. = (Yo) no sé qué horas son. | sabo/son
Hva gjør du i helgene? | ¿Qué haces [los fines de semana/el fin de semana/los findes] (tú)? = ¿Tú qué haces los fines de semana? = ¿Qué [hace/hacés] los fines de semana? | hago/eres
Jeg har bodd her i tre år. | (Yo) vivo aquí desde hace tres años. = (Yo) llevo tres años viviendo aquí. = Hace tres años que vivo aquí. = (Yo) llevo tres años aquí. = (Yo) he vivido aquí (durante) tres años. | viví/son || Det varer fortsatt, så spansk bruker nåtid: <Vivo aquí desde hace tres años.>
Vi spiser middag klokka ni. | (Nosotros) cenamos a las nueve. | cenan/son
Jeg kjenner ikke foreldrene hennes. | (Yo) no conozco a sus padres. = (Yo) no conozco a los padres de ella. | sé/su || En person man kjenner: <conocer a>.
Broren min vil ikke komme. | Mi hermano no quiere venir. = Mi hermano no quiere ir. | quiero/quere
Jeg står opp tidlig fordi skolen begynner klokka åtte. | (Yo) me levanto temprano porque [el instituto/la escuela/el colegio] empieza a las ocho. = (Yo) me levanto pronto porque [el instituto/la escuela/el colegio] empieza a las ocho. = (Yo) me levanto temprano porque las clases empiezan a las ocho. | levanta/empeza
Kan dere gjenta spørsmålet? | ¿Podéis repetir la pregunta? = ¿Pueden repetir la pregunta? = ¿Me podéis repetir la pregunta? = ¿Podéis repetirme la pregunta? = ¿Pueden repetirme la pregunta? = ¿Repetís la pregunta? | puedéis/repitir
Det er to kafeer i gata mi. | Hay dos [cafeterías/cafés] en mi calle. = En mi calle hay dos [cafeterías/cafés]. | están/son
Jeg er sulten og trøtt. | (Yo) tengo hambre y sueño. = (Yo) tengo hambre y tengo sueño. = (Yo) tengo hambre y estoy [cansado/cansada]. = (Yo) estoy [cansado/cansada] y tengo hambre. = (Yo) tengo sueño y hambre. | soy/estoy
Jeg går aldri ut på mandager. | (Yo) nunca salgo los lunes. = (Yo) no salgo nunca los lunes. = Los lunes nunca salgo. = Los lunes no salgo nunca. | sale/siempre
Hvem tar med maten? | ¿Quién trae la comida? = ¿Quién lleva la comida? | quiénes/traigo
Vennene mine sier at jeg snakker for fort. | Mis amigos dicen que hablo demasiado rápido. = Mis amigos dicen que (yo) hablo muy rápido. = Mis amigas dicen que hablo demasiado rápido. | digo/diguen
Hun foretrekker å lese i senga. | (Ella) prefiere leer en la cama. = (Ella) prefiere leer en cama. | prefere/prefiero`));
const PRS = samtaler(`@ Første dag på en ny skole i Sevilla. En i klassen snakker til deg.
Carlos: ¡Hola! Tú vienes de intercambio, de Noruega, ¿no?
Tú: …
= Sí, me quedo hasta junio. ¿Y tú, de qué clase eres? | Sí, hasta junio me quedas. ¿Y de qué clase soy? | No, Noruega es un país, y yo estoy de intercambio en clase. || <Quedarse> = bli. Du svarer og spør tilbake, og da har samtalen noe å gå på.
@ Vertsmoren spør ved frokosten.
Rosa: ¿Qué sueles desayunar en tu casa?
Tú: …
= Pan con queso, pero aquí como lo mismo que vosotros. | Desayuno en la cocina, y mi casa está en Oslo. | Suelo desayunas pan con queso todos los días. || <Soler> + infinitiv = pleie å. Hun spør **hva**, ikke **hvor**.
@ Du vil sitte ved et bord på biblioteket.
Tú: ¿Está libre esta silla?
Chica: …
= Sí, claro. Siéntate, que mi amiga ya no viene. | Sí, claro. Me siento, y mi amiga ya no viene. | No, la silla es de madera, pero es muy cómoda. || <Libre> = ledig. <Siéntate> = sett deg. <Me siento> = jeg setter meg.
@ Det er fredag. En venn skriver til deg.
Lucía: ¿Te apetece salir esta noche?
Tú: …
= Me apetece mucho, pero antes tengo que ducharme. | Apetezco mucho, pero antes tengo que ducharse. | Sí, apetece la noche, y además tiene muchas estrellas. || <Me apetece> = jeg har lyst. <Ducharme> får <me> fordi det er jeg som skal dusje.
@ Læreren på utvekslingsskolen er usikker på nivået ditt.
Profesor: ¿Entiendes todo lo que digo?
Tú: …
= Casi todo, pero a veces usted habla un poco rápido. | Casi todo, pero a veces hablo usted un poco rápido. | Sí, digo todo lo que entiende usted. || <Usted habla>: samme form som han og hun.
@ På kafeen der du jobber i helgene.
Clienta: Perdona, ¿este bocadillo lleva gluten?
Tú: …
= Sí, pero también tenemos pan sin gluten. | Sí, lleva mucho tiempo, pero es muy bueno. | No sabo, pero tenemos pan sin gluten. || <Llevar> = ha i seg, her. «Jeg vet ikke» heter <no sé>.
@ Romkameraten på språkkurset sover lenge.
Amina: ¿Siempre duermes hasta las once?
Tú: …
= Solo los sábados. Entre semana me despierto a las siete. | Solo los sábados. Entre semana me despiertas a las siete. | Sí, son las once, y normalmente duermes bien. || Jeg våkner: <me despierto>. <Me despiertas> betyr at **du** vekker **meg**.
@ Noen spør om familien din.
Carlos: ¿Cuánto tiempo lleváis en esta casa?
Tú: …
= Vivimos aquí desde hace diez años. | Vivíamos aquí hace diez años, ya no. | Llevamos diez casas este año. || <Cuánto tiempo lleváis> = hvor lenge har dere vært. Dere bor der fortsatt, så spansk bruker nåtid.
@ En kamerat vil låne sykkelen.
Thiago: ¿Me prestás la bici? Te la devuelvo mañana.
Tú: …
= Vale, pero yo la necesito a las ocho. | Vale, pero tú la necesito a las ocho. | No, la bici no devuelve mañana. || <Prestás> er vos-formen i Argentina, det samme som <prestas>. <Te la devuelvo mañana>: nåtid om i morgen.
@ Du har gått deg bort på vei til en fest.
Tú: Oye, estoy en la plaza y no veo la casa.
Hugo: …
= Quédate ahí. Salgo a buscarte. | Te quedas ahí. Sale a buscarte yo. | La plaza está en la casa, no en la fiesta. || <Salgo> = jeg går ut. <Sale> ville vært han eller hun.`);
const PRK = samtaler2(`@ To nye i samme klasse.
Irene: ¿Eres nuevo? No te conozco.
Jonas: Sí, estoy de intercambio. Vengo de Oslo.
Irene: ¿De Oslo? ¿Y qué haces aquí, con este calor?
Jonas: Me gusta el calor. Lo que no aguanto son los horarios.
Irene: Ya, aquí cenamos a las diez. Te acostumbras.
@ På telefonen før en trening.
Lucía: ¿Dónde estás? El entrenamiento empieza en cinco minutos.
Paula: Lo sé, lo sé. Estoy buscando las botas.
Lucía: ¿Otra vez? Siempre pierdes algo.
Paula: Vale, ya las tengo. Salgo ahora mismo.
@ En bestilling på en bar.
Camarero: Hola, ¿qué os pongo?
Amina: Para mí, una tostada con tomate.
Camarero: ¿Y para beber?
Amina: Un zumo. ¿Es natural?
Camarero: Sí, lo hacemos aquí.
@ To som skal dele leilighet en sommer.
Nora: Yo me levanto a las seis para correr.
Iván: Uf. Yo no hablo con nadie antes de las diez.
Nora: Tranquilo, no hago ruido. ¿Y quién cocina?
Iván: Cocino yo, si tú friegas.
Nora: Trato hecho.
@ Mormor Carmen ringer Mateo.
Carmen: Mateo, hijo, ¿ya comes bien?
Mateo: Abuela, vivo contigo. Comemos juntos todos los días.
Carmen: Es verdad. Entonces, ¿dónde estás ahora?
Mateo: En mi cuarto. Te oigo por la puerta.
@ En elev vil bytte fag.
Secretaria: Dime, ¿qué necesitas?
Daniel: Quiero cambiar de Física a Biología. ¿Puedo?
Secretaria: Depende. ¿Por qué quieres cambiar?
Daniel: Porque no entiendo nada, y el examen es en un mes.
Secretaria: De acuerdo. Te doy el formulario.`);
const PRG = GR(gruppebank(`skifter vokal | poder ; querer ; pedir ; dormir ; empezar ; jugar ; volver ; servir ; costar ; seguir || <Puedo, quiero, pido, duermo, empiezo, juego, vuelvo, sirvo, cuesta, sigo.>
får -go i yo-formen | hacer ; poner ; salir ; traer ; caer ; valer || <Hago, pongo, salgo, traigo, caigo, valgo.>
får -zco i yo-formen | conocer ; conducir ; parecer ; traducir ; ofrecer ; crecer || <Conozco, conduzco, parezco, traduzco, ofrezco, crezco.>
er regelrett | vivir ; comer ; trabajar ; escribir ; beber ; llevar ; abrir ; correr || Disse følger mønsteret hele veien.`), { sorter: "Hva skjer med verbet i nåtid?", hvilke: "Hvilke verb hører til gruppen «**#**»?" }, "Si yo-formen høyt for hvert verb.");
const PRX = spm(`G Fyll ut samtalen. | —¿[Tienes|Eres|Haces] planes para el sábado?¶—Sí, [voy|vengo|soy] a un concierto. ¿Y tú?¶—Nada. [Trabajo|Trabaja|Trabajas] hasta las diez. || Har du planer: <tener planes>. Jeg skal på noe: <voy a>. Jeg jobber: <trabajo>.
G Fyll ut samtalen. | —¿Dónde [está|es|hay] el baño?¶—Al fondo. Pero [hay|está|son] mucha gente esperando.¶—No [importa|importo|importan], espero. || Hvor noe er: <está>. Det er mange folk: <hay>. Det gjør ikke noe: <no importa>.
G Fyll ut meldingen. | Hola, Rosa: Hoy no [como|come|comes] en casa. [Tengo|Soy|Estoy] clase hasta las tres y luego [voy|va|vas] a la piscina con Lucía. || Alle tre handler om den som skriver: yo-formen.
G Fyll ut meldingen. | Chicos, no [puedo|podo|puede] ir hoy. Me [duele|dolo|duelen] la garganta y [prefiero|prefero|prefiere] quedarme en casa. || <Me duele la garganta>: Halsen er det som gjør vondt, og den er entall.
G Fyll ut teksten. | Camila [es|está|hay] de Bogotá. Su ciudad [está|es|hay] a 2600 metros de altura, y por eso muchos turistas [están|son|hay] cansados los primeros días. || Opphav: <ser>. Hvor noe ligger: <estar>. Hvordan noen har det: <estar>.
G Fyll ut teksten. | Mi padre y yo [hacemos|hazemos|hacen] la cena los jueves. Él [corta|corto|cortan] las verduras y yo [pongo|pono|pone] la mesa. Mi hermana [dice|digo|decir] que tiene deberes. || <Mi padre y yo> = vi. Hun sier: <dice>.
G Fyll ut samtalen. | —¿Cuánto tiempo [llevas|llevabas|haces] aquí?¶—Una hora. El médico siempre [viene|vino|venir] tarde.¶—Pues yo [tengo|tuve|soy] cita a las diez. || <Llevar> + tid = ha vært. De venter fortsatt, så alt står i nåtid.
G Fyll ut samtalen. | —[Conozco|Sé|Sabo] a una chica que habla cinco idiomas.¶—Yo [sé|conozco|sabo] decir «hola» en cinco idiomas. ¿Vale? || Kjenne en person: <conocer>. Kunne noe: <saber> + infinitiv.
G Fyll ut teksten. | Los domingos mis tíos [vienen|venen|venimos] a comer. Mi tía [pide|pede|pido] siempre café, y mi tío se [duerme|dorme|duermo] en el sofá antes de las cinco. || Tre verb som skifter vokal: <venir, pedir, dormirse>.
G Fyll ut meldingen. | Os [escribo|escribe|escribís] desde Granada. [Hace|Es|Está] un calor horrible, pero la Alhambra [merece|merecen|merezco] la pena. Mañana [salimos|salgo todos|salís] para Cádiz. || Været: <hace calor>. <Merecer la pena> = være verdt det. <Salimos> = vi drar, nåtid om i morgen.
v Lucía skriver: <Llevo dos años en este equipo.> Hva betyr det? | Hun har vært på laget i to år. | Hun tok med laget i to år. | Hun skal være på laget i to år. | Hun var på laget for to år siden. || <Llevar> + tid = ha holdt på så lenge. Hun er på laget fortsatt.
v Andrés sier: <Te llamo esta noche.> Når ringer han? | I kveld | Han ringer akkurat nå | Han ringte i går kveld | Han ringer hver kveld || Spansk kan bruke nåtid om noe som skal skje snart, slik som norsk.
v <No aguanto el ruido.> Hva mener personen? | Jeg orker ikke bråket. | Jeg hører ikke bråket. | Jeg lager ikke bråk. | Jeg savner ikke bråket. || <Aguantar> = holde ut, orke.
v Hva er forskjellen på <Sé nadar> og <Puedo nadar>? | <Sé> = jeg har lært det. <Puedo> = jeg har mulighet til det. | <Sé> = jeg har lov. <Puedo> = jeg har lært det. | Det er ingen forskjell. | <Sé> brukes bare i Spania. || Du kan svømme (<sé nadar>), men kanskje ikke akkurat i dag, med gips på armen (<no puedo nadar>).
V Hvilken setning er riktig? | Mi clase está en el segundo piso. | Mi clase es en el segundo piso. | Mi clase hay en el segundo piso. | Mi clase está a el segundo piso. || Klasserommet befinner seg et sted: <estar>.
V ¿Qué frase significa «Jeg har kjent henne i tre år»? | La conozco desde hace tres años. | La conocí hace tres años. | La conozco hace tres años que. | La sé desde hace tres años. || Dere kjenner hverandre fortsatt: nåtid. <La conocí hace tres años> = jeg ble kjent med henne for tre år siden.
F Hvilke setninger er riktige? | Hay dos farmacias en esta calle. ; Las farmacias están cerradas. ; Las farmacias son caras. | Están dos farmacias en esta calle. ; Hay cerradas las farmacias. || <Hay> viser at noe finnes. <Estar> og <ser> beskriver noe vi alt snakker om.
F Hvilke setninger er riktige? | Nos vemos a las ocho. ; ¿Os venís al cine? ; Se levantan tarde. | Nosotros vemos nos a las ocho. ; Levantan se tarde. || Det refleksive ordet står **foran** det bøyde verbet.
M Trykk på setningen som er feil. | No conozco este barrio. / Conduzco un coche viejo. / Traduco un texto del francés. / Te ofrezco un café. | 2 || <Traducir> får <-zco> i yo-formen: <traduzco>.
M Trykk på setningen som er feil. | Mis primos juegan al rugby. / Nosotros jugamos en casa. / ¿Vosotros juegáis mañana? / Yo juego de portera. | 2 || Ikke vokalskifte i <vosotros>: <jugáis>.
M Trykk på setningen som er feil. | Tengo prisa. / Tengo razón. / Tengo cansado. / Tengo miedo. | 2 || <Cansado> er et adjektiv: <Estoy cansado.> De andre er substantiv.
T Skriv yo-formen i nåtid: <hacer>, <salir>, <poner>. Skill med mellomrom. | hago salgo pongo || Alle tre får <-go>. || Det er samme endelse på alle tre.
T Skriv yo-formen i nåtid: <saber>, <dar>, <ver>. Skill med mellomrom. | sé doy veo || Korte og uregelrette, og verdt å kunne utenat.
T Skriv nosotros-formen i nåtid: <poder>, <querer>, <pedir>. Skill med mellomrom. | podemos queremos pedimos || I <nosotros> skifter ikke vokalen.
T Skriv tú-formen i nåtid: <venir>, <decir>, <seguir>. Skill med mellomrom. | vienes dices sigues || <E> blir <ie> i <venir>, og <i> i <decir> og <seguir>.
C Ser eller estar? | ser: La fiesta ____ en mi casa. ; ____ las cuatro. ; ____ de Chile. / estar: El móvil ____ en la mesa. ; ____ nervioso por el examen. ; La tienda ____ cerrada. || En fest foregår et sted (<ser>), en mobil ligger et sted (<estar>).
C Saber eller conocer? | saber: ____ tocar el piano. ; No ____ la respuesta. ; ¿____ a qué hora cierran? / conocer: ____ a su hermana. ; No ____ este barrio. ; ____ un bar tranquilo. || <Saber>: fakta og ferdigheter. <Conocer>: personer, steder og ting man er kjent med.`);
const PRI = ibilde("es-dia", `acostarse | Apago la luz y pongo el móvil lejos. | Jeg slår av lyset og legger mobilen langt unna. || <Apagar la luz> = slå av lyset.
despertarse | Suena la alarma y abro los ojos, pero no me muevo. | Alarmen ringer, og jeg åpner øynene, men rører meg ikke. || Man er våken, men ikke oppe ennå.
ducharse | Estoy diez minutos debajo del agua caliente. | Jeg står ti minutter under det varme vannet. || <Agua caliente> = varmt vann.
desayunar | Tomo leche con cereales y salgo de casa. | Jeg spiser frokostblanding med melk og går hjemmefra. || Det første måltidet på dagen.
clase | La profesora explica y yo tomo apuntes. | Læreren forklarer, og jeg tar notater. || <Tomar apuntes> = ta notater.
comer | A las tres vuelvo a casa y hay lentejas. | Klokka tre kommer jeg hjem, og det er linser. || I Spania er hovedmåltidet ofte mellom to og tre.
deberes | Abro el cuaderno y hago los ejercicios de Mates. | Jeg åpner skriveboka og gjør matteoppgavene. || <Ejercicios> = oppgaver.
deporte | Corro, sudo y casi siempre perdemos. | Jeg løper, svetter, og vi taper nesten alltid. || <Sudar> = svette.
cenar | A las nueve y media nos sentamos todos a la mesa. | Halv ti setter vi oss alle til bords. || Kveldsmåltidet i Spania er sent.
levantarse | Pongo los pies en el suelo. Hace frío. | Jeg setter føttene på gulvet. Det er kaldt. || <El suelo> = gulvet.`);
const PRF = (r, n) => F.es.boying(r.av([["tener", "hacer", "ir", "ser", "estar"], ["querer", "poder", "venir", "decir", "salir"], ["pedir", "dormir", "jugar", "conocer", "poner"], ["traer", "seguir", "traducir", "oír", "elegir"], ["construir", "sonreír", "oír", "corregir", "conducir"]][n - 1]), "presente", n, r);
ferd({ id: "es11-start", kap: "Inn igjen i spansken", navn: "Nåtid i bruk", ikon: "hoy", om: "De vanligste verbene i nåtid, slik du trenger dem i en samtale.",
  forklar: () => [
    { t: "Det meste du sier på spansk, sier du i nåtid (<presente>). Endelsen forteller hvem det gjelder, så <yo> og <tú> kan som regel sløyfes.", f: tab([["", "<hablar>", "<comer>", "<vivir>"], ["jeg", "<hablo>", "<como>", "<vivo>"], ["du", "<hablas>", "<comes>", "<vives>"], ["han, hun", "<habla>", "<come>", "<vive>"], ["vi", "<hablamos>", "<comemos>", "<vivimos>"], ["dere", "<habláis>", "<coméis>", "<vivís>"], ["de", "<hablan>", "<comen>", "<viven>"]]) },
    { t: "Mange verb skifter vokal når trykket ligger på stammen. I <nosotros> og <vosotros> ligger trykket på endelsen, og da skjer det ikke:", f: tab([["", "<querer>", "<poder>", "<pedir>"], ["jeg", "**<quiero>**", "**<puedo>**", "**<pido>**"], ["de", "**<quieren>**", "**<pueden>**", "**<piden>**"], ["vi", "<queremos>", "<podemos>", "<pedimos>"]]) },
    { t: "Andre er bare rare i yo-formen. Lær dem i tre små hauger:", f: spalter([["-go", "bla", ["<tengo, vengo>", "<hago, pongo>", "<salgo, traigo>", "<digo>"]], ["-zco", "gronn", ["<conozco>", "<parezco>", "<conduzco>", "<traduzco>"]], ["korte", "oransje", ["<soy, estoy>", "<voy, doy>", "<sé, veo>"]]]) },
    { t: "Tre verb for «er»:", f: bokser([["<ser>", "hva eller hvem: <Es mi prima. Es alta. Son las dos.>", "bla"], ["<estar>", "hvor og hvordan akkurat nå: <Está en casa. Está cansada.>", "gronn"], ["<hay>", "det finnes: <Hay tres bares en esta calle.>", "oransje"]]) },
    { t: "Og én ting norsk gjør annerledes: Noe som begynte før og **fortsatt varer**, står i nåtid på spansk. Norsk bruker «har».", f: linjer([["Vivo", "aquí", ["desde hace dos años", "gronn", "i to år"], "."], [["Llevo dos años", "gronn", "i to år"], "aquí."]]) }
  ],
  oppgave: grader([[B.fyll(PRB), PRF, replikk(PRS), PRG.sorter(2, 3), av(PRX)], [B.fyll(PRB), PRF, replikk(PRS), PRI, av(PRX), samtaleRekke(PRK)], [B.fyll(PRB), PRG.hvilke, av(PRX), B.skriv(PRB), samtaleRekke(PRK), PRO.bygg, PRF], [B.skriv(PRB), av(PRX), PRO.skriv, B.rett(PRB), replikk(PRS), PRF], [B.rett(PRB), PRO.skriv, B.skriv(PRB), av(PRX), B.flere(PRB), B.fylle(PRB, 3)]]),
  rask: B.rask(PRB) });

/* ---------- De tre fortidene ---------- */
const RFO = {
  hend: "Noe som skjedde på et bestemt tidspunkt og ble ferdig, står i <indefinido>: <fui, comí, llegó>.",
  rekke: "Ting som skjer etter hverandre og driver historien framover, står i <indefinido>.",
  vane: "Noe som pleide å skje, står i <imperfecto>: <iba, comía, jugábamos>.",
  bilde: "Hvordan noe eller noen var (vær, alder, klokke, utseende, følelser), står i <imperfecto>.",
  mens: "Det som holdt på i bakgrunnen, står i <imperfecto>. Det som brøt inn, står i <indefinido>.",
  har: "<Perfecto> = <haber> i nåtid + partisipp: <he visto, has hecho>. Det brukes om det som har skjedd i livet til nå, eller i en periode som ikke er over.",
  rom: "Et avgrenset tidsrom som er over (<dos años, toda la tarde>), står i <indefinido>, selv om det varte lenge.",
  part: "Noen partisipp er uregelrette: <hecho, dicho, visto, puesto, escrito, abierto, vuelto, roto, muerto>.",
  aldri: "Med <nunca, todavía no> og <alguna vez> ser man på livet fram til nå: <perfecto>. I Latin-Amerika hører du ofte <indefinido> her: <¿Alguna vez probaste …?>",
  form: "Regelrett <indefinido>: <-é, -aste, -ó, -amos, -asteis, -aron> og <-í, -iste, -ió, -imos, -isteis, -ieron>.",
  ureg: "De uregelrette formene har egen stamme og ingen aksent: <tuve, estuve, hice, quise, pude, puse, vine, dije>."
};
const FOB = bank(`Anoche [dormí|duermo|dormía] solo cuatro horas. | I natt sov jeg bare fire timer. | hend | dormir
Cuando era pequeña, [tenía|tuve|tengo] miedo a los truenos. | Da jeg var liten, var jeg redd for torden. | bilde | tener
¿[Has visto|Has veído|Ves] mi cargador? No lo encuentro. | Har du sett laderen min? Jeg finner den ikke. | part | ver | Viste
El lunes [empecé|empiezo|empezaba] el curso de conducir. | På mandag begynte jeg på kjørekurset. | hend | empezar
De pequeños [íbamos|fuimos|vamos] al río todos los domingos. | Da vi var små, dro vi til elva hver søndag. | vane | ir
Nunca [he comido|comía|comeré] carne de caballo. | Jeg har aldri spist hestekjøtt. | aldri | comer | comí
El examen [fue|será|es] el martes pasado, y salió fatal. | Prøven var på tirsdag i forrige uke, og den gikk elendig. | hend | ser
En la foto mi abuelo [llevaba|llevó|ha llevado] bigote. | På bildet hadde bestefaren min bart. | bilde | llevar
Esta semana no [he ido|iba|voy a ir] al gimnasio ni un solo día. | Denne uka har jeg ikke vært på treningssenteret en eneste dag. | har | ir | fui
Ayer [hicimos|hacíamos|hacemos] una barbacoa y vino todo el barrio. | I går hadde vi grillfest, og hele nabolaget kom. | hend | hacer
Antes no [había|hubo|hay] supermercado en el pueblo; ahora hay dos. | Før var det ikke noe supermarked i bygda, nå er det to. | bilde | haber
La puerta [estaba|estuvo|ha estado] abierta, así que entré. | Døra sto åpen, så jeg gikk inn. | bilde | estar
Jonas [se rompió|se rompía|se rompe] el brazo el primer día de las vacaciones. | Jonas brakk armen den første dagen i ferien. | hend | romperse
Todavía no [he terminado|terminaba|termino] el trabajo de Historia. | Jeg er ikke ferdig med historieoppgaven ennå. | aldri | terminar | terminé
Mi hermana [trabajó|trabajaba|trabaja] dos años en Londres y luego volvió. | Søsteren min jobbet i London i to år og kom så tilbake. | rom | trabajar
Estábamos viendo la final cuando [se cortó|se cortaba|se ha cortado] la conexión. | Vi så på finalen da forbindelsen ble brutt. | mens | cortarse
[Abrió|Abría|Ha abierto] la ventana, miró la calle y sonrió. | Hun åpnet vinduet, så ut på gata og smilte. | rekke | abrir
¿Quién [ha escrito|ha escribido|escribía] esto en la pizarra? | Hvem har skrevet dette på tavla? | part | escribir | escribió
[Hacía|Hizo|Ha hecho] tanto calor que nadie podía dormir. | Det var så varmt at ingen klarte å sove. | bilde | hacer
Mi madre ya [preparaba|preparó|ha preparado] la cena cuando entré por la puerta. | Moren min holdt allerede på å lage middag da jeg kom inn døra. | mens | preparar | estaba preparando
El año pasado [estuve|estaba|estuviste] en Lima una semana. | I fjor var jeg i Lima en uke. | rom | estar
Los vecinos [discutían|discutieron|han discutido] cada noche, hasta que se mudaron. | Naboene kranglet hver kveld, helt til de flyttet. | vane | discutir
Camila me [dijo|decía|digo] la verdad ayer, en el descanso. | Camila fortalte meg sannheten i går, i friminuttet. | ureg | decir
Perdona, [he perdido|he perdida|perdía] tu chaqueta. ¿Era cara? | Beklager, jeg har mistet jakka di. Var den dyr? | har | perder | perdí
No [pude|podía|puedo] ir a la boda, porque perdí el vuelo. | Jeg fikk ikke dratt i bryllupet, fordi jeg mistet flyet. | ureg | poder | he podido
Cuando [llegaron|llegaban|han llegado] los bomberos, el fuego ya era enorme. | Da brannmennene kom, var ilden allerede enorm. | mens | llegar
Thiago [vivía|vivió|vive] con su padre cuando lo conocí. | Thiago bodde hos faren sin da jeg ble kjent med ham. | bilde | vivir
¿Alguna vez [has dicho|has decido|decías] una mentira para no ir a clase? | Har du noen gang løyet for å slippe skolen? | aldri | decir | dijiste
Los incas [construyeron|construían|han construido] Machu Picchu en el siglo XV. | Inkaene bygde Machu Picchu på 1400-tallet. | hend | construir
Me [puse|ponía|pongo] el abrigo, cogí las llaves y salí. | Jeg tok på meg kåpa, tok nøklene og gikk ut. | rekke | ponerse
El camarero [parecía|pareció|ha parecido] cansado, pero era muy amable. | Kelneren så trøtt ut, men han var veldig hyggelig. | bilde | parecer
Mis abuelos se [conocieron|conocían|han conocido] en un tren, en 1968. | Besteforeldrene mine ble kjent på et tog i 1968. | hend | conocerse
En aquella época nadie [cerraba|cerró|ha cerrado] la puerta con llave. | På den tida var det ingen som låste døra. | vane | cerrar
El perro [se comió|se comía|se come] mis apuntes ayer. De verdad. | Hunden spiste notatene mine i går. Helt sant. | hend | comerse | comió
[Traje|Traía|Traigo] empanadas ayer, pero ya no queda ninguna. | Jeg hadde med empanadas i går, men nå er det ingen igjen. | ureg | traer
La reunión [duró|duraba|ha durado] tres horas y no decidimos nada. | Møtet varte i tre timer, og vi bestemte ingenting. | rom | durar
Yo no [sabía|supe|sé] que Amina tocaba la batería. | Jeg visste ikke at Amina spilte trommer. | bilde | saber
Ayer, por fin, [supe|sabía|he sabido] quién me escribía esas notas. | I går fikk jeg endelig vite hvem som skrev de lappene til meg. | vite | saber
Este año mi equipo no [ha ganado|ganaba|gane] ni un partido. | I år har ikke laget mitt vunnet en eneste kamp. | har | ganar | ganó
Mientras tú [hablabas|hablaste|has hablado], alguien se llevó tu mochila. | Mens du snakket, tok noen sekken din. | mens | hablar | estabas hablando`,
  { ...RFO, vite: "Noen verb skifter betydning: <sabía> = jeg visste, <supe> = jeg fikk vite. <Conocía> = jeg kjente, <conocí> = jeg ble kjent med." }, "Er det en vane eller bakgrunn, noe som skjedde og ble ferdig, eller noe som har skjedd til nå?");
const FOX = spm(`G Fyll ut teksten. | El 28 de abril de 2025, a las doce y media, se [fue|iba] la luz en casi toda España y Portugal. Yo [estaba|estuve] en clase de Química. Nadie [sabía|sabrá] qué pasaba. || Strømmen gikk (én hendelse). Resten er bakgrunn: hvor hun var, og at ingen visste noe. Strømbruddet skjedde på ordentlig.
G Fyll ut teksten. | Los semáforos no [funcionaban|funcionan] y los móviles [tenían|tendrán] muy poca cobertura. La directora nos [mandó|mandaba] a casa a las dos. || Slik var situasjonen: <imperfecto>. Så gjorde rektor noe: <indefinido>. <La cobertura> = dekningen.
G Fyll ut teksten. | Por la tarde la gente [estaba|está] en la calle y [hablaba|habla] con los vecinos. A las once [volvió|volvía] la luz y todos [aplaudieron|aplaudían]. || Stemningen i bakgrunnen, og så to ting som skjedde etter hverandre.
G Fyll ut samtalen. | —¿[Has estado|Estabas|Estás] alguna vez en Canarias?¶—Sí, [fui|iba|he sido] hace dos años con mis tíos.¶—¿Y qué tal?¶—[Era|Ha sido|Será] todo muy verde. No me lo esperaba. || Noen gang i livet: <perfecto>. For to år siden: <indefinido>. Hvordan det var der: <imperfecto>.
G Fyll ut samtalen. | —¿Por qué no [viniste|venías|vienes] ayer?¶—Porque me [dolía|ha dolido|duele] la espalda.¶—¿Y hoy [has ido|ibas|vas a ir] al médico?¶—Sí, y ya estoy mejor. || Hendelse i går, hvordan det kjentes, og noe som har skjedd i dag.
G Fyll ut samtalen. | —¿Ya [has hablado|hablabas|hablarás] con el jefe?¶—Sí. Le [dije|decía|he decido] que no puedo trabajar más domingos.¶—¿Y qué [contestó|contestaba|contestará]?¶—Nada. Se rio. || Begge fortellingene er korte og ferdige hendelser. <Se rio> = han lo.
G Fyll ut teksten. | Mi bisabuela [nació|nacía] en un pueblo de Galicia. De joven [cosía|cosió] ropa para otros, y los domingos [bailaba|bailó] en la plaza. En 1951 [emigró|emigraba] a Buenos Aires. || Født og utvandret: én gang hver. Søm og dans: vaner. <Coser> = sy.
G Fyll ut teksten. | Cuando [sonó|sonaba] la alarma, todos [pensamos|pensaremos] que era un simulacro. Pero [salía|sale] humo de la cafetería. Alguien [había dejado|ha dejado] una sartén en el fuego. || Alarmen gikk, og vi tenkte: hendelser. Røyken kom hele tiden: bakgrunn. Panna sto der fra før: <había dejado>. <Un simulacro> = en øvelse.
G Fyll ut meldingen. | Hoy [ha sido|era|sido] un día horrible. Se me [ha roto|rompía|ha rompido] el móvil, he suspendido Mates y ahora llueve. ¿Qué tal tú? || <Hoy> er ikke over, så i Spania bruker man <perfecto>. Partisippet av <romper> er <roto>.
G Fyll ut meldingen. | ¿Te acuerdas de Óscar, el que siempre [llegaba|llegaría|llegó] tarde a clase? Ayer lo [vi|veía|veo] en la tele. ¡[Ganó|Ganaba|Gana] un premio! || <Siempre> og en vane: <imperfecto>. I går: <indefinido>.
V Hun gikk gjennom hele parken. Hvilken setning sier at turen ble **fullført**? | Cruzó el parque. | Cruzaba el parque. | Estaba cruzando el parque. | Cruzaba el parque cada día. || <Indefinido> ser på hele handlingen, fra start til slutt.
V ¿Qué frase continúa mejor? «Estaba en la ducha y, de repente, …» | se acabó el agua caliente. | se acababa el agua caliente. | se acaba el agua caliente. | se ha acabado el agua fría. || <De repente> varsler en hendelse i historien.
V ¿Qué frase continúa mejor? «En mi primer trabajo, todas las mañanas…» | abría la tienda a las ocho. | abrí la tienda a las ocho. | he abierto la tienda a las ocho. | abrí una vez la tienda a las ocho. || <Todas las mañanas> er en vane.
V ¿Qué frase continúa mejor? «No te puedo invitar, porque…» | he gastado todo mi dinero. | gastaba todo mi dinero. | gastando todo mi dinero. | he gastada todo mi dinero. || Resultatet merkes nå: <perfecto>. Partisippet etter <haber> bøyes aldri.
v <Conocí a Lucía en 2023, pero no la conocía bien.> Hva betyr det? | Jeg møtte Lucía i 2023, men kjente henne ikke godt. | Jeg kjente Lucía i 2023, men likte henne ikke. | Jeg glemte Lucía i 2023, for jeg kjente henne ikke. | Jeg har kjent Lucía godt siden 2023. || <Conocí> = ble kjent med. <Conocía> = kjente.
v <No quiso venir> og <No quería venir>. Hva sier den **første**? | Hun nektet, og kom ikke. | Hun hadde ikke lyst, men kanskje kom hun likevel. | Hun kommer aldri mer. | Hun visste ikke om festen. || <No quiso> forteller hva som skjedde: Hun sa nei. <No quería> forteller bare hva hun hadde lyst til.
v En venn fra Mexico skriver: <¿Ya comiste?> Hva ville mange i Spania skrevet? | ¿Ya has comido? | ¿Ya comías? | ¿Ya comes? | ¿Ya comerás? || I store deler av Latin-Amerika brukes <indefinido> der Spania bruker <perfecto>. Begge er riktig spansk.
F Hvilke setninger er riktige? | He hecho la cama. ; Hemos abierto un canal de vídeos. ; Han vuelto muy tarde. | He hacido la cama. ; Hemos abrido una tienda. || <Hecho, abierto, vuelto>.
F Hvilke av disse setningene beskriver en **vane** i fortiden? | Comíamos siempre a las dos. ; Mi tío nos contaba historias de miedo. ; Los sábados íbamos al mercado. | Ayer comimos a las dos. ; Mi tío me contó un secreto. || <Imperfecto> + <siempre, los sábados …>.
M Trykk på setningen som er feil. | Ayer estuve en casa. / Ayer tuve fiebre. / Ayer hací un pastel. / Ayer vine en moto. | 2 || <Hacer> er uregelrett: <hice>.
M Trykk på setningen som er feil. | Me he levantado tarde. / Me he quedado en casa. / He me duchado. / Me he vestido. | 2 || Det refleksive ordet står foran <he>: <Me he duchado.>
M Trykk på setningen som er feil. | Tuve dieciséis años cuando pasó. / Tenía mucho sueño. / Tuvimos una reunión ayer. / No teníamos dinero. | 0 || Alder er en beskrivelse: <Tenía dieciséis años cuando pasó.>
T Skriv yo-formen i indefinido: <tener>, <hacer>, <venir>. Skill med mellomrom. | tuve hice vine || Egen stamme, og <-e> uten aksent.
T Skriv ellos-formen i indefinido: <decir>, <poner>, <dormir>. Skill med mellomrom. | dijeron pusieron durmieron || <Decir> mister i-en: <dijeron>. <Dormir> får <u>.
T Skriv partisippet: <ver>, <escribir>, <poner>. Skill med mellomrom. | visto escrito puesto || Tre av de vanligste uregelrette.
T Skriv nosotros-formen i imperfecto: <ser>, <ir>, <ver>. Skill med mellomrom. | éramos íbamos veíamos || Bare disse tre er uregelrette i <imperfecto>, og alle tre får aksent her.
C Hva slags fortid er dette? | indefinido: pudimos ; vinieron ; estuviste / imperfecto: podíamos ; venían ; estabas ; daba / perfecto: hemos podido ; han venido ; has estado || <Imperfecto> har <-aba> eller <-ía>. <Perfecto> har <he, has, ha …> foran.
C Bakgrunn eller hendelse? | bakgrunn: Era de noche. ; El suelo estaba mojado. ; Llevábamos botas. / hendelse: Resbalé. ; Alguien me dio la mano. ; Llamaron a un taxi. || <Resbalar> = skli. Bakgrunnen kan du se på et stillbilde.
R Sett fortellingen i riktig rekkefølge. | Hacía mucho viento y el barco se movía sin parar. / Entonces Paula se puso blanca y se sentó en el suelo. / El capitán le trajo un té y una bolsa. / Al final no usó la bolsa, pero sí el té. || Bakgrunn først. Så hva som skjedde, hjelpen og slutten.
R Sett fortellingen i riktig rekkefølge. | El jueves tenía una entrevista de trabajo a las nueve. / Salí de casa pronto, pero cogí el tren equivocado. / Por eso llegué media hora tarde. / La jefa se rio: ella había cogido el mismo tren. || <El tren equivocado> = feil tog.`);
const FOO = OV(obank(`Hva gjorde du i går? | ¿Qué hiciste ayer? = ¿Qué hizo ayer (usted)? | haciste/has
Jeg har aldri vært i Chile. | (Yo) nunca he estado en Chile. = (Yo) no he estado nunca en Chile. = (Yo) jamás he estado en Chile. = (Yo) nunca estuve en Chile. | estado/estaba || Livet fram til nå: <perfecto>.
Det var kaldt, og vi var slitne. | Hacía frío y estábamos [cansados/cansadas]. | hizo/éramos
Vi bodde i Bergen i fem år. | (Nosotros) vivimos (durante) cinco años en Bergen. = (Nosotros) vivimos en Bergen (durante) cinco años. | vivíamos/vivido || Et avgrenset tidsrom som er over: <indefinido>.
Før spilte jeg fotball hver dag. | Antes (yo) jugaba al fútbol todos los días. = (Yo) antes jugaba al fútbol cada día. = Antes (yo) jugaba al fútbol cada día. = Antes (yo) jugaba fútbol todos los días. = Todos los días jugaba al fútbol antes. | jugué/jugado
Har du skrevet til henne? | ¿Le has escrito? = ¿Le has escrito a ella? = ¿Le escribiste? = ¿Ya le has escrito? | escribido/la
Jeg var ute da hun ringte. | (Yo) estaba fuera cuando (ella) llamó. = (Yo) estaba fuera cuando me llamó. = Cuando (ella) llamó, (yo) estaba fuera. = Cuando me llamó, (yo) estaba fuera. = (Yo) no estaba en casa cuando (ella) llamó. | estuve/llamaba
I dag har jeg spist frokost på toget. | Hoy he desayunado en el tren. = He desayunado en el tren hoy. = Hoy desayuné en el tren. | desayunaba/era
Hun tok på seg jakka og gikk. | (Ella) se puso la chaqueta y [se fue/salió/se marchó]. = (Ella) se puso la [cazadora/campera/chamarra] y [se fue/salió]. | ponía/iba
Moren min var student da hun møtte faren min. | Mi madre era estudiante cuando conoció a mi padre. = Mi madre estudiaba cuando conoció a mi padre. = Cuando conoció a mi padre, mi madre era estudiante. = Mi [mamá/madre] era estudiante cuando conoció a mi [papá/padre]. | fue/conocía || <Conoció a> = ble kjent med.
Ingen visste hvor nøklene var. | Nadie sabía dónde estaban las llaves. | supo/eran
Filmen varte i tre timer og var kjempekjedelig. | La película duró tres horas y fue [aburridísima/muy aburrida/superaburrida]. = La película duró tres horas y era [aburridísima/muy aburrida/superaburrida]. | duraba/larga
Vi fikk ikke sove fordi naboen spilte trompet. | No pudimos dormir porque el vecino tocaba la trompeta. = No podíamos dormir porque el vecino tocaba la trompeta. = No pudimos dormir porque el vecino estaba tocando la trompeta. = No pudimos dormir porque [la vecina/nuestro vecino] tocaba la trompeta. | jugaba/podemos || Spille et instrument: <tocar>.`));
const FOT = medArk(tekster(`# El peor día de trabajo
~ **el repartidor** budet, **la cuesta** bakken, **el pedido** bestillingen
Yo tenía diecisiete años y trabajaba los sábados de repartidor en bicicleta. Un día de noviembre llovía tanto que no veía la calle. Llevaba tres pizzas para una fiesta en el quinto piso. En la última cuesta me caí. No me pasó nada, pero las pizzas quedaron irreconocibles. Cuando abrieron la puerta, les dije: «Hoy el pedido es un puzle». Se rieron, me dieron una toalla y me invitaron a pasar. Todavía somos amigos.
V ¿Cuándo trabajaba? | Los sábados. | Todos los días. | Solo en noviembre. || <Trabajaba los sábados>: en vane.
S El chico se rompió una pierna. | F || <No me pasó nada> = det skjedde meg ingenting.
V ¿Por qué no veía bien? | Llovía mucho. | Era de noche. | Había perdido las gafas. || <Llovía tanto que no veía la calle.>
v Hvorfor står <llovía> i imperfecto, og <me caí> i indefinido? | Regnet er bakgrunnen, fallet er hendelsen. | Regnet varte kort, fallet varte lenge. | Regnet kom etter fallet. || Bakgrunn og hendelse i samme historie.
V ¿Cómo reaccionaron los clientes? | Con humor. | Con rabia. | Con miedo. || <Se rieron … y me invitaron a pasar.>
v Hva mente han med <un puzle>? | At pizzaene var i biter | At de måtte gjette hvem han var | At han hadde med en gave || Pizzaene var ikke til å kjenne igjen: <irreconocibles>.
# Una llamada a las tres
~ **había tenido** hadde hatt, **dígale que no haga ruido** si til vedkommende at det må være stille, **habían recibido** hadde fått
Eran las tres de la mañana cuando sonó el teléfono de mi abuela. Nadie llama a esa hora con buenas noticias. Ella contestó y una voz le dijo que yo había tenido un accidente y que necesitaba mil euros. Pero yo dormía en el cuarto de al lado, y mi abuela lo sabía. «Qué pena», dijo, «pues dígale que no haga ruido al salir del hospital, que son las tres». Y colgó. Por la mañana fuimos a la policía. Ya habían recibido seis llamadas iguales.
S La abuela pagó mil euros. | F || Hun la på.
V ¿Dónde estaba el nieto o la nieta? | En el cuarto de al lado. | En el hospital. | En la comisaría de policía. || <Dormía en el cuarto de al lado.>
V ¿Quién llamó de verdad? | Un estafador. | El hospital. | Un vecino. || Noen som ville lure henne for penger. <Un estafador> = en svindler.
O colgó | la på | ringte | våknet || <Colgar> = legge på, henge.
V ¿Qué hicieron por la mañana? | Hablaron con la policía. | Pagaron el dinero. | Volvieron al hospital. || <Fuimos a la policía.>
v Hva forteller <ya habían recibido seis llamadas iguales>? | At flere hadde opplevd det samme før | At politiet ringte seks ganger | At bestemoren ringte seks ganger || Seks like telefoner hadde kommet inn før dem.
# La maleta de otro
~ **la cinta** bagasjebåndet, **idéntica** helt lik, **el corbatín** sløyfa
En el aeropuerto de Bogotá todas las maletas negras parecen idénticas. Amina cogió una, subió al taxi y fue al hotel. Cuando la abrió, no estaba su ropa: había un traje de mago, tres corbatines y un conejo de peluche. Llamó a la compañía aérea, pero nadie contestaba. Entonces vio un número de teléfono en el traje. Dos horas más tarde, el mago llegó al hotel con la maleta correcta. Le regaló dos entradas para su espectáculo, y Amina fue esa misma noche.
V ¿Qué había en la maleta? | Cosas de un mago. | La ropa de Amina. | Un conejo vivo. || <Un traje de mago, tres corbatines y un conejo de peluche.> <De peluche> = kosedyr.
S Amina encontró el número en el traje. | V || <Vio un número de teléfono en el traje.>
V ¿Por qué no habló con la compañía aérea? | No contestaba nadie. | No tenía teléfono. | Estaba cerrada. || <Nadie contestaba.>
v Hvorfor <nadie contestaba> og ikke <nadie contestó>? | Hun prøvde en stund, og ingen tok telefonen. | Det skjedde bare én gang. | Det skal skje senere. || <Imperfecto> viser noe som holdt på.
V ¿Cómo terminó el día? | En el espectáculo del mago. | En el aeropuerto. | En el taxi, sin maleta. || <Amina fue esa misma noche.>
S El mago se enfadó con Amina. | N || Det står ikke noe om det. Han ga henne i alle fall billetter.`));
const FOF = (r, n) => F.es.boying(r.av([["hablar", "comer", "vivir", "ser", "ir"], ["tener", "hacer", "estar", "ver", "decir"], ["poder", "venir", "dormir", "pedir", "poner"], ["traer", "leer", "querer", "saber", "construir"], ["conducir", "caer", "dar", "sentir", "oír"]][n - 1]), r.av(n < 3 ? ["indefinido", "imperfecto"] : ["indefinido", "indefinido", "imperfecto", "perfecto"]), n, r);
ferd({ id: "es11-fortid", kap: "Inn igjen i spansken", navn: "De tre fortidene", ikon: "ayer", om: "Hva som skjedde, hvordan det var, og hva du har gjort, i samme historie.",
  forklar: () => [
    { t: "Spansk har tre fortider du trenger hele tiden. Hver av dem svarer på sitt spørsmål:", f: bokser([["<indefinido>: <fui, comí, dijo>", "Hva skjedde? En hendelse som er over.", "rod"], ["<imperfecto>: <iba, comía, era>", "Hvordan var det? Bakgrunn, beskrivelser og vaner.", "gronn"], ["<perfecto>: <he ido, he comido>", "Hva har du gjort? Livet til nå, eller en dag som ikke er over.", "bla"]]) },
    { t: "I en fortelling jobber de sammen. <Imperfecto> er kulissene, og <indefinido> er handlingen:", f: tidslinje([[6, "Dormía.", "gronn", "over", 44], [30, "Sonó el móvil.", "rod", "under"], [58, "Contesté.", "rod", "over"]], { naa: 88 }) },
    { t: "De uregelrette i <indefinido> har egen stamme, felles endelser og **ingen aksent**:", f: tab([["Verb", "Stamme", "Jeg", "De"], ["<tener>", "<tuv->", "<tuve>", "<tuvieron>"], ["<estar>", "<estuv->", "<estuve>", "<estuvieron>"], ["<hacer>", "<hic->", "<hice>", "<hicieron>"], ["<poder>", "<pud->", "<pude>", "<pudieron>"], ["<venir>", "<vin->", "<vine>", "<vinieron>"], ["<decir>", "<dij->", "<dije>", "<dijeron>"]]) },
    { t: "<Perfecto> har <haber> foran. Noen partisipp må du kunne: <hecho, dicho, visto, puesto, escrito, abierto, vuelto, roto>. I Spania sier man <hoy he comido>, i mye av Latin-Amerika <hoy comí>. Begge er riktig.", f: feilrett([["He hacido la cena.", "He hecho la cena."], ["Hemos visitada el museo.", "Hemos visitado el museo."]]) },
    { t: "Noen verb oversettes ulikt i de to tidene:", f: tab([["Verb", "<imperfecto>", "<indefinido>"], ["<saber>", "<sabía> = visste", "<supe> = fikk vite"], ["<conocer>", "<conocía> = kjente", "<conocí> = ble kjent med"], ["<querer>", "<no quería> = ville ikke", "<no quise> = nektet"]]) }
  ],
  oppgave: grader([[B.fyll(FOB), FOF, B.fyll(FOB), FOT, av(FOX)], [B.fyll(FOB), FOF, av(FOX), FOT, B.velg(FOB)], [B.fylle(FOB), av(FOX), B.skriv(FOB, "fortid"), FOO.bygg, FOT, FOF], [B.skriv(FOB, "fortid"), av(FOX), B.rett(FOB), FOO.skriv, FOT, FOF], [B.fylle(FOB, 4), FOO.skriv, B.skriv(FOB, "fortid"), av(FOX), B.rett(FOB), FOT]]),
  rask: B.rask(FOB) });

/* ---------- Småordene: pronomen, gustar-verbene, por og para ---------- */
const RSM = {
  lo: "<Lo, la, los, las> står i stedet for tingen eller personen handlingen går rett på: den, det, dem.",
  lodet: "<Lo> kan også vise til en hel tanke, som norsk «det»: <Lo sé. No lo entiendo.>",
  le: "<Le> (entall) og <les> (flertall) = **til** eller **for** ham, henne, dem. De brukes med <dar, decir, contar, preguntar, escribir, prestar>.",
  dobbelt: "Spansk nevner ofte personen to ganger: <Le he dicho a Marta que …>. <Le> må være med selv om <a Marta> står der.",
  gus: "Ved <gustar, encantar, interesar, importar, molestar, faltar, apetecer> følger verbet **tingen**, og personen står som <me, te, le, nos, os, les>.",
  a: "Når personen har et navn, står det <a> foran, og <le> eller <les> må være med: <A Jonas le duele …>",
  plass: "Pronomenet står foran det bøyde verbet, også foran <he, has, ha>: <No la he visto.>",
  hale: "Pronomenet kan henge bakpå infinitiv: <Voy a llamarla> = <La voy a llamar>.",
  prep: "Etter en preposisjon brukes <mí, ti, él, ella, nosotros …>. Med <con> blir det <conmigo> og <contigo>.",
  para: "<Para> peker framover: mål, hensikt (for å), mottaker, frist.",
  por: "<Por> peker bakover eller gjennom: årsak, vei, pris, bytte, hvor ofte, middel.",
  persa: "Når det direkte objektet er en bestemt person, settes <a> foran: <Busco a mi hermana>, men <Busco mi móvil>."
};
const SMB = bank(`¿La cuenta? Ya [la|lo|le] he pagado yo. | Regningen? Den har jeg alt betalt. | lo |
A mi hermano [le|lo|se] gustan las motos viejas. | Broren min liker gamle motorsykler. | a |
Este mensaje es para [ti|tú|te]. | Denne meldingen er til deg. | prep |
¿Las gafas de sol? [Las|Les|Los] tienes en la cabeza. | Solbrillene? Du har dem på hodet. | lo |
Trabajo los sábados [para|por] pagar el carné de conducir. | Jeg jobber på lørdager for å betale førerkortet. | para |
Me [molesta|molestan|molesto] la luz. ¿Puedo cerrar la cortina? | Lyset plager meg. Kan jeg trekke for gardinen? | gus | molestar
¿Vienes [conmigo|con mí|con yo] al dentista? | Blir du med meg til tannlegen? | prep |
¿Cuándo es la entrega? No [lo|la|le] sé. | Når er innleveringen? Jeg vet det ikke. | lodet |
Gracias [por|para] esperarme. | Takk for at du ventet på meg. | por |
No nos [importa|importan|importamos] esperar un poco. | Vi har ikke noe imot å vente litt. | gus | importar
El trabajo es [para|por] el jueves, así que hay tiempo. | Oppgaven skal leveres til torsdag, så vi har tid. | para |
He llamado [a|–|para] mi abuela, pero no contesta. | Jeg har ringt bestemor, men hun svarer ikke. | persa |
¿El paquete? El cartero [lo|le|se] dejó en la puerta. | Pakken? Postbudet satte den igjen ved døra. | lo |
A mis compañeros [les|los|se] faltan dos puntos para aprobar. | Klassekameratene mine mangler to poeng på å bestå. | a |
Viajamos en tren [por|para] toda la costa. | Vi reiste med tog langs hele kysten. | por |
¿Me [dejas|dejo|dejar] tu cargador un momento? | Kan jeg låne laderen din et øyeblikk? | le | dejar | prestas / dejás / prestás
¿[Os|Vosotros|Se] apetece una pizza, chicos? —A mí sí. | Har dere lyst på pizza, folkens? – Ja, det har jeg. | gus |
Vendí la guitarra [por|para] ochenta euros. | Jeg solgte gitaren for åtti euro. | por |
Me [faltan|falta|falto] tres páginas para terminar el libro. | Jeg har tre sider igjen av boka. | gus | faltar | quedan
[Le|La|Lo] he contado a Irene lo de la fiesta. | Jeg har fortalt Irene om det med festen. | dobbelt |
A mí no me [importan|importa|importo] las notas, pero a mis padres sí. | Karakterene betyr ikke noe for meg, men det gjør de for foreldrene mine. | gus | importar | interesan
Este champú es [para|por] pelo seco. | Denne sjampoen er for tørt hår. | para |
¿La serie nueva? No [la he|he la|le he] visto todavía. | Den nye serien? Den har jeg ikke sett ennå. | plass |
Entrenamos tres veces [por|para] semana. | Vi trener tre ganger i uka. | por |
¿El formulario? Tienes que [firmarlo|firmarla|lo firmar] antes del viernes. | Skjemaet? Du må skrive under på det før fredag. | hale |
A Jonas le [duelen|duele|duelo] las muelas desde ayer. | Jonas har hatt tannpine siden i går. | gus | doler
Cancelaron el partido [por|para] la tormenta. | De avlyste kampen på grunn av uværet. | por |
Estoy buscando [a|–|por] la profesora de guardia. | Jeg ser etter læreren som har vakt. | persa |
¿Los resultados? Nos [los|les|las] mandan mañana. | Resultatene? Dem sender de oss i morgen. | lo |
No [me lo|lo me|me le] creo. ¿De verdad? | Det tror jeg ikke på. Er det sant? | lodet |
[Les|Los|Le] pregunté a los vecinos, pero nadie vio nada. | Jeg spurte naboene, men ingen så noe. | dobbelt |
Necesito un traductor [para|por] entender este contrato. | Jeg trenger en oversetter for å forstå denne kontrakten. | para |
Lo hice [por|para] ti, porque te quiero ayudar. | Jeg gjorde det for din skyld, fordi jeg vil hjelpe deg. | por |
¿Por qué [te|tú|se] interesa tanto la mecánica? | Hvorfor er du så interessert i mekanikk? | gus |
Si ves a Marta, [dale|dala|le da] las gracias. | Hvis du ser Marta, så takk henne. | leimp |
Entre [tú y yo|ti y mí|te y me], la película era malísima. | Mellom oss to: Filmen var elendig. | entre |
[Para|Por] ser su primer concierto, tocaron muy bien. | Til å være den første konserten deres spilte de veldig bra. | paraS |
Pasamos [por|para] Zaragoza, pero no paramos. | Vi kjørte gjennom Zaragoza, men stoppet ikke. | por |
A nadie le [gustan|gusta|gustamos] las reuniones de dos horas. | Ingen liker møter på to timer. | gus | gustar
¿Las entradas? [Las van a|Van las a|Les van a] mirar en la puerta. | Billettene? De kommer til å se på dem i døra. | hale |`,
  { ...RSM, leimp: "<Dar las gracias a alguien> = takke noen. Til henne: <le>. I en oppfordring henger det bakpå: <dale>.", entre: "<Entre> er et unntak: Etter det brukes <yo> og <tú>, ikke <mí> og <ti>.", paraS: "<Para ser …> = til å være …: noe som er overraskende når man sammenlikner." }, "Finn verbet først. Går handlingen rett på noe, går den til noen, eller er det noe noen liker?");
const SMO = OV(obank(`Jeg kan ikke finne den. (nøkkelen: <la llave>) | (Yo) no la encuentro. = (Yo) no puedo encontrarla. = (Yo) no la puedo encontrar. | lo/le
Irene liker ikke å tape. | A Irene no le gusta perder. | la/gustan
Takk for middagen. | Gracias por la cena. = Muchas gracias por la cena. | para/de
Vi trenger fem euro til. (bruk <faltar>) | Nos faltan cinco euros. = Nos faltan cinco euros más. = Nos faltan otros cinco euros. | falta/faltamos || Det som mangler, er flertall: <faltan>.
Har du lyst på en is? (bruk <apetecer>) | ¿Te apetece un helado? = ¿Te apetece tomar un helado? = ¿Te apetece comer un helado? | apeteces/tú
Jeg studerer for å bli lege. | (Yo) estudio para ser [médico/médica]. = (Yo) estudio para [hacerme/convertirme en] [médico/médica]. = (Yo) estudio para ser [doctor/doctora]. = (Yo) estudio para [médico/médica]. | por/soy
Hun har gitt dem en nøkkel. (til besteforeldrene) | (Ella) les ha dado una llave. = (Ella) les dio una llave. = (Ella) les ha dado una llave a los abuelos. | los/le
Jeg vil reise med deg. | (Yo) quiero viajar contigo. = (Yo) quiero ir contigo. = (Yo) quiero irme contigo. | con/ti
Plager musikken dere? | ¿Os molesta la música? = ¿Les molesta la música? = ¿La música os molesta? = ¿La música les molesta? | molestan/vosotros
Kampen ble avlyst på grunn av regnet. (begynn med <Cancelaron>) | Cancelaron el partido por la lluvia. = Cancelaron el partido a causa de la lluvia. = Cancelaron el partido debido a la lluvia. | para/llueve
Jeg skal hjelpe ham i morgen. | (Yo) [lo/le] voy a ayudar mañana. = (Yo) voy a [ayudarlo/ayudarle] mañana. = (Yo) [lo/le] ayudo mañana. = (Yo) [lo/le] ayudaré mañana. = Mañana [lo/le] voy a ayudar. = Mañana voy a [ayudarlo/ayudarle]. | la/él || Om en mann sier mange i Spania <le ayudo>. <Lo ayudo> er riktig overalt.
Jeg kjøpte den for tretti euro. (jakka: <la chaqueta>) | (Yo) la compré por treinta euros. = (Yo) la he comprado por treinta euros. | para/lo
Foreldrene mine er ikke interessert i fotball. | A mis padres no les interesa el fútbol. = Mis padres no están interesados en el fútbol. = A mis padres no les interesa nada el fútbol. = El fútbol no les interesa a mis padres. | los/interesan
Ser du etter noen? | ¿Buscas a alguien? = ¿Estás buscando a alguien? = ¿Busca a alguien? | algo/para || Når objektet er en person, må <a> være med.`));
const SMS = samtaler(`@ Irene og tvillingbroren har bursdag i dag.
Irene: ¿Y el regalo de mi hermano?
Tú: …
= Lo tengo en la mochila. Es para los dos. | La tengo en la mochila. Es por los dos. | Le tengo en la mochila. Es para los dos. || <El regalo> → <lo>. Det er **til** noen: <para>.
@ Dere planlegger fredagskvelden.
Amina: ¿A vosotros os apetece cocinar?
Tú: …
= A mí sí, pero a Jonas no le apetece nada. | Yo sí apetezco, pero Jonas no apetece nada. | A mí sí, pero Jonas no se apetece nada. || <Apetecer> virker som <gustar>: <me apetece, le apetece>.
@ Vertsfamilien spør om skolen.
Rosa: ¿Qué es lo que más te gusta del instituto?
Tú: …
= Me gustan los descansos. Y también la clase de Arte. | Gusto los descansos. Y también la clase de Arte. | Me gusto los descansos, y me gusto la clase de Arte. || Det du liker, er flertall: <me gustan los descansos>.
@ I en butikk.
Dependiente: ¿Buscas algo para ti?
Tú: …
= No, es para mi madre. Le gustan los colores claros. | No, es por mi madre. Le gusta los colores claros. | No, busco a una camiseta para mi madre, clara. || Til moren: <para>. Foran ting står det ikke <a>.
@ Noen har lånt notatene dine.
Hugo: Oye, ¿me dejas los apuntes de Historia?
Tú: …
= Los tiene Marta. Pregúntale a ella. | Las tiene Marta. Pregúntala a ella. | Lo tiene Marta. Pregunta ella. || <Los apuntes> → <los>. Spørre **til** noen: <preguntarle>.
@ En kollega på kafeen lurer.
Sonia: ¿Por qué te vas ya? Son las siete.
Tú: …
= Porque a las ocho tengo clase de guitarra. | Para que a las ocho tengo clase de guitarra. | Por a las ocho tengo clase de guitarra. || <¿Por qué?> → <Porque> + setning.
@ Du snakker med en klassekamerat om en lærer.
Diego: ¿Le has dicho a la profe que faltas mañana?
Tú: …
= Sí, le he escrito un correo esta mañana. | Sí, la he escrito un correo esta mañana. | Sí, he le escrito un correo esta mañana. || Skrive **til** noen: <le>. Plassen er foran <he>.
@ Dere ser på gamle bilder.
Thiago: Mirá, ¿esta sos vos?
Tú: …
= Sí, pero no me gusta nada esa foto. Bórrala. | Sí, pero no me gusto nada esa foto. Bórralo. | Sí, pero yo no gusta nada esa foto. La borra. || <La foto> er hunkjønn: <la>. I en oppfordring henger det bakpå: <bórrala>.`);
const SMG = GR(gruppebank(`para | un regalo ____ mi prima ; ____ aprobar hay que estudiar ; los deberes ____ el martes ; crema ____ las manos ; estudiar ____ enfermera ; ____ mí, es injusto || Mottaker, hensikt, frist, bruk, mål og mening.
por | gracias ____ venir ; trabajar ____ la noche ; ____ miedo ; dos veces ____ mes ; ____ diez euros ; un paseo ____ el puerto || Takk, del av dagen, årsak, hvor ofte, pris og sted man går omkring.`), { sorter: "Hva mangler: <por> eller <para>?", hvilke: "Hvor passer **<#>**?" }, "Peker det framover mot et mål, eller bakover mot en grunn?");
const SMV = GR(gruppebank(`gusta | el silencio ; cocinar ; la montaña ; leer en el tren ; tu idea ; el café solo || Én ting eller et verb i infinitiv: entall.
gustan | los lunes ; las series cortas ; tus zapatillas ; los perros ; las aceitunas ; los idiomas || Flere ting: flertall.`), { sorter: "<Me ____>: Hva skal stå foran disse?", hvilke: "**<Me #>** … Hva passer etterpå?" }, "Se på det man liker, ikke på den som liker det.");
const SMX = spm(`G Fyll ut samtalen. | —¿Has visto a Irene?¶—Sí, [la|le|lo] vi ayer. [Le|La|Lo] di tu número.¶—¿Y [te|tú|se] dijo algo? || Jeg så henne: <la>. Jeg ga til henne: <le>. Sa hun til deg: <te>.
G Fyll ut samtalen. | —¿Este pastel es [para|por] nosotros?¶—Sí, [por|para] la ayuda con la mudanza.¶—¡Pues [nos|nosotros|os] encanta el chocolate! || Mottaker: <para>. Grunn: <por>. Vi elsker: <nos encanta>.
G Fyll ut samtalen. | —A mí me [interesan|interesa] mucho los volcanes.¶—Pues a mi tío también. [Los|Les|Lo] estudia en Canarias.¶—¿De verdad? ¿[Me|Mí|Yo] das su correo? || Vulkanene er flertall: <interesan>, <los>. Gi **meg**: <me>.
G Fyll ut meldingen. | Hola, Rosa: He dejado la llave debajo de la planta. [La|Lo|Le] necesitas [para|por] abrir el garaje. Dile a Carlos que [le|lo|se] escribo luego. || <La llave> → <la>. For å åpne: <para>. Jeg skriver **til** ham: <le escribo>.
G Fyll ut meldingen. | Chicos, el autobús no pasa [por|para] aquí hoy. [Nos|Nosotros|Os] vemos en la plaza. ¿A alguien [le|lo|se] sobra un billete? || Kjører ikke **forbi** her: <por>. Vi treffes: <nos vemos>. Har noen til overs: <le sobra>.
G Fyll ut teksten. | A mi abuelo no [le|lo|se] gusta hablar [por|para] teléfono. Prefiere escribir cartas. Yo [las|les|los] guardo todas en una caja. || <A mi abuelo … le>. På telefon: <por teléfono>. <Las cartas> → <las>.
G Fyll ut teksten. | En el taller [nos|nosotros|os] faltan manos. Por eso mi jefa busca dos aprendices. [Les|Los|Las] paga bien y [los|les|se] trata con respeto. || <Nos faltan manos> = vi mangler folk. Betale **til** noen: <les>. Behandle noen: <los>. <Un aprendiz> = en lærling.
v <Les dejé el coche.> Hva betyr det? | Jeg lånte bort bilen til dem. | De lånte meg bilen. | Jeg forlot dem i bilen. | Bilen ble ødelagt av dem. || <Les> = til dem. <Dejar> = låne bort, her.
v <Me cae bien tu hermana.> Hva betyr det? | Jeg liker søsteren din. | Søsteren din falt på meg. | Søsteren din liker meg. | Jeg ligner på søsteren din. || <Caer bien> virker som <gustar>: Søsteren er den som blir likt.
v <No te lo pierdas>, sier noen om en konsert. Hva er <lo>? | Konserten | Den som snakker | Billettkøen | En venn || <Lo> viser til det de snakker om: Ikke gå glipp av den.
v <Lo hace por dinero> og <Lo hace para ganar dinero>. Hva er forskjellen? | Ingen stor forskjell: årsak i den første, mål i den andre | Den første er nektende | Den første betyr at hun betaler | Bare den første er riktig || Samme situasjon kan ofte ses fra begge sider.
v En i Madrid sier om sjefen sin: <Le veo todos los días.> Hva har skjedd? | Det er vanlig i Spania å bruke <le> om en mann. | Hun ser noe **til** sjefen. | Hun snakker om en kvinne. | Det er en skrivefeil. || <Lo veo> er riktig overalt. <Le veo> om en mann er godtatt i Spania.
V Hvilken setning er riktig? | A Marta le preocupa el futuro. | Marta le preocupa el futuro. | A Marta la preocupa el futuro a ella. | A Marta preocupa el futuro. || <A> + person og <le> foran verbet.
V ¿Qué pregunta es correcta? | ¿A ti te importan las marcas? | ¿Tú te importas las marcas? | ¿A ti importa las marcas? | ¿Te importa las marcas? || Merkene er flertall: <importan>. <A ti> kan brukes i tillegg til <te>, men ikke i stedet for det.
F Hvilke setninger er riktige? | Voy a llamarlo. ; Lo voy a llamar. ; No lo voy a llamar. | Voy lo a llamar. ; Voy a lo llamar. || Helt foran eller helt bak, aldri inni.
F Hvilke setninger er riktige? | Busco a mi perro. ; Busco un piso barato. ; Busco a Carlos. | Busco a las llaves. ; Busco mi hermana. || <A> foran bestemte personer, og gjerne foran kjæledyr. Ikke foran ting.
M Trykk på setningen som er feil. | Me lo dijo ayer. / Te la presento. / Le vi la película. / Nos las trajo Paula. | 2 || En film ser man rett på: <Vi la película.>
M Trykk på setningen som er feil. | Me encantan los mapas. / Os falta experiencia. / Le duele los pies. / No me importa. | 2 || Føttene er flertall: <Le duelen los pies.>
M Trykk på setningen som er feil. | Salgo para Bilbao mañana. / Paseamos por el centro. / Estudio por ser piloto. / Lo mandé por correo. | 2 || Hensikt: <Estudio para ser piloto.>
M Trykk på setningen som er feil. | Ven conmigo. / Hablo con ella. / Es para mí. / Sin tú no voy. | 3 || Etter <sin>: <Sin ti no voy.>
T Skriv svaret ferdig med ett ord: <¿Conoces a mis tías? —No, no ____ conozco.> | las || <Mis tías> → <las>.
T Skriv svaret ferdig med ett ord: <¿Qué le has regalado a tu abuela? —____ he regalado un libro.> | Le || Til henne: <le>.
T Skriv ordet som mangler: <Estamos muy preocupados ____ el examen.> (bekymret for) | por / con || <Preocupado por> = bekymret for. Det er grunnen.
T Skriv ordet som mangler: <¿____ cuándo necesitas el libro?> (til når) | Para || Frist: <para>.
P Jeg har vasket noe. Hva da? Se på pronomenet. | <Las he lavado.> = koppene / <Lo he lavado.> = bilen / <Los he lavado.> = tallerkenene / <La he lavado.> = skjorta || <Las tazas, el coche, los platos, la camisa.>
R Fra spørsmål til svar: Sett samtalen i rekkefølge. | —¿A quién le has dejado la tienda de campaña? / —Se la ha llevado mi primo. / —¿Y la va a devolver pronto? / —Para el viernes, me ha dicho. || Hvem, så teltet (<la>), så når.`);
ferd({ id: "es11-smaord", kap: "Inn igjen i spansken", navn: "Småordene", ikon: "lo le", om: "Lo, la, le og me, verbene som virker som gustar, og por og para.",
  forklar: () => [
    { t: "To rekker med småord. Den ene er for det handlingen går **rett på**, den andre for den noe går **til**:", f: tab([["", "rett på", "til"], ["meg, deg", "<me, te>", "<me, te>"], ["ham, den, det", "**<lo>**", "**<le>**"], ["henne, den", "**<la>**", "**<le>**"], ["oss, dere", "<nos, os>", "<nos, os>"], ["dem", "**<los, las>**", "**<les>**"]]) },
    { t: "De står foran det bøyde verbet, eller henger bakpå en infinitiv:", f: linjer([["¿A Irene?", ["La", "rod", "henne"], "vi ayer", "y", ["le", "gronn", "til henne"], "di tu número."], ["Voy a", ["llamarla", "rod"], "."]]) },
    { t: "<Gustar> har en stor familie: <encantar, interesar, importar, molestar, doler, faltar, apetecer>. Verbet følger **tingen**, ikke personen:", f: tab([["", "én ting, eller å gjøre noe", "flere ting"], ["<me>", "<me importa la nota>", "<me importan las notas>"], ["<le>", "<le duele la espalda>", "<le duelen los pies>"], ["<nos>", "<nos falta un euro>", "<nos faltan cinco>"]]) },
    { t: "Når objektet er en bestemt person, må du ha <a> foran. Det finnes ikke på norsk, og derfor glemmer mange det.", f: feilrett([["Busco mi hermana.", "Busco a mi hermana."], ["He visto Jonas.", "He visto a Jonas."]]) },
    { t: "<Para> ser framover, <por> ser bakover eller gjennom:", f: spalter([["para →", "bla", ["<para ti> til deg", "<para el lunes> til mandag", "<para aprender> for å lære"]], ["← por", "oransje", ["<por la lluvia> på grunn av", "<por el parque> gjennom", "<por diez euros> for (pris)"]]]) }
  ],
  oppgave: grader([[B.fyll(SMB), SMG.sorter(2, 3), SMV.sorter(2, 3), replikk(SMS), B.fyll(SMB)], [B.fyll(SMB), SMV.hvilke, SMG.sorter(2, 4), av(SMX), replikk(SMS)], [B.fyll(SMB), SMG.hvilke, av(SMX), SMO.bygg, B.velg(SMB), B.fylle(SMB)], [av(SMX), B.skriv(SMB), SMO.skriv, B.rett(SMB), replikk(SMS)], [B.rett(SMB), SMO.skriv, av(SMX), B.fylle(SMB, 4), B.flere(SMB)]]),
  rask: B.rask(SMB) });

/* ---------- Uttale ---------- */
const STAV = L(`ju-ven-'tud | ungdom
re-'loj | klokke
'mó-vil | mobil
'cá-ma-ra | kamera
op-'ción | valg
in-'glés | engelsk
di-'bu-jo | tegning
'lás-ti-ma | synd
so-cie-'dad | samfunn
'dé-bil | svak
pa-'re-des | vegger
i-'ma-gen | bilde
'plás-ti-co | plast
di-rec-'tor | rektor
op-'cio-nes | valg (flertall)
'ár-bi-tro | dommer
fe-'li-ces | glade
e-ner-'gí-a | energi
'lá-piz | blyant
i-'má-ge-nes | bilder
'é-xi-to | suksess
pa-na-de-'rí-a | bakeri
cor-'tés | høflig
'lá-pi-ces | blyanter
ca-'rác-ter | personlighet
'llá-ma-me | ring meg
es-tu-'diáis | dere studerer
te-o-'rí-a | teori
le-'ván-ta-te | stå opp
ca-rac-'te-res | personligheter
a-e-ro-'puer-to | flyplass
'lí-qui-do | væske
es-cu-cha-'ré | jeg skal lytte
es-'crí-be-lo | skriv det
'ú-til | nyttig
cons-truc-'ción | bygging
cons-truc-'cio-nes | bygninger
vo-lun-'tad | vilje
vi-vi-'rás | du skal bo
'pró-xi-mos | neste (flertall)`).map(x => { const [s, nb] = del(x), st = s.replace("'", "").split("-"), i = s.split("-").findIndex(y => y[0] === "'"), ord = st.join(""); return { st, i, ord, nb, bak: st.length - 1 - i, aks: /[áéíóú]/.test(ord), vok: /[aeiouáéíóúns]$/.test(ord) }; });
const uten = s => s.replace(/[áéíóú]/g, c => "aeiou"["áéíóú".indexOf(c)]), STOR = (x, i) => x.st.map((s, j) => j === i ? s.toUpperCase() : s).join(""), medAks = s => { const n = /[ei]o|[iu][aeo]/.exec(s), p = n ? n.index + 1 : s.search(/[aeiou]/); return p < 0 ? s : s.slice(0, p) + "áéíóú"["aeiou".indexOf(s[p])] + s.slice(p + 1); };
const trykkR = x => { if (x.bak > 1) return "Trykket ligger på tredje siste stavelse. Da er det **alltid** aksent."; const normal = x.bak === (x.vok ? 1 : 0), slutt = `Ordet slutter på ${x.vok ? "vokal, <n> eller <s>, så trykket hører hjemme på **nest siste** stavelse" : "en annen konsonant enn <n> og <s>, så trykket hører hjemme på **siste** stavelse"}.`; return normal && x.aks ? "Aksenten viser at <í> og vokalen ved siden av er **to** stavelser. Uten den ville de glidd sammen til én." : normal ? slutt + " Det gjør det her, så ordet trenger ingen aksent." : slutt + ` Her ligger det på <${x.st[x.i]}>, altså mot regelen, og da må det merkes.`; };
const TR = {
  trykk: (r, n) => { const x = r.av(vindu(STAV, n, 24).filter(y => y.st.length > 2)); return V(`Hvor ligger trykket i <${x.ord}> (${x.nb})? Stavelsen med trykk står med store bokstaver.`, STOR(x, x.i), x.st.map((_, i) => i).filter(i => i !== x.i).map(i => STOR(x, i)), [{ t: `<${STOR(x, x.i)}>` }, { t: trykkR(x) }], { ...ES, hint: "Er det aksent, er svaret gitt. Ellers: Se på den siste bokstaven i ordet." }); },
  stav: (r, n) => { const x = r.av(vindu(STAV, n, 18).filter(y => y.ord.length > 4)), u = x.st.map(uten), alt = [u.join(""), ...u.map((_, i) => u.map((s, j) => j === i ? medAks(s) : s).join(""))].filter(y => y !== x.ord); return V(`Trykket ligger på stavelsen med store bokstaver: <${u.map((s, j) => j === x.i ? s.toUpperCase() : s).join("-")}> (${x.nb}). Hvordan skrives ordet?`, x.ord, r.trekk([...new Set(alt)], 3), [{ t: `<${x.ord}>` }, { t: trykkR(x) }], { ...ES, hint: "Følger trykket regelen, er det ingen aksent." }); },
  skriv: (r, n) => { const x = r.av(vindu(STAV, n, 18)), u = x.st.map(uten); return TE(`Trykket ligger på stavelsen med store bokstaver: <${u.map((s, j) => j === x.i ? s.toUpperCase() : s).join("-")}> (${x.nb}). Skriv ordet riktig, med aksent hvis det trengs.`, x.ord, [{ t: `<${x.ord}>` }, { t: trykkR(x) }], { ...ES, aksent: true, hint: "Slutter det på vokal, <n> eller <s>? Da er nest siste stavelse det normale." }); },
  sorter: (r, n) => { const g = [["siste stavelse", 0], ["nest siste", 1], ["tredje siste", 2]].slice(0, n > 1 ? 3 : 2), v = r.bland(g.flatMap(([, b], i) => r.trekk(STAV.filter(x => x.bak === b), n > 1 ? 2 : 3).map(x => [x, i]))); return SO("Hvor ligger trykket?", g.map(x => x[0]), v.map(([x, i]) => [x.ord, i]), v.map(([x]) => ({ t: `<${STOR(x, x.i)}>: ${x.nb}` })), { ...ES, hint: "Aksenten viser trykket når den er der. Ellers bestemmer den siste bokstaven." }); }
};
// Ord som glir sammen: «frasen | slik det lyder | feil | feil || på norsk og hvorfor». Trykket står med store bokstaver, · er en pause
const KV = "Konsonanten til slutt hopper over til neste ord når det begynner på vokal. Stum <h> hindrer det ikke.", VV = "To vokaler ved siden av hverandre glir sammen til én stavelse, også på tvers av ord.", LV = "To like vokaler etter hverandre blir til én.";
const LENK = L(`los amigos | lo-sa-MI-gos | los · a-MI-gos | lo-sam-I-gos || vennene. ${KV}
un hombre | u-NOM-bre | un · HOM-bre | un-hom-BRE || en mann. ${KV}
mis hijos | mi-SI-jos | mis · HI-jos | mi-sij-OS || barna mine. ${KV}
en España | e-nes-PA-ña | en · es-PA-ña | en-es-pa-ÑA || i Spania. ${KV}
el agua | e-LA-gua | el · A-gua | e-la-GUA || vannet. ${KV}
con él | co-NÉL | con · ÉL | CON-el || med ham. ${KV}
sus ojos | su-SO-jos | sus · O-jos | su-so-JOS || øynene hennes. ${KV}
mi hermana | mier-MA-na | mi · her-MA-na | mi-her-ma-NA || søsteren min. ${VV}
la escuela | laes-CUE-la | la · es-CUE-la | la-es-cue-LA || skolen. ${VV}
¿Cómo está? | CÓ-moes-TÁ | CÓ-mo · es-TÁ | co-MÓ-es-ta || Hvordan går det? ${VV}
todo esto | TO-DOES-to | TO-do · ES-to | to-DO-es-TO || alt dette. ${VV}
es otro día | e-SO-tro-DÍ-a | es · O-tro · DÍ-a | e-so-TRO-di-A || det er en annen dag. ${KV}
las otras islas | la-SO-tra-SIS-las | las · O-tras · IS-las | la-so-TRAS-is-LAS || de andre øyene. ${KV}
voy a hablar | VO-ya-BLAR | VOY · a · ha-BLAR | vo-YA-ha-blar || jeg skal snakke. ${LV}
va a entrar | VAEN-TRAR | VA · a · en-TRAR | va-a-EN-trar || hun skal gå inn. ${VV}
lo olvidé | lol-vi-DÉ | lo · ol-vi-DÉ | lo-ol-VI-de || jeg glemte det. ${LV}
treinta y ocho | TREIN-tai-O-cho | TREIN-ta · y · O-cho | trein-TA-yo-CHO || trettiåtte. ${VV}
de Europa | deu-RO-pa | de · eu-RO-pa | de-E-u-ro-PA || fra Europa. ${VV}
hace años | A-CEA-ños | HA-ce · A-ños | ha-CE-a-ÑOS || for mange år siden. ${VV}
no había nadie | noa-BÍ-a-NA-die | no · ha-BÍ-a · NA-die | no-HA-bi-A-na-DIE || det var ingen der. ${VV}
este año | ES-TEA-ño | ES-te · A-ño | es-TE-a-ÑO || i år. ${VV}
hablan inglés | A-bla-nin-GLÉS | HA-blan · in-GLÉS | ha-BLAN-IN-gles || de snakker engelsk. ${KV}`).map(x => { const [a, h] = del(x, "||"), [f, riktig, ...feil] = del(a); return { f, riktig, feil, h }; });
const LE = {
  lyd: (r, n) => { const x = r.av(vindu(LENK, n, 12)); return V(`Hvordan lyder <${x.f}> i vanlig fart? Trykket står med store bokstaver, og · er en liten pause.`, x.riktig, x.feil, [{ t: `<${x.f}>: ${x.riktig}` }, { t: x.h.replace(/^./, c => c.toUpperCase()) }], { ...hor(x.f, "Uten lyd: Si det fort, uten å stoppe mellom ordene."), hint: "Det er ingen pauser mellom ordene i vanlig tale, og trykket ligger der det pleier." }); },
  ord: (r, n) => { const x = r.av(vindu(LENK, n, 12)); return V(`Slik lyder det i vanlig fart: **${x.riktig}**. Hvilke ord er det?`, x.f, andre(r, LENK.map(y => y.f), x.f), [{ t: `<${x.f}>` }, { t: x.h.replace(/^./, c => c.toUpperCase()) }], { ...ES, hint: "Si det høyt flere ganger, og finn så skillet mellom ordene." }); },
  par: (r, n) => { const v = r.trekk(vindu(LENK, n, 12), n > 2 ? 5 : 4); return PA("Koble ordene til det du hører i vanlig fart.", v.map(x => [`<${x.f}>`, x.riktig]), v.map(x => ({ t: `<${x.f}>: ${x.riktig}` })), { hint: "Siste lyd i det ene ordet og første lyd i det neste hører sammen." }); }
};
const MINP = L(`caza | jakt | casa | hus | I Spania skiller th-lyden i <z> ordene. I Latin-Amerika lyder de helt likt.
enseño | jeg underviser | enseñó | hun underviste | Lytt etter hvilken stavelse som har trykk.
ahora | nå | ahorra | hun sparer | Den rullede <rr> skiller ordene.
cero | null | cerro | ås | Den rullede <rr> skiller ordene.
canto | jeg synger | cantó | hun sang | Lytt etter hvilken stavelse som har trykk.
modo | måte | mudo | stum | <O> og <u> er to helt ulike lyder på spansk. Norsk o ligger farlig nær spansk <u>.
peso | vekt | piso | leilighet | <E> og <i> er klart forskjellige, også uten trykk.
cuatro | fire | cuadro | maleri | <T> og <d>: <T> er uten pust på spansk, og derfor kan de ligne.
uña | negl | una | en, ei | <Ñ> er en egen lyd, omtrent som «nj».
llega | hun kommer | llegar | å komme | Den korte <r> til slutt forteller at det er infinitiv.
rato | stund | dato | opplysning | <R> først i et ord er rullet.
esta | denne | está | er | Lytt etter hvilken stavelse som har trykk.
foro | forum | forro | fôr i klær | Den rullede <rr> skiller ordene.
bota | støvel | vota | hun stemmer | Disse to lyder **helt likt**: <b> og <v> er samme lyd.`).map(x => del(x));
const minpar = (r, n) => { const [a, an, b, bn, h] = r.av(vindu(MINP.slice(1, 13), n, 9)), s = r.sjanse(.5); const [x, xn, y, yn] = s ? [a, an, b, bn] : [b, bn, a, an]; return V(`Hør ordet: Er det <${[x, y].sort().join("> eller <")}>? Velg betydningen.`, xn, [yn, ...andre(r, MINP.flatMap(z => [z[1], z[3]]), [an, bn], n > 2 ? 2 : 1)], [{ t: `<${x}> = ${xn}. <${y}> = ${yn}.` }, { t: h }], { ...hor(x), hint: "Hør det flere ganger, og si begge ordene høyt selv." }); };
const UTB = GR(gruppebank(`stiger | ¿Vienes mañana? ; ¿Tienes frío? ; ¿Es tu hermana? ; ¿Puedo entrar? ; Te gusta, ¿no? ; ¿Ya has comido? ; ¿Hay leche? ; ¿Estás bien? || Spørsmål man kan svare ja eller nei på, går opp til slutt.
faller | ¿Dónde vives? ; Vienes mañana. ; ¿Cuándo llega el tren? ; No tengo frío. ; ¿Qué quieres? ; ¡Qué calor! ; ¿Quién ha llamado? ; Es mi hermana. || Utsagn, utrop og spørsmål med spørreord går ned til slutt.`), { sorter: "Hva gjør stemmen til slutt, i Madrid og mange andre steder?", hvilke: "Der stemmen **#** til slutt: Hvilke setninger er det?" }, "Kan man svare bare ja eller nei? Da stiger stemmen som regel.");
const UTL = GR(gruppebank(`samme lyd i Lima og Madrid | <bello> og <vello> ; <hola> og <ola> ; <hecho> og <echo> ; <vaca> og <baca> ; <ojear> og <hojear> ; <haya> og <halla> || <B> og <v> er samme lyd, og <h> er stum. De fleste sier også <y> og <ll> likt.
samme lyd i Lima, men ikke i Madrid | <casa> og <caza> ; <ves> og <vez> ; <coser> og <cocer> ; <tasa> og <taza> ; <abrasar> og <abrazar> ; <siervo> og <ciervo> || I Lima er <s, z> og <c> foran <e> og <i> samme lyd. I Madrid er <z> og <c> en th-lyd.`), { sorter: "Hvilke ordpar lyder likt? Sorter.", hvilke: "Ordpar som har **#**: Hvilke?" }, "Er forskjellen mellom <s> og <z/c>, eller mellom <b/v>, <h> og <y/ll>?", true);
const UTX = spm(`v Norske elever sier ofte <mucho> nesten som «mutsjo». Hva er feil? | Spansk <u> er som norsk «o» i «sol», og <o> er som «å» | <Ch> skal være stum | Trykket skal ligge på siste stavelse | <M> uttales som <n> || <Mucho> blir «MOtsjå» med norske bokstaver.
v Hvordan uttales <d> i <dedo> (finger)? | Den første hardt, den andre mykt, omtrent som th i engelsk «this» | Begge hardt, som i norsk «dag» | Den første er stum, den andre er hard | Begge som norsk t || Mellom to vokaler blir <b, d> og <g> myke på spansk.
v Hva skjer med lengden på vokalene i <casa> og <banana>? | Alle er omtrent like korte | Den første er alltid lang | Den siste er lang | De med trykk blir dobbelt så lange || Norsk har lang og kort vokal («tak» og «takk»). Spansk har det ikke.
v Hvorfor skrives det <guitarra> og <guerra> med u? | U-en viser at g-en er hard | U-en uttales som norsk u | Det er en gammel skrivefeil | U-en viser hvor trykket ligger || Uten <u> ville <gi> og <ge> hatt j-lyd, som i <gente>.
v Hvordan sies <vergüenza>? | <U> høres, på grunn av prikkene | <U> er stum, som i <guerra> | <Ü> uttales som norsk y | <G> er stum || Prikkene over u-en betyr: Denne skal høres.
v En fra Buenos Aires sier <lluvia> og <yo>. Hvordan lyder begynnelsen? | Omtrent som «sj» | Som norsk «l» | Som norsk «g» | Den er stum || Det er vanlig rundt Río de la Plata, i Argentina og Uruguay.
v Hvor uttales <c> i <cine> som en th-lyd? | I det meste av Spania | I Mexico og Colombia | I hele Latin-Amerika | Bare på Kanariøyene || På Kanariøyene, i deler av Andalucía og i Latin-Amerika er det en s-lyd.
v I Andalucía, på Kanariøyene, i Karibia og i Chile skjer det ofte noe med <s> i <los niños>. Hva? | Den blir svak, som en h, eller faller bort | Den blir til en th-lyd | Den blir ekstra skarp og lang | Den blir til en <r> || «Loh niño»: Det er vanlig dagligtale, og ikke slurv.
v Hva er spesielt med tonefallet i Buenos Aires? | Det minner om italiensk | Det er helt flatt | Det går alltid opp til slutt | Det er likt som i Madrid || Mange italienere flyttet til byen rundt 1900, og forskere har funnet at melodien ligner på den i Napoli.
v Hvor ligger trykket når en argentiner sier <vos tenés>? | På siste stavelse | På første stavelse | Som i <tienes> | Det er ikke noe trykk || <Tenés, hablás, querés>: vos-formen i Argentina har trykk på endelsen, og derfor aksent.
v Hvordan blir <j> i <jugar> i Colombia og Karibia, sammenliknet med Madrid? | Mykere, nesten som norsk h | Hardere og lenger bak i halsen | Som norsk j | Helt stum || I Nord- og Midt-Spania er lyden hard. Mange andre steder er den som en norsk h.
v <Las aves> (fuglene) og <la sabes> (du kan den) kan lyde helt likt. Hvorfor? | S-en glir over til neste ord, og <b> og <v> er samme lyd | Begge har stum <s> | Trykket er ulikt | <V> uttales som <f> || Begge blir «la-SA-bes». Bare sammenhengen skiller dem.
v Hva er best å øve på for å bli forstått? | Riktig trykk og rene vokaler | En perfekt aksent fra Madrid | Å snakke så fort som mulig | Å si hvert ord for seg, med pause || Alle har en aksent. Med feil trykk blir ordet derimot et annet: <trabajo>, <trabajó>.
s Spanske ord slutter ofte på <m>, akkurat som norske. | F || Nesten ingen gjør det, bortsett fra lånord som <álbum>.
s <Examen> har ikke aksent, men <exámenes> har det. | V || Trykket ligger på <xa> i begge. I flertall er det tredje siste stavelse, og da må det merkes.
s Adverb på <-mente> beholder aksenten fra adjektivet: <fácil>, <fácilmente>. | V || Det gjelder også <rápidamente> og <últimamente>. <Lento> har ingen, og da får heller ikke <lentamente> det.
s <Dame> har ikke aksent, men <dámelo> har det. | V || Med to pronomen bakpå havner trykket på tredje siste stavelse.
s I ordet <hijo> skal du høre h-en svakt. | F || <H> er helt stum. Det du hører i midten, er <j>.
s Spørsmål på spansk må ha en annen ordstilling enn utsagn. | F || <Vienes mañana.> og <¿Vienes mañana?> har samme ord. Bare stemmen viser at det er et spørsmål.
V Alle setningene har de samme bokstavene. Hvilken betyr «Hun avsluttet kurset»? | Terminó el curso. | Termino el curso. | Término el curso. | Terminé el curso. || <Terminó> med trykk på slutten er fortid. <Termino> = jeg avslutter. <Término> = en frist eller et ord.
V Hvilken setning betyr «Jeg vet at du drikker te»? | Sé que tomas té. | Se que tomas té. | Sé qué tomas te. | Sé que tomas te. || <Sé> = jeg vet. <Té> = te. <Que> uten aksent = at.
V Hvilken rekke har riktige aksenter? | difícil, fáciles, feliz | dificil, faciles, felíz | difícil, fáciles, felíz | dificil, fáciles, feliz || <Feliz> slutter på <z> og har trykk sist: ingen aksent.
V Hvilken rekke har riktige aksenter? | avión, aviones, avioneta | avion, aviones, avioneta | avión, aviónes, avioneta | avión, aviones, avionéta || <Avión> bryter regelen. <Aviones> følger den.
C Hard <g> eller j-lyd? | hard g: gato ; guerra ; agua ; seguir / j-lyd: gente ; girar ; jefe ; página || Foran <e> og <i> har <g> samme lyd som <j>. Foran <a, o, u> er den hard, og i <gue, gui> også.
C Hvor er det vanlig å si det slik? | Madrid: «grathias» for <gracias> ; <vosotros habláis> ; «thine» for <cine> / Buenos Aires: «sjo» for <yo> ; <vos hablás> ; «kasje» for <calle> || Ingen av dem er mer riktig enn den andre.`);
const AKSET = L(`Ya sé cuál es la solución. | Jeg vet alt hva løsningen er. | tre ord
El próximo sábado trabajaré aquí. | Neste lørdag skal jeg jobbe her. | fire ord
¿Cuántos años tenía tu mamá? | Hvor gammel var mammaen din? | tre ord
Él me explicó la teoría. | Han forklarte meg teorien. | tre ord
Dámelo, por favor. Está vacío. | Gi meg den, er du snill. Den er tom. | tre ord
Quizá hablé demasiado rápido. | Kanskje jeg snakket for fort. | tre ord
Mi compañía de teléfono no contestó. | Telefonselskapet mitt svarte ikke. | tre ord
¿Por qué está tan frío el café? | Hvorfor er kaffen så kald? | fire ord
Aún no sé si vendrá Andrés. | Jeg vet ennå ikke om Andrés kommer. | fire ord
Últimamente está más tranquilo. | Han er roligere i det siste. | tre ord`).map(x => del(x));
const akset = (r, n) => { const [s, nb] = r.av(vindu(AKSET, n, 7)), k = (s.match(/[áéíóúÁÉÍÓÚ]/g) || []).length; return TE(`Aksentene er borte. Skriv setningen riktig: «${nb}»`, s, `<${s}> Den har ${k} aksenter.`, { ...ES, aksent: true, start: s.replace(/[áéíóúÁÉÍÓÚ]/g, c => "aeiouAEIOU"["áéíóúÁÉÍÓÚ".indexOf(c)]), hint: `Det mangler ${k} aksenter. Hold bokstaven inne, eller bruk knappene over feltet.` }); };
const UTD = diktat(`Mi hermana está en Italia. | Søsteren min er i Italia.
Los otros amigos llegan hoy. | De andre vennene kommer i dag.
¿Cómo estás esta mañana? | Hvordan har du det i dag morges?
No había agua en el hotel. | Det var ikke vann på hotellet.
Vive en un edificio antiguo. | Hun bor i en gammel bygning.
Hace años que no hablo inglés. | Det er mange år siden jeg har snakket engelsk.
El examen empieza a las ocho. | Prøven begynner klokka åtte.
¿Quién ha abierto esta ventana? | Hvem har åpnet dette vinduet?
Esa es otra historia. | Det er en annen historie.
Mis hijos están en la escuela. | Barna mine er på skolen.
Ahora ahorro un poco cada mes. | Nå sparer jeg litt hver måned.
El jefe viajó a Argentina en junio. | Sjefen reiste til Argentina i juni.
La gente hablaba en voz baja. | Folk snakket lavt.
Todavía espero una respuesta. | Jeg venter fortsatt på et svar.`);
const UTS = snakk(`Hør, og si det i ett strekk, uten pause mellom ordene. | Los otros amigos están en España. | De andre vennene er i Spania. | S-en gled over: «lo-so-tro-sa-mi-gos» ; Ingen pauser inne i setningen
Hør, og si det høyt. Pass på melodien. | ¿Vienes mañana? —Vengo mañana. | Kommer du i morgen? – Jeg kommer i morgen. | Spørsmålet gikk opp ; Svaret gikk ned
Hør, og si det høyt. Kort r og lang rr. | El perro corre, pero el gato espera. | Hunden løper, men katten venter. | <Perro> og <corre> er rullet ; <Pero> og <espera> er ett lite slag
Hør, og si det høyt. Myke d-er mellom vokaler. | Todo el mundo ha comido de todo. | Alle har spist av alt. | D-ene mellom vokaler er myke ; «to-doel-MUN-do» henger sammen
Hør, og si det høyt. Trykket avgjør. | Hoy trabajo yo, pero ayer trabajó él. | I dag jobber jeg, men i går jobbet han. | <Trabajo>: trykk i midten ; <Trabajó>: trykk på slutten
Hør, og si det høyt. Rene, korte vokaler. | Mucha gente busca un piso barato. | Mange leter etter en billig leilighet. | <U> er som norsk o i «sol» ; Ingen vokal er lang
Spør etter prisen, og si den. Melodien går ned i begge. | ¿Cuánto cuesta? —Cuesta ocho euros. | Hva koster det? – Det koster åtte euro. | Begge gikk ned til slutt ; «O-choeu-ros» henger sammen
Hør, og si det høyt. J-lyden ligger bak i munnen. | El jefe de Jorge viaja el jueves. | Sjefen til Jorge reiser på torsdag. | <J> er en pustelyd, ikke norsk j ; <G> i <Jorge> er samme lyd
En gammel tungekrøller. Begynn sakte. | Tres tristes tigres tragaban trigo en un trigal. | Tre triste tigrer slukte hvete i en hveteåker. | R-en høres i hver <tr> ; Jevn rytme, en stavelse om gangen
En tungekrøller til. | Pablito clavó un clavito. ¿Qué clavito clavó Pablito? | Pablito slo inn en liten spiker. Hvilken liten spiker slo Pablito inn? | Trykk på slutten i <clavó> ; Vokalene er rene, også når det går fort
Si det slik de gjør i Buenos Aires: <y> og <ll> som «sj». | Yo me llamo Thiago y vivo en la calle Lavalle. | Jeg heter Thiago og bor i gata Lavalle. | <Yo> ble «sjo» ; <Calle> ble «kasje»
Si det to ganger: først med th-lyd i <c> og <z>, så med s. | Gracias, doce cervezas sin alcohol y cinco zumos. | Takk, tolv alkoholfrie øl og fem juicer. | Jeg klarte begge uttalene ; Jeg valgte den som er lettest for meg`);
ferd({ id: "es11-uttale", kap: "Inn igjen i spansken", navn: "Uttale og melodi", ikon: "sa-mi", om: "Ord som glir sammen, trykk og aksent, melodien i setningen og uttalen i ulike land.",
  forklar: () => [
    { t: "Spansk høres fort ut fordi ordene **glir sammen**. Det er ikke slurv, det er slik språket er. En konsonant til slutt hopper over til neste ord, og to vokaler blir én stavelse:", f: tab([["Du leser", "Du hører"], ["<los amigos>", "lo-sa-MI-gos"], ["<un hombre>", "u-NOM-bre"], ["<mi hermana>", "mier-MA-na"], ["<¿Cómo está?>", "CÓ-moes-TÁ"]]) },
    { t: "Trykket har to regler, og aksenten sier fra når de blir brutt:", f: bokser([["Slutter på vokal, n eller s", "Trykket ligger på nest siste: <di-BU-jo, pa-RE-des>", "bla"], ["Slutter på noe annet", "Trykket ligger på siste: <re-LOJ, ju-ven-TUD>", "gronn"], ["Et annet sted", "Da må det merkes: <MÓ-vil, op-CIÓN, CÁ-ma-ra>", "rod"]]) },
    { t: "Derfor kan aksenten komme og gå i samme ord: <opción> blir <opciones>, og <imagen> blir <imágenes>. Trykket ligger i ro, men antallet stavelser endrer seg." },
    { t: "Melodien skiller et utsagn fra et spørsmål, for ordene er ofte de samme. Slik er det i Madrid og mange andre steder. I Karibia og på Kanariøyene går også ja/nei-spørsmål ofte ned helt til slutt.", f: linjer([["Vienes mañana.", ["↘", "bla", "ned"]], ["¿Vienes mañana?", ["↗", "rod", "opp"]], ["¿Cuándo vienes?", ["↘", "bla", "ned, for det har spørreord"]]]) },
    { t: "Uttalen skifter fra sted til sted. Alle forstår hverandre:", f: tab([["Hva", "Hvor", "Slik lyder det"], ["<gracias>", "det meste av Spania", "«grathias»"], ["<gracias>", "Latin-Amerika, Kanariøyene", "«grasias»"], ["<calle, yo>", "Buenos Aires, Montevideo", "«kasje», «sjo»"], ["<los niños>", "Andalucía, Karibia, Chile", "«loh niño»"]]) },
    { t: "De vanligste norske feilene er fire: <u> skal være som «o» i «sol», <o> skal være som «å», vokalene er **korte**, og <h> er **stum**. Får du til det og trykket, blir du forstått." }
  ],
  oppgave: grader([[TR.trykk, LE.lyd, UTB.sorter(2, 2), minpar, UTS(false), av(UTX)], [LE.lyd, TR.stav, UTB.sorter(2, 3), minpar, av(UTX), LE.par, UTS(false)], [LE.ord, TR.stav, UTB.hvilke, UTL.sorter(2, 3), av(UTX), TR.sorter, UTS(false), minpar], [TR.skriv, LE.ord, UTL.hvilke, UTD, av(UTX), UTS(false), akset], [akset, TR.skriv, UTD, LE.par, av(UTX), UTS(false)]]),
  rask: (r, n) => { const x = r.av(vindu(STAV, n, 20).filter(y => y.st.length > 2)); return { q: `Trykket i <${x.ord}>`, svar: `<${STOR(x, x.i)}>`, feil: r.trekk(x.st.map((_, i) => i).filter(i => i !== x.i), Math.min(3, x.st.length - 1)).map(i => `<${STOR(x, i)}>`) }; } });

/* ---------- Futuro: framtid og antakelser ---------- */
const RFU = {
  reg: "<Futuro>: hele infinitiven + <-é, -ás, -á, -emos, -éis, -án>. Endelsene er de samme for alle verb.",
  ureg: "Noen verb mister eller bytter en lyd foran endelsen: <tendr-, pondr-, vendr-, saldr-, podr-, sabr-, habr-, querr-, har-, dir->.",
  ant: "<Futuro> kan også være en **gjetning om nå**: <Serán las ocho> = Klokka er vel rundt åtte.",
  har: "«Det kommer til å være» heter <habrá>, alltid i entall.",
  spa: "Spådommer, løfter og planer langt fram står ofte i <futuro>.",
  aks: "Alle formene har aksent på endelsen, unntatt <nosotros>: <-emos>."
};
const FUB = bank(`Mañana [lloverá|lloverán|llover] en toda la costa. | I morgen kommer det til å regne langs hele kysten. | spa | llover | va a llover
El partido [empezará|empezaré|empezara] a las nueve en punto. | Kampen begynner klokka ni presis. | reg | empezar | empieza / va a empezar
¿Qué hora es? —No sé, [serán|será|están] las ocho. | Hva er klokka? – Vet ikke, den er vel rundt åtte. | ant | ser
Te [llamaré|llamará|llamé] luego, te lo prometo. | Jeg ringer deg senere, jeg lover. | spa | llamar | llamo / voy a llamar
No [tendremos|tenderemos|teneremos] clase el viernes. | Vi har ikke time på fredag. | ureg | tener | tenemos / vamos a tener
¿Dónde está Hugo? —[Estará|Será|Estaré] en su cuarto, como siempre. | Hvor er Hugo? – Han er nok på rommet sitt, som alltid. | ant | estar
Algún día [viajaremos|viajaréis|viajamos] a la Luna como turistas. | En dag kommer vi til å reise til månen som turister. | spa | viajar | vamos a viajar
[Habrá|Habrán|Hará] mucha gente en el concierto. | Det kommer til å være mye folk på konserten. | har | haber | Va a haber
Si no lo escribo, no lo [recordaré|recordará|recordaría]. | Hvis jeg ikke skriver det ned, kommer jeg ikke til å huske det. | reg | recordar | voy a recordar / recuerdo
Los médicos me [dirán|decirán|dirá] algo el martes. | Legene gir meg beskjed på tirsdag. | ureg | decir | van a decir
Esa chica [tendrá|tenerá|tendré] unos veinte años, ¿no? | Den jenta er vel rundt tjue år, ikke sant? | ant | tener
¿[Vendréis|Veniréis|Vendremos] todos a la cena? | Kommer dere alle sammen på middagen? | ureg | venir | Venís / Vais a venir / Vendrán
Las entradas [saldrán|salirán|saldrá] a la venta en abril. | Billettene legges ut for salg i april. | ureg | salir | salen / van a salir
Suena el móvil. [Será|Estará|Seré] mi padre, que siempre llama a esta hora. | Mobilen ringer. Det er sikkert faren min, han ringer alltid på denne tida. | ant | ser
No te preocupes, todo [irá|iré|será] bien. | Ikke vær redd, alt kommer til å gå bra. | reg | ir | va a ir
Mis tíos [venderán|vendrán|venderá] la casa el año que viene. | Onkel og tante skal selge huset neste år. | vend | vender | van a vender
[Podrás|Poderás|Podré] usar mi bici toda la semana. | Du kan bruke sykkelen min hele uka. | ureg | poder | Puedes / Vas a poder / Podrá
¿Quién [hará|hacerá|haré] las fotos en la boda? | Hvem skal ta bildene i bryllupet? | ureg | hacer | va a hacer / hace
Amina no contesta. [Estará|Habrá|Será] en el metro, sin cobertura. | Amina svarer ikke. Hun er vel på T-banen, uten dekning. | ant | estar
En 2050 muchos coches se [conducirán|conducirá|conducieron] solos. | I 2050 kommer mange biler til å kjøre av seg selv. | spa | conducir | van a conducir
¿Cuánto [costará|costarán|costó] una habitación en ese hotel? | Hva koster mon tro et rom på det hotellet? | ant | costar
Nunca [sabremos|saberemos|sabrá] quién lo hizo. | Vi kommer aldri til å få vite hvem som gjorde det. | ureg | saber | vamos a saber
Este verano [trabajaré|trabajare|trabajará] en la tienda de mi tía. | I sommer skal jeg jobbe i butikken til tanta mi. | aks | trabajar | voy a trabajar / trabajo
¿[Querrá|Quererá|Queriera] alguien el último trozo? | Er det mon tro noen som vil ha det siste stykket? | ant | querer
Pronto [habrá|habrán|haberá] elecciones en el instituto. | Snart blir det valg på skolen. | har | haber | va a haber
[Pondremos|Poneremos|Pondrá] las mesas en el patio si hace sol. | Vi setter bordene ute i gården hvis det er sol. | ureg | poner | Ponemos / Vamos a poner
Con ese abrigo no [pasarás|pasaras|pasarán] frío en Oslo. | Med den kåpa kommer du ikke til å fryse i Oslo. | aks | pasar | vas a pasar / pasará / pasas
¿Por qué no come el gato? —No [tendrá|habrá|será] hambre. | Hvorfor spiser ikke katten? – Den er vel ikke sulten. | ant | tener
Los libros [costarán|costará|costaran] unos cuarenta euros en total. | Bøkene koster nok rundt førti euro til sammen. | ant | costar
Dentro de diez años [viviré|vivaré|vivirá] en otro país. | Om ti år bor jeg i et annet land. | reg | vivir | voy a vivir
Me [pondré|poneré|podré] la chaqueta azul, que es más elegante. | Jeg tar på meg den blå jakka, den er penere. | ureg | ponerse | voy a poner / pongo
No hay luz en la tienda; ya [estará|será|habrá] cerrada. | Det er mørkt i butikken; den er vel stengt nå. | ant | estar
Mañana no [cabremos|cabrán|caberemos] todos en el coche. | I morgen får vi ikke plass alle sammen i bilen. | cab | caber | vamos a caber
Te [daré|darré|dará] una pista, pero solo una. | Jeg skal gi deg et hint, men bare ett. | reg | dar | voy a dar / doy
Las temperaturas [subirán|subirá|subieron] hasta los cuarenta grados. | Temperaturen kommer til å stige til førti grader. | spa | subir | van a subir`,
  { ...RFU, vend: "Se opp: <venderán> = de skal selge. <Vendrán> = de skal komme.", cab: "<Caber> = få plass. Stammen er <cabr->: <cabré, cabrás, cabremos>." }, "Er det noe som skal skje, eller en gjetning om hvordan det er akkurat nå?");
const FUO = OV(obank(`Klokka er vel rundt ti. | Serán las diez. = Serán sobre las diez. = Serán más o menos las diez. | será/son
Det kommer til å snø i morgen. | Mañana nevará. = Nevará mañana. = Mañana va a nevar. = Va a nevar mañana. | nieva/nevarán
Hun er vel syk. | (Ella) estará enferma. = (Ella) estará mala. | será/está
Vi skal ha det moro på turen. | (Nosotros) nos divertiremos en el viaje. = (Nosotros) lo pasaremos bien en el viaje. = (Nosotros) nos vamos a divertir en el viaje. = (Nosotros) vamos a divertirnos en el viaje. = (Nosotros) lo vamos a pasar bien en el viaje. = (Nosotros) vamos a pasarlo bien en el viaje. = En el viaje nos divertiremos. | divertimos/por
Hva kommer du til å gjøre etter videregående? | ¿Qué harás después del [instituto/bachillerato]? = ¿Qué harás (tú) después del [instituto/bachillerato]? = ¿Qué hará después del [instituto/bachillerato]? = ¿Qué harás después de bachillerato? = ¿Qué harás al [terminar/acabar] [el instituto/el bachillerato/bachillerato]? | hacerás/has
Jeg skal ikke si det til noen. | (Yo) no se lo diré a nadie. = (Yo) no se lo voy a decir a nadie. = (Yo) no voy a decírselo a nadie. = (Yo) no lo diré a nadie. = (Yo) no le diré nada a nadie. | deciré/alguien || <No … nadie>: dobbel nekting.
Det blir fest på lørdag. (bruk <haber>) | El sábado habrá (una) fiesta. = Habrá (una) fiesta el sábado. = El sábado va a haber una fiesta. = El sábado hay (una) fiesta. = Hay (una) fiesta el sábado. | habrán/será
Hvem er det som ringer så sent, mon tro? | ¿Quién llamará tan tarde? = ¿Quién será tan tarde? = ¿Quién estará llamando tan tarde? = ¿Quién llamará a estas horas? = ¿Quién será a estas horas? = ¿Quién será [el/la] que llama tan tarde? | llama/quien || Norsk «mon tro» blir bare <futuro> på spansk.
En dag kommer jeg til å bo ved havet. | Un día viviré cerca del mar. = Algún día viviré cerca del mar. = Un día viviré junto al mar. = Algún día viviré junto al mar. = [Un/Algún] día voy a vivir [cerca del/junto al] mar. = [Un/Algún] día viviré al lado del mar. = [Un/Algún] día viviré frente al mar. = Viviré cerca del mar [un/algún] día. | vivirá/vivo
Kommer dere på møtet i morgen? | ¿Vendréis a la reunión mañana? = ¿Vendréis mañana a la reunión? = ¿Iréis a la reunión mañana? = ¿Vendrán a la reunión mañana? = ¿Vendrán mañana a la reunión? = ¿Mañana vendréis a la reunión? | veniréis/del
De har sikkert mye penger. | (Ellos) tendrán mucho dinero. = Seguramente (ellos) tendrán mucho dinero. = Seguro que (ellos) tendrán mucho dinero. | habrán/muy
Jeg ringer deg når som helst på formiddagen, det lover jeg. (avslutt med <te lo prometo>) | Te llamaré por la mañana, te lo prometo. = Te llamaré en algún momento de la mañana, te lo prometo. = Te llamaré en cualquier momento de la mañana, te lo prometo. = Te llamaré en cualquier momento por la mañana, te lo prometo. | llamará/para`), "futuro");
const FUG = GR(gruppebank(`om framtida | Mañana saldremos a las seis. ; Un día seré piloto. ; En 2060 habrá más robots. ; Te escribiré el lunes. ; El curso acabará en junio. ; No volveré a hacerlo. ; Este invierno nevará mucho. || Noe som ikke har skjedd ennå.
en gjetning om nå | Estará durmiendo, son las tres. ; No contesta; tendrá el móvil apagado. ; ¡Qué frío! Estaremos a diez bajo cero. ; ¿Quién será a estas horas? ; Tendrá mi edad, más o menos. ; Será su novio, van de la mano. ; Ya serán las once. || Situasjonen er **nå**, men man er ikke sikker.`), { sorter: "Handler setningen om framtida, eller er det en gjetning om nå?", hvilke: "Hvilke setninger er **#**?" }, "Prøv å si «vel» eller «nok» på norsk. Passer det med nåtid, er det en gjetning.");
const FUI = ibilde("es-tiempo", `sol | Mañana no habrá ni una nube en todo el sur. | I morgen blir det ikke en sky å se i hele sør. || <Ni una nube>: helt klar himmel.
lluvia | Por la tarde necesitaréis paraguas en Galicia. | På ettermiddagen får dere bruk for paraply i Galicia. || <Paraguas>: regn.
nieve | El domingo podremos esquiar en los Pirineos. | På søndag kan vi gå på ski i Pyreneene. || <Esquiar> krever snø.
viento | Soplará tanto que los barcos no podrán salir. | Det kommer til å blåse så mye at båtene ikke kan gå ut. || <Soplar> = blåse.
tormenta | Esta noche habrá rayos y truenos en el interior. | I natt blir det lyn og torden i innlandet. || <Rayos y truenos> = lyn og torden.
calor | En Córdoba llegarán a cuarenta y dos grados. | I Córdoba blir det opptil førtito grader. || 42 grader: varme.
frio | En Burgos las temperaturas bajarán a ocho bajo cero. | I Burgos synker temperaturen til åtte minus. || <Bajo cero>: under null.
nubes | No lloverá, pero tampoco veremos el sol en todo el día. | Det blir ikke regn, men vi får heller ikke se sola på hele dagen. || Verken regn eller sol: overskyet.`);
const FUS = samtaler(`@ Faren til en venn er sen til middag.
Rosa: ¡Qué raro! Carlos siempre llega a las nueve.
Tú: …
= Habrá mucho tráfico hoy. | Hará mucho tráfico ayer. | Habrán muchos tráficos hoy. || En gjetning om nå: <habrá>, alltid i entall.
@ En venninne er nervøs før prøven.
Paula: No he dormido nada. Voy a suspender.
Tú: …
= Ya verás, te saldrá bien. | Ya viste, te salía bien. | Ya ves, te ha salido mal. || <Ya verás> = du skal få se. Trøst handler om det som kommer.
@ Dere ser en ukjent hund i parken.
Hugo: Mira qué perro. ¿De quién será?
Tú: …
= No sé. Será de aquella señora. | No sé. Fue de aquella señora. | No sé. Estará de aquella señora. || Gjetning om eier: <ser de> i <futuro>.
@ Læreren spør om framtida.
Profesor: ¿Cómo será tu vida dentro de quince años?
Tú: …
= Viviré en una ciudad grande y tendré dos gatos. | Vivía en una ciudad grande y tenía dos gatos. | Viví en una ciudad grande y tuve dos gatos. || Om femten år: <futuro>.
@ En venn lurer på noe du ikke vet.
Mateo: ¿Está abierto el museo los lunes?
Tú: …
= Supongo que no, pero lo miraré. | Supongo que no, pero lo miré mañana. | Supongo que no, pero lo miraba. || <Lo miraré> = jeg skal sjekke. Et løfte.
@ Du har lovet å hjelpe til med flytting.
Sonia: ¿Seguro que vienes el sábado? Somos solo tres.
Tú: …
= Sí, estaré allí a las diez. Prometido. | Sí, seré allí a las diez. Prometido. | Sí, estuve allí a las diez. Prometido. || Være et sted: <estar>. Et løfte: <estaré>.
@ En ukjent ringer på.
Abuela: ¿Quién será? No espero a nadie.
Tú: …
= Será el cartero. Voy a ver. | Está el cartero. Voy a ver. | Seré el cartero. Voy a ver. || <Será> = det er vel.
@ Dere planlegger en tur.
Camila: ¿Y si llueve el domingo?
Tú: …
= Pues iremos al cine. | Pues fuimos al cine. | Pues íbamos al cine. || En plan for noe som kan skje.`);
const FUX = spm(`V Jonas ser at klassekameraten ikke er på skolen. Han **gjetter** hvorfor. Hva sier han? | Estará enfermo. | Estuvo enfermo. | Ha sido enfermo. | Está enfermo, lo sé. || <Estará> = han er vel. <Está> sier man når man vet det.
V Hvilken setning er en gjetning om alderen til noen? | Tendrá unos cuarenta. | Cumplirá cuarenta en mayo. | Tiene cuarenta justos. | Cumplió cuarenta ayer. || <Tendrá unos …> = er vel rundt. <Cumplir> = fylle år.
v <—¿Y las llaves? —Estarán en la mesa.> Hva mener den som svarer? | At nøklene sikkert ligger på bordet nå | At nøklene skal legges på bordet i morgen | At nøklene lå på bordet i går | At nøklene må legges på bordet || En gjetning om nå, ikke en plan.
v <¿Qué querrá ahora?> Hva er best på norsk? | Hva vil hun nå, mon tro? | Hva kommer hun til å ville i morgen? | Hva ville hun da? | Hva er det hun har bestilt? || <Querrá> i et spørsmål: noe man undrer seg over.
v <No matarás.> Hva slags setning er det? | Et påbud, som i bibelteksten: Du skal ikke drepe | En værmelding | En gjetning om nå | En høflig forespørsel || <Futuro> brukes også i regler og lover.
V ¿Qué palabra suele ir con el futuro? | mañana | ayer | anoche | antes || <Mañana, dentro de, el año que viene>.
G Fyll ut værmeldingen. | El jueves [habrá|habrán|hará] lluvias en el norte. En Madrid [hará|habrá|será] sol, pero las temperaturas no [pasarán|pasará|pasarás] de doce grados. || <Habrá> + ting. <Hará sol>. Temperaturene er flertall.
G Fyll ut samtalen. | —Llaman a la puerta. ¿Quién [será|estará|serán]?¶—[Será|Sería|Tendrá] el vecino. [Querrá|Quererá|Querrán] su escalera. || Tre gjetninger om nå. <La escalera> er her en stige.
G Fyll ut samtalen. | —¿Qué [harás|hacerás|hará] en verano, tía?¶—Primero [trabajaré|trabajará|trabajare] un mes. Después [iré|irá|fui] a ver a mi prima. || <Hacer> → <har->. Resten er regelrett.
G Fyll ut meldingen. | Abuela, [llegaremos|llegarán|lleguemos] sobre las dos. Hugo no [podrá|poderá|podré] venir, pero te [mandará|mandaré|mandarás] un vídeo. || Vi kommer, Hugo kan ikke, Hugo sender.
G Fyll ut teksten. | En el futuro no [habrá|habrán|será] dinero en papel. Nosotros lo [pagaremos|pagará|pagaréis] todo con el móvil, y los bolsillos [serán|será|serás] más ligeros. Las personas mayores [tendrán|tendrá|tenerán] que aprender. || En spådom. Se på hvem som gjør hva.
G Fyll ut teksten. | Camila no está en casa. [Estará|Será|Habrá] en casa de su amiga, o [habrá|habrán|hará] ido al cine. Yo no me preocupo: ya [vendrá|vendré|vendrán]. || <Habrá ido> = hun har vel gått. Samme slags gjetning, om noe som er gjort.
F Hvilke former er riktige i <futuro>? | saldré ; pondrás ; vendremos ; querrán | saliré ; poneremos || Alle fire har egen stamme.
F Hvilke av disse er **gjetninger** om nå? | Serán las cinco. ; Estará ocupada. ; Costará unos diez euros. | Mañana compraré pan. ; Volveremos en agosto. || Norsk «vel» eller «nok» passer i gjetningene.
M Trykk på formen som er feil. | tendré / sabré / deciré / haré | 2 || <Decir> → <diré>.
M Trykk på formen som er feil. | hablaremos / comerémos / viviremos / seremos | 1 || <Nosotros> har aldri aksent i <futuro>: <comeremos>.
M Trykk på formen som er feil. | podréis / vendréis / saldréis / haceréis | 3 || <Hacer> → <haréis>.
T Skriv yo-formen i futuro: <salir>, <poner>, <tener>. Skill med mellomrom. | saldré pondré tendré || Alle tre får <-dr->.
T Skriv yo-formen i futuro: <hacer>, <decir>, <querer>. Skill med mellomrom. | haré diré querré || Her faller lyder bort.
T Skriv ellos-formen i futuro: <poder>, <saber>, <haber>. Skill med mellomrom. | podrán sabrán habrán || E-en i infinitiven forsvinner.
T Skriv nosotros-formen i futuro: <ser>, <ir>, <dar>. Skill med mellomrom. | seremos iremos daremos || Helt regelrette i <futuro>, selv om de er uregelrette ellers.
C Hvilken stamme får verbet i futuro? | får en ekstra d: tener ; poner ; salir / mister e-en: poder ; saber ; haber / helt regelrett: ser ; ir ; estar || <Tendré> har fått en d. <Podré> har bare mistet e-en. <Seré> følger regelen.
v Hva betyr <en punto>? | presis | omtrent | punktum || <A las nueve en punto> = klokka ni presis.
v Hva betyr <dentro de dos días>? | om to dager | for to dager siden | i to dager || <Dentro de> ser framover, <hace> ser bakover.
v Hva betyr <ya verás>? | du skal få se | du så det nettopp | se her || Trøst eller løfte.
v Hva betyr <supongo que>? | jeg antar at | jeg vet at | jeg håper at || Sier det samme som <futuro> i en gjetning.
R Sett samtalen i rekkefølge. | —Huele a quemado. / —¿De dónde vendrá ese olor? / —Será la tostadora. / —¡Mi pan! || Først lukta, så undringen, gjetningen og panikken. <Huele a quemado> = det lukter brent.`);
const FUF = (r, n) => F.es.boying(r.av([["hablar", "comer", "vivir", "estar", "ser"], ["tener", "hacer", "ir", "poder", "llegar"], ["decir", "venir", "salir", "poner", "ver"], ["saber", "querer", "haber", "dar", "pedir"], ["caber", "poner", "venir", "oír", "decir"]][n - 1]), "futuro", n, r);
ferd({ id: "es11-futuro", kap: "Framtid, ønsker og høflighet", navn: "Framtid og gjetninger", ikon: "-ré", om: "Spådommer og løfter, og det spanske trikset for å si «vel» og «mon tro»: serán las ocho.",
  forklar: () => [
    { t: "<Futuro> er lett å lage: Ta **hele** infinitiven og heng på endelsen. Den er den samme for alle verb.", f: tab([["Hvem", "<viajar>", "<ver>", "<abrir>"], ["jeg", "<viajar**é**>", "<ver**é**>", "<abrir**é**>"], ["du", "<viajar**ás**>", "<ver**ás**>", "<abrir**ás**>"], ["hun, han", "<viajar**á**>", "<ver**á**>", "<abrir**á**>"], ["vi", "<viajar**emos**>", "<ver**emos**>", "<abrir**emos**>"], ["dere", "<viajar**éis**>", "<ver**éis**>", "<abrir**éis**>"], ["de", "<viajar**án**>", "<ver**án**>", "<abrir**án**>"]]) },
    { t: "Tolv verb har egen stamme. Endelsene er som før:", f: bokser([["-dr-", "<tendré, pondré, vendré, saldré, valdré>", "rod"], ["uten e", "<podré, sabré, habré, querré, cabré>", "bla"], ["helt korte", "<haré, diré>", "gronn"]]) },
    { t: "Til daglig sier folk ofte <voy a llamarte> eller bare <te llamo>. <Futuro> passer til spådommer, løfter og det som ligger lenger fram: <Algún día viviré en Perú.>" },
    { t: "Så kommer det nyttigste: <futuro> er også en **gjetning om nå**. Norsk bruker småord som «vel», «nok» og «mon tro»:", f: tab([["Jeg vet det", "Jeg gjetter"], ["<Son las ocho.>", "<Serán las ocho.> Den er vel åtte."], ["<Está en casa.>", "<Estará en casa.> Hun er nok hjemme."], ["<¿Quién es?>", "<¿Quién será?> Hvem er det, mon tro?"]]) },
    { t: "«Det kommer til å være» er <habrá>, og det er alltid entall:", f: feilrett([["Habrán problemas.", "Habrá problemas."], ["Teneré tiempo.", "Tendré tiempo."]]) }
  ],
  oppgave: grader([[B.fyll(FUB), FUF, FUI, FUG.sorter(2, 2), replikk(FUS)], [B.fyll(FUB), FUF, FUG.sorter(2, 3), av(FUX), FUI, replikk(FUS)], [B.skriv(FUB, "futuro"), FUG.hvilke, av(FUX), FUO.bygg, B.fylle(FUB), FUF], [B.skriv(FUB, "futuro"), FUO.skriv, av(FUX), B.rett(FUB), FUF, FUG.hvilke], [FUO.skriv, B.fylle(FUB, 4), av(FUX), B.rett(FUB), B.skriv(FUB, "futuro")]]),
  rask: B.rask(FUB) });

/* ---------- Condicional: råd, høflighet og drømmer ---------- */
const RCO = {
  reg: "<Condicional>: hele infinitiven + <-ía, -ías, -ía, -íamos, -íais, -ían>. Alle formene har aksent på <í>.",
  ureg: "De samme verbene som i <futuro> har egen stamme: <tendría, podría, haría, diría, saldría, pondría, vendría, querría, sabría, habría>.",
  rad: "Råd: <yo que tú>, <yo en tu lugar> eller <deberías> + verbet. Det er mildere enn en ordre.",
  hof: "<Condicional> gjør en bønn høfligere: <¿Podría …? ¿Te importaría …? ¿Sería posible …?>",
  drom: "Drømmer og ønsker: <me gustaría> og <me encantaría> + infinitiv.",
  sa: "Når noen **sa** hva de skulle gjøre, blir «skulle» til <condicional>: <Dijo que vendría>.",
  tenk: "<Condicional> er også det man ville gjort i en situasjon man tenker seg.",
  ant: "Akkurat som <futuro> gjetter om nå, kan <condicional> gjette om **fortida**: <Serían las tres> = klokka var vel rundt tre."
};
const COB = bank(`Me [gustaría|gustarían|gustaré] aprender a bucear. | Jeg kunne tenke meg å lære å dykke. | drom | gustar
¿[Podrías|Poderías|Podrían] bajar la música, por favor, Hugo? | Kunne du skrudd ned musikken, er du snill, Hugo? | hof | poder | Puedes
Yo que tú, no le [diría|deciría|diré] nada. | Hvis jeg var deg, ville jeg ikke sagt noe til ham. | rad | decir
[Deberías|Deberíais|Deberán] dormir más, tienes mala cara. | Du burde sove mer, du ser sliten ut. | rad | deber | Tendrías que
A Camila le [encantaría|encantarían|encantaré] tocar en un grupo. | Camila skulle gjerne ha spilt i et band. | drom | encantar | gustaría
¿Te [importaría|importarías|importarían] cerrar la ventana? | Kunne du tenke deg å lukke vinduet? | hof | importar | importa
En tu lugar, yo [hablaría|hablarías|hablaré] con la orientadora. | I ditt sted ville jeg snakket med rådgiveren. | rad | hablar
¿Qué [harías|hacerías|haría] tú con un millón de euros? | Hva ville du gjort med en million euro? | tenk | hacer
Con más tiempo, [leeríamos|leerían|leímos] más. | Med mer tid ville vi ha lest mer. | tenk | leer
Mateo dijo que [llegaría|llegaré|llegué] tarde. | Mateo sa at han skulle komme sent. | sa | llegar | iba a llegar / llegaba
Perdone, ¿[podría|podrías|poder] repetirlo más despacio? | Unnskyld, kunne De gjenta det litt langsommere? | hof | poder | puede
Nosotros [preferiríamos|prefiriríamos|preferirían] una mesa fuera. | Vi ville helst ha et bord ute. | reg | preferir | preferimos
Yo no [viviría|vivirías|viví] nunca en una ciudad tan cara. | Jeg ville aldri ha bodd i en så dyr by. | tenk | vivir
No [deberíais|debería|deberías] gastar tanto en zapatillas, chicos. | Dere burde ikke bruke så mye på joggesko, folkens. | rad | deber | deberían
¿[Sería|Estaría|Serías] posible cambiar la cita? | Ville det være mulig å endre timen? | hof | ser | Es
En una isla desierta, [echaría|echarías|echaré] de menos a mi perro. | På en øde øy ville jeg savnet hunden min. | tenk | echar
Mis padres [dirían|decirían|diría] que no, seguro. | Foreldrene mine ville sagt nei, helt sikkert. | ureg | decir
Yo en tu lugar [saldría|saliría|saldré] ya, hay mucho tráfico. | I ditt sted ville jeg dratt nå, det er mye trafikk. | rad | salir
Con esas botas [tendrías|tenerías|tendría] menos frío. | Med de støvlene ville du frosset mindre. | ureg | tener | pasarías
Nos dijeron que el tren [saldría|saliría|salir] a las diez. | De sa til oss at toget skulle gå klokka ti. | sa | salir | salía / iba a salir
¿Me [dejarías|dejaría|dejaríais] tu coche este fin de semana, papá? | Kunne jeg fått låne bilen din i helga, pappa? | hof | dejar | dejas / puedes dejar
Ella nunca [haría|hacería|harían] una cosa así. | Hun ville aldri gjort noe sånt. | ureg | hacer
Con un mapa no nos [perderíamos|perdemos|perderían] tanto. | Med et kart ville vi ikke gått oss vill så ofte. | reg | perderse
[Tendríais|Teneríais|Tendría] que probar las arepas, chicos: están riquísimas. | Dere burde prøve arepas, folkens: De er kjempegode. | rad | tener | Tendrían
Yo no me [pondría|ponería|pondré] esa corbata. | Jeg ville ikke tatt på meg det slipset. | ureg | ponerse
Sería [mejor|bien|más bueno] esperar hasta mañana. | Det ville være best å vente til i morgen. | fast |
Amina me prometió que me [escribiría|escribirían|escriba] desde Chile. | Amina lovet at hun skulle skrive til meg fra Chile. | sa | escribir | iba a escribir
[Serían|Estarían|Sería] las dos cuando volvimos. | Klokka var vel rundt to da vi kom hjem. | ant | ser | Eran
Con tu voz, yo [cantaría|cantarías|cantaré] todo el día. | Med din stemme ville jeg sunget hele dagen. | tenk | cantar
Ya te dije que no [vendrían|venirían|vendría] todos. | Jeg sa jo at ikke alle ville komme. | sa | venir | iban a venir / venían
¿[Querrías|Quererías|Querrían] acompañarme al médico, Jonas? | Kunne du tenke deg å bli med meg til legen, Jonas? | ureg | querer | Quieres / Quisieras / Podrías
Thiago [tendría|tenería|tendrían] unos doce años cuando se mudó. | Thiago var vel rundt tolv år da han flyttet. | ant | tener | tenía
Nadie [sabría|sabería|sabrían] responder a esa pregunta. | Ingen ville kunne svare på det spørsmålet. | ureg | saber
Sin internet no [habría|habrían|habería] tantas noticias falsas. | Uten internett ville det ikke vært så mange falske nyheter. | ureg | haber`,
  { ...RCO, fast: "<Sería mejor> + infinitiv = det ville være best å. <Mejor> er det uregelrette ordet for «bedre»." }, "Norsk «ville» eller «kunne» + gjort er ofte <condicional>. Hvem er det som ville gjort det?");
const COO = OV(obank(`Jeg kunne tenke meg en kaffe. | Me gustaría un café. = (Yo) querría un café. = (Yo) quisiera un café. = Me gustaría tomar un café. = Me apetecería un café. = (Yo) me tomaría un café. | gusta/gustarían
Du burde snakke med henne. | (Tú) deberías hablar con ella. = (Tú) tendrías que hablar con ella. = Debería hablar con ella. = (Tú) debías hablar con ella. | debes/la
Hva ville du gjort? | ¿Qué harías? = ¿Tú qué harías? = ¿Qué harías tú? = ¿Qué haría usted? = ¿Qué haría? | hacerías/hiciste
Kunne dere hjelpe oss? | ¿Nos podríais ayudar? = ¿Podríais ayudarnos? = ¿Nos podrían ayudar? = ¿Podrían ayudarnos? = ¿Nos ayudaríais? | podrías/nosotros
I ditt sted ville jeg ventet. | (Yo) en tu lugar esperaría. = En tu lugar, yo esperaría. = (Yo) en tu lugar, esperaría. = En tu lugar esperaría. = Yo que tú esperaría. = Yo que tú, esperaría. = Yo, en tu lugar, esperaría. | esperé/esperaré
Hun sa at hun skulle ringe i morgen. | (Ella) dijo que llamaría mañana. = (Ella) dijo que iba a llamar mañana. = (Ella) dijo que me llamaría mañana. | llama/dice
Jeg ville aldri ha spist det der. | (Yo) nunca comería eso. = (Yo) no comería eso nunca. = (Yo) nunca me comería eso. = (Yo) jamás comería eso. = (Yo) no me comería eso nunca. | comí/comerías
Ville det være mulig å betale med kort? | ¿Sería posible pagar con tarjeta? = ¿Sería posible pagar con una tarjeta? = ¿Podría pagar con tarjeta? | estaría/para
Vi skulle gjerne ha reist til Peru. | Nos gustaría viajar [a/al] Perú. = Nos gustaría ir [a/al] Perú. = Nos encantaría viajar [a/al] Perú. = Nos encantaría ir [a/al] Perú. = Nos gustaría haber viajado [a/al] Perú. | gustaríamos/en
Hvor ville du helst bodd? | ¿Dónde preferirías vivir? = ¿Dónde te gustaría vivir? = ¿Dónde te gustaría más vivir? = ¿Dónde vivirías? = ¿Dónde preferiría vivir? | vives/donde
Dere burde ikke komme så sent. | No deberíais llegar tan tarde. = No deberíais venir tan tarde. = No tendríais que llegar tan tarde. = No deberían llegar tan tarde. = No deberían venir tan tarde. | debéis/tanto
Med mer penger ville hun kjøpt en gitar. | Con más dinero, (ella) compraría una guitarra. = Con más dinero, (ella) se compraría una guitarra. = (Ella) se compraría una guitarra con más dinero. = (Ella) compraría una guitarra con más dinero. | compró/muy`), "condicional");
const COS = samtaler(`@ En venninne har kranglet med bestevenninna si.
Paula: No sé qué hacer. Llevamos tres días sin hablar.
Tú: …
= Yo que tú, la llamaría hoy mismo. | Yo que tú, la llamo ayer mismo. | Yo soy tú, la llamaría hoy mismo. || <Yo que tú> + <condicional> = hvis jeg var deg, ville jeg …
@ På hotellet. Du snakker til resepsjonisten.
Recepcionista: Buenas noches. ¿En qué puedo ayudarle?
Tú: …
= ¿Podría darme otra manta, por favor? | Dame otra manta. | ¿Podrías me das otra manta? || Til en fremmed på jobb: <¿Podría …?> + infinitiv.
@ Dere drømmer dere bort i mattetimen.
Irene: ¿Qué harías con un año libre?
Tú: …
= Recorrería Sudamérica en autobús. | Recorrí Sudamérica en autobús. | Recorro Sudamérica ayer en autobús. || Et tenkt år: <condicional>. <Recorrer> = reise gjennom.
@ En venn vil kjøpe en dyr jakke.
Hugo: Cuesta trescientos euros. ¿Qué te parece?
Tú: …
= Deberías esperar a las rebajas. | Debías comprarla el año pasado. | Deberías esperas a las rebajas. || <Deberías> + infinitiv = du burde. <Las rebajas> = salget.
@ En eldre dame på bussen har tunge poser.
Señora: Uf, qué largo es este viaje…
Tú: …
= ¿Le gustaría sentarse aquí? | ¿Te gustas sentarte aquí? | ¿Le gustarían sentarse aquí? || <Usted>: <le>. Å sette seg er ett verb: <gustaría> i entall.
@ En klassekamerat spør om vennen din.
Lucía: ¿Y Mateo? ¿No venía hoy?
Tú: …
= Me dijo que vendría más tarde. | Me dijo que vendrá ayer. | Me dijo que vengo más tarde. || Han **sa** at han **skulle** komme: <dijo que vendría>.
@ Du er på et marked og vil prute på en høflig måte.
Vendedora: Son cuarenta euros.
Tú: …
= ¿Me lo dejaría en treinta? | ¿Me lo deja en cincuenta? | Me lo dejaste en treinta. || <¿Me lo dejaría en …?> = Kunne jeg fått den for …?
@ Dere snakker om hvor dere vil bo.
Jonas: Yo me quedaría en Oslo toda la vida.
Tú: …
= Pues a mí me encantaría vivir en otro país. | Pues yo me encantaría vivir en otro país. | Pues a mí me encantarían vivo en otro país. || <A mí me encantaría> + infinitiv.`);
const COG = GR(gruppebank(`høflig spørsmål | ¿Podría abrir la puerta? ; ¿Te importaría esperar? ; ¿Sería posible cambiarlo? ; ¿Me ayudarías con esto? || Man ber noen om noe.
råd | Yo que tú, iría al médico. ; Deberías descansar. ; Tendrías que decírselo. ; Yo, en tu lugar, no firmaría. || Man sier hva noen burde gjøre.
drøm eller tanke | Me encantaría volar. ; Viviría en un faro. ; Con alas, no cogería el metro. ; Nunca me haría un tatuaje. || Det man ville gjort, hvis.
det noen sa eller tenkte | Dijo que llamaría. ; Prometió que no tardaría. ; Sabía que ganaríais. ; Pensé que llovería. || Framtid sett fra fortida: <dijo que …>.`), { sorter: "Hva brukes <condicional> til her?", hvilke: "Hvilke setninger er **#**?" }, "Ber man om noe, gir man råd, drømmer man, eller forteller man hva noen sa?");
const COP = PAR(parbank(`Me duele la cabeza desde ayer. = Yo que tú, bebería más agua. || Hodepine: drikk mer vann.
Siempre llego tarde a clase. = Deberías poner dos despertadores. || For sen: to vekkerklokker. <El despertador> = vekkerklokka.
No encuentro trabajo para el verano. = Yo preguntaría en las heladerías. || Sommerjobb: spør på isbarene.
Mi móvil se apaga cada hora. = Yo en tu lugar cambiaría la batería. || Batteriet er dårlig.
Mi vecino hace mucho ruido. = Tendrías que hablar con él con calma. || Snakk rolig med naboen.
No entiendo nada de Física. = Podrías pedirle ayuda a la profe. || Be læreren om hjelp.
He discutido con mi hermana. = Yo le pediría perdón. || Be om unnskyldning.
Gasto demasiado dinero. = Yo apuntaría todos los gastos. || Skriv ned det du bruker. <Apuntar> = notere.
No duermo bien. = Yo dejaría el móvil fuera del dormitorio. || La mobilen ligge utenfor soverommet.
Quiero conocer gente nueva. = Podrías apuntarte a un club. || Meld deg inn et sted. <Apuntarse a> = melde seg på.`), { par: "Hvilket råd passer til problemet?", a: "Hvilket problem passer dette rådet til?", b: "Hvilket råd passer best?" }, "", "Finn ordet i problemet som rådet handler om.");
const COX = spm(`V Hva er høfligst å si til en lærer du ikke kjenner? | ¿Podría ayudarme un momento? | Ayúdame un momento. | ¿Me ayudas un momento? | Quiero ayuda un momento. || <Usted> og <condicional> sammen er det høfligste.
V Hvilken setning er et **råd**? | Yo que tú, lo probaría. | Yo lo probé ayer. | Lo probaré mañana. | Me gustaría probarlo. || <Yo que tú> = hvis jeg var deg.
v <Lucía dijo que no iría.> Hva betyr det? | Lucía sa at hun ikke skulle dra. | Lucía sa at hun ikke dro i går. | Lucía skal ikke dra, sier de. | Lucía ville gjerne ha dratt. || <Dijo que no iría>: framtid sett fra fortida.
v <Serían las cuatro cuando sonó el teléfono.> Hva betyr det? | Klokka var vel rundt fire da telefonen ringte. | Telefonen skulle ringe klokka fire. | Telefonen ringte fire ganger. | Klokka var nøyaktig fire da telefonen ringte. || En gjetning om fortida.
v Hva er forskjellen på <Quiero un café> og <Querría un café>? | Den andre er høfligere. | Den andre er fortid. | Den første er feil. | Den andre betyr at du ikke vil ha. || Også <quisiera> er vanlig, og like høflig.
v <Deberías venir.> Hva er best på norsk? | Du burde komme. | Du må komme. | Du skyldte å komme. | Du skal komme. || <Debes> er sterkere: du må. <Deberías> er et råd.
V ¿Qué forma es correcta? | Haríamos una fiesta. | Haceríamos una fiesta. | Hariamos una fiesta. | Haríais una fiesta nosotros. || <Hacer> → <har->, og alle formene har <í>.
G Fyll ut samtalen. | —¿Te [gustaría|gustarías|gustarían] ser famosa?¶—¡Qué va! No [podría|podrá|podrías] ni comprar el pan.¶—Pues a mí me [encantaría|encantarían|encantaré]. || Et spørsmål om en tenkt situasjon, og to svar. <¡Qué va!> = Nei, langt ifra!
G Fyll ut samtalen. | —Perdone, ¿[podría|podrías|pudo] decirme dónde está Correos?¶—Claro. Yo que usted, [cogería|cogerías|cogeré] el autobús: está lejos. || <Yo que usted>: høflig råd. Hvem ville tatt bussen? Jeg: <cogería>.
G Fyll ut samtalen. | —¿Qué te [llevarías|llevaría|llevaste] a una isla desierta?¶—[Me llevaría|Te llevaría|Se llevaría] un cuchillo y a mi abuela.¶—¿A tu abuela?¶—Ella [sabría|sabería|sabrían] qué hacer. || <Llevarse> = ta med seg. <Saber> → <sabr->.
G Fyll ut meldingen. | Hola, Sonia: ¿[Podrías|Podríais|Poderías] trabajar por mí el jueves? Te [haría|hacería|harías] el turno del domingo. Me [salvarías|salvaría|salvaste] la vida. || <Hacer el turno> = ta vakta.
G Fyll ut meldingen. | Jonas dijo que [traería|traerían|traeré] las bebidas y que Amina [pondría|ponería|pondrían] la música. Vosotros [tendríais|tendrían|teneríais] que traer vasos. || Hva Jonas **sa**, og hva dere burde gjøre.
G Fyll ut teksten. | En mi casa ideal [habría|habrían|haría] una biblioteca enorme. No [tendría|tendrías|tenería] televisión. Mis amigos [vendrían|vendría|venirían] todos los viernes y [cocinaríamos|cocinaría|cocinábamos] juntos. || Alt er tenkt. <Habría> er alltid entall.
G Fyll ut teksten. | Un día sin móviles [sería|estaría|serían] raro. Al principio nos [aburriríamos|aburrirían|aburrimos]. Luego la gente [hablaría|hablarían|hablaríais] más, o [dormiría|dormirían|durmiría] más. || <La gente> er entall på spansk.
F Hvilke setninger er **høflige**? | ¿Le importaría firmar aquí? ; ¿Sería tan amable de ayudarme? ; Querría una cita, por favor. | Dame eso. ; Ven aquí ya. || <¿Sería tan amable de …?> = Kunne De være så vennlig å …?
F Hvilke av setningene er råd? | Deberías decirle la verdad. ; Yo en tu lugar no iría. ; Tendrías que estudiar más. | Me gustaría estudiar más. ; Dijo que no iría. || <Deberías, tendrías que, yo en tu lugar>.
M Trykk på formen som er feil. | tendríamos / diríamos / saldríamos / ponríamos | 3 || <Poner> → <pondríamos>.
M Trykk på formen som er feil. | comería / sería / hacería / iría | 2 || <Hacer> → <haría>.
M Trykk på setningen som er feil. | Me gustaría ser alto. / Me gustarían unas vacaciones. / Yo gustaría un helado. / Nos gustaría volver. | 2 || Også her virker <gustar> som før: <Me gustaría un helado.>
T Skriv yo-formen i condicional: <hacer>, <poder>, <tener>. Skill med mellomrom. | haría podría tendría || Samme stamme som i <futuro>.
T Skriv yo-formen i condicional: <decir>, <venir>, <saber>. Skill med mellomrom. | diría vendría sabría || Samme stamme som i <futuro>.
T Skriv nosotros-formen i condicional: <ser>, <ir>, <comprar>. Skill med mellomrom. | seríamos iríamos compraríamos || Helt regelrett, med aksent i alle formene.
T Skriv tú-formen i condicional: <deber>, <salir>, <poner>. Skill med mellomrom. | deberías saldrías pondrías || <Deber> er regelrett.
C Hvilken tid? | futuro: tendré ; harán ; podrás / condicional: tendría ; harían ; podrías / imperfecto: tenía ; hacían ; podías || <Condicional> = framtidsstammen + endelsene fra <imperfecto>.
C Hvor høflig er det? | høflig: ¿Podría cerrar la puerta? ; ¿Le importaría cerrar? / vanlig: ¿Puedes cerrar la puerta? ; ¿Cierras, por favor? / bryskt: ¡La puerta! ; Cierra ya. || Tonen teller også. Blant venner er det vanlige helt greit.
R Ordne fra det mest direkte til det høfligste. | Dame un vaso de agua. / ¿Me das un vaso de agua? / ¿Me darías un vaso de agua? / ¿Sería tan amable de darme un vaso de agua? || Ordre, spørsmål, <condicional>, og til slutt den svært formelle vendingen.
W Gi rådet: «I ditt sted ville jeg ikke kjøpt den bilen.» | Yo en tu lugar no compraría ese coche. = En tu lugar yo no compraría ese coche. = No compraría ese coche yo en tu lugar. | compré || <Condicional> etter <yo en tu lugar>.`);
const COF = (r, n) => F.es.boying(r.av([["hablar", "comer", "vivir", "ser", "ir"], ["tener", "hacer", "poder", "estar", "comprar"], ["decir", "salir", "poner", "venir", "deber"], ["querer", "saber", "haber", "preferir", "dormir"], ["caber", "pedir", "decir", "venir", "seguir"]][n - 1]), "condicional", n, r);
ferd({ id: "es11-condicional", kap: "Framtid, ønsker og høflighet", navn: "Ville, kunne og burde", ikon: "-ía", om: "Gi råd, be høflig om noe, drømme og fortelle hva noen sa de skulle gjøre.",
  forklar: () => [
    { t: "<Condicional> er det norske «ville», «kunne» og «burde». Ta stammen fra <futuro> og endelsene fra <imperfecto>:", f: tab([["", "<comer>", "<hacer>", "<poder>"], ["jeg", "<comería>", "<haría>", "<podría>"], ["du", "<comerías>", "<harías>", "<podrías>"], ["hun, han", "<comería>", "<haría>", "<podría>"], ["vi", "<comeríamos>", "<haríamos>", "<podríamos>"], ["dere", "<comeríais>", "<haríais>", "<podríais>"], ["de", "<comerían>", "<harían>", "<podrían>"]]) },
    { t: "**Råd** kan du gi på tre måter:", f: bokser([["<Yo que tú, …>", "<Yo que tú, lo llamaría.> Hvis jeg var deg, ville jeg ringt.", "bla"], ["<Yo en tu lugar …>", "<Yo en tu lugar no iría.> I ditt sted ville jeg ikke dratt.", "gronn"], ["<Deberías …>", "<Deberías dormir.> Du burde sove.", "oransje"]]) },
    { t: "**Høflighet**: Jo mer fjern formen er, jo høfligere blir det.", f: linjer([[["Dame un vaso.", "rod", "ordre"]], [["¿Me das un vaso?", "oransje", "vanlig"]], [["¿Podría darme un vaso?", "gronn", "høflig"]]]) },
    { t: "**Drømmer**: <me gustaría> og <me encantaría> + infinitiv. Husk at de virker som <gustar>:", f: feilrett([["Yo gustaría vivir aquí.", "Me gustaría vivir aquí."], ["Haciría un viaje.", "Haría un viaje."]]) },
    { t: "**Det noen sa**: «Hun sa at hun **skulle** komme» = <Dijo que vendría.> Og på samme måte som <serán las ocho> gjetter om nå, gjetter <serían las ocho> om fortida." }
  ],
  oppgave: grader([[B.fyll(COB), COF, COP.par(4), replikk(COS), B.fyll(COB)], [B.fyll(COB), COF, COG.sorter(2, 3), av(COX), replikk(COS), COP.b], [B.skriv(COB, "condicional"), COG.hvilke, COO.bygg, av(COX), B.fylle(COB), COF, COG.sorter(3, 2)], [B.skriv(COB, "condicional"), COO.skriv, av(COX), B.rett(COB), COF, COG.sorter(4, 2)], [COO.skriv, B.fylle(COB, 4), av(COX), B.rett(COB), B.skriv(COB, "condicional")]]),
  rask: B.rask(COB) });

/* ---------- Si + presente: hvis ---------- */
const RSI = {
  pres: "Etter <si> (hvis) står verbet i **presente** når noe kan skje. Aldri <futuro> eller <condicional> der.",
  fut: "I den andre delen kan det stå <futuro>, <voy a> eller <presente>.",
  imp: "I den andre delen kan det også stå en oppfordring: <Si puedes, ven.>",
  siempre: "Når noe **alltid** henger sammen slik, står begge verbene i <presente>.",
  aks: "<Si> uten aksent = hvis. <Sí> med aksent = ja.",
  sub: "<Como>, <cuando> og <si> er tre ulike ord. «Hvis» heter <si>.",
  om: "<Si> kan også bety «om»: <No sé si vendrá>. Da er det **ikke** en betingelse, og <futuro> er lov."
};
const SIB = bank(`Si [llueve|lloverá|llover], nos quedamos en casa. | Hvis det regner, blir vi hjemme. | pres | llover
Si [tienes|tendrás|tener] hambre, hay sopa en la nevera. | Hvis du er sulten, er det suppe i kjøleskapet. | pres | tener
Si estudias un poco más, [aprobarás|aprobabas|aprobaste] el examen. | Hvis du leser litt mer, består du prøven. | fut | aprobar | vas a aprobar / apruebas
Si me [llaman|llamarán|llamarían], diles que estoy fuera. | Hvis de ringer meg, så si at jeg er ute. | pres | llamar
[Si|Sí|Se] quieres, te acompaño a la estación. | Hvis du vil, blir jeg med deg til stasjonen. | aks |
Si no [salimos|saldremos|salir] ya, perderemos el tren. | Hvis vi ikke drar nå, mister vi toget. | pres | salir
Si tu hermana [viene|vendrá|vendría] a la fiesta, yo no voy. | Hvis søsteren din kommer på festen, går ikke jeg. | pres | venir
Si mezclas azul y amarillo, [sale|salir|salga] verde. | Hvis du blander blått og gult, blir det grønt. | siempre | salir | saldrá
Si no [entendéis|entenderéis|entendíais] algo, preguntad. | Hvis det er noe dere ikke forstår, så spør. | pres | entender | entienden
Te lo [contaré|conté|contaba] si prometes guardar el secreto. | Jeg skal fortelle deg det hvis du lover å holde på hemmeligheten. | fut | contar | cuento / voy a contar
Si [hace|hará|haría] buen tiempo, cenaremos en la terraza. | Hvis det blir fint vær, spiser vi middag på terrassen. | pres | hacer
Si no te [gusta|gustará|gustaría] el pescado, pide otra cosa. | Hvis du ikke liker fisk, så bestill noe annet. | pres | gustar
Si pierdes la tarjeta, [llama|llamaste|llamabas] al banco enseguida. | Hvis du mister kortet, så ring banken med en gang. | imp | llamar
¿Qué harás si no te [dan|darán|dar] el trabajo? | Hva gjør du hvis du ikke får jobben? | pres | dar
Si el bebé [llora|llorará|llorando], cógelo en brazos. | Hvis babyen gråter, så ta den opp i armene. | pres | llorar
Si [puedo|podré|podría], paso por tu casa a las seis. | Hvis jeg kan, stikker jeg innom deg klokka seks. | pres | poder
Los gatos se enfadan si los [despiertas|despertarás|despertarías]. | Katter blir sure hvis du vekker dem. | siempre | despertar
Si no le [dices|dirás|decir] la verdad, se enterará por otros. | Hvis du ikke sier sannheten til henne, får hun vite det av andre. | pres | decir
Si tenéis frío, [cerrad|cerraréis|cerrabais] la ventana. | Hvis dere fryser, så lukk vinduet. | imp | cerrar | cierren / podéis cerrar
Si Camila [gana|ganará|ganaría] esta etapa, será la campeona. | Hvis Camila vinner denne etappen, blir hun mester. | pres | ganar
Nadie te [creerá|creyó|creías] si mientes tanto. | Ingen kommer til å tro deg hvis du lyver så mye. | fut | creer | va a creer / cree
Si [bebes|beberás|beberías] café por la noche, no duermes. | Hvis du drikker kaffe om kvelden, får du ikke sove. | siempre | beber
Si [vais|iréis|iríais] a Valencia, probad la horchata. | Hvis dere drar til Valencia, må dere prøve horchata. | pres | ir | van
Si no hay mesa libre, [esperaremos|esperábamos|esperasteis] en la barra. | Hvis det ikke er noe ledig bord, venter vi i baren. | fut | esperar | esperamos / vamos a esperar
Si alguien [pregunta|preguntará|preguntaría], yo no he dicho nada. | Hvis noen spør, har ikke jeg sagt noe. | pres | preguntar
Todo irá mejor si [dormimos|dormiremos|dormiríamos] un poco. | Alt går bedre hvis vi får sovet litt. | pres | dormir
Si [sigues|seguirás|seguirías] así, vas a romper la silla. | Hvis du fortsetter sånn, kommer du til å ødelegge stolen. | pres | seguir
No sé si Óscar [vendrá|venir|viniendo] mañana. | Jeg vet ikke om Óscar kommer i morgen. | om | venir | viene / va a venir
Si [necesitas|necesitarás|necesitarías] dinero, pídeselo a tu tío. | Hvis du trenger penger, så spør onkelen din. | pres | necesitar
Si os [perdéis|perderéis|perderíais], mandadme vuestra ubicación. | Hvis dere går dere vill, så send meg posisjonen deres. | pres | perderse
Si calientas el hielo, [se convierte|convertirse|se convertía] en agua. | Hvis du varmer opp is, blir den til vann. | siempre | convertirse | se convertirá
Si [suspendo|suspenderé|suspendería], tendré que repetir el examen en junio. | Hvis jeg stryker, må jeg ta prøven på nytt i juni. | pres | suspender
Me pregunto si Irene [recordará|recordar|recordando] mi nombre. | Jeg lurer på om Irene kommer til å huske navnet mitt. | om | recordar | va a recordar / recuerda
Si [quieres|querrás|querrías] que te escuchen, habla más bajo. | Hvis du vil at de skal høre på deg, så snakk lavere. | pres | querer`,
  RSI, "Finn <si>. Er det «hvis», står verbet rett etter i <presente>.");
const SIK = PAR(parbank(`Si pierdes el último metro, = tendrás que volver a pie. || Ingen T-bane: gå hjem.
Si te pones ese jersey, = pasarás calor en el gimnasio. || <Pasar calor> = være for varm.
Si comes demasiado dulce, = te dolerá la barriga. || Mye søtt: vondt i magen.
Si abres esa puerta, = sonará la alarma. || Døra har alarm.
Si dejas el helado al sol, = se derretirá. || <Derretirse> = smelte.
Si no regáis las plantas, = se secarán. || <Regar> = vanne, <secarse> = tørke ut.
Si el semáforo está en rojo, = no cruces. || Rødt lys: ikke gå over.
Si te pica un mosquito, = no te rasques. || <Rascarse> = klø seg.
Si nadie mete un gol, = habrá penaltis. || Ingen mål: straffesparkkonkurranse.
Si no cargas el móvil, = te quedarás sin batería. || <Quedarse sin> = gå tom for.
Si me prestas tu paraguas, = te lo devuelvo mañana. || Låne og levere tilbake.
Si subís a la torre, = veréis toda la ciudad. || Utsikt fra tårnet.`), { par: "Sett sammen årsak og følge.", a: "Hva er starten på denne setningen?", b: "Hvordan slutter setningen?" }, "", "Tenk på hva som faktisk ville skjedd.");
const SIO = OV(obank(`Hvis du vil, kan vi gå på kino. | Si quieres, podemos ir al cine. = Si (tú) quieres, vamos al cine. = Podemos ir al cine si quieres. = Si queréis, podemos ir al cine. | sí/querrás
Hvis det regner i morgen, drar vi ikke. | Si mañana llueve, no vamos. = Si llueve mañana, no vamos. = Si llueve mañana, no iremos. = Si mañana llueve, no iremos. = Si mañana llueve, no salimos. = Si llueve mañana, no nos vamos. = No vamos si llueve mañana. = No iremos si mañana llueve. = Si llueve mañana, no vamos a ir. = Si llueve mañana, no saldremos. = Si mañana llueve, no saldremos. = Si llueve mañana, no salimos. = Si llueve mañana, no nos iremos. | lloverá/sí
Hvis hun ringer, så si at jeg sover. | Si (ella) llama, dile que estoy durmiendo. = Si (ella) llama, dile que duermo. = Si (ella) llama, di que estoy durmiendo. = Si (ella) llama, di que duermo. | llamará/soy
Jeg kommer hvis jeg kan. | (Yo) iré si puedo. = (Yo) voy si puedo. = (Yo) vendré si puedo. = Si puedo, iré. = Si puedo, voy. = Si puedo, vendré. = (Yo) vengo si puedo. = (Yo) voy a ir si puedo. | podré/sí
Hvis dere er trøtte, så legg dere. | Si estáis cansados, acostaos. = Si estáis cansados, id a la cama. = Si estáis cansadas, acostaos. = Si estáis [cansados/cansadas], id a dormir. = Si tenéis sueño, id a dormir. = Si tenéis sueño, acostaos. = Si tenéis sueño, id a la cama. = Si están cansados, acuéstense. = Si tienen sueño, acuéstense. | estaréis/acostáis
Hva skjer hvis jeg trykker på denne knappen? | ¿Qué pasa si pulso este botón? = ¿Qué pasará si pulso este botón? = ¿Qué pasa si aprieto este botón? = ¿Qué ocurre si pulso este botón? = ¿Qué pasa si presiono este botón? = ¿Qué pasará si aprieto este botón? = ¿Qué [pasa/pasará] si toco este botón? = ¿Qué [pasa/pasará] si le doy a este botón? = ¿Qué pasará si presiono este botón? | pulsaré/está
Hvis du ikke skynder deg, mister vi flyet. | Si no te das prisa, perderemos el avión. = Si no te das prisa, perdemos el avión. = Si no te das prisa, vamos a perder el avión. = Si no te apuras, perderemos el avión. = Si no te apuras, perdemos el avión. = Si no te das prisa, perderemos el vuelo. = Si no te das prisa, perdemos el vuelo. = Si no te apresuras, perderemos el avión. | darás/sí
Jeg vet ikke om hun er hjemme. | (Yo) no sé si (ella) está en casa. = (Yo) no sé si estará en casa. | sí/es || Her betyr <si> «om».
Hvis de vinner, blir jeg glad. | Si (ellos) ganan, me alegraré. = Si (ellos) ganan, estaré [contento/contenta]. = Si (ellos) ganan, me pondré [contento/contenta]. = Si (ellas) ganan, me alegraré. = Si (ellos) ganan, me alegro. = Si (ellos) ganan, seré feliz. = Si (ellos) ganan, estaré feliz. = Si (ellos) ganan, me pondré feliz. = Si (ellos) ganan, me pongo [contento/contenta]. | ganarán/seré
Hvis du finner nøkkelen, så legg den på bordet. | Si encuentras la llave, ponla en la mesa. = Si encuentras la llave, déjala en la mesa. = Si encuentras la llave, ponla sobre la mesa. = Si encuentras la llave, déjala sobre la mesa. = Si encuentras la llave, [ponla/déjala] encima de la mesa. | encontrarás/lo
Hvis jeg ikke får sove, leser jeg. | Si no puedo dormir, leo. = Si no duermo, leo. = Leo si no puedo dormir. = Si no consigo dormir, leo. = Si no me duermo, leo. | podré/leí
Hvis været er dårlig, blir festen innendørs. | Si hace mal tiempo, la fiesta será dentro. = Si hace mal tiempo, la fiesta es dentro. = Si hace mal tiempo, haremos la fiesta dentro. = Si hace mal tiempo, la fiesta será en el interior. = Si el tiempo es malo, la fiesta será dentro. = Si hace malo, la fiesta será dentro. = Si hace mal tiempo, la fiesta será adentro. | hará/estará`));
const SIS = samtaler(`@ Dere planlegger lørdagen.
Mateo: ¿Vamos al lago el sábado?
Tú: …
= Si no trabajo, me apunto. | Si no trabajaré, me apunto. | Sí no trabajo, me apunto. || <Me apunto> = jeg er med.
@ En venninne kan ikke bestemme seg.
Paula: No sé si cortarme el pelo.
Tú: …
= Si te gusta corto, adelante. | Si te gustará corto, adelante. | Sí te gusta corto, adelante. || <Adelante> = bare gjør det.
@ Moren i vertsfamilien går på jobb.
Rosa: Vuelvo tarde. ¿Estarás bien?
Tú: …
= Sí. Si necesito algo, te llamo. | Si. Sí necesito algo, te llamo. | Sí. Si necesitaré algo, te llamo. || Først <sí> (ja), så <si> (hvis). Aksenten skiller dem.
@ På verkstedet der du jobber.
Jefe: ¿Qué haces si la máquina se para?
Tú: …
= Si se para, la apago y le aviso. | Si se parará, la apago y le aviso. | Si se pararía, la apago y le aviso. || <Avisar> = si fra. En fast regel: presente begge steder.
@ Lillebroren til Lucía vil høre en hemmelighet.
Hugo: ¡Cuéntamelo! No se lo digo a nadie.
Tú: …
= Si se lo dices a alguien, no te cuento nada más. | Si se lo dirás a alguien, no te cuento nada más. | Si se lo decir a alguien, no te cuento nada más. || <Si> + presente.
@ Dere står i kø til en konsert.
Irene: ¿Y si no quedan entradas?
Tú: …
= Si no quedan, escuchamos desde la calle. | Si no quedarán, escuchamos desde la calle. | Si no quedarían, escuchamos desde la calle. || <¿Y si …?> = Hva om …?
@ På telefonen med en venn som er syk.
Thiago: Me siento fatal. ¿Qué hago?
Tú: …
= Si tienes fiebre, quédate en la cama. | Si tendrás fiebre, quédate en la cama. | Si tienes fiebre, te quedaste en la cama. || <Si> + presente, og så en oppfordring.
@ Dere skal på fjelltur.
Jonas: El tiempo está cambiando.
Tú: …
= Si empieza a tronar, damos la vuelta. | Si empezará a tronar, damos la vuelta. | Si empieza a tronar, dimos la vuelta. || <Tronar> = tordne. <Dar la vuelta> = snu.`);
const SIX = spm(`v <Si vienes pronto, cenamos juntos.> Hva betyr det? | Hvis du kommer tidlig, spiser vi sammen. | Ja, du kommer snart, og vi spiser. | Når du kom tidlig, spiste vi sammen. | Jeg vet ikke om du kommer. || <Si> = hvis. <Pronto> = tidlig eller snart.
V Hvilken setning er riktig? | Si tengo tiempo, te ayudo. | Si tendré tiempo, te ayudo. | Sí tengo tiempo, te ayudo. | Si tener tiempo, te ayudo. || <Si> uten aksent + presente.
v Norsk: «Hvis det **blir** sol i morgen …» Hva må stå etter <si>? | <hace sol mañana> | <hará sol mañana> | <haría sol mañana> | <va haciendo sol> || Norsk og spansk er like her: nåtid etter «hvis», selv om det gjelder i morgen.
v <No sé si lloverá.> Hvorfor er <futuro> riktig her? | <Si> betyr «om», ikke «hvis» | Det er et unntak for vær | Setningen er negativ | Det er egentlig feil || Prøv å bytte ut med «om» på norsk. Går det, er det ikke en betingelse.
v I hvilken setning betyr <si> «om»? | Pregunta si hay sitio. | Si hay sitio, entramos. | Si no hay sitio, nos vamos. | Siéntate si hay sitio. || Spør **om** det er plass. I de andre er det «hvis».
V ¿Qué frase es una regla general? | Si no duermes, te pones enfermo. | Si no duermes hoy, mañana lo lamentarás. | Si no duermes en casa, avísame. | Si no duermes ya, apago la luz. || Noe som alltid gjelder. De andre handler om én bestemt situasjon.
v Komma: Hvilken av disse er skrevet riktig? | <Te llamo si llego tarde.> | <Te llamo, si, llego tarde.> | <Si, llego tarde te llamo.> | <Si llego, tarde te llamo.> || Kommer <si>-delen først, skal det være komma etter den. Kommer den sist, trengs det ikke.
G Fyll ut samtalen. | —¿Y si no [contesta|contestará|contestaría]?¶—Si no [contesta|contestará|contestar], [iremos|íbamos|fuimos] a su casa. || Etter <si>: presente begge ganger. Planen: <iremos>.
G Fyll ut samtalen. | —[Si|Sí] quieres, te enseño a conducir.¶—¡[Sí|Si]! ¿Y [si|sí] choco con algo?¶—Entonces [pagas|pagaste|pagar] tú. || Hvis, ja, hva om. <Chocar con> = krasje i.
G Fyll ut samtalen. | —Si [adivinas|adivinarás|adivinar] el número, te [invito|invité|invitar] a un café.¶—¿Y si [fallo|fallaré|fallar]?¶—Me invitas tú a mí. || <Adivinar> = gjette riktig, <fallar> = bomme.
G Fyll ut meldingen. | Si [llegas|llegarás|llegarías] antes que yo, la llave [está|estuvo|estar] en casa de la vecina. Si no [abre|abrirá|abriría], [llama|llamando|llamabas] dos veces. || <Si> + presente to ganger, og en oppfordring til slutt.
G Fyll ut meldingen. | Chicos: si [queréis|querréis|querríais] cenar hoy, [traed|traeréis|traíais] vosotros la pizza. Si no [traéis|traeréis|traeríais] nada, comeremos arroz blanco. || Etter <si> står presente. <Traed> = ta med!
G Fyll ut teksten. | Si [vas|irás|irías] al desierto de Atacama, lleva ropa de abrigo. De día hace calor, pero si [duermes|dormirás|dormirías] fuera, [pasarás|pasaste|pasabas] mucho frío. || Atacama ligger i Nord-Chile. Nettene er iskalde.
G Fyll ut teksten. | Las reglas son claras. Si un jugador [toca|tocará|tocaría] la pelota con la mano, hay falta. Si la falta [ocurre|ocurrirá|ocurriría] en el área, el árbitro [pita|pitó|pitar] penalti. || En regel: presente hele veien. <Pitar> = blåse i fløyta.
F Hvilke setninger er riktige? | Si puedo, voy. ; Si puedo, iré. ; Si puedes, ven. | Si podré, iré. ; Si podría, voy. || <Si> + presente. Etterpå er det flere muligheter.
F Hva kan stå etter <Si tienes problemas, …>? | llámame ; te ayudaré ; te ayudo | te ayudé ; te ayudando || Oppfordring, <futuro> eller <presente>.
F I hvilke setninger betyr <si> «om»? | No recuerdo si cerré la puerta. ; ¿Sabes si hay clase? | Si hay clase, voy. ; Si cierras la puerta, no se oye nada. || Etter verb som å vite, huske og spørre.
M Trykk på setningen som er feil. | Si llueve, leo. / Si tengo sed, bebo. / Si vendrás, te espero. / Si quieres, sal. | 2 || <Si vienes, te espero.>
M Trykk på setningen som er feil. | Sí, tengo hambre. / Si tengo hambre, como. / Sí tengo hambre, como. / Creo que sí. | 2 || «Hvis» har ikke aksent: <Si tengo hambre, como.>
M Trykk på setningen som er feil. | No sé si irá. / Iré si puedo. / Si iré, te aviso. / Dime si vas. | 2 || Her er det en betingelse: <Si voy, te aviso.>
S Después de «si» (hvis) podemos usar el futuro. | F || Nei: <Si vienes …>, ikke <si vendrás>.
S «Si» puede significar «om» en noruego. | V || <No sé si vendrá> = Jeg vet ikke om hun kommer.
C Hvis eller om? | hvis: Si vienes, avísame. ; Si no desayunas, te mareas. ; Sal si quieres. / om: No sé si viene. ; Pregúntale si come carne. ; Dime si quieres salir. || Etter <saber, preguntar, decir> er det ofte «om».
C Hva slags setning kommer etter <si>-delen? | en plan: Si hay nieve, esquiaremos. ; Si cobro el viernes, te pagaré. / en oppfordring: Si hay nieve, ponte botas. ; Si sales, saca la basura. / noe som alltid gjelder: Si hay nieve, el patio está blanco. ; Si tocas el fuego, te quemas. || <Cobrar> = få lønn, <saca la basura> = ta med ut søpla.
R En kjede av følger. Sett den i rekkefølge. | Si me acuesto tarde, no oigo el despertador. / Si no oigo el despertador, pierdo el autobús. / Si pierdo el autobús, llego tarde. / Si llego tarde, el profe cierra la puerta. || Slutten på hver setning er starten på den neste.
R En kjede av følger. Sett den i rekkefølge. | Si compramos un perro, tendremos que pasearlo. / Si lo paseamos cada día, conoceremos a los vecinos. / Si conocemos a los vecinos, nos invitarán a cenar. / Si nos invitan, ya no cocinaremos nunca. || Slutten på hver setning er starten på den neste.
T Skriv ferdig: <Si (tú, querer) ____, puedes quedarte a dormir.> | quieres || <Si> + presente.
T Skriv ferdig: <Si (nosotros, perder) ____ hoy, estamos fuera del torneo.> | perdemos || <Nosotros> bytter ikke vokal: <perdemos>.
T Skriv ferdig: <Si el jefe te (pedir) ____ el carné, enséñaselo.> | pide || <Pedir>: e → i.
W Bygg setningen: «Spør henne om hun har tid.» | Pregúntale si tiene tiempo. | sí || Her betyr <si> «om».`);
const SIT = medArk(tekster(`# Instrucciones para cuidar mi piso
~ **regar** vanne, **el grifo** krana, **los plomos** sikringene
Hola, Amina: gracias por quedarte en mi piso. Si tienes frío, hay mantas en el armario del pasillo. Si riegas el cactus, hazlo solo una vez; si bebe demasiado, se muere. El grifo del baño es viejo: si lo cierras con fuerza, gotea más. Si pones el horno y la lavadora a la vez, saltan los plomos. Y si el vecino del cuarto te ofrece su licor casero, di que no. Te lo digo por experiencia.
V ¿Qué pasa si el cactus recibe mucha agua? | Se muere. | Crece más. | No pasa nada. || <Si bebe demasiado, se muere.>
V ¿Dónde están las mantas? | En un armario. | En el baño. | En casa del vecino. || <En el armario del pasillo.>
V ¿Qué no debe hacer Amina? | Usar el horno y la lavadora juntos. | Usar el horno por la noche. | Cerrar la puerta del baño. || Da går sikringene: <saltan los plomos>.
S Es mejor cerrar el grifo con cuidado. | V || <Si lo cierras con fuerza, gotea más.> <Gotear> = dryppe.
v Hvorfor skal Amina si nei til naboen? | Den som skriver, har smakt likøren før. | Naboen er farlig. | Likøren er svært dyr. || <Te lo digo por experiencia.>
# El trato
~ **el trato** avtalen, **la batería** trommesettet, **bajito** lavt
Mi madre y yo tenemos un trato. Si apruebo todas las asignaturas, me comprará una batería. Si suspendo una, tendré que esperar hasta septiembre. Si suspendo dos, no hay batería este año. Mi hermano pequeño también quiere un trato: si toco bajito, no dirá nada, pero si lo despierto un domingo, esconderá los palillos. Y mi padre ya tiene su plan: si entra una batería en casa, él se va a vivir al garaje.
V ¿Qué necesita hacer para tener la batería? | Aprobar todo. | Pagar la mitad. | Trabajar en verano. || <Si apruebo todas las asignaturas …>
V ¿Qué pasa si suspende solo una asignatura? | Tiene que esperar. | Nunca tendrá batería. | Pierde los palillos. || <Tendré que esperar hasta septiembre.>
V ¿Qué hará el hermano si lo despiertan? | Esconder los palillos. | Llamar a la madre. | Irse al garaje. || <Esconderá los palillos.> = gjemme trommestikkene.
S El padre está muy contento con la idea. | F || Han vil flytte ut i garasjen.
v Hva slags tekst er dette? | En humoristisk fortelling om familien | En klage til skolen | En reklame for trommer || Faren som flytter til garasjen, røper tonen.`));
ferd({ id: "es11-siuno", kap: "Framtid, ønsker og høflighet", navn: "Hvis …", ikon: "si", om: "Si + nåtid: planer, regler og gode råd for det som kan skje.",
  forklar: () => [
    { t: "«Hvis» heter <si>, uten aksent. Kan det skje, står verbet etter <si> i **nåtid**, akkurat som på norsk:", f: linjer([[["Si llueve,", "bla", "hvis: presente"], ["iremos al museo.", "gronn", "følgen"]]]) },
    { t: "Den andre delen er friere. Der kan du velge:", f: tab([["Etter <Si tienes tiempo, …>", "Hva slags"], ["<… iremos a la playa.>", "plan, <futuro>"], ["<… vamos a la playa.>", "plan, <presente>"], ["<… ven a la playa.>", "oppfordring"]]) },
    { t: "Den klassiske feilen er å sette <futuro> eller <condicional> rett etter <si>:", f: feilrett([["Si tendré tiempo, iré.", "Si tengo tiempo, iré."], ["Sí quieres, vamos.", "Si quieres, vamos."]]) },
    { t: "Er det noe som **alltid** gjelder, står begge delene i nåtid: <Si mezclas azul y amarillo, sale verde.>" },
    { t: "<Si> kan også bety «om». Da er det ingen betingelse, og <futuro> er lov:", f: tab([["«hvis»", "«om»"], ["<Si viene, cenamos.>", "<No sé si vendrá.>"], ["<Si quieres, entra.>", "<Pregúntale si quiere entrar.>"]]) }
  ],
  oppgave: grader([[B.fyll(SIB), SIK.par(4), replikk(SIS), B.fyll(SIB), SIT], [B.fyll(SIB), SIK.b, av(SIX), replikk(SIS), SIK.par(5), SIT], [B.skriv(SIB), SIO.bygg, av(SIX), SIK.a, B.fylle(SIB), SIT], [B.skriv(SIB), SIO.skriv, av(SIX), B.rett(SIB), SIT, SIK.a], [SIO.skriv, B.fylle(SIB, 4), av(SIX), B.rett(SIB), SIT, B.flere(SIB)]]),
  rask: B.rask(SIB) });

/* ---------- Pluscuamperfecto: hadde gjort ---------- */
const RHA = {
  form: "«Hadde gjort» = <había, habías, había, habíamos, habíais, habían> + partisipp (<-ado, -ido>).",
  for: "<Pluscuamperfecto> er «fortida før fortida»: noe som alt var gjort da noe annet skjedde.",
  ureg: "Uregelrette partisipp: <hecho, dicho, visto, puesto, escrito, abierto, vuelto, roto, muerto, resuelto, descubierto>.",
  fast: "Partisippet etter <haber> ender alltid på <-o>. Det bøyes ikke etter hvem som gjør det.",
  sammen: "Ingenting kan stå mellom <había> og partisippet. Småordene står foran: <No lo había visto.>",
  aks: "Etter <a>, <e> og <o> får partisippet aksent: <leído, traído, oído, caído, creído>.",
  aldri: "<Nunca había …> = hadde aldri … før. Det brukes ofte når noe skjer for første gang."
};
const HAB = bank(`Cuando llegamos, la película ya [había empezado|ha empezado|habían empezado]. | Da vi kom, hadde filmen alt begynt. | for | empezar
No tenía hambre porque ya [había comido|he comido|había comida]. | Jeg var ikke sulten, for jeg hadde alt spist. | for | comer
Nunca [había visto|he visto|había veído] tanta nieve hasta ese día. | Jeg hadde aldri sett så mye snø før den dagen. | aldri | ver
Amina estaba triste: [había perdido|habían perdido|ha perdido] su anillo. | Amina var lei seg: Hun hadde mistet ringen sin. | for | perder
Los ladrones ya [se habían ido|se había ido|se han ido] cuando llegó la policía. | Tyvene hadde alt stukket av da politiet kom. | for | irse
Nos dijo que [había vivido|habíamos vivido|ha vivida] en Quito. | Hun fortalte oss at hun hadde bodd i Quito. | for | vivir
¿Tú ya [habías estado|había estado|habías sido] en Oslo antes de ese viaje? | Hadde du vært i Oslo før den reisen? | for | estar
No pude entrar: [había olvidado|he olvidado|había olvidando] las llaves. | Jeg kom meg ikke inn: Jeg hadde glemt nøklene. | for | olvidar
Mi abuela me contó que de joven [había trabajado|había trabajada|he trabajado] en un circo. | Bestemor fortalte meg at hun hadde jobbet på et sirkus som ung. | fast | trabajar
Cuando me desperté, mis padres ya [habían salido|habían salidos|había salido]. | Da jeg våknet, hadde foreldrene mine alt gått. | fast | salir
Estaba nervioso porque nunca [había hecho|había hacido|hube hacido] un examen oral. | Jeg var nervøs fordi jeg aldri hadde hatt muntlig eksamen. | ureg | hacer
Ya [habíamos cenado|habían cenado|hemos cenados], así que solo tomamos postre. | Vi hadde alt spist middag, så vi tok bare dessert. | for | cenar
La tienda [había cerrado|ha cerrado|habíamos cerrado] cinco minutos antes. | Butikken hadde stengt fem minutter før. | for | cerrar
Reconocí la casa: la [había visto|había veído|habían visto] en una foto. | Jeg kjente igjen huset: Jeg hadde sett det på et bilde. | ureg | ver
No sabía que os [habíais casado|habías casado|habíais casados]. | Jeg visste ikke at dere hadde giftet dere. | fast | casarse
El suelo estaba mojado porque [había llovido|ha llovido|había lluvido] toda la noche. | Bakken var våt fordi det hadde regnet hele natta. | for | llover
Encontré la carta que mi madre [había escrito|había escribido|habían escrito] en 1999. | Jeg fant brevet moren min hadde skrevet i 1999. | ureg | escribir
Le di las gracias porque me [había ayudado|había ayudada|ha ayudando]. | Jeg takket henne fordi hun hadde hjulpet meg. | fast | ayudar
Cuando probé el mole, me di cuenta de que nunca [había comido|había comiendo|he comido] nada igual. | Da jeg smakte mole, skjønte jeg at jeg aldri hadde spist noe lignende. | aldri | comer | había probado
Alguien [había abierto|había abrido|habían abierta] la jaula y el loro no estaba. | Noen hadde åpnet buret, og papegøyen var borte. | ureg | abrir
Mateo no contestó porque [no lo había oído|no había lo oído|lo no había oído]. | Mateo svarte ikke, fordi han ikke hadde hørt det. | sammen |
Los niños [habían roto|habían rompido|había roto] el jarrón, pero nadie dijo nada. | Barna hadde knust vasen, men ingen sa noe. | ureg | romper
El profesor me preguntó si [había leído|había leido|había leyendo] el libro. | Læreren spurte om jeg hadde lest boka. | aks | leer
A las once Camila todavía no [había vuelto|había volvido|ha vuelta]. | Klokka elleve hadde ikke Camila kommet hjem ennå. | ureg | volver
[Ya había puesto|Ya había pone|Ya había ponido] la mesa cuando me llamaron. | Jeg hadde alt dekket bordet da de ringte meg. | ureg |
Me sorprendió la noticia, porque nadie me [había dicho|había decido|habían dichos] nada. | Nyheten overrasket meg, for ingen hadde sagt noe til meg. | ureg | decir
Cuando fuimos a pagar, Carlos ya [lo había pagado|había lo pagado|había pagadolo]. | Da vi skulle betale, hadde Carlos alt betalt. | sammen |
El gato se [había escondido|había escondida|habías escondido] debajo del sofá. | Katten hadde gjemt seg under sofaen. | fast | esconderse
Habían [resuelto|resolvido|resueltos] el misterio antes que la policía. | De hadde løst mysteriet før politiet. | ureg | resolver
Antes de ese verano yo nunca [había viajado|viajaba|he viajado] sola. | Før den sommeren hadde jeg aldri reist alene. | aldri | viajar
Las plantas [habían muerto|habían morido|habían muertas] durante las vacaciones. | Plantene hadde dødd i løpet av ferien. | ureg | morir | se habían muerto
Thiago [se había caído|había caídose|se había caido] de la bici y llevaba un brazo vendado. | Thiago hadde falt av sykkelen og hadde en arm i bandasje. | aks | caerse
Cuando salió el sol, ya [habíamos llegado|habíamos llegados|hemos llegado] a la cima. | Da sola sto opp, hadde vi alt nådd toppen. | for | llegar`,
  RHA, "Hva skjedde først? Det som alt var gjort, får <había> + partisipp.");
const HAO = OV(obank(`Jeg hadde glemt det. | (Yo) lo había olvidado. = Se me había olvidado. = (Yo) me había olvidado. = (Yo) me había olvidado de eso. = (Yo) lo había olvidado ya. | he/olvidada
Toget hadde alt gått. | El tren ya había salido. = El tren había salido ya. = Ya había salido el tren. = El tren ya se había ido. = El tren ya había partido. | salida/habían
Hun hadde aldri vært i Madrid. | (Ella) nunca había estado en Madrid. = (Ella) no había estado nunca en Madrid. = (Ella) jamás había estado en Madrid. | sido/ha
Vi var trøtte fordi vi ikke hadde sovet. | Estábamos [cansados/cansadas] porque no habíamos dormido. = (Nosotros) teníamos sueño porque no habíamos dormido. | dormidos/éramos
Hadde du sett filmen før? | ¿Habías visto la película antes? = ¿Ya habías visto la película? = ¿Habías visto antes la película? = ¿Había visto la película antes? = ¿Habías visto la peli antes? | veído/has
De sa at de hadde spist. | Dijeron que habían comido. = Dijeron que ya habían comido. = (Ellos) dijeron que habían comido. = (Ellos) dijeron que ya habían comido. = (Ellas) dijeron que habían comido. | comidos/han
Da jeg kom hjem, hadde broren min vasket opp. | Cuando llegué a casa, mi hermano había fregado los platos. = Cuando llegué a casa, mi hermano ya había fregado los platos. = Cuando llegué a casa, mi hermano había lavado los platos. = Cuando llegué a casa, mi hermano ya había lavado los platos. = Cuando volví a casa, mi hermano había fregado los platos. = Cuando volví a casa, mi hermano había lavado los platos. = Mi hermano había fregado los platos cuando llegué a casa. = Cuando llegué a casa, mi hermano había fregado. | llegaba/fregados
Noen hadde åpnet døra. | Alguien había abierto la puerta. | abrido/habían
Jeg visste ikke at du hadde kommet. | (Yo) no sabía que habías venido. = (Yo) no sabía que habías llegado. = (Yo) no sabía que había venido. = (Yo) no sabía que ya habías llegado. | ha/supiera
Hun hadde skrevet tre brev den kvelden. | (Ella) había escrito tres cartas esa noche. = (Ella) había escrito tres cartas aquella noche. = Esa noche (ella) había escrito tres cartas. = Aquella noche (ella) había escrito tres cartas. = (Ella) había escrito tres cartas esa tarde. | escribido/escritas
Læreren min hadde alt forklart det. | Mi profesora ya lo había explicado. = Mi profesor ya lo había explicado. = Mi profesora lo había explicado ya. = Mi profesor lo había explicado ya. = [Mi/El] [profe/maestro] ya lo había explicado. = Mi profesora ya había explicado eso. | explicada/ha
Det var første gang jeg hadde sett havet. (begynn med <Nunca>, altså: Jeg hadde aldri sett havet) | Nunca había visto el mar. = Nunca antes había visto el mar. = Nunca había visto el mar antes. | veído/he`));
const HAF = PAR(parbank(`Tenía las manos negras = porque había arreglado la bici. || <Arreglar> = reparere.
No reconocí a mi primo = porque se había cortado el pelo. || Ny frisyre.
La casa olía muy bien = porque alguien había hecho pan. || <Olía> = det luktet.
No compramos leche = porque ya habían cerrado la tienda. || Butikken var stengt.
Paula hablaba muy bien francés = porque había vivido en Lyon. || Hun hadde bodd der.
El coche no arrancaba = porque nos habíamos quedado sin gasolina. || <Arrancar> = starte, om en motor.
El perro tenía cara de culpable = porque se había comido el jamón. || Skyldig ansikt.
Mi abuela lloraba de alegría = porque había nacido su nieta. || Barnebarnet var født.
Estábamos bronceados = porque habíamos pasado el día en la playa. || <Bronceado> = brun av sola.
Nadie entendió el final = porque el libro había perdido tres páginas. || Sidene manglet.`), { par: "Hva hadde skjedd først? Koble situasjonen til grunnen.", a: "Hva førte dette til?", b: "Hva er grunnen?" }, "", "Den ene delen er det man så. Den andre er det som hadde skjedd før.");
const HAX = spm(`v <Cuando llegué, Marta se había ido.> Hva skjedde **først**? | Marta dro. | Jeg kom. | Begge deler samtidig. | Det står det ikke noe om. || <Se había ido> = hadde dratt. Den som kom, møtte henne ikke.
v <Cuando llegué, Marta se fue.> Møttes de? | Ja, hun dro da jeg kom. | Nei, hun hadde dratt før. | Nei, hun kom aldri. | Ja, og hun ble. || To ganger <indefinido>: det ene, og så det andre.
V ¿Qué pasó antes? «Encendí la luz y vi que alguien había dormido en mi cama.» | Alguien durmió en la cama. | Encendí la luz. | Vi la cama. | Me fui a dormir. || <Había dormido> ligger lengst tilbake.
v Hva er forskjellen på <he comido> og <había comido>? | har spist, hadde spist | spiste, har spist | hadde spist, spiser | har spist, skal spise || Som på norsk: «har» og «hadde».
V Hvilken setning er riktig? | No lo había pensado. | No había lo pensado. | Lo no había pensado. | No había pensadolo. || Småordet foran <había>, og ingenting mellom <había> og partisippet.
V Hvilken setning er riktig? | Ellas habían llegado tarde. | Ellas habían llegadas tarde. | Ellas había llegado tarde. | Ellas habían llegando tarde. || Partisippet bøyes ikke etter <haber>.
F Hvilke av disse hadde skjedd **før** festen begynte? «Cuando empezó la fiesta, …» | ya habíamos comprado la bebida. ; Irene había hecho una tarta. | pusimos música. ; todos bailaron. || <Habíamos comprado, había hecho>: gjort på forhånd.
F Hvilke partisipp er riktige? | dicho ; puesto ; roto ; vuelto | escribido ; hacido || <Escrito, hecho>.
G Fyll ut teksten. | Salí tarde de casa y, cuando llegué a la parada, el autobús ya [había pasado|ha pasado|habían pasado]. Además, me [había dejado|he dejado|había dejada] el móvil en la mesa. Entonces [empezó|había empezado|ha empezado] a llover. || To ting som alt hadde skjedd, og så noe nytt: <empezó>. <Dejarse> = glemme igjen.
G Fyll ut teksten. | La casa estaba vacía. Los vecinos [se habían mudado|se han mudado|se habían mudados] en mayo y [habían dejado|habían dejada|ha dejado] solo una silla. En la silla [había|había sido|habían] una nota para mí. || Flyttet og etterlatt: før. Det siste hullet er vanlig <había> = det lå eller var.
G Fyll ut teksten. | Cuando Colón llegó a América en 1492, los mayas ya [habían construido|han construido|habían construidos] grandes ciudades. También [habían desarrollado|ha desarrollado|habían desarrollando] un calendario muy exacto y una escritura propia. || Mayaene hadde gjort det lenge før. <Una escritura> = et skriftspråk.
G Fyll ut teksten. | A los treinta años, Gabriel García Márquez todavía no [era|será|ha sido] famoso. Ya [había publicado|ha publicado|había publicada] una novela, pero casi nadie la [había leído|ha leído|había leyendo]. || García Márquez (1927–2014) ga ut sin første roman i 1955 og fikk Nobelprisen i 1982.
G Fyll ut samtalen. | —¿Por qué no me lo [dijiste|habías decido|dirás]?¶—Porque me [habían pedido|habían pedidos|habían pedida] silencio.¶—¿Y quién más lo [sabía|había sabida|supiste]? || Spørsmålet gjelder et øyeblikk i fortida. At noen ba om taushet, var før det.
G Fyll ut samtalen. | —¿Te gustó el ceviche?¶—¡Mucho! Nunca lo [había probado|he probada|habían probado].¶—¿Ni siquiera en Lima?¶—Es que nunca [había estado|había sido|he sido] allí. || <Nunca había …> = hadde aldri før. Være et sted: <estar>.
G Fyll ut meldingen. | Jonas, perdona. Ayer no te contesté porque me [había quedado|he quedada|habías quedado] dormida. Cuando vi tu mensaje, ya te [habías ido|habías ida|habíais ido]. || <Quedarse dormida> = sovne.
M Trykk på formen som er feil. | había visto / había abrido / había puesto / había hecho | 1 || <Abrir> → <abierto>.
M Trykk på formen som er feil. | habías dicho / habían vuelto / había rompido / habíamos escrito | 2 || <Romper> → <roto>.
M Trykk på setningen som er feil. | Ya se habían ido. / No había comido. / Había ya llegadas. / Nunca lo había oído. | 2 || Partisippet skal ende på <-o>: <Ya habían llegado.>
M Trykk på formen som er feil. | había leído / había oído / había vivído / había caído | 2 || Etter en konsonant er det ingen aksent: <vivido>.
T Skriv på spansk, med <haber> og partisipp: hun hadde gjort. | había hecho / ella había hecho || <Hacer> → <hecho>.
T Skriv på spansk, med <haber> og partisipp: vi hadde sett. | habíamos visto / nosotros habíamos visto / nosotras habíamos visto || <Ver> → <visto>.
T Skriv på spansk, med <haber> og partisipp: de hadde sagt. | habían dicho / ellos habían dicho / ellas habían dicho || <Decir> → <dicho>.
T Skriv partisippene: <abrir>, <romper>, <volver>. Skill med mellomrom. | abierto roto vuelto || Alle tre er uregelrette.
T Skriv partisippene: <morir>, <resolver>, <descubrir>. Skill med mellomrom. | muerto resuelto descubierto || <Descubrir> følger <cubrir>: <cubierto>.
C Har eller hadde? | har gjort: he salido ; hemos dicho ; han escrito ; ha sido / hadde gjort: había salido ; habíamos dicho ; habían escrito ; había sido || <He, has, ha …> er nåtid, <había …> er fortid.
C Regelrett partisipp eller ikke? | regelrett: hablar ; salir ; tener ; ir / uregelrett: ver ; poner ; morir ; cubrir || <Hablado, salido, tenido, ido>, men <visto, puesto, muerto, cubierto>.
R Sett hendelsene i den rekkefølgen de **skjedde**, fra først til sist. | Alguien había dejado la jaula abierta. / El loro se había escapado por la ventana. / Yo volví a casa y vi la jaula vacía. / Llamé a mi hermana para preguntarle. || <Había dejado> og <se había escapado> skjedde før jeg kom hjem. <El loro> = papegøyen.
R Sett hendelsene i den rekkefølgen de **skjedde**, fra først til sist. | Lucía había entrenado todo el invierno. / En marzo empezó la liga. / Su equipo ganó los tres primeros partidos. / El entrenador la eligió capitana. || Treningen kom før serien begynte.`);
const HAT = medArk(tekster(`# La mochila equivocada
~ **la taquilla** skapet, **la cremallera** glidelåsen, **devolver** levere tilbake
Cuando Lucía abrió la mochila en casa, no encontró sus botas de fútbol. Dentro había un libro de latín y un bocadillo de atún. Se había llevado la mochila de otra persona. Las dos eran negras y alguien las había dejado juntas delante de las taquillas. Volvió corriendo al instituto, pero el conserje ya había cerrado. Entonces sonó su móvil: un chico había encontrado su número dentro de una de las botas. Su madre lo había escrito allí cuando Lucía tenía once años.
V ¿Qué había pasado? | Lucía se había llevado otra mochila. | Alguien había robado las botas. | Lucía había perdido el móvil. || <Se había llevado la mochila de otra persona.>
V ¿Por qué no pudo entrar en el instituto? | El conserje ya había cerrado. | Había perdido la llave. | El chico estaba dentro. || <El conserje> = vaktmesteren.
V ¿Cómo encontró el chico su número? | Estaba dentro de una bota. | Estaba en el libro de latín. | Se lo dio el conserje. || <Había encontrado su número dentro de una de las botas.>
S El chico había escrito el número en la bota. | F || Det hadde moren til Lucía gjort.
v Hva skjedde **først** av alt dette? | Moren skrev nummeret i skoen. | Lucía åpnet sekken. | Gutten ringte. || Det skjedde da Lucía var elleve.
# Vecinos
~ **el sobre** konvolutten, **el pasillo** gangen, **mudarse** flytte
Durante dos años, el señor Ibáñez y yo solo nos habíamos dicho «buenos días». Yo no sabía casi nada de él. Un lunes encontré un sobre debajo de mi puerta. Se había ido esa mañana, sin decir adiós a nadie. En la carta explicaba que de joven había sido pianista y que mi guitarra le había alegrado muchas noches. También había dejado en el pasillo una caja de partituras. Nunca había tocado nada de Granados. Ahora lo toco todos los lunes.
V ¿Qué hacía el vecino de joven? | Tocaba el piano. | Vendía guitarras. | Era cartero. || <De joven había sido pianista.>
V ¿Cuándo se había ido? | El lunes por la mañana. | Hacía dos años. | El lunes por la noche. || <Se había ido esa mañana.>
S Los dos eran muy amigos. | F || De hadde bare sagt god morgen til hverandre.
V ¿Qué había en la caja? | Música escrita. | Fotos antiguas. | Una guitarra. || <Las partituras> = notene. Enrique Granados (1867–1916) var en katalansk komponist.
v Hvorfor spiller fortelleren Granados på mandager? | Som en takk eller et minne om naboen | Fordi han har undervisning da | Fordi naboen ba om det i brevet || Det står ikke rett ut, men det var en mandag naboen dro. Det kan man tolke som et minne.`));
const HAI = (r, n) => F.es.boying(r.av([["hablar", "comer", "salir", "llegar", "tener"], ["ir", "ser", "estar", "perder", "vivir"], ["hacer", "ver", "decir", "poner", "escribir"], ["volver", "abrir", "romper", "morir", "leer"], ["resolver", "descubrir", "traer", "oír", "caer"]][n - 1]), "pluscuamperfecto", n, r);
ferd({ id: "es11-hadde", kap: "Framtid, ønsker og høflighet", navn: "Hadde gjort", ikon: "había", om: "Fortida før fortida: det som alt var gjort da noe annet skjedde.",
  forklar: () => [
    { t: "Norsk har «har gjort» og «hadde gjort». Spansk gjør akkurat det samme. Bytt ut <he, has, ha …> med <había, habías, había …>:", f: tab([["", "har", "hadde"], ["jeg", "<he salido>", "<había salido>"], ["du", "<has salido>", "<habías salido>"], ["hun, han", "<ha salido>", "<había salido>"], ["vi", "<hemos salido>", "<habíamos salido>"], ["dere", "<habéis salido>", "<habíais salido>"], ["de", "<han salido>", "<habían salido>"]]) },
    { t: "Formen heter <pluscuamperfecto>, og den tar deg ett steg lenger tilbake enn resten av fortellingen:", f: tidslinje([[14, "El tren había salido.", "bla", "under"], [48, "Llegué.", "rod", "over"]], { naa: 88 }) },
    { t: "Derfor er de to setningene under ikke like:", f: tab([["Setningen", "Hva skjedde?"], ["<Cuando llegué, Ana se fue.>", "Jeg kom, og da dro hun."], ["<Cuando llegué, Ana se había ido.>", "Hun var borte da jeg kom."]]) },
    { t: "Partisippet ender alltid på <-o>, og småordene står **foran** <había>:", f: feilrett([["Ellas habían salidas.", "Ellas habían salido."], ["No había lo visto.", "No lo había visto."]]) },
    { t: "De uregelrette er de samme som før: <hecho, dicho, visto, puesto, escrito, abierto, vuelto, roto, muerto>. Nye er <resuelto> (løst) og <descubierto> (oppdaget)." }
  ],
  oppgave: grader([[B.fyll(HAB), HAI, HAF.par(4), B.fyll(HAB), HAT], [B.fyll(HAB), HAI, HAF.par(5), av(HAX), HAT, HAF.b], [B.skriv(HAB, "«hadde …»"), HAO.bygg, av(HAX), B.fylle(HAB), HAT, HAI], [B.skriv(HAB, "«hadde …»"), HAO.skriv, av(HAX), B.rett(HAB), HAT, HAI], [HAO.skriv, B.fylle(HAB, 4), av(HAX), B.rett(HAB), HAT, B.velg(HAB)]]),
  rask: B.rask(HAB) });
}
