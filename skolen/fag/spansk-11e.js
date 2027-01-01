/* Skolen: spansk, VG1. Den spansktalende verden. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-11.js. */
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

/* ==================== Den spansktalende verden ==================== */
// 20 selvstendige land med spansk som offisielt språk, pluss Puerto Rico = 21. Ca. 520 mill. med spansk som morsmål, ca. 640 mill. i alt (Anuario del Instituto Cervantes 2026). USA: 62,1 mill. med latinamerikansk bakgrunn, ca. 19 % (folketellingen 2020). Ekvatorial-Guinea ble selvstendig 12. oktober 1968. Voseo: Nueva gramática (RAE og ASALE).
const GHM = glos(`el país # land # Es un [país] sin mar. # Det er et land uten kyst.
la capital # hovedstad # La [capital] de Uruguay es Montevideo. # Hovedstaden i Uruguay er Montevideo.
la frontera # grense # El río es la [frontera]. # Elva er grensen.
el continente # kontinent|verdensdel # Cruzaron el [continente] en autobús. # De krysset kontinentet med buss.
el hablante|la hablante # språkbruker # El español tiene millones de [hablantes]. # Spansk har millioner av språkbrukere.
la lengua oficial # offisielt språk # Paraguay tiene dos [lenguas oficiales]. # Paraguay har to offisielle språk.
la lengua materna # morsmål # Su [lengua materna] es el quechua. # Morsmålet hans er quechua.
el acento # aksent # Me encanta el [acento] de Cuba. # Jeg elsker den cubanske aksenten.
la pronunciación # uttale # La [pronunciación] cambia de un lugar a otro. # Uttalen skifter fra sted til sted.
la diferencia # forskjell # La [diferencia] es pequeña. # Forskjellen er liten.
el malentendido # misforståelse # Fue un [malentendido] muy divertido. # Det var en veldig morsom misforståelse.
la expresión # uttrykk # No conozco esa [expresión]. # Jeg kjenner ikke det uttrykket.
la población # befolkning # La [población] es muy joven. # Befolkningen er veldig ung.
la costa # kyst # Colombia tiene dos [costas]. # Colombia har to kyster.
la selva # regnskog|jungel # Gran parte de la [selva] está en Perú. # En stor del av regnskogen ligger i Peru.
el desierto # ørken # El [desierto] de Atacama está en Chile. # Atacamaørkenen ligger i Chile.
la isla # øy # Cuba es una [isla] grande. # Cuba er en stor øy.
la cordillera # fjellkjede # Los Andes son una [cordillera]. # Andes er en fjellkjede.
el antepasado|la antepasada # forfar|stammor # Sus [antepasados] llegaron en barco. # Forfedrene hennes kom med båt.
el emigrante|la emigrante # utvandrer # El [emigrante] volvió treinta años después. # Utvandreren kom tilbake tretti år etterpå.
las raíces # røtter # Nunca olvidó sus [raíces]. # Hun glemte aldri røttene sine.
bilingüe # tospråklig # Creció en una familia [bilingüe]. # Han vokste opp i en tospråklig familie.
hispanohablante # spansktalende # Es una escritora [hispanohablante]. # Hun er en spansktalende forfatter.
común # felles|vanlig # Tenemos una lengua [común]. # Vi har et felles språk.
propio|propia # egen # Cada país tiene su [propia] música. # Hvert land har sin egen musikk.
pertenecer a # tilhøre # La isla [pertenece a] Ecuador. # Øya tilhører Ecuador.
mezclarse # blande seg # Aquí se [mezclan] muchas culturas. # Her blander mange kulturer seg.
extenderse # spre seg|strekke seg # El español se [extendió] por América. # Spansk spredte seg i Amerika.
parecerse a # ligne på # El gallego se [parece al] portugués. # Galisisk ligner på portugisisk.
darse cuenta de # merke|innse # No me [di cuenta] de mi error. # Jeg merket ikke feilen min.`);
const VAR = PAR(parbank(`la guagua = bussen på Cuba og Kanariøyene || <El autobús> forstås overalt.
el camión = bussen i Mexico || I Spania er <el camión> en lastebil.
el colectivo = bussen i Argentina || <Tomar el colectivo.>
las palomitas = popkornet i Spania og Mexico || I Argentina: <el pochoclo>, i Colombia: <las crispetas>.
el pochoclo = popkornet i Argentina || Minst ti ulike ord for popkorn er i bruk på spansk.
la remera = T-skjorta i Argentina || <La camiseta> i Spania og Colombia.
la playera = T-skjorta i Mexico || Av <la playa>.
la polera = T-skjorta i Chile || I Spania er <el polo> en skjorte med krage.
el popote = sugerøret i Mexico || I Spania: <la pajita>, i Colombia: <el pitillo>.
la pajita = sugerøret i Spania || Egentlig «lite halmstrå».
la alberca = bassenget i Mexico || I Spania: <la piscina>, i Argentina: <la pileta>.
la pileta = bassenget i Argentina || I Spania: <la piscina>.
chévere = kult i Colombia og Venezuela || I Mexico: <chido>, i Spania: <guay>.
guay = kult i Spania || I Chile og Peru sier mange <bacán>.
chido = kult i Mexico || <¡Qué chido!> = så kult!
el choclo = maiskolben i Argentina, Chile og Peru || Fra quechua. I Mexico: <el elote>, fra náhuatl.
la frutilla = jordbæret i Argentina og Chile || I Spania og Mexico: <la fresa>.
la palta = avokadoen i Argentina, Chile og Peru || I Spania, Mexico og Colombia: <el aguacate>.`), { par: "Koble ordet og landet der det er vanlig.", a: "Hvilket ord er dette?", b: "Hva er dette, og hvor sier man det?" });
const VARG = GR(gruppebank(`España | el ordenador ; conducir ; el zumo ; vosotros sois ; las patatas ; el móvil
México | el popote ; el elote ; la playera ; ¡Qué chido! ; el camión (buss) ; la alberca
Argentina | vos sos ; la remera ; el colectivo ; el pochoclo ; la pileta ; vos tenés || <Vos sos> = du er. Akkurat det samme som <tú eres>.`), { sorter: "Hvor er ordet eller formen vanligst? Sorter.", hvilke: "Hvilke er typiske for **#**?" }, "Verbformene røper mye: <vosotros> i Spania, <vos> i Argentina.");
const VOS = L(`Vos [tenés] razón. | har | tener || <Tú tienes> = <vos tenés>. Ingen vokalskifte, og trykk på siste stavelse.
¿De dónde [sos]? | er | ser || <Tú eres> = <vos sos>.
¿Qué [querés] comer? | vil | querer || <Tú quieres> = <vos querés>.
Vos [podés] venir cuando quieras. | kan | poder || <Tú puedes> = <vos podés>.
¿[Sabés] tocar la guitarra? | kan | saber || <Tú sabes> = <vos sabés>.
Vos [hablás] muy rápido. | snakker | hablar || <Tú hablas> = <vos hablás>.
¿Dónde [vivís]? | bor | vivir || <Tú vives> = <vos vivís>.
¿A qué hora [venís]? | kommer | venir || <Tú vienes> = <vos venís>.
Vos [jugás] mejor que yo. | spiller | jugar || <Tú juegas> = <vos jugás>.
¿Por qué no [dormís]? | sover | dormir || <Tú duermes> = <vos dormís>.`).map(x => { const [a, h] = del(x, "||"); return [...del(a), h]; });
const TUV = { tenés: "tienes", sos: "eres", querés: "quieres", podés: "puedes", Sabés: "sabes", hablás: "hablas", vivís: "vives", venís: "vienes", jugás: "juegas", dormís: "duermes" };
const vosTu = (r, n) => { const [s, nb, inf, h] = r.av(VOS), v = /\[(.*?)\]/.exec(s)[1], t = TUV[v], hel = s.replace(/[[\]]/g, ""); return n < 4 ? { ...V(`Thiago sier: <${hel}>\n\nHvilken form ville Lucía i Sevilla brukt?`, `<${t}>`, r.trekk(Object.values(TUV).filter(x => x !== t), 3).map(x => `<${x}>`), h), ...ES, hint: "<Vos> og <tú> er samme person: du." } : TE(`Thiago sier: <${hel}>\n\nSkriv bare verbet slik det er med <tú>.`, t, h, { hint: `Infinitiven er <${inf}>. Mange av dem skifter vokal i <tú>-formen.` }); };
const PHM = spm(`K Trykk på landet som er størst i folketall av de spansktalende. | mellomamerika | MX || Mexico har over 130 millioner innbyggere.
K Trykk på det eneste landet i Mellom-Amerika som avskaffet hæren i 1948. | mellomamerika | CR || Costa Rica. Forbudet kom i grunnloven året etter.
K Trykk på landet med en kanal mellom to hav. | mellomamerika | PA || Panamakanalen åpnet i 1914.
K Trykk på landet der over tjue mayaspråk er i bruk. | mellomamerika | GT || Guatemala regner med 22 mayaspråk.
K Trykk på landet der Thiago bor. | soramerika | AR || Buenos Aires er hovedstaden i Argentina.
K Trykk på landet som har kyst mot både Karibia og Stillehavet. | soramerika | CO || Colombia er det eneste landet i Sør-Amerika med begge deler.
K Trykk på det smale landet med verdens tørreste ørken. | soramerika | CL || Atacamaørkenen ligger nord i Chile.
K Trykk på landet der guaraní er offisielt språk ved siden av spansk. | soramerika | PY || I Paraguay snakker de fleste begge deler.
K Trykk på landet i Afrika der spansk er offisielt språk. | verden | GQ | GQ || Ekvatorial-Guinea ble selvstendig fra Spania i 1968.
K Trykk på landet som har navn etter ekvator. | soramerika | EC || Ecuador. Linjen går like nord for hovedstaden Quito.
v Hvor mange har spansk som morsmål? | rundt 520 millioner | rundt 50 millioner | rundt 150 millioner | over to milliarder || Anslag fra Instituto Cervantes (2026). Med dem som har lært det senere, er tallet rundt 640 millioner.
v Hvorfor sier noen 20 land og andre 21? | Puerto Rico er ikke et selvstendig land | Brasil har nettopp byttet hovedspråk | Andorra er for lite | Mexico regnes to ganger || Puerto Rico hører til USA, men spansk er hovedspråket. Regner du med øya, blir det 21.
v Omtrent hvor stor del av befolkningen i USA hadde latinamerikansk bakgrunn i 2020? | én av fem | én av femti | to av tre | én av hundre || 62,1 millioner, eller 19 prosent. Ikke alle av dem snakker spansk.
V ¿Qué significa «ahorita» en México? | depende: ahora, pronto o nunca | siempre «en este segundo» | la semana que viene, seguro | por la mañana || <Ahorita> kan være om et øyeblikk eller om to timer. Spør hvis du trenger å vite det.
V Mateo dice: «¿Mande?». ¿Qué quiere? | que repitas | que le mandes dinero | que te vayas | que cierres la puerta || <¿Mande?> er en høflig måte å si «hva sa du?» på i Mexico.
V En Madrid dicen «vale». ¿Qué dicen muchos en México? | órale | guagua | vosotros | remera || <Vale, órale, dale> (Argentina) og <listo> (Colombia) betyr alle omtrent «ok».
V ¿Quién usa «vosotros»? | la gente de casi toda España | todos los países | nadie, es muy antiguo | los mexicanos jóvenes || I Amerika, og i deler av Andalucía og på Kanariøyene, sier man <ustedes>.
V Camila le dice «usted» a su hermano. ¿Por qué? | Porque en Bogotá se usa también con la familia. | Porque su hermano es profesor. | Porque está enfadada con él desde ayer. | Porque no lo conoce. || I deler av Colombia er <usted> vanlig også mellom søsken og venner.
V ¿Qué sonido cambia? En Lima, «cielo» suena como… | sielo | quielo | chelo | thielo || <C> foran e og i, og <z>, uttales som s i hele Latin-Amerika (<seseo>).
v I Mexico og Argentina sier man <tomar el autobús>, ikke <coger el autobús>. Hvorfor? | <Coger> har en seksuell betydning der | <Coger> betyr å kjøre selv | <Coger> er et engelsk ord | <Coger> brukes bare når man fanger fisk || I Spania er <coger> et helt vanlig ord for å ta. <Tomar> går bra overalt.
P Koble landet og retten. | Perú = ceviche / Colombia = arepas / España = tortilla de patatas / México = tacos || Tortilla er omelett i Spania og en tynn maislefse i Mexico.
P Koble landet og landskapet. | Chile = desierto de Atacama / Ecuador = islas Galápagos / Argentina = glaciar Perito Moreno / Bolivia = salar de Uyuni || Uyuni er verdens største saltslette.
C Har landet kyst? | con mar: Uruguay ; Perú ; Honduras / sin mar: Bolivia ; Paraguay || Bolivia og Paraguay er de eneste i Sør-Amerika uten kyst.
F ¿En qué países se usa mucho «vos»? | Argentina ; Uruguay ; Nicaragua | España ; Cuba || <El voseo> finnes i større eller mindre grad i store deler av Amerika.
S El español de España es más correcto que el de América. | F || Språkakademiene i 23 land og områder lager ordbøker og grammatikk sammen. Alle variantene er like riktige.
S En Estados Unidos hay más hispanohablantes que en Uruguay. | V || Mange titalls millioner mot rundt 3,5 millioner.
S En Brasil la lengua oficial es el español. | F || Portugisisk. Brasil var portugisisk koloni.
s Spansk er offisielt språk i hele USA. | F || På Puerto Rico er det offisielt ved siden av engelsk, men ikke i landet som helhet.
G Gjør om til Spania-form. Thiago sier <Ustedes saben más que yo>. | Vosotros [sabéis|sabés|saben] más que yo. || <Vosotros sabéis>.
G Gjør om til latinamerikansk form. Lucía sier <¿Dónde vivís vosotros?> | ¿Dónde [viven|vivís|vive] [ustedes|vosotros|vos]? || <Ustedes viven> gjelder både venner og fremmede i Amerika.
G Sammenlikn. | México es [más|tan|muy] grande [que|como|de] España, pero Chile es [el más largo|más largo|muy larga] de los tres. || <Más … que> og <el más … de>.
T Skriv setningen slik Lucía sier den i Spania: <¿Ustedes tienen hambre?> (til venner) | ¿Vosotros tenéis hambre? / ¿Tenéis hambre? || <Ustedes tienen> blir <vosotros tenéis>.
T Skriv setningen slik Mateo sier den i Mexico: <¿Habéis visto mi móvil?> (til venner) | ¿Han visto mi celular? / ¿Vieron mi celular? / ¿Ustedes han visto mi celular? / ¿Ustedes vieron mi celular? || <Ustedes han visto>, eller <vieron>, som er vanligere i Mexico.`);
const THM = tekster(`# La tortilla de la discordia
~ la discordia = uenigheten · la patata = poteten · enrollar = rulle sammen · doblar = brette · el tenedor = gaffelen
Mateo y Lucía se conocieron en un intercambio en Dublín. Compartían piso, nevera y lengua. O eso creían.

El primer sábado, Mateo dijo: «Hoy hago yo la comida. ¿Compras tortillas?». Lucía se sorprendió un poco, pero fue a la tienda y volvió con dos tortillas de patatas, redondas y amarillas.

Mateo las miró. «¿Y cómo enrollo yo esto?»

Había preparado carne, cebolla y salsa picante para doce tacos. Lucía probó a doblar una tortilla de patatas. Se rompió. La salsa llegó al techo.

Al final pusieron la carne encima, con un tenedor. Estaba riquísimo. Lo llamaron «taco diplomático» y lo repitieron todos los sábados hasta junio. Ninguno de los dos se lo ha contado a su abuela.
V ¿Qué quería Mateo? | tortillas de maíz | huevos | un restaurante | patatas fritas || I Mexico er <tortilla> en tynn lefse, oftest av mais.
V ¿Qué compró Lucía? | tortillas con huevo y patata | tacos ya hechos y una salsa | salsa picante | pan || I Spania er <tortilla de patatas> en omelett med potet.
V ¿Por qué se rompió la tortilla de Lucía? | Porque no está hecha para doblarse. | Porque estaba caducada desde hacía días. | Porque era muy pequeña. | Porque Mateo la tiró. || En tykk omelett lar seg ikke rulle.
V ¿Cómo terminó el malentendido? | con un plato nuevo | con una pelea | con una pizza | con los dos sin comer || De la kjøttet oppå og kalte det «diplomatisk taco».
V ¿Por qué no se lo cuentan a sus abuelas? | Porque no les parecería cocina de verdad. | Porque no tienen teléfono. | Porque están enfadados con ellas por otra cosa. | Porque no hablan español. || Det står ikke rett ut. Begge bestemødrene ville nok hatt en mening.
S Cocinaron el mismo plato otras veces. | V || <Lo repitieron todos los sábados hasta junio.>

# Mi lengua tiene dos direcciones
~ la hipoteca = boliglånet · el hermano = broren · avergonzarse = skamme seg · traducir = oversette · el banco = her: banken
Me llamo Valeria, tengo diecisiete años y vivo en San Antonio, Texas. En casa hablo español con mi madre, inglés con mi hermano y las dos cosas con el perro, que no contesta en ninguna.

A los siete años ya traducía en el banco y en el médico. Sabía decir «hipoteca» antes de saber qué era. Me sentía importante y cansada.

En el colegio me avergonzaba. Cuando mi madre me llamaba por la ventana, yo contestaba en inglés. Ella seguía en español, más alto. Ganaba siempre.

Este año estudio español en el instituto. La profesora me corrige los acentos escritos y yo le corrijo a ella la música: nadie dice así «ahorita». Mis primos de Monterrey dicen que hablo raro. Mis compañeros también. He decidido que no hablo mal dos lenguas. Hablo bien una tercera.
V ¿Qué hacía Valeria a los siete años? | Ayudaba a su madre con la lengua. | Trabajaba en un banco. | Estudiaba español. | Vivía en Monterrey. || Hun oversatte i banken og hos legen.
V ¿Por qué contestaba en inglés? | Porque le daba vergüenza. | Porque no entendía a su madre. | Porque su madre no sabía español. | Porque se lo pidió la profesora. || <En el colegio me avergonzaba.>
V ¿Qué le enseña ella a la profesora? | cómo suena el español que se habla en casa | a escribir los acentos | inglés | a cantar || Hun retter «musikken», altså måten folk snakker på.
V «Hablo bien una tercera.» ¿Qué quiere decir? | Que su mezcla también es una lengua. | Que está aprendiendo francés. | Que ya no habla español. | Que entiende al perro. || Blandingen er ikke en feil, mener hun, men noe eget.
V ¿Cómo cambia su actitud en el texto? | de la vergüenza al orgullo | del orgullo al miedo | de la alegría al miedo | no cambia || <El orgullo> = stoltheten.
S La madre de Valeria habla con ella en inglés. | F || <Ella seguía en español, más alto.>

# Malabo, siete de la mañana
~ el mercado = markedet · andar en bici = sykle · fang, bubi = språk i Ekvatorial-Guinea · la radio = radioen · enfadarse = bli sint
Cuando digo que soy de Guinea Ecuatorial, la gente me pregunta cuándo aprendí español. «Antes de andar en bici», contesto.

Mi país está en África central. Fue colonia española hasta 1968, y el español sigue siendo lengua oficial, junto con el francés y el portugués. Pero en casa de mis abuelos se habla fang, en el mercado se oye bubi, y mi madre mezcla las tres cosas cuando se enfada.

Yo crecí en Malabo, que está en una isla. A las siete, la radio daba las noticias en español y mi abuela las comentaba en fang. Siempre tenía más información que la radio.

Ahora estudio en Salamanca. El primer día, un compañero me dijo: «Hablas muy bien español». Le contesté: «Tú también».
V ¿Por qué habla español esta persona? | Porque es una lengua oficial de su país. | Porque lo aprendió en Salamanca. | Porque su abuela es española. | Porque trabaja en la radio. || Ekvatorial-Guinea var spansk koloni til 1968.
V ¿Qué se habla en casa de los abuelos? | fang | francés | portugués | bubi || <En casa de mis abuelos se habla fang.>
V «Siempre tenía más información que la radio.» ¿Qué sabemos de la abuela? | Le gusta comentar todo. | Es periodista. | No sabe español. | Apaga la radio. || Hun visste mer enn nyhetene, eller mente det i hvert fall.
V ¿Por qué responde «Tú también»? | Porque el comentario no tiene sentido para él o ella. | Porque quiere aprender la lengua materna del compañero. | Porque no ha oído la pregunta. | Porque el compañero es extranjero. || Spansk er like mye morsmålet til den ene som til den andre.
V ¿Dónde está Malabo? | en una isla | en el centro de España | en el desierto | no se dice || <Malabo, que está en una isla.>
S El español es la única lengua oficial del país. | F || Også fransk og portugisisk.

# Palomitas: una palabra, mil nombres
~ las palomitas = popkornet · el maíz = maisen · el cine = kinoen · la pizarra = tavla · en qué cine tengas hambre = hvilken kino du er sulten på
En una clase de español de Trondheim, la profesora puso una bolsa en la mesa y preguntó cómo se llamaba aquello. Escribió las respuestas de sus amigos en la pizarra.
+ Lugar ; Palabra
+ España, México ; palomitas
+ Argentina ; pochoclo
+ Colombia ; crispetas
+ Chile ; cabritas
+ Perú ; canchita

«¿Y cuál es la correcta?», preguntó un alumno.

«Depende de en qué cine tengas hambre», contestó ella.

Después contó una historia. En un festival, un chileno pidió «cabritas» en un bar de Madrid. El camarero le explicó, con mucha educación, que no servían animales vivos.
V ¿Cuál es la idea principal? | Una cosa puede tener muchos nombres correctos. | Solo «palomitas» es correcto. | En los cines se come demasiado maíz. | Los camareros de Madrid son antipáticos. || Alle ordene er riktige, hvert på sitt sted.
V ¿Qué pidió el chileno? | maíz para comer | una cabra | leche | una cerveza || <Cabritas> er popkorn i Chile og små geiter i Spania.
V ¿Qué palabra usarías en Buenos Aires? | pochoclo | canchita | crispetas | cabritas || Se i tabellen ved Argentina.
V «Depende de en qué cine tengas hambre.» ¿Qué quiere decir? | que hay que adaptarse al lugar | que los cines de allí son caros | que no hay que comer | que el alumno tiene razón || <Adaptarse> = tilpasse seg.
S En México y en España se usa la misma palabra. | V || Begge steder: <palomitas>.`);
const SHM = samtaler(`@ Mateo er på besøk i Sevilla. Han peker på bassenget.
Mateo: ¿Nos metemos en la alberca?
Tú: …
= ¿En la piscina? Claro, voy por la toalla. | No, gracias, la alberca no me gusta con leche. | En la cocina no hay sitio. || <La alberca> er svømmebassenget i Mexico.
@ Du møter Thiago for første gang.
Thiago: ¿Y vos de dónde sos?
Tú: …
= De Noruega. ¿Y tú? O mejor, ¿y vos? | No soy vos, soy Jonas, mucho gusto. | Somos tres. || <¿Vos de dónde sos?> = <¿Tú de dónde eres?>. Du kan svare med <tú>. Det går helt fint.
@ Camila inviterer på en tur.
Camila: Mañana subimos a Monserrate. ¡Va a estar chévere!
Tú: …
= ¡Qué bien! ¿A qué hora quedamos? | ¿Chévere es tu hermana? | Entonces prefiero no ir, lo siento. || <Chévere> = kult. Monserrate er fjellet over Bogotá.
@ I køen i Mexico by. Du har ventet lenge.
Empleada: Ahorita lo atiendo, joven.
Tú: …
= Gracias. ¿Tarda mucho, más o menos? | Ahorita no soy joven. | No, yo solo atiendo los jueves por la tarde. || <Ahorita> er elastisk. Å spørre er lov.
@ En medelev i Spania kommenterer uttalen din.
Compañera: Hablas como los mexicanos. ¿Por qué?
Tú: …
= Mi profesor es de Puebla. ¿Se me nota mucho? | Porque hoy es martes. | No, yo hablo como las mexicanas, que es mucho más fácil. || <Se me nota> = det merkes på meg. En variant er ikke en feil.
@ Noen i klassen sier at alle i Latin-Amerika er like.
Alumno: Total, allí es todo lo mismo, ¿no?
Tú: …
= Es como decir que Noruega y Grecia son lo mismo porque están en Europa. | Sí, son veinte países con la misma abuela. | No lo sé, nunca he estado en Total. || En sammenlikning gjør poenget klart uten at du trenger å bli sint.`);
const OHM = OV(obank(`Mexico er større enn Spania. | México es más grande que España. | como/tan || <Más … que>.
I Argentina sier de «vos» i stedet for «tú». | En Argentina dicen «vos» en vez de «tú». = En Argentina se dice «vos» en vez de «tú». = En Argentina usan «vos» en vez de «tú». = En Argentina se usa «vos» en vez de «tú». = En Argentina dicen «vos» en lugar de «tú». = En Argentina se dice «vos» en lugar de «tú». = En Argentina la gente dice «vos» en vez de «tú». | de/por || <En vez de> = i stedet for.
Morsmålet hans er quechua. | Su lengua materna es el quechua. | está/idioma || Språk har artikkel: <el quechua>.
Det var en misforståelse. | Fue un malentendido. = Era un malentendido. = Ha sido un malentendido. | una/estaba || <El malentendido>.
Folk snakker ikke likt i alle landene. | La gente no habla igual en todos los países. = No se habla igual en todos los países. = No hablan igual en todos los países. | hablan/mismo || <La gente> er entall.
Det er det minst kjente landet på kontinentet. | Es el país menos conocido del continente. | más/en || <El … menos … de>.
Ordet betyr noe annet i Mexico. | La palabra significa otra cosa en México. = En México la palabra significa otra cosa. = La palabra quiere decir otra cosa en México. = En México la palabra quiere decir otra cosa. = La palabra significa algo diferente en México. = En México la palabra significa algo diferente. | una/diferente || <Otra cosa> har ikke <una> foran.
Jeg merket at ingen forsto meg. | Me di cuenta de que nadie me entendía. = Me di cuenta de que nadie me entendió. = Noté que nadie me entendía. = Me di cuenta de que no me entendía nadie. | no/realicé || <Darse cuenta de que>. Husk <de>.`));
const BHM = bildeopp("es-mapasur", `1-2 X sur | Aquí hace mucho frío, y cerca viven los pingüinos. | Her er det svært kaldt, og i nærheten bor pingvinene. || Pingvinene lever lengst sør: <el sur>.
1-3 X atlantico | Está entre este continente y África. | Det ligger mellom dette kontinentet og Afrika. || Mellom Sør-Amerika og Afrika ligger Atlanterhavet: <el océano Atlántico>.
2-4 X ecuador | Si cruzas esta línea, pasas de un hemisferio al otro. | Krysser du denne linjen, går du fra den ene halvkulen til den andre. || Ekvator, den røde linjen: <el ecuador>. Landet Ecuador har navnet sitt etter den.
2-4 X pacifico | Desde la costa de Chile se ve cómo se pone el sol en este océano. | Fra kysten av Chile ser man sola gå ned i dette havet. || Sola går ned i vest, og vest for Chile ligger Stillehavet: <el océano Pacífico>.
3-5 X norte | En la mayoría de los mapas, esta parte está arriba. | På de fleste kart er denne delen øverst. || Vi er vant til å ha nord øverst: <el norte>.
1-3 S En este mapa, el océano Pacífico está a la izquierda. | F || Kartet er snudd, så vest er til høyre: <a la derecha>.
2-4 S En este mapa, Colombia está más arriba que Argentina. | F || Colombia ligger i nord, og nord er nederst her: <más abajo>.
3-5 S Si vas de Lima a Buenos Aires, en este mapa subes hacia la izquierda. | V || Buenos Aires ligger sørøst for Lima. Her er sør opp og øst til venstre.
3-5 S En este mapa, los Andes están en el este. | F || Fjellene er til høyre, og der står det O for <oeste>, vest. Kompassrosa avgjør, ikke vanen.
1-3 G Stillehavet er til høyre på dette kartet. | En este mapa, el Pacífico está [a la derecha|a la izquierda|en el centro]. || <A la derecha> = til høyre, <a la izquierda> = til venstre.
2-4 G Ekvator går gjennom tre land i Sør-Amerika. | El ecuador pasa [por|para|a] tres países de América del Sur. || <Pasar por> = gå gjennom. Landene er Ecuador, Colombia og Brasil.
3-5 G Nord er ikke alltid øverst. | El norte no siempre [está|es|hay] arriba. || Hvor noe er: <estar>.
3-5 O På dette kartet er sør øverst. | En este mapa el sur [está/queda] [arriba/en la parte de arriba]. = El sur [está/queda] arriba en este mapa. = En este mapa está arriba el sur. | es || Hvor noe er: <estar>.
4-5 O Kontinentet er det samme, men kartet er snudd. | El continente es el mismo, pero el mapa está [al revés/invertido/girado/dado la vuelta/boca abajo/de cabeza]. | misma/son || Samme kontinent: <ser>. Måten kartet er vendt på: <estar>.
4-5 O Hvem bestemte at nord må være øverst? | ¿Quién [decidió/ha decidido] que el norte [tiene que/debe/tenía que/debía] estar arriba? | ser/está || Plassen på kartet: <estar arriba>.`);
tema("es11-hispano", "Den spansktalende verden", "Ett språk, mange land", "21", "Tjue land, Puerto Rico og USA: ord, uttale og måter å si «du» på som skifter underveis.", GHM, par2("selva = jungla ; raíces = orígenes"), () => [
  { t: "Spansk er offisielt språk i tjue selvstendige land og på Puerto Rico. Rundt 520 millioner har det som morsmål (Instituto Cervantes, 2026).", f: F.kart("verden", { farg: Object.fromEntries("ES MX GT SV HN NI CR PA CU DO CO VE EC PE BO PY CL AR UY GQ".split(" ").map(k => [k, "oransje"])), alt: "Verdenskart der de spansktalende landene er farget" }) },
  { t: "Ordene skifter, og ingen av dem er feil:", f: spalter([["Spania", "bla", ["<autobús> (buss)", "<camiseta> (T-skjorte)", "<palomitas> (popkorn)", "<guay> (kult)"]], ["Mexico", "gronn", ["<camión>", "<playera>", "<palomitas>", "<chido>"]], ["Argentina", "oransje", ["<colectivo>", "<remera>", "<pochoclo>", "<copado>"]], ["Colombia", "lilla", ["<bus>", "<camiseta>", "<crispetas>", "<chévere>"]]]) },
  { t: "«Dere» er <vosotros> i det meste av Spania og <ustedes> i Amerika. «Du» er <tú>, <usted> eller <vos>:", f: tab([["", "ser", "tener", "vivir"], ["<tú>", "<eres>", "<tienes>", "<vives>"], ["<vos>", "<sos>", "<tenés>", "<vivís>"], ["<vosotros>", "<sois>", "<tenéis>", "<vivís>"], ["<ustedes>", "<son>", "<tienen>", "<viven>"]]) },
  { t: "I hele Latin-Amerika, på Kanariøyene og i deler av Andalucía uttales <c> (foran e og i) og <z> som s: <cielo, zapato>. I det meste av Spania er det lyden i engelsk {en:think}." },
  { t: "I USA hadde 62 millioner latinamerikansk bakgrunn i 2020. Mange bruker begge språkene i samme setning.", f: bordL(GHM, 0, 9) },
  { t: "Hvem er i sentrum? Jorda har ingen side som er opp. Mange kart fra middelalderens Europa hadde øst øverst, og arabiske kart hadde ofte sør. Også i språket er det flere sentre: Spania er ett av mange.", f: F.bilde("es-mapasur", { navn: true }) },
  { t: "Velg én variant når du snakker selv, og lær deg å kjenne igjen de andre. Møter du et ord du ikke kan: <¿Cómo se dice aquí?>" }
], [[VAR.par(4), forst(PHM, 0, 13), VARG.sorter(2, 3), replikk(SHM)], [forst(PHM, 0, 20), VAR.par(5), VAR.b, medArk(THM), vosTu, replikk(SHM)], [av(PHM), VAR.a, vosTu, medArk(THM), VARG.hvilke, OHM.bygg, replikk(SHM)], [av(PHM), vosTu, medArk(THM), OHM.bygg, OHM.skriv, VAR.a], [OHM.skriv, vosTu, av(PHM), medArk(THM)]], .65, BHM);

/* ==================== Regionene i Spania ==================== */
// 17 comunidades autónomas og byene Ceuta og Melilla. Grunnloven fra 1978: artikkel 2 (retten til selvstyre) og 3 (språkene). De første statuttene (Katalonia og Baskerland) er fra 1979. Santiago: 530 987 pilegrimer fikk «la Compostela» i 2025 (Oficina del Peregrino). Katalonia 1. og 27. oktober 2017, amnestiloven 2024. ETA la ned våpnene i 2011 og ble oppløst i 2018. Soria: knapt 9 innbyggere per km².
const REGP = [["Santiago de Compostela", 42.88, -8.54, "Galicia"], ["Vitoria-Gasteiz", 42.85, -2.67, "País Vasco"], ["Barcelona", 41.39, 2.17, "Cataluña"], ["Valencia", 39.47, -.38, "Comunidad Valenciana"], ["Sevilla", 37.39, -5.98, "Andalucía"], ["Madrid", 40.42, -3.7, "Comunidad de Madrid"], ["Zaragoza", 41.65, -.89, "Aragón"], ["Mérida", 38.92, -6.34, "Extremadura"], ["Oviedo", 43.36, -5.85, "Asturias"], ["Pamplona", 42.81, -1.65, "Navarra"], ["Valladolid", 41.65, -4.72, "Castilla y León"], ["Murcia", 37.98, -1.13, "Región de Murcia"], ["Palma", 39.57, 2.65, "Islas Baleares"], ["Toledo", 39.86, -4.02, "Castilla-La Mancha"]];
const UTSR = [35.5, -10, 44.2, 5], langt = (a, b) => Math.hypot(a[1] - b[1], a[2] - b[2]) > 1.9;
const regKart = (r, n) => { const m = n < 3 ? 9 : 14, x = r.av(REGP.slice(0, m)), l = [x]; for (const y of r.bland(REGP)) if (l.length < 6 && l.every(z => langt(z, y))) l.push(y); return { type: "kart", kart: "europa", utsnitt: UTSR, punkt: r.bland(l.map(y => y.slice(0, 3))), sp: n > 3 ? `¿Qué ciudad es la sede del gobierno de **${x[3]}**? Trykk på kartet.` : `Regionstyret i **${x[3]}** holder til i <${x[0]}>. Trykk på byen på kartet.`, svar: x[0], losning: `Regionstyret i <${x[3]}> holder til i <${x[0]}>.`, hint: "Tenk først nord, sør, øst eller vest. Så kysten eller innlandet." }; };
const regHva = (r, n) => { const x = r.av(REGP.slice(0, n < 3 ? 9 : 14)); return { ...V("Et regionstyre holder til i byen på kartet. Hvilken region gjelder det?", `<${x[3]}>`, r.trekk(REGP.filter(y => y !== x && langt(x, y)), 3).map(y => `<${y[3]}>`), `Byen er <${x[0]}>. Der holder regionstyret i <${x[3]}> til.`), fig: F.kart("europa", { farg: { ES: "gul" }, utsnitt: UTSR, punkt: [["?", x[1], x[2], "rod"]], alt: "Kart over Spania med ett punkt" }), ...ES, hint: "Finn Madrid midt i landet, og tenk deg fram derfra." }; };
const GRE = glos(`la comunidad autónoma # selvstyrt region # España tiene diecisiete [comunidades autónomas]. # Spania har sytten selvstyrte regioner.
el gobierno # regjering # El [gobierno] regional decide sobre la escuela. # Regionstyret bestemmer over skolen.
el parlamento # parlament # Cada región tiene su [parlamento]. # Hver region har sitt parlament.
la constitución # grunnlov # La [Constitución] es de 1978. # Grunnloven er fra 1978.
la autonomía # selvstyre # Galicia tiene [autonomía] desde 1981. # Galicia har hatt selvstyre siden 1981.
la independencia # uavhengighet|selvstendighet # Unos quieren la [independencia] y otros no. # Noen vil ha uavhengighet, og andre ikke.
la identidad # identitet # La lengua forma parte de la [identidad]. # Språket er en del av identiteten.
la ley # lov # La [ley] protege las cuatro lenguas. # Loven verner de fire språkene.
el ayuntamiento # kommune|rådhus # El [ayuntamiento] está en la plaza. # Rådhuset ligger ved torget.
la provincia # provins # Soria es una [provincia] con poca gente. # Soria er en provins med få folk.
el habitante|la habitante # innbygger # El pueblo tiene ocho [habitantes]. # Bygda har åtte innbyggere.
el interior # innlandet # En el [interior] hace más frío. # I innlandet er det kaldere.
la sierra # fjellkjede # En la [sierra] hay nieve hasta abril. # I fjellene er det snø til april.
el valle # dal # El [valle] es muy verde. # Dalen er veldig grønn.
el río # elv # El [río] cruza cuatro regiones. # Elva krysser fire regioner.
el clima # klima # El [clima] del norte es húmedo. # Klimaet i nord er fuktig.
el olivo # oliventre # Jaén está lleno de [olivos]. # Jaén er fullt av oliventrær.
el cultivo # avling|dyrking # El arroz es un [cultivo] importante en Valencia. # Ris er en viktig avling i Valencia.
la sidra # eplesider # En Asturias la [sidra] se echa desde muy alto. # I Asturias helles eplesideren fra stor høyde.
el peregrino|la peregrina # pilegrim # Los [peregrinos] llegan cansados y felices. # Pilegrimene kommer fram slitne og lykkelige.
el orgullo # stolthet # Habla de su pueblo con [orgullo]. # Hun snakker om bygda si med stolthet.
el tópico # klisjé # Eso es solo un [tópico]. # Det er bare en klisjé.
la bandera # flagg # La [bandera] de Canarias tiene tres colores. # Flagget til Kanariøyene har tre farger.
oficial # offisiell # El euskera es lengua [oficial] en el País Vasco. # Baskisk er offisielt språk i Baskerland.
húmedo|húmeda # fuktig # El aire es [húmedo]. # Lufta er fuktig.
seco|seca # tørr # Los veranos son muy [secos]. # Somrene er veldig tørre.
poblado|poblada # befolket # Es la región más [poblada]. # Det er den mest folkerike regionen.
votar # stemme # Los ciudadanos [votan] cada cuatro años. # Innbyggerne stemmer hvert fjerde år.
gobernar # styre # Es difícil [gobernar] sin mayoría. # Det er vanskelig å styre uten flertall.
estar a favor de # være for # Mi tía [está a favor de] la propuesta. # Tanta mi er for forslaget.
estar en contra de # være imot # Mi tío [está en contra de] todo. # Onkelen min er imot alt.
estar situado en|estar situada en # ligge i # La ciudad está [situada] en la costa. # Byen ligger ved kysten.`);
const RES = PAR(parbank(`Andalucía = flest innbyggere, flamenco og millioner av oliventrær || Rundt 8,7 millioner innbyggere.
Castilla y León = størst i areal, med få folk og mange borger || Regionen er større enn hele Portugal.
Galicia = regn, sjømat og målet for pilegrimene || Santiago de Compostela er hovedstaden.
País Vasco = eget språk uten kjente slektninger || <El euskera>.
Islas Canarias = vulkaner utenfor kysten av Afrika || Teide på Tenerife er 3715 meter høyt.
Asturias = fjell, grotter og eplesider som helles fra høyt over hodet || Ikke prøv det innendørs.
Cataluña = menneskelige tårn og eget språk || <Els castells>. UNESCO satte dem på lista over immateriell kulturarv i 2010.
La Rioja = den minste i folketall, kjent for vinmarker || Litt over 300 000 innbyggere.
Extremadura = romerske ruiner i Mérida og griser under eiketrær || Det romerske teateret brukes fortsatt.
Comunidad Valenciana = risåkrer og appelsiner ved Middelhavet || Her kommer paellaen fra.
Castilla-La Mancha = vindmøllene til Don Quijote || <La Mancha> er sletta der romanen begynner.
Navarra = Pamplona, og baskisk i nord || Hit kommer mange til San Fermín i juli.
Islas Baleares = Mallorca, Menorca, Ibiza og Formentera || Også her er katalansk offisielt språk.
Aragón = de høyeste toppene i Pyreneene || Aneto er 3404 meter.`), { par: "Koble regionen og kjennetegnet.", a: "Hvilken region er dette?", b: "Hva er regionen kjent for?" });
const LENG = GR(gruppebank(`el catalán | Bon dia ; Gràcies ; Benvinguts ; Si us plau ; Bona nit || Katalansk, i Valencia kalt <valenciano>.
el gallego | Bos días ; Grazas ; Benvidos ; Por favor, unha mesa ; Boas noites || Galisisk ligner på portugisisk.
el euskera | Egun on ; Eskerrik asko ; Ongi etorri ; Mesedez ; Gabon || Baskisk ligner ikke på noen av de andre.`), { sorter: "Skiltene er på tre språk. Sorter dem.", hvilke: "Hvilke uttrykk er på **#**?" }, "To av språkene kommer fra latin. Det tredje gjør ikke det.");
const PRE = spm(`v Hvor mange selvstyrte regioner har Spania? | 17, og to selvstyrte byer | 50, og én hovedstad | 21, som land med spansk | 4, én for hvert språk || Byene er Ceuta og Melilla på nordkysten av Afrika. Spania har også 50 provinser.
v Hva bestemmer regionene mye over selv? | skole og helsevesen | hæren | utenrikspolitikken | pengene (euroen) || Staten har ansvar for blant annet forsvar og forholdet til andre land. Skole og helse drives av regionene.
v Hva sier grunnloven fra 1978 om språk? | Spansk er offisielt i hele landet, og regionene kan ha flere | Bare spansk er lov | Alle må kunne fire språk | Hver kommune velger sitt eget || Artikkel 3. Den sier også at de andre språkene er en kulturarv som skal vernes.
v Under diktaturet til Franco (1939–1975) ble katalansk, baskisk og galisisk … | holdt ute av skolen og offentlig liv | gjort til hovedspråk i hver sin region | undervist i hele landet | erstattet av fransk || Folk fortsatte å bruke språkene hjemme. Etter diktaturet kom de tilbake i skolen.
v Hva skjedde i Katalonia 1. oktober 2017? | Regionstyret holdt en folkeavstemning som domstolen hadde stanset | Katalonia ble et selvstendig land i Europa | Spania byttet hovedstad | Katalansk ble forbudt || Folk var, og er, uenige om det var riktig. Katalonia er en del av Spania.
v ETA drepte mer enn 800 mennesker i kampen for et selvstendig Baskerland. Hva er situasjonen nå? | Gruppa la ned våpnene i 2011 og finnes ikke lenger | Gruppa styrer regionen | Gruppa holder fortsatt på med væpnet kamp | Gruppa ble et idrettslag || ETA ble oppløst i 2018. De aller fleste baskere tok avstand fra volden.
v Hva er <el silbo gomero>? | et plystrespråk fra La Gomera | en gammel sirkeldans fra Galicia | en ost fra Mallorca | en vind fra Sahara || Man plystrer spansk over dalene. Barna på øya lærer det på skolen.
v Hvorfor er Nord-Spania så grønt? | Det regner mye der | Det er flere gartnere der | Det er varmere enn i sør | Det ligger under havnivå || <La España verde>: Galicia, Asturias, Cantabria og Baskerland.
v Hvorfor heter det <Castilla y León>? | To gamle kongeriker gikk sammen | To brødre eide landet og delte det | Det bodde løver der | Navnet ble trukket ut || Castilla og León var hver sine kongeriker i middelalderen.
v Hva er <la paella valenciana> laget med etter gammel oppskrift? | ris, kylling, kanin og bønner | pasta, ost, tomat og skinke i fløte | poteter og egg | ris og chorizo || Paella med sjømat finnes også, men å legge chorizo i den kan starte en krangel.
V ¿Qué lengua se habla en el Valle de Arán, además del catalán y el castellano? | el aranés | el portugués | el italiano | el árabe || <El aranés> er en form for oksitansk, og er offisielt språk i Katalonia.
V «En el norte beben sidra, en el sur, rebujito.» ¿Qué tipo de información es? | una costumbre general | una ley | una noticia de hoy | una orden || Slike setninger er forenklinger. Mange i nord drikker aldri <sidra>. <El rebujito> er sherry med brus.
V ¿Qué significa «ser del norte de Despeñaperros»? | no ser andaluz | ser noruego | vivir en una isla | tener muchos perros || Despeñaperros er fjellpasset mellom Castilla-La Mancha og Andalucía. Uttrykket er en spøk sett fra sør.
V ¿Dónde hace más frío en enero? | en Soria | en Cádiz | en Málaga | en Las Palmas || Soria ligger over 1000 meter over havet.
V En un cartel de Bilbao pone «Irteera / Salida». ¿Por qué hay dos palabras? | Porque hay dos lenguas oficiales. | Porque hay dos puertas. | Porque una es un error. | Porque una es para los turistas ingleses. || <Irteera> er baskisk for utgang.
V «Cataluña es una nación.» «Cataluña es una región.» ¿Por qué discute la gente por una palabra? | Porque cada palabra expresa una idea política. | Porque casi nadie conoce bien la ortografía. | Porque son sinónimos exactos. | Porque una está en inglés. || Ordvalget viser ofte hvor folk står. Grunnloven bruker begge ordene: <nacionalidades y regiones>.
C ¿Mar o interior? | tiene mar: Galicia ; Andalucía ; Murcia ; Cantabria / no tiene mar: Aragón ; Extremadura ; Madrid ; La Rioja || Sju av de sytten regionene har ikke kyst.
C Hvem bestemmer? | el Estado: el ejército ; las relaciones con otros países / la comunidad: los hospitales ; las escuelas ; la lengua propia || Staten lager felles rammer også for skole og helse. Regionene driver dem.
P Koble region og språk. | Galicia = gallego / País Vasco = euskera / Islas Baleares = catalán / Comunidad Valenciana = valenciano || Alle er offisielle ved siden av spansk. <El valenciano> og <el catalán> regnes av språkforskerne som samme språk.
P Koble regionen og retten. | Andalucía = gazpacho / Galicia = pulpo a feira / Asturias = fabada / Islas Canarias = papas arrugadas || Kald tomatsuppe, blekksprut, bønnegryte og små poteter kokt i mye salt.
F ¿Qué regiones están en la costa norte? | Galicia ; Asturias ; Cantabria | Murcia ; Extremadura || Den fjerde på nordkysten er <País Vasco>.
R Sett i tidsrekkefølge. | Franco muere. / Los españoles votan la Constitución. / Cataluña y el País Vasco aprueban sus estatutos. / ETA anuncia que deja las armas. / ETA se disuelve. || 1975, 1978, 1979, 2011 og 2018.
S Todas las regiones de España tienen una lengua propia. | F || De fleste har bare spansk som offisielt språk, for eksempel Madrid og Andalucía.
S El catalán es un dialecto del español. | F || Det er et eget språk som kommer fra latin, akkurat som spansk.
S Canarias está más cerca de África que de Madrid. | V || Litt over 100 kilometer fra Marokko, men over 1000 fra det spanske fastlandet.
S Todos los catalanes quieren la independencia. | F || Meningene er delte, også innad i familier.
G Fyll ut. | Galicia [está|es|hay] en el noroeste y [es|está|hay] famosa por su marisco. || Sted: <estar>. Egenskap: <ser>.
G Sammenlikn. | Andalucía tiene [más|tan|muy] habitantes [que|como|de] Aragón, pero Aragón tiene montañas más [altas|altos|alto]. || <Más … que>. <Las montañas altas>.
G Velg riktig form. | Aunque [viven|vivirán ayer|vivir] en la misma ciudad, no todos [piensan|piensa|pensar] igual. || <Aunque> + indikativ når det er et faktum.
G Et ønske eller et faktum? | Mi abuelo quiere que yo [aprenda|aprendo|aprender] euskera. Dice que así [entenderé|entienda|entender] sus chistes. || <Querer que> + konjunktiv. <Decir que> + indikativ om det som skal skje.
A Spania har 17 selvstyrte regioner og 2 selvstyrte byer. Hvor mange er det til sammen? | 19 | områder || 17 + 2 = 19.
T Hva kalles en innbygger i Andalucía? Skriv hankjønnsformen. | andaluz || <Un andaluz, una andaluza.> I flertall: <andaluces>.
T Hva kalles en innbygger i Galicia? Skriv hunkjønnsformen. | gallega || <Un gallego, una gallega.>
T Hva kalles en innbygger i Katalonia? Skriv hankjønnsformen. | catalán || <Un catalán, una catalana.> Aksenten forsvinner i hunkjønn.
T Hva kalles en innbygger i Baskerland? Skriv hankjønnsformen. | vasco || <Un vasco, una vasca.>`);
const TRE = tekster(`# El camino más largo a casa
~ la ampolla = vannblemmen · la mochila = ryggsekken · el creyente = den troende · roncar = snorke · la fe = troen
En 2025, más de quinientas treinta mil personas recogieron en Santiago el papel que dice que han hecho el Camino. Irene era una de ellas.

«No soy creyente», explica. «Fui porque había suspendido tres asignaturas y necesitaba andar». Salió de Sarria con una mochila demasiado llena. El segundo día regaló un secador de pelo a una señora de Burgos.

En los albergues conoció a un jubilado coreano, a dos hermanas que no se hablaban y a un hombre que roncaba en tres idiomas. Cada uno caminaba por algo distinto: la fe, una promesa, un divorcio, el queso.

Al llegar a la catedral, las hermanas ya se hablaban. Discutían sobre quién había tenido más ampollas.

«¿Y las tres asignaturas?», le preguntan siempre. «Aprobé dos», dice. «El Camino no hace milagros».
V ¿Por qué hizo Irene el Camino? | Necesitaba despejarse. | Por motivos religiosos. | Por una promesa. | Por el queso. || Hun hadde strøket i tre fag. <Despejarse> = få klarnet hodet.
V ¿Qué problema tenía su mochila? | Llevaba demasiadas cosas. | Estaba rota. | Era de otra persona del albergue. | Era muy pequeña. || Hun ga bort hårføneren den andre dagen.
V ¿Qué les pasó a las hermanas? | Volvieron a hablarse. | Se perdieron. | Dejaron el Camino. | Se fueron a Corea. || Riktignok bare for å krangle om vannblemmer.
V «Un hombre que roncaba en tres idiomas.» ¿Qué tipo de frase es? | una exageración divertida | un dato científico comprobado | una queja formal | una noticia || Man kan ikke snorke på språk. Det er en morsom overdrivelse.
V ¿Qué dice el texto sobre los motivos? | Cada persona tiene el suyo. | Todos caminan por religión. | Nadie sabe por qué camina. | El más importante es el deporte. || <Cada uno caminaba por algo distinto.>
S Irene aprobó las tres asignaturas. | F || <Aprobé dos.>

# Una casa, dos banderas
~ el balcón = balkongen · la bandera = flagget · discutir = krangle, diskutere · quería que fuera = ville at den skulle være · la votación = avstemningen · suspender = stanse
En el balcón de mis tíos, en Girona, hubo dos banderas durante un mes de 2017: una la puso mi tía y otra la puso mi tío. Los turistas hacían fotos.

Mi tía quería que Cataluña fuera un Estado independiente. Mi tío quería seguir en España. Los dos decían que querían a Cataluña, y los dos tenían razón en eso.

Aquel otoño fue difícil. Hubo una votación que el Tribunal Constitucional había suspendido, hubo policía y hubo familias que dejaron de cenar juntas. En casa de mis tíos pusieron una norma: de política, solo hasta el postre.

Han pasado los años. Siguen pensando diferente y siguen discutiendo, sobre todo por el volumen de la tele. En el balcón hay ahora tomates.
V ¿Por qué había dos banderas? | Porque pensaban de forma diferente. | Porque una era para los turistas. | Porque era una fiesta. | Porque una estaba rota. || Den ene ville ha et selvstendig Katalonia, den andre ikke.
V ¿En qué estaban de acuerdo? | en que querían a Cataluña | en que no importaba la política | en la votación | en nada || <Los dos tenían razón en eso.>
V ¿Qué norma pusieron? | No hablar de política después del postre. | No hablar nunca de política. | No cenar juntos. | Quitar las banderas. || <Solo hasta el postre> = bare fram til desserten.
V ¿Qué muestran los tomates del final? | que la vida sigue | que han ganado los tíos | que se han mudado | que ya piensan igual || De er fortsatt uenige, men flagg er byttet ut med noe man kan spise.
V ¿Qué opina el narrador sobre la independencia? | No lo dice. | Está a favor. | Está en contra. | Cree que los turistas deben votar. || Teksten viser to syn og velger ingen side.
S El Tribunal Constitucional había autorizado la votación. | F || <Había suspendido> = hadde stanset.

# El último panadero de la sierra
~ el panadero = bakeren · el congelador = fryseren · la provincia = provinsen · el claxon = bilhornet · la furgoneta = varebilen
En la provincia de Soria viven menos de nueve personas por kilómetro cuadrado. En algunos pueblos, menos de nueve en total.

Félix hace pan a las tres de la mañana y a las ocho sale con la furgoneta. Visita catorce pueblos. En cada uno toca el claxon dos veces: una para decir que ha llegado y otra para los que no han oído la primera.

En Valdelagua solo le compra pan una mujer, doña Petra. Son doce kilómetros de ida y doce de vuelta por una barra. «No es un buen negocio», admite. «Pero si un martes no voy, ¿quién se entera de si está bien?».

Doña Petra tiene el congelador lleno de pan. Félix lo sabe. Ninguno de los dos habla de eso.
V ¿Cuál es el problema de la zona? | Vive muy poca gente. | No hay carreteras. | El pan es malo. | Hay demasiados turistas. || Under ni personer per kvadratkilometer.
V ¿Por qué va Félix a Valdelagua? | para saber si doña Petra está bien | porque allí gana mucho más dinero que en otros pueblos | porque vive allí | para vender la furgoneta || Brødet er bare påskuddet.
V ¿Por qué tiene doña Petra el congelador lleno? | Compra más pan del que come. | Tiene una tienda. | Viene su familia. | No le gusta el pan fresco. || Hun kjøper for at han skal komme.
V ¿Qué es lo que no dicen los dos? | que les importa la visita, no el pan | que el pan está muy caro | que están enfadados | que Félix se va a jubilar || Begge vet det, men ingen sier det.
A ¿Cuántos kilómetros hace Félix para llevar una barra a doña Petra, ida y vuelta? Skriv tallet. | 24 | km || 12 + 12 = 24.
S Félix trabaja de noche. | V || Han baker klokka tre om natta.

# Cinco tópicos y una respuesta
~ el tópico = klisjeen · gracioso = morsom · tacaño = gjerrig · trabajador = arbeidsom · cuando acabe = når jeg er ferdig
Pregunté a cinco personas qué dicen los demás de su región y qué contestan ellas.

**Andaluza:** «Que no trabajamos y que siempre estamos de broma. Yo me levanto a las cinco. Bromas, a partir de las siete».

**Catalán:** «Que somos tacaños. Invité a toda mi oficina a comer para demostrar lo contrario. Nadie pagó. Empiezo a entender el tópico».

**Gallega:** «Que nunca contestamos claro. Depende».

**Vasco:** «Que somos exagerados. En mi pueblo somos los menos exagerados del mundo entero».

**Canaria:** «Que vamos despacio. Cuando acabe de contestar, te digo si es verdad».
V ¿Qué hacen todas las respuestas? | Juegan con el tópico. | Insultan a otra región. | Dan datos oficiales. | Cambian de tema. || Alle fem spøker med klisjeen om seg selv.
V ¿Por qué es graciosa la respuesta gallega? | Porque contesta sin contestar. | Porque es muy larga. | Porque habla de su trabajo. | Porque está en gallego. || «Det kommer an på.» Det er nettopp slik klisjeen sier at galisiere svarer.
V ¿Por qué es graciosa la respuesta vasca? | Porque exagera al decir que no exagera. | Porque dice la verdad sobre todos los vascos. | Porque habla en euskera. | Porque critica a otros. || «De minst overdrevne i hele verden» er en overdrivelse.
V ¿Qué podemos decir con seguridad sobre los andaluces después de leer esto? | que una de ellos madruga | que ninguno trabaja | que todos se levantan a las cinco | que no tienen sentido del humor || Én person sier noe om seg selv, ikke om åtte millioner andre.
S El catalán invitó a comer a sus compañeros. | V || Og ingen andre tilbød seg å betale.`);
const SRE = samtaler(`@ Du er i Barcelona. Ekspeditøren snakker katalansk.
Dependienta: Bon dia! Què vols?
Tú: …
= Bon dia! ¿Podemos hablar en castellano? Estoy aprendiendo. | ¿Por qué habla mal el español? | No, yo no soy Bon. || Hils gjerne på katalansk, og spør. De fleste bytter uten problem.
@ En medelev sier at alle i Spania danser flamenco.
Alumno: En España todo el mundo baila flamenco, ¿verdad?
Tú: …
= Es típico de Andalucía, pero mi amiga de Bilbao no lo ha bailado nunca. | Sí, es obligatorio desde 1978. | No, en España nadie baila nada. || Presiser hvor det hører til, og gi et eksempel.
@ Ved middagsbordet begynner en krangel om Katalonias framtid.
Anfitrión: Y tú, como noruego, ¿qué opinas?
Tú: …
= No conozco bien el tema. ¿Cómo lo veis vosotros? | Opino que la sopa es independiente, pero el pan todavía no. | Que todos estáis equivocados. || Du har lov til å la være å ta side. Spør, og hør på flere.
@ En turist i Santiago spør deg om veien.
Turista: Perdona, ¿falta mucho para la catedral?
Tú: …
= Diez minutos. Siga a la gente que cojea. | No le falta nada, está completa desde hace siglos. | La catedral no falta nunca a clase. || <Faltar> = være igjen. <Cojear> = halte. Pilegrimene er lette å kjenne igjen.
@ Du har bestilt paella i Valencia og lurer på noe.
Camarera: ¿Todo bien con la paella?
Tú: …
= Buenísima. ¿Lleva siempre conejo? | ¿Dónde está el chorizo? Lo exijo. | Sí, pero yo quería un piso. || Spør heller enn å kreve. Chorizo i paellaen er en lokal krangel i seg selv.
@ Lucía fra Sevilla får høre at uttalen hennes er rar.
Compañero: En tu tierra os coméis las letras.
Tú (Lucía): …
= Claro, es que tenemos hambre. Y aun así nos entiendes. | Las letras están en la nevera. | Perdón, no lo haré más. || <Comerse las letras> = «spise opp» lyder. Dialekten er like riktig som andres.`);
const ORE = OV(obank(`Galicia ligger i nordvest. | Galicia está en el noroeste. = Galicia está situada en el noroeste. = Galicia está al noroeste. = Galicia se encuentra en el noroeste. | es/norte || Sted: <estar>.
Hver region har sitt eget parlament. | Cada región tiene su propio parlamento. = Cada comunidad (autónoma) tiene su propio parlamento. = Cada región tiene un parlamento propio. | todos/propia || <Cada> + entall.
Katalansk kommer fra latin, akkurat som spansk. | El catalán viene del latín, [como/igual que] el [español/castellano]. = El catalán viene del latín, al igual que el español. | es/desde || <Venir de> + <el> = <viene del>.
Ikke alle er enige. | No todos están de acuerdo. = No todo el mundo está de acuerdo. = No todas las personas están de acuerdo. | son/acordados || <Estar de acuerdo> = være enig.
Jeg visste ikke at de snakket fire språk. | No sabía que hablaban cuatro [lenguas/idiomas]. = No sabía que se hablaban cuatro [lenguas/idiomas]. = (Yo) no sabía que (ellos) hablaban cuatro [lenguas/idiomas]. | supe/hablan || To ting i imperfecto: <sabía, hablaban>.
I innlandet er vintrene veldig kalde. | En el interior los inviernos son muy fríos. = Los inviernos son muy fríos en el interior. = Los inviernos en el interior son muy fríos. | están/frías || <Los inviernos fríos>.
Hun vil at barna skal lære baskisk. | (Ella) quiere que los niños aprendan euskera. = (Ella) quiere que los niños aprendan vasco. = (Ella) quiere que sus hijos aprendan euskera. | aprenden/a || <Querer que> + konjunktiv.
Det er regionen med flest innbyggere. | Es la región con más habitantes. = Es la comunidad con más habitantes. = Es la región que tiene más habitantes. = Es la región más poblada. | muchos/el || <Con más habitantes> = med flest innbyggere.`));
tema("es11-regiones", "Den spansktalende verden", "Regionene i Spania", "17", "Sytten regioner med eget parlament, flere språk og delte meninger om hvor mye de bør styre selv.", GRE, par2("sierra = montaña ; tópico = estereotipo, cliché"), () => [
  { t: "Spania er delt i 17 <comunidades autónomas>. I tillegg kommer byene Ceuta og Melilla i Nord-Afrika.", f: F.kart("europa", { farg: { ES: "gul" }, utsnitt: UTSR, punkt: [["Madrid", 40.42, -3.7, "rod"], ["Santiago", 42.88, -8.54], ["Bilbao", 43.26, -2.93], ["Barcelona", 41.39, 2.17], ["Sevilla", 37.39, -5.98], ["Mérida", 38.92, -6.34]], alt: "Kart over Spania med seks byer" }) },
  { t: "Grunnloven fra 1978 kom etter Franco-diktaturet. Den gir regionene rett til selvstyre. Hver region har parlament og regjering, og styrer blant annet skoler og sykehus. Staten har forsvar og utenrikspolitikk." },
  { t: "Spansk er offisielt overalt. Noen regioner har ett språk til:", f: bokser([["<Catalán, valenciano>", "Katalonia, Balearene og Valencia. Velkommen: «Benvinguts!»", "oransje"], ["<Gallego>", "Galicia. Velkommen: «Benvidos!»", "bla"], ["<Euskera>", "Baskerland og deler av Navarra. Velkommen: «Ongi etorri!»", "gronn"], ["<Aranés>", "Arandalen i Katalonia", "lilla"]]) },
  { t: "Noen vil ha mer selvstyre, noen vil ha full uavhengighet, og noen vil ha mindre selvstyre enn i dag. I 2017 holdt regionstyret i Katalonia en avstemning som forfatningsdomstolen hadde stanset. Uenigheten finnes fortsatt, også i Katalonia." },
  { t: "Ord til å beskrive en region:", f: bordL(GRE, 11, 22) },
  { t: "Snakk om regioner uten å si «alle». <Muchos andaluces…>, <en algunas zonas…> og <suele hacer frío> er tryggere enn <los andaluces son…>" }
], [[regKart, RES.par(4), forst(PRE, 0, 10), LENG.sorter(2, 3), regHva], [regKart, regHva, av(PRE), RES.b, medArk(TRE), replikk(SRE)], [regKart, RES.a, av(PRE), medArk(TRE), LENG.hvilke, ORE.bygg, replikk(SRE)], [regKart, av(PRE), medArk(TRE), ORE.bygg, ORE.skriv, LENG.sorter(3, 2)], [ORE.skriv, av(PRE), medArk(TRE), ORE.skriv]], .65);

/* ==================== Sivilisasjonene ==================== */
// Mayaene: klassisk tid ca. 250–900, tallsystem med 20 som grunntall og tegn for null; Nojpetén falt i 1697; Guatemala regner med 22 mayaspråk. Mexica: Tenochtitlan grunnlagt ca. 1325, trippelalliansen 1428, byen falt 13. august 1521. Inkaene: Pachacútec fra ca. 1438, borgerkrig til 1532, Cajamarca 16. november 1532. Qhapaq Ñan: UNESCO 2014, seks land, over 30 000 km. Náhuatl: 1 651 958 talere (INEGI 2020). Las Casas: Brevísima relación, trykt 1552. Leyes Nuevas 1542.
const GCI = glos(`la civilización # sivilisasjon # La [civilización] maya no desapareció. # Mayasivilisasjonen forsvant ikke.
el imperio # imperium|rike # El [imperio] inca era enorme. # Inkariket var enormt.
la conquista # erobring # La [conquista] cambió el continente. # Erobringen forandret kontinentet.
el conquistador|la conquistadora # erobrer # El [conquistador] llegó con pocos hombres. # Erobreren kom med få menn.
el pueblo indígena # urfolk # Los [pueblos indígenas] defienden su tierra. # Urfolkene forsvarer jorda si.
el aliado|la aliada # alliert # Cortés tenía miles de [aliados]. # Cortés hadde tusenvis av allierte.
la enfermedad # sykdom # La [enfermedad] llegó antes que los soldados. # Sykdommen kom før soldatene.
la viruela # kopper # La [viruela] mató a muchísima gente. # Kopper drepte svært mange.
el templo # tempel # El [templo] estaba en el centro de la ciudad. # Tempelet lå midt i byen.
la pirámide # pyramide # La [pirámide] tiene una escalera en cada lado. # Pyramiden har en trapp på hver side.
el calendario # kalender # El [calendario] maya era muy exacto. # Mayakalenderen var svært nøyaktig.
la escritura # skrift # La [escritura] maya tiene cientos de signos. # Mayaskriften har hundrevis av tegn.
el códice # kodeks|håndskrift # Solo quedan cuatro [códices] mayas. # Det finnes bare fire mayabøker igjen.
el nudo # knute # Cada [nudo] significa un número. # Hver knute betyr et tall.
la cuerda # tau|snor # Usaban [cuerdas] de colores. # De brukte fargede snorer.
la piedra # stein # Las [piedras] encajan perfectamente. # Steinene passer perfekt sammen.
el maíz # mais # El [maíz] era sagrado. # Maisen var hellig.
la papa|la patata # potet # La [papa] viene de los Andes. # Poteten kommer fra Andes.
el oro # gull # Buscaban [oro] en todas partes. # De lette etter gull overalt.
la plumas # fjær # Las [plumas] valían más que el oro. # Fjærene var mer verdt enn gull.
el dios|la diosa # gud|gudinne # Tláloc era el [dios] de la lluvia. # Tláloc var regnguden.
el sacrificio # offer|ofring # Los [sacrificios] formaban parte de la religión. # Ofringene var en del av religionen.
el impuesto|el tributo # skatt # Los pueblos pagaban [impuestos] en maíz. # Folkene betalte skatt i mais.
el mensajero|la mensajera # budbringer # El [mensajero] corría de una estación a otra. # Budbringeren løp fra stasjon til stasjon.
la ruina # ruin # Visitamos las [ruinas] al amanecer. # Vi besøkte ruinene ved soloppgang.
el descendiente|la descendiente # etterkommer # Sus [descendientes] viven en el mismo valle. # Etterkommerne deres bor i den samme dalen.
construir # bygge # Tardaron años en [construir] el templo. # De brukte mange år på å bygge tempelet.
conquistar # erobre # Querían [conquistar] la ciudad. # De ville erobre byen.
gobernar # styre|regjere # Pachacútec [gobernó] más de treinta años. # Pachacútec styrte i over tretti år.
destruir # ødelegge # Los soldados [destruyeron] los templos. # Soldatene ødela templene.
rendirse # overgi seg # La ciudad no quiso [rendirse]. # Byen ville ikke overgi seg.
sobrevivir # overleve # La lengua ha [sobrevivido]. # Språket har overlevd.`.replace("la plumas", "las plumas"));
const TREF = GR(gruppebank(`los mayas | Tikal ; <Chichén Itzá> ; tegn for tallet null ; skrift med hundrevis av tegn ; mange bystater, ingen felles konge ; Guatemala og Yucatán
los mexicas (aztecas) | Tenochtitlan ; náhuatl ; åkrer i innsjøen (<chinampas>) ; Moctezuma ; trippelalliansen fra 1428 ; krigsguden <Huitzilopochtli>
los incas | Cusco ; quechua ; knutesnorer (<quipus>) ; Machu Picchu ; løpende budbringere (<chasquis>) ; Atahualpa`), { sorter: "Hvem hører det til? Sorter.", hvilke: "Hva hører til **#**?" }, "Mayaene holdt til i Mellom-Amerika, mexica i Mexicodalen og inkaene i Andes.", true);
const CIP = PAR(parbank(`el quipu = snorer med knuter som lagret tall || Hver knute og plass har en verdi, i titallsystemet.
el chasqui = budbringeren som løp en etappe og ga beskjeden videre || Stafett gjennom fjellene.
la chinampa = dyrket øy, bygd opp i innsjøen || Noen er fortsatt i bruk i Xochimilco i Mexico by.
el andén = terrassen i fjellsida || I dag betyr <el andén> også perrongen på stasjonen.
la mita = arbeidsplikten i Inkariket || Folk jobbet på omgang med veier, broer og åkrer. Spanjolene gjorde ordningen til tvangsarbeid i gruvene.
el códice = boka av bark eller skinn || Mange ble brent av spanske prester.
el cacao = bønnene som også ble brukt som penger || Man kunne kjøpe grønnsaker med dem på markedet.
el juego de pelota = ballspillet med tung gummiball || Banene finnes i mange mayabyer. Ballen ble ofte spilt med hofta.
la encomienda = ordningen som ga spanjoler rett til urfolks arbeid || Den førte til utnytting og ble kritisert allerede på 1500-tallet.
el tambo = herberget langs inkaveien || Der fantes mat, klær og en seng.
Pachacútec = herskeren som gjorde Cusco til et imperium || Han tok makten rundt 1438.
Moctezuma = herskeren i Tenochtitlan da Cortés kom || Han døde i 1520. Hvordan er kildene uenige om.`), { par: "Koble ord og forklaring.", a: "Hva heter dette?", b: "Hva var dette?" });
const ARV = PAR(parbank(`el chocolate = náhuatl
el tomate = náhuatl
el chicle = náhuatl
la papa = quechua
el cóndor = quechua
la cancha = quechua
la hamaca = taíno
el huracán = taíno
la canoa = taíno`), { par: "", a: "", b: "Hvilket språk kommer ordet fra?" });
const ARVG = GR(gruppebank(`náhuatl | <el chocolate> ; <el aguacate> ; <el chicle> ; <el cacahuate> ; <el tomate> || Mexicaenes språk.
quechua | <la papa> ; <el cóndor> ; <la cancha> ; <la llama> ; <la quinua> || Inkaenes språk. <La cancha> er idrettsbanen.
taíno | <la hamaca> ; <la canoa> ; <el huracán> ; <el cacique> ; <el maíz> || Fra Karibia, der spanjolene kom først.`), { sorter: "Hvor har spansk lånt ordet fra? Sorter.", hvilke: "Hvilke ord kommer fra **#**?" }, "Hva fant spanjolene på øyene i Karibia? Og hva møtte de først i fjellene?", true);
const PCI = spm(`E es-chichen | Trappepyramiden står på Yucatán-halvøya i Mexico. Hvem bygde den? | mayaene | inkaene | spanjolene | romerne || <El Castillo> i Chichén Itzá. Teller du trinnene på alle fire sider og det øverste platået, får du 365.
E es-machu | Hvorfor mener mange forskere at byen på bildet ble bygd? | som et gods for herskeren Pachacútec | som havn for handelsskip fra hele verden | som festning mot romerne | som skole for spanske prester || Machu Picchu er fra midten av 1400-tallet og ble forlatt rundt hundre år senere.
K Trykk på landet der mayabyen Tikal ligger. | mellomamerika | GT || Tikal ligger i regnskogen nord i Guatemala.
K Trykk på landet der Cajamarca, byen der Atahualpa ble tatt til fange, ligger. | soramerika | PE || Nord i Peru, 16. november 1532.
v Hva hadde mayaene i tallsystemet sitt, som romerne ikke hadde? | et eget tegn for null | tall over tusen | desimaltall med komma | bokstaver som tall || De regnet med 20 som grunntall: prikker er 1, streker er 5, og et skjell er 0.
v Mayaenes tall: En strek er 5 og en prikk er 1. Hva er to streker og tre prikker? | 13 | 8 | 23 | 5 || 5 + 5 + 1 + 1 + 1 = 13.
v «Mayaene forsvant.» Hva er mest riktig? | Mange byer ble forlatt, men folket lever fortsatt | Alle døde av sykdom rundt år 900 | De flyttet til Karibia med båt og ble til taínoene | De ble til inkaer || Millioner snakker mayaspråk i dag. Byene i sør ble forlatt rundt 800–900, blant annet etter tørke og krig.
v Når falt den siste selvstendige mayabyen? | i 1697 | i 900 | i 1492 | i 1521 || Nojpetén, i dagens Guatemala. Det var 176 år etter at Tenochtitlan falt.
v Hvordan dyrket folk mat i Tenochtitlan? | på bygde øyer i innsjøen | på takene til de store templene i sentrum | i terrasser høyt i Andes | i huler || <Las chinampas> ga flere avlinger i året.
v Hvordan kunne noen hundre spanjoler slå et helt rike i Mexico? | Titusener av urfolk kjempet sammen med dem | De hadde tusenvis av kanoner | Ingen gjorde motstand | Byen lå øde || Folk fra blant annet Tlaxcala var fiender av Tenochtitlan. I tillegg hadde kopper herjet byen i 1520.
v Hva hadde svekket Inkariket før Pizarro kom? | borgerkrig og sykdom | en flom | et valg | mangel på poteter || Brødrene Huáscar og Atahualpa kjempet om makten, og smittsomme sykdommer hadde nådd Andes før spanjolene selv.
v Hva gjorde Atahualpa for å bli fri? | Han tilbød et rom fullt av gull | Han lot seg døpe og ble munk i Sevilla | Han flyktet til Mexico | Han ga bort halve hæren || Gullet ble levert. Spanjolene henrettet ham likevel i 1533.
v Hvorfor døde så mange av urfolkene på 1500-tallet? | mest av nye sykdommer, men også krig og tvangsarbeid | av et stort vulkanutbrudd | nesten bare i kamp mot spanske soldater med sverd og hest | av sult etter tørke || Ingen hadde immunitet mot kopper og meslinger.
v Hva skrev Bartolomé de las Casas om? | spanjolenes overgrep mot urfolk | maten i Karibia | hvordan man finner gull | tro og templer hos inkaene || Han var prest og hadde selv hatt <encomienda>. Boka kom ut i 1552. Historikere mener at noen tall er overdrevet, men at hovedtrekkene stemmer.
v Hva kunne inkaene uten hjul og hest? | sende beskjeder svært raskt | seile til Europa | frakte tunge kanoner på vogner over fjellene | skrive lange brev || <Los chasquis> løp i stafett på et veinett på over 30 000 kilometer.
v Omtrent hvor mange snakker náhuatl i Mexico i dag? | over 1,6 millioner | rundt 1600 | ingen | over 60 millioner || Folketellingen i 2020: 1,65 millioner.
V ¿Por qué decimos «mexicas» y también «aztecas»? | Se llamaban mexicas a sí mismos. | Son dos pueblos de continentes distintos. | «Mexica» es inglés. | «Azteca» es un insulto. || Navnet <aztecas> ble vanlig i historiebøkene på 1800-tallet.
V ¿Qué guardaban los quipus? | sobre todo números | cartas de amor | comida | música || Kanskje også fortellinger. Den delen har ingen klart å tyde ennå.
V ¿Por qué hay tan pocos libros mayas? | Los españoles quemaron casi todos. | Los mayas no sabían escribir. | Están en una biblioteca secreta. | Se los comieron los jaguares. || Biskop Diego de Landa brente mange i 1562.
V «América fue descubierta en 1492.» ¿Qué problema tiene la frase? | Ya vivían allí millones de personas. | La fecha es falsa, fue un siglo antes. | Falta el sujeto. | Colón era inglés. || Skriv heller <Colón llegó a América en 1492>.
R Sett i tidsrekkefølge. | Los mayas construyen Tikal. / Los mexicas fundan Tenochtitlan. / Colón llega al Caribe. / Cae Tenochtitlan. / Pizarro captura a Atahualpa. || Klassisk tid, ca. 1325, 1492, 1521 og 1532.
R Sett erobringen av Tenochtitlan i rekkefølge. | Cortés desembarca en la costa. / Entra en la ciudad y Moctezuma lo recibe. / Los españoles huyen de noche. / La viruela llega a la ciudad. / La ciudad se rinde tras un largo asedio. || 1519 til 1521. Natta da spanjolene flyktet, kalles <la Noche Triste>, av andre <la Noche Victoriosa>.
C ¿Qué llegó de Europa y qué salió de América? | de América: la papa ; el maíz ; el cacao ; el tomate / de Europa: el caballo ; el trigo ; la viruela || Uten Amerika: ingen pizza med tomat og ingen pommes frites.
P Koble byen og det moderne landet. | Cusco = Perú / Tikal = Guatemala / Copán = Honduras / Palenque = México || Mayaområdet dekket deler av fem av dagens land.
F ¿Qué sigue vivo hoy? | la lengua quechua ; los tejidos mayas ; las chinampas de Xochimilco | el imperio inca ; los sacrificios || <Los tejidos> = tekstilene, vevingen.
S Los incas tenían un alfabeto como el nuestro. | F || De hadde ikke skrift slik vi kjenner den, men de førte regnskap med <quipus>.
S Los mayas tenían un solo rey para todo su territorio. | F || Hver by hadde sin egen hersker, og byene kriget ofte mot hverandre.
S Los españoles conquistaron a todos los pueblos en pocos años. | F || I noen områder tok det over hundre år, og noen ble aldri erobret under kolonitida.
G Fortell med riktig fortid. | Los incas no [conocían|conocieron|conocen ya] la rueda, pero [construyeron|construían|construyen] miles de kilómetros de caminos. || Tilstand: <conocían>. Fullført verk: <construyeron>.
G Fortell med riktig fortid. | Cuando los españoles [llegaron|llegaban|llegan], en Tenochtitlan [vivían|vivieron|viven] más de cien mil personas. || Hendelse: <llegaron>. Bakgrunn: <vivían>.
G Passiv med <ser>. | La ciudad [fue|era|estuvo] destruida por los españoles y sus [aliados|aliado|aliar]. || <Fue destruida por> = ble ødelagt av.
G Passiv med <se>. | Hoy [se habla|se hablan|habla] quechua en varios países y [se conservan|se conserva|conserva] muchas tradiciones. || Verbet følger det som snakkes eller bevares.
A Tenochtitlan ble grunnlagt rundt 1325 og falt i 1521. Omtrent hvor mange år varte byen? | 196 | år || 1521 − 1325 = 196.
M Trykk på setningen som er **for enkel** til å være riktig. | Muchos mayas viven hoy en Guatemala. / Los mayas desaparecieron de repente. / Algunas ciudades fueron abandonadas. / Las causas fueron varias. | 1 || Årsakene var flere, og folket forsvant ikke.
T Skriv i fortid: <Los mexicas fundan la ciudad en un lago.> | Los mexicas fundaron la ciudad en un lago. || Én hendelse i fortida: <indefinido>.
T Skriv i passiv: <Los mayas construyeron el templo.> Begynn med <El templo>. | El templo fue construido por los mayas. || <Fue construido por>.`);
const TCI = tekster(`# El corredor
~ la caracola = konkylien man blåser i · el nudo = knuten · la cabaña = hytta · el puente = broa · dejarse caer = la seg falle
Me llamo Illari y tengo diecisiete años. Mi trabajo dura veinte minutos y después duermo.

Cuando oigo la caracola, salgo de la cabaña y empiezo a correr antes de ver a nadie. El otro corredor llega por detrás. No paramos. Corremos juntos unos pasos, él me da el quipu y me dice el mensaje tres veces. Yo lo repito tres veces. Después se deja caer en la hierba y yo sigo solo.

Hay un puente de cuerda que se mueve con el viento. No miro abajo. Pienso en los nudos: rojo, nueve, nueve, cero.

No sé qué significan. Nunca lo sabemos. Quizás cuentan soldados o quizás papas. Mi abuelo llevó una vez un mensaje del que todavía habla: «El Inca quiere pescado fresco». Llegó fresco.

(Relato inventado. El pescado, según los cronistas, era verdad.)
V ¿Cómo funciona el trabajo de Illari? | por relevos | a caballo | en barco | por cartas || <Los relevos> = stafett. Hver løper tar en kort etappe.
V ¿Por qué repite el mensaje tres veces? | para no olvidarlo | porque no lo entiende | porque está cansado | porque hace viento || Beskjeden ble gitt både med knuter og muntlig.
V ¿Qué sabe Illari sobre el significado de los nudos? | nada seguro | todo | que son soldados | que es una carta de amor || <No sé qué significan.>
V ¿Qué mensaje llevó el abuelo? | uno sobre comida | uno sobre la guerra | uno sobre un puente | uno sobre dinero || Herskeren ville ha fersk fisk.
V ¿Qué tipo de texto es? | un cuento basado en hechos históricos | una entrevista auténtica del siglo XV | una noticia | un texto científico || Forfatteren sier selv at den er oppdiktet.
S Los corredores se paran a hablar. | F || <No paramos. Corremos juntos unos pasos.>

# ¿Quién conquistó a quién?
~ la viruela = koppene · el aliado = den allierte · el asedio = beleiringen · el enemigo = fienden · el lienzo = lerretet
En muchas películas, quinientos españoles con armadura conquistan México. En la realidad, hacía demasiado calor para la armadura y los españoles no estaban solos.

Tenochtitlan cobraba tributos a muchos pueblos. Algunos la odiaban. Cuando Cortés llegó en 1519, los tlaxcaltecas lucharon primero contra él y después con él. En el asedio de 1521, por cada español había decenas de guerreros indígenas.

También llegó un enemigo que nadie veía: la viruela. En 1520 mató a una parte enorme de la población, incluido el nuevo gobernante, Cuitláhuac.

Los tlaxcaltecas contaron su versión en un lienzo pintado. En él aparecen delante, bien grandes, con sus plumas. Los españoles están al lado.

La historia no cambia según quién la cuenta. Cambia lo que se ve.
V ¿Por qué ayudaron algunos pueblos a los españoles? | Eran enemigos de Tenochtitlan. | Querían viajar a España con Cortés. | Cortés era su rey. | No tenían armas. || Byen krevde skatt av dem, og flere hatet den.
V ¿Quién murió de viruela? | Cuitláhuac | Cortés | Colón | nadie importante || Han styrte etter Moctezuma, bare i noen måneder.
V ¿Cómo aparecen los tlaxcaltecas en su propio lienzo? | como protagonistas | detrás y muy pequeños | como prisioneros | no aparecen || <Delante, bien grandes.>
V ¿Qué critica el texto de las películas? | Dan una imagen demasiado simple. | Son demasiado largas. | Usan armas que no existían todavía. | Están en inglés. || De viser noen få spanjoler som vinner alene.
V «Cambia lo que se ve.» ¿Qué significa? | Cada versión muestra una parte distinta. | Todo lo que se cuenta es mentira. | El lienzo ha perdido el color. | Los hechos no importan. || Hendelsene er de samme, men fortelleren velger hva du får se.
S Los españoles eran más que sus aliados indígenas en 1521. | F || <Por cada español había decenas de guerreros indígenas.>

# Mi abuela no es una ruina
~ el telar = vevstolen · el tejido = tekstilen, veven · el guía = guiden · el traje = drakten · el dibujo = mønsteret · como si buscaran = som om de lette etter
Soy kaqchikel, de un pueblo cerca del lago de Atitlán. Cuando digo que soy maya, los turistas miran detrás de mí, como si buscaran una pirámide.

El año pasado trabajé de guía. Un señor me preguntó cuándo habían desaparecido los mayas. Le dije: «Mi abuela, a las cinco, cuando empieza la telenovela. Antes la puede ver en el mercado».

Mi abuela teje. Cada pueblo tiene sus dibujos, y ella lee una blusa como otros leen una dirección: «Esta es de San Antonio. Esta la ha hecho una máquina». Le molesta que algunas marcas copien los dibujos sin pagar ni preguntar.

Yo hablo kaqchikel con ella, español en clase e inglés con los turistas. Estudio Derecho. Las pirámides me gustan, claro. Pero son piedras. Nosotros somos los que cambiamos de móvil.
V ¿Por qué miran los turistas detrás de la persona? | Creen que los mayas son cosa del pasado. | Hay una pirámide muy famosa justo allí. | Buscan a la abuela. | Tienen miedo. || Mange tror at mayaene bare finnes som ruiner.
V ¿Qué sabe leer la abuela en una blusa? | de qué pueblo viene | cuánto cuesta | cuántos años tiene la dueña | el nombre de la dueña || Hver bygd har sitt mønster.
V ¿Qué le molesta? | que copien los dibujos sin permiso | que los turistas hagan fotos | las telenovelas | que su nieta o nieto estudie Derecho || Motemerker bruker mønstre uten å spørre eller betale.
V «Nosotros somos los que cambiamos de móvil.» ¿Qué quiere decir? | que son un pueblo vivo y moderno | que los móviles son caros | que no les interesa su cultura | que las pirámides son feas || Mayaene lever nå, med mobil og studier.
V ¿Cuántas lenguas usa la persona? | tres | dos | una | cuatro || Kaqchikel, spansk og engelsk.
S A la persona no le gustan las pirámides. | F || <Las pirámides me gustan, claro.>

# La papa que esperó dos siglos
~ la papa = poteten · helarse = fryse · pisar = tråkke på · desconfiar = være skeptisk · la nuera = svigerdatteren
En los Andes se cultivan papas desde hace miles de años. Hay más de tres mil variedades: amarillas, moradas, con ojos, sin ojos y una que, según dicen, hace llorar a las nueras porque es imposible de pelar.

Los incas sabían conservarlas. Las dejaban helarse de noche, las pisaban y las secaban al sol. El resultado, el *chuño*, dura años. Parece una piedra y, según algunos, también sabe a piedra.

Cuando la papa llegó a Europa en el siglo XVI, mucha gente desconfiaba: crecía bajo tierra y no salía en la Biblia. Tardó dos siglos en convertirse en comida de todos los días.

Hoy, en Noruega, hay quien la considera un plato tradicional desde siempre. Los abuelos de los incas sonríen.
V ¿Por qué desconfiaban los europeos? | Era una planta extraña para ellos. | Era demasiado cara para la gente normal. | Sabía a piedra. | Venía de China. || Den vokste under jorda og sto ikke i Bibelen.
V ¿Qué es el chuño? | papa seca que dura mucho | una fiesta inca de invierno | una piedra sagrada | una sopa noruega || Frosset om natta, tråkket på og tørket i sola.
V ¿Cuánto tardó la papa en ser comida normal en Europa? | unos doscientos años | unos pocos meses | veinte años | mil años || <Dos siglos.>
V ¿Por qué «sonríen» los abuelos de los incas? | Porque la papa es mucho más antigua que esa tradición. | Porque les gusta la comida noruega. | Porque están contentos con el frío. | Porque nadie come papas. || Poteten er fra Andes. Til Norge kom den først på 1700-tallet.
V ¿Por qué se llama así la papa que «hace llorar a las nueras»? | Porque es muy difícil de pelar. | Porque pica mucho en los ojos. | Porque es venenosa. | Porque es pequeña. || <La nuera> = svigerdattera. Hun måtte skrelle den for å vise at hun dugde, sier historien.
S Los incas secaban las papas al sol. | V || <Las secaban al sol.>`);
const SCI = snakk(`Forklar hvem mayaene var og er, for en som tror de er borte. | Los mayas construyeron ciudades como Tikal y tenían su propia escritura. Muchas ciudades fueron abandonadas, pero el pueblo sigue vivo en Guatemala y México. | Mayaene bygde byer som Tikal og hadde sin egen skrift. Mange byer ble forlatt, men folket lever fortsatt i Guatemala og Mexico. | fortalte om før (indefinido eller imperfecto) ; fortalte om nå (presens) ; brukte pero
Forklar hvorfor Tenochtitlan falt. Nevn minst to årsaker. | La ciudad cayó por varias razones. Los españoles tenían muchos aliados indígenas y, además, la viruela había matado a mucha gente. | Byen falt av flere grunner. Spanjolene hadde mange urfolk som allierte, og i tillegg hadde kopper drept mange. | nevnte minst to årsaker ; brukte además ; unngikk å si at spanjolene vant alene
Forklar hva en <quipu> er. | Un quipu es un conjunto de cuerdas con nudos. Los incas lo usaban para guardar números, por ejemplo cuánta comida había. | En quipu er en samling snorer med knuter. Inkaene brukte den til å lagre tall, for eksempel hvor mye mat det var. | sa hva det er laget av ; sa hva det ble brukt til (usaban) ; ga et eksempel
Fortell hva vi har fått fra Amerika som du bruker hver uke. | Como chocolate casi todos los días y el tomate está en todas mis comidas. Las dos palabras vienen del náhuatl. | Jeg spiser sjokolade nesten hver dag, og tomat er i alle måltidene mine. Begge ordene kommer fra náhuatl. | nevnte minst to ting ; sa hvor de kommer fra`);
const OCI = OV(obank(`Byen ble ødelagt i 1521. | La ciudad fue destruida en 1521. = Destruyeron la ciudad en 1521. = La ciudad se destruyó en 1521. | era/destruido || <Ser> + partisipp: <fue destruida>.
Mayaene hadde sitt eget skriftsystem. | Los mayas tenían su propio sistema de escritura. = Los mayas tenían su propia escritura. = Los mayas tenían un sistema de escritura propio. = Los mayas tenían una escritura propia. | tuvieron/era || Tilstand i fortid: <tenían>.
De snakker fortsatt quechua. | Todavía hablan quechua. = Aún hablan quechua. = Siguen hablando quechua. = Todavía se habla quechua. = Aún se habla quechua. = Hablan quechua todavía. = Hablan todavía quechua. | ya/hablar || <Todavía> = fortsatt. <Seguir> + gerundio går også.
Inkaene bygde veier gjennom fjellene. | Los incas construyeron caminos [por/a través de] las montañas. = Los incas construyeron caminos en las montañas. = Los incas hicieron caminos por las montañas. | construían/desde || Et ferdig verk: <construyeron>.
Mange døde av sykdommer fra Europa. | Muchos murieron de enfermedades de Europa. = Muchos murieron por enfermedades de Europa. = Mucha gente murió de enfermedades de Europa. = Mucha gente murió por enfermedades de Europa. = Muchas personas murieron de enfermedades de Europa. = Muchas personas murieron por enfermedades de Europa. = Muchos murieron de enfermedades que venían de Europa. = Muchos murieron de enfermedades europeas. = Mucha gente murió de enfermedades europeas. = Muchas personas murieron de enfermedades europeas. | mataron/morían || <Morir de> + sykdom.
Ordet «chocolate» kommer fra náhuatl. | La palabra «chocolate» viene del náhuatl. = La palabra «chocolate» procede del náhuatl. = «Chocolate» viene del náhuatl. = «Chocolate» es una palabra que viene del náhuatl. | es/desde || <Venir de> + <el> → <del>.
Vi vet ikke hva alle knutene betyr. | No sabemos qué significan todos los nudos. = No sabemos lo que significan todos los nudos. = No sabemos qué quieren decir todos los nudos. = No sabemos lo que quieren decir todos los nudos. | conocemos/que || <Qué> med aksent i indirekte spørsmål.
Før de kom, bodde det allerede millioner av mennesker der. | Antes de su llegada, ya vivían allí millones de personas. = Antes de que llegaran, ya vivían allí millones de personas. = Antes de que llegaran ya vivían millones de personas allí. = Antes de que llegaran, ya vivían millones de personas allí. = Antes de su llegada ya vivían millones de personas allí. | vivieron/llegar || <Antes de su llegada> = før ankomsten deres. Det er enklere enn <antes de que> + konjunktiv.`));
const ordspor = (r, n) => { const o = ARV.b(r, n); return { ...o, sprak: undefined }; };
const BCI = [bildeopp("es-tenochtitlan", `1-2 X montanas | Están al fondo, y de una sale humo. | De ligger i bakgrunnen, og fra ett av dem kommer det røyk. || Fjellene bak byen: <las montañas>. Her er det to vulkaner.
1-3 X templo | Era el edificio más alto de la ciudad. | Det var den høyeste bygningen i byen. || Tempelet midt i byen: <el templo>.
1-3 X canoa | Un hombre la empuja con un palo largo. | En mann skyver den fram med en lang stang. || Kanoen: <la canoa>. Mye av maten kom til byen på vannet.
2-4 X calzada | Gracias a ella se podía entrar en la ciudad a pie. | Takket være den kunne man gå til fots inn i byen. || Den bygde veien over vannet: <la calzada>.
3-5 X chinampa | Parece una isla pequeña, pero la construyeron para cultivar. | Den ligner en liten øy, men den ble bygd for å dyrke på. || Åkeren i innsjøen: <la chinampa>.
3-5 X lago | Sus aguas rodeaban la ciudad, y hoy casi no quedan. | Vannet i den lå rundt hele byen, og i dag er det nesten ikke noe igjen. || Innsjøen: <el lago>. Den ble tappet, og Mexico by ligger der i dag.
1-3 S La ciudad estaba en una isla. | V || Det er vann på alle kanter: <una isla en medio del lago>.
2-4 S Las casas eran más altas que el templo. | F || Tempelet raget over alt annet. <Más alto que> = høyere enn.
3-5 S Solo se podía llegar a la ciudad en barco. | F || Man kunne også gå på <las calzadas>.
3-5 S En lo alto del templo había dos santuarios. | V || Den blå helligdommen var for regnguden Tláloc, den røde for krigsguden Huitzilopochtli.
1-3 G Byen lå midt i en innsjø. | La ciudad estaba [en medio de|lejos de|encima de] un lago. || <En medio de> = midt i, <lejos de> = langt fra, <encima de> = oppå.
2-4 G Veiene bandt øya sammen med land. | Las calzadas [unían|unía|unen] la isla con la orilla. || Flertall og fortid: <unían>. <Unen> er nåtid, og veiene er borte.
4-5 G De dyrket mais på øyer de hadde bygd selv. | Cultivaban maíz en islas que [habían|han|eran] construido ellos mismos. || Byggingen skjedde før dyrkingen: <habían construido>.
3-5 O Byen lå på en øy. | La ciudad [estaba/quedaba/se encontraba/estaba situada/estaba ubicada] en una isla. | era || Hvor noe var: <estaba>.
4-5 O Tempelet var høyere enn husene. | El templo era más alto que las casas. | como/estaba || Sammenligning: <más … que>. Hvordan noe er: <ser>.
4-5 O Man kunne komme til byen til fots. | Se podía [llegar/ir] a la ciudad [a pie/andando/caminando]. = A la ciudad se podía [llegar/ir] [a pie/andando/caminando]. = Se podía entrar [en/a] la ciudad [a pie/andando/caminando]. | podían/de || <Se podía> = man kunne. Og det heter <a pie>, ikke «de pie».`), bildeopp("es-quipu", `1-2 X nudo | Se hace con la propia cuerda, y hay varios tipos. | Man lager den av selve snora, og det finnes flere slag. || Knuten: <el nudo>. Tre slag er forstørret nederst til høyre.
1-3 X cuerdaprincipal | Es la más gruesa, y de ella cuelgan las demás. | Den er tykkest, og de andre henger i den. || Hovedsnora: <la cuerda principal>.
2-4 X nudo | Según su tipo y su posición, indicaba un número distinto. | Slaget og plassen avgjorde hvilket tall den sto for. || Knuten: <el nudo>. Enerne sto nederst, tierne lenger opp og hundrerne over dem.
3-5 X cuerda | Cuelgan muchas, de varios colores, y el color también daba información. | Det henger mange i flere farger, og fargen fortalte også noe. || Snora: <la cuerda>.
1-3 S Las cuerdas cuelgan de una cuerda más gruesa. | V || Hovedsnora øverst er den tykkeste: <gruesa>.
2-4 S Todas las cuerdas tienen el mismo color. | F || Det er hvite, røde, blå, grønne og brune snorer.
4-5 S Para entender un quipu bastaba con contar las cuerdas. | F || Slaget på knuten, høyden og fargen betydde også noe. Egne fagfolk, <quipucamayocs>, lærte å lese dem.
2-4 G Inkaene brukte knuter for å lagre tall. | Los incas usaban nudos [para|por|de] guardar números. || Hensikt: <para> + infinitiv.
2-4 G Snorene henger i en tykkere snor. | Las cuerdas cuelgan [de|a|con] una cuerda más gruesa. || <Colgar de> = henge i.
4-5 G Den som ikke kunne koden, forsto ingenting. | Quien no [conocía|conoce|conozca] el código no entendía nada. || <Entendía> viser at vi er i fortiden, og det var en tilstand: <conocía>.
3-5 O Hver knute viste et tall. | Cada nudo [indicaba/mostraba/representaba/señalaba/significaba] un número. | indicaban || <Cada> er alltid entall.
4-5 O Snorene har forskjellige farger. | Las cuerdas tienen colores [diferentes/distintos]. = Las cuerdas tienen [diferentes/distintos/varios] colores. = Las cuerdas son de colores [diferentes/distintos]. = Las cuerdas son de [diferentes/distintos/varios] colores. | diferente/están || <Colores> er flertall: <diferentes>.
4-5 O Inkaene pleide å lagre tall med knuter. | Los incas [solían guardar/solían registrar/solían anotar/solían almacenar/guardaban/registraban/anotaban] [números/los números] con nudos. | suelen/por || <Soler> i fortid er alltid <imperfecto>: <solían>.`)];
tema("es11-civilizaciones", "Den spansktalende verden", "Mayaer, mexica og inkaer", "🌽", "Tre høykulturer, erobringen sett fra flere sider, og det som fortsatt lever i språk, mat og veving.", GCI, par2("impuestos = tributos ; construir = edificar"), () => [
  { t: "Mayaene, mexica (aztekerne) og inkaene var tre ulike folk. Årstallene er omtrentlige og gjelder storhetstida: Mayaene fantes både før og etter.", f: tab([["Folk", "Hvor", "Når"], ["<los mayas>", "Guatemala, Yucatán", "250–900"], ["<los mexicas>", "Mexico", "1325–1521"], ["<los incas>", "Andes", "1438–1533"]]) },
  { t: "Mayaene var aldri ett rike. Hver by hadde sin hersker. Karet på bildet ble brukt til kakao.", f: F.kunstverk("mayaskaal", { tittel: true }) },
  { t: "Mexica styrte gjennom allianser og skatt. Nabofolk som var lei av det, kjempet sammen med spanjolene i 1521. Her er vanngudinnen deres, hugget i stein.", f: F.kunstverk("chalchiuhtlicue", { tittel: true }) },
  { t: "Slik kan Tenochtitlan ha sett ut. Det var lite jord på øya, så mexica bygde åkrene ute i vannet, og veiene hadde bruer som kunne tas bort når fienden kom. I dag ligger Mexico by oppå alt sammen.", f: F.bilde("es-tenochtitlan", { navn: true }) },
  { t: "Inkaene holdt sammen et rike langs Andes uten hjul, hest eller alfabet. De hadde over 30 000 km vei, budbringere i stafett og regnskap i knuter. Slike tunikaer bar trolig soldatene.", f: F.kunstverk("inkatunika", { tittel: true }) },
  { t: "En <quipu> er et regneark av snorer. Enerne sto nederst på snora, tierne høyere og hundrerne over dem igjen. Ingen knute betydde null. Slik visste inkaene hvor mye mat som lå på lageret.", f: F.bilde("es-quipu", { navn: true }) },
  { t: "Erobringen hadde mange årsaker samtidig: allierte urfolk, sykdommer uten immunitet, borgerkrig i Inkariket, og stålvåpen og hester. Millioner døde. Noen spanjoler, som Bartolomé de las Casas, protesterte mens det skjedde." },
  { t: "Skriv om folkene i presens også. Over halvannen million snakker náhuatl, millioner snakker quechua og mayaspråk.", f: bordL(GCI, 24, 32) }
], [[TREF.sorter(2, 3), forst(PCI, 0, 12), CIP.par(4), ARVG.sorter(2, 3)], [TREF.sorter(3, 2), av(PCI), CIP.par(4), ordspor, medArk(TCI)], [av(PCI), CIP.b, TREF.hvilke, medArk(TCI), OCI.bygg, ARVG.hvilke], [av(PCI), CIP.a, medArk(TCI), OCI.bygg, OCI.skriv, SCI(true)], [OCI.skriv, av(PCI), medArk(TCI), SCI(true)]], .65, BCI);

/* ==================== Høytider, tro og tradisjon ==================== */
// CIS, september 2026: praktiserende katolikker 15,9 %, ikke praktiserende 38,5 %, ateister 17,1 %, agnostikere 12,2 %, likegyldige 11,3 %, annen religion 3,2 %. UNESCO: Día de Muertos 2008, Fallas 2016, Semana Santa i Guatemala 2022, barriletes gigantes 2024. Pachamama 1. august (Jujuy). Inti Raymi i dagens form siden 24. juni 1944. Guadalupe 12. desember. Colombia: forbud mot tyrefekting fra 2027 (Ley 2385 de 2024).
const GFI = glos(`la tradición # tradisjon # Es una [tradición] muy antigua. # Det er en veldig gammel tradisjon.
la costumbre # skikk|vane # En mi casa tenemos la [costumbre] de cenar tarde. # Hjemme hos oss har vi for vane å spise sent.
la creencia # tro|overbevisning # Respeto todas las [creencias]. # Jeg respekterer all slags tro.
el creyente|la creyente # troende # Mi abuela es [creyente] y mi padre no. # Bestemora mi er troende, og faren min er ikke det.
la procesión # prosesjon # La [procesión] sale a medianoche. # Prosesjonen starter ved midnatt.
la iglesia # kirke # La [iglesia] estaba llena de flores. # Kirken var full av blomster.
la mezquita # moské # La [mezquita] está cerca del mercado. # Moskeen ligger nær markedet.
la misa # messe|gudstjeneste # Van a [misa] solo en Navidad. # De går i messe bare i jula.
la ofrenda # offergave|minnealter # Preparamos la [ofrenda] entre todos. # Vi lager minnealteret sammen.
la vela # stearinlys # Encendieron una [vela] por cada persona. # De tente ett lys for hver person.
la máscara # maske # Lleva una [máscara] de diablo. # Hun har på seg en djevelmaske.
el disfraz # kostyme # Mi [disfraz] pica muchísimo. # Kostymet mitt klør fryktelig.
el desfile # parade|opptog # El [desfile] dura seis horas. # Opptoget varer i seks timer.
los fuegos artificiales # fyrverkeri # El perro odia los [fuegos artificiales]. # Hunden hater fyrverkeri.
la hoguera # bål # Saltan la [hoguera] tres veces. # De hopper over bålet tre ganger.
el villancico # julesang # Este [villancico] no se acaba nunca. # Denne julesangen tar aldri slutt.
las uvas # druer # Hay que comer doce [uvas] a medianoche. # Man skal spise tolv druer ved midnatt.
la boda # bryllup # La [boda] duró hasta el desayuno. # Bryllupet varte til frokost.
el entierro # begravelse # Todo el pueblo fue al [entierro]. # Hele bygda gikk i begravelsen.
el bautizo # dåp # En el [bautizo] lloró más el abuelo. # I dåpen gråt bestefaren mest.
el antepasado|la antepasada # forfar # Recordamos a nuestros [antepasados]. # Vi minnes forfedrene våre.
el significado # betydning # Cada color tiene un [significado]. # Hver farge har en betydning.
el patrimonio # kulturarv # La fiesta es [patrimonio] de la humanidad. # Festen er en del av verdens kulturarv.
laico|laica # ikke-religiøs|sekulær # Fue una ceremonia [laica]. # Det var en ikke-religiøs seremoni.
sagrado|sagrada # hellig # Para ellos la montaña es [sagrada]. # For dem er fjellet hellig.
celebrar # feire # ¿Cómo lo [celebráis] vosotros? # Hvordan feirer dere det?
encender # tenne # Vamos a [encender] las velas. # Vi skal tenne lysene.
rezar # be # Mi tía [reza] en voz baja. # Tanta mi ber med lav stemme.
agradecer # takke for # Quiero [agradecer] vuestra ayuda. # Jeg vil takke for hjelpen deres.
reunirse # samles # La familia se [reúne] una vez al año. # Familien samles én gang i året.
brindar # skåle # Vamos a [brindar] por los novios. # Vi skal skåle for brudeparet.
echar de menos|extrañar # savne # [Echo de menos] a mi abuelo en estas fechas. # Jeg savner bestefar på denne tida.`);
const FIP = PAR(parbank(`Día de Muertos = Mexico: minnealtere med mat, lys og gule blomster 1. og 2. november || UNESCO satte feiringen på lista i 2008.
Inti Raymi = Cusco: inkaenes solfest, gjenskapt hvert år 24. juni || Dagens utgave er fra 1944.
Día de la Pachamama = Andes: mat og drikke gis til jorda 1. august || <Pachamama> er quechua og aymara: Moder Jord.
Semana Santa en Guatemala = fargede tepper av sagflis som prosesjonen går over || Tepper det tok en natt å lage, er borte på noen minutter.
Carnaval de Oruro = Bolivia: dans i djevelmasker i timevis || <La diablada> blander katolsk tro og tradisjoner fra gruvene og Andes.
Carnaval de Barranquilla = Colombia: fire dager med cumbia før fasten || <Quien lo vive es quien lo goza>: Den som opplever det, er den som nyter det.
Virgen de Guadalupe = Mexico by: millioner av pilegrimer 12. desember || I desember 2026 meldte byen om over 12 millioner besøkende på noen få dager.
Las Posadas = Mexico: naboer synger om husly 16.–24. desember || <La posada> = herberget.
Las Fallas = Valencia: figurer av papp og tre brennes 19. mars || Figurene gjør ofte narr av folk med makt.
Noche de San Juan = Spania: bål på stranda natt til 24. juni || Mange hopper over bølgene ved midnatt.
Barriletes gigantes = Guatemala: kjempedrager over kirkegården 1. november || Noen er så store som et hus. UNESCO satte dem på lista i 2024.
Nochevieja = Spania: tolv druer til tolv klokkeslag || Én drue for hver måned.`), { par: "Koble høytiden og det som skjer.", a: "Hvilken høytid er dette?", b: "Hva kjennetegner denne høytiden?" });
const SEN = GR(gruppebank(`alegría | <¡Felices fiestas!> ; <¡Enhorabuena!> ; <¡Feliz cumpleaños!> ; <¡Que vivan los novios!> || Gratulasjoner og gode ønsker.
tristeza | <Te acompaño en el sentimiento.> ; <Lo siento mucho.> ; <Descanse en paz.> ; <Mi más sentido pésame.> || Slik kondolerer man. <El pésame> = kondolansen.`), { sorter: "¿Alegría o tristeza? Sorter det folk sier.", hvilke: "Hva kan du si når det handler om **#**?" }, "Se etter <feliz>, <sentido> og <paz>.", true);
const IBF = ibilde("es-muertos", `foto | Así sabe el abuelo que esta es su casa. | Slik vet bestefar at dette er huset hans. || Bildet av den døde står midt på alteret: <la foto>.
vela | Su luz enseña el camino de vuelta. | Lyset viser veien tilbake. || <La vela> = stearinlyset.
flores | Son naranjas y huelen muy fuerte. | De er oransje og lukter sterkt. || <Las flores de cempasúchil>, fløyelsblomster.
pan | Lo compramos en la panadería, pero no se come hasta el final. | Vi kjøper det i bakeriet, men det spises ikke før til slutt. || <El pan de muerto>, et søtt brød.
papel | Se mueve con el viento, y dicen que así se nota que ya han llegado. | Det beveger seg i vinden, og de sier at man slik merker at de er kommet. || <El papel picado> er tynt papir med utklipte mønstre.
calavera | Es de azúcar y lleva un nombre en la frente. | Den er av sukker og har et navn i panna. || <La calavera> = hodeskallen. Navnet er ofte til en levende venn, som en spøk.`);
const PFI = spm(`v Spørreundersøkelsen CIS viste i september 2026 at 54 prosent i Spania kaller seg katolikker. Hvor mange av alle som ble spurt, sa at de praktiserer? | rundt 16 prosent | rundt 54 prosent | rundt 90 prosent | rundt 2 prosent || 15,9 prosent praktiserende og 38,5 ikke praktiserende. Mange feirer høytidene uten å gå i kirken ellers.
v Omtrent hvor stor del av dem som ble spurt i Spania i 2026, var ateister, agnostikere eller likegyldige til religion? | fire av ti | én av hundre | ni av ti | én av ti || 17,1 + 12,2 + 11,3 = 40,6 prosent (CIS).
v Hva sier den spanske grunnloven om religion? | Staten har ingen egen religion | Alle må være katolikker | Kongen velger religion for folket | Religion er forbudt || Artikkel 16. Staten samarbeider med den katolske kirken og andre trossamfunn.
v Hvorfor har noen familier i Mexico et bilde av hunden på minnealteret? | Fordi de minnes dyrene sine også | Fordi hunden vil spise brødet | Fordi loven krever det | Fordi prester har hund || Mange setter av 27. oktober til dyrene. Det er en ny skikk.
v Hva er en <quinceañera>? | feiringen av ei jente som fyller femten | en messe som varer i femten timer | en gruppe på femten dansere | et bryllup || Ordet brukes både om jenta og om festen.
v Hva er <el amigo invisible>? | en gavelek der du trekker navn | en skytsengel | en film om spøkelser | en som ikke kommer på festen || Det samme som «hemmelig venn» eller nissevenn.
v Hvorfor er tyrefekting et vanskelig tema? | Noen ser kunst og tradisjon, andre ser dyreplageri | Ingen vet hvordan det foregår | Det finnes bare i gamle bøker | Alle er enige || Katalonia og Kanariøyene har ikke lenger tyrefekting. Colombia forbyr den fra 2027.
v Hva er riktig om San Fermín i Pamplona? | Folk blir skadet hvert år, og noen har mistet livet | Det er helt trygt | Det er en løpskonkurranse med premie | Festen ble lagt ned i 1924 || Okseløpet er åtte morgener i juli. Festen har også musikk, barneopptog og fyrverkeri, og mange kommer bare for det.
v <El Ratoncito Pérez> kommer om natta i Spania og mange andre land. Hva henter han? | tenner under puta | ost på kjøkkenet | sko ved døra | ønskelister til kongene || Tannfeen er ei mus. I Madrid har han til og med en minneplate.
V «Te acompaño en el sentimiento.» ¿Cuándo se dice? | en un entierro | en una boda | en un cumpleaños | en Nochevieja || Det betyr «jeg kondolerer».
V Es 6 de enero en Zaragoza. ¿Qué desayuna mucha gente? | roscón de Reyes | pan de muerto | doce uvas | tamales de maíz || Inne i kaka ligger det en liten figur og en bønne. Den som får bønnen, betaler for kaka, sier skikken.
V «Mi tía es atea, pero lleva la Virgen en la procesión.» ¿Cómo se explica? | La fiesta también une al barrio. | Está obligada por la ley. | No sabe qué es una procesión. | Le gusta caminar sola. || Høytider er ofte fellesskap og identitet like mye som tro.
V ¿Qué pregunta es más respetuosa? | ¿Qué significa esta fiesta para ti? | ¿Por qué hacéis cosas tan raras? | ¿De verdad crees en eso? | ¿Cuándo termina esto? || Spør om betydningen for den du snakker med.
V En una boda gritan «¡Que se besen!». ¿Qué piden? | un beso de los novios | una canción | más comida | silencio || <Que> + konjunktiv: La dem kysse!
V «Cumplo años, pero lo celebro el sábado.» ¿Qué quiere decir? | que la fiesta es otro día | que cumple años el sábado | que no quiere fiesta | que tiene dos cumpleaños || <Cumplir años> = ha bursdag. <Celebrar> = feire.
V ¿Qué significa «hacer puente»? | tener libre también el día entre dos fiestas | construir un puente el fin de semana con amigos | trabajar en Navidad | cruzar un río || Er torsdag helligdag, tar mange fri på fredag også.
V Un musulmán de Granada dice: «En ramadán ceno con mis vecinos». ¿Qué come durante el día? | nada | solo fruta | tres comidas | lo mismo que siempre || Under ramadan faster de som deltar, fra daggry til solnedgang. Mange muslimer bor i Spania i dag.
P Koble ønsket og anledningen. | ¡Feliz Año! = 1 de enero / ¡Que aproveche! = antes de comer / ¡Que te mejores! = a un enfermo / ¡Enhorabuena! = una buena noticia || To av dem bruker <que> + konjunktiv: <aproveche, te mejores>.
C ¿Religiosa o no religiosa? Piensa en el origen de cada fiesta. | religiosa: la misa del gallo ; el Corpus Christi ; el ramadán / no religiosa: la Tomatina ; el Día del Trabajador || <La misa del gallo> er midnattsmessen julaften. <El gallo> = hanen.
R Sett nyttårsaften i Spania i rekkefølge. | La familia cena junta. / Todos miran el reloj en la tele. / Suenan las doce campanadas. / Cada uno intenta comer doce uvas. / Se brinda y se besa a todo el mundo. || <Las campanadas> = klokkeslagene, tre sekunder mellom hvert.
R Sett året i rekkefølge. Begynn i januar. | Reyes / Semana Santa / San Juan / Día de Muertos / Nochebuena || 6. januar, mars/april, 24. juni, 1.–2. november og 24. desember.
F ¿Qué hay en una ofrenda del Día de Muertos? | fotos de la familia ; la comida favorita del muerto ; velas | un árbol de Navidad ; huevos de chocolate || Maten er den som den døde likte best.
G Ønsk noe godt. | ¡Que lo [paséis|pasáis|pasar] bien y que los Reyes os [traigan|traen|traer] muchas cosas! || <Que> + konjunktiv i ønsker.
G Fortell om barndommen. | De pequeño siempre [ponía|puse|pongo] los zapatos en la ventana, pero un año los Reyes me [dejaron|dejaban|dejan] carbón. || Vane: <ponía>. Den ene gangen: <dejaron>. Kullet er av sukker.
G Hva folk pleier å gjøre. | En mi familia [solemos|solimos|suele] cenar tarde y [nos reunimos|se reúnen|reunirnos] en casa de mi abuela. || <Soler> + infinitiv = pleie å.
G Si hva du mener. | No creo que esta fiesta [sea|es|será] solo para creyentes, pero entiendo que para algunos [es|sea|ser] sagrada. || <No creo que> + konjunktiv. <Entiendo que> + indikativ.
S En el Día de Muertos las familias mexicanas solo lloran. | F || Det er også mat, musikk og morsomme historier om dem man savner.
S Inti Raymi se ha celebrado todos los años sin parar desde los incas. | F || Spanjolene forbød festen på 1500-tallet. Dagens utgave begynte i 1944.
S En España los regalos de los Reyes llegan en enero. | V || Natt til 6. januar. Mange barn får også gaver julaften.
M Trykk på setningen som er en **meining**, ikke et faktum. | La fiesta empieza el 15 de marzo. / Queman las figuras por la noche. / Es la fiesta más bonita de España. / Viene gente de otros países. | 2 || <Más bonita> kan ikke måles.
T Skriv ønsket på spansk: «God bedring!» (til en venn) | ¡Que te mejores! / Que te mejores. / ¡Que te recuperes pronto! / ¡Que te mejores pronto! / ¡Mejórate! / ¡Recupérate pronto! || <Que> + konjunktiv av <mejorarse>.
T Skriv ønsket på spansk: «Kos dere på festen!» (Spania, til venner) | ¡Que lo paséis bien en la fiesta! / ¡Pasadlo bien en la fiesta! / ¡Que disfrutéis de la fiesta! / ¡Disfrutad de la fiesta! / ¡Que os divirtáis en la fiesta! / ¡Divertíos en la fiesta! || <Pasarlo bien> = ha det gøy.`.replace("**meining**", "**mening**"));
const TFI = tekster(`# La silla de mi abuelo
~ la ofrenda = minnealteret · el mole = saus med chili og kakao · la baraja = kortstokken · hacer trampas = jukse · a propósito = med vilje
Cada uno de noviembre mi abuela Carmen cocina para diez. Somos seis.

Ponemos la ofrenda en el salón: las fotos, las velas, las flores y el mole que le gustaba a mi abuelo. Al lado, una baraja vieja. Mi abuelo hacía trampas. Todos lo sabíamos y él sabía que lo sabíamos.

El año pasado vino Jonas, un amigo noruego. Preguntó, en voz baja, si podía reírse. Mi abuela lo miró muy seria y le contó la vez que mi abuelo perdió a propósito contra un niño de cinco años y luego no durmió en toda la noche. Jonas se rio. Ella también. Luego lloró un poco, y luego sirvió más mole.

«¿Tú crees que viene de verdad?», le pregunté cuando se fueron todos.

«No lo sé, Mateo», dijo. «Pero falta una carta de la baraja».
V ¿Por qué hay una baraja en la ofrenda? | Porque al abuelo le gustaba jugar. | Porque van a jugar todos después. | Porque es de Jonas. | Porque trae suerte. || Man legger ting den døde var glad i, på alteret.
V ¿Por qué pregunta Jonas si puede reírse? | Porque no sabe qué es correcto en esa situación. | Porque nadie habla. | Porque le duele el estómago. | Porque no entiende español. || Han kjenner ikke skikken og vil ikke gjøre noe galt.
V ¿Qué sentimientos aparecen esa noche? | alegría y tristeza a la vez | solo tristeza | miedo y vergüenza | aburrimiento || Bestemoren ler, gråter litt og serverer mer mat.
V ¿Qué quiere decir la última frase? | Que quizás el abuelo ha vuelto a hacer trampas. | Que Jonas ha robado una carta. | Que hay que comprar otra baraja. | Que la abuela ha perdido la carta. || Hun svarer med en spøk: Et kort er borte, akkurat som når han jukset.
V ¿Por qué perdió el abuelo contra el niño? | porque quiso | porque jugaba mal | porque estaba dormido | porque el niño hizo trampas || <A propósito> = med vilje.
S La abuela está segura de que el abuelo viene. | F || <No lo sé, Mateo.>

# Una alfombra que dura diez minutos
~ la alfombra = teppet · el serrín = sagflisen · para que no se vaya = så den ikke forsvinner · la procesión = prosesjonen · el dibujo = mønsteret · de rodillas = på kne
En Antigua Guatemala, la noche del Jueves Santo casi nadie duerme. Las familias están en la calle, de rodillas, con bolsas de serrín de colores.

«Empezamos a las nueve», explica Dulce, de dieciséis años. «Mi tío hace el dibujo, mis primas ponen el color y yo echo agua para que no se vaya con el viento. Mi abuelo manda».

A las siete de la mañana la alfombra está terminada: doce metros, pájaros, flores y una fruta que iba a ser una estrella.

A las siete y diez pasa la procesión. Cien personas caminan sobre los pájaros. Cuando termina, detrás viene un camión con escobas.

¿No le da pena? «El primer año lloré», dice Dulce. «Ahora creo que esa es la idea. Lo bonito no es tenerla, es hacerla».
V ¿De qué está hecha la alfombra? | de serrín de colores | de flores y pan | de lana | de papel || <El serrín> = sagflisen, farget.
V ¿Qué pasa con la alfombra al final? | Desaparece bajo los pies de la gente. | La venden a un museo. | La guardan en casa del abuelo para el año siguiente. | Gana un premio. || Prosesjonen går over den, og så kommer feiebilen.
V ¿Para qué echa agua Dulce? | para que no se mueva el serrín | para limpiar la calle | para los pájaros | porque hace calor || <Para que no se vaya con el viento.>
V «Una fruta que iba a ser una estrella.» ¿Qué pasó? | El dibujo no salió como querían. | Alguien se comió la fruta. | El abuelo cambió de idea. | Pasó un camión. || <Iba a ser> = skulle bli. Noe gikk galt underveis.
V ¿Qué ha aprendido Dulce? | Que importa más hacer algo que guardarlo. | Que hay que empezar más temprano. | Que no le gusta la Semana Santa. | Que su abuelo dibuja muy bien. || <Lo bonito no es tenerla, es hacerla.>
S La familia trabaja toda la noche. | V || Fra ni om kvelden til sju om morgenen.

# Yo no creo, pero voy
~ la encuesta = undersøkelsen · rezar = be (til Gud) · practicante = praktiserende · el paso = båren med figurer · el incienso = røkelsen
En una encuesta del CIS de septiembre de 2026, el 54 % de los españoles dijo ser católico, pero solo el 16 %, practicante. Hablamos con tres personas de Sevilla.

**Curro, 52 años:** «No voy a misa desde mi boda. Pero llevo el paso desde los dieciocho. Pesa muchísimo y vamos cuarenta debajo. Ahí abajo nadie te pregunta en qué crees».

**Samira, 19:** «Soy musulmana. Ayudo en la bocadillería de mi madre y en Semana Santa vendemos quinientos bocadillos al día. El incienso me encanta. Las sillas en medio de la acera, no».

**Pilar, 70:** «Yo sí creo, y rezo. Me molesta un poco que haya gente que solo venga a hacer fotos. Pero luego veo a mi nieto, que solo viene a hacer fotos, y se me pasa».
V ¿Por qué lleva Curro el paso? | por el grupo y la tradición | porque es muy creyente | porque le pagan | porque quiere perder peso || «Der nede spør ingen hva du tror på.» Fellesskapet er viktigst.
V ¿Qué piensa Samira de la Semana Santa? | Tiene cosas buenas y cosas molestas. | No quiere que exista. | Es su fiesta favorita. | Solo le interesa la religión. || Hun liker røkelsen og salget, men ikke stolene på fortauet.
V ¿Qué le molesta a Pilar? | que algunos solo vengan a hacer fotos | que su nieto no la visite nunca en Semana Santa | que haya bocadillos | que la gente rece || <Me molesta que> + konjunktiv: <venga>.
V ¿Qué muestran los números de la encuesta? | Mucha gente se siente católica sin practicar. | Casi nadie es católico. | Todos van a misa. | Los jóvenes rezan más que los mayores. || 54 prosent mot 16 prosent.
V ¿Cuál de los tres es practicante? | Pilar | Curro | Samira | No se dice de ninguno || <Yo sí creo, y rezo.> Samira sier at hun er muslim, men ikke om hun praktiserer.
S Samira es católica. | F || <Soy musulmana.>

# Instrucciones para alimentar la tierra
~ el pozo = hullet · sembrar = så, plante · la hoja = bladet · tapar = dekke til · como si hubiera preguntado = som om jeg hadde spurt
En el noroeste de Argentina, en Bolivia y en Perú, el uno de agosto se le da de comer a la tierra. Así lo hace la familia de mi amiga Nayra, cerca de Humahuaca.

Primero abren un pozo. Después, de dos en dos y de rodillas, ponen comida dentro: maíz, sopa, hojas de coca, un poco de vino. Con las dos manos, siempre. Nadie tiene prisa. Cada uno da las gracias en voz baja, o pide perdón. Al final tapan el pozo con piedras.

«¿Por qué en agosto?», pregunté. «Porque es cuando la tierra tiene más hambre», dijo su madre. Es el final del invierno seco; pronto habrá que sembrar.

Nayra estudia Ingeniería. Le pregunté si cree en la Pachamama. Me miró como si hubiera preguntado si creía en el desayuno.
V ¿Qué hacen el uno de agosto? | Ofrecen comida a la tierra. | Plantan árboles. | Celebran una boda. | Buscan oro en un pozo. || De gir mat til Moder Jord, <la Pachamama>.
V ¿Cómo ponen la comida? | de dos en dos y con las dos manos | uno por uno y corriendo | solo los mayores | con una máquina || <De dos en dos, de rodillas, con las dos manos.>
V ¿Por qué es en agosto? | Porque empieza pronto la siembra. | Porque es verano y hace calor. | Porque hay vacaciones. | Porque llueve mucho. || På den sørlige halvkula er august slutten på vinteren. <Sembrar> = så.
V ¿Qué significa la reacción de Nayra? | Que para ella es algo natural. | Que no le gusta la pregunta. | Que no cree en nada. | Que tiene hambre. || Å spørre om hun «tror på frokosten» viser hvor selvsagt det er.
V ¿Qué hacen al final? | Cubren el pozo. | Se comen todo. | Encienden fuegos artificiales. | Echan agua. || <Tapan el pozo con piedras.>
S Nayra ha dejado la tradición porque estudia Ingeniería. | F || Utdanning og tradisjon går fint sammen for henne.`);
const SFI = samtaler(`@ Du er i Mexico 1. november. En nabo viser deg minnealteret.
Vecina: Este era mi papá.
Tú: …
= Parece simpático. ¿Cómo era? | Pues ahora está muerto. | ¿Me da usted el pan? Tengo hambre. || Spør om personen. Det er det alteret er til for. Brødet kan vente.
@ Julaften i Sevilla. Klokka er halv elleve, og middagen er ikke begynt.
Lucía: ¿Tienes hambre?
Tú: …
= Un poco. En mi casa a esta hora ya estamos durmiendo. | No, ya he cenado en un restaurante solo. | La cena de ayer estuvo muy buena. || Å fortelle hvordan det er hjemme, er en fin måte å svare på.
@ En klassekamerat faster i ramadan. Dere står i lunsjkø.
Amina: Yo hoy no como nada, pero te acompaño.
Tú: …
= Gracias. ¿Prefieres que vayamos a otro sitio? | Pues come, que nadie te mira. | ¿Ni agua? Yo me moriría, qué horror. || Spør hva hun vil. Ikke press, og ikke gjør det til et drama.
@ Naboen har mistet moren sin.
Vecino: El entierro es mañana a las doce.
Tú: …
= Lo siento mucho. Allí estaré. | ¡Enhorabuena! | ¿A las doce? Qué tarde. || <Lo siento mucho> er alltid riktig. <Enhorabuena> = gratulerer.
@ Thiago får rare blikk fordi han tar inn jula i kortbukse.
Jonas: ¿Navidad en pantalón corto? No lo entiendo.
Thiago: …
= Acá es verano, loco. Hace treinta y cinco grados. | Es que perdí los otros. | Navidad es en julio. || Den sørlige halvkula. <Loco> er en vennlig tiltaleform i Argentina, og <acá> = her.
@ Noen vil at du skal hoppe over San Juan-bålet.
Chica: ¡Venga, salta! ¡Trae suerte!
Tú: …
= Prefiero tener suerte desde aquí. | Ya salté ayer en clase de Inglés. | El fuego está frío. || Et vennlig nei med humor.`);
const FFI = snakk(`Fortell om en høytid hjemme hos deg. | En mi casa celebramos la Navidad con mis abuelos. Solemos comer costillas de cordero y mi tío siempre se duerme antes del postre. | Hjemme hos oss feirer vi jul med besteforeldrene mine. Vi pleier å spise pinnekjøtt, og onkelen min sovner alltid før desserten. | sa hvem som er med ; brukte solemos eller siempre ; ga én morsom eller konkret detalj
Forklar 17. mai for en fra Peru. | Es el día de la Constitución de Noruega. Los niños desfilan con banderas, la gente lleva trajes tradicionales y se come mucho helado. | Det er Norges grunnlovsdag. Barna går i tog med flagg, folk har på seg bunad, og man spiser mye is. | sa hva dagen markerer ; nevnte minst to skikker ; brukte se + verb eller la gente
Fortell hva <el Día de Muertos> er, uten å si at det er «meksikansk halloween». | En el Día de Muertos las familias recuerdan a las personas que han muerto. Ponen fotos, velas y comida en una ofrenda y cuentan historias. | På de dødes dag minnes familiene dem som er døde. De setter bilder, lys og mat på et alter og forteller historier. | sa hvem man minnes ; nevnte minst to ting på alteret ; sa noe om stemningen
Fortell om en skikk familien din har funnet på selv. | El primer día de nieve cenamos tortitas, aunque sea martes. Nadie sabe quién lo inventó, pero es sagrado. | Den første dagen med snø spiser vi pannekaker til middag, selv om det er tirsdag. Ingen vet hvem som fant på det, men det er hellig. | sa når dere gjør det ; sa hva dere gjør ; sa hva det betyr for deg
Si hva du mener om tradisjoner som skader dyr. | Entiendo que es una tradición antigua, pero no me parece bien que los animales sufran. Creo que una fiesta puede cambiar. | Jeg forstår at det er en gammel tradisjon, men jeg synes ikke det er greit at dyrene lider. Jeg tror en fest kan endre seg. | viste at du forstår begge sider ; brukte no me parece bien que + konjunktiv eller creo que`);
const OFI = OV(obank(`God jul! | ¡Feliz Navidad! = ¡Felices fiestas! = ¡Felices Navidades! | buena/bien || <Feliz> i entall, <felices> i flertall.
Vi pleier å spise sammen julaften. | Solemos cenar [juntos/juntas] en Nochebuena. = En Nochebuena solemos cenar [juntos/juntas]. = Normalmente cenamos juntos en Nochebuena. = Solemos comer juntos en Nochebuena. = Solemos cenar [juntos/juntas] la noche del 24. | cenamos/soler || <Soler> + infinitiv = pleie å.
Hver farge har en betydning. | Cada color tiene un significado. | todos/una || <Cada> + entall.
Jeg er ikke troende, men jeg liker tradisjonen. | No soy creyente, pero me gusta la tradición. = No soy religioso, pero me gusta la tradición. = No soy religiosa, pero me gusta la tradición. | estoy/gusto || <Ser creyente>.
Måtte alt gå bra! | ¡Que todo vaya bien! = ¡Que todo salga bien! = ¡Que vaya todo bien! = ¡Que salga todo bien! = ¡Ojalá todo vaya bien! = ¡Ojalá todo salga bien! = ¡Ojalá vaya todo bien! = ¡Espero que todo vaya bien! | va/ir || Ønske: <que> eller <ojalá> + konjunktiv.
Bestemora mi tente et lys for hver av dem. | Mi abuela encendió una vela por cada uno (de ellos). = Mi abuela encendió una vela para cada uno (de ellos). = Mi abuela encendía una vela por cada uno (de ellos). = Mi abuela encendió una vela por cada una (de ellas). | encendió un/todos || <Encender>, her i indefinido: <encendió>.
Hva betyr denne festen for deg? | ¿Qué significa esta fiesta para ti? = ¿Qué significa para ti esta fiesta? = ¿Qué significa esta fiesta para usted? = ¿Qué significa esta celebración para ti? | cuál/tú || <Para ti>, ikke <para tú>.
Barna satte skoene sine ved døra. | Los niños pusieron los zapatos [en/junto a/al lado de] la puerta. = Los niños pusieron sus zapatos [en/junto a/al lado de] la puerta. = Los niños dejaron los zapatos [en/junto a/al lado de] la puerta. = Los niños dejaron sus zapatos [en/junto a/al lado de] la puerta. | ponieron/el || Uregelmessig: <poner> → <pusieron>.`));
tema("es11-fiestas", "Den spansktalende verden", "Høytider og tro", "🕯️", "Dødens dag, påsketepper av sagflis og mat til jorda: hva folk gjør, og hva det betyr for dem.", GFI, par2("costumbre = tradición ; tradición = costumbre ; disfraz = traje ; antepasados = ancestros ; encender = prender"), () => [
  { t: "En høytid kan være tro, familie, identitet eller bare en fridag. Ofte er den alt på én gang. Derfor er det beste spørsmålet: <¿Qué significa esta fiesta para ti?>" },
  { t: "På <el Día de Muertos> får de døde besøke familien. Alteret heter <la ofrenda>.", f: F.bilde("es-muertos", { navn: true }) },
  { t: "Mange fester blander det som var der før, og det som kom med kirken:", f: tab([["Fest", "Hvor", "Når"], ["<Inti Raymi>", "Cusco", "24. juni"], ["<Día de la Pachamama>", "Andes", "1. august"], ["<Carnaval de Oruro>", "Bolivia", "februar eller mars"], ["<Virgen de Guadalupe>", "Mexico", "12. desember"]]) },
  { t: "I en undersøkelse fra CIS i 2026 kalte 54 prosent i Spania seg katolikker, men bare 16 prosent praktiserte. Rundt 40 prosent var ateister, agnostikere eller likegyldige. Landet har også mange muslimer og protestanter." },
  { t: "Gode ønsker lages med <que> + konjunktiv:", f: tab([["Når", "Spansk"], ["før maten", "<¡Que aproveche!>"], ["til en syk", "<¡Que te mejores!>"], ["før festen", "<¡Que lo pases bien!>"], ["i en begravelse", "<Lo siento mucho.>"]]) },
  { t: "Noen tradisjoner er omstridt, særlig de med dyr. Tyrefekting er borte fra Kanariøyene og Katalonia, og Colombia forbyr den fra 2027. Andre steder har den fortsatt mange tilhengere." }
], [[FIP.par(4), forst(PFI, 0, 12), SEN.sorter(3, 2), IBF, replikk(SFI)], [av(PFI), FIP.b, IBF, medArk(TFI), replikk(SFI), SEN.hvilke], [av(PFI), FIP.a, medArk(TFI), OFI.bygg, replikk(SFI), FFI(false)], [av(PFI), medArk(TFI), OFI.bygg, OFI.skriv, FFI(true)], [OFI.skriv, av(PFI), medArk(TFI), FFI(true)]], .65);
}
