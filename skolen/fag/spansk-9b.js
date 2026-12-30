/* Skolen: spansk, 9. trinn (del 2). Formatet står i OPPSKRIFT.md, og planen i plan/spansk-9.js. */
{
/* ---------- Skrivemåten i denne filen ----------
   <spansk> i spørsmål, hint, løsninger og forklaringer blir {es:spansk}. Valg, svar og tekster som er spanske i seg selv, står uten merke, med sprak: "es".
   Mønstre i spanske setninger: (Yo) = kan være med eller ikke, og vises ikke. {coche/carro} = begge godtas, den første vises. [voy|vas|va] = hullet, første er riktig,
   [voy]@ir = hullet skal ha en form av ir, [voy=ando|vas] = to riktige når eleven skriver selv, [va|vas~forklaring til dem som velger dette].
   Listene går fra lett til vanskelig, og vindu() gir hver grad sitt utsnitt. */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean);
const del = (s, d = "|") => { const ut = [""]; let k = 0; for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === "[") k++; if (c === "]") k--; if (!k && s.startsWith(d, i)) { ut.push(""); i += d.length - 1; } else ut[ut.length - 1] += c; } return ut.map(x => x.trim()); };   // deler på d, men ikke inni [a|b]
const e = s => typeof s === "string" ? s.replace(/<([^<>]+)>/g, "{es:$1}") : s, ES = { sprak: "es" }, stor = s => s.replace(/^([¿¡"«]*)(\p{L})/u, (m, a, b) => a + b.toUpperCase());
const dyp = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(dyp) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k === "f" ? k : e(k), k === "f" ? v : dyp(v)])) : x;
const vask = o => { if (o.deler) return { ...o, deler: o.deler.map(vask) }; const { fig, tekst, ...m } = o, ut = dyp(m); if (fig) ut.fig = fig; if (tekst) ut.tekst = tekst; return ut; };
const ferd = f => ferdighet({ fag: "spansk", trinn: 9, ...f, forklar: () => f.forklar().map(x => ({ ...x, t: e(x.t) })), oppgave: (n, r) => vask(f.oppgave(n, r)), ...(f.rask ? { rask: (r, n) => dyp(f.rask(r, n)) } : {}) });
const vindu = (l, n, min = 12, andel = .5) => { const b = Math.min(l.length, Math.max(min, Math.ceil(l.length * andel))), k = Math.round((n - 1) / 4 * (l.length - b)); return l.slice(k, k + b); };
const andre = (r, l, ikke, k = 3) => r.trekk([...new Set(l)].filter(x => ![].concat(ikke).includes(x)), k);
const grader = g => (n, r) => r.av(g[n - 1])(r, n);                                            // grader([[lag, lag], …]): en liste med oppgavelagere per grad

/* ---------- Mønstre ---------- */
const utvid = p => { const m = /\(([^()]*)\)|\{([^{}]*)\}/.exec(p); if (!m) return [stor(p.replace(/\s+/g, " ").replace(/ ([,.?!])/g, "$1").replace(/([¿¡]) /g, "$1").trim())]; const l = m[1] !== undefined ? ["", ...m[1].split("/")] : m[2].split("/"); return [...new Set(l.flatMap(x => utvid(p.slice(0, m.index) + x + p.slice(m.index + m[0].length))))]; };
const hull = s => { const m = /\[([^\]]+)\]/.exec(s), l = m[1].split("|").map(x => x.trim()); return { rett: l[0].split("=").map(x => x.trim()), feil: l.slice(1).map(x => x.split("~")[0].trim()), om: Object.fromEntries(l.slice(1).filter(x => x.includes("~")).map(x => x.split("~").map(y => y.trim()))) }; };
const med = (s, f) => s.replace(/\[[^\]]+\]/, f), hel = x => utvid(med(x.s, x.h.rett[0]))[0], alle = x => [...new Set([...x.h.rett.flatMap(q => utvid(med(x.s, q))), ...x.alt.flatMap(utvid)].flatMap(a => [a, ...medPron(x.nb, a)]))];
// Setninger med «jeg» og «vi» kan ha pronomenet med eller ikke. I skriveoppgaver teller heller ikke punktum og komma inne i setningen
const medPron = (nb, a) => /(^|\P{L})(yo|nosotros|nosotras|quién|(me|nos|se) (gusta|gustan|gustaría|encanta|encantan|parece|parecen|interesa|duele|duelen|queda|quedan|toca|apetece))(?!\p{L})/iu.test(a) || /^[¿¡]/.test(a) ? [] : (/^Jeg /.test(nb) ? ["Yo"] : /^Vi /.test(nb) ? ["Nosotros", "Nosotras"] : []).map(p => `${p} ${a[0].toLowerCase()}${a.slice(1)}`);
const tegnfri = l => [...new Set(l.flatMap(a => [a, a.replace(/[.!?](?= )/g, ","), a.replace(/[.,!?](?= )/g, "")]))];
const vis1 = s => { const m = /\[[^\]]+\]/.exec(s); if (!m) return utvid(s)[0]; const t = utvid(med(s, "§"))[0]; return t.replace("§", m[0]); };   // hele setningen slik den vises, med hullet urørt
const ordl = s => s.replace(/[¿?¡!.,:;«»]/g, "").toLowerCase().split(/\s+/).filter(Boolean), alfa = s => ordl(s).sort((a, b) => a.localeCompare(b, "es")).join(", ");

/* ---------- Oppgaver ---------- */
const V = (sp, svar, feil, losning, mer) => ({ type: "valg", sp, svar, feil, losning, ...mer });
const FV = (sp, riktige, feil, losning, mer) => ({ type: "flervalg", sp, riktige, feil, losning, ...mer });
const TE = (sp, svar, losning, mer) => ({ type: "tekst", sp, svar, losning, ...ES, ...mer });
const hor = (s, tekst) => ({ lyd: `<${s}>`, lydtekst: tekst || `<${s}>` });
const skrivHor = (s, nb) => ({ lyd: `<${s}>`, lydtekst: `Skriv denne setningen på spansk: «${nb}» Ordene er, i alfabetisk rekkefølge: <${alfa(s)}>` });
const prat = (l, o) => F.esDialog ? F.esDialog(l, o) : F.chat(l.map(([n, t]) => [n, t === "…" ? "…" : `{es:${t}}`]));

/* ---------- Setningsbank ----------  «Setning med [riktig|feil|feil]. | på norsk | regelnavn eller forklaring | andre riktige setninger ; med mønster»
   Fjerde felt er bare med når setningen kan oversettes fra norsk uten at det finnes flere svar enn dem som står der («=» betyr at mønsteret selv er nok). */
const bank = (tekst, regler = {}, hint = "") => L(tekst).map(l => { const [s0, nb, k = "", a] = del(l), cue = (/\]@([\p{L}]+)/u.exec(s0) || ["", ""])[1], s = s0.replace(/\]@[\p{L}]+/u, "]"); if (!nb || !k) throw new Error("Mangler norsk eller forklaring: " + l); return { s, nb, regel: regler[k] || k, h: hull(s), alt: a && a !== "=" ? a.split(";").map(x => x.trim()) : [], kan: a !== undefined, cue, hint }; });
const los = x => [{ t: `<${hel(x)}> betyr «${x.nb}»` }, { t: x.regel }];
const H = x => x.hint || "Les den norske setningen, og se på ordene rundt hullet.";
const enkel = x => /^[^ ]+$/.test(x.h.rett[0]) && x.h.feil.some(f => /^[^ ]+$/.test(f));
// Ordene eleven får oppgitt når en setning skal oversettes, så det er klart hvilket av flere mulige ord som er ment
const nyttige = x => vis1(med(x.s, "§")).split(/\s+/).filter((w, i) => !w.includes("§") && /^[\p{L}]{5,}[.?!,]?$/u.test(w) && !(i && /^\p{Lu}/u.test(w)) && !NAVN.test(w)).map(w => w.replace(/[.?!,]/g, "").toLowerCase()).slice(0, 3), NAVN = /^(Bolivia|México|Colombia|Argentina|España|Chile|Ecuador|Uruguay|Paraguay|Venezuela|Panamá|Guatemala|Honduras|Nicaragua|Puerto|Costa|Sevilla|Madrid|Valencia|Barcelona|Bilbao|Granada|Bogotá|Buenos|Noruega|América|Churro|Lucía|Mateo|Camila|Thiago|Jonas|Amina|Hugo|Andrés|Nosotros|Vosotros|Cuando|Cuánto|Dónde|Entre|Sobre|Después|Antes)/;
const B = {
  fyll: l => (r, n) => { const x = r.av(vindu(l, n)); return { type: "fyll", ...ES, sp: `${r.av(["Velg det som passer.", "Hva mangler?"])} «${x.nb}»`, tekst: vis1(med(x.s, `[${[x.h.rett[0], ...x.h.feil].join("|")}]`)), hvis: x.h.om, hint: H(x), losning: los(x) }; },
  fylle: (l, k = 3) => (r, n) => { const v = r.trekk(vindu(l, n), k); return { type: "fyll", ...ES, sp: `Velg det som passer i alle setningene. ${v.map((x, i) => `${i + 1}) ${x.nb}`).join(" ")}`, tekst: v.map(x => vis1(med(x.s, `[${[x.h.rett[0], ...x.h.feil].join("|")}]`))).join("\n"), hint: v[0].hint || "Ta én setning om gangen, og se på ordene rundt hullet.", losning: v.map(x => ({ t: `<${hel(x)}> ${x.regel}` })) }; },
  hull: (l, sp = "Skriv det som mangler.") => (r, n) => { const x = r.av(vindu(l, n)), q = x.h.rett[0]; return { type: "fyll", ...ES, sp: `${sp} «${x.nb}»${x.cue ? ` Verbet er <${x.cue}>.` : ""}${/ /.test(q) ? ` (${tallord(q.split(" ").length)} ord)` : ""}`, tekst: vis1(med(x.s, `[${q}]`)), ...(x.h.rett.length > 1 ? { godta: [x.h.rett.slice(1)] } : {}), hint: `${x.hint || ""} Svaret begynner på «${q[0]}».`.trim(), losning: los(x) }; },
  velg: l => (r, n) => { const x = r.av(vindu(l, n)); return V(`Hvilken setning er riktig? «${x.nb}»`, hel(x), x.h.feil.map(f => utvid(med(x.s, f))[0]), los(x), { ...ES, hint: H(x) }); },
  finn: l0 => { const l = l0.filter(enkel); return (r, n) => { const x = r.av(vindu(l, n)), f = r.av(x.h.feil.filter(q => /^[^ ]+$/.test(q))); return { type: "merk", ...ES, sp: `Ett ord er feil. Trykk på det. Setningen skal bety: «${x.nb}»`, tekst: vis1(med(x.s, `[${f}]`)).replace(/^\[(\p{L})/u, (m, a) => "[" + a.toUpperCase()), hint: H(x), losning: [{ t: `Feilen er <${f}>. Det skal være <${x.h.rett[0]}>.` }, ...los(x)] }; }; },
  rett: l => (r, n) => { const x = r.av(vindu(l, n)), f = r.av(x.h.feil), start = utvid(med(x.s, f))[0], d = v => ordl(v).join(" "); return TE(`Det er én feil i setningen. Skriv den riktig. Den skal bety: «${x.nb}»`, tegnfri(alle(x).filter(a => d(a) !== d(start))), [{ t: `Feilen er <${f}>. Det skal være <${x.h.rett[0]}>.` }, ...los(x)], { start, hint: H(x) }); },
  bygg: l0 => { const l = l0.filter(x => { const k = hel(x).split(" ").length; return k > 2 && k < 11; }); return (r, n) => { const x = r.av(vindu(l, n)), s = hel(x).split(" "), smaa = ordl(hel(x)), ek = n > 2 ? r.trekk([...new Set(x.h.feil.flatMap(f => f.split(" ")).filter(w => w && !smaa.includes(w.toLowerCase())))], n > 3 ? 2 : 1) : [], sj = [...s].sort().join(" ");
    return { type: "bygg", ...ES, skille: " ", sp: `Sett sammen setningen på spansk: «${x.nb}»`, svar: s, ekstra: ek, ogsaa: alle(x).filter(a => a !== hel(x) && a.split(" ").sort().join(" ") === sj), hint: `Setningen begynner med <${s[0]}>.${ek.length ? " Noen brikker blir til overs." : ""}`, losning: los(x) }; }; },
  betyr: l => (r, n) => { const x = r.av(vindu(l, n)); return V(`Hva betyr dette?\n\n<${hel(x)}>`, x.nb, andre(r, l.map(y => y.nb), x.nb), los(x), { hint: "Finn verbet først. Hvem gjør noe, og hva gjør de?" }); },
  lytt: l => (r, n) => { const x = r.av(vindu(l, n)); return V("Hør setningen. Hva betyr den?", x.nb, andre(r, l.map(y => y.nb), x.nb), los(x), { ...hor(hel(x)), hint: "Hør en gang til, og let etter ett ord du er sikker på." }); },
  diktat: l0 => { const l = l0.filter(x => { const k = ordl(hel(x)).length; return k > 2 && k < 9; }); return (r, n) => { const x = r.av(vindu(l, n)); return TE("Hør setningen, og skriv den.", tegnfri([hel(x)]), los(x), { ...skrivHor(hel(x), x.nb), hint: `Den betyr «${x.nb}»` }); }; },
  skriv: l0 => { const l = l0.filter(x => x.kan); return (r, n) => { const x = r.av(vindu(l, n)), s = hel(x); const o = nyttige(x); return TE(`Skriv på spansk: «${x.nb}»${o.length ? ` Bruk ${o.length > 1 ? "ordene" : "ordet"} <${o.join(", ")}>.` : ""}`, tegnfri(alle(x)), los(x), { hint: `Du trenger blant annet <${x.h.rett[0]}>. Setningen kan begynne med <${s.split(" ")[0].replace(/[¿¡,]/g, "")}>.` }); }; },
  flere: l => (r, n) => { const v = r.trekk(vindu(l, n), 4); return FV(`Setningene skal bety: ${r.bland(v).map(x => `«${x.nb}»`).join(" ")} To av dem er riktige. Hvilke?`, v.slice(0, 2).map(hel), v.slice(2).map(x => utvid(med(x.s, r.av(x.h.feil)))[0]), v.slice(2).map(x => ({ t: `Riktig: <${hel(x)}> ${x.regel}` })), { ...ES, hint: "Les én setning om gangen, og se på ordet som bøyes." }); },
  rask: l => (r, n) => { const x = r.av(vindu(l, n)); return { q: `<${utvid(med(x.s, "___"))[0]}>`, svar: x.h.rett[0], feil: x.h.feil.slice(0, 3) }; }
};

/* ---------- Samtaler ----------  «Situasjonen :: Lucía: ¿…? / Du: … || riktig | feil | feil || hvorfor». «…» er replikken som mangler. Etter tre :: kan det stå norsk til bobla */
const rep = s => del(s, " / ").map(x => [x.slice(0, x.indexOf(":")), x.slice(x.indexOf(":") + 1).trim()]);
const samtaler = t => L(t).map(l => { const [a, b, c] = del(l, "||"), [om, d] = del(a, "::"), [svar, ...feil] = del(b); if (!c) throw new Error("Forklaring mangler: " + l); return { om, l: rep(d), svar, feil, h: c }; });
const replikk = (l, sp = "Hva passer best å svare?") => (r, n) => { const x = r.av(vindu(l, n)); return V(`${x.om} ${/^Hva |^Hvem /.test(x.om) ? "" : sp}`.trim(), x.svar, x.feil, [{ t: `<${x.svar}>` }, { t: x.h }], { ...ES, fig: prat(x.l), hint: "Les hele samtalen. Hva blir det spurt om, og hvem snakker?" }); };
const dialoger = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b); return { om: l[0].slice(1).trim(), l: l.slice(1).map(x => [x.slice(0, x.indexOf(":")), x.slice(x.indexOf(":") + 1).trim()]) }; });
const samtaleRekke = l => (r, n) => { const x = r.av(vindu(l, n, 6)); return { type: "rekke", ...ES, sp: `${x.om} Sett samtalen i riktig rekkefølge.`, svar: x.l.map(([a, b]) => `${a}: ${b}`), losning: x.l.map(([a, b]) => ({ t: `${a}: <${b}>` })), hint: "Finn hilsenen eller det første spørsmålet. Hvert svar hører til spørsmålet rett før." }; };

/* ---------- Par og sortering ----------  par: «venstre = høyre», venstre er spansk. sorter: «Kurv: a ; b ; c / Kurv: d ; e», kurvene på norsk eller spansk */
const parbank = t => L(t).map(x => x.split(" = ").map(y => y.trim()));
const PA = (l, sp, k = 4, beggeEs = false) => (r, n) => { const v = [], q = r.bland(vindu(l, n, 8)); for (const x of q) if (v.length < k && !v.some(y => y[0] === x[0] || y[1] === x[1])) v.push(x); return { type: "par", sp, ...(beggeEs ? ES : {}), par: beggeEs ? v : v.map(([a, b]) => [`<${a}>`, b]), losning: v.map(([a, b]) => ({ t: beggeEs ? `<${a}> hører sammen med <${b}>.` : `<${a}>: ${b}` })), hint: "Begynn med dem du er sikker på." }; };
const SO = (t, sp, losning, k = 3) => { const kurver = del(t, " / ").map(x => { const i = x.indexOf(":"); return { navn: x.slice(0, i).trim(), l: x.slice(i + 1).split(";").map(y => y.trim()) }; }); return (r, n) => { const v = kurver.length > 3 ? r.trekk(kurver, 3) : kurver, ting = r.bland(v.flatMap((q, i) => r.trekk(q.l, k).map(w => [w, i]))); return { type: "sorter", ...ES, sp, kurver: v.map(q => q.navn), ting, hint: "Ta dem du er sikker på først.", losning: [{ t: losning }, ...v.map((q, i) => ({ t: `${q.navn}: <${ting.filter(z => z[1] === i).map(z => z[0]).join("; ")}>` }))] }; }; };

/* ---------- Spørsmål på én linje ----------  «kode spørsmål | felt | felt || forklaring || hint»
   N norsk spørsmål, norske svar: riktig | feil …     B norsk spørsmål, spanske svar     E spansk spørsmål, spanske svar     F norsk spørsmål, flere riktige: a ; b | c ; d (G: på spansk)
   S spansk påstand | Sant, Galt eller Vet ikke     T norsk spørsmål | svar / annet svar (på spansk)     U det samme med svar på norsk     # norsk spørsmål | tall (# spm | tall | enhet)
   M norsk spørsmål | setning / setning | nummer på de riktige (fra 0)     R norsk spørsmål | først / så / sist     K norsk spørsmål | kart | landkode(r) */
const SGV = ["Sant", "Galt", "Det står ikke"], TIPS = { S: "Finn setningen i teksten som handler om dette.", F: "Les hvert alternativ for seg. Flere er riktige.", G: "Les hvert alternativ for seg. Flere er riktige.", M: "Les én setning om gangen.", R: "Finn det som må komme først.", "#": "Let etter tallet i teksten.", T: "Svaret er kort.", U: "Svaret er kort.", K: "Trykk på landet på kartet." };
const lesSp = (linje, tekst) => {
  const k = linje[0], [a, h, tips] = del(linje.slice(1), "||"), [q, ...x] = del(a), D = (s, d) => s.split(d).map(y => y.trim()); if (!h || !x.length) throw new Error("Noe mangler: " + linje); const mer = { hint: tips || TIPS[k] || (tekst ? "Finn stedet i teksten som handler om dette, og les det en gang til." : "Stryk først det du vet er galt.") };
  switch (k) {
    case "N": return V(q, x[0], x.slice(1), h, mer); case "B": return V(q, x[0], x.slice(1), h, { ...ES, ...mer }); case "E": return V(`<${q}>`, x[0], x.slice(1), h, { ...ES, ...mer });
    case "F": case "G": return FV(q, D(x[0], " ; "), D(x[1], " ; "), h, { ...(k === "G" ? ES : {}), ...mer });
    case "S": { const s = { Sant: 0, Galt: 1, "Vet ikke": 2 }[x[0]]; if (s === undefined) throw new Error("Sant, Galt eller Vet ikke: " + linje); return { type: "valg", sp: `Stemmer dette med teksten? <${q}>`, valg: SGV, svar: SGV[s], losning: h, ...mer }; }
    case "T": return TE(q, D(x[0], " / ").flatMap(utvid), h, mer); case "U": return { type: "tekst", sp: q, svar: D(x[0], " / "), losning: h, haand: false, ...mer };
    case "#": return { type: "tall", sp: q, svar: +x[0].replace(",", "."), ...(x[1] ? { enhet: x[1] } : {}), ...(+x[0] > 1400 && +x[0] < 2100 && !x[1] ? { aar: true } : {}), losning: h, ...mer };
    case "M": return { type: "merk", ...ES, sp: q, biter: D(x[0], " / "), svar: x[1].split(",").map(Number), losning: h, ...mer }; case "R": return { type: "rekke", ...ES, sp: q, svar: D(x[0], " / "), losning: h, ...mer };
    case "K": { const s = x[1].split(" "); return { type: "kart", kart: x[0], sp: q, svar: s.length > 1 ? s : s[0], losning: h, ...mer }; }
  } throw new Error("Ukjent kode: " + linje);
};
const quiz = t => { const l = L(t).map(x => lesSp(x)); return Object.assign((r, n) => r.av(vindu(l, n)), { l }); };
// Lesetekster: «# Tittel», teksten med tomme linjer mellom avsnittene, og så spørsmålene. «% opptil fem gloser = norsk, …» gir en liten ordliste under teksten
const tekster = t => t.trim().split(/\n(?=# )/).map(b => { const l = b.split("\n"), i = l.findIndex((x, j) => j && /^[NBEFGSTUMR+] /.test(x) || j && /^# /.test(x) && j > 1), kropp = l.slice(1, i).join("\n").trim(), m = /\n% (.*)$/.exec(kropp); return { tittel: l[0].slice(2).trim(), tekst: kropp.replace(/\n% .*$/, "").trim(), gloser: m ? m[1] : "", sp: l.slice(i).filter(x => x.trim()).map(x => lesSp(x.replace(/^\+/, "#"), true)) }; });
const lesing = (l, k = 4) => (r, n) => { const x = r.av(vindu(l, n, 6, .45)); return { passasje: { tittel: x.tittel, tekst: x.tekst, ...ES, ...(x.fig ? { fig: x.fig() } : {}) }, deler: r.trekk(x.sp.map((s, i) => [i, s]), k).sort((a, b) => a[0] - b[0]).map((y, i) => i || !x.gloser ? y[1] : { ...y[1], hint: `${y[1].hint} Ord i teksten: ${x.gloser}` }) }; };

/* ---------- Bilder ---------- */
const navnPaa = (b, k) => BILDER[b].deler[k][0].replace(/-?\n/g, m => m[0] === "-" ? "" : " "), delene = b => Object.keys(BILDER[b].deler).filter(k => k !== "aqui"), kan = b => typeof BILDER !== "undefined" && BILDER[b];
const TR = (b, l) => (r, n) => { const k = r.av(l || delene(b)), s = navnPaa(b, k); return r.sjanse(.4) ? { type: "trykk", bilde: b, sp: "Hør, og trykk på det du hører.", ...hor(s), svar: k, ...(l ? { blant: l } : {}), losning: `Du hørte <${s}>.`, hint: "Hør en gang til. Hvilket ord kjenner du?" } : { type: "trykk", bilde: b, sp: `Trykk på <${s}>.`, svar: k, ...(l ? { blant: l } : {}), losning: `Dette er <${s}>.`, hint: "Begynn med å utelukke det du vet hva heter." }; };
const SPORSYN = { "el salón": ["la sala"], "el dormitorio": ["la habitación", "el cuarto", "la recámara"], "el baño": ["el cuarto de baño"], "el armario": ["el ropero", "el clóset"], "la estantería": ["el librero", "la biblioteca", "el estante"], "el ordenador": ["la computadora", "el portátil"], "la escalera": ["las escaleras"], "el tejado": ["el techo"], "el garaje": ["el garage", "la cochera"], "la cafetería": ["el café"], "la escuela": ["el colegio"], "la parada": ["la parada de autobús", "la parada del autobús"], "la estación": ["la estación de tren"], "el estómago": ["la barriga", "la tripa"], "el pelo": ["el cabello"], "la oreja": ["el oído"] };   // andre ord som godtas når delen skal skrives
const SPOR = (b, l) => (r, n) => { const K = l || delene(b), k = r.av(K), s = navnPaa(b, k), fig = F.bilde(b, { spor: k, anim: false }); return n < 3 ? V("Hva heter delen med spørsmålstegnet?", s, andre(r, K.map(q => navnPaa(b, q)), s), `Det er <${s}>.`, { ...ES, fig, hint: "Se på hele tegningen. Hva ligger rundt?" }) : TE("Skriv på spansk hva delen med spørsmålstegnet heter.", [s, ...(SPORSYN[s] || [])].flatMap(x => [x, x.replace(/^(el|la|los|las) /, "")]), `Det er <${s}>.`, { fig, hint: `Ordet begynner på «${s.replace(/^(el|la|los|las) /, "")[0]}».` }); };
// Glosetema: litt over halvparten kommer fra gloselista, resten er egne oppgaver
const glosetema = (o, G, egne, andel = .55) => ferd({ ...o, rask: (r, n) => F.es.raskGlose(G, r, n), oppgave: (n, r) => r.sjanse(andel) ? synonym(G, F.es.gloser(G, n, r)) : r.av(egne[n - 1].filter(Boolean))(r, n) });
const G = t => L(t).map(x => del(x)).map(([es, nb, s, nbs]) => { if (!nbs) throw new Error("Glose mangler noe: " + es); const N = nb.split(" = "); return [es.replace(/ = /g, "|"), [...new Set([...N, ...N.map(x => x.replace(/ \([^()]*\)/g, ""))])].join("|"), s, nbs]; });
const synonym = (G, o) => { if (o.type !== "fyll" || !o.glose || o.tekst.includes("|")) return o; const art = s => (/^(el|la|los|las) /.exec(s) || [""])[0], b = s => s.slice(art(s).length), l = (G.find(g => g[0].split("|")[0] === o.glose) || [""])[0].split("|"), q = hull(o.tekst).rett[0]; return b(l[0]).toLowerCase() !== q.toLowerCase() || l.length < 2 ? o : { ...o, godta: [l.slice(1).filter(x => art(x) === art(l[0])).map(b)] }; };
const tab = l => F.tabell(l.map(r => r.map(e))), skj = (v, t = "presente") => F.es.skjema(v, t), boy = (v, t = "presente", o) => (r, n) => F.es.boying(v, t, n, r, o);
const T_ = (n, k) => F.es.tall(n, k);
/* Grammatikktema: bøyning, setninger og hull, med mer skriving for hver grad. A er egne oppgavelagere til temaet: [lette, vanskelige] */
const gramtema = (o, S, [bo, let = [], van = []]) => { const b = bo ? [bo] : []; return ferd({ ...o, rask: B.rask(S.filter(x => x.h.rett[0].length < 16)), oppgave: grader([
  [...b, ...let, B.fyll(S), B.fyll(S), B.velg(S), B.betyr(S)], [...b, ...let, B.fyll(S), B.velg(S), B.finn(S), B.lytt(S)], [...b, ...let, B.hull(S), B.hull(S), B.finn(S), B.fylle(S), B.bygg(S)],
  [...b, ...van, B.hull(S), B.rett(S), B.fylle(S), B.bygg(S), B.flere(S)], [...b, ...van, B.skriv(S), B.skriv(S), B.rett(S), B.diktat(S), B.hull(S)]]) }); };

/* ============================== MAT OG HELSE ============================== */
const RES_G = G(`el restaurante | restaurant | El [restaurante] abre a las ocho y media. | Restauranten åpner klokka halv ni.
la carta = el menú | meny | La [carta], por favor. | Menyen, takk.
el menú del día | dagens meny (flere retter til fast pris) | El [menú del día] cuesta catorce euros. | Dagens meny koster fjorten euro.
el camarero = el mesero = el mozo | kelner | El [camarero] trae el agua. | Kelneren kommer med vannet.
el primer plato = el primero = la entrada | forrett (første rett) | De [primer plato], una sopa. | En suppe til første rett.
el segundo plato = el segundo = el plato principal | hovedrett (andre rett) | De [segundo plato], pollo con patatas. | Kylling med poteter til hovedrett.
el postre | dessert | De [postre] hay fruta o flan. | Til dessert er det frukt eller karamellpudding.
la bebida | drikke | La [bebida] no está incluida. | Drikke er ikke inkludert.
la cuenta | regning | La [cuenta], por favor. | Regningen, takk.
la propina | driks = tips | Dejamos una [propina]. | Vi legger igjen driks.
la reserva | reservasjon | Tengo una [reserva] para cuatro. | Jeg har en reservasjon for fire.
el cliente | gjest = kunde | El [cliente] pide la cuenta. | Gjesten ber om regningen.
el tenedor | gaffel | Perdone, no tengo [tenedor]. | Unnskyld, jeg har ikke gaffel.
el cuchillo | kniv | Este [cuchillo] no corta bien. | Denne kniven skjærer ikke godt.
la cuchara | skje | Para la sopa necesito una [cuchara]. | Til suppa trenger jeg en skje.
la servilleta | serviett | ¿Me trae una [servilleta]? | Kan jeg få en serviett?
el vaso | glass | Un [vaso] de agua, por favor. | Et glass vann, takk.
la botella | flaske | Una [botella] de agua sin gas. | En flaske vann uten kullsyre.
la sopa | suppe | La [sopa] está fría. | Suppa er kald.
la ensalada | salat | Para mí, una [ensalada]. | En salat til meg.
la carne | kjøtt | Amina no come [carne]. | Amina spiser ikke kjøtt.
el pescado | fisk (som mat) | El [pescado] está muy fresco. | Fisken er veldig fersk.
el pollo | kylling | El [pollo] lleva limón. | Det er sitron på kyllingen.
el arroz | ris | Los frijoles van con [arroz]. | Bønnene serveres med ris.
las patatas fritas = las papas fritas | pommes frites | El filete lleva [patatas fritas]. | Biffen kommer med pommes frites.
el marisco = los mariscos | sjømat = skalldyr | Soy alérgico al [marisco]. | Jeg er allergisk mot skalldyr.
pedir | å bestille = å be om | Yo [pido] una tortilla. | Jeg bestiller en omelett.
traer | å komme med | ¿Me [trae] la carta? | Kan De komme med menyen?
recomendar | å anbefale | ¿Qué me [recomienda]? | Hva anbefaler De meg?
probar | å smake på | ¿Quieres [probar] el gazpacho? | Vil du smake på gazpachoen?
picante | sterk (krydret) | La salsa es muy [picante]. | Sausen er veldig sterk.
salado | salt (for eksempel om suppe) | El arroz está [salado]. | Risen er salt.
dulce | søt | El postre es demasiado [dulce]. | Desserten er for søt.
rico = delicioso = bueno | god (om mat) | ¡Qué [rico]! | Så godt!
frío | kald | El café está [frío]. | Kaffen er kald.
caliente | varm (for eksempel om mat) | Cuidado, el plato está [caliente]. | Forsiktig, tallerkenen er varm.
vegetariano | vegetarisk | ¿Tienen platos [vegetarianos]? | Har dere vegetariske retter?
la mesa | bord | Una [mesa] para dos, por favor. | Et bord til to, takk.`);
const RES = bank(`[Quisiera|Quiso|Queriera] una sopa, por favor. | Jeg vil gjerne ha en suppe, takk. | quis | {Quisiera/Quiero/Querría/Me gustaría} una sopa(,) por favor
¿Me [trae=traes|traigo|trayo]@traer la cuenta, por favor? | Kan De komme med regningen? (til kelneren) | trae | ¿Me {trae/puede traer} la cuenta(,) por favor? ; ¿Puede traerme la cuenta(,) por favor?
De postre [quiero|quieres|queremos]@querer un helado. | Til dessert vil jeg ha en is. | <De primero, de segundo, de postre> = til forrett, hovedrett og dessert. <Yo quiero>. | (Yo) quiero un helado de postre ; {Quisiera/Quiero} un helado de postre ; De postre quisiera un helado
La sopa [está|es|hay]@estar fría. | Suppa er kald. (den skulle vært varm) | estar | =
Una mesa [para|por|a] cuatro, por favor. | Et bord til fire, takk. | <Para> viser hvem noe er til. | Quisiera una mesa para cuatro(,) por favor
[Somos|Estamos|Hay]@ser cinco. ¿Hay mesa? | Vi er fem. Er det ledig bord? | Når vi sier hvor mange vi er, brukes <ser>: <somos cinco>.
Mi hermana [pide|pede|pido]@pedir pescado. | Søsteren min bestiller fisk. | pedir | =
¿Qué [lleva|lleve|llevan]@llevar la ensalada? | Hva er det i salaten? | <¿Qué lleva …?> spør hva en rett inneholder. Nyttig hvis du er allergisk. | ¿Qué {lleva/tiene} la ensalada? ; ¿Qué hay en la ensalada?
Soy [alérgica a los|alérgica los|alérgica de los] frutos secos. | Jeg er allergisk mot nøtter. (Amina snakker) | <Ser alérgico a …> = være allergisk mot.
¿Tienen platos [sin|con|para] carne? | Har dere retter uten kjøtt? | <Sin> betyr uten, <con> betyr med. | ¿{Tiene/Hay} platos sin carne?
Para beber, agua [con|sin|de] gas. | Å drikke: vann med kullsyre. | <Con gas> er med kullsyre, <sin gas> er uten.
Nosotros [pedimos|pidimos|piden]@pedir tres raciones. | Vi bestiller tre småretter til deling. | pedir | (Nosotros) pedimos tres raciones
¿Qué nos [recomienda|recomenda|recomiendo]@recomendar? | Hva anbefaler De oss? | <Recomendar> skifter vokal: <recomiendo, recomienda>. Her sier vi <usted> til kelneren.
El pan [está|es|son]@estar duro. | Brødet er hardt. (det er blitt gammelt) | estar | =
Perdone, esto no es lo que [he pedido=pedí|pido|pide]. | Unnskyld, dette er ikke det jeg har bestilt. | <Lo que he pedido> = det jeg har bestilt. Lær det som et fast uttrykk nå. Tiden kommer på 10. trinn.
La paella [es|está|hay]@ser un plato de arroz. | Paella er en risrett. | Når vi sier **hva** noe er, brukes <ser>. | =
Los tacos [están|son|está]@estar muy ricos. | Tacoene er veldig gode. (vi spiser dem nå) | estar | Los tacos están {muy buenos/buenísimos/riquísimos/deliciosos}
¿[Podemos|Puedemos|Poder]@poder pagar por separado? | Kan vi betale hver for oss? | <Poder> skifter vokal i <puedo, puedes, puede, pueden>, men ikke i <podemos>. | ¿Podemos pagar {por separado/separado/cada uno lo suyo}?
¿[Nos|Se|Os] trae otra botella de agua? | Kan De komme med en flaske vann til (til oss)? | <Nos> = oss, til oss. <Otra> har aldri <una> foran.
El camarero nos [sirve|serve|sirvo]@servir la comida. | Kelneren serverer oss maten. | <Servir> skifter fra e til i: <sirvo, sirve>, men <servimos>. | =`, { quis: "<Quisiera> er den høflige måten å si «jeg vil gjerne ha». <Quiero> er mer direkte.", trae: "Til en kelner brukes ofte <usted>: <¿Me trae …?> = kan De komme med … til meg? I Spania sier mange også <¿Me traes …?>", estar: "Hvordan maten er akkurat nå (kald, varm, god, salt), sies med <estar>.", pedir: "<Pedir> skifter fra e til i: <pido, pides, pide, piden>, men <pedimos, pedís>." }, "Hvem snakker, og til hvem? Handler det om hva noe er, eller hvordan det er nå?");
const RES_S = samtaler(`Dere kommer inn. :: Camarera: Buenas noches. ¿Tienen reserva? / Du: … || Sí, a nombre de Hansen. | Sí, una botella de agua. | Sí, está muy rico. || <A nombre de …> = i navnet … Det er det hun trenger for å finne bordet.
Kelneren tar bestillingen. :: Camarero: ¿Qué van a tomar de primero? / Du: … || Para mí, la ensalada. | Para mí, el postre y la cuenta. | A las nueve, por favor. || <De primero> er første rett. <Para mí> = til meg.
Kelneren spør om drikke. :: Camarero: ¿Y para beber? / Du: … || Un zumo de naranja, por favor. | Un tenedor, por favor. | Una sopa de tomate, por favor. || Han spør hva du vil drikke.
Suppa er kald. :: Du: Perdone, la sopa está fría. / Camarera: … || Lo siento mucho. Ahora mismo la caliento. | Muchas gracias, está muy rica. | Sí, hace frío en la calle. || Du klager høflig, og hun beklager: <lo siento mucho>. <Ahora mismo la caliento> = jeg varmer den med en gang.
Amina er allergisk. :: Amina: ¿La tarta lleva nueces? / Camarero: … || Sí, pero el flan no lleva. | Sí, pero es de chocolate negro. | No, lleva cinco minutos. || <Nueces> er valnøtter. Han sier at kaka har det, men ikke puddingen.
Alle er mette. :: Camarero: ¿Todo bien? ¿Algo más? / Lucía: … || No, gracias. La cuenta, por favor. | No, gracias. La carta, por favor. | Sí, gracias. No quiero nada. || De er ferdige og vil betale. <La cuenta> er regningen, <la carta> er menyen.
Lucía får feil mat. :: Lucía: Perdone, esto no es lo que he pedido. / Camarera: … || Ay, disculpe. ¿Qué ha pedido? | Ay, qué bueno. ¿Está rico? | De nada. ¡Buen provecho! || Hun har fått feil rett. <Disculpe> = unnskyld. <¿Qué ha pedido?> = hva har De bestilt? Den tiden lærer du på 10. trinn.
Du vet ikke hva du vil ha. :: Du: ¿Qué me recomienda? / Camarera: … || El bacalao está muy fresco hoy. | El menú está encima de la mesa. | La cocina cierra a las once hoy. || Hun anbefaler torsken fordi den er fersk.
Regningen kommer. :: Thiago: ¿La propina está incluida? / Mozo: … || No, no está incluida. | No, el agua no tiene gas. | Sí, la próxima mesa está libre. || <Incluida> = inkludert. I Argentina er det vanlig å legge igjen litt driks.`);
const RES_D = dialoger(`@ Et måltid på restaurant.
Camarero: Buenas tardes. ¿Mesa para dos?
Amina: Sí, por favor. ¿Nos trae la carta?
Camarero: Aquí tienen. ¿Qué van a comer?
Amina: Dos tortillas y una ensalada, por favor.
Camarero: Muy bien. ¿Y para beber?
Amina: Agua sin gas, gracias.
@ Dessert og regning.
Camarera: ¿Van a tomar postre?
Jonas: ¿Qué postres hay?
Camarera: Hay flan, fruta y helado de limón.
Jonas: Un flan para mí. Y después la cuenta.
Camarera: Muy bien. ¿Van a pagar con tarjeta?
Jonas: No, en efectivo.
@ Noe er galt med maten.
Lucía: Perdone, señor.
Camarero: Sí, dígame.
Lucía: Mi filete está frío.
Camarero: Lo siento mucho. ¿Le traigo otro?
Lucía: Sí, por favor. Muy amable.
@ Hugo ringer og bestiller bord.
Señora: Restaurante El Puente, buenos días.
Hugo: Buenos días. Quisiera reservar una mesa para el sábado.
Señora: ¿Para cuántas personas?
Hugo: Para seis.
Señora: ¿A qué hora?
Hugo: A las nueve. A nombre de Romero.
@ Camila bestiller lunsj i Bogotá.
Mesero: Buenas. ¿Qué desea?
Camila: ¿Qué lleva el ajiaco?
Mesero: Pollo, papas y maíz.
Camila: ¡Qué rico! Uno, por favor. ¿Es muy grande?
Mesero: Sí, es un plato muy completo.
Camila: Entonces solo eso y un jugo de mora.
@ Et bord ute.
Mateo: Buenas noches. ¿Hay una mesa libre en la terraza?
Mesera: ¿Cuántos son?
Mateo: Somos tres.
Mesera: En la terraza no, pero dentro hay una libre.
Mateo: Está bien, dentro entonces.`);
// Meny: les den, regn ut, og finn det som passer
const MENYER = [{ navn: "Casa Pepa", l: [["Gazpacho", 5, "v"], ["Ensalada mixta con atún", 7, "f"], ["Tortilla de patatas", 6, "v"], ["Pollo con arroz", 11, "k"], ["Merluza a la plancha", 14, "f"], ["Flan", 4, "v"]], nb: { "Ensalada mixta con atún": "salat med tunfisk", "Merluza a la plancha": "stekt lysing (fisk)", "Tortilla de patatas": "omelett med potet", Gazpacho: "kald tomatsuppe", "Pollo con arroz": "kylling med ris", Flan: "karamellpudding" } }, { navn: "Bar La Esquina", l: [["Bocadillo de queso", 4, "v"], ["Bocadillo de jamón", 5, "k"], ["Calamares fritos", 9, "f"], ["Patatas bravas", 6, "v"], ["Hamburguesa con queso", 10, "k"], ["Helado de chocolate", 3, "v"]], nb: { "Bocadillo de queso": "baguett med ost", "Bocadillo de jamón": "baguett med skinke", "Calamares fritos": "stekt blekksprut", "Patatas bravas": "stekte poteter med sterk saus", "Hamburguesa con queso": "hamburger med ost", "Helado de chocolate": "sjokoladeis" } }, { navn: "El Jardín", l: [["Sopa de verduras", 5, "v"], ["Croquetas de pollo", 7, "k"], ["Arroz con setas", 10, "v"], ["Filete con patatas", 15, "k"], ["Salmón con limón", 16, "f"], ["Tarta de manzana", 5, "v"]], nb: { "Sopa de verduras": "grønnsakssuppe", "Croquetas de pollo": "kroketter med kylling", "Arroz con setas": "ris med sopp", "Filete con patatas": "biff med poteter", "Salmón con limón": "laks med sitron", "Tarta de manzana": "eplekake" } }];
const mArt = x => `${/^(Ensal|Tort|Merl|Hamb|Sopa|Tarta)/.test(x) ? "la" : /^(Patatas|Croq)/.test(x) ? "las" : /^Cal/.test(x) ? "los" : "el"} ${x.toLowerCase()}`, menyFig = m => F.tabell([[m.navn, "€"], ...m.l.map(x => [x[0], String(x[1])])]);
const meny = (r, n) => { const m = r.av(MENYER), fig = menyFig(m), q = r.hel(0, n < 3 ? 1 : 2), nb = x => `${x[0]}: ${m.nb[x[0]]}`;
  if (q === 0) { const [a, b] = r.trekk(m.l, 2), k = n > 2 ? r.hel(2, 3) : 1, t = a[1] * k + b[1]; return { type: "tall", sp: k > 1 ? `<Para mis ${T_(k, "m")} amigos, ${mArt(a[0])}. Para mí, ${mArt(b[0])}.> Hva blir prisen til sammen?` : `<Para mí, ${mArt(a[0])} y ${mArt(b[0])}, por favor.> Hva blir prisen?`, fig, svar: t, enhet: "euro", losning: `${nb(a)}, ${a[1]} €. ${nb(b)}, ${b[1]} €. ${k > 1 ? `${k} · ${a[1]} + ${b[1]}` : `${a[1]} + ${b[1]}`} = ${t}.`, hint: k > 1 ? "Vennene bestiller én hver. Finn rettene i menyen, og legg sammen." : "Finn rettene i menyen, og legg sammen." }; }
  if (q === 1) { const x = r.av(m.l); return V(`Hva får du når du bestiller <${x[0]}>?`, m.nb[x[0]], andre(r, m.l.map(y => m.nb[y[0]]), m.nb[x[0]]), `<${x[0]}> er ${m.nb[x[0]]}.`, { fig, hint: "Se etter et ord du kjenner, for eksempel navnet på en matvare." }); }
  const ok = m.l.filter(x => x[2] === "v").map(x => x[0]), ikke = m.l.filter(x => x[2] !== "v").map(x => x[0]); return FV("Amina spiser verken kjøtt eller fisk. Hva kan hun velge?", ok, ikke, m.l.map(x => ({ t: `${nb(x)}` })), { ...ES, fig, hint: "Finn ordene for kjøtt, kylling, skinke og fisk først, og stryk dem." }); };
const RESORT = SO("Sier gjesten: ¿Me trae la carta? ; La cuenta, por favor. ; Para mí, el pescado. ; ¿Qué me recomienda? ; Somos cuatro. / Sier kelneren: ¿Qué van a tomar? ; ¿Tienen reserva? ; ¿Y de postre? ; ¿Algo más? ; Enseguida les traigo el pan.", "Hvem sier hva på restaurant?", "Gjesten spør og bestiller for seg selv (<me, para mí>). Kelneren spør gjestene (<van, tienen, les>).", 3);
glosetema({ id: "es9-restaurant", kap: "Mat og helse", navn: "På restaurant", ikon: "🍽️", om: "Bestill, spør om maten, klag høflig og betal.",
  forklar: () => [
    { t: "Et måltid i Spania har ofte to retter og dessert: <de primero, de segundo, de postre>. <El menú del día> er en fast pris for alt sammen, vanligvis midt på dagen.", f: menyFig(MENYER[0]) },
    { t: "Høflig bestilling: <Quisiera …> (jeg vil gjerne ha) eller <Para mí, …> (til meg). <¿Me trae …?> = kan De komme med …?", f: prat([["Camarero", "¿Qué va a tomar de primero?"], ["Jonas", "Quisiera el gazpacho, por favor."], ["Camarero", "¿Y de segundo?"], ["Jonas", "Para mí, el pollo."]]) },
    { t: "Hvordan maten er akkurat nå, sies med <estar>. Hva slags mat det er, sies med <ser>.", f: tab([["Spansk", "Norsk"], ["<La sopa está fría.>", "Suppa er kald."], ["<¡Está muy rico!>", "Det smaker veldig godt!"], ["<El gazpacho es una sopa fría.>", "Gazpacho er en kald suppe."]]) },
    { t: "Å klage høflig går sånn: si unnskyld, si hva som er galt, og takk.", f: prat([["Amina", "Perdone, la tortilla está fría."], ["Camarera", "Lo siento mucho. Le traigo otra."], ["Amina", "Muchas gracias."]]) },
    { t: "Er du allergisk, er dette setningene du må kunne: <Soy alérgico a …> (gutt) eller <Soy alérgica a …> (jente), og <¿Lleva nueces?> = er det valnøtter i den? <Los frutos secos> er nøtter." }
  ] }, RES_G, [
    [meny, RESORT, B.betyr(RES), B.fyll(RES), replikk(RES_S)], [meny, B.fyll(RES), replikk(RES_S), RESORT, B.lytt(RES), samtaleRekke(RES_D)], [meny, B.hull(RES), replikk(RES_S), samtaleRekke(RES_D), B.fyll(RES), B.velg(RES)],
    [meny, B.hull(RES), B.rett(RES), samtaleRekke(RES_D), replikk(RES_S), B.fylle(RES)], [B.skriv(RES), B.rett(RES), B.diktat(RES), B.hull(RES), B.bygg(RES), meny]]);

/* ---------- Kroppen og helsa ---------- */
const KR_G = G(`la cabeza | hode | Me duele la [cabeza]. | Jeg har vondt i hodet.
la espalda | rygg | A mi abuelo le duele la [espalda]. | Bestefaren min har vondt i ryggen.
el brazo | arm | Tengo el [brazo] roto. | Jeg har brukket armen.
la mano | hånd | Escribo con la [mano] izquierda. | Jeg skriver med venstre hånd.
el dedo | finger | Me duele el [dedo]. | Jeg har vondt i fingeren.
la pierna | bein (hele beinet) | Mi hermano tiene la [pierna] rota. | Broren min har brukket beinet.
la rodilla | kne | Me duele la [rodilla] cuando corro. | Jeg har vondt i kneet når jeg løper.
el pie | fot | Tengo el [pie] frío. | Jeg er kald på foten.
el estómago = la barriga = la tripa | mage | Me duele el [estómago]. | Jeg har vondt i magen.
el cuello | nakke = hals (utvendig) | Tengo el [cuello] rígido. | Jeg er stiv i nakken.
la garganta | hals (inni) | Me duele la [garganta] y tengo tos. | Jeg har vondt i halsen og hoster.
el hombro | skulder | Lleva la mochila en el [hombro]. | Hun har sekken på skulderen.
el ojo | øye | Tengo algo en el [ojo]. | Jeg har noe i øyet.
la oreja | øre (utenpå) | El perro tiene una [oreja] blanca. | Hunden har ett hvitt øre.
el oído | øre (inni) = hørsel | Al niño le duele el [oído]. | Barnet har øreverk.
la nariz | nese | Tengo la [nariz] roja. | Jeg er rød på nesen.
la boca | munn | Abra la [boca], por favor. | Åpne munnen, er De snill.
el diente | tann | Me duele un [diente]. | Jeg har vondt i en tann.
el pelo = el cabello | hår | Camila tiene el [pelo] largo. | Camila har langt hår.
la fiebre | feber | Mateo tiene [fiebre]. | Mateo har feber.
la tos | hoste | Tengo [tos] por la noche. | Jeg har hoste om natta.
el resfriado = el catarro = el resfrío | forkjølelse | Es solo un [resfriado]. | Det er bare en forkjølelse.
la gripe = la gripa | influensa | Con [gripe] hay que descansar. | Når man har influensa, må man hvile.
el dolor | smerte | El [dolor] es muy fuerte. | Smerten er veldig sterk.
el médico = el doctor | lege | El [médico] me mira la garganta. | Legen ser på halsen min.
la enfermera | sykepleier (kvinne) | La [enfermera] es muy amable. | Sykepleieren er veldig vennlig.
la pastilla | tablett = pille | Tomo una [pastilla] cada ocho horas. | Jeg tar en tablett hver åttende time.
el jarabe | hostesaft | El [jarabe] es muy dulce. | Hostesaften er veldig søt.
la receta | resept = oppskrift | La doctora me da una [receta]. | Legen gir meg en resept.
la cita | time (for eksempel hos legen) | Tengo [cita] con la médica a las diez. | Jeg har time hos legen klokka ti.
enfermo | syk | Hoy Hugo está [enfermo]. | I dag er Hugo syk.
sano | frisk = sunn | Estoy [sano] otra vez. | Jeg er frisk igjen.
cansado | sliten = trøtt | Estoy muy [cansado]. | Jeg er veldig sliten.
mareado | svimmel | Estoy [mareado]. | Jeg er svimmel.
descansar | å hvile | Tienes que [descansar]. | Du må hvile.
sentirse = encontrarse | å føle seg | No me [siento] bien. | Jeg føler meg ikke bra.`);
const RK = { d: "<Doler> virker som <gustar>: det er kroppsdelen som gjør vondt. <Me duele> om én del, <me duelen> om flere.", hvem: "Det lille ordet sier hvem som har vondt: <me> (meg), <te> (deg), <le> (ham, henne), <nos> (oss), <os> (dere), <les> (dem).", art: "På spansk sier vi <la cabeza>, ikke «mi cabeza», for <me> sier alt hvem sin det er.", tener: "Feber, hoste, vondt og forkjølelse **har** man, med <tener>.", est: "Hvordan man er akkurat nå (syk, sliten, svimmel), sies med <estar>." };
const KR = bank(`Me [duele|duelo|duelen]@doler la cabeza. | Jeg har vondt i hodet. | d | Tengo dolor de cabeza
[Tengo|Soy|Estoy]@tener fiebre. | Jeg har feber. | tener | (Yo) tengo fiebre
Hugo [está|es|tiene]@estar enfermo. | Hugo er syk. | est | =
Me [duelen|duele|dolen]@doler los pies. | Jeg har vondt i føttene. | d | Tengo dolor de pies
Me duele [la|mi|el] rodilla. | Jeg har vondt i kneet. | art | =
¿Qué te [duele|dueles|dolor]@doler? | Hvor har du vondt? | <¿Qué te duele?> betyr ordrett «Hva gjør deg vondt?» | ¿Dónde te duele?
A Lucía [le|la|se] duele la espalda. | Lucía har vondt i ryggen. | hvem | Lucía tiene dolor de espalda
[Tengo|Hago|Soy]@tener dolor de garganta. | Jeg har vondt i halsen. | <Tener dolor de …> er en annen måte å si <me duele> på. | (Yo) tengo dolor de garganta ; Me duele la garganta
Camila [está|es|hay]@estar muy cansada. | Camila er veldig sliten. | est | =
[Tienes que|Tienes|Hay]@tener beber mucha agua. | Du må drikke mye vann. (til en venn) | <Tener que> + infinitiv = å måtte. | (Tú) tienes que {beber/tomar} mucha agua
A mis padres les [duelen|duele|dolen]@doler las piernas. | Foreldrene mine har vondt i beina. | d | =
No me [siento|sento|siente]@sentirse bien. | Jeg føler meg ikke bra. | <Sentirse> skifter vokal: <me siento, te sientes, se siente>. | {No me encuentro/No me siento} bien
¿A vosotros [os|vos|les] duele el estómago? | Har dere vondt i magen? (til venner i Spania) | hvem
Tome una pastilla [cada|todo|en] ocho horas. | Ta en tablett hver åttende time. (legen sier <usted>) | <Cada> + tid = hver: <cada día, cada ocho horas>.
[Tengo|Hago|Soy] que ir al médico. | Jeg må gå til legen. | <Tener que> + infinitiv. | (Yo) tengo que ir {al médico/a la médica/al doctor/a la doctora}
A Mateo le [duelen|duele|duelo]@doler los ojos por la pantalla. | Mateo har vondt i øynene på grunn av skjermen. | d | A Mateo le duelen los ojos por culpa de la pantalla
Tengo la nariz [tapada|tapado|tapadas]. | Jeg er tett i nesen. | <La nariz> er hunkjønn entall. <Tapada> = tett. | =
Para la tos, el médico me da [un jarabe|una carta|un horario]. | Mot hosten gir legen meg en hostesaft. | <El jarabe> er hostesaft.
Hace tres días que [tengo|tenía|tiene]@tener tos. | Jeg har hatt hoste i tre dager. | <Hace tres días que …> + nåtid betyr at det har vart i tre dager og fortsatt gjør det. | Tengo tos desde hace tres días ; Llevo tres días con tos`, RK, "Hvem har vondt? Er det én kroppsdel eller flere?");
const KR_S = samtaler(`Hos legen. :: Doctora: ¿Qué te pasa? / Mateo: … || Me duele la garganta y tengo fiebre. | Tengo catorce años y vivo aquí. | Me gusta mucho la garganta. || <¿Qué te pasa?> = hva feiler det deg?
Jonas vrir foten på trening. :: Jonas: ¡Ay! ¡Mi pie! / Lucía: … || ¿Puedes caminar? | ¿Puedes comer? | ¿Dónde está tu zapato? || Hun sjekker om foten er skadet ved å spørre om han kan gå.
Læreren ser på Hugo. :: Profesor: Hugo, estás muy pálido. ¿Estás bien? / Hugo: … || No, estoy mareado. | No, soy moreno. | Sí, me duele mucho todo. || <Pálido> er blek, og det passer med å være svimmel. <Soy moreno> handler om utseendet hans til vanlig.
Legen skriver resept. :: Doctor: Tome este jarabe tres veces al día. / Señora: … || ¿Antes o después de las comidas? | ¿Tres jarabes o cuatro pastillas al año? | Sí, son las tres del día. || Det er et vanlig spørsmål å stille om medisin.
Camila melder avbud. :: Camila: No voy a entrenar hoy. Me duele la rodilla. / Amina: … || Vaya, qué pena. ¡Que te mejores! | Vaya, qué bien. ¡Buen viaje! | Vaya, qué rico. ¡Buen provecho! || <¡Que te mejores!> er «god bedring».
På apoteket. :: Farmacéutica: ¿En qué puedo ayudarte? / Du: … || ¿Tiene algo para la tos? | ¿Tiene algo para el postre? | ¿Tiene la cuenta, por favor? || <Algo para la tos> = noe mot hoste.
Thiago ringer legekontoret. :: Thiago: Quisiera pedir una cita. / Recepcionista: … || ¿Le viene bien el jueves a las diez? | ¿Le duele el jueves a las diez? | ¿Quiere una mesa para dos? || <Una cita> er en time. <¿Le viene bien …?> = passer det …?
Amina er bekymret. :: Amina: ¿Desde cuándo te duele? / Mateo: … || Desde el lunes. | Hasta la rodilla. | Cada persona. || <¿Desde cuándo?> = siden når? Svaret må være et tidspunkt.
Legen gir råd. :: Doctora: No es grave. Tienes que descansar unos días. / Lucía: … || ¿Y cuándo puedo volver a jugar? | ¿Y cuándo es la gripe? | ¿Y cuántos días tiene la semana? || <Volver a> + infinitiv = gjøre noe igjen. Hun vil vite når hun kan spille igjen.`);
const KRD = [["la cabeza", 0, "hodet"], ["los ojos", 1, "øynene"], ["la espalda", 0, "ryggen"], ["las piernas", 1, "beina"], ["el estómago", 0, "magen"], ["los pies", 1, "føttene"], ["la garganta", 0, "halsen"], ["las manos", 1, "hendene"], ["el brazo", 0, "armen"], ["los oídos", 1, "ørene"], ["la rodilla", 0, "kneet"], ["los hombros", 1, "skuldrene"]], KRH = [["me", "Jeg", "(A mí) "], ["le", "Hugo", "A Hugo "], ["le", "Camila", "A Camila "], ["nos", "Vi", "(A nosotros/A nosotras) "], ["les", "Vennene mine", "A mis {amigos/amigas} "], ["le", "Bestemoren min", "A mi abuela "]];
const krDuele = (r, n) => { const [d, f, nb] = r.av(KRD), [p, hvem, a] = r.av(n < 2 ? KRH.slice(0, 2) : KRH), v = f ? "duelen" : "duele", ikke = f ? "duele" : "duelen", S = (x, y) => utvid(`${a}${x} ${y} ${d}.`), OG = { "el estómago": ["la barriga", "la tripa", "la panza"], "los oídos": ["las orejas"] }[d] || [], q = `${hvem} har vondt i ${nb}.`, andreP = r.av(["me", "te", "le", "nos", "les"].filter(x => x !== p)), l = [{ t: `<${S(p, v)[0]}>` }, { t: `<${stor(d)}> er ${f ? "flertall, så det heter <duelen>" : "entall, så det heter <duele>"}. ${RK.hvem}` }];
  return n < 4 ? V(`Hvordan sier du dette på spansk? «${q}»`, S(p, v)[0], [S(p, ikke)[0], S(andreP, v)[0], S(p, "duelo")[0]], l, { ...ES, hint: "Først: hvem har vondt? Så: er det én ting eller flere som gjør vondt?" }) : TE(`Skriv på spansk: «${q}» Bruk <doler>.`, [d, ...OG].flatMap(z => S(p, v).flatMap(x => [x.replace(d, z), ...(a.startsWith("A ") ? [`${stor(p)} ${v} ${z} ${a[0].toLowerCase()}${utvid(a)[0].slice(1)}.`] : [])])), l, { hint: `Kroppsdelen er <${d}>. Begynn med <${stor(S(p, v)[0].split(" ")[0])}>.` }); };
const RAAD = parbank(`Tengo sed. = Tienes que beber agua.
Tengo mucho sueño. = Tienes que dormir un poco.
Me duele la espalda. = Tienes que llevar menos libros en la mochila.
Tengo hambre. = Tienes que comer algo.
Me duelen los ojos. = Tienes que apagar el móvil.
Tengo frío. = Tienes que ponerte un jersey.
Tengo calor. = Tienes que quitarte la chaqueta.
Tengo fiebre muy alta. = Tienes que llamar al médico.
Me duele un diente. = Tienes que pedir cita con el dentista.
Me duelen los pies. = Tienes que quitarte los zapatos.`);
glosetema({ id: "es9-kropp", kap: "Mat og helse", navn: "Kroppen og legen", ikon: "🩺", om: "Si hvor du har vondt, og forstå rådene du får.",
  forklar: () => [
    { t: "Kroppen. Trykk på delene og les.", f: F.bilde("es-cuerpo", { utforsk: true }) },
    { t: "Ansiktet: <la cara>. Øret du ser, er <la oreja>. Øret inni hodet, som kan gjøre vondt, er <el oído>.", f: F.bilde("es-cara", { utforsk: true }) },
    { t: "**Jeg har vondt i …** heter <me duele> + kroppsdelen. Det virker som <me gusta>: gjør flere ting vondt, heter det <me duelen>.", f: tab([["Spansk", "Norsk"], ["<Me duele la cabeza.>", "Jeg har vondt i hodet."], ["<Me duelen los pies.>", "Jeg har vondt i føttene."], ["<Te duele la mano.>", "Du har vondt i hånda."], ["<A Lucía le duele el brazo.>", "Lucía har vondt i armen."]]) },
    { t: "Noe **har** man (<tener>), og noe **er** man (<estar>).", f: tab([["Med tener", "Med estar"], ["<tener fiebre> (feber)", "<estar enfermo> (syk)"], ["<tener tos> (hoste)", "<estar cansado> (sliten)"], ["<tener dolor de cabeza> (vondt i hodet)", "<estar mareado> (svimmel)"]]) },
    { t: "Hos legen spør de <¿Qué te pasa?> (hva feiler det deg?) og <¿Desde cuándo?> (siden når?). <Desde ayer> = siden i går. Til en som er syk, sier du <¡Que te mejores!> (god bedring).", f: prat([["Doctora", "¿Qué te pasa?"], ["Mateo", "Tengo fiebre y me duele la garganta."], ["Doctora", "¿Desde cuándo?"], ["Mateo", "Desde ayer."]]) }
  ] }, KR_G, [
    [TR("es-cuerpo"), TR("es-cara"), krDuele, B.betyr(KR), B.fyll(KR)], [SPOR("es-cuerpo"), SPOR("es-cara"), krDuele, B.fyll(KR), replikk(KR_S), PA(RAAD, "Hvilket råd passer?", 4, true)], [SPOR("es-cuerpo"), krDuele, B.hull(KR), replikk(KR_S), B.finn(KR), PA(RAAD, "Hvilket råd passer?", 4, true), SPOR("es-cara")],
    [krDuele, B.hull(KR), B.rett(KR), replikk(KR_S), PA(RAAD, "Hvilket råd passer?", 5, true), B.fylle(KR)], [krDuele, B.skriv(KR), B.rett(KR), B.diktat(KR), B.hull(KR), B.bygg(KR)]]);

/* ============================== VÆR OG FRITID ============================== */
const VA_G = G(`el tiempo | vær = tid | ¿Qué [tiempo] hace hoy? | Hvordan er været i dag?
el sol | sol | Hace [sol] en la playa. | Det er sol på stranda.
la lluvia | regn | No me gusta la [lluvia]. | Jeg liker ikke regnet.
la nieve | snø | La [nieve] es blanca. | Snøen er hvit.
el viento | vind | Hoy hace mucho [viento]. | I dag blåser det mye.
la nube | sky | Hay una [nube] negra. | Det er en svart sky.
la tormenta | tordenvær = uvær | Hay una [tormenta] en el mar. | Det er uvær på havet.
la niebla | tåke | Con la [niebla] no veo la calle. | I tåka ser jeg ikke gata.
el hielo | is (frosset vann) | Hay [hielo] en la carretera. | Det er is på veien.
el arcoíris | regnbue | ¡Mira, un [arcoíris]! | Se, en regnbue!
el cielo | himmel | El [cielo] está azul. | Himmelen er blå.
el grado | grad | Estamos a un [grado]. | Det er én grad.
la temperatura | temperatur | La [temperatura] sube en junio. | Temperaturen stiger i juni.
el paraguas | paraply | Llueve. Necesito el [paraguas]. | Det regner. Jeg trenger paraplyen.
la primavera | vår | En [primavera] hay flores. | Om våren er det blomster.
el verano | sommer | En [verano] nado en el mar. | Om sommeren svømmer jeg i havet.
el otoño | høst | En [otoño] los árboles están rojos y amarillos. | Om høsten er trærne røde og gule.
el invierno | vinter | En [invierno] esquiamos. | Om vinteren går vi på ski.
hace calor | det er varmt | En agosto [hace calor]. | I august er det varmt.
hace frío | det er kaldt | En enero [hace frío]. | I januar er det kaldt.
hace buen tiempo | det er fint vær | [Hace buen tiempo] para salir. | Det er fint vær til å gå ut.
hace mal tiempo | det er dårlig vær | [Hace mal tiempo] y nos quedamos en casa. | Det er dårlig vær, og vi blir hjemme.
llueve | det regner | En Bergen [llueve] mucho. | I Bergen regner det mye.
nieva | det snør | En Tromsø [nieva] en marzo. | I Tromsø snør det i mars.
está nublado | det er overskyet | Hoy [está nublado], pero no llueve. | I dag er det overskyet, men det regner ikke.
seco | tørr | El norte de Chile es muy [seco]. | Nord i Chile er det veldig tørt.
húmedo | fuktig | El clima de la selva es [húmedo]. | Klimaet i regnskogen er fuktig.
el clima | klima | El [clima] de Canarias es muy suave. | Klimaet på Kanariøyene er veldig mildt.
la montaña | fjell | En la [montaña] hay nieve. | På fjellet er det snø.
la playa | strand | Vamos a la [playa] cuando hace sol. | Vi drar på stranda når det er sol.
el pronóstico | værmelding = prognose | Miro el [pronóstico] en el móvil. | Jeg ser på værmeldingen på mobilen.
mañana | i morgen | [Mañana] va a hacer sol. | I morgen blir det sol.
fuerte | sterk | El viento es muy [fuerte]. | Vinden er veldig sterk.`);
const RV = { hace: "Mye om været sies med <hace>: <hace sol, hace calor, hace frío, hace viento>. Det er ordrett «det gjør sol».", llueve: "<Llueve> (det regner) og <nieva> (det snør) er egne verb, og trenger ikke noe ord for «det».", esta: "Himmelen beskrives med <está>: <está nublado, está despejado>.", mucho: "<Calor, frío, sol> og <viento> er substantiv. «Veldig varmt» blir derfor <mucho calor>, ikke «muy calor».", hay: "Tåke, skyer, tordenvær og is **finnes**: <hay niebla, hay nubes, hay tormenta>." };
const VA = bank(`Hoy [hace=hay|es|está]@hacer sol. | I dag er det sol. | hace | Hoy {hace/hay} sol ; {Hace/Hay} sol hoy
[Llueve|Hace lluvia|Es lluvia]@llover mucho en Bergen. | Det regner mye i Bergen. | llueve | En Bergen llueve mucho
En invierno [hace|es|tiene]@hacer frío. | Om vinteren er det kaldt. | hace | Hace frío en (el) invierno
Hoy hace [mucho|muy|mucha] calor. | I dag er det veldig varmt. | mucho | Hace mucho calor hoy
El cielo [está|es|hace]@estar nublado. | Himmelen er overskyet. | esta | =
En las montañas [nieva|neva|nievan]@nevar mucho. | På fjellet snør det mye. | <Nevar> skifter vokal: <nieva>. | Nieva mucho en {las montañas/la montaña} ; En la montaña nieva mucho
[Hay|Hace|Está] niebla en el puerto. | Det er tåke i havna. | hay | En el puerto hay niebla
¿Qué tiempo [hace|es|está]@hacer hoy? | Hvordan er været i dag? | hace | ¿Cómo está el tiempo hoy? ; Hoy, ¿qué tiempo hace? ; ¿Qué tal el tiempo hoy?
[Estamos a|Estamos|Somos a] tres grados. | Det er tre grader. | Gradene sies med <estamos a>: <Estamos a tres grados>. Man kan også si <Hace tres grados>. | {Estamos a/Hace/Hay} tres grados
Cuando [hace|está|haz]@hacer viento, no vamos en barco. | Når det blåser, drar vi ikke med båt. | hace | No vamos en barco cuando hace viento
En verano no [hace|hay|es]@hacer mucho frío. | Om sommeren er det ikke veldig kaldt. | hace
Si [llueve|llove|llover]@llover, llevo el paraguas. | Hvis det regner, tar jeg med paraplyen. | <Llover> skifter vokal: <llueve>. | Llevo el paraguas si llueve ; Si llueve, {llevo/cojo/tomo} el paraguas
Hace [buen|bueno|bien] tiempo. | Det er fint vær. | <Bueno> mister <-o> foran et hankjønnsord i entall: <buen tiempo>. På samme måte <mal tiempo>. | =
En Lima casi nunca [llueve|llueven|lluvia]@llover. | I Lima regner det nesten aldri. | llueve | Casi nunca llueve en Lima ; En Lima no llueve casi nunca
Tengo [mucho|muy|mucha] frío. | Jeg er veldig kald. | En person <tiene frío>. Været <hace frío>. <Frío> er et substantiv, så det heter <mucho>. | (Yo) tengo mucho frío
La sopa [está|hace|tiene]@estar fría y en la calle hace frío. | Suppa er kald, og det er kaldt ute. | Tre slags kulde: <está frío> (en ting), <tiene frío> (en person), <hace frío> (været).
Mañana [va a|van a|va]@ir hacer sol en el sur. | I morgen blir det sol i sør. | Framtid sies med <ir a> + infinitiv. Været har <va a>. | En el sur va a hacer sol mañana ; Mañana va a hacer sol en el sur
En julio es [invierno|verano|otoño] en Argentina. | I juli er det vinter i Argentina. | Argentina ligger sør for ekvator, så årstidene er motsatt av våre.
En el norte de España llueve [más que|más de|mucho que] en el sur. | Nord i Spania regner det mer enn i sør. | <Más que> = mer enn.`, RV, "Handler det om været, om himmelen eller om en person?");
const VA_S = samtaler(`Amina ringer Lucía. :: Amina: ¿Qué tiempo hace en Sevilla? / Lucía: … || Hace mucho calor, cuarenta grados. | Tengo mucho tiempo esta tarde. | Son las cuatro y media. || <¿Qué tiempo hace?> spør om været. <Tiempo> kan også bety tid.
Jonas forteller om Norge. :: Jonas: Hoy estamos a quince grados bajo cero. / Mateo: … || ¡Qué frío! ¿Vas al instituto igual? | ¡Qué calor! ¿Vas a la playa? | ¡Qué bien! ¿Tienes quince años? || <Bajo cero> = under null.
Hugo er på vei ut. :: Madre: Va a llover. / Hugo: … || Vale, llevo el paraguas. | Vale, llevo las gafas de sol. | Vale, no llevo zapatos. || <Va a llover> = det kommer til å regne.
Camila forteller om Bogotá. :: Jonas: ¿Hace calor en Bogotá en julio? / Camila: … || No mucho. Está a dos mil seiscientos metros. | No mucho. Está al lado de julio. | Sí, porque es la capital del país. || Byen ligger høyt, så det er kjølig hele året.
Thiago pakker til jul. :: Amina: ¿Vas a la playa en diciembre? / Thiago: … || Claro, aquí es verano. | Claro, aquí nieva mucho. | Claro, la playa es diciembre. || Årstidene er motsatt på den sørlige halvkule.
Lucía og Hugo ser ut av vinduet. :: Lucía: Hay relámpagos. / Hugo: … || Entonces no salimos a nadar. | Entonces hace mucho sol. | Entonces abrimos el paraguas en el agua. || <Los relámpagos> er lyn. Da skal man ikke bade.`);
const VAPAR = parbank(`Hace sol = Jeg tar på meg solbriller.
Llueve = Jeg tar med paraply.
Nieva = Jeg går på ski.
Hace mucho calor = Jeg bader og drikker mye vann.
Hace mucho frío = Jeg tar på meg lue og votter.
Hace mucho viento = Paraplyen vrenger seg.
Hay niebla = Jeg ser nesten ingenting.
Hay tormenta = Jeg ser lyn og hører torden.
Hay hielo en la calle = Jeg må passe på så jeg ikke sklir.`);
const VKART = [["Bilbao", "llueve", "det regner", 12], ["Madrid", "está nublado", "det er overskyet", 15], ["Sevilla", "hace sol", "det er sol", 24], ["Barcelona", "hace viento", "det blåser", 17], ["Granada", "nieva", "det snør", 0], ["Vigo", "hay niebla", "det er tåke", 10], ["Valencia", "hay tormenta", "det er tordenvær", 18]];
const vaerTavle = (r, n) => { const by = r.trekk(VKART, 4).map(x => x[0]), ve = r.trekk(VKART, 4), l = by.map((b, i) => ({ b, es: ve[i][1], nb: ve[i][2], g: ve[i][1] === "nieva" ? -r.hel(1, 6) : r.hel(ve[i][1] === "hace sol" ? 18 : 6, ve[i][1] === "hace sol" ? 33 : 19) })), fig = F.tabell([["Ciudad", "Tiempo", "Temperatura"], ...l.map(x => [x.b, `{es:${x.es}}`, `${tall(x.g)} °C`])]), x = r.av(l), q = r.hel(n < 4 ? 0 : 1, n < 3 ? 1 : 3);
  if (q === 0) return V(`Hvordan er været i ${x.b}?`, x.nb, l.filter(y => y !== x).map(y => y.nb), `<En ${x.b} ${x.es}.> = I ${x.b}: ${x.nb}.`, { fig, hint: "Finn byen i tabellen, og tenk på hva ordet betyr." });
  if (q === 1) { const s = `En esta ciudad ${x.es}.`; return V(n < 3 ? `<${s}> Hvilken by er det?` : "Hør. Hvilken by er det?", x.b, l.filter(y => y !== x).map(y => y.b), `<${stor(x.es)}> betyr at ${x.nb}. Det er i ${x.b}.`, { fig, ...(n < 3 ? {} : hor(s)), hint: "Hva slags vær er det? Finn det i tabellen." }); }
  if (q === 2) { const T = g => { const a = Math.abs(g); return `En ${x.b} estamos a ${T_(a, "m")} grado${a === 1 ? "" : "s"}${g < 0 ? " bajo cero" : ""}.`; }, s = T(x.g), f = [...new Set([...l.filter(y => y !== x).map(y => y.g), x.g + 10, x.g + 7, x.g + 4])].filter(g => g !== x.g && g !== 0).slice(0, 3); return V("Hvilken setning stemmer med tabellen?", s, f.map(T), `I ${x.b} er det ${tall(x.g)} grader. <Bajo cero> betyr under null.`, { ...ES, fig, hint: "Finn byen, og les tallet på spansk." }); }
  return TE(`Hvordan er været i ${x.b}? Svar med <En ${x.b} …>`, [`En ${x.b} ${x.es}.`, x.es, ...utvid({ "hace sol": `En ${x.b} {hay sol/hace mucho sol/está soleado}`, llueve: `En ${x.b} {está lloviendo/hay lluvia/llueve mucho}`, nieva: `En ${x.b} {está nevando/hay nieve/nieva mucho}`, "hay niebla": `En ${x.b} hay {mucha/bastante} niebla`, "hay tormenta": `En ${x.b} hay {una tormenta/tormentas/truenos}`, "hace viento": `En ${x.b} {hay viento/hace mucho viento/hace aire}`, "está nublado": `En ${x.b} {hay nubes/el cielo está nublado/está muy nublado}` }[x.es])], `<En ${x.b} ${x.es}.>`, { fig: F.tabell([["Ciudad", "Tiempo"], ...l.map(y => [y.b, y.nb])]), hint: "Bruk <hace>, <hay>, <está> eller et eget verb." }); };
const vaSort = SO("hace: frío ; calor ; buen tiempo ; mal tiempo / hay: niebla ; tormenta ; nubes ; hielo ; un arcoíris / está: nublado ; despejado ; a cinco grados bajo cero", "Hvilket verb hører til?", "<Hace> om varme, kulde og fint eller dårlig vær. <Hay> om det som finnes der ute. <Está> om himmelen og temperaturen.");
glosetema({ id: "es9-vaer", kap: "Vær og fritid", navn: "Været", ikon: "⛅", om: "Snakk om vær, temperatur og årstider.",
  forklar: () => [
    { t: "Åtte slags vær. Trykk og les.", f: F.bilde("es-tiempo", { utforsk: true }) },
    { t: "Det norske «det er» blir tre forskjellige ting på spansk: <hace>, <hay> eller <está>. To av dem har egne verb: <llueve> og <nieva>.", f: tab([["hace", "hay", "está", "eget verb"], ["<hace sol>", "<hay niebla>", "<está nublado>", "<llueve>"], ["<hace frío>", "<hay tormenta>", "<está despejado>", "<nieva>"], ["<hace viento>", "<hay nubes>", "", ""]]) },
    { t: "**Veldig** varmt heter <mucho calor>, ikke «muy calor», for <calor> er et substantiv: man har mye varme.", f: tab([["Spansk", "Norsk"], ["<Hace mucho calor.>", "Det er veldig varmt (ute)."], ["<Tengo mucho calor.>", "Jeg er veldig varm."], ["<La sopa está muy caliente.>", "Suppa er veldig varm."]]) },
    { t: "Temperaturen: <Estamos a cinco grados> = det er fem grader. Under null: <cinco grados bajo cero>.", f: prat([["Mateo", "¿Qué tiempo hace en Oslo?"], ["Jonas", "Nieva. Estamos a diez grados bajo cero."], ["Mateo", "¡Qué frío!"]]) },
    { t: "Sør for ekvator er årstidene motsatt. I juli er det vinter i Argentina, Chile og Uruguay, og jula kommer om sommeren. Nær ekvator snakker man heller om regntid (<la temporada de lluvias>) og tørketid (<la temporada seca>)." }
  ] }, VA_G, [
    [TR("es-tiempo"), vaerTavle, B.betyr(VA), PA(VAPAR, "Hva passer til været?"), B.fyll(VA)], [vaerTavle, vaSort, B.fyll(VA), PA(VAPAR, "Hva passer til været?", 5), B.lytt(VA), TR("es-tiempo"), replikk(VA_S)], [vaerTavle, vaSort, B.hull(VA), replikk(VA_S), B.fyll(VA), B.velg(VA)],
    [vaerTavle, B.hull(VA), B.rett(VA), vaSort, replikk(VA_S), B.fylle(VA)], [vaerTavle, B.skriv(VA), B.rett(VA), B.diktat(VA), B.hull(VA), B.bygg(VA)]]);

/* ---------- Planer ---------- */
const PL_G = G(`quedar | å avtale å møtes | ¿[Quedamos] a las seis? | Skal vi møtes klokka seks?
salir | å gå ut | Hoy no puedo [salir]. | I dag kan jeg ikke gå ut.
ir al cine | å gå på kino | ¿Quieres [ir al cine]? | Vil du gå på kino?
ir de compras | å shoppe = å handle klær og ting | El sábado voy a [ir de compras]. | På lørdag skal jeg på shopping.
dar un paseo | å gå en tur | Después de comer vamos a [dar un paseo]. | Etter maten skal vi gå en tur.
la fiesta | fest | La [fiesta] es en casa de Camila. | Festen er hjemme hos Camila.
el concierto | konsert | El [concierto] empieza a las ocho. | Konserten begynner klokka åtte.
el partido | kamp | Hoy hay [partido] en el instituto. | I dag er det kamp på skolen.
la película | film | Es una [película] de terror. | Det er en skrekkfilm.
la entrada = el boleto | billett (til kino, konsert, kamp) | La [entrada] cuesta ocho euros. | Billetten koster åtte euro.
la cita | avtale = date | Tengo una [cita] el viernes. | Jeg har en avtale på fredag.
el cumpleaños | bursdag | Mi [cumpleaños] es en mayo. | Bursdagen min er i mai.
el regalo | gave | Compro un [regalo] para Hugo. | Jeg kjøper en gave til Hugo.
las vacaciones | ferie | En las [vacaciones] voy a dormir mucho. | I ferien skal jeg sove mye.
el entrenamiento | trening | Los jueves tengo [entrenamiento]. | På torsdager har jeg trening.
libre | ledig = fri | ¿Estás [libre] el domingo? | Er du ledig på søndag?
ocupado | opptatt | Lo siento, estoy [ocupado]. | Beklager, jeg er opptatt.
invitar | å invitere | Te [invito] a mi fiesta. | Jeg inviterer deg på festen min.
poder | å kunne | No [puedo] ir contigo. | Jeg kan ikke bli med deg.
querer | å ville | ¿[Quieres] venir? | Vil du bli med?
venir | å komme | Amina [viene] a las cinco. | Amina kommer klokka fem.
claro | selvfølgelig = klart det | ¡[Claro] que sí! | Klart det!
vale = de acuerdo = dale = órale | greit = ok | [Vale], a las siete en la plaza. | Greit, klokka sju på torget.
qué pena = qué lástima | så synd | ¡[Qué pena]! Otro día, entonces. | Så synd! En annen dag, da.
lo siento | jeg beklager = beklager | [Lo siento], no puedo. | Beklager, jeg kan ikke.
quizás = quizá = tal vez | kanskje | [Quizás] el fin de semana. | Kanskje i helga.
mejor | bedre = heller | [Mejor] el sábado. | Heller på lørdag.
juntos | sammen | Vamos [juntos] en metro. | Vi drar sammen med T-banen.
conmigo | med meg | ¿Vienes [conmigo]? | Blir du med meg?
contigo | med deg | Voy [contigo]. | Jeg blir med deg.
esta tarde | i ettermiddag | ¿Qué haces [esta tarde]? | Hva gjør du i ettermiddag?
esta noche | i kveld = i natt | [Esta noche] ceno con Mateo. | I kveld spiser jeg middag med Mateo.
pasado mañana | i overmorgen | El examen es [pasado mañana]. | Prøven er i overmorgen.
la próxima semana = la semana que viene | neste uke | [La próxima semana] no hay clase. | Neste uke er det ikke skole.
en punto | presis | A las ocho [en punto]. | Klokka åtte presis.
llegar tarde | å komme for sent | Mi primo siempre [llega tarde]. | Fetteren min kommer alltid for sent.`);
const PL_S = samtaler(`Hugo inviterer. :: Hugo: ¿Quieres ir al cine esta tarde? / Amina: … || ¡Claro! ¿A qué hora quedamos? | ¡Claro! ¿Qué tiempo hace en el cine? | Sí, el cine es una película. || Hun sier ja og går videre med avtalen.
Lucía kan ikke. :: Jonas: ¿Vienes a mi casa el viernes? / Lucía: … || Lo siento, tengo partido. ¿Y el sábado? | Lo siento, el viernes es mi casa. | Vale, no vengo nunca los sábados. || Hun sier nei på en hyggelig måte: beklager, gir en grunn og foreslår en annen dag.
De skal bestemme sted. :: Amina: ¿Dónde quedamos? / Hugo: … || En la puerta del cine. | A las siete y media. | Quedamos dos amigos. || <¿Dónde?> spør om stedet, ikke om tida.
De skal bestemme tid. :: Hugo: ¿A qué hora quedamos? / Amina: … || A las seis en punto. | En la parada del metro. | Dura dos horas. || <¿A qué hora?> spør om klokkeslettet.
Thiago har en bedre idé. :: Camila: ¿Vamos a la piscina? / Thiago: … || Hace frío. ¿Por qué no vamos al museo? | Hace frío. ¿Por qué la piscina es azul? | Sí, vamos al museo de la piscina fría. || <¿Por qué no …?> brukes til å foreslå noe: «Hva med å …?»
Filmen er begynt. :: Lucía: ¿Dónde estás? ¡La película empieza ya! / Mateo: … || Perdona, llego en cinco minutos. | Perdona, la película es mañana en casa. | De nada, estoy en el cine contigo. || Han er sen, sier unnskyld og sier når han kommer.
Amina er usikker. :: Jonas: ¿Vas a la fiesta de Camila? / Amina: … || No sé, tengo que preguntar a mis padres. | No sé, la fiesta es de Camila. | Sí, no voy porque voy. || <No sé> = jeg vet ikke. Hun må spørre først.
Dere avslutter. :: Lucía: Entonces, a las ocho en la plaza. / Du: … || Perfecto. ¡Hasta luego! | Perfecto. ¡Buenos días! | Gracias. ¡Feliz cumpleaños! || Avtalen er klar. <¡Hasta luego!> = vi sees.
Mateo vil slippe. :: Hugo: ¿Te apetece jugar al baloncesto? / Mateo: … || La verdad es que no. Estoy muerto. | La verdad es que sí. No quiero. | No, me apetece jugar al baloncesto. || <¿Te apetece …?> = har du lyst til å …? <Estoy muerto> er en spøk: jeg er dødstrøtt.
Camila foreslår gave. :: Camila: ¿Compramos el regalo juntos? / Jonas: … || Buena idea. ¿Cuánto ponemos cada uno? | Buena idea. ¿Dónde está mi cumpleaños? | No, compramos un regalo juntos. || <¿Cuánto ponemos cada uno?> = hvor mye legger vi hver?`);
const PLB = bank(`¿Quieres [ir|vas|voy]@ir al cine? | Vil du gå på kino? (til en venn) | inf | ¿(Tú) quieres {ir/venir} al cine?
No [puedo|podo|puede]@poder, lo siento. | Jeg kan ikke, beklager. | <Poder> skifter vokal: <puedo, puedes, puede>. | Lo siento(,) no puedo
¿A qué hora [quedamos|quedan|quedar]@quedar? | Når skal vi møtes? | <Quedar> betyr å avtale å møtes. «Vi» er <quedamos>. | ¿{A qué hora/Cuándo} {quedamos/nos vemos/nos encontramos}?
¿Vienes [conmigo|con mí|con yo]? | Blir du med meg? | conm | ¿Quieres venir conmigo? ; ¿Me acompañas?
Tengo que [estudiar|estudio|estudia]@estudiar esta tarde. | Jeg må lese lekser i ettermiddag. | <Tener que> + infinitiv. | Esta tarde tengo que estudiar
¿Estás [libre|libro|libres] el sábado? | Er du ledig på lørdag? | <Libre> = ledig. <El sábado> = på lørdag, uten noe ord for «på». | ¿Tienes {tiempo/libre} el sábado?
[El|En|A] viernes hay una fiesta. | På fredag er det en fest. | dag | Hay una fiesta el viernes
Nos vemos [a las|son las|las] siete en la plaza. | Vi sees klokka sju på torget. | Klokkeslettet noe skjer på, får <a la> eller <a las>. | Nos vemos en la plaza a las siete
¿Por qué no [vamos|ir|van]@ir a la playa? | Hva med å dra på stranda? (vi) | <¿Por qué no …?> + nåtid er en vanlig måte å foreslå noe på. | ¿Y si vamos a la playa?
¿Te apetece [salir|sales|salgo]@salir esta noche? | Har du lyst til å gå ut i kveld? | inf | ¿Quieres salir esta noche? ; ¿Tienes ganas de salir esta noche?
Me gustaría [ir|voy|va]@ir, pero no puedo. | Jeg vil gjerne bli med, men jeg kan ikke. | <Me gustaría> + infinitiv er et høflig ønske.
Voy [contigo|con ti|con tú]. | Jeg blir med deg. | conm | Yo voy contigo ; Te acompaño
[Los|En|El] lunes tenemos entrenamiento. | På mandager har vi trening. (hver mandag) | dag | Tenemos entrenamiento los lunes
Amina no [puede|pode|puedo]@poder venir porque está enferma. | Amina kan ikke komme fordi hun er syk. | <Poder> skifter vokal: <puedo, puedes, puede>.
La fiesta [es|está|hay]@ser en casa de Jonas. | Festen er hjemme hos Jonas. | Når et **arrangement** finner sted et sted, brukes <ser>, ikke <estar>. Ting og folk har <estar>.
Si [tienes|tener|tengas]@tener tiempo, podemos ver una película. | Hvis du har tid, kan vi se en film. | Etter <si> (hvis) kommer vanlig nåtid. | Podemos ver una película si tienes tiempo
Quedamos en la puerta [del|de el|de la] cine. | Vi møtes ved inngangen til kinoen. | <De + el> blir <del>.
¿Qué [vais|van|vas]@ir a hacer vosotros el domingo? | Hva skal dere gjøre på søndag? (til venner i Spania) | <Vosotros>-formen av <ir> er <vais>. I Latin-Amerika sier man <ustedes van>.`, { inf: "Etter <querer, poder> og <te apetece> står det neste verbet i infinitiv.", conm: "<Con + mí> blir <conmigo>, og <con + ti> blir <contigo>. Med de andre er det vanlig: <con él, con ella, con nosotros>.", dag: "<El viernes> = på fredag (én gang). <Los viernes> = på fredager (hver uke). Det skal ikke være noe <en>." }, "Hvem gjelder det? Er det ett eller to verb etter hverandre?");
const PLSORT = SO("Sier ja: ¡Claro que sí! ; Vale, perfecto. ; ¡Qué buena idea! ; Sí, me encantaría. ; De acuerdo. / Sier nei: Lo siento, no puedo. ; Hoy no, estoy ocupada. ; Qué pena, tengo entrenamiento. ; Mejor otro día. ; No me apetece mucho. / Vet ikke: Quizás. ; No sé todavía. ; Depende. ; Tengo que mirar mi agenda. ; Te digo algo mañana.", "Sier de ja, nei, eller vet de ikke?", "<Lo siento, qué pena> og <mejor otro día> er høflige måter å si nei på. <Depende> = det kommer an på.");
const PLD = dialoger(`@ En kinoavtale.
Hugo: ¿Quieres ir al cine el sábado?
Amina: Sí, ¡qué buena idea! ¿A qué hora?
Hugo: La película empieza a las siete.
Amina: Entonces quedamos a las siete menos cuarto.
Hugo: Vale. ¡Hasta el sábado!
@ Lucía kan ikke på fredag.
Jonas: ¿Jugamos al tenis el viernes?
Lucía: Lo siento, el viernes no puedo.
Jonas: ¿Por qué? ¿Tienes partido?
Lucía: No, tengo que cuidar a mi prima. ¿Y el domingo?
Jonas: El domingo está bien.
@ Bursdagsgaven.
Amina: Mañana es el cumpleaños de Thiago.
Camila: ¡Es verdad! ¿Qué le compramos?
Amina: ¿Un libro?
Camila: Tiene muchos libros. Mejor una camiseta.
Amina: Vale. ¿Quedamos en la tienda a las cinco?
Camila: Perfecto, a las cinco.
@ Jonas ringer hjem til Hugo.
Jonas: Hola, ¿está Hugo?
Madre: Sí, un momento. ¿De parte de quién?
Jonas: De Jonas, un amigo.
Madre: Ahora se pone.
Hugo: ¡Jonas! ¿Qué tal?`);
glosetema({ id: "es9-planer", kap: "Vær og fritid", navn: "Lage planer", ikon: "🗓️", om: "Inviter, si ja eller nei, og bli enige om tid og sted.",
  forklar: () => [
    { t: "Fire måter å foreslå noe på. Etter <quieres> og <te apetece> står det neste verbet i infinitiv. <Te apetece> brukes mest i Spania.", f: tab([["Spansk", "Norsk"], ["<¿Quieres ir al cine?>", "Vil du gå på kino?"], ["<¿Te apetece salir?>", "Har du lyst til å gå ut?"], ["<¿Vamos a la playa?>", "Skal vi dra på stranda?"], ["<¿Por qué no jugamos?>", "Hva med å spille?"]]) },
    { t: "Et bart <no> kan virke bryskt. Beklag, gi en grunn, og foreslå gjerne en annen dag.", f: prat([["Jonas", "¿Vamos al cine el viernes?"], ["Lucía", "Lo siento, no puedo. Tengo partido. ¿Y el sábado?"], ["Jonas", "¡Vale!"]]) },
    { t: "<Quedar> er å avtale å møtes: <¿A qué hora quedamos?> og <¿Dónde quedamos?>", f: tab([["Spansk", "Norsk"], ["<A las seis en punto.>", "Klokka seks presis."], ["<En la puerta del cine.>", "Ved inngangen til kinoen."], ["<¡Nos vemos!>", "Vi sees!"]]) },
    { t: "<El viernes> er på fredag. <Los viernes> er hver fredag. Spansk har ikke noe ord for «på» her." },
    { t: "«Greit» heter <vale> i Spania. I Mexico hører du <órale>, i Argentina <dale> og mange steder <de acuerdo>." }
  ] }, PL_G, [
    [PLSORT, replikk(PL_S), B.betyr(PLB), B.fyll(PLB), B.lytt(PLB)], [PLSORT, replikk(PL_S), B.fyll(PLB), samtaleRekke(PLD), B.velg(PLB)], [replikk(PL_S), B.hull(PLB), samtaleRekke(PLD), PLSORT, B.fyll(PLB), B.finn(PLB)],
    [replikk(PL_S), B.hull(PLB), B.rett(PLB), samtaleRekke(PLD), B.bygg(PLB), B.fylle(PLB)], [B.skriv(PLB), B.rett(PLB), B.diktat(PLB), B.hull(PLB), B.bygg(PLB)]]);

/* ============================== SLIK VIRKER SPRÅKET ============================== */
/* ---------- Verb som skifter vokal ---------- */
const VK = { ie: "Her blir e til ie i alle personer unntatt <nosotros> og <vosotros>.", ue: "Her blir o til ue i alle personer unntatt <nosotros> og <vosotros>.", i: "Her blir e til i i alle personer unntatt <nosotros> og <vosotros>.", jugar: "<Jugar> er det eneste verbet der u blir til ue: <juego, juegas, juega, jugamos, jugáis, juegan>.", nos: "<Nosotros> og <vosotros> beholder vokalen fra infinitiv. Trykket ligger på endelsen, ikke på stammen." };
const VOK = bank(`Yo [quiero|quero|quiere]@querer un café. | Jeg vil ha en kaffe. | ie | (Yo) {quiero/quisiera} un café
Thiago [juega|juga|juego]@jugar al baloncesto. | Thiago spiller basketball. | jugar | Thiago juega al {baloncesto/básquet/básquetbol}
¿[Puedes|Podes|Puede]@poder ayudarme? | Kan du hjelpe meg? (til en venn) | ue | ¿Me puedes ayudar?
La clase [empieza|empeza|empiezo]@empezar a las ocho. | Timen begynner klokka åtte. | ie | La clase {empieza/comienza} a las ocho ; A las ocho empieza la clase
Yo [prefiero|prefero|prefiere]@preferir el verano. | Jeg foretrekker sommeren. | ie | (Yo) prefiero el verano
Hugo [duerme|dorme|duermo]@dormir ocho horas. | Hugo sover åtte timer. | ue | =
Camila [pide|pede|pido]@pedir un zumo. | Camila bestiller en juice. | i | Camila pide un {zumo/jugo}
Nosotros [queremos|quieremos|quieren]@querer ir al cine. | Vi vil gå på kino. | nos | (Nosotros/Nosotras) queremos ir al cine
Mis amigos [juegan|jugan|juega]@jugar al ajedrez. | Vennene mine spiller sjakk. | jugar | =
¿Qué [piensas|pensas|piensa]@pensar de la película? | Hva synes du om filmen? (til en venn) | ie | ¿Qué {piensas/opinas} de la película?
Yo no [entiendo|entendo|entiende]@entender la pregunta. | Jeg forstår ikke spørsmålet. | ie | (Yo) no {entiendo/comprendo} la pregunta
Los zapatos [cuestan|costan|cuesta]@costar cuarenta euros. | Skoene koster førti euro. | ue | Los zapatos {cuestan/valen} cuarenta euros
Nosotros [jugamos|juegamos|juegan]@jugar los sábados. | Vi spiller på lørdager. | nos | (Nosotros/Nosotras) jugamos los sábados ; Los sábados jugamos
Mi padre [cierra|cerra|cierro]@cerrar la puerta. | Faren min lukker døra. | ie | =
Amina [encuentra|encontra|encuentro]@encontrar las llaves. | Amina finner nøklene. | ue | =
Yo [vuelvo|volvo|vuelve]@volver a casa a las cinco. | Jeg kommer hjem igjen klokka fem. | ue | (Yo) vuelvo a casa a las cinco ; A las cinco vuelvo a casa
Los alumnos [repiten|repeten|repite]@repetir la frase. | Elevene gjentar setningen. | i | =
Nosotros [pedimos|pidimos|piden]@pedir la cuenta. | Vi ber om regningen. | nos | (Nosotros/Nosotras) pedimos la cuenta
¿Vosotros [podéis|puedéis|pueden]@poder venir mañana? | Kan dere komme i morgen? (til venner i Spania) | nos | ¿Podéis venir mañana (vosotros/vosotras)?
Mi abuela [cuenta|conta|cuento]@contar historias de su pueblo. | Bestemoren min forteller historier fra landsbyen sin. | ue | =
Yo siempre [pierdo|perdo|pierde]@perder el móvil. | Jeg mister alltid mobilen. | ie | (Yo) siempre pierdo el {móvil/celular/teléfono} ; Siempre pierdo el {celular/teléfono}
El camarero [sirve|serve|sirvo]@servir la sopa. | Kelneren serverer suppa. | i | El {camarero/mesero/mozo} sirve la sopa
¿A qué hora [almuerzas|almorzas|almuerza]@almorzar? | Når spiser du lunsj? (til en venn) | ue | ¿Cuándo almuerzas?
Nosotros [dormimos|duermimos|duermen]@dormir en una tienda de campaña. | Vi sover i telt. | nos | (Nosotros/Nosotras) dormimos en una {tienda/tienda de campaña/carpa}
Lucía [sigue|segue|sigo]@seguir a su cantante favorita. | Lucía følger favorittsangeren sin. | i
Los niños [mienten|menten|miente]@mentir a veces. | Barna lyver av og til. | ie | Los niños a veces mienten ; A veces los niños mienten
En enero [nieva|neva|nievan]@nevar en Oslo. | I januar snør det i Oslo. | ie | En Oslo nieva en enero ; Nieva en Oslo en enero
¿[Recuerdas|Recordas|Recuerda]@recordar mi nombre? | Husker du navnet mitt? (til en venn) | ue | ¿{Te acuerdas/Te acordás} de mi nombre?
El avión [vuela|vola|vuelo]@volar sobre los Andes. | Flyet flyr over Andesfjellene. | ue | =
Nosotros [empezamos|empiezamos|empiezan]@empezar el lunes. | Vi begynner på mandag. | nos | (Nosotros/Nosotras) {empezamos/comenzamos} el lunes ; El lunes empezamos
Yo [sueño|soño|sueña]@soñar en noruego y en español. | Jeg drømmer på norsk og på spansk. | ue | (Yo) sueño en español y en noruego
Mis padres [cierran|cerran|cierra]@cerrar la tienda a las ocho. | Foreldrene mine stenger butikken klokka åtte. | ie | A las ocho mis padres cierran la tienda
¿Qué me [recomiendas|recomendas|recomienda]@recomendar? | Hva anbefaler du meg? (til en venn) | ie | ¿Qué me {aconsejas/sugieres}?
Vosotros [preferís|prefierís|prefieren]@preferir la playa. | Dere foretrekker stranda. (til venner i Spania) | nos | (Vosotros/Vosotras) preferís la playa
La profesora [corrige|correge|corrijo]@corregir los exámenes. | Læreren retter prøvene. | i | La {profesora/maestra} corrige los exámenes ; El profesor corrige los exámenes
Mi hermana y yo [volvemos|vuelvemos|vuelven]@volver en metro. | Søsteren min og jeg tar T-banen hjem. | nos
Yo [mido|medo|mide] un metro sesenta. | Jeg er en meter og seksti høy. | <Medir> (måle, være … høy) går som <pedir>: e blir til i. | (Yo) mido un metro sesenta
Tú y Hugo [jugáis|juegáis|juegan]@jugar demasiado. | Du og Hugo spiller for mye. (til en venn i Spania) | nos
Si [llueve|llove|llover]@llover, jugamos dentro. | Hvis det regner, spiller vi inne. | ue | Jugamos dentro si llueve ; Si llueve, jugamos {adentro/en casa}`, VK, "Finn først hvem som gjør noe. Skifter verbet vokal i den personen?");
const vokSort = SO("e blir ie: querer ; empezar ; pensar ; cerrar ; preferir ; entender ; perder / o blir ue: poder ; dormir ; volver ; costar ; encontrar ; volar ; soñar / e blir i: pedir ; servir ; repetir ; seguir ; vestir", "Hva skjer med vokalen i jeg-formen?", "Man må lære hvilken gruppe hvert verb hører til. Bare verb på <-ir> kan ha skiftet fra e til i.");
const vokNos = SO("Skifter vokal: quiero ; duermes ; pide ; juegan ; empieza ; puedo ; cuestan ; repites / Beholder vokalen: queremos ; dormís ; pedimos ; jugamos ; empezáis ; podemos ; volvemos ; servís", "Har formen skiftet vokal?", "<Nosotros> og <vosotros> beholder alltid vokalen fra infinitiv.", 4);
gramtema({ id: "es9-vokalskifte", kap: "Slik virker språket", navn: "Verb som skifter vokal", ikon: "e→ie", om: "Querer blir quiero, og poder blir puedo.",
  forklar: () => [
    { t: "Noen verb skifter vokal når trykket ligger på stammen. Endelsene er helt vanlige.", f: F.es.skjema("querer") },
    { t: "Det finnes tre slike skifter, og ett eget verb, <jugar>.", f: tab([["Skifte", "Infinitiv", "Jeg", "Vi"], ["e → ie", "<querer>", "<quiero>", "<queremos>"], ["o → ue", "<poder>", "<puedo>", "<podemos>"], ["e → i", "<pedir>", "<pido>", "<pedimos>"], ["u → ue", "<jugar>", "<juego>", "<jugamos>"]]) },
    { t: "<Nosotros> og <vosotros> skifter **ikke**. Rammer du inn de fire andre i tabellen, får du en støvel. Derfor kalles de ofte støvelverb.", f: F.es.skjema("dormir") },
    { t: "Hvorfor? Si <poder> høyt: trykket ligger på slutten. Si <puedo>: trykket ligger på stammen, og den korte o-en har strukket seg til ue. I <podemos> ligger trykket på endelsen igjen, og o-en får stå i fred." },
    { t: "Du kan ikke se på infinitiven om verbet skifter. <Comer> gjør det ikke, <volver> gjør det. Lær derfor alltid jeg-formen sammen med infinitiven: <volver, vuelvo>.", f: tab([["e → ie", "o → ue", "e → i"], ["<empezar, pensar>", "<dormir, volver>", "<servir, repetir>"], ["<entender, perder>", "<costar, encontrar>", "<seguir, vestir>"], ["<preferir, cerrar>", "<contar, recordar>", "<elegir, corregir>"]]) }
  ] }, VOK, [boy(["querer", "poder", "pedir", "jugar", "dormir", "empezar", "preferir", "volver", "pensar", "entender", "repetir", "servir", "encontrar", "cerrar"]), [vokSort, vokNos], [vokSort, boy(["recordar", "seguir", "almorzar", "perder", "contar", "elegir"])]]);

/* ---------- Uregelmessige verb ---------- */
const UK = { yo: "Verbet er uregelmessig bare i jeg-formen. Resten går som vanlige verb.", ir: "<Ir> må pugges: <voy, vas, va, vamos, vais, van>.", venir: "<Venir>: <vengo, vienes, viene, venimos, venís, vienen>. Jeg-formen får g, og flere av de andre skifter e til ie.", decir: "<Decir>: <digo, dices, dice, decimos, decís, dicen>.", sabcon: "<Saber> er å vite noe eller kunne noe du har lært. <Conocer> er å kjenne en person eller et sted.", zco: "Verb på <-cer> og <-cir> får <-zco> i jeg-formen: <conozco, conduzco, traduzco>.", dar: "<Dar>: <doy, das, da, damos, dais, dan>.", aper: "Når man kjenner, ser eller hjelper en **person**, kommer det en <a> foran: <conozco a tu hermana>.", oir: "<Oír>: <oigo, oyes, oye, oímos, oís, oyen>." };
const URE = bank(`Yo [hago|haco|hace]@hacer los deberes. | Jeg gjør leksene. | yo | (Yo) hago los deberes ; Hago la tarea
Yo [salgo|salo|sale]@salir con mis amigos. | Jeg går ut med vennene mine. | yo | (Yo) salgo con mis {amigos/amigas}
Mateo [va|voy|vas]@ir a clase en metro. | Mateo tar T-banen til skolen. | ir | Mateo va en metro a clase ; Mateo va {al instituto/a la escuela} en metro
Yo [pongo|pono|pone]@poner la mesa. | Jeg dekker bordet. | yo | (Yo) pongo la mesa
Yo no [sé|sabo|sabe]@saber la respuesta. | Jeg vet ikke svaret. | <Saber> heter <yo sé> i jeg-formen, med aksent. Resten er vanlig: <sabes, sabe>. | (Yo) no sé la respuesta
¿Qué [haces|hazes|hago]@hacer esta tarde? | Hva gjør du i ettermiddag? (til en venn) | Bare jeg-formen av <hacer> er uregelmessig. Med <tú> heter det <haces>, med c. | ¿Qué haces {esta tarde/hoy por la tarde}?
Yo [conozco|conoco|conoce]@conocer a tu hermana. | Jeg kjenner søsteren din. | zco | (Yo) conozco a tu hermana
Mis primos [vienen|venen|viene]@venir a cenar. | Søskenbarna mine kommer til middag. | venir | Mis {primos/primas} vienen a cenar
Yo [vengo|veno|viene]@venir de la biblioteca. | Jeg kommer fra biblioteket. | venir | (Yo) vengo de la biblioteca
¿Qué [dices|deces|dice]@decir? No te oigo. | Hva sier du? Jeg hører deg ikke. | decir
Yo [traigo|trao|trae]@traer la bebida a la fiesta. | Jeg tar med drikke til festen. | yo | (Yo) {traigo/llevo} {la bebida/las bebidas/bebida/bebidas} a la fiesta
Nosotros [vamos|van|imos]@ir a la montaña. | Vi drar til fjells. | ir | (Nosotros/Nosotras) vamos a la montaña
Camila [sabe|conoce|sepa] tocar la guitarra. | Camila kan spille gitar. | sabcon | =
¿[Conoces|Sabes|Conozcas] Sevilla? | Har du vært i Sevilla? (kjenner du byen?) | sabcon | =
¿[Sabes|Conoces|Sé] dónde está la estación? | Vet du hvor stasjonen er? | sabcon | =
Yo siempre [digo|deco|dice]@decir la verdad. | Jeg sier alltid sannheten. | decir | (Yo) siempre digo la verdad ; Digo siempre la verdad
Yo [doy|do|da]@dar clases de noruego. | Jeg gir norsktimer. | dar | (Yo) doy clases de noruego
Yo [veo|vo|ve]@ver una serie mexicana. | Jeg ser på en meksikansk serie. | <Ver> heter <veo> i jeg-formen. Resten er vanlig: <ves, ve, vemos>. | (Yo) veo una serie mexicana ; Estoy viendo una serie mexicana
Los domingos no [hacemos|hagamos|hacen]@hacer nada. | På søndager gjør vi ingenting. | Bare jeg-formen av <hacer> er uregelmessig. «Vi» er <hacemos>. | No hacemos nada los domingos
Yo [oigo|oio|oye]@oír música en la calle. | Jeg hører musikk på gata. | oir | (Yo) oigo música en la calle
Yo [traduzco|traduco|traduce]@traducir la carta al español. | Jeg oversetter brevet til spansk. | zco | (Yo) traduzco la carta al español
Amina conoce [a|en|de] mi profesora. | Amina kjenner læreren min. | aper | Amina conoce a mi {profesora/profesor/maestra}
Yo no [conozco|sé|conoce] Buenos Aires. | Jeg har aldri vært i Buenos Aires. (jeg kjenner ikke byen) | sabcon
¿A qué hora [salís|salgáis|salen]@salir vosotros? | Når går dere? (til venner i Spania) | Bare jeg-formen av <salir> har g. <Vosotros>-formen er <salís>. | ¿A qué hora salís (vosotros/vosotras)? ; ¿Cuándo salís?
Mi madre [conduce|conduzce|conduzco]@conducir un autobús. | Moren min kjører buss. | <Conducir> får <-zco> bare i jeg-formen. Med <ella> heter det <conduce>. | Mi madre {conduce/maneja} {un/el} {autobús/bus} ; Mi madre {conduce/maneja} {autobuses/buses}
Lucía y yo [venimos|vienemos|vienen]@venir andando. | Lucía og jeg kommer til fots. | venir | Lucía y yo venimos {andando/a pie/caminando}
Yo [sé|conozco|sabo] el número de memoria. | Jeg kan nummeret utenat. | sabcon | (Yo) (me) sé el número de memoria
Mis padres [dicen|decen|dice]@decir que no. | Foreldrene mine sier nei. | decir | =
Tú [tienes|tenes|tiene]@tener razón. | Du har rett. (til en venn) | <Tener>: <tengo, tienes, tiene, tenemos, tenéis, tienen>. <Tener razón> = ha rett. I Argentina sier man <vos tenés>. | (Tú) tienes razón ; (Vos) tenés razón
Yo te [doy|do|das]@dar mi número. | Jeg gir deg nummeret mitt. | dar | (Yo) te doy mi número
¿Quién [viene|vene|vienen]@venir a la fiesta? | Hvem kommer på festen? | venir | ¿Quiénes vienen a la fiesta?
Yo [pongo|pongue|ponego]@poner la tele. | Jeg slår på TV-en. | <Poner> brukes også om å slå på musikk og TV: <pongo la tele, pongo música>. | (Yo) {pongo/enciendo/prendo} la {tele/televisión}
Hugo [pone|pongo|pona]@poner la ropa en la silla. | Hugo legger klærne på stolen. | Bare jeg-formen av <poner> har g. Med Hugo heter det <pone>. | Hugo {pone/deja} la ropa en la silla
Yo no [salgo|sale|salego]@salir cuando llueve. | Jeg går ikke ut når det regner. | yo | (Yo) no salgo cuando llueve ; Cuando llueve no salgo
Vosotros [vais|van|vayáis]@ir muy rápido. | Dere går veldig fort. (til venner i Spania) | ir
Mis abuelos [oyen|oen|oye]@oír mal. | Besteforeldrene mine hører dårlig. | oir | =
¿Nos [das|doy|da]@dar la dirección, por favor? | Kan du gi oss adressen? (til en venn) | dar
Yo [sé|sabo|conozco] que es difícil. | Jeg vet at det er vanskelig. | sabcon | (Yo) sé que es difícil
Yo [hago|hazo|haces]@hacer deporte, pero mi hermano no hace nada. | Jeg trener, men broren min gjør ingenting. | yo
Yo [conduzco|conduco|conduce]@conducir despacio. | Jeg kjører sakte. | zco | (Yo) {conduzco/manejo} {despacio/lento}`, UK, "Hvem gjør noe? Er det jeg-formen, som ofte er den rare?");
const urSort = SO("yo-form på -go: hacer ; salir ; poner ; traer ; tener ; venir ; decir ; oír / yo-form på -zco: conocer ; conducir ; traducir ; parecer ; ofrecer / yo-form på -oy: ir ; dar ; ser ; estar", "Hvordan slutter jeg-formen?", "<Hago, salgo, pongo> … <conozco, conduzco> … <voy, doy, soy, estoy>. Tre grupper er lettere å huske enn tjue verb.");
const sabSort = SO("Sé …: nadar ; hablar inglés ; que es tarde ; dónde vives ; tocar el piano ; cuándo sale el tren / Conozco …: a tu primo ; Barcelona ; un buen restaurante ; este barrio ; a la profesora ; la música de Shakira", "Hva passer etter <sé>, og hva passer etter <conozco>?", "<Saber> om det man vet eller kan. <Conocer> om folk, steder og ting man kjenner til.", 4);
gramtema({ id: "es9-uregel", kap: "Slik virker språket", navn: "Uregelmessige verb", ikon: "yo hago", om: "Ir, hacer, salir, poner, venir, decir, saber og conocer.",
  forklar: () => [
    { t: "Mange verb er rare bare i jeg-formen. Resten følger reglene.", f: tab([["Verb", "Jeg", "Du", "Han, hun"], ["<hacer>", "<hago>", "<haces>", "<hace>"], ["<salir>", "<salgo>", "<sales>", "<sale>"], ["<poner>", "<pongo>", "<pones>", "<pone>"], ["<traer>", "<traigo>", "<traes>", "<trae>"], ["<saber>", "<sé>", "<sabes>", "<sabe>"], ["<ver>", "<veo>", "<ves>", "<ve>"]]) },
    { t: "Noen har både en egen jeg-form **og** vokalskifte.", f: tab([["", "tener", "venir", "decir"], ["<yo>", "<tengo>", "<vengo>", "<digo>"], ["<tú>", "<tienes>", "<vienes>", "<dices>"], ["<él, ella>", "<tiene>", "<viene>", "<dice>"], ["<nosotros>", "<tenemos>", "<venimos>", "<decimos>"], ["<vosotros>", "<tenéis>", "<venís>", "<decís>"], ["<ellos>", "<tienen>", "<vienen>", "<dicen>"]]) },
    { t: "<Ir> likner ikke på infinitiven i det hele tatt. Til gjengjeld brukes det hele tiden, så det kommer fort inn.", f: F.es.skjema("ir") },
    { t: "<Conocer> er å kjenne folk og steder. <Saber> er å vite noe, men også å kunne noe man har lært: <Sé nadar>. Er det snakk om noe som er mulig akkurat nå, brukes <poder>: <Hoy no puedo nadar>.", f: tab([["saber", "conocer"], ["<Sé la respuesta.> (vet svaret)", "<Conozco a Lucía.> (kjenner Lucía)"], ["<Sé nadar.> (kan svømme)", "<Conozco Madrid.> (kjenner byen)"]]) },
    { t: "Merk <a> i <Conozco a Lucía>. Når det er en bestemt person noe gjøres mot, kommer det en liten <a> foran. Den finnes ikke på norsk." }
  ] }, URE, [boy(["hacer", "salir", "poner", "ir", "venir", "decir", "saber", "conocer", "dar", "ver", "traer", "tener"]), [urSort, sabSort], [sabSort, boy(["oír", "traducir", "conducir", "venir", "decir"])]]);

/* ---------- Refleksive verb ---------- */
const RFK = { ref: "Refleksive verb har et lite ord foran verbet som følger personen: <me, te, se, nos, os, se>.", inf: "Etter et annet verb står det refleksive verbet i infinitiv, og det lille ordet henges på: <levantarme>. Det må fortsatt passe til personen.", ikke: "Her gjør man det mot noe eller noen andre, ikke mot seg selv. Da er verbet ikke refleksivt.", nei: "<No> står foran det lille ordet: <no me levanto>.", art: "På spansk sier man helst <me lavo las manos>, ikke «mis manos». <Me> sier alt hvem sine hender det er.", vok: "Verbet skifter også vokal: <me despierto, me acuesto, me visto>." };
const RFB = bank(`Yo [me levanto|levanto|se levanta]@levantarse a las siete. | Jeg står opp klokka sju. | ref | (Yo) me levanto a las siete ; A las siete me levanto
Lucía [se ducha|me ducho|ducha]@ducharse por la mañana. | Lucía dusjer om morgenen. | ref | Por la mañana Lucía se ducha ; Lucía se ducha {por la mañana/en la mañana}
¿Cómo [te llamas|se llamas|llamas]@llamarse? | Hva heter du? (til en venn) | ref | ¿Cuál es tu nombre?
Yo [me|te|se] lavo los dientes. | Jeg pusser tennene. | ref | (Yo) me {lavo/cepillo} los dientes
Mis padres [se acuestan|se acostan|me acuestan]@acostarse tarde. | Foreldrene mine legger seg sent. | vok | =
Nosotros [nos levantamos|se levantamos|nos levantan]@levantarse temprano. | Vi står opp tidlig. | ref | (Nosotros/Nosotras) nos levantamos {temprano/pronto}
¿A qué hora [te acuestas|te acostas|se acuesta]@acostarse? | Når legger du deg? (til en venn) | vok | ¿Cuándo te acuestas?
Hugo no [se peina|peina|me peina]@peinarse nunca. | Hugo grer seg aldri. | nei | Hugo nunca se peina
Me lavo [las|los|la] manos antes de comer. | Jeg vasker hendene før jeg spiser. | art | Antes de comer me lavo las manos
Yo [me despierto|me desperto|despierto]@despertarse antes que mi hermano. | Jeg våkner før broren min. | vok | (Yo) me despierto antes que mi hermano
¿Vosotros [os quedáis|se quedan|os quedan]@quedarse en casa? | Blir dere hjemme? (til venner i Spania) | ref | ¿Os quedáis en casa (vosotros/vosotras)?
Yo [no me|me no|no] acuesto tarde los domingos. | Jeg legger meg ikke sent på søndager. | nei | Los domingos no me acuesto tarde
Tengo que [levantarme|levantarse|me levantar]@levantarse a las seis. | Jeg må stå opp klokka seks. | inf | Me tengo que levantar a las seis
Mateo [se viste|se veste|viste]@vestirse en dos minutos. | Mateo kler på seg på to minutter. | vok | =
Mi madre [lava|se lava|me lavo] el coche los sábados. | Moren min vasker bilen på lørdager. | ikke | Los sábados mi madre lava el coche ; Mi madre lava el {carro/auto} los sábados
Los niños [se ríen|se reen|ríen se]@reírse mucho. | Barna ler mye. | <Reírse>: <me río, te ríes, se ríe>. Det lille ordet står foran det bøyde verbet. | Los niños (se) ríen mucho
Hoy no quiero [ducharme|ducharse|me ducho]@ducharse. | I dag vil jeg ikke dusje. | inf | Hoy no me quiero duchar ; No quiero ducharme hoy
Camila [se siente|siente se|se sente]@sentirse mal. | Camila føler seg dårlig. | vok | Camila {se siente/se encuentra} mal
Amina y yo [nos sentamos|se sentamos|nos sientamos]@sentarse al lado de la ventana. | Amina og jeg setter oss ved vinduet. | <Sentarse> skifter vokal, men ikke i <nosotros>: <nos sentamos>.
¿Por qué [te pones|se pones|pones]@ponerse esa gorra? | Hvorfor tar du på deg den capsen? | ref | ¿Por qué te pones esa gorra?
Yo [despierto|me despierto|se despierta] a mi hermano a gritos. | Jeg vekker broren min ved å rope. | ikke
Me gusta [acostarme|acostarse|me acuesto]@acostarse temprano. | Jeg liker å legge meg tidlig. | inf | Me gusta acostarme {temprano/pronto}
Ellos [se van|van|nos van] a las diez. | De drar klokka ti. (de drar herfra) | <Irse> er å dra **bort** fra et sted. <Ir> er å dra **til** et sted.
Mi abuelo [se duerme|duerme se|me duermo]@dormirse delante de la tele. | Bestefaren min sovner foran TV-en. | <Dormir> er å sove. <Dormirse> er å sovne. | Mi abuelo se {duerme/queda dormido} delante de la {tele/televisión}
Vosotros [os divertís|os divertéis|se divierten]@divertirse mucho. | Dere har det veldig gøy. (til venner i Spania) | ref
Thiago [se quita|quita|se quitan]@quitarse los zapatos en la entrada. | Thiago tar av seg skoene i gangen. | ref | Thiago se quita los zapatos en {la entrada/el pasillo}
¿Quieres [quedarte|quedarse|te quedas]@quedarse a cenar? | Vil du bli til middag? (til en venn) | inf | ¿Te quieres quedar a cenar?
Mi hermana [se maquilla|maquilla|se maquillan]@maquillarse para la fiesta. | Søsteren min sminker seg til festen. | ref | =
Nosotros [nos vemos|se vemos|nos ven] los viernes. | Vi treffer hverandre på fredager. | I flertall kan det lille ordet bety «hverandre»: <nos vemos, se quieren, os ayudáis>. | Los viernes nos vemos ; (Nosotros/Nosotras) nos {vemos/encontramos/reunimos} los viernes
Camila y Andrés [se ayudan|ayudan|nos ayudan] con los deberes. | Camila og Andrés hjelper hverandre med leksene. | I flertall kan det lille ordet bety «hverandre»: <se ayudan>. | Camila y Andrés se ayudan con {los deberes/la tarea}
Antes de [acostarte|te acuestas|acostarse], apaga la luz. | Slå av lyset før du legger deg. (til en venn) | Etter en preposisjon står verbet i infinitiv. Det lille ordet følger personen: <acostarte>.
Mi padre [se afeita|afeita|me afeita]@afeitarse los lunes. | Faren min barberer seg på mandager. | ref | Los lunes mi padre se afeita
Jonas [se cansa|cansa|se cansan]@cansarse mucho en clase de baile. | Jonas blir veldig sliten i dansetimen. | ref
A las once [nos acostamos|nos acuestamos|se acostamos]@acostarse todos. | Klokka elleve legger alle vi oss. | <Acostarse> skifter vokal, men ikke i <nosotros>: <nos acostamos>.`, RFK, "Hvem gjør det, og gjør de det mot seg selv?");
const RFD = parbank(`me = yo
te = tú
se = él, ella
nos = nosotros
os = vosotros`), rfPar = r => ({ type: "par", ...ES, sp: "Hvilket ord hører til hvilken person?", par: r.trekk(RFD, 4), losning: "<Me> (yo), <te> (tú), <se> (él, ella, usted), <nos> (nosotros), <os> (vosotros), <se> (ellos, ellas, ustedes).", hint: "Tenk på <me llamo> og <te llamas>." });
const RFV = [["levantarse", "står opp"], ["ducharse", "dusjer"], ["acostarse", "legger {seg}"], ["vestirse", "kler på {seg}"], ["peinarse", "grer {seg}"], ["sentarse", "setter {seg}"], ["despertarse", "våkner"], ["quedarse", "blir {hjemme}"]], RFP = [[0, "yo", "Jeg", "meg"], [1, "tú", "Du", "deg"], [2, "Hugo", "Hugo", "seg"], [3, "nosotros", "Vi", "oss"], [4, "vosotros", "Dere", "dere"], [5, "mis primos", "Søskenbarna mine", "seg"]];
const rfSmaa = (r, n) => { const [v, nb] = r.av(RFV), [p, hvem, nh, seg] = r.av(RFP), f = F.es.verb(v, p), [q, ...rest] = f.split(" "), s = `${nh} ${nb.replace("{seg}", seg).replace("{hjemme}", "hjemme")}.`, hale = v === "quedarse" ? " en casa" : ""; return { type: "fyll", ...ES, sp: `Hvilket ord mangler? «${s}»`, tekst: `${stor(hvem)} [${n < 4 ? [q, ...r.trekk(["me", "te", "se", "nos", "os"].filter(x => x !== q), 3)].join("|") : q}] ${rest.join(" ")}${hale}.`, losning: `<${stor(hvem)} ${f}${hale}.> ${RFK.ref}`, hint: "Det lille ordet følger personen som gjør det." }; };
gramtema({ id: "es9-refleksiv", kap: "Slik virker språket", navn: "Refleksive verb", ikon: "me, te", om: "Me levanto, te duchas, se acuesta: når man gjør noe med seg selv.",
  forklar: () => [
    { t: "Noen verb har et lite ord foran seg: <me, te, se, nos, os, se>. Du kan ett av dem fra første time: <Me llamo …>, ordrett «jeg kaller meg».", f: F.es.skjema("levantarse") },
    { t: "I ordboka slutter de på <-se>: <levantarse> (stå opp), <ducharse> (dusje), <acostarse> (legge seg). På norsk er bare noen av dem refleksive, så de må læres som gloser.", f: F.bilde("es-dia", { utforsk: true }) },
    { t: "Det lille ordet står **foran** det bøyde verbet, og <no> står foran begge: <No me levanto>. Er verbet i infinitiv, henges det **på**: <Tengo que levantarme>." },
    { t: "Gjør man det mot noe annet enn seg selv, faller det lille ordet bort.", f: tab([["Refleksivt", "Ikke refleksivt"], ["<Me lavo.> (jeg vasker meg)", "<Lavo el coche.> (jeg vasker bilen)"], ["<Me despierto.> (jeg våkner)", "<Despierto a Hugo.> (jeg vekker Hugo)"], ["<Me voy.> (jeg drar)", "<Voy al cine.> (jeg går på kino)"]]) },
    { t: "Kroppsdeler og klær får artikkel, ikke «min» og «din»: <Me lavo las manos> og <Me pongo la chaqueta>." }
  ] }, RFB, [boy(["levantarse", "ducharse", "acostarse", "despertarse", "vestirse", "peinarse", "quedarse", "ponerse", "sentarse"]), [rfPar, rfSmaa], [rfSmaa]]);

/* ---------- Framtid: ir a + infinitiv ---------- */
const FRK = { ir: "Framtid: <voy, vas, va, vamos, vais, van> + <a> + infinitiv.", a: "<A> må være med mellom <ir> og infinitiven: <voy a comer>. På norsk er det ikke noe tilsvarende ord.", inf: "Det andre verbet står i infinitiv, altså ubøyd: <-ar, -er> eller <-ir>.", ref: "Refleksive verb: det lille ordet følger personen, og kan henges på infinitiven eller stå foran <ir>: <voy a levantarme> eller <me voy a levantar>.", hay: "«Det skal være» eller «det blir» heter <va a haber> om noe som skal finnes eller skje.", tid: "Tidsord som <mañana> og <el año que viene> viser at det er framtid." };
const FRA = bank(`Mañana [voy|vas|va]@ir a estudiar. | I morgen skal jeg lese lekser. | ir | Voy a estudiar mañana ; Mañana (yo) voy a estudiar
Camila [va|voy|van]@ir a comprar un regalo. | Camila skal kjøpe en gave. | ir | =
Vamos [a|de|en] cenar en un restaurante. | Vi skal spise middag på restaurant. | a | (Nosotros/Nosotras) vamos a cenar en un restaurante
Hugo va a [jugar|juega|jugando]@jugar al fútbol. | Hugo skal spille fotball. | inf | =
¿Qué [vas|va|voy]@ir a hacer el sábado? | Hva skal du gjøre på lørdag? (til en venn) | ir | El sábado, ¿qué vas a hacer?
Mis abuelos [van|va|vamos]@ir a venir en tren. | Besteforeldrene mine skal komme med tog. | ir | =
Esta noche va a [llover|llueve|lloviendo]@llover. | I natt kommer det til å regne. | inf | Va a llover {esta noche/por la noche}
Nosotros [vamos|van|vais]@ir a visitar Granada. | Vi skal besøke Granada. | ir | (Nosotros/Nosotras) vamos a visitar Granada
Yo no voy a [comer|como|comiendo]@comer carne. | Jeg skal ikke spise kjøtt. | inf | (Yo) no voy a comer carne
¿Vosotros [vais|van|vamos]@ir a ver el partido? | Skal dere se kampen? (til venner i Spania) | ir | ¿Vais a ver el partido (vosotros/vosotras)?
Mañana [va a hacer|va hacer|hace a]@hacer calor. | I morgen blir det varmt. | a | Va a hacer calor mañana
Thiago va a [salir|sale|salga]@salir con sus amigos. | Thiago skal gå ut med vennene sine. | inf | Thiago va a salir con sus {amigos/amigas}
El concierto [va|van|voy]@ir a empezar tarde. | Konserten kommer til å begynne sent. | ir | El concierto va a {empezar/comenzar} tarde
Voy a [levantarme|me levanto|levantarse]@levantarse temprano. | Jeg skal stå opp tidlig. | ref | (Yo) me voy a levantar {temprano/pronto} ; Voy a levantarme pronto
¿Quién [va|van|vas]@ir a pagar la cuenta? | Hvem skal betale regningen? | <¿Quién?> tar verbet i entall, som <él> og <ella>. | ¿Quién va a pagar?
En verano [vamos a|vamos|vamos de] ir a México. | Til sommeren skal vi reise til Mexico. | a | Vamos a {ir/viajar} a México en (el) verano ; En verano vamos a {ir/viajar} a México ; Este verano vamos a {ir/viajar} a México
Jonas y Amina [van|va|vais]@ir a aprender a bailar salsa. | Jonas og Amina skal lære å danse salsa. | ir | =
El año que viene voy a [estudiar|estudio|estudié]@estudiar francés. | Til neste år skal jeg lære fransk. | inf | Voy a {estudiar/aprender} francés el {año que viene/próximo año} ; El {año que viene/próximo año} voy a {estudiar/aprender} francés
Mi hermana [va a|va|va en] cumplir quince años. | Søsteren min fyller snart femten år. | a
Mañana va a [haber|hay|ser] un examen. | I morgen blir det prøve. | hay | Va a haber un examen mañana ; Mañana {tenemos/hay} un examen
Tú [vas a tener|vas tener|vas a tienes]@tener frío. | Du kommer til å fryse. (til en venn) | <Vas> + <a> + infinitiv. <Tener frío> = være kald, fryse. | (Tú) vas a {tener/pasar} frío
No [vamos a|vamos|vamos al] perder el tren. | Vi kommer ikke til å miste toget. | a | (Nosotros/Nosotras) no vamos a perder el tren
Mateo [se va a acostar|va a se acostar|se va acostar]@acostarse tarde. | Mateo kommer til å legge seg sent. | ref | Mateo {va a acostarse/se va a acostar} tarde
¿A qué hora vais a [llegar|llegáis|llegad]@llegar? | Når kommer dere fram? (til venner i Spania) | inf | ¿Cuándo vais a llegar?
La próxima semana [voy a tener|voy tengo|voy a tengo]@tener dos exámenes. | Neste uke skal jeg ha to prøver. | inf | Voy a tener dos exámenes la {próxima semana/semana que viene} ; La semana que viene voy a tener dos exámenes
Yo [te voy a|voy te a|te voy] llamar esta tarde. | Jeg skal ringe deg i ettermiddag. | <Te> står foran <ir> eller henges på infinitiven: <te voy a llamar> eller <voy a llamarte>. | (Yo) voy a llamarte esta tarde ; Esta tarde te voy a llamar ; Esta tarde voy a llamarte
Mis padres [van a vender|van vender|va a vender]@vender el coche. | Foreldrene mine skal selge bilen. | ir | Mis padres van a vender el {coche/carro/auto}
¡Cuidado! ¡Te [vas a caer|vas caer|vas a caes]@caer! | Forsiktig! Du kommer til å falle! | inf | ¡Cuidado(,) te vas a caer! ; ¡Cuidado! ¡Vas a caerte!
Pasado mañana [vamos a hacer|vamos hacer|hacemos a]@hacer una excursión. | I overmorgen skal vi på tur. | a | Vamos a {hacer una excursión/ir de excursión} pasado mañana ; Pasado mañana vamos {a ir/} de excursión
Vosotras [os vais a|vais os a|se vais a] divertir mucho. | Dere kommer til å ha det veldig gøy. (til jenter i Spania) | ref
Lucía no [va a poder|va a puede|va poder]@poder jugar el domingo. | Lucía kommer ikke til å kunne spille på søndag. | inf | El domingo Lucía no va a poder jugar
¿Cuánto [va a costar|va a cuesta|van a costar]@costar la entrada? | Hvor mye kommer billetten til å koste? | inf | ¿Cuánto va a costar {la entrada/el boleto}?
Este fin de semana [no voy a|voy no a|no voy] hacer nada. | Denne helga skal jeg ikke gjøre noe. | <No> står foran <ir>, og <a> må være med. | No voy a hacer nada este fin de semana
El tren [va a salir|va a sale|va salir]@salir en cinco minutos. | Toget går om fem minutter. | <En cinco minutos> = om fem minutter. Framtid: <va a salir>. | En cinco minutos va a salir el tren ; El tren sale en cinco minutos
Yo [voy a ponerme|voy ponerme|voy a me pongo]@ponerse el abrigo. | Jeg skal ta på meg kåpa. | ref | (Yo) me voy a poner el abrigo`, FRK, "Tre biter: ir i riktig form, a, og et verb i infinitiv.");
const frSort = SO("Skjer nå eller til vanlig: Hoy como en casa. ; Los lunes juego al tenis. ; Siempre desayuno pan. ; Ahora leo un libro. ; Vivo en Oslo. / Skal skje: Mañana voy a comer fuera. ; El lunes vamos a jugar al tenis. ; Vais a ver una serie nueva. ; Voy a leer ese libro. ; Va a vivir en Bogotá.", "Skjer det nå eller til vanlig, eller skal det skje?", "<Ir a> + infinitiv peker framover. Vanlig nåtid brukes om det som skjer nå, eller som skjer hver uke.");
const FRV = ["comer", "estudiar", "salir", "leer", "bailar", "jugar", "escribir", "cocinar", "dormir", "nadar", "viajar", "correr"], FRNB = { comer: "spise", estudiar: "lese lekser", salir: "gå ut", leer: "lese", bailar: "danse", jugar: "spille", escribir: "skrive", cocinar: "lage mat", dormir: "sove", nadar: "svømme", viajar: "reise", correr: "løpe" };
const frGjor = (r, n) => { const v = r.av(FRV), [p, hvem, nh] = r.av(RFP), s = F.es.verb(v, p), Hv = stor(hvem), kort = p === 2 || p === 5, sv = `${kort ? Hv + " " : ""}${F.es.verb("ir", p)} a ${v}`; return TE(`Skriv om til framtid med <ir a>: <${Hv} ${s}.>`, [stor(sv) + ".", `${Hv} ${F.es.verb("ir", p)} a ${v}.`, ...(kort ? [stor(F.es.verb("ir", p)) + ` a ${v}.`] : [])], [{ t: `<${stor(sv)}.> = ${nh} skal ${FRNB[v]}.` }, { t: FRK.ir }], { hint: `Finn infinitiven av <${s}>. Den er <${v}>.` }); };
const frPar = r => { const l = r.trekk(RFP, 4), v = r.av(FRV); return { type: "par", ...ES, sp: `Hva hører sammen? Verbet er <${v}> (${FRNB[v]}).`, par: l.map(x => [stor(x[1]), `${F.es.verb("ir", x[0])} a ${v}`]), losning: l.map(x => ({ t: `<${stor(x[1])} ${F.es.verb("ir", x[0])} a ${v}.>` })), hint: "Bare <ir> bøyes. Infinitiven er lik for alle." }; };
gramtema({ id: "es9-framtid", kap: "Slik virker språket", navn: "Snakke om framtida", ikon: "voy a", om: "Ir a + infinitiv: hva du skal gjøre.",
  forklar: () => [
    { t: "Tre biter gir framtid: <ir> i riktig form, <a> og et verb i infinitiv.", f: tab([["ir", "a", "infinitiv"], ["<voy>", "<a>", "<comer>"]]) },
    { t: "Bare <ir> bøyes. Resten er likt for alle.", f: tab([["Spansk", "Norsk"], ["<Voy a comer.>", "Jeg skal spise."], ["<Vas a comer.>", "Du skal spise."], ["<Va a comer.>", "Han eller hun skal spise."], ["<Vamos a comer.>", "Vi skal spise."], ["<Vais a comer.>", "Dere skal spise."], ["<Van a comer.>", "De skal spise."]]) },
    { t: "Den vanligste feilen er å glemme <a>, for på norsk er det ikke noe ord der. «Jeg skal spise» har tre ord, <Voy a comer> har også tre, men det midterste er <a>." },
    { t: "**Når?** Disse ordene hører til framtida.", f: tab([["Spansk", "Norsk"], ["<mañana>", "i morgen"], ["<pasado mañana>", "i overmorgen"], ["<esta noche>", "i kveld, i natt"], ["<la semana que viene>", "neste uke"], ["<el año que viene>", "neste år"]]) },
    { t: "Refleksive verb: heng det lille ordet på infinitiven, eller sett det foran <ir>. Begge deler er like riktig: <Voy a ducharme> og <Me voy a duchar>.", f: prat([["Lucía", "¿Qué vas a hacer este fin de semana?"], ["Jonas", "Voy a dormir hasta las doce. ¿Y tú?"], ["Lucía", "Vamos a jugar un partido."]]) }
  ] }, FRA, [null, [frPar, frSort, boy("ir")], [frGjor, frGjor]]);

/* ---------- Gerundio ---------- */
const GEK = { ger: "<Estar> + verbet på <-ando> (av <-ar>) eller <-iendo> (av <-er> og <-ir>) sier hva som skjer akkurat nå.", estar: "Bare <estar> bøyes: <estoy, estás, está, estamos, estáis, están>. <Ser> brukes aldri her.", y: "Når det blir i mellom to vokaler, skrives det med y: <leyendo, oyendo, cayendo>.", skift: "Verb på <-ir> med vokalskifte får e til i eller o til u: <pidiendo, diciendo, durmiendo>.", ref: "Med refleksive verb: <se está duchando> eller <está duchándose>.", vanlig: "Det som skjer hver uke eller til vanlig, sies med vanlig nåtid, ikke med <estar> + gerundio." };
const GER = bank(`Estoy [comiendo|comido|comando]@comer una manzana. | Jeg spiser et eple (akkurat nå). | ger | (Yo) estoy comiendo una manzana
Lucía está [hablando|hablendo|hablar]@hablar por teléfono. | Lucía snakker i telefonen. | ger | =
Los niños [están|son|está]@estar jugando en el parque. | Barna leker i parken. | estar | Los niños están jugando en el parque
¿Qué [estás|eres|está]@estar haciendo? | Hva holder du på med? (til en venn) | estar | ¿Qué {haces/andas haciendo}?
Mateo está [dibujando|dibujendo|dibuja]@dibujar un gato. | Mateo tegner en katt. | ger | =
[Estamos|Somos|Están]@estar esperando el autobús. | Vi venter på bussen. | estar | (Nosotros/Nosotras) estamos esperando {el autobús/el bus/al autobús}
Camila está [escribiendo|escribando|escribir]@escribir un mensaje. | Camila skriver en melding. | ger | =
Mi padre está [cocinando|cocinendo|cocinado]@cocinar. | Faren min lager mat. | ger | Mi padre está {cocinando/preparando la comida/haciendo la comida}
Está [lloviendo|llueviendo|llovando]@llover. | Det regner (akkurat nå). | ger | (Ahora) está lloviendo ; Llueve
Hugo está [durmiendo|dormiendo|duermiendo]@dormir. | Hugo sover. | skift | =
Estoy [leyendo|leendo|leiendo]@leer una novela. | Jeg leser en roman (akkurat nå). | y | (Yo) estoy leyendo una novela
Mis amigos están [viendo|veyendo|vendo]@ver una película. | Vennene mine ser på film. | <Ver> er vanlig: <v-> + <-iendo> = <viendo>. | Mis {amigos/amigas} están viendo una {película/peli}
Amina [se está|está se|está] duchando. | Amina dusjer. | ref | Amina está duchándose
¿Vosotros [estáis|sois|están]@estar estudiando? | Holder dere på med lekser? (til venner i Spania) | estar | ¿Estáis {estudiando/haciendo los deberes} (vosotros/vosotras)?
El perro está [corriendo|corrando|corendo]@correr por la playa. | Hunden løper på stranda. | ger | El perro está corriendo {por/en} la playa
Yo [juego|estoy jugando|jugando] al fútbol los martes. | Jeg spiller fotball på tirsdager. | vanlig | Los martes juego al fútbol ; (Yo) juego al fútbol los martes
El camarero está [sirviendo|serviendo|sirvando]@servir la comida. | Kelneren serverer maten. | skift | El {camarero/mesero/mozo} está sirviendo la comida
Thiago está [diciendo|deciendo|dicendo]@decir la verdad. | Thiago snakker sant. | skift | =
Mis padres están [pidiendo|pediendo|pidendo]@pedir la cuenta. | Foreldrene mine ber om regningen. | skift | =
No te oigo, estoy [oyendo|oiendo|oendo]@oír música. | Jeg hører deg ikke, jeg hører på musikk. | y
Ahora mismo [estoy haciendo|hago haciendo|soy haciendo]@hacer los deberes. | Akkurat nå gjør jeg lekser. | estar | {Ahora mismo/Ahora} estoy haciendo {los deberes/la tarea} ; Estoy haciendo {los deberes/la tarea} ahora mismo
¿Quién está [tocando|tocar|toca]@tocar el piano? | Hvem er det som spiller piano? | ger | ¿Quién toca el piano?
La abuela está [contando|contiendo|cuentando]@contar una historia. | Bestemor forteller en historie. | Verb på <-ar> skifter ikke vokal i gerundio: <contar> blir <contando>. | {La/Mi} abuela está contando una historia
Los domingos [duermo|estoy durmiendo|durmiendo] hasta las once. | På søndager sover jeg til klokka elleve. | vanlig | Duermo hasta las once los domingos
Las hojas están [cayendo|caendo|caiendo]@caer de los árboles. | Bladene faller fra trærne. | y | Las hojas (se) están cayendo de los árboles
Está [nevando|nieviendo|nievando]@nevar y no llevo guantes. | Det snør, og jeg har ikke på meg hansker. | Verb på <-ar> skifter ikke vokal i gerundio: <nevar> blir <nevando>.
¿Por qué [te estás|estás te|te eres] riendo? | Hvorfor ler du? (til en venn) | <Reírse> er refleksivt: <te estás riendo> eller <estás riéndote>. | ¿Por qué estás riéndote? ; ¿Por qué te ríes?
Jonas está [aprendiendo|aprendando|aprendido]@aprender a cocinar. | Jonas holder på å lære å lage mat. | ger | =
Estamos [construyendo|construiendo|construendo]@construir una casa en el árbol. | Vi bygger en trehytte. | y | (Nosotros/Nosotras) estamos {construyendo/haciendo} una casa en el árbol
El tren está [saliendo|saliando|salgando]@salir del andén dos. | Toget er i ferd med å gå fra plattform to. | ger
Yo [me estoy|estoy me|me soy] vistiendo. | Jeg holder på å kle på meg. | ref | (Yo) estoy vistiéndome
¡Silencio! El bebé está [durmiendo|duerme|dormido se]@dormir. | Stille! Babyen sover. | skift
Vosotras [estáis|son|están]@estar gritando demasiado. | Dere roper for mye. (til jenter i Spania) | estar
Los precios están [subiendo|subando|suben]@subir mucho. | Prisene stiger mye. | ger | =`, GEK, "Skjer det akkurat nå, eller til vanlig? Slutter verbet på -ar, -er eller -ir?");
const GEV = ["hablar", "comer", "vivir", "leer", "dormir", "pedir", "escribir", "bailar", "correr", "hacer", "decir", "oír", "estudiar", "beber", "salir", "servir", "ver", "jugar", "abrir", "traer", "cantar", "poner"], geGal = v => { const st = v.slice(0, -2), ar = /ar$/.test(v), g = F.es.gerundio(v); return [...new Set([st + (ar ? "iendo" : "ando"), st + "endo", st + "iendo", F.es.verb(v, 0).replace(/o$/, "") + (ar ? "ando" : "iendo"), F.es.participio(v)])].filter(x => x !== g).slice(0, 3); };
const geLag = (r, n) => { const v = r.av(vindu(GEV, n, 12)), g = F.es.gerundio(v), l = [{ t: `<${v}> (${F.es.betyr(v)}) → <${g}>` }, { t: /yendo$/.test(g) ? GEK.y : /^(durm|pid|dic|sirv)/.test(g) ? GEK.skift : GEK.ger }]; return n < 3 ? V(`Hva er gerundio av <${v}> (${F.es.betyr(v).split(",")[0]})?`, g, geGal(v), l, { ...ES, hint: "<-ar> blir <-ando>. <-er> og <-ir> blir <-iendo>. Noen få har en egen form." }) : TE(`Skriv gerundio av <${v}> (${F.es.betyr(v).split(",")[0]}).`, [g], l, { hint: "<-ar> blir <-ando>. <-er> og <-ir> blir <-iendo>. Noen få har en egen form." }); };
const geSort = SO("-ando: hablar ; bailar ; estudiar ; nadar ; cantar ; esperar / -iendo: comer ; vivir ; escribir ; hacer ; correr ; salir / -yendo: leer ; oír ; caer ; traer ; construir ; creer", "Hvordan slutter gerundio av verbet?", "Verb på <-ar> får <-ando>. Verb på <-er> og <-ir> får <-iendo>, men <-yendo> når stammen slutter på vokal.");
const geNaa = SO("Akkurat nå (está …ndo): Hugo, en la ducha en este momento ; Los niños, en el parque ahora mismo ; Mateo, delante del papel, con el lápiz en la mano ahora / Til vanlig (nåtid): Lucía, los martes a las cinco ; Mi abuela, todos los domingos ; Camila, dos veces por semana", "Hvilken form trenger du?", "<Ahora mismo> og <en este momento> gir <estar> + gerundio. <Los martes, todos los domingos> og <dos veces por semana> gir vanlig nåtid.");
gramtema({ id: "es9-gerundio", kap: "Slik virker språket", navn: "Det som skjer akkurat nå", ikon: "-ndo", om: "Estoy comiendo: estar + gerundio.",
  forklar: () => [
    { t: "Vil du si at noe skjer **akkurat nå**, bruker du <estar> + gerundio. Det likner på engelsk: «I am eating» er <Estoy comiendo>.", f: tab([["Verb", "Gerundio", "Setning"], ["<hablar>", "<hablando>", "<Estoy hablando.>"], ["<comer>", "<comiendo>", "<Estás comiendo.>"], ["<vivir>", "<viviendo>", "<Está viviendo aquí.>"]]) },
    { t: "Bare <estar> bøyes. Gerundio er lik for alle personer, uansett kjønn og tall.", f: F.es.skjema("estar") },
    { t: "Noen få har en egen form. Mellom to vokaler blir i til y, og noen verb på <-ir> skifter vokal.", f: tab([["y", "e → i", "o → u"], ["<leer, leyendo>", "<pedir, pidiendo>", "<dormir, durmiendo>"], ["<oír, oyendo>", "<decir, diciendo>", "<morir, muriendo>"], ["<caer, cayendo>", "<servir, sirviendo>", ""]]) },
    { t: "Det norske «jeg spiser» kan være begge deler. Er det akkurat nå, passer <estoy comiendo>. Er det en vane, må det være <como>: <Como a las dos todos los días>.", f: prat([["Amina", "¿Qué estás haciendo?"], ["Hugo", "Estoy jugando. ¿Por qué?"], ["Amina", "Porque juegas todos los días."]]) },
    { t: "Pass på forskjellen fra engelsk: om planer bruker spansk **ikke** gerundio. «I'm leaving tomorrow» er <Salgo mañana> eller <Voy a salir mañana>." }
  ] }, GER, [geLag, [geSort], [geLag, geNaa]]);
}
