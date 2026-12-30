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
const utvid = s => { const m = /\(([^()]*)\)|\[([^\[\]]*)\]/.exec(s); if (!m) return [s.replace(/\s+/g, " ").replace(/ ([.,?!])/g, "$1").trim().replace(/^([¿¡]*)(\p{L})/u, (m, a, b) => a + b.toUpperCase())]; return (m[2] !== undefined ? m[2].split("/") : ["", m[1]]).flatMap(x => utvid(s.slice(0, m.index) + x + s.slice(m.index + m[0].length))); };
const DAG = "lunes|martes|miércoles|jueves|viernes|sábado|domingo", TIDSL = `(?:ayer|anoche|anteayer|hoy(?! en)|mañana|esta (?:mañana|tarde|noche|semana)|este (?:año|mes|fin de semana|verano)|el (?:año|mes|fin de semana|verano|invierno|${DAG})(?: pasado| próximo)?|(?:la semana|el mes|el año) que viene|la semana pasada|los (?:${DAG}|sábados|domingos|fines de semana)|en (?:verano|invierno|20\\d\\d|19\\d\\d)|de (?:pequeñ[oa]|niñ[oa])|hace [a-záéíóú]+ (?:años?|días?|mes(?:es)?|semanas?|horas?)|todos los (?:días|veranos|años|sábados|domingos)|normalmente|a veces|por la (?:mañana|tarde|noche)|después(?! de)|luego)`;
const T1 = new RegExp(`^(${TIDSL}),? (.+)$`, "i"), T2 = new RegExp(`^(.+?),? (${TIDSL})$`, "i"), ordrens = s => s.replace(/[¿?¡!.,;:«»"]/g, "").replace(/\s+/g, " ").trim();
const flytt = s => { if (/[¿?]| (pero|cuando|porque|aunque|si|que|y|mientras) /i.test(s)) return [s]; const t = ordrens(s), a = T1.exec(t), b = T2.exec(t); return [s, ...(a ? [snu(a[2], a[1])] : []), ...(b ? [snu(b[2], b[1])] : [])]; };
const snu = (a, b) => { const l = EGNE.test(b.split(" ")[0]) ? b : b[0].toLowerCase() + b.slice(1); return a[0].toUpperCase() + a.slice(1) + " " + l; };
const alle = s => [...new Set(del(s, " = ").flatMap(utvid).flatMap(flytt))];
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
  bygg: (r, n) => { const x = r.av(vindu(l.filter(x => x.es[0].split(" ").length < 12), n)); return BY(`${sp("bygg", n)} «${x.nb}»`, x.es, x.mer.slice(0, n > 3 ? 3 : 1), los(x), { hint: hj("bygg", n, x.mer.length ? "Det er brikker som ikke skal være med." : `Setningen begynner med <${brikker(x.es[0])[0]}>.`) }); },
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
  sorter: (k = 2, m = 3) => (r, n) => { const v = r.trekk(g, Math.min(k, g.length)), t = r.bland(v.flatMap((x, i) => r.trekk(vindu(x.o, n, 6), m).map(w => [w, i]))); return SO(q.sorter, v.map(x => x.navn), t, v.map((x, i) => ({ t: `**${x.navn}:** ${M(t.filter(z => z[1] === i).map(z => z[0]).join(", "))}. ${x.h}` })), { ...S, hint: hint || HINT.C }); },
  hvilke: (r, n) => { const x = r.av(g), a = r.trekk(vindu(x.o, n, 6), r.hel(2, 3)), b = r.trekk(g.filter(y => y !== x).flatMap(y => vindu(y.o, n, 6)).filter(y => !x.o.includes(y)), 5 - a.length); return FV(q.hvilke.replace("#", x.navn), a, b, [{ t: `**${x.navn}:** ${M(a.join(", "))}. ${x.h}` }], { ...S, hint: hint || HINT.F }); }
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
v Hva skjedde i Granada i januar 1492? | Det siste muslimske riket i Spania overga seg | Alhambra ble bygd ferdig | Columbus kom hjem | Spania ble en republikk || De kristne kongene Isabel og Fernando tok over byen.
v Hva ble jødene i Spania tvunget til i 1492? | å bli kristne eller forlate landet | å reise med Columbus | å flytte til Granada | å lære arabisk || Titusener måtte dra. Noen av etterkommerne snakker fremdeles <ladino>, et språk som bygger på spansk fra den tida.
F ¿Qué palabras españolas vienen del árabe? | azúcar ; aceite ; almohada | perro ; libro ; mesa || Mange arabiske lånord begynner på <a-> eller <al->, fra den arabiske artikkelen. <La almohada> = puta.
v Hva sikter ordet «mexica» til? | folket vi ofte kaller aztekerne | alle som bor i Mexico | et språk i Peru | spanske soldater || De kalte seg selv <mexicas>. Landet Mexico har navnet sitt etter dem.
v Hva var en <quipu>? | snorer med knuter som inkaene brukte til å huske tall | en båt av siv | en gullmaske | et ballspill || Farge, type knute og plassering fortalte noe. Inkaene hadde ikke skrift slik vi tenker på det.
R Sett hendelsene i rekkefølge, den eldste først. | Muslimske hærer kommer til Spania (711) / Columbus kommer til Amerika (1492) / Mexico blir selvstendig (1821) / Den spanske borgerkrigen begynner (1936) || Årstallene hjelper deg.
S Antes de 1492 no vivía nadie en América. | F || Millioner av mennesker bodde der, i store byer og i små samfunn. Derfor er «oppdaget Amerika» et dårlig uttrykk.
S Los aztecas y los incas hablaban la misma lengua. | F || Aztekerne snakket náhuatl og inkaene quechua. De bodde flere tusen kilometer fra hverandre.
v Hvorfor døde så mange av de som bodde i Amerika, på 1500-tallet? | Sykdommer fra Europa, krig og tvangsarbeid | Et stort jordskjelv | De utvandret til Europa | Uår i Andesfjellene || Folk hadde ingen motstandskraft mot for eksempel kopper. Forskerne er uenige om tallene, men ikke om at det var en katastrofe.
v Hvem hjalp Hernán Cortés med å beseire aztekerne i 1521? | tusenvis av krigere fra andre folk i området | inkaenes hær | Simón Bolívar | den engelske kongen || Blant annet tlaxcaltekerne, som var fiender av aztekerne. De få hundre spanjolene klarte det ikke alene.
v Hvem tok inkakongen Atahualpa til fange i 1532? | <Francisco Pizarro> | <Hernán Cortés> | <Cristóbal Colón> | <José de San Martín> || Inkaene betalte en enorm løsesum i gull og sølv, men Atahualpa ble henrettet i 1533 likevel.
v Hvorfor var Potosí i dagens Bolivia viktig for Spania? | Der var det store sølvgruver | Der ble Columbus født | Der møttes alle handelsskipene | Der bodde kongen || Urfolk ble tvunget til å arbeide i gruvene under livsfarlige forhold.
v Hvem ble fraktet til koloniene med tvang fra Afrika? | mennesker som ble gjort til slaver | soldater | handelsmenn | prester || Slaveriet varte i flere hundre år, på Cuba helt til 1886. Etterkommerne har satt dypt preg på musikk, mat og språk.
V ¿Quién fue Simón Bolívar? | un líder de la independencia | un rey de España | un pintor mexicano | un marinero || Han ble født i Caracas i 1783 og ledet frigjøringen av flere land i nord. Bolivia har navn etter ham.
v San Martín førte en hær over Andesfjellene i 1817. Hvilket land var de på vei til å befri? | Chile | Mexico | Cuba | Spania || Han kom fra Argentina, og fortsatte senere til Peru.
K Trykk på landet som har navn etter Simón Bolívar. | soramerika | BO || Bolivia ble selvstendig i 1825.
K Hvor kom Simón Bolívar fra? Trykk på landet. | soramerika | VE || Han ble født i Caracas i Venezuela.
v Når ble de fleste spanske koloniene i Amerika selvstendige? | mellom 1810 og 1825 | mellom 1492 og 1521 | mellom 1914 og 1918 | etter 1975 || Cuba og Puerto Rico var spanske helt til 1898.
s Alle ble frie og like da landene ble selvstendige. | F || Makten gikk ofte til rike familier med europeisk bakgrunn. Urfolk og svarte måtte kjempe videre for rettighetene sine, og gjør det flere steder ennå.
v Hvem styrte Spania fra 1939 til 1975? | diktatoren Francisco Franco | kong Alfonso den trettende | en folkevalgt president | Simón Bolívar || Han vant borgerkrigen (1936–1939). Katalansk, baskisk og galisisk ble undertrykt under diktaturet.
A Hvilket år ble den demokratiske grunnloven i Spania vedtatt? | 1978 || <La Constitución de 1978>, tre år etter at Franco døde.
v <Las Madres de Plaza de Mayo> gikk med hvite skaut foran presidentpalasset i Buenos Aires. Hva krevde de? | å få vite hva som hadde skjedd med barna deres | høyere lønn | stemmerett for kvinner | billigere brød || Under militærdiktaturet (1976–1983) ble tusenvis av mennesker bortført og drept. De kalles <los desaparecidos>, de forsvunne.
V ¿Qué frase cuenta la historia de forma más correcta? | Colón llegó a unas islas donde ya vivía gente. | Colón descubrió un continente que estaba completamente vacío. | Colón fundó México. | Colón llegó a Perú en barco. || Ordvalget betyr noe: <llegar a> (komme til) er riktigere enn <descubrir> (oppdage).
G Fyll ut med indefinido. | Los musulmanes [llegaron|llegan|llegaba] a la península en 711. En 1492 Granada [cayó|cae|caía] en manos de los Reyes Católicos. || Fullførte hendelser med årstall: indefinido.
G Fyll ut: Det siste er en beskrivelse. | Los mexicas [fundaron|fundaban|fundan] Tenochtitlan en una isla. La ciudad [tenía|tuvo que|tiene] canales, mercados y templos enormes. || Hendelsen i indefinido (<fundaron>), beskrivelsen i imperfecto (<tenía>).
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
~ el lago = innsjøen · el canal = kanalen · el mercado = markedet · el puente = broen · el metro = T-banen
Tenochtitlan estaba en una isla en medio de un lago. Tenía más de cien mil habitantes, más que casi todas las ciudades de Europa. La gente iba en canoa por los canales, y en el gran mercado se vendían maíz, cacao, plumas y perros.

En 1521, después de un largo asedio, los españoles y sus aliados indígenas destruyeron la ciudad. Los españoles construyeron la suya encima, con las mismas piedras.

En 1978 unos trabajadores de la compañía de electricidad encontraron una piedra enorme en el centro. Era parte del Templo Mayor. Hoy, si excavas en Ciudad de México, no sabes nunca qué vas a encontrar.
V ¿Dónde estaba Tenochtitlan? | en una isla | en la costa | en una montaña | en España || <En una isla en medio de un lago.>
V ¿Cómo se movía la gente por la ciudad? | en canoa | a caballo | en metro | en carro || Hestene kom med spanjolene.
S Los españoles destruyeron la ciudad sin ayuda. | F || <Los españoles y sus aliados indígenas.>
V ¿Con qué piedras construyeron los españoles? | con las de la ciudad antigua | con piedras de España | con piedras de Cusco | con piedras del lago || <Con las mismas piedras.>
V ¿Quién encontró la piedra en 1978? | unos trabajadores | unos arqueólogos | unos turistas | unos estudiantes || De skulle egentlig legge strømkabler.
S La piedra está hoy en un museo de Madrid. | N || Teksten sier ikke hvor steinen er. (Den er på museet ved siden av tempelet i Mexico by.)

# Dos palabras para un mismo día
~ la fiesta nacional = nasjonaldagen · el desfile = paraden · la resistencia = motstanden · celebrar = feire · estar de acuerdo = være enig
El 12 de octubre es la fiesta nacional de España. Hay un desfile en Madrid y no hay clase. Es el día en que Colón llegó a América.

En muchos países de América Latina el mismo día tiene otro nombre. En Argentina se llama Día del Respeto a la Diversidad Cultural. En otros lugares se habla de la resistencia de los pueblos indígenas.

En la clase de Lucía hablaron del tema. «Yo solo pensaba en el día libre», dijo un compañero. La profesora contestó: «Claro. Pero alguien decidió que ese día es libre. ¿Quién, y por qué ese día?». Nadie respondió. Fue un buen silencio.
V ¿Qué pasó un 12 de octubre? | Colón llegó a América. | Lucía empezó las clases. | México ganó una guerra. | Franco murió. || <Es el día en que Colón llegó a América.>
S En Argentina el día tiene el mismo nombre que en España. | F || <Día del Respeto a la Diversidad Cultural.>
V ¿Qué hacen en Madrid? | un desfile | una huelga | una carrera | un mercado || <Hay un desfile en Madrid.>
V ¿Por qué no todos celebran el día de la misma manera? | Porque para muchos pueblos empezó algo muy malo. | Porque Colón no era español y no le gustaban nada las fiestas. | Porque hace frío. | Porque no conocen la fecha. || For urfolk ble 1492 starten på erobring, sykdom og tvang.
V «Fue un buen silencio.» ¿Qué quiere decir? | Los alumnos estaban pensando. | Los alumnos dormían. | La profesora estaba enfadada. | La clase terminó antes. || Stillheten var god fordi spørsmålet virket.`);
ferd({ id: "es10-historie", kap: "Den spansktalende verden", navn: "Historien", ikon: "1492", om: "Al-Andalus, aztekerne og inkaene, erobringen, koloniene og frigjøringen.",
  forklar: () => [
    { t: "Fra 711 til 1492 var hele eller deler av Den iberiske halvøya under muslimsk styre. Området ble kalt **al-Andalus**. Muslimer, jøder og kristne levde side om side, noen ganger i fred og noen ganger ikke.", f: F.bilde("es-alhambra", { alt: "Borgen Alhambra i Granada" }) },
    { t: "Spor i språket: Flere tusen spanske ord kommer fra arabisk.", f: tab([["Spansk", "Norsk"], ["<el azúcar>", "sukker"], ["<el aceite>", "olje"], ["<la almohada>", "pute"], ["<ojalá>", "forhåpentligvis, måtte det skje"]]) },
    { t: "I Amerika fantes det store samfunn lenge før 1492. **Mayaene** hadde byer, skrift og kalender, **aztekerne** (<los mexicas>) styrte fra Tenochtitlan, og **inkaene** hadde et rike med veier gjennom hele Andesfjellene.", f: F.bilde("es-machu", { alt: "Ruinbyen Machu Picchu" }) },
    { t: "Erobringen var brutal. Krig, tvangsarbeid og først og fremst sykdommer fra Europa tok livet av millioner. Mennesker fra Afrika ble gjort til slaver og fraktet til koloniene.", f: F.tidslinje([[1492, "Columbus kommer til Karibia"], [1521, "Tenochtitlan faller"], [1533, "Atahualpa henrettes"], [1821, "Mexico er fritt"], [1898, "Spania mister Cuba"]], { perioder: [[1521, 1821, "spanske kolonier", "oransje"]] }) },
    { t: "Mellom 1810 og 1825 ble de fleste landene selvstendige. **Simón Bolívar** og **José de San Martín** ledet hver sin hær.", f: F.kart("soramerika", { farg: { VE: "bla", CO: "bla", EC: "bla", BO: "bla", PE: "lilla", AR: "gronn", CL: "gronn" }, navn: ["VE", "CO", "PE", "AR", "CL", "BO"], alt: "Kart over Sør-Amerika" }) },
    { t: "Når du forteller om dette på spansk, trenger du indefinido om hendelsene (<Colón llegó en 1492>) og imperfecto om hvordan det var (<vivían en ciudades grandes>). Velg ord med omtanke: <llegó a América>, ikke <descubrió América>." }
  ],
  oppgave: grader([[forst(HIS, 0, 14), HIO.par(4), forst(HIS, 0, 14), HIO.b], [av(HIS), HIO.par(5), HIP.par(4), medArk(HIT)], [av(HIS), HIP.b, HIO.a, medArk(HIT)], [av(HIS), av(HIS), HIP.a, medArk(HIT)], [av(HIS), av(HIS), HIP.par(6), medArk(HIT)]]) });

/* ==================== Kunst ==================== */
const KUN = spm(`E es-sagrada | Hvem tegnet denne kirken i Barcelona? | <Antoni Gaudí> | <Pablo Picasso> | <Diego Velázquez> | <Francisco de Goya> || <La Sagrada Família>. Byggingen begynte i 1882, og Gaudí tok over året etter.
v Hvor kom Frida Kahlo fra? | Mexico | Spania | Argentina | Peru || Hun ble født i Coyoacán, som i dag er en del av Mexico by, i 1907.
K Trykk på landet der Frida Kahlo levde. | mellomamerika | MX || Hjemmet hennes, <La Casa Azul>, er museum i dag.
v Hva malte Frida Kahlo mange av? | selvportretter | havbilder | kart | kirker || Omtrent en tredel av maleriene hennes er selvportretter. På spansk: <autorretratos>.
v I hvilken by ble Pablo Picasso født? | <Málaga> | <Barcelona> | <Madrid> | <París> || I 1881. Han bodde det meste av det voksne livet i Frankrike.
v Hva handler Picassos <Guernica> om? | bombingen av en by under borgerkrigen | en fest i Málaga | en tyrefekter | et sjøslag || Tyske og italienske fly bombet den baskiske byen Gernika 26. april 1937.
v Hvilke farger er <Guernica> malt i? | svart, hvitt og grått | rødt og gult | blått og grønt | alle regnbuens farger || Det kan minne om et avisfoto. Bildet er nesten åtte meter bredt.
v Hvor henger <Guernica>? | i Museo Reina Sofía i Madrid | i Louvre i Paris | i Bilbao | i Gernika || Det var lenge i New York. Picasso ville ikke at det skulle til Spania før det var demokrati, og det kom i 1981.
v Hvem malte <Las Meninas>? | <Diego Velázquez> | <Pablo Picasso> | <Salvador Dalí> | <Joan Miró> || Malt i 1656. Det henger i Prado-museet i Madrid.
v Hvem ser vi med pensel i hånda i <Las Meninas>? | maleren selv | kongen | Picasso | prinsessens far || Velázquez malte seg selv inn i bildet, foran et stort lerret. Kongen og dronningen ser vi bare i speilet.
v Hva heter kunstretningen Picasso var med på å starte? | kubismen | impresjonismen | barokken | surrealismen || Sammen med Georges Braque, rundt 1907. Tingene vises fra flere sider på én gang.
v Salvador Dalí malte klokker som smelter. Hvilken retning tilhørte han? | surrealismen | kubismen | realismen | barokken || Surrealistene hentet bilder fra drømmer. Dalí ble født i Figueres i Katalonia i 1904.
v Hva skildrer Goyas <El tres de mayo en Madrid>? | soldater som henretter spanjoler | en vårfest | en bryllupsfrokost | et tyreløp || Napoleons soldater skjøt opprørere i 1808. Goya malte bildet i 1814.
v Hva skjedde med Goya da han var i førtiårene? | Han ble døv etter en alvorlig sykdom | Han vant en krig | Han flyttet til Mexico | Han sluttet å male || Bildene hans ble mørkere etterpå. De siste, <las pinturas negras>, malte han rett på veggene hjemme.
v Hva er <trencadís>, som Gaudí brukte i Park Güell? | mosaikk av knuste fliser | smijern | glassmaleri | treskjæring || Fliser og glass som ellers ville blitt kastet, dekker benker og tak.
v Hvor hentet Gaudí mange av formene sine fra? | naturen | romerske veier | flymotorer | Frida Kahlo || Søylene i Sagrada Família ligner trær som deler seg i greiner.
A Hvor mange år gikk det fra byggingen av Sagrada Família startet i 1882, til det høyeste tårnet stod ferdig utvendig i 2026? | 144 | år || 2026 − 1882 = 144. Kirken er 172,5 meter høy, og det er fremdeles arbeid igjen.
v Hvordan døde Gaudí i 1926? | Han ble påkjørt av en trikk | Han falt ned fra kirken | Han døde i borgerkrigen | Han druknet || Han var så enkelt kledd at ingen kjente ham igjen med en gang.
v Diego Rivera er kjent for <murales>. Hva er det? | store veggmalerier | små skulpturer | korte dikt | keramikk || Etter revolusjonen i Mexico fikk kunstnere i oppdrag å fortelle historien på veggene i offentlige bygninger, så alle kunne se den.
v Hva kjennetegner figurene til Fernando Botero fra Colombia? | De er runde og store | De er helt tynne | De har ingen ansikter | De er laget av glass || Botero (1932–2023) sa at han malte volum, ikke tykke mennesker.
C Hvem kommer fra hvor? | España: Goya ; Velázquez ; Gaudí / México: Frida Kahlo ; Diego Rivera / Colombia: Fernando Botero || Kahlo og Rivera var gift, og ble gift på nytt etter en skilsmisse.
R Hvem ble født først? | <Diego Velázquez> / <Francisco de Goya> / <Antoni Gaudí> / <Pablo Picasso> / <Frida Kahlo> || 1599, 1746, 1852, 1881 og 1907.
s <Guernica> forteller nøyaktig hva som skjedde, som et foto. | F || Picasso viser lidelsen med symboler: en hest, en okse, en mor med et dødt barn. Hva symbolene betyr, er folk uenige om.
s Frida Kahlo var alltid like berømt som i dag. | F || Mens hun levde, var hun mindre kjent enn mannen, Diego Rivera. Hun ble verdensberømt flere tiår etter at hun døde i 1954.
V ¿Qué significa «naturaleza muerta»? | un cuadro de cosas, por ejemplo frutas | un cuadro de un animal muerto en el campo | un museo de ciencias | un paisaje de invierno || Det norske ordet er «stilleben».
V Quieres describir un cuadro. ¿Cómo empiezas? | En el cuadro se ve a una mujer. | El cuadro come una mujer. | Me duele el cuadro. | La mujer vende el museo. || <Se ve> = man ser.
V «Al fondo hay una puerta abierta.» ¿Dónde está la puerta? | detrás de todo | delante de todo | a la izquierda | en el suelo || <Al fondo> = i bakgrunnen. <En primer plano> = i forgrunnen.
G Beskriv et maleri. | En primer [plano|piso|plan] hay dos niños. Al [fondo|final de|suelo] se ven las montañas. Los colores [son|están|hay] fríos. || <En primer plano, al fondo>, og <ser> om egenskaper.
G Fyll ut om Frida Kahlo. | Frida Kahlo [nació|nacía|nace en] en 1907. De niña [quería|quiso a|quiere] ser médica. En 1925 [sufrió|sufría|sufre] un accidente de autobús. || Hendelsene står i indefinido, bakgrunnen (<quería>) i imperfecto.
G Fyll ut om Picasso. | Picasso [pintó|pintaba|pinta] el *Guernica* en 1937. En aquella época [vivía|vivió a|vive] en París. || Fullført verk: <pintó>. Bakgrunn: <vivía>.
W Bygg setningen: «Jeg liker fargene i dette maleriet.» | Me gustan los colores de este cuadro. | gusta || <Los colores> er flertall, derfor <gustan>.
W Bygg setningen: «Maleriet ble malt i Madrid.» | El cuadro fue pintado en Madrid. / El cuadro se pintó en Madrid. | pintaba || <Fue pintado> = ble malt.
T Oversett: «Jeg synes maleriet er trist.» | Creo que el cuadro es triste. / Pienso que el cuadro es triste. / Me parece que el cuadro es triste. / El cuadro me parece triste. / Me parece triste el cuadro. / Me parece un cuadro triste. || <Me parece triste> er den vanligste måten å si hva man synes på.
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
~ la polio = polio · el yeso = gipsen · el espejo = speilet · la cama = senga · soñar = drømme
Frida Kahlo tenía dieciocho años cuando un tranvía chocó contra su autobús. Pasó meses en la cama, con todo el cuerpo en yeso. Sus padres le pusieron un espejo encima de la cama, y Frida empezó a pintar lo que veía: a ella misma.

Pintó flores, monos, sangre y sueños, aunque ella decía que no pintaba sueños, sino su propia realidad. Casi siempre llevaba ropa tradicional mexicana y flores en el pelo.

Su casa de Coyoacán es azul por fuera y está llena de colores por dentro. Hoy es uno de los museos más visitados de la ciudad. Compra la entrada con tiempo.
V ¿Por qué estaba Frida en la cama? | Porque tuvo un accidente. | Porque era perezosa. | Porque pintaba de noche. | Porque no tenía casa. || En trikk kolliderte med bussen hun satt på.
V ¿Para qué era el espejo? | para poder verse | para ver la televisión | para ver la calle | para el médico || Slik kunne hun male seg selv.
S Frida decía que pintaba sus sueños. | F || Hun sa det motsatte: <no pintaba sueños, sino su propia realidad>.
F ¿Qué hay en sus cuadros, según el texto? | flores ; monos ; sangre | aviones ; barcos || Teksten nevner blomster, aper, blod og drømmer.
V «Compra la entrada con tiempo.» ¿Por qué lo dice? | Porque hay mucha gente. | Porque es muy barata. | Porque el museo no tiene puerta. | Porque cierra siempre. || Museet er et av de mest besøkte i byen. <Con tiempo> = i god tid.

# Una niña en el centro
~ la infanta = den spanske prinsessen · la corte = hoffet · el espejo = speilet · el lienzo = lerretet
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
}
