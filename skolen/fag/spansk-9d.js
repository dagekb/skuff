/* Skolen: spansk, 9. trinn (del 4). Formatet står i OPPSKRIFT.md, og planen i plan/spansk-9.js. */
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

/* ============================== DER DE SNAKKER SPANSK ============================== */
// Påstander på spansk uten tekst: «påstand | Sant eller Galt || forklaring»
const pastand = t => { const l = L(t).map(x => { const [a, h] = del(x, "||"), [q, s] = del(a); if (!h || !["Sant", "Galt"].includes(s)) throw new Error("Påstand: " + x); return { type: "valg", sp: `Sant eller galt? <${q}>`, valg: ["Sant", "Galt"], svar: s, losning: h, hint: "Pass på at du har forstått hele setningen. Ofte er det ett ord som avgjør." }; }); return (r, n) => r.av(vindu(l, n)); };
// Landene i Latin-Amerika der spansk er hovedspråk: kode | kart | navn på spansk | norsk | hovedstad på spansk
const LATIN = L(`MX | mellomamerika | México | Mexico | Ciudad de México
AR | soramerika | Argentina | Argentina | Buenos Aires
CO | soramerika | Colombia | Colombia | Bogotá
PE | soramerika | Perú | Peru | Lima
CL | soramerika | Chile | Chile | Santiago
CU | mellomamerika | Cuba | Cuba | La Habana
VE | soramerika | Venezuela | Venezuela | Caracas
EC | soramerika | Ecuador | Ecuador | Quito
UY | soramerika | Uruguay | Uruguay | Montevideo
BO | soramerika | Bolivia | Bolivia |
PY | soramerika | Paraguay | Paraguay | Asunción
PA | mellomamerika | Panamá | Panama | Ciudad de Panamá
CR | mellomamerika | Costa Rica | Costa Rica | San José
GT | mellomamerika | Guatemala | Guatemala | Ciudad de Guatemala
DO | mellomamerika | República Dominicana | Den dominikanske republikk | Santo Domingo
HN | mellomamerika | Honduras | Honduras | Tegucigalpa
NI | mellomamerika | Nicaragua | Nicaragua | Managua
SV | mellomamerika | El Salvador | El Salvador | San Salvador`).map(x => { const [k, kart, es, nb, hs] = x.split("|").map(y => y.trim()); return { k, kart, es, nb, hs }; });
const hvor = x => x.kart === "soramerika" ? "Sør-Amerika" : x.k === "MX" ? "Nord-Amerika" : x.k === "CU" || x.k === "DO" ? "Karibia" : "Mellom-Amerika", LMH = LATIN.filter(x => x.hs && !x.hs.startsWith("Ciudad")), skille = (r, x, l, f) => { const sm = l.filter(y => y.kart === x.kart).map(f), a = r.trekk(sm.filter(y => y !== f(x)), 3); return a.length === 3 ? a : andre(r, l.map(f), f(x)); };
const landTrykk = (r, n) => { const x = r.av(vindu(LATIN, n, 9)); return { type: "kart", kart: x.kart, sp: `Trykk på <${x.es}>.`, svar: x.k, losning: `<${x.es}> ligger i ${hvor(x)}.${x.hs ? ` Hovedstaden er <${x.hs}>.` : ""}`, hint: "Begynn med landene du er sikker på, og utelukk dem." }; };
const landMerk = (r, n) => { const x = r.av(vindu(LATIN, n, 9)), fig = F.kart(x.kart, { merk: x.k, farg: [x.k] }); return n < 4 ? V("<¿Qué país es?>", x.es, skille(r, x, LATIN, y => y.es), `Det er <${x.es}>${x.hs ? `, og hovedstaden er <${x.hs}>` : ""}.`, { ...ES, fig, hint: "Se på hvilke land som ligger rundt." }) : TE("<¿Qué país es?> Skriv navnet på spansk.", [x.es, `Es ${x.es}`, ...(x.k === "DO" ? ["la República Dominicana", "Es la República Dominicana"] : [])], `Det er <${x.es}>${x.hs ? `, og hovedstaden er <${x.hs}>` : ""}.`, { fig, hint: `Navnet begynner på «${x.es[0]}».` }); };
const landBy = (r, n) => { const x = r.av(vindu(LMH, n, 8)); return n < 4 ? V(`<¿Cuál es la capital de ${x.k === "DO" ? "la República Dominicana" : x.es}?>`, x.hs, andre(r, LMH.map(y => y.hs), x.hs), `Hovedstaden i ${x.nb} er <${x.hs}>.`, { ...ES, hint: "Stryk først de byene du vet hvor ligger." }) : TE(`Skriv svaret: <¿Cuál es la capital de ${x.k === "DO" ? "la República Dominicana" : x.es}?>`, [x.hs, `Es ${x.hs}`, `La capital es ${x.hs}`, `La capital de ${x.k === "DO" ? "la República Dominicana" : x.es} es ${x.hs}`, ...(x.k === "CL" ? ["Santiago de Chile"] : [])], `Hovedstaden i ${x.nb} er <${x.hs}>.`, { hint: `Byen begynner på «${x.hs.replace(/^La /, "")[0]}».` }); };

/* ---------- Latin-Amerika ---------- */
const LA_G = G(`el país = la nación | land | Argentina es un [país] muy grande. | Argentina er et veldig stort land.
la montaña = el monte | fjell | Los Andes son [montañas] muy altas. | Andes er svært høye fjell.
la isla | øy | Cuba es una [isla] del Caribe. | Cuba er en øy i Karibia.
el volcán | vulkan | Hay un [volcán] activo cerca de la ciudad. | Det er en aktiv vulkan i nærheten av byen.
el desierto | ørken | En el [desierto] casi nunca llueve. | I ørkenen regner det nesten aldri.
la selva = la jungla | jungel = regnskog | En la [selva] viven muchos animales. | Det lever mange dyr i regnskogen.
el río | elv | El Amazonas es un [río] muy largo. | Amazonas er en veldig lang elv.
el lago | innsjø | El [lago] Titicaca está a gran altura. | Titicacasjøen ligger høyt over havet.
la costa | kyst | La [costa] de Chile es muy larga. | Kysten av Chile er veldig lang.
el mar | hav | El [mar] está muy tranquilo hoy. | Havet er veldig rolig i dag.
el bosque | skog | Caminamos por el [bosque]. | Vi går i skogen.
la catarata = la cascada | foss | Las [cataratas] de Iguazú están entre Argentina y Brasil. | Iguazúfossene ligger mellom Argentina og Brasil.
el glaciar | isbre | En el sur de Argentina hay [glaciares] enormes. | Sør i Argentina er det enorme isbreer.
el hielo | is | El [hielo] es azul en algunos lugares. | Isen er blå noen steder.
la frontera | grense | Los Andes forman la [frontera] entre Chile y Argentina. | Andes danner grensa mellom Chile og Argentina.
el terremoto | jordskjelv | En Chile hay muchos [terremotos]. | I Chile er det mange jordskjelv.
el puente | bro | Cruzamos el río por un [puente]. | Vi krysser elva over ei bro.
la llanura | slette | Hay muchas vacas en la [llanura]. | Det er mange kyr på sletta.
la sal | salt | El suelo es blanco porque es de [sal]. | Bakken er hvit fordi den er av salt.
la altura | høyde | La [altura] le da dolor de cabeza. | Høyden gir ham hodepine.
el habitante | innbygger | La capital tiene ocho millones de [habitantes]. | Hovedstaden har åtte millioner innbyggere.
la tortuga | skilpadde | Las [tortugas] gigantes viven más de cien años. | Kjempeskilpaddene blir over hundre år gamle.
la llama | lama | La [llama] lleva una carga pequeña. | Lamaen bærer en liten last.
el cóndor | kondor | El [cóndor] vuela sobre los Andes. | Kondoren flyr over Andes.
el norte | nord | Venezuela está en el [norte] de Sudamérica. | Venezuela ligger nord i Sør-Amerika.
el sur | sør | Hace frío en el [sur] de Chile. | Det er kaldt sør i Chile.
el este | øst | El sol sale por el [este]. | Sola står opp i øst.
el oeste | vest | El Pacífico está al [oeste] de Perú. | Stillehavet ligger vest for Peru.`);
const LAK = quiz(`K <Su capital es Buenos Aires.> Trykk på landet. | soramerika | AR || Buenos Aires er hovedstaden i Argentina.
K <Aquí está Machu Picchu.> Trykk på landet. | soramerika | PE || Machu Picchu ligger i Andes, i Peru.
K <Aquí se habla portugués.> Trykk på landet. | soramerika | BR || I Brasil snakker de portugisisk, ikke spansk.
K <Es muy largo y estrecho, y está al lado del Pacífico.> Trykk på landet. | soramerika | CL || Chile er over 4000 km langt, men bare ca. 180 km bredt i snitt.
K <Es una isla grande. Su capital es La Habana.> Trykk på landet. | mellomamerika | CU || Cuba er den største øya i Karibia.
K <Está al sur de Estados Unidos.> Trykk på landet. | mellomamerika | MX || Mexico har lang grense mot USA.
K <Tiene costa en el Caribe y en el Pacífico, y su capital es Bogotá.> Trykk på landet. | soramerika | CO || Colombia har kyst både mot Karibia og mot Stillehavet.
K <Un canal une aquí el Atlántico y el Pacífico.> Trykk på landet. | mellomamerika | PA || Panamakanalen går tvers gjennom Panama. <Unir> = binde sammen.
K <Tiene el nombre de una línea que divide la Tierra en dos.> Trykk på landet. | soramerika | EC || <El ecuador> = ekvator. Landet heter <Ecuador>.
K <Es pequeño y está entre Argentina y Brasil, al lado del mar.> Trykk på landet. | soramerika | UY || Uruguay. Paraguay ligger også mellom dem, men har ikke kyst.
K <No tiene mar, y su capital es Asunción.> Trykk på landet. | soramerika | PY || Paraguay er uten kyst. Der snakker de fleste både spansk og guaraní.
K <Comparte el lago Titicaca con Perú.> Trykk på landet. | soramerika | BO || <Compartir> = dele. Titicacasjøen ligger på grensa mellom Peru og Bolivia.
K <Comparte una isla con Haití.> Trykk på landet. | mellomamerika | DO || Den dominikanske republikk ligger på øya La Española (Hispaniola).
K <Aquí está el salto Ángel, la catarata más alta del mundo.> Trykk på landet. | soramerika | VE || Salto Ángel i Venezuela er 979 meter høy.
K <Está al lado de México, y su capital tiene el mismo nombre que el país.> Trykk på landet. | mellomamerika | GT || Guatemala grenser til Mexico, og hovedstaden heter Ciudad de Guatemala. Også Panama har en hovedstad med samme navn, men Panama grenser ikke til Mexico.
K <Está entre Nicaragua y Panamá.> Trykk på landet. | mellomamerika | CR || Costa Rica ligger mellom Nicaragua og Panama.
K <Las islas Galápagos son de este país.> Trykk på landet. | soramerika | EC || Galápagosøyene hører til Ecuador.
K <Está entre Honduras y Costa Rica.> Trykk på landet. | mellomamerika | NI || Nicaragua ligger mellom Honduras og Costa Rica.`);
const LAQ = quiz(`N Hva heter den lange fjellkjeden på vestsiden av Sør-Amerika? | Andes | Alpene | Pyreneene | Himalaya || <La cordillera de los Andes> går fra Venezuela i nord til Chile og Argentina i sør.
N Hva er Amazonas? | Ei elv og en regnskog | En stor ørken langs kysten | Ei øy i Karibia | En vulkan || <El río Amazonas> og <la selva amazónica>.
N Hvilket hav ligger vest for Sør-Amerika? | Stillehavet | Atlanterhavet | Middelhavet | Indiahavet || <El océano Pacífico> = Stillehavet.
N Hvilket språk snakker flest i Brasil? | Portugisisk | Spansk | Fransk | Engelsk || Brasil var portugisisk koloni.
B Hva kalles «Sør-Amerika» på spansk? | Sudamérica | Centroamérica | Norteamérica | Latinoamérica || <Sudamérica> eller <América del Sur>.
N Hva er Atacama? | En av verdens tørreste ørkener | Den største regnskogen i Brasil | En innsjø i Bolivia | Ei øy i Stillehavet || <El desierto de Atacama> ligger nord i Chile. Noen steder går det år mellom hver gang det regner.
N Hva er spesielt med Titicacasjøen? | Den ligger ca. 3800 meter over havet | Den er verdens dypeste | Den er full av salt | Den er laget av mennesker, for å gi strøm || <El lago Titicaca> ligger høyt i Andes, og store båter går i rute der.
N Hvilket land er størst i areal av dem der spansk er hovedspråk? | Argentina | Mexico | Spania | Colombia || Argentina er ca. 2,8 millioner kvadratkilometer, Mexico ca. 2 millioner.
N Hva er Salar de Uyuni i Bolivia? | En enorm slette av salt | En høy vulkan | En gammel by bygd av inkaene | En foss || <La sal> = salt. Etter regn ligger det litt vann på sletta, og da speiler den himmelen.
B Hvilket dyr bærer varer i Andes? | la llama | el cóndor | la tortuga | el jaguar || <La llama> er i slekt med kamelen og klarer seg godt i høyden.
N Hvor ligger Patagonia? | Lengst sør i Argentina og Chile | På grensa mellom Colombia og Panama | Midt i Mexico | På Cuba || Patagonia har isbreer, vind og få mennesker.
N Hva heter folket som bygde Machu Picchu? | Inkaene | Mayaene | Aztekerne | Romerne || <Los incas> hadde riket sitt i Andes. Mayaene og aztekerne levde i Mellom-Amerika og Mexico.
N Hvilken by i Bolivia har taubaner som kollektivtransport? | La Paz | Sucre | Lima | Quito || <El teleférico> går mellom La Paz og El Alto.
N Hvorfor kalles området <Latinoamérica>? | Språkene der kommer fra latin | Romerne bodde der | De snakker latin der | Det er et urfolksord || Spansk, portugisisk og fransk er romanske språk, altså språk som stammer fra latin.
N Hvilket fjell er det høyeste i Amerika? | Aconcagua i Argentina | Popocatépetl i Mexico | Illimani i Bolivia | Cotopaxi i Ecuador || Aconcagua er ca. 6960 meter høyt.
F I hvilke land er spansk hovedspråk? | Peru ; Uruguay ; Honduras | Brasil ; Haiti || I Brasil snakker de portugisisk, og i Haiti haitisk kreol og fransk.
F Hvilke land har kyst? | Chile ; Ecuador ; Uruguay | Bolivia ; Paraguay || Bolivia og Paraguay er de to landene i Sør-Amerika uten kyst.
N Hva er quechua? | Et urfolksspråk i Andes | En dans fra Cuba | En matrett fra Mexico | En fotballklubb || Quechua var språket i Inkariket. I dag snakkes det av flere millioner i blant annet Peru, Bolivia og Ecuador.
N Hva kalles gjeterne på slettene i Argentina og Uruguay? | Gauchos | Mariachis | Toreros | Incas || <Los gauchos> passer kyr til hest på <la pampa>.
R Sett landene i rekkefølge fra nord til sør. | México / Guatemala / Colombia / Perú || Mexico ligger lengst nord, og Peru lengst sør av disse.`);
const LAP = pastand(`Cuba es una isla. | Sant || Cuba er den største øya i Karibia.
En Brasil se habla español. | Galt || I Brasil snakker de portugisisk.
Los Andes son un río. | Galt || Andes er en fjellkjede (<una cordillera>).
Lima es la capital de Perú. | Sant || Lima ligger ved kysten.
El desierto de Atacama es muy seco. | Sant || <Seco> = tørr. Atacama er en av de tørreste ørkenene i verden.
Bolivia tiene playas en el Pacífico. | Galt || Bolivia har ikke kyst.
En julio es invierno en Argentina. | Sant || Sør for ekvator er årstidene motsatt av våre.
Chile está al este de Argentina. | Galt || Chile ligger vest for Argentina (<al oeste>).
México está en Sudamérica. | Galt || Mexico ligger i Nord-Amerika.
Las cataratas de Iguazú están entre Argentina y Brasil. | Sant || De ligger på grensa, og kan ses fra begge sidene.
En Bogotá siempre hace mucho calor. | Galt || Byen ligger ca. 2600 meter over havet, så det er ganske kjølig.
En Navidad es verano en Uruguay. | Sant || Desember er sommer sør for ekvator.
Colombia tiene costa en dos mares. | Sant || Colombia har kyst mot Stillehavet og mot Karibia.
Todos los habitantes de Latinoamérica hablan español. | Galt || Mange snakker portugisisk, fransk, haitisk kreol eller et av de flere hundre urfolksspråkene.
Los incas son de México. | Galt || Inkaene kom fra Andes. Aztekerne holdt til i Mexico.
El Amazonas pasa por Perú. | Sant || Elva begynner i Andes i Peru og renner gjennom Brasil til Atlanterhavet.`);
const LAB = bank(`Los Andes [son|están|hay]@ser montañas muy altas. | Andes er svært høye fjell. | <Ser> om hvordan noe er. | Los Andes son unas montañas muy altas
Bolivia no [tiene|es|hay]@tener mar. | Bolivia har ikke kyst. (ordrett: hav) | <Tener> = ha. | Bolivia no tiene {mar/costa}
Chile [está|es|hay]@estar al lado de Argentina. | Chile ligger ved siden av Argentina. | <Estar> om hvor noe er.
En la selva [viven|vive|vivir]@vivir muchos animales. | Det lever mange dyr i regnskogen. | <Muchos animales> er flertall: <viven>. | Muchos animales viven en la selva ; En la selva hay muchos animales ; Hay muchos animales en la selva
El Amazonas es [más|muy|tan] largo que el Paraná. | Amazonas er lengre enn Paraná. | <Más … que> = mer … enn.
Es la montaña [más|muy|mucho] alta de América. | Det er det høyeste fjellet i Amerika. | <La más alta de> = den høyeste i.
Aquí casi [nunca|siempre|nada] llueve. | Her regner det nesten aldri. | <Casi nunca> = nesten aldri. | Aquí no llueve casi nunca ; Aquí casi no llueve
En Chile [hay|están|son] muchos terremotos. | I Chile er det mange jordskjelv. | <Hay> = det er, det finnes. | Hay muchos terremotos en Chile
El lago [está|es|hay]@estar a cuatro mil metros. | Innsjøen ligger på fire tusen meter. | <Estar> om hvor noe er, også om høyde.
Las tortugas son [muy|mucho|más de] viejas. | Skilpaddene er veldig gamle. | <Muy> foran adjektiv.
En enero [hace|es|está]@hacer calor en Argentina. | I januar er det varmt i Argentina. | Været bruker <hace>. | En Argentina hace calor en enero
La frontera está [cerca|cerca de|lado] del río. | Grensa ligger i nærheten av elva. | <Cerca de + el> = <cerca del>.
Muchos turistas [van a|van en|ir a] visitar las cataratas. | Mange turister skal besøke fossene. | <Ir a> + infinitiv om det som skal skje.
Mucha gente [habla|hablan|hablas]@hablar quechua en los Andes. | Mange mennesker snakker quechua i Andes. | <La gente> er entall på spansk: <mucha gente habla>. | En los Andes mucha gente habla quechua
El canal [une|unen|unir] dos océanos. | Kanalen binder sammen to hav. | <Unir> = binde sammen: <une>. Emnet er <el canal>, entall.
Es un país [tan|más|tanto] bonito como España. | Det er et like fint land som Spania. | <Tan … como> = like … som.`, {}, "Se etter hvem eller hva setningen handler om, og om det er ett eller flere.");
const LAT = tekster(`# Las islas del señor Darwin
Las islas Galápagos están en el océano Pacífico, a unos mil kilómetros de la costa de Ecuador. Son islas de volcanes. Allí viven animales que no existen en ningún otro lugar.

Las tortugas gigantes pueden pesar más de doscientos kilos y vivir más de cien años. Comen hierba y descansan mucho: unas dieciséis horas al día. También hay iguanas que nadan en el mar y pingüinos que viven casi en el ecuador.

Los animales no tienen miedo de las personas. Por eso hay muchas reglas para los turistas: hay que estar a dos metros de los animales, y no se puede llevar nada a casa. Ni una piedra.
% existen = finnes, ningún otro lugar = ikke noe annet sted, pesar = veie, la hierba = gress, descansan = hviler, una piedra = en stein
N Hvor ligger Galápagos? | I Stillehavet, langt fra kysten | I Karibia, nær Cuba | I en innsjø høyt oppe i Andes | I Atlanterhavet || <En el océano Pacífico, a unos mil kilómetros de la costa de Ecuador.>
N Hva gjør skilpaddene mye av dagen? | Hviler | Svømmer | Løper | Slåss || <Descansan mucho: unas dieciséis horas al día.>
+Hvor mange meter unna dyrene må turistene holde seg? | 2 || <Hay que estar a dos metros de los animales.>
N Hvorfor er det så mange regler? | Dyrene er ikke redde for folk | Dyrene er farlige og kan bite folk | Øyene er private | Det er for få båter || <Los animales no tienen miedo de las personas. Por eso …>
S Los turistas pueden llevar piedras a casa. | Galt || <No se puede llevar nada a casa. Ni una piedra.>
F Hvilke dyr nevnes? | skilpadder ; iguaner ; pingviner | lamaer ; aper || <Tortugas, iguanas, pingüinos.>
# Donde casi nunca llueve
En el norte de Chile está el desierto de Atacama. Es uno de los lugares más secos del planeta. En algunas partes no llueve durante años.

El cielo está casi siempre limpio y no hay luz de ciudades. Por eso los astrónomos construyen allí telescopios enormes. De día, los turistas tienen que beber mucha agua. De noche hace tanto frío que necesitan gorro y guantes.

A veces, después de una lluvia rara, pasa algo increíble: millones de semillas despiertan y el desierto se llena de flores. Los chilenos lo llaman «el desierto florido». Dura unas semanas, y luego todo vuelve a ser arena.
% seco = tørr, el cielo = himmelen, construir = bygge, las semillas = frøene, se llena de = fylles av, la arena = sand
N Hvorfor bygger de teleskoper i Atacama? | Himmelen er klar og mørk | Det er mange turister som betaler | Det er billig der | Det er varmt om natta || <El cielo está casi siempre limpio y no hay luz de ciudades.>
N Hva trenger turistene om natta? | Lue og hansker | Solkrem | Badetøy | Paraply || <De noche hace tanto frío que necesitan gorro y guantes.>
N Hva er <el desierto florido>? | Når ørkenen blomstrer etter regn | En stor park i hovedstaden Santiago | Et teleskop | En storm av sand || <Millones de semillas despiertan y el desierto se llena de flores.>
S El desierto está siempre lleno de flores. | Galt || Det varer bare noen uker, og det skjer sjelden.
N Hvor i Chile ligger ørkenen? | I nord | I sør | Ved hovedstaden | På ei øy || <En el norte de Chile.>
# Un país sin ejército
Costa Rica es un país pequeño de Centroamérica, entre Nicaragua y Panamá. Tiene costa en dos mares y más de cinco millones de habitantes.

No tiene ejército desde 1948. En lugar de pagar soldados, el país gasta más dinero en escuelas y hospitales. Otra cosa importante es la naturaleza: alrededor de una cuarta parte del país está protegida, y hay perezosos, monos y ranas de todos los colores.

Los costarricenses se llaman a sí mismos «ticos». Cuando preguntas «¿cómo estás?», muchas veces no dicen «bien, gracias». Dicen «¡pura vida!», que significa «bien», «gracias», «de nada», «hola» y «no pasa nada». Es un idioma muy práctico.
% el ejército = hæren, los soldados = soldatene, gastar = bruke (penger), protegida = vernet, los perezosos = dovendyrene, las ranas = froskene
N Hva har Costa Rica vært uten siden 1948? | En hær | Et sykehus | En president | Skoler || <No tiene ejército desde 1948.>
N Hvor stor del av landet er vernet natur? | Rundt en fjerdedel | Rundt halvparten | Nesten ingenting | Alt || <Una cuarta parte> = en fjerdedel.
N Hva betyr <pura vida> ifølge teksten? | Mye forskjellig, for eksempel «bra» og «takk» | Bare «hei» | Bare «jeg er sliten og vil hjem nå» | «Ha det» || Det brukes som <bien, gracias, de nada, hola> og <no pasa nada>.
N Hva kaller folk fra Costa Rica seg selv? | Ticos | Gauchos | Incas | Ricos || <Se llaman a sí mismos «ticos».>
S Costa Rica está al lado de México. | Galt || Landet ligger mellom Nicaragua og Panama.
F Hvilke dyr nevnes? | dovendyr ; aper ; frosker | skilpadder ; bjørner || <Perezosos, monos y ranas.>
# La carretera de sal
Mi tío conduce un camión en Bolivia. A veces cruza el Salar de Uyuni, el desierto de sal más grande del mundo. Está a más de tres mil seiscientos metros de altura.

Todo es blanco y plano. No hay árboles, no hay casas y no hay señales. En la época de lluvias hay unos centímetros de agua encima de la sal, y entonces el suelo es como un espejo. «No sabes dónde termina la tierra y dónde empieza el cielo», dice mi tío. «Es muy bonito. Y es horrible para conducir.»

Debajo de la sal hay litio, un metal que se usa en las baterías de los móviles. Quizás hay un poco de Bolivia en tu bolsillo.
% la carretera = landeveien, conducir = kjøre, plano = flat, las señales = skiltene, un espejo = et speil, el litio = litium, el bolsillo = lomma
N Hva jobber onkelen med? | Han kjører lastebil | Han selger salt | Han er guide | Han lager batterier || <Mi tío conduce un camión.>
N Hva skjer når det har regnet? | Bakken blir som et speil | Saltet forsvinner | Det blir skog der | Veien stenges for alltid || <El suelo es como un espejo.>
N Hvorfor kan det være litt av Bolivia i lomma di? | Mobilbatterier inneholder litium | Penger lages av salt | Skjermen er av salt | De fleste mobiler er laget i Bolivia || <Litio, un metal que se usa en las baterías de los móviles.> <Quizás> = kanskje.
S En el Salar de Uyuni hay muchas señales. | Galt || <No hay árboles, no hay casas y no hay señales.>
N Hva synes onkelen om saltsletta? | Vakker, men vanskelig å kjøre på | Stygg og kald | Kjedelig | Farlig, på grunn av alle dyrene der || <Es muy bonito. Y es horrible para conducir.>`);
const LAF = [["es-machu", "Machu Picchu, Perú"], ["es-andes", "los Andes"], ["es-chichen", "Chichén Itzá, México"], ["es-habana", "La Habana, Cuba"], ["es-alhambra", "la Alhambra, España"], ["es-sagrada", "la Sagrada Familia, España"]];
const LAH = { "es-machu": "Inkaene bygde Machu Picchu høyt i fjellene på 1400-tallet.", "es-andes": "Andes med lamaer og en innsjø.", "es-chichen": "Trappepyramiden i Chichén Itzá er bygd av mayaene.", "es-habana": "Malecón, strandpromenaden i Havanna, med veteranbiler.", "es-alhambra": "Alhambra i Granada er et palass fra tida da muslimer styrte der.", "es-sagrada": "Kirka La Sagrada Familia i Barcelona er tegnet av Antoni Gaudí." };
const bildeHva = l => (r, n) => { const [b, s] = r.av(LAF.filter(x => l.includes(x[0]))); return V("<¿Qué lugar es?>", s, andre(r, LAF.map(x => x[1]), s), LAH[b], { ...ES, fig: F.bilde(b, { anim: false }), hint: "Se på bygningene og landskapet. Er det fjell, by eller tropisk skog?" }); };
glosetema({ id: "es9-latin", kap: "Der de snakker spansk", navn: "Latin-Amerika", ikon: "🌎", om: "Landene og naturen, fra Mexico til Patagonia.",
  forklar: () => [
    { t: "Spansk er hovedspråk i **18 land** i Latin-Amerika. I tillegg kommer Puerto Rico, som hører til USA. De aller fleste som har spansk som morsmål, bor altså ikke i Spania.", f: F.kart("soramerika", { farg: { CO: "gronn", VE: "gronn", EC: "gronn", PE: "gronn", BO: "gronn", PY: "gronn", CL: "gronn", AR: "gronn", UY: "gronn" }, navn: true }) },
    { t: "Lenger nord ligger **Mexico, Mellom-Amerika** (<Centroamérica>) og øyene i **Karibia** (<el Caribe>).", f: F.kart("mellomamerika", { farg: { MX: "oransje", GT: "oransje", HN: "oransje", SV: "oransje", NI: "oransje", CR: "oransje", PA: "oransje", CU: "lilla", DO: "lilla" }, navn: ["MX", "GT", "CU", "PA", "DO"] }) },
    { t: "**Andes** er verdens lengste fjellkjede på land. Den følger hele vestkysten av Sør-Amerika. I høyden dyrkes poteter og mais, og lamaene bærer det som skal bæres.", f: F.bilde("es-andes") },
    { t: "Naturen spenner fra <la selva> (regnskogen) rundt Amazonas til <el desierto> i Chile og <los glaciares> i Patagonia.", f: F.kart("soramerika", { elver: ["Amazonas", "Paraná"], fjell: ["Andes"], tekst: [["Amazonas", -5, -62], ["Patagonia", -46, -70], ["Atacama", -23, -69]] }) },
    { t: "Lenge før spanjolene kom, fantes det store samfunn her. **Inkaene** bygde byen Machu Picchu i Andes på 1400-tallet. Etterkommerne snakker fortsatt quechua.", f: F.bilde("es-machu") },
    { t: "Årstidene er omvendt sør for ekvator: Jula i Buenos Aires er midt på sommeren. <En Argentina hace calor en diciembre.>" }
  ] }, LA_G, [
    [landTrykk, landMerk, landBy, LAK, LAQ, LAP, bildeHva(["es-machu", "es-andes", "es-habana"])], [landTrykk, landMerk, landBy, LAK, LAQ, LAP, B.fyll(LAB), lesing(LAT, 3), bildeHva(["es-machu", "es-andes", "es-habana"])],
    [LAK, LAQ, LAP, landMerk, landBy, B.hull(LAB), lesing(LAT)], [LAK, LAQ, LAP, landMerk, landBy, B.rett(LAB), B.bygg(LAB), lesing(LAT)], [LAQ, LAP, landMerk, landBy, B.skriv(LAB), B.diktat(LAB), lesing(LAT)]], .3);

/* ---------- Mexico ---------- */
const MX_G = G(`el pueblo | landsby = folk | El [pueblo] celebra la fiesta en la plaza. | Landsbyen feirer festen på torget.
la pirámide | pyramide | Los mayas construyen una [pirámide]. | Mayaene bygger en pyramide.
el templo | tempel | Debajo de la plaza hay un [templo] antiguo. | Under plassen er det et gammelt tempel.
la bandera | flagg | En la [bandera] de México hay un águila. | I flagget til Mexico er det en ørn.
el águila | ørn | El [águila] come una serpiente. | Ørnen spiser en slange.
la serpiente = la culebra | slange | La [serpiente] duerme al sol. | Slangen sover i sola.
el cactus | kaktus | El [cactus] necesita poca agua. | Kaktusen trenger lite vann.
la vela | stearinlys | Ponemos una [vela] en el altar. | Vi setter et stearinlys på alteret.
el altar | alter | Hay fotos y flores en el [altar]. | Det er bilder og blomster på alteret.
la calavera | hodeskalle | Mateo compra una [calavera] de azúcar. | Mateo kjøper en hodeskalle av sukker.
el azúcar | sukker | La calavera es de [azúcar]. | Hodeskallen er av sukker.
la flor | blomst | Llevamos [flores] naranjas al cementerio. | Vi tar med oransje blomster til kirkegården.
el cementerio = el panteón | kirkegård = gravlund | La familia come en el [cementerio]. | Familien spiser på kirkegården.
los muertos = los difuntos | de døde | Recordamos a los [muertos] con comida y música. | Vi minnes de døde med mat og musikk.
el antepasado | forfader | Mis [antepasados] son de Oaxaca. | Forfedrene mine er fra Oaxaca.
el mercado | marked | En el [mercado] hay frutas y flores. | På markedet er det frukt og blomster.
el maíz | mais | Las tortillas son de [maíz]. | Tortillaene er av mais.
el pan | brød | El [pan] de muerto es dulce. | De dødes brød er søtt.
el globo | ballong | Los niños juegan con un [globo]. | Barna leker med en ballong.
los dulces = los caramelos = las golosinas | godteri = søtsaker | La piñata está llena de [dulces]. | Piñataen er full av godteri.
el palo | kjepp = pinne | Rompe la piñata con un [palo]. | Hun slår i stykker piñataen med en kjepp.
romper = quebrar | slå i stykker = knuse | Los niños quieren [romper] la piñata. | Barna vil slå i stykker piñataen.
recordar = acordarse | huske = minnes | Siempre [recuerdo] a mi bisabuela. | Jeg minnes alltid oldemoren min.
la bisabuela | oldemor | Mi [bisabuela] está en la foto. | Oldemoren min er på bildet.
la independencia | uavhengighet | El 16 de septiembre es el día de la [independencia]. | 16. september er uavhengighetsdagen.
el idioma = la lengua | språk | En México se hablan muchos [idiomas]. | I Mexico snakkes det mange språk.
gritar | rope | Todos van a [gritar] «¡Viva México!» | Alle skal rope «Leve Mexico!»
la mariposa | sommerfugl | Las [mariposas] llegan en noviembre. | Sommerfuglene kommer i november.`);
Object.assign(SPORSYN, { "el pan de muerto": ["el pan"], "el papel picado": ["el papel"], "la foto": ["la fotografía", "las fotos", "el retrato"], "la vela": ["las velas"], "la calavera": ["las calaveras", "la calaverita", "la calavera de azúcar"], "las flores": ["la flor", "el cempasúchil"] });
const MXQ = quiz(`N Hva heter hovedstaden i Mexico? | Mexico by | Guadalajara | Cancún | Monterrey || <Ciudad de México> er en av verdens største byer.
N Når feires de dødes dag i Mexico? | 1. og 2. november | 31. desember | 24. juni | 5. mai || <El Día de Muertos.> Festen er en blanding av gamle, lokale skikker og katolske helligdager.
N Hva fyller man en <piñata> med? | Godteri | Vann | Blomster | Mais || Barna får bind for øynene og prøver å slå den i stykker.
N Hvilket verdenshjørne har Mexico grense mot USA i? | Nord | Sør | Øst | Vest || <México está al sur de Estados Unidos.>
F Hva kan stå på et <altar de muertos>? | bilder av de døde ; stearinlys ; mat de likte | juletre ; påskeegg || Man setter fram det personen var glad i.
N Hvordan er stemningen på de dødes dag? | Både minnestund og fest | Stille og helt uten mat | Skummel, som en skrekkfilm | Sint og høylytt || Man minnes dem man er glad i, med mat, musikk og latter.
N Hva er midt i flagget til Mexico? | En ørn med en slange | En gul sol med et ansikt | En pyramide | Fire stjerner || <Un águila, una serpiente y un cactus.> Motivet kommer fra fortellingen om hvordan aztekerne fant stedet der de skulle bygge byen sin.
N Hvilket folk bygde Chichén Itzá? | Mayaene | Inkaene | Romerne | Spanjolene || <Los mayas.> Byen ligger på Yucatánhalvøya.
N Hva heter aztekernes by, der Mexico by ligger nå? | Tenochtitlan | Machu Picchu | Tikal | Cusco || Byen lå på ei øy i en innsjø. Spanjolene tok den i 1521 og bygde oppå.
B Hvilket ord kommer fra náhuatl, språket til aztekerne? | chocolate | mesa | libro | ventana || <Chocolate, tomate, aguacate> og <chile> kommer fra náhuatl.
N Når feirer Mexico uavhengighetsdagen? | 16. september | 5. mai | 12. oktober | 1. november || Kvelden før roper folk <¡Viva México!> på torgene. 5. mai er noe annet: et slag i Puebla i 1862.
N Hva er <pan de muerto>? | Et søtt brød til de dødes dag | Gammelt brød | En suppe | En kake til bursdager || Brødet er pyntet med biter som likner knokler.
N Hva er en <quinceañera>? | En jente som fyller femten, og festen hennes | En lærer på videregående | En gammel dans der femten par danser i ring | En matrett || Femtenårsdagen feires stort mange steder i Latin-Amerika.
F Hvilke land grenser til Mexico? | USA ; Guatemala ; Belize | Cuba ; Colombia || Mexico har USA i nord og Guatemala og Belize i sør.
N Hva er spesielt med akkurat Mexico blant landene der de snakker spansk? | Det har flest innbyggere | Det er minst | Det ligger lengst sør | Det er det eneste med kongehus || Mexico har rundt 130 millioner innbyggere (2025), langt flere enn Spania.
N Hva sier man i Mexico når man tar telefonen? | ¿Bueno? | ¿Diga? | ¿Aló? | ¿Qué? || I Spania sier man <¿Diga?> eller <¿Sí?>, og mange steder i Sør-Amerika <¿Aló?>
B Hvilket ord bruker man i Mexico for PC? | computadora | ordenador | teléfono | pantalla || I Spania sier man <ordenador>. Begge er riktige.
N Hva er <papel picado>? | Fargerikt papir med utklipte mønstre | Et krydder | En avis | En slags tortilla som fylles med grønnsaker || Det henges opp på tvers av gata til fester.
N Hvor mange urfolksspråk regner Mexico som nasjonale språk, ved siden av spansk? | 68 | 5 | 21 | 900 || Tallet 68 kommer fra språkinstituttet INALI, og náhuatl er det største. Over sju millioner snakket et av språkene i 2020.
N Hva kalles dyret <ajolote>, som lever i kanalene sør i Mexico by? | Axolotl | Leguan | Beltedyr | Kolibri || Axolotlen er en salamander som er sterkt truet i naturen. Navnet er fra náhuatl.`);
const MXP = pastand(`En México se habla español. | Sant || Spansk er det største språket, men mange snakker også et urfolksspråk.
El Día de Muertos es en julio. | Galt || Det er 1. og 2. november.
La piñata tiene dulces dentro. | Sant || <Dentro> = inni.
Los mayas son de España. | Galt || Mayaene holder til i det sørlige Mexico, Guatemala og landene rundt.
El pan de muerto es salado. | Galt || Det er søtt (<dulce>). <Salado> = salt.
En la bandera de México hay un águila. | Sant || Ørnen sitter på en kaktus med en slange i nebbet.
La capital de México está al lado del mar. | Galt || Mexico by ligger inne i landet, ca. 2240 meter over havet.
En el Día de Muertos la gente recuerda a su familia. | Sant || <Recordar> = huske, minnes.
Todavía hay mayas hoy. | Sant || <Todavía> = fortsatt. Flere millioner mennesker er mayaer og snakker mayaspråk i dag.
Las tortillas mexicanas llevan huevo y patata. | Galt || Det er den spanske. Den meksikanske er et flatbrød av mais eller hvete.
El día de la independencia de México es el cinco de mayo. | Galt || Det er 16. september.
Halloween y el Día de Muertos son la misma fiesta. | Galt || De ligger nær hverandre i kalenderen, men har ulik historie og ulikt innhold.
En México hay volcanes activos. | Sant || Popocatépetl, ikke langt fra Mexico by, er en av dem.
El náhuatl es un baile. | Galt || Náhuatl er et språk.
En México dicen «computadora». | Sant || I Spania sier man oftest <ordenador>.
México es más pequeño que España. | Galt || Mexico er omtrent fire ganger så stort.`);
const MXB = bank(`En el altar [hay|está|son] muchas flores. | På alteret er det mange blomster. | <Hay> = det er, det finnes. | Hay muchas flores en el altar
La familia [pone|ponen|poner]@poner una foto de la abuela. | Familien setter fram et bilde av bestemor. | <La familia> er entall: <pone>.
Los niños [quieren|queren|quiere]@querer romper la piñata. | Barna vil slå i stykker piñataen. | <Querer>: <e> blir <ie> i <quieren>.
Mateo [está|es|hay]@estar dibujando una calavera. | Mateo holder på å tegne en hodeskalle. | <Estar> + <-ando> = holde på med noe.
Mañana [vamos a|vamos|ir a] visitar el cementerio. | I morgen skal vi besøke kirkegården. | <Vamos a> + infinitiv om planer. | Vamos a visitar el cementerio mañana
Este pan de muerto [está|están|estoy]@estar buenísimo. | Dette brødet smaker kjempegodt. (du spiser det nå) | Om smaken på det du spiser nå: <estar>.
La pirámide es más [antigua|antiguo|antiguas] que la iglesia. | Pyramiden er eldre enn kirka. | <Pirámide> er hunkjønn: <antigua>. | La pirámide es más vieja que la iglesia
La fiesta [empieza|empeza|empiezan]@empezar a las seis. | Festen begynner klokka seks. | <Empezar>: <e> blir <ie>. | La fiesta {empieza/comienza} a las seis
Mi abuela [hace|haze|hago]@hacer tamales para todos. | Bestemoren min lager tamales til alle. | <Hacer>: <ella hace>. | Mi abuela {hace/prepara} tamales para todos
A mi abuelo [le|lo|se] gusta el café. | Bestefaren min liker kaffe. | <A él le gusta.>
Me [acuerdo|acordo|recuerdo] de mi bisabuela. | Jeg husker oldemoren min. | <Acordarse de>: <me acuerdo de>. Uten <me> og <de> heter det <recuerdo a>. | Recuerdo a mi bisabuela
Hay [que|de|a] comprar velas para el altar. | Man må kjøpe stearinlys til alteret. | <Hay que> + infinitiv = man må.
Este mercado es [el más grande|más grande|la más grande] de la ciudad. | Dette markedet er det største i byen. | <El más grande de> = det største i. <Mercado> er hankjønn.
Todos [gritan|grita|gritar]@gritar «¡Viva México!» | Alle roper «Leve Mexico!» | <Todos> = de: <gritan>.
Los mayas [siguen|seguen|sigue]@seguir hablando sus idiomas. | Mayaene snakker fortsatt språkene sine. | <Seguir> + gerundio = fortsette å gjøre noe. <E> blir <i>. | Los mayas todavía hablan sus {idiomas/lenguas}`, {}, "Finn først ut hvem som gjør noe.");
const MXPAR = parbank(`el altar = et bord med bilder, lys og mat
la piñata = en figur full av godteri
la calavera = en hodeskalle, ofte av sukker
el pan de muerto = et søtt brød til november
el papel picado = utklipt papir til pynt
la quinceañera = en jente som fyller femten
los mayas = folket bak Chichén Itzá
el náhuatl = språket til aztekerne
el cempasúchil = en oransje blomst
los tamales = maisdeig dampet i blader
el mariachi = musikk med trompeter og gitarer
el zócalo = det store torget i en by
las posadas = festene de ni kveldene før jul
el peso = pengene i Mexico`);
const MXT = tekster(`# El altar de la abuela Carmen
En la casa de Mateo hay un altar a finales de octubre. La abuela Carmen pone una mesa con un mantel morado. Encima hay velas, flores naranjas, pan de muerto y la foto del abuelo Ramiro.

—Al abuelo le gusta el café muy fuerte —dice Carmen—. Y las canciones tristes.

Mateo pone una taza de café delante de la foto. También pone un cuaderno pequeño con un dibujo: el abuelo en bicicleta, con el sombrero en la mano. El gato Taco se come un trozo de pan. Nadie se enfada. «Al abuelo también le gustan los gatos», dice Carmen.
% a finales de = i slutten av, un mantel = en duk, morado = lilla, fuerte = sterk, un trozo = en bit
N Hvem er alteret laget for? | Bestefaren til Mateo | Katten | Bestemor Carmen | En kjent sanger || <La foto del abuelo Ramiro.>
N Hva setter Mateo foran bildet? | En kopp kaffe | En sykkel | Et glass vann | En hatt || <Mateo pone una taza de café delante de la foto.>
N Hva har Mateo tegnet? | Bestefaren på sykkel | Katten på bordet | Bestemoren med blomster | En hodeskalle || <El abuelo en bicicleta, con el sombrero en la mano.>
N Hvorfor blir ingen sinte på katten? | Bestefaren likte katter | Brødet var gammelt | Katten er syk og veldig tynn | Ingen så det || <Al abuelo también le gustan los gatos.> De snakker om ham i nåtid, som om han fortsatt er der.
S Las flores son naranjas. | Sant || <Flores naranjas.>
F Hva ligger på bordet? | stearinlys ; blomster ; brød | gaver ; fisk || <Velas, flores naranjas, pan de muerto y la foto.>
# Una ciudad sobre un lago
La Ciudad de México tiene un problema: se hunde. En algunas zonas baja más de veinte centímetros cada año.

Hace setecientos años, los mexicas, también llamados aztecas, construyen su capital en una isla en medio de un lago. Se llama Tenochtitlan. Tiene canales, puentes y mercados, y es más grande que casi todas las ciudades de Europa. En 1521 los españoles la conquistan, y después construyen encima una ciudad nueva y secan el lago.

Hoy la ciudad está sobre barro. Hay iglesias inclinadas y escaleras con más peldaños que antes. Y cuando hacen un túnel para el metro, encuentran templos.
% se hunde = den synker, los canales = kanalene, conquistar = erobre, secar = tørke ut, el barro = leire, inclinadas = skjeve, los peldaños = trinnene
N Hvilket problem har Mexico by? | Den synker | Den brenner | Den mangler folk | Den har ingen T-bane || <Se hunde.>
N Hvor bygde aztekerne byen sin? | På ei øy i en innsjø | På toppen av en vulkan | Ved havet | I ørkenen || <En una isla en medio de un lago.>
+Hvilket år tok spanjolene byen? | 1521 || <En 1521 los españoles la conquistan.> Teksten forteller om fortida i nåtid. Det kalles historisk presens.
N Hvorfor synker byen? | Den står på leire der det var en innsjø | Den er bygd av salt | Det er for mange turister | Vulkanen i nærheten dytter den nedover || <Hoy la ciudad está sobre barro.> Byen pumper også opp vann fra bakken, og da synker leira sammen.
N Hva finner de når de graver T-bane? | Templer | Gull og sølv | Dinosaurer | Vannrør || <Encuentran templos.>
S Tenochtitlan es una ciudad pequeña. | Galt || Den var større enn nesten alle byene i Europa.
# Las mariposas que vuelven
Cada otoño, millones de mariposas monarca salen de Canadá y de Estados Unidos y vuelan hacia el sur. Algunas hacen más de cuatro mil kilómetros. Pesan medio gramo.

En noviembre llegan a los bosques de las montañas del centro de México. Se juntan en los árboles para no pasar frío, y las ramas parecen naranjas. Si estás en silencio, puedes oír las alas.

Llegan al mismo tiempo que el Día de Muertos. Por eso, algunas personas dicen que las mariposas son las almas de los muertos, que vuelven a casa. Los científicos estudian cómo encuentran el camino, porque ninguna mariposa hace el viaje dos veces.
% volar = fly, las ramas = greinene, las alas = vingene, las almas = sjelene, ninguna = ingen
N Hvor drar sommerfuglene? | Til skogene midt i Mexico | Til strendene på Cuba | Til Canada for vinteren | Til Andes || <Llegan a los bosques de las montañas del centro de México.>
N Hvorfor sitter de tett sammen? | For ikke å fryse | For å spise | For å sove lenger | De er redde for folk || <Se juntan en los árboles para no pasar frío.>
N Hvorfor knytter noen sommerfuglene til de døde? | De kommer på samme tid som de dødes dag | De er svarte | De lever på kirkegården | De dør når de kommer fram || <Llegan al mismo tiempo que el Día de Muertos.>
N Hva lurer forskerne på? | Hvordan de finner veien | Hvorfor de er oransje | Hvor mange de er | Hva de veier || <Estudian cómo encuentran el camino.>
S Las mariposas llegan en mayo. | Galt || De kommer i november.
N Hva betyr <pesan medio gramo>? | De veier et halvt gram | De flyr et halvt døgn | De koster en halv peso | De er en halv meter || <Pesar> = veie. <Medio> = halv.`);
const mxFigur = (r, n) => { const f = r.av([["trompet", "la trompeta", "trompeten"], ["fiolin", "el violín", "fiolinen"], ["vihuela", "la vihuela, una guitarra pequeña", "den lille gitaren"], ["guitarron", "el guitarrón, una guitarra muy grande", "den store, dype gitaren"]]); return { type: "trykk", bilde: "verden_mexico", sp: `Dette er et mariachiband. Trykk på den som spiller <${f[1]}>.`, svar: f[0], blant: ["trompet", "fiolin", "vihuela", "guitarron"], losning: `<${stor(f[1])}> er ${f[2]}.`, hint: "Se på størrelsen og hvordan instrumentet holdes." }; };
glosetema({ id: "es9-mexico", kap: "Der de snakker spansk", navn: "Mexico", ikon: "🌵", om: "Historie, de dødes dag, språk og hverdag.",
  forklar: () => [
    { t: "Mexico er landet med **flest spansktalende** i verden. Det har rundt 130 millioner innbyggere (2025) og ligger i Nord-Amerika, sør for USA.", f: F.kart("mellomamerika", { farg: { MX: "gronn" }, navn: ["MX", "GT", "CU"] }) },
    { t: "Før spanjolene kom i 1519, fantes det store byer her. **Mayaene** bygde blant annet Chichén Itzá. **Aztekerne**, eller mexicaene, bygde Tenochtitlan, der Mexico by ligger i dag.", f: F.bilde("es-chichen") },
    { t: "Folkene ble ikke borte. Mexico regner **68 urfolksspråk** som nasjonale språk, og over sju millioner snakker et av dem. Flere ord har vandret helt til norsk: tomat, sjokolade, avokado og chili kommer fra **náhuatl**." },
    { t: "<El Día de Muertos> er 1. og 2. november. Familien pynter et alter for dem som er døde, med bilder, blomster og det de likte å spise. Det er en minnefest, ikke en skrekkfest. Trykk på bildet og les.", f: F.bilde("es-muertos", { utforsk: true }) },
    { t: "Spansken i Mexico har egne ord. Alle er riktige, og alle blir forstått.", f: tab([["Mexico", "Spania", "Norsk"], ["<la computadora>", "<el ordenador>", "PC"], ["<el celular>", "<el móvil>", "mobil"], ["<el jugo>", "<el zumo>", "juice"], ["<el camión>", "<el autobús>", "buss"], ["<¿Bueno?>", "<¿Diga?>", "Hallo? (på telefon)"], ["<ustedes>", "<vosotros>", "dere"]]) }
  ] }, MX_G, [
    [MXQ, MXP, TR("es-muertos"), PA(MXPAR, "Hva er hva?"), mxFigur, B.fyll(MXB)], [MXQ, MXP, SPOR("es-muertos"), PA(MXPAR, "Hva er hva?", 5), mxFigur, B.fyll(MXB), lesing(MXT, 3)],
    [MXQ, MXP, SPOR("es-muertos"), B.hull(MXB), lesing(MXT), B.lytt(MXB)], [MXQ, MXP, B.rett(MXB), B.hull(MXB), lesing(MXT), B.bygg(MXB)], [MXQ, B.skriv(MXB), B.rett(MXB), B.diktat(MXB), lesing(MXT)]], .33);

/* ---------- Musikk og dans ---------- */
const MU_G = G(`la música | musikk | Escucho [música] en el autobús. | Jeg hører på musikk på bussen.
la canción | sang = låt | Esta [canción] es muy triste. | Denne sangen er veldig trist.
el baile | dans | El tango es un [baile] de Argentina y Uruguay. | Tango er en dans fra Argentina og Uruguay.
bailar | danse | A Lucía le gusta [bailar]. | Lucía liker å danse.
cantar | synge | Mi tío va a [cantar] en la boda. | Onkelen min skal synge i bryllupet.
tocar | spille (et instrument) = spille | Camila sabe [tocar] la guitarra. | Camila kan spille gitar.
el ritmo | rytme | Este [ritmo] viene de África. | Denne rytmen kommer fra Afrika.
la guitarra | gitar | La [guitarra] tiene seis cuerdas. | Gitaren har seks strenger.
el tambor | tromme | Los [tambores] empiezan solos. | Trommene begynner alene.
la trompeta | trompet | La [trompeta] suena muy fuerte. | Trompeten lyder veldig høyt.
la flauta | fløyte | Andrés toca la [flauta]. | Andrés spiller fløyte.
el violín | fiolin | Hay dos [violines] en el grupo. | Det er to fioliner i bandet.
el acordeón | trekkspill | En el vallenato se toca el [acordeón]. | I vallenato spiller man trekkspill.
las maracas | maracas | Las [maracas] tienen semillas dentro. | Maracas har frø inni.
las palmas | klapping (med hendene) = klapping | En el flamenco las [palmas] marcan el ritmo. | I flamenco markerer klappingen rytmen.
la voz | stemme | La cantante tiene una [voz] muy profunda. | Sangeren har en veldig dyp stemme.
el cantante = la cantante | sanger = vokalist | El [cantante] llega tarde al concierto. | Sangeren kommer for sent til konserten.
el bailarín = la bailarina = el bailaor = la bailaora | danser | El [bailarín] practica cinco horas al día. | Danseren øver fem timer om dagen.
la pareja | par | Una [pareja] baila en la calle. | Et par danser på gata.
el paso | skritt = trinn | El primer [paso] es fácil. | Det første trinnet er lett.
el concierto | konsert | El [concierto] empieza a las diez. | Konserten begynner klokka ti.
el escenario | scene | El grupo ya está en el [escenario]. | Bandet er allerede på scenen.
el grupo | gruppe = band | Mi [grupo] ensaya en el garaje. | Bandet mitt øver i garasjen.
la letra | sangtekst = tekst | No entiendo la [letra] de la canción. | Jeg forstår ikke teksten til sangen.
el vestido | kjole | La bailaora lleva un [vestido] rojo. | Danseren har på seg en rød kjole.
los zapatos | sko | Los [zapatos] de flamenco hacen mucho ruido. | Flamencosko bråker mye.
ensayar = practicar | øve | Tenemos que [ensayar] más. | Vi må øve mer.
el instrumento | instrument | ¿Qué [instrumento] tocas? | Hvilket instrument spiller du?`);
const MUQ = quiz(`N Hvilket land kommer flamenco fra? | Spania | Mexico | Cuba | Argentina || Flamenco kommer fra Andalucía, sør i Spania.
N Hvilken by forbinder vi mest med tango? | Buenos Aires | Madrid | Lima | Havanna || Tangoen vokste fram ved Río de la Plata, i Buenos Aires og Montevideo, sent på 1800-tallet.
N Hva er <las palmas> i flamenco? | Rytmisk klapping | Palmetrær på scenen | Skoene | Sangen || <Las palmas> betyr også håndflater (og palmetrær).
N Hvilket land kommer cumbia fra? | Colombia | Spania | Chile | Cuba || Cumbia kommer fra kysten mot Karibia. Nå finnes det egne varianter i blant annet Mexico, Peru og Argentina.
N Hvilket land kommer son fra? | Cuba | Peru | Spania | Uruguay || <El son cubano> kommer fra den østlige delen av Cuba. Son er en viktig rot til salsa.
F Hvilke tre deler er flamenco satt sammen av? | sang ; dans ; gitar | trompet ; fløyte || <Cante, baile y toque.> <El toque> er gitarspillet.
N I hvilken by ble musikken vi kaller salsa, for alvor til? | New York | Havanna | Sevilla | Mexico by || Det skjedde på 1960- og 70-tallet, blant musikere med bakgrunn fra særlig Cuba og Puerto Rico.
B Hvilket instrument er typisk for tango? | el bandoneón | la trompeta | las maracas | la flauta || <El bandoneón> likner et trekkspill. Det ble laget i Tyskland og kom med innvandrere til Buenos Aires.
N Hva er <un mariachi>? | Et meksikansk band med trompeter, fioliner og gitarer | En spansk gitarist | Et kor fra Peru | En cubansk trommeslager som går fra bord til bord || Musikerne har på seg drakter som kommer fra hesteryttere (<charros>).
N Hvilke tre røtter har cumbiaen? | Urfolk, afrikanere og spanjoler | Tyskere, italienere og franskmenn | Inkaer, mayaer og aztekere | Englendere, arabere og spanjoler || Fløyter fra urfolk, trommer fra afrikanere og språk og klær fra Spania.
N Hva betyr <salsa> ellers? | Saus | Salt | Skjorte | Sol || Musikken fikk navn etter sausen. Den er en blanding, og den skal ha litt futt.
N Hva er <un cajón>? | En kasse man sitter på og slår på | En stor gitar med bare fire strenger | En dansesko | En lys trommestikke || <El cajón> kommer fra afroperuansk musikk, og ble tatt i bruk i flamenco på slutten av 1970-tallet.
N Hvilken folkegruppe har hatt mye å si for flamencoen? | Romfolket i Andalucía (<los gitanos>) | Inkaene | Vikinger som slo seg ned i sør | Mayaene || Flamencoen bygger på flere kulturer i Andalucía, og <los gitanos> har vært helt sentrale.
F Hvilke av disse står på Unescos liste over immateriell kulturarv? | flamenco ; tango ; son cubano | reguetón ; rock || Tango kom på lista i 2009, flamenco i 2010 og son i 2025.
N Hvor kommer bachata og merengue fra? | Den dominikanske republikk | Bolivia | Spania | Uruguay || Begge er danser og musikkformer fra <la República Dominicana>.
N Hva heter det lille strengeinstrumentet fra Andes? | charango | bandoneón | cajón | maraca || <El charango> har ti strenger. Før lagde man det ofte av skallet til et beltedyr.
B Hva heter to trepinner man slår mot hverandre i cubansk musikk? | las claves | las palmas | las cuerdas | las letras || Rytmen de spiller, heter også <clave>. Resten av bandet legger seg etter den.
N Hvor vokste reguetón fram? | Panama og Puerto Rico | Spania og Marokko | Chile og Peru | Argentina og Uruguay || Rytmen kommer blant annet fra jamaicansk dancehall. På 1990-tallet tok musikken form på Puerto Rico.`);
const MUPAR = parbank(`el flamenco = España
el tango = Argentina y Uruguay
la cumbia = Colombia
el son cubano = Cuba
el mariachi = México
la bachata = República Dominicana`);
const MUDEF = parbank(`el cantante = canta
la bailaora = baila flamenco
el guitarrista = toca la guitarra
la letra = las palabras de una canción
el escenario = el lugar donde toca el grupo
el tambor = se toca con las manos o con palos
la pareja = dos personas que bailan juntas
el concierto = mucha gente escucha música en directo
ensayar = practicar antes del concierto
el ritmo = lo que siguen los pies`);
const MUP = pastand(`El flamenco es de Andalucía. | Sant || Andalucía ligger sør i Spania.
El tango es de Cuba. | Galt || Tango er fra Buenos Aires og Montevideo.
La cumbia es de Colombia. | Sant || Den kommer fra kysten mot Karibia.
En el flamenco nunca hay guitarra. | Galt || Gitaren (<el toque>) er en av de tre delene.
El tango se baila en pareja. | Sant || <En pareja> = to og to.
«Salsa» significa también «sal». | Galt || <Salsa> betyr «saus». <Sal> er salt.
Un mariachi tiene trompetas. | Sant || Trompeter, fioliner, <vihuela> og <guitarrón> er vanlig.
El bandoneón es un tambor. | Galt || Det likner et trekkspill.
El son cubano es más antiguo que la salsa. | Sant || Son er en av røttene til salsa.
La letra es el dinero del concierto. | Galt || <La letra> er teksten til en sang, eller en bokstav.
Las castañuelas se tocan con los pies. | Galt || Kastanjetter spilles med hendene. Med føttene er det skoene som lager lyd.
En la cumbia hay tambores. | Sant || Trommene kommer fra afrikanske tradisjoner.
Todos los españoles bailan flamenco. | Galt || Flamenco er sterkest i Andalucía. Andre deler av Spania har andre danser, for eksempel <la sardana> i Katalonia og <la jota> i Aragón.
El tango siempre es alegre. | Galt || Mange tangoer er triste og handler om kjærlighet, savn og byen.`);
const MUB = bank(`Lucía [toca|juega|toque]@tocar la guitarra. | Lucía spiller gitar. | Instrumenter spilles med <tocar>. <Jugar a> er for sport og spill.
A Camila le [encanta|encantan|encanto]@encantar la música. | Camila elsker musikk. | <La música> er entall: <le encanta>.
Me [gustan|gusta|gusto]@gustar las canciones tristes. | Jeg liker triste sanger. | <Las canciones> er flertall: <gustan>.
Ella [baila|toca|juega]@bailar flamenco desde los seis años. | Hun har danset flamenco siden hun var seks. | <Bailar> = danse. Spansk bruker nåtid når noe fortsatt pågår.
El grupo [está|es]@estar ensayando en el garaje. | Bandet holder på å øve i garasjen. | <Estar> + <-ando>.
Vamos a [escuchar|escuchamos|escuchando]@escuchar un concierto. | Vi skal høre på en konsert. | <Ir a> + infinitiv.
El tango es más [lento|lenta|lentos] que la salsa. | Tango er langsommere enn salsa. | <El tango> er hankjønn: <lento>.
¿Qué instrumento [tocas|juegas|toca]@tocar tú? | Hvilket instrument spiller du? (til en venn) | <Tú tocas>. | ¿Qué instrumento tocas?
El concierto [empieza|empeza|empiezo]@empezar a las nueve. | Konserten begynner klokka ni. | <Empezar>: <e> blir <ie>. | El concierto comienza a las nueve
No sé [bailar|bailo|bailando]@bailar salsa. | Jeg kan ikke danse salsa. | <Saber> + infinitiv = kunne noe man har lært. | Yo no sé bailar salsa
Los tambores [vienen|venen|viene]@venir de África. | Trommene kommer fra Afrika. | <Venir>: <ellos vienen>.
Es la canción [más|muy|tan] famosa del grupo. | Det er den mest kjente låta til bandet. | <La más … de> = den mest … i. | Es la canción más conocida del grupo
Mi hermano canta [tan|más|tanto] mal como yo. | Broren min synger like dårlig som meg. | <Tan … como> = like … som.
La cantante tiene una voz [preciosa|precioso|preciosos]. | Sangeren har en nydelig stemme. | <La voz> er hunkjønn: <preciosa>. | La cantante tiene una voz {muy bonita/bonita}
Hay que [ensayar|ensayan|ensaya]@ensayar todos los días. | Man må øve hver dag. | <Hay que> + infinitiv. | Hay que {practicar/ensayar} {todos los días/cada día}`, {}, "Tenk på hva som gjør noe, og med hva.");
const MUT = tekster(`# La clase de los viernes
Los viernes a las siete, Lucía tiene clase de flamenco. La profesora, Rocío, tiene setenta años y no se cansa nunca. «El flamenco no se baila con los pies», dice. «Se baila con la cara.» Después corrige los pies de todo el mundo.

Primero practican el ritmo con las palmas. Doce tiempos: unos son fuertes y otros son suaves. Jonas, que está de visita, quiere probar. Cuenta en noruego, en voz baja, y se pierde siempre en el siete.

Al final de la clase, Rocío pone una silla en medio y baila sola. Nadie habla. Jonas deja de contar.
% corregir = rette på, los tiempos = slagene, suaves = svake, en voz baja = lavt, deja de contar = slutter å telle
N Hva sier Rocío at man danser med? | Ansiktet | Føttene | Hendene | Kjolen || <Se baila con la cara.> Men hun retter på føttene likevel.
N Hva øver de på først? | Rytmen, ved å klappe | Trinnene, med sko | Sangen, i kor | Gitaren, alene || <Practican el ritmo con las palmas.>
+Hvor mange slag er det i rytmen? | 12 || <Doce tiempos.> Mange flamencorytmer går i tolv.
N Hvor går det galt for Jonas? | På slag sju | Når han skal synge | På det første slaget | Når han skal sette seg || <Se pierde siempre en el siete.>
N Hvorfor slutter Jonas å telle til slutt? | Han blir helt fanget av dansen | Han må dra hjem | Han blir sint | Musikken stopper || Ingen snakker, og han glemmer tellingen når Rocío danser.
S Rocío es una chica joven. | Galt || Hun er sytti år.
# El instrumento que viene de Alemania
Thiago vive en Buenos Aires, y su abuelo toca el bandoneón. Es una caja con botones que se abre y se cierra, como un pulmón. Es difícil: tiene más de setenta botones, y muchos cambian de nota cuando abres o cierras.

El bandoneón no es de Argentina. Es de Alemania. En el siglo XIX, muchos emigrantes de Europa llegan en barco a Buenos Aires y a Montevideo. Muchas familias viven juntas en la misma casa y echan de menos su país. De esa mezcla sale el tango.

«Una guitarra puede estar contenta», dice el abuelo. «Un bandoneón, no.» Y toca otra canción triste, muy contento.
% una caja = en kasse, los botones = knappene, un pulmón = en lunge, el siglo XIX = 1800-tallet, echar de menos = savne, la mezcla = blandingen
N Hva sammenliknes bandoneonet med? | En lunge | En båt | En gitar | Et hus || <Se abre y se cierra, como un pulmón.>
N Hvor kommer bandoneonet fra? | Tyskland | Argentina | Italia | Uruguay || <El bandoneón no es de Argentina. Es de Alemania.>
N Hvorfor er det vanskelig å spille? | Mange knapper bytter tone når man åpner og lukker | Det har ingen knapper | Strengene ryker hvis man ikke er svært forsiktig | Det krever to personer || <Muchos cambian de nota cuando abres o cierras.>
N Hva savnet innvandrerne? | Landet sitt | Båten | Maten på skipet | Gitaren || <Echan de menos su país.>
S El tango nace entre gente de muchos países. | Sant || <De esa mezcla sale el tango.>
N Hva er morsomt på slutten? | Bestefaren blir glad av å spille trist musikk | Han spiller feil | Bestefaren har glemt hvordan man spiller | Thiago sovner || <Toca otra canción triste, muy contento.>
# Cumbia para todos
Camila y Andrés tienen un problema con la fiesta de su abuela. Andrés quiere rock. Camila quiere tocar su propia música. La abuela quiere cumbia, y es la fiesta de la abuela.

La cumbia es de la costa de Colombia, donde se encuentran tres mundos: las flautas de los indígenas, los tambores de los africanos y la lengua de los españoles. En los bailes tradicionales, las mujeres llevan faldas largas y a veces velas en la mano. Hoy hay cumbia en México, en Perú y en Argentina, y cada país dice que la suya es la mejor.

A las nueve empiezan los tambores. A las nueve y cinco, Andrés dice que es «una canción de viejos». A las nueve y diez está bailando.
% propia = egen, se encuentran = møtes, los indígenas = urfolkene, la lengua = språket, la suya = sin egen
N Hvem bestemmer musikken? | Bestemoren | Andrés | Camila | Naboen || <Es la fiesta de la abuela.>
N Hvem kommer trommene fra? | Afrikanerne | Urfolkene | Spanjolene | Rocken || <Los tambores de los africanos.>
R Hva skjer i rekkefølge? | empiezan los tambores / Andrés dice que es una canción de viejos / Andrés está bailando || Klokka ni, fem over ni og ti over ni.
F Hva kan kvinnene ha i de tradisjonelle dansene? | lange skjørt ; stearinlys i hånda | gitarer ; hatter || <Faldas largas y a veces velas en la mano.>
S La cumbia solo se toca en Colombia. | Galt || <Hoy hay cumbia en México, en Perú y en Argentina.>
N Hva skjer med Andrés til slutt? | Han danser likevel | Han går hjem | Han spiller rock | Han krangler med Camila || <A las nueve y diez está bailando.>`);
const muFigur = (r, n) => { const f = r.av([["sang", "canta", "Hun eller han som synger, står for <el cante>."], ["gitar", "toca la guitarra", "Gitarspillet heter <el toque>."], ["cajon", "toca el cajón", "<El cajón> er kassen man sitter på."], ["dans", "baila", "Dansen heter <el baile>."], ["palmas", "toca las palmas", "<Tocar las palmas> = klappe rytmen."]]); return { type: "trykk", bilde: "verden_flamenco", sp: `Trykk på den som <${f[1]}>.`, svar: f[0], losning: f[2], hint: "Se på hva hver person gjør med hendene." }; };
const muBilde = (r, n) => { const f = r.av([["es-flamenco", "el flamenco", "Flamenco: gitar, lang kjole og klapping."], ["es-tango", "el tango", "Tango danses tett, to og to."], ["verden_mexico", "el mariachi", "Mariachi: trompeter, fioliner, gitarer og store hatter."]]); return V("<¿Qué tipo de música o baile es?>", f[1], andre(r, ["el flamenco", "el tango", "el mariachi", "la cumbia", "el son"], f[1]), f[2], { ...ES, fig: F.bilde(f[0], { anim: false }), hint: "Se på klærne og instrumentene." }); };
glosetema({ id: "es9-musikk", kap: "Der de snakker spansk", navn: "Musikk og dans", ikon: "🎸", om: "Flamenco, tango, cumbia, son og salsa.",
  forklar: () => [
    { t: "**Flamenco** kommer fra Andalucía i Spania og består av sang (<el cante>), dans (<el baile>) og gitar (<el toque>). Folk klapper rytmen med <las palmas>. <Los gitanos>, romfolket i Andalucía, har vært helt sentrale i historien.", f: F.bilde("es-flamenco") },
    { t: "**Tango** vokste fram i Buenos Aires og Montevideo sent på 1800-tallet, blant innvandrere fra mange land. Den spilles på <el bandoneón> og danses tett, to og to.", f: F.bilde("es-tango") },
    { t: "**Mariachi** er fra Mexico: trompeter, fioliner, en liten gitar (<la vihuela>) og en stor (<el guitarrón>). De spiller i bryllup, bursdager og under vinduer.", f: F.bilde("verden_mexico") },
    { t: "**Cumbia** er fra kysten i Colombia. Fløytene kommer fra urfolk, trommene fra afrikanere som ble ført dit som slaver, og språket fra Spania.", f: F.kart("soramerika", { farg: { CO: "gronn" }, navn: ["CO"], utsnitt: [-6, -84, 14, -60] }) },
    { t: "**Son** er fra Cuba, der spansk gitar møtte afrikanske rytmer. Musikere fra blant annet Cuba og Puerto Rico tok den med til New York, og på 1960- og 70-tallet ble det **salsa** av den.", f: tab([["Musikk", "Kommer fra"], ["<el flamenco>", "<España>"], ["<el tango>", "<Argentina y Uruguay>"], ["<la cumbia>", "<Colombia>"], ["<el son>", "<Cuba>"], ["<la salsa>", "<Nueva York>, med røtter i Karibia"]]) },
    { t: "Å **spille et instrument** er <tocar>. Å spille fotball eller et spill er <jugar>. Blander du dem, forteller du folk at du leker med gitaren.", f: tab([["Spansk", "Norsk"], ["<Toco la guitarra.>", "Jeg spiller gitar."], ["<Juego al baloncesto.>", "Jeg spiller basket."], ["<Escucho música.>", "Jeg hører på musikk."]]) }
  ] }, MU_G, [
    [MUQ, MUP, muFigur, muBilde, PA(MUPAR, "Hvor kommer musikken fra?", 4, true), B.fyll(MUB)], [MUQ, MUP, muFigur, muBilde, PA(MUDEF, "Koble ordet til forklaringen.", 4, true), B.fyll(MUB), lesing(MUT, 3)],
    [MUQ, MUP, muFigur, PA(MUDEF, "Koble ordet til forklaringen.", 5, true), B.hull(MUB), lesing(MUT)], [MUQ, MUP, B.rett(MUB), B.hull(MUB), B.bygg(MUB), lesing(MUT)], [MUQ, B.skriv(MUB), B.rett(MUB), B.diktat(MUB), lesing(MUT)]], .35);

/* ---------- Matkultur ---------- */
const MK_G = G(`la comida | mat = måltid | La [comida] ya está en la mesa. | Maten står på bordet allerede.
el plato | rett = tallerken | La paella es un [plato] de arroz. | Paella er en risrett.
la receta | oppskrift | Es una [receta] de mi abuela. | Det er en oppskrift fra bestemoren min.
el arroz | ris | Hay [arroz] con pollo para cenar. | Det er ris med kylling til middag.
el maíz | mais | Los tacos llevan tortillas de [maíz]. | Taco har tortillaer av mais.
los frijoles = las judías = los porotos | bønner | En México comen [frijoles] casi todos los días. | I Mexico spiser de bønner nesten hver dag.
el aguacate = la palta | avokado | El guacamole es de [aguacate]. | Guacamole er av avokado.
el tomate = el jitomate | tomat | El gazpacho lleva mucho [tomate]. | Det er mye tomat i gazpacho.
la patata = la papa | potet | La [patata] viene de los Andes. | Poteten kommer fra Andes.
el chile = el ají | chili | Este [chile] es muy picante. | Denne chilien er veldig sterk.
el limón | sitron | El ceviche lleva pescado y [limón]. | Det er fisk og sitron i ceviche.
el pescado | fisk (til mat) = fisk | En la costa comen mucho [pescado]. | På kysten spiser de mye fisk.
el marisco = los mariscos | skalldyr | No puedo comer [marisco]. | Jeg kan ikke spise skalldyr.
el jamón | skinke | El [jamón] está colgado en la tienda. | Skinka henger i butikken.
el aceite de oliva | olivenolje | En España se cocina con [aceite de oliva]. | I Spania lager man mat med olivenolje.
la aceituna | oliven | Pedimos unas [aceitunas] antes de comer. | Vi bestiller noen oliven før vi spiser.
la cebolla | løk | ¿La tortilla lleva [cebolla]? | Er det løk i omeletten?
el ajo | hvitløk | Me gusta el pan con [ajo]. | Jeg liker brød med hvitløk.
picante | sterk (om mat) = sterk | La salsa verde es muy [picante]. | Den grønne sausen er veldig sterk.
dulce | søt | Este postre es demasiado [dulce]. | Denne desserten er for søt.
salado | salt (om mat) = salt | El queso está un poco [salado]. | Osten er litt salt.
crudo | rå | El pescado del ceviche está [crudo]. | Fisken i ceviche er rå.
probar | smake = prøve | ¿Quieres [probar] la sopa? | Vil du smake på suppa?
compartir | dele | Las tapas son para [compartir]. | Tapas er til å dele.
cocinar | lage mat | Mi padre va a [cocinar] hoy. | Faren min skal lage mat i dag.
la merienda | mellommåltid om ettermiddagen = mellommåltid | Los niños toman la [merienda] a las seis. | Barna spiser mellommåltid klokka seks.
la uva | drue | Comemos doce [uvas] en Nochevieja. | Vi spiser tolv druer på nyttårsaften.
la harina | mel | Los churros son de [harina], agua y sal. | Churros er av mel, vann og salt.`);
const MKQ = quiz(`N Hva er hovedingrediensen i paella? | Ris | Pasta | Potet | Brød || <El arroz.> Paella kommer fra området rundt Valencia i Spania.
N Hva er <tapas>? | Små retter man deler | En slags kake | En sterk saus | Frokostblanding || <Las tapas> serveres ofte til noe å drikke, og alle spiser fra de samme fatene.
N Hva er en spansk <tortilla>? | En omelett med egg og poteter | Et tynt flatbrød av mais til taco | En suppe | En dessert || I Mexico er en <tortilla> derimot et flatbrød. Bestiller du «tortilla» i Madrid og venter på taco, blir du overrasket.
N Når spiser mange i Spania lunsj? | Klokka to–tre | Klokka elleve | Klokka fem | Klokka tolv || <La comida> er dagens største måltid, og middagen (<la cena>) kommer rundt klokka ni.
N Hva er guacamole laget av? | Avokado | Erter | Agurk | Brokkoli || <El aguacate> = avokado. Ordet guacamole kommer fra náhuatl.
N Hvor kommer poteten opprinnelig fra? | Andes | Irland | Spania | Norge || Folk i Andes har dyrket poteter i flere tusen år. Den kom til Europa på 1500-tallet.
F Hvilke av disse kommer opprinnelig fra Amerika? | tomat ; mais ; kakao | ris ; appelsin || Ris og de første appelsinene kom til Spania med araberne. Tomat, mais og kakao fantes ikke i Europa før etter 1492.
N Hvilket land er ceviche mest kjent fra? | Peru | Spania | Cuba | Paraguay || <El ceviche> er rå fisk i sitronsaft eller limesaft med løk og chili. Tradisjonen i Peru kom på Unescos liste i 2023.
N Hva er gazpacho? | En kald suppe av tomat | En varm fiskesuppe | En kake med sjokolade | En pølse || Den kommer fra Andalucía, der det er varmt nok til at man vil ha kald suppe.
N Hva spiser mange i Spania ved midnatt på nyttårsaften? | Tolv druer | Tolv oliven | En hel kylling | Risengrynsgrøt || Én drue for hvert klokkeslag. Det går fortere enn man tror.
N Hva er en <arepa>? | Et rundt maisbrød fra Colombia og Venezuela | En spansk ost | En fisk som fanges langs kysten av Chile | En saus fra Mexico || De to landene er uenige om hvor den kommer fra.
N Hva er <un asado> i Argentina? | Grillet kjøtt og en sosial begivenhet | En isdessert | En salat | En kald suppe som spises om sommeren || Et <asado> tar flere timer, og det er en del av poenget.
B Hva heter potet i Latin-Amerika? | la papa | la patata | el batido | la pata || I Spania (unntatt Kanariøyene) sier man <la patata>. <El papa> med <el> er paven.
N Hva er i den opprinnelige paellaen fra Valencia? | Kylling, kanin og bønner | Reker, blåskjell og blekksprut | Pølse og ost | Tunfisk og mais || Den ble til på landet, blant bønder. Paella med sjømat kom senere.
N Hva er <dulce de leche>? | Karamellkrem av melk og sukker | Sur melk | En slags ostekake med bær | Varm sjokolade || Den er populær i blant annet Argentina og Uruguay, på brød, i kaker eller rett fra skjeen.
N Hva er <mole>? | En tykk saus fra Mexico, ofte med chili og kakao | En kald dessert fra Peru, med frukt og mye is | En fisk | En spansk ost || Noen moler har over tjue ingredienser.
N Hva er <la sobremesa>? | Tida man blir sittende og snakke etter maten | Duken på bordet | Desserten man får med seg hjem | Regningen || Ordet betyr omtrent «over bordet». Det er ikke uhøflig å bli sittende. Det er meningen.
N Hvilket språk kommer ordene <aceite, arroz> og <azúcar> fra? | Arabisk | Náhuatl | Engelsk | Baskisk || Muslimer styrte deler av Spania i nesten 800 år. Mange ord som begynner på <a->, kommer fra arabisk.`);
const MKPAR = parbank(`la paella = España
el ceviche = Perú
los tacos = México
el asado = Argentina
la arepa = Colombia y Venezuela`);
const MKDEF = parbank(`la paella = arroz con pollo, conejo o marisco
el gazpacho = una sopa fría de tomate
el ceviche = pescado crudo con limón
el guacamole = una salsa de aguacate
la tortilla española = huevos con patatas
la tortilla mexicana = un pan plano de maíz
las tapas = platos pequeños para compartir
los churros = una masa frita que se come con chocolate
la sobremesa = hablar en la mesa después de comer
el asado = carne hecha en el fuego
la merienda = la comida pequeña de la tarde`);
const MKORD = parbank(`el zumo = el jugo
la patata = la papa
el aguacate = la palta
las judías = los frijoles
el plátano = la banana
el melocotón = el durazno
la tarta = el pastel
la piña = el ananá`);
const MKP = pastand(`La paella lleva arroz. | Sant || <El arroz> = ris.
El gazpacho es una sopa caliente. | Galt || Gazpacho serveres kald.
El guacamole es de aguacate. | Sant || Avokado, lime, løk, koriander og chili.
La patata viene de España. | Galt || Poteten kommer fra Andes i Sør-Amerika.
En España la cena es a las cinco de la tarde. | Galt || De fleste spiser middag rundt klokka ni eller ti.
Las tapas son para compartir. | Sant || <Compartir> = dele.
Toda la comida de Latinoamérica es picante. | Galt || Maten er veldig forskjellig. I Argentina og Uruguay bruker de lite chili.
El chocolate viene de América. | Sant || Kakao ble dyrket i Mellom-Amerika lenge før europeerne kom.
La tortilla española y la mexicana son iguales. | Galt || Den ene er en omelett, den andre et flatbrød.
En la paella tradicional de Valencia hay pollo. | Sant || Kylling, kanin og bønner hører til i den tradisjonelle oppskriften.
El ceviche lleva pescado. | Sant || Rå fisk som trekker i sitronsaft eller limesaft.
La papa es una fruta. | Galt || <La papa> = potet i Latin-Amerika.
En España muchas personas cenan más tarde que en Noruega. | Sant || <Más tarde que> = senere enn.
Las aceitunas son dulces. | Galt || Oliven er salte (<saladas>) og litt bitre.`);
const MKB = bank(`La paella [lleva|come|es]@llevar arroz y pollo. | Det er ris og kylling i paellaen. | <Llevar> brukes om det som er i en rett. | La paella tiene arroz y pollo ; En la paella hay arroz y pollo
En España se [come|comen|comer]@comer a las dos. | I Spania spiser man klokka to. | <Se> + <él>-form = man gjør noe. | En España comen a las dos
Me [gusta|gustan|gusto]@gustar mucho el gazpacho. | Jeg liker gazpacho veldig godt. | <El gazpacho> er entall: <gusta>. | El gazpacho me gusta mucho
Estos tacos [están|está|estamos]@estar buenísimos. | Disse tacoene smaker kjempegodt. (du spiser dem nå) | Om smaken på det du spiser nå: <estar>.
Esta salsa es [más|muy|tan] picante que la otra. | Denne sausen er sterkere enn den andre. | <Más … que> = mer … enn.
¿Quieres [probar|pruebas|prueba]@probar el ceviche? | Vil du smake på cevichen? (til en venn) | <Querer> + infinitiv.
Yo no [puedo|poder|podo]@poder comer marisco. | Jeg kan ikke spise skalldyr. | <Poder>: <o> blir <ue> i <puedo>. | No puedo comer marisco
Hay que [cortar|corta|cortan]@cortar la cebolla. | Man må kutte løken. | <Hay que> + infinitiv.
La sopa [está|están|estás]@estar fría, pero es gazpacho. | Suppa er kald, men det er gazpacho. | <Estar> om tilstanden akkurat nå. | La sopa está fría(,) pero es gazpacho
Mi abuela [cocina|cocinan|cocinar]@cocinar mejor que nadie. | Bestemoren min lager bedre mat enn noen andre. | <Mejor que> = bedre enn. <Nadie> = ingen.
La patata [viene|vene|vengo]@venir de los Andes. | Poteten kommer fra Andes. | <Venir>: <ella viene>. | La papa viene de los Andes
Vamos a [compartir|compartimos|compartiendo]@compartir unas tapas. | Vi skal dele noen tapas. | <Vamos a> + infinitiv.
Mi padre [está|es]@estar haciendo tortilla. | Faren min holder på å lage omelett. | <Estar> + gerundio. | Mi padre está {haciendo/preparando} (una) tortilla
Este postre es [demasiado|demasiada|muchos] dulce. | Denne desserten er for søt. | <Demasiado> foran adjektiv bøyes ikke. | El postre es demasiado dulce
En Navidad [comemos|comen|come]@comer turrón. | I jula spiser vi turrón. (nougat) | <Nosotros comemos>. | Comemos turrón en Navidad`, {}, "Les den norske setningen, og finn ut hvem eller hva verbet hører til.");
const MKSM = SO("De Europa, Asia o África: el arroz ; la naranja ; el trigo ; la aceituna ; el ajo ; la cebolla / De América: la patata ; el tomate ; el maíz ; el cacao ; el aguacate ; el chile ; la piña", "Hvor kommer maten opprinnelig fra?", "Før 1492 fantes det ingen tomater i Spania og ingen appelsiner i Mexico.", 4);
const MKSS = SO("dulce: el turrón ; los churros con chocolate ; el dulce de leche ; el flan ; la miel / salado: el jamón ; las aceitunas ; el queso ; las patatas fritas ; el gazpacho", "Søtt eller salt?", "<Dulce> = søt, <salado> = salt.", 4);
const MKT = tekster(`# Dos tortillas
Jonas está en Sevilla y tiene hambre. En la carta del bar pone «tortilla». ¡Perfecto! En casa come tacos todos los viernes, y sabe qué es una tortilla.

El camarero trae un plato con algo amarillo, redondo y muy grueso.
—Perdone —dice Jonas—. ¿Dónde está la carne?
—¿Qué carne? Es una tortilla.
—¿Y dónde está la tortilla?
El camarero mira a Lucía. Lucía mira el techo.

—En España, la tortilla es de huevos y patatas —explica ella—. En México es un pan plano de maíz.
Jonas prueba un trozo. Después prueba otro. Después pide otra tortilla.
% la carta = menyen, pone = står det, redondo = rund, grueso = tykk, el techo = taket, plano = flat, un trozo = en bit
N Hva ventet Jonas seg? | Noe som i taco | En suppe | En omelett | En dessert || Hjemme spiser han taco hver fredag, og der er tortillaen et flatbrød.
N Hva er en spansk tortilla laget av? | Egg og poteter | Mais og vann | Kjøtt og ost | Mel og sukker || <La tortilla es de huevos y patatas.>
N Hvorfor ser Lucía i taket? | Hun synes det er litt flaut og morsomt | Det drypper vann | Hun leter etter lampa over bordet | Hun er sint på kelneren || Hun skjønner misforståelsen før de andre.
N Hva synes Jonas om maten til slutt? | Han liker den | Han hater den | Den er for sterk | Han vil ha kjøtt i stedet || <Después pide otra tortilla.>
S En México la tortilla lleva patatas. | Galt || Der er den et flatbrød av mais.
# La guerra de la paella
Si quieres enfadar a alguien de Valencia, es fácil: pon chorizo en la paella.

La paella es de los alrededores de Valencia, donde hay muchos campos de arroz. En la receta tradicional hay arroz, pollo, conejo y dos tipos de judías, y se cocina sobre fuego de leña. No hay pescado, no hay cebolla y, desde luego, no hay chorizo.

En la costa también se come arroz con marisco, y a los turistas les encanta. Los valencianos aceptan esa paella. Las otras no tienen nombre de plato. Se llaman, con mucho desprecio, «arroz con cosas».
% enfadar = gjøre sint, pon = ha i, los alrededores = området rundt, el conejo = kaninen, la leña = veden, desde luego = selvsagt, el desprecio = forakt
N Hva gjør folk fra Valencia sinte? | Chorizo i paellaen | Kylling og kanin i paellaen | Kald paella | For mye ris || <Pon chorizo en la paella.>
F Hva er i den tradisjonelle paellaen? | ris ; kylling ; bønner | fisk ; løk || <Arroz, pollo, conejo y dos tipos de judías.>
N Hvorfor kommer retten akkurat fra dette området? | Det dyrkes mye ris der | Det bor mange turister der | Det er kaldt der | Det er ingen kyst der || <Donde hay muchos campos de arroz.>
N Hva betyr det når noen kaller retten <arroz con cosas>? | At det ikke er ekte paella | At den er ekstra god og litt dyrere | At den er til barn | At det er dessert || «Ris med ting» er en fornærmelse.
S A los turistas les gusta la paella con marisco. | Sant || <A los turistas les encanta.>
# El viaje del tomate
Imagina Italia sin tomate, Irlanda sin patatas y Suiza sin chocolate. Así es Europa antes de 1492.

Cuando los españoles llegan a América, encuentran plantas nuevas: el maíz, la patata, el tomate, el cacao, la vainilla. Los barcos las llevan a Europa. Al principio la gente no se fía. Durante mucho tiempo, muchos europeos creen que el tomate es venenoso y lo tienen en el jardín, como una flor.

Los barcos van también en la otra dirección, con trigo, arroz, vacas, cerdos y naranjos. Y llevan enfermedades que matan a millones de indígenas. La historia de la comida no siempre es una historia bonita.
% imagina = tenk deg, fiarse = stole på, venenoso = giftig, el trigo = hvete, los cerdos = grisene, matar = drepe
F Hvilke planter kom fra Amerika? | tomat ; potet ; vanilje | hvete ; ris || <El maíz, la patata, el tomate, el cacao, la vainilla.>
N Hva trodde mange europeere om tomaten? | At den var giftig | At den var en frukt fra Asia | At den ga styrke | At den var en slags potet || <Muchos europeos creen que el tomate es venenoso.>
N Hva brukte de den til først? | Pynt i hagen | Suppe | Medisin | Fôr til kyr || <Lo tienen en el jardín, como una flor.>
N Hva annet tok skipene med til Amerika, ifølge slutten av teksten? | Sykdommer som drepte millioner | Tomater | Gull som de ga til urfolket | Sjokolade || <Enfermedades que matan a millones de indígenas.>
S Las naranjas vienen de América. | Galt || Appelsintrærne ble fraktet **til** Amerika.
N Hva mener forfatteren med siste setning? | Mathistorien har også mørke sider | Maten i Europa smakte vondt før | Historie er kjedelig | Europeisk mat er best || Handelen ga ny mat, men møtet kostet svært mange mennesker livet.`);
const mkBilde = (r, n) => { const f = r.av([["es-paella", "la paella", "Paella: ris i ei stor, flat panne."], ["es-tacos", "los tacos", "Taco: små tortillaer med fyll."], ["es-tapas", "las tapas", "Tapas: mange små retter på bordet."]]); return V("<¿Qué comida es?>", f[1], andre(r, ["la paella", "los tacos", "las tapas", "el gazpacho", "los churros"], f[1]), f[2], { ...ES, fig: F.bilde(f[0], { anim: false }), hint: "Se på hva maten ligger i, og hva den er laget av." }); };
glosetema({ id: "es9-matkultur", kap: "Der de snakker spansk", navn: "Matkultur", ikon: "🌮", om: "Hva folk spiser, når de spiser, og hvor maten kommer fra.",
  forklar: () => [
    { t: "**Tapas** er små retter som deles. Man bestiller litt om gangen, og alle spiser fra de samme fatene.", f: F.bilde("es-tapas") },
    { t: "**Paella** kommer fra området rundt Valencia, der det dyrkes ris. Den tradisjonelle har kylling, kanin og bønner. Utgaven med skalldyr er også vanlig.", f: F.bilde("es-paella") },
    { t: "**Taco** i Mexico er en liten, myk tortilla av mais med kjøtt, fisk eller grønnsaker, løk, koriander og salsa. Fredagstacoen i Norge er en fjern slektning.", f: F.bilde("es-tacos") },
    { t: "Dagen er delt annerledes enn i Norge.", f: tab([["Måltid i Spania", "Når, omtrent"], ["<el desayuno>", "før skole og jobb, lite"], ["<la comida>", "klokka 14–15, størst"], ["<la merienda>", "klokka 17–18, lite"], ["<la cena>", "klokka 21–22"]]) },
    { t: "Mye av det vi kaller europeisk mat, kom fra Amerika etter 1492: poteter, tomater, mais, chili og kakao. Andre veien gikk hvete, ris, kyr og appelsiner.", f: tab([["Fra Amerika", "Til Amerika"], ["<la patata, el tomate>", "<el trigo, el arroz>"], ["<el maíz, el chile>", "<la vaca, el cerdo>"], ["<el cacao, la piña>", "<la naranja, el ajo>"]]) },
    { t: "Matord skifter fra land til land. <La patata> i Spania er <la papa> i Latin-Amerika, og <el zumo> er <el jugo>. Alle formene er riktige." }
  ] }, MK_G, [
    [MKQ, MKP, mkBilde, MKSS, PA(MKPAR, "Hvilket land forbinder vi retten med?", 4, true), B.fyll(MKB)], [MKQ, MKP, mkBilde, MKSS, MKSM, PA(MKDEF, "Koble retten til forklaringen.", 4, true), B.fyll(MKB), lesing(MKT, 3)],
    [MKQ, MKP, MKSM, PA(MKDEF, "Koble retten til forklaringen.", 5, true), PA(MKORD, "Koble ordet fra Spania til et ord fra Latin-Amerika.", 4, true), B.hull(MKB), lesing(MKT)], [MKQ, MKP, B.rett(MKB), B.hull(MKB), B.bygg(MKB), PA(MKORD, "Koble ordet fra Spania til et ord fra Latin-Amerika.", 5, true), lesing(MKT)], [MKQ, B.skriv(MKB), B.rett(MKB), B.diktat(MKB), B.hull(MKB), lesing(MKT)]], .35);
}
