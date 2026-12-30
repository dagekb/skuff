/* Skolen: spansk, 10. trinn. Fortelle om det som har skjedd. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-10.js. */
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
const ferd = f => ferdighet({ fag: "spansk", trinn: 10, ...f, forklar: () => f.forklar().map(x => ({ ...x, t: e(x.t) })), oppgave: (n, r) => vask(f.oppgave(n, r)), ...(f.rask ? { rask: (r, n) => dyp(f.rask(r, n)) } : {}) });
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
const ordhjelp = h => h ? `<p lang="nb" style="font-size:15px;line-height:1.5;margin:4px 0 10px;padding:6px 10px;border-left:4px solid var(--kant)">${T(e("**Ordhjelp:** " + h))}</p>` : undefined;
// Linjer som begynner med + er rader i en tabell
// Grad 1 får de letteste spørsmålene til en tekst, grad 5 de vanskeligste
const velgSp = (r, q, n, k = 4) => { const b = Math.min(q.length, k + 1), s = Math.round((n - 1) / 4 * (q.length - b)), i = r.trekk(Array.from({ length: b }, (_, j) => s + j), Math.min(k, b)); return q.filter((_, j) => i.includes(j)); };
const medArk = l => (r, n) => { const x = r.av(l), q = lesSp(velgSp(r, x.q, n, 1)[0], true); return { ...q, fig: F.ark(x.x.split(/\n\s*\n/).map(p => p.split("\n").map(z => z ? `{es:${z}}` : "").join("\n")).join("\n\n"), { tittel: `{es:${x.tittel}}` }) + (ordhjelp(x.hjelp) || "") }; };
const leseopp = (l, ekstra, vb = 5) => (n, r) => { if (ekstra && r.sjanse(.25)) return r.av([].concat(ekstra))(r, n); const k = Math.round((n - 1) / 4 * (l.length - vb)), x = r.av(l.slice(k, k + vb)); return { passasje: { tittel: x.tittel, tekst: x.x, fig: (x.tab.length ? F.tabell(x.tab.map((q, i) => q.map(y => `{es:${i ? y : `**${y}**`}}`))) : "") + (ordhjelp(x.hjelp) || "") || undefined, ...ES }, deler: velgSp(r, x.q, n).map(q => lesSp(q, true)) }; };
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
const tab = (l, o) => F.tabell(l.map(r => r.map(e)), o);
// Glosetrening blandet med egne oppgaver: andel er hvor ofte de egne kommer
const glose = (G, egne, andel = .4) => { const g = grader(egne); return (n, r) => r.sjanse(andel) ? g(n, r) : F.es.gloser(G, n, r); };

/* ==================== Fortelle om det som har skjedd ==================== */
const TIDORD = { par: "Koble tidsuttrykket til betydningen.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" };
const RIND = {
  ar: "Regelrette verb på <-ar> i indefinido: <-é, -aste, -ó, -amos, -asteis, -aron>.",
  er: "Regelrette verb på <-er> og <-ir> i indefinido: <-í, -iste, -ió, -imos, -isteis, -ieron>.",
  aks: "Aksenten avgjør: <hablo> er «jeg snakker», <habló> er «hun snakket». Trykket ligger på den siste vokalen i fortid.",
  skr: "I yo-formen skifter noen verb bokstav så lyden blir den samme: <-car> blir <-qué>, <-gar> blir <-gué> og <-zar> blir <-cé>.",
  y: "Mellom to vokaler blir <i> til <y> i tredje person: <leyó, leyeron>.",
  nos: "Verb på <-ar> og <-ir> har samme <nosotros>-form i nåtid og fortid (<hablamos, vivimos>), og da viser tidsuttrykket hva som menes. Verb på <-er> skiller: <comemos> (nåtid), <comimos> (fortid)."
};
const IND = bank(`Ayer [hablé|hablo|habló] con mi abuela. | I går snakket jeg med bestemoren min. | ar | hablar
Anoche [cené|ceno|cenó] en casa de Ana. | I går kveld spiste jeg middag hjemme hos Ana. | ar | cenar
El sábado Lucía [compró|compra|compré] unas zapatillas. | På lørdag kjøpte Lucía et par joggesko. | ar | comprar
¿[Trabajaste|Trabajas|Trabajé] ayer? | Jobbet du i går? | ar | trabajar
Ayer [comí|como|comió] una tortilla enorme. | I går spiste jeg en diger tortilla. | er | comer
Mateo [escribió|escribe|escribí] un mensaje anoche. | Mateo skrev en melding i går kveld. | er | escribir
Mis primos [vivieron|viven|vivió] dos años en Perú. | Fetterne mine bodde to år i Peru. | er | vivir
El año pasado [visitamos|visitáis|visitaron] Granada. | I fjor besøkte vi Granada. | ar | visitar
¿A qué hora [saliste|sales|salí] de casa ayer? | Når dro du hjemmefra i går? | er | salir
Los chicos [bailaron|bailan|bailó] toda la noche. | Guttene danset hele natta. | ar | bailar
Camila [aprendió|aprende|aprendí] a tocar la guitarra en 2020. | Camila lærte å spille gitar i 2020. | er | aprender
Ayer mi hermano [perdió|pierde|perdí] el móvil. | I går mistet broren min mobilen. | er | perder
La semana pasada [vendimos|vendisteis|vendieron] la bici. | Forrige uke solgte vi sykkelen. | er | vender
¿[Entendisteis|Entendéis|Entendió] la película de ayer? | Skjønte dere filmen i går? | er | entender | Entendieron
Anoche [volví|vuelvo|volvió] a casa muy tarde. | I går kveld kom jeg veldig sent hjem. | er | volver
El partido [empezó|empieza|empecé] a las ocho y terminó a las diez. | Kampen begynte klokka åtte og sluttet klokka ti. | aks |
Mi abuelo [trabajó|trabajo|trabajé] cuarenta años en el puerto. | Bestefaren min jobbet i førti år på havna. | aks | trabajar
Ella me [llamó|llamo|llamé] desde el aeropuerto. | Hun ringte meg fra flyplassen. | aks | llamar
Ayer [busqué|buscé|busco] las llaves por toda la casa. | I går lette jeg etter nøklene i hele huset. | skr | buscar
Anoche [llegué|llegé|llego] a casa a las once. | I går kveld kom jeg hjem klokka elleve. | skr | llegar
El domingo [jugué|jugé|juego] al baloncesto con Thiago. | På søndag spilte jeg basket med Thiago. | skr | jugar
El lunes [empecé|empezé|empiezo] un curso de fotografía. | På mandag begynte jeg på et fotokurs. | skr | empezar
Ayer [saqué|sacé|saco] una buena nota en matemáticas. | I går fikk jeg en god karakter i matte. | skr | sacar
[Pagué|Pagé|Pago] las entradas la semana pasada. | Jeg betalte billettene forrige uke. | skr | pagar
En la fiesta [toqué|tocé|toco] el piano delante de todos. | På festen spilte jeg piano foran alle. | skr | tocar
Mi padre [leyó|leió|lee] el periódico y no dijo nada. | Faren min leste avisa og sa ingenting. | y | leer
Ayer mis amigos no [creyeron|creieron|creen] mi historia. | I går trodde ikke vennene mine på historien min. | y | creer
Hugo [se cayó|se caió|se cae] de la bici el martes. | Hugo falt av sykkelen på tirsdag. | y | caerse
Ayer [nos levantamos|nos levantaron|se levantamos] a las siete. | I går sto vi opp klokka sju. | nos | levantarse
El verano pasado [comimos|comisteis|comieron] pescado casi todos los días. | I fjor sommer spiste vi fisk nesten hver dag. | nos | comer
¿Dónde [conociste|conoces|conocí] a tu mejor amiga? | Hvor ble du kjent med bestevenninnen din? | er | conocer
Mis padres [se conocieron|se conocen|se conoció] en un tren en 2005. | Foreldrene mine møttes på et tog i 2005. | er | conocerse
El camarero nos [recomendó|recomienda|recomendé] el pescado, y le hicimos caso. | Kelneren anbefalte oss fisken, og vi hørte på ham. | aks | recomendar
Ayer [abrieron|abren|abrió] una librería nueva en mi calle. | I går åpnet de en ny bokhandel i gata mi. | er | abrir
¿Qué te [regalaron|regalan|regaló] tus abuelos? | Hva fikk du i gave av besteforeldrene dine? | ar | regalar
[Navegué|Navegé|Navego] dos horas por internet y no encontré nada. | Jeg surfet to timer på nettet og fant ingenting. | skr | navegar`, RIND, "Finn først ut hvem som gjorde det, og se så på tidsuttrykket.");
const INDO = OV(obank(`Jeg jobbet i går. | (Yo) trabajé ayer. | trabajo/trabajó
I går snakket jeg med Ana. | Ayer (yo) hablé con Ana. = (Yo) hablé ayer con Ana. = Hablé con Ana ayer. | habló/hablo
Vi spiste på en restaurant. | (Nosotros) comimos en un restaurante. | comieron/comisteis
Lucía kjøpte en bok i går. | Lucía compró un libro ayer. = Lucía compró ayer un libro. = Ayer compró Lucía un libro. = Ayer compró un libro Lucía. | compré/compra
Skrev du meldingen? | ¿(Tú) escribiste el mensaje? = ¿Escribiste tú el mensaje? | escribió/escribes
De bodde i Madrid i to år. | (Ellos) vivieron dos años en Madrid. = (Ellos) vivieron en Madrid (durante) dos años. | viven/vivió
Jeg kom sent i går. | (Yo) llegué tarde ayer. = Ayer (yo) llegué tarde. | llego/llegó || <llegar> blir <llegué>: u-en holder på g-lyden.
Broren min mistet nøklene. | Mi hermano perdió las llaves. = Mi hermano perdió sus llaves. | pierde/perdí
Vi danset hele natta. | (Nosotros) bailamos toda la noche. = Toda la noche bailamos. | bailaron/todo
Hva spiste du i går? | ¿Qué comiste (tú) ayer? = ¿Ayer qué comiste? | comes/comió
I fjor lærte jeg å svømme. | El año pasado (yo) aprendí a nadar. = (Yo) aprendí a nadar el año pasado. | aprendió/nado
Foreldrene mine solgte bilen forrige uke. | Mis padres vendieron [el/su] [coche/carro/auto] la semana pasada. = Mis papás vendieron el [carro/auto] la semana pasada. | vendió/venden
Jeg begynte å studere spansk i 2024. | (Yo) [empecé/comencé] a [estudiar/aprender] español en 2024. = En 2024 (yo) [empecé/comencé] a [estudiar/aprender] español. | empezé/empezó || <empezar> blir <empecé>: z blir til c foran e.
Mateo leste hele boka. | Mateo leyó todo el libro. = Mateo leyó el libro [entero/completo]. | lee/leí
Ringte dere i går kveld? | ¿(Vosotros) llamasteis anoche? = ¿Llamaron (ustedes) anoche? = ¿Ustedes llamaron anoche? = ¿Anoche [llamasteis/llamaron]? | llamáis/llamó
Jeg lette etter deg på festen. | Te busqué en la fiesta. = Yo te busqué en la fiesta. | buscé/busco || <buscar> blir <busqué>.`), "indefinido");
const IVERB = n => ["hablar comprar cenar trabajar visitar bailar", "comer escribir vivir aprender hablar salir abrir", "llamar beber viajar recibir perder volver", "buscar llegar jugar empezar leer sacar", "leer creer tocar pagar almorzar levantarse conocer navegar"][n - 1].split(" ");
const INDS = GR(gruppebank(`Nåtid (presente) | hablo ; come ; escribes ; viven ; compra ; bebes ; sale ; trabajan ; llego ; juegas || Trykket ligger på stammen.
Fortid (indefinido) | hablé ; comió ; escribiste ; vivieron ; compró ; bebisteis ; salió ; trabajaron ; llegué ; jugaste || Trykket ligger på endelsen.`), { sorter: "Nåtid eller fortid? Sorter verbene.", hvilke: "Hvilke former er **#**?" }, "Se på endelsen og på aksenten.");
ferd({ id: "es10-indefinido", kap: "Fortelle om det som har skjedd", navn: "Fortid: indefinido", ikon: "-é -í", om: "Fortell hva du gjorde i går, med regelrette verb.",
  forklar: () => [
    { t: "**Indefinido** (<pretérito indefinido>) er fortiden du bruker når noe skjedde og ble ferdig: <Ayer hablé con Ana> (i går snakket jeg med Ana). På norsk sier vi «snakket», «spiste», «bodde».", f: tidslinje([[22, "Ayer hablé con Ana.", "bla", "over"]]) },
    { t: "Ta bort <-ar> og sett på endelsen. Legg merke til aksenten på <yo> og <él/ella>: der ligger trykket på den siste vokalen.", f: F.es.skjema("hablar", "indefinido") },
    { t: "Verb på <-er> og <-ir> har samme endelser, så det er bare to sett å lære.", f: F.es.skjema("comer", "indefinido") },
    { t: "Aksenten er ikke pynt. Den skiller mellom to setninger med helt ulik betydning:", f: linjer([[["Hablo", "bla", "jeg snakker"], "con el profesor."], [["Habló", "rod", "hun/han snakket"], "con el profesor."]]) },
    { t: "Noen verb skifter bokstav i <yo>-formen. Lyden skal være den samme foran <e>. Bare <yo> er berørt: <tú buscaste, él llegó, ella empezó>.", f: tab([["Verb", "yo", "Hvorfor"], ["<buscar>", "**<busqué>**", "c foran e uttales som i <cena>, ikke som k"], ["<llegar>", "**<llegué>**", "g foran e uttales som j i <José>, ikke som g"], ["<empezar>", "**<empecé>**", "z skrives nesten aldri foran e"]]) },
    { t: "Tidsuttrykkene hjelper deg: <ayer> (i går), <anoche> (i går kveld), <la semana pasada> (forrige uke), <el año pasado> (i fjor), <en 2020>. Sier du hva du gjorde på et slikt tidspunkt, er det indefinido.", f: feilrett([["Ayer hablo con Ana.", "Ayer hablé con Ana."]]) }
  ],
  oppgave: grader([[B.fyll(IND), (r, n) => F.es.boying(IVERB(n), "indefinido", n, r), INDS.sorter(2, 3), B.velg(IND)], [B.fyll(IND), (r, n) => F.es.boying(IVERB(n), "indefinido", n, r), INDS.hvilke, INDO.bygg, B.velg(IND)], [B.skriv(IND, "indefinido"), (r, n) => F.es.boying(IVERB(n), "indefinido", n, r), B.finn(IND), INDO.bygg, B.fylle(IND)], [B.skriv(IND, "indefinido"), (r, n) => F.es.boying(IVERB(n), "indefinido", n, r), B.rett(IND), INDO.bygg, INDO.skriv], [B.rett(IND), INDO.skriv, B.skriv(IND, "indefinido"), B.flere(IND), (r, n) => F.es.boying(IVERB(n), "indefinido", n, r)]]),
  rask: B.rask(IND) });

/* ---------- Uregelrett indefinido ---------- */
const RUR = {
  fui: "<Ser> og <ir> er like i indefinido: <fui, fuiste, fue, fuimos, fuisteis, fueron>. Sammenhengen viser om det betyr «var» eller «dro».",
  hacer: "<Hacer>: <hice, hiciste, hizo, hicimos, hicisteis, hicieron>. Merk z-en i <hizo>.",
  tener: "<Tener> får stammen <tuv->: <tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron>.",
  estar: "<Estar> får stammen <estuv->: <estuve, estuviste, estuvo …>.",
  poder: "<Poder> får stammen <pud->: <pude, pudiste, pudo …>.",
  poner: "<Poner> får stammen <pus->: <puse, pusiste, puso …>.",
  venir: "<Venir> får stammen <vin->: <vine, viniste, vino …>.",
  querer: "<Querer> får stammen <quis->: <quise, quisiste, quiso …>.",
  saber: "<Saber> får stammen <sup->, og betyr da ofte «fikk vite»: <supe, supiste, supo …>.",
  decir: "<Decir>: <dije, dijiste, dijo, dijimos, dijisteis, dijeron>. Merk at det heter <dijeron>, ikke <dijieron>.",
  traer: "<Traer>: <traje, trajiste, trajo, trajimos, trajisteis, trajeron>.",
  dar: "<Dar> og <ver> er korte og uten aksent: <di, diste, dio> og <vi, viste, vio>.",
  i: "Verb på <-ir> som skifter vokal, gjør det bare i tredje person: <pidió, sintieron, durmió>. De andre formene er som vanlig: <pedí, sentimos, dormiste>.",
  aks: "De uregelrette formene har ikke aksent: <tuvo, hizo, dijo, vino>."
};
const INU = bank(`Ayer [fui|voy|fue] al cine. | I går dro jeg på kino. | fui | ir
El sábado [fuimos|vamos|fueron] a la playa. | På lørdag dro vi til stranda. | fui | ir
La fiesta [fue|es|fui] genial. | Festen var kjempebra. | fui | ser
¿Qué [hiciste|haces|hice] el fin de semana? | Hva gjorde du i helga? | hacer | hacer
Ayer no [hice|hago|hizo] los deberes. | I går gjorde jeg ikke leksene. | hacer | hacer
Anoche [tuve|tengo|tuvo] un sueño muy raro. | I natt hadde jeg en veldig rar drøm. | tener | tener
El lunes Lucía [tuvo|tiene|tuve] un examen. | På mandag hadde Lucía en prøve. | tener | tener
[Estuve|Estoy|Estuvo] tres días en Bogotá. | Jeg var tre dager i Bogotá. | estar | estar
Ayer [vi|veo|vio] un accidente en la calle. | I går så jeg en ulykke på gata. | dar | ver
Mis tíos me [dieron|dan|dio] veinte euros. | Tanten og onkelen min ga meg tjue euro. | dar | dar
Mateo no [pudo|puede|pude] venir ayer. | Mateo kunne ikke komme i går. | poder | poder
¿Con quién [viniste|vienes|vine] a la fiesta? | Hvem kom du sammen med på festen? | venir | venir
Mi madre [hizo|hize|hace] una tarta para mi cumpleaños. | Moren min lagde en kake til bursdagen min. | hacer | hacer
¿Dónde [pusiste|pones|puse] mis gafas anoche? | Hvor la du brillene mine i går kveld? | poner | poner
Mis amigos [trajeron|traen|trajieron] pizza a mi casa. | Vennene mine tok med pizza hjem til meg. | traer | traer
Anoche los niños no [quisieron|quieren|quiso] cenar. | I går kveld ville ikke barna spise middag. | querer | querer
El profesor nos [dijo|dice|dije] la verdad ayer. | Læreren fortalte oss sannheten i går. | decir | decir
Mis abuelos [vinieron|vienen|vinió] a vernos en Navidad. | Besteforeldrene mine kom og besøkte oss i jula. | venir | venir
[Tuvimos|Tenemos|Tuvieron] que correr para coger el tren. | Vi måtte løpe for å rekke toget. | tener | tener
Ellos [dijeron|dijieron|dicen] que no, y se fueron. | De sa nei, og så dro de. | decir | decir
Camila [pidió|pedió|pide] una sopa, y yo, una ensalada. | Camila bestilte en suppe, og jeg en salat. | i | pedir
Anoche mi hermana [durmió|dormió|duerme] en el sofá. | I natt sov søsteren min på sofaen. | i | dormir
Lo [supe|sé|supo] ayer, cuando me llamó Ana. | Jeg fikk vite det i går, da Ana ringte meg. | saber | saber
¿Por qué no me [dijisteis|decís|dijo] nada ayer? | Hvorfor sa dere ikke noe til meg i går? | decir | decir | dijeron
Los dos equipos [fueron|son|fue] muy buenos, pero ganamos nosotros. | Begge lagene var veldig gode, men vi vant. | fui | ser
Al final no [hubo|hay|hubieron] concierto. | Til slutt ble det ingen konsert. | haber | haber
Mi abuelo [murió|morió|muere] en 2019. | Bestefaren min døde i 2019. | i | morir
La profesora [se puso|se pone|se pusó] muy contenta con el regalo. | Læreren ble veldig glad for gaven. | poner | ponerse
Nos [sentimos|sentieron|sintimos] muy tristes cuando se fue. | Vi følte oss veldig triste da hun dro. | i | sentir
¿Quién [trajo|trae|trayó] los refrescos el sábado? | Hvem tok med brusen på lørdag? | traer | traer
En 1492 Colón [llegó|llega|llegué] a América y todo cambió. | I 1492 kom Columbus til Amerika, og alt forandret seg. | ar | llegar
[Quise|Quiero|Quiso] llamarte, pero no tenía batería. | Jeg ville ringe deg, men jeg hadde ikke strøm. | querer | querer`, { ...RUR, haber: "<Hay> blir <hubo> i indefinido. Formen er alltid entall, akkurat som <hay>.", ar: RIND.ar }, "Dette er et uregelrett verb. Hvilken stamme har det i fortid?");
const INUO = OV(obank(`I går dro jeg på kino. | Ayer (yo) fui al cine. = (Yo) fui al cine ayer. = Fui ayer al cine. | fue/voy
Hva gjorde du i går? | ¿Qué hiciste ayer? | hizo/haces
Festen var kjempebra. | La fiesta [fue/estuvo] [genial/estupenda/fantástica/buenísima/increíble/fenomenal]. = La fiesta [fue/estuvo] muy buena. | fui/es || <Fue genial> og <estuvo genial> er like riktige når du sier hvordan festen var.
Jeg hadde en prøve på mandag. | (Yo) tuve [un examen/una prueba] el lunes. = El lunes (yo) tuve [un examen/una prueba]. = Tuve el lunes un examen. | tuvo/tengo
Vi var i Peru i to uker. | (Nosotros) estuvimos dos semanas en Perú. = (Nosotros) estuvimos en Perú (durante) dos semanas. | estuvieron/fueron
De kom ikke i går. | (Ellos) no vinieron ayer. | vino/vienen
Jeg så en god film. | (Yo) vi una película buena. = (Yo) vi una buena película. = (Yo) vi una [película/peli] muy buena. = Vi una buena peli. | vio/veo
Faren min lagde middag. | Mi [padre/papá] [hizo/preparó/cocinó] la cena. | hice/hace
Jeg kunne ikke sove. | No pude dormir. = Yo no pude dormir. | pudo/puedo
Hva sa læreren? | ¿Qué dijo [el profesor/la profesora/el maestro/la maestra]? | dije/dice
Vi måtte vente i to timer. | (Nosotros) tuvimos que esperar (durante) dos horas. | tuvieron/tenemos
Besteforeldrene mine ga meg en klokke. | Mis abuelos me [dieron/regalaron] un reloj. | dio/di
Amina tok med kaffe til alle. | Amina trajo café [para/a] todos. | trae/traje
Hvor la du nøklene? | ¿Dónde [pusiste/dejaste] las llaves? | puso/pones
Han bestilte en tortilla og et glass vann. | (Él) pidió una tortilla y un vaso de agua. | pidí/pide || <Pedir> skifter vokal i tredje person: <pidió>.
De sa at de ikke ville komme. | (Ellos) dijeron que no querían venir. | dijieron/dicen || Det heter <dijeron>, uten i.`), "indefinido");
const UVERB = n => ["ir ser hacer tener", "ir hacer tener estar ver dar", "poder venir poner decir querer estar", "decir traer saber pedir dormir hacer", "traer pedir sentirse decir morir ponerse servir venir"][n - 1].split(" ");
const UPAR = PAR(parbank(`fui = jeg var, jeg dro
hizo = hun gjorde
tuvimos = vi hadde
dijeron = de sa
pude = jeg kunne
vinieron = de kom
viste = du så
estuvo = han var (et sted)
puse = jeg satte, jeg la
trajo = hun tok med
dimos = vi ga
quisisteis = dere ville
supe = jeg fikk vite
hiciste = du gjorde
pidieron = de bestilte
durmió = hun sov
dijiste = du sa
hubo = det var, det ble`), { par: "Koble formen til betydningen.", a: "Hvilken form betyr dette?", b: "Hva betyr formen?" });
const USTAM = PAR(parbank(`tuvo = tener
hizo = hacer
dijo = decir
puso = poner
pudo = poder
vino = venir
quiso = querer
supo = saber
estuvo = estar
trajo = traer
vio = ver
dio = dar
pidió = pedir`), { par: "Hvilket verb kommer formen fra?", a: "Hvilken form hører til dette verbet?", b: "Hvilken infinitiv hører til?" }, "", "Se på den første bokstaven og på vokalen i stammen.");
const UFUI = lytt(`Mi hermano fue médico durante cuarenta años. | Hva betyr <fue> her? | Han var | Han dro | Han ble født | Han gjorde || Etter <fue> kommer et yrke, så det er <ser>.
Mi hermano fue al médico ayer. | Hva betyr <fue> her? | Han dro | Han var | Han ventet | Han så || <Fue al …>: Etter <fue> kommer et sted, så det er <ir>.
El viaje fue muy largo, pero la comida fue estupenda. | Hva var bra med reisen? | Maten | Lengden | Hotellet | Været || <La comida fue estupenda>.
No fuimos en coche, fuimos en tren. | Hvordan reiste de? | Med tog | Med bil | Med buss | Til fots || <No fuimos en coche>.
Tuve que quedarme en casa porque mi hermana se puso enferma. | Hvorfor ble personen hjemme? | Søsteren ble syk | Personen ble syk | Søsteren kom på besøk | Det regnet || <Mi hermana se puso enferma>.
Quisimos entrar, pero no nos dejaron porque llegamos sin entradas. | Hvorfor kom de ikke inn? | De hadde ikke billetter | De kom for sent | De var for unge | Det var fullt || <Sin entradas> = uten billetter.
Dijo que vino solo, pero yo lo vi con dos chicas. | Hva er problemet? | Historien stemmer ikke | Personen kom for sent | Ingen kom | Jentene ble sinte || Han sa at han kom alene, men han ble sett med to jenter.
Hicimos la reserva para cuatro, pero al final vinieron seis. | Hvor mange kom? | Seks | Fire | To | Ti || <Al final vinieron seis>.`);
ferd({ id: "es10-indefuregel", kap: "Fortelle om det som har skjedd", navn: "Uregelrett fortid", ikon: "fui", om: "Fui, hice, tuve, estuve og de andre du trenger hver dag.",
  forklar: () => [
    { t: "De vanligste verbene er uregelrette i fortid, akkurat som på norsk (gå – gikk, si – sa). Lær dem i hele setninger. Først de to viktigste: <ser> (være) og <ir> (dra) er **helt like** i indefinido.", f: F.es.skjema("ir", "indefinido") },
    { t: "Hvordan ser man forskjell? Se hva som kommer etter.", f: linjer([["Ayer", ["fui a", "bla", "dro til"], "Madrid."], ["La película", ["fue", "gronn", "var"], "muy buena."]]) },
    { t: "En stor gruppe får **ny stamme**, men samme endelser: <-e, -iste, -o, -imos, -isteis, -ieron>. Ingen av dem har aksent.", f: tab([["Verb", "Ny stamme", "yo", "él, ella"], ["<tener>", "tuv-", "<tuve>", "<tuvo>"], ["<estar>", "estuv-", "<estuve>", "<estuvo>"], ["<poder>", "pud-", "<pude>", "<pudo>"], ["<poner>", "pus-", "<puse>", "<puso>"], ["<venir>", "vin-", "<vine>", "<vino>"], ["<querer>", "quis-", "<quise>", "<quiso>"]]) },
    { t: "<Hacer>, <decir> og <traer> ligner. Pass på <hizo> med z, og på <dijeron> og <trajeron>, som mister i-en.", f: tab([["", "hacer", "decir", "traer"], ["<yo>", "<hice>", "<dije>", "<traje>"], ["<tú>", "<hiciste>", "<dijiste>", "<trajiste>"], ["<él, ella>", "**<hizo>**", "<dijo>", "<trajo>"], ["<ellos>", "<hicieron>", "**<dijeron>**", "**<trajeron>**"]]) },
    { t: "Verb på <-ir> som skifter vokal i nåtid, skifter også i fortid, men bare for <él/ella> og <ellos>: <pedí, pidió, pidieron>. <Dormí, durmió, durmieron>." },
    { t: "Slik høres det ut når noen spør deg om helga:", f: prat([["Lucía", "¿Qué hiciste el fin de semana?"], ["Jonas", "Fui a una cabaña con mi familia. ¿Y tú?"], ["Lucía", "Yo no pude salir. Tuve que estudiar."]], ["Hva gjorde du i helga?", "Jeg dro på hytta med familien. Og du?", "Jeg kunne ikke gå ut. Jeg måtte lese til prøve."]) }
  ],
  oppgave: grader([[B.fyll(INU), UPAR.par(4), UPAR.b, B.velg(INU), (r, n) => F.es.boying(UVERB(n), "indefinido", n, r)], [B.fyll(INU), UPAR.par(5), USTAM.b, INUO.bygg, UFUI, (r, n) => F.es.boying(UVERB(n), "indefinido", n, r)], [B.skriv(INU, "indefinido"), USTAM.a, INUO.bygg, UFUI, B.finn(INU), (r, n) => F.es.boying(UVERB(n), "indefinido", n, r)], [B.skriv(INU, "indefinido"), B.rett(INU), INUO.skriv, INUO.bygg, (r, n) => F.es.boying(UVERB(n), "indefinido", n, r)], [B.rett(INU), INUO.skriv, B.fylle(INU, 3), B.skriv(INU, "indefinido"), (r, n) => F.es.boying(UVERB(n), "indefinido", n, r)]]),
  rask: B.rask(INU) });

/* ---------- Imperfecto ---------- */
const RIM = {
  ar: "Verb på <-ar> i imperfecto: <-aba, -abas, -aba, -ábamos, -abais, -aban>.",
  er: "Verb på <-er> og <-ir> i imperfecto: <-ía, -ías, -ía, -íamos, -íais, -ían>.",
  ser: "<Ser> er uregelrett: <era, eras, era, éramos, erais, eran>.",
  ir: "<Ir> er uregelrett: <iba, ibas, iba, íbamos, ibais, iban>.",
  ver: "<Ver> beholder e-en: <veía, veías, veía …>.",
  habia: "<Hay> blir <había> i imperfecto. Det er alltid entall: <había dos perros>."
};
const IMP = bank(`De pequeño [jugaba|juego|jugabas] al fútbol todos los días. | Da jeg var liten, spilte jeg fotball hver dag. | ar | jugar
Antes mi abuela [vivía|vive|vivían] en el campo. | Før bodde bestemoren min på landet. | er | vivir
Cuando [era|soy|es] niña, tenía un gato negro. | Da jeg var barn, hadde jeg en svart katt. | ser | ser
En aquella época no [había|hay|habían] móviles. | På den tida fantes det ikke mobiler. | habia | haber
Mi abuelo siempre [llevaba|lleva|llevé] sombrero. | Bestefaren min gikk alltid med hatt. | ar | llevar
Todos los veranos [íbamos|vamos|ibamos] a la playa. | Hver sommer dro vi til stranda. | ir | ir
Antes me [gustaba|gusta|gustaban] el fútbol, ahora prefiero el baloncesto. | Før likte jeg fotball, nå foretrekker jeg basket. | ar | gustar
Mi colegio [era|es|eras] muy pequeño. | Skolen min var veldig liten. | ser | ser
Cuando tenía seis años, [leía|leo|leían] cómics todas las noches. | Da jeg var seks år, leste jeg tegneserier hver kveld. | er | leer
¿Dónde [vivías|vives|vivía] tú antes? | Hvor bodde du før? | er | vivir
La casa [tenía|tiene|tenías] un jardín enorme. | Huset hadde en diger hage. | er | tener
Los domingos [comíamos|comemos|comían] en casa de mis abuelos. | På søndager spiste vi hjemme hos besteforeldrene mine. | er | comer
Mis padres [trabajaban|trabajan|trabajaba] mucho en aquella época. | Foreldrene mine jobbet mye på den tida. | ar | trabajar
De pequeña, Camila [quería|quiere|querías] ser astronauta. | Da Camila var liten, ville hun bli astronaut. | er | querer
Los sábados [veíamos|vemos|víamos] películas en el sofá. | På lørdager så vi film i sofaen. | ver | ver
¿Qué [hacías|haces|hacían] cuando no había internet, abuelo? | Hva gjorde du da det ikke fantes internett, bestefar? | er | hacer | hacía
[Hacía|Hace|Hacías] sol y los pájaros cantaban. | Sola skinte, og fuglene sang. | er | hacer
Mi hermana y yo [éramos|somos|eramos] muy tímidas. | Søsteren min og jeg var veldig sjenerte. | ser | ser
Todas las mañanas Lucía [cogía|coge|cogían] el autobús a las siete. | Hver morgen tok Lucía bussen klokka sju. | er | coger
En el pueblo [había|habían|hay] dos bares y una iglesia. | I landsbyen var det to barer og en kirke. | habia | haber
Antes mucha gente [escribía|escribe|escribían] cartas a mano. | Før skrev mange folk brev for hånd. | er | escribir
¿A qué [jugabais|jugáis|jugaban] vosotros en el recreo? | Hva lekte dere i friminuttet? | ar | jugar
Mi abuela me [contaba|cuenta|contaban] historias todas las noches. | Bestemoren min fortalte meg historier hver kveld. | ar | contar
Mis tíos [iban|van|ían] al trabajo en bicicleta. | Tanten og onkelen min syklet til jobben. | ir | ir
[Estábamos|Estamos|Estabamos] cansados y teníamos hambre. | Vi var slitne og sultne. | ar | estar
Yo no [sabía|sé|sabías] nada de España antes. | Jeg visste ingenting om Spania før. | er | saber
Vosotros siempre [llegabais|llegáis|llegaban] tarde a clase. | Dere kom alltid for sent til timen. | ar | llegar
[Eran|Era|Son] las tres de la madrugada y no podía dormir. | Klokka var tre om natta, og jeg fikk ikke sove. | ser | ser
Mientras mi padre cocinaba, nosotros [poníamos|ponemos|poniamos] la mesa. | Mens faren min lagde mat, dekket vi bordet. | er | poner
Cada vez que [veía|vía|veo] a mi primo, me reía mucho. | Hver gang jeg så fetteren min, lo jeg mye. | ver | ver`, RIM, "Er det en vane, eller hvordan noe var? Finn ut hvem det gjelder, og velg endelsen.");
const IMPO = OV(obank(`Før bodde jeg i Bergen. | Antes (yo) vivía en Bergen. = Yo antes vivía en Bergen. = (Yo) vivía en Bergen antes. = (Yo) vivía antes en Bergen. | vivo/viví
Da jeg var liten, hadde jeg en hund. | De [pequeño/pequeña/niño/niña/chico/chica] (yo) tenía un perro. = Cuando (yo) era [pequeño/pequeña/niño/niña/chico/chica], (yo) tenía un perro. = (Yo) tenía un perro cuando (yo) era [pequeño/pequeña/niño/niña/chico/chica]. = Tenía un perro de [pequeño/pequeña]. | tengo/tuve
Huset var stort. | La casa era grande. | es/fue
Hver sommer dro vi til fjellet. | Todos los veranos (nosotros) íbamos a [la montaña/las montañas]. = Cada verano (nosotros) íbamos a [la montaña/las montañas]. = Íbamos a la montaña cada verano. = Íbamos cada verano a la montaña. = Íbamos todos los veranos a la montaña. | vamos/iban
Det var mange mennesker på torget. | Había mucha gente en la plaza. = En la plaza había mucha gente. = Había muchas personas en la plaza. = En la plaza había muchas personas. | habían/hay || <Había> er alltid entall, og <gente> er entall på spansk.
Vi var veldig trøtte. | (Nosotros) estábamos muy cansados. = (Nosotras) estábamos muy cansadas. = Teníamos mucho sueño. | éramos/estamos || Tilstander: <estar>.
Lucía ville danse. | Lucía quería bailar. | quiere/baila
Før likte jeg ikke kaffe. | Antes no me gustaba el café. = No me gustaba el café antes. | gusta/gustaban
På søndager spiste vi hos bestemor. | Los domingos (nosotros) [comíamos/almorzábamos/cenábamos] en casa de [mi abuela/la abuela/nuestra abuela]. = Los domingos comíamos con [mi abuela/la abuela]. | comemos/comían
Hva het hunden din? | ¿Cómo se llamaba tu perro? = ¿Cuál era el nombre de tu perro? | llama/eras
Vennene mine spilte fotball hver dag. | Mis amigos [jugaban al/jugaban] fútbol todos los días. = Todos los días mis amigos [jugaban al/jugaban] fútbol. = Mis amigos [jugaban al/jugaban] fútbol cada día. = Mis amigos jugaban todos los días al fútbol. | juegan/jugaba || I Spania heter det <jugar al fútbol>. I Latin-Amerika sier mange <jugar fútbol>.
Klokka var ti, og jeg var hjemme. | Eran las diez y (yo) estaba en casa. | era/estuve || Klokka står i flertall: <eran las diez>.
Skolen min hadde ikke gymsal. | Mi [colegio/escuela/instituto] no tenía (un) gimnasio. = En mi [colegio/escuela/instituto] no había gimnasio. | tiene/tenían
Da jeg var barn, leste jeg mye. | Cuando (yo) era [niño/niña/pequeño/pequeña/chico/chica], (yo) leía mucho. = De [niño/niña/pequeño/pequeña/chico/chica] leía mucho. = Leía mucho cuando era [niño/niña/pequeño/pequeña]. | leo/leí`), "imperfecto");
const MVERB = n => ["hablar jugar comer vivir", "trabajar tener estar hacer vivir", "ser ir ver tener querer", "ser ir ver levantarse poder saber", "ir ver ser divertirse acostarse decir"][n - 1].split(" ");
const IMPG = GR(gruppebank(`Slik var det (imperfecto) | Siempre comíamos juntos. ; Era un niño muy tranquilo. ; Hacía mucho frío. ; Los lunes tenía clase de piano. ; De pequeña vivía en el campo. ; Mi abuelo llevaba barba. ; Todos los días íbamos al parque. ; Había mucha gente en la plaza. || Vaner, beskrivelser, vær og bakgrunn.
Dette skjedde (indefinido) | Ayer comí paella. ; El lunes perdí el tren. ; Nací en Oslo. ; Anoche vimos una película. ; En 2022 fuimos a Cuba. ; Lucía marcó un gol. ; Me llamó a las diez. ; El sábado conocí a Pablo. || Enkelthendelser som er ferdige.`), { sorter: "Forteller setningen hvordan det **pleide å være**, eller hva som **skjedde**?", hvilke: "Hvilke setninger passer til **#**?" }, "Kan du legge til «pleide å» på norsk? Da er det imperfecto.");
const IMPL = lytt(`Cuando yo era pequeña, no teníamos televisión. Escuchábamos la radio por la noche. | Hva gjorde familien om kvelden? | Hørte på radio | Så på TV | Leste aviser | Spilte kort || <Escuchábamos la radio por la noche.>
Mi abuelo iba a la escuela a pie. Caminaba una hora todos los días. | Hvordan kom bestefaren seg til skolen? | Han gikk | Han syklet | Han tok buss | Han red || <A pie> = til fots.
Antes vivíamos en un piso pequeño, pero tenía una terraza enorme. | Hva var stort? | Terrassen | Leiligheten | Kjøkkenet | Huset || <Una terraza enorme>.
De pequeño no me gustaba el pescado. Ahora me encanta. | Hva er sant nå? | Personen elsker fisk | Personen hater fisk | Personen spiser aldri fisk | Personen fisker || <Ahora me encanta.>
En verano hacía tanto calor que dormíamos en el balcón. | Hvor sov de om sommeren? | På balkongen | I hagen | I stua | På stranda || <Dormíamos en el balcón.>
En mi clase había treinta y cinco alumnos y solo una profesora. | Hvor mange elever var det? | 35 | 25 | 53 | 30 || <Treinta y cinco> = 35.
Los sábados mi padre hacía chocolate con churros mientras nosotros poníamos la mesa. | Hva gjorde barna? | Dekket bordet | Lagde churros | Sov | Vasket opp || <Poníamos la mesa> = vi dekket bordet.`);
ferd({ id: "es10-imperfecto", kap: "Fortelle om det som har skjedd", navn: "Fortid: imperfecto", ikon: "-aba -ía", om: "Fortell hvordan det var, og hva du pleide å gjøre.",
  forklar: () => [
    { t: "**Imperfecto** (<pretérito imperfecto>) er den andre fortiden. Den forteller hvordan noe **var** eller hva noen **pleide å gjøre**: <Antes vivía en Bergen> (før bodde jeg i Bergen).", f: tidslinje([[8, "Vivía en Bergen.", "gronn", "over", 45]]) },
    { t: "Endelsene er enkle. Verb på <-ar> får <-aba>. Merk aksenten på <nosotros>.", f: F.es.skjema("hablar", "imperfecto") },
    { t: "Verb på <-er> og <-ir> får <-ía>, med aksent hele veien.", f: F.es.skjema("vivir", "imperfecto") },
    { t: "Bare **tre verb** i hele språket er uregelrette i imperfecto: <ser>, <ir> og <ver>.", f: tab([["", "ser", "ir", "ver"], ["<yo>", "<era>", "<iba>", "<veía>"], ["<tú>", "<eras>", "<ibas>", "<veías>"], ["<él, ella>", "<era>", "<iba>", "<veía>"], ["<nosotros>", "<éramos>", "<íbamos>", "<veíamos>"], ["<vosotros>", "<erais>", "<ibais>", "<veíais>"], ["<ellos>", "<eran>", "<iban>", "<veían>"]]) },
    { t: "Bruk imperfecto når du snakker om:", f: bokser([["Vaner", "<Todos los días jugaba al fútbol.> (pleide å spille)", "bla"], ["Beskrivelser", "<La casa era vieja y tenía un jardín.>", "gronn"], ["Alder, klokke og vær", "<Tenía ocho años. Eran las diez. Hacía frío.>", "oransje"]]) },
    { t: "<Hay> (det finnes) blir <había>. Det bøyes ikke, selv om det er mange:", f: feilrett([["Habían muchos niños en el parque.", "Había muchos niños en el parque."]]) }
  ],
  oppgave: grader([[B.fyll(IMP), (r, n) => F.es.boying(MVERB(n), "imperfecto", n, r), IMPG.sorter(2, 2), IMPL], [B.fyll(IMP), (r, n) => F.es.boying(MVERB(n), "imperfecto", n, r), IMPG.sorter(2, 3), IMPL, IMPO.bygg], [B.skriv(IMP, "imperfecto"), (r, n) => F.es.boying(MVERB(n), "imperfecto", n, r), IMPO.bygg, IMPL, B.finn(IMP), IMPG.hvilke], [B.skriv(IMP, "imperfecto"), B.rett(IMP), IMPO.skriv, IMPO.bygg, IMPL, (r, n) => F.es.boying(MVERB(n), "imperfecto", n, r)], [B.rett(IMP), IMPO.skriv, B.fylle(IMP, 3), B.skriv(IMP, "imperfecto"), B.flere(IMP), (r, n) => F.es.boying(MVERB(n), "imperfecto", n, r)]]),
  rask: B.rask(IMP) });

/* ---------- Perfecto ---------- */
const RPE = {
  ar: "Perfecto er <haber> i nåtid + partisipp. Verb på <-ar> får <-ado>: <hablado>.",
  ir: "Perfecto er <haber> i nåtid + partisipp. Verb på <-er> og <-ir> får <-ido>: <comido, vivido>.",
  hab: "<Haber> bøyes etter person: <he, has, ha, hemos, habéis, han>. Partisippet er alltid likt.",
  ur: "Uregelrett partisipp: <hecho, visto, dicho, escrito, puesto, roto, abierto, vuelto, descubierto>.",
  plass: "Ingenting får stå mellom <he> og partisippet. <No, ya> og <me> kommer foran <he>, eller <ya> etter partisippet.",
  aks: "Etter vokal får partisippet aksent: <leído, creído, traído>."
};
const PER = bank(`Hoy [he comido|he comer|comido] en casa. | I dag har jeg spist hjemme. | ir | comer
¿[Has hablado|Has hablar|He hablado] con Ana esta mañana? | Har du snakket med Ana i dag tidlig? | ar | hablar
Esta semana Lucía [ha estudiado|he estudiado|ha estudiada] mucho. | Denne uka har Lucía lest mye. | hab | estudiar
Nunca [he viajado|tengo viajado|soy viajado] en avión. | Jeg har aldri reist med fly. | hab | viajar
[Hemos terminado|Hemos terminados|Han terminado] los deberes. | Vi har gjort ferdig leksene. | hab | terminar
¿Alguna vez [has estado|has sido|eres estado] en México? | Har du noen gang vært i Mexico? | ar | estar
Mis padres no [han llegado|son llegados|ha llegado] todavía. | Foreldrene mine har ikke kommet ennå. | hab | llegar
Todavía no [he hecho|he hacido|ha hecho] la cama. | Jeg har ikke redd opp senga ennå. | ur | hacer
¿[Habéis visto|Habéis veído|Hemos visto] mis gafas? | Har dere sett brillene mine? | ur | ver | Han visto
Hoy el profesor [ha dicho|ha decido|he dicho] algo muy interesante. | I dag har læreren sagt noe veldig interessant. | ur | decir
Mateo me [ha escrito|ha escribido|han escrito] tres veces hoy. | Mateo har skrevet til meg tre ganger i dag. | ur | escribir
¿Dónde [has puesto|has ponido|he puesto] las llaves? | Hvor har du lagt nøklene? | ur | poner
[Se ha roto|Se ha rompido|Es roto] la pantalla del móvil. | Mobilskjermen har gått i stykker. | ur | romperse
¿Quién [ha abierto|ha abrido|he abierto] la ventana? | Hvem har åpnet vinduet? | ur | abrir
Este año [hemos leído|hemos leido|hemos leyido] cinco libros en clase. | I år har vi lest fem bøker i timen. | aks | leer
Los niños ya [han vuelto|han volvido|ha vuelto] del parque. | Barna har alt kommet tilbake fra parken. | ur | volver
[No he visto|He no visto|He visto no] esa serie. | Jeg har ikke sett den serien. | plass |
[Ya lo he hecho|Lo he ya hecho|He lo ya hecho]. | Jeg har alt gjort det. | plass | | Lo he hecho ya
Hoy [me he levantado|he me levantado|he levantadome] a las seis. | I dag har jeg stått opp klokka seks. | plass | levantarse
Este verano [ha hecho|ha hacido|he hecho] muchísimo calor. | Denne sommeren har det vært veldig varmt. | ur | hacer
¿Por qué no me [has creído|has creido|has creyido]? | Hvorfor har du ikke trodd på meg? | aks | creer
Últimamente [nos hemos visto|nos hemos vistos|hemos nos visto] poco. | I det siste har vi sett lite til hverandre. | plass | verse
Mi hermana todavía no [se ha despertado|ha se despertado|es despertada]. | Søsteren min har ikke våknet ennå. | plass | despertarse
Vosotros nunca [habéis tenido|habéis tenidos|habíais teniendo] un perro, ¿verdad? | Dere har aldri hatt hund, ikke sant? | hab | tener
Lo siento, [se me ha olvidado|he me olvidado|se me olvidado] tu nombre. | Beklager, jeg har glemt navnet ditt. | plass |
Hoy no [ha venido|ha venidos|es venido] nadie a la reunión. | I dag har ingen kommet på møtet. | hab | venir
Camila y Andrés [han descubierto|han descubrido|ha descubierto] un café muy bonito. | Camila og Andrés har oppdaget en veldig fin kafé. | ur | descubrir
¿Qué [has traído|has traido|has traigo] para la cena? | Hva har du tatt med til middagen? | aks | traer`, RPE, "Perfecto har alltid to deler: en form av <haber> og et partisipp.");
const PART = PAR(parbank(`hecho = hacer
visto = ver
dicho = decir
escrito = escribir
puesto = poner
abierto = abrir
vuelto = volver
roto = romper
hablado = hablar
comido = comer
ido = ir
sido = ser
muerto = morir
descubierto = descubrir
leído = leer
traído = traer`), { par: "Koble partisippet til verbet.", a: "Hva er partisippet til dette verbet?", b: "Hvilket verb kommer partisippet fra?" }, "");
const PERO = OV(obank(`Jeg har spist. | (Yo) he comido. | ha/comer
Har du sett denne filmen? | ¿(Tú) has visto esta [película/peli]? = ¿Has visto tú esta película? | ha/veído
Vi har ikke vært i Spania. | (Nosotros) no hemos estado en España. | sido/han
Jeg har aldri spist paella. | (Yo) nunca he comido paella. = No he comido nunca paella. = No he comido paella nunca. = Jamás he comido paella. | ha/como || <Nunca> foran verbet trenger ikke <no>.
Hva har du gjort i dag? | ¿Qué has hecho hoy? = ¿Hoy qué has hecho? | hacido/ha
Foreldrene mine har kjøpt en ny bil. | Mis padres han comprado un [coche/carro/auto] nuevo. = Mis padres han comprado un nuevo [coche/carro/auto]. = Mis papás han comprado un [carro/auto] nuevo. | ha/comprar
Lucía har skrevet et brev. | Lucía ha escrito una carta. | escribido/han
Har dere gjort leksene? | ¿Habéis hecho los deberes? = ¿Han hecho (ustedes) [los deberes/la tarea]? = ¿Ustedes han hecho [los deberes/la tarea]? = ¿Habéis hecho [la tarea/las tareas]? | hacido/hemos
Jeg har mistet mobilen min. | (Yo) he perdido [mi/el] [móvil/celular/teléfono]. = Se me ha perdido el [móvil/celular]. | ha/perder
Toget har ikke kommet ennå. | El tren no ha llegado todavía. = El tren todavía no ha llegado. = Todavía no ha llegado el tren. = El tren aún no ha llegado. = El tren no ha llegado aún. = Aún no ha llegado el tren. = Todavía el tren no ha llegado. = El tren [todavía/aún] no ha venido. = El tren no ha venido [todavía/aún]. | es/han || <Todavía no> eller <no … todavía>, begge er riktige.
Har du noen gang vært i Mexico? | ¿Alguna vez has estado en México? = ¿Has estado alguna vez en México? = ¿Has estado en México alguna vez? | sido/ha
Hvem har åpnet døra? | ¿Quién ha abierto la puerta? | abrido/han
De har alt dratt. | (Ellos) ya se han ido. = (Ellos) se han ido ya. = Ya se han marchado. | son/ha
Jeg har stått opp sent i dag. | Hoy me he levantado tarde. = Me he levantado tarde hoy. | levantarme/ha`), "perfecto");
const PVERB = n => ["hablar comer vivir viajar", "estar tener comprar salir beber", "hacer ver escribir decir", "poner abrir romper volver levantarse", "leer traer descubrir morir ducharse"][n - 1].split(" ");
const PERR = spm(`v ¿Has desayunado? Hvem ville sagt dette klokka 11, samme dag? | Mange i Spania | Ingen, for det er feil | Bare folk i Argentina | Folk flest i Mexico || I Spania brukes perfecto om det som har skjedd i dag.
v En venn i Mexico spør om du har spist frokost i dag. Hva sier vennen mest sannsynlig? | <¿Ya desayunaste?> | <¿Ya desayunas?> | <¿Ya desayunar?> | <¿Ya desayunabas?> || I store deler av Latin-Amerika bruker folk indefinido der man i Spania ofte bruker perfecto.
v <Hoy he visto a Ana> og <Hoy vi a Ana>. Hva er forskjellen? | De betyr det samme, men brukes på ulike steder | Bare den første er riktig spansk | Den andre er framtid | Den første er mer høflig || Den første er vanligst i Spania, den andre i det meste av Latin-Amerika. Begge er riktige.
s Etter <ayer> bruker man perfecto: <Ayer he comido.> | F || <Ayer> er avsluttet tid, så det heter <Ayer comí>.
s Partisippet i perfecto er likt for alle personer. | V || <He comido, han comido, hemos comido.>
s <Tengo comido> betyr «jeg har spist». | F || Norsk bruker «har», men spansk bruker <haber>: <He comido.> <Tener> er å eie noe.
s <Ella es venida> betyr «hun har kommet». | F || Noen språk bruker «er» her, men spansk bruker alltid <haber>: <Ella ha venido.>
C Spania eller Latin-Amerika: Hvor hører du dette oftest? | Spania: Hoy he comido tarde. ; Esta mañana he visto a Ana. ; ¿Ya habéis cenado? / Latin-Amerika: Hoy comí tarde. ; Esta mañana vi a Ana. ; ¿Ya cenaron? || Samme betydning, ulik vane. Merk også <vosotros> i Spania og <ustedes> i Latin-Amerika.
f Hvilke tidsuttrykk passer med perfecto i Spania? | hoy ; esta semana ; este año ; todavía no | ayer ; en 2015 ; la semana pasada || Perfecto brukes når tidsrommet ikke er over ennå.
f Hvilke tidsuttrykk passer **ikke** sammen med perfecto? | ayer ; el año pasado ; en 2010 | esta mañana ; hoy ; este mes || Tiden er avsluttet. Det som skjedde da, står i indefinido: <Ayer comí tarde.>
C Sorter partisippene. | regelrett: hablado ; bebido ; salido / uregelrett: hecho ; roto ; puesto || <-ado> og <-ido> er regelen.
C Sorter partisippene. | regelrett: estado ; vivido ; comprado / uregelrett: visto ; dicho ; abierto || De uregelrette må du lære utenat.
T Hva er partisippet av <ver>? | visto || <He visto> = jeg har sett.
T Hva er partisippet av <hacer>? | hecho || <¿Qué has hecho?> = Hva har du gjort?
T Hva er partisippet av <decir>? | dicho || <He dicho> = jeg har sagt.
G Fyll ut samtalen: Klokka er fire samme dag, i Madrid. | —¿[Has comido|Comes|Has comer] ya?\\n—No, todavía no [he tenido|he tener|he tenida] tiempo. || Hun spør om noe som gjelder i dag, og svaret bruker samme tid.
G Fyll ut. | Esta semana [he ido|he voy|soy ido] tres veces al gimnasio, pero ayer no [fui|he ido|voy]. || <Esta semana> er ikke over, så perfecto går fint. <Ayer> er avsluttet og krever indefinido.
G Fyll ut. | Nunca [he estado|estoy|he sido] en Chile, pero en 2023 [visité|he visitado|visito] Perú. || <Nunca> = aldri til nå. <En 2023> er avsluttet.
M Trykk på setningen som er feil. | Hoy he comido tarde. / Ayer he visto a Marta. / Nunca he estado en Cuba. / ¿Has terminado ya? | 1 || Etter <ayer> skal det være <vi>: <Ayer vi a Marta.>
M Trykk på setningen som er feil. | Ya he hecho la compra. / No he todavía comido. / Todavía no han llegado. / Lo he visto dos veces. | 1 || Ingenting mellom <he> og partisippet: <Todavía no he comido.>`.replace(/\\n/g, "¶"));
ferd({ id: "es10-perfecto", kap: "Fortelle om det som har skjedd", navn: "Har gjort: perfecto", ikon: "he -ado", om: "He hablado, he hecho, og hvorfor Spania og Latin-Amerika velger ulikt.",
  forklar: () => [
    { t: "**Perfecto** (<pretérito perfecto>) ligner mye på norsk «har gjort»: et lite verb først, og så partisippet. Men det lille verbet er <haber>, aldri <tener>.", f: linjer([[["He", "bla", "jeg har"], ["comido", "oransje", "spist"]], [["Hemos", "bla", "vi har"], ["hablado", "oransje", "snakket"]]]) },
    { t: "Bare <haber> bøyes. Partisippet er likt for alle.", f: F.es.skjema("hablar", "perfecto") },
    { t: "Partisippet lages med <-ado> for <-ar> og <-ido> for <-er> og <-ir>. Disse må du lære utenat:", f: tab([["Verb", "Partisipp", "Verb", "Partisipp"], ["<hacer>", "**<hecho>**", "<poner>", "**<puesto>**"], ["<ver>", "**<visto>**", "<abrir>", "**<abierto>**"], ["<decir>", "**<dicho>**", "<romper>", "**<roto>**"], ["<escribir>", "**<escrito>**", "<volver>", "**<vuelto>**"]]) },
    { t: "Ingenting får stå mellom <he> og partisippet. Det er annerledes enn på norsk, der vi sier «har ikke spist».", f: feilrett([["He no comido.", "No he comido."], ["He siempre vivido aquí.", "Siempre he vivido aquí."]]) },
    { t: "I Spania brukes perfecto om tid som ikke er over: <hoy, esta semana, este año>, og med <ya, todavía no, nunca>. I store deler av Latin-Amerika sier folk indefinido i stedet. Begge er riktig spansk.", f: spalter([["España", "bla", ["<Hoy he comido tarde.>", "<¿Ya has cenado?>"]], ["México, Argentina …", "oransje", ["<Hoy comí tarde.>", "<¿Ya cenaste?>"]]]) },
    { t: "Er tiden avsluttet (<ayer, en 2020, la semana pasada>), bruker man indefinido om det som skjedde, også i Spania.", f: feilrett([["Ayer he visto a Ana.", "Ayer vi a Ana."]]) }
  ],
  oppgave: grader([[B.fyll(PER), PART.par(4), PART.b, (r, n) => F.es.boying(PVERB(n), "perfecto", n, r), av(PERR)], [B.fyll(PER), PART.a, PERO.bygg, (r, n) => F.es.boying(PVERB(n), "perfecto", n, r), av(PERR)], [B.skriv(PER, "perfecto"), PERO.bygg, av(PERR), B.velg(PER), PART.a, (r, n) => F.es.boying(PVERB(n), "perfecto", n, r)], [B.skriv(PER, "perfecto"), B.rett(PER), PERO.skriv, av(PERR), (r, n) => F.es.boying(PVERB(n), "perfecto", n, r)], [B.rett(PER), PERO.skriv, B.skriv(PER, "perfecto"), av(PERR), B.fylle(PER, 3), B.flere(PER)]]),
  rask: B.rask(PER) });

/* ---------- Velge tid ---------- */
const RVT = {
  vane: "Noe som pleide å skje, står i imperfecto.",
  skildre: "Hvordan noe var (vær, alder, klokke, utseende, følelser), står i imperfecto.",
  hend: "Noe som skjedde én gang og ble ferdig, står i indefinido.",
  mens: "Det som holdt på (bakgrunnen), står i imperfecto. Det som plutselig skjedde, står i indefinido.",
  rekke: "Når det ene skjer etter det andre, driver indefinido historien framover.",
  tidsrom: "Et avgrenset tidsrom som er over (<tres años, toda la tarde>), står i indefinido."
};
const VT = bank(`De niño [jugaba|jugué] en este parque todos los días. | Som barn lekte jeg i denne parken hver dag. | vane | jugar
Ayer [jugué|jugaba] al tenis con mi hermana una hora. | I går spilte jeg tennis med søsteren min i en time. | hend | jugar
La casa [era|fue] blanca y tenía dos balcones. | Huset var hvitt og hadde to balkonger. | skildre | ser
El lunes [perdí|perdía] el autobús de las ocho. | På mandag mistet jeg bussen klokka åtte. | hend | perder
[Tenía|Tuve] diez años cuando nos mudamos a Oslo. | Jeg var ti år da vi flyttet til Oslo. | skildre | tener
Mientras yo [dormía|dormí], sonó el teléfono. | Mens jeg sov, ringte telefonen. | mens | dormir
Antes mi padre siempre [llevaba|llevó] barba. | Før hadde faren min alltid skjegg. | vane | llevar
En 2021 mis tíos [compraron|compraban] una casa en el campo. | I 2021 kjøpte tanten og onkelen min et hus på landet. | hend | comprar
[Hacía|Hizo] sol cuando salimos de casa a las nueve. | Sola skinte da vi gikk hjemmefra klokka ni. | mens | hacer
Todas las tardes mi abuela [preparaba|preparó] chocolate. | Hver ettermiddag lagde bestemoren min sjokolade. | vane | preparar
Anoche [vi|veía] una película y me acosté. | I går kveld så jeg en film og la meg. | rekke | ver
Yo [leía|leí] tranquilamente cuando Hugo entró gritando. | Jeg leste i ro og mak da Hugo kom ropende inn. | mens | leer
[Eran|Fueron] las doce y no había nadie en la calle. | Klokka var tolv, og det var ingen på gata. | skildre | ser
Mi abuela [vivió|vivía] ochenta y nueve años. | Bestemoren min levde i åttini år. | tidsrom | vivir
Lucía [entró|entraba], dijo hola y se sentó. | Lucía kom inn, sa hei og satte seg. | rekke | entrar
En aquella época la gente [escribía|escribió] muchas cartas. | På den tida skrev folk mange brev. | vane | escribir
[Estábamos|Estuvimos] cenando cuando se fue la luz. | Vi holdt på å spise middag da strømmen gikk. | mens | estar
Colón [llegó|llegaba] a América en 1492. | Columbus kom til Amerika i 1492. | hend | llegar
El hombre [llevaba|llevó] una chaqueta gris y parecía nervioso. | Mannen hadde på seg en grå jakke og virket nervøs. | skildre | llevar
De repente [empezó|empezaba] a llover y corrimos a casa. | Plutselig begynte det å regne, og vi løp hjem. | rekke | empezar
Anoche, cuando [llegué|llegaba] a casa, mi madre ya dormía. | Da jeg kom hjem i går kveld, sov moren min allerede. | mens | llegar
Ayer [estuvimos|estábamos] toda la tarde en la playa, hasta las ocho. | I går var vi på stranda hele ettermiddagen, til klokka åtte. | tidsrom | estar
El tren [iba|fue] muy lleno, y una señora me ofreció su asiento. | Toget var stappfullt, og en dame tilbød meg setet sitt. | skildre | ir
Conocí a Camila en un curso: [era|fue] simpática y hablaba muy rápido. | Jeg ble kjent med Camila på et kurs: Hun var hyggelig og snakket veldig fort. | skildre | ser
Cuando éramos pequeños, [íbamos|fuimos] cada verano a Cádiz. | Da vi var små, dro vi til Cádiz hver sommer. | vane | ir
No [llevaba|llevé] dinero encima, así que volví a casa a pie. | Jeg hadde ingen penger på meg, så jeg gikk hjem. | skildre | llevar
Los romanos [estuvieron|estaban] en la península ibérica más de seiscientos años. | Romerne var på Den iberiske halvøya i over seks hundre år. | tidsrom | estar
El camarero nos trajo la cuenta, [pagamos|pagábamos] y nos fuimos. | Kelneren kom med regningen, vi betalte og gikk. | rekke | pagar`, RVT, "Spør deg: Er det bakgrunnen eller en vane, eller er det noe som skjedde og ble ferdig?");
const VTG = GR(gruppebank(`Bakgrunn eller vane | Hacía mucho viento. ; Tenía quince años. ; Los viernes comíamos pizza. ; El pueblo era muy tranquilo. ; Estaba cansada. ; Eran las cinco de la tarde. ; De pequeño tenía miedo de los perros. ; Siempre llegaba tarde. ; Había mucha gente. ; Llevaba un vestido rojo. || Imperfecto.
Hendelse | Se cayó de la bici. ; Llamé a la policía. ; Perdimos el partido. ; Me regaló un libro. ; Empezó a nevar. ; El tren salió a las dos. ; Alguien gritó. ; Compraron las entradas. ; Lucía abrió la puerta. ; Encontré las llaves. || Indefinido.`), { sorter: "Hva er **bakgrunn eller vane**, og hva er **hendelser**?", hvilke: "Hvilke setninger er **#**?" }, "Tenk på en film: Hva ser du i bildet, og hva er det som skjer?");
const VTT = spm(`G Fyll ut fortellingen. | [Era|Fue] un día de invierno y [hacía|hizo] mucho frío. De repente, un perro [entró|entraba] en la clase. || Vær og bakgrunn i imperfecto. <De repente> (plutselig) varsler en hendelse: indefinido.
G Fyll ut fortellingen. | Ayer [fui|iba] al mercado. [Había|Habían] mucha gente y todos [hablaban|hablaron] a la vez. || Turen skjedde én gang. Resten er en beskrivelse av hvordan det var. <Había> er alltid entall.
G Fyll ut fortellingen. | Una noche, mientras mi abuelo [trabajaba|trabajó], alguien [abrió|abría] la puerta. Era un ladrón, y mi abuelo [llamó|llamaba] a la policía. || Arbeidet holdt på (<mientras>). Så skjedde to ting etter hverandre: Døra gikk opp, og han ringte.
G Fyll ut fortellingen. | Cuando yo [tenía|tuve] cinco años, mi padre me [compró|compraba] una guitarra. La guitarra [era|fue] más grande que yo. || Alder og størrelse er beskrivelser. Kjøpet skjedde én gang.
G Fyll ut fortellingen. | [Estábamos|Estuvimos] en el metro cuando el tren se [paró|paraba]. [Eran|Fueron] las once de la noche. || Bakgrunn, så en hendelse. Klokkeslett står i imperfecto.
G Fyll ut fortellingen. | Mientras Lucía [corría|corrió] al instituto, [chocó|chocaba] con un señor que [llevaba|llevó] una tarta enorme. || Hun holdt på å løpe da det smalt, og mannen gikk der med en kake. <Chocar con> = kollidere med.
G Fyll ut fortellingen. | El hotel [era|fue] viejo y la habitación no [tenía|tuvo] ventana. Por eso [hablamos|hablábamos] con la recepcionista, y nos [dio|daba] otra. || Først slik det var, så det de gjorde.
G Fyll ut fortellingen. | Mateo [estaba|estuvo] dibujando cuando Taco [saltó|saltaba] a la mesa y se [comió|comía] el pollo. || Tegningen er bakgrunnen, og så skjedde det to ting etter hverandre. Taco er en katt.
G Fyll ut fortellingen. | Antes no me [gustaba|gustó] viajar. Pero en 2024 [fuimos|íbamos] a Colombia por primera vez y todo [cambió|cambiaba]. || Slik var det før, og så kom det som forandret alt.
G Fyll ut fortellingen. | [Eran|Fueron] las tres de la mañana cuando [oímos|oíamos] un ruido. Mi hermano [estaba|estuvo] pálido. Yo [encendí|encendía] la luz. || Klokkeslett og utseende i imperfecto, hendelsene i indefinido.
V ¿Qué frase continúa mejor? «Yo caminaba por el parque cuando…» | vi a mi profesora. | veía a mi profesora. | veo a mi profesora. | voy a ver a mi profesora. || Etter <cuando> kommer det som plutselig skjedde: indefinido.
V ¿Qué frase continúa mejor? «Todos los inviernos…» | esquiábamos en la montaña. | esquiamos ayer en la montaña. | fuimos una vez a la montaña. | vamos a esquiar mañana. || <Todos los inviernos> er en vane.
V Hva er forskjellen på <Vivía en Lima> og <Viví en Lima dos años>? Velg setningen som sier at oppholdet er **avsluttet**. | Viví en Lima dos años. | Vivía en Lima. | Vivía en Lima cuando te conocí. | Antes vivía en Lima. || Et avgrenset antall år gir indefinido.
v <Supe la verdad ayer> og <Sabía la verdad ayer>. Hva betyr den **første**? | Jeg fikk vite sannheten i går | Jeg visste sannheten i går | Jeg sa sannheten i går | Jeg glemte sannheten i går || I indefinido viser <saber> øyeblikket man fikk vite det.
v <Conocí a Pablo en 2022>. Hva betyr det? | Jeg møtte Pablo første gang i 2022 | Jeg kjente Pablo godt i 2022 | Jeg glemte Pablo i 2022 | Pablo kjente meg i 2022 || <Conocí> = ble kjent med. <Conocía> = kjente.
s I <Mientras comía, sonó el móvil> er det mobilen som avbryter måltidet. | V || Bakgrunnen er <comía>, hendelsen er <sonó>.
s I en fortelling er det bare indefinido som er riktig. | F || Du trenger begge: imperfecto maler bildet, indefinido driver handlingen.
R Sett fortellingen i riktig rekkefølge. | Era sábado y hacía sol. / Lucía decidió ir a la playa. / Cuando llegó allí, empezó a llover. / Por eso volvió a casa y vio una película. || Først bakgrunnen, så det som skjedde.
R Sett fortellingen i riktig rekkefølge. | Eran las once de la noche y Jonas dormía. / De repente, oyó un ruido en la cocina. / Se levantó y abrió la puerta. / Era solo el gato, que tenía hambre. || Bakgrunn, hendelse, hva han gjorde, og forklaringen til slutt.`);
const VTO = OV(obank(`Det regnet allerede da vi kom. | Ya llovía cuando llegamos. = Cuando llegamos, ya llovía. = Ya estaba lloviendo cuando llegamos. = Cuando llegamos, ya estaba lloviendo. = Llovía ya cuando llegamos. | llovió/llegábamos
Jeg sov da du ringte. | (Yo) dormía cuando (tú) llamaste. = (Yo) dormía cuando me llamaste. = (Yo) estaba durmiendo cuando (me) llamaste. = Cuando (me) llamaste, (yo) dormía. = Cuando (me) llamaste, (yo) estaba durmiendo. | dormí/llamabas
Da jeg var ti år, bodde vi i Madrid. | Cuando (yo) tenía diez años, vivíamos en Madrid. = Vivíamos en Madrid cuando (yo) tenía diez años. | tuve/vivimos || Alder med <tener>, i imperfecto.
Plutselig åpnet døra seg. | De repente se abrió la puerta. = De repente la puerta se abrió. = [Se abrió la puerta/La puerta se abrió] de repente. = De pronto se abrió la puerta. | abría/abre
Jeg var trøtt og gikk hjem. | (Yo) estaba [cansado/cansada] y me fui a casa. = (Yo) estaba [cansado/cansada] y fui a casa. = (Yo) estaba [cansado/cansada] y [volví/regresé] a casa. = Tenía sueño y me fui a casa. | estuve/iba
Vi holdt på å spille kort da strømmen gikk. | [Jugábamos/Estábamos jugando] [a las cartas/cartas] cuando se fue la [luz/electricidad]. = Cuando se fue la [luz/electricidad], [jugábamos/estábamos jugando] [a las cartas/cartas]. | jugamos/iba
Hun var hyggelig og snakket alltid med alle. | (Ella) era simpática y siempre hablaba con todos. = (Ella) era [amable/buena] y siempre hablaba con todos. = (Ella) era [simpática/amable] y hablaba siempre con todos. | fue/hablando
Det var mange folk på toget, og jeg fant ikke noe sete. | Había mucha gente en el tren y no encontré (un) asiento. = Había mucha gente en el tren y no encontré ningún asiento. = Había mucha gente en el tren y no encontré sitio. = Había muchas personas en el tren y no encontré asiento. = Había muchas personas en el tren y no encontré ningún asiento. | habían/encontraba`));
ferd({ id: "es10-velgtid", kap: "Fortelle om det som har skjedd", navn: "Velge riktig fortid", ikon: "¿?", om: "Indefinido eller imperfecto: hendelser og bakgrunn i samme historie.",
  forklar: () => [
    { t: "Norsk har én form («jeg spilte»), spansk har to. Tenk på en film: **imperfecto** er kulissene (hvordan det så ut, hva som pågikk), **indefinido** er det som skjer.", f: tidslinje([[8, "Dormía.", "gronn", "over", 45], [34, "Sonó el teléfono.", "rod", "under"]]) },
    { t: "Slik ser de ut i samme setning:", f: linjer([["Mientras", ["dormía", "gronn", "bakgrunn"], ",", ["sonó", "rod", "hendelse"], "el teléfono."], [["Hacía", "gronn", "bakgrunn"], "sol cuando", ["salimos", "rod", "hendelse"], "."]]) },
    { t: "To spørsmål hjelper nesten alltid:", f: bokser([["Kan jeg si «pleide å» eller «holdt på å»?", "Da er det imperfecto: <Los lunes tenía clase. Leía un libro.>", "gronn"], ["Kan jeg si «og så»?", "Da er det indefinido: <Entró, dijo hola y se sentó.>", "rod"]]) },
    { t: "Signalord. De er en god hjelp, men ikke en fasit:", f: spalter([["imperfecto", "gronn", ["<siempre, antes>", "<todos los días>", "<mientras>", "<de pequeño/a>"]], ["indefinido", "rod", ["<ayer, anoche>", "<de repente>", "<una vez>", "<en 2020>"]]]) },
    { t: "Pass på tidsrom: <Viví tres años en Lima> står i indefinido selv om det varte lenge. Perioden er avgrenset og over." },
    { t: "Noen verb oversettes ulikt i de to tidene. <Conocía a Ana> = jeg kjente Ana. <Conocí a Ana> = jeg ble kjent med Ana. <Sabía> = jeg visste. <Supe> = jeg fikk vite." }
  ],
  oppgave: grader([[B.fyll(VT), VTG.sorter(2, 2), av(VTT), B.velg(VT)], [B.fyll(VT), VTG.sorter(2, 3), av(VTT), VTG.hvilke], [B.fylle(VT), av(VTT), VTG.hvilke, B.fyll(VT), VTO.bygg], [B.fylle(VT, 3), av(VTT), VTO.bygg, B.skriv(VT, "fortid"), B.rett(VT)], [av(VTT), VTO.skriv, B.skriv(VT, "fortid"), B.fylle(VT, 4), B.rett(VT)]]) });

/* ---------- Tidsuttrykk ---------- */
const TU = PAR(parbank(`ayer = i går
anoche = i går kveld, i natt
anteayer = i forgårs
la semana pasada = forrige uke
el año pasado = i fjor
hace dos años = for to år siden
de repente = plutselig
antes = før
después = etterpå
primero = først
al final = til slutt
mientras = mens
todavía no = ikke ennå
ya = allerede, nå
siempre = alltid
nunca = aldri
a veces = noen ganger
de vez en cuando = av og til
desde hace un mes = i en måned (og fortsatt)
desde 2020 = siden 2020
hasta las diez = til klokka ti
durante las vacaciones = i løpet av ferien
dentro de una semana = om en uke
la semana que viene = neste uke
cada día = hver dag
en aquella época = på den tida
al día siguiente = dagen etter
hace poco = for litt siden
hoy en día = nå til dags`), TIDORD);
const RTU = {
  hace: "<Hace> + tid + fortid = for … siden: <Hace dos años fui a Cuba.>",
  desdehace: "<Desde hace> + tid + **nåtid** = i så og så lang tid, og fortsatt: <Vivo aquí desde hace dos años.>",
  desde: "<Desde> + et tidspunkt = siden: <desde 2020, desde el lunes>.",
  durante: "<Durante> = i løpet av, i (et tidsrom som er over).",
  dentro: "<Dentro de> + tid = om … (framover): <dentro de una semana>.",
  antes: "<Antes de> og <después de> følges av infinitiv eller substantiv: <antes de comer>.",
  ya: "<Ya> = allerede. <Todavía> eller <aún> = ennå, fortsatt. <Ya no> = ikke lenger.",
  hasta: "<Hasta> = til (så lenge som til).",
  men: "<Mientras> = mens. To ting skjer samtidig.",
  al: "<Al> + infinitiv = idet: <al llegar> = da jeg kom fram. <Al final> = til slutt.",
  acabar: "<Acabar de> + infinitiv = å nettopp ha gjort noe: <Acabo de comer.>"
};
const TUB = bank(`[Hace|Desde|Durante] dos años fui a Cuba. | For to år siden var jeg på Cuba. | hace |
Trabajo aquí [desde|hace|durante] 2022. | Jeg har jobbet her siden 2022. | desde |
La tienda está abierta [hasta|desde|hace] las nueve de la noche. | Butikken er åpen til klokka ni om kvelden. | hasta |
Vivo en Bergen [desde hace|hace desde|desde] tres años. | Jeg har bodd i Bergen i tre år. | desdehace |
El examen es [dentro de|hace|desde] una semana. | Prøven er om en uke. | dentro | | en
Siempre me lavo las manos antes [de comer|comer|que comer]. | Jeg vasker alltid hendene før jeg spiser. | antes |
Después [de cenar|cenar|de cené] vimos una película. | Etter middagen så vi en film. | antes |
[Mientras|Durante|Hasta] tú cocinas, yo pongo la mesa. | Mens du lager mat, dekker jeg bordet. | men |
[Durante|Mientras|Desde hace] las vacaciones leí cuatro libros. | I løpet av ferien leste jeg fire bøker. | durante | | En
[Todavía|Ya|Nunca] no he comido. | Jeg har ikke spist ennå. | ya | | Aún
[Ya|Todavía|Nunca] he terminado, podemos salir. | Jeg er alt ferdig, så vi kan gå ut. | ya |
Antes jugaba al tenis, pero [ya no|todavía no|ya] juego. | Før spilte jeg tennis, men jeg spiller ikke lenger. | ya |
[Al|En|A] llegar a casa, encendí la luz. | Da jeg kom hjem, slo jeg på lyset. | al |
Aprendo español [desde hace|dentro de|durante] dos años y me encanta. | Jeg har lært spansk i to år, og jeg elsker det. | desdehace |
Lucía [acaba de|acaba|termina] llamar. | Lucía har nettopp ringt. | acabar |
Conocí a Mateo [hace|desde hace|dentro de] tres semanas. | Jeg ble kjent med Mateo for tre uker siden. | hace |
Estudió medicina [durante|desde|hace] seis años. | Hun studerte medisin i seks år. | durante | | por
No nos vemos [desde|hace|durante] el verano pasado. | Vi har ikke sett hverandre siden i fjor sommer. | desde |
Perdimos dos partidos, pero [al final|al fin de|finalizar] ganamos la liga. | Vi tapte to kamper, men til slutt vant vi serien. | al | | finalmente
Te llamo [dentro de|en hace|desde] diez minutos. | Jeg ringer deg om ti minutter. | dentro | | en
[Acabo de|Acabo|He de] salir del instituto. | Jeg har akkurat gått fra skolen. | acabar |
¿[Todavía|Ya no|Nunca] vives en Quito? | Bor du fortsatt i Quito? | ya | | Aún
Antes [de salir|salir|de salgo], apaga la luz. | Slå av lyset før du går. | antes |
No voy a parar [hasta|desde|mientras] terminar el trabajo. | Jeg gir meg ikke før jeg er ferdig med arbeidet. | hasta |`, RTU, "Handler det om et tidspunkt, et tidsrom som er over, eller noe som fortsatt varer?");
const TUO = OV(obank(`Jeg var i Peru for to år siden. | Estuve en Perú hace dos años. = Hace dos años estuve en Perú. = Fui a Perú hace dos años. = Hace dos años fui a Perú. | desde/estoy || <Hace dos años> = for to år siden.
Plutselig begynte det å regne. | [De repente/De pronto] [empezó/comenzó] a llover. = [Empezó/Comenzó] a llover [de repente/de pronto]. = De repente se puso a llover. | empezaba/repentino
Jeg har studert spansk i tre år (og gjør det fortsatt). | Estudio español desde hace tres años. = Desde hace tres años estudio español. = Hace tres años que estudio español. = Hace tres años que aprendo español. = Llevo tres años [estudiando/aprendiendo] español. = Estudio español hace tres años. = Aprendo español desde hace tres años. | estudié/hasta || Du studerer fortsatt, derfor nåtid.
Etterpå gikk vi hjem. | Después fuimos a casa. = Luego fuimos a casa. = Después nos fuimos a casa. = Después volvimos a casa. = Luego nos fuimos a casa. = Luego volvimos a casa. = [Después/Luego] [regresamos/caminamos] a casa. | antes/íbamos
Prøven er om en uke. | El examen es dentro de una semana. = Dentro de una semana es el examen. = La prueba es dentro de una semana. = El examen es en una semana. | hace/desde
Før jeg legger meg, leser jeg litt. | Antes de acostarme leo un poco. = Leo un poco antes de acostarme. = Antes de dormir leo un poco. = Leo un poco antes de dormir. = Antes de irme a la cama leo un poco. = Leo un poco antes de irme a la cama. | me/acuesto || <Antes de> + infinitiv.
Til slutt vant vi. | Al final ganamos. = Ganamos al final. = Por fin ganamos. = Al fin ganamos. = Finalmente ganamos. | ganábamos/fin
Jeg bor ikke her lenger. | (Yo) ya no vivo [aquí/acá]. = No vivo más [aquí/acá]. | todavía/nunca || <Ya no> = ikke lenger.
Bor du fortsatt i Madrid? | ¿Todavía vives en Madrid? = ¿Vives todavía en Madrid? = ¿Aún vives en Madrid? = ¿Vives aún en Madrid? = ¿Vives en Madrid todavía? = ¿Sigues viviendo en Madrid? | ya/no
Jeg har nettopp spist. | Acabo de comer. = Yo acabo de comer. | comido/he || <Acabar de> + infinitiv.
Dagen etter dro vi til fjellet. | Al día siguiente fuimos a la montaña. = Fuimos a la montaña al día siguiente. = Al otro día fuimos a la montaña. = Al día siguiente nos fuimos a la montaña. = Al día siguiente fuimos a las montañas. | íbamos/mañana`));
const TUS = spm(`R Sett tidsordene i rekkefølgen man bruker dem i en fortelling. | primero / luego / al final || Først, så, til slutt.
R Fra lengst tilbake i tid til nå. | el año pasado / la semana pasada / ayer / hoy || I fjor, forrige uke, i går, i dag.
R Fra nå og framover. | hoy / mañana / dentro de una semana / el mes que viene || I dag, i morgen, om en uke, neste måned.
R Fra oftest til sjeldnest. | siempre / a menudo / a veces / casi nunca / nunca || Alltid, ofte, noen ganger, nesten aldri, aldri.
R Sett fortellingen i rekkefølge. | Primero hicimos las maletas. / Luego fuimos en taxi al aeropuerto. / Al final, después de tres horas, salió el avión. || <Primero, luego, al final.>
R Sett fortellingen i rekkefølge. | Hace un año no sabía cocinar nada. / Un día mi abuela me enseñó a hacer tortilla. / Desde entonces cocino todos los domingos. / Hoy en día mi familia no quiere comer otra cosa. || <Hace un año> starter, <desde entonces> = siden da, og <hoy en día> avslutter.
C Sorter tidsuttrykkene. | fortid: ayer ; hace un mes ; anoche / framtid: mañana ; dentro de una hora ; el lunes que viene || <Hace> ser bakover, <dentro de> ser framover.
C Sorter tidsuttrykkene. | hvor ofte: a veces ; siempre ; cada semana / når: anteayer ; en mayo ; hace poco || <Cada semana> = hver uke.
C Sorter tidsuttrykkene. | passer best med indefinido: ayer ; en 2019 ; de repente / passer best med imperfecto: en aquella época ; todos los veranos ; de pequeño || Hendelse eller vane.
v <Vivo aquí desde hace un año>. Hva betyr det? | Jeg har bodd her i ett år, og bor her fortsatt | Jeg bodde her for ett år siden | Jeg skal bo her i ett år | Jeg flyttet herfra for ett år siden || <Desde hace> + nåtid: det pågår fortsatt.
v <Hace un año vivía aquí>. Hva betyr det? | Jeg bodde her for ett år siden | Jeg har bodd her i ett år | Jeg skal bo her om ett år | Jeg har alltid bodd her || <Hace> + fortid = for … siden.
v <Acabamos de llegar>. Hva betyr det? | Vi har nettopp kommet | Vi kommer til slutt | Vi er ferdige med å reise | Vi skal snart komme || <Acabar de> + infinitiv.
v <Hoy en día>. Hva betyr det? | Nå til dags | En dag i dag | En fin dag | I dag og i morgen || <Hoy en día todo el mundo tiene móvil.>
v Klokka er tre. <El tren sale dentro de media hora.> Når går toget? | Halv fire | Halv tre | Klokka tre | Halv fem || <Dentro de media hora> = om en halvtime.
v Det er torsdag. <Hablé con ella anteayer.> Hvilken dag var det? | Tirsdag | Onsdag | Mandag | Fredag || <Anteayer> = i forgårs.
v Det er onsdag. <El concierto fue hace cuatro días.> Hvilken dag var konserten? | Lørdag | Søndag | Fredag | Tirsdag || Fire dager før onsdag er lørdag.
G Fyll ut. | [Primero|Al final|Hace] preparamos los bocadillos, [luego|hasta|nunca] cogimos las bicis y [al final|desde|cada] llegamos al lago. || Først, så, til slutt.
G Fyll ut. | Vivo en Oslo [desde hace|hace|dentro de] cinco años. Llegué [en|de|hace] invierno y [todavía|nunca|hasta] no me gusta la nieve. || <Desde hace> + nåtid. <En> + årstid. <Todavía no> = ikke ennå.
G Fyll ut. | [Mientras|Durante|Hasta] mi hermano dormía, yo hice los deberes. [Durante|Mientras|Cuando] la cena le conté todo. || <Mientras> + verb, <durante> + substantiv.
G Fyll ut. | [Antes de|Antes|Después] viajar a Colombia, Jonas no hablaba con nadie. [Desde entonces|Hasta|Dentro de] habla con todo el mundo. || <Antes de> + infinitiv. <Desde entonces> = siden da.`);
ferd({ id: "es10-tidsuttrykk", kap: "Fortelle om det som har skjedd", navn: "Tidsuttrykk", ikon: "hace", om: "For to år siden, i tre år, plutselig, til slutt: ordene som holder orden på historien.",
  forklar: () => [
    { t: "En fortelling trenger ord som viser rekkefølgen. Med disse fire kommer du langt:", f: bokser([["<Primero>", "først", "bla"], ["<Luego / Después>", "så, etterpå", "gronn"], ["<De repente>", "plutselig", "rod"], ["<Al final>", "til slutt", "oransje"]]) },
    { t: "**For … siden** er <hace> + tid, med verbet i fortid.", f: linjer([[["Hace dos años", "bla", "for to år siden"], "fui a Cuba."]]) },
    { t: "**I to år (og fortsatt)** er <desde hace>, med verbet i **nåtid**. Her tenker spansk annerledes enn norsk, som sier «har bodd».", f: linjer([[["Vivo", "gronn", "nåtid"], "en Oslo", ["desde hace dos años", "bla", "i to år"], "."]]) },
    { t: "Små ord som ofte forveksles:", f: tab([["Spansk", "Norsk"], ["<desde el lunes>", "siden mandag"], ["<hasta el lunes>", "til mandag"], ["<dentro de una hora>", "om en time"], ["<durante la clase>", "i løpet av timen"], ["<mientras comemos>", "mens vi spiser"]]) },
    { t: "<Ya> og <todavía> er hverandres motsetning:", f: tab([["", ""], ["<Ya he comido.>", "Jeg har alt spist."], ["<Todavía no he comido.>", "Jeg har ikke spist ennå."], ["<Todavía vivo aquí.>", "Jeg bor her fortsatt."], ["<Ya no vivo aquí.>", "Jeg bor ikke her lenger."]]) },
    { t: "Etter <antes de> og <después de> kommer verbet i infinitiv: <antes de comer> (før jeg spiser), <después de cenar> (etter at vi har spist). <Acabo de llegar> betyr «jeg har nettopp kommet»." }
  ],
  oppgave: grader([[TU.par(4), TU.b, B.fyll(TUB), av(TUS)], [TU.par(5), TU.a, B.fyll(TUB), av(TUS), TUO.bygg], [TU.a, B.fyll(TUB), av(TUS), TUO.bygg, B.velg(TUB)], [B.fylle(TUB, 3), av(TUS), TUO.bygg, B.rett(TUB), TUO.skriv], [TUO.skriv, B.rett(TUB), av(TUS), B.fylle(TUB, 4), B.flere(TUB)]]),
  rask: (r, n) => { const l = [["i går", "ayer"], ["i går kveld", "anoche"], ["i forgårs", "anteayer"], ["plutselig", "de repente"], ["til slutt", "al final"], ["mens", "mientras"], ["etterpå", "después"], ["før", "antes"], ["alltid", "siempre"], ["aldri", "nunca"], ["av og til", "de vez en cuando"], ["neste uke", "la semana que viene"], ["forrige uke", "la semana pasada"], ["for litt siden", "hace poco"], ["om en time", "dentro de una hora"], ["for en time siden", "hace una hora"], ["ikke ennå", "todavía no"], ["ikke lenger", "ya no"]], x = r.av(l); return { q: x[0], svar: `<${x[1]}>`, feil: andre(r, l.map(y => `<${y[1]}>`), `<${x[1]}>`) }; } });
}
