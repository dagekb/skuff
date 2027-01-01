/* Skolen: spansk, VG2. Samfunn og aktuelle saker. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-12.js. */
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

/* ==================== Samfunn: migrasjon ====================
   Tall: INE, Estadística Continua de Población (1.1.2026: 10,0 millioner av 49,6 er født i et annet land). ACNUR/R4V: over 7,9 millioner har forlatt Venezuela, flest til Colombia (2025).
   Winnipeg: Memoria Chilena (Pauillac 4. august 1939, over 2200 om bord). Banxico: overføringer til Mexico 61,8 milliarder dollar i 2025. */
const MIO = PAR(parbank(`la frontera = grensen
el refugiado, la refugiada = flyktningen
huir de la guerra = flykte fra krigen
quedarse = bli igjen
la maleta = kofferten
echar de menos = savne || Spania. I Latin-Amerika sier mange <extrañar>.
el permiso de residencia = oppholdstillatelsen
acoger = ta imot
pedir asilo = søke asyl
los papeles = papirene
volver a casa = reise hjem
empezar de cero = begynne på nytt
la patria = hjemlandet
integrarse = bli integrert
el acento = aksenten, tonefallet
la ciudadanía = statsborgerskapet
el recién llegado = den nyankomne
las raíces = røttene
el rechazo = avvisningen
la convivencia = det å leve sammen
las remesas = pengene som sendes hjem
convalidar un título = få godkjent utdanningen
la doble nacionalidad = dobbelt statsborgerskap
la mano de obra = arbeidskraften`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const MID = PAR(parbank(`el refugiado = alguien que huye porque su vida está en peligro
el emigrante = alguien que se va de su país
el inmigrante = alguien que llega a un país para vivir allí
las remesas = el dinero que se manda a la familia desde otro país
la frontera = la línea que separa dos países
el exilio = vivir fuera porque no puedes volver por motivos políticos
la patria = el país donde uno siente que están sus raíces
la convivencia = el hecho de que personas distintas vivan juntas
el acento = la forma de hablar que dice de dónde vienes
el retorno = la vuelta al país de origen
el visado = el permiso para entrar en un país
el trámite = cada paso con papeles y oficinas`), { par: "<Relaciona cada palabra con su definición.>", a: "<¿Qué palabra es?>", b: "<¿Qué significa?>" }, "", "Finn det viktigste ordet i definisjonen. Oversett det først.");
const MIB = bank(`Mi abuelo [se fue|se iba|se vaya] a Argentina en 1952. | Bestefaren min dro til Argentina i 1952. | ind
Cuando [llegó|llegaba|llegue] a Oslo, no conocía a nadie. | Da hun kom til Oslo, kjente hun ingen. | ind
En el pueblo no [había|habían|hubieron] trabajo para todos. | I landsbyen fantes det ikke arbeid til alle. | hay
Lleva tres años [viviendo|vivir|vivido] en Bogotá. | Hun har bodd i Bogotá i tre år. | llevar
Mandaba dinero a casa para que sus hermanos [pudieran|podían|pueden] estudiar. | Han sendte penger hjem så søsknene kunne studere. | konj
Echo de menos [a|–|de] mi abuela todos los días. | Jeg savner bestemoren min hver dag. | pers
Se fue [sin|para|hasta] despedirse de sus vecinos. | Hun dro uten å ta farvel med naboene. | prep
Aunque [echa|echar|echan] de menos el sol, no piensa volver. | Selv om hun savner sola, har hun ikke tenkt å reise tilbake. | aunque | | eche
Cuando [termine|termina|terminará] la guerra, volveremos. | Når krigen er over, skal vi reise tilbake. | konj
No creo que [sea|es|será] fácil empezar de cero. | Jeg tror ikke det er lett å begynne på nytt. | konj
Me dijo que [había dejado|deje|dejaría] a su hijo con la abuela. | Hun sa at hun hadde latt sønnen være igjen hos bestemoren. | sagt
Si [tuviera|tendría|tenga] los papeles, trabajaría de enfermera. | Hvis hun hadde papirene, ville hun jobbet som sykepleier. | hvis
Busca un piso que no [esté|está|estará] lejos de la escuela. | Hun leter etter en leilighet som ikke er langt fra skolen. | konj
Si no [hubiera estallado|estalló|estallaría] la guerra, no se habrían marchado. | Hvis krigen ikke hadde brutt ut, ville de ikke ha reist. | hvis`, {
  ind: "Én avsluttet hendelse i fortiden: <indefinido>.", hay: "<Haber> om at noe finnes, står alltid i entall: <había trabajo, había problemas>.", llevar: "<Llevar> + tid + <gerundio> forteller hvor lenge noe har vart.", pers: "Når den man savner, er en bestemt person, må <a> være med: <echo de menos a mi abuela>.",
  konj: "Her må det være konjunktiv: etter <para que>, etter <cuando> om framtiden, etter <no creo que>, og om noe man leter etter.", prep: "<Sin> + infinitiv = uten å.", aunque: "Etter <aunque> må det stå et bøyd verb som passer til <ella>. Når det er et faktum, er vanlig form (<echa>) mest brukt, men <eche> er også riktig.", sagt: "Det hun hadde gjort før hun sa det: <había> + perfektum partisipp.", hvis: "Tenkt situasjon: <si> + <imperfecto de subjuntivo>, og <si> + <hubiera> når det er for sent. Aldri <condicional> rett etter <si>." });
const MIV = OV(obank(`Hun flyktet fra krigen. | (Ella) huyó de la guerra. = (Ella) (se) escapó de la guerra. | desde / para || <Huir de> = flykte fra.
Jeg savner familien min. | (Yo) echo de menos a mi familia. = (Yo) extraño a mi familia. | de || Husk <a> foran en person eller familien.
Vi må begynne på nytt. | (Nosotros) tenemos que empezar de cero. = (Nosotros) debemos empezar de cero. = Hay que empezar de cero. = (Nosotros) tenemos que volver a empezar. = (Nosotros) tenemos que empezar de nuevo. = (Nosotros) debemos empezar de nuevo. = Hay que empezar de nuevo. = (Nosotros) tenemos que comenzar de [cero/nuevo]. = (Nosotros) debemos volver a empezar. = Hay que volver a empezar. | otro / por || <Empezar de cero> = begynne på null.
De hadde ikke papirer. | (Ellos) no tenían papeles. = (Ellas) no tenían papeles. | hubieron / eran || Slik var situasjonen: <imperfecto>.
Mange unge reiser for å finne arbeid. | Muchos jóvenes se van para [encontrar/buscar] trabajo. = Muchos jóvenes se marchan para encontrar trabajo. = Muchos jóvenes viajan para [encontrar/buscar] trabajo. = Muchos jóvenes emigran para [encontrar/buscar] trabajo. = Muchos jóvenes se marchan para buscar trabajo. | por / que || <Para> + infinitiv = for å.
Hun har bodd i Norge i fem år. | (Ella) lleva cinco años viviendo en Noruega. = (Ella) lleva cinco años en Noruega. = (Ella) vive en Noruega desde hace cinco años. = Hace cinco años que (ella) vive en Noruega. = (Ella) ha vivido en Noruega (durante) cinco años. = (Ella) ha vivido cinco años en Noruega. | por || <Llevar> + tid + <gerundio>.
Jeg tror ikke det er lett. | No creo que sea fácil. = (Yo) no creo que sea fácil. = (Yo) no pienso que sea fácil. = (Yo) creo que no es fácil. | es / está || <No creo que> gir konjunktiv.
Hvis jeg hadde penger, ville jeg reist hjem. | Si tuviera dinero, [volvería/viajaría/iría/regresaría] a casa. = Si tuviese dinero, [volvería/viajaría/iría/regresaría] a casa. = Si tuviera dinero, me iría a casa. = [Volvería/Iría/Me iría] a casa si tuviera dinero. | tendría / volveré || <Si> + <tuviera>, og så <condicional>.`));
const MIS = spm(`v Hva er forskjellen på <un migrante> og <un refugiado>? | Den siste har rett til beskyttelse fordi livet er i fare | Den første er alltid ung og har utdanning | Den siste reiser bare innenfor sitt eget land | Det er ingen forskjell i loven || En <refugiado> er på flukt fra krig eller forfølgelse. <Migrante> brukes om alle som flytter, av mange ulike grunner.
v Hva er <las remesas>? | penger folk sender hjem til familien | straff for å være uten papirer | papirer man trenger for å jobbe | båter som frakter folk || I mange familier betaler de skolegang, medisiner og hus. I 2025 sendte meksikanere i utlandet hjem nesten 62 milliarder dollar.
v Hva betyr <No tengo papeles>, når noen snakker om å bo i et land? | at de mangler oppholdstillatelse | at de ikke har noe å skrive på | at de har mistet avisen | at de ikke har utdanning || <Los papeles> er tillatelsene. <Los sin papeles> er et vanlig uttrykk.
s På 1800- og 1900-tallet reiste flere millioner fra Spania til Amerika. | V || Mange var fra Galicia, Asturias og Kanariøyene. I Argentina brukes <gallego> fortsatt om spanjoler generelt.
s Over 800 000 mennesker utvandret fra Norge til Amerika mellom 1825 og 1930. | V || Det var en av de største utvandringene i Europa målt mot folketallet. Også her reiste folk fordi det var lite jord og arbeid.
v Hvilket land har tatt imot flest venezuelanere de siste ti årene? | Colombia | Spania | Mexico | Argentina || Naboland tar imot flest i de fleste flyktningkriser. Over 7,9 millioner hadde forlatt Venezuela i 2025, ifølge FN.
K Trykk på landet som har tatt imot flest fra Venezuela. | soramerika | CO || Colombia har over 2000 kilometer grense mot Venezuela.
K Trykk på landet som tok imot rundt 25 000 spanjoler etter borgerkrigen. | mellomamerika | MX || President Lázaro Cárdenas åpnet landet for dem. Mange var lærere, forskere og kunstnere.
v I 2026 var omtrent hvor mange av innbyggerne i Spania født i et annet land? | én av fem | én av to | én av femti | én av hundre || Ti millioner av nesten femti, ifølge statistikkbyrået INE. På 1960-tallet var det motsatt: Da reiste spanjoler ut for å arbeide.
v <Me fui de Honduras cuando tenía quince años.> Hva kan <me fui> ikke byttes ut med her? | me quedé | salí | me marché | emigré || <Quedarse> er å bli værende. De tre andre betyr at hun dro.
V «No soy de aquí ni de allí.» ¿Cómo se siente esta persona? | entre dos culturas | muy segura de su origen | enfadada con su familia | perdida en la ciudad || Et vanlig uttrykk blant folk som har flyttet: Jeg er verken herfra eller derfra.
V ¿Qué frase habla del exilio? | No puede volver porque el gobierno lo busca. | Se fue un año para aprender noruego. | Trabaja en verano en un hotel de Mallorca. | Viaja mucho porque tiene familia en tres países. || <El exilio>: Man bor ute fordi man ikke kan reise tilbake av politiske grunner.
V Un compañero nuevo acaba de llegar de Ecuador. ¿Qué pregunta es la más amable? | ¿Qué tal te va? ¿Necesitas algo? | ¿Por qué no te has quedado allí? | ¿Cuándo te vuelves? | ¿Tienes papeles? || De tre andre kan oppleves som et avhør. Spør om det personen selv vil fortelle.
V ¿Qué palabra es la más neutral en una noticia? | las personas migrantes | la avalancha de inmigrantes | los ilegales | la invasión || <Avalancha> og <invasión> får mennesker til å høres ut som en naturkatastrofe eller en hær. Ordvalget er en del av vinklingen.
F ¿Qué razones para emigrar son económicas? | No hay trabajo. ; Los sueldos son muy bajos. | Hay una guerra. ; Quiere vivir con su novia. ; La persiguen por sus ideas. || <Los sueldos> = lønningene. De andre er krig, kjærlighet og forfølgelse.
C Ordena las palabras. | salir: marcharse ; huir ; emigrar / llegar: integrarse ; ser acogido ; instalarse || <Instalarse> = slå seg ned.
G Una historia en pasado. | En 1968 mi abuela [se marchó|se marchaba|se marche] a Alemania. No [hablaba|habló|hable] alemán y [trabajaba|trabaje|trabajará] diez horas al día en una fábrica. En 1975 [volvió|volvía|vuelva] con sus ahorros y abrió una panadería. || Hendelsene står i indefinido, bakgrunnen i imperfecto.
R Pon los pasos en orden. | Decide irse. / Hace la maleta y se despide. / Cruza la frontera. / Busca un piso y un trabajo. / Consigue la nacionalidad. || Fra avgjørelsen til statsborgerskapet. I mange land tar det siste flere år.
M Trykk på setningen som er en **mening**, ikke et faktum. | En 2026 vivían en España diez millones de personas nacidas en otro país. / La migración es lo mejor que le ha pasado a este país. / Colombia tiene frontera con Venezuela. / Muchos gallegos emigraron a Argentina. | 1 || De andre kan sjekkes i statistikk, på kart eller i historiebøker.
S En el exilio vives fuera de tu país porque has encontrado un trabajo mejor. | F || Eksil handler om politikk: Man kan ikke reise tilbake. Å flytte for en jobb er <emigrar>.
S Una persona puede ser emigrante e inmigrante al mismo tiempo. | V || Hun er <emigrante> for landet hun reiste fra, og <inmigrante> for landet hun kom til.
V «Mi madre habla español con acento noruego y noruego con acento español.» ¿Qué quiere decir? | Que lleva años viviendo entre dos lenguas. | Que no habla bien ninguna lengua del mundo. | Que es profesora de noruego en España. | Que no quiere aprender noruego. || Litt tørr humor: Hun hører til to steder, og det høres.`);
const MIT = tekster(`# La tía Pilar no volvió
~ la aldea = den lille landsbyen · coser = sy · la cosecha = avlingen · de vez en cuando = av og til
Mi tía abuela Pilar salió de una aldea de Galicia en 1952. Tenía diecinueve años, una maleta de cartón y la dirección de un primo en Buenos Aires. «Voy dos años, ahorro y vuelvo», le dijo a su madre. Se quedó sesenta y ocho.

Al principio cosía doce horas al día en un taller del barrio de Once. Los porteños la llamaban «gallega», y a ella le molestaba, no por la palabra, sino por la sonrisa con la que la decían. Cada mes mandaba dinero a casa. Con esa plata su hermano compró una vaca; después, un tractor.

Volvió de visita una sola vez, en 1979. Me contó que en la aldea todos le decían que hablaba como una argentina. En Buenos Aires le decían que hablaba como una gallega. «Entonces entendí», me dijo, «que mi país era el barco».

Cuando murió, encontramos en su casa la maleta de cartón. Adentro había fotos, cartas y un pasaje de vuelta sin usar.

*Thiago, 17 años, Buenos Aires*
V ¿Cuál era el plan de Pilar en 1952? | ahorrar dos años y volver | quedarse para siempre | comprar un tractor para ella | estudiar en Buenos Aires || <Voy dos años, ahorro y vuelvo.>
A Hvor mange år ble hun i Argentina? | 68 | år || <Se quedó sesenta y ocho.>
V ¿En qué trabajaba al principio? | en un taller de costura | en el campo | en un barco | en una tienda de maletas || <Coser> = sy. <El taller> = verkstedet.
V ¿Qué hizo su hermano con el dinero? | Compró una vaca y más tarde un tractor. | Viajó a Argentina para verla. | Construyó una casa para los dos. | Lo guardó en una maleta. || <Con esa plata su hermano compró una vaca; después, un tractor.> <La plata> = pengene (Latin-Amerika).
S Pilar volvió a Galicia varias veces. | F || <Volvió de visita una sola vez, en 1979.>
V ¿Qué le molestaba de la palabra «gallega»? | el tono con el que la decían | que no era verdad | que ella era de Madrid | que sonaba muy antigua || <No por la palabra, sino por la sonrisa con la que la decían.>
V «Mi país era el barco.» ¿Qué quiere decir? | Que no era del todo de un sitio ni del otro. | Que le gustaba viajar por el mar más que nada. | Que había nacido en un barco. | Que quería volver a Galicia en barco. || I begge landene ble hun sett på som en fra det andre stedet. Båten ligger midt imellom.
V ¿Qué nos dice el pasaje sin usar? | Que la idea de volver siguió viva mucho tiempo. | Que el viaje era demasiado barato. | Que Pilar odiaba su aldea y a su familia. | Que alguien se lo había robado. || Hun kjøpte en billett, men brukte den aldri. Teksten sier ikke hvorfor, den lar oss tenke selv.

# Un ingeniero bajo la lluvia
~ el paro = arbeidsledigheten · el sueldo = lønna · la tubería = røret, rørledningen · acostumbrarse a = venne seg til
Me llamo Álvaro, soy de Córdoba y construyo tuberías en Bergen. Dicho así, suena a castigo.

Terminé la carrera en 2012, en plena crisis. En España uno de cada dos jóvenes que buscaban trabajo no lo encontraba. Mandé ciento cuarenta currículums. Recibí tres respuestas: dos «no» y un «quizás». Un amigo me habló de Noruega. Aprendí noruego por internet durante nueve meses, con una profesora de Tromsø que se reía mucho de mi «kj».

Los primeros meses fueron duros, y no por el trabajo. Aquí se come a las once de la mañana, un pan con algo encima, delante del ordenador. Nadie se queda a charlar después. Yo esperaba que alguien me invitara a su casa. Tardaron un año. Luego, eso sí, me invitaron a una cabaña sin agua corriente, y comprendí que era un honor.

Mi madre me pregunta cada domingo cuándo vuelvo. Le digo la verdad: no lo sé. Tengo un buen sueldo, una hija que habla bergensk y un paraguas muy caro.

*Las personas de este texto son inventadas.*
V ¿De dónde es Álvaro? | de Córdoba | de Bergen | de Tromsø | de Madrid || <Soy de Córdoba.>
V ¿Por qué se fue de España? | porque no encontraba trabajo | porque le gustaba la lluvia | porque su novia era noruega | porque quería vivir en una cabaña || Under krisen etter 2008 var arbeidsledigheten blant unge svært høy.
A Hvor mange CV-er sendte han? | 140 | CV-er || <Ciento cuarenta currículums.>
V ¿Cómo aprendió noruego? | con clases por internet | en la universidad de Bergen | con su hija | escuchando la radio || <Por internet durante nueve meses.>
V ¿Qué fue lo más difícil al principio? | la vida social | el trabajo con las tuberías | el sueldo | encontrar un paraguas || <No por el trabajo>: Lunsjen foran skjermen og ventetiden på en invitasjon var verre.
S Lo invitaron a una casa en la primera semana. | F || <Tardaron un año.> = Det tok dem et år.
V ¿Por qué dice que la cabaña era «un honor»? | Porque allí solo se invita a gente de confianza. | Porque era la cabaña más cara y grande de toda la costa. | Porque no tenía agua corriente. | Porque había que pagar para entrar. || Han har lært at en nordmann inviterer folk han liker, til hytta, selv om den er enkel.
V ¿Qué tono tiene el texto? | irónico, pero agradecido | triste y desesperado | furioso con los noruegos | formal y científico || Han tuller med været og matpakken, men nevner også god lønn og datteren.

# La enfermera que vendía arepas
~ el hospital = sykehuset · la arepa = flat maiskake · el título = vitnemålet, graden · el turno = vakta · agotado = utslitt
**¿Por qué salió de Venezuela?**
Trabajaba en un hospital de Maracaibo donde a veces no había ni guantes. Con mi sueldo de un mes compraba un pollo. Un día hice cuentas y entendí que no podía cuidar a mis pacientes ni a mis hijos.

**¿Cómo fue llegar a Bogotá?**
Frío. Nadie te avisa del frío. Dormimos dos semanas los cuatro en una habitación. Yo era enfermera, pero sin el título convalidado no podía trabajar de eso, así que vendí arepas en la calle durante dos años.

**¿Cómo la trataron?**
De todo. Una señora me gritó que me fuera a mi país. Otra me compraba tres arepas cada mañana, y después supe que no le gustaban: se las daba a su perro. La gente es así, las dos cosas a la vez.

**¿Y ahora?**
Me reconocieron el título. Trabajo de noche en una clínica. La mitad de mis compañeros dice que les quitamos el trabajo; la otra mitad me pide que no me enferme, porque sin mí no salen los turnos.

**¿Quiere volver?**
Todos los días. Y todos los días me levanto aquí.

*Las personas de este texto son inventadas.*
V ¿Qué profesión tiene? | enfermera | cocinera | médica | vendedora || <Yo era enfermera.> Arepaene solgte hun fordi hun måtte.
V ¿Por qué no pudo trabajar de enfermera al llegar? | porque su título no estaba reconocido | porque no hablaba la lengua | porque no había hospitales | porque prefería cocinar || <Sin el título convalidado no podía trabajar de eso.>
V ¿Qué le sorprendió de Bogotá? | el frío | el precio de los pollos | el tráfico | la comida || Bogotá ligger 2600 meter over havet. Maracaibo er en av de varmeste byene i Venezuela.
S La señora que compraba arepas las comía con gusto. | F || Hun likte dem ikke. Hun kjøpte dem for å hjelpe, og hunden spiste dem.
F ¿Qué reacciones encontró? | Una mujer le gritó. ; Una mujer la ayudó sin decirlo. | Nadie le habló nunca. ; La policía la detuvo. || <De todo>, sier hun: litt av hvert.
V «Sin mí no salen los turnos.» ¿Qué significa? | Que en la clínica la necesitan. | Que ella decide cuándo se cierra la clínica. | Que no le gusta trabajar de noche. | Que sale tarde del trabajo. || Uten henne går ikke vaktlista opp.
V ¿Qué idea expresa la última respuesta? | El deseo de volver y la vida real no van juntos. | Ha decidido volver el mes que viene. | Ya no piensa en Venezuela. | No puede dormir por el trabajo. || Hun drømmer om å reise hjem hver dag, men livet hennes er i Bogotá.

# El barco de los libros y las guitarras
~ el cónsul = konsulen · el bando = siden i en krig · el campo = leiren · a bordo = om bord · zarpar = legge fra kai
En febrero de 1939, cuando la guerra civil ya estaba perdida para la República, cientos de miles de españoles cruzaron a pie la frontera con Francia. Muchos acabaron en campos improvisados en la playa, sin techo y casi sin comida.

Al otro lado del mundo, un poeta leyó las noticias y pidió un puesto de cónsul. Se llamaba Pablo Neruda. El gobierno de Chile lo envió a París con una misión: elegir refugiados y buscar un barco.

El barco se llamaba *Winnipeg* y era un viejo carguero preparado para menos de cien pasajeros. El 4 de agosto zarpó con más de dos mil doscientos. Durante un mes hubo clases para los niños, un coro y turnos para dormir en la cubierta. A comienzos de septiembre llegaron a Valparaíso, justo cuando en Europa empezaba otra guerra.

No todos en Chile los querían. Algunos periódicos escribieron que eran peligrosos. Pero en el puerto había una banda de música, y los trenes hacia Santiago paraban en pueblos donde la gente les daba pan y flores. Entre los pasajeros había pescadores, tipógrafos, un pintor y un futuro historiador. Chile todavía vive, en parte, de aquel barco.
V ¿Por qué cruzaron la frontera tantos españoles? | porque su bando había perdido la guerra | porque buscaban trabajo en Francia | porque querían ir a la playa | porque Neruda los llamó || <La guerra civil ya estaba perdida para la República.>
V ¿Cuál era la misión de Neruda? | escoger refugiados y conseguir un barco | escribir poemas sobre la guerra | abrir una escuela en París | convencer a Francia de entrar en la guerra || <Elegir refugiados y buscar un barco.>
A Hvor mange passasjerer var det omtrent om bord, ifølge teksten? | 2200 | passasjerer || <Más de dos mil doscientos.>
S El barco era grande y cómodo para tantos pasajeros. | F || Det var et gammelt lasteskip, laget for under hundre passasjerer.
R Ordena los hechos. | Termina la guerra civil para la República. / Neruda viaja a París. / El *Winnipeg* sale de Francia. / El barco llega a Valparaíso. || Februar, våren, 4. august og begynnelsen av september 1939.
V ¿Cómo los recibió Chile? | con rechazo por un lado y con música por otro | todos estaban en contra | nadie supo que llegaban | todos los periódicos los elogiaron || Noen aviser kalte dem farlige, men folk møtte dem med musikk, brød og blomster.
V ¿Qué «otra guerra» empezaba en Europa? | la Segunda Guerra Mundial | la Primera Guerra Mundial | otra guerra civil española | la Guerra Fría || Tyskland gikk inn i Polen 1. september 1939.
V «Chile todavía vive, en parte, de aquel barco.» ¿Qué quiere decir? | Los refugiados dieron mucho al país. | El barco se usa hoy como restaurante en el puerto. | Chile vende barcos antiguos. | El país no tiene otra industria. || Setningen er billedlig: Arbeidet og kulturen de tok med seg, lever videre.

# Un pueblo con escuela otra vez
~ el alcalde, la alcaldesa = ordføreren · el censo = folketellingen · la ayuda = støtten · la despoblación = fraflyttingen · desconfiar = være skeptisk
En 2019 la escuela de este pueblo de Teruel iba a cerrar. Quedaban tres niños y hacían falta cuatro. Hoy hay catorce, y nueve nacieron en Colombia, Marruecos o Ucrania.

«No fue caridad, fue necesidad», dice la alcaldesa. El ayuntamiento ofreció casas vacías por un alquiler muy bajo a familias con hijos. Llegaron sesenta solicitudes en una semana.

Ramón, de 81 años, no estaba convencido. «Yo decía: vendrán, cogerán la ayuda y se irán. Dos familias se fueron, es verdad. Una porque no soportaba el silencio. Pero los del bar se quedaron, y antes no había bar.»

Nadia, la dueña del bar, vivía antes en Valencia. «Aquí mi hijo va solo a la escuela. A cambio, el médico viene solo los martes y para comprar unos zapatos hay que hacer cincuenta kilómetros.» ¿Se siente aceptada? «Cuando me critican el café, igual que a todo el mundo, sí.»

La despoblación no se arregla con doce familias, advierten los expertos, y las ayudas terminan el año que viene. De momento, a las nueve y media suena el timbre, y en la plaza hay un ruido que nadie quiere que se acabe.

*El pueblo y las personas de este texto son inventados, pero hay pueblos así.*
V ¿Por qué iba a cerrar la escuela? | porque había muy pocos niños | porque el edificio era viejo | porque no había profesores | porque la alcaldesa quería un bar || <Quedaban tres niños y hacían falta cuatro.>
V ¿Qué ofreció el ayuntamiento? | casas con un alquiler bajo | trabajo para todos | zapatos y ropa | billetes de avión || <Casas vacías por un alquiler muy bajo.>
S Todas las familias nuevas se quedaron. | F || To familier dro, den ene fordi de ikke tålte stillheten.
V ¿Qué pensaba Ramón al principio? | que las familias no se quedarían | que el pueblo necesitaba un bar | que los niños hacían mucho ruido | que había que cerrar la escuela || <Vendrán, cogerán la ayuda y se irán.>
F ¿Qué desventajas ve Nadia? | El médico viene una vez a la semana. ; Las tiendas están lejos. | Su hijo no puede ir solo a la escuela. ; Hay demasiada gente. || Legen kommer bare på tirsdager, og det er fem mil til nærmeste skobutikk.
V ¿Por qué se siente aceptada cuando critican su café? | Porque la tratan como a cualquier otro vecino. | Porque sabe que su café es el mejor de Teruel. | Porque le gusta discutir con los clientes. | Porque así puede subir los precios. || <Igual que a todo el mundo>: Ingen er ekstra forsiktige med henne lenger.
V «No fue caridad, fue necesidad.» ¿Qué idea defiende la alcaldesa? | El pueblo también necesitaba a las familias. | Las familias no necesitaban nada. | La caridad es mala para los pueblos. | Ayudar a otros es siempre un sacrificio. || <La caridad> = veldedighet. Begge parter hadde noe å vinne på det.
V ¿Cómo es el artículo? | Da voces distintas y también cuenta los problemas. | Solo presenta las ventajas del proyecto. | Critica a las familias que llegaron. | Es publicidad del ayuntamiento. || Ordføreren, naboen, den nye innbyggeren og ekspertene slipper til.

# Iván vuelve a casa
~ el rancho = gården, det lille stedet på landet · el jornalero = dagarbeideren · el agave = planten som brukes til tequila og mezcal · extrañar = savne (Latin-Amerika)
Mi primo Iván regresó a Oaxaca el año pasado, después de once años en Chicago. Nadie lo echó. Él mismo lo repite, porque nadie le cree: «No me deportaron. Me cansé».

Allá trabajaba en dos restaurantes. Ganaba en un día lo que aquí se gana en una semana, y con ese dinero sus papás pusieron piso de cemento, baño y techo nuevo. Pero la casa la conocía solo por videollamada. Su hija nació en Chicago y habla español como una turista muy simpática.

Volver tampoco es fácil. En el pueblo lo llaman «el gringo». Su hija se enfermó del estómago tres veces el primer mes. Los amigos de antes tienen otra vida, y los que siguen allá le escriben a las dos de la mañana: «¿De veras no vas a regresar?».

Con sus ahorros compró tierra y siembra agave. No sabe si va a funcionar; la planta tarda por lo menos siete años. Le pregunté si se arrepentía. Se quedó pensando. «Extraño la nieve», me dijo. «¿Tú crees? La odié once inviernos.»

*Mateo, 17 años, Ciudad de México*
V ¿Por qué volvió Iván? | porque estaba cansado | porque lo deportaron | porque perdió la casa | porque su hija lo pidió || <No me deportaron. Me cansé.>
V ¿Qué hicieron sus padres con el dinero? | mejorar la casa | comprar un restaurante | viajar a Chicago | sembrar agave || Nytt sementgulv, bad og tak.
S Iván conocía bien la casa nueva antes de volver. | F || Han hadde bare sett den på videosamtaler.
V ¿Cómo lo llaman en el pueblo? | el gringo | el primo | el turista | el jornalero || <Gringo> brukes i Mexico om folk fra USA. Nå er han litt fremmed hjemme også.
V «Habla español como una turista muy simpática.» ¿Qué se dice de la hija? | Que su español no es perfecto. | Que trabaja con turistas. | Que no quiere hablar con nadie. | Que ha viajado por todo México. || En vennlig spøk. Hun vokste opp med engelsk.
V ¿Por qué su proyecto es arriesgado? | Porque el agave tarda muchos años en crecer. | Porque en Oaxaca nunca ha crecido el agave. | Porque la tierra no es suya. | Porque no tiene ningún ahorro. || <La planta tarda por lo menos siete años.>
V ¿Qué muestra el final? | Que también se echa de menos lo que no gustaba. | Que Iván va a volver a Chicago en invierno. | Que en Oaxaca hace demasiado frío. | Que Iván nunca vio la nieve. || Han hatet snøen i elleve vintre, og nå savner han den.
V ¿Qué tienen en común Iván y mucha gente que emigra? | En los dos lugares lo ven un poco como extranjero. | Nunca consiguen ahorrar. | Siempre quieren volver a emigrar. | Olvidan a su familia. || <El gringo> hjemme, meksikaner i Chicago.`);
const MIR = samtaler(`@ Amina og en medelev diskuterer i spansktimen.
Compañero: La gente debería quedarse en su país.
Amina: …
= Entiendo lo que dices, pero a veces quedarse es peligroso. | Sí, tengo dos hermanos. | Me quedo en casa los domingos porque no tengo clase. || Først viser hun at hun lytter (<entiendo lo que dices>), så kommer motargumentet.
@ En lærer spør Camila.
Profesora: ¿Qué se pierde cuando alguien emigra?
Camila: …
= Depende. Se pierde tiempo con la familia, sobre todo. | Se perdió en la calle y nadie lo encontró. | Emigraron en 1952. || <Depende> = det kommer an på. Spørsmålet gjelder folk generelt, ikke én person.
@ Lucía intervjuer bestefaren til en venn.
Lucía: ¿Se arrepiente de haberse ido?
Señor: …
= No, pero habría vuelto antes si hubiera podido. | Sí, mañana me voy a ir con ustedes al cine. | No sé cuánto cuesta el billete a Madrid. || <Arrepentirse de> = angre på. <Habría vuelto … si hubiera podido> = ville ha reist tilbake hvis han hadde kunnet.
@ Debatt i klassen.
Jonas: Los inmigrantes salvan la economía.
Lucía: …
= ¿Tienes datos? Creo que es más complicado que eso. | Estoy de acuerdo contigo, no tengo hambre. | Mi economía es muy buena, gracias. || En påstand uten tall. Da er det lov å be om kilder, høflig.
@ Mateo snakker med fetteren Iván.
Mateo: ¿No te da miedo empezar de cero otra vez?
Iván: …
= Claro que me da miedo, pero ya lo hice una vez. | Sí, el cero es un número difícil. | No, empieza a las ocho de la tarde. || <Dar miedo> = skremme. <Lo> viser til <empezar de cero>.
@ En ny elev fra Peru har begynt i klassen til Jonas.
Jonas: Si necesitas ayuda con el noruego, me lo dices, ¿vale?
Chica: …
= Gracias. Y si tú quieres practicar español, también. | No, el noruego no necesita ayuda. | Vale, te lo he dicho ayer a las diez. || Hun takker og gjør det til en byttehandel. <Me lo dices> = så sier du det til meg.`);
const BMI = bildeopp("es-estacion", `1-2 X panel | Dice a qué hora sale cada autobús. | Den sier når hver buss går. || Tavla: <el panel>.
1-3 X banco | Dos personas esperan aquí sentadas. | To personer sitter her og venter. || Benken: <el banco>. Samme ord betyr også «bank».
2-4 X maleta | Toda su vida anterior tiene que caber en ella. | Hele det gamle livet må få plass i den. || Kofferten: <la maleta>. <Caber> = få plass.
2-4 X despedida | No saben cuándo volverán a verse. | De vet ikke når de får se hverandre igjen. || Avskjeden: <la despedida>.
3-5 X autobus | Dentro de unas horas habrá dejado a los viajeros en la frontera. | Om noen timer har den satt av passasjerene ved grensa. || Bussen: <el autobús>.
4-5 X despedida | Ninguno de los dos quiere ser el primero en soltar al otro. | Ingen av de to vil være den som slipper først. || Avskjeden: <la despedida>.
1-3 S El autobús de la frontera sale a las seis. | V || Tavla sier det: <6:00 Frontera>.
2-4 S La niña del banco tiene un libro en las manos. | F || Det er en bamse: <un osito de peluche>.
2-4 S El primer autobús va a la costa. | F || Først går bussen til grensa. Bussen til kysten går sist: <7:15>.
3-5 S El chico que abraza a la mujer mayor lleva mochila. | V || Ryggsekken viser at det er han som skal reise.
1-3 G Bussen til hovedstaden går tjue over seks. | El autobús de la capital sale [a|en|de] las seis y veinte. || Klokkeslett: <a las seis>.
2-4 G Det sitter noen på benken. | En el banco hay [alguien|nadie|algo] sentado. || <Alguien> = noen (et menneske), <algo> = noe.
3-5 G De klemmer hverandre før han går på bussen. | Se abrazan antes de que él [suba|sube|subirá] al autobús. || <Antes de que> gir alltid konjunktiv.
4-5 G Hadde han funnet arbeid her, ville han ha blitt. | Si [hubiera|habría|ha] encontrado trabajo aquí, se habría quedado. || Noe som ikke skjedde: <si> + <hubiera> + partisipp.
3-5 O De venter på bussen på benken. | [Esperan/Están esperando] [el/al] autobús [en el banco/sentados en el banco/sentadas en el banco]. = En el banco [esperan/están esperando] [el/al] autobús. = [Esperan/Están esperando] en el banco [el/al] autobús. | para || <Esperar> trenger ikke noe ord for «på».
4-5 O Hun håper at han ringer henne hver uke. | (Ella) espera que (él) [la/le] llame [cada semana/todas las semanas]. = (Ella) espera que [cada semana/todas las semanas] (él) [la/le] llame. | llama/a || <Esperar que> gir konjunktiv: <llame>.
4-5 O Jeg visste ikke at du skulle reise i dag. | (Yo) no sabía que (tú) [te ibas/te marchabas/te ibas a ir/ibas a irte/te ibas a marchar/ibas a marcharte/salías/viajabas/ibas a viajar/te irías/te marcharías/viajarías] hoy. = (Yo) no sabía que hoy [te ibas/te marchabas/salías/viajabas]. | vas/sabe || Planen sett fra fortiden: <te ibas>.`);
ferd({ id: "es12-migracion", kap: "Samfunn og aktuelle saker", navn: "Migrasjon", ikon: "🧳", om: "Å flytte, flykte, komme fram og kanskje reise tilbake. Fortellinger fra mange sider.",
  forklar: () => [
    { t: "De spansktalende landene har både sendt ut og tatt imot mennesker. Én av fem innbyggere i Spania var født i et annet land i 2026. For hundre år siden reiste spanjolene selv.", f: F.tidslinje([[1900, "Spanjoler til Argentina og Cuba"], [1939, "Eksil etter borgerkrigen"], [1965, "Arbeid i Tyskland"], [2012, "Unge ut i krisen"], [2026, "10 mill. født ute"]]) },
    { t: "Velg ordet med omtanke. De betyr ikke det samme:", f: tab([["Spansk", "Hvem"], ["<la persona migrante>", "alle som flytter"], ["<el emigrante>", "sett fra landet de drar fra"], ["<el inmigrante>", "sett fra landet de kommer til"], ["<el refugiado>", "på flukt, har rett til vern"], ["<el exiliado>", "kan ikke reise tilbake, av politiske grunner"]]) },
    { t: "Ordet <migración> rommer millioner av slike morgener. Den som reiser, heter ikke bare <migrante>, men også sønn, nabo eller kollega. På spansk sier man <despedirse de>, ta farvel med, og <volver a verse>, se hverandre igjen.", f: F.bilde("es-estacion", { navn: true }) },
    { t: "En migrasjonshistorie trenger flere fortider: hvordan det var (<vivía>), hva som skjedde (<me fui>), og hva som hadde skjedd før (<había perdido>).", f: linjer([[["Vivía", "bla", "slik var det"], "en Maracaibo,"], ["pero", ["había perdido", "lilla", "skjedd før"], "el trabajo"], ["y", ["me fui", "rod", "hendelsen"], "a Bogotá."]]) },
    { t: "Det som kunne ha vært annerledes, sier du slik: <Si me hubiera quedado, no te habría conocido.> Hvis jeg hadde blitt, ville jeg ikke ha truffet deg." },
    { t: "Når dere diskuterer: Vis først at du har forstått, og kom så med ditt.", f: bokser([["<Entiendo lo que dices, pero …>", "Jeg skjønner hva du mener, men …", "bla"], ["<Depende de …>", "Det kommer an på …", "gronn"], ["<¿Tienes datos?>", "Har du tall på det?", "oransje"]]) }
  ],
  oppgave: medBilde(BMI, grader([
    [MIO.par(4), MIO.b, forst(MIS, 0, 12), B.fyll(MIB), les(MIT)],
    [MIO.par(5), MIO.a, forst(MIS, 2, 18), B.fyll(MIB), MIV.bygg, replikk(MIR), les(MIT)],
    [MID.par(4), av(MIS), av(MIS), B.velg(MIB), MIV.bygg, replikk(MIR), les(MIT)],
    [MID.b, av(MIS), B.rett(MIB), B.bygg(MIB), MIV.skriv, replikk(MIR), les(MIT)],
    [MID.a, av(MIS), B.rett(MIB), B.flere(MIB), MIV.skriv, MIV.skriv, les(MIT)]])) });

/* ==================== Samfunn: likestilling ====================
   Stemmerett: Ecuador 1929, Uruguay 1932, Spania 1931 (brukt første gang i november 1933), Paraguay 1961. Likekjønnet ekteskap: Spania 2005, Argentina 2010, Uruguay 2013, Colombia 2016, Chile 2021 (loven), Cuba 2022.
   Foreldrepermisjon i Spania: 19 uker til hver, RDL 9/2025 (lamoncloa.gob.es). Avstemningen 1. oktober 1931: 161 mot 121 (Congreso de los Diputados). Kvinnekvote i Argentina: Ley 24.012 (1991). */
const IGO = PAR(parbank(`la igualdad = likestillingen, likheten
el derecho = retten, rettigheten
el sueldo = lønna
las tareas de casa = husarbeidet
repartir = dele, fordele
el respeto = respekten
el voto = stemmen (ved valg)
la ley = loven
el prejuicio = fordommen
cuidar = ta vare på, passe
discriminar = diskriminere
la diversidad = mangfoldet
el permiso de paternidad = pappapermisjonen
la brecha salarial = lønnsgapet
la cuota = kvoten
el cargo = stillingen, vervet
la pareja = partneren, paret
denunciar = anmelde, si fra om
la conciliación = det å få jobb og familie til å gå i hop
la carga mental = det å måtte huske og planlegge alt
el techo de cristal = glasstaket
el acoso = trakasseringen
dar por hecho = ta for gitt
la paridad = like mange av hvert kjønn`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const IGD = PAR(parbank(`repartir = dar una parte a cada persona
el sueldo = lo que te pagan por tu trabajo
el prejuicio = una opinión que tienes antes de conocer a alguien
la brecha salarial = la diferencia entre lo que ganan los hombres y las mujeres
la cuota = un número mínimo de puestos reservados para un grupo
el techo de cristal = lo que frena a las mujeres sin que esté escrito en ninguna parte
la carga mental = tener siempre en la cabeza lo que hay que hacer en casa
la conciliación = poder trabajar y, además, tener vida familiar
la pareja = la persona con la que compartes tu vida
la ley = una norma que aprueba el Parlamento
denunciar = contar a la policía algo que va contra la ley
la diversidad = que haya personas de muchos tipos`), { par: "<Relaciona cada palabra con su definición.>", a: "<¿Qué palabra es?>", b: "<¿Qué significa?>" }, "", "Oversett definisjonen ord for ord. Hvilket ord handler den om?");
const IGB = bank(`En mi casa mi padre cocina y mi madre [lava|lavo|lavan] los platos. | Hjemme lager faren min mat, og moren min vasker opp. | person
Las mujeres [votaron|votaban|voten] por primera vez en España en 1933. | Kvinnene stemte for første gang i Spania i 1933. | fortid
Antes las chicas no [podían|pudieron|puedan] jugar en ese club. | Før kunne ikke jentene spille i den klubben. | bakgrunn
Gana menos [que|de|como] su compañero por el mismo trabajo. | Hun tjener mindre enn kollegaen for den samme jobben. | samm
Es importante que los dos [compartan|comparten|compartir] las tareas. | Det er viktig at begge deler på oppgavene. | konj
No es justo que ella siempre [limpie|limpia|limpiará] el baño. | Det er ikke rettferdig at hun alltid vasker badet. | konj
Quiero que me [escuchen|escuchan|escuchar] cuando hablo. | Jeg vil at de skal høre på meg når jeg snakker. | konj
Se casaron en cuanto [cambió|cambie|cambiará] la ley. | De giftet seg så snart loven ble endret. | fortid
Le preguntaron [si|que|cuándo si] pensaba tener hijos. | De spurte henne om hun hadde tenkt å få barn. | sporre
En la empresa no hay [ninguna|alguna|nadie] jefa. | I firmaet er det ingen kvinnelig sjef. | ingen
Ojalá no [hiciera|haría|hacía] falta este debate. | Om bare denne debatten ikke var nødvendig. | tenkt
Si los sueldos [fueran|serían|sean] iguales, no estaríamos hablando de esto. | Hvis lønningene var like, ville vi ikke snakket om dette. | tenkt
Me molesta que la gente lo [dé|da|dará] por hecho. | Det irriterer meg at folk tar det for gitt. | konj
No hay nadie que [pueda|puede|podrá] hacerlo todo solo. | Det er ingen som kan gjøre alt alene. | konj`, {
  person: "Verbet følger den som gjør det: <mi madre lava>.", fortid: "Det skjedde på et bestemt tidspunkt og er over: <indefinido>.", bakgrunn: "Slik var reglene over lang tid: <imperfecto>.", samm: "Sammenlikning av to: <menos que>.", sporre: "Et ja-/nei-spørsmål som gjengis, får <si>.", ingen: "Foran substantiv, nektende: <ninguna jefa>.",
  konj: "Ønsker, vurderinger og følelser om det noen andre gjør, gir konjunktiv. Det samme gjelder <no hay nadie que>.", tenkt: "<Ojalá> og <si> om noe som ikke er slik nå: <imperfecto de subjuntivo>." });
const IGV = OV(obank(`Begge jobber. | Los dos trabajan. = Las dos trabajan. = Ambos trabajan. = Ambas trabajan. = Trabajan los dos. = Trabajan las dos. = Trabajan ambos. | dos / trabajamos || <Los dos> = begge to.
Vi deler husarbeidet. | (Nosotros) compartimos las tareas de casa. = (Nosotros) nos repartimos las tareas de casa. = (Nosotros) repartimos las tareas de casa. = (Nosotros) dividimos las tareas de casa. = (Nosotros) compartimos las tareas domésticas. = (Nosotros) compartimos las tareas del hogar. | con / por || <Las tareas de casa> = husarbeidet.
Hun tjener mer enn ham. | (Ella) gana más que él. | de / como || <Más que> + <él>, ikke <lo>.
Det er ikke rettferdig. | No es justo. = Eso no es justo. = Esto no es justo. | está / hay || <Justo> = rettferdig.
Alle har de samme rettighetene. | Todos tienen los mismos derechos. = Todas las personas tienen los mismos derechos. = Todo el mundo tiene los mismos derechos. = Todos tenemos los mismos derechos. | tiene / mismas || <Los mismos> følger <derechos>.
Loven ble endret i 2005. | La ley cambió en 2005. = La ley se cambió en 2005. = Cambiaron la ley en 2005. = La ley fue cambiada en 2005. = Se cambió la ley en 2005. | cambiaba / era || En avsluttet hendelse: <cambió>.
Jeg vil at du skal hjelpe meg. | (Yo) quiero que (tú) me ayudes. | ayudas / ayudar || <Querer que> gir konjunktiv.
Det er viktig at alle deltar. | Es importante que todos participen. = Es importante que participen todos. = Es importante que todo el mundo participe. = Es importante que participe todo el mundo. | participan / está || <Es importante que> gir konjunktiv.
Jeg synes ikke det er rettferdig at hun tjener mindre. | No me parece justo que (ella) gane menos. = (Yo) no creo que sea justo que (ella) gane menos. = (Yo) no pienso que sea justo que (ella) gane menos. | gana / parezco || <No me parece justo que> + konjunktiv.`));
const IGS = spm(`v Hva er <la brecha salarial>? | forskjellen i lønn mellom kvinner og menn | lønna man får i ferien | en skatt på høye lønninger | pausen i arbeidsdagen || <La brecha> = gapet, sprekken.
v I hvilket latinamerikansk land fikk kvinner først stemme ved nasjonale valg? | Ecuador | Argentina | Mexico | Paraguay || Ecuador i 1929, men bare kvinner som kunne lese og skrive. Norge fikk allmenn stemmerett for kvinner i 1913.
A Når stemte kvinnene i Spania for første gang i et nasjonalt valg? | 1933 || Retten kom i grunnloven fra 1931. Under Franco var det ikke frie valg for noen. || Stemmeretten kom i 1931. Det neste valget var to år senere.
A Hvilket år åpnet Spania for at to av samme kjønn kan gifte seg? | 2005 || Spania var et av de første landene i verden. Norge fulgte etter i 2009.
K Trykk på landet i Sør-Amerika som først åpnet for ekteskap mellom to av samme kjønn. | soramerika | AR || Argentina i 2010, og så Uruguay og Brasil i 2013.
s I Spania har far og mor nå like lang permisjon når de får barn. | V || 19 uker hver siden 2025, og ukene kan ikke gis til den andre.
v Hva feirer og krever man 8. mars, <el 8M>? | kvinners rettigheter | arbeidernes dag | bøkenes dag | grunnloven || <El Día Internacional de la Mujer>. Mange i Spania går i tog i lilla.
v Hva er <una cuota> i en debatt om styrer og valglister? | et krav om et visst antall kvinner eller menn | penger man betaler for å være medlem | en liste over ledige jobber | en frist for å søke || Ordet kan også bety avgift, men her handler det om plasser.
V «En mi casa mi padre ayuda a mi madre con la comida.» ¿Qué critican muchas personas en esta frase? | «Ayuda» supone que la tarea es de ella. | El padre no sabe preparar la comida. | La familia come demasiado pronto cada día. | La madre no le da las gracias al padre. || Ordet <ayudar> plasserer ansvaret hos henne. <Comparten la cocina> sier noe annet.
V ¿Qué frase es un prejuicio? | Las chicas no entienden de motores. | Mi prima trabaja en un taller mecánico. | En esta clase hay catorce chicas. | El taller busca a una persona con experiencia. || En fordom er en påstand om alle i en gruppe, uten å kjenne dem.
V ¿Cómo se llama el teléfono gratuito contra la violencia de género en España? | el 016 | el 112 | el 091 | el 1492 || 016 er gratis og vises ikke på telefonregningen. 112 er det vanlige nødnummeret. I Norge er tallet 116 006.
F ¿Qué medidas favorecen la conciliación? | un horario flexible ; guarderías baratas | reuniones a las ocho de la tarde ; trabajar todos los domingos || <La guardería> = barnehagen. Det handler om å rekke både jobb og familie.
P Empareja el país con el año del matrimonio igualitario. | España = 2005 / Argentina = 2010 / Uruguay = 2013 / Colombia = 2016 / Cuba = 2022 || Spania var først, deretter kom Argentina som det første landet i Latin-Amerika.
C ¿Es un hecho o una opinión? | hecho: La ley es de 2005. ; El permiso dura diecinueve semanas. ; El sí ganó por 161 votos contra 121. / opinión: Las cuotas son injustas. ; El permiso es demasiado largo. ; Todos deberíamos ser feministas. || Fakta kan sjekkes i en kilde. Ord som <injusto>, <demasiado> og <deberíamos> viser at noen mener noe.
M Trykk på argumentet **mot** kjønnskvoter. | Sin cuotas, los cambios tardan cien años. / Cada puesto debe ser para la persona mejor preparada, sin mirar si es hombre o mujer. / Muchas mujeres preparadas no llegan nunca a la entrevista. / Un equipo variado toma mejores decisiones. | 1 || De tre andre brukes av dem som er for. Debatten går i mange land.
G Una frase de opinión. | No creo que las cuotas [sean|son|están] perfectas, pero sin ellas es difícil que [cambie|cambia|cambiará] algo. Lo importante es que nadie [quede|queda|quedaba] fuera. || <No creo que>, <es difícil que> og <lo importante es que> gir konjunktiv.
V ¿Qué significa «romper el techo de cristal»? | Llegar a un cargo alto donde antes no había mujeres. | Tener un accidente en una obra con ventanas. | Protestar delante de un ministerio con piedras. | Dejar un trabajo para cuidar a los hijos. || Taket er av glass fordi det ikke står i noen regel. Man merker det først når man støter borti.
S El permiso por nacimiento se puede pasar entero de un padre al otro. | F || I Spania er ukene personlige. Bruker ikke far sine, går de tapt.
V «Mi novio», dice Andrés. Un compañero pregunta: «¿Tu novia?» ¿Qué responde Andrés, con calma? | Mi novio, sí. Se llama Julián. | No, hoy no tengo novia ni clase. | Sí, mi novia estudia en Cali. | No sé cómo se llama. || En kort retting er nok. Det er ikke noe mer å forklare enn for andre.
V ¿Qué pregunta no se debe hacer en una entrevista de trabajo? | ¿Piensa tener hijos pronto? | ¿Por qué quiere trabajar aquí? | ¿Qué idiomas habla usted? | ¿Cuándo puede empezar? || Spørsmål om graviditet og familieplaner er diskriminerende, og i Norge er de ikke lov.`);
const IGT = tekster(`# La hoja de cálculo
~ fregar = vaske opp, skrubbe · la lavadora = vaskemaskinen · tender la ropa = henge opp klær · la pelusa = loet, støvdotten
En mi casa nadie discutía por las tareas. Simplemente las hacía mi madre. Hasta que un sábado ella abrió el ordenador, creó una hoja de cálculo y escribió todo lo que hacía en una semana. Salieron cuarenta y siete cosas.

Mi padre leyó la lista dos veces. «¿Quién compra los regalos de cumpleaños de mis sobrinos?», preguntó. «Yo», dijo ella. «Desde 2009.»

Nos repartimos las tareas entre los cuatro. Mi hermano Hugo eligió la lavadora porque pensaba que la hacía la máquina. La primera semana, mis calcetines blancos salieron de color rosa. A mí me tocó pedir las citas del dentista. Nunca había pensado que alguien las pedía.

Lo curioso es que mi madre no sabía estar sentada. Miraba la cocina como quien mira un partido y quiere entrar. Un domingo mi padre le quitó el trapo de la mano y le dijo: «No me ayudes, que esto es mío». Ella se rio tanto que se le cayó el café.

*Lucía, 17 años, Sevilla*
V ¿Quién hacía antes las tareas? | la madre | el padre | todos juntos | Hugo || <Simplemente las hacía mi madre.>
A Hvor mange oppgaver sto på lista? | 47 | oppgaver || <Cuarenta y siete cosas.>
V ¿Por qué eligió Hugo la lavadora? | Creía que era un trabajo fácil. | Le gusta mucho la ropa limpia. | Su padre se lo había pedido. | Quería unos calcetines rosas. || <Pensaba que la hacía la máquina.>
V ¿Qué descubrió Lucía? | que alguien pedía siempre las citas | que no tenía dentista | que su padre no iba al dentista | que el dentista era muy caro || <Nunca había pensado que alguien las pedía.> Det er dette som kalles <la carga mental>.
V «Miraba la cocina como quien mira un partido y quiere entrar.» ¿Qué hacía la madre? | Le costaba no hacerlo ella. | Veía el fútbol en la cocina. | Quería jugar con sus hijos. | Estaba enfadada con el equipo. || Hun satt som en innbytter på benken. Vaner er vanskelige å slutte med, også for den som vil det.
V ¿Por qué se ríe ella de la frase del padre? | Porque le da la vuelta al papel de «ayudante». | Porque el padre ha roto una taza de café. | Porque el trapo de cocina es muy viejo. | Porque el padre no sabe cocinar. || Vanligvis er det far som «hjelper til» på kjøkkenet. Her er det motsatt.

# La árbitra
~ la árbitra = den kvinnelige dommeren · pitar = blåse i fløyta, dømme · la grada = tribunen · el vestuario = garderoben
**¿Cuántos partidos ha pitado ya?**
Este mes llegaré a los cuatrocientos. Empecé con dieciséis años en campos sin vestuario para mí. Me cambiaba en el coche de mi padre.

**¿Qué le gritan desde la grada?**
Lo de siempre: «¡A fregar!». Al principio me dolía. Ahora pienso que a mi compañero le gritan cosas peores sobre su madre, pobre señora, que es profesora de piano.

**Entonces, ¿es igual para los dos?**
No. Cuando él se equivoca, se equivoca él. Cuando me equivoco yo, dicen que las mujeres no sabemos pitar. Esa es la diferencia.

**¿Ha cambiado algo?**
Mucho. El domingo pasado una niña de ocho años me pidió el silbato. No quería una foto, quería probarlo. Pitó tan fuerte que se pararon los dos equipos.

**¿Qué les diría a las chicas que quieran empezar?**
Que se aprendan bien el reglamento. Y que lleven dos silbatos.

*Las personas de este texto son inventadas.*
V ¿Dónde se cambiaba al principio? | en un coche | en un vestuario | en casa | en la grada || Det fantes ingen garderobe til henne.
V ¿Cuántos partidos ha pitado, más o menos? | casi cuatrocientos | dieciséis | ochocientos | más de mil || <Este mes llegaré a los cuatrocientos.>
S A su compañero nunca le gritan nada. | F || Ham roper de til om moren hans.
V ¿Cuál es la diferencia entre ella y su compañero? | Los errores de ella se atribuyen a todas las mujeres. | Él se equivoca mucho menos que ella. | Él tiene que cambiarse en el coche. | A ella le pagan el doble. || <Atribuir a> = gi skylden til. Når han feiler, er det bare ham det gjelder.
V ¿Qué quería la niña? | usar el silbato | una foto con ella | jugar en el equipo | parar el partido || <No quería una foto, quería probarlo.>
V ¿Por qué aconseja llevar dos silbatos? | Por si otra niña le pide uno. | Porque uno es para cada equipo. | Porque los silbatos son muy caros. | Porque lo dice el reglamento. || En vennlig spøk som viser tilbake til jenta. Hun sier det ikke rett ut.

# La boda del tío Jaime
~ la misa = gudstjenesten, messen · el notario = notaren, som kan vie folk i Colombia · colgar = legge på (telefonen); henge · rezar = be en bønn
Mi tío Jaime llevaba once años con Fernando cuando en Colombia se aprobó el matrimonio igualitario, en 2016. En la familia todos sabían quién era Fernando. Lo que nadie decía era la palabra. Mi abuela lo llamaba «el amigo de Jaime», con una voz un poco más baja.

Cuando llegó la invitación, la abuela la dejó tres días encima de la nevera. El cuarto día llamó a mi tío. Le dijo que ella no entendía mucho de esas cosas, que era de otra época y que necesitaba saber algo importante. Mi tío respiró hondo. «¿Van a dar pescado?», preguntó ella. «Porque a Fernando le cae mal.»

Se casaron un viernes ante notario. Una tía no fue, y todavía no se hablan. Mi abuela sí fue, con su vestido azul. Por la mañana había ido a misa, como siempre. No contó qué había rezado.

En las fotos sale al lado de Fernando, agarrada de su brazo. Detrás, con letra temblorosa, escribió: «Mis hijos, 2017».

*Camila, 17 años, Bogotá*
V ¿Cuánto tiempo llevaban juntos Jaime y Fernando en 2016? | once años | un año | tres días | diecisiete años || <Llevaba once años con Fernando.>
V ¿Cómo llamaba la abuela a Fernando? | el amigo de Jaime | el novio de Jaime | mi hijo | el notario || Hun sa det med litt lavere stemme. Alle visste, men ingen sa ordet.
V ¿Qué quería saber la abuela? | si habría pescado en la comida | quién pagaba la boda | por qué se casaban | dónde estaba la iglesia || Et helt praktisk spørsmål, fordi Fernando ikke tåler fisk.
V ¿Qué demuestra esa pregunta? | que ya se preocupaba por Fernando | que no quería ir a la boda | que solo pensaba en la comida | que estaba muy enfadada || Hun vet at Fernando blir dårlig av fisk, og vil at han skal ha det bra. Det er hennes måte å si ja på.
S Toda la familia aceptó la boda. | F || <Una tía no fue, y todavía no se hablan.>
V ¿Por qué es importante lo que escribe en la foto? | Porque ahora llama hijo a Fernando. | Porque se equivocó de año. | Porque nunca había escrito nada. | Porque quería vender las fotos. || Fra «vennen til Jaime» til <mis hijos>, i flertall.

# 161 contra 121
~ el diputado, la diputada = representanten · las Cortes = nasjonalforsamlingen · aplazar = utsette · influir en = påvirke
En la primavera de 1931 las españolas podían ser elegidas diputadas, pero no podían votar. En las Cortes había dos mujeres que iban a discutir sobre ese tema: Clara Campoamor y Victoria Kent. Las dos eran abogadas y defensoras de la República. Y estaban en desacuerdo.

Kent quería aplazar el voto femenino. Pensaba que muchas mujeres, sin estudios y bajo la influencia de la Iglesia, votarían contra la República que les daba ese derecho. «No es cuestión de capacidad», dijo, «es cuestión de oportunidad para la República».

Campoamor respondió que a los hombres nadie les hacía un examen antes de votar. Un derecho, decía, no se da cuando conviene: se tiene o no se tiene.

El 1 de octubre ganó el sí, con 161 votos contra 121. Muchos diputados se fueron antes de votar. En 1933 más de seis millones de mujeres pudieron votar por primera vez, y ganó la derecha. A Campoamor la culparon de la derrota, aunque los historiadores ven otras razones, como la división de la izquierda. Ninguna de las dos volvió a ser elegida ese año. Con la guerra y la dictadura, ambas acabaron en el exilio.
V ¿Qué podían hacer las mujeres en la primavera de 1931? | ser elegidas, pero no votar | votar, pero no ser elegidas | votar y ser elegidas | ninguna de las dos cosas || En merkelig mellomtilstand: Kvinner satt i nasjonalforsamlingen uten å ha stemmerett selv.
F ¿Qué tenían en común Campoamor y Kent? | Las dos eran abogadas. ; Las dos defendían la República. | Las dos querían el voto inmediatamente. ; Las dos eran de derechas. || De var enige om mye, men ikke om når kvinnene skulle få stemme.
V ¿Por qué quería esperar Victoria Kent? | Tenía miedo de que votaran contra la República. | Creía que las mujeres eran menos inteligentes. | No le interesaban los derechos de las mujeres. | Prefería que votaran solo las abogadas. || <No es cuestión de capacidad>, sa hun selv.
V ¿Cuál era el argumento de Campoamor? | Un derecho no depende de si conviene. | Las mujeres siempre votan a la izquierda. | Los hombres también deben hacer un examen. | La Iglesia no influye en nadie. || <Se tiene o no se tiene.>
S Según los historiadores, la derecha ganó en 1933 solo por el voto de las mujeres. | F || De peker også på andre grunner, blant annet at venstresiden var splittet.
V ¿Cómo presenta el texto a las dos mujeres? | Explica las razones de ambas. | Se burla de Victoria Kent. | Dice que las dos se equivocaron. | Solo habla de Campoamor. || Teksten gir plass til begge argumentene og lar leseren tenke selv.

# Dos cartas al director
~ el mérito = det man har fortjent · el consejo = styret (i et firma) · el puesto = stillingen, plassen · obligar = tvinge
**A favor**
Señor director: La cuota no regala nada. En mi empresa hacía veinte años que se hablaba de igualdad, y en el consejo había nueve hombres y una planta. Cuando la ley nos obligó, de repente aparecieron cuatro mujeres con más títulos que yo. ¿Dónde estaban antes? En el mismo edificio, dos pisos más abajo. Nadie las había buscado porque nadie tenía que hacerlo. Ojalá las cuotas no hicieran falta. Cuando todo el mundo mire bien, las quitamos.
*Ernesto Vidal, Zaragoza*

**En contra**
Señora directora: Soy ingeniera y dirijo un equipo de treinta personas. Me ha costado quince años llegar hasta aquí. Desde que hay cuotas, en cada reunión noto que alguien se pregunta si estoy por mi trabajo o por ser mujer. Antes nadie lo dudaba. El problema no está arriba, sino mucho antes: en los horarios, en las guarderías que cierran a las cuatro, en quién se queda en casa cuando el niño tiene fiebre. Arreglen eso y no tendrán que contar mujeres en ninguna parte.
*Marta Soler, Girona*

*Las personas de este texto son inventadas.*
V ¿Quién está en contra de las cuotas? | la ingeniera de Girona | el señor de Zaragoza | los dos | ninguno de los dos || Marta Soler er imot, Ernesto Vidal er for.
V «Nueve hombres y una planta.» ¿Qué quiere decir Ernesto? | Que no había ninguna mujer. | Que la oficina era muy bonita. | Que faltaba un hombre. | Que trabajaban con plantas. || Tørr humor: Planten er det eneste som skiller seg ut.
V ¿Qué le molesta a Marta? | que duden de sus méritos | que su equipo sea pequeño | que no haya otras ingenieras | que su empresa esté en Girona || <Alguien se pregunta si estoy por mi trabajo o por ser mujer.>
V ¿Qué solución propone Marta? | cambiar los horarios y las guarderías | poner más mujeres en los consejos | trabajar quince años más | cerrar antes las empresas || Hun mener at problemet begynner lenge før styrerommet.
F ¿En qué están de acuerdo los dos? | Hay un problema de igualdad. ; Lo ideal sería no necesitar cuotas. | Las cuotas son la mejor solución. ; El problema está solo en los consejos. || <Ojalá las cuotas no hicieran falta> og <no tendrán que contar mujeres> peker mot det samme målet. De er uenige om veien.
V ¿Qué tipo de argumento usan los dos? | su propia experiencia | estadísticas oficiales | citas de filósofos | resultados de un experimento || Begge forteller fra sin egen jobb. Det er levende, men det beviser ikke hvordan det er i alle firmaer.`);
const IGR = samtaler(`@ Hugo og Lucía er hjemme.
Hugo: Yo ya ayudé ayer con los platos.
Lucía: …
= No «ayudaste», Hugo: también son tus platos. | Ayer comimos pescado en la playa. | Sí, los platos me ayudan mucho. || Hun svarer på ordet <ayudar>: Oppvasken er like mye hans.
@ Camila forteller at en gutt i klassen danser ballett.
Compañera: ¿Ballet? ¿Y eso no es de chicas?
Camila: …
= Es de quien baila bien, y él baila mejor que yo. | El ballet empieza a las siete y media. | No, las chicas no están en casa. || Hun gjør fordommen til noe annet: Det handler om hvem som kan det.
@ Jonas er på intervju for en sommerjobb.
Jefe: ¿No te importa trabajar con tantas mujeres?
Jonas: …
= No, ¿por qué iba a importarme? | Sí, las mujeres importan fruta. | No, no tengo ninguna hermana. || <¿Por qué iba a importarme?> = Hvorfor skulle det gjøre noe? Høflig, men tydelig.
@ Thiago og moren diskuterer.
Mamá: Me parece bien que haya cuotas.
Thiago: …
= A mí me cuesta decidirme. ¿Qué pasa con los que se quedan afuera? | A mí también me parece que va a llover. ¿Tenés paraguas? | Yo no estoy afuera, estoy en mi pieza. || Det er lov å ikke ha bestemt seg. Han stiller et spørsmål for å forstå mer.
@ Amina spør tanten til Lucía om jobben hennes.
Amina: ¿Alguna vez te han tratado de forma distinta por ser mujer?
Tía: …
= Más de una vez. Al principio me callaba; ahora ya no. | Sí, soy una mujer de cincuenta años y vivo en Triana. | No lo sé, pregúntaselo a la mujer de la tienda. || <Callarse> = tie. Hun svarer på spørsmålet og viser at noe har endret seg.`);
ferd({ id: "es12-igualdad", kap: "Samfunn og aktuelle saker", navn: "Likestilling", ikon: "⚖️", om: "Hvem gjør hva hjemme og på jobb? Kjønn, rettigheter og mangfold, med argumenter fra flere sider.",
  forklar: () => [
    { t: "Ordet <igualdad> betyr både likhet og likestilling. Debatten handler om lover, om lønn og om hvem som husker tannlegetimen.", f: spalter([["por ley", "bla", ["el voto", "el permiso", "el matrimonio"]], ["en el trabajo", "oransje", ["el sueldo", "el cargo", "la cuota"]], ["en casa", "gronn", ["repartir", "cuidar", "la carga mental"]]]) },
    { t: "Noen årstall. I Spania fikk kvinner stemmerett i 1931. Under diktaturet (1939–1975) trengte en gift kvinne lenge mannens tillatelse for å åpne bankkonto eller ta jobb.", f: F.tidslinje([[1931, "Stemmerett i Spania"], [1961, "Paraguay, sist i Latin-Amerika"], [1978, "Lik rett i grunnloven"], [2005, "Ekteskap for alle i Spania"], [2025, "19 uker permisjon til hver"]]) },
    { t: "Når du vurderer noe andre gjør, får verbet etter <que> konjunktiv.", f: linjer([["Es justo", "que", ["compartan", "lilla", "konjunktiv"], "las tareas."], ["No me parece bien", "que", ["gane", "lilla", "konjunktiv"], "menos."], ["Es un hecho", "que", ["gana", "gronn", "vanlig form"], "menos."]]) },
    { t: "I en debatt er det nyttig å kunne uttrykke tvil, ikke bare ja og nei.", f: bokser([["<No lo tengo claro.>", "Jeg er ikke sikker.", "bla"], ["<Por un lado …, por otro …>", "På den ene siden … på den andre …", "gronn"], ["<Ojalá no hiciera falta.>", "Om det bare ikke var nødvendig.", "lilla"]]) }
  ],
  oppgave: grader([
    [IGO.par(4), IGO.b, forst(IGS, 0, 10), B.fyll(IGB), les(IGT)],
    [IGO.par(5), IGO.a, forst(IGS, 2, 16), B.fyll(IGB), IGV.bygg, replikk(IGR), les(IGT)],
    [IGD.par(4), av(IGS), av(IGS), B.velg(IGB), IGV.bygg, replikk(IGR), les(IGT)],
    [IGD.b, av(IGS), B.rett(IGB), B.bygg(IGB), IGV.skriv, replikk(IGR), les(IGT)],
    [IGD.a, av(IGS), B.rett(IGB), B.flere(IGB), IGV.skriv, IGV.skriv, les(IGT)]]) });

/* ==================== Samfunn: klima ====================
   Bogotá: vannrasjonering 11.4.2024–12.4.2025 i ni soner (Acueducto de Bogotá). Yasuní: 58,95 % ja 20.8.2023 (CNE, Ecuador). Mar Menor: Ley 19/2022. Costa Rica: 98,6 % fornybar strøm i 2025, under 90 % i 2024 på grunn av tørke (ICE).
   Breene i Peru: 59 % av arealet borte 1962–2024 (INAIGEM, 2026). Flommen i Valencia 29. oktober 2024: over 220 døde. */
const KLO = PAR(parbank(`el cambio climático = klimaendringene
la sequía = tørken
la inundación = flommen
la energía solar = solenergien
el petróleo = oljen
el glaciar = isbreen
la selva = regnskogen, jungelen
ahorrar agua = spare vann
el incendio = brannen
reciclar = gjenvinne
la ola de calor = hetebølgen
la contaminación = forurensningen
el embalse = vannmagasinet
la huella de carbono = klimaavtrykket
renovable = fornybar
el deshielo = smeltingen av isen
talar = hogge ned
el regadío = vanningen i jordbruket
el acuífero = grunnvannet, laget i bakken med vann
la especie = arten
el medio ambiente = miljøet
la corriente = strømmen
sostenible = bærekraftig
las emisiones = utslippene`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const KLD = PAR(parbank(`la sequía = mucho tiempo sin lluvia
la inundación = el agua cubre calles y casas
el incendio = un fuego grande que no se puede controlar
la ola de calor = varios días con temperaturas muy altas
el embalse = un lago artificial donde se guarda agua
renovable = una energía que no se acaba
el glaciar = una masa de hielo que se mueve muy despacio
talar = cortar árboles
el petróleo = un líquido negro que sale de la tierra y sirve para hacer gasolina
la especie = un tipo de animal o de planta
el desperdicio = lo que se tira aunque todavía sirve
la huella de carbono = los gases que produce tu forma de vivir`), { par: "<Relaciona cada palabra con su definición.>", a: "<¿Qué palabra es?>", b: "<¿Qué significa?>" }, "", "Er det et ord for vær, for energi eller for noe folk gjør?");
const KLB = bank(`Este verano [ha llovido|ha llovida|han llovido] muy poco. | Denne sommeren har det regnet svært lite. | vaer
En las montañas hay [menos|menor|pocos] nieve que antes. | I fjellene er det mindre snø enn før. | mengde
El río lleva tres meses [sin|no|ni] agua. | Elva har vært uten vann i tre måneder. | uten
Si [seguimos|seguiremos|sigamos] así, en 2050 no habrá glaciares aquí. | Hvis vi fortsetter slik, kommer det ikke til å være isbreer her i 2050. | ekte
Cada vez [hace|es|está] más calor en mayo. | Det blir stadig varmere i mai. | vaer
Cuando se [acabe|acaba|acabará] el petróleo, ¿de qué vivirá el pueblo? | Når oljen tar slutt, hva skal landsbyen leve av? | konj
Es urgente que [ahorremos|ahorramos|ahorrar] agua. | Det haster at vi sparer vann. | konj
Se [cortó|cortaba|corte] el agua durante veinticuatro horas. | Vannet ble stengt i tjuefire timer. | fortid
No basta con [reciclar|reciclando|reciclamos] las botellas. | Det er ikke nok å gjenvinne flaskene. | inf
Construyeron el embalse sin que nadie les [preguntara|preguntó|pregunta] a los vecinos. | De bygde demningen uten at noen spurte naboene. | konj
Si no [hubieran talado|talaron|habrían talado] el bosque, el agua no habría bajado con tanta fuerza. | Hvis de ikke hadde hogd ned skogen, ville ikke vannet ha kommet så kraftig. | tapt
El incendio fue [provocado|provocando|provoca] por una colilla. | Brannen ble forårsaket av en sigarettsneip. | passiv
Por mucho que [llueva|lloverá|llover] hoy, el embalse no se va a llenar. | Uansett hvor mye det regner i dag, blir ikke magasinet fullt. | konj
Dudo que los políticos [cumplan|cumplen|cumplirán] todo lo que prometen. | Jeg tviler på at politikerne holder alt de lover. | konj`, {
  vaer: "Vær uttrykkes med <hacer> (<hace calor>) eller et eget verb, alltid i tredje person entall: <llueve, ha llovido>.", mengde: "<Menos> + substantiv = mindre av noe. <Menor> betyr mindre i størrelse eller yngre.", uten: "<Sin> + substantiv = uten.", ekte: "En reell mulighet: <si> + presens, og så futurum. Aldri futurum rett etter <si>.",
  konj: "Konjunktiv: <cuando> om framtiden, <es urgente que>, <sin que>, <por mucho que> og <dudo que>.", fortid: "Et avgrenset tidsrom som er over (<durante veinticuatro horas>): <indefinido>.", inf: "Etter en preposisjon står infinitiv: <basta con reciclar>.", tapt: "For sent å endre: <si> + <hubiera> + partisipp, og så <habría> + partisipp.", passiv: "Passiv: <ser> + partisipp + <por>." });
const KLV = OV(obank(`Det har ikke regnet på tre måneder. | No ha llovido en tres meses. = Lleva tres meses sin llover. = Hace tres meses que no llueve. = No llueve desde hace tres meses. = No ha llovido desde hace tres meses. = No ha llovido durante tres meses. = Hace tres meses que no ha llovido. = Llevamos tres meses sin lluvia. | hay / lluvia || <Lleva tres meses sin llover> er den mest idiomatiske.
Det blir stadig varmere. | Cada vez hace más calor. = Hace cada vez más calor. = Hace más y más calor. | es / está || <Cada vez más> = stadig mer.
Vi må spare vann. | (Nosotros) tenemos que ahorrar agua. = Hay que ahorrar agua. = (Nosotros) debemos ahorrar agua. = (Nosotros) debemos ahorrar el agua. | que de / gastar || <Tener que> + infinitiv.
Mange lever av olje. | Mucha gente vive del petróleo. = Muchos viven del petróleo. = Muchas personas viven del petróleo. = Mucha gente vive de petróleo. | viven de la / por || <Vivir de> = leve av.
Skogen er viktig for alle. | El bosque es importante para todos. = La selva es importante para todos. = El bosque es importante para todo el mundo. | por / está || <Para todos> = for alle.
Hvis det ikke regner, blir det ikke vann. | Si no llueve, no habrá agua. = Si no llueve, no va a haber agua. = Si no llueve, no hay agua. = No habrá agua si no llueve. | lloverá / habrán || <Si> + presens, så futurum.
Jeg tviler på at det er nok. | (Yo) dudo que sea suficiente. = (Yo) dudo que baste. = (Yo) dudo (de) que sea suficiente. = (Yo) dudo que esto sea suficiente. = (Yo) dudo que eso sea suficiente. = (Yo) dudo que sea bastante. = (Yo) dudo que alcance. | es / esté || <Dudar que> gir konjunktiv.
Det er viktig at alle hjelper til. | Es importante que todos ayuden. = Es importante que todo el mundo ayude. = Es importante que ayuden todos. = Es importante que todos colaboren. | ayudan / está || <Es importante que> gir konjunktiv.`));
const KLS = spm(`v Hva gjør fenomenet <El Niño> i Colombia? | Det gir mindre regn enn vanlig. | Det gir snø på kysten. | Det stopper all vind. | Det senker havet. || I nordlige Sør-Amerika gir El Niño ofte tørke, mens kysten av Peru kan få kraftig regn. Det er et naturlig fenomen, men klimaendringene gjør virkningene verre.
K Trykk på landet som får nesten all strømmen sin fra fornybare kilder. | mellomamerika | CR || Costa Rica bruker elver, vulkansk varme, vind og sol: nesten 99 prosent i 2025. I det tørre året 2024 måtte landet brenne mer olje.
K Trykk på landet der folket i 2023 stemte for å la oljen i nasjonalparken Yasuní ligge. | soramerika | EC || Nesten 59 prosent sa ja. I provinsene der oljen hentes opp, sa flertallet nei.
v Hvilken elv har gitt navn til den største regnskogen i verden? | Amazonas | Orinoco | Paraná | Magdalena || <La Amazonia> ligger i ni land og områder, mest i Brasil, men også i Peru, Colombia, Bolivia, Ecuador og Venezuela.
s De fleste isbreene i tropene ligger i Peru. | V || Rundt to tredeler eller mer av dem. Arealet er mer enn halvert siden 1962.
v Hvorfor er smeltende isbreer et problem for byer i Andes? | Breene er et vannlager i den tørre tiden. | Isen hindrer flyene i å lande. | Turistene vil ikke lenger komme til byene. | Det blir for kaldt om natta. || Om breen forsvinner, kommer vannet bare når det regner.
v Hva er spesielt med lagunen Mar Menor i Murcia? | Den har rettigheter etter loven, som en person. | Den er den dypeste innsjøen i Europa. | Den er full av ferskvann fra Andes. | Den ble laget av romerne. || Loven fra 2022 kom etter at over 600 000 hadde skrevet under. Lagunen kan forsvares i retten.
v Hva er <la España vaciada>? | landsbygda som folk har flyttet fra | et område uten vann | parkene i Madrid | strendene om vinteren || Mange sol- og vindparker legges her, og det gir debatt: Hvem får strømmen, og hvem får utsikten?
V «Nos piden que no talemos, pero ellos ya talaron los suyos.» ¿A quién critica esta frase? | a los países ricos | a los animales de la selva | a los pueblos indígenas | a los bomberos || Mange land i sør peker på at Europa og USA har sluppet ut mest og hogd sin egen skog for lenge siden.
V ¿Qué acción reduce más la huella de una persona en un año? | no volar a otro continente | apagar la luz del baño | usar una pajita de papel | borrar correos viejos || <La pajita> = sugerøret. En lang flytur slipper ut mer enn mange små vaner sparer.
V ¿Cuál es una energía renovable? | la eólica | el carbón | el gas natural | el petróleo || <La energía eólica> = vindkraft.
F ¿Qué consecuencias tiene una sequía larga? | Los embalses se vacían. ; Hay más riesgo de incendios. | Los ríos se desbordan. ; Crecen los glaciares. || <Desbordarse> = gå over breddene. Det skjer ved flom.
C Ordena las energías. | renovable: el sol ; el viento ; el agua / no renovable: el carbón ; el petróleo ; el gas || Kull, olje og gass tar millioner av år å danne.
P Une el problema con una solución. | El agua se pierde en tuberías viejas. = repararlas / Tiramos mucha comida. = comprar menos y planificar / Hay demasiados coches en el centro. = mejorar el transporte público / La casa pierde calor. = cambiar las ventanas || Se etter ord som hører sammen: rør – reparere, mat – planlegge.
R ¿Cómo empieza una inundación? Ordena. | Llueve muchísimo en pocas horas. / El suelo seco no absorbe el agua. / El río sube muy deprisa. / El agua entra en las casas. / Los vecinos limpian el barro. || <El barro> = gjørma. I Valencia i oktober 2024 kom et helt års regn noen steder på en dag.
M Trykk på setningen som er en **følge**, ikke en årsak. | Talaron el bosque de la montaña. / Construyeron casas junto al río. / Doscientas familias se quedaron sin casa. / Nadie limpió los canales. | 2 || De tre andre forklarer hvorfor det gikk så galt.
G Una carta al ayuntamiento. | Les pido que [arreglen|arreglan|arreglar] la fuente de la plaza. Lleva dos meses [perdiendo|perder|perdida] agua, y no es lógico que nosotros [ahorremos|ahorramos|ahorrar] si ustedes no lo [hacen|hagan|hacer]. || <Les pido que> og <no es lógico que> gir konjunktiv. Etter <si> om noe reelt står vanlig presens.
S Las personas que menos contaminan son siempre las que menos sufren el cambio climático. | F || Ofte er det omvendt: Fattige land har sluppet ut lite, men rammes hardt.
V «Verde que se vende.» ¿Qué critica este titular sobre una marca de ropa? | que usa la ecología como publicidad | que vende ropa de color verde | que planta demasiados árboles | que la ropa es muy cara || Kalles <ecoimpostura> eller <greenwashing>: å virke grønnere enn man er.
V «Apagaré la calefacción cuando el vecino apague su piscina.» ¿Qué actitud muestra? | Espera a que empiecen los demás. | Quiere bañarse en la piscina. | No tiene calefacción en casa. | Está orgulloso de su vecino. || Alle venter på alle. Det er en av grunnene til at klimaproblemet er vanskelig å løse.`);
const KLT = tekster(`# Hoy nos toca sin agua
~ el cubo, el balde = bøtta · tocarle a uno = være ens tur · la ducha = dusjen · el páramo = høyfjellsmyr i Andes som samler vann
En abril de 2024 los embalses de Bogotá estaban casi vacíos, y la alcaldía dividió la ciudad en nueve zonas. Cada nueve días, más o menos, a la nuestra le tocaba quedarse veinticuatro horas sin agua. Duró un año entero.

La noche antes llenábamos todo: ollas, baldes, botellas y hasta el casco viejo de mi bicicleta, que resultó tener un agujero. Mi hermano Andrés descubrió que se puede duchar con cuatro litros. Mi mamá descubrió que antes gastaba ochenta.

En el colegio cerraban los baños del segundo piso. La profesora de Ciencias nos llevó a ver un páramo, allá arriba, a tres mil quinientos metros. Hay unas plantas grises, los frailejones, que atrapan la niebla y la convierten en agua. Crecen un centímetro al año. «Miren bien», nos dijo. «Esta es la llave de sus casas.»

El agua volvió del todo en abril de 2025. La primera semana la gente lavó los carros, feliz. Mi mamá todavía guarda un balde junto a la ducha.

*Camila, 17 años, Bogotá*
V ¿Con qué frecuencia se quedaban sin agua? | más o menos cada nueve días | todos los días | una vez al mes | solo los domingos || <Cada nueve días, más o menos.>
V ¿Cuánto tiempo duraron los cortes en la ciudad? | un año | nueve días | veinticuatro horas | dos años || Fra april 2024 til april 2025. Hvert kutt varte et døgn.
V ¿Qué hacía la familia la noche antes? | llenar recipientes de agua | ducharse todos | ir a la casa de un vecino | lavar el carro || <Ollas, baldes, botellas>: alt som kunne holde på vann.
V ¿Qué hacen los frailejones? | Recogen el agua de la niebla. | Dan una fruta gris. | Crecen muy deprisa. | Gastan mucha agua. || <Atrapan la niebla y la convierten en agua.>
V «Esta es la llave de sus casas.» ¿Qué quería decir la profesora? | El agua de casa empieza en el páramo. | Hay que cerrar la puerta con llave al salir. | Los alumnos habían perdido una llave. | Van a construir casas en el páramo. || <La llave> er både nøkkel og, i Colombia, vannkran. Hun leker med begge betydningene.
V ¿Qué muestra el final? | No todos aprendieron lo mismo de la sequía. | La madre no sabe que volvió el agua. | En Bogotá ya nadie gasta agua. | Los carros estaban muy limpios. || Noen vasker bilen med en gang, moren beholder bøtta.

# El mar que tiene derechos
~ la laguna = lagunen · la orilla = bredden, stranden · el abono = gjødselen · la firma = underskriften · el juez, la jueza = dommeren
Una mañana de octubre de 2019, la orilla del Mar Menor apareció llena de peces muertos. No venían de una tormenta ni de un barco. Se habían quedado sin oxígeno.

El Mar Menor es una laguna salada en Murcia, separada del Mediterráneo por una lengua de arena con hoteles. Alrededor hay uno de los campos más productivos de Europa. El abono de los cultivos llega al agua con la lluvia, las algas crecen sin control y la laguna se ahoga.

Una profesora de Derecho propuso entonces algo raro: si una empresa puede ser «persona» ante la ley, ¿por qué no un mar? Hacían falta medio millón de firmas. Se recogieron más de seiscientas mil, muchas en playas y mercados. Desde 2022 cualquier ciudadano puede ir al juez en nombre de la laguna.

No todo el mundo está contento. «Yo también quiero un mar limpio», dice un agricultor de la zona, «pero de mis lechugas comen familias aquí y en Noruega. Que me digan cómo hacerlo y quién lo paga». Algunos juristas dudan además de que una ley así cambie mucho. De momento, el mar ya tiene tutores.

*Lo del Mar Menor es real. Las palabras del agricultor están inventadas para el texto.*
V ¿Por qué murieron los peces? | por falta de oxígeno | por una tormenta | por un barco | por el frío || <Se habían quedado sin oxígeno.>
V ¿De dónde viene la contaminación, según el texto? | sobre todo de los cultivos | de los barcos de pesca | de las lluvias ácidas | de una central nuclear || Gjødsla renner ut i vannet når det regner, og algene vokser.
V ¿Qué idea tuvo la profesora? | que la laguna fuera «persona» ante la ley | que se cerraran todos los hoteles | que se vendiera la laguna | que los peces fueran a otro mar || Et firma kan eie ting og gå til retten. Hvorfor ikke en lagune?
S Recogieron justo las firmas que necesitaban. | F || De trengte 500 000 og fikk over 600 000.
V ¿Qué pide el agricultor? | instrucciones claras y ayuda con los gastos | que se cierren todos los cultivos de la zona | vender sus lechugas más caras | que cambien la ley de las playas || <Que me digan cómo hacerlo y quién lo paga.>
V ¿Cómo termina el artículo? | con una duda sobre los resultados | con una gran victoria del mar | con un insulto a los agricultores | con la muerte de la laguna || Juristene tviler, og <de momento> viser at historien ikke er ferdig.

# Petróleo bajo la selva
~ la consulta popular = folkeavstemningen · el pozo = brønnen · el bloque = feltet · el ingreso = inntekten · waorani = et urfolk i Ecuador
El 20 de agosto de 2023 los ecuatorianos votaron sobre algo que la mayoría nunca ha visto: el petróleo de un rincón del parque Yasuní, uno de los lugares con más especies del planeta. La pregunta era si había que dejarlo bajo tierra para siempre. El sí ganó con casi el cincuenta y nueve por ciento.

**Una maestra waorani:** «Crecí oyendo pájaros y generadores. Cuando un pozo se rompe, no viene el que votó en la ciudad: venimos nosotros, con las manos. Para mí el sí llegó tarde, pero llegó».

**Un trabajador del petróleo:** «En mi provincia ganó el no, y nadie lo cuenta. Mi hija nació en un hospital que se pagó con petróleo. Me hablan del planeta. Muy bien. ¿Y el lunes, dónde trabajo?».

**Una economista de Quito:** «El país pierde cientos de millones de dólares al año. Eso son escuelas. Pero también es verdad que llevamos cincuenta años sacando petróleo y que esas provincias siguen siendo de las más pobres. Algo no salió bien».

El tribunal dio un año para cerrar los pozos. Se cerraron algunos. El resto, dijo el gobierno, necesitaría más tiempo.

*Las personas de este texto son inventadas.*
V ¿Sobre qué votaron los ecuatorianos? | dejar el petróleo bajo tierra o no | construir un hospital o no | cambiar de presidente | abrir el parque a los turistas || <Si había que dejarlo bajo tierra para siempre.>
V ¿Cuál fue el resultado? | Ganó el sí con casi el 59 %. | Ganó el no con el 59 %. | Hubo un empate. | Nadie fue a votar. || <El sí ganó con casi el cincuenta y nueve por ciento.>
V ¿Qué le preocupa al trabajador? | quedarse sin empleo | que su hija vaya a la escuela | que haya muchos pájaros | que el parque esté lejos || <¿Y el lunes, dónde trabajo?>
V ¿Qué dice la maestra sobre los accidentes? | Los que viven allí limpian el desastre. | Nunca ha habido ninguno en la zona. | La gente de la ciudad viene a ayudar. | Los pozos no se pueden romper. || <Venimos nosotros, con las manos.>
V ¿Qué piensa la economista? | Ve razones en los dos lados. | Está totalmente a favor del petróleo. | Cree que el petróleo no da dinero. | Piensa que hay que votar otra vez. || Hun nevner pengene som går tapt, og at oljen likevel ikke har gjort provinsene rike.
V ¿Qué nos dice el último párrafo? | Cumplir la decisión fue más lento que votar. | Todos los pozos se cerraron en un año. | El tribunal canceló la votación. | El gobierno abrió pozos nuevos. || Retten ga ett år, men bare noen av brønnene ble stengt i tide.

# Pepinos en enero
~ el invernadero = drivhuset · el pepino = agurken · el plástico = plasten · la cosecha = avlingen · el pozo = brønnen
**¿Qué se ve desde el avión cuando se llega a Almería?**
Un mar blanco. La gente piensa que es nieve. Son más de treinta mil hectáreas de plástico. Debajo estamos nosotros.

**¿Qué cultiva usted?**
Pepinos y pimientos. Si usted come un pepino en enero en Oslo, hay bastantes posibilidades de que yo lo haya conocido personalmente.

**Dicen que gastan demasiada agua.**
Gastamos menos por kilo que mi abuelo, gota a gota y con ordenador. Pero somos muchos, y los pozos bajan cada año. Las dos cosas son verdad.

**¿Y las condiciones de los trabajadores?**
Hay de todo. Yo pago lo que dice el convenio. Otros no, y es una vergüenza. Hay gente que vive en chabolas a cinco kilómetros de aquí. Cuando el supermercado baja el precio diez céntimos, alguien los pone, y nunca es el supermercado.

**¿Qué les diría a los clientes del norte?**
Que pregunten. Y que de vez en cuando, en enero, coman una zanahoria.

*Las personas de este texto son inventadas.*
V ¿Qué es el «mar blanco»? | los plásticos de los invernaderos | la nieve de la sierra | la sal de la costa | las nubes vistas desde el avión || <Son más de treinta mil hectáreas de plástico.>
V ¿Qué cultiva el entrevistado? | pepinos y pimientos | zanahorias | naranjas | fresas || Gulroten nevner han bare som et råd til oss.
V ¿Qué dice sobre el agua? | Usan menos por kilo, pero el total es un problema. | No hay ningún problema con el agua en Almería. | Su abuelo usaba mucha menos agua que él. | Ya no necesitan los pozos. || <Las dos cosas son verdad.>
V ¿Quién paga cuando baja el precio en la tienda, según él? | el agricultor o los trabajadores | el supermercado | el cliente del norte | el avión || <Alguien los pone, y nunca es el supermercado.> <Poner> betyr her å betale.
V ¿Por qué recomienda una zanahoria en enero? | Es una verdura de invierno en el norte. | Porque son más blancas que los pepinos. | Él también vende zanahorias. | Porque los pepinos son malos para la salud. || Gulrøtter kan dyrkes og lagres her. Han ber oss spise litt etter årstiden.
S El agricultor dice que todos pagan bien a sus trabajadores. | F || <Otros no, y es una vergüenza.>

# El guardián del hielo
~ el nevado = snøfjellet · la acequia = vanningskanalen · el pastor = gjeteren · sembrar = så · la altura = høyden
Don Teófilo tiene setenta y cuatro años y una costumbre: todas las mañanas sale al patio y mira el nevado. «Antes la nieve llegaba hasta esa roca oscura», dice, y señala con el sombrero. La roca está ahora en mitad de una pared gris.

En este valle del norte del Perú el hielo ha sido siempre el banco del pueblo. En los meses secos, cuando no cae una gota entre mayo y septiembre, el agua del glaciar baja por la acequia y llega a las papas. El deshielo ha traído una paradoja: durante unos años hubo más agua que nunca. «Estábamos contentos», recuerda. «Nadie se pone triste cuando le sobra agua.»

Ahora hay menos. Los jóvenes han probado de todo. Su nieta, que estudió ingeniería en Huaraz, ha vuelto para construir pequeñas lagunas que guardan la lluvia, igual que hacían los antiguos antes de los incas. Algunos vecinos siembran más arriba, donde antes hacía demasiado frío.

Le pregunto si cree que el hielo volverá. Me mira como se mira a un niño. «No, señorita. Pero alguien tiene que saludarlo hasta que se vaya.»

*Las personas de este texto son inventadas.*
V ¿Qué hace don Teófilo todas las mañanas? | mirar la montaña | subir al glaciar | regar las papas | ir a Huaraz || <Sale al patio y mira el nevado.>
V ¿Por qué el hielo es «el banco del pueblo»? | Porque guarda agua para los meses secos. | Porque los turistas pagan por verlo. | Porque allí esconden el dinero. | Porque la gente se sienta encima. || Breen sparer vannet og gir det tilbake når det trengs.
V ¿Cuál es la paradoja? | Al principio el deshielo dio más agua. | El glaciar creció con el calor. | La lluvia cayó solo en los meses secos. | Los jóvenes no querían agua. || Når isen smelter fort, blir det mye vann en stund. Etterpå blir det for lite.
V ¿Qué hace la nieta? | recupera una técnica antigua | estudia en Huaraz todavía | siembra papas en la roca | ha abandonado el pueblo || Små dammer som tar vare på regnet, slik folk gjorde før inkaene.
S Ahora se puede cultivar a más altura que antes. | V || <Algunos vecinos siembran más arriba, donde antes hacía demasiado frío.>
V ¿Qué tono tiene la última frase? | de despedida tranquila | de esperanza en la nieve nueva | de rabia contra la periodista | de alegría por el calor || Han vet at breen forsvinner, og følger den til døra, som en gammel venn.`);
const KLR = samtaler(`@ Camila og Andrés forbereder en presentasjon.
Andrés: Pongamos que la culpa es de todos y ya.
Camila: …
= ¿De todos por igual? Yo matizaría eso con datos. | Sí, pongamos la mesa, que ya vienen. | La culpa fue del árbitro en el minuto ochenta. || <Matizar> = nyansere. Ikke alle slipper ut like mye.
@ Jonas snakker med Lucía på video.
Lucía: Aquí llevamos cuarenta días a más de treinta y cinco grados.
Jonas: …
= ¡Madre mía! ¿Y cómo dormís? | Yo también llevo treinta y cinco años. | Qué suerte, aquí estudiamos hasta junio. || Et spørsmål som viser at man har hørt etter. <¡Madre mía!> er et vanlig utrop.
@ På møte i landsbyen om vindmøller.
Alcalde: Los molinos traerán dinero para la escuela.
Vecina: …
= ¿Cuánto dinero, y durante cuántos años? | Los molinos de Don Quijote son muy bonitos. | Mi hijo no quiere ir hoy a la escuela. || Hun er ikke nødvendigvis imot, men vil ha det konkret.
@ Amina diskuterer med onkelen til en venn.
Señor: Noruega vende petróleo y nos da lecciones a los demás.
Amina: …
= Es una crítica justa. Aquí también lo discutimos mucho. | No, en Noruega no se dan clases los sábados. | El petróleo está en la cocina, al lado del aceite. || Hun godtar poenget i stedet for å forsvare seg, og åpner for videre samtale.
@ Thiago er på butikken med faren.
Papá: ¿Para qué traés esa bolsa vieja?
Thiago: …
= Para no comprar otra. Todavía sirve. | La bolsa de Buenos Aires abre a las once. | Porque soy viejo, papá. || <Servir> = duge, kunne brukes.`);
const BKL = [bildeopp("es-bosque", `1-2 X arbol | Un guacamayo se ha posado en una de sus ramas. | En ara har satt seg på en av greinene. || Treet: <el árbol>. <La rama> = greina.
1-3 X canoa | Dos personas viajan en ella y una rema. | To personer reiser i den, og én av dem ror. || Kanoen: <la canoa>.
2-4 X casa | Tiene el suelo alto por si sube el agua. | Den har høyt gulv i tilfelle vannet stiger. || Huset: <la casa>. Det står på påler.
2-4 X tala | Donde antes había árboles, ahora solo quedan troncos. | Der det før sto trær, er det nå bare stammer igjen. || Hogsten: <la tala>.
3-5 X rio | Sirve de carretera, de despensa y de lavadora. | Den er vei, matbod og vaskemaskin på én gang. || Elva: <el río>. <Servir de> = gjøre nytte som.
4-5 X tala | Si nadie la detiene, llegará hasta la orilla. | Hvis ingen stanser den, når den helt ned til elvebredden. || Hogsten: <la tala>.
1-3 S Hay una máquina en una zona sin árboles. | V || Gravemaskinen står i bakgrunnen, mellom stubbene: <una excavadora>.
2-4 S La canoa tiene motor. | F || De ror med en åre: <un remo>.
3-5 S La zona talada está más cerca que la casa. | F || Den ligger i bakgrunnen: <al fondo>.
1-3 G De reiser med kano. | Viajan [en|con|por] canoa. || Framkomstmiddel: <en>. <En tren, en barco, en canoa>.
2-4 G Trærne er blitt hogd. | Los árboles han sido [talados|talado|taladas]. || Etter <ser> retter partisippet seg etter <los árboles>.
3-5 G Hogsten må stanses før skogen forsvinner. | Hay que parar la tala antes de que [desaparezca|desaparece|desaparecerá] el bosque. || <Antes de que> gir alltid konjunktiv.
3-5 O Huset står ved siden av elva. | La casa está [al lado del/junto al] río. = [Al lado del/Junto al] río está la casa. | es/de || <De> + <el> blir <del>.
4-5 O Mange familier lever av elva. | Muchas familias viven del río. | desde/muchos || <Vivir de> = leve av.
4-5 O Hvis de fortsetter å hogge, forsvinner skogen. | Si [siguen/continúan] talando, [desaparecerá el bosque/el bosque desaparecerá/va a desaparecer el bosque/el bosque va a desaparecer/desaparece el bosque/el bosque desaparece]. = [Desaparecerá el bosque/El bosque desaparecerá/El bosque va a desaparecer] si [siguen/continúan] talando. | sigan/talar || <Seguir> + <-ando>. Etter <si> om framtiden står <presente>, aldri konjunktiv.`), bildeopp("es-manifestacion", `1-2 X altavoz | Con esto, una sola voz se oye desde muy lejos. | Med denne høres én enkelt stemme langt unna. || Megafonen: <el megáfono>.
1-3 X pancarta | La llevan entre varios y tiene un mensaje escrito. | Flere bærer det sammen, og det står et budskap på det. || Banneret: <la pancarta>.
2-4 X calle | Hoy está cortada: los coches tienen que dar un rodeo. | I dag er den stengt: Bilene må ta en omvei. || Gata: <la calle>.
2-4 X gente | Ha venido de todos los barrios y no piensa callarse. | De har kommet fra alle bydelene og har ikke tenkt å tie. || Folk: <la gente>. Ordet er entall på spansk, derfor <ha venido>.
4-5 X pancarta | Resume la reivindicación en tres palabras. | Det sammenfatter kravet i tre ord. || Banneret: <la pancarta>, med <AGUA PARA TODOS>.
1-3 S La manifestación es dentro de un edificio. | F || De går i gata, mellom husene: <en la calle>.
2-4 S En los carteles pequeños hay dibujos, no palabras. | V || Dråpe, hånd, kran, jordklode og blad. Bare banneret har tekst.
3-5 S La persona del megáfono sujeta también la pancarta. | F || Hun eller han går ved siden av. <Sujetar> = holde fast.
1-3 G Folk demonstrerer i gata. | La gente [se manifiesta|se manifiestan|manifestarse] en la calle. || <La gente> er entall: <se manifiesta>.
2-4 G De demonstrerer for retten til vann. | Se manifiestan [por|desde|hasta] el derecho al agua. || Det man kjemper for: <por>.
3-5 G De krever at kommunen reparerer rørene. | Exigen que el Ayuntamiento [arregle|arregla|arreglará] las tuberías. || <Exigir que> gir konjunktiv.
3-5 O Uten vann er det ikke noe liv. | Sin agua no hay vida. = No hay vida sin agua. | está || Om noe finnes eller ikke: <hay>.
4-5 O På banneret står det at vannet er for alle. | En la pancarta [pone/dice/se lee/está escrito] que el agua es para todos. = La pancarta dice que el agua es para todos. | está/por || «Det står» heter <pone> i Spania og <dice> overalt.
4-5 O De krever at alle skal ha vann. | (Ellos) [exigen/piden/reclaman/demandan] que [todos tengan/todo el mundo tenga/todas las personas tengan] agua. = (Ellos) [exigen/piden/reclaman/demandan] que [tengan agua todos/haya agua para todos]. | tienen || Krav gir konjunktiv: <tengan>.`)];
ferd({ id: "es12-clima", kap: "Samfunn og aktuelle saker", navn: "Klima og natur", ikon: "🌎", om: "Vann, regnskog, energi og isbreer som blir borte. Hvem bestemmer, og hvem betaler?",
  forklar: () => [
    { t: "Klima er ikke det samme overalt. I Spania handler det om tørke og varme, i Andes om is, i Amazonas om skog og olje.", f: spalter([["España", "oransje", ["la sequía", "el incendio", "la ola de calor"]], ["los Andes", "bla", ["el glaciar", "el deshielo", "la acequia"]], ["la Amazonia", "gronn", ["la selva", "talar", "el petróleo"]]]) },
    { t: "Et eksempel: Vannet i fjellene over Bogotá. Når det regner lite, stenges kranene i byen.", f: F.flyt(["Lite regn (El Niño)", "Myrene i fjellet tørker", "Magasinene tømmes", "Vannet stenges etter tur"]) },
    { t: "I regnskogen er elva vei, kjøkken og skole på samme tid. Legg merke til røyken og stubbene i bakgrunnen. Når skogen hogges, fordamper det mindre vann, og da regner det mindre også langt unna.", f: F.bilde("es-bosque", { navn: true }) },
    { t: "Du trenger å kunne si hva som er årsak og følge.", f: bokser([["<porque llueve menos> · <debido a la sequía>", "fordi det regner mindre · på grunn av tørken", "bla"], ["<por eso> · <así que> · <como consecuencia>", "derfor · så · som følge av det", "oransje"], ["<sin embargo>", "likevel", "lilla"]]) },
    { t: "Krav og tvil gir konjunktiv: <Es urgente que ahorremos agua. Dudo que sea suficiente.>", f: linjer([["Es urgente", "que", ["ahorremos", "lilla", "krav"]], ["Dudo", "que", ["cumplan", "lilla", "tvil"]], ["Sé", "que", ["cumplen", "gronn", "sikkert"]]]) },
    { t: "Et krav kan være kort. <Agua para todos> har ikke noe verb, og alle forstår det likevel. Skal du skrive det helt ut, trenger du konjunktiv: <Exigimos que haya agua para todos.> Demonstrasjonen er oppdiktet.", f: F.bilde("es-manifestacion", { navn: true }) },
    { t: "Og når det er for sent: <Si no hubieran talado el bosque, el agua no habría llegado al pueblo.> Hvis de ikke hadde hogd skogen, ville ikke vannet ha nådd landsbyen." }
  ],
  oppgave: medBilde(BKL, grader([
    [KLO.par(4), KLO.b, forst(KLS, 0, 9), B.fyll(KLB), les(KLT)],
    [KLO.par(5), KLO.a, forst(KLS, 2, 16), B.fyll(KLB), KLV.bygg, replikk(KLR), les(KLT)],
    [KLD.par(4), av(KLS), av(KLS), B.velg(KLB), KLV.bygg, replikk(KLR), les(KLT)],
    [KLD.b, av(KLS), B.rett(KLB), B.bygg(KLB), KLV.skriv, replikk(KLR), les(KLT)],
    [KLD.a, av(KLS), B.rett(KLB), B.flere(KLB), KLV.skriv, KLV.skriv, les(KLT)]])) });

/* ==================== Samfunn: arbeidsliv ====================
   Arbeidsledighet i Spania: 25,4 % av dem mellom 16 og 24 år i 3. kvartal 2025 (INE, EPA). Minstelønn 2026: 1221 euro i måneden, 14 ganger i året (BOE). Uformelt arbeid i Latin-Amerika: 47 % i 2025 (OIT).
   Ley Rider: Real Decreto-ley 9/2021. */
const TRO = PAR(parbank(`el empleo = jobben, arbeidet
el paro = arbeidsledigheten || Spania. I Latin-Amerika: <el desempleo>.
el currículum = CV-en
la entrevista = intervjuet
la empresa = firmaet
el contrato = kontrakten
el horario = arbeidstiden
las prácticas = praksisplassen
la experiencia = erfaringen
el jefe, la jefa = sjefen
el compañero de trabajo = kollegaen
el turno de noche = nattskiftet
ganarse la vida = tjene til livets opphold
despedir = si opp, gi sparken
el anuncio = annonsen
la solicitud = søknaden
el salario mínimo = minstelønna
la vacante = den ledige stillingen
el sindicato = fagforeningen
la huelga = streiken
trabajar en negro = jobbe svart
la nómina = lønnsslippen
el autónomo = den selvstendig næringsdrivende
estar disponible = være tilgjengelig`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const TRD = PAR(parbank(`el currículum = la hoja donde cuentas tus estudios y trabajos
el contrato = el papel que firman la empresa y el trabajador
las prácticas = un periodo para aprender dentro de una empresa
la vacante = un puesto que está libre
la huelga = parar el trabajo para protestar
el sindicato = la organización que defiende a los trabajadores
el salario mínimo = lo menos que te pueden pagar por ley
la nómina = el papel que explica lo que cobras cada mes
el autónomo = alguien que trabaja por su cuenta, sin jefe
trabajar en negro = trabajar sin contrato y sin pagar impuestos
despedir = decirle a alguien que ya no puede seguir en la empresa
la jubilación = dejar de trabajar por la edad`), { par: "<Relaciona cada palabra con su definición.>", a: "<¿Qué palabra es?>", b: "<¿Qué significa?>" }, "", "Handler definisjonen om en person, et papir eller en handling?");
const TRB = bank(`El verano pasado [trabajé|trabajaba|trabaje] en una heladería. | I fjor sommer jobbet jeg i en iskrembar. | fortid
Mi madre [es|está|hay] bombera. | Moren min er brannkvinne. | yrke
Mi tío [está|es|ha] en paro desde enero. | Onkelen min har vært arbeidsledig siden januar. | tilstand
Me pagan diez euros [la|el|en] hora. | De betaler meg ti euro timen. | pris | | por / a la
Le [escribo|escribe|escriba] para solicitar el puesto de camarera. | Jeg skriver til Dem for å søke på stillingen som servitør. | formell
Buscamos a alguien que [sepa|sabe|sabrá] hablar inglés. | Vi søker en som kan snakke engelsk. | konj
Necesitan una persona que [tenga|tiene|tendrá] carné de conducir. | De trenger en som har førerkort. | konj
Me [gustaría|gustarían|gustara] trabajar al aire libre. | Jeg kunne tenke meg å jobbe ute. | hoflig
Llevo dos años [cuidando|cuidar|cuidado] niños. | Jeg har passet barn i to år. | llevar
Espero que me [llamen|llaman|llamar] esta semana. | Jeg håper de ringer meg denne uka. | konj
Me dijeron que me [llamarían|llamaran|llamen] el lunes. | De sa at de skulle ringe meg på mandag. | sagt
Cuando [acabe|acabo|acabaré] el instituto, buscaré prácticas. | Når jeg er ferdig på videregående, skal jeg finne en praksisplass. | konj
Si me [ofrecieran|ofrecerían|ofrezcan] un contrato, me quedaría. | Hvis de tilbød meg en kontrakt, ville jeg bli. | tenkt
Lo despidieron sin que nadie le [explicara|explicó|explicaba] por qué. | De sa ham opp uten at noen forklarte ham hvorfor. | konj
De haber sabido el horario, no [habría aceptado|aceptaba|aceptaré] el trabajo. | Hadde jeg visst arbeidstiden, ville jeg ikke ha tatt jobben. | tapt | | hubiera aceptado / hubiese aceptado`, {
  fortid: "En avsluttet periode (<el verano pasado>): <indefinido>.", yrke: "Yrke: <ser>, og uten artikkel.", tilstand: "<Estar en paro> = være arbeidsledig. En situasjon, ikke en egenskap.", pris: "Pris per enhet: bestemt artikkel, <diez euros la hora>.", formell: "Jeg-form: <escribo>. <Le> er «til Dem».",
  konj: "Konjunktiv: om en man leter etter og ikke kjenner (<alguien que sepa>), etter <espero que>, etter <cuando> om framtiden og etter <sin que>.", hoflig: "<Condicional> er høfligere enn presens. <Gustaría> følger det man liker: <trabajar>, altså entall.", llevar: "<Llevar> + tid + <gerundio>.", sagt: "Framtid sett fra fortiden: <condicional>.", tenkt: "Tenkt situasjon: <si> + <imperfecto de subjuntivo>.", tapt: "<De haber sabido> = <si hubiera sabido>. Så kommer <habría> + partisipp." });
const TRV = OV(obank(`Jeg leter etter sommerjobb. | (Yo) busco trabajo de verano. = (Yo) busco un trabajo de verano. = (Yo) estoy buscando trabajo de verano. = (Yo) estoy buscando un trabajo de verano. = (Yo) busco (un) trabajo para el verano. = (Yo) estoy buscando (un) trabajo para el verano. = (Yo) busco (un) empleo de verano. | por / miro || <Buscar> tar ikke preposisjon.
Jeg har jobbet som servitør. | (Yo) he trabajado de [camarero/camarera/mesero/mesera]. = (Yo) he trabajado como [camarero/camarera/mesero/mesera]. = (Yo) trabajé [de/como] [camarero/camarera]. | un / para || <Trabajar de> eller <como> + yrke, uten artikkel.
Hun har vært arbeidsledig i ett år. | (Ella) lleva un año en paro. = (Ella) lleva un año sin trabajo. = (Ella) lleva un año desempleada. = (Ella) está en paro desde hace un año. = (Ella) ha estado un año en paro. = Hace un año que (ella) está en paro. = (Ella) ha estado en paro (durante) un año. | por / es || <Lleva un año en paro.>
Når kan De begynne? | ¿Cuándo puede empezar (usted)? = ¿Cuándo puede (usted) empezar? = ¿Cuándo puede comenzar? = ¿Cuándo podría empezar? = ¿Cuándo podría (usted) empezar? | puedes / empieza || <Usted> får verbet i tredje person: <puede>.
Jeg kunne tenke meg å jobbe her. | Me gustaría trabajar aquí. = (A mí) me gustaría trabajar aquí. = Quisiera trabajar aquí. | gusta / para || <Me gustaría> + infinitiv.
Vi søker en som snakker norsk. | (Nosotros) buscamos a alguien que hable noruego. = (Nosotros) buscamos a una persona que hable noruego. = (Nosotros) buscamos una persona que hable noruego. = Se busca a alguien que hable noruego. | habla / por || Vi vet ikke hvem det er ennå: konjunktiv, <hable>.
Jeg sender CV-en min. | (Yo) envío mi currículum. = (Yo) mando mi currículum. = (Yo) le envío mi currículum. = Les envío mi currículum. = Le mando mi currículum. = Adjunto mi currículum. = Te envío mi currículum. = Te mando mi currículum. = Les mando mi currículum. | escribo / a || <Enviar> og <mandar> betyr å sende. <Adjunto> = jeg legger ved.
Jeg håper at de ringer. | (Yo) espero que [llamen/me llamen]. = Ojalá [llamen/me llamen]. | llaman / de || <Esperar que> gir konjunktiv.
Hvis jeg hadde mer erfaring, ville jeg fått jobben. | Si tuviera más experiencia, me darían el trabajo. = Si tuviera más experiencia, me darían el puesto. = Si tuviera más experiencia, conseguiría el trabajo. = Si tuviera más experiencia, obtendría el trabajo. = Si tuviese más experiencia, [me darían/conseguiría/obtendría] el trabajo. = Si tuviera más experiencia, [conseguiría/obtendría] el puesto. = Si hubiera tenido más experiencia, me habrían dado el trabajo. = Si hubiera tenido más experiencia, habría conseguido el trabajo. = Si hubiera tenido más experiencia, habría conseguido el puesto. = Si hubiera tenido más experiencia, me habrían dado el puesto. | tendría / darán || <Si> + <tuviera>, så <condicional>.`));
const TRS = spm(`v Hva betyr <estar en paro>? | være arbeidsledig | ha ferie | stå i kø | være i streik || I Latin-Amerika sier man <estar desempleado> eller <sin trabajo>. I flere land der er <un paro> en streik.
v Omtrent hvor mange av de unge i Spania som ville ha jobb, var uten i 2025? | én av fire | én av tjue | tre av fire | én av femti || 25,4 prosent av dem mellom 16 og 24 år (INE, tredje kvartal 2025). I 2013 var det over halvparten.
v Hva er <el trabajo informal>? | arbeid uten kontrakt og rettigheter | arbeid i shorts | arbeid uten lønn for familien | arbeid hjemmefra || Nesten halvparten av dem som arbeider i Latin-Amerika, gjør det slik (ILO, 2025). Da har man ingen sykelønn eller pensjon.
v Lønna i Spania oppgis ofte «i fjorten <pagas>». Hva betyr det? | Man får ekstra lønn sommer og jul. | Man får lønn hver fjortende dag. | Man jobber fjorten timer. | Lønna er fjorten euro timen. || <Las pagas extra> kommer i juni eller juli og i desember.
v Hva er <la sobremesa> i en arbeidslunsj? | praten ved bordet etter maten | desserten sjefen betaler | bordplassen til den nye | beskjeden på skrivebordet || I Spania varer lunsjen ofte lenger enn på norske arbeidsplasser, og mye avgjøres etter kaffen.
V ¿Cómo empieza una carta formal a una persona que no conoces? | Estimada señora Gil: | ¡Hola, guapa! | Querida Gil, | Buenas, ¿qué tal? || <Estimado/Estimada> + tittel, og kolon etterpå.
V ¿Cómo termina una carta formal? | Atentamente, | Un besote, | Nos vemos, | Chao, || <Atentamente> eller <Un cordial saludo> = vennlig hilsen.
V ¿Qué dirección de correo queda mejor en un currículum? | jonas.berg@… | reydelafiesta@… | jonasito2009xx@… | nomellames@… || Et nøytralt navn. Arbeidsgiveren ser adressen før resten.
V «¿Cuál es su mayor defecto?» ¿Qué respuesta es la mejor? | Me cuesta delegar, pero estoy aprendiendo. | No tengo ninguno, pregunte a mi madre. | Llego tarde casi todos los días. | No me gusta responder a eso. || Ærlig, men med vilje til å bli bedre. <Delegar> = la andre ta oppgaver.
V «Se ofrece contrato indefinido.» ¿Qué ofrecen? | un contrato sin fecha de fin | un contrato para el verano | un contrato sin sueldo fijo | un contrato que no se entiende || <Indefinido> = fast. Det motsatte er <temporal>.
F ¿Qué va en un currículum? | los estudios ; los idiomas | las notas del jardín de infancia ; el nombre de tu novio || Utdanning, språk, erfaring og kontaktinformasjon.
C Clasifica estas cualidades para un trabajo de cara al público. | ayuda: ser paciente ; ser puntual ; sonreír / no ayuda: ser grosero ; ser impuntual ; mirar el móvil || <De cara al público> = i kontakt med kunder. <Grosero> = uhøflig.
P Relaciona la pregunta con la respuesta. | ¿Por qué quiere trabajar aquí? = Porque me interesa el turismo. / ¿Qué experiencia tiene? = He cuidado niños dos veranos. / ¿Cuándo podría empezar? = El 20 de junio, al acabar las clases. / ¿Tiene alguna pregunta? = Sí, ¿cómo son los turnos? || Se på spørreordet: hvorfor, hvilken, når.
R Ordena los pasos. | Ve un anuncio que le interesa. / Manda el currículum y una carta. / La llaman para una entrevista. / Hace la entrevista. / Firma el contrato. || <Firmar> = undertegne. Det kommer alltid til slutt.
M Trykk på setningen som er for **uformell** i en søknad. | Estimado señor Ruiz: / Le escribo para solicitar el puesto de recepcionista. / Mola un montón vuestro hotel. / Adjunto mi currículum. | 2 || <Mola un montón> = er råkult. Det sier man til venner.
G Una carta de presentación. | Me [dirijo|dirige|dirijas] a ustedes para solicitar el puesto de monitora. Aunque no [tengo|tendría|tuve] mucha experiencia, he cuidado a mis primos desde que [cumplí|cumpla|cumpliría] trece años. Espero que [tengan|tienen|tendrán] en cuenta mi solicitud. || <Dirigirse a> = henvende seg til. <Tener en cuenta> = ta hensyn til, vurdere.
S En una entrevista formal en España se suele tratar de usted, sobre todo si el jefe lo hace. | V || I unge firmaer sier mange <tú>. Begynn med <usted>, og følg den andre.
V «Me echaron.» ¿Qué le pasó? | Perdió el trabajo. | Lo invitaron a una fiesta. | Se cayó en la oficina. | Le subieron el sueldo. || <Echar> = kaste ut. Dagligdags for <despedir>.
V «Piden tres años de experiencia para un primer empleo.» ¿Cuál es el problema? | Es imposible cumplirlo. | El sueldo es demasiado alto. | El trabajo dura tres años. | La empresa no existe. || En første jobb kan ikke kreve erfaring. Mange unge kjenner seg igjen.
V ¿Qué significa «estar quemado en el trabajo»? | estar agotado y sin ganas | tener fiebre | trabajar en una cocina | tomar demasiado el sol || Et bilde: utbrent, som en fyrstikk.`);
const TRT = tekster(`# Tres anuncios
~ imprescindible = helt nødvendig · se valorará = teller positivt · el socorrista = badevakten · librar = ha fri · la propina = tipsen
**1. Hostal en el centro de Sevilla**
Buscamos recepcionista para julio y agosto. Imprescindible inglés; se valorará otro idioma. Turnos de mañana y de tarde, dos días libres por semana. Salario según convenio. Alojamiento posible. Ofrecemos buen ambiente y aire acondicionado, que en Sevilla no es poca cosa.

**2. Heladería La Polar**
¿Tienes entre 16 y 20 años? ¿Te gusta la gente? ¿Te gusta el helado? Con dos respuestas afirmativas nos basta. Fines de semana de mayo a septiembre, de 17:00 a 23:00. No hace falta experiencia: te enseñamos. Contrato desde el primer día. Las propinas se reparten.

**3. Piscina municipal**
Se necesitan dos socorristas con título oficial en vigor. Jornada completa, de junio a septiembre. Se libra un día entre semana. Los interesados deberán entregar el currículum en persona antes del 15 de abril. No se atenderán llamadas.
V ¿En qué trabajo no piden experiencia ni título? | en la heladería | en la piscina | en ninguno | en la piscina y en el hostal || <No hace falta experiencia: te enseñamos.>
V ¿Dónde puedes dormir en el trabajo? | en el hostal | en la heladería | en la piscina | en los tres || <Alojamiento posible> = mulighet for å bo der.
V ¿Cómo hay que solicitar el puesto de la piscina? | llevando el currículum | por teléfono | por correo electrónico | hablando con los socorristas || <Entregar el currículum en persona> = levere CV-en selv.
V Jonas solo puede trabajar en julio y no tiene ningún título. Habla noruego, inglés y español. ¿Qué anuncio le va mejor? | el del hostal, aunque pide también agosto | el de la piscina, porque le gusta nadar | el de la heladería, porque es todo el año | ninguno, porque no habla inglés || Språkene hans er en fordel der. Han må spørre om det holder med juli.
V «Con dos respuestas afirmativas nos basta.» ¿Qué tono tiene el anuncio? | simpático y cercano | oficial y serio | enfadado | triste || Annonsen sier <tú> og tuller litt: To av tre ja er nok.
V ¿Qué anuncio es el más formal? | el de la piscina | el de la heladería | el del hostal | los tres son iguales || <Los interesados deberán …>, <no se atenderán …>: futurum og upersonlig form er typisk for kommuner og offentlige kontorer.

# Solicitud para el puesto de recepcionista
~ dirigirse a = henvende seg til · desenvolverse = klare seg · adjunto = vedlagt · quedar a la espera = vente på svar
Estimada señora Montes:

Me dirijo a usted para solicitar el puesto de recepcionista que han anunciado en su página web.

Tengo diecisiete años y voy a un instituto de Oslo. Hablo noruego e inglés, y llevo cinco años estudiando español. He leído que en verano reciben a muchos huéspedes del norte de Europa, así que creo que podría serles útil.

El año pasado trabajé los sábados en una panadería. Allí aprendí a levantarme a las cinco, a cobrar sin equivocarme y a sonreír a personas que todavía no habían tomado café. Me desenvuelvo bien bajo presión, aunque reconozco que con el calor de Sevilla no tengo ninguna experiencia.

Podría empezar el 1 de julio y quedarme hasta el 10 de agosto. Entiendo que buscan a alguien para los dos meses completos; si les parece bien una solución distinta, estaría encantado de hablarlo.

Adjunto mi currículum y una carta de la panadería. Quedo a la espera de su respuesta.

Un cordial saludo,
Jonas
V ¿Para qué escribe Jonas? | para pedir un trabajo | para reservar una habitación | para quejarse del hostal | para vender pan || <Solicitar el puesto> = søke på stillingen.
V ¿Dónde vio el anuncio? | en internet | en la panadería | en el periódico | en el instituto || <En su página web.>
A Hvor lenge har han lært spansk? | 5 | år || <Llevo cinco años estudiando español.>
V ¿Por qué cree que puede ser útil? | Habla lenguas de los clientes del norte. | Conoce muy bien las calles de Sevilla. | Hace un pan excelente. | No le molesta el calor. || Mange gjester kommer fra Nord-Europa.
V ¿Qué problema menciona con honestidad? | No puede trabajar todo agosto. | No sabe hablar inglés. | No tiene currículum. | No le gustan los clientes. || Han kan bare til 10. august, og foreslår å snakke om det.
V ¿Dónde se nota su sentido del humor? | cuando habla de los clientes sin café | cuando saluda a la señora Montes | cuando da las fechas | cuando adjunta la carta || Litt humor gjør søkeren til en person. Resten er høflig og formelt.

# Once pedidos bajo la lluvia
~ el pedido = bestillingen · el repartidor = budet · la mochila = ryggsekken · el puntaje = poengsummen · la cuadra = kvartalet (Latin-Amerika)
Mi viejo me dijo: «Si querés plata, laburá». Así que me anoté en una aplicación de reparto. Me dieron una mochila cuadrada, que tuve que pagar, y un mapa con puntitos.

El primer viernes llovía. Cuando llueve, la aplicación paga un poco más, porque nadie en su sano juicio sale a la calle. Hice once pedidos en cinco horas. Una señora del octavo piso me dejó una toalla en la puerta. Un pibe me abrió en pijama, miró la pizza, me miró a mí y dijo: «Llegó fría». Me sacó dos puntos.

Lo que no sabía es que el puntaje decide todo. Con menos puntos te toca salir más tarde y más lejos. No hay un jefe a quien explicarle que había un árbol caído. Hay un botón que dice «Ayuda» y que te contesta con una carita sonriente.

Conté la plata: no estaba mal. Después resté la mochila, el arreglo de la cadena y el remedio para la tos. En la esquina conocí a Wilmer, que tiene cuarenta y dos años y vive de esto. «Para vos es un verano», me dijo. «Para mí es un trabajo sin aguinaldo.»

*Nicolás, 19 años, primo de Thiago, Buenos Aires*
V ¿Por qué pagan más cuando llueve? | porque hay pocos repartidores | porque la comida es más cara | porque la gente da propina | porque hay más árboles || <Nadie en su sano juicio sale a la calle.> = ingen med vettet i behold.
V ¿Qué tuvo que pagar Nicolás? | la mochila | la pizza | la toalla | el mapa || <Una mochila cuadrada, que tuve que pagar.>
V ¿Qué hizo la señora del octavo piso? | Le dejó una toalla. | Le quitó puntos. | No le abrió la puerta. | Le dio un pijama. || En liten, snill ting til et vått bud.
V ¿Qué consecuencia tiene perder puntos? | Te dan peores horas y zonas. | Te quitan la mochila. | Tienes que pagar la pizza. | Hablas con el jefe. || <Te toca salir más tarde y más lejos.>
V ¿Por qué menciona la carita sonriente? | Para mostrar que nadie escucha de verdad. | Porque la aplicación es muy simpática. | Porque le gusta mandar mensajes. | Porque Wilmer siempre sonríe. || Det finnes ingen å forklare seg for, bare et automatisk svar.
V «Para mí es un trabajo sin aguinaldo.» ¿Qué quiere decir Wilmer? | Vive de esto, pero sin los derechos de un empleado. | Solo trabaja en verano, para pagarse unas vacaciones. | Le pagan demasiado bien por lo que hace. | Quiere que Nicolás deje la aplicación. || <El aguinaldo> er den ekstra månedslønna fast ansatte i Argentina får. Den som leverer for en app, får den ofte ikke.

# Se busca joven con experiencia
~ el becario = praktikanten · el máster = mastergraden · proactivo = som tar initiativ · el sofá = sofaen
Ayer leí este anuncio: «Empresa joven y dinámica busca persona joven y dinámica. Edad máxima: veinticinco. Experiencia mínima: cinco años. Se pide máster, tres idiomas y coche propio. Se ofrece un contrato de prácticas de seis meses y fruta los miércoles».

He hecho los cálculos. Para tener veinticinco años, un máster y cinco de experiencia, hay que empezar a trabajar en la guardería. Me imagino el currículum: «2004: responsable de bloques de madera. 2005: coordiné a un equipo de ocho personas a la hora de la siesta».

Mi abuelo entró en una fábrica a los dieciséis y salió a los sesenta y cinco con un reloj. Se aburrió bastante, todo hay que decirlo. Mi hermana ha tenido once trabajos en seis años y nunca se ha aburrido, porque no le ha dado tiempo. No sé cuál de los dos tiene más razón para quejarse.

Yo no pido la luna. Me conformo con que alguien escriba un día: «No sabes nada. No pasa nada. Ven el lunes y te enseñamos». Por ese anuncio renuncio a la fruta.
V ¿Qué es contradictorio en el anuncio? | la edad y la experiencia que piden | los idiomas y el coche | la fruta y el miércoles | el máster y los idiomas || Man kan ikke være høyst 25, ha master og fem års erfaring.
V ¿Qué ofrece la empresa? | seis meses de prácticas | un contrato fijo | un coche | un máster || <Un contrato de prácticas de seis meses y fruta los miércoles.>
V ¿Para qué inventa el currículum de la guardería? | para burlarse de lo que piden | para mandarlo a la empresa | porque trabajó allí de niño | para ayudar a su hermana || Satire: Teksten tar kravene på alvor, og da blir de absurde.
V ¿Qué diferencia hay entre el abuelo y la hermana? | Él tuvo un solo trabajo; ella, muchos. | Él ganaba poco dinero; ella, mucho. | Él estudió un máster; ella, no. | Él se quejaba; ella, no. || Én fabrikk i nesten femti år mot elleve jobber på seks.
V «No le ha dado tiempo.» ¿A qué se refiere? | Cambia de trabajo demasiado deprisa para aburrirse. | Llega siempre tarde a todas las entrevistas. | No tiene reloj, como su abuelo. | Duerme poco por las noches. || Jobbene varer så kort at hun ikke rekker å kjede seg. Ironisk sagt.
V ¿Qué desea de verdad el autor del texto? | que alguien enseñe a los que empiezan | que no haya fruta en las oficinas | trabajar en la misma fábrica toda la vida | que los jóvenes trabajen sin cobrar || <Ven el lunes y te enseñamos.>

# El puesto de doña Lupe
~ el puesto = boden, salgsplassen · el tamal = maisdeig med fyll, dampet i blad · el banco = banken; krakken · el seguro = forsikringen, trygden
Doña Lupe lleva veintidós años vendiendo tamales en la misma esquina de la Ciudad de México. Se levanta a las tres. A las seis ya hay fila: oficinistas, albañiles, el policía y yo, si me alcanza el tiempo antes de la escuela.

Según las estadísticas, su trabajo es «informal»: no tiene contrato, ni vacaciones, ni seguro. Más de la mitad de los trabajadores de México está en esa situación. «Informal será él», dice doña Lupe del señor de las estadísticas. «Yo nunca he llegado tarde.»

Le pregunté si no preferiría tener un local con papeles. Hizo cuentas con una servilleta: renta, permisos, impuestos, un empleado. «Con eso el tamal costaría el doble, y el albañil se queda sin desayuno.» Luego se puso seria. El año pasado se quemó la mano y estuvo tres semanas sin vender. Nadie le pagó esos días.

Hay quien dice que los puestos ensucian la calle y que no pagan impuestos. Hay quien dice que sin ellos la ciudad no desayuna. Yo creo que las dos cosas son ciertas, y que doña Lupe merece un seguro. Y que hoy el de mole estaba buenísimo.

*Mateo, 17 años, Ciudad de México*
V ¿Qué vende doña Lupe? | tamales | tacos | servilletas | café || En veldig vanlig frokost i Mexico by.
A Hvor mange år har hun solgt på hjørnet? | 22 | år || <Lleva veintidós años vendiendo tamales.>
V ¿Por qué se considera informal su trabajo? | No tiene contrato ni seguro. | Lleva ropa vieja. | Siempre llega tarde. | Habla de tú a los clientes. || <Informal> er et fagord her: uten kontrakt og rettigheter.
V ¿Qué entiende doña Lupe por «informal»? | que no es seria en su trabajo | que gana demasiado dinero | que no conoce a sus clientes | que sus tamales son baratos || I dagligtale er en <persona informal> en man ikke kan stole på. Derfor blir hun fornærmet.
V ¿Por qué no quiere un local? | El precio subiría mucho. | No le gusta madrugar. | El policía no la deja. | Prefiere trabajar con empleados. || <El tamal costaría el doble.>
V ¿Para qué sirve la historia de la mano quemada? | para mostrar el riesgo de no tener seguro | para decir que los tamales están calientes | para criticar al policía de la esquina | para explicar por qué madruga || Tre uker uten inntekt. Her blir det alvor.`);
const TRR = samtaler(`@ Lucía er på intervju i iskrembaren.
Jefe: ¿Has trabajado alguna vez de cara al público?
Lucía: …
= No, pero hablo con todo el mundo y aprendo rápido. | Sí, tengo la cara muy seca en invierno. | El público estuvo muy bien en el concierto. || Hun er ærlig om erfaringen og sier noe hun er god til.
@ Jonas har fått telefon fra hostellet.
Señora Montes: Le llamo por su solicitud. ¿Le viene bien hablar ahora?
Jonas: …
= Sí, por supuesto. Dígame. | Sí, tía, dime. | No vengo bien, vengo en tren. || <Dígame> er usted-formen. <¿Le viene bien?> = passer det for Dem?
@ Slutten av intervjuet.
Jefa: ¿Tiene usted alguna pregunta?
Camila: …
= Sí. ¿Cómo sería un día normal en este puesto? | No, ya me voy, que tengo hambre. | Sí. ¿Por qué usted es la jefa? || Et spørsmål om arbeidet viser interesse. Lønn kan man også spørre om, men kanskje ikke som det første.
@ Mateo vil si nei til en vakt.
Encargado: ¿Puedes venir el domingo? Falta gente.
Mateo: …
= Este domingo no puedo, lo siento. El próximo, sí. | El domingo es el séptimo día. | Faltan dos meses para Navidad. || Et klart nei, en unnskyldning og et tilbud.
@ Amina spør om lønn.
Amina: Perdone, ¿me podría decir cuál es el salario?
Encargada: …
= Claro. Son diez euros la hora, y los domingos, un poco más. | El salario vive en el segundo piso. | Sí, le podría decir muchas cosas bonitas. || Helt vanlig spørsmål. <¿Me podría decir …?> gjør det høflig.
@ Nicolás skriver til kundeservice i appen.
Nicolás: Me bajaron el puntaje por llegar tarde, pero había un árbol caído.
Soporte: …
= Entiendo. ¿Tiene una foto para poder revisarlo? | Los árboles dan oxígeno a la ciudad. | Felicitaciones, usted llegó muy temprano. || Her er det endelig et menneske som svarer: ber om dokumentasjon og lover å se på det.`);
const BTR = bildeopp("es-entrevista", `1-2 X curriculum | Aquí pone dónde has estudiado y dónde has trabajado. | Her står det hvor du har studert og jobbet. || CV-en: <el currículum>.
1-3 X mesa | Encima hay un café, un vaso de agua y varios papeles. | Oppå står det en kaffe og et glass vann, og der ligger flere papirer. || Bordet: <la mesa>.
2-4 X entrevistadora | Ya ha leído la solicitud y ahora quiere saber más. | Hun har alt lest søknaden og vil nå vite mer. || Den som intervjuer: <la entrevistadora>.
2-4 X candidato | Se ha puesto corbata porque quiere causar buena impresión. | Han har tatt på slips fordi han vil gjøre et godt inntrykk. || Søkeren: <el candidato>.
3-5 X candidato | Al final de la charla le dirán: «Ya le llamaremos». | Når praten er over, får han høre: «Vi ringer deg.» || Det er søkeren som må vente på svar: <el candidato>.
3-5 X curriculum | Conviene que ocupe una sola página y que no contenga mentiras. | Det bør være på bare én side og ikke inneholde løgner. || CV-en: <el currículum>. <Conviene que> gir konjunktiv.
1-3 S La entrevista es por la noche. | F || Klokka er ti, og det er lyst ute: <las diez de la mañana>.
2-4 S El currículum lleva una foto. | V || <Llevar> betyr også «ha på» eller «ha med». Et bilde er vanligere i Spania enn i Norge, men ikke noe krav.
3-5 S La entrevistadora está cruzada de brazos. | F || Hun holder en hånd fram mens hun snakker. <Cruzada de brazos> = med armene i kors.
1-3 G De sitter ved bordet. | Están sentados [a|con|de] la mesa. || <Sentarse a la mesa> = sette seg til bords.
2-4 G Hun spør hvorfor han vil jobbe der. | Le pregunta [por qué|porque|para que] quiere trabajar allí. || <Por qué> i to ord og med aksent er «hvorfor», også midt i en setning. <Porque> = fordi.
3-5 G De leter etter noen som kan jobbe i helgene. | Buscan a alguien que [pueda|puede|poder] trabajar los fines de semana. || De vet ikke om personen finnes: konjunktiv.
4-5 G Hun ba ham fortelle om seg selv. | Le pidió que [hablara|hablaba|hablar] de sí mismo. || <Pedir que> gir konjunktiv, og <pidió> er fortid: <hablara> (eller <hablase>).
3-5 O Søkeren har med seg CV-en sin. | El candidato [ha traído/trae/lleva/lleva consigo] [su/el] [currículum/CV]. = El candidato lleva [su/el] [currículum/CV] consigo. | suyo || Foran substantivet brukes kortformen <su>.
4-5 O Hun vil at han skal fortelle om erfaringen sin. | (Ella) quiere que (él) [hable de/hable sobre/le hable de/le hable sobre/cuente/le cuente] su experiencia. | habla/hablar || <Querer que> + konjunktiv: <hable>.
4-5 O Intervjueren spør om han snakker engelsk. | La entrevistadora (le) pregunta si (él) [habla/sabe] inglés. = La entrevistadora (le) está preguntando si (él) [habla/sabe] inglés. | hable/es || «Om» i et indirekte spørsmål er <si>, og verbet står i vanlig form.`);
ferd({ id: "es12-trabajo", kap: "Samfunn og aktuelle saker", navn: "Arbeid og søknader", ikon: "💼", om: "Annonser, søknader og intervjuer på spansk, og hvordan det er å være ung og trenge jobb.",
  forklar: () => [
    { t: "Ordene for jobb varierer. I Spania er man <en paro> når man er arbeidsledig, i Latin-Amerika <sin trabajo> eller <desempleado>. I Argentina heter jobb <laburo> på gata.", f: tab([["Spania", "Latin-Amerika", "Norsk"], ["<el paro>", "<el desempleo>", "arbeidsledigheten"], ["<el camarero>", "<el mesero>, <el mozo>", "servitøren"], ["<el móvil>", "<el celular>", "mobilen"]]) },
    { t: "En søknad har fast form. Hold deg til <usted> hele veien.", f: bokser([["<Estimada señora Montes:>", "Hilsen med kolon", "bla"], ["<Me dirijo a usted para solicitar …>", "Hva du vil", "gronn"], ["<He trabajado en … · Llevo … años …>", "Hva du kan", "oransje"], ["<Quedo a la espera de su respuesta.>", "Avslutning", "lilla"], ["<Un cordial saludo,>", "Vennlig hilsen", "bla"]]) },
    { t: "Når firmaet leter etter en de ikke kjenner, står verbet i konjunktiv. Når personen finnes, står det i vanlig form.", f: linjer([["Buscamos a alguien", "que", ["sepa", "lilla", "ukjent"], "noruego."], ["Tenemos a alguien", "que", ["sabe", "gronn", "finnes"], "noruego."]]) },
    { t: "På intervju er <me gustaría> og <podría> bedre enn <quiero> og <puedo>. Det er ikke usikkert, bare høflig.", f: feilrett([["Quiero el trabajo. ¿Cuánto pagas?", "Me gustaría trabajar aquí. ¿Me podría decir cuál es el salario?"]]) },
    { t: "Han har gjort tre ting riktig før noen har sagt et ord: Han er presis, CV-en får plass på én side, og han har hendene på bordet. Spør alltid om noe selv til slutt: <¿Cómo es un día normal aquí?>", f: F.bilde("es-entrevista", { navn: true }) },
    { t: "Har du ikke erfaring, si det, og si hva du har gjort i stedet: <No he trabajado en un hotel, pero llevo dos años cuidando niños.>" }
  ],
  oppgave: medBilde(BTR, grader([
    [TRO.par(4), TRO.b, forst(TRS, 0, 11), B.fyll(TRB), les(TRT)],
    [TRO.par(5), TRO.a, forst(TRS, 2, 16), B.fyll(TRB), TRV.bygg, replikk(TRR), les(TRT)],
    [TRD.par(4), av(TRS), av(TRS), B.velg(TRB), TRV.bygg, replikk(TRR), les(TRT)],
    [TRD.b, av(TRS), B.rett(TRB), B.bygg(TRB), TRV.skriv, replikk(TRR), les(TRT)],
    [TRD.a, av(TRS), B.rett(TRB), B.flere(TRB), TRV.skriv, TRV.skriv, les(TRT)]])) });

/* ==================== Samfunn: økonomi og handel ====================
   Litium (kjente ressurser, millioner tonn): Argentina 28, Bolivia 23, Chile 13, verden ca. 150. Kobber 2025: Chile 5,3 av 23 millioner tonn (USGS, Mineral Commodity Summaries 2026).
   Kaffe i Colombia: rundt 550 000 familier (FNC). Turister i Spania 2025: 96,8 millioner (INE, Frontur). Prisstigningen i Argentina i 2023: 211 % (INDEC). Ecuador har brukt dollar siden 2000. */
const ECO = PAR(parbank(`el precio = prisen
vender = selge
la cosecha = avlingen, innhøstingen
el mercado = markedet
el cobre = kobberet
la mina = gruva
el turismo = turismen
la pobreza = fattigdommen
la riqueza = rikdommen
exportar = eksportere
ganar dinero = tjene penger
el alquiler = husleia
el impuesto = skatten, avgiften
la desigualdad = ulikheten
la moneda = valutaen, mynten
el beneficio = overskuddet, fordelen
la deuda = gjelda
el litio = litiumet
la materia prima = råvaren
la inflación = prisstigningen, inflasjonen
el intermediario = mellomleddet, mellommannen
el comercio justo = rettferdig handel
la renta per cápita = inntekten per innbygger
depender de = være avhengig av`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const ECD = PAR(parbank(`exportar = vender productos a otros países
importar = comprar productos de otros países
la inflación = los precios suben y el dinero vale menos
el impuesto = el dinero que se paga al Estado
la deuda = el dinero que hay que devolver
el alquiler = lo que pagas cada mes por vivir en un piso que no es tuyo
la desigualdad = unos tienen muchísimo y otros casi nada
la materia prima = un producto de la tierra que todavía no se ha transformado
el intermediario = la persona que compra al productor y vende a la tienda
el beneficio = lo que queda después de pagar los gastos
la cosecha = lo que se recoge en el campo
la mina = el lugar de donde se sacan metales`), { par: "<Relaciona cada palabra con su definición.>", a: "<¿Qué palabra es?>", b: "<¿Qué significa?>" }, "", "Se etter verbet i definisjonen: kjøpe, selge, betale, skylde?");
const ECB = bank(`Chile [vende|venden|venda] mucho cobre a China. | Chile selger mye kobber til Kina. | person
Los precios [han subido|ha subido|han subidos] otra vez. | Prisene har steget igjen. | person
El café [se cultiva|cultivan|es cultivo] en las montañas. | Kaffen dyrkes i fjellene. | se
En la costa [se construyeron|se construyó|construyeron se] cientos de hoteles. | På kysten ble det bygd hundrevis av hoteller. | se
El país depende [del|en el|al] turismo. | Landet er avhengig av turismen. | prep
Este café cuesta el doble [que|de|como] el otro. | Denne kaffen koster dobbelt så mye som den andre. | samm
Cuanto más [sube|suba|subió] el precio, menos se vende. | Jo mer prisen stiger, desto mindre selges det. | cuanto
La pobreza ha [bajado|bajada|bajando] en los últimos veinte años. | Fattigdommen har gått ned de siste tjue årene. | partisipp
No es lógico que el productor [gane|gana|ganará] tan poco. | Det er ikke logisk at den som produserer, tjener så lite. | konj
Aunque el país [es|está|ser] rico en minerales, mucha gente vive en la pobreza. | Selv om landet er rikt på mineraler, lever mange i fattigdom. | aunque | | sea
Los vecinos piden que se [limite|limita|limitará] el número de pisos turísticos. | Naboene krever at antallet turistleiligheter begrenses. | konj
Si [pagaran|pagarían|paguen] mejor, los jóvenes no se irían del campo. | Hvis de betalte bedre, ville ikke de unge dratt fra landsbygda. | tenkt
Cuando se [acabe|acaba|acabará] el litio, ¿qué quedará aquí? | Når litiumet tar slutt, hva blir igjen her? | konj
Si el precio no [hubiera caído|habría caído|cayó], habrían conservado la finca. | Hvis prisen ikke hadde falt, ville de ha beholdt gården. | tapt`, {
  person: "Verbet følger subjektet: <Chile vende>, <los precios han subido>. Partisippet etter <haber> bøyes aldri.", se: "Når det ikke er viktig hvem som gjør det: <se> + verb. Verbet følger tingen: <se cultiva el café>, <se construyeron hoteles>.", prep: "<Depender de> + <el> = <del>.", samm: "<El doble que> = dobbelt så mye som.", cuanto: "<Cuanto más …, menos …> om det som vanligvis skjer: begge verbene i presens.", partisipp: "<Ha> + partisipp på <-o>.",
  konj: "Krav, vurderinger og framtid med <cuando> gir konjunktiv.", aunque: "<Ser rico en> = være rik på. Et kjent faktum etter <aunque> har som regel vanlig form (<es>), men <sea> er også riktig.", tenkt: "<Si> + <imperfecto de subjuntivo>, så <condicional>.", tapt: "<Si> + <hubiera> + partisipp: noe som ikke skjedde." });
const ECV = OV(obank(`Prisene stiger. | Los precios suben. = Los precios están subiendo. = Suben los precios. = Los precios aumentan. = Los precios están aumentando. | sube / salen || <Subir> = gå opp.
Spania lever av turisme. | España vive del turismo. | de / por || <Vivir de> + <el> = <del>.
Mange selger kaffen sin billig. | Muchos venden su café barato. = Muchos venden barato su café. = Mucha gente vende su café barato. = Muchas personas venden su café barato. | vende / bajo || <Vender barato> = selge billig.
Chile eksporterer kobber. | Chile exporta cobre. | importa / el || <Exportar> tar ingen artikkel her: kobber generelt.
Det er stor ulikhet. | Hay mucha desigualdad. = Hay una gran desigualdad. = Existe mucha desigualdad. = Existe una gran desigualdad. = Hay gran desigualdad. | está / es || <Hay> = det finnes.
Husleia er for høy. | El alquiler es demasiado alto. = El alquiler es demasiado caro. = El alquiler está demasiado alto. = La renta es demasiado alta. = El alquiler está demasiado caro. = El arriendo es demasiado alto. = El arriendo es demasiado caro. | mucho / muchos || <Demasiado> = for.
Kaffen koster dobbelt så mye som før. | El café cuesta el doble que antes. = El café vale el doble que antes. = El café cuesta dos veces más que antes. | de / dos || <El doble que> = dobbelt så mye som.
Det er ikke rettferdig at de tjener så lite. | No es justo que (ellos) ganen tan poco. = No es justo que (ellas) ganen tan poco. = No me parece justo que ganen tan poco. | ganan / está || <No es justo que> gir konjunktiv.
Hvis prisen falt, ville vi solgt mindre. | Si bajara el precio, venderíamos menos. = Si el precio bajara, venderíamos menos. = Si el precio bajase, venderíamos menos. = Si el precio cayera, venderíamos menos. = Si cayera el precio, venderíamos menos. = Venderíamos menos si bajara el precio. = Venderíamos menos si el precio bajara. = Si bajase el precio, venderíamos menos. = Si el precio cayese, venderíamos menos. | bajaría / vendemos || <Si> + <bajara>, så <condicional>.`));
const ECS = spm(`v Hvilket land henter opp mest kobber i verden? | Chile | Spania | Colombia | Cuba || Nesten en fjerdedel av verdens kobber i 2025. Det brukes i strømledninger og elbiler.
K Trykk på landet som produserer mest kobber i verden. | soramerika | CL || Chile. Nabolandet Peru er også blant de største.
v Hva bruker vi litium til? | batterier | sjokolade | bygningsstein | flydrivstoff || I telefonen, i elbilen og i store batterier som lagrer strøm.
v Hvilke tre land kalles «litiumtriangelet»? | Argentina, Bolivia og Chile | Mexico, Cuba og Peru | Colombia, Ecuador og Venezuela | Spania, Portugal og Marokko || I saltslettene der de tre møtes, ligger over 40 prosent av det man kjenner til av litium i verden.
K Trykk på landet med saltsletta Uyuni og mye litium, men lite produksjon så langt. | soramerika | BO || <El salar de Uyuni> ligger 3600 meter over havet, og i regntida, omtrent fra desember til april, speiler hele himmelen seg i det.
s Spania fikk nesten 97 millioner utenlandske turister i 2025. | V || Det er nesten dobbelt så mange som innbyggerne.
A I hvilket år byttet Ecuador ut sin egen valuta med amerikanske dollar? | 2000 || Landet hadde en stor bankkrise. Den gamle valutaen het <sucre>. || Det skjedde i det samme året som verden feiret et nytt årtusen.
v Hva betyr <el intermediario> i kaffehandelen? | den som kjøper av bonden og selger videre | den som drikker kaffen | den som plukker bærene | den som maler bønnene hjemme || Jo flere ledd, desto mindre igjen til den som dyrker.
v En vare er merket <comercio justo>. Hva lover merket først og fremst? | at den som produserer, får en minstepris | at varen er billigst | at den er laget i Spania | at den er uten sukker || Bonden får en minstepris og et tillegg til felles formål. Hvor mye det hjelper, er økonomene uenige om.
V «Somos un país rico lleno de gente pobre.» ¿Qué critica esta frase? | que la riqueza está mal repartida | que no hay minerales | que la gente no quiere trabajar | que hay demasiados turistas || Et vanlig paradoks i land med mye råvarer: pengene havner hos få.
V Cuando cae el precio mundial del café, ¿quién lo nota primero? | el pequeño productor | el dueño de la cafetería | el camarero | el cliente || Bonden har ofte ikke noe annet å selge. Prisen på kafeen endrer seg sjelden med en gang.
V ¿Qué es una materia prima? | el cobre sin trabajar | un teléfono móvil | un vestido | una bicicleta || Råvaren er det man lager ting av. Mange land tjener mer hvis de selger det ferdige produktet.
V Con una inflación del 200 %, algo que costaba 100 pesos en enero cuesta en diciembre… | 300 pesos | 200 pesos | 102 pesos | 120 pesos || 100 + 200 prosent av 100 = 300. Lønna må tredobles for å kjøpe det samme.
F ¿Qué problemas puede traer el turismo masivo? | Sube el precio de los alquileres. ; Se gasta mucha agua en verano. | Hay menos trabajo en los hoteles. ; Cierran los aeropuertos. || Turismen gir også mange jobber. Derfor er folk uenige.
C Clasifica los productos. | materia prima: el cobre ; el petróleo ; el algodón / producto elaborado: el cable ; la gasolina ; la camiseta || <El algodón> = bomullen. Den blir til <la camiseta>.
P ¿De qué país es cada producto famoso? | el aceite de oliva = España / el cobre = Chile / los puros = Cuba / la quinua = Bolivia || Spania lager mest olivenolje i verden. <Los puros> = sigarene.
R El camino del café. Ordena. | Se recogen los granos rojos. / Se lavan y se secan al sol. / Se exportan en sacos. / Se tuestan en otro país. / Se sirve una taza. || <Tostar> = brenne (kaffe). Det meste av verdien kommer ofte i de siste leddene.
M Trykk på setningen som er et **argument for** mer turisme. | En agosto no se puede aparcar. / Muchos pisos ya no son para vecinos. / En invierno, sin los hoteles, media isla estaría en paro. / Las playas están sucias. | 2 || Uten hotellene ville halve øya vært arbeidsledig.
G Un titular y su explicación. | «El cobre [alcanza|alcance|alcanzar] un precio récord.» Los expertos no creen que [dure|dura|durará] mucho. Si [cayera|caería|caiga] de golpe, el Estado tendría menos dinero para hospitales. || <No creer que> gir konjunktiv, og en tenkt situasjon gir <cayera>.
S Un país con muchas materias primas es siempre un país rico para todos. | F || Det kommer an på hvem som eier dem, og hva pengene brukes til.
V «Turista, tu lujo es mi miseria», dice una pintada en una pared. ¿A qué se refiere? | al precio de la vivienda | a la comida de los hoteles | al mal tiempo | a los idiomas || <La pintada> = tagging, slagord på en vegg. Mange i byer som Málaga, Palma og Barcelona finner ikke leilighet.`);
const ECT = tekster(`# ¿Cuánto vale mi café?
~ la finca = gården · el recolector = plukkeren · el saco = sekken · tostar = brenne (kaffe) · de sobra = mer enn nok
Mi tío abuelo Hernando tiene una finca de café en Huila, al sur de Colombia. Son tres hectáreas en una montaña tan inclinada que las gallinas, dice él, tienen una pata más corta que la otra.

En octubre fuimos a ayudar en la cosecha. Hay que recoger solo los granos rojos, uno por uno. Yo llené un canasto en toda la mañana. Una recolectora que se llama Nubia llenó cinco y todavía me explicó cómo se hacía. De cada canasto de granos rojos sale apenas una quinta parte de café seco.

Por la noche hicimos cuentas en la cocina. Mi primo había estado en Oslo y contó lo que cuesta allá un café con leche. Mi tío abuelo lo hizo repetir dos veces. Después calculó, con lápiz, cuántas de esas tazas salen de un kilo: unas sesenta. Se quitó las gafas. «O sea que alguien se está haciendo rico», dijo, «y no es la gallina».

Este año el precio está bueno y nadie se queja. Hace seis años mi tío abuelo vendió una vaca para poder pagar a los recolectores. Así es el café: uno siembra hoy y pregunta el precio dentro de tres años.

*Camila, 17 años, Bogotá*
V ¿Cómo es la finca? | pequeña y muy inclinada | enorme y plana | moderna y con máquinas | está cerca de la playa || <Tres hectáreas en una montaña tan inclinada …> Vitsen om hønene viser hvor bratt det er.
V ¿Qué granos hay que recoger? | solo los rojos | solo los verdes | los del suelo | todos a la vez || <Solo los granos rojos, uno por uno.>
V ¿Quién es Nubia? | una recolectora con mucha experiencia | la tía abuela de Camila | una turista de Oslo | la dueña de la finca || Hun fyller fem kurver mens Camila fyller én.
V ¿Por qué se sorprende el tío abuelo? | Por lo que cuesta un café en Oslo. | Porque en Oslo no toman café. | Porque su primo perdió el dinero. | Porque Camila trabaja muy bien. || Han må høre prisen to ganger.
V «Y no es la gallina.» ¿Qué quiere decir? | Que el dinero no se queda en la finca. | Que la gallina está enferma. | Que va a vender sus gallinas. | Que el café es malo para los animales. || En tørr måte å si at noen andre tjener pengene.
V ¿Qué problema explica el último párrafo? | El productor no sabe qué precio tendrá su café. | Los recolectores piden demasiado dinero. | El café tarda solo unas semanas en crecer. | El precio del café nunca cambia. || Kaffebusken bruker rundt tre år før den gir bær, og da kan prisen være en helt annen.

# El litio en cifras
~ los recursos = ressursene, det man vet finnes · el yacimiento = forekomsten · la tonelada = tonnet · la pila, la batería = batteriet
+ País ; Recursos de litio (millones de toneladas)
+ Argentina ; 28
+ Bolivia ; 23
+ Chile ; 13
+ Resto del mundo ; unos 86
Los tres países del llamado «triángulo del litio» tienen más del cuarenta por ciento de los recursos conocidos en el mundo. Pero tener no es lo mismo que producir. Chile, que tiene menos que sus vecinos, lleva décadas sacándolo del salar de Atacama y es uno de los mayores productores del planeta. Bolivia, con mucho más, apenas ha empezado.

Hay varias razones. El litio de Uyuni está mezclado con mucho magnesio y es más difícil de separar. Además, los bolivianos recuerdan bien la historia de la plata de Potosí: salió toda y quedó un agujero. Por eso distintos gobiernos han querido que el Estado controlara el negocio, y eso ha hecho que las empresas extranjeras lo pensaran dos veces.

¿Y el futuro? Nadie lo sabe. Cuando el precio se multiplicó, se habló de «oro blanco». Dos años después había caído más de un ochenta por ciento.
*Fuente de la tabla: USGS, 2026*
V ¿Qué país tiene más recursos, según la tabla? | Argentina | Chile | Bolivia | España || 28 millioner tonn.
V ¿Qué país de los tres produce mucho, aunque tiene menos? | Chile | Bolivia | Argentina | ninguno || <Tener no es lo mismo que producir.>
A Hvor mange millioner tonn har de tre landene til sammen? | 64 | millioner tonn || 28 + 23 + 13 = 64, av omtrent 150 i hele verden.
V ¿Por qué es más difícil sacar el litio de Uyuni? | Está mezclado con otro mineral. | Está bajo el mar, a mucha profundidad. | Está dentro de una ciudad. | Hace demasiado calor. || Det er mye magnesium i saltlaken.
V ¿Por qué se menciona la plata de Potosí? | Como ejemplo de una riqueza que se fue. | Porque la plata y el litio son lo mismo. | Porque Potosí está en Chile. | Porque todavía queda mucha plata. || I kolonitiden gikk sølvet til Spania. Folk er redde for at det samme skal skje igjen.
V ¿Qué conclusión se puede sacar del último párrafo? | Es peligroso depender de un solo producto. | El litio será siempre muy caro. | El oro y el litio valen lo mismo. | Pronto no habrá litio en el mundo. || Prisen falt over 80 prosent på kort tid. Et land som bare har én vare, blir sårbart.

# Agua y salmuera
~ la salmuera = saltlaken · el salar = saltsletta · evaporar = fordampe · el sueldo = lønna · el flamenco = flamingoen
**Rosa, dirigente de una comunidad atacameña**
Para la empresa, lo que sacan de aquí no es agua, es «salmuera», y por eso no cuenta como agua. Para nosotros el salar es una sola cosa: lo de arriba, lo de abajo y los flamencos. Vienen científicos y nos dicen que faltan estudios. Muy bien. ¿Por qué no hicieron los estudios antes de empezar?

**Cristian, técnico en la planta**
Yo también soy de aquí. Antes de la planta, para trabajar había que irse a Calama. Gano bien, mi hijo estudia. Cuando escucho en la tele que somos unos destructores, me pregunto de qué está hecho el teléfono del que lo dice.

**Una alcaldesa de la zona**
Me llaman de Europa para felicitarme por el coche eléctrico. Les contesto que aquí el camión que trae el agua potable todavía es de gasolina. No estoy en contra del litio. Estoy en contra de que nos enteremos de todo por el periódico.

*Las personas de este texto son inventadas.*
V ¿Qué le preocupa a Rosa? | el efecto sobre el agua del salar | que haya demasiados flamencos | el precio de los teléfonos | que su hijo no estudie || For henne henger alt sammen: vannet over, laken under og fuglene.
V ¿Qué ventaja ve Cristian? | Tiene un buen trabajo cerca de casa. | La planta no gasta nada de agua. | Puede irse a vivir a Calama. | Le regalan teléfonos. || Før måtte man reise til Calama for å få jobb.
V ¿Por qué habla Cristian del teléfono? | Todos usamos litio, también los que critican. | Ha perdido el suyo en el salar. | Quiere vender teléfonos en Europa. | La empresa le prohíbe usar el teléfono. || Kritikerne har selv litiumbatterier i lomma.
V ¿Qué pide la alcaldesa? | que se informe y se consulte al pueblo | que se cierre la planta mañana | más coches eléctricos en Europa | que los camiones sean de gasolina || <Estoy en contra de que nos enteremos de todo por el periódico.>
V ¿Por qué es irónico el camión de gasolina? | El pueblo ayuda a fabricar coches limpios, pero no tiene esa ventaja. | La alcaldesa prefiere los coches antiguos a los modernos. | En Europa ya no hay camiones de ningún tipo. | El camión lleva litio dentro de las ruedas y del motor. || Litiumet herfra driver elbilene i Europa, mens landsbyen ikke en gang har vann i rør.
S La alcaldesa quiere prohibir el litio. | F || <No estoy en contra del litio.>

# Precios con lápiz
~ el kiosco = kiosken · borrar = viske ut · el estante = hylla · ahorrar = spare · el alfajor = søt kjeks med karamell
En 2023 los precios en la Argentina subieron más del doscientos por ciento. Dicho así, es una noticia. En el kiosco de mi papá era un lápiz.

Él escribía los precios con lápiz para poder borrarlos. Los lunes cambiaba los de las galletitas; los miércoles, los de las bebidas. Un jueves un cliente agarró un alfajor, fue a buscar una moneda al auto y, cuando volvió, costaba más. Se rieron los dos. Era eso o llorar.

Aprendí cosas raras. Que ahorrar en pesos es como guardar hielo en el bolsillo. Que el día que cobrás, comprás todo el fideo que podés. Que los grandes hablan del dólar en el ascensor como en otros países hablan del tiempo.

Después la inflación bajó. También cerraron negocios de la cuadra, y cada vecino tiene su teoría de quién tiene la culpa; en mi casa hay tres para cuatro personas. Mi papá ahora imprime los precios. Pero en el cajón, al lado de la caja, sigue el lápiz. «Por las dudas», dice.

*Thiago, 17 años, Buenos Aires*
V ¿Por qué escribía el padre los precios con lápiz? | para cambiarlos fácilmente | porque no tenía ordenador | porque era más bonito | para que no los vieran los clientes || <Para poder borrarlos.>
V ¿Qué le pasó al cliente del alfajor? | El precio subió en unos minutos. | El alfajor estaba malo. | Perdió su coche en la calle. | Encontró una moneda antigua. || En overdrivelse som sier sannheten: Prisene økte hele tiden.
V «Ahorrar en pesos es como guardar hielo en el bolsillo.» ¿Qué significa? | El dinero pierde su valor muy deprisa. | Los pesos están siempre fríos. | No se debe llevar dinero en el bolsillo. | Ahorrar es fácil si tienes paciencia. || Isen smelter, og pengene blir mindre verdt.
V ¿Por qué compran mucha comida el día que cobran? | Porque después costará más. | Porque tienen mucha hambre. | Porque la tienda cierra temprano. | Porque hay que celebrar el sueldo. || <Cobrar> = få lønn. Varer holder på verdien, pesoene gjør det ikke.
V «En mi casa hay tres teorías para cuatro personas.» ¿Qué muestra? | Que no están de acuerdo sobre las causas. | Que todos piensan exactamente lo mismo. | Que nadie se interesa por la economía. | Que la familia es muy pequeña. || Thiago sier ikke hvem han selv mener har skylden.
V ¿Por qué guarda el padre el lápiz? | Porque teme que los precios vuelvan a subir. | Porque es un regalo de Thiago. | Porque le gusta dibujar en el kiosco. | Porque la impresora no funciona. || <Por las dudas> = for sikkerhets skyld (Spania: <por si acaso>).

# El portal número 14
~ el portal = oppgangen · la maleta con ruedas = trillekofferten · el casero = utleieren · la caja de llaves = nøkkelboksen · el barrio = bydelen
En nuestro portal, en Málaga, vivían doce familias. Ahora viven cuatro. En los otros pisos vive una maleta distinta cada tres días.

No tengo nada contra los turistas. Son educados, casi siempre, y se pierden con mucha gracia. El señor del segundo B me preguntó en inglés si yo era «una persona local». Le dije que sí, de las últimas.

Mi vecina Paqui llevaba treinta años en el tercero. Su casero le explicó que con una semana de agosto ganaba lo que ella pagaba en un mes y medio. Lo dijo con pena, y seguramente era verdad: su hija también busca piso. Paqui vive ahora en un pueblo a cuarenta minutos. Trabaja limpiando, adivinen dónde, en los pisos de nuestro edificio.

Mi hijo es cocinero en un hotel. Si mañana desaparecen los turistas, desaparece su sueldo. Por eso en las cenas de Navidad no gritamos «fuera», ni gritamos «que vengan más». Hablamos de cuántos, de dónde, de quién pone las reglas. Son conversaciones largas y aburridas. Creo que es lo que hace falta.

*Carta al director, firmada por una vecina*
V ¿Cuántas familias se han ido del portal? | ocho | cuatro | doce | tres || Tolv før, fire nå: åtte er borte.
V «Vive una maleta distinta cada tres días.» ¿Qué quiere decir? | Los pisos se alquilan a turistas. | Los vecinos viajan muchísimo. | Hay una tienda de maletas abajo. | Alguien roba maletas en el edificio. || Kofferten står for turisten som eier den.
V ¿Por qué se fue Paqui? | El casero ganaba más con turistas. | Quería vivir en un pueblo tranquilo. | No se llevaba bien con sus vecinos. | Encontró un trabajo mejor. || En uke i august ga like mye som halvannen måned med husleie.
V ¿Qué es irónico en la historia de Paqui? | Limpia los pisos donde ya no puede vivir. | Su hija alquila pisos a turistas. | Ahora paga más que antes. | Nunca había visto a un turista. || Hun kjører førti minutter for å vaske i huset hun måtte flytte fra.
V ¿Por qué la autora no quiere que desaparezcan los turistas? | Su hijo vive de ellos. | Le gusta mucho hablar inglés. | Ella misma alquila varios pisos. | Le regalan maletas con ruedas. || <Si desaparecen los turistas, desaparece su sueldo.>
V ¿Qué postura defiende la carta? | poner límites y reglas hablando | echar a todos los turistas | traer más turistas cada año | no hacer nada, porque es inútil || <Hablamos de cuántos, de dónde, de quién pone las reglas.>`);
const ECR = samtaler(`@ På torget i Bogotá.
Camila: ¿A cómo está el café hoy?
Vendedor: …
= A treinta mil la libra, y es de Huila. | Está muy bien, gracias, ¿y usted? | El café está en la cocina. || <¿A cómo está …?> = hva koster det i dag? <La libra> er et halvt kilo i Colombia.
@ Jonas og Lucía diskuterer merket kaffe.
Jonas: Yo solo compro café de comercio justo.
Lucía: …
= ¿Y sabes cuánto le llega de verdad al productor? | Yo también soy muy justa con mis amigos. | El comercio cierra a las ocho. || Et kritisk spørsmål, ikke et angrep: Hva har merket å si i praksis?
@ Thiago og faren i kiosken.
Cliente: ¿Otra vez subió?
Papá: …
= Ayer subió la harina; no me queda otra. | Sí, subió en el ascensor. | No, bajó al perro. || <No me queda otra> = jeg har ikke noe valg.
@ Debatt i klassen om turisme.
Hugo: Sin turistas, esto sería un desierto.
Lucía: …
= Sin vecinos también, Hugo. Hay que buscar un equilibrio. | El desierto del Sahara es muy grande. | Yo prefiero la playa por la mañana. || Hun snur argumentet og foreslår en balanse.
@ Amina intervjuer en økonom.
Amina: ¿Por qué un país con tanto cobre tiene tanta desigualdad?
Economista: …
= No hay una sola causa. Empecemos por quién es dueño de las minas. | Porque el cobre es de color naranja. | La igualdad se escribe con ge y con u. || Et godt svar skiller mellom flere årsaker.`);
const BEC = [bildeopp("es-salar", `1-2 X flamencos | Son rosas y buscan comida en el agua. | De er rosa og leter etter mat i vannet. || Flamingoene: <los flamencos>.
1-3 X piscinas | Aquí dejan el agua al sol durante meses. | Her lar de vannet stå i sola i månedsvis. || Bassengene: <las piscinas>. Når vannet fordamper, blir litiumet igjen.
2-4 X camion | Va muy cargado y levanta polvo al pasar. | Den er tungt lastet og virvler opp støv når den kjører forbi. || Lastebilen: <el camión>.
2-4 X salar | Parece nieve, pero es sal, y debajo hay una mezcla con litio. | Det ser ut som snø, men er salt, og under ligger det en blanding med litium. || Saltsletta: <el salar>.
3-5 X volcan | Está al fondo y no forma parte del negocio. | Den ligger i bakgrunnen og er ikke en del av forretningen. || Vulkanen: <el volcán>.
3-5 X flamencos | Si se seca la laguna, tendrán que irse a otro sitio. | Hvis lagunen tørker inn, må de dra et annet sted. || Flamingoene: <los flamencos>.
1-3 S El volcán tiene nieve en la cima. | V || <La cima> = toppen.
2-4 S El camión va vacío. | F || Lasteplanet er fullt av salt: <va lleno>.
2-4 S El agua de las piscinas es toda del mismo color. | F || Fargen går fra blått til gult. Den skifter etter hvert som vannet fordamper.
3-5 S En la imagen, la industria y los animales comparten el mismo espacio. | V || Fuglene står rett ved siden av lastebilen og bassengene. Det er nettopp det striden handler om.
1-3 G Flamingoene står i vannet. | Los flamencos [están|son|hay] en el agua. || Hvor noen er: <estar>.
2-4 G Litiumet hentes ut av saltlaken. | El litio [se extrae|se extraen|extraen] de la salmuera. || <Se> + verb i samme tall som tingen: <el litio se extrae>.
3-5 G Det trengs mye sol for at vannet skal fordampe. | Hace falta mucho sol para que el agua se [evapore|evapora|evaporará]. || <Para que> gir alltid konjunktiv.
3-5 O Lastebilen er full av salt. | El camión [está/va] [lleno/cargado] de sal. | es/con || Tilstand: <estar lleno de>.
4-5 O Uten vann har ikke flamingoene noe å spise. | Sin agua los flamencos no tienen [nada que comer/qué comer/nada para comer/comida]. = Los flamencos no tienen [nada que comer/qué comer/nada para comer/comida] sin agua. = Sin agua no tienen los flamencos nada que comer. | algo/hay || Etter <no> heter det <nada>, ikke <algo>.
4-5 O Litium gir jobber, men det bruker mye vann. | El litio [da/crea/genera] [trabajo/empleo/empleos/puestos de trabajo], pero [gasta/consume/usa/utiliza/necesita] mucha agua. | mucho/sino || <Agua> er hunkjønn: <mucha agua>, selv om det heter <el agua>.`), bildeopp("es-cafetal", `1-2 X cosecha | Los frutos rojos se recogen a mano. | De røde bærene plukkes for hånd. || Innhøstingen: <la cosecha>.
1-3 X secado | Los granos están al sol y un hombre los mueve. | Bønnene ligger i sola, og en mann rører på dem. || Tørkingen: <el secado>.
2-4 X barco | Así cruza el café el océano, todavía sin tostar. | Slik krysser kaffen havet, fortsatt ubrent. || Skipet: <el barco>. Det meste av kaffen brennes først i landet der den skal drikkes.
2-4 X taza | En esta última etapa, el mismo café vale mucho más que en la finca. | I dette siste leddet er den samme kaffen verdt mye mer enn på gården. || Koppen: <la taza>.
3-5 X cosecha | De las cuatro etapas, es la que necesita más manos. | Av de fire leddene er det dette som krever flest hender. || Innhøstingen: <la cosecha>. Bærene modner ikke samtidig, så de må plukkes i flere runder.
3-5 X barco | De esta etapa viven los puertos y las navieras. | Det er dette leddet havnene og rederiene lever av. || Skipet: <el barco>.
1-3 S La mujer recoge el café con una máquina. | F || Hun plukker for hånd og legger bærene i en kurv: <una cesta>.
2-4 S Primero se seca el café y después se recoge. | F || Det er omvendt: først <la cosecha>, så <el secado>.
2-4 S El café viaja en contenedores. | V || De fargede kassene på skipet er <contenedores>.
3-5 S La persona que cultiva el café y la que se lo bebe están en lugares distintos. | V || Havet mellom rute to og fire sier det. Derfor møtes de to nesten aldri.
1-3 G Kaffen tørker i sola. | El café se seca [al|del|sobre el] sol. || <Al sol> = i sola.
2-4 G Når kaffen er tørr, sendes den med skip. | Cuando el café está [seco|secando|secar], se envía en barco. || Tilstand: <estar> + adjektiv.
3-5 G Koppen er dyr, men bonden tjener lite. | La taza es cara, pero el campesino gana [poco|pocos|pequeño]. || <Poco> står til verbet og bøyes ikke. <Pequeño> = liten.
4-5 G Hvis prisen var høyere, ville familiene tjent mer. | Si el precio [fuera|sería|sea] más alto, las familias ganarían más. || Tenkt situasjon: <si> + <fuera>, og så <ganarían>.
3-5 O Kaffen plukkes for hånd. | El café se [recoge/cosecha/recolecta] a mano. = Se [recoge/cosecha/recolecta] el café a mano. = [Recogen/Cosechan/Recolectan] el café a mano. | por || Det heter <a mano>.
4-5 O De som dyrker kaffen, tjener lite. | [Los/Las/Las personas] que [cultivan/producen] (el) café ganan poco (dinero). = Quienes [cultivan/producen] (el) café ganan poco (dinero). = [Quien/El que/La gente que] [cultiva/produce] (el) café gana poco (dinero). | pocos/quien || <Los que> = de som.
4-5 O Hva ville skje hvis ingen plukket kaffen? | ¿Qué [pasaría/ocurriría/sucedería] si nadie [recogiera/recogiese/cosechara/cosechase/recolectara/recolectase] el café? | recoge/pasará || <Si> + <imperfecto de subjuntivo>, og så <condicional>.`)];
ferd({ id: "es12-economia", kap: "Samfunn og aktuelle saker", navn: "Økonomi og handel", ikon: "☕", om: "Kaffe, kobber, litium og turister. Hvem tjener, og hvem betaler?",
  forklar: () => [
    { t: "Flere land i Latin-Amerika lever av å selge råvarer: kobber fra Chile, olje fra Colombia og Ecuador, kaffe, soya og nå litium. Når prisen i verden faller, merkes det med en gang hjemme.", f: F.flyt(["Prisen på kobber faller", "Staten får mindre penger", "Mindre til skole og sykehus"]) },
    { t: "Litium finnes i saltslettene der tre land møtes. Å ha mye er ikke det samme som å produsere mye.", f: F.soyler([["Argentina", 28], ["Bolivia", 23], ["Chile", 13]], { enhet: "millioner tonn (USGS 2026)" }) },
    { t: "Slik hentes litium ut av en saltslette: Saltlaken pumpes opp i bassenger og får stå i sola i over et år. Det er billig, men vannet forsvinner ut i lufta. Derfor spør folk som bor der: <¿Quién gana y quién pierde?>", f: F.bilde("es-salar", { navn: true }) },
    { t: "Når det ikke er viktig hvem som gjør noe, bruker du <se>. Verbet retter seg etter tingen.", f: linjer([[["Se cultiva", "bla", "én ting"], "el café."], [["Se exportan", "oransje", "flere ting"], "los sacos."]]) },
    { t: "Følg en vare, og du ser hvem som får pengene. Her kan du øve på <se>: <Se recoge, se seca, se envía y se bebe.> Mesteparten av prisen på koppen kommer til etter at kaffen har forlatt gården.", f: F.bilde("es-cafetal", { navn: true }) },
    { t: "Slik snakker du om tall som endrer seg:", f: tab([["Spansk", "Norsk"], ["<subir · bajar>", "gå opp · gå ned"], ["<el doble que antes>", "dobbelt så mye som før"], ["<un tercio de>", "en tredel av"], ["<cada vez más caro>", "stadig dyrere"], ["<cuanto más …, menos …>", "jo mer …, desto mindre …"]]) },
    { t: "De fleste sakene har to sider. <Por un lado, el turismo da trabajo. Por otro, sube los alquileres.> Turisme gir jobber, og den gjør det dyrere å bo." }
  ],
  oppgave: medBilde(BEC, grader([
    [ECO.par(4), ECO.b, forst(ECS, 0, 10), B.fyll(ECB), les(ECT)],
    [ECO.par(5), ECO.a, forst(ECS, 2, 16), B.fyll(ECB), ECV.bygg, replikk(ECR), les(ECT)],
    [ECD.par(4), av(ECS), av(ECS), B.velg(ECB), ECV.bygg, replikk(ECR), les(ECT)],
    [ECD.b, av(ECS), B.rett(ECB), B.bygg(ECB), ECV.skriv, replikk(ECR), les(ECT)],
    [ECD.a, av(ECS), B.rett(ECB), B.flere(ECB), ECV.skriv, ECV.skriv, les(ECT)]])) });
}
