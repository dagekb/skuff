/* Skolen: spansk, VG2. Noveller, film og kunst. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-12.js. */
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
const FY = (q, tekst, losning, mer) => ({ type: "fyll", sp: q, tekst, losning, ...ES, ...mer });
const RE = (q, svar, losning, mer) => ({ type: "rekke", sp: q, svar, losning, ...mer });
const PA = (q, par, losning, mer) => ({ type: "par", sp: q, par, losning, ...mer });
const SO = (q, kurver, ting, losning, mer) => ({ type: "sorter", sp: q, kurver, ting, losning, ...mer });
const hor = (s, tekst) => ({ lyd: `<${s}>`, lydtekst: tekst || `<${s}>` });                     // «Hør»-knapp, og teksten for enheter uten stemme

/* ---------- Setninger som kan sies på flere måter ----------
   (Yo) = kan være med eller ikke, [a/b] = begge er riktige, « = » mellom to hele setninger. Tidsuttrykk kan stå først eller sist. */
const utvid = s => { const m = /\(([^()]*)\)|\[([^\[\]]*)\]/.exec(s); if (!m) return [s.replace(/\s+/g, " ").replace(/ ([.,?!])/g, "$1").replace(/([¿¡]) /g, "$1").trim().replace(/^([¿¡]*)(\p{L})/u, (m, a, b) => a + b.toUpperCase())]; return (m[2] !== undefined ? m[2].split("/") : ["", m[1]]).flatMap(x => utvid(s.slice(0, m.index) + x + s.slice(m.index + m[0].length))); };
const DAG = "lunes|martes|miércoles|jueves|viernes|sábado|domingo", TIDSL = `(?:ayer|anoche|anteayer|hoy(?! en)|mañana|esta (?:mañana|tarde|noche|semana)|este (?:año|mes|fin de semana|verano)|el (?:año|mes|fin de semana|verano|invierno|${DAG})(?: pasado| próximo)?|(?:la semana|el mes|el año) que viene|la semana pasada|los (?:${DAG}|sábados|domingos|fines de semana)|en (?:verano|invierno|20\\d\\d|19\\d\\d)|de (?:pequeñ[oa]|niñ[oa])|(?<!desde )hace [a-záéíóú]+ (?:años?|días?|mes(?:es)?|semanas?|horas?)|todos los (?:días|veranos|años|sábados|domingos)|normalmente|a veces|por la (?:mañana|tarde|noche)|después(?! de)|luego|desde hace (?:siglos|[a-záéíóú]+ (?:años|meses))|desde la muerte de Franco|(?:es[ea]|aquel|aquella) (?:año|día|noche|tarde)|durante (?:veinticuatro horas|tres meses)|en los últimos veinte años|en (?:abril|junio|julio|octubre|diciembre)|de noche|la noche de Año Nuevo|en (?:la escuela|la empresa|la costa|casa|estas montañas|Nueva York)|a la izquierda)`;
const T1 = new RegExp(`^(${TIDSL}),? (.+)$`, "i"), T2 = new RegExp(`^(.+?),? (${TIDSL})$`, "i"), ordrens = s => s.replace(/[¿?¡!.,;:«»"]/g, "").replace(/\s+/g, " ").trim();
const flytt = s => { if (/[¿?]| (pero|cuando|porque|aunque|si|que|y|mientras) /i.test(s)) return [s]; const t = ordrens(s), a = T1.exec(t), b = / (a|con|de|en|hasta|para|por)$/i.test((T2.exec(t) || ["", ""])[1]) ? null : T2.exec(t); return [s, ...(a ? [snu(a[2], a[1])] : []), ...(b ? [snu(b[2], b[1])] : [])]; };
const snu = (a, b) => { const l = EGNE.test(b.split(" ")[0]) ? b : b[0].toLowerCase() + b.slice(1); return a[0].toUpperCase() + a.slice(1) + " " + l; };
const kjonn = s => /[ai]dos\b/i.test(s) || !/\b(nosotros|vosotros|ellos)\b/i.test(s) ? [s] : [s, s.replace(/\b([NnVv]osotr|[Ee]ll)os\b/g, "$1as")];   // jenter sier nosotras
const alle = s => [...new Set(del(s, " = ").flatMap(utvid).flatMap(kjonn).flatMap(flytt))];
const EGNE = /^(Lucía|Mateo|Camila|Thiago|Jonas|Amina|Hugo|Andrés|Carmen|Churro|Taco|Ana|Pablo|Marta|Diego|Elena|Sara|Juan|María|Daniel|Laura|Sevilla|Madrid|Barcelona|Oslo|Bogotá|Bergen|México|España|Noruega|Colombia|Argentina|Perú|Chile|Cuba|Granada|Valencia|Buenos|Franco|Batista|Castro|Pinochet|Zapata|Villa|Allende|Picasso|Goya|Gaudí|Frida|Colón|Europa|América|Internet|Navidad)$/;
const brikker = s => ordrens(s).split(" ").map((w, i) => i || EGNE.test(w) ? w : w[0].toLowerCase() + w.slice(1));
// Bygg av brikker: uten stor bokstav og tegn, så alle riktige rekkefølger godtas
const BY = (q, rette, ekstra, losning, mer) => { const svar = brikker(rette[0]), har = [...svar, ...ekstra].map(w => w.toLowerCase()), kan = a => { const b = har.slice(); return a.every(w => { const i = b.indexOf(w.toLowerCase()); return i >= 0 && b.splice(i, 1); }); }; const ogsaa = [...new Set(rette.slice(1).map(brikker).filter(kan).map(a => a.map(w => [...svar, ...ekstra].find(x => x.toLowerCase() === w.toLowerCase())).join(" ")))].filter(x => x !== svar.join(" ")); return { type: "bygg", sp: q, svar, ekstra, skille: " ", ...(ogsaa.length ? { ogsaa } : {}), losning, ...ES, ...mer }; };

/* ---------- Setningsbank ----------  «Ayer [fui|voy|iba] al cine. | norsk | regel | (infinitiv eller tips) | annet riktig / annet riktig | hele setningen i en annen rekkefølge». Første i klammen er riktig.
   Fjerde felt må være med når eleven kan skrive formen selv. */
const hel = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), feilene = s => /\[([^\]]+)\]/.exec(s)[1].split("|").slice(1), medFeil = (s, f) => f === "–" ? s.replace(/\[[^\]]+\] ?/, "").replace(/^(¿?¡?)(.)/, (m, a, b) => a + b.toUpperCase()) : s.replace(/\[[^\]]+\]/, f), rett1 = s => /\[([^|\]]+)/.exec(s)[1];
const bank = (tekst, regler, hint) => L(tekst).map(x => { const [s, nb, k, cue = "", alt = "", og = ""] = del(x); if (!regler[k]) throw new Error("Mangler regel " + k + " for: " + s); if (!/\[/.test(s)) throw new Error("Mangler hull: " + s); return { s, nb, regel: regler[k], k, cue, og: og ? og.split(" / ") : [], alt: [...(alt ? alt.split("/").map(y => y.trim()) : []), ...(/konj|subj|hubiera/i.test(regler[k]) && /^\S+[aeáé]ra(n|s|mos)?(?=\s|$)/.test(rett1(s)) ? [rett1(s).replace(/ra((?:n|s|mos)?)(?=\s|$)/, "se$1")] : [])], hint: hint || "Les hele setningen, og se etter ordene som bestemmer formen." }; });
const vis = x => [{ t: `<${hel(x.s)}> (${x.nb})` }, { t: x.regel }];
// «Cuando …, …» kan også settes sammen med leddsetningen sist. Andre rekkefølger står i sjette felt i banken (og)
const omvendt = s => { const m = /^((?:Cuando|Si|Aunque|Por mucho que|Antes de que|De haber) [^,]+), ([^,¿?]+)\.$/.exec(s); return m ? [snu(m[2], m[1])] : []; };
const B = {   // lager oppgaver av en setningsbank l
  fyll: l => (r, n) => { const x = r.av(vindu(l, n)); return FY(`${sp("fyll", n)} «${x.nb}»`, x.s, vis(x), { hint: hj("fyll", n, x.hint), hvis: Object.fromEntries(feilene(x.s).map(f => [f, x.regel])) }); },
  fylle: (l, k = 2) => (r, n) => { const v = r.trekk(vindu(l, n), k); return FY(`${sp("fylle", n)}\n${v.map(x => `«${x.nb}»`).join("\n")}`, v.map(x => x.s).join("\n"), v.map(x => ({ t: `<${hel(x.s)}> ${x.regel}` })), { hint: hj("fylle", n, v[0].hint) }); },
  velg: l => (r, n) => { const x = r.av(vindu(l, n)); return V(`${sp("velg", n)} «${x.nb}»`, hel(x.s), feilene(x.s).map(f => medFeil(x.s, f)), vis(x), { ...ES, hint: hj("velg", n, x.hint) }); },
  rett: l => (r, n) => { const x = r.av(vindu(l, n)), f = r.av(feilene(x.s)); return TE(`${sp("rett", n)} «${x.nb}»`, [hel(x.s), ...x.alt.map(a => medFeil(x.s, a))], [{ t: `Feilen er <${f}>. Her skal det stå <${rett1(x.s)}>.` }, ...vis(x)], { ...ES, start: medFeil(x.s, f), hint: hj("rett", n, x.hint) }); },
  finn: l0 => { const ett = s => feilene(s).filter(f => /^[^ –]+$/.test(f)), l = l0.filter(x => /^[^ –]+$/.test(rett1(x.s)) && ett(x.s).length); return (r, n) => { const x = r.av(vindu(l, n, 8)), f = r.av(ett(x.s)); return { type: "merk", sp: `${sp("finn", n)} «${x.nb}»`, tekst: medFeil(x.s, `[${f}]`), ...ES, hint: hj("finn", n, x.hint), losning: [{ t: `Feilen er <${f}>. Her skal det stå <${rett1(x.s)}>.` }, ...vis(x)] }; }; },
  rask: l => (r, n) => { const x = r.av(vindu(l, n)); return { q: `<${medFeil(x.s, "___")}> (${x.nb})`, svar: rett1(x.s), feil: feilene(x.s) }; },
  flere: l => (r, n) => { const v = r.trekk(vindu(l, n), n > 3 ? 5 : 4), k = r.hel(2, n > 3 ? 3 : 2); return FV(sp("flere", n), v.slice(0, k).map(x => `<${hel(x.s)}> (${x.nb})`), v.slice(k).map(x => `<${medFeil(x.s, r.av(feilene(x.s)))}> (${x.nb})`), v.slice(k).map(x => ({ t: `Riktig: <${hel(x.s)}> (${x.nb}) ${x.regel}` })), { hint: hj("flere", n, "Det norske er riktig. Sjekk om den spanske setningen sier det samme, uten feil.") }); },
  skriv: (l0, tid) => { const l = l0.filter(x => x.cue); return (r, n) => { const x = r.av(vindu(l, n)); return FY(`${sp("skriv", n)} (<${x.cue}>${tid ? `, ${tid}` : ""}) «${x.nb}»`, medFeil(x.s, `[${rett1(x.s)}]`), vis(x), { godta: [x.alt], hint: hj("skriv", n, x.hint) }); }; },
  bygg: l => (r, n) => { const x = r.av(vindu(l.filter(x => { const k = hel(x.s).split(" ").length; return k > 2 && k < 12; }), n)), har = brikker(hel(x.s)).map(w => w.toLowerCase()), ekstra = feilene(x.s).filter(f => /^[^ –]+$/.test(f) && !har.includes(f.toLowerCase())).slice(0, n > 3 ? 2 : 1); return BY(`${sp("bygg", n)} «${x.nb}»`, [...alle(hel(x.s)), ...omvendt(hel(x.s)), ...x.og], ekstra, vis(x), { hint: hj("bygg", n, ekstra.length ? "Det er brikker som ikke skal være med." : "") || x.hint }); }
};
/* ---------- Oversett ----------  «norsk | spansk (med valgfrie ord) = annen måte | ekstra brikke / brikke || forklaring» */
// Imperfecto de subjuntivo har to like riktige former. Den andre (hubiese, tuviese) legges til av seg selv i fasiten til skriveoppgavene
const SER = /(?<![\p{L}])(hub|tuv|f|sup|conoc|respond|pud|hic|d|v|volv|estuv|quis|cont?est|habl|trabaj|cambi|pag|ayud|dej|recib|exist|viv|ten|sal)(ie|i[eé]|u[eé]|e|é|a|á)ra(mos|n|s)?(?![\p{L}])/gu, IKKE = /^(era|eran|eras|dará|para|cara)$/, medSe = l => [...new Set([...l, ...l.map(s => s.replace(SER, (m, a, b, c = "") => IKKE.test(m) ? m : a + b + "se" + c))])];
const obank = tekst => L(tekst).map(x => { const [a, h = ""] = del(x, "||"), [nb, es, mer = ""] = del(a); if (!es) throw new Error("Oversett: " + x); return { nb, es: medSe(alle(es)), mer: mer ? mer.split("/").map(y => y.trim()) : [], h }; });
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
const TF = ["Verdadero", "Falso", "No se dice"], HINT = { S: "", F: "Les hvert alternativ for seg. Flere kan være riktige.", P: "Begynn med dem du er sikker på.", C: "Begynn med dem du er sikker på.", R: "Finn det som må komme først.", V: "Stryk først det du vet er galt.", O: "Finn ordet i teksten, og les hele setningen det står i.", K: "Trykk på kartet for å velge.", A: "Tenk på noe annet som skjedde på samme tid, og som du vet årstallet på.", T: "Si svaret inni deg først, og skriv det så.", G: "Les hele teksten før du velger. Hvem gjelder det, og når skjer det?", W: "Finn verbet og den som gjør det. Da har du kjernen i setningen.", M: "Les alle delene før du trykker.", E: "Se godt på bildet før du leser svarene." };
const lesSp = (linje, tekst) => {
  const k = linje[0], K = k.toUpperCase(), es = k === K, [a, h0 = "", tips, ark] = del(linje.slice(1), "||").map(linjeskift), h = h0 || (K === "O" ? (([o, b]) => `<${o}> betyr «${b}» her.`)(del(a)) : ""), [sp0, ...x] = del(a), D = (s, d) => s.split(d).map(y => y.trim()), q = /^¿/.test(sp0) || es && /¿[^?]+\?$/.test(sp0) && !/[<æøå]|«¿/.test(sp0) ? `<${sp0}>` : sp0;
  if (!h) throw new Error("Forklaring mangler: " + linje); if (x.length < 1) throw new Error("Felt mangler: " + linje);
  const mer = { ...(es ? ES : {}), hint: tips || (tekst && !"FPCROK".includes(K) ? "Finn stedet i teksten som handler om dette, og les det en gang til." : HINT[K]) }; if (ark) { const [t, b] = ark.includes("::") ? D(ark, "::") : ["", ark]; mer.fig = F.ark(b.split(/\n\s*\n/).map(p => p.split("\n").map(z => `{es:${z}}`).join("\n")).join("\n\n"), { tittel: t }); }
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
const medArk = l => (r, n) => { const x = r.av(l), q = lesSp(velgSp(r, x.q, n, 1)[0], true); return { ...q, fig: `<div style="width:100%;max-width:640px">${ordhjelp(x.hjelp) || ""}${F.ark(x.x.split(/\n\s*\n/).map(p => p.split("\n").map(z => z ? `{es:${z}}` : "").join("\n")).join("\n\n"), { tittel: `{es:${x.tittel}}` })}</div>` }; };
const leseopp = (l, ekstra, vb = 5) => (n, r) => { if (ekstra && r.sjanse(.25)) return r.av([].concat(ekstra))(r, n); const k = Math.round((n - 1) / 4 * (l.length - vb)), x = r.av(l.slice(k, k + vb)); return { passasje: { tittel: x.tittel, tekst: x.x, fig: (x.tab.length ? `<style>.sptab *{hyphens:none!important;-webkit-hyphens:none!important;overflow-wrap:normal!important}</style><div class="sptab">${F.tabell(x.tab.map((q, i) => q.map(y => `{es:${i ? y : `**${y}**`}}`)))}</div>` : "") + (ordhjelp(x.hjelp) || "") || undefined, ...ES }, deler: velgSp(r, x.q, n).map(q => lesSp(q, true)) }; };
const lesing = (o, l, ekstra, vb) => ferd({ lang: true, ...o, oppgave: leseopp(l, ekstra, vb) });
// En tekst med tre spørsmål inne mellom de andre oppgavene. Tekstene går fra lett til vanskelig
const les = (l, k = 3, min = 5) => (r, n) => { const x = r.av(vindu(l, n, min, .6)); return { passasje: { tittel: x.tittel, tekst: x.x, fig: (x.tab.length ? `<style>.sptab *{hyphens:none!important;-webkit-hyphens:none!important;overflow-wrap:normal!important}</style><div class="sptab">${F.tabell(x.tab.map((q, i) => q.map(y => `{es:${i ? y : `**${y}**`}}`)))}</div>` : "") + (ordhjelp(x.hjelp) || "") || undefined, ...ES }, deler: velgSp(r, x.q, n, k).map(q => lesSp(q, true)) }; };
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
const tab = (l, o) => F.tabell(l.map(r => r.map(e)), o);
// Glosetrening blandet med egne oppgaver: andel er hvor ofte de egne kommer
const glose = (G, egne, andel = .4) => { const g = grader(egne); return (n, r) => r.sjanse(andel) ? g(n, r) : F.es.gloser(G, n, r); };

/* ==================== Litteratur: lese noveller ====================
   Alle novellene er skrevet for denne ferdigheten. */
const CUE = tekster(`# El ascensor
~ el ascensor = heisen · pararse = stoppe · el vecino = naboen · el botón = knappen · la linterna = lommelykta
El ascensor se paró entre el tercero y el cuarto un jueves a las nueve de la noche. Dentro iban Blas, del quinto, y Aurora, del segundo. Llevaban once años viviendo en el mismo edificio y se habían dicho, en total, unas cuatro mil veces «buenos días».

—No hay cobertura —dijo ella.
—Ya vendrá alguien —dijo él.

No vino nadie. A la media hora, Blas abrió la bolsa del supermercado. Tenía pan, queso y un melón. Aurora tenía una navaja, no dijo por qué. Cenaron sentados en el suelo.

Ella le contó que cantaba en la ducha y él reconoció que lo sabía: la oía por el patio. «Los martes desafina», dijo. Ella se rio tanto que el ascensor se movió un poco. Él le contó que los sábados hablaba solo para no perder la costumbre. Ella también lo sabía.

A las once y cuarto volvió la luz. El ascensor subió, suave, y se abrió en el quinto. Blas salió. Se dieron las buenas noches.

El martes siguiente, a las nueve, Blas bajó a pie hasta el segundo, llamó al ascensor y esperó. Llevaba un melón.
V ¿Dónde se quedan encerrados? | en un ascensor | en un supermercado | en una ducha | en un patio || Mellom tredje og fjerde etasje.
V ¿Cuánto se conocían antes? | Solo se saludaban. | Eran muy amigos. | No se habían visto nunca. | Trabajaban juntos. || Elleve år med «god morgen», og ikke mer.
V ¿Qué cenan? | pan, queso y melón | pizza | nada | sopa de la vecina || Fra handleposen til Blas.
V ¿Cómo sabía Blas que Aurora cantaba? | La oía por el patio. | Ella se lo había dicho. | La había visto en un concierto. | Se lo contó otro vecino. || Lyden går fra bad til bad i et spansk bygg. De visste mer om hverandre enn de trodde.
V ¿Qué muestra que «los sábados hablaba solo»? | que se siente solo | que está ensayando una obra | que trabaja los fines de semana | que tiene muchos invitados || Han sier det som en spøk, men ensomheten ligger under.
V ¿Por qué espera Blas con un melón al final? | Quiere que se repita el encuentro. | Va a venderlo en la calle. | Se lo había prometido al portero. | Le da miedo subir a pie. || Han bor i femte, men går ned til etasjen hennes. Melonen er en invitasjon.
V ¿Qué es el ascensor en este cuento? | el lugar donde por fin se paran y hablan | una máquina peligrosa que hay que cambiar | un símbolo del dinero y del éxito | un sueño que ha tenido Aurora || De måtte stanse for å møtes.

# Objetos perdidos
~ los objetos perdidos = hittegods · el paraguas = paraplyen · la etiqueta = merkelappen · el mostrador = disken · la dentadura = gebisset
Trabajo en la oficina de objetos perdidos de la estación. Tenemos cuatrocientos paraguas, tres dentaduras y una pierna de plástico. La gente no viene casi nunca. Prefiere comprar otra cosa a reconocer que la ha perdido.

Ayer entró una niña de unos siete años, sola y muy seria.

—Vengo a buscar a mi padre —dijo.

Le expliqué que aquí solo guardábamos cosas. Ella miró las estanterías.

—Mi madre dice que lo perdió en esta estación. En 2019.

No supe qué contestar. Saqué el libro, porque algo hay que hacer con las manos, y busqué el año. Un sombrero. Un violín. Una bolsa con una tarta. Le pregunté cómo era su padre.

—Alto —dijo—. Creo.

Escribí: «Alto, creo». Le di un papel con un número, como a todos. Le dije que, si aparecía, la llamaríamos. Ella lo dobló con mucho cuidado y se lo guardó en el calcetín.

Por la tarde vino la madre a pedir perdón. Le dije que no se preocupara. Cuando se fue, puse la etiqueta en la estantería de los objetos grandes. Hay sitio. No suelo hacerlo, pero he dejado una luz encendida.
V ¿Dónde trabaja el narrador? | en una estación | en una tienda de paraguas | en un hospital | en una escuela || <La oficina de objetos perdidos de la estación.>
V ¿Por qué la gente casi nunca va a la oficina? | No quiere admitir que ha perdido algo. | La oficina está siempre cerrada. | Hay que pagar demasiado. | Nadie sabe dónde está. || <Prefiere comprar otra cosa a reconocer que la ha perdido.>
V ¿Qué busca la niña? | a su padre | un paraguas | un violín | a su madre || Hun har forstått uttrykket «miste noen» helt bokstavelig.
V ¿Qué dos sentidos tiene aquí «perder»? | no encontrar una cosa y dejar de tener a una persona | ganar y no ganar en un partido importante | llegar tarde a un tren y coger el siguiente | olvidar un nombre y recordarlo después || Moren mente at han dro. Jenta tror han er gjenglemt.
V ¿Qué revela el «creo» de la niña? | Apenas recuerda a su padre. | Está mintiendo al narrador. | No sabe lo que es «alto». | Quiere marcharse de allí. || Hun var nesten ikke født da han forsvant.
V ¿Cómo trata el narrador a la niña? | La toma en serio. | Se ríe de ella. | Llama a la policía. | La echa de la oficina. || Han gir henne nummerlapp, som til alle andre.
V ¿Qué puede significar la luz encendida del final? | un poco de esperanza, aunque no sea lógica | que el narrador tiene miedo a la oscuridad | que la oficina abre también por la noche | que el narrador se ha olvidado de apagarla || Han vet at faren ikke kommer, og lar likevel lyset stå på.

# Hojas de reclamación
~ la reclamación = klagen · el cliente = kunden · la tostadora = brødristeren · atentamente = med vennlig hilsen · la garantía = garantien
**12 de enero**
Muy señores míos: La tostadora que les compré en Navidad solo tuesta por un lado. Espero que me envíen otra. Atentamente, Ramón Quiroga.

**20 de enero**
Estimado señor Quiroga: Lamentamos mucho el problema. ¿Ha probado a darle la vuelta al pan? Un saludo, Nuria, Atención al Cliente.

**27 de enero**
Señorita Nuria: No soy idiota. He probado. Se quema el otro lado. Mi mujer sabía hacerlo. Atentamente, R. Quiroga.

**3 de febrero**
Estimado señor Quiroga: Le mandamos otra tostadora. Si su mujer conoce el truco, quizá pueda enseñárselo. Un saludo, Nuria.

**15 de febrero**
Nuria: Mi mujer murió en noviembre. La tostadora nueva funciona perfectamente. No la quiero. Se la devuelvo. R. Q.

**22 de febrero**
Señor Quiroga: Perdóneme, no lo sabía. He hablado con el taller. Dicen que ese modelo viejo tuesta bien si se pone el pan un poco torcido. Inténtelo. Nuria.

**1 de marzo**
Querida Nuria: Torcido, sí. Eso era. Hoy he desayunado como antes. Dígale al del taller que gracias. Ramón.
P. D.: ¿Está usted obligada a contestar si no tengo ninguna queja?

**4 de marzo**
Querido Ramón: No. ¿Qué tal la mermelada?
V ¿De qué se queja Ramón al principio? | de una tostadora | de una cafetera | del pan | de una factura || Den rister brødet bare på én side.
V ¿Cómo está contado el cuento? | con cartas | con un diálogo en una tienda | por un niño | en tercera persona || En brevnovelle: Vi får bare det de skriver til hverandre.
V ¿Por qué no quiere Ramón la tostadora nueva? | La vieja le recuerda a su mujer. | La nueva tampoco funciona bien. | La nueva es demasiado cara. | Ya no come pan por las mañanas. || Den nye virker perfekt. Det er ikke feilen han egentlig klager på.
V ¿De qué se queja Ramón, en el fondo? | de la ausencia de su mujer | de la mala calidad de las tiendas | de que Nuria escriba tan despacio | de la falta de tiempo para desayunar || Brødristeren er det han kan skrive om. Sorgen er vanskeligere.
V ¿Cómo cambian los saludos? | De formales pasan a ser cariñosos. | De cariñosos pasan a ser formales. | No cambian en ningún momento. | Desaparecen desde la segunda carta. || Fra <Muy señores míos> til <Querida Nuria>.
V ¿Qué pregunta Ramón en la posdata? | si pueden seguir escribiéndose | si puede comprar otra tostadora | si Nuria conoció a su mujer | si la garantía todavía vale || <La posdata> (P. D.) = P.S. Han spør om hun svarer også når det ikke er noe å klage på.
V La última carta rompe una regla del trabajo de Nuria. ¿Cuál? | Escribe sin que haya ninguna queja. | Regala un producto sin permiso. | Habla mal de la empresa. | Firma con un nombre falso. || «Nei», hun må ikke svare. Og så svarer hun.

# Instrucciones para entrar en casa de mi abuela
~ el felpudo = dørmatta · oler a = lukte av · el retrato = portrettet · la silla de mimbre = kurvstolen · negarse = nekte
No llames al timbre. Está roto desde el 92 y no se puede mencionar. Da tres golpes y grita quién eres, aunque te haya visto desde la ventana.

Límpiate los pies. Después, límpiatelos otra vez.

Di que huele bien. No es una mentira: huele a sofrito y a cera. Nunca preguntes qué hay para comer, porque entonces habrá poco. Di que has comido. Nadie te creerá y todo seguirá su curso.

Saluda al retrato del pasillo. Es el abuelo. Se saluda con la cabeza.

En el salón hay una silla de mimbre con un cojín verde. No te sientes. Ningún nieto ha sabido nunca por qué. Una vez se sentó un novio de mi prima. Era simpático. Ya no es novio de mi prima.

Niégate a repetir. Acepta. Niégate otra vez, con menos fuerza.

Cuando te vayas, te dará una bolsa. Pesará más que tú. Dile que no hacía falta. Abajo, en la calle, mira hacia arriba: estará en la ventana, con la mano levantada, hasta que dobles la esquina.

La casa se vendió en mayo. Tiene un timbre nuevo que funciona perfectamente. El otro día pasé, di tres golpes y grité mi nombre. Luego eché a correr, como si tuviera siete años.
V ¿Por qué hay que dar tres golpes? | El timbre no funciona. | La abuela es sorda. | Es una contraseña secreta. | La puerta está abierta. || Ringeklokka har vært ødelagt siden 1992.
V ¿En qué forma está escrito casi todo el cuento? | en imperativo, como unas instrucciones | en pasado, como un diario | en diálogo, como una obra de teatro | en verso, como una canción || <No llames, da, limpia, di …>
V ¿Por qué no hay que preguntar qué hay para comer? | La abuela pensaría que no es suficiente. | La abuela siempre cocina lo mismo. | La abuela quiere que sea una sorpresa. | La abuela no sabe cocinar. || <Entonces habrá poco>: Da mener hun at det er for lite, og lager mer.
V «Era simpático. Ya no es novio de mi prima.» ¿Por qué hace gracia? | Parece que la silla tuvo la culpa. | El chico rompió la silla al sentarse. | La prima no tenía ganas de comer. | El narrador no conocía al chico. || Fortelleren sier det ikke rett ut, men lar oss trekke konklusjonen.
V ¿Qué descubrimos en el último párrafo? | Que la casa ya no es de la familia. | Que el timbre nunca estuvo roto. | Que la abuela vive en otra ciudad. | Que el narrador tiene siete años. || <La casa se vendió en mayo.> Resten må vi forstå selv: Bestemoren er død.
V ¿Cómo cambia el sentido de las instrucciones al final? | Son recuerdos de algo que ya no existe. | Son consejos para el nuevo dueño. | Son órdenes que nadie ha cumplido nunca. | Son reglas para visitar cualquier casa. || Først er de morsomme, etterpå er de et savn.
V ¿Por qué echa a correr el narrador? | Siente vergüenza y a la vez vuelve a ser niño. | La policía lo está persiguiendo por la calle. | Llega tarde a comer a casa de su prima. | Tiene miedo del retrato del abuelo. || Han banket på hos fremmede, akkurat som et barn som ringer på og løper.

# La traductora
~ la traductora = oversetteren · el acuerdo = avtalen · el insulto = fornærmelsen · el silencio = stillheten · la frontera = grensen
Los dos alcaldes llevaban veinte años sin hablarse. Entre los pueblos había un río, una frontera y dos idiomas. Por el río nadie discutía; por el puente, sí.

Contrataron a una traductora. Se llamaba Inés y llegó en bicicleta.

—Dígale a ese señor —empezó el primero— que su puente es una vergüenza y su pueblo también.

Inés lo pensó un segundo.

—Dice que le preocupa el puente —tradujo—. Y que le preocupa su pueblo.

El segundo alcalde se quedó con la boca abierta.

—Dígale que tiene cara de burro.

—Dice que lo ve cansado —tradujo Inés.

—Es verdad que estoy cansado —dijo el primero después de un rato.

Trajeron café. A las seis habían firmado un acuerdo para arreglar el puente entre los dos. Se dieron la mano. «¡Qué fácil ha sido!», decían, cada uno en su lengua.

Esa noche, al volver a casa, Inés paró la bicicleta en mitad del puente. Del bolsillo sacó un papel. Eran dos listas, una por cada orilla, con todo lo que no había traducido. Las leyó en voz baja, una tras otra, para no quedárselas dentro. Luego las soltó. El río, que no entendía de idiomas, se las llevó.
V ¿Por qué discutían los alcaldes? | por el puente | por el río | por la bicicleta | por el café || <Por el río nadie discutía; por el puente, sí.>
V ¿Qué hace Inés al traducir? | Cambia los insultos por palabras amables. | Traduce exactamente todo lo que se dice. | Inventa insultos todavía peores. | Se niega a seguir trabajando. || «Broen din er en skam» blir «broen bekymrer ham».
V ¿Qué dijo el segundo alcalde en realidad? | que el otro parecía un burro | que el otro estaba cansado | que quería más café | que el puente era bonito || <Tiene cara de burro>. Inés gjør det om til at han ser sliten ut.
V ¿Por qué funciona la mentira de Inés? | El primer alcalde se siente comprendido. | El primer alcalde entiende las dos lenguas. | El segundo alcalde le ha pagado más. | Los dos sabían que ella mentía. || Noen ser at han er sliten, og da faller sinnet.
V ¿Por qué dicen que «ha sido fácil»? | No saben lo que ha hecho Inés. | El puente ya estaba arreglado. | Habían hablado antes por teléfono. | Son amigos desde la infancia. || Ironien: Leseren vet mer enn personene.
V ¿Para qué lee Inés las listas en voz baja? | Para liberarse de todo lo que ha callado. | Para aprender mejor los dos idiomas. | Para contárselo a los dos pueblos. | Para recordarlas y publicarlas después. || <Para no quedárselas dentro.>
V ¿Qué pregunta deja abierta el cuento? | si a veces está bien no decir la verdad | si el río cambiará de nombre algún día | si Inés sabe montar en bicicleta | si el café estaba demasiado caliente || En god oversetter skal være trofast mot ordene. Var Inés en god oversetter? Det må du avgjøre.

# Visita guiada
~ la visita guiada = omvisningen · el fantasma = spøkelset · la marquesa = markisen, en adelsdame · el escalón = trappetrinnet · el vigilante = vakten
«Cuidado con el escalón», digo siempre al entrar en el comedor. Nadie me hace caso y siempre tropieza alguien. Hoy, un señor con gorra.

Llevo muchos años enseñando el palacio y creo que lo hago bien. Explico los cuadros, las lámparas, el reloj que se paró la noche en que murió la marquesa. A los niños les gusta esa parte. Bostezan, pero se acercan.

Lo que me duele es la falta de educación. Hablan mientras yo hablo. Se hacen fotos delante de mí. El grupo de esta mañana seguía a una chica con un micrófono que lo contaba todo mal. «La marquesa murió de una enfermedad», decía. Por favor.

A la última hora me siento en la escalera. Viene Tomás, el vigilante, con su bocadillo. Es el único que saluda. «Buenas noches, señora», dice al aire, medio en broma, y deja siempre la luz del pasillo encendida. Yo le contesto. Hace como que no me oye.

Esta noche le ha dicho a la chica del micrófono: «No fue una enfermedad. Se cayó en el escalón del comedor». Ella le ha preguntado cómo lo sabía.

Tomás ha mirado hacia la escalera. Hacia mí, casi.

—No sé —ha dicho—. Me lo habrá contado alguien.
V ¿Dónde ocurre el cuento? | en un palacio | en un hospital | en un teatro | en un hotel || <Llevo muchos años enseñando el palacio.>
V ¿Quién cuenta la historia? | el fantasma de la marquesa | la chica del micrófono | Tomás, el vigilante | un turista con gorra || Vi får det ikke vite rett ut, men alle tegnene peker samme vei.
V ¿Cuál es la primera pista de que nadie la ve? | Nadie le hace caso cuando avisa. | El reloj del palacio está parado. | Los niños bostezan en el comedor. | El señor lleva una gorra. || <La pista> = sporet. Hun advarer, og likevel snubler noen hver gang.
V «Se hacen fotos delante de mí.» ¿Cómo cambia esta frase al releer el cuento? | No son maleducados: no la ven. | No hacen fotos: dibujan los cuadros. | No están en el palacio: están en la calle. | No son turistas: son su familia. || Det som først så ut som dårlig oppførsel, får en annen forklaring.
V ¿Cómo murió la marquesa? | Se cayó en el comedor. | De una enfermedad. | En un incendio. | No se sabe. || Derfor sier hun alltid <cuidado con el escalón>.
V «Me lo habrá contado alguien.» ¿Qué expresa «habrá contado»? | una suposición | un plan para mañana | una orden | un deseo || Futurum om noe som har skjedd: «Noen må ha fortalt meg det.»
V ¿Qué relación hay entre Tomás y la narradora? | Una amistad hecha de gestos pequeños. | Un odio que viene de hace muchos años. | Un amor que los dos conocen bien. | Ninguna: él no nota nada raro. || Han sier god kveld, lar lyset stå på og vet ting han ikke kan vite.

# La entrevista de trabajo
~ el puesto = stillingen · la oveja = sauen · el currículum = CV-en · la mentira = løgnen · contratar = ansette
—Siéntese. Aquí pone que habla usted cinco idiomas.
—Sí, señora.
—¿Incluido el finés?
—Incluido.
—Diga algo en finés.
—… *Sauna*.
—Ya. También pone que ha dirigido un equipo de doscientas personas.
—Bueno. Eran ovejas.
—¿Ovejas?
—Doscientas doce. En Teruel. Pero le aseguro que hacían menos caso que las personas.
—Señor Ibarra, ¿hay algo en este currículum que sea verdad?
—El nombre. Y la foto, aunque es de hace tiempo.
—¿Y por qué ha mentido?
—Porque con el de verdad he enviado ochenta y siete y no me ha llamado nadie. Con este, me han llamado en dos días.
—…
—¿Me voy?
—Espere. ¿Qué hacía cuando se le perdía una oveja?
—Ir a buscarla.
—¿Aunque le quedaran doscientas once?
—Precisamente por eso. Si dejas que se vaya una, las otras se enteran.
—¿Y por la noche?
—Por la noche las contaba. A mí no me daba sueño, me daba tranquilidad.
—Señor Ibarra, esto es una escuela. Buscamos un conserje. Tenemos doscientos catorce alumnos.
—Son dos más.
—¿Podrá?
—Si me deja traer al perro.
V ¿Cómo está escrito el cuento? | solo con diálogo | como una carta | con un narrador que lo sabe todo | como un currículum || Ingen forteller. Vi må selv se for oss rommet og ansiktene.
V ¿Qué idioma «demuestra» que habla? | finés | inglés | noruego | griego || Med ordet <sauna>, som alle kan.
V ¿Qué dirigía en realidad el señor Ibarra? | un rebaño de ovejas | un equipo de fútbol | una escuela | una empresa de viajes || <El rebaño> = flokken. 212 sauer i Teruel.
V ¿Por qué mintió en el currículum? | Con el verdadero no lo llamaba nadie. | Quería reírse de la directora. | Le daban vergüenza las ovejas. | No sabía escribir uno mejor. || 87 søknader uten ett svar. Det sier noe om systemet også.
V ¿Qué hacía si perdía una oveja? | Salía a buscarla. | Compraba otra. | Esperaba al día siguiente. | Llamaba al dueño. || Svaret viser hva slags menneske han er. Det står ikke i noen CV.
V ¿Por qué le interesan a la directora esas respuestas? | Quiere a alguien que cuide de cada alumno. | Piensa comprar animales para la escuela. | Está aburrida y quiere pasar el rato. | Necesita a un profesor de matemáticas. || Hun hører at han teller dem og leter etter den som mangler.
V «Son dos más.» ¿Qué nos dice esta respuesta? | Ya se imagina haciendo ese trabajo. | No sabe contar bien los números altos. | Cree que son demasiados alumnos. | Prefiere volver con las ovejas. || 214 mot 212. Han har alt begynt å telle.

# Dos minutos
~ la parada = holdeplassen · la ventanilla = vinduet (i buss eller tog) · arrancar = starte, kjøre · despedirse = ta avskjed · el asiento = setet
Si el autobús hubiera llegado a su hora, Lidia no habría visto a su padre.

Estaba en la acera de enfrente, delante de una tienda de maletas, con el abrigo marrón que según la familia se había llevado el viento. Trece años. Había adelgazado. Miraba el escaparate con las manos en la espalda, como miraba todo.

Lidia tenía dos minutos, según la pantalla de la parada. Pensó en cruzar. Pensó en gritar «¡papá!», una palabra que llevaba tanto tiempo sin usar que a lo mejor ya no funcionaba. Pensó en su madre, en lo que había costado que volviera a cantar.

Un minuto.

Él se giró. Miró la calle, el semáforo, a la gente que esperaba. La miró a ella. Sonrió un poco, como se sonríe a una desconocida que te está mirando demasiado, y volvió a las maletas.

Llegó el autobús. Lidia subió, pagó y se sentó al lado de la ventanilla. Cuando arrancó, él estaba entrando en la tienda.

Aquella noche su madre le preguntó qué tal el día.

—Bien —dijo Lidia—. El autobús ha llegado tarde.

—Como siempre —dijo su madre, y siguió cantando.
V ¿Por qué ve Lidia a su padre? | porque el autobús llega tarde | porque han quedado en la parada | porque trabaja en la tienda | porque él la ha llamado || Første setning sier det: <Si el autobús hubiera llegado a su hora …>
V ¿Cuánto tiempo hace que no lo ve? | trece años | dos minutos | un año | tres meses || <Trece años.> Hele fortiden ligger i to ord.
V ¿Qué está mirando el padre? | maletas | abrigos | la parada | un semáforo || En butikk med kofferter. Det passer godt til en som drar.
V ¿Por qué duele tanto la sonrisa del padre? | No reconoce a su propia hija. | Se ríe de la ropa de Lidia. | Se alegra de verla sola. | Está saludando a otra mujer. || <Como se sonríe a una desconocida.>
V ¿Qué detiene a Lidia? | Piensa en lo que ha sufrido su madre. | No está segura de que sea él. | El semáforo está en rojo. | No tiene dinero para el autobús. || <Lo que había costado que volviera a cantar.>
V ¿Qué le oculta Lidia a su madre? | que ha visto a su padre | que ha perdido el autobús | que ha comprado una maleta | que ha llorado en clase || Hun sier noe som er sant, og utelater det viktigste.
V ¿Por qué termina el cuento con la madre cantando? | Muestra lo que Lidia ha querido proteger. | Muestra que la madre lo sabe todo. | Muestra que la madre no escucha nunca. | Muestra que el padre va a volver. || Sangen er tilbake i huset. Lidia lar den være i fred.`);
const CUS = spm(`P Une cada palabra con su definición. | el narrador = quien cuenta la historia / el ambiente = el lugar y el tiempo / el conflicto = el problema / el desenlace = cómo termina || Disse fire trenger du når du skal presentere en novelle.
V «Nadie sabía que aquella carta la había escrito él mismo.» ¿Qué tipo de narrador es? | uno que lo sabe todo | el protagonista en primera persona | un testigo que solo ve lo de fuera | no hay narrador || Han vet det ingen av personene vet: <narrador omnisciente>, allvitende.
V ¿Qué es un final abierto? | El lector tiene que imaginar qué pasa. | El protagonista abre una puerta. | Todo queda perfectamente explicado. | El libro no tiene última página. || <Abierto> = åpen. Forfatteren lar deg gjøre resten.
V ¿Qué es un microrrelato? | un cuento brevísimo | una novela en varios tomos | una reseña negativa | un poema con rima || Ofte bare noen få linjer. Da må hvert ord gjøre jobben.
C ¿Inicio o final de un cuento? | inicio: «Aquella mañana, el cartero no llegó.» ; «Me llamo Nadie, y es una larga historia.» ; «Todo empezó por culpa de un paraguas.» / final: «Cerró la puerta y, por primera vez, no miró atrás.» ; «Nunca volvimos a hablar del tema.» ; «Y entonces entendí que la carta era mía.» || En god start stiller et spørsmål. En god slutt svarer, eller lar være.
M Trykk på setningen som **viser** at Marta er nervøs, uten å si det. | Marta estaba muy nerviosa. / Marta dobló la servilleta nueve veces. / Marta era una persona nerviosa. / Todos sabían que Marta estaba nerviosa. | 1 || Vis, ikke si: <mostrar, no decir>. Servietten forteller det selv.
V «—¿Estás bien? —Perfectamente —dijo, y rompió el vaso.» ¿Qué entendemos? | Lo que dice no es lo que siente. | Está muy contento con el vaso. | El vaso era demasiado viejo. | No ha oído la pregunta. || Ordene sier én ting, handlingen en annen. Det som ligger under, kalles <el subtexto>.
F ¿Qué frases sirven para dar una interpretación? | La silla vacía podría representar la ausencia. ; Da la impresión de que el narrador miente. | El cuento tiene cuatro páginas. ; La autora nació en 1980. || Tolkning sier hva noe kan bety. De to andre er opplysninger.
V ¿Por qué usaría un autor frases muy cortas en una escena? | para crear tensión | para describir un paisaje largo | para hacer dormir al lector | porque le falta papel || Korte setninger får pulsen opp.
S Si un cuento está en primera persona, el «yo» es siempre el autor. | F || Fortelleren er en oppdiktet stemme. Den kan være en morder, en hund eller en adelsdame som døde for lenge siden.
G De una presentación. | El cuento [trata de|trata sobre de|se trata] dos vecinos que no se [conocen|saben|conozcan]. Me gusta que el autor no [explique|explica|explicará] el final. || <Me gusta que> + konjunktiv. <Conocerse> = kjenne hverandre.
R Ordena la estructura clásica de un cuento. | la situación inicial / algo la rompe / el conflicto crece / el momento decisivo / el final || Mange moderne noveller bryter med vilje denne rekkefølgen og begynner midt i.
V ¿Qué pregunta ayuda más a interpretar un cuento? | ¿Qué ha cambiado entre el principio y el final? | ¿Cuántas palabras tiene el segundo párrafo? | ¿En qué año se compró el libro? | ¿Cuánto mide el protagonista? || Forandringen, eller mangelen på forandring, viser hva novellen handler om.
V «El reloj llevaba años parado en las cinco.» ¿Qué puede sugerir? | que alguien se quedó en el pasado | que es la hora de merendar | que el reloj es nuevo | que va a llover || En gjenstand kan bære en hel historie. Det er et symbol hvis resten av teksten støtter det.`);
lesing({ id: "es12-cuento", kap: "Litteratur, film og kunst", navn: "Noveller", ikon: "🛗", om: "Åtte korte noveller på spansk: hva som skjer, hva som ikke blir sagt, og hva det kan bety.",
  forklar: () => [
    { t: "En novelle, <un cuento>, sier mye på liten plass. Derfor er det som ikke står der, like viktig som det som står.", f: F.flyt(["Hva skjer?", "Hvem forteller?", "Hva forandrer seg?", "Hva blir ikke sagt?"]) },
    { t: "Hvem forteller?", f: tab([["Forteller", "Kjennetegn"], ["<en primera persona>", "«jeg». Kan lyve eller ta feil."], ["<en tercera persona>", "«han/hun». Ser utenfra."], ["<omnisciente>", "Vet alt, også det folk tenker."], ["<sin narrador>", "Bare replikker eller brev."]]) },
    { t: "Gode forfattere viser i stedet for å forklare. Se forskjellen:", f: spalter([["decir", "oransje", ["<Estaba nerviosa.>"]], ["mostrar", "gronn", ["<Dobló la servilleta nueve veces.>"]]]) },
    { t: "Når slutten overrasker deg, så les begynnelsen en gang til. Ofte har sporene, <las pistas>, ligget der hele tiden." },
    { t: "Slik kommer du i gang med en tolkning:", f: bokser([["<Da la impresión de que …>", "Det virker som …", "bla"], ["<… podría representar …>", "… kan stå for …", "lilla"], ["<Lo que no se dice es que …>", "Det som ikke blir sagt, er at …", "gronn"]]) }
  ] }, CUE, [av(CUS)], 7);

/* ==================== Film og kunst: presentere og fortelle hva man opplever ====================
   Guernica: malt i Paris i 1937, 3,49 x 7,77 m, i New York (MoMA) til 1981, til Madrid 10. september 1981, Reina Sofía siden 1992. Skuddsikkert glass til 1995.
   Frida Kahlo: bussulykken i 1925. «El sueño (La cama)» fra 1940 ble solgt for 54,7 millioner dollar i november 2025, rekord for et maleri av en kvinne.
   Rivera: veggmaleriet i Rockefeller Center ble stanset i 1933 og ødelagt i 1934. Ny utgave i Palacio de Bellas Artes i Mexico by samme år.
   Oscar for beste internasjonale film: La historia oficial (Argentina, filmen fra 1985), El secreto de sus ojos (Argentina, 2009), Una mujer fantástica (Chile, 2017), Roma (Mexico, 2018). Almodóvar for Todo sobre mi madre (1999).
   Verkene er vernet og vises ikke, de er bare omtalt. Filmen «Kilómetro 212», anmeldelsene og innspillingen er oppdiktet. */
const CAO = PAR(parbank(`la película = filmen
el cuadro = maleriet
el pintor, la pintora = maleren
el museo = museet
el director, la directora = regissøren
el actor, la actriz = skuespilleren
el color = fargen
la escena = scenen
la sombra = skyggen
pintar = male
el mural = veggmaleriet
el autorretrato = selvportrettet
la banda sonora = filmmusikken
el guion = manuset
rodar = spille inn (film)
la exposición = utstillingen
al fondo = i bakgrunnen
en primer plano = i forgrunnen, i nærbilde
los subtítulos = undertekstene
la versión original = originalversjonen
el encargo = oppdraget, bestillingen
conmovedor = rørende
el boceto = skissen
la pincelada = penselstrøket`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const CAD = PAR(parbank(`el autorretrato = un cuadro en el que el artista se pinta a sí mismo
el mural = una pintura hecha en una pared
la banda sonora = la música de una película
el guion = el texto de una película
rodar = grabar las escenas de una película
los subtítulos = el texto que aparece debajo de la imagen
la exposición = muchas obras que se muestran al público
el boceto = un dibujo rápido antes de la obra final
el encargo = un trabajo que alguien pide y paga
al fondo = en la parte más lejana de la imagen
la directora = la mujer que decide cómo se hace la película
conmovedor = que te toca el corazón`), { par: "<Relaciona cada palabra con su definición.>", a: "<¿Qué palabra es?>", b: "<¿Qué significa?>" }, "", "Hører ordet til film, til maleri eller til begge deler?");
const CAB = bank(`En el centro del cuadro [hay|está|son] un caballo. | Midt i maleriet er det en hest. | hay
Este cuadro [fue pintado|fue pintada|ha pintado] en París. | Dette maleriet ble malt i Paris. | passiv
La película me [hizo|hice|hace que] llorar. | Filmen fikk meg til å gråte. | hizo
A la izquierda se [ve|ven|mira] a una mujer con un niño. | Til venstre ser man en kvinne med et barn. | se
La actriz [está|es|hay] sentada de espaldas a la cámara. | Skuespilleren sitter med ryggen til kameraet. | estar
Me [llaman|llama|llamo] la atención los colores tan fríos. | De kalde fargene fanger oppmerksomheten min. | gustar
Lo que más me [gustó|gusté|gustaron] fue el silencio del final. | Det jeg likte best, var stillheten på slutten. | loque
Cuando vi el cuadro, me [sentí|sentía|siento] muy pequeño. | Da jeg så maleriet, følte jeg meg veldig liten. | fortid
Me sorprendió que la película no [tuviera|tenía|tuvo] música. | Det overrasket meg at filmen ikke hadde musikk. | konj
Es un cuadro que no te deja tranquilo, por mucho que lo [mires|miraras|mirarás]. | Det er et maleri som ikke gir deg ro, uansett hvor mye du ser på det. | konj | | miras
La pintora parece [pedirnos|pidiéndonos|nos pide] algo. | Maleren ser ut til å be oss om noe. | inf
Picasso no quería que el cuadro [volviera|volvía|volvió] a España durante la dictadura. | Picasso ville ikke at maleriet skulle komme tilbake til Spania under diktaturet. | konj
El director rueda como si la cámara [fuera|es|será] un vecino curioso. | Regissøren filmer som om kameraet var en nysgjerrig nabo. | comosi
Si no [hubiera leído|habría leído|leí] el título, no habría entendido el cuadro. | Hvis jeg ikke hadde lest tittelen, ville jeg ikke ha forstått maleriet. | tapt`, {
  hay: "Det nye i bildet presenteres med <hay>. <Está> brukes når vi alt vet hvilken hest det er.", passiv: "<Ser> + partisipp, og partisippet retter seg etter <el cuadro>.", hizo: "<Hacer> + infinitiv = få noen til å. <Me hizo llorar.>", se: "<Se ve a> + person står i entall.", estar: "Stilling og plassering: <estar>.", gustar: "<Llamar la atención> bøyes etter det som fanger blikket, her <los colores>.", loque: "<Lo que> er entall, så verbet blir <gustó>.", fortid: "En reaksjon i et bestemt øyeblikk: <me sentí>.",
  konj: "<Me sorprendió que>, <no quería que> og <por mucho que> gir konjunktiv.", inf: "<Parece> + infinitiv når det er samme subjekt, og <nos> henges på.", comosi: "<Como si> + imperfecto de subjuntivo.", tapt: "<Si> + <hubiera> + partisipp, så <habría> + partisipp." });
const CAV = OV(obank(`Til venstre er det en kvinne. | A la izquierda hay una mujer. = A la izquierda se ve a una mujer. = A la izquierda se ve una mujer. = Hay una mujer a la izquierda. = A la izquierda vemos a una mujer. = A la izquierda aparece una mujer. | está / en || <Hay> + ubestemt form.
Maleriet gjør meg trist. | El cuadro me pone triste. = El cuadro me entristece. = El cuadro me da pena. = El cuadro me da tristeza. = El cuadro me hace sentir triste. = Este cuadro me pone triste. = La pintura me pone triste. = El cuadro me produce tristeza. | hago / soy || <Poner> + adjektiv = gjøre noen trist, nervøs, glad.
Filmen handler om en lærer. | La película trata de un profesor. = La película trata de una profesora. = La película trata de un maestro. = La película trata de una maestra. = La película trata sobre un profesor. = La película trata sobre una profesora. = La película es sobre un profesor. = La película es sobre una profesora. = La película trata sobre un maestro. = La película cuenta la historia de un profesor. | por / hace || <Tratar de> = handle om.
Jeg likte fargene. | Me gustaron los colores. = Me han gustado los colores. = Los colores me gustaron. = A mí me gustaron los colores. = Me gustaban los colores. | gustó / yo || Fargene er subjektet: <gustaron>.
Hun malte seg selv. | (Ella) se pintó a sí misma. = (Ella) se pintaba a sí misma. = (Ella) se pintó. = (Ella) pintó su autorretrato. = (Ella) se pintaba. = (Ella) pintó un autorretrato. = (Ella) se retrató a sí misma. | mismo / le || <A sí misma> = seg selv, i hunkjønn.
Bildet minner meg om bestemoren min. | El cuadro me recuerda a mi abuela. = La imagen me recuerda a mi abuela. = La foto me recuerda a mi abuela. = Este cuadro me recuerda a mi abuela. = La pintura me recuerda a mi abuela. | recuerdo / de || <Me recuerda a> = det minner meg om.
Jeg hadde aldri sett noe lignende. | (Yo) nunca había visto algo así. = (Yo) nunca había visto nada igual. = (Yo) nunca había visto nada parecido. = (Yo) no había visto nunca nada igual. = (Yo) no había visto nunca nada parecido. = (Yo) jamás había visto algo así. = (Yo) nunca había visto algo parecido. = (Yo) jamás había visto nada igual. = (Yo) no había visto nunca algo así. = (Yo) nunca había visto una cosa así. = (Yo) nunca había visto nada así. = (Yo) nunca había visto algo igual. = (Yo) jamás había visto nada parecido. = (Yo) nunca había visto nada semejante. | vi / he || <Había> + partisipp: før det øyeblikket.
Hvis jeg var regissør, ville jeg fjernet slutten. | Si (yo) fuera director, quitaría el final. = Si (yo) fuera directora, quitaría el final. = Si (yo) fuera el director, quitaría el final. = Si (yo) fuera la directora, quitaría el final. = Si (yo) fuese director, quitaría el final. = Si (yo) fuera director, eliminaría el final. = Si (yo) fuera directora, eliminaría el final. = Si (yo) fuera director, cortaría el final. = Si (yo) fuera directora, cortaría el final. = Si (yo) fuera el director, eliminaría el final. = Si (yo) fuera director, habría quitado el final. = Si (yo) fuera directora, habría quitado el final. = Quitaría el final si fuera director. = Quitaría el final si fuera directora. | sería / quito || <Si> + <fuera>, så <condicional>.`));
const CAS = spm(`v Hvem malte *Guernica*? | Pablo Picasso | Diego Rivera | Salvador Dalí | Diego Velázquez || I 1937, samme år som byen ble bombet.
v Hva er spesielt med fargene i *Guernica*? | Det er bare svart, hvitt og gråtoner. | Det er mest rødt og gult. | Det er malt med gull. | Himmelen er knallblå. || Mange tenker på avisbilder når de ser det.
v Hva er Frida Kahlo mest kjent for? | selvportrettene sine | store bilder av slag | filmene sine | skulpturer i marmor || En stor del av maleriene hennes er selvportretter. Etter en bussulykke som 18-åring lå hun lenge til sengs, og der begynte hun å male for alvor.
v Hva er <un mural>? | et maleri på en vegg | et lite portrett | en ramme | en kort film || Diego Rivera, José Clemente Orozco og David Alfaro Siqueiros gjorde Mexico kjent for dem.
v Hvorfor malte muralistene på vegger i offentlige bygninger? | Alle skulle kunne se kunsten, også de som ikke kunne lese. | Lerret var forbudt i Mexico på den tiden. | Det var den eneste måten å få solgt bildene på. | Turistene ba om det. || Kunsten skulle fortelle landets historie til folket etter revolusjonen.
K Trykk på landet filmen *Roma* (2018) kommer fra. | mellomamerika | MX || Mexico. Filmen er i svart-hvitt og følger en hushjelp i Mexico by i 1970–71.
K Trykk på landet der *La historia oficial* og *El secreto de sus ojos* ble laget. | soramerika | AR || Begge filmene fikk Oscar for beste internasjonale film, og begge handler om minner fra 1970-årene.
v Hva er <la versión original>? | filmen med stemmene den ble laget med | den lengste versjonen | filmen uten musikk | den første plakaten || I Spania blir de fleste utenlandske filmer dubbet på kino, men mange foretrekker <versión original con subtítulos>.
s *Guernica* ble sendt fra New York til Spania mens Franco levde. | F || Picasso ville ikke at det skulle dit før friheten var tilbake. Maleriet kom i 1981.
V ¿Qué dice un buen comentario sobre un cuadro? | La luz entra por arriba y me da sensación de cárcel. | El cuadro es bonito y el museo también. | Es un cuadro que está en una pared. | El pintor nació y después murió. || En observasjon (lyset ovenfra) og hva den gjør med deg.
V «En primer plano» significa… | en la parte más cercana | en el primer piso | al principio de la película | en la parte más lejana || Det motsatte er <al fondo>.
V ¿Qué hace el director de fotografía en una película? | decide la luz y el encuadre | vende las entradas | escribe los diálogos | hace fotos a los famosos || <El encuadre> = utsnittet, hva som er med i bildet.
F ¿Qué se puede pintar? | un retrato ; un paisaje ; un mural | una banda sonora ; un guion || <El paisaje> = landskapet. Filmmusikk og manus hører til filmen.
C ¿Cine o pintura? | cine: el guion ; la banda sonora ; rodar / pintura: la pincelada ; el lienzo ; el boceto || <El lienzo> = lerretet man maler på.
R Ordena los pasos para hacer una película. | escribir el guion / buscar a los actores / rodar las escenas / montar la película / estrenarla en el cine || <Montar> = klippe sammen. <Estrenar> = ha premiere på.
P Relaciona cada frase con lo que expresa. | Me quedé sin palabras. = sorpresa / Se me hizo eterna. = aburrimiento / Me puso la piel de gallina. = emoción / No le encuentro el sentido. = confusión || <La piel de gallina> = gåsehud, ordrett «hønsehud».
M Trykk på setningen som forteller om en **opplevelse**, ikke bare fakta. | El cuadro mide casi ocho metros. / Lo pintó en unas cinco semanas. / De cerca, el caballo parece gritarte a ti. / Está en Madrid desde 1981. | 2 || De tre andre kan du slå opp. Denne må noen ha kjent på.
G De una presentación oral. | Lo primero que me [llamó|llamaba|llame] la atención fue el tamaño. No me esperaba que [fuera|es|era] tan grande. Cuanto más lo [miras|mirarás|miraras], más detalles encuentras. || <No me esperaba que> + konjunktiv. <Cuanto más …, más …> = jo mer …, jo mer …
V «Se me hizo corta.» ¿Le gustó la película? | Sí: no quería que terminara. | No: le faltaban escenas. | No se sabe, solo habla del tiempo. | No: salió antes del final. || <Se me hizo corta> = den føltes kort, altså gikk tiden fort. Det motsatte er <se me hizo larga>.
S Para hablar de un cuadro hay que saber lo que quería decir el artista. | F || Du kan si hva du ser, og hva det gjør med deg. Vis til noe i bildet, så er tolkningen din begrunnet.`);
const CAT = tekster(`# El pasajero más grande
~ a bordo = om bord · el rollo = rullen · el cristal antibalas = skuddsikkert glass · devolver = gi tilbake · enrollar = rulle sammen
La mañana del 10 de septiembre de 1981 aterrizó en Madrid un avión de Nueva York. Era un vuelo normal: familias, turistas, gente con sueño. Cuando se pararon los motores, el comandante habló por el micrófono. Les dijo que habían viajado con el *Guernica*.

Hubo aplausos. Algunos miraron debajo del asiento.

Picasso lo había pintado en París en 1937, por encargo de la República. Mide casi ocho metros de ancho y solo tiene blanco, negro y gris. Hay una madre con su hijo muerto, un caballo que grita, un toro, una lámpara, una mano con una espada rota. No hay aviones. Nadie mira hacia nosotros.

Después de la guerra, el cuadro se quedó en Nueva York. Picasso puso una condición: no volvería hasta que España recuperara la libertad. Murió en 1973 y no lo vio. El cuadro, que había viajado tanto enrollado que tenía grietas, llegó en un cilindro enorme.

Lo colgaron detrás de un cristal antibalas, con dos guardias al lado. Parecía que el cuadro estaba preso. El cristal se quitó en 1995. Hoy lo miran miles de personas cada día, casi todas en silencio, y eso, en Madrid, es raro.
V ¿Qué descubrieron los pasajeros al llegar? | que habían viajado con un cuadro famoso | que Picasso iba en el avión con ellos | que el avión tenía una avería en el motor | que habían llegado a otra ciudad || Kapteinen fortalte det først da motorene var stanset.
V ¿Qué colores tiene el cuadro? | blanco, negro y gris | rojo y amarillo | azul y blanco | todos menos el negro || <Solo tiene blanco, negro y gris.>
V ¿Qué no aparece en el cuadro? | aviones | un caballo | una madre | una lámpara || <No hay aviones.> Vi ser bare det som skjer på bakken.
V ¿Qué condición puso Picasso? | que volviera cuando hubiera libertad | que se vendiera muy caro | que no se enseñara a los niños | que se quedara siempre en París || <No volvería hasta que España recuperara la libertad.>
V ¿Por qué parecía que el cuadro estaba preso? | por el cristal y los guardias | por los colores tan oscuros | porque estaba en un cilindro | porque el museo era una cárcel || Skuddsikkert glass og to vakter: Det så ut som en celle.
V ¿Por qué se pone el cristal, seguramente? | La guerra todavía era un tema peligroso. | Los niños tocaban todos los cuadros. | Hacía mucho frío dentro del museo. | El cuadro olía mal después del viaje. || Noen måneder tidligere hadde det vært et kuppforsøk i Madrid.

# La cama que vuela
~ el esqueleto = skjelettet · la enredadera = slyngplanten · el corsé = korsettet · el espejo = speilet · subastar = selge på auksjon
**Audioguía. Sala 4**
Está usted delante de *El sueño*, pintado por Frida Kahlo en 1940. Acérquese. La cama flota en un cielo pálido. Abajo duerme ella, tapada con una manta amarilla, y unas ramas verdes le crecen por encima como si la tierra viniera a buscarla. Arriba, sobre el techo de la cama, hay un esqueleto tumbado. Tiene un ramo de flores y el cuerpo lleno de explosivos.

Parece una pesadilla. Pero mire la cara de ella. Duerme tranquila.

Frida conocía bien las camas. A los dieciocho años tuvo un accidente de autobús y pasó meses sin moverse. Su madre mandó poner un espejo encima y le dieron pinturas. Se pintó a sí misma porque era a quien tenía más cerca.

El esqueleto no era inventado. En muchas casas de México se guardaba una figura de cartón como esa, y ella la tenía de verdad encima de su cama. Las visitas se asustaban. Ella decía que era para acordarse.

En noviembre de 2025 este cuadro se subastó en Nueva York por casi cincuenta y cinco millones de dólares, un récord para una obra de una mujer. No se sabe quién lo compró. Alguien duerme ahora en la misma casa que ellas dos.

*La sala y la audioguía son inventadas. El cuadro existe.*
V ¿Qué hay encima de la cama? | un esqueleto | un espejo roto | un gato | una ventana || Det ligger på himlingen over senga, med blomster og sprengstoff.
V ¿Dónde parece estar la cama? | en el cielo | en un jardín | en un hospital | en el mar || <La cama flota en un cielo pálido.>
V ¿Cuándo empezó Frida a pintarse a sí misma, según el texto? | después del accidente | cuando era niña | al final de su vida | cuando ganó dinero || Hun lå stille i måneder med et speil over seg.
V ¿Qué contraste señala la audioguía? | La escena da miedo, pero ella duerme en paz. | La cama es grande, pero el cuadro es pequeño. | Las flores son bonitas, pero huelen mal. | El cielo es oscuro, pero la manta es negra. || <Parece una pesadilla. Pero mire la cara de ella.>
V ¿Por qué tenía Frida el esqueleto en su cuarto? | para no olvidar que la vida se acaba | para asustar a los ladrones de noche | porque estudiaba medicina en la universidad | porque se lo regaló un museo de Nueva York || <Para acordarse>: for å huske. Hun sier ikke på hva, men vi forstår det.
V «Alguien duerme ahora en la misma casa que ellas dos.» ¿Quiénes son «ellas dos»? | Frida y la muerte | Frida y su madre | dos visitas del museo | la cama y la manta || Døden, <la muerte>, er hunkjønn på spansk. Derfor <ellas dos>.

# La pared de Nueva York
~ el vestíbulo = vestibylen, inngangshallen · el jefe = sjefen · borrar = viske ut · la lona = presenningen · el martillo = hammeren
En 1933 la familia más rica de Nueva York construyó un edificio altísimo y quiso un mural para la entrada. Llamaron al mejor: Diego Rivera, mexicano, enorme, famoso y comunista. Todos sabían las cuatro cosas.

Rivera presentó un boceto y se lo aprobaron. El tema era el futuro. Trabajaba de noche, subido a un andamio, y mucha gente iba a verlo pintar.

Un día, entre los obreros del mural, apareció una cara que no estaba en el boceto: la de Lenin. El joven Nelson Rockefeller le escribió una carta muy educada. Le pedía que pusiera a otra persona. Rivera respondió que prefería destruir el mural entero antes que cambiarlo, y ofreció añadir, para compensar, la cara de Lincoln.

Le pagaron todo lo acordado y le pidieron que bajara del andamio. Taparon la pared con una lona. Hubo manifestaciones. Unos gritaban que era arte; otros, que era propaganda; los abogados, que la pared tenía dueño. En febrero de 1934, un sábado por la noche, entraron unos obreros con martillos.

Un ayudante había hecho fotos a escondidas. Con ellas, Rivera volvió a pintarlo ese mismo año en la Ciudad de México. Lenin sigue ahí. Y en un rincón, con una copa en la mano, ahora también sale un Rockefeller.
V ¿Dónde estaba el primer mural? | en la entrada de un edificio | en una iglesia | en casa de Rivera | en un museo de arte || <Quiso un mural para la entrada.>
V ¿Qué problema hubo? | Apareció Lenin. | Faltaba pintura. | Rivera no llegó. | El edificio se cayó. || Ansiktet hans sto ikke på skissen.
V ¿Qué ofreció Rivera? | añadir la cara de Lincoln | quitar a Lenin | devolver el dinero | pintar un paisaje || Han ville ikke ta bort noen, men kunne legge til en.
V ¿Quién tenía razón, según los abogados? | el dueño de la pared | el pintor | el público | los obreros || Loven sa at veggen tilhørte familien. Om det også ga dem rett til å ødelegge kunstverket, er et annet spørsmål.
V «Todos sabían las cuatro cosas.» ¿Por qué lo dice el autor? | Nadie podía decir luego que era una sorpresa. | Para explicar que Rivera tenía cuatro nombres. | Porque Rivera se lo decía a todo el mundo. | Para que recordemos cuatro cuadros del pintor. || De visste at han var kommunist, og hyret ham likevel.
V ¿Cómo se vengó Rivera? | Puso a un Rockefeller bebiendo en la nueva versión. | Escribió una carta muy educada a los periódicos. | Rompió el nuevo mural con un martillo. | Pidió a los abogados que le pagaran dos veces. || I utgaven i Mexico by står et medlem av familien med et glass i hånda.

# Dos críticas de la misma película
~ la sala = salen · la cámara = kameraet · lento = langsom · la taquilla = billettluken · el camionero = lastebilsjåføren
**«Kilómetro 212». Una película de Irene Sáez (inventada)**

**«Una obra maestra con olor a gasolina»**
Un camionero cruza Castilla con una carga de sillas. No pasa casi nada, y en ese casi cabe todo. La directora coloca la cámara en el asiento de al lado y se calla. Hay un plano de seis minutos en el que Julián come un bocadillo y comprendemos, no sé cómo, que se está divorciando. Hacía años que no salía del cine con ganas de llamar a mi hermano. Cuando se encendió la luz, nadie se levantó.
★★★★★ *Aitana Roldán*

**«Seis minutos de bocadillo»**
Nadie se levantó porque estábamos dormidos. Respeto el cine lento; a este le falta el cine. La fotografía es preciosa, de acuerdo, y el actor tiene una cara en la que podría aparcar un camión. Pero el silencio no es profundo por ser largo. Si la directora confiara un poco menos en nuestra paciencia y un poco más en su guion, saldría una película estupenda de cuarenta minutos. El bocadillo, por cierto, era de tortilla. Es lo único que se aclara.
★★ *Fermín Lasa*

**Nota de la redacción:** los dos críticos vieron la película juntos, el mismo día y en la misma fila. Siguen hablándose.
V ¿De qué trata la película? | de un viaje en camión | de una fábrica de sillas | de dos críticos de cine | de un restaurante || <Un camionero cruza Castilla con una carga de sillas.>
V ¿En qué están de acuerdo los dos críticos? | La película es lenta y el actor vale la pena. | El guion es el mejor de los últimos años. | La película debería durar mucho más tiempo. | Hay que verla con toda la familia. || Aitana kaller det stort at ingenting skjer, Fermín er uenig, men han roser både ansiktet og bildene.
V ¿Por qué no se levantó nadie, según Fermín? | Estaban dormidos. | Estaban llorando. | La puerta estaba cerrada. | Querían verla otra vez. || Han svarer rett på det Aitana skrev. Samme fakta, ulik forklaring.
V «El silencio no es profundo por ser largo.» ¿Qué critica? | que la película parece seria sin decir mucho | que el actor habla demasiado bajo en las escenas | que la sala estaba llena de ruido | que la música está demasiado alta || At noe varer lenge, gjør det ikke dypt.
V ¿Qué efecto tuvo la película en Aitana? | Quiso hablar con su hermano. | Quiso comprar un camión. | Le dio hambre de tortilla. | Se enfadó con la directora. || Hun sier hva filmen gjorde med henne. Det er en personlig opplevelse, og den overbeviser.
V ¿Por qué es divertida la nota de la redacción? | Muestra que se puede discrepar y seguir siendo amigos. | Explica que los críticos nunca vieron la película. | Dice que los dos críticos son la misma persona. | Avisa de que la película ya no está en los cines. || <Discrepar> = være uenig. Samme rad, samme film, to meninger.

# Yo soy la del paraguas amarillo
~ la figurante = statisten · el rodaje = innspillingen · repetir = gjenta · el maquillaje = sminken · estornudar = nyse
Un sábado rodaron una película en mi barrio y buscaban gente para hacer de gente. «¿Sabes caminar?», me preguntó un señor con auriculares. Le dije que llevaba años practicando. Me dio un paraguas amarillo.

Mi papel era cruzar la plaza bajo la lluvia. No llovía, así que trajeron un camión con agua. La actriz principal, que en la escena acababa de perder a su padre, tenía que mirar al cielo. Yo pasaba por detrás.

La primera vez, ella lloró de una manera que se me olvidó caminar. Repetimos. La segunda vez, un perro. La tercera, un avión. La séptima vez estornudé. Cada vez, ella volvía a empezar desde cero: respiraba, miraba al cielo y se le moría el padre. Entre una toma y otra hablaba por teléfono con su hija sobre unos zapatos.

Terminamos a las once de la noche. Yo tenía los pies helados y cuarenta mil pesos.

En el cine, la escena dura nueve segundos. Salgo yo, borrosa, con el paraguas. Mi hermano Andrés aplaudió. La gente que teníamos delante lloraba, y por un momento me dieron ganas de tocarles el hombro y decirles: tranquilos, está bien, está hablando de unos zapatos.

*Camila, 17 años, Bogotá*
V ¿Qué tenía que hacer Camila? | cruzar una plaza | mirar al cielo y llorar | conducir un camión | hablar por teléfono || Hun er statist: <hacer de gente> = spille vanlige folk.
V ¿De dónde salía la lluvia? | de un camión | del cielo | de una fuente | de un paraguas || <No llovía, así que trajeron un camión con agua.>
V ¿Por qué repitieron la primera vez? | Camila se quedó parada mirando a la actriz. | La actriz se olvidó del texto de la escena. | Pasó un avión y se oyó mucho ruido. | Camila estornudó en medio de la plaza. || <Se me olvidó caminar.> Hunden, flyet og nysingen kom senere.
V ¿Qué le impresiona de la actriz? | Puede entrar y salir de la tristeza en un momento. | Está triste de verdad durante todo el rodaje. | No habla con nadie en toda la noche. | Camina mucho mejor que los figurantes. || Hun mister en far, og snakker så om sko.
V ¿Qué contraste hay entre el rodaje y la película? | Todo un día de trabajo se queda en nueve segundos. | La película se rodó en otra ciudad, no en Bogotá. | En la película no llueve y en el rodaje sí. | En la película, la actriz no llora en ningún momento. || Til elleve om kvelden for ni sekunder på lerretet.
V ¿Por qué quiere Camila tranquilizar a la gente del cine? | Ella sabe lo que había detrás de la escena. | Ella cree que la película es muy mala. | Conoce personalmente a todos los espectadores. | Le molesta que la gente llore en el cine. || Hun vet hemmeligheten: Mellom opptakene handlet det om sko.`);
const CAR = samtaler(`@ Jonas og Lucía går ut av kinoen.
Lucía: ¿Qué te ha parecido?
Jonas: …
= Se me ha hecho larga, pero el final me ha dejado sin palabras. | Me ha parecido que son las nueve y media. | El cine está al lado del banco. || Han gir en mening med to sider, ikke bare «bra».
@ Foran et maleri på museet.
Amina: No lo entiendo.
Guía: …
= No hace falta entenderlo todo. ¿Qué es lo primero que ve? | Entonces es mejor que se vaya a casa. | Lo entiendo, el metro está lleno. || En god guide begynner med det du ser, ikke med fasiten.
@ Mateo presenterer et bilde for klassen.
Compañera: ¿Y por qué crees que la figura del fondo está sola?
Mateo: …
= No estoy seguro, pero la luz la separa de los demás. | Porque sí, no hay más preguntas. | El fondo del mar está muy lejos. || Forsiktig tolkning med belegg i bildet: lyset.
@ De skal velge film.
Andrés: ¿La vemos doblada o con subtítulos?
Camila: …
= Con subtítulos. Quiero oír las voces de verdad. | Doblada por la mitad, como una servilleta. | Sí, me encanta el cine. || <Doblada> = dubbet, men <doblar> betyr også å brette.
@ Thiago har sett et selvportrett.
Profesora: ¿Qué te transmite?
Thiago: …
= Me inquieta. Me mira como si supiera algo de mí. | Me transmite el correo todos los lunes. | Es de la profesora de al lado. || <¿Qué te transmite?> = hva formidler det til deg? Svar med en følelse og en grunn.`);
ferd({ id: "es12-cinearte", kap: "Litteratur, film og kunst", navn: "Film og kunst", ikon: "🎬", om: "Guernica, Frida Kahlo, veggmaleriene i Mexico og film på spansk. Du lærer å beskrive, tolke og si hva du opplevde.",
  forklar: () => [
    { t: "Når du presenterer et bilde eller en film, kan du følge fire steg:", f: F.flyt(["Fakta: hvem, når, hvor", "Hva du ser", "Hva det kan bety", "Hva det gjør med deg"]) },
    { t: "Å plassere ting i et bilde:", f: tab([["Spansk", "Norsk"], ["<en primer plano>", "i forgrunnen"], ["<al fondo>", "i bakgrunnen"], ["<a la izquierda>", "til venstre"], ["<en el centro hay …>", "i midten er det …"]]) },
    { t: "Noen holdepunkter i kunsten og filmen:", f: F.tidslinje([[1937, "Guernica"], [1940, "El sueño, Frida Kahlo"], [1981, "Guernica til Madrid"], [2018, "Roma"]]) },
    { t: "Det som setter deg i en stemning, er subjektet. Du er den det skjer med: <me>.", f: linjer([["Los colores", ["me", "lilla", "jeg"], ["inquietan", "bla", "flertall"], "."], ["La música", ["me", "lilla", "jeg"], ["emociona", "bla", "entall"], "."]]) },
    { t: "Unngå <es bonito>. Pek på noe i verket, og si hva det gjør med deg: <La luz viene de arriba y me da sensación de cárcel.>", f: feilrett([["Es muy bonito.", "Los grises me hacen pensar en una foto antigua."]]) }
  ],
  oppgave: grader([
    [CAO.par(4), CAO.b, forst(CAS, 0, 10), B.fyll(CAB), les(CAT)],
    [CAO.par(5), CAO.a, forst(CAS, 2, 17), B.fyll(CAB), CAV.bygg, replikk(CAR), les(CAT)],
    [CAD.par(4), av(CAS), av(CAS), B.velg(CAB), CAV.bygg, replikk(CAR), les(CAT)],
    [CAD.b, av(CAS), B.rett(CAB), B.bygg(CAB), CAV.skriv, replikk(CAR), les(CAT)],
    [CAD.a, av(CAS), B.rett(CAB), B.flere(CAB), CAV.skriv, CAV.skriv, les(CAT)]]) });
}
