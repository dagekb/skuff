/* Skolen: spansk, VG1. Den spansktalende verden, film og kunst. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-11.js. */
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

/* ==================== Film og serier ==================== */
// Filmene er ekte, og bare tittel, år, opphav og kort handling er med. La historia oficial (Luis Puenzo, 1985, Oscar 1986), El secreto de sus ojos (Juan José Campanella, 2009, Oscar 2010), Una mujer fantástica (Sebastián Lelio, 2017, Oscar 2018), Roma (Alfonso Cuarón, 2018, Oscar 2019), Mar adentro (Alejandro Amenábar, 2004, Oscar 2005), Campeones (Javier Fesser, 2018, Goya 2019), Alcarràs (Carla Simón, 2022, Gullbjørnen), También la lluvia (Icíar Bollaín, 2010), Ixcanul (Jayro Bustamante, 2015). Festivalen i San Sebastián begynte i 1953. Filmene og seriene i tekstene er oppdiktet.
const GCN = glos(`la película # film # La [película] dura tres horas. # Filmen varer i tre timer.
la serie # serie # He visto la [serie] en dos días. # Jeg har sett serien på to dager.
el capítulo|el episodio # episode|kapittel # El último [capítulo] es malísimo. # Den siste episoden er elendig.
la temporada # sesong # La segunda [temporada] sale en mayo. # Den andre sesongen kommer i mai.
el director|la directora # regissør # La [directora] tiene solo treinta años. # Regissøren er bare tretti år.
el guion # manus # El [guion] está lleno de humor. # Manuset er fullt av humor.
el actor|la actriz # skuespiller # La [actriz] no había trabajado nunca en el cine. # Skuespilleren hadde aldri jobbet med film.
el personaje # rollefigur|figur # Mi [personaje] favorito muere pronto. # Favorittfiguren min dør tidlig.
el protagonista|la protagonista # hovedperson # El [protagonista] guarda un secreto. # Hovedpersonen har en hemmelighet.
el papel # rolle # Hace el [papel] de médica. # Hun spiller rollen som lege.
la escena # scene # Hay una [escena] sin diálogo. # Det er en scene uten dialog.
la trama|el argumento # handling # La [trama] es bastante complicada. # Handlingen er ganske komplisert.
el final # slutt # No me cuentes el [final]. # Ikke fortell meg slutten.
la banda sonora # filmmusikk # La [banda sonora] es lo mejor. # Filmmusikken er det beste.
los subtítulos # undertekster|teksting # La vi con [subtítulos] en español. # Jeg så den med spanske undertekster.
el documental # dokumentar # Es un [documental] sobre abejas. # Det er en dokumentar om bier.
la comedia # komedie # Prefiero una [comedia]. # Jeg vil heller se en komedie.
el suspense|el suspenso # spenning # El director crea mucho [suspense]. # Regissøren skaper mye spenning.
la pantalla # lerret|skjerm # La [pantalla] es enorme. # Lerretet er enormt.
el público # publikum # El [público] aplaudió diez minutos. # Publikum klappet i ti minutter.
el premio # pris # Ganó un [premio] en San Sebastián. # Den vant en pris i San Sebastián.
la crítica # kritikk|anmeldelse # La [crítica] fue muy dura. # Kritikken var svært hard.
el estreno # premiere # El [estreno] es el viernes. # Premieren er på fredag.
emocionante # rørende|spennende # El final es muy [emocionante]. # Slutten er veldig rørende.
entretenido|entretenida # underholdende # Es ligera y [entretenida]. # Den er lett og underholdende.
lento|lenta # langsom|treg # Me pareció demasiado [lenta]. # Jeg syntes den var for treg.
previsible # forutsigbar # El guion es [previsible]. # Manuset er forutsigbart.
basado en|basada en # basert på # Está [basada en] hechos reales. # Den er basert på virkelige hendelser.
rodar # filme|spille inn # La [rodaron] en Bolivia. # De spilte den inn i Bolivia.
tratar de # handle om # ¿De qué [trata] la película? # Hva handler filmen om?
recomendar # anbefale # Te la [recomiendo]. # Jeg anbefaler deg den.
aburrirse # kjede seg # Me [aburrí] a los diez minutos. # Jeg kjedet meg etter ti minutter.`);
const FILM = PAR(parbank(`La historia oficial (Argentina, 1985) = en lærer aner at den adopterte dattera kan være barn av en som forsvant under diktaturet || Den første latinamerikanske filmen som vant Oscar for beste fremmedspråklige film.
El secreto de sus ojos (Argentina, 2009) = en pensjonert rettsfunksjonær skriver en roman om en gammel drapssak || Regi: Juan José Campanella. Oscar i 2010.
Una mujer fantástica (Chile, 2017) = en transkvinne mister kjæresten og må kjempe for retten til å sørge || Regi: Sebastián Lelio. Oscar i 2018.
Roma (México, 2018) = hushjelpen Cleo og familien hun jobber for, tidlig på 1970-tallet || Regi: Alfonso Cuarón. Svart-hvitt, på spansk og mixtekisk.
Mar adentro (España, 2004) = en lam mann krever retten til å bestemme over sin egen død || Regi: Alejandro Amenábar. Bygger på livet til Ramón Sampedro.
Campeones (España, 2018) = en trener blir dømt til å lede et basketlag der spillerne har utviklingshemning || Regi: Javier Fesser. Vant Goya for beste film.
Alcarràs (España, 2022) = en familie høster fersken for siste gang før jorda skal brukes til noe annet || Regi: Carla Simón. På katalansk. Gullbjørnen i Berlin.
También la lluvia (España, 2010) = et filmteam lager film om Columbus mens innbyggerne i Cochabamba kjemper om vannet || Regi: Icíar Bollaín. Handlingen er lagt til Bolivia i 2000.
Ixcanul (Guatemala, 2015) = ei ung mayajente bor ved en vulkan og skal giftes bort || Regi: Jayro Bustamante. På kaqchikel. Tittelen betyr vulkan.`), { par: "Koble filmen og handlingen.", a: "Hvilken film er dette?", b: "Hva handler filmen om?" }, "ab", "Landet og årstallet kan hjelpe deg.");
const OPI = GR(gruppebank(`positiva | Me enganchó desde el principio. ; No le sobra ni un minuto. ; El final me dejó sin palabras. ; Está muy bien contada. ; Merece la pena. || <Enganchar> = hekte på, fange. <Merecer la pena> = være verdt det.
negativa | Se me hizo larguísima. ; No hay quien se la crea. ; Le sobran dos horas. ; El guion hace agua. ; Me dejó frío. || <Hacer agua> = lekke, altså ikke henge sammen. <No hay quien se la crea> = ingen tror på den. <Dejar frío> = ikke gjøre inntrykk.
neutral | Dura noventa minutos. ; Se rodó en Galicia. ; Está basada en una novela. ; Tiene tres temporadas. ; Se estrenó en octubre. || Fakta som alle kan sjekke.`), { sorter: "Hva slags setning er det? Sorter.", hvilke: "¿Qué frases son una opinión **#**?" }, "Kan påstanden sjekkes? Da er den nøytral.");
const PCN = spm(`v Hva heter den viktigste spanske filmprisen? | <Premio Goya> | <Premio Cervantes> | <Premio Picasso> | <Premio Dalí> || Prisen er en byste av maleren Goya, i bronse. <El Premio Cervantes> går til forfattere.
v I hvilken spansk by har det vært filmfestival hvert år siden 1953? | San Sebastián | Toledo | Granada | Salamanca || Hovedprisen er et gullskjell: <la Concha de Oro>.
v Hva handler <La historia oficial> om? | en familie og sannheten etter diktaturet i Argentina | fotball-VM i 1978 | en journalist som avslører juks i et presidentvalg | en lærer i Patagonia || Under diktaturet (1976–1983) ble barn av fanger gitt bort til andre familier. <Las Abuelas de Plaza de Mayo> leter ennå.
v Hvorfor er <Alcarràs> ikke på spansk? | Den er på katalansk, som familien snakker | Den er dubbet til italiensk | Den er en stumfilm uten et eneste ord | Regissøren er fransk || Carla Simón brukte folk fra området, ikke kjente skuespillere.
v <También la lluvia> har en film i filmen. Hvilken sammenheng vil den vise? | Urfolk blir utnyttet både før og nå | Columbus var den første som filmet i Bolivia | Regn er bra | Filmfolk er alltid rike || Skuespillerne spiller urfolk på 1500-tallet, og demonstrerer samtidig mot at vannet blir for dyrt.
v Hva betyr det at en film er <doblada>? | Stemmene er byttet ut med et annet språk | Den er dobbelt så lang som vanlige filmer | Den har to slutter | Den er tekstet || <Doblar> = dubbe. Mange i Spania er vant til dubbede filmer. <Subtitulada> = tekstet.
v Hva betyr <VOSE> på en spansk kinoplakat? | originalspråk med spansk tekst | dubbet til spansk | ikke for barn | vises bare søndag || <Versión original subtitulada en español.>
V ¿Qué significa «¡Spoiler!» en español más tradicional? | destripe | desastre | estreno | papel || <Destripar una película> = røpe slutten. Mange sier bare <spoiler>.
V «No creo que la protagonista sea mala, creo que está sola.» ¿Qué hace esta persona? | interpreta al personaje | cuenta el final de la película | critica a la actriz | resume la trama || Hun forklarer hvorfor figuren handler slik. Legg merke til <no creo que sea> og <creo que está>.
V ¿Qué frase da una opinión con un argumento? | Me gustó porque los diálogos parecen reales. | Me gustó mucho. | Dura dos horas y cuarto. | La vi el martes. || <Porque> gir grunnen. Uten den er det bare en reaksjon.
V «La película va de dos hermanos.» ¿Qué significa «va de»? | trata de | viaja con | pertenece a | termina con || <Ir de> og <tratar de> = handle om. <Ir de> er mer muntlig.
V «Me he tragado tres temporadas en una semana.» ¿Qué ha hecho? | ver muchos capítulos seguidos | comer mucho delante de la tele | dejar la serie | perder el mando || <Tragarse> = sluke.
V ¿Cómo se pregunta por el tema de una serie? | ¿De qué trata? | ¿De quién es? | ¿Dónde trata? | ¿Cuánto trata? || <Tratar de> → <¿De qué trata?>
V «Me sorprende que le hayan dado un premio.» ¿Qué piensa la persona? | que quizás no lo merecía | que es la mejor película | que no hay premios | que la película es corta || «Det overrasker meg at de har gitt den en pris.» <Me sorprende que> + konjunktiv. Overraskelsen tyder på tvil.
C Hvor hører ordet hjemme? | antes del estreno: escribir el guion ; rodar ; elegir a los actores / después del estreno: leer las críticas ; ganar premios || <El estreno> = premieren.
P Koble sjanger og beskrivelse. | la comedia = te ríes / el terror = pasas miedo / el documental = aprendes algo real / el musical = los personajes cantan || <Pasar miedo> = være redd.
P Koble yrket og jobben. | la directora = decide cómo se rueda / el guionista = escribe los diálogos / la actriz = hace un papel / el montador = corta y une las escenas || <El montaje> = klippen.
R Sett omtalen i en god rekkefølge. | Se titula «Dos puertas» y es de 2021. / Cuenta la historia de dos vecinas. / Lo mejor son los diálogos. / En cambio, el final me pareció rápido. / Aun así, la recomiendo. || Tittel, handling, pluss, minus, råd.
R Lag handlingen i rett rekkefølge. | Al principio, Elsa encuentra una cámara vieja. / Revela las fotos y se ve a sí misma. / Empieza a investigar quién las hizo. / Todo lleva a una casa sin número. / Al final, entiende que fue su hermana. || <Revelar> = framkalle. <Investigar> = etterforske.
F ¿Qué puedes contar sin estropear la película? | el género ; el país ; la situación inicial | quién es el asesino ; la última escena || <Estropear> = ødelegge.
S Todas las películas españolas están en castellano. | F || Det lages film på katalansk, galisisk og baskisk også.
S En España, muchas películas extranjeras se doblan al español. | V || På kino kan du ofte velge mellom dubbet og <VOSE>.
S «Roma», de Alfonso Cuarón, pasa en la capital de Italia. | F || Roma er også en bydel i Mexico by, og det er den filmen handler om.
G Når du forteller handlingen, bruker du presens. | La protagonista [vuelve|volvió ayer|vuelva] a su pueblo y [descubre|descubrió|descubra] un secreto. || Handlingen i en film fortelles i presens på spansk også.
G Si hva du mener. | No me parece que el final [sea|es|será] triste. Creo que [es|sea|ser] realista. || Nektet mening: konjunktiv. Bekreftet: indikativ.
G Anbefal noe. | Te recomiendo que la [veas|ves|ver] con sonido y que no [leas|lees|leer] nada antes. || <Recomendar que> + konjunktiv.
G Pek tilbake på filmen. | ¿Has visto *La cabaña*? Sí, [la|lo|le] vi ayer y [me|se|te] encantó. || <La película> → <la>. <Me encantó> = jeg elsket den.
G Om hovedpersonen. | Es una chica [que|quien|cuya] no habla con nadie y [a la que|que la|quien que] todos tienen miedo. || <Tener miedo a alguien> → <a la que todos tienen miedo>.
M Trykk på setningen som **røper** for mye. | Es una historia de dos amigos. / Está rodada en los Andes. / El amigo es en realidad el ladrón. / La música es preciosa. | 2 || <El ladrón> = tyven. Den opplysningen bør leseren få oppdage selv.
T Gjør om til én setning med <que>: <Es una actriz. La actriz canta muy bien.> | Es una actriz que canta muy bien. || <Que> binder sammen.
T Skriv spørsmålet på spansk: «Hva handler serien om?» | ¿De qué trata la serie? / ¿De qué va la serie? / ¿Sobre qué trata la serie? / ¿Sobre qué es la serie? || Preposisjonen kommer først.`);
const TCN = tekster(`# Crítica: «El faro de los sordos»
~ el faro = fyret · sordo = døv · el silencio = stillheten · aun así = likevel · id a verla = gå og se den · sonreíd = smil
*(Película inventada.)* Una historiadora llega a un faro para estudiar sus archivos. El farero, que es sordo, lleva treinta años solo. Ella habla demasiado. Él no oye nada. Así empieza una de las comedias más inteligentes del año.

Lo mejor de la película es el silencio. Cada vez que vemos la historia desde los ojos del farero, el sonido desaparece y el público también deja de comer palomitas. Nadie se atreve.

Lo peor es la música del final. Los violines nos dicen que tenemos que llorar, y a mí no me gusta recibir órdenes.

La actriz principal, que ya conocíamos del teatro, está magnífica: discute con alguien que no la escucha y aun así pierde.

**Conclusión:** id a verla. Y si la persona de al lado habla, sonreíd. Ya aprenderá.
V ¿Qué es lo mejor, según el crítico o la crítica? | el uso del silencio en la película | la música | las palomitas | el faro || <Lo mejor de la película es el silencio.>
V ¿Qué quiere decir «a mí no me gusta recibir órdenes»? | La música le obliga a emocionarse. | El director le escribió una carta. | No le gusta el farero. | En el cine no se puede hablar. || Fiolinene «beordrer» publikum til å gråte.
V ¿Qué pasa cuando vemos la historia como el farero? | No se oye nada. | La imagen es negra. | Hay más música. | Hay subtítulos. || <El sonido desaparece.>
V ¿Qué opina de la actriz? | muy bien | bastante mal | regular | No dice nada. || <Está magnífica.>
V ¿De qué género es? | una comedia | una película de terror | un documental | un musical || <Una de las comedias más inteligentes del año.>
S La película cuenta una historia real. | N || Anmeldelsen sier ikke noe om det.

# Vi la última película de mi abuelo
~ el figurante = statisten · el caballo = hesten · la bala = kula · contratar = ansette · congelar la imagen = fryse bildet
En los años sesenta se rodaron muchas películas del Oeste en el desierto de Tabernas, en Almería. Mi abuelo tenía un burro, dos cabras y un sombrero, así que lo contrataron.

Según él, había muerto en catorce películas. «Me pagaban más si me caía del caballo», decía. Nunca encontramos ninguna.

La semana pasada, mi hermana estaba viendo una por internet. Gritó. Congelamos la imagen: al fondo, a la izquierda, un vaquero cae delante de una tienda. Es un segundo y medio. Lleva el sombrero que está en nuestro armario.

La pusimos once veces. Mi padre decía: «Mira cómo se cae, qué natural». Mi madre no decía nada.

En la película, el héroe llega, besa a la chica y se va. Para nosotros, el protagonista cae al fondo.
V ¿De qué trabajaba el abuelo en las películas? | de figurante | de director | de cámara | de protagonista || Han var statist og falt av hesten.
V ¿Cuándo cobraba más dinero? | cuando se caía del caballo delante de la cámara | cuando hablaba | cuando llevaba a las cabras a los rodajes | cuando besaba a la chica || <Me pagaban más si me caía del caballo.>
V ¿Cómo lo reconocieron? | por el sombrero | por la voz | por el nombre | por el burro || Hatten henger i skapet hjemme.
V ¿Por qué no dice nada la madre? | Seguramente está emocionada. | No le gustan las películas del Oeste. | No conoce al abuelo. | Está durmiendo. || Det sies ikke rett ut. Mange er stille når noe går inn på dem.
V ¿Qué significa la última frase? | Que para la familia importa más el abuelo que el héroe. | Que la película termina mal. | Que el héroe también se cae. | Que la imagen está rota. || Hovedpersonen er den de er glad i, ikke den filmen handler om.
S El abuelo sale en la película durante varios minutos. | F || <Es un segundo y medio.>

# Una serie, cuatro sofás
~ jurar = sverge · el capítulo = episoden · el mando = fjernkontrollen · la trampa = jukset · perdonar = tilgi
Cuatro amigos viven en cuatro ciudades y ven la misma serie los martes a las diez. Este es su chat.

**Mateo:** ¿Listos? Nadie mira el siguiente capítulo solo. Lo juramos.

**Camila:** Jurado. Aquí son las once, dense prisa.

**Thiago:** Acá es la una de la mañana. Los odio. Dale.

**Lucía:** Aquí son las seis. Me he levantado para esto. Hay café.

*(Cuarenta minutos después)*

**Camila:** ¡¡No!! ¿La hermana?

**Thiago:** Yo lo sabía desde el capítulo dos.

**Mateo:** ¿Cómo que lo sabías?

**Thiago:** … Intuición.

**Lucía:** Thiago. En el capítulo dos la hermana ni sale.

**Camila:** Lo ha visto. ¡LO HA VISTO ENTERO!

**Thiago:** Tenía insomnio. ¿Me perdonan? El final es buenísimo.

**Mateo:** Thiago ha sido eliminado del grupo.
V ¿Qué han prometido los amigos? | no ver la serie sin los demás | levantarse todos a las seis | no hablar de la serie | comprar café || <Nadie mira el siguiente capítulo solo.>
V ¿Por qué es la hora diferente? | Viven en países distintos. | Un reloj está roto. | La serie empieza cada hora. | Lucía llega tarde. || Mexico, Colombia, Argentina og Spania har ulike tidssoner.
V ¿Cómo descubren la trampa? | Thiago sabe demasiado. | Thiago lo confiesa antes de empezar. | Lo dice su hermana. | Lucía lo ve en la calle. || Han sier han «visste det fra episode to», men søsteren var ikke med der.
V ¿Qué hace Mateo al final? | Saca a Thiago del grupo. | Perdona a Thiago. | Le pide que cuente el final. | Ve otra serie. || <Ha sido eliminado del grupo.>
V ¿Quién tiene que madrugar para ver la serie? | Lucía | Camila | Mateo | Thiago || Klokka er seks om morgenen hos henne i Spania.
S Thiago usa la forma «ustedes» con sus amigos. | V || <¿Me perdonan?> er <ustedes>-formen. I Spania: <¿Me perdonáis?>

# ¿Doblada o con subtítulos?
~ la voz = stemmen · el doblaje = dubbingen · doblado = dubbet · el galán = sjarmøren, helten · la barba = skjegget
**Irene:** Con subtítulos, siempre. La voz es la mitad del actor. Cambiar la voz es como ponerle una barba a la Mona Lisa.

**Bruno:** En mi casa vemos todo doblado. Mi abuelo no ve bien las letras y mi hermana tiene cinco años. Si pongo subtítulos, veo la película yo solo.

**Irene:** Pero así no aprendes idiomas.

**Bruno:** Voy al cine a descansar, no a clase. Además, hay actores de doblaje buenísimos. Hay un señor de Madrid que ha sido la voz de tres galanes de Hollywood. En mi cabeza son el mismo hombre.

**Irene:** ¿Y cuando los tres salen en la misma película?

**Bruno:** Ese día el señor trabaja mucho.
V ¿Por qué prefiere Irene los subtítulos? | porque la voz original importa | porque son más baratos | porque no oye bien | porque le gusta leer novelas de misterio || <La voz es la mitad del actor.>
V ¿Por qué ve Bruno las películas dobladas? | por su familia | por el precio | por los idiomas | por la barba || Bestefaren ser ikke bokstavene, og søsteren kan ikke lese ennå.
V ¿Con qué compara Irene el doblaje? | con cambiar una obra de arte | con una clase de idiomas muy larga | con un descanso | con un trabajo || Skjegg på Mona Lisa: et inngrep i kunsten.
V «En mi cabeza son el mismo hombre.» ¿Por qué? | Porque tienen la misma voz en español. | Porque se parecen mucho. | Porque son hermanos. | Porque Bruno no ve bien. || Én stemmeskuespiller dubber alle tre.
V ¿Cómo termina la conversación? | con una broma | con una pelea | con un acuerdo | con una pregunta sin respuesta || «Den dagen har mannen mye å gjøre.»
S Bruno piensa que los actores de doblaje son malos. | F || <Hay actores de doblaje buenísimos.>`);
const SCN = samtaler(`@ Dere skal velge film. Camila hater skrekk.
Camila: ¿Vemos algo de terror?
Hermano: Pero si tú después duermes con la luz encendida.
Tú: …
= ¿Y una comedia? Así dormimos todos. | Yo también tengo muchas luces en casa. | Mejor que duerma en el cine. || Foreslå noe alle tåler. <Encendida> = tent, på.
@ Vennen din er i ferd med å røpe slutten.
Amigo: Lo mejor es cuando descubres que el padre…
Tú: …
= ¡Para, para! Solo he visto dos capítulos. | Mi padre también es así, muy trabajador. | Sí, sigue, que la veo mañana. || <¡Para!> = stopp! Av <parar>.
@ Etter filmen. Alle gråter, unntatt deg.
Lucía: ¿No te ha emocionado nada?
Tú: …
= El perro, un poco. El resto me pareció previsible. | No, la sala no se ha movido en toda la película. | Sí, mañana. || Du kan være uenig og samtidig si hva som virket.
@ En film på tre timer og førti minutter.
Mateo: ¿Te gustó?
Tú: …
= Mucho, pero le sobra una hora. | Sí, son las tres y cuarenta. | No sé, todavía no ha empezado. || <Sobrar> = være for mye. <Le sobra una hora> = den er en time for lang.
@ I billettluka.
Taquillera: ¿La quiere doblada o en versión original?
Tú: …
= En versión original, por favor. ¿Con subtítulos en español? | Doblada no, que se arruga. | La original no, quiero una copia. || <Doblada> = dubbet, men også «brettet». <Arrugarse> = bli krøllete.
@ Læreren spør om favorittfiguren din.
Profesora: ¿Por qué te gusta tanto un personaje tan antipático?
Tú: …
= Porque se equivoca y lo sabe. Me parece humano. | Porque es simpático. | Porque lo dice mi horóscopo, y nunca falla. || Begrunn med noe figuren gjør eller er.`);
const LCN = lytt(`La vi sola, un lunes, en una sala vacía. Cuando terminó, aplaudí. El señor que barría también. | ¿Qué le pareció la película? | Le gustó mucho. | Le pareció aburrida. | No la terminó. || Man klapper når noe er bra, også i en tom sal. <Barrer> = feie.
El primer capítulo es lento, el segundo también. Mi hermana dice que en el sexto mejora. Yo ya no soy tan joven. | ¿Qué va a hacer esta persona? | dejar la serie | ver el capítulo seis | grabar una serie || «Jeg er ikke så ung lenger» betyr her: Jeg har ikke tid til å vente.
No te cuento nada. Solo te digo una cosa: fíjate en el reloj de la cocina. | ¿Qué hace esta persona? | dar una pista | contar el final | preguntar la hora || <Una pista> = et hint. <Fíjate en> = legg merke til.
Es una película preciosa. Los paisajes, la luz, las nubes… Ahora, que me expliquen quién era el señor del bigote. | ¿Qué problema tiene la película? | No se entiende bien. | Es fea. | No tiene paisajes. || <Que me expliquen> = la noen forklare meg det. Bildene er fine, handlingen uklar.
Salgo en la película. Bueno, sale mi espalda. Minuto cuarenta y dos. | ¿Qué papel tiene esta persona? | uno muy pequeño | el de protagonista | el de médico || Bare ryggen er med: statist.`);
const FCN = snakk(`Fortell hva en film du liker, handler om, uten å røpe slutten. | Trata de dos hermanas que heredan un cine viejo. Una quiere venderlo y la otra quiere abrirlo otra vez. No te cuento quién gana. | Den handler om to søstre som arver en gammel kino. Den ene vil selge den, og den andre vil åpne den igjen. Jeg sier ikke hvem som vinner. | brukte trata de ; fortalte i presens ; røpet ikke slutten
Anbefal en serie til en venn. Gi to grunner. | Te recomiendo que veas esta serie. Los capítulos son cortos y los personajes parecen personas de verdad. | Jeg anbefaler deg å se denne serien. Episodene er korte, og figurene virker som ekte mennesker. | brukte te recomiendo que + konjunktiv ; ga to grunner
Forklar hvorfor du ikke likte en film. Vær konkret. | No me gustó porque era demasiado larga y el final era previsible. La música, en cambio, me encantó. | Jeg likte den ikke fordi den var for lang og slutten var forutsigbar. Musikken, derimot, elsket jeg. | ga minst én konkret grunn ; brukte en cambio eller pero ; nevnte noe bra
Beskriv en rollefigur du husker godt. | Es una mujer mayor que nunca sonríe, pero deja comida a los gatos de la calle. No creo que sea antipática, creo que es tímida. | Hun er en eldre kvinne som aldri smiler, men som setter ut mat til gatekattene. Jeg tror ikke hun er usympatisk, jeg tror hun er sjenert. | sa hvordan figuren er ; sa noe figuren gjør ; brukte no creo que + konjunktiv
Svar: ¿Prefieres ver películas en el cine o en casa? | Depende. En casa puedo parar cuando quiero, pero en el cine nadie me pide que saque la basura. | Det kommer an på. Hjemme kan jeg stoppe når jeg vil, men på kino ber ingen meg gå ut med søpla. | nevnte fordeler ved begge ; tok et valg eller sa hva det kommer an på`);
const OCN = OV(obank(`Filmen er basert på en roman. | La película está basada en una novela. = Es una película basada en una novela. = La película se basa en una novela. | es/basado || <Estar basado en>, her hunkjønn: <basada>.
Det beste er musikken. | Lo mejor es la música. = La música es lo mejor. | el/bien || <Lo mejor> = det beste.
Jeg anbefaler at du ser den. | Te recomiendo que la veas. = Te recomiendo verla. = Te la recomiendo. | ves/lo || <Recomendar que> + konjunktiv.
Jeg synes ikke slutten er trist. | No me parece que el final sea triste. = No creo que el final sea triste. = El final no me parece triste. = No me parece triste el final. = No pienso que el final sea triste. | es/está || Nektet mening: konjunktiv.
Hovedpersonen skjuler en hemmelighet. | [El/La] protagonista [esconde/oculta/guarda] un secreto. = [El/La] protagonista tiene un secreto. | una/persona || <Protagonista> er likt for begge kjønn.
Ikke fortell meg slutten! | ¡No me cuentes el final! = ¡No me digas el final! = ¡No me cuentes cómo termina! = ¡No me cuentes cómo acaba! = ¡No me destripes el final! | cuentas/mí || Nektet befaling: konjunktiv, og pronomenet foran verbet.
Jeg har ikke sett den ennå. | Todavía no la he visto. = Aún no la he visto. = No la he visto todavía. = No la he visto aún. = Todavía no la vi. = Aún no la vi. | lo/ya || <La película> → <la>. I Amerika sier mange <todavía no la vi>.
Det er en film som får deg til å tenke. | Es una película que te hace pensar. = Es una película que hace pensar. = Es una película que te invita a pensar. | quien/piensas || <Hacer> + infinitiv = få til å.`));
const BCN = bildeopp("es-rodaje", `1-2 X guion | Aquí pone lo que dice cada personaje. | Her står det hva hver rollefigur sier. || Manuset: <el guion>.
1-3 X foco | Sin esta luz, la actriz estaría a oscuras. | Uten dette lyset ville skuespilleren stått i mørket. || Lyskasteren: <el foco>.
1-3 X directora | Está sentada y decide cómo se rueda la escena. | Hun sitter og bestemmer hvordan scenen skal filmes. || Regissøren: <la directora>.
2-4 X actriz | Se ha aprendido el papel y ahora interpreta la escena. | Hun har lært seg rollen og spiller nå scenen. || Skuespilleren: <la actriz>. <El papel> er både «papiret» og «rollen».
2-4 X claqueta | Se cierra de golpe justo antes de cada toma. | Den smelles igjen rett før hvert opptak. || Klapperen: <la claqueta>. Smellet gjør det lett å få lyd og bilde til å passe sammen.
3-5 X camara | Todo lo que verá el público pasa primero por aquí. | Alt publikum får se, går først gjennom dette. || Kameraet: <la cámara>.
1-2 S Están rodando de noche. | V || Det er stjerner på himmelen, og vinduene lyser.
1-3 S La directora está de pie, al lado de la actriz. | F || Hun sitter i en stol helt til høyre: <está sentada>.
2-4 S Es la tercera toma de la escena veinticuatro. | V || På klapperen står det 24 og TOMA 3.
3-5 S El foco ilumina las casas del fondo, no a la actriz. | F || Lyset faller på skuespilleren, og husene ligger i halvmørket.
1-3 G Regissøren sitter i en stol. | La directora está [sentada|sentado|sentando] en una silla. || <Estar> + partisipp, og det retter seg etter <la directora>.
2-4 G De filmer en scene akkurat nå. | [Están rodando|Rodaron|Habían rodado] una escena ahora mismo. || Det skjer nå: <estar> + <-ando>.
3-5 G Skuespilleren ser redd ut. | La actriz [parece|aparece|se parece] asustada. || <Parecer> = se ut, <aparecer> = dukke opp, <parecerse a> = ligne på.
3-5 O De filmer en scene om natta. | [Ruedan/Filman/Graban/Están rodando/Están filmando/Están grabando] una escena [de noche/por la noche/en la noche]. = [De noche/Por la noche/En la noche] [ruedan/filman/graban/están rodando/están filmando/están grabando] una escena. = [Ruedan/Filman/Graban] [de noche/por la noche] una escena. | rueda || <Rodar> er det vanlige ordet for å filme en film: <ruedan>.
4-5 O Dette er det tredje opptaket av scenen. | (Esta) es la tercera toma de la escena. | tercer/este || <Toma> er hunkjønn: <la tercera toma>.
4-5 O Regissøren vil at skuespilleren skal gjenta scenen. | La directora quiere que la actriz [repita la escena/vuelva a hacer la escena/haga la escena otra vez/haga otra vez la escena/haga la escena de nuevo/haga de nuevo la escena]. = La directora quiere que repita la escena la actriz. | repite/repetir || <Querer que> med to ulike personer gir konjunktiv: <repita>.`);
tema("es11-cine", "Den spansktalende verden", "Film og serier", "🎬", "Å fortelle hva en film handler om, og å mene noe om den, med virkelige filmer fra flere land.", GCN, par2("trama = historia ; final = desenlace ; emocionante = conmovedor ; entretenida = divertida ; crítica = reseña"), () => [
  { t: "Når du forteller handlingen, bruker du presens, akkurat som på norsk: <Una profesora **descubre** que…>", f: bokser([["<Trata de una profesora de Historia.>", "Hvem og hva", "bla"], ["<Un día empieza a hacerse preguntas.>", "Det som setter alt i gang", "oransje"], ["<No te cuento más.>", "Stopp før slutten", "gronn"]]) },
  { t: "Nyttige ord til handlingen:", f: bordL(GCN, 4, 14) },
  { t: "Bak kamera: Å filme heter <rodar> i Spania, og innspillingen er <el rodaje>. I mye av Latin-Amerika sier man heller <filmar> og <la filmación>. Ett opptak er <una toma>, og her er de på det tredje.", f: F.bilde("es-rodaje", { navn: true }) },
  { t: "En mening trenger en grunn. Snu den, og verbet skifter form:", f: spalter([["creo que …", "gronn", ["<Creo que **es** buena.>", "<Me parece que **está** bien contada.>"]], ["no creo que …", "oransje", ["<No creo que **sea** buena.>", "<No me parece que **esté** bien contada.>"]]]) },
  { t: "Noen filmer det er verdt å kjenne til:", f: tab([["Film", "Regi, land og år"], ["<La historia oficial>", "Luis Puenzo, Argentina 1985"], ["<También la lluvia>", "Icíar Bollaín, Spania 2010"], ["<Ixcanul>", "Jayro Bustamante, Guatemala 2015"], ["<Una mujer fantástica>", "Sebastián Lelio, Chile 2017"], ["<Alcarràs>", "Carla Simón, Spania 2022"]]) },
  { t: "Si hva som var best og dårligst med <lo>: <lo mejor es la música>, <lo peor es el final>, <lo que más me gustó fue el silencio>." }
], [[forst(PCN, 0, 9), OPI.sorter(2, 3), replikk(SCN), LCN, FILM.par(3)], [av(PCN), OPI.sorter(3, 2), medArk(TCN), replikk(SCN), LCN, FILM.par(3)], [av(PCN), medArk(TCN), OPI.hvilke, OCN.bygg, FILM.a, FCN(false)], [av(PCN), OCN.bygg, OCN.skriv, medArk(TCN), FILM.b, FCN(true)], [OCN.skriv, av(PCN), medArk(TCN), LCN, FCN(true)]], .65, BCN);

/* ==================== Kunst og arkitektur ==================== */
// Goya: Manuel Osorio 1787–88 (The Met), El 3 de mayo en Madrid 1814 (Prado). El Greco: El entierro del conde de Orgaz 1586–88, Toledo. Sorolla: Paseo a orillas del mar 1909. Torres García: América invertida 1943. Remedios Varo (Anglès 1908–Mexico by 1963). Guayasamín (Ecuador 1919–1999). Luis Barragán (Pritzker 1980). Mezquita de Córdoba: påbegynt 785, over 850 søyler, katedral fra 1236. Guggenheim Bilbao: åpnet 18. oktober 1997, Frank Gehry. Doris Salcedo: Fragmentos, Bogotá 2018, 37 tonn våpen (NPR, Revista DRCLAS). Borja 2012: fra rundt 6000 til rundt 40 000 besøkende året etter (Wikipedia; andre kilder 5000 og 45 000), over 300 000 siden 2012. Bare frie bilder vises.
const GAR = glos(`el cuadro # maleri|bilde # El [cuadro] mide tres metros. # Maleriet er tre meter.
la obra # verk # Es su [obra] más conocida. # Det er det mest kjente verket hennes.
la exposición # utstilling # La [exposición] termina el domingo. # Utstillingen slutter på søndag.
la escultura # skulptur # La [escultura] pesa dos toneladas. # Skulpturen veier to tonn.
el retrato # portrett # Es un [retrato] de su madre. # Det er et portrett av moren hans.
el paisaje # landskap # Pintó el mismo [paisaje] cien veces. # Hun malte det samme landskapet hundre ganger.
el pincel # pensel # Dejó el [pincel] en el café. # Han la penselen i kaffen.
el lienzo # lerret # El [lienzo] está casi vacío. # Lerretet er nesten tomt.
el fondo # bakgrunn # El [fondo] es gris. # Bakgrunnen er grå.
el primer plano # forgrunn # En [primer plano] hay un perro. # I forgrunnen er det en hund.
la sombra # skygge # La [sombra] parece un animal. # Skyggen ligner et dyr.
la luz # lys # La [luz] entra por la izquierda. # Lyset kommer inn fra venstre.
la mancha # flekk # De cerca solo se ven [manchas]. # På nært hold ser man bare flekker.
la pincelada # penselstrøk # Las [pinceladas] son rápidas. # Penselstrøkene er raske.
el marco # ramme # El [marco] es más caro que el cuadro. # Rammen er dyrere enn maleriet.
el edificio # bygning # El [edificio] parece un barco. # Bygningen ligner et skip.
la fachada # fasade # La [fachada] cambia de color con el sol. # Fasaden skifter farge med sola.
la columna # søyle # Hay cientos de [columnas]. # Det er hundrevis av søyler.
el arco # bue # Los [arcos] son rojos y blancos. # Buene er røde og hvite.
la pared|el muro # vegg|mur # Pintó la [pared] de rosa. # Han malte veggen rosa.
el ladrillo # murstein # La torre es de [ladrillo]. # Tårnet er av murstein.
el arquitecto|la arquitecta # arkitekt # La [arquitecta] odiaba las esquinas. # Arkitekten hatet hjørner.
el pintor|la pintora # maler # La [pintora] firmó abajo. # Maleren signerte nederst.
oscuro|oscura # mørk # Los gatos están en la parte [oscura]. # Kattene er i den mørke delen.
inquietante # urovekkende # Su sonrisa es [inquietante]. # Smilet hennes er urovekkende.
representar # framstille|forestille # El cuadro [representa] una fiesta. # Maleriet forestiller en fest.
simbolizar # symbolisere # La jaula puede [simbolizar] muchas cosas. # Buret kan symbolisere mange ting.
transmitir # formidle # Los colores [transmiten] calma. # Fargene formidler ro.
llamar la atención # vekke oppmerksomhet # Me [llama la atención] el rojo. # Jeg legger merke til det røde.
fijarse en # legge merke til # ¿[Te has fijado en] las manos? # Har du lagt merke til hendene?
acercarse # gå nærmere # No [se acerque] tanto, por favor. # Ikke gå så nær, er De snill.
quedarse # bli værende # [Me quedé] media hora delante. # Jeg ble stående foran i en halvtime.`);
const ARP = PAR(parbank(`Francisco de Goya = hoffmaler som også viste krigens ofre, blant annet i <El 3 de mayo en Madrid> || Spania, 1746–1828.
El Greco = kom fra Kreta til Toledo og malte lange, tynne skikkelser || Han het egentlig Domenikos Theotokopoulos. <El Greco> = grekeren.
Joaquín Sorolla = malte strendene i Valencia i sterkt sollys || Spania, 1863–1923. I <Paseo a orillas del mar> går kona og dattera langs vannet i hvite kjoler.
Joaquín Torres García = tegnet Sør-Amerika opp ned i 1943 || Uruguay. «Vårt nord er sør», skrev han.
Remedios Varo = malte drømmeaktige tårn, maskiner og trollkvinner || Født i Spania, flyktet til Mexico i 1941.
Oswaldo Guayasamín = malte store hender og ansikter for å vise urett || Ecuador, 1919–1999.
Doris Salcedo = lager kunst om krig og savn, blant annet et gulv av nedsmeltede våpen || Colombia, født i 1958.
Luis Barragán = bygde stille hus med høye, fargede murer || Mexico. Fikk Pritzkerprisen for arkitektur i 1980.
David Alfaro Siqueiros = en av de tre store i den meksikanske muralismen || De to andre var Diego Rivera og José Clemente Orozco.
Frank Gehry = tegnet Guggenheim-museet i Bilbao || Arkitekt fra Canada og USA. Museet åpnet i 1997 og er kledd i titan.`), { par: "Koble kunstneren og verket.", a: "Hvem er dette?", b: "Hva er denne kunstneren kjent for?" });
const ARD = GR(gruppebank(`describir | En primer plano hay un niño. ; El fondo es gris. ; Lleva un traje rojo. ; Mide más de un metro. ; A la derecha hay una jaula. || Alle kan se det samme.
interpretar | Quizás la jaula simboliza la infancia. ; Los gatos podrían representar un peligro. ; Creo que el niño está solo. ; Parece que algo va a pasar. ; El rojo quizás significa poder. || Se etter <quizás, podría, creo que, parece que>.
opinar | Me inquieta muchísimo. ; Es el mejor Goya que conozco. ; A mí me deja fría. ; No lo pondría en mi cuarto. ; Me encantan los gatos. || Det handler om den som ser.`), { sorter: "¿Describe, interpreta u opina? Sorter setningene om maleriet.", hvilke: "¿Qué frases sirven para **#**?" }, "Kan alle se det? Er det en gjetning? Eller er det en smak?");
const IBM = ibilde("verk_manuel", `drakt | Es lo primero que ves, porque todo lo demás es gris o marrón. | Det er det første du ser, for alt annet er grått eller brunt. || Den røde drakten: <el traje rojo>.
katter | No miran al niño: miran la comida. | De ser ikke på gutten: De ser på maten. || Kattene stirrer på skjæra.
bur | Está lleno de pájaros pequeños que no pueden salir. | Det er fullt av små fugler som ikke kommer ut. || Buret: <la jaula>.
skjaere | Lleva la tarjeta del pintor en el pico. | Den har malerens kort i nebbet. || Skjæra: <la urraca>. På kortet står navnet til Goya.
katter | Están en la sombra y esperan. | De er i skyggen og venter. || <La sombra> = skyggen.
skjaere | Tiene una cuerda en la pata, y el niño sostiene el otro extremo. | Den har en snor rundt foten, og gutten holder i den andre enden. || <La pata> er foten til et dyr.`);
const KSP = L(`manuel | ¿Qué crea tensión en este retrato? | los tres gatos que miran fijamente al pájaro | el color gris y marrón del suelo | el pelo del niño | el tamaño del lienzo || De kan når som helst hoppe. Maleren har satt noe truende ved siden av et stille barn.
manuel | ¿Qué frase es una interpretación? | Quizás el pintor habla de lo frágil que es la infancia. | El niño lleva un traje rojo. | Hay tres gatos a la izquierda y una jaula a la derecha. | El fondo es gris. || <Quizás> viser at det er en tolkning. Resten er beskrivelse.
manuel | ¿Dónde están los gatos? | a la izquierda, en la sombra | en la jaula | en primer plano, a la derecha | detrás del cuadro || <A la izquierda> = til venstre for oss som ser.
moche | Esta pieza es del norte de Perú. ¿Qué es? | una vasija para beber y un retrato a la vez | una máscara para bailar en carnaval | una moneda | un zapato || Den har tut og hank. <La vasija> = krukka, karet.
moche | ¿Cómo describes la cara? | seria y muy realista | borrosa y sin ojos | redonda como un reloj | pintada de azul || Rynker og blikk er formet så nøye at det ligner et bestemt menneske.
warifjaer | Este panel tiene más de mil años. ¿De qué es? | de plumas | de papel | de piedra | de plástico || Fjær på bomullsstoff, fra Wari-kulturen i Peru.
warifjaer | ¿Qué llama la atención de la composición? | Solo usa dos colores en grandes rectángulos. | Hay muchas personas pequeñas en una plaza. | No tiene forma. | Tiene un paisaje al fondo. || Gult og blått, på skrå overfor hverandre. Det ligner abstrakt kunst fra 1900-tallet.
alhambra | ¿Qué crea el ritmo en este patio? | la repetición de las columnas | las ventanas rotas | los colores vivos del techo | la gente que pasa || <La repetición> = gjentakelsen. Øyet går fra søyle til søyle.
alhambra | ¿De qué época es el edificio de la foto? | de la época musulmana de Granada | del siglo XX | de la época romana, antes de Cristo | del futuro || Løvegården i Alhambra, 1300-tallet.`).map(x => { const [p, h] = del(x, "||"), [id, q, ...sv] = del(p); return { id, q, sv, h }; });
const kunstspm = (r, n) => { const x = r.av(KSP); return V(`<${x.q}>`, `<${x.sv[0]}>`, x.sv.slice(1).map(s => `<${s}>`), [{ t: x.h }], { ...ES, fig: F.kunstverk(x.id, { maks: 300, alt: { manuel: "Et maleri av en liten gutt i rød drakt med en fugl, katter og et bur.", moche: "Et gammelt leirarbeid formet som et hode.", warifjaer: "Et stort panel med gule og blå felt.", alhambra: "Et gammelt fotografi av en gård med søyler og buer." }[x.id] }), hint: "Se på bildet først. Les så svarene og stryk det du ikke kan se." }); };
const PAA = spm(`v <El 3 de mayo en Madrid> av Goya: En mann i hvit skjorte strekker armene i været foran en rekke soldater. Hva ser vi ikke? | ansiktene til soldatene | lykta som står på bakken | de døde | byen i bakgrunnen || Ofrene har ansikter. Soldatene er en rekke rygger, som en maskin.
v Hvorfor har <América invertida> sør øverst? | Kunstneren ville at Sør-Amerika skulle se på seg selv som sentrum | Han tegnet feil og rakk ikke å rette det opp før kartet ble trykt | Alle uruguayanske kart er slik | Det er et seilerkart || Opp og ned på et kart er noe vi har bestemt. Jorda har ingen overside.
v Hvorfor malte muralistene i Mexico på veggene i offentlige bygninger? | for at alle skulle kunne se kunsten og historien | fordi det var forbudt å bruke lerret i hele Mexico | for å gjemme gamle bilder | fordi det var raskest || På 1920-tallet kunne mange ikke lese. Staten betalte kunstnere for å fortelle landets historie.
v Hva er spesielt med Mezquita-katedralen i Córdoba? | En katedral er bygd midt inne i en moské | Den er bygd av glass og stål på 1900-tallet | Den har bare én søyle | Den ligger under vann || Påbegynt i 785, kirke fra 1236. I dag er den katolsk katedral.
v Hva kalles det når et museum får hele byen til å blomstre? | Bilbao-effekten | Goya-effekten | Toledo-metoden | museumsfeber || Guggenheim-museet kom i en tid da industrien i Bilbao var i krise.
v <Bodegón> kommer av <bodega>, vinkjeller. Hva betyr det i kunsten? | stilleben | selvportrett | veggmaleri | skisse || Et bilde av ting: frukt, krukker, brød.
V «De cerca solo veo manchas; de lejos, el mar.» ¿Qué estilo describe? | pinceladas sueltas | una fotografía | un dibujo técnico | una escultura || <De cerca> = på nært hold. <De lejos> = på avstand.
V ¿Qué frase sirve para empezar a describir un cuadro? | En primer plano vemos a dos mujeres. | No me gusta nada este tipo de pintura. | Seguro que era rico. | Fui al museo en metro. || Begynn med det alle kan se. Mening og tolkning kommer etterpå.
V ¿Cómo dices que no estás seguro de tu interpretación? | Podría simbolizar la libertad. | Simboliza la libertad y punto. | Es la libertad. | No hay símbolos. || <Podría> (kondisjonalis) = kunne, kan kanskje.
V «Este cuadro me pone los pelos de punta.» ¿Qué siente la persona? | una emoción fuerte | sueño | hambre | nada especial || Håret reiser seg. Kan være både uhygge og begeistring.
V En una sala, el vigilante dice: «No se acerque tanto». ¿Qué tienes que hacer? | dar un paso hacia atrás y mirar | tocar el cuadro | hablar mucho más bajo | apagar el móvil || <No se acerque> = ikke gå nær. Høflig befaling.
V «Cuanto más lo miro, menos lo entiendo.» ¿Qué significa? | que mirar mucho no le ayuda | que no quiere mirarlo otra vez | que ya lo entiende todo | que el cuadro es pequeño || <Cuanto más …, menos …> = jo mer …, jo mindre …
V ¿Qué pregunta busca una interpretación? | ¿Qué puede significar la luz? | ¿Cuánto mide? | ¿En qué sala está? | ¿En qué año nació la pintora? || De tre andre har ett svar du kan slå opp.
V «La fachada es de titanio y cambia con el tiempo.» ¿Qué puede significar «tiempo» aquí? | lo que hace en el cielo: sol, nubes, lluvia | solamente la hora que marca el reloj del museo | la edad del arquitecto | el precio || <El tiempo> betyr både vær og tid. Metallet skifter farge med lyset.
P Koble uttrykk og betydning. | en primer plano = lo que está más cerca / al fondo = lo que está más lejos / en el centro = en medio / en la esquina = donde se juntan dos lados || Ord for hvor ting er i bildet.
P Koble kunstneren og landet. | Torres García = Uruguay / Guayasamín = Ecuador / Salcedo = Colombia / Barragán = México || To malere, en skulptør og en arkitekt.
P Koble verb og substantiv. | pintar = la pintura / dibujar = el dibujo / retratar = el retrato / construir = la construcción || Ordfamilier er to gloser til prisen av én.
C Maleri eller bygning? | cuadro: el lienzo ; la pincelada ; el marco / edificio: la fachada ; la columna ; el techo || <El marco> kan også være karmen rundt et vindu, men her er det bilderammen.
C ¿Qué sentimiento expresa cada frase? | tranquilidad: me relaja ; me da paz ; me transmite calma / inquietud: me da miedo ; me pone nervioso ; me resulta inquietante || <Me resulta> = jeg opplever det som.
R Sett analysen i en god rekkefølge. | Es un retrato que pintó Goya hacia 1788. / En el centro hay un niño vestido de rojo. / A su lado, tres gatos miran a un pájaro. / Quizás los gatos representan el peligro. / A mí me inquieta, pero no puedo dejar de mirarlo. || Fakta, beskrivelse, tolkning, opplevelse.
R Fra stein til skulptur: Sett i rekkefølge. | Hace un dibujo. / Elige la piedra. / Quita lo que sobra. / Pule los detalles. / Firma la obra. || <Lo que sobra> = det som er til overs.
F ¿Qué palabras describen la luz? | suave ; intensa ; cálida | de ladrillo ; redonda como una plaza || Lyset kan være mykt, sterkt eller varmt.
S Remedios Varo pasó la mayor parte de su vida de artista en México. | V || Hun kom dit i 1941 på flukt fra krigen i Europa og døde i Mexico by i 1963.
S Para hablar de arte hay que saber mucha historia. | F || Det holder langt å se nøye og si hva du ser. Bakgrunn gjør tolkningen rikere.
S Toda la Mezquita de Córdoba se construyó en un solo año. | F || Den ble påbegynt i 785 og utvidet flere ganger over to hundre år.
G Plasser tingene i bildet. | [En|A|De] primer plano hay una mujer y [al|en|del] fondo se ve el mar. || <En primer plano>, <al fondo>.
G Hvem malte det? | El cuadro [fue|era|estuvo] pintado [por|para|de] Goya. || Passiv: <ser> + partisipp + <por>.
G Si hva det ligner. | El edificio [parece|se parece|aparece] un barco, y de noche [brilla|brillar|brille] como un pez. || <Parecer> = se ut som. <Parecerse a> krever <a>.
G Si hva du opplever. | A mí [me|se|le] transmite calma, pero a mi hermano [le|lo|se] da miedo. || <A mí me>, <a él le>.
M Trykk på setningen som er en **tolkning**. | Hay una lámpara en el suelo. / La camisa es blanca. / Los soldados están de espaldas. / La luz podría simbolizar la verdad. | 3 || <Podría> viser at det er en mulig tolkning.
T Skriv på spansk: «I bakgrunnen er det et fjell.» | Al fondo hay una montaña. / En el fondo hay una montaña. / Al fondo se ve una montaña. / Hay una montaña al fondo. / Hay una montaña en el fondo. / Al fondo hay un monte. / En el fondo hay un monte. / Hay un monte al fondo. || <Al fondo> = i bakgrunnen.
T Gjør setningen forsiktigere med <podría>: <El pájaro simboliza la libertad.> | El pájaro podría simbolizar la libertad. || <Podría> + infinitiv.`);
const TAA = tekster(`# La vigilante de la sala doce
~ la vigilante = museumsvakten · el cuadro = maleriet · el cartel = skiltet med tittel · la barca = båten · despedirse = ta farvel
Trabajo en un museo. Llevo diecinueve años sentada delante del mismo cuadro: una playa, dos mujeres y una barca vacía.

La gente lo mira ocho segundos. Lo he contado. Cuatro para el cuadro y cuatro para el cartel. Después hacen una foto y se van a la cafetería.

El primer año me aburría. El segundo descubrí que una de las mujeres no mira el mar, sino a la otra. El quinto, que están enfadadas. El año en que murió mi madre pensé que se estaban despidiendo. Ahora creo que solo tienen frío.

Ayer un niño se quedó delante quince minutos. Le pregunté qué veía.

«Falta alguien», me dijo. «¿De quién es la barca?».

Diecinueve años. Y nunca me lo había preguntado.
V ¿Cuánto tiempo mira el cuadro la mayoría? | menos de diez segundos | unos quince minutos | más de una hora | diecinueve años || <Ocho segundos>: fire på bildet og fire på skiltet.
V ¿Por qué cambia lo que ve la vigilante? | Porque su vida cambia. | Porque restauran el cuadro. | Porque el museo cambia la luz cada año. | Porque no ve bien. || Da moren døde, så hun et farvel. Vi ser også det vi selv bærer på.
V ¿Qué ve el niño que ella no había visto? | que falta una persona en la escena | que las mujeres tienen frío | que la playa es falsa | que el cartel tiene un error || Båten er tom. Hvem eier den?
V ¿Qué hacen muchos visitantes después de la foto? | Van a la cafetería. | Hablan con la vigilante. | Compran el cuadro. | Se sientan en la playa. || <Se van a la cafetería.>
V ¿Cuál puede ser el mensaje del texto? | Mirar despacio cambia lo que vemos. | Los museos son demasiado caros. | Los niños no deben entrar en los museos. | Solo los expertos entienden el arte. || Vakten, gutten og de som bare ser i åtte sekunder, ser ulike ting.
S La vigilante ha visto siempre lo mismo en el cuadro. | F || Hun har tolket det på minst fire måter.

# El Cristo de Borja
~ arreglar = reparere · el chiste = vitsen · el disfraz = kostymet · la pared = veggen · la entrada = inngangspengene
Borja es un pueblo de Zaragoza. En el verano de 2012, una vecina de más de ochenta años quiso arreglar una pintura de Cristo que se estaba cayendo de la pared de una iglesia. Pintaba paisajes, no caras. No le salió bien.

La foto dio la vuelta al mundo. Hubo chistes, camisetas y disfraces. Ella lo pasó muy mal. Decía que no había terminado el trabajo, y no quería salir de casa.

Entonces empezó a llegar gente. Antes iban unas seis mil personas al año; el año siguiente fueron unas cuarenta mil. Pusieron una entrada de un euro, después de tres. Hoy muchos en el pueblo le dan las gracias.

El cuadro original lo conocían cuatro vecinos. El nuevo lo conoce medio planeta.

¿Es arte? No lo sé. Pero nadie ha mirado nunca con tanta atención una pared de Borja.
V ¿Qué quería hacer la vecina? | arreglar una pintura dañada | hacer una broma | ganar dinero | pintar un paisaje en la iglesia || Hun ville redde et bilde som holdt på å falle av veggen.
V ¿Cómo se sintió ella al principio? | muy triste y avergonzada | orgullosa | aburrida | muy contenta con la fama || <Lo pasó muy mal.> Hun ville ikke gå ut, og hun sa at hun ikke var ferdig med arbeidet.
V ¿Qué consecuencia positiva tuvo la historia? | más turismo para el pueblo | una iglesia nueva y más grande | un premio de pintura | una ley nueva || Fra rundt seks tusen til rundt førti tusen besøkende i året.
V «Lo conocían cuatro vecinos.» ¿Qué significa «cuatro» aquí? | muy pocos | exactamente cuatro | cuarenta | todos || <Cuatro gatos> eller <cuatro vecinos> = nesten ingen.
V ¿Qué opina quien escribe? | No está seguro de que sea arte. | Está seguro de que es arte. | Cree que hay que borrarlo. | Dice que la vecina es una artista genial. || <¿Es arte? No lo sé.>
S La pintura estaba en perfecto estado antes de 2012. | F || <Se estaba cayendo de la pared.>

# Un suelo que no es bonito
~ el arma = våpenet · fundir = smelte · la guerrilla = geriljaen · pisar = tråkke på · las suelas = skosålene
En Bogotá hay un museo donde la obra está debajo de tus zapatos.

Se llama *Fragmentos* y es de Doris Salcedo. Después del acuerdo de paz de 2016, la guerrilla de las FARC entregó sus armas. La artista pidió treinta y siete toneladas, las fundió e hizo con ellas las placas del suelo. En el trabajo participaron mujeres que habían sufrido violencia en la guerra.

El suelo es gris, duro y desigual. No brilla.

Fui con mi clase. Nadie nos pidió silencio y nadie habló. Mi compañero Andrés se quitó los zapatos, no sé por qué. Dijo que estaba frío.

Salcedo no quería un monumento alto, de esos que miras desde abajo. Prefirió algo que se pisa. Al salir, me miré las suelas. Estaban limpias. Me sorprendió.
V ¿De qué está hecho el suelo? | de armas fundidas | de madera antigua | de piedra de los Andes | de monedas || Våpnene fra FARC-geriljaen ble smeltet om.
V ¿En qué se diferencia de otros monumentos? | No lo miras desde abajo: caminas sobre él. | Es más alto que los otros de la ciudad. | Está prohibido entrar. | Es de colores vivos. || Et vanlig monument rager over deg. Dette ligger under deg.
V ¿Quién participó en el trabajo? | mujeres que sufrieron violencia en la guerra | los alumnos de la clase de Andrés | turistas | los soldados de otro país || Kvinner som hadde vært utsatt for vold under konflikten.
V ¿Por qué le sorprende tener las suelas limpias? | Pensaba que la obra iba a dejar una marca. | Había llovido mucho esa mañana. | No llevaba zapatos. | El museo estaba sucio. || Opplevelsen satte spor, men ikke på skoene.
V ¿Cómo reaccionó la clase? | con silencio | con risas | con preguntas | con aplausos || <Nadie nos pidió silencio y nadie habló.>
S La persona que escribe se quitó los zapatos. | F || Det var Andrés som tok av seg skoene.

# El mapa al revés
~ el mapa = kartet · al revés = opp ned · la tinta = blekket · el sur = sør · colgar = henge opp
Nora colgó el mapa en clase un lunes, sin decir nada. América del Sur, dibujada con tinta, con la punta hacia arriba.

«Está al revés», dijo Bruno a los tres segundos.

«¿Respecto a qué?», preguntó Nora.

Bruno abrió la boca. La cerró.

El dibujo es de Joaquín Torres García, de Uruguay, y es de 1943. Le cansaba ver que los artistas de su país miraban siempre a París para saber qué era moderno. «Nuestro norte es el sur», escribió.

La Tierra flota en el espacio. Allí no hay arriba ni abajo. Alguien decidió poner el norte arriba, y los demás colgamos el mapa.

El martes, el mapa seguía allí. Bruno había puesto Noruega abajo del todo, con un papelito: «Por fin calor».
V ¿Qué quiere decir Nora con «¿Respecto a qué?»? | que no hay una posición correcta | que no ha oído bien a Bruno | que el mapa es viejo | que Bruno tiene razón || I forhold til hva? Opp og ned er noe vi har blitt enige om.
V ¿Qué le cansaba a Torres García? | ver que todos copiaban a Europa | dibujar mapas para otros | el frío de Montevideo | pasar los inviernos en París || Kunstnerne så alltid mot Paris for å finne ut hva som var moderne.
V ¿Qué significa «Nuestro norte es el sur»? | que su referencia debe ser su propia tierra | que el clima ha cambiado | que se ha perdido | que Uruguay está cerca de Noruega || <El norte> betyr også mål, retning i livet.
V ¿Por qué escribe Bruno «Por fin calor»? | Porque en su broma Noruega está ahora en el sur. | Porque es verano. | Porque la clase tiene calefacción nueva. | Porque quiere irse a vivir a Uruguay en invierno. || Sør forbinder han med varme. Det er en spøk.
V ¿Cómo enseña Nora? | Hace pensar con una pregunta. | Explica todo desde el principio. | Lee un libro en voz alta. | Castiga a Bruno. || Hun henger opp kartet uten å si noe og svarer med et spørsmål.
S El dibujo es de un artista argentino. | F || Han var fra Uruguay.`);
const SAA = samtaler(`@ På museet. Vennen din har sett på et helt hvitt lerret i ti minutter.
Amiga: ¿Qué ves tú?
Tú: …
= De momento, blanco. ¿Y tú, qué has encontrado? | Nada, es que tengo los ojos cerrados desde ayer. | Sí, yo también quiero uno con leche. || Du kan være ærlig og nysgjerrig samtidig.
@ Et familiemedlem ser på et abstrakt bilde.
Tío: Esto lo hace mi hijo de tres años.
Tú: …
= Puede ser. Pero ¿te has fijado en los colores? | Tu hijo tiene tres años, sí. | Entonces debería estar en la cárcel por ladrón. || Ta innvendingen på alvor, og vis noe konkret.
@ Du går for nær et maleri.
Vigilante: Joven, un paso atrás, por favor.
Tú: …
= Perdone, no me había dado cuenta. | Es que no me gusta nada bailar salsa. | No, gracias, estoy bien aquí. || <Darse cuenta> = legge merke til, oppdage.
@ Læreren spør om Goyas røde gutt.
Profesora: ¿Qué te transmite el cuadro?
Tú: …
= Inquietud. Los gatos parecen estar esperando el momento de saltar. | Mide más de un metro. | Goya nació en 1746. || Spørsmålet gjelder opplevelsen. Gi følelsen, og pek på det som skaper den.
@ Foran et bygg med svært skrå vegger.
Jonas: ¿Está torcido o soy yo?
Tú: …
= Está torcido. El arquitecto cobró por eso. | Eres tú, tienes que peinarte antes de salir. | No, está en Bilbao. || <Torcido> = skjev. Litt tørr humor er lov foran moderne arkitektur.
@ I museumsbutikken.
Dependienta: ¿Le ha gustado la exposición?
Tú: …
= Mucho, sobre todo la última sala. | No, solo quiero mirar. | Son doce euros con cincuenta, gracias. || <Sobre todo> = særlig. Nevn gjerne noe bestemt.`);
const FAA = snakk(`Beskriv et bilde du har hjemme. | En mi cuarto tengo un cartel con un faro. Al fondo hay una tormenta y en primer plano se ve una barca muy pequeña. | På rommet mitt har jeg en plakat med et fyr. I bakgrunnen er det uvær, og i forgrunnen ser man en veldig liten båt. | sa hvor det henger ; brukte al fondo eller en primer plano ; nevnte minst to ting i bildet
Et maleri av Goya viser en gutt i rød drakt, en fugl i snor og tre katter i mørket. Beskriv det for en som ikke ser bildet. | En el centro hay un niño con un traje rojo. Tiene un pájaro atado a una cuerda y, a la izquierda, tres gatos lo miran desde la sombra. | I midten er det en gutt med rød drakt. Han har en fugl bundet i en snor, og til venstre ser tre katter på den fra skyggen. | begynte i midten ; brukte a la izquierda eller a la derecha ; holdt deg til det man ser
Goya malte en gutt i rødt med en fugl i snor, og tre katter som stirrer på fuglen. Tolk bildet. | Creo que el cuadro habla de la infancia. Los gatos podrían representar los peligros que el niño todavía no ve. | Jeg tror bildet handler om barndommen. Kattene kan kanskje forestille farene gutten ikke ser ennå. | brukte creo que, quizás eller podría ; pekte på noe i bildet som støtter tolkningen
Fortell om en bygning du liker eller ikke liker. | No me gusta el ayuntamiento de mi pueblo. Parece una caja de zapatos, pero por dentro tiene mucha luz. | Jeg liker ikke rådhuset på hjemstedet mitt. Det ligner en skoeske, men inni er det mye lys. | sa hva den ligner (parece) ; sa noe om materiale, lys eller form ; begrunnet meningen
Svar: ¿Una obra de arte tiene que ser bonita? | No creo que tenga que ser bonita. A veces una obra fea me hace pensar más que una bonita. | Jeg tror ikke den må være pen. Noen ganger får et stygt verk meg til å tenke mer enn et pent. | svarte tydelig ; ga en grunn eller et eksempel ; brukte no creo que + konjunktiv, eller creo que`);
const OAA = OV(obank(`I forgrunnen er det tre katter. | En primer plano hay tres gatos. = Hay tres gatos en primer plano. = En primer plano se ven tres gatos. = En primer plano vemos tres gatos. | están/fondo || <Hay> når du nevner noe for første gang.
Maleriet er malt av Goya. | El cuadro fue pintado por Goya. = El cuadro está pintado por Goya. = El cuadro lo pintó Goya. = Goya pintó el cuadro. = El cuadro es de Goya. | para/estaba || Passiv med <por>. <El cuadro lo pintó Goya> er vanligst i dagligtale.
Hva forestiller bildet? | ¿Qué representa el cuadro? = ¿Qué representa la imagen? = ¿Qué representa la pintura? = ¿Qué muestra el cuadro? | cuál/es || <Representar> = framstille.
Den røde fargen vekker oppmerksomhet. | El color rojo llama la atención. = El rojo llama la atención. = Llama la atención el color rojo. = Llama la atención el rojo. | hace/a || Fast uttrykk: <llamar la atención>.
Det kunne symbolisere frihet. | Podría simbolizar la libertad. = Podría simbolizar libertad. = Podría representar la libertad. = Puede simbolizar la libertad. = Puede que simbolice la libertad. | puede ser/es || <Podría> + infinitiv.
Bygningen ligner et skip. | El edificio parece un barco. = El edificio se parece a un barco. = El edificio tiene forma de barco. | es/como || <Parecer un barco> eller <parecerse a un barco>.
Det gjør meg rolig. | Me da tranquilidad. = Me transmite calma. = Me tranquiliza. = Me relaja. = Me da paz. = Me calma. = Me da calma. = Me transmite tranquilidad. | soy/hago || Følelser som noe gir deg: <me da>, <me transmite>.
Jeg ble stående foran maleriet i en halvtime. | Me quedé media hora [delante del/frente al/ante el] cuadro. = Me quedé [delante del/frente al/ante el] cuadro media hora. = Me quedé [delante del/frente al/ante el] cuadro durante media hora. = Estuve media hora [delante del/frente al/ante el] cuadro. = Me quedé de pie media hora delante del cuadro. = Estuve de pie media hora [delante del/frente al/ante el] cuadro. = Estuve de pie [delante del/frente al/ante el] cuadro media hora. = Estuve de pie [delante del/frente al/ante el] cuadro durante media hora. | quedaba/una || <Media hora>, uten <una>.`));
const BAR = bildeopp("es-mural", `1-2 X muralista | Está arriba y tiene un pincel en la mano. | Hun står oppe og har en pensel i hånda. || Den som maler veggen: <la muralista>.
1-3 X pintura | Está en los cubos, lista para usar. | Den står i bøttene, klar til bruk. || Malingen: <la pintura>. Samme ord betyr også «maleri».
2-4 X andamio | Sin él, sería imposible llegar a la parte más alta. | Uten det ville det vært umulig å nå helt opp. || Stillaset: <el andamio>.
2-4 X mural | Lo ven todos los que pasan por la calle, y no hay que pagar entrada. | Alle som går forbi på gata, ser det, og man betaler ikke inngang. || Veggmaleriet: <el mural>.
4-5 X andamio | Se monta antes de empezar y se quita al terminar la obra. | Det settes opp før man begynner, og tas bort når verket er ferdig. || Stillaset: <el andamio>. <La obra> = verket.
1-2 S El mural ya está terminado. | F || Til høyre er veggen fortsatt nesten tom, med bare noen streker.
1-3 S En el mural se ve a una mujer con flores en el pelo. | V || <Flores en el pelo> = blomster i håret.
2-4 S Detrás de la planta se ve la luna. | F || Det er sola: <el sol>. Strålene går ut til alle sider.
3-5 S La muralista está pintando un pájaro. | V || Øverst til høyre, akkurat der penselen er.
3-5 S Abajo, en la acera, hay dos personas de espaldas. | F || De to på fortauet står med ansiktet mot oss. <De espaldas> = med ryggen til.
1-3 G Til høyre for kvinnen er det en stor sol. | [A la derecha de|A la izquierda de|Debajo de] la mujer hay un sol enorme. || <A la derecha de> = til høyre for.
2-4 G Hun maler fuglen blå og grønn. | Pinta el pájaro [de|a|por] azul y verde. || Det heter <pintar de> + farge.
3-5 G Hun har malt siden klokka åtte. | Lleva [pintando|pintado|pintar] desde las ocho. || <Llevar> + <-ando>: noe som har vart en stund og fortsatt pågår.
3-5 O I midten er det en stor sol. | En el [centro/medio] hay un sol [grande/enorme/muy grande]. = En el [centro/medio] hay un gran sol. = Hay un sol [grande/enorme/muy grande] en el [centro/medio]. = Hay un gran sol en el [centro/medio]. | está || <Hay> + <un>: noe som finnes i bildet. Foran ordet blir <grande> til <gran>.
4-5 O Veggmaleriet er ikke ferdig ennå. | El mural [todavía/aún] no está [terminado/acabado/listo]. = El mural no está [terminado/acabado/listo] [todavía/aún]. = [Todavía/Aún] no está [terminado/acabado/listo] el mural. = [Todavía/Aún] el mural no está [terminado/acabado/listo]. | es/terminada || Resultatet av noe man har gjort: <estar> + partisipp.
4-5 O Jeg tror at kvinnen tar vare på planten. | (Yo) [creo/pienso] que la mujer [cuida/está cuidando/protege/está protegiendo] la planta. = (Yo) [creo/pienso] que la mujer [cuida de/está cuidando de] la planta. | cuide/a || <Creo que> gir indikativ: <cuida>.`);
tema("es11-arte", "Den spansktalende verden", "Kunst og arkitektur", "🖼️", "Å beskrive, tolke og si hva du opplever, foran malerier, bygninger og et gulv laget av våpen.", GAR, par2("escultura = estatua ; inquietante = perturbadora ; representa = muestra"), () => [
  { t: "Gå fram i tre trinn: først det alle kan se, så det du tror det betyr, til slutt det du selv opplever.", f: bokser([["<En el centro hay un niño de rojo.>", "Beskriv: <hay, se ve, al fondo>", "bla"], ["<Los gatos podrían representar un peligro.>", "Tolk: <podría, quizás, creo que>", "oransje"], ["<Me inquieta, pero me gusta.>", "Opplev: <me da, me transmite, me inquieta>", "gronn"]]) },
  { t: "Prøv på dette. Hva ser du først? Hva ser kattene på? Hva skjer om ti sekunder?", f: F.kunstverk("manuel", { tittel: true, maks: 360 }) },
  { t: "Hvor i bildet?", f: tab([["Spansk", "Norsk"], ["<en primer plano>", "i forgrunnen"], ["<al fondo>", "i bakgrunnen"], ["<en el centro>", "i midten"], ["<a la izquierda> / <a la derecha>", "til venstre / til høyre"], ["<arriba> / <abajo>", "oppe / nede"]]) },
  { t: "Et veggmaleri kan verken henges i stua eller selges til en samler. I Mexico betalte staten fra 1920-årene kunstnere for å male landets historie på offentlige vegger, så også de som ikke kunne lese, skulle forstå den. Maleriet her er oppdiktet.", f: F.bilde("es-mural", { navn: true }) },
  { t: "En bygning beskrives med form, materiale, lys og det den minner om: <Los arcos se repiten>, <es de mármol>, <la luz entra desde el patio>, <parece un bosque de piedra>.", f: F.kunstverk("alhambra", { tittel: true, maks: 420 }) },
  { t: "Kunsten i Amerika begynte ikke i 1492. Denne krukka fra Peru er over tusen år gammel og ligner et bestemt menneske.", f: F.kunstverk("moche", { tittel: true, maks: 260 }) },
  { t: "Skriv forsiktig når du tolker, for ingen har fasiten: <quizás>, <podría>, <parece que>. Men pek alltid på noe i verket: <lo digo por los gatos>." }
], [[ARP.par(3), forst(PAA, 0, 6), IBM, ARD.sorter(2, 3), replikk(SAA)], [av(PAA), kunstspm, IBM, medArk(TAA), replikk(SAA), ARP.a], [av(PAA), kunstspm, ARD.sorter(3, 2), medArk(TAA), OAA.bygg, FAA(false)], [av(PAA), kunstspm, ARD.hvilke, medArk(TAA), OAA.bygg, OAA.skriv, FAA(true)], [OAA.skriv, av(PAA), medArk(TAA), FAA(true)]], .65, BAR);
}
