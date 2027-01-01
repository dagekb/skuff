/* Skolen: spansk, VG2. Urfolk, nyheter, litteratur og dikt. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-12.js. */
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
const lesing = (o, l, ekstra, vb, bilde) => ferd({ lang: true, ...o, oppgave: medBilde(bilde, leseopp(l, ekstra, vb), .3) });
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

/* ==================== Samfunn: urfolk ====================
   Rundt 58 millioner i over 800 folk, omtrent 10 % av innbyggerne (CEPAL, 2018/2020). ILO-konvensjon 169 fra 1989, Norge ratifiserte som første land i 1990. Bolivia: grunnloven fra 2009 har 36 offisielle urfolksspråk i tillegg til spansk.
   Paraguay: guaraní offisielt siden 1992. Gardi Sugdub: flyttet til Isber Yala på fastlandet i juni 2024, rundt 300 familier. Fosen-dommen: HR-2021-1975-S. Sannhets- og forsoningskommisjonen: 1. juni 2023. Quechua: rundt 8 millioner (kildene varierer). */
const PBO = PAR(parbank(`el pueblo indígena = urfolket || Mange bruker <pueblos originarios>.
la lengua materna = morsmålet
la tierra = jorda
el derecho = rettigheten
la comunidad = lokalsamfunnet
la tradición = tradisjonen
el antepasado = forfaren
la mayoría = flertallet
la minoría = mindretallet
reconocer = anerkjenne
traducir = oversette
el orgullo = stoltheten
la vergüenza = skammen
el tejido = det vevde stoffet
perderse = gå tapt, gå seg bort
el territorio = territoriet, området
la consulta previa = det å spørre urfolk på forhånd
la educación bilingüe = tospråklig undervisning
el despojo = fratakelsen, det å bli fratatt land
la autonomía = selvstyret
pedir perdón = be om unnskyldning
la reparación = oppreisningen
el hablante = den som snakker et språk
el reno = reinen`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const PBD = PAR(parbank(`la lengua materna = la primera lengua que aprendes en casa
el antepasado = alguien de tu familia que vivió hace mucho
la autonomía = poder decidir sobre tus propios asuntos
la consulta previa = preguntar a la comunidad antes de empezar un proyecto
la educación bilingüe = clases en dos lenguas
el despojo = quitarle a alguien su tierra
la minoría = un grupo más pequeño que el resto
reconocer = aceptar de forma oficial que algo existe
traducir = pasar un texto de una lengua a otra
la reparación = lo que se hace para compensar un daño
el orgullo = lo que sientes cuando estás contento de lo que eres
el hablante = la persona que usa una lengua`), { par: "<Relaciona cada palabra con su definición.>", a: "<¿Qué palabra es?>", b: "<¿Qué significa?>" }, "", "Er det en person, en handling eller en følelse?");
const PBB = bank(`En Bolivia [se hablan|hablan se|se habla] muchas lenguas. | I Bolivia snakkes det mange språk. | se
El guaraní [es|está|hay] lengua oficial en Paraguay. | Guaraní er offisielt språk i Paraguay. | ser
Mi abuela no me [enseñó|enseñara|enseñe] quechua. | Bestemoren min lærte meg ikke quechua. | fortid
En la escuela les [prohibían|prohibieran|prohíban] hablar su lengua. | På skolen forbød de dem å snakke språket sitt. | bakgrunn
Viven en estas montañas [desde hace|desde|hace] siglos. | De har bodd i disse fjellene i århundrer. | tid
Nadie les [preguntó|preguntaron|preguntado] antes de construir la carretera. | Ingen spurte dem før veien ble bygd. | ingen
Quieren que su lengua [se enseñe|se enseña|se enseñará] en la escuela. | De vil at språket deres skal læres bort på skolen. | konj
Exigen que el gobierno [respete|respeta|respetará] el acuerdo. | De krever at regjeringen respekterer avtalen. | konj
No hay que hablar de ellos como si [fueran|son|serían] del pasado. | Man må ikke snakke om dem som om de hørte fortiden til. | comosi
Es una lengua que [hablan|hablen|habla] ocho millones de personas. | Det er et språk som åtte millioner mennesker snakker. | kjent
Antes de que [llegaran|llegaron|llegaban] los españoles, había grandes ciudades. | Før spanjolene kom, fantes det store byer. | konj
Pidieron que se [consultara|consultó|consultaría] a la comunidad. | De ba om at lokalsamfunnet måtte bli spurt. | konj
La cineasta [cuya|que|cuyo] madre es mapuche rodó un documental. | Filmskaperen som har en mapuchemor, lagde en dokumentar. | cuyo
Si los [hubieran escuchado|habrían escuchado|escucharon], no habría habido conflicto. | Hvis de hadde lyttet til dem, ville det ikke ha blitt konflikt. | tapt`, {
  se: "<Se> + verb i flertall når tingen er flertall: <se hablan muchas lenguas>.", ser: "Hva noe er: <ser>.", fortid: "Noe hun ikke gjorde, sett som avsluttet: <indefinido>. Og man lærer <algo> <a alguien>: <me enseñó quechua>.", bakgrunn: "En vanlig praksis over tid: <imperfecto>.", tid: "<Desde hace> + tidsrom = i, siden for … siden. <Desde> alene tar et tidspunkt: <desde 1900>.", ingen: "<Nadie> er entall: <nadie preguntó>.",
  konj: "Ønsker, krav og bønner (<quieren que, exigen que, pidieron que>) gir konjunktiv, og det samme gjør <antes de que>. I fortid blir det <imperfecto de subjuntivo>.", comosi: "<Como si> får alltid <imperfecto de subjuntivo> (eller <hubiera> + partisipp).", kjent: "Språket finnes og er kjent, så verbet står i vanlig form. Subjektet er <ocho millones de personas>.", cuyo: "<Cuyo/cuya> = hvis. Det retter seg etter ordet som kommer etter: <cuya madre>.", tapt: "<Si> + <hubieran> + partisipp, aldri <habrían> rett etter <si>." });
const PBV = OV(obank(`De snakker to språk. | (Ellos) hablan dos lenguas. = (Ellos) hablan dos idiomas. = (Ellas) hablan dos lenguas. = (Ellas) hablan dos idiomas. | habla / lengua || <La lengua> og <el idioma> betyr språk.
Bestemoren min snakket quechua. | Mi abuela hablaba quechua. = Mi abuela habló quechua. | el / hablando || En vane i fortiden: <hablaba>.
Jorda er viktig for dem. | La tierra es importante para ellos. = Para ellos la tierra es importante. = Para ellos es importante la tierra. = La tierra es importante para ellas. = La tierra les importa. | por / está || <Para ellos> = for dem.
De har bodd her i tusen år. | (Ellos) viven aquí desde hace mil años. = (Ellos) llevan mil años viviendo aquí. = (Ellos) llevan mil años aquí. = (Ellos) han vivido aquí (durante) mil años. = Hace mil años que (ellos) viven aquí. = Desde hace mil años (ellos) viven aquí. = Desde hace mil años viven aquí. = (Ellas) viven aquí desde hace mil años. | por / son || <Desde hace> + tidsrom, med verbet i presens.
Ingen spurte dem. | Nadie les preguntó. = Nadie les preguntó a ellos. = No les preguntó nadie. = Nadie los consultó. = Nadie les consultó. | preguntaron / no || <Nadie> + verb i entall. Man spør <a alguien>: <les>.
Staten ba om unnskyldning. | El Estado pidió perdón. = El Estado se disculpó. = El Estado pidió disculpas. | preguntó / por || <Pedir perdón> = be om unnskyldning. <Preguntar> er å stille et spørsmål.
De vil at barna skal lære språket. | (Ellos) quieren que los niños aprendan la lengua. = (Ellos) quieren que los niños aprendan el idioma. = (Ellas) quieren que los niños aprendan la lengua. = (Ellas) quieren que los niños aprendan el idioma. = (Ellos) quieren que sus hijos aprendan la lengua. = (Ellos) quieren que sus hijos aprendan el idioma. | aprenden / aprender || <Querer que> gir konjunktiv.
De krever at vi respekterer rettighetene deres. | (Ellos) exigen que respetemos sus derechos. = (Ellas) exigen que respetemos sus derechos. = (Ellos) piden que respetemos sus derechos. = (Ellos) exigen que (nosotros) respetemos sus derechos. | respetamos / suyos || <Exigir que> gir konjunktiv.
Hvis ingen snakker språket, går det tapt. | Si nadie habla la lengua, se pierde. = Si nadie habla el idioma, se pierde. = Si nadie habla la lengua, se perderá. = Si nadie habla el idioma, se perderá. = Si nadie habla la lengua, se va a perder. = Si nadie habla el idioma, se va a perder. = Si nadie habla la lengua, desaparece. = Si nadie habla la lengua, desaparecerá. = Si nadie habla el idioma, desaparecerá. = La lengua se pierde si nadie la habla. | hable / pierda || <Si> + presens om noe som kan skje.`));
const PBS = spm(`v Omtrent hvor mange i Latin-Amerika tilhører et urfolk? | nesten 60 millioner | 600 000 | 6 millioner | 300 millioner || Rundt én av ti innbyggere, i over 800 ulike folk (CEPAL).
K Trykk på landet der guaraní er offisielt språk ved siden av spansk. | soramerika | PY || Paraguay. De fleste der snakker eller forstår guaraní, også folk som ikke har urfolksbakgrunn.
K Trykk på landet som har 36 urfolksspråk i grunnloven, i tillegg til spansk. | soramerika | BO || Bolivia, i grunnloven fra 2009. Landet heter offisielt <Estado Plurinacional de Bolivia>, den flernasjonale staten.
v Hvilket språk snakker rundt åtte millioner mennesker i Andes? | quechua | nahuatl | samisk | mapudungun || Det var språket i inkariket og finnes i dag i mange varianter, mest i Peru, Bolivia og Ecuador.
v Hvilket land var det første som sluttet seg til ILO-konvensjonen om urfolks rettigheter (nr. 169)? | Norge | Spania | Mexico | USA || I 1990. Mexico kom like etter. Mange land i Latin-Amerika har også sluttet seg til.
A Når ble Sametinget i Norge åpnet? | 1989 || Det kom etter striden om Alta-vassdraget rundt 1980.
v Hva kom Høyesterett fram til i Fosen-saken i 2021? | Konsesjonen til vindkraften var ugyldig. | Reinen måtte flyttes til Finland. | Samene måtte betale for vinden. | Saken handlet ikke om urfolk. || Vindkraftverket krenket reindriftssamenes rett til å dyrke kulturen sin. Lignende saker finnes i Oaxaca i Mexico.
s Guatemalteken Rigoberta Menchú fikk Nobels fredspris i 1992. | V || Hun er maya-k'iche' og har kjempet for urfolks rettigheter.
v Mayaene bygde store byer i Mexico og Guatemala. Hvor er mayaene i dag? | De lever fortsatt der, flere millioner. | De forsvant for tusen år siden. | De flyttet alle til Peru. | Ingen vet det. || Byene ble forlatt, men folket forsvant aldri. Det finnes rundt 30 mayaspråk.
V ¿Qué palabra prefieren hoy muchos pueblos? | pueblos originarios | los indios de Colón | los primitivos | los salvajes || <Indios> kom av at Columbus trodde han var i India. Mange bruker helst navnet på sitt eget folk: mapuche, quechua, guna.
V ¿Qué frase habla de los pueblos indígenas con respeto y precisión? | Camila entrevistó a una abogada wayúu. | Los indígenas son gente muy sencilla y feliz. | Los mayas desaparecieron misteriosamente hace siglos. | Todos los indígenas viven en la selva, sin internet. || De tre andre er klisjeer. Den første forteller om én bestemt person.
V ¿Qué es la «consulta previa»? | preguntar a la comunidad antes de un proyecto | una visita al médico por la mañana | una encuesta sobre programas de televisión | un examen de lengua en la escuela || Kravet står i ILO-konvensjon 169. I Norge heter det konsultasjon.
F ¿Qué tienen en común muchos samis y muchos quechuas de más de sesenta años? | En la escuela se castigaba o despreciaba su lengua. ; Muchos no enseñaron la lengua a sus hijos. | Viven de la pesca de ballenas. ; Hablan la misma lengua. || I Norge kaller vi det fornorsking. På spansk sier man ofte <castellanización>.
C ¿Lengua o país? | lengua: el quechua ; el guaraní ; el náhuatl ; el aimara / país: Paraguay ; Guatemala ; Bolivia || Navn på språk har liten bokstav på spansk.
P ¿De qué lengua viene cada palabra? | chocolate = náhuatl / papa = quechua / canoa = taíno / tucán = tupí-guaraní || Mange ord gikk fra urfolksspråkene til spansk, og derfra til norsk.
P El 12 de octubre tiene muchos nombres. Relaciona. | España = Fiesta Nacional / México = Día de la Nación Pluricultural / Bolivia = Día de la Descolonización / Venezuela = Día de la Resistencia Indígena || Samme dato, 1492, men ulike måter å se den på. Før het dagen <el Día de la Raza> mange steder, og noen land bruker det navnet ennå.
M Trykk på setningen som er en **generalisering**. | Mi vecina teje mantas y las vende por internet. / En esta escuela se enseña en dos lenguas. / Los indígenas siempre cuidan la naturaleza. / El tribunal dio la razón a la comunidad. | 2 || En snill fordom er også en fordom. Folk er forskjellige.
G Una noticia. | La comunidad pidió que se [anulara|anuló|anularía] el permiso porque nadie la había [consultado|consultada|consultando]. El tribunal le [dio|diera|daría] la razón en marzo. || <Pidió que> + imperfecto de subjuntivo. Partisippet etter <haber> bøyes ikke. <Dar la razón> = gi medhold.
S La palabra «mapuche» significa «gente de la tierra». | V || <Mapu> = jord, <che> = folk. Mapuchene lever i Chile og Argentina.
V «No somos el pasado de este país. También somos su futuro.» ¿Contra qué idea protesta esta frase? | que solo existen en los museos | que son demasiado jóvenes | que estudian en la universidad | que hablan dos lenguas || Mange blir bare vist fram i historiebøker og på postkort.`);
const PBT = tekster(`# La lengua que se saltó a mi madre
~ de contrabando = i smug (egentlig smuglergods) · el recreo = friminuttet · la sierra = fjellet · el verso = verset · avergonzarse = skamme seg
Mi abuela habla quechua y español. Mi madre habla español y entiende quechua. Yo hablo español e inglés, y del quechua sabía tres palabras, dos de ellas groserías.

Cuando mi abuela llegó a Lima en los años setenta, aprendió rápido que su lengua cerraba puertas. Una señora la despidió por cantar en la cocina. Así que decidió no enseñársela a sus hijos. «No fue vergüenza», me corrige. «Fue miedo. Quería que les fuera fácil.» La hablaba de contrabando, por teléfono, los domingos.

El año pasado oí a un chico de mi barrio rapear en quechua en la plaza. Había cien personas grabando. Me fui a casa con una pregunta que no me dejaba en paz: ¿por qué lo aprendía él y no yo?

Ahora doy clase con mi abuela los jueves. Es una profesora pésima: se ríe de mi pronunciación y me pone deberes imposibles, como pedirle perdón a una papa antes de pelarla. Mi madre finge que lee el periódico. La semana pasada, desde el sofá, sin levantar la vista, me corrigió un verbo.
V ¿Por qué no enseñó la abuela quechua a sus hijos? | Quería protegerlos del rechazo. | Había olvidado la lengua. | No tenía tiempo los domingos. | A los niños no les interesaba. || <No fue vergüenza. Fue miedo.>
V ¿Por qué la despidieron una vez? | por cantar en su lengua | por llegar tarde | por quemar la comida | por hablar por teléfono || <Una señora la despidió por cantar en la cocina.>
V ¿Qué hizo pensar a la autora? | un chico que rapeaba en quechua | una clase de inglés | un anuncio en el periódico | una papa en la cocina || Lytteren ble nysgjerrig: Hvorfor lærte han det og ikke hun?
S La abuela es una profesora paciente y seria. | F || Hun ler av uttalen og gir umulige lekser, sagt med mye varme.
V ¿Qué descubrimos en la última frase? | La madre recuerda más de lo que parece. | La madre está enfadada con la abuela. | La madre no entiende nada de quechua. | La madre ha comprado otro periódico. || Hun later som hun leser, men hun følger med, og hun kan verbene.
V ¿Por qué el título dice «se saltó a mi madre»? | La lengua pasó de la abuela a la nieta. | La madre no fue nunca a la escuela. | La madre saltaba mucho de pequeña. | La autora no quiere a su madre. || <Saltarse> = hoppe over. Et ledd i kjeden falt ut.

# La isla que se mudó
~ el archipiélago = øygruppen · la marea = tidevannet · tierra firme = fastlandet · el cemento = sementen · la hamaca = hengekøya
En la isla de Gardi Sugdub, en el Caribe panameño, no cabía nadie más. Más de mil personas vivían en un trozo de tierra que se cruza a pie en cinco minutos. En noviembre, cuando soplaba el viento del norte, el mar entraba en las casas.

Son gunas, un pueblo con gobierno propio dentro de Panamá desde hace casi un siglo. Fueron ellos quienes, hacia 2010, empezaron a planear la mudanza. Hubo promesas, obras paradas y mucha paciencia. En junio de 2024 unas trescientas familias recibieron por fin las llaves de un barrio nuevo en tierra firme.

«Es más seguro», dice una abuela, «pero aquí de noche no oigo el mar y me despierto». Las casas son iguales, de cemento, en filas rectas. Muchos han colgado la hamaca en el salón. Los pescadores caminan media hora hasta el bote.

Algunos vecinos decidieron quedarse en la isla. Los periódicos del mundo hablaron de «los primeros refugiados climáticos de América». A varios gunas no les gustó el título. «No huimos», explicó un maestro. «Lo decidimos en asamblea.»

*La mudanza es real. Las palabras de la abuela y del maestro están inventadas para el texto.*
V ¿Por qué se mudaron? | por la falta de espacio y la subida del mar | porque querían vivir en la capital del país | porque el gobierno los echó de la isla | porque ya no había peces || <No cabía nadie más>, og havet kom inn i husene.
V ¿Quién empezó a planear la mudanza? | los propios gunas | los periódicos | unos turistas | una empresa de cemento || <Fueron ellos quienes … empezaron a planear la mudanza.>
V ¿Qué echa de menos la abuela? | el ruido del mar | las llaves | el cemento | el viento del norte || Hun våkner fordi det er for stille.
S Todos los habitantes dejaron la isla. | F || <Algunos vecinos decidieron quedarse.>
V ¿Por qué no les gustó el título de los periódicos? | Ellos tomaron la decisión, no escaparon. | No querían salir en los periódicos de nadie. | El cambio climático no les afecta. | La isla no está en América. || <No huimos. Lo decidimos en asamblea.> De vil ses som folk som handler, ikke bare som ofre.
V ¿Qué muestra lo de la hamaca en el salón? | Adaptan la casa nueva a su forma de vivir. | No tienen dinero para comprar camas de verdad. | La casa es demasiado grande. | No van a quedarse mucho tiempo. || Husene er like og rette, men folk gjør dem til sine.

# Querida Nayra, querida Máret
~ el reno = reinen · la alpaca = alpakkaen · la falda, la pollera = skjørtet · el parque eólico = vindparken · los parientes = slektningene
**De: Máret. Para: Nayra**
Hola, Nayra: Soy Máret, tengo diecisiete años y vivo en Karasjok. La profesora me ha dicho que tú eres aimara y que vives a cuatro mil metros. Yo vivo a ciento treinta, pero en enero tenemos cuarenta grados bajo cero, así que estamos empatadas. Mi familia tiene renos. ¿Es verdad que hablas aimara en el instituto? Aquí yo tengo clase en sami del norte, pero mi abuelo no pudo: a él lo mandaron a un internado donde solo se hablaba noruego.

**De: Nayra. Para: Máret**
¡Hola! No, cuarenta bajo cero es ganar. Lo de tu abuelo me sonó muy conocido. A la mía le pegaban en la mano. Ahora hay clases de aimara, aunque mi primo dice que son aburridísimas, o sea que por fin nos tratan como a cualquier otra materia. Mi familia tiene alpacas y una tienda de celulares. Los turistas solo le hacen fotos a las alpacas.

**De: Máret. Para: Nayra**
A nosotros nos preguntan si vivimos en tiendas de campaña. A mi tío le pusieron un parque eólico donde comían sus renos. Ganó el juicio, y los molinos siguen allí mientras discuten. ¿Ustedes también ganan así?

**De: Nayra. Para: Máret**
Exactamente así. Te mando una foto de mi mamá con pollera delante de su tienda de celulares. Nadie me cree que es abogada.

*Las personas de este texto son inventadas.*
V ¿Dónde vive Nayra? | a cuatro mil metros de altura | en Karasjok | en la costa | en un internado || Karasjok ligger på rundt 130 meter og er et av de kaldeste stedene i Norge.
V ¿Qué les pasó a los abuelos de las dos? | No podían usar su lengua en la escuela. | Trabajaron juntos en un internado. | Perdieron sus renos y sus alpacas. | Eran profesores de lengua. || Den ene på internat med bare norsk, den andre ble slått på hånda.
V ¿Por qué es buena señal que las clases sean «aburridísimas»? | La lengua ya es una asignatura normal. | Así los alumnos pueden dormir. | El primo es muy buen estudiante. | La profesora va a cambiar pronto. || <Por fin nos tratan como a cualquier otra materia.> Spøk med alvor i.
V ¿De qué se quejan las dos? | de las ideas fijas de los turistas | de los animales de la familia | del frío del mes de enero | de las clases de lengua || Folk ser alpakkaer og telt, ikke mobilbutikken og skolen.
V «¿Ustedes también ganan así?» ¿Qué quiere decir Máret? | Tener razón no siempre cambia las cosas. | Su tío perdió el juicio por poco. | Le encantan los juegos difíciles. | Los molinos son muy bonitos. || Onkelen vant i retten, men vindmøllene står der fortsatt. Hun er ironisk.
V ¿Qué muestra la foto de la madre? | Tradición y vida moderna van juntas. | Las abogadas no llevan falda. | La tienda va a cerrar pronto. | Nayra no dice la verdad. || Hun har tradisjonelt skjørt, mobilbutikk og jusutdanning. Alt på en gang.

# Un mismo día, cuatro voces
~ el desfile = paraden · la caravela = karavellen, skipet · festejar = feire · la estatua = statuen
El 12 de octubre de 1492 Cristóbal Colón llegó a una isla del Caribe. Preguntamos qué significa hoy esa fecha.

**Antonio, 66 años, Valladolid:** «Para mí es la Fiesta Nacional. Veo el desfile y como con mis hijos. Claro que hubo abusos, pero también nació una lengua que hoy compartimos quinientos millones. Yo no conquisté a nadie, oiga».

**Wara, 24 años, El Alto:** «No tengo nada que festejar. En menos de un siglo murió la mayor parte de la población, por las enfermedades, la guerra y el trabajo forzado. Me gusta que se recuerde. No me gusta que se celebre».

**Luis, 41 años, Santo Domingo:** «Mi apellido es español, mi abuela era negra y, según una prueba, tengo algo de taíno. ¿Con quién me enfado, conmigo? Yo ese día leo».

**Irene, 30 años, historiadora, Sevilla:** «Me preguntan siempre si fue bueno o malo. Un historiador pregunta otra cosa: qué pasó, quién lo contó y a quién no se le preguntó. Con las cartas de Colón aprendemos mucho de Colón».

*Las cuatro personas son inventadas, pero todas estas opiniones existen.*
V ¿Cómo pasa Antonio el 12 de octubre? | mira el desfile y come con la familia | protesta en la calle | lee un libro | va a trabajar || <Veo el desfile y como con mis hijos.>
V ¿Qué piensa Wara? | Recordar sí, celebrar no. | Hay que olvidar esa fecha. | Hay que hacer una gran fiesta. | No pasó nada importante. || <Me gusta que se recuerde. No me gusta que se celebre.>
V ¿Por qué pregunta Luis «¿con quién me enfado, conmigo?»? | Sus antepasados estaban en los dos lados. | Está muy enfadado con su abuela española. | No sabe cómo se llama su familia. | No le gusta la historia ni leer. || Han har både spanske, afrikanske og taíno-forfedre.
S Antonio niega que hubiera abusos. | F || <Claro que hubo abusos>, sier han.
V «Con las cartas de Colón aprendemos mucho de Colón.» ¿Qué quiere decir Irene? | Solo muestran un punto de vista. | Son cartas falsas, de otra persona. | Colón escribía muy bien. | No sirven para nada. || Kilden sier mest om den som skrev den. Folket på øya skrev ikke ned sin versjon.
V ¿Qué hace bien el reportaje? | Presenta opiniones distintas sin decir cuál es la correcta. | Demuestra con datos que Antonio tiene razón. | Elige a cuatro personas que piensan exactamente lo mismo. | Explica por qué hay que celebrar. || Leseren får fire stemmer og må tenke selv.

# ¿De quién es una flor bordada?
~ bordar = brodere · el bordado = broderiet · la diseñadora = designeren · la inspiración = inspirasjonen · el hilo = tråden
En un pueblo de Oaxaca las blusas cuentan cosas: qué flores crecen en la zona, de qué barrio eres, quién te enseñó. Una blusa puede llevar dos meses de trabajo.

Hace unos años, la hija de una bordadora vio en internet una blusa casi idéntica. Era de una marca europea, hecha a máquina, y costaba el triple. En la etiqueta ponía «inspiración étnica». Ni el nombre del pueblo, ni el de nadie.

El caso llegó a los periódicos. La marca pidió perdón, retiró la blusa y habló de «homenaje». «Cuando mi hijo copia en un examen no lo llama homenaje», comentó la bordadora. Desde 2022 una ley mexicana exige el permiso de la comunidad para usar sus diseños. ¿Funciona? A veces. Es difícil demandar a alguien que está a nueve mil kilómetros.

No todas las mujeres del pueblo piensan igual. Una de ellas trabaja con una diseñadora de la capital: firman las dos, cobran las dos. «Yo sí quiero que mis flores viajen», dice. «Pero que viajen con su apellido.»

*La ley es real. El pueblo, la marca y las personas son inventados.*
V ¿Qué cuentan las blusas? | de dónde eres y quién te enseñó | cuánto dinero tiene tu familia | la historia de una marca europea | qué tiempo hace || Blomstene og mønstrene sier noe om stedet, bydelen og læreren.
V ¿Qué vio la hija en internet? | una copia de las blusas de su pueblo | una foto antigua de su madre en el mercado | una oferta de trabajo | un examen de su hermano || Maskinbrodert, tre ganger så dyr, og uten navn.
V ¿Por qué habla la bordadora de un examen? | Para decir que copiar no es un homenaje. | Porque su hijo es muy buen estudiante. | Porque la ley obliga a hacer un examen. | Para pedir trabajo como profesora. || En ironisk sammenlikning: å kopiere er å kopiere.
S Con la ley nueva, el problema está resuelto. | F || <¿Funciona? A veces.>
V ¿Qué significa «que viajen con su apellido»? | que se diga de dónde vienen y quién las hizo | que la blusa lleve el nombre de la marca | que las mujeres del pueblo viajen a Europa | que nadie compre las blusas fuera || <El apellido> = etternavnet. Hun vil dele, men ikke bli usynlig.
V ¿Qué idea defiende el final del texto? | Se puede colaborar si hay respeto y pago. | Las tradiciones no deben salir nunca del pueblo. | Las máquinas bordan mejor y más barato que las personas. | Las leyes no sirven absolutamente para nada. || Den siste kvinnen samarbeider: begge signerer, og begge får betalt.`);
const PBR = samtaler(`@ En turist snakker med en butikkeier i Cusco.
Turista: ¡Qué bien habla usted español!
Señora: …
= Gracias. Y quechua, y un poco de inglés. ¿Y usted? | Sí, los españoles hablan muy rápido. | No, no hablo con turistas. || Hun svarer vennlig, men snur på det: Hvem er det som kan flest språk her?
@ Jonas forteller Camila om Norge.
Camila: ¿Y en tu país también hay pueblos indígenas?
Jonas: …
= Sí, los samis. Tienen su propio parlamento y varias lenguas. | No, en mi país solo hay osos polares. | Sí, los vikingos, pero ya no están. || Samene er urfolk i Norge, Sverige, Finland og Russland.
@ Diskusjon om et vindkraftverk i Oaxaca.
Ingeniero: Es energía limpia. ¿Quién puede estar en contra?
Representante: …
= Nadie está en contra del viento. Queremos que nos pregunten antes. | Sí, el viento limpia muy bien las calles. | El ingeniero no está limpio. || Hun er ikke imot fornybar energi, men vil bli spurt (<la consulta previa>).
@ Mateo viser et skolearbeid.
Mateo: Escribí «los aztecas desaparecieron en 1521».
Profesora: …
= Cayó su capital. Pero más de un millón de personas habla náhuatl hoy. | Muy bien, y los españoles desaparecieron en 1522. | Yo también desaparezco a las dos, es mi hora de comer. || Et rike falt, men folket og språket lever. <Náhuatl> var aztekernes språk.
@ Amina snakker med Nayra på video.
Amina: ¿Te molesta que te pregunten siempre por tu cultura?
Nayra: …
= Depende de la pregunta. Las tuyas me gustan. | No, mi cultura no me pregunta nada. | Sí, la pregunta número cinco era difícil. || <Depende de> = det kommer an på. Det er lov å være lei av å måtte forklare.`);
ferd({ id: "es12-pueblos", kap: "Samfunn og aktuelle saker", navn: "Urfolk og rettigheter", ikon: "🪶", om: "Språk, jord og rettigheter i Latin-Amerika i dag, sett sammen med Sápmi.",
  forklar: () => [
    { t: "Nesten 60 millioner mennesker i Latin-Amerika tilhører et urfolk, i over 800 ulike folk. De er advokater, bønder, rappere og ingeniører, og de lever nå, ikke bare i museer.", f: tab([["Språk", "Hvor"], ["<el quechua>", "Peru, Bolivia, Ecuador"], ["<el guaraní>", "Paraguay og områdene rundt"], ["<el náhuatl>", "Mexico"], ["<las lenguas mayas>", "Mexico, Guatemala"], ["<el mapudungun>", "Chile, Argentina"]]) },
    { t: "Mye ligner på historien til samene: barn som ikke fikk bruke språket på skolen, og strid om land og vindmøller.", f: spalter([["Sápmi", "bla", ["<el sami>", "<los renos>", "<el parlamento sami>"]], ["Begge steder", "lilla", ["<la escuela>", "<la tierra>", "<los molinos>"]], ["Andes", "oransje", ["<el quechua>", "<las alpacas>", "<la asamblea>"]]]) },
    { t: "ILO-konvensjonen fra 1989 sier at urfolk skal spørres før det bygges på landet deres. Norge var det første landet som sluttet seg til.", f: F.tidslinje([[1989, "ILO 169, og Sametinget åpner"], [1992, "Menchú får fredsprisen"], [2009, "Ny grunnlov i Bolivia"], [2021, "Fosen-dommen"], [2024, "Gunafolket flytter fra øya"]]) },
    { t: "Krav og ønsker gir konjunktiv. I fortid blir det <imperfecto de subjuntivo>.", f: linjer([["Piden", "que", ["se respete", "lilla", "nå"], "su tierra."], ["Pidieron", "que", ["se respetara", "oransje", "da"], "su tierra."]]) },
    { t: "Si navnet på folket når du vet det, og unngå at alle blir like: <una abogada mapuche>, ikke bare <una indígena>." }
  ],
  oppgave: grader([
    [PBO.par(4), PBO.b, forst(PBS, 0, 10), B.fyll(PBB), les(PBT)],
    [PBO.par(5), PBO.a, forst(PBS, 2, 16), B.fyll(PBB), PBV.bygg, replikk(PBR), les(PBT)],
    [PBD.par(4), av(PBS), av(PBS), B.velg(PBB), PBV.bygg, replikk(PBR), les(PBT)],
    [PBD.b, av(PBS), B.rett(PBB), B.bygg(PBB), PBV.skriv, replikk(PBR), les(PBT)],
    [PBD.a, av(PBS), B.rett(PBB), B.flere(PBB), PBV.skriv, PBV.skriv, les(PBT)]]) });

/* ==================== Samfunn: lese nyheter ====================
   Alle sakene, navnene og tallene i tekstene er oppdiktet for denne ferdigheten. */
const NOT = tekster(`# Un jabalí en la sección de congelados
~ el jabalí = villsvinet · el pasillo = gangen (i en butikk) · el ayuntamiento = kommunen · el portavoz = talspersonen · huir = flykte
**Redacción. Martes, 14 de octubre**
Un jabalí de unos sesenta kilos entró ayer a las nueve de la mañana en un supermercado de las afueras de Málaga. Según varios testigos, el animal recorrió tres pasillos, tiró una pirámide de latas de tomate y se quedó unos minutos delante de los congelados. No hubo heridos.

«Pensé que era un perro muy feo», cuenta Maribel Ortega, cajera del establecimiento. «Luego vi los colmillos y me subí a la caja.»

La policía local cerró la calle durante una hora. El animal salió por la misma puerta automática por la que había entrado y huyó hacia el monte.

Es el cuarto caso en la ciudad este año. El portavoz del ayuntamiento lo relaciona con la sequía: «Bajan porque arriba no encuentran agua ni comida». Una asociación ecologista ve otra causa: «Hemos construido en su casa. Los que han entrado primero en la de los demás somos nosotros».

El supermercado volvió a abrir a las once. Las latas de tomate tienen hoy un veinte por ciento de descuento.

*Noticia inventada para practicar.*
V ¿Qué pasó? | Un animal entró en una tienda. | Alguien robó en una tienda. | Una tienda cerró para siempre. | Un perro mordió a una cajera. || Nyheten står i første setning: hva, hvor og når.
V ¿Cuándo ocurrió? | el lunes por la mañana | el martes por la mañana | el lunes por la noche | hace una semana || Saken er fra tirsdag 14. oktober og sier <ayer>, altså mandag.
V ¿Quién vio los colmillos? | la cajera | el portavoz | la policía | una ecologista || Maribel Ortega er et øyenvitne, <una testigo>.
S Hubo dos heridos leves. | F || <No hubo heridos.>
V ¿Qué explicación da el ayuntamiento? | la falta de agua y comida | las casas nuevas | el ruido de la ciudad | las puertas automáticas || Talspersonen sier tørke. Miljøorganisasjonen peker på byggingen.
V «Hemos construido en su casa.» ¿Es un hecho o una interpretación? | Es la interpretación de una asociación. | Es un dato que da la policía. | Es lo que vio la cajera. | Es un error del periodista. || Det er deres måte å forklare saken på. Derfor står det i anførselstegn og med navn på hvem som sier det.
V ¿Para qué sirve la última frase? | para terminar con humor | para anunciar otro accidente | para criticar a la cajera | para dar una fuente || Journalisten slutter med en liten detalj som får oss til å smile.

# El mismo partido, dos periódicos
~ el empate = uavgjort · merecer = fortjene · el árbitro = dommeren · el descuento = tilleggstiden · la afición = tilhengerne
**La Voz del Norte**
*El Norte rescata un punto heroico*
Con diez jugadores desde el minuto treinta, el Norte luchó hasta el final y logró empatar en el descuento gracias a un gol precioso de Iriarte. La afición, que no dejó de cantar ni un segundo, despidió a los suyos de pie. El árbitro, muy protestado, expulsó a Mena por una falta que pocos vieron.

**El Diario del Sur**
*El Sur deja escapar dos puntos*
El Sur fue mejor durante noventa minutos y se dejó empatar en el último segundo por un equipo que solo se defendió. La expulsión de Mena, clara, llegó tras una entrada muy fea. El gol de Iriarte, con rebote, castiga a un equipo que mereció mucho más. El entrenador pidió calma: «Es un punto, no un funeral».

**Resumen oficial**
Norte, 1 (Iriarte, 90+4). Sur, 1 (Campos, 51). Expulsado: Mena (30). Espectadores: 11 240.

*Periódicos y partido inventados para practicar.*
V ¿Cómo terminó el partido? | empate a uno | ganó el Norte | ganó el Sur | se suspendió || Begge sakene og sammendraget sier det samme: 1–1.
V ¿Quién marcó el gol del Norte? | Iriarte | Campos | Mena | el árbitro || Det kan sjekkes i sammendraget, så begge avisene er enige om det.
V ¿Cómo llama cada periódico al gol de Iriarte? | uno, «precioso»; el otro, «con rebote» | los dos, «precioso» | los dos, «con rebote» | ninguno habla del gol || <El rebote> = at ballen spretter av noen. Samme mål, to fortellinger.
V ¿Qué dato omite *La Voz del Norte*? | que el Sur marcó primero | que hubo un expulsado | que hubo empate | quién marcó en el descuento || <Omitir> = utelate. De nevner ikke at Sur ledet, eller hvem som scoret for dem.
V ¿En qué no están de acuerdo? | en si la expulsión fue justa | en el número de espectadores | en el minuto del gol | en el nombre de Mena || «Et brudd få så» mot «klar». Det er vurdering, ikke fakta.
V ¿Alguno de los dos miente? | No, pero eligen palabras y datos distintos. | Sí, los dos inventan el resultado. | Sí, el del Sur cambia la fecha. | No, porque los dos textos son iguales. || Det er dette som kalles vinkling, <el enfoque>.
V ¿Qué frase es la más neutral? | «Expulsado: Mena (30).» | «Un punto heroico.» | «Castiga a un equipo que mereció más.» | «Solo se defendió.» || Bare navn og minutt. De tre andre vurderer.

# El 100 % de los jóvenes
~ la encuesta = spørreundersøkelsen · la muestra = utvalget · el titular = overskriften · desmentir = avkrefte · el porcentaje = prosentandelen
El lunes, un titular recorrió las redes: «Los delitos de jóvenes suben un 100 % en Villarrubia». Lo compartieron políticos, tertulianos y mi tía. Fuimos a mirar los números.

En 2024 la policía de Villarrubia registró dos delitos cometidos por menores: el robo de una bicicleta y una pintada. En 2025 registró cuatro: dos bicicletas, una pintada y un gnomo de jardín. De dos a cuatro: un cien por cien. El titular es verdad. También es verdad que en el pueblo viven 1 900 menores y que al menos 1 896 no hicieron nada malo.

¿Entonces es una noticia falsa? No exactamente. Es un dato cierto contado de manera que engaña. Cuando los números son pequeños, el porcentaje asusta mucho y explica poco. Por eso conviene preguntar siempre: ¿cien por cien de cuánto?

Llamamos al periodista que escribió el titular. Nos dijo que no había espacio para más. Le preguntamos si le parecía un buen titular «Aparece el gnomo». Se rio. El gnomo, por cierto, apareció.

*Noticia inventada para practicar.*
V ¿Cuántos delitos de menores hubo en 2025? | cuatro | dos | cien | 1 900 || To sykler, én tagging og én hagenisse.
V ¿Por qué es cierto el 100 %? | Porque de dos a cuatro es el doble. | Porque todos los jóvenes robaron. | Porque hubo cien delitos. | Porque lo dijo la policía en las redes. || En dobling er en økning på hundre prosent, også når tallene er bitte små.
S El titular da un dato falso. | F || <El titular es verdad.> Men det villeder.
V ¿Cuál es la pregunta que recomienda el texto? | ¿Cien por cien de cuánto? | ¿Quién robó el gnomo? | ¿Dónde está Villarrubia? | ¿Cuántos años tienen? || Prosent uten grunntall sier nesten ingenting.
V ¿Por qué menciona a los 1 896 que no hicieron nada malo? | Para mostrar la otra cara del dato. | Porque los gnomos son muy caros. | Para acusar a cuatro personas. | Porque la policía no investigó. || Samme tall, sett fra den andre siden: nesten ingen gjorde noe galt.
V ¿Qué excusa da el periodista? | la falta de espacio | la falta de datos | la falta de tiempo | la falta de testigos || <No había espacio para más.>
V ¿Qué tipo de texto es? | una verificación con humor | una noticia policial | una carta de un lector | una entrevista de trabajo || Faktasjekk: Den går til kilden, regner etter og forklarer.

# Lo leí en el grupo de la familia
~ reenviar = videresende · la cadena = kjedebrevet, kjeden · el bulo = falsk nyhet (Spania) · el limón = sitronen · la captura = skjermbildet
Mi papá está en un grupo que se llama «Familia Hernández Oficial». El jueves llegó este mensaje: «URGENTE. Un médico del hospital central confirma que el limón caliente cura TODO. Las farmacias no quieren que lo sepas. Pásalo a diez contactos ANTES DE MEDIANOCHE».

Mi abuela Carmen ya había puesto el agua a hervir.

Le propuse un juego. ¿Cómo se llama el médico? No lo dice. ¿Qué hospital central? Hay como cuarenta. ¿Qué quiere decir «todo»? ¿También una pierna rota? ¿Y por qué hay prisa? ¿Qué le pasa al limón a las doce y un minuto?

Busqué una frase del mensaje entre comillas. Salió la misma cadena en 2011, pero con ajo. En 2016 era con vinagre. El médico, eso sí, seguía en el hospital central.

Mi abuela apagó la estufa. Luego lo pensó mejor, la volvió a encender y se preparó el limón con miel. «No cura nada», me dijo, «pero está rico». Después escribió en el grupo, con un solo dedo y mucha calma: «¿Quién es el doctor?». Nadie contestó en tres días. Es un récord.

*Mateo, 17 años, Ciudad de México. Texto inventado para practicar.*
V ¿Qué promete el mensaje? | que el limón caliente cura todo | que las farmacias regalan limones | que hay un médico nuevo | que el ajo es mejor que el limón || <El limón caliente cura TODO.>
V ¿Qué hizo Mateo primero? | hacer preguntas sobre el mensaje | reenviar el mensaje | llamar al hospital | preparar un té de ajo || Hvem, hvor, hva og hvorfor så mye hast?
F ¿Qué señales de bulo tiene el mensaje? | Mete prisa. ; No da el nombre del médico. | Está escrito con minúsculas. ; Cita un estudio con fecha. || Hast, store bokstaver, hemmelige krefter og en kilde uten navn er klassiske tegn.
V ¿Qué encontró al buscar una frase? | la misma cadena con otros productos | el nombre del médico | una receta con miel | la dirección del hospital || I 2011 var det hvitløk, i 2016 eddik.
V ¿Por qué se preparó la abuela el limón al final? | porque le gusta el sabor | porque cree en el mensaje | porque está enferma | porque Mateo se lo pidió || <No cura nada, pero está rico.>
V ¿Qué efecto tuvo su pregunta en el grupo? | Todos se quedaron callados. | Todos pidieron perdón. | Llegaron diez mensajes nuevos. | El médico contestó enseguida. || Ingen kunne svare. Ett spørsmål om kilden var nok.
V ¿Qué muestra lo del ajo y el vinagre? | Que solo cambia el producto, no el truco. | Que el ajo cura más cosas que el limón. | Que el médico ha estudiado mucho. | Que los mensajes viejos eran verdad. || Fortellingen blir brukt om igjen, med ny ingrediens.

# Fe de errores
~ la fe de errores = rettelsen · el pie de foto = bildeteksten · fallecer = dø · la edición impresa = papirutgaven · lamentar = beklage
**De la sección «Fe de errores» de un diario imaginario**

En la página 12 de la edición de ayer publicamos que el poeta Aurelio Bances «falleció el martes en su casa de Lugo». El señor Bances nos ha llamado esta mañana para decir que no le consta. Le pedimos disculpas a él y a su mujer, que se enteró por la radio.

En el artículo «El alcalde promete 300 pisos» escribimos 300 donde debía decir 30. El alcalde nos pide que aclaremos que tampoco prometió, sino que «estudiará la posibilidad».

En el pie de foto de la página 31, donde dice «el ministro con un burro», debe decir «el ministro con un burro a su izquierda». Lamentamos la confusión.

La receta de arroz del domingo decía «dos tazas de sal». Son dos cucharaditas. Agradecemos a los treinta y siete lectores que nos escribieron, especialmente a los que llegaron a probarlo.

**Nota de la directora.** Cada semana alguien nos pregunta por qué publicamos nuestros errores en la página 2 y no los escondemos en la 48. Porque confiar en un periódico que dice no equivocarse nunca sería, precisamente, un error.

*Todo es inventado: el poeta, el alcalde y los errores.*
V ¿Qué es esta sección? | una lista de correcciones | una lista de recetas | una página de poemas | una carta del alcalde || <La fe de errores>: Avisen retter det den skrev feil.
V ¿Qué le pasa al poeta Aurelio Bances? | Está vivo. | Murió el martes. | Se mudó a Lugo. | Está enfadado con su mujer. || <No le consta> = det kjenner han ikke til. Tørr måte å si at han lever.
V ¿Cuántos pisos eran en realidad? | treinta | trescientos | tres | ninguno || <Escribimos 300 donde debía decir 30.>
V ¿Qué dijo de verdad el alcalde? | que estudiará la posibilidad | que promete treinta pisos | que promete trescientos pisos | que no habrá pisos nunca || Å love og å «vurdere muligheten» er to ulike ting.
V ¿Por qué era un problema el pie de foto original? | Parecía un insulto al ministro. | En la foto no había ningún burro. | El burro se llamaba de otra manera. | El ministro estaba de vacaciones. || Et esel er også et skjellsord. Plasseringen gjør bildeteksten nøytral.
V «Especialmente a los que llegaron a probarlo.» ¿Qué sabemos? | Alguien comió el arroz con dos tazas de sal. | A nadie le gustó el periódico del domingo. | La receta era muy antigua y famosa. | Treinta y siete personas cocinaron juntas. || Noen laget retten. Det sies med humor, uten å si det rett ut.
V ¿Por qué publica la directora los errores en la página 2? | Reconocerlos da confianza. | Así se venden más periódicos. | La página 48 no existe. | La ley prohíbe esconderlos. || En avis som sier at den aldri tar feil, kan man ikke stole på.

# La foto que no estaba recortada
~ recortar = beskjære · la manifestación = demonstrasjonen · el plano = utsnittet · el dron = dronen · el cartel = plakaten
**Entrevista a Inés Robledo, fotógrafa de prensa**

**Su foto de la manifestación del domingo ha salido en seis periódicos. ¿Es la misma?**
Es la misma foto y son seis fotos distintas. Unos la recortaron para que se viera a la multitud. Otros dejaron un hueco vacío que había a la derecha. Uno eligió a un señor que se estaba comiendo un bocadillo.

**¿Cuánta gente había?**
Depende de a quién le pregunte. Los organizadores dicen cuarenta mil. La policía, nueve mil. Hoy se puede calcular con un dron: metros cuadrados por personas que caben. Salen unas catorce mil. A nadie le ha gustado el número.

**¿Se puede mentir con una foto verdadera?**
Todos los días. Basta con no decir cuándo ni dónde. Una foto mía de una inundación en 2014 vuelve cada vez que llueve en cualquier país.

**¿Y las imágenes hechas con inteligencia artificial?**
Me preocupan, pero me preocupa más otra cosa: que la gente deje de creer también en las reales. Hay políticos encantados con eso.

**¿Qué consejo les da a los lectores?**
Que pregunten qué hay fuera del marco. Yo estaba allí. El señor del bocadillo, por ejemplo, era el que había organizado todo.

*Entrevista inventada para practicar.*
V ¿Qué hicieron los periódicos con la foto? | La recortaron de formas distintas. | La publicaron sin pedir permiso. | La cambiaron por otra foto. | La perdieron. || Samme bilde, seks utsnitt.
V ¿Cuántas personas había, según el cálculo con el dron? | unas 14 000 | 40 000 | 9 000 | unas 6 000 || Arrangøren sa 40 000, politiet 9 000.
V ¿Por qué no le ha gustado a nadie el número? | No le da la razón a ningún lado. | Es demasiado difícil de pronunciar. | La fotógrafa lo ha inventado. | El dron se rompió durante la marcha. || Tallet ligger mellom de to partene, så begge er misfornøyde.
V ¿Cómo se puede mentir con una foto verdadera? | quitándole la fecha y el lugar | usando una cámara antigua | haciéndola con un dron | publicándola en color || Bildet av en flom fra 2014 dukker opp hver gang det regner et sted.
V ¿Qué le preocupa más de la inteligencia artificial? | que la gente ya no crea en nada | que las cámaras sean muy caras | que los fotógrafos trabajen menos | que las fotos salgan borrosas || Når alt kan være falskt, kan også sannheten avvises.
V ¿Por qué es importante el dato final sobre el señor del bocadillo? | Cambia por completo lo que parecía la foto. | Demuestra que tenía mucha hambre ese día. | Explica por qué había poca gente en la calle. | Confirma lo que decía la policía local. || Utsnittet fikk ham til å se uinteressert ut. Han var den som sto bak det hele.
V «Es la misma foto y son seis fotos distintas.» ¿Qué quiere decir? | El recorte cambia el mensaje. | Inés hizo seis fotos iguales. | Seis fotógrafos trabajaron juntos. | La foto salió seis domingos. || Hva man tar med og hva man kutter, er også å fortelle noe.

# Más verde que nunca
~ el comunicado = pressemeldingen · los residuos = avfallet · neutro en carbono = karbonnøytral · el envase = emballasjen · compensar = veie opp for
**A. Comunicado de prensa de Aguas Lirio**
Aguas Lirio se enorgullece de presentar su nueva botella, la más verde de su historia. Con un treinta por ciento menos de plástico en el tapón, nuestra marca demuestra una vez más su compromiso con el planeta. «No vendemos agua, vendemos futuro», afirma nuestra directora general. Además, plantaremos diez mil árboles antes de 2040.

**B. Artículo de «El Observador», un día después**
La empresa Aguas Lirio presentó ayer un tapón con menos plástico. El tapón antiguo pesaba dos gramos; la botella, que no cambia, pesa veintiséis. La reducción total es de un dos por ciento.

La empresa vende trescientos millones de botellas al año y no publica cuántas se reciclan. «No disponemos de ese dato», respondió por correo. Sobre los árboles, no quiso concretar dónde ni quién los cuidará.

La organización Ríos Limpios calcula que el agua del grifo de la misma región contamina unas trescientas veces menos. Hay que decir que Ríos Limpios participa en una campaña a favor del agua del grifo. La directora de Aguas Lirio, por su parte, recuerda que la empresa da trabajo a cuatrocientas personas en un valle donde no hay otra industria.

*La empresa, el periódico, la organización y los números son inventados.*
V ¿Qué ha cambiado en la botella? | solo el tapón | el tamaño | todo el plástico | el color del agua || <El tapón> = korken. Flaska er den samme.
V ¿Quién escribió el texto A? | la propia empresa | un periodista independiente | una organización ecologista | el ayuntamiento del valle || En pressemelding er skrevet av dem som vil selge noe. Det er en kilde, ikke en uavhengig sak.
V ¿Cuánto plástico se ahorra en total, según *El Observador*? | un 2 % | un 30 % | un 26 % | un 300 % || 30 prosent av to gram er 0,6 gram, av i alt 28.
F ¿Qué no quiso o no pudo decir la empresa? | cuántas botellas se reciclan ; dónde se plantarán los árboles | cuántas personas trabajan allí ; cuánto pesa la botella || Det en kilde ikke svarer på, kan være like viktig som det den sier.
V ¿Por qué informa el artículo de la campaña de Ríos Limpios? | Para que el lector sepa que también tiene intereses. | Para hacer publicidad del agua del grifo. | Porque Ríos Limpios es dueña de la empresa. | Porque la organización no existe de verdad. || God journalistikk sier fra når en kilde har noe å vinne på saken, også de «snille».
V «No vendemos agua, vendemos futuro.» ¿Qué tipo de frase es? | un eslogan sin información | un dato comprobable | una confesión sorprendente | una pregunta a los lectores || Den høres fin ut, men kan ikke sjekkes.
V ¿Cómo sería un titular justo para el texto B? | «Un tapón más ligero en la misma botella» | «Una empresa salva el planeta» | «Aguas Lirio destruye el valle» | «Se prohíben las botellas de plástico» || Den sier hva som er nytt, uten å rose eller fordømme.

# Tertulia
~ la tertulia = debattprogrammet, samtalen · el contertulio = debattdeltakeren · el moderador = ordstyreren · interrumpir = avbryte · a botepronto = på sparket
Anoche vi una tertulia política de dos horas. Cronometré con paciencia. Los cinco contertulios se interrumpieron noventa y una veces. La palabra «datos» se pronunció treinta y cuatro veces; datos, lo que se dice datos, conté tres, y dos eran de 2009.

La noche empezó con los incendios, siguió con la tortilla con o sin cebolla y terminó con la reforma de las pensiones. Las mismas cinco personas sabían de las tres cosas. Nadie dijo en ningún momento «no lo sé». Esa frase, tan corta, habría sido la noticia de la noche.

No escribo esto para burlarme. Bueno, un poco. Mi padre ve el programa desde hace años y dice que le ayuda a pensar. Se sienta, escucha y les lleva la contraria a todos, también a los que piensan como él. Quizá esa sea la única forma sana de verlo.

Lo que echo de menos es el silencio. Imaginen que el moderador pregunta y alguien se queda callado cinco segundos, mirando al techo, pensando. Cinco segundos enteros. En casa todos creeríamos que se ha roto el televisor.

*Columna de opinión inventada para practicar.*
V ¿Qué tipo de texto es? | una columna de opinión | una noticia | una entrevista | un anuncio || Det står nederst, og teksten er i jeg-form med vurderinger.
V ¿Cuántas veces se interrumpieron? | noventa y una | treinta y cuatro | cinco | dos || Hun telte med stoppeklokke.
V ¿Qué frase no dijo nadie? | «No lo sé.» | «Tengo datos.» | «Estoy de acuerdo.» | «Buenas noches.» || Alle fem visste alt om alle temaene.
V ¿Qué critica la autora? | que opinen sin datos sobre cualquier tema | que el programa sea demasiado corto | que no se hable nunca de la tortilla | que su padre vea la televisión de noche || Tre tall på to timer, og to av dem var gamle.
V ¿Qué hace bien el padre, según ella? | Discute con todos, incluso con los suyos. | Cree todo lo que dicen en el programa. | Apaga el televisor enseguida. | Cronometra las interrupciones. || <Llevar la contraria> = si imot. Han gjør det også med dem han er enig med.
V «Bueno, un poco.» ¿Qué efecto tiene? | La autora admite que sí se burla. | La autora pide disculpas a su padre. | La autora termina la columna. | La autora cambia de tema para siempre. || Hun retter seg selv med et smil. Det gjør at vi stoler mer på henne.
V ¿Por qué creerían que se ha roto el televisor? | Porque allí nadie se para a pensar. | Porque el aparato es muy viejo. | Porque el moderador grita mucho. | Porque el programa es en directo. || Stillhet er så uvanlig i slike programmer at det måtte være en teknisk feil.`);
const NOS = spm(`v Hva er <una fuente> i en nyhetssak? | den man har opplysningene fra | den som eier avisen | bildet på forsiden | den siste setningen || <La fuente> betyr også fontene og kilde med vann. Samme ord, samme bilde.
v Hva betyr det når en avis skriver <El ministro habría mentido>? | at noen påstår det, men at det ikke er bekreftet | at han kommer til å lyve i morgen | at det er bevist | at han har nektet for det || I pressespråket brukes <condicional> om det man ikke er sikker på: «skal ha løyet».
v <Según la policía …> Hva gjør disse ordene? | De sier hvem påstanden kommer fra. | De sier at politiet tar feil. | De gjør saken til en mening. | De sier når det skjedde. || <Según> = ifølge. Da vet leseren hvem som står bak.
V ¿Qué titular da una opinión? | Una decisión vergonzosa del ayuntamiento | El ayuntamiento cierra la piscina en julio | La piscina cerrará el día 3 | Cierran la piscina por obras || <Vergonzosa> = skammelig. De andre bare forteller hva som skjer.
V ¿Qué titular es el más claro? | El tren a Cádiz no circulará el fin de semana | Lo que pasará con el tren te sorprenderá | ¿Adiós al tren? | Caos total en las vías || En klar overskrift sier hva, hvor og når, uten å lokke.
V «No creerás lo que hizo este perro.» ¿Para qué se escribe así? | para que hagas clic | para informar mejor | para citar una fuente | para corregir un error || Klikkagn, <ciberanzuelo>. Overskriften holder igjen selve nyheten.
V ¿Qué pregunta hay que hacerse primero ante una noticia rara? | ¿Quién lo dice y cómo lo sabe? | ¿Cuántos amigos la han compartido? | ¿Tiene una foto bonita? | ¿Es divertida? || At mange deler noe, gjør det ikke sant.
V «El paro baja un 1 %» y «Dos millones siguen sin trabajo». ¿Cómo es posible? | Las dos cosas son ciertas; cada titular elige un dato. | Uno de los dos titulares miente seguro. | Hablan de dos países diferentes. | El segundo es un anuncio. || To sanne overskrifter kan gi helt ulikt inntrykk.
F ¿Qué hace más fiable una noticia? | Cita dos fuentes distintas. ; Da la fecha y el lugar. | Está toda en mayúsculas. ; No tiene autor ni fecha. || Navn, sted, tid og flere kilder gjør at andre kan kontrollere saken.
C ¿Información u opinión? | información: «Ayer llovió en Lugo.» ; «El pleno aprobó la ley por 12 votos a 9.» ; «El museo abre el lunes.» / opinión: «Es una ley absurda.» ; «Por fin una buena idea.» ; «Nadie debería aceptarlo.» || Kan det sjekkes, er det informasjon. Forteller det hva noen synes, er det mening.
P Relaciona cada sección con su contenido. | sucesos = accidentes y robos / internacional = lo que pasa en otros países / cultura = libros, cine y música / cartas al director = lo que escriben los lectores || <Los sucesos> er ulykker og kriminalitet.
G Una noticia. | Un hombre de 40 años [fue rescatado|era rescatado|fue rescatando] ayer en el monte. Según los bomberos, [llevaba|llevó|lleve] dos días perdido. «No habría subido si [hubiera|habría|había] mirado el tiempo», dijo. || Passiv i fortid: <fue rescatado>. Hvor lenge det hadde vart: <llevaba>. Etter <si> om noe som ikke skjedde: <hubiera mirado>.
M Trykk på setningen der journalisten **dømmer** i stedet for å fortelle. | El concierto empezó a las diez. / Cantó veinte canciones. / El cantante, tan vanidoso como siempre, no saludó. / Asistieron cinco mil personas. | 2 || <Vanidoso> = forfengelig. Det er en vurdering av personen.
R Ordena las partes de una noticia clásica. | el titular / la entrada, con lo más importante / los detalles y las citas / los antecedentes || Det viktigste først. Da kan man slutte å lese når som helst og likevel ha fått med seg saken.
S Una carta al director expresa la opinión del periódico. | F || Den gir leserens mening. Avisens egen mening står på lederplass: <el editorial>.
V «La subida se modera.» ¿Qué pasa con los precios? | Siguen subiendo, pero más despacio. | Han empezado a bajar. | No se mueven. | Suben más deprisa. || Mange tror at prisene går ned. Det er bare farten som går ned.`);
const BNO = bildeopp("es-portada", `1-2 X entradilla | Amplía el titular con los datos principales. | Den utdyper overskriften med de viktigste opplysningene. || Ingressen: <la entradilla>.
1-3 X pie | Sin este texto, no sabríamos dónde se hizo la imagen. | Uten denne teksten ville vi ikke visst hvor bildet ble tatt. || Bildeteksten: <el pie de foto>.
2-4 X columna | Aquí se permite decir «yo creo»: es el lugar de las opiniones. | Her er det lov å si «jeg mener»: Det er plassen for meninger. || Spalten: <la columna>.
2-4 X foto | Da una imagen positiva: todos los que salen están celebrando algo. | Det gir et positivt inntrykk: Alle som er med, feirer noe. || Bildet: <la foto>. Valget av bilde er også vinkling.
3-5 X titular | Con el verbo «salvar», el periódico ya toma partido. | Med verbet «salvar» tar avisa allerede parti. || Overskriften: <el titular>. <No se venderá la biblioteca> ville vært mer nøytralt.
3-5 X cabecera | Si no conoces este nombre, averigua quién está detrás antes de fiarte. | Kjenner du ikke dette navnet, så finn ut hvem som står bak, før du stoler på det. || Avishodet: <la cabecera>.
1-3 S Según la entradilla, el edificio se venderá pronto. | F || <El Ayuntamiento anuncia que no venderá el edificio.>
2-4 S El edificio tiene más de cien años. | V || Det er fra 1911: <construido en 1911>.
3-5 S La entradilla recoge también la opinión de alguien que está en contra. | F || Vi hører bare om naboene og kommunen. Et godt spørsmål er hvem som ville selge, og hvorfor.
3-5 S Sabemos quién hizo la foto. | V || Navnet står etter skråstreken: <MARTA RUIZ>. Å oppgi fotograf er god presseskikk.
1-3 G Bygningen ble bygd i 1911. | El edificio fue [construido|construida|construir] en 1911. || <Ser> + partisipp, som retter seg etter <el edificio>.
2-4 G Kommunen opplyser at den ikke selger. | El Ayuntamiento anuncia [que|qué|lo que] no venderá. || «At» er <que> uten aksent, og det kan aldri sløyfes.
3-5 G Ifølge avisa er saken avgjort. | [Según|Por|Segundo] el periódico, el asunto está decidido. || <Según> = ifølge. <Segundo> = den andre, eller et sekund.
3-5 O Ifølge avisa blir ikke bygningen solgt. | Según el [periódico/diario](,) [el edificio no se venderá/no se venderá el edificio/no se va a vender el edificio/el edificio no se va a vender/no van a vender el edificio/no venderán el edificio/el edificio no será vendido]. = [El edificio no se venderá/No se venderá el edificio/No se va a vender el edificio/El edificio no se va a vender/No van a vender el edificio] según el [periódico/diario]. | por || <Según> + kilden. <Se venderá> = blir solgt.
4-5 O Avisa sier ikke hvem som er imot. | El [periódico/diario] no [dice/cuenta/menciona/explica/aclara/indica] [quién está/quiénes están] en contra. | que/es || <Estar en contra> = være imot. <Quién> har aksent også i indirekte spørsmål.
4-5 O Kommunen sa at den ikke ville selge bygningen. | [El Ayuntamiento/El municipio/La municipalidad] dijo que no [vendería/iba a vender/quería vender] el edificio. | venderá/qué || Gjengitt i fortid: <venderá> blir <vendería>.`);
lesing({ id: "es12-noticias", kap: "Samfunn og aktuelle saker", navn: "Lese nyheter", ikon: "📰", om: "Kilder, vinkling, tall og overskrifter: nyheter, intervjuer, rettelser og kommentarer på spansk.",
  forklar: () => [
    { t: "En klassisk nyhet begynner med det viktigste: hva, hvem, hvor og når. Detaljene kommer etterpå. Alle nyhetene du leser her, er diktet opp til øving.", f: F.flyt(["Titular: overskriften", "Entrada: det viktigste", "Detalles y citas", "Antecedentes: bakgrunnen"]) },
    { t: "Se etter hvem som sier det. Disse ordene viser kilden:", f: tab([["Spansk", "Norsk"], ["<según la policía>", "ifølge politiet"], ["<afirma que …>", "påstår at …"], ["<niega que …>", "nekter for at …"], ["<habría mentido>", "skal ha løyet (ikke bekreftet)"], ["<fuentes cercanas a …>", "kilder nær …"]]) },
    { t: "Tall kan være sanne og likevel villede. Fra 2 til 4 er en økning på 100 prosent. Spør alltid: prosent av hva?", f: F.soyler([["2024", 2], ["2025", 4]], { enhet: "tilfeller" }) },
    { t: "Ett ord kan vinkle en hel sak.", f: linjer([["El árbitro", ["expulsó", "gronn", "nøytralt"], "a Mena."], ["El árbitro", ["castigó", "oransje", "synd på ham"], "a Mena."], ["El árbitro", ["se atrevió a expulsar", "rod", "mening"], "a Mena."]]) },
    { t: "Les forsiden som en redaktør. Hvem er med på bildet, og hvem mangler? <Salvar> i <el titular> sier at salget var en trussel. Saken kan være helt sann og likevel fortalt fra én side.", f: F.bilde("es-portada", { navn: true }) },
    { t: "Les først overskriften og de to første setningene. Da vet du hva saken handler om, og kan gjette mange av ordene du ikke kjenner." }
  ] }, NOT, [av(NOS)], 7, BNO);

/* ==================== Litteratur: fra Cervantes til Nobelprisvinnerne ====================
   Lazarillo 1554, Don Quijote 1605 og 1615, Ficciones 1944, Pedro Páramo 1955, Rayuela 1963, Cien años de soledad 1967, La casa de los espíritus 1982.
   Nobelprisen i litteratur til forfattere som skrev på spansk: Echegaray 1904, Benavente 1922, Mistral 1945, Jiménez 1956, Asturias 1967, Neruda 1971, Aleixandre 1977, García Márquez 1982, Cela 1989, Paz 1990, Vargas Llosa 2010: elleve (per 2026).
   Åpningen av Don Quijote er sitert etter utgaven fra 1605 med moderne rettskrivning. Lazarillo er gjenfortalt. De andre tekstene er skrevet for denne ferdigheten. Mistral: testamentet ble satt til side av DL 2560 (1979), som ble opphevet ved Ley 19.854 (2003). Vernede verk er bare omtalt. */
const LTO = PAR(parbank(`la novela = romanen
el cuento = novellen, fortellingen
el poema = diktet
el autor, la autora = forfatteren
el personaje = personen (i en bok)
el lector, la lectora = leseren
el capítulo = kapitlet
el título = tittelen
el premio = prisen (man vinner)
el siglo = århundret
el narrador = fortelleren
la trama = handlingen
el protagonista = hovedpersonen
publicar = gi ut
la obra = verket
el argumento = handlingen, plottet
el escudero = væpneren
el realismo mágico = magisk realisme
la biografía = biografien
el pícaro = skøyeren, den fattige luringen
el desenlace = slutten, oppløsningen
inolvidable = uforglemmelig
la reseña = anmeldelsen
la obra maestra = mesterverket`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const LTD = PAR(parbank(`el narrador = la voz que cuenta la historia
el protagonista = el personaje más importante
la novela = una historia larga en prosa
el cuento = una historia corta
el desenlace = la parte final, donde se resuelve todo
la reseña = un texto que presenta y valora un libro
el pícaro = un chico pobre que vive de su ingenio
el escudero = el que acompaña y sirve a un caballero
la obra maestra = lo mejor que ha creado un artista
el siglo = cien años
la trama = los hechos de la historia y cómo se ordenan
el realismo mágico = lo imposible se cuenta como algo normal`), { par: "<Relaciona cada palabra con su definición.>", a: "<¿Qué palabra es?>", b: "<¿Qué significa?>" }, "", "Er det en person, en type tekst eller en del av historien?");
const LTB = bank(`La novela [trata de|trata sobre de|se trata] una familia. | Romanen handler om en familie. | trata
Cervantes [escribió|escribía|escriba] el *Quijote* hace más de cuatrocientos años. | Cervantes skrev Don Quijote for over fire hundre år siden. | fortid
Es el libro más triste [que|de que|cual] he leído. | Det er den tristeste boka jeg har lest. | que
Me [gustó|gusté|gustaron] mucho el final. | Jeg likte slutten veldig godt. | gustar
El protagonista, [cuyo|que|quien] nombre no sabemos, vive solo. | Hovedpersonen, som vi ikke vet navnet på, bor alene. | cuyo
Cuando la autora publicó la novela, ya [había ganado|ha ganado|gane] dos premios. | Da forfatteren ga ut romanen, hadde hun alt vunnet to priser. | for
La historia [está contada|está contado|es contando] por un niño. | Historien er fortalt av et barn. | resultat
Te lo presto con tal de que me lo [devuelvas|devuelves|devolverás]. | Du får låne den, så sant du gir meg den tilbake. | konj
No hay ningún personaje que [diga|dice|dirá] la verdad. | Det er ingen av personene som sier sannheten. | konj
Lee como si el libro se [fuera|va|irá] a escapar. | Han leser som om boka skulle stikke av. | comosi
El narrador cuenta lo imposible sin que nadie se [sorprenda|sorprende|sorprenderá]. | Fortelleren forteller det umulige uten at noen blir overrasket. | konj
La autora quería que el lector [dudara|dudaba|dudó]. | Forfatteren ville at leseren skulle tvile. | konj
Me extraña que el final no [explique|explica|explicará] nada. | Jeg synes det er rart at slutten ikke forklarer noe. | konj
Si el caballero no [hubiera leído|habría leído|leyó] tanto, no habría visto gigantes. | Hvis ridderen ikke hadde lest så mye, ville han ikke ha sett kjemper. | tapt`, {
  trata: "<Tratar de> = handle om. Også <tratar sobre> går, men ikke begge preposisjonene på en gang.", fortid: "<Hace> + tid viser at noe skjedde og er ferdig: <indefinido>.", que: "<El más … que>: det er <que> som binder setningen til det du har lest.", gustar: "Det er <el final> som er subjektet, så verbet står i entall: <gustó>.", cuyo: "<Cuyo> = «hvis», og retter seg etter det som eies: <cuyo nombre>.",
  for: "Prisene kom før boka: <había> + partisipp.", resultat: "<Estar> + partisipp om hvordan noe er laget. Partisippet retter seg etter <la historia>.", konj: "<Con tal de que>, <sin que>, <querer que>, <me extraña que> og en person som ikke finnes: konjunktiv.", comosi: "<Como si> får alltid imperfecto de subjuntivo.", tapt: "<Si> + <hubiera> + partisipp, så <habría> + partisipp." });
const LTV = OV(obank(`Romanen handler om en familie. | La novela trata de una familia. = La novela trata sobre una familia. = La novela es sobre una familia. = La novela habla de una familia. = La novela cuenta la historia de una familia. | por / trabaja || <Tratar de> = handle om.
Jeg likte slutten. | Me gustó el final. = A mí me gustó el final. = Me ha gustado el final. = Me gustaba el final. = El final me gustó. | gusté / yo || Slutten er subjektet: <gustó>.
Hvem er fortelleren? | ¿Quién es el narrador? = ¿Quién es la narradora? | está / cuál || <Quién> = hvem.
Boka er skrevet i første person. | El libro está escrito en primera persona. = El libro está en primera persona. = El libro se escribe en primera persona. = El libro fue escrito en primera persona. | escrita / primer || <Estar> + partisipp, og <primera> foran <persona>.
Jeg har ikke lest boka ennå. | (Yo) todavía no he leído el libro. = (Yo) aún no he leído el libro. = (Yo) no he leído el libro todavía. = (Yo) no he leído todavía el libro. = (Yo) no he leído aún el libro. = (Yo) no he leído el libro aún. = (Yo) todavía no leí el libro. | ya / leer || <Todavía no> = ikke ennå.
Det er den beste romanen jeg har lest. | Es la mejor novela que he leído. = Es la mejor novela que he leído nunca. = Es la mejor novela que he leído jamás. = Es la mejor novela que leí. = Es la mejor novela que haya leído. = Es la mejor novela que he leído en mi vida. | de / más || <La mejor novela que> …
Slutten overrasket meg. | El final me sorprendió. = Me sorprendió el final. = El final me ha sorprendido. = Me ha sorprendido el final. = El final me dejó sorprendido. = El final me dejó sorprendida. | sorprendí / mi || <Sorprender> bøyes etter slutten, ikke etter deg.
Jeg anbefaler deg å lese den. | Te recomiendo que lo leas. = Te recomiendo leerlo. = Te recomiendo que la leas. = Te recomiendo leerla. = Te aconsejo que lo leas. = Te aconsejo que la leas. = Te aconsejo leerlo. = Te aconsejo leerla. | lees / a || <Recomendar que> + konjunktiv, eller infinitiv. <Lo> om boka, <la> om romanen.`));
const LTS = spm(`v Hvem skrev *Don Quijote*? | Miguel de Cervantes | Gabriel García Márquez | Federico García Lorca | Pablo Neruda || Første del kom i 1605, andre del i 1615.
v Hva tror Don Quijote at vindmøllene er? | kjemper | riddere | drager | slott || <Gigantes>. Sancho Panza ser bare møller.
v Hva er <una novela>? | en roman | en novelle | et dikt | en nyhet || En falsk venn! Novelle heter <cuento> eller <relato>.
v Hvilken roman av García Márquez følger familien Buendía i Macondo? | *Cien años de soledad* | *La casa de los espíritus* | *Rayuela* | *Pedro Páramo* || Fra 1967. Han fikk Nobelprisen i 1982.
A Hvor mange som skriver på spansk, har fått Nobelprisen i litteratur (til og med 2026)? | 11 || Seks fra Latin-Amerika og fem fra Spania. Den siste var peruaneren Mario Vargas Llosa i 2010. || Seks kommer fra Latin-Amerika, og nesten like mange fra Spania.
v Hvem var den første fra Latin-Amerika som fikk Nobelprisen i litteratur? | Gabriela Mistral fra Chile | Octavio Paz fra Mexico | Isabel Allende fra Chile | Jorge Luis Borges fra Argentina || I 1945. Hun er fortsatt den eneste kvinnen som har fått den for et forfatterskap på spansk.
s I magisk realisme blir det overnaturlige fortalt som noe helt vanlig. | V || Ingen i boka stusser når det regner blomster. Det er leseren som stusser.
K Trykk på landet Gabriel García Márquez kom fra. | soramerika | CO || Colombia. Den oppdiktede byen Macondo ligner på Aracataca, der han vokste opp.
v Hva er en <pícaro>? | en fattig gutt som klarer seg med list | en ridder uten hest | en prest på landet | en rik handelsmann || <Lazarillo de Tormes> fra 1554 er den første kjente pikareske romanen. Vi vet ikke sikkert hvem som skrev den.
V ¿Por qué se volvió loco don Quijote? | por leer demasiados libros de caballerías | por dormir demasiado | por una caída del caballo | por un amor imposible || <Los libros de caballerías> er ridderromaner. Han leste natt og dag.
V ¿Cómo es Sancho Panza? | práctico y con los pies en la tierra | rico y de familia noble | un gigante con malas ideas | un lector apasionado de novelas || Væpneren som ser møller der herren hans ser kjemper. De påvirker hverandre underveis.
V ¿Qué fue el «boom»? | El éxito mundial de la novela latinoamericana en los años sesenta. | Una bomba que destruyó una biblioteca en Madrid. | Una revista de cómics muy popular en Perú. | El nombre de la imprenta de Cervantes. || García Márquez, Cortázar, Vargas Llosa og Fuentes ble lest over hele verden.
F ¿Quiénes ganaron el Nobel? | Gabriela Mistral ; Pablo Neruda ; Mario Vargas Llosa | Jorge Luis Borges ; Isabel Allende || Borges var nevnt i mange år, men fikk den aldri.
C ¿España o América Latina? | España: Cervantes ; Federico García Lorca ; Camilo José Cela / América Latina: Octavio Paz ; Gabriela Mistral ; Julio Cortázar || Paz var fra Mexico, Mistral fra Chile og Cortázar fra Argentina.
R Ordena las obras, de la más antigua a la más moderna. | *Lazarillo de Tormes* / *Don Quijote de la Mancha* / *Cien años de soledad* / *La casa de los espíritus* || 1554, 1605, 1967 og 1982.
P Relaciona la obra con su autor o autora. | *Ficciones* = Jorge Luis Borges / *La casa de los espíritus* = Isabel Allende / *Pedro Páramo* = Juan Rulfo / *Rayuela* = Julio Cortázar || Argentina, Chile, Mexico og Argentina igjen.
M Trykk på setningen som er typisk for **magisk realisme**. | El tren salió a las ocho y llegó a las diez. / Mi tía subió al cielo mientras tendía la ropa, así que tuve que terminar yo. / El detective miró la pistola. / El robot abrió los ojos. | 1 || Det umulige skjer, og den som forteller, tenker bare på klesvasken.
G De una reseña. | La novela [está contada|es contada de|está contado] por una niña que no entiende lo que ve. Me sorprendió que el final [fuera|es|será] tan tranquilo. Se la recomiendo a quien [tenga|tiene que|tendrá] paciencia. || <Está contada> om hvordan boka er. <Me sorprendió que> + konjunktiv. «Til den som har tålmodighet», hvem det enn er: <quien tenga>.
V «Lo narra un “yo” que miente.» ¿Cómo se llama eso? | un narrador poco fiable | un narrador que lo sabe todo | un personaje secundario | un final abierto || <Fiable> = til å stole på. Leseren må selv finne ut hva som er sant.
S En la segunda parte del *Quijote*, hay personajes que ya han leído la primera. | V || Don Quijote møter folk som kjenner ham fra boka. Det var nytt i 1615 og virker moderne ennå.`);
const LTT = tekster(`# En un lugar de la Mancha
~ el hidalgo = lavadelsmannen · el rocín = den skrale hesten · el molino de viento = vindmøllen · la legua = gammelt lengdemål, ca. 5,5 km · el ama = husholdersken
Así empieza la novela más famosa escrita en español:

*«En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.»*

No se entiende todo, y no pasa nada: muchos españoles tampoco lo entienden. Son cosas de la casa de un noble con poco dinero: una lanza en la pared, un escudo viejo, un caballo flaco y un perro rápido. Lo interesante está en medio. El narrador no quiere decirnos el nombre del pueblo. ¿Por qué? ¿Debe dinero allí? Cuatrocientos años después seguimos sin saberlo, y varios pueblos discuten cuál de ellos es.

El hidalgo ha leído tantas aventuras que decide vivir una. Unos capítulos más tarde encuentra treinta o cuarenta molinos de viento.

*«—¿Qué gigantes? —dijo Sancho Panza.*
*—Aquellos que allí ves —respondió su amo— de los brazos largos, que los suelen tener algunos de casi dos leguas.»*

Dos hombres miran lo mismo y ven cosas distintas. De eso trata, en el fondo, todo el libro.
V ¿Qué no quiere decir el narrador? | el nombre del pueblo | el nombre del autor | la edad del caballo | el precio de la casa || <De cuyo nombre no quiero acordarme> = som jeg ikke vil huske navnet på.
V ¿Cómo es la casa del hidalgo? | noble, pero pobre | muy moderna | grande y lujosa | llena de gigantes || Lansen henger på veggen, skjoldet er gammelt og hesten mager.
V ¿Qué son «los brazos largos»? | las aspas de los molinos | los brazos de Sancho | las patas del caballo | las ramas de un árbol || <Las aspas> = vingene på møllen.
V ¿Por qué dice «no pasa nada»? | Para que el lector no se asuste por las palabras antiguas. | Porque en la novela no hay ninguna aventura. | Porque los molinos no se mueven ese día. | Para decir que el libro es aburrido. || Teksten trøster: Heller ikke spanjoler forstår alle de gamle ordene.
V ¿Qué hacen varios pueblos todavía hoy? | Dicen que ellos son ese lugar. | Construyen gigantes de verdad. | Prohíben leer la novela en clase. | Buscan los huesos del caballo. || <Discuten cuál de ellos es.>
V ¿De qué trata el libro, según el texto? | de cómo cada uno ve el mundo a su manera | de cómo se construye un molino de viento | de un viaje largo por el norte de España | de la amistad entre un caballo y un perro || <Dos hombres miran lo mismo y ven cosas distintas.>

# La jarra de vino
~ el ciego = den blinde · la jarra = muggen, krukka · la paja = halmstrået · la cera = voksen · el agujero = hullet · el amo = herren, husbonden
*Lazarillo de Tormes se publicó en 1554, sin el nombre del autor. Esta escena está contada con palabras de hoy.*

Mi primer amo fue un ciego. Era listo como un demonio y tacaño como ninguno. Me mataba de hambre. Comíamos, o mejor dicho, comía él, con la jarra de vino pegada a la mano.

Yo me acostumbré a darle a la jarra un par de besos silenciosos. Él se dio cuenta, porque contaba los tragos, y no volvió a soltarla. Entonces busqué una paja larga y bebí por ella. También lo notó. Puso la jarra entre las piernas y la tapó con la mano.

Hice un agujerito en el fondo y lo cerré con cera. Cuando nos sentábamos junto al fuego, yo me colocaba entre sus rodillas, como si tuviera frío. La cera se derretía y el vino me caía en la boca. El pobre ciego no encontraba una gota y maldecía la jarra.

Un día tocó el fondo con el dedo. No dijo nada. Al día siguiente, cuando yo miraba al cielo con los ojos cerrados y la boca abierta, levantó la jarra con las dos manos y la dejó caer sobre mi cara.

Me rompió los dientes que todavía me faltan. Luego me curó las heridas con vino. «¿Qué te parece, Lázaro?», decía riéndose. «Lo que te enfermó te cura.»
V ¿Quién cuenta la historia? | el propio Lázaro | el ciego | un vecino | el autor, con su nombre || Førsteperson: <mi primer amo>, <yo me acostumbré>.
V ¿Cuál fue el segundo truco de Lázaro? | beber con una paja | esconder la jarra | llenar la jarra de agua | pedirle vino al vecino || Først korte slurker, så halmstrå, så hull i bunnen.
V ¿Para qué usaba la cera? | para tapar el agujero | para encender el fuego | para curar las heridas | para limpiar la jarra || Varmen fra bålet smeltet voksen, og da rant vinen.
V ¿Por qué no dijo nada el ciego al tocar el fondo? | Estaba preparando su venganza. | No entendió lo que pasaba. | Le daba pena el niño. | Estaba demasiado borracho. || <La venganza> = hevnen. Den kom dagen etter.
V «Le daba a la jarra un par de besos.» ¿Qué quiere decir en realidad? | que bebía de ella | que le gustaba la jarra | que la limpiaba | que estaba enamorado || Et bilde på små, stille slurker.
V ¿Qué imagen da la escena de aquella sociedad? | La gente pobre sobrevive engañando. | Los niños viven protegidos por sus amos. | Todos comparten lo poco que tienen. | El vino era demasiado caro para los ricos. || Gutten sulter, og herren utnytter ham. List er det eneste våpenet.

# El abuelo que olía a lluvia
~ la gotera = lekkasjen · tender la ropa = henge opp klær · el paraguas = paraplyen · el velorio = likvaka · la azotea = takterrassen
Mi abuelo Evaristo anunciaba la lluvia. No la adivinaba, la traía. Cuando se ponía triste, se nublaba, y si lloraba había que recoger la ropa.

En casa estábamos acostumbrados. Mi abuela le decía: «Evaristo, hoy no, que he lavado las sábanas», y él hacía un esfuerzo. Los vecinos eran menos pacientes. El de la tienda de paraguas, en cambio, le mandaba un jamón cada Navidad.

En el verano del 98 no cayó una gota en cuatro meses. Vino el alcalde con el sombrero en la mano. «Don Evaristo, piense usted en algo triste.» Mi abuelo pensó en su hermano, en la guerra, en un perro que tuvo. Nada. Había sido, según dijo, un año bastante bueno.

Lo que funcionó fue una canción. La puso mi abuela sin querer, en la radio de la cocina, mientras pelaba patatas. Era la que bailaron en su boda. Mi abuelo salió a la azotea para que no lo viéramos. Llovió once días.

Murió en abril, con sol. En el velorio nadie dijo nada, pero todos habíamos traído paraguas. No hizo falta. Solo por la noche, en la cocina, encontramos una gotera encima de su silla. El cielo estaba lleno de estrellas.
V ¿Qué poder tiene el abuelo? | Hace llover con su tristeza. | Sabe qué tiempo hará mañana. | Puede hablar con los perros. | Cura a los enfermos con canciones. || <No la adivinaba, la traía.> Han spådde ikke regnet, han kom med det.
V ¿Por qué le manda un jamón el de la tienda? | Porque vende más cuando llueve. | Porque es su hermano. | Porque le debe dinero. | Porque le gusta su música. || Paraplyselgeren lever av regnværet til bestefaren.
V ¿Por qué no pudo llorar cuando se lo pidió el alcalde? | Era un año feliz. | No quería ayudar al pueblo. | Estaba enfermo. | Odiaba al alcalde. || <Había sido … un año bastante bueno.>
V ¿Qué lo hizo llorar al final? | la canción de su boda | el recuerdo de la guerra | las patatas | la visita del alcalde || Ikke sorg, men et vakkert minne.
V ¿Cómo reacciona la familia ante lo extraordinario? | Lo trata como algo normal. | Llama a un científico. | Tiene mucho miedo. | No se da cuenta. || Typisk for magisk realisme: De tenker på lakenene.
V ¿Qué sugiere la gotera del final? | Que el abuelo sigue ahí de alguna manera. | Que el tejado necesita una reparación. | Que esa noche llovía mucho fuera. | Que la abuela ha dejado el agua abierta. || Himmelen er full av stjerner, og likevel drypper det akkurat over stolen hans.

# La maestra de Montegrande
~ el seudónimo = pseudonymet, det kunstige navnet · rechazar = avvise · la aldea = den lille landsbyen · prestar = låne bort · los derechos de autor = inntektene fra bøkene
En 1889 nació en el norte de Chile una niña llamada Lucila Godoy. Creció en una aldea entre montañas, Montegrande, con su madre y su hermana. El padre se marchó cuando ella tenía tres años. Dejó unos versos.

A los quince ya trabajaba de ayudante en una escuela. Quiso estudiar para maestra y la rechazaron: había publicado unos artículos en el periódico que a algunos les parecieron poco cristianos. Así que enseñó sin título, de pueblo en pueblo, y obtuvo el permiso más tarde.

En 1914 ganó un concurso de poesía en Santiago. Fue a la ceremonia, según se cuenta, pero se quedó entre el público y no subió a recoger el premio. Para entonces usaba un seudónimo: Gabriela Mistral. En Temuco conoció a un chico flaco que escribía y le prestó novelas rusas. El chico se haría llamar Pablo Neruda.

En 1945 recibió el Nobel, el primero para América Latina. Seis años después, seis, le dieron el Premio Nacional en su propio país.

Cuando murió, dejó escrito que el dinero de sus libros en Sudamérica fuera para los niños de Montegrande. Durante más de veinte años, una ley de la dictadura impidió que ese dinero llegara. En 2003 la ley desapareció. La aldea sigue siendo pequeña.
V ¿Cuál era el verdadero nombre de Gabriela Mistral? | Lucila Godoy | Pablo Neruda | Montegrande | Isabel Allende || Gabriela Mistral var et pseudonym.
V ¿Por qué no la dejaron estudiar para maestra? | por lo que había escrito | porque era demasiado joven | porque su padre se opuso | porque no sabía leer || Artiklene hennes var ikke kristelige nok, mente noen.
V ¿Qué hizo en la ceremonia de 1914? | No subió al escenario. | Leyó un poema muy largo. | Conoció a Pablo Neruda. | Rechazó el dinero del premio. || <Se quedó entre el público.>
V ¿Qué relación tuvo con Neruda? | Le prestó libros cuando él era joven. | Fue su hermana mayor. | Le quitó un premio de poesía. | Nunca llegaron a conocerse. || Begge fikk senere Nobelprisen, hun i 1945 og han i 1971.
V «Seis años después, seis.» ¿Por qué se repite el número? | Para mostrar que Chile reaccionó muy tarde. | Porque el autor ha cometido un error. | Porque recibió seis premios ese año. | Para que se recuerde mejor la fecha. || Verden hadde gitt henne den største prisen først. Gjentakelsen er litt spydig.
V ¿Para quién es el dinero de sus libros? | para los niños de su aldea | para la familia de Neruda | para el gobierno de Chile | para la Academia Sueca || <Los niños de Montegrande.>

# Club de lectura, martes a las siete
~ el club de lectura = lesesirkelen · soportar = holde ut · saltarse = hoppe over · el tocho = mursteinen (en tykk bok) · pesado = tung, kjedelig
**Acta del 3 de marzo. Libro del mes: «Don Quijote», primera parte**

**Asistentes:** once. En enero éramos veintitrés.

**Opiniones:**
Toñi (71) dice que no soporta al protagonista, que es como su cuñado. Se ha reído en el tren y le ha dado vergüenza.

Iker (19) confiesa que se ha saltado los poemas. Todos miran al suelo. Resulta que nos los hemos saltado todos.

Begoña (44) opina que la gracia no está en la locura, sino en los demás: la gente cuerda que se divierte pegándole. «¿Quién es el loco ahí?», pregunta. Silencio de dos minutos, el más largo del año.

El señor Lluch (80) lo ha leído cinco veces. A los veinte le pareció un libro de risa. A los cincuenta, un libro triste. «Ahora me parece un libro sobre la amistad», dice. «No sé qué hará a los noventa, pero tengo curiosidad.»

**Quejas:** pesa mucho para leer en la cama.

**Votación para abril:** gana un libro de poemas de Alfonsina Storni, por seis votos a cinco. Motivo principal, según consta a petición de Iker: tiene ciento veinte páginas.
V ¿Cuántas personas han dejado el club desde enero? | doce | once | veintitrés | cinco || 23 i januar, 11 i mars.
V ¿Por qué miran todos al suelo? | Todos han hecho lo mismo que Iker. | Se les ha caído un libro. | No conocen a Iker. | Están enfadados con él. || Alle har hoppet over diktene, men bare Iker innrømmer det først.
V ¿Qué idea tiene Begoña? | Los que se burlan están peor que don Quijote. | El libro es demasiado largo para un club. | Don Quijote debería ir al médico. | Hay que leer primero los poemas. || <La gente cuerda> = de «normale», som morer seg med å slå ham.
V ¿Qué demuestra la experiencia del señor Lluch? | Un libro cambia con la edad del lector. | Hay que leer deprisa para entender. | Los libros tristes son los mejores. | A los ochenta años ya no se aprende. || Boka er den samme. Det er han som har forandret seg.
V ¿Por qué gana el libro de Storni? | sobre todo porque es corto | porque lo pide el señor Lluch | porque es el más barato | porque es de risa || <Motivo principal … tiene ciento veinte páginas.>
V ¿Qué tipo de texto es? | el acta de una reunión | una carta personal | un anuncio | un capítulo de novela || <El acta> = referatet. Humoren ligger i at det er skrevet så formelt.`);
const LTR = samtaler(`@ Lucía og Amina på biblioteket.
Amina: ¿De qué va esa novela?
Lucía: …
= De una familia en la que nadie se sorprende de nada. | Va muy bien, gracias, ¿y tú? | Va en autobús todos los días. || <¿De qué va?> = hva handler den om?
@ Thiago er ferdig med en bok.
Mateo: ¿Te gustó el final?
Thiago: …
= Todavía lo estoy pensando. No explica nada, y eso me gusta. | Sí, vivo al final de la calle. | No, gracias, no tengo hambre. || Man kan like en slutt som ikke gir svar.
@ Læreren spør om sitatet om møllene.
Profesora: ¿Quién de los dos tiene razón, don Quijote o Sancho?
Alumno: …
= Sancho ve mejor, pero don Quijote vive más. | Los dos tienen cuarenta años. | La razón está en la página siguiente. || Et kort svar med en egen tolkning.
@ I bokhandelen.
Cliente: Busco un libro que no sea muy triste.
Librera: …
= Este tiene un entierro, pero te vas a reír. | Ese es triste; por eso se lo recomiendo. | Los libros tristes están de rebajas. || Hun har hørt hva kunden vil ha, selv om det er en begravelse i boka.
@ Camila vil låne en bok.
Camila: ¿Me prestas tu *Rayuela*?
Andrés: …
= Vale, con tal de que no dobles las páginas. | No juego a eso desde los ocho años. | Sí, préstamela cuando la termines. || <Rayuela> er også navnet på leken «paradis», men her er det romanen av Cortázar. <Con tal de que> + konjunktiv: så sant.`);
const BLT = bildeopp("es-teatro", `1-2 X telon | Cuando baja del todo, la obra ha terminado. | Når det går helt ned, er stykket slutt. || Sceneteppet: <el telón>.
1-3 X publico | Aquí se sientan los que han venido a ver la obra. | Her sitter de som har kommet for å se stykket. || Publikum: <el público>.
1-3 X actores | Ella lleva un abanico y él, una espada. | Hun har en vifte, og han har et sverd. || Skuespillerne: <los actores>.
2-4 X escenario | Es el suelo que pisan los personajes. | Det er gulvet rollefigurene går på. || Scenen: <el escenario>. <La escena> er en del av handlingen.
3-5 X publico | En el siglo XVII podía silbar si la comedia le aburría. | På 1600-tallet kunne de pipe hvis stykket kjedet dem. || Publikum: <el público>. Ordet er entall, derfor <podía>.
4-5 X actores | Se saben los versos de memoria, aunque nadie hable así hoy. | De kan versene utenat, selv om ingen snakker slik i dag. || Skuespillerne: <los actores>. Stykkene fra gullalderen er på vers.
1-3 S La escena ocurre de noche. | V || Månen og stjernene viser det, og det lyser i et vindu.
2-4 S El hombre tiene un abanico en la mano. | F || Det er kvinnen som har viften: <el abanico>.
2-4 S El telón está cerrado. | F || Det er trukket til side, så vi ser scenen: <está abierto>.
3-5 S Los actores van vestidos como en la época actual. | F || Draktene er fra 1600-tallet, <el Siglo de Oro>.
1-3 G Skuespillerne står på scenen. | Los actores están [en|a|de] el escenario. || Sted med <estar>: <en>.
2-4 G Stykket handler om en forbudt kjærlighet. | La obra trata [de|a|por] un amor prohibido. || <Tratar de> = handle om.
3-5 G Stykket ble skrevet på 1600-tallet. | La obra fue [escrita|escrito|escribida] en el siglo XVII. || <Escribir> har uregelrett partisipp, og det retter seg etter <la obra>: <escrita>.
4-5 G Publikum klappet som om de aldri hadde sett noe lignende. | El público aplaudió como si nunca [hubiera|habría|ha] visto algo así. || <Como si> gir alltid <hubiera> eller en annen form i fortidskonjunktiv.
3-5 O Skuespillerne har på seg gamle drakter. | Los actores [llevan/visten/llevan puestos] [trajes/vestidos] [antiguos/viejos/de época]. = Los actores llevan (puesta) ropa [antigua/vieja/de época]. | antiguas || <Trajes> er hankjønn flertall: <antiguos>.
4-5 O Stykket handler om to unge som elsker hverandre. | La obra trata [de/sobre] dos jóvenes que se [quieren/aman]. = La obra [va de/habla de/habla sobre/cuenta la historia de] dos jóvenes que se [quieren/aman]. | les/a || <Se quieren> = de elsker hverandre.
4-5 O Publikum ler hver gang han snakker. | El público (se) ríe cada vez que (él) habla. = El público (se) ríe siempre que (él) habla. = Cada vez que (él) habla(,) el público (se) ríe. | ríen/hable || <El público> er entall. En vane gir indikativ: <habla>.`);
ferd({ id: "es12-literatura", kap: "Litteratur, film og kunst", navn: "Fra Cervantes til Nobelprisen", ikon: "📖", om: "Noen av de viktigste forfatterne på spansk, magisk realisme, og ord for å snakke om bøker.",
  forklar: () => [
    { t: "Spansk litteratur er fire hundre år med <Don Quijote> og mye mer. Her er noen holdepunkter.", f: F.tidslinje([[1554, "Lazarillo"], [1605, "Don Quijote"], [1945, "Mistral får Nobelprisen"], [1967, "Cien años de soledad"], [2010, "Vargas Llosa får Nobelprisen"]], { fra: 1540, til: 2020 }) },
    { t: "Don Quijote har lest så mange ridderromaner at han ser kjemper der det står vindmøller. Væpneren hans, Sancho, ser møller. Kontrasten mellom dem driver boka.", f: spalter([["don Quijote", "lilla", ["<ve gigantes>", "<sueña>", "<lee>"]], ["Sancho Panza", "oransje", ["<ve molinos>", "<tiene hambre>", "<no sabe leer>"]]]) },
    { t: "Samtidig med Cervantes skrev Lope de Vega hundrevis av teaterstykker. <Una comedia> var da et stykke på vers, ikke nødvendigvis noe å le av. Kvinner fikk stå på scenen i Spania fra slutten av 1500-tallet. I England måtte de vente til 1660.", f: F.bilde("es-teatro", { navn: true }) },
    { t: "I <realismo mágico> skjer det umulige midt i hverdagen, og fortelleren gjør ikke noe nummer av det. García Márquez er den mest kjente." },
    { t: "Ord du trenger når du presenterer en bok:", f: tab([["Spansk", "Norsk"], ["<La novela trata de …>", "Romanen handler om …"], ["<Está contada en primera persona.>", "Den er fortalt i førsteperson."], ["<El protagonista es …>", "Hovedpersonen er …"], ["<El final me sorprendió.>", "Slutten overrasket meg."]]) },
    { t: "Pass på: <una novela> er en roman. En novelle heter <un cuento>.", f: feilrett([["una novela de tres páginas", "un cuento de tres páginas"]]) }
  ],
  oppgave: medBilde(BLT, grader([
    [LTO.par(4), LTO.b, forst(LTS, 0, 10), B.fyll(LTB), les(LTT)],
    [LTO.par(5), LTO.a, forst(LTS, 2, 17), B.fyll(LTB), LTV.bygg, replikk(LTR), les(LTT)],
    [LTD.par(4), av(LTS), av(LTS), B.velg(LTB), LTV.bygg, replikk(LTR), les(LTT)],
    [LTD.b, av(LTS), B.rett(LTB), B.bygg(LTB), LTV.skriv, replikk(LTR), les(LTT)],
    [LTD.a, av(LTS), B.rett(LTB), B.flere(LTB), LTV.skriv, LTV.skriv, les(LTT)]])) });

/* ==================== Litteratur: lese dikt ====================
   Alle diktene er falt i det fri, og ordlyden er kontrollert mot åpne kilder (Wikisource, Cervantes Virtual og utgaver på nettet):
   Bécquer (1836–1870), rimene XXI, XXIII og LIII. Martí (1853–1895), Versos sencillos XXXIX (1891). Machado (1875–1939), Proverbios y cantares XXIX og LIII (Campos de Castilla). Sor Juana (1648–1695), Redondillas (1689).
   Storni (1892–1938), «Hombre pequeñito» (Irremediablemente, 1919). Darío (1867–1916), «Canción de otoño en primavera» (1905). Lorca (1898–1936), «Canción de jinete» (Canciones, 1927). Eksemplene uten navn i spørsmålene er skrevet for denne ferdigheten.
   I XXXIX har den kritiske utgaven <oruga> (en plante), mens mange utgaver på nettet har <ortiga>. I rime XXI varierer tegnsettingen mellom utgavene. */
const POE = tekster(`# Dos rimas de Gustavo Adolfo Bécquer
~ clavar = feste, bore inn · la pupila = pupillen; øyet · mientras = mens · diera = ville gitt · la sonrisa = smilet
**XXI**
¿Qué es poesía?, dices mientras clavas
en mi pupila tu pupila azul.
¿Qué es poesía? ¿Y tú me lo preguntas?
Poesía… eres tú.

**XXIII**
Por una mirada, un mundo;
por una sonrisa, un cielo;
por un beso… ¡yo no sé
qué te diera por un beso!
V ¿De qué hablan los dos poemas? | del amor | de la guerra | del mar | de la vejez || Et <yo> snakker til et <tú> han er forelsket i.
V En la rima XXI, ¿qué es la poesía? | la persona amada | un libro azul | una pregunta difícil | el mundo entero || <Poesía… eres tú.>
V ¿Qué está haciendo la otra persona en la rima XXI? | lo mira a los ojos | lee un poema en voz alta | escribe una carta | cierra los ojos || <Clavas en mi pupila tu pupila azul>: den andre ser ham rett inn i øynene.
V En la rima XXIII, ¿qué vale más? | el beso | la mirada | la sonrisa | el cielo || En verden for et blikk, en himmel for et smil, men for et kyss finner han ikke ord.
V ¿Para qué sirven los puntos suspensivos (…)? | Marcan una pausa antes de lo más importante. | Muestran que falta una parte del poema. | Indican que el poeta ha olvidado la palabra. | Separan dos poemas diferentes. || Han trekker pusten, og leseren venter.
V «Por una mirada, un mundo; / por una sonrisa, un cielo.» ¿Qué recurso es? | paralelismo: la misma construcción dos veces | personificación: una cosa actúa como persona | comparación con la palabra «como» | un estribillo que vuelve al final || Samme setningsbygning gjentatt: <por una …, un …>.
V ¿Por qué no falta nada en «Por una mirada, un mundo»? | El lector entiende que falta «daría». | Porque en español nunca se usan verbos. | Porque «mirada» es el verbo de la frase. | Porque el verbo está en el título. || Verbet er utelatt: «For et blikk (ville jeg gi) en verden.» Det gjør verset kort og sterkt.

# José Martí: Cultivo una rosa blanca
~ cultivar = dyrke · franco = ærlig, åpen · arrancar = rive ut · el cardo = tistelen · la oruga = (her) en vill plante med skarp smak; noen utgaver har <la ortiga>, brennesle
Cultivo una rosa blanca,
en julio como en enero,
para el amigo sincero
que me da su mano franca.

Y para el cruel que me arranca
el corazón con que vivo,
cardo ni oruga cultivo:
cultivo la rosa blanca.
V ¿Para quién cultiva la rosa en la primera estrofa? | para un amigo | para su madre | para sí mismo | para el rey || <Para el amigo sincero.>
V ¿Y en la segunda estrofa? | para quien le hace daño | para otro amigo | para un médico | para nadie || <El cruel que me arranca el corazón>: også fienden får en rose.
V ¿Qué podría representar la rosa blanca? | la amistad y la paz | el miedo a la muerte | el dinero y el lujo | el frío del invierno || Hvitt er ofte fredens farge. Andre tolkninger går også, når du begrunner dem.
V «En julio como en enero» quiere decir… | siempre, todo el año | solo en verano | una vez al año | nunca || Sommer som vinter, i gode og dårlige tider.
V ¿Qué no cultiva el poeta? | malas hierbas para su enemigo | flores de color blanco | rosas en invierno | flores para su amigo || <Cardo ni oruga cultivo>: verken tistel eller ugress. Han hevner seg ikke.
V ¿Cuál es el mensaje del poema? | Hay que responder al odio sin odio. | Hay que elegir muy bien a los amigos. | Las flores necesitan mucho cuidado. | No se puede confiar en nadie. || Samme hvite rose til venn og uvenn.
V ¿Qué palabras riman en la primera estrofa? | blanca con franca, enero con sincero | blanca con enero, sincero con franca | solo blanca con sincero | no rima nada || Mønsteret er ABBA: <blanca – enero – sincero – franca>.

# Antonio Machado: Caminante
~ el caminante = vandreren · la huella = fotsporet · la senda = stien · pisar = tråkke · la estela = kjølvannet
Caminante, son tus huellas
el camino, y nada más;
caminante, no hay camino,
se hace camino al andar.
Al andar se hace camino,
y al volver la vista atrás
se ve la senda que nunca
se ha de volver a pisar.
Caminante, no hay camino,
sino estelas en la mar.
V ¿A quién habla el poema? | a alguien que camina | a un barco | al mar | a su hijo || <Caminante> = du som vandrer. Det kan være deg.
V ¿Qué es «el camino» en el poema? | la vida | una carretera de Sevilla | un viaje en tren | un río || Hele diktet er én metafor: livet er en vei.
V ¿Qué palabra se repite más? | camino | huellas | mar | nunca || Gjentakelsen gir en rytme som skritt.
V «Se hace camino al andar» quiere decir que… | uno crea su vida viviéndola | hay que comprar un buen mapa | los caminos viejos son los mejores | caminar es bueno para la salud || <Al andar> = mens man går. Veien finnes ikke på forhånd.
V ¿Qué vemos «al volver la vista atrás»? | lo que ya hemos vivido y no volverá | el lugar al que queremos llegar | a las personas que nos siguen | un mapa con todos los caminos || <La senda que nunca se ha de volver a pisar>: stien du aldri skal gå igjen.
V ¿Qué tienen en común las estelas y las huellas? | Son señales que desaparecen. | Son de color blanco. | Las hacen los barcos. | Duran para siempre. || Kjølvannet lukker seg etter båten. Slik er også sporene våre.
V ¿Qué lector estaría en desacuerdo con el poema? | uno que cree que todo está escrito de antemano | uno que piensa que cada persona elige su vida | uno que ha cambiado de profesión tres veces | uno que no sabe adónde va || Diktet sier at ingenting er bestemt på forhånd. Den som tror på skjebnen, vil protestere.

# Alfonsina Storni: Hombre pequeñito
~ soltar = slippe løs · el canario = kanarifuglen · la jaula = buret · saltar = hoppe · escapar = flykte
Hombre pequeñito, hombre pequeñito,
suelta a tu canario que quiere volar…
Yo soy el canario, hombre pequeñito,
déjame saltar.

Estuve en tu jaula, hombre pequeñito,
hombre pequeñito que jaula me das.
Digo pequeñito porque no me entiendes,
ni me entenderás.

Tampoco te entiendo, pero mientras tanto
ábreme la jaula que quiero escapar;
hombre pequeñito, te amé media hora,
no me pidas más.
V ¿Quién habla en el poema? | una mujer que quiere ser libre | un niño con un pájaro | un hombre muy bajo | una vendedora de canarios || <Yo soy el canario.>
V ¿Qué le pide al hombre? | que abra la jaula | que compre un canario | que le escriba una carta | que se quede con ella || <Ábreme la jaula que quiero escapar.>
V ¿Qué representa la jaula? | una relación que no deja respirar | la casa de un pájaro de verdad | una cárcel de Buenos Aires | el amor que dura siempre || Hun er fuglen, forholdet er buret.
V ¿Por qué lo llama «pequeñito»? | Porque no es capaz de entenderla. | Porque mide poco más de un metro. | Porque todavía va a la escuela. | Porque lo quiere muchísimo. || Hun sier det selv: <Digo pequeñito porque no me entiendes.> Det handler ikke om høyden.
V «Te amé media hora, no me pidas más.» ¿Qué tono tiene? | irónico y seguro | triste y desesperado | tímido y dulce | neutro, como una noticia || En halv time! Overdrivelsen er spydig, og hun ber ikke om lov.
V ¿Qué recurso se ve en «hombre pequeñito, hombre pequeñito»? | la repetición | la comparación | la pregunta retórica | la descripción || <Hombre pequeñito> kommer seks ganger på tolv vers. Det høres nesten ut som en barnesang.
V El poema es de 1919. ¿Por qué pudo molestar a algunos? | Una mujer deja a un hombre sin pedir perdón. | Habla mal de los animales domésticos. | No tiene rima en ninguna estrofa. | Explica cómo construir una jaula. || At en kvinne skrev så fritt om et forhold hun ville ut av, var uvanlig den gang.

# Rubén Darío: Canción de otoño en primavera (fragmento)
~ divino = guddommelig · el tesoro = skatten · sin querer = uten å ville det · terco = sta · el rosal = rosebusken · el alba = daggryet
Juventud, divino tesoro,
¡ya te vas para no volver!
Cuando quiero llorar, no lloro…
y a veces lloro sin querer…

*[…]*

Mas a pesar del tiempo terco,
mi sed de amor no tiene fin;
con el cabello gris, me acerco
a los rosales del jardín…
V ¿Con quién habla el poeta al principio? | con la juventud | con una mujer | con su jardín | con un amigo || <Juventud … ¡ya te vas!> Han snakker til ungdommen som til et menneske.
V ¿Qué recurso es hablarle a la juventud como si fuera una persona? | personificación | comparación | rima | ironía || En ting eller et begrep får menneskelige trekk.
V ¿Cómo sabemos que el poeta ya no es joven? | Tiene el pelo gris. | Vive en un jardín. | No sabe llorar. | Tiene mucha sed. || <Con el cabello gris.> <El cabello> = håret.
V ¿Qué le pasa con las lágrimas? | No puede controlarlas. | No ha llorado nunca en su vida. | Llora solo cuando él lo decide. | Llora porque le duele la cabeza. || Vil han gråte, går det ikke, og andre ganger kommer det av seg selv.
V «Mi sed de amor no tiene fin» quiere decir que… | todavía quiere amar | ya no cree en el amor | necesita beber agua | nadie lo ha querido nunca || <La sed> = tørsten, her lengselen.
V ¿Qué significa el título? | Siente el otoño de la vida, aunque tal vez es pronto. | Escribe sobre el tiempo que hace en Nicaragua. | Canta dos canciones distintas a la vez. | Prefiere el otoño a la primavera. || Høst om våren: Darío var 38 da diktet kom ut i bok, og følte seg allerede gammel.
V «Mas» (sin tilde) es una palabra literaria. ¿Qué significa aquí? | pero | más | porque | nunca || <Mas> uten aksent = <pero>. Med aksent, <más>, betyr det «mer».

# Federico García Lorca: Canción de jinete
~ el jinete = rytteren · la jaca = hesten (liten) · la aceituna = oliven · la alforja = saltaska · el llano = sletta · la torre = tårnet
Córdoba.
Lejana y sola.

Jaca negra, luna grande,
y aceitunas en mi alforja.
Aunque sepa los caminos
yo nunca llegaré a Córdoba.

Por el llano, por el viento,
jaca negra, luna roja.
La muerte me está mirando
desde las torres de Córdoba.

¡Ay qué camino tan largo!
¡Ay mi jaca valerosa!
¡Ay, que la muerte me espera,
antes de llegar a Córdoba!

Córdoba.
Lejana y sola.
V ¿Adónde va el jinete? | a Córdoba | a Granada | al mar | a su casa || Navnet på byen kommer fem ganger i diktet.
V ¿Qué lleva para comer? | aceitunas | pan y queso | naranjas | nada || <Aceitunas en mi alforja>: en enkel detalj som gjør rytteren virkelig.
V ¿Qué sabe el jinete? | que no va a llegar | que lo espera un amigo | que se ha perdido | que mañana lloverá || <Yo nunca llegaré a Córdoba.> Han kan veien, men det hjelper ikke.
V La luna cambia de «grande» a «roja». ¿Qué efecto tiene? | Anuncia sangre y peligro. | Muestra que ya es de día. | Indica que ha llegado el verano. | Hace el paisaje más alegre. || Rødt får oss til å tenke på blod. Landskapet varsler det som skal skje.
V ¿Qué hace la muerte en el poema? | Mira y espera, como una persona. | Viaja con él en el mismo caballo. | Le habla con voz muy dulce. | Cierra las puertas de la ciudad. || Døden er personifisert: <me está mirando>, <me espera>.
V ¿Qué hace que el poema parezca un círculo? | Empieza y termina con los mismos versos. | Todos los versos tienen el mismo número de sílabas. | El jinete vuelve a su casa al final. | La palabra «luna» abre y cierra el texto. || Rytteren er like langt unna på slutten som i begynnelsen.
V «Aunque sepa los caminos». ¿Por qué «sepa» y no «sé»? | Para él no importa: saberlo no lo salva. | Porque «saber» no tiene otra forma en presente. | Porque habla de otra persona, no de sí mismo. | Porque después de «aunque» nunca va el indicativo. || <Aunque> + konjunktiv skyver opplysningen i bakgrunnen: «om jeg aldri så mye kan veien».

# Sor Juana Inés de la Cruz: Hombres necios
~ necio = dum, tåpelig · acusar = anklage · la ocasión = (her) årsaken · el ansia = begjæret, iveren · solicitar = be om · el desdén = forakten · incitar = oppfordre, friste
Hombres necios que acusáis
a la mujer sin razón,
sin ver que sois la ocasión
de lo mismo que culpáis:

si con ansia sin igual
solicitáis su desdén,
¿por qué queréis que obren bien
si las incitáis al mal?
V ¿A quién habla Sor Juana? | a los hombres | a las mujeres | a Dios | a los niños || <Hombres necios que acusáis …>: <vosotros>-form.
V ¿Qué hacen los hombres, según el poema? | Culpan a las mujeres de algo que provocan ellos. | Escriben poemas de amor demasiado largos. | Ayudan a las mujeres sin pedir nada a cambio. | No quieren hablar nunca con las mujeres. || <Sois la ocasión de lo mismo que culpáis>: Dere er selv årsaken.
V ¿Qué significa «sin razón»? | injustamente | con mucha razón | sin hablar | muy pronto || Uten grunn, urettferdig.
V El poema es de 1689. ¿Qué te hace pensar en hoy? | La crítica a juzgar a hombres y mujeres de forma distinta. | La descripción de la vida en un convento de México. | El consejo de no casarse antes de los treinta años. | La idea de que las mujeres deben callar. || Dobbeltmoralen hun beskriver, er ikke borte.
V ¿Cómo termina la segunda estrofa? | con una pregunta que no espera respuesta | con una orden a las mujeres | con una disculpa a los hombres | con el nombre de la autora || Et retorisk spørsmål: Svaret er gitt.
V «Queréis que obren bien.» ¿Por qué está «obren» en subjuntivo? | depende de «queréis que» | es una orden a los lectores | es una acción del pasado | es un error de imprenta || <Querer que> + konjunktiv, også på 1600-tallet.
V ¿Qué estrategia usa Sor Juana? | Demuestra que los hombres se contradicen. | Cuenta una historia personal muy triste. | Pide permiso para hablar del tema. | Se burla del aspecto de los hombres. || Hun argumenterer logisk: Dere ber om noe, og dømmer den som gir det.

# Antonio Machado: Las dos Españas
~ bostezar = gjespe · te guarde Dios = må Gud bevare deg · ha de = skal, kommer til å · helar = fryse til is
Ya hay un español que quiere
vivir y a vivir empieza,
entre una España que muere
y otra España que bosteza.
Españolito que vienes
al mundo, te guarde Dios.
Una de las dos Españas
ha de helarte el corazón.
V ¿Quién es el «españolito»? | un niño que acaba de nacer | un soldado viejo | un turista | el propio Machado || <Que vienes al mundo> = som kommer til verden.
V ¿Qué hacen las dos Españas? | Una muere y la otra bosteza. | Una canta y la otra baila. | Las dos están de fiesta. | Una nace y la otra viaja. || Ingen av dem virker særlig levende.
V ¿Qué desea el poeta para el niño? | que Dios lo proteja | que se haga rico | que se vaya de España | que tenga frío || <Te guarde Dios>: et ønske i konjunktiv.
V ¿Qué sugiere el verbo «bosteza»? | aburrimiento y falta de energía | alegría por el futuro | miedo a la guerra | mucha hambre || Man gjesper når man er trøtt eller likegyldig.
V «Ha de helarte el corazón» quiere decir que… | el país le hará daño | hará mucho frío en invierno | el niño será una mala persona | el niño estará enfermo || Å få hjertet frosset til is er et bilde på skuffelse og smerte.
V El poema es de antes de la guerra civil. ¿Por qué se cita tanto después? | Parece anunciar un país partido en dos. | Explica qué bando ganó la guerra. | Lo escribió Machado en el exilio de Francia. | Es la letra del himno nacional. || Diktet kom lenge før krigen. Etterpå leste mange det som en spådom.
V ¿Por qué usa el diminutivo «españolito»? | Da ternura y muestra que es frágil. | Significa que el niño es extranjero. | Es la única forma correcta de la palabra. | Muestra que el poeta se ríe de él. || <-ito> gjør ham liten og sårbar overfor det som venter.`);
const POS = spm(`P Une cada palabra con su significado. | el verso = una línea del poema / la estrofa = un grupo de versos / la rima = sonidos iguales al final / el estribillo = versos que se repiten || <El verso> er én linje, ikke hele verset slik vi sier på norsk. Det heter <la estrofa>.
P Relaciona el ejemplo con el recurso. | «Tus ojos son dos faros.» = metáfora / «Es frío como el hierro.» = comparación / «El viento me llamó.» = personificación / «Te lo he dicho un millón de veces.» = exageración || Metafor: uten <como>. Sammenlikning: med <como>.
V «Verde que te quiero verde. / Verde viento. Verdes ramas.» ¿Qué recurso usa Lorca? | la repetición | la comparación | la pregunta retórica | la ironía || Fargen kommer igjen og igjen, til den blir en stemning mer enn en farge.
V «Volverán las oscuras golondrinas / en tu balcón sus nidos a colgar.» ¿Qué vuelve en el poema de Bécquer? | unos pájaros | unas flores | unos amigos | unas cartas || <La golondrina> = svalen. Svalene kommer tilbake, men ikke de samme, og kjærligheten gjør det ikke.
V ¿Quién es el «yo» de un poema? | una voz que el poeta inventa | siempre el poeta, con su vida real | el lector del libro | el editor del libro || <El yo lírico> = det lyriske jeg. Det kan ligne på dikteren, men trenger ikke å være samme person.
V «Arte soy entre las artes, / en los montes, monte soy.» ¿Qué dice Martí de sí mismo? | Se adapta a cada lugar. | No le gusta la montaña. | Es un pintor famoso. | Vive siempre solo. || Blant kunstene er han kunst, blant fjellene er han fjell.
C ¿Metáfora o comparación? | metáfora: «Su voz era miel.» ; «La ciudad es un horno.» ; «Mi abuela es la memoria de la casa.» / comparación: «Su voz era como la miel.» ; «Duerme igual que un tronco.» ; «Está más sordo que una tapia.» || Sammenlikninger har et ord som viser dem: <como, igual que, más … que>.
M Trykk på verset med en **personifikasjon**. | Por el cielo va la luna / con un niño de la mano. / Las hojas estaban en el suelo. / Era una tarde de marzo. | 0 || Månen kommer gående som et menneske. De to første linjene er av Lorca.
F ¿Qué puedes decir al presentar un poema? | El poema consta de tres estrofas. ; La luna podría simbolizar la muerte. | El poema trata sobre de la luna. ; El poeta es dicho que está triste. || <Consta de> = består av. <Podría simbolizar> = kunne stå for: forsiktig og godt språk i en tolkning.
S En un poema, «verso» significa lo mismo que «vers» en noruego. | F || <Un verso> er én linje. Det vi kaller et vers, heter <una estrofa>.
V Alumno A: «El poema es bonito.» ¿Cómo se mejora esta frase? | Me inquieta, porque la luna cambia de color. | Es muy, muy bonito, de verdad. | El poema es de un poeta. | Es más bonito que feo. || Si hva du opplever, og hva i diktet som gjør det.
V «¡Ay qué camino tan largo!» ¿Qué expresa «ay»? | dolor o preocupación | sorpresa alegre | una dirección | una pregunta || <¡Ay!> er et sukk. Ikke å forveksle med <hay> og <ahí>, som høres nesten likt ut.
G Una interpretación. | A mí el poema me [parece|parezco|pareció que] inquietante. No creo que el jinete [tenga|tiene|tendrá] miedo; más bien [acepta|acepte|aceptara] su destino. || <No creo que> gir konjunktiv. <Más bien> = snarere, og da er vi tilbake i vanlig form.
R Ordena los pasos para presentar un poema. | Leerlo en voz alta. / Decir de qué habla. / Mostrar un recurso y su efecto. / Contar qué te hace sentir a ti. || Fra det som står der, til det du selv opplever.
P Relaciona cada poeta con su país. | Gustavo Adolfo Bécquer = España / Rubén Darío = Nicaragua / José Martí = Cuba / Alfonsina Storni = Argentina / Sor Juana Inés de la Cruz = México || Storni ble født i Sveits, men vokste opp i Argentina.
V «La tarde bosteza detrás de los tejados.» ¿Qué sensación da? | calma y cansancio | prisa y ruido | peligro | mucha alegría || Ettermiddagen gjesper: Alt går langsomt.`);
lesing({ id: "es12-poesia", kap: "Litteratur, film og kunst", navn: "Lese dikt", ikon: "🌹", om: "Machado, Lorca, Darío, Storni, Sor Juana og flere: hva diktene sier, hvordan de gjør det, og hva du synes.",
  forklar: () => [
    { t: "Les diktet høyt først, gjerne to ganger. Du trenger ikke å forstå alt. Spør: Hvem snakker, og til hvem?", f: F.flyt(["Les høyt", "Hva står der?", "Hvordan er det laget?", "Hva gjør det med deg?"]) },
    { t: "Ordene for delene i et dikt. Pass på det første:", f: tab([["Spansk", "Norsk"], ["<el verso>", "linjen i et dikt"], ["<la estrofa>", "strofen, det vi ofte kaller verset"], ["<la rima>", "rimet"], ["<el estribillo>", "refrenget"]]) },
    { t: "Og for virkemidlene:", f: bokser([["<la metáfora>", "<Tus ojos son dos faros.> Øynene dine er to fyrtårn.", "lilla"], ["<la comparación>", "<Duerme como un tronco.> Sover som en stokk.", "bla"], ["<la personificación>", "<El viento me llamó.> Vinden ropte på meg.", "gronn"], ["<la repetición>", "<Verde viento. Verdes ramas.>", "oransje"]]) },
    { t: "Når du tolker, er det lurt å være forsiktig: <La luna podría simbolizar la muerte.> Månen kan stå for døden. Og vis hvor i diktet du ser det." },
    { t: "Si til slutt hva du selv opplever. <Me inquieta. Me recuerda a … No creo que el jinete tenga miedo.>", f: linjer([["Me", ["inquieta", "lilla", "gjør meg urolig"], ", porque la luna cambia de color."], ["Me", ["recuerda a", "bla", "minner meg om"], "mi abuelo."]]) }
  ] }, POE, [av(POS)], 7);
}
