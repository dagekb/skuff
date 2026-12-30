/* Skolen: spansk, 10. trinn. Mer å si noe med, og temaene. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-10.js. */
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
const ordhjelp = h => h ? `<p class="ordhj" lang="nb" style="font-size:15px;line-height:1.5;margin:4px 0 10px;padding:6px 10px;border-left:4px solid var(--kant)">${T(e("**Ordhjelp:** " + h))}</p>` : undefined;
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
// Andre ord som passer like godt i hullet når eleven skriver selv
const OGSAA = Object.fromEntries(`solo = sola ; vídeo = video ; estar conectado = estar conectada, estar en línea ; borrar = eliminar ; descargar = bajar ; enviar = mandar ; trabajo = empleo ; sueldo = salario ; empresa = compañía ; compañero de trabajo = colega ; currículum = currículo, CV ; médico = doctor ; camarero = mesero, mozo ; dependiente = vendedor ; agricultor = granjero, campesino ; fontanero = plomero ; a tiempo parcial = a media jornada, media jornada, a medio tiempo, medio tiempo ; en paro = desempleado, sin trabajo, sin empleo ; encontrar = hallar, conseguir ; medio ambiente = medioambiente ; vidrio = cristal ; tirar = botar, desperdiciar ; echar de menos = extrañar ; romper con = terminar con, cortar con ; discutir = pelear ; hacer las paces = reconciliarnos ; pedir perdón = disculparte, pedir disculpas ; gracioso = divertido, chistoso ; sincero = honesto ; fiel = leal ; periódico = diario ; aplicación = app ; correo electrónico = correo, email ; contraseña = clave ; móvil = celular ; contratar = emplear ; quedar con = ver a`.split(" ; ").map(x => x.split(" = ")).map(([a, b]) => [a, b.split(", ")]));
const medOgsaa = o => { const h = o.type === "fyll" && !o.godta && /\[([^|\]]+)\]/.exec(o.tekst || ""); return h && OGSAA[h[1]] ? { ...o, godta: [OGSAA[h[1]]] } : o; };
const glose = (G, egne, andel = .4) => { const g = grader(egne); return (n, r) => r.sjanse(andel) ? g(n, r) : medOgsaa(F.es.gloser(G, n, r)); };

/* ==================== Mer å si noe med ==================== */
const ROB = {
  lo: "<Lo> står i stedet for et ord i hankjønn: <el libro> → <lo>.",
  la: "<La> står i stedet for et ord i hunkjønn: <la llave> → <la>.",
  los: "<Los> står i stedet for hankjønn flertall (eller en blandet gruppe).",
  las: "<Las> står i stedet for hunkjønn flertall.",
  le: "<Le> = til ham, til henne, til deg (<usted>). Brukes ved <dar, decir, escribir, regalar> og andre verb der noe går **til** noen.",
  les: "<Les> = til dem, til dere (<ustedes>).",
  me: "<Me> = meg, til meg. <Te> = deg, til deg. <Nos> = oss. <Os> = dere.",
  plass: "Pronomenet står **foran** det bøyde verbet: <Lo compro.> <No lo compro.>",
  inf: "Med infinitiv kan pronomenet henge bakpå: <Quiero verlo> eller <Lo quiero ver>. Begge er riktige.",
  imp: "I en bekreftende oppfordring henger pronomenet bakpå: <¡Cómpralo!>",
  to: "To pronomen sammen: Personen kommer først (<me, te, le/se>), og så tingen (<lo, la, los, las>).",
  selo: "<Le> + <lo/la> går ikke. Da blir <le> til <se>: <Se lo doy> (jeg gir det til ham/henne)."
};
const OBJ = bank(`¿El libro? [Lo|La|Le] tengo en casa. | Boka? Jeg har den hjemme. | lo |
¿La película? No [la|lo|le] he visto. | Filmen? Jeg har ikke sett den. | la |
¿Las llaves? [Las|Los|La] tengo yo. | Nøklene? Dem har jeg. | las |
¿Los deberes? Ya [los|las|lo] he hecho. | Leksene? Dem har jeg alt gjort. | los |
Mi abuela [me|yo|mí] llama todos los días. | Bestemoren min ringer meg hver dag. | me |
¿[Te|Tú|Ti] ayudo? | Skal jeg hjelpe deg? | me |
¿La mochila? [La|Lo|Las] dejé en el autobús. | Sekken? Jeg glemte den på bussen. | la |
¿El móvil? No [lo|le|la] encuentro. | Mobilen? Jeg finner den ikke. | lo |
Es el cumpleaños de Ana. [Le|La|Lo] regalamos un libro. | Ana har bursdag. Vi gir henne en bok. | le |
Hugo no vino, así que [le|lo|se] escribí un mensaje. | Hugo kom ikke, så jeg skrev en melding til ham. | le |
Mis padres [nos|nosotros|se] llevan al cine. | Foreldrene mine tar oss med på kino. | me |
¿[Os|Vosotros|Se] veo mañana, chicos? | Ser jeg dere i morgen, gutter? | me | | Los
A mis primos [les|los|le] encanta el mar. | Fetterne mine elsker havet. | les |
¿Las entradas? [Las|Los|Les] compré ayer por internet. | Billettene? Jeg kjøpte dem på nettet i går. | las |
[No lo|Lo no|No le] entiendo. ¿Puedes repetir la pregunta? | Jeg forstår det ikke. Kan du gjenta spørsmålet? | plass |
El profesor [les|los|se] explicó el problema a los alumnos. | Læreren forklarte problemet for elevene. | les |
El vídeo es muy bueno. Quiero [verlo|ver lo|verle a él lo] otra vez. | Videoen er veldig god. Jeg vil se den igjen. | inf |
La paella está buenísima. ¿Quieres [probarla|probarlo|la probar]? | Paellaen er kjempegod. Vil du smake på den? | inf |
Este jersey es muy bonito. Voy a [comprarlo|comprarla|lo comprar]. | Denne genseren er veldig fin. Jeg skal kjøpe den. | inf |
¿La canción? ¡[Escúchala|La escucha|Escúchalo]! Es buenísima. | Sangen? Hør på den! Den er kjempebra. | imp |
¿El regalo? [Se lo|Le lo|Lo le] di a mi madre ayer. | Gaven? Jeg ga den til moren min i går. | selo |
¿Las fotos? [Te las|Las te|Te los] envío esta tarde. | Bildene? Jeg sender dem til deg i ettermiddag. | to |
A Camila [le|la|se] duele la cabeza desde esta mañana. | Camila har hatt vondt i hodet siden i morges. | le |
¿La verdad? No [se la|le la|la se] he dicho a nadie. | Sannheten? Jeg har ikke sagt den til noen. | selo |
Tus amigos te esperan. ¡[Llámalos|Los llama|Llámalas]! | Vennene dine venter på deg. Ring dem! | imp |
Ayer vi a Lucía y [la|le lo|se] invité a la fiesta. | I går så jeg Lucía og inviterte henne på festen. | la |`, ROB, "Finn ut hva pronomenet står i stedet for: Er det en ting eller en person, entall eller flertall, hankjønn eller hunkjønn?");
const OBO = OV(obank(`Jeg kjøper den. (boka: <el libro>) | (Yo) lo compro. | la/le
Jeg ser henne. | (Yo) la veo (a ella). | lo/ella
Kan du hjelpe meg? | ¿Puedes ayudarme? = ¿Me puedes ayudar? = ¿Me ayudas? = ¿Podrías ayudarme? = ¿Me podrías ayudar? = ¿Puede ayudarme? = ¿Me puede ayudar? | yo/mí || Pronomenet kan henge på infinitiven eller stå foran det bøyde verbet.
Jeg vet det ikke. | (Yo) no lo sé. | la/sabo
Jeg ga henne en bok. | (Yo) le [di/regalé] un libro (a ella). | la/doy
Hun elsker meg. | (Ella) me quiere. = (Ella) me ama. | yo/mi
Vi har alt gjort dem. (leksene: <los deberes>) | (Nosotros) ya los hemos hecho. = (Nosotros) los hemos hecho ya. = Ya los hicimos. = Los hicimos ya. = Ya los hemos terminado. | las/lo
Hva sa du til ham? | ¿Qué le dijiste? = ¿Qué le dijiste a él? = ¿Qué le has dicho? | lo/él
Jeg skal ringe deg i morgen. | Voy a llamarte mañana. = Te voy a llamar mañana. = Mañana te voy a llamar. = Mañana voy a llamarte. = Te llamo mañana. = Mañana te llamo. = Te llamaré mañana. | tú/ti
Jeg finner dem ikke. (nøklene: <las llaves>) | (Yo) no las encuentro. | los/les
Jeg gir den til deg. (gaven: <el regalo>) | (Yo) te lo [doy/regalo] (a ti). | la/tú || Først til hvem, så hva: <te lo>.
Vil du se den? (filmen: <la película>) | ¿Quieres verla? = ¿La quieres ver? = ¿Tú quieres verla? | lo/ella`));
const OBG = GR(gruppebank(`lo | el móvil ; el billete ; el coche ; el jersey ; un problema ; el pan ; el mapa || Hankjønn entall. Merk at <problema> og <mapa> er hankjønn.
la | la bici ; la verdad ; la falda ; una foto ; la canción ; la mano || Hunkjønn entall. Merk at <foto> og <mano> er hunkjønn.
los | los zapatos ; los deberes ; los vasos ; los idiomas ; mis primos ; los viajes || Hankjønn flertall.
las | las gafas ; las entradas ; las fotos ; las ciudades ; mis amigas ; las flores || Hunkjønn flertall.`), { sorter: "Hvilket pronomen kan stå i stedet for ordet?", hvilke: "Hvilke ord kan byttes ut med **<#>**?" }, "Se på artikkelen: <el> → <lo>, <la> → <la>, <los> → <los>, <las> → <las>.");
const OBS = spm(`V ¿Tienes el pasaporte? | Sí, lo tengo. | Sí, la tengo. | Sí, le tengo. | Sí, tengo lo. || <El pasaporte> er hankjønn entall, og pronomenet står foran verbet.
V ¿Conoces a mi hermana? | No, no la conozco. | No, no lo conozco. | No, no conozco la. | No, no se conozco. || En bestemt kvinne: <la>.
V ¿Has traído las bebidas? | Sí, las he traído. | Sí, he las traído. | Sí, los he traído. | Sí, he traídolas. || Pronomenet står foran <he>, aldri mellom <he> og partisippet.
V ¿Qué le regalas a tu padre? | Le regalo un reloj. | Lo regalo un reloj. | Regalo le un reloj. | Él regalo un reloj. || Gaven går til ham: <le>.
V ¿Quieres escribir el mensaje? | Sí, quiero escribirlo. | Sí, quiero lo escribir. | Sí, quiero escribirla. | Sí, quiero escribirle el. || Etter infinitiv henger pronomenet bakpå.
V ¿Cuándo compraste los billetes? | Los compré ayer. | Las compré ayer. | Compré los ayer. | Les compré ayer. || <Los billetes> → <los>, foran verbet.
V ¿Le has dicho la verdad a Mateo? | Sí, se la he dicho. | Sí, le la he dicho. | Sí, la le he dicho. | Sí, se lo he dicho a la verdad. || <Le> + <la> blir <se la>.
V ¿Me prestas tu bici? | Sí, te la presto. | Sí, la te presto. | Sí, me la prestas. | Sí, se te presto. || Til deg (<te>) + den (<la>): <te la>. <Prestar> = låne bort.
v <¿Los has visto?> Hva kan <los> være? | Vennene dine | Lucía | Brillene (<las gafas>) | Døra || <Los> er hankjønn flertall eller en blandet gruppe.
v <Le dije que no.> Hvem sa jeg nei til? | Til ham eller henne | Til deg og meg | Til dem | Til oss || <Le> er entall. Sammenhengen viser om det er han eller hun, og man kan legge til <a él> eller <a ella>.
v <Te lo explico mañana.> Hva betyr det? | Jeg forklarer det til deg i morgen | Du forklarer det til meg i morgen | Jeg forklarer deg til ham i morgen | Han forklarer det for oss i morgen || <Te> = til deg, <lo> = det, <explico> = jeg forklarer.
v Norsk: «Jeg ser den ikke.» Hvor skal <lo> stå på spansk? | Mellom <no> og verbet: <No lo veo.> | Helt først: <Lo no veo.> | Helt sist: <No veo lo.> | Det er det samme || <No> + pronomen + bøyd verb.
M Trykk på setningen som er feil. | La conozco muy bien. / No lo he comido. / Conozco la muy bien. / Voy a verla mañana. | 2 || Foran det bøyde verbet: <La conozco.>
M Trykk på setningen som er feil. | Le doy el libro. / Se lo doy. / Le lo doy. / Te lo doy. | 2 || <Le lo> finnes ikke. Det blir <se lo>.
M Trykk på setningen som er feil. | Quiero comprarla. / La quiero comprar. / Quiero la comprar. / No la quiero comprar. | 2 || Enten foran <quiero> eller festet til <comprar>, aldri løst imellom.
G Fyll ut samtalen. | —¿Dónde están mis zapatos?\\n—[Los|Las|Lo] vi en el salón.\\n—¿Y mi chaqueta?\\n—[La|Lo|Le] tienes en la mano. || <Los zapatos> → <los>. <La chaqueta> → <la>.
G Fyll ut samtalen. | —¿Has hablado con Marta?\\n—Sí, ayer [la|lo|las] vi y [le|la lo|se] conté todo. || <La vi> = jeg så henne. <Le conté todo> = jeg fortalte alt til henne.
G Fyll ut samtalen. | —¡Qué camiseta tan bonita!\\n—¿[Te|Tú|Se] gusta? [La|Lo|Las] compré en México.\\n—¿[Me la|La me|Me lo] dejas? || <La camiseta> → <la>. <Me la dejas> = låner du den til meg.`.replace(/\\n/g, "¶"));
ferd({ id: "es10-objekt", kap: "Mer å si noe med", navn: "Den, det, dem: lo, la, le", ikon: "lo la", om: "Slipp å gjenta ordene, og sett pronomenet på riktig plass.",
  forklar: () => [
    { t: "Du vil ikke si «boka» fem ganger. På norsk sier du «den» eller «dem». Spansk ser på **kjønn og tall**. I Spania hører du også <le veo> om en mann. Det er godtatt der, men <lo veo> er riktig overalt.", f: tab([["", "Hankjønn", "Hunkjønn"], ["Entall", "<el libro> → **<lo>**", "<la llave> → **<la>**"], ["Flertall", "<los libros> → **<los>**", "<las llaves> → **<las>**"]]) },
    { t: "Pronomenet står **foran** det bøyde verbet. Det er motsatt av norsk.", f: linjer([["¿El libro?", ["Lo", "rod", "den"], ["tengo", "bla", "har jeg"], "en casa."], ["No", ["lo", "rod", "den"], ["tengo", "bla", "har jeg"], "."]]) },
    { t: "Når noe går **til** noen, brukes <me, te, le, nos, os, les>. Det gjelder verb som <dar, decir, escribir, regalar> – og <gustar>, som du kan fra før.", f: linjer([[["Le", "gronn", "til henne/ham"], "doy un regalo."], [["Me", "gronn", "til meg"], "escribe todos los días."]]) },
    { t: "Med infinitiv har du to valg, og begge er like riktige:", f: linjer([["Quiero", ["verlo", "bla"], "."], [["Lo", "bla"], "quiero ver."]]) },
    { t: "Har du to pronomen, kommer personen først: <Te lo doy> (jeg gir det til deg). <Le lo> går ikke an, så <le> blir <se>: <Se lo doy> (jeg gir det til ham eller henne).", f: feilrett([["Le lo doy.", "Se lo doy."]]) }
  ],
  oppgave: grader([[B.fyll(OBJ), OBG.sorter(2, 3), av(OBS), B.fyll(OBJ)], [B.fyll(OBJ), OBG.sorter(3, 2), av(OBS), OBO.bygg, OBG.hvilke], [B.fyll(OBJ), av(OBS), OBO.bygg, OBG.sorter(4, 2), B.velg(OBJ)], [av(OBS), OBO.bygg, OBO.skriv, B.rett(OBJ), B.fylle(OBJ, 3)], [OBO.skriv, B.rett(OBJ), av(OBS), B.fylle(OBJ, 4), B.flere(OBJ)]]),
  rask: B.rask(OBJ) });

/* ---------- Meninger ---------- */
const MEN = PAR(parbank(`Creo que … = Jeg tror at …
En mi opinión, … = Etter min mening …
Me parece interesante. = Jeg synes det er interessant.
Me encanta. = Jeg elsker det.
No me gusta nada. = Jeg liker det ikke i det hele tatt.
Estoy de acuerdo. = Jeg er enig.
No estoy de acuerdo. = Jeg er uenig.
Me interesa mucho. = Det interesserer meg veldig.
Me da igual. = Det er det samme for meg.
Prefiero … = Jeg foretrekker …
Tienes razón. = Du har rett.
Me aburre. = Det kjeder meg.
Depende. = Det kommer an på.
¿Qué te parece? = Hva synes du?
Por un lado … por otro lado … = På den ene siden … på den andre siden …
No lo tengo claro. = Jeg er ikke helt sikker.
Me molesta el ruido. = Bråket plager meg.
Vale la pena. = Det er verdt det.
Pienso lo mismo. = Jeg mener det samme.
Es verdad, pero … = Det er sant, men …`), { par: "Koble uttrykket til betydningen.", a: "Hva sier du på spansk?", b: "Hva betyr uttrykket?" });
const RME = {
  en: "Når det du liker er entall eller et verb, brukes entall: <me gusta el cine, me encanta leer>.",
  fl: "Når det du liker er flertall, brukes flertall: <me gustan los perros, me interesan los idiomas>.",
  hvem: "Foran <gusta> kommer den som liker: <me, te, le, nos, os, les>.",
  ind: "Etter <creo que> og <pienso que> kommer vanlig nåtid: <Creo que es buena idea.>",
  a: "Vil du understreke hvem, sier du <a mí, a ti, a Lucía …>, men <me, te, le …> må være med likevel.",
  enig: "Å være enig heter <estar de acuerdo>, og å ha rett heter <tener razón>.",
  tamb: "<A mí también> = det gjør jeg også. <A mí tampoco> = ikke jeg heller. Med <me gusta> må <a mí> være med.",
  que: "På spansk må <que> (at) alltid være med: <Creo que …>"
};
const MEB = bank(`Me [encanta|encantan|encanto] la música cubana. | Jeg elsker cubansk musikk. | en | encantar
Me [gustan|gusta|gusto] los perros grandes. | Jeg liker store hunder. | fl | gustar
Creo [que|–|de] es una buena idea. | Jeg tror det er en god idé. | que |
¿[Te|Tú|Se] interesa la política? | Er du interessert i politikk? | hvem |
A Lucía [le|la|se] encanta el flamenco. | Lucía elsker flamenco. | a |
Me [parece|parecen|parezco] muy caro. | Jeg synes det er veldig dyrt. | en | parecer
No [estoy|soy|tengo] de acuerdo contigo. | Jeg er ikke enig med deg. | enig | estar
[Tienes|Eres|Estás] razón, es demasiado tarde. | Du har rett, det er for sent. | enig | tener
A mí me [interesan|interesa|intereso] los idiomas. | Jeg er interessert i språk. | fl | interesar
Nos [gusta|gustan|gustamos] cocinar juntos. | Vi liker å lage mat sammen. | en | gustar
—No me gusta el frío. —A mí [tampoco|también|no]. | – Jeg liker ikke kulde. – Ikke jeg heller. | tamb |
—Me encantan los libros. —A mí [también|tampoco|sí no]. | – Jeg elsker bøker. – Det gjør jeg også. | tamb |
¿Qué te [parecen|parece|pareces] estas fotos? | Hva synes du om disse bildene? | fl | parecer
A mis padres [les|los|le] molesta el ruido. | Bråket plager foreldrene mine. | a |
Pienso [que|–|si] los exámenes orales son útiles. | Jeg mener at muntlige prøver er nyttige. | que |
A Thiago le [aburren|aburre|aburro] las películas de guerra. | Thiago synes krigsfilmer er kjedelige. | fl | aburrir
[A mí|Yo|Mi] me da igual. | Det er det samme for meg. | a |
Creo que Mateo [tiene|tener|tengo] razón. | Jeg tror Mateo har rett. | ind | tener
En mi opinión, los deberes [son|sean|ser] necesarios. | Etter min mening er lekser nødvendig. | ind | ser
¿A vosotros [os|vos|les] gustó el concierto? | Likte dere konserten? | hvem |
Me [encantó|encantaron|encanté] la película de ayer. | Jeg elsket filmen i går. | en | encantar
Me [parecieron|pareció|parecí] muy aburridos los dos libros. | Jeg synes begge bøkene var veldig kjedelige. | fl | parecer`, RME, "Hva er det som liker, og hva er det som blir likt? Verbet følger det som blir likt.");
const MEO = OV(obank(`Jeg tror det er en god idé. | (Yo) [creo/pienso/opino] que es [una buena idea/buena idea]. = Me parece [una buena idea/buena idea]. = Me parece que es [una buena idea/buena idea]. | ser/está
Jeg er ikke enig. | (Yo) no estoy de acuerdo (contigo). | soy/tengo
Hva synes du? | ¿Qué te parece? = ¿(Y) a ti qué te parece? = ¿Qué te parece a ti? = ¿Qué piensas (tú)? = ¿(Y) tú qué piensas? = ¿Qué opinas (tú)? = ¿Tú qué opinas? | tú/eres
Lucía elsker å danse. | A Lucía le encanta bailar. = Lucía ama bailar. | encantan/la
Du har rett. | (Tú) tienes razón. | eres/estás
Jeg er interessert i historie. | Me interesa la historia. = A mí me interesa la historia. = (Yo) estoy [interesado/interesada] en [la historia/historia]. | interesan/soy
Vi liker ikke kaldt vær. | No nos gusta el frío. = No nos gusta el [tiempo/clima] frío. = A nosotros no nos gusta el frío. | gustan/nosotros
Etter min mening er boka bedre enn filmen. | En mi opinión, el libro es mejor que la película. = En mi opinión, es mejor el libro que la película. = Para mí, el libro es mejor que la película. = [Creo/Pienso] que el libro es mejor que la película. | más/bien
Jeg synes bildene er fine. | Me parecen [bonitas/lindas] las [fotos/imágenes]. = Las [fotos/imágenes] me parecen [bonitas/lindas]. = Me parece que las [fotos/imágenes] son [bonitas/lindas]. = Creo que las [fotos/imágenes] son [bonitas/lindas]. | parece/bonitos
Jeg foretrekker å bo i byen, fordi det er mer å gjøre. | Prefiero vivir en la ciudad porque hay más cosas que hacer. = Prefiero vivir en la ciudad porque hay más cosas para hacer. = Prefiero vivir en la ciudad porque hay más que hacer. | es/tiene`));
const MED = samtaler(`@ Dere diskuterer skoleuniform.
Camila: Creo que los uniformes son una buena idea.
Tú: …
= No estoy de acuerdo, porque todos somos diferentes. | No, gracias, ya tengo uno, pero me queda un poco pequeño. | Soy de acuerdo, pero no me gusta nada. || Du sier om du er enig, og du gir en grunn. Husk <estar de acuerdo>, ikke <ser>.
@ Dere har sett en film.
Mateo: ¿Qué te pareció la película?
Tú: …
= Me gustó mucho, pero fue un poco larga. | Me parezco mucho a mi padre. | Sí, gracias, con palomitas grandes y una botella de agua. || <¿Qué te pareció?> = Hva syntes du? <Parecerse a> er å ligne på noen.
@ Læreren spør.
Profesora: ¿Prefieres trabajar solo o en grupo?
Tú: …
= Prefiero trabajar en grupo, porque aprendo más. | Sí, prefiero. | El grupo de trabajo empieza a las diez en la clase tres. || Spørsmålet har to alternativer. Velg ett, og si hvorfor.
@ En venn er uenig med deg.
Thiago: El fútbol es muy aburrido.
Tú: …
= Puede ser, pero a mí me encanta. ¿Qué deporte te gusta a ti? | No sabes nada de deportes, no entiendes nada, y nunca vas a saber nada. | Me aburro el fútbol. || Du er uenig på en hyggelig måte, og holder samtalen i gang med et spørsmål.
@ Dere snakker om lekser.
Amina: En mi opinión, no necesitamos deberes.
Tú: …
= Por un lado tienes razón, pero por otro lado ayudan a recordar. | Los deberes están en la mesa de la cocina, al lado de tu mochila. | Por un lado, sí. Por otro lado, también sí. || Med <por un lado … por otro lado> får du fram begge sider.
@ Noen spør om noe du ikke har tenkt på.
Lucía: ¿Es mejor vivir en el campo o en la ciudad?
Tú: …
= Depende. En el campo hay más tranquilidad, pero menos cosas que hacer. | No lo sé. | En el campo hay ciudad. || <Depende> (det kommer an på) er et helt greit svar når du forklarer hvorfor.
@ Dere hører på en ny sang.
Andrés: Esta canción no me gusta nada.
Tú: …
= A mí tampoco. La letra es muy repetitiva. | A mí también, me encanta, la escucho todos los días. | Yo no gusto. || Etter en nektende setning: <a mí tampoco>.
@ Du vil vite mer.
Hugo: Creo que los móviles son un problema en clase.
Tú: …
= ¿Por qué crees eso? ¿Puedes dar un ejemplo? | Mi móvil es negro y lo compré el año pasado en internet. | No tengo problema móvil. || Å be om en grunn og et eksempel er en god måte å drive samtalen på.
@ Dere planlegger en klassetur.
Jonas: ¿Qué os parece si vamos a la montaña?
Tú: …
= Me parece bien, aunque prefiero la playa. | Me parezco bien. | La montaña más alta de España es el Teide. || <Me parece bien> = det synes jeg er greit. <Aunque> = selv om.
@ Noen har misforstått deg.
Marta: Entonces, ¿odias las redes sociales?
Tú: …
= No, no es eso. Me gustan, pero creo que pasamos demasiado tiempo en ellas. | Sí, no, no sé. | Sí, las odio, por eso las uso todos los días y me encantan mucho. || <No es eso> = det er ikke det jeg mener. Så sier du det tydeligere.`);
const MER = spm(`C Enig eller uenig? | enig: Tienes razón. ; Pienso lo mismo. ; Claro que sí. / uenig: No estoy de acuerdo. ; No lo creo. ; Al contrario. || <Al contrario> = tvert imot.
C Enig eller uenig? | enig: Estoy de acuerdo. ; Exacto. ; A mí también me lo parece. / uenig: ¡Qué va! ; No es verdad. ; No lo veo así. || <¡Qué va!> = overhodet ikke.
R Fra det du liker minst til det du liker best. | Lo odio. / No me gusta mucho. / Me gusta. / Me gusta mucho. / Me encanta. || <Odiar> er sterkest negativt, <encantar> sterkest positivt.
R Sett meningen sammen til et godt lite innlegg. | Creo que los animales no deben estar en el circo. / En primer lugar, viven en espacios muy pequeños. / Además, viajan mucho y sufren estrés. / Por eso prefiero los circos sin animales. || Mening, første grunn, ny grunn, konklusjon.
F ¿Qué frases expresan una opinión? | Creo que es injusto. ; Me parece genial. ; Para mí, es lo más importante. | El tren sale a las dos. ; Madrid es la capital de España. || Når toget går, og hva hovedstaden heter, er fakta som kan sjekkes.
F ¿Qué frases expresan una opinión? | En mi opinión, es caro. ; Es el mejor libro del mundo. | Cuesta veinte euros. ; Tiene doscientas páginas. ; Se publicó en 2015. || Pris, sidetall og år kan sjekkes. «Best i verden» er en mening.`);
ferd({ id: "es10-mening", kap: "Mer å si noe med", navn: "Si hva du mener", ikon: "creo", om: "Mene, begrunne, være enig og være uenig på en god måte.",
  forklar: () => [
    { t: "På muntlig eksamen får du nesten alltid spørsmålet «Hva synes du?». Da trenger du en start:", f: bokser([["<Creo que … / Pienso que …>", "Jeg tror/mener at … (husk <que>)", "bla"], ["<Me parece …>", "Jeg synes det er …: <Me parece difícil.>", "gronn"], ["<En mi opinión, … / Para mí, …>", "Etter min mening …", "oransje"]]) },
    { t: "<Encantar, interesar, parecer, molestar> og <aburrir> virker som <gustar>: Verbet følger **det du liker**, ikke deg.", f: tab([["En ting eller et verb", "Flere ting"], ["<Me encanta el mar.>", "<Me encantan los perros.>"], ["<Me interesa leer.>", "<Me interesan los idiomas.>"], ["<Me parece caro.>", "<Me parecen caros.>"]]) },
    { t: "En mening uten grunn er tynn. Bruk **mening + <porque> + grunn + eksempel**:", f: linjer([[["Creo que", "bla", "mening"], "es importante aprender idiomas"], [["porque", "gronn", "grunn"], "puedes hablar con más gente."], [["Por ejemplo,", "oransje", "eksempel"], "yo hablo con Mateo en español."]]) },
    { t: "Enig? <Estoy de acuerdo. Tienes razón.> Uenig? <No estoy de acuerdo. No lo creo.>", f: feilrett([["Soy de acuerdo.", "Estoy de acuerdo."], ["Eres razón.", "Tienes razón."]]) },
    { t: "«Det gjør jeg også» og «ikke jeg heller»:", f: prat([["Lucía", "Me encanta bailar."], ["Amina", "A mí también. Pero no me gusta cantar."], ["Lucía", "A mí tampoco."]], ["Jeg elsker å danse.", "Jeg også. Men jeg liker ikke å synge.", "Ikke jeg heller."]) }
  ],
  oppgave: grader([[MEN.par(4), MEN.b, B.fyll(MEB), replikk(MED)], [MEN.par(5), MEN.a, B.fyll(MEB), replikk(MED), av(MER)], [MEN.a, B.fyll(MEB), replikk(MED), av(MER), MEO.bygg], [B.skriv(MEB), MEO.bygg, replikk(MED), B.rett(MEB), av(MER), MEO.skriv], [MEO.skriv, B.rett(MEB), replikk(MED), B.skriv(MEB), B.flere(MEB)]]) });

/* ---------- Imperativ ---------- */
const RIP = {
  tu: "<Tú>-formen av imperativ er lik <él/ella>-formen i nåtid: <habla, come, abre>.",
  uten: "De uregelrette korte formene for <tú>: <di, haz, ve, pon, sal, sé, ten, ven>.",
  usted: "<Usted>-formen bytter endelse: <-ar> får <-e>, og <-er/-ir> får <-a>: <hable, coma, abra>.",
  nei: "Med <no> foran bytter også <tú> endelse: <no hables, no comas, no te preocupes>. Lær dem som faste uttrykk.",
  pron: "Pronomenet henger bakpå i en oppfordring uten <no>, og da trengs det ofte aksent: <dime, llámame, siéntate>. Med <no> står det foran: <no me llames>.",
  vos: "<Vosotros>-formen: bytt <-r> i infinitiv med <-d>: <hablad, comed, venid>. I Latin-Amerika sier man <ustedes>-formen til alle: <hablen>."
};
const IMV = bank(`[Abre|Abres|Abrir] la ventana, por favor. | Åpne vinduet, er du snill. | tu | abrir, tú
[Escucha|Escuchas|Escuche] esta canción, amigo. | Hør på denne sangen, kompis. | tu | escuchar, tú
[Come|Comes|Coma] más fruta, hija. | Spis mer frukt, jenta mi. | tu | comer, tú
[Ven|Vienes|Viene] aquí un momento, Hugo. | Kom hit et øyeblikk, Hugo. | uten | venir, tú
[Haz|Haces|Hace] los deberes antes de cenar, Lucía. | Gjør leksene før middag, Lucía. | uten | hacer, tú
[Pon|Pones|Pone] los vasos en la mesa, cariño. | Sett glassene på bordet, vennen. | uten | poner, tú
[Dime|Me di|Dices me] la verdad, Pablo. | Si meg sannheten, Pablo. | pron | decir + me, tú
[Sal|Sales|Sale] de la cocina, Taco. ¡Ahora mismo! | Gå ut av kjøkkenet, Taco. Med en gang! | uten | salir, tú
[Ten|Tienes|Tiene] cuidado con el perro, niño. | Pass deg for hunden, gutt. | uten | tener, tú
Señora, [pase|pasa|pasas] por aquí, por favor. | Kom denne veien, frue. | usted | pasar, usted
Señor, [espere|espera|esperas] un momento. | Vent et øyeblikk, min herre. | usted | esperar, usted
[Siéntate|Te sienta|Siente te] aquí, Camila. | Sett deg her, Camila. | pron | sentarse, tú
No te [preocupes|preocupas|preocupa]. Todo va a salir bien. | Ikke bekymre deg. Alt kommer til å gå bra. | nei |
No [toques|tocas|toca] eso, Hugo. Está caliente. | Ikke rør det, Hugo. Det er varmt. | nei |
No [olvides|olvidas|olvida] las llaves, Marta. | Ikke glem nøklene, Marta. | nei |
¡No [corras|corres|corre]! El suelo está mojado, Andrés. | Ikke løp! Gulvet er vått, Andrés. | nei |
[Llámame|Me llama|Llama me] cuando llegues, hijo. | Ring meg når du kommer fram, gutten min. | pron | llamar + me, tú
[Firme|Firma|Firmas] usted aquí, por favor. | Skriv under her, er De snill. | usted | firmar, usted
Chicos, [abrid|abres|abra] los libros por la página diez. | Gutter, åpne bøkene på side ti. | vos | abrir, vosotros
[Sé|Ser|Eres] amable con tu hermano. | Vær grei mot broren din. | uten | ser, tú
[Ve|Va|Vete a] al médico si te duele tanto, hermano. | Gå til legen hvis det gjør så vondt, bror. | uten | ir, tú
No le [digas|dices|di] nada a mamá. Es una sorpresa, Hugo. | Ikke si noe til mamma. Det er en overraskelse, Hugo. | nei |
Perdone, [siga|sigue|sigues] todo recto y gire a la izquierda. | Unnskyld, gå rett fram og sving til venstre. | usted | seguir, usted
No me [mires|miras|mira] así, por favor, Sara. | Ikke se på meg sånn, vær så snill, Sara. | nei |`, RIP, "Er det <tú> eller <usted>? Er det <no> foran? Se hvem som får beskjeden.").map(x => ({ ...x, nb: `<${x.k === "usted" ? "usted" : x.k === "vos" ? "vosotros" : "tú"}>: ${x.nb}` }));   // familie og venner kan også være <usted>, for eksempel i Colombia
const IPAR = PAR(parbank(`di = decir
haz = hacer
ve = ir
pon = poner
sal = salir
sé = ser
ten = tener
ven = venir
siéntate = sentarse
levántate = levantarse
empieza = empezar
duerme = dormir
pide = pedir
vuelve = volver`), { par: "Koble oppfordringen til verbet.", a: "Hvordan sier du det til en venn (<tú>)?", b: "Hvilket verb er dette?" }, "");
const IUT = PAR(parbank(`No te preocupes. = Ikke bekymre deg.
¡Ten cuidado! = Pass på!
¡Date prisa! = Skynd deg!
Espera un momento. = Vent litt.
¡Cállate! = Hold munn!
No pasa nada. = Det går fint.
¡Ánimo! = Stå på!
Dime. = Fortell.
No me digas. = Det sier du ikke!
Déjame en paz. = La meg være i fred.
¡Mira! = Se!
¡Venga, vamos! = Kom igjen, vi går!
Perdona. = Unnskyld. (til en venn)
Perdone. = Unnskyld. (høflig)
Oiga, por favor. = Hallo, unnskyld. (høflig, for å få oppmerksomhet)
Prohibido el paso. = Ingen adgang.`), { par: "Koble uttrykket til betydningen.", a: "Hva sier du på spansk?", b: "Hva betyr det?" });
const ITU = GR(gruppebank(`tú (en venn) | Mira esto. ; Pasa, pasa. ; Dime tu nombre. ; Siéntate. ; Perdona, ¿tienes hora? ; No te preocupes. ; Espera aquí. ; Escribe tu nombre. || <Tú>-formen ligner på nåtid.
usted (høflig) | Mire esto. ; Pase, por favor. ; Dígame su nombre. ; Siéntese. ; Perdone, ¿tiene hora? ; No se preocupe. ; Espere aquí. ; Escriba su nombre. || <Usted>-formen har byttet <a> og <e>, og bruker <su> og <se>.`), { sorter: "Snakker man til en venn eller høflig til en ukjent? Sorter.", hvilke: "Hvilke setninger sier man til **#**?" }, "Se på endelsen, og på <te/se> og <tu/su>.");
const IMS = spm(`v På en dør i Spania står det <EMPUJAR>. Hva gjør du? | Skyver | Trekker | Banker på | Ringer på || <Empujar> = skyve. <Tirar> = trekke. På skilt brukes ofte infinitiv i stedet for imperativ.
v På et skilt i en park står det <No pisar el césped>. Hva betyr det? | Ikke gå på gresset | Ikke mat fuglene | Ikke plukk blomster | Ikke løp || <Pisar> = tråkke på, <el césped> = gresset.
v <Prohibido fumar.> Hva betyr det? | Røyking forbudt | Røyking tillatt | Fare for brann | Ingen adgang || <Prohibido> + infinitiv = forbudt å …
v På en maskin står det <Introduzca una moneda>. Hva skal du gjøre? | Putte inn en mynt | Ta en billett | Trykke på knappen | Vente || <Introduzca> er <usted>-formen av <introducir>. Maskiner er høflige.
v <No tocar. Pintura fresca.> Hvorfor skal du ikke ta på veggen? | Den er nymalt | Den er varm | Den er skitten | Den er gammel || <Pintura fresca> = fersk maling.
V Una señora mayor te pregunta por la estación. ¿Qué dices? | Siga todo recto, señora. | Sigue todo recto, tía. | Seguir todo recto. | Sigo todo recto. || Til en eldre person du ikke kjenner, passer <usted>.
V Tu amigo está nervioso por el examen. ¿Qué le dices? | ¡Tranquilo, no te preocupes! | ¡Cállese, por favor! | Prohibido el examen. | Preocúpate mucho. || <Tranquilo> = ro deg ned (til en jente: <tranquila>).
V Tu hermana sale de casa y llueve. ¿Qué le dices? | Coge el paraguas. | No cojas el paraguas. | Coja el paraguas, señora. | El paraguas es rojo. || <Coge> er <tú>-formen. I mange land i Latin-Amerika sier man <toma> eller <lleva>, fordi <coger> er et grovt ord mange steder der.
V Quieres hacerle una foto a alguien. ¿Qué dices? | ¡Sonríe! | ¡Llora! | ¡Duerme! | ¡Corre! || <Sonreír> = smile.
R Sett oppskriften på <tortilla de patatas> i rekkefølge. | Pela las patatas y córtalas. / Fríe las patatas en aceite. / Mézclalas con los huevos. / Cocina la tortilla por los dos lados. || <Pelar> = skrelle, <freír> = steke i olje, <mezclar> = blande. Potetene blir <las> bakpå verbet.
R Sett instruksjonen i rekkefølge. | Abre la aplicación. / Escribe tu nombre y tu contraseña. / Elige una foto. / Pulsa «Publicar». || Åpne, logg inn, velg, trykk. <La contraseña> = passordet.
s <Venga> er både en høflig form av <venir> og et hverdagsuttrykk som betyr «kom igjen». | V || I Spania hører du <¡Venga!> hele tiden, også til venner.
s <Hablad> er vanlig å si til vennene sine i Mexico. | F || <Vosotros>-formene brukes i Spania. I Mexico sier man <hablen>, også til venner.
s I Argentina kan du høre <Mirá> og <Vení> til en venn. | V || Det er <vos>-formene, med trykket på siste stavelse.
G Fyll ut beskjeden fra mamma til Hugo. | Hugo: [Haz|Haces|Hace] la cama, [pon|pones|poner] la mesa y no [comas|comes|come] chocolate antes de cenar. || To oppfordringer uten <no> (<haz, pon>) og én med (<no comas>).
G Fyll ut det legen sier høflig. | [Abra|Abre|Abres] la boca, por favor. Ahora [respire|respira|respiras] profundo. No se [preocupe|preocupa|preocupes], no es grave. || Legen bruker <usted>: <abra, respire, no se preocupe>.
G Fyll ut det Lucía sier til en venn. | [Mira|Mire|Mirar], es ese autobús. [Sube|Suba|Subir] rápido y [bájate|bájese|bajar] en la plaza. || Til en venn: <tú>-formen.`);
const IMO = OV(obank(`Åpne døra! (til en venn) | Abre la puerta. | abres/abra
Vent et øyeblikk. (til en venn) | [Espera/Espérate] un [momento/minuto/segundo/momentito]. | esperas/espere
Kom hit! (til en venn) | Ven aquí. = Ven acá. | vienes/venga
Ikke bekymre deg. (til en venn) | No te preocupes. | preocupas/se
Fortell meg sannheten. (til en venn) | Dime la verdad. = Cuéntame la verdad. | di/dices
Ring meg i morgen. (til en venn) | Llámame mañana. | llama/llamas
Gjør leksene dine. (til en venn) | Haz tus deberes. = Haz los deberes. = Haz tu tarea. = Haz la tarea. | haces/hace
Vent et øyeblikk. (høflig) | Espere un momento. = Espere usted un momento. = Espere un momento, por favor. = Espere un minuto. | espera/esperas
Ikke glem nøklene. (til en venn) | No olvides las llaves. = No te olvides las llaves. = No te olvides de las llaves. = No olvides tus llaves. | olvidas/olvida
Sett deg her. (til en venn) | Siéntate [aquí/acá]. | sientas/sienta
Gå rett fram og sving til høyre. (høflig) | Siga todo recto y gire a la derecha. = Siga recto y gire a la derecha. = Vaya todo recto y gire a la derecha. = Siga (todo) [recto/derecho] y [doble/gire/tuerza] a la derecha. | sigue/gira`));
ferd({ id: "es10-imperativo", kap: "Mer å si noe med", navn: "Be noen gjøre noe", ikon: "¡haz!", om: "Oppfordringer til venner og ukjente, skilt og faste uttrykk.",
  forklar: () => [
    { t: "Til en venn (<tú>) bruker du den samme formen som <él/ella> i nåtid. Det holder for de fleste verb: <habla, come, abre, cierra>.", f: linjer([[["Abre", "bla", "åpne"], "la ventana, por favor."], [["Escucha", "bla", "hør på"], "esta canción."]]) },
    { t: "Åtte vanlige verb har en egen, kort form. Lær dem som en regle:", f: tab([["Verb", "tú", "Verb", "tú"], ["<decir>", "**<di>**", "<salir>", "**<sal>**"], ["<hacer>", "**<haz>**", "<ser>", "**<sé>**"], ["<ir>", "**<ve>**", "<tener>", "**<ten>**"], ["<poner>", "**<pon>**", "<venir>", "**<ven>**"]]) },
    { t: "Er du høflig (<usted>), bytter endelsen side: <-ar> får <e>, og <-er/-ir> får <a>.", f: tab([["", "tú", "usted"], ["<hablar>", "<habla>", "<hable>"], ["<comer>", "<come>", "<coma>"], ["<abrir>", "<abre>", "<abra>"], ["<venir>", "<ven>", "<venga>"]]) },
    { t: "Pronomenet henger bakpå, og trykket må ofte merkes med aksent: <llama> + <me> → <llámame>.", f: linjer([[["Llámame", "gronn", "ring meg"], "mañana."], [["Siéntate", "gronn", "sett deg"], "aquí."]]) },
    { t: "Med <no> bytter også <tú> endelse. På dette trinnet holder det å kunne de vanligste som faste uttrykk:", f: bokser([["<No te preocupes.>", "Ikke bekymre deg.", "bla"], ["<No olvides …>", "Ikke glem …", "gronn"], ["<No toques eso.>", "Ikke rør det.", "rod"]]) },
    { t: "En oppfordring høres vennligere ut med <por favor>, eller som et spørsmål: <¿Puedes abrir la ventana?> På skilt står det ofte infinitiv: <No pisar el césped>." }
  ],
  oppgave: grader([[B.fyll(IMV), IUT.par(4), IUT.b, IPAR.par(4)], [B.fyll(IMV), IUT.par(5), ITU.sorter(2, 3), av(IMS), IPAR.b], [B.fyll(IMV), av(IMS), IPAR.a, ITU.hvilke, IMO.bygg], [B.skriv(IMV), av(IMS), IMO.bygg, IMO.skriv, B.rett(IMV)], [IMO.skriv, B.rett(IMV), av(IMS), B.skriv(IMV), B.flere(IMV)]]),
  rask: (r, n) => r.sjanse(.5) ? B.rask(IMV)(r, n) : (x => ({ q: `<${x[0]}> til en venn`, svar: `<${x[1]}>`, feil: [`<${x[2]}>`, `<${x[3]}>`] }))(r.av([["decir", "di", "dices", "diga"], ["hacer", "haz", "haces", "haga"], ["ir", "ve", "vas", "vaya"], ["poner", "pon", "pones", "ponga"], ["salir", "sal", "sales", "salga"], ["tener", "ten", "tienes", "tenga"], ["venir", "ven", "vienes", "venga"], ["hablar", "habla", "hablas", "hable"], ["comer", "come", "comes", "coma"], ["abrir", "abre", "abres", "abra"]])) });

/* ---------- Por og para ---------- */
const RPP = {
  bruk: "<Para> viser hva noe skal brukes til.",
  mot: "<Para> + person = til (den som skal ha det).",
  hen: "<Para> + infinitiv = for å (hensikten).",
  frist: "<Para> + tidspunkt = til (fristen).",
  mening: "<Para mí> = for meg, etter min mening.",
  til: "<Para> + sted = i retning mot, til.",
  aars: "<Por> = på grunn av, på vegne av: årsaken bak.",
  gj: "<Por> = gjennom, langs, rundt omkring i.",
  dag: "<Por la mañana, por la tarde, por la noche> er faste uttrykk.",
  bytte: "<Por> = i bytte mot, for (en pris).",
  middel: "<Por> + kanal = på, via: <por teléfono, por internet>.",
  fast: "Fast uttrykk med <por>. Lær det som én bit.",
  hver: "<Por> = per: <dos veces por semana, sesenta kilómetros por hora>."
};
const PP = bank(`Este regalo es [para|por] ti. | Denne gaven er til deg. | mot |
Estudio [para|por] ser médica. | Jeg studerer for å bli lege. | hen |
[Por|Para] la mañana bebo café. | Om morgenen drikker jeg kaffe. | dag |
Gracias [por|para] tu ayuda. | Takk for hjelpen. | aars |
Paseamos [por|para] el parque. | Vi spaserer i parken. | gj |
Compré la bici [por|para] cien euros. | Jeg kjøpte sykkelen for hundre euro. | bytte |
Necesito el libro [para|por] el lunes. | Jeg trenger boka til mandag. | frist |
Te llamo [por|para] teléfono. | Jeg ringer deg på telefon. | middel |
Voy a España [para|por] aprender español. | Jeg skal til Spania for å lære spansk. | hen |
[Para|Por] mí, la familia es lo más importante. | For meg er familien det viktigste. | mening |
El partido se canceló [por|para] la lluvia. | Kampen ble avlyst på grunn av regnet. | aars |
Entreno tres veces [por|para] semana. | Jeg trener tre ganger i uka. | hver |
El tren [para|por] Sevilla sale a las nueve. | Toget til Sevilla går klokka ni. | til | | a
Había ropa [por|para] toda la habitación. | Det var klær overalt i rommet. | gj |
¿Hay algo [para|por] beber? | Er det noe å drikke? | hen | | de
[Por|Para] eso no vine ayer. | Det var derfor jeg ikke kom i går. | fast |
Esta taza es [para|por] el té. | Denne koppen er til te. | bruk |
Mi abuela dejó su trabajo [por|para] sus hijos. | Bestemoren min sluttet i jobben for barnas skyld. | aars |
Tenemos que terminar el trabajo [para|por] mañana. | Vi må gjøre ferdig arbeidet til i morgen. | frist |
Entramos [por|para] la ventana porque no teníamos llaves. | Vi gikk inn gjennom vinduet fordi vi ikke hadde nøkler. | gj |
Te cambio mi bocadillo [por|para] tu manzana. | Jeg bytter baguetten min mot eplet ditt. | bytte |
[Por|Para] fin han llegado las vacaciones. | Endelig er ferien kommet. | fast |
Leo un poco cada noche [para|por] relajarme. | Jeg leser litt hver kveld for å slappe av. | hen |
Madrid es famosa [por|para] sus museos. | Madrid er kjent for museene sine. | aars |`, RPP, "Peker det **framover** mot et mål, en person eller en frist (<para>), eller **bakover** mot årsaken eller veien dit (<por>)?");
const PPG = GR(gruppebank(`para | un regalo ___ mi madre ; estudio ___ aprender ; lo necesito ___ el viernes ; ___ mí, es fácil ; una mesa ___ cuatro personas ; gafas ___ leer ; un vaso ___ el agua ; me levanto temprano ___ estudiar || Mål, mottaker, frist og hensikt.
por | gracias ___ todo ; ayer ___ la noche ; te lo mando ___ correo ; lo vendí ___ diez euros ; ___ ejemplo ; ___ favor ; hablamos ___ videollamada ; una vez ___ mes || Årsak, vei, bytte, middel og faste uttrykk.`), { sorter: "Skal det stå <por> eller <para>? Sorter.", hvilke: "I hvilke uttrykk skal det stå **<#>**?" }, "Tenk mål (<para>) eller vei og årsak (<por>).");
const PPU = PAR(parbank(`por favor = vær så snill
por ejemplo = for eksempel
por fin = endelig
por eso = derfor
por supuesto = selvfølgelig
por lo menos = i det minste
¿por qué? = hvorfor? (av hvilken grunn)
¿para qué? = hvorfor? (med hvilket mål)
por la noche = om kvelden, om natta
por todas partes = overalt
por primera vez = for første gang
por cierto = forresten
para siempre = for alltid
para llevar = til å ta med
por aquí = her omkring
por si acaso = for sikkerhets skyld`), { par: "Koble det faste uttrykket til betydningen.", a: "Hva heter det på spansk?", b: "Hva betyr uttrykket?" });
const PPS = spm(`v <Lo hago por ti> og <Es para ti>. Hva betyr den **første**? | Jeg gjør det for din skyld | Det er til deg | Jeg gjør det på deg | Du gjør det for meg || <Por ti> = for din skyld (årsaken). <Para ti> = til deg (mottakeren).
v <Salgo por Madrid> og <Salgo para Madrid>. Hva betyr den **andre**? | Jeg reiser til Madrid | Jeg går ut rundt omkring i Madrid | Jeg reiser fra Madrid | Jeg reiser gjennom Madrid || <Para> viser målet. <Por> viser stedet man ferdes i.
v Norsk «for» kan bli både <por> og <para>. Hvilken setning får <para>? | Denne kaka er for deg. | Takk for maten. | Jeg betalte ti euro for den. | Hun er kjent for stemmen sin. || Kaka har en mottaker: <para ti>. De andre: <por>.
v Hvilken setning får <por>? | Vi gikk gjennom skogen. | Vi øver for å vinne. | Brevet er til Ana. | Leksa er til fredag. || Gjennom et sted: <por el bosque>.
V ¿Para qué estudias español? | Para viajar por América Latina. | Por la mañana. | Porque sí, por favor. | Para el español. || <¿Para qué?> spør om målet. Svaret begynner med <para> + infinitiv.
V ¿Por qué llegaste tarde? | Por el tráfico. | Para el tráfico. | Para llegar tarde. | Por la tarde. || <¿Por qué?> spør om årsaken: <por> + substantiv, eller <porque> + setning.
V En la cafetería: ¿Para tomar aquí o para llevar? | Para llevar, por favor. | Por llevar, para favor. | Me lo llevo por aquí siempre. | Para siempre. || <Para llevar> = til å ta med.
G Fyll ut e-posten. | Hola, Mateo: Gracias [por|para] tu mensaje. Tengo una sorpresa [para|por] ti. Te la doy el sábado [por|para] la tarde. || Takk **for**, en overraskelse **til** deg, på ettermiddagen.
G Fyll ut e-posten. | Este verano fuimos a Andalucía [para|por] ver a mis abuelos. Viajamos en coche [por|para] carreteras pequeñas y paramos en Ronda [para|por] comer. || For å besøke noen, langs småveier, og for å spise.
G Fyll ut det guiden sier. | El palacio tiene un comedor [para|por] doscientas personas. Ahora pasamos [por|para] el jardín [para|por] llegar a la torre. || Beregnet på noen, gjennom noe, for å komme fram. <El comedor> = spisesalen.
G Fyll ut. | Ahorro dinero [para|por] comprar un ordenador. Cuido a los niños de mi vecina [por|para] diez euros la hora. || Hensikt: <para>. Betaling: <por>.
M Trykk på setningen som er feil. | Este café es para mi padre. / Gracias para la comida. / Te llamo por la noche. / Lo compré por cinco euros. | 1 || <Gracias por la comida.>
M Trykk på setningen som er feil. | Estudio mucho para sacar buenas notas. / El examen es para el jueves. / Viajamos para toda Europa. / Por fin es viernes. | 2 || Rundt i Europa: <por toda Europa>.`);
ferd({ id: "es10-porpara", kap: "Mer å si noe med", navn: "Por eller para", ikon: "p/p", om: "To små ord for «for» og «til», og hvordan du velger.",
  forklar: () => [
    { t: "Norsk «for» og «til» blir noen ganger <por> og noen ganger <para>. Tenk på en pil: <para> peker **framover** mot målet. <Por> peker **bakover** mot årsaken, eller viser **veien**.", f: bokser([["<para> →", "mål, mottaker, frist, hensikt", "bla"], ["← <por>", "årsak, vei gjennom noe, bytte, middel", "oransje"]]) },
    { t: "Bruk <para> slik:", f: tab([["Hva", "Eksempel"], ["mottaker", "<un regalo para ti>"], ["for å", "<Estudio para aprender.>"], ["frist", "<para el lunes>"], ["mening", "<Para mí, es fácil.>"], ["retning", "<el tren para Sevilla>"]]) },
    { t: "Bruk <por> slik:", f: tab([["Hva", "Eksempel"], ["årsak", "<Gracias por la ayuda.>"], ["vei, omkring", "<Paseo por la playa.>"], ["pris, bytte", "<Lo compré por diez euros.>"], ["via", "<por teléfono, por internet>"], ["per", "<dos veces por semana>"]]) },
    { t: "Mange uttrykk med <por> læres som én bit: <por favor, por ejemplo, por fin, por eso, por la mañana, por supuesto>." },
    { t: "Test deg selv: Kan du si «for å» på norsk, og det handler om et mål, er det <para>.", f: feilrett([["Voy a la tienda por comprar pan.", "Voy a la tienda para comprar pan."]]) }
  ],
  oppgave: grader([[B.fyll(PP), PPU.par(4), PPG.sorter(2, 3), PPU.b], [B.fyll(PP), PPG.sorter(2, 4), PPU.par(5), PPU.a, av(PPS)], [B.fylle(PP), PPG.hvilke, av(PPS), PPU.a, B.velg(PP)], [B.fylle(PP, 4), av(PPS), B.rett(PP), B.flere(PP)], [B.fylle(PP, 5), av(PPS), B.rett(PP), B.flere(PP)]]),
  rask: (r, n) => { const x = r.av(vindu(PPU_L, n)); return { q: `<${x.a}>`, svar: x.b, feil: andre(r, PPU_L.map(y => y.b), x.b) }; } });

/* ---------- Bindeord ---------- */
const BIN = PAR(parbank(`y = og
pero = men
porque = fordi
o = eller
también = også
así que = så (følgelig)
por eso = derfor
cuando = når, da
si = hvis
aunque = selv om
además = dessuten
sin embargo = likevel
mientras = mens
como = siden, ettersom (først i setningen)
entonces = da, så
es decir = det vil si
por ejemplo = for eksempel
en cambio = derimot
ni … ni … = verken … eller …
no solo … sino también … = ikke bare … men også …
en primer lugar = for det første
en resumen = kort sagt`), { par: "Koble bindeordet til betydningen.", a: "Hva heter det på spansk?", b: "Hva betyr bindeordet?" });
const RBI = {
  y: "<Y> blir <e> foran i-lyd: <padre e hijo>. <O> blir <u> foran o-lyd: <siete u ocho>.",
  aars: "<Porque> gir årsaken. <Por eso> og <así que> gir følgen.",
  mot: "<Pero> = men. <Sin embargo> betyr omtrent det samme, men er mer skriftlig og står etter punktum.",
  sino: "Etter en nektelse, når du retter på noe: <No es rojo, sino azul.> (ikke … men …)",
  aunque: "<Aunque> = selv om.",
  si: "<Si> (uten aksent) = hvis. <Sí> (med aksent) = ja.",
  como: "<Como> først i setningen gir årsaken: siden, ettersom.",
  til: "<Además> legger til noe nytt.",
  ni: "<Ni … ni …> = verken … eller …",
  que: "<Que> binder setninger sammen: som, at. Det kan aldri sløyfes på spansk."
};
const BIB = bank(`Quiero ir a la playa, [pero|porque|y] está lloviendo. | Jeg vil på stranda, men det regner. | mot |
No voy a la fiesta [porque|pero|por eso] estoy enferma. | Jeg går ikke på festen fordi jeg er syk. | aars |
Estoy enferma, [así que|porque|pero] me quedo en casa. | Jeg er syk, så jeg blir hjemme. | aars |
[Si|Sí|Cuando que] tienes tiempo, llámame. | Ring meg hvis du har tid. | si |
Me gusta el chico [que|–|quién] trabaja en la cafetería. | Jeg liker gutten som jobber på kafeen. | que |
[Aunque|Porque|Si] hace frío, vamos a bañarnos. | Selv om det er kaldt, skal vi bade. | aunque |
El hotel es barato. [Además|Pero|Aunque], está cerca de la playa. | Hotellet er billig. Dessuten ligger det nær stranda. | til |
Mi madre [e|y|o] Isabel son amigas. | Moren min og Isabel er venninner. | y |
Tengo siete [u|o|y] ocho euros. | Jeg har sju eller åtte euro. | y |
No es española, [sino|pero|también] argentina. | Hun er ikke spansk, men argentinsk. | sino |
[Como|Pero|Así que] no tenía dinero, volví a pie. | Siden jeg ikke hadde penger, gikk jeg hjem. | como |
Perdió el móvil y [por eso|porque|aunque] no contestó. | Han mistet mobilen, og derfor svarte han ikke. | aars |
No me gusta [ni|o|y] el café ni el té. | Jeg liker verken kaffe eller te. | ni |
Vivir en el centro es caro. [Sin embargo|Por eso|Además], mucha gente quiere vivir allí. | Å bo i sentrum er dyrt. Likevel vil mange bo der. | mot |
La ciudad [que|–|cual] más me gustó fue Cartagena. | Byen (som) jeg likte best, var Cartagena. | que |
Lucía juega al fútbol; Mateo, [en cambio|además|es decir], prefiere dibujar. | Lucía spiller fotball. Mateo foretrekker derimot å tegne. | mot |
No solo habla español, [sino|pero|aunque] también quechua. | Hun snakker ikke bare spansk, men også quechua. | sino |
Voy a ir [aunque|porque|así que] no tengo ganas. | Jeg skal dra selv om jeg ikke har lyst. | aunque |
Dice [que|–|de] no puede venir. | Hun sier (at) hun ikke kan komme. | que |
Es vegetariana, [es decir|en cambio|aunque], no come carne. | Hun er vegetarianer, det vil si at hun ikke spiser kjøtt. | dvs |`, { ...RBI, dvs: "<Es decir> = det vil si. Det forklarer det du nettopp sa." }, "Hvordan henger de to delene sammen: grunn, følge, motsetning eller tillegg?");
const BIG = GR(gruppebank(`legge til | y ; además ; también ; no solo … sino también ; incluso ; en segundo lugar || Dette kommer i tillegg. <Incluso> = til og med, <en segundo lugar> = for det andre.
motsetning | pero ; sin embargo ; aunque ; en cambio ; sino ; al contrario || Noe er annerledes enn ventet. <Al contrario> = tvert imot.
årsak | porque ; como ; por ; ya que ; gracias a ; a causa de || Hvorfor? <Ya que> = siden, <gracias a> = takket være, <a causa de> = på grunn av.
følge | por eso ; así que ; entonces ; por lo tanto ; como resultado ; de modo que || Hva ble resultatet? <Por lo tanto> = derfor, <de modo que> = slik at.`), { sorter: "Hva gjør bindeordet? Sorter.", hvilke: "Hvilke bindeord viser **#**?" }, "Lag en liten setning med hvert ord, og oversett den.");
const BIS = spm(`V Fullfør: «No fui al concierto porque…» | no tenía entrada. | fui a casa después. | por eso no fui. | además fue bueno. || <Porque> må følges av grunnen.
V Fullfør: «Estudié mucho, así que…» | aprobé el examen. | porque el examen era difícil. | no me gusta estudiar. | pero soy alumno. || <Así que> må følges av følgen. <Aprobar> = bestå.
V Fullfør: «Aunque era tarde, …» | seguimos bailando. | porque estábamos cansados. | nos fuimos a dormir pronto porque era tarde. | por eso era de noche. || <Aunque> varsler at det som kommer, er litt uventet.
V Fullfør: «Si mañana hace buen tiempo, …» | vamos a la playa. | fuimos a la playa. | íbamos a la playa. | hemos ido a la playa. || <Si> + nåtid, og så nåtid eller <ir a>: noe som kan skje.
V Fullfør: «No quiero café, sino…» | té. | no té. | también café. | pero té. || <No …, sino …> retter på det første.
C Årsak eller følge? | årsak: porque estaba cansado ; como llovía ; porque no hay clase / følge: así que nos fuimos ; por eso no comí ; así que llegué tarde || Årsaken svarer på «hvorfor», følgen på «hva skjedde så».
R Sett innlegget i rekkefølge. | En primer lugar, la bici es barata. / Además, es buena para la salud. / Sin embargo, es difícil usarla cuando nieva. / En resumen, es una buena opción casi siempre. || Først, dessuten, likevel, kort sagt.
R Sett historien i rekkefølge. | Como no había autobuses, fuimos a pie. / Entonces empezó a llover. / Por eso llegamos completamente mojados. / Sin embargo, fue el mejor día del viaje. || Årsak, hendelse, følge, og så noe uventet.
T Bind sammen med ett ord: <Me gusta el mar. No sé nadar.> → <Me gusta el mar, ____ no sé nadar.> | pero / aunque || <Pero> eller <aunque>: Det er en motsetning.
T Bind sammen med ett ord: <Estoy contenta. He aprobado.> → <Estoy contenta ____ he aprobado.> | porque / ya que / pues || Hvorfor er hun glad? <Porque …>
T Bind sammen med ett ord: <Tengo un amigo. Vive en Lima.> → <Tengo un amigo ____ vive en Lima.> | que || <Que> = som. På spansk brukes det om både personer og ting.
T Bind sammen med to ord: <Perdí el tren. Llegué tarde.> → <Perdí el tren, ____ llegué tarde.> | así que / por eso / por tanto || <Así que> eller <por eso>: Det andre er en følge av det første.
G Fyll ut. | Me gusta mi barrio [porque|pero|sino] es tranquilo, [pero|porque|e] a veces es aburrido. [Por eso|Porque|Aunque] los sábados voy al centro. || Grunn, motsetning, følge.
G Fyll ut. | [Aunque|Porque|Si] Thiago vive en Buenos Aires, no le gusta el tango. [En cambio|Es decir|Por eso], le encanta el rock argentino. || Uventet, og så en motsetning.
G Fyll ut. | [Cuando|Si|Aunque] era pequeña, vivía en un pueblo. [Como|Pero|Así que] no había cine, veíamos películas en la plaza. || <Cuando> = da. <Como> først i setningen = siden.
G Fyll ut. | Quiero aprender español [e|y|u] inglés, [no solo|ni|si] para viajar, [sino también|pero|además que] para trabajar. || <E> foran i-lyd, og <no solo … sino también>.
M Trykk på setningen som er feil. | Creo que viene mañana. / Creo viene mañana. / Dice que viene mañana. / Sé que viene mañana. | 1 || <Que> kan ikke sløyfes, slik «at» kan på norsk.
s <Por que>, <porque> og <¿por qué?> skrives forskjellig og brukes forskjellig. | V || <¿Por qué?> spør, <porque> svarer. <Por que> i to ord uten aksent er sjeldent.`);
const PPU_L = parbank(`por favor = vær så snill
por ejemplo = for eksempel
por fin = endelig
por eso = derfor
por supuesto = selvfølgelig
por lo menos = i det minste
¿por qué? = hvorfor?
por la noche = om kvelden
para siempre = for alltid
para llevar = til å ta med
por todas partes = overalt
por primera vez = for første gang
por cierto = forresten`);
const BIO = OV(obank(`Jeg vil dra, men jeg har ikke penger. | (Yo) quiero [ir/irme/viajar], pero no tengo dinero. = Me quiero ir, pero no tengo dinero. | porque/sino
Vi ble hjemme fordi det regnet. | Nos quedamos en casa porque llovía. = Nos quedamos en casa porque estaba lloviendo. = Porque llovía nos quedamos en casa. = Como llovía, nos quedamos en casa. = Nos quedamos en casa porque llovió. | pero/quedaron
Hvis du vil, kan vi gå på kino. | Si quieres, podemos ir al cine. = Podemos ir al cine si quieres. | sí/quieras
Selv om jeg er trøtt, må jeg lese. | Aunque estoy [cansado/cansada], tengo que estudiar. = Aunque estoy [cansado/cansada], tengo que leer. = Tengo que [estudiar/leer] aunque estoy [cansado/cansada]. = Aunque estoy [cansado/cansada], debo estudiar. | porque/soy
Jeg har en venninne som bor i Chile. | Tengo una amiga que vive en Chile. | quién/viven
Hun mistet bussen, og derfor kom hun for sent. | (Ella) perdió el [autobús/bus] y por eso llegó tarde. = (Ella) perdió el autobús, así que llegó tarde. = Perdió el autobús, por eso llegó tarde. | porque/llegaba
Da jeg var liten, likte jeg ikke fisk. | Cuando era [pequeño/pequeña/niño/niña], no me gustaba el pescado. = De [pequeño/pequeña] no me gustaba el pescado. = No me gustaba el pescado cuando era [pequeño/pequeña/niño/niña]. | gustaban/fui
Det er ikke dyrt, men billig. | No es caro, sino barato. = No es cara, sino barata. | pero/está || Når du retter på noe etter en nektelse, brukes <sino>.`));
ferd({ id: "es10-bindeord", kap: "Mer å si noe med", navn: "Bindeord", ikon: "y → e", om: "Fordi, derfor, selv om, likevel: bygg lengre og bedre setninger.",
  forklar: () => [
    { t: "Korte setninger etter hverandre høres ut som en liste. Bindeordene viser **hvordan** ting henger sammen, og det er noe av det sensor lytter etter.", f: feilrett([["Me gusta el mar. No sé nadar. Voy a la playa.", "Me gusta el mar y voy a la playa, aunque no sé nadar."]]) },
    { t: "Fire jobber et bindeord kan gjøre:", f: spalter([["legge til", "bla", ["<y, también>", "<además>"]], ["motsetning", "rod", ["<pero, aunque>", "<sin embargo>"]], ["årsak", "gronn", ["<porque>", "<como …,>"]], ["følge", "oransje", ["<por eso>", "<así que>"]]]) },
    { t: "Årsak og følge er samme historie fra hver sin side:", f: linjer([["No salí", ["porque", "gronn", "fordi"], "llovía."], ["Llovía,", ["así que", "oransje", "så"], "no salí."]]) },
    { t: "<Que> (at, som) kan **aldri** sløyfes, selv om norsk ofte gjør det: «Jeg tror han kommer» = <Creo que viene.> «Filmen jeg så» = <la película que vi>." },
    { t: "To «men»: vanligvis <pero>. Men når du **retter på** noe etter en nektelse, er det <sino>.", f: linjer([["No es caro,", ["sino", "rod", "men (derimot)"], "barato."], ["Es caro,", ["pero", "bla", "men"], "muy bueno."]]) },
    { t: "For lydens skyld blir <y> til <e> foran i-lyd (<español e inglés>), og <o> til <u> foran o-lyd (<siete u ocho>)." }
  ],
  oppgave: grader([[BIN.par(4), BIN.b, B.fyll(BIB), BIG.sorter(2, 2)], [BIN.par(5), BIN.a, B.fyll(BIB), BIG.sorter(2, 3), av(BIS)], [B.fyll(BIB), av(BIS), BIO.bygg, BIG.hvilke, BIN.a], [av(BIS), BIO.bygg, B.fylle(BIB, 3), B.rett(BIB), BIO.skriv], [BIO.skriv, av(BIS), B.fylle(BIB, 4), B.rett(BIB), B.flere(BIB)]]),
  rask: B.rask(BIB) });

/* ---------- Trykk og aksent ----------  'foran stavelsen med trykk */
const STAV = L(`'ca-sa | hus
'li-bro | bok
a-'mi-go | venn
ha-'blar | snakke
co-'mer | spise
ciu-'dad | by
'jo-ven | ung
'mar-tes | tirsdag
a-'zul | blå
ca-'fé | kaffe
can-'ción | sang
ca-'mión | lastebil
a-'diós | ha det
'fá-cil | lett
'ár-bol | tre
'lá-piz | blyant
'mú-si-ca | musikk
te-'lé-fo-no | telefon
'rá-pi-do | rask
'mó-vil | mobil
in-'glés | engelsk
tam-'bién | også
es-ta-'ción | stasjon
za-'pa-to | sko
ha-bi-ta-'ción | rom
na-'ran-ja | appelsin
'mé-di-co | lege
a-'zú-car | sukker
fran-'cés | fransk
'pá-ja-ro | fugl
hos-pi-'tal | sykehus
o-'ri-gen | opprinnelse
'jó-ve-nes | unge
'pú-bli-co | publikum
co-ra-'zón | hjerte
di-'fí-cil | vanskelig
u-ni-ver-si-'dad | universitet
e-'xa-men | prøve
e-'xá-me-nes | prøver
ja-po-'nés | japansk
can-'cio-nes | sanger
ja-po-'ne-sa | japansk (hunkjønn)`).map(x => { const [s, nb] = del(x), st = s.replace("'", "").split("-"), i = s.split("-").findIndex(y => y[0] === "'"), ord = st.join(""); return { st, i, ord, nb, bak: st.length - 1 - i, aks: /[áéíóú]/.test(ord), vok: /[aeiouáéíóúns]$/.test(ord) }; });
const uten = s => s.replace(/[áéíóú]/g, c => "aeiou"["áéíóú".indexOf(c)]), STOR = (x, i) => x.st.map((s, j) => j === i ? s.toUpperCase() : s).join(""), medAks = s => { const m = /[aeiou](?=[^aeiou]*$)/.exec(s), n = /[ei]o|[iu][aeo]/.exec(s); const p = n ? n.index + 1 : s.search(/[aeiou]/); return p < 0 ? s : s.slice(0, p) + "áéíóú"["aeiou".indexOf(s[p])] + s.slice(p + 1); };
const trykkR = x => x.bak > 1 ? "Trykket ligger på tredje siste stavelse eller lenger foran. Da er det **alltid** aksent." : `Ordet slutter på ${x.vok ? "vokal, <n> eller <s>, så trykket hører hjemme på **nest siste** stavelse" : "en annen konsonant enn <n> og <s>, så trykket hører hjemme på **siste** stavelse"}. ${x.aks ? `Her ligger det på <${x.st[x.i]}>, altså mot regelen, og da må det merkes med aksent.` : "Det gjør det her, så ordet trenger ingen aksent."}`;
const TR = {
  trykk: (r, n) => { const x = r.av(vindu(STAV, n, 24).filter(y => y.st.length > 2)); return V(`Hvor ligger trykket i <${x.ord}> (${x.nb})? Stavelsen med trykk står med store bokstaver.`, STOR(x, x.i), x.st.map((_, i) => i).filter(i => i !== x.i).map(i => STOR(x, i)), [{ t: `<${STOR(x, x.i)}>` }, { t: trykkR(x) }], { ...ES, hint: "Er det aksent, er svaret gitt. Ellers: Se på den siste bokstaven i ordet." }); },
  stav: (r, n) => { const x = r.av(vindu(STAV, n, 14).filter(y => y.ord.length > 4)), u = x.st.map(uten), alt = [u.join(""), ...u.map((_, i) => u.map((s, j) => j === i ? medAks(s) : s).join(""))].filter(y => y !== x.ord); return V(`Trykket ligger på stavelsen med store bokstaver: <${u.map((s, j) => j === x.i ? s.toUpperCase() : s).join("-")}> (${x.nb}). Hvordan skrives ordet?`, x.ord, r.trekk([...new Set(alt)], 3), [{ t: `<${x.ord}>` }, { t: trykkR(x) }], { ...ES, hint: "Følger trykket regelen, er det ingen aksent." }); },
  skriv: (r, n) => { const x = r.av(vindu(STAV, n, 14).filter(y => n < 5 || y.st.length > 2)), u = x.st.map(uten); return TE(`Trykket ligger på stavelsen med store bokstaver: <${u.map((s, j) => j === x.i ? s.toUpperCase() : s).join("-")}> (${x.nb}). Skriv ordet riktig, med aksent hvis det trengs.`, x.ord, [{ t: `<${x.ord}>` }, { t: trykkR(x) }], { ...ES, aksent: true, hint: "Slutter det på vokal, <n> eller <s>? Da er nest siste stavelse det normale." }); },
  sorter: (r, n) => { const g = [["siste stavelse", 0], ["nest siste", 1], ["tredje siste", 2]].slice(0, n > 1 ? 3 : 2), v = r.bland(g.flatMap(([, b], i) => r.trekk(STAV.filter(x => x.bak === b), n > 1 ? 2 : 3).map(x => [x, i]))); return SO("Hvor ligger trykket?", g.map(x => x[0]), v.map(([x, i]) => [x.ord, i]), v.map(([x]) => ({ t: `<${STOR(x, x.i)}>: ${x.nb}` })), { ...ES, hint: "Aksenten viser trykket når den er der. Ellers bestemmer den siste bokstaven." }); },
  trenger: (r, n) => { const l = STAV.filter(x => x.ord.length > 3), a = r.trekk(l.filter(x => x.aks), r.hel(2, 3)), b = r.trekk(l.filter(x => !x.aks), 5 - a.length); return FV("Aksentene er tatt bort, og trykket er vist med store bokstaver. Hvilke ord skal ha aksent?", a.map(x => uten(STOR(x, x.i))), b.map(x => uten(STOR(x, x.i))), a.concat(b).map(x => ({ t: `<${x.ord}>: ${trykkR(x)}` })), { ...ES, hint: "Finn først ut hvor trykket ville ligget uten aksent." }); }
};
const RAK = {
  si: "<Sí> = ja. <Si> = hvis.", tu: "<Tú> = du. <Tu> = din, ditt.", el: "<Él> = han. <El> = den bestemte artikkelen.", mi: "<Mí> = meg (etter preposisjon). <Mi> = min, mitt.",
  usp: "Aksent bare når ordet spør. Her er det ikke noe spørsmål: <como> = jeg spiser (eller «som»), <que> = at (eller «som»).", te: "<Té> = te (drikken). <Te> = deg.", se: "<Sé> = jeg vet. <Se> = seg.", sp: "Spørreord har alltid aksent, også inne i en setning: <No sé dónde vive.>", tid: "<Hablo> = jeg snakker. <Habló> = hun/han snakket. Aksenten forandrer tiden.", mas: "<Más> = mer.", hi: "Aksenten på <í> eller <ú> ved siden av en annen vokal viser at de to vokalene hører til hver sin stavelse: <día, país>."
};
const AKB = bank(`[Sí|Si], me gusta mucho. | Ja, jeg liker det godt. | si | |
[Si|Sí] llueve, nos quedamos en casa. | Hvis det regner, blir vi hjemme. | si | |
¿[Tú|Tu] vienes también? | Kommer du også? | tu | |
¿Dónde está [tu|tú] mochila? | Hvor er sekken din? | tu | |
[Él|El] es mi hermano. | Han er broren min. | el | |
[El|Él] perro es negro. | Hunden er svart. | el | |
Este regalo es para [mí|mi]. | Denne gaven er til meg. | mi | |
[Mi|Mí] abuela vive en Cádiz. | Bestemoren min bor i Cádiz. | mi | |
¿Quieres un [té|te]? | Vil du ha en kopp te? | te | |
¿[Te|Té] gusta el chocolate? | Liker du sjokolade? | te | |
No [sé|se] la respuesta. | Jeg vet ikke svaret. | se | |
Mi hermana [se|sé] llama Marta. | Søsteren min heter Marta. | se | |
¿[Cómo|Como] te llamas? | Hva heter du? | sp | |
[Como|Cómo] pan todos los días. | Jeg spiser brød hver dag. | usp | |
¿[Qué|Que] quieres comer? | Hva vil du spise? | sp | |
Creo [que|qué] es verdad. | Jeg tror at det er sant. | usp | |
No sé [dónde|donde] está mi móvil. | Jeg vet ikke hvor mobilen min er. | sp | |
Ayer mi madre [habló|hablo] con el director. | I går snakket moren min med rektor. | tid | |
Yo [hablo|habló] tres idiomas. | Jeg snakker tre språk. | tid | |
Lucía [compró|compro] las entradas el lunes. | Lucía kjøpte billettene på mandag. | tid | |
Quiero [más|mas] agua, por favor. | Jeg vil ha mer vann, takk. | mas | |
Vivo en un [país|pais] pequeño. | Jeg bor i et lite land. | hi | |
Hoy hace mucho [frío|frio]. | I dag er det veldig kaldt. | hi | |
Me gustaría saber [cuándo|cuando] llega el tren. | Jeg skulle gjerne visst når toget kommer. | sp | |
¿Sabes [quién|quien] ha escrito esto? | Vet du hvem som har skrevet dette? | sp | |`, RAK, "Aksenten kan skille to ord som ellers skrives likt. Hva betyr ordet her?");
const AKSET = L(`Mi mamá está aquí. | Mammaen min er her. | mama, esta, aqui
¿Qué haces mañana? | Hva gjør du i morgen? | ett spørreord
El café está frío. | Kaffen er kald. | tre ord
¿Cómo está tu tía? | Hvordan har tanten din det? | tre ord
También tengo inglés. | Jeg har også engelsk. | to ord
No sé cuándo llegó. | Jeg vet ikke når hun kom. | tre ord
El médico vive allí. | Legen bor der borte. | to ord
¿Dónde está la estación? | Hvor er stasjonen? | tre ord
Él jugó al fútbol después. | Han spilte fotball etterpå. | fire ord
La música es más rápida aquí. | Musikken er raskere her. | fire ord
Mi teléfono móvil no está en mi habitación. | Mobiltelefonen min er ikke på rommet mitt. | fire ord
¿Por qué no llamó Lucía el sábado? | Hvorfor ringte ikke Lucía på lørdag? | fire ord
A mí me encantó aquella canción. | Jeg elsket den sangen. | tre ord
El próximo miércoles tú y yo nos vemos en el café. | Neste onsdag treffes du og jeg på kafeen. | fire ord`).map(x => del(x));
const akset = (r, n) => { const [s, nb] = r.av(vindu(AKSET, n, 7)), k = (s.match(/[áéíóú]/g) || []).length; return TE(`Aksentene er borte. Skriv setningen riktig: «${nb}»`, s, `<${s}> Den har ${k} aksent${k > 1 ? "er" : ""}.`, { ...ES, aksent: true, start: uten(s), hint: `Det mangler ${k} aksent${k > 1 ? "er" : ""}. Hold bokstaven inne, eller bruk knappene over feltet.` }); };
const AKS = spm(`v Ordet slutter på vokal, <n> eller <s> og har ingen aksent. Hvor ligger trykket? | På nest siste stavelse | På siste stavelse | På første stavelse | Alle stavelser er like || Som i <casa, joven, martes>.
v Ordet slutter på <r> og har ingen aksent. Hvor ligger trykket? | På siste stavelse | På nest siste stavelse | På første stavelse | På tredje siste stavelse || Som i alle verb i infinitiv: <hablar, comer, vivir>.
v Hvorfor heter det <canción>, men <canciones> uten aksent? | Fordi <canciones> følger regelen for ord på <s> | Fordi flertall aldri har aksent | Fordi det er en skrivefeil | Fordi <canciones> er et engelsk ord || <Can-CIO-nes>: trykket på nest siste, slik regelen sier.
v Hvorfor får <exámenes> aksent når <examen> ikke har det? | Trykket kommer på tredje siste stavelse | Alle ord i flertall får aksent | Fordi ordet er langt | Fordi det slutter på <s> || Trykket blir liggende på <xa>. I flertall er det tredje siste stavelse, og da er det alltid aksent.
v Hva gjør prikkene i <pingüino>? | De viser at u-en skal høres | De gjør i-en lang | De viser trykket | De er bare pynt || I <gue> og <gui> er u-en stum, men <ü> uttales.
v Hva er riktig om <ñ>? | Det er en egen bokstav i alfabetet | Det er en n med trykk | Den kan alltid byttes ut med n | Den brukes bare i navn || <Año> (år) og <ano> (endetarmsåpning) er to helt ulike ord.
v Hva er forskjellen på <papa> og <papá>? | <papa> er potet (Latin-Amerika), <papá> er pappa | De betyr det samme | <papa> er pappa, <papá> er potet | <papá> er flertall || Trykket skiller ordene: <PA-pa, pa-PÁ>. <El papa> med hankjønn er paven.
v Hvilken setning betyr «Hun snakket med meg»? | <Habló conmigo.> | <Hablo conmigo.> | <Hablé conmigo.> | <Habla conmigo.> || <Habló> med aksent er fortid, tredje person.
s Alle spørreord har aksent. | V || <Qué, quién, dónde, cuándo, cómo, cuánto, por qué.>
s Aksenten viser at vokalen skal uttales med en annen lyd. | F || Den viser bare hvor trykket ligger, eller skiller to ord. Lyden er den samme.
s På spansk går det helt fint å hoppe over aksentene når man skriver med store bokstaver. | F || Store bokstaver skal også ha aksent: <ÁFRICA, MÉXICO>. Du vil likevel ofte se skilt uten.
s Et spansk ord kan ha to aksenter. | F || Aldri mer enn én per ord.
s <Solo> (bare, alene) skrives vanligvis uten aksent i dag. | V || Det språkakademiet RAE anbefaler. I eldre tekster ser du <sólo>.`);
ferd({ id: "es10-aksent", kap: "Mer å si noe med", navn: "Trykk og aksent", ikon: "áéí", om: "To regler for trykket, og hvorfor hablo og habló ikke er det samme.",
  forklar: () => [
    { t: "Aksenten er ikke pynt. Den viser **hvilken stavelse som har trykket**, og den kan forandre betydningen.", f: linjer([[["Hablo", "bla", "jeg snakker"], ["Habló", "rod", "hun/han snakket"]], [["papa", "bla", "potet (Latin-Amerika)"], ["papá", "rod", "pappa"]]]) },
    { t: "Regel 1: Slutter ordet på **vokal, n eller s**, ligger trykket på **nest siste** stavelse.", f: linjer([[["ca", "graa"], ["sa", "graa"], "→", ["CA-sa", "bla"]], [["JO-ven", "bla"], ["MAR-tes", "bla"], ["a-MI-go", "bla"]]]) },
    { t: "Regel 2: Slutter ordet på **en annen konsonant**, ligger trykket på **siste** stavelse.", f: linjer([[["ha-BLAR", "gronn"], ["ciu-DAD", "gronn"], ["a-ZUL", "gronn"]]]) },
    { t: "Ligger trykket et annet sted enn regelen sier, **skriver vi aksent**. Derfor får alle ord med trykket på tredje siste stavelse aksent.", f: tab([["Uten aksent ville det blitt", "Men det heter"], ["<CAN-cion>", "<can-CIÓN>"], ["<ar-BOL>", "<ÁR-bol>"], ["<mu-SI-ca>", "<MÚ-si-ca>"]]) },
    { t: "Noen korte ord får aksent bare for å skille dem fra hverandre:", f: tab([["Med aksent", "Uten"], ["<sí> ja", "<si> hvis"], ["<tú> du", "<tu> din"], ["<él> han", "<el> den, artikkel"], ["<sé> jeg vet", "<se> seg"], ["<qué> hva", "<que> at, som"]]) },
    { t: "Spørreordene har alltid aksent, også når spørsmålet er pakket inn: <No sé dónde vive.> Og <ñ> er ikke en n med pynt, men en egen bokstav: <año> er år." }
  ],
  oppgave: grader([[TR.trykk, B.fyll(AKB), TR.sorter, av(AKS)], [TR.trykk, TR.stav, B.fyll(AKB), TR.sorter, av(AKS)], [TR.stav, B.fylle(AKB), TR.trenger, av(AKS), TR.trykk], [TR.skriv, B.fylle(AKB, 3), TR.trenger, akset, av(AKS)], [akset, TR.skriv, B.fylle(AKB, 4), TR.trenger]]),
  rask: (r, n) => { const x = r.av(vindu(STAV, n, 20).filter(y => y.st.length > 2)); return { q: `Trykket i <${x.ord}>`, svar: `<${STOR(x, x.i)}>`, feil: r.trekk(x.st.map((_, i) => i).filter(i => i !== x.i), Math.min(3, x.st.length - 1)).map(i => `<${STOR(x, i)}>`) }; } });

/* ---------- Drømmer og planer ---------- */
const RDR = {
  inf: "Etter <quiero, pienso, espero, me gustaría> kommer verbet i infinitiv, uten <a> eller <de>.",
  ganas: "<Tener ganas de> + infinitiv = ha lyst til å.",
  sonar: "<Soñar con> + infinitiv = drømme om å. Husk <con>, ikke «om».",
  gust: "<Me gustaría> (jeg kunne tenke meg, jeg skulle gjerne) er mykere enn <quiero>. Den som ønsker, står foran: <me, te, le, nos …>",
  ira: "<Ir a> + infinitiv er en plan som er bestemt.",
  mayor: "<De mayor> eller <cuando sea mayor> = når jeg blir stor/voksen. Lær det som et fast uttrykk.",
  serm: "Yrker står uten artikkel etter <ser>: <Quiero ser médica.>",
  qui: "<Querer> skifter vokal: <quiero, quieres, quiere, queremos, queréis, quieren>.",
  pen: "<Pensar> + infinitiv = ha tenkt å: <Pienso estudiar en Granada.>",
  sin: "Etter <antes de, para, sin> og andre preposisjoner kommer infinitiv."
};
const DRB = bank(`Quiero [viajar|viajo|a viajar] por todo el mundo. | Jeg vil reise rundt i hele verden. | inf |
Me [gustaría|gusta|gustarías] vivir en Barcelona un año. | Jeg kunne tenke meg å bo i Barcelona ett år. | gust |
De mayor quiero ser [periodista|una periodista|la periodista]. | Når jeg blir voksen, vil jeg bli journalist. | serm |
Tengo ganas [de|a|–] conocer a tu familia. | Jeg har lyst til å bli kjent med familien din. | ganas |
¿Qué [quieres|quieras|queréis] ser de mayor, Hugo? | Hva vil du bli når du blir stor, Hugo? | qui | querer, tú
Lucía [quiere|quiero|queremos] ser entrenadora. | Lucía vil bli trener. | qui | querer
Pienso [estudiar|estudio|de estudiar] Biología. | Jeg har tenkt å studere biologi. | pen |
Espero [aprobar|apruebo|de aprobar] el examen. | Jeg håper å bestå eksamen. | inf |
Sueño [con|de|sobre] ser músico. | Jeg drømmer om å bli musiker. | sonar |
A Mateo [le|lo|se] gustaría publicar un cómic. | Mateo kunne tenke seg å gi ut en tegneserie. | gust |
Vamos [a|de|–] mudarnos en agosto. | Vi skal flytte i august. | ira |
¿Te gustaría [venir|vienes|que venir] conmigo? | Har du lyst til å bli med meg? | gust |
[Queremos|Quieremos|Queramos] ahorrar para un viaje. | Vi vil spare til en reise. | qui | querer
Mis amigas [quieren|queren|quiere] aprender japonés. | Venninnene mine vil lære japansk. | qui | querer
No pienso [volver|vuelvo|a volver] a ese restaurante. | Jeg har ikke tenkt å dra tilbake til den restauranten. | pen |
[Me gustaría|Me gusto|Yo gustaría] saber más de historia. | Jeg skulle gjerne visst mer om historie. | gust |
Camila sueña [con dar|de dar|con da] la vuelta al mundo en bici. | Camila drømmer om å sykle jorda rundt. | sonar |
A mis padres [les|los|le] gustaría tener una casa en la costa. | Foreldrene mine kunne tenke seg et hus ved kysten. | gust |
¿[Piensas|Pensas|Pienso] trabajar este verano, Amina? | Har du tenkt å jobbe i sommer, Amina? | pen | pensar, tú
No tenemos ganas de [discutir|discutimos|discutiendo]. | Vi har ikke lyst til å krangle. | ganas |
Mi hermano [espera|esperar|espero] encontrar trabajo pronto. | Broren min håper å finne jobb snart. | inf | esperar
[Cuando sea mayor|Cuando soy mayor|Cuando fui mayor], quiero tener un perro. | Når jeg blir voksen, vil jeg ha hund. | mayor | | De mayor`, RDR, "Hva kommer etter det første verbet? Nesten alltid et verb i infinitiv.");
const DRO = OV(obank(`Jeg vil bli lege. | (Yo) quiero ser [médico/médica/doctor/doctora]. = Me gustaría ser [médico/médica/doctor/doctora]. | un/soy || Ingen artikkel foran yrket.
Jeg kunne tenke meg å bo i Spania. | Me gustaría vivir en España. = A mí me gustaría vivir en España. = Quisiera vivir en España. | gusta/vivo
Hva vil du bli når du blir stor? | ¿Qué quieres ser de mayor? = ¿Qué quieres ser cuando seas mayor? = ¿Qué te gustaría ser de mayor? = De mayor, ¿qué quieres ser? | eres/quiere
Vi har lyst til å reise til Peru. | (Nosotros) tenemos ganas de [viajar/ir] [a/al] Perú. | con/viajamos || <Tener ganas de> + infinitiv.
Jeg håper å se deg snart. | Espero verte pronto. | te/veo || Pronomenet henger på infinitiven: <verte>.
Hun drømmer om å skrive en bok. | (Ella) sueña con escribir un libro. | de/escribe
Jeg har tenkt å studere i Bergen. | Pienso estudiar en Bergen. = Tengo pensado estudiar en Bergen. = He pensado estudiar en Bergen. | estudio/de
Lucía vil bo nær havet. | Lucía quiere vivir cerca del mar. = A Lucía le gustaría vivir cerca del mar. | vive/de
Etter 10. trinn skal jeg ta et friår. | Después de décimo voy a [tomarme/tomar/cogerme] un año [libre/sabático]. = Después de décimo me voy a tomar un año [libre/sabático]. | hacer/vamos || <Un año libre> eller <un año sabático>.
Vi skulle gjerne lært flere språk. | Nos gustaría aprender más idiomas. = Nos gustaría aprender más lenguas. = A nosotros nos gustaría aprender más idiomas. | gusta/aprendemos
Jeg vet ikke hva jeg vil bli. | (Yo) no sé qué quiero ser. = No sé qué quiero ser de mayor. = No sé lo que quiero ser. | que/soy || Spørreordet har aksent også her.`));
const DRP = PAR(parbank(`Quiero … = Jeg vil …
Me gustaría … = Jeg kunne tenke meg å …
Pienso … = Jeg har tenkt å …
Espero … = Jeg håper å …
Voy a … = Jeg skal …
Sueño con … = Jeg drømmer om å …
Tengo ganas de … = Jeg har lyst til å …
de mayor = når jeg blir voksen
ir a la universidad = gå på universitetet
un año sabático = et friår
sacarse el carné de conducir = ta førerkort
independizarse = flytte hjemmefra
ganarse la vida = tjene til livets opphold
cumplir un sueño = oppfylle en drøm
todavía no lo tengo claro = jeg er ikke sikker ennå
algún día = en dag
en el extranjero = i utlandet
dentro de diez años = om ti år`), { par: "Koble sammen.", a: "Hvordan sier du dette på spansk?", b: "Hva betyr dette?" });
const DRS = spm(`R Fra det sikreste til det mest usikre. | Voy a estudiar Medicina. / Pienso estudiar Medicina. / Me gustaría estudiar Medicina. || Bestemt plan, noe man har tenkt å gjøre, og et ønske.
R Sett sammen et svar på «¿Qué planes tienes?». | El año que viene voy a empezar el bachillerato. / Después me gustaría pasar un año en Argentina. / Y algún día sueño con abrir mi propio restaurante. || Nærmeste plan først, så ønsket, så drømmen. <El bachillerato> er den studieforberedende videregående skolen i Spania.
C Plan eller drøm? | plan: Voy a empezar el lunes. ; Pienso ir en tren. ; Ya he comprado el billete. / drøm: Me gustaría volar. ; Sueño con ser famosa. ; Algún día quiero vivir en Cuba. || <Voy a> og <pienso> er planer. <Me gustaría> og <sueño con> er ønsker.
V ¿Qué quieres ser de mayor? | Todavía no lo tengo claro, pero me gustan los animales. | Tengo quince años y vivo con mis padres y mi hermana. | Soy bastante alto y tengo el pelo corto. | Sí, quiero mucho a mis padres. || Det er helt greit ikke å vite det. Si heller noe om hva du liker.
V ¿Te gustaría trabajar en el extranjero? | Sí, me encantaría pasar un año en Chile. | Sí, me gusta el extranjero mucho bueno. | No, trabajaba ayer. | En el extranjero hay gente. || <Me encantaría> er enda sterkere enn <me gustaría>.
V Camila dice: «Pienso estudiar Música». ¿Qué significa? | Tiene un plan. | Ya estudia Música. | Estudió Música el año pasado. | No quiere estudiar. || <Pienso> + infinitiv = jeg har tenkt å.
V Hva er høfligst i en butikk eller på en kafé? | Me gustaría probar esta tarta. | Quiero esta tarta ahora. | Dame la tarta. | Esta tarta es mía. || <Me gustaría> og <quisiera> er mykere enn <quiero>.
v <Quiero a mi hermano.> Hva betyr det? | Jeg er glad i broren min | Jeg vil bli broren min | Jeg vil ha en bror | Jeg skal treffe broren min || <Querer a> + person = være glad i, elske.
v <Me gustaría ir, pero no puedo.> Hva sier personen? | Har lyst, men har ikke mulighet | Skal gå, men vil ikke | Har vært der, men likte det ikke | Liker å gå, men er trøtt || <Me gustaría> er et ønske, ikke en plan.
G Fyll ut svaret til Jonas. | El año que viene [voy a|voy|voy de] cambiar de instituto. [Me gustaría|Me gusta a|Me gusto] estudiar cocina, porque [sueño con|sueño de|sueño a] tener un restaurante. || <Ir a>, <me gustaría> og <soñar con>, alle med infinitiv etter.
G Fyll ut svaret til Amina. | De mayor quiero [ser|soy|estar] ingeniera. Antes [de|que|–] empezar la universidad, tengo ganas [de|con|a] viajar. || <Ser> om yrke, <antes de> og <ganas de> + infinitiv.
M Trykk på setningen som er feil. | Quiero ser actor. / Me gustaría a vivir en Roma. / Espero verte pronto. / Sueño con volar. | 1 || Ingen <a>: <Me gustaría vivir en Roma.>
M Trykk på setningen som er feil. | Voy a estudiar más. / Quiero ser una abogada. / Pienso quedarme aquí. / Tengo ganas de bailar. | 1 || Uten artikkel: <Quiero ser abogada.> <Abogada> = advokat.`);
const DRT = samtaler(`@ Rådgiveren på skolen spør.
Profesora: ¿Qué quieres hacer después de décimo?
Tú: …
= Voy a empezar el bachillerato, pero todavía no sé dónde. | Hago los deberes después de cenar, casi siempre en mi habitación. | Quiero después. || Du forteller om en plan, og at noe ikke er bestemt.
@ Dere snakker om sommeren.
Thiago: ¿Tenés planes para el verano?
Tú: …
= Pienso trabajar en julio, y en agosto me gustaría ir a la costa. | El verano pasado hacía mucho calor y fuimos a la playa todos los días. | Planes tengo gustaría. || Thiago sier <tenés> der andre sier <tienes>. Du svarer med en plan og et ønske.
@ Du er på jobbintervju.
Señor: ¿Por qué te gustaría trabajar aquí?
Tú: …
= Porque me gusta hablar con la gente y quiero aprender. | Porque aquí. | Porque mi madre dice que paso demasiado tiempo en casa y que tengo que salir. || To grunner som sier noe om deg. At moren din vil ha deg ut av huset, er kanskje sant, men det hjelper deg lite.
@ En venn er i tvil.
Mateo: Sueño con ser dibujante, pero es muy difícil.
Tú: …
= Dibujas muy bien. ¿Por qué no mandas tus dibujos a una revista? | Es muy difícil, sí, y además casi nadie gana dinero con eso. Yo no lo haría. | Yo soy un dibujo. || Du oppmuntrer og kommer med et forslag: <¿Por qué no …?>
@ Dere snakker om utlandet.
Camila: ¿Te gustaría estudiar en otro país?
Tú: …
= Sí, pero también tengo miedo de echar de menos a mi familia. | Sí, el año pasado estudié Matemáticas, Historia e Inglés en mi instituto. | No, me gusta el país de queso. || <Echar de menos> = savne. I Latin-Amerika sier man <extrañar>.
@ Eksaminator avslutter temaet.
Examinadora: ¿Dónde te ves dentro de diez años?
Tú: …
= Me veo en una ciudad grande, con un trabajo que me gusta. | No me veo muy bien, porque el espejo del baño está muy sucio. | Dentro de la casa. || <¿Dónde te ves …?> = Hvor ser du deg selv …? Svar med sted og hva du gjør.`);
ferd({ id: "es10-drommer", kap: "Mer å si noe med", navn: "Drømmer og planer", ikon: "🎯", om: "Hva du vil, hva du skal, og hva du bare drømmer om.",
  forklar: () => [
    { t: "Alle disse følges av et verb i **infinitiv**. Lær dem, og du kan snakke lenge om framtiden:", f: bokser([["<Voy a …>", "Det er bestemt.", "gronn"], ["<Pienso …>", "Jeg har tenkt å …", "bla"], ["<Quiero … / Espero …>", "Jeg vil … / Jeg håper å …", "gul"], ["<Me gustaría …>", "Jeg kunne tenke meg å …", "lilla"]]) },
    { t: "<Me gustaría> er bygd som <me gusta>. Det er den som ønsker, som står foran:", f: linjer([[["Me", "bla", "jeg"], ["gustaría", "gronn", "kunne tenke meg"], "vivir en Chile."], [["A Lucía le", "bla", "Lucía"], ["gustaría", "gronn", "kunne tenke seg"], "ser entrenadora."]]) },
    { t: "Noen trenger et lite ord til: <tener ganas **de**>, <soñar **con**>, <ir **a**>.".replace(/\*\*/g, ""), f: feilrett([["Sueño de viajar.", "Sueño con viajar."], ["Tengo ganas a bailar.", "Tengo ganas de bailar."]]) },
    { t: "Yrker står uten <un/una>, som på norsk: <Quiero ser médica> (jeg vil bli lege)." },
    { t: "Vet du ikke hva du vil bli? Si det, og fyll på med noe du vet: <Todavía no lo tengo claro, pero me gusta trabajar con las manos.>", f: prat([["Profesora", "¿Qué quieres ser de mayor?"], ["Jonas", "Todavía no lo tengo claro, pero me gusta cocinar."]], ["Hva vil du bli når du blir voksen?", "Jeg er ikke sikker ennå, men jeg liker å lage mat."]) }
  ],
  oppgave: grader([[DRP.par(4), DRP.b, B.fyll(DRB), replikk(DRT)], [DRP.par(5), DRP.a, B.fyll(DRB), av(DRS), replikk(DRT)], [B.fyll(DRB), av(DRS), DRO.bygg, DRP.a, replikk(DRT)], [B.fylle(DRB, 3), DRO.bygg, av(DRS), B.rett(DRB), DRO.skriv], [DRO.skriv, B.rett(DRB), av(DRS), B.flere(DRB), B.fylle(DRB, 4)]]) });

/* ==================== Temaer ==================== */
const glos = t => L(t).map(x => { const p = x.split(" # "); return p; });                    // «spansk # norsk # Setning med [ordet]. # Norsk setning.»
const glosR = (G, r, n) => { const o = F.es.raskGlose(G, r, n); return o; };
const bordL = (G, a, b) => F.es.glosebord(G, a, b);

const GRS = glos(`el viaje # reise|tur # El [viaje] dura cinco horas. # Reisen varer i fem timer.
el billete|el boleto|el pasaje # billett # He perdido el [billete]. # Jeg har mistet billetten.
la maleta|la valija # koffert # Mi [maleta] pesa mucho. # Kofferten min er tung.
la mochila # ryggsekk|sekk # Llevo el agua en la [mochila]. # Jeg har vannet i sekken.
el pasaporte # pass # Necesitas el [pasaporte]. # Du trenger passet.
el aeropuerto # flyplass # El [aeropuerto] está lejos. # Flyplassen ligger langt unna.
el vuelo # flytur|flygning|fly # El [vuelo] sale a las seis. # Flyet går klokka seks.
el asiento # sete # ¿Está libre este [asiento]? # Er dette setet ledig?
el retraso # forsinkelse # El tren tiene una hora de [retraso]. # Toget er en time forsinket.
la llegada # ankomst # La [llegada] es a las diez. # Ankomsten er klokka ti.
la salida # avgang|utgang # La [salida] es por aquí. # Utgangen er her.
el alojamiento # overnattingssted|overnatting # Buscamos un [alojamiento] barato. # Vi leter etter et billig overnattingssted.
el albergue # vandrerhjem|herberge # Dormimos en un [albergue]. # Vi sov på et vandrerhjem.
la habitación doble # dobbeltrom # Queremos una [habitación doble]. # Vi vil ha et dobbeltrom.
la recepción # resepsjon # La [recepción] está abierta. # Resepsjonen er åpen.
la llave # nøkkel # Aquí tiene la [llave]. # Her er nøkkelen.
el andén # perrong # El tren sale del [andén] tres. # Toget går fra perrong tre.
la taquilla # billettluke|billettkontor # Compramos los billetes en la [taquilla]. # Vi kjøpte billettene i billettluka.
el conductor # sjåfør|fører # El [conductor] es muy simpático. # Sjåføren er veldig hyggelig.
el extranjero # utlandet # Nunca he vivido en el [extranjero]. # Jeg har aldri bodd i utlandet.
la costa # kyst # Viajamos por la [costa]. # Vi reiste langs kysten.
la isla # øy # Mallorca es una [isla]. # Mallorca er en øy.
el paisaje # landskap # El [paisaje] es precioso. # Landskapet er nydelig.
la aduana # toll # En la [aduana] abrieron mi maleta. # I tollen åpnet de kofferten min.
la frontera # grense # Cruzamos la [frontera] en autobús. # Vi krysset grensen med buss.
el recuerdo # suvenir|minne # Compré un [recuerdo] para mi abuela. # Jeg kjøpte en suvenir til bestemoren min.
el mapa # kart # ¿Tienes un [mapa] de la ciudad? # Har du et kart over byen?
de ida y vuelta # tur-retur # Quiero un billete [de ida y vuelta]. # Jeg vil ha en tur-retur-billett.
reservar # bestille|reservere # Quiero [reservar] dos noches. # Jeg vil bestille to netter.
alojarse # bo (på hotell o.l.)|overnatte|bo # Vamos a [alojarnos] en un hotel. # Vi skal bo på hotell.
hacer la maleta # pakke|pakke kofferten # Tengo que [hacer la maleta]. # Jeg må pakke.
perder el tren # miste toget|komme for sent til toget # No quiero [perder el tren]. # Jeg vil ikke miste toget.
aterrizar # lande # Vamos a [aterrizar] en diez minutos. # Vi skal lande om ti minutter.
despegar # ta av|lette # El avión va a [despegar] ahora. # Flyet skal ta av nå.`);
const RSM = samtaler(`@ På togstasjonen i Sevilla.
Tú: Un billete para Granada, por favor.
Empleado: ¿Solo ida o ida y vuelta?
Tú: …
= Ida y vuelta, por favor. ¿A qué hora sale el próximo tren? | Sí, por favor, las dos cosas o ninguna. | Granada está en Andalucía, a unos 250 kilómetros de aquí. || Du må velge mellom enkeltbillett (<solo ida>) og tur-retur (<ida y vuelta>).
@ I resepsjonen på et vandrerhjem.
Recepcionista: ¿Tienen ustedes una reserva?
Tú: …
= Sí, a nombre de Hansen, para dos noches. | No, gracias, ya hemos comido en un restaurante cerca de aquí. | Mi nombre es de noche. || <A nombre de …> = i navnet … Det trenger de for å finne bestillingen.
@ Flyet er forsinket.
Amina: ¿Qué dice la pantalla?
Tú: …
= Que nuestro vuelo tiene dos horas de retraso. | Que la pantalla es muy grande y está al lado de la cafetería. | Que ayer llegamos tarde. || Hun vil vite hva det står på skjermen: to timers forsinkelse.
@ Kofferten din kom ikke fram.
Tú: Perdone, mi maleta no ha llegado.
Empleada: ¿Cómo es?
Tú: …
= Es azul, mediana, y tiene una pegatina de un gato. | Está muy bien, gracias. | Es de mi madre, pero está en casa porque no la necesitamos en este viaje. || <¿Cómo es?> spør om utseendet. <Una pegatina> = et klistremerke.
@ Du spør om veien på en busstasjon i Bogotá.
Tú: Disculpe, ¿de dónde sale el bus para Medellín?
Señora: …
Tú: Muchas gracias.
= De la puerta ocho, a la derecha de las taquillas. | A las ocho de la mañana, y también a las diez y a las doce. | De Medellín, claro. || Du spurte <de dónde> (hvorfra), ikke når.
@ Dere ringer hotellet for å avbestille.
Tú: Buenos días, tengo una reserva para el viernes, pero no podemos ir.
Recepcionista: …
= Lo siento. ¿Quiere cambiar la fecha o cancelar la reserva? | Muy bien, entonces los esperamos el viernes a partir de las tres de la tarde. | El viernes es después del jueves. || Resepsjonisten gir deg to valg: bytte dato eller avbestille.`);
const RSQ = spm(`C Hva hører til hvor? | en el aeropuerto: el vuelo ; aterrizar ; la puerta de embarque / en el hotel: la recepción ; la habitación doble ; la llave / en la estación: el andén ; el tren ; la taquilla || <La puerta de embarque> = gaten på flyplassen.
R Sett flyreisen i rekkefølge. | hacer la maleta / ir al aeropuerto / pasar el control / despegar / aterrizar || Pakke, dra til flyplassen, gå gjennom kontrollen, ta av, lande.
R Sett historien i rekkefølge. | El despertador no sonó. / Llegamos tarde a la estación. / Perdimos el tren. / Compramos otro billete para la tarde. || Vekkerklokka ringte ikke, og resten fulgte av det.
V Quieres dormir barato y conocer a otros jóvenes. ¿Adónde vas? | A un albergue. | A la aduana. | A la taquilla. | A un hotel de lujo. || <El albergue> = vandrerhjem.
V En el aeropuerto ves «Vuelo cancelado». ¿Qué pasa? | El avión no va a salir. | El avión sale más tarde. | El avión ya ha llegado. | El avión está lleno. || <Cancelado> = innstilt. Forsinket er <retrasado>.
V ¿Qué necesitas para entrar en un país fuera de Europa? | El pasaporte. | El andén. | El retraso. | La recepción. || <El pasaporte> = pass.
F ¿Qué puedes hacer en una estación de tren? | comprar un billete ; esperar en el andén | recoger las maletas de un vuelo ; aterrizar || <Recoger> = hente.
F ¿Qué palabras son lugares? | la costa ; la isla ; la frontera | el retraso ; el billete || Kyst, øy og grense er steder. Forsinkelse og billett er det ikke.
S Un «billete de ida y vuelta» sirve para ir y volver. | V || Det er tur-retur.
S Si tu vuelo tiene retraso, sale antes de la hora. | F || Da går det senere: <sale más tarde>.
G Fyll ut reisebrevet. | El viaje empezó mal: el [vuelo|andén|asiento] tenía tres horas de [retraso|llegada|frontera]. Pero el [paisaje|billete|pasaporte] desde la ventana era increíble. || Fly, forsinkelse, landskap.
G Fyll ut reisebrevet. | [Nos alojamos|Aterrizamos|Despegamos] en un [albergue|andén|vuelo] cerca de la playa. El último día compré un [recuerdo|retraso|asiento] para mi hermana. || <Alojarse en un albergue> = bo på vandrerhjem.
v På skjermen står det <Salidas>. Hva finner du der? | Avgangene | Ankomstene | Utsalgene | Toalettene || <Salidas> = avganger. <Llegadas> = ankomster. Over en dør betyr <salida> utgang.
v Mannen i luka sier <No quedan plazas>. Hva betyr det? | Det er ingen ledige plasser igjen | Billetten er billig | Toget står på plassen | Du må bytte plass || <Quedar> = være igjen, <plaza> = plass (sete).`);
const RSO = OV(obank(`Jeg vil ha en tur-retur-billett til Granada. | Quiero un [billete/boleto/pasaje] de ida y vuelta [a/para] Granada. = Quisiera un [billete/boleto/pasaje] de ida y vuelta [a/para] Granada. = Un [billete/boleto/pasaje] de ida y vuelta [a/para] Granada, por favor. | de/vuelto
Når går neste tog? | ¿A qué hora sale el próximo tren? = ¿Cuándo sale el próximo tren? = ¿Cuándo sale el siguiente tren? = ¿A qué hora sale el siguiente tren? | son/salir
Vi mistet flyet. | Perdimos el [vuelo/avión]. = Hemos perdido el [vuelo/avión]. | faltamos/un
Kofferten min har ikke kommet. | Mi [maleta/valija] no ha llegado. = No ha llegado mi [maleta/valija]. = Mi [maleta/valija] no llegó. = Mi maleta no ha llegado todavía. | es/he
Jeg har bestilt et rom for to netter. | He reservado una habitación para dos noches. = Reservé una habitación para dos noches. = Tengo reservada una habitación para dos noches. = Tengo una reserva para dos noches. = [He reservado/Reservé] un cuarto para dos noches. | por/un
Er frokosten inkludert? | ¿Está incluido el desayuno? = ¿El desayuno está incluido? = ¿Está el desayuno incluido? = ¿Incluye el desayuno? | es/incluye || <Estar incluido> = være inkludert.
Toget er en time forsinket. | El tren tiene una hora de retraso. = El tren lleva una hora de retraso. = El tren [viene/llega/va] con una hora de retraso. = El tren tiene un retraso de una hora. = El tren está retrasado una hora. | está/tarde
Når må vi forlate rommet? | ¿A qué hora tenemos que dejar la habitación? = ¿Cuándo tenemos que dejar la habitación? = ¿A qué hora hay que dejar la habitación? = ¿Cuándo hay que dejar la habitación? = [¿Cuándo/¿A qué hora] debemos dejar la habitación? | salir/es`));
const tema = (id, kap, navn, ikon, om, G, forklar, egne) => ferd({ id, kap, navn, ikon, om, forklar, oppgave: glose(G, egne, .42), rask: (r, n) => F.es.raskGlose(G, r, n) });
const RSB = ibilde("es-calle", `tren | Salió de la estación a las nueve y paró en Toledo. | Det dro fra stasjonen klokka ni og stoppet i Toledo. || <La estación> og et stopp i en annen by: toget.
avion | Tuvimos que estar en el aeropuerto dos horas antes. | Vi måtte være på flyplassen to timer før. || <El aeropuerto> = flyplassen.
barco | El mar estaba tranquilo y vimos delfines. | Sjøen var rolig, og vi så delfiner. || Bare fra båten er man midt på sjøen (<el mar>).
bicicleta | Fui sin pagar, sin gasolina y con casco. | Jeg dro uten å betale, uten bensin og med hjelm. || Ingen bensin, men hjelm (<casco>): sykkelen.
metro | Va por debajo de la ciudad y nunca hay atascos. | Den går under byen, og det er aldri kø. || <Por debajo de> = under. T-banen.
taxi | Le dije la dirección al conductor y me llevó hasta la puerta. | Jeg sa adressen til sjåføren, og han kjørte meg helt til døra. || Du forteller sjåføren hvor du skal.
autobus | Estuvimos veinte minutos en la parada y al final llegaron dos juntos. | Vi stod tjue minutter på holdeplassen, og til slutt kom det to samtidig. || <La parada> = holdeplassen.
semaforo | Estaba en rojo, así que esperamos. | Det var rødt, så vi ventet. || <En rojo> = på rødt: trafikklyset.`);
tema("es10-reise", "Temaer", "Reise og overnatting", "🧳", "Billetter, forsinkelser og hotell: ordene du trenger når noe skal bestilles eller har gått galt.", GRS, () => [
  { t: "Først transporten. Du kjenner mange av kjøretøyene fra før. Trykk på dem for å høre ordene.", f: F.bilde("es-calle", { utforsk: true, alt: "En gate med biler, buss, sykkel og andre kjøretøy" }) },
  { t: "Dette er ordene rundt:", f: bordL(GRS, 0, 11) },
  { t: "<Un billete de ida> er en vei, <de ida y vuelta> er tur-retur. I Latin-Amerika heter billetten ofte <el boleto> eller <el pasaje>.", f: prat([["Amina", "Dos billetes para Granada, por favor."], ["Empleado", "¿Ida y vuelta?"], ["Amina", "No, solo ida."]], ["To billetter til Granada, takk.", "Tur-retur?", "Nei, bare én vei."]) },
  { t: "Så stedet du skal sove:", f: bordL(GRS, 11, 16) },
  { t: "Merk at <perder> både er å miste noe og å komme for sent til noe: <He perdido el billete. He perdido el tren.>" },
  { t: "Tre setninger som redder deg når noe går galt:", f: bokser([["<Mi maleta no ha llegado.>", "Kofferten min har ikke kommet.", "rod"], ["<¿Hay otro tren hoy?>", "Går det et annet tog i dag?", "bla"], ["<Tengo una reserva a nombre de …>", "Jeg har en bestilling i navnet …", "gronn"]]) }
], [[replikk(RSM), forst(RSQ, 0, 6), RSB], [replikk(RSM), forst(RSQ, 0, 9), RSB], [replikk(RSM), av(RSQ), RSO.bygg, RSB], [replikk(RSM), RSO.bygg, av(RSQ), RSO.skriv], [RSO.skriv, av(RSQ), RSO.bygg]]);

const GVE = glos(`la amistad # vennskap # La [amistad] es muy importante. # Vennskap er veldig viktig.
el mejor amigo # bestevenn # Diego es mi [mejor amigo]. # Diego er bestevennen min.
la pareja # kjærestepar|par|kjæreste # Hacen una [pareja] muy bonita. # De er et veldig fint par.
el novio # kjæreste (gutt)|kjæreste # Su [novio] se llama Pablo. # Kjæresten hennes heter Pablo.
la novia # kjæreste (jente)|kjæreste # Vive con su [novia]. # Han bor sammen med kjæresten sin.
la cita # date|avtale|time (hos lege o.l.) # Tengo una [cita] el viernes. # Jeg har en date på fredag.
la confianza # tillit # Tengo mucha [confianza] en ti. # Jeg har stor tillit til deg.
el secreto # hemmelighet # Guardo tu [secreto]. # Jeg holder på hemmeligheten din.
la mentira # løgn # Eso es una [mentira]. # Det er en løgn.
el abrazo # klem # Dame un [abrazo]. # Gi meg en klem.
el beso # kyss # Me dio un [beso]. # Hun ga meg et kyss.
la pelea # krangel|slåsskamp # Fue una [pelea] tonta. # Det var en dum krangel.
el consejo # råd # ¿Me das un [consejo]? # Kan du gi meg et råd?
los celos # sjalusi # Los [celos] no son amor. # Sjalusi er ikke kjærlighet.
el vecino # nabo (mann)|nabo # Mi [vecino] toca la trompeta. # Naboen min spiller trompet.
la pandilla # vennegjeng|gjeng # Salgo con mi [pandilla]. # Jeg går ut med vennegjengen min.
fiel # trofast # Es un amigo muy [fiel]. # Han er en veldig trofast venn.
sincero|sincera|honesto # ærlig|oppriktig # Prefiero un amigo [sincero]. # Jeg foretrekker en ærlig venn.
gracioso|graciosa|divertido # morsom # Mi primo es muy [gracioso]. # Fetteren min er veldig morsom.
tímido|tímida # sjenert # De pequeño era muy [tímido]. # Som liten var han veldig sjenert.
egoísta # egoistisk # No seas [egoísta]. # Ikke vær egoistisk.
celoso|celosa # sjalu # Está [celoso] de su hermano. # Han er sjalu på broren sin.
llevarse bien # komme godt overens|gå godt sammen # Queremos [llevarnos bien]. # Vi vil komme godt overens.
llevarse mal # komme dårlig overens # No quiero [llevarme mal] con ella. # Jeg vil ikke komme dårlig overens med henne.
enamorarse # bli forelsket|forelske seg # Es fácil [enamorarse] en verano. # Det er lett å bli forelsket om sommeren.
salir con # være sammen med|gå ut med # Quiere [salir con] Marta. # Han vil være sammen med Marta.
romper con|terminar con|cortar con # slå opp med|gjøre det slutt med # Ha decidido [romper con] él. # Hun har bestemt seg for å gjøre det slutt med ham.
discutir|pelearse # krangle|diskutere # No me gusta [discutir]. # Jeg liker ikke å krangle.
hacer las paces|reconciliarse # bli venner igjen|slutte fred # Tenemos que [hacer las paces]. # Vi må bli venner igjen.
echar de menos|extrañar # savne # Voy a [echar de menos] a mi hermano. # Jeg kommer til å savne broren min.
pedir perdón|disculparse|pedir disculpas # be om unnskyldning|si unnskyld # Tienes que [pedir perdón]. # Du må be om unnskyldning.
confiar en # stole på # Puedes [confiar en] mí. # Du kan stole på meg.
quedar con # avtale å møte|møte # He decidido [quedar con] Ana. # Jeg har bestemt meg for å gjøre en avtale med Ana.
apoyar # støtte # Te voy a [apoyar] siempre. # Jeg skal alltid støtte deg.
casarse # gifte seg # Mis tíos van a [casarse] en mayo. # Onkelen og tanten min skal gifte seg i mai.
solo|sola # alene # A veces me siento [solo]. # Noen ganger føler jeg meg alene.`);
const VEM = samtaler(`@ En venninne ringer. Hun høres trist ut.
Lucía: He discutido con mi mejor amiga y no me habla.
Tú: …
= Lo siento. ¿Por qué no la llamas y le pides perdón? | ¡Qué bien! Me alegro mucho por ti y por tu mejor amiga. | Yo tengo tres amigas. || Vis at du forstår (<lo siento>), og kom med et forslag (<¿por qué no …?>).
@ Dere avtaler å møtes.
Andrés: ¿Quedamos el sábado a las cinco?
Tú: …
= A las cinco no puedo. ¿Qué tal a las seis? | Quedé el sábado pasado contigo mañana. | Sí, en mi casa quedan cinco manzanas y una naranja. || <Quedar> = avtale å møtes. Passer det ikke, foreslår du noe annet.
@ En venn spør om råd.
Thiago: Me gusta una chica, pero soy muy tímido. ¿Qué hago?
Tú: …
= Puedes escribirle un mensaje y preguntarle por su música favorita. | Tímido es un adjetivo. | A mí también me gusta mucho esa chica, y creo que yo le gusto más que tú. || Et råd bør være noe han faktisk kan gjøre. At du liker den samme jenta, hjelper ham neppe.
@ Noen sier unnskyld.
Hugo: Perdona, no quería leer tus mensajes.
Tú: …
= Vale, pero no lo hagas más. Es mi móvil. | De nada, hasta luego. | Sí, tengo muchos mensajes nuevos de mis primos de Málaga. || Du godtar unnskyldningen og sier hvor grensen går. <No lo hagas más> = ikke gjør det igjen.
@ Dere snakker om vennskap.
Profesora: ¿Qué es lo más importante en una amistad?
Tú: …
= Para mí es la confianza: poder contarlo todo. | Mi mejor amigo se llama Diego y vive en la calle Mayor. | Lo más importante es a las tres. || Ett ord og en liten forklaring er et godt svar.
@ En venn har flyttet.
Mateo: ¿Echas de menos a Diego?
Tú: …
= Mucho, pero hablamos por videollamada todas las semanas. | Sí, de menos y de más. | No, lo eché ayer a la basura, porque ya no funcionaba. || <Echar de menos> = savne. Uttrykket kan ikke oversettes ord for ord.`);
const VEQ = spm(`C God venn eller ikke? | un buen amigo: Es sincero. ; Guarda tus secretos. ; Te apoya siempre. / un mal amigo: Dice mentiras. ; Es muy egoísta. ; Habla mal de ti. || <Apoyar> = støtte, <hablar mal de> = baksnakke.
C Positivt eller negativt? | positivo: fiel ; sincero ; gracioso / negativo: egoísta ; celoso ; mentiroso || <Mentiroso> = løgnaktig, av <mentira>.
R Sett kjærlighetshistorien i rekkefølge. | Se conocieron en una fiesta. / Se enamoraron. / Se casaron en 2010. / Dos años después tuvieron su primer hijo. || <Conocerse> = bli kjent, <enamorarse> = bli forelsket, <casarse> = gifte seg.
R Sett historien i rekkefølge. | Ana y Marta discutieron por una tontería. / Pasaron dos semanas sin hablar. / Marta llamó y pidió perdón. / Hicieron las paces con un helado. || <Una tontería> = en bagatell. Til slutt ble de venner igjen.
V Tu amigo dice siempre la verdad. ¿Cómo es? | sincero | tímido | celoso | gracioso || <Decir la verdad> = si sannheten.
V A Pablo le cuesta mucho hablar con gente nueva. ¿Cómo es? | tímido | egoísta | fiel | mentiroso || <Le cuesta> = det er vanskelig for ham.
V Mi hermano solo piensa en él mismo. ¿Cómo es? | egoísta | sincero | tímido | gracioso || Tenker bare på seg selv = egoistisk.
V ¿Qué haces después de una pelea si quieres seguir siendo amigo? | hacer las paces | romper con él | llevarse mal | decir mentiras || <Hacer las paces> = bli venner igjen.
v <Me llevo bien con mi hermana.> Hva betyr det? | Jeg kommer godt overens med søsteren min | Jeg tar med meg søsteren min | Jeg har det bra hos søsteren min | Søsteren min bærer meg || <Llevarse bien con> er et fast uttrykk.
v <Tengo cita con el médico.> Hva betyr det? | Jeg har time hos legen | Jeg er på date med legen | Jeg siterer legen | Legen har møtt meg || <Cita> er både date og avtale eller time.
v <¿Quedamos mañana?> Hva spør personen om? | Om dere skal møtes i morgen | Om dere blir hjemme i morgen | Om det er noe igjen til i morgen | Om i morgen passer dårlig || <Quedar> = avtale å møtes (i Spania).
S «Echar de menos» y «extrañar» significan lo mismo. | V || <Echar de menos> er vanligst i Spania, <extrañar> i Latin-Amerika. Begge betyr å savne.
S Si rompes con alguien, seguís siendo novios. | F || Da er det slutt.
G Fyll ut e-posten til en spørrespalte. | Mi mejor amiga y yo [discutimos|quedamos|confiamos] hace una semana y ya no nos hablamos. Ella dijo una [mentira|cita|pandilla] sobre mí. ¿Debo [pedir|dar|hacer] perdón yo? || <Pedir perdón> = be om unnskyldning. <Debo> = bør jeg.
G Fyll ut. | Mis abuelos se [conocieron|rompieron|discutieron] en un tren. Se [enamoraron|enamoran|enamorar] enseguida y se [casaron|cansaron|casan] un año después. || Alt skjedde en gang: indefinido. Pass på <casarse> (gifte seg) og <cansarse> (bli trøtt).`);
const VEO = OV(obank(`Jeg savner deg. | Te echo de menos. = Te extraño. | tú/me || <Echar de menos> i Spania, <extrañar> i Latin-Amerika.
Jeg kommer godt overens med broren min. | Me llevo bien con mi hermano. = (Yo) me llevo bien con mi hermano. | llevo/bueno
De ble venner igjen. | (Ellos) hicieron las paces. = (Ellos) se reconciliaron. = (Ellos) volvieron a ser amigos. = (Ellas) volvieron a ser amigas. | amigos/hacen
Jeg stoler på deg. | (Yo) confío en ti. = Tengo confianza en ti. | tú/a || <Confiar en> + <ti>. Merk aksenten i <confío>.
Skal vi møtes klokka seks? | ¿Quedamos a las seis? = ¿Nos vemos a las seis? = ¿Nos encontramos a las seis? = ¿Nos juntamos a las seis? | son/somos
Hun ble forelsket i en musiker. | (Ella) se enamoró de un músico. = (Ella) se enamoró de una música. | en/con || <Enamorarse de>, ikke <en>.
Kan du gi meg et råd? | ¿Me das un consejo? = ¿Me puedes dar un consejo? = ¿Puedes darme un consejo? = ¿Podrías darme un consejo? = ¿Me podrías dar un consejo? | yo/a
En god venn hører på deg og dømmer deg ikke. | Un buen amigo te escucha y no te juzga. = Una buena amiga te escucha y no te juzga. | bueno/oye || <Juzgar> = dømme. <Bueno> blir <buen> foran hankjønn entall.`));
const VEB = ibilde("es-emociones", `triste | Mi mejor amigo se mudó a otra ciudad y lo echo mucho de menos. | Bestevennen min flyttet til en annen by, og jeg savner ham mye. || Savn: <triste>.
enfadado | Leyó mis mensajes sin permiso. ¡No me lo puedo creer! | Hen leste meldingene mine uten lov. Det er ikke til å tro! || <Sin permiso> = uten lov. <Enfadado> = sint.
cansado | Hablamos hasta las tres de la mañana y hoy me duermo en clase. | Vi snakket til klokka tre om natta, og i dag sovner jeg i timen. || Lite søvn: <cansado>.
nervioso | Voy a pedirle perdón y no sé qué decir. Me tiemblan las manos. | Jeg skal be om unnskyldning og vet ikke hva jeg skal si. Hendene mine skjelver. || <Temblar> = skjelve. <Nervioso>.
sorprendido | ¿Una fiesta para mí? ¡No sabía nada! | En fest for meg? Jeg visste ingenting! || <¡No sabía nada!> viser at det kom brått på.
enamorado | Sonríe cada vez que recibe un mensaje de ella. | Han smiler hver gang han får en melding fra henne. || Smilet kommer bare av meldingene fra **henne**: <enamorado>, forelsket.
aburrido | Son las cuatro, nadie contesta y ya he contado las baldosas del suelo. | Klokka er fire, ingen svarer, og jeg har alt telt flisene på gulvet. || Den som teller fliser, har ingenting å gjøre: <aburrido>.`);
tema("es10-venner", "Temaer", "Vennskap og forhold", "🤝", "Bli kjent, bli uvenner, bli venner igjen, og snakke om hva som betyr noe.", GVE, () => [
  { t: "Følelser først. Trykk på ansiktene for å høre ordene. Jenter sier <contenta, enfadada, cansada>, men <triste> er likt for alle.", f: F.bilde("es-emociones", { utforsk: true, alt: "Ansikter med ulike følelser" }) },
  { t: "Ord for folk og det som er mellom dem:", f: bordL(GVE, 0, 9) },
  { t: "Et vennskap har opp- og nedturer. Verbene følger ofte dette mønsteret:", f: tab([["Spansk", "Norsk"], ["<conocerse>", "bli kjent"], ["<llevarse bien>", "komme godt overens"], ["<discutir>", "krangle"], ["<pedir perdón>", "be om unnskyldning"], ["<hacer las paces>", "bli venner igjen"]]) },
  { t: "<Quedar con> bruker du hele tiden i Spania: avtale å møtes.", f: prat([["Lucía", "¿Quedamos el sábado?"], ["Andrés", "Vale. ¿A qué hora?"], ["Lucía", "A las cinco, en la plaza."]], ["Skal vi møtes på lørdag?", "Greit. Når da?", "Klokka fem, på torget."]) },
  { t: "Vær forsiktig med <discutir>. Det ligner på «diskutere», men betyr oftest å krangle. Og pass på det lille ordet etter verbet: <enamorarse de> (forelske seg i) og <confiar en> (stole på).", f: feilrett([["Me enamoré en Pablo.", "Me enamoré de Pablo."], ["Confío a ti.", "Confío en ti."]]) },
  { t: "Savne heter <echar de menos> i Spania og <extrañar> i Latin-Amerika. Skal du gi råd, kan du begynne med <¿Por qué no …?> (hvorfor ikke …) eller <Puedes …> (du kan …). <La pandilla> er en vanlig vennegjeng i Spania, men i Mexico og Mellom-Amerika tenker mange først på en kriminell gjeng." }
], [[replikk(VEM), forst(VEQ, 0, 6), VEB], [replikk(VEM), forst(VEQ, 0, 10), VEB], [replikk(VEM), av(VEQ), VEO.bygg, VEB], [replikk(VEM), VEO.bygg, av(VEQ), VEO.skriv], [VEO.skriv, av(VEQ), VEO.bygg]]);

const GME = glos(`la red social # sosialt medium|sosialt nettverk # Es una [red social] nueva. # Det er et nytt sosialt medium.
el móvil|el celular # mobil|mobiltelefon # Mi [móvil] no tiene batería. # Mobilen min er tom for strøm.
la pantalla # skjerm # La [pantalla] está rota. # Skjermen er knust.
la contraseña|la clave # passord # He olvidado la [contraseña]. # Jeg har glemt passordet.
el mensaje # melding # Te mandé un [mensaje]. # Jeg sendte deg en melding.
el correo electrónico|el correo|el email # e-post # Escríbeme un [correo electrónico]. # Skriv en e-post til meg.
la aplicación|la app # app # Esta [aplicación] es gratis. # Denne appen er gratis.
la noticia # nyhet # Es una [noticia] falsa. # Det er en falsk nyhet.
el periódico|el diario # avis # Mi abuelo lee el [periódico]. # Bestefaren min leser avisen.
la revista # blad|magasin # Compro una [revista] de música. # Jeg kjøper et musikkblad.
la prensa # presse # La [prensa] habla del partido. # Pressen skriver om kampen.
el periodista # journalist (mann)|journalist # El [periodista] hizo una buena pregunta. # Journalisten stilte et godt spørsmål.
el anuncio # annonse|reklame # Hay demasiados [anuncios]. # Det er for mange annonser.
el titular # overskrift (i avis)|overskrift # Solo leí el [titular]. # Jeg leste bare overskriften.
la fuente # kilde # ¿Cuál es la [fuente]? # Hva er kilden?
el vídeo|el video # video # Este [vídeo] tiene mil visitas. # Denne videoen har tusen visninger.
el seguidor # følger # Tiene un [seguidor] muy raro. # Hun har en veldig merkelig følger.
el usuario # bruker|brukernavn # Escribe tu nombre de [usuario]. # Skriv brukernavnet ditt.
el comentario # kommentar # Leí tu [comentario]. # Jeg leste kommentaren din.
la privacidad # personvern|privatliv # La [privacidad] es un derecho. # Personvern er en rettighet.
el acoso # mobbing|trakassering # El [acoso] en internet es grave. # Mobbing på nettet er alvorlig.
la publicidad # reklame # La [publicidad] paga la aplicación. # Reklamen betaler for appen.
falso|falsa # falsk # La foto es [falsa]. # Bildet er falskt.
gratis # gratis # El juego es [gratis]. # Spillet er gratis.
descargar|bajar # laste ned # Voy a [descargar] la canción. # Jeg skal laste ned sangen.
subir # laste opp|legge ut # Quiero [subir] una foto. # Jeg vil legge ut et bilde.
compartir # dele # No debes [compartir] mi foto. # Du bør ikke dele bildet mitt.
borrar|eliminar # slette # Tienes que [borrar] el mensaje. # Du må slette meldingen.
grabar # ta opp|filme # Vamos a [grabar] un pódcast. # Vi skal ta opp en podkast.
buscar # søke|lete etter # Voy a [buscar] más información. # Jeg skal søke etter mer informasjon.
seguir # følge # Puedes [seguir] mi cuenta. # Du kan følge kontoen min.
bloquear # blokkere # Voy a [bloquear] a ese usuario. # Jeg skal blokkere den brukeren.
enviar|mandar # sende # ¿Me puedes [enviar] el archivo? # Kan du sende meg fila?
estar conectado|estar conectada|estar en línea # være pålogget|være på nett # No quiero [estar conectado] siempre. # Jeg vil ikke være på nett hele tiden.`);
const MEMs = samtaler(`@ Du ser et rart innlegg.
Andrés: Mira, aquí dice que mañana no hay clase en todo el país.
Tú: …
= ¿Cuál es la fuente? Vamos a comprobarlo antes de compartirlo. | ¡Qué bien! Lo comparto ahora mismo con toda la clase y con los profesores. | Mañana es martes en el país. || Spør etter kilden (<la fuente>). <Comprobar> = sjekke.
@ En venn har lagt ut et bilde av deg.
Tú: Has subido una foto mía sin preguntar.
Hugo: Es que sales muy gracioso.
Tú: …
= Ya, pero prefiero que no. ¿La puedes borrar, por favor? | Gracias, soy una foto. | Sí, salgo mañana a las siete con mis primos, y volvemos tarde. || Om bilder betyr <salir> å bli seende ut: <Sales muy gracioso> = du ser veldig morsom ut. Du ber vennlig, men tydelig om å få det slettet.
@ Dere snakker om mobilbruk.
Profesor: ¿Cuántas horas al día pasas con el móvil?
Tú: …
= Unas tres horas. Lo uso para hablar con mis amigos y ver vídeos. | Mi móvil tiene seis meses, es negro y costó doscientos euros en una tienda. | Paso por la calle. || <Pasar tiempo> = bruke tid. <Unas tres horas> = omtrent tre timer.
@ Telefonen virker ikke.
Lucía: ¿Por qué no contestaste ayer?
Tú: …
= Lo siento, me quedé sin batería. | Porque la batería toca muy bien. | Porque ayer contesté a todas las preguntas del examen. || <Quedarse sin> = gå tom for.
@ Dere diskuterer nyheter.
Camila: Yo solo leo los titulares.
Tú: …
= Yo también, a veces, pero el titular no siempre cuenta toda la historia. | Los titulares juegan muy bien este año, pero perdieron el último partido. | No, yo tengo dos. || En overskrift er laget for å fange deg. <Contar> = fortelle.
@ Du hjelper Carmen, mormoren til Mateo.
Carmen: No puedo entrar en mi correo.
Tú: …
= ¿Recuerda la contraseña? Si no, podemos crear una nueva. | Entre usted, la puerta está abierta. | La oficina de correos está en la calle Mayor, al lado del banco. || Passordet er en god ting å begynne med. Du bruker <usted> til henne.`);
const MEQ = spm(`C Nett eller papir? | en internet: la contraseña ; descargar ; el seguidor / en papel: el periódico de mi abuelo ; una revista vieja ; una carta || Alt dette er medier.
C Lurt eller ikke lurt? | buena idea: Comprobar la fuente. ; Usar una contraseña larga. ; Pedir permiso antes de subir una foto. / mala idea: Compartir una noticia sin leerla. ; Dar tu dirección a desconocidos. ; Usar «1234» para todo. || <Desconocidos> = ukjente. <Pedir permiso> = be om lov.
R Sett instruksjonen i rekkefølge. | descargar la aplicación / crear un usuario / elegir una contraseña / subir una foto || Laste ned, lage bruker, velge passord, legge ut bilde.
R Slik sjekker du en nyhet. Sett i rekkefølge. | Leer más que el titular. / Buscar quién lo ha escrito. / Comprobar si otros medios cuentan lo mismo. / Decidir si lo compartes. || Overskriften er bare begynnelsen.
V Quieres usar una canción sin internet. ¿Qué haces? | La descargo. | La subo. | La borro. | La bloqueo. || <Descargar> = laste ned.
V Has escrito algo tonto en un chat. ¿Qué puedes hacer? | borrar el mensaje | descargar el mensaje | seguir el mensaje | imprimir la contraseña || <Borrar> = slette. Husk at andre kan ha lest det alt.
V Alguien te escribe cosas horribles. ¿Qué es lo mejor? | bloquearlo y contárselo a un adulto | darle tu contraseña | compartir su mensaje con todos | contestar con más insultos || <Contar algo a un adulto> = fortelle en voksen om det.
V ¿Quién escribe las noticias? | el periodista | el seguidor | el anuncio | el usuario || <El periodista> eller <la periodista>: samme ord for begge.
v En artikkel er merket <Publicidad>. Hva betyr det? | Det er betalt reklame | Det er en offentlig sak | Det er en vits | Den er publisert i dag || <Publicidad> = reklame.
v <Me gusta> på en side ved siden av en tommel. Hva betyr det? | Liker | Følg | Del | Slett || <Dar a me gusta> = trykke liker.
S Una noticia falsa puede parecer verdadera. | V || Derfor må man sjekke kilden.
S «Subir una foto» y «borrar una foto» es lo mismo. | F || <Subir> = legge ut, <borrar> = slette.
G Fyll ut rådet. | Usa una [contraseña|pantalla|noticia] larga, no la [compartas|descargues|grabes] con nadie y cámbiala a veces. || <No la compartas> = ikke del det.
G Fyll ut. | Ayer Camila [subió|borró|bloqueó] un vídeo de su perro. Hoy tiene mil [seguidores|contraseñas|titulares] nuevos y muchos [comentarios|periódicos|usuario]. || La ut video, tusen nye følgere, mange kommentarer.
G Fyll ut nettvettregelen. | Antes de [compartir|borrar|apagar] una noticia, mira la [fuente|pantalla|batería]. El [titular|móvil|seguidor] no siempre dice la verdad. || Før du deler: sjekk kilden. Overskriften kan lyve.`);
const MEOo = OV(obank(`Jeg har glemt passordet. | He olvidado la contraseña. = Olvidé la contraseña. = Se me ha olvidado la contraseña. = Me he olvidado de la contraseña. = Se me olvidó la contraseña. | olvidada/el
Kan du slette bildet? | ¿Puedes borrar la foto? = ¿Puedes borrar esa foto? = ¿Me puedes borrar la foto? = ¿Podrías borrar la foto? = ¿Puedes eliminar la foto? = ¿Borras la foto? = ¿La foto la puedes borrar? | el/borras
Hva er kilden? | ¿Cuál es la fuente? | qué/está || <¿Cuál es …?> når du ber om å få peke ut én, ikke <¿Qué es …?>.
Jeg bruker mobilen for å snakke med vennene mine. | Uso el [móvil/celular] para hablar con mis [amigos/amigas]. = Utilizo el [móvil/celular] para hablar con mis [amigos/amigas]. = Uso mi [móvil/celular] para hablar con mis [amigos/amigas]. | por/hablo
Jeg er tom for strøm. (på mobilen) | No tengo batería. = Estoy sin batería. = Me he quedado sin batería. = Me quedé sin batería. = Mi [móvil/celular] no tiene batería. = No me queda batería. | soy/nada
Ikke del bildet mitt! (til en venn) | No compartas mi foto. = ¡No compartas mi foto! | compartes/mía
Vi bruker for mye tid foran skjermen. | Pasamos demasiado tiempo delante de la pantalla. = Pasamos demasiado tiempo frente a la pantalla. = Pasamos demasiado tiempo ante la pantalla. | mucho/para
Ikke alt som står på internett, er sant. | No todo lo que está en internet es verdad. = No todo lo que hay en internet es verdad. = No todo lo que aparece en internet es verdad. = No todo en internet es verdad. | son/verdadera`));
tema("es10-medier", "Temaer", "Medier og internett", "📱", "Skjermer, nyheter, kilder og alt vi deler.", GME, () => [
  { t: "Mange av ordene ligner på norsk eller engelsk. Disse gjør det ikke:", f: tab([["Spansk", "Norsk"], ["<la contraseña>", "passord"], ["<la pantalla>", "skjerm"], ["<el correo electrónico>", "e-post"], ["<el titular>", "overskrift (i avis)"], ["<la fuente>", "kilde"], ["<el anuncio>", "reklame, annonse"]]) },
  { t: "Verb for alt du gjør på skjermen:", f: spalter([["ut til andre", "bla", ["<subir> legge ut", "<compartir> dele", "<enviar> sende"]], ["inn til deg", "gronn", ["<descargar> laste ned", "<buscar> søke", "<grabar> ta opp"]], ["bort", "rod", ["<borrar> slette", "<bloquear> blokkere"]]]) },
  { t: "Mobilen heter <el móvil> i Spania og <el celular> i Latin-Amerika. <Vídeo> har aksent i Spania, mens <video> er vanlig på den andre siden av havet." },
  { t: "<La noticia> er én nyhet, <las noticias> er nyhetene. Før du deler en nyhet, spør: <¿Cuál es la fuente?>", f: prat([["Andrés", "¡Mira esta noticia!"], ["Lucía", "¿Cuál es la fuente?"], ["Andrés", "Mmm… no lo dice."]], ["Se på denne nyheten!", "Hva er kilden?", "Hm … det står ikke."]) },
  { t: "Vil du si nei til noe, holder dette: <Prefiero que no.> (Helst ikke.) <¿La puedes borrar, por favor?> (Kan du slette det?)" }
], [[replikk(MEMs), forst(MEQ, 0, 6)], [replikk(MEMs), forst(MEQ, 0, 10)], [replikk(MEMs), av(MEQ), MEOo.bygg], [replikk(MEMs), MEOo.bygg, av(MEQ), MEOo.skriv], [MEOo.skriv, av(MEQ), MEOo.bygg]]);

const GMI = glos(`el medio ambiente|el medioambiente # miljø # Tenemos que cuidar el [medio ambiente]. # Vi må ta vare på miljøet.
la naturaleza # natur # Me encanta la [naturaleza]. # Jeg elsker naturen.
la basura # søppel # ¿Quién saca la [basura]? # Hvem går ut med søpla?
el reciclaje # gjenvinning|resirkulering # El [reciclaje] es fácil aquí. # Gjenvinning er lett her.
el plástico # plast # Uso menos [plástico]. # Jeg bruker mindre plast.
el vidrio|el cristal # glass # Esta botella es de [vidrio]. # Denne flaska er av glass.
el cambio climático # klimaendringer|klimaendringene # El [cambio climático] afecta a todos. # Klimaendringene påvirker alle.
la contaminación # forurensning # Hay mucha [contaminación]. # Det er mye forurensning.
la energía solar # solenergi # España produce mucha [energía solar]. # Spania produserer mye solenergi.
la sequía # tørke # La [sequía] duró dos años. # Tørken varte i to år.
el incendio # brann # El [incendio] empezó por la noche. # Brannen begynte om natta.
la inundación # flom|oversvømmelse # La [inundación] destruyó el puente. # Flommen ødela brua.
el bosque # skog # Caminamos por el [bosque]. # Vi går gjennom skogen.
la selva # jungel|regnskog # En la [selva] viven muchos animales. # I regnskogen bor det mange dyr.
el río # elv # El agua del [río] está limpia. # Vannet i elva er rent.
la especie # art # Es una [especie] en peligro. # Det er en truet art.
el planeta # planet # Solo tenemos un [planeta]. # Vi har bare én planet.
la fábrica # fabrikk # La [fábrica] está cerca del río. # Fabrikken ligger nær elva.
el humo # røyk # Hay mucho [humo]. # Det er mye røyk.
el contenedor # container|søppelcontainer # El [contenedor] azul es para el papel. # Den blå containeren er til papir.
la botella # flaske # Llevo siempre mi [botella]. # Jeg har alltid med meg flaska mi.
el grado # grad # Estamos a treinta [grados]. # Det er tretti grader.
el futuro # framtid # Pienso en el [futuro]. # Jeg tenker på framtida.
limpio|limpia # ren # El aire está [limpio]. # Lufta er ren.
sucio|sucia # skitten # El río está [sucio]. # Elva er skitten.
renovable # fornybar # Es energía [renovable]. # Det er fornybar energi.
reciclar # gjenvinne|resirkulere # En casa intentamos [reciclar]. # Hjemme prøver vi å gjenvinne.
reutilizar # bruke om igjen|gjenbruke # Puedes [reutilizar] la bolsa. # Du kan bruke posen om igjen.
ahorrar # spare # Hay que [ahorrar] agua. # Man må spare vann.
proteger # beskytte|verne # Queremos [proteger] a los animales. # Vi vil beskytte dyrene.
contaminar # forurense # Los coches [contaminan] mucho. # Biler forurenser mye.
tirar|botar # kaste # No debes [tirar] comida. # Du bør ikke kaste mat.
plantar # plante # Vamos a [plantar] cien árboles. # Vi skal plante hundre trær.
apagar # slå av # Tienes que [apagar] la luz. # Du må slå av lyset.`);
const MIS = samtaler(`@ Dere rydder etter en fest.
Amina: ¿Dónde tiro esta botella de vidrio?
Tú: …
= En el contenedor verde. El amarillo es para el plástico. | En el contenedor azul, con el papel. | La botella es de Pablo, y creo que la trajo de su casa ayer. || I Spania er den grønne containeren til glass, den gule til emballasje og plast, og den blå til papir og papp.
@ Dere diskuterer skoleveien.
Hugo: Mi padre me lleva al instituto en coche. Son solo dos kilómetros.
Tú: …
= Podrías ir en bici. Contamina menos y llegas igual de rápido. | Dos kilómetros son muchos litros. | El coche es verde y bastante nuevo, así que no contamina nada. || Et råd med en grunn. <Podrías> = du kunne.
@ Dere hører på nyhetene.
Lucía: En Andalucía no ha llovido en tres meses.
Tú: …
= ¿Y qué hace la gente para ahorrar agua? | ¡Qué bien, siempre llueve! | La mejor agua es la de la montaña, porque está muy fría. || Tre måneder uten regn er tørke (<sequía>). Et godt spørsmål viser at du har forstått.
@ En i klassen er skeptisk.
Andrés: Una persona sola no puede cambiar nada.
Tú: …
= Es verdad que sola puede poco, pero muchas personas juntas sí pueden. | Una persona que vive sola tiene que hacer la compra, cocinar y limpiar la casa. | Yo cambio de ropa todos los días. || Du gir litt rett først (<es verdad que …>) og kommer så med ditt poeng.
@ Klassen skal lage et prosjekt.
Profesora: ¿Qué proyecto queréis hacer para el medio ambiente?
Tú: …
= Nos gustaría organizar un mercado de ropa usada. | El medio ambiente es medio. | El año pasado hicimos un proyecto sobre los Reyes Católicos. || <Ropa usada> = brukte klær. Et marked for brukte klær er et konkret forslag.
@ På tur ved en elv.
Camila: ¿Podemos bañarnos aquí?
Tú: …
= Mejor no. El agua está sucia por la fábrica. | Sí, porque está muy contaminada. | No, el baño está ocupado. Hay otro en la segunda planta. || <Contaminado> = forurenset. At vannet er forurenset, er en grunn til å la være, så <sí> passer ikke.`);
const MIQ = spm(`C Bra eller dårlig for miljøet? | bueno: ir en bici ; reciclar ; plantar árboles ; ahorrar agua / malo: tirar comida ; contaminar el río ; dejar la luz encendida || <Dejar encendido> = la stå på.
C Hva er av hva? | plástico: la bolsa del supermercado ; el cepillo de dientes / papel: el periódico ; el cuaderno / vidrio: la botella de vino ; la ventana || <El cepillo de dientes> = tannbørsten.
R Fra best til dårligst for miljøet på en tur på fem kilometer. | en bici / en autobús / en coche con cuatro personas / solo en coche || Sykkelen slipper ikke ut noe. Jo flere som deler motoren, jo mindre blir det på hver.
R Sett livet til flaska i rekkefølge. | Compras zumo en una botella de vidrio. / Bebes el zumo. / Tiras la botella al contenedor verde. / En una fábrica hacen una botella nueva. || Slik virker gjenvinning.
V No llueve durante muchos meses. ¿Cómo se llama eso? | una sequía | una inundación | un incendio | un reciclaje || <La sequía> = tørke.
V Llueve muchísimo y el agua entra en las casas. ¿Cómo se llama eso? | una inundación | una sequía | una selva | un humo || <La inundación> = oversvømmelse.
V ¿Qué energía es renovable? | la energía solar | el petróleo | el carbón | el gas natural || Sola tar ikke slutt. <Petróleo> = olje, <carbón> = kull.
V Ya no usas tu bolsa vieja como bolsa, sino para guardar zapatos. ¿Qué has hecho? | La he reutilizado. | La he contaminado. | La he apagado. | La he plantado. || Du bruker den om igjen: <reutilizar>.
F ¿Qué puedes hacer en casa por el medio ambiente? | apagar la luz ; separar la basura ; comer las sobras | tirar aceite al río ; dejar el grifo abierto || <Las sobras> = restene.
v <Separar la basura> – hva betyr det? | Å kildesortere | Å gå ut med søpla | Å kaste søppel på gata | Å brenne søppel || Ord for ord: skille søpla.
v På flaska står det <Retornable>. Hva betyr det? | Den kan leveres tilbake | Den er av plast | Den er tom | Den må ikke åpnes || <Retornar> = returnere.
S El Amazonas es una selva y también un río. | V || Elva heter <el (río) Amazonas>, og regnskogen kalles <la Amazonia> eller <la selva amazónica>. Navnet brukes om begge.
S Reciclar y reutilizar significan lo mismo. | F || <Reciclar> = gjøre om til noe nytt. <Reutilizar> = bruke den samme tingen om igjen.
G Fyll ut plakaten. | [Apaga|Tira|Contamina] la luz, [ahorra|tira|quema] agua y [recicla|ensucia|rompe] el papel. ¡El [planeta|humo|vidrio] te lo agradece! || Slå av, spar og gjenvinn. <Agradecer> = takke for.
G Fyll ut avisnotisen. | El [incendio|vidrio|grado] empezó el lunes en el [bosque|contenedor|futuro]. Hacía mucho calor y no llovía: había una gran [sequía|inundación|botella]. || Brann i skogen i tørken.`);
const MIO = OV(obank(`Vi må ta vare på planeten. | Tenemos que cuidar el planeta. = Hay que cuidar el planeta. = Debemos cuidar el planeta. = [Tenemos que/Debemos/Hay que] cuidar del planeta. = Tenemos que proteger el planeta. = Tenemos que cuidar nuestro planeta. | la/cuidamos || <El planeta> er hankjønn, selv om ordet slutter på <-a>.
Biler forurenser mye. | Los coches contaminan mucho. = Los [carros/autos] contaminan mucho. | muy/contamina
Jeg prøver å bruke mindre plast. | Intento usar menos plástico. = Trato de usar menos plástico. = Intento utilizar menos plástico. = Trato de utilizar menos plástico. = Procuro usar menos plástico. | más/uso
Hvor kan jeg kaste flaska? | ¿Dónde puedo tirar la botella? = ¿Dónde tiro la botella? = ¿Dónde puedo botar la botella? | tirarse/el
Hvis vi går til fots, forurenser vi ikke. | Si vamos a pie, no contaminamos. = Si vamos andando, no contaminamos. = Si caminamos, no contaminamos. = No contaminamos si vamos a pie. | sí/pies
Vi bør kaste mindre mat. | Debemos tirar menos comida. = Deberíamos tirar menos comida. = Tenemos que tirar menos comida. = Hay que tirar menos comida. | pocos/tiramos
I dag er det varmere enn før. | Hoy hace más calor que antes. = Hoy en día hace más calor que antes. = Ahora hace más calor que antes. | es/mucho || Om været: <hacer calor>. Sammenligning: <más … que>.
Skogen brant hele natta. | El bosque ardió toda la noche. = El bosque estuvo ardiendo toda la noche. = El bosque se quemó toda la noche. | ardía/cada`));
tema("es10-miljo", "Temaer", "Miljø og natur", "🌍", "Vann, søppel, skog og klima, og hva man kan gjøre med det.", GMI, () => [
  { t: "Miljø er et vanlig tema på muntlig eksamen, for alle kan mene noe om det. Grunnordene:", f: bordL(GMI, 0, 10) },
  { t: "Verb du trenger når du skal foreslå noe:", f: spalter([["gjør mer", "gronn", ["<reciclar>", "<reutilizar>", "<ahorrar>", "<proteger>", "<plantar>"]], ["gjør mindre", "rod", ["<contaminar>", "<tirar comida>", "<usar plástico>"]]]) },
  { t: "Tre måter å si «vi må» på:", f: linjer([[["Hay que", "bla", "man må"], "ahorrar agua."], [["Tenemos que", "bla", "vi må"], "ahorrar agua."], [["Debemos", "bla", "vi bør, må"], "ahorrar agua."]]) },
  { t: "I Spania har containerne farger: **grønn** til glass, **gul** til emballasje (plast, bokser og kartonger), **blå** til papir og papp, **brun** til matavfall.", f: spalter([["<verde>", "gronn", ["<el vidrio>"]], ["<amarillo>", "gul", ["<el plástico>", "<las latas>"]], ["<azul>", "bla", ["<el papel>"]], ["<marrón>", "brun", ["<los restos de comida>"]]]) },
  { t: "Bygg et lite innlegg: problem, grunn, forslag. <Tiramos demasiada comida. Compramos más de lo que necesitamos. Por eso creo que debemos planear mejor las compras.> (Vi kaster for mye mat. Vi kjøper mer enn vi trenger. Derfor mener jeg at vi bør planlegge innkjøpene bedre.)" }
], [[replikk(MIS), forst(MIQ, 0, 6)], [replikk(MIS), forst(MIQ, 0, 10)], [replikk(MIS), av(MIQ), MIO.bygg], [replikk(MIS), MIO.bygg, av(MIQ), MIO.skriv], [MIO.skriv, av(MIQ), MIO.bygg]]);

const GJO = glos(`el trabajo|el empleo # arbeid|jobb # Busco un [trabajo] de verano. # Jeg leter etter en sommerjobb.
el sueldo|el salario # lønn # El [sueldo] es bajo. # Lønna er lav.
el jefe # sjef (mann)|sjef # Mi [jefe] es muy justo. # Sjefen min er veldig rettferdig.
el compañero de trabajo|el colega # kollega|arbeidskamerat # Es mi [compañero de trabajo]. # Han er kollegaen min.
la empresa|la compañía # bedrift|firma # Es una [empresa] pequeña. # Det er en liten bedrift.
la entrevista # intervju # Tengo una [entrevista] mañana. # Jeg har et intervju i morgen.
el horario # arbeidstid|timeplan # El [horario] es de nueve a dos. # Arbeidstida er fra ni til to.
la experiencia # erfaring # No tengo mucha [experiencia]. # Jeg har ikke mye erfaring.
los estudios # studier|utdanning # Voy a terminar mis [estudios]. # Jeg skal gjøre ferdig utdanningen min.
la carrera # universitetsutdanning|karriere # Es una [carrera] difícil. # Det er en vanskelig utdanning.
el currículum|el currículo # CV # Envía tu [currículum]. # Send CV-en din.
el médico|el doctor # lege (mann)|lege # El [médico] trabaja de noche. # Legen jobber om natta.
la enfermera # sykepleier (kvinne)|sykepleier # La [enfermera] me ayudó. # Sykepleieren hjalp meg.
el bombero # brannmann # Mi tío es [bombero]. # Onkelen min er brannmann.
la abogada # advokat (kvinne)|advokat # Mi madre es [abogada]. # Moren min er advokat.
el cocinero # kokk (mann)|kokk # El [cocinero] prueba la sopa. # Kokken smaker på suppa.
el camarero|el mesero|el mozo # kelner|servitør # El [camarero] trae la cuenta. # Kelneren kommer med regningen.
la peluquera # frisør (kvinne)|frisør # La [peluquera] me cortó el pelo. # Frisøren klippet håret mitt.
el carpintero # snekker # El [carpintero] hizo la mesa. # Snekkeren lagde bordet.
la ingeniera # ingeniør (kvinne)|ingeniør # Quiere ser [ingeniera]. # Hun vil bli ingeniør.
el dependiente|el vendedor # butikkmedarbeider (mann)|ekspeditør|butikkmedarbeider # El [dependiente] me enseñó otra talla. # Ekspeditøren viste meg en annen størrelse.
el agricultor|el granjero|el campesino # bonde # El [agricultor] se levanta temprano. # Bonden står opp tidlig.
el fontanero|el plomero # rørlegger # Hay que llamar al [fontanero]. # Vi må ringe rørleggeren.
la periodista # journalist (kvinne)|journalist # La [periodista] escribe para un diario. # Journalisten skriver for en avis.
estresante # stressende # Es un trabajo [estresante]. # Det er en stressende jobb.
aburrido|aburrida # kjedelig # El trabajo es un poco [aburrido]. # Jobben er litt kjedelig.
responsable # ansvarsfull|ansvarlig # Soy una persona [responsable]. # Jeg er en ansvarsfull person.
trabajador|trabajadora # arbeidsom|flittig # Es un chico muy [trabajador]. # Han er en veldig flittig gutt.
ganar dinero # tjene penger # Quiero [ganar dinero] este verano. # Jeg vil tjene penger i sommer.
a tiempo parcial|a media jornada|a medio tiempo|medio tiempo # på deltid|deltid # Trabaja [a tiempo parcial]. # Hun jobber deltid.
en paro|desempleado|sin trabajo # arbeidsledig # Mi vecino está [en paro]. # Naboen min er arbeidsledig.
encontrar # finne # Es difícil [encontrar] trabajo. # Det er vanskelig å finne jobb.
contratar # ansette # La empresa va a [contratar] a diez personas. # Bedriften skal ansette ti personer.`);
const JOP = PAR(parbank(`el bombero = apaga incendios
la peluquera = corta el pelo
el cocinero = prepara la comida
la enfermera = cuida a los enfermos
el carpintero = hace muebles de madera
la profesora = da clases
el fontanero = arregla las tuberías
la periodista = escribe noticias
el agricultor = trabaja en el campo
el conductor = lleva un autobús
la abogada = defiende a sus clientes
la actriz = trabaja en el teatro o en el cine
el dependiente = atiende a los clientes de una tienda
la ingeniera = diseña puentes y máquinas`), { par: "Hva gjør de på jobben? Koble.", a: "¿Quién hace esto?", b: "¿Qué hace en su trabajo?" }, "", "<Arreglar> = reparere, <cuidar> = ta vare på, <atender> = betjene, <la tubería> = røret.");
const JOS = samtaler(`@ Jobbintervju på en iskremkafé.
Señora: ¿Tienes experiencia?
Tú: …
= No mucha, pero aprendo rápido y soy responsable. | Sí, un helado de chocolate, por favor. | No, tengo quince años y no quiero aprender nada nuevo. || Mangler du erfaring, sier du noe du faktisk er god på.
@ Intervjuet fortsetter.
Señora: ¿Cuándo puedes trabajar?
Tú: …
= Los fines de semana y todo el mes de julio. | Trabajo mucho en casa de mi abuela: limpio, cocino y pongo la mesa. | En la heladería. || <¿Cuándo?> spør om tid.
@ Dere snakker om foreldrenes jobber.
Camila: ¿A qué se dedican tus padres?
Tú: …
= Mi madre es enfermera y mi padre trabaja en una oficina. | Mis padres se conocieron en Bergen y se casaron en 2005. | Mis padres son altos. || <¿A qué se dedica?> = Hva jobber hun/han med?
@ En venn har fått jobb.
Thiago: ¡Me han dado el trabajo en la librería!
Tú: …
= ¡Enhorabuena! ¿Cuándo empiezas? | Lo siento mucho. | ¿Y a quién se lo han dado? || <¡Enhorabuena!> = Gratulerer! I Latin-Amerika sier man oftere <¡Felicitaciones!>
@ På slutten av et intervju.
Señor: ¿Tienes alguna pregunta?
Tú: …
= Sí, ¿cuál es el horario y cuánto se gana por hora? | No me gustan las preguntas, por eso no contesto nunca a ninguna. | Sí, ¿cuántos años tiene usted? || Arbeidstid og lønn er helt naturlige spørsmål. Alderen til sjefen er det ikke.
@ Dere snakker om hva som er viktigst.
Profesora: ¿Qué es más importante, el sueldo o un trabajo interesante?
Tú: …
= Un trabajo interesante, aunque también hay que pagar el alquiler. | Mi trabajo interesante es más importante que tu trabajo, porque yo soy más importante. | Sí, las dos. || Du velger, og viser at du ser begge sider. <El alquiler> = husleia.`);
const JOQ = spm(`C Hvor jobber de? | en un hospital: la enfermera ; el médico ; la cirujana / en un restaurante: el cocinero ; la camarera / en el campo: el agricultor ; la veterinaria de vacas || <La cirujana> = kirurgen.
C Fordel eller ulempe med en jobb? | ventaja: buen sueldo ; compañeros simpáticos ; horario flexible / desventaja: mucho estrés ; trabajar de noche ; un jefe injusto || <Ventaja> = fordel, <desventaja> = ulempe.
R Sett jobbsøkingen i rekkefølge. | Ver el anuncio. / Enviar el currículum. / Hacer la entrevista. / Firmar el contrato. / Recibir el primer sueldo. || Se annonsen, sende CV, intervju, skrive under, få lønn.
V Mi tío perdió su trabajo y busca otro. ¿Cómo está? | Está en paro. | Está en el andén. | Está a tiempo parcial. | Está de vacaciones. || <Estar en paro> = være arbeidsledig (Spania). I Latin-Amerika: <estar desempleado>.
V Mi madre trabaja solo cuatro horas al día. ¿Cómo trabaja? | a tiempo parcial | a tiempo completo | en paro | por la noche || <A tiempo parcial> = deltid.
V ¿Qué escribes en un currículum? | los estudios y la experiencia | los secretos y los celos | la lista de la compra | el tiempo de mañana || Utdanning og erfaring.
v Hvilken setning er riktig om faren din? | <Mi padre es cocinero.> | <Mi padre es un cocinero de.> | <Mi padre está cocinero.> | <Mi padre es cocinera.> || Yrker står uten artikkel, med <ser>, og i riktig kjønn.
v <El periodista> er en mann. Hva heter en kvinne med samme jobb? | <la periodista> | <la periodisto> | <la periodistesa> | <la periodistora> || Yrker på <-ista> er like for begge: <el/la dentista, el/la artista>.
S «La policía» puede ser una mujer policía o toda la organización. | V || Sammenhengen avgjør. <El policía> er en mannlig politibetjent.
S Una persona trabajadora no quiere hacer nada. | F || <Trabajador/a> = arbeidsom. Det motsatte er <perezoso> eller <vago>.
T Han er <profesor>. Hva er hun? | profesora / la profesora || Ord på <-or> får <-a>.
T Hun er <enfermera>. Hva er han? | enfermero / el enfermero || <-a> blir <-o>.
T Han er <actor>. Hva er hun? | actriz / la actriz || Uregelrett, som i «aktør» og «aktrise».
G Fyll ut søknaden. | Me gustaría trabajar en su [empresa|paro|sueldo] este verano. Soy [responsable|estresante|en paro] y hablo tres idiomas. Le envío mi [currículum|jefe|carpintero]. || <Le envío> = jeg sender Dem.
G Fyll ut. | A mi hermana le gusta su trabajo: el [sueldo|incendio|currículum] no es alto, pero los [compañeros|sueldos|andenes] son simpáticos y el [horario|humo|vuelo] es bueno. || Lønn, kolleger, arbeidstid.`);
const JOO = OV(obank(`Moren min jobber på et sykehus. | Mi madre trabaja en un hospital. = Mi mamá trabaja en un hospital. | a/trabajo
Jeg leter etter en sommerjobb. | Busco un trabajo de verano. = Busco trabajo de verano. = Estoy buscando un trabajo de verano. = Busco (un) trabajo para el verano. = Estoy buscando trabajo de verano. | para/buscar || <Buscar> har «etter» innebygd. Ikke <buscar para>.
Faren min er snekker. | Mi padre es carpintero. = Mi papá es carpintero. | un/está
Hva jobber du med? (til en venn) | ¿En qué trabajas? = ¿A qué te dedicas? = ¿De qué trabajas? | con/qué || <¿En qué trabajas?> eller <¿A qué te dedicas?>
Jeg vil tjene penger for å reise. | Quiero ganar dinero para viajar. = Quiero ganar dinero para poder viajar. | por/viajo || Hensikt: <para> + infinitiv.
Lønna er bra, men arbeidstida er dårlig. | El sueldo es bueno, pero el horario es malo. = El salario es bueno, pero el horario es malo. = El [sueldo/salario] está bien, pero el horario es malo. = El [sueldo/salario] es bueno, pero el horario no. | la/está
Jeg er flittig og ansvarsfull. | (Yo) soy [trabajador/trabajadora] y responsable. = (Yo) soy responsable y [trabajador/trabajadora]. | estoy/tengo
Hun begynte å jobbe da hun var seksten. | (Ella) [empezó/comenzó] a trabajar cuando tenía dieciséis años. = (Ella) [empezó/comenzó] a trabajar a los dieciséis (años). = (Ella) empezó a trabajar con dieciséis años. = Cuando tenía dieciséis años empezó a trabajar. | tuvo/empezaba || Hendelsen i indefinido, alderen i imperfecto.`));
tema("es10-jobb", "Temaer", "Yrker og framtid", "💼", "Yrker, sommerjobb og intervju, og hva slags arbeidsliv du ser for deg.", GJO, () => [
  { t: "Yrker har ofte to former. <-o> blir <-a>, og <-or> blir <-ora>. Ord på <-ista> og <-ante> er gjerne like for begge.", f: tab([["Han", "Hun"], ["<el cocinero>", "<la cocinera>"], ["<el profesor>", "<la profesora>"], ["<el periodista>", "<la periodista>"], ["<el actor>", "<la actriz>"]]) },
  { t: "Når du sier hva noen jobber som, er det ingen artikkel:", f: feilrett([["Mi madre es una abogada.", "Mi madre es abogada."]]) },
  { t: "Ord rundt selve jobben:", f: bordL(GJO, 0, 10) },
  { t: "Slik spør du hva noen jobber med. Ord for ord: «Hva vier hun seg til?»", f: prat([["Jonas", "¿A qué se dedica tu madre?"], ["Camila", "Es ingeniera. Diseña puentes."]], ["Hva jobber moren din med?", "Hun er ingeniør. Hun tegner bruer."]) },
  { t: "På et intervju holder det langt med tre setninger: hvem du er, hva du kan, og når du kan jobbe. <Soy responsable. Hablo tres idiomas. Puedo trabajar los fines de semana.> (Jeg er ansvarsfull. Jeg snakker tre språk. Jeg kan jobbe i helgene.)" }
], [[JOP.par(4), replikk(JOS), forst(JOQ, 0, 6)], [JOP.par(5), JOP.b, replikk(JOS), forst(JOQ, 0, 11)], [JOP.a, replikk(JOS), av(JOQ), JOO.bygg], [replikk(JOS), JOO.bygg, av(JOQ), JOO.skriv], [JOO.skriv, av(JOQ), JOO.bygg]]);
}
