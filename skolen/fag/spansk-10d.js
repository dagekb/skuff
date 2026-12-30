/* Skolen: spansk, 10. trinn. Den spansktalende verden. Formatet står i OPPSKRIFT.md, og planen i plan/spansk-10.js. */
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

/* ==================== Historie ==================== */
const HIS = spm(`E es-alhambra | Hva heter dette palasset i Granada? | <la Alhambra> | <la Sagrada Familia> | <Machu Picchu> | <Chichén Itzá> || Det ble bygd av de muslimske herskerne i Granada, for det meste på 1200- og 1300-tallet.
E es-machu | Hvem bygde denne byen? | inkaene | aztekerne | mayaene | romerne || Machu Picchu i Peru ble bygd på 1400-tallet, høyt oppe i Andesfjellene.
E es-chichen | Hvilket folk bygde Chichén Itzá? | mayaene | inkaene | spanjolene | baskerne || Byen ligger på Yucatán-halvøya i Mexico.
v Hva hette inkaenes hovedstad? | <Cusco> | <Lima> | <Tenochtitlan> | <Quito> || Cusco ligger i Peru, 3400 meter over havet. Lima ble grunnlagt av spanjolene i 1535.
v Hva hette aztekernes hovedstad? | <Tenochtitlan> | <Cusco> | <Granada> | <La Habana> || Den lå på en øy i en innsjø. Mexico by er bygd oppå den.
K Trykk på landet der inkaene hadde hovedstaden sin. | soramerika | PE || Cusco ligger i Peru. Riket strakte seg over deler av seks av dagens land.
K Trykk på landet der aztekerne holdt til. | mellomamerika | MX || Hovedstaden Tenochtitlan lå der Mexico by ligger i dag.
A Hvilket år kom Columbus (<Cristóbal Colón>) til Amerika? | 1492 || 12. oktober 1492 kom han til en øy i Bahamas. Der bodde det folk fra før.
v Hvor lenge fantes det muslimske riker på Den iberiske halvøya? | nesten 800 år | omtrent 50 år | omtrent 200 år | over 2000 år || Fra 711 til 1492. Området under muslimsk styre ble kalt al-Andalus.
v Hva skjedde i Granada i januar 1492? | Det siste muslimske riket i Spania overga seg | Alhambra ble bygd ferdig av de kristne | Columbus kom hjem | Spania ble en republikk || Det kristne kongeparet Isabel og Fernando tok over byen.
v Hva ble jødene i Spania tvunget til i 1492? | å bli kristne eller forlate landet | å reise med Columbus over havet | å flytte til Granada | å lære arabisk || Titusener måtte dra. Noen av etterkommerne snakker fremdeles <ladino>, et språk som bygger på spansk fra den tida.
F ¿Qué palabras españolas vienen del árabe? | azúcar ; aceite ; almohada | perro ; libro ; mesa || Mange arabiske lånord begynner på <a-> eller <al->, fra den arabiske artikkelen. <La almohada> = puta.
v Hva sikter ordet «mexica» til? | folket vi ofte kaller aztekerne | alle som bor i Mexico i dag | et språk i Peru | spanske soldater || De kalte seg selv <mexicas>. Landet Mexico har navnet sitt etter dem.
v Hva var en <quipu>? | snorer med knuter som inkaene brukte til å huske tall | en båt av siv som inkaene brukte til å frakte varer | en gullmaske | et ballspill || Farge, type knute og plassering fortalte noe. Inkaene hadde ikke skrift slik vi tenker på det.
R Sett hendelsene i rekkefølge, den eldste først. | Muslimske hærer kommer til Den iberiske halvøya / Columbus kommer til Amerika / Mexico blir selvstendig / Den spanske borgerkrigen begynner || 711, 1492, 1821 og 1936.
S Antes de 1492 no vivía nadie en América. | F || Millioner av mennesker bodde der, i store byer og i små samfunn. Derfor er «oppdaget Amerika» et dårlig uttrykk.
S Los aztecas y los incas hablaban la misma lengua. | F || Aztekerne snakket náhuatl og inkaene quechua. De bodde flere tusen kilometer fra hverandre.
v Hvorfor døde så mange av dem som bodde i Amerika på 1500-tallet? | Sykdommer fra Europa, krig og tvangsarbeid | Et stort jordskjelv og en vulkan | De utvandret til Europa | Uår i Andesfjellene || Folk hadde ingen motstandskraft mot for eksempel kopper. Forskerne er uenige om tallene, men ikke om at det var en katastrofe.
v Hvem hjalp Hernán Cortés med å beseire aztekerne i 1521? | tusenvis av krigere fra andre folk i området | inkaenes hær, som kom marsjerende fra Cusco | Simón Bolívar | den engelske kongen || Blant annet tlaxcaltekerne, som var fiender av aztekerne. De få hundre spanjolene klarte det ikke alene.
v Hvem tok inkakongen Atahualpa til fange i 1532? | <Francisco Pizarro> | <Hernán Cortés> | <Cristóbal Colón> | <José de San Martín> || Inkaene betalte en enorm løsesum i gull og sølv, men Atahualpa ble henrettet i 1533 likevel.
v Hvorfor var Potosí i dagens Bolivia viktig for Spania? | Der var det store sølvgruver | Der ble Columbus født | Der møttes alle handelsskipene | Der bodde kongen || Urfolk ble tvunget til å arbeide i gruvene under livsfarlige forhold.
v Hvem ble fraktet til koloniene med tvang fra Afrika? | mennesker som ble gjort til slaver | soldater som hadde rømt | handelsmenn | prester || Slaveriet varte i flere hundre år, på Cuba helt til 1886. Etterkommerne har satt dypt preg på musikk, mat og språk.
V ¿Quién fue Simón Bolívar? | un líder de la independencia | un rey de España | un pintor mexicano | un marinero || Han ble født i Caracas i 1783 og ledet frigjøringen av flere land i nord. Bolivia har navn etter ham.
v San Martín førte en hær over Andesfjellene i 1817. Hvilket land var de på vei til å befri? | Chile | Mexico | Cuba | Spania || Han kom fra Argentina, og fortsatte senere til Peru.
K Trykk på landet som har navn etter Simón Bolívar. | soramerika | BO || Bolivia ble selvstendig i 1825.
K Hvor kom Simón Bolívar fra? Trykk på landet. | soramerika | VE || Han ble født i Caracas i Venezuela.
v Når ble de fleste spanske koloniene i Amerika selvstendige? | mellom 1810 og 1825 | mellom 1492 og 1521 | mellom 1914 og 1918 | etter 1975 || Cuba og Puerto Rico var spanske helt til 1898.
s Alle ble frie og like da landene ble selvstendige. | F || Makten gikk ofte til rike familier med europeisk bakgrunn. Urfolk og svarte måtte kjempe videre for rettighetene sine, og gjør det flere steder ennå.
v Hvem styrte Spania fra 1939 til 1975? | diktatoren Francisco Franco | kong Alfonso den trettende | en folkevalgt president | Simón Bolívar || Han vant borgerkrigen (1936–1939). Katalansk, baskisk og galisisk ble undertrykt under diktaturet.
A Hvilket år ble den demokratiske grunnloven i Spania vedtatt? | 1978 || <La Constitución de 1978>, tre år etter at Franco døde.
v <Las Madres de Plaza de Mayo> gikk med hvite skaut foran presidentpalasset i Buenos Aires. Hva krevde de? | å få vite hva som hadde skjedd med barna deres | høyere lønn og kortere arbeidsdag for arbeiderne | stemmerett for kvinner | billigere brød || Under militærdiktaturet (1976–1983) ble tusenvis av mennesker bortført og drept. De kalles <los desaparecidos>, de forsvunne.
V ¿Qué frase cuenta la historia de forma más correcta? | Colón llegó a unas islas donde ya vivía gente. | Colón descubrió un continente que estaba completamente vacío. | Colón fundó México. | Colón llegó a Perú en barco. || Ordvalget betyr noe: <llegar a> (komme til) er riktigere enn <descubrir> (oppdage).
G Fyll ut med indefinido. | Los musulmanes [llegaron|llegan|llegaba] a la península en 711. En 1492 Granada [cayó|cae|caía] en manos de los Reyes Católicos. || Fullførte hendelser med årstall: indefinido.
G Fyll ut. Bruk fortid: Først en hendelse, så en beskrivelse. | Los mexicas [fundaron|fundaban|fundan] Tenochtitlan en una isla. La ciudad [tenía|tuvo que|tiene] canales, mercados y templos enormes. || Hendelsen i indefinido (<fundaron>), beskrivelsen i imperfecto (<tenía>).
M Trykk på setningen som er en **mening**, ikke et faktum. | México se independizó en 1821. / Bolívar nació en Caracas. / San Martín fue el hombre más valiente de América. / Cuba fue española hasta 1898. | 2 || «Den modigste» kan ikke måles. De andre kan sjekkes.
C Hvem hører sammen med hvor? | México: Tenochtitlan ; los mexicas ; Hernán Cortés / Perú: Cusco ; los incas ; Atahualpa || To riker, to erobringer: 1521 og 1533.`);
const HIP = PAR(parbank(`711 = muslimske hærer kommer til Spania || Begynnelsen på al-Andalus.
1492 = Granada faller, og Columbus kommer til Amerika || To store hendelser på ett år.
1521 = Tenochtitlan faller || Aztekerrikets slutt.
1533 = inkakongen Atahualpa blir henrettet || Pizarro erobret Inkariket.
1816 = Argentina erklærer seg selvstendig || 9. juli 1816 i byen Tucumán.
1821 = Mexico blir selvstendig || Kampen begynte i 1810, og derfor feires dagen 16. september.
1898 = Spania mister Cuba og Puerto Rico || Etter en krig mot USA.
1936 = borgerkrigen i Spania begynner || Den varte til 1939.
1975 = diktatoren Franco dør || Så kom demokratiet.
1978 = Spania får ny grunnlov || Den gjelder fremdeles.`), { par: "Koble årstallet til hendelsen.", a: "Når skjedde dette?", b: "Hva skjedde dette året?" }, "ab", "Begynn med 1492. Hva må ha skjedd før, og hva etter?");
const HIO = PAR(parbank(`la conquista = erobringen
la colonia = kolonien
la independencia = selvstendigheten
el imperio = riket, imperiet
el esclavo = slaven
la guerra civil = borgerkrigen
la dictadura = diktaturet
el rey = kongen
los pueblos indígenas = urfolkene
la derrota = nederlaget
la ley = loven
el derecho = retten, rettigheten
el siglo = århundret
el poder = makten`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr ordet?" });
const HIT = tekster(`# La ciudad en el lago
~ el lago = innsjøen · el canal = kanalen · el asedio = beleiringen · el aliado = den allierte · excavar = grave ut
Tenochtitlan estaba en una isla en medio de un lago. Según muchos historiadores, tenía más de cien mil habitantes, más que casi todas las ciudades de Europa. La gente iba en canoa por los canales, y en el gran mercado se vendían maíz, cacao, plumas y perros.

En 1521, después de un largo asedio, los españoles y sus aliados indígenas destruyeron la ciudad. Los españoles construyeron la suya encima, con las mismas piedras.

En 1978 unos trabajadores de la compañía de electricidad encontraron una piedra enorme en el centro. Era parte del Templo Mayor. Hoy, si excavas en Ciudad de México, nunca sabes qué vas a encontrar.
V ¿Dónde estaba Tenochtitlan? | en una isla | en la costa | en una montaña | en España || <En una isla en medio de un lago.>
V ¿Cómo se movía la gente por la ciudad? | en canoa | a caballo | en metro | en carro || Hestene kom med spanjolene.
S Los españoles destruyeron la ciudad sin ayuda. | F || <Los españoles y sus aliados indígenas.>
V ¿Con qué piedras construyeron los españoles? | con las de la ciudad antigua | con piedras de España | con piedras de Cusco | con piedras del lago || <Con las mismas piedras.>
V ¿Quién encontró la piedra en 1978? | unos trabajadores | unos arqueólogos | unos turistas | unos estudiantes || De skulle egentlig legge strømkabler.
S La piedra está hoy en un museo de Madrid. | N || Teksten sier ikke hvor steinen er. (Den er på museet ved siden av tempelet i Mexico by.)

# Dos nombres para un mismo día
~ la fiesta nacional = nasjonaldagen · el desfile = paraden · la resistencia = motstanden · celebrar = feire
El 12 de octubre es la fiesta nacional de España. Hay un desfile en Madrid y no hay clase. Es el día en que Colón llegó a América.

En muchos países de América Latina el mismo día tiene otro nombre. En 2010, por ejemplo, Argentina lo llamó Día del Respeto a la Diversidad Cultural. En otros lugares se habla de la resistencia de los pueblos indígenas.

En la clase de Lucía hablaron del tema. «Yo solo pensaba en el día libre», dijo un compañero. La profesora contestó: «Claro. Pero alguien decidió que ese día es libre. ¿Quién, y por qué ese día?». Nadie respondió. Fue un buen silencio.
V ¿Qué pasó un 12 de octubre? | Colón llegó a América. | Lucía empezó las clases. | México ganó una guerra. | Franco murió. || <Es el día en que Colón llegó a América.>
S En 2010 Argentina eligió el mismo nombre que España. | F || Navnet ble <Día del Respeto a la Diversidad Cultural>, dagen for respekt for kulturelt mangfold. Hva dagen bør hete, er det fremdeles uenighet om.
V ¿Qué hacen en Madrid? | un desfile | una huelga | una carrera | un mercado || <Hay un desfile en Madrid.>
V ¿Por qué no todos celebran el día de la misma manera? | Porque para muchos pueblos empezó algo muy malo. | Porque Colón no era español y no le gustaban nada las fiestas. | Porque hace frío. | Porque no conocen la fecha. || For urfolk ble 1492 starten på erobring, sykdom og tvang.
V «Fue un buen silencio.» ¿Qué quiere decir? | Los alumnos estaban pensando. | Los alumnos dormían. | La profesora estaba enfadada. | La clase terminó antes. || Stillheten var god fordi spørsmålet virket.`);
ferd({ id: "es10-historie", kap: "Den spansktalende verden", navn: "Historien", ikon: "1492", om: "Al-Andalus, aztekerne og inkaene, erobringen, koloniene og frigjøringen.",
  forklar: () => [
    { t: "Fra 711 til 1492 var hele eller deler av Den iberiske halvøya under muslimsk styre. Området ble kalt **al-Andalus**. Muslimer, jøder og kristne levde side om side, noen ganger i fred og noen ganger ikke.", f: F.bilde("es-alhambra", { alt: "Borgen Alhambra i Granada" }) },
    { t: "Spor i språket: Flere tusen spanske ord kommer fra arabisk.", f: tab([["Spansk", "Norsk"], ["<el azúcar>", "sukker"], ["<el aceite>", "olje"], ["<la almohada>", "pute"], ["<ojalá>", "forhåpentligvis, måtte det skje"]]) },
    { t: "I Amerika fantes det store samfunn lenge før 1492. **Mayaene** hadde byer, skrift og kalender, **aztekerne** (<los mexicas>) styrte fra Tenochtitlan, og **inkaene** hadde et rike med veier gjennom hele Andesfjellene.", f: F.bilde("es-machu", { alt: "Ruinbyen Machu Picchu" }) },
    { t: "Erobringen var brutal. Krig, tvangsarbeid og først og fremst sykdommer fra Europa tok livet av millioner. Mennesker fra Afrika ble gjort til slaver og fraktet til koloniene.", f: F.tidslinje([[1492, "Columbus kommer til Karibia"], [1521, "Tenochtitlan faller"], [1533, "Atahualpa henrettes"], [1821, "Mexico er fritt"], [1898, "Spania mister Cuba"]], { perioder: [[1521, 1821, "spanske kolonier", "oransje"]] }) },
    { t: "Mellom 1810 og 1825 ble de fleste landene selvstendige. **Simón Bolívar** (blått på kartet) og **José de San Martín** (grønt) ledet hver sin hær. I Peru (lilla) var begge med.", f: F.kart("soramerika", { farg: { VE: "bla", CO: "bla", EC: "bla", BO: "bla", PE: "lilla", AR: "gronn", CL: "gronn" }, navn: ["VE", "CO", "PE", "AR", "CL", "BO"], alt: "Kart over Sør-Amerika" }) },
    { t: "Når du forteller om dette på spansk, trenger du indefinido om hendelsene (<Colón llegó en 1492>) og imperfecto om hvordan det var (<vivían en ciudades grandes>). Velg ord med omtanke: <llegó a América>, ikke <descubrió América>." }
  ],
  oppgave: grader([[forst(HIS, 0, 14), HIO.par(4), forst(HIS, 0, 14), HIO.b], [av(HIS), HIO.par(5), HIP.par(4), medArk(HIT)], [av(HIS), HIP.b, HIO.a, medArk(HIT)], [av(HIS), av(HIS), HIP.a, medArk(HIT)], [av(HIS), av(HIS), HIP.par(6), medArk(HIT)]]) });

/* ==================== Kunst ==================== */
const KUN = spm(`E es-sagrada | Hvem tegnet denne kirken i Barcelona? | <Antoni Gaudí> | <Pablo Picasso> | <Diego Velázquez> | <Francisco de Goya> || <La Sagrada Família>. Byggingen begynte i 1882, og Gaudí tok over året etter.
v Hvor kom Frida Kahlo fra? | Mexico | Spania | Argentina | Peru || Hun ble født i Coyoacán, som i dag er en del av Mexico by, i 1907.
K Trykk på landet der Frida Kahlo levde. | mellomamerika | MX || Hjemmet hennes, <La Casa Azul>, er museum i dag.
v Hva malte Frida Kahlo mange av? | selvportretter | havbilder | kart | kirker || Omtrent en tredel av maleriene hennes er selvportretter. På spansk: <autorretratos>.
v I hvilken by ble Pablo Picasso født? | <Málaga> | <Barcelona> | <Madrid> | <París> || I 1881. Han bodde det meste av det voksne livet i Frankrike.
v Hva handler Picassos <Guernica> om? | bombingen av en by under borgerkrigen | en stor vårfest i barndomsbyen Málaga | en tyrefekter | et sjøslag || Tyske og italienske fly bombet den baskiske byen Gernika 26. april 1937.
v Hvilke farger er <Guernica> malt i? | svart, hvitt og grått | rødt og gult | blått og grønt | alle regnbuens farger || Det kan minne om et avisfoto. Bildet er nesten åtte meter bredt.
v Hvor henger <Guernica>? | i Museo Reina Sofía i Madrid | i Louvre-museet i Paris | i Bilbao | i Gernika || Det var lenge i New York. Picasso ville ikke at det skulle til Spania før det var demokrati, og det kom i 1981.
v Hvem malte <Las Meninas>? | <Diego Velázquez> | <Pablo Picasso> | <Salvador Dalí> | <Joan Miró> || Malt i 1656. Det henger i Prado-museet i Madrid.
v Hvem ser vi med pensel i hånda i <Las Meninas>? | maleren selv | kongen | prinsessen | en av hoffdamene || Velázquez malte seg selv inn i bildet, foran et stort lerret. Kongen og dronningen ser vi bare i speilet.
v Hva heter kunstretningen Picasso var med på å starte? | kubismen | impresjonismen | barokken | surrealismen || Sammen med Georges Braque, rundt 1907. Tingene vises fra flere sider på én gang.
v Salvador Dalí malte klokker som smelter. Hvilken retning tilhørte han? | surrealismen | kubismen | realismen | barokken || Surrealistene hentet bilder fra drømmer. Dalí ble født i Figueres i Katalonia i 1904.
v Hva skildrer Goyas <El tres de mayo en Madrid>? | soldater som henretter spanjoler | en vårfest på torget i Madrid | en bryllupsfrokost | et tyreløp || Napoleons soldater skjøt opprørere i 1808. Goya malte bildet i 1814.
v Hva skjedde med Goya da han var i førtiårene? | Han ble døv etter en alvorlig sykdom | Han vant en krig | Han flyttet til Mexico med familien | Han sluttet å male || Bildene hans ble mørkere etterpå. De siste, <las pinturas negras>, malte han rett på veggene hjemme.
v Hva er <trencadís>, som Gaudí brukte i Park Güell? | mosaikk av knuste fliser | smijern | glassmaleri | treskjæring || Fliser og glass som ellers ville blitt kastet, dekker benker og tak.
v Hvor hentet Gaudí mange av formene sine fra? | naturen | romerske veier | flymotorer | Frida Kahlo || Søylene i Sagrada Família ligner trær som deler seg i greiner.
A Hvor mange år gikk det fra byggingen av Sagrada Família startet i 1882, til det høyeste tårnet stod ferdig utvendig i 2026? | 144 | år || 2026 − 1882 = 144. Kirken er 172,5 meter høy, og det er fremdeles arbeid igjen.
v Hvordan døde Gaudí i 1926? | Han ble påkjørt av en trikk | Han falt ned fra et tårn på kirken | Han døde i borgerkrigen | Han druknet || Han var så enkelt kledd at ingen kjente ham igjen med en gang.
v Diego Rivera er kjent for <murales>. Hva er det? | store veggmalerier | små skulpturer | korte dikt | keramikk || Etter revolusjonen i Mexico fikk kunstnere i oppdrag å fortelle historien på veggene i offentlige bygninger, så alle kunne se den.
v Hva kjennetegner figurene til Fernando Botero fra Colombia? | De er runde og store | De er helt tynne | De har ingen ansikter | De er laget av glass || Botero (1932–2023) sa at han malte volum, ikke tykke mennesker.
C Hvem kommer fra hvor? | España: Goya ; Velázquez ; Gaudí / México: Frida Kahlo ; Diego Rivera / Colombia: Fernando Botero || Kahlo og Rivera var gift, og ble gift på nytt etter en skilsmisse.
R Hvem ble født først? | <Diego Velázquez> / <Francisco de Goya> / <Antoni Gaudí> / <Pablo Picasso> / <Frida Kahlo> || 1599, 1746, 1852, 1881 og 1907.
s <Guernica> forteller nøyaktig hva som skjedde, som et foto. | F || Picasso viser lidelsen med symboler: en hest, en okse, en mor med et dødt barn. Hva symbolene betyr, er folk uenige om.
s Frida Kahlo var alltid like berømt som i dag. | F || Mens hun levde, var hun mindre kjent enn mannen, Diego Rivera. Hun ble verdensberømt flere tiår etter at hun døde i 1954.
V ¿Qué significa «naturaleza muerta»? | un cuadro de cosas, por ejemplo frutas | un cuadro de un animal muerto en el campo | un museo de ciencias | un paisaje de invierno || Det norske ordet er «stilleben».
V Quieres describir un cuadro. ¿Cómo empiezas? | En el cuadro se ve a una mujer. | El cuadro come una mujer en la mesa. | Me duele el cuadro. | La mujer vende el museo. || <Se ve> = man ser.
V «Al fondo hay una puerta abierta.» ¿Dónde está la puerta? | detrás de todo | delante de todo | a la izquierda | en el suelo || <Al fondo> = i bakgrunnen. <En primer plano> = i forgrunnen.
G Beskriv et maleri. | En primer [plano|piso|plan] hay dos niños. Al [fondo|final de|suelo] se ven las montañas. Los colores [son|están|hay] fríos. || <En primer plano, al fondo>, og <ser> om egenskaper.
G Fyll ut om Frida Kahlo. Bruk fortid. | Frida Kahlo [nació|nacía|nace en] en 1907. De niña [quería|quiso a|quiere] ser médica. En 1925 [sufrió|sufría|sufre] un accidente de autobús. || Hendelsene står i indefinido, bakgrunnen (<quería>) i imperfecto.
G Fyll ut om Picasso. Bruk fortid. | Picasso [pintó|pintaba|pinta] el *Guernica* en 1937. En aquella época [vivía|vivió a|vive] en París. || Fullført verk: <pintó>. Bakgrunn: <vivía>.
W Bygg setningen: «Jeg liker fargene i dette maleriet.» | Me gustan los colores de este cuadro. | gusta || <Los colores> er flertall, derfor <gustan>.
W Bygg setningen: «Maleriet ble malt i Madrid.» | El cuadro fue pintado en Madrid. / El cuadro se pintó en Madrid. | pintaba || <Fue pintado> = ble malt.
T Oversett: «Jeg synes maleriet er trist.» | Creo que el cuadro es triste. / Pienso que el cuadro es triste. / Me parece que el cuadro es triste. / El cuadro me parece triste. / Me parece triste el cuadro. / Me parece un cuadro triste. / Opino que el cuadro es triste. / Para mí, el cuadro es triste. / En mi opinión, el cuadro es triste. / Encuentro triste el cuadro. / Creo que la pintura es triste. / Pienso que la pintura es triste. / Me parece que la pintura es triste. / La pintura me parece triste. / Me parece triste la pintura. / Creo que es un cuadro triste. || <Me parece triste> er den vanligste måten å si hva man synes på.
M Trykk på setningen som er en **mening**. | Goya nació en 1746. / El cuadro está en el Prado. / Es el cuadro más triste del mundo. / Velázquez pintó a la familia real. | 2 || Du får gjerne mene det, men da bør det stå <para mí> foran.`).map(x => x.replace(/\*Guernica\*/g, "Guernica"));
const KUO = PAR(parbank(`el cuadro = maleriet
el pintor, la pintora = maleren
el retrato = portrettet
el autorretrato = selvportrettet
la escultura = skulpturen
la obra = verket
el pincel = penselen
el color = fargen
la exposición = utstillingen
el edificio = bygningen
el arquitecto = arkitekten
la torre = tårnet
al fondo = i bakgrunnen
en primer plano = i forgrunnen
la luz = lyset
la sombra = skyggen
el dibujo = tegningen
el paisaje = landskapet`), { par: "Koble ordene om kunst.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const KUG = GR(gruppebank(`Frida Kahlo | mange selvportretter ; <La Casa Azul> ; bussulykken i 1925 ; Mexico
Pablo Picasso | <Guernica> ; kubismen ; født i Málaga ; det meste av livet i Frankrike
Antoni Gaudí | <Sagrada Família> ; Park Güell ; mosaikk av knuste fliser ; påkjørt av en trikk
Diego Velázquez | <Las Meninas> ; hoffmaler på 1600-tallet ; født i Sevilla ; malte seg selv ved siden av prinsessen
Francisco de Goya | <El tres de mayo en Madrid> ; <las pinturas negras> ; ble døv ; Napoleons tid`), { sorter: "Hvem hører det til? Sorter.", hvilke: "Hva passer til **#**?" }, "Begynn med verket du kjenner best.", true);
const KUT = tekster(`# Una casa azul
~ el yeso = gipsen · el espejo = speilet · la cama = senga · soñar = drømme
Frida Kahlo tenía dieciocho años cuando un tranvía chocó contra su autobús. Pasó meses en la cama, con todo el cuerpo en yeso. Sus padres le pusieron un espejo encima de la cama, y Frida empezó a pintar lo que veía: a ella misma.

Pintó flores, monos, sangre y sueños, aunque ella decía que no pintaba sueños, sino su propia realidad. Casi siempre llevaba ropa tradicional mexicana y flores en el pelo.

Su casa de Coyoacán es azul por fuera y está llena de colores por dentro. Hoy es uno de los museos más visitados de la ciudad. Compra la entrada con tiempo.
V ¿Por qué estaba Frida en la cama? | Porque tuvo un accidente. | Porque era perezosa. | Porque pintaba de noche. | Porque no tenía casa. || En trikk kolliderte med bussen hun satt på.
V ¿Para qué era el espejo? | para poder verse | para ver la televisión | para ver la calle | para el médico || Slik kunne hun male seg selv.
S Frida decía que pintaba sus sueños. | F || Hun sa det motsatte: <no pintaba sueños, sino su propia realidad>.
F ¿Qué hay en sus cuadros, según el texto? | flores ; monos ; sangre | aviones ; barcos || Teksten nevner blomster, aper, blod og drømmer.
V «Compra la entrada con tiempo.» ¿Por qué lo dice? | Porque hay mucha gente. | Porque es muy barata. | Porque el museo no tiene puerta. | Porque cierra siempre. || Museet er et av de mest besøkte i byen. <Con tiempo> = i god tid.

# Una niña en el centro
~ la infanta = den spanske prinsessen · el espejo = speilet · el lienzo = lerretet
Las Meninas es un cuadro raro. En el centro está la infanta Margarita, de cinco años, con un vestido enorme. A su lado hay dos chicas que la cuidan, y a la derecha un perro grande que quiere dormir.

A la izquierda está el pintor, Velázquez, delante de un lienzo gigante. ¿Qué está pintando? No lo sabemos, porque vemos el lienzo por detrás. Al fondo hay un espejo pequeño, y en él se ve a los reyes.

Entonces, ¿dónde están los reyes? Quizás están donde estás tú. Desde 1656 todo el que mira el cuadro ocupa su lugar. No está mal para un martes en el museo.
V ¿Quién está en el centro del cuadro? | la infanta Margarita | el pintor | el rey | un perro || <En el centro está la infanta Margarita.>
V ¿Dónde está el pintor? | a la izquierda | a la derecha | en el espejo | en el suelo || <A la izquierda está el pintor.>
S Sabemos qué está pintando Velázquez en el lienzo. | F || Vi ser bare baksiden av lerretet.
V ¿Dónde se ve a los reyes? | en el espejo | al lado del perro | en la puerta | delante de la infanta || <Al fondo hay un espejo pequeño.>
V «Todo el que mira el cuadro ocupa su lugar.» ¿El lugar de quién? | de los reyes | del perro | de Velázquez | del museo || Du står der kongeparet kan ha stått. Derfor er bildet så mye diskutert.`);
ferd({ id: "es10-kunst", kap: "Den spansktalende verden", navn: "Kunst og arkitektur", ikon: "🎨", om: "Velázquez, Goya, Picasso, Frida Kahlo og Gaudí, og å snakke om et bilde.",
  forklar: () => [
    { t: "Fem navn du bør kjenne:", f: tab([["Hvem", "Når", "Kjent for"], ["<Diego Velázquez>", "1599–1660", "<Las Meninas>"], ["<Francisco de Goya>", "1746–1828", "<El tres de mayo en Madrid>"], ["<Antoni Gaudí>", "1852–1926", "<Sagrada Família>"], ["<Pablo Picasso>", "1881–1973", "<Guernica>"], ["<Frida Kahlo>", "1907–1954", "selvportretter"]]) },
    { t: "Gaudí lot seg inspirere av naturen. I Sagrada Família er søylene som trær. Kirken har vært under bygging siden 1882.", f: F.bilde("es-sagrada", { alt: "Kirken Sagrada Família i Barcelona" }) },
    { t: "Kunst kan være protest. Picasso malte <Guernica> i 1937, etter at tyske og italienske fly hadde bombet den baskiske byen Gernika under borgerkrigen. Goya hadde gjort noe lignende over hundre år tidligere." },
    { t: "Slik snakker du om et bilde:", f: bokser([["Hva er det?", "<Es un cuadro de Frida Kahlo.>", "bla"], ["Hvor er tingene?", "<En primer plano … Al fondo … A la izquierda …>", "gronn"], ["Hvordan er det?", "<Los colores son fuertes.>", "oransje"], ["Hva synes du?", "<Me parece triste, porque …>", "lilla"]]) },
    { t: "Om livet til en kunstner bruker du begge fortidene: <Nació en 1907> og <pintó> (hendelser), <vivía en una casa azul> (bakgrunn)." }
  ],
  oppgave: grader([[forst(KUN, 0, 12), KUO.par(4), KUO.b, KUG.sorter(2, 3)], [forst(KUN, 0, 20), KUO.par(5), KUG.sorter(3, 2), medArk(KUT)], [av(KUN), KUG.hvilke, KUO.a, medArk(KUT)], [av(KUN), av(KUN), KUG.hvilke, medArk(KUT)], [av(KUN), av(KUN), KUG.hvilke, medArk(KUT)]]) });

/* ==================== Litteratur, film og musikk ==================== */
const KLT = spm(`E es-flamenco | Hvor hører denne dansen og musikken særlig til? | Andalucía | Galicia | Mexico | Chile || Flamenco vokste fram i Andalucía, sør i Spania. Romfolk har hatt mye å si for den.
E es-tango | Hvilken dans er dette? | <el tango> | <el flamenco> | <la cumbia> | <la sardana> || Tangoen oppstod sent på 1800-tallet i Buenos Aires og Montevideo.
K Trykk på landet der cumbia kommer fra. | soramerika | CO || Cumbia fra Colombia har røtter fra Afrika, urfolk og Europa. I dag har mange land sin egen variant.
v Hvem skrev <Don Quijote de la Mancha>? | <Miguel de Cervantes> | <Gabriel García Márquez> | <Isabel Allende> | <Pablo Neruda> || Første del kom i 1605 og andre del i 1615.
v Hva kjemper Don Quijote mot fordi han tror de er kjemper? | vindmøller | trær | skip | hester || Han har lest så mange ridderromaner at han tror han er ridder.
v Hva heter den trofaste følgesvennen til Don Quijote? | <Sancho Panza> | <Rocinante> | <Dulcinea> | <Andrés> || <Panza> betyr mage. <Rocinante> er hesten.
v Hvor kom forfatteren Gabriel García Márquez fra? | Colombia | Spania | Mexico | Argentina || Han fikk Nobelprisen i litteratur i 1982 og er mest kjent for <Cien años de soledad> (1967).
v Hva kalles litteratur der det overnaturlige er helt hverdagslig? | magisk realisme | science fiction | krim | biografi || Hos García Márquez kan det regne i flere år uten at noen stopper opp og undrer seg.
v Hvem var den første fra Latin-Amerika som fikk Nobelprisen i litteratur? | <Gabriela Mistral> | <Pablo Neruda> | <Octavio Paz> | <Isabel Allende> || Den chilenske dikteren fikk prisen i 1945. Hun var også lærer.
v Pablo Neruda ga ut <Veinte poemas de amor y una canción desesperada> som nittenåring. Hva slags bok er det? | en diktsamling | en krimbok | en kokebok | en reiseguide || <Poemas> = dikt. Neruda var fra Chile og fikk Nobelprisen i 1971.
v Hvem skrev skuespillet <La casa de Bernarda Alba>? | <Federico García Lorca> | <Miguel de Cervantes> | <Jorge Luis Borges> | <Pablo Neruda> || Lorca ble drept av Francos støttespillere i 1936, helt i begynnelsen av borgerkrigen.
v Isabel Allende skrev <La casa de los espíritus>. Hva betyr tittelen? | Åndenes hus | Huset på fjellet | Spritbutikken | Den gale familien || <Espíritu> = ånd. Boka kom i 1982 og følger en familie gjennom flere generasjoner.
v Jorge Luis Borges fra Argentina er mest kjent for … | korte, finurlige fortellinger | tegneserier | romaner på tusen sider | sangtekster || Labyrinter, speil og uendelige biblioteker går igjen hos Borges.
v <El laberinto del fauno> er en film av Guillermo del Toro. Hvor og når foregår handlingen? | i Spania like etter borgerkrigen | i Mexico i dag | i Peru på 1500-tallet | på Cuba på 1800-tallet || Regissøren er fra Mexico, men filmen (2006) foregår i Spania i 1944. Den er for voksne og ungdom, ikke for barn.
v Alfonso Cuaróns film <Roma> (2018) har navn etter … | en bydel i Mexico by | hovedstaden i Italia | en hund | en elv || <Colonia Roma>. Filmen er i svart-hvitt og handler om en familie og husarbeideren Cleo.
v Hvem er regissøren bak <Volver> og mange andre spanske filmer med sterke kvinneroller? | <Pedro Almodóvar> | <Guillermo del Toro> | <Alfonso Cuarón> | <Diego Velázquez> || <Volver> (2006) betyr «å vende tilbake».
v Hvilket instrument er typisk for tango? | <el bandoneón> | <el arpa> | <la gaita> | <las castañuelas> || Et slags trekkspill som kom fra Tyskland.
v Hvilket lite strengeinstrument er typisk for Andesfjellene? | <el charango> | <la batería> | <el piano> | <la trompeta> || Det har vanligvis ti strenger.
v Hva er en <cajón>? | en trommekasse man sitter på | en liten fløyte | en harpe | en type gitar || Den kommer fra den svarte befolkningen i Peru, og brukes nå også i flamenco.
v Hvem spiller typisk trompet, fiolin og <guitarrón> i Mexico? | et mariachi-orkester | en flamencotrio | et tangoorkester | et symfoniorkester || Mariachi kommer fra den vestlige delen av Mexico.
v Hvor vokste reggaetón fram på 1990-tallet? | i Panama og Puerto Rico | i Galicia | i Argentina | i Bolivia || Den bygger på reggae og dancehall fra Jamaica, sunget og rappet på spansk.
v Violeta Parra fra Chile skrev <Gracias a la vida>. Hva betyr tittelen? | Takk til livet | Livet er gratis | Farvel til livet | Et morsomt liv || Sangen er sunget inn av artister over hele verden.
v Hva er en <telenovela>? | en tv-serie med mange episoder og store følelser | en roman man leser på mobilen, ett kapittel om dagen | en nyhetssending | en dokumentar || Mange såpeserier fortsetter i årevis, men en <telenovela> har en slutt, ofte etter noen måneder.
C Bok, film eller musikk? | libro: Don Quijote ; Cien años de soledad ; Ficciones / película: Volver ; El laberinto del fauno ; Roma / música: Gracias a la vida ; la cumbia ; el tango || Er du usikker, så begynn med filmene: Du har nettopp lest om regissørene.
C Hvem kommer fra hvor? | Chile: Pablo Neruda ; Violeta Parra ; Gabriela Mistral / España: Miguel de Cervantes ; Pedro Almodóvar / México: Guillermo del Toro ; Alfonso Cuarón || Tre land med mye å by på.
V ¿Qué es un cuento? | una historia corta | una cuenta del restaurante | una canción larga | un actor || <El cuento> = novelle eller eventyr. <La cuenta> = regningen.
V ¿Quién dirige una película? | el director | el dibujante | el lector | el cantante || <Dirigir> = regissere, lede. <El director, la directora>.
V «La película está basada en una novela.» ¿Qué fue primero? | el libro | la película | la música | el premio || <Estar basado en> = være basert på.
V Te preguntan: «¿De qué trata el libro?» ¿Qué contestas? | Trata de una familia de Chile. | Trata muy bien a sus hijos. | Tiene doscientas páginas y una portada roja. | Es de mi hermana mayor. || <Tratar de> = handle om.
G Fyll ut omtalen. | La novela [trata|se trata a|trato] de un hombre que lee demasiado. Los personajes [son|están|hay] divertidos y el final me [gustó|gusté|gustaron] mucho. || <Tratar de>, <ser> om egenskaper, og <me gustó> fordi <el final> er entall.
G Fyll ut om Cervantes. Bruk fortid. | Cervantes [escribió|escribía|escribe] la primera parte en 1605. Antes [había sido|fue siendo|es] soldado y [tenía|tuvo que|tiene] una mano herida. || Hendelsen i indefinido. <Había sido> = hadde vært.
R Skriv en omtale. Sett delene i rekkefølge. | He visto una película mexicana que se llama «Roma». / Trata de una mujer que trabaja en casa de una familia. / Lo que más me gustó fueron las imágenes. / Pero el principio es un poco lento. / La recomiendo a todos los que tienen paciencia. || Tittel, handling, det gode, det mindre gode, anbefaling.
M Trykk på setningen som **røper slutten**. Den bør ikke være med i en omtale. | La historia tiene lugar en México. / La actriz principal es fantástica. / Al final el hermano es el ladrón. / Me gustó mucho la música. | 2 || <El ladrón> = tyven. Skriv heller: <El final es una sorpresa.>
T Oversett: «Boka handler om en familie.» | El libro trata de una familia. / El libro trata sobre una familia. / La novela trata de una familia. / El libro habla de una familia. / El libro es sobre una familia. / La novela trata sobre una familia. / El libro cuenta la historia de una familia. / El libro va de una familia. / El libro va sobre una familia. || <Tratar de> eller <tratar sobre>.
T Oversett: «Jeg likte filmen.» | Me gustó la película. / La película me gustó. / Me ha gustado la película. / La película me ha gustado. / Me gustó la peli. / Me gustó el film. || <Me gustó>: Det er filmen som er subjekt.
W Bygg: «Det jeg likte best, var musikken.» | Lo que más me gustó fue la música. | gusté || <Lo que más me gustó> er et uttrykk du kan bruke i alle omtaler.`);
const KLO = PAR(parbank(`la novela = romanen
el cuento = novellen, eventyret
el poema = diktet
el escritor, la escritora = forfatteren
el personaje = rollefiguren
la obra de teatro = skuespillet
el director, la directora = regissøren
el guion = manuset
la escena = scenen
la letra = sangteksten
el premio = prisen (en utmerkelse)
el final = slutten
el público = publikum
los subtítulos = undertekstene
el argumento = handlingen (i en fortelling)
la canción = sangen
el actor, la actriz = skuespilleren
la portada = forsiden`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const KLP = PAR(parbank(`Miguel de Cervantes = <Don Quijote de la Mancha> || Roman, 1605 og 1615.
Gabriel García Márquez = <Cien años de soledad> || Roman, 1967.
Isabel Allende = <La casa de los espíritus> || Roman, 1982.
Federico García Lorca = <La casa de Bernarda Alba> || Skuespill, skrevet i 1936.
Pablo Neruda = <Veinte poemas de amor y una canción desesperada> || Dikt, 1924.
Jorge Luis Borges = <Ficciones> || Fortellinger, 1944.
Violeta Parra = <Gracias a la vida> || Sang fra 1960-tallet.
Pedro Almodóvar = <Volver> || Film, 2006.
Guillermo del Toro = <El laberinto del fauno> || Film, 2006.
Alfonso Cuarón = <Roma> || Film, 2018.`), { par: "Koble kunstneren til verket.", a: "Hvem står bak dette verket?", b: "Hva har denne personen laget?" }, "ab", "Ta dem du er sikker på først, og bruk det som blir igjen.");
const KLX = tekster(`# El caballero y los gigantes
~ el caballero = ridderen · el gigante = kjempen · el molino de viento = vindmøllen · la lanza = lansen · las aspas = møllevingene
Don Quijote ha leído tantos libros de caballeros que ya no distingue la fantasía de la realidad. Un día ve treinta o cuarenta molinos de viento y grita: «¡Gigantes!».

Sancho Panza, que va detrás en su burro, le dice que son molinos. Don Quijote no escucha. Ataca con su lanza, el viento mueve las aspas, y caballero y caballo acaban en el suelo.

Más de cuatrocientos años después, en español se dice «luchar contra molinos de viento» cuando alguien lucha contra un enemigo que no existe. Sancho, por cierto, tenía razón. Sancho tiene razón muchas veces, pero su nombre no está en la portada.
V ¿Por qué cree Don Quijote que ve gigantes? | Porque ha leído demasiados libros. | Porque es de noche. | Porque Sancho se lo dice. | Porque los molinos hablan. || <Ha leído tantos libros … que ya no distingue …>
V ¿Quién sabe que son molinos? | Sancho | el caballo | un gigante | nadie || <Le dice que son molinos.>
V ¿Cómo termina el ataque? | Don Quijote se cae. | Don Quijote gana. | Los molinos se rompen. | Sancho pelea también. || <Caballero y caballo acaban en el suelo.>
S Sancho va a caballo. | F || <En su burro>, på eselet sitt.
V ¿Qué significa hoy «luchar contra molinos de viento»? | luchar contra algo imaginario | trabajar en un molino | ser muy fuerte | leer libros viejos || Mot en fiende som ikke finnes. På norsk sier vi også «å slåss mot vindmøller».
V ¿Qué piensa el autor del texto de Sancho? | que merece más reconocimiento | que es tonto y además muy lento | que es demasiado alto | que miente mucho || <Reconocimiento> = anerkjennelse. Navnet hans står ikke på forsiden.

# La canción del verano
~ el estribillo = refrenget · pegadizo = som setter seg · la letra = teksten · harto de = lei av · la boda = bryllupet
En España, cada año hay una «canción del verano». Nadie la elige oficialmente, pero todo el mundo sabe cuál es: la que suena en la playa, en el coche, en las fiestas del pueblo y en el supermercado.

Normalmente tiene un ritmo fácil, un baile que hasta tu tío puede hacer y un estribillo pegadizo. No importa si la letra es buena. Mejor si no lo es: así se aprende antes.

En julio todos la cantan. En agosto todos están hartos de ella. Y diez años más tarde suena en una boda, y todos corren a bailar.
V ¿Quién elige la canción del verano? | nadie oficialmente | la radio | el rey | los supermercados || <Nadie la elige oficialmente.>
F ¿Dónde suena la canción? | en la playa ; en el supermercado ; en el coche | en el hospital ; en el examen || Teksten nevner stranda, bilen, bygdefestene og butikken.
V ¿Cómo es el estribillo? | Se recuerda fácilmente. | Es muy largo y triste. | Está en inglés. | No existe. || <Pegadizo> = som setter seg.
S A la gente todavía le encanta la canción en agosto. | F || <En agosto todos están hartos de ella.>
V ¿Por qué corren todos a bailar diez años después? | Porque les trae recuerdos. | Porque es una canción nueva. | Porque llueve. | Porque es obligatorio. || Teksten sier det ikke rett ut: Minner gjør en slitt sang god igjen.`);
ferd({ id: "es10-kultur", kap: "Den spansktalende verden", navn: "Litteratur, film og musikk", ikon: "🎬", om: "Fra Don Quijote til reggaetón, og å fortelle om noe du har lest, sett eller hørt.",
  forklar: () => [
    { t: "<Don Quijote> av **Miguel de Cervantes** (1605 og 1615) blir ofte kalt den første moderne romanen. En mann leser for mange ridderbøker og drar ut for å bli ridder selv.", f: prat([["Quijote", "¡Gigantes!"], ["Sancho", "Son molinos de viento, señor."]], ["Kjemper!", "Det er vindmøller, herre."]) },
    { t: "Flere forfattere fra Latin-Amerika har fått Nobelprisen i litteratur. Fire av dem:", f: tab([["Hvem", "Land", "År"], ["<Gabriela Mistral>", "Chile", "1945"], ["<Pablo Neruda>", "Chile", "1971"], ["<Gabriel García Márquez>", "Colombia", "1982"], ["<Octavio Paz>", "Mexico", "1990"]]) },
    { t: "Musikken forteller hvem som har møttes. **Flamenco** kommer fra Andalucía, **tango** fra Buenos Aires og Montevideo. **Cumbia** (Colombia) og **son** (Cuba) har røtter i flere verdensdeler.", f: F.bilde("es-tango", { alt: "To som danser tango" }) },
    { t: "Slik forteller du om en bok, film eller sang:", f: bokser([["Hva?", "<Es una película de Alfonso Cuarón.>", "bla"], ["Om hva?", "<Trata de una familia.>", "gronn"], ["Mening", "<Me gustó mucho, porque …>", "oransje"], ["Til hvem?", "<La recomiendo a …>", "lilla"]]) },
    { t: "Ord du får bruk for: <el personaje> (rollefiguren), <el final> (slutten), <la letra> (sangteksten). Og røp aldri <el final> for en som ikke har sett filmen." }
  ],
  oppgave: grader([[forst(KLT, 0, 12), KLO.par(4), KLO.b], [forst(KLT, 0, 22), KLO.par(5), KLP.par(4), medArk(KLX)], [av(KLT), KLO.a, KLP.b, medArk(KLX)], [av(KLT), av(KLT), KLP.a, medArk(KLX)], [av(KLT), av(KLT), KLP.par(6), medArk(KLX)]]) });

/* ==================== Språkene ==================== */
const SPR = spm(`K Trykk på landet der guaraní er offisielt språk ved siden av spansk. | soramerika | PY || I Paraguay snakker de fleste guaraní, mange sammen med spansk.
K Trykk på landet i Sør-Amerika der portugisisk er hovedspråket. | soramerika | BR || Brasil. Derfor er ikke hele Sør-Amerika spansktalende.
v Hvor snakkes quechua? | i Andesfjellene | på Cuba | i Baskerland | i Uruguay || Særlig i Peru, Bolivia og Ecuador. I Peru oppga over 3,7 millioner i 2017 at det var førstespråket deres.
v Hvor snakkes náhuatl? | i Mexico | i Peru | i Argentina | i Galicia || Det var aztekernes språk. Over halvannen million snakket det i 2020.
v I hvilket område snakker folk <euskera>? | Baskerland og deler av Navarra | Galicia og deler av Asturias | Katalonia | Kanariøyene || Også i den franske delen av Baskerland.
v Hvilket språk er ikke i slekt med noe annet kjent språk? | baskisk (<euskera>) | katalansk (<catalán>) | galisisk (<gallego>) | spansk || Ingen har klart å vise at baskisk er i slekt med noe annet levende språk. Det var der før romerne kom.
v Hvilket språk ligner mest på galisisk? | portugisisk | baskisk | arabisk | quechua || Galisisk og portugisisk var ett språk i middelalderen.
v Hvilket språk snakkes i Katalonia ved siden av spansk? | katalansk | baskisk | galisisk | guaraní || Det snakkes også på Balearene og i Valencia, der det kalles <valenciano>.
v Hvor kommer spansk, katalansk og galisisk fra? | latin | arabisk | gresk | baskisk || Romerne tok med seg latin. Slik ble også fransk, italiensk og portugisisk til.
v Hva betyr <castellano>? | spansk | kastanje | katalansk | latin || Språket kommer fra kongeriket <Castilla>. I Spania og flere land i Sør-Amerika sier mange <castellano> i stedet for <español>.
v «Kaixo» betyr «hei». På hvilket språk? | baskisk | katalansk | galisisk | guaraní || X uttales som «sj». Takk heter «eskerrik asko».
v «Bon dia» betyr «god dag». På hvilket språk? | katalansk | baskisk | quechua | náhuatl || På spansk: <buenos días>. Du ser slektskapet.
v Hvilket språk kommer ordene <chocolate>, <tomate> og <aguacate> fra? | náhuatl | quechua | arabisk | baskisk || Vi bruker flere av dem på norsk også. <Aguacate> = avokado.
v Hvilket språk kommer <papa>, <cóndor> og <llama> fra? | quechua | náhuatl | latin | katalansk || <Papa> er potet i Latin-Amerika. I Spania sier de fleste <patata>.
v Orkan, hengekøye og kano: <huracán, hamaca, canoa>. Hvem lånte spanjolene ordene fra? | taínoene i Karibia | mayaene i Mexico | inkaene i Peru | araberne i Spania || Taínoene var blant de første Columbus møtte.
F Hva er offisielle språk i deler av Spania, i tillegg til spansk? | katalansk ; galisisk ; baskisk | portugisisk ; quechua || Grunnloven fra 1978 åpner for det. Aranesisk er også offisielt i Katalonia.
A Omtrent hvor mange millioner hadde spansk som morsmål i 2025? Rund av til nærmeste hundre millioner. | 500 | millioner || Instituto Cervantes regnet med omtrent 520 millioner.
v Omtrent hvor mange snakker spansk hjemme i USA? | 45 millioner | en halv million | ti millioner | 300 millioner || Tallet er fra 2024. Det er omtrent én av sju innbyggere.
v Hvorfor finnes det så mange spanske stedsnavn i USA, som <Los Ángeles> og <Las Vegas>? | Store områder var først spanske og så meksikanske | Navnene ble valgt fordi de høres vakre ut på engelsk | De ble valgt på nettet | Kongen av Spania kjøpte byene || California, Texas og flere andre områder var en del av Mexico til midten av 1800-tallet.
P Koble det amerikanske stedsnavnet til betydningen. | Nevada = snødekt / Florida = med blomster / Colorado = rødlig / Los Ángeles = englene || Se etter ord du kan: <nieve, flor, ángel>.
v Hva er <espanglish>? | en blanding av spansk og engelsk | et språk i Baskerland | dårlig engelsk uttale | engelsk skrevet baklengs || Mange tospråklige i USA veksler mellom språkene, ofte midt i en setning.
v I hvilket afrikansk land er spansk offisielt språk? | Ekvatorial-Guinea | Kenya | Egypt | Sør-Afrika || Landet var spansk koloni til 1968.
v Thiago fra Buenos Aires sier <vos tenés>. Hva sier Lucía i Sevilla? | <tú tienes> | <vosotros tenéis> | <ella tiene> | <yo tengo> || <Vos> er entall, du. Det brukes i Argentina, Uruguay og flere andre land.
v Mateo sier <ustedes comen> til vennene sine. Hva sier Lucía? | <vosotros coméis> | <tú comes> | <ellas comían> | <vos comés> || I Latin-Amerika er <ustedes> flertall av «du» for alle, også venner.
v <Casa> og <caza> uttales likt i Mexico. Hva kalles det? | <seseo> | <voseo> | <espanglish> | <tuteo> || C foran e og i, og z, uttales som s i hele Latin-Amerika, på Kanariøyene og i deler av Andalucía.
v Hva sier Camila i Bogotá om det Lucía kaller <ordenador>? | <computador> | <televisor> | <carro> | <celular> || I Colombia er <computador> vanlig, i Mexico <computadora>.
C Sorter ordene etter hvor de er vanligst. | España: el móvil ; el zumo ; el coche / América Latina: el celular ; el jugo ; el carro || De fleste forstår begge deler. Ingen av dem er mer riktig.
s Folk fra Spania og Mexico trenger tolk for å forstå hverandre. | F || Det er litt som norsk i ulike deler av landet: Uttale og noen ord er forskjellige, men de forstår hverandre fint.
s Quechua er en dialekt av spansk. | F || Quechua er ikke i slekt med spansk i det hele tatt. Det er egentlig en hel familie av nært beslektede språk.
s I flere land i Latin-Amerika ble barn tidligere straffet for å snakke urfolksspråket sitt på skolen. | V || Det skjedde også i Spania under Franco, og med samisk og kvensk i Norge.
V ¿Por qué es importante conservar una lengua? | Porque una lengua guarda una cultura. | Porque es obligatorio hablar tres lenguas. | Porque las lenguas pequeñas son más fáciles. | Porque así no hay que ir a clase. || <Guardar> = ta vare på. I et språk ligger fortellinger, navn og kunnskap.
V «Es bilingüe.» ¿Qué quiere decir? | que habla dos lenguas | que tiene dos casas | que viaja mucho | que no habla || <Bilingüe> = tospråklig. Prikkene over u viser at den skal uttales.
G Fyll ut. | En Paraguay mucha gente [habla|hablan|hablamos] dos lenguas. En Galicia los carteles [están|son|hay] en gallego y en castellano. || <La gente> er entall på spansk.
M Trykk på setningen som er **feil**. | El catalán viene del latín. / El euskera se habla en el norte de España. / El guaraní es la lengua de los aztecas. / En Brasil se habla portugués. | 2 || Aztekerne snakket náhuatl. Guaraní hører til i Paraguay og områdene rundt.
T Oversett: «I Paraguay snakker de guaraní.» | En Paraguay hablan guaraní. / En Paraguay se habla guaraní. / En Paraguay la gente habla guaraní. / Hablan guaraní en Paraguay. / La gente habla guaraní en Paraguay. / Se habla guaraní en Paraguay. || <Se habla> = man snakker, det snakkes.`);
const SPO = PAR(parbank(`la lengua = språket (og tunga)
la lengua materna = morsmålet
el idioma = språket (hankjønn)
bilingüe = tospråklig
el acento = aksenten, uttalen
la palabra = ordet
traducir = oversette
la traducción = oversettelsen
el origen = opprinnelsen
oficial = offisiell
los hablantes = språkbrukerne
el dialecto = dialekten
la minoría = mindretallet
conservar = bevare
desaparecer = forsvinne
prohibido = forbudt`), { par: "Koble ordene om språk.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const SPG = GR(gruppebank(`náhuatl | <chocolate> ; <tomate> ; <aguacate> ; <chile> || Aztekernes språk, fra Mexico.
quechua | <papa> (potet) ; <cóndor> ; <puma> ; <llama> || Fra Andesfjellene.
arabisk | <azúcar> ; <aceite> ; <almohada> ; <ojalá> || Fra tida med al-Andalus, 711–1492.
engelsk | <champú> ; <fútbol> ; <líder> ; <internet> || Nyere lånord, ofte med spansk skrivemåte.`), { sorter: "Hvilket språk har spansk lånt ordene fra? Sorter.", hvilke: "Hvilke ord kommer fra **#**?" }, "Hvor vokste planten, eller hvor levde dyret?", true);
const SPT = tekster(`# Dos lenguas en una casa
~ castigar = straffe · regañar = kjefte · las cartas = her: kortspill · el seguidor = følgeren · la crítica = her: kritikeren
En casa de Rosa, en Cusco, se hablan dos lenguas. Sus padres le hablan en español, pero su abuela solo le habla en quechua. Cuando la abuela era niña, los profesores castigaban a los alumnos que hablaban quechua. Por eso no se lo enseñó a sus hijos.

Con Rosa es diferente. «Me regaña en quechua, me cuenta historias en quechua y me gana a las cartas en quechua», dice Rosa.

Ahora Rosa hace vídeos cortos en los que enseña una palabra cada día. Tiene veinte mil seguidores y una sola crítica: su abuela dice que pronuncia fatal.
V ¿En qué lengua le habla su abuela? | en quechua | en español | en inglés | en guaraní || <Su abuela solo le habla en quechua.>
V ¿Por qué no enseñó quechua a sus hijos? | Porque en la escuela lo castigaban. | Porque se le olvidó. | Porque no tenía tiempo para enseñarles. | Porque vivía en España. || Lærerne straffet barn som snakket quechua. Hun ville ikke at barna skulle oppleve det samme.
S Los padres de Rosa hablan quechua con ella. | F || <Sus padres le hablan en español.>
V ¿Qué hace Rosa en sus vídeos? | Enseña palabras. | Cocina con su abuela. | Juega a las cartas. | Canta. || <Enseña una palabra cada día.>
V «Tiene una sola crítica.» ¿Quién la critica? | su abuela | sus seguidores | los profesores | sus padres || Bestemora synes uttalen er elendig.

# Un cartel en cuatro lenguas
~ el cartel = skiltet · parecerse a = ligne på · la contraseña = passordet · pasar por = være innom
Jonas viaja con su familia por España. En la pared de un hotel hay un cartel con la palabra «playa» en cuatro lenguas. Después de «playa» dice «platja», luego «praia» y al final «hondartza».

«Las primeras las entiendo», dice Jonas. «Se parecen a "playa". Pero la última… ¿es una palabra o una contraseña?»

Una señora se ríe. «Es euskera, mi lengua. Los romanos pasaron por mi tierra y no pudieron con ella. Tú tranquilo, yo tampoco entiendo el noruego.»
V ¿Qué está leyendo Jonas? | un cartel | un libro | un mapa | un menú || <Hay un cartel con la palabra «playa».>
V ¿Qué palabra es euskera? | hondartza | platja | praia | playa || «Platja» er katalansk, og «praia» er galisisk (og portugisisk).
V ¿Por qué entiende Jonas «platja» y «praia»? | Porque se parecen al español. | Porque se parecen al noruego. | Porque la señora se las traduce. | Porque las ha estudiado. || De tre språkene kommer fra latin.
S La señora habla noruego. | F || <Yo tampoco entiendo el noruego.>
V «Los romanos no pudieron con ella.» ¿Qué quiere decir? | que la lengua sobrevivió | que los romanos hablaban euskera | que los romanos eran débiles | que la señora es romana || Latin tok over nesten overalt, men ikke her. <Sobrevivir> = overleve.`);
ferd({ id: "es10-sprakene", kap: "Den spansktalende verden", navn: "Språkene i den spansktalende verden", ikon: "¿ñ?", om: "Quechua, guaraní, baskisk, katalansk, galisisk og spansk i USA.",
  forklar: () => [
    { t: "Spansk er morsmålet til omtrent 520 millioner mennesker (Instituto Cervantes, 2025). Men i nesten alle landene der spansk snakkes, finnes det **flere språk**." },
    { t: "I Spania er spansk (<castellano>) offisielt overalt. I noen områder er det ett språk til:", f: tab([["Språk", "Hvor", "Hilsen"], ["<catalán, valenciano>", "Katalonia, Balearene, Valencia", "Bon dia"], ["<gallego>", "Galicia", "Bos días"], ["<euskera>", "Baskerland, deler av Navarra", "Kaixo"]]) },
    { t: "I Latin-Amerika snakkes hundrevis av urfolksspråk. Blant de største er **quechua** (Andesfjellene), **guaraní** (Paraguay), **náhuatl** (Mexico) og **mayaspråkene** (Mexico og Guatemala).", f: F.kart("soramerika", { farg: { PE: "oransje", BO: "oransje", EC: "oransje", PY: "gronn" }, navn: ["PE", "BO", "EC", "PY"], alt: "Kart der Peru, Bolivia, Ecuador og Paraguay er fargelagt" }) },
    { t: "Ordene reiser. <Chocolate> og <tomate> kommer fra náhuatl, <papa> fra quechua og <azúcar> fra arabisk." },
    { t: "Spansk er ikke likt overalt, og ingen variant er den «riktige»:", f: tab([["Spania", "Mexico", "Argentina"], ["<tú tienes>", "<tú tienes>", "<vos tenés>"], ["<vosotros tenéis>", "<ustedes tienen>", "<ustedes tienen>"], ["<el móvil>", "<el celular>", "<el celular>"]]) },
    { t: "Mange språk har vært forbudt eller latterliggjort. Du kjenner det igjen fra Norge, der samiske og kvenske barn ikke fikk bruke språket sitt på skolen." }
  ],
  oppgave: grader([[forst(SPR, 0, 14), SPO.par(4), SPO.b], [forst(SPR, 0, 24), SPO.par(5), SPG.sorter(3, 2), medArk(SPT)], [av(SPR), SPO.a, SPG.hvilke, medArk(SPT)], [av(SPR), av(SPR), SPG.sorter(3, 3), medArk(SPT)], [av(SPR), av(SPR), SPG.hvilke, medArk(SPT)]]) });

/* ==================== Ungdom, skole og hverdag ==================== */
const SAM = spm(`v Hva kalles den obligatoriske ungdomsskolen i Spania? | <la ESO> | <la primaria> | <el bachillerato> | <la guardería> || <Educación Secundaria Obligatoria>, vanligvis fra 12 til 16 år.
v Hva kan spanske elever velge etter ESO, i tillegg til yrkesfag? | <el bachillerato> | <la primaria> | <la universidad> | <el recreo> || To år, vanligvis fra 16 til 18, og så eventuelt universitetet. Yrkesfag heter <Formación Profesional> (FP).
v På en prøve i Spania får man vanligvis fra 0 til 10. Hva må du ha for å stå? | 5 | 1 | 7 | 10 || <Un cinco> er nok: <un aprobado>. <Un suspenso> er stryk. I karakterboka på ESO står det ord, fra <insuficiente> (stryk) til <sobresaliente> (framragende).
v Når spiser mange familier i Spania den store lunsjen, <la comida>? | mellom klokka 14 og 15.30 | mellom klokka 10 og 11 | klokka 17 | klokka 12 || Middagen, <la cena>, kommer ofte først klokka 21 eller senere.
v Hva er <la sobremesa>? | tida man blir sittende og prate etter maten | den aller siste desserten på festen | en duk | en høflig unnskyldning || Vi har ikke noe eget norsk ord for det. Den kan vare lenger enn måltidet.
E es-pinata | Hva heter figuren barna slår i stykker på bursdager i Mexico? | <la piñata> | <la tarta> | <la maraca> | <la muñeca> || Den er full av godteri. Den som slår, har bind for øynene.
v Hva feirer man på en <fiesta de quince años>? | at en jente fyller femten | femten års ekteskap | at skoleåret er slutt | femten gode karakterer || Vanlig i Mexico og flere andre land i Latin-Amerika, med kjole, dans og mye familie. Noen velger heller en reise, eller ingenting.
v Hva spiser mange i Spania ved midnatt nyttårsaften? | tolv druer | tolv pannekaker | en hel paella | sjokoladekake || Én drue for hvert klokkeslag, <las doce uvas>. Det går fortere enn man tror.
E es-reyes | Når får mange barn i Spania gaver av disse tre? | 6. januar | 24. desember | 1. november | 31. oktober || <Los Reyes Magos>, de hellige tre konger. Mange får noe til jul også.
v Hvor mange etternavn har folk i Spania vanligvis? | to | ett | tre | ingen || Ett fra hver av foreldrene, og foreldrene velger rekkefølgen. Hvis Lucía heter Romero Gil, har hun ett navn fra hver.
v Når er det sommerferie i Argentina? | fra desember til februar | fra juni til august | i april | i oktober || Argentina ligger på den sørlige halvkulen. Jula kommer altså om sommeren.
v Fra hvilken alder kan ungdom stemme i Argentina? | 16 år | 18 år | 21 år | 14 år || Siden 2012 kan 16- og 17-åringer stemme hvis de vil. I Spania er grensen 18 (2026).
v Hva har mange elever i offentlige barneskoler i Argentina utenpå klærne? | en hvit frakk | en rød cape | en regnjakke | en fotballdrakt || <El guardapolvo blanco>. Tanken var at rik og fattig skulle se like ut.
v Hvorfor har mange skoler i Mexico elever i to skift, morgen og ettermiddag? | Da får flere elever plass | Elevene vil sove lenge | Det er for varmt om morgenen | Lærerne bor langt unna || <El turno matutino> og <el turno vespertino>. To skoler kan dele samme bygning.
v Hva betyr <hacer puente> når det gjelder fridager? | ta fri dagen mellom en helligdag og helga | bygge en bru på skolen i helga | jobbe ekstra | gå til skolen over ei bru || <Puente> = bru. Er torsdag en helligdag, tar man «brua» fredag.
s Alle i Spania sover siesta hver dag. | F || De fleste har ikke tid til det på hverdager. Noen butikker stenger likevel midt på dagen, særlig i små byer.
s Folk i Mexico, Chile og Cuba spiser omtrent den samme maten hver dag. | F || Latin-Amerika er rundt tjue land. Taco er meksikansk, ikke «latinamerikansk».
s I Spania bor mange unge voksne hjemme lenge, blant annet fordi det er dyrt å leie bolig. | V || I snitt flytter de ut når de er rundt tretti (Eurostat). I Norge flytter de fleste mye tidligere.
s Det er uhøflig å hilse med to kyss på kinnet i Spania. | F || <Dos besos> er en vanlig hilsen mellom venner og når man blir presentert. I mange land i Latin-Amerika er det ett. Du kan alltid rekke fram hånda i stedet.
C Hvor hører det særlig hjemme? | España: las doce uvas ; la ESO ; los dos besos / México: la fiesta de quince años ; el mariachi ; el turno vespertino || Noen av skikkene har spredt seg til flere land.
C Hvor hører det særlig hjemme? | Argentina: el mate ; el guardapolvo blanco ; «vos» / España: la ESO ; las tapas ; «vosotros» || <Mate> drikkes også i Uruguay og Paraguay.
P Koble skoleordet til det norske. | aprobar = bestå / suspender = stryke / el recreo = friminuttet / la nota = karakteren || I Mexico og flere andre land sier man <reprobar> om å stryke.
V Lucía dice: «He suspendido Matemáticas.» ¿Qué ha pasado? | Ha sacado menos de un cinco. | Ha sacado la mejor nota de la clase. | No tiene clase hoy. | Ha cambiado de instituto. || <Suspender> = stryke.
V Una amiga de Mateo dice: «Voy en el turno vespertino». ¿Cuándo tiene clase? | por la tarde | por la noche | los sábados | en verano || Ettermiddagsskiftet. <Matutino> = om morgenen.
V Te invitan a cenar en Madrid «sobre las nueve y media». ¿Qué haces? | Meriendo algo antes. | Llego a las seis con mucha hambre. | Ceno a las cinco y no voy. | Llamo a la policía. || <Merendar> = ta et mellommåltid. Det er helt vanlig rundt klokka 18.
V Quieres comparar costumbres sin ofender. ¿Qué preguntas? | ¿A qué hora coméis en tu casa? | ¿Por qué coméis tan tarde? ¡Qué raro! | ¿No sabéis qué hora es? | ¿Quién se ha comido mi pan? || <Ofender> = fornærme. Et åpent spørsmål gir en samtale. «Så rart!» gjør ikke det.
V ¿Qué frase evita un estereotipo? | Muchos jóvenes de Sevilla no bailan flamenco. | Todos los españoles bailan flamenco cada noche. | Los mexicanos siempre llevan sombrero. | En Colombia nunca hace frío. || <Todos, siempre, nunca> er ofte tegn på en stereotypi. Bruk <muchos, algunos, a menudo>.
V Jonas dice: «En Noruega cenamos a las cinco». Lucía se ríe. ¿Por qué? | Porque a esa hora ella merienda. | Porque en Noruega no hay comida. | Porque Jonas habla muy bajo. | Porque cinco es su número favorito. || Når nordmenn spiser middag, er mange spanjoler på vei til <la merienda>.
M Trykk på setningen som er en **stereotypi**. | En España se cena tarde. / Los argentinos son todos buenos futbolistas. / En México se celebra el Día de Muertos. / En Bogotá hace fresco. | 1 || <Todos> er for mye. Thiago spiller for eksempel basket.
G Sammenlign. | En Noruega se cena [más|muy|mucho] temprano [que|como|de] en España. En España las vacaciones de verano son más [largas|largo|largos]. || <Más … que> = mer … enn. <Las vacaciones> er hunkjønn flertall.
G Sammenlign. | Mi instituto no es [tan|tanto|más] grande [como|que|de] el tuyo. En mi clase hay [menos|poco|tan] alumnos. || <No tan … como> = ikke så … som.
R Sett skoledagen til Lucía i rekkefølge. | Desayuna a las siete y media. / Entra en clase a las ocho y cuarto. / Sale al recreo a las once. / Come en casa a las tres. / Merienda a las seis y hace los deberes. / Cena a las nueve y media. || Mange <institutos> i Spania slutter mellom klokka 14 og 15, og så spiser elevene hjemme.
T Oversett: «Hos meg spiser vi middag klokka fem.» | En mi casa cenamos a las cinco. / En casa cenamos a las cinco. / Cenamos a las cinco en mi casa. / Cenamos a las cinco en casa. / En mi casa cenamos a las cinco de la tarde. / En mi casa comemos a las cinco. / En casa comemos a las cinco. || <En mi casa> = hos meg. <Cenar> = spise middag om kvelden.
T Oversett: «I Norge er det annerledes.» | En Noruega es diferente. / En Noruega es distinto. / Es diferente en Noruega. / Es distinto en Noruega. / Noruega es diferente. / Noruega es distinta. / En Noruega las cosas son diferentes. || Denne setningen får du bruk for på eksamen.
W Bygg: «Lucía spiser senere enn Jonas.» | Lucía come más tarde que Jonas. | como || <Más tarde que> = senere enn.`);
const SAO = PAR(parbank(`el instituto = skolen for ungdom (ca. 12–18 år)
aprobar = bestå
suspender = stryke
la nota = karakteren
el recreo = friminuttet
la costumbre = vanen, skikken
la juventud = ungdommen
la edad = alderen
la merienda = mellommåltidet
la sobremesa = praten etter maten
el apellido = etternavnet
independizarse = flytte hjemmefra
el alquiler = husleia
la igualdad = likestillingen
votar = stemme (ved valg)
el derecho = rettigheten
el prejuicio = fordommen
la convivencia = det å leve sammen`), { par: "Koble ordene.", a: "Hva heter dette på spansk?", b: "Hva betyr dette?" });
const SAT = tekster(`# Un lunes en cuatro ciudades
~ el turno = skiftet · la siesta = middagsluren · amanecer = bli lyst · el ecuador = ekvator
**Lucía, Sevilla:** Entro a las 8:15 y salgo a las 14:45. Como en casa con Hugo a las tres. No duermo la siesta, pero mi padre sí, los domingos, delante de la tele y con la boca abierta.

**Mateo, Ciudad de México:** Voy en el turno de la mañana. Entro a las siete. ¡A las siete! En invierno todavía es de noche. Llevo uniforme, así que por lo menos no tengo que pensar en la ropa.

**Camila, Bogotá:** Empiezo a las 6:30 y voy en bici. En Bogotá amanece todo el año casi a la misma hora, porque estamos cerca del ecuador.

**Thiago, Buenos Aires:** Yo entro a las 7:45. En febrero, cuando ustedes esquían, estoy de vacaciones en la playa. Lo digo sin mala intención.
V ¿Quién empieza más temprano? | Camila | Lucía | Mateo | Thiago || Klokka 6.30.
V ¿Quién come en casa a las tres? | Lucía | Mateo | Camila | Thiago || <Como en casa con Hugo a las tres.>
V ¿Qué ventaja del uniforme ve Mateo? | No tiene que elegir la ropa. | Es muy cómodo. | Es gratis. | Le gusta el color. || <No tengo que pensar en la ropa.>
V ¿Por qué amanece casi siempre a la misma hora en Bogotá? | Porque está cerca del ecuador. | Porque está muy cerca de la costa. | Porque es verano. | Porque Camila va en bici. || Nær ekvator er dagene omtrent like lange hele året.
S Thiago está de vacaciones en febrero. | V || På den sørlige halvkulen er det sommer da.
V ¿Con qué tono escribe Thiago la última frase? | en broma | muy enfadado | muy triste | con miedo || <En broma> = på spøk. Thiago erter litt.

# Quince años, dos opiniones
~ el vestido = kjolen · el invitado = gjesten · el vals = valsen · ahorrar = spare · la carrera = her: studiet
Las primas de Mateo, Daniela y Sofía, cumplen quince años el mismo mes. Daniela quiere una fiesta grande: un vestido largo, música en vivo, ciento cincuenta invitados y un vals con su papá. «Es una tradición bonita y toda la familia se reúne», dice.

Sofía lo ve de otra manera. «Mis papás van a pagar la fiesta durante dos años. Además, eso de "ya eres una mujer" me parece antiguo. Prefiero viajar con ellos a Oaxaca y ahorrar el resto para la carrera.»

La abuela Carmen ha escuchado a las dos. «Las dos tienen razón», dice. «Y las dos me van a invitar.»
V ¿Qué quiere Daniela? | una fiesta grande | un viaje | dinero | un coche || Kjole, musikk og 150 gjester.
F ¿Qué argumentos da Sofía? | La fiesta es muy cara. ; La idea le parece antigua. | No le gusta su familia. ; No sabe bailar. || Hun nevner pengene og tanken bak feiringen.
V ¿Adónde quiere ir Sofía? | a Oaxaca | a Bogotá | a la playa | a la universidad || <Viajar con ellos a Oaxaca.>
S Sofía no quiere celebrar nada con su familia. | F || Hun vil reise sammen med foreldrene.
V ¿Qué piensa la abuela? | Que cada una puede celebrar a su manera. | Que Daniela no tiene razón. | Que Sofía gasta demasiado. | Que no quiere ir a ninguna de las dos fiestas. || <Las dos tienen razón.>`);
ferd({ id: "es10-samfunn", kap: "Den spansktalende verden", navn: "Ungdom, skole og hverdag", ikon: "🏫", om: "Hvordan unge lever i ulike spansktalende land, og hvordan du sammenligner uten å stemple noen.",
  forklar: () => [
    { t: "Skolen i Spania er delt slik:", f: tab([["Trinn", "Alder"], ["<Primaria>", "6–12"], ["<ESO> (obligatorisk)", "12–16"], ["<Bachillerato> eller <FP> (yrkesfag)", "fra 16"]]) },
    { t: "Dagen er forskjøvet i Spania: lunsj rundt 14–15, <la merienda> rundt 18 og middag klokka 21 eller senere. I Mexico by og Bogotá begynner mange skoler svært tidlig.", f: prat([["Jonas", "En Noruega cenamos a las cinco."], ["Lucía", "¿A las cinco? A esa hora yo meriendo."]], ["I Norge spiser vi middag klokka fem.", "Klokka fem? Da spiser jeg mellommåltid."]) },
    { t: "Høytider feires ulikt fra land til land og fra familie til familie. I Mexico lager mange et alter for de døde rundt 1. og 2. november. Trykk på delene, og finn ordene på spansk.", f: F.bilde("es-muertos", { utforsk: true, alt: "Et alter til Día de Muertos" }) },
    { t: "Når du sammenligner, bruker du disse:", f: tab([["Spansk", "Norsk"], ["<más … que / menos … que>", "mer … enn / mindre … enn"], ["<tan … como>", "like … som"], ["<En cambio, …>", "Derimot …"], ["<Igual que en Noruega.>", "Akkurat som i Norge."]]) },
    { t: "Se opp for stereotypier. Si heller <mucha gente>, <algunos jóvenes> og <a menudo> enn <todos> og <siempre>.", f: feilrett([["Todos los españoles duermen la siesta.", "Algunos españoles duermen la siesta."]]) }
  ],
  oppgave: grader([[forst(SAM, 0, 14), SAO.par(4), SAO.b], [forst(SAM, 0, 24), SAO.par(5), medArk(SAT)], [av(SAM), av(SAM), SAO.a, medArk(SAT)], [av(SAM), av(SAM), medArk(SAT)], [av(SAM), av(SAM), medArk(SAT)]]) });
}
