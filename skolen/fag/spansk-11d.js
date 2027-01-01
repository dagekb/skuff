/* Skolen: spansk, VG1. Kunne bruke det. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-11.js. */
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
const tema = (id, kap, navn, ikon, om, G, ekstra, forklar, egne, andel = .55) => { const g = grader(egne); ferd({ id, kap, navn, ikon, om, forklar, oppgave: (n, r) => r.sjanse(andel) ? g(n, r) : medOgsaa(F.es.gloser(G, n, r), G, ekstra), rask: (r, n) => F.es.raskGlose(G, r, n) }); };
const tab = (l, o) => F.tabell(l.map(r => r.map(e)), o);

/* ==================== Lytte ==================== */
const LYL = tekster(`# Contestador
~ el taller = verkstedet · el freno = bremsen · la pieza = delen · recoger = hente
Hola, soy Ramón, del taller. Le llamo por su bicicleta. La buena noticia es que los frenos ya funcionan. La mala es que falta una pieza del cambio y no llega hasta el jueves. Puede recogerla el viernes a partir de las cuatro. Son treinta y ocho euros. Ah, y una cosa más: dentro de la bolsa había medio bocadillo. Lo hemos tirado. Un saludo.
V ¿Cuándo estará lista la bici? | el viernes por la tarde | el jueves por la mañana | hoy a las cuatro | mañana || <El viernes a partir de las cuatro.> Torsdag kommer bare delen.
V ¿Qué problema queda por resolver? | Falta una pieza. | Los frenos no funcionan. | La rueda está rota. | El taller está cerrado. || Bremsene er i orden, men det mangler en del til giret.
A ¿Cuánto cuesta la reparación? Skriv tallet. | 38 | euros || <Treinta y ocho euros.>
V ¿Qué han hecho con el bocadillo? | Lo han tirado. | Se lo han comido entre todos. | Lo han guardado. | Lo han metido en la nevera. || <Lo hemos tirado> = vi har kastet den.

# Aviso en el instituto
~ el simulacro = øvelsen · el patio = skolegården · cuando suene la alarma = når alarmen går · tardar = bruke tid
Buenos días. Hoy, a las once y veinte, haremos un simulacro de incendio. Cuando suene la alarma, salid por la escalera de la izquierda, sin correr y sin volver a por los móviles. Sí, sin los móviles. El punto de encuentro es el campo de fútbol, no el patio. El año pasado tardamos nueve minutos. Los bomberos dicen que deberíamos tardar cuatro. El grupo de segundo B, por favor, que esta vez salga. Gracias.
V ¿Qué va a pasar a las once y veinte? | una práctica de emergencia | un partido | un incendio real | una reunión || <El simulacro de incendio> = brannøvelsen.
V ¿Dónde se reúnen los alumnos? | en el campo de fútbol | en el patio | en la escalera | en la puerta || <El campo de fútbol, no el patio.>
V ¿Cuál es el objetivo este año? | salir más rápido | salir corriendo | no asustar a los profesores | llamar a los bomberos || I fjor tok det ni minutter, og det burde ta fire.
V ¿Qué pasó el año pasado con segundo B? | No salieron. | Salieron los primeros y ganaron. | Llamaron a los bomberos. | Perdieron los móviles. || «At de denne gangen går ut»: I fjor ble de altså sittende.

# La voz de Camila
~ pinchar = punktere · arrodillarse = knele · el charco = sølepytten · el cirujano = kirurgen
¡No te lo vas a creer! Iba en la bici por la carrera Séptima, tranquila, y pinché. Llovía, claro, porque en Bogotá llueve cuando pinchas. Entonces paró un señor en una bici carísima, todo de blanco. Pensé: este ni me mira. Pues se arrodilló en un charco y me cambió la rueda en cinco minutos. Le di las gracias y le pregunté si era mecánico. Me dijo que no, que era cirujano. «Lo suyo ha sido más fácil», me dijo, «no se movía».
V ¿Qué le pasó a Camila? | Se le rompió una rueda. | Se cayó. | Perdió la bici. | Llegó tarde. || <Pinché> = jeg punkterte.
V ¿Qué pensó al principio del señor? | que no la iba a ayudar | que era médico | que era simpático | que se caería || <Este ni me mira> = han der ser ikke på meg engang.
V ¿En qué trabaja el señor? | en un hospital | en un taller | en una tienda de bicis | en la limpieza || <El cirujano> = kirurgen.
V ¿Por qué dice el señor que ha sido fácil? | Porque la rueda no se movía. | Porque ya no llovía nada. | Porque Camila le ayudó. | Porque tenía prisa. || En spøk: Pasienter kan bevege seg, det gjør ikke hjulet.

# Visita guiada
~ el claustro = klostergangen · la cisterna = vanntanken · la leyenda = sagnet · callar = tie
Bienvenidos al monasterio. La visita dura cincuenta minutos. Pueden hacer fotos en todo el edificio, menos en la biblioteca. Como ven, el claustro tiene cuarenta columnas. Los monjes contaban una leyenda: si uno daba tres vueltas sin hablar, encontraba la respuesta a su problema. No sé si es verdad. Yo trabajo aquí desde hace dieciocho años y nunca he visto a un grupo capaz de callar durante tres vueltas. Empezamos por la cisterna. Cuidado con la cabeza.
V ¿Dónde están prohibidas las fotos? | en la biblioteca | en el claustro | en todo el edificio | en la cisterna || <Menos en la biblioteca> = unntatt i biblioteket.
V Según la leyenda, ¿qué hay que hacer? | caminar en silencio | contar columnas | rezar tres veces | beber agua || Tre runder uten å si noe.
V ¿Qué opina la guía de los grupos? | que hablan demasiado | que hacen muchas preguntas inteligentes | que llegan tarde | que son muy educados || Hun har aldri sett en gruppe som klarte å tie.
S La visita termina en la cisterna. | F || <Empezamos por la cisterna> = vi begynner der.

# En la radio: la llamada del oyente
~ el oyente = lytteren · el loro = papegøyen · el vecino = naboen · el timbre = ringeklokka
Hola, llamo desde Murcia. Ustedes preguntan qué ruido nos molesta más, ¿no? Pues a mí, el loro del tercero. El loro no canta: imita el timbre de mi puerta. Lo hace perfecto. Me levanto unas quince veces al día. He puesto un timbre nuevo, con otra música. Tardó dos días en aprenderlo. Lo peor es que ayer vino mi hija de sorpresa, llamó cuatro veces y no le abrí. Estaba convencido de que era el loro.
V ¿Qué hace el loro? | Imita un timbre. | Canta por la noche. | Habla con su hija. | Abre la puerta. || <Imita el timbre de mi puerta.>
V ¿Qué hizo el hombre para solucionarlo? | Cambió el timbre. | Habló con el vecino del tercero. | Llamó a la policía. | Compró otro loro. || Han kjøpte ny ringeklokke, og det holdt i to dager.
V ¿Por qué no abrió a su hija? | Creía que era el loro. | Estaba enfadado. | No estaba. | Tenía miedo. || <Estaba convencido de que era el loro.>
A ¿Cuántas veces llamó la hija? Skriv tallet. | 4 | veces || <Llamó cuatro veces.> Tallet 15 er noe annet.

# Mensaje de una profesora de intercambio
~ el vuelo = flyet · el pasaporte = passet · el puerto = havna · la cazadora = jakka
Hola a todos, os escribo… bueno, os hablo, porque no encuentro las gafas. Tres cosas para el viaje a Cádiz. Primera: nos vemos en el aeropuerto a las cinco y cuarto. De la mañana. Segunda: cada uno lleva su pasaporte. No vuestra madre: vosotros. Tercera: en abril hace sol, pero también hace mucho viento, así que traed una cazadora y dejad el paraguas, que no sirve para nada. Si alguien tiene una duda, que me llame. Si alguien ha visto mis gafas, también.
V ¿A qué hora se ven? | muy temprano por la mañana | a las cinco de la tarde | al mediodía | no lo dice || <A las cinco y cuarto. De la mañana.>
V ¿Por qué no hace falta el paraguas? | por el viento | porque nunca llueve en abril | porque hace sol | porque pesa || Paraply er til ingen nytte i så mye vind.
V ¿Por qué manda un audio? | Porque no ve bien sin gafas. | Porque no sabe escribir. | Porque tiene prisa. | Porque está en Cádiz. || Hun finner ikke brillene sine.
F ¿Qué tienen que llevar los alumnos? | el pasaporte ; una cazadora | el paraguas ; las gafas de la profesora || Pass og vindtett jakke.

# Dos hermanas y una herencia
~ la herencia = arven · el reloj de pared = veggklokka · atrasar = gå for sakte · el valor = verdien
Cuando murió mi abuela, mi hermana y yo nos repartimos sus cosas sin discutir. Menos el reloj de la cocina. Las dos lo queríamos, y es un reloj feo, que además atrasa diez minutos al día. Al final llegamos a un acuerdo: seis meses en mi casa y seis en la suya. Nadie más lo entiende. Mi marido dice que compremos uno igual. Pero ese no llegaría tarde a todo, como mi abuela.
V ¿Por qué discutieron las hermanas? | por un reloj | por la casa de la abuela | por dinero | por un marido || <Menos el reloj> = bortsett fra klokka.
V ¿Qué solución encontraron? | tenerlo por turnos | comprar otro igual | venderlo | dejarlo en la cocina de la abuela || Seks måneder hos hver.
V ¿Por qué no quiere uno nuevo? | Porque el viejo le recuerda a la abuela. | Porque los nuevos son caros. | Porque el viejo es bonito. | Porque el nuevo atrasa. || Klokka er alltid for sen, akkurat som bestemoren var.
S El reloj tiene mucho valor económico. | N || Det står bare at den er stygg og går feil. Verdien for dem er minnet.

# Entrevista a una panadera
~ la masa = deigen · el barrendero = gatefeieren · el amanecer = soloppgangen · el cliente = kunden
¿Que cuándo me levanto? A las tres. Todo el mundo me dice «qué horror», y es verdad: las dos primeras semanas son un horror. Después descubres que la ciudad a esa hora es tuya. Conozco al barrendero, a dos taxistas y a un señor que pasea un galgo que tampoco duerme. Lo que no me gusta es el sábado por la noche. Mis amigos salen a la hora a la que yo me levanto. A veces los veo volver, y me compran el primer pan del día. Ese pan se lo regalo.
V ¿A qué hora empieza su día? | a las tres de la madrugada | a las seis | al amanecer | a las tres de la tarde || <A las tres> = klokka tre om natta.
V ¿Qué le gusta de su horario? | la ciudad vacía | que los sábados puede salir | que duerme mucho | que gana más || <La ciudad a esa hora es tuya> = byen er din.
V ¿Qué es lo peor? | el sábado por la noche | madrugar los lunes en invierno | el barrendero | el pan quemado || Da skal vennene ut, mens hun skal på jobb.
V ¿Qué muestra el final? | que quiere a sus amigos | que el pan de ese día está malo | que necesita más clientes | que va a cerrar || Hun gir dem det første brødet gratis.

# Pronóstico del tiempo, con opiniones
~ la niebla = tåka · la costa = kysten · despejado = skyfritt · bajar = synke · tender la ropa = henge opp klær
Y vamos con el tiempo. Mañana, niebla por la mañana en el interior y cielos despejados en la costa. Las temperaturas bajan cinco grados, así que se acabó lo de ir en camiseta. El jueves lloverá en el norte. En el sur, no, y ya van cuarenta y un días. Los agricultores no están de broma. El fin de semana es un misterio: un modelo dice sol y el otro, tormenta. Yo voy a tender la ropa el viernes, por si acaso.
V ¿Qué tiempo hará mañana en la costa? | cielo sin nubes | niebla todo el día | lluvia | tormenta || <Cielos despejados> = skyfri himmel.
V ¿Qué problema hay en el sur? | No llueve desde hace semanas. | Hace demasiado frío. | Hay tormentas cada día. | Hay mucha niebla. || <Ya van cuarenta y un días> = nå er det 41 dager uten regn.
V ¿Qué tiempo hará el fin de semana? | No se sabe seguro. | Lloverá mucho. | Hará sol. | Nevará. || To modeller sier hver sin ting.
V ¿Por qué va a tender la ropa el viernes? | Porque quizás llueva el sábado. | Porque el viernes no trabaja por la tarde. | Porque hará frío. | Porque se lo piden los agricultores. || <Por si acaso> = for sikkerhets skyld.

# Un discurso muy corto
~ el discurso = talen · jubilarse = pensjonere seg · la tiza = krittet · merecer = fortjene · a quien la quiera = til den som vil ha det
Compañeros, compañeras, me han pedido que diga unas palabras. Llevo treinta y seis años en este instituto. He corregido, más o menos, sesenta mil exámenes. En todos ellos he aprendido algo, sobre todo de las respuestas falsas. Un alumno escribió una vez que Napoleón perdió en Waterloo «porque era lunes». Lo suspendí. Hoy creo que merecía medio punto. Gracias por todo. La tiza se la dejo a quien la quiera; nadie la ha usado desde 2011.
V ¿Por qué da el discurso? | Porque se jubila. | Porque empieza a trabajar allí. | Porque ha ganado un premio. | Porque es lunes. || Det sies ikke rett ut, men 36 år, «takk for alt» og krittet som deles ut, er tydelige nok.
V ¿Qué piensa hoy de la respuesta sobre Napoleón? | que no estaba tan mal | que fue la peor de todas | que era correcta | que no la entendió || <Merecía medio punto> = den fortjente et halvt poeng.
V ¿Qué dice la última frase sobre la escuela? | Que ha cambiado. | Que no tiene dinero para tizas. | Que los alumnos roban. | Que cerró en 2011. || Ingen har brukt krittet siden 2011, for nå finnes det andre tavler.
A ¿Cuántos años ha trabajado en el instituto? Skriv tallet. | 36 | años || <Treinta y seis años.>`);
const LYK = lytt(`Hola, soy Marta. Llego diez minutos tarde. Pide una mesa cerca de la ventana. | ¿Qué tiene que hacer la otra persona? | pedir una mesa | abrir la ventana | esperar en la calle || Marta blir ti minutter forsinket, så vennen må be om bordet.
¿El perro? No muerde. El gato, sí. | ¿Con qué animal hay que tener cuidado? | con el gato | con el perro | con los dos || <Morder> = bite. <El gato, sí> = det gjør derimot katten.
El tren a Valencia saldrá de la vía cuatro, no de la vía dos. | ¿De qué vía sale el tren? | de la cuatro | de la dos | de la doce || <La vía> = sporet. Det som står etter <no>, gjelder ikke lenger.
Feliz cumpleaños, abuela. Sí, ya sé que era ayer. Por eso te llamo hoy dos veces. | ¿Cuándo fue el cumpleaños? | ayer | hoy | mañana || <Ya sé que era ayer> = jeg vet at det var i går.
Gira a la derecha en la farmacia y sigue recto. Si ves el río, has ido demasiado lejos. | ¿Qué tiene que hacer quien ve el río? | volver atrás | cruzarlo | girar a la derecha || <Demasiado lejos> = for langt. Da må man snu.
La habitación tiene dos camas, baño y vistas al mar. El mar se ve desde el baño. | ¿Desde dónde se ve el mar? | desde el baño | desde las camas | desde la puerta || <Las vistas al mar> = havutsikt. Den siste setningen avslører hvor.
Son doce con cincuenta. ¿Quiere bolsa? Son diez céntimos más. | ¿Cuánto cuesta todo con la bolsa? | doce con sesenta | doce con cincuenta | doce con cuarenta || 12,50 + 0,10 = 12,60 euro.
El examen es el martes, no el jueves. Repito: el martes. Veo caras tristes. | ¿Cuándo es el examen? | el martes | el jueves | el lunes || Læreren retter dagen og gjentar den.
Hoy comemos lentejas. Mañana, también. Es que he hecho muchas. | ¿Qué comen mañana? | lentejas | pescado con patatas | nada || <Mañana, también> = i morgen også. <Las lentejas> = linsene.
Abrimos a las cinco. Hoy, a las cinco y cuarto, que no encuentro la llave. | ¿A qué hora abren hoy? | a las cinco y cuarto | a las cinco en punto | a las cinco menos cuarto || <Y cuarto> = kvart over.
Se me ha caído el móvil al agua. Te llamo con el de mi madre. | ¿De quién es el móvil que usa? | de su madre | de un amigo | suyo || <El de mi madre> = moren min sin.
Dos entradas para las ocho, por favor. Separadas. Es mi hermano. | ¿Qué asientos quiere? | dos separados | dos juntos, al fondo | uno para su hermano || <Separado> = hver for seg. Søskenkjærlighet.
¿Me oyes? Yo te oigo fatal. Espera, que salgo del túnel. | ¿Dónde está la persona que habla? | en un tren o un coche | en una fiesta | en casa || <El túnel> og dårlig lyd: Personen er på vei et sted.
Uno con leche y uno solo, por favor. Y un vaso de agua para el perro. | ¿Dónde está? | en una cafetería | en el veterinario | en un museo || <Uno solo> = en svart kaffe.
No cuelgues. No cuelgues. Ha colgado. | ¿Qué ha pasado? | La llamada se ha terminado. | Ha puesto un cuadro en la pared. | El móvil está roto. || <Colgar> = legge på (og henge opp).
Siéntate donde quieras, menos ahí. Ahí se sienta el gato. | ¿Qué no puede hacer? | sentarse en un sitio concreto | sentarse con las demás personas | tocar al gato || <Menos ahí> = bortsett fra der.
Dicen que la película es corta. Duró dos horas y cuarto. La siesta, también. | ¿Qué hizo durante la película? | durmió | se rio mucho | salió del cine || Luren varte like lenge som filmen.
Si llega antes que yo, dile que las llaves están donde siempre. Él ya sabe. | ¿Qué sabe la otra persona? | dónde están las llaves | a qué hora llega | quién llama || <Donde siempre> = der de pleier å være.
Se vende guitarra. Casi nueva. Usada una sola vez, en una cena. No volverá a ocurrir. | ¿Por qué la vende? | La experiencia fue mala. | Necesita dinero. | Tiene otra guitarra. || <No volverá a ocurrir> = det skal ikke skje igjen. Noen angrer.
Hoy no hay pescado. Bueno, sí hay, pero no se lo recomiendo. | ¿Qué quiere decir el camarero? | El pescado no está bueno hoy. | El pescado es caro. | No queda pescado. || Ærlig kelner. <No se lo recomiendo> = jeg anbefaler det ikke.
Perdona que te llame a estas horas. ¿Dormías? No, claro, ya no. | ¿Qué hora es, probablemente? | muy tarde | mediodía | la hora de comer || <A estas horas> = på denne tida av døgnet.
Os he puesto un siete. Iba a poneros un nueve, pero en la página tres me dais las gracias por «leer hasta aquí». | ¿Qué le pareció a la profesora la frase de la página tres? | poco adecuada | la mejor parte del trabajo | demasiado larga || <Iba a poneros un nueve> = jeg skulle gi dere ni. Frasen kostet to poeng.
Mi hermano dice que no ronca. Tenemos grabaciones. Tenemos público. | ¿Qué es verdad? | El hermano ronca. | El hermano es cantante. | El hermano duerme poco. || <Roncar> = snorke. Det finnes opptak og vitner.
Ese asiento está ocupado. No, no por una persona: por una tarta. Es una historia larga. | ¿Qué hay en el asiento? | un pastel | una persona | una maleta || <La tarta> = kaka. <Ocupado> = opptatt.
Yo no digo que cocine mal. Digo que el perro tampoco quiso. | ¿Qué opina de la comida? | que no está buena | que es comida para perros | que está riquísima || <Tampoco quiso> = ville heller ikke ha. Da var det flere som takket nei.
Claro que puedes venir. Avísame una hora antes, que tengo que fingir que vivo así de ordenado. | ¿Cómo está la casa normalmente? | desordenada | muy limpia y ordenada | vacía || <Fingir> = late som. Han trenger en time på å rydde.
Mi vecina dice que no escucha detrás de las puertas. Me lo dijo cuando yo todavía no le había preguntado nada. | ¿Qué hace la vecina, probablemente? | escucha a los demás | habla muy poco | cierra bien la puerta || Den som nekter før noen har spurt, røper seg.
Gracias por la visita. Mira, tu paraguas es ese, el azul. Y el abrigo está aquí. | ¿Qué quiere la persona? | que la visita se vaya | que la visita se quede a cenar | que le presten un paraguas || Ingen sier «gå», men paraplyen og frakken sier det.`);
const LYDI = diktat(`Hoy no tengo clase. | Jeg har ikke time i dag.
Este café está frío. | Denne kaffen er kald.
¿A qué hora sale el barco? | Når går båten?
Ayer llovió todo el día. | I går regnet det hele dagen.
¿Me pasas el agua, por favor? | Kan du sende meg vannet?
Mi prima vive en Quito. | Kusina mi bor i Quito.
¿Dónde has puesto las llaves? | Hvor har du lagt nøklene?
Me duele un poco la cabeza. | Jeg har litt vondt i hodet.
Vamos a la playa el domingo. | Vi skal til stranda på søndag.
Nunca he estado en Cuba. | Jeg har aldri vært på Cuba.
Espera un momento, ya voy. | Vent et øyeblikk, jeg kommer.
¿Quedamos a las siete en la plaza? | Skal vi møtes klokka sju på torget?
No me acuerdo de su nombre. | Jeg husker ikke navnet hennes.
El autobús acaba de salir. | Bussen har akkurat gått.
Me gustaría hablar con la directora. | Jeg vil gjerne snakke med rektor.
Mi hermano volvió a perder las llaves. | Broren min mistet nøklene igjen.
Cuando llegamos, la tienda ya estaba cerrada. | Da vi kom fram, var butikken alt stengt.
Espero que te guste el regalo. | Jeg håper du liker gaven.
No creo que llueva esta tarde. | Jeg tror ikke det kommer til å regne i ettermiddag.
Se lo dije ayer, pero no me escuchó. | Jeg sa det til ham i går, men han hørte ikke etter.
Llevamos dos horas esperando el tren. | Vi har ventet på toget i to timer.
Aunque estaba cansada, siguió bailando. | Selv om hun var sliten, fortsatte hun å danse.
Quiero que me expliques qué ha pasado. | Jeg vil at du skal forklare meg hva som har skjedd.
Si tengo tiempo, aprenderé otra lengua. | Hvis jeg får tid, skal jeg lære et språk til.
Cuando éramos pequeños, nos daban miedo los payasos. | Da vi var små, var vi redde for klovner.
Ojalá haga sol el sábado. | Måtte det bli sol på lørdag.
El libro que me dejaste es buenísimo. | Boka du lånte meg, er kjempegod.
Es importante que lleguéis a tiempo. | Det er viktig at dere kommer i tide.
Nadie me había hablado nunca tan claro. | Ingen hadde noen gang snakket så rett ut til meg.`);
const LYS = spm(`V No has entendido nada. ¿Qué dices? | Perdona, ¿puedes repetirlo? | De nada, hasta luego. | Yo también, muchas gracias. | Claro, con mucho gusto. || <Repetir> = gjenta. Et ærlig spørsmål er bedre enn et nikk.
V La otra persona habla muy rápido. ¿Qué le pides? | que hable más despacio | que hable más alto | que hable con otra persona | que hable menos || <Más despacio> = saktere. <Más alto> = høyere.
V ¿Qué número es «setenta»? | 70 | 60 | 17 | 7 || <Siete> → <setenta>, <seis> → <sesenta>. Hør etter t-en.
V ¿Qué número es «quinientos cinco»? | 505 | 555 | 550 | 1505 || <Quinientos> = 500. Det ligner ikke på <cinco>, så lær det for seg.
v Noen sier <pues…>, <bueno…> og <a ver…>. Hva gjør de? | vinner tid | blir ferdige | er uenige med deg | tar farvel || Pauseordene gir den som snakker, tid til å tenke. Og deg tid til å henge med.
V «Venga, hasta luego.» ¿Qué hace la persona? | se despide | pide algo | llega a una fiesta | se enfada || <Venga> = greit da, kom igjen. I Spania er det vanlig på slutten av en samtale.
v Du skal høre en værmelding. Hva er lurest å gjøre først? | Tenke på hvilke ord som kan komme | Slå opp alle ord om været og skrive dem ned | Hoppe over overskriften | Skrive ned alt du hører || Forventer du ord som <lluvia, grados, viento>, kjenner du dem lettere igjen.
V Alguien dice: «No, qué va». ¿Qué significa? | que no | que sí | adónde va | que se va || <¡Qué va!> = nei, slett ikke.
V ¿Qué palabra anuncia una idea contraria? | sin embargo | además | por eso | es decir || <Sin embargo> = likevel. Da kommer det ofte noe viktig.
V ¿Qué expresión usa alguien cuando corrige lo que acaba de decir? | o sea, quiero decir | por supuesto | en resumen | por ejemplo || <O sea, quiero decir …> = altså, jeg mener …
V ¿Qué expresión anuncia el final? | en resumen | para empezar | en primer lugar | por un lado || <En resumen> = kort sagt.
C Hva forteller småordene? | añade algo: además ; también / da la causa: porque ; como / contradice: pero ; en cambio || Småordene er veiskilt når det går fort.
v I rask tale høres <para allá> ofte ut som … | «pa'llá» | «paella» | «payaso» | «por ahí» || <Para> blir ofte <pa'> i muntlig spansk. Det skrives helt ut i vanlige tekster.
v En fra Sevilla sier noe som høres ut som «ehtá cansao». Hva er det? | <está cansado> | <esta canción> | <es tan caro> | <estaba casado> || I sør i Spania blir <s> ofte en pust, og <-ado> blir <-ao>.
v En fra Buenos Aires sier noe som høres ut som «sho me shamo». Hva er det? | <yo me llamo> | <sólo me llama> | <ya me voy> | <lo mismo> || I Argentina uttales <y> og <ll> som norsk «sj».
f Hva er lurt når du mister tråden i et opptak? | Lytte videre ; Gripe fatt i neste ord du kjenner ; Notere ett stikkord | Stoppe ved hvert ukjent ord ; Gi opp resten || Det du mistet, blir ofte sagt en gang til med andre ord.
V «Ya te digo.» ¿Qué significa en una conversación? | que está totalmente de acuerdo | que te lo va a decir mañana | que no sabe qué decir | que te calles || <Ya te digo> = det kan du si. Brukes når man er enig.
V «¡Anda ya!» ¿Qué expresa? | No me lo creo. | Camina más rápido, por favor. | Ya hemos llegado. | Vete a casa. || <¡Anda ya!> = gi deg! Man tror ikke på det man hører (Spania).`);
ferd({ id: "es11-lytt", kap: "Kunne bruke det", navn: "Lytte til lengre tale", ikon: "🎧", om: "Talemeldinger, radio og omvisninger i vanlig fart, og hva som blir sagt uten å bli sagt.", forklar: () => [
  { t: "Du trenger ikke forstå hvert ord. Bestem deg først for hva du lytter etter: **hovedsaken**, en **detalj** (tid, sted, tall) eller **tonen**." },
  { t: "Småordene er veiskilt. De sier hva som kommer:", f: tab([["Hører du", "… kommer det"], ["<pero, sin embargo, en cambio>", "noe motsatt"], ["<o sea, es decir>", "det samme med andre ord"], ["<además, también>", "mer av det samme"], ["<total, en resumen>", "konklusjonen"]]) },
  { t: "I rask tale smelter ordene sammen. Slik skrives det, og omtrent slik høres det ut i dagligtale:", f: tab([["Skrevet", "Ofte hørt"], ["<para allá>", "pa'llá"], ["<está cansado>", "está cansao"], ["<¿qué has hecho?>", "¿quéshecho?"]]) },
  { t: "Lytt to ganger med ulik oppgave. Første gang: Hvem snakker, til hvem, og hvorfor? Andre gang: svaret på spørsmålet." },
  { t: "Det viktigste står ofte mellom linjene. Her sier ingen rett ut at fisken er dårlig:", f: prat([["Camarero", "Hoy no hay pescado."], ["Camarero", "Bueno, sí hay, pero no se lo recomiendo."]], ["I dag har vi ikke fisk.", "Jo, vi har, men jeg anbefaler den ikke."]) }
], oppgave: grader([[LYK, LYK, LYDI, medLyd(LYL), forst(LYS, 0, 9)], [LYK, medLyd(LYL), LYDI, av(LYS)], [medLyd(LYL), LYK, av(LYS), LYDI], [medLyd(LYL), LYK, LYDI, av(LYS)], [medLyd(LYL), medLyd(LYL), LYDI, LYK, av(LYS)]]) });

/* ==================== Samtale på sparket ==================== */
const SPO = samtaler(`@ Læreren spør deg om noe du ikke er forberedt på.
Profesora: ¿Y tú qué opinas de esto?
Tú: …
= Pues… déjeme pensar un momento. Creo que depende. | No sé. | Opino que sí, que usted es profesora desde hace muchos años. || <Déjeme pensar> = la meg tenke (høflig). Du kjøper tid uten å bli stum.
@ Du mistet tråden i en samtale.
Hugo: … y por eso al final no lo hicimos, ¿sabes?
Tú: …
= Perdona, me he perdido. ¿Qué es lo que no hicisteis? | Sí, claro, ja, ja. | No, yo no sé hacerlo, pero mi hermano sí sabe. || <Me he perdido> = jeg falt av. Spør om akkurat det du mangler.
@ To venner snakker i munnen på hverandre, og du vil inn.
Lucía: ¡Y además el árbitro estaba ciego!
Tú: …
= Perdón que os interrumpa, pero yo vi el partido y fue falta. | Silencio todos, que ahora hablo yo y no habéis dejado hablar a nadie. | El árbitro necesita gafas nuevas, azules o verdes. || <Perdón que os interrumpa> = unnskyld at jeg avbryter. Høflig, men du får ordet.
@ Du er helt uenig.
Bruno: El mejor invento de la historia es el microondas.
Tú: …
= Hombre, yo no diría tanto. ¿Y la rueda? | Tienes razón en todo, como siempre, y ya no tengo nada que añadir. | Mi abuela tiene uno en la cocina. || <Yo no diría tanto> = så langt ville jeg ikke gått. Et moteksempel gjør uenigheten lett å svare på.
@ Den andre har misforstått deg.
Camila: Entonces, ¿no quieres venir? Bueno, pues nada.
Tú: …
= No, no, no me has entendido. Sí quiero ir, pero más tarde. | Nada, yo no nado. | Entonces vale, adiós, otro día hablamos si eso. || <No me has entendido> eller mykere <me he explicado mal> = jeg forklarte meg dårlig.
@ Du mangler et ord.
Dependienta: ¿Qué está buscando exactamente?
Tú: …
= No sé cómo se dice. Es una cosa para abrir botellas. | Busco exactamente, exactamente eso que le he dicho antes. | Nada, adiós. || <Una cosa para …> + infinitiv løser det meste. Ordet var <un sacacorchos> (til vin) eller <un abridor>.
@ Du vil avslutte samtalen på en hyggelig måte.
Vecina: … y mi sobrina, la de Huelva, también tuvo gripe, y su marido…
Tú: …
= Qué mala suerte. Bueno, la dejo, que se me escapa el autobús. | Huelva está en Andalucía, al lado de Portugal, y es una ciudad muy bonita. | No me interesa. || <La dejo> = da skal ikke jeg forstyrre mer (høflig <usted>). Vis litt medfølelse først.
@ Noen gir deg ros.
Mateo: Oye, hablas muy bien español.
Tú: …
= ¡Qué va! Pero gracias. Todavía me lío con el subjuntivo. | Sí, lo sé, lo hablo mejor que tú. | El español se habla en veinte países. || <¡Qué va!> = slett ikke. I Spania og mange andre steder er det vanlig å dempe ros litt. <Me lío> = jeg surrer.
@ Du er enig, men bare delvis.
Valeria: Los móviles deberían estar prohibidos en clase. Siempre.
Tú: …
= En parte estoy de acuerdo, pero a veces sirven para buscar algo. | Estoy de acuerdo, aunque no estoy nada de acuerdo contigo en nada. | Mi móvil es negro. || <En parte … pero …> = delvis, men … Slik viser du at du har hørt etter.
@ Du skjønner ikke vitsen alle ler av.
Irene: Ja, ja, ja. «Porque era un pez espada.» ¡Me muero!
Tú: …
= No lo pillo. ¿Me lo explicas? | No te mueras, que llamo a una ambulancia ahora mismo. | Ja, ja. ¿Nos vamos? || <No lo pillo> = jeg tar den ikke. Helt vanlig å spørre.
@ Thiago bruker et ord du ikke kjenner.
Thiago: Che, traé una campera, que hace frío.
Tú: …
= ¿Una campera? ¿Te refieres a una chaqueta? | ¿Una campera? No, gracias, no me gusta ir de camping. | Sí, che. || <¿Te refieres a …?> = mener du …? <La campera> = jakka i Argentina.
@ Du sa noe som kom ut feil.
Sofía: ¿Cómo que mi bocadillo es «raro»?
Tú: …
= Perdona, quería decir «original». De verdad, tiene buena pinta. | Porque es raro, rarísimo, y además huele a pies y a garaje. | El bocadillo es masculino. || <Quería decir …> = jeg mente … Rett opp med en gang.`);
const SPR = samtaler2(`@ Du vil bytte tid med en klassekamerat.
Amina: Oye, ¿tienes un minuto?
Hugo: Sí, dime.
Amina: ¿Te importaría cambiarme el turno de la presentación?
Hugo: Depende. ¿Cuál es el tuyo?
Amina: El primero. El lunes a las ocho.
Hugo: Ahora entiendo por qué preguntas.
@ En misforståelse om tida.
Lucía: ¿Dónde estás? Llevo media hora aquí.
Jonas: ¿Cómo que media hora? Hemos quedado a las seis.
Lucía: A las cinco, Jonas.
Jonas: Ay, perdona. Entendí mal. Salgo ahora mismo.
Lucía: Vale. Pero la cena la pagas tú.
@ Uenighet om en film.
Camila: ¿Qué te ha parecido?
Mateo: La verdad, me he aburrido un poco.
Camila: ¿En serio? Pero si el final es buenísimo.
Mateo: Puede ser. Es que me dormí antes del final.
Camila: Entonces no puedes opinar.
@ Du skal få hjelp i en butikk.
Dependiente: ¿Le puedo ayudar en algo?
Jonas: Sí. Busco una cosa para la ducha, pero no sé cómo se llama.
Dependiente: ¿Un champú?
Jonas: No, es de plástico y evita que el agua salga.
Dependiente: ¡Ah! Una cortina. Está al fondo a la derecha.
@ Noen vil avbryte på en høflig måte.
Profesor: … y por eso la fecha es tan importante.
Amina: Perdone, ¿puedo hacer una pregunta?
Profesor: Claro que sí, adelante.
Amina: ¿Esto entra en el examen?
Profesor: Después de esa pregunta, seguro que sí.
@ Dere planlegger på telefon.
Thiago: Hola, ¿me escuchás bien?
Camila: Más o menos. ¿Puedes hablar más alto?
Thiago: Digo que si venís el sábado a comer.
Camila: ¿A correr? Pero si odias correr.
Thiago: ¡A comer! Con eme. Hacemos pizza.
Camila: Ah, eso es otra cosa. Cuenta conmigo.`);
const SPF = PAR(parbank(`Espera, déjame pensar. = du trenger tid || Høflig: <déjeme pensar>.
A ver… = du leter etter ordene || Rett oversatt «la oss se».
¿Puedo decir una cosa? = du vil ha ordet || Nyttig når mange snakker.
Perdona que te interrumpa. = du avbryter høflig || <Que> + konjunktiv: <interrumpa>.
No lo veo así. = du er uenig || Mykere enn <no es verdad>.
No estoy tan seguro. = du tviler || Jenter sier <no estoy tan segura>.
En eso tienes razón. = du gir den andre rett i én ting || <En eso> = på det punktet.
Me he explicado mal. = du tar skylda for misforståelsen || En fin måte å reparere på.
¿Qué quieres decir con eso? = du ber om en forklaring || Rett oversatt «hva vil du si med det?»
Cambiando de tema… = du vil snakke om noe annet || <El tema> er hankjønn, selv om det slutter på -a.
Bueno, te dejo. = du vil avslutte || <Te dejo> = jeg skal ikke forstyrre mer.
¿Me sigues? = du sjekker at den andre henger med || <Seguir> = følge.
O sea, que no vienes. = du oppsummerer det den andre sa || <O sea> = altså.
¡No me digas! = du er overrasket || Betyr ikke at noen skal tie.`), { par: "Hva gjør du med disse setningene? Koble.", a: "Hvilken setning bruker du når …", b: "Når bruker du denne setningen?" }, "b", "Tenk på hva du vil oppnå i samtalen: tid, ordet, hjelp eller en slutt?");
const SPQ = spm(`V ¿Qué frase es la más amable para decir que no estás de acuerdo? | Entiendo lo que dices, pero yo lo veo de otra manera. | Eso es una tontería. | Estás equivocado. | No. || Vis først at du har hørt etter. <La tontería> = tullet.
V ¿Con qué frase ganas tiempo? | Buena pregunta. A ver… | No sé. | Adiós. | Ya te lo he dicho. || <A ver> og <buena pregunta> gir deg to–tre sekunder.
V «¿Cómo que no hay entradas?» ¿Qué expresa? | sorpresa y protesta | una pregunta sobre el camino | agradecimiento | una invitación || <¿Cómo que …?> = hva mener du med at …?
V ¿Qué respuesta mantiene viva la conversación? | No mucho. ¿Y tú, sueles ir al cine? | No. | No mucho. | Ya. || Svar kort, og send ballen tilbake.
v <Pues nada.> Hva gjør man ofte med de to ordene? | Runder av samtalen | Sier at man er tom for penger | Ber den andre gå | Starter en krangel || <Pues nada, hablamos.> = nei, ja, vi snakkes.
v <¡Hombre!> brukes også til en jente. Hva uttrykker det? | overraskelse eller en innvending | at hun ser ut som en mann | en hilsen bare til gutter | at noen er voksen || I Spania er det et utrop: <¡Hombre, claro!> = ja, selvfølgelig!
C Hva gjør setningene? | pedir tiempo: Un segundo… ; Déjame pensar. / pedir ayuda: ¿Cómo se dice «kran»? ; ¿Puedes repetirlo? / terminar: Bueno, me voy. ; Hablamos mañana. || Tre ting du trenger i nesten hver samtale.
C ¿De acuerdo o en desacuerdo? | de acuerdo: Claro que sí. ; Exacto. ; Totalmente. / en desacuerdo: Ni hablar. ; No lo creo. ; Lo dudo. || <Ni hablar> = ikke snakk om.
G Uenighet med konjunktiv. | No creo que [sea|es|está] tan fácil, y me sorprende que lo [digas|dices|decir] tú. || <No creo que> og <me sorprende que> får konjunktiv.
G Rett opp misforståelsen. | No he dicho que [sea|es|estoy] aburrido. He dicho que [es|sea|soy] largo. || Du nekter for å ha sagt det: konjunktiv. Det du faktisk sa: indikativ.
G Be om noe på en myk måte. | ¿Te [importaría|importarías|importo] hablar más despacio? [Me|Te|Se] cuesta seguirte. || <¿Te importaría …?> = ville du hatt noe imot å …? <Me cuesta> = jeg strever med å.
M Trykk på det som **ikke** hjelper samtalen videre. | ¿Y eso por qué? / No me digas. ¿Y qué hiciste? / Pues vale. / Cuéntame más. | 2 || <Pues vale> = ja vel. Høres ofte ut som om du ikke bryr deg.
T Be om gjentakelse: «Kan du si det på en annen måte?» Begynn med <¿Puedes …?> | ¿Puedes decirlo de otra manera? / ¿Puedes decirlo de otra forma? / ¿Puedes decirlo de otro modo? / ¿Puedes decirlo de una manera diferente? / ¿Puedes decirlo de una forma diferente? / ¿Puedes decirlo de manera diferente? / ¿Puedes decirme eso de otra manera? / ¿Puedes decirme eso de otra forma? / ¿Puedes decírmelo de otra manera? / ¿Puedes decírmelo de otra forma? / ¿Puedes decir eso de otra manera? / ¿Puedes decir eso de otra forma? / ¿Puedes explicarlo de otra manera? / ¿Puedes explicarlo de otra forma? || Et smart spørsmål: Du får andre ord, ikke de samme en gang til.
T Skriv ordet som mangler: «No sé cómo se ____ (heter) en español.» | dice / llama || <¿Cómo se dice?> er vanligst når du vil ha en oversettelse.
T Skriv med <para>: «Det er en ting til å åpne bokser.» Begynn med <Es una cosa …> | Es una cosa para abrir latas. || <La lata> = boksen. Selve ordet er <el abrelatas>.
T Skriv én setning: «Jeg er enig med deg.» | Estoy de acuerdo contigo. / Estoy de acuerdo con usted. || <Estar de acuerdo con>, og <con + ti> = <contigo>.
S Si no conoces una palabra, lo mejor es callarte y esperar. | F || Beskriv tingen: størrelse, farge og hva den brukes til.
S En una conversación en español es normal que dos personas hablen a la vez. | V || Mange steder er det et tegn på interesse, ikke på dårlig oppdragelse. Det varierer fra person til person og fra sted til sted.`);
const SPN = snakk(`Kjøp deg tid. Noen spør hva du synes om skoleuniform. | Buena pregunta. A ver, déjame pensar un segundo. | Godt spørsmål. La meg se, la meg tenke et øyeblikk. | brukte a ver eller pues ; snakket uten lange pauser
Be om å få ting forklart på en annen måte. | Perdona, no te sigo. ¿Me lo puedes explicar de otra manera? | Unnskyld, jeg henger ikke med. Kan du forklare det på en annen måte? | sa unnskyld ; spurte tydelig ; stemmen gikk opp til slutt
Ta ordet når andre snakker. | Perdón que os interrumpa. ¿Puedo decir una cosa? | Unnskyld at jeg avbryter. Kan jeg si en ting? | høflig tone ; ventet på svar
Du er uenig i at det er best å bo i by. | Entiendo lo que dices, pero yo no lo veo así. En un pueblo tienes más espacio. | Jeg skjønner hva du mener, men jeg ser det ikke slik. I en bygd har du mer plass. | viste at jeg hørte etter ; sa meningen min ; ga en grunn
Du husker ikke ordet for paraply. Forklar hva du mener. | No me sale la palabra. Es una cosa que usas cuando llueve. Se abre y se cierra. | Jeg kommer ikke på ordet. Det er en ting du bruker når det regner. Den åpnes og lukkes. | brukte una cosa que ; sa når den brukes ; minst to ledetråder
Noen trodde du var sint. Rett det opp. | No, no estoy enfadada. Me he explicado mal. Es que estoy cansada. | Nei, jeg er ikke sint. Jeg forklarte meg dårlig. Det er bare det at jeg er sliten. | sa hva som var feil ; sa hva som er riktig ; brukte es que
Si nei til en invitasjon, og hold døra åpen. | Me encantaría, pero este sábado no puedo. ¿Y si lo dejamos para el domingo? | Det ville jeg gjerne, men denne lørdagen kan jeg ikke. Hva om vi tar det på søndag? | viste at jeg hadde lyst ; ga en grunn ; foreslo noe nytt
Avslutt en samtale som har vart lenge. | Oye, me ha encantado hablar contigo, pero me tengo que ir. ¿Hablamos mañana? | Du, det har vært veldig hyggelig å snakke med deg, men jeg må gå. Snakkes vi i morgen? | sa noe hyggelig ; sa at jeg må gå ; avtalte noe`);
ferd({ id: "es11-samtale", kap: "Kunne bruke det", navn: "Samtale på sparket", ikon: "💬", om: "Kjøpe seg tid, ta ordet, være uenig og rydde opp når noen har misforstått.", forklar: () => [
  { t: "I en samtale får du aldri tid til å bygge perfekte setninger. De som virker flinke, har noen faste fraser som fyller pausene." },
  { t: "Fem ting du må kunne gjøre:", f: tab([["Du vil …", "Si"], ["ha tid", "<A ver, déjame pensar.>"], ["ha ordet", "<¿Puedo decir una cosa?>"], ["være uenig", "<Yo no lo veo así.>"], ["reparere", "<Me he explicado mal.>"], ["avslutte", "<Bueno, te dejo.>"]]) },
  { t: "Mangler du et ord? Beskriv tingen med <una cosa para> + infinitiv eller <una cosa que> + verb:", f: prat([["Jonas", "¿Tenéis una cosa para abrir latas?"], ["Lucía", "¿Un abrelatas?"], ["Jonas", "¡Eso!"]], ["Har dere en ting til å åpne bokser med?", "En boksåpner?", "Nettopp!"]) },
  { t: "Uenighet blir lettere når du først viser at du har hørt etter:", f: bokser([["<Entiendo lo que dices, pero …>", "Jeg skjønner hva du mener, men …", "bla"], ["<En eso tienes razón. Sin embargo …>", "Der har du rett. Likevel …", "gronn"], ["<No creo que sea tan fácil.>", "Jeg tror ikke det er så lett. (konjunktiv)", "oransje"]]) },
  { t: "Svar aldri bare <sí> eller <no>. Legg til én ting, og spør tilbake. Da gjør den andre halve jobben." }
], oppgave: grader([[replikk(SPO), SPF.par(4), SPF.b, samtaleRekke(SPR), SPN(false)], [replikk(SPO), SPF.par(5), SPF.b, av(SPQ), samtaleRekke(SPR), SPN(false)], [replikk(SPO), SPF.a, av(SPQ), samtaleRekke(SPR), SPN(true)], [replikk(SPO), av(SPQ), SPN(true), SPF.a], [heile(replikk(SPO)), heile(av(SPQ)), heile(SPN(true)), heile(samtaleRekke(SPR))]]) });

/* ==================== Fortelle ==================== */
// Grad 1: to setninger med starten gitt. Grad 2: tre setninger. Grad 3 og 4: FOT og FOB. Grad 5: et helt minutt, flere fortider og direkte tale
const FT1 = snakk(`Fortell hva du gjorde i går. To setninger er nok. Begynn slik: <Ayer…> | Ayer fui al entrenamiento. Después cené con mi hermana. | I går var jeg på trening. Etterpå spiste jeg middag med søsteren min. | begynte med ayer ; sa to ting du gjorde
Fortell hva du skal gjøre i kveld. To setninger er nok. Begynn slik: <Esta noche voy a…> | Esta noche voy a ver una serie. También voy a hacer los deberes, creo. | I kveld skal jeg se en serie. Jeg skal også gjøre lekser, tror jeg. | brukte voy a + infinitiv ; sa to planer
Fortell hvordan været var, og hva du gjorde. Begynn slik: <Hacía…> | Hacía mucho frío y nevaba. Me quedé en casa. | Det var veldig kaldt og snødde. Jeg ble hjemme. | brukte hacía om været ; sa hva du gjorde
Fortell hva du spiste i helga, og hva du syntes. Begynn slik: <El sábado comí…> | El sábado comí tacos en casa de un amigo. Estaban buenísimos. | På lørdag spiste jeg taco hjemme hos en venn. De var kjempegode. | sa når og hvor ; sa hva du syntes
Du kommer for sent. Si hvorfor, og be om unnskyldning. Begynn slik: <Llego tarde porque…> | Llego tarde porque he perdido el autobús. Lo siento mucho. | Jeg kommer for sent fordi jeg ikke rakk bussen. Jeg er veldig lei for det. | brukte porque ; ba om unnskyldning
Fortell at du har mistet noe, og hvor du tror det er. Begynn slik: <He perdido…> | He perdido mi gorro negro. Creo que está en el autobús. | Jeg har mistet den svarte lua mi. Jeg tror den er på bussen. | sa hva du har mistet ; brukte creo que está
Fortell om et dyr du kjenner. Begynn slik: <Mi vecino tiene…> | Mi vecino tiene un perro muy viejo. Se llama Rayo, pero anda muy despacio. | Naboen min har en veldig gammel hund. Den heter Lynet, men den går veldig sakte. | sa hva dyret heter ; brukte pero
Fortell hva du likte da du var liten. Begynn slik: <De pequeño…> eller <De pequeña…> | De pequeña me gustaban los trenes. Quería ser maquinista. | Da jeg var liten, likte jeg tog. Jeg ville bli lokfører. | brukte me gustaba eller me gustaban ; brukte quería
Fortell hvor du har vært, og hvor du vil reise. Begynn slik: <He estado en…> | He estado en Dinamarca, pero nunca en Argentina. Me gustaría ir. | Jeg har vært i Danmark, men aldri i Argentina. Jeg kunne tenke meg å dra dit. | brukte he estado en ; brukte me gustaría
Fortell hva som var det beste i dag. Begynn slik: <Lo mejor de hoy ha sido…> | Lo mejor de hoy ha sido el recreo. Hacía sol y nadie hablaba de exámenes. | Det beste i dag var friminuttet. Det var sol, og ingen snakket om prøver. | begynte med lo mejor de hoy ; sa hvorfor
Si historien igjen, men bytt ut dagen og dyret: <El lunes vi un gato en la escuela.> | El jueves vi un zorro en la escuela. | På torsdag så jeg en rev på skolen. | byttet ut dagen ; byttet ut dyret
Si historien igjen, men bytt ut stedet og det du kjøpte: <Fui al mercado y compré pan.> | Fui al centro y compré unos calcetines. | Jeg dro til sentrum og kjøpte et par sokker. | byttet ut stedet ; byttet ut varen
Si historien igjen, men fortell om en annen enn deg selv: <Perdí las llaves y dormí en casa de un amigo.> | Mi primo perdió las llaves y durmió en casa de un amigo. | Fetteren min mistet nøklene og sov hjemme hos en venn. | byttet ut personen ; bøyde begge verbene på nytt (perdió, durmió)
Gjør historien lengre. Legg til én setning: <Ayer no había luz en mi casa.> | Ayer no había luz en mi casa. Cenamos con velas y hablamos mucho. | I går var det ikke strøm hjemme hos meg. Vi spiste middag med stearinlys og snakket mye. | sa hele den første setningen ; la til noe som skjedde`);
const FT2 = snakk(`Fortell om en tur med tre setninger: hvor dere dro, hva som skjedde, og slutten. | Fuimos a la montaña en bici. De repente empezó a llover. Al final volvimos en coche. | Vi syklet til fjells. Plutselig begynte det å regne. Til slutt kjørte vi bil hjem. | tre setninger ; brukte de repente ; brukte al final
Fortell om en bursdag med tre setninger. | El mes pasado fue el cumpleaños de mi abuela. Hicimos una tarta, pero se cayó al suelo. Comimos helado. | Forrige måned hadde bestemoren min bursdag. Vi lagde en kake, men den falt i gulvet. Vi spiste is. | sa når ; brukte pero ; en slutt
Fortell om den første dagen på et nytt sted. | El primer día no conocía a nadie. En el comedor, una chica me preguntó mi nombre. Ahora es mi mejor amiga. | Den første dagen kjente jeg ingen. I kantina spurte ei jente hva jeg het. Nå er hun bestevenninna mi. | brukte el primer día ; én ting som skjedde ; brukte ahora
Fortell om noe du lærte å lage. | Mi tío me enseñó a hacer empanadas. Las primeras parecían calcetines. Ahora las hago cada viernes. | Onkelen min lærte meg å lage empanadas. De første så ut som sokker. Nå lager jeg dem hver fredag. | sa hvem som lærte deg det ; sa hvordan det gikk første gang ; brukte ahora
Fortell om en gang du måtte vente lenge. | Esperé el autobús una hora. Hacía viento y no tenía batería. Cuando por fin llegó, venían tres juntos. | Jeg ventet på bussen i en time. Det blåste, og jeg hadde ikke strøm på mobilen. Da den endelig kom, kom det tre samtidig. | sa hvor lenge ; brukte hacía eller tenía ; brukte por fin eller al final
Fortell om noe du kjøpte og angret på. | Compré unas zapatillas blancas. El primer día pisé un charco. Ahora son marrones. | Jeg kjøpte et par hvite joggesko. Den første dagen tråkket jeg i en sølepytt. Nå er de brune. | sa hva du kjøpte ; sa hva som skjedde ; en slutt
Fortell om planene for sommeren. | En verano voy a trabajar en una tienda. Después me gustaría ir a la costa con mis primos. Si ahorro bastante, iremos en tren. | I sommer skal jeg jobbe i en butikk. Etterpå kunne jeg tenke meg å dra til kysten med fetterne mine. Hvis jeg sparer nok, drar vi med tog. | brukte voy a ; brukte me gustaría ; brukte si + presens
Fortell om noe du drømte en natt. | Soñé que hablaba español perfectamente. Todos me entendían. Después me desperté y tenía examen. | Jeg drømte at jeg snakket perfekt spansk. Alle forsto meg. Så våknet jeg og hadde prøve. | brukte soñé que ; brukte imperfecto i drømmen ; en slutt
Fortell hva som skjedde da noen ringte på døra. | Estaba en la ducha cuando llamaron a la puerta. Salí corriendo con una toalla. Era el vecino, que buscaba a su gato. | Jeg sto i dusjen da det ringte på døra. Jeg løp ut med et håndkle. Det var naboen, som lette etter katten sin. | brukte estaba … cuando … ; sa hva du gjorde ; sa hvem det var
Fortell om en konsert eller en kamp. | El sábado fui a un concierto. El cantante perdió la voz en la segunda canción. Nosotros cantamos el resto. | På lørdag var jeg på konsert. Sangeren mistet stemmen på den andre sangen. Vi sang resten. | sa når ; sa hva som skjedde ; sa hvordan det gikk
Fortell om noe du kan, og hvordan du lærte det. | Sé hacer fotos de noche. Aprendí con un vídeo y con mucha paciencia. Las primeras eran completamente negras. | Jeg kan ta bilder om natta. Jeg lærte det med en video og mye tålmodighet. De første var helt svarte. | brukte sé + infinitiv ; brukte aprendí ; sa hvordan det gikk i starten
Fortell om en gang du sa feil på spansk. | En el hotel quería jabón y pedí sopa. La señora me miró muy seria. Después me trajo las dos cosas. | På hotellet ville jeg ha såpe, og jeg ba om suppe. Damen så veldig alvorlig på meg. Etterpå kom hun med begge deler. | sa hva du ville si ; sa hva du sa ; sa hva den andre gjorde`);
const FT5 = snakk(`Fortell om en dag der alt gikk galt, men som endte bra. Snakk i minst ett minutt. | Todo empezó mal. Me desperté tarde porque se había ido la luz y el despertador no había sonado. Corrí a la estación, pero el tren acababa de salir. «Tranquilo», me dijo una señora, «yo también lo he perdido». Nos tomamos un chocolate y me habló de su juventud en Cádiz. Al final llegué a la entrevista con una hora de retraso. La jefa era la señora. | Alt begynte dårlig. Jeg våknet sent fordi strømmen hadde gått og vekkerklokka ikke hadde ringt. Jeg løp til stasjonen, men toget hadde akkurat gått. «Ta det med ro», sa en dame til meg, «jeg rakk det heller ikke.» Vi drakk en kakao, og hun fortalte meg om ungdomstida si i Cádiz. Til slutt kom jeg til intervjuet en time for sent. Sjefen var damen. | brukte había + partisipp om det som hadde skjedd før ; tok med noe noen sa ; en vending mot slutten ; snakket i minst ett minutt
Gjenfortell en historie som en eldre person har fortalt deg (eller finn på en). Snakk i minst ett minutt. | Mi abuelo cuenta siempre la misma historia. Dice que de joven cruzó el fiordo remando para ver a una chica. Cuando llegó, ella había salido a pescar. Él esperó cuatro horas en el muelle y se comió un arenque frío. «¿Y valió la pena?», le pregunto siempre. Entonces mi abuela grita desde la cocina: «¡El arenque, sí!». | Bestefaren min forteller alltid den samme historien. Han sier at da han var ung, rodde han over fjorden for å møte ei jente. Da han kom fram, hadde hun dratt ut for å fiske. Han ventet i fire timer på kaia og spiste en kald sild. «Og var det verdt det?» spør jeg alltid. Da roper bestemoren min fra kjøkkenet: «Silda, ja!» | brukte dice que eller cuenta que ; skilte mellom bakgrunn og hendelser ; tok med direkte tale ; snakket i minst ett minutt
Fortell om et valg du tok, og hva som ville vært annerledes ellers. Snakk i minst ett minutt. | Hace dos años dudaba entre el coro y el balonmano. Elegí el coro porque la sala tenía calefacción. No es una razón muy bonita, lo sé. Pero allí conocí a mis mejores amigos y aprendí a respirar. Con el balonmano correría más rápido, pero no sabría cantar en cuatro lenguas. No me arrepiento. | For to år siden var jeg i tvil mellom kor og håndball. Jeg valgte koret fordi det var varme i salen. Det er ingen særlig fin grunn, det vet jeg. Men der møtte jeg de beste vennene mine og lærte å puste. Med håndballen ville jeg løpt fortere, men jeg ville ikke kunnet synge på fire språk. Jeg angrer ikke. | fortalte om valget i fortid ; brukte kondisjonalis om det andre livet ; sa om du angrer ; snakket i minst ett minutt
Fortell den samme hendelsen fra to sider: din og en annens. Snakk i minst ett minutt. | Yo digo que mi hermana me encerró en el baño. Era verano, hacía calor y estuve allí media hora. Ella lo cuenta de otra manera. Dice que la puerta se había roto y que fue ella quien llamó al vecino. Mi madre dice que las dos gritábamos tanto que no oyó el timbre. Creo que las tres tenemos razón. | Jeg sier at søsteren min låste meg inne på badet. Det var sommer, det var varmt, og jeg var der i en halvtime. Hun forteller det på en annen måte. Hun sier at døra hadde gått i stykker, og at det var hun som ringte naboen. Moren min sier at vi begge skrek så høyt at hun ikke hørte ringeklokka. Jeg tror at alle tre har rett. | fortalte begge sider ; brukte dice que ; sa hva du selv tror til slutt ; snakket i minst ett minutt
Fortell om en stor plan, og om hva som kan gå galt. Snakk i minst ett minutt. | Mis amigos y yo queremos cruzar España en bici el verano que viene. Ya hemos ahorrado la mitad del dinero. Espero que no haga demasiado calor y que mi bici aguante. Si se rompe, iré en tren y los esperaré en cada ciudad con un helado. Mi padre decía que era una locura. Ayer me pidió la ruta. Creo que quiere venir. | Vennene mine og jeg vil krysse Spania på sykkel neste sommer. Vi har alt spart halvparten av pengene. Jeg håper at det ikke blir for varmt, og at sykkelen min holder. Går den i stykker, tar jeg toget og venter på dem i hver by med en is. Faren min sa at det var galskap. I går ba han meg om ruta. Jeg tror han vil være med. | brukte espero que + konjunktiv ; brukte si + presens og framtid ; sa hva andre mener ; snakket i minst ett minutt
Fortell en nifs historie med en helt vanlig forklaring. Snakk i minst ett minutt. | Dormíamos en una cabaña sin electricidad. A medianoche oímos pasos en el tejado. Nadie se movía. «Es el viento», dijo Amina, pero no hacía viento. Salí con una linterna, temblando, y miré hacia arriba. Dos ojos amarillos me miraban. Era una cabra. Llevaba allí desde la cena y quería bajar. | Vi sov i ei hytte uten strøm. Ved midnatt hørte vi skritt på taket. Ingen rørte seg. «Det er vinden», sa Amina, men det blåste ikke. Jeg gikk ut med en lommelykt, skjelvende, og så opp. To gule øyne så på meg. Det var ei geit. Den hadde vært der siden middag og ville ned. | bygde opp spenning med korte setninger ; tok en pause før forklaringen ; tok med noe noen sa ; snakket i minst ett minutt
Fortell om noe som har forandret seg der du bor, og hva du håper på. Snakk i minst ett minutt. | Cuando yo era pequeño, en mi calle vivían once niños. Jugábamos fuera por las tardes y nadie miraba la hora. Después las familias se fueron, una por una. Ahora los domingos no se oye nada, solo un cortacésped. La semana pasada una familia se mudó a la casa azul. Tienen un balón. Ojalá hagan mucho ruido. | Da jeg var liten, bodde det elleve barn i gata mi. Vi lekte ute om ettermiddagene, og ingen så på klokka. Så dro familiene, én etter én. Nå hører man ingenting på søndager, bare en gressklipper. Forrige uke flyttet en familie inn i det blå huset. De har en ball. Måtte de bråke mye. | brukte imperfecto om hvordan det var før ; brukte ahora + presens ; brukte ojalá eller espero que ; snakket i minst ett minutt
Overbevis noen med en historie: Hvorfor bør man hilse på naboen? Snakk i minst ett minutt. | Durante años no saludé a la vecina del segundo. Me parecía antipática. Un día se me rompió la bolsa y las naranjas bajaron rodando por la escalera. Ella las recogió una por una y me dijo: «Ya era hora de hablar». Desde entonces me guarda los paquetes y yo le cambio las bombillas. Por eso os digo: saludad. No cuesta nada. | I årevis hilste jeg ikke på naboen i andre etasje. Jeg syntes hun virket lite hyggelig. En dag gikk posen min i stykker, og appelsinene trillet ned trappa. Hun plukket dem opp én for én og sa: «Det var på tide at vi snakket sammen.» Siden da tar hun vare på pakkene mine, og jeg skifter lyspærene hennes. Derfor sier jeg til dere: Hils. Det koster ingenting. | sa hva du mente før ; fortalte hva som skjedde ; avsluttet med et råd ; snakket i minst ett minutt
Fortell et gammelt eventyr på nytt, lagt til vår tid. Snakk i minst ett minutt. | Érase una vez una chica que llevaba comida a su abuela en patinete. En el parque, un desconocido muy amable le preguntó la dirección. «No doy mis datos», contestó ella. El lobo, porque era un lobo, buscó en internet y no encontró nada. Cuando llegó la chica, su abuela estaba viendo la tele. «¿Ha pasado algo?», preguntó. «Nada», dijo la chica. «Ha sido un cuento muy corto». | Det var en gang ei jente som kjørte mat til bestemoren sin på sparkesykkel. I parken spurte en veldig vennlig fremmed om adressen. «Jeg gir ikke bort opplysningene mine», svarte hun. Ulven, for det var en ulv, lette på nettet og fant ingenting. Da jenta kom fram, så bestemoren på tv. «Har det skjedd noe?» spurte hun. «Ingenting», sa jenta. «Det ble et veldig kort eventyr.» | begynte med érase una vez ; byttet ut minst to ting med noe moderne ; tok med en samtale ; snakket i minst ett minutt
Fortell om en dag baklengs: Begynn med slutten, og gå bakover i tid. Snakk i minst ett minutt. | Eran las once de la noche y yo estaba sentado en la cocina, lleno de harina. Una hora antes, la tarta había explotado en el horno. Por la tarde había comprado los ingredientes sin leer la receta. Y por la mañana había dicho, muy seguro: «El postre lo hago yo». Todo empezó con esa frase. | Klokka var elleve om kvelden, og jeg satt på kjøkkenet, full av mel. En time før hadde kaka eksplodert i ovnen. På ettermiddagen hadde jeg kjøpt ingrediensene uten å lese oppskriften. Og om morgenen hadde jeg sagt, veldig sikker: «Desserten tar jeg.» Alt begynte med den setningen. | begynte med slutten ; brukte había + partisipp ; brukte tidsuttrykk som una hora antes ; snakket i minst ett minutt`);
const FOT = snakk(`Fortell om noe morsomt som har hendt på skolen. | El año pasado, en clase de Química, un chico estornudó y apagó la vela del experimento. La profesora dijo: «Salud y gracias». | I fjor, i kjemitimen, nøs en gutt og blåste ut stearinlyset i forsøket. Læreren sa: «Prosit og takk.» | sa når og hvor ; minst to ting som skjedde ; en slutt
Fortell om en reise som ikke gikk etter planen. | Íbamos a Copenhague, pero el tren se paró en medio del campo. Al final pasamos la noche en una estación y jugamos a las cartas. | Vi skulle til København, men toget stoppet midt ute på landet. Til slutt tilbrakte vi natta på en stasjon og spilte kort. | brukte imperfecto til planen ; brukte indefinido til det som skjedde ; brukte al final
Fortell hva du skal gjøre i helga. | El sábado voy a ayudar a mi tío con la mudanza y por la noche he quedado con unos amigos. | På lørdag skal jeg hjelpe onkelen min med flyttingen, og om kvelden har jeg en avtale med noen venner. | brukte ir a + infinitiv ; sa med hvem ; minst to planer
Fortell hvordan en dag uten mobil var, eller ville vært. | Una vez olvidé el móvil en casa. Por la mañana estaba nerviosa, pero por la tarde ya no lo echaba de menos. | En gang glemte jeg mobilen hjemme. Om formiddagen var jeg nervøs, men på ettermiddagen savnet jeg den ikke lenger. | sa hvordan jeg følte meg ; brukte pero eller sin embargo
Fortell om en person som har lært deg noe viktig. | Mi abuelo me enseñó a pescar y a tener paciencia. No hablaba mucho, pero siempre me escuchaba. | Bestefaren min lærte meg å fiske og å ha tålmodighet. Han snakket ikke så mye, men han hørte alltid på meg. | sa hvem ; sa hva jeg lærte ; brukte imperfecto om hvordan personen var
Fortell om stedet der du vokste opp. Hva har forandret seg? | Antes había una tienda en mi calle y todos nos conocíamos. Ahora hay un gimnasio y nadie saluda. | Før var det en butikk i gata mi, og alle kjente hverandre. Nå er det et treningssenter, og ingen hilser. | brukte antes og ahora ; brukte había og hay
Fortell om første gang du prøvde noe. | La primera vez que esquié tenía cuatro años. Me caí tantas veces que mi padre se cansó antes que yo. | Første gang jeg gikk på ski, var jeg fire år. Jeg falt så mange ganger at faren min ble sliten før meg. | sa hvor gammel jeg var (tenía) ; brukte tanto … que eller porque
Fortell om en misforståelse. | En Sevilla dije «tengo mucho hombre» en vez de «tengo mucha hambre». La camarera miró a su alrededor y me dio la enhorabuena. | I Sevilla sa jeg «jeg har mye mann» i stedet for «jeg er veldig sulten». Kelneren så seg rundt og gratulerte meg. | forklarte feilen ; sa hva den andre svarte ; tok en liten pause før poenget
Fortell hva du har lyst til å gjøre etter videregående. | Me gustaría tomarme un año para trabajar y ahorrar. Después, si puedo, estudiaré en otro país. | Jeg kunne tenke meg å ta et år til å jobbe og spare. Etterpå vil jeg, hvis jeg kan, studere i et annet land. | brukte me gustaría ; brukte si + presens ; sa hvorfor
Fortell om en gang du skiftet mening. | Antes pensaba que el ajedrez era aburrido. Un día jugué con mi vecina, que tiene ochenta años, y perdí en seis minutos. Ahora me encanta. | Før syntes jeg at sjakk var kjedelig. En dag spilte jeg mot naboen min, som er åtti år, og tapte på seks minutter. Nå elsker jeg det. | brukte antes og ahora ; sa hva som fikk meg til å skifte mening
Fortell slutten på en bok eller serie du kjenner, uten å si hva den heter. | Al final, el protagonista descubre que su mejor amigo ha mentido todo el tiempo. Lo perdona, pero se va de la ciudad. | Til slutt oppdager hovedpersonen at bestevennen har løyet hele tida. Hovedpersonen tilgir ham, men forlater byen. | fortalte i presens ; minst tre verb ; brukte al final
Fortell om drømmeturen din gjennom et spansktalende land. | Saldría de Lima en autobús y cruzaría los Andes despacio. Dormiría en casas de familias y comería lo mismo que ellos. | Jeg ville dratt fra Lima med buss og krysset Andesfjellene i ro og mak. Jeg ville sovet hjemme hos familier og spist det samme som dem. | brukte kondisjonalis ; minst tre ting jeg ville gjort
Fortell om noe du mistet, og om du fant det igjen. | Perdí las llaves en la playa y las busqué durante dos horas. Estaban en mi otro zapato. | Jeg mistet nøklene på stranda og lette etter dem i to timer. De lå i den andre skoen min. | sa hva og hvor ; brukte buscar ; en slutt
Fortell om et dyr du husker. | Mi tía tenía un gallo que cantaba a las cuatro de la tarde. Los vecinos lo odiaban, pero ella decía que era un artista. | Tanta mi hadde en hane som gol klokka fire om ettermiddagen. Naboene hatet den, men hun sa at den var kunstner. | brukte imperfecto om det som var vanlig ; sa hva noen mente om dyret
Fortell om en lærer du aldri glemmer. | Tuve un profesor de Matemáticas que cantaba las fórmulas. Cantaba fatal, pero todavía las recuerdo. | Jeg hadde en mattelærer som sang formlene. Han sang forferdelig, men jeg husker dem ennå. | sa fag ; sa hva læreren pleide å gjøre ; sa hvorfor du husker det
Fortell om den kaldeste eller varmeste dagen du har opplevd. | El día más frío fue en Røros. Hacía treinta y cinco grados bajo cero y se me congelaron las pestañas. | Den kaldeste dagen var på Røros. Det var trettifem minusgrader, og øyevippene mine frøs. | brukte hacía ; brukte el día más … ; et tall eller en detalj
Fortell hva du ville gjort med en helt fri uke. | Apagaría el móvil y leería en una cabaña. El tercer día me aburriría y el cuarto me gustaría aburrirme. | Jeg ville slått av mobilen og lest på ei hytte. Den tredje dagen ville jeg kjedet meg, og den fjerde ville jeg likt å kjede meg. | brukte kondisjonalis ; minst tre ting
Fortell om en gave du fikk, og som du ikke ventet. | Mi primo me regaló una piedra. Me pareció raro, pero dentro había un fósil. | Fetteren min ga meg en stein. Jeg syntes det var rart, men inni var det et fossil. | brukte regalar ; sa hva du tenkte først ; en vending
Fortell om en gang du hjalp noen, eller noen hjalp deg. | Se me rompió la bici lejos de casa. Una señora me llevó en su camión y me dio la mitad de su bocadillo. | Sykkelen min gikk i stykker langt hjemmefra. En dame kjørte meg i lastebilen sin og ga meg halve smørbrødet sitt. | sa hva problemet var ; sa hvem som hjalp ; brukte me + verb`);
const FOB = L(`Apareció un gato en el aula | Ayer, en el examen de Historia, … | Ayer, en el examen de Historia, apareció un gato en el aula. Se sentó en mi mesa y miró mis respuestas. Después se fue. Creo que no le gustaron. | I går, på historieprøven, dukket det opp en katt i klasserommet. Den satte seg på pulten min og så på svarene mine. Så gikk den. Jeg tror ikke den likte dem. | minst tre ting som skjedde ; brukte después eller entonces ; en slutt
Encontré una nota en un libro de la biblioteca | Hace unos días encontré una nota … | Hace unos días encontré una nota en un libro de la biblioteca. Decía: «Si lees esto, el final es triste». Dudé un momento, pero seguí leyendo. Era verdad. | For noen dager siden fant jeg en lapp i en bok på biblioteket. Det sto: «Hvis du leser dette, er slutten trist.» Jeg nølte et øyeblikk, men leste videre. Det stemte. | sa hva som sto på lappen ; sa hva jeg gjorde ; en slutt
Me senté en el tren equivocado | Eran las ocho y tenía mucha prisa. … | Eran las ocho y tenía mucha prisa. Me senté en el primer tren que vi y me puse los auriculares. Cuando miré por la ventana, había vacas. Mi instituto está en el centro. | Klokka var åtte, og jeg hadde det veldig travelt. Jeg satte meg på det første toget jeg så, og tok på meg hodetelefonene. Da jeg så ut av vinduet, var det kuer der. Skolen min ligger i sentrum. | brukte imperfecto til situasjonen ; brukte indefinido til handlingene
Mi abuela ganó un concurso | El domingo pasado mi abuela … | El domingo pasado mi abuela ganó un concurso de tortillas en su barrio. El premio era un curso de cocina para principiantes. Todavía se está riendo. | Forrige søndag vant bestemoren min en omelettkonkurranse i bydelen. Premien var et matlagingskurs for nybegynnere. Hun ler fortsatt. | sa når ; sa hva premien var ; sa hvordan hun reagerte
Se fue la luz en todo el edificio | El martes por la noche … | El martes por la noche se fue la luz en todo el edificio. Los vecinos salimos a la escalera con velas y hablamos por primera vez. Cuando volvió la luz, nadie quería entrar en casa. | Tirsdag kveld gikk strømmen i hele bygget. Vi naboene gikk ut i trappa med stearinlys og snakket sammen for første gang. Da lyset kom tilbake, ville ingen gå inn. | sa når ; minst to ting som skjedde ; sa hva folk følte eller ville
Alguien me llamó por otro nombre | Estaba en la cola del pan cuando … | Estaba en la cola del pan cuando una señora me abrazó y me llamó Ricardo. No soy Ricardo, pero estaba tan contenta que no dije nada. Ricardo, si me lees, llama a tu tía. | Jeg sto i brødkøen da en dame klemte meg og kalte meg Ricardo. Jeg er ikke Ricardo, men hun var så glad at jeg ikke sa noe. Ricardo, hvis du leser dette: Ring tanta di. | brukte estaba … cuando … ; sa hvordan personen var ; en slutt
Mi primo cocinó por primera vez | El viernes mi primo… | El viernes mi primo cocinó por primera vez. Puso azúcar en vez de sal en la sopa. Nos la comimos toda, porque nos miraba. Después pidió una pizza. | På fredag lagde fetteren min mat for første gang. Han hadde sukker i stedet for salt i suppa. Vi spiste opp alt, for han så på oss. Etterpå bestilte han en pizza. | sa når ; sa hva som gikk galt ; en slutt
Un desconocido me devolvió la mochila | La semana pasada me olvidé la mochila en… | La semana pasada me olvidé la mochila en el tranvía. Por la tarde llamó un señor y me la trajo a casa. Faltaba una cosa: el plátano. Me pidió perdón. | Forrige uke glemte jeg sekken på trikken. På ettermiddagen ringte en mann og kom hjem til meg med den. Én ting manglet: bananen. Han ba om unnskyldning. | sa hva du glemte og hvor ; sa hva personen gjorde ; en overraskelse
Nos perdimos en el bosque | Era de noche y… | Era de noche y no veíamos el camino. Andrés decía que conocía el bosque. Caminamos dos horas y llegamos otra vez al coche. «¿Veis?», dijo. «Lo conozco». | Det var natt, og vi så ikke stien. Andrés sa at han kjente skogen. Vi gikk i to timer og kom tilbake til bilen igjen. «Ser dere?» sa han. «Jeg kjenner den.» | brukte imperfecto til bakgrunnen ; brukte indefinido til det som skjedde ; tok med noe noen sa
El ascensor se paró | Subía a casa de mi amiga cuando… | Subía a casa de mi amiga cuando el ascensor se paró. Conmigo iba un señor con un violín. Me preguntó qué música me gustaba. Ha sido el mejor concierto de mi vida, y duró doce minutos. | Jeg var på vei opp til venninna mi da heisen stoppet. Sammen med meg sto det en mann med en fiolin. Han spurte hva slags musikk jeg likte. Det er den beste konserten i mitt liv, og den varte i tolv minutter. | brukte subía … cuando … ; sa hvem som var der ; en slutt`).map(x => del(x));
const videre = skjul => (r, n) => { const [om, start, svar, nb, s] = r.av(FOB); return { type: "snakk", sp: `Fortell en kort historie. Tittelen er «{es:${om}}».\n\nBegynn slik: <${start}>`, svar, betyr: nb, sjekk: s.split(" ; "), ...(skjul ? { skjul: true } : {}), ...ES, losning: `<${svar}> (${nb})`, hint: skjul ? "Tenk i tre bilder: Hvor var du? Hva skjedde? Hva ble slutten? Se på eksempelet etterpå." : "Hør eksempelet først. Fortell det så igjen, og bytt ut minst én ting." }; };
const FOS1 = spm(`R Sett historien i rekkefølge. | Primero me levanté muy tarde. / Después corrí a la parada. / Al final perdí el autobús. || <Primero, después, al final>: tre ord som holder en hel historie.
R Sett historien i rekkefølge. | Ayer fuimos al cine. / Compramos palomitas. / Mi padre se durmió. / Al final le contamos la película. || <Ayer> starter, <al final> slutter. Man kjøper popkorn før man sovner.
v Hva betyr <de repente>? | plutselig | sakte og rolig | hver eneste dag | til slutt || <De repente empezó a llover> = plutselig begynte det å regne.
v Hva betyr <entonces>? | da, så | aldri | kanskje | ennå ikke || <Entonces llegó mi tía> = da kom tanta mi.
v Hva betyr <el otro día>? | her om dagen | den andre dagen i uka | i overmorgen | hele dagen || <El otro día vi a tu hermano> = her om dagen så jeg broren din.
P Koble. | primero = først / después = etterpå / mientras = mens / al final = til slutt || Fire ord som viser hvor i historien du er.
G Fortell om i går. | Ayer [fui|voy a ir|voy] al parque y [vi|veo|voy a ver] a mi primo. || <Ayer> krever fortid: <fui, vi>.
G Fortell om i morgen. | Mañana [voy a|fui a|he ido a] cocinar y mi padre [va a|fue a|ha ido a] descansar. || <Ir a> + infinitiv: det som skal skje.
V Alguien cuenta algo divertido. ¿Qué dices? | ¡Qué risa! | Lo siento mucho. | ¡Que aproveche! | De nada, hombre. || <¡Qué risa!> = så morsomt!
V Alguien ha perdido el móvil. ¿Qué le dices? | ¡Qué mala suerte! | ¡Qué bien, enhorabuena! | ¡Feliz cumpleaños! | ¡Salud! || <La mala suerte> = uflaks.
C Fortid eller framtid? | pasado: ayer ; la semana pasada ; anoche / futuro: pasado mañana ; el año que viene ; dentro de un mes || <Pasado mañana> = i overmorgen. Det lurer mange.
W Bygg setningen: «Da begynte det å regne.» | Entonces empezó a llover. | empieza / lluvia || <Empezar a> + infinitiv.
W Bygg setningen: «Til slutt dro vi hjem.» | Al final volvimos a casa. | volver / en || <Volver a casa> = dra hjem.
M Trykk på setningen som er **slutten**. | Fuimos a pescar con mi tío. / Hacía buen tiempo. / Al final comimos pizza. | 2 || <Al final> = til slutt. Fisken ble det visst ikke noe av.`);
const FOS = spm(`R Sett fortellingen i rekkefølge. | El sábado pasado fui al mercado con mi primo. / Primero buscamos una lámpara barata. / De repente vimos nuestra propia bici en un puesto. / Hablamos con el vendedor y llamamos a la policía. / Al final la recuperamos, pero olvidamos la lámpara. || Tidsordene viser vei: <primero, de repente, al final>.
R Sett historien i rekkefølge. | Eran las seis de la mañana y todos dormían. / De pronto sonó el teléfono. / Mi madre contestó medio dormida. / Era mi hermano, que estaba en la puerta. / Había olvidado las llaves, otra vez. || Først situasjonen (<eran, dormían>), så det som bryter inn (<de pronto>).
V ¿Cuál es el mejor comienzo para una historia? | No te vas a creer lo que me pasó ayer. | Bueno, adiós. | En resumen, fue divertido. | Y por eso volvimos. || Et godt åpningsspor gjør at den andre vil høre mer. De andre hører til på slutten.
V ¿Qué frase cierra bien una historia? | Y desde entonces siempre llevo dos llaves. | Primero me desperté. | Mientras tanto, llovía. | Un día, hace dos años… || <Desde entonces> = siden den gang. Den viser hva historien førte til.
V Alguien te cuenta una historia. ¿Qué dices para animarle a seguir? | ¿Y qué pasó después? | Yo no. | Ya lo sabía, termina ya. | Tengo que irme. || Den som forteller, trenger tegn på at du hører etter.
C Hva gjør uttrykket i en fortelling? | empezar: Hace un mes… ; Una vez… / sorprender: De repente… ; De pronto… / terminar: Al final… ; Total, que… || <Total, que …> = så, kort sagt … Veldig vanlig i muntlige historier.
C Bakgrunn eller hendelse? | bakgrunn: era de noche ; llovía ; no había nadie / hendelse: sonó el teléfono ; salí corriendo ; me caí || Bakgrunn: <imperfecto>. Hendelse: <indefinido>.
G Fortell med riktig fortid. | [Estábamos|Estuvimos a|Estamos] en la playa cuando [empezó|empezaba a|empieza] a llover. || Det som pågikk: <estábamos>. Det som brøt inn: <empezó>.
G Fortell med riktig fortid. | Mi vecina [tenía|tuvo|tiene] noventa años cuando [aprendió|aprendía|aprende] a nadar. || Alder i fortid: <tenía>. Det som skjedde én gang: <aprendió>.
G Fyll ut med tidsord. | [Mientras|Después|Al final] yo cocinaba, mi hermano ponía la mesa. [De repente|Siempre|Mientras] se cayó la lámpara. || <Mientras> + imperfecto: to ting samtidig. <De repente> + indefinido.
F ¿Qué hace más interesante una historia? | un detalle concreto ; una pausa antes del final ; una frase que alguien dijo | explicar que es graciosa ; contar todos los horarios || Sier du på forhånd at det er morsomt, blir det sjelden det.
V «Total, que volvimos a casa a pie.» ¿Qué hace «total, que»? | resume el final | da un número | describe el tiempo | hace una pregunta || <Total, que …> = så, for å gjøre en lang historie kort.
V «Érase una vez…» ¿Dónde se usa? | en los cuentos tradicionales | en las noticias | en los correos formales | en las recetas || Det var en gang … Bruk det på spøk i en vanlig historie.
V ¿Qué frase crea suspense? | Entonces oí un ruido en el piso de arriba. | Me lavé los dientes a las once. | Mi casa tiene dos pisos y un garaje. | Me gusta la fruta. || Noe uventet, og lytteren vil vite hva det er.
V «Me quedé de piedra.» ¿Cómo estaba la persona? | muy sorprendida | muy cansada | enfadada con alguien | dormida || Ble til stein: helt paff.
V ¿Cómo reaccionas a una historia triste? | Vaya, lo siento. ¿Y cómo estás ahora? | ¡Qué risa! | Pues a mí me pasó algo peor. | Ya, bueno, adiós. || <Vaya> = uff da. Spør heller enn å overta historien.
M Trykk på setningen som bør komme **sist**. | Era mi propia voz en el contestador. / Estaba solo en casa. / Sonó el teléfono. / Contesté con miedo. | 0 || Poenget skal komme til slutt. <El contestador> = telefonsvareren.
G Fortell med riktig fortid. | Mientras [dormía|durmió|duerme], el perro se [comió|comía|come] mis deberes. || Bakgrunn: <dormía>. Hendelse: <se comió>.
G Det som hadde skjedd før. | Cuando llegamos, la película ya [había empezado|ha empezado|empezaba a] y no [quedaban|quedaron|quedan] palomitas. || <Había empezado> = hadde begynt.
T Gjør fortellingen mer levende med direkte tale. Skriv det Irene sa på spansk: «Ikke rør deg!» (til en venn) | ¡No te muevas! / No te muevas. || Nektet befaling: konjunktiv. <Moverse> = røre seg.
P Koble uttrykk og funksjon. | El otro día… = empezar / De repente… = sorprender / Mientras tanto… = dos cosas a la vez / Total, que… = terminar || <El otro día> = her om dagen.`);
const FOS5 = spm(`G Hva hadde skjedd før? | Cuando [llegué|llegaba|había llegado] a casa, mi hermano ya [se había comido|se comía|se come] mi cena. || <Llegué> er hendelsen. Det som var gjort før den: <se había comido>.
G Gjengi hva noen spurte om. | Me preguntó si [quería|quise|querré] bailar y le dije que no [sabía|supe|sabré]. || Etter <me preguntó si> og <le dije que> blir presens til <imperfecto>.
T Gjør om til indirekte tale. Begynn med <Andrés me dijo que…>: «Estoy cansado», me dijo Andrés. | Andrés me dijo que estaba cansado. || <Estoy> blir <estaba>.
T Gjør om til indirekte tale. Begynn med <Amina me dijo que…>: «He perdido el tren», me dijo Amina. | Amina me dijo que había perdido el tren. || <He perdido> blir <había perdido>.
T Skriv på spansk: «Mens jeg ventet, begynte det å snø.» | Mientras esperaba, empezó a nevar. / Mientras yo esperaba, empezó a nevar. / Mientras esperaba, comenzó a nevar. / Mientras estaba esperando, empezó a nevar. / Empezó a nevar mientras esperaba. / Comenzó a nevar mientras esperaba. || <Mientras> + imperfecto, og så hendelsen i indefinido.
V «Iba a llamarte, pero me quedé sin batería.» ¿Qué pasó? | No llamó. | Llamó más tarde. | Llamó, pero nadie contestó. | Va a llamar. || <Iba a> + infinitiv + <pero> = hadde tenkt å, men det ble ikke noe av.
V ¿Qué frase frena la historia justo antes del momento importante? | Abrí la puerta muy, muy despacio. | Total, que al final no pasó nada especial. | Y eso fue todo, más o menos. | En resumen, era el gato. || Å bremse rett før poenget gjør lytteren utålmodig, på den gode måten.
V ¿Qué expresión sirve para cambiar de tema? | por cierto | por eso | por lo tanto | por último || <Por cierto> = forresten.
V «¿A que no sabes a quién vi ayer?» ¿Para qué se dice? | para crear curiosidad | para pedir ayuda con algo | para despedirse | para corregir a alguien || <¿A que no sabes …?> = gjett hvem/hva …
V «Y colorín, colorado, este cuento se ha acabado.» ¿Qué es? | el final de un cuento | un anuncio de pinturas de colores | el título de una película | una receta || Som vårt «snipp, snapp, snute, så er eventyret ute».
C Hva forteller verbet? | lo que estaba pasando: dormía ; llovía ; leía / lo que pasó en ese momento: se cayó ; gritó ; salió / lo que había pasado antes: había cenado ; había nevado ; había salido || Tre lag i tid: <imperfecto>, <indefinido> og <pluscuamperfecto>.
R Denne historien begynner midt i. Sett den i rekkefølge. | Estaba en el tejado, en pijama, y no podía bajar. / Todo había empezado media hora antes, con un ruido. / Subí a mirar y encontré una cometa. / Justo entonces, el viento cerró la ventana. / Por suerte, el vecino del ático no dormía. || Først situasjonen, så hopper vi bakover (<había empezado>), og så framover igjen. <La cometa> = dragen.
F ¿Qué puedes quitar de una historia demasiado larga? | la hora exacta de cada cosa ; los detalles repetidos ; las excusas del principio | el momento más importante ; el final || Kutt det lytteren ikke trenger for å forstå poenget.
M Trykk på setningen som røper slutten **for tidlig**. | Era de noche y estábamos solos. / Al final solo era un gato. / Oímos un golpe en la cocina. / Bajé con un paraguas en la mano. | 1 || Flytt den til slutt, så holder spenningen seg.`);
ferd({ id: "es11-fortelle", kap: "Kunne bruke det", navn: "Fortelle høyt", ikon: "🗣", om: "Opplevelser og planer med begynnelse, vending og slutt. Høyt, og med pauser på riktig sted.", uprovd: true, unike: 20, forklar: () => [
  { t: "En god muntlig historie har tre deler. Du trenger ikke mer enn fire–fem setninger." , f: bokser([["<Era de noche y llovía.>", "Situasjonen: hvor, når, hvordan (<imperfecto>)", "bla"], ["<De repente se paró el ascensor.>", "Vendingen: det som skjer (<indefinido>)", "oransje"], ["<Al final cantamos hasta las once.>", "Slutten: hva det førte til", "gronn"]]) },
  { t: "Småordene holder historien sammen:", f: tab([["Plass", "Uttrykk"], ["start", "<Una vez…> · <El otro día…>"], ["videre", "<Entonces…> · <Después…>"], ["vending", "<De repente…> · <De pronto…>"], ["slutt", "<Al final…> · <Total, que…>"]]) },
  { t: "Planer forteller du med <voy a> (bestemt), <me gustaría> (ønske) og <si puedo, iré> (hvis)." },
  { t: "Ta med noe noen sa. Direkte tale gjør historien levende og lett å fortelle:", f: prat([["Irene", "¿Y qué te dijo el conductor?"], ["Jonas", "«Este tren no va a Oslo.»"]], ["Og hva sa sjåføren til deg?", "«Dette toget går ikke til Oslo.»"]) },
  { t: "Fortell den samme historien to ganger. Andre gang går det fortere, og du hører selv hva som kan kuttes." }
], oppgave: grader([[heile(FT1(false)), heile(FT1(false)), heile(av(FOS1))], [heile(FT2(false)), videre(false), heile(av(FOS1))], [heile(FOT(false)), videre(true), heile(av(FOS))], [heile(FOT(true)), heile(FOT(true)), videre(true), heile(av(FOS)), heile(av(FOS5))], [heile(FT5(true)), heile(FT5(true)), heile(av(FOS5))]]) });

/* ==================== Lese ==================== */
const LES11 = tekster(`# El oso del museo
~ el museo = museet · la etiqueta = lappen, etiketten · el hilo = tråden · el disfraz = kostymet · la cola = køen
Durante treinta años, el oso polar del museo de mi pueblo tuvo una etiqueta: «Oso polar. Regalo de la familia Ortiz». Nadie se preguntó nunca cómo había llegado un oso polar a un pueblo sin mar.

El mes pasado, un niño de siete años levantó la mano durante la visita. «Le falta un botón», dijo. La guía miró. Era verdad: entre el pelo blanco, a la altura del cuello, se veía un hilo.

El oso era un disfraz. Alguien lo había llevado en el carnaval de 1968, y alguien lo había dejado en el museo después de una noche larga.

El museo no ha quitado al oso. Solo ha cambiado la etiqueta. Ahora hay cola los domingos.
V ¿Qué descubrió el niño? | que al oso le faltaba un botón | que el oso se movía | que la etiqueta tenía faltas | que el museo no tenía mar || <Le falta un botón.> En ekte bjørn har ikke knapper.
V ¿Qué era en realidad el oso? | un disfraz de carnaval | un oso de Noruega | un perro | una escultura de madera || <El disfraz> = kostymet.
V ¿Por qué debería haber dudado la gente antes? | Porque en el pueblo no hay mar ni osos polares. | Porque el oso era demasiado pequeño. | Porque la familia Ortiz no existe. | Porque el oso era azul. || Ingen stilte det opplagte spørsmålet.
V ¿Qué ha hecho el museo con el oso? | Lo ha dejado allí. | Lo ha vendido. | Lo ha tirado a la basura. | Se lo ha dado al niño. || <No ha quitado al oso. Solo ha cambiado la etiqueta.>
V ¿Qué efecto ha tenido el descubrimiento? | Va más gente al museo. | El museo ha cerrado. | La guía ha perdido el trabajo. | Nadie quiere ir. || <Hay cola los domingos> = det er kø på søndager.
S El niño fue al museo con su clase. | N || Teksten sier bare at han var med på en omvisning.

# Carta al director: los bancos de la plaza
~ el banco = benken · el alcalde = ordføreren · el respaldo = ryggstøtten · la espalda = ryggen · de diseño = designet
Señor director:

El Ayuntamiento ha cambiado los bancos de la plaza. Los nuevos son de diseño, han salido en una revista y no tienen respaldo. Son muy bonitos. Nadie se sienta en ellos.

Mi madre tiene ochenta y tres años. Antes bajaba cada tarde, se sentaba una hora y volvía con todas las noticias del barrio. Ahora se queda en casa, porque sin respaldo le duele la espalda. Así que los bancos no solo han cambiado la plaza: han cambiado su tarde.

No pido que quiten los nuevos. Pido que pongan dos de los antiguos al lado del árbol. Los bonitos, para las fotos. Los feos, para las personas.

Atentamente, *Julia Ferrer*
V ¿Qué problema tienen los bancos nuevos? | No tienen respaldo. | Son feos. | Son muy caros. | Están lejos de la plaza. || <No tienen respaldo> = de har ikke rygg.
V ¿Por qué ya no baja la madre a la plaza? | Porque le duele la espalda en esos bancos. | Porque no le gusta el diseño. | Porque está enfadada con el alcalde. | Porque han cortado el árbol. || <Sin respaldo le duele la espalda.>
V ¿Qué pide la autora? | dos bancos antiguos | quitar todos los bancos nuevos | una plaza nueva | una revista || <Pido que pongan dos de los antiguos.> <Pedir que> + konjunktiv.
V «Volvía con todas las noticias del barrio.» ¿Qué hacía la madre en la plaza? | hablar con la gente | comprar el periódico | trabajar de periodista | mirar el móvil || Nyhetene fikk hun ved å prate på benken.
V ¿Cómo es el tono de la carta? | irónico, pero educado | muy agresivo | triste y sin esperanza | infantil || «De pene til bildene, de stygge til folk» er ironi. Hun er fortsatt høflig.
S La autora quiere que quiten los bancos de diseño. | F || <No pido que quiten los nuevos.>

# El apagón
~ el apagón = strømbruddet · el ascensor = heisen · la navaja = lommekniven · el silencio = stillheten · fatal = elendig
Cuando se fue la luz, Darío estaba en el ascensor con la señora del quinto. En once años solo se habían dicho «buenos días» y «qué calor».

Los primeros diez minutos miraron el móvil. Después las baterías bajaron y miraron la puerta. Entonces ella sacó de la bolsa una barra de pan, un tomate y una navaja. «Yo siempre salgo preparada», dijo.

Comieron en silencio. Luego ella le preguntó si era él quien tocaba el piano por las noches. Darío se puso rojo y empezó a pedir perdón. «No, no», dijo ella. «Es que los jueves no toca usted, y los jueves duermo fatal».

La luz volvió a las nueve y cuarto. El ascensor subió, la puerta se abrió y ninguno de los dos salió enseguida.

Era miércoles. Al día siguiente, Darío tocó hasta las once.
V ¿Dónde pasa casi toda la historia? | en un ascensor | en el quinto piso | en un concierto | en una tienda || <Darío estaba en el ascensor.>
V ¿Cómo era la relación entre los dos antes? | casi no se conocían | eran muy buenos amigos desde hacía años | discutían mucho | eran familia || Elleve år med «god dag» og «så varmt».
V ¿Por qué pide perdón Darío? | Porque cree que su música molesta. | Porque se ha comido el pan. | Porque no funciona el ascensor. | Porque le debe dinero. || Han tror hun klager på pianoet.
V ¿Qué le quiere decir la señora? | Que la música la ayuda a dormir. | Que toca muy mal. | Que no debe tocar los jueves. | Que quiere aprender piano. || Torsdager spiller han ikke, og da sover hun dårlig.
V ¿Por qué toca Darío al día siguiente? | Porque es jueves y quiere ayudarla. | Porque tiene un concierto muy importante. | Porque no hay luz. | Porque no puede dormir. || Dagen etter onsdag er torsdag. Forfatteren sier det ikke rett ut.
S Salieron corriendo cuando se abrió la puerta. | F || <Ninguno de los dos salió enseguida> = ingen av dem gikk ut med en gang.

# Blog: Suspendí el carné de conducir. Tres veces.
~ el carné = førerkortet · el examinador = sensoren · cuando pueda = når du kan · la rotonda = rundkjøringen · aparcar = parkere
Hola otra vez. Muchos me habéis preguntado por qué sigo yendo en autobús. Aquí está la explicación.

**Primera vez.** Me puse el cinturón, arranqué y salí. El examinador me dijo: «Gire a la derecha cuando pueda». Podía. No quise. Me dio miedo un señor con un paraguas.

**Segunda vez.** Todo perfecto hasta la rotonda. Di una vuelta. Di otra. A la cuarta, el examinador me preguntó si buscaba algo.

**Tercera vez.** Aparqué a la primera, entre dos coches, como en las películas. El tercer coche, que ya estaba allí, también lo vio. De muy cerca.

Mi padre dice que soy «una conductora prudente». Mi hermano tiene otra palabra. La semana que viene lo intento otra vez. Si vivís en Zaragoza, quedaos en casa el martes.
V ¿Qué le pasó la primera vez? | No giró cuando debía. | Chocó contra un señor con paraguas. | Se olvidó del cinturón. | Llegó tarde. || Hun turte ikke svinge på grunn av en mann med paraply.
V ¿Qué hizo en la rotonda? | Dio demasiadas vueltas. | Se paró en medio. | Salió por la primera salida. | Bajó del coche. || Ved fjerde runde spurte sensoren om hun lette etter noe.
V «El tercer coche también lo vio. De muy cerca.» ¿Qué pasó? | Chocó contra otro coche. | Otro conductor la felicitó. | Aparcó muy lejos. | Un coche la siguió. || Hun treffer bilen, og sier det på en morsom måte.
V ¿Por qué recomienda quedarse en casa el martes? | Porque ella va a conducir. | Porque va a llover. | Porque es fiesta en la ciudad. | Porque no hay autobuses. || Selvironi: Da skal hun opp til ny prøve.
S La autora ha perdido la esperanza. | F || <La semana que viene lo intento otra vez.>
S El hermano cree que conduce muy bien. | F || «Broren min har et annet ord.» Det er neppe et kompliment.

# Entrevista: la mujer que cuenta pájaros
~ el ave = fuglen · la especie = arten · la laguna = innsjøen · ocupar = ta opp (plass) · bajito = lavt, stille
Elisa Montero es bióloga y trabaja en el Parque Nacional de Doñana, en el sur de España.

**¿En qué consiste tu trabajo?** Cuento. Me levanto a las cinco, me siento en una caja y cuento aves hasta que el sol molesta. Parece fácil. Intenta contar tres mil flamencos que no se están quietos.

**¿Cómo se cuentan tres mil flamencos?** Cuentas diez. Miras cuánto espacio ocupan. Después calculas cuántos «dieces» hay. Siempre te equivocas, pero siempre de la misma manera, y eso es lo importante.

**¿Qué ha cambiado en estos años?** El agua. Hay lagunas que yo conocí llenas y que ahora son un campo de fútbol. Algunas especies que pasaban aquí el invierno ya no vienen.

**¿Qué puede hacer la gente?** Venir, mirar y hablar bajito. Lo que no se conoce no se protege.
V ¿Qué hace Elisa por las mañanas? | Cuenta aves. | Da clases de biología. | Vende entradas del parque. | Juega al fútbol. || <Cuento aves hasta que el sol molesta.>
V ¿Cómo cuenta un grupo muy grande? | Calcula a partir de diez. | Los cuenta uno por uno con mucha paciencia. | Hace una foto y pregunta. | Usa una red. || Hun teller ti, ser hvor mye plass de tar, og regner ut resten.
V ¿Por qué es importante equivocarse «siempre de la misma manera»? | Porque así se pueden comparar los años. | Porque los flamencos no se dan cuenta. | Porque nadie lo comprueba. | Porque es más rápido. || Er feilen lik hver gang, ser du likevel om tallet går opp eller ned.
V ¿Cuál es el problema principal del parque, según ella? | la falta de agua | el exceso de turistas | el ruido de los partidos | los flamencos || <El agua.> Laguner hun har sett fulle, er nå tørre.
V «Ahora son un campo de fútbol.» ¿Qué quiere decir? | Que están secas. | Que se juega allí los domingos. | Que son más grandes. | Que son verdes. || Et bilde: flatt og tørt, uten vann.
S Elisa cree que es mejor que nadie visite el parque. | F || Hun sier <venir, mirar y hablar bajito>.

# En un minuto: la siesta
~ la siesta = middagslur · la encuesta = undersøkelsen · repetido = gjentatt, vanlig · peor = verre
Todo el mundo sabe que los españoles duermen la siesta. ¿Todo el mundo? En nuestro instituto preguntamos a ochenta personas —alumnos, profesores y familias— cuándo fue su última siesta.
+ Última siesta ; Personas
+ ayer o anteayer ; 13
+ el fin de semana ; 22
+ en vacaciones ; 31
+ nunca o casi nunca ; 14

De las ochenta, solo trece habían dormido la siesta en los dos últimos días. Nueve de ellas tenían más de sesenta años. Las otras cuatro eran profesores de Educación Física.

Preguntamos también por qué no duermen. La respuesta más repetida fue: «Porque trabajo». La segunda: «Porque después me levanto peor». Un profesor de Filosofía contestó: «Define dormir».
V ¿Cuál es la conclusión de la encuesta? | La siesta diaria no es tan común. | Todos los españoles duermen la siesta a diario. | Nadie duerme la siesta. | Los jóvenes duermen más. || Bare 13 av 80 hadde tatt en lur de siste to dagene. (Undersøkelsen er liten og gjelder bare én skole.)
V ¿Cuándo duermen la siesta más personas de la encuesta? | en vacaciones | los fines de semana | todos los días | nunca || 31 personer svarte «i ferien».
V ¿Por qué no se puede decir que la encuesta representa a toda España? | Porque solo preguntaron en un instituto. | Porque las respuestas son falsas. | Porque ochenta es un número par. | Porque contestaron profesores. || Et lite utvalg fra ett sted sier lite om et helt land.
V ¿Quiénes son la mayoría de los que durmieron hace poco? | personas mayores | alumnos | profesores de Filosofía | bebés || Ni av tretten var over seksti år.
V «Define dormir.» ¿Por qué es gracioso? | Porque contesta como un filósofo. | Porque no sabe español. | Porque está dormido. | Porque es una pregunta de Educación Física. || Filosofilæreren svarer med å be om en definisjon.
S La razón más frecuente para no dormir es el trabajo. | V || <Porque trabajo> ble svart flest ganger.

# Folleto: Ruta de los molinos
~ el molino = mølla · el sendero = stien · la fuente = her: kilden · el desnivel = høydeforskjellen · la cumbre = toppen
**Distancia:** 9 km (circular) · **Tiempo:** 3 h 30 min · **Desnivel:** 310 m · **Dificultad:** media

El sendero sale de la plaza de la iglesia y sigue el río durante dos kilómetros. Encontrará siete molinos antiguos. Solo uno funciona todavía: los domingos, a las doce, la familia Prieto hace harina y la vende en bolsas de un kilo.

**Importante:** en el kilómetro cuatro hay una fuente. Es la única. Llene allí la botella. A partir del kilómetro cinco no hay sombra, así que en julio y agosto recomendamos empezar antes de las nueve.

**Perros:** sí, atados. **Bicicletas:** no. **Cobertura de móvil:** solo en la cumbre, donde verá a gente levantando el brazo.

La oficina de turismo no se hace responsable de las cabras.
V ¿Cuántos molinos funcionan? | uno | siete | ninguno | dos || <Solo uno funciona todavía.>
V ¿Por qué hay que salir temprano en verano? | por el calor | por las cabras | por los perros | porque el molino cierra || Ingen skygge etter kilometer fem.
V ¿Dónde se puede coger agua? | en el kilómetro cuatro | en todos los molinos del río | en la cumbre | en el kilómetro nueve || <La única fuente> er ved kilometer fire.
V ¿Por qué levanta la gente el brazo en la cumbre? | para buscar cobertura | para saludar al grupo | para hacer deporte | para pedir ayuda || <La cobertura> = mobildekningen.
V ¿Dónde termina la ruta? | en la plaza de la iglesia | en la cumbre | en el río | no se dice || <Circular> = rundtur. Du kommer tilbake til start.
S Se puede hacer la ruta en bicicleta. | F || <Bicicletas: no.>

# Caminante (Antonio Machado, 1875–1939)
~ caminante = vandrer · las huellas = fotsporene · al andar = når man går · la senda = stien · pisar = tråkke · las estelas = kjølvannsstripene
Caminante, son tus huellas
el camino, y nada más;
caminante, no hay camino:
se hace camino al andar.
Al andar se hace camino,
y al volver la vista atrás
se ve la senda que nunca
se ha de volver a pisar.
Caminante, no hay camino,
sino estelas en la mar.
V ¿Qué dice el poema sobre el camino? | que lo creas tú mientras andas | que ya está hecho | que hay que buscarlo en un mapa | que termina en el mar || <Se hace camino al andar> = veien blir til mens du går.
V ¿Qué representa el camino? | la vida | una carretera de España | un viaje en barco | una prueba deportiva || Diktet handler ikke om vandring, men om valg og liv.
V «Y al volver la vista atrás.» ¿Qué hace el caminante? | Mira hacia el pasado. | Regresa a casa. | Cierra los ojos. | Se cae. || <Volver la vista atrás> = se seg tilbake.
V ¿Qué pasa con la senda que se ve detrás? | No se puede volver a pisar. | Se puede repetir cada año. | Es más corta. | Está llena de gente. || <Nunca se ha de volver a pisar>: du kan huske, men ikke gjøre om igjen.
V ¿Por qué compara el camino con «estelas en la mar»? | Porque desaparecen pronto. | Porque son azules. | Porque hacen ruido. | Porque llevan a una isla. || Kjølvannet etter en båt er borte etter et øyeblikk.
S El poema dice que todos debemos seguir el mismo camino. | F || Tvert imot: Ingen vei er ferdig lagt.

# Noticia: un pueblo cambia la hora
~ el campanario = klokketårnet · adelantar = stille fram · el pleno = kommunestyret · la alcaldesa = ordføreren · el entierro = begravelsen
**VILLALBA DEL CAMPO.** — Desde el lunes, el reloj del campanario de esta localidad de 412 habitantes va cinco minutos adelantado. No es un error, sino una decisión del pleno, aprobada por seis votos contra tres.

«El autobús siempre pasaba cinco minutos antes de la hora y la gente lo perdía», explica la alcaldesa, Rosario Gil. «Escribimos tres cartas a la empresa. Después pensamos que era más fácil cambiar la hora».

La oposición no está de acuerdo. «Ahora llegamos antes a todo, incluso a los entierros», se queja un concejal.

La empresa de autobuses ha publicado un comunicado. Informa de que, a partir del mes que viene, el autobús pasará diez minutos antes.
V ¿Por qué ha cambiado el pueblo la hora? | Porque la gente perdía el autobús. | Porque el reloj estaba roto. | Porque llegaba el verano. | Porque lo pidió la empresa. || Bussen kom alltid fem minutter for tidlig.
V ¿Cómo se tomó la decisión? | votando | por teléfono | preguntando a la empresa de autobuses | por error || <Aprobada por seis votos contra tres.>
V ¿Qué va a pasar el mes que viene? | La gente volverá a perder el autobús. | El autobús será gratis para todos. | El reloj se parará. | El pueblo tendrá más habitantes. || Bussen skal gå ti minutter før. Da hjelper det ikke med fem.
V ¿Qué piensa el concejal de la oposición? | Que llegan demasiado pronto a todas partes. | Que la empresa tiene razón. | Que hay que escribir más cartas. | Que el reloj es feo. || <Llegamos antes a todo, incluso a los entierros.> <El entierro> = begravelsen.
A ¿Cuántas personas votaron en total? Skriv tallet. | 9 | personas || Seks for og tre mot.
V ¿Qué tipo de texto es? | una noticia humorística | un anuncio de autobuses | una carta personal | un cuento infantil || Den er skrevet som en nyhet, med sted, sitater og tall, men alt er på spøk.

# El último de la lista
~ la vacuna = vaksinen · los labios = leppene · adivinar = gjette · sortear = trekke lodd om · la azafata = flyvertinnen · la fila = raden
Me llamo Zacarías Zurita. Piénsalo un momento.

En el colegio siempre fui el último en todo: en la foto, en la vacuna, en recibir las notas. Cuando la profesora llegaba a mí, ya sonaba el timbre. Aprendí a tener paciencia y a leer los labios de los demás, para adivinar las preguntas antes de mi turno.

Un día, en segundo de bachillerato, sortearon un viaje a Lima entre todos los alumnos. La directora metió los nombres en una caja, por orden alfabético, con cuidado. Después sacó uno sin mover los papeles. El de arriba.

En el avión, la azafata llamó a los pasajeros por filas. «Empezamos por la última», dijo.

No lloré. Pero casi.
V ¿Por qué era siempre el último? | por su apellido | por ser lento | por ser el más joven | por llegar tarde || Listene var alfabetiske, og Zurita kommer til slutt.
V ¿Qué ventaja aprendió de ser el último? | a adivinar las preguntas | a correr muy rápido | a dormir en clase | a escribir bien || Han leste på leppene til de andre før det ble hans tur.
V ¿Por qué ganó el viaje? | Porque su papel estaba arriba del todo. | Porque tenía las mejores notas del curso. | Porque conocía a la directora. | Porque nadie más quería ir. || Navnene ble lagt i alfabetisk. Det siste lå øverst.
V ¿Por qué casi llora en el avión? | Porque por una vez era el primero. | Porque tenía miedo de volar. | Porque echaba de menos a su clase. | Porque perdió la maleta. || «Vi begynner med den bakerste raden.» Endelig var det en fordel å være sist.
S La directora movió bien los papeles antes de sacar uno. | F || <Sin mover los papeles> = uten å blande.
S Zacarías viajó a la capital de Perú. | V || Lima er hovedstaden i Peru.

# Dos opiniones sobre las mascotas exóticas
~ la mascota = kjæledyret · la tortuga = skilpadda · suelto = løs · el dueño = eieren · el erizo = pinnsvinet
**Nicolás:** Tengo una serpiente desde hace dos años. No hace ruido, no necesita pasear y a mi abuela le da menos miedo que el perro del vecino. Un animal exótico no es peor que un gato si el dueño se informa bien antes.

**Renata:** Trabajo de voluntaria en un centro de animales. Cada septiembre recibimos tortugas, loros y hasta un erizo africano. Todos tenían un dueño que «se había informado». El problema no es el primer mes, es el tercer año. Además, cuando alguien suelta una tortuga en un lago, las especies de aquí lo pagan.

**Nicolás:** De acuerdo, pero eso también pasa con los perros.

**Renata:** Es verdad. Por eso no regalo ni lo uno ni lo otro. Regalo calcetines.
V ¿Qué argumento usa Nicolás? | Lo importante es que el dueño se informe. | Las serpientes son más cariñosas que los gatos. | Los perros son peligrosos. | Todos deberían tener una serpiente. || <Si el dueño se informa bien antes.>
V ¿Por qué recibe el centro tantos animales en septiembre? | Porque después del verano la gente se cansa de ellos. | Porque nacen en septiembre. | Porque hace frío. | Porque es más barato. || Det står ikke rett ut, men «problemet er det tredje året», og ferien er slutt.
V ¿Qué problema causan las tortugas en los lagos? | Hacen daño a las especies de aquí. | Ensucian los barcos. | Asustan a los niños. | Se mueren de frío siempre. || <Las especies de aquí lo pagan> = artene her må betale for det.
V ¿En qué están de acuerdo los dos? | en que también se abandonan perros | en que las serpientes son malas mascotas | en que los gatos son mejores | en nada || Nicolás sier det, og Renata svarer <es verdad>.
V «Regalo calcetines.» ¿Qué quiere decir? | Que un animal no es un regalo. | Que no tiene dinero. | Que tiene frío. | Que los animales necesitan calcetines. || Sokker kan man bytte. Et dyr er et ansvar.
S Nicolás tiene un perro. | N || Han nevner naboens hund, ikke sin egen.`);
const LESQ = spm(`v Du leser <La alcaldesa dimitió tras la reunión> og kjenner ikke <dimitir>. Hva hjelper deg mest? | norsk «demisjonere» | at verbet slutter på -ir | at setningen er kort | lengden på ordet || <Dimitir> = gå av. Fremmedord på norsk og engelsk er ofte i slekt med spanske ord.
v Hva bør du lese først i en artikkel? | overskrift, ingress og bildetekst | den siste setningen | bare de vanskelige ordene | alle tallene || De forteller temaet, så du kan gjette resten.
V ¿Qué tipo de texto empieza con «Estimada señora Ruiz:»? | una carta formal | un cuento | una receta | un mensaje a un amigo || <Estimado/Estimada> og kolon hører til formelle brev og e-poster.
V ¿Dónde lees «No tocar. Recién pintado»? | en un cartel | en una novela | en una carta de amor | en un menú || <Recién pintado> = nymalt. Korte beskjeder uten bøyde verb er typiske for skilt.
P Koble teksttype og kjennetegn. | la noticia = lugar, fecha y citas / la receta = ingredientes y pasos / el folleto = horarios y consejos / la carta al director = una opinión || Kjenner du sjangeren, vet du hva du kan vente deg.
V «El acusado habría entrado por la ventana.» ¿Qué indica «habría entrado» en una noticia? | que no está confirmado | que ocurrirá mañana | que es un consejo | que es mentira || Kondisjonalis i aviser betyr ofte «skal ha»: ikke bekreftet.`);
ferd({ id: "es11-lese", kap: "Kunne bruke det", navn: "Lese ulike sjangre", ikon: "📰", om: "Nyheter, leserbrev, noveller, brosjyrer og et dikt, og hva forfatteren egentlig mener.", lang: true, forklar: () => [
  { t: "Les først slik du leser på norsk: overskrift, bilder og første setning. Hvem skriver, til hvem, og hvorfor?" },
  { t: "Sjangeren sier hva du kan vente deg:", f: tab([["Sjanger", "Se etter"], ["<la noticia>", "hva, hvem, hvor, når"], ["<la carta al director>", "meningen og kravet: <pido que …>"], ["<el cuento>", "vendingen: <de repente, entonces>"], ["<el folleto>", "tider, priser og råd"]]) },
  { t: "Ukjent ord? Gå gjennom tre spørsmål før du slår opp:", f: bokser([["Ligner det?", "<dimitir> → demisjonere, <el error> → error", "bla"], ["Hva slags ord er det?", "<-ción, -dad>: substantiv. <-mente>: adverb.", "gronn"], ["Trenger jeg det?", "Forstår du setningen uten, leser du videre.", "oransje"]]) },
  { t: "Mye står mellom linjene. <Nadie se sienta en ellos> er en klage på benkene, selv om forfatteren kaller dem pene." },
  { t: "<No se dice> betyr at teksten verken bekrefter eller avkrefter. Bruk bare det som står der, ikke det du tror." }
], oppgave: leseopp(LES11, [av(LESQ), medArk(LES11)], 6) });

/* ==================== Skrive ==================== */
// Grad 1: 15–20 ord med mal. Grad 2: 40 ord. Grad 3: 70 ord. Grad 4: 80–90 ord. Grad 5: rundt 110 ord og friere form
const FRI1 = fri(`Skriv en **melding** til en venn: Du kommer for sent. | 15 | Sa at jeg kommer for sent (llego tarde) ; Sa hvorfor ; Sa når jeg kommer | Hola, Mateo: llego tarde, lo siento. He perdido el autobús. Estoy allí a las siete y cuarto. ¿Me pides un agua?
Skriv en **lapp** til den du bor sammen med. | 15 | Hvor jeg er (he salido a …) ; Når jeg kommer hjem (vuelvo a las …) ; Én beskjed | He salido a correr. Vuelvo a las ocho. Hay sopa en la nevera. No cierres la puerta, que no tengo llaves.
Skriv et **postkort** fra en by. Begynn med <Hola, …:> | 20 | Hvordan været er (hace …) ; Noe jeg har sett eller gjort ; En hilsen til slutt | Hola, abuela: estoy en Valencia. Hace sol y la comida está muy buena. Ayer fui a la playa y perdí una sandalia. Un beso, Nora
Skriv fire setninger om **en person du finner på**. | 20 | Navn og alder (tiene … años) ; Hvor personen bor ; Noe personen liker, og noe personen ikke liker | Se llama Rita y tiene diecinueve años. Vive en un barco. Le gustan los mapas y el té. No le gusta nadar.
Skriv en **bildetekst** til et bilde du finner på. | 15 | Hvem eller hva vi ser ; Hva som skjer (está + -ando/-iendo) ; Én detalj | Este es mi primo en la playa. Está comiendo un helado. Hace frío, pero él dice que no.
Skriv et **svar på en invitasjon**. Du kan ikke komme på lørdag. | 20 | Takket (gracias por …) ; Sa hvorfor jeg ikke kan ; Foreslo en annen dag | ¡Gracias por la invitación! Me gustaría ir, pero el sábado trabajo hasta las diez. ¿Comemos juntos el domingo? Yo llevo el postre.
Skriv i **dagboka**. Begynn slik: <Hoy ha sido un día…> | 20 | Hva slags dag det var ; To ting jeg har gjort (he + partisipp) ; En setning til slutt | Hoy ha sido un día normal. He tenido Matemáticas y he comido un bocadillo. Por la tarde ha nevado. Me gustan los días normales.
Skriv en **annonse**: Du selger en gammel ting. Begynn med <Vendo…> | 15 | Hva jeg selger ; Hvordan tingen er ; Pris | Vendo bicicleta roja. Tiene tres años y funciona bien. El timbre suena muy alto. Precio: cuarenta euros.
Skriv hva du skal gjøre i **fem dager**. Bruk <voy a>. | 20 | Brukte ukedagene med el ; Brukte voy a + infinitiv ; Minst tre ulike verb | El lunes voy a estudiar. El martes voy a llamar a mi tía. El miércoles voy a correr. El jueves voy a descansar. El viernes, también.
Skriv en historie med **tre setninger**: <Primero… Después… Al final…> | 20 | Brukte primero, después og al final ; Verbene står i indefinido ; Siste setning er en slutt | Primero hice una tarta. Después la dejé en la mesa y salí un momento. Al final el perro estaba muy contento y yo compré galletas.
Skriv en **takk** for en gave. | 15 | Takket (muchas gracias por …) ; Sa hva jeg synes om gaven ; En hilsen til slutt | Muchas gracias por el libro. Ya he leído veinte páginas y me encanta. ¿Cómo sabías que me gustan los barcos? Un abrazo
Beskriv **et rom** med fire setninger. | 20 | Brukte hay og está ; Minst to adjektiver som passer med substantivet ; En detalj | En la cocina hay una mesa grande y cuatro sillas. Una silla está rota. La ventana es pequeña, pero entra mucha luz. Siempre huele a café.`);
const FRI2 = fri(`Skriv hva du mener om **en regel** på skolen eller hjemme. | 40 | Hvilken regel det er ; Hva jeg mener (creo que …) ; To grunner (porque …, además …) | En mi instituto no se puede comer en la biblioteca. Creo que es una buena norma, porque las migas y los libros no son amigos. Además, hay un comedor muy grande al lado. Pero me gustaría poder beber agua. El agua no molesta a nadie y los exámenes dan sed.
Beskriv **en person du beundrer**. | 40 | Hvem det er ; Hvordan personen er (ser + adjektiv) ; Noe personen har gjort ; Hvorfor jeg beundrer personen | Admiro a mi vecina Petra. Tiene setenta años y es muy valiente. El año pasado aprendió a nadar porque siempre había tenido miedo del agua. Ahora va a la piscina tres veces por semana y habla con todo el mundo. La admiro porque nunca dice «ya es tarde para eso».
Skriv en **e-post til læreren** (usted): Du har glemt å levere noe. | 40 | Høflig hilsen og avslutning ; Hva jeg har glemt, og hvorfor ; Et spørsmål med puedo eller podría | Estimada profesora: le escribo porque ayer olvidé entregar el trabajo de Historia. Lo terminé el domingo, pero se quedó en la impresora de mi casa. Lo siento mucho. ¿Podría entregarlo mañana por la mañana? Se lo puedo enviar también por correo. Muchas gracias por su paciencia. Un saludo, Andrés
Fortell om **helga** i fortid. | 40 | Minst tre ting som skjedde (indefinido) ; Hvordan noe var (imperfecto) ; Ordene primero, después og al final | El sábado fui al bosque con mi tío. Primero buscamos setas durante dos horas. Hacía frío y todo estaba mojado. Después mi tío encontró una muy grande y la fotografió como a un bebé. Al final comimos pizza, porque no sabíamos si las setas eran buenas.
Beskriv **veien til skolen** med det du ser, hører og lukter. | 40 | Noe jeg ser, noe jeg hører og noe jeg lukter (huele a …) ; Presens hele veien ; Minst tre stedsord (al lado de, detrás de …) | Salgo de casa a las siete y media. Al lado de la panadería huele a pan caliente y siempre llego con hambre. En el puente oigo el agua y a un señor que silba. Detrás de la estación hay un perro viejo que siempre me mira muy serio. Yo lo saludo.
Gi **råd** til en som sover dårlig. | 40 | Minst tre råd ; Brukte puedes, deberías eller befaling ; En vennlig start og slutt | Hola: entiendo tu problema, a mí me pasó lo mismo. Deberías dejar el móvil en otra habitación. Bebe algo caliente, pero no café. También puedes leer un libro aburrido; yo tengo uno sobre impresoras. Si no te duermes, levántate un rato y prueba otra vez. ¡Suerte y buenas noches!
Skriv en **invitasjon** til en fest eller et spillekveld. | 40 | Hva, hvor og når ; Hva folk skal ta med ; Be om svar (dime si …) | ¡Hola! El viernes hacemos una noche de juegos en mi casa. Empezamos a las seis y terminamos a las diez, más o menos. Hay sopa para todos. Trae un juego, calcetines gordos y algo dulce. El timbre no funciona, así que llámame al llegar. Dime antes del jueves si vienes y si eres alérgico a los gatos.
**Sammenlikn** to årstider. Hvilken liker du best? | 40 | Brukte más … que eller menos … que ; Minst to forskjeller ; Sa hvilken jeg liker best, og hvorfor | En verano los días son más largos que en invierno y nadie lleva gorro. Sin embargo, en verano también hay más mosquitos. El invierno es oscuro, pero el chocolate caliente sabe mejor cuando fuera nieva. Prefiero el invierno, porque puedo estar en casa sin dar explicaciones.
Anbefal **et sted i Norge** til en turist fra Spania. | 40 | Hvor stedet er ; Hva man kan gjøre der (se puede …) ; Et råd om klær, mat eller vær | Te recomiendo Røros, una ciudad pequeña con casas de madera. Está en el interior y en invierno hace muchísimo frío. Se puede pasear, comprar queso y visitar una mina antigua. Lleva dos pares de calcetines y no esperes palmeras. Lo mejor es la luz azul de la tarde.
Hva ville du gjort med **tusen euro**? | 40 | Brukte kondisjonalis (compraría, iría …) ; Minst tre ting ; En overraskende slutt | Con mil euros compraría un billete de tren para ir a Granada. Dormiría en un hotel barato y comería tapas todos los días. Invitaría a mi hermana, porque ella sabe leer mapas. También ahorraría un poco. Bueno, no: con el resto compraría otro billete para volver.`);
const FRI3 = fri(`Skriv en **e-post** til vertsfamilien du skal bo hos i Colombia. | 70 | Hilsen og avslutning som passer ; Hvem du er, og hva du liker ; Minst to spørsmål ; Noe de bør vite (mat, allergi, vaner) | Hola, familia Rojas: me llamo Jonas, tengo dieciséis años y vivo en Oslo. En agosto voy a pasar tres meses con ustedes y estoy muy contento. Vivo con mi madre y con un gato que manda en la casa. Me gusta cocinar, aunque solo sé hacer cuatro platos. Soy alérgico al maní, pero lo demás lo como todo. Tengo dos preguntas: ¿hace frío en Bogotá por la noche? ¿Y puedo ir al colegio en bicicleta? No hablo perfecto, así que les pido paciencia. Muchas gracias por recibirme en su casa. Un saludo desde Noruega, Jonas.
Skriv en **omtale** av et sted du har spist. Den skal være ærlig, men rettferdig. | 70 | Hvor og når ; Én ting som var bra, og én som ikke var det ; Et råd til den som vil dit ; Minst to adjektiver som ikke er bueno eller malo | Cenamos en *La Cuchara Torcida* un viernes de octubre. El local es pequeño y ruidoso, pero la camarera fue encantadora. La sopa de tomate estaba riquísima, espesa y un poco picante. En cambio, el pescado llegó frío. Se lo dijimos y nos trajeron otro sin discutir. Los postres son caseros, y se nota. No es barato, pero las raciones son grandes: nosotros pedimos tres platos para cuatro personas y sobró comida. Os recomiendo que reservéis y que no os sentéis al lado del baño. Yo volvería, pero pediría la sopa dos veces.
Skriv **dagboka** til en gjenstand: en skolepult, et fotballmål, en buss … | 70 | Skriv i jeg-form ; Fortell om minst to hendelser ; Vis hva gjenstanden føler eller mener ; Presens eller fortid, men hold deg til ett valg | Querido diario: soy un banco de parque y hoy ha sido un día largo. Por la mañana se ha sentado una señora con un perro que me ha mordido una pata. A las doce han venido dos chicos y no se han dicho nada durante veinte minutos. Al final se han dado la mano. Me he alegrado, aunque nadie me ha preguntado. Por la tarde ha llovido y no ha venido nadie. Me gusta la lluvia, pero me siento un poco solo. Mañana es sábado: habrá niños, chicle y conflictos. Buenas noches.
Skriv et **klagebrev** på e-post om noe du har kjøpt. Vær tydelig og høflig. | 70 | Formell hilsen og avslutning (usted) ; Hva du kjøpte, og når ; Hva som er galt ; Hva du vil at de skal gjøre (les pido que …) | Estimados señores: el día 3 de noviembre compré en su tienda en línea unos auriculares de color negro. El paquete llegó el día 10, pero dentro había un secador de pelo. Es un secador muy bueno, pero no me sirve para escuchar música. Les adjunto una foto y la factura. Les pido que me envíen los auriculares lo antes posible y que me digan cómo puedo devolver el secador sin gastos. Si no es posible, prefiero que me devuelvan el dinero. Quedo a la espera de su respuesta. Un cordial saludo, Irene Solberg.
Skriv en **søknad** på en sommerjobb på et campingsted i Spania. | 70 | Hilsen og avslutning (usted) ; Hvem du er, og hvorfor du passer ; Når du kan jobbe ; Et høflig spørsmål | Estimada señora Gil: le escribo porque me interesa el trabajo de verano en su camping. Tengo diecisiete años, soy noruega y hablo inglés y un poco de español. El verano pasado trabajé en una heladería, así que sé sonreír con cuarenta personas en la cola. También sé montar una tienda de campaña bajo la lluvia, porque soy de Bergen. Puedo trabajar desde el veinte de junio hasta el diez de agosto. ¿Podría decirme si el alojamiento está incluido? Quedo a la espera de su respuesta. Un cordial saludo, Nora
Skriv en **oppskrift med personlighet**: en rett du kan lage, og historien bak. | 70 | Ingredienser og minst fire steg ; Befalingsform eller infinitiv hele veien ; Hvem du lærte den av ; En advarsel eller et tips | Gofres de mi abuelo. Necesitas huevos, harina, leche, azúcar y paciencia. Mezcla todo en un cuenco grande y deja descansar la masa media hora. Mi abuelo decía que la masa se cansa, como las personas. Calienta bien la plancha. El primer gofre siempre sale feo, así que dáselo a alguien que te quiera. Los demás, cómelos con mermelada y queso marrón. No los hagas nunca con prisa: mi abuelo los hizo una vez en diez minutos y todavía hablamos de ello.
Skriv et **innlegg på et forum**: Du har flyttet til et nytt sted og vil bli kjent med folk. | 70 | Hvem du er, og hva du liker ; Hva du synes om stedet ; Et forslag til noe dere kan gjøre sammen ; Et spørsmål til dem som leser | Hola a todos: me llamo Jonas y llegué a Logroño hace tres semanas. De momento conozco al panadero, a un gato y la parada del autobús. Me gustan el ajedrez, las películas malas y cocinar para mucha gente, pero en mi casa somos dos. La ciudad me parece tranquila y se come muy bien. ¿Alguien quiere jugar al ajedrez los jueves en la biblioteca? No hace falta ser bueno, yo pierdo casi siempre. También acepto consejos: ¿dónde se puede nadar en invierno?
Skriv en **veiledning** for en som skal passe huset eller dyret ditt i en uke. | 70 | Befalingsform (riega, no abras …) hele veien ; Minst fem beskjeder ; Hva man gjør hvis noe går galt ; En vennlig avslutning | Querida Camila: gracias por cuidar mi casa. Riega las plantas el martes, pero no riegues el cactus, que ya sufrió bastante el año pasado. Da de comer al gato a las ocho. Si te mira con cara de hambre a las nueve, no le creas. No abras la ventana de la cocina, porque después no se cierra. La llave del buzón está en la taza azul. Si se va la luz, llama a mi vecino, que sabe arreglarlo todo. Come lo que quieras. Un abrazo, Irene`);
const FRI4 = fri(`Skriv en **fortelling** som begynner slik: <Cuando abrí la puerta, no había nadie, pero en el suelo…> | 80 | Bakgrunn i imperfecto, hendelser i indefinido ; Minst fire bindeord (primero, entonces, de repente, al final) ; Noe noen sier, i anførselstegn ; En slutt som forklarer starten | Cuando abrí la puerta, no había nadie, pero en el suelo encontré una caja pequeña con mi nombre. Dentro había una llave y un papel que decía: «Sótano, 19:00». Primero pensé que era una broma de mi hermano. Sin embargo, mi hermano estaba en la ducha y cantaba. A las siete bajé con una linterna. La luz no funcionaba y olía a humedad. De repente alguien gritó: «¡Ahora!». Eran mis vecinos, con una tarta. Mi cumpleaños es en marzo y estábamos en octubre, pero no dije nada. Al final comimos todos, y la llave era de mi bici nueva.
Skriv et **blogginnlegg**: en uke uten noe du bruker hver dag (kaffe, mobil, heis, musikk …). | 80 | Overskrift som får folk til å lese ; Minst to dager med ulike hendelser ; Hva som var vanskelig, og hva som var overraskende ; Et spørsmål til leserne til slutt | **Siete días sin ascensor.** Vivo en un séptimo piso, así que la idea fue bastante tonta. El lunes subí contento y llegué a casa sin aire. El martes olvidé el pan y tuve que bajar otra vez. Lo más difícil no fue el cansancio, sino la bolsa de patatas del miércoles. En cambio, lo mejor fue conocer a los vecinos: en la escalera la gente saluda, en el ascensor mira el techo. El viernes ya no me dolían las piernas. ¿Voy a seguir? De lunes a viernes, sí. Los domingos soy débil. ¿Y vosotros, sin qué podríais vivir una semana?
Skriv et **leserbrev** til skoleavisa. Du vil ha en endring på skolen. | 80 | Hilsen (Señor director / Señora directora) ; Problemet med et konkret eksempel ; Et forslag med «pido que» eller «propongo que» + konjunktiv ; Høflig avslutning | Señora directora: le escribo porque en nuestro instituto no hay ningún sitio tranquilo para estudiar. La biblioteca cierra a las dos, justo cuando terminan las clases. Muchos de nosotros compartimos habitación en casa y allí es difícil concentrarse. Propongo que la biblioteca abra hasta las cinco dos días a la semana. Algunos alumnos mayores podríamos ayudar con las llaves y el orden. No cuesta mucho dinero y la ventaja sería grande, sobre todo antes de los exámenes. Además, los libros estarían menos solos. Espero que lea esta carta con interés. Atentamente, Amina, de primero B.
Skriv et **debattinnlegg**: Bør mobilen være forbudt på skolen hele dagen? | 90 | Meningen din i første avsnitt ; Minst to grunner ; Ett argument fra motparten, og svaret ditt ; Bindeord som además, por un lado, sin embargo, por eso | Creo que los móviles no deberían estar prohibidos todo el día, sino solo en clase. Por un lado, es verdad que distraen. En mi clase, cuando alguien mira la pantalla, los de al lado miran también. Por eso me parece bien guardarlos en una caja durante las lecciones. Por otro lado, el recreo es nuestro tiempo libre y algunos alumnos necesitan hablar con su familia. Hay quien dice que sin móvil hablaríamos más. Puede ser. Sin embargo, aprender a dejar el móvil también es una habilidad, y no se aprende con una prohibición total. En resumen, menos móvil, pero con sentido común.
Skriv en **anmeldelse** av en bok, et spill eller en serie, uten å røpe slutten. | 80 | Tittel, sjanger og hva den handler om ; Hva du synes, og hvorfor ; Hvem du vil anbefale den til ; No creo que … eller Me sorprende que … + konjunktiv | El libro cuenta la historia de una chica que trabaja de noche en una gasolinera. Cada noche, a las tres, entra un hombre y compra un solo huevo. Con esa idea tan simple, la autora construye un misterio muy original. Me gustaron sobre todo los diálogos, porque son cortos y naturales. No creo que sea un libro para todo el mundo: la primera parte es lenta y no explica casi nada. Sin embargo, a partir de la página cien no pude dejarlo. Lo recomiendo a quienes disfrutan de las historias raras y no tienen que madrugar.
Skriv et **brev til deg selv** om ti år. | 80 | Hvordan livet ditt er nå (presens) ; Hva du tror har skjedd (framtid) ; Hva du håper (espero que + konjunktiv) ; Ett råd | Hola, Nora de veintiséis años: te escribo desde tu habitación de siempre. Mañana tengo un examen y debería estar estudiando. Supongo que vivirás en otra ciudad y que tendrás una cafetera cara. Espero que sigas tocando el violín y que todavía llames a la abuela los domingos. ¿Has aprendido por fin a aparcar? Te doy un consejo: no tires la chaqueta verde. Y otro: si algo te da miedo, hazlo un martes, que los martes no pasa nada. Un abrazo de tu yo cansado, pero optimista.
Skriv en **nyhetssak** om noe lite og rart som har skjedd der du bor. | 80 | Overskrift og sted ; Hva, hvem, hvor og når i første avsnitt ; Minst ett sitat ; Nøytral tone, selv om saken er tullete | **Una cabra entra en un supermercado de Voss.** VOSS. — Una cabra entró ayer por la tarde en un supermercado del centro y se quedó allí casi una hora. Según los empleados, el animal comió dos lechugas y miró las revistas. «Fue el cliente más tranquilo del día», explicó la encargada. Los bomberos intentaron sacarla con una cuerda, pero la cabra no quiso moverse. Finalmente salió sola cuando un niño abrió una bolsa de galletas. El dueño del animal, un vecino de la zona, ha pagado las lechugas. Las galletas las pagó el niño.
Skriv en tekst som **sammenlikner** livet ditt med livet til en på din alder i et spansktalende land. | 80 | Minst tre likheter eller forskjeller ; más … que, menos … que, tan … como ; Bruk mientras que eller en cambio ; Unngå påstander om «alle» | Mi amiga Camila vive en Bogotá y yo vivo en Tromsø. Las dos tenemos dieciséis años y las dos odiamos madrugar, pero ella se levanta a las cinco y yo a las siete. Su colegio es más grande que el mío: en su clase son treinta y ocho, mientras que en la mía somos veintidós. Ella va en bici todo el año. Yo también, pero en enero llevo casco, guantes y miedo. En su ciudad los días duran casi lo mismo todo el año; aquí, en cambio, en diciembre no sale el sol. Aun así, hablamos de lo mismo: exámenes, música y comida.`);
const FRI5 = fri(`Skriv en **fortelling i tre korte scener**. Samme sted, tre ulike tidspunkter. | 110 | Tidspunktet som overskrift til hver scene ; Noe som går igjen i alle tre ; Indefinido, imperfecto og minst ett pluskvamperfektum ; Ikke forklar slutten, vis den | **1985.** El banco era nuevo y olía a pintura. Una chica se sentó a esperar a alguien. Llevaba un libro, pero no pasaba las páginas. A las ocho se levantó y se fue. Había dejado el libro en el banco. **2004.** Un niño encontró una fecha escrita en la madera: 12 de mayo. Preguntó a su padre qué significaba. «Nada», dijo su padre, y miró hacia otro lado. Después se sentó un momento, aunque tenían prisa. **Hoy.** Están quitando los bancos viejos de la plaza. Una señora de pelo blanco pide permiso para sentarse un minuto. Los trabajadores paran las máquinas. Por la calle viene un hombre mayor, muy despacio, con un libro en la mano. Llega con cuarenta años de retraso. Ella mira el reloj y se ríe.
Skriv en **tale** til avslutningen på skolen. | 110 | Hilsen til dem som hører på ; Et minne med en konkret detalj ; Takk til noen ; Et ønske med que eller espero que + konjunktiv | Queridos compañeros, queridos profesores, querida máquina de café: hoy nos vamos. El primer día nos sentamos todos en la última fila, y la profesora de Lengua movió su mesa al fondo de la clase. Desde entonces no hemos tenido última fila. Aquí he aprendido a dividir, a discutir sin gritar y a dormir con los ojos abiertos. También he aprendido que se puede pedir ayuda. Gracias a los que corrigieron nuestros textos un domingo por la noche. Gracias al conserje, que encontró mi abrigo cuatro veces. Espero que volváis a veros, que os equivoquéis mucho y que alguien os espere siempre en la puerta. Y espero que el próximo curso cuide la máquina. Funciona si le das un golpe suave, a la izquierda. Muchas gracias.
Skriv en **reportasje** fra et sted der det skjer lite: en venterom, en parkeringsplass, en buss. | 110 | Presens, så leseren er til stede ; Minst to personer med sitat ; Lyder, lukter eller tall ; En avslutning som peker tilbake på starten | **Sala de espera.** Son las nueve y diez y en la sala hay siete personas y once sillas. Nadie se sienta al lado de nadie. El reloj va tres minutos atrasado. «Lo sabemos», dice la recepcionista, «pero así los médicos llegan puntuales». Un señor con sombrero lee una revista de 2019. Ya la ha leído, pero le gusta el final. Una niña cuenta los peces del acuario y siempre le falta uno. A las nueve y media entra una mujer con una tarta. «Es para la doctora», explica. «Hoy no me duele nada». Entonces pasa algo raro: todos empiezan a hablar. El señor cuenta cómo termina la revista. La niña encuentra el pez que faltaba, detrás de una piedra. Cuando llaman a la primera persona, ya no queda ninguna silla vacía en medio.
Skriv **to brev**: et som ble sendt, og svaret som kom for sent. | 110 | To ulike stemmer ; Hilsen og avslutning i begge ; Noe leseren forstår, men ikke den som skriver ; Et ønske eller en følelse med konjunktiv | Querido Pablo: te escribo porque por teléfono me pongo nerviosa. El domingo salgo para Chile y voy a estar allí dos años. Si quieres que me quede, dímelo antes del sábado. Si no contestas, lo entenderé. Cuida mis plantas. Un abrazo, Elena. — Querida Elena: acabo de encontrar tu carta. Estaba dentro de un libro de cocina, entre las lentejas y el arroz. El cartero la había dejado en casa de la vecina y la vecina no quería molestar. Hoy es martes. He leído la frase del sábado unas veinte veces. Espero que Chile te trate bien y que haga sol. Las plantas están vivas, y una ha llegado al techo. No sé si dos años son mucho tiempo para una planta. Para mí, sí. Escríbeme. Esta vez voy a mirar en todos los libros. Pablo
Skriv en **kronikk med glimt i øyet**: Forsvar noe alle klager på (mandager, regn, kø …). | 110 | Meningen din i første setning ; Minst tre grunner, og en av dem er alvorlig ment ; Svar på en innvending ; Es importante que …, no creo que … eller quizás + konjunktiv | **En defensa de la lluvia.** Todo el mundo se queja de la lluvia, y creo que es una injusticia. Primero, la lluvia es puntual: en Bergen viene siempre. Segundo, nos da conversación. Sin ella, dos vecinos en un ascensor solo podrían mirar el techo. Además, nadie te pregunta por qué te quedas en casa un domingo de lluvia. En cambio, si hace sol, tienes que ser feliz al aire libre. Algunos dicen que la lluvia los pone tristes. Los entiendo, pero no creo que sea culpa suya: también hay gente triste en la playa, con arena en el bocadillo. Y ahora en serio: hay lugares donde llevan meses mirando el cielo. Quizás sea importante que lo recordemos cuando abrimos el paraguas. Yo, por si acaso, hoy le he dado las gracias. Luego he vuelto a casa a cambiarme los calcetines.
Skriv et **intervju** med en du finner på, og som har et uvanlig yrke. | 110 | En kort innledning om personen ; Minst fire spørsmål og svar ; Ett svar som overrasker ; Personen skal ha sin egen måte å snakke på | Ramón tiene sesenta y un años y trabaja de silencio. Así lo dice él. En realidad, cuida la biblioteca de un pueblo. **¿Cuándo empezó?** Hace treinta años. Antes tocaba la batería. **¿Y no lo echa de menos?** Sí, los jueves. Por eso los jueves coloco los libros con más fuerza. **¿Qué es lo más difícil de su trabajo?** Los estornudos. No se pueden prohibir. Una vez una señora estornudó once veces y al final aplaudimos. **¿Qué libro recomienda?** El que nadie ha sacado desde 1994. Se llama *Las setas y yo*. Me da pena. **¿Ha leído todos los libros de la biblioteca?** No. Me faltan dos. Los leo muy despacio, porque no sé qué voy a hacer después. **¿Quiere decir algo más?** Sí, pero aquí no. Salga conmigo a la calle y se lo cuento.
Skriv en tekst der **det samme måltidet** blir fortalt av to personer. | 110 | To jeg-fortellere som er uenige ; Minst tre detaljer som går igjen hos begge ; Sin embargo, en cambio eller aunque ; La leseren avgjøre hvem som har rett | **La madre.** La cena fue perfecta. Hice arroz con verduras, la receta de mi suegra, y todos repitieron. Mi hijo estaba muy hablador. Nos contó cosas del instituto y se ofreció a fregar los platos. Hacía mucho que no nos reíamos tanto. A las diez nadie quería levantarse de la mesa. **El hijo.** El arroz estaba quemado. Mi padre lo miró y repitió, así que yo repetí también. Hablé sin parar porque había suspendido Física y no quería preguntas. Conté lo del profesor y la paloma, que ni siquiera es verdad. Después fregué los platos para no estar solo con mi padre. Sin embargo, cuando mi madre se rio, se me olvidó todo. Se reía como antes. A las diez seguíamos allí. Mañana se lo digo. O el domingo, que no hay arroz.
Skriv en **fri tekst** som begynner og slutter med den samme setningen. Setningen skal bety noe nytt til slutt. | 110 | Første og siste setning er like ; Noe som forandrer meningen underveis ; Variert setningslengde ; Minst fire bindeord | No había nadie en casa. Lo supe por el silencio, que era demasiado limpio. Normalmente se oye la radio de mi abuelo, el grifo que gotea y a mi hermana, que canta mal a propósito. Abrí la nevera. Faltaba la tarta. Faltaban también las sillas del jardín y, lo más raro, el perro. Pensé en ladrones, pero ¿qué ladrón roba un perro tan gordo y tan viejo? Entonces sonó mi teléfono. «¿Dónde estás?», preguntó mi madre. Detrás de ella se oían una radio, risas y una canción espantosa. «Llevamos una hora en el parque con tu tarta. Te dijimos a las cinco». Miré el reloj y luego el calendario. Era mi cumpleaños y lo había olvidado. Cogí la bici y pedaleé como un loco. Detrás de mí, la puerta quedó abierta. No importaba. No había nadie en casa.`);
const SKR1 = spm(`P Koble hilsenen og mottakeren. | Hola, abuela: = bestemor / Estimado señor Ruiz: = en du ikke kjenner / Querida Camila: = en god venninne / Señora directora: = redaktøren i en avis || På spansk kommer det kolon etter hilsenen, ikke komma.
V Escribes a un amigo. ¿Cómo terminas? | Un abrazo | Atentamente | Reciba un cordial saludo | Quedo a la espera || <Un abrazo> = en klem. Helt vanlig mellom venner.
V ¿Qué signo va después de «Hola, Mateo» en una carta? | dos puntos (:) | un punto (.) | un signo de interrogación (?) | nada || <Hola, Mateo:> og så ny linje.
v Du skriver et spørsmål på spansk. Hva må du huske? | tegn foran og bak: <¿…?> | bare tegn bak: <…?> | stor bokstav i alle ord | punktum etter spørsmålstegnet || <¿Dónde estás?> Spørretegnet snus foran, og det samme gjelder <¡…!>.
G Bind setningene sammen. | Me gusta el café, [pero|porque|cuando] no por la noche. Por la noche bebo té [porque|pero|o] quiero dormir. || <Pero> = men, <porque> = fordi.
G Bind setningene sammen. | [Cuando|Pero|Porque no] llego a casa, como algo [y|pero no|o que] descanso un rato. || <Cuando> = når.
G Pass på samsvaret. | Tengo una habitación [pequeña|pequeño|pequeñas] con dos ventanas [grandes|grande|grandas]. || <Una habitación pequeña>, <dos ventanas grandes>.
T Rett opp feilen: <Me gusta los libros.> | Me gustan los libros. || Flere ting: <gustan>.
T Rett opp feilen: <Tengo dieciséis.> Skriv at du er seksten år. | Tengo dieciséis años. || På spansk må <años> være med.
T Rett opp feilen: <Yo soy en casa.> | Yo estoy en casa. / Estoy en casa. || Hvor noen er: <estar>.
T Skriv på spansk: «Jeg bor i Oslo, men jeg er fra Bodø.» | Vivo en Oslo, pero soy de Bodø. / Yo vivo en Oslo, pero soy de Bodø. || <Vivir en>, <ser de>.
R Sett meldingen i rekkefølge. | Hola, Ana: / No puedo ir mañana. / Tengo que trabajar. / ¿Quedamos el jueves? / Un beso, Hugo || Hilsen, beskjed, grunn, forslag, avslutning.
M Trykk på setningen som **ikke** passer i meldingen. | Hola, Diego. / Llego a las seis. / La capital de Perú es Lima. / ¿Me esperas en la puerta? | 2 || En melding bør holde seg til saken.
C Hva slags ord er det? | bindeord: pero ; porque ; también / tidsord: ayer ; después ; mañana / adjektiv: cansado ; barato ; rojo || En tekst trenger alle tre.
W Bygg setningen: «Jeg skriver til deg fordi jeg har et spørsmål.» | Te escribo porque tengo una pregunta. | por qué / tienes || <Te escribo> = jeg skriver til deg.`);
const SKR5 = spm(`T Gjør teksten bedre: Bytt ut <muy bueno> med ett sterkt adjektiv. <El concierto fue muy bueno.> | El concierto fue buenísimo. / El concierto fue excelente. / El concierto fue estupendo. / El concierto fue fantástico. / El concierto fue increíble. / El concierto fue genial. / El concierto fue maravilloso. / El concierto fue magnífico. / El concierto fue impresionante. / El concierto fue espectacular. || Ett presist ord virker sterkere enn <muy> + noe vanlig.
T Slå sammen med <aunque>. Begynn med <Aunque>: <Llovía. Salimos a pasear.> | Aunque llovía, salimos a pasear. / Aunque estaba lloviendo, salimos a pasear. || <Aunque> + imperfecto: selv om det regnet (og det gjorde det).
T Slå sammen med <cuyo>, <cuya>: <Es un escritor. Sus libros son cortos.> Begynn med <Es un escritor …>. | Es un escritor cuyos libros son cortos. || <Cuyo> = hvis. Det retter seg etter tingen: <cuyos libros>.
T Skriv høflig til en avis: «Jeg foreslår at byen setter opp flere benker.» Begynn med <Propongo que la ciudad …>, og bruk <poner>. | Propongo que la ciudad ponga más bancos. || <Proponer que> + konjunktiv: <ponga>.
G Skriv nyansert. | [Es posible que|Es seguro que no|Claro que] el plan [funcione|funciona|funcionó], pero cuesta mucho dinero. || <Es posible que> + konjunktiv.
G Hold på tonen i et leserbrev. | [Me sorprende|Flipo con|Qué fuerte] que nadie [haya contestado|ha contestado|contestó] a nuestra carta. || <Me sorprende que> + konjunktiv. De to andre er muntlige.
G Vei for og imot. | [Es cierto que|Por ejemplo|Ojalá] el coche es cómodo; [ahora bien|es decir|además], la ciudad necesita aire limpio. || <Es cierto que …; ahora bien, …> = det er riktig at …, men … Et modent grep i en meningstekst.
V ¿Qué frase presenta bien la opinión contraria? | Hay quien piensa que los exámenes son necesarios. | Solo un tonto puede defender los exámenes. | Los exámenes, ya se sabe. | Nadie está a favor de los exámenes. || <Hay quien piensa que …> = noen mener at … Rettferdig mot motparten, og da blir svaret ditt sterkere.
V «El viejo reloj tosió las doce.» ¿Qué recurso usa el autor? | trata una cosa como a una persona | repite la misma palabra | hace una pregunta | exagera un número || Klokka hoster (<toser>). Det heter besjeling eller personifisering.
V ¿Qué primera frase crea más preguntas? | El día que murió el pez, mi padre se compró un traje. | Mi padre se llama Juan y trabaja en una oficina del centro. | Voy a contar una historia sobre mi familia. | Era un día normal. || To ting som ikke ser ut til å høre sammen. Leseren må videre for å forstå.
V ¿Qué versión muestra mejor el miedo? | Dejó la luz encendida y contó hasta mil. | Tenía un miedo enorme, enorme de verdad. | Era una persona con miedo a la oscuridad. | El miedo es una emoción fuerte. || Handlingen viser følelsen, så du slipper å nevne den.
M Trykk på setningen som **forklarer for mye**. | Guardó las dos tazas. / Una estaba limpia desde hacía un año. / Esto significa que ella vivía sola y estaba triste. / Apagó la luz de la cocina. | 2 || Den rene koppen har alt fortalt det. Stol på leseren.
F ¿Qué hace más fuerte un texto de opinión? | un dato con su fuente ; un ejemplo que has visto ; una respuesta al argumento contrario | palabras como «siempre» y «todos» ; insultar a quien piensa distinto || Overdrivelser og skjellsord er lette å avvise. Det er ikke fakta og eksempler.
R Sett argumentasjonen i rekkefølge. | Creo que el autobús nocturno debe seguir. / Muchos jóvenes trabajan hasta las once. / Es cierto que algunos días va casi vacío. / Sin embargo, un taxi cuesta treinta euros. / Por eso pido que el ayuntamiento lo mantenga. || Mening, grunn, innvending, svar, forslag.`);
const SKR = spm(`V Estimado señor Ruiz: … ¿Qué despedida va con este saludo? | Atentamente, | Besitos, | Chao, | Un abrazo fuerte, || Formell hilsen krever formell avslutning: <atentamente> eller <un cordial saludo>.
V ¿Qué comienzo de artículo de opinión es más claro? | Creo que los deberes deberían ser voluntarios. | Hoy es martes y voy a escribir sobre una cosa que pasa. | Este texto trata de un tema. | Hola, soy yo otra vez. || Meningen kommer med en gang, så leseren vet hva du skal argumentere for.
V ¿Qué título invita más a leer? | Tres noches con un loro ajeno | Mi texto | Un animal | Cosas que pasaron || Konkret og litt overraskende. <Ajeno> = som tilhører noen andre.
M Trykk på setningen som **ikke** hører hjemme i et formelt brev. | Le escribo para informarle de un problema. / Oye, esto no mola nada. / Les adjunto la factura. / Quedo a la espera de su respuesta. | 1 || <Molar> = være kult (slang i Spania).
M Trykk på setningen som er en **overflødig gjentakelse**. | La casa era vieja. / Era una casa antigua que tenía muchos años. / Por la noche crujía el suelo. / Nadie quería dormir arriba. | 1 || Den sier det samme som den første. <Crujir> = knirke.
G Bind setningene sammen. | Quería salir, [pero|porque|por eso] llovía. [Por eso|Aunque|Sin embargo] me quedé en casa y leí un libro. || <Pero> = motsetning. <Por eso> = følge.
G Bind argumentene sammen. | [Por un lado|Al final|De repente], el transporte es gratis. [Por otro lado|Porque|Por ejemplo que], pasa muy pocas veces. || <Por un lado … por otro lado …> veier to sider mot hverandre.
G Hold deg til samme fortid. | Entró, [dejó|dejaba|deja] la mochila y [se sentó|se sentaba|se sienta] sin decir nada. || En rekke hendelser etter hverandre: <indefinido> hele veien.
T Gjør teksten bedre: slå sammen med <que>. <Tengo una vecina. La vecina toca la trompeta.> | Tengo una vecina que toca la trompeta. || <Que> gjør to korte setninger til én.
T Gjør teksten bedre: unngå gjentakelsen. <Compré un libro y leí el libro en un día.> | Compré un libro y lo leí en un día. / Compré un libro y me lo leí en un día. || <El libro> → <lo>.
T Skriv ønsket med konjunktiv: «Jeg håper De svarer meg snart.» (formelt, <usted>) | Espero que me responda pronto. / Espero que me conteste pronto. || <Espero que> + konjunktiv: <responda, conteste>.
T Rett opp feilen i setningen: <La gente son muy simpática.> | La gente es muy simpática. || <La gente> er hunkjønn entall: <la … es … simpática>.
T Rett opp feilen i setningen: <Me gusta mucho las películas antiguas.> | Me gustan mucho las películas antiguas. || Det er filmene som «gleder»: flertall, <gustan>.
T Rett opp feilen i setningen: <Fui en Madrid con mi clase.> | Fui a Madrid con mi clase. / Fui con mi clase a Madrid. || Bevegelse til et sted: <ir a>.
F ¿Qué revisas antes de entregar un texto? | los verbos ; las tildes ; si falta algo de la tarea | el color del bolígrafo ; cuántas palabras difíciles hay || Ta én ting om gangen: først verbene, så samsvar, så aksenter.
R Sett arbeidet med en tekst i rekkefølge. | Leo bien la tarea. / Apunto ideas sueltas. / Escribo un borrador. / Leo el texto en voz alta. / Corrijo los errores y lo entrego. || <El borrador> = kladden. Å lese høyt avslører setninger som ikke henger sammen.
C Hvor i argumentasjonen hører uttrykket hjemme? | dar una opinión: En mi opinión… ; Creo que… / añadir una razón: Además… ; También… / concluir: En resumen… ; Por todo esto… || Tre deler du finner igjen i nesten alle meningstekster.
V ¿Qué asunto es mejor para un correo a un profesor? | Pregunta sobre el trabajo del lunes | Hola, soy yo, tengo una duda muy importante | URGENTE, URGENTE, URGENTE | (sin asunto) || Emnefeltet skal si hva e-posten gjelder. <El asunto> = emnet.
V Escribes a tu abuela. ¿Qué frase suena natural? | Me acordé de ti al ver unas naranjas. | Me dirijo a usted para comunicarle mi cariño. | Quedo a la espera de su abrazo. | Por la presente, la saludo. || De andre er stive formler fra offisielle brev.
V ¿Qué frase da un ejemplo concreto? | Ayer esperé el autobús cuarenta minutos bajo la lluvia. | El transporte público funciona bastante mal en muchas ciudades. | Hay muchos problemas en general. | Todo el mundo lo sabe. || Tid, sted og tall gjør at leseren tror på deg.
V «Algunos dicen que es caro. Sin embargo, reparar cuesta más.» ¿Qué hace el autor? | responde a un argumento contrario | cambia de tema | pide dinero | cuenta una anécdota || Ta med innvendingen før leseren rekker å tenke den.
V ¿Qué final deja mejor sabor en un cuento? | Cerré la puerta. Detrás, alguien la volvió a abrir. | Y esto es el final del cuento. | Ya no sé qué más escribir. | Fin. Muchas gracias por leer mi cuento hasta el final. || La den siste setningen gi leseren noe å tenke på.
V ¿Qué frase describe sin decir «estaba nervioso»? | Movía el pie y miraba el reloj cada minuto. | Estaba muy nervioso, pero que muy nervioso aquel día. | Era una persona nerviosa. | Tenía nervios en general. || Vis det med handling. Da ser leseren det selv.
M Trykk på setningen som er **for muntlig** i en søknad. | Me interesa mucho este puesto. / Tengo experiencia con niños. / Pues nada, que me llaméis. / Le adjunto mi currículum. | 2 || <Pues nada> = nei, altså … Det hører hjemme i en samtale.
M Trykk på setningen som **ikke** handler om temaet i avsnittet. | El parque necesita más luz. / De noche nadie pasa por allí. / Mi prima se llama Elena. / Con cuatro farolas sería suficiente. | 2 || Hvert avsnitt skal ha ett tema. <La farola> = gatelykta.
M Trykk på setningen der **tonen skifter** feil vei. | Estimada directora: / Le escribo por el horario de la biblioteca. / ¿Tú qué crees, tía? / Le agradezco su tiempo. | 2 || <Tía> er slang mellom venner i Spania. Resten bruker <usted>.
G Skriv til noen du ikke kjenner. | [Le|Te|Os] escribo porque [quisiera|quiero que|quise] hacer una reserva para tres noches. || <Quisiera> = jeg skulle gjerne. Det er høfligere enn <quiero>.
G Sett riktig bindeord. | [Como|Por eso|Aunque] no había luz, encendimos velas. [Además|Pero|Por eso no], hacía un frío horrible. || <Como> først i setningen = siden, ettersom. <Además> = i tillegg.
G Sett riktig bindeord. | [Aunque|Porque|Como] llovía mucho, salimos a correr. [Al final|Por ejemplo|Por un lado] volvimos en taxi. || <Aunque> = selv om.
G Pass på samsvaret. | Las noches [eran|era|es] largas y las calles [estaban vacías|estaba vacía|estaban vacíos]. || Hunkjønn flertall hele veien: <las calles … vacías>.
T Rett opp feilen i setningen: <Soy de acuerdo contigo.> | Estoy de acuerdo contigo. || Det heter <estar de acuerdo>.
T Rett opp feilen i setningen: <He visto Carmen en la plaza.> | He visto a Carmen en la plaza. || Når objektet er en person, trengs <a>.
T Rett opp feilen i setningen: <Mi hermano es más alto de yo.> | Mi hermano es más alto que yo. || Sammenlikning: <más … que>.
T Gjør setningen høfligere med <podría> (usted): <¿Me manda la factura?> | ¿Me podría mandar la factura? / ¿Podría mandarme la factura? / ¿Me podría enviar la factura? / ¿Podría enviarme la factura? / ¿Podría usted mandarme la factura? || <Podría> + infinitiv. Pronomenet kan stå foran eller henge bakpå.
T Gjør teksten bedre: slå sammen med <donde>. <Es un pueblo. En el pueblo no hay semáforos.> | Es un pueblo donde no hay semáforos. / Es un pueblo en el que no hay semáforos. || <Donde> peker tilbake på stedet.
P Koble uttrykk og oppgave i teksten. | para empezar = el primer argumento / en cambio = una diferencia / por ejemplo = un caso concreto / en conclusión = el final || Bindeordene er veiskilt for leseren.
R Sett e-posten i rekkefølge. | Estimada señora Gil: / Le escribo por el curso de cerámica. / ¿Quedan plazas libres en enero? / Muchas gracias de antemano. / Un cordial saludo, || Hilsen, grunn, spørsmål, takk, avslutning. <De antemano> = på forhånd.
F ¿Qué hace más viva una descripción? | un olor ; un sonido ; un detalle pequeño | la palabra «bonito» tres veces ; una lista de adjetivos || La leseren få høre og lukte, ikke bare se.`);
ferd({ id: "es11-skrive", kap: "Kunne bruke det", navn: "Skrive med mottaker", ikon: "✍️", om: "Fortelling, blogg, leserbrev og e-post, med riktig tone, sjekkliste og eksempler.", uprovd: true, lang: true, per: 6, unike: 20, forklar: () => [
  { t: "Før du skriver: Hvem skal lese, og hva vil du at de skal gjøre, føle eller vite? Svaret bestemmer tonen." },
  { t: "Hilsen og avslutning hører sammen:", f: tab([["Til hvem", "Start", "Slutt"], ["en venn", "<Hola, Mateo:>", "<Un abrazo>"], ["noen du ikke kjenner", "<Estimada señora Gil:>", "<Un cordial saludo>"], ["en avis", "<Señora directora:>", "<Atentamente>"]]) },
  { t: "Et avsnitt som argumenterer, har tre ledd:", f: bokser([["<Creo que la biblioteca debería abrir más horas.>", "Meningen", "bla"], ["<Muchos compartimos habitación y en casa no hay silencio.>", "Grunnen, med noe konkret", "gronn"], ["<Por eso propongo que abra hasta las cinco.>", "Forslaget (konjunktiv)", "oransje"]]) },
  { t: "Bytt ut gjentakelser med pronomen og <que>:", f: feilrett([["Compré un libro. Leí el libro en un día.", "Compré un libro y lo leí en un día."], ["Tengo una vecina. La vecina canta.", "Tengo una vecina que canta."]]) },
  { t: "Les teksten tre ganger til slutt: én gang for verbene, én gang for samsvar (<las casas blancas>) og én gang for aksentene. Skriv selv først, og bruk hjelpemidler etterpå." }
], oppgave: grader([[heile(FRI1), heile(av(SKR1)), heile(FRI1), heile(av(SKR1))], [heile(FRI2), heile(av(SKR1)), heile(FRI2), heile(av(SKR))], [heile(FRI3), heile(av(SKR)), heile(FRI3), heile(av(SKR))], [heile(FRI4), heile(av(SKR)), heile(FRI4), heile(av(SKR5))], [heile(FRI5), heile(av(SKR5)), heile(FRI5), heile(av(SKR5))]]) });

/* ==================== Lære ord av ord ==================== */
const ORDF = PAR(parbank(`zapato = la zapatería || <-ería>: butikken. Sko → skobutikk.
libro = la librería || <-ería>: butikken. Å låne bøker gjør du i <la biblioteca>.
nadar = el nadador || <-dor>: den som gjør noe. Svømme → svømmer.
sal = salado || <-ado>: som har fått noe. Salt → salt (smak).
comer = el comedor || <-dor> kan også være et sted: spisestua.
dormir = el dormitorio || <-torio>: stedet. Sove → soverom.
enfermo = la enfermedad || <-edad>: syk → sykdom.
alto = la altura || <-ura>: høy → høyde.
posible = la posibilidad || <-dad>: egenskap. Norsk ofte «-het» eller «-tet».
informar = la información || <-ción>: handlingen eller resultatet. Norsk ofte «-sjon».
feliz = la felicidad || <-dad>, og <z> blir <c> foran <i>.
libre = la libertad || <-tad> er en variant av <-dad>.
solo = la soledad || <-edad> etter korte adjektiver: ensom → ensomhet.
decidir = la decisión || <-sión> er søster til <-ción>.
pobre = la pobreza || <-eza> lager også egenskaper: fattig → fattigdom.
triste = la tristeza || Trist → tristhet.
mover = el movimiento || <-miento>: det å gjøre noe. Bevege → bevegelse.
conocer = el conocimiento || Kjenne, vite → kunnskap.
viajar = el viajero || <-ero>: den som gjør noe.
trabajar = el trabajador || <-dor>: den som gjør noe.
pan = la panadería || <-ería>: butikken.
fruta = la frutería || <-ería>: butikken eller boden.
peligro = peligroso || <-oso>: full av. Fare → farlig.
ruido = ruidoso || Bråk → bråkete.
fácil = fácilmente || <-mente>: slik noe skjer. Aksenten blir stående.
lento = lentamente || <-mente> legges til hunkjønnsformen: <lenta + mente>.
aparecer = desaparecer || <des->: det motsatte.
paciente = impaciente || <im-> foran <p> og <b>.
justo = injusto || <in->: ikke.
hacer = deshacer || Gjøre → gjøre om, oppheve.
cantar = el cantante || <-ante>: den som gjør noe. Synge → sanger.
llegar = la llegada || Partisippet i hunkjønn kan bli et substantiv: ankomsten.
cómodo = incómodo || <in->: det motsatte. Behagelig → ubehagelig.
leer = la lectura || Lese → lesing. Stammen skifter litt: <leer, lector, lectura>.
conocido = desconocido || <des->: det motsatte. Kjent → ukjent.
periódico = el periodista || <-ista>: yrket. Avis → journalist.
hambre = hambriento || Sult → sulten. Mer bokspråk enn <tener hambre>.
olvidar = inolvidable || <in-> + <olvidar> + <-able>: som ikke kan glemmes.
creer = increíble || <in-> + <creer> + <-ible>: ikke til å tro.
nube = nublado || <-ado>: sky → skyet.`), { par: "Koble ordene som hører til samme familie.", a: "Hvilket ord er dette laget av?", b: "Hvilket ord er laget av dette?" }, "", "Let etter den delen av ordet som er lik.");
const ENDE = GR(gruppebank(`egenskap (-dad, -eza) | la bondad ; la belleza ; la igualdad ; la amabilidad ; la riqueza ; la claridad ; la felicidad ; la tristeza ; la realidad ; la velocidad ; la pureza ; la puntualidad || Alle er hunkjønn.
handling (-ción, -miento) | la construcción ; el nacimiento ; la traducción ; el descubrimiento ; la invitación ; el pensamiento ; el entrenamiento ; la explicación ; la participación ; el crecimiento ; la organización ; el movimiento || <-ción> er hunkjønn, <-miento> hankjønn.
person (-dor, -ista, -ero) | el pescador ; la taxista ; el cocinero ; la nadadora ; el guionista ; la jardinera ; el camarero ; la periodista ; el corredor ; la enfermera ; el futbolista ; la trabajadora || <-ista> er likt for begge kjønn.
butikk (-ería) | la librería ; la zapatería ; la pescadería ; la heladería ; la carnicería ; la papelería ; la panadería ; la frutería ; la juguetería ; la joyería ; la floristería ; la pastelería || <La librería> er bokhandelen, ikke biblioteket.`), { sorter: "Sorter etter hva endelsen forteller.", hvilke: "Hvilke ord har endelser som viser **#**?" }, "Se på slutten av ordet.");
const LAG = L(`El [entrenamiento] es a las siete. | treningen | entrenar || <Entrenar> → <el entrenamiento>.
La [salida] está al fondo, a la derecha. | utgangen | salir || <Salir> → <la salida>.
Necesito una [explicación]. | forklaring | explicar || <Explicar> → <la explicación>: <c> foran <a>.
El [cocinero] canta mientras trabaja. | kokken | cocinar || <Cocinar> → <el cocinero>.
La [pescadería] cierra los lunes. | fiskebutikken | pescado || <Pescado> → <la pescadería>.
Es una calle muy [ruidosa]. | bråkete | ruido || <Ruido> → <ruidoso>, her hunkjønn: <ruidosa>.
La [enfermedad] duró dos semanas. | sykdommen | enfermo || <Enfermo> → <la enfermedad>.
El agua del mar es [salada]. | salt | sal || <Sal> → <salado>. <El agua> er hunkjønn: <salada>.
Su [amabilidad] me sorprendió. | vennlighet | amable || <Amable> → <la amabilidad>: <-ble> blir <-bilidad>.
La [traducción] no es buena. | oversettelse | traducir || <Traducir> → <la traducción>.
Conduce muy [lentamente]. | langsomt | lento || Hunkjønnsformen <lenta> + <-mente>.
Es un camino muy [peligroso]. | farlig | peligro || <Peligro> → <peligroso>.
Su [decisión] fue rápida. | avgjørelse | decidir || <Decidir> → <la decisión>.
La [belleza] del paisaje es increíble. | skjønnhet | bello || <Bello> → <la belleza>.
Hoy empieza la [construcción] del puente. | byggingen | construir || <Construir> → <la construcción>.
Es [imposible] aparcar aquí. | umulig | posible || <Posible> → <imposible>: <im-> foran <p>.
Me gusta la [tranquilidad] del pueblo. | roen | tranquilo || <Tranquilo> → <la tranquilidad>.
El [nacimiento] del bebé cambió todo. | fødselen | nacer || <Nacer> → <el nacimiento>.
Vive en la [pobreza]. | fattigdom | pobre || <Pobre> → <la pobreza>.
Habla [claramente], por favor. | tydelig | claro || <Clara> + <-mente>.
Esa norma es [injusta]. | urettferdig | justo || <Justo> → <injusto>, her hunkjønn: <injusta>.
Buscan un [trabajador] con experiencia. | arbeider | trabajar || <Trabajar> → <el trabajador>.
Los calcetines [desaparecen] en la lavadora. | forsvinner | aparecer || <Aparecer> → <desaparecer>.
Siento mucha [curiosidad]. | nysgjerrighet | curioso || <Curioso> → <la curiosidad>.
Me lo explicó [amablemente]. | vennlig | amable || Adjektivet slutter på -e, så <-mente> legges rett til.
Compro el pan en la [panadería] de la esquina. | bakeriet | pan || <Pan> → <la panadería>.
La [llegada] del tren está prevista a las seis. | ankomsten | llegar || <Llegar> → <la llegada>.
El [crecimiento] de la ciudad es rápido. | veksten | crecer || <Crecer> → <el crecimiento>.
La [altura] de la torre es de noventa metros. | høyden | alto || <Alto> → <la altura>.
Estoy [totalmente] de acuerdo. | helt | total || <Total> + <-mente>.
El [viajero] perdió la maleta en Lisboa. | den reisende | viajar || <Viajar> → <el viajero>.
La [felicidad] no se compra. | lykken | feliz || <Feliz> → <la felicidad>: <z> blir <c>.
La [lectura] me tranquiliza. | lesing | leer || <Leer> → <la lectura>.
Fue una noche [inolvidable]. | uforglemmelig | olvidar || <In-> + <olvidar> + <-able>.
Es una historia [increíble]. | utrolig | creer || <In-> + <creer> + <-ible>.
Mi hermano es muy [desordenado]. | rotete | orden || <Des-> + <orden> + <-ado>.
Vamos a [reutilizar] las bolsas. | bruke om igjen | utilizar || <Re-> = om igjen.
La [juventud] pasa muy rápido. | ungdommen | joven || <Joven> → <la juventud>.`).map(x => { const [a, h] = del(x, "||"); return [...del(a), h]; });
const lagord = (r, n) => { const [s, nb, rot, h] = r.av(vindu(LAG, n, 10)); return n < 4 ? { ...V(`Hvilket ord i samme familie som <${rot}> mangler? («${nb}»)\n\n<${s.replace(/\[.*?\]/, "____")}>`, /\[(.*?)\]/.exec(s)[1], andre(r, LAG.map(x => /\[(.*?)\]/.exec(x[0])[1]), /\[(.*?)\]/.exec(s)[1]), h), ...ES, hint: "Finn ordet som deler stammen med det du har fått." } : FY(`Lag et ord av <${rot}> som passer. («${nb}»)`, s, h, { hint: "Hva slags ord trenger setningen: egenskap, handling, person eller måte?" }); };
const DIM = L(`un gato pequeño | un gatito | gato || <-ito> for hankjønn.
una mesa pequeña | una mesita | mesa || <-ita> for hunkjønn. <La mesita de noche> = nattbordet.
un regalo pequeño | un regalito | regalo || <-ito> gjør tingen mindre, og ofte hyggeligere.
mi hermana, la pequeña | mi hermanita | hermana || Lillesøster. Brukes også kjærlig.
una casa pequeña y bonita | una casita | casa || <-ita> gjør tingen liten eller kjær.
un perro pequeño | un perrito | perro || <-ito> for hankjønn.
un momento corto | un momentito | momento || <Un momentito> høres vennligere ut enn <un momento>.
un café pequeño | un cafecito | café || Etter trykksterk vokal kommer <-cito>. I Spania sier noen også <cafelito>.
mi abuela, con cariño | mi abuelita | abuela || <Con cariño> = kjærlig. Ikke at hun er liten.
un pez pequeño | un pececito | pez || <z> blir <c>, og korte ord får <-ecito>.
un poco, pero menos | un poquito | poco || <c> blir <qu> foran <i>, så lyden holder seg.
un amigo muy querido | un amiguito | amigo || <g> blir <gu> foran <i>. Kan også være litt ironisk.
una voz suave | una vocecita | voz || <z> → <c>, og <-ecita>.
un coche de juguete | un cochecito | coche || Ord på <-e> får ofte <-cito>.
un barco pequeño | un barquito | barco || <c> blir <qu> foran <i>.
un trozo pequeño | un trocito | trozo || <z> blir <c> foran <i>.
un árbol pequeño | un arbolito | árbol || Trykket flytter seg, så aksenttegnet på <á> forsvinner.
una flor pequeña | una florecita | flor || Korte ord på konsonant får ofte <-ecita>. I Latin-Amerika sier mange <florcita>.
una luz débil | una lucecita | luz || <z> → <c>, og <-ecita>. I Latin-Amerika sier mange <lucita>.`).map(x => { const [a, h] = del(x, "||"); return [...del(a), h]; });
const diminutiv = (r, n) => { const [q, svar, rot, h] = r.av(vindu(DIM, n)); return n < 4 ? V(`Hva er forminskelsen av <${rot}> her?\n\n<${q}>`, svar, andre(r, DIM.map(x => x[1]), svar), h, { ...ES, hint: "<-ito> og <-ita> følger kjønnet på ordet." }) : TE(`Skriv med én forminskelse på <-ito> eller <-ita>, sammen med det lille ordet foran (<un, una, mi>):\n\n<${q}>`, ({ "un cafecito": [svar, "un cafelito"], "una florecita": [svar, "una florcita"], "una lucecita": [svar, "una lucita"], "un arbolito": [svar, "un arbolcito"] })[svar] || svar, h, { hint: "Skrivemåten kan endre seg så lyden blir den samme: <c → qu>, <z → c>." }); };
const GJETT = spm(`V «Llevaba *paraguas*, pero el viento lo rompió.» ¿Para qué sirve? | para la lluvia | para ver mejor de noche | para llevar libros | para abrir botellas || <Parar> (stoppe) + <aguas>: paraplyen.
V «Puse la novela en la *estantería*, entre otras dos.» ¿Qué es? | un mueble para poner libros | una tienda de plantas | una maleta | una clase || Romanen står mellom to andre. <La estantería> = bokhylla.
V «El perro *ladró* toda la noche y nadie durmió.» ¿Qué hizo? | ruido | una visita a los vecinos | un agujero en el jardín | nada || Ingen fikk sove. <Ladrar> = bjeffe.
V «Mi abuelo anda con *bastón* desde que se cayó.» ¿Qué es? | un palo para apoyarse | un sombrero | una silla de ruedas | un perro || Han falt og trenger støtte. <El bastón> = stokken.
V «Me falta el *abrelatas* y el atún está dentro.» ¿Para qué sirve? | para abrir latas | para pescar en el río | para calentar la comida | para cortar pan || <Abre> + <latas>: boksåpneren.
V «Se puso el *sombrero* porque le molestaba el sol.» ¿Qué es un sombrero? | algo para la cabeza | algo para los pies | una bebida | una calle || Man tar det på seg mot sola. <El sombrero> = hatten, i slekt med <la sombra> (skyggen).
V «El *fontanero* arregló el grifo y ya no cae agua.» ¿Qué hace un fontanero? | repara tuberías | vende fuentes y flores | apaga incendios | limpia ventanas || Han reparerte krana. <El fontanero> = rørleggeren, i Latin-Amerika ofte <el plomero>.
V «Estaba tan *atónito* que no pudo hablar.» ¿Cómo estaba? | muy sorprendido | muy hambriento | muy tranquilo | muy limpio || Han klarte ikke å snakke: helt målløs.
V «Guarda el helado en el *congelador* o se derrite.» ¿Qué es el congelador? | un aparato muy frío | una caja de cartón | un plato hondo | un horno || <Congelar> = fryse, <-dor> = det som gjør det: fryseren.
V «Mi tía es *madrugadora*: a las cinco ya está en la calle.» ¿Qué significa? | que se levanta temprano | que trabaja en la calle | que duerme poco y mal | que vive lejos || <La madrugada> = timene før soloppgang, <madrugar> = stå opp tidlig.
V «No seas *pesado*, ya te he dicho que no tres veces.» ¿Qué significa aquí «pesado»? | insistente | gordo | triste | tranquilo || <Pesado> = tung, og om folk: masete.
V «Cruzamos el río por un *puente* de madera.» ¿Qué es? | un paso sobre el agua | un barco pequeño con motor | una playa | un pez || <El puente> = broa. Ordet brukes også om en fridag mellom to fridager.
V «Le *regañaron* por llegar tarde.» ¿Qué pasó? | Se enfadaron con él. | Le dieron un regalo. | Le esperaron. | Le invitaron. || <Regañar> = kjefte på. Ligner på <regalar>, men er noe ganske annet.
V «Habla bajo, que las paredes *oyen*.» ¿Qué quiere decir? | que alguien escucha | que la casa es muy vieja | que no hay paredes | que hay eco || Veggene har ører.
v «La *desconfianza* entre los dos creció.» Del opp ordet. Hva betyr det? | mistillit | tillit | selvtillit | fortrolighet || <Des-> (ikke) + <confiar> (stole på) + <-anza>.
v «Es un problema *inevitable*.» Del opp ordet. Hva betyr det? | som ikke kan unngås | som er lett å løse for alle | som ingen ser | som har gått over || <In-> + <evitar> (unngå) + <-able>.
v «Un viaje *inolvidable*.» Del opp ordet. Hva betyr det? | som man ikke glemmer | som man har glemt for lenge siden | som ikke ble noe av | som man angrer på || <In-> + <olvidar> (glemme) + <-able>.
v «Hay que *rehacer* el trabajo.» Del opp ordet. Hva betyr det? | gjøre om igjen | la være å gjøre | gjøre ferdig | gjøre halvveis || <Re-> = om igjen, + <hacer>.
V «La sopa está *sosa*: le falta sal.» ¿Cómo está? | sin sabor | todavía muy caliente | con demasiada carne | fría || <Soso> = smakløs, uten salt. Om folk: kjedelig.
V «Es tan *tímida* que saluda mirando al suelo.» ¿Cómo es? | vergonzosa | muy alta y fuerte | divertida en las fiestas | mentirosa || Hun ser i gulvet når hun hilser. <Tímido> = sjenert.
V «La carretera está *cortada* por la nieve.» ¿Cómo está? | cerrada al tráfico | muy corta | limpia y seca | nueva || <Cortar una carretera> = sperre en vei.
V «Pagamos a *medias*: tú diez y yo diez.» ¿Cómo pagan? | la mitad cada uno | todo yo, como siempre | con una tarjeta de crédito | mañana por la mañana || <A medias> = halvparten hver.
V «Se quedó *afónico* después del concierto y escribía en un papel.» ¿Qué perdió? | la voz | la entrada del concierto | la paciencia | el último autobús a casa || Han måtte skrive i stedet for å snakke. <Afónico> = uten stemme.
v «El *rascacielos* tiene sesenta pisos.» Del opp ordet. Hva er det? | skyskraper | parkeringshus | romskip med plass til mange | fjelltopp med snø || <Rascar> (skrape) + <cielos> (himler).
v «La ciudad está *irreconocible*.» Del opp ordet. Hva betyr det? | ikke til å kjenne igjen | lett å finne fram i | kjent i utlandet | full av turister || <Ir-> + <reconocer> (kjenne igjen) + <-ible>.
v «Siempre *sobrevalora* sus fuerzas.» Del opp ordet. Hva gjør hun? | tror de er større enn de er | undervurderer dem | måler dem | sparer på dem || <Sobre-> (over) + <valorar> (vurdere): overvurdere.
v «Es un *sinvergüenza*.» Del opp ordet. Hvordan er han? | frekk og uten skam | sjenert | veldig høflig | fattig || <Sin> (uten) + <vergüenza> (skam).`);
const SANN = spm(`v Hva betyr <largo>? | lang | stor og tung | bred | langsom || Engelsk {en:large} heter <grande>.
v Hva betyr <once>? | elleve | en gang i uka | ønsker | noen ganger || Engelsk {en:once} heter <una vez>.
v Hva betyr <simpático>? | hyggelig | full av medlidenhet | pen og velkledd | stille || <Una chica simpática> = ei hyggelig jente. Medlidende er <compasivo>.
v Hva betyr <recordar>? | huske | gjøre et lydopptak | slå en rekord | gi tilbake || Å ta opp lyd er <grabar>.
v Hva betyr <el vaso>? | glasset | vasen med blomster | vasken på badet | vannet || En vase er <un jarrón> eller <un florero>.
v Hva betyr <la fábrica>? | fabrikken | stoffet til en kjole | eventyret med dyr | butikken || Engelsk {en:fabric} heter <la tela>.
v Hva betyr <quitar>? | ta bort | slutte i jobben | stille spørsmål | bli værende || Engelsk {en:to quit} (om jobb) heter <dejar>.
v Hva betyr <el suceso>? | hendelsen | den store suksessen | oppskriften | rekkefølgen || Suksess er <el éxito>.
v <Pretendo terminar hoy.> Hva betyr det? | Jeg har tenkt å bli ferdig i dag | Jeg later som jeg er ferdig | Jeg nekter å bli ferdig | Jeg ble ferdig i dag || <Pretender> = ha til hensikt. Å late som er <fingir>.
S Todas las palabras que terminan en «-o» son masculinas. | F || <La mano, la foto, la moto, la radio> er hunkjønn.
S «El mapa» y «el día» terminan en «-a», pero son masculinos. | V || <El mapa antiguo, el día largo>. Derfor bør du lære artikkelen sammen med ordet.
P Falske venner. Koble med riktig betydning. | la carpeta = mappa / el éxito = suksessen / actualmente = for tida / embarazada = gravid || <La carpeta> er ikke «carpet», og <el éxito> er ikke «exit».
v <Asistí a la conferencia.> Hva betyr det? | Jeg var til stede på foredraget | Jeg assisterte foredragsholderen | Jeg avlyste konferansen | Jeg avviste foredraget || <Asistir a> = delta på, være til stede. «Hjelpe» er <ayudar>.
v <Es una persona muy sensible.> Hva betyr det? | følsom | fornuftig | usynlig | sikker || Engelsk {en:sensible} heter <sensato>. <Sensible> = følsom.
v <Realizó su sueño.> Hva betyr det? | Hun gjorde drømmen til virkelighet | Hun innså at alt bare var en drøm | Hun sov ekte godt | Hun avslørte drømmen || <Realizar> = gjennomføre. Å innse er <darse cuenta de>.
v <Constipado> i Spania betyr … | forkjølet | forstoppet | konstituert | forvirret || I mange land i Latin-Amerika kan det også bety forstoppet, som på engelsk.
v Et program har oversatt «Jeg gruer meg til prøven» med <Tengo miedo al test de sangre>. Hva har gått galt? | Det er feil slags prøve | Verbet er bøyd i feil person | Ordstillingen er feil | Det mangler en artikkel || <El test de sangre> er en blodprøve. Mangler sammenhengen, gjetter maskinen.
v Du vil bruke et ord fra en KI-tekst. Hva er den beste kontrollen? | Slå opp i en ordbok med eksempler | Spørre KI-en om den er helt sikker | Se om ordet er langt nok | Bruke det to ganger || <El Diccionario de la lengua española> (dle.rae.es) og <el Diccionario de americanismos> er gratis på nett.
v I ordboka står det <jugo m. Am. zumo>. Hva forteller det? | <Jugo> er det vanlige ordet i Amerika | <Jugo> er amerikansk slang for en blandet drikk | <Jugo> er gammeldags og brukes ikke lenger | <Zumo> er et merke || <El jugo> i Amerika = <el zumo> i Spania. Forkortelsen <Am.> viser hvor ordet brukes.
v Hvordan bør du skrive opp substantiv i gloselista? | med artikkel: <la mano> | bare selve ordet: <mano> | bare i flertall: <manos> | med stor forbokstav: <Mano> || Artikkelen viser kjønnet, og det kan du ikke alltid se på endelsen.
S Casi todas las palabras en «-ción» son femeninas. | V || <La nación, la canción, la estación>. Regelen har ikke vanlige unntak.
S «Librería» y «biblioteca» son sinónimos. | F || I <la librería> kjøper du bøker. I <la biblioteca> låner du dem.
S Las palabras en «-ma» que vienen del griego, como «problema», suelen ser masculinas. | V || <El problema, el tema, el sistema, el idioma.> Men <la cama> og <la forma> er vanlige ord på -a.
T Hvilket verb ligger bak <la respuesta>? Skriv infinitiv. | responder || <Responder> → <la respuesta>.
T Hvilket verb ligger bak <la comida>? Skriv infinitiv. | comer || <Comer> → <la comida>.
T Hvilket adjektiv ligger bak <la juventud>? | joven || <Joven> → <la juventud> (ungdommen).
T Hvilket verb ligger bak <el vuelo>? Skriv infinitiv. | volar || <Volar> → <el vuelo>. Vokalen skifter mellom o og ue.
T Skriv det motsatte av <ordenado> med et prefiks. | desordenado || <Des-> + <ordenado>.
T Skriv det motsatte av <visible> med et prefiks. | invisible || <In-> + <visible>.
T Skriv det motsatte av <legal> med et prefiks. | ilegal || <In-> blir <i-> foran <l>.
T Skriv det motsatte av <responsable> med et prefiks. | irresponsable || <In-> blir <ir-> foran <r>, med dobbel r.
S Se dice «el agua», así que «agua» es una palabra masculina. | F || <El agua fría>: adjektivet avslører hunkjønn. <El> brukes foran ord som begynner på trykksterk a.
T Hvilket adjektiv ligger bak <la vejez>? | viejo / vieja || <Viejo> → <la vejez> (alderdommen).
T Hvilket adjektiv ligger bak <la riqueza>? | rico / rica || <Rico> → <la riqueza>: <c> blir <qu> foran <e>.
T Hvilket verb ligger bak <la risa>? Skriv infinitiv. | reír / reírse || <Reír> → <la risa> (latteren).
T Skriv det motsatte av <conectar> med et prefiks. | desconectar || <Des-> + <conectar>.
T Skriv det motsatte av <real> med et prefiks. | irreal || <In-> blir <ir-> foran <r>.`);
ferd({ id: "es11-laereord", kap: "Kunne bruke det", navn: "Lære ord av ord", ikon: "-ción", om: "Endelser, forstavelser og ordfamilier som gjør ett ord til fem, og hjelpemidler brukt med vett.", forklar: () => [
  { t: "Lær endelsene, så får du mange ord på kjøpet:", f: tab([["Endelse", "Lager", "Eksempel"], ["<-ción, -sión>", "handling (hunkjønn)", "<invitar> → <la invitación>"], ["<-dad, -eza>", "egenskap (hunkjønn)", "<feliz> → <la felicidad>"], ["<-miento>", "handling (hankjønn)", "<mover> → <el movimiento>"], ["<-dor, -ista, -ero>", "person", "<nadar> → <el nadador>"], ["<-mente>", "måte", "<lenta> → <lentamente>"]]) },
  { t: "Forstavelser snur eller gjentar:", f: bokser([["<des-> · <in-/im-/i-/ir->", "det motsatte: <desaparecer, imposible, ilegal, irreal>", "oransje"], ["<re->", "om igjen: <rehacer, releer>", "bla"]]) },
  { t: "<-ito> og <-ita> gjør ting små, men oftest bare vennligere. <Un momentito> varer like lenge som <un momento>.", f: prat([["Camarero", "¿Un cafecito?"], ["Amina", "Sí, y un vasito de agua, por favor."]], ["En liten kaffe?", "Ja, og et lite glass vann, takk."]) },
  { t: "Gjett ut fra sammenhengen før du slår opp: <El fontanero arregló el grifo y ya no cae agua.> Noen har reparert noe med vann. Altså en rørlegger." },
  { t: "Pass på ord som ligner, men betyr noe annet: <el éxito> (suksess), <la carpeta> (mappe), <sensible> (følsom), <actualmente> (for tida)." },
  { t: "Ordbok, oversetter og KI er gode svar på gode spørsmål. Spør: I hvilket land brukes ordet? Er det formelt? Finnes det i ekte setninger?" }
], oppgave: grader([[ORDF.par(4), ORDF.b, ENDE.sorter(2, 3), diminutiv, forst(GJETT, 0, 10), forst(SANN, 0, 9)], [ORDF.par(5), ORDF.a, ENDE.sorter(3, 2), lagord, av(GJETT), forst(SANN, 0, 16)], [ENDE.hvilke, lagord, av(GJETT), diminutiv, av(SANN)], [lagord, lagord, av(SANN), av(GJETT), diminutiv, ORDF.a], [lagord, lagord, av(SANN), diminutiv, av(GJETT)]]) });
}
