/* Skolen: spansk, VG2. Historien. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-12.js. */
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

/* ---------- Oppgaver til en tegning ----------  «1-3 X …»: grad 1 til 3, og så slaget. Tegningen vises uten navn.
   X delen | setningen | på norsk || hvorfor     S påstand | V eller F || hvorfor     G norsk | setning med [riktig|feil|feil] || regel     O norsk | spansk (som i obank) | ekstra brikker || regel (bygges på grad 3 og 4, skrives på grad 5) */
const bildeopp = (bilde, tekst) => { const l = L(tekst).map(x => { const m = /^(\d)-(\d) ([XSGO]) (.+)$/.exec(x), [a, h] = m ? del(m[4], "||") : [], d = a ? del(a) : []; if (!h || d.length < 2) throw new Error("Bildeoppgave: " + x); return { fra: +m[1], til: +m[2], k: m[3], d, h, o: m[3] === "O" && OV(obank(m[4])) }; });
  return (r, n) => { const x = r.av(l.filter(y => y.fra <= n && n <= y.til)), [a, b, c] = x.d; if (x.k === "X") return { type: "trykk", bilde, svar: a, sp: `Les, og trykk på det som passer.\n\n<${b}>`, losning: [{ t: `<${b}> (${c})` }, { t: x.h }], hint: "Let etter ett eller to ord du kjenner. De holder ofte." };
    const fig = F.bilde(bilde); if (x.k === "S") return { type: "valg", sp: `<¿Verdadero o falso?>\n\n<${a}>`, valg: TF.slice(0, 2), svar: b === "V" ? TF[0] : TF[1], losning: x.h, ...ES, fig, hint: "Finn det setningen handler om, i bildet." };
    return x.k === "G" ? FY(`${sp("fyll", n)} «${a}»`, b, [{ t: `<${hel(b)}> (${a})` }, { t: x.h }], { fig, hint: hj("fyll", n, "Se på bildet, og les den norske setningen en gang til.") }) : { ...x.o[n > 4 ? "skriv" : "bygg"](r, n), fig }; }; };
// Omtrent hver femte oppgave handler om en tegning
const medBilde = (b, g, p = .2) => b ? (n, r) => r.sjanse(p) ? r.av([].concat(b))(r, n) : g(n, r) : g;

/* ==================== Historie: republikken, borgerkrigen og Franco ====================
   Republikken 14. april 1931. Kuppet 17.–18. juli 1936. Krigen slutt 1. april 1939. Franco død 20. november 1975.
   Drept bak fronten i krigen: rundt 100 000 på opprørernes side og rett under 50 000 på republikkens (Casanova, Espinosa, Ledesma). I tillegg titusener henrettet etter krigen. Flukten til Frankrike i 1939: 400 000–500 000 (BNE).
   Gernika 26. april 1937: tallet på døde er omstridt (baskiske myndigheter den gang 1654, historikere i dag 120–300). Nordmenn i De internasjonale brigadene: vel 200. Misiones Pedagógicas 1931–1936, Museo del Pueblo fra 1932. */
const RPO = PAR(parbank(`la guerra civil = borgerkrigen
la república = republikken
el rey = kongen
el golpe de Estado = statskuppet
el bando = siden (i en krig)
el ejército = hæren
la dictadura = diktaturet
la derrota = nederlaget
la victoria = seieren
el bombardeo = bombingen
la censura = sensuren
el hambre = sulten
la libertad = friheten
el maestro = læreren
la huida = flukten
el exilio = eksilet
la represión = undertrykkelsen
fusilar = skyte (henrette)
la fosa común = massegraven
la posguerra = etterkrigstiden
el voluntario = den frivillige
la reforma agraria = jordreformen
el bando sublevado = opprørssiden
el vencido = den som tapte`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const RPD = PAR(parbank(`la república = un Estado sin rey
la guerra civil = una guerra entre personas del mismo país
el golpe de Estado = tomar el poder por la fuerza
la dictadura = una sola persona o grupo manda sin elecciones libres
la censura = el control de lo que se puede publicar
el exilio = vivir fuera porque en tu país corres peligro
la posguerra = los años que siguen a una guerra
el bombardeo = un ataque desde el aire
la fosa común = un lugar donde se entierra a muchas personas sin nombre
la derrota = lo contrario de la victoria
el voluntario = alguien que va sin que nadie lo obligue
la reforma agraria = repartir la tierra de otra manera`), { par: "<Relaciona cada palabra con su definición.>", a: "<¿Qué palabra es?>", b: "<¿Qué significa?>" }, "", "Er det et sted, en hendelse, en person eller en måte å styre på?");
const RPB = bank(`La República [empezó|empezaba|empiece] el 14 de abril de 1931. | Republikken begynte 14. april 1931. | fortid
En los pueblos [había|habían|hubieron] muchas personas que no sabían leer. | I landsbyene var det mange som ikke kunne lese. | hay
La guerra [duró|duraba|dure] casi tres años. | Krigen varte i nesten tre år. | fortid
Mi bisabuelo [tenía|tuvo|tenga] diecisiete años cuando lo llamaron al frente. | Oldefaren min var sytten år da han ble sendt til fronten. | bakgrunn
La ciudad [fue bombardeada|fue bombardeado|era bombardeando] un lunes de mercado. | Byen ble bombet en mandag, på torgdagen. | passiv
Muchas familias [se dividieron|se dividió|dividieron se] por la guerra. | Mange familier ble splittet av krigen. | person
Cuando llegaron a la frontera, ya [había caído|ha caído|caiga] Barcelona. | Da de kom til grensen, hadde Barcelona alt falt. | for
En la escuela nadie [hablaba|hablaban|hable] de la guerra. | På skolen snakket ingen om krigen (i alle de årene). | bakgrunn
Franco [gobernó|gobernaba|gobierne] hasta su muerte, en 1975. | Franco styrte til han døde i 1975. | fortid
Prohibieron que se [enseñara|enseñó|enseñaba] en catalán. | De forbød at det ble undervist på katalansk. | konj
Las cartas pasaban por la censura antes de que las [leyera|leyó|leía] la familia. | Brevene gikk gjennom sensuren før familien leste dem. | konj
Huyeron sin que los vecinos se [dieran|dieron|daban] cuenta. | De flyktet uten at naboene merket det. | konj
Si no [hubieran recibido|habrían recibido|recibieron] ayuda de fuera, la guerra habría sido distinta. | Hvis de ikke hadde fått hjelp utenfra, ville krigen ha vært annerledes. | tapt
No he encontrado a nadie que lo [contara|contó|contaba] todo. | Jeg har ikke funnet noen som fortalte alt. | konj | | haya contado`, {
  fortid: "En hel periode eller hendelse sett utenfra, med start eller slutt: <indefinido>.", hay: "<Había> står alltid i entall når det betyr «det var».", bakgrunn: "Alder, vaner og slik det pleide å være: <imperfecto>.", passiv: "<Ser> + partisipp som retter seg etter <la ciudad>: <fue bombardeada>.", person: "<Muchas familias> er flertall.", for: "Det som hadde skjedd før noe annet i fortiden: <había> + partisipp.",
  konj: "Etter <prohibir que>, <antes de que>, <sin que> og <no … nadie que> kommer konjunktiv. Når fortellingen er i fortid, blir det <imperfecto de subjuntivo>.", tapt: "<Si> + <hubieran> + partisipp, så <habría> + partisipp." });
const RPV = OV(obank(`Kongen forlot landet. | El rey se fue del país. = El rey dejó el país. = El rey salió del país. = El rey abandonó el país. = El rey se marchó del país. | dejaba / de || En enkelt hendelse: <indefinido>.
Krigen begynte i 1936. | La guerra empezó en 1936. = La guerra comenzó en 1936. = La guerra estalló en 1936. | empezaba / a || <Empezar>, <comenzar> og <estallar> kan alle brukes.
Det var ikke mat. | No había comida. = No había nada de comer. = No había nada para comer. = Faltaba comida. | era / hubo || Slik var situasjonen: <no había>.
Mange flyktet til Frankrike. | Muchos huyeron a Francia. = Muchas personas huyeron a Francia. = Mucha gente huyó a Francia. = Muchos escaparon a Francia. = Muchos huyeron hacia Francia. | huían / en || <Huir a> = flykte til.
Oldemoren min kunne ikke lese. | Mi bisabuela no sabía leer. | podía / supo || Kunne = ha lært: <saber>.
Brødrene kjempet på hver sin side. | Los hermanos lucharon en bandos distintos. = Los hermanos lucharon en bandos diferentes. = Los hermanos lucharon en bandos opuestos. = Los hermanos luchaban en bandos distintos. = Los hermanos combatieron en bandos distintos. = Los hermanos pelearon en bandos distintos. | otros / por || <En bandos distintos> = på ulike sider.
De forbød bøkene hans. | Prohibieron sus libros. = (Ellos) prohibieron sus libros. = Se prohibieron sus libros. = Sus libros fueron prohibidos. | suyos / prohibían || <Sus> + flertall.
Familien snakket aldri om det. | La familia nunca hablaba de eso. = La familia no hablaba nunca de eso. = La familia nunca habló de eso. = La familia no habló nunca de eso. = La familia nunca hablaba de ello. = La familia nunca habló de ello. = La familia jamás hablaba de eso. = La familia nunca hablaba de esto. | siempre / sobre || <Hablar de> = snakke om.
Hvis de ikke hadde flyktet, ville de ha blitt fengslet. | Si no hubieran huido, los habrían encarcelado. = Si no hubieran huido, los habrían metido en la cárcel. = Si no hubiesen huido, los habrían encarcelado. = Si no hubieran huido, habrían sido encarcelados. = Si no hubieran escapado, los habrían encarcelado. = Si no hubieran huido, los hubieran encarcelado. = Si no hubieran huido, habrían ido a la cárcel. = Si no hubieran huido, habrían acabado en la cárcel. | habría / había || <Si> + <hubieran> + partisipp, så <habrían>.`));
const RPS = spm(`A Når ble den andre spanske republikken erklært? | 1931 || 14. april, etter et kommunevalg der republikanerne vant i de store byene. Kong Alfons 13. reiste ut av landet.
A Hvilket år begynte den spanske borgerkrigen? | 1936 || En del av hæren gjorde opprør 17. og 18. juli. Kuppet mislyktes i Madrid og Barcelona, og da ble det krig.
A Hvilket år sluttet borgerkrigen? | 1939 || 1. april. Fem måneder senere begynte andre verdenskrig.
A Når døde Franco? | 1975 || 20. november. Han hadde styrt Spania i nesten førti år.
v Hvem hjalp opprørerne under Franco med fly og soldater? | Tyskland og Italia | Sovjetunionen og Mexico | Norge og Sverige | Frankrike og USA || Sovjetunionen solgte våpen til republikken, og Mexico støttet den. Storbritannia og Frankrike holdt seg utenfor.
v Hva var De internasjonale brigadene? | frivillige fra mange land som kjempet for republikken | soldater fra FN som skulle holde partene fra hverandre | en italiensk hæravdeling | leger fra Røde Kors || Minst 35 000, og vel 200 av dem var nordmenn.
v Hva ønsket republikken å endre i 1931? | skolen, jorda og kirkens makt | språket, maten og klærne til folk | kalenderen og pengene | grensen mot Portugal || Mange syntes det gikk for fort, andre at det gikk for sakte. Landet ble mer og mer splittet.
s Under Franco var bare kastiljansk (spansk) tillatt som språk i skolen og i offentlige kontorer. | V || Katalansk, baskisk og galisisk ble presset ut av det offentlige livet, og mest strengt i de første tiårene.
s Det ble drept sivile bak fronten på begge sider i borgerkrigen. | V || Ja: rundt 100 000 i opprørernes sone og nesten 50 000 i republikkens, blant dem nesten 7000 prester, munker og nonner. Etter krigen fortsatte regimet å henrette motstandere.
V ¿Qué poeta fue asesinado en agosto de 1936, cerca de Granada? | Federico García Lorca | Antonio Machado | Pablo Neruda | Rubén Darío || Han ble skutt av opprørerne og er aldri blitt funnet. Machado døde i eksil i Frankrike i februar 1939.
V ¿Qué fue «la posguerra» para muchas familias? | años de hambre y miedo | años de viajes y fiestas | un periodo sin trabajo en el campo | una guerra en otro país || 1940-årene kalles <los años del hambre>. Maten ble rasjonert til 1952.
V ¿Qué cambió en los años sesenta? | Llegaron el turismo y las fábricas. | Hubo elecciones libres. | Volvió a España el rey Alfonso XIII. | Empezó otra guerra civil. || Økonomien vokste, og over en million spanjoler dro til Tyskland, Frankrike og Sveits for å arbeide. Diktaturet besto.
F ¿Qué no estaba permitido durante la dictadura? | fundar un partido político ; hacer una huelga | ir a misa ; casarse por la Iglesia || Partier, streiker og frie fagforeninger var forbudt. Kirken hadde derimot en sterk stilling.
C ¿Antes, durante o después de la guerra? | antes: el rey se va ; las mujeres votan por primera vez / durante: bombardean Gernika ; llegan las Brigadas Internacionales / después: se raciona el pan ; llegan millones de turistas || 1931–1936, 1936–1939 og 1939 og framover.
R Ordena los hechos. | Se proclama la República. / El ejército da un golpe de Estado. / Bombardean Gernika. / Franco gana la guerra. / Muere Franco. || 1931, 1936, 1937, 1939 og 1975.
P Relaciona la persona con la frase. | Alfonso XIII = Dejó España en 1931. / Clara Campoamor = Defendió el voto de las mujeres. / Franco = Gobernó de 1939 a 1975. / Picasso = Pintó el *Guernica* en París. || Bildet ble vist på verdensutstillingen i Paris i 1937.
M Trykk på setningen som er en **vurdering**, ikke et faktum. | La guerra empezó en julio de 1936. / El golpe fracasó en Madrid. / La guerra se habría podido evitar. / Miles de niños fueron enviados a otros países. | 2 || Kanskje, kanskje ikke: Historikere er uenige. De tre andre kan dokumenteres.
G Un testimonio. | Yo [tenía|tuve|tendría] siete años. Una noche mi madre nos [despertó|despertaba|despierte] y nos dijo que [cogiéramos|cogimos|cogíamos] los abrigos. No volvimos a esa casa hasta que yo [cumplí|cumpla|cumpliera] treinta. || Alder: <tenía>. Hendelsen: <despertó>. Beskjeden om hva de skulle gjøre: <dijo que cogiéramos>. <Hasta que> om noe som faktisk skjedde: <cumplí>.
V «Los dos bandos eran iguales.» ¿Qué respondería un historiador? | Hubo crímenes en los dos, pero uno dio un golpe contra un gobierno elegido. | Sí, porque los soldados llevaban uniforme. | No, porque en uno de los dos bandos no murió nadie. | No se puede saber nada, porque no hay documentos. || Man kan erkjenne overgrep på begge sider og samtidig skille mellom en valgt regjering og et militærkupp som endte i diktatur.
S Cuando terminó la guerra, terminó también la represión. | F || Titusener ble henrettet etter krigen, og hundretusener satt i fengsel eller leirer.
V ¿Por qué discuten todavía los españoles sobre esta historia? | Muchas familias siguen buscando a sus muertos. | Nadie ha escrito libros sobre el tema. | La guerra terminó hace diez años. | Los archivos están en noruego. || Tusenvis ligger fortsatt i massegraver, og oldebarna leter.`);
const RPT = tekster(`# Un Velázquez en la plaza
~ la mula = muldyret · el lienzo = lerretet, maleriet · el alcalde = ordføreren · analfabeto = som ikke kan lese · la aldea = den lille landsbyen
En 1931 casi una de cada tres personas adultas en España no sabía leer. En muchas aldeas no había luz, ni carretera, ni maestro. La República quiso cambiarlo y construyó miles de escuelas. Pero también tuvo una idea más rara: llevar el museo a los pueblos.

Las llamaron Misiones Pedagógicas. Eran grupos de estudiantes, profesores y artistas que llegaban en camión y, cuando se acababa el camino, en mula. Traían libros, un gramófono, un teatro y un proyector de cine. Y traían cuadros: copias a tamaño real de Velázquez, Goya o El Greco. Las colgaban en el ayuntamiento o en la escuela, y un joven las explicaba.

No todos lo aplaudieron. Algunos decían que la gente necesitaba pan y no películas. Otros desconfiaban de esos señoritos de ciudad. Imaginemos a una campesina que nunca había visto un cuadro. Mira un buen rato el retrato de un rey y dice: «Pobre, qué mal duerme».

La guerra acabó con todo en 1936. Muchos de aquellos misioneros terminaron en el exilio o en la cárcel. En algunos pueblos, los libros siguieron escondidos detrás de la harina.
V ¿Qué eran las Misiones Pedagógicas? | grupos que llevaban cultura a los pueblos | escuelas religiosas para niños en África | soldados de la República | una película de 1931 || <Estudiantes, profesores y artistas> med bøker, film og malerier.
V ¿Cómo llegaban a las aldeas sin carretera? | en mula | en tren | en avión | en barco || <Cuando se acababa el camino, en mula.>
V ¿Qué cuadros llevaban? | copias de obras famosas | los cuadros originales del museo | fotos de la familia | cuadros de los campesinos || <Copias a tamaño real> = kopier i full størrelse.
V ¿Qué crítica se cita en el texto? | que la gente necesitaba comer, no ver cine | que los cuadros eran demasiado pequeños | que las mulas eran muy lentas para llevar libros | que los libros estaban en francés || <La gente necesitaba pan y no películas.>
V ¿Qué muestra la frase «Pobre, qué mal duerme»? | Ve al rey como a una persona corriente. | No le gusta nada la pintura en general. | Quiere comprar el cuadro para su casa. | Conoce personalmente a la familia real. || Hun legger merke til det trette ansiktet, ikke til tittelen. Kvinnen er diktet opp: <imaginemos> = la oss tenke oss.
V ¿Por qué estarían los libros «escondidos detrás de la harina»? | Tenerlos podía ser peligroso. | No había otro sitio seco. | Los ratones comían papel. | Ya nadie quería leerlos. || Etter krigen kunne «feil» bøker føre til straff. Noen tok vare på dem likevel.

# Lunes de mercado
~ la feria = markedet · la campana = kirkeklokka · el corresponsal = korrespondenten · el refugio = tilfluktsrommet · el humo = røyken
El 26 de abril de 1937 era lunes, y los lunes había mercado en Gernika. La villa vasca, de unos siete mil habitantes, estaba lejos de la primera línea, pero llena de refugiados y de campesinos que habían venido a vender.

Hacia las cuatro y media de la tarde sonaron las campanas. Los aviones eran de la Legión Cóndor alemana y de la aviación italiana, aliadas de Franco. Los ataques duraron más de tres horas. Casi todo el centro ardió. El puente, que era importante para los soldados, quedó en pie.

Al día siguiente, el bando sublevado dijo que los propios vascos habían quemado la villa. Pero aquella noche habían llegado varios periodistas extranjeros. Uno de ellos, George Steer, envió su crónica a Londres y a Nueva York. La leyó medio mundo. En París la leyó un pintor que tenía un encargo y ninguna idea.

¿Cuántos murieron? El gobierno vasco habló entonces de más de mil seiscientas personas. Los historiadores dan hoy cifras bastante más bajas, de entre ciento veinte y trescientas. Saberlo con exactitud es imposible. Lo que no se discute es qué se estaba probando aquel lunes: cómo se destruye una ciudad desde el aire.
V ¿Por qué había tanta gente en Gernika aquel día? | Era día de mercado y había refugiados. | Había una fiesta religiosa muy importante. | Había elecciones en todo el país. | Iban a inaugurar un puente. || <Los lunes había mercado>, og byen var full av flyktninger.
V ¿De quién eran los aviones? | de alemanes e italianos | del ejército de la República | de los ingleses | de los rusos || <La Legión Cóndor alemana y la aviación italiana>, på Francos side.
V ¿Qué versión dio el bando sublevado? | que los vascos habían quemado la villa | que había sido un accidente de un avión inglés | que habían atacado el puente | que no había pasado nada || De skyldte på ofrene. Journalistene som var der, kunne fortelle noe annet.
S El puente fue destruido. | F || <El puente … quedó en pie.> Det er rart hvis broen var målet.
V ¿Quién era el pintor de París? | Picasso | Dalí | Miró | Goya || Han hadde fått i oppdrag å male et stort bilde til verdensutstillingen. <Guernica> ble ferdig på rundt fem uker.
V ¿Qué explica el texto sobre el número de muertos? | Las cifras cambian según quién y cuándo las da. | Murieron exactamente mil seiscientas personas. | Los historiadores nunca lo han estudiado. | No murió nadie, según los periodistas. || Teksten sier hvem som står bak hvert tall, og at det aldri kan bli helt sikkert.

# Tabaco y papel
~ la trinchera = skyttergraven · el papel de fumar = sigarettpapir · el alto el fuego = våpenhvilen · el sargento = sersjanten · de parte de = fra
*Este cuento es inventado, pero en la guerra civil hubo intercambios así.*

En aquel frente de Aragón no pasaba nada desde hacía meses. Entre las dos trincheras había doscientos metros de piedras y un burro que pertenecía a los dos ejércitos, o a ninguno.

Los de un lado tenían tabaco, porque venía de Canarias. Los de enfrente tenían papel de fumar, porque las fábricas estaban en su zona. Un soldado lo pensó y gritó: «¡Eh! ¿Tenéis papel?».

El martes se encontraron a mitad de camino. Eran dos chicos de diecinueve años. Se dieron la mano como si fueran a vender una vaca.

—¿De dónde eres?
—De Calatayud.
—Mi tía vive allí. Tiene una panadería.
—¿La Pascuala? Me debe dos pesetas.

Fumaron sin hablar de la guerra. El de Calatayud preguntó si la panadería seguía abierta. El otro no lo sabía. Quedaron en verse el martes siguiente.

El domingo llegó un sargento nuevo y dio una orden. El martes, nadie gritó. El burro cruzó el campo muy despacio, se paró en medio y esperó. Dicen que estuvo allí hasta la noche.
V ¿Qué les faltaba a los soldados de cada lado? | a unos, papel; a otros, tabaco | a todos, comida y agua | a unos, armas; a otros, botas de invierno | a todos, un burro || De hadde hver sin halvdel av en sigarett.
V ¿Dónde se encontraron los dos chicos? | entre las dos trincheras | en una panadería | en Calatayud | en una fábrica || <A mitad de camino.>
V ¿Qué tenían en común? | Conocían a la misma mujer. | Eran hermanos. | Los dos vendían vacas antes de la guerra. | Eran de Canarias. || Tanten til den ene var bakeren den andre kjente, <la Pascuala>.
V «Como si fueran a vender una vaca.» ¿Qué tono da esta frase? | cotidiano, casi cómico | violento y oscuro | muy romántico | científico || De oppfører seg som to naboer på torget, midt i en krig.
V ¿Qué pasó el segundo martes? | No hubo encuentro. | Se encontraron otra vez. | El burro murió. | Terminó la guerra. || Sersjanten ga en ordre. Teksten sier ikke hvilken, men vi forstår det.
V ¿Qué puede representar el burro que espera? | La paz sencilla que ya no llega. | La victoria de uno de los bandos. | El miedo del sargento a los animales. | El comienzo de una gran amistad. || Eselet går fortsatt mellom sidene, men ingen kommer. Andre tolkninger er mulige når du kan begrunne dem.

# Hermanos por culpa del censor
~ el censor = sensoren · doblar = dubbe · el beso = kysset · el adulterio = utroskapen · la escena = scenen
Mi abuela iba al cine todos los domingos. Era el año 1954 y en el pueblo no había mucho más. «Las películas daban saltos», cuenta. «Él se acercaba a ella, se acercaba, se acercaba… y de repente estaban desayunando.»

Durante la dictadura, una oficina revisaba cada película, cada libro, cada canción. Se cortaban los besos largos, las críticas al ejército, las palabras que molestaban a la Iglesia. Como casi todo el cine extranjero se doblaba, también se podían cambiar los diálogos.

El caso más famoso es el de *Mogambo*. En la película, una mujer casada se enamora de un cazador. Un adulterio no podía ser. Los censores decidieron que el matrimonio fuera, en la versión española, una pareja de hermanos. El problema es que los «hermanos» dormían juntos y se miraban de una manera extraña. Para evitar un pecado, inventaron otro peor.

Nos reímos mucho con la historia. Luego mi abuela se puso seria. «Tu abuelo escribió un cuento sobre una huelga», me dijo. «Con ese no se rio nadie.» Me enseñó una carpeta. Arriba, con lápiz rojo, alguien había puesto una sola palabra: «No».
V ¿Por qué «daban saltos» las películas? | Porque habían cortado escenas. | Porque el proyector era malo. | Porque eran películas de acción. | Porque la abuela se dormía. || Kysset var klippet bort. Plutselig satt de ved frokosten.
V ¿Qué cosas se cortaban? | besos largos y críticas al ejército | escenas de comida | paisajes de África sin personas | escenas con niños || Også ord som irriterte kirken.
V ¿Qué cambiaron en *Mogambo*? | Convirtieron a un matrimonio en hermanos. | Quitaron a todos los cazadores. | Cambiaron África por España. | Añadieron una boda al final. || De slapp utroskapen, men fikk noe langt merkeligere.
V ¿Por qué era fácil cambiar los diálogos? | Porque las películas se doblaban al español. | Porque los actores eran todos españoles. | Porque las películas de entonces eran mudas. | Porque el público no escuchaba. || Når stemmene uansett blir spilt inn på nytt, kan man si hva man vil.
V ¿Por qué cambia el tono en el último párrafo? | La censura también afectó a su propia familia. | La abuela quiere ir otra vez al cine. | El abuelo escribió una comedia de mucho éxito. | La autora ha perdido la carpeta del abuelo. || Fra morsomme klipp til en fortelling som aldri ble trykt.
V ¿Qué efecto tiene terminar con la palabra «No»? | Muestra, sin explicarlo, cómo funcionaba el poder. | Demuestra que el cuento era malo de verdad. | Indica que la abuela no quiere hablar más. | Significa que la huelga no existió. || Ett ord med rød blyant var nok. Teksten trenger ikke å forklare mer.

# La foto de la boda
~ el desván = loftet · el frente = fronten · la trenza = fletta · en voz baja = lavt, med lav stemme · la placa = platen, minneplaten
En casa de mi bisabuela hay una foto de una boda de 1935. Salen todos: los novios, los padres, una niña con trenzas que es ella. Y dos hermanos del novio, Manuel y Rafael, cogidos del hombro.

Un año después, Manuel estaba en el ejército de Franco y Rafael en el de la República. No fue una decisión heroica. Manuel estaba haciendo la mili en Sevilla, que cayó en manos de los sublevados el primer día. Rafael trabajaba en Madrid. «Si hubiera sido al revés», decía mi bisabuela, «habría sido al revés».

Manuel volvió. Rafael, no. En el pueblo pusieron una placa en la iglesia con los nombres de los caídos. Los caídos de un lado. De Rafael se hablaba en la cocina y en voz baja, y cuando entraba un niño se hablaba del tiempo.

Manuel vivió hasta 1988. Todos los años, el día del cumpleaños de su hermano, ponía un plato más en la mesa. Nunca dijo por qué. Nadie se lo preguntó nunca, porque lo sabíamos todos.

*Lucía, 17 años, Sevilla*
V ¿Qué se ve en la foto? | una boda familiar antes de la guerra | a dos soldados en el frente de Madrid en 1937 | la placa de una iglesia | el cumpleaños de Rafael || 1935, året før krigen.
V ¿Por qué luchó cada hermano en un bando distinto? | por el lugar donde estaban | por una discusión en la boda de 1935 | porque odiaban a su padre | por dinero || Den ene var i Sevilla, den andre i Madrid.
V «Si hubiera sido al revés, habría sido al revés.» ¿Qué quiere decir? | Fue la casualidad, no la ideología. | La foto está puesta al revés. | Los dos querían cambiar de ciudad. | Rafael era más valiente que Manuel. || <Al revés> = omvendt. Hadde de byttet by, hadde de byttet side.
V ¿Qué nombres había en la placa? | solo los de un bando | los de los dos bandos | solo el de Rafael | los de los novios || <Los caídos de un lado.> De som tapte, ble ikke nevnt.
V ¿Qué hacían los mayores cuando entraba un niño? | cambiaban de tema | le enseñaban la foto de la boda | cerraban la puerta | le contaban la verdad || <Se hablaba del tiempo.>
V ¿Por qué ponía Manuel un plato más? | para recordar a su hermano muerto | porque siempre venía un invitado | porque comía mucho ese día | porque se equivocaba al contar || Det var hans stille måte å minnes Rafael på, på bursdagen hans.
V ¿Qué muestra el final sobre el silencio? | Todos sabían, pero nadie hablaba. | Nadie en la familia sabía la historia. | Manuel lo había contado muchas veces. | A los jóvenes no les interesaba nada. || Tausheten etter krigen var ikke uvitenhet. Alle visste.`);
const RPR = samtaler(`@ Jonas har lest om Gernika.
Jonas: ¿Por qué dice este libro 1 654 muertos y este otro menos de 300?
Profesora: …
= Mira el año y la fuente de cada cifra. | Porque uno de los libros es más gordo. | Porque el pueblo ahora es más grande. || Det ene er det baskiske styrets tall fra 1937, det andre er fra nyere forskning.
@ Lucía og læreren.
Lucía: En mi casa no se habla de la guerra. ¿Le pregunto a mi abuelo?
Profesor: …
= Pregúntale con calma. Si no quiere hablar, respétalo. | Sí, grítale hasta que lo cuente todo. | No, tu abuelo no sabe español. || Noen har ventet hele livet på å bli spurt. Andre orker ikke.
@ To elever diskuterer.
Hugo: Mi bisabuelo luchó con Franco. ¿Era mala persona?
Lucía: …
= No lo sé. A muchos los llamaron sin preguntarles. ¿Qué sabes de él? | Sí, todos los que llevaban bigote lo eran. | Franco nació en Galicia en 1892. || Hun dømmer ikke et menneske hun ikke kjenner, men spør videre.
@ Amina leser et brev fra 1940.
Amina: «Aquí estamos todos muy bien y comemos de todo.» ¡Qué suerte!
Profesora: …
= Piensa en quién más leía la carta antes que la familia. | Sí, en 1940 la comida era buenísima. | La carta está escrita con tinta azul. || Brevene ble sensurert. Folk skrev ikke at de sultet.
@ På museet.
Visitante: ¿Y Noruega qué tuvo que ver con esa guerra?
Guía: …
= Fueron más de doscientos voluntarios, y se recogió dinero para un hospital. | Nada, Noruega no existía todavía. | Los noruegos ganaron la guerra en 1939. || <¿Qué tuvo que ver?> = hva hadde det med saken å gjøre? Norge og Sverige drev et feltsykehus i Alcoy.`);
const BRP = bildeopp("es-barco", `1-2 X barco | Ha necesitado un mes para llegar hasta aquí. | Det har brukt en måned på å komme hit. || Skipet: <el barco>.
1-3 X muelle | Aquí la gente los espera y los saluda con la mano. | Her venter folk på dem og vinker. || Kaia: <el muelle>.
2-4 X cerros | Las casas de colores suben hasta lo más alto. | De fargerike husene klatrer helt til topps. || Åsene: <los cerros>. Valparaíso er bygd i bratte bakker.
2-4 X pasajeros | Habían perdido la guerra, pero no las ganas de vivir. | De hadde tapt krigen, men ikke lysten til å leve. || Passasjerene: <los pasajeros>.
3-5 X pasajeros | Meses antes, muchos estaban en campos de refugiados en Francia. | Noen måneder tidligere var mange av dem i flyktningleirer i Frankrike. || Passasjerene: <los pasajeros>.
3-5 X muelle | Para los que bajaban, era el primer trozo de Chile. | For dem som gikk i land, var det den første biten av Chile. || Kaia: <el muelle>.
1-3 S El barco llega casi vacío. | F || Det står folk tett i tett på dekk: <va lleno>.
2-4 S Los pasajeros ya han bajado a tierra. | F || De er fortsatt om bord: <siguen a bordo>.
3-5 S Para los pasajeros, esta llegada significa el final del exilio. | F || De er trygge, men eksilet varte så lenge de ikke kunne reise hjem til Spania.
1-3 G Skipet kommer fra Frankrike. | El barco viene [de|a|en] Francia. || <Venir de> = komme fra.
2-4 G Folk venter på passasjerene på kaia. | La gente espera [a|en|con] los pasajeros en el muelle. || Når objektet er mennesker, settes <a> foran: <espera a los pasajeros>.
3-5 G De var glade for at noen ventet på dem. | Se alegraron de que alguien los [esperara|espera|esperará]. || Følelse gir konjunktiv, og <se alegraron> er fortid: <esperara>.
4-5 G Hvis de hadde blitt i Spania, ville mange ha havnet i fengsel. | Si se [hubieran|habrían|han] quedado en España, muchos habrían acabado en la cárcel. || Noe som ikke skjedde: <si> + <hubieran> + partisipp.
3-5 O Skipet kom til Chile i september. | El barco llegó a Chile en septiembre. = En septiembre el barco llegó a Chile. = En septiembre llegó el barco a Chile. = En septiembre llegó a Chile el barco. = Llegó el barco a Chile en septiembre. = El barco llegó en septiembre a Chile. | llega || En hendelse som skjedde én gang: <llegó>.
4-5 O De hadde forlatt alt i Spania. | (Ellos) [habían dejado/habían abandonado] todo en España. = (Ellos) lo habían dejado todo en España. = En España (ellos) [habían dejado/lo habían dejado] todo. | han/dejada || Det skjedde før ankomsten: <habían> + partisipp.
4-5 O Mange kunne ikke reise hjem før Franco døde. | Muchos no [pudieron/podían] [volver/regresar] a [casa/España/su país] hasta [que murió Franco/que Franco murió/que no murió Franco/la muerte de Franco/después de la muerte de Franco]. = Muchos no [pudieron/podían] [volver/regresar] hasta [que murió Franco/que Franco murió]. | muriera/desde || «Ikke før» heter <no … hasta que>. Det har alt skjedd, så verbet står i vanlig fortid: <murió>.`);
ferd({ id: "es12-republica", kap: "Historien", navn: "Republikken og borgerkrigen", ikon: "🕊️", om: "Spania fra 1931 til 1975: republikken, krigen og diktaturet under Franco.",
  forklar: () => [
    { t: "I 1931 ble Spania en republikk. Fem år senere gjorde en del av hæren opprør mot den valgte regjeringen. Det ble borgerkrig, og deretter diktatur i 36 år.", f: F.tidslinje([[1931, "Republikken"], [1936, "Kuppet"], [1937, "Gernika"], [1939, "Franco vinner"], [1975, "Franco dør"]], { perioder: [[1939, 1975, "Diktatur", "rod"]] }) },
    { t: "To sider, og hjelp fra hver sin kant:", f: spalter([["la República", "bla", ["el gobierno elegido", "ayuda de la URSS y México", "Brigadas Internacionales"]], ["los sublevados", "oransje", ["una parte del ejército", "ayuda de Alemania e Italia", "apoyo de gran parte de la Iglesia"]]]) },
    { t: "Det ble begått overgrep mot sivile på begge sider. Drapene var flere i opprørernes sone, og undertrykkelsen fortsatte i mange år etter at krigen var slutt." },
    { t: "Nesten en halv million flyktet til Frankrike vinteren 1939. Høsten samme år kom over to tusen av dem til Chile med skipet Winnipeg. Dikteren Pablo Neruda hadde organisert reisen. Tegningen viser et skip som Winnipeg.", f: F.bilde("es-barco", { navn: true }) },
    { t: "Når du forteller historie på spansk: hendelser i <indefinido>, situasjonen i <imperfecto>, og det som hadde skjedd før, med <había>.", f: linjer([["La gente", ["tenía", "bla", "situasjon"], "hambre."], ["La guerra", ["terminó", "rod", "hendelse"], "en 1939."], ["Muchos ya", ["habían huido", "lilla", "før det"], "."]]) },
    { t: "Vær nøye med ordene. <El bando sublevado> er siden som gjorde opprør. De kalte seg selv <los nacionales>, og det er et ord med en mening i seg." }
  ],
  oppgave: medBilde(BRP, grader([
    [RPO.par(4), RPO.b, forst(RPS, 0, 10), B.fyll(RPB), les(RPT)],
    [RPO.par(5), RPO.a, forst(RPS, 2, 17), B.fyll(RPB), RPV.bygg, replikk(RPR), les(RPT)],
    [RPD.par(4), av(RPS), av(RPS), B.velg(RPB), RPV.bygg, replikk(RPR), les(RPT)],
    [RPD.b, av(RPS), B.rett(RPB), B.bygg(RPB), RPV.skriv, replikk(RPR), les(RPT)],
    [RPD.a, av(RPS), B.rett(RPB), B.flere(RPB), RPV.skriv, RPV.skriv, les(RPT)]])) });

/* ==================== Historie: veien til demokrati, og minnet ====================
   Juan Carlos konge 22. november 1975. Suárez juli 1976. Kommunistpartiet lovlig 9. april 1977. Valg 15. juni 1977. Amnestiloven 15. oktober 1977 (Ley 46/1977). Grunnloven: folkeavstemning 6. desember 1978, rundt 88 % ja.
   Kuppforsøket 23. februar 1981. Valget 28. oktober 1982. EF 1986. Minnelovene 2007 (Ley 52/2007) og 2022 (Ley 20/2022). Franco flyttet fra Cuelgamuros 24. oktober 2019. ETA drepte over 800, sluttet med vold i 2011 og oppløste seg i 2018.
   Massegraver: rundt 9500 funnet fram til 2020 (Etxeberria), over 1000 graver gjenstår (2026). Intervjuet og de andre tekstene er oppdiktet, men hendelsene rundt dem er virkelige. */
const TNO = PAR(parbank(`la democracia = demokratiet
las elecciones = valget
votar = stemme
el partido = partiet
el acuerdo = avtalen
la Constitución = grunnloven
el miedo = frykten
la memoria = minnet
la víctima = offeret
el cambio = forandringen
el pasado = fortiden
prohibido = forbudt
la transición = overgangen
el consenso = enigheten, konsensusen
la amnistía = amnestiet
la comunidad autónoma = den selvstyrte regionen
el diputado = representanten i parlamentet
legalizar = gjøre lovlig
exhumar = grave opp
los restos = levningene
pasar página = legge noe bak seg
el pacto de silencio = avtalen om å tie
el homenaje = hyllesten, minnemarkeringen
rendir cuentas = stå til ansvar`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const TND = PAR(parbank(`las elecciones = el día en que la gente elige a sus representantes
la Constitución = la ley más importante de un país
la amnistía = una ley que perdona delitos a muchas personas a la vez
el consenso = un acuerdo en el que todos ceden un poco
la transición = el paso de una situación a otra
el homenaje = un acto para recordar a alguien con respeto
legalizar = permitir algo que estaba prohibido
exhumar = sacar un cuerpo de la tierra
pasar página = dejar atrás algo difícil
la comunidad autónoma = una región con gobierno propio
el partido = un grupo político que se presenta a las elecciones
rendir cuentas = responder por lo que uno ha hecho`), { par: "<Relaciona cada expresión con su definición.>", a: "<¿Qué expresión es?>", b: "<¿Qué significa?>" }, "", "Se etter verbet i definisjonen: velge, tillate, tilgi, huske?");
const TNB = bank(`En 1977 mi abuela [votó|votaba|vote] por primera vez. | I 1977 stemte bestemoren min for første gang. | fortid
Franco murió [en|a|al] noviembre de 1975. | Franco døde i november 1975. | prep
Antes los partidos [estaban|eran|hay] prohibidos. | Før var partiene forbudt. | estar
La Constitución [fue aprobada|fue aprobado|era aprobando] en 1978. | Grunnloven ble vedtatt i 1978. | passiv
Aquella noche nadie [durmió|durmiera|durmieron] en casa. | Den natten var det ingen som sov hjemme hos oss. | fortid
El país [había cambiado|ha cambiado|cambie] mucho desde la muerte de Franco. | Landet hadde forandret seg mye siden Franco døde. | for
Todos tenían miedo de que [volviera|volvió|volvía] la dictadura. | Alle var redde for at diktaturet skulle komme tilbake. | konj
El acuerdo permitió que los presos políticos [salieran|salieron|salían] de la cárcel. | Avtalen gjorde at de politiske fangene fikk komme ut av fengselet. | konj
Las familias piden que se [abra|abre|abrirá] la fosa. | Familiene ber om at graven blir åpnet. | konj
Hay gente que preferiría que no se [hablara|habla|hablaba] de eso. | Det finnes folk som helst ville at man ikke snakket om det. | konj
Le preguntaron si [había sentido|sienta|ha sentir] miedo. | De spurte henne om hun hadde vært redd. | for
Si el golpe [hubiera triunfado|habría triunfado|triunfó], ¿qué habría pasado? | Hvis kuppet hadde lykkes, hva ville ha skjedd? | tapt
Por mucho que [insistiera|insista|insistiría], su padre no le contó nada. | Uansett hvor mye hun maste, fortalte faren henne ingenting. | konj | | insistió / insistía
Encontraron a su hermano ochenta años después de que lo [mataran|matan|matarían]. | De fant broren hennes åtti år etter at de drepte ham. | konj | | mataron`, {
  fortid: "En bestemt dag eller natt: <indefinido>. <Nadie> tar verbet i entall.", prep: "Måneder og år: <en noviembre, en 1975>.", estar: "En tilstand: <estar> + partisipp. Den varte lenge, derfor <imperfecto>.", passiv: "<Fue> + partisipp i hunkjønn: <la Constitución fue aprobada>.", for: "Det som hadde skjedd før et punkt i fortiden: <había> + partisipp.",
  konj: "Frykt, tillatelse, bønn og ønske gir konjunktiv. Det gjør også <por mucho que>, og ofte <después de que> når man forteller om fortiden.", tapt: "<Si> + <hubiera> + partisipp, så <habría> + partisipp." });
const TNV = OV(obank(`Folk ville ha frihet. | La gente quería libertad. = La gente quería la libertad. = La gente quería ser libre. | querían / quiso || <La gente> er entall.
Alle stemte den dagen. | Todos votaron ese día. = Todos votaron aquel día. = Ese día votaron todos. = Aquel día votaron todos. = Ese día todos votaron. = Aquel día todos votaron. = Todo el mundo votó ese día. = Todo el mundo votó aquel día. | votaban / esa || En bestemt dag: <votaron>.
Partiet ble lovlig i april. | El partido fue legalizado en abril. = Legalizaron el partido en abril. = El partido se legalizó en abril. = Se legalizó el partido en abril. = En abril legalizaron el partido. = En abril se legalizó el partido. = El partido fue legal en abril. | era / la || <Legalizar> = gjøre lovlig.
Jeg var redd. | (Yo) tenía miedo. = (Yo) tuve miedo. = (Yo) estaba asustada. = (Yo) estaba asustado. | era / hacía || <Tener miedo> = være redd.
De leter fortsatt etter faren sin. | (Ellos) todavía buscan a su padre. = (Ellos) todavía están buscando a su padre. = (Ellos) siguen buscando a su padre. = (Ellos) buscan todavía a su padre. = (Ellos) aún buscan a su padre. = (Ellos) aún están buscando a su padre. = (Ellas) siguen buscando a su padre. | por / para || <Seguir> + <gerundio> = fortsette med, og <buscar a> om en person.
Man må ikke glemme ofrene. | No hay que olvidar a las víctimas. = No se debe olvidar a las víctimas. = No debemos olvidar a las víctimas. = No podemos olvidar a las víctimas. = No se puede olvidar a las víctimas. = No tenemos que olvidar a las víctimas. = Uno no debe olvidar a las víctimas. | los / tiene || <La víctima> er alltid hunkjønn, også om menn.
Hun ville at vi skulle vite sannheten. | (Ella) quería que supiéramos la verdad. = (Ella) quería que (nosotros) supiéramos la verdad. = (Ella) quería que supiésemos la verdad. = (Ella) quería que conociéramos la verdad. = (Ella) quiso que supiéramos la verdad. = (Ella) deseaba que supiéramos la verdad. | sabíamos / saber || <Quería que> + imperfecto de subjuntivo.
Jeg er glad for at de snakker om det. | Me alegro de que hablen de eso. = Me alegra que hablen de eso. = Me alegro de que hablen de ello. = Estoy contento de que hablen de eso. = Estoy contenta de que hablen de eso. = Me alegra que hablen de ello. = Me alegro de que se hable de eso. = Me alegra que se hable de eso. = Me alegro de que hablen de esto. = Me alegra que hablen sobre eso. = Me alegro de que hablen sobre eso. | hablan / por || Følelser gir konjunktiv: <me alegro de que hablen>.`));
const TNS = spm(`A Når var det første frie valget i Spania etter diktaturet? | 1977 || 15. juni. Det forrige hadde vært i februar 1936.
A Når fikk Spania den demokratiske grunnloven som gjelder nå? | 1978 || Den ble godkjent i en folkeavstemning 6. desember, med omtrent 88 prosent ja. Dagen er fortsatt fridag.
A Hvilket år forsøkte noen offiserer å gjøre statskupp i nasjonalforsamlingen? | 1981 || 23. februar, derfor heter det <el 23-F>. Forsøket var over neste morgen.
v Hvor mange selvstyrte regioner har Spania? | 17 | 5 | 50 | 9 || 17 <comunidades autónomas>, og i tillegg byene Ceuta og Melilla. Noen har eget språk ved siden av spansk.
v Hva gikk amnestiloven fra 1977 ut på? | Politiske fanger slapp fri, og overgrepene under diktaturet ble ikke straffet. | Alle fikk nytt pass og lov til å reise ut av landet for første gang. | Kongen måtte gå av og flytte til et annet land. | Det ble forbudt å danne nye politiske partier. || Den ble krevd av opposisjonen og gjorde overgangen lettere. Senere er den blitt kritisert, også av FN, fordi den stanset rettssaker.
v Hva er <los restos> i saker om massegraver? | levningene av de døde | matrester | restene av huset | avisartiklene || DNA fra slektninger brukes til å finne ut hvem de er.
s Spania ble med i EF, det som nå er EU, i 1986. | V || Sammen med Portugal. For mange var det beviset på at landet var tilbake i Europa.
s ETA fortsatte å drepe lenge etter at Spania var blitt et demokrati. | V || Den baskiske terrorgruppa drepte over 800 mennesker, de fleste etter 1975. Den sluttet med vold i 2011.
v Hvor mange år gikk det fra forrige frie valg til valget i 1977? | 41 | 12 | 100 | 20 || Fra februar 1936 til juni 1977. Ingen under 64 år hadde stemt ved et fritt valg i Spania før.
V ¿Por qué se habla de «consenso» en la Transición? | Partidos muy distintos pactaron las reglas. | Todos los españoles votaban al mismo partido. | El rey decidía solo y los demás callaban. | No hubo ningún conflicto en la calle. || Kommunister, sosialister, konservative og katalanske nasjonalister skrev grunnloven sammen.
V ¿Qué fue la «Movida» de los años ochenta? | una explosión de música, cine y fiesta en Madrid | una mudanza de ministerios a Barcelona | un golpe militar contra el gobierno | un plan de trenes de alta velocidad || Unge mennesker brukte friheten etter diktaturet. Filmskaperen Pedro Almodóvar begynte der.
V ¿Qué hace la ley de 2022 sobre la memoria? | El Estado se encarga de buscar a los desaparecidos. | Prohíbe a los historiadores investigar la guerra civil. | Devuelve el poder a la familia del dictador. | Obliga a todos a olvidar el pasado. || Før var det ofte familiene og frivillige som grov og betalte. Partiene er uenige om loven.
F ¿Quiénes cedieron algo en la Transición? | Los comunistas aceptaron la monarquía. ; Los franquistas aceptaron elecciones. | Los comunistas eligieron al rey en secreto. ; Los militares cerraron el Parlamento. || <Ceder> = gi etter. Kompromissene gjorde det mulig, men ikke alle var fornøyde.
C ¿Dictadura o democracia? | dictadura: partidos prohibidos ; censura en la prensa ; un solo sindicato oficial / democracia: elecciones libres ; derecho de huelga ; prensa libre || Skille mellom før og etter 1977–1978.
R Ordena los hechos. | Muere Franco. / Se legaliza el Partido Comunista. / Primeras elecciones libres. / Se aprueba la Constitución. / Fracasa el golpe del 23-F. || November 1975, april 1977, juni 1977, desember 1978 og februar 1981.
P Une cada argumento con su respuesta. | Mejor no abrir heridas. = Para muchas familias la herida nunca se cerró. / Es un gasto enorme. = Buscar a un padre no tiene precio. / Ya no queda nadie vivo. = Quedan sus hijos y sus nietos. / Solo se habla de un bando. = Hay que buscar a las víctimas de los dos. || <Las heridas> = sårene. Dette er argumenter man hører i den virkelige debatten.
M Trykk på setningen som bare kan være sagt **etter** 1978. | Aquí está prohibido hacer huelga. / La Constitución me da ese derecho. / Todavía manda Franco. / Mañana votamos por primera vez desde la guerra. | 1 || Grunnloven med disse rettighetene kom i desember 1978.
G Recuerdos del 23-F. | Yo [estaba|estuve|esté] haciendo los deberes cuando mi padre [subió|subía|suba] el volumen de la radio. Nos pidió que no [saliéramos|salimos|salíamos] a la calle. A la una y cuarto, el rey [habló|hable|hablara] por televisión. || Bakgrunn: <estaba haciendo>. Hendelser: <subió, habló>. <Pidió que> + imperfecto de subjuntivo.
S En la Transición no hubo violencia. | F || Hundrevis ble drept i de årene, av ETA og andre væpnede grupper, av høyreekstreme og av politiet.
V «Fue un éxito, pero con una deuda pendiente.» ¿A qué «deuda» se refieren muchos? | a las víctimas que siguen sin nombre | al dinero que costó votar | a los sueldos de los diputados | al precio de la entrada en Europa || En gjeld til familiene som aldri fikk svar.
V «Habla, pueblo, habla» era una canción de 1976. ¿Para qué se usó? | para animar a votar | para vender un refresco | para dormir a los niños | para anunciar la lluvia || Den ble brukt i kampanjen for folkeavstemningen om politisk reform. Etter førti år måtte folk venne seg til å mene noe høyt.`);
const TNT = tekster(`# El vestido de votar
~ la urna = valgurnen · la papeleta = stemmeseddelen · el sobre = konvolutten · la cola = køen · estrenar = bruke for første gang
Mi abuela Rosario se compró un vestido para ir a votar. Era verde, con botones blancos, y todavía lo tiene en el armario. «Me había casado de negro», explica, «porque estábamos de luto. Así que aquel fue mi vestido importante».

Era el 15 de junio de 1977 y tenía cuarenta y cuatro años. Nunca había votado. Su madre sí, en 1936. En el colegio electoral, que era la escuela de sus hijos, había una cola larguísima y muy silenciosa, como en misa. Nadie sabía bien cómo se hacía. Un señor metió el carné de identidad en el sobre. Otro preguntó si había que firmar.

Delante de ella estaba el cabo de la Guardia Civil. Detrás, un vecino que había pasado seis años en la cárcel. Los tres llevaban el mismo sobre en la mano. «Me temblaban las piernas», dice. «Pensaba: ahora alguien va a decir que era una broma.»

Le pregunté a quién había votado. Me miró muy seria. «Cuarenta años esperando el voto secreto», me dijo, «¿y quieres que te lo cuente?».
V ¿Por qué se compró Rosario un vestido? | para ir a votar | para una boda | para ir a misa | para su cumpleaños || Å stemme var en så stor dag at hun ville pynte seg.
V ¿Dónde se votaba? | en una escuela | en una iglesia | en la cárcel | en el cuartel || <El colegio electoral … era la escuela de sus hijos.>
V ¿Por qué nadie sabía bien cómo votar? | Hacía más de cuarenta años de las últimas elecciones libres. | Las instrucciones estaban en otra lengua. | La mayoría de la gente había olvidado las gafas. | Era una broma del vecino de Rosario. || Siste frie valg var i 1936.
V ¿Por qué es importante que el guardia y el antiguo preso estén en la misma cola? | Muestra que por fin los dos valían lo mismo. | Muestra que los dos eran muy buenos amigos. | Explica por qué la cola era tan larga y lenta. | Demuestra que el guardia no quería votar. || Samme konvolutt, én stemme hver. Det er hele ideen med demokrati.
V ¿Qué temía Rosario? | que todo fuera mentira | que lloviera en la cola | que su vestido fuera feo | que ganara su vecino || <Ahora alguien va a decir que era una broma.>
V ¿Por qué no dice a quién votó? | Porque valora que el voto sea secreto. | Porque no se acuerda del nombre. | Porque votó en blanco sin querer. | Porque está enfadada con su nieta. || Hun har ventet i førti år på hemmelig valg, og det vil hun ha.

# La noche de los transistores
~ el transistor = reiseradioen · el disparo = skuddet · el escaño = setet i parlamentet · el tanque = stridsvognen · la madrugada = de tidlige nattetimene
La tarde del 23 de febrero de 1981 los diputados estaban votando en el Congreso, uno por uno, en voz alta. La radio lo retransmitía y casi nadie escuchaba, porque era aburridísimo. A las seis y veintitrés se oyeron gritos. Después, disparos. Un grupo de guardias civiles armados había entrado en la sala.

Casi todos los diputados se tiraron al suelo. Tres hombres se quedaron en su sitio: el presidente que se iba, un general viejo y el líder comunista. En Valencia, otro general sacó los tanques a la calle.

En las casas la gente se pegó a la radio. Algunos quemaron papeles en la cocina. Otros buscaron el pasaporte. Muchos no hicieron nada, y luego les dio vergüenza contarlo. Esa noche se vendieron todas las pilas de España.

Pasada la una de la madrugada, el rey apareció en televisión con uniforme y ordenó a los militares que respetaran la Constitución. El golpe fracasó. Por la mañana, los niños fueron al colegio con sueño.

Sobre aquella noche se ha escrito muchísimo: quién sabía, quién dudó, quién esperó a ver quién ganaba. Cuatro días después, más de un millón de personas caminó por Madrid. Nadie llevaba prisa.
V ¿Qué estaban haciendo los diputados? | votando | cenando | durmiendo | discutiendo con el rey || <Estaban votando … uno por uno, en voz alta.>
V ¿Quién entró en el Congreso? | guardias civiles armados | periodistas de la radio | estudiantes | el rey || <La Guardia Civil> er en politistyrke med militær organisering.
V ¿Por qué se vendieron todas las pilas? | La gente quería escuchar la radio toda la noche. | Se había ido la luz en toda España. | Los militares las necesitaban para los tanques. | Las pilas estaban muy baratas ese día. || <La pila> = batteriet. Radioene gikk på batteri.
V ¿Por qué quemaron algunos papeles? | Tenían miedo de que los persiguieran. | Hacía mucho frío en la cocina. | Querían cocinar la cena sin gas. | Eran papeles sin importancia. || Medlemskort og brev kunne bli farlige hvis diktaturet kom tilbake.
V ¿Qué ordenó el rey? | que se respetara la Constitución | que los tanques siguieran en la calle | que se cerrara la televisión | que los diputados se fueran || Kongen var øverste leder for hæren. Rollen hans har vært diskutert mye siden.
V «Muchos no hicieron nada, y luego les dio vergüenza contarlo.» ¿Qué hace aquí el autor? | Muestra que la mayoría no fue heroica. | Acusa a los españoles de ser cobardes. | Explica cómo se organizó el golpe. | Se ríe de la gente que tenía pasaporte. || En ærlig observasjon: De fleste ventet og håpet, slik folk flest gjør.

# ¿Abrir o cerrar?
~ la herida = såret · la cuneta = veigrøfta · la revancha = hevnen · la dignidad = verdigheten · subvencionar = støtte med penger
*Cuatro lectores responden: ¿debe el Estado buscar a los desaparecidos de la guerra y la dictadura?*

**Pilar, 79 años.** Mi padre está en una cuneta de Burgos. Sé el kilómetro. No quiero meter a nadie en la cárcel, ya no queda nadie. Quiero ponerle flores sin tener que aparcar en el arcén.

**Gonzalo, 58 años.** A mi abuelo lo mataron los del otro lado, en Madrid, en el 36. Mi familia lo enterró y lo lloró. Entiendo a Pilar. Lo que no me gusta es que cada gobierno use a los muertos para ganar votos.

**Nerea, 33 años, arqueóloga.** La Transición eligió el silencio porque tenía miedo, y seguramente tenía razón en tener miedo. Pero yo nací en 1993. A mí nadie me ha preguntado si quiero seguir callada.

**Joaquín, 70 años.** Yo corrí delante de la policía en los setenta. Firmamos la amnistía convencidos. Ahora los jóvenes nos dicen que fuimos blandos. Me gustaría haberlos visto allí. Dicho esto: que abran la cuneta de Pilar mañana mismo.

*Las cuatro personas son inventadas, pero todas estas opiniones existen.*
V ¿Qué quiere Pilar? | poder llevar flores a su padre | meter a los culpables en la cárcel | comprar una casa en Burgos | que se olvide todo || <No quiero meter a nadie en la cárcel.>
V ¿Quién mató al abuelo de Gonzalo? | gente del bando republicano | gente del bando de Franco | un accidente de coche | no lo dice nadie || Madrid var på republikkens side i 1936. <Los del otro lado> er motsatt side av faren til Pilar.
V ¿Qué critica Gonzalo? | que los políticos usen el tema | que Pilar busque a su padre | que su familia enterrara al abuelo | que haya arqueólogos || <Que cada gobierno use a los muertos para ganar votos.>
V ¿Por qué menciona Nerea que nació en 1993? | No se siente obligada por aquel silencio. | Recuerda muy bien los años de la Transición. | Es demasiado joven para opinar sobre el tema. | Cree que la guerra no ocurrió. || Avtalen om å tie ble gjort lenge før hun var født.
V «Me gustaría haberlos visto allí.» ¿Qué quiere decir Joaquín? | Es fácil criticar desde hoy. | Echa de menos a los jóvenes. | No se acuerda de aquellos años. | Quiere que los jóvenes viajen. || Han ber dem huske hvor farlig det var den gang.
V ¿En qué están de acuerdo Pilar, Nerea y Joaquín? | en que se abra la fosa | en que la amnistía fue un error | en que hubo que callar siempre | en que no hay que hablar de política || Joaquín forsvarer amnestiet, men sier likevel: Åpne grøfta til Pilar i morgen.

# El lápiz del maestro
~ el esqueleto = skjelettet · el botón = knappen · el bolsillo = lommen · la mina = (her) blyantstiften · el ADN = DNA
**Entrevista con una arqueóloga que trabaja en fosas comunes**

**¿Cómo empieza una excavación?**
Con una conversación. Siempre hay alguien en el pueblo que sabe. «Mi madre me prohibía jugar en ese árbol», cosas así.

**¿Qué encuentran?**
Huesos, claro. Pero lo que te para el corazón son las cosas pequeñas. Botones. Unas gafas. Una vez, en el bolsillo de un hombre, un lápiz con la punta hecha. Sabíamos que entre los desaparecidos había un maestro. Su hija tenía ochenta y seis años. El ADN tardó siete meses, pero ella no lo necesitó. Vio el lápiz y dijo: «Siempre le sacaba punta por los dos lados».

**¿Le gritan, la insultan?**
Dos veces. También me han traído croquetas unas ochenta. Se habla poco de las croquetas.

**¿Han encontrado víctimas del otro bando?**
Sí, y trabajamos igual. Un hueso no vota.

**¿Qué hace cuando termina?**
Entrego una caja pequeña a una familia. Pesa muy poco. Luego me voy a casa y llamo a mi padre por teléfono, aunque no tenga nada que decirle.

*Entrevista inventada, basada en excavaciones reales.*
V ¿Con qué empieza el trabajo? | hablando con la gente del pueblo | cortando un árbol | llamando a la policía | haciendo una prueba de ADN || <Con una conversación.>
V ¿Qué encontraron en el bolsillo del hombre? | un lápiz | unas gafas | una carta | una croqueta || Blyanten passet med læreren som var forsvunnet.
V ¿Cómo reconoció la hija a su padre? | por la forma de afilar el lápiz | por el color de las gafas | por el resultado del ADN | por los botones de la chaqueta || <Sacar punta> = spisse. Han spisset den i begge ender.
V ¿Por qué habla de las croquetas? | La mayoría de la gente la trata bien. | No le gusta la comida de los pueblos. | Los insultos son mucho más frecuentes. | Las croquetas son parte de la excavación. || To ganger har noen skjelt henne ut, rundt åtti ganger har noen kommet med mat.
V ¿Qué significa «un hueso no vota»? | Todas las víctimas merecen el mismo trato. | Los muertos no pueden ir a las elecciones. | La política ya no le interesa a nadie. | Solo busca a los de un bando. || Hun skiller ikke mellom sidene når hun graver.
V ¿Por qué llama a su padre al terminar? | Su trabajo le recuerda que lo tiene vivo. | Su padre también es arqueólogo de profesión. | Su padre está esperando una caja. | Quiere contarle los resultados del ADN. || Hun sier det ikke, men vi forstår det av fortellingen før.

# Mi calle se llama de otra manera
~ el letrero = skiltet · el buzón = postkassen · el general = generalen · el cartero = postbudet · el vecindario = nabolaget
Vivo en la misma casa desde que nací y he tenido tres direcciones.

Cuando mis abuelos compraron el piso, la calle llevaba el nombre de un general. Nadie sabía qué había hecho el general, aunque todos lo sospechaban. En 1979, con el primer ayuntamiento democrático, quitaron el letrero y pusieron «Calle de la Libertad». Mi abuela siguió diciendo «la del General» hasta el final. No era nostalgia, era costumbre: también llamaba «el nuevo» a un supermercado de 1984.

Luego resultó que en el barrio de al lado ya había una calle de la Libertad. El cartero se volvía loco. Así que hace unos años organizaron una votación. Propusieron a una científica, a un poeta y a un portero de fútbol. Ganó la «Calle de los Almendros», porque hay dos.

Hubo protestas. Unos decían que así se borraba la historia. Otros, que la historia se estudia en los libros y no se pone en una esquina como un premio. Un vecino propuso dejar el letrero viejo con una explicación al lado. Me pareció lo más sensato, y por eso, supongo, no lo votó nadie.

Ayer llegó una carta a nombre de mi abuelo: «Calle del General, número 4». El cartero la trajo sin dudar.
V ¿Cuántos nombres ha tenido la calle? | tres | dos | uno | cuatro || Generalen, Friheten og Mandeltrærne.
V ¿Por qué cambiaron el nombre la segunda vez? | Había otra calle con el mismo nombre. | A nadie le gustaba la libertad. | La científica ganó la votación. | El cartero se había jubilado. || <En el barrio de al lado ya había una calle de la Libertad.>
V ¿Por qué decía la abuela «la del General»? | por costumbre | por admiración | por error del cartero | por una ley || <No era nostalgia, era costumbre.>
V ¿Por qué ganó «los Almendros»? | No molestaba a nadie. | Era el nombre más antiguo. | Lo propuso la abuela. | Allí vivía un poeta. || Et nøytralt navn: to mandeltrær har ingen politikk.
V ¿Qué argumento daban los que querían quitar el letrero? | Un nombre en una calle es un honor. | Los libros de historia son muy aburridos. | Las calles no necesitan nombre ni número. | El general nunca existió de verdad. || <No se pone en una esquina como un premio.>
V «Me pareció lo más sensato, y por eso, supongo, no lo votó nadie.» ¿Qué tono tiene? | irónico | solemne | furioso | infantil || Hun tuller med at fornuftige kompromisser sjelden vinner.`);
const TNR = samtaler(`@ Amina og Lucía er foran nasjonalforsamlingen i Madrid.
Amina: ¿Y esos agujeros en el techo?
Lucía: …
= Son de los disparos del 81. Los dejaron ahí para recordarlo. | Son para que entre la luz del sol. | El techo es más viejo que mi abuela. || Kulehullene fra 23. februar 1981 er fortsatt synlige.
@ Bestefaren og Hugo.
Hugo: ¿Y por qué no los juzgasteis a todos?
Abuelo: …
= Porque teníamos miedo de perderlo todo otra vez. | Porque el juez estaba de vacaciones en agosto. | Porque no sabíamos jugar. || <Juzgar> = dømme, stille for retten. Det ligner på <jugar>, men er noe helt annet.
@ Debatt i klassen.
Alumno: Yo creo que lo mejor es olvidar.
Alumna: …
= ¿Tú crees que es lo mismo olvidar que perdonar? | Yo he olvidado los deberes en casa. | Lo mejor del curso es el recreo. || Hun skiller mellom to ord som ofte blandes: å glemme og å tilgi.
@ Jonas intervjuer en gammel dame.
Jonas: ¿Qué sintió usted el día de las elecciones?
Señora: …
= Nervios, como el día de mi boda. Y también un poco de miedo. | Sentí frío, porque soy de Burgos. | Lo siento mucho, no le oigo. || <Sentir> = føle. Hun sammenlikner med en annen stor dag.
@ En turist spør en guide.
Turista: ¿Entonces el rey salvó la democracia?
Guía: …
= Su discurso fue decisivo, pero los historiadores todavía discuten los detalles. | El rey no sabía nadar, así que no salvó a nadie. | Sí, y también inventó la paella. || Et godt svar er presist og forsiktig når kildene er uenige.`);
ferd({ id: "es12-transicion", kap: "Historien", navn: "Veien til demokrati", ikon: "🗳️", om: "Spania fra 1975 til 1982, og diskusjonen om hvordan ofrene skal minnes.",
  forklar: () => [
    { t: "Franco døde i november 1975. Tre år senere hadde Spania frie valg og en demokratisk grunnlov. Overgangen kalles <la Transición>.", f: F.tidslinje([[1975, "Franco dør"], [1977, "Frie valg"], [1978, "Grunnloven"], [1981, "Kuppforsøk"], [1982, "Ny regjering, rolig maktskifte"]]) },
    { t: "Den bygde på kompromiss. Kommunistene godtok kongen, og folk fra det gamle regimet godtok frie valg. En amnestilov slapp politiske fanger fri, og de ansvarlige for diktaturet ble ikke stilt for retten." },
    { t: "Derfor er minnet om ofrene fortsatt et tema. Her er argumenter du møter fra flere sider:", f: bokser([["<No hay que abrir heridas.>", "Man må ikke rive opp sår.", "oransje"], ["<Las familias tienen derecho a saber.>", "Familiene har rett til å vite.", "bla"], ["<Hubo víctimas en los dos bandos.>", "Det var ofre på begge sider.", "gronn"]]) },
    { t: "Ønsker, frykt og krav i fortiden gir <imperfecto de subjuntivo>.", f: linjer([["Tenían miedo", "de que", ["volviera", "lilla", "konjunktiv"], "la dictadura."], ["Pedían", "que", ["hubiera", "lilla", "konjunktiv"], "elecciones."]]) },
    { t: "Og når du lurer på hva som kunne ha skjedd: <¿Qué habría pasado si el golpe hubiera triunfado?> Hva ville ha skjedd hvis kuppet hadde lykkes?" }
  ],
  oppgave: grader([
    [TNO.par(4), TNO.b, forst(TNS, 0, 10), B.fyll(TNB), les(TNT)],
    [TNO.par(5), TNO.a, forst(TNS, 2, 17), B.fyll(TNB), TNV.bygg, replikk(TNR), les(TNT)],
    [TND.par(4), av(TNS), av(TNS), B.velg(TNB), TNV.bygg, replikk(TNR), les(TNT)],
    [TND.b, av(TNS), B.rett(TNB), B.bygg(TNB), TNV.skriv, replikk(TNR), les(TNT)],
    [TND.a, av(TNS), B.rett(TNB), B.flere(TNB), TNV.skriv, TNV.skriv, les(TNT)]]) });

/* ==================== Historie: diktaturene i Chile og Argentina ====================
   Chile: kuppet 11. september 1973, over 3200 drept eller forsvunnet og over 38 000 fengslet eller torturert (Comisión Rettig, Comisión Valech). Folkeavstemningen 5. oktober 1988: nei fikk rundt 56 %. Demokrati fra 11. mars 1990.
   Argentina: kuppet 24. mars 1976. CONADEP dokumenterte nesten 9000 forsvunne (1984), menneskerettighetsgruppene sier 30 000. Første gang på Plaza de Mayo: 30. april 1977, fjorten mødre. Hodetørkleet: pilegrimsferden til Luján, oktober 1977 (argentina.gob.ar).
   Malvinas april–juni 1982. Valg 30. oktober 1983. Rettssaken mot juntaene april–desember 1985. Barnebarn nr. 140 funnet i juli 2025 (Abuelas). ESMA på verdensarvlista 2023. Personene i tekst 3, 4 og 5 er oppdiktet. */
const DTO = PAR(parbank(`el golpe militar = militærkuppet
el presidente = presidenten
la cárcel = fengselet
la plaza = torget
la madre = moren
el pañuelo = hodetørkleet
el nieto, la nieta = barnebarnet
la justicia = rettferdigheten, rettsvesenet
la verdad = sannheten
el juicio = rettssaken
desaparecer = forsvinne
los desaparecidos = de forsvunne
el dictador = diktatoren
los derechos humanos = menneskerettighetene
secuestrar = kidnappe, bortføre
el testigo = vitnet
la condena = dommen, straffen
el exiliado = den som lever i eksil
la junta militar = militærjuntaen
la tortura = torturen
el centro clandestino = det hemmelige fangestedet
la identidad = identiteten
el plebiscito = folkeavstemningen
la impunidad = straffriheten`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const DTD = PAR(parbank(`los desaparecidos = personas detenidas de las que nunca se volvió a saber
el plebiscito = una votación en la que se contesta sí o no
la impunidad = que nadie castigue un crimen
el testigo = alguien que vio lo que pasó
el juicio = el proceso para decidir si alguien es culpable
la condena = el castigo que decide un tribunal
secuestrar = llevarse a una persona por la fuerza
la junta militar = un grupo de militares que gobierna
el centro clandestino = un lugar secreto donde encerraban a la gente
la identidad = lo que te hace ser tú: nombre, familia, historia
los derechos humanos = lo que corresponde a toda persona, viva donde viva
el pañuelo = una tela que se lleva en la cabeza`), { par: "<Relaciona cada expresión con su definición.>", a: "<¿Qué expresión es?>", b: "<¿Qué significa?>" }, "", "Er det personer, et sted eller en handling?");
const DTB = bank(`Los militares [dieron|daban|den] un golpe de Estado en 1973. | Militæret gjennomførte et statskupp i 1973. | fortid
Las madres [caminaban|caminen|caminarían] alrededor de la plaza todos los jueves. | Mødrene gikk rundt på torget hver torsdag. | vane
Nadie [sabía|sabían|supieron] dónde estaban sus hijos. | Ingen visste hvor barna deres var. | nadie
Se llevaron [a|de|–] su hermano de noche. | De tok med seg broren hennes om natta. | pers
Mi tía [tuvo que|tenía de|tuvo] salir del país. | Tanten min måtte dra ut av landet. | matte
Ella [había escrito|ha escrito|escriba] un artículo, y por eso la buscaban. | Hun hadde skrevet en artikkel, og derfor lette de etter henne. | for
Exigían que les [dijeran|dijeron|decían] la verdad. | De krevde at de måtte si dem sannheten. | konj
El gobierno negaba que [hubiera|hay|habrán] presos políticos. | Regjeringen nektet for at det fantes politiske fanger. | konj
Enterraron los libros para que no los [encontraran|encontraron|encontraban]. | De gravde ned bøkene for at de ikke skulle bli funnet. | konj
Los jueces [fueron|fuera|sean] valientes aquel año. | Dommerne var modige det året. | fortid
Le dolía que sus vecinos no le [preguntaran|preguntaron|preguntaban] nada. | Det såret henne at naboene ikke spurte henne om noe. | konj
Era como si su hijo no [hubiera existido|había existido|existió] nunca. | Det var som om sønnen hennes aldri hadde eksistert. | comosi
Si no [hubieran salido|habrían salido|salieron] a la plaza, el mundo no se habría enterado. | Hvis de ikke hadde gått ut på torget, ville ikke verden ha fått vite det. | tapt
Preguntaba a cualquiera que [hubiera visto|habría visto|ha visto] a su hija. | Hun spurte hvem som helst som kunne ha sett datteren hennes. | konj`, {
  fortid: "Noe som er over og avgrenset i tid: <indefinido>.", vane: "<Todos los jueves>: noe som gjentok seg. Da brukes <imperfecto>.", nadie: "<Nadie> er entall, og <saber> om en tilstand står i <imperfecto>.", pers: "Når objektet er en person, må <a> være med.", matte: "<Tener que> + infinitiv = måtte. <Tuvo que> betyr at hun måtte, og gjorde det.", for: "Artikkelen kom først: <había> + partisipp.",
  konj: "<Exigir que>, <negar que>, <para que>, <le dolía que> og <cualquiera que>: konjunktiv. I fortid: <imperfecto de subjuntivo>, eller <hubiera> + partisipp når det hadde skjedd før.", comosi: "<Como si> + <hubiera> + partisipp om noe før.", tapt: "<Si> + <hubieran> + partisipp, så <habría> + partisipp." });
const DTV = OV(obank(`De forsvant en natt. | (Ellos) desaparecieron una noche. = (Ellas) desaparecieron una noche. = Una noche desaparecieron. | fueron / se || <Desaparecer> er ikke refleksivt.
Hun lette etter sønnen sin. | (Ella) buscaba a su hijo. = (Ella) estaba buscando a su hijo. = (Ella) buscó a su hijo. | por / para || <Buscar a> om en person.
Ingen svarte. | Nadie contestó. = Nadie respondió. = Nadie contestaba. = Nadie respondía. = No contestó nadie. = No respondió nadie. = No contestaba nadie. | contestaron / ninguno || <Nadie> + entall.
Mødrene ville vite sannheten. | Las madres querían saber la verdad. = Las madres querían conocer la verdad. = Las madres quisieron saber la verdad. | quería / conocían || <Querían> + infinitiv når det er samme person.
Onkelen min måtte flykte. | Mi tío tuvo que huir. = Mi tío tuvo que escapar. = Mi tío tenía que huir. = Mi tío tuvo que irse. = Mi tío tuvo que escaparse. | debe / de || <Tuvo que> + infinitiv.
Folket stemte nei. | El pueblo votó no. = El pueblo votó que no. = La gente votó no. = La gente votó que no. = El pueblo votó en contra. = La gente votó en contra. = El pueblo votó por el no. | votaron / a || <La gente> og <el pueblo> er entall.
Generalene ble dømt i 1985. | Los generales fueron condenados en 1985. = Condenaron a los generales en 1985. = A los generales los condenaron en 1985. = En 1985 condenaron a los generales. = En 1985 fueron condenados los generales. = Los generales fueron sentenciados en 1985. = Se condenó a los generales en 1985. | fue / eran || <Fueron> + partisipp i flertall: <condenados>.
De krevde at regjeringen svarte. | (Ellos) exigían que el gobierno respondiera. = (Ellos) exigían que el gobierno contestara. = (Ellas) exigían que el gobierno respondiera. = (Ellas) exigían que el gobierno contestara. = (Ellos) exigían que el gobierno respondiese. = (Ellos) exigieron que el gobierno respondiera. = (Ellos) exigieron que el gobierno contestara. = (Ellos) pedían que el gobierno respondiera. = (Ellos) pedían que el gobierno contestara. = (Ellos) exigían que el gobierno les respondiera. = (Ellos) exigían que el gobierno contestase. | respondía / responder || <Exigían que> + imperfecto de subjuntivo.`));
const DTS = spm(`A Hvilket år tok general Pinochet makten i Chile? | 1973 || 11. september. Den folkevalgte presidenten, Salvador Allende, døde i presidentpalasset mens det ble bombet.
A Hvilket år tok militæret makten i Argentina? | 1976 || 24. mars. Datoen er nå en fridag til minne om ofrene.
A Hvilket år fikk Argentina frie valg igjen? | 1983 || 30. oktober. Juntaen var svekket etter nederlaget i Falklandskrigen året før.
K Trykk på landet der folket i 1988 stemte «No» til diktatoren. | soramerika | CL || Chile. Rundt 56 prosent sa nei til at Pinochet skulle fortsette. Han ga fra seg presidentmakten i 1990.
v Hvem er <las Madres de Plaza de Mayo>? | mødre som krevde å få vite hvor barna deres var | en gruppe kvinnelige soldater | et fotballag i Buenos Aires | lærere på en berømt skole || De gikk rundt på torget foran presidentpalasset hver torsdag, med hvite hodetørklær.
v Hva har <las Abuelas> lett etter siden 1977? | barnebarn som ble tatt fra foreldrene sine | gamle hus i Buenos Aires | penger staten skylder dem | de første hodetørklærne || Spedbarn født i fangenskap ble gitt bort, ofte til folk nær regimet. I 2025 var 140 funnet, med hjelp av DNA.
v Hva betyr <un desaparecido> i denne historien? | en som ble bortført og aldri funnet | en som flyttet uten å si fra | en som gikk seg vill i fjellet | en som byttet navn || Staten tok dem og nektet for det. Familiene fikk verken svar eller grav.
v Hva heter rapporten fra 1984 om overgrepene i Argentina? | Nunca más | La guerra | Siempre igual | Adiós || «Aldri mer». Kommisjonen dokumenterte nesten 9000 forsvunne. Menneskerettighetsgruppene regner med 30 000.
s I Argentina ble lederne av juntaen stilt for en sivil domstol allerede i 1985. | V || Det var svært uvanlig i verden. Senere ble mange benådet, og fra 2000-tallet ble sakene åpnet igjen.
s Mange chilenere kom til Norge som flyktninger etter kuppet i 1973. | V || De kom i flere omganger fram til slutten av 1980-tallet. Flere tusen bosatte seg her.
V ¿Cómo justificaban las juntas su poder? | Decían que salvaban al país del comunismo. | Decían que habían ganado unas elecciones. | Decían que el rey se lo había pedido. | Decían que era solo por una semana. || I begge land var det uro før kuppet, og i Argentina også væpnede grupper som drepte og kidnappet. Det gir ingen stat rett til å torturere og få folk til å forsvinne.
V ¿Por qué caminaban las Madres en círculo? | La policía prohibía quedarse quietas en grupo. | Hacían deporte juntas todas las semanas. | Era un baile tradicional de Buenos Aires. | No encontraban la salida de la plaza. || Politiet sa <circulen>, gå videre. Så de gikk, rundt og rundt.
V ¿De qué era el primer pañuelo blanco, según cuentan ellas? | de tela de pañal | de seda china | de papel | de una bandera || <El pañal> = bleia. Den minnet om barna da de var små.
F ¿Qué países sudamericanos tuvieron dictaduras militares en los años setenta? | Chile ; Argentina ; Uruguay | Colombia ; Venezuela || Også Brasil, Bolivia og Paraguay. Flere av dem samarbeidet om å jakte på motstandere, i det som kalles Plan Cóndor.
C ¿Chile o Argentina? | Chile: Pinochet ; el plebiscito de 1988 ; Salvador Allende / Argentina: las Madres de Plaza de Mayo ; el *Nunca más* ; la guerra de las Malvinas || Plaza de Mayo ligger i Buenos Aires. La Moneda, presidentpalasset som ble bombet, ligger i Santiago.
R Ordena los hechos de Argentina. | Los militares toman el poder. / Las Madres van a la plaza por primera vez. / Argentina pierde la guerra de las Malvinas. / Hay elecciones libres. / Empieza el juicio a las juntas. || 1976, 1977, 1982, 1983 og 1985.
P Relaciona la palabra con el ejemplo. | censura = No se podía cantar esa canción. / exilio = Se fue a Suecia y no pudo volver. / juicio = Ochocientas personas contaron lo que vieron. / memoria = El antiguo cuartel es hoy un museo. || ESMA i Buenos Aires, et av de verste fangestedene, er museum og har stått på verdensarvlista siden 2023.
M Trykk på setningen der noen **nekter** for det som skjedde. | Mi hijo salió de casa el martes y no volvió. / Aquí no hay presos políticos; se habrán ido de viaje. / El juez escuchó a cientos de testigos. / Un nieto encontró a su abuela. | 1 || Slik svarte myndighetene familiene: at de forsvunne sikkert hadde reist.
G De un testimonio. | Me dijeron que mi hermana se [habría ido|iría|vaya] con un novio. Yo [sabía|supe|sepa] que no era verdad. Cuando por fin [abrieron|abran|abrirían] los archivos, encontré su nombre en la página doce. || <Se habría ido> = hun hadde vel reist: en formodning om fortiden. Hendelsen: <abrieron>.
S El número exacto de desaparecidos en Argentina se conoce con total seguridad. | F || Kommisjonen dokumenterte nesten 9000, menneskerettighetsgruppene sier 30 000. Gjerningsmennene har aldri åpnet alle arkivene.
V «Ni olvido ni perdón: justicia.» ¿Qué piden quienes dicen esto? | que los culpables vayan a juicio | que se perdone a los militares | que no se hable más del tema | que se haga una fiesta || <Ni … ni …> = verken … eller. De krever rettssaker, ikke hevn.`);
const DTT = tekster(`# Catorce mujeres
~ la ronda = runden · circular = gå videre, være i bevegelse · el pañal = bleia · la comisaría = politistasjonen · el cuartel = kasernen
El 30 de abril de 1977 catorce mujeres se encontraron en la Plaza de Mayo, delante de la casa del gobierno argentino. Era sábado y no había casi nadie, lo cual fue un error de cálculo. A la semana siguiente cambiaron el día.

Ninguna era política. Se habían conocido en las comisarías, los cuarteles y las iglesias donde preguntaban por sus hijos. En todas partes les decían lo mismo: que no sabían nada, que volvieran mañana, que se habrían ido al extranjero. Una de ellas, Azucena Villaflor, propuso ir juntas. «Individualmente no vamos a conseguir nada», dijo.

Estaba prohibido reunirse. Los policías les ordenaron que circularan. Ellas se agarraron del brazo de dos en dos y circularon: alrededor de la plaza, despacio, en sentido contrario al reloj. Meses después, para reconocerse en una peregrinación con miles de personas, se pusieron en la cabeza una tela blanca. Algunas usaron un pañal guardado de cuando sus hijos eran bebés.

Los militares las llamaban «las locas». En diciembre secuestraron a Azucena y a otras dos madres. El jueves siguiente, las demás volvieron a la plaza. Siguen yendo.
V ¿Dónde se reunieron las mujeres? | delante de la casa del gobierno | en una iglesia | en una comisaría | en casa de Azucena || Plaza de Mayo ligger foran <la Casa Rosada> i Buenos Aires.
A Hvor mange kvinner var det første gangen? | 14 | kvinner || <Catorce mujeres.>
V ¿Por qué cambiaron el día? | El sábado no las veía nadie. | El sábado llovía siempre. | El sábado trabajaban todas. | El sábado estaba prohibido. || Torget var nesten tomt på lørdager. Torsdag ble dagen.
V ¿De qué se conocían? | de buscar a sus hijos en los mismos sitios | de trabajar en la misma fábrica | de la escuela de sus hijos | de un partido político || Politistasjoner, kaserner og kirker, overalt der de spurte.
V ¿Cómo «obedecieron» la orden de circular? | caminando en círculo por la plaza | yéndose a casa enseguida | subiendo a un autobús | entrando en la casa del gobierno || De gjorde bokstavelig talt som politiet sa, og det ble selve protesten.
V ¿Qué significaba el pañal? | el recuerdo de sus hijos | que hacía mucho frío | que eran enfermeras | que no tenían dinero || En bleie fra barnet var lite gjorde det tydelig hvem de var: mødre.
V «Siguen yendo.» ¿Por qué termina así el texto? | La lucha no ha terminado. | La plaza está muy cerca. | No tienen otra cosa que hacer. | Azucena volvió con ellas. || To ord i presens etter en hel tekst i fortid. De er der ennå.

# Quince minutos de alegría
~ la franja = (her) reklametiden på TV · el arcoíris = regnbuen · la campaña = kampanjen · el lema = slagordet · a favor de = for
En 1988 Chile llevaba quince años de dictadura. Pinochet convocó un plebiscito con una sola pregunta: si debía seguir ocho años más. Estaba seguro de ganar. Por eso aceptó que la oposición tuviera quince minutos diarios en televisión, casi a medianoche, cuando, según sus asesores, todo el mundo dormía.

Los partidos del «No» querían mostrar los crímenes. Era lógico: había miles de muertos y torturados. Pero un grupo de publicistas propuso otra cosa. «La gente ya sabe que esto es terrible», dijeron. «Lo que no cree es que pueda terminar.» Hicieron un arcoíris, una canción pegadiza y un lema: «La alegría ya viene».

A muchas víctimas les pareció una falta de respeto. ¿Cómo se podía cantar? La discusión fue dura, y al final hubo de todo: humor, canciones y también un grupo de mujeres que bailaban solas la cueca, un baile de pareja, con la foto de su marido desaparecido en el pecho.

Nadie dormía a medianoche. El 5 de octubre ganó el «No» con casi el cincuenta y seis por ciento. No hay que olvidar el otro número: más del cuarenta por ciento votó que sí. Con esos vecinos también hubo que construir la democracia.
V ¿Qué se preguntaba en el plebiscito? | si Pinochet debía continuar | si Chile debía tener un rey | si la televisión debía cerrar | si había que bailar cueca || <Si debía seguir ocho años más.>
V ¿Por qué aceptó Pinochet los quince minutos de la oposición? | Pensaba que nadie los vería. | Le gustaban los programas de humor. | Lo obligó la policía. | Quería perder. || <Casi a medianoche, cuando … todo el mundo dormía.>
V ¿Qué propusieron los publicistas? | hablar de esperanza | mostrar solo los crímenes | no hacer ninguna campaña | vender el arcoíris || Folk visste at det var ille. De trengte å tro at det kunne ta slutt.
V ¿Por qué se enfadaron algunas víctimas? | Les parecía poco serio. | No les gustaba la música moderna. | La canción era demasiado larga. | No tenían televisor en casa. || <Una falta de respeto> = mangel på respekt. Hvordan kan man synge når noen er borte?
V ¿Por qué era tan fuerte la imagen de las mujeres que bailaban? | Bailaban sin pareja un baile de dos. | Bailaban mejor que las actrices. | Llevaban vestidos muy caros. | Bailaban por primera vez en la tele. || Den tomme plassen ved siden av dem fortalte alt.
V ¿Por qué recuerda el autor el cuarenta por ciento? | Una parte grande del país apoyaba a Pinochet. | El resultado fue falso y hubo que repetirlo. | Ese número es mayor que el del «No». | El cuarenta por ciento no fue a votar. || Landet var delt, og alle skulle leve sammen etterpå.

# Libros bajo el limonero
~ enterrar = grave ned · el limonero = sitrontreet · la pala = spaden · la lluvia = regnet · el plástico = plasten
Mi abuela Norma tenía veintitrés años y una biblioteca de doscientos libros cuando los militares tomaron el poder en 1976. No era guerrillera ni nada. Era maestra y leía mucho. Pero una compañera desapareció, y a la semana siguiente otra, y en la sala de profesores nadie preguntó.

Una noche hizo dos montones. En uno puso lo que se podía tener; en el otro, lo que tal vez no. El problema era el «tal vez». ¿Un libro de sociología? ¿Una novela rusa? ¿*La cuba electrolítica*, que era de química? Por las dudas, todo al jardín. Mi abuelo cavó un pozo debajo del limonero. Envolvieron los libros en plástico y los taparon. «Plantamos perejil encima», dice. «Nunca salió tan rico.»

En 1984 los desenterraron. Había entrado agua. La mayoría era un barro gris con letras. Se salvaron once, hinchados y torcidos, que hoy están en mi pieza, en el estante de arriba.

A veces abro uno. Huele a tierra. Mi profe de Lengua dice que los libros se cuidan y no se escriben. En la primera página de este, mi abuela anotó: «Salió el 3 de marzo de 1984. Bienvenido».

*Thiago, 17 años, Buenos Aires*

*Las personas de este texto son inventadas. Los hechos históricos son reales.*
V ¿En qué trabajaba la abuela? | era maestra | era química | era bibliotecaria | era jardinera || <Era maestra y leía mucho.>
V ¿Por qué tuvo miedo? | Habían desaparecido dos compañeras. | Su marido era guerrillero. | La biblioteca había ardido. | Perdió su trabajo en la escuela. || <Una compañera desapareció, y a la semana siguiente otra.>
V ¿Por qué es cómico lo de *La cuba electrolítica*? | Es un libro de química, no de política. | Está escrito en ruso. | Es el libro favorito de los militares. | Es un libro para cocinar. || <La cuba> er her et kar, ikke landet. Folk var så redde at de gjemte alt som kunne misforstås.
A Hvor mange bøker ble reddet? | 11 | bøker || <Se salvaron once.>
V «Nadie preguntó.» ¿Qué muestra esta frase corta? | el miedo de todos | el poco interés por la escuela | que era domingo | que todos sabían la respuesta || Å spørre var farlig. Derfor ble det stille.
V ¿Por qué escribió la abuela «Bienvenido»? | Trató el libro como a alguien que vuelve. | El libro se titulaba así. | Se lo regaló a un turista. | Estaba practicando la letra. || Boka kommer tilbake fra skjulestedet, som en som har vært i eksil eller fengsel.

# Dos nombres
~ la prueba = prøven · el resultado = resultatet · criar = oppdra, fostre · la sangre = blodet · el parto = fødselen
**¿Cuándo empezó a dudar?**
A los veinticinco. No había ninguna foto de mi madre embarazada. Cuando pregunté, mi padre, el que yo llamaba mi padre, salió a lavar el auto. Era de noche.

**¿Qué hizo entonces?**
Nada, durante dos años. Uno no quiere saber. Después fui a la oficina de las Abuelas y me sacaron sangre. Me atendió una señora que me dio caramelos como si tuviera cinco años.

**¿Y el resultado?**
Me dijeron los nombres de mis padres. Tenían veintiuno y veintidós años. Me dijeron que nací en un centro clandestino y que a mi mamá la dejaron estar conmigo cinco horas. Y que había una abuela que llevaba veintisiete años buscándome. Vivía a doce cuadras de mi casa. Seguramente nos habíamos cruzado en la panadería.

**¿Qué pasó con las personas que la criaron?**
Él fue a juicio. Ella me escribe a veces. No sé contestar a esa pregunta en una entrevista. La gente quiere que diga que los odio o que los perdono. Los días no son así.

**¿Cómo se llama usted ahora?**
Con los dos nombres. El que me pusieron y el que me habían puesto.

*Entrevista inventada, basada en lo que han contado varios nietos recuperados*
V ¿Qué la hizo dudar? | No había fotos de un embarazo. | Encontró una carta de su abuela. | Su padre se lo contó todo. | Una vecina se lo dijo en la panadería. || <No había ninguna foto de mi madre embarazada.>
V ¿Cómo reaccionó el hombre que la había criado? | Evitó la pregunta. | Le dijo la verdad. | La llevó a la oficina de las Abuelas. | Se puso a llorar. || Han gikk ut og vasket bilen, midt på kvelden.
V ¿Cómo supo quiénes eran sus padres? | por una prueba de sangre | por una foto antigua | por un programa de televisión | por el acta de nacimiento || DNA fra blodprøven ble sammenliknet med familienes.
V ¿Dónde vivía su abuela? | muy cerca de ella | en otro país | en la misma casa | nadie lo sabe || <A doce cuadras> = tolv kvartaler unna.
V «Los días no son así.» ¿Qué quiere decir? | Sus sentimientos no son simples. | No tiene tiempo para entrevistas. | Cada día odia más a esas personas. | Prefiere trabajar de noche. || Folk ønsker et klart svar: hat eller tilgivelse. Hun lever med begge deler.
V ¿Qué diferencia hay entre «me pusieron» y «me habían puesto»? | El segundo nombre es el original, el de sus padres. | No hay diferencia: los dos verbos significan lo mismo. | El primero es el nombre que eligió ella de mayor. | El segundo es el nombre de la calle de su abuela. || Grammatikken forteller historien: <habían puesto> (pluskvamperfektum) kom før <pusieron>.

# Invierno en Drammen
~ el asilo = asylet · la empanada = innbakt pai · la máquina de coser = symaskinen · el diccionario = ordboka · regresar = reise tilbake
Mis padres llegaron a Noruega en enero de 1976 con dos maletas y zapatos de verano. En el aeropuerto les dieron unos abrigos enormes. En la primera foto parecen dos osos asustados.

Mi padre había sido dirigente sindical en Concepción. Estuvo ocho meses preso. De eso no hablaba. Hablaba de la nieve, que al principio le pareció una falta de educación. En Chile era electricista y tenía chistes para todo; en Drammen cargaba papel en una fábrica y los chistes no funcionaban. «Lo peor del exilio no es la tristeza», decía. «Es volverse una persona aburrida en otro idioma.»

Los sábados venían los otros chilenos. Mi madre hacía empanadas con el único ají que se encontraba. Los noruegos del barrio firmaban cartas por los presos y aprendieron a bailar fatal. Hubo vecinos que nunca saludaron. Hubo una señora que nos tejió calcetines durante once inviernos sin decir una palabra.

En octubre de 1988 mi padre abrió una botella que llevaba años guardada. «Ahora volvemos», dijo. Yo tenía diez años, hablaba con acento de Drammen y tenía un partido el sábado. Volvieron ellos, de visita, todos los años. Yo me quedé con los calcetines.

*Las personas de este texto son inventadas. Los hechos históricos son reales.*
V ¿Por qué tuvo que irse el padre de Chile? | Era sindicalista y estuvo preso. | Quería conocer la nieve. | Encontró trabajo en una fábrica. | Tenía familia en Drammen. || <Dirigente sindical> = tillitsvalgt i fagforeningen. De ble forfulgt etter kuppet.
V ¿Por qué parecen osos en la foto? | Llevan abrigos demasiado grandes. | Están en un zoológico. | Tienen mucho pelo. | Están comiendo pescado. || De kom i sommersko og fikk store vinterfrakker.
V «La nieve le pareció una falta de educación.» ¿Qué tono tiene? | humorístico | científico | romántico | violento || Som om snøen var uhøflig mot ham.
V ¿Qué era lo peor del exilio para él? | no poder ser gracioso en noruego | no tener dinero para comer | no encontrar ají para las empanadas | no entender el fútbol || <Volverse una persona aburrida en otro idioma.>
V ¿Qué pasó en octubre de 1988? | Ganó el «No» en el plebiscito de Chile. | El padre perdió su trabajo en la fábrica. | Nació la persona que cuenta la historia. | Murió la señora de los calcetines. || Folkeavstemningen 5. oktober 1988. Teksten sier det ikke, men du kjenner datoen.
V ¿Por qué no volvieron a vivir en Chile? | El hijo ya tenía su vida en Noruega. | El gobierno noruego no los dejó salir. | La botella se rompió por el camino. | El padre había olvidado el español. || <Hablaba con acento de Drammen y tenía un partido el sábado.>
V ¿Qué representan los calcetines? | el cariño callado de una vecina | el frío de la casa en invierno | el trabajo en la fábrica de ropa | la pobreza de los refugiados || Hun sa ingenting, men strikket i elleve vintre. Det er det fortelleren tar med seg.`);
const DTR = samtaler(`@ Thiago viser Jonas Plaza de Mayo på video.
Jonas: ¿Qué son esos pañuelos pintados en el suelo?
Thiago: …
= Son el símbolo de las Madres. Por ahí caminaban. | Son de una señora que los perdió ayer. | El suelo está limpio, no te preocupes. || De hvite tørklærne er malt i en ring på plassen, der mødrene gikk.
@ Debatt i klassen.
Alumno: Pero con Pinochet la economía mejoró, ¿no?
Profesora: …
= Hubo crecimiento y también mucha pobreza. ¿Y eso justificaría la tortura? | Sí, y además hacía mejor tiempo que ahora. | La economía es una asignatura del tercer curso. || Hun svarer på det økonomiske, og stiller så det store spørsmålet.
@ Amina intervjuer en chilener i Oslo.
Amina: ¿Por qué no volvió usted a Chile en 1990?
Señor: …
= Porque mis hijos ya eran de aquí, y yo también, un poco. | Porque en 1990 no había aviones. | Volví a las ocho y cuarto. || Mange hadde bodd så lenge i Norge at «hjem» var blitt to steder.
@ Camila har lest om tallene.
Camila: Una fuente dice nueve mil y otra, treinta mil. ¿Cuál pongo?
Profesor: …
= Pon las dos y explica quién las da. | Pon la media: diecinueve mil quinientos. | No pongas números, son aburridos. || Når kildene er uenige, viser du begge og sier hvor de kommer fra. Man regner ikke ut et gjennomsnitt.
@ På museet i Buenos Aires.
Visitante: Había vecinos enfrente. ¿No oían nada?
Guía: …
= Algunos oían. Muchos tenían miedo, y otros prefirieron no saber. | No, porque todos los vecinos eran sordos. | Enfrente hay un restaurante muy bueno. || Tre ulike grunner til taushet. Det er et spørsmål det ikke er lett å svare på.`);
const BDT = bildeopp("es-panuelos", `1-2 X edificio | Es rosa y allí tiene su despacho el presidente del país. | Den er rosa, og der har presidenten i landet kontoret sitt. || Bygningen: <el edificio>. Den heter <la Casa Rosada>.
1-3 X piramide | Es blanca, y las madres caminaban a su alrededor. | Den er hvit, og mødrene gikk rundt den. || Pyramiden: <la pirámide>. Den ligner mer på en søyle, men heter <la Pirámide de Mayo>.
2-4 X plaza | La policía les prohibió quedarse quietas aquí, así que caminaron. | Politiet forbød dem å stå stille her, så de gikk. || Plassen: <la plaza>.
2-4 X panuelo | Lo llevaban en la cabeza para reconocerse. | De bar det på hodet for å kjenne hverandre igjen. || Skautet: <el pañuelo>.
3-5 X edificio | Hacia sus ventanas iba dirigida la protesta. | Det var mot vinduene her protesten var rettet. || Bygningen: <el edificio>. Det var der makten satt.
4-5 X panuelo | Empezó siendo una prenda sencilla y acabó siendo un símbolo. | Det begynte som et enkelt plagg og endte som et symbol. || Skautet: <el pañuelo>. <La prenda> = plagget.
1-3 S Los pañuelos están pintados en círculo. | V || De ligger i en ring rundt pyramiden.
1-3 S La plaza está llena de gente. | F || Det er bare to personer der: <está casi vacía>.
3-5 S Los pañuelos del suelo son de tela. | F || De er malt på bakken. Skautene mødrene bar, var av stoff.
1-3 G Skautene er malt på bakken. | Los pañuelos están [pintados|pintadas|pintando] en el suelo. || <Estar> + partisipp, som retter seg etter <los pañuelos>.
2-4 G Mødrene gikk rundt pyramiden. | Las madres caminaban [alrededor de|encima de|dentro de] la pirámide. || <Alrededor de> = rundt, <encima de> = oppå, <dentro de> = inni.
2-4 G Ingen sa til dem hvor barna var. | Nadie les [decía|decían|decir] dónde estaban sus hijos. || <Nadie> er entall: <decía>.
3-5 G De ønsket at barna deres skulle komme tilbake. | Querían que sus hijos [volvieran|volvían|volverían]. || Ønske i fortid: <querían que> + <volvieran> (eller <volviesen>).
3-5 O De hvite skautene er et symbol. | Los pañuelos blancos son un símbolo. | están || Hva noe er: <ser>.
4-5 O De pleide å møtes på plassen hver torsdag. | (Ellas) [solían reunirse/se solían reunir/solían encontrarse/se solían encontrar/solían juntarse/se reunían/se encontraban/se juntaban] en la plaza [todos los jueves/cada jueves/los jueves]. = [Todos los jueves/Cada jueves/Los jueves] [solían reunirse/se solían reunir/solían encontrarse/solían juntarse/se reunían/se encontraban/se juntaban] en la plaza. = (Ellas) [solían reunirse/se solían reunir/solían encontrarse/solían juntarse/se reunían/se encontraban/se juntaban] [todos los jueves/cada jueves/los jueves] en la plaza. | suelen/reunieron || Vane i fortiden: <solían> + infinitiv, eller <se reunían>.
4-5 O De lette etter barna sine i mange år. | (Ellas) [buscaron/estuvieron buscando] a sus hijos [durante muchos años/muchos años/por muchos años]. = (Ellas) [buscaron/estuvieron buscando] durante muchos años a sus hijos. = Durante muchos años [buscaron/estuvieron buscando] a sus hijos. | para/buscan || <Buscar> tar <a> foran mennesker. Et avgrenset tidsrom gir <indefinido>.`);
ferd({ id: "es12-dictaduras", kap: "Historien", navn: "Diktaturene i Chile og Argentina", ikon: "🤍", om: "Militærstyrene på 1970- og 1980-tallet, de forsvunne, og mødrene som nektet å gå hjem.",
  forklar: () => [
    { t: "På 1970-tallet tok militæret makten i mange land i Sør-Amerika. I Chile varte diktaturet fra 1973 til 1990, i Argentina fra 1976 til 1983.", f: F.tidslinje([[1973, "Kupp i Chile"], [1976, "Kupp i Argentina"], [1983, "Valg i Argentina"], [1988, "Chile sier No"], [1990, "Demokrati i Chile"]]) },
    { t: "Motstandere ble fengslet, torturert og drept. Mange ble borte uten at familien fikk vite noe: <los desaparecidos>. Dette er blant de groveste bruddene på menneskerettighetene i nyere historie." },
    { t: "Skautene er malt rundt pyramiden på Plaza de Mayo i Buenos Aires, der mødrene gikk. I april 1977 var de fjorten. Å spørre høyt «Hvor er barna våre?» foran presidentpalasset var livsfarlig, og tre av mødrene forsvant selv.", f: F.bilde("es-panuelos", { navn: true }) },
    { t: "Militæret sa at de reddet landet fra kommunisme og kaos. Det var uro og vold også før kuppene. Men en stat som får sine egne innbyggere til å forsvinne, bryter alle lover den er satt til å verne.", f: spalter([["Chile", "bla", ["1973–1990", "Pinochet", "el plebiscito"]], ["Argentina", "oransje", ["1976–1983", "la junta militar", "las Madres y las Abuelas"]]]) },
    { t: "Verbet <desaparecer> brukes vanligvis slik: <El gato desapareció.> Her ble det et substantiv for mennesker: <los desaparecidos>. På Plaza de Mayo gikk mødrene hver uke, derfor <imperfecto>.", f: linjer([["Su hijo", ["desapareció", "rod", "én gang"], "un martes."], ["Ella", ["iba", "bla", "hver uke"], "a la plaza los jueves."]]) },
    { t: "Krav i fortiden: <Exigían que les dijeran la verdad.> De krevde at de skulle få vite sannheten." }
  ],
  oppgave: medBilde(BDT, grader([
    [DTO.par(4), DTO.b, forst(DTS, 0, 10), B.fyll(DTB), les(DTT)],
    [DTO.par(5), DTO.a, forst(DTS, 2, 17), B.fyll(DTB), DTV.bygg, replikk(DTR), les(DTT)],
    [DTD.par(4), av(DTS), av(DTS), B.velg(DTB), DTV.bygg, replikk(DTR), les(DTT)],
    [DTD.b, av(DTS), B.rett(DTB), B.bygg(DTB), DTV.skriv, replikk(DTR), les(DTT)],
    [DTD.a, av(DTS), B.rett(DTB), B.flere(DTB), DTV.skriv, DTV.skriv, les(DTT)]])) });

/* ==================== Historie: revolusjonene i Mexico og på Cuba ====================
   Mexico: opprøret 20. november 1910, Díaz gikk av 25. mai 1911, Plan de Ayala november 1911, Villa og Zapata i Mexico by desember 1914, grunnloven 5. februar 1917, Zapata drept 1919, Villa 1923. Minst én million færre innbyggere, også på grunn av sult, sykdom og utvandring.
   Cuba: Batistas kupp 10. mars 1952, Moncada 26. juli 1953, Granma 2. desember 1956, Batista flyktet 1. januar 1959, Playa Girón april 1961, alfabetiseringen 1961 (707 000 lærte å lese, offisielt fra 23 til 3,9 %), missilkrisen oktober 1962, Mariel 1980 (rundt 125 000), protester 11. juli 2021.
   Med vilje ingenting om situasjonen på Cuba etter 2021, for den endrer seg fort. Elena, Ofelia, Chucha og brevene er oppdiktet. */
const RVO = PAR(parbank(`la revolución = revolusjonen
el campesino = bonden
la tierra = jorda
la hacienda = storgodset
la libertad = friheten
la igualdad = likheten
el líder = lederen
luchar = kjempe
rico = rik
la isla = øya
el caballo = hesten
la promesa = løftet
el terrateniente = godseieren
derrocar = styrte
la huelga = streiken
expropiar = ekspropriere, ta over eiendom
la alfabetización = det å lære folk å lese og skrive
el embargo = handelsembargoen
el partido único = ettpartistaten, det eneste partiet
la guerrilla = geriljaen
la escasez = mangelen
el ideal = idealet
el disidente = den som er uenig med regimet
la reelección = gjenvalget`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const RVD = PAR(parbank(`el campesino = alguien que trabaja en el campo
el terrateniente = el dueño de muchísima tierra
la hacienda = una finca enorme con casa y trabajadores
derrocar = quitar del poder a un gobierno
expropiar = pasar una propiedad privada a manos del Estado
la alfabetización = enseñar a leer y escribir
la escasez = no hay suficiente de algo
la reelección = ser elegido otra vez
el partido único = no se permite ningún otro grupo político
la guerrilla = un grupo armado pequeño que se mueve por el campo
el disidente = el que no está de acuerdo con el poder y lo dice
la promesa = lo que dices que vas a hacer`), { par: "<Relaciona cada palabra con su definición.>", a: "<¿Qué palabra es?>", b: "<¿Qué significa?>" }, "", "Begynn med ordene som ligner på norsk. Hvilke definisjoner handler om personer?");
const RVB = bank(`La Revolución mexicana [empezó|empezaba|empiece] en 1910. | Den meksikanske revolusjonen begynte i 1910. | fortid
Los campesinos no [tenían|tuvieran|tengan] tierra propia. | Bøndene hadde ikke egen jord. | bakgrunn
Zapata [era|estaba|hay] del estado de Morelos. | Zapata var fra delstaten Morelos. | ser
Batista se [fue|iba|vaya] de Cuba la noche de Año Nuevo. | Batista dro fra Cuba nyttårsnatten. | fortid
Miles de jóvenes enseñaron a [leer|leyendo|leído] a los campesinos. | Tusenvis av ungdommer lærte bøndene å lese. | inf | | | Miles de jóvenes enseñaron a los campesinos a leer.
El gobierno [expropió|expropiara|expropie] las empresas extranjeras. | Regjeringen overtok de utenlandske selskapene. | fortid
Muchas familias ya [habían salido|han salido|salgan] de la isla en 1962. | Mange familier hadde alt dratt fra øya i 1962. | for
Los campesinos querían que la tierra [fuera|era|sería] de quien la trabajaba. | Bøndene ville at jorda skulle tilhøre den som dyrket den. | konj
Prometió que [habría|haya|hubo] elecciones muy pronto. | Han lovet at det snart skulle bli valg. | sagt
No permitían que nadie [criticara|criticaba|criticó] al gobierno. | De tillot ikke at noen kritiserte regjeringen. | konj
Lucharon para que sus hijos [tuvieran|tenían|tendrían] una escuela. | De kjempet for at barna deres skulle få en skole. | konj
Se fue sin que su padre lo [supiera|sabía|supo]. | Hun dro uten at faren hennes visste det. | konj
Si [hubiera nacido|habría nacido|nació] en el campo, quizá habría pensado de otra manera. | Hvis han var født på landet, ville han kanskje ha tenkt annerledes. | tapt
Hablaba de la isla como si la [hubiera dejado|había dejado|dejó] ayer. | Hun snakket om øya som om hun hadde forlatt den i går. | comosi`, {
  fortid: "En enkelt hendelse: <indefinido>.", bakgrunn: "Slik var situasjonen: <imperfecto>.", ser: "Hvor noen kommer fra: <ser de>.", inf: "<Enseñar a> + infinitiv.", for: "Det var alt skjedd i 1962: <habían> + partisipp.", sagt: "Et løfte om framtiden, fortalt i fortid: <condicional>.",
  konj: "<Querer que>, <no permitir que>, <para que> og <sin que> gir konjunktiv, i fortid <imperfecto de subjuntivo>.", tapt: "<Si> + <hubiera> + partisipp, så <habría> + partisipp.", comosi: "<Como si> får alltid konjunktiv. Om noe før: <hubiera> + partisipp." });
const RVV = OV(obank(`De kjempet for friheten. | (Ellos) lucharon por la libertad. = (Ellos) luchaban por la libertad. = (Ellas) lucharon por la libertad. = (Ellas) luchaban por la libertad. = (Ellos) pelearon por la libertad. = (Ellos) combatieron por la libertad. | para / de || <Luchar por> = kjempe for.
Bøndene ville ha jord. | Los campesinos querían tierra. = Los campesinos querían tierras. = Los campesinos querían tener tierra. = Los campesinos querían tener tierras. = Los campesinos querían la tierra. | quería / tengan || <Querían>: et ønske som varte.
Diktatoren flyktet om natta. | El dictador huyó de noche. = El dictador huyó por la noche. = El dictador escapó por la noche. = El dictador escapó de noche. = El dictador se escapó de noche. = El dictador huyó en la noche. = El dictador se fue de noche. = El dictador se escapó por la noche. | huía / al || En hendelse: <huyó>.
Mange lærte å lese. | Muchos aprendieron a leer. = Muchas personas aprendieron a leer. = Mucha gente aprendió a leer. | enseñaron / de || <Aprender a> = lære seg. <Enseñar a> = lære bort.
Familien min mistet butikken. | Mi familia perdió la tienda. = Mi familia perdió su tienda. = Mi familia perdió el negocio. | perdía / los || <Perder> = miste.
Ikke alle var enige. | No todos estaban de acuerdo. = No todo el mundo estaba de acuerdo. = No todas las personas estaban de acuerdo. = No todas estaban de acuerdo. = No todos estuvieron de acuerdo. | eran / en || <Estar de acuerdo> = være enig.
De lovet at alle skulle få jord. | (Ellos) prometieron que todos tendrían tierra. = (Ellos) prometieron que todos tendrían tierras. = (Ellos) prometieron que todos recibirían tierra. = (Ellos) prometieron que todos iban a tener tierra. = (Ellos) prometieron tierra para todos. = (Ellos) prometieron que todo el mundo tendría tierra. = (Ellos) prometieron que todos recibirían tierras. = (Ellas) prometieron que todos tendrían tierra. = (Ellos) prometieron que habría tierra para todos. = (Ellos) prometieron que todos iban a recibir tierra. | tengan / tuvieron || Framtid i fortid: <tendrían>.
Hvis de hadde hatt jord, ville de ikke ha gjort opprør. | Si hubieran tenido tierra, no se habrían rebelado. = Si hubieran tenido tierra, no se habrían levantado. = Si hubiesen tenido tierra, no se habrían rebelado. = Si hubieran tenido tierra, no se hubieran rebelado. = Si hubieran tenido tierras, no se habrían rebelado. = Si hubieran tenido tierra, no habrían hecho una revolución. = Si hubieran tenido tierra, no habrían hecho la revolución. = No se habrían rebelado si hubieran tenido tierra. = Si hubieran tenido tierras, no se habrían levantado. = Si hubieran tenido tierra, no se habrían sublevado. | habrían / tendrían || <Rebelarse> = gjøre opprør. <Si> + <hubieran>, så <habrían>.`));
const RVS = spm(`A Hvilket år begynte den meksikanske revolusjonen? | 1910 || 20. november 1910. Porfirio Díaz hadde sittet med makten i over tretti år.
A Hvilket år vant Fidel Castro og geriljaen på Cuba? | 1959 || Diktatoren Batista flyktet 1. januar 1959.
K Trykk på øya der Fidel Castro og Che Guevara tok makten i 1959. | mellomamerika | CU || Cuba ligger omtrent 150 kilometer fra Florida. Den korte avstanden har betydd mye for historien.
K Trykk på landet der Emiliano Zapata og Pancho Villa kjempet. | mellomamerika | MX || Mexico. Zapata i sør, Villa i nord.
v Hva krevde Zapata først og fremst? | at bøndene skulle få jord | at Mexico skulle få en konge | at togene skulle gå i tide | at kirken skulle styre skolene || <Tierra y libertad> er slagordet som huskes. De fleste på landet jobbet for store godseiere.
v Hva gjorde Mexico i 1917? | vedtok en ny grunnlov med rettigheter for arbeidere og bønder | gikk til krig mot Spania på nytt | solgte nordstatene til USA | forbød alle aviser || Grunnloven gjelder fortsatt, med mange endringer. Den var en av de første i verden med sosiale rettigheter.
v Hva var bakgrunnen for opprøret på Cuba? | Batista hadde tatt makten ved et kupp i 1952. | Spania hadde nettopp erobret øya på nytt. | Kongen nektet å betale skatt til folket. | Øya hadde mistet all forbindelse med omverdenen. || Det var stor forskjell på by og land, korrupsjon og politivold.
v Hva skjedde i oktober 1962? | Sovjetiske atomraketter på Cuba holdt på å utløse krig. | Cuba ble medlem av NATO. | Castro tapte et valg. | Det ble funnet olje på øya. || Cubakrisen varte i tretten dager. Sovjetunionen trakk rakettene tilbake.
s I 1961 dro over hundre tusen ungdommer ut på landsbygda på Cuba for å lære folk å lese. | V || Ifølge myndighetene lærte over 700 000 å lese. Kritikere peker på at lærebøkene også var politisk propaganda.
s På Cuba har det vært lov å stifte andre partier enn kommunistpartiet siden 1959. | F || Fra 1960-tallet har bare ett parti vært tillatt. Menneskerettighetsorganisasjoner har i mange år kritisert fengsling av opposisjonelle.
V ¿Quiénes eran las soldaderas? | mujeres que iban con los ejércitos en la Revolución mexicana | las esposas de los presidentes | las hijas de los terratenientes | unas actrices de cine || De lagde mat, pleide sårede, og noen kjempet selv. <La Adelita> er den mest kjente sangen om dem.
V ¿Qué es un corrido? | una canción que cuenta una historia | una carrera de caballos | un plato con maíz | una carta muy larga || Før radioen kom, var <corridos> en måte å spre nyheter på i Mexico.
V «Sufragio efectivo, no reelección.» ¿Contra qué protestaba Madero? | contra un presidente que nunca se iba | contra los impuestos del maíz | contra el voto de las mujeres | contra la guerra con España || Porfirio Díaz vant «valg» etter valg. I Mexico kan en president fortsatt ikke gjenvelges.
F ¿Qué destacan quienes defienden la Revolución cubana? | la sanidad gratuita ; la alfabetización | la libertad de prensa ; las elecciones entre varios partidos || Tilhengere peker på helse og skole. Motstandere peker på det som mangler: frie valg, fri presse og mat i butikkene.
C ¿México o Cuba? | México: Zapata ; Pancho Villa ; la Constitución de 1917 / Cuba: Fidel Castro ; Batista ; la crisis de los misiles || Che Guevara var argentiner og kjempet på Cuba.
R Ordena los hechos de Cuba. | Batista da un golpe de Estado. / Un grupo ataca el cuartel Moncada. / Batista huye. / Fracasa la invasión de Playa Girón. / Crisis de los misiles. || 1952, 1953, 1959, 1961 og 1962.
P ¿Quién habla? Relaciona. | «La tierra es de quien la trabaja.» = un campesino de Morelos / «Me quitaron la tienda de mi padre.» = un comerciante exiliado en Miami / «Gracias a la campaña, mi madre firmó por primera vez.» = el hijo de una campesina cubana / «Llevo treinta años en el poder y todo está en orden.» = Porfirio Díaz || Samme revolusjon ser ulik ut etter hvor man står.
M Trykk på setningen som er **mest nøytral**. | Los héroes liberaron la isla del tirano. / Unos bandidos robaron un país entero. / En enero de 1959 los rebeldes entraron en La Habana. / Por fin triunfó la justicia. | 2 || Ord som <héroes>, <tirano>, <bandidos> og <por fin> forteller hva den som skriver, mener.
G Una historia. | Mi bisabuela [tenía|tuvo|tuviera] quince años cuando los soldados [llegaron|llegaban|llegaran] al pueblo. Su padre le pidió que se [escondiera|escondió|escondía] en el pozo. Estuvo allí dos días y, según ella, no [volvió|volvía|volviera] a tener miedo de nada. || Alder: <tenía>. Hendelser: <llegaron, volvió>. <Pidió que> + konjunktiv.
S «Revolución» significa siempre lo mismo para todos. | F || For noen betyr det rettferdighet, for andre tap og eksil. Spør hvem som forteller.`);
const RVT = tekster(`# La silla
~ el Palacio Nacional = presidentpalasset · el sombrero = hatten · sentarse = sette seg · quemar = brenne · desconfiado = mistenksom
En diciembre de 1914 dos ejércitos de campesinos entraron en la Ciudad de México. Los del sur venían con Emiliano Zapata; los del norte, con Pancho Villa. La gente rica cerró las ventanas. Esperaba un desastre. Cuentan que los soldados de Zapata llamaban a las puertas para pedir, con mucha educación, un poco de tortilla.

Hay una foto muy famosa de aquellos días. Están en el Palacio Nacional, delante de la silla del presidente. Villa se ha sentado en ella y se ríe como un niño en la feria. A su lado está Zapata, con el sombrero enorme en la rodilla y cara de dentista. No mira la silla. Mira a la cámara como si fuera a morderlo.

Se dice que Villa le ofreció el sitio y que Zapata contestó que no, que esa silla volvía malos a los hombres buenos y que lo mejor sería quemarla. Puede que no lo dijera así. Las frases perfectas casi siempre se escriben después.

Ninguno de los dos llegó a presidente. A Zapata lo mataron en una trampa en 1919; a Villa, dentro de su coche, en 1923. La silla sigue allí.
V ¿Quiénes entraron en la capital? | campesinos del norte y del sur | soldados de Estados Unidos | los ricos de la ciudad | los amigos de Porfirio Díaz || Zapatas menn fra sør, Villas fra nord.
V ¿Qué esperaba la gente rica? | violencia y robos | una fiesta | un nuevo presidente | tortillas gratis || <Esperaba un desastre.> De lukket vinduene.
V ¿Cómo está Zapata en la foto? | serio y desconfiado | muerto de risa | sentado en la silla | dormido || <Cara de dentista>, og han ser på kameraet som om det kunne bite.
V ¿Qué dijo Zapata de la silla, según la leyenda? | que cambiaba a las personas | que era muy incómoda | que quería llevársela a casa | que Villa la había roto || <Volvía malos a los hombres buenos>: Makt ødelegger.
V «Las frases perfectas casi siempre se escriben después.» ¿Qué nos advierte el autor? | Quizá Zapata nunca dijo eso. | Zapata escribía muy bien. | La foto es falsa. | Villa inventó la fotografía. || Historiske sitater blir ofte finpusset i ettertid. Se etter kilden.
V ¿Por qué es fuerte la última frase? | El poder dura más que las personas. | La silla es muy cara y antigua. | Nadie ha querido sentarse nunca más. | Zapata tenía miedo de los muebles. || De to lederne er døde, men stolen, makten, står der ennå.

# La Chucha
~ la tatarabuela = tippoldemoren · el cañón = kanonen · la trenza = fletta · el corrido = fortellende sang · presumir = skryte
En mi familia todos presumimos de la tatarabuela Jesusa, la Chucha. La foto está en la sala: una muchacha con dos trenzas, una falda larga, un bebé en un brazo y un rifle en el otro. Mi abuela Carmen dice que tenía diecisiete años, como yo. Yo a veces olvido las llaves.

La Chucha no fue a la Revolución por sus ideas. Fue porque mi tatarabuelo no sabía hacer tortillas. Así lo contaba ella. Las soldaderas viajaban en el techo de los trenes, cocinaban para todos y curaban heridas. En los libros salen al final del capítulo, en un recuadro.

Un día mataron a mi tatarabuelo y ella siguió con la tropa. «¿Adónde iba a ir?», decía. Hay quien jura que disparó un cañón. Mi abuela jura que no, que lo limpiaba.

Después de la guerra pidió la pensión de soldado. Le contestaron que las mujeres no habían sido soldados, sino «acompañantes». Guardó la carta setenta años. Escribió en el reverso la receta del mole. «Así por lo menos sirve de algo», decía. La receta es buenísima.

*Mateo, 17 años, Ciudad de México*

*Las personas de este texto son inventadas. Los hechos históricos son reales.*
V ¿Qué lleva la Chucha en la foto? | un bebé y un rifle | un cañón | unas llaves y una carta | un plato de mole || <Un bebé en un brazo y un rifle en el otro.>
V ¿Por qué fue a la guerra, según ella? | para cocinar para su marido | por sus ideas políticas | para ganar dinero | para conocer a Zapata || <Porque mi tatarabuelo no sabía hacer tortillas.> En spøk, men også sant for mange.
V ¿Qué hacían las soldaderas? | cocinaban y curaban heridas | escribían los libros de historia | conducían los trenes | dirigían el ejército || De reiste på taket av togene og holdt hærene i live.
V ¿Qué critica Mateo de los libros? | Dan muy poco espacio a las mujeres. | Tienen demasiadas fotografías. | No hablan nunca de la Revolución. | Son demasiado caros para su familia. || <Salen al final del capítulo, en un recuadro> = de står i en liten ramme til slutt.
V ¿Por qué no le dieron la pensión? | No reconocieron que había sido soldado. | Había perdido la fotografía y los papeles. | Era demasiado joven para pedirla. | No sabía escribir una carta. || De kalte henne <acompañante>, ledsager.
V ¿Qué muestra el gesto de escribir la receta en la carta? | dignidad y humor ante una injusticia | que no tenía papel en casa | que había perdonado al gobierno | que le gustaba mucho cocinar || Brevet fra staten var ikke verdt noe. Hun gjorde det nyttig selv.

# El farol de Elena
~ el farol = lykten · la cartilla = lesebok for begynnere · el bohío = enkel hytte på landet · la hamaca = hengekøya · el uniforme = uniformen
En 1961 yo tenía trece años, vivía en La Habana y no sabía encender un fogón. Mi madre firmó el permiso llorando. Éramos más de cien mil chicos y chicas. Nos dieron un uniforme, una hamaca, dos libros y un farol.

Me mandaron a la sierra, a casa de Eusebio y Caridad. No había luz ni baño. De día trabajaba con ellos en el café, y lo hacía tan mal que Eusebio me pidió, por favor, que descansara. De noche encendíamos el farol y abríamos la cartilla. La primera lección hablaba del gobierno. Ya de mayor entendí que no era casualidad.

Caridad aprendió en dos meses. Eusebio tenía cincuenta y ocho años y las manos como raíces. Rompía los lápices. Una noche escribió «Eusebio», lo miró mucho rato y preguntó: «¿Ese soy yo?».

Han pasado muchas cosas desde entonces. Mi hermano se fue de Cuba en los noventa, en una balsa. Mi sobrina estuvo presa por protestar. Yo misma tengo días de creer y días de no creer en nada. Pero si me preguntan por el farol, contesto lo mismo que a los trece años: aquello fue verdad.

*Las personas de este texto son inventadas. Los hechos históricos son reales.*
V ¿Qué edad tenía Elena cuando se fue? | trece años | cincuenta y ocho años | dos meses | dieciocho años || <En 1961 yo tenía trece años.>
V ¿Para qué fue a la sierra? | para enseñar a leer | para aprender a cocinar | para ver a su hermano | para luchar contra Batista || Hun var med i alfabetiseringskampanjen.
V ¿Por qué le pidió Eusebio que descansara? | Trabajaba muy mal en el campo. | Estaba enferma. | Era de noche. | Hacía demasiado ruido. || En høflig måte å si at hun ikke var til hjelp i kaffeåkeren.
V ¿Qué entendió Elena «ya de mayor»? | Que los libros también eran propaganda. | Que la cartilla tenía faltas de ortografía. | Que Eusebio sabía leer desde el principio. | Que la sierra estaba lejos de La Habana. || Den første leksjonen handlet om regjeringen, og det var ikke tilfeldig.
V ¿Por qué es emocionante la pregunta «¿Ese soy yo?»? | Ve su propio nombre escrito por primera vez. | No recuerda cómo se llama. | No se reconoce en una fotografía. | Cree que Elena ha escrito otra palabra. || Mannen er 58 år og ser navnet sitt på papiret.
V ¿Cómo ve Elena la Revolución hoy? | Con dudas, pero sin negar lo bueno que vivió. | Como un éxito completo, sin ningún problema. | Como un error del que no quiere hablar. | Como algo que solo interesa a los jóvenes. || Broren flyktet, niesen satt i fengsel, og likevel var det hun opplevde i fjellet, ekte.

# Una maleta en Mariel
~ el puerto = havna · la escoria = avskummet · el huevo = egget · el joyero = gullsmeden; smykkeskrinet · la balsa = flåten
Mi abuelo tenía una relojería en Matanzas. En 1968 el gobierno cerró los últimos negocios privados, hasta los puestos de fritas. Un funcionario hizo una lista de todo: once relojes de pared, dos lupas, una silla. Mi abuelo firmó. Al salir, le dio cuerda al reloj grande, por costumbre.

En la primavera de 1980 se abrió el puerto de Mariel y unas ciento veinticinco mil personas se fueron a la Florida en barcos de todo tipo. Mi madre tenía dieciséis años. Cuando los vecinos se enteraron, hubo un «acto de repudio» delante de la casa: gritos, carteles, huevos. «Con lo difícil que era conseguir huevos», dice mi madre. Entre los que gritaban estaba su mejor amiga. No la miró.

En Miami tampoco los esperaban con flores. Los periódicos hablaban de criminales. Mi abuelo arregló relojes en un garaje hasta los ochenta y dos años.

La amiga escribió en 1994, el año de las balsas. Decía: «Me obligaron. No, no es verdad: no me obligaron. Tuve miedo». Mi madre tardó un mes en contestar. Ahora hablan cada domingo. De política no hablan nunca. Hablan de huevos, a veces, y se ríen.

*Ofelia, 24 años, Miami*

*Las personas de este texto son inventadas. Los hechos históricos son reales.*
V ¿Qué perdió el abuelo en 1968? | su relojería | su casa | un barco | un puesto de fritas || <Mi abuelo tenía una relojería>, og staten stengte alle private butikker.
V ¿Qué pasó delante de la casa en 1980? | Los vecinos los insultaron. | Les hicieron una fiesta. | Llegó un barco. | La policía les dio un permiso. || <Un acto de repudio>: organisert hets mot dem som ville reise.
V «Con lo difícil que era conseguir huevos.» ¿Qué tono tiene? | amargo, pero con humor | muy agradecido | de pura alegría | de publicidad || Det var matmangel, og likevel ble egg kastet på dem.
V ¿Cómo los recibieron en Miami? | con desconfianza | con flores y música | con trabajo para todos | nadie supo que llegaban || Avisene skrev om kriminelle. De var ikke velkomne overalt der heller.
V ¿Por qué se corrige la amiga en la carta? | Quiere ser sincera sobre su culpa. | No sabe escribir bien en español. | Ha olvidado lo que pasó aquel día. | Alguien está leyendo la carta con ella. || Først skylder hun på andre, så tar hun ansvar: <Tuve miedo.>
V ¿Qué muestra el final? | Se puede recuperar una amistad sin estar de acuerdo. | La política es el tema preferido de las dos amigas. | La madre no ha perdonado nunca a su amiga. | En Miami los huevos son más caros que en Cuba. || De lar politikken ligge og ler av det som en gang gjorde vondt.

# Dos manuales, una isla
~ el manual = læreboka · el párrafo = avsnittet · subrayar = streke under · el adjetivo = adjektivet · según = ifølge
La profesora repartió dos hojas. «Son de dos libros de historia», dijo. «No voy a decir de dónde. Subrayen los verbos y los adjetivos.»

**Texto A.** En 1959 el pueblo cubano, dirigido por jóvenes heroicos, derrotó a una dictadura corrupta apoyada por Estados Unidos. La Revolución entregó la tierra a los campesinos, abrió escuelas y hospitales y devolvió la dignidad a los pobres. El cruel bloqueo norteamericano ha intentado desde entonces ahogar a la isla.

**Texto B.** En 1959 Fidel Castro tomó el poder y prometió elecciones que nunca llegaron. Su régimen fusiló a cientos de adversarios, confiscó negocios y cerró los periódicos libres. Más de un millón de cubanos ha huido de la pobreza y la represión que trajo el comunismo.

Trabajamos media hora en silencio. Una chica levantó la mano: «Profe, ¿cuál es el bueno?». La profesora sonrió como si llevara toda la mañana esperando esa pregunta. «Busquen un dato falso», dijo. No encontramos ninguno. Encontramos, en cambio, catorce cosas que A sabía y B callaba, y otras catorce al revés.

De tarea teníamos que escribir un texto C. Es la tarea más difícil que me han puesto. El mío empezaba así: «Depende de a quién le preguntes, pero no todo depende de eso».
V ¿Qué tenían que subrayar los alumnos? | verbos y adjetivos | nombres de ciudades | faltas de ortografía | fechas || Adjektivene og verbene avslører holdningen til den som skriver.
V ¿Qué texto habla bien de la Revolución? | el A | el B | los dos | ninguno || <Jóvenes heroicos>, <devolvió la dignidad>.
V ¿Qué menciona solo el texto B? | las elecciones prometidas | las escuelas nuevas | el bloqueo de Estados Unidos | la dictadura anterior || <Prometió elecciones que nunca llegaron.>
V ¿Por qué no sirve buscar un dato falso? | Los dos textos engañan con lo que callan. | Los dos textos están escritos en otra lengua. | La profesora ya había corregido los errores. | Los datos del texto A están todos inventados. || Begge sier sant, men velger bort det som ikke passer.
V «Depende de a quién le preguntes, pero no todo depende de eso.» ¿Qué quiere decir? | Hay opiniones, pero también hay hechos. | La verdad no existe en ningún caso. | Solo los cubanos pueden hablar de Cuba. | Los manuales siempre dicen la verdad. || Man kan vurdere ulikt, men fengslingen skjedde, og skolene ble bygd.
V ¿Qué aprendieron en esta clase? | a leer con preguntas | a memorizar fechas | a elegir un bando | a copiar un texto || Hva står her, hvem skrev det, og hva er utelatt?`);
const RVR = samtaler(`@ Jonas har på seg en T-skjorte med Che Guevara.
Chica cubana: ¿Sabes quién es ese?
Jonas: …
= Sí, pero sospecho que tú me vas a contar algo que no sé. | Sí, es el cantante de un grupo de rock. | No, me la compró mi madre en Bergen. || For noen er han en helt, for andre en som lot motstandere henrette. Jonas er klok nok til å lytte.
@ Mateo og bestemoren.
Mateo: Abuela, ¿la Chucha era valiente?
Abuela: …
= Tenía miedo y siguió. Eso es ser valiente, ¿no? | Valía cien pesos, pero la vendimos. | Era de Oaxaca, como el queso. || <Valiente> = modig. Ikke å forveksle med <valer>, å være verdt.
@ Diskusjon i timen.
Alumno: Una revolución sin violencia no es posible.
Alumna: …
= ¿Seguro? Piensa en Portugal en 1974. | La violencia se escribe con uve. | No es posible aparcar aquí los lunes. || I Portugal falt diktaturet med nellikrevolusjonen, nesten uten skudd. Et moteksempel er et sterkt argument.
@ Camila snakker med en kubansk musiker.
Camila: ¿Usted está a favor o en contra?
Músico: …
= Muchacha, yo estoy a favor de comer y de poder hablar. | Sí, a favor del viento se navega mejor. | En contra de la pared hay una guitarra. || Han vil ikke velge side, men sier to ting som betyr noe for ham: mat og ytringsfrihet.
@ Amina leser på et skilt i Mexico by.
Amina: ¿Por qué hay una calle 20 de Noviembre en cada ciudad?
Mateo: …
= Porque ese día de 1910 empezó la Revolución. | Porque el 20 de noviembre hace mucho calor. | Porque las calles tienen veinte casas. || I Mexico er det vanlig å gi gater navn etter datoer: <5 de Mayo>, <16 de Septiembre>.`);
ferd({ id: "es12-revoluciones", kap: "Historien", navn: "Revolusjonene i Mexico og på Cuba", ikon: "🐎", om: "Mexico fra 1910 og Cuba fra 1959, fortalt av folk som vant noe og folk som mistet noe.",
  forklar: () => [
    { t: "I 1910 gjorde folk i Mexico opprør mot en president som hadde styrt i over 30 år. Bøndene ville ha jord: <tierra y libertad>.", f: F.tidslinje([[1910, "Opprøret begynner"], [1911, "Díaz går av"], [1914, "Villa og Zapata i hovedstaden"], [1917, "Ny grunnlov"], [1919, "Zapata drept"]]) },
    { t: "På Cuba styrtet Fidel Castro og geriljaen hans diktatoren Batista i 1959. Landet fikk gratis skole og helse, men også ettpartistat, sensur og politiske fanger. Over en million har forlatt øya.", f: F.tidslinje([[1952, "Batistas kupp"], [1959, "Castro vinner"], [1962, "Rakettkrisen"], [1980, "Mariel"], [2021, "Store protester"]]) },
    { t: "Derfor finnes det mer enn én fortelling. Se på ordene de bruker. <Los gusanos> (makkene) er et skjellsord som ble brukt om dem som reiste:", f: tab([["For", "Nøytralt", "Mot"], ["<el triunfo>", "<la toma del poder>", "<el comienzo de la dictadura>"], ["<el bloqueo>", "<el embargo>", "<las sanciones>"], ["<los gusanos>", "<los emigrantes>", "<los exiliados>"]]) },
    { t: "Det noen lovet, ønsket eller forbød i fortiden:", f: linjer([["Prometió", "que", ["habría", "gronn", "løfte"], "elecciones."], ["Querían", "que", ["hubiera", "lilla", "ønske"], "elecciones."], ["Prohibió", "que", ["hubiera", "lilla", "forbud"], "elecciones."]]) },
    { t: "Når du skriver om dette: fortell hva som skjedde, hvem som forteller, og hva kilden ikke nevner." }
  ],
  oppgave: grader([
    [RVO.par(4), RVO.b, forst(RVS, 0, 10), B.fyll(RVB), les(RVT)],
    [RVO.par(5), RVO.a, forst(RVS, 2, 17), B.fyll(RVB), RVV.bygg, replikk(RVR), les(RVT)],
    [RVD.par(4), av(RVS), av(RVS), B.velg(RVB), RVV.bygg, replikk(RVR), les(RVT)],
    [RVD.b, av(RVS), B.rett(RVB), B.bygg(RVB), RVV.skriv, replikk(RVR), les(RVT)],
    [RVD.a, av(RVS), B.rett(RVB), B.flere(RVB), RVV.skriv, RVV.skriv, les(RVT)]]) });
}
