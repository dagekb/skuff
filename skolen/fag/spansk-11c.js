/* Skolen: spansk, VG1. Liv og samfunn. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-11.js. */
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
const grader = g => (n, r) => r.av(g[n - 1])(r, n); const heile = f => (r, n) => f(r, r.av([1, 2, 3, 4, 5]));                                            // grader([[lag, lag], …]): en liste med oppgavelagere per grad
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
const EGNE = /^(Lucía|Mateo|Camila|Thiago|Jonas|Amina|Hugo|Andrés|Carmen|Churro|Taco|Ana|Pablo|Marta|Diego|Elena|Sara|Juan|María|Daniel|Laura|Sevilla|Madrid|Barcelona|Oslo|Bogotá|Bergen|México|España|Noruega|Colombia|Argentina|Perú|Chile|Cuba|Granada|Valencia|Buenos|Picasso|Goya|Gaudí|Frida|Colón|Europa|América|Internet|Navidad|Bilbao|Galicia|Cataluña|Andalucía|Canarias|Cusco|Lima|Santiago|Guatemala|Bolivia|Uruguay|Cervantes|Almodóvar|Gaudí|Irene|Nora|Sofía|Bruno|Valeria)$/;
const brikker = s => ordrens(s).split(" ").map((w, i) => i || EGNE.test(w) ? w : w[0].toLowerCase() + w.slice(1));
// Bygg av brikker: uten stor bokstav og tegn, så alle riktige rekkefølger godtas
const BY = (q, rette, ekstra, losning, mer) => { const svar = brikker(rette[0]), har = [...svar, ...ekstra].map(w => w.toLowerCase()), kan = a => { const b = har.slice(); return a.every(w => { const i = b.indexOf(w.toLowerCase()); return i >= 0 && b.splice(i, 1); }); }; const ogsaa = [...new Set(rette.slice(1).map(brikker).filter(kan).map(a => a.map(w => [...svar, ...ekstra].find(x => x.toLowerCase() === w.toLowerCase())).join(" ")))].filter(x => x !== svar.join(" ")); return { type: "bygg", sp: q, svar, ekstra, skille: " ", ...(ogsaa.length ? { ogsaa } : {}), losning, ...ES, ...mer }; };

/* ---------- Setningsbank ----------  «Ayer [fui|voy|iba] al cine. | norsk | regel | (infinitiv eller tips) | annet riktig / annet riktig». Første i klammen er riktig.
   Fjerde felt må være med når eleven kan skrive formen selv. */
const hel = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), feilene = s => /\[([^\]]+)\]/.exec(s)[1].split("|").slice(1), medFeil = (s, f) => f === "–" ? s.replace(/\[[^\]]+\] ?/, "").replace(/^(¿?¡?)(.)/, (m, a, b) => a + b.toUpperCase()) : s.replace(/\[[^\]]+\]/, f), rett1 = s => /\[([^|\]]+)/.exec(s)[1];
const bank = (tekst, regler, hint) => L(tekst).map(x => { const [s, nb, k, cue = "", alt = ""] = del(x); if (!regler[k]) throw new Error("Mangler regel " + k + " for: " + s); if (!/\[/.test(s)) throw new Error("Mangler hull: " + s); return { s, nb, regel: regler[k], k, cue, alt: alt ? alt.split("/").map(y => y.trim()) : [], hint: hint || "Les hele setningen, og se etter ordene som bestemmer formen." }; });
const vis = x => [{ t: `<${hel(x.s)}> (${x.nb})` }, { t: x.regel }];
const B = {   // lager oppgaver av en setningsbank l
  fyll: l => (r, n) => { const x = r.av(vindu(l, n)); return FY(`${sp("fyll", n)} «${x.nb}»`, x.s, vis(x), { hint: hj("fyll", n, x.hint), hvis: Object.fromEntries(feilene(x.s).map(f => [f, x.regel])) }); },
  fylle: (l, k = 2) => (r, n) => { const v = r.trekk(vindu(l, n), k); return FY(`${sp("fylle", n)}\n${v.map(x => `«${x.nb}»`).join("\n")}`, v.map(x => x.s).join("\n"), v.map(x => ({ t: `<${hel(x.s)}> ${x.regel}` })), { hint: hj("fylle", n, v[0].hint) }); },
  velg: l => (r, n) => { const x = r.av(vindu(l, n)); return V(`${sp("velg", n)} «${x.nb}»`, hel(x.s), feilene(x.s).map(f => medFeil(x.s, f)), vis(x), { ...ES, hint: hj("velg", n, x.hint) }); },
  rett: l => (r, n) => { const x = r.av(vindu(l, n)), f = r.av(feilene(x.s)); return TE(`${sp("rett", n)} «${x.nb}»`, [hel(x.s), ...x.alt.map(a => medFeil(x.s, a))], [{ t: `Feilen er <${f}>. Her skal det stå <${rett1(x.s)}>.` }, ...vis(x)], { ...ES, start: medFeil(x.s, f), hint: hj("rett", n, x.hint) }); },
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
const samtaler2 = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b); return { om: l[0].slice(1).trim(), l: rep(l.slice(1)) }; });
const samtaleRekke = l => (r, n) => { const x = r.av(vindu(l, n, 6)); return RE(`${x.om} ${sp("samtale", n)}`, x.l.map(([a, b]) => `${a}: ${b}`), x.l.map(([a, b]) => ({ t: `${a}: <${b}>` })), { ...ES, hint: hj("samtale", n, "Finn hilsenen eller det første spørsmålet. Se så etter svar som hører til spørsmålene.") }); };

/* ---------- Spørsmål på én linje ----------  «kode spørsmål | felt | felt || forklaring || hint || tittel :: tekst på et ark». ¶ gir ny linje.
   Stor bokstav: svarene er spanske. Liten: norske. Spørsmål som begynner med ¿, er spanske.
   V v velg ett: riktig | feil | feil …     F f flere: riktig ; riktig | feil ; feil     P p par: a = b / a = b     C c sorter: kurv: a ; b / kurv: c     R r rekke: først / så / sist
   T t skriv: svar / annet svar     G fyll: tekst med [riktig|feil]     W bygg: setning = annen | ekstra / ekstra     M trykk på setning: a / b / c | nummer fra 0     A tall eller årstall: svar | enhet
   S påstand på spansk | V, F eller N     s påstand på norsk | V eller F     O ord fra teksten | betydning | feil …     K kart: kartet | svar | utsnitt */
const TF = ["Verdadero", "Falso", "No se dice"], HINT = { S: "", F: "Les hvert alternativ for seg. Flere kan være riktige.", P: "Begynn med dem du er sikker på.", C: "Begynn med dem du er sikker på.", R: "Finn det som må komme først.", V: "Stryk først det du vet er galt.", O: "Finn ordet i teksten, og les hele setningen det står i.", K: "Trykk på kartet for å velge." };
const lesSp = (linje, tekst) => {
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
    case "M": return { type: "merk", sp: q, biter: D(x[0], " / "), svar: x[1].split(",").map(Number), losning: h, ...mer };
    case "A": return { type: "tall", sp: q, svar: +x[0], ...(x[1] ? { enhet: x[1] } : { aar: true }), losning: h, hint: mer.hint };
    case "O": return V(`Hva betyr <${sp0}> i teksten?`, x[0], x.slice(1), h, { hint: HINT.O });
    case "E": return { ...V(x[0][0] === "¿" ? `<${x[0]}>` : x[0], x[1], x.slice(2), h, mer), fig: /^[A-Z]{2}$/.test(sp0) ? F.flagg(sp0) : F.bilde(sp0) };
    case "K": return { type: "kart", sp: q, kart: x[0], svar: x[1].includes(",") ? x[1].split(",") : x[1], ...(x[2] ? { rundt: x[2] } : {}), losning: h, hint: mer.hint };
    case "S": { const sv = { V: TF[0], F: TF[1], N: TF[2] }[x[0]]; if (!sv) throw new Error("S: " + linje); return es ? { type: "valg", sp: `${tekst ? "<¿Verdadero, falso o no se dice?>" : "<¿Verdadero o falso?>"}\n\n<${sp0}>`, valg: tekst ? TF : TF.slice(0, 2), svar: sv, losning: h, ...ES, hint: tekst ? "<No se dice> betyr at teksten verken sier ja eller nei." : tips || "Les nøye. Ett ord kan avgjøre." } : { type: "valg", sp: `Er dette riktig?\n\n${sp0}`, valg: ["Ja", "Nei"], svar: x[0] === "V" ? "Ja" : "Nei", losning: h, hint: tips || "Les nøye. Ett ord kan avgjøre." }; }
  }
  throw new Error("Ukjent spørsmål: " + linje);
};
const KODE = /^[EeVvFfPpCcRrTtGWMASsOK] /, spm = t => L(t), av = l => (r, n) => lesSp(r.av(vindu(l, n)));
const forst = (l, a, b) => (r, n) => lesSp(r.av(l.slice(a, b)));
/* ---------- Lesetekster ----------  «# Tittel», «~ ordhjelp», avsnitt skilt med tom linje, og så spørsmålene, fra det som står rett fram til det man må tenke seg til */
const tekster = t => t.trim().split(/\n(?=# )/).map(b => { const l = b.trim().split("\n").map(x => x.trim()), i = l.findIndex((x, j) => j && KODE.test(x) && x.includes(" | ")), h = l.find(x => x[0] === "~"); return { tittel: l[0].slice(1).trim(), hjelp: h && h.slice(1).trim(), tab: l.slice(1, i).filter(x => x[0] === "+").map(x => x.slice(1).split(" ; ").map(y => y.trim())), x: l.slice(1, i).filter(x => !/^[~+]/.test(x)).join("\n").trim(), q: l.slice(i).filter(Boolean) }; });
const ordhjelp = h => h ? `<p class="ordhj" lang="nb" style="font-size:15px;line-height:1.5;margin:4px 0 10px;padding:6px 10px;border-left:4px solid var(--kant)">${T(e("**Ordhjelp:** " + h))}</p>` : undefined;
// Linjer som begynner med + er rader i en tabell
// Grad 1 får de letteste spørsmålene til en tekst, grad 5 de vanskeligste
const velgSp = (r, q, n, k = 4) => { const b = Math.min(q.length, k + 1), s = Math.round((n - 1) / 4 * (q.length - b)), i = r.trekk(Array.from({ length: b }, (_, j) => s + j), Math.min(k, b)); return q.filter((_, j) => i.includes(j)); };
const sptab = x => x.tab.length ? `<style>.sptab *{hyphens:none!important;-webkit-hyphens:none!important;overflow-wrap:normal!important}</style><div class="sptab">${F.tabell(x.tab.map((q, i) => q.map(y => `{es:${i ? y : `**${y}**`}}`)))}</div>` : "";
const medArk = l => (r, n) => { const x = r.av(l), q = lesSp(velgSp(r, x.q, n, 1)[0], true); return { ...q, fig: `<div style="width:100%;max-width:640px">${ordhjelp(x.hjelp) || ""}${F.ark(x.x.split(/\n\s*\n/).map(p => p.split("\n").map(z => z ? `{es:${z}}` : "").join("\n")).join("\n\n"), { tittel: `{es:${x.tittel}}` })}${sptab(x)}</div>` }; };
// Lengre lyttetekst: samme form som en lesetekst, men den blir lest høyt. Ordhjelpen står synlig
const medLyd = l => (r, n) => { const x = r.av(vindu(l, n, 5, .6)), q = lesSp(velgSp(r, x.q, n, 1)[0], true), s = x.x.replace(/\*\*/g, "").replace(/\s*\n\s*/g, " "); return { ...q, ...hor(s), fig: ordhjelp(x.hjelp), hint: "Les spørsmålet først. Hør hele opptaket én gang, og så en gang til med spørsmålet i hodet." }; };
const leseopp = (l, ekstra, vb = 5) => (n, r) => { if (ekstra && r.sjanse(.25)) return r.av([].concat(ekstra))(r, n); const k = Math.round((n - 1) / 4 * (l.length - vb)), x = r.av(l.slice(k, k + vb)); return { passasje: { tittel: x.tittel, tekst: x.x, fig: (x.tab.length ? `<style>.sptab *{hyphens:none!important;-webkit-hyphens:none!important;overflow-wrap:normal!important}</style><div class="sptab">${F.tabell(x.tab.map((q, i) => q.map(y => `{es:${i ? y : `**${y}**`}}`)))}</div>` : "") + (ordhjelp(x.hjelp) || "") || undefined, ...ES }, deler: velgSp(r, x.q, n).map(q => lesSp(q, true)) }; };
const lesing = (o, l, ekstra, vb) => ferd({ lang: true, ...o, oppgave: leseopp(l, ekstra, vb) });
/* ---------- Lytting ----------  «det som sies | spørsmål | riktig | feil | feil || forklaring» */
const lytt = tekst => { const l = L(tekst).map(x => { const [a, h] = del(x, "||"), [s, q, svar, ...feil] = del(a); if (!h || !feil.length) throw new Error("Lytt: " + x); return { s, q, svar, feil, h }; }); return (r, n) => { const x = r.av(vindu(l, n)), es = /^¿/.test(x.q); return V(es ? `<${x.q}>` : x.q, x.svar, x.feil, [{ t: `<${x.s}>` }, { t: x.h }], { ...(es ? ES : {}), ...hor(x.s), hint: "Les spørsmålet først, og hør så en gang til. Lytt bare etter det du trenger." }); }; };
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
const fri = tekst => { const l = L(tekst).map(x => { const [q, min, s, eks] = del(x).map(linjeskift); if (!eks) throw new Error("Fri: " + x); return { q, min: +min, s: s.split(" ; "), eks }; }); return (r, n) => { const x = r.av(vindu(l, n, 6, .4)); return { type: "fri", sp: x.q, min: x.min, sjekk: x.s, eksempel: `<${x.eks}>`, ...ES, hint: "Skriv korte setninger du er sikker på først. Bygg dem ut med <porque, pero, cuando> og <después> til slutt." }; }; };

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

// Glosetrening blandet med egne oppgaver. Ord med | som står ubøyd i setningen, kan byttes med hverandre når eleven skriver
const glos = t => L(t).map(x => x.split(" # ")), bordL = (G, a, b) => F.es.glosebord(G, a, b), barO = s => s.replace(/^(el|la|los|las) /, ""), artO = s => (/^(el|la|los|las) /.exec(s) || [""])[0];
const medOgsaa = (o, G, ekstra = {}) => { const h = o.type === "fyll" && !o.godta && /\[([^|\]]+)\]/.exec(o.tekst || ""); if (!h) return o; const ord = h[1].toLowerCase(), g = G.find(x => x[0].split("|")[0] === o.glose), [a, ...b] = g ? g[0].split("|") : [""]; const l = [...(barO(a) === ord ? b.filter(x => artO(x) === artO(a)).map(barO) : []), ...(ekstra[h[1]] || "").split(", ").filter(Boolean)]; return l.length ? { ...o, godta: [l] } : o; };
const par2 = t => Object.fromEntries(t.split(" ; ").map(x => x.split(" = ")));
const tema = (id, kap, navn, ikon, om, G, ekstra, forklar, egne, andel = .55, bilde) => { const g = grader(egne); ferd({ id, kap, navn, ikon, om, forklar, oppgave: medBilde(bilde, (n, r) => r.sjanse(andel) ? g(n, r) : medOgsaa(F.es.gloser(G, n, r), G, ekstra)), rask: (r, n) => F.es.raskGlose(G, r, n) }); };
const tab = (l, o) => F.tabell(l.map(r => r.map(e)), o);

/* ---------- Oppgaver til en tegning ----------  «1-3 X …»: grad 1 til 3, og så slaget. Tegningen vises uten navn.
   X delen | setningen | på norsk || hvorfor     S påstand | V eller F || hvorfor     G norsk | setning med [riktig|feil|feil] || regel     O norsk | spansk (som i obank) | ekstra brikker || regel (bygges på grad 3 og 4, skrives på grad 5) */
const bildeopp = (bilde, tekst) => { const l = L(tekst).map(x => { const m = /^(\d)-(\d) ([XSGO]) (.+)$/.exec(x), [a, h] = m ? del(m[4], "||") : [], d = a ? del(a) : []; if (!h || d.length < 2) throw new Error("Bildeoppgave: " + x); return { fra: +m[1], til: +m[2], k: m[3], d, h, o: m[3] === "O" && OV(obank(m[4])) }; });
  return (r, n) => { const x = r.av(l.filter(y => y.fra <= n && n <= y.til)), [a, b, c] = x.d; if (x.k === "X") return { type: "trykk", bilde, svar: a, sp: `Les, og trykk på det som passer.\n\n<${b}>`, losning: [{ t: `<${b}> (${c})` }, { t: x.h }], hint: "Let etter ett eller to ord du kjenner. De holder ofte." };
    const fig = F.bilde(bilde); if (x.k === "S") return { type: "valg", sp: `<¿Verdadero o falso?>\n\n<${a}>`, valg: TF.slice(0, 2), svar: b === "V" ? TF[0] : TF[1], losning: x.h, ...ES, fig, hint: "Finn det setningen handler om, i bildet." };
    return x.k === "G" ? FY(`${sp("fyll", n)} «${a}»`, b, [{ t: `<${hel(b)}> (${a})` }, { t: x.h }], { fig, hint: hj("fyll", n, "Se på bildet, og les den norske setningen en gang til.") }) : { ...x.o[n > 4 ? "skriv" : "bygg"](r, n), fig }; }; };
// Omtrent hver femte oppgave handler om en tegning
const medBilde = (b, g, p = .2) => b ? (n, r) => r.sjanse(p) ? r.av([].concat(b))(r, n) : g(n, r) : g;

/* ==================== Hvem er jeg? ==================== */
const GID = glos(`la identidad # identitet # Tu [identidad] cambia con los años. # Identiteten din endrer seg med årene.
la personalidad # personlighet # Tiene una [personalidad] fuerte. # Hun har en sterk personlighet.
la raíz # rot # Mi familia tiene [raíces] en Galicia. # Familien min har røtter i Galicia.
el origen # opprinnelse # ¿Cuál es el [origen] de tu apellido? # Hva er opprinnelsen til etternavnet ditt?
el apellido # etternavn # En España usamos dos [apellidos]. # I Spania bruker vi to etternavn.
el apodo # kallenavn|økenavn # De niño tenía un [apodo] ridículo. # Som barn hadde han et latterlig kallenavn.
la costumbre # skikk|vane # Es una [costumbre] de mi familia. # Det er en skikk i familien min.
el valor # verdi|mot # La honestidad es un [valor] importante. # Ærlighet er en viktig verdi.
el orgullo # stolthet # Siento [orgullo] cuando oigo mi lengua. # Jeg føler stolthet når jeg hører språket mitt.
la vergüenza # skam|flauhet # Me da [vergüenza] cantar en público. # Jeg synes det er flaut å synge offentlig.
la cualidad # god egenskap|egenskap # Su mejor [cualidad] es la paciencia. # Den beste egenskapen hans er tålmodighet.
el defecto # svakhet|feil|dårlig egenskap # Mi peor [defecto] es la impaciencia. # Min verste svakhet er utålmodighet.
los demás # de andre|andre # Me importa lo que piensan [los demás]. # Jeg bryr meg om hva de andre synes.
el ambiente # stemning|miljø # En la clase hay buen [ambiente]. # Det er god stemning i klassen.
el estilo # stil # No sigo la moda, tengo mi propio [estilo]. # Jeg følger ikke moten, jeg har min egen stil.
la moda # mote # La [moda] vuelve cada veinte años. # Moten kommer tilbake hvert tjuende år.
la marca # merke # No me importa la [marca] de la ropa. # Merket på klærne betyr ikke noe for meg.
la ropa de segunda mano # bruktklær|brukte klær # Me gusta la [ropa de segunda mano]. # Jeg liker bruktklær.
el pendiente|el arete|el aro # øredobb # He perdido un [pendiente]. # Jeg har mistet en øredobb.
el tatuaje # tatovering # Mi tía tiene un [tatuaje] en el brazo. # Tanta mi har en tatovering på armen.
el peinado # frisyre # Ese [peinado] te queda bien. # Den frisyren kler deg.
extrovertido|extrovertida # utadvendt # Mi hermano es muy [extrovertido]. # Broren min er veldig utadvendt.
terco|terca|testarudo|testaruda|cabezota # sta # Mi abuelo es muy [terco]. # Bestefaren min er veldig sta.
maduro|madura # moden # Es un chico muy [maduro]. # Han er en veldig moden gutt.
seguro de sí mismo|segura de sí misma # selvsikker # Pablo parece [seguro de sí mismo]. # Pablo virker selvsikker.
orgulloso|orgullosa # stolt # Está [orgulloso] de su hermana. # Han er stolt av søsteren sin.
desordenado|desordenada # rotete # Mi hermano es bastante [desordenado]. # Broren min er ganske rotete.
valiente # modig # Fue muy [valiente] y dijo la verdad. # Hun var veldig modig og sa sannheten.
pertenecer a # tilhøre|høre til # Todos queremos [pertenecer a] un grupo. # Alle vil vi høre til i en gruppe.
encajar # passe inn # No es fácil [encajar] en una clase nueva. # Det er ikke lett å passe inn i en ny klasse.
parecerse a # ligne på|ligne # No quiero [parecerme a] nadie. # Jeg vil ikke ligne på noen.
crecer # vokse opp|vokse # Es bonito [crecer] con dos lenguas. # Det er fint å vokse opp med to språk.
expresarse # uttrykke seg # Lucía sabe [expresarse] muy bien. # Lucía kan uttrykke seg veldig godt.
juzgar # dømme # No debemos [juzgar] a nadie por su ropa. # Vi bør ikke dømme noen ut fra klærne.
influir en # påvirke # Los amigos pueden [influir en] tus decisiones. # Venner kan påvirke valgene dine.
vestirse # kle på seg|kle seg # Tarda media hora en [vestirse]. # Han bruker en halvtime på å kle på seg.`);
const SID = samtaler(`@ Du møter familien du skal bo hos.
Señora: Bienvenida. Cuéntanos un poco de ti. ¿Cómo eres?
Tú: …
= Soy bastante tranquila, pero hablo mucho cuando cojo confianza. | Estoy bien, gracias. ¿Y usted? | Soy la de la foto. || <¿Cómo eres?> spør om personligheten din, ikke hvordan du har det. <Coger confianza> = bli trygg på folk.
@ En klassekamerat kommenterer jakka di.
Irene: ¡Qué chaqueta tan rara! ¿De dónde la has sacado?
Tú: …
= Era de mi abuelo. Me encanta, aunque me queda grande. | La he sacado de la nevera porque tenía frío, y ahora tengo calor. | Sí, rara vez. || Du forteller hvor den er fra, og står for stilen din. <Me queda grande> = den er stor på meg.
@ Thiago lurer på hvor du hører til.
Thiago: Entonces, ¿vos te sentís más noruega o más chilena?
Tú: …
= Depende del día. Creo que soy las dos cosas. | Me siento en la silla de la izquierda, si no te importa. | Chile es más largo que Noruega, y mucha gente lo sabe. || <Sentirse> = føle seg, <sentarse> = sette seg. Formene ligner. <¿Te sentís?> er argentinsk for <¿te sientes?>
@ En venn er usikker.
Bruno: No sé si ir a la fiesta. Allí no conozco a nadie y me da vergüenza.
Tú: …
= Te entiendo. ¿Y si vamos juntos? | No tienes vergüenza. | ¡Qué bien, Bruno! || Vis at du forstår, og kom med et forslag. <¿Y si …?> = hva om …? Å si <no tienes vergüenza> betyr «du er frekk».
@ Camila snakker om tvillingbroren sin.
Camila: Todo el mundo dice que Andrés y yo somos iguales.
Tú: …
= Pues yo os veo muy diferentes. Él es más callado que tú. | Igualmente, Camila. Que pases un buen día. | Sí, uno y uno son dos. || <Callado> = stille av seg. <Igualmente> er svaret på et ønske: «i like måte».
@ Læreren spør om tradisjoner.
Profesor: ¿Hay alguna costumbre de tu familia que no quieres perder?
Tú: …
= Sí. Los domingos cocinamos juntos y nadie mira el móvil. | No he perdido nada, profesor. Tengo las llaves en el bolsillo. | Me acostumbro a levantarme temprano, pero me cuesta bastante. || <La costumbre> = skikken. Ett konkret eksempel sier mer enn «vi har mange».
@ Noen dømmer etter klærne.
Valeria: Con esa ropa seguro que es un chico problemático.
Tú: …
= Yo no lo juzgaría por la ropa. Ayer me ayudó con la bici. | Es verdad. La ropa problemática se lava a treinta grados. | Seguro que sí, porque el seguro del coche es muy caro. || Du er uenig uten å bli ufin, og gir et eksempel. <No lo juzgaría> = jeg ville ikke dømt ham.`);
const PID = spm(`C Egenskap eller svakhet? | cualidad: la paciencia ; la honestidad ; el sentido del humor / defecto: la impaciencia ; el egoísmo ; la arrogancia || <La cualidad> er en god egenskap, <el defecto> en svakhet. <El sentido del humor> = humoristisk sans.
P Koble motsetningene. | extrovertido = tímido / ordenado = desordenado / paciente = impaciente / seguro = inseguro || <Des-, im-> og <in-> snur betydningen.
V Nora siempre quiere tener razón y nunca cambia de opinión. ¿Cómo es? | terca | tímida | madura | generosa || Hun vil alltid ha rett og skifter aldri mening: <terca> = sta.
V Bruno habla con todo el mundo y nunca está solo. ¿Cómo es? | extrovertido | desordenado | terco | inseguro || Han snakker med alle: <extrovertido> = utadvendt.
V En la habitación de Sofía no se ve el suelo. ¿Cómo es ella? | desordenada | orgullosa | valiente | callada || Gulvet syns ikke: <desordenada> = rotete.
v <Me da vergüenza.> Hva betyr det? | Jeg synes det er flaut | Jeg gir deg skylda for alt | Jeg er frekk | Jeg blir sint av det || <Dar vergüenza> brukes som <gustar>: det gir meg flauhet.
v <No tienes vergüenza.> Hva sier personen egentlig? | Du er frekk | Du er ikke sjenert, og det er bra | Du trenger ikke å være flau | Du har ikke gjort noe galt || Uten skam = frekk. Vil du si «ikke vær flau», sier du <no te dé vergüenza>.
v <Me parezco a mi madre.> Hva betyr det? | Jeg ligner på moren min | Jeg synes moren min er fin | Moren min virker snill | Jeg viser meg for moren min || <Parecerse a> = ligne på. <Parecer> uten <se> = virke, synes.
V ¿Qué frase habla del carácter y no del momento? | Mateo es muy tranquilo. | Mateo está muy tranquilo esta tarde. | Mateo está enfadado con su primo. | Mateo está en clase. || <Ser> om personligheten, <estar> om hvordan man er akkurat nå.
G Fyll ut. Ser eller estar? | Normalmente [soy|estoy|está] una persona tranquila, pero hoy [estoy|soy|es] nerviosa porque tengo una entrevista. || Slik du vanligvis er: <soy>. Slik du har det i dag: <estoy>.
G Fyll ut med verbene fra lista. | Cuando llegué al instituto no conocía a nadie y era difícil [encajar|juzgar|crecer]. Ahora siento que [pertenezco a|me parezco a|influyo en] este grupo. || <Encajar> = passe inn. <Pertenecer a> = høre til.
M Trykk på setningen som er en **fordom**. | Mi vecino lleva tatuajes y toca el violín. / La gente con tatuajes es agresiva. / Mi abuela no quiere tatuarse. / Un tatuaje puede costar mucho dinero. | 1 || Den dømmer alle med tatovering på én gang. De andre sier noe om én person eller et faktum.
F ¿Qué cosas **no** elige una persona? | el lugar donde nace ; su lengua materna ; sus abuelos | el peinado ; los amigos ; la ropa de segunda mano || Fødested, morsmål og besteforeldre får man. Resten velger man, mer eller mindre fritt. <La lengua materna> = morsmålet.
V ¿Qué pregunta es más respetuosa con una persona que acabas de conocer? | ¿De dónde es tu apellido? Me suena muy bonito. | ¿Pero de dónde eres de verdad? No pareces de aquí. | ¿Por qué hablas así? | ¿Tú no eres de aquí, no? || «Hvor er du **egentlig** fra?» sier også at du ikke tror på det første svaret. <Me suena> = det høres ut for meg.
S En muchos países hispanohablantes se usan dos apellidos: uno de cada progenitor. | V || <El progenitor> = forelderen. I Argentina er det vanlig med bare ett.
S Si alguien dice «soy muy mío», quiere decir que tiene muchas cosas. | F || <Ser muy suyo / muy mío> = være litt spesiell, ville ha det på sin egen måte.
T Gjør setningen nektende og mykere: <Creo que la ropa es importante.> Begynn med <No creo que …> | No creo que la ropa sea importante. / No creo que la ropa sea tan importante. || Etter <no creo que> kommer konjunktiv: <sea>.
T Skriv ferdig med riktig form av <ser>: <Me molesta que la gente ____ tan superficial.> Skriv bare verbet. | sea || Følelse + <que> gir konjunktiv: <me molesta que … sea>.
G Fyll ut med konjunktiv eller indikativ. | Creo que la moda [influye|influya|influyo] en todos, pero no creo que [sea|es|son] lo más importante. || <Creo que> + indikativ, <no creo que> + konjunktiv.
V «Mi abuela llegó a Oslo con dos maletas y un acento. Las maletas ya no las tiene.» ¿Qué quiere decir? | Que todavía tiene acento. | Que perdió las maletas. | Que ya no habla español. | Que viaja mucho. || Hun har ikke koffertene lenger, men aksenten er der. Resten må du tenke deg til.
V ¿Qué significa «no eres lo que llevas puesto»? | La ropa no dice todo de una persona. | No deberías llevar ropa de otra persona. | No te queda bien. | Te has vestido con prisa. || <Llevar puesto> = ha på seg. Du er mer enn klærne.
R Sett avsnittet i rekkefølge. | De pequeño no me gustaba mi nombre. / En el colegio nadie sabía pronunciarlo. / Por eso durante años usé un apodo. / Hasta que un día conocí a otro chico con el mismo nombre. / Desde entonces lo digo despacio y bien alto. || Først hva han syntes, så grunnen, følgen (<por eso>), vendepunktet og hvordan det er nå.`);
const TID = tekster(`# Ni de aquí ni de allí
~ el acento = aksenten · molestar = plage, irritere · dividir = dele · sumar = legge sammen · la mitad = halvparten
Me llamo Irene, tengo dieciséis años y vivo en Bergen. Mi padre es de aquí y mi madre es de Valparaíso, en Chile. En casa hablamos dos lenguas a la vez, a veces en la misma frase.

Cuando voy a Chile, mis primos dicen que tengo acento de extranjera. Cuando vuelvo a Noruega, alguien siempre me pregunta de dónde soy «de verdad». Antes me molestaba mucho. Pensaba que era mitad de una cosa y mitad de otra, o sea, nada completo.

El año pasado se lo conté a mi abuela por teléfono. Se rio y me dijo: «Las mitades son para las naranjas. Tú no divides, tú sumas». No sé si tiene razón, pero ahora, cuando me preguntan, contesto: «De los dos sitios». Y si la persona no está contenta con la respuesta, es su problema.
V ¿De dónde es la madre de Irene? | de Chile | de Noruega | de España | de Argentina || <Mi madre es de Valparaíso, en Chile.>
V ¿Qué dicen los primos de Irene? | que habla con acento | que es fría | que habla poco | que cocina mal || <Dicen que tengo acento de extranjera.>
S En casa de Irene solo hablan noruego. | F || <Hablamos dos lenguas a la vez.>
V ¿Por qué le molestaba la pregunta? | Porque se sentía incompleta. | Porque no sabía la respuesta correcta a la pregunta. | Porque era tímida. | Porque odiaba Chile. || Hun tenkte at hun var halv av hver, altså ikke noe helt.
V «Las mitades son para las naranjas.» ¿Qué quiere decir la abuela? | que Irene no es media persona | que debe comer fruta | que tiene que elegir | que Irene es dulce || Bestemoren mener at to bakgrunner er noe du legger sammen, ikke noe du deler på.
S La abuela de Irene vive en Noruega. | N || De snakker på telefon, men teksten sier ikke hvor hun bor.

# La chaqueta verde
~ el armario = skapet · la manga = ermet · el bolsillo = lommen · el billete = her: billetten · al revés = omvendt
La chaqueta es verde, tiene una manga rota y pesa como un perro mediano. Era de mi bisabuelo, que trabajaba en el puerto de Vigo. Estuvo cuarenta años en un armario hasta que la encontré el invierno pasado.

El primer día que la llevé al instituto, un chico me preguntó si iba a pescar. Todos se rieron, yo también. El segundo día nadie dijo nada. El tercer día el mismo chico me preguntó dónde la había comprado.

En un bolsillo encontré un billete de tranvía de 1961. No lo he sacado. A veces, en clase de Matemáticas, meto la mano, lo toco y pienso que él también estaba cansado los lunes.

No sé si la chaqueta «va con mi estilo». Creo que es al revés: mi estilo va con la chaqueta.
V ¿De quién era la chaqueta? | del bisabuelo | de un pescador de Oslo | del chico de la clase | de su padre || <Era de mi bisabuelo.> <El bisabuelo> = oldefaren.
V ¿Cómo está la chaqueta? | Tiene una manga rota. | Está casi nueva y es muy ligera. | Es demasiado pequeña. | No tiene bolsillos. || <Tiene una manga rota.>
V ¿Qué hay en el bolsillo? | un billete de tranvía | dinero que nadie ha usado | una carta | nada || <Un billete de tranvía de 1961.>
V ¿Qué piensa el chico de la clase al tercer día? | Que la chaqueta le gusta. | Que huele mal. | Que hace frío. | Que es cara. || Han spør hvor den er kjøpt. Da vil han kanskje ha en selv.
V ¿Por qué no ha sacado el billete? | Porque lo une a su bisabuelo. | Porque quiere venderlo. | Porque está roto. | Porque le da miedo. || Han tar på billetten og tenker på oldefaren. Grunnen står mellom linjene.
V «Pesa como un perro mediano.» ¿Qué recurso usa el texto? | una comparación | una pregunta | una cita de otra persona | una exageración sobre el tiempo || <Como> viser at det er en sammenligning. <El recurso> = virkemiddelet.

# ¿Qué dice más de ti?
~ la encuesta = undersøkelsen · el alumno = eleven · sorprender = overraske · como si lo dijera todo = som om de sa alt
Hemos preguntado a los cuarenta alumnos de primero de bachillerato: «¿Qué dice más de ti?». Solo podían elegir una cosa. Estos son los resultados de la encuesta:
+ Respuesta ; Alumnos
+ mis amigos ; 14
+ lo que hago en mi tiempo libre ; 11
+ mi familia ; 8
+ mi lengua o mi origen ; 4
+ mi ropa ; 3

Nos sorprendió el último número. Después hicimos otra pregunta: «¿Cuánto tiempo tardas en elegir la ropa por la mañana?». La respuesta media fue de diecisiete minutos.

O sea: la ropa no dice nada de nosotros, pero la elegimos como si lo dijera todo.
V ¿Cuál es la respuesta más frecuente? | los amigos | la familia | el tiempo libre | la ropa || 14 av 40 valgte vennene.
V ¿Cuántos alumnos eligieron la ropa? | tres | cuatro | diecisiete | ocho || Tallet 17 er minutter, ikke elever.
S La mitad de los alumnos eligió la familia. | F || 8 av 40 er en femtedel.
V ¿Qué midieron con la segunda pregunta? | el tiempo para elegir la ropa | el precio de la ropa que compran | la hora de levantarse | el número de chaquetas || <¿Cuánto tiempo tardas en …?> = Hvor lang tid bruker du på å …?
V ¿Qué quiere decir la última frase? | que lo que dicen y lo que hacen no es igual | que a nadie le importa la ropa | que la encuesta es falsa | que todos visten igual || De sier at klær ikke betyr noe, men bruker 17 minutter på dem.`);
const OID = OV(obank(`Jeg ligner på faren min. | (Yo) me parezco a mi padre. | en/parezo || <Parecerse a>: husk <me> og <a>.
Hun er stolt av familien sin. | (Ella) está orgullosa de su familia. | es/en || Stolt av noe bestemt: <estar orgulloso de>.
Jeg bryr meg ikke om merker. | No me importan las marcas. = A mí no me importan las marcas. = Las marcas no me importan. | importa || <Las marcas> er flertall: <importan>.
Jeg synes det er flaut å snakke om meg selv. | Me da vergüenza hablar de mí. = Me da vergüenza hablar de mí mismo. = Me da vergüenza hablar de mí misma. = Hablar de mí me da vergüenza. | yo/tengo || <Me da vergüenza> + infinitiv.
Vi vokste opp med to språk. | (Nosotros) crecimos con dos [lenguas/idiomas]. = (Nosotros) hemos crecido con dos [lenguas/idiomas]. = (Nosotros) nos criamos con dos [lenguas/idiomas]. | creímos/crecemos || <Crecimos> av <crecer>. <Creímos> betyr «vi trodde».
Min største svakhet er at jeg er sta. | Mi [peor/mayor] defecto es que soy [terco/terca/testarudo/testaruda/cabezota]. = Mi [peor/mayor] defecto es ser [terco/terca/testarudo/testaruda/cabezota]. | estoy/falta || <El defecto> = svakheten. Personlighet: <ser>.
Jeg tror ikke klær er så viktig. | No creo que la ropa sea tan importante. = No creo que la ropa sea muy importante. = No pienso que la ropa sea tan importante. | es/son || <No creo que> + konjunktiv. <La ropa> er entall på spansk.
Det viktigste er å være seg selv. | Lo más importante es ser uno mismo. = Lo importante es ser uno mismo. = Lo más importante es ser una misma. = Lo más importante es ser tú mismo. = Lo más importante es ser tú misma. = Ser uno mismo es lo más importante. | el/estar || <Lo más importante> = det viktigste.`));
const LID = lytt(`Me llaman Chispa desde los cinco años, pero en mi pasaporte pone Aurora. | ¿Cómo se llama oficialmente? | Aurora | Chispa | Las dos cosas || <En mi pasaporte pone …> = i passet mitt står det … <Chispa> (gnist) er kallenavnet.
Mi hermana y yo compartimos habitación. Ella es muy ordenada y yo… bueno, yo sé dónde está todo. | ¿Cómo es la persona que habla? | desordenada | muy ordenada | muy callada || Pausen avslører det: Personen vet hvor alt er, men det er ikke ryddig.
No llevo ropa de marca. Con el dinero de unas zapatillas famosas me compro tres pares y una pizza. | ¿Por qué no compra marcas? | Son demasiado caras. | No hay de su número. | Le duelen los pies. || For samme penger blir det tre par sko og en pizza.
Mi padre nació en Marruecos, mi madre en Cádiz y yo en Madrid. En casa los domingos hay cuscús. | ¿Dónde nació la persona que habla? | en Madrid | en Marruecos | en Cádiz || Tre steder nevnes. <Y yo en Madrid>: verbet <nací> er underforstått.
Antes me importaba mucho lo que decían los demás. Ahora me importa lo que dicen tres personas, y una es mi perra. | ¿Qué ha cambiado? | Le importa menos la opinión de la gente. | Ya no habla con sus amigos. | Tiene más amigos. || <Antes … ahora …> Nå er det bare tre som teller.
Cuando me enfado, hablo en la lengua de mi madre. Cuando cuento dinero, en la de mi padre. | ¿De qué habla? | de cuándo usa cada lengua | de sus padres | de su dinero || <La de mi padre> = <la lengua de mi padre>.
Dicen que los géminis cambian de opinión todo el tiempo. Yo soy géminis y no me lo creo. Bueno, quizás un poco. | ¿Qué pasa al final? | Cambia de opinión. | Dice que no es géminis. | Se enfada mucho con los demás. || Personen tror ikke på det, og skifter mening likevel. <Géminis> = tvillingene (stjernetegn).`);
tema("es11-identidad", "Liv og samfunn", "Hvem er jeg?", "¿yo?", "Personlighet, røtter, stil og det å høre til, og hvordan du snakker om det uten å bli privat.", GID, par2("costumbre = tradición ; defecto = fallo ; crecer = criarse ; valiente = valerosa"), () => [
  { t: "Personlighet bruker <ser>, humøret akkurat nå bruker <estar>. Forskjellen kan bli stor:", f: tab([["Spansk", "Norsk"], ["<Es callado.>", "Han er en stille type."], ["<Está callado.>", "Han er stille nå. Hva har skjedd?"], ["<Está orgullosa de ti.>", "Hun er stolt av deg."], ["<Es orgullosa.>", "Hun er en stolt (ofte: hovmodig) person."]]) },
  { t: "Ordene du trenger om bakgrunn og egenskaper:", f: bordL(GID, 0, 12) },
  { t: "Ord om stil og klær:", f: bordL(GID, 14, 21) },
  { t: "Tre verb som krever et lite ord etter seg:", f: bokser([["<parecerse a>", "ligne på: <Me parezco a mi abuela.>", "bla"], ["<pertenecer a>", "høre til: <Pertenezco a dos países.>", "gronn"], ["<influir en>", "påvirke: <Mis amigos influyen en mí.>", "oransje"]]) },
  { t: "Du bestemmer hvor mye du forteller. Et kort og vennlig svar er nok, og så kan du spørre tilbake.", f: prat([["Mateo", "¿Y tú de dónde eres?"], ["Irene", "De Bergen y de Valparaíso. ¿Y tú?"], ["Mateo", "De aquí de toda la vida."]], ["Og hvor er du fra?", "Fra Bergen og Valparaíso. Og du?", "Herfra, hele livet."]) },
  { t: "Nå har du også konjunktiv. Den gjør meninger mer presise: <No creo que la ropa sea importante> (jeg tror ikke klær er viktig), <Me molesta que la gente juzgue> (det plager meg at folk dømmer)." }
], [[replikk(SID), forst(PID, 0, 9), LID, medArk(TID)], [replikk(SID), forst(PID, 0, 14), medArk(TID), LID], [av(PID), replikk(SID), medArk(TID), OID.bygg, LID], [av(PID), OID.bygg, OID.skriv, medArk(TID), replikk(SID)], [OID.skriv, av(PID), medArk(TID), LID]]);

/* ==================== Kropp og hverdag ==================== */
// Søvn: 8–10 timer for 13–18 år er rådet fra American Academy of Sleep Medicine (2016). Aktivitet: gjennomsnittlig 60 minutter om dagen for 5–17 år (WHO, 2020). Aldri vekt, slanking eller kropp som mål.
const GSA = glos(`el sueño # søvn|drøm # Me falta [sueño]. # Jeg får for lite søvn.
el descanso # hvile|pause # El cuerpo también necesita [descanso]. # Kroppen trenger også hvile.
el estrés # stress # El [estrés] no me deja dormir. # Stresset lar meg ikke få sove.
el ánimo # humør|mot # Hoy estoy bajo de [ánimo]. # I dag er jeg litt nedfor.
la salud mental # psykisk helse # Hablamos poco de la [salud mental]. # Vi snakker lite om psykisk helse.
el hábito # vane # Leer antes de dormir es un buen [hábito]. # Å lese før du sover er en god vane.
el dolor # smerte|vondt # Tengo [dolor] de cabeza. # Jeg har vondt i hodet.
el hombro # skulder # Me duele el [hombro] derecho. # Jeg har vondt i høyre skulder.
la rodilla # kne # Se ha caído y le duele la [rodilla]. # Han har falt og har vondt i kneet.
el cuello # nakke|hals # Tengo el [cuello] rígido. # Jeg er stiv i nakken.
la garganta # hals|strupe # Me duele la [garganta] al hablar. # Jeg har vondt i halsen når jeg snakker.
la fiebre # feber # Tiene [fiebre] desde ayer. # Hun har hatt feber siden i går.
el resfriado # forkjølelse # No es gripe, es solo un [resfriado]. # Det er ikke influensa, bare en forkjølelse.
la herida # sår # Hay que limpiar la [herida]. # Såret må renses.
el esguince # forstuing|overtråkk # Tiene un [esguince] de tobillo. # Hun har forstuet ankelen.
la lesión # skade # No juega por una [lesión]. # Han spiller ikke på grunn av en skade.
la cita # time|avtale # Tengo [cita] con la médica a las diez. # Jeg har time hos legen klokka ti.
la receta # resept|oppskrift # Sin [receta] no le venden el medicamento. # Uten resept får han ikke kjøpt medisinen.
las urgencias # legevakt|akuttmottak # Fuimos a [urgencias] a medianoche. # Vi dro på legevakten ved midnatt.
el desayuno # frokost # El [desayuno] me da energía. # Frokosten gir meg energi.
la fruta # frukt # Siempre llevo [fruta] en la mochila. # Jeg har alltid frukt i sekken.
la merienda # mellommåltid|ettermiddagsmat # De [merienda] tomamos pan con tomate. # Til mellommåltid spiser vi brød med tomat.
el entrenamiento # trening # El [entrenamiento] empieza a las seis. # Treningen begynner klokka seks.
agotado|agotada # utslitt # Estoy [agotado] después del partido. # Jeg er utslitt etter kampen.
saludable|sano|sana # sunn # Es una costumbre muy [saludable]. # Det er en veldig sunn vane.
relajarse # slappe av # Necesito [relajarme] un rato. # Jeg trenger å slappe av litt.
estirar # tøye|strekke # Hay que [estirar] después de correr. # Man må tøye etter at man har løpt.
respirar # puste # Cierra los ojos y [respira] despacio. # Lukk øynene og pust rolig.
cuidarse # ta vare på seg selv # [Cuidarse] también es decir que no. # Å ta vare på seg selv er også å si nei.
desconectar # koble av # Los domingos intento [desconectar]. # På søndager prøver jeg å koble av.
quedarse dormido|quedarse dormida # sovne|forsove seg # Me quedé [dormido] en el autobús. # Jeg sovnet på bussen.
toser # hoste # No puedo dejar de [toser]. # Jeg klarer ikke å slutte å hoste.
marearse # bli svimmel|bli kvalm # Mi hermano [se marea] en el coche. # Broren min blir kvalm i bilen.
aguantar # holde ut|tåle # No [aguanto] más este ruido. # Jeg holder ikke ut dette bråket lenger.`);
const SSA = samtaler(`@ Du er hos legen på en feriereise.
Médica: ¿Desde cuándo te duele la garganta?
Tú: …
= Desde el domingo, y por la noche me duele más. | Hace dos domingos que vuelvo. | Hasta la garganta. || <¿Desde cuándo?> = siden når? Svar med <desde> + tidspunkt.
@ Treneren ser at du halter.
Entrenador: ¿Qué te pasa en la pierna?
Tú: …
= Me he torcido el tobillo. Creo que debería parar. | Me he comido el tobillo, así que no tengo hambre. | No pasa nada en el parque, está muy tranquilo. || <Torcerse el tobillo> = vrikke ankelen. <Debería> = jeg burde.
@ En venn har for mye å gjøre.
Nora: Tengo tres exámenes esta semana y no puedo dormir.
Tú: …
= Qué agobio. ¿Quieres que estudiemos juntas un rato y luego demos una vuelta? | Entonces duerme más, es muy fácil. | Yo nunca he tenido examen los sábados. || Vis at du forstår, og tilby noe konkret. <Qué agobio> = for et stress. <¿Quieres que …?> får konjunktiv.
@ På apoteket.
Farmacéutica: ¿Es usted alérgico a algún medicamento?
Tú: …
= No, que yo sepa. | Sí, me gustan todos mucho. | No, gracias, ya he comido. || <Que yo sepa> = så vidt jeg vet. Et nyttig, fast uttrykk.
@ Camila vil ha deg med på sykkeltur klokka seks om morgenen.
Camila: Mañana salimos a las seis en bici. ¿Te animas?
Tú: …
= ¿A las seis? A esa hora todavía no soy persona. ¿Y por la tarde? | Estoy muy animada porque la bici es roja y nueva. | Son las seis en punto, ni un minuto más ni un minuto menos. || <¿Te animas?> = er du med? <No soy persona> = jeg er ikke menneske ennå. Du sier nei og foreslår noe annet.
@ Familien du bor hos, spør om mat.
Señor: ¿Hay algo que no comas?
Tú: …
= Soy alérgica a los frutos secos. Lo demás me gusta todo. | No, nunca como en casa de otras personas los martes. | Sí, hay algo en el plato. || <Los frutos secos> = nøtter. Si fra tydelig når det gjelder allergi.
@ En venn sier at alt er kjipt for tida.
Bruno: Últimamente no tengo ganas de nada. Y no es cansancio.
Tú: …
= Gracias por contármelo. ¿Has hablado con alguien de tu familia o con la enfermera? | Pues ponte una sonrisa y se te pasa, que no es para tanto, hombre. | Yo sí tengo ganas de todo, sobre todo de pizza y de vacaciones. || Takk for at han sier det, og hjelp ham videre til en voksen. <No es para tanto> (det er da ikke så ille) lukker samtalen.`);
const PSA = spm(`P Koble plagen og rådet. | Me duele la cabeza. = Descansa los ojos un rato. / Tengo tos y fiebre. = Quédate en casa. / Me he cortado el dedo. = Limpia la herida. / Duermo fatal. = Deja el móvil fuera del cuarto. || <Quédate> = bli (igjen). <Fatal> = helt elendig.
C ¿Te da energía o te la quita? | da energía: dormir bien ; reírse con amigos ; un paseo / quita energía: discutir ; dormir cuatro horas ; preocuparse por todo || <Quitar> = ta bort. <Preocuparse> = bekymre seg.
V ¿Qué médico o sitio necesitas si te rompes un brazo un domingo por la noche? | las urgencias | la farmacia | el dentista | el gimnasio || <Las urgencias> = legevakten eller akuttmottaket.
v <Estoy bajo de ánimo.> Hva betyr det? | Jeg er litt nedfor | Jeg er lav | Jeg er redd for høyder | Jeg er sulten || <El ánimo> = humøret, motet.
v <Me he quedado dormida.> Hva kan det bety? | Jeg forsov meg | Jeg ble hjemme for å sove | Jeg er trøtt | Jeg får ikke sove || <Quedarse dormido> = sovne, og også forsove seg.
v «Maldito dolor de muelas.» Hvor gjør det vondt? | i jekslene | i møllehjulet | i musklene | i magen || <La muela> = jekselen. <Dolor de muelas> = tannverk.
V ¿Qué frase es correcta? | Me duelen las piernas. | Me duele las piernas. | Me duelo las piernas. | Duelo las piernas. || <Doler> bøyes etter det som gjør vondt: <las piernas> → <duelen>. Kroppsdeler får artikkel, ikke eiendomsord.
G Fyll ut med riktig form av <doler>. | Después del partido me [duelen|duele|duelo] los pies, y a Hugo le [duele|duelen|duelo] la espalda. || <Los pies> er flertall, <la espalda> entall.
G Velg riktig verb. | [Tengo|Estoy|Soy] fiebre, [estoy|tengo|soy] cansado y [me duele|me duelen|tengo] la cabeza. || <Tener fiebre>, <estar cansado>, <doler la cabeza>.
M Trykk på det **dårligste** rådet til en venn som er stresset. | Haz una lista y empieza por lo más pequeño. / No se lo cuentes a nadie. / Sal a caminar media hora. / Habla con tu profesora. | 1 || Å holde det for seg selv gjør det sjelden lettere. <No se lo cuentes> = ikke fortell ham/henne det.
F ¿Qué puede ayudar a dormir mejor? | acostarse a la misma hora ; una habitación oscura ; dejar el móvil fuera | discutir por mensajes ; tomar café por la noche || Faste tider, mørkt rom og skjermen ute av rommet.
A ¿Cuántas horas de sueño recomiendan los especialistas, como mínimo, entre los 13 y los 18 años? Skriv tallet. | 8 | horas || Rådet fra søvnforskere er 8 til 10 timer i døgnet.
T Gi råd i kondisjonalis: «Du burde hvile litt.» Begynn med <Deberías …> | Deberías descansar un poco. / Deberías descansar un rato. / Deberías descansar algo. || <Deberías> + infinitiv er mykere enn <debes>.
T Skriv bare verbet: <Te recomiendo que ____ (dormir) más.> | duermas || Etter <te recomiendo que> kommer konjunktiv: <duermas>.
T Skriv bare verbet: <Es importante que los jugadores ____ (beber) agua.> | beban || <Es importante que> + konjunktiv: <beban>.
G Råd med konjunktiv. | Es mejor que no [entrenes|entrenas|entrenar] con fiebre, y te aconsejo que [hables|hablas|hablar] con la médica. || <Es mejor que> og <te aconsejo que> får konjunktiv.
V ¿Qué frase es un consejo amable? | Yo que tú, descansaría un par de días. | Tienes que descansar ya. | Descansa de una vez. | No sabes descansar. || <Yo que tú> + kondisjonalis = hvis jeg var deg, ville jeg … <De una vez> = en gang for alle, og lyder irritert.
V Un amigo te dice: «Estoy hecho polvo». ¿Cómo está? | agotado | enfadado | sucio | enamorado || <Hecho polvo> = gjort til støv: helt utslitt.
V «Me entró por un oído y me salió por el otro.» ¿Qué pasó? | No hice caso. | Me dolían los oídos. | Me lavé las orejas. | Lo oí dos veces. || Rett oversatt: inn det ene øret og ut det andre. <Hacer caso> = høre etter, bry seg om.
S En español, «estar constipado» significa estar resfriado. | V || I Spania betyr <constipado> forkjølet. I flere land i Latin-Amerika kan det også bety forstoppet, og da er <resfriado> tryggere.
S «Embarazada» significa que alguien tiene vergüenza. | F || <Embarazada> = gravid. «Flau» heter <avergonzado/avergonzada>, eller <me da vergüenza>.
R Sett legebesøket i rekkefølge. | Pido cita por teléfono. / Espero en la sala. / La médica me pregunta qué me pasa. / Me da una receta. / Voy a la farmacia. || <Pedir cita> = bestille time. Resepten får du før du går på apoteket.`);
const TSA = tekster(`# El chico que no quería dormir
~ la partida = her: spillrunden · el despertador = vekkerklokka · bostezar = gjespe · el castigo = straffen · la apuesta = veddemålet
Hace un año yo dormía cinco horas. Me parecía normal: partidas hasta la una, el despertador a las seis y media y dos cafés antes de clase. En Historia bostezaba tanto que la profesora me preguntó si era un comentario político.

Un viernes perdí una apuesta con mi hermana. El castigo era acostarme a las once durante dos semanas, sin móvil. Los tres primeros días fueron horribles: miraba el techo y pensaba en todo.

El cuarto día me dormí en diez minutos. La segunda semana pasó algo raro: llegué a clase y entendí el chiste del profesor de Física. Siempre había pensado que no eran chistes.

La apuesta terminó, pero sigo acostándome a las once. Entre nosotros: también gano más partidas.
V ¿Por qué empezó a dormir más? | Porque perdió una apuesta. | Porque se lo dijo la médica. | Porque estaba enfermo. | Porque quería ganar más. || <Perdí una apuesta con mi hermana.>
V ¿Cómo fueron los primeros días? | difíciles | muy divertidos | iguales que siempre | más cortos || <Fueron horribles.>
S Ahora se acuesta otra vez a la una. | F || <Sigo acostándome a las once.> <Seguir> + gerundio = fortsette å.
V ¿Qué descubrió en clase de Física? | que el profesor era gracioso | que tenía un examen | que le gustaba dormir | que no había clase || Han skjønte vitsen, og at læreren hadde spøkt hele tida.
V ¿Por qué pregunta la profesora si es «un comentario político»? | Lo dice en broma, porque él bosteza mucho. | Está dando una clase sobre política. | Él ha dicho algo sobre un partido. | Cree que está enfermo. || Ironi: Gjespingen hans kunne tolkes som en mening om timen.
S Su hermana también dormía cinco horas. | N || Teksten sier ingenting om hvor mye søsteren sov.

# Consultorio: «No llego a todo»
~ la lista = lista · el coro = koret · agobiado = stresset, overveldet · tachar = stryke · la orientadora = rådgiveren · antes de que sea rojo = før det blir rødt
**Pregunta.** Tengo dieciséis años. Voy a entrenar tres días, canto en un coro, tengo clases de Inglés y este curso quiero sacar buenas notas. Me despierto agobiado y me acuesto igual. ¿Cómo lo hacen los demás? — *Agobiado en Burgos*

**Respuesta.** Querido Agobiado: los demás tampoco llegan, solo lo publican menos. Haz una lista de tu semana en un papel. Marca en verde lo que te da energía y en rojo lo que te la quita. Después tacha una cosa roja. Solo una.

Habla también con tu orientadora o con alguien de casa antes de que el papel sea todo rojo. Pedir ayuda no es perder; es jugar en equipo.

Y una tarde a la semana no hagas nada útil. Es más difícil de lo que parece.
V ¿Cuál es el problema de Agobiado? | Tiene demasiadas cosas que hacer. | No le gusta cantar en el coro. | No tiene amigos. | Ha perdido un partido. || <No llego a todo> = jeg rekker ikke alt.
V ¿Qué tiene que hacer con la lista? | quitar una cosa | hacerla más larga | dársela a la profesora | pintarla toda de rojo || <Tacha una cosa roja. Solo una.>
V «Los demás tampoco llegan, solo lo publican menos.» ¿Qué significa? | La gente no cuenta sus problemas. | Los demás escriben poco. | Nadie usa las redes sociales. | Los demás llegan tarde. || Folk strever, men legger det ikke ut på nettet.
F ¿Qué le aconsejan? | dejar una actividad ; hablar con alguien ; tener una tarde libre | dormir menos ; sacar mejores notas || Stryk én ting, snakk med noen, og ha én ettermiddag uten noe nyttig.
S La persona que contesta cree que pedir ayuda es una derrota. | F || <Pedir ayuda no es perder.> <La derrota> = nederlaget.

# El partido de los jueves
~ la portería = målet (med stenger) · el gol = målet (når du skårer) · la pista = banen · discutir = krangle · el resultado = resultatet
Los jueves, a las siete, jugamos en la pista que está detrás del mercado. No hay entrenador, no hay público y una de las porterías es una silla. Somos entre ocho y catorce, según la lluvia.

La norma más importante la escribió Valeria en la pared: «Aquí nadie pregunta si eres bueno». Hay un señor de sesenta y dos años, dos hermanas que discuten todo el partido y un chico que solo viene a hablar, pero corre para no perder la conversación.

Cuando terminamos, compartimos agua y mandarinas. Nadie recuerda el resultado más de diez minutos.

Mi prima, que juega en un club de verdad, vino una vez. Dijo que éramos malísimos. El jueves siguiente volvió.
V ¿Dónde juegan? | detrás del mercado | en un club de verdad | dentro de un instituto | en la playa || <En la pista que está detrás del mercado.>
V ¿Qué quiere decir la norma de Valeria? | Todo el mundo puede jugar. | Está prohibido hacer preguntas. | Solo juegan los buenos. | Hay que jugar en silencio. || Ingen spør om du er god: alle kan være med.
V ¿Para qué viene uno de los chicos? | para hablar | para marcar muchos goles | para entrenar en serio | para comer mandarinas || Han løper bare for å henge med i praten.
V ¿Por qué volvió la prima? | Porque se lo pasó bien. | Porque quería ser la entrenadora del grupo. | Porque olvidó algo. | Porque perdió. || Hun sa at de var elendige, og kom likevel tilbake. Grunnen må du lese mellom linjene.
S El resultado es muy importante para ellos. | F || <Nadie recuerda el resultado más de diez minutos.>
S Siempre son catorce jugadores. | F || <Entre ocho y catorce, según la lluvia> = det kommer an på regnet.`);
const OSA = OV(obank(`Jeg har vondt i halsen. | Me duele la garganta. = Tengo dolor de garganta. | duelen/mi || Artikkel, ikke <mi>, foran kroppsdelen.
Hun har hatt feber siden i går. | (Ella) tiene fiebre desde ayer. = Desde ayer tiene fiebre. = (Ella) ha tenido fiebre desde ayer. | es/hace || Tilstanden varer fortsatt, så spansk bruker presens: <tiene … desde>.
Du burde hvile noen dager. | (Tú) deberías descansar (unos/algunos) días. = (Tú) deberías descansar [unos/algunos/un par de] días. = (Tú) tendrías que descansar [unos/algunos/un par de] días. | descansas/debes || <Deberías> + infinitiv.
Jeg forsov meg i dag. | Hoy me he quedado [dormido/dormida]. = Hoy me quedé [dormido/dormida]. = Me he quedado [dormido/dormida] hoy. = Me quedé [dormido/dormida] hoy. | soy/dormí || <Quedarse dormido> = forsove seg eller sovne.
Det er viktig at du sover nok. | Es importante que duermas [lo suficiente/suficiente/bastante]. = Es importante que duermas las horas necesarias. | duermes/dormir || <Es importante que> + konjunktiv.
Jeg er allergisk mot nøtter. | (Yo) soy [alérgico/alérgica] a los frutos secos. = (Yo) tengo alergia a los frutos secos. = (Yo) soy [alérgico/alérgica] a las nueces. | estoy/de || <Ser alérgico a>.
Etter kampen hadde vi vondt i beina. | Después del partido nos dolían las piernas. = Nos dolían las piernas después del partido. = Después del partido nos dolieron las piernas. = Nos dolieron las piernas después del partido. | dolía/nuestras || <Las piernas> er flertall: <dolían>.
Jeg anbefaler deg å snakke med noen. | Te recomiendo que hables con alguien. = Te aconsejo que hables con alguien. = Te recomiendo hablar con alguien. = Te aconsejo hablar con alguien. | hablas/nadie || <Te recomiendo que> + konjunktiv, eller infinitiv.`));
const LSA = lytt(`Lo siento, hoy no voy a entrenar. Me he torcido el tobillo bajando del autobús. Del autobús, sí. | ¿Cómo se hizo daño? | bajando de un autobús | entrenando con el equipo | en una carrera || <Bajando> = mens personen gikk av. Gjentakelsen viser at det er litt flaut.
Centro de salud, buenos días. Tengo un hueco el martes a las nueve y cuarto o el jueves a las doce. | ¿Qué le ofrece la persona? | dos horas posibles | dos medicamentos diferentes | una cita hoy || <Un hueco> = en ledig time.
Tome una pastilla cada ocho horas, siempre con comida, y vuelva si en tres días no está mejor. | ¿Cuántas pastillas al día son? | tres | ocho | una || Hver åttende time = tre ganger i døgnet.
No estoy triste, estoy cansada. Parece lo mismo desde fuera, pero se arregla durmiendo. | ¿Qué necesita? | dormir | un médico | salir con amigos || <Se arregla durmiendo> = det ordner seg med søvn.
Desde que voy andando al instituto, llego despierto. Antes iba en coche y llegaba dormido. | ¿Cómo va ahora al instituto? | a pie | en coche | en autobús || <Ir andando> = gå til fots.
Para la cena hay lentejas. No pongas esa cara, que ayer te comiste dos platos. | ¿Qué se sabe de la persona que escucha? | Ayer comió muchas lentejas. | Nunca ha probado las lentejas. | No cenó nada ayer. || <No pongas esa cara> = ikke lag den grimasen. I går gikk det ned to tallerkener.
Atención, jugadores: hoy entrenamos sin balón. Repito: sin balón. Martín, deja el balón. | ¿Qué hace Martín? | Coge el balón. | Repite la frase. | Llega tarde. || Treneren må be ham legge fra seg ballen, så han har den.`);
const IBS = ibilde("es-cuerpo", `cabeza | Me duele la cabeza porque he dormido mal. | Jeg har vondt i hodet fordi jeg har sovet dårlig. || <La cabeza> = hodet.
rodilla | Me he caído de la bici y tengo una herida en la rodilla. | Jeg har falt av sykkelen og har et sår på kneet. || <La rodilla> = kneet.
barriga | He comido demasiado rápido y me duele la barriga. | Jeg har spist for fort og har vondt i magen. || <La barriga> eller <la tripa> = magen, i dagligtale.
mano | Me he quemado la mano con la sartén. | Jeg har brent meg på hånda på stekepanna. || <La mano> er hunkjønn, selv om det slutter på -o.
pie | Con estos zapatos nuevos me duele el pie. | Med disse nye skoene har jeg vondt i foten. || <El pie> = foten.
brazo | Me he roto el brazo y no puedo escribir. | Jeg har brukket armen og kan ikke skrive. || <El brazo> = armen.`, true);
tema("es11-salud", "Liv og samfunn", "Kropp og hverdag", "🛌", "Søvn, stress, mat og trening, hva du sier hos legen, og hvordan du gir råd som ikke irriterer.", GSA, par2("saludable = sana ; agotado = exhausto, exhausta, agotada"), () => [
  { t: "<Doler> bøyes som <gustar>: etter det som gjør vondt. Kroppsdelen får artikkel, ikke «min».", f: tab([["Spansk", "Norsk"], ["<Me duele la rodilla.>", "Jeg har vondt i kneet."], ["<Me duelen los pies.>", "Jeg har vondt i føttene."], ["<A Hugo le duele la espalda.>", "Hugo har vondt i ryggen."]]) },
  { t: "Ordene for kropp og sykdom:", f: bordL(GSA, 6, 18) },
  { t: "Søvn, stress og hverdag:", f: bordL(GSA, 0, 6) + bordL(GSA, 25, 30) },
  { t: "Tre måter å gi råd på, fra myk til mer bestemt:", f: bokser([["<Yo que tú, descansaría.>", "Hvis jeg var deg, ville jeg hvilt.", "gronn"], ["<Te recomiendo que descanses.>", "Jeg anbefaler deg å hvile.", "bla"], ["<Tienes que descansar.>", "Du må hvile.", "oransje"]]) },
  { t: "Hos legen får du nesten alltid de samme spørsmålene:", f: prat([["Médica", "¿Qué te pasa?"], ["Jonas", "Me duele la garganta y tengo fiebre."], ["Médica", "¿Desde cuándo?"], ["Jonas", "Desde el lunes."]], ["Hva feiler det deg?", "Jeg har vondt i halsen og har feber.", "Siden når?", "Siden mandag."]) }
], [[replikk(SSA), forst(PSA, 0, 10), IBS, LSA], [replikk(SSA), forst(PSA, 0, 14), medArk(TSA), LSA, IBS], [av(PSA), replikk(SSA), medArk(TSA), OSA.bygg, LSA], [av(PSA), OSA.bygg, OSA.skriv, medArk(TSA), replikk(SSA)], [OSA.skriv, av(PSA), medArk(TSA), LSA]]);

/* ==================== Skole og veien videre ==================== */
// Spania: ESO til 16 år, bachillerato to år, karakterer 0–10 med 5 som bestått, PAU: 60 % bachillerato og 40 % prøven (Ministerio de Educación, 2026).
// Argentina: UBA har ingen opptaksprøve, men CBC med seks fag det første året; grunnstudiet er gratis (uba.ar, 2026). Colombia: prøven Saber 11, 0–500 poeng (Icfes).
const GES = glos(`la asignatura|la materia # fag # Mi [asignatura] favorita es Historia. # Favorittfaget mitt er historie.
la nota|la calificación # karakter # Mañana nos dan las [notas]. # I morgen får vi karakterene.
el curso # skoleår|kurs # Este [curso] tengo un profesor nuevo. # Dette skoleåret har jeg en ny lærer.
el bachillerato # videregående skole # En España, el [bachillerato] dura dos años. # I Spania varer «bachillerato» to år.
la formación profesional # yrkesfag|yrkesutdanning # Hizo [formación profesional] y trabaja de cocinera. # Hun tok yrkesfag og jobber som kokk.
la carrera # universitetsstudium|studium|karriere # La [carrera] de Medicina es larga. # Medisinstudiet er langt.
la beca # stipend # Le han dado una [beca] para estudiar en Lima. # Hun har fått et stipend for å studere i Lima.
la matrícula # skolepenger|innmelding # No puede pagar la [matrícula]. # Han kan ikke betale skolepengene.
el aula # klasserom # El [aula] está al final del pasillo. # Klasserommet er innerst i gangen.
el recreo # friminutt # En el [recreo] jugamos al ajedrez. # I friminuttet spiller vi sjakk.
el horario # timeplan # Según el [horario], hoy no hay Química. # Ifølge timeplanen er det ikke kjemi i dag.
los apuntes # notater # ¿Me dejas tus [apuntes]? # Kan jeg låne notatene dine?
la presión # press # Hay mucha [presión] antes del examen. # Det er mye press før eksamen.
el esfuerzo # innsats|anstrengelse # Todo [esfuerzo] tiene su recompensa. # All innsats har sin belønning.
el oficio # yrke|håndverk # La carpintería es un [oficio] antiguo. # Snekkeryrket er et gammelt håndverk.
el sueldo|el salario # lønn # Con ese [sueldo] no puede vivir solo. # Med den lønna kan han ikke bo alene.
la entrevista # intervju # Mañana tengo una [entrevista] de trabajo. # I morgen har jeg et jobbintervju.
el uniforme # uniform # En su colegio llevan [uniforme]. # På skolen hennes går de med uniform.
la vocación # kall # Ser profesor es una [vocación]. # Å være lærer er et kall.
el futuro # framtid # No sé nada de mi [futuro]. # Jeg vet ingenting om framtiden min.
el éxito # suksess # El [éxito] no es solo sacar dieces. # Suksess er ikke bare å få toppkarakterer.
el fracaso # nederlag|fiasko # Suspender no es un [fracaso]. # Å stryke er ikke et nederlag.
gratuito|gratuita|gratis # gratis # La universidad pública es [gratuita] en Argentina. # Det offentlige universitetet er gratis i Argentina.
obligatorio|obligatoria # obligatorisk # La escuela es [obligatoria] hasta los dieciséis años. # Skolen er obligatorisk til man er seksten år.
exigente # krevende # Es una profesora [exigente], pero justa. # Hun er en krevende, men rettferdig lærer.
aprobar # bestå # Necesito un cinco para [aprobar]. # Jeg trenger en femmer for å bestå.
suspender|reprobar # stryke|stryke i # No quiero [suspender] Matemáticas. # Jeg vil ikke stryke i matte.
repetir curso # gå et år om igjen # Tuvo que [repetir curso]. # Hun måtte gå året om igjen.
matricularse|inscribirse # melde seg på # Hay que [matricularse] antes de julio. # Man må melde seg på før juli.
elegir # velge # No sé qué carrera [elegir]. # Jeg vet ikke hvilket studium jeg skal velge.
graduarse # fullføre utdanningen|ta eksamen # Mi primo va a [graduarse] en junio. # Fetteren min skal fullføre utdanningen i juni.
ganarse la vida # tjene til livets opphold|leve av # Quiere [ganarse la vida] con la música. # Han vil leve av musikken.
tomarse un año sabático # ta et friår # Va a tomarse un [año sabático]. # Hun skal ta et friår.
dedicarse a # jobbe med|drive med # Me gustaría [dedicarme a] la cocina. # Jeg kunne tenke meg å jobbe med matlaging.`);
const SES = samtaler(`@ Lucía lurer på det norske systemet.
Lucía: ¿Y en Noruega las notas también van del cero al diez?
Tú: …
= No, van del uno al seis. Un dos ya es aprobado. | Sí, van al instituto en autobús y a veces a pie. | No, no tenemos diez profesores, solo seis o siete este curso. || Forklar kort: skalaen går fra 1 til 6, og 2 er bestått.
@ Mateo er bekymret.
Mateo: Mañana me dan la nota de Química. Estoy fatal.
Tú: …
= Seguro que te ha salido mejor de lo que crees. | La química es la ciencia de la materia. | Pues yo estoy muy bien, gracias. || Et ord som roer ned. <Te ha salido bien> = det gikk bra for deg.
@ Rådgiveren spør om planer.
Orientadora: ¿Ya sabes qué quieres hacer después del bachillerato?
Tú: …
= Todavía no, pero me gustaría trabajar con las manos. | Después del bachillerato voy a casa a comer. | Sí, lo hice ayer por la tarde. || Det er lov å ikke vite. Si heller hva du liker: <me gustaría …>.
@ På et intervju til en sommerjobb.
Encargada: ¿Por qué quiere usted trabajar en nuestra heladería?
Tú: …
= Me gusta tratar con gente y aprendo rápido. Además, tengo los veranos libres. | Porque quiero dinero y nada más. | Usted quiere, yo no sé. || <Tratar con gente> = ha med folk å gjøre. Gi to korte grunner.
@ Thiago forteller om storebroren.
Thiago: Mi hermano dejó Derecho y ahora es panadero. Mis viejos casi se mueren.
Tú: …
= ¿Y él está contento? | Lo siento mucho. ¿Cuándo es el entierro de tus padres? | El derecho está a la derecha, ¿no? || <Casi se mueren> er en overdrivelse: De ble sjokkert. <Mis viejos> = foreldrene mine (Argentina). <El derecho> = jus.
@ En klassekamerat vil låne noe.
Sofía: Ayer falté a clase. ¿Me dejas los apuntes?
Tú: …
= Claro, pero mi letra es un misterio. | Claro, puedes dejarlos en el suelo si te pesan mucho. | No hay ninguna falta, están perfectos y muy bien escritos. || <Faltar a clase> = være borte fra timen. <¿Me dejas …?> = kan jeg få låne …?
@ Noen snakker ned yrkesfag.
Tío: La formación profesional es para los que no quieren estudiar.
Tú: …
= No estoy de acuerdo. Mi vecina es electricista y tiene más trabajo que nadie. | Es verdad, tío, los estudiantes no quieren nada, y además llueve mucho. | Gracias, tío. Ya he comido. || Du er uenig og begrunner det med et eksempel.`);
const PES = spm(`C España: ¿aprobado o suspenso? | aprobado: un cinco ; un siete ; un diez / suspenso: un dos ; un cuatro ; un tres || I Spania går karakterene fra 0 til 10, og 5 er bestått.
P Koble ord og forklaring. | la beca = dinero para estudiar / la carrera = estudios en la universidad / la nota = el resultado de un examen / el recreo = la pausa entre clases || <La beca> = stipend, <la carrera> = studium.
V En España, ¿qué estudias normalmente a los diecisiete años si quieres ir a la universidad? | el bachillerato | la ESO | la guardería | la carrera || ESO er ferdig rundt 16 år. Så kommer to år <bachillerato>.
v <La carrera> betyr vanligvis «løpet» eller «studiet». Hva betyr <Dejó la carrera en segundo>? | sluttet på studiet andre året | ble nummer to i et løp | la fra seg bilen i andre gir | gikk ut i andre etasje || <Dejar la carrera> = slutte på studiet. <En segundo> = på andre året.
v <He aprobado por los pelos.> Hva betyr det? | Jeg besto så vidt | Jeg besto på grunn av håret | Jeg strøk med glans | Jeg hadde toppkarakter || Rett oversatt «ved hårene»: så vidt det var.
V ¿Qué palabra usan en México para «suspender»? | reprobar | aprobar | repasar | reparar || I Spania sier man <suspender>, i store deler av Latin-Amerika <reprobar>. I Argentina og Colombia hører du også <desaprobar> og <perder>.
S En la Universidad de Buenos Aires hay que aprobar un examen de ingreso antes de empezar. | F || UBA har ikke opptaksprøve. Derimot må alle bestå seks fag i <el Ciclo Básico Común> (CBC) i starten.
S En España, la nota para entrar en la universidad depende también de las notas del bachillerato. | V || Karakterene fra <bachillerato> teller 60 %, og prøven (PAU) 40 %.
v Colombianske elever tar prøven Saber 11 det siste året. Hva er riktig om poengene? | høyeste sum er 500 | høyeste sum er 10 | man får bare bestått eller ikke | høyeste sum er 6 || Saber 11 gir fra 0 til 500 poeng, og mange universiteter bruker resultatet.
A En España, ¿cuántos años dura el bachillerato? Skriv tallet. | 2 | años || To år, fra man er rundt 16 til 18. I Mexico varer <la preparatoria> vanligvis tre.
F ¿Qué frases puedes decir en una entrevista de trabajo? | Aprendo rápido. ; Me gusta trabajar en equipo. ; Puedo empezar el lunes. | ¿Cuánto falta? ; Me aburro. ; No me gusta madrugar, así que llegaré tarde. || <Madrugar> = stå opp tidlig.
M Trykk på setningen som er et **argument for** å ta et friår. | Después cuesta volver a estudiar. / Viajar sale caro. / Puedes descubrir lo que te gusta de verdad. / Tus amigos ya están en la universidad. | 2 || De tre andre taler mot. <Cuesta volver> = det er vanskelig å begynne igjen.
G Fyll ut med framtid eller kondisjonalis. | Si apruebo todo, [estudiaré|estudiaría|estudié] Biología. Me [gustaría|gustaré|gusta que] trabajar en el mar. || <Si> + presens → framtid. Et ønske: <me gustaría>.
G Ønsker og krav. | Mis padres quieren que [estudie|estudio|estudiar] Derecho, pero yo quiero [ser|sea|soy] actriz. || To ulike personer: <que> + konjunktiv. Samme person: infinitiv.
G Velg riktig verbuttrykk. | Mi hermana [lleva|lleva a|deja de] dos años estudiando Arquitectura y [acaba de|vuelve a|deja de] aprobar el examen más difícil. || <Llevar> + tid + gerundio = ha holdt på i. <Acabar de> = nettopp ha gjort.
T Skriv bare verbet: <El profesor nos pide que ____ (leer) el texto en casa.> | leamos || <Pedir que> + konjunktiv: <leamos>.
T Skriv bare verbet: <No creo que las notas ____ (ser) lo más importante.> | sean || <No creo que> + konjunktiv: <sean>.
V ¿Qué quiere decir «quemarse las pestañas»? | estudiar muchísimo | maquillarse mal | tener fiebre | dormir poco || Rett oversatt: svi av seg øyevippene. Uttrykket er fra da man leste ved levende lys.
V «Mi abuelo no fue a la universidad, pero en el pueblo todos le preguntaban a él.» ¿Qué quiere decir? | El abuelo sabía mucho. | El abuelo era profesor. | El abuelo hacía muchas preguntas. | El abuelo no sabía leer. || Man kan vite mye uten å ha gått på universitetet.
S Un «empollón» es un estudiante que nunca abre un libro. | F || <El empollón> = pugghesten (Spania). I Mexico sier man <el matado>, i Argentina <el traga>.
R Sett veien til studiet i rekkefølge (Spania). | Termina la ESO. / Hace dos años de bachillerato. / Se presenta a la PAU. / Espera la nota. / Se matricula en la universidad. || <Presentarse a> = gå opp til.`);
const TES = tekster(`# Cuatro horarios
~ el uniforme = uniformen · la ventaja = fordelen · sorprender = overraske · contestar = svare
Les preguntamos a cuatro estudiantes de dieciséis años cómo es su martes. Estas son las respuestas:
+ Nombre ; Ciudad ; Entra ; Sale ; Detalle
+ Lucía ; Sevilla ; 8:15 ; 14:45 ; come en casa
+ Mateo ; Ciudad de México ; 7:00 ; 14:10 ; lleva uniforme
+ Camila ; Bogotá ; 6:30 ; 13:00 ; va en bici
+ Jonas ; Oslo ; 8:30 ; 15:30 ; lleva pan con queso

Camila es la que menos duerme: «A las seis y media mi cuerpo está en clase, pero yo no». Mateo dice que el uniforme tiene una ventaja: no hay que pensar por la mañana.

Lo que más sorprendió a los otros tres fue la comida de Jonas. «¿Todos los días lo mismo? ¿Frío?», preguntó Lucía. Jonas contestó que a veces el queso es marrón. Nadie supo qué decir.
V ¿Quién empieza más temprano? | Camila | Mateo | Jonas | Lucía || Camila begynner 6.30.
V ¿Qué ventaja ve Mateo en el uniforme? | No tiene que elegir la ropa. | Es bonito y muy barato. | Es gratis. | Abriga en invierno. || <No hay que pensar por la mañana.>
V «Mi cuerpo está en clase, pero yo no.» ¿Qué quiere decir Camila? | Que todavía tiene sueño. | Que falta mucho a clase. | Que está enferma. | Que odia su instituto. || Kroppen er på plass, men hodet sover.
V ¿Por qué nadie supo qué decir? | Porque el queso marrón les pareció muy raro. | Porque no tenían hambre. | Porque Jonas mintió. | Porque no entendían noruego. || Brunost er vanskelig å forklare. <Marrón> = brun.
S Lucía come en el comedor del instituto. | F || Tabellen sier <come en casa>.
S Jonas sale más tarde que los otros tres. | V || 15.30 er senest.

# Mi abuela saca un siete
~ jubilarse = pensjonere seg · la tarea = leksene · avergonzado = flau · como si fuéramos = som om vi var · el recreo = friminuttet
Mi abuela dejó la escuela a los once años porque en casa necesitaban sus manos. Cuando se jubiló, dijo: «Ahora me toca a mí». Se matriculó en la escuela de adultos del barrio.

Al principio yo estaba un poco avergonzada. Mi abuela hacía la tarea en la cocina, al lado de la mía, y me preguntaba cosas como si fuéramos compañeras: «¿A ti también te cae mal la profesora de Inglés?».

El primer examen de Matemáticas lo suspendió. Se rio y lo colgó en la nevera. «Para que me mire», dijo. Estudió tres semanas y en el segundo sacó un siete.

Ese día me llamó en mitad del recreo. Yo había sacado un seis y no se lo conté. Todavía no lo sabe. Abuela, si lees esto: enhorabuena.
V ¿Por qué dejó la abuela la escuela? | Porque tenía que trabajar en casa. | Porque suspendía todas las asignaturas. | Porque estaba enferma. | Porque se casó. || <En casa necesitaban sus manos.> De trengte arbeidskraften.
V ¿Qué hizo con el examen suspendido? | Lo puso en la nevera. | Lo tiró a la basura. | Se lo enseñó a la profesora. | Lo escondió. || <Lo colgó en la nevera.> <Colgar> = henge opp.
V «Ahora me toca a mí.» ¿Qué significa? | Ahora es mi turno. | Ahora me duele. | Ahora toco la guitarra. | Ahora nadie me molesta. || <Me toca a mí> = det er min tur.
V ¿Qué no sabe todavía la abuela? | que su nota fue mejor | que suspendió | que aprobó | que la quiere || Barnebarnet fikk en sekser den dagen, bestemoren en sjuer.
S La abuela tiene miedo de suspender. | F || Hun lo og hengte prøven på kjøleskapet.

# ¿Deberes, sí o no?
~ los deberes = leksene · repasar = repetere · propio = egen · las condiciones = forholdene · el sentido = meningen
**A favor (Bruno, 17 años).** Sin deberes yo no abriría un libro en casa. Repasar diez minutos me ayuda más que una hora de clase, sobre todo en idiomas. El problema no son los deberes, sino los deberes sin sentido.

**En contra (Valeria, 16 años).** En mi casa somos cinco y hay una mesa. Mi amiga tiene habitación propia y un padre ingeniero. Hacemos los mismos ejercicios, pero no en las mismas condiciones. Además, entro a las ocho y salgo a las tres: eso ya es un trabajo.

**La redacción.** Hemos preguntado a los profesores. Siete de doce dicen que ponen menos deberes que hace cinco años. Los otros cinco no han tenido tiempo de contestar: estaban corrigiendo.
V ¿Qué piensa Bruno? | Los deberes útiles están bien. | Los deberes siempre son malos. | Los idiomas son difíciles. | Hay que estudiar una hora en casa. || Han er for, men mot lekser uten mening.
V ¿Cuál es el argumento principal de Valeria? | No todos tienen las mismas condiciones en casa. | Los ejercicios son muy difíciles. | Su padre no la ayuda nunca. | Los profesores son injustos. || <No en las mismas condiciones.>
V ¿Por qué no han contestado cinco profesores? | Porque tenían exámenes que corregir. | Porque no les gustó la pregunta. | Porque están de vacaciones. | Porque están en contra. || <Estaban corrigiendo> = de holdt på å rette. Redaksjonen er litt ironisk.
S Valeria tiene su propia habitación. | F || Det er venninnen som har eget rom.
S La mayoría de los profesores que contestaron pone menos deberes que antes. | V || Sju av tolv lærere sier det, og alle sju som svarte.`);
const OES = OV(obank(`Jeg besto så vidt. | (Yo) aprobé por los pelos. = (Yo) he aprobado por los pelos. | pelo/pasado || <Por los pelos> = så vidt.
Jeg vet ikke hva jeg skal studere. | No sé qué estudiar. = No sé qué voy a estudiar. = No sé qué estudiaré. | que/conozco || <Qué> med aksent i indirekte spørsmål.
Jeg kunne tenke meg å ta et friår. | Me gustaría tomarme un año sabático. = Me gustaría tomar un año sabático. = Me gustaría coger un año sabático. | gusta/libre || <Me gustaría> + infinitiv.
Læreren vil at vi skal lese mer. | [El profesor/La profesora] quiere que leamos más. | leemos/leer || <Querer que> + konjunktiv.
Skolen er gratis i Norge. | En Noruega(,) la escuela es [gratuita/gratis]. = La escuela es [gratuita/gratis] en Noruega. = En Noruega(,) el colegio es [gratuito/gratis]. = El colegio es [gratuito/gratis] en Noruega. | está/libre || <Gratuito> bøyes, <gratis> gjør ikke det. <Libre> = fri, ledig.
Hun fikk et stipend for å studere i Chile. | (A ella) le dieron una beca para estudiar en Chile. = (Ella) recibió una beca para estudiar en Chile. = (Ella) consiguió una beca para estudiar en Chile. = (Ella) obtuvo una beca para estudiar en Chile. = (A ella) le han dado una beca para estudiar en Chile. | por/estudia || <Para> + infinitiv = for å.
Hvis jeg består, skal jeg feire det. | Si apruebo, lo celebraré. = Si apruebo, lo voy a celebrar. = Si apruebo, voy a celebrarlo. | aprobaré/que || <Si> + presens, aldri framtid rett etter <si>.
Jeg har studert spansk i fire år. | Llevo cuatro años estudiando español. = Hace cuatro años que estudio español. = Estudio español desde hace cuatro años. = He estudiado español durante cuatro años. | soy/por || <Llevar> + tid + gerundio.`));
const LES_ = lytt(`Chicos, el examen no es mañana, es el jueves. No me deis las gracias, son dos temas más. | ¿Qué noticia da la profesora? | El examen es otro día. | No hay examen. | El examen es más corto. || Prøven er torsdag, men den blir lengre: <dos temas más>.
He sacado un cuatro y medio. Medio punto. ¡Medio! | ¿Ha aprobado el examen? | No, por muy poco. | Sí, con buena nota. | Todavía no lo sabe. || I Spania trengs 5 for å bestå. Det manglet et halvt poeng.
Mi madre soñaba con una hija médica. Yo quería ser payasa. Al final trabajo en un hospital… de payasa. | ¿En qué trabaja? | de payasa en un hospital | de médica en un circo | no trabaja || <La payasa> = klovnen. Begge fikk litt rett.
Estudio por la mañana y trabajo en una cafetería por la tarde. Por la noche, teóricamente, duermo. | ¿Qué sugiere la última frase? | que duerme poco | que trabaja de noche | que estudia Teoría || <Teóricamente> = i teorien. Altså ikke så mye i praksis.
La matrícula se cierra el quince a las dos de la tarde. No a las dos y un minuto: a las dos. | ¿Qué tienen que hacer los alumnos? | matricularse a tiempo | llegar a clase a las dos | esperar hasta el dieciséis || <La matrícula se cierra> = påmeldingen stenger.
Me preguntan qué quiero ser de mayor. Tengo diecisiete años. Creía que ya era mayor. | ¿Qué le parece la pregunta? | un poco ridícula | muy fácil de contestar | demasiado personal || <De mayor> = når man blir stor. Personen synes spørsmålet kommer for sent.
Dejé la carrera en febrero. Mi padre tardó un mes en hablarme. Hoy fue el primer cliente de mi taller. | ¿Cómo está la relación con el padre ahora? | mejor | igual de mala | no se sabe nada de él || Faren kom som første kunde på verkstedet: Han har godtatt valget.`);
tema("es11-escuela", "Liv og samfunn", "Skole og veien videre", "🎓", "Karakterer, valg og planer i Norge, Spania og Latin-Amerika, og ord til det første jobbintervjuet.", GES, par2("elegir = escoger ; gratuita = gratis"), () => [
  { t: "Systemene ligner, men ordene og tallene er ulike. Spania først, for der finner du de fleste nivåene i læreverk:", f: bokser([["Karakterer", "Spania: 0–10, bestått fra 5. Norge: 1–6, bestått fra 2.", "bla"], ["Etter grunnskolen", "Spania: <bachillerato> (2 år) eller <formación profesional>. Norge: studieforberedende eller yrkesfag.", "gronn"], ["Inn på universitetet", "Spania: karakterene og prøven PAU. Norge: karaktersnittet.", "oransje"]]) },
  { t: "I Latin-Amerika varierer det. I Mexico heter det <la prepa>, i Argentina er de offentlige universitetene gratis, og i Colombia tar alle prøven <Saber 11>. «Å stryke» heter <suspender> i Spania og <reprobar> mange andre steder." },
  { t: "Ordene om skolen:", f: bordL(GES, 0, 12) },
  { t: "Ord om veien videre:", f: bordL(GES, 13, 19) + bordL(GES, 25, 34) },
  { t: "Planer har flere grader av sikkerhet:", f: bokser([["<Voy a estudiar Física.>", "Det er bestemt.", "gronn"], ["<Quizás estudie Física.>", "Kanskje.", "bla"], ["<Me gustaría estudiar Física.>", "Et ønske.", "oransje"]]) },
  { t: "Andre vil ofte noe på dine vegne. Da kommer konjunktiv: <Mis padres quieren que estudie Derecho.>" }
], [[replikk(SES), forst(PES, 0, 9), LES_], [replikk(SES), forst(PES, 0, 13), medArk(TES), LES_], [av(PES), replikk(SES), medArk(TES), OES.bygg, LES_], [av(PES), OES.bygg, OES.skriv, medArk(TES), replikk(SES)], [OES.skriv, av(PES), medArk(TES), LES_]]);

/* ==================== Reise med omtanke ==================== */
// 96,8 millioner utenlandske turister i Spania i 2025 (INE, Frontur). Machu Picchu: høyst 4500 besøkende om dagen, 5600 i høysesongen (Ministerio de Cultura, Peru, for 2026).
// Barcelona: byrådet sa i juni 2024 at alle de rundt 10 000 lisensene for turistleiligheter skal bort innen november 2028.
const GVI = glos(`el viaje # reise|tur # El [viaje] duró doce horas. # Reisen varte i tolv timer.
el equipaje # bagasje # Solo llevo [equipaje] de mano. # Jeg har bare håndbagasje.
la maleta # koffert # Mi [maleta] pesa demasiado. # Kofferten min er for tung.
el alojamiento # overnatting|innkvartering # Buscamos [alojamiento] cerca del centro. # Vi leter etter overnatting nær sentrum.
la familia anfitriona # vertsfamilie # Mi [familia anfitriona] vive en las afueras. # Vertsfamilien min bor i utkanten.
el intercambio # utveksling # El [intercambio] dura un semestre. # Utvekslingen varer et halvår.
el recorrido # rute|rundtur # El [recorrido] dura tres horas. # Rundturen varer i tre timer.
el retraso # forsinkelse # El tren lleva media hora de [retraso]. # Toget er en halvtime forsinket.
la cola|la fila # kø # Hay una [cola] enorme en la entrada. # Det er en enorm kø ved inngangen.
la entrada|el boleto # billett|inngang # La [entrada] cuesta doce euros. # Billetten koster tolv euro.
el vuelo # flyreise|flyging # Han cancelado el [vuelo]. # De har innstilt flyreisen.
la aduana # toll # En la [aduana] me abrieron la mochila. # I tollen åpnet de sekken min.
el paisaje # landskap # El [paisaje] cambia cada hora. # Landskapet skifter hver time.
el recuerdo # minne|suvenir # No compro [recuerdos], hago fotos. # Jeg kjøper ikke suvenirer, jeg tar bilder.
el medio ambiente # miljø # El avión es malo para el [medio ambiente]. # Flyet er dårlig for miljøet.
el turismo de masas|el turismo masivo # masseturisme # El [turismo de masas] sube los alquileres. # Masseturismen gjør husleiene høyere.
el vecino|la vecina # nabo|innbygger # Los [vecinos] no pueden dormir. # Naboene får ikke sove.
el lugareño|la lugareña # lokal innbygger|en som bor der # Un [lugareño] nos explicó el camino. # En som bodde der, forklarte oss veien.
la basura # søppel # No dejes [basura] en la playa. # Ikke legg igjen søppel på stranda.
la temporada alta # høysesong # En [temporada alta] todo es más caro. # I høysesongen er alt dyrere.
la norma # regel # En esta casa hay pocas [normas]. # I dette huset er det få regler.
la propina # tips|drikkepenger # Aquí se suele dejar [propina]. # Her pleier man å gi tips.
respetuoso|respetuosa # respektfull # Sé [respetuoso] con las costumbres. # Vis respekt for skikkene.
lleno|llena # full # El hostal está [lleno]. # Vandrerhjemmet er fullt.
barato|barata|económico|económica # billig # Viajar en autobús es [barato]. # Å reise med buss er billig.
alojarse|hospedarse # bo|overnatte # Nos [alojamos] en un hostal. # Vi bor på et vandrerhjem.
acoger # ta imot|være vertskap for # Una familia me va a [acoger] en su casa. # En familie skal ta imot meg hjemme hos seg.
echar de menos|extrañar # savne # [Echo de menos] a mi perro. # Jeg savner hunden min.
perderse # gå seg bort|gå seg vill # Es fácil [perderse] en este barrio. # Det er lett å gå seg bort i denne bydelen.
quejarse # klage # Los vecinos [se quejan] del ruido. # Naboene klager på bråket.
reservar # bestille|reservere # Hay que [reservar] con un mes de antelación. # Man må bestille en måned i forveien.
adaptarse a # tilpasse seg # Me costó [adaptarme a] los horarios. # Det var vanskelig å tilpasse seg tidene.
recorrer # reise gjennom|utforske # Queremos [recorrer] el norte en tren. # Vi vil reise gjennom nord med tog.
facturar # sjekke inn bagasje # ¿Hay que [facturar] esta maleta? # Må denne kofferten sjekkes inn?`);
const SVI = samtaler(`@ Første kveld hos vertsfamilien. Middagen er klokka ti.
Señora: ¿Tienes hambre? Cenamos dentro de un rato, a las diez.
Tú: …
= Un poco, sí. En mi casa cenamos a las cinco. | No, gracias, son las diez menos diez. | Hoy no es mi cumpleaños. || Et ærlig svar som også forteller noe om Norge. <Dentro de un rato> = om en liten stund.
@ Du vil vite hva som er vanlig hjemme hos dem.
Señor: Aquí cada uno recoge su plato, pero los invitados no.
Tú: …
= Pero yo no soy una invitada, ¿no? Déjeme ayudar. | Muy bien. Los platos son muy bonitos y muy blancos. | ¿Y quién invita hoy? || Slik viser du at du vil være en del av huset. <Recoger> = rydde av.
@ På togstasjonen.
Empleado: El tren de las nueve lleva cuarenta minutos de retraso.
Tú: …
= ¿Y llegaré a tiempo al enlace de Córdoba? | Entonces sale a las nueve menos cuarenta, qué bien. | ¿Me pone dos, por favor? || <El enlace> = overgangen, det neste toget. Du spør om det som betyr noe.
@ På hostellet.
Recepcionista: Lo siento, no encuentro su reserva.
Tú: …
= Qué raro. Aquí tengo el correo de confirmación. | No pasa nada, yo tampoco me encuentro bien. | Lo siento mucho, señora, es culpa de mi maleta. || <La confirmación> = bekreftelsen. Vær rolig og vis papirene. <No me encuentro bien> = jeg føler meg ikke bra.
@ Du vil ta bilde av en dame på et marked i Peru.
Tú: …
Señora: Claro, señorita. Pero sin el puesto, que está desordenado.
= Disculpe, ¿le importa que le haga una foto? | ¡Quieta! Mire aquí. | Perdone, ¿dónde está la foto? || Spør alltid først. <¿Le importa que …?> får konjunktiv: <haga>.
@ En venn vil legge ut noe.
Valeria: Voy a subir la ubicación exacta de esta cala. Es preciosa y no hay nadie.
Tú: …
= Mejor no. Por eso no hay nadie. | Sí, la subida es muy dura, pero la bajada es más fácil. | Yo tampoco sé dónde está mi móvil. || <La cala> = bukta. Legger hun ut stedet, blir det fort fullt. <Subir> = laste opp (og gå opp).
@ Du har gått deg bort i Cusco.
Señora: ¿Está usted perdido, joven?
Tú: …
= Sí. Busco la plaza de Armas. ¿Está lejos? | No, perdimos tres a uno, pero jugamos muy bien. | Sí, soy joven, tengo dieciséis años. || <Estar perdido> = ha gått seg bort. <Perder> kan også være å tape en kamp.`);
const PVI = spm(`P Koble problemet og løsningen. | Han cancelado el vuelo. = Pregunto por el siguiente. / No encuentro el hostal. = Pido ayuda a un vecino. / He perdido la tarjeta. = Llamo al banco. / Hay mucha cola. = Vuelvo más tarde. || <Cancelar> = innstille, avlyse.
C Gjør det reisen bedre eller verre for dem som bor der? | mejor: comprar en el mercado ; aprender a saludar ; bajar la voz de noche / peor: dejar basura ; gritar en el portal ; tocar las ruinas || <El portal> = inngangen til bygården. <Bajar la voz> = snakke lavere.
V ¿Qué necesitas si tu maleta no llega contigo? | la oficina de equipajes perdidos | la aduana | la temporada alta | la propina || <Equipajes perdidos> = tapt bagasje.
v <Echo de menos mi cama.> Hva betyr det? | Jeg savner senga mi | Jeg kaster senga mi | Jeg har mindre seng | Jeg legger meg tidlig || <Echar de menos> = savne. I Latin-Amerika sier man oftest <extrañar>.
v <Hay que reservar con antelación.> Hva må du gjøre? | bestille i god tid | betale et depositum | møte opp personlig | vise pass || <Con antelación> = på forhånd, i god tid.
V ¿Qué frase es la más educada para pedir una foto? | ¿Le importa que le haga una foto? | Una foto, rápido. | Póngase ahí. | Quiero su foto. || <¿Le importa que …?> = gjør det noe om jeg …?
G Tren på reiseverbene. | El avión [despegó|aterrizó|facturó] de Oslo a las siete y [aterrizó|despegó|se perdió] en Málaga a las once. || <Despegar> = lette, <aterrizar> = lande.
G Fortell om reisen. Preteritum eller imperfektum? | [Llovía|Llovió una vez|Llueve] cuando [llegamos|llegábamos|llegamos a] al hostal, y la dueña nos [dio|daba|da] sopa. || Været er bakgrunn (<llovía>). Det som skjedde, står i preteritum (<llegamos, dio>).
M Trykk på det **minst** hensynsfulle. | Preguntamos antes de hacer fotos. / Nos llevamos una piedra de las ruinas. / Comemos donde comen los vecinos. / Viajamos en tren cuando se puede. | 1 || Å ta med steiner fra ruiner er ødeleggende og ulovlig mange steder.
S En España cenan normalmente más tarde que en Noruega. | V || Ofte rundt ni eller ti. Midt på dagen spiser mange den største maten, rundt to eller tre.
S El número de visitantes diarios de Machu Picchu no tiene límite. | F || Kulturdepartementet i Peru har satt en grense: i 2026 var den 4500 om dagen, og 5600 i de travleste periodene.
V Barcelona quiere eliminar los pisos turísticos antes de finales de 2028. ¿Para qué? | Para que haya más viviendas para los vecinos. | Para que no llegue ningún turista más a la ciudad. | Para construir hoteles. | Para ahorrar agua. || Byrådet sa dette i 2024. Leilighetene skal bli vanlige boliger. (<Para que> + konjunktiv: for at.)
A En 2025 visitaron España unos 97 millones de turistas extranjeros, y en España viven unos 49 millones de personas. ¿Cuántos turistas hay por cada habitante, más o menos? Skriv tallet. | 2 | turistas || Omtrent to per innbygger. Tallet på turister er fra det spanske statistikkbyrået INE.
F ¿Qué efectos puede tener el turismo de masas en una ciudad? | trabajo para mucha gente ; alquileres más caros ; ruido por la noche | menos colas ; playas vacías en agosto || Både gode og dårlige følger. Derfor er det vanskelig å bli enige.
T Gjør rådet høflig med nektende imperativ til en venn: <tocar las paredes>. Begynn med <No …> | No toques las paredes. || Nektende imperativ bruker konjunktiv: <no toques>. Merk <c → qu>.
T Skriv bare verbet: <Mi familia anfitriona quiere que ____ (cenar, yo) con ellos todos los días.> | cene || <Querer que> + konjunktiv: <cene>.
T Skriv bare verbet: <Os recomiendo que ____ (visitar, vosotros) el pueblo en octubre.> | visitéis || <Recomendar que> + konjunktiv, <vosotros>: <visitéis>.
V Un cartel en un pueblo dice: «Aquí también vivimos en invierno». ¿Qué quieren los vecinos? | que los visitantes recuerden que es un pueblo real | que los turistas vengan a esquiar en invierno | que haga menos frío | que cierren los bares || Stedet er ikke bare en kulisse for sommergjester. <El cartel> = skiltet.
V ¿Qué significa «a donde fueres, haz lo que vieres»? | Hay que seguir las costumbres del lugar. | No hay que viajar lejos. | Hay que mirar bien el mapa. | Hay que ver mucho. || Et gammelt ordtak: Skikk følge eller land fly. Formene <fueres, vieres> brukes nesten ikke i dag.
S «Hacer la maleta» significa construir una maleta. | F || Det betyr å pakke kofferten.
R Sett reisen i rekkefølge. | Reservé el alojamiento. / Hice la maleta. / Facturé en el aeropuerto. / El avión despegó. / Mi familia anfitriona me esperaba con un cartel. || Først bestille, så pakke, sjekke inn, lette og bli møtt.`);
const TVI = tekster(`# La primera semana
~ la familia anfitriona = vertsfamilien · el cartel = plakaten · el ventilador = viften · sonar = lyde, låte · el gallo = hanen
Cuando llegué a Mérida, en el sureste de México, mi familia anfitriona me esperaba con un cartel: «Bienvenida, Ingrid». Yo me llamo Nora. Les dije que no importaba. Durante dos días contesté a «Ingrid».

La primera noche no dormí. Hacía treinta grados, el ventilador sonaba como un helicóptero y un gallo del vecino no sabía qué hora era. Pensé: «Me quedan cinco meses».

El tercer día, la abuela me enseñó a hacer tortillas. Las mías parecían mapas. Ella miró una muy despacio y dijo: «Esta es Yucatán». Nos reímos tanto que vino el vecino a preguntar.

Ahora es domingo. He dormido ocho horas. Creo que el gallo sigue cantando, pero yo ya no lo oigo.
V ¿Qué error tenía el cartel? | El nombre no era el suyo. | Estaba en inglés. | No decía «bienvenida». | Era para otra familia. || På plakaten sto det Ingrid. Hun heter Nora.
V ¿Por qué no durmió la primera noche? | por el calor y el ruido | porque echaba de menos a su gallo | por el hambre | por la lluvia || 30 grader, vifta og hanen.
V «Las mías parecían mapas.» ¿Cómo eran sus tortillas? | No eran redondas. | Estaban muy ricas. | Eran muy grandes. | Estaban quemadas. || De hadde rare former, som land på et kart. Bestemoren kjente igjen Yucatán.
V ¿Qué quiere decir la última frase? | Que se ha acostumbrado. | Que el gallo se ha ido para siempre. | Que no oye bien. | Que quiere volver a casa. || Lyden er der fortsatt, men hun merker den ikke lenger.
S Nora va a estar cinco meses en México. | V || <Me quedan cinco meses> = jeg har fem måneder igjen.
S La abuela vive en la casa de al lado. | N || Det står ikke hvor hun bor.

# Un turista por vecino
~ el alquiler = husleia · la ferretería = jernvarebutikken · el letrero = skiltet · mudarse = flytte · el tornillo = skruen
En la calle donde vive Carmen Ortega hay veintidós pisos. Cuando ella llegó, en 1987, conocía a todos los vecinos. Hoy conoce a cuatro. En los otros pisos hay maletas que suben el viernes y bajan el lunes.

«No tengo nada contra los turistas», dice. «Mi hijo es camarero y vive de ellos. Pero la ferretería cerró y ahora venden imanes. Yo no necesito imanes. Necesito tornillos».

Según ella, lo peor no es el ruido, sino los alquileres: su hija buscó un piso en el barrio durante un año y al final se mudó a cuarenta minutos en tren.

En la puerta del edificio, Carmen ha puesto un letrero en cuatro lenguas. Dice: «Buenas noches. Aquí alguien duerme».
V ¿Qué son «las maletas que suben el viernes y bajan el lunes»? | turistas de fin de semana | vecinos que trabajan en otra ciudad | una empresa de mudanzas | la familia de Carmen || Forfatteren nevner koffertene, men mener gjestene.
V ¿Qué tienda ha cerrado? | una ferretería | una panadería | una tienda de imanes | una librería || Der solgte de skruer (<tornillos>). Nå selger de magneter.
V ¿Por qué no está Carmen totalmente en contra del turismo? | Porque su hijo trabaja gracias a él. | Porque vende imanes. | Porque le gusta viajar. | Porque alquila su piso. || <Mi hijo es camarero y vive de ellos.>
V Según Carmen, ¿qué es lo peor? | el precio de los alquileres | el ruido de las maletas por la noche | las lenguas extranjeras | los imanes || <Lo peor no es el ruido, sino los alquileres.>
S La hija de Carmen vive en el mismo edificio. | F || Hun flyttet førti minutter unna med tog.

# Cinco normas del albergue
~ el albergue = vandrerhjemmet, herberget · la litera = køyesenga · la basura = søppelet · las vistas = utsikten · el caracol = sneglen
Bienvenido, bienvenida al albergue *El Caracol*. Estamos a 1.400 metros, así que respira. Tenemos solo cinco normas:

**1.** Las botas duermen en la entrada, no contigo.
**2.** La ducha dura cuatro minutos. Aquí el agua baja de la montaña, pero no hay dos montañas.
**3.** Después de las diez se habla bajito. El señor de la litera 3 se levanta a las cinco, y se levanta cantando.
**4.** La cena es a las ocho y es la misma para todos. Avísanos de tus alergias al llegar.
**5.** La basura vuelve a casa contigo. Nosotros no tenemos camión.

¿Hay wifi? Sí, en el pueblo. Está a dos horas andando y las vistas son buenísimas.
V ¿Dónde hay que dejar las botas? | en la entrada | debajo de la litera | en el pueblo | al lado de la ducha || <Las botas duermen en la entrada.>
V ¿Por qué las duchas son cortas? | Porque hay poca agua. | Porque el agua está muy fría. | Porque hay mucha gente. | Porque son las diez. || «Det finnes ikke to fjell»: vannet tar slutt.
V ¿Cuándo hay que decir que tienes una alergia? | al llegar | después de cenar | a las cinco de la mañana | al día siguiente || <Avísanos … al llegar> = når du kommer.
V ¿Hay wifi en el albergue? | No, hay que bajar al pueblo. | Sí, pero solo después de las diez. | Sí, y es gratis. | No se sabe. || Nærmeste wifi er to timer unna. Tonen er ironisk.
S Los huéspedes pueden dejar su basura en el albergue. | F || <La basura vuelve a casa contigo.> <El huésped> = gjesten.`);
const OVI = OV(obank(`Jeg savner familien min. | Echo de menos a mi familia. = Extraño a mi familia. = Añoro a mi familia. = Echo en falta a mi familia. | en/pierdo || Husk <a> foran personer.
Flyet er to timer forsinket. | El [avión/vuelo] lleva dos horas de retraso. = El [avión/vuelo] tiene dos horas de retraso. = El [avión/vuelo] tiene un retraso de dos horas. = El [avión/vuelo] va con dos horas de retraso. | está/tarde || <Llevar … de retraso> = være … forsinket.
Kan jeg ta et bilde av deg? (høflig) | ¿Le puedo [hacer/sacar/tomar] una foto? = ¿Puedo [hacerle/sacarle/tomarle] una foto? = ¿Le importa que le [haga/saque/tome] una foto? | te/hago || Høflig <le>. I Latin-Amerika er <sacar> eller <tomar una foto> vanligst.
Vi bodde på et lite vandrerhjem. | (Nosotros) nos alojamos en un [hostal/albergue] pequeño. = (Nosotros) nos alojamos en un pequeño [hostal/albergue]. = (Nosotros) nos hospedamos en un [hostal/albergue] pequeño. = (Nosotros) nos quedamos en un [hostal/albergue] pequeño. = (Nosotros) dormimos en un [hostal/albergue] pequeño. | vivimos/a || <Alojarse en>. <Vivir> passer best når man bor fast.
Naboene klager på bråket. | Los vecinos se quejan del ruido. = Los vecinos se quejan por el ruido. | sobre/quejan || <Quejarse de>. Husk <se>.
Ikke legg igjen søppel på stranda! (til en venn) | No dejes basura en la playa. = No tires basura en la playa. | dejas/deja || Nektende imperativ: <no dejes>.
Jeg vil at vi skal reise med tog. | Quiero que [viajemos/vayamos] en tren. | viajamos/vamos || <Querer que> + konjunktiv.
Da vi kom fram, var det ingen igjen på stasjonen. | Cuando llegamos, ya no había nadie en la estación. = Cuando llegamos, no quedaba nadie en la estación. = Cuando llegamos, ya no quedaba nadie en la estación. = Cuando llegamos, no había nadie en la estación. | hubo/alguien || Det som skjedde: <llegamos>. Hvordan det var: <había>.`));
const LVI = lytt(`Atención, por favor: el tren con destino Granada sale hoy por la vía cuatro, no por la vía nueve. | ¿Qué ha cambiado? | la vía | el destino | la hora || <La vía> = sporet.
Hemos llegado bien. Las maletas, no. Una está en Lisboa. La otra, nadie lo sabe. | ¿Qué problema tienen? | No tienen el equipaje. | Están en Lisboa. | Han perdido el vuelo. || De kom fram, men koffertene gjorde det ikke.
En mi casa se cena a las nueve y media. El primer día, el chico noruego se durmió en la sopa. Casi. | ¿Por qué se dormía el chico? | La cena era muy tarde para él. | La sopa no le gustaba. | Estaba enfermo. || Halv ti er sent for en som er vant til middag klokka fem.
El hostal era barato. Ahora sé por qué. La ventana daba a la ducha. | ¿Qué le pareció el hostal? | malo | caro | muy céntrico || <Dar a> = vende mot. Vinduet vendte mot dusjen, og det forklarer prisen.
Si queréis ver el templo sin gente, tenéis que levantaros a las cinco. Si queréis verlo con gente, a cualquier hora. | ¿Qué recomienda la guía para estar tranquilos? | ir muy temprano | ir a cualquier hora | no ir || Klokka fem er det ingen der.
Aquí no hace falta dejar propina, pero si redondeas, la camarera sonríe. | ¿Es obligatoria la propina? | No, pero se agradece. | Sí, siempre es el diez por ciento. | Está prohibida. || <Redondear> = runde opp. <No hace falta> = det trengs ikke.
Llevo tres semanas aquí y ayer soñé en español. Entendí la mitad del sueño. | ¿Qué quiere decir? | que está aprendiendo la lengua | que duerme mal desde hace tres semanas | que quiere volver a casa || Å drømme på språket er et godt tegn, selv om hun bare forsto halvparten.`);
tema("es11-viajar", "Liv og samfunn", "Reise med omtanke", "🧳", "Vertsfamilie, forsinkede tog og masseturisme, og hvordan du er en gjest folk vil ha tilbake.", GVI, par2("alojamiento = hospedaje ; normas = reglas ; lleno = completo"), () => [
  { t: "Når noe går galt på reise, kommer du langt med én setning om problemet og ett spørsmål.", f: prat([["Empleada", "El vuelo está cancelado."], ["Amina", "¿Cuándo sale el siguiente?"], ["Empleada", "Mañana a las siete."], ["Amina", "¿Y dónde puedo dormir?"]], ["Flyet er innstilt.", "Når går det neste?", "I morgen klokka sju.", "Og hvor kan jeg sove?"]) },
  { t: "Ordene til reisen:", f: bordL(GVI, 0, 12) },
  { t: "Ord om turisme og om å bo hos noen:", f: bordL(GVI, 13, 24) },
  { t: "Fortell om reisen med to fortider: det som skjedde, og hvordan det var.", f: spalter([["Skjedde", "bla", ["<Llegamos tarde.>", "<Perdimos la maleta.>"]], ["Var slik", "gronn", ["<Hacía mucho calor.>", "<No había nadie.>"]]]) },
  { t: "Spania fikk 96,8 millioner utenlandske gjester i 2025 (INE). Mange lever av turismen, og mange klager på høye husleier og bråk. Begge deler kan være sant samtidig." },
  { t: "Vil du være høflig, spør du med konjunktiv: <¿Le importa que haga una foto?> (gjør det noe at jeg tar et bilde?)" }
], [[replikk(SVI), forst(PVI, 0, 7), LVI], [replikk(SVI), forst(PVI, 0, 12), medArk(TVI), LVI], [av(PVI), replikk(SVI), medArk(TVI), OVI.bygg, LVI], [av(PVI), OVI.bygg, OVI.skriv, medArk(TVI), replikk(SVI)], [OVI.skriv, av(PVI), medArk(TVI), LVI]]);

/* ==================== Skjermliv og nyheter ==================== */
// Chequeado (Argentina) ble grunnlagt i 2010 og er en av de første nettredaksjonene for faktasjekk i verden (chequeado.com).
const GPA = glos(`la pantalla # skjerm # Paso demasiado tiempo delante de la [pantalla]. # Jeg bruker for mye tid foran skjermen.
las redes sociales # sosiale medier # Ha borrado sus [redes sociales]. # Hun har slettet de sosiale mediene sine.
la noticia # nyhet # Esa [noticia] es de hace tres años. # Den nyheten er tre år gammel.
el titular # overskrift # Mucha gente solo lee el [titular]. # Mange leser bare overskriften.
el bulo # falsk nyhet|løgnhistorie # Ese vídeo es un [bulo]. # Den videoen er en løgnhistorie.
la fuente # kilde # ¿Cuál es la [fuente] de esa noticia? # Hva er kilden til den nyheten?
el periodista|la periodista # journalist # La [periodista] llamó a tres testigos. # Journalisten ringte tre vitner.
el periódico|el diario # avis # Mi abuelo compra el [periódico] los domingos. # Bestefaren min kjøper avisa på søndager.
la inteligencia artificial # kunstig intelligens # La [inteligencia artificial] también se equivoca. # Kunstig intelligens tar også feil.
el correo electrónico # e-post # Te mando un [correo electrónico]. # Jeg sender deg en e-post.
la contraseña # passord # No le des tu [contraseña] a nadie. # Ikke gi passordet ditt til noen.
la privacidad # privatliv|personvern # No le importa su [privacidad]. # Han bryr seg ikke om privatlivet sitt.
la imagen # bilde # La [imagen] está hecha con IA. # Bildet er laget med KI.
el enlace|el link # lenke # No abras ese [enlace]. # Ikke åpne den lenka.
el usuario|la usuaria # bruker # La aplicación tiene dos millones de [usuarios]. # Appen har to millioner brukere.
la prueba # bevis # No hay ninguna [prueba] de eso. # Det finnes ikke noe bevis på det.
el acoso # mobbing|trakassering # Denunciaron el [acoso] en el grupo. # De meldte fra om mobbingen i gruppa.
la publicidad # reklame # Este vídeo es [publicidad]. # Denne videoen er reklame.
el seguidor|la seguidora # følger # Perdió mil [seguidores] en un día. # Hun mistet tusen følgere på én dag.
la cuenta # konto|regning # Alguien ha entrado en mi [cuenta]. # Noen har kommet seg inn på kontoen min.
la verdad # sannhet # La [verdad] es más aburrida. # Sannheten er kjedeligere.
el algoritmo # algoritme # El [algoritmo] decide lo que veo. # Algoritmen bestemmer hva jeg ser.
falso|falsa # falsk|usann # La foto es [falsa]. # Bildet er falskt.
fiable # til å stole på|pålitelig # Busca una fuente [fiable]. # Finn en kilde som er til å stole på.
enganchado|enganchada # hekta|avhengig # Está [enganchado] a los videojuegos. # Han er hekta på dataspill.
compartir # dele # Piensa antes de [compartir]. # Tenk før du deler.
comprobar|verificar # sjekke|kontrollere # Hay que [comprobar] la fecha. # Man må sjekke datoen.
borrar|eliminar # slette # Voy a [borrar] la foto. # Jeg skal slette bildet.
descargar|bajar # laste ned # Tarda mucho en [descargar] el archivo. # Det tar lang tid å laste ned filen.
publicar # legge ut|publisere # No [publiques] fotos sin permiso. # Ikke legg ut bilder uten tillatelse.
bloquear # blokkere # Lo voy a [bloquear]. # Jeg skal blokkere ham.
engañar # lure|bedra # Intentan [engañar] a la gente mayor. # De prøver å lure eldre folk.
confiar en # stole på # No puedes [confiar en] todo lo que lees. # Du kan ikke stole på alt du leser.
difundir # spre # No quiero [difundir] rumores. # Jeg vil ikke spre rykter.`);
const SPA = samtaler(`@ En kamerat viser deg en nyhet i en gruppechat.
Bruno: ¡Mira! Van a prohibir los exámenes en toda Europa.
Tú: …
= ¿De dónde has sacado eso? ¿Quién lo dice? | ¡Genial, lo comparto! | Es verdad. Europa es un continente. || Spør etter kilden før du blir glad. <¿De dónde has sacado eso?> = hvor har du det fra?
@ En venninne vil legge ut et bilde av deg.
Irene: Sales genial. ¿La subo?
Tú: …
= Mejor no. Salgo con los ojos cerrados. | Sí, salgo todos los viernes a las ocho con mis amigos. | No, yo bajo, que hay ascensor y es más rápido. || <Sales genial> = du er kjempefin på bildet. <Subir una foto> = legge ut et bilde.
@ Bestemor har fått en rar melding.
Abuela: Me escribe el banco. Dice que necesita mi contraseña.
Tú: …
= Abuela, no contestes. El banco nunca te la pide por mensaje. | Pues dásela, que son muy amables y siempre tienen prisa. | El banco está en el parque, debajo del árbol. || <No contestes> = ikke svar. <Te la pide>: <la> er passordet. En bank ber aldri om det.
@ Læreren spør om oppgaven din.
Profesora: ¿Has usado inteligencia artificial para este texto?
Tú: …
= Sí, para buscar sinónimos. Las ideas y los errores son míos. | No, profesora, yo soy de Oslo y mi madre también. | La inteligencia es muy importante en la vida. || Ærlig og presist: hva brukte du den til? Følg reglene på skolen din.
@ Mateo har prøvd noe nytt.
Mateo: Llevo una semana sin redes sociales.
Tú: …
= ¿Y qué tal? ¿Las echas de menos? | Yo también llevo zapatos, pero los míos son azules. | Una semana tiene siete días. || <Llevar … sin> = ha vært uten i … Du spør videre og viser interesse.
@ Noen har skrevet noe stygt om en i klassen.
Nora: Mira lo que han puesto de Hugo en el grupo.
Tú: …
= Eso no tiene gracia. Voy a escribirle a él, y tú haz una captura. | A ver, a ver, pásamelo y lo mando a otros dos grupos. | Hugo tiene un móvil nuevo, ¿lo has visto? Es azul. || Støtt den det gjelder, og ta vare på bevis (<la captura> = skjermbildet). Snakk så med en voksen.
@ Faren din leser høyt.
Padre: «El chocolate te hace más inteligente, según un estudio».
Tú: …
= ¿Y quién pagó el estudio? | Entonces quiero un examen de chocolate. Sin azúcar, por favor. | Estudio en mi habitación, con la puerta cerrada y sin música. || Hvem som har betalt for en undersøkelse, kan bety noe. <El estudio> = undersøkelsen, <estudio> = jeg studerer.`);
const PPA = spm(`P Koble det digitale ordet og handlingen. | descargar = pasar un archivo a tu móvil / bloquear = no dejar que alguien te escriba / borrar = hacer desaparecer / compartir = enviar a otras personas || <El archivo> = filen.
C Er dette et godt eller dårlig tegn når du vurderer en nyhet? | buena señal: cita dos fuentes ; tiene fecha y autora ; otros medios la publican / mala señal: pide compartirla ya ; no dice quién la escribió ; la web copia el logo de otra || <La señal> = tegnet. En falsk side kan ligne på en ekte avis.
V ¿Qué es un «bulo»? | una noticia falsa | un tipo de pan | un seguidor nuevo | un virus del ordenador || <El bulo> er det vanlige ordet i Spania. Mange sier også <noticia falsa> eller <fake news>.
v <La fuente> har flere betydninger. Hva betyr det i <Cita tus fuentes>? | kildene dine | fontenene dine | skrifttypene dine | fatene dine || Alle fire finnes, men etter <citar> (sitere, oppgi) er det kilder.
v <Estoy enganchada a una serie.> Hva betyr det? | Jeg er hekta på en serie | Jeg spiller i en serie | Jeg er lei av en serie | Jeg hang meg opp i en serie som var dårlig || <Enganchado a> = hekta på.
V ¿Qué frase expresa duda? | No creo que la foto sea real. | La foto es real. | Sé que la foto es real. | Está claro que la foto es real. || <No creo que> + konjunktiv (<sea>) viser tvil.
G Indikativ eller konjunktiv? | Dudo que el vídeo [sea|es|está] auténtico, pero está claro que mucha gente lo [cree|crea|creas]. || Tvil gir konjunktiv (<dudo que … sea>). Det sikre gir indikativ (<está claro que … cree>).
G Indikativ eller konjunktiv? | Es importante que [compruebes|compruebas|comprobar] la fecha. Es verdad que la foto [existe|exista|existir], pero es de otro país. || <Es importante que> + konjunktiv, <es verdad que> + indikativ.
M Trykk på setningen som er en **mening**, ikke et faktum. | El vídeo dura doce segundos. / La cuenta se creó en marzo. / Es la mejor cantante del mundo. / El periódico corrigió el titular. | 2 || «Best i verden» kan ikke sjekkes. Resten kan kontrolleres.
M Trykk på det som kan **kontrolleres**. | Todo el mundo está harto. / La juventud ya no lee. / El museo abrió en 1997. / Es un escándalo. | 2 || Et årstall kan sjekkes. De andre er påstander uten tall eller kilde.
F ¿Qué puedes hacer para comprobar una imagen? | buscar dónde se publicó primero ; mirar las manos y las letras ; ver si otros medios la usan | contar los «me gusta» ; compartirla para preguntar || Mange likes sier ingenting om sannheten, og deler du, sprer du den.
V ¿Para qué sirve Chequeado, una organización argentina fundada en 2010? | para comprobar si una afirmación es cierta | para vender entradas | para jugar al ajedrez en línea | para buscar trabajo || Den regnes som den første faktasjekkeren i Latin-Amerika. <Chequear> = sjekke.
S Una inteligencia artificial puede inventarse un libro que no existe. | V || Den lager tekst som høres riktig ut. Derfor må du kontrollere titler, tall og sitater.
S Una foto verdadera no puede engañar a nadie. | F || Et ekte bilde med feil dato eller feil sted kan lure mange.
G Bytt ut det som gjentas, med pronomen. | —¿Me mandas el enlace? —Sí, ahora [te lo|te la|se lo] mando. —¿Y se lo mandas a Sofía? —Ya [se lo|le lo|te lo] he mandado. || <El enlace> → <lo>. <Le lo> blir alltid <se lo>.
T Skriv nektende imperativ til en venn: «Ikke del den videoen.» Begynn med <No …> | No compartas ese vídeo. / No compartas ese video. / No compartas el vídeo. / No compartas el video. / No compartas este vídeo. || <Compartir> → <no compartas>. I Latin-Amerika skrives <video> uten aksent.
T Skriv bare verbet: <No creo que esta noticia ____ (decir) la verdad.> | diga || <Decir> → <diga>.
T Skriv bare verbet: <Me preocupa que mi hermano pequeño ____ (pasar) tantas horas con el móvil.> | pase || Følelse + <que> gir konjunktiv: <pase>.
V «Si algo es gratis, el producto eres tú.» ¿Qué significa? | Las empresas ganan dinero con tus datos. | Las cosas gratis son de mala calidad. | Te van a regalar algo. | Tienes que pagar después. || Du betaler med oppmerksomhet og opplysninger. <Los datos> = dataene.
V ¿Qué titular es más neutral? | El Ayuntamiento sube el precio del autobús | ¡Nos roban otra vez! | La vergüenza del autobús | ¿Hasta cuándo vamos a pagar? || Det første sier hva som har skjedd, uten følelser.
S «Navegar por internet» es ir en barco. | F || <Navegar> = surfe (og seile).
R Sett sjekken i rekkefølge. | Me llega una noticia increíble. / Miro quién la publica. / Busco la misma noticia en otros medios. / Veo que la foto es de 2014. / No la comparto y aviso a mi amigo. || Først kilden, så andre medier. <Avisar> = si fra.`);
const TPA = tekster(`# El tiburón de la calle Mayor
~ el tiburón = haien · nadar = svømme · compartir = dele · tardar = bruke tid · evidente = tydelig
Hace dos años llovió tanto que la calle Mayor parecía un río. Esa noche, en el grupo de la clase apareció una foto: un tiburón nadaba delante de la farmacia.

En una hora la compartieron cuatrocientas personas. Mi tía cerró las ventanas del tercer piso. Un vecino llamó a la policía. Una radio local habló de «un posible tiburón», y esa palabra, *posible*, no la oyó nadie.

El autor de la foto fui yo. Tardé seis minutos en hacerla y tres días en pedir perdón. Yo pensaba que era un chiste evidente, porque el mar está a doscientos kilómetros.

Desde entonces, cuando veo algo increíble, no pregunto si es verdad. Pregunto quién se está riendo.
V ¿Quién hizo la foto? | la persona que escribe | un vecino | la policía | una radio local || <El autor de la foto fui yo.>
V ¿Por qué pensaba que era un chiste evidente? | Porque la ciudad está lejos del mar. | Porque los tiburones no salen de noche. | Porque no llovía. | Porque la foto era mala. || <El mar está a doscientos kilómetros.>
V ¿Qué problema tuvo la noticia de la radio? | La gente no oyó la palabra «posible». | La radio dijo que era mentira. | Nadie la escuchó. | Salió tres días tarde. || Forbeholdet forsvant da folk hørte det.
V ¿Qué hizo la tía? | Cerró las ventanas. | Fue a la farmacia. | Llamó a la policía. | Compartió un chiste. || I tredje etasje, der ingen hai kan komme.
V ¿Qué ha aprendido el autor? | a pensar en quién está detrás de una noticia | a no reírse nunca más de los demás | a hacer mejores fotos | a no salir con lluvia || <Pregunto quién se está riendo> = hvem står bak, og hva vil de?
S Cuatrocientas personas vieron el tiburón en la calle. | F || De delte bildet. Haien fantes ikke.

# Una semana con un teléfono tonto
~ el cajón = skuffen · encender = slå på · perderse = gå seg bort (også: gå glipp av) · aburrirse = kjede seg · la parada = holdeplassen
**Lunes.** He metido mi móvil en un cajón. El nuevo es de mi padre, de 2006. Hace llamadas. Nada más.

**Martes.** Me he perdido en mi propia ciudad. He preguntado a una señora. Me ha acompañado hasta la parada y me ha contado la vida de su gato.

**Miércoles.** Nadie me ha dicho que la clase empezaba a las diez. Estaba en el grupo. Yo estaba en la puerta.

**Jueves.** En el autobús me he aburrido. A los diez minutos he empezado a escuchar las conversaciones. Recomiendo la línea 12.

**Viernes.** He leído un libro entero. Era corto, no exageremos.

**Sábado.** He encendido el móvil: 312 mensajes. Los he leído todos. Importantes: dos. Uno era de mi abuela y había llegado el lunes.
V ¿Qué puede hacer el teléfono de 2006? | solo llamar | hacer fotos y llamar | buscar direcciones | recibir mensajes de grupo || <Hace llamadas. Nada más.>
V ¿Por qué esperó en la puerta el miércoles? | Porque no sabía el cambio de hora. | Porque llegó demasiado tarde. | Porque había perdido la llave. | Porque esperaba a un amigo. || Beskjeden om klokka ti kom bare i gruppa.
V ¿Qué hace en el autobús? | Escucha a los demás. | Habla con una señora. | Lee un libro entero. | Duerme. || <He empezado a escuchar las conversaciones.>
V ¿Qué sugiere el sábado? | que casi todos los mensajes sobran | que nadie le ha escrito durante la semana | que su abuela está enferma | que necesita otro móvil || To av 312 var viktige. <Sobrar> = være overflødig.
S El experimento fue completamente malo. | F || Det var upraktisk, men det ga også en prat, en bok og gode historier på bussen.
S La persona que escribe es una chica. | N || Teksten røper ikke kjønnet. Alle formene passer for begge.

# Entrevista: «Yo corrijo a las máquinas»
~ entrenar = trene opp · la respuesta = svaret · equivocarse = ta feil · el dato = opplysningen · la seguridad = sikkerheten
Marta Salas, de Montevideo, trabaja para una empresa de inteligencia artificial. Lee respuestas y busca errores.

**¿Qué errores comete la máquina?** Los mismos que mi primo: nunca dice «no lo sé». Cuando le falta un dato, lo inventa, y lo inventa con mucha seguridad.

**¿Un ejemplo?** Le pregunté por una escritora uruguaya. Me dio tres libros. Dos eran de otra persona y el tercero no existía. El título, eso sí, era precioso.

**¿Tus hijos la usan para los deberes?** Claro. La regla en casa es: pueden preguntarle, pero después tienen que explicármelo sin mirar. Si no pueden, no han aprendido nada, solo han copiado más rápido.

**¿Te va a quitar el trabajo?** Quizás. Pero alguien tendrá que decirle que se equivoca.
V ¿En qué trabaja Marta? | Busca errores en las respuestas. | Escribe libros sobre Uruguay. | Da clases a niños. | Vende ordenadores. || <Lee respuestas y busca errores.>
V ¿Qué tiene en común la máquina con el primo? | Nunca admite que no sabe algo. | Es muy lenta. | Lee demasiado. | Es de Montevideo. || <Nunca dice «no lo sé».> <Admitir> = innrømme.
V ¿Qué pasó con el tercer libro? | No existía. | Era de Marta. | Era de otra escritora. | Estaba agotado. || To var skrevet av en annen, og det tredje var funnet på.
V ¿Cuál es la regla en casa? | Explicar la respuesta con sus propias palabras. | No usar nunca la máquina para los deberes. | Copiar más rápido. | Usarla una hora al día. || <Tienen que explicármelo sin mirar.>
S Marta está segura de que va a perder su trabajo. | F || Hun sier <quizás> (kanskje).`);
const OPA = OV(obank(`Hvor har du det fra? | ¿De dónde has sacado eso? = ¿De dónde sacaste eso? = ¿De dónde lo has sacado? = ¿De dónde lo sacaste? | dónde/tienes || <Sacar> = ta ut, få tak i.
Jeg tror ikke det er sant. | No creo que sea verdad. = No creo que eso sea verdad. = No creo que sea cierto. = No pienso que sea verdad. = No creo que sea [verdadero/verdadera]. | es/está || <No creo que> + konjunktiv: <sea>.
Ikke del den! (et bilde, til en venn) | No la compartas. | compartes/le || <La foto> → <la>. Nektende imperativ: pronomenet foran verbet.
Jeg har sjekket kilden. | (Yo) he [comprobado/verificado/revisado/chequeado] la fuente. = (Yo) [comprobé/verifiqué/revisé/chequeé] la fuente. | tengo/fuentes || <Comprobar> = kontrollere, sjekke.
Hun tilbringer for mye tid med mobilen. | (Ella) pasa demasiado tiempo con el móvil. = (Ella) pasa demasiado tiempo con el celular. = (Ella) pasa demasiado tiempo en el móvil. = (Ella) usa demasiado el móvil. | demasiada/hace || <Pasar tiempo> = bruke tid. <Demasiado> retter seg etter <tiempo>.
Noen har kommet seg inn på kontoen min. | Alguien ha entrado en mi cuenta. = Alguien entró en mi cuenta. = Alguien ha entrado a mi cuenta. = Alguien entró a mi cuenta. | nadie/mía || <Entrar en> (Spania), <entrar a> (Latin-Amerika).
Det er viktig at vi snakker om det. | Es importante que hablemos [de eso/de ello/sobre eso/del tema]. = Es importante que lo hablemos. | hablamos/hablar || <Es importante que> + konjunktiv.
Jeg har vært uten mobil i en uke. | Llevo una semana sin móvil. = Llevo una semana sin el móvil. = Llevo una semana sin celular. = He estado una semana sin móvil. = Hace una semana que no tengo móvil. | desde/soy || <Llevar> + tid + <sin>.`));
const LPA = lytt(`No abras el enlace. Repito: no abras el enlace. ¿Lo has abierto? Lo has abierto. | ¿Qué ha hecho la otra persona? | Ha abierto el enlace. | Ha borrado el enlace. | Ha repetido la frase. || Spørsmålet får en stille innrømmelse: <Lo has abierto.>
La foto es auténtica, pero es de otra inundación, de otro país y de otro siglo. | ¿Cuál es el problema de la foto? | No es de donde dicen. | Está hecha con un programa. | No se ve bien. || Bildet er ekte, men sammenhengen er feil. Slik lures mange.
Tengo nueve mil seguidores y el sábado me mudé yo sola con las cajas. | ¿Qué quiere decir? | que los seguidores no son amigos | que la gente la ayudó mucho | que quiere más seguidores || Ni tusen følgere, og ingen til å bære esker.
Mi móvil dice que lo miro cinco horas al día. Lo he mirado otra vez para comprobarlo. | ¿Qué es lo gracioso? | Mira el móvil para ver cuánto lo mira. | El móvil está roto y da la hora mal. | No sabe usar el móvil. || Kontrollen blir enda et minutt foran skjermen.
Último aviso: su paquete no se puede entregar. Pague dos euros en este enlace antes de medianoche. | ¿Qué parece este mensaje? | un engaño | una noticia | una invitación || Hastverk, et lite beløp og en lenke er vanlige tegn på svindel. <El engaño> = lureriet.
El periódico ha corregido la noticia. La corrección está en la página treinta y dos. La noticia estaba en la primera. | ¿Qué critica la persona? | que la corrección casi no se ve | que el periódico nunca corrige | que hay demasiadas páginas || Feilen sto på forsiden, rettelsen på side 32.
Le pedí a la máquina un poema de amor. Mi novia me preguntó quién era «estimado usuario». | ¿Qué descubrió la novia? | que él no escribió el poema | que él tiene otra novia | que el poema era antiguo || <Estimado usuario> = kjære bruker. Han hadde kopiert alt.`);
const BPA = bildeopp("es-portada", `1-2 X titular | Es lo primero que lees de la noticia, en letras grandes. | Det er det første du leser av saken, med store bokstaver. || Overskriften: <el titular>.
1-3 X fecha | Mírala antes de compartir: quizás la noticia sea vieja. | Se på den før du deler: Kanskje saken er gammel. || Datoen: <la fecha>. Gamle saker som deles på nytt, er en vanlig grunn til misforståelser.
2-4 X cabecera | Te dice qué medio publica todo esto. | Det sier hvilket medium som har publisert alt dette. || Avishodet: <la cabecera>, her <El Diario de Puertosol>.
2-4 X pie | Explica qué se ve en la imagen y quién la hizo. | Den forklarer hva man ser på bildet, og hvem som tok det. || Bildeteksten: <el pie de foto>.
3-5 X columna | Esto no es una noticia: es lo que piensa una persona. | Dette er ikke en nyhet: Det er det én person mener. || Spalten er merket <OPINIÓN>. Da kan du være uenig i den, men ikke kalle den falsk.
3-5 X entradilla | En tres líneas te cuenta lo más importante. | På tre linjer forteller den det viktigste. || Ingressen under overskriften: <la entradilla>.
1-2 S El periódico es de un sábado. | V || Datoen sier det: <Sábado, 14 de marzo>.
1-3 S El barrio ha perdido su biblioteca. | F || <El barrio salva su biblioteca>: Den er reddet.
2-4 S Los vecinos han reunido más de diez mil firmas. | V || Ingressen sier 12 000. <La firma> = underskriften.
3-5 S «Leer es un derecho» es un artículo de opinión. | V || Over tittelen står det <OPINIÓN>. Det skiller den fra nyhetene rundt.
1-3 G Overskriften er kort. | El titular [es|está|hay] corto. || <Ser> brukes om hvordan noe er: <es corto>.
2-4 G Bildet er tatt av Marta Ruiz. | La foto es [de|a|con] Marta Ruiz. || <Ser de> forteller hvem noe er av eller tilhører.
2-4 G Naboene har samlet tusenvis av underskrifter. | Los vecinos [han reunido|han reunidos|ha reunido] miles de firmas. || Flere naboer: <han>. Partisippet etter <haber> bøyes aldri: <reunido>.
3-5 G Kommunen kommer ikke til å selge bygningen. | El Ayuntamiento no [venderá|venderán|vendería] el edificio. || <El Ayuntamiento> er entall. <Venderá> er framtid, <vendería> betyr «ville selge».
3-5 O Hvem har skrevet denne artikkelen? | ¿Quién [ha escrito/escribió] este artículo? | has || <Quién> er tredje person entall: <ha escrito>.
4-5 O Bildet viser naboene foran biblioteket. | La [foto/imagen/fotografía] [muestra/enseña] a los vecinos [delante de/enfrente de/frente a] la biblioteca. = En la [foto/imagen/fotografía] se ve a los vecinos [delante de/enfrente de/frente a] la biblioteca. | muestran/detrás || Mennesker som objekt får <a>: <muestra a los vecinos>.
4-5 O Jeg tror ikke at nyheten er falsk. | (Yo) no [creo/pienso] que la noticia sea falsa. = (Yo) no [creo/pienso] que sea falsa la noticia. | es/falso || <No creo que> gir konjunktiv: <sea>.`);
tema("es11-pantallas", "Liv og samfunn", "Skjermliv og nyheter", "📱", "Sosiale medier, falske nyheter og kunstig intelligens: ordene, og hvordan du viser at du tviler.", GPA, par2("comprobar = revisar, chequear, verificar ; fiable = confiable ; engañar = estafar"), () => [
  { t: "Den viktigste setningen på nettet er et spørsmål: <¿De dónde has sacado eso?> Hvor har du det fra?" },
  { t: "Ordene om medier:", f: bordL(GPA, 0, 12) },
  { t: "Det du gjør på nettet:", f: bordL(GPA, 25, 34) },
  { t: "Tvil gir konjunktiv, sikkerhet gir indikativ:", f: spalter([["Sikker", "gronn", ["<Creo que es verdad.>", "<Está claro que es falso.>", "<Sé que existe.>"]], ["I tvil", "oransje", ["<No creo que sea verdad.>", "<Dudo que sea falso.>", "<No parece que exista.>"]]]) },
  { t: "Fire spørsmål før du deler noe:", f: tab([["Spør", "Det betyr"], ["<¿Quién lo dice?>", "Hvem sier det?"], ["<¿Cuándo se publicó?>", "Når ble det lagt ut?"], ["<¿Lo dicen otros medios?>", "Sier andre medier det samme?"], ["<¿Quién gana con esto?>", "Hvem tjener på det?"]]) },
  { t: "En avisside er bygd slik at du raskt ser hva som er hva. Let etter tre ting: <la fecha> (er saken ny?), <el pie de foto> (hva viser bildet egentlig?) og ordet <OPINIÓN> (er det fakta eller en mening?). Avisa er oppdiktet.", f: F.bilde("es-portada", { navn: true }) },
  { t: "Kunstig intelligens (<la inteligencia artificial>, <la IA>) skriver flytende, men den kan finne på kilder. Spør den gjerne om språk, og kontroller alltid fakta et annet sted." }
], [[replikk(SPA), forst(PPA, 0, 6), LPA], [replikk(SPA), forst(PPA, 0, 12), medArk(TPA), LPA], [av(PPA), replikk(SPA), medArk(TPA), OPA.bygg, LPA], [av(PPA), OPA.bygg, OPA.skriv, medArk(TPA), replikk(SPA)], [OPA.skriv, av(PPA), medArk(TPA), LPA]], .55, BPA);

/* ==================== Bo og flytte ==================== */
// Gjennomsnittsalder for å flytte hjemmefra i 2025: Spania 30,2 år, EU 26,3, Finland 21,4 (Eurostat). Rundt seks av ti spanske kommuner har under 1000 innbyggere, og bare ca. 3 % av folket bor der (INE).
const GVV = glos(`la vivienda # bolig # La [vivienda] es muy cara en Madrid. # Bolig er veldig dyrt i Madrid.
el piso|el departamento|el apartamento # leilighet # Comparte [piso] con dos amigas. # Hun deler leilighet med to venninner.
el alquiler # husleie # El [alquiler] sube cada año. # Husleia går opp hvert år.
el dueño|la dueña # eier|huseier # El [dueño] no quiere perros. # Eieren vil ikke ha hunder.
el inquilino|la inquilina # leietaker # El [inquilino] paga el día uno. # Leietakeren betaler den første.
el compañero de piso|la compañera de piso # romkamerat|bofelle # Mi [compañero de piso] no friega nunca. # Han jeg deler leilighet med, vasker aldri opp.
la habitación|el cuarto # rom|soverom # Busco una [habitación] luminosa. # Jeg ser etter et lyst rom.
el barrio # bydel|nabolag # Es un [barrio] tranquilo. # Det er en rolig bydel.
las afueras # utkanten # Vivimos en las [afueras] de la ciudad. # Vi bor i utkanten av byen.
el pueblo # landsby|bygd # En mi [pueblo] hay un solo bar. # I bygda mi er det bare én bar.
el campo # landet|åker # Prefiere vivir en el [campo]. # Hun vil heller bo på landet.
la ciudad # by # La [ciudad] no duerme nunca. # Byen sover aldri.
el ascensor|el elevador # heis # El [ascensor] está roto. # Heisen er i ustand.
la planta|el piso # etasje # Vivo en la última [planta]. # Jeg bor i øverste etasje.
el mueble # møbel # El piso no tiene [muebles]. # Leiligheten har ingen møbler.
la calefacción # oppvarming|sentralvarme # En invierno ponemos la [calefacción]. # Om vinteren setter vi på varmen.
el ruido # bråk|støy # Hay mucho [ruido] por la noche. # Det er mye bråk om natta.
el contrato # kontrakt # Lee el [contrato] antes de firmar. # Les kontrakten før du skriver under.
la fianza|el depósito # depositum # Hay que pagar un mes de [fianza]. # Man må betale en måneds depositum.
los gastos # utgifter # Los [gastos] están incluidos. # Utgiftene er inkludert.
la llave # nøkkel # He perdido la [llave]. # Jeg har mistet nøkkelen.
la mudanza # flytting # La [mudanza] duró dos días. # Flyttingen tok to dager.
el anuncio # annonse # Vi el [anuncio] en internet. # Jeg så annonsen på nettet.
las tareas domésticas # husarbeid # Nos repartimos las [tareas domésticas]. # Vi deler på husarbeidet.
luminoso|luminosa # lys # El salón es muy [luminoso]. # Stua er veldig lys.
acogedor|acogedora # koselig # Es una casa [acogedora]. # Det er et koselig hus.
ruidoso|ruidosa # bråkete # La calle es demasiado [ruidosa]. # Gata er for bråkete.
mudarse # flytte # El mes que viene nos vamos a [mudar]. # Neste måned skal vi flytte.
alquilar|rentar|arrendar # leie|leie ut # Queremos [alquilar] un piso pequeño. # Vi vil leie en liten leilighet.
independizarse # flytte hjemmefra|bli selvstendig # No puede [independizarse] con ese sueldo. # Han kan ikke flytte hjemmefra med den lønna.
compartir # dele # Prefiero [compartir] piso a vivir solo. # Jeg vil heller dele leilighet enn å bo alene.
fregar los platos|lavar los platos # vaske opp # Hoy te toca fregar los [platos]. # I dag er det din tur til å vaske opp.
ahorrar # spare # Estoy [ahorrando] para irme de casa. # Jeg sparer for å flytte hjemmefra.
llevarse bien con # komme godt overens med # Me [llevo bien con] los vecinos. # Jeg kommer godt overens med naboene.`);
const SVV = samtaler(`@ Du ringer om et rom til leie.
Dueña: Sí, la habitación todavía está libre. ¿Quiere saber algo?
Tú: …
= ¿Están incluidos los gastos en el precio? | Sí, yo también estoy libre los martes. | No, ya lo sé todo, gracias. || <Los gastos> = strøm, vann og nett. Det kan bli mye penger.
@ Romkameraten har ikke vasket opp. Igjen.
Compañero: ¿Qué te pasa? Tienes mala cara.
Tú: …
= Hace una semana que los platos están ahí. ¿Los friegas tú hoy? | La cara me la lavo todas las mañanas. | Los platos son blancos. || Si hva det gjelder, og be om noe konkret. <Tener mala cara> = se sliten eller sur ut.
@ Naboen spiller trommer klokka elleve.
Vecino: Perdón, ¿se oye mucho?
Tú: …
= Un poco. ¿Le importaría dejarlo por hoy? Mañana tengo examen. | Muchísimo. Lo oye hasta mi abuela, y está sorda y vive en Chile. | No, yo toco la flauta. || <¿Le importaría …?> = ville du hatt noe imot å …? Høflig og tydelig.
@ Tante vil vite når du skal flytte ut.
Tía: ¿Y tú cuándo te vas a ir de casa?
Tú: …
= En cuanto pueda pagar un alquiler. O sea, calcula unos años. | Me voy a las cinco, que tengo entrenamiento. | Me fui de casa esta mañana para ir al instituto, como siempre. || <Irse de casa> = flytte hjemmefra. <En cuanto pueda> = så snart jeg kan.
@ En fra byen ser ned på bygda.
Chico: ¿Vives en un pueblo? ¿Y qué haces allí?
Tú: …
= Lo mismo que tú, pero sin esperar el ascensor. | Duermo. | Allí, allá y acá. || Et vennlig stikk tilbake. Man trenger ikke forsvare hjemstedet sitt med en liste.
@ Visning. Leiligheten er mørk og bittesmå.
Agente: Es un piso muy acogedor, con mucho carácter.
Tú: …
= Ya veo. ¿Y las ventanas? | Sí, yo también tengo mucho carácter. | Me llevo bien con mi carácter. || Meglerspråk: <acogedor> betyr ofte lite, og <con carácter> gammelt. Spør etter det du ikke ser.
@ Mateo vurderer å flytte ut til onkelen på landet.
Mateo: En el campo no hay cines ni metro, pero se ven las estrellas.
Tú: …
= Podrías probar un verano antes de decidir. | Las estrellas están muy lejos del metro. | Claro, el cine también tiene estrellas famosas. || Kondisjonalis gjør rådet mykt: <podrías probar> = du kunne prøve.`);
const PVV = spm(`P Koble stedet og det du gjør der. | la cocina = preparar la cena / el trastero = guardar cosas viejas / el balcón = tomar el sol / la entrada = quitarse los zapatos || <El trastero> = boden. <Quitarse los zapatos> gjør man sjelden i Spania.
C ¿Ciudad o pueblo? Sorter det som folk ofte sier. | ciudad: Hay metro. ; No conozco a mis vecinos. ; Hay ruido toda la noche. / pueblo: Todos saben mi nombre. ; El autobús pasa dos veces al día. ; Se ven las estrellas. || Dette er vanlige beskrivelser, ikke regler.
V ¿Cómo se llama un piso en México o Argentina? | un departamento | un compartimento | una planta | un suelo || <Piso> i Spania, <departamento> i Mexico og Argentina, <apartamento> i Colombia og flere andre land.
v I en annonse står det <2ª planta sin ascensor>. Hva betyr det? | to etasjer opp, uten heis | to planter, men ingen heis | to leiligheter uten heis | på bakkeplan, rett ved heisen || <La planta> er etasje her. Bakkeplan heter <la planta baja> og telles ikke med, så <la 2ª planta> er det vi kaller tredje etasje.
v <Me llevo fatal con mi compañero de piso.> Hva betyr det? | Vi kommer dårlig overens | Jeg flytter ut med ham | Jeg tar med meg ting | Han har det dårlig || <Llevarse bien/mal/fatal con alguien> = komme godt, dårlig, elendig overens med noen.
V ¿Qué frase está en un contrato de alquiler? | El inquilino pagará antes del día cinco. | Me encanta tu sofá. | ¿Quién ha comido mi yogur? | Se busca gato. || <El inquilino> = leietakeren. Kontrakter bruker ofte framtid.
V ¿Qué significa «se busca compañera de piso tranquila»? | Quieren una persona que no haga ruido. | Buscan un piso en una calle tranquila. | La compañera está buscando un piso. | Quieren comprar un piso. || Adjektivet <tranquila> hører til <compañera>.
G Fyll ut. | El piso [está|es|hay] en las afueras, [es|está|hay] bastante luminoso y no [hay|está|es] ascensor. || Sted: <está>. Egenskap: <es>. Det finnes: <hay>.
G Fyll ut med betingelse. | Si [encuentro|encontraré|encontraría] trabajo, me [mudaré|mudo ayer|mudé] a Valencia. || <Si> + presens, så framtid.
G Finnes det, eller er det et ønske? | Tengo una habitación que [da|dé|dar] al patio, pero busco una que [tenga|tiene|tener] más luz. || Rommet du har, er kjent: indikativ. Rommet du ser etter, vet du ikke om finnes: konjunktiv.
M Trykk på det som **ikke** er et argument for å bo på bygda. | El alquiler es más barato. / Los niños juegan en la calle. / El médico viene solo los jueves. / Hay menos ruido. | 2 || Lege bare på torsdager er en ulempe.
F ¿Qué gastos tiene una persona que vive sola? | el alquiler ; la luz y el agua ; la comida | la propina del profesor ; el sueldo || <La luz> = lyset, og i dagligtale strømregningen.
S En España, los jóvenes se van de casa, de media, más tarde que en la Unión Europea. | V || I 2025 var snittet 30,2 år i Spania og 26,3 i EU (Eurostat). Høye husleier og lave lønninger er mye av grunnen.
S En España vive más gente en los pueblos pequeños que en las ciudades. | F || Rundt seks av ti kommuner har under 1000 innbyggere, men bare omtrent 3 % av folket bor der.
v Hva er <la España vaciada>? | områder folk har flyttet fra | et øde fjell ved Madrid | leiligheter som står tomme i byen | et museum uten gjester || <Vaciada> = tømt. Uttrykket handler om innlandsområder som mister innbyggere, skoler og busser.
T Skriv bare verbet: <Busco un piso que ____ (estar) cerca del metro.> | esté || Du vet ikke om leiligheten finnes: konjunktiv, <esté>.
T Skriv bare verbet: <La dueña no permite que los inquilinos ____ (fumar) en el balcón.> | fumen || <No permitir que> + konjunktiv: <fumen>.
T Skriv med <llevar>: «Vi har bodd her i ti år.» | Llevamos diez años viviendo aquí. / Llevamos diez años aquí. / Nosotros llevamos diez años viviendo aquí. / Llevamos viviendo aquí diez años. / Llevamos aquí diez años. || <Llevar> + tid + gerundio.
V «En casa de mis padres el frigorífico se llena solo.» ¿Qué quiere decir? | que antes no veía el trabajo de sus padres | que sus padres tienen un frigorífico moderno | que no le gusta comer | que siempre hay demasiada comida || Ironi: Noen har fylt det. Det oppdager man når man flytter ut.
S «Echar la casa por la ventana» significa gastar mucho dinero en una celebración. | V || Rett oversatt: kaste huset ut av vinduet. Brukes om en fest der man ikke sparer på noe.
R Sett flyttingen i rekkefølge. | Leo los anuncios. / Visito el piso. / Firmo el contrato. / Hago la mudanza. / Invito a los amigos a cenar en el suelo. || <Firmar> = skrive under. Møblene kommer senere.`);
const TVV = tekster(`# Se busca persona normal
~ el baño = badet · fregar los platos = ta oppvasken · tardar = bruke tid · regar = vanne · aunque seamos tres = selv om vi er tre
**SE ALQUILA HABITACIÓN.** Barrio de Ruzafa, Valencia. Cuarta planta sin ascensor (las piernas lo agradecen). 340 euros al mes, agua y wifi incluidos, luz aparte. Libre desde el uno de septiembre.

**Quiénes somos:** Pau, que estudia Enfermería y cocina para doce aunque seamos tres, y Clara, que trabaja de noche y duerme de día. También hay una planta. No la riegues: ya la regamos los dos, por eso está así.

**A quién buscamos:** una persona que friegue sus platos el mismo día, que no tarde una hora en el baño y que sepa abrir la puerta sin despertar a Clara. No hace falta que seas simpático. Con «normal» nos vale.

**Cómo contactar:** escríbenos y cuéntanos qué desayunas. Nos parece más útil que tu edad.
V ¿Qué **no** está incluido en el precio? | la electricidad | internet | el agua | nada || <Luz aparte> = strøm kommer i tillegg.
V ¿Por qué no hay que hacer ruido de día? | Porque Clara duerme. | Porque Pau estudia en el salón. | Porque los vecinos se quejan. | Porque hay un bebé. || Hun arbeider om natta og sover om dagen.
V ¿Cómo está probablemente la planta? | Tiene demasiada agua. | No tiene agua. | Está en la cuarta planta del edificio. | Está muy bonita. || Begge vanner den, «derfor er den slik». Det er ordspill: <la planta> er både plante og etasje.
F ¿Qué piden a la nueva persona? | que friegue cada día ; que no haga ruido ; que no tarde mucho en el baño | que riegue la planta ; que cocine para doce || Konjunktiv i alle ønskene: <que friegue, que no tarde, que sepa>.
V ¿Qué quieren saber en el primer mensaje? | qué desayuna la persona | cuántos años tiene | dónde trabaja | si es simpática || <Cuéntanos qué desayunas.>
S Hay que subir muchas escaleras. | V || <Cuarta planta sin ascensor>: fire etasjer opp uten heis.

# El autobús de los jueves
~ la aldea = grenda · el maestro = læreren · cerrar = stenge · quedar = være igjen · hacer las cuentas = regne ut
En la aldea de mis abuelos viven treinta y una personas en invierno. El autobús pasa los jueves. Si lo pierdes, tienes una semana para pensar en tu error.

Mi madre se fue a los dieciocho años, como todos. La escuela cerró al año siguiente porque quedaban tres alumnos y dos eran hermanos. Ahora es un bar, y el maestro, que ya está jubilado, toma café donde estaba su mesa.

El año pasado llegó una pareja de Bilbao con un bebé y dos ordenadores. Trabajan por internet. La primera noche, los vecinos les llevaron tanta comida que no pudieron cerrar el frigorífico.

Ahora son treinta y cuatro. Mi abuelo ha hecho las cuentas: «Si vienen otras tres familias, el autobús pasará también los lunes».
V ¿Con qué frecuencia pasa el autobús? | una vez a la semana | todos los días excepto el jueves | dos veces al día | una vez al mes || <Los jueves> = hver torsdag.
V ¿Por qué cerró la escuela? | Porque casi no había alumnos. | Porque el maestro se puso enfermo. | Porque era muy vieja. | Porque hicieron un bar. || Det var tre elever igjen.
V ¿De qué trabaja la pareja de Bilbao? | No se sabe, pero lo hace por internet. | Los dos trabajan en el bar del pueblo. | Son maestros. | Conducen el autobús. || Teksten sier bare at de arbeider på nettet.
A ¿Cuántas personas viven ahora en la aldea? Skriv tallet. | 34 | personas || Tre nye: paret og babyen. 31 + 3 = 34.
V ¿Qué sentimiento tiene el abuelo al final? | esperanza | vergüenza | rabia | miedo || Han regner på om bussen kan komme oftere. <La esperanza> = håpet.
S Los vecinos recibieron mal a la pareja. | F || De kom med så mye mat at kjøleskapet ikke lot seg lukke.

# Treinta coma dos
~ la media = gjennomsnittet · el sueldo = lønna · no es que no quiera = det er ikke det at jeg ikke vil · exagerar = overdrive · la sábana = lakenet
Según Eurostat, los jóvenes españoles se van de casa, de media, con 30,2 años. En la Unión Europea la media es de 26,3.
+ País (2025) ; Edad media
+ España ; 30,2
+ Unión Europea ; 26,3
+ Dinamarca ; 21,8
+ Finlandia ; 21,4

Mi primo Álvaro tiene veintinueve años, dos títulos y una cama de noventa centímetros con sábanas de dinosaurios. «No es que no quiera irme», explica. «Es que un piso cuesta casi todo mi sueldo».

Mi amiga finlandesa se fue a los diecinueve. Tiene ayudas para estudiantes y una cocina compartida. También cena sola cuatro días a la semana.

Mi tía lo resume así: «En el norte tienen casa; aquí tenemos croquetas». Exagera. Pero ha puesto croquetas para llevar en la mochila de Álvaro, que solo iba al cine.
V ¿Por qué sigue Álvaro en casa de sus padres? | por el precio de la vivienda | porque no ha terminado los estudios | porque no quiere irse | por las croquetas || <Un piso cuesta casi todo mi sueldo.>
V ¿Qué desventaja menciona el texto de irse pronto? | la soledad | el frío | el ruido | la falta de ayudas || Venninnen spiser alene fire dager i uka. <La soledad> = ensomheten.
V ¿Qué país tiene la media más baja de la tabla? | Finlandia | Dinamarca | España | Todos igual || 21,4 år.
S La diferencia entre España y la media europea es de casi cuatro años. | V || 30,2 − 26,3 = 3,9.
V ¿Qué muestra la última frase? | El cariño de la familia es un poco exagerado. | Álvaro se va a mudar ese mismo día. | La tía no sabe cocinar. | El cine está lejos. || Han skulle bare på kino, men fikk matpakke. <El cariño> = omsorgen, kjærligheten.`);
const OVV = OV(obank(`Jeg vil flytte hjemmefra. | (Yo) quiero irme de casa. = (Yo) me quiero ir de casa. = (Yo) quiero independizarme. = (Yo) me quiero independizar. = (Yo) quiero marcharme de casa. | mover/mi || <Irse de casa> eller <independizarse>.
Er strømmen inkludert? | ¿Está incluida la luz? = ¿Está incluida la electricidad? = ¿La luz está incluida? = ¿La electricidad está incluida? = ¿Está la luz incluida? | es/incluido || <La luz> er hunkjønn: <incluida>.
Jeg ser etter et rom som er lyst. | Busco [una habitación/un cuarto] que sea [luminosa/luminoso]. = Estoy buscando [una habitación/un cuarto] que sea [luminosa/luminoso]. = Busco una habitación que tenga (mucha) luz. | es/está || Du vet ikke om det finnes: konjunktiv, <sea>.
Jeg kommer godt overens med naboene. | Me llevo bien con los vecinos. = Me llevo bien con mis vecinos. = Me llevo muy bien con los vecinos. | soy/a || <Llevarse bien con>.
Hvem sin tur er det til å vaske opp? | ¿A quién le toca [fregar/lavar] los platos? = ¿A quién le toca fregar? | quien/es || <Me toca a mí> = det er min tur. Derfor <¿a quién le toca?>.
Hun har bodd i Lima i tre år. | (Ella) lleva tres años viviendo en Lima. = (Ella) lleva tres años en Lima. = Hace tres años que (ella) vive en Lima. = (Ella) vive en Lima desde hace tres años. = (Ella) ha vivido en Lima durante tres años. | es/por || <Llevar> + tid + gerundio.
Hvis husleia går opp, må vi flytte. | Si sube el alquiler, tendremos que mudarnos. = Si el alquiler sube, tendremos que mudarnos. = Si sube el alquiler, tenemos que mudarnos. = Si el alquiler sube, tenemos que mudarnos. = Si sube el alquiler, nos tendremos que mudar. = Si el alquiler sube, nos tendremos que mudar. | subirá/moverse || <Si> + presens.
Jeg vil heller bo på landet enn i byen. | Prefiero vivir en el campo a vivir en la ciudad. = Prefiero vivir en el campo que en la ciudad. = Prefiero vivir en el campo antes que en la ciudad. = Prefiero el campo a la ciudad. = Preferiría vivir en el campo que en la ciudad. | más/país || <El campo> = landet (ikke <el país>). <Preferir … a …> er mest formelt.`));
const LVV = lytt(`Es un piso precioso, muy céntrico. ¿El tren? Ah, sí, pasa cada diez minutos. Te acostumbras. | ¿Qué problema tiene el piso? | el ruido | la distancia al centro | el precio || Selgeren nevner toget så fort som mulig. <Te acostumbras> = du blir vant til det.
Mamá, ¿cómo se pone la lavadora? No, no la verde, la otra… Mamá, todo es rosa. | ¿Qué ha pasado? | La ropa ha cambiado de color. | La lavadora es de color verde. | Ha comprado ropa rosa. || <Poner la lavadora> = sette på en vask. Noe rødt må ha vært med.
Somos cuatro, el baño es uno y el lunes todos entramos a las ocho. | ¿Qué va a pasar el lunes? | Habrá cola para el baño. | Nadie irá a trabajar. | Comprarán otro piso. || Fire personer, ett bad og samme tid.
Vendimos la casa del pueblo en 2003. Cada verano paso por delante, despacio, como si fuera a otro sitio. | ¿Qué siente la persona? | nostalgia | miedo | orgullo || <Como si fuera a otro sitio> = som om personen skulle et annet sted. Huset er fortsatt viktig.
La habitación tiene cama, mesa y silla. Si quieres ventana, son cincuenta euros más. | ¿Qué tiene la habitación barata? | No tiene ventana. | No tiene mesa ni silla. | Tiene vistas. || Vindu koster ekstra. Da har det rimeligste rommet ikke noe.
En el pueblo nadie llama a la puerta. Entran, dicen «¿hay café?» y se sientan. Cuando me mudé a la ciudad, pensé que mis vecinos estaban muertos. | ¿Cómo son los vecinos de la ciudad? | más fríos | más ruidosos | más viejos || Overdrivelse: Ingen kom innom, så det virket dødt.
Me fui de casa el sábado. El domingo volví a comer. El lunes, a por una sartén. | ¿Se ha independizado del todo? | No, no exactamente. | Sí, completamente. | No, porque no tiene trabajo. || Han eller hun kom tilbake to dager på rad. <La sartén> = stekepanna.`);
const IBV = ibilde("es-casa", `cocina | Aquí discutimos sobre quién friega los platos. | Her krangler vi om hvem som skal vaske opp. || Oppvasken tar man på kjøkkenet: <la cocina>.
dormitorio | Mi cuarto no tiene calefacción, así que duermo con gorro. | Rommet mitt har ikke varme, så jeg sover med lue. || <El dormitorio> = soverommet, der man sover.
bano | Mi hermana lleva una hora aquí y yo llego tarde. | Søsteren min har vært her i en time, og jeg kommer for sent. || Det er badet som blir opptatt: <el baño>.
salon | Por la noche vemos una serie en el sofá. | Om kvelden ser vi en serie i sofaen. || Sofaen står i stua: <el salón>.
garaje | Las cajas de la mudanza siguen al lado del coche. | Flytteeskene står fortsatt ved siden av bilen. || Bilen står i garasjen: <el garaje>.
jardin | La dueña nos deja plantar tomates. | Eieren lar oss plante tomater. || Tomater planter man i hagen: <el jardín>.
escalera | No hay ascensor: subo por aquí con la compra. | Det er ingen heis: jeg går opp her med handleposene. || Uten heis blir det trappa: <la escalera>.`, true);
const BVV = bildeopp("es-piso", `1-2 X buzon | Aquí dejan las cartas y las facturas. | Her legger de brevene og regningene. || Brev havner i postkassen: <el buzón>.
1-3 X lavadora | Hoy me toca a mí meter aquí la ropa sucia. | I dag er det min tur til å legge skittentøyet inn her. || Skittentøy hører til i vaskemaskinen: <la lavadora>.
1-3 X habitacion | Cierro la puerta, abro el portátil y estudio un rato. | Jeg lukker døra, åpner PC-en og leser litt. || Døra lukker man på sitt eget rom: <la habitación>. Der står også pulten.
2-4 X salon | Dos compañeros charlan aquí en el sofá. | To i kollektivet prater her i sofaen. || Sofaen står i stua: <el salón>.
3-5 X terraza | Uno ha salido a tomar el aire entre las flores. | En av dem har gått ut for å få luft mellom blomstene. || Blomstene henger på rekkverket ute på terrassen: <la terraza>.
3-5 X cocina | Huele tan bien que pronto van a venir todos. | Det lukter så godt at alle snart kommer. || Gryta damper på kjøkkenet: <la cocina>.
1-2 S Hay una bicicleta cerca de la escalera. | V || Sykkelen står nederst, rett ved trappa: <la escalera>.
1-3 S El salón está encima de la cocina. | F || Stua og kjøkkenet ligger i samme etasje, ved siden av hverandre: <al lado de>. <Encima de> = oppå, over.
2-4 S Las habitaciones están arriba y los buzones están abajo. | V || <Arriba> = oppe, <abajo> = nede.
3-5 S La lavadora está en el baño. | F || Den står på kjøkkenet, ved siden av komfyren. I Spania er det helt vanlig.
1-3 G Vaskemaskinen står på kjøkkenet. | La lavadora está [en|a|de] la cocina. || Sted med <estar>: <en>. <En> dekker både «i» og «på».
2-4 G Hun øver på gitar på rommet sitt. | Está [tocando|tocado|toca] la guitarra en su habitación. || <Estar> + <-ando>: Hun holder på med det akkurat nå.
2-4 G Øverst i huset er det to rom. | Arriba [hay|está|están] dos habitaciones. || <Hay> forteller at noe finnes. <Está> og <están> sier hvor noe bestemt er.
3-5 G Postkassene henger nede, ved siden av døra. | Los buzones están abajo, [al lado de|encima de|dentro de] la puerta. || <Al lado de> = ved siden av, <encima de> = over, <dentro de> = inni.
3-5 O Det står en sykkel ved siden av døra. | Hay una [bicicleta/bici] [al lado de/junto a] la puerta. = [Al lado de/Junto a] la puerta hay una [bicicleta/bici]. | está || <Hay> + <una>: du nevner sykkelen for første gang.
4-5 O To av dem prater i sofaen. | Dos de ellos [charlan/hablan/conversan/están charlando/están hablando/están conversando] en el sofá. = En el sofá [charlan/hablan/conversan] dos de ellos. | la/charla || <Dos de ellos> er flertall: <charlan>.
4-5 O Jenta som spiller gitar, leier et lyst rom. | La [chica/muchacha] que [toca/está tocando] la guitarra [alquila/renta/arrienda] [una habitación luminosa/un cuarto luminoso/una habitación con luz/una habitación con mucha luz]. | luminoso/quien || <Habitación> er hunkjønn: <luminosa>.`);
tema("es11-vivienda", "Liv og samfunn", "Bo og flytte", "🔑", "By eller bygd, rom til leie og romkamerater, og hvorfor så mange spanjoler flytter hjemmefra sent.", GVV, par2("piso = apartamento, departamento ; fianza = depósito ; gastos = costes, costos"), () => [
  { t: "Ordet for leilighet og for å leie skifter fra land til land. Alle er riktige:", f: spalter([["Spania", "bla", ["<piso> (leilighet)", "<alquilar> (leie)"]], ["Mexico", "gronn", ["<departamento>", "<rentar>"]], ["Argentina", "oransje", ["<departamento>", "<alquilar>"]], ["Colombia", "lilla", ["<apartamento>", "<arrendar>"]]]) },
  { t: "Ordene om bolig:", f: bordL(GVV, 0, 12) },
  { t: "Ord til kontrakten og kollektivet:", f: bordL(GVV, 14, 24) },
  { t: "I <un piso compartido> leier du ditt eget rom, <la habitación>, og deler resten: <Compartimos la cocina, el salón y la terraza.> Vaskemaskinen på kjøkkenet er vanlig i Spania.", f: F.bilde("es-piso", { navn: true }) },
  { t: "Har du rommet, bruker du indikativ. Leter du etter et du ikke vet om finnes, bruker du konjunktiv:", f: spalter([["Jeg har", "gronn", ["<una habitación que **tiene** balcón>"]], ["Jeg leter", "oransje", ["<una habitación que **tenga** balcón>"]]]) },
  { t: "I Spania flytter unge i snitt ut når de er 30,2 år, i EU 26,3 (Eurostat, 2025). I Norden skjer det mye tidligere. Husleie, lønn og studiestøtte forklarer mer enn kulturen gjør." },
  { t: "Be om ting uten å krangle: <¿Te importaría bajar la música?> eller <¿A quién le toca fregar?>" }
], [[replikk(SVV), forst(PVV, 0, 7), IBV, LVV], [replikk(SVV), forst(PVV, 0, 12), medArk(TVV), LVV, IBV], [av(PVV), replikk(SVV), medArk(TVV), OVV.bygg, LVV], [av(PVV), OVV.bygg, OVV.skriv, medArk(TVV), replikk(SVV)], [OVV.skriv, av(PVV), medArk(TVV), LVV]], .55, BVV);
}
