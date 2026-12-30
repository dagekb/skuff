/* Skolen: spansk, 9. trinn (del 1). Formatet står i OPPSKRIFT.md, og planen i plan/spansk-9.js. */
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

/* ============================== HVERDAGEN ============================== */
const DAGEN_G = G(`despertarse | å våkne | Me [despierto] a las siete. | Jeg våkner klokka sju.
levantarse | å stå opp | Lucía se [levanta] a las ocho. | Lucía står opp klokka åtte.
ducharse | å dusje | Hugo se [ducha] por la mañana. | Hugo dusjer om morgenen.
lavarse | å vaske seg | Me [lavo] las manos con jabón. | Jeg vasker hendene med såpe.
peinarse | å gre seg | Camila se [peina] en el baño. | Camila grer seg på badet.
vestirse | å kle på seg | Andrés se [viste] muy rápido. | Andrés kler på seg veldig fort.
desayunar | å spise frokost | Mateo [desayuna] con su abuela. | Mateo spiser frokost sammen med mormoren sin.
salir de casa | å gå hjemmefra | [Salgo de casa] a las ocho menos cuarto. | Jeg går hjemmefra kvart på åtte.
llegar | å komme fram | El autobús [llega] a las nueve. | Bussen kommer fram klokka ni.
volver a casa | å komme hjem igjen | Jonas [vuelve a casa] a las tres. | Jonas kommer hjem igjen klokka tre.
hacer los deberes | å gjøre lekser | Amina [hace los deberes] en la biblioteca. | Amina gjør lekser på biblioteket.
descansar | å hvile | Después de comer, mi abuelo [descansa]. | Etter maten hviler bestefaren min.
merendar | å spise et mellommåltid | Los niños [meriendan] un bocadillo. | Barna spiser en baguett til mellommåltid.
cenar | å spise middag om kvelden | En España, muchas familias [cenan] a las nueve y media. | I Spania spiser mange familier middag klokka halv ti.
acostarse | å legge seg | Me [acuesto] a las once. | Jeg legger meg klokka elleve.
dormir | å sove | El gato [duerme] en mi cama. | Katten sover i senga mi.
quedarse en casa | å bli hjemme | Hoy [me quedo en casa]. | I dag blir jeg hjemme.
la mañana | morgen = formiddag | Tengo clase por la [mañana]. | Jeg har skole om formiddagen.
la tarde | ettermiddag | Entreno por la [tarde]. | Jeg trener om ettermiddagen.
la noche | natt = kveld | Leo por la [noche]. | Jeg leser om kvelden.
el despertador | vekkerklokke | El [despertador] suena a las seis y media. | Vekkerklokka ringer klokka halv sju.
el instituto | ungdomsskole = videregående skole | Voy al [instituto] en bicicleta. | Jeg sykler til skolen.
temprano = pronto | tidlig | Los lunes me levanto [temprano]. | På mandager står jeg opp tidlig.
tarde | sent | Los domingos me levanto [tarde]. | På søndager står jeg opp sent.
siempre | alltid | [Siempre] desayuno pan con tomate. | Jeg spiser alltid brød med tomat til frokost.
nunca | aldri | [Nunca] me acuesto antes de las diez. | Jeg legger meg aldri før klokka ti.
a veces | av og til = noen ganger | [A veces] cenamos en la cocina. | Av og til spiser vi middag på kjøkkenet.
todos los días | hver dag | Toco la guitarra [todos los días]. | Jeg spiller gitar hver dag.
el fin de semana | helg | El [fin de semana] no pongo el despertador. | I helga setter jeg ikke på vekkerklokka.
primero | først | [Primero] me ducho y después desayuno. | Først dusjer jeg, og etterpå spiser jeg frokost.
después = luego | etterpå = deretter | Me ducho y [después] me visto. | Jeg dusjer, og etterpå kler jeg på meg.
antes de | før | Me lavo los dientes [antes de] acostarme. | Jeg pusser tennene før jeg legger meg.
el sueño | søvn = trøtthet = søvnighet = drøm | Tengo mucho [sueño]. | Jeg er veldig trøtt.
la rutina | rutine | Mi [rutina] es muy aburrida. | Rutinen min er veldig kjedelig.`);
const RD = { refl: "Verbet er refleksivt: noe man gjør med seg selv. Det lille ordet foran følger personen: <me, te, se, nos, os, se>.", hora: "Klokkeslettet noe skjer på, får <a la> eller <a las> foran. <Son las> bruker vi når vi sier hva klokka er nå.", parte: "Om morgenen heter <por la mañana> (i Latin-Amerika også <en la mañana>). Har du sagt et klokkeslett, heter det <de la mañana>.", lit: "Kroppsdeler får vanligvis <el> eller <la>, ikke <mi>, når det alt står <me, te> eller <se>.", ant: "Etter <antes de> og <después de> står verbet i infinitiv, altså grunnformen." };
const DAGEN = bank(`(Yo) [me levanto|se levanta|te levantas]@levantarse a las siete. | Jeg står opp klokka sju. | refl | A las siete me levanto
Me ducho [por=en|de|a] la mañana. | Jeg dusjer om morgenen. | parte | {Por/En} la mañana me ducho
Lucía desayuna [a las|son las|las] ocho. | Lucía spiser frokost klokka åtte. | hora | Lucía toma el desayuno a las ocho ; A las ocho Lucía desayuna
Hugo [se despierta|me despierto|te despiertas]@despertarse muy tarde. | Hugo våkner veldig sent. | refl | =
Después de cenar, (yo) [me lavo|se lava|nos lavamos]@lavarse los dientes. | Etter middag pusser jeg tennene. | refl
Mis padres [se acuestan|se acuesta|nos acostamos]@acostarse a las once. | Foreldrene mine legger seg klokka elleve. | refl | A las once mis padres se acuestan
Salgo de casa a las ocho [de|por|en] la mañana. | Jeg går hjemmefra klokka åtte om morgenen. | parte
Lucía, ¿a qué hora [te levantas|me levanto|se levantan]@levantarse? | Lucía, når står du opp? | refl | ¿A qué hora te levantas, Lucía? ; Lucía, ¿cuándo te levantas?
Me lavo [las|los|la] manos antes de comer. | Jeg vasker hendene før jeg spiser. | lit
Primero me ducho y [después|antes|nunca] me visto. | Først dusjer jeg, og etterpå kler jeg på meg. | <Después> betyr etterpå. <Antes> betyr før, og <nunca> betyr aldri.
Leo un poco antes de [acostarme|me acuesto|acuesto]@acostarse. | Jeg leser litt før jeg legger meg. | ant | Antes de acostarme(,) leo un {poco/rato} ; (Yo) leo un rato antes de acostarme
En casa (nosotros) [cenamos|cenan|cena]@cenar a las siete. | Hjemme spiser vi middag klokka sju. | Med <nosotros> slutter ar-verbene på <-amos>. | Cenamos {a las siete en casa/en casa a las siete}
Los sábados (yo) no [me levanto|levanto|se levanto]@levantarse temprano. | På lørdager står jeg ikke opp tidlig. | refl | No me levanto {temprano/pronto} los sábados ; Los sábados no me levanto pronto
Camila y Andrés [se levantan|se levanta|os levantáis]@levantarse a las seis. | Camila og Andrés står opp klokka seks. | refl | =
Hacemos los deberes [a la|a las|es la] una. | Vi gjør lekser klokka ett. | <La una> er entall, så det heter <a la una>. Alle de andre timene er flertall: <a las dos>. | A la una hacemos los deberes
Después de [ducharme|me ducho|ducho]@ducharse, desayuno. | Etter at jeg har dusjet, spiser jeg frokost. | ant
Mi hermano nunca [se peina|peina|me peino]@peinarse. | Broren min grer seg aldri. | refl | Mi hermano no se peina nunca
Nosotros [nos vestimos|se visten|os vestís]@vestirse en cinco minutos. | Vi kler på oss på fem minutter. | refl | (Nosotros) nos vestimos en cinco minutos
Amina y Jonas, ¿[os acostáis=se acuestan|nos acostamos|te acuestas]@acostarse tarde? | Amina og Jonas, legger dere dere sent? | refl | ¿{Os acostáis/Se acuestan} tarde, Amina y Jonas?
Los niños [se quedan|quedan|se queda]@quedarse en casa por la tarde. | Barna blir hjemme om ettermiddagen. | refl | Por la tarde los niños se quedan en casa
Mateo se viste y [se va|va se|vase]@irse al instituto. | Mateo kler på seg og går til skolen. | <Irse> betyr å dra av gårde. Det lille ordet <se> står foran det bøyde verbet.
Me despierto a las siete, pero [me levanto|levántome|me levantarse]@levantarse a las siete y media. | Jeg våkner klokka sju, men står opp klokka halv åtte. | Man kan våkne (<despertarse>) lenge før man står opp (<levantarse>).`, RD, "Hvem handler setningen om?");
const DAGEN_S = samtaler(`Jonas intervjuer Lucía om dagen hennes. :: Jonas: ¿A qué hora te levantas? / Lucía: … || Me levanto a las siete y media. | Son las siete y media. | Me acuesto a las siete y media. || Spørsmålet er når hun står opp. <Son las siete y media> sier hva klokka er nå.
Camila skriver til Amina. :: Camila: ¿Desayunas en casa? / Amina: … || Sí, siempre desayuno con mi padre. | Sí, siempre ceno con mi padre. | No, a las ocho de la mañana. || <Desayunar> er å spise frokost. <Cenar> er kveldsmaten.
Mateo er trøtt. :: Mateo: Tengo mucho sueño. / Jonas: … || ¿A qué hora te acuestas? | ¿A qué hora comes? | ¿Dónde te duchas? || <Tener sueño> er å være trøtt. Da er det naturlig å spørre når man legger seg.
Lucía og Hugo har dårlig tid. :: Hugo: ¿Estás en la ducha? ¡Son las ocho menos diez! / Lucía: … || Sí, ya salgo. Dos minutos. | No, me ducho por la noche en casa. | Sí, me acuesto en dos minutos. || <Ya salgo> betyr at hun kommer ut nå.
Amina spør om helga. :: Amina: ¿Qué haces los domingos por la mañana? / Camila: … || Me levanto tarde y monto en bici. | Me levanto tarde los lunes y ceno. | Son las diez y no tengo despertador. || Spørsmålet er hva hun gjør på søndag formiddag.
Læreren spør Hugo. :: Profesora: Hugo, ¿por qué llegas tarde? / Hugo: … || Perdón. Mi despertador no funciona. | Perdón. Mi despertador es a las siete. | De nada. Me levanto temprano. || <¿Por qué?> spør etter en grunn. <No funciona> betyr at den ikke virker.
Thiago og Jonas sammenlikner dagene sine. :: Jonas: En Noruega cenamos a las cinco. / Thiago: … || ¿A las cinco? Aquí cenamos a las nueve. | ¿A las cinco? Aquí también cenamos a las nueve. | ¿A las cinco? Aquí nos levantamos tarde. || Han er overrasket, fordi de spiser mye senere i Argentina. <También> (også) ville betydd at det var likt.
Camila spør om morgenen. :: Camila: ¿Qué haces primero, desayunar o ducharte? / Mateo: … || Primero desayuno y después me ducho. | Primero desayuno y antes me ducho. | Primero, a las siete menos cuarto. || <Primero … y después …> setter tingene i rekkefølge. <Antes> betyr før, og da blir det selvmotsigende.
Amina har fri. :: Lucía: ¿Te levantas temprano en vacaciones? / Amina: … || No, nunca. Me levanto a las once. | Sí, siempre. Me levanto a las once. | No, nunca. Me acuesto temprano en el instituto. || Klokka elleve er sent, så svaret må være nei: <nunca> (aldri).`);
const DAGEN_R = [["Me despierto.", "Me levanto.", "Me ducho.", "Me visto.", "Salgo de casa."], ["Suena el despertador.", "Me levanto de la cama.", "Desayuno en la cocina.", "Voy al instituto.", "Vuelvo a casa por la tarde."], ["Vuelvo del instituto.", "Hago los deberes.", "Ceno con mi familia.", "Me lavo los dientes.", "Me acuesto."], ["Me levanto a las siete.", "Tengo clase a las ocho y media.", "Como a las dos.", "Entreno a las cinco de la tarde.", "Me duermo a las once de la noche."], ["Hugo se levanta a las siete menos cuarto.", "Hugo se ducha a las siete.", "Hugo desayuna a las siete y cuarto.", "Hugo sale de casa a las ocho menos cuarto.", "Hugo llega al instituto a las ocho."]];
const dagRekke = (r, n) => { const l = r.av(vindu(DAGEN_R, n, 3)), k = n < 3 ? 4 : 5; return { type: "rekke", ...ES, sp: "Hva kommer først, og hva kommer etterpå? Sett dagen i vanlig rekkefølge.", svar: l.slice(0, k), hint: "Finn det man gjør når man våkner. Se også etter klokkeslett.", losning: `Først <${l[0].replace(/\.$/, "")}>, så <${l[1].replace(/\.$/, "")}> …` }; };
const DAGKL = [["Me levanto", [[6, 30], [7, 0], [7, 15]], "Jeg står opp"], ["Desayuno", [[7, 30], [8, 0], [7, 45]], "Jeg spiser frokost"], ["Salgo de casa", [[8, 0], [8, 15], [7, 45]], "Jeg går hjemmefra"], ["Como", [[2, 0], [2, 30], [1, 15]], "Jeg spiser lunsj"], ["Hago los deberes", [[4, 30], [5, 0], [5, 45]], "Jeg gjør lekser"], ["Ceno", [[8, 30], [9, 0], [9, 15]], "Jeg spiser kveldsmat"], ["Me acuesto", [[10, 45], [11, 0], [11, 15]], "Jeg legger meg"]];
const dagKlokke = (r, n) => { const [s, l, nb] = r.av(DAGKL), [h, m] = r.av(l), t = F.es.klokka(h, m).replace(/^(Es|Son) /, "a "); const x = `${s} ${t}.`; return { type: "klokke", sp: n < 3 || r.sjanse(.5) ? `<${x}> Still klokka.` : "Hør, og still klokka.", ...(n < 3 ? {} : hor(x)), svar: [h, m], losning: `<${x}> betyr at det skjer klokka ${h}${m ? "." + m : ""}. (${nb})`, hint: "<Y media> er halv over timen: <las tres y media> er klokka 3.30. <Menos cuarto> er kvart på." }; };
const DAGPAR = parbank(`Me despierto = Jeg våkner
Me levanto = Jeg står opp
Me ducho = Jeg dusjer
Me visto = Jeg kler på meg
Desayuno = Jeg spiser frokost
Salgo de casa = Jeg går hjemmefra
Vuelvo a casa = Jeg kommer hjem igjen
Hago los deberes = Jeg gjør lekser
Ceno = Jeg spiser middag om kvelden
Me lavo los dientes = Jeg pusser tennene
Me acuesto = Jeg legger meg
Me duermo = Jeg sovner`);
const dagSort = SO("Por la mañana: Suena el despertador ; Me levanto ; Desayuno ; Salgo de casa ; Me visto y me peino / Por la noche: Ceno con mi familia ; Me acuesto ; Me pongo el pijama ; Me duermo a las once ; Pongo el despertador para mañana", "Hva gjør folk flest om morgenen, og hva gjør de om kvelden?", "<Por la mañana> er om morgenen, <por la noche> er om kvelden og natta.");
glosetema({ id: "es9-dagen", kap: "Hverdagen", navn: "Dagen min", ikon: "7:00", om: "Fortell hva du gjør fra du våkner til du legger deg.",
  forklar: () => [
    { t: "Mange av verbene om morgenen er **refleksive**: man gjør noe med seg selv. På norsk sier vi «å legge **seg**». På spansk står det lille ordet foran verbet: <me acuesto> = jeg legger meg.", f: skj("levantarse") },
    { t: "I ordboka slutter de på <-se>: <ducharse> (dusje), <vestirse> (kle på seg), <acostarse> (legge seg). Noen skifter vokal: <me despierto, me visto, me acuesto>. Det kommer mer om det senere.", f: tab([["Spansk", "Norsk"], ["<Me despierto.>", "Jeg våkner."], ["<Me levanto.>", "Jeg står opp."], ["<Me ducho.>", "Jeg dusjer."], ["<Me visto.>", "Jeg kler på meg."], ["<Me acuesto.>", "Jeg legger meg."]]) },
    { t: "**Når** skjer det? Klokkeslettet får <a la> eller <a las> foran: <a la una, a las ocho>. Uten klokkeslett sier vi <por la mañana>. Med klokkeslett blir det <a las ocho de la mañana>.", f: F.klokke(8, 0) },
    { t: "Bind dagen sammen med <primero> (først), <después> (etterpå) og <antes de> (før). Hvor ofte: <siempre> (alltid), <a veces> (av og til), <nunca> (aldri).", f: tab([["Spansk", "Norsk"], ["<Primero me ducho y después desayuno.>", "Først dusjer jeg, og etterpå spiser jeg frokost."], ["<Nunca me acuesto tarde.>", "Jeg legger meg aldri sent."]]) },
    { t: "Dagen følger en annen klokke i Spania. Mange spiser <la comida>, det store måltidet, rundt klokka to eller tre, <la merienda> om ettermiddagen og <la cena> rundt ni eller senere.", f: prat([["Jonas", "Yo ceno a las cinco."], ["Lucía", "¿A las cinco? ¡Eso es la merienda!"]]) }
  ] }, DAGEN_G, [
    [TR("es-dia"), B.betyr(DAGEN), PA(DAGPAR, "Hva betyr setningene?"), B.fyll(DAGEN), dagKlokke, dagSort], [SPOR("es-dia"), B.fyll(DAGEN), dagKlokke, dagRekke, B.lytt(DAGEN), replikk(DAGEN_S)],
    [B.fyll(DAGEN), B.hull(DAGEN), dagKlokke, replikk(DAGEN_S), dagRekke, B.bygg(DAGEN), boy(["levantarse", "ducharse", "acostarse"])], [B.hull(DAGEN), B.rett(DAGEN), B.fylle(DAGEN), dagKlokke, replikk(DAGEN_S), B.diktat(DAGEN)],
    [B.skriv(DAGEN), B.rett(DAGEN), B.diktat(DAGEN), B.hull(DAGEN), B.bygg(DAGEN), B.skriv(DAGEN)]]);

const HUS_G = G(`la casa | hus = hjem | Mi [casa] tiene dos pisos. | Huset mitt har to etasjer.
el piso = el apartamento = el departamento | leilighet | Vivimos en un [piso] en el centro. | Vi bor i en leilighet i sentrum.
la habitación = el cuarto | rom | Esta [habitación] es muy grande. | Dette rommet er veldig stort.
la cocina | kjøkken | Mi madre está en la [cocina]. | Moren min er på kjøkkenet.
el salón = la sala | stue | Vemos la tele en el [salón]. | Vi ser på TV i stua.
el dormitorio = la habitación = el cuarto = la recámara | soverom | Mi [dormitorio] es pequeño. | Soverommet mitt er lite.
el baño = el cuarto de baño | bad | Hugo está en el [baño]. | Hugo er på badet.
el pasillo | gang | El [pasillo] es largo. | Gangen er lang.
la escalera | trapp | El gato duerme en la [escalera]. | Katten sover i trappa.
el jardín | hage | Hay dos árboles en el [jardín]. | Det er to trær i hagen.
el garaje | garasje | La bici está en el [garaje]. | Sykkelen er i garasjen.
el balcón | balkong | Desayunamos en el [balcón]. | Vi spiser frokost på balkongen.
el tejado | tak (utvendig) | El [tejado] de la casa es rojo. | Taket på huset er rødt.
la puerta | dør | La [puerta] está abierta. | Døra er åpen.
la ventana | vindu | La [ventana] está cerrada. | Vinduet er lukket.
la pared | vegg | Hay un póster en la [pared]. | Det henger en plakat på veggen.
el suelo = el piso | gulv = golv | La mochila está en el [suelo]. | Sekken ligger på gulvet.
la cama | seng | Mi [cama] es cómoda. | Senga mi er god å ligge i.
el armario = el clóset = el ropero | skap = klesskap | La ropa está en el [armario]. | Klærne er i skapet.
el escritorio | skrivebord | Hago los deberes en el [escritorio]. | Jeg gjør lekser ved skrivebordet.
la mesa | bord | La cena está en la [mesa]. | Middagen står på bordet.
la silla | stol | Hay una [silla] al lado de la ventana. | Det står en stol ved siden av vinduet.
el sofá | sofa | Mi abuela descansa en el [sofá]. | Bestemoren min hviler på sofaen.
el sillón | lenestol | El [sillón] de mi abuelo es viejo. | Lenestolen til bestefaren min er gammel.
la lámpara | lampe | La [lámpara] no funciona. | Lampen virker ikke.
la estantería | hylle = bokhylle | Los libros están en la [estantería]. | Bøkene står i hylla.
la alfombra | teppe (på gulvet) | La [alfombra] es azul y blanca. | Teppet er blått og hvitt.
el espejo | speil | Camila se mira en el [espejo]. | Camila ser seg i speilet.
la nevera = el refrigerador = la heladera = el frigorífico | kjøleskap | La leche está en la [nevera]. | Melka står i kjøleskapet.
el horno | stekeovn | La pizza está en el [horno]. | Pizzaen er i stekeovnen.
la ducha | dusj | La [ducha] está ocupada. | Dusjen er opptatt.
el vecino | nabo | Mi [vecino] toca la batería. | Naboen min spiller trommer.
la llave | nøkkel | No tengo la [llave] de casa. | Jeg har ikke nøkkelen til huset.
cómodo | behagelig | Este sofá es muy [cómodo]. | Denne sofaen er veldig behagelig.
limpio | ren | El baño está [limpio]. | Badet er rent.
sucio | skitten | El suelo está [sucio]. | Gulvet er skittent.`);
const HUS = bank(`[La cocina|El cocina|Las cocina] es grande. | Kjøkkenet er stort. | <Cocina> er hunkjønn, så det heter <la cocina>. | =
En mi habitación [hay|está|tiene] una cama. | På rommet mitt er det en seng. | hay | Hay una cama en mi {habitación/dormitorio/cuarto} ; En mi {dormitorio/cuarto} hay una cama
El sofá [está|hay|son] en el salón. | Sofaen står i stua. | esta | El sofá está en {el salón/la sala}
[En|A|De] el jardín hay dos árboles. | I hagen er det to trær. | <En> betyr både i og på. | Hay dos árboles en el jardín
Mi casa [tiene|hay|está] tres dormitorios. | Huset mitt har tre soverom. | <Tiene> betyr «har». <Hay> betyr «det finnes», og kan ikke ha <mi casa> som subjekt. | Mi casa tiene tres {habitaciones/cuartos}
Las llaves [están|está|hay] en la mesa. | Nøklene ligger på bordet. | esta | Las llaves están {sobre/encima de} la mesa
Vivimos en el [segundo|dos|segunda] piso. | Vi bor to trapper opp. | orden
Mi dormitorio está [al lado del|al lado de el|lado del] baño. | Soverommet mitt er ved siden av badet. | <De + el> blir alltid <del>. | {Mi habitación/Mi cuarto/Mi dormitorio} está al lado del baño
¿Dónde [está|hay|es]@estar el baño? | Hvor er badet? | esta | ¿Dónde está el {cuarto de baño/servicio/lavabo/aseo}?
El espejo está en la [pared|suelo|techo] del pasillo. | Speilet henger på veggen i gangen. | <Pared> er hunkjønn og passer med <la>.
La ventana está [abierta|abierto|abre]. | Vinduet er åpent. | Adjektivet følger <la ventana>: hunkjønn entall. | =
En el salón [hay|están|hace] un sofá y dos sillones. | I stua er det en sofa og to lenestoler. | hay | Hay un sofá y dos sillones en el salón
Los libros están en la estantería, no [en el|en la|al] suelo. | Bøkene står i hylla, ikke på gulvet. | <Suelo> er hankjønn: <el suelo>.
La cocina no [tiene|hay|está] ventana. | Kjøkkenet har ikke vindu. | <Tiene> betyr «har». | La cocina no tiene ventanas
En el [primer|primero|primera] piso vive una familia peruana. | Én trapp opp bor det en familie fra Peru. | <Primero> mister <-o> foran et hankjønnsord i entall: <el primer piso>.
[Se alquila|Se alquile|Alquila se] piso con dos dormitorios y balcón. | Leilighet med to soverom og balkong leies ut. | <Se alquila> står på plakater og i annonser. Det betyr «til leie».
Mi hermano y yo [compartimos|comparten|comparte]@compartir habitación. | Broren min og jeg deler rom. | <Mi hermano y yo> er <nosotros>. | Mi hermano y yo compartimos {dormitorio/cuarto}
Las sillas de la cocina son [blancas|blancos|blanco]. | Stolene på kjøkkenet er hvite. | Adjektivet følger <las sillas>: hunkjønn flertall. | =`, { hay: "<Hay> brukes om noe som finnes: <hay una cama, hay dos árboles>. Det er likt i entall og flertall.", esta: "Når vi sier **hvor** en bestemt ting er, bruker vi <está> (én) eller <están> (flere).", orden: "Etasjer telles med rekketall: <primero, segundo, tercero>. I Spania er <la planta baja> første etasje på norsk, så <el primer piso> er én trapp opp." }, "Se på verbet, artikkelen og endelsene.");
const HUS_S = samtaler(`Lucía viser Jonas leiligheten på skjermen. :: Lucía: Y esta es mi habitación. / Jonas: … || ¡Qué bonita! ¿Es nuevo el póster? | ¡Qué bonita! ¿Dónde vives? | Sí, tengo dos hermanas. || Han kommenterer rommet og spør om noe han ser.
Du er på besøk hos Mateo. :: Du: Perdona, ¿dónde está el baño? / Mateo: … || Al final del pasillo, a la derecha. | Hay un baño muy bonito y muy limpio. | Está en el baño, a las tres. || <¿Dónde?> spør om stedet. <Al final del pasillo> = innerst i gangen.
Moren til Hugo leter. :: Madre: ¿Dónde está tu mochila? / Hugo: … || En el suelo, debajo de la cama. | Es azul y muy grande. | Son las ocho menos cinco. || <¿Dónde está?> spør hvor noe er.
Camila spør om huset. :: Camila: ¿Vives en una casa o en un piso? / Amina: … || En un piso, en la cuarta planta. | En una casa, y tengo dos gatos y un piso. | Sí, vivo en Oslo. || Spørsmålet er hus eller leilighet. <La cuarta planta> er etasjen.
Thiago har to hjem. :: Amina: ¿Tienes tu propia habitación? / Thiago: … || En casa de mi madre sí, pero en casa de mi padre comparto. | Mi madre tiene una casa y mi padre también tiene casa. | Sí, mi habitación está ocupada a las diez. || <Propia> betyr «egen». Han har eget rom det ene stedet og deler det andre.
Noen ringer på en annonse. :: Señora: ¿El piso tiene balcón? / Señor: … || Sí, uno pequeño que da al jardín. | Sí, un jardín grande con garaje. | No, el balcón es de madera. || <Uno pequeño> viser til <balcón>. <Dar a> betyr å vende mot.
Hugo ligger i sofaen. :: Lucía: Hugo, ¿qué haces en el sofá? / Hugo: … || Descanso. Mi cama está llena de ropa. | Está en el salón, al lado de la ventana. | Es marrón y muy cómodo. || <¿Qué haces?> spør hva han gjør.
Mateo åpner kjøleskapet. :: Mateo: Abuela, no hay nada en la nevera. / Abuela Carmen: … || Entonces hoy cocinamos arroz. | Entonces la nevera es blanca. | Entonces la nevera está en la cocina. || <No hay nada> betyr at det er tomt. Da må de finne på noe annet å lage.`);
const husSort = SO("La cocina: el horno ; la nevera ; el fregadero ; los platos / El dormitorio: la cama ; el armario de la ropa ; el pijama ; el despertador / El baño: la ducha ; la toalla ; el jabón ; el champú", "Hvor hører tingene hjemme?", "<El fregadero> er oppvaskkummen, <la toalla> håndkleet og <el jabón> såpa.");
const HUSDEF = parbank(`la cocina = Aquí cocinamos.
el baño = Aquí nos duchamos.
el dormitorio = Aquí dormimos.
el garaje = Aquí está el coche.
el jardín = Aquí hay árboles y flores.
el salón = Aquí está el sofá y vemos la tele.
la nevera = Es una máquina y dentro hace frío.
la estantería = Es un mueble para los libros.
el armario = Es un mueble para la ropa.
la llave = Con esto abro la puerta.
el espejo = Con esto veo mi cara.
la escalera = Por aquí subo al segundo piso.`);
const husDef = (r, n) => { const l = vindu(HUSDEF, n, 8), [o, d] = r.av(l); return n < 4 ? V(`Hva er dette? <${d}>`, o, andre(r, l.map(x => x[0]), o), `<${d}> passer til <${o}>.`, { ...ES, hint: "Finn verbet eller tingen i setningen først. <Un mueble> er et møbel." }) : TE(`Hva er dette? Svar på spansk. <${d}>`, [o, o.replace(/^(el|la) /, ""), ...({ "la nevera": ["el refrigerador", "refrigerador", "la heladera", "heladera", "el frigorífico", "frigorífico"], "el salón": ["la sala", "sala", "la sala de estar", "el cuarto de estar"], "el dormitorio": ["la habitación", "habitación", "el cuarto", "cuarto", "la recámara", "dormitorio"], "el baño": ["la ducha", "ducha", "el cuarto de baño"], "la cocina": ["en la cocina"], "el armario": ["el ropero", "ropero", "el clóset", "clóset"], "la estantería": ["la biblioteca", "biblioteca", "el estante", "estante", "el librero", "librero", "la librería", "librería"] }[o] || [])], `<${d}> passer til <${o}>.`, { hint: `Ordet begynner på «${o.split(" ")[1][0]}».` }); };
glosetema({ id: "es9-hus", kap: "Hverdagen", navn: "Hjemme", ikon: "🏠", om: "Rom, møbler og hvor ting er.",
  forklar: () => [
    { t: "Huset rom for rom. Trykk på delene og les.", f: F.bilde("es-casa", { utforsk: true }) },
    { t: "Møblene på rommet. Lær alltid ordet **sammen med artikkelen**: <la cama>, ikke bare <cama>.", f: F.bilde("es-dormitorio", { utforsk: true }) },
    { t: "**Finnes det, eller hvor er det?** <Hay> brukes når noe finnes. <Está> og <están> brukes når vi sier hvor en bestemt ting er.", f: tab([["Spansk", "Norsk"], ["<Hay una silla en el pasillo.>", "Det står en stol i gangen."], ["<La silla está en el pasillo.>", "Stolen står i gangen."]]) },
    { t: "Ordene varierer fra land til land. Alle er riktige.", f: tab([["Spania", "Andre steder", "Norsk"], ["<el piso>", "<el departamento, el apartamento>", "leilighet"], ["<la nevera>", "<el refrigerador, la heladera>", "kjøleskap"], ["<el dormitorio>", "<la recámara> (Mexico)", "soverom"]]) },
    { t: "Vil du si noe pent om et hjem, holder det med <¡Qué bonito!> om et hankjønnsord og <¡Qué bonita!> om et hunkjønnsord.", f: prat([["Lucía", "Esta es mi habitación."], ["Jonas", "¡Qué bonita!"]]) }
  ] }, HUS_G, [
    [TR("es-casa"), TR("es-dormitorio"), B.betyr(HUS), PA(HUSDEF, "Koble rommet eller tingen til setningen.", 4, true), husSort], [SPOR("es-casa"), SPOR("es-dormitorio"), TR("es-dormitorio"), B.fyll(HUS), husDef, husSort, replikk(HUS_S)],
    [SPOR("es-dormitorio"), SPOR("es-casa"), B.fyll(HUS), B.hull(HUS), replikk(HUS_S), husDef, husSort, B.finn(HUS)], [SPOR("es-dormitorio"), B.hull(HUS), B.rett(HUS), husDef, replikk(HUS_S), B.bygg(HUS), B.fylle(HUS)],
    [B.skriv(HUS), B.rett(HUS), B.hull(HUS), B.diktat(HUS), husDef, B.skriv(HUS)]]);

const HJ_G = G(`ayudar en casa | å hjelpe til hjemme | Los sábados [ayudo en casa]. | På lørdager hjelper jeg til hjemme.
limpiar | å vaske = å gjøre rent | Mi hermana [limpia] el baño. | Søsteren min vasker badet.
ordenar = recoger | å rydde | Tengo que [ordenar] mi habitación. | Jeg må rydde rommet mitt.
fregar los platos = lavar los platos | å vaske opp | Hoy [friego los platos] yo. | I dag er det jeg som vasker opp.
poner la mesa | å dekke bordet | Hugo [pone la mesa] antes de la cena. | Hugo dekker bordet før kveldsmaten.
quitar la mesa = recoger la mesa | å rydde av bordet | Después de comer, [quitamos la mesa]. | Etter maten rydder vi av bordet.
hacer la cama | å re opp senga | Nunca [hago la cama] los domingos. | Jeg rer aldri opp senga på søndager.
hacer la compra = hacer las compras | å handle mat | Mi padre [hace la compra] los viernes. | Faren min handler mat på fredager.
cocinar | å lage mat | La abuela Carmen [cocina] muy bien. | Bestemor Carmen lager veldig god mat.
sacar la basura | å gå ut med søppelet | ¿Quién [saca la basura] hoy? | Hvem går ut med søppelet i dag?
pasear al perro = sacar al perro | å gå tur med hunden | Lucía [pasea al perro] por la tarde. | Lucía går tur med hunden om ettermiddagen.
planchar | å stryke (klær) | Mi tío [plancha] sus camisas. | Onkelen min stryker skjortene sine.
barrer | å feie | Andrés [barre] el suelo de la cocina. | Andrés feier kjøkkengulvet.
pasar la aspiradora | å støvsuge | Mateo [pasa la aspiradora] en el salón. | Mateo støvsuger i stua.
cuidar | å passe | A veces [cuido] a mi hermano pequeño. | Av og til passer jeg lillebroren min.
regar las plantas | å vanne plantene | Amina [riega las plantas] del balcón. | Amina vanner plantene på balkongen.
poner la lavadora | å sette på en vaskemaskin | Tengo que [poner la lavadora]. | Jeg må sette på en klesvask.
las tareas de casa = las tareas domésticas | husarbeid | En mi familia compartimos las [tareas de casa]. | I familien min deler vi på husarbeidet.
la basura | søppel | La [basura] huele mal. | Søppelet lukter vondt.
la lavadora | vaskemaskin (til klær) | La [lavadora] no funciona. | Vaskemaskinen virker ikke.
el lavavajillas = el lavaplatos | oppvaskmaskin | El [lavavajillas] está lleno. | Oppvaskmaskinen er full.
el desorden | rot | ¡Qué [desorden]! | For et rot!
lleno | full | El cubo de basura está [lleno]. | Søppelbøtta er full.
vacío | tom | El vaso está [vacío]. | Glasset er tomt.
el turno | tur (når det er ens tur) | Hoy es mi [turno]. | I dag er det min tur.
tener que | å måtte | [Tengo que] estudiar para el examen. | Jeg må lese til prøven.
hay que | man må | [Hay que] reciclar el papel. | Man må resirkulere papiret.
necesitar | å trenge | [Necesito] ayuda con la cena. | Jeg trenger hjelp med middagen.
la paga = la mesada | ukepenger = lommepenger | Con la [paga] compro cómics. | For lommepengene kjøper jeg tegneserier.
justo | rettferdig | ¡No es [justo]! | Det er ikke rettferdig!`);
const RH = { tq: "<Tener que> + infinitiv betyr «å måtte», og <tener> bøyes: <tengo que, tienes que, tiene que, tenemos que, tenéis que, tienen que>.", hq: "<Hay que> + infinitiv betyr «man må». Det bøyes ikke, og det sies ikke hvem som må.", inf: "Etter <que> i <tener que> og <hay que> står verbet i infinitiv, altså grunnformen." };
const HJ = bank(`[Tengo que|Tengo|Hay]@tener sacar la basura. | Jeg må gå ut med søppelet. | tq | (Yo) tengo que {sacar/tirar} la basura
Hugo tiene que [hacer|hace|haciendo] la cama. | Hugo må re opp senga. | inf | =
Hay que [limpiar|limpia|limpio] la cocina. | Man må vaske kjøkkenet. | inf | Hay que fregar la cocina
Lucía y Hugo [tienen que|tiene que|tienen]@tener poner la mesa. | Lucía og Hugo må dekke bordet. | tq | =
[Tenemos que|Tenemos|Tiene que]@tener comprar leche. | Vi må kjøpe melk. | tq | (Nosotros) tenemos que comprar leche
No [hay que|hay|tiene] comer en la biblioteca. | Man skal ikke spise på biblioteket. | <No hay que> betyr «man skal ikke» eller «man trenger ikke», etter sammenhengen.
Mateo, [tienes que|tiene que|tengo que]@tener ordenar tu habitación. | Mateo, du må rydde rommet ditt. | tq | Mateo, tienes que {recoger/limpiar} tu {habitación/cuarto/dormitorio} ; Mateo, tienes que ordenar tu {cuarto/dormitorio}
Yo [pongo|pono|pone]@poner la mesa todos los días. | Jeg dekker bordet hver dag. | <Poner> er uregelmessig bare i jeg-formen: <yo pongo>. | (Yo) pongo la mesa {todos los días/cada día} ; Todos los días pongo la mesa
Hoy [hago|haco|hace]@hacer la cena yo. | I dag er det jeg som lager middag. | <Hacer> er uregelmessig i jeg-formen: <yo hago>. <Yo> til slutt betyr «det er jeg som».
¿[Tengo que|Tengo|Hay]@tener fregar los platos otra vez? | Må jeg vaske opp igjen? | tq | ¿Tengo que {fregar/lavar} los platos {otra vez/de nuevo}?
En un equipo [hay que|hay|que hay] ayudar. | På et lag må man hjelpe til. | hq
Camila [tiene que|tener que|tiene de]@tener cuidar a su primo. | Camila må passe fetteren sin. | tq | =
Los platos están sucios. [Hay que|Tengo|Hay de] fregar. | Tallerkenene er skitne. Man må vaske opp. | hq
Vosotros [tenéis que|tienen que|tenemos que]@tener recoger la mesa. | Dere må rydde av bordet. (til venner i Spania) | tq
¿Quién [tiene que|tienen que|tienes que]@tener pasear al perro hoy? | Hvem må gå tur med hunden i dag? | <¿Quién?> tar verbet i tredje person entall, slik som <él> og <ella>. | ¿Quién tiene que {pasear/sacar} al perro hoy? ; ¿Quién tiene que sacar a pasear al perro hoy? ; Hoy, ¿quién tiene que pasear al perro?
No tienes que [cocinar|cocinas|cocina]. Hay pizza. | Du trenger ikke lage mat. Det er pizza. | <No tienes que> betyr ofte «du trenger ikke». Verbet står i infinitiv.
Antes de salir, [hay que|hay|tener que] cerrar las ventanas. | Før man går, må man lukke vinduene. | hq | Hay que cerrar las ventanas antes de salir
Mi hermano nunca [friega|frega|fregar]@fregar los platos. | Broren min vasker aldri opp. | <Fregar> skifter vokal: <friego, friegas, friega>, men <fregamos>. | Mi hermano nunca lava los platos ; Mi hermano no {friega/lava} nunca los platos
Los martes [me toca a mí|me toco a mí|me toca a yo] sacar la basura. | På tirsdager er det min tur til å gå ut med søppelet. | <Me toca a mí> er en fast måte å si «det er min tur» på.
Si quieres salir, primero [tienes que|hay|tienes]@tener terminar los deberes. | Hvis du vil ut, må du først gjøre ferdig leksene. | tq`, RH, "Hvem er det som må? Eller gjelder det alle?");
const HJ_S = samtaler(`Moren til Lucía kommer inn på rommet. :: Madre: ¡Qué desorden! / Lucía: … || Vale, ahora lo ordeno. | Vale, ahora desayuno. | Sí, es muy limpio. || <Desorden> er rot. <Lo ordeno> = jeg rydder det.
Hvem skal vaske opp? :: Padre: ¿Quién friega los platos hoy? / Hugo: … || Hoy le toca a Lucía. | Los platos son blancos. | Friego los domingos por la noche. || <Le toca a Lucía> betyr at det er hennes tur.
Mateo vil ut. :: Mateo: Mamá, ¿puedo salir? / Mamá: … || Sí, pero primero tienes que sacar la basura. | Sí, pero primero tienes que salir otra vez. | No, porque la basura está vacía. || <Primero tienes que …> = først må du …
Hugo klager. :: Hugo: ¡No es justo! Siempre pongo la mesa yo. / Madre: … || Mañana la pone tu hermana. | Mañana es la mesa grande. | Entonces siempre pones la mesa. || Han synes det er urettferdig. Løsningen er at søsteren gjør det i morgen. <La> viser til <la mesa>.
Bestemor Carmen trenger hjelp. :: Abuela Carmen: ¿Me ayudas con las bolsas? / Mateo: … || Claro, abuela. Ya voy. | No, gracias. No tengo hambre. | Sí, tengo dos bolsas nuevas. || <¿Me ayudas?> er et spørsmål om hjelp. <Ya voy> = jeg kommer.
Jonas spør Camila. :: Jonas: ¿Qué haces en casa para ayudar? / Camila: … || Cuido a mi primo y hago la compra. | Tengo una casa con dos baños. | No hago nada los lunes en el instituto. || Spørsmålet er hva hun gjør for å hjelpe til hjemme.
Thiago og Amina snakker om ukepenger. :: Amina: ¿Recibes paga por ayudar en casa? / Thiago: … || No, en mi casa ayudar es normal. | Sí, en mi casa pago la cena. | No, la casa es muy cara. || <Paga> er lommepenger. Han sier at det å hjelpe til er vanlig, og ikke noe man får penger for.
Lucía og Hugo deler på jobben. :: Lucía: Yo limpio el baño. ¿Y tú? / Hugo: … || Yo paso la aspiradora en el salón. | Yo también tengo un baño muy grande. | Tú pasas la aspiradora todos los días. || <¿Y tú?> spør hva han skal gjøre.`);
const HJPAR = parbank(`sacar = la basura
hacer = la cama
poner = la lavadora
fregar = los platos
pasear = al perro
pasar = la aspiradora
regar = las plantas
barrer = el suelo`);
const HJTQ = L(`sacar la basura = gå ut med søppelet = tirar la basura ; botar la basura
hacer la cama = re opp senga = tender la cama ; arreglar la cama
poner la mesa = dekke bordet
cocinar = lage mat = hacer la comida ; preparar la comida ; hacer comida
limpiar el baño = vaske badet = lavar el baño ; fregar el baño
estudiar = lese lekser = hacer los deberes ; hacer la tarea ; hacer deberes
comprar pan = kjøpe brød
ayudar en casa = hjelpe til hjemme
salir temprano = gå tidlig = salir pronto ; irse temprano ; irse pronto`).map(x => { const [v, nb, a = ""] = x.split(" = "); return [v, nb, a.split(" ; ").filter(Boolean)]; }), HJP = [[0, "Jeg", "(Yo) "], [2, "Lucía", "Lucía "], [2, "Mateo", "Mateo "], [3, "Vi", "(Nosotros/Nosotras) "], [5, "Camila og Andrés", "Camila y Andrés "], [2, "Broren min", "Mi hermano "], [5, "Vennene mine", "Mis {amigos/amigas} "]];
const hjTq = (r, n) => { const [v, nb, a] = r.av(HJTQ), [p, hvem, es] = r.av(HJP), t = F.es.verb("tener", p), refl = x => x.replace(/^irse/, "ir" + F.es.REFL[p]), godt = [v, ...a].flatMap(x => utvid(`${es}${t} que ${refl(x)}.`)); return n < 3 ? V(`Hvordan sier du «${hvem} må ${nb}» på spansk?`, godt[0], [utvid(`${es}${t} ${v}.`)[0], `Hay ${v}.`, utvid(`${es}${F.es.verb("tener", p === 0 ? 2 : 0)} que ${v}.`)[0]], [{ t: `<${godt[0]}>` }, { t: RH.tq }], { ...ES, hint: "Finn riktig form av <tener>. Så kommer <que>." }) : TE(`Skriv på spansk: «${hvem} må ${nb}.»`, godt, [{ t: `<${godt[0]}>` }, { t: RH.tq }], { hint: `Bruk <tener que>. Resten er <${v}>.` }); };
glosetema({ id: "es9-hjelpe", kap: "Hverdagen", navn: "Hjelpe til hjemme", ikon: "🧹", om: "Husarbeid, og hva man må: tener que og hay que.",
  forklar: () => [
    { t: "**Å måtte** heter <tener que> + infinitiv. Bare <tener> bøyes: <tengo que limpiar> = jeg må vaske.", f: F.tabell([["Hvem", "Å måtte"], ...[0, 1, 2, 3, 4, 5].map(i => [F.es.HVEM[i], e(`<${F.es.verb("tener", i)} que> …`)])]) },
    { t: "Gjelder det alle, sier vi <hay que> + infinitiv: **man må**. <Hay que> er likt uansett hvem som hører på.", f: tab([["Spansk", "Norsk"], ["<Tengo que limpiar.>", "Jeg må vaske."], ["<Hay que limpiar.>", "Man må vaske. Det må vaskes."]]) },
    { t: "Mye husarbeid er faste par av verb og ting. Lær dem samlet.", f: tab([["Spansk", "Norsk"], ["<hacer la cama>", "re opp senga"], ["<poner la mesa>", "dekke bordet"], ["<fregar los platos>", "vaske opp"], ["<sacar la basura>", "gå ut med søppelet"], ["<hacer la compra>", "handle mat"]]) },
    { t: "Hvem sin tur er det? <Me toca a mí> = det er min tur. <Te toca a ti> = det er din tur.", f: prat([["Hugo", "¿Quién friega los platos?"], ["Lucía", "Te toca a ti."], ["Hugo", "¡No es justo!"]]) }
  ] }, HJ_G, [
    [B.betyr(HJ), B.fyll(HJ), PA(HJPAR, "Hva hører sammen?", 4, true), hjTq, B.lytt(HJ)], [hjTq, B.fyll(HJ), replikk(HJ_S), PA(HJPAR, "Hva hører sammen?", 5, true), B.velg(HJ), B.finn(HJ)],
    [hjTq, B.hull(HJ), replikk(HJ_S), B.bygg(HJ), B.fyll(HJ)], [hjTq, B.hull(HJ), B.rett(HJ), replikk(HJ_S), B.fylle(HJ)], [hjTq, B.skriv(HJ), B.rett(HJ), B.diktat(HJ), B.bygg(HJ)]]);

/* ============================== UTE I BYEN ============================== */
const BY_G = G(`la ciudad | by | Sevilla es una [ciudad] muy antigua. | Sevilla er en veldig gammel by.
el pueblo | landsby = lite tettsted | Mis abuelos viven en un [pueblo] pequeño. | Besteforeldrene mine bor i en liten landsby.
el barrio | bydel = nabolag | Mi [barrio] es tranquilo. | Nabolaget mitt er rolig.
la calle | gate | La [calle] es muy larga. | Gata er veldig lang.
la plaza | torg = plass | Hay música en la [plaza]. | Det er musikk på torget.
el edificio | bygning | Este [edificio] tiene diez pisos. | Denne bygningen har ti etasjer.
la estación | stasjon | El tren sale de la [estación] a las nueve. | Toget går fra stasjonen klokka ni.
la parada de autobús | busstopp | Lucía espera en la [parada de autobús]. | Lucía venter på busstoppet.
la iglesia | kirke | La [iglesia] tiene una torre alta. | Kirka har et høyt tårn.
la farmacia | apotek | Compro las pastillas en la [farmacia]. | Jeg kjøper pillene på apoteket.
el supermercado | supermarked = matbutikk | El [supermercado] cierra a las diez. | Matbutikken stenger klokka ti.
la tienda | butikk | Mi tía trabaja en una [tienda] de ropa. | Tanta mi jobber i en klesbutikk.
el mercado | marked | La fruta del [mercado] es muy buena. | Frukten på markedet er veldig god.
la panadería | bakeri | Compramos el pan en la [panadería]. | Vi kjøper brødet på bakeriet.
la librería | bokhandel | En la [librería] venden libros y cómics. | I bokhandelen selger de bøker og tegneserier.
la biblioteca | bibliotek | La [biblioteca] abre a las nueve. | Biblioteket åpner klokka ni.
el museo | museum | El [museo] está cerrado los lunes. | Museet er stengt på mandager.
el parque | park | Hugo juega al fútbol en el [parque]. | Hugo spiller fotball i parken.
el hospital | sykehus | Mi madre es enfermera en un [hospital]. | Moren min er sykepleier på et sykehus.
el banco | bank = benk | El [banco] está al lado de Correos. | Banken er ved siden av postkontoret.
el cine | kino | Los sábados voy al [cine]. | På lørdager går jeg på kino.
la cafetería | kafé | Tomamos un zumo en la [cafetería]. | Vi drikker juice på kafeen.
el ayuntamiento = la municipalidad | rådhus | El [ayuntamiento] está en la plaza mayor. | Rådhuset ligger på hovedtorget.
la piscina = la alberca = la pileta | svømmebasseng = svømmehall | En verano vamos a la [piscina]. | Om sommeren drar vi i svømmebassenget.
el polideportivo | idrettshall = idrettsanlegg | Entreno en el [polideportivo]. | Jeg trener i idrettshallen.
el puente | bro | El [puente] cruza el río. | Broa går over elva.
el río | elv | El [río] pasa por el centro. | Elva går gjennom sentrum.
el centro comercial | kjøpesenter | El [centro comercial] tiene ochenta tiendas. | Kjøpesenteret har åtti butikker.
el semáforo | trafikklys | El [semáforo] está en rojo. | Trafikklyset er rødt.
el centro | sentrum | Vivo lejos del [centro]. | Jeg bor langt fra sentrum.
abierto | åpen | La farmacia está [abierta]. | Apoteket er åpent.
cerrado | stengt = lukket | El museo está [cerrado]. | Museet er stengt.
tranquilo | rolig | Es un barrio [tranquilo]. | Det er et rolig nabolag.
ruidoso | bråkete | La calle es muy [ruidosa]. | Gata er veldig bråkete.
antiguo | gammel (om bygninger og ting) | El puente es [antiguo]. | Broa er gammel.
cerca de | i nærheten av | Vivo [cerca del] parque. | Jeg bor i nærheten av parken.
lejos de | langt fra | El hospital está [lejos de] mi casa. | Sykehuset er langt fra huset mitt.`);
const BY = bank(`Voy [al|a el|a la] cine. | Jeg går på kino. | al | =
Mañana [vamos|vas|van]@ir a la piscina. | I morgen drar vi i svømmehallen. | ir | (Nosotros) vamos a la {piscina/alberca/pileta} mañana ; Mañana vamos a la {alberca/pileta}
La biblioteca está cerca [del|de el|de la] parque. | Biblioteket er i nærheten av parken. | del | =
¿[Hay|Está|Son] una farmacia por aquí? | Er det et apotek i nærheten her? | hay | ¿Hay {una/alguna} farmacia {cerca/cerca de aquí/aquí cerca}?
¿Dónde [está|hay|es]@estar la estación? | Hvor er stasjonen? | esta | =
En mi barrio [hay|está|tienen] dos supermercados. | I nabolaget mitt er det to matbutikker. | hay | Hay dos supermercados en mi barrio
El museo [está|hay|es]@estar en la plaza mayor. | Museet ligger på hovedtorget. | esta | =
Lucía [va|voy|vas]@ir a la panadería. | Lucía går til bakeriet. | ir | =
La farmacia está [abierta|abierto|abre] hasta las nueve. | Apoteket er åpent til klokka ni. | <Abierta> følger <la farmacia>: hunkjønn entall.
Mi barrio no es [ruidoso|ruidosa|ruidosos]. | Nabolaget mitt er ikke bråkete. | <Barrio> er hankjønn entall, så det heter <ruidoso>. | =
Mis amigos [van|va|vamos]@ir al centro en autobús. | Vennene mine drar til sentrum med buss. | ir | Mis amigos van al centro en {bus/autobús} ; Mis amigos van en {bus/autobús} al centro
Los lunes el museo está [cerrado|cerrada|cierra]. | På mandager er museet stengt. | <Museo> er hankjønn entall, så det heter <cerrado>. | El museo está cerrado los lunes
Vivo [lejos del|lejos de el|lejos al] centro. | Jeg bor langt fra sentrum. | del | =
Compro el pan [en la|a la|la] panadería. | Jeg kjøper brødet på bakeriet. | <En> når noe skjer et sted. <A> når man er på vei dit. | (Yo) compro el pan en la panadería
El tren sale [de la|del|en la] estación central. | Toget går fra sentralstasjonen. | <Salir de> betyr å gå fra et sted. <Estación> er hunkjønn: <de la estación>.
En esta calle no [hay|están|hace] tiendas. | I denne gata er det ingen butikker. | hay | No hay tiendas en esta calle
El banco está [al lado de|al lado del|lado de] la iglesia. | Banken er ved siden av kirka. | <De + la> smelter ikke sammen. Bare <de + el> blir <del>. | =
Vamos [a la|al|en la] biblioteca para estudiar. | Vi går på biblioteket for å lese lekser. | <Biblioteca> er hunkjønn, så det heter <a la>. <Para> + infinitiv betyr «for å».
¿A qué hora [cierra|cerra|cierran]@cerrar el supermercado? | Når stenger matbutikken? | <Cerrar> skifter vokal: <cierro, cierras, cierra>. | ¿Cuándo cierra el supermercado?
La ciudad es ruidosa, [pero|porque|para] me gusta mucho. | Byen er bråkete, men jeg liker den veldig godt. | <Pero> betyr men, <porque> fordi og <para> for å.`, { al: "<A + el> blir alltid <al>.", del: "<De + el> blir alltid <del>.", ir: "<Ir> er helt uregelmessig: <voy, vas, va, vamos, vais, van>.", hay: "<Hay> brukes om noe som finnes, når vi ikke har snakket om det før: <hay una farmacia>.", esta: "Når vi vet hvilket sted det er, og spør eller sier hvor det ligger, brukes <estar>." }, "Er stedet hankjønn eller hunkjønn? Hvem gjør noe?");
const BYPAR = parbank(`la farmacia = Compro pastillas.
la panadería = Compro pan.
la biblioteca = Leo y saco libros.
el cine = Veo una película.
la estación = Espero el tren.
la piscina = Nado una hora.
el museo = Miro cuadros antiguos.
el banco = Saco dinero.
el supermercado = Hago la compra de la semana.
el hospital = Visito a mi abuelo enfermo.
el polideportivo = Juego un partido de baloncesto.
la librería = Compro una novela.`);
const BYIKKE = { "la panadería": /supermer/, "la librería": /supermer/, "la piscina": /polidep/, "el polideportivo": /piscina/, "el hospital": /farmacia/, "la farmacia": /hospital|supermer/ };   // steder som også kunne passet
const byHvor = (r, n) => { const l = vindu(BYPAR, n, 8), [o, d] = r.av(l), sted = F.es.artikkel(o) === "m" ? "en el " + o.slice(3) : "en " + o; return n < 4 || /librer|museo|polid|hospital/.test(o) ? V(`Hvor er jeg? <${d}>`, stor(sted) + ".", andre(r, l.map(x => x[0]).filter(x => !(BYIKKE[o] && BYIKKE[o].test(x))), o).map(x => "En " + x + "."), `<${d}> gjør man vanligvis <${sted}>.`, { ...ES, hint: "Finn verbet først: hva gjør jeg der?" }) : TE(`Hvor er jeg? <${d}> Svar med <en> + stedet.`, [sted, o, ...(/piscina/.test(o) ? ["en la alberca", "en la pileta", "en el polideportivo"] : /farmac/.test(o) ? ["en el supermercado"] : /cine/.test(o) ? ["en casa"] : /panad/.test(o) ? ["en la tienda", "en el supermercado"] : [])], `<${d}> gjør man vanligvis <${sted}>.`, { hint: `Stedet begynner på «${o.split(" ")[1][0]}».` }); };
const BY_S = samtaler(`Du stopper en dame på gata. :: Du: Perdone, ¿hay un banco por aquí? / Señora: … || Sí, hay uno en la plaza. | Sí, el banco es muy grande. | No, son las cinco y media. || Hun svarer på om det finnes en bank i nærheten. <Uno> viser til <un banco>.
Jonas er ny i byen. :: Jonas: ¿Está lejos la piscina? / Lucía: … || No, está a diez minutos a pie. | No, está cerrada los lunes. | Sí, es muy bonita y grande. || <¿Está lejos?> spør om avstanden. <A diez minutos a pie> = ti minutter å gå.
Camila og Andrés planlegger ettermiddagen. :: Camila: ¿Adónde vamos? / Andrés: … || Vamos al centro comercial. | Estamos en el centro comercial. | Somos del centro. || <¿Adónde?> spør hvor man skal. Da brukes <ir a>.
Mateo snakker om nabolaget. :: Amina: ¿Cómo es tu barrio? / Mateo: … || Es tranquilo y hay un parque enorme. | Está al lado de la estación de metro. | Vivo con mi madre y mi abuela. || <¿Cómo es?> ber om en beskrivelse, ikke om hvor det er.
Thiago vil kjøpe bok. :: Thiago: ¿A qué hora abre la librería? / Señor: … || A las diez, pero hoy está cerrada. | Hay diez, pero son muy pequeñas. | En la calle Mayor, número diez. || <¿A qué hora?> spør om et klokkeslett.
Lucía og Hugo er på vei ut. :: Hugo: Voy a la biblioteca. ¿Vienes? / Lucía: … || No puedo, tengo entrenamiento. | No hay, tengo una biblioteca. | Sí, la biblioteca viene mañana. || <¿Vienes?> betyr «Kommer du?» <No puedo> = jeg kan ikke.
En turist spør Lucía. :: Turista: ¿Qué hay para ver en Sevilla? / Lucía: … || La catedral, la Giralda y muchas cosas más. | La catedral está cerca de la Giralda, a la derecha. | Vemos la tele por la noche en casa. || <¿Qué hay para ver?> spør hva som finnes å se.`);
glosetema({ id: "es9-by", kap: "Ute i byen", navn: "Byen", ikon: "🏙️", om: "Steder i byen, og hvor du skal.",
  forklar: () => [
    { t: "Stedene i byen. Trykk på dem og les.", f: F.bilde("es-ciudad", { utforsk: true }) },
    { t: "**Å dra et sted** heter <ir a>. Verbet er helt uregelmessig, så det må pugges.", f: skj("ir") },
    { t: "To sammentrekninger er alltid med: <a + el> blir <al>, og <de + el> blir <del>. Med <la> skjer ingenting.", f: tab([["Spansk", "Norsk"], ["<Voy al cine.>", "Jeg går på kino."], ["<Voy a la piscina.>", "Jeg går i svømmehallen."], ["<cerca del parque>", "i nærheten av parken"], ["<cerca de la plaza>", "i nærheten av torget"]]) },
    { t: "**Er** du et sted, brukes <en>: <Estoy en el cine>. Er du **på vei**, brukes <a>: <Voy al cine>.", f: prat([["Lucía", "¿Adónde vas?"], ["Hugo", "Voy al cine."], ["Lucía", "¿Dónde estás?"], ["Hugo", "Estoy en el cine."]]) },
    { t: "Pass på to falske venner: <la librería> er en **bokhandel**, og biblioteket heter <la biblioteca>. <El banco> er både en bank og en benk." }
  ] }, BY_G, [
    [TR("es-ciudad"), PA(BYPAR, "Hvor gjør man dette?", 4, true), B.betyr(BY), byHvor, B.fyll(BY)], [SPOR("es-ciudad"), byHvor, B.fyll(BY), replikk(BY_S), B.lytt(BY), PA(BYPAR, "Hvor gjør man dette?", 5, true)],
    [SPOR("es-ciudad"), B.hull(BY), replikk(BY_S), byHvor, B.fyll(BY), B.finn(BY)], [B.hull(BY), B.rett(BY), byHvor, B.bygg(BY), B.fylle(BY), replikk(BY_S)], [B.skriv(BY), B.rett(BY), B.hull(BY), B.diktat(BY), B.bygg(BY)]]);

/* ---------- Veien ---------- */
const ORDTALL = ["primera", "segunda", "tercera"], ORDNB = ["første", "andre", "tredje"], SIDE = { d: ["derecha", "høyre"], i: ["izquierda", "venstre"] };
// Et lite gatekart: hovedgata går oppover, med tre tverrgater. Et mål er [tverrgate 0–2, retning d/i, siden av gata d/i]
const vPlass = ([g, s, k]) => { const y = [222, 146, 70][g], opp = (s === "d") === (k === "i"); return [s === "d" ? (opp ? 278 : 222) : (opp ? 42 : 98), opp ? y - 27 : y + 27]; };
const veikart = maal => F.svg(320, 300, `<rect x="0" y="0" width="320" height="300" rx="14" fill="var(--felt)" stroke="var(--kant)"/>${[222, 146, 70].map(y => `<rect x="0" y="${y - 11}" width="320" height="22" fill="var(--kort)"/>`).join("")}<rect x="147" y="0" width="26" height="300" fill="var(--kort)"/><path d="M160 12V280" stroke="var(--svak)" stroke-width="1.6" stroke-dasharray="7 7"/>${[222, 146, 70].map(y => `<path d="M6 ${y}H314" stroke="var(--svak)" stroke-width="1.4" stroke-dasharray="6 7"/>`).join("")}<circle cx="160" cy="284" r="9" fill="${FARGE.rod}"/><path d="M160 270v-20m-7 8 7-9 7 9" fill="none" stroke="${FARGE.rod}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${maal.map(([m, t]) => { const [x, y] = vPlass(m); return `<rect x="${x - 21}" y="${y - 13}" width="42" height="26" rx="5" fill="${FARGE.bla}"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="800" text-anchor="middle" fill="#fff">${t}</text>`; }).join("")}`, { alt: "Et gatekart. Du står nederst i hovedgata og ser oppover. Tre tverrgater går til høyre og venstre, og noen bygninger er merket med bokstaver", maks: 380 });
const ALLEMAAL = [0, 1, 2].flatMap(g => ["d", "i"].flatMap(s => ["d", "i"].map(k => [g, s, k])));
const rute = ([g, s, k], hva, v = 0) => `${["Sigue todo recto y toma", "Toma", "Sigue recto y gira en"][v]} la ${ORDTALL[g]} calle a la ${SIDE[s][0]}. ${hva} está a la ${SIDE[k][0]}.`, ruteNb = ([g, s, k]) => `Ta ${ORDNB[g]} gate til ${SIDE[s][1]}. Stedet ligger på ${SIDE[k][1]} side av gata.`;
const HVA = ["El museo", "La farmacia", "El hotel", "La panadería", "El cine", "La biblioteca", "El banco", "La cafetería"];
const veiFinn = (r, n) => { const m = r.trekk(ALLEMAAL, n < 3 ? 4 : 6), b = "ABCDEF".split(""), i = r.hel(0, m.length - 1), hva = r.av(HVA), t = rute(m[i], hva, r.hel(0, 1)), h = n > 2 && r.sjanse(.6), valg = b.slice(0, m.length); return { type: "valg", sp: `Du står ved den røde prikken og ser oppover. ${h ? "Hør beskrivelsen." : `<${t}>`} Hvilken bygning er det?`, ...(h ? hor(t) : {}), fig: veikart(m.map((x, j) => [x, b[j]])), valg, svar: valg[i], losning: `<${t}> ${ruteNb(m[i])} Det er ${valg[i]}.`, hint: "Tell gatene fra der du står. Når du har svingt, må du snu deg i hodet før du finner høyre og venstre side." }; };
const veiSi = (r, n) => { const m = r.av(ALLEMAAL), hva = r.av(HVA), [g, s, k] = m, om = x => x === "d" ? "i" : "d", feil = [[g, om(s), k], [(g + 1) % 3, s, k], [g, s, om(k)]]; return V(`Du står ved den røde prikken og ser oppover. Hvilken beskrivelse fører til A?`, rute(m, hva, 1), feil.map(x => rute(x, hva, 1)), `${ruteNb(m)} <${rute(m, hva, 1)}>`, { ...ES, fig: veikart([[m, "A"]]), hint: "Hvilken gate er det, og til hvilken side går den? Så må du finne siden av gata." }); };
const veiSkriv = (r, n) => { const m = r.av(ALLEMAAL), [g, s, k] = m, hva = r.av(HVA); return { type: "fyll", ...ES, sp: "Du står ved den røde prikken og ser oppover. Skriv det som mangler, så noen finner fram til A.", fig: veikart([[m, "A"]]), tekst: `Toma la [${ORDTALL[g]}] calle a la [${SIDE[s][0]}]. ${hva} está a la [${SIDE[k][0]}].`, losning: `${ruteNb(m)} <${rute(m, hva, 1)}>`, hint: "Du trenger ordene for første, andre eller tredje, og for høyre og venstre." }; };
const VEI = bank(`[Gira|Giras a|Girar]@girar a la derecha. | Sving til høyre. (til en venn) | imp | {Dobla/Tuerce} a la derecha
[Sigue|Seguir|Siguen]@seguir todo recto. | Gå rett fram. (til en venn) | imp | Ve todo recto ; Sigue {derecho/recto}
Toma la primera calle a la [izquierda|izquierdo|derecha]. | Ta første gate til venstre. | <La izquierda> er venstre, og <la derecha> er høyre. Begge er hunkjønn her.
¿[Dónde|Cuándo|Quién] está la estación, por favor? | Hvor er stasjonen? (høflig) | Spørreordet for sted er <¿dónde?>.
La farmacia está [enfrente de la|enfrente del|enfrente la] iglesia. | Apoteket ligger rett overfor kirka. | <Enfrente de> = rett overfor. <Iglesia> er hunkjønn: <de la>. | La farmacia está {enfrente/en frente} de la iglesia ; La farmacia está frente a la iglesia
[Cruza|Cruce a|Cruzar]@cruzar la plaza. | Gå over torget. (til en venn) | imp | Atraviesa la plaza
El museo está [al final de|al final del|final de] la calle. | Museet ligger i enden av gata. | <Al final de la calle> = i enden av gata. <Calle> er hunkjønn. | =
¿Está [lejos|largo|lejano] de aquí? | Er det langt herfra? | <Lejos> brukes om avstand til et sted. <Largo> betyr lang, om for eksempel en gate. | ¿Queda lejos de aquí?
No, está muy [cerca|cerco|cerca de]. | Nei, det er like i nærheten. | <Cerca> står alene her, for det kommer ikke noe sted etterpå. <Cerca de> må ha et sted etter seg. | No, está {cerca/aquí cerca/aquí al lado/muy cerca de aquí}
Perdone, ¿cómo se va [al|a el|en el] museo? | Unnskyld, hvordan kommer man til museet? | <A + el> blir <al>. <¿Cómo se va a …?> er den vanligste måten å spørre om veien på. | {Perdone/Disculpe}, ¿para ir al museo? ; {Perdone/Perdona/Disculpe}, ¿cómo {se va/se llega/llego/puedo ir/puedo llegar} al museo?
Sigue recto [hasta|desde|sobre] el semáforo. | Gå rett fram til trafikklyset. | <Hasta> betyr til, altså helt fram til. <Desde> betyr fra. | Sigue todo recto hasta el semáforo ; Ve recto hasta el semáforo
La parada está [en la esquina|en el rincón|al esquina]. | Busstoppet er på hjørnet. | Et gatehjørne er <la esquina>. <El rincón> er et hjørne inne i et rom.
Hay un cajero [entre|entre de|en] el banco y la farmacia. | Det er en minibank mellom banken og apoteket. | <Entre … y …> betyr mellom … og …
[Siga|Sigue a|Seguir]@seguir todo recto, señor. | Gå rett fram. (til en voksen du ikke kjenner) | usted
[Gire|Girar|Giro]@girar a la izquierda en el semáforo, señora. | Sving til venstre ved trafikklyset. (til en voksen du ikke kjenner) | usted
[Tome|Tomar|Tomo]@tomar la segunda calle a la derecha, señor. | Ta andre gate til høyre. (til en voksen du ikke kjenner) | usted
Después del puente, [gira|girar|giro]@girar a la izquierda. | Etter broa svinger du til venstre. (til en venn) | imp | {Gira/Dobla/Tuerce} a la izquierda después del puente ; Después del puente {gira/dobla/tuerce} a la izquierda
El instituto está a cinco minutos [a pie|en pie|de pie]. | Skolen er fem minutters gange unna. | <A pie> betyr til fots. <De pie> betyr stående.
¿Me [puede|poder|puedo] ayudar, por favor? Estoy perdida. | Kan De hjelpe meg? Jeg har gått meg bort. | <Usted> tar verbet i tredje person: <puede>. <Estoy perdido> eller <perdida> = jeg har gått meg bort.`, { imp: "Når man gir beskjed til en venn (<tú>), ser verbet ut som formen for <él> og <ella>: <gira, sigue, toma, cruza>. Lær dem som faste uttrykk nå.", usted: "Til en voksen du ikke kjenner, kan du bruke <usted>. Da heter det <gire, siga, tome, cruce>." }, "Se om beskjeden er til en venn eller til en voksen, og hvor man skal.");
const VEI_S = samtaler(`Du har gått deg bort i Madrid. :: Du: Perdone, ¿cómo se va a la estación? / Señor: … || Siga todo recto y gire a la derecha. | La estación es muy antigua y bonita. | El tren sale a las diez y cuarto. || Du spør om veien, så svaret må si hvordan du går.
En gutt spør deg. :: Chico: ¿Hay una parada de autobús por aquí? / Du: … || Sí, en la esquina, al lado del banco. | Sí, el autobús es rojo y blanco. | No, tengo una bicicleta nueva. || <Por aquí> = her i nærheten. Svaret sier hvor den er.
Damen snakker altfor fort. :: Señora: Siga recto, cruce la plaza y tome la segunda a la izquierda. / Du: … || ¿Puede repetir más despacio, por favor? | ¿Puede comer más despacio, por favor? | Sí, la plaza es la segunda y muy bonita. || <¿Puede repetir más despacio?> = Kan De gjenta litt saktere? Den setningen er gull verdt.
Lucía forklarer på telefonen. :: Jonas: Estoy en la plaza. ¿Y ahora? / Lucía: … || Ahora toma la calle al lado de la iglesia. | Ahora son las seis menos cuarto. | Ahora la plaza está en el centro. || Han vil vite hvor han skal gå videre.
Du har fått hjelp. :: Señora: Y el museo está al final de la calle. / Du: … || Muchas gracias. ¡Hasta luego! | De nada. ¡Hasta luego! | Mucho gusto. ¡Buen provecho! || Du takker for hjelpen. <De nada> er det hun svarer etterpå.
Turisten er sliten. :: Turista: ¿Está muy lejos el castillo? / Chica: … || A pie, sí. Es mejor ir en metro. | A pie, no. Está a tres horas. | Sí, está aquí al lado. || Er det langt å gå, er det bedre å ta metroen. Svarene <a tres horas> og <aquí al lado> passer ikke med resten.
Mateo leter etter kaféen. :: Mateo: Ya estoy en la calle, pero no veo la cafetería. / Camila: … || Está enfrente de la farmacia verde. | Tomo un chocolate con churros. | La cafetería ve la calle también. || Han trenger noe å kjenne igjen stedet på.`);
const VEIPAR = parbank(`todo recto = rett fram
a la derecha = til høyre
a la izquierda = til venstre
en la esquina = på hjørnet
al final de la calle = i enden av gata
enfrente de = rett overfor
al lado de = ved siden av
cerca = i nærheten
lejos = langt unna
hasta el puente = fram til broa
Gira = Sving
Cruza la calle = Gå over gata
la primera calle = første gate
la segunda calle = andre gate
Estoy perdido = Jeg har gått meg bort
¿Me puede ayudar? = Kan De hjelpe meg?`);
ferd({ id: "es9-vei", kap: "Ute i byen", navn: "Finne veien", ikon: "🧭", om: "Spør om veien, og forstå svaret.", rask: (r, n) => { const l = vindu(VEIPAR, n, 10), x = r.av(l); return n > 2 && r.sjanse(.5) ? { q: x[1], svar: x[0], feil: andre(r, l.map(y => y[0]), x[0]) } : { q: `<${x[0]}>`, svar: x[1], feil: andre(r, l.map(y => y[1]), x[1]) }; },
  forklar: () => [
    { t: "Slik spør du om veien. <Perdone> er høflig, til en voksen. <Perdona> er til noen på din egen alder.", f: tab([["Spansk", "Norsk"], ["<Perdone, ¿dónde está el museo?>", "Unnskyld, hvor er museet?"], ["<¿Cómo se va al museo?>", "Hvordan kommer man til museet?"], ["<¿Hay una farmacia por aquí?>", "Er det et apotek i nærheten?"], ["<¿Está lejos?>", "Er det langt?"]]) },
    { t: "Dette svarer folk. Formen til venstre brukes til en venn, den i midten til en voksen du ikke kjenner.", f: tab([["Til en venn", "Til en voksen", "Norsk"], ["<Sigue todo recto.>", "<Siga todo recto.>", "Gå rett fram."], ["<Gira a la derecha.>", "<Gire a la derecha.>", "Sving til høyre."], ["<Toma la primera calle.>", "<Tome la primera calle.>", "Ta første gate."], ["<Cruza la plaza.>", "<Cruce la plaza.>", "Gå over torget."]]) },
    { t: "Øv på kartet: <Toma la segunda calle a la derecha. El hotel está a la izquierda.> Tell to gater oppover, sving til høyre, og se på venstre side. Hotellet er A.", f: veikart([[[1, "d", "i"], "A"]]) },
    { t: "Skjønner du ikke svaret? Be om å få høre det igjen, saktere. Det gjør alle som lærer et språk.", f: prat([["Señora", "Siga recto y tome la segunda a la izquierda."], ["Jonas", "Perdone, ¿puede repetir más despacio?"]]) },
    { t: "<Derecha> (høyre) og <derecho> likner. <Derecho> betyr «rett fram», det samme som <recto>, og brukes mye i Latin-Amerika. Hør nøye på den siste bokstaven." }
  ],
  oppgave: grader([[PA(VEIPAR, "Hva betyr uttrykkene?"), veiFinn, B.betyr(VEI), veiFinn, B.fyll(VEI)], [veiFinn, PA(VEIPAR, "Hva betyr uttrykkene?", 5), B.fyll(VEI), veiSi, replikk(VEI_S), B.lytt(VEI)], [veiFinn, veiSi, B.hull(VEI), replikk(VEI_S), veiSkriv, B.velg(VEI)], [veiFinn, veiSkriv, B.rett(VEI), B.hull(VEI), replikk(VEI_S), B.bygg(VEI)], [veiSkriv, B.rett(VEI), B.diktat(VEI), B.skriv(VEI), veiFinn, B.hull(VEI)]]) });

/* ---------- Transport ---------- */
const TRA_G = G(`el coche = el carro = el auto | bil | Mi padre va al trabajo en [coche]. | Faren min kjører bil til jobben.
el autobús = el bus = el camión = el colectivo | buss | El [autobús] llega tarde. | Bussen er forsinket.
la bicicleta = la bici | sykkel | Camila va en [bicicleta] por Bogotá. | Camila sykler rundt i Bogotá.
la moto | motorsykkel | La [moto] hace mucho ruido. | Motorsykkelen bråker mye.
el tren | tog | El [tren] a Madrid sale a las ocho. | Toget til Madrid går klokka åtte.
el avión | fly | El [avión] vuela a México. | Flyet går til Mexico.
el barco | båt | Vamos a Mallorca en [barco]. | Vi drar til Mallorca med båt.
el metro = el subte | T-bane | Mateo va al instituto en [metro]. | Mateo tar T-banen til skolen.
el tranvía | trikk | En Oslo hay [tranvía]. | I Oslo er det trikk.
el taxi | drosje = taxi | Llamo un [taxi] para mi abuela. | Jeg ringer etter en drosje til bestemor.
el patinete eléctrico = el monopatín eléctrico | elsparkesykkel | El [patinete eléctrico] es rápido. | Elsparkesykkelen er rask.
a pie = andando | til fots | Voy [a pie] al instituto. | Jeg går til fots til skolen.
el billete = el boleto = el pasaje | billett (til buss, tog og fly) | Compro un [billete] de tren. | Jeg kjøper en togbillett.
ida y vuelta | tur-retur | Un billete de [ida y vuelta], por favor. | En tur-retur-billett, takk.
el andén | perrong = plattform | El tren sale del [andén] tres. | Toget går fra plattform tre.
la salida | avgang = utgang | La [salida] es a las nueve. | Avgangen er klokka ni.
la llegada | ankomst | La [llegada] es a las doce y diez. | Ankomsten er klokka ti over tolv.
el horario | rutetabell = timeplan | El [horario] está en la pared. | Rutetabellen henger på veggen.
el aeropuerto | flyplass | El [aeropuerto] está lejos de la ciudad. | Flyplassen er langt fra byen.
el conductor | sjåfør | El [conductor] del autobús es muy simpático. | Bussjåføren er veldig hyggelig.
el pasajero | passasjer | Cada [pasajero] tiene un asiento. | Hver passasjer har et sete.
el asiento | sete | ¿Está libre este [asiento]? | Er dette setet ledig?
la maleta = la valija | koffert | Mi [maleta] es la verde. | Kofferten min er den grønne.
el tráfico | trafikk | Por la mañana hay mucho [tráfico]. | Om morgenen er det mye trafikk.
el atasco = el trancón = el embotellamiento | trafikkork = kø (av biler) | Hay un [atasco] en el centro. | Det er trafikkork i sentrum.
coger = tomar | å ta (buss, tog) | [Cojo] el autobús a las siete y media. | Jeg tar bussen klokka halv åtte.
subir | å gå på (buss, tog) = å gå opp | Los pasajeros [suben] al tren. | Passasjerene går på toget.
bajar | å gå av (buss, tog) = å gå ned | [Bajo] en la próxima parada. | Jeg går av på neste stopp.
conducir = manejar | å kjøre (bil) | Mi madre [conduce] muy bien. | Moren min kjører veldig bra.
esperar | å vente | [Espero] el metro en el andén. | Jeg venter på T-banen på perrongen.
viajar | å reise | Me gusta [viajar] en tren. | Jeg liker å reise med tog.
rápido | rask = fort | El tren es muy [rápido]. | Toget er veldig raskt.
lento | treg = langsom | El autobús es [lento]. | Bussen er treg.
caro | dyr | El avión es muy [caro]. | Flyet er veldig dyrt.
barato | billig | El metro es [barato]. | T-banen er billig.
próximo | neste | La [próxima] parada es la universidad. | Neste stopp er universitetet.`);
const TRA = bank(`Voy al instituto [en|con|por] autobús. | Jeg tar buss til skolen. | en | (Yo) voy {en autobús/en bus} al instituto ; Voy al instituto en bus ; (Yo) {cojo/tomo} el {autobús/bus} al instituto
Mi hermano va [a pie|en pie|con pie]. | Broren min går til fots. | pie | Mi hermano va {a pie/andando/caminando}
Amina [va|voy|van]@ir en metro. | Amina tar T-banen. | ir | Amina {va/viaja} en metro ; Amina {toma/coge} el metro
Vamos a la playa [en el|en|al] coche de mi tío. | Vi drar til stranda i bilen til onkelen min. | Vanligvis heter det <en coche> uten artikkel. Men når vi sier **hvilken** bil det er, må artikkelen være med.
El tren [sale|salgo|salen]@salir a las diez. | Toget går klokka ti. | <Salir> er uregelmessig bare i jeg-formen: <salgo>. Med <el tren> heter det <sale>. | A las diez sale el tren
¿Cuánto [cuesta|cuestan|costa]@costar un billete? | Hvor mye koster en billett? | <Costar> skifter vokal: <cuesta> (én ting), <cuestan> (flere). | ¿Cuánto {cuesta/vale} un {billete/boleto/pasaje}?
Un billete de ida [y|o|a] vuelta a Granada, por favor. | En tur-retur-billett til Granada, takk. | <Ida> er turen dit, og <vuelta> er turen tilbake.
Tengo que [bajar|bajo|baja]@bajar en la próxima parada. | Jeg må gå av på neste stopp. | <Tener que> + infinitiv. | Tengo que {bajar/bajarme} en la {próxima parada/siguiente parada/parada siguiente}
El avión es más rápido, [pero|porque|y] es más caro. | Flyet er raskere, men det er dyrere. | <Pero> betyr «men» og viser en motsetning. | El avión es más rápido pero más caro
Prefiero [ir|voy|va]@ir en tren. | Jeg vil heller reise med tog. | Etter <prefiero> står verbet i infinitiv. | Prefiero {ir/viajar} en tren
Yo [cojo|cogo|coge]@coger el tren de las ocho. | Jeg tar åttetoget. | <Coger> får <j> i jeg-formen, så lyden blir den samme: <cojo>. Mange i Latin-Amerika sier <tomo>. | (Yo) {cojo/tomo/voy en} el tren de las ocho
¿Está [libre|libro|libra] este asiento? | Er dette setet ledig? | <Libre> = ledig, fri. <Libro> er en bok.
La próxima parada [es|está|hay] Plaza de Armas. | Neste stopp er Plaza de Armas. | Vi sier **hva** stoppet er, ikke hvor det er. Da brukes <ser>.
El autobús llega con diez minutos [de|a|en] retraso. | Bussen er ti minutter forsinket. | <Con retraso> = forsinket. <Diez minutos de retraso> = ti minutters forsinkelse.
Mi madre me [lleva|lleve|llevo]@llevar al entrenamiento en coche. | Moren min kjører meg til trening. | <Llevar> betyr å ta med eller kjøre noen et sted. Med <mi madre> heter det <lleva>.
Hay [mucho|mucha|muchos] tráfico en el centro. | Det er mye trafikk i sentrum. | <Tráfico> er hankjønn entall. | En el centro hay mucho tráfico
Jonas y yo [vamos|van|va]@ir al centro en tranvía. | Jonas og jeg tar trikken til sentrum. | <Jonas y yo> er <nosotros>. | Jonas y yo vamos en tranvía al centro ; Jonas y yo {cogemos/tomamos} el tranvía al centro
¿De qué andén [sale|sal|salen]@salir el tren a Córdoba? | Fra hvilken perrong går toget til Córdoba? | Med <el tren> heter det <sale>. | ¿De qué andén sale el tren {de/para/a} Córdoba?
Los billetes son más [baratos|baratas|barato] por internet. | Billettene er billigere på nettet. | Adjektivet følger <los billetes>: hankjønn flertall. | Los {billetes/boletos/pasajes} son más baratos {por/en} internet ; Por internet los billetes son más baratos
Perdemos el tren si no [salimos|sale|salir]@salir ahora. | Vi mister toget hvis vi ikke drar nå. | <Nosotros>-formen av <salir> er <salimos>. <Perder el tren> = miste toget. | Si no salimos ahora(,) perdemos el tren`, { en: "Med et framkomstmiddel brukes <en> uten artikkel: <en autobús, en tren, en bici>.", pie: "Bare <a pie> (til fots) og <a caballo> (til hest) har <a>. Alt annet har <en>.", ir: "<Ir> er uregelmessig: <voy, vas, va, vamos, vais, van>." }, "Se på det lille ordet foran, og på hvem som reiser.");
const TRA_S = samtaler(`Ved billettluka. :: Du: Un billete a Córdoba, por favor. / Señora: … || ¿Solo ida o ida y vuelta? | ¿Solo agua o con hielo? | ¿A la derecha o a la izquierda? || Hun må vite om du skal ha billett tilbake også.
Jonas og Lucía sammenlikner skoleveien. :: Lucía: ¿Cómo vas al instituto? / Jonas: … || En bici, y en invierno en autobús. | Bien, gracias. ¿Y tú? | A las ocho menos cuarto. || <¿Cómo vas?> spør her hvordan han kommer seg dit.
På perrongen. :: Chico: Perdona, ¿a qué hora sale el tren a Cádiz? / Du: … || A las once y diez, del andén dos. | A las once está muy lejos Cádiz. | En tren, porque es más barato. || Han spør når toget går.
Mateo står på T-banen. :: Señor: ¿Bajas en la próxima? / Mateo: … || No, bajo en la siguiente. | No, subo a mi casa. | Sí, el metro es muy largo. || Han vil forbi og spør om du skal av. <La siguiente> = den neste etter det.
Camila forteller om Bogotá. :: Amina: ¿Por qué vas en bici? / Camila: … || Porque siempre hay atascos. | Porque la bici es de mi padre y él va en ella. | Porque voy en bici todos los días. || <¿Por qué?> spør etter grunnen. Køene er grunnen.
Bussen kommer ikke. :: Hugo: El autobús llega con veinte minutos de retraso. / Lucía: … || Entonces vamos andando. | Entonces llega veinte minutos antes. | Entonces compramos veinte billetes. || <Retraso> er forsinkelse. Da kan man like gjerne gå.
Thiago ringer moren. :: Thiago: Mamá, ¿vamos en auto al partido? / Madre: … || No funciona. Mejor en colectivo. | No funciona. El partido es largo. | Sí, porque el auto es azul. || Bilen (<el auto>) virker ikke, så de må ta bussen. <El colectivo> er bussen i Buenos Aires.
På flyplassen. :: Señor: ¿Lleva usted maleta? / Du: … || No, solo esta mochila. | No, llevo diez minutos aquí. | Sí, quiero una maleta azul. || Han spør om du har med koffert.`);
const TRASORT = SO("Por tierra (på land): el tren ; el autobús ; la moto ; el tranvía ; la bicicleta ; el taxi / Por aire (i lufta): el avión ; el helicóptero ; el globo / Por mar (på sjøen): el barco ; el velero ; el ferri", "Hvordan reiser man med dette?", "<Tierra> er jord eller land, <aire> er luft, og <mar> er hav.");
// Avgangstavle: lag en liten tabell og spør om den
const BYER = ["Madrid", "Sevilla", "Córdoba", "Granada", "Valencia", "Bilbao", "Málaga", "Toledo", "Salamanca", "Zaragoza"];
const tavle = (r, n) => { const b = r.trekk(BYER, 4), t0 = r.hel(7, 15); const l = b.map((x, i) => ({ by: x, h: t0 + i, m: r.av([5, 10, 15, 20, 30, 40, 45, 50]), a: r.hel(1, 9), ret: 0 })); [...new Set(l.map(x => x.a))].length < 4 && l.forEach((x, i) => { x.a = i * 2 + 1; }); const d = r.hel(0, 3); l[d].ret = r.av([10, 15, 20, 25]); const kl = x => `${x.h}:${String(x.m).padStart(2, "0")}`, fig = F.tabell([["Destino", "Salida", "Andén", "Nota"], ...l.map(x => [x.by, kl(x), String(x.a), x.ret ? `${x.ret} min de retraso` : ""])]), x = l[(d + 1 + r.hel(0, 2)) % 4], q = r.hel(0, n < 3 ? 1 : 3);
  if (q === 0) return V(`<¿De qué andén sale el tren a ${x.by}?>`, `Del andén ${x.a}.`, l.filter(y => y !== x).map(y => `Del andén ${y.a}.`), `<Andén> er perrong. Finn ${x.by} i tabellen: ${x.a}.`, { ...ES, fig, hint: "Finn byen først, og så riktig kolonne." });
  if (q === 1) return V(`<¿A qué hora sale el tren a ${x.by}?>`, `A las ${kl(x)}.`, l.filter(y => y !== x).map(y => `A las ${kl(y)}.`), `<Salida> er avgang. Toget til ${x.by} går ${kl(x)}.`, { ...ES, fig, hint: "Finn byen først, og så riktig kolonne." });
  if (q === 2) return V("<¿Qué tren no es puntual hoy?>", `El tren a ${l[d].by}.`, l.filter((y, i) => i !== d).map(y => `El tren a ${y.by}.`), `<Retraso> er forsinkelse. Toget til ${l[d].by} er ${l[d].ret} minutter forsinket.`, { ...ES, fig, hint: "Se i den siste kolonnen." });
  const s = l[d], tid = s.h * 60 + s.m + s.ret; return { type: "tekst", sp: `Når går egentlig toget til ${s.by} i dag? Svar med klokkeslett, for eksempel 9:05.`, fig, haand: false, svar: [`${Math.floor(tid / 60)}:${String(tid % 60).padStart(2, "0")}`, ...(tid < 600 ? [`0${Math.floor(tid / 60)}:${String(tid % 60).padStart(2, "0")}`] : []), `${Math.floor(tid / 60)}.${String(tid % 60).padStart(2, "0")}`], losning: `Avgangen er ${kl(s)}, og toget er ${s.ret} minutter forsinket (<retraso>). Da blir det ${Math.floor(tid / 60)}:${String(tid % 60).padStart(2, "0")}.`, hint: "<Retraso> betyr forsinkelse. Legg den til avgangstiden." }; };
glosetema({ id: "es9-transport", kap: "Ute i byen", navn: "Buss, tog og sykkel", ikon: "🚆", om: "Kom deg fram, og kjøp billett.",
  forklar: () => [
    { t: "Trafikken, sett fra fortauet. Trykk og les.", f: F.bilde("es-calle", { utforsk: true }) },
    { t: "Med noe som kjører, flyr eller flyter, brukes <en> uten artikkel. Går du, heter det <a pie>.", f: tab([["Spansk", "Norsk"], ["<Voy en tren.>", "Jeg tar toget."], ["<Voy en bici.>", "Jeg sykler."], ["<Voy a pie.>", "Jeg går."]]) },
    { t: "Billettluka på fire replikker.", f: prat([["Amina", "Un billete a Granada, por favor."], ["Señor", "¿Solo ida o ida y vuelta?"], ["Amina", "Ida y vuelta. ¿De qué andén sale?"], ["Señor", "Del andén cinco."]]) },
    { t: "Ordene skifter med landet. I Spania heter det <coger el autobús>. I Mexico, Argentina og flere andre land er <coger> et grovt ord, så der sier man <tomar>. <Tomar> virker overalt.", f: tab([["Norsk", "Spania", "Andre steder"], ["bil", "<el coche>", "<el carro, el auto>"], ["buss", "<el autobús>", "<el camión> (Mexico), <el colectivo> (Argentina)"], ["billett", "<el billete>", "<el boleto, el pasaje>"], ["å kjøre", "<conducir>", "<manejar>"]]) },
    { t: "Tre verb til reisen: <subir> (gå på), <bajar> (gå av) og <esperar> (vente). På norsk venter vi **på** bussen. På spansk venter man bare: <Espero el autobús>." }
  ] }, TRA_G, [
    [TR("es-calle"), TRASORT, tavle, B.betyr(TRA), B.fyll(TRA)], [SPOR("es-calle"), tavle, B.fyll(TRA), replikk(TRA_S), TRASORT, B.lytt(TRA)], [SPOR("es-calle"), tavle, B.hull(TRA), replikk(TRA_S), B.fyll(TRA), B.finn(TRA)],
    [tavle, B.hull(TRA), B.rett(TRA), replikk(TRA_S), B.bygg(TRA), B.fylle(TRA)], [tavle, B.skriv(TRA), B.rett(TRA), B.diktat(TRA), B.hull(TRA)]]);

/* ---------- Klær ---------- */
const KL_G = G(`la ropa | klær | La [ropa] está en el armario. | Klærne er i skapet.
la camiseta = la playera = la remera | T-skjorte | Llevo una [camiseta] blanca. | Jeg har på meg en hvit T-skjorte.
los pantalones = el pantalón | bukse | Estos [pantalones] son muy largos. | Denne buksa er veldig lang.
los vaqueros = los jeans = los tejanos | olabukse = jeans | Mis [vaqueros] están sucios. | Olabuksa mi er skitten.
la falda = la pollera | skjørt | La [falda] de Lucía es roja. | Skjørtet til Lucía er rødt.
el vestido | kjole | Es un [vestido] muy elegante. | Det er en veldig elegant kjole.
los zapatos | sko | Me quito los [zapatos] en casa. | Jeg tar av meg skoene hjemme.
las zapatillas = las zapatillas de deporte = los tenis | joggesko | Necesito unas [zapatillas] para correr. | Jeg trenger joggesko til å løpe i.
la chaqueta = la chamarra = la campera | jakke | Hace viento. Necesito la [chaqueta]. | Det blåser. Jeg trenger jakka.
el jersey = el suéter = el buzo | genser | El [jersey] es de lana. | Genseren er av ull.
la sudadera = el buzo | hettegenser = collegegenser | Thiago lleva una [sudadera] negra. | Thiago har på seg en svart hettegenser.
la gorra | caps | La [gorra] me protege del sol. | Capsen beskytter meg mot sola.
los calcetines = las medias | sokker | Mis [calcetines] tienen agujeros. | Sokkene mine har hull.
la bufanda | skjerf | En invierno llevo [bufanda]. | Om vinteren bruker jeg skjerf.
el abrigo | frakk = kåpe | Tengo un [abrigo] largo y gris. | Jeg har en lang, grå kåpe.
los guantes | hansker = votter | ¿Dónde están mis [guantes]? | Hvor er hanskene mine?
la camisa | skjorte | Mi abuelo lleva [camisa] todos los días. | Bestefaren min går med skjorte hver dag.
el bañador = el traje de baño = la malla | badetøy | Vamos a la playa. ¿Tienes el [bañador]? | Vi skal på stranda. Har du badetøyet?
las gafas = los lentes = los anteojos | briller | Sin [gafas] no veo nada. | Uten briller ser jeg ingenting.
la talla = el talle | størrelse | ¿Qué [talla] tienes? | Hvilken størrelse har du?
el probador | prøverom | El [probador] está al fondo. | Prøverommet er innerst.
la caja | kasse | Pagamos en la [caja]. | Vi betaler i kassa.
las rebajas | salg (nedsatte priser) | En enero hay [rebajas]. | I januar er det salg.
el dependiente | butikkmedarbeider (han) | El [dependiente] es muy amable. | Butikkmedarbeideren er veldig hyggelig.
llevar | å ha på seg = å ta med | Camila [lleva] un vestido verde. | Camila har på seg en grønn kjole.
ponerse | å ta på seg | Me [pongo] el abrigo porque hace frío. | Jeg tar på meg kåpa fordi det er kaldt.
quitarse | å ta av seg | Me [quito] la gorra en clase. | Jeg tar av meg capsen i timen.
probarse | å prøve på seg | ¿Puedo [probarme] esta camisa? | Kan jeg prøve denne skjorta?
cambiar | å bytte | Quiero [cambiar] este jersey. | Jeg vil bytte denne genseren.
grande | stor | La camiseta es demasiado [grande]. | T-skjorta er for stor.
estrecho = apretado | trang | El pantalón es muy [estrecho]. | Buksa er veldig trang.
corto | kort | La falda es [corta]. | Skjørtet er kort.
largo | lang | El abrigo es [largo]. | Kåpa er lang.
de rayas = a rayas | stripete | Jonas lleva un jersey [de rayas]. | Jonas har på seg en stripete genser.
de algodón | av bomull | Es una camiseta [de algodón]. | Det er en T-skjorte av bomull.`);
const KL = bank(`Llevo una camiseta [blanca|blanco|blancas]. | Jeg har på meg en hvit T-skjorte. | adj | (Yo) llevo una {camiseta/playera/remera} blanca
Los zapatos son [negros|negras|negro]. | Skoene er svarte. | adj | =
[Estos|Estas|Este] pantalones son muy largos. | Denne buksa er veldig lang. | bukse
Lucía [lleva|llevo|llevan]@llevar una falda roja. | Lucía har på seg et rødt skjørt. | <Llevar> om klær betyr å ha på seg. | Lucía lleva una {falda/pollera} roja
¿Me puedo probar [esta|este|estas] chaqueta? | Kan jeg prøve denne jakka? | <Chaqueta> er hunkjønn entall, så det heter <esta>. | ¿Puedo probarme esta {chaqueta/chamarra/campera}? ; ¿Me puedo probar esta {chamarra/campera}?
Quiero unas zapatillas [cómodas|cómodos|cómoda]. | Jeg vil ha noen behagelige joggesko. | adj | (Yo) quiero unas zapatillas cómodas
Hace frío. Me pongo [el=mi|los|la] abrigo. | Det er kaldt. Jeg tar på meg kåpa. | <Abrigo> er hankjønn: <el abrigo>. <Me pongo> sier alt at det er på meg, så <mi> er sjelden nødvendig. | Hace frío(,) me pongo el abrigo
¿Tiene [esta camisa|este camisa|esta camisas] en azul? | Har De denne skjorta i blått? | <Esta camisa> er hunkjønn entall. <En azul> = i blått. | ¿{Tienen/Tiene usted} esta camisa en azul?
¿Qué talla [tienes=usas=llevas|es|haces]? | Hvilken størrelse har du? (til en venn) | <¿Qué talla tienes?> eller <¿Qué talla usas?> <Talla> er størrelsen på klær. | ¿Qué talla {usas/llevas}? ; ¿Cuál es tu talla?
Necesito unos calcetines [azules|azul|azulos]. | Jeg trenger noen blå sokker. | <Azul> er likt i hankjønn og hunkjønn, og får <-es> i flertall. | (Yo) necesito unos calcetines azules ; Necesito calcetines azules
Esta falda me [queda|quedo|quedan]@quedar bien. | Dette skjørtet passer meg. | <Me queda bien> (én ting), <me quedan bien> (flere ting). Verbet følger klærne. | Me queda bien esta falda
Estos vaqueros me [quedan|queda|quedo]@quedar pequeños. | Denne olabuksa er for liten til meg. | <Vaqueros> er flertall, så det heter <me quedan>. | Estos {jeans/tejanos} me quedan pequeños ; Me quedan pequeños estos vaqueros
El jersey es [de|en|a] lana. | Genseren er av ull. | <De> forteller hva noe er laget av: <de lana, de algodón, de cuero>. | El {jersey/suéter} es de lana
Las gafas de sol [cuestan|cuesta|costan]@costar veinte euros. | Solbrillene koster tjue euro. | <Gafas> er flertall, så det heter <cuestan>. | Las gafas de sol {cuestan/valen} veinte euros
Mateo [se pone|se pono|pone]@ponerse la gorra para salir. | Mateo tar på seg capsen for å gå ut. | <Ponerse> er å ta på **seg**. Uten <se> betyr det å legge noe et sted.
Prefiero la camisa [azul|azula|azules] a la verde. | Jeg liker den blå skjorta bedre enn den grønne. | <Azul> har bare én form i entall. <Preferir … a …> = foretrekke … framfor … | (Yo) prefiero la camisa azul a la camisa verde
¿Cuánto [cuestan|cuesta|cueste]@costar estos zapatos? | Hvor mye koster disse skoene? | <Zapatos> er flertall, så det heter <cuestan>. | ¿Cuánto valen estos zapatos? ; Estos zapatos, ¿cuánto cuestan?
La chaqueta [marrón|marrona|marrones] está en rebajas. | Den brune jakka er på salg. | <Marrón> har ingen egen hunkjønnsform, men heter <marrones> i flertall. | La chaqueta {marrón/café} está {en rebajas/rebajada/de rebajas}
Mis zapatillas son [de color rosa|rosos|de rosas]. | Joggeskoene mine er rosa. | <Rosa> er egentlig navnet på en blomst og bøyes ofte ikke: <zapatillas rosa> eller <zapatillas de color rosa>.
Hoy no [me pongo|pongo|me pono]@ponerse bufanda porque hace calor. | I dag tar jeg ikke på meg skjerf fordi det er varmt. | <Ponerse> følger personen: <me pongo>. | Hoy no me pongo la bufanda porque hace calor`, { adj: "Fargen følger klesplagget, både i kjønn og tall: <una camiseta blanca, unos zapatos blancos>.", bukse: "<Los pantalones> er flertall på spansk, selv om det bare er én bukse. Derfor <estos> og <son>." }, "Er plagget hankjønn eller hunkjønn? Entall eller flertall?");
const KL_S = samtaler(`I klesbutikken. :: Dependienta: Hola, ¿te puedo ayudar? / Du: … || Sí, busco una chaqueta negra. | Sí, me llamo Jonas. | No, la ayuda es muy cara. || Hun spør om hun kan hjelpe. <Busco …> = jeg ser etter …
Ved prøverommet. :: Dependiente: ¿Qué tal te queda el jersey? / Du: … || Me queda grande. ¿Tiene una talla menos? | Queda en la calle Mayor. | Quedan diez minutos. || <¿Qué tal te queda?> = hvordan sitter den? <Una talla menos> = en størrelse mindre.
Lucía viser fram kjolen. :: Lucía: ¿Te gusta este vestido? / Amina: … || Sí, el color es precioso. | Sí, el vestido te gusta. | Sí, me gustan los vestidos de mi armario. || Hun spør hva Amina synes om kjolen.
Du vil betale. :: Du: Me llevo estos vaqueros. / Dependiente: … || ¿Pagas con tarjeta? | ¿Quieres agua o zumo? | ¿Adónde llevas al perro? || <Me llevo …> i en butikk betyr «jeg tar …». Da er det tid for å betale.
Genseren er for liten. :: Du: Quiero cambiar este jersey. Es pequeño. / Dependienta: … || Claro. ¿Tienes el tique? | Claro. Es de tu hermano. | Claro. El jersey es de lana. || For å bytte noe må du vise kvitteringen (<el tique>).
Mateo og moren pakker. :: Madre: ¿Llevas ropa de abrigo? / Mateo: … || Sí, dos jerséis y una bufanda. | Sí, el bañador y las gafas de sol. | No, el abrigo no es una ropa. || <Ropa de abrigo> er varme klær.
Camila er usikker. :: Camila: ¿La azul o la roja? / Andrés: … || La roja te queda mejor. | El azul es un color. | Las dos son azules. || <La azul> viser til en ting i hunkjønn, for eksempel <la camiseta azul>. Hun vil vite hvilken som er finest.
Thiago leter hjemme. :: Thiago: ¿Dónde está mi buzo negro? / Padre: … || En la lavadora, con toda tu ropa. | Es negro, y en la espalda es muy grande. | Sí, me pongo un buzo negro. || <El buzo> er en genser i Argentina. Spørsmålet er hvor den er.`);
const klSort = SO("En invierno: la bufanda ; los guantes ; el abrigo ; el jersey de lana / En verano: el bañador ; las sandalias ; los pantalones cortos ; las gafas de sol", "Når trenger man helst dette?", "<El invierno> er vinteren, og <el verano> er sommeren.");
const KLP = [["una camiseta", "f", "e", "en T-skjorte"], ["un jersey", "m", "e", "en genser"], ["unos zapatos", "m", "f", "sko"], ["unas zapatillas", "f", "f", "joggesko"], ["una falda", "f", "e", "et skjørt"], ["unos pantalones", "m", "f", "en bukse"], ["un vestido", "m", "e", "en kjole"], ["una gorra", "f", "e", "en caps"], ["unos guantes", "m", "f", "hansker"]], KLF = [["blanc", "hvit"], ["negr", "svart"], ["roj", "rød"], ["amarill", "gul"]];
const boyF = (st, k, t) => st + (k === "f" ? "a" : "o") + (t === "f" ? "s" : ""), nbF = { hvit: ["hvit", "hvitt", "hvite"], svart: ["svart", "svart", "svarte"], rød: ["rød", "rødt", "røde"], gul: ["gul", "gult", "gule"] };
const klFarge = (r, n) => { const [p, k, t, nb] = r.av(KLP), [st, f] = r.av(KLF), hvem = r.av([["Llevo", "Jeg har på meg"], ["Lucía lleva", "Lucía har på seg"], ["Mateo lleva", "Mateo har på seg"]]), sv = boyF(st, k, t), a = nb.split(" "), nbs = `${hvem[1]} ${a.length > 1 ? `${a[0]} ${nbF[f][a[0] === "et" ? 1 : 0]} ${a[1]}` : `${nbF[f][2]} ${nb}`}.`, alle4 = ["m", "f"].flatMap(x => ["e", "f"].map(y => boyF(st, x, y))); return { type: "fyll", ...ES, sp: n < 4 ? `Hvilken form av fargen passer? «${nbs}»` : `Skriv fargen i riktig form. «${nbs}»`, tekst: `${hvem[0]} ${p} [${n < 4 ? [sv, ...alle4.filter(x => x !== sv)].join("|") : sv}].`, hint: "Se på <un, una, unos, unas>. Fargen skal ha samme kjønn og tall.", losning: `<${p}> er ${k === "f" ? "hunkjønn" : "hankjønn"} ${t === "f" ? "flertall" : "entall"}, så det heter <${sv}>.` }; };
glosetema({ id: "es9-klaer", kap: "Ute i byen", navn: "Klær og butikk", ikon: "👕", om: "Hva du har på deg, og hva du sier i butikken.",
  forklar: () => [
    { t: "Klærne. Trykk på dem og les.", f: F.bilde("es-ropa", { utforsk: true }) },
    { t: "Fargen kommer **etter** plagget og bøyes etter det. <Azul, verde> og <marrón> er like i hankjønn og hunkjønn.", f: tab([["Entall", "Flertall"], ["<un jersey rojo>", "<unos zapatos rojos>"], ["<una falda roja>", "<unas zapatillas rojas>"], ["<una falda azul>", "<unas zapatillas azules>"]]) },
    { t: "Å ha på seg er <llevar>. Å ta på seg er <ponerse>, og å ta av seg er <quitarse>.", f: tab([["Spansk", "Norsk"], ["<Llevo una gorra.>", "Jeg har på meg en caps."], ["<Me pongo la gorra.>", "Jeg tar på meg capsen."], ["<Me quito la gorra.>", "Jeg tar av meg capsen."]]) },
    { t: "I butikken holder disse setningene langt. <¿Me la puedo probar?> = Kan jeg prøve den?", f: prat([["Jonas", "Busco una camiseta azul."], ["Dependienta", "¿Qué talla tienes?"], ["Jonas", "La M. ¿Me la puedo probar?"], ["Dependienta", "Claro. El probador está al fondo."]]) },
    { t: "**Passer det?** <Me queda bien> om én ting, <me quedan bien> om flere. Verbet følger klærne, akkurat som ved <me gusta> og <me gustan>." }
  ] }, KL_G, [
    [TR("es-ropa"), klFarge, klSort, B.betyr(KL), B.fyll(KL)], [SPOR("es-ropa"), klFarge, B.fyll(KL), replikk(KL_S), klSort, B.velg(KL)], [SPOR("es-ropa"), klFarge, B.hull(KL), replikk(KL_S), B.finn(KL), B.bygg(KL)],
    [klFarge, B.hull(KL), B.rett(KL), replikk(KL_S), SPOR("es-ropa"), B.fylle(KL)], [B.skriv(KL), B.rett(KL), B.diktat(KL), B.hull(KL), klFarge, B.bygg(KL)]]);

/* ---------- Tall og penger ---------- */
const tallTrekk = (r, n) => n === 1 ? r.av([r.hel(100, 199), r.hel(1, 9) * 100, r.hel(2, 9) * 100 + r.av([10, 20, 30, 50])]) : n === 2 ? r.av([r.hel(101, 999), r.hel(1, 9) * 1000]) : n === 3 ? r.av([r.hel(200, 999), r.hel(1001, 9999), r.hel(1, 9) * 1000 + r.hel(1, 9) * 100]) : n === 4 ? r.av([r.hel(1001, 9999), r.hel(10, 99) * 1000, r.hel(10, 99) * 1000 + r.hel(1, 9) * 100]) : r.av([r.hel(10000, 99999), r.hel(100, 999) * 1000, r.hel(2, 9) * 1e5 + r.hel(1, 99) * 1000, r.av([1e6, 2e6, 3e6, 1500000])]);
const tallFeil = (r, x) => { const s = new Set(), t = String(x), bytt = (i, d) => +(t.slice(0, i) + d + t.slice(i + 1)); for (let i = 0; i < 60 && s.size < 3; i++) { const j = r.hel(0, t.length - 1), y = r.sjanse(.35) && t.length > 2 ? +(t.slice(0, j) + (t[j + 1] || "0") + t[j] + t.slice(j + 2)) : bytt(j, r.hel(j ? 0 : 1, 9)); if (y !== x && String(y).length === t.length) s.add(y); } return [...s]; };
const talLos = x => [{ t: `${tall(x)} = <${T_(x)}>` }, { t: "<Cien> er akkurat 100. Fra 101 heter det <ciento>. 500, 700 og 900 er uregelmessige: <quinientos, setecientos, novecientos>. <Mil> får aldri <un> foran." }];
const tallLes = (r, n) => { const x = tallTrekk(r, n); return { type: "tall", sp: `Skriv tallet med sifre: <${T_(x)}>`, svar: x, losning: talLos(x), hint: "Del det opp: tusen, hundre, tiere og enere." }; };
const tallHor = (r, n) => { const x = tallTrekk(r, n); return { type: "tall", sp: "Hør tallet, og skriv det med sifre.", ...hor(T_(x)), svar: x, losning: talLos(x), hint: "Hør først etter <mil> og <cientos>." }; };
const tallVelg = (r, n) => { const x = tallTrekk(r, n); return V(`Hvordan sier man ${tall(x)} på spansk?`, T_(x), tallFeil(r, x).map(y => T_(y)), talLos(x), { ...ES, hint: "Begynn med det største: tusener, så hundrere." }); };
const tallSkriv = (r, n) => { const x = tallTrekk(r, Math.min(n, 4) - 1); return TE(`Skriv tallet med bokstaver: ${tall(x)}`, [T_(x)], talLos(x), { hint: "Tiere og enere bindes sammen med <y> fra 31: <treinta y uno>. Ellers er det ikke noe <y>." }); };
const PRV = [["unos vaqueros", "f", 20, 80], ["una mochila", "e", 15, 60], ["un móvil", "e", 150, 900], ["unas zapatillas", "f", 30, 120], ["una bicicleta", "e", 200, 900], ["un ordenador", "e", 400, 1500], ["una guitarra", "e", 90, 600], ["unas gafas de sol", "f", 12, 90]];
const prisSvar = (r, n) => { const [v, t, a, b] = r.av(PRV), p = Math.round(r.hel(a, b) / 5) * 5, vb = t === "f" ? "Cuestan" : "Cuesta", hoer = n > 2 && r.sjanse(.6), s = `${vb} ${T_(p, "m")} euros.`; return { type: "tall", sp: hoer ? `Hva koster det? Hør, og skriv prisen. (<${v}>)` : `Hva koster <${v}>? <${s}>`, ...(hoer ? hor(s) : {}), svar: p, enhet: "euro", losning: `<${s}> = ${tall(p)} euro.`, hint: "Finn tallet i setningen, og del det opp." }; };
const prisFinn = (r, n) => { const [v, t] = r.av(PRV); return V(`Du vil vite prisen på <${v}>. Hva spør du om?`, `¿Cuánto ${t === "f" ? "cuestan" : "cuesta"}?`, [`¿Cuánto ${t === "f" ? "cuesta" : "cuestan"}?`, `¿Cuántos ${t === "f" ? "cuestan" : "cuesta"}?`, `¿Cuánto ${t === "f" ? "costan" : "costa"}?`], `<${stor(v)}> er ${t === "f" ? "flertall, så det heter <cuestan>" : "entall, så det heter <cuesta>"}. Vokalen skifter fra o til ue.`, { ...ES, hint: "Er det én ting eller flere? Se på <un, una, unos, unas>." }); };
const veksel = (r, n) => { const p = r.hel(3, 19), b = p < 10 ? r.av([10, 20]) : 20, v = b - p; return { type: "tall", sp: `<Cliente: ¿Cuánto es?> <Dependiente: Son ${T_(p, "m")} euros.> Kunden betaler med ${b} euro. Hvor mye får kunden igjen?`, svar: v, enhet: "euro", losning: `<${T_(p, "m")}> er ${p}. ${b} − ${p} = ${v}.`, hint: "Finn prisen først. <¿Cuánto es?> betyr «hvor mye blir det?»" }; };
const PR = bank(`Las gafas [cuestan|cuesta|costan]@costar treinta euros. | Brillene koster tretti euro. | cost | Las gafas valen treinta euros
La mochila cuesta [cien|ciento|cientos] euros. | Sekken koster hundre euro. | cien | =
Hay [doscientas|doscientos|doscienta] personas en la plaza. | Det er to hundre personer på torget. | kj | En la plaza hay doscientas personas
El instituto tiene [quinientos|cincocientos|quinientas] alumnos. | Skolen har fem hundre elever. | 500 heter <quinientos>, ikke «cincocientos». <Alumnos> er hankjønn. | Hay quinientos alumnos en el instituto
¿[Cuánto|Cuántos|Cuánta] cuesta este móvil? | Hvor mye koster denne mobilen? | <¿Cuánto cuesta?> er fast. <¿Cuántos?> spør om et antall ting.
El pueblo tiene [mil|un mil|miles] habitantes. | Landsbyen har tusen innbyggere. | <Mil> får aldri <un> foran, i motsetning til <un millón>. | En el pueblo {hay/viven} mil {habitantes/personas}
Tengo [ciento cincuenta|cien cincuenta|cien y cincuenta] pesos. | Jeg har hundre og femti pesos. | cien | (Yo) tengo ciento cincuenta pesos
La ciudad tiene un millón [de|en|del] habitantes. | Byen har en million innbyggere. | <Millón> er et substantiv og må ha <de> foran det man teller. | =
El reloj cuesta [setecientos|sietecientos|setecientas] euros. | Klokka koster sju hundre euro. | 700 heter <setecientos>. <Euros> er hankjønn.
Es muy [caro|cara|caros]. ¿Tiene uno más barato? | Den er veldig dyr. Har De en billigere? | <Uno> viser at tingen er hankjønn, så det heter <caro>.
¿Puedo pagar [con|en|a] tarjeta? | Kan jeg betale med kort? | <Con tarjeta>, men <en efectivo> (kontant). | ¿Se puede pagar con tarjeta?
Aquí [tiene|tienes|tengo] el cambio, señora. | Her er vekslepengene, frue. | Han sier <señora> og bruker <usted>. Da heter det <tiene>.
[Gasto|Gano|Ahorro] mucho dinero en ropa. | Jeg bruker mye penger på klær. | <Gastar> er å bruke opp, <ganar> å tjene og <ahorrar> å spare. | (Yo) gasto mucho dinero en ropa ; Gasto mucho en ropa
Lucía [ahorra|gasta|gana] para comprar una guitarra. | Lucía sparer til en gitar. | <Ahorrar> er å spare penger.
Mil euros son demasiado [dinero|moneda|precio] para un teléfono. | Tusen euro er for mye penger for en telefon. | <Dinero> er penger, og er alltid entall.
Setecientas [cincuenta y una|cincuenta y uno|cincuenta una] páginas. | Sju hundre og femtien sider. | kj`, { cost: "<Cuesta> om én ting, <cuestan> om flere.", cien: "<Cien> brukes når tallet er akkurat hundre. Kommer det mer etter, heter det <ciento>: <ciento uno, ciento cincuenta>. Det skal ikke være <y> etter hundre.", kj: "Hundrene fra 200 og oppover, og tallet én, bøyes etter det man teller: <doscientos euros, doscientas personas>." }, "Se på det som telles: hankjønn eller hunkjønn?");
const HUNDR = [["100", "cien"], ["200", "doscientos"], ["300", "trescientos"], ["400", "cuatrocientos"], ["500", "quinientos"], ["600", "seiscientos"], ["700", "setecientos"], ["800", "ochocientos"], ["900", "novecientos"], ["1000", "mil"], ["1 000 000", "un millón"]];
const PENG = samtaler(`På markedet. :: Mateo: ¿A cuánto están las fresas? / Señora: … || A cuarenta pesos el kilo. | Están muy buenas en la mesa. | Son cuatro fresas rojas. || <¿A cuánto están?> spør om prisen på varer som veies.
I kassa. :: Cajera: Son veintidós euros. / Du: … || Aquí tiene. ¿Me da una bolsa? | Aquí no hay veintidós. | Son las diez y veintidós. || Hun sier hvor mye det koster, og du betaler.
Lucía sparer. :: Jonas: ¿Para qué ahorras? / Lucía: … || Para comprar una guitarra. | Porque la guitarra compra. | Gasto cien euros en guitarras. || <¿Para qué?> spør hva pengene skal brukes til.
En genser er dyr. :: Du: ¿Cuánto cuesta este jersey? / Dependiente: … || Ochenta, pero está rebajado a cincuenta. | Ochenta, y son muchas personas. | Cincuenta y es de lana, sí, gracias. || <Rebajado> = satt ned i pris.
Thiago handler. :: Thiago: ¿Aceptan tarjeta? / Señor: … || No, solo efectivo. Hay un cajero enfrente. | No, la tarjeta es azul y solo tiene un número. | Sí, acepto un café. || <Efectivo> er kontanter, og <el cajero> er minibanken.`);
ferd({ id: "es9-pris", kap: "Ute i byen", navn: "Tall og penger", ikon: "€", om: "Tall til en million, og hva ting koster.", rask: (r, n) => { const x = tallTrekk(r, n); return { q: `<${T_(x)}>`, svar: tall(x), feil: tallFeil(r, x).map(y => tall(y)) }; },
  forklar: () => [
    { t: "Hundrene. Tre av dem er uregelmessige: 500, 700 og 900.", f: tab([["Tall", "Spansk", "Tall", "Spansk"], ["100", "<cien>", "600", "<seiscientos>"], ["200", "<doscientos>", "700", "**<setecientos>**"], ["300", "<trescientos>", "800", "<ochocientos>"], ["400", "<cuatrocientos>", "900", "**<novecientos>**"], ["500", "**<quinientos>**", "1000", "<mil>"]].map(x => x.map(y => y.replace(/\*\*<([^>]+)>\*\*/, "<$1>")))) },
    { t: "<Cien> er bare akkurat hundre. Kommer det noe etter, heter det <ciento>. Det er ikke noe <y> etter hundre, bare mellom tiere og enere.", f: tab([["Tall", "Spansk"], ["101", `<${T_(101)}>`], ["145", `<${T_(145)}>`], ["382", `<${T_(382)}>`], ["2026", `<${T_(2026)}>`], ["15 000", `<${T_(15000)}>`]]) },
    { t: "Hundrene bøyes etter det man teller: <doscientos euros>, men <doscientas personas>. <Mil> bøyes ikke. En million er <un millón de …>: <un millón de habitantes>." },
    { t: "Prisen: <¿Cuánto cuesta?> om én ting, <¿Cuánto cuestan?> om flere. I kassa heter det <¿Cuánto es?> = hvor mye blir det? <Me las llevo> = jeg tar dem.", f: prat([["Amina", "¿Cuánto cuestan estas gafas?"], ["Dependiente", "Veinticinco euros."], ["Amina", "Vale, me las llevo. ¿Puedo pagar con tarjeta?"]]) },
    { t: "Pengene heter noe ulikt: <euros> i Spania, <pesos> i blant annet Mexico, Colombia og Argentina, <soles> i Peru. Verdien er svært forskjellig: 100 pesos er ikke det samme i Mexico som i Colombia. I Spania skrives 1,50 € med komma, som i Norge." }
  ],
  oppgave: grader([[tallVelg, tallLes, prisFinn, prisSvar, (r, n) => { const l = r.trekk(HUNDR, 4); return { type: "par", ...ES, sp: "Hvilket tall er det?", par: l, losning: l.map(x => `${x[0]} = <${x[1]}>`).join(". ") + ".", hint: "Mange av dem likner på tallene fra to til ni." }; }], [tallVelg, tallLes, tallHor, prisSvar, veksel, B.fyll(PR)], [tallHor, tallLes, tallSkriv, prisSvar, B.fyll(PR), replikk(PENG), veksel], [tallHor, tallSkriv, tallLes, B.hull(PR), B.finn(PR), replikk(PENG), B.fylle(PR)], [tallHor, tallSkriv, B.skriv(PR), B.rett(PR), tallLes, B.diktat(PR), B.hull(PR)]]) });
}
