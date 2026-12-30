/* Skolen: spansk, 9. trinn (del 3). Formatet står i OPPSKRIFT.md, og planen i plan/spansk-9.js. */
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

/* ---------- Ser og estar ---------- */
const SEK = { hvem: "Hvem og hva noen er (navn, yrke, familie), sies med <ser>.", egen: "Hvordan noe er til vanlig (utseende, personlighet, form, farge), sies med <ser>.", fra: "Hvor man kommer fra, sies med <ser de>.", lagd: "Hva noe er laget av, sies med <ser de>: <es de madera>.", tid: "Klokka, dagen og datoen sies med <ser>.", arr: "Når og hvor et arrangement (fest, kamp, konsert) er, sies med <ser>.", sted: "Hvor en ting, en person eller et sted er, sies med <estar>.", naa: "Hvordan noen har det, eller hvordan noe er akkurat nå, sies med <estar>.", ndo: "Foran gerundio står alltid <estar>." };
const SER = bank(`Mi madre [es|está|son] médica. | Moren min er lege. | hvem | Mi madre es {médica/doctora}
Oslo [está|es|están] en Noruega. | Oslo ligger i Norge. | sted | Oslo está en Noruega
Hoy [estoy|soy|está] muy cansada. | I dag er jeg veldig sliten. (Amina snakker) | naa | Hoy estoy (muy) cansada
Camila [es|está|eres] de Colombia. | Camila er fra Colombia. | fra | Camila es colombiana
Los libros [están|son|está] en la mesa. | Bøkene ligger på bordet. | sted | Los libros están {en/sobre/encima de} la mesa
[Son|Están|Es] las ocho y media. | Klokka er halv ni. | tid | =
Mi hermano [es|está|soy] alto y moreno. | Broren min er høy og mørkhåret. | egen | Mi hermano es {alto y moreno/moreno y alto}
Hugo [está|es|estás] enfermo. | Hugo er syk. | naa | =
La mesa [es|está|son] de madera. | Bordet er av tre. | lagd | =
¿Dónde [estás|eres|es]? | Hvor er du? (til en venn) | sted | ¿Dónde estás {tú/ahora}?
La fiesta [es|está|son] el sábado. | Festen er på lørdag. | arr | El sábado es la fiesta
Las ventanas [están|son|está] abiertas. | Vinduene er åpne. | naa | =
Thiago [es|está|eres] muy simpático. | Thiago er veldig hyggelig. (han er sånn) | egen | Thiago es muy {simpático/amable/majo}
La sopa [está|es|son] fría. | Suppa er kald. (den skulle vært varm) | naa | La sopa está muy fría
Nosotros [somos|estamos|son] hermanos. | Vi er søsken. | hvem | (Nosotros/Nosotras) somos hermanos
Mis padres [están|son|está] en el trabajo. | Foreldrene mine er på jobb. | sted | Mis padres están {en el trabajo/trabajando}
El partido [es|está|son] en el polideportivo. | Kampen er i idrettshallen. | arr | =
Lucía [está|es|estás] nerviosa por el examen. | Lucía er nervøs på grunn av prøven. | naa | =
Mañana [es|está|son] martes. | I morgen er det tirsdag. | tid | =
Lima [es|está|hay] la capital de Perú. | Lima er hovedstaden i Peru. | hvem | La capital de Perú es Lima
El supermercado [está|es|son] cerrado. | Matbutikken er stengt. | naa | =
Mi gato [es|está|eres] negro y blanco. | Katten min er svart og hvit. | egen | Mi gato es {negro y blanco/blanco y negro}
¿Por qué [estáis|sois|están] tristes? | Hvorfor er dere lei dere? (til venner i Spania) | naa | ¿Por qué estáis tristes (vosotros/vosotras)?
Yo [estoy|soy|está] leyendo. | Jeg leser. (akkurat nå) | ndo | (Yo) estoy leyendo
Estas zapatillas [son|están|es] de mi hermana. | Disse joggeskoene er søsteren min sine. | Hvem noe tilhører, sies med <ser de>. | Estas zapatillas son de mi hermana
La película [es|está|son] muy larga. | Filmen er veldig lang. | egen | =
El baño [está|es|hay] al final del pasillo. | Badet er i enden av gangen. | sted | El baño está al {final/fondo} del pasillo
[Estoy|Soy|Está] de acuerdo contigo. | Jeg er enig med deg. | <Estar de acuerdo> er et fast uttrykk. | (Yo) estoy de acuerdo contigo
Mateo [está|es|son] listo para salir. | Mateo er klar til å gå. | <Estar listo> = være klar. <Ser listo> = være smart.
Mi prima [es|está|son] muy lista: saca buenas notas. | Kusina mi er veldig smart: hun får gode karakterer. | <Ser listo> = være smart. <Estar listo> = være klar.
[Es|Está|Eres] un libro muy aburrido. | Det er en veldig kjedelig bok. | <Ser aburrido> = være kjedelig. <Estar aburrido> = kjede seg.
[Estoy|Soy|Está] aburrido, no tengo nada que hacer. | Jeg kjeder meg, jeg har ingenting å gjøre. (Hugo snakker) | <Estar aburrido> = kjede seg. <Ser aburrido> = være kjedelig.
Los plátanos [están|son|está] verdes, todavía no se pueden comer. | Bananene er umodne, de kan ikke spises ennå. | <Estar verde> = være umoden. <Ser verde> = være grønn.
¡Qué guapa [estás|eres|es] hoy con ese vestido! | Så fin du er i dag i den kjolen! | Noe som er spesielt for i dag, sies med <estar>. <Eres guapa> = du er pen (til vanlig).
El examen [es|está|son] en el aula tres. | Prøven er i rom tre. | arr
Mis abuelos [están|son|es] sentados en el sofá. | Besteforeldrene mine sitter i sofaen. | Stillinger sies med <estar>: <estar sentado, estar de pie>. | =
Bogotá [está|es|hay] a dos mil seiscientos metros de altura. | Bogotá ligger 2600 meter over havet. | sted`, SEK, "Er det hva eller hvem noe er, hvor det er, eller hvordan det er akkurat nå?");
const serSort = SO("ser: de México ; estudiante ; alto y rubio ; las tres y cuarto ; de plástico ; mi mejor amiga ; lunes / estar: en casa ; enfermo ; comiendo ; cansados ; al lado del cine ; de pie ; de acuerdo", "Hører det sammen med <ser> eller <estar>?", "<Ser> om hvem, hva, hvorfra og klokka. <Estar> om hvor, hvordan det går akkurat nå, og foran gerundio.", 4);
const serHvorfor = SO("Hvem eller hva (ser): Soy Jonas. ; Mi tío es cocinero. ; Es una serie mexicana. / Hvor (estar): Estamos en el tren. ; Mis llaves están en la mochila. ; La Paz está en los Andes. / Hvordan akkurat nå (estar): Estás muy pálido. ; El café está caliente. ; Los niños están contentos.", "Hvorfor brukes dette verbet?", "<Estar> har to hovedjobber: å si hvor noe er, og hvordan det er akkurat nå.");
const serMen = parbank(`Es listo. = Han er smart.
Está listo. = Han er klar.
Es aburrida. = Hun er kjedelig.
Está aburrida. = Hun kjeder seg.
Es rico. = Han har mange penger.
Está rico. = Det smaker godt.
Es malo. = Han er slem.
Está malo. = Han er syk.
Es verde. = Det er grønt.
Está verde. = Det er ikke modent.`);
const seVed = (r, n) => { const [a, b, c, d] = r.av([["una ciudad: Sevilla", "Sevilla", [["bonita", 1, "Sevilla er pen"], ["en el sur de España", 0, "Sevilla ligger sør i Spania"], ["muy antigua", 1, "Sevilla er veldig gammel"]]], ["una amiga: Amina", "Amina", [["de Oslo", 1, "Amina er fra Oslo"], ["en clase", 0, "Amina er i timen"], ["contenta hoy", 0, "Amina er glad i dag"], ["alta", 1, "Amina er høy"]]], ["un gato: Taco", "Taco", [["gris", 1, "Taco er grå"], ["debajo de la cama", 0, "Taco er under senga"], ["durmiendo", 0, "Taco sover"], ["un gato mexicano", 1, "Taco er en meksikansk katt"]]], ["un perro: Churro", "Churro", [["muy grande", 1, "Churro er veldig stor"], ["en el jardín", 0, "Churro er i hagen"], ["cansado después del paseo", 0, "Churro er sliten etter turen"], ["el perro de Lucía", 1, "Churro er hunden til Lucía"]]]]), v = r.trekk(c, 3); return { type: "fyll", ...ES, sp: `Tre setninger om ${b}. ${v.map((x, i) => `${i + 1}) ${x[2]}.`).join(" ")} ${n < 4 ? "Velg <es> eller <está>." : "Skriv <es> eller <está>."}`, tekst: v.map(x => `${b} [${n < 4 ? (x[1] ? "es|está" : "está|es") : x[1] ? "es" : "está"}] ${x[0]}.`).join("\n"), hint: "Sted, humør og det som skjer akkurat nå, har <estar>.", losning: v.map(x => ({ t: `<${b} ${x[1] ? "es" : "está"} ${x[0]}.>` })) }; };
gramtema({ id: "es9-serestar", kap: "Slik virker språket", navn: "Ser eller estar", ikon: "es/está", om: "To verb for «å være», og når du bruker hvilket.",
  forklar: () => [
    { t: "Norsk har ett «er». Spansk har to: <ser> og <estar>.", f: tab([["", "ser", "estar"], ["<yo>", "<soy>", "<estoy>"], ["<tú>", "<eres>", "<estás>"], ["<él, ella>", "<es>", "<está>"], ["<nosotros>", "<somos>", "<estamos>"], ["<vosotros>", "<sois>", "<estáis>"], ["<ellos>", "<son>", "<están>"]]) },
    { t: "**Ser** svarer på hvem og hva: navn, yrke, opphav, utseende, personlighet, hva noe er laget av, og hva klokka er.", f: tab([["Spansk", "Norsk"], ["<Soy estudiante.>", "Jeg er elev."], ["<Es de Chile.>", "Hun er fra Chile."], ["<Eres muy alto.>", "Du er veldig høy."], ["<Son las dos.>", "Klokka er to."]]) },
    { t: "**Estar** svarer på hvor og hvordan akkurat nå: sted, humør, helse og det som holder på å skje.", f: tab([["Spansk", "Norsk"], ["<Estoy en casa.>", "Jeg er hjemme."], ["<Está enferma.>", "Hun er syk."], ["<Estamos comiendo.>", "Vi spiser."], ["<La puerta está abierta.>", "Døra er åpen."]]) },
    { t: "«Varig eller midlertidig» er en dårlig huskeregel. Oslo ligger i Norge hele tiden, og likevel heter det <Oslo está en Noruega>. Spør heller: **hva er det**, eller **hvor og hvordan er det nå**?" },
    { t: "Ett unntak om sted: et **arrangement** har <ser>. <La fiesta es en mi casa> (festen er hos meg), men <Lucía está en mi casa> (Lucía er hos meg)." },
    { t: "Noen ord bytter betydning med verbet.", f: tab([["Med ser", "Med estar"], ["<Es listo.> (smart)", "<Está listo.> (klar)"], ["<Es aburrido.> (kjedelig)", "<Está aburrido.> (kjeder seg)"], ["<Es malo.> (slem, dårlig)", "<Está malo.> (syk)"]]) }
  ] }, SER, [null, [serSort, seVed, serHvorfor], [seVed, PA(serMen, "Hva betyr setningene?", 5), serSort]]);

/* ---------- Hay, está og stedspreposisjoner ---------- */
const HAK = { hay: "<Hay> sier at noe finnes. Etter kommer <un, una>, et tall, <mucho> eller et ord uten artikkel, aldri <el> eller <la>.", esta: "<Está> og <están> sier hvor noe bestemt er. Før eller etter står det <el, la, mi, tu> eller et navn.", en: "<Hay> er likt for én og flere: <hay un libro, hay tres libros>.", de: "Preposisjonene har <de> etter seg: <encima de, debajo de, al lado de>. <De + el> blir <del>.", flere: "Når flere bestemte ting er et sted, heter det <están>." };
const HAY = bank(`[Hay|Está|Es] un perro en el jardín. | Det er en hund i hagen. | hay | En el jardín hay un perro
El perro [está|hay|es] en el jardín. | Hunden er i hagen. | esta | =
En mi calle [hay|están|son] tres tiendas. | I gata mi er det tre butikker. | en | Hay tres tiendas en mi calle
Las llaves [están|hay|está] en la mesa. | Nøklene ligger på bordet. | flere | Las llaves están {en/sobre/encima de} la mesa
¿[Hay|Está|Es] un banco por aquí? | Er det en bank i nærheten? | hay | ¿Hay {un banco/algún banco} {por aquí/cerca/cerca de aquí}?
¿Dónde [está|hay|es] la farmacia? | Hvor er apoteket? | esta | =
El gato está [debajo de|encima de|dentro de] la cama. | Katten er under senga. | <Debajo de> = under. <Encima de> = oppå. <Dentro de> = inni. | =
No [hay|está|es] leche en la nevera. | Det er ikke melk i kjøleskapet. | hay | En {la nevera/el frigorífico/el refrigerador} no hay leche ; No hay leche en {el frigorífico/el refrigerador/la heladera}
El parque está [al lado del|al lado de|al lado el] instituto. | Parken er ved siden av skolen. | de | =
Los zapatos están [delante de=enfrente de|detrás de|encima de] la puerta. | Skoene står foran døra. | <Delante de> = foran. <Detrás de> = bak. | =
[Hay|Están|Son] muchos turistas en Barcelona. | Det er mange turister i Barcelona. | hay | En Barcelona hay muchos turistas
La lámpara está [encima de|debajo de|detrás de] la mesa. | Lampa står på bordet. | <Encima de> = oppå. Man kan også si <en la mesa>. | La lámpara está {encima de/en/sobre} la mesa
Mi móvil [está|hay|es] en la mochila. | Mobilen min er i sekken. | esta | Mi {móvil/celular/teléfono} está {en/dentro de} la mochila
La iglesia está [detrás del|detrás de el|detrás de] museo. | Kirka er bak museet. | de | =
En la nevera [hay|está|son] dos huevos. | I kjøleskapet er det to egg. | en | Hay dos huevos en {la nevera/el frigorífico/el refrigerador/la heladera}
Los huevos [están|hay|está] en la nevera. | Eggene er i kjøleskapet. | flere | Los huevos están en {la nevera/el frigorífico/el refrigerador/la heladera}
La silla está [entre|entre de|dentro] la cama y la ventana. | Stolen står mellom senga og vinduet. | <Entre … y …> = mellom … og … Uten <de>. | =
¿Cuántos alumnos [hay|están|son] en tu clase? | Hvor mange elever er det i klassen din? | hay | ¿Cuántos alumnos tiene tu clase? ; ¿Cuántos sois en tu clase?
Los libros están [dentro de la|dentro la|dentro del] mochila. | Bøkene er inni sekken. | de | Los libros están {en/dentro de} la mochila
Mi casa está [lejos del|lejos el|lejos de] centro. | Huset mitt er langt fra sentrum. | de | =
[Hay|Está|Es] mucho tráfico hoy. | Det er mye trafikk i dag. | hay | Hoy hay mucho tráfico
Lucía y Hugo [están|hay|son] en la cocina. | Lucía og Hugo er på kjøkkenet. | flere | =
Enfrente de mi casa [hay|está|es] una panadería. | Rett overfor huset mitt er det et bakeri. | hay | Hay una panadería enfrente de mi casa
La panadería [está|hay|es] enfrente de mi casa. | Bakeriet er rett overfor huset mitt. | esta | La panadería está {enfrente de/frente a/en frente de} mi casa
El cuadro está [a la izquierda de|a la derecha de|debajo de] la ventana. | Bildet henger til venstre for vinduet. | <A la izquierda de> = til venstre for. <A la derecha de> = til høyre for. | =
¿Qué [hay|está|es] en esa caja? | Hva er det i den esken? | <¿Qué hay?> spør om hva som finnes et sted. | ¿Qué hay dentro de esa caja?
[Hay|Están|Está] que comprar pan. | Det må kjøpes brød. (noen må gjøre det) | <Hay que> + infinitiv = man må. Her betyr <hay> ikke at noe finnes. | Hay que comprar pan
Hugo se esconde [detrás de la|detrás la|detrás del] puerta. | Hugo gjemmer seg bak døra. | de | =
En la plaza [hay|están|está] una fuente y muchos bancos. | På torget er det en fontene og mange benker. | en | Hay una fuente y muchos bancos en la plaza
¿[Están|Hay|Está] mis gafas aquí? | Er brillene mine her? | <Mis gafas> er noe bestemt, og det er flertall. | ¿Están aquí mis {gafas/lentes/anteojos}?
La clase está [en el|en la|a el] segundo piso. | Klasserommet er i tredje etasje. | <Piso> er hankjønn. I Spania heter bakkeplanet <la planta baja>, så <el segundo piso> er to trapper opp, altså tredje etasje på norsk.
Aquí no [hay|está|están] nadie. | Her er det ingen. | hay | No hay nadie aquí
Colombia está [entre|en|dentro de] Panamá y Venezuela. | Colombia ligger mellom Panama og Venezuela. | <Entre … y …> = mellom … og …
[Hay|Está|Son] una araña encima de tu cabeza. | Det er en edderkopp over hodet ditt. | hay | Encima de tu cabeza hay una araña ; Hay una araña sobre tu cabeza`, HAK, "Snakker vi om noe bestemt (el, la, mi), eller sier vi bare at det finnes?");
// Figur: en katt og en kasse
const POS = { encima: ["encima de", "oppå"], debajo: ["debajo de", "under"], dentro: ["dentro de", "inni"], izquierda: ["a la izquierda de", "til venstre for"], derecha: ["a la derecha de", "til høyre for"], detras: ["detrás de", "bak"], delante: ["delante de", "foran"], entre: ["entre", "mellom"] };
const ball = (x, y, s = 20) => `<circle cx="${x}" cy="${y}" r="${s}" fill="${FARGE.rod}" stroke="#8e1f1f" stroke-width="2.5"/><path d="M${x - s + 3} ${y - 4}q${s - 3} 9 ${2 * s - 6} 0" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>`;
const kasse = (x, y, aapen) => `<path d="M${x} ${y + 18}l18-18h84l-18 18Z" fill="${aapen ? "#6d4a26" : "#d9a869"}" stroke="#6d4a26" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x + 84} ${y + 18}l18-18v62l-18 18Z" fill="#a8763d" stroke="#6d4a26" stroke-width="2.5" stroke-linejoin="round"/><rect x="${x}" y="${y + 18}" width="84" height="62" fill="#c48f50" stroke="#6d4a26" stroke-width="2.5"/>`;
const posFig = k => { const g = `<path d="M10 176H310" stroke="var(--svak)" stroke-width="2.5"/>`, K = kasse(110, 96), t = { encima: K + ball(160, 84), dentro: `<path d="M110 114l18-18h84l-18 18Z" fill="#6d4a26" stroke="#6d4a26" stroke-width="2.5"/>` + ball(158, 100) + kasse(110, 96).replace(/^<path[^>]*>/, "").replace(/^<\/path>/, ""), debajo: `<path d="M118 118V176M206 118V176" stroke="#6d4a26" stroke-width="8"/>` + `<g transform="translate(0 -52)">${kasse(110, 96)}</g>` + ball(160, 156), izquierda: K + ball(66, 156), derecha: K + ball(252, 156), detras: ball(186, 92, 24) + K, delante: `<g transform="translate(10 -22)">${kasse(110, 96)}</g>` + ball(150, 166, 22), entre: `<g transform="translate(-86 0)">${kasse(110, 96)}</g><g transform="translate(82 0)">${kasse(110, 96)}</g>` + ball(159, 156) }[k]; return F.svg(320, 196, `<rect width="320" height="196" rx="14" fill="var(--felt)" stroke="var(--kant)"/>${g}${t}`, { alt: "En rød ball og en kasse. Se hvor ballen er i forhold til kassen", maks: 330 }); };
const posSet = k => k === "entre" ? "La pelota está entre las cajas." : `La pelota está ${POS[k][0]} la caja.`;
const posVelg = (r, n) => { const k = r.av(Object.keys(POS)), ute = Object.keys(POS).filter(x => x !== k && !(k === "encima" && x === "detras") && !(k === "detras" && x === "encima")), s = posSet(k); return n < 3 ? V("Hvor er ballen?", s, r.trekk(ute, 3).map(posSet), `<${stor(POS[k][0])}> betyr ${POS[k][1]}.`, { ...ES, fig: posFig(k), hint: "<La pelota> er ballen, og <la caja> er kassen." }) : { type: "fyll", ...ES, sp: `Hvor er ballen? Skriv ${POS[k][0].split(" ").length === 1 ? "ordet" : "ordene"} som mangler, også <de> hvis det skal være med.`, fig: posFig(k), tekst: k === "entre" ? "La pelota está [entre] las cajas." : `La pelota está [${POS[k][0]}] la caja.`, godta: [{ encima: ["sobre", "encima", "en"], dentro: ["en"], izquierda: ["al lado de", "junto a", "a la izquierda"], derecha: ["al lado de", "junto a", "a la derecha"], debajo: ["bajo"], delante: ["enfrente de"] }[k] || []].map(l => l.filter(x => !/^(encima|a la izquierda|a la derecha)$/.test(x))), hint: `På norsk er ballen ${POS[k][1]} kassen.`, losning: `<${s}> <${stor(POS[k][0])}> betyr ${POS[k][1]}.` }; };
const posHor = (r, n) => { const v = r.trekk(Object.keys(POS).filter(k => k !== "encima"), 4), k = v[0], z = r.bland(v), b = "ABCD".split(""); return V("Hør setningen. Hvor er ballen?", `Ballen er ${POS[k][1]} ${k === "entre" ? "kassene" : "kassen"}.`, v.slice(1).map(x => `Ballen er ${POS[x][1]} ${x === "entre" ? "kassene" : "kassen"}.`), `<${posSet(k)}>`, { ...hor(posSet(k)), hint: "Hør etter ordene rett etter <está>." }); };
const hayVelg = SO("hay …: una piscina ; dos cafeterías ; mucha gente ; leche ; un problema ; tres perros / está …: la piscina ; mi hermano ; el museo de arte ; Lucía ; tu chaqueta ; la leche", "Skal det være <hay> eller <está>?", "<Hay> + noe nytt eller ubestemt (<un, una>, tall, <mucho>). <Está> + noe bestemt (<el, la, mi>, navn).", 4);
gramtema({ id: "es9-hay", kap: "Slik virker språket", navn: "Hay eller está", ikon: "hay", om: "Si at noe finnes, og hvor det er.",
  forklar: () => [
    { t: "Norsk «det er» og «er» deles i to. <Hay> sier at noe **finnes**. <Está> sier **hvor** noe bestemt er.", f: tab([["Spansk", "Norsk"], ["<Hay un banco en la plaza.>", "Det er en bank på torget."], ["<El banco está en la plaza.>", "Banken er på torget."]]) },
    { t: "Se på ordet etter. <Un, una>, tall og <mucho> går med <hay>. <El, la, mi> og navn går med <está> eller <están>.", f: tab([["hay", "está, están"], ["<hay un gato>", "<el gato está …>"], ["<hay tres tiendas>", "<las tiendas están …>"], ["<hay mucha gente>", "<mi familia está …>"]]) },
    { t: "<Hay> bøyes ikke. Det er likt for én og for tusen: <Hay un libro. Hay mil libros.>" },
    { t: "Hvor er det? Disse ordene trenger du.", f: tab([["Spansk", "Norsk", "Spansk", "Norsk"], ["<encima de>", "oppå", "<debajo de>", "under"], ["<delante de>", "foran", "<detrás de>", "bak"], ["<dentro de>", "inni", "<al lado de>", "ved siden av"], ["<a la derecha de>", "til høyre for", "<a la izquierda de>", "til venstre for"], ["<entre>", "mellom", "<enfrente de>", "rett overfor"]]) },
    { t: "Alle unntatt <entre> har <de> etter seg, og <de + el> blir <del>: <al lado del cine>, men <al lado de la iglesia>.", f: posFig("debajo") }
  ] }, HAY, [null, [posVelg, hayVelg, posHor], [posVelg, hayVelg, posVelg]]);

/* ---------- Eiendomsord og påpekende ord ---------- */
const EIK = { mi: "<Mi> og <tu> blir <mis> og <tus> når det er flere **ting**. Det spiller ingen rolle om tingen er hankjønn eller hunkjønn.", su: "<Su> kan bety hans, hennes, sin, deres og Deres. Er det flere ting, heter det <sus>.", nues: "<Nuestro> og <vuestro> bøyes i både kjønn og tall etter tingen: <nuestro, nuestra, nuestros, nuestras>.", vues: "<Vuestro> brukes til flere venner i Spania. I Latin-Amerika sier man <su> til <ustedes>.", este: "<Este, esta, estos, estas> = denne, dette, disse. Det er nær den som snakker, og det bøyes etter tingen.", ese: "<Ese, esa, esos, esas> = den, det, de der. Det er litt lenger unna, ofte nær den du snakker med.", aquel: "<Aquel, aquella, aquellos, aquellas> = den der borte, langt fra begge.", aks: "<Tu> (din) skrives uten aksent. <Tú> (du) har aksent. På samme måte <mi> (min) og <mí> (meg)." };
const EIE = bank(`[Mi|Mis|Mí] hermano tiene seis años. | Broren min er seks år. | mi | Mi hermano tiene {seis/6} años
[Mis|Mi|Mías] padres son médicos. | Foreldrene mine er leger. | mi | Mis padres son {médicos/doctores}
¿Dónde está [tu|tú|tus] casa? | Hvor er huset ditt? (til en venn) | aks | =
[Este|Esta|Esto] libro es muy bueno. | Denne boka er veldig bra. | este | Este libro es muy bueno ; Este libro está muy {bien/bueno}
[Esta|Este|Estas] camiseta es nueva. | Denne T-skjorta er ny. | este | Esta {camiseta/playera/remera} es nueva
Lucía juega con [su|sus|suyo] perro. | Lucía leker med hunden sin. | su | =
Mateo quiere mucho a [sus|su|suyos] abuelos. | Mateo er veldig glad i besteforeldrene sine. | su | =
[Nuestra|Nuestro|Nosotros] casa es pequeña. | Huset vårt er lite. | nues | =
[Nuestros|Nuestras|Nuestro] amigos viven en Madrid. | Vennene våre bor i Madrid. | nues | {Nuestros amigos/Nuestras amigas} viven en Madrid
¿Son [tus|tu|tú] llaves? | Er det dine nøkler? (til en venn) | mi | ¿Estas son tus llaves? ; ¿Son tuyas las llaves? ; ¿Son estas tus llaves?
[Estos|Estas|Este] zapatos son caros. | Disse skoene er dyre. | este | =
¿Me das [ese|esa|eso] vaso, por favor? | Kan du gi meg det glasset der? (til en venn) | ese
[Esa|Ese|Esas] chica es mi prima. | Den jenta der er kusina mi. | ese | Esa {chica/muchacha/niña} es mi prima
Thiago y [su|sus|sú] madre viven en un piso. | Thiago og moren hans bor i en leilighet. | su | Thiago y su {madre/mamá} viven en un {piso/apartamento/departamento}
Mis hermanos y [sus|su|suyos] amigos juegan al fútbol. | Brødrene mine og vennene deres spiller fotball. | <Su> og <sus> kan også bety «deres». Det følger tingen eller personene det gjelder, ikke hvem de hører til. | Mis hermanos y sus amigos juegan {al fútbol/fútbol}
[Nuestras|Nuestros|Nuestra] clases empiezan a las ocho. | Timene våre begynner klokka åtte. | nues | Nuestras clases {empiezan/comienzan} a las ocho
¿Cómo se llama [vuestro|vuestra|vosotros] perro? | Hva heter hunden deres? (til venner i Spania) | vues | =
¿Dónde están [vuestras|vuestros|vuestra] mochilas? | Hvor er sekkene deres? (til venner i Spania) | vues | =
[Esas|Esos|Esa] zapatillas son de Camila. | De joggeskoene der er Camila sine. | ese | =
¿Es este [su|sus|suyo] abrigo, señora? | Er dette kåpa Deres, frue? | Til en voksen du ikke kjenner, blir «din» til <su> eller <sus>.
[Aquella|Aquel|Aquello] montaña es muy alta. | Det fjellet der borte er veldig høyt. | aquel | =
Los libros son [míos|mis|mío]. | Bøkene er mine. | Når ordet står alene etter <ser>, heter det <mío, mía, míos, mías>. Her: <los libros> er hankjønn flertall. | =
¿Qué es [esto|este|esta]? | Hva er dette? | <Esto> og <eso> brukes når vi ikke vet hva tingen er. Foran et substantiv brukes de aldri. | =
Camila habla con [sus|su|suyas] amigas. | Camila snakker med venninnene sine. | su
[Tus|Tu|Tuyo] calcetines están debajo de la cama. | Sokkene dine er under senga. (til en venn) | mi | Tus calcetines están {debajo de/bajo} la cama
Prefiero esta chaqueta a [esa|ese|eso]. | Jeg liker denne jakka bedre enn den der. | <Esa> viser til <la chaqueta>, som er hunkjønn. | (Yo) prefiero esta {chaqueta/chamarra/campera} a esa
[Estas|Estos|Esta] naranjas son de Valencia. | Disse appelsinene er fra Valencia. | este | =
Lucía y Hugo pasean con [su|sus|suyos] perro. | Lucía og Hugo går tur med hunden sin. | De er to, men det er én hund: <su perro>. Ordet følger tingen, ikke eierne. | Lucía y Hugo pasean {a/con} su perro
[Aquellos|Aquellas|Aquel] edificios son muy antiguos. | De bygningene der borte er veldig gamle. | aquel | =
Mi clase es más grande que la [tuya|tu|tuyo]. | Klassen min er større enn din. | Uten substantiv etter: <la tuya> (din), fordi <clase> er hunkjønn.
[Nuestro|Nuestra|Nuestros] profesor es de Chile. | Læreren vår er fra Chile. | nues | Nuestro {profesor/maestro} es {de Chile/chileno} ; Nuestra {profesora/maestra} es {de Chile/chilena}
¿Quién es [ese|esa|eso] chico de la gorra? | Hvem er den gutten der med capsen? | ese | ¿Quién es ese {chico/muchacho/niño} {de/con} la gorra?
[Mis|Mi|Mías] gafas están rotas. | Brillene mine er ødelagt. | mi | Mis gafas están rotas ; Mis {lentes/anteojos} están rotos
[Esto|Este|Esta] no me gusta nada. | Dette liker jeg ikke i det hele tatt. (om det som skjer) | <Esto> viser til en situasjon eller noe uten navn. | No me gusta nada esto`, EIK, "Hvilket kjønn og tall har tingen? Det er tingen som bestemmer, ikke eieren.");
const EIT = [["casa", "f", "e", "huset", "n"], ["perro", "m", "e", "hunden", "f"], ["amigos", "m", "f", "vennene", "p"], ["hermanas", "f", "f", "søstrene", "p"], ["habitación", "f", "e", "rommet", "n"], ["libros", "m", "f", "bøkene", "p"], ["bicicleta", "f", "e", "sykkelen", "f"], ["abuelos", "m", "f", "besteforeldrene", "p"], ["gato", "m", "e", "katten", "f"], ["clases", "f", "f", "timene", "p"]], EIP = [["mi", "min", "mitt", "mine"], ["tu", "din", "ditt", "dine"], ["su", "hans", "hans", "hans"], ["su", "hennes", "hennes", "hennes"], ["nuestro", "vår", "vårt", "våre"], ["su", "deres", "deres", "deres"]];
const eiForm = (p, k, t) => p === "nuestro" ? "nuestr" + (k === "f" ? "a" : "o") + (t === "f" ? "s" : "") : p + (t === "f" ? "s" : "");
const eiTing = (r, n) => { const [w, k, t, nb, g] = r.av(EIT), [p, ...nbp] = r.av(EIP), sv = eiForm(p, k, t), q = `${nb} ${nbp[g === "f" ? 0 : g === "n" ? 1 : 2]}${nbp[0] === "deres" ? " (til Lucía og Hugo)" : ""}`, alle4 = p === "nuestro" ? ["nuestro", "nuestra", "nuestros", "nuestras"] : [p, p + "s", ...r.trekk(["mi", "tu", "su", "mis", "tus", "sus", "nuestro"].filter(x => x !== p && x !== p + "s"), 2)], los = `<${sv} ${w}>. ${p === "nuestro" ? EIK.nues : p === "su" ? EIK.su : EIK.mi}`; return n < 4 ? V(`Hvordan sier du «${q}»?`, `${sv} ${w}`, alle4.filter(x => x !== sv).map(x => `${x} ${w}`), los, { ...ES, hint: "Er det én ting eller flere? For <nuestro> må du også se på kjønnet." }) : TE(`Skriv på spansk: «${q}» Bruk ordet <${w}>.`, [`${sv} ${w}`, ...(p === "su" ? [`${{ mf: "los", ff: "las", me: "el", fe: "la" }[k + t]} ${w} de ${nbp[0] === "hans" ? "él" : nbp[0] === "hennes" ? "ella" : "ellos"}`] : [])], los, { hint: "Er det én ting eller flere? For <nuestro> må du også se på kjønnet." }); };
const PEK = [["libro", "m", "e"], ["gorra", "f", "e"], ["zapatos", "m", "f"], ["gafas", "f", "f"], ["jersey", "m", "e"], ["mochila", "f", "e"], ["pantalones", "m", "f"], ["botas", "f", "f"], ["reloj", "m", "e"], ["revistas", "f", "f"]], PEN = { me: ["este", "ese", "aquel"], fe: ["esta", "esa", "aquella"], mf: ["estos", "esos", "aquellos"], ff: ["estas", "esas", "aquellas"] }, PEH = ["i hånda di", "ved siden av vennen din", "langt borte på den andre siden av gata"];
const pekVelg = (r, n) => { const [w, k, t] = r.av(PEK), a = r.hel(0, 2), sv = PEN[k + t][a], alt = [PEN[k + t][(a + 1) % 3], PEN[(k === "m" ? "f" : "m") + t][a], PEN[k + (t === "e" ? "f" : "e")][a]]; return { type: "fyll", ...ES, sp: `Du peker på noe som er ${PEH[a]}. Hva sier du?`, tekst: `¿Te gusta${t === "f" ? "n" : ""} [${n < 5 ? [sv, ...alt].join("|") : sv}] ${w}?`, hint: "<Este> er nær deg, <ese> er litt unna, og <aquel> er langt borte. Så må du se på kjønn og tall.", losning: `<${stor(w)}> er ${k === "m" ? "hankjønn" : "hunkjønn"} ${t === "e" ? "entall" : "flertall"}, så det heter <${sv}>. ${[EIK.este, EIK.ese, EIK.aquel][a]}` }; };
gramtema({ id: "es9-eie", kap: "Slik virker språket", navn: "Min, din, denne, den der", ikon: "mi/tu", om: "Mi, tu, su, nuestro og este, ese, aquel.",
  forklar: () => [
    { t: "Eiendomsordet står foran, og det følger **tingen**, ikke eieren. Er det flere ting, får ordet <-s>.", f: tab([["", "Én ting", "Flere ting"], ["min, mine", "<mi libro>", "<mis libros>"], ["din, dine", "<tu libro>", "<tus libros>"], ["hans, hennes, deres, sin", "<su libro>", "<sus libros>"]]) },
    { t: "<Nuestro> (vår) og <vuestro> (deres, til flere venner i Spania) bøyes også etter kjønn.", f: tab([["Hankjønn", "Hunkjønn"], ["<nuestro perro>", "<nuestra casa>"], ["<nuestros amigos>", "<nuestras clases>"]]) },
    { t: "<Su> er litt ullent: <su madre> kan være moren hans, moren hennes, moren deres og moren Deres. Blir det uklart, kan man si <la madre de Hugo> eller <la madre de ella>." },
    { t: "**Denne, den der og den der borte.** Spansk har tre avstander. I Latin-Amerika sier mange <ese> også om det som er langt borte.", f: tab([["Nær meg", "Litt unna", "Langt borte"], ["<este libro>", "<ese libro>", "<aquel libro>"], ["<esta casa>", "<esa casa>", "<aquella casa>"], ["<estos libros>", "<esos libros>", "<aquellos libros>"], ["<estas casas>", "<esas casas>", "<aquellas casas>"]]) },
    { t: "Huskeregel for <este> og <ese>: den med t er **tett** på deg. <Este, esta, estos, estas> har t og er nærmest." },
    { t: "Vet du ikke hva tingen er, sier du <esto> eller <eso>: <¿Qué es esto?> De brukes aldri foran et substantiv." }
  ] }, EIE, [null, [eiTing, pekVelg], [eiTing, pekVelg]]);

/* ---------- Sammenlikne ---------- */
const SMK = { mas: "Forskjell: <más … que> (mer … enn) eller <menos … que> (mindre … enn).", tan: "Likt: <tan> + adjektiv + <como>.", tanto: "Likt antall eller like mye: <tanto, tanta, tantos, tantas> + substantiv + <como>. Det bøyes etter substantivet.", ureg: "Fire er uregelmessige: <mejor> (bedre), <peor> (verre, dårligere), <mayor> (eldre, større) og <menor> (yngre, mindre). De har aldri <más> foran.", sup: "«Den mest …» er <el, la, los, las> + <más> + adjektiv. Etterpå kommer <de>, ikke <en>: <la más alta de la clase>.", boy: "Adjektivet følger det første man sammenlikner: <Lucía es más alta>.", isimo: "<-ísimo> forsterker: <guapísimo> = kjempefin. Det bøyes som andre adjektiver." };
const SAM = bank(`El tren es más rápido [que|como|de] el autobús. | Toget er raskere enn bussen. | mas | El tren es más rápido que el {autobús/bus}
Lucía es [más|muy|mucho] alta que Hugo. | Lucía er høyere enn Hugo. | mas | =
El metro es [menos|más|tan] caro que el taxi. | T-banen er mindre dyr enn drosjen. | mas | El metro es {menos caro/más barato} que el taxi
Mi hermano es [tan|tanto|más] alto como yo. | Broren min er like høy som meg. | tan | =
Este libro es [mejor|más bueno|bueno] que la película. | Denne boka er bedre enn filmen. | ureg | =
Mi hermana [mayor|más mayor|mejor] se llama Ana. | Storesøsteren min heter Ana. | ureg | Mi hermana mayor se llama Ana
Camila es más [baja|bajo|bajas] que Amina. | Camila er lavere enn Amina. | boy | =
Hoy hace [más|muy|tan] frío que ayer. | I dag er det kaldere enn i går. | mas | Hace más frío hoy que ayer
Bogotá es más grande [que|como|de] Medellín. | Bogotá er større enn Medellín. | mas | =
Las naranjas están [tan|tanto|muy] ricas como las fresas. | Appelsinene er like gode som jordbærene. | tan | Las naranjas están tan {ricas/buenas} como las fresas
Thiago es [el más|más|el muy] alto de la clase. | Thiago er høyest i klassen. | sup | Thiago es el {más alto/chico más alto/alumno más alto} de la clase
Mi habitación es menos ruidosa [que|como|de] la cocina. | Rommet mitt er mindre bråkete enn kjøkkenet. | mas | =
Este examen es [peor|más mal|malo] que el otro. | Denne prøven er verre enn den andre. | ureg
Es la ciudad más bonita [de|en|que] España. | Det er den fineste byen i Spania. | sup | Es la ciudad más {bonita/linda/hermosa/bella} de España
Mateo dibuja [mejor|más bien|más bueno] que yo. | Mateo tegner bedre enn meg. | <Mejor> er også «bedre» om **hvordan** man gjør noe. | =
Mi hermano [menor|menos|más menor] tiene cinco años. | Lillebroren min er fem år. | ureg | Mi {hermano menor/hermano pequeño/hermanito} tiene cinco años
Tengo [tantos|tan|tantas] libros como tú. | Jeg har like mange bøker som deg. | tanto | (Yo) tengo tantos libros como tú
Jonas come [más|muy|tan] que yo. | Jonas spiser mer enn meg. | mas | =
Las botas son [más caras|más caros|más cara] que las zapatillas. | Støvlene er dyrere enn joggeskoene. | boy | =
Esta sopa está [buenísima|muy buenísima|buenísimo]. | Denne suppa er kjempegod. | isimo | Esta sopa {está/es} {buenísima/riquísima/deliciosa}
El Aconcagua es la montaña [más alta|más alto|muy alta] de América. | Aconcagua er det høyeste fjellet i Amerika. | sup | =
En Oslo hay [tanta|tanto|tan] nieve como en Bergen este año. | I Oslo er det like mye snø som i Bergen i år. | tanto
No soy tan rápida [como|que|de] tú. | Jeg er ikke like rask som deg. (Lucía snakker) | tan | (Yo) no soy tan rápida como tú
Es [el peor|el más peor|la peor] día de la semana. | Det er den verste dagen i uka. | <Peor> har aldri <más>. <Día> er hankjønn, selv om det slutter på -a. | =
Mis abuelos son [mayores|mayor|más mayor] que los tuyos. | Besteforeldrene mine er eldre enn dine. | <Mayor> får <-es> i flertall. | Mis abuelos son {mayores/más viejos} que los tuyos
Andrés tiene [menos|menor|tan] paciencia que Camila. | Andrés har mindre tålmodighet enn Camila. | mas | =
Hay más [de|que|como] veinte alumnos en la clase. | Det er mer enn tjue elever i klassen. | Foran et tall heter det <más de>: <más de veinte, menos de cien>. | En la clase hay más de veinte alumnos
Esta es la canción [más corta|más corto|muy corta] del disco. | Dette er den korteste sangen på plata. | sup
El español es [más fácil|más fáciles|fácil más] que el chino para mí. | Spansk er lettere enn kinesisk for meg. | mas | Para mí(,) el español es más fácil que el chino
Las clases de hoy son [tan aburridas|tan aburridos|tanto aburridas] como las de ayer. | Timene i dag er like kjedelige som de i går. | tan
¿Quién es [la más|la mejor más|más la] rápida del equipo? | Hvem er raskest på laget? (blant jentene) | sup
Un café aquí cuesta [menos|menor|tan] que en Oslo. | En kaffe her koster mindre enn i Oslo. | mas | Un café cuesta menos aquí que en Oslo ; Aquí un café cuesta menos que en Oslo
Mi móvil es [viejísimo|muy viejísimo|viejísima]. | Mobilen min er kjempegammel. | isimo | Mi {móvil/celular/teléfono} es {viejísimo/antiquísimo}
Tengo [menos|menor|tantos] de diez euros. | Jeg har mindre enn ti euro. | Foran et tall heter det <menos de>: <menos de diez>. | (Yo) tengo menos de diez euros`, SMK, "Er det forskjell eller likt? Er ordet et adjektiv eller et substantiv?");
// Tall som sammenliknes: tre personer med alder, høyde og søsken
const SMP = [["Lucía", "a"], ["Mateo", "o"], ["Camila", "a"], ["Thiago", "o"], ["Amina", "a"], ["Jonas", "o"]];
const smTab = (r, n) => { const p = r.trekk(SMP, 3), h = r.trekk([152, 155, 158, 161, 164, 167, 170, 173, 176], 3), b = r.trekk([0, 1, 2, 3, 4, 5, 6], 3); if (r.sjanse(.4)) h[2] = h[1]; const fig = F.tabell([["", ...p.map(x => x[0])], ["Altura", ...h.map(x => `${x} cm`)], ["Libros en la mochila", ...b.map(String)]]), adj = (x, y) => { const [q, w] = [p[x], p[y]]; return h[x] > h[y] ? `${q[0]} es más alt${q[1]} que ${w[0]}.` : h[x] < h[y] ? `${q[0]} es menos alt${q[1]} que ${w[0]}.` : `${q[0]} es tan alt${q[1]} como ${w[0]}.`; }, feilAdj = (x, y) => { const [q, w] = [p[x], p[y]]; return h[x] > h[y] ? r.av([`${q[0]} es menos alt${q[1]} que ${w[0]}.`, `${q[0]} es tan alt${q[1]} como ${w[0]}.`]) : h[x] < h[y] ? r.av([`${q[0]} es más alt${q[1]} que ${w[0]}.`, `${q[0]} es tan alt${q[1]} como ${w[0]}.`]) : `${q[0]} es más alt${q[1]} que ${w[0]}.`; }, li = (x, y) => `${p[x][0]} tiene ${b[x] > b[y] ? "más" : "menos"} libros que ${p[y][0]}.`, liF = (x, y) => `${p[x][0]} tiene ${b[x] > b[y] ? "menos" : "más"} libros que ${p[y][0]}.`;
  const R = [adj(1, 2), adj(0, 1), li(0, 2), li(1, 0)], G = [feilAdj(1, 2), feilAdj(0, 1), feilAdj(2, 0), liF(0, 2), liF(2, 1), liF(1, 0)]; const los = [{ t: "<Altura> er høyde. Sammenlikn tallene to og to." }, { t: SMK.mas + " " + SMK.tan }]; return n < 4 ? V("Hvilken setning stemmer med tabellen?", r.av(R), r.trekk(G, 3), los, { ...ES, fig, hint: "Ta én setning om gangen, og finn de to tallene den handler om." }) : FV("Hvilke setninger stemmer med tabellen?", r.trekk(R, 2), r.trekk(G, 2), los, { ...ES, fig, hint: "Ta én setning om gangen, og finn de to tallene den handler om." }); };
const SMF = [["El león", "el gato", "grande", "Løven er større enn katten."], ["El avión", "el barco", "rápido", "Flyet er raskere enn båten."], ["La tortuga", "el caballo", "lenta", "Skilpadda er tregere enn hesten."], ["El elefante", "el perro", "pesado", "Elefanten er tyngre enn hunden."], ["La luna", "la Tierra", "pequeña", "Månen er mindre enn jorda."], ["El verano", "el invierno", "caluroso", "Sommeren er varmere enn vinteren."], ["Julio", "febrero", "largo", "Juli er lengre enn februar."], ["Rusia", "España", "grande", "Russland er større enn Spania."], ["El limón", "la naranja", "ácido", "Sitronen er surere enn appelsinen."]];
const smLag = (r, n) => { const [a, b, adj, nb] = r.av(SMF), s = `${a} es más ${adj} que ${b}.`, ek = n > 3 ? ["como", "muy"] : ["como"]; return { type: "bygg", ...ES, skille: " ", sp: `Sett sammen setningen: «${nb}»`, svar: s.split(" "), ekstra: ek, losning: `<${s}> ${SMK.mas}`, hint: `Setningen begynner med <${a}>.` }; };
const smSort = SO("Forskjell: más alto que ; menos caro que ; mejor que ; más libros que ; peor que / Likt: tan alto como ; tantos libros como ; igual de rápido que ; tan caro como ; tanta gente como / Aller mest: el más alto de ; la mejor de ; los más caros de ; el peor de ; la menos difícil de", "Hva sier uttrykket?", "<Más, menos, mejor> og <peor> + <que> er forskjell. <Tan, tanto> + <como> er likt, og det er <igual de … que> også. <El, la> … <de> peker ut én av mange.");
gramtema({ id: "es9-sammenlign", kap: "Slik virker språket", navn: "Sammenlikne", ikon: "más", om: "Más que, menos que, tan … como og el más.",
  forklar: () => [
    { t: "Spansk har ingen endelser som «-ere» og «-est». Det heter alltid «mer høy»: <más alto>.", f: tab([["Spansk", "Norsk"], ["<Lucía es más alta que Hugo.>", "Lucía er høyere enn Hugo."], ["<El metro es menos caro que el taxi.>", "T-banen er mindre dyr enn drosjen."], ["<Soy tan alta como tú.>", "Jeg er like høy som deg."]]) },
    { t: "**Adjektivet** følger den som står først: <Lucía es más alta>, <Hugo es más bajo>." },
    { t: "Fire har egne former. Man sier ikke «más bueno» når man mener bedre.", f: tab([["Spansk", "Norsk"], ["<mejor>", "bedre, best"], ["<peor>", "verre, dårligere, verst"], ["<mayor>", "eldre, større"], ["<menor>", "yngre, mindre"]]) },
    { t: "Like mange eller like mye: <tanto> bøyes etter tingen man teller. <Tan> foran adjektiv bøyes ikke.", f: tab([["Hankjønn", "Hunkjønn"], ["<tanto dinero como>", "<tanta nieve como>"], ["<tantos libros como>", "<tantas horas como>"]]) },
    { t: "**Den mest …** får artikkel foran og <de> etter: <Es la más alta de la clase>. På norsk er det «i klassen», på spansk «av klassen»." },
    { t: "Foran tall heter det <más de>, ikke «más que»: <más de veinte alumnos>. Og vil du overdrive litt, finnes <-ísimo>: <carísimo> er kjempedyrt." }
  ] }, SAM, [null, [smTab, smSort], [smTab, smLag]]);

/* ============================== LESE, LYTTE, SNAKKE OG SKRIVE ============================== */

/* ---------- Lytte ----------  de samme formatene som lesetekstene, men teksten høres */
const LYTT = tekster(`# Una llamada
Hola, Pablo, soy Elena. No puedo ir al cine a las seis porque tengo clase de guitarra. ¿Quedamos a las siete y media? Llámame. ¡Hasta luego!
N Hvorfor kan ikke Elena komme klokka seks? | Hun har gitartime | Hun må passe broren sin | Hun er syk | Hun rekker ikke bussen || <Tengo clase de guitarra.>
N Når vil hun møtes? | 19.30 | 18.00 | 17.30 | 20.30 || <A las siete y media> = halv åtte, altså 19.30.
N Hvem er beskjeden til? | Pablo | Elena | Daniel | Læreren || Hun begynner med <Hola, Pablo>.
N Hva vil hun at han skal gjøre? | Ringe henne | Vente på henne | Kjøpe billetter | Komme alene || <Llámame> = ring meg.
# En la estación
Atención, por favor. El tren con destino a Granada sale a las diez y cuarto del andén número cuatro. El tren a Málaga lleva veinte minutos de retraso.
N Hvor går toget klokka kvart over ti? | Granada | Málaga | Madrid | Sevilla || <El tren con destino a Granada sale a las diez y cuarto.>
+Hvilken perrong går toget til Granada fra? | 4 || <Del andén número cuatro.>
+Hvor mange minutter er toget til Málaga forsinket? | 20 || <Lleva veinte minutos de retraso.>
N Hvor hører du en slik beskjed? | På en jernbanestasjon | På en flyplass | På et stort kjøpesenter | På en skole || <El tren> og <el andén> hører hjemme på jernbanestasjonen.
# El tiempo para mañana
Mañana va a llover en el norte. En el centro va a estar nublado, con doce grados. En el sur, sol y mucho calor: treinta y dos grados.
N Hvor skal det regne? | I nord | I sør | I midten av landet | Ved kysten i øst || <Va a llover en el norte.>
+Hvor mange grader blir det i sør? | 32 || <Treinta y dos grados.>
N Hvordan blir været i midten av landet? | Overskyet | Sol | Snø | Tåke || <Nublado> = overskyet.
N Hvilken dag handler værmeldingen om? | I morgen | I dag | Søndag | Neste uke || <Mañana> = i morgen.
# En la cafetería
Buenas tardes. Para mí, un chocolate con churros, y para mi amiga, un zumo de naranja y un bocadillo de queso. No, nada más. ¿Cuánto es?
N Hva skal venninnen drikke? | Appelsinjuice | Sjokolade | Vann | Kaffe || <Para mi amiga, un zumo de naranja.>
N Hva er det på baguetten? | Ost | Skinke | Tunfisk | Omelett || <Un bocadillo de queso.>
N Hva spør kunden om til slutt? | Hva det koster | Hvor toalettet er | Når de stenger | Om de har is || <¿Cuánto es?> = hvor mye blir det?
F Hva bestiller kunden til seg selv? | varm sjokolade ; churros | juice ; baguett || <Para mí, un chocolate con churros.>
# Mi habitación
Mi habitación es pequeña, pero me gusta. Hay una cama debajo de la ventana y un escritorio al lado de la puerta. Mi guitarra está encima de la cama, y los libros están en el suelo.
N Hvor er senga? | Under vinduet | Ved døra | Midt på gulvet | Bak skrivebordet || <Hay una cama debajo de la ventana.>
N Hvor er gitaren? | På senga | Under senga | På veggen | På skrivebordet || <Mi guitarra está encima de la cama.>
N Hvor er bøkene? | På gulvet | I hylla | På skrivebordet | I sekken || <Los libros están en el suelo.>
N Hva synes personen om rommet? | Det er lite, men fint | Det er stort og stygt | Det er mørkt og kaldt | Det er bråkete || <Es pequeña, pero me gusta.>
# En el médico
Me duele la garganta y tengo un poco de fiebre. También tengo tos por la noche. No, no me duele la cabeza. Estoy enferma desde el domingo.
F Hva feiler det pasienten? | vondt i halsen ; feber ; hoste | hodepine ; vondt i magen || Hun sier <No me duele la cabeza>.
N Siden når har hun vært syk? | Søndag | Lørdag | Mandag | I går || <Desde el domingo.>
N Når hoster hun? | Om natta | Om morgenen | Etter trening | Hele dagen || <Tengo tos por la noche.>
N Er pasienten en mann eller en kvinne? | En kvinne | En mann | Man kan ikke vite det || <Estoy enferma>: <-a> til slutt viser at det er en kvinne.
# El camino a mi casa
Es muy fácil. Sales del metro y sigues todo recto. En el semáforo giras a la derecha. Mi casa es la segunda, enfrente de una farmacia. Tiene la puerta roja.
N Hva skal du gjøre ved trafikklyset? | Svinge til høyre | Svinge til venstre | Gå rett fram | Snu || <En el semáforo giras a la derecha.>
N Hva ligger rett overfor huset? | Et apotek | En skole | En park | En kirke || <Enfrente de una farmacia.>
N Hvilken farge har døra? | Rød | Blå | Hvit | Grønn || <La puerta roja.>
N Hvor starter veien? | Ved T-banen | Ved kirka | Ved skolen | På flyplassen || <Sales del metro.>
# Los planes de Thiago
El viernes voy a jugar un partido de baloncesto con mi equipo. El sábado no voy a hacer nada: voy a dormir hasta las once. Y el domingo voy a visitar a mi padre. Vamos a cocinar juntos.
N Hva skal Thiago på fredag? | Spille basketkamp | Sove lenge | Besøke faren | Lage mat || <El viernes voy a jugar un partido de baloncesto.>
+Til hvilket klokkeslett skal han sove på lørdag? | 11 || <Voy a dormir hasta las once.>
N Hva skal han og faren gjøre sammen? | Lage mat | Se kamp | Handle klær | Lese || <Vamos a cocinar juntos.>
S Thiago tiene planes el domingo. | Sant || Han skal besøke faren sin.
# Una oferta
¡Atención, clientes! Solo hoy, todas las chaquetas cuestan treinta euros menos. Y si compras dos camisetas, la tercera es gratis. La tienda cierra a las nueve y media.
N Hva er billigere i dag? | Jakkene | Buksene | Skoene | Skjørtene || <Todas las chaquetas cuestan treinta euros menos.>
+Hvor mange euro billigere er de? | 30 || <Treinta euros menos.>
N Hva får du hvis du kjøper to T-skjorter? | En T-skjorte gratis | Halv pris på en jakke | En handlenett | Ti euro tilbake || <La tercera es gratis> = den tredje er gratis.
N Når stenger butikken? | 21.30 | 20.30 | 19.30 | 21.00 || <A las nueve y media> om kvelden = 21.30.
# ¿Quién es?
Es una chica alta y morena. Lleva el pelo corto y gafas rojas. Hoy lleva una camiseta verde y unos vaqueros. Es muy graciosa, pero en clase casi no habla.
F Hvordan ser jenta ut? | høy ; kort hår ; røde briller | lyst hår ; rød T-skjorte || <Alta, el pelo corto, gafas rojas.> T-skjorta er grønn, og hun er mørk.
N Hvordan er hun? | Morsom | Sint | Lat | Streng || <Graciosa> = morsom.
N Hvordan er hun i timen? | Hun sier nesten ingenting | Hun svarer på alle spørsmål | Hun sovner | Hun kommer for sent || <En clase casi no habla.>
N Hva har hun på beina? | Olabukse | Skjørt | Shorts | Grønn bukse || <Unos vaqueros> = en olabukse.
# Un día en casa de Lucía
Son las ocho de la noche. Mi padre está preparando la cena y mi madre está hablando por teléfono con mi tía. Hugo está jugando en el ordenador, y Churro, nuestro perro, está durmiendo en el sofá. ¿Y yo? Yo estoy intentando estudiar.
N Hva gjør faren? | Lager middag | Snakker i telefonen | Sover | Leser || <Mi padre está preparando la cena.>
N Hvem snakker moren med? | Tanta til Lucía | Læreren | Bestemoren | Hugo || <Con mi tía.>
N Hvem sover i sofaen? | Hunden | Hugo | Faren | Lucía || <Churro, nuestro perro, está durmiendo en el sofá.>
N Hva prøver Lucía på? | Å lese lekser | Å sove | Å spille | Å lage mat || <Estoy intentando estudiar> = jeg prøver å lese lekser.
# La nueva alumna
Os presento a Valeria. Viene de Chile y tiene catorce años. Vive en Sevilla desde septiembre con sus padres y sus dos hermanos mayores. Le gustan los caballos y toca la batería. No le gusta mucho el calor de Sevilla.
N Hvor kommer Valeria fra? | Chile | Peru | Spania | Mexico || <Viene de Chile.>
N Hvilket instrument spiller hun? | Trommer | Gitar | Piano | Fiolin || <La batería> = trommesett.
N Hva sies om de to søsknene? | De er eldre enn henne | De er yngre enn henne | De bor i Chile | De spiller i band || <Sus dos hermanos mayores> = de to eldre søsknene hennes. <Hermanos> kan være to brødre, eller en bror og en søster.
N Hva liker hun ikke så godt? | Varmen | Hester | Skolen | Musikken || <No le gusta mucho el calor.>`);
const lyttOpp = (r, n) => { const x = r.av(vindu(LYTT, n, 8, .6)), s = r.av(x.sp); return { ...s, sp: `Hør opptaket. ${s.sp}`, ...hor(x.tekst), hint: s.type === "tall" ? "Hør en gang til, og skriv ned tallene du hører." : "Hør en gang til. Du trenger ikke å forstå alt, bare det det blir spurt om." }; };
// Ord som likner: hør forskjellen
const LIKT = parbank(`pero = perro
caro = carro
hambre = hombre
pelo = perro
peso = beso
dos = doce
sesenta = setenta
cuatro = cuarto
niño = nido
mesa = misa
ojo = oro
jugo = juego
tres = trece
sueño = suelo
coche = noche
cocina = vecina
libre = libro
ciudad = cuidado
viaje = viejo
puerta = puerto
nuevo = nueve
calor = color
lluvia = llave`);
const LNB = { pero: "men", perro: "hund", caro: "dyr", carro: "bil eller vogn", hambre: "sult", hombre: "mann", pelo: "hår", peso: "vekt", beso: "kyss", dos: "to", doce: "tolv", sesenta: "seksti", setenta: "sytti", cuatro: "fire", cuarto: "rom eller fjerdedel", niño: "gutt", nido: "reir", vino: "vin", vine: "jeg kom", mesa: "bord", misa: "messe", ojo: "øye", oro: "gull", pollo: "kylling", polo: "pol", jugo: "juice", juego: "spill", tres: "tre", trece: "tretten", sueño: "drøm", suelo: "gulv", coche: "bil", noche: "natt", cocina: "kjøkken", vecina: "nabo (kvinne)", libre: "ledig", libro: "bok", ciudad: "by", cuidado: "forsiktighet", viaje: "reise", viejo: "gammel", puerta: "dør", puerto: "havn", nuevo: "ny", nueve: "ni", calor: "varme", color: "farge", lluvia: "regn", llave: "nøkkel" };
const likt = (r, n) => { const p = r.bland(r.av(vindu(LIKT, n, 14))), [a, b] = p; return V("Hør ordet. Hva betyr det?", LNB[a], [LNB[b], ...andre(r, Object.values(LNB), [LNB[a], LNB[b]], 1)], `Du hørte <${a}> (${LNB[a]}). Det likner på <${b}> (${LNB[b]}).`, { ...hor(a), hint: "Spill ordet sakte, og hør på hver stavelse." }); };
const likSkriv = (r, n) => { const p = r.bland(r.av(vindu(LIKT, n, 14))), [a, b] = p; return TE("Hør ordet, og skriv det.", [a], `<${stor(a)}> betyr ${LNB[a]}. Ikke forveksle det med <${b}> (${LNB[b]}).`, { ...hor(a, `Skriv det spanske ordet for «${LNB[a]}». Det begynner på «${a.slice(0, 2)}» og har ${[...a].length} bokstaver.`), hint: `Det betyr «${LNB[a]}».` }); };
const tlfSi = t => t.split(" ").map(x => T_(+x)).join(", "), tlf = (r, n) => { const nr = () => `6${r.hel(0, 9)}${r.hel(0, 9)} ${r.hel(10, 99)} ${r.hel(10, 99)} ${r.hel(10, 99)}`, a = nr(), [p, q, s, t] = a.split(" "), siffer = p.split("").map(x => T_(+x)).join(", "), tekst = `${siffer}, ${[q, s, t].map(x => T_(+x)).join(", ")}`, bytt = x => x[0] === x[1] ? String((+x + 10 - 10) % 90 + 10) : x[1] === "0" ? String(+x + 1) : x[1] + x[0]; const f = [`${p} ${bytt(q)} ${s} ${t}`, `${p} ${q} ${bytt(s)} ${t}`, `${p} ${q} ${s} ${bytt(t)}`].filter((x, i, l) => x !== a && l.indexOf(x) === i); return n < 4 ? V("Hør telefonnummeret. Hvilket er det?", a, f, `<${tekst}> = ${a}`, { ...hor(tekst), hint: "De tre første leses ett og ett, resten to og to." }) : { type: "tekst", sp: "Hør telefonnummeret, og skriv det med sifre.", ...hor(tekst), haand: false, svar: [a, a.replace(/ /g, ""), a.replace(/ /g, "").replace(/(\d{3})(?=\d)/g, "$1 ")], losning: `<${tekst}> = ${a}`, hint: "De tre første leses ett og ett, resten to og to. Skriv mens du hører." }; };
const klHor = (r, n) => { const h = r.hel(1, 12), m = r.av(n < 3 ? [0, 15, 30, 45] : [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), s = F.es.klokka(h, m) + ".", kl = (a, b) => `${a}.${String(b).padStart(2, "0")}`, f = [...new Set([kl(h % 12 + 1, m), kl(h, (60 - m) % 60 || 30), kl((h + 10) % 12 + 1, m)])].filter(x => x !== kl(h, m)); return V("Hør. Hva er klokka?", kl(h, m), f, `<${s}> = ${kl(h, m)}. ${m === 30 ? "<Y media> er halv **etter** den hele timen. <Las dos y media> er halv tre." : m > 30 ? "<Menos> trekkes fra den neste hele timen." : ""}`, { ...hor(s), hint: "<Y> legger til, <menos> trekker fra." }); };
const LYB = bank(`¿Puedes hablar más [despacio|rápido|alto], por favor? | Kan du snakke saktere? (til en venn) | <Despacio> = sakte. <Más despacio> = saktere.
No [oigo|como|abro]@oír bien. | Jeg hører ikke godt. | <Oír> (høre): <yo oigo>.
El concierto empieza a las [nueve|nuevo|noche]. | Konserten begynner klokka ni. | <Nueve> = ni. <Nuevo> = ny. <Noche> = natt.
Mi número es el [seis|sesenta|siete], cero, tres. | Nummeret mitt er seks, null, tre. | <Seis> = 6, <siete> = 7, <sesenta> = 60.
Nos vemos el [jueves|juego|viernes] por la tarde. | Vi sees på torsdag ettermiddag. | <Jueves> = torsdag, <viernes> = fredag.
Tengo [hambre|hombre|hambres]. ¿Comemos? | Jeg er sulten. Skal vi spise? | <Hambre> = sult. <Hombre> = mann.
¿Cómo se [escribe|escriba|escucha] tu apellido? | Hvordan skrives etternavnet ditt? | <¿Cómo se escribe?> = hvordan skrives det?
El museo está [cerrado|cerrada|cerca] los lunes. | Museet er stengt på mandager. | <Cerrado> = stengt. <Cerca> = i nærheten.
¿Puede [repetir|repite|pedir] el precio, por favor? | Kan De gjenta prisen? | Etter <puede> står infinitiv: <repetir>.
La farmacia está en el número [quince|cinco|cincuenta]. | Apoteket er i nummer femten. | <Cinco> = 5, <quince> = 15, <cincuenta> = 50.
Perdona, no te [entiendo|entiende|enciendo]. | Beklager, jeg forstår deg ikke. | <Entender>: <yo entiendo>. <Enciendo> = jeg slår på.
Hay que [cruzar|cruzan|crucero] el puente. | Man må gå over broa. | Etter <hay que> står infinitiv.
Vivo en el [tercer|tres|tercero] piso. | Jeg bor i fjerde etasje. | <Tercero> mister <-o> foran et hankjønnsord. I Spania heter bakkeplanet <la planta baja>, så <el tercer piso> er tre trapper opp.
Mi cumpleaños es el [doce|dos|diez] de mayo. | Bursdagen min er 12. mai. | <Dos> = 2, <doce> = 12, <diez> = 10.`, {}, "Hør setningen i hodet, og se hva som gir mening.");
ferd({ id: "es9-lytt", kap: "Lese, lytte, snakke og skrive", navn: "Lytte", ikon: "🎧", om: "Beskjeder, tall, klokkeslett og ord som likner.",
  rask: (r, n) => { const [a, b] = r.bland(r.av(vindu(LIKT, n, 14))); return { q: `<${a}>`, svar: LNB[a], feil: [LNB[b], ...andre(r, Object.values(LNB), [LNB[a], LNB[b]], 2)] }; },
  forklar: () => [
    { t: "Spansk høres fort ut, fordi ordene henger sammen. <¿Qué vas a hacer?> høres omtrent ut som ett langt ord. Det er ikke du som er treg, og det går over med øving." },
    { t: "**Før du lytter:** les spørsmålet. Da vet du om du skal vente på et tall, et sted eller et navn.", f: tab([["Spørsmålet", "Lytt etter"], ["¿Cuándo?", "<a las …, el lunes, mañana>"], ["¿Dónde?", "<en, cerca de, al lado de>"], ["¿Cuánto?", "tall og <euros, pesos>"], ["¿Por qué?", "<porque …>"]].map((x, i) => i ? [`<${x[0]}>`, x[1]] : x)) },
    { t: "**Mens du lytter:** ikke stopp ved ordet du ikke kjenner. Mens du grubler på det, går tre andre forbi. Første gang hører du hva det handler om. Andre gang finner du svaret." },
    { t: "Noen lyder skiller ord. Lang, rullende <rr> eller kort <r>: <perro> (hund) og <pero> (men). Hold også øye med tallene: <sesenta> er 60, <setenta> er 70.", f: tab([["Hør", "Betyr", "Ikke forveksle med"], ["<pero>", "men", "<perro> (hund)"], ["<hambre>", "sult", "<hombre> (mann)"], ["<doce>", "tolv", "<dos> (to)"], ["<nueve>", "ni", "<nuevo> (ny)"]]) },
    { t: "I Latin-Amerika og deler av Sør-Spania uttales <c> foran e og i, og <z>, som <s>. I Buenos Aires og området rundt høres <ll> og <y> ut omtrent som «sj». Det er helt vanlig spansk, bare fra et annet sted." }
  ],
  oppgave: grader([[lyttOpp, lyttOpp, likt, klHor, tlf], [lyttOpp, lyttOpp, likt, klHor, tlf], [lyttOpp, lyttOpp, likt, klHor, B.diktat(LYB), tlf], [lyttOpp, lyttOpp, likSkriv, klHor, B.diktat(LYB), tlf], [lyttOpp, lyttOpp, likSkriv, B.diktat(LYB), B.diktat(LYB), tlf]]) });

/* ---------- Samtale ---------- */
const SA_S = samtaler(`Lucía treffer Jonas på gata. :: Lucía: ¡Hola! ¿Qué tal? / Jonas: … || Bien, ¿y tú? | Soy de Oslo, ¿y tú? | Tengo quince, ¿y tú? || <¿Qué tal?> = hvordan går det?
Læreren møter moren til Hugo. :: Profesora: Buenos días. ¿Es usted la madre de Hugo? / Madre: … || Sí, encantada. | Sí, buenas noches. | Sí, tú eres Hugo. || <Encantada> = hyggelig å møte deg, sagt av en kvinne.
Du skjønte ikke et ord. :: Señor: Tome la segunda a la derecha y siga hasta la rotonda. / Du: … || Perdone, no le he entendido. | Perdone, no tengo hambre. | Muchas gracias, igualmente. || <No le he entendido> = jeg forstod Dem ikke. Lær det som et fast uttrykk nå.
Du vet ikke hva noe heter. :: Du: ¿Cómo se dice «skrue» en español? / Lucía: … || Se dice «tornillo». | Se llama Lucía. | Se dice todos los días. || <¿Cómo se dice …?> spør om et ord. <Tornillo> er en skrue.
Du husker ikke ordet for åpner. :: Du: Necesito la cosa para abrir la lata. / Amina: … || ¡Ah, el abrelatas! | ¡Ah, la lata está abierta ya! | ¡Ah, una cosa muy buena! || Når du ikke kan ordet, forklarer du det: <la cosa para …> = tingen til å … <El abrelatas> er boksåpneren.
Mateo forteller om helga. :: Mateo: Este fin de semana voy a escalar una montaña. / Camila: … || ¿De verdad? ¿Con quién? | ¿De nada? ¿Con quién? | ¿De Mateo? ¿Por quién? || <¿De verdad?> = virkelig? Den holder samtalen i gang, og et spørsmål gjør det enda bedre.
Thiago har dårlige nyheter. :: Thiago: Mi gato está muy enfermo. / Lucía: … || Vaya, lo siento mucho. | ¡Enhorabuena! | ¡Que aproveche! || <Lo siento mucho> = så leit. <Enhorabuena> = gratulerer.
Camila har gode nyheter. :: Camila: ¡Voy a tocar en un concierto! / Andrés: … || ¡Qué bien! ¿Cuándo es? | ¡Qué pena! ¿Cuándo es? | ¡Qué asco! ¿Dónde está? || <¡Qué bien!> = så bra! <¡Qué pena!> = så synd! <¡Qué asco!> = æsj!
Jonas er uenig. :: Hugo: El fútbol es el mejor deporte del mundo. / Jonas: … || No estoy de acuerdo. Prefiero el esquí. | No soy de acuerdo. Prefiero el fútbol. | Estoy de acuerdo. Es el peor deporte. || <Estar de acuerdo> = være enig. Den siste sier at han er enig, men mener det motsatte.
På telefonen. :: Señora: ¿Diga? / Jonas: … || Buenas tardes, ¿está Lucía? | Buenas tardes, ¿es Lucía? Soy su casa. | Digo que buenas tardes a la mesa. || I Spania svarer mange <¿Diga?> eller <¿Sí?> I Mexico sier man <¿Bueno?>. <¿Está …?> = er … der?
Hun er ikke hjemme. :: Señora: No, no está. ¿Quieres dejar un mensaje? / Jonas: … || No, gracias. Llamo más tarde. | Sí, gracias. No está. | No, gracias. El mensaje es una carta larga. || <Dejar un mensaje> = legge igjen en beskjed. <Llamo más tarde> = jeg ringer senere.
En eldre mann på bussen. :: Du: … / Señor: Muchas gracias, muy amable. || ¿Quiere sentarse, señor? | ¿Qué quieres, tío? | ¡Siéntate ahí! || Du tilbyr plassen din, og da er <usted> høflig: <quiere>.
Amina vil inn i samtalen. :: Lucía: … y por eso no me gusta el invierno. / Amina: … || Pues a mí me encanta. ¿Por qué no te gusta el frío? | Pues a mí me llamo Amina. ¿Y tú? | Pues por eso, a las tres y media. || <Pues …> er et lite fyllord: «vel, …». Hun sier hva hun mener og spør videre.
Du trenger tid til å tenke. :: Profesora: ¿Qué opinas del texto? / Du: … || A ver… Creo que es interesante. | A ver… Son las dos y cuarto. | A ver… Me gusta el texto porque no me gusta. || <A ver …> = la meg se … Slike ord gir deg tid. <Creo que …> = jeg synes at …
Jonas sier noe rart. :: Jonas: ¡Brrr! Soy muy frío. / Lucía: … || ¿Quieres decir que tienes frío? | ¿Quieres decir que tienes catorce años? | ¿Quieres decir que hace mucho calor? || Når man fryser, sier man <Tengo frío>. <Soy frío> betyr at man er kald og lite vennlig. <¿Quieres decir que …?> = mener du at …?
Dere skal slutte. :: Camila: Bueno, me tengo que ir. / Du: … || Vale, ¡hasta mañana! | Vale, ¿cómo te llamas? | Vale, ¡bienvenida! || <Me tengo que ir> = jeg må gå. Da sier man ha det.
Lucía ber om en tjeneste. :: Lucía: ¿Me dejas tu cargador? / Jonas: … || Claro, toma. | Claro, dame tu cargador. | No, gracias. No quiero nada. || <¿Me dejas …?> = kan jeg låne …? <Toma> = vær så god, her.
Hugo ber om unnskyldning. :: Hugo: Perdona, llego tarde. / Amina: … || No pasa nada. | De nada, gracias. | Buen provecho. || <No pasa nada> = det gjør ingenting.
Moren er skeptisk. :: Madre: ¿Vas a salir así, con este frío? / Hugo: … || Tranquila, mamá, llevo la chaqueta en la mochila. | Tranquila, mamá, el frío va a salir conmigo. | Sí, mamá, la chaqueta tiene mucho frío. || <Así> = sånn, altså kledd på den måten.
Du møter noen fra Argentina. :: Thiago: ¿Vos de dónde sos? / Du: … || Soy de Noruega. | Son dos, gracias. | Voy a Noruega mañana. || <Vos sos> er det samme som <tú eres>. Slik sier man det i Argentina og Uruguay.
Kelneren er travel. :: Camarero: ¿Ya saben qué van a tomar? / Amina: … || Todavía no. Un momento, por favor. | Todavía no. Son las seis de la tarde. | Sí, no sabemos nada de la carta. || <Todavía no> = ikke ennå.
Du vil si ja uten å gjenta deg. :: Mateo: Me gusta mucho el helado de limón. / Du: … || A mí también. | Yo también soy helado. | A mí tampoco. || Til noe positivt med <me gusta> svarer man <a mí también>. <A mí tampoco> brukes når noen sier at de **ikke** liker noe.
Camila liker ikke edderkopper. :: Camila: No me gustan las arañas. / Jonas: … || A mí tampoco. | A mí también. | Yo también arañas. || Hun sier noe med <no>. Er du enig, svarer du <a mí tampoco>.
Dere får besøk. :: Lucía: Mamá, este es Jonas, mi amigo noruego. / Madre: … || Bienvenido, Jonas. Estás en tu casa. | Bienvenida, Jonas. Es mi casa. | Encantado, Jonas. Vete a tu casa. || <Estás en tu casa> = føl deg som hjemme. Jonas er en gutt, så det heter <bienvenido>.`);
const STRAT = parbank(`No entiendo. = Jeg forstår ikke.
¿Puedes repetir? = Kan du si det en gang til?
Más despacio, por favor. = Saktere, takk.
¿Qué significa …? = Hva betyr …?
¿Cómo se dice …? = Hva heter …?
¿Cómo se escribe? = Hvordan skrives det?
A ver … = La meg se …
Pues … = Vel, …
¿De verdad? = Virkelig?
Creo que sí. = Jeg tror det.
Creo que no. = Jeg tror ikke det.
Depende. = Det kommer an på.
No pasa nada. = Det gjør ingenting.
¡Qué pena! = Så synd!
¡Enhorabuena! = Gratulerer!
¿Y tú qué opinas? = Og hva synes du?
Tienes razón. = Du har rett.
Estoy de acuerdo. = Jeg er enig.
Por cierto, … = Forresten, …
O sea, … = Altså, …`);
const STSORT = SO("Når du ikke forstår: ¿Puedes repetir? ; Más despacio, por favor. ; ¿Qué significa eso? ; Perdona, no entiendo. ; ¿Cómo dices? / Når du trenger tid: A ver … ; Pues … ; Es que … ; Un momento … ; Buena pregunta … / Når du vil vise interesse: ¿De verdad? ; ¡Qué bien! ; ¿Y qué más? ; ¡No me digas! ; ¿Y tú qué haces?", "Når passer uttrykket?", "Med disse uttrykkene klarer man en samtale selv om man mangler mange ord.");
const TUUS = SO("Til en venn (tú): ¿Cómo estás? ; ¿Quieres un café? ; ¿Qué piensas? ; Perdona. ; ¿Me ayudas? ; ¿Dónde vives? / Til en eldre fremmed (usted): ¿Cómo está? ; ¿Quiere un café? ; ¿Qué piensa? ; Perdone. ; ¿Me ayuda? ; ¿Dónde vive?", "Hvem snakker du til?", "<Tú>-formene slutter på <-s>. <Usted> bruker samme form som <él> og <ella>. (<Perdona> og <perdone> er omvendt: <perdone> er til <usted>.)", 4);
const SAD = dialoger(`@ To som ikke kjenner hverandre.
Chico: Hola, ¿eres nueva aquí?
Amina: Sí, estoy de intercambio.
Chico: ¿De dónde eres?
Amina: De Noruega, de Oslo.
Chico: ¡Qué guay! ¿Y te gusta Sevilla?
Amina: Mucho, pero hace un calor horrible.
@ En misforståelse.
Lucía: ¿Me dejas un boli?
Jonas: ¿Una bola?
Lucía: No, un boli. Un bolígrafo, para escribir.
Jonas: ¡Ah, vale! Toma.
Lucía: Gracias. Tu español es muy bueno.
Jonas: Bueno, más o menos.
@ På telefonen med Mateos bestemor.
Abuela: ¿Bueno?
Camila: Buenas tardes, señora. ¿Está Mateo?
Abuela: Sí. ¿Quién habla?
Camila: Soy Camila, una amiga.
Abuela: Un momento, mija. ¡Mateo, teléfono!
@ De er uenige om musikk.
Hugo: Esta canción es horrible.
Lucía: ¿Horrible? A mí me encanta.
Hugo: Pues no estoy de acuerdo. Es muy lenta.
Lucía: Es lenta porque es triste.
Hugo: Vale, pero ahora me toca elegir a mí.
@ Thiago mister noe.
Thiago: Perdone, busco una mochila azul.
Señora: ¿Cómo es? ¿Grande o pequeña?
Thiago: Pequeña, con un libro y una botella dentro.
Señora: A ver … ¿Es esta?
Thiago: ¡Sí, es esa! Muchísimas gracias.
Señora: De nada. Hasta luego.
@ Hva skal vi spise?
Mateo: Tengo hambre. ¿Y tú?
Diego: Yo también. ¿Qué te apetece?
Mateo: No sé, algo rápido.
Diego: ¿Unos tacos?
Mateo: ¡Perfecto! Conozco un sitio muy bueno.
Diego: Pues vamos.`);
const SAB = bank(`¿Puedes [repetir|repites|repite]@repetir, por favor? | Kan du gjenta det? (til en venn) | <Poder> + infinitiv. | ¿Puedes repetirlo(,) por favor? ; ¿Lo puedes repetir(,) por favor? ; ¿Me lo repites(,) por favor? ; ¿Puedes repetir eso(,) por favor?
¿Qué [significa|dice|llama] esta palabra? | Hva betyr dette ordet? | <¿Qué significa …?> spør om betydningen. | ¿Qué quiere decir esta palabra?
¿Cómo se [dice|dices|significa] «fjell» en español? | Hva heter «fjell» på spansk? | <¿Cómo se dice …?> = hvordan sier man …? <Fjell> er <montaña>.
[Creo|Creer|Crees]@creer que es una buena idea. | Jeg synes det er en god idé. | <Creo que …> = jeg tror eller synes at … | (Yo) {creo/pienso} que es una buena idea ; Me parece (que es) una buena idea
No [estoy|soy|tengo] de acuerdo contigo. | Jeg er ikke enig med deg. | <Estar de acuerdo> = være enig. | (Yo) no estoy de acuerdo contigo
A mí [también|tampoco|además] me gusta. | Jeg liker det også. | <También> = også. <Tampoco> = heller ikke. | (A mí) también me gusta ; También me gusta a mí
A mí [tampoco|también|nunca] me gusta. | Jeg liker det heller ikke. | <Tampoco> = heller ikke. Det står i stedet for <no>. | (A mí) tampoco me gusta ; (A mí) no me gusta tampoco
¿Quieres [dejar|dejas|deja]@dejar un mensaje? | Vil du legge igjen en beskjed? (til en venn) | <Querer> + infinitiv.
Perdone, ¿[tiene|tienes|tengo]@tener hora? | Unnskyld, har De klokka? (til en voksen du ikke kjenner) | <Perdone> viser at vi bruker <usted>: <tiene>. | Perdone, ¿{tiene (la) hora/qué hora es}? ; Disculpe, ¿{tiene (la) hora/qué hora es}?
¿Me [dejas|dejo|dejar]@dejar tu lápiz? | Kan jeg låne blyanten din? (til en venn) | <¿Me dejas …?> = ordrett «lar du meg …?» I Latin-Amerika sier man oftere <¿Me prestas …?> | ¿Me {dejas/prestas/puedes dejar/puedes prestar} {tu/el} lápiz?
Tienes [razón|verdad|correcto]. | Du har rett. (til en venn) | <Tener razón> = ha rett. | (Tú) tienes razón
¡Qué [interesante|interesa|interés más]! | Så interessant! | <¡Qué> + adjektiv<!> = så …!
Lo [siento|sento|siente], no lo sé. | Beklager, jeg vet ikke. | <Lo siento> = jeg beklager. | Lo siento, no sé
Llamo más [tarde|tardes|después de]. | Jeg ringer senere. | <Más tarde> = senere. | {Llamo/Te llamo/Voy a llamar} {más tarde/luego/después}`, {}, "Hva vil personen oppnå med setningen?");
ferd({ id: "es9-samtale", kap: "Lese, lytte, snakke og skrive", navn: "Samtaler", ikon: "💬", om: "Hold samtalen i gang, også når du mangler ord.",
  rask: (r, n) => { const l = vindu(STRAT, n, 12), x = r.av(l); return { q: `<${x[0]}>`, svar: x[1], feil: andre(r, l.map(y => y[1]), x[1]) }; },
  forklar: () => [
    { t: "Du kommer til å stå fast. Det gjør alle. Forskjellen er om du har en setning klar når det skjer.", f: tab([["Spansk", "Norsk"], ["<Perdona, no entiendo.>", "Beklager, jeg forstår ikke."], ["<¿Puedes hablar más despacio?>", "Kan du snakke saktere?"], ["<¿Qué significa «cargador»?>", "Hva betyr «cargador»?"], ["<¿Cómo se dice … en español?>", "Hva heter … på spansk?"]]) },
    { t: "Mangler du ordet, **forklar det**: <la cosa para …> (tingen til å …), <el sitio donde …> (stedet der …), <es como …> (det er som …).", f: prat([["Jonas", "Necesito la cosa para cortar papel."], ["Lucía", "¿Las tijeras?"], ["Jonas", "¡Eso! Las tijeras."]]) },
    { t: "Kjøp deg tid med fyllord i stedet for «øøø»: <Pues …> (vel), <A ver …> (la meg se), <Es que …> (det er det at …)." },
    { t: "Svar med mer enn ja og nei: si noe eget, og spør tilbake med <¿Y tú?>", f: prat([["Camila", "¿Te gusta el baloncesto?"], ["Amina", "Sí, juego los martes. ¿Y tú?"], ["Camila", "Prefiero la bici."]]) },
    { t: "Er du enig? Til noe positivt sier du <Yo también> eller <A mí también>. Til noe med <no> sier du <Yo tampoco> eller <A mí tampoco>.", f: tab([["Noen sier", "Du er enig"], ["<Tengo hambre.>", "<Yo también.>"], ["<Me gusta el mar.>", "<A mí también.>"], ["<No como carne.>", "<Yo tampoco.>"], ["<No me gusta el frío.>", "<A mí tampoco.>"]]) },
    { t: "Skal du være formell? Mange unge i Spania sier <tú> til nesten alle. Til eldre folk du ikke kjenner, er <usted> tryggest. I deler av Colombia brukes <usted> også mellom venner." }
  ],
  oppgave: grader([[replikk(SA_S), replikk(SA_S), PA(STRAT, "Hva betyr uttrykkene?"), STSORT, TUUS], [replikk(SA_S), replikk(SA_S), PA(STRAT, "Hva betyr uttrykkene?", 5), STSORT, samtaleRekke(SAD), B.fyll(SAB)], [replikk(SA_S), TUUS, samtaleRekke(SAD), B.hull(SAB), B.fyll(SAB), STSORT], [replikk(SA_S), samtaleRekke(SAD), B.hull(SAB), B.rett(SAB), B.bygg(SAB)], [replikk(SA_S), B.skriv(SAB), B.rett(SAB), B.diktat(SAB), samtaleRekke(SAD)]]) });

/* ---------- Snakke ----------  «oppgave | det som sies | norsk | ting å høre etter ; …». ! foran: teksten er skjult til eleven har prøvd selv */
const SNK = L(`Hør, og si det høyt. | Me levanto a las siete y me ducho. | Jeg står opp klokka sju og dusjer. | Trykket ligger på <van> i <levanto> ; <Y> høres ut som i ; Du sier <ducho> med «tsj»
Hør, og si det høyt. | Quiero una botella de agua, por favor. | Jeg vil ha en flaske vann, takk. | <Quiero> begynner med k-lyd ; <Botella> har j-lyd, ikke l ; Stemmen går ned til slutt
Hør, og si det høyt. | ¿Dónde está la estación de tren? | Hvor er jernbanestasjonen? | Trykket ligger på siste stavelse i <está> og <estación> ; <Estación> begynner med e, ikke rett på st ; Første stavelse i <dónde> er sterkest
Hør, og si det høyt. | El perro de Roberto corre por el parque. | Hunden til Roberto løper i parken. | <Rr> i <perro> og <corre> ruller ; Den første r-en i <Roberto> ruller også ; R-en i <por> og <parque> er kort og ruller ikke
Hør, og si det høyt. | Hoy hace mucho calor en Sevilla. | I dag er det veldig varmt i Sevilla. | H er stum i <hoy> og <hace> ; <Sevilla> har j-lyd ; <Mucho> har «tsj»
Hør, og si det høyt. | Me duele la garganta y tengo fiebre. | Jeg har vondt i halsen og har feber. | <Duele> har to stavelser: due-le ; G i <garganta> er som i norsk «gå», ikke som j ; Du trekker ikke pusten midt i setningen
Hør, og si det høyt. | Gira a la izquierda y sigue todo recto. | Sving til venstre og gå rett fram. | <Gira> begynner med hveselyden i <j>, som ch i tysk «ach» (en h godtas også) ; <Izquierda> har k-lyd og ie ; <Sigue> uttales «sige», med hard g
Hør, og si det høyt. | La jirafa bebe jugo de naranja en julio. | Sjiraffen drikker appelsinjuice i juli. | J er en hveselyd bakerst i munnen, som ch i tysk «ach» ; Lyden er lik i <jirafa, jugo, naranja> og <julio> ; Vokalene er korte og klare
Hør, og si det høyt. | ¿Puedo pagar con tarjeta? | Kan jeg betale med kort? | <Puedo> har to stavelser: pue-do ; J i <tarjeta> er en hveselyd bakerst i munnen, ikke norsk j ; Stemmen går opp til slutt
Hør, og si det høyt. | Nos vemos a las ocho en la plaza. | Vi sees klokka åtte på torget. | V i <vemos> høres nesten ut som b ; <Ch> i <ocho> høres ut som «tsj» ; Z i <plaza> er lespelyd eller s, begge er riktige
Hør, og si det høyt. | Llueve mucho y no llevo paraguas. | Det regner mye, og jeg har ikke med paraply. | <Llueve> og <llevo> begynner med j-lyd ; Trykket ligger på gua i <paraguas> ; V høres nesten ut som b
Hør, og si det høyt. | Mañana voy a comprar una camiseta verde. | I morgen skal jeg kjøpe en grønn T-skjorte. | Ñ i <mañana> er som «nj» ; <Voy a> glir sammen ; <Verde> begynner nesten med b
Hør, og si det høyt. | Estoy buscando una chaqueta azul. | Jeg ser etter en blå jakke. | <Estoy> begynner med e ; <Chaqueta> har «tsj» først og k-lyd i midten ; Trykket ligger på siste stavelse i <azul>
Hør, og si det høyt. | Mi hermano es más alto que yo. | Broren min er høyere enn meg. | H er stum i <hermano> ; <Que> er k + e, uten u ; Ordene henger sammen
Hør, og si det høyt. | Tres tristes tigres tragan trigo en un trigal. | Tre triste tigere sluker hvete på en hveteåker. (en spansk tungekrøll) | T og r kommer rett etter hverandre ; Du klarer det sakte før du prøver fort ; Vokalene er like korte hele veien
Hør, og si det høyt. | Perdone, ¿puede repetir más despacio? | Unnskyld, kan De gjenta saktere? | <Perdone> og <puede> er til <usted> ; <Despacio> har lespelyd eller s ; Stemmen går opp til slutt
! Hva ville du sagt? Du er på kafé og vil ha noe å drikke og noe å spise. | Quisiera un zumo de naranja y un bocadillo, por favor. | Jeg vil gjerne ha en appelsinjuice og en baguett, takk. | Jeg brukte <quisiera>, <quiero> eller <para mí> ; Jeg sa både drikke og mat ; Jeg var høflig
! Du har gått deg bort. Spør en voksen om veien til museet. | Perdone, ¿cómo se va al museo? | Unnskyld, hvordan kommer man til museet? | Jeg begynte høflig, for eksempel med <perdone> ; Jeg sa <al museo> eller <el museo> ; Det hørtes ut som et spørsmål
! Fortell når du står opp og hva du gjør etterpå. | Me levanto a las siete, me ducho y desayuno. | Jeg står opp klokka sju, dusjer og spiser frokost. | Jeg sa et klokkeslett med <a las> eller <a la> ; Jeg brukte <me> foran <levanto> ; Jeg sa minst tre ting
! Ring og avbestill treningen fordi du er syk. | Hola, soy Amina. No puedo ir hoy. Estoy enferma y tengo fiebre. | Hei, det er Amina. Jeg kan ikke komme i dag. Jeg er syk og har feber. | Jeg sa hvem jeg er ; Jeg sa at jeg ikke kan komme ; Jeg ga en grunn med <estoy> eller <tengo>
! Fortell hva du skal gjøre i helga. | El sábado voy a jugar un partido y el domingo voy a descansar. | På lørdag skal jeg spille en kamp, og på søndag skal jeg hvile. | Jeg brukte <voy a> + infinitiv ; Jeg nevnte to dager ; Jeg sa <el sábado>, ikke «en sábado»
! Beskriv hva du har på deg akkurat nå. | Llevo unos vaqueros azules y una sudadera gris. | Jeg har på meg en blå olabukse og en grå hettegenser. | Jeg brukte <llevo> ; Fargen kom etter plagget ; Fargen passet til kjønn og tall
! Fortell om været der du bor i dag. | Hoy está nublado y hace viento, pero no llueve. | I dag er det overskyet og det blåser, men det regner ikke. | Jeg brukte <hace>, <hay> eller <está> riktig ; Jeg sa minst to ting om været ; Jeg sa <hace>, ikke <es>, om kulde og varme
! Inviter en venn på kino, og foreslå et klokkeslett. | ¿Quieres ir al cine el viernes? La película empieza a las ocho. | Vil du gå på kino på fredag? Filmen begynner klokka åtte. | Jeg brukte <¿quieres …?> eller <¿vamos …?> ; Jeg sa <al cine> ; Jeg sa dag og klokkeslett
! Si nei til en invitasjon på en hyggelig måte. | Lo siento, no puedo. Tengo que estudiar. ¿Quedamos el sábado? | Beklager, jeg kan ikke. Jeg må lese. Skal vi møtes på lørdag? | Jeg beklaget ; Jeg ga en grunn ; Jeg foreslo noe annet
! Fortell om rommet ditt: hva er det der, og hvor er tingene? | En mi habitación hay una cama y un escritorio. El ordenador está encima del escritorio. | På rommet mitt er det en seng og et skrivebord. PC-en står på skrivebordet. | Jeg brukte <hay> om det som finnes ; Jeg brukte <está> om hvor noe er ; Jeg brukte en stedspreposisjon
! Sammenlikn deg selv med noen i familien. | Soy más alta que mi madre, pero mi madre es más paciente que yo. | Jeg er høyere enn moren min, men moren min er mer tålmodig enn meg. | Jeg brukte <más … que>, <menos … que> eller <tan … como> ; Adjektivet passet til personen ; Jeg sa minst én hel setning
! Suppa di er kald. Si fra til kelneren på en høflig måte. | Perdone, la sopa está fría. ¿Me trae otra, por favor? | Unnskyld, suppa er kald. Kan De komme med en ny? | Jeg begynte med <perdone> ; Jeg brukte <está>, ikke <es> ; Jeg ba om det jeg ville ha
! Forklar hva en paraply er uten å bruke ordet <paraguas>. | Es una cosa para no mojarse cuando llueve. | Det er en ting for å ikke bli våt når det regner. | Jeg brukte <es una cosa para …> eller <es como …> ; En annen ville gjettet riktig ; Jeg sa ikke ordet på norsk eller engelsk
! Presenter en venn: navn, alder, hvor personen bor og hva hen liker. | Esta es mi amiga Camila. Tiene catorce años, vive en Bogotá y le gusta la bici. | Dette er venninnen min Camila. Hun er fjorten år, bor i Bogotá og liker å sykle. | Jeg brukte <este es> eller <esta es> ; Jeg brukte <tiene>, <vive> og <le gusta> ; Jeg sa minst tre ting
! Fortell hva folk rundt deg holder på med akkurat nå. | Mi hermano está jugando y mi padre está cocinando. | Broren min spiller, og faren min lager mat. | Jeg brukte <está> + <-ando> eller <-iendo> ; Jeg fortalte om minst to personer ; Vokalene var tydelige
! Kjøp en tur-retur-billett til Sevilla, og spør når toget går. | Un billete de ida y vuelta a Sevilla, por favor. ¿A qué hora sale el tren? | En tur-retur-billett til Sevilla, takk. Når går toget? | Jeg sa <ida y vuelta> ; Jeg sa <por favor> ; Jeg spurte med <¿a qué hora?> eller <¿cuándo?>`).map(x => { const [sp, svar, betyr, s] = del(x), skjul = sp[0] === "!"; return { sp: skjul ? sp.slice(1).trim() : sp, svar, betyr, s: s.split(" ; ").map(y => y.trim()), skjul }; });
const SNH = SNK.filter(x => !x.skjul), SNE = SNK.filter(x => x.skjul), sno = x => ({ type: "snakk", sp: x.sp, svar: x.svar, betyr: x.betyr, sjekk: x.s, ...(x.skjul ? { skjul: true } : {}), losning: `<${x.svar}> = ${x.betyr}` });
const siDet = (r, n) => sno(r.av(vindu(SNH, n, 12))), siEget = (r, n) => sno(r.av(vindu(SNE, n, 11)));
const siTall = (r, n) => { const x = tallNaa(r, n); return { type: "snakk", sp: `Si tallet høyt på spansk: ${tall(x)}`, svar: T_(x), skjul: true, sjekk: ["Jeg sa tallet uten å stoppe midt i", "Alle delene var med: tusener, hundrere, tiere og enere", "<Y> kom bare mellom tiere og enere"], losning: `${tall(x)} = <${T_(x)}>` }; };
const tallNaa = (r, n) => n < 3 ? r.hel(31, 199) : n < 5 ? r.hel(200, 999) : r.hel(1001, 9999);
const siKlokka = (r, n) => { const h = r.hel(1, 12), m = r.av(n < 3 ? [0, 15, 30, 45] : [5, 10, 20, 25, 35, 40, 50, 55]), s = F.es.klokka(h, m) + "."; return { type: "snakk", sp: "Hva er klokka? Si det høyt på spansk.", fig: F.klokke(h % 12 || 12, m), svar: s, skjul: true, sjekk: ["Jeg brukte <es la una> eller <son las …>", "Jeg brukte <y> til og med halv, og <menos> etter halv", "Det gikk uten å telle på fingrene"], losning: `<${s}>${m > 30 ? " I Latin-Amerika sier mange det med <para> i stedet for <menos>, for eksempel <diez para las tres>." : ""}` }; };
const svarHoyt = (r, n) => { const x = r.av(vindu(SA_S.filter(y => y.l[1][1] === "…" && y.l[0][0] !== "Du"), n, 14)), [hvem0, rep1] = x.l[0], hvem = { Señor: "Mannen", Señora: "Damen", Camarero: "Kelneren", Madre: "Moren", Padre: "Faren", Profesora: "Læreren", Profesor: "Læreren" }[hvem0] || hvem0; return { type: "snakk", sp: `${x.om} ${hvem} sier: <${rep1}> Svar høyt, med dine egne ord.`, svar: x.svar, betyr: "et mulig svar", skjul: true, sjekk: ["Svaret passer til det som ble sagt", "Jeg svarte med mer enn ett ord", "Jeg sa det uten å lese opp fra skjermen"], losning: [{ t: `Et mulig svar: <${x.svar}>` }, { t: x.h }] }; };
ferd({ id: "es9-snakk", kap: "Lese, lytte, snakke og skrive", navn: "Snakke", ikon: "🗣️", uprovd: true, om: "Si det høyt, ta opp deg selv og sammenlikn.",
  forklar: () => [
    { t: "Man lærer å snakke ved å snakke, også alene på rommet med døra igjen. Opptaket blir bare her på siden og forsvinner når du går videre." },
    { t: "**Vokalene** er korte og rene, og det er bare fem: a, e, i, o, u. <U> uttales som norsk o i «bok», og <o> som å i «så», bare kortere." },
    { t: "**Trykket:** Slutter ordet på vokal, n eller s, ligger trykket på nest siste stavelse: <casa, hablan>. Ellers ligger det på siste: <comer, azul>. En aksent overstyrer alt dette: <estación>.", f: tab([["Nest siste", "Siste", "Aksenten bestemmer"], ["<camiseta>", "<azul>", "<estación>"], ["<restaurante>", "<hablar>", "<música>"], ["<levanto>", "<ciudad>", "<autobús>"]]) },
    { t: "**Melodien:** Et spørsmål uten spørreord går opp til slutt: <¿Vienes mañana?> Med spørreord går det gjerne ned: <¿Dónde vives?>" },
    { t: "Når du skal si noe eget: tenk ut to eller tre stikkord, ikke hele setninger. Si det så godt du kan, og se på eksempelet etterpå. Ditt svar kan være annerledes og like bra." }
  ],
  oppgave: grader([[siDet, siDet, siKlokka, siTall], [siDet, siDet, svarHoyt, siKlokka, siTall], [siDet, siEget, svarHoyt, siKlokka], [siEget, siEget, svarHoyt, siTall], [siEget, siEget, svarHoyt, siTall]]) });

/* ---------- Lese ---------- */
const TEK = tekster(`# Me llamo Lucía
Me llamo Lucía Romero y tengo catorce años. Vivo en Sevilla con mis padres, mi hermano Hugo y nuestro perro, Churro. Me levanto a las siete y cuarto, desayuno pan con tomate y voy al instituto a pie. Las clases empiezan a las ocho y media.

Por la tarde tengo entrenamiento de fútbol los lunes y los miércoles. Los viernes voy a clase de flamenco. No soy la mejor de la clase, pero me encanta bailar. Los domingos no hago nada: ese es mi deporte favorito.
% pan con tomate = brød med tomat, entrenamiento = trening, me encanta = jeg elsker
N Hvordan kommer Lucía seg til skolen? | Hun går | Hun sykler | Hun tar buss | Hun blir kjørt || <Voy al instituto a pie.>
N Hvilke dager trener hun fotball? | Mandag og onsdag | Fredag | Tirsdag og torsdag | Søndag || <Los lunes y los miércoles.>
N Hva mener hun med «mi deporte favorito»? | Å gjøre ingenting | Fotball | Flamenco | Å gå til skolen || Det er en spøk: <Los domingos no hago nada: ese es mi deporte favorito.>
S Lucía es la mejor bailarina de la clase. | Galt || Hun sier <No soy la mejor de la clase>.
S A Lucía le gusta bailar. | Sant || <Me encanta bailar.>
T Når begynner timene? Svar med <a las …> | a las ocho y media || <Las clases empiezan a las ocho y media.>
# Un chat de grupo
Lucía: ¿Quedamos mañana para el trabajo de Geografía?
Dani: Yo no puedo. Tengo partido a las cinco.
Pablo: ¿Y el jueves? Yo estoy libre toda la tarde.
Dani: Por mí, perfecto.
Lucía: Vale, el jueves a las cuatro. ¿En la biblioteca o en casa de alguien?
Pablo: En mi casa no, mi abuela está enferma.
Lucía: Entonces en la biblioteca. Pablo, ¿llevas tú el mapa?
Pablo: Sí. Y Dani lleva las galletas.
Dani: ¿Por qué yo?
Lucía: Porque tú siempre te las comes.
% el trabajo = oppgaven, alguien = noen, las galletas = kjeksene
N Hva skal de lage sammen? | En skoleoppgave | En kake | En film | Et lag || <El trabajo de Geografía> = oppgaven i geografi.
N Hvorfor kan ikke Dani i morgen? | Han har kamp | Han er syk | Han skal passe bestemor | Han har mistet kartet || <Tengo partido a las cinco.>
N Når og hvor møtes de? | Torsdag klokka fire på biblioteket | I morgen klokka fem på biblioteket | Torsdag klokka fem hos Pablo | Torsdag klokka fire hos Lucía || <El jueves a las cuatro> og <en la biblioteca>.
N Hvorfor kan de ikke være hos Pablo? | Bestemoren er syk | Det er for lite plass | Han har ikke kart | Katten er borte || <Mi abuela está enferma.>
N Hvorfor må Dani ta med kjeksene? | Fordi det er han som pleier å spise dem opp | Fordi han baker best | Fordi han tapte kampen | Fordi han er den som bor nærmest butikken || <Porque tú siempre te las comes.> = fordi du alltid spiser dem opp.
S Pablo va a llevar el mapa. | Sant || Lucía spør om han tar med kartet, og han svarer <Sí>.
# Normas de la piscina
La piscina abre todos los días de diez de la mañana a ocho de la tarde. Los lunes abre a las doce.

Hay que ducharse antes de entrar en el agua. Hay que llevar gorro. No se puede correr, comer ni entrar con zapatos. Los niños menores de diez años tienen que ir con un adulto.

Entrada: adultos, 5 €. Menores de 16 años, 3 €. Menores de 4 años, gratis.
% las normas = reglene, el gorro = badehetta, menores de = under, un adulto = en voksen
N Når åpner bassenget på mandager? | 12.00 | 10.00 | 20.00 | 08.00 || <Los lunes abre a las doce.>
N Hva må man gjøre før man går i vannet? | Dusje | Spise | Løpe | Betale på nytt || <Hay que ducharse antes de entrar en el agua.>
F Hva er ikke lov? | løpe ; spise ; gå inn med sko | bruke badehette ; dusje || <No se puede correr, comer ni entrar con zapatos.>
+Hva koster det til sammen for én voksen og to på fjorten år? | 11 | euro || 5 + 3 + 3 = 11.
S Un niño de ocho años puede ir solo. | Galt || Barn under ti år må ha med en voksen.
N Hva betyr <Hay que llevar gorro>? | Man må ha badehette | Man kan låne badehette | Det finnes badehetter | Man må ta av seg lua || <Hay que> + infinitiv = man må.
# El tiempo no se equivoca, la gente sí
En Bogotá dicen que hay cuatro estaciones en un solo día. Camila sale de casa a las seis y media con chaqueta, porque hace frío: ocho o nueve grados. A las once hace sol y le sobra la chaqueta. A las dos llueve como si se acabara el mundo, y a las cuatro sale el sol otra vez.

—¿Qué ropa llevas en invierno? —le pregunta Jonas por videollamada.
—¿Invierno? Aquí no hay invierno. La ciudad está cerca del ecuador, pero también está muy alta, a unos dos mil seiscientos metros. Por eso nunca hace mucho calor.
—¿Y qué llevas en la mochila?
—Todo. Paraguas, gafas de sol y una chaqueta.
% las estaciones = årstidene, le sobra = hun trenger ikke lenger, como si se acabara el mundo = som om verden skulle gå under, el ecuador = ekvator
N Hvorfor har Camila jakke om morgenen? | Det er kaldt | Det regner | Det snør | Hun har glemt sekken || <Sale con chaqueta, porque hace frío.>
N Hva menes med «fire årstider på én dag»? | Været skifter hele tida | Det snør hver dag | Dagene er veldig lange | Det er alltid vinter || Kulde, sol, regn og sol igjen på samme dag.
N Hvorfor blir det aldri veldig varmt i Bogotá? | Byen ligger høyt over havet | Byen ligger langt fra ekvator | Det regner hele året | Byen ligger ved havet || <Está muy alta … Por eso nunca hace mucho calor.>
S En Bogotá nieva en invierno. | Galt || Hun sier <Aquí no hay invierno>.
F Hva har Camila i sekken? | paraply ; solbriller ; jakke | badetøy ; støvler || <Paraguas, gafas de sol y una chaqueta.>
R Hvordan er været gjennom dagen? | hace frío / hace sol / llueve / sale el sol otra vez || Klokka halv sju, elleve, to og fire.
# Se busca gato
SE BUSCA. Taco, un gato gris con una oreja blanca. Es pequeño y muy tímido. Lleva un collar rojo con un cascabel.

Está perdido desde el martes. ¿Dónde está? No lo sabemos, pero casi siempre está en el mercado, al lado del puesto de pescado. Le gusta mucho el atún. No le gustan los perros ni los niños que gritan.

Si lo ves, no corras: tiene miedo. Llama a Mateo o a la señora Carmen. Hay recompensa: una bolsa de tamales hechos en casa.
% tímido = sky, el collar = halsbåndet, el cascabel = bjella, el puesto = salgsboden, no corras = ikke løp, la recompensa = finnerlønn, hechos en casa = hjemmelagde
F Hvordan ser Taco ut? | grå ; ett hvitt øre ; liten | svart ; blått halsbånd || <Un gato gris con una oreja blanca. Es pequeño.>
N Hvor er han ofte? | Ved fiskeboden på markedet | Hjemme i sofaen | På skolen | I parken, sammen med hundene || <Casi siempre está en el mercado, al lado del puesto de pescado.>
N Hvorfor skal man ikke løpe? | Fordi katten er redd | Fordi gulvet er glatt | Fordi markedet er stengt | Fordi katten biter || <No corras: tiene miedo.>
N Hva får den som finner ham? | Hjemmelaget mat | Penger | En katt | En boks tunfisk || <Una bolsa de tamales hechos en casa.> Tamales er maisdeig med fyll, dampet i blader.
S A Taco le gustan los perros. | Galt || <No le gustan los perros.>
N Hvilken teksttype er dette? | En etterlysning | En oppskrift | Et reisebrev | En værmelding || <Se busca> = ønskes funnet, altså en etterlysning.
# Una carta de Oslo
Querida Lucía:

¿Cómo estás? Yo estoy bien, pero tengo sueño. Aquí en Oslo es diciembre y el sol sale a las nueve y se va a las tres. Voy al instituto de noche y vuelvo a casa de noche. Mi madre dice que es bonito. Mi madre también dice que el pescado seco es bonito.

Este fin de semana vamos a esquiar. Amina no sabe esquiar muy bien, pero se ríe cuando se cae, y se cae mucho. Después vamos a tomar chocolate caliente.

En febrero voy a ir a Sevilla. ¿Qué ropa necesito? ¿Hace frío? ¿Puedo ir en camiseta?

Un abrazo,
Jonas
% tengo sueño = jeg er trøtt, de noche = i mørket, seco = tørket, esquiar = gå på ski, un abrazo = en klem
N Hvorfor er Jonas trøtt? | Det er mørkt nesten hele døgnet | Han har vært på ski hele helga | Han jobber om natta | Han er syk || Han skriver at han drar til skolen i mørket og kommer hjem i mørket.
N Hva mener Jonas om smaken til moren sin? | Han tuller litt med den | Han er helt enig med henne | Han er sint på henne | Han forstår ikke hva hun sier || Hun synes at tørrfisk er vakkert også. Det er tørr humor.
S Amina se enfada cuando se cae. | Galt || <Se ríe cuando se cae>: hun ler.
N Hva skal de drikke etterpå? | Varm sjokolade | Kaffe | Saft | Te || <Chocolate caliente.>
N Når skal Jonas til Sevilla? | I februar | I desember | I sommer | Til helga || <En febrero voy a ir a Sevilla.>
N Hva vil han vite? | Hva slags klær han trenger | Hva han skal spise | Hvor han skal bo | Hvor mye det koster || <¿Qué ropa necesito?>
# La respuesta de Lucía
Querido Jonas:

¡Qué bien, vienes en febrero! Te cuento: en Sevilla en febrero no hace tanto frío como en Oslo, claro, pero tampoco hace calor. Por el día estamos a diecisiete o dieciocho grados, y por la noche a siete. Los sevillanos llevamos abrigo y bufanda. Los noruegos van en camiseta. Así sabemos quiénes son los turistas.

Un consejo: las casas aquí son más frías que las casas noruegas. Muchas no tienen calefacción. ¡Trae un pijama gordo!

El sábado vamos a ver un partido y el domingo vamos a comer en casa de mi abuela. Mi abuela cree que todos los chicos están demasiado delgados. Vas a comer mucho. No es una pregunta.

Un beso,
Lucía
% te cuento = la meg fortelle, claro = selvfølgelig, un consejo = et råd, la calefacción = oppvarming, gordo = tykk, delgados = tynne
N Hvordan er februar i Sevilla? | Mildere enn i Oslo, men ikke varmt | Kaldere enn i Oslo | Omtrent like varmt som om sommeren | Mye snø || <No hace tanto frío como en Oslo, pero tampoco hace calor.>
N Hvordan kjenner folk igjen turistene? | De går i T-skjorte | De har skjerf | De fryser inne | De spiser mye || <Los noruegos van en camiseta. Así sabemos quiénes son los turistas.>
N Hvorfor bør Jonas ta med en tykk pysjamas? | Husene er kalde | De skal sove ute | Det snør om natta | Bestemor sier det || <Muchas no tienen calefacción.>
N Hva skjer på søndag? | De spiser hos bestemor | De ser en kamp | Jonas skal ta flyet hjem | De går på ski || <El domingo vamos a comer en casa de mi abuela.>
N Hva mener Lucía med <No es una pregunta>? | Han har ikke noe valg | Hun lurer på om han er sulten | Hun vil at han skal spørre | Han må svare på brevet || Bestemor kommer til å gi ham mye mat, enten han vil eller ikke.
S En Sevilla las casas son más calientes que en Noruega. | Galt || <Las casas aquí son más frías que las casas noruegas.>
# Tortilla de patatas
Ingredientes para cuatro personas: seis huevos, cuatro patatas grandes, una cebolla, aceite de oliva y sal.

Primero hay que pelar las patatas y cortarlas en trozos finos. Después hay que freír las patatas y la cebolla en el aceite a fuego lento, unos veinte minutos. En un plato grande, mezclamos los huevos con la sal y ponemos las patatas dentro.

Luego echamos todo en la sartén. Cuando la parte de abajo está hecha, llega el momento difícil: hay que dar la vuelta a la tortilla con un plato. Si sale bien, todos aplauden. Si sale mal, se llama «huevos con patatas» y también está rico.
% pelar = skrelle, freír = steke, a fuego lento = på lav varme, la sartén = stekepanna, dar la vuelta = snu
F Hvilke ingredienser er med? | egg ; poteter ; løk | mel ; ost || <Huevos, patatas, una cebolla, aceite de oliva y sal.>
R Hva er rekkefølgen? | pelar y cortar las patatas / freír las patatas y la cebolla / mezclar los huevos con las patatas / echar todo en la sartén / dar la vuelta a la tortilla || Følg ordene <primero, después, luego>.
N Hva er det vanskelige? | Å snu omeletten | Å skrelle potetene | Å knekke eggene | Å kutte løken || <El momento difícil: hay que dar la vuelta a la tortilla.>
+Hvor mange minutter skal potetene steke? | 20 || <Unos veinte minutos.>
N Hva skjer hvis det går galt? | Man kaller det noe annet og spiser det likevel | Man må kaste alt sammen og begynne helt på nytt | Man bestiller mat | Man kaster det || <Se llama «huevos con patatas» y también está rico.>
S La tortilla española lleva harina. | Galt || Det er ikke mel (<harina>) i lista. En <tortilla> i Mexico er derimot et flatbrød av mais eller hvete.
# El metro de la Ciudad de México
Mateo va al instituto en metro. El metro de la Ciudad de México abre en 1969. Hoy tiene doce líneas, y cada estación tiene un nombre y también un dibujo. Hay una estación con un chapulín, otra con una campana y otra con un pato.

¿Para qué sirven los dibujos? Un dibujo se entiende muy rápido, y no importa qué idioma hablas. Además, muchos dibujos cuentan algo del lugar. «Chapultepec» significa «cerro del chapulín» en náhuatl, un idioma indígena, y por eso el dibujo de esa estación es un chapulín.

A Mateo le gusta dibujar, y tiene un cuaderno con todos los dibujos de su línea. «Es el libro más fácil del mundo», dice. «Puedes leerlo en cualquier idioma.»
% el dibujo = tegningen, el chapulín = gresshoppa, la campana = klokka, el pato = anda, ¿para qué sirven? = hva er de til?, el cerro = høyden, cualquier = hvilket som helst
N Hva har hver stasjon i tillegg til navn? | En tegning | Et nummer | En sang | En egen vakt || <Cada estación tiene un nombre y también un dibujo.>
N Hvorfor er tegningene nyttige? | Alle forstår dem raskt, uansett språk | De gjør at togene går fortere | De er billigere enn vanlige skilt | De viser når neste tog kommer || <Un dibujo se entiende muy rápido, y no importa qué idioma hablas.>
N Hvorfor har Chapultepec en gresshoppe som tegning? | Navnet på stedet handler om gresshopper | Det er mange gresshopper på stasjonen | Tegneren likte insekter | Mateo har tegnet den || <Chapultepec> betyr «gresshoppehøyden» på náhuatl, språket til aztekerne.
+Hvilket år åpnet T-banen? | 1969 || <El metro abre en 1969.> Teksten bruker nåtid om noe som har skjedd. Det gjør man ofte i fortellinger.
N Hvorfor kaller Mateo skriveboka «den letteste boka i verden»? | Alle kan forstå bilder, uansett språk | Den veier nesten ingenting | Den har bare tolv sider | Den er laget for små barn som ikke går på skolen || <Puedes leerlo en cualquier idioma.>
+Hvor mange linjer har T-banen ifølge teksten? | 12 || <Doce líneas.>
S Todas las estaciones tienen el mismo dibujo. | Galt || Én har en gresshoppe, en annen ei klokke og en tredje ei and.
# Mate, la bebida que se comparte
En Buenos Aires ves a gente con un vaso raro y un termo debajo del brazo: en el parque, en la oficina y hasta en el autobús. Están tomando mate.

El mate es una infusión de yerba mate, una planta de Sudamérica. Se bebe con una bombilla, que es un tubo de metal. Muchas veces se comparte. Una persona prepara el mate y lo pasa a los demás. Todos beben del mismo vaso, uno después de otro.

Hay reglas. No se mueve la bombilla. No se tarda mucho. Y si dices «gracias», significa que no quieres más. Muchos turistas dicen «gracias» la primera vez, por educación, y después no entienden por qué nadie les da más mate.
% un termo = en termos, una infusión = en urtedrikk, un tubo = et rør, los demás = de andre, tardar = bruke lang tid, por educación = for å være høflig
N Hva er en <bombilla>? | Et sugerør av metall | En termos | En plante | En kopp || <Una bombilla, que es un tubo de metal.> I Spania betyr <bombilla> en lyspære.
N Hvordan deler man mate? | Alle drikker etter tur av samme kopp | Alle får hvert sitt glass | Den eldste drikker opp alt | Kelneren heller i små kopper || <Todos beben del mismo vaso, uno después de otro.>
N Hva betyr det å si <gracias> når man drikker mate? | At man ikke vil ha mer | At man vil ha mer | At det smaker vondt | At man vil betale for alle sammen || <Significa que no quieres más.>
N Hva er misforståelsen for turistene? | De takker og får ikke mer | De flytter røret og ødelegger det | De tror det er kaffe | De drikker for fort || De sier <gracias> for å være høflige, men det betyr «nei takk, nok».
F Hvilke regler finnes? | ikke flytt på røret ; ikke bruk for lang tid | ikke snakk ; ikke del med andre || <No se mueve la bombilla. No se tarda mucho.>
S La yerba mate es una planta de España. | Galt || Den er fra Sør-Amerika.
# La hora de comer
Amina está de intercambio en Sevilla y tiene un problema: el hambre. En Noruega come a las once y cena a las cinco. En España la familia de Lucía come a las tres y cena a las diez.

El primer día, a la una, Amina ya está mirando la nevera. «¿Tienes hambre?», pregunta Lucía. «Es muy pronto para comer.» A las cinco de la tarde, cuando Amina piensa en la cena, Lucía dice: «¿Merendamos?». La merienda es una comida pequeña: un bocadillo, fruta o un poco de chocolate.

Después de una semana, Amina entiende el sistema. Los españoles no comen tarde. Comen todo el tiempo.
% de intercambio = på utveksling, comer = spise, spise lunsj, la nevera = kjøleskapet, pronto = tidlig, merendar = spise et mellommåltid
N Hva er problemet til Amina? | Hun er sulten fordi de spiser sent | Hun liker ikke maten | Hun får ikke lov til å lage mat | Hun er allergisk || Hun er vant til å spise klokka elleve og fem.
N Når spiser familien til Lucía middag om kvelden? | Klokka ti | Klokka fem | Klokka tre | Klokka åtte || <Cena a las diez.>
N Hva er <la merienda>? | Et lite måltid om ettermiddagen | En lang lunsj | En frokost | En stor middag for hele familien || <Una comida pequeña: un bocadillo, fruta …>
N Hva er konklusjonen til Amina? | At spanjoler spiser hele tida | At spanjoler spiser for lite | At hun vil hjem | At norsk mat er best || <Comen todo el tiempo.> Hun overdriver litt.
S A la una la familia de Lucía ya está comiendo. | Galt || Klokka ett sier Lucía at det er altfor tidlig.
R Hvilke måltider kommer etter hverandre i Spania? | el desayuno / la comida / la merienda / la cena || Frokost, lunsj (ca. klokka to–tre), mellommåltid og middag.
# Vivir a cuatro mil metros
Hay ciudades altas, y después está El Alto, en Bolivia. Está a más de cuatro mil metros, al lado de La Paz. El aire tiene menos oxígeno, y los visitantes se cansan cuando suben una escalera. A muchos les duele la cabeza los primeros días. Los que viven allí no notan nada.

La Paz y El Alto tienen un transporte especial: el teleférico. En lugar de estar en un atasco, la gente vuela por encima de las casas en cabinas de colores. No es solo para turistas: lo usan los trabajadores y los estudiantes todos los días.

Desde arriba se ven los mercados, los campos de fútbol y, al fondo, el Illimani, una montaña con nieve todo el año. Quizás es el viaje al instituto con las mejores vistas del mundo.
% el oxígeno = oksygen, notar = merke, el teleférico = taubanen, en lugar de = i stedet for, al fondo = i bakgrunnen, las vistas = utsikten
N Hvorfor blir besøkende slitne i El Alto? | Det er mindre oksygen i lufta | Det er for varmt midt på dagen | Det er ingen heiser | De får ikke sove || <El aire tiene menos oxígeno.>
N Hva er spesielt med transporten? | Folk tar taubane | Folk sykler overalt | Det går ingen busser | Alt er gratis || <Un transporte especial: el teleférico.>
N Hvem bruker taubanen hver dag, ifølge teksten? | De som skal på jobb og skole | Turister som vil se utsikten over byen | Fjellklatrerne | Bare rike || <Lo usan los trabajadores y los estudiantes todos los días.>
F Hva ser man ovenfra? | markeder ; fotballbaner ; et snødekt fjell | havet ; regnskogen || <Los mercados, los campos de fútbol y el Illimani.>
S A las personas de El Alto les duele la cabeza todos los días. | Galt || Det gjelder besøkende. De som bor der, <no notan nada>.
N Hva er Illimani? | Et fjell | En bydel | En taubane | Et marked || <Una montaña con nieve todo el año.>`);
ferd({ id: "es9-lese", kap: "Lese, lytte, snakke og skrive", navn: "Lese tekster", ikon: "📖", om: "Brev, chat, oppskrifter og korte artikler.", tid: "lese",
  forklar: () => [
    { t: "Du skal ikke oversette teksten ord for ord. Du skal finne ut hva den sier. Det er to forskjellige ting." },
    { t: "**Først:** se på tittelen, avsnittene og teksttypen. Et brev begynner med <Querida …>, en etterlysning med <Se busca>, og en oppskrift har <ingredientes>.", f: F.ark("Se busca gato.\nNombre: Taco.\nColor: gris.", { tittel: "Se busca" }) },
    { t: "**Så:** bruk ordene du kan gratis. Mange likner på norsk eller engelsk.", f: tab([["Spansk", "Likner på"], ["<especial>", "spesiell"], ["<la planta>", "plante"], ["<el transporte>", "transport"], ["<difícil>", "difficult (engelsk)"], ["<la familia>", "familie"]]) },
    { t: "**Pass på de falske vennene.** De likner, men betyr noe annet.", f: tab([["Spansk", "Betyr", "Ikke"], ["<largo>", "lang", "large"], ["<la carpeta>", "mappe", "carpet"], ["<embarazada>", "gravid", "embarrassed"], ["<el vaso>", "glass", "vase"], ["<constipado>", "forkjølet", "constipated"]]) },
    { t: "**Finn verbet** når en setning er vrien. Endelsen sier hvem det handler om, og så faller resten på plass. Ukjente ord kan ofte gjettes ut fra ordene rundt." }
  ], oppgave: (n, r) => lesing(TEK, n < 3 ? 3 : 4)(r, n) });

/* ---------- Skrive ----------  «oppgave | minst antall ord | punkter å sjekke | eksempel». / i eksemplet er ny linje */
const SKR = L(`Skriv tre setninger om hva du gjør om morgenen. | 12 | Verbene står i jeg-formen ; <Me> er med foran de refleksive verbene ; Klokkeslettet har <a las> eller <a la> | Siempre me levanto a las siete. Desayuno pan con queso y también un plátano, pero no tomo leche. Me ducho y voy al instituto en autobús.
Skriv en melding til en venn: foreslå kino på fredag. | 12 | Du har med dag, sted og klokkeslett ; Spørsmålene har <¿> først ; Det er vennlig | Hola, Hugo. ¿Quieres ir al cine el viernes? Quedamos a las seis en la plaza, porque la película empieza a las seis y media. También viene Nerea. ¡Hasta luego!
Skriv hva du har på deg i dag. | 10 | Du bruker <llevo> ; Fargene står etter plaggene ; Fargene passer i kjønn og tall | Hoy llevo unos vaqueros azules, una camiseta blanca y unas zapatillas negras. También llevo dos jerséis, porque hace frío. ¿Y tú?
Skriv en handleliste med åtte ting, og én setning om hva du skal lage. | 12 | Artiklene stemmer, eller du har brukt mengder ; Den siste setningen har <voy a> + infinitiv ; Ordene er riktig skrevet | Huevos, patatas, una cebolla, aceite, sal, pan, tomates y leche. Voy a hacer una tortilla para cuatro personas, porque hoy cocino yo. ¿Tienes hambre?
Beskriv været i dag og i morgen. | 12 | Du bruker <hace, hay> eller <está> riktig ; Om i morgen bruker du <va a> ; Du har minst tre setninger | Hoy está nublado y hace frío. Estamos a dos grados y también hay mucho viento. Mañana va a hacer sol, pero no va a hacer calor.
Skriv en beskjed til læreren: du er syk og kommer ikke. | 14 | Du begynner høflig ; Du sier hva som feiler deg med <tengo, estoy> eller <me duele> ; Du avslutter med navn | Buenos días, profesora: / Hoy no puedo ir a clase, porque estoy enfermo. Tengo fiebre y también me duele la garganta. ¿Tenemos deberes? / Un saludo, / Jonas
Skriv fem setninger om byen eller stedet der du bor. | 22 | Du bruker <hay> om det som finnes ; Du bruker <está> om hvor noe ligger ; Du bruker <es> om hvordan det er | Vivo en un pueblo pequeño. Está cerca del mar. Hay una escuela, una tienda y dos campos de fútbol. No hay cine, pero me gusta, porque siempre es muy tranquilo.
Forklar en venn veien fra skolen til deg. | 16 | Du bruker minst tre av <sigue, gira, toma, cruza> ; Du sier høyre og venstre ; Du sier hvordan huset kjennes igjen | Sigue todo recto y en el semáforo gira a la derecha. Toma la segunda calle a la izquierda. Mi casa es la amarilla y siempre hay dos bicis en la puerta. ¿Vienes a las cinco?
Skriv en samtale på restaurant mellom deg og kelneren, minst seks replikker. | 30 | Du er høflig: <quisiera, por favor> ; Du bestiller både mat og drikke ; Du ber om regningen til slutt | Camarero: Buenas tardes. ¿Qué va a tomar? / Yo: Quisiera una sopa, por favor. / Camarero: ¿Y para beber? / Yo: Agua, pero sin gas. Y dos trozos de pan también. / Camarero: Muy bien. ¿Algo más? / Yo: No, gracias. La cuenta, por favor.
Skriv til en utvekslingselev om planene for helga. | 24 | Du bruker <vamos a> + infinitiv minst to ganger ; Du sier når ting skjer ; Du stiller minst ett spørsmål | ¡Hola, Lucía! El sábado vamos a esquiar y por la noche vamos a ver una película. El domingo vamos a comer a las tres en casa de mi abuela, porque es su cumpleaños. También va a venir mi tío. ¿Te gusta el salmón?
Sammenlikn to ting: buss og sykkel, katt og hund, eller sommer og vinter. | 20 | Du bruker <más … que> eller <menos … que> ; Du bruker <tan … como> minst én gang ; Du sier hva du selv liker best | Los perros son más simpáticos que los gatos, pero los gatos son más tranquilos. Un gato no es tan caro como un perro. Yo prefiero los gatos, porque nunca tienen prisa.
Se for deg en park med minst fire personer. Hva gjør de akkurat nå? | 24 | Du bruker <estar> + gerundio ; <Estar> passer til hvem det er ; Du har med minst fire personer | En el parque hay mucha gente. Una mujer está leyendo. Dos niños están jugando al fútbol. Un señor está durmiendo en un banco y una chica está corriendo. Su perro también está corriendo, pero no tan rápido.
Skriv et brev til Lucía om en vanlig dag i Norge. | 40 | Du begynner med <Querida Lucía:> og avslutter med navnet ditt ; Du bruker minst tre klokkeslett ; Du forklarer én ting som er annerledes enn i Spania | Querida Lucía: / En Noruega las clases empiezan a las ocho y media. Comemos a las once, muy pronto. Después de clase tengo entrenamiento y a las cinco cenamos. En invierno ya es de noche a las cuatro. Siempre me acuesto a las diez, porque me levanto temprano. ¿Y tú? / Un abrazo, / Amina
Skriv en etterlysning etter noe du har mistet: et dyr, en sekk eller en sokk. | 25 | Du beskriver farge og størrelse ; Du sier hvor den pleier å være ; Leseren skjønner hva som skal gjøres | SE BUSCA / Un calcetín verde con rayas blancas. También tiene un agujero. Es viejo, pero lo quiero mucho. Está perdido desde hace tres días. Siempre está debajo de la cama. ¿Dónde está ahora? Si lo ves, llama a Hugo.
Skriv om en person du kjenner godt: utseende, personlighet og hva hen gjør. | 35 | Du bruker <es> om hvordan personen er ; Adjektivene passer til personen ; Du har med noe personen gjør hver uke | Mi abuela se llama Carmen. Es baja y tiene el pelo blanco. Es muy graciosa y un poco cabezota. Los martes juega a las cartas con sus amigas y siempre gana. También cocina mejor que mi padre, pero él no lo sabe.
Skriv en anmeldelse av en restaurant du finner på selv. | 35 | Du sier hva du synes om maten med <está> ; Du sier hvordan stedet er med <es> ; Du gir et råd til leseren | El restaurante Luna es pequeño y muy ruidoso. La sopa está fría, pero la tarta de limón está buenísima. Los camareros son simpáticos y lentos. Mi consejo: hay que ir sin prisa y pedir dos postres, porque los platos nunca llegan a tiempo.
Skriv en dialog der noen ringer og avlyser en avtale. | 35 | Den som ringer, sier hvem det er ; Personen beklager og gir en grunn ; De blir enige om noe nytt | —¿Sí? / —Hola, Lucía, soy Pablo. Lo siento, hoy no puedo ir. / —¿Por qué? ¿Estás enfermo? / —No, tengo que cuidar a mi hermana pequeña porque mis padres trabajan. ¿Quedamos mañana? / —Vale. ¿A las cinco en la plaza? / —Perfecto. ¡Hasta mañana!
Skriv om hva du skal gjøre til sommeren. Bruk minst fem ulike verb. | 35 | Alle planene har <ir a> + infinitiv ; Du bruker tidsord som <en julio, después> ; Du har med minst én grunn med <porque> | En julio voy a trabajar en una tienda porque quiero ahorrar dinero. Después voy a viajar a Bergen con mi primo. También vamos a nadar, pero no mucho, porque el agua está muy fría. En agosto no voy a hacer nada. Voy a dormir hasta las doce.
Skriv reglene for rommet ditt eller klasserommet. Minst fem regler. | 22 | Du bruker <hay que> og <no se puede> ; Verbet etter står i infinitiv ; Minst én regel er morsom | No se puede entrar sin llamar. Hay que quitarse los zapatos. No se puede tocar la guitarra. Hay que cerrar la puerta. También hay que hablar en voz baja, porque el gato siempre duerme aquí.
Skriv en kort artikkel om et land der man snakker spansk. | 45 | Du sier hvor landet ligger med <está> ; Du har med hovedstad, natur og mat ; Du har sjekket faktaene et annet sted | Perú está en Sudamérica, al lado del océano Pacífico. La capital es Lima. En Perú hay playas, selva y montañas muy altas, los Andes. Mucha gente visita Machu Picchu, una ciudad antigua de los incas. El plato más famoso es el ceviche: pescado crudo con limón y cebolla.`).map(x => { const [q, min, s, eks] = del(x); if (!eks) throw new Error("Skriv: " + x); return { q, min: +min, s: s.split(" ; "), eks: eks.replace(/ \/ /g, "\n") }; });
// Den samme oppgaven kan ha et ekstra krav, så den blir en annen neste gang. Eksemplet må selv oppfylle kravet (det tredje leddet er ordene som teller)
const KRAV = [[], ["Bruk ordet <también>.", "<También> er med", "también"], ["Bruk ordet <pero> minst én gang.", "<Pero> er med og viser en motsetning", "pero"], ["Bruk ordet <porque>.", "<Porque> er med, skrevet i ett ord", "porque"], ["Ha med et spørsmål.", "Spørsmålet har både <¿> og <?>", "?"], ["Ha med minst ett tall skrevet med bokstaver.", "Tallet er skrevet med bokstaver", "dos tres cuatro cinco seis siete ocho nueve diez once doce"], ["Bruk ordet <siempre> eller <nunca>.", "<Siempre> eller <nunca> er med", "siempre nunca"]];
const kravOk = (k, eks) => !k[2] || (k[2] === "?" ? eks.includes("?") : eks.toLowerCase().split(/[^a-záéíóúüñ]+/).some(o => k[2].split(" ").includes(o)));
const skrivFritt = (r, n) => { const x = r.av(vindu(SKR, n, 6, .35)), k = r.av(KRAV.filter(k => kravOk(k, x.eks))); return { type: "fri", ...ES, sp: `${x.q} Skriv på spansk, minst ${x.min} ord.${k[0] ? " " + k[0] : ""}`, min: x.min, sjekk: [...x.s, ...(k[1] ? [k[1]] : [])], eksempel: x.eks, hint: "Skriv først en enkel utgave med ord du kan. Les den høyt, og gjør den bedre etterpå." }; };
ferd({ id: "es9-skrive", kap: "Lese, lytte, snakke og skrive", navn: "Skrive egne tekster", ikon: "✍️", uprovd: true, om: "Meldinger, brev, dialoger og korte artikler.",
  forklar: () => [
    { t: "Skriv med ordene du kan, ikke med dem du skulle ønske du kunne. Tenker du hele setningen på norsk først, blir den fort for vanskelig." },
    { t: "Bygg ut litt etter litt.", f: tab([["Steg", "Setning"], ["Kort", "<Voy al cine.>"], ["Med hvem og når", "<Voy al cine con Amina el viernes.>"], ["Med grunn", "<Voy al cine con Amina el viernes porque hay una película noruega.>"], ["Med motsetning", "<… pero ella llega siempre tarde.>"]]) },
    { t: "**Bindeord** gjør at teksten henger sammen.", f: tab([["Spansk", "Norsk", "Spansk", "Norsk"], ["<y>", "og", "<pero>", "men"], ["<porque>", "fordi", "<por eso>", "derfor"], ["<primero>", "først", "<después, luego>", "etterpå"], ["<también>", "også", "<al final>", "til slutt"]]) },
    { t: "**Brev og e-post.** <Querida Lucía:> eller <Querido Mateo:> til venner, med kolon etter navnet. <Estimado señor Romero:> når det er formelt. Avslutt med <Un abrazo> (en klem) eller <Un saludo> (hilsen)." },
    { t: "**Sjekk til slutt:** passer verbet til personen? Passer adjektivet til ordet? Er aksentene på plass, og har spørsmålene <¿> først? Bruker du ordbok eller oversetter på nett, så slå opp ett ord om gangen og sjekk det andre veien også. Kjører du hele teksten gjennom, er det ikke du som har skrevet den." }
  ], oppgave: (n, r) => skrivFritt(r, n) });
}
