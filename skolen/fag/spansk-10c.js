/* Skolen: spansk, 10. trinn. Kunne bruke det. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-10.js. */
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
const medArk = l => (r, n) => { const x = r.av(l), q = lesSp(velgSp(r, x.q, n, 1)[0], true); return { ...q, fig: `<div style="width:100%;max-width:640px">${ordhjelp(x.hjelp) || ""}${F.ark(x.x.split(/\n\s*\n/).map(p => p.split("\n").map(z => z ? `{es:${z}}` : "").join("\n")).join("\n\n"), { tittel: `{es:${x.tittel}}` })}</div>` }; };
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
const tab = (l, o) => F.tabell(l.map(r => r.map(e)), o);
// Glosetrening blandet med egne oppgaver: andel er hvor ofte de egne kommer
const glose = (G, egne, andel = .4) => { const g = grader(egne); return (n, r) => r.sjanse(andel) ? g(n, r) : F.es.gloser(G, n, r); };

/* ==================== Lytte ==================== */
const LY = lytt(`Hola, soy Marta. Tengo quince años y vivo en Valencia con mi padre. | ¿Con quién vive Marta? | con su padre | con su madre | con sus abuelos || <Vivo … con mi padre.>
El tren para Córdoba sale a las diez y cuarto del andén dos. | ¿De qué andén sale el tren? | del dos | del diez | del cuatro || To tall i samme beskjed: Klokka er ti, perrongen er to.
El tren para Córdoba sale a las diez y cuarto del andén dos. | ¿A qué hora sale el tren? | a las 10:15 | a las 10:45 | a las 2:10 || <Y cuarto> = kvart over.
Mañana va a llover por la mañana, pero por la tarde va a hacer sol. | ¿Qué tiempo va a hacer mañana por la tarde? | Va a hacer sol. | Va a llover. | Va a nevar. || <Por la mañana> regn, <por la tarde> sol.
Quiero dos cafés con leche y un zumo de naranja, por favor. | ¿Cuántas bebidas pide? | tres | dos | cuatro || To kaffe og én juice er tre drikker.
Me gusta mucho el fútbol, pero no soporto verlo en la tele. Prefiero jugar. | ¿Qué prefiere? | jugar al fútbol | ver fútbol en la tele | no hacer deporte || <No soporto> = jeg orker ikke.
La farmacia está cerrada los domingos. Hay otra abierta en la calle Mayor. | ¿Qué pasa los domingos? | La farmacia está cerrada. | La farmacia abre más tarde. | La calle Mayor está cerrada. || <Cerrada> = stengt. Det finnes en annen som er åpen.
Son doce euros con cincuenta. ¿Va a pagar en efectivo o con tarjeta? | ¿Cuánto cuesta? | 12,50 € | 2,50 € | 12,15 € || <Doce con cincuenta> = 12,50. <En efectivo> = kontant.
Ayer no fui al entrenamiento porque me dolía la rodilla. | ¿Por qué no fue al entrenamiento? | Le dolía la rodilla. | No tenía tiempo para ir. | Llovía mucho. || <Me dolía la rodilla> = jeg hadde vondt i kneet.
Mi hermano mayor tiene veinte años y mi hermana pequeña, doce. Yo tengo quince. | ¿Cuántos años tiene su hermana? | 12 | 15 | 20 || Hør etter <hermana>, ikke <hermano>.
Atención: el vuelo a Lima tiene dos horas de retraso. | ¿Qué le pasa al vuelo? | Sale más tarde. | Está cancelado. | Ya ha salido. || <Retraso> = forsinkelse.
Primero fuimos al museo, después comimos algo y al final vimos una película. | ¿Qué hicieron primero? | Fueron al museo. | Comieron. | Vieron una película. || <Primero … después … al final.>
Siga todo recto y gire a la izquierda después del banco. El hotel está enfrente de la iglesia. | ¿Dónde está el hotel? | enfrente de la iglesia | al lado del banco | detrás de la iglesia || <Enfrente de> = rett overfor. Banken er bare der man svinger.
Camila quería comprar la camiseta roja, pero solo quedaba la verde en su talla. | ¿Qué camiseta había en su talla? | la verde | la roja | ninguna || <Quedar> = være igjen.
¿Quedamos a las seis? No, mejor a las siete, que antes tengo clase de guitarra. | ¿A qué hora quedan? | a las siete | a las seis | a las ocho || Første forslag gjelder ikke lenger: <No, mejor a las siete.>
De pequeña vivía en un pueblo de montaña, pero ahora vivo en la capital. | ¿Dónde vive ahora? | en la capital | en un pueblo | en la montaña || <De pequeña> = som liten, <ahora> = nå.
La clase de Matemáticas es en el aula veintitrés, no en la trece. | ¿En qué aula es la clase? | en la 23 | en la 13 | en la 33 || <Veintitrés> og <trece> ligner i lyd: lytt etter <veinti->.
Perdona, no puedo ir a tu fiesta. El sábado es la boda de mi prima. | ¿Por qué no puede ir a la fiesta? | Tiene una boda. | Está enfermo. | Tiene que estudiar. || <La boda> = bryllup.
He perdido las gafas. Las tenía en la mano cuando salí del autobús. | ¿Qué ha perdido? | las gafas | el bolso | el billete || <Las gafas> = brillene.
Al principio no me caía bien, pero ahora es mi mejor amigo. | ¿Cómo es su relación ahora? | Son muy buenos amigos. | No se hablan. | No se conocen. || <Caer bien> = like noen. <Al principio> = i begynnelsen.
Buenos días, llamo porque mi hija está enferma y hoy no puede ir al colegio. | ¿Quién llama? | la madre o el padre de una alumna | una alumna que está enferma | una profesora || <Mi hija> = datteren min.
Este restaurante es bueno, pero carísimo. La última vez pagamos cien euros. | ¿Qué piensa del restaurante? | Es bueno, pero muy caro. | Es malo y caro. | Es bueno y barato. || <Carísimo> = kjempedyrt.
Mi abuela nació en Galicia, pero emigró a Argentina cuando tenía dieciocho años. | ¿Dónde nació su abuela? | en Galicia | en Argentina | en Colombia || <Nació> = ble født. <Emigrar> = utvandre.
No es que no me guste la película, es que ya la he visto tres veces. | ¿Por qué no quiere verla? | Ya la ha visto. | No le gusta. | No tiene entrada. || <Ya la he visto tres veces> er den egentlige grunnen.
El examen oral dura unos treinta minutos. Primero presentáis el tema y luego hablamos un poco. | ¿Qué hacen primero los alumnos? | Presentan un tema. | Hablan con el profesor de todo un poco. | Escriben un texto. || <Presentáis el tema> kommer etter <primero>.
En mi casa cocina mi padre, limpia mi madre y yo saco la basura. Mi hermano no hace nada. | ¿Quién cocina en su casa? | el padre | la madre | el hermano || <Cocina mi padre>: Personen kan stå etter verbet på spansk.
Si llueve, la excursión es el jueves. Si no llueve, vamos mañana martes, como siempre. | ¿Cuándo es la excursión si hace buen tiempo? | el martes | el jueves | el miércoles || <Si no llueve> = godt vær: i morgen, tirsdag.
La entrada cuesta diez euros, pero los menores de dieciocho años pagan la mitad. | ¿Cuánto paga una chica de quince años? | 5 € | 10 € | 15 € || <La mitad> = halvparten av ti.
Compré los zapatos el lunes, los cambié el miércoles y hoy los voy a devolver. | ¿Qué va a hacer hoy? | devolver los zapatos | comprar zapatos | cambiar los zapatos || <Devolver> = levere tilbake.
Mi hermana dice que va a dejar de comer carne. Yo lo intenté una vez y duré dos días. | ¿Quién ha dejado de comer carne durante mucho tiempo? | nadie | la hermana | el hermano || Søsteren **skal** slutte, og den som snakker, holdt ut i to dager.
Yo creía que el concierto era el viernes, pero Lucía me dijo que era ayer. ¡Me lo perdí! | ¿Qué pasó? | No fue al concierto. | Llegó temprano al concierto. | Fue al concierto con Lucía. || <Me lo perdí> = jeg gikk glipp av den.
En el mercado había de todo menos lo que yo buscaba: un sombrero para mi abuelo. | ¿Compró el sombrero? | No, no había sombreros. | Sí, para su abuelo. | Sí, para él mismo. || <De todo menos …> = alt unntatt …
Gracias por la invitación, pero este fin de semana me toca cuidar a mi hermano pequeño. | ¿Acepta la invitación? | No, tiene que cuidar a su hermano. | Sí, con mucho gusto. | Sí, pero va con su hermano. || <Me toca> = det er min tur til å.
Dicen que el pueblo es aburrido. A mí me parece todo lo contrario. | ¿Qué piensa la persona del pueblo? | Es divertido. | Es aburrido. | Es muy feo. || <Todo lo contrario> = helt motsatt.`);
const DIK = diktat(`Me llamo Lucía y vivo en Sevilla. | Jeg heter Lucía og bor i Sevilla.
Hoy hace mucho frío. | I dag er det veldig kaldt.
¿A qué hora empieza la clase? | Når begynner timen?
No tengo hermanos. | Jeg har ikke søsken.
Ayer fui al cine con mis amigos. | I går var jeg på kino med vennene mine.
¿Puedes repetir, por favor? | Kan du gjenta, er du snill?
Mi abuela cocina muy bien. | Bestemoren min lager veldig god mat.
El examen es el viernes por la mañana. | Prøven er på fredag morgen.
Nunca he estado en América Latina. | Jeg har aldri vært i Latin-Amerika.
La estación está al lado del museo. | Stasjonen ligger ved siden av museet.
Me gustaría vivir cerca del mar. | Jeg kunne tenke meg å bo nær havet.
Cuando era pequeño, tenía un perro. | Da jeg var liten, hadde jeg en hund.
Llegamos tarde porque perdimos el autobús. | Vi kom for sent fordi vi mistet bussen.
Creo que tienes razón. | Jeg tror du har rett.
¿Qué hiciste el fin de semana? | Hva gjorde du i helga?
Todavía no he terminado los deberes. | Jeg er ikke ferdig med leksene ennå.
Mientras yo dormía, mi hermano limpió la cocina. | Mens jeg sov, vasket broren min kjøkkenet.
El próximo año vamos a viajar a Perú. | Neste år skal vi reise til Peru.
Este regalo es para ti. | Denne gaven er til deg.
Aunque estaba cansada, salió a correr. | Selv om hun var trøtt, gikk hun ut og løp.
No sé dónde está mi pasaporte. | Jeg vet ikke hvor passet mitt er.
Hace dos años que estudio español. | Jeg har hatt spansk i to år.
De repente alguien llamó a la puerta. | Plutselig banket noen på døra.
Los vecinos hacían ruido todas las noches. | Naboene bråkte hver natt.`);
const LYDP = L(`pero | men | perro | hund
perro | hund | pero | men
caro | dyr | carro | bil (Latin-Amerika)
carro | bil (Latin-Amerika) | caro | dyr
hablo | jeg snakker | habló | hun snakket
habló | hun snakket | hablo | jeg snakker
compro | jeg kjøper | compró | han kjøpte
compró | han kjøpte | compro | jeg kjøper
sesenta | seksti | setenta | sytti
setenta | sytti | sesenta | seksti
trece | tretten | treinta | tretti
hombre | mann | hambre | sult
hambre | sult | hombre | mann
cansado | trøtt | casado | gift
casado | gift | cansado | trøtt
cuento | fortelling | cuenta | regning
pollo | kylling | polo | piquéskjorte
año | år | mano | hånd
jugo | juice (Latin-Amerika) | jugó | hun spilte
jugó | hun spilte | jugo | juice (Latin-Amerika)
ojo | øye | hijo | sønn
cena | middag | escena | scene
pasó | det skjedde | paso | skritt
llegó | han kom fram | llego | jeg kommer fram`).map(x => del(x));
const lydpar = (r, n) => { const [a, an, b, bn] = r.av(vindu(LYDP, n, 14)); return V("Hvilket ord hører du?", a, [b, ...andre(r, LYDP.map(x => x[0]), [a, b], n > 2 ? 2 : 1)], [{ t: `<${a}> = ${an}. <${b}> = ${bn}.` }, { t: /rr/.test(a + b) ? "Den rullede <rr> skiller ordene. <r> mellom to vokaler er bare ett kort slag." : /[áéíóú]/.test(a + b) ? "Lytt etter hvilken stavelse som har trykket." : "Bare én eller to lyder er ulike, så sammenhengen hjelper deg i en ekte samtale." }], { ...ES, ...hor(a, `Ordet betyr «${an}».`), hint: "Hør det flere ganger, og si begge ordene høyt selv." }); };
const LYS = spm(`v Du forstår bare halvparten av en beskjed. Hva er lurest å gjøre først? | Holde fast ved ordene du kjente igjen, og gjette på resten | Slutte å lytte, og be noen andre forklare det etterpå | Oversette hvert eneste ord | Late som du har forstått alt || Navn, tall, steder og verb gir deg som regel hovedsaken.
v Du skal høre en kort beskjed og svare på et spørsmål. Hva gjør du før du trykker på lyden? | Leser spørsmålet, så du vet hva du skal lytte etter | Skriver ned alle ordene du kan | Slår opp ord tilfeldig i ordboka mens du venter | Hopper over spørsmålet || Når du vet at svaret er et klokkeslett, kan du slippe resten.
v Hvorfor kan det være vanskeligere å forstå folk fra Andalucía enn en nyhetsoppleser? | De utelater ofte s-en sist i stavelsen | De snakker et helt annet språk enn spansk | De bruker ikke verb | De snakker alltid langsommere || <Los amigos> kan høres ut som «lo amigo». Det er helt vanlig i Andalucía, Karibia og flere andre steder.
v En person fra Buenos Aires sier <yo> og <calle>. Hvordan høres y og ll ut der? | Omtrent som sj | Som en norsk l | Som en k | De er stumme || <Yo> blir omtrent «sjo», og <calle> «kasje».
v Hvordan sier de fleste i Latin-Amerika c-en i <gracias>? | Som en s | Som en th-lyd | Som en k | Den er stum || I det meste av Spania er det en th-lyd (som i engelsk «think»). I Latin-Amerika er det en s.
s Når du har hørt en beskjed én gang, er det juks å be om å få høre den igjen. | F || <¿Puede repetir, por favor?> er en god strategi, også på eksamen.
s Tonen i stemmen kan vise om noe er et spørsmål. | V || På spansk er det ofte bare tonen som skiller <Vienes mañana.> og <¿Vienes mañana?>`);
const LYB = ibilde("es-tiempo", `lluvia | Lleva el paraguas, que está todo mojado. | Ta med paraplyen, for alt er vått. || <El paraguas> og <mojado> (våt): regn.
nieve | Esta mañana no pudimos abrir la puerta. ¡Todo está blanco! | I morges fikk vi ikke opp døra. Alt er hvitt! || <Todo está blanco>: snø.
viento | Se me ha volado el sombrero y no puedo ni abrir el paraguas. | Hatten min har blåst av, og jeg får ikke engang åpnet paraplyen. || <Volarse> = fly av gårde. Det er vinden, selv om en paraply er nevnt.
tormenta | El perro se ha metido debajo de la cama por los truenos. | Hunden har krøpet under senga på grunn av tordenen. || <Los truenos> = tordenen.
calor | Estamos a treinta y nueve grados y nadie sale antes de las ocho. | Det er trettini grader, og ingen går ut før klokka åtte. || 39 grader: <hace calor>.
frio | Estamos a tres grados bajo cero. Ponte los guantes. | Det er tre minusgrader. Ta på deg vottene. || <Bajo cero> = under null.`, true);
const LYD = ibilde("es-deportes", `futbol | Perdimos dos a uno, pero yo marqué el gol. | Vi tapte to–én, men jeg scoret målet. || <Marcar un gol> = score et mål.
natacion | Entreno por la mañana, así que llego al instituto con el pelo mojado. | Jeg trener om morgenen, så jeg kommer på skolen med vått hår. || <El pelo mojado> = vått hår: svømming.
ciclismo | Subimos hasta arriba en dos horas y bajamos en veinte minutos, sin tocar los pedales. | Vi kom helt opp på to timer og ned på tjue minutter, uten å tråkke. || <Los pedales> avslører det.
guitarra | He roto una cuerda y el concierto es esta noche. | En streng har røket, og konserten er i kveld. || <La cuerda> = strengen, <el concierto> = konserten.
esqui | Me caí tres veces, pero la nieve estaba perfecta. | Jeg falt tre ganger, men snøen var perfekt. || <La nieve> = snøen.
baloncesto | Mi hermano mide casi dos metros y no necesita saltar mucho. | Broren min er nesten to meter høy og trenger ikke hoppe så mye. || En idrett der høyden hjelper: basketball.`, true);
ferd({ id: "es10-lytt", kap: "Kunne bruke det", navn: "Lytt og forstå", ikon: "🎧", om: "Beskjeder, telefoner og samtaler i vanlig fart, og ord som ligner.",
  forklar: () => [
    { t: "Du trenger ikke forstå hvert ord. Du trenger å finne det du er ute etter. **Les spørsmålet først.**", f: bokser([["Før", "Hva spør de om? Et tall, et sted, en person?", "bla"], ["Mens", "Hold deg til det. La resten passere.", "gronn"], ["Etter", "Passer svaret med alt du hørte? Se opp for <pero> og <mejor>.", "oransje"]]) },
    { t: "Ofte nevnes flere tall eller forslag, og bare ett gjelder. Det siste vinner gjerne:", f: prat([["Andrés", "¿Quedamos a las seis?"], ["Lucía", "Mejor a las siete."], ["Andrés", "Vale, a las siete."]], ["Skal vi møtes klokka seks?", "Heller sju.", "Greit, klokka sju."]) },
    { t: "Småord snur meningen: <pero> (men), <no … sino> (ikke … men), <todavía no> (ikke ennå), <ya no> (ikke lenger), <menos> (unntatt)." },
    { t: "Spansk høres raskt ut fordi ordene glir sammen: <mi amigo> blir «miamigo», <los otros> blir «losotros». Hør etter ordene som har trykk." },
    { t: "Folk snakker ulikt. I Spania har <gracias> en th-lyd, i Latin-Amerika en s-lyd. I Buenos Aires høres <calle> ut som «kasje», og i Andalucía forsvinner ofte s-en sist i stavelsen: <los amigos> → «lo amigo»." }
  ],
  oppgave: grader([[LY, LY, lydpar, DIK, LYB], [LY, LY, lydpar, DIK, LYB, LYD], [LY, LY, DIK, lydpar, av(LYS), LYB, LYD], [LY, LY, DIK, av(LYS), LYD], [LY, DIK, DIK, LY, av(LYS)]]) });

/* ==================== Samtaler ==================== */
const SAM = samtaler(`@ Du møter noen på en internasjonal leir.
Camila: ¡Hola! Soy Camila, de Bogotá. ¿Y tú?
Tú: …
= Yo soy de Noruega. ¿Qué tal el viaje? | Bogotá es la capital de Colombia y está a 2600 metros. | Sí, gracias, y tú también. || Svar på spørsmålet, og still et tilbake.
@ Du skjønte ikke hva noen sa.
Señor: Tiene que coger el cercanías hasta Atocha y allí hacer transbordo.
Tú: …
= Perdone, ¿puede repetirlo más despacio? | Sí, claro, a mí también me gusta mucho el transbordo. | No, gracias, ya he comido. || Be om en repetisjon i stedet for å nikke. <Más despacio> = saktere. <Hacer transbordo> = bytte tog.
@ Noen inviterer deg.
Andrés: Esta noche vamos a ver el partido en mi casa. ¿Te apuntas?
Tú: …
= ¡Claro que sí! ¿Llevo algo de comer? | Sí, lo apunto en mi cuaderno, espera un momento. | El partido empezó ayer. || <¿Te apuntas?> = Blir du med? <Apuntar> er å notere.
@ Du kan ikke komme.
Amina: ¿Vienes con nosotros a la playa el domingo?
Tú: …
= Me encantaría, pero tengo que trabajar. ¿Otro día? | No. | La playa del domingo está cerca del puerto y tiene un restaurante bueno. || Et høflig nei: Du ville gjerne, gir en grunn og foreslår noe annet.
@ I en butikk.
Dependienta: ¿Le puedo ayudar en algo?
Tú: …
= Solo estoy mirando, gracias. | Sí, puede ayudar a mi abuela con las bolsas de la compra. | Ayudar es un verbo. || <Solo estoy mirando> = jeg bare ser meg rundt.
@ På kafé. Du fikk feil mat.
Camarero: Aquí tiene, la tortilla.
Tú: …
= Perdone, yo pedí una ensalada. | ¡Qué bien! No es lo que quería, así que muchas gracias por todo. | La tortilla tiene huevos. || Du sier fra høflig: <Perdone> + hva du bestilte.
@ En venn forteller en nyhet.
Lucía: ¡Hugo se ha roto el brazo jugando al fútbol!
Tú: …
= ¡No me digas! ¿Está bien? ¿Cuándo pasó? | Qué bien, me alegro mucho por él y por todo el equipo. | Yo no tengo brazo. || <¡No me digas!> = Det sier du ikke! Følg opp med spørsmål.
@ Du leter etter et ord.
Mateo: ¿Qué estás buscando?
Tú: …
= No sé cómo se dice… Es una cosa para abrir botellas. | Estoy buscando buscar una botella de buscar. | Nada, da igual, olvídalo, no hablo español. || Mangler du ordet, forklarer du hva tingen brukes til. Det heter <un abridor> eller <un sacacorchos>.
@ Dere snakker om helga.
Thiago: El sábado fui a un partido de básquet. ¡Ganamos!
Tú: …
= ¡Qué bueno! ¿Jugaste tú también? | Yo también voy a ganar la semana pasada en mi casa. | El sábado es antes del domingo. || Vis interesse, og spør om noe han kan fortelle mer om.
@ På telefonen.
Voz: ¿Diga?
Tú: …
= Buenas tardes, soy Jonas. ¿Está Lucía? | Digo que me gusta mucho hablar por teléfono con usted. | Sí, dígame, ¿quién es? || <¿Diga?> eller <¿Dígame?> er det folk i Spania svarer når de tar telefonen.
@ Noen spør om noe vanskelig.
Profesora: ¿Qué opinas del turismo en Barcelona?
Tú: …
= Buena pregunta. Déjame pensar un momento… Creo que hay demasiados turistas. | Opino que Barcelona es una ciudad. Barcelona está en España, y España está en Europa. | Paso. || <Déjame pensar un momento> gir deg tid uten at det blir stille.
@ Du vil avslutte samtalen.
Señora: … y entonces mi hijo se fue a vivir a Bilbao.
Tú: …
= Qué interesante. Perdone, tengo que irme, que sale mi tren. | Adiós, señora. Me aburre mucho la historia de su hijo y de Bilbao. | ¿Su hijo está enfermo? || Avslutt med en grunn: <Tengo que irme.> = Jeg må gå.
@ Dere skal velge film.
Camila: ¿Vemos una de terror?
Tú: …
= Prefiero una comedia. Si vemos una de terror, no duermo. | Vale, la vemos la semana pasada, después de cenar. | Terror, terror, terror. || <Prefiero> er et vennlig nei. Så kommer grunnen.
@ Noen gir deg et kompliment.
Señora: Hablas muy bien español.
Tú: …
= Muchas gracias. Todavía cometo errores, pero me gusta hablar. | Sí, ya lo sé, hablo mucho mejor que todos los demás. | De nada, señora. || Takk for komplimentet. <De nada> er svaret på <gracias>, ikke omvendt.
@ Dere er uenige om prisen på markedet i Oaxaca.
Vendedora: Son trescientos pesos.
Tú: …
= Es muy bonito, pero un poco caro para mí. ¿Me lo deja en doscientos cincuenta? | Muy barato. Le doy quinientos pesos y no hablamos más del tema, señora. | ¿Trescientos qué? No veo ninguno. || <¿Me lo deja en …?> = Kan jeg få den for …? Å prute høflig er vanlig på noen markeder, men ikke overalt.
@ Du har misforstått.
Diego: No, no. Yo no dije «martes», dije «marzo».
Tú: …
= ¡Ah, perdona! Te entendí mal. Entonces, ¿nos vemos en marzo? | Martes es un día muy bueno para mí, así que nos vemos el martes a las seis. | Yo tampoco, pero sí. || <Te entendí mal> = jeg misforsto deg. Gjenta det riktige, så dere er sikre.`);
const SAR = samtaleRekke(samtaler2(`@ På kaféen.
Camarero: Buenas tardes. ¿Qué va a tomar?
Amina: Un té con limón, por favor.
Camarero: ¿Algo más?
Amina: Sí, un trozo de tarta de queso.
Camarero: Muy bien. Ahora mismo se lo traigo.
@ To venner avtaler noe.
Lucía: Hola, Andrés. ¿Haces algo esta tarde?
Andrés: No, nada especial. ¿Por qué?
Lucía: Vamos a jugar al fútbol en el parque. ¿Te apuntas?
Andrés: Vale. ¿A qué hora?
Lucía: A las cinco, delante de la fuente.
@ På gata.
Jonas: Perdone, ¿hay una farmacia por aquí?
Señora: Sí, hay una en la segunda calle a la derecha.
Jonas: ¿Está lejos?
Señora: No, a cinco minutos a pie.
Jonas: Muchas gracias, señora.
@ I klesbutikken.
Dependiente: Hola, ¿te ayudo?
Camila: Sí, ¿tenéis esta chaqueta en azul?
Dependiente: Creo que sí. ¿Qué talla necesitas?
Camila: La mediana.
Dependiente: Aquí tienes. El probador está al fondo.
@ Hos legen.
Médica: Cuéntame, ¿qué te pasa?
Thiago: Me duele la garganta y tengo fiebre.
Médica: ¿Desde cuándo?
Thiago: Desde el lunes.
Médica: Abre la boca, por favor. Vamos a mirar.
@ På telefonen.
Voz: ¿Dígame?
Mateo: Buenas tardes. ¿Está Diego, por favor?
Voz: No, ha salido. ¿Quieres dejarle un mensaje?
Mateo: Sí, dígale que me llame esta noche.
Voz: De acuerdo. Se lo digo.
@ I resepsjonen.
Recepcionista: Bienvenidos. ¿Tienen reserva?
Jonas: Sí, a nombre de Berg, para tres noches.
Recepcionista: Perfecto. ¿Me deja los pasaportes?
Jonas: Aquí los tiene. ¿A qué hora es el desayuno?
Recepcionista: De siete a diez, en la planta baja.
@ Etter en krangel.
Marta: Oye, ¿podemos hablar un momento?
Ana: Sí. ¿De qué quieres hablar?
Marta: De lo de ayer. Siento mucho lo que dije.
Ana: Gracias. Yo también grité demasiado.
Marta: Entonces, ¿amigas otra vez?
@ På togstasjonen.
Camila: Buenos días. Un billete para Toledo, por favor.
Taquillero: ¿Solo ida o ida y vuelta?
Camila: Ida y vuelta. Quiero volver el domingo por la tarde.
Taquillero: Son veintidós euros. ¿Con tarjeta?
Camila: Sí, aquí tiene.`));
const REP = PAR(parbank(`¿Puedes repetir, por favor? = Kan du gjenta?
Más despacio, por favor. = Saktere, takk.
No entiendo. = Jeg forstår ikke.
¿Cómo se dice … en español? = Hva heter … på spansk?
¿Qué significa …? = Hva betyr …?
¿Cómo se escribe? = Hvordan skrives det?
Déjame pensar. = La meg tenke.
¿Quieres decir que …? = Mener du at …?
Es una cosa para … = Det er en ting til å …
Es lo contrario de … = Det er det motsatte av …
No me sale la palabra. = Jeg kommer ikke på ordet.
O sea, … = Altså, …
¿Me explico? = Skjønner du hva jeg mener?
Por cierto, … = Forresten, …
¿Y tú qué piensas? = Og hva mener du?
¿De verdad? = Er det sant?
¡Qué rabia! = Så ergerlig!
Perdona, te he interrumpido. = Unnskyld, jeg avbrøt deg.`), { par: "Koble uttrykket til betydningen.", a: "Hva sier du?", b: "Hva betyr det?" });
const REAK = GR(gruppebank(`glede | ¡Qué bien! ; ¡Enhorabuena! ; ¡Me alegro mucho! ; ¡Qué suerte! ; ¡Genial! ; ¡Qué guay! || <¡Qué guay!> hører du i Spania. I Mexico: <¡Qué padre!> I Colombia: <¡Qué chévere!>
medfølelse | ¡Qué pena! ; Lo siento mucho. ; ¡Qué rabia! ; ¡Qué mala suerte! ; ¡Pobre! ; ¡Qué horror! || <Lo siento> = det var leit.
overraskelse | ¡No me digas! ; ¿De verdad? ; ¡Anda! ; ¿En serio? ; ¡No me lo puedo creer! ; ¡Qué sorpresa! || <¿En serio?> = seriøst?`), { sorter: "Hva viser uttrykket? Sorter.", hvilke: "Hvilke uttrykk viser **#**?" }, "<Qué> + ord = så …! <¡Qué pena!> = Så synd!");
const SNS = snakk(`Hils, si navnet ditt og spør hvordan det går. | ¡Hola! Me llamo Jonas. ¿Qué tal? | Hei! Jeg heter Jonas. Hvordan går det? | hilste ; sa navnet mitt ; stilte et spørsmål
Be om at noe blir sagt en gang til, saktere. | Perdona, ¿puedes repetir más despacio? | Unnskyld, kan du gjenta saktere? | brukte perdona eller perdone ; sa más despacio
Inviter en venn på kino på fredag. | ¿Quieres ir al cine conmigo el viernes? | Vil du bli med meg på kino på fredag? | sa conmigo som ett ord ; stemmen gikk opp til slutt
Takk nei på en hyggelig måte, og foreslå noe annet. | Me encantaría, pero hoy no puedo. ¿Qué tal mañana? | Det ville jeg gjerne, men i dag kan jeg ikke. Hva med i morgen? | sa hvorfor eller når ; foreslo noe nytt
Forklar en ting du ikke husker navnet på (en paraply). | No me sale la palabra. Es una cosa que usas cuando llueve. | Jeg kommer ikke på ordet. Det er en ting du bruker når det regner. | forklarte hva den brukes til ; brukte ikke norske ord
Reager på at en venn har fått ny hund, og spør om to ting. | ¡Qué bien! ¿Cómo se llama? ¿Es grande o pequeño? | Så bra! Hva heter den? Er den stor eller liten? | reagerte først ; stilte to spørsmål
Bestill en vaffel og noe å drikke, høflig. | Buenos días. Quisiera un gofre con chocolate y un zumo, por favor. | God dag. Jeg vil gjerne ha en vaffel med sjokolade og en juice, takk. | hilste ; brukte quisiera eller me gustaría ; sa por favor
Spør om veien til museet, og takk for hjelpen. | Perdone, ¿cómo se va al museo? … Muchas gracias. | Unnskyld, hvordan kommer man til museet? Tusen takk. | brukte perdone ; takket
Si at du er uenig, og gi en grunn. | No estoy de acuerdo, porque los deberes ayudan a recordar. | Jeg er ikke enig, fordi lekser hjelper en å huske. | sa estoy, ikke soy ; ga en grunn med porque
Be om litt tid til å tenke, og svar så på om du liker å reise. | Déjame pensar. Sí, me gusta viajar, sobre todo en tren. | La meg tenke. Ja, jeg liker å reise, særlig med tog. | fylte pausen på spansk ; sa mer enn bare ja
Klag høflig på et hotellrom uten varmt vann. | Perdone, no hay agua caliente en mi habitación. ¿Puede ayudarme? | Unnskyld, det er ikke varmt vann på rommet mitt. Kan De hjelpe meg? | var høflig ; sa hva problemet var ; ba om noe
Forklar at du har misforstått, og gjenta det riktige. | ¡Ah, te entendí mal! Entonces, nos vemos en marzo. | Å, jeg misforsto deg! Da ses vi i mars. | sa at jeg misforsto ; gjentok det riktige`);
const SASP = spm(`v Hva gjør en samtale levende? | At begge stiller spørsmål | At én snakker hele tida | At svarene er så korte som mulig | At alt er grammatisk perfekt || Svar, legg til én ting, og spør tilbake.
v Du sier noe feil i en samtale. Hva er lurest? | Rette det kjapt og gå videre | Stoppe helt opp | Bytte til norsk | Be om unnskyldning i flere minutter || <Perdón, quería decir …> (unnskyld, jeg mente …) er nok.
V Una persona dice «¡Qué pena!». ¿Qué ha oído? | una mala noticia | una buena noticia | un chiste | una pregunta || <¡Qué pena!> = Så synd!
V ¿Cómo puedes ganar tiempo para pensar? | Pues… déjame pensar… | ¡Adiós! | No, no, no. | Tengo hambre. || <Pues> er et lite fyllord, som «tja» eller «altså».
G Fyll ut samtalen. | —¿[Quedamos|Quedan|Quedas] el sábado?\\n—Me [encantaría|encanta a|gusto], pero no [puedo|puede|poder].\\n—¿Y el domingo?\\n—¡[Perfecto|Lástima|Nunca]! || Et vennlig nei og en ny avtale.
G Fyll ut samtalen. | —¿Diga?\\n—Hola, [soy|estoy|es] Amina. ¿[Está|Es|Hay] Lucía?\\n—Sí, un [momento|minutos|rato largo]. Ahora se pone. || I telefonen: <soy Amina>, og <¿Está Lucía?> = Er Lucía der? <Ahora se pone> = nå kommer hun.
C Du eller De? Hvem passer spørsmålet til? | tú: ¿Qué tal estás? ; ¿Me ayudas? ; ¿Dónde vives? / usted: ¿Qué tal está? ; ¿Me ayuda, por favor? ; ¿Dónde vive? || <-s> til slutt i verbet viser <tú>.`.replace(/\\n/g, "¶"));
ferd({ id: "es10-samtale", kap: "Kunne bruke det", navn: "Holde en samtale i gang", ikon: "💬", om: "Svare, spørre tilbake, reagere, si nei på en hyggelig måte og redde deg ut når ord mangler.",
  forklar: () => [
    { t: "En samtale er ikke et forhør. Bruk treskrittet **svar + litt mer + spørsmål tilbake**:", f: linjer([[["Sí, me gusta.", "bla", "svar"], ["Juego dos veces por semana.", "gronn", "litt mer"], ["¿Y tú?", "oransje", "tilbake"]]]) },
    { t: "Vis at du hører etter. Korte reaksjoner gjør mye:", f: spalter([["godt nytt", "gronn", ["<¡Qué bien!>", "<¡Qué suerte!>", "<¡Enhorabuena!>"]], ["dårlig nytt", "rod", ["<¡Qué pena!>", "<Lo siento.>"]], ["overrasket", "gul", ["<¿En serio?>", "<¡No me digas!>"]]]) },
    { t: "Vet du ikke ordet? **Forklar det.** Det er mer verdt enn å kunne det.", f: bokser([["<Es una cosa para …>", "Det er en ting til å …", "bla"], ["<Es lo contrario de …>", "Det er det motsatte av …", "gronn"], ["<Es como …, pero …>", "Det er som …, men …", "oransje"]]) },
    { t: "Skjønte du ikke? Si det, og si **hva** du ikke skjønte: <Perdona, ¿qué significa «transbordo»?>" },
    { t: "Et hyggelig nei har tre deler:", f: linjer([[["Me encantaría,", "gronn", "jeg ville gjerne"], ["pero tengo que trabajar.", "rod", "grunn"], ["¿Otro día?", "bla", "nytt forslag"]]]) }
  ],
  oppgave: grader([[replikk(SAM), REP.par(4), REP.b, SNS(false), REAK.sorter(2, 3)], [replikk(SAM), SAR, REP.par(5), REAK.sorter(3, 2), SNS(false), av(SASP)], [replikk(SAM), SAR, REP.a, REAK.hvilke, SNS(true), av(SASP)], [replikk(SAM), SAR, SNS(true), av(SASP), REP.a], [replikk(SAM), SAR, SNS(true), REP.a, av(SASP)]]) });

/* ==================== Fortelle ==================== */
const FTL = snakk(`Fortell hva du gjorde i går. Tre setninger, i rekkefølge. | Ayer fui al instituto. Después comí en casa. Por la tarde jugué al baloncesto. | I går var jeg på skolen. Etterpå spiste jeg hjemme. På ettermiddagen spilte jeg basket. | tre setninger ; ayer og después ; verbene i indefinido
Fortell om sist helg. | El sábado dormí mucho. Luego salí con mis amigos y comimos una pizza. | På lørdag sov jeg lenge. Så gikk jeg ut med vennene mine, og vi spiste pizza. | sa hvilken dag ; brukte luego ; sa hva vi gjorde sammen
Fortell hvordan det var da du var liten. | De pequeño vivía en un piso pequeño. Tenía un gato y siempre jugaba en la calle. | Som liten bodde jeg i en liten leilighet. Jeg hadde en katt og lekte alltid ute i gata. | verbene i imperfecto ; minst tre ting ; brukte siempre eller nunca
Fortell om en reise. | El año pasado fuimos a Dinamarca en barco. Hacía mal tiempo, pero lo pasamos muy bien. | I fjor dro vi til Danmark med båt. Det var dårlig vær, men vi hadde det veldig fint. | sa når og hvor ; sa hvordan været var ; sa hva jeg syntes
Fortell om en gang du kom for sent. | Un lunes me desperté a las nueve. Corrí al instituto, pero la clase ya había empezado. | En mandag våknet jeg klokka ni. Jeg løp til skolen, men timen hadde alt begynt. | begynte med når ; sa hva som gikk galt ; sa hvordan det endte
Beskriv en person du liker godt. | Mi abuelo tiene ochenta años. Es muy gracioso y siempre cuenta las mismas historias. | Bestefaren min er åtti år. Han er veldig morsom og forteller alltid de samme historiene. | sa hvem ; sa hvordan personen er ; ga et eksempel
Fortell om en film, serie eller bok du liker, uten å røpe slutten. | Es la historia de dos hermanos que se pierden en el desierto. Me gustó porque es emocionante. | Det er historien om to søsken som går seg vill i ørkenen. Jeg likte den fordi den er spennende. | sa hva den handler om ; ga en grunn
Fortell om noe du har lyst til å gjøre, og hvorfor. | Me gustaría aprender a surfear, porque me encanta el mar. | Jeg kunne tenke meg å lære å surfe, fordi jeg elsker havet. | brukte me gustaría + infinitiv ; ga en grunn
Fortell om noe som skjedde plutselig. Bruk både bakgrunn og hendelse. | Estaba en el autobús y escuchaba música. De repente se paró, y todos tuvimos que bajar. | Jeg var på bussen og hørte på musikk. Plutselig stoppet den, og alle måtte gå av. | bakgrunnen i imperfecto ; hendelsen i indefinido ; brukte de repente
Si hva du mener om lekser, og gi to grunner. | Creo que hay demasiados deberes. Primero, estamos cansados. Además, no tenemos tiempo para otras cosas. | Jeg synes det er for mye lekser. For det første er vi trøtte. Dessuten har vi ikke tid til andre ting. | sa hva jeg mener ; to grunner ; bindeord mellom dem
Fortell om en tradisjon i familien din. | En mi familia comemos pescado todos los viernes. Mi madre cocina y mi padre friega los platos. | I familien min spiser vi fisk hver fredag. Moren min lager mat, og faren min vasker opp. | sa når ; sa hvem som gjør hva
Fortell om et sted du kjenner godt, som om lytteren aldri har vært der. | Mi barrio está cerca de un lago. Hay una panadería buenísima, y en verano la gente se baña. | Nabolaget mitt ligger nær en innsjø. Det er et kjempegodt bakeri der, og om sommeren bader folk. | sa hvor det ligger ; brukte hay ; sa hva folk gjør der`);
const FTR = spm(`R Bygg fortellingen. | Era un día de agosto y hacía mucho calor. / Mi primo y yo estábamos en la playa. / De repente vimos un delfín cerca de la orilla. / Todo el mundo empezó a gritar y a hacer fotos. / Al final el delfín se fue nadando, y nosotros también. || Når og hvor, hvem, hendelsen, reaksjonen, slutten. <La orilla> = strandkanten.
R Bygg fortellingen. | El viernes por la tarde perdí mi móvil. / Primero lo busqué en casa, pero no estaba. / Después llamé a mi número desde el teléfono de mi madre. / Contestó una señora: lo había encontrado en el autobús. / Al final todo salió bien. || Problemet, første forsøk, neste forsøk, løsningen, slutten.
R Bygg presentasjonen av en person. | Hoy voy a hablar de mi tía Carmen. / Nació en Chile en 1980. / Cuando era niña, vivía cerca del mar. / Ahora trabaja en un hospital de Oslo. / Para mí es un ejemplo, porque nunca se rinde. || Hvem, hvor og når hun ble født, barndommen, nå, og hvorfor du valgte henne. <Rendirse> = gi opp.
R Bygg fortellingen. | Cuando tenía ocho años, no sabía nadar. / Un verano mi abuela me llevó al lago. / Al principio tenía mucho miedo. / Pero poco a poco aprendí. / Hoy en día nado dos veces por semana. || <Al principio> = i begynnelsen, <poco a poco> = litt etter litt.
v Hva bør komme først når du forteller en historie? | Når, hvor og hvem | Den viktigste hendelsen | Hva du lærte | En unnskyldning for spansken din || Den som lytter, må vite hvor vi er. <Era sábado. Estaba en casa de mi primo …>
v Du mangler ordet for «strandkant» mens du forteller. Hva er best? | <La parte de la playa cerca del agua.> | Si det på norsk og håpe det beste | Slutte på historien | Late som du har glemt hele greia || Beskriv det, og gå videre.
F ¿Qué frases abren bien una historia? | Un día, cuando tenía diez años… ; Te voy a contar algo que me pasó. | Y así terminó todo. ; En conclusión, fue divertido. || <Te voy a contar algo que me pasó> = jeg skal fortelle deg noe som hendte meg.
F ¿Qué frases cierran bien una historia? | Al final todo salió bien. ; Nunca lo voy a olvidar. | Era una mañana de enero. ; Primero cogimos el tren. || Det er alltid lurt å avslutte med hvordan det gikk, eller hva du føler nå.
C Hvilken del av fortellingen hører setningen til? | begynnelsen: Era un domingo de invierno. ; Yo tenía doce años. / midten: De repente se abrió la puerta. ; Entonces corrimos. / slutten: Al final nos reímos mucho. ; Desde ese día tengo miedo a los gansos. || <Los gansos> = gjessene.
G Fyll ut fortellingen. | [Era|Fue|Soy] sábado y mi primo y yo [paseábamos|paseamos mañana|pasear] por el bosque. [De repente|Siempre|Todos los días] oímos un ruido. ¡[Era|Eran|Fueron] una vaca! || Bakgrunnen først, så <de repente>, og til slutt hva det var.`);
ferd({ id: "es10-fortelle", kap: "Kunne bruke det", navn: "Fortell med dine egne ord", ikon: "🗣", om: "Fortell om deg selv, ferien, barndommen og noe rart som hendte. Høyt.", uprovd: true, unike: 12,
  forklar: () => [
    { t: "En god fortelling på nivå I er ikke lang. Den har **fem korte biter**:", f: bokser([["1. Når og hvor", "<Era sábado y estaba en casa.>", "bla"], ["2. Hvem", "<Estaba con mi primo.>", "bla"], ["3. Hva skjedde?", "<De repente se fue la luz.>", "rod"], ["4. Hva gjorde dere?", "<Buscamos velas y jugamos a las cartas.>", "oransje"], ["5. Hvordan endte det?", "<Al final fue una noche genial.>", "gronn"]]) },
    { t: "Bit 1 og 2 er bakgrunn, altså imperfecto. Bit 3 og 4 er hendelser, altså indefinido.", f: tidslinje([[6, "Estaba en casa.", "gronn", "over", 50], [36, "Se fue la luz.", "rod", "under"]]) },
    { t: "Lag stikkord, ikke hele setninger: <sábado – casa – primo – luz – velas – cartas>. Da snakker du i stedet for å lese opp." },
    { t: "Snakk rolig, og ta pause ved punktum. En pause høres tryggere ut enn «eh». Trenger du tid, bruk <pues …> eller <a ver …>" },
    { t: "Slik øver du her: Hør eksempelet på de første gradene, og bytt ut det som ikke passer for deg. Fra grad 3 er eksempelet skjult til du har prøvd selv. Ta gjerne opp deg selv på mobilen, og hør etter ett ledd om gangen." }
  ],
  oppgave: grader([[FTL(false), FTL(false), av(FTR)], [FTL(false), FTL(false), av(FTR)], [FTL(true), FTL(true), av(FTR)], [FTL(true), FTL(true), av(FTR)], [FTL(true), FTL(true), av(FTR)]]) });

/* ==================== Lesetekster ==================== */
const LES = tekster(`# Churro no está
~ desaparecer = forsvinne · asustado = redd · el dueño = eieren · la basura = søpla · la croqueta = kroketten · mover la cola = logre
El martes por la tarde, Churro desapareció. Lucía estaba haciendo los deberes en el salón y Hugo jugaba en su cuarto. La puerta de la calle estaba abierta, pero nadie sabía por qué.

Lucía salió corriendo. Preguntó a los vecinos, miró en el parque y gritó su nombre por todo el barrio. Nada. Empezaba a llover y ya eran las ocho.

De repente sonó el móvil. Era Paco, el dueño del bar de la esquina.

—Oye, Lucía, ¿tu perro es pequeño y marrón? Está aquí, debajo de una mesa. Se ha comido tres croquetas.

Cuando Lucía llegó, Churro no parecía asustado. Al contrario: movía la cola, muy contento. Hugo se puso rojo.

—He sido yo —dijo—. Salí a tirar la basura y no cerré la puerta.
S Churro es un perro. | V || <¿Tu perro es pequeño y marrón?>
V ¿Qué hacía Lucía cuando desapareció Churro? | Hacía los deberes. | Jugaba con Hugo. | Tiraba la basura. | Dormía. || <Estaba haciendo los deberes en el salón.>
V ¿Dónde estaba el perro? | en un bar | en el parque | en el cuarto de Hugo | en casa de un vecino || Under et bord i baren på hjørnet.
R Sett hendelsene i rekkefølge. | Hugo sale a tirar la basura. / Churro desaparece. / Lucía busca por el barrio. / Paco llama por teléfono. / Hugo cuenta la verdad. || Hugo gikk ut først av alt, selv om vi får vite det til slutt.
S Paco encontró a Churro en el parque. | F || Hunden var i baren hans.
V ¿Por qué se puso rojo Hugo? | Porque la culpa era suya. | Porque hacía calor. | Porque comió croquetas. | Porque corrió mucho. || <La culpa> = skylda. Det var han som ikke lukket døra.
F ¿Qué sabemos de Churro al final? | Ha comido croquetas. ; Está contento. | Está enfermo. ; Tiene mucho miedo. || Han logret med halen (<movía la cola>) og hadde spist tre kroketter.
S A Paco le molestó mucho lo de las croquetas. | N || Teksten sier ikke hva Paco syntes om det.

# Un domingo sin coches
~ la ciclovía = sykkelvei (her: gater stengt for biler) · cerrar al tráfico = stenge for trafikk · el festivo = helligdag · la rueda = hjulet
Camila vive en Bogotá, la capital de Colombia. Entre semana, el tráfico es terrible: a veces tarda una hora en llegar al colegio. Pero los domingos y los festivos por la mañana, la ciudad cambia por completo.

Desde los años setenta, Bogotá cierra muchas calles grandes al tráfico unas horas y las abre a las bicis, a los patines y a la gente que quiere caminar o correr. Se llama la Ciclovía. Van familias enteras, abuelos, niños y perros. En las calles hay puestos de fruta y jugo, y en los parques hay clases de baile gratis.

«Es mi momento favorito de la semana», cuenta Camila. «Mi hermano Andrés y yo salimos a las ocho y vamos hasta el centro. El domingo pasado se me rompió una rueda, pero un señor mayor me ayudó. Me dijo que venía a la Ciclovía desde 1980».
V ¿Cuándo se cierran las calles? | los domingos y los festivos | todos los días | los sábados por la noche | en verano || <Los domingos y los festivos por la mañana.>
S Camila tarda a veces una hora en llegar al colegio. | V || <A veces tarda una hora en llegar al colegio.>
F ¿Quién puede usar las calles durante la Ciclovía? | la gente en bici ; la gente que corre ; la gente con patines | los coches ; los camiones || Gatene er stengt for biler.
O festivos | helligdager | festivaler | fester hjemme | hverdager
V ¿Qué hay en los parques? | clases de baile | carreras de coches | partidos de tenis | exámenes || <Clases de baile gratis.>
V ¿Qué problema tuvo Camila el domingo pasado? | Se le rompió una rueda. | Perdió a su hermano. | Se perdió en el centro. | Llegó tarde al colegio. || <Se me rompió una rueda.>
S El señor mayor es el abuelo de Camila. | N || Teksten sier bare <un señor mayor>. Vi får ikke vite mer om hvem han er.
V ¿Qué quiere mostrar el texto sobre todo? | que una ciudad puede ser diferente sin coches | que ir en bici es peligroso | que Bogotá es una ciudad pequeña | que los abuelos no hacen deporte || Kontrasten mellom ukedagene og søndagen er hovedpoenget.

# El árbol de la abuela Carmen
~ la azotea = takterrassen · el limonero = sitrontreet · sembrar = så · la rodaja = skiven · seco = tørr
En la Ciudad de México, Mateo vive en un edificio de cinco pisos. No tiene jardín, pero tiene algo mejor: la azotea.

Cuando la abuela Carmen llegó del pueblo, hace diez años, traía una maleta y una planta pequeña. Era un limonero. Todos se rieron: «Aquí no va a crecer nada», decían los vecinos. Ella no contestaba. Cada mañana subía con un cubo de agua.

El primer año no pasó nada. El segundo, el árbol estaba casi seco. El tercero dio un limón. Uno solo. La abuela lo cortó en rodajas muy finas e invitó a todo el edificio a comer tacos.

Hoy en la azotea hay tomates, chiles, flores y dos limoneros más. Los mismos vecinos que se reían suben los sábados a sembrar. Y cuando alguien dice que algo es imposible, Mateo señala el árbol y sonríe.
V ¿Dónde está el limonero? | en la azotea | en un jardín | en el pueblo | en la cocina || <La azotea>, taket på bygningen.
A Hvor mange år er det siden mormor Carmen kom til byen? | 10 | år || <Hace diez años.>
V ¿Qué hacía la abuela cada mañana? | Subía con agua. | Vendía limones. | Discutía con los vecinos. | Preparaba tacos. || <Subía con un cubo de agua.> <El cubo> = bøtta.
S El árbol dio muchos limones el primer año. | F || Første år skjedde det ingenting. Det tredje året kom det én sitron.
R Sett hendelsene i rekkefølge. | La abuela llega con una planta. / Los vecinos se ríen. / El árbol da un limón. / Los vecinos ayudan a sembrar. || Fra latter til hjelp.
V ¿Por qué invitó la abuela a todo el edificio? | para celebrar el primer limón | porque era su cumpleaños | porque los vecinos tenían hambre | para vender tacos || Alle fikk smake på den ene sitronen.
V ¿Qué significa el árbol para Mateo? | Que con paciencia se puede conseguir mucho. | Que los vecinos siempre tienen razón. | Que las plantas no necesitan agua. | Que es mucho mejor vivir en un pueblo que en la ciudad. || <La paciencia> = tålmodighet. Han peker på treet når noen sier at noe er umulig.
S La abuela Carmen era jardinera de profesión. | N || Vi får ikke vite hva hun jobbet med.

# Doce horas sin móvil
~ la apuesta = veddemålet · la receta = oppskriften · temblar = skjelve · aburrirse = kjede seg
Mi hermano y yo hicimos una apuesta: doce horas sin móvil. El que perdía tenía que limpiar el baño durante un mes. Empezamos a las nueve de la mañana.

9:30. Quiero saber qué tiempo hace. Miro por la ventana. Funciona.

11:00. Busco una receta en un libro de verdad. Tiene fotos de los años ochenta.

13:15. No sé si mis amigos han escrito. Seguro que han escrito. Seguro que es importante.

15:00. Me aburro. Muchísimo. Empiezo a dibujar a mi hermano, que duerme en el sofá.

17:40. Llamo a la puerta de Diego, como hacía mi madre en su época. Me pregunta si ha pasado algo malo.

21:00. ¡He ganado! Bueno, hemos ganado los dos. Enciendo el móvil con las manos temblando: tengo cuatro mensajes. Tres son de mi compañía de teléfono. El otro es de mi abuela: «¿Sigues vivo?».
V ¿Cuánto tiempo pasan sin móvil? | doce horas | nueve horas | un mes | un día entero || Fra ni om morgenen til ni om kvelden.
V ¿Qué tenía que hacer el que perdía? | limpiar el baño | cocinar un mes | comprar un móvil | dibujar a su hermano || <Tenía que limpiar el baño durante un mes.>
S A las nueve y media mira por la ventana para ver qué tiempo hace. | V || <Miro por la ventana. Funciona.>
V ¿Por qué se sorprende Diego? | Porque hoy nadie llama a la puerta sin avisar. | Porque es de noche. | Porque no conoce al chico. | Porque ha pasado algo malo. || I dag sender folk en melding først. Diego tror derfor at noe er galt.
F ¿Qué es verdad sobre los mensajes al final? | Son cuatro. ; Uno es de su abuela. | Son todos de sus amigos. ; Son muy importantes. || Tre er fra telefonselskapet.
V ¿Quién gana la apuesta? | los dos hermanos | el hermano mayor | la abuela | nadie || <Hemos ganado los dos.>
V ¿Cuál es el tono del texto? | irónico y divertido | triste | enfadado | científico || Fortelleren gjør narr av seg selv. <Irónico> = ironisk.
V ¿Qué chiste hay en los últimos mensajes? | Pensaba que se perdía algo importante, y casi nadie había escrito. | Su abuela no sabe escribir. | El móvil estaba roto. | Diego le escribió tres veces para contarle algo muy importante. || Klokka 13.15 var han sikker på at det var viktig.

# ¿Móviles en el instituto?
~ prohibir = forby · distraerse = bli distrahert · la calculadora = kalkulatoren · el recreo = friminuttet · hasta = her: til og med
**Sí a la prohibición. Elena, 16 años.** En mi instituto los móviles están prohibidos desde septiembre. Al principio me parecía una tontería. Ahora pienso que fue una buena decisión. En clase me distraigo menos, y en el recreo la gente habla. ¡Hasta jugamos a las cartas! Además, nadie te hace fotos sin permiso.

**No a la prohibición. Pablo, 15 años.** Yo uso el móvil para aprender: es mi diccionario, mi calculadora y mi agenda. En la vida real vamos a tener el móvil siempre, así que tenemos que aprender a usarlo bien. Si lo prohíben, no aprendemos nada. Es verdad que algunos juegan en clase, pero antes dibujaban en el cuaderno. Creo que cada profesor debe decidir.
V ¿Quién está a favor de prohibir los móviles? | Elena | Pablo | los dos | ninguno || <A favor de> = for. Elena mener forbudet var riktig.
V ¿Qué pensaba Elena al principio? | que era una tontería | que era una gran idea | que era demasiado tarde | que era muy caro || <Al principio me parecía una tontería.>
F ¿Qué ventajas ve Elena? | Se concentra más en clase. ; La gente habla en el recreo. | Los móviles son baratos. ; Tiene menos deberes. || Hun blir mindre distrahert, og folk snakker sammen.
F ¿Para qué usa Pablo el móvil? | para buscar palabras ; para calcular | para hacer fotos a los profesores ; para jugar en el recreo || Ordbok (<diccionario>) og kalkulator.
O tontería | tull, dumhet | tradisjon | straff | lettelse
V ¿Qué quiere Pablo? | Que cada profesor decida. | Que nadie use el móvil. | Que los padres decidan. | Que todos jueguen en clase. || <Cada profesor debe decidir.>
S Pablo dice que ningún alumno juega en clase. | F || Han innrømmer det: <Es verdad que algunos juegan en clase.>
V «Antes dibujaban en el cuaderno.» ¿Qué quiere decir Pablo? | Los alumnos siempre han encontrado formas de distraerse. | Los alumnos de antes dibujaban mucho mejor que los alumnos de ahora. | Los cuadernos deben estar prohibidos. | Dibujar es más divertido. || Poenget er at mobilen ikke er årsaken til at noen ikke følger med.

# La isla que silba
~ la isla = øya · el habitante = innbyggeren · la papa = poteten (Kanariøyene og Latin-Amerika) · el silbo = plystrespråket · el barranco = kløfta
En las islas Canarias, todo el mundo conoce Tenerife y Gran Canaria. Menos turistas llegan a La Gomera, una isla pequeña y verde, con montañas y barrancos muy profundos.

Los barrancos eran un problema: para hablar con un vecino que vivía enfrente, había que caminar horas. Por eso los habitantes inventaron una solución genial, el silbo gomero. No es un código con pocas señales, sino una forma de «silbar» el español: cada palabra se transforma en sonidos altos y bajos. Con viento favorable se oye desde muy lejos.

En el siglo XX casi desapareció. Llegaron las carreteras y los teléfonos, y muchos jóvenes se fueron. Pero en 1999 el silbo entró en las escuelas de la isla como asignatura, y en 2009 la UNESCO lo declaró patrimonio de la humanidad. Hoy los niños de La Gomera aprenden a silbar «ven a comer» en clase.
V ¿Dónde está La Gomera? | en las islas Canarias | en el Caribe | cerca de Mallorca | en Colombia || <En las islas Canarias>, utenfor Afrika.
V ¿Qué es el silbo gomero? | una forma de silbar palabras | un baile | un pájaro | una comida con papas || <Silbar> = plystre.
V ¿Por qué lo inventaron? | porque era difícil caminar hasta los vecinos | porque no sabían hablar | para llamar a los turistas | para la música || Kløftene gjorde avstandene lange.
A Hvilket år ble plystrespråket et fag på skolene på øya? | 1999 || <En 1999 … como asignatura.> I 2009 kom det på UNESCOs liste.
F ¿Por qué casi desapareció? | Muchos jóvenes se fueron. ; Llegaron los teléfonos. | Estaba prohibido por la UNESCO. ; Las montañas desaparecieron. || Veier, telefoner og fraflytting.
S El silbo solo tiene unas pocas señales. | F || <No es un código con pocas señales, sino una forma de «silbar» el español.>
O asignatura | skolefag | signatur | oppgave | lærer
V ¿Qué muestra la historia del silbo? | Una tradición puede volver si se enseña a los jóvenes. | Los teléfonos no funcionan en las islas. | Las lenguas nunca desaparecen. | Los turistas salvaron la tradición con su dinero y sus viajes a la isla. || Den overlevde fordi barna lærer den på skolen.

# La carta equivocada
~ el buzón = postkassa · el sobre = konvolutten · equivocado = feil · mudarse = flytte · la letra = håndskriften
La carta llegó un lunes. El sobre era azul y la letra, antigua. «Para Rosa», ponía, y debajo, nuestra dirección. En mi casa no vive ninguna Rosa.

No soy una persona curiosa. Bueno, sí. La abrí.

«Querida Rosa: Te espero el domingo a las cinco, donde siempre. Si no vienes, lo voy a entender. J.»

Pregunté a la vecina del segundo, que lo sabe todo. «¿Rosa? Vivió aquí antes que vosotros. Se mudó a la costa hace seis años.»

El domingo a las cinco menos diez yo estaba en la plaza, porque en este pueblo «donde siempre» solo puede ser la fuente. Había un señor mayor con un traje gris y una flor en la mano. Miraba el reloj.

Me acerqué con la carta. Entonces oí una voz detrás de mí: «Perdona, creo que eso es mío». Era una mujer de pelo blanco. «Vengo todos los años», dijo, «con carta o sin ella».
V ¿Para quién era la carta? | para Rosa | para la vecina | para el narrador | para J. y su mujer || <Para Rosa.> <El narrador> = fortelleren.
V ¿De qué color era el sobre? | azul | gris | blanco | antiguo || <El sobre era azul.> Dressen var grå.
S El narrador no abrió la carta. | F || <No soy una persona curiosa. Bueno, sí. La abrí.>
V ¿Quién es Rosa? | La mujer que vivió antes en la casa. | La vecina del segundo. | La hermana del narrador. | La madre del señor. || <Vivió aquí antes que vosotros.>
V ¿Dónde es «donde siempre»? | en la fuente de la plaza | en la costa | en la casa del narrador | en el buzón || Fortelleren gjetter riktig: <solo puede ser la fuente>.
R Sett hendelsene i rekkefølge. | Llega un sobre azul. / El narrador habla con la vecina. / Ve a un señor con una flor. / Aparece la mujer de pelo blanco. || Brevet, naboen, torget, Rosa.
V ¿Qué quiere decir la última frase? | Rosa va a la cita cada año, aunque no reciba la carta. | Rosa no quería ir. | Rosa ya no recuerda quién es el señor del traje gris. | Rosa siempre pierde las cartas. || <Con carta o sin ella>: Hun kommer uansett.
S Rosa y el señor se casaron. | N || Det får vi aldri vite. Teksten lar deg tenke deg til resten.

# Un mate con Thiago
~ el mate = en slags te som drikkes gjennom et sugerør · la yerba = de tørkede bladene · la bombilla = metallsugerøret · la ronda = runden · cebar = helle i, servere mate
¿Querés un mate? Si alguien te hace esta pregunta en Buenos Aires, decí que sí. No es solo una bebida, es una invitación a charlar.

El mate viene del pueblo guaraní, que ya lo tomaba mucho antes de la llegada de los españoles. Se pone yerba en un recipiente, se añade agua caliente (¡nunca hirviendo!) y se bebe con una bombilla de metal.

Hay reglas. Una persona ceba y los demás esperan su turno. No muevas la bombilla: es de mala educación. Y cuidado con decir «gracias»: significa que ya no querés más. La primera vez que mi primo de Oslo tomó mate, dijo «gracias» después del primero, por educación, y estuvo toda la tarde mirando cómo tomábamos nosotros.

En casa, mi viejo toma mate amargo y mi vieja, dulce. Están separados desde hace años, pero siempre digo que fue por el azúcar.
V ¿Qué es el mate? | una bebida caliente | un postre | un juego | un baile || En varm drikk av tørkede blader.
V ¿De qué pueblo viene? | del pueblo guaraní | de los españoles | de los aztecas | de los noruegos || <El mate viene del pueblo guaraní.>
S Se bebe con el agua hirviendo. | F || <¡Nunca hirviendo!> = aldri kokende.
V ¿Qué significa «gracias» en una ronda de mate? | que no quieres más | que quieres otro | que está muy rico | que hace calor || Derfor fikk fetteren ikke mer.
F ¿Qué no debes hacer? | mover la bombilla ; decir «gracias» si quieres más | esperar tu turno ; charlar || To regler å huske på.
v Thiago skriver <querés> og <decí>. Hva ville Lucía i Sevilla skrevet? | <quieres> og <di> | <quiere> og <dice> | <queréis> og <decid> | <quiero> og <digo> || Det er <vos>-formene, som brukes i Argentina og flere andre land.
v Hva betyr <mi viejo> og <mi vieja> her? | faren min og moren min | bestefaren min og bestemoren min | en gammel mann og en gammel dame | naboene || I Argentina er det en vanlig og kjærlig måte å snakke om foreldrene på.
V ¿Qué chiste hace Thiago al final? | Dice que sus padres se separaron por el azúcar. | Dice que su primo no sabe español. | Dice que el mate es malo. | Dice que Oslo es muy frío. || En spøk om bitter og søt mate.

# Las palabras viajan
~ la lengua = språket · la mezcla = blandingen · el oro = gullet · la conquista = erobringen
Cuando desayunas un cacao, hablas náhuatl sin saberlo. *Chocolate*, *tomate*, *aguacate* y *chile* son palabras que el español tomó de esta lengua, la de los aztecas. Todavía hoy la hablan más de un millón y medio de personas en México.

*Papa*, *cóndor* y *llama* vienen del quechua, y *huracán*, *hamaca* y *canoa*, de las lenguas del Caribe. Muchas llegaron después a otros idiomas europeos, también al noruego.

El español ya era una mezcla. Casi ochocientos años de presencia árabe en la península dejaron miles de palabras: *azúcar*, *almohada*, *ojalá*. Muchas empiezan por *a-* o *al-*, porque *al* es el artículo árabe.

Las palabras no viajaron siempre en paz. A menudo llegaron con guerras y conquistas. Los que perdieron su tierra, su oro y muchas veces su lengua nos dejaron, sin querer, el nombre de las cosas que comemos cada día.
V ¿De qué lengua viene «tomate»? | del náhuatl | del árabe | del quechua | del noruego || <Chocolate, tomate, aguacate y chile.>
P Koble ordet til språket det kommer fra. | azúcar = árabe / cóndor = quechua / chile = náhuatl / hamaca = lenguas del Caribe || Alt står i de tre første avsnittene.
S El náhuatl ya no existe. | F || Mer enn halvannen million mennesker snakker det i Mexico.
V ¿Por qué empiezan muchas palabras árabes por «al»? | Porque es el artículo árabe. | Porque es la primera letra. | Porque significa «azúcar». | Porque los árabes vivían en Alicante. || <Al es el artículo árabe>, altså «den/det».
F ¿Qué palabras vienen del árabe? | azúcar ; almohada | canoa ; papa ; aguacate || <Azúcar, almohada, ojalá.> <Almohada> = hodepute.
O ojalá | bare det … (et håp) | hodepute | sukker | takk
V ¿Qué quiere decir el último párrafo? | Las palabras también cuentan una historia de violencia. | Las palabras viajan más rápido que la gente. | Comer es más importante que hablar. | Los aztecas escribían libros de cocina. || <Los que perdieron su tierra> er de som ble erobret. Ordene deres lever videre.
S El autor cree que las conquistas fueron pacíficas. | F || <Las palabras no viajaron siempre en paz.>`);
const LORD = spm(`v Du leser <Cogí el paraguas porque llovía>. Du kan ikke <paraguas>. Hva er det mest sannsynlige? | paraply | paragraf | parkbenk | badedrakt || <Llovía> = det regnet. <Para> + <aguas>: noe som stopper vannet.
v <El panadero> er i slekt med <pan>. Hva betyr det? | baker | panne | pantelåner | kylling || <-ero> er ofte en person med et yrke: <panadero, camarero, cocinero>.
v <La frutería, la zapatería, la librería.> Hva har de tre til felles? | De er butikker | De er yrker | De er rom i et hus | De er redskaper || <-ería> er ofte stedet der noe selges. <La librería> er bokhandel, ikke bibliotek.
v <Tuvo mucho éxito> om en sanger. Hva betyr det? | Hun hadde stor suksess | Hun gikk ut mange ganger | Hun var veldig spent | Hun hadde mange utganger || En falsk venn: <éxito> = suksess. Utgang er <salida>.
v <Asistió a clase todos los días.> Hva gjorde hun? | Hun var til stede i timen | Hun hjalp til i timen | Hun forstyrret timen | Hun gikk fra timen || <Asistir a> = være til stede. Å hjelpe er <ayudar>.
v <Estaba embarazada.> Hva var hun? | Gravid | Flau | Forkjølet | Fornøyd || En kjent falsk venn. Flau heter <avergonzada>, og «jeg blir flau» er <me da vergüenza>.
v <El pueblo es tranquilísimo.> Hva gjør endelsen <-ísimo>? | Den gjør ordet sterkere | Den gjør ordet mindre | Den nekter | Den viser fortid || <Tranquilísimo> = kjemperolig. <Carísimo> = kjempedyr.
v <Espera un ratito.> Hva betyr <ratito>, når <rato> er en stund? | en liten stund | en lang stund | en liten rotte | en gammel stund || <-ito/-ita> gjør noe mindre eller koseligere: <perrito, momentito>.
v <Es imposible, injusto e ilegal.> Hva gjør <im-, in-, i-> foran ordene? | Gjør dem til det motsatte | Gjør dem sterkere | Viser flertall | Viser at de er verb || Som på norsk: umulig, urettferdig, ulovlig.
v Ord på <-dad> og <-tad> (<ciudad, universidad, libertad>) har som regel samme kjønn. Hvilket? | hunkjønn | hankjønn | begge deler | det varierer fra land til land || <La ciudad, la verdad, la libertad.> Mange av dem slutter på «-tet» på norsk: <la universidad>, universitet.
v Du leter etter <fuimos> i ordboka. Hvilket ord må du slå opp? | <ir> eller <ser> | <fuir> | <fumar> | <fuego> || Ordboka har infinitiven. <Fuimos> er indefinido av både <ir> og <ser>.
v Du leter etter <se despertó> i ordboka. Hvilket ord må du slå opp? | <despertarse> | <desperto> | <despedirse> | <se> || Infinitiven. <Despertarse> = våkne.`);
ferd({ id: "es10-lese", kap: "Kunne bruke det", navn: "Lese lengre tekster", ikon: "📖", om: "Fortellinger, meninger og fakta, og hva som står mellom linjene.", lang: true,
  forklar: () => [
    { t: "Les i tre runder. Første gang uten ordbok.", f: bokser([["1. Oversikt", "Se på tittelen og ordhjelpen. Hva slags tekst er det? Hvem og hvor?", "bla"], ["2. Spørsmålet", "Les spørsmålet, og finn stedet i teksten.", "gronn"], ["3. Detaljene", "Les den setningen nøye, og se på verbtiden og småordene.", "oransje"]]) },
    { t: "Mange ord kan du gjette. Tre kilder til hjelp:", f: tab([["Hjelp", "Eksempel"], ["ord du kan på norsk eller engelsk", "<decidir, momento, familia>"], ["et ord du kjenner i samme slekt", "<panadería> ← <pan>"], ["setningen rundt", "<Llueve. Coge el paraguas.>"]]) },
    { t: "Pass på **falske venner**. De ligner, men betyr noe annet:", f: tab([["Ordet", "Betyr", "Ikke"], ["<largo>", "lang", "stor (engelsk {en:large})"], ["<éxito>", "suksess", "utgang (engelsk {en:exit})"], ["<asistir a>", "være til stede", "hjelpe"], ["<rato>", "stund", "rotte"]]) },
    { t: "<No se dice> betyr at teksten **ikke sier** det. Er du nesten sikker, men finner det ikke i teksten, er det <No se dice>." },
    { t: "Verbtiden forteller deg hva som er bakgrunn (<llovía>) og hva som skjer (<sonó>). Når du leser en fortelling, kan du følge handlingen bare ved å se etter verbene i indefinido." }
  ],
  oppgave: leseopp(LES, av(LORD)) });

/* ==================== Autentiske tekster: skilt, menyer, tabeller ==================== */
const AUT = tekster(`# Restaurante La Fuente
~ el menú del día = dagens meny · a elegir = velg mellom · incluido = inkludert · los garbanzos = kikertene
**Menú del día · 13,50 €** (de lunes a viernes, de 13:00 a 16:00)

**Primero (a elegir):** sopa de verduras · ensalada mixta · garbanzos con espinacas
**Segundo (a elegir):** pollo asado con patatas · merluza a la plancha · tortilla de patatas
**Postre:** fruta, flan o yogur

Pan y agua incluidos. Otras bebidas no incluidas. Terraza: +10 %.
V ¿Cuánto cuesta el menú? | 13,50 € | 10 € | 16 € | 13 € || Prisen står øverst.
V ¿Qué días hay menú del día? | de lunes a viernes | todos los días | el fin de semana | solo los lunes || <De lunes a viernes.>
F ¿Qué está incluido en el precio? | el pan ; el agua ; el postre | el refresco ; el café || <Otras bebidas no incluidas.>
V Eres vegetariano. ¿Qué puedes comer de segundo? | la tortilla de patatas | la merluza | el pollo asado | los garbanzos || <La merluza> er en fisk (lysing). <Garbanzos> er en forrett her.
S Puedes comer el menú a las cinco de la tarde. | F || Bare til klokka fire.
V ¿Dónde es más caro comer? | en la terraza | en el comedor | en la barra | cuesta igual en todas partes || <Terraza: +10 %.>

# Salidas – Estación Central
~ AV = <alta velocidad>, høyhastighetstog · R = <regional>, regiontog · el estado = her: statusen · el destino = bestemmelsesstedet · la vía = sporet · puntual = i rute
+ Hora ; Destino ; Tren ; Vía ; Estado
+ 10:00 ; Sevilla ; AV 2100 ; 5 ; puntual
+ 10:15 ; Toledo ; R 8102 ; 11 ; puntual
+ 10:30 ; Barcelona ; AV 3103 ; 3 ; retraso 20 min
+ 10:45 ; Málaga ; AV 2112 ; 7 ; cancelado
+ 11:00 ; Valencia ; AV 5110 ; 2 ; cambio de vía: 4
Mantenga sus maletas cerca de usted. El acceso al andén cierra dos minutos antes de la salida.
V ¿Adónde va el tren de las 10:15? | a Toledo | a Sevilla | a Málaga | a Valencia || Se på raden 10:15.
V ¿De qué vía sale ahora el tren a Valencia? | de la 4 | de la 2 | de la 11 | de la 7 || <Cambio de vía: 4>. Det gamle sporet var 2.
T Når går toget til Barcelona nå? Skriv med tall. | 10:50 / 10.50 / a las 10:50 || 10.30 + 20 minutter forsinkelse.
S El tren a Málaga sale a las 10:45. | F || <Cancelado> = innstilt.
V Son las 9:59 y estás en la entrada del andén del tren a Sevilla. ¿Qué pasa? | Ya no puedes pasar. | Tienes diez minutos más. | El tren tiene mucho retraso. | Tienes que ir a la vía 3. || Adgangen stenger to minutter før avgang, altså 9.58.
V ¿Qué hay que hacer con las maletas? | tenerlas cerca | dejarlas en la vía | enviarlas | pesarlas || <Mantenga sus maletas cerca de usted.>

# Se busca compañero de piso
~ el piso = leiligheten · el alquiler = husleia · los gastos = utgiftene (strøm, vann, nett) · fumador = røyker
Somos dos chicas y un chico de entre 20 y 24 años y buscamos a una persona para una habitación libre en el centro de Granada.

**La habitación:** 11 m², con cama, mesa y armario. Tiene mucha luz y da a un patio tranquilo.
**El piso:** cocina grande, dos baños, salón con balcón. Tercer piso **sin ascensor**.
**Precio:** 290 € al mes, gastos incluidos.

Buscamos a alguien limpio, tranquilo entre semana y no fumador. Tenemos una gata, Lola, que se cree la dueña del piso. Libre desde el 1 de septiembre.

Escribe a Irene por mensaje. No llames, por favor: trabajo de noche y duermo de día.
V ¿Cuántas personas viven ahora en el piso? | tres | cuatro | dos | una || To jenter og en gutt.
V ¿Cuánto hay que pagar por la luz y el agua? | Nada más: está en el precio. | 290 € más cada tres meses | 11 € al mes | Depende del mes. || <Gastos incluidos.>
F ¿Qué hay en la habitación? | una cama ; un armario | un baño ; un balcón || Balkongen er i stua.
V ¿Para quién es un problema este piso? | para alguien con alergia a los gatos | para alguien que no fuma en casa | para alguien que estudia y trabaja | para alguien limpio || Katten Lola bor der. <La alergia> = allergi.
V ¿Por qué no debes llamar a Irene? | Porque duerme de día. | Porque no tiene móvil. | Porque no habla español. | Porque está de vacaciones. || <Trabajo de noche y duermo de día.>
S Para llegar a la habitación hay que subir escaleras. | V || Tredje etasje <sin ascensor>, uten heis.
V «Se cree la dueña del piso.» ¿Qué quiere decir de la gata? | Se comporta como la jefa. | Paga el alquiler todos los meses. | Es muy tímida. | Tiene un piso propio. || En spøk: Katten oppfører seg som om hun eier leiligheten.

# Museo de Arte Moderno
~ la entrada = billetten, inngangen · gratuito = gratis · menor = yngre person · la consigna = oppbevaring · el flash = blitsen
**Horario:** de martes a sábado, 10:00–20:00. Domingos y festivos, 10:00–15:00. Lunes cerrado.
**Entradas:** general 8 € · estudiantes 4 € · menores de 12 años, gratis
**Entrada gratuita** para todos: miércoles a partir de las 17:00

**Normas**
Prohibido comer y beber en las salas.
Se permiten fotos sin flash.
Deje las mochilas grandes en la consigna.
No tocar las obras. (Sí, también las que parecen sillas.)
V ¿Qué día está cerrado el museo? | el lunes | el domingo | el martes | el miércoles || <Lunes cerrado.>
A Amina er 15 år og elev. Hva betaler hun en torsdag? | 4 | € || <Estudiantes 4 €.>
S Se pueden hacer fotos con flash. | F || <Fotos sin flash>, uten blits.
V ¿Cuándo puede entrar gratis una persona de cuarenta años? | el miércoles a las seis de la tarde | el miércoles a las doce | el domingo por la mañana | nunca || <Miércoles a partir de las 17:00.>
V ¿Qué haces con una mochila grande? | La dejo en la consigna. | La llevo siempre en la mano. | La dejo en la calle. | La abro en la sala. || <Deje las mochilas grandes en la consigna.>
V ¿Por qué hay una frase entre paréntesis? | Porque algunas obras de arte parecen muebles. | Porque en el museo no hay sillas para nadie. | Porque el museo vende sillas. | Porque está prohibido sentarse en el parque. || En vennlig spøk om moderne kunst.

# El tiempo para mañana
~ el cielo = himmelen · la costa = kysten · la máxima / la mínima = høyeste / laveste temperatur
+ Zona ; Cielo ; Mín. ; Máx.
+ Galicia ; lluvia ; 9° ; 14°
+ Madrid ; nubes por la mañana, sol por la tarde ; 6° ; 19°
+ Andalucía ; sol ; 12° ; 26°
+ Pirineos ; nieve desde 1500 m ; −3° ; 5°
+ Islas Baleares ; viento fuerte ; 13° ; 18°
Aviso amarillo por viento en la costa de Mallorca y Menorca. No se recomienda salir al mar en barcos pequeños.
V ¿Dónde hace más calor? | en Andalucía | en Madrid | en Galicia | en las Islas Baleares || 26 grader.
V ¿Dónde necesitas un paraguas? | en Galicia | en Andalucía | en Madrid | en Baleares || <Lluvia> = regn.
V ¿Qué tiempo hace en Madrid por la tarde? | Hace sol. | Llueve. | Nieva. | Está nublado. || <Nubes por la mañana, sol por la tarde.>
S Mañana es un buen día para salir en un barco pequeño en Mallorca. | F || Det er gult varsel for vind.
V Quieres esquiar. ¿Adónde vas? | a los Pirineos | a Andalucía | a Menorca | a Madrid || Der snør det fra 1500 meter.
A Hvor mange grader er det mellom den laveste og den høyeste temperaturen i Madrid? | 13 | grader || Fra 6 til 19.

# Taller de cocina mexicana
~ el taller = kurset · la inscripción = påmeldingen · la plaza = plassen · el delantal = forkleet
**¿Te gustan los tacos? ¡Aprende a hacerlos tú!**

Taller para jóvenes de 13 a 18 años. No necesitas experiencia.

**Cuándo:** los cuatro sábados de marzo, de 11:00 a 13:30
**Dónde:** Centro Cultural Miraflores, calle del Pozo, 14
**Precio:** 40 € el curso completo, ingredientes incluidos
**Qué traer:** un delantal y mucha hambre

Solo 12 plazas. Inscripción por correo electrónico antes del 20 de febrero. Escríbenos si tienes alguna alergia.
V ¿Para quién es el taller? | para jóvenes de 13 a 18 años | para cocineros con experiencia | para niños pequeños | para personas mayores de 18 años || <Para jóvenes de 13 a 18 años.>
A Hvor mange ganger skal man møte opp? | 4 | ganger || <Los cuatro sábados de marzo.>
V ¿Qué tienes que llevar? | un delantal | los ingredientes | 12 platos | un diccionario || Ingrediensene er med i prisen.
S Tienes que saber cocinar. | F || <No necesitas experiencia.>
V Hoy es 1 de marzo y no te has inscrito. ¿Qué pasa? | Es demasiado tarde. | Todavía tienes una semana. | Puedes llamar por teléfono. | El curso es gratis. || Fristen var 20. februar.
V ¿Por qué tienes que escribir si tienes alergia? | Porque se trabaja con comida. | Porque el centro cultural está lejos. | Porque hay un gato. | Porque hace calor en marzo. || De må vite hva de ikke kan bruke.
V Hva koster én kursdag i gjennomsnitt? | 10 € | 40 € | 4 € | 20 € || 40 € delt på fire lørdager.

# Bici Ciudad: cómo funciona
~ desbloquear = låse opp · el casco = hjelmen · la multa = boten · la estación = her: sykkelstativet · devolver = levere tilbake
1. Descarga la aplicación y crea un usuario.
2. Escanea el código de la bici para desbloquearla.
3. ¡Pedalea! Los primeros 30 minutos son gratis. Después pagas 0,50 € cada media hora.
4. Devuelve la bici en cualquier estación. Espera a ver la luz verde.

**Importante**
Edad mínima: 14 años. Usa casco. Está prohibido ir por la acera: puedes recibir una multa. No lleves a otra persona en la bici.
Si la bici está rota, gira el sillín hacia atrás y escoge otra.
R Hva gjør du? Sett i rekkefølge. | Descargar la aplicación. / Escanear el código. / Pedalear. / Devolver la bici. / Esperar la luz verde. || Punktene 1 til 4.
V ¿Cuánto pagas si usas la bici 20 minutos? | nada | 0,50 € | 1 € | 20 € || De første 30 minuttene er gratis.
V ¿Dónde puedes devolver la bici? | en cualquier estación | solo en la estación donde la cogiste | en una tienda | en la acera || <Cualquier> = hvilken som helst.
S Un chico de trece años puede usar el servicio. | F || <Edad mínima: 14 años.>
O la acera | fortauet | sykkelveien | veikanten | parken
V ¿Qué significa un sillín girado hacia atrás? | que la bici no funciona | que la bici es gratis | que la bici es solo para niños | que la bici está ocupada || Så ser neste person at sykkelen er ødelagt.
V Usas la bici una hora y media. ¿Cuánto pagas? | 1 € | 1,50 € | 0,50 € | 0 € || Den første halvtimen er gratis, og så er det to halvtimer à 0,50 €.

# Mensaje del instituto
~ la excursión = turen · la autorización = tillatelsen · firmado = underskrevet · el bocadillo = baguette med pålegg · la suela = sålen
**A las familias de 4.º de la ESO**

El próximo viernes, 17 de octubre, los alumnos van a hacer una excursión a la sierra. Vamos a salir del instituto a las 8:15 y a volver sobre las 17:30.

Los alumnos deben traer: agua (al menos un litro), un bocadillo, una chaqueta y calzado cómodo con buena suela. Los que lleguen con chanclas se quedarán en el instituto haciendo ejercicios de Matemáticas.

Necesitamos la autorización firmada antes del miércoles. Si su hijo o hija toma alguna medicina, escríbannos.

Un saludo cordial,
Rosa Medina, tutora
V ¿A quién escribe Rosa? | a las familias | a los profesores | a los médicos | a los alumnos de primaria || <A las familias de 4.º de la ESO.> Det svarer til 10. trinn.
V ¿Qué día es la excursión? | el viernes | el miércoles | el jueves | el sábado || <El próximo viernes.>
F ¿Qué tienen que traer los alumnos? | agua ; una chaqueta ; comida | dinero ; un diccionario || Vann, jakke, baguette og gode sko.
S Van a volver antes de las tres de la tarde. | F || Omtrent klokka 17.30.
O chanclas | flippfloppsandaler | fjellsko | dårlig unnskyldning | shorts
V ¿Qué tienen que hacer las familias antes del miércoles? | firmar un papel | comprar bocadillos | ir a una reunión | llamar al médico || <La autorización firmada.>
V ¿Qué forma usa Rosa con las familias? ¿En qué palabras se ve? | ustedes: «su hijo», «escríbannos» | tú: «tu hijo», «escríbenos» | vosotros: «vuestro hijo» | no se puede saber || <Su> og <escriban> hører til <ustedes>, den høflige formen når man skriver til flere.`);
const SKI = L(`Cerrado por vacaciones | Stengt på grunn av ferie | Åpent i ferien | Ferie for salgs | Lukk etter deg
Empujar | Skyv | Trekk | Ring på | Bank på
Tirar | Trekk | Kast | Skyv | Skyt
Salida de emergencia | Nødutgang | Ambulanseinngang | Avgangstider | Utsalg
Prohibido aparcar | Parkering forbudt | Parkering for beboere | Gratis parkering | Ingen inngang
Se alquila | Til leie | Til salgs | Opptatt | Gratis
Se vende | Til salgs | Til leie | Solgt ut | Vind
No funciona | I ustand | Ikke røyk | Ikke bruk vann | Ingen adgang
Rebajas | Salg | Reparasjoner | Reiser | Nyheter
Cuidado con el perro | Se opp for hunden | Hunder velkommen | Hundepass | Ta vare på hunden din
Agua no potable | Vannet kan ikke drikkes | Gratis drikkevann | Vannet er kaldt | Bading forbudt
Abierto las 24 horas | Døgnåpent | Åpent til 24 | Stengt i 24 timer | Åpner om et døgn
Caja | Kasse | Boks | Kafé | Hus
Aseos | Toaletter | Heiser | Ansatte | Sitteplasser
Piso mojado | Vått gulv | Ledig leilighet | Nymalt vegg | Myk seng
Solo personal autorizado | Bare for ansatte med tillatelse | Bare for personer over 18 | Bare personlig oppmøte | Alle er velkomne
Recién pintado | Nymalt | Nyåpnet | Tegnekurs | Ferske brød
Mantenga la distancia | Hold avstand | Hold døra lukket | Lang avstand | Ha det hyggelig`).map(x => del(x));
const skilt = t => `<div class="fig" style="display:inline-block;margin:6px auto;padding:14px 26px;border:3px solid var(--ink);border-radius:8px;background:var(--felt);font-weight:800;font-size:21px;letter-spacing:.03em;text-align:center">{es:${t.toUpperCase()}}</div>`.replace(/\{es:([^{}]+)\}/, (m, a) => T(m));
const skiltO = (r, n) => { const [s, ...o] = r.av(vindu(SKI, n)); return V("Du ser dette skiltet. Hva betyr det?", o[0], o.slice(1), `<${s}> = ${o[0].toLowerCase()}.`, { fig: skilt(s), hint: "Tenk på hvor du ville sett skiltet, og se etter et ord du kjenner igjen." }); };
lesing({ id: "es10-autentisk", kap: "Kunne bruke det", navn: "Skilt, menyer og tabeller", ikon: "STOP", om: "Tekster slik du møter dem på reise: rutetabeller, annonser, regler og beskjeder.",
  forklar: () => [
    { t: "Ekte tekster er ikke skrevet for elever. Du skal ikke forstå alt, bare **finne det du trenger**. Se på overskrifter, tall, klokkeslett og uthevede ord først." },
    { t: "På skilt er verbet ofte i infinitiv, eller helt borte:", f: tab([["Skilt", "Betyr"], ["<Empujar / Tirar>", "Skyv / Trekk"], ["<Prohibido + infinitivo>", "Forbudt å …"], ["<Se vende / Se alquila>", "Til salgs / Til leie"], ["<Cerrado por vacaciones>", "Feriestengt"]]) },
    { t: "Åpningstider og datoer:", f: tab([["Spansk", "Norsk"], ["<de lunes a viernes>", "mandag til fredag"], ["<festivos>", "helligdager"], ["<a partir de las 17:00>", "fra klokka 17"], ["<antes del 20 de febrero>", "før 20. februar"], ["<hasta agotar plazas>", "til det er fullt"]]) },
    { t: "En <menú del día> er et fast måltid til fast pris, vanlig i Spania midt på dagen på hverdager. Du velger én <primero>, én <segundo> og en dessert." },
    { t: "Priser og tider skrives som på norsk, med komma: <13,50 €>. I Mexico og Mellom-Amerika brukes punktum som desimaltegn: <13.50>." }
  ] }, AUT, [skiltO]);

/* ==================== E-post og meldinger ==================== */
const RML = {
  tu: "Til en venn: <tú>-formene, <tu, te>, og en uformell hilsen som <Hola> og <Un abrazo>.", us: "Til en du ikke kjenner: <usted>-formene, <su, le>, og <Estimado/a …> og <Un saludo cordial>.",
  hil: "<Estimado> til en mann, <Estimada> til en kvinne, <Estimados señores> når du ikke vet hvem som leser.", kol: "Etter hilsenen kommer kolon på spansk, ikke komma: <Hola, Ana:>",
  sal: "<Un saludo> passer nesten alltid. <Besos> og <Un abrazo> er til venner og familie.", grac: "Takk på forhånd heter <Gracias de antemano>.", resp: "<Espero su respuesta> = jeg venter på svar (høflig). <Espero tu respuesta> til en venn."
};
const MLB = bank(`Hola, Mateo: ¿Qué tal [estás|está|estáis]? | Hei, Mateo! Hvordan har du det? | tu |
Estimado señor López: Le [escribo|escribes|escribir] para pedir información. | Kjære herr López. Jeg skriver til Dem for å be om informasjon. | us |
[Estimada|Estimado|Querido] señora Ruiz: … | Kjære fru Ruiz. … | hil |
Un [abrazo|cordial|beso cordial], Lucía | Klem fra Lucía | sal |
Gracias de [antemano|mano|antes]. | Takk på forhånd. | grac |
¿[Me puede|Me puedes|Puedes me] decir el precio, señor? | Kan De si meg prisen? (høflig) | us |
Espero [su|tu|vuestra] respuesta. Un saludo cordial, … | Jeg venter på svar fra Dem. Vennlig hilsen … | resp |
Oye, ¿[te|le|se] vienes al cine? | Du, blir du med på kino? (til en venn) | tu |
[Estimados señores|Hola, tíos|Queridos amigos]: Les escribo porque quiero trabajar en su hotel. | Til rette vedkommende. Jeg skriver fordi jeg vil arbeide på hotellet Deres. | hil |
¿[Tiene|Tienes|Tenéis] usted habitaciones libres en julio? | Har De ledige rom i juli? | us |
Dale un beso a [tu|su|le] madre, Andrés. | Hils moren din med et kyss, Andrés. | tu |
Quisiera [preguntarle|preguntarte|preguntarla a] si el hotel tiene piscina, señor. | Jeg vil gjerne spørre Dem om hotellet har basseng. | us |`, RML, "Hvem får beskjeden: en venn (<tú>) eller en du ikke kjenner (<usted>)?");
const MLG = GR(gruppebank(`til en venn | ¡Hola, guapa! ; ¿Qué tal? ; Un abrazo ; ¿Te apuntas? ; Besos ; Escríbeme pronto. ; ¡Nos vemos! || Uformelt, med <tú>.
til en ukjent | Estimado señor: ; Un saludo cordial ; Le escribo para… ; Quisiera saber si… ; Espero su respuesta. ; Atentamente ; ¿Podría decirme…? || Høflig, med <usted>. <Atentamente> = med vennlig hilsen (formelt).`), { sorter: "Hvor hører uttrykket hjemme? Sorter.", hvilke: "Hva kan stå i en melding **#**?" }, "Se etter <te/le> og <tu/su>.");
const MLS = spm(`R Sett e-posten til en venn i rekkefølge. | Hola, Andrés: / ¿Qué tal todo? Yo estoy muy bien. / Te escribo porque voy a ir a Bogotá en julio. / ¿Tienes tiempo para vernos? / Un abrazo, / Jonas || Hilsen, spørsmål om hvordan det går, grunnen, spørsmålet, avslutning, navn.
R Sett den formelle e-posten i rekkefølge. | Estimados señores: / Me llamo Amina y soy de Noruega. / Quisiera reservar una habitación para dos noches. / ¿Podrían decirme el precio? / Gracias de antemano. / Un saludo cordial, / Amina || Hilsen, hvem du er, hva du vil, spørsmålet, takk, avslutning, navn.
V Quieres pedir información a un hotel. ¿Cómo empiezas? | Estimados señores: | ¡Hola, guapos! | Queridos abuelos: | Oye, tío: || Nøytralt og høflig.
V Escribes a tu amiga Camila. ¿Cómo terminas? | Un abrazo, | Atentamente, | Le saluda, | Estimada Camila, || <Un abrazo> er en klem.
v Hva bør stå i emnefeltet når du vil bestille et rom? | <Reserva de una habitación, 3–5 de julio> | <Hola> | <¡¡¡Importante!!!> | <De Jonas> || Mottakeren skal skjønne saken før hen åpner e-posten.
v Skriver du komma eller kolon etter hilsenen på spansk? | Kolon: <Hola, Ana:> | Komma: <Hola, Ana,> | Utropstegn: <Hola Ana!> | Ingenting || I e-poster ser du komma også, men kolon er regelen. Og det er komma mellom <Hola> og navnet.
v En venn skriver: <¿Kdms a las 5? tqm>. Hva betyr <tqm>? | <te quiero mucho>, glad i deg | <todo queda mal>, alt går galt | <tengo que marcharme>, jeg må gå | <tú qué miras>, hva ser du på || Slike forkortelser hører bare hjemme i meldinger til venner.
s I Spania er det alltid uhøflig å si <tú> til en voksen. | F || I Spania sier mange <tú> til hverandre, også til voksne. I et formelt brev er <usted> likevel det tryggeste.
s I Colombia kan <usted> brukes også mellom venner og i familien. | V || Slik er det blant annet i Bogotá. Høflighet er ikke likt overalt.
M Meldingen er til en ukjent hotelleier. Trykk på setningen som ikke passer. | Le escribo para hacer una reserva. / Somos cuatro personas. / ¿Me dices el precio, porfa? / Gracias de antemano. | 2 || <Me dices> er <tú>, og <porfa> er slang for <por favor>. Bedre: <¿Podría decirme el precio?>
M Meldingen er til bestevennen din. Trykk på setningen som ikke passer. | ¡Hola, Diego! / ¿Vienes esta tarde? / Quedo a la espera de su respuesta. / Un abrazo. | 2 || Den setningen er svært formell.
G Fyll ut e-posten til hotellet. | [Estimados|Queridos|Hola] señores: Me [gustaría|gusto|gustó] reservar una habitación [para|por|de] dos personas. ¿[Podrían|Puedes|Puedo] decirme el precio? || Høflig hele veien.
G Fyll ut meldingen til Lucía. | ¡Hola, Lucía! ¿Qué [tal|cómo|qué] el partido? ¿[Ganasteis|Ganar|Ganaron usted]? [Llámame|Llámeme|Me llame] cuando tengas tiempo. Un [abrazo|saludo cordial|estimado]. || Uformelt, med <tú> til Lucía og <vosotros> om laget.`);
const MLT = tekster(`# De: Camila · Asunto: ¡Vienes!
~ el terminal = busstasjonen · el abrigo = kåpen, varm jakke · contar = fortelle
¡Hola, Amina!

¿Cómo vas? ¡Estoy feliz! Mi mamá dice que puedes dormir en mi cuarto. Andrés te va a dejar su bici, pero no se lo digas todavía, porque él no lo sabe.

Trae ropa para el frío. La gente piensa que en Colombia siempre hace calor, pero Bogotá está a 2600 metros. Por la noche hace unos ocho grados.

¿A qué hora llega tu bus? Te esperamos en el terminal. Cuéntame también si comes de todo.

Un abrazo grande,
Camila
S Amina va a dormir en el cuarto de Camila. | V || <Puedes dormir en mi cuarto.>
V ¿Qué no sabe Andrés? | que Amina va a usar su bici | que Amina viene | que hace frío | que hay un terminal || En liten spøk: Han har ikke fått vite det ennå.
V ¿Por qué necesita Amina ropa de abrigo? | Porque Bogotá está muy alta. | Porque nieva mucho. | Porque llueve dentro de casa. | Porque es la moda. || Byen ligger 2600 meter over havet.
F ¿Qué tiene que contestar Amina? | a qué hora llega ; si come de todo | cuántos años tiene ; dónde vive || Camila stiller to spørsmål mot slutten.
V ¿Qué frase es la mejor respuesta? | Llego a las seis y como de todo, menos pescado. | Estimada señora: No me gusta su ciudad. | Vale. | Bogotá es la capital de Colombia. || Den svarer på begge spørsmålene.

# De: Hotel Miramar · Asunto: Su reserva
~ confirmar = bekrefte · la planta = etasjen · anular = avbestille · el cargo = gebyret
Estimado señor Hansen:

Muchas gracias por su mensaje. Le confirmamos la reserva de una habitación doble del 3 al 6 de julio (tres noches), con desayuno. El precio total es de 270 euros.

La habitación está en la segunda planta y tiene vistas al mar. Lamentablemente, la piscina está cerrada por obras hasta el 10 de julio.

Puede anular la reserva sin cargo hasta 48 horas antes de su llegada. Le rogamos que nos comunique su hora aproximada de llegada.

Atentamente,
Pilar Ortega, Recepción
V ¿Cuántas noches se queda el señor Hansen? | tres | seis | dos | cuatro || Fra 3. til 6. juli.
A Hva koster én natt? | 90 | euro || 270 delt på tre netter.
S El señor Hansen va a poder bañarse en la piscina del hotel. | F || Den er stengt til 10. juli, og han reiser den 6.
V Quiere anular la reserva el 30 de junio. ¿Cuánto paga? | nada | 270 euros | 48 euros | una noche || <Sin cargo hasta 48 horas antes.>
V ¿Qué le pide el hotel? | que diga a qué hora llega | que pague hoy | que traiga toallas | que llame a Pilar || <Le rogamos que nos comunique …> = vi ber Dem opplyse om …
V ¿Qué palabra introduce la mala noticia? | Lamentablemente | Atentamente | Estimado | aproximada || <Lamentablemente> = dessverre.`);
ferd({ id: "es10-melding", kap: "Kunne bruke det", navn: "E-post og meldinger", ikon: "@", om: "Skrive til en venn eller til et hotell, og velge riktig tone.", unike: 20,
  forklar: () => [
    { t: "Spør først: **Hvem leser dette?** Det avgjør om du skriver <tú> eller <usted>, og hvordan du hilser.", f: tab([["", "Til en venn", "Til en ukjent"], ["Start", "<Hola, Ana:>", "<Estimada señora Ruiz:>"], ["Form", "<¿Puedes …?>", "<¿Podría …?>"], ["Slutt", "<Un abrazo,>", "<Un saludo cordial,>"]]) },
    { t: "En formell e-post har faste deler:", f: bokser([["Hilsen", "<Estimados señores:>", "bla"], ["Hvem er du?", "<Me llamo Jonas y soy de Noruega.>", "gronn"], ["Hva vil du?", "<Quisiera reservar una habitación.>", "oransje"], ["Spørsmålet", "<¿Podrían decirme el precio?>", "oransje"], ["Avslutning", "<Gracias de antemano. Un saludo cordial,>", "bla"]]) },
    { t: "På spansk er det **kolon** etter hilsenen, og komma mellom <Hola> og navnet: <Hola, Mateo:>" },
    { t: "Bland aldri <tú> og <usted> i samme melding.", f: feilrett([["Estimado señor: ¿Me puedes decir el precio?", "Estimado señor: ¿Me puede decir el precio?"]]) },
    { t: "I Latin-Amerika er <ustedes> flertall for alle. Skriver du til Mateo og familien hans, skriver du <¿Cómo están?>, ikke <¿Cómo estáis?>" }
  ],
  oppgave: grader([[MLG.sorter(2, 3), B.fyll(MLB), forst(MLS, 0, 8)], [MLG.sorter(2, 3), B.fyll(MLB), MLG.hvilke, av(MLS)], [B.fyll(MLB), MLG.hvilke, av(MLS), B.velg(MLB)], [B.fylle(MLB), av(MLS), B.rett(MLB), B.flere(MLB)], [B.fylle(MLB, 3), av(MLS), B.rett(MLB), B.flere(MLB)]].map(g => [...g, medArk(MLT)])) });

/* ==================== Skrive egne tekster ==================== */
const FRI = fri(`Presenter deg selv for en skoleklasse i Spania. | 40 | Navn, alder og sted ; Familie eller venner ; Noe jeg liker, og hvorfor ; Ett spørsmål til klassen | ¡Hola a todos! Me llamo Jonas, tengo quince años y vivo en Oslo, la capital de Noruega. Vivo con mi madre y mi hermana pequeña. En mi tiempo libre toco el bajo en un grupo. Me encanta, porque puedo tocar con mis amigos. No me gusta nada levantarme temprano. ¿Qué hacéis vosotros después de clase?
Skriv om en vanlig dag. | 45 | Minst fire tidspunkter ; Refleksive verb (me levanto …) ; Primero, después, luego ; Noe jeg gjør sammen med andre | Normalmente me levanto a las siete menos cuarto. Primero me ducho y después desayuno pan con queso. Las clases empiezan a las ocho y media. Como en el instituto a las once y media, muy temprano para los españoles. Por la tarde entreno con mi equipo y luego hago los deberes. Me acuesto a las diez y media.
Skriv om stedet der du bor. | 45 | Hvor det ligger ; Hva som finnes der (hay …) ; Hva jeg liker, og hva jeg savner ; Minst ett bindeord | Vivo en un pueblo pequeño cerca del mar. Hay una escuela, dos tiendas y un campo de fútbol. En verano vienen muchos turistas, pero en invierno todo está muy tranquilo. Me gusta porque conozco a todo el mundo. Sin embargo, no hay cine, y el autobús solo pasa una vez cada hora.
Skriv om hva du gjorde i ferien. | 50 | Hvor og når ; Minst fem verb i indefinido ; Hvordan været eller stedet var (imperfecto) ; Hva jeg syntes | El verano pasado fui a Bergen con mi padre. Viajamos en tren y pasamos cuatro días en casa de mi tía. Llovió todos los días, claro. Visitamos un acuario, comimos sopa de pescado y subimos a una montaña. Arriba había mucha niebla y no se veía nada. A pesar de todo, lo pasé muy bien.
Skriv om noe som gikk galt. | 55 | Når og hvor ; Bakgrunnen i imperfecto ; Hendelsene i indefinido ; De repente og al final | Era lunes y yo tenía un examen de Matemáticas. Iba en el autobús y escuchaba música tranquilamente. De repente miré por la ventana y no reconocí la calle. ¡Era el autobús equivocado! Bajé, corrí veinte minutos y llegué al instituto completamente rojo. Al final el profesor me dijo que el examen era el martes.
Skriv om barndommen din. | 50 | Cuando era pequeño/a … ; Minst fem verb i imperfecto ; Noe som er annerledes nå ; Minst ett minne | Cuando era pequeña, vivíamos en un piso con un patio grande. Todas las tardes jugaba allí con los hijos de los vecinos. Yo siempre quería ser la capitana. Tenía un oso de peluche que se llamaba Paco y dormía con él. Ahora vivimos en una casa, y Paco está en una caja, pero todavía sé dónde.
Skriv hva du mener om mobil på skolen. | 55 | Hva jeg mener (creo que …) ; To grunner ; Et motargument (sin embargo, aunque) ; En konklusjon | En mi opinión, no debemos usar el móvil en clase. En primer lugar, es difícil concentrarse cuando recibes mensajes. Además, hablamos más si no tenemos una pantalla delante. Sin embargo, a veces el móvil es muy útil, por ejemplo para buscar una palabra que no conoces. En resumen, creo que el profesor debe decidir cuándo podemos usarlo.
Skriv om en person du beundrer. | 50 | Hvem, og hvordan jeg kjenner til personen ; Litt om livet (fortid) ; Personlighet (ser + adjektiv) ; Hvorfor jeg beundrer personen | Admiro mucho a mi bisabuela. Nació en 1934 en una isla del norte de Noruega. De joven trabajaba en una fábrica de pescado, y más tarde abrió su propia tienda. Tuvo cinco hijos. Es una mujer fuerte, sincera y muy graciosa. La admiro porque siempre dice lo que piensa, incluso cuando nadie se lo pregunta.
Skriv om planene og drømmene dine. | 50 | Hva jeg skal gjøre (voy a …) ; Hva jeg kunne tenke meg (me gustaría …) ; Hvorfor ; Noe jeg er usikker på | El año que viene voy a empezar el bachillerato. Todavía no sé qué quiero ser, pero me interesan las ciencias. Me gustaría estudiar en el extranjero, quizás en Valencia, porque quiero hablar mejor español. También sueño con hacer un viaje en tren por toda Europa. Primero tengo que ahorrar dinero, y eso es lo más difícil.
Skriv en omtale av en film, bok eller serie. | 50 | Tittel og type ; Hva den handler om, uten å røpe slutten ; Hva jeg likte og ikke likte ; Hvem jeg vil anbefale den til | He leído una novela de misterio sobre una chica que encuentra un mapa en la biblioteca. La historia tiene lugar en Argentina en los años cincuenta. Me gustó porque los personajes parecen reales y hablan de forma natural. El principio es un poco lento, pero después no puedes parar. La recomiendo a todos los que tienen paciencia.
Fortsett historien: <Aquella noche alguien llamó a la puerta…> | 60 | Hvem og hvorfor ; Bakgrunn i imperfecto, hendelser i indefinido ; En replikk eller to ; En slutt | Aquella noche alguien llamó a la puerta. Eran las once y estaba solo en casa. Miré por la ventana, pero no vi a nadie. Abrí despacio. En el suelo había una caja con un papel: «Es tuyo». Dentro había algo que se movía. «¡Miau!», dijo la caja. Al día siguiente mi madre preguntó: «¿Y este gato?». «No sé», contesté, «creo que ahora vive aquí».
Skriv et leserinnlegg om noe som bør bli bedre der du bor. | 60 | Problemet ; Hvem det gjelder ; Et forslag (podemos …, hay que …) ; En høflig avslutning | Vivo en un barrio donde no hay ningún lugar para los jóvenes. Por la tarde la biblioteca está cerrada y en invierno hace demasiado frío para estar en la calle. Por eso muchos nos quedamos en casa delante de una pantalla. Creo que hay una solución fácil: abrir la biblioteca hasta las ocho. Los jóvenes podemos ayudar. Solo necesitamos una llave y un poco de confianza.`);
const SKT = spm(`R Bygg avsnittet. | Creo que las bicicletas son el mejor transporte para la ciudad. / En primer lugar, no contaminan. / Además, son baratas y haces ejercicio. / Es verdad que en invierno es más difícil. / Sin embargo, con buena ropa se puede ir en bici todo el año. || Mening, to grunner, motargument, svar på motargumentet.
R Bygg fortellingen. | El sábado mi primo y yo queríamos hacer una tarta. / Teníamos harina, huevos y chocolate. / Mi primo puso sal en lugar de azúcar. / La probamos y casi lloramos. / Al final pedimos una pizza. || Plan, bakgrunn, feilen, resultatet, løsningen. <En lugar de> = i stedet for.
v Hva er lurest når du skriver på spansk? | Skrive enkle setninger du kan, og bygge dem ut med bindeord | Skrive på norsk først og oversette alt | Bruke så lange ord som mulig | La være å bruke fortid || Oversetter du en komplisert norsk setning, får du fort bruk for grammatikk du ikke har lært.
v Du er ferdig med en tekst. Hva ser du etter først? | Verbene: rett person og rett tid | Om den er lang nok | Om skriften er pen | Om du har brukt nok utropstegn || Så kjønn og tall (<la casa blanca>), aksenter, og til slutt <¿> og <¡>.
F Hvilke setninger binder teksten bedre sammen? | Además, es gratis. ; Por eso no fui. ; Al día siguiente volvimos. | Es gratis. ; No fui. ; Volvimos. || <Además, por eso, al día siguiente> viser hvordan setningen henger sammen med den før.
M Trykk på setningen med feil i verbet. | Ayer fui al cine con Ana. / La película era muy larga. / Después comemos una pizza. / Llegué a casa a las once. | 2 || Alt skjedde i går: <Después comimos una pizza.>
M Trykk på setningen med feil kjønn eller tall. | Tengo un problema grande. / Las casas son blancos. / Es una ciudad bonita. / Mis amigos son simpáticos. | 1 || <Las casas son blancas.> <Problema> er hankjønn, så <un problema grande> er riktig.
M Trykk på setningen som mangler noe. | ¿Dónde vives? / Creo que es verdad. / Me gusta mucho. / Cuando vienes? | 3 || <¿Cuándo vienes?> trenger <¿> foran og aksent på <cuándo>.
T Gjør til én setning med <que>: <Tengo una hermana. Vive en Chile.> | Tengo una hermana que vive en Chile. || <Que> = som.
T Gjør til én setning med <porque>: <No salimos. Hacía frío.> | No salimos porque hacía frío. || Årsaken etter <porque>.
T Gjør til én setning med <pero>: <La película era larga. Me gustó.> | La película era larga, pero me gustó. / La película era larga pero me gustó. / Me gustó la película, pero era larga. / La película me gustó, pero era larga. || Det er komma foran <pero>.
T Gjør til én setning med <cuando>: <Llegué a casa. Mi hermano dormía.> | Cuando llegué a casa, mi hermano dormía. / Mi hermano dormía cuando llegué a casa. / Cuando llegué a casa mi hermano dormía. || Hendelsen i indefinido, bakgrunnen i imperfecto.`);
ferd({ id: "es10-skrive", kap: "Kunne bruke det", navn: "Skrive egne tekster", ikon: "✍️", om: "Fortelle, beskrive og argumentere på papiret, med sjekkliste.", uprovd: true, lang: true, per: 6, unike: 6,
  forklar: () => [
    { t: "Skriv med det spansk du **har**, ikke det norske du skulle ønske du kunne si. Gjør tanken enklere, ikke dårligere.", f: tab([["Norsk tanke", "Slik du kan si det"], ["«Det var en ganske nedslående opplevelse.»", "<Fue triste.>"], ["«Jeg ble dratt med på en fjelltur.»", "<Mi padre quería ir a la montaña, y yo fui también.>"]]) },
    { t: "Tre byggesett som alltid virker:", f: bokser([["Fortelle", "når og hvor → hva skjedde → hvordan endte det", "bla"], ["Beskrive", "helheten → detaljene → hva du synes", "gronn"], ["Mene noe", "mening → grunner → motargument → konklusjon", "oransje"]]) },
    { t: "Bruk minst ett bindeord i hver andre setning: <además, sin embargo, por eso, después, al final>." },
    { t: "Les gjennom fire ganger, og se bare etter **én ting** hver gang:", f: bokser([["1. Verbene", "Rett person? Rett tid?", "rod"], ["2. Kjønn og tall", "<las casas blancas>", "oransje"], ["3. Aksenter", "<está, también, llegó>", "gul"], ["4. Tegn", "<¿…?> og <¡…!>", "bla"]]) },
    { t: "Eksempelteksten er **én** måte å løse oppgaven på. Stjel gjerne uttrykk derfra, men skriv din egen historie." }
  ],
  oppgave: grader([[FRI, av(SKT), FRI], [FRI, av(SKT), FRI], [FRI, av(SKT), FRI], [FRI, av(SKT), FRI], [FRI, av(SKT), FRI]]) });

/* ==================== Muntlig eksamen ==================== */
const EKU = PAR(parbank(`Hoy voy a hablar de … = I dag skal jeg snakke om …
He elegido este tema porque … = Jeg har valgt dette temaet fordi …
Primero … = Først …
En segundo lugar … = For det andre …
En esta foto se ve … = På dette bildet ser man …
Por ejemplo … = For eksempel …
A la izquierda hay … = Til venstre er det …
Para terminar … = Til slutt …
En conclusión … = Konklusjonen er …
Eso es todo. = Det var alt.
¿Tienen preguntas? = Har dere spørsmål?
¿Puede repetir la pregunta? = Kan du gjenta spørsmålet? (høflig)
No estoy seguro, pero creo que … = Jeg er ikke sikker, men jeg tror …
Buena pregunta. = Godt spørsmål.
No conozco esa palabra. = Jeg kjenner ikke det ordet.
Lo que quiero decir es que … = Det jeg vil si, er at …
En Noruega es diferente: … = I Norge er det annerledes: …
Se parece a … = Det ligner på …`), { par: "Koble uttrykket til betydningen.", a: "Hva sier du på spansk?", b: "Hva betyr dette?" });
const EKB = GR(gruppebank(`innledningen | Hoy voy a hablar de la música cubana. ; He elegido este tema porque toco la guitarra. ; Buenos días, me llamo Amina. ; Mi presentación tiene tres partes. ; Primero voy a hablar de su historia. || Her sier du hvem du er, hva det handler om, og hvorfor.
hoveddelen | En esta foto se ve una plaza de La Habana. ; Además, se baila en la calle. ; Por ejemplo, el son nació en el este de Cuba. ; En segundo lugar, los instrumentos son importantes. ; A diferencia de Noruega, … || Fakta, eksempler, bilder og sammenligninger.
avslutningen | Para terminar, voy a decir lo que pienso. ; En conclusión, la música une a la gente. ; Eso es todo. ; Gracias por su atención. ; ¿Tienen preguntas? || Oppsummer, si hva du mener, og takk.`), { sorter: "Hvor i presentasjonen hører setningen hjemme? Sorter.", hvilke: "Hvilke setninger passer i **#**?" }, "Tenk på en god film: Åpning, midtdel og slutt.");
const EKR = samtaler(`@ Sensor begynner rolig.
Examinadora: Buenos días. ¿Cómo estás?
Tú: …
= Bien, gracias, aunque un poco nervioso. ¿Y usted? | Estoy quince años y soy de Noruega, y mi tema es la música. | Sí. || Et ærlig og høflig svar. Spør gjerne tilbake.
@ Etter presentasjonen.
Examinadora: ¿Por qué has elegido este tema?
Tú: …
= Porque mi abuelo escuchaba tangos y siempre me han gustado. | Porque mi profesora me dijo que tenía que elegir uno, y este era el más corto de todos. | El tema es el tango. || Svar med en grunn som handler om deg. At temaet var kortest, er kanskje ærlig, men det stenger samtalen.
@ Du forstår ikke spørsmålet.
Examinador: ¿Qué papel desempeña la familia en esta celebración?
Tú: …
= Perdone, no entiendo «desempeña». ¿Puede decirlo de otra manera? | Sí, sí, claro, el papel es muy importante, sobre todo el papel blanco. | No. || Si nøyaktig hva du ikke skjønte, og be om en annen måte å si det på. Det trekker ikke ned å spørre.
@ Du vet ikke svaret.
Examinadora: ¿En qué año empezó esa tradición?
Tú: …
= No lo sé exactamente, pero creo que es muy antigua. | Empezó en 1492, igual que todas las tradiciones del mundo, estoy completamente seguro. | No sé. || Ikke finn på et årstall. Si det du vet, eller det du tror.
@ Temaet ditt er Día de Muertos. Sensor vil at du skal sammenligne.
Examinador: ¿Hay algo parecido en Noruega?
Tú: …
= Sí, a principios de noviembre también encendemos velas en el cementerio, pero sin música. | Noruega es un país del norte de Europa y tiene unos cinco millones y medio de habitantes. | No, en Noruega no hay nada. || <¿Algo parecido?> = noe lignende. Finn én likhet og én forskjell. (Allehelgensdag i Norge feires første søndag i november.)
@ Du kommer ikke på ordet «maleri».
Examinadora: ¿Qué te gusta más de Frida Kahlo?
Tú: …
= Me gustan sus… no me sale la palabra… sus cuadros. Los colores son muy fuertes. | Me gusta mucho todo, todo, todo, y también todas las cosas que hizo y que hace. | Paso, siguiente pregunta. || Si at ordet er borte, og let høyt på spansk. Ofte kommer det.
@ Sensor stiller et åpent spørsmål.
Examinador: Háblame un poco de tu ciudad.
Tú: …
= Vivo en Tromsø. Está en el norte y en diciembre no se ve el sol. ¿Ha estado allí? | Mi ciudad es una ciudad de Noruega, y en mi ciudad hay ciudad y también mucha ciudad. | Es bonita. || Tre korte opplysninger og et spørsmål. Da har dere noe å snakke om.
@ Du oppdager at du sa noe feil.
Tú: El año pasado voy a España.
Examinadora: ¿Vas a ir?
Tú: …
= Perdón, quería decir que fui a España el año pasado. | Sí, el año pasado voy a ir a España con mi familia y luego fui otra vez. | No, nunca. || <Quería decir> = jeg mente å si. Å rette seg selv viser at du kan det.
@ Samtalen går mot slutten.
Examinadora: ¿Quieres añadir algo?
Tú: …
= Sí, solo una cosa: me gustaría visitar México algún día y verlo yo mismo. | No, no quiero añadir nada de nada, ya he dicho demasiadas cosas y estoy cansado. | Añadir es sumar. || <Añadir> = legge til. Ha gjerne én setning klar til akkurat dette spørsmålet.
@ Sensor er uenig med deg.
Examinador: Yo creo que el turismo es bueno para todos.
Tú: …
= Es verdad que da trabajo, pero también suben los alquileres. | No, no, no. El turismo es malo, usted no entiende nada y yo tengo razón. | Yo también soy turista. || Gi litt rett, og kom med ditt eget poeng. Sensor tester om du kan diskutere, ikke hvem som har rett.`);
const EKS = spm(`v Du har øvd inn presentasjonen ord for ord. Hva er risikoen? | Glemmer du ett ord, kan resten falle sammen | Den blir for god | Du snakker for høyt | Det er ingen risiko || Lær stikkord og noen faste overganger, ikke hele teksten.
v Hva bør stå på stikkordarket? | Korte stikkord, tall og vanskelige ord | Hele presentasjonen på spansk | Hele presentasjonen på norsk | Ingenting || Da ser du på den du snakker med, og ikke ned i arket.
v Du får et spørsmål du bare skjønner halvparten av. Hva er best? | Si hva du forstod, og spør om resten | Nikke og håpe det går bra | Svare på noe helt annet | Svare på norsk || <¿Me pregunta si he estado en España?> er en helt fin måte å sjekke på.
v Hva gjør en samtale på eksamen bedre? | Du svarer med mer enn ett ord og gir eksempler | Du svarer <sí> og <no> så raskt du kan | Du stiller sensor vanskelige spørsmål hele tida | Du unngår alle verb i fortid || Kompetansemålet er å delta i samtaler, ikke å bli forhørt.
v Du skal snakke om et bilde. Hva sier du først? | Hva slags bilde det er, og hva man ser | Hva du mener om fotografen | At du ikke kan ordet for alt | Hvilken farge rammen har || <En esta foto se ve …> Så detaljer, og til slutt hva du tror eller mener.
v Hvor lenge bør du øve høyt på presentasjonen før eksamen? | Flere ganger, helst for noen andre | Aldri, det holder å lese den | Bare kvelden før | Til du kan den på norsk || Munnen må øve like mye som hodet. Ta tida også.
R Sett presentasjonen i rekkefølge. | Buenos días. Hoy voy a hablar del Día de Muertos. / He elegido este tema porque me gustan las tradiciones. / Primero voy a explicar qué es. / En segundo lugar voy a compararlo con Noruega. / Para terminar, voy a decir qué pienso yo. || Hilsen og tema, grunn, første del, andre del, avslutning.
R Beskriv et bilde i en lur rekkefølge. | En esta foto se ve un mercado. / En el centro hay una mujer que vende fruta. / A la derecha dos niños comen mango. / Creo que es verano, porque llevan ropa ligera. / Me gusta la foto porque está llena de vida. || Helhet, midten, siden, hva du tror, hva du mener.
F ¿Qué puedes decir si no entiendes? | ¿Puede repetir, por favor? ; ¿Qué significa esa palabra? ; Más despacio, por favor. | Eso es todo. ; Gracias por su atención. || <Eso es todo> og <Gracias por su atención> hører til avslutningen.
F ¿Qué frases ayudan a ganar tiempo? | Buena pregunta… ; A ver… ; Déjeme pensar un momento. | No quiero contestar. ; ¡Adiós! || Pauser er helt greit når du fyller dem på spansk.
s Alle muntlige eksamener foregår på nøyaktig samme måte på alle skoler. | F || Du får 24 timer til å forberede deg, og selve eksamen varer høyst 30 minutter. Men oppgavene lages lokalt, og hvilke hjelpemidler du kan ha, varierer. Spør læreren din.
s Det er lov å rette seg selv midt i en setning. | V || Det viser at du hører dine egne feil. <Perdón, quería decir …>
s Aksenten din må være perfekt for at du skal få en god karakter. | F || Det viktige er at du blir forstått. Folk med spansk som morsmål snakker også svært ulikt.`);
const EKP = snakk(`Åpne en presentasjon om et selvvalgt tema. | Buenos días. Hoy voy a hablar de la comida mexicana, porque me encanta cocinar. | God dag. I dag skal jeg snakke om meksikansk mat, fordi jeg elsker å lage mat. | hilste ; sa temaet ; ga en grunn
Beskriv et bilde fra mobilen din med tre setninger. | En esta foto se ve a mi familia. Estamos en la montaña y hace sol. A la derecha está mi perro. | På dette bildet ser man familien min. Vi er på fjellet, og sola skinner. Til høyre er hunden min. | brukte se ve eller hay ; sa hvor ting er ; tre setninger
Fortell to fakta om et spansktalende land, og én ting du synes. | Perú está en América del Sur y su capital es Lima. Me parece interesante porque tiene costa, montañas y selva. | Peru ligger i Sør-Amerika, og hovedstaden er Lima. Jeg synes det er interessant fordi det har kyst, fjell og regnskog. | to fakta ; en mening ; brukte porque
Svar på: ¿Por qué estudias español? | Estudio español porque lo hablan muchas personas y me gustaría viajar por América Latina. | Jeg lærer spansk fordi mange snakker det, og jeg kunne tenke meg å reise i Latin-Amerika. | svarte med hel setning ; minst én grunn
Svar på: ¿Qué hiciste el verano pasado? | El verano pasado trabajé dos semanas en una tienda y después fui a casa de mis abuelos. | I fjor sommer jobbet jeg to uker i en butikk, og etterpå dro jeg hjem til besteforeldrene mine. | verbene i indefinido ; minst to ting
Sammenlign en feiring i Norge og en i et spansktalende land. | En España muchos niños reciben regalos el 6 de enero, pero en Noruega los recibimos el 24 de diciembre. | I Spania får mange barn gaver 6. januar, men i Norge får vi dem 24. desember. | nevnte begge landene ; brukte pero eller en cambio
Forklar ordet «hytte» på spansk til en som aldri har hørt om det. | Es una casa pequeña en la montaña o cerca del mar. Vamos allí los fines de semana y en vacaciones. | Det er et lite hus på fjellet eller nær sjøen. Vi drar dit i helgene og i ferien. | forklarte hva det er ; sa når eller hvorfor vi bruker det
Avslutt en presentasjon og inviter til spørsmål. | En conclusión, creo que las tradiciones son importantes. Gracias por su atención. ¿Tienen preguntas? | Konklusjonen er at jeg synes tradisjoner er viktige. Takk for oppmerksomheten. Har dere spørsmål? | oppsummerte ; takket ; spurte om spørsmål
Svar på: ¿Prefieres vivir en la ciudad o en el campo? Bruk to grunner og et motargument. | Prefiero la ciudad, porque hay cine y transporte. Además, viven allí mis amigos. Sin embargo, el campo es más tranquilo. | Jeg foretrekker byen, fordi det er kino og kollektivtransport. Dessuten bor vennene mine der. Likevel er landet roligere. | to grunner ; brukte sin embargo eller pero
Du mistet tråden. Red deg inn igjen på spansk. | Perdón, un momento… ¿Dónde estaba? Ah, sí: estaba hablando de la música. | Unnskyld, et øyeblikk … Hvor var jeg? Å ja: Jeg snakket om musikken. | fylte pausen på spansk ; fant tilbake til temaet
Fortell om en kunstner, forfatter eller musiker fra den spansktalende verdenen. | Frida Kahlo nació en México en 1907. Pintaba muchos autorretratos. Me gustan sus colores. | Frida Kahlo ble født i Mexico i 1907. Hun malte mange selvportretter. Jeg liker fargene hennes. | hvem, hvor og når ; hva personen laget ; hva jeg synes
Svar på et vanskelig spørsmål: ¿Es bueno el turismo? | Depende. Por un lado da trabajo a mucha gente, pero por otro lado los pisos son más caros. | Det kommer an på. På den ene siden gir det arbeid til mange, men på den andre siden blir leilighetene dyrere. | viste begge sider ; brukte por un lado … por otro lado`);
ferd({ id: "es10-eksamen", kap: "Kunne bruke det", navn: "Klar for muntlig eksamen", ikon: "🎤", om: "Presentere, samtale og komme seg videre når ordene stopper.", uprovd: true, unike: 20,
  forklar: () => [
    { t: "Muntlig eksamen handler om å **bruke** språket. Mange begynner med å legge fram et tema, og så snakker dere om det og om andre ting du har lært. Oppgavene lages lokalt, så læreren din vet hvordan det er på skolen din." },
    { t: "En presentasjon med tre deler er lett å følge, også for deg selv:", f: bokser([["Innledning", "<Hoy voy a hablar de … porque …>", "bla"], ["Hoveddel", "<Primero … En segundo lugar … Por ejemplo …>", "gronn"], ["Avslutning", "<Para terminar … Gracias por su atención.>", "oransje"]]) },
    { t: "Når du står fast, har du fire utveier. Ingen av dem er norsk:", f: tab([["Problem", "Si"], ["Jeg skjønte ikke", "<¿Puede repetir la pregunta?>"], ["Jeg mangler ordet", "<No me sale la palabra. Es una cosa para …>"], ["Jeg trenger tid", "<Buena pregunta. A ver …>"], ["Jeg sa feil", "<Perdón, quería decir …>"]]) },
    { t: "Svar i **tre ledd**: svaret, en grunn, et eksempel.", f: prat([["Profesora", "¿Te gusta viajar?"], ["Amina", "Sí, mucho, porque conoces a gente nueva. Por ejemplo, el año pasado conocí a Camila en Bogotá."]], ["Liker du å reise?", "Ja, veldig, for da blir du kjent med nye folk. I fjor ble jeg for eksempel kjent med Camila i Bogotá."]) },
    { t: "Vis bredden: ett verb i fortid, ett i nåtid, én plan (<voy a …>) og én mening (<creo que …>) i løpet av samtalen." },
    { t: "Ha én sammenligning klar for hvert tema: <En Noruega es diferente: …> eller <Se parece a …> Da går praten av seg selv." }
  ],
  oppgave: grader([[EKU.par(4), EKU.b, EKB.sorter(3, 2), EKP(false), replikk(EKR)], [EKU.par(5), EKU.a, EKB.sorter(3, 2), EKP(false), replikk(EKR), av(EKS)], [EKB.hvilke, EKU.a, EKP(true), replikk(EKR), av(EKS)], [EKP(true), replikk(EKR), av(EKS), EKU.a], [EKP(true), EKP(true), replikk(EKR), av(EKS), EKU.a]]) });

/* ==================== Verktøy ==================== */
const ORDB = L(`banco | benk ; bank (penger) ; fiskestim | Nos sentamos en un banco del parque. | benk | Man setter seg på en benk.
banco | benk ; bank (penger) ; fiskestim | Tengo que sacar dinero del banco. | bank (penger) | Penger tar man ut i banken.
hoja | blad (på tre) ; ark (papir) ; blad (på kniv) | En otoño las hojas se caen. | blad (på tre) | Om høsten faller bladene.
hoja | blad (på tre) ; ark (papir) ; blad (på kniv) | ¿Me das una hoja para escribir? | ark (papir) | Man skriver på et ark.
tiempo | tid ; vær (sol, regn) ; tempo | No tengo tiempo, me voy corriendo. | tid | Den som løper av gårde, mangler tid.
tiempo | tid ; vær (sol, regn) ; tempo | Hace muy mal tiempo hoy: llueve y hace viento. | vær (sol, regn) | Regn og vind er vær.
llave | nøkkel ; kran ; skiftenøkkel | No puedo abrir la puerta sin la llave. | nøkkel | Til døra trengs en nøkkel.
muñeca | dukke ; håndledd | Me duele la muñeca cuando juego al tenis. | håndledd | Man får vondt i håndleddet av tennis.
muñeca | dukke ; håndledd | Mi prima duerme con su muñeca. | dukke | Kusina sover med dukka si.
planta | plante ; etasje ; fotsåle | Vivimos en la tercera planta. | etasje | Man bor i en etasje.
planta | plante ; etasje ; fotsåle | Riega la planta dos veces por semana. | plante | Planter må vannes.
derecho | rett (juridisk) ; rett fram ; jus | La educación es un derecho. | rett (juridisk) | Utdanning er en rettighet.
derecho | rett (juridisk) ; rett fram ; jus | Mi hermana estudia Derecho. | jus | Et studium: jus.
copa | glass med stett ; pokal ; trekrone | El equipo ganó la copa. | pokal | Et lag vinner en pokal.
carta | brev ; meny ; spillkort | Camarero, ¿me trae la carta? | meny | Man ber kelneren om menyen.
carta | brev ; meny ; spillkort | Le escribí una carta a mi abuela. | brev | Man skriver et brev.
lengua | tunge ; språk | El quechua es una lengua de los Andes. | språk | Quechua er et språk.
lengua | tunge ; språk | El médico me dijo: «Saca la lengua». | tunge | Legen vil se tunga.
gato | katt ; jekk (til bil) | Para cambiar la rueda necesitas un gato. | jekk (til bil) | Til å skifte hjul trengs en jekk. En katt hjelper lite.
sierra | sag ; fjellkjede | El fin de semana vamos a la sierra a caminar. | fjellkjede | Man går tur i fjellene.
ratón | mus (dyr) ; datamus | El gato persigue al ratón. | mus (dyr) | Katten jager en mus.
mañana | i morgen ; morgen, formiddag | Mañana no hay clase. | i morgen | Uten artikkel, som tidspunkt: i morgen.
mañana | i morgen ; morgen, formiddag | Estudio mejor por la mañana. | morgen, formiddag | <Por la mañana> = om morgenen.`).map(x => del(x));
const ordbok = (r, n) => { const [o, bet, s, svar, h] = r.av(vindu(ORDB, n, 10)), l = bet.split(" ; "); return V(`I ordboka står det: **<${o}>**: ${l.join("; ")}. Hvilken betydning passer her?\n\n<${s}>`, svar, [...l.filter(x => x !== svar), ...(l.length < 3 ? ["ingen av dem"] : [])], h, { hint: "Se på ordene rundt. Hva handler setningen om?" }); };
const MASK = L(`Jeg er femten år. | Tengo quince años. | Soy quince años. | Ord for ord-oversettelse gir <ser>. På spansk **har** man år. | (Yo) tengo [quince/15] años.
Jeg gleder meg til ferien. | Tengo muchas ganas de que lleguen las vacaciones. | Me alegro a las vacaciones. | «Glede seg til» finnes ikke ord for ord. <Tener ganas de> er nærmest.
Det er kaldt ute. | Hace frío fuera. | Es frío fuera. | Været «gjør» kulde på spansk: <hace frío>. | Hace frío [fuera/afuera]. = [Fuera/Afuera] hace frío. = Hace frío.
Hun er lærer. | Es profesora. | Es una profesora. | Yrker står uten artikkel. | (Ella) es [profesora/maestra].
Jeg tar bussen klokka åtte. | Cojo el autobús a las ocho. | Tomo el autobús reloj ocho. | <A las ocho>: Klokka blir ikke oversatt med <reloj>. | (Yo) [cojo/tomo] el [autobús/bus] a las ocho. = A las ocho [cojo/tomo] el [autobús/bus].
Kan jeg få regningen? | ¿Me trae la cuenta, por favor? | ¿Puedo recibir la factura matemática? | <La cuenta> er ordet på restaurant.
Han spiller gitar. | Toca la guitarra. | Juega guitarra. | <Tocar> om instrumenter, <jugar a> om spill og idrett. | (Él) toca la guitarra.
Jeg har det bra. | Estoy bien. | Lo tengo bueno. | <Estar> om hvordan man har det. | (Yo) estoy bien.
Vi har kjørt oss vill. | Nos hemos perdido. | Hemos conducido nosotros salvaje. | <Perderse> = gå eller kjøre seg vill. «Vill» er ikke <salvaje> her. | Nos hemos perdido. = Nos perdimos. = Estamos [perdidos/perdidas].
Det var gøy! | ¡Fue divertido! | ¡Era diversión! | Adjektivet <divertido> passer til opplevelsen. | ¡[Fue/Ha sido/Era] (muy) divertido!
Kroner er pengene i Norge. | La corona es la moneda de Noruega. | Las coronas son el dinero de los reyes en Noruega. | <La moneda> = valutaen. Maskiner kan misforstå ord med flere betydninger.
Jeg liker deg. | Me caes bien. | Te gusto. | <Te gusto> betyr «du liker meg». <Me caes bien> = jeg synes du er hyggelig.
Hun tok på seg jakka. | Se puso la chaqueta. | Tomó en sí la chaqueta. | <Ponerse> = ta på seg. | (Ella) se [puso/ha puesto] la chaqueta.
Vi sees! | ¡Nos vemos! | ¡Nosotros ver! | Verbet må bøyes: <nos vemos>. | ¡Nos vemos! = ¡Nos vemos [luego/pronto]! = ¡Hasta [luego/pronto/la vista]!
Det gjør ingenting. | No pasa nada. | Eso hace nada. | Et fast uttrykk: <No pasa nada.> | No pasa nada. = No importa. = No es nada. = Da igual.
Jeg er lei meg. | Lo siento. | Soy cansado mí. | <Lo siento> brukes både til å beklage og å vise medfølelse. | Lo siento (mucho). = Estoy triste.
Han går på skolen. (er elev) | Va al instituto. | Camina en la escuela. | <Ir a> når man er elev der. <Caminar> er å gå til fots. | (Él) va [al instituto/a la escuela/al colegio].
Hva heter det på spansk? | ¿Cómo se dice en español? | ¿Qué se llama en español? | <¿Cómo se dice …?> er det faste uttrykket. | ¿Cómo se [dice/llama] (eso) en español? = ¿Cómo se [dice/llama] esto en español?`).map(x => del(x));
const maskin = (r, n) => { const [nb, es, feil, h, alt] = r.av(vindu(MASK, n, 9)); if (alt && n > 3) return TE(`Et program har oversatt «${nb}» slik:\n\n<${feil}>\n\nDet er ikke god spansk. Skriv en oversettelse som er riktig.`, [...new Set([es, ...del(alt, " = ").flatMap(utvid)])], [{ t: `<${es}>` }, { t: h }], { ...ES, hint: "Hva sier man egentlig på spansk når man mener dette? Tenk på hele uttrykket, ikke ett og ett ord." }); return V(`To programmer har oversatt «${nb}» Hvilken oversettelse er riktig?`, es, [feil], h, { ...ES, hint: "Hva heter det egentlig når du sier dette på spansk? Tenk på hele uttrykket, ikke ett og ett ord." }); };
const SLEKT = PAR(parbank(`la noche = natt || Engelsk {en:night}, fransk «nuit», tysk «Nacht».
el sol = sol || Samme ord på norsk og spansk.
la universidad = universitet || <-dad> svarer ofte til «-tet».
la nación = nasjon || <-ción> svarer ofte til «-sjon».
la libertad = frihet || Engelsk {en:liberty}.
el árbol = tre || Engelsk {en:arboretum}, en hage med trær.
el nombre = navn || Engelsk {en:name}. «Nominere» = foreslå noen ved navn.
la isla = øy || Engelsk {en:island}, «isolert» = alene som på en øy.
la mano = hånd || «Manuell» = med hånd.
el libro = bok || «Libretto» er en liten bok, teksten til en opera.
el agua = vann || «Akvarium».
la luna = måne || Romernes månegudinne <Luna>.
el tiempo = tid, vær || «Temporær» = midlertidig.
el campo = land, åker || «Camping».
la tierra = jord || «Terreng», «terrarium».
la vida = liv || «Vitalitet», «vitamin».
el mar = hav || «Marin», ubåt på engelsk: {en:submarine}.
el corazón = hjerte || «Kordial» = hjertelig.`), { par: "Bruk ordene du kan på andre språk. Koble.", a: "Hvilket spansk ord betyr dette?", b: "Hva betyr ordet? Bruk ord du kjenner på norsk eller engelsk." }, "b", "Finnes det et norsk eller engelsk ord som ligner, selv om det ikke betyr akkurat det samme?");
const VERK = spm(`v Et program har oversatt teksten din. Hva bør du gjøre før du leverer den? | Lese den, og ta bort alt du ikke selv kan forklare | Levere den med en gang | Legge til flere vanskelige ord | Oversette den til engelsk først || Teksten skal vise hva **du** kan. Kan du ikke forklare en form, er den ikke din ennå.
v Hvordan kan du sjekke om en oversettelse stemmer? | Oversette den tilbake og se om meningen er den samme | Se om setningen er lang nok | Spørre det samme programmet om det er sikkert | Telle ordene || Tilbakeoversettelse avslører mange feil, men ikke alle. Slå opp nøkkelordene i en ordbok også.
v Hvorfor er det lurt å slå opp et ord i en **enspråklig** ordbok av og til? | Du ser hvordan ordet brukes i ekte setninger | Den er alltid kortere | Den er på norsk | Den har bilder av alt || Ordboka til språkakademiet, <Diccionario de la lengua española> (dle.rae.es), er gratis på nettet.
v I ordboka står det <mano (f.)>. Hva betyr f.? | Ordet er hunkjønn | Ordet er feil | Ordet er flertall | Ordet er formelt || <Femenino>. Derfor <la mano>, selv om det slutter på <-o>.
v I ordboka står det <coger (tr.) … (Am.) vulg.> Hva advarer den om? | At ordet er grovt i deler av Latin-Amerika | At ordet er gammelt | At ordet bare finnes i Amerika | At ordet er vanskelig å bøye || <Am.> = Amerika, <vulg.> = vulgært. Bruk heller <tomar> der.
v Hva er **ikke** et godt spørsmål til en KI-tjeneste når du lærer spansk? | Skriv hele innleveringen for meg | Forklar hvorfor det heter <fui> her | Gi meg ti øvingssetninger med <por> | Finn feilene, men ikke rett dem || De tre andre får deg til å øve. Følg reglene på skolen din, og ikke skriv inn personlige opplysninger.
v En KI-tjeneste sier at noe er riktig, men læreboka sier noe annet. Hva gjør du? | Sjekker en tredje kilde og spør læreren | Stoler på den som svarte raskest | Stoler alltid på KI-en | Lar være å bry deg || Slike tjenester kan ta feil med stor selvtillit.
v Du vil vite hva folk i Chile kaller en baguette. Hvor er det best å lete? | I tekster skrevet av folk i Chile, eller en ordbok som viser land | I en norsk kokebok | På et tilfeldig skilt i Spania | I en ordbok fra 1920 || Spansk varierer. Spør alltid: Hvor kommer teksten fra?
f Hva er lurt når du skal lære nye ord? | Skrive dem i en setning ; Repetere med noen dagers mellomrom ; Si dem høyt | Lese lista én gang ; Bare lære dem kvelden før || Å hente ordene fram fra hukommelsen flere ganger virker best.
f Hva kan du bruke fra engelsk og norsk når du leser spansk? | Ord som ligner ; Måten tekster er bygd opp på ; Det du vet om temaet | Uttalen av vokalene i engelsk ; Rekkefølgen på alle ordene || Lyd og ordstilling er ulik, men ordforråd og kunnskap kan du ta med deg.
s En ordbok viser vanligvis verbene i infinitiv. | V || Leter du etter <tuvo>, må du slå opp <tener>.
s Det første ordet i ordboka er alltid det riktige. | F || Se på eksemplene, og velg den betydningen som passer i setningen.
s Automatisk undertekst er alltid riktig. | F || Den bommer ofte på navn, dialekter og rask tale. Den er likevel nyttig når du øver på å lytte.
T Hvilket ord må du slå opp for å finne <hicieron>? | hacer || Indefinido av <hacer>.
T Hvilket ord må du slå opp for å finne <puesto> i <he puesto>? | poner || Uregelrett partisipp.
T Hvilket ord må du slå opp for å finne <duermo>? | dormir || Vokalen skifter fra <o> til <ue>.
T Hvilket ord må du slå opp for å finne <dijeron>? | decir || Indefinido av <decir>.
T Hvilket ord må du slå opp for å finne <iba>? | ir || Imperfecto av <ir>.`);
ferd({ id: "es10-verktoy", kap: "Kunne bruke det", navn: "Ordbok og oversetter", ikon: "a→z", om: "Bruke hjelpemidler kritisk, og bruke språkene du alt kan.",
  forklar: () => [
    { t: "En ordbok gir deg **valg**, ikke svar. Se på hele setningen før du bestemmer deg.", f: bokser([["<planta>", "1. plante · 2. etasje · 3. fotsåle", "bla"], ["<Vivimos en la tercera planta.>", "Man bor ikke i en plante: Her er det nummer 2.", "gronn"]]) },
    { t: "Slå opp grunnformen: infinitiv for verb, entall for substantiv, hankjønn entall for adjektiv.", f: tab([["Du leser", "Slå opp"], ["<tuvimos>", "<tener>"], ["<luces>", "<luz>"], ["<blancas>", "<blanco>"], ["<se durmió>", "<dormirse>"]]) },
    { t: "Oversettere er gode på vanlige setninger, men bommer lett på uttrykk, tone (<tú> eller <usted>) og ord med flere betydninger.", f: feilrett([["Soy quince años.", "Tengo quince años."], ["Juega guitarra.", "Toca la guitarra."]]) },
    { t: "Tre sjekker før du stoler på en oversettelse: **1.** Oversett tilbake. **2.** Slå opp de viktigste ordene. **3.** Kan du forklare hver form selv?" },
    { t: "Du kan flere språk enn du tror. Endelser går igjen:", f: tab([["Spansk", "Norsk", "Eksempel"], ["<-ción>", "-sjon", "<la nación>"], ["<-dad>", "-tet", "<la universidad>"], ["<-ismo>", "-isme", "<el realismo>"], ["<-ista>", "-ist", "<el artista>"]]) }
  ],
  oppgave: grader([[SLEKT.par(4), SLEKT.b, ordbok, maskin], [SLEKT.par(5), SLEKT.b, ordbok, maskin, av(VERK)], [SLEKT.a, ordbok, maskin, av(VERK)], [ordbok, maskin, av(VERK), SLEKT.a], [ordbok, maskin, av(VERK), SLEKT.a]]) });
}
