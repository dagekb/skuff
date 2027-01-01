/* Skolen: spansk, VG1. Konjunktiven, og bygge bedre setninger. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-11.js. */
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

/* ---------- Konjunktiven: formene ---------- */
const RSF = {
  ar: "Verb på <-ar> bytter til <e>: <hable, hables, hable, hablemos, habléis, hablen>.",
  er: "Verb på <-er> og <-ir> bytter til <a>: <coma, comas, coma, comamos, comáis, coman>.",
  yo: "Start med <yo> i nåtid og ta bort <-o>: <tengo → tenga, hago → haga, digo → diga, conozco → conozca>.",
  vok: "Vokalskiftet er med, unntatt i <nosotros> og <vosotros>: <pueda, puedas, pueda, podamos, podáis, puedan>.",
  ir: "Verb på <-ir> med vokalskifte får <i> eller <u> også i <nosotros> og <vosotros>: <pidamos, durmamos, sintamos>.",
  ureg: "Seks må læres for seg: <ser → sea, ir → vaya, estar → esté, haber → haya, saber → sepa, dar → dé>.",
  skriv: "Skrivemåten endres for å beholde lyden: <buscar → busque, llegar → llegue, empezar → empiece, coger → coja>."
};
const SFB = bank(`Quiero que me [ayudes|ayudas|ayudar] con la mudanza. | Jeg vil at du skal hjelpe meg med flyttingen. | ar | ayudar | ayude
Espero que [comas|comes|comer] bien en el comedor. | Jeg håper du spiser godt i kantina. | er | comer | coma
Ojalá Amina [tenga|tiene|tena] suerte hoy. | Måtte Amina ha flaks i dag. | yo | tener
Mi padre quiere que [vuelva|vuelve|volva] antes de las doce. | Faren min vil at jeg skal komme hjem før tolv. | vok | volver
Es importante que [estés|estás|está] tranquila. | Det er viktig at du er rolig. | ureg | estar | esté
Ojalá [sea|es|esté] verdad. | Måtte det være sant. | ureg | ser
Espero que no [llueva|llueve|llova] el sábado. | Jeg håper det ikke regner på lørdag. | vok | llover
Quieren que [hagamos|hacemos|hagemos] una presentación. | De vil at vi skal holde en presentasjon. | yo | hacer
¿Quieres que te [diga|digo|dica] la verdad? | Vil du at jeg skal si deg sannheten? | yo | decir
Espero que [vayáis|vais|vaya] con cuidado. | Jeg håper dere kjører forsiktig. | ureg | ir | vayan
Ojalá nos [veamos|vemos|veemos] pronto. | Måtte vi ses snart. | yo | verse
Mamá quiere que Hugo [recoja|recoge|recoga] su cuarto. | Mamma vil at Hugo skal rydde rommet sitt. | skriv | recoger
Espero que [haya|hay|habe] sitio para todos. | Jeg håper det er plass til alle. | ureg | haber
Es necesario que [busquemos|buscamos|buscemos] otra solución. | Det er nødvendig at vi finner en annen løsning. | skriv | buscar
Quiero que Camila [conozca|conoce|conoza] a mis amigos. | Jeg vil at Camila skal bli kjent med vennene mine. | yo | conocer
Ojalá [ganen|ganan|ganar] los nuestros. | Måtte våre vinne. | ar | ganar
Espero que el médico [sepa|sabe|saba] qué me pasa. | Jeg håper legen vet hva som feiler meg. | ureg | saber
Te pido que me [escuches|escuchas|escuchar] un momento. | Jeg ber deg høre på meg et øyeblikk. | ar | escuchar
El entrenador quiere que [durmamos|dormimos|dormamos] ocho horas. | Treneren vil at vi skal sove åtte timer. | ir | dormir
Ojalá los abuelos [puedan|pueden|podan] venir en Navidad. | Måtte besteforeldrene kunne komme til jul. | vok | poder
No hace falta que [traigas|traes|tragas] nada. | Du trenger ikke ta med noe. | yo | traer | traiga
Espero que la clase [empiece|empieza|empieze] puntual. | Jeg håper timen begynner presis. | skriv | empezar
Prefiero que [salgamos|salimos|salamos] por la tarde. | Jeg vil helst at vi drar om ettermiddagen. | yo | salir
Quiero que me [des|das|dés] tu opinión. | Jeg vil at du skal si meg hva du mener. | ureg | dar
Es mejor que lo [pidáis|pedís|pedáis] por internet. | Det er best at dere bestiller det på nettet. | ir | pedir | pidan
Dile que [venga|viene|vena] a las nueve. | Si til henne at hun skal komme klokka ni. | yo | venir
Ojalá Jonas no [pierda|pierde|perda] el avión. | Bare ikke Jonas mister flyet! | vok | perder
Esperan que [lleguemos|llegamos|llegemos] a un acuerdo. | De håper at vi kommer til enighet. | skriv | llegar
Me alegro de que te [sientas|sientes|sentas] mejor. | Jeg er glad for at du føler deg bedre. | ir | sentirse
Quiero que [oigas|oyes|oyas] esta canción. | Jeg vil at du skal høre denne sangen. | yo | oír | escuches
Es raro que Mateo no [conteste|contesta|contestar]. | Det er rart at Mateo ikke svarer. | ar | contestar
No quiero que os [vayáis|vais|váis] tan pronto. | Jeg vil ikke at dere skal dra så tidlig. | ureg | irse
Espero que [sigamos|seguimos|sigemos] siendo amigos. | Jeg håper vi fortsetter å være venner. | ir | seguir
Ojalá [construyan|construyen|construan] un carril bici aquí. | Måtte de bygge en sykkelvei her. | yo | construir`,
  RSF, "Ta <yo>-formen i nåtid, fjern <-o>, og bytt vokal: <-ar> får <e>, <-er/-ir> får <a>.");
const SFP = PAR(parbank(`tenga = tener
haga = hacer || Fra <yo hago>.
ponga = poner
diga = decir || Fra <yo digo>.
vaya = ir
sea = ser
salga = salir
pueda = poder
sepa = saber
esté = estar
traiga = traer
vea = ver || Fra <yo veo>.
haya = haber
oiga = oír || Fra <yo oigo>.
quiera = querer
conduzca = conducir || Fra <yo conduzco>.
elija = elegir || Fra <yo elijo>. Skrives med <j> for å beholde lyden.
siga = seguir || Fra <yo sigo>.
caiga = caer
quepa = caber || Fra <yo quepo>.
parezca = parecer || Fra <yo parezco>.`), { par: "Hvilket verb kommer formen fra?", a: "Hvilken form i <subjuntivo> hører til dette verbet?", b: "Hvilken infinitiv hører til?" }, "", "Tenk på <yo>-formen i nåtid. Den røper stammen.");
const SFG = GR(gruppebank(`vanlig nåtid | habla ; comen ; vives ; tenemos ; hace ; pides ; van ; trabajamos ; sabe ; duermen || <Presente de indicativo>: slik ting er.
konjunktiv | hable ; coman ; vivas ; tengamos ; haga ; pidas ; vayan ; trabajemos ; sepa ; duerman || Vokalen i endelsen er byttet, og noen stammer er endret: <subjuntivo>.`), { sorter: "Vanlig nåtid eller konjunktiv (<subjuntivo>)?", hvilke: "Hvilke av disse er **#**?" }, "Hvilken infinitiv kommer den fra? Har <-ar>-verbet fått e, eller <-er/-ir>-verbet fått a?");
const SFD = (() => {   // yo-formen i presente → subjuntivo, og én setning som viser den i bruk
  const P0 = L(`tengo | tenga | tena | tenge | ha
hago | haga | hage | haca | gjøre
salgo | salga | sala | salge | gå ut
pongo | ponga | pona | ponge | sette
vengo | venga | vena | vienga | komme
digo | diga | dega | dige | si
conozco | conozca | conoza | conosca | kjenne
traigo | traiga | traya | tragua | ta med
duermo | duerma | dorma | duerme | sove
pido | pida | peda | pide | be om
miento | mienta | menta | miente | lyve
juego | juegue | juege | juega | spille
pago | pague | page | paga | betale
toco | toque | toce | toca | ta på, spille
almuerzo | almuerce | almuerze | almuerza | spise lunsj
cojo | coja | coga | coje | ta
protejo | proteja | protega | proteje | beskytte
traduzco | traduzca | traduza | traduce | oversette
elijo | elija | eliga | elije | velge
huyo | huya | hua | huye | flykte`).map(x => del(x));
  return { valg: (r, n) => { const [y, s, a, b, nb] = r.av(vindu(P0, n)); return V(`<yo ${y}> (${nb}). Hva blir formen etter <quieren que yo …>?`, s, [a, b, y], [{ t: `<yo ${y}> → <que yo ${s}>` }, { t: "Ta bort <-o>, og sett på <-e> (verb på <-ar>) eller <-a> (verb på <-er> og <-ir>). Lyden i stammen skal være den samme." }], { ...ES, hint: "Hvilken infinitiv er det? <-ar> får e, <-er> og <-ir> får a." }); },
    skriv: (r, n) => { const [y, s, , , nb] = r.av(vindu(P0, n)); return TE(`<yo ${y}> (${nb}). Skriv ferdig: <Quieren que yo ____.>`, [s, "que yo " + s, "yo " + s], [{ t: `<yo ${y}> → <que yo ${s}>` }], { ...ES, hint: "Ta bort <-o>, og bytt vokal. Lyden i stammen skal være den samme." }); } };
})();
const SFX = spm(`v Hvorfor heter det <busque> og ikke <busce>? | For å beholde k-lyden fra <buscar> | Fordi verbet er uregelrett | Fordi <qu> alltid står i konjunktiv | For å vise at det er fortid || <Ce> ville blitt uttalt med s- eller th-lyd.
v Hvorfor heter det <pague> og ikke <page>? | For å beholde den harde g-en fra <pagar> | For å vise hvor trykket ligger | Fordi u-en uttales | Fordi det er flertall || <Ge> uttales som j. U-en er stum og bare et tegn på at g-en er hard.
V Hvilken rekke er riktig bøyd? | pueda, puedas, pueda, podamos, podáis, puedan | pueda, puedas, pueda, puedamos, puedáis, puedan | poda, podas, poda, podamos, podáis, podan | puede, puedes, puede, podemos, podéis, pueden || Skiftet o → ue er ikke med i <nosotros> og <vosotros>.
V Hvilken rekke er riktig bøyd? | pida, pidas, pida, pidamos, pidáis, pidan | pida, pidas, pida, pedamos, pedáis, pidan | pide, pides, pide, pedimos, pedís, piden | peda, pedas, peda, pedamos, pedáis, pedan || Verb på <-ir> med e → i beholder i-en overalt i <subjuntivo>.
V Hvilken rekke er riktig bøyd? | esté, estés, esté, estemos, estéis, estén | este, estes, este, estemos, esteis, esten | está, estás, está, estamos, estáis, están | estea, esteas, estea, esteamos, esteáis, estean || <Estar> har trykk på endelsen, og derfor aksent.
v Hvilke to personer har **samme** form i <subjuntivo>? | <yo> og <él/ella> | <tú> og <yo> | <nosotros> og <ellos> | <vosotros> og <tú> || <Que yo coma, que ella coma>. Derfor setter man ofte inn <yo> eller <ella> når det kan misforstås.
v <Sé> og <sepa>: Hva er sammenhengen? | Begge er av <saber>, den siste er konjunktiv | Begge er av <ser>, den første er fortid | De betyr «jeg er» og «jeg vet» | Den første er fortid av den andre || <Yo sé> → <que yo sepa>. Et av de seks verbene som må læres for seg.
v <Dé> (av <dar>) har aksent. Hvorfor? | For å skille det fra <de> (av, fra) | Fordi det er fortid | Fordi trykket er på siste av to stavelser | For å skille det fra <da> || <Que me dé el libro de Paula>: to ulike ord.
v Spansk kaller formen <subjuntivo>. Har norsk noe som ligner? | Ja, i faste uttrykk som «leve kongen» og «Gud bevare meg» | Nei, norsk har aldri hatt det | Ja, alle verb som slutter på -te | Ja, formen «skulle ha» i alle setninger || «Leve» er ikke «lever»: Det er et ønske, akkurat som <¡Viva!>
C Hvilket verb? | ser: sea ; seamos ; seáis / ir: vaya ; vayamos ; vayan / ver: vea ; veamos ; vean || <Ser> → <sea>, <ir> → <vaya>, <ver> → <vea>.
C Hva har skjedd med stammen? | g eller zc fra yo-formen: tenga ; conozca ; salga / vokalskifte: piense ; cuente ; quiera / bare skrivemåten: busque ; llegue ; coja || <Tengo, conozco, salgo> røper den første gruppen.
C Hvilken person? | tú: hagas ; vivas ; estés / nosotros: hagamos ; vivamos ; estemos / ellas: hagan ; vivan ; estén || Endelsene <-s, -mos, -n> er de samme som i vanlig nåtid.
F Hvilke former er i <subjuntivo>? | escriba ; abras ; cierren | escribe ; abres ; cierran || <Escribir, abrir> får a, <cerrar> får e.
F Hvilke former er riktige? | tengamos ; vayáis ; sepan ; haya | poneamos ; podan || <Poner> → <pongamos>, <poder> → <puedan>.
M Trykk på formen som er feil. | tengas / salgas / hagas / ponas | 3 || <Pongo> → <pongas>.
M Trykk på formen som er feil. | pague / llegue / juege / apague | 2 || <Jugar> → <juegue>, med stum <u>.
M Trykk på formen som er feil. | durmamos / pidamos / sintamos / puedamos | 3 || <Poder> slutter på <-er> og følger hovedregelen: <podamos>.
M Trykk på formen som **ikke** er subjuntivo. | vivan / comen / lean / suban | 1 || <Comen> er vanlig nåtid. <Coman> er <subjuntivo>.
M Trykk på formen som **ikke** er subjuntivo. | trabaje / pregunte / corre / cante | 2 || <Corre> er vanlig nåtid av <correr>. <Subjuntivo> er <corra>.
M Trykk på formen som **ikke** er subjuntivo. | digas / pidas / vivas / cantas | 3 || <Cantas> er vanlig nåtid av <cantar>. <Subjuntivo> er <cantes>.
T Skriv nosotros-formen i subjuntivo: <ser>, <ir>, <ver>. Skill med mellomrom. | seamos vayamos veamos || Tre du møter hele tiden.
T Skriv tú-formen i subjuntivo: <hacer>, <venir>, <poner>. Skill med mellomrom. | hagas vengas pongas || Fra <hago, vengo, pongo>.
T Skriv él-formen i subjuntivo: <buscar>, <llegar>, <empezar>. Skill med mellomrom. | busque llegue empiece || <c → qu, g → gu, z → c> foran e.
T Skriv ellos-formen i subjuntivo: <dormir>, <pensar>, <pedir>. Skill med mellomrom. | duerman piensen pidan || Vokalskiftet er med i <ellos>.
T Skriv vosotros-formen i subjuntivo: <estar>, <saber>, <ir>. Skill med mellomrom. | estéis sepáis vayáis || Alle har aksent på endelsen.
G Fyll ut teksten med konjunktiv. | Mi profesora quiere que [leamos|leemos|leimos] más, que [escribamos|escribimos|escribemos] cada día y que no [tengamos|tenemos|tengemos] miedo a equivocarnos. || Tre ting hun vil **at** vi skal gjøre.
G Fyll ut teksten med konjunktiv. | Ojalá mañana [haga|hace|haza] sol, [vengan|vienen|venan] todos y nadie [olvide|olvida|olviden] traer hielo. || <Ojalá> virker på alle tre. <Nadie> er entall.
G Fyll ut meldingen med konjunktiv. | Necesito que [compres|compras|comprar] pan, que [saques|sacas|saces] al perro y que le [digas|dices|dicas] a Hugo que baje. || <Necesito que> + tre ting. <Sacar> → <saques>.
G Fyll ut samtalen med konjunktiv. | —¿Qué quieres que [hagamos|hacemos|hacamos]?¶—Quiero que [os sentéis|os sentáis|os senteis] y que me [escuchéis|escucháis|escucheis]. || <Os> forteller at det er <vosotros>.
G Fyll ut samtalen med konjunktiv. | —Espero que [estés|estás|seas] mejor.¶—Sí, pero el médico no quiere que [salga|salgo|sala] ni que [conduzca|conduzco|conduza]. || Fra <salgo> og <conduzco>.
R Lag konjunktiv av <tener> for <tú>, steg for steg. | tener / tengo / teng- / tengas || Infinitiv, <yo>-formen, ta bort <-o>, sett på ny endelse.
R Lag konjunktiv av <pedir> for <nosotros>, steg for steg. | pedir / pido / pid- / pidamos || Infinitiv, <yo>-formen, ta bort <-o>, sett på ny endelse.`);
const SFF = (r, n) => F.es.boying(r.av([["hablar", "comer", "vivir", "trabajar", "escribir"], ["tener", "hacer", "ser", "ir", "ver"], ["estar", "poder", "decir", "venir", "salir"], ["saber", "haber", "buscar", "llegar", "pedir"], ["dormir", "sentir", "empezar", "conocer", "seguir"]][n - 1]), "subjuntivo", n, r);
ferd({ id: "es11-subjform", kap: "Konjunktiven", navn: "Formene i konjunktiv", ikon: "-e -a", om: "Slik lages subjuntivo: bytt vokal, ta utgangspunkt i yo-formen, og lær seks verb utenat.",
  forklar: () => [
    { t: "Hittil har du sagt hvordan ting **er**. Når du sier hva du **vil, håper eller føler** om noe, bytter spansk form på verbet. Formen heter <subjuntivo>, konjunktiv på norsk.", f: linjer([["Marta", ["come", "bla", "slik er det"], "pescado."], ["Quiero que Marta", ["coma", "rod", "slik vil jeg ha det"], "pescado."]]) },
    { t: "Hovedregelen er et bytte av vokal: <-ar> får **e**, <-er> og <-ir> får **a**.", f: tab([["", "<hablar>", "<comer>", "<vivir>"], ["<yo>", "<habl**e**>", "<com**a**>", "<viv**a**>"], ["<tú>", "<habl**es**>", "<com**as**>", "<viv**as**>"], ["<él, ella>", "<habl**e**>", "<com**a**>", "<viv**a**>"], ["<nosotros>", "<habl**emos**>", "<com**amos**>", "<viv**amos**>"], ["<vosotros>", "<habl**éis**>", "<com**áis**>", "<viv**áis**>"], ["<ellos>", "<habl**en**>", "<com**an**>", "<viv**an**>"]]) },
    { t: "Ta alltid utgangspunkt i <yo>-formen. Da blir mange «uregelrette» verb helt greie:", f: linjer([["tengo", "→", ["teng-", "bla", "uten o"], "→", ["tenga, tengas, tengamos …", "gronn"]], ["conozco", "→", ["conozc-", "bla", "uten o"], "→", ["conozca, conozcas …", "gronn"]]]) },
    { t: "Seks verb følger ikke regelen. De er til gjengjeld blant de vanligste:", f: tab([["<ser>", "<ir>", "<estar>", "<haber>", "<saber>", "<dar>"], ["<sea>", "<vaya>", "<esté>", "<haya>", "<sepa>", "<dé>"]]) },
    { t: "Noen ganger må **skrivemåten** endres for at lyden skal bli den samme:", f: bokser([["c → qu", "<buscar → busque>, <tocar → toque>", "bla"], ["g → gu", "<llegar → llegue>, <pagar → pague>", "gronn"], ["z → c", "<empezar → empiece>", "oransje"], ["g → j", "<coger → coja>", "rod"]]) },
    { t: "Vokalskiftet følger med, men ikke i <nosotros> og <vosotros>: <pueda, podamos>. Verb på <-ir> får likevel en i eller u der: <pidamos, durmamos>." }
  ],
  oppgave: grader([[SFF, SFG.sorter(2, 3), SFD.valg, SFP.par(4), B.fyll(SFB)], [SFF, SFD.valg, SFP.par(5), B.fyll(SFB), av(SFX), SFG.sorter(2, 4)], [SFD.skriv, SFP.b, av(SFX), SFG.hvilke, B.skriv(SFB, "konjunktiv"), SFF], [SFD.skriv, B.skriv(SFB, "konjunktiv"), av(SFX), B.rett(SFB), SFP.a, SFF], [B.skriv(SFB, "konjunktiv"), av(SFX), B.rett(SFB), B.fylle(SFB, 4), SFF]]),
  rask: (r, n) => { const x = r.av(vindu(SFB, n)), o = /\[([^\]]+)\]/.exec(x.s)[1].split("|"); return { q: `<${x.s.replace(/\[[^\]]+\]/, "___")}> (${x.nb})`, svar: o[0], feil: o.slice(1) }; } });

/* ---------- Ønsker: querer que, esperar que, ojalá ---------- */
const RON = {
  que: "Ønsker man noe av **en annen**, kommer det <que> + <subjuntivo>: <Quiero que vengas>.",
  inf: "Er det **samme person** som ønsker og som gjør det, brukes infinitiv uten <que>: <Quiero venir>.",
  oja: "<Ojalá> (måtte, bare) står alene foran <subjuntivo>, med eller uten <que>.",
  hils: "I faste ønsker til andre er «jeg håper» usynlig: <¡Que te mejores! ¡Que aproveche!>",
  be: "Også etter <pedir que, preferir que, necesitar que> og <dejar que> kommer <subjuntivo>.",
  decir: "<Decir que> + <subjuntivo> er en beskjed om å gjøre noe. <Decir que> + vanlig nåtid forteller bare hva som er sant.",
  para: "<Para que> = for at, slik at. Det man vil oppnå hos en annen, står i <subjuntivo>."
};
const ONB = bank(`Quiero [aprender|que aprendo|aprenda] a tocar el bajo. | Jeg vil lære å spille bass. | inf |
Quiero que tú me [enseñes|enseñas|enseñar]. | Jeg vil at du skal lære meg det. | que | enseñar
Ojalá [haga|hace|hacer] calor en Semana Santa. | Bare det blir varmt i påsken. | oja | hacer
Espero [aprobar|que apruebo|apruebe] todo este año. | Jeg håper jeg består alt i år. | inf |
Espero que [apruebes|apruebas|aprobar] todo este año. | Jeg håper du består alt i år. | que | aprobar | apruebe
¡Que te [mejores|mejoras|mejorar] pronto! | God bedring! | hils | mejorarse
Mis padres no quieren que [conduzca|conduzco|conducir] de noche. | Foreldrene mine vil ikke at jeg skal kjøre om natta. | que | conducir
¿Quieres que te [acompañe|acompaño|acompañar] a casa? | Vil du at jeg skal følge deg hjem? | que | acompañar
Ojalá [encuentren|encuentran|encontrar] pronto al perro. | Måtte de finne hunden snart. | oja | encontrar
Camila prefiere [ir|que va|va] en bici. | Camila foretrekker å sykle. | inf |
Camila prefiere que [vayamos|vamos|ir] en bici. | Camila vil helst at vi skal sykle. | be | ir
¡Que [aproveche|aprovecha|aprovechar]! | Velbekomme! | hils | aprovechar
Te pido que no se lo [cuentes|cuentas|contar] a nadie. | Jeg ber deg om ikke å fortelle det til noen. | be | contar | digas
Espero que os [guste|gusta|gustar] la habitación. | Jeg håper dere liker rommet. | que | gustar
Dile a Hugo que [baje|baja|bajar] la basura. | Si til Hugo at han skal gå ned med søpla. | decir | bajar
Necesitamos que alguien nos [lleve|lleva|llevar] al aeropuerto. | Vi trenger at noen kjører oss til flyplassen. | be | llevar
¡Que [tengas|tienes|tener] buen viaje! | God tur! | hils | tener | tenga
Ojalá no [haya|hay|haber] examen mañana. | Bare det ikke er prøve i morgen. | oja | haber
Mi abuela quiere que la [llame|llamo|llamar] más. | Bestemor vil at jeg skal ringe henne oftere. | que | llamar
Deja que [pase|pasa|pasas] la señora, por favor. | La damen komme forbi, er du snill. | be | pasar
No quiero [molestar|que molesto|moleste]. ¿Puedo pasar? | Jeg vil ikke forstyrre. Kan jeg komme inn? | inf |
Te lo repito para que no lo [olvides|olvidas|olvidar]. | Jeg sier det en gang til, så du ikke glemmer det. | para | olvidar
¡Que lo [paséis|pasáis|pasar] bien, chicos! | Kos dere, folkens! | hils | pasar | pasen
Amina espera que su prima [consiga|consigue|conseguir] el visado. | Amina håper at kusina får visum. | que | conseguir
Mi jefe me pide que [sonría|sonrío|sonreír] más a los clientes. | Sjefen ber meg smile mer til kundene. | be | sonreír
Jonas dice que su hermana [está|esté|estar] enferma. | Jonas sier at søsteren hans er syk. | decir |
El profe nos dice que [guardemos|guardamos|guardar] los móviles. | Læreren sier at vi skal legge bort mobilene. | decir | guardar
Hablo despacio para que me [entiendas|entiendes|entender]. | Jeg snakker sakte så du skal forstå meg. | para | entender | entienda
Hablo despacio para [no equivocarme|que no me equivoco|no me equivoque]. | Jeg snakker sakte for ikke å si feil. | paraI |
Ojalá Thiago [se quede|se queda|quedarse] otro año en Oslo. | Måtte Thiago bli et år til i Oslo. | oja | quedarse
¿Prefieres que te lo [explique|explico|explicar] en inglés? | Vil du heller at jeg skal forklare det på engelsk? | be | explicar
Deseamos que [sean|son|ser] muy felices juntos. | Vi ønsker at de skal bli veldig lykkelige sammen. | que | ser
Quiero que esta historia [acabe|acaba|acabar] bien. | Jeg vil at denne historien skal ende godt. | que | acabar | termine
Los vecinos piden que no [hagamos|hacemos|hacer] ruido después de las once. | Naboene ber om at vi ikke bråker etter elleve. | be | hacer
Ojalá te [den|dan|dar] la beca. | Måtte du få stipendet. | oja | dar | concedan`,
  { ...RON, paraI: "Samme person i begge ledd: <para> + infinitiv. To ulike: <para que> + <subjuntivo>." }, "Hvem ønsker, og hvem skal gjøre det? Er det samme person, blir det infinitiv.");
const ONO = OV(obank(`Jeg vil at du skal komme. | (Yo) quiero que vengas. = (Yo) quiero que vengas tú. = (Yo) quiero que tú vengas. = (Yo) quiero que venga. | vienes/venir
Jeg vil komme. | (Yo) quiero venir. = (Yo) quiero ir. | que/venga || Samme person: infinitiv, og ikke noe <que>.
Jeg håper det går bra med deg. | (Yo) espero que estés bien. = (Yo) espero que te vaya bien. = (Yo) espero que esté bien. = (Yo) espero que todo te vaya bien. = (Yo) espero que te encuentres bien. = (Yo) espero que te vaya todo bien. = (Yo) espero que todo vaya bien. | estás/seas
Måtte vi vinne på lørdag. | Ojalá ganemos el sábado. = Ojalá que ganemos el sábado. = Ojalá el sábado ganemos. | ganamos/que
God tur! (til én venn, med <tener>) | ¡Que tengas buen viaje! = ¡Que tengas un buen viaje! = ¡Que tenga buen viaje! = ¡Que tenga un buen viaje! = Que tengas buen viaje. | tienes/haya
Moren min vil at jeg skal rydde rommet. | Mi madre quiere que (yo) ordene [mi/el] cuarto. = Mi madre quiere que (yo) recoja [mi/el] cuarto. = Mi madre quiere que (yo) ordene [mi/la] habitación. = Mi madre quiere que (yo) recoja [mi/la] habitación. = Mi madre quiere que (yo) limpie mi cuarto. = Mi madre quiere que (yo) limpie mi habitación. = Mi [mamá/madre] quiere que arregle mi cuarto. | ordeno/ordenar
Vil du at jeg skal åpne vinduet? | ¿Quieres que (yo) abra la ventana? = ¿Quiere que (yo) abra la ventana? | abro/abrir
Be henne ringe meg. (bruk <decir>) | Dile que me llame. = Dígale que me llame. = Dile a ella que me llame. = Dile que me llame a mí. | llama/la
Vi håper at dere liker maten. | (Nosotros) esperamos que os guste la comida. = (Nosotros) esperamos que la comida os guste. = (Nosotros) esperamos que les guste la comida. = (Nosotras) esperamos que os guste la comida. | gusta/gustáis
Jeg foretrekker at vi snakker spansk. | (Yo) prefiero que hablemos español. = (Yo) prefiero que hablemos en español. = (Yo) prefiero que hablemos castellano. = (Yo) prefiero que hablemos en castellano. | hablamos/hablar
Jeg sier det så du skal vite det. | Lo digo para que lo sepas. = Te lo digo para que lo sepas. = (Yo) lo digo para que lo sepas. = (Yo) te lo digo para que lo sepas. = Lo digo para que sepas. | sabes/saber
Vi vil ikke at noen skal være alene. | No queremos que nadie esté solo. = (Nosotros) no queremos que nadie esté solo. = No queremos que alguien esté solo. = No queremos que nadie se quede solo. = (Nosotras) no queremos que nadie esté solo. = No queremos que haya nadie solo. | está/es`));
const ONH = PAR(parbank(`¡Que aproveche! = Noen skal til å spise.
¡Que te mejores! = En venn er syk.
¡Que tengas buen viaje! = En venninne skal ut og fly.
¡Que cumplas muchos más! = Noen har bursdag. || <Cumplir años> = fylle år. Mange flere!
¡Que descanses! = En sliten kollega går hjem etter en lang dag.
¡Que lo paséis bien! = Vennene dine skal på fest.
¡Que tengas suerte! = En venn skal opp til førerprøven.
¡Que gane el mejor! = To venner skal spille finale mot hverandre. || Måtte den beste vinne!
¡Que seáis muy felices! = Et par har giftet seg.
¡Que sueñes con los angelitos! = Du ønsker et lite barn gode drømmer. || Ordrett: Måtte du drømme om de små englene.
¡Que no se repita! = Noen har gjort noe dumt. || Måtte det ikke skje igjen!
¡Que en paz descanse! = Noen er død. || Hvil i fred.`), { par: "Når sier du hva? Koble ønsket til situasjonen.", a: "Hva sier du på spansk?", b: "Når sier man dette?" }, "b", "Se på verbet: <aprovechar, mejorarse, descansar, cumplir …>");
const ONG = GR(gruppebank(`infinitiv | Quiero ____ (bailar, yo) ; Espero ____ (llegar, yo) ; Amina prefiere ____ (esperar, ella) ; Necesitamos ____ (dormir, nosotros) ; Ahorro para ____ (viajar, yo) || Samme person gjør begge deler.
que + konjunktiv | Quiero ____ (bailar, tú) ; Espero ____ (llegar, ellos) ; Amina prefiere ____ (esperar, yo) ; Necesitamos ____ (dormir, el bebé) ; Ahorro para ____ (viajar, mi hija) || To forskjellige personer.`), { sorter: "I parentesen står verbet og **hvem** som skal gjøre det. Hva må stå i hullet?", hvilke: "Hvor må det stå **#**?" }, "Er det samme person i begge deler av setningen?");
const ONS = samtaler(`@ En klassekamerat er hjemme med feber.
Mateo: Tengo treinta y nueve de fiebre.
Tú: …
= ¡Qué mal! Que te mejores. | ¡Qué mal! Que te mejoras. | ¡Qué mal! Que aproveche. || <Que te mejores> = god bedring.
@ Foreldrene til Lucía setter seg til bords.
Padre: Bueno, vamos a cenar.
Tú: …
= ¡Que aproveche! | ¡Que os mejoréis! | ¡Que aprovecha! || <Que aproveche> = velbekomme.
@ Læreren spør hva dere vil gjøre i siste time.
Profesora: ¿Qué queréis hacer hoy?
Tú: …
= Yo quiero que veamos una película. | Yo quiero que vemos una película. | Yo quiero vemos una película. || Du vil at **alle** skal gjøre noe: <que veamos>.
@ En venn skal flytte til Chile.
Jonas: Me voy mañana. Un año entero.
Tú: …
= Espero que nos escribas mucho. | Espero que nos escribes mucho. | Espero nos escribir mucho. || Jeg håper **du** skriver: <que> + <subjuntivo>.
@ Du står med en tung eske.
Vecina: ¿Te ayudo?
Tú: …
= Sí, gracias. Solo necesito que me abras la puerta. | Sí, gracias. Solo necesito que me abres la puerta. | Sí, gracias. Solo necesito me abrir la puerta. || Hun skal åpne: <que me abras>.
@ Dere venter på karakterene.
Irene: Salen a las doce. ¡Qué nervios!
Tú: …
= Ojalá sean buenas. | Ojalá son buenas. | Ojalá ser buenas. || <Ojalá> + <subjuntivo>.
@ Bestemor Carmen vil gi deg mer mat.
Abuela Carmen: ¿Quieres que te ponga más arroz?
Tú: …
= No, gracias, de verdad. Estaba buenísimo. | No, quiero que no más arroz, gracias. | Sí, que aproveche más arroz. || <Poner> brukes om å legge mat på tallerkenen.
@ Søsteren til en venn er sur.
Hugo: ¿Qué le digo a mi hermana?
Tú: …
= Dile que lo sientes. | Dile que lo sientas. | Dile que lo sentir. || Her **forteller** han noe som er sant: vanlig nåtid. <Que lo sientas> ville betydd at hun skal angre, eller føle det.`);
const ONX = spm(`V Jonas vil at **Amina** skal synge. Hva sier han? | Quiero que Amina cante. | Quiero cantar, Amina. | Quiero que Amina canta. | Quiero a Amina cantar. || To personer: <que> + <subjuntivo>.
V Jonas vil synge **selv**. Hva sier han? | Quiero cantar. | Quiero que canto. | Quiero que cante yo. | Quiero que cantar. || Samme person: infinitiv.
v <Quiero que te quedes.> Hva betyr det? | Jeg vil at du skal bli. | Jeg vil bli. | Jeg vil at hun skal dra. | Jeg elsker at du er stille. || <Quedarse> = bli værende.
v <Dice que vienes.> og <Dice que vengas.> Hva betyr den **andre**? | Hun sier at du skal komme. | Hun sier at du kommer. | Hun sier at hun kommer. | Hun spør om du kommer. || <Vengas> gjør det til en beskjed.
v Hvor kommer ordet <ojalá> fra? | Fra arabisk: «om Gud vil» | Fra latin: «i øyet» | Fra engelsk «oh yeah» | Fra baskisk: «i morgen» || Araberne styrte deler av Den iberiske halvøya fra 711 til 1492, og mange ord er igjen.
v Hvorfor står det <subjuntivo> i <¡Que tengas suerte!>? | Det står et usynlig <espero> eller <deseo> foran | Alle utrop må ha det | <Suerte> krever det | <Que> krever det alltid || Et ønske til en annen. Etter <que> ellers kan det like gjerne stå vanlig nåtid: <Sé que vienes>.
v Norsk: «Jeg vil **ha** en kaffe» og «Jeg vil **at du** skal ta en kaffe». Hvor trengs <subjuntivo>? | Bare i den andre | Bare i den første | I begge | I ingen av dem || <Quiero un café. Quiero que te tomes un café.>
F Hvilke setninger er riktige? | Espero que vengáis. ; Esperamos llegar a tiempo. ; Ojalá venga Sonia. | Espero que venís. ; Ojalá viene Sonia. || <Esperar que> og <ojalá> + <subjuntivo>.
F Etter hvilke uttrykk må verbet stå i <subjuntivo>? | quiero que … ; ojalá … ; para que … ; te pido que … | sé que … ; veo que … || <Saber> og <ver> forteller hva som er sant.
G Fyll ut samtalen. | —¿Qué quieres [hacer|que hago|haces] el domingo?¶—Quiero que [vayamos|vamos|ir] al mar.¶—Vale, pero espero que no [llueva|llueve|llover]. || Først samme person, så to ulike, så et håp.
G Fyll ut samtalen. | —Mamá quiere que [pongas|pones|poner] la mesa.¶—¿Yo? Dile que la [ponga|pone|poner] Hugo.¶—Hugo prefiere [cocinar|que cocina|cocine]. || Hun vil at du, be henne si at Hugo, og til slutt samme person.
G Fyll ut meldingen. | Queridos abuelos: Espero que [estéis|estáis|estar] bien. Os escribo para [contaros|que cuento|os cuente] una cosa. Ojalá [podáis|podéis|poder] venir en mayo. || Håp for dere, hensikt med samme person, og et ønske.
G Fyll ut meldingen. | Thiago, los del grupo quieren que [toques|tocas|tocar] con ellos en mayo. Necesitan que les [contestes|contestas|contestar] hoy. ¡Que [tengas|tienes|tener] suerte! || Tre ønsker til en annen.
G Fyll ut teksten. | Los padres de Paula quieren que [estudie|estudia|estudiar] Derecho. Ella quiere [ser|que sea|sea] cocinera. Yo solo espero que no [discutan|discuten|discutir] más. || <Derecho> = jus. Hvem er det som vil, og hvem skal gjøre det?
G Fyll ut teksten. | El cartel pide que no [demos|damos|dar] de comer a las palomas, que [recojamos|recogemos|recoger] la basura y que [respetemos|respetamos|respetar] el silencio. || Skiltet ber om at **vi** gjør tre ting.
M Trykk på setningen som er feil. | Ojalá llueva. / Espero que llueva. / Quiero que llueve. / Parece que llueve. | 2 || <Quiero que llueva.> <Parece que> forteller hvordan det ser ut.
M Trykk på setningen som er feil. | Quiero dormir. / Quiero que duermas. / Quiero que yo duerma. / Quiero que duerma el niño. | 2 || Samme person: <Quiero dormir.>
M Trykk på setningen som er feil. | Te pido que vuelvas. / Te digo que vuelvas. / Te quiero que vuelvas. / Ojalá vuelvas. | 2 || <Quiero que vuelvas>, uten <te>. <Te quiero> = jeg er glad i deg.
T Gjør setningen til et ønske for en annen: <Quiero descansar.> → <Quiero que (tú) ____.> | descanses || <-ar> får e.
T Gjør setningen til et ønske for en annen: <Espero ganar.> → <Espero que (vosotros) ____.> | ganéis || <-ar> får e, med aksent.
T Skriv ferdig: <¡Ojalá (nosotros, tener) ____ suerte!> | tengamos || Fra <tengo>.
C Sier setningen hvordan det **er**, eller hva noen **ønsker**? | slik er det: Sé que comes carne. ; Dicen que nieva. ; Veo que estás mejor. / et ønske: Espero que comas carne. ; Ojalá nieve. ; Quiero que estés mejor. || Formen på verbet røper det.
W Ønsk en venninne god bedring. | ¡Que te mejores pronto! = ¡Que te mejores! = ¡Que te mejores mucho! = ¡Que te pongas bien! = ¡Que te recuperes pronto! = Espero que te mejores pronto. | mejoras || Fast uttrykk med <subjuntivo>.
R Sett samtalen i rekkefølge. | —Estoy buscando piso con dos amigas. / —¿Y qué queréis, algo céntrico? / —Queremos que esté cerca del metro, pero que no sea ruidoso. / —Pues ojalá encontréis algo así. ¡Yo llevo un año! || Situasjonen, spørsmålet, kravene, og et tørt ønske til slutt.`);
ferd({ id: "es11-onske", kap: "Konjunktiven", navn: "Ønsker og håp", ikon: "ojalá", om: "Querer que, esperar que og ojalá, og når infinitiven er nok.",
  forklar: () => [
    { t: "Første store bruk av konjunktiv: **ønsker**. Spør deg hvem som ønsker, og hvem som skal gjøre det.", f: linjer([["Quiero", ["dormir", "bla", "jeg vil, og jeg sover"], "."], ["Quiero", ["que duermas", "rod", "jeg vil, men du sover"], "."]]) },
    { t: "Samme person: **infinitiv**. To forskjellige: **que + konjunktiv**. Det gjelder etter alle disse:", f: tab([["Uttrykk", "Samme person", "En annen"], ["<querer>", "<Quiero ir.>", "<Quiero que vayas.>"], ["<esperar>", "<Espero ganar.>", "<Espero que ganes.>"], ["<preferir>", "<Prefiero salir.>", "<Prefiero que salgamos.>"], ["<para>", "<para entender>", "<para que entiendas>"]]) },
    { t: "<Ojalá> er et ønske i ett ord, fra arabisk. Verbet kommer rett etter, alltid i konjunktiv: <Ojalá haga sol.> (Bare det blir sol.)" },
    { t: "Mange hilsener er ønsker der «jeg håper» er usynlig:", f: tab([["<¡Que te mejores!>", "God bedring!"], ["<¡Que aproveche!>", "Velbekomme!"], ["<¡Que tengas buen viaje!>", "God tur!"], ["<¡Que lo paséis bien!>", "Kos dere!"]]) },
    { t: "<Decir> har to ansikter. Forteller man noe, er det vanlig nåtid. Ber man om noe, er det konjunktiv:", f: bokser([["<Dice que vienes.>", "Hun sier at du kommer.", "bla"], ["<Dice que vengas.>", "Hun sier at du skal komme.", "rod"]]) }
  ],
  oppgave: grader([[B.fyll(ONB), ONH.par(4), ONG.sorter(2, 2), replikk(ONS), B.fyll(ONB)], [B.fyll(ONB), ONG.sorter(2, 3), ONH.a, av(ONX), replikk(ONS), B.velg(ONB)], [B.skriv(ONB), ONO.bygg, av(ONX), ONH.a, B.fylle(ONB), ONG.hvilke], [B.skriv(ONB), ONO.skriv, av(ONX), B.rett(ONB), replikk(ONS)], [ONO.skriv, B.fylle(ONB, 4), av(ONX), B.rett(ONB), B.skriv(ONB)]]),
  rask: B.rask(ONB) });

/* ---------- Følelser og vurderinger ---------- */
const RFE = {
  fol: "Sier du hva du **føler** om det noen andre gjør, kommer det <que> + <subjuntivo>: <Me alegra que estés aquí>.",
  vur: "<Es> + vurdering + <que>: <es importante, necesario, normal, raro, mejor, una pena que …> gir <subjuntivo>.",
  inf: "Gjelder det samme person, eller alle og ingen bestemt, brukes **infinitiv**: <Me alegra verte. Es importante dormir>.",
  sant: "<Es verdad, es cierto, está claro, seguro que> sier bare at noe **er sant**. Da er det vanlig nåtid.",
  por: "Etter <porque> står vanlig nåtid. Det er bare en grunn.",
  plass: "<Me molesta que …> virker som <gustar>: Det som plager, er hele setningen etter <que>, og verbet er entall.",
  de: "<Estar contento de que>, <tener miedo de que> og <alegrarse de que> har <de> foran <que>."
};
const FEB = bank(`Me alegra que [estés|estás|estar] aquí. | Det gleder meg at du er her. | fol | estar | esté
Es importante que todos [voten|votan|votar]. | Det er viktig at alle stemmer. | vur | votar
Me alegra [verte|que te veo|te vea]. | Det gleder meg å se deg. | inf |
Me molesta que la gente [hable|habla|hablen] en el cine. | Det irriterer meg at folk snakker på kino. | fol | hablar
Es verdad que el español [es|sea|ser] útil. | Det er sant at spansk er nyttig. | sant | ser
Es necesario que [lleguéis|llegáis|llegar] puntuales. | Det er nødvendig at dere kommer presis. | vur | llegar | lleguen / estéis
Es importante [beber|que beber|beba] agua cuando hace calor. | Det er viktig å drikke vann når det er varmt. | inf |
¡Qué pena que no [puedas|puedes|poder] venir! | Så synd at du ikke kan komme! | fol | poder | pueda
Es normal que [tengas|tienes|tener] miedo antes de saltar. | Det er normalt at du er redd før du hopper. | vur | tener | tenga
A mi abuela le encanta que la [visitemos|visitamos|visitar]. | Bestemor elsker at vi besøker henne. | fol | visitar
Está claro que Jonas [sabe|sepa|saber] cocinar. | Det er tydelig at Jonas kan lage mat. | sant | saber
Me sorprende que no [conozcas|conoces|conocer] esa canción. | Det overrasker meg at du ikke kjenner den sangen. | fol | conocer | conozca
Es mejor que lo [hablemos|hablamos|hablar] mañana. | Det er best at vi snakker om det i morgen. | vur | hablar | discutamos
Siento mucho que tu perro [esté|está|estar] enfermo. | Jeg er veldig lei for at hunden din er syk. | fol | estar
No me gusta que me [digas|dices|decir] mentiras. | Jeg liker ikke at du lyver for meg. | fol | decir | cuentes
Seguro que Camila [gana|gane|ganar] la carrera. | Camila vinner helt sikkert løpet. | sant | ganar | ganará
Es raro que no [haya|hay|haber] nadie en la calle. | Det er rart at det ikke er noen ute på gata. | vur | haber
Me da rabia que los deberes no [cuenten|cuentan|contar] para la nota. | Det gjør meg sint at leksene ikke teller på karakteren. | fol | contar
Me preocupa que mi hermano no [salga|sale|salir] de su cuarto. | Det bekymrer meg at broren min ikke kommer ut av rommet sitt. | fol | salir
Es una suerte que [vivamos|vivimos|vivir] cerca del mar. | Det er flaks at vi bor nær havet. | vur | vivir
Estoy contenta porque Amina [viene|venga|venir] hoy. | Jeg er glad fordi Amina kommer i dag. | por | venir | vendrá
Estoy contenta de que Amina [venga|viene|venir] hoy. | Jeg er glad for at Amina kommer i dag. | de | venir
Me da igual que los demás [piensen|piensan|pensar] otra cosa. | Det er det samme for meg at de andre mener noe annet. | fol | pensar | opinen
Es increíble que un niño de seis años [lea|lee|leer] así. | Det er utrolig at en seksåring leser sånn. | vur | leer
Tengo miedo de que el coche no [arranque|arranca|arrancar]. | Jeg er redd for at bilen ikke vil starte. | de | arrancar
Es cierto que los jóvenes [duermen|duerman|dormir] poco. | Det stemmer at unge sover lite. | sant | dormir
Nos hace ilusión que los abuelos [pasen|pasan|pasar] aquí el verano. | Vi gleder oss over at besteforeldrene er her i sommer. | fol | pasar
No es justo que siempre [friegue|friega|fregar] yo los platos. | Det er ikke rettferdig at det alltid er jeg som vasker opp. | vur | fregar | lave
Me encanta que mi ciudad [tenga|tiene|tener] tantos parques. | Jeg elsker at byen min har så mange parker. | fol | tener
Basta con que [firme|firma|firmar] uno de los dos. | Det holder at én av de to skriver under. | vur | firmar
Me extraña que Mateo no [haya|ha|haber] llamado. | Jeg synes det er rart at Mateo ikke har ringt. | fol | haber
Es probable que [cierren|cierran|cerrar] el puerto por el viento. | Det er sannsynlig at de stenger havna på grunn av vinden. | vur | cerrar
Les fastidia que sus hijos [jueguen|juegan|jugar] hasta las tres. | Det ergrer dem at barna spiller til klokka tre. | fol | jugar
Es obvio que no [quieres|quieras|querer] hablar de eso. | Det er åpenbart at du ikke vil snakke om det. | sant | querer
Más vale que nos [vayamos|vamos|ir] ya. | Det er best vi drar nå. | vur | irse
Me pone nervioso que el avión [se mueva|se mueve|moverse] tanto. | Det gjør meg nervøs at flyet rister så mye. | fol | moverse`,
  RFE, "Forteller setningen at noe er sant, eller hva noen føler eller mener om det?");
const FEO = OV(obank(`Det er viktig at du leser. (<leer>) | Es importante que leas. = Es importante que lea. = Es importante que tú leas. | lees/leer
Det er viktig å lese. | Es importante leer. = Leer es importante. | leas/que || Ingen bestemt person: infinitiv.
Så synd at du ikke kommer! | ¡Qué pena que no vengas! = ¡Qué lástima que no vengas! = ¡Qué pena que no venga! = Es una pena que no vengas. = Es una lástima que no vengas. | vienes/venir
Jeg er glad for at du er her. | Me alegro de que estés aquí. = Me alegra que estés aquí. = Estoy [contento/contenta] de que estés aquí. = (Yo) me alegro de que estés aquí. = Me alegro de que esté aquí. = Me alegro que estés aquí. = (Yo) estoy feliz de que estés aquí. | estás/eres
Det er sant at hun snakker fort. | Es verdad que (ella) habla rápido. = Es cierto que (ella) habla rápido. = Es verdad que (ella) habla deprisa. = Es cierto que (ella) habla deprisa. = Es verdad que (ella) habla muy rápido. | hable/hablar
Det er normalt at babyer gråter. | Es normal que los bebés lloren. = Es normal que los [niños/bebés] lloren. = Es normal que lloren los bebés. | lloran/llorar
Jeg liker ikke at du røyker. | No me gusta que fumes. = No me gusta que fume. = No me gusta que tú fumes. | fumas/fumar
Det er best at vi venter. | Es mejor que esperemos. = Lo mejor es que esperemos. = Más vale que esperemos. = Será mejor que esperemos. | esperamos/esperar
Det irriterer meg at de alltid kommer for sent. | Me molesta que siempre lleguen tarde. = Me molesta que lleguen siempre tarde. = Me fastidia que siempre lleguen tarde. = Me irrita que siempre lleguen tarde. = Me molesta que lleguen tarde siempre. = Me da rabia que siempre lleguen tarde. = Me molesta que siempre vengan tarde. | llegan/llegar
Det er nødvendig å bestille bord. | Es necesario reservar mesa. = Es necesario reservar una mesa. = Hay que reservar mesa. = Hay que reservar una mesa. = Hace falta reservar mesa. = Hace falta reservar una mesa. = Es necesario hacer una reserva. = Hay que hacer una reserva. | reserve/que
Det er rart at ingen svarer. | Es raro que nadie conteste. = Es raro que no conteste nadie. = Es raro que nadie responda. = Es extraño que nadie conteste. = Es extraño que nadie responda. = Es raro que no responda nadie. = ¡Qué raro que nadie conteste! | contesta/alguien
Det er flott at dere snakker så mange språk. | Es genial que habléis tantos idiomas. = Es estupendo que habléis tantos idiomas. = Es fantástico que habléis tantos idiomas. = Es genial que hablen tantos idiomas. = Es genial que habléis tantas lenguas. = Qué bien que habléis tantos idiomas. = ¡Qué bien que habléis tantos idiomas! | habláis/hablar`));
const FEG = GR(gruppebank(`det er sant (vanlig nåtid) | es verdad que … ; es cierto que … ; está claro que … ; es evidente que … ; es obvio que … ; seguro que … ; parece que … ; veo que … || Setningen forteller hvordan noe er.
en følelse eller vurdering (konjunktiv) | es una pena que … ; me alegra que … ; es raro que … ; es importante que … ; me molesta que … ; es mejor que … ; qué bien que … ; me preocupa que … || Setningen sier hva noen **synes** om det.`), { sorter: "Hva kommer etter uttrykket?", hvilke: "**#**: Hvilke uttrykk hører til her?" }, "Kan du bytte ut uttrykket med «det stemmer at»? Da er det vanlig nåtid.");
const FEK = PAR(parbank(`Me alegra que … = Det gleder meg at …
Me molesta que … = Det irriterer meg at …
Me preocupa que … = Det bekymrer meg at …
Me sorprende que … = Det overrasker meg at …
Es una pena que … = Det er synd at …
Es normal que … = Det er vanlig at …
Es necesario que … = Det er nødvendig at …
Me da igual que … = Det er det samme for meg at …
Me da miedo que … = Det skremmer meg at …
Me da vergüenza que … = Det gjør meg flau at …
Me da envidia que … = Det gjør meg misunnelig at …
Está claro que … = Det er tydelig at … || Denne får vanlig nåtid.
Más vale que … = Det er best at …
Basta con que … = Det er nok at …`), { par: "Koble uttrykket til betydningen.", a: "Hvordan sier du det på spansk?", b: "Hva betyr uttrykket?" });
const FES = samtaler(`@ En venninne fikk jobben hun ville ha.
Paula: ¡Me han dado el trabajo!
Tú: …
= ¡Qué bien que te lo hayan dado! | ¡Qué pena que te lo hayan dado! | ¡Es raro darte el trabajo a ti! || Glede: <¡Qué bien que …!> De andre svarene synes synd på henne, eller er uhøflige.
@ En fra klassen må flytte.
Mateo: Nos vamos a vivir a otra ciudad.
Tú: …
= Me da pena que te vayas. | Me da pena que te vas. | Me da pena irte. || Jeg er lei meg, **du** drar: <que te vayas>.
@ Naboen klager på støy.
Vecino: Son las dos de la mañana.
Tú: …
= Perdone. Es normal que esté enfadado. | Perdone. Es normal que está enfadado. | Perdone. Es normal estar enfadado conmigo ayer. || Vurdering om **ham**: <que esté>.
@ Dere snakker om en lærer.
Irene: Nos da demasiados deberes.
Tú: …
= Es verdad que nos da muchos, pero aprendemos. | Es verdad que nos dé muchos, pero aprendemos. | Es verdad darnos muchos, pero aprendemos. || <Es verdad que> + vanlig nåtid.
@ Faren til Lucía er bekymret.
Padre: Lucía entrena seis días por semana.
Tú: …
= Es importante que también descanse. | Es importante que también descansa. | Es importante también descansa. || Vurdering om Lucía: <subjuntivo>.
@ En venn har glemt bursdagen din.
Hugo: ¡Lo siento! ¿Te has enfadado?
Tú: …
= No, me da igual que se te haya olvidado. Pero invítame a algo. | No, me da igual que se te ha olvidado. Pero invítame a algo. | No, me da igual olvidarte. Pero invítame a algo. || <Me da igual que> + <subjuntivo>. <Se te ha olvidado> = du har glemt det.
@ Dere planlegger en biltur.
Sonia: Salimos a las cinco de la mañana.
Tú: …
= Entonces es mejor que nos acostemos pronto. | Entonces es mejor que nos acostamos pronto. | Entonces es mejor nos acostar pronto. || <Es mejor que> + <subjuntivo>, for det gjelder **oss**.
@ Ved bordet hos vertsfamilien.
Rosa: ¿Te molesta que fume en la terraza?
Tú: …
= No, no me molesta. | No, no molesto. | No, no me molestas que fumas. || Spørsmål med <¿Te molesta que …?> er en høflig måte å be om lov på.`);
const FEX = spm(`V Hvilken setning er riktig? | Es bueno que practiques cada día. | Es bueno que practicas cada día. | Es bueno que practicar cada día. | Está bueno que practicas cada día. || En vurdering om **deg**: <subjuntivo>.
V Hvilken setning er riktig? | Es verdad que hace frío. | Es verdad que haga frío. | Es verdad que hacer frío. | Es verdad hace frío. || Noe er sant: vanlig nåtid.
v <Es importante comer bien> og <Es importante que comas bien>. Hva er forskjellen? | Den første gjelder alle, den andre gjelder deg. | Den første gjelder deg, den andre gjelder alle. | Den andre er fortid. | Den første er en ordre. || Uten bestemt person: infinitiv. Med bestemt person: <que> + <subjuntivo>.
v Hvorfor er det <subjuntivo> i <Me alegra que estés aquí>? Du **er** jo her. | Setningen handler om følelsen, ikke om hvor du er. | Fordi det er usikkert om du er her. | Fordi det er framtid. | Fordi det er en skrivefeil. || Konjunktiv betyr ikke alltid «usikkert». Det viser at man mener eller føler noe om det.
v <No me hace gracia que copies.> Hva betyr det? | Jeg synes ikke det er morsomt at du kopierer. | Jeg takker deg ikke for kopien. | Det er ikke sant at du kopierer. | Jeg ler alltid når du kopierer. || <Hacer gracia> = være morsomt.
v <Me da vergüenza que mi padre cante.> Hvem er flau? | Den som snakker | Faren | Naboene | Alle som hører på || <Me da vergüenza> = jeg blir flau.
V ¿Qué frase expresa una **opinión** y no un hecho? | Es raro que no llueva. | Es verdad que no llueve. | Veo que no llueve. | Dicen que no llueve. || <Es raro que> er en vurdering. Resten er bare opplysninger.
G Fyll ut samtalen. | —Me molesta que [dejes|dejas|dejar] la puerta abierta.¶—Y a mí me molesta que [grites|gritas|gritar].¶—Es verdad que [grito|grite|gritar] mucho. Perdona. || To ting som plager, og så noe som er sant.
G Fyll ut samtalen. | —¡Qué bien que te [quedes|quedas|quedar] a comer!¶—A mí me encanta [comer|que como|coma] aquí.¶—Está claro que te [gusta|guste|gustar] el pulpo. || Glede over deg, samme person, og noe som er tydelig. <El pulpo> = blekksprut.
G Fyll ut meldingen. | Hola, Andrés: Siento que [estés|estás|estar] enfermo. Es importante que [duermas|duermes|dormir] y que no [pienses|piensas|pensar] en los exámenes. || Lei for at **du** er syk, og to råd til **deg**.
G Fyll ut meldingen. | Vecinos: Es necesario que [cerremos|cerramos|cerrar] la puerta del garaje. No es normal que [entren|entran|entrar] gatos todas las noches. || Noe som må gjøres, og en vurdering av kattene.
G Fyll ut teksten. | A mis padres les preocupa que [pase|paso|pasar] tantas horas con el móvil. Es cierto que lo [miro|mire|mirar] mucho. Pero no es justo que solo [hablen|hablan|hablar] de mí: ellos hacen lo mismo. || Bekymring, sannhet, vurdering.
G Fyll ut teksten. | Es increíble que un árbol [viva|vive|vivir] más de mil años. En Oaxaca está claro que la gente [está|esté|estar] orgullosa del suyo: es normal que todos [quieran|quieren|querer] una foto. || <El Árbol del Tule> i Mexico er kjent for den enorme stammen. Alderen er et anslag.
F Hvilke setninger er riktige? | Es raro que no escriba. ; Es verdad que no escribe. ; Es difícil escribir bien. | Es raro que no escribe. ; Es verdad que no escriba. || Vurdering, sannhet, og infinitiv uten bestemt person.
F Etter hvilke uttrykk kommer det **vanlig nåtid**? | es evidente que … ; seguro que … ; es cierto que … | es posible que … ; es fantástico que … || <Evidente, seguro, cierto>: Noe er sant.
M Trykk på setningen som er feil. | Me gusta que cantes. / Me gusta cantar. / Me gusta que cantar. / Me gustan tus canciones. | 2 || <Que> og infinitiv går ikke sammen her.
M Trykk på setningen som er feil. | Es normal que tenga sueño. / Es obvio que tiene sueño. / Es lógico que tiene sueño. / Veo que tiene sueño. | 2 || <Es lógico que> er en vurdering: <que tenga sueño>.
M Trykk på setningen som er feil. | Me alegro de que vengas. / Me alegra que vengas. / Me alegro porque vengas. / Me alegro de verte. | 2 || Etter <porque> står vanlig nåtid: <porque vienes>.
T Skriv ferdig: <Es importante que (tú, ser) ____ sincero.> | seas || <Ser> → <sea>.
T Skriv ferdig: <Me sorprende que (ellos, ir) ____ andando.> | vayan || <Ir> → <vaya>.
T Skriv ferdig: <Es verdad que (yo, ser) ____ un poco lento.> | soy || Noe som er sant: vanlig nåtid.
C Gjelder det en bestemt person? | ja: Es bueno que descanses. ; Me gusta que bailes. ; Es mejor que salgáis. / nei, eller den samme: Es bueno descansar. ; Me gusta bailar. ; Es mejor salir pronto. || Bestemt person: <que> + <subjuntivo>.
W Si at det er synd at de ikke kan komme. | Es una pena que no puedan venir. = Es una lástima que no puedan venir. | pueden || Vurdering: <subjuntivo>.
R Fra mest fornøyd til mest misfornøyd: Ordne det Irene sier om søsteren. | Me encanta que mi hermana cante. / Me gusta que cante, pero no en la ducha. / Me da igual que cante. / No soporto que cante. || <Encantar>, <gustar>, <dar igual>, <no soportar>.`);
ferd({ id: "es11-folelse", kap: "Konjunktiven", navn: "Følelser og vurderinger", ikon: "que", om: "Me alegra que, me molesta que og es importante que, og når det er nok med vanlig nåtid.",
  forklar: () => [
    { t: "Andre store bruk av konjunktiv: Du sier hva du **føler** eller **mener** om det noen gjør.", f: linjer([[["Me alegra", "gronn", "følelsen"], "que", ["estés", "rod", "konjunktiv"], "aquí."], [["Es importante", "gronn", "vurderingen"], "que", ["estudies", "rod", "konjunktiv"], "."]]) },
    { t: "Det er lett å tro at konjunktiv betyr «usikkert», men du **er** jo her når jeg sier <me alegra que estés aquí>. Poenget er at setningen handler om følelsen min, ikke om hvor du er." },
    { t: "Sier uttrykket bare at noe er **sant**, holder det med vanlig nåtid:", f: tab([["Vanlig nåtid", "Konjunktiv"], ["<Es verdad que llueve.>", "<Es una pena que llueva.>"], ["<Está claro que lo sabe.>", "<Es raro que lo sepa.>"], ["<Seguro que viene.>", "<Me alegra que venga.>"]]) },
    { t: "Er det ingen bestemt person, eller er det samme person, bruker du **infinitiv**:", f: bokser([["<Es importante dormir.>", "Det er viktig å sove. Gjelder alle.", "bla"], ["<Es importante que duermas.>", "Det er viktig at du sover.", "rod"]]) },
    { t: "To vanlige feil:", f: feilrett([["Me molesta que hablas.", "Me molesta que hables."], ["Es normal que tener miedo.", "Es normal tener miedo."]]) }
  ],
  oppgave: grader([[B.fyll(FEB), FEK.par(4), FEG.sorter(2, 3), replikk(FES), B.fyll(FEB)], [B.fyll(FEB), FEK.a, FEG.sorter(2, 4), av(FEX), replikk(FES), B.velg(FEB)], [B.skriv(FEB), FEG.hvilke, FEO.bygg, av(FEX), B.fylle(FEB), FEK.par(5)], [B.skriv(FEB), FEO.skriv, av(FEX), B.rett(FEB), replikk(FES)], [FEO.skriv, B.fylle(FEB, 4), av(FEX), B.rett(FEB), B.flere(FEB)]]),
  rask: B.rask(FEB) });

/* ---------- Tvil og mening ---------- */
const RTV = {
  creo: "<Creo que, pienso que, me parece que> forteller hva man mener er sant: vanlig nåtid.",
  no: "Med <no> foran blir det tvil: <no creo que, no pienso que, no me parece que> + <subjuntivo>.",
  duda: "<Dudo que, no estoy seguro de que, es posible que, puede que> uttrykker tvil eller mulighet: <subjuntivo>.",
  seg: "<Estoy seguro de que, no hay duda de que, sé que> uttrykker sikkerhet: vanlig nåtid.",
  quizas: "<Quizás> og <tal vez> (kanskje) foran verbet kan ha begge deler. <Subjuntivo> gjør det litt mindre sikkert. <A lo mejor> (kanskje) har alltid vanlig nåtid.",
  falso: "<No es verdad que> og <no es cierto que> avviser noe, og får <subjuntivo>. Uten <no> er det vanlig nåtid.",
  preg: "I spørsmål med <¿Crees que …?> bruker man vanligvis <indicativo>, altså vanlig form. I Mexico hører du også <subjuntivo> her.",
  inf: "Er det samme person, kan man også bruke infinitiv: <Creo tener razón>. Det er mest i skrift."
};
const TVB = bank(`Creo que [tienes|tengas|tener] razón. | Jeg tror du har rett. | creo | tener | tiene
No creo que [tengas|tienes|tener] razón. | Jeg tror ikke du har rett. | no | tener | tenga
Dudo que Hugo [diga|dice|decir] la verdad. | Jeg tviler på at Hugo sier sannheten. | duda | decir
Sé que Marta [vive|viva|vivir] por aquí. | Jeg vet at Marta bor her omkring. | seg | vivir
No creo que [nieve|nieva|nevar] en mayo. | Jeg tror ikke det snør i mai. | no | nevar
Puede que [lleguemos|llegamos|llegar] un poco tarde. | Det kan hende vi kommer litt sent. | duda | llegar
Estoy segura de que el examen [es|sea|ser] hoy. | Jeg er sikker på at prøven er i dag. | seg | ser
No estoy segura de que el examen [sea|es|ser] hoy. | Jeg er ikke sikker på at prøven er i dag. | duda | ser
Me parece que Amina [está|esté|estar] cansada. | Jeg synes Amina virker trøtt. | creo | estar
No me parece que esa película [valga|vale|valer] la pena. | Jeg synes ikke den filmen er verdt det. | no | valer
A lo mejor [vamos|vayamos|ir] al teatro el jueves. | Kanskje vi drar på teater på torsdag. | quizas | ir
Es posible que [haya|hay|haber] vida en otros planetas. | Det er mulig at det finnes liv på andre planeter. | duda | haber
No pienso que los robots [sean|son|ser] peligrosos. | Jeg tror ikke at roboter er farlige. | no | ser
No es verdad que los noruegos [nazcan|nacen|nacer] con esquís. | Det er ikke sant at nordmenn er født med ski på beina. | falso | nacer
Es verdad que en Chile [hay|haya|haber] muchos terremotos. | Det er sant at det er mange jordskjelv i Chile. | falso | haber
Dudo que el jefe nos [pague|paga|pagar] más. | Jeg tviler på at sjefen betaler oss mer. | duda | pagar
¿Crees que [lloverá|llovió|llover] mañana? | Tror du det blir regn i morgen? | preg | llover | llueve / va a llover
No hay duda de que Camila [pedalea|pedalee|pedalear] mejor que yo. | Det er ingen tvil om at Camila sykler bedre enn meg. | seg |
No creo que Jonas [sepa|sabe|saber] tu dirección. | Jeg tror ikke Jonas vet adressen din. | no | saber | conozca
Puede que Irene no [quiera|quiere|querer] hablar contigo. | Det kan hende Irene ikke vil snakke med deg. | duda | querer
Creo que Thiago [lee|lea|leer] en el metro. | Jeg tror Thiago leser på T-banen. | creo | leer
No creo que tu plan [funcione|funciona|funcionar]. | Jeg tror ikke planen din fungerer. | no | funcionar
Es imposible que [quepamos|cabemos|caber] todos en el ascensor. | Det er umulig at vi får plass alle sammen i heisen. | duda | caber
No es cierto que los gatos [vean|ven|ver] en la oscuridad total. | Det stemmer ikke at katter ser i stummende mørke. | falso | ver
Estoy convencido de que mi equipo [va|vaya|ir] a ganar. | Jeg er overbevist om at laget mitt kommer til å vinne. | seg | ir
Niego que esa foto [sea|es|ser] mía. | Jeg nekter for at det bildet er mitt. | falso | ser
Supongo que ya lo [sabéis|sepáis|saber] todos. | Jeg antar at dere alle vet det alt. | creo | saber | saben
No digo que [mientas|mientes|mentir], pero es una historia rara. | Jeg sier ikke at du lyver, men det er en rar historie. | no | mentir | mienta
Parece que la tienda [cierra|cierre|cerrar] los lunes. | Det ser ut til at butikken har stengt på mandager. | creo | cerrar
No parece que [vaya|va|ir] a mejorar. | Det ser ikke ut til at det kommer til å bli bedre. | no | ir
Dudamos que el tren [salga|sale|salir] a su hora. | Vi tviler på at toget går til rett tid. | duda | salir
No creo que [merezca|merece|merecer] la pena discutir. | Jeg tror ikke det er verdt å krangle. | no | merecer | valga
Opino que el parque [debe|deba|deber] estar abierto de noche. | Jeg mener at parken bør være åpen om natta. | creo | deber | debería
No me imagino que mi abuela [use|usa|usar] patinete. | Jeg kan ikke se for meg at bestemor bruker sparkesykkel. | no | usar`,
  RTV, "Er den som snakker, sikker, eller er det tvil? Se særlig etter <no> foran verbet.");
const TVO = OV(obank(`Jeg tror det regner. | (Yo) creo que llueve. = (Yo) creo que está lloviendo. = Me parece que llueve. = (Yo) pienso que llueve. = Me parece que está lloviendo. | llueva/llover
Jeg tror ikke det regner. | (Yo) no creo que llueva. = (Yo) no creo que esté lloviendo. = (Yo) no pienso que llueva. = No me parece que llueva. | llueve/llover
Jeg tviler på at hun kommer. | (Yo) dudo que (ella) venga. = (Yo) dudo que (ella) llegue. = (Yo) dudo de que (ella) venga. | viene/venir
Jeg er sikker på at det er her. | (Yo) estoy [seguro/segura] de que es aquí. = (Yo) estoy [seguro/segura] de que está aquí. | sea/soy
Kanskje butikken er stengt. (bruk <a lo mejor>) | A lo mejor la tienda está cerrada. = A lo mejor está cerrada la tienda. = A lo mejor la tienda ha cerrado. | esté/es
Det er mulig at jeg tar feil. (<equivocarse>) | Es posible que me equivoque. = Es posible que (yo) me equivoque. = Es posible que esté [equivocado/equivocada]. = Es posible que me esté equivocando. | equivoco/soy
Det er ikke sant at de er rike. | No es [verdad/cierto] que sean ricos. = No es [verdad/cierto] que sean ricas. = No es [verdad/cierto] que ellos sean ricos. = No es [verdad/cierto] que ellas sean ricas. | son/están
Jeg tror ikke vi har tid. | (Yo) no creo que tengamos tiempo. = (Yo) no pienso que tengamos tiempo. = (Yo) no creo que (nosotros) tengamos tiempo. | tenemos/tener
Jeg vet at du kan gjøre det. | (Yo) sé que puedes hacerlo. = (Yo) sé que lo puedes hacer. = (Yo) sé que eres capaz de hacerlo. = (Yo) sé que puede hacerlo. | puedas/conozco
Tror du de vinner? | ¿Crees que ganarán? = ¿Crees que ganan? = ¿Crees que van a ganar? = ¿Cree que ganarán? = ¿Crees que (ellos) ganarán? = ¿Piensas que ganarán? = ¿Piensas que van a ganar? = ¿Crees que ganen? = ¿Creen que ganarán? | gana/ganar
Det kan hende de ikke vet det. (bruk <puede que>) | Puede que no lo sepan. = Puede que (ellos) no lo sepan. = Puede que (ellas) no lo sepan. = Puede ser que no lo sepan. | saben/saber
Jeg sier ikke at det er lett. | (Yo) no digo que sea fácil. = (Yo) no estoy diciendo que sea fácil. = (Yo) no digo que eso sea fácil. | es/está`));
const TVG = GR(gruppebank(`sikker (vanlig form) | creo que … ; sé que … ; estoy seguro de que … ; está claro que … ; no hay duda de que … ; supongo que … ; opino que … ; a lo mejor … || Man mener at noe er slik. <A lo mejor> betyr kanskje, men har likevel vanlig form.
tvil eller avvisning (konjunktiv) | no creo que … ; dudo que … ; no estoy seguro de que … ; es posible que … ; puede que … ; no es verdad que … ; niego que … ; no pienso que … || Man tviler, holder det åpent eller avviser.`), { sorter: "Hva slags verbform kommer etter uttrykket?", hvilke: "**#**: Hvilke uttrykk hører til her?" }, "Se etter <no>, tvil og mulighet.");
const TVS = samtaler(`@ Dere diskuterer en nyhet.
Hugo: Dicen que van a prohibir los móviles en clase.
Tú: …
= No creo que lo hagan. | No creo que lo hacen. | Creo que no lo hagan. || <No creo que> + <subjuntivo>, men <creo que no> + vanlig form.
@ En venninne spør om råd.
Lucía: ¿Crees que le gusto?
Tú: …
= Estoy segura de que sí. Siempre te busca. | Dudo que sí. Siempre te busque. | Puede que sí. Siempre te busque. || <Estoy segura de que sí> = jeg er sikker på det. Noe som **er** slik, står i vanlig nåtid.
@ På togstasjonen.
Jonas: El tren sale dentro de dos minutos.
Tú: …
= Dudo que lleguemos. ¡Corre! | Dudo que llegamos. ¡Corre! | Dudo llegar. ¡Corre! || <Dudar que> + <subjuntivo>.
@ Dere ser på et gammelt bilde.
Camila: ¿Esta es tu abuela?
Tú: …
= Creo que es su hermana. | Creo que sea su hermana. | No creo que es su hermana. || <Creo que> + vanlig nåtid.
@ Noen påstår noe om nordmenn.
Mateo: Los noruegos solo coméis pescado, ¿no?
Tú: …
= No es verdad que comamos solo pescado. | No es verdad que comemos solo pescado. | Es verdad que comamos solo pescado. || Man avviser påstanden: <subjuntivo>.
@ Dere venter på Thiago.
Irene: Son las diez y no contesta.
Tú: …
= Puede que esté durmiendo. | Puede que está durmiendo. | Puede que durmiendo. || <Puede que> + <subjuntivo>.
@ Læreren spør hva du mener.
Profesora: ¿Qué opinas del uniforme escolar?
Tú: …
= Pienso que no es necesario. | Pienso que no sea necesario. | No pienso que es necesario. || Her hører <no> til <es>, ikke til <pienso>: vanlig form.
@ En klassekamerat er nervøs.
Paula: No voy a aprobar nunca.
Tú: …
= No digas eso. Yo creo que vas a aprobar. | No digas eso. Yo creo que vayas a aprobar. | No digas eso. Yo no creo que vas a aprobar. || Støtte: <yo creo que vas a …>.`);
const TVX = spm(`V Hvilken setning er riktig? | No creo que sea tarde. | No creo que es tarde. | Creo que sea tarde. | No creo que ser tarde. || <No creo que> + <subjuntivo>.
v <Creo que no viene> og <No creo que venga>. Hva er forskjellen? | Nesten samme mening, men ulik verbform | Den første er feil | Den andre betyr at hun kommer | Den første handler om i går || Se hvor <no> står. Hører det til <creo>, blir det <subjuntivo>.
v <Quizás llueve> og <Quizás llueva>. Hvilken er riktig? | Begge | Bare den første | Bare den andre | Ingen av dem || Etter <quizás> og <tal vez> kan man velge. <Subjuntivo> gjør det litt mindre sikkert.
v <A lo mejor viene Irene.> Hva betyr <a lo mejor>? | Kanskje | Det beste er at | Endelig | I beste fall ikke || <A lo mejor> har alltid vanlig form, selv om det betyr kanskje.
v <Quizás ____ mañana.> Hvilken form passer **ikke**? | <venir> | <viene> | <venga> | <vendrá> || <Quizás viene, quizás venga, quizás vendrá>: alle er i bruk. Infinitiv går ikke.
v <Dudo que sea él.> Hva mener den som snakker? | Det er nok ikke ham. | Det er helt sikkert ham. | Det må være ham. | Jeg håper det er ham. || <Dudar> = tvile.
V ¿Quién está más seguro? | Irene: «Sé que viene.» | Hugo: «Creo que viene.» | Paula: «Puede que venga.» | Jonas: «Dudo que venga.» || <Sé que> er det sikreste av de fire.
V ¿Quién cree que **no** va a venir? | Jonas: «Dudo que venga.» | Irene: «Seguro que viene.» | Hugo: «Supongo que viene.» | Paula: «Me parece que viene.» || Å tvile på noe er å tro at det ikke skjer.
G Fyll ut samtalen. | —Creo que [hay|haya|haber] un fantasma en el desván.¶—No creo que [existan|existen|existir] los fantasmas.¶—Pues puede que [sea|es|ser] tu hermano. || Først mening, så tvil, så mulighet. <El desván> = loftet.
G Fyll ut samtalen. | —¿Estás seguro de que el museo [abre|abren|abrir] hoy?¶—Creo que [sí|si], pero es posible que [cierren|cierran|cerrar] antes. || I spørsmålet er vanlig form det normale. <Es posible que> + <subjuntivo>.
G Fyll ut samtalen. | —No creo que Mateo [sepa|sabe|saber] nadar.¶—Sí que [sabe|sepa|saber]. Lo [vi|veía|vea] ayer en la piscina. || Tvil, sikkerhet, og en hendelse i går.
G Fyll ut meldingen. | Sonia, no estoy segura de que [podamos|podemos|poder] ir el viernes. Me parece que mi madre [necesita|necesite|necesitar] el coche. A lo mejor [vamos|vayamos|ir] en tren. || Usikker: <subjuntivo>. Mening og <a lo mejor>: vanlig form.
G Fyll ut teksten. | Muchos creen que los toros [odian|odien|odiar] el color rojo, pero no es verdad que lo [vean|ven|ver] como nosotros. Está claro que los animales [siguen|sigan|seguir] el movimiento. || Kveg ser ikke rødt slik vi gjør. Det er bevegelsen de reagerer på.
G Fyll ut teksten. | Algunos no creen que el cambio climático [sea|es|ser] grave. Los científicos no tienen dudas de que la temperatura [sube|suba|subir] y es posible que los veranos [sean|son|ser] aún más secos. || Tvil, sikkerhet, mulighet.
F Hvilke setninger er riktige? | No creo que llueva. ; Creo que no llueve. ; Dudo que llueva. | No creo que llueve. ; Creo que llueva. || Tvil får <subjuntivo>, mening får vanlig form.
F Hvilke setninger uttrykker **tvil**? | No pienso que funcione. ; Puede que funcione. ; No estoy seguro de que funcione. | Está claro que funciona. ; Ya verás como funciona. || <Ya verás como …> = du skal få se at …
M Trykk på setningen som er feil. | Creo que es suyo. / No creo que sea suyo. / Sé que sea suyo. / Dudo que sea suyo. | 2 || Man vet det: <Sé que es suyo.>
M Trykk på setningen som er feil. | Es posible que venga. / Es posible venir en tren. / Es posible que viene. / Puede que venga. | 2 || <Es posible que> + <subjuntivo>.
M Trykk på setningen som er feil. | A lo mejor duerme. / Supongo que duerme. / Dudo que duerme. / Parece que duerme. | 2 || <Dudo que duerma.>
T Gjør setningen til tvil: <Creo que sale hoy.> → <No creo que ____ hoy.> | salga || <Salgo> → <salga>.
T Gjør setningen til tvil: <Creo que lo hacen bien.> → <No creo que lo ____ bien.> | hagan || <Hago> → <hagan>.
T Gjør setningen til en mening: <No creo que pueda venir.> → <Creo que (ella) ____ venir.> | puede || Uten tvil: vanlig nåtid.
C Ordne svarene etter hva personen mener. | ja: Seguro que sí. ; Creo que sí. ; Claro. / kanskje: Puede ser. ; A lo mejor. ; Depende. / nei: No creo. ; Lo dudo. ; Qué va. || <Depende> = det kommer an på. <Qué va> = langt ifra.
R Fra sikrest til minst sikker. | Sé que Camila está en casa. / Creo que Camila está en casa. / Puede que Camila esté en casa. / Dudo que Camila esté en casa. || Vite, tro, holde åpent, tvile.
R Sett diskusjonen i rekkefølge. | —Yo creo que los exámenes son necesarios. / —Pues yo no creo que sirvan para aprender. / —¿Por qué no? / —Porque a la semana ya lo hemos olvidado todo. || Påstand, innvending, spørsmål, begrunnelse.
W Si at du ikke tror det er en god idé. | No creo que sea una buena idea. = No creo que sea buena idea. | es || Tvil: <subjuntivo>.`);
const TVU = PAR(parbank(`Creo que sí. = Jeg tror det.
Creo que no. = Jeg tror ikke det.
¡Qué va! = Nei, langt ifra!
Puede ser. = Det kan hende.
Lo dudo. = Det tviler jeg på.
Seguro que sí. = Helt sikkert.
Depende. = Det kommer an på.
Ni idea. = Aner ikke.
Por supuesto. = Selvfølgelig.
Supongo que sí. = Jeg antar det.
No lo tengo claro. = Jeg er ikke helt sikker.
Yo no lo veo así. = Jeg ser det ikke sånn.
Me imagino. = Det kan jeg tenke meg.
No estoy de acuerdo. = Jeg er ikke enig.`), { par: "Koble svaret til betydningen.", a: "Hva sier du på spansk?", b: "Hva betyr svaret?" });
ferd({ id: "es11-tvil", kap: "Konjunktiven", navn: "Tro og tvile", ikon: "¿sí?", om: "Creo que og no creo que, dudo que og puede que, og de tre ordene for «kanskje».",
  forklar: () => [
    { t: "Tredje store bruk av konjunktiv: **tvil**. Et lite <no> snur hele setningen:", f: linjer([[["Creo que", "bla", "jeg mener det er slik"], ["viene", "bla", "vanlig"], "."], [["No creo que", "rod", "jeg tviler"], ["venga", "rod", "konjunktiv"], "."]]) },
    { t: "Pass på hvor <no> står. <Creo que **no** viene> er fortsatt en mening om noe som er sant, og derfor vanlig form." },
    { t: "Del uttrykkene i to:", f: spalter([["sikker: vanlig form", "bla", ["<creo que>", "<sé que>", "<estoy seguro de que>", "<está claro que>"]], ["tvil: konjunktiv", "rod", ["<no creo que>", "<dudo que>", "<es posible que>", "<puede que>"]]]) },
    { t: "Spansk har flere ord for «kanskje», og de oppfører seg ulikt:", f: tab([["Ordet", "Verbet"], ["<quizás, tal vez>", "begge går: <Quizás viene. Quizás venga.>"], ["<a lo mejor>", "alltid vanlig form: <A lo mejor viene.>"], ["<puede que>", "alltid konjunktiv: <Puede que venga.>"]]) },
    { t: "Typiske feil:", f: feilrett([["No creo que es verdad.", "No creo que sea verdad."], ["Creo que sea verdad.", "Creo que es verdad."]]) }
  ],
  oppgave: grader([[B.fyll(TVB), TVU.par(4), TVG.sorter(2, 3), replikk(TVS), B.fyll(TVB)], [B.fyll(TVB), TVU.b, TVG.sorter(2, 4), av(TVX), replikk(TVS), B.velg(TVB)], [B.skriv(TVB), TVG.hvilke, TVO.bygg, av(TVX), B.fylle(TVB), TVU.a], [B.skriv(TVB), TVO.skriv, av(TVX), B.rett(TVB), replikk(TVS)], [TVO.skriv, B.fylle(TVB, 4), av(TVX), B.rett(TVB), B.flere(TVB)]]),
  rask: B.rask(TVB) });

/* ---------- Ikke gjør det! Nektende imperativ ---------- */
const RIK = {
  reg: "En oppfordring med <no> bruker alltid <subjuntivo>: <habla → no hables, come → no comas>.",
  ureg: "De korte formene gjelder bare uten <no>: <haz → no hagas, ven → no vengas, di → no digas, pon → no pongas, sal → no salgas, ten → no tengas, ve → no vayas>.",
  plass: "Med <no> foran hopper småordene fram: <dímelo → no me lo digas, siéntate → no te sientes>.",
  vos: "Til flere venner (<vosotros>): <hablad → no habléis, venid → no vengáis>.",
  ust: "<Usted> og <ustedes> bruker <subjuntivo> både med og uten <no>: <pase, no pase; pasen, no pasen>.",
  skriv: "Skrivemåten endres for å beholde lyden: <no toques, no llegues, no cojas, no empieces>."
};
const IKB = bank(`No [corras|corres|corre], el suelo está mojado. | (til en venn) Ikke løp, gulvet er vått. | reg | correr
No [abras|abres|abre] esa puerta. | (til en venn) Ikke åpne den døra. | reg | abrir
No me [mires|miras|mira] así. | (til en venn) Ikke se sånn på meg. | plass | mirar
No [hagas|haces|haz] ruido, el niño duerme. | (til en venn) Ikke bråk, barnet sover. | ureg | hacer
Perdone, no [aparque|aparca|aparces] aquí. | (til en fremmed) Unnskyld, ikke parker her. | ust | aparcar
No [vengáis|venís|venid] antes de las siete. | (til to venner) Ikke kom før klokka sju. | vos | venir | vengan
No te [preocupes|preocupas|preocupa], tenemos tiempo. | (til en venn) Ikke bekymre deg, vi har tid. | plass | preocuparse
No [toques|toces|tocas] el horno: quema. | (til en venn) Ikke ta på ovnen, den er brennvarm. | skriv | tocar
No le [digas|dices|di] nada a Camila. | (til en venn) Ikke si noe til Camila. | ureg | decir
No [tiréis|tiráis|tirad] papeles al suelo. | (til to venner) Ikke kast papir på gulvet. | vos | tirar | tiren
No [vayas|vas|ve] sola por ese camino. | (til en venninne) Ikke gå alene på den veien. | ureg | ir
Señores, no [fumen|fuman|fuméis] aquí, por favor. | (til flere fremmede) Mine herrer, ikke røyk her, er dere snille. | ust | fumar
No [pongas|pones|pon] los pies en la mesa. | (til en venn) Ikke legg føttene på bordet. | ureg | poner
No os [enfadéis|enfadáis|enfadad], era una broma. | (til to venner) Ikke bli sinte, det var en spøk. | vos | enfadarse
No [salgas|sales|sal] sin abrigo, hace dos grados. | (til en venn) Ikke gå ut uten kåpe, det er to grader. | ureg | salir
No lo [cojas|cogas|coges], es del profesor. | (til en venn) Ikke ta den, den er lærerens. | skriv | coger | toques
No se [levante|levanta|levántese], por favor. | (til en eldre dame) Ikke reis Dem, vær så snill. | ust | levantarse
No [juguéis|jueguéis|jugáis] con la comida. | (til to småsøsken) Ikke lek med maten. | skrivV | jugar | jueguen
No me [despiertes|despiertas|despierta] mañana, es sábado. | (til en venn) Ikke vekk meg i morgen, det er lørdag. | plass | despertar
No [pidas|pides|pedas] postre, hay tarta en casa. | (til en venn) Ikke bestill dessert, det er kake hjemme. | vok | pedir
No [crucen|cruzan|cruzcan] con el semáforo en rojo. | (til flere fremmede) Ikke gå over på rødt lys. | ust | cruzar
No [seas|eres|sé] tan duro contigo mismo. | (til en venn) Ikke vær så streng mot deg selv. | ser | ser
No [os durmáis|os dormís|dormíos], ya llegamos. | (til to venner) Ikke sovne, vi er snart framme. | vok | dormirse
No [llegues|lleges|llegas] tarde otra vez. | (til en venn) Ikke kom for sent igjen. | skriv | llegar
No [me lo cuentes|cuéntamelo|me lo cuentas], no he visto el final. | (til en venn) Ikke fortell det, jeg har ikke sett slutten. | plass |
No [conduzcas|conduces|conduzas] tan rápido. | (til en venn) Ikke kjør så fort. | yo | conducir
No [empecéis|empezáis|empezéis] sin nosotros. | (til to venner) Ikke begynn uten oss. | skriv | empezar | empiecen
No [traiga|trae|traya] nada, por favor. Ya hay de todo. | (til en eldre nabo) Ikke ta med noe, vær så snill. Vi har alt. | ust | traer
No [te rías|te ríes|ríete], que hablo en serio. | (til en venn) Ikke le, jeg mener det alvorlig. | vok | reírse
No se lo [des|das|da] al perro, le sienta mal. | (til en venn) Ikke gi det til hunden, den tåler det dårlig. | dar | dar
No [seáis|sois|sed] tan pesados. | (til to venner) Ikke vær så masete. | ser | ser | sean
No lo [tire|tira|tiré], todavía funciona. | (til en eldre nabo) Ikke kast den, den virker ennå. | ust | tirar
No [te vayas|te vas|vete] todavía. | (til en venn) Ikke gå ennå. | plass | irse
No [os quedéis|os quedáis|quedaos] en la puerta, pasad. | (til to venner) Ikke bli stående i døra, kom inn. | vos | quedarse`,
  { ...RIK, skrivV: "<Jugar> får <gu> foran e for å beholde den harde g-en. <Nosotros> og <vosotros> har ikke vokalskiftet: <no juguéis>.", vok: "Verb på <-ir> med vokalskifte har i eller u også her: <no pidas, no durmáis, no te rías>.", ser: "<Ser> → <sea>: <no seas, no seáis>.", yo: "Ta utgangspunkt i <yo>-formen: <conduzco → no conduzcas>.", dar: "<Dar> → <dé, des, dé, demos, deis, den>." }, "Hvem snakker man til? Med <no> foran er formen alltid <subjuntivo>.");
const IKP = PAR(parbank(`habla = no hables
come = no comas
ven = no vengas
haz = no hagas
di = no digas
pon = no pongas
sal = no salgas
ten = no tengas
ve = no vayas || Her av <ir>.
sé = no seas || Her av <ser>.
siéntate = no te sientes || <Te> hopper fram.
dámelo = no me lo des || Begge småordene hopper fram.
vete = no te vayas
venid = no vengáis || Til flere venner.
sentaos = no os sentéis || Til flere venner.
pase = no pase || Til en du sier De til: samme form.
ciérrala = no la cierres
escribidle = no le escribáis || Til flere venner.
levántese = no se levante || <Usted>.`), { par: "Koble oppfordringen til den som sier det motsatte.", a: "Hva er det motsatte, uten <no>?", b: "Hva er det motsatte, med <no>?" }, "", "Finn infinitiven først. Med <no> bruker du <subjuntivo>, og småordene står foran.");
const IKG = GR(gruppebank(`én venn (tú) | no grites ; no te muevas ; no bebas eso ; no me esperes ; no escribas aquí ; no pierdas el tiempo || Formen slutter på <-s>.
flere venner (vosotros) | no gritéis ; no os mováis ; no bebáis eso ; no me esperéis ; no escribáis aquí ; no perdáis el tiempo || Formen slutter på <-éis> eller <-áis>.
en fremmed (usted) | no grite ; no se mueva ; no beba eso ; no me espere ; no escriba aquí ; no pierda el tiempo || Formen har ikke <-s>.
flere fremmede (ustedes) | no griten ; no se muevan ; no beban eso ; no me esperen ; no escriban aquí ; no pierdan el tiempo || Formen slutter på <-n>. I Latin-Amerika brukes den til alle grupper, også venner.`), { sorter: "Hvem snakker man til?", hvilke: "Man snakker til **#**. Hvilke oppfordringer passer?" }, "Se på den siste bokstaven i verbet, og på <te, os, se>.");
const IKC = ibilde("es-casa", `tejado | No subáis ahí: las tejas están sueltas y es muy alto. | Ikke klatre opp dit: Takstinene er løse, og det er veldig høyt. || <Las tejas> = takstinene.
balcon | No te asomes tanto, que te vas a caer a la calle. | Ikke len deg så langt ut, du kommer til å falle ned på gata. || <Asomarse> = lene seg ut.
dormitorio | No enciendas la luz, que tu hermano está durmiendo. | Ikke slå på lyset, broren din sover. || Her sover man.
bano | No te duches ahora, no queda agua caliente. | Ikke dusj nå, det er ikke mer varmt vann. || <Ducharse> = dusje.
salon | No pongas los pies en el sofá. | Ikke legg føttene på sofaen. || <El sofá> står i stua.
escalera | No corras al bajar, puedes tropezar en un escalón. | Ikke løp når du går ned, du kan snuble i et trinn. || <El escalón> = trappetrinnet.
cocina | No dejes la sartén en el fuego. | Ikke la steikepanna stå på plata. || <La sartén> = steikepanna.
garaje | No aparques la moto delante del coche. | Ikke parker motorsykkelen foran bilen. || Her står kjøretøyene.
jardin | No pises las flores, las acabo de regar. | Ikke tråkk på blomstene, jeg har nettopp vannet dem. || <Pisar> = tråkke på.`);
const IKK = ibilde("es-cocina", `nevera | No la dejes abierta, que se estropea la leche. | Ikke la det stå åpent, melka blir dårlig. || <Estropearse> = bli ødelagt.
horno | No lo toques sin guantes, está a doscientos grados. | Ikke ta på den uten grytekluter, den er på to hundre grader. || 200 grader: ovnen.
cuchillo | No lo cojas por ahí, que corta mucho. | Ikke ta i den der, den er veldig skarp. || <Cortar> = skjære.
silla | No te subas ahí, usa la escalera. | Ikke klatre opp på den, bruk gardintrappa. || Noe man kan stå på, men ikke bør.
vaso | No lo llenes hasta arriba, solo quiero un poco de agua. | Ikke fyll det helt opp, jeg vil bare ha litt vann. || <Llenar> = fylle.
fregadero | No dejes ahí los platos sucios toda la noche. | Ikke la de skitne tallerkenene ligge der hele natta. || <El fregadero> = oppvaskkummen.`);
const IKS = spm(`G Fyll ut samtalen. | —¡No [entres|entras|entra]! El suelo está mojado.¶—¿Y qué hago?¶—[Espera|Esperes|Esperas] fuera y no [toques|toces|tocas] nada. || To forbud og én vanlig oppfordring til en venn.
G Fyll ut samtalen. | —Abuela, no te [levantes|levantas|levanta]. Ya voy yo.¶—Pues [trae|traigas|traes] el azúcar, y no [olvides|olvidas|olvida] las cucharas. || Med <no>: <subjuntivo>. Uten: <trae>.
G Fyll ut lappen på døra. | Vecinos: no [dejen|dejan|dejéis] la puerta abierta y no [tiren|tiran|tiréis] basura aquí. Si ven al gato, no le [den|dan|deis] comida. Gracias. || Til naboer man er høflig mot: <ustedes>, med <-n>. Det passer også med <si ven>.
G Fyll ut meldingen. | Chicos, no [vengáis|venís|venid] a las ocho, [venid|vengáis|venís] a las nueve. Y no [traigáis|traéis|traed] bebidas, que ya tengo. || Til flere venner. Samme verb, med og uten <no>.
G Fyll ut rådene til en venn. | Antes de la entrevista, no [comas|comes|come] ajo. [Llega|Llegues|Llegas] diez minutos antes y no [mires|miras|mira] el móvil. Sobre todo, no [mientas|mientes|miente]. || Fire råd. <El ajo> = hvitløken, <mentir> = lyve.
G Fyll ut reglene på museet. | No [toque|toca|toques] las obras. No [haga|hace|hagas] fotos con flash. No [corra|corre|corras]. Y [disfrute|disfruta|disfrutas] de la visita. || Skilt snakker ofte til <usted>: <-e> og <-a>, uten <-s>.
V På et skilt står det <No pise el césped.> Hvem snakker skiltet til? | Én fremmed (<usted>) | Én venn (<tú>) | Flere venner (<vosotros>) | Seg selv (<yo>) || <No pises> ville vært til en venn. <El césped> = plenen.
V Hvilken setning sier det motsatte av <Díselo>? | No se lo digas. | No díselo. | No dígaselo. | No se lo dices. || Småordene hopper fram, og verbet får <subjuntivo>.
V Hvilken setning er riktig? | No os vayáis. | No vayáisos. | No idos. | No os vais. || <Irse> til flere venner.
v På skilt står det ofte <No fumar>. Hva er det? | Infinitiv: en regel som gjelder alle | En feil: det skal stå <no fuma> | En oppfordring til én venn | Et råd man kan velge bort || Infinitiv er vanlig på skilt og i oppskrifter. I en samtale sier man <no fumes>.
v En fra Buenos Aires sier til en venn: <No te preocupes.> og <No te preocupés.> Hva er forholdet? | Begge høres i Argentina; den første er mest vanlig i skrift. | Den andre er til flere personer. | Den første er bare for Spania. | Den andre er framtid. || Med <vos> er formene uten <no> nesten alltid egne (<vení>, ikke <ven>). Med <no> bruker mange den samme formen som man bruker til <tú>. Du trenger bare å kjenne dem igjen.
v <No me digas.> sagt med store øyne betyr ofte … | Du sier ikke det! | Hold munn! | Si det til en annen! | Jeg hører ikke! || Et fast uttrykk for overraskelse.
v <No te rindas.> Hva betyr det? | Ikke gi opp. | Ikke le. | Ikke vær redd. | Ikke løp. || <Rendirse> = gi opp.
F Hvilke oppfordringer kan du si til **én venn**? | No te muevas. ; No salgas. ; No llores. | No se mueva. ; No salgáis. || <Tú>: <-s>, og <te>.
F Hvilke oppfordringer er riktige? | No lo hagas. ; Hazlo. ; No lo hagan. | No hazlo. ; Lo haz. || Bak uten <no>, foran med <no>.
M Trykk på setningen som er feil. | No comas eso. / No bebes eso. / No abras eso. / No rompas eso. | 1 || <No bebas eso.>
M Trykk på setningen som er feil. | No te caigas. / No te vayas. / No siéntate. / No te duermas. | 2 || <No te sientes.>
M Trykk på setningen som er feil. | No pongáis. / No salgáis. / No decid. / No vengáis. | 2 || <No digáis.>
T Si det motsatte til den samme personen: <Sal.> | No salgas || <Salgo> → <salgas>.
T Si det motsatte til den samme personen: <Siéntate ahí.> | No te sientes ahí || <Te> foran verbet.
T Si det motsatte til den samme personen: <Dámelo.> | No me lo des || <Me lo> foran verbet, og <dar> → <des>.
T Si det motsatte til de samme personene: <Cerrad la puerta.> | No cerréis la puerta || <Vosotros> har ikke vokalskiftet: <cerréis>.
T Si det motsatte til den samme personen: <Hable más alto.> (<usted>) | No hable más alto / No hable usted más alto || <Usted>: samme form.
C Tillatt eller forbudt? | gjør det: Pasa. ; Siéntate. ; Cógelo. / ikke gjør det: No pases. ; No te sientes. ; No lo cojas. || Småordene bak uten <no>, foran med <no>.
R Sett rådene før eksamen i rekkefølge etter når de gjelder. | No estudies toda la noche anterior. / Por la mañana, no salgas sin desayunar. / Al llegar, no hables con los que están nerviosos. / Durante el examen, no mires el reloj cada minuto. || Natta før, morgenen, framme, underveis.`);
const IKO = OV(obank(`(til en venn) Ikke rør den knappen. | No toques ese botón. = No aprietes ese botón. = No pulses ese botón. | tocas/toces
(til en venn) Ikke si noe. | No digas nada. = No cuentes nada. | dices/di
(til en venn) Ikke gå ut i kveld. | No salgas esta noche. = No salgas esta tarde. | sales/sal
(til to venner) Ikke kom for sent. | No lleguéis tarde. = No vengáis tarde. = No lleguen tarde. = No vengan tarde. | llegáis/llegad
(til en venn) Ikke bekymre deg for meg. | No te preocupes por mí. | preocupas/para
(til en eldre mann) Ikke løp. | No corra. = No corra usted. | corras/corre
(til en venn) Ikke glem meg. | No me olvides. = No te olvides de mí. | olvidas/yo
(til en venn) Ikke legg den der. (<la mochila>) | No la pongas ahí. = No la pongas allí. = No la dejes ahí. = No la dejes allí. = No la pongas allá. | pones/lo
(til to venner) Ikke vær redde. | No tengáis miedo. = No tengan miedo. = No os asustéis. | tenéis/seáis || Være redd = <tener miedo>.
(til en venn) Ikke fortell det til henne. | No se lo cuentes. = No se lo digas. = No se lo cuentes a ella. = No se lo digas a ella. | le/cuentas || <Le> + <lo> blir <se lo>.
(til to venner) Ikke gå uten meg. | No os vayáis sin mí. = No vayáis sin mí. = No se vayan sin mí. = No vayan sin mí. = No salgáis sin mí. | id/yo
(til en fremmed) Ikke gråt, vær så snill. | No llore, por favor. = Por favor, no llore. = No llore usted, por favor. | llores/llora`));
ferd({ id: "es11-ikkegjor", kap: "Konjunktiven", navn: "Ikke gjør det!", ikon: "¡no!", om: "Forbud og advarsler til én venn, flere venner og folk du sier De til.",
  forklar: () => [
    { t: "Du kan alt si <come, habla, ven>. Skal du si at noen **ikke** skal gjøre det, trenger du konjunktiv:", f: tab([["Gjør det", "Ikke gjør det"], ["<Habla.>", "<No hables.>"], ["<Come.>", "<No comas.>"], ["<Ven.>", "<No vengas.>"], ["<Haz ruido.>", "<No hagas ruido.>"]]) },
    { t: "De korte formene (<ven, haz, di, pon, sal, ten, ve>) finnes **bare** uten <no>.", f: feilrett([["No haz eso.", "No hagas eso."], ["No di nada.", "No digas nada."]]) },
    { t: "Hvem snakker du til? Endelsen sier det:", f: tab([["Til", "<hablar>", "<comer>", "<venir>"], ["én venn", "<no hables>", "<no comas>", "<no vengas>"], ["flere venner", "<no habléis>", "<no comáis>", "<no vengáis>"], ["en fremmed", "<no hable>", "<no coma>", "<no venga>"], ["flere fremmede", "<no hablen>", "<no coman>", "<no vengan>"]]) },
    { t: "I Latin-Amerika bruker man <no hablen, no coman> til alle grupper, også venner." },
    { t: "Småordene bytter plass. Uten <no> henger de bakpå, med <no> står de foran:", f: linjer([["Siénta", ["te", "rod"], "."], ["No", ["te", "rod"], "sientes."], ["Dí", ["melo", "gronn"], "."], ["No", ["me lo", "gronn"], "digas."]]) }
  ],
  oppgave: grader([[B.fyll(IKB), IKP.par(4), IKC, IKG.sorter(2, 2), B.fyll(IKB)], [B.fyll(IKB), IKP.b, IKK, IKG.sorter(3, 2), av(IKS), IKC], [B.skriv(IKB), IKP.b, IKG.sorter(4, 2), IKO.bygg, av(IKS), B.fylle(IKB)], [B.skriv(IKB), IKO.skriv, av(IKS), B.rett(IKB), IKG.hvilke], [IKO.skriv, B.fylle(IKB, 4), av(IKS), B.rett(IKB), B.skriv(IKB), IKP.b]]),
  rask: B.rask(IKB) });

/* ---------- To småord på én gang ---------- */
const RDO = {
  rek: "Personen først, tingen etterpå: <me lo, te la, nos los, os las>.",
  se: "<Le> og <les> blir til <se> foran <lo, la, los, las>: aldri <le lo>, alltid <se lo>.",
  kjonn: "Det andre ordet følger tingen: <el libro → lo, la foto → la, los vasos → los, las llaves → las>.",
  hale: "Bak infinitiv og gerundium skrives alt i ett ord, med aksent: <dártelo, explicándoselo>.",
  imp: "I en oppfordring henger begge bakpå: <dámelo, díselo>. Med <no> hopper begge fram: <no me lo des>.",
  foran: "Foran det bøyde verbet skrives de hver for seg: <te lo voy a dar>. De kan ikke stå inni verbuttrykket.",
  hel: "<Se> kan bety til ham, henne, dem eller Dem. Man legger til <a ella, a Marta> når det er uklart."
};
const DOB = bank(`¿Me dejas el boli? —Sí, [te lo|lo te|te le] dejo. | Får jeg låne kulepennen? – Ja, du får låne den. | rek |
¿Las fotos? Ya [os las|las os|os los] mandé ayer. | Bildene? Dem sendte jeg dere alt i går. | rek |
¿Le has dado las flores a tu madre? —Sí, [se las|le las|las le] he dado. | Har du gitt blomstene til moren din? – Ja, jeg har gitt henne dem. | se |
¡Qué chaqueta tan bonita! ¿[Me la|La me|Me lo] prestas? | For en fin jakke! Får jeg låne den? | rek |
Si tienes los apuntes, [mándamelos|mándalosme|me los manda] hoy. | Hvis du har notatene, så send meg dem i dag. | imp |
El secreto no [se lo|le lo|lo se] he contado a nadie. | Hemmeligheten har jeg ikke fortalt til noen. | se |
¿La tarta? [Nos la|La nos|Nos lo] comimos anoche. | Kaka? Den spiste vi opp i går kveld. | rek |
Voy a [regalártelo|lo regalarte|regalarlote] cuando acabe de leerlo. | Jeg skal gi deg den når jeg er ferdig med å lese den. | hale |
Los abuelos quieren ver el vídeo. ¿[Se lo|Les lo|Lo les] enseñas? | Besteforeldrene vil se videoen. Viser du dem den? | se |
No entiendo el ejercicio. ¿[Me lo|Lo me|Me le] explicas? | Jeg skjønner ikke oppgaven. Forklarer du meg den? | rek |
Las gafas son de Irene. [Devuélveselas|Devuélvelelas|Se devuélvelas]. | Brillene er til Irene. Gi dem tilbake til henne. | imp |
La camisa está rota. ¿Quién [te la|te lo|la te] ha roto? | Skjorta er i stykker. Hvem har ødelagt den for deg? | kjonn |
Es una sorpresa: no [se la|le la|la se] enseñes. | Det er en overraskelse: Ikke vis henne den. | se |
¿El pan? [Nos lo|Nos la|Lo nos] trae el vecino cada mañana. | Brødet? Det kommer naboen med til oss hver morgen. | kjonn |
Hugo perdió mi balón y todavía no [me lo|lo me|me la] ha devuelto. | Hugo mistet ballen min og har ikke gitt meg den tilbake ennå. | rek |
Estoy [contándoselo|se lo contando|contándolese] a Paula ahora mismo. | Jeg holder på å fortelle det til Paula akkurat nå. | hale |
La carta es para Mateo. ¿Puedes [dársela|darlela|se la dar]? | Brevet er til Mateo. Kan du gi ham det? | hale |
Las noticias malas [os las|os los|las os] diré mañana. | De dårlige nyhetene skal dere få i morgen. | kjonn |
Tu número [se lo|le lo|se le] di a Camila. ¿Te importa? | Nummeret ditt ga jeg til Camila. Gjør det noe? | se |
¿El café? [Póngamelo|Póngamela|Póngalome] para llevar, por favor. | Kaffen? Jeg vil gjerne ta den med, takk. (til en ekspeditør) | imp |
Si quieren la dirección, [se la|les la|se lo] puedo mandar a ellos. | Hvis de vil ha adressen, kan jeg sende dem den. | se |
No [me lo pidas|pídemelo|me pidas lo] otra vez. | Ikke be meg om det en gang til. | imp |
Las entradas [te las|te los|las te] he dejado en la mesa. | Billettene har jeg lagt til deg på bordet. | kjonn |
La guitarra de mi tío... al final [me la|me lo|la me] quedé yo. | Gitaren til onkelen min … til slutt ble det jeg som beholdt den. | kjonn |
¿Los zapatos? [Pruébatelos|Te pruébalos|Pruébalote] antes de comprarlos. | Skoene? Prøv dem før du kjøper dem. | imp |
Mi hermana quería los pendientes y [se los|le los|se las] compré. | Søsteren min ville ha øredobbene, og jeg kjøpte dem til henne. | se |
Tenéis que [decírselo|se lo decir|decirlele] hoy a vuestros padres. | Dere må si det til foreldrene deres i dag. | hale |
La película es buenísima. [Os la|Os lo|La os] recomiendo. | Filmen er kjempebra. Jeg anbefaler dere den. | kjonn |
No [te lo|lo te|te le] vas a creer: ¡he aprobado Física! | Du kommer ikke til å tro det: Jeg har bestått fysikk! | foran |
El médico ya [se lo había dicho|había se lo dicho|había dicholo se] a mi padre. | Legen hadde alt sagt det til faren min. | foran |
Cuando tengas las llaves, [dáselas|dálelas|se las da] al conserje. | Når du har nøklene, så gi dem til vaktmesteren. | imp |
Siempre [nos lo|lo nos|nos la] está repitiendo: «¡Estudiad!» | Hun gjentar det for oss hele tida: «Les!» | foran |`,
  RDO, "Finn tingen først: Er den <lo, la, los> eller <las>? Finn så hvem som får den.");
// Svar på spørsmål: tingen + mottakeren → to småord
const DOT = L(`el libro | lo | boka
la mochila | la | sekken
los guantes | los | vottene
las fotos | las | bildene
el cuaderno | lo | skriveboka
la clave | la | passordet
los discos | los | platene
las revistas | las | bladene
el mapa | lo | kartet
la manta | la | teppet
los billetes | los | billettene
las tijeras | las | saksa
el poema | lo | diktet
la foto | la | bildet
los mensajes | los | meldingene
las noticias | las | nyhetene`).map(x => del(x));
const DOM = L(`me | – | te | til deg
nos | – | os | til dere
le | a tu prima | se | til henne
les | a tus amigos | se | til dem
le | a Jonas | se | til ham
les | a los vecinos | se | til dem
le | a la directora | se | til henne`).map(x => del(x)).map(([q, a, se, nb]) => ({ q, a: a === "–" ? "" : " " + a, se, nb }));
const DOV = ["dado", "mandado", "enseñado"];
const DOK = {
  valg: (r, n) => { const [ting, lo, nbt] = r.av(vindu(DOT, n, 8)), m = r.av(n < 2 ? DOM.slice(0, 4) : DOM), v = r.av(DOV), { q, a, se } = m, andreLo = r.av(["lo", "la", "los", "las"].filter(y => y !== lo)), svar = `Sí, ya ${se} ${lo} he ${v}.`, feil = [`Sí, ya ${se} ${andreLo} he ${v}.`, `Sí, ya ${lo} ${se} he ${v}.`, `Sí, ya ${q} ${lo} he ${v}.`]; return V(`En venn spør: <¿Ya ${q} has ${v} ${ting}${a}?> (${nbt}) Hva svarer du?`, svar, feil, [{ t: `<${svar}>` }, { t: `<${ting}> → <${lo}>. ${m.nb[0].toUpperCase() + m.nb.slice(1)}: <${se}>.` }, { t: se === "se" ? RDO.se : RDO.rek }], { ...ES, hint: "Hvem først, så tingen. Og <le/les> + <lo/la> går ikke." }); },
  skriv: (r, n) => { const [ting, lo] = r.av(vindu(DOT, n, 8)), { q, a, nb } = r.av(DOM.slice(2)), inf = r.av(["dar", "mandar", "enseñar"]), ett = inf.replace(/ar$/, "ár") + "se" + lo; return TE(`Bytt ut **begge** med småord: <Voy a ${inf}${q} ${ting}${a}.>`, [`Voy a ${ett}.`, `Se ${lo} voy a ${inf}.`], [{ t: `<Voy a ${ett}.> eller <Se ${lo} voy a ${inf}.>` }, { t: `<${ting}> → <${lo}>. ${nb[0].toUpperCase() + nb.slice(1)}: <${q}> → <se>.` }], { ...ES, hint: "Alt i ett ord bak infinitiven, eller to ord foran <voy>." }); }
};
const DOO = OV(obank(`Jeg skal gi deg den. (boka: <el libro>) | Te lo voy a dar. = Voy a dártelo. = Te lo daré. = Te lo doy. = (Yo) te lo voy a dar. = (Yo) te lo doy. = (Yo) te lo daré. | la/tú
Hun ga oss dem. (nøklene: <las llaves>) | (Ella) nos las dio. = (Ella) nos las ha dado. | los/les
Si det til henne! (til en venn) | Díselo a ella. = Díselo. = ¡Díselo! = Dígaselo. = ¡Díselo a ella! = Cuéntaselo. | le/di
Ikke si det til henne! (til en venn) | No se lo digas. = No se lo digas a ella. = ¡No se lo digas! = No se lo diga. = No se lo cuentes. = No se lo cuentes a ella. | le/di
Kan du forklare meg det? | ¿Me lo puedes explicar? = ¿Puedes explicármelo? = ¿Me lo explicas? = ¿Me lo podrías explicar? = ¿Podrías explicármelo? = ¿Puede explicármelo? = ¿Me lo puede explicar? | mí/la
Jeg har alt sendt dem det. (bildet: <la foto>) | Ya se la he mandado. = Ya se la he enviado. = Ya se la mandé. = Ya se la envié. = Se la he mandado ya. = Se la he enviado ya. = Ya les he mandado la foto. | les/lo
Hvem har fortalt deg det? | ¿Quién te lo ha contado? = ¿Quién te lo ha dicho? = ¿Quién te lo contó? = ¿Quién te lo dijo?  | la/tú
Jeg kjøper dem til deg. (skoene: <los zapatos>) | Te los compro. = Te los compraré. = Te los voy a comprar. = Voy a comprártelos. = (Yo) te los compro. | las/tú
Send meg den i morgen. (rapporten: <el informe>, til en venn) | Mándamelo mañana. = Envíamelo mañana. = Mañana mándamelo. = Mándemelo mañana. = Envíemelo mañana. = Mañana envíamelo. | la/mandas
Vi kan ikke gi dem det. (svaret: <la respuesta>) | No se la podemos dar. = No podemos dársela. = (Nosotros) no se la podemos dar. = (Nosotros) no podemos dársela. | les/lo
Hun vil ikke si det til meg. | (Ella) no me lo quiere decir. = (Ella) no quiere decírmelo. = (Ella) no me lo quiere contar. = (Ella) no quiere contármelo. | mí/la
Ta dem på deg, det er kaldt. (vottene: <los guantes>, til en venn) | Póntelos, hace frío. = Póntelos, que hace frío. = Ponte los guantes, hace frío. = Póntelos porque hace frío. | las/te`));
const DOS = samtaler(`@ En venninne har mistet laderen sin.
Paula: ¿Me dejas tu cargador?
Tú: …
= Claro, pero devuélvemelo hoy. | Claro, pero devuélvemela hoy. | Claro, pero me lo devuélve hoy. || <El cargador> → <lo>. Gi **meg** den: <me lo>, og i en oppfordring bakpå.
@ Læreren spør etter oppgaven.
Profesor: ¿Me has mandado el trabajo?
Tú: …
= Sí, se lo mandé anoche. | Sí, le lo mandé anoche. | Sí, te la mandé anoche. || Til en lærer man sier De til: <le> → <se>.
@ Dere har laget mat.
Rosa: ¿Quién ha hecho esta tortilla? ¡Está riquísima!
Tú: …
= Me la enseñó a hacer Carmen. | Lo me enseñó a hacer Carmen. | Me lo enseñó a hacer la tortilla Carmen. || <La tortilla> → <la>.
@ Lillebror har funnet julegaven til moren.
Hugo: ¡Es un reloj! ¡Voy a contárselo!
Tú: …
= ¡No se lo cuentes! | ¡No cuéntaselo! | ¡No le lo cuentes! || Med <no> foran hopper <se lo> fram.
@ Dere har kjøpt billetter.
Andrés: ¿Tienes tú las entradas?
Tú: …
= No, se las di a Camila. | No, le las di a Camila. | No, se los di a Camila. || <Las entradas> → <las>. <Le> → <se>.
@ På kafé. Kelneren kommer.
Camarero: ¿La leche la quiere fría o caliente?
Tú: …
= Póngamela templada, por favor. | Póngamelo templado, por favor. | Me la pónga templada, por favor. || <La leche> → <la>. Høflig oppfordring: <póngame> + <la>.
@ En venn vil vite hva som skjedde.
Mateo: ¿Qué pasó en la fiesta?
Tú: …
= Te lo cuento luego, aquí nos oyen. | Lo te cuento luego, aquí nos oyen. | Te la cuento luego, aquí nos oyen. || Det som skjedde, er en hel historie: <lo>.
@ Naboen har lånt stigen.
Vecina: ¿Necesitas ya la escalera?
Tú: …
= No, puedes devolvérmela mañana. | No, puedes devolvérmelo mañana. | No, puedes me la devolver mañana. || <La escalera> → <la>. Bak infinitiven, i ett ord.`);
const DOX = spm(`V Hvilken setning er riktig? | Se lo dije a Marta. | Le lo dije a Marta. | Lo se dije a Marta. | Se le dije a Marta. || <Le> + <lo> = <se lo>.
V Hvilken setning er riktig? | Quiero enseñártelo. | Quiero te lo enseñar. | Quiero enseñarlote. | Quiero lo enseñarte. || Personen først, og alt bak infinitiven i ett ord.
v Hvorfor har <dámelo> aksent, men ikke <dame>? | Trykket havner på tredje siste stavelse. | <Lo> krever alltid aksent. | Det er fortid. | For å skille det fra <da>. || Med to småord bakpå blir ordet lengre, men trykket ligger i ro.
v <Se lo di.> Hvem fikk det? | Det kan være han, hun, De eller flere. | Bare jeg selv. | Bare henne. | Den som snakker, ga det til seg selv. || <Se> røper ikke hvem. Derfor sier man ofte <se lo di a ella>.
v <Nos lo han robado.> Hva betyr det? | De har stjålet den fra oss. | Vi har stjålet den. | De har stjålet oss. | Vi har gitt dem den. || Også når noe tas **fra** noen, brukes <me, te, nos …>.
v <Cómetelo todo.> Hva gjør <te> her? | Det betyr at du skal spise opp alt. | Det betyr at noen skal spise deg. | Det viser at maten er din. | Det gjør setningen til et spørsmål. || <Comerse algo> = spise noe opp.
V Hvilken rekkefølge er riktig? | ¿Me la das? | ¿La me das? | ¿Das me la? | ¿Me das la? || Personen, tingen, verbet.
G Fyll ut samtalen. | —¿Le diste el regalo a Sonia?¶—Sí, [se lo|le lo|se la] di ayer.¶—¿Y le gustó?¶—Mucho. [Me lo|Lo me|Se lo] dijo tres veces. || Gaven til Sonia: <se lo>. Hun sa det **til meg**: <me lo>.
G Fyll ut samtalen. | —¿Y mis galletas?¶—[Me las|Las me|Me los] comí yo. Lo siento.¶—¡Te [las|los|lo] escondí a propósito! || <Las galletas> → <las>. <Comérselas> = spise dem opp.
G Fyll ut samtalen. | —¿La contraseña? No [te la|te lo|la te] puedo dar.¶—¿Y a Irene?¶—A Irene [se la|le la|se lo] di porque no la olvida nunca. || <La contraseña> → <la>. Til deg: <te la>, til henne: <se la>.
G Fyll ut meldingen. | Jonas, tengo tus libros. ¿[Te los|Los te|Te las] llevo a casa? Si no, [pídeselos|pídelelos|se los pide] a mi hermano: [se los|le los|se lo] dejo en la cocina. || <Los libros> → <los>. Til deg: <te los>. Fra broren: <pedírselos>.
G Fyll ut teksten. | Mi abuelo sabe muchas historias. De niño [me las|me los|las me] contaba antes de dormir. Ahora yo [se las|le las|se los] leo a él, porque ya no ve bien. || <Las historias> → <las>. Før til meg, nå til ham.
G Fyll ut teksten. | Encontré una cartera y [se la|le la|se lo] llevé a la policía. El dueño quiso darme cincuenta euros. No [se los|les los|le los] acepté. Me dijo: «Pues [gástatelos|gástatelas|te gástalos] en un helado». || <La cartera> → <la>, <los euros> → <los>.
F Hvilke setninger er riktige? | Te lo voy a explicar. ; Voy a explicártelo. ; Explícamelo. | Voy te lo a explicar. ; Lo te explico. || Helt foran eller helt bak.
F Hvilke setninger er riktige? | No me las des. ; Dámelas. ; Me las das. | No dámelas. ; Las me das. || Med <no> foran hopper begge fram.
M Trykk på setningen som er feil. | Te la doy. / Se la doy. / Le la doy. / Os la doy. | 2 || <Le la> finnes ikke: <Se la doy.>
M Trykk på setningen som er feil. | Me lo ha dicho. / Nos lo ha dicho. / Lo me ha dicho. / Se lo ha dicho. | 2 || Personen først: <Me lo ha dicho.>
M Trykk på setningen som er feil. | No se lo digas. / No me lo traigas. / No dáselo. / No os lo comáis. | 2 || <No se lo des.>
T Svar med to småord: <¿Me das el pan? —Sí, ____ doy.> (til én venn) | te lo || Til deg: <te>. <El pan>: <lo>.
T Svar med to småord: <¿Le has comprado la bici a tu hijo? —Sí, ____ he comprado.> | se la || <Le> + <la> → <se la>.
T Skriv i ett ord: «gi meg dem» (<las fotos>, til en venn). | dámelas || <Da + me + las>, med aksent.
T Skriv i ett ord: «si det til oss» (til en venn). | dínoslo || <Di + nos + lo>, med aksent.
P Hva er det snakk om? | <Me lo pongo.> = frakken (<el abrigo>) / <Me la pongo.> = skjorta (<la camisa>) / <Me los pongo.> = skoene (<los zapatos>) / <Me las pongo.> = støvlene (<las botas>) || <Ponerse algo> = ta på seg noe.
C Riktig eller feil? | riktig: se lo doy ; te las traigo ; nos la compran ; dímelo / feil: le lo doy ; las te traigo ; la nos compran ; me di lo || Person før ting, og aldri <le lo>.`);
const DOU = snakk(`Hør, og si det høyt. Trykket ligger på første stavelse. | Tráemelo, por favor. | Ta den med til meg, er du snill. | Trykket ligger på «trá» ; <Tráemelo> er ett ord, uten pause
Hør, og si det høyt. Legg merke til hvor trykket ligger. | Tienes que decírselo hoy. | Du må si det til henne i dag. | Trykket ligger på «cír» ; <Decírselo> sies i ett
Hør, og si det høyt. To småord foran verbet. | Se lo cuento mañana. | Jeg forteller henne det i morgen. | «Selocuento» henger sammen ; Trykket ligger på «cuen», ikke på <se> eller <lo>
Hør, og si det høyt. Først spørsmål, så svar. | ¿Me la prestas? —Te la presto. | Får jeg låne den? – Ja, du får låne den. | Spørsmålet går opp ; Småordene er korte og svake
Hør, og si det høyt. Med <no> foran. | No se lo digas a nadie. | Ikke si det til noen. | <No> er tydelig ; Trykket ligger på «di»`)();
ferd({ id: "es11-dobbel", kap: "Bygge bedre setninger", navn: "To småord samtidig", ikon: "se lo", om: "Te lo, me la og se lo: hvem og hva på én gang, foran eller bak verbet.",
  forklar: () => [
    { t: "«Gir du **meg** **den**?» Spansk setter begge småordene foran verbet, og **personen kommer først**:", f: linjer([["¿", ["Me", "gronn", "til meg"], ["la", "rod", "den"], "das?"], [["Te", "gronn", "til deg"], ["lo", "rod", "det"], "explico."]]) },
    { t: "Det andre ordet følger tingen: <lo, la, los, las>.", f: tab([["Tingen", "Gir du meg …?"], ["<el pan>", "<¿Me lo das?>"], ["<la sal>", "<¿Me la das?>"], ["<los platos>", "<¿Me los das?>"], ["<las cucharas>", "<¿Me las das?>"]]) },
    { t: "Så den viktigste regelen: <le> og <les> tåler ikke å stå foran <lo>. De blir til **se**.", f: feilrett([["Le lo doy a Marta.", "Se lo doy a Marta."], ["Les las mandé.", "Se las mandé."]]) },
    { t: "Småordene står foran et bøyd verb. Bak infinitiv, gerundium og oppfordring skrives alt i **ett ord**, og da trengs aksent:", f: tab([["Foran", "Bak"], ["<Te lo voy a dar.>", "<Voy a dártelo.>"], ["<Se lo estoy contando.>", "<Estoy contándoselo.>"], ["<No me lo des.>", "<Dámelo.>"]]) },
    { t: "<Se> kan bety til ham, henne, dem eller Dem. Blir det uklart, legger du til hvem: <Se lo di a ella.>" }
  ],
  oppgave: grader([[B.fyll(DOB), DOK.valg, replikk(DOS), DOU], [B.fyll(DOB), DOK.valg, av(DOX), replikk(DOS), B.velg(DOB)], [B.fylle(DOB), DOK.skriv, DOO.bygg, av(DOX), B.velg(DOB), DOU], [DOK.skriv, DOO.skriv, av(DOX), B.rett(DOB), B.fylle(DOB, 3)], [DOO.skriv, B.fylle(DOB, 4), av(DOX), B.rett(DOB), DOK.skriv]]),
  rask: B.rask(DOB) });

/* ---------- Som, der og det som: relativsetninger ---------- */
const RRE = {
  que: "<Que> = som. Det brukes om både folk og ting, og kan **ikke** utelates på spansk, slik man kan på norsk.",
  quien: "<Quien/quienes> brukes om folk etter en preposisjon: <con quien, a quien, para quienes>.",
  elque: "Etter en preposisjon får <que> artikkel: <la silla en la que …, los amigos con los que …>. Artikkelen følger ordet foran.",
  donde: "<Donde> = der, om steder. <En el que> og <en la que> kan brukes på samme måte.",
  loque: "<Lo que> = det som, det (jeg) … Det viser til en hel tanke, ikke til ett ord.",
  prep: "Preposisjonen kan aldri stå til slutt på spansk: <la chica **con** la que hablo>, ikke som norsk «jenta jeg snakker **med**».",
  cual: "<El cual, la cual> betyr det samme som <el que, la que>. Du møter det mest i formelle tekster."
};
const REB = bank(`El libro [que|lo que|quien] leo es de mi tía. | Boka jeg leser, er tanta mi sin. | que |
La chica [que|quien|la que] vive arriba toca el violín. | Jenta som bor ovenpå, spiller fiolin. | que |
El pueblo [donde|que|quien] nací tiene dos calles. | Bygda der jeg ble født, har to gater. | donde | | en el que / en que
No entiendo [lo que|que|el que] dices. | Jeg forstår ikke det du sier. | loque |
Los zapatos [que|los que|quienes] compré ayer me hacen daño. | Skoene jeg kjøpte i går, gnager. | que |
Este es el amigo con [quien|que|donde] viajé a Cuba. | Dette er vennen jeg reiste til Cuba med. | quien | | el que
Esa es la tienda en la [que|cuál|donde] trabajo. | Det er butikken jeg jobber i. | elque |
[Lo que|Que|La que] más me gusta del verano es dormir. | Det jeg liker best med sommeren, er å sove. | loque |
El café [donde|que|lo que] nos conocimos ya no existe. | Kafeen der vi ble kjent, finnes ikke lenger. | donde | | en el que
Las personas [que|quien|las] llegaron tarde no pudieron entrar. | De som kom for sent, slapp ikke inn. | que |
La película de la [que|quien|cuál] te hablé es esta. | Filmen jeg fortalte deg om, er denne. | elque |
¿Quién es el chico [que|quien|lo que] está al lado de Irene? | Hvem er gutten som står ved siden av Irene? | que |
El profesor a [quien|que|lo que] más recuerdo es Ramón. | Læreren jeg husker best, er Ramón. | quien |
Hazme una lista de [lo que|que|la que] necesitas. | Lag en liste til meg over det du trenger. | loque |
La mesa en la [que|quien|donde] comemos era de mi bisabuelo. | Bordet vi spiser ved, var oldefaren min sitt. | elque |
Los vecinos con los [que|quienes|cuáles] compartimos el patio son músicos. | Naboene vi deler gårdsplass med, er musikere. | elque |
Eso es todo [lo que|que|el que] sé. | Det er alt jeg vet. | loque |
El cajón en [el que|lo que|la que] guardo las cartas no cierra bien. | Skuffen jeg oppbevarer brevene i, lukker seg ikke ordentlig. | elque |
Camila, [que|el que|lo que] no sabe cocinar, hizo la cena. | Camila, som ikke kan lage mat, lagde middagen. | que | | quien
La razón por la [que|cuál|quien] me fui es sencilla. | Grunnen til at jeg gikk, er enkel. | elque |
Vamos a un sitio [donde|que|lo que] no haya tanto ruido. | La oss gå et sted der det ikke er så mye bråk. | donde | | en el que
Hugo no vino, [lo que|que|el que] me extrañó mucho. | Hugo kom ikke, noe som overrasket meg veldig. | loque |
Las amigas para [quienes|que|cuáles] hice la tarta no la probaron. | Venninnene jeg lagde kaka til, smakte ikke på den. | quien | | las que
El puente por [el que|lo que|la que] pasamos es romano. | Brua vi gikk over, er fra romertida. | elque |
Las llaves con las [que|quienes|donde] abrí no eran mías. | Nøklene jeg åpnet med, var ikke mine. | elque |
No me gustó la manera en la [que|cuál|quien] me habló. | Jeg likte ikke måten hun snakket til meg på. | elque |
El año en el [que|cuál|cuando] nací hubo un eclipse. | Det året jeg ble født, var det en solformørkelse. | elque |
Dile a Jonas [lo que|que|la que] piensas de verdad. | Si til Jonas hva du egentlig mener. | loque |
Es una ciudad en la [que|quien|donde] nunca llueve. | Det er en by der det aldri regner. | elque |
Las tijeras con las [que|cuáles|quienes] cortas el papel no son para tela. | Saksa du klipper papir med, er ikke til stoff. | elque |`,
  RRE, "Er det en ting, en person, et sted eller en hel tanke? Og trengs det en preposisjon?");
const REO = OV(obank(`Jenta som synger, er søsteren min. | La chica que canta es mi hermana. = La chica que está cantando es mi hermana. = La niña que canta es mi hermana. = La muchacha que canta es mi hermana. | quien/lo
Boka jeg leser, er kjedelig. | El libro que leo es aburrido. = El libro que estoy leyendo es aburrido. | quien/la || Norsk kan kutte «som». Spansk må ha <que>.
Det er huset der hun bor. | (Esa) es la casa donde (ella) vive. = (Esa) es la casa en la que (ella) vive. = (Esta) es la casa donde (ella) vive. = (Esta) es la casa en la que (ella) vive. = (Esa) es la casa en que (ella) vive. | quien/lo
Jeg forstår ikke det hun sier. | (Yo) no entiendo lo que (ella) dice. = (Yo) no comprendo lo que (ella) dice. = (Yo) no entiendo lo que está diciendo. = No entiendo lo que dice ella. | quien/el
Gutten jeg jobber med, heter Óscar. | El chico con el que trabajo se llama Óscar. = El chico con quien trabajo se llama Óscar. = El muchacho con el que trabajo se llama Óscar. = El chico con el que yo trabajo se llama Óscar. | donde/lo || Preposisjonen må komme først.
Det jeg trenger, er en kaffe. | Lo que necesito es un café. = Lo que yo necesito es un café. = Lo que me hace falta es un café. | que/el
Kjenner du noen som snakker baskisk? | ¿Conoces a alguien que hable vasco? = ¿Conoces a alguien que hable euskera? = ¿Conoces a alguien que habla vasco? = ¿Conoces a alguien que habla euskera? = ¿Conoce a alguien que hable vasco? | quien/algo
Byen vi bor i, er liten. | La ciudad en la que vivimos es pequeña. = La ciudad donde vivimos es pequeña. = La ciudad en que vivimos es pequeña. = El pueblo en el que vivimos es pequeño. = El pueblo donde vivimos es pequeño. | quien/lo
Gjør det du vil. (til en venn) | Haz lo que quieras. = Haz lo que quieres. = Haga lo que quiera. | que/haces || Vanligst er <lo que quieras>, for det er ikke bestemt hva det blir.
Det er filmen alle snakker om. | (Esa) es la película de la que todos hablan. = (Esa) es la película de la que todo el mundo habla. = (Esa) es la película de la que habla todo el mundo. = (Esta) es la película de la que todos hablan. = (Esta) es la película de la que habla todo el mundo. = (Esa) es la película de la que hablan todos. = (Esta) es la película de la que todo el mundo habla. = (Esa) es la película sobre la que todos hablan. | quien/sobre
Bildene du tok, er fantastiske. | Las fotos que hiciste son fantásticas. = Las fotos que sacaste son fantásticas. = Las fotos que tomaste son fantásticas. = Las fotos que has hecho son fantásticas. = Las fotos que has sacado son fantásticas. = Las fotos que hiciste son geniales. = Las fotos que hiciste son estupendas. | quien/las
Det som skjedde, var ikke din feil. | Lo que pasó no fue culpa tuya. = Lo que pasó no fue tu culpa. = Lo que ocurrió no fue culpa tuya. = Lo que ocurrió no fue tu culpa. = Lo que pasó no era culpa tuya. = Lo que pasó no es culpa tuya. = Lo que pasó no es tu culpa. = Lo que ha pasado no es culpa tuya. = Lo que ha pasado no es tu culpa. | que/quien`));
const RED = PAR(parbank(`la persona que corta el pelo = el peluquero
el lugar donde se guardan los coches = el garaje
la máquina con la que lavas la ropa = la lavadora
la persona a la que llamas si hay fuego = el bombero
el papel que pagas después de cenar fuera = la cuenta
el mueble en el que duermes = la cama
la época en la que hace más calor = el verano
la persona con la que te casas = tu marido o tu mujer
el lugar del que salen los aviones = el aeropuerto
lo que bebes cuando tienes sed = el agua
el objeto con el que abres una puerta = la llave
la persona que te enseña a conducir = el instructor
el líquido con el que funcionan muchos coches = la gasolina
el sitio donde compras medicinas = la farmacia
lo que llevas en los pies cuando nieva = las botas
el día en el que cumples años = tu cumpleaños`), { par: "Koble forklaringen til ordet.", a: "Hvilken forklaring passer til ordet?", b: "Hva er det?" }, "", "Les forklaringen til slutt. Verbet røper ofte svaret.");
const REI = ibilde("es-dormitorio", `armario | El mueble en el que guardas la ropa. | Møbelet du oppbevarer klærne i. || <En el que>: preposisjonen kommer først.
cama | El mueble en el que pasas ocho horas cada noche. | Møbelet du tilbringer åtte timer i hver natt. || Senga.
lampara | Lo que enciendes cuando se hace de noche. | Det du slår på når det blir mørkt. || <Lo que> = det (som).
espejo | El objeto en el que te ves cada mañana. | Gjenstanden du ser deg selv i hver morgen. || Speilet.
silla | El mueble en el que te sientas para estudiar. | Møbelet du sitter på når du gjør lekser. || Stolen.
escritorio | La mesa en la que haces los deberes. | Bordet du gjør lekser ved. || <El escritorio> = skrivebordet.
estanteria | El mueble donde pones los libros que ya has leído. | Møbelet der du setter bøkene du har lest. || <La estantería> = bokhylla.
ventana | El sitio por el que entra la luz del sol. | Stedet sollyset kommer inn gjennom. || <Por el que> = som … gjennom.
puerta | Lo que cierras cuando quieres estar solo. | Det du lukker når du vil være alene. || Døra.
ordenador | La máquina con la que escribes y ves películas. | Maskinen du skriver og ser film på. || <Con la que> = som … med.
alfombra | Lo que está en el suelo y pisas con los pies descalzos. | Det som ligger på gulvet, og som du tråkker på med bare føtter. || Teppet.`);
const REX = spm(`v Norsk: «Filmen **vi så**, var dårlig.» Hva må med på spansk? | <que>: <La película que vimos …> | Ingenting: <La película vimos …> | <lo que>: <La película lo que vimos …> | <quien>: <La película quien vimos …> || Norsk kan kutte «som». Spansk kan ikke det.
V Hvilken setning er riktig? | La amiga con la que hablo es Sonia. | La amiga que hablo con es Sonia. | La amiga con que la hablo es Sonia. | La amiga la que hablo con es Sonia. || Preposisjonen må stå foran <la que>, aldri til slutt.
v <El hotel en el cual nos alojamos> sto i en brosjyre. Hva er <en el cual>? | Det samme som <en el que> | Et spørreord: hvilket? | Det motsatte av <en el que> | En måte å si «som alle» på || <El cual> er litt mer formelt. Du trenger bare å kjenne det igjen.
v Hva er forskjellen på <El que llegue primero gana> og <Lo que llegue primero gana>? | Den første gjelder en person, den andre en ting | Ingen forskjell | Den første er fortid | Den andre er feil || <El que> = den som. <Lo que> = det som.
v Hva er forskjellen? <Los alumnos que estudiaron aprobaron.> / <Los alumnos, que estudiaron, aprobaron.> | I den første bestod bare de som leste. I den andre leste alle. | I den første bestod ingen. | Det er ingen forskjell. | I den andre bestod bare noen få. || Kommaene gjør setningen til en ekstra opplysning om alle. Det er likt på norsk.
v <Busco un piso que tenga balcón.> Hvorfor <tenga> og ikke <tiene>? | Hun vet ikke om leiligheten finnes ennå. | Hun har alt funnet leiligheten. | Det er et spørsmål. | Balkongen er stor. || Når det man leter etter, er ukjent, brukes <subjuntivo>. <Busco el piso que tiene balcón>: en bestemt leilighet.
V ¿Qué es un martillo? | Una herramienta con la que clavas clavos. | Una herramienta que clavas clavos con. | Una herramienta quien clava clavos. | Una herramienta lo que clava clavos. || <El martillo> = hammeren. Preposisjon + artikkel + <que>.
G Fyll ut samtalen. | —¿Quién es el señor [que|quien|lo que] saluda?¶—Es el médico al [que|quien|donde] llamó mi madre anoche.¶—Ah, el de [quien|lo que|donde] hablabais ayer. || Mannen som hilser, legen hun ringte til, han dere snakket om. <Saludar> = hilse.
G Fyll ut samtalen. | —¿Sabes [lo que|que|la que] me ha pasado?¶—Cuéntame todo [lo que|que|el que] quieras.¶—Pues el chico [que|quien|lo que] me gusta es mi primo lejano. || To ganger «det (som)», og én gang «som» om en gutt. <Lejano> = fjern.
G Fyll ut samtalen. | —¿Este es el banco en el [que|quien|cuál] te sientas siempre?¶—Sí. Es el sitio [donde|que|quien] mejor pienso.¶—¿Y en [qué|que|lo que] piensas? || <En el que>, et sted, og til slutt et spørreord med aksent: <qué>.
G Fyll ut meldingen. | Mateo, el chico con [quien|que|donde] comparto piso busca trabajo. Sabe hacer de todo, [lo que|que|el que] es una suerte. ¿Hay algo en la tienda [donde|que|quien] trabajas? || Om en person etter <con>, om hele tanken, og om et sted.
G Fyll ut teksten. | La calle en la [que|donde|cuál] vivo tiene árboles [que|quienes|los que] dan naranjas amargas. Nadie las come, pero son [lo que|que|la que] más fotografían los turistas. || Bitre appelsiner står langs gatene i mange byer i Sør-Spania.
G Fyll ut teksten. | Hay personas [que|quien|las que] coleccionan sellos. Mi tío, [que|lo que|donde] es un poco raro, colecciona los envoltorios de los caramelos [que|lo que|quienes] come. || Tre ganger bare <que>. <El envoltorio> = papiret rundt.
F Hvor kan du bruke <donde>? | la ciudad ____ vivo ; el bar ____ comemos ; el rincón ____ leo | la chica ____ canta ; el pan ____ como || Bare om steder.
F Hvilke setninger er riktige? | Es lo que quiero. ; Es el que quiero. ; Es la que quiero. | Es cual quiero. ; Es quien que quiero. || Det jeg vil, den (hankjønn) jeg vil ha, den (hunkjønn) jeg vil ha.
M Trykk på setningen som er feil. | El tren que cojo es lento. / La casa que veo es azul. / El pan compré está duro. / El perro que ladra es mío. | 2 || <El pan **que** compré está duro.>
M Trykk på setningen som er feil. | No sé lo que pasa. / Lo que pasa es grave. / Todo que pasa es raro. / Dime lo que pasa. | 2 || «Alt som»: <todo **lo** que pasa>.
M Trykk på setningen som er feil. | La mujer para la que trabajo. / La mujer que trabajo para. / La mujer para quien trabajo. / La mujer que trabaja. | 1 || Preposisjonen kan ikke stå til slutt.
T Skriv ordet som mangler: <Es la amiga con ____ hablo cada noche.> (ett ord) | quien || Ett ord om en person etter <con>: <quien>. Med to ord: <la que>.
T Skriv det som mangler: <No me creo ____ cuentas.> (to ord) | lo que || Det du forteller: <lo que>.
T Skriv ordene som mangler: <La sartén con ____ cocino es vieja.> (to ord) | la que || <La sartén> er hunkjønn: <con la que>.
C Hva viser <que> til? | en person: la mujer que llama ; el niño que corre ; los que vinieron / en ting: el tren que sale ; la sopa que quema ; las que están en la nevera / en hel tanke: lo que dices ; lo que pasó ; todo lo que sé || <Lo que> viser ikke til ett ord, men til noe som sies eller skjer.
W Forklar hva en penn er: «tingen man skriver med». | la cosa con la que se escribe = la cosa con la que escribes = la cosa con la que uno escribe | quien || <Con> foran <la que>.`);
const REU = snakk(`Du har glemt ordet for korketrekker. Forklar hva du trenger. | Es una cosa con la que abres una botella de vino. | Det er en ting du åpner en vinflaske med. | Jeg begynte med <es una cosa …> ; Jeg brukte <con la que> eller <para> ; Den andre ville skjønt det
Du har glemt ordet for rørlegger. Forklar. | Es la persona que viene cuando se rompe un grifo. | Det er den som kommer når en kran går i stykker. | Jeg begynte med <es la persona que …> ; Jeg sa hva personen gjør
Du har glemt ordet for venterom. Forklar hva du leter etter. | Es el sitio donde esperas antes de ver al médico. | Det er stedet der du venter før du skal inn til legen. | Jeg brukte <donde> ; Jeg sa hva man gjør der
Du har glemt ordet for søppelspann. Forklar. | Es lo que usas para tirar las cosas que no quieres. | Det er det du bruker til å kaste ting du ikke vil ha. | Jeg brukte <lo que> eller <una cosa que> ; Jeg sa hva den brukes til
Du har glemt ordet for helligdag. Forklar. | Es un día en el que nadie trabaja ni va a clase. | Det er en dag da ingen jobber eller går på skolen. | Jeg brukte <en el que> ; Preposisjonen kom først`)(true);
ferd({ id: "es11-relativ", kap: "Bygge bedre setninger", navn: "Som, der og det som", ikon: "que", om: "Que, quien, donde og lo que: knytt sammen setninger og forklar ord du ikke kan.",
  forklar: () => [
    { t: "«Som» heter <que>, både om folk og ting. På norsk kan du kutte det. På spansk **må** det være med:", f: linjer([["el libro", ["que", "rod", "(som)"], ["leo", "bla", "jeg leser"]]]) },
    { t: "Med en preposisjon får <que> artikkel, og preposisjonen står **foran**:", f: tab([["Norsk", "Spansk"], ["jenta jeg snakker med", "<la chica con la que hablo>"], ["huset vi bor i", "<la casa en la que vivimos>"], ["vennene jeg tenker på", "<los amigos en los que pienso>"]]) },
    { t: "Om folk kan du bruke <quien> etter preposisjonen, og om steder er <donde> enklest:", f: bokser([["<con quien>", "<la amiga con quien viajo>", "bla"], ["<donde>", "<la ciudad donde nací>", "gronn"]]) },
    { t: "<Lo que> = «det (som)». Det viser til en hel tanke: <No entiendo lo que dices. Lo que quiero es dormir.>" },
    { t: "Dette er også redningen når du mangler et ord. Forklar det: <Es una cosa con la que …, es un sitio donde …, es una persona que …>", f: feilrett([["La película vimos ayer.", "La película que vimos ayer."], ["El chico que hablo con.", "El chico con el que hablo."]]) },
    { t: "I formelle tekster møter du <el cual, la cual, los cuales>. Det betyr det samme som <el que, la que, los que>." }
  ],
  oppgave: grader([[B.fyll(REB), RED.par(4), REI, av(REX), B.fyll(REB)], [B.fyll(REB), RED.b, REI, av(REX), B.velg(REB), RED.par(5)], [B.fylle(REB), REO.bygg, av(REX), RED.a, REU, REI], [REO.skriv, av(REX), B.rett(REB), B.fylle(REB, 3), REO.bygg, REU], [REO.skriv, B.fylle(REB, 4), av(REX), B.rett(REB), B.flere(REB)]]),
  rask: B.rask(REB) });

/* ---------- Faste verbpar: acabar de, volver a, llevar + gerundio … ---------- */
const RPE = {
  acabar: "<Acabar de> + infinitiv = har akkurat gjort. Nåtid på spansk: <Acabo de comer>.",
  volver: "<Volver a> + infinitiv = gjøre igjen: <Ha vuelto a llamar> = hun har ringt igjen.",
  dejar: "<Dejar de> + infinitiv = slutte å: <He dejado de fumar>.",
  seguir: "<Seguir> + gerundium = fortsatt gjøre, fortsette å: <Sigue lloviendo>. Aldri infinitiv her.",
  soler: "<Soler> + infinitiv = pleie å: <Suelo desayunar poco>. Vokalen skifter: <suelo, sueles, suele, solemos, soléis, suelen>.",
  llevar: "<Llevar> + tid + gerundium = har holdt på i: <Llevo dos años estudiando español>. Norsk sier «har lest», spansk sier nåtid.",
  ponerse: "<Ponerse a> + infinitiv = begynne å, gjerne plutselig: <Se puso a llorar>.",
  empezar: "<Empezar a> + infinitiv = begynne å. Husk <a>."
};
const PEB = bank(`[Acabo|Acaba|He acabado] de llegar. Dame un minuto. | Jeg har akkurat kommet. Gi meg et minutt. | acabar | acabar
¿Por qué no dejas [de|a|–] mirar el reloj? | Hvorfor slutter du ikke å se på klokka? | dejar |
Sigue [lloviendo|llover|a llover]. ¿Nos quedamos? | Det regner fortsatt. Skal vi bli? | seguir |
¿Puedes volver [a|de|–] explicarlo? | Kan du forklare det en gang til? | volver |
Los domingos [suelo|solo|suele] dormir hasta las once. | På søndager pleier jeg å sove til elleve. | soler | soler
Llevo una hora [esperándote|esperarte|esperado]. | Jeg har ventet på deg i en time. | llevar |
El bebé se puso [a|de|–] reír. | Babyen begynte å le. | ponerse |
Acaban [de|a|–] abrir una heladería en mi calle. | De har akkurat åpnet en iskrembar i gata mi. | acabar |
Mi padre ha dejado de [comer|comiendo|comido] carne. | Faren min har sluttet å spise kjøtt. | dejar |
¿[Sigues|Sigue|Sigas] viviendo en el centro, Paula? | Bor du fortsatt i sentrum, Paula? | seguir | seguir
En España se [suele|suelen|suelo] cenar tarde. | I Spania pleier man å spise middag sent. | soler | soler
Jonas ha vuelto a [perder|perdiendo|perdido] el gorro. | Jonas har mistet lua igjen. | volver |
Amina [lleva|es|sigue] tres años tocando la batería. | Amina har spilt trommer i tre år. | llevar | llevar
De repente todos se [pusieron|puso|dejaron] a aplaudir. | Plutselig begynte alle å klappe. | ponerse | ponerse | echaron
Cuando me viste, yo [acababa|acabé|acabo] de salir del dentista. | Da du så meg, hadde jeg akkurat kommet ut fra tannlegen. | acabar2 | acabar
No dejes de [ver|viendo|visto] esa serie: es buenísima. | Ikke gå glipp av den serien, den er kjempebra. | dejar2 |
Mis abuelos siguen [escribiéndose|escribirse|a escribirse] cartas. | Besteforeldrene mine skriver fortsatt brev til hverandre. | seguir |
Nosotros [solemos|suelemos|soler] comer a las dos. | Vi pleier å spise klokka to. | soler | soler
¿Cuánto tiempo [llevas|estás|tienes] aprendiendo español? | Hvor lenge har du lært spansk? | llevar | llevar | lleva
No vuelvas [a|de|–] hacer eso, por favor. | Ikke gjør det der igjen, er du snill. | volver |
Por fin ha dejado [de|a|que] nevar. | Endelig har det sluttet å snø. | dejar |
Camila se puso [a|en|de] entrenar a las seis de la mañana. | Camila satte i gang med å trene klokka seks om morgenen. | ponerse |
Acabamos de [enterarnos|enterándonos|enterado]. ¡Felicidades! | Vi har nettopp fått høre det. Gratulerer! | acabar |
Mi vecina [sigue|deja|suele] tocando el piano a medianoche. | Naboen min spiller fortsatt piano ved midnatt. | seguir | seguir
De pequeño, Thiago [solía|suele|solió] leer debajo de la manta. | Som liten pleide Thiago å lese under teppet. | soler2 | soler
Llevamos dos semanas [buscando|buscar|a buscar] piso. | Vi har lett etter leilighet i to uker. | llevar |
En 1998 mi tía [dejó|dejaba|deja] de estudiar y se hizo marinera. | I 1998 sluttet tanta mi å studere og dro til sjøs. | dejar | dejar
Vuelvo a [llamar|llamando|llamado] dentro de diez minutos. | Jeg ringer igjen om ti minutter. | volver |
Si [sigues|dejas|sueles] gritando, me voy. | Hvis du fortsetter å rope, går jeg. | seguir | seguir | continúas
Hugo lleva todo el día sin [comer|comiendo|comido] nada. | Hugo har ikke spist noe på hele dagen. | sin |
Irene ha empezado [a|de|–] trabajar en una librería. | Irene har begynt å jobbe i en bokhandel. | empezar |
Los gatos [suelen|suelan|suele] dormir unas quince horas al día. | Katter pleier å sove rundt femten timer i døgnet. | soler | soler
Acabo de [hablar|hablando|hablado] con tu hermano y dice que sí. | Jeg har nettopp snakket med broren din, og han sier ja. | acabar |
¿Ya te has puesto [a|de|por] hacer los deberes? | Har du satt i gang med leksene? | ponerse |`,
  { ...RPE, acabar2: "I fortida blir «hadde akkurat gjort» til <acababa de> + infinitiv.", dejar2: "<No dejes de> + infinitiv = ikke la være å, ikke gå glipp av å.", soler2: "«Pleide å» er alltid <imperfecto>: <solía, solías, solía …>. <Indefinido> brukes ikke.", sin: "<Llevar> + tid + <sin> + infinitiv = har ikke gjort noe på så lenge." }, "Hva skal være mellom verbene: <a>, <de> eller ingenting? Og er det andre verbet infinitiv eller <-ndo>?");
const PEP = PAR(parbank(`acabar de + infinitivo = har akkurat gjort
volver a + infinitivo = gjøre igjen
dejar de + infinitivo = slutte å
seguir + gerundio = fortsette å, fortsatt
soler + infinitivo = pleie å
llevar + gerundio = har holdt på i (en stund)
ponerse a + infinitivo = begynne å, sette i gang med å
estar a punto de + infinitivo = være like ved å
tener que + infinitivo = være nødt til å
hay que + infinitivo = man må
ir a + infinitivo = skal, kommer til å
empezar a + infinitivo = begynne å
estar + gerundio = holde på med akkurat nå
llevar sin + infinitivo = ikke ha gjort på (en stund)`), { par: "Koble uttrykket til betydningen.", a: "Hvordan sier du det på spansk?", b: "Hva betyr uttrykket?" });
const PEG = GR(gruppebank(`de | acabo ____ comer ; deja ____ llorar ; estoy a punto ____ salir ; no dejes ____ leerlo ; acaban ____ irse || <Acabar de, dejar de, estar a punto de>.
a | vuelve ____ intentarlo ; se puso ____ cantar ; empieza ____ llover ; voy ____ dormir ; aprendí ____ nadar || <Volver a, ponerse a, empezar a, ir a, aprender a>.
ingenting | suelo ____ madrugar ; sigue ____ durmiendo ; lleva un año ____ viajando ; quiero ____ descansar ; está ____ nevando || <Soler, seguir, llevar, querer> og <estar> har ikke noe mellomord.`), { sorter: "Hva skal stå mellom verbene?", hvilke: "**#**: Hvor passer det?" }, "Lær mellomordet sammen med verbet: <dejar de, volver a>.");
const PEN = GR(gruppebank(`infinitiv | acabo de ____ ; suelo ____ ; volvió a ____ ; hemos dejado de ____ ; se pusieron a ____ ; estoy a punto de ____ || Etter en preposisjon og etter <soler> står infinitiv.
-ndo | sigo ____ ; llevo un mes ____ ; está ____ ; seguían ____ ; llevan años ____ ; estábamos ____ || Etter <seguir, llevar> + tid og <estar> står gerundium.`), { sorter: "Hvilken form av det neste verbet trengs: infinitiv eller <-ndo>?", hvilke: "Etter hvilke uttrykk kommer **#**?" }, "Står det en preposisjon rett foran? Da er det infinitiv.");
const PEO = OV(obank(`Jeg har akkurat spist. | Acabo de comer. = (Yo) acabo de comer. = Acabo de comer ahora mismo. | he/comido
Det regner fortsatt. | Sigue lloviendo. = Todavía está lloviendo. = Todavía llueve. = Aún llueve. = Continúa lloviendo. = Está lloviendo todavía. = Todavía sigue lloviendo. = Aún está lloviendo. | llover/de
Hun har sluttet å røyke. | (Ella) ha dejado de fumar. = (Ella) dejó de fumar. = (Ella) ya no fuma. | a/fumando
Jeg pleier å stå opp klokka sju. | Suelo levantarme a las siete. = Me suelo levantar a las siete. = (Yo) suelo levantarme a las siete. = (Yo) me suelo levantar a las siete. = (Yo) suelo despertarme a las siete. | de/solo
Hun har ringt igjen. | (Ella) ha vuelto a llamar. = (Ella) volvió a llamar. = (Ella) ha llamado otra vez. = (Ella) llamó otra vez. = (Ella) ha llamado de nuevo. | de/llamado
Vi har bodd her i fem år. (bruk <llevar>) | (Nosotros) llevamos cinco años viviendo aquí. = (Nosotros) llevamos viviendo aquí cinco años. = (Nosotros) llevamos aquí cinco años. = (Nosotros) llevamos cinco años aquí. | vivir/hemos || Norsk «har bodd», spansk nåtid: <llevamos>.
Alle begynte å le. | Todos se pusieron a reír. = Todos empezaron a reír. = Todos empezaron a reírse. = Todos se echaron a reír. = Todo el mundo empezó a reír. = Todos comenzaron a reír. = Todo el mundo se puso a reír. = Todo el mundo empezó a reírse. | de/riendo
Slutt å mase! (til en venn, bruk <molestar>) | ¡Deja de molestar! = Deja de molestar. = ¡Deja de molestarme! = Deje de molestar. = ¡Deje de molestar! | a/molestando
Hvor lenge har du ventet? (bruk <llevar>) | ¿Cuánto tiempo llevas esperando? = ¿Cuánto llevas esperando? = ¿Cuánto tiempo lleva esperando? = ¿Cuánto lleva esperando? | esperar/has
Toget skal til å gå. (bruk <estar a punto de>) | El tren está a punto de salir. = El tren está a punto de irse. = El tren está a punto de partir. = Está a punto de salir el tren. | saliendo/es
Vi snakker fortsatt sammen hver dag. | (Nosotros) seguimos hablando todos los días. = (Nosotros) seguimos hablando cada día. = (Nosotros) todavía hablamos todos los días. = (Nosotros) todavía hablamos cada día. = (Nosotros) aún hablamos todos los días. = (Nosotros) nos seguimos hablando todos los días. | hablar/a
Jeg har ikke sovet på to dager. (bruk <llevar>) | (Yo) llevo dos días sin dormir. | durmiendo/he`));
const PEF = (r, n) => F.es.boying(r.av([["soler"], ["soler", "seguir"], ["soler", "seguir", "volver"], ["soler", "seguir", "volver"], ["soler", "seguir", "volver"]][n - 1]), "presente", n, r);
const PES = samtaler(`@ Du møter en kamerat på vei ut av restauranten.
Mateo: ¿Comemos algo?
Tú: …
= Gracias, pero acabo de comer. | Gracias, pero acabo comido. | Gracias, pero acabo a comer. || <Acabar de> + infinitiv = har akkurat.
@ Dere ser ut av vinduet.
Irene: ¿Podemos salir ya?
Tú: …
= Todavía no, sigue nevando. | Todavía no, sigue nevar. | Todavía no, deja de nevar. || <Seguir> + <-ndo> = fortsatt.
@ På språkkafé.
Carmen: ¡Qué bien hablas! ¿Desde cuándo estudias?
Tú: …
= Llevo tres años estudiando. | Llevo estudiar tres años. | He llevado tres años estudiar. || <Llevar> + tid + <-ndo>.
@ Trafikken er bråkete der du bor.
Camila: ¿No te molestan los coches?
Tú: …
= Suelo dormir con la ventana cerrada. | Suelo durmiendo con la ventana cerrada. | Solo dormir con la ventana cerrada. || <Soler> + infinitiv = pleie å.
@ PC-en har hengt seg opp.
Thiago: No funciona.
Tú: …
= Apágalo y vuelve a intentarlo. | Apágalo y vuelve intentándolo. | Apágalo y deja de intentarlo otra vez. || <Volver a> + infinitiv = prøve igjen.
@ En venninne har vært mye syk.
Paula: El médico dice que duermo poco.
Tú: …
= Pues deja de mirar el móvil en la cama. | Pues deja mirar el móvil en la cama. | Pues deja de mirando el móvil en la cama. || <Dejar de> = slutte å. <Dejar> uten <de> = la (noen få).
@ Bussen er forsinket.
Señor: Perdona, ¿llevas mucho tiempo aquí?
Tú: …
= Sí, llevo veinte minutos esperando. | Sí, soy veinte minutos esperando. | Sí, hace veinte minutos esperar. || Norsk: har ventet. Spansk: <llevo … esperando>.
@ Noen lurer på hvorfor du er så glad.
Hugo: ¿Por qué sonríes?
Tú: …
= Acaban de darme las notas. | Vuelven de darme las notas. | Acaban a darme las notas. || <Acaban de darme> = jeg har akkurat fått.`);
const PEX = spm(`v <Acabo de ver a tu hermano.> Hva betyr det? | Jeg har akkurat sett broren din. | Jeg er ferdig med å se på broren din. | Jeg skal snart møte broren din. | Jeg ser aldri broren din. || <Acabar de> + infinitiv.
v <Ha vuelto a nevar.> Hva betyr det? | Det har snødd igjen. | Det har sluttet å snø. | Det kommer til å snø. | Snøen har snudd. || <Volver a> = igjen.
v <He dejado de salir> og <Mis padres me dejan salir>. Hva er forskjellen på <dejar> her? | slutte å / la noen få gjøre noe | begynne å / slutte å | la være / glemme | låne bort / slutte å || Med <de> betyr <dejar> å slutte. Uten <de> betyr det å la noen få lov.
v Norsk: «Jeg **har bodd** her i to år.» Hvorfor bruker spansk **nåtid**? | Fordi man fortsatt bor der: <Llevo dos años viviendo aquí.> | Fordi spansk ikke har noen form for «har bodd» | Fordi det er en regel for alle tall | Fordi det er en gjetning || <He vivido aquí dos años> kan bety at det er slutt.
V ¿Qué frase significa «otra vez»? | He vuelto a suspender. | He dejado de suspender. | Acabo de suspender. | Sigo sin suspender. || <Volver a> + infinitiv.
V Hugo sluttet på fotball i fjor. Hva er riktig? | Dejó de jugar al fútbol. | Dejó a jugar al fútbol. | Sigue jugando al fútbol. | Acaba de jugar al fútbol. || <Dejar de> = slutte å.
G Fyll ut samtalen. | —¿Sigues [trabajando|trabajar|a trabajar] en el bar?¶—No, [dejé|volví|seguí] de trabajar allí en mayo.¶—¿Y ahora?¶—Acabo de [empezar|empezando|empezado] en un taller. || Fortsatt, sluttet, akkurat begynt.
G Fyll ut samtalen. | —¿Cuánto tiempo [llevas|estás|eres] buscándolo?¶—[Llevo|Hace|Soy] toda la mañana.¶—¿Y si vuelves [a|de|en] mirar en el coche? || <Llevar> to ganger, og så «en gang til».
G Fyll ut samtalen. | —¿A qué hora [sueles|suela|suelen] acostarte?¶—[Suelo|Solo|Suele] acostarme tarde, pero estoy intentando [dejar|volver|seguir] de ver series. || Pleie å, og slutte å.
G Fyll ut meldingen. | ¡[Acabo|Vuelvo|Sigo] de ver a Amina en la tele! [Se puso|Se dejó|Acabó] a hablar de su abuela y todo el plató se emocionó. Si la vuelven [a|de|por] poner, grábalo. || Akkurat, begynte å, igjen. <El plató> = studioet.
G Fyll ut teksten. | Mi bisabuelo [lleva|hace|es] noventa años viviendo en la misma casa. [Suele|Suelen|Solo] sentarse en la puerta. Ha [dejado|vuelto|seguido] de trabajar, pero sigue [dando|dar|a dar] consejos a todos. || Har holdt på i, pleier å, har sluttet å, fortsatt.
G Fyll ut teksten. | El volcán llevaba años [durmiendo|dormir|a dormir], pero en septiembre de 2021 volvió [a|de|en] despertar. Miles de vecinos de La Palma tuvieron que [salir|saliendo|salido] de sus casas. || Utbruddet på La Palma, en av Kanariøyene, varte i nesten tre måneder.
F Hvilke uttrykk betyr at noe **begynner**? | ponerse a ; empezar a | dejar de ; seguir ; acabar de || De andre betyr slutte, fortsette og nettopp ha gjort.
F Hvilke setninger er riktige? | Sigo estudiando. ; Dejé de estudiar. ; Suelo estudiar aquí. | Sigo estudiar. ; Suelo de estudiar aquí. || <Seguir> + <-ndo>, <dejar de>, og <soler> uten noe mellom.
M Trykk på setningen som er feil. | Acabo de leerlo. / Vuelvo a leerlo. / Sigo leerlo. / Suelo leerlo. | 2 || <Sigo leyéndolo.>
M Trykk på setningen som er feil. | Empezó a correr. / Dejó a correr. / Volvió a correr. / Se puso a correr. | 1 || <Dejó de correr.>
M Trykk på setningen som er feil. | Llevo un mes nadando. / Llevo un mes sin nadar. / Llevo un mes nadar. / Sigo nadando. | 2 || <Llevar> + tid + <-ndo>, eller <sin> + infinitiv.
T Skriv ordet som mangler: <No he vuelto ____ verla.> | a || <Volver a> = igjen.
T Skriv ordet som mangler: <¿Cuándo dejaste ____ tocar el piano?> | de || <Dejar de> = slutte å.
T Skriv riktig form av <hacer>: <¿Qué sigues ____ aquí?> | haciendo || <Seguir> + gerundium.
T Skriv riktig form av <soler>: <Nosotros ____ ir andando.> | solemos / solíamos || I <nosotros> er det ikke noe vokalskifte: <solemos>. I fortid: <solíamos>.
T Skriv om med <acabar de>: <He llegado hace un minuto.> | Acabo de llegar / Yo acabo de llegar || Nåtid av <acabar> + <de> + infinitiv.
T Skriv om med <volver a>: <Ha llamado otra vez.> | Ha vuelto a llamar / Ella ha vuelto a llamar / Él ha vuelto a llamar || <Volver> tar over bøyningen: <ha vuelto>.
R Ordne livet til en røyker som sluttet. | Empezó a fumar a los dieciséis años. / Siguió fumando durante diez años. / Un día dejó de fumar. / Lleva cuatro años sin fumar. || Begynte, fortsatte, sluttet, har ikke røykt siden.
P Norsk «begynne, fortsette, slutte, pleie, gjenta»: Koble. | begynne å = ponerse a / fortsette å = seguir + gerundio / slutte å = dejar de / pleie å = soler / gjøre igjen = volver a || Fem uttrykk som gjør spansken din mye mer naturlig.`);
ferd({ id: "es11-perifrasis", kap: "Bygge bedre setninger", navn: "Begynne, slutte og pleie", ikon: "+ de", om: "Acabar de, volver a, dejar de, seguir, soler og llevar: små verbpar som sier mye.",
  forklar: () => [
    { t: "To verb sammen kan si noe om **når og hvordan** noe skjer. Spansk har et fast sett av slike:", f: tab([["Spansk", "Norsk"], ["<acabo de comer>", "jeg har akkurat spist"], ["<vuelvo a llamar>", "jeg ringer igjen"], ["<dejo de fumar>", "jeg slutter å røyke"], ["<suelo madrugar>", "jeg pleier å stå opp tidlig"], ["<me pongo a estudiar>", "jeg setter i gang med å lese"]]) },
    { t: "Lær **mellomordet** sammen med verbet. Det kan ikke gjettes fra norsk:", f: spalter([["de", "bla", ["<acabar de>", "<dejar de>"]], ["a", "gronn", ["<volver a>", "<ponerse a>", "<empezar a>"]], ["ingenting", "gul", ["<soler>", "<seguir>", "<llevar>"]]]) },
    { t: "Etter <seguir> og <llevar> kommer **-ndo**-formen, ikke infinitiv:", f: linjer([[["Sigo", "gronn", "fortsatt"], ["estudiando", "rod", "studerer jeg"], "."], [["Llevo dos años", "gronn", "i to år"], ["estudiando", "rod", "har jeg studert"], "."]]) },
    { t: "Legg merke til <llevar>: Norsk sier «**har** studert i to år», spansk bruker **nåtid**, for det pågår ennå. Det motsatte er <llevo dos años sin estudiar>." },
    { t: "Typiske feil:", f: feilrett([["Sigo vivir aquí.", "Sigo viviendo aquí."], ["Dejé fumar.", "Dejé de fumar."], ["Suelo de correr.", "Suelo correr."]]) }
  ],
  oppgave: grader([[B.fyll(PEB), PEP.par(4), PEG.sorter(2, 3), replikk(PES), B.fyll(PEB)], [B.fyll(PEB), PEF, PEP.b, PEG.sorter(3, 2), av(PEX), replikk(PES), PEN.sorter(2, 3)], [B.fylle(PEB), PEP.a, PEN.sorter(2, 4), PEO.bygg, av(PEX), B.skriv(PEB), PEG.hvilke], [PEO.skriv, av(PEX), B.rett(PEB), B.skriv(PEB), PEN.hvilke, replikk(PES)], [PEO.skriv, B.fylle(PEB, 4), av(PEX), B.rett(PEB), B.skriv(PEB)]]),
  rask: B.rask(PEB) });

/* ---------- Bindeord ---------- */
const RBI = {
  pero: "<Sin embargo> og <no obstante> = likevel, derimot. Sterkere og mer skriftlig enn <pero>. Skill det fra resten med komma.",
  aunque: "<Aunque> + vanlig nåtid eller fortid = selv om, når det man sier, er et faktum. Med <subjuntivo> betyr det «selv om det skulle …»: <Aunque llueva, salgo>.",
  plan: "<Por lo tanto, por eso, así que> = derfor, så. Følgen kommer etter.",
  porque: "<Porque> = fordi, midt i setningen. <Como> = siden, først i setningen. Årsaken kommer etter dem begge.",
  ademas: "<Además> = dessuten: noe mer i samme retning.",
  cambio: "<En cambio> og <mientras que> = derimot, mens: to som er ulike, stilles opp mot hverandre.",
  mientras: "<Mientras> = mens: to ting skjer samtidig.",
  sino: "<Sino> = men derimot. Brukes bare etter en nekting, når man retter noe: <no es médica, sino enfermera>.",
  orden: "<Primero, después, por último> ordner en tekst. <En primer lugar, por un lado … por otro> gjør det samme i en drøfting.",
  ejemplo: "<Por ejemplo> = for eksempel. <Es decir> = det vil si. <O sea> er det samme i dagligtale.",
  apesar: "<A pesar de> + substantiv eller infinitiv = til tross for: <a pesar de la lluvia>. Med et bøyd verb: <a pesar de que llueve>.",
  causa: "<A causa de, debido a, gracias a> + substantiv. <Gracias a> brukes når det er noe bra."
};
const BNB = bank(`Estoy cansado, [así que|porque|aunque] me voy a la cama. | Jeg er trøtt, så jeg går og legger meg. | plan |
No voy [porque|por eso|así que] tengo que trabajar. | Jeg blir ikke med, fordi jeg må jobbe. | porque |
El piso es pequeño. [Además|Sin embargo|En cambio], no tiene luz. | Leiligheten er liten. Dessuten er det ikke noe lys der. | ademas |
[Mientras|Aunque|Porque] yo cocino, tú pones la mesa. | Mens jeg lager mat, dekker du bordet. | mientras |
[Aunque|Porque|Mientras] hace frío, Irene lleva sandalias. | Selv om det er kaldt, går Irene med sandaler. | aunque |
Jonas es muy tranquilo; su hermano, [en cambio|además|por eso], no para. | Jonas er veldig rolig, broren hans derimot er aldri i ro. | cambio |
No quiero té, [sino|pero|aunque] café. | Jeg vil ikke ha te, men kaffe. | sino |
Había mucho tráfico; [por eso|sin embargo|además] llegamos tarde. | Det var mye trafikk, derfor kom vi for sent. | plan |
Estudió toda la semana. [Sin embargo|Por eso|Además], suspendió. | Hun leste hele uka. Likevel strøk hun. | pero |
[Como|Porque|Por eso] no había pan, hicimos arepas. | Siden det ikke var brød, lagde vi arepas. | porque |
Me gustan los deportes de invierno, [por ejemplo|es decir|sin embargo], el biatlón. | Jeg liker vintersport, for eksempel skiskyting. | ejemplo |
[A pesar de|Aunque|Gracias a] la lluvia, salimos a correr. | Til tross for regnet dro vi ut og løp. | apesar |
Mi abuela no ve bien, [pero|sino|así que] oye hasta los pensamientos. | Bestemor ser dårlig, men hun hører til og med tankene dine. | peroS |
[Primero|Por último|Sin embargo] se pelan las patatas y después se cortan. | Først skreller man potetene, og så skjærer man dem opp. | orden |
Tiene dieciséis años; [por lo tanto|sin embargo|en cambio], no puede votar. | Hun er seksten år og kan derfor ikke stemme. | plan |
[Gracias a|A pesar de|Aunque] tu ayuda, he aprobado. | Takket være hjelpen din har jeg bestått. | causa |
Aunque [es|ser|siendo] caro, lo voy a comprar. | Selv om det er dyrt, skal jeg kjøpe det. | aunque | ser | sea
No solo canta, [sino|pero|aunque] que también compone. | Hun ikke bare synger, hun lager også musikk. | sino |
Es vegano, [es decir|por ejemplo|en cambio], no come nada de origen animal. | Han er veganer, det vil si at han ikke spiser noe som kommer fra dyr. | ejemplo |
Thiago lee novelas; yo, [en cambio|además|por eso], prefiero los cómics. | Thiago leser romaner, jeg foretrekker derimot tegneserier. | cambio |
Cancelaron el vuelo [debido a|porque|aunque] la niebla. | Flyet ble innstilt på grunn av tåka. | causa |
Mateo escuchaba música [mientras|sino|así que] dibujaba. | Mateo hørte på musikk mens han tegnet. | mientras |
La ciudad es bonita. [Sin embargo|Por lo tanto|Además], yo no viviría allí. | Byen er fin. Likevel ville jeg ikke bodd der. | pero |
[Por un lado|Por último|Por ejemplo] me apetece ir; por otro, estoy muerta de sueño. | På den ene siden har jeg lyst til å gå, på den andre er jeg stuptrøtt. | orden |
A pesar de que [llovía|llover|lloviendo], nadie se fue. | Selv om det regnet, var det ingen som gikk. | apesar | llover
Camila no vino en coche, [sino|pero|así que] en bici. | Camila kom ikke med bil, men på sykkel. | sino |
Dormí mal y, [además|sin embargo|en cambio], me dolía la cabeza. | Jeg sov dårlig, og dessuten hadde jeg vondt i hodet. | ademas |
[Aunque|Por lo tanto|Además] no lo parece, mi tío tiene cincuenta años. | Selv om det ikke ser sånn ut, er onkelen min femti år. | aunque |
El museo cierra los lunes, [así que|sino|aunque] iremos el martes. | Museet er stengt på mandager, så vi går på tirsdag. | plan |
[Por último|En primer lugar|Por ejemplo], quiero dar las gracias a mi familia. | Til slutt vil jeg takke familien min. | orden |
En el norte llueve mucho, [mientras que|ya que|por lo que] en el sur falta agua. | I nord regner det mye, mens det mangler vann i sør. | cambio |
No dijo nada, [lo que|sin embargo|sino] me pareció raro. | Hun sa ingenting, noe jeg syntes var rart. | loque |
[Ya que|Aunque|Sin embargo] estás de pie, ¿me traes agua? | Siden du alt har reist deg, kan du hente litt vann til meg? | yaque |`,
  { ...RBI, peroS: "<Pero> = men, når begge deler stemmer. <Sino> brukes bare når det første er feil og rettes: <no es azul, sino verde>.", loque: "<Lo que> viser tilbake til hele setningen: noe som.", yaque: "<Ya que> = siden, ettersom. Årsaken er noe begge alt vet." }, "Hva er forholdet mellom delene: grunn, følge, motsetning, tillegg eller rekkefølge?");
const BNP = PAR(parbank(`sin embargo = likevel
por lo tanto = derfor, følgelig
aunque = selv om
mientras = mens
además = dessuten
en cambio = derimot
así que = så (følgen kommer etter)
por ejemplo = for eksempel
es decir = det vil si
a pesar de = til tross for
debido a = på grunn av
gracias a = takket være
por último = til slutt
en primer lugar = for det første
ya que = ettersom
sino = men (etter en nekting)
incluso = til og med
de hecho = faktisk, ja i virkeligheten
por si acaso = for sikkerhets skyld`), { par: "Koble bindeordet til betydningen.", a: "Hva heter det på spansk?", b: "Hva betyr uttrykket?" });
const BNG = GR(gruppebank(`årsak | porque ; ya que ; debido a ; a causa de ; como || Svarer på «hvorfor».
følge | así que ; por lo tanto ; por eso ; por consiguiente ; de modo que || Forteller hva det førte til.
motsetning | sin embargo ; aunque ; en cambio ; a pesar de ; no obstante || Det kommer noe man ikke ventet, eller noe ulikt.
tillegg | además ; también ; incluso ; asimismo ; encima || Noe mer i samme retning.`), { sorter: "Hva slags sammenheng viser bindeordet?", hvilke: "Hvilke bindeord viser **#**?" }, "Prøv å oversette til norsk: fordi, derfor, likevel, dessuten.");
const BND = PAR(parbank(`El ascensor se rompió, así que … = … subimos a pie hasta el quinto piso. || Følgen av at heisen ble ødelagt.
Aunque no me gusta el pescado, … = … el ceviche me encantó. || En motsetning.
Como era su cumpleaños, … = … le hicimos una tarta. || Årsaken først.
Mientras esperaba en el dentista, … = … leí una revista vieja. || Samtidig.
El hotel era barato. Además, … = … el desayuno estaba incluido. || Nok en god ting.
El examen era dificilísimo. Sin embargo, … = … todos aprobamos. || Noe man ikke ventet.
No es mi novio, sino … = … mi hermano. || Man retter det første.
Gracias a los bomberos, … = … el fuego no llegó a las casas. || Noe godt de har gjort.
A pesar de la nieve, … = … el cartero llegó puntual. || Noe man ikke ventet.
Hugo odia madrugar; Lucía, en cambio, … = … corre a las seis de la mañana. || To som er ulike.
Primero buscamos en el garaje y por último … = … miramos debajo de la cama. || Rekkefølge.
Tengo alergia, por eso … = … no puedo tener gato. || Følgen av allergien.`), { par: "Sett sammen delene.", a: "Hva er starten på setningen?", b: "Hvordan fortsetter setningen?" }, "", "Bindeordet til slutt røper om det kommer en følge, en motsetning eller noe mer.");
const BNO = OV(obank(`Selv om det regner, går vi ut. | Aunque llueve, salimos. = Aunque llueve, vamos a salir. = Salimos aunque llueve. = Aunque está lloviendo, salimos. = Aunque llueva, salimos. = Aunque llueva, saldremos. = Vamos a salir aunque llueve. = Aunque llueve, saldremos. | porque/sino
Jeg er syk, så jeg kan ikke komme. | Estoy [enfermo/enferma], así que no puedo ir. = Estoy [enfermo/enferma], por eso no puedo ir. = Estoy [malo/mala], así que no puedo ir. = Estoy [enfermo/enferma], así que no puedo venir. = Estoy [enfermo/enferma], por lo tanto no puedo ir. | porque/soy
Det er ikke min, men din. (boka: <el libro>) | No es mío, sino tuyo. = No es mío sino tuyo. = No es el mío, sino el tuyo. = No es mío, es tuyo. | pero/mi
Mens hun sov, lagde jeg middag. | Mientras (ella) dormía, (yo) hice la cena. = Mientras (ella) dormía, (yo) preparé la cena. = Mientras (ella) dormía, (yo) hacía la cena. = Mientras (ella) dormía, (yo) preparaba la cena. = Mientras (ella) dormía, (yo) cociné. = Hice la cena mientras (ella) dormía. = Preparé la cena mientras (ella) dormía. | durmió/porque
Siden jeg ikke hadde penger, gikk jeg. | Como no tenía dinero, fui a pie. = Como no tenía dinero, fui andando. = Como no tenía dinero, caminé. = Como no tenía dinero, me fui. = Como no tenía dinero, me fui andando. = Como no tenía dinero, me fui a pie. | porque/fue || Årsaken først: <como>. «Gikk» kan være til fots (<fui a pie>) eller dro (<me fui>).
Det er dyrt. Dessuten trenger jeg det ikke. | Es caro. Además, no lo necesito. = Es caro. Además, no me hace falta. = Es caro. Además no lo necesito. | sino/está
Filmen er lang. Likevel likte jeg den. | La película es larga. Sin embargo, me gustó. = La película es larga. Aun así, me gustó. = La película es larga. No obstante, me gustó. = La película es larga. Sin embargo, me ha gustado. = La película es larga. Sin embargo me gustó. | además/por
Takket være deg har jeg venner her. | Gracias a ti tengo amigos aquí. = Gracias a ti, tengo amigos aquí. = Tengo amigos aquí gracias a ti. = Gracias a ti, aquí tengo amigos. = Gracias a ti tengo amigas aquí. | por/tú
Søsteren min er høy. Jeg, derimot, er lav. | Mi hermana es alta. Yo, en cambio, soy [bajo/baja]. = Mi hermana es alta. En cambio, yo soy [bajo/baja]. = Mi hermana es alta. Yo, sin embargo, soy [bajo/baja]. = Mi hermana es alta; yo, en cambio, soy [bajo/baja]. | además/estoy
Til tross for kulda badet vi. | A pesar del frío, nos bañamos. = A pesar del frío nos bañamos. = Nos bañamos a pesar del frío. = A pesar del frío, nadamos. = A pesar del frío, nos hemos bañado. | aunque/hace`));
const BNX = spm(`v Hva er forskjellen på <porque> og <por qué>? | fordi / hvorfor | hvorfor / fordi | derfor / fordi | hvorfor / derfor || Ett ord uten aksent svarer. To ord med aksent spør.
v <No es francés, pero habla francés.> og <No es francés, sino belga.> Når brukes <sino>? | Når det første er feil, og man setter inn det riktige | Når begge deler er riktige | Når det er en grunn | Bare i spørsmål || <Sino> retter. <Pero> legger til en motsetning.
v <Aunque es rico, no gasta nada.> Hva vet vi om ham? | Han er rik. | Han er kanskje rik. | Han er ikke rik. | Han kommer til å bli rik. || <Aunque> + vanlig nåtid: Det er et faktum.
V Hvilken setning er riktig? | Como tenía sueño, me acosté. | Porque tenía sueño, así que me acosté. | Me acosté, como tenía sueño porque. | Aunque tenía sueño, me acosté por eso. || <Como> + årsaken, først i setningen.
V ¿Qué conector falta? «No tengo hambre. ____, el pastel tiene muy buena pinta.» | Sin embargo | Por lo tanto | Por ejemplo | Es decir || En motsetning. <Tener buena pinta> = se god ut.
V ¿Qué conector falta? «Las entradas eran gratis; ____, había muchísima gente.» | por eso | sin embargo | a pesar de | en cambio || Følgen av at det var gratis.
V ¿Qué conector falta? «La casa tiene jardín y, ____, está al lado de la playa.» | además | sin embargo | en cambio | por lo tanto || Nok en fordel.
G Fyll ut teksten. | A mi madre le encanta el silencio. A mi padre, [en cambio|además|por eso], le gusta tener la radio puesta. [Por eso|Sin embargo|Aunque] siempre discuten en el coche, [aunque|porque|así que] los dos acaban cantando. || Ulike, følge, motsetning.
G Fyll ut teksten. | [Como|Por eso|Sino] no funcionaba el horno, pedimos pizza. El repartidor se perdió, [así que|porque|aunque] cenamos a las once. [Además|En cambio|Aunque], la pizza era de piña. || Årsak først, følge, og enda en skuffelse. <La piña> = ananasen.
G Fyll ut teksten. | Las abejas son pequeñas; [sin embargo|por eso|además], son muy importantes. [Gracias a|A pesar de|Aunque] ellas tenemos muchas frutas. [Por lo tanto|En cambio|Por ejemplo], debemos protegerlas. || Motsetning, noe bra, konklusjon. <Las abejas> = biene.
G Fyll ut teksten. | En Oslo se cena pronto, [mientras que|porque|así que] en Madrid se cena a las diez. [Al principio|Por último|Es decir] me costó, pero ahora me encanta. [Incluso|Sino|En cambio] desayuno más tarde. || Kontrast, tid og «til og med».
G Fyll ut innlegget. | [En primer lugar|Por último|Sin embargo], el uniforme ahorra dinero. [Además|Aunque|Sino], nadie se ríe de la ropa de otros. [Sin embargo|Por ejemplo|Es decir], también quita libertad. || For det første, dessuten, likevel. Slik bygger man en drøfting.
G Fyll ut samtalen. | —¿Te llevas el paraguas?¶—Sí, [por si acaso|sin embargo|a pesar de].¶—Pero si hace sol.¶—Ya, [pero|sino|porque] estamos en Bergen. || <Por si acaso> = for sikkerhets skyld.
G Fyll ut meldingen. | Irene, no es el jueves, [sino|pero|aunque] el viernes. [Como|Así que|Por eso] el local cierra a las once, empezamos a las siete. ¡[Aunque|Porque|Sino] tengas examen, ven! || Retting, årsak først, og til slutt «selv om». <Aunque tengas> (<subjuntivo>): om du så har prøve.
F Hvilke bindeord passer? «Estaba enfermo; ____, fue a trabajar.» | sin embargo ; aun así ; a pesar de eso | por eso ; por lo tanto || Man venter at en som er syk, blir hjemme. Det gjorde han ikke.
F Hvilke bindeord passer? «Llegué tarde ____ había huelga de trenes.» | porque ; ya que | aunque ; así que ; sino || Årsaken kommer etter bindeordet. <La huelga> = streiken.
F Hvilke bindeord passer? «Nevaba mucho, ____ cerraron la carretera.» | así que ; por eso ; de modo que | aunque ; sino || Følgen kommer etter bindeordet.
M Hvilken setning har feil bindeord? | No es mala, sino tímida. / Es cara, pero buena. / No es cara, pero barata. / Es tímida, pero simpática. | 2 || Det første rettes: <No es cara, sino barata.>
M Hvilken setning har feil bindeord? | Comí porque tenía hambre. / Tenía hambre, así que comí. / Tenía hambre, porque comí. / Como tenía hambre, comí. | 2 || Man spiser fordi man er sulten, ikke omvendt.
M Hvilken setning har feil bindeord? | Aunque corrió, ganó. / Aunque corrió, perdió. / Corrió, pero perdió. / Corrió; sin embargo, perdió. | 0 || At den som løper fort, vinner, er ikke noe overraskende: <Como corrió, ganó.>
T Skriv ordet som mangler: <No soy noruego, ____ sueco.> | sino || Det første er feil og rettes.
T Skriv ordet som mangler: <A ____ de la nieve, el autobús llegó a tiempo.> | pesar || <A pesar de> = til tross for.
T Skriv bindeordet (ett ord): <____ estaba enferma, fue al concierto.> (selv om) | Aunque || <Aunque> + fortid: et faktum.
R Sett teksten i riktig rekkefølge. | Este verano quería aprender a nadar. / En primer lugar, busqué un curso barato. / Después compré un bañador y unas gafas. / Sin embargo, el primer día olvidé las gafas. / A pesar de todo, aprendí en tres semanas. || Bindeordene viser veien: først, så, likevel, til tross for alt.
R Sett argumentene i riktig rekkefølge. | Creo que el instituto debería empezar más tarde. / En primer lugar, los jóvenes necesitan dormir más. / Además, por la mañana nadie escucha. / Es verdad que los profesores saldrían más tarde. / Aun así, creo que todos ganaríamos. || Påstand, to argumenter, en innvending, konklusjon.`);
const BNT = medArk(tekster(`# ¿Móviles en clase?
~ **distraer** forstyrre, **el diccionario** ordboka, **guardar** legge bort
En mi instituto están prohibidos los móviles. Por un lado, entiendo la norma, ya que el móvil distrae mucho. Además, algunos graban a otros sin permiso. Por otro lado, el móvil es útil: por ejemplo, yo lo uso como diccionario. Los profesores dicen que podemos usar los ordenadores. Sin embargo, solo hay diez para treinta alumnos. Por lo tanto, propongo una solución intermedia: guardarlos en una caja y sacarlos cuando el profesor lo diga.
V ¿Qué opina la persona que escribe? | Quiere una solución intermedia. | Está a favor de prohibirlos siempre. | Está en contra de todas las normas. || <Propongo una solución intermedia.>
V ¿Qué problema hay con los ordenadores? | Son pocos. | Son viejos. | Están prohibidos. || <Solo hay diez para treinta alumnos.>
v Hva viser <sin embargo> her? | At det er et problem med lærernes forslag | At læreren har rett | At det kommer et eksempel || Lærerne sier én ting, virkeligheten er en annen.
V ¿Para qué usa el móvil la persona que escribe? | Para buscar palabras. | Para grabar las clases. | Para hablar con los profesores. || <Lo uso como diccionario.>
S Algunos alumnos graban a otros con permiso. | F || <Sin permiso> = uten lov.
v Hvilket bindeord innleder konklusjonen? | <Por lo tanto> | <Por ejemplo> | <Además> || <Por lo tanto> = derfor, følgelig.
# Mi primer maratón (casi)
~ **rendirse** gi opp, **la meta** målet, **el calambre** krampen
Como mi prima corre maratones, decidí correr uno yo también. Entrené seis meses, aunque en enero solo salí dos veces. El día de la carrera llovía; a pesar de eso, había miles de personas animando. Hasta el kilómetro treinta iba bien. De hecho, me sentía genial. Sin embargo, en el treinta y uno tuve un calambre y tuve que parar. No llegué a la meta, pero un señor de setenta años me dio un plátano mientras me adelantaba. El año que viene no correré un maratón, sino medio.
V ¿Por qué decidió correr un maratón? | Por su prima. | Por su médico. | Por dinero. || <Como mi prima corre maratones …>: årsaken kommer først.
S Entrenó mucho en enero. | F || <Aunque en enero solo salí dos veces.>
V ¿Qué pasó en el kilómetro treinta y uno? | Tuvo un calambre. | Se perdió. | Encontró a su prima. || Krampe, og måtte stoppe.
V ¿Qué hará el año que viene? | Correr medio maratón. | Correr un maratón. | No correr nada. || <No … un maratón, sino medio.> = ikke et helt, men et halvt.
v Hva er morsomt med mannen på sytti? | Han løper forbi fortelleren mens han gir bort en banan. | Han gir opp før fortelleren. | Han er faren til kusina. || <Mientras me adelantaba> = mens han løp forbi meg.`));
ferd({ id: "es11-binde", kap: "Bygge bedre setninger", navn: "Bindeord", ikon: "→ y", om: "Sin embargo, por lo tanto, aunque, mientras, además og en cambio: få setningene til å henge sammen.",
  forklar: () => [
    { t: "Med <y> og <pero> kommer du et stykke. Med bedre bindeord skjønner leseren **hvordan** tankene henger sammen:", f: tab([["Sammenheng", "Bindeord"], ["årsak", "<porque, como, ya que, debido a>"], ["følge", "<así que, por eso, por lo tanto>"], ["motsetning", "<sin embargo, aunque, en cambio>"], ["tillegg", "<además, incluso>"], ["samtidig", "<mientras>"]]) },
    { t: "Årsak og følge er to sider av samme sak. Se hva som kommer **etter** bindeordet:", f: linjer([["Llueve,", ["así que", "gronn", "følgen kommer"], "me quedo."], ["Me quedo", ["porque", "rod", "årsaken kommer"], "llueve."], [["Como", "rod", "årsaken først"], "llueve, me quedo."]]) },
    { t: "<Aunque> = selv om. Er det et faktum, bruker du vanlig verbform: <Aunque hace frío, salgo.> Det er kaldt, og du går ut likevel. Med konjunktiv, <Aunque haga frío, salgo>, sier du «selv om det skulle være kaldt»." },
    { t: "Norsk har ett «men», spansk har to:", f: bokser([["<pero>", "Begge deler stemmer: <Es caro, pero bueno.>", "bla"], ["<sino>", "Det første er feil og rettes: <No es caro, sino barato.>", "rod"]]) },
    { t: "En drøfting kan du bygge slik: <En primer lugar … Además … Sin embargo … Por lo tanto …> Skill uttrykkene fra resten av setningen med komma." }
  ],
  oppgave: grader([[B.fyll(BNB), BNP.par(4), BND.par(4), BNG.sorter(2, 3), BNT], [B.fyll(BNB), BNP.b, BNG.sorter(3, 2), av(BNX), BND.b, BNT], [B.fylle(BNB), BNP.a, BNG.sorter(4, 2), BNO.bygg, av(BNX), BNT, BND.par(5)], [BNO.skriv, av(BNX), B.fylle(BNB, 3), BNG.hvilke, BNT, B.rett(BNB)], [BNO.skriv, B.fylle(BNB, 4), av(BNX), B.rett(BNB), BNT]]),
  rask: B.rask(BNB) });

/* ---------- Alle, ingen, noen, for mye ---------- */
const RME = {
  todo: "<Todo> = hele, alle. Det retter seg etter ordet, og artikkelen må være med: <todo el día, toda la casa, todos los días, todas las casas>.",
  cada: "<Cada> = hver. Det bøyes aldri og har ingen artikkel: <cada día, cada noche>.",
  otro: "<Otro, otra> = en annen, en til. Aldri <un> eller <una> foran.",
  ningun: "<Ninguno> blir til <ningún> foran hankjønn entall, og <alguno> til <algún>: <ningún libro, algún día>.",
  dobbel: "Står <nada, nadie, nunca> eller <ningún> etter verbet, må <no> stå foran: <No veo nada>. Står de foran, trengs ikke <no>: <Nadie viene>.",
  algo: "<Algo> = noe, <nada> = ingenting. Om ting.",
  alguien: "<Alguien> = noen, <nadie> = ingen. Om folk. Er de objekt, må <a> være med: <No veo a nadie>.",
  demas: "<Demasiado> = for mye, for mange. Foran et substantiv retter det seg etter det: <demasiada sal, demasiados coches>. Foran et adjektiv eller etter et verb er det alltid <-o>.",
  mundo: "<Todo el mundo> = alle (folk). Verbet står i **entall**: <Todo el mundo sabe …>",
  mucho: "<Mucho, poco, bastante, suficiente> retter seg etter substantivet: <muchas horas, poca gente, bastantes sillas>."
};
const MEB = bank(`¿Quieres [otro|un otro|otra] café? | Vil du ha en kaffe til? | otro |
No hay [nadie|nada|alguien] en la oficina. | Det er ingen på kontoret. | alguien |
He limpiado [toda la|toda|todo la] casa. | Jeg har vasket hele huset. | todo |
Hay [demasiada|demasiado|demasiadas] sal en la sopa. | Det er for mye salt i suppa. | demas |
¿Has oído [algo|alguien|nadie]? —No, nada. | Har du hørt noe? – Nei, ingenting. | algo |
Estudio dos horas [cada|todo|cadas] tarde. | Jeg leser i to timer hver ettermiddag. | cada |
No tengo [ningún|ninguno|ninguna] problema contigo. | Jeg har ikke noe problem med deg. | ningun |
[Todos los|Todos|Cada los] martes hay mercado en la plaza. | Hver tirsdag er det marked på torget. | todo |
[Alguien|Algo|Algún] ha dejado la luz encendida. | Noen har latt lyset stå på. | alguien |
Hoy no he comido [nada|algo|nadie]. | I dag har jeg ikke spist noe. | dobbel |
Estas botas son [demasiado|demasiadas|demasiada] grandes para mí. | Disse støvlene er for store for meg. | demas |
No conozco [a nadie|nadie|a alguien] en esta fiesta. | Jeg kjenner ingen på denne festen. | alguien |
Todo el mundo [sabe|saben|sabemos] nadar en mi familia. | Alle kan svømme i familien min. | mundo |
¿Hay [algún|alguno|alguna] cajero por aquí? | Finnes det en minibank i nærheten? | ningun |
Necesitamos [otra|una otra|otro] silla. | Vi trenger en stol til. | otro |
Me he bebido [todo el|todo|cada el] zumo. Perdón. | Jeg har drukket opp all juicen. Unnskyld. | todo |
Vino [poca|poco|pocas] gente a la charla. | Det kom lite folk på foredraget. | mucho |
No he visto [ninguna|ningún|ningunas] película de ese director. | Jeg har ikke sett noen film av den regissøren. | ningun |
Trabajas [demasiado|demasiada|demasiados]. Necesitas vacaciones. | Du jobber for mye. Du trenger ferie. | demas |
[Cada|Todo|Cada un] alumno recibe un ordenador. | Hver elev får en datamaskin. | cada |
[Nadie|Nada|Nadie no] quiere sentarse delante. | Ingen vil sitte foran. | dobbel |
¿Te gustaría [algo|alguno|alguien] más? —No, gracias. | Vil du ha noe mer? – Nei takk. | algo |
No hay [bastantes|bastante|bastanta] sillas para todos. | Det er ikke nok stoler til alle. | mucho |
He llamado tres veces y no contesta [nadie|alguien|nada]. | Jeg har ringt tre ganger, og ingen svarer. | dobbel |
[Todas las|Todas|Todos las] ventanas dan al patio. | Alle vinduene vender ut mot gårdsplassen. | todo |
¿Tienes alguna pregunta? —No, [ninguna|ningún|nadie]. | Har du noen spørsmål? – Nei, ingen. | ningunA |
Compra [otras|unas otras|otros] dos botellas, por si acaso. | Kjøp to flasker til, for sikkerhets skyld. | otro |
[Ninguno|Ningún|Nadie] de mis amigos sabe cocinar. | Ingen av vennene mine kan lage mat. | ningunA |
Pasa [demasiadas|demasiado|demasiada] horas delante de la pantalla. | Hun sitter for mange timer foran skjermen. | demas |
No le cuentes [nada|nadie|ninguna] a mi madre. | Ikke fortell noe til moren min. | dobbel |
Hay un autobús [cada|todos|cada los] diez minutos. | Det går en buss hvert tiende minutt. | cada |
[Algunas|Algunos|Alguien] personas comen insectos y dicen que están buenos. | Noen mennesker spiser insekter og sier at de er gode. | ningunB |
El perro lo ha mordido [todo|todos|todo el]: los zapatos, el cable, mi libro. | Hunden har bitt i alt: skoene, ledningen, boka mi. | todoA |
Nunca [dice|no dice|dicen] nada, pero lo oye todo. | Han sier aldri noe, men han hører alt. | dobbel |`,
  { ...RME, ningunA: "Står det alene eller foran <de>, brukes hele formen: <ninguno, ninguna>. <Nadie> kan ikke stå foran <de> + en gruppe.", ningunB: "<Algunos, algunas> = noen (flere). Det retter seg etter substantivet: <algunas personas>.", todoA: "<Todo> alene = alt. Da har det ingen artikkel, og <lo> står gjerne foran verbet: <Lo sé todo>." }, "Handler det om ting eller folk? Er det hankjønn, hunkjønn, entall eller flertall?");
const MEO = OV(obank(`En kaffe til, takk. | Otro café, por favor. = Por favor, otro café. = Un café más, por favor. = Otro café, gracias. | un/otra
Jeg ser ingen. | (Yo) no veo a nadie. = A nadie veo. = (Yo) no estoy viendo a nadie. | alguien/nada || Objektet er en person: <a nadie>. Og <no> må være med.
Det er for mange biler. | Hay demasiados coches. = Hay demasiados carros. = Hay demasiados autos. = Son demasiados coches. | demasiado/están
Jeg har ikke spist noe. | (Yo) no he comido nada. = (Yo) no comí nada. = Nada he comido. | algo/nadie
Alle vet det. (bruk <todo el mundo>) | Todo el mundo lo sabe. = Lo sabe todo el mundo. = Eso lo sabe todo el mundo. = Todo el mundo sabe eso. | saben/la
Hun leser hele dagen. | (Ella) lee todo el día. = (Ella) está leyendo todo el día. = (Ella) se pasa el día leyendo. | cada/toda
Jeg løper hver dag. | (Yo) corro todos los días. = (Yo) corro cada día. = Todos los días corro. = Cada día corro. = (Yo) salgo a correr todos los días. = (Yo) salgo a correr cada día. | todo/el
Har noen ringt? | ¿Ha llamado alguien? = ¿Alguien ha llamado? = ¿Llamó alguien? = ¿Me ha llamado alguien? = ¿Alguien llamó? | nadie/algo
Jeg har ingen søsken. | (Yo) no tengo hermanos. = (Yo) no tengo ningún hermano. = (Yo) no tengo hermanas ni hermanos. = (Yo) no tengo hermanos ni hermanas. | nadie/nada || Ved ting og folk man kan telle, sier spansk gjerne bare <no tengo hermanos>, uten noe ord for «ingen».
Denne suppa er for varm. | Esta sopa está demasiado caliente. = La sopa está demasiado caliente. | demasiada/es
Har du noen spørsmål? | ¿Tienes alguna pregunta? = ¿Tenéis alguna pregunta? = ¿Tiene alguna pregunta? = ¿Tienes preguntas? = ¿Alguna pregunta? = ¿Tienen alguna pregunta? | alguien/algún
Ingen av vennene mine røyker. | Ninguno de mis amigos fuma. = Ninguna de mis amigas fuma. = No fuma ninguno de mis amigos. = No fuma ninguna de mis amigas. | nadie/ningún`));
const MEG = GR(gruppebank(`todo el | ____ día ; ____ verano ; ____ pan ; ____ mundo ; ____ barrio || Hankjønn entall.
toda la | ____ noche ; ____ semana ; ____ leche ; ____ verdad ; ____ familia || Hunkjønn entall.
todos los | ____ días ; ____ libros ; ____ vecinos ; ____ problemas ; ____ mapas || Hankjønn flertall. <Problema> og <mapa> er hankjønn.
todas las | ____ tardes ; ____ mesas ; ____ fotos ; ____ manos ; ____ ciudades || Hunkjønn flertall. <Foto> og <mano> er hunkjønn.`), { sorter: "Hva passer foran ordet?", hvilke: "Hvor passer **<#>**?" }, "Finn kjønnet og tallet til substantivet.");
const MEF = (() => { const S = L(`gente | sing f | folk
coches | plur m | biler
ruido | sing m | bråk
sillas | plur f | stoler
dinero | sing m | penger
preguntas | plur f | spørsmål
trabajo | sing m | arbeid
problemas | plur m | problemer
luz | sing f | lys
mapas | plur m | kart
agua | sing f | vann
paciencia | sing f | tålmodighet
ideas | plur f | ideer
tráfico | sing m | trafikk
manos | plur f | hender
fotos | plur f | bilder
tiempo | sing m | tid
días | plur m | dager`).map(x => del(x)), E = { "sing m": "o", "sing f": "a", "plur m": "os", "plur f": "as" }, Q = [["demasiad", "for mye/mange"], ["much", "mye/mange"], ["poc", "lite/få"], ["tant", "så mye/mange"]];
  return (r, n) => { const [o, k, nb] = r.av(vindu(S, n, 9)), [st, qn] = r.av(n < 3 ? Q.slice(0, 3) : Q), alt = Object.values(E).filter(x => x !== E[k]), los = [{ t: `<${st}${E[k]} ${o}>: ${{ "sing m": "hankjønn entall", "sing f": "hunkjønn entall", "plur m": "hankjønn flertall", "plur f": "hunkjønn flertall" }[k]}.` }, ...(/problemas|mapas/.test(o) ? [{ t: "<El problema> og <el mapa> er hankjønn, selv om de slutter på <-a>." }] : o === "agua" ? [{ t: "Det heter <el agua>, men ordet er hunkjønn: <mucha agua>." }] : /manos|fotos/.test(o) ? [{ t: "<La mano> og <la foto> er hunkjønn, selv om de slutter på <-o>." }] : [])]; return n < 4 ? V(`«${nb}»: Hvilken form av <${st}o> (${qn}) passer til <${o}>?`, `${st}${E[k]} ${o}`, alt.map(x => `${st}${x} ${o}`), los, { ...ES, hint: "Finn kjønn og tall. Hva heter det med <el/la/los/las>?" }) : TE(`Skriv riktig form av <${st}o> (${qn}) foran ordet: <____ ${o}> (${nb}).`, [`${st}${E[k]}`, `${st}${E[k]} ${o}`], los, { ...ES, hint: "Finn kjønn og tall. Hva heter det med <el/la/los/las>?" }); }; })();
const MES = samtaler(`@ På en restaurant.
Camarera: ¿Desean algo más?
Tú: …
= Sí, otra botella de agua, por favor. | Sí, una otra botella de agua, por favor. | Sí, nada botella de agua, por favor. || Aldri <una> foran <otra>.
@ Du kommer hjem til vertsfamilien.
Rosa: ¿Ha llamado alguien?
Tú: …
= No, no ha llamado nadie. | No, ha llamado nadie. | No, no ha llamado alguien. || <Nadie> etter verbet krever <no> foran.
@ I klesbutikken.
Dependiente: ¿Qué tal le queda?
Tú: …
= Me queda demasiado grande. | Me queda demasiada grande. | Me queda grandes demasiado. || Foran et adjektiv er det alltid <demasiado>.
@ Dere skal på konsert.
Hugo: ¿Viene Mateo?
Tú: …
= Viene todo el mundo. | Vienen todo el mundo. | Viene todos. || <Todo el mundo> + entall.
@ En venninne er nysgjerrig.
Irene: ¿Qué te ha dicho el jefe?
Tú: …
= Nada importante. | Nadie importante. | Ningún importante. || Om ting: <nada>.
@ Du har blitt frisk.
Abuela: ¿Te duele algo?
Tú: …
= No, ya no me duele nada. | No, ya me duele nada. | No, ya no me duele algo. || <No … nada>: dobbel nekting er riktig på spansk.
@ På biblioteket.
Sonia: ¿Tienes algún libro de poesía?
Tú: …
= No, no tengo ninguno. | No, no tengo ningún. | No, tengo nadie. || Alene: <ninguno>. Foran et substantiv: <ningún libro>.
@ Dere snakker om trening.
Lucía: ¿Cuándo corres?
Tú: …
= Cada mañana, antes de clase. | Cada la mañana, antes de clase. | Todas mañanas, antes de clase. || <Cada mañana> eller <todas las mañanas>.`);
const MEX = spm(`v <Otro café> og <un café más>: Hva betyr begge? | en kaffe til | en annerledes kaffe | en halv kaffe | ingen kaffe || <Otro> betyr både «en annen» og «en til». Sammenhengen avgjør.
v På norsk ville «Jeg ser **ikke ingen**» blitt feil. Hva med <No veo a nadie>? | Det er helt riktig på spansk. | Det betyr at jeg ser alle. | Det er feil på spansk også. | Det er bare dagligtale. || Spansk **krever** dobbel nekting når <nadie> eller <nada> står etter verbet.
v <No vino nadie> og <Nadie vino>. Hva er forskjellen? | Ingen, begge betyr at ingen kom | Den første betyr at alle kom | Den andre er feil | Den første er framtid || Foran verbet trenger <nadie> ikke <no>.
v Hva er forskjellen? <Toda la semana> / <todas las semanas> | hele uka / hver uke | hver uke / hele uka | denne uka / neste uke | alle dagene / ingen dager || Entall: hele. Flertall: alle, hver.
V Hvilken setning er riktig? | Todo el mundo está contento. | Todo el mundo están contentos. | Todos el mundo están contentos. | Todo mundo el está contento. || <El mundo> er entall.
V Hvilken setning er riktig? | No quiero nada. | Quiero nada. | No quiero algo nada. | Nada no quiero. || <No> + verb + <nada>.
G Fyll ut samtalen. | —¿Hay [alguien|algo|ningún] en casa?¶—No, no hay [nadie|nada|alguien].¶—Pues he oído [algo|alguien|nadie] en la cocina. || Folk, folk, ting.
G Fyll ut samtalen. | —¿Tienes [algún|alguno|alguien] plan para hoy?¶—No, [ninguno|ningún|nadie].¶—¿Y si vemos [otra|una otra|otro] película? || Foran hankjønn: <algún>. Alene: <ninguno>. Aldri <una otra>.
G Fyll ut samtalen. | —Has puesto [demasiado|demasiada|demasiados] queso.¶—El queso nunca es [demasiado|demasiada|demasiados].¶—¿Y [todas|todos|toda] estas aceitunas? || <El queso> er hankjønn entall, <las aceitunas> hunkjønn flertall.
G Fyll ut meldingen. | He mirado en [todos los|todos|cada los] cajones y no encuentro [nada|nadie|algo]. ¿[Alguien|Algún|Algo] ha visto mi pasaporte? Salgo en [pocas|poca|poco] horas. || Alle skuffene, ingenting, noen, få timer.
G Fyll ut meldingen. | Vecinos: [alguien|algo|algún] deja basura en el ascensor [cada|todas|todo] noche. Hay [bastantes|bastante|mucho] contenedores en la calle. No cuesta [nada|nadie|algo] usarlos. || <Cada noche> eller <todas las noches>. <El contenedor> = søppelkassen.
G Fyll ut teksten. | En la isla de Tabarca vive muy [poca|poco|pocas] gente. En invierno no hay casi [nadie|alguien|ningún], pero en verano llegan [muchos|mucho|mucha] turistas [cada|todo|todos] día. || Tabarca ligger utenfor Alicante og er den minste øya i Spania med fast bosetning.
G Fyll ut teksten. | Mi tía lo guarda [todo|todos|cada]. Tiene [demasiadas|demasiado|demasiados] tazas, pero [ninguna|ningún|nada] es igual que [otra|una otra|otro]. || Alt, for mange, ingen, en annen.
F Hvilke setninger er riktige? | No tengo nada. ; Nada me gusta. ; Nunca dice nada. | Tengo nada. ; Nada no me gusta. || <No> trengs når nektingen står etter verbet.
F Hvilke uttrykk betyr «hver dag»? | cada día ; todos los días | todo el día ; otro día || <Todo el día> = hele dagen. <Otro día> = en annen dag.
F Hva kan stå foran <café>? | otro ; ningún ; demasiado ; todo el | un otro ; cada el || <Otro café, ningún café, demasiado café, todo el café>.
M Trykk på setningen som er feil. | No hay nadie. / Nadie lo sabe. / Conozco a nadie. / No conozco a nadie. | 2 || <Nadie> etter verbet krever <no>.
M Trykk på setningen som er feil. | Cada día como fruta. / Cada días como fruta. / Todos los días como fruta. / Algunos días como fruta. | 1 || <Cada> + entall.
M Trykk på setningen som er feil. | Son demasiado caros. / Hay demasiados perros. / Gritas demasiado. / Son demasiados caros. | 3 || Foran et adjektiv: <demasiado caros>.
M Trykk på setningen som er feil. | Algún día iré. / Ningún tren para aquí. / Alguno tren llegará. / No queda ninguno. | 2 || Foran hankjønn entall: <algún tren>.
T Svar nektende med hele setningen: <¿Ves algo?> → No, no ____ ____. | veo nada || <Algo> → <nada>, og <no> foran verbet.
T Skriv ordet som mangler: <Este pueblo es aburrido; vamos a ____.> (en annen, ett ord) | otro || <Otro>, uten <un>.
T Skriv ordet som mangler: <____ el mundo quería una foto con ella.> | Todo || <Todo el mundo> = alle.
T Gjør om til nekting med <nunca> foran: <No llega nunca tarde.> | Nunca llega tarde / Nunca llega tarde ella || <Nunca> foran verbet: ingen <no>.
C Om ting eller om folk? | ting: nada ; algo ; todo / folk: nadie ; alguien ; todo el mundo || <Algo–nada, alguien–nadie> er to par.
C Hvor mye? | for mye: demasiada sal ; demasiados platos / mye eller nok: mucha sal ; bastantes platos ; suficiente agua / lite eller ingen: poca sal ; ningún plato ; muy poca agua || <Bastante> = ganske mye, nok.
R Fra flest til færrest. | Viene todo el mundo. / Viene mucha gente. / Vienen algunos. / Vienen muy pocos. / No viene nadie. || Alle, mange, noen, veldig få, ingen.
W Si at du ikke kjenner noen her. | No conozco a nadie aquí. = Aquí no conozco a nadie. = No conozco aquí a nadie. | alguien || <No … a nadie>.`);
const MET = medArk(tekster(`# La reunión de vecinos
~ **el ascensor** heisen, **quejarse** klage, **el acta** referatet
Cada tres meses hay una reunión de vecinos en mi edificio. Nadie quiere ir, pero todo el mundo se queja después si falta. El señor del segundo dice que hay demasiado ruido. La señora del cuarto dice que no oye nada, pero es que no lleva nunca el audífono. Alguien propone arreglar el ascensor; otro dice que es demasiado caro. Al final no se decide nada y todos se van a casa. Algunos bajan por la escalera, claro: el ascensor sigue roto.
V ¿Cuántas reuniones hay al año? | Cuatro. | Tres. | Doce. || <Cada tres meses> = hver tredje måned.
S Todos los vecinos van con ganas a la reunión. | F || <Nadie quiere ir.>
v Hvorfor hører ikke damen i fjerde noe? | Hun går aldri med høreapparatet. | Det er ikke noe bråk. | Hun bor øverst. || <No lleva nunca el audífono.>
V ¿Qué deciden? | Nada. | Arreglar el ascensor. | Comprar otro ascensor. || <Al final no se decide nada.>
v Hva er det ironiske i slutten? | De går ned trappa fordi heisen fortsatt er ødelagt. | De tar heisen selv om den er dyr. | Ingen vil gå hjem. || <El ascensor sigue roto.>
# Una semana sin comprar nada
~ **gastar** bruke penger, **el reto** utfordringen, **el trueque** byttehandelen
Camila se propuso un reto: pasar toda una semana sin comprar nada. El lunes fue fácil, porque tenía bastante comida en casa. El martes todos sus amigos fueron a tomar algo y ella pidió agua del grifo. El miércoles ya no quedaba ningún yogur ni casi café. El jueves cambió unos huevos de su abuela por otra bolsa de café. Algunos le dijeron que era demasiado estricta. Al final de la semana había ahorrado bastante dinero, pero lo mejor fue otra cosa: no había echado de menos casi nada.
V ¿Cuál era el reto? | No gastar dinero durante siete días. | No comer fuera durante un mes. | No hablar con nadie. || <Toda una semana sin comprar nada.>
V ¿Cómo consiguió café? | Lo cambió por huevos. | Lo compró el jueves. | Se lo pidió a un amigo. || <Cambió unos huevos por otra bolsa de café.>
S El miércoles quedaban muchos yogures. | F || <No quedaba ningún yogur.>
V ¿Qué fue lo mejor para ella? | Casi no echó nada de menos. | Ahorrar dinero. | Beber agua del grifo. || <Lo mejor fue otra cosa: no había echado de menos casi nada.>
S Camila piensa repetir el reto cada mes. | N || Det står det ingenting om.`));
ferd({ id: "es11-mengde", kap: "Bygge bedre setninger", navn: "Alle, ingen, noe, for mye", ikon: "0–100", om: "Todo, otro, ninguno, cada og demasiado, og hvorfor det heter «no veo nada».",
  forklar: () => [
    { t: "Folk og ting har hver sine ord:", f: tab([["", "ting", "folk"], ["noe, noen", "<algo>", "<alguien>"], ["ingenting, ingen", "<nada>", "<nadie>"], ["alt, alle", "<todo>", "<todo el mundo>"]]) },
    { t: "På spansk er **dobbel nekting** riktig. Står <nada, nadie, nunca> etter verbet, må <no> være foran:", f: linjer([[["No", "rod"], "veo", ["nada", "rod"], "."], [["Nadie", "rod"], "viene.", ["(uten no)", "gronn"]]]) },
    { t: "<Todo> og <demasiado> retter seg etter ordet de hører til. <Cada> bøyes aldri:", f: tab([["", "entall", "flertall"], ["hele, alle", "<todo el día, toda la casa>", "<todos los días, todas las casas>"], ["for mye, for mange", "<demasiado ruido, demasiada sal>", "<demasiados coches, demasiadas horas>"], ["hver", "<cada día, cada hora>", "finnes ikke"]]) },
    { t: "Foran et **adjektiv** er det alltid <demasiado>: <demasiado grande, demasiado caras>." },
    { t: "<Ninguno> og <alguno> mister <-o> foran hankjønn entall: <ningún amigo, algún día>. Alene har de hele formen: <No tengo ninguno.>" },
    { t: "Tre klassiske feil:", f: feilrett([["Un otro café.", "Otro café."], ["Todo el mundo saben.", "Todo el mundo sabe."], ["Veo nadie.", "No veo a nadie."]]) }
  ],
  oppgave: grader([[B.fyll(MEB), MEF, MEG.sorter(2, 3), replikk(MES), MET], [B.fyll(MEB), MEF, MEG.sorter(3, 2), av(MEX), replikk(MES), MET], [B.fylle(MEB), MEG.sorter(4, 2), MEO.bygg, av(MEX), MEF, MET, MEG.hvilke], [MEO.skriv, av(MEX), B.rett(MEB), MEF, B.fylle(MEB, 3), MET], [MEO.skriv, B.fylle(MEB, 4), av(MEX), B.rett(MEB), MET, MEF]]),
  rask: B.rask(MEB) });
}
