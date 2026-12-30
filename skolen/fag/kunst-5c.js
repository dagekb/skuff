/* Kunst og håndverk, 5. trinn, del 3: fargestemning, følelser i kunst, foto og kode. Hjelperne er de samme som i kunst-5.js. */
{
/* ---------- Hjelpere (de samme står i alle kunst-5-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const EGENNAVN = /^(Norge|Norden|Sápmi|Sverige|Finland|Japan|Skottland|Ghana|Korea|India|Kina|Selbu|Setesdal|Hardanger|Nordland|Telemark|Trøndelag|Finnmark|Munch|Hulda|Oslo|Harriet|Berthe|Judith|Sofonisba|Kitty|Edvard|Bak-)(?![a-zæøå])/;
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅÉ][a-zæøåé ]/.test(s) && !EGENNAVN.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?»]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const femte = o => ferdighet({ fag: "kunst", trinn: 5, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `${sit(x.nei)} stemmer ikke. Slik er det: ${pkt(x.ja)}`).join("\n") }; };
// Ting med bilde: «@drill=drill» er verktøyet, «!bjork=bjørk» materialprøven, «%guksi=kopp» gjenstanden og «&kilt=kilt» drakten
const TEGNET = { "@": k => F.verktoy(k, { b: 84, alt: F.VERKTOY[k].navn }), "!": k => F.stoffprove(k, { b: 92, alt: F.STOFF[k].navn }), "%": k => F.gjenstand(k, { b: 96, alt: F.GJENSTAND[k].navn }), "&": k => F.drakt(k, { b: 92, alt: F.DRAKT[k].navn }) };
const bit = t => { const m = /^([@!%&])(\w+)=(.+)$/.exec(t); return m ? { f: TEGNET[m[1]](m[2]), t: m[3] } : t; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?», f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1 }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), navn = x => x.t.replace(/^[@!%&]\w+=/, "");
  return {
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x.t), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(navn(x)), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(x => bit(x.t)), feil: nei.map(x => bit(x.t)), hint, losning: `Riktig: ${ja.map(x => sit(navn(x))).join(", ")}.\n` + nei.map(x => `${sit(navn(x))} er **ikke** med. ${x.h}`).join("\n") }; }
  };
};
// Ord og forklaringer: p par, o finn ordet, h hva betyr det
const begreper = (tekst, hint = "Ta først dem du er sikker på.") => {
  const L = R(tekst).map(([o, f, g]) => ({ o, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    p: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.o, x.f]), hint, losning: l.map(x => `**${stor1(x.o)}:** ${pkt(x.f)}`).join("\n") }; },
    o: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hvilket ord passer?\n\n«${stor1(x.f)}»`, svar: x.o, feil: f.map(y => y.o), hint: "Les forklaringen en gang til, og prøv ordene ett for ett.", losning: `Det heter **${x.o}**. ${f.map(y => `«${stor1(y.o)}» er noe annet: ${pkt(y.f)}`).slice(0, 2).join(" ")}` }; },
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva passer til «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Kjenner du igjen en del av ordet?", losning: `**${stor1(x.o)}:** ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Deler på en tegning: t trykk på navnet, g trykk på den som gjør dette, s hva heter delen med spørsmålstegn, j hva gjør den, m koble navn og jobb
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?" } = {}) => {
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), blant = L.map(x => x.k), svar = x => ({ t: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  const merket = x => F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" });
  return {
    t: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `Trykk på **${x.navn}**.`, bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(liten1(x.f))}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(x.f)}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: "Hva heter delen med spørsmålstegnet?", fig: merket(x), svar: x.navn, feil: f.map(y => y.navn), hint, losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}` }; },
    j: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: "Hva stemmer om delen med spørsmålstegnet?", fig: merket(x), svar: pkt(stor1(x.f)), feil: f.map(y => pkt(stor1(y.f))), hint: "Finn først ut hva delen heter.", losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, hvis: Object.fromEntries(f.map(y => [pkt(stor1(y.f)), `Det gjelder ${y.navn}.`])) }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x.navn)}:** ${pkt(liten1(x.f))}`).join("\n") }; }
  };
};
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: los || `Riktig rekkefølge: ${D(l).map(liten1).join(" → ")}.` }; }; };
// Stegene i en teknikk: b legg bildene i rekkefølge, n hva er neste steg på bildet
const TILT = (id, i, b = 150) => F.teknikk(id, i, { b, nr: false, alt: "Et steg i arbeidet" });
const stegene = ider => ({
  b: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, l = [...Array(m).keys()], v = m > 4 ? r.trekk(l, 4).sort((a, b) => a - b) : l; return { type: "rekke", sp: `Slik gjør du det: **${T.navn}**. Legg bildene i riktig rekkefølge.`, svar: v.map(i => ({ f: TILT(id, i + 1) })), hint: "Se på hva som er ferdig på hvert bilde. Det minst ferdige kommer først.", losning: v.map((i, j) => `${j + 1}. ${T.steg[i]}`).join("\n") }; },
  n: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, i = r.hel(0, m - 2), andre = r.trekk([...T.steg.keys()].filter(j => j !== i + 1 && j !== i), 2); return { type: "valg", sp: `Teknikken er **${T.navn}**. Dette er ferdig:\n\n«${T.steg[i]}»\n\nHvilket bilde viser neste steg?`, svar: { f: TILT(id, i + 2, 210) }, feil: andre.map(j => ({ f: TILT(id, j + 1, 210) })), hint: "Tenk deg at du står med materialet i hendene. Hva må skje nå?", losning: `Neste steg: ${T.steg[i + 1]}` }; }
});
// Utvalg fra en liste med ferdige funksjoner: hver har g (gradene) og f(n, r)
const lista = l => (n, r) => r.av(l.filter(x => x.g.includes(n))).f(n, r);
// En regneoppgave. hvis: [[galt svar, kommentar], …]
const regnut = (sp, svar, enhet, hint, losning, hvis = [], mer = {}) => ({ type: "tall", sp, svar, enhet, hint, losning, hvis: Object.fromEntries(hvis.filter(x => Math.abs(x[0] - svar) > 1e-9).map(([v, t]) => [tall(v), t])), ...mer });
// Tegne og lage selv, uten at siden kan rette: eleven krysser av
const tegnsel = l => (n, r) => { const x = r.av(l.filter(y => y.g.includes(n))); return { type: "tegnfelt", ...x.o, sp: x.sp, sjekk: x.sjekk, hint: x.hint, losning: x.los }; };
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:center">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
const NAVN = ["Nora", "Jonas", "Amina", "Emil", "Thea", "Yusuf", "Ingrid", "Elias", "Aisha", "Mikkel", "Linh", "Noah", "Máret", "Filip", "Zara", "Oskar"];
// Mållinje med strek i begge ender
const STREK = (x1, y1, x2, y2) => { const v = x1 === x2; return F.linje(x1, y1, x2, y2, { b: 2 }) + [[x1, y1], [x2, y2]].map(([x, y]) => v ? F.linje(x - 5, y, x + 5, y, { b: 2 }) : F.linje(x, y - 5, x, y + 5, { b: 2 })).join(""); };
/* ---------- Farge og stemning ---------- */
// Et verk i et spørsmål (stort, med tittel) og som svar å velge i (lite, uten tittel)
const VERK = (id, o = {}) => F.kunstverk(id, { maks: 330, tittel: true, ...o }), LITE = (id, alt) => ({ f: F.kunstverk(id, { liten: true, maks: 170, alt: alt || F.KUNST[id].alt }) });
const TITTEL = id => `«${F.KUNST[id].t}»${F.KUNST[id].k ? " av " + F.KUNST[id].k : ""}`;
FIG.verk = id => VERK(id);
FIG.motiv = (m, p) => F.fargemotiv(m, p);
FIG.palett = p => F.palett(p);
FIG.sirkel = (...m) => F.fargesirkel({ navn: true, merk: m.length ? m : undefined });
const FPAL = { varm: ["varme farger", ["kald", "gråtoner", "natt"], "Rødt, oransje og gult ligger ved siden av hverandre i fargesirkelen."], kald: ["kalde farger", ["varm", "gråtoner", "komplementær"], "Blått, blågrønt og blåfiolett er de kalde fargene."], "gråtoner": ["bare gråtoner", ["varm", "kald", "komplementær"], "Her er det svart, hvitt og alt imellom, uten farge."], "komplementær": ["komplementærfarger", ["gråtoner", "nabo", "kald"], "Blått og oransje ligger rett overfor hverandre i malerens fargesirkel."], nabo: ["nabofarger", ["komplementær", "gråtoner", "natt"], "Gult, gulgrønt og grønt ligger ved siden av hverandre i fargesirkelen."] };
const frVelg = (n, r) => { const k = r.av(Object.keys(FPAL).slice(0, n < 3 ? 4 : 5)), P = FPAL[k], m = r.av(["landskap", "stilleben", "by"]), b = p => ({ f: F.fargemotiv(m, p) }); return { type: "valg", sp: `Hvilket bilde er malt med **${P[0]}**?`, svar: b(k), feil: P[1].map(b), hint: "Se bort fra motivet. Hvilke farger er det mest av?", losning: P[2] }; };
const frHva = (n, r) => { const k = r.av(Object.keys(FPAL)), P = FPAL[k], m = r.av(["landskap", "stilleben", "by"]); return { type: "valg", sp: "Alle bildene i serien har samme motiv, men ulike farger.\n\nHva slags farger er brukt her?", fig: F.fargemotiv(m, k), svar: stor1(P[0]), feil: P[1].filter(x => FPAL[x]).concat(["varm", "kald", "nabo", "gråtoner"]).filter((x, i, l) => l.indexOf(x) === i && x !== k && !(k === "varm" && x === "nabo") && !(k === "kald" && x === "nabo")).slice(0, 3).map(x => stor1(FPAL[x][0])), hint: "Finn de to fargene det er mest av. Hvor ligger de i fargesirkelen?", losning: P[2] }; };
const FVERK = [["innhostning", 0], ["kalven", 0], ["rutevev", 0], ["vinternatt", 1], ["vannliljer", 1], ["atkins_alge", 1], ["stetind", 2], ["thaulow_vinter", 2], ["kollwitz_selv", 2], ["skogtroll", 2]];
const FKURV = ["Mest varme farger", "Mest kalde farger", "Mest gråtoner"], FKHV = ["gult, oransje og rødbrunt tar størst plass", "blått og blågrønt tar størst plass", "nesten alt er svart, hvitt, grått og brungrått"];
const frVerk = (n, r) => { const l = [0, 1, 2].flatMap(k => r.trekk(FVERK.filter(x => x[1] === k), n < 3 ? 1 : 2)); return { type: "sorter", sp: "Hvilke farger er det mest av i verkene?", kurver: FKURV, ting: r.bland(l).map(([id, k]) => [LITE(id), k]), hint: "Myser du, forsvinner detaljene. Da ser du hvilken farge som tar størst plass.", losning: l.map(([id, k]) => `${TITTEL(id)}: ${FKHV[k]}.`).join("\n") }; };
const KOMPL = [["rød", "grønn"], ["gul", "fiolett"], ["blå", "oransje"]];
const frKompl = (n, r) => { const [a, b] = r.av(KOMPL.flatMap(([x, y]) => [[x, y], [y, x]])); return { type: "valg", sp: `Hva er komplementærfargen til **${a}** i malerens fargesirkel?`, fig: n < 3 ? F.fargesirkel({ navn: true, merk: [a] }) : undefined, svar: { f: F.farge(b) }, feil: r.trekk(["rød", "grønn", "gul", "fiolett", "blå", "oransje"].filter(x => x !== a && x !== b), 3).map(x => ({ f: F.farge(x) })), hint: "Gå rett over sirkelen, gjennom midten.", losning: `**${stor1(a)}** og **${b}** ligger rett overfor hverandre. Side om side får de hverandre til å lyse sterkere.` }; };
const FBL = { enkel: [[["rød", "gul"], "oransje"], [["gul", "blå"], "grønn"], [["rød", "blå"], "fiolett"], [["blå", "hvit"], "lyseblå"], [["svart", "hvit"], "grå"]] };
const frEnkel = (n, r) => { const [l, ut] = r.av(FBL.enkel); return { type: "fargebland", enkel: true, sp: `Velg de to klattene som blir **${ut}** når du blander dem.`, svar: l, tuber: l.includes("hvit") ? ["rød", "blå", "hvit", "svart"] : ["gul", "rød", "blå", "hvit"], hint: l.includes("hvit") ? "Hvitt gjør en farge lysere og svakere." : "Ligger fargen mellom to grunnfarger i sirkelen?", losning: `**${stor1(l[0])}** og **${l[1]}** blir **${ut}**. Hvor nøyaktig fargen blir, kommer an på malingen din.` }; };
const FOPP = [
  ["en varm solnedgang", { gul: 3, magenta: 1 }, "Mye gult og litt magenta gir en varm oransje.", "3"], ["en varm grønn, som vårløv i sol", { gul: 3, cyan: 1 }, "Mer gult enn cyan gjør grønnfargen varm.", "345"], ["en kald grønn, som havvann", { gul: 1, cyan: 3 }, "Mer cyan enn gult gjør grønnfargen kald.", "345"], ["en lys himmel", { cyan: 1, hvit: 3 }, "Litt cyan i mye hvitt gir lyseblått. Begynn med hvitt.", "3"], ["en mørk kveldshimmel", { cyan: 3, magenta: 2, svart: 1 }, "Cyan og magenta gir blått. Litt svart gjør det mørkt.", "45"], ["en lys ferskenfarge, som en aprikos", { magenta: 1, gul: 1, hvit: 4 }, "Magenta og gult gir en varm rødfarge. Mye hvitt gjør den lys og myk.", "45"], ["en blå natt", { cyan: 2, magenta: 1 }, "Dobbelt så mye cyan som magenta gir blått.", "34"], ["en gyllen høståker", { gul: 4, magenta: 1, svart: 1 }, "Gult med litt magenta og en klatt svart blir gyllenbrunt.", "5"]
];
const frBland = (n, r) => { const [navn, svar, los] = r.av(FOPP.filter(x => x[3].includes(n))); return { type: "fargebland", sp: `Bland fargen til **${navn}**.`, svar, tuber: ["gul", "magenta", "cyan", "hvit", "svart"], tol: 7, hint: `Du trenger ${og(Object.keys(svar))}. Begynn med det lyseste.`, losning: `${los} Oppskriften: ${og(Object.entries(svar).map(([k, v]) => `${v} ${v === 1 ? "del" : "deler"} ${k}`))}. Ekte maling kan oppføre seg litt annerledes.` }; };
const frRegn = lista([
  { g: "23", f: (n, r) => { const a = r.av([2, 3, 4]), g = r.av([2, 3, 5]); return regnut(`Oransje blandes av ${a} deler gult og 1 del rødt. Du bruker ${a * g} teskjeer gult.\n\nHvor mange teskjeer rødt trenger du?`, g, "ts", "Hvor mange ganger større er blandingen din?", `${a * g} : ${a} = ${g}. Blandingen er ${g} ganger så stor, så du trenger **${g} ts** rødt.`, [[a * g, "Da får du like mye av begge, og fargen blir rødere."]]); } },
  { g: "345", f: (n, r) => { const [a, b] = r.av([[3, 1], [4, 1], [2, 1], [3, 2], [5, 1]]), g = r.av([5, 10, 20]); return regnut(`Bakgrunnen skal være lyseblå: ${a} deler hvitt og ${b} ${b === 1 ? "del" : "deler"} blått. Du trenger ${(a + b) * g} ml maling i alt.\n\nHvor mange ml **blått** er det?`, b * g, "ml", "Hvor mange deler er det i alt?", `${a} + ${b} = ${a + b} deler. ${(a + b) * g} : ${a + b} = ${g} ml per del. Blått: ${b} · ${g} = **${b * g} ml**.`, [[a * g, "Det er det hvite."], [g * (b === 1 ? a + b : 1), "Finn hvor mye én del er, og gang med antall deler blått."]]); } }
]);
const frRek = (n, r) => { const f = r.av(["blå", "rød", "grønn", "fiolett"]), hv = r.av([0, 1]), D1 = hv ? [[1, 0], [1, 1], [1, 2], [1, 6]] : [[1, 0], [6, 1], [3, 1], [1, 1]]; const b = ([a, c]) => ({ f: F.farge(F.farge.bland(c ? { [f]: a, [hv ? "hvit" : "svart"]: c } : { [f]: a })) }); return { type: "rekke", sp: hv ? `Du blander mer og mer hvitt i ${f} maling. Sorter fra **mørkest** til **lysest**.` : `Du blander mer og mer svart i ${f} maling. Sorter fra **lysest** til **mørkest**.`, svar: D1.map(b), hint: "Finn den rene fargen først. Den har ingenting blandet i seg.", losning: hv ? "Hvitt gjør fargen lysere og svakere. Slike farger kan gi en lett og myk stemning." : "Svart gjør fargen mørkere og mer dempet. Bruk lite om gangen, for svart tar fort over." }; };
const frQ = lesQ(`
12 # Hvilke farger kaller vi **varme**? # Rødt, oransje og gult # Blått, turkis og grønt|Svart, hvitt og grått|Alle farger som er mørke # Mange tenker på sol og ild. Ordet beskriver hvordan fargen virker, og ikke om den er varm å ta på. # Hvilke farger har et bål?
12 # Du skal male en iskald vinternatt. Hvilken palett passer best? # Blått, blågrått og hvitt # Oransje, gult og rødt|Rosa, gult og lysegrønt|Rødt og grønt # Kalde, mørke farger får oss ofte til å tenke på kulde og natt. # Hvilke farger har skyggene i snøen? # motiv:landskap:natt
12 # Hva er **stemning** i et bilde? # Følelsen eller inntrykket bildet gir # Hvor stort bildet er|Hvor mange farger som er brukt|Hva slags pensel som er brukt # Samme motiv kan virke lystig, trist eller nifst når fargene skiftes ut. # Hva forandrer seg når du skrur av lyset i et rom?
123 # Hva skjer når du blander litt av **komplementærfargen** i en sterk farge? # Den blir mer dempet og gråbrun # Den blir enda sterkere|Den blir hvit|Den skifter til en helt ny, klar farge # Litt grønt i rødt gjør rødfargen roligere. Mange malere demper fargene slik i stedet for å bruke svart. # Fargene ligger rett overfor hverandre. Hva gjør de med hverandre i en blanding?
234 # Monet malte denne kirken i Rouen mange ganger. Hvorfor er den blå her? # Han malte lyset på veggen # Kirken er bygd av blå stein|Malingen har skiftet farge|Han hadde bare blå maling # Her er veggen i skygge, og fargene blir kalde. I sollys malte han den i gult og hvitt. # Er steinen den samme hele dagen? # verk:katedral_blaa
234 # Hva kaller vi et bilde der nesten alt er malt i **én** farge i ulike lysheter? # Monokromt # Komplementært|Tredelt|Analogt # «Mono» betyr én, og «krom» kommer av ordet for farge. «Vinternatt i Rondane» er nesten monokromt. # Hva betyr «mono»? # verk:vinternatt
234 # Den lille lykta fanger blikket med en gang. Hvorfor? # Den er varm mot alt det kalde # Den er det største i bildet|Den er malt med lengre strøk|Den er tegnet uten farge # En liten flekk med en farge som skiller seg ut, blir et blikkfang. # Hvilken farge har resten av bildet? # verk:japansk_lykt
234 # Vil du at noe skal se ut til å være **langt borte**, kan du male det … # blåere og lysere # rødere og sterkere|med svarte konturer|med flere detaljer # Kalde og lyse farger trekker seg bakover, varme og sterke ser ut til å komme nærmere. # Hvilken farge har fjellene lengst borte på en klar dag?
345 # Hvilke farger får hverandre til å lyse mest når de ligger **side om side**? # Komplementærfarger # Farger i samme lyshet|Nabofarger|To gråtoner # Derfor kan en liten oransje flekk skinne på en blå flate. # Hvor i fargesirkelen er forskjellen størst? # palett:komplementær
345 # Betyr rødt det samme over hele verden? # Nei, det varierer med tid og sted # Ja, rødt betyr alltid fare|Ja, rødt betyr alltid kjærlighet|Nei, for farger kan ikke ha betydning # Hos oss forbinder mange rødt med både kjærlighet, fare og stopp. I Kina brukes rødt mye ved fest. # Tenk på et hjerte og et stoppskilt.
345 # Van Gogh ville at dette rommet skulle gi en følelse av **hvile**. Hvordan vet vi det? # Han skrev om det i brev # Alle blir trøtte av bildet|Det står på veggen i maleriet|Alle bilder med seng betyr hvile # Når vi vet hva kunstneren har sagt eller skrevet, kan vi si hva som var meningen. Ellers sier vi hvordan bildet virker på oss. # Hva slags kilde kan fortelle hva en kunstner tenkte? # verk:soverommet
345 # Du vil gjøre et rødt felt roligere uten å gjøre det mørkere. Hva kan du prøve? # Blande inn hvitt og grønt # Blande inn litt mer rødt og gult|Legge svart kontur rundt|Male det blankt # Grønt demper rødfargen, og hvitt holder den lys. Prøv på et eget ark først. # Hvilken farge demper rødt?
45 # To elever bruker de samme fargene, men det ene bildet virker mye roligere. Hva kan forklare det? # Det har jevne flater og få kontraster # Det er malt på et mye større bord i klasserommet|Det er malt av den eldste eleven|Det henger lavere på veggen # Stemning kommer av farge, form, strøk og kontrast sammen. # Hva mer enn farge kan være ulikt?
45 # Du maler et bilde i bare kalde farger, men det blir kjedelig. Hvilken endring gir sterkest virkning med minst arbeid? # En liten, varm flekk # Enda mer blått overalt|Svart strek rundt alt|Et større ark # En aksent i en farge fra den andre siden av sirkelen løfter resten. # Tenk på et vindu med lys i en mørk natt.
5 # Hva er den **beste** begrunnelsen for et fargevalg? # «Jeg brukte grått og mørk blå fordi det skulle virke ensomt.» # «Jeg brukte grått fordi tuben lå der.»|«Blått er alltid trist, så det måtte bli blått.»|«Jeg brukte alle fargene så ingen ble glemt.» # En god begrunnelse sier hva du ville oppnå, og hvordan fargen hjelper. # Hvem av dem sier noe om virkningen?
5 # Du blander magenta og grønt i like mengder og får gråbrunt. Hvorfor? # De demper hverandre # Malingen er for gammel til å brukes|Penselen er for liten|To farger blir alltid gråbrune # Nabofarger gir klare blandinger, mens farger overfor hverandre gir gråbrune. # Hvor ligger de to fargene i sirkelen?
`);
const frP = lesP(`
12 # Rødt, oransje og gult kalles varme farger. # Blått og turkis kalles varme farger.
12 # Hvitt gjør en farge lysere. # Svart gjør en farge lysere.
12 # Samme motiv kan få ny stemning med nye farger. # Stemningen er alltid den samme når motivet er likt.
123 # Rød og grønn er komplementærfarger i malerens sirkel. # Rød og oransje er komplementærfarger i malerens sirkel.
234 # Varme farger ser ofte ut til å komme nærmere. # Kalde farger ser ofte ut til å komme nærmere.
234 # Skygger kan males i blått og fiolett. # Skygger må males i svart.
345 # Hva en farge forbindes med, varierer fra sted til sted. # Hver farge har én betydning som gjelder overalt.
345 # Litt komplementærfarge demper en sterk farge. # Litt komplementærfarge gjør en sterk farge enda klarere i blandingen.
45 # En liten, varm flekk kan bli blikkfang i et kaldt bilde. # Bare store flekker kan bli blikkfang.
45 # Nabofarger gir ofte et rolig bilde. # Komplementærfarger gir alltid det roligste bildet.
`);
const frLag = tegnsel([
  { g: "234", sp: "Tegn et **enkelt landskap** med fargene på skjermen: en strek for horisonten, et fjell og et hus. Velg kalde farger, og gi huset ett varmt vindu.", o: { format: "liggende", farger: ["blå", "turkis", "fiolett", "svart", "oransje"] }, sjekk: ["Nesten hele bildet har kalde farger", "Bare ett sted er varmt", "Du ser huset med en gang"], hint: "Begynn med de store flatene.", los: { t: "Det varme vinduet blir blikkfang fordi alt rundt er kaldt.", f: F.fargemotiv("landskap", "natt") } },
  { g: "345", sp: "Tegn **samme form tre ganger**, for eksempel et tre. Gi hver av dem sin egen stemning bare med farge.", o: { format: "liggende", farger: ["rød", "oransje", "gul", "blå", "fiolett", "grønn", "svart"] }, sjekk: ["De tre formene er like", "Hver form har høyst tre farger", "En annen kan si hvilken som er roligst"], hint: "Velg palettene først: en varm, en kald og en med sterke kontraster.", los: "Når formen er lik, er det bare fargen som lager forskjellen. Da ser du hvor mye den betyr." }
]);
femte({
  id: "kh5-fargestemning", kap: "Tegne, farge og fotografere", navn: "Farger gir stemning", ikon: "🎨", om: "Samme motiv, helt ny følelse.",
  forklar: () => [
    { t: "Her er det samme landskapet to ganger. Bare fargene er byttet. Likevel får bildene hver sin **stemning**.", f: kol(F.fargemotiv("landskap", "varm"), F.fargemotiv("landskap", "natt")) },
    { t: "I malerens fargesirkel kalles gult, oransje og rødt **varme** farger. Blått og blågrønt kalles **kalde**. Varme farger ser ofte ut til å komme nærmere.", f: F.fargesirkel({ navn: true }) },
    { t: "Kunstneren kan male lyset og ikke bare tingen. Monet malte den samme kirken i Rouen mange ganger, her i skygge og i sol.", f: F.sammenlign("katedral_blaa", "katedral_sol", { tittel: true }) },
    { t: "Natta utenfor er blå og mørk i «Japansk lykt». Den lille, varme lykta blir et **blikkfang**. En slik flekk kalles en aksent.", f: VERK("japansk_lykt") },
    { t: "**Komplementærfarger** ligger rett overfor hverandre: rød og grønn, gul og fiolett, blå og oransje. Side om side lyser de. Blandet sammen blir de mørke og grålige.", f: kol(F.fargemotiv("stilleben", "komplementær"), F.blanding(["blå", "oransje"], { navn: false })) },
    { t: "Prøv å blande. Litt svart eller litt av komplementærfargen **demper**, og hvitt gjør fargen lysere. Modellen er forenklet, og ekte maling varierer.", f: F.sim("malingsbland", { gul: 1, magenta: 2, cyan: 0, hvit: 2, svart: 0 }) },
    { t: "**Mal selv:** Brett et ark i fire. Tegn det samme enkle motivet i hver rute. Mal det med varme farger, kalde farger, bare én farge, og kalde farger med én varm flekk. Bruk vannfarger og 45 minutter. Du har lyktes når medelever kan gi hver rute en tittel som passer til stemningen **uten hjelp**.", f: F.fargemotiv("by", "kald") }
  ],
  oppgave: blanding(["vhkeeqpqK", "vhkeKqqpnRL", "hVKqqbbRnpLT", "hVqqKbbnpLT", "qqqVbbnpL"], { v: frVelg, h: frHva, k: frKompl, e: frEnkel, K: frVerk, V: frVerk, b: frBland, R: frRek, T: frRek, n: frRegn, q: spm(frQ), p: sanne(frP, "Tenk på fargesirkelen og på bildene du har sett."), L: frLag }),
  rask: raskAv(`
Overfor rød # grønn
Overfor gul # fiolett
Overfor blå # oransje
Gul og blå blir # grønn
Rød og gul blir # oransje
Rød og blå blir # fiolett
Rød og hvit blir # rosa
Svart og hvit blir # grå
Bare én farge # monokromt
Rødt, oransje og gult # varme farger
Blått og turkis # kalde farger
`)
});
/* ---------- Følelser og meninger i kunst ---------- */
const fvSkrik = delene("verk_skrik", `
himmel # himmelen # Lange, bølgende striper i rødt, gult og blått. # 12345
folk # to personer # De går rolig videre og ser ikke ut til å merke noe. # 2345
bro # broa # Rette, skrå linjer leder blikket innover. # 12345
vann # fjorden # Malt med de samme bølgene som himmelen. # 345
figur # figuren # Holder hendene mot ansiktet, og kroppen bølger. # 123
`, { om: "«Skrik» av Edvard Munch", jobb: "Let i «Skrik» av Edvard Munch. Hva er dette?", hint: "Se etter forskjellen på rette og bølgende linjer." });
const fvDans = delene("verk_livets_dans", `
hvit # kvinnen i hvitt # Hun rekker hånden mot en blomst. # 1234
rod # kvinnen i rødt # Hun danser midt i bildet. # 123
svart # kvinnen i svart # Hun står alene med foldede hender. # 12345
maane # månen og speilingen # Den lager en lys søyle i vannet. # 2345
`, { om: "«Livets dans» av Edvard Munch", jobb: "Let i «Livets dans» av Edvard Munch. Hvem eller hva er dette?", hint: "Begynn i den ene siden og gå rolig bortover." });
const fvKamp = delene("verk_kampen", `
brod # brødet # En hånd rekker det ut fra en dør vi bare ser litt av. # 12345
barn # barna # De står ytterst i trengselen, lengst fra brødet, og må vente. # 2345
gate # den tomme gata # Her er det god plass, men nesten ingen mennesker. # 345
lykt # gatelykta # Den deler bildet i to: trengselen og det tomme. # 345
spann # spannene # De skal bruke dem til å bære maten hjem i. # 123
`, { om: "«Kampen for tilværelsen» av Christian Krohg", jobb: "Let i «Kampen for tilværelsen» av Christian Krohg. Hva er dette?", hint: "Følg hendene. Hva strekker alle seg mot?" });
const flett = (G, k) => (n, r) => r.av(G)[k](n, r), FVD = [fvSkrik, fvDans, fvKamp];
const feVelg = (n, r) => { const L = [["spisse former og sterke kontraster, så det virker sint eller farlig", "sint", ["rolig", "glad", "trist"], "Trekanter, skrå linjer og rødt mot svart gir uro."], ["vannrette, myke bølger og få farger, så det virker rolig", "rolig", ["sint", "energisk", "glad"], "Vannrette linjer og små forskjeller mellom fargene gir ro."], ["runde former og klare, lyse farger, så det virker lystig", "glad", ["sint", "trist", "redd"], "Runde former som sprer seg, og lyse farger gjør bildet lett."], ["loddrette linjer nedover og grå, tunge farger, så det virker trist", "trist", ["energisk", "glad", "sint"], "Linjene faller nedover, og fargene er dempet."]], [t, u, f, los] = r.av(L), fro = r.hel(1, 6); return { type: "valg", sp: `Bildene har bare former og farger.\n\nHvilket bruker **${t.split(", så")[0]}**?`, svar: { f: F.uttrykk(u, { fro }) }, feil: f.map(x => ({ f: F.uttrykk(x, { fro }) })), hint: "Se på linjene først: Er de vannrette, skrå eller loddrette?", losning: `${los} Mange vil si at det virker ${{ sint: "sint eller farlig", rolig: "rolig", glad: "lystig", trist: "trist" }[u]}, men folk kan oppleve det ulikt.` }; };
const FEV = [["skrik", "bølgende linjer"], ["vinternatt", "kalde farger"], ["trett", "kroppsspråk"], ["kollwitz_selv", "lys mot mørke"], ["pikene_broen", "en skrå linje som leder innover"], ["dans_storstuen", "bevegelse"], ["maanen", "personer sett bakfra"]];
const FEH = { "bølgende linjer": "Himmel, vann og kropp er malt med de samme svingene.", "kalde farger": "Nesten hele bildet er blått.", "kroppsspråk": "Den tunge armen og hodet som hviler, forteller hvordan hun har det.", "lys mot mørke": "Den ene siden av ansiktet er lys, den andre er tegnet med brede, svarte strøk.", "en skrå linje som leder innover": "Rekkverket går på skrå fra hjørnet og inn i bildet.", "bevegelse": "Skjørtene er malt uklart og står ut, så vi kjenner farten.", "personer sett bakfra": "Vi ser ikke ansiktene, men vi ser det samme som dem." };
const feVirk = (n, r) => { const [id, v] = r.av(FEV); return { type: "valg", sp: `Hvilket virkemiddel er **tydeligst** i dette verket?`, fig: VERK(id), svar: stor1(v), feil: { skrik: ["Rutemønster", "Speilsymmetri", "Tom, hvit bakgrunn"], vinternatt: ["Varme farger", "Rette hjørner", "Mye tekst"], trett: ["Sterke farger", "Rutemønster", "Skrift"], kollwitz_selv: ["Mange klare farger", "Speilsymmetri", "Rutemønster"], pikene_broen: ["Bare gråtoner", "Speilsymmetri", "Tom, hvit bakgrunn"], dans_storstuen: ["Klare, lyse farger", "Speilsymmetri", "Rutemønster"], maanen: ["Klare, lyse farger", "Rutemønster", "Bevegelse i stor fart"] }[id], hint: "Prøv ett og ett svar. Kan du peke på det i bildet?", losning: `${FEH[v]} Du skal kunne peke på et virkemiddel i bildet.` }; };
// «Pikene på broen» har også bølger og personer sett bakfra, så den står ikke sammen med dem
const fePar = (n, r) => { const G = [...r.av([["pikene_broen"], ["skrik", "maanen"]]), r.av(["kollwitz_selv", "dans_storstuen"])], l = r.trekk(FEV.filter(x => !G.includes(x[0])), n < 4 ? 3 : 4); return { type: "par", sp: "Koble verket og virkemiddelet som er tydeligst.", par: l.map(([id, v]) => [LITE(id), stor1(v)]), hint: "Ta først det du kan peke på med fingeren.", losning: l.map(([id, v]) => `${TITTEL(id)}: ${FEH[v]}`).join("\n") }; };
const feTrinn = kurvene(["Jeg ser", "Jeg tror", "Jeg vet fra en kilde"], `
0 # Himmelen er rød og gul. # Alle kan peke på det i bildet.
0 # Figuren holder hendene mot ansiktet. # Det synes i bildet.
0 # Kvinnen til høyre har svart kjole. # Alle kan peke på det.
0 # Linjene i vannet bølger. # Det synes i bildet.
0 # En hånd rekker ut et brød. # Det synes i bildet.
1 # Kanskje figuren hører noe skremmende. # «Kanskje» viser at det er en tolkning.
1 # Det virker som om hun er ensom. # Det er noe du tolker ut fra det du ser.
1 # Den tomme gata får meg til å tenke på kulde. # Det handler om hvordan bildet virker på deg.
1 # Jeg opplever fargene som urolige. # En annen kan oppleve dem på en annen måte.
2 # Munch malte «Skrik» i 1893. # Årstallet må du slå opp, for eksempel hos museet.
2 # Krohg ville at folk som hadde det godt, skulle se nøden. # Det står i kilder om Krohg. Du kan ikke se det i bildet.
2 # Søsteren til Munch døde da hun var 15 år. # Det vet vi fra kilder om livet hans.
2 # Kandinskij sammenlignet maleri med musikk. # Han skrev selv om det.
`, { sp: "Tre måter å snakke om kunst på. Sorter setningene.", en: t => `«${pkt(t)}»\n\nHva slags setning er dette?`, alle: (k, i) => ["Hvilke setninger sier bare det du kan **se** i et bilde?", "Hvilke setninger er en **tolkning**?", "Hvilke setninger må du ha en **kilde** til?"][i], hint: "Kan du peke på det? Kan andre være uenige? Må du slå det opp?" });
const feQ = lesQ(`
12 # Hva er et **virkemiddel** i et bilde? # Noe kunstneren bruker for å skape en virkning # Verktøyet bildet henger på veggen med|Prisen på bildet|Navnet på museet # Linje, farge, lys, form og komposisjon er virkemidler. # Hva kan en kunstner endre for å få bildet til å virke annerledes?
12 # Hva gir ofte mest **ro** i et bilde? # Vannrette linjer og få kontraster # Spisse trekanter og skrå linjer|Mange sterke farger om hverandre|Tykke, svarte sikksakkstreker # Vannrette linjer minner oss om noe som ligger stille, som en horisont. # Hvilken strek ligner på et stille hav?
12 # Hva gir ofte mest **uro**? # Skrå og takkete linjer # Vannrette linjer|En jevn, lys flate|En sirkel midt i bildet # Noe som står på skrå, ser ut som det er i bevegelse eller kan falle. # Hvilken strek ligner på et lyn?
123 # Hva er et **symbol**? # Et bilde eller en ting som står for noe mer # En feil i et maleri|En signatur nederst i hjørnet|En farge som ikke passer # Et hjerte kan stå for kjærlighet, og en due for fred. Hva et symbol betyr, kan variere fra sted til sted. # Hva tenker mange på når de ser et hjerte?
234 # Munch har malt himmelen og figuren med samme slags linjer. Hva blir virkningen? # Det ser ut som hele naturen skjelver # Figuren ser ut til å sove|Bildet ser ut som et kart|Himmelen ser ut til å være langt borte # Når formene ligner, hører de sammen for øyet. # Sammenlign streken rundt kroppen med stripene over. # verk:skrik
234 # Søsteren til Munch, Sophie, døde da hun var 15 år. Han skrapte og malte dette bildet om mange ganger. Hva kan vi se av det? # Ru striper og riper i malingen # At bildet er uten farger|At figurene står på hodet|At lerretet er rundt # Overflaten forteller hvordan han arbeidet, og den passer til et minne som gjør vondt. # Se på selve malingen, ikke på motivet. # verk:syke_barn
234 # Bildet viser en kø for brød i Kristiania, som nå heter Oslo. Hva får oss til å se på hånden med brødet? # Mange hender strekker seg mot den # Den er det største i bildet|Den er malt i neonfarger|Det er en pil malt på veggen # Hender, armer og blikk virker som piler. De leder oss dit kunstneren vil. # Følg retningen på armene. # verk:kampen
234 # Vi ser de to mennene bakfra. Hva gjør det med oss som ser på? # Vi ser det samme som dem # Vi ser hva de tenker|Vi ser at de er sinte|Vi ser at de går mot oss # Caspar David Friedrich malte ofte mennesker bakfra. Det er som om vi står der sammen med dem. # Hvor ser de? Hvor ser du? # verk:maanen
345 # Hva kan vi si **sikkert** om dette verket bare ved å se på det? # Hun hviler hodet på armen # Hun har jobbet i ti timer|Hun savner noen|Hun heter Marie # Resten er gjetning eller noe du må ha en kilde til. Tittelen er «Trett», og den gir også et hint. # Hva kan du peke på? # verk:trett
345 # Kandinskij ville at farger og linjer skulle vekke følelser, slik … gjør. Hva sammenlignet han med? # musikk # matte|sport|matlaging # Musikk uten ord kan også gjøre oss glade eller urolige. Her er det bare noen få ting vi kan kjenne igjen. # Hva annet kan gi følelser uten ord? # verk:improvisasjon
345 # To elever opplever samme bilde helt ulikt. Hva er riktig? # Begge kan ha rett når de viser til noe i bildet # Bare den som liker bildet, har rett|Bare kunstneren får si noe om bildet|Den som svarer først, har rett # En god tolkning begynner med «fordi»: Det virker trist fordi hodet er bøyd og fargene er mørke. # Hva gjør en tolkning god?
345 # Christian Krohg malte fattige i Kristiania i et bilde som er omtrent tre meter høyt. Hva kan den store størrelsen gjøre? # Gjøre det vanskelig å overse dem # Gjøre bildet lettere å bære|Gjøre fargene varmere|Gjøre historien usann # Før var det ofte konger og helter som ble malt så stort. Krohg ville at folk skulle se nøden. # Hvem pleide å få de største bildene?
45 # Hva mangler i denne setningen: «Bildet er trist»? # En begrunnelse fra bildet # Navnet på museet|Et utropstegn|Prisen på bildet # Si hva du ser, og hva det gjør med deg: «Det virker trist fordi alt er grått og hodet er bøyd.» # Hva ville du spurt om hvis noen sa det til deg?
45 # Mennesker kan si imot urett med kunst. Hva gjør et bilde til mer enn pynt? # Det får folk til å tenke over noe # Det henger i en gullramme|Det har mange farger|Det er malt av en voksen # Käthe Kollwitz tegnet mennesker i sorg og fattigdom. Bildene hennes sier noe om samfunnet. # Hva kan skje i hodet til den som ser? # verk:kollwitz_selv
5 # Du vil vise **ensomhet** uten å tegne et ansikt. Hvilken idé bruker et tydelig virkemiddel? # Én liten figur langt nede på et stort, tomt ark # Ti figurer i mange farger som danser|Skrive «ensom» med store bokstaver over hele arket|Tegne figuren så stor at den fyller arket # Tomrommet rundt gjør figuren liten og alene. # Hvor mye plass skal det være rundt? 
5 # Noen sier: «Alle mørke bilder er triste.» Hva er det beste svaret? # Det kommer an på motiv, lys og form også # Ja, det er en regel i kunsten|Nei, mørke bilder er alltid spennende|Ja, men bare når de er malt i Norge # «Jonsokbål» er mørkt, men viser fest rundt et bål. Ett virkemiddel avgjør ikke alene. # Finnes det en mørk scene som er koselig? # verk:jonsok
`);
const feP = lesP(`
12 # Skrå linjer kan gi et bilde uro. # Bare farger kan gi et bilde uro.
12 # Kunst kan vise følelser. # Kunst kan bare vise hvordan ting ser ut.
12 # Kroppsspråk kan vise følelser uten at vi ser ansiktet. # Vi må se ansiktet for å forstå noe om følelsene.
123 # Et hjerte brukes ofte som symbol på kjærlighet. # Et hjerte har ingen betydning når det er tegnet.
234 # Folk kan oppleve samme bilde ulikt. # Alle opplever et bilde på samme måte.
234 # Tomrom rundt en figur kan få den til å virke alene. # Tomrom rundt en figur betyr at bildet ikke er ferdig.
345 # En tolkning bør begrunnes med noe i bildet. # En tolkning trenger ingen begrunnelse.
345 # Hva kunstneren mente, må vi ha en kilde til. # Hva kunstneren mente, kan vi alltid se i bildet.
45 # Abstrakte bilder kan uttrykke noe uten ting vi kjenner igjen. # Et bilde må ha mennesker for å uttrykke noe.
45 # Kunst kan si imot urett. # Kunst kan ikke handle om samfunnet.
`);
const feRek = rekkene(`
123 # Du skal snakke om et kunstverk. Hva er en god rekkefølge? # Se stille på bildet|Si hva du ser|Finn virkemidlene|Si hvordan det virker, og hvorfor # Begynn med det alle kan være enige om. # Se → beskriv → finn virkemidler → tolk. Da har du noe å bygge tolkningen på.
345 # Du skal lage et bilde som viser en følelse. Hva er rekkefølgen? # Velg følelsen|Skriv ned farger, linjer og former som passer|Prøv tre små skisser|Velg den tydeligste og mal den stort|Spør noen hva de opplever # Du må vite hva du vil før du velger virkemidler. # Idé → virkemidler → små prøver → stort bilde → reaksjon fra andre.
`);
const feLag = tegnsel([
  { g: "123", sp: "Lag et **urolig** bilde bare med linjer og farger. Ingen ting, ingen ansikter.", o: { format: "kvadrat", farger: ["svart", "rød", "oransje", "gul", "blå"] }, sjekk: ["Bildet har skrå eller takkete linjer", "Det har sterke kontraster", "Det er ingen ting du kjenner igjen"], hint: "Tenk på et lyn, og ikke på et stille hav.", los: { t: "Et eksempel med de samme virkemidlene. Ditt skal se annerledes ut.", f: F.uttrykk("sint", { fro: 2 }) } },
  { g: "2345", sp: "Vis **ensomhet eller fellesskap** med bare prikker. Ingen ansikter og ingen ord.", o: { format: "liggende", farger: ["svart", "blå", "oransje"] }, sjekk: ["Avstanden mellom prikkene forteller noe", "Du har brukt tomrom med vilje", "Du kan forklare valget med en setning som har «fordi»"], hint: "Hvor langt er det mellom dem? Er noen av dem ulike?", los: "Én prikk langt fra de andre virker ofte alene. Prikker tett sammen virker som en gruppe. Avstand er et virkemiddel." }
]);
femte({
  id: "kh5-folelser", kap: "Tegne, farge og fotografere", navn: "Følelser og meninger i kunst", ikon: "💬", om: "Hvordan et bilde kan si noe uten ord.",
  forklar: () => [
    { t: "Edvard Munch malte ikke bare det han så. Han malte hvordan noe **kjentes**. Se hvordan himmelen, fjorden og kroppen bølger på samme måte.", f: VERK("skrik") },
    { t: "Det kunstneren bruker for å skape en virkning, kalles **virkemidler**: linjer, farger, lys, form, størrelse og tomrom.", f: F.bilde("verk_skrik", { navn: true }) },
    { t: "Linjer har stor virkning. Vannrette og myke linjer virker ofte rolige. Skrå og takkete linjer virker urolige.", f: kol(F.uttrykk("rolig"), F.uttrykk("sint")) },
    { t: "Kunst kan også ha en **mening** om samfunnet. Christian Krohg malte fattige som står i kø for brød. Han ville at folk som hadde det godt, skulle se nøden.", f: VERK("kampen") },
    { t: "Et **symbol** står for noe mer enn seg selv. De tre kvinnene i «Livets dans» kan være ulike tider i et liv: ung, midt i livet og gammel.", f: VERK("livets_dans") },
    { t: "Når du snakker om kunst, holder du tre ting fra hverandre:\n\n**Jeg ser** … (alle kan peke på det)\n**Jeg tror** … fordi … (din tolkning)\n**Jeg vet** … (du har en kilde)" },
    { t: "**Lag selv:** Trekk en lapp med en følelse. Lag et bilde på A4 med maling eller fargestifter i 40 minutter, uten ansikter og ord. Heng opp bildene. Du har lyktes når minst **to av tre** som ser det, nevner noe som ligner på følelsen din, og kan peke på hvorfor.", f: F.uttrykk("energisk") }
  ],
  oppgave: blanding(["VVtsqqprL", "VtgsSwqqprL", "KtgsSwfqqPRL", "KgjSwfqqPRL", "KgjSfqqqPrL"], { V: feVelg, K: feVirk, P: fePar, t: flett(FVD, "t"), g: flett(FVD, "g"), s: flett(FVD, "s"), j: flett(FVD, "j"), S: feTrinn.s, w: feTrinn.v, f: feTrinn.f, q: spm(feQ), p: sanne(feP, "Tenk på bildene du har sett, og hva du kan peke på."), r: feRek, R: feRek, L: feLag }),
  rask: raskAv(`
Virker ofte rolig # vannrette linjer
Virker ofte urolig # skrå linjer
Står for noe mer # symbol
Malte «Skrik» # Edvard Munch
Malte «Kampen for tilværelsen» # Christian Krohg
Alle kan peke på det # jeg ser
Min tolkning # jeg tror
Har en kilde # jeg vet
Bilde uten ting vi kjenner igjen # abstrakt
Viser følelser uten ansikt # kroppsspråk
`)
});
/* ---------- Foto: lys, vinkel og utsnitt ---------- */
FIG.vinkel = v => F.kameravinkel(v);
FIG.utsnitt = u => F.utsnitt(u);
FIG.komp = (k, m = "fyr") => F.komposisjon(k, m);
FIG.lys = l => F.kroppsform("kule", { lys: l });
const FVINK = { frosk: ["Froskeperspektiv", "Kameraet er lavt og ser opp. Personen virker stor."], normal: ["Øyehøyde", "Kameraet er like høyt som øynene. Vi møter personen som en likemann."], fugl: ["Fugleperspektiv", "Kameraet er høyt og ser ned. Personen virker mindre, og vi får oversikt."] };
const foVink = (n, r) => { const k = r.av(Object.keys(FVINK)); return { type: "valg", sp: "Hvilken kameravinkel er brukt?", fig: F.kameravinkel(k), svar: FVINK[k][0], feil: Object.keys(FVINK).filter(x => x !== k).map(x => FVINK[x][0]), hint: "Se på bakken og på hodet. Hvor høyt må kameraet ha vært?", losning: FVINK[k][1] }; };
const foVelg = (n, r) => { const [t, k] = r.av([["en trener som ser mektig ut", "frosk"], ["et barn som ser lite og alene ut", "fugl"], ["en venn du møter på like fot", "normal"], ["en superhelt som ruver", "frosk"], ["oversikt over der personen står", "fugl"]]); return { type: "valg", sp: `Du vil vise **${t}**. Hvilket bilde passer best?`, svar: { f: F.kameravinkel(k) }, feil: Object.keys(FVINK).filter(x => x !== k).map(x => ({ f: F.kameravinkel(x) })), hint: "Lavt kamera ser opp, høyt kamera ser ned. Hva gjør det med størrelsen?", losning: `${FVINK[k][0]}: ${FVINK[k][1]}` }; };
const foSimV = (n, r) => { const k = r.av(["frosk", "fugl", "normal"]), t = { frosk: "så personen ser **stor og mektig** ut", fugl: "så personen ser **liten** ut og vi får oversikt", normal: "til **øyehøyde**, så vi møter personen på like fot" }[k]; return { type: "sim", sim: "kameravinkel", sp: `Flytt kameraet ${t}.`, start: { hoy: k === "normal" ? r.av([.3, 3.6]) : k === "frosk" ? r.av([1.5, 3]) : r.av([.4, 1.5]) }, vis: ["hoy"], avlesning: false, maal: { hoyde: { frosk: [.1, .74], fugl: [2.1, 4], normal: [.8, 2] }[k] }, riktige: { hoy: { frosk: .3, fugl: 3.4, normal: 1.4 }[k] }, hint: "Dra i høyden og se hva som skjer med hodet og bakken.", losning: `${FVINK[k][0]}: ${FVINK[k][1]}` }; };
const FUT = { hund: ["Hunden ser opp på noe. Hva vil den ha?", "nært"], barn: ["Et barn koser seg med en is.", "nært"], "måke": ["En måke stuper mot isen.", ""], benk: ["En leser i fred og merker ingenting.", ""], hele: ["Hele stranda: hvem som er der, og hvor de er.", ""] };
const foHist = (n, r) => { const [k, ...f] = r.trekk(Object.keys(FUT), n < 3 ? 3 : 4); return r.av([0, 1]) ? { type: "valg", sp: "Alle bildene er fra den samme stranda. Hva forteller **dette** utsnittet?", fig: F.utsnitt(k), svar: FUT[k][0], feil: f.map(x => FUT[x][0]), hint: "Fortell bare det du ser innenfor rammen.", losning: "Fotografen velger hva vi får se. Det som er utenfor rammen, vet vi ingenting om." } : { type: "valg", sp: `Hvilket utsnitt forteller dette?\n\n«${FUT[k][0]}»`, svar: { f: F.utsnitt(k) }, feil: f.map(x => ({ f: F.utsnitt(x) })), hint: "Hva må være med for at vi skal forstå setningen?", losning: "Når du skjærer bort resten, blir det tydelig hva bildet handler om." }; };
const foSimU = (n, r) => { const nr = r.av([0, 1]); return { type: "sim", sim: "utsnitt", sp: nr ? "Fotografen vil ha et **nært** utsnitt. Gjør rammen passe stor." : "Fotografen vil ha en **oversikt** over hele stranda. Gjør rammen passe stor.", start: { x: 50, y: 60, z: nr ? 90 : 34, linjer: "nei" }, vis: ["x", "y", "z"], avlesning: n < 3, maal: { storrelse: nr ? [24, 42] : [76, 100] }, riktige: { x: r.av([20, 60, 80]), y: 60, z: nr ? 32 : 96 }, hint: "Liten ramme gir nært utsnitt. Stor ramme viser stedet.", losning: nr ? "Et nært utsnitt viser følelser og detaljer. Nå kan du flytte rammen for å velge hvem bildet handler om." : "Et vidt utsnitt viser hvor vi er, og hvem som er der." }; };
const FKO = { tredel: ["Motivet står på en tredel", "Del bildet i tre bortover og tre nedover. Motivet står på en av linjene."], symmetri: ["Likt på begge sider", "Midtlinjen er som et speil. Det gir ro."], diagonal: ["En skrå linje gir fart", "Bakken går fra hjørne til hjørne."], ramme: ["Noe i forgrunnen rammer inn", "Porten rundt leder blikket inn til motivet."], linjer: ["Linjer peker mot motivet", "Gjerdet og veien blir smalere mot motivet, som piler."], tomrom: ["Mye luft rundt et lite motiv", "Tomrommet gjør motivet lite og stille."] };
// Bilder som kan passe til den samme setningen, står aldri i samme oppgave
const FLIK = { tredel: ["tomrom"], tomrom: ["tredel"], symmetri: ["ramme", "linjer"], ramme: ["symmetri"], linjer: ["symmetri"] };
const foKomp = (n, r) => { const k = r.av(Object.keys(FKO)), f = r.trekk(Object.keys(FKO).filter(x => x !== k && !(FLIK[k] || []).includes(x)), n < 3 ? 2 : 3), m = x => x === "diagonal" ? "person" : r.av(["fyr", "tre", "båt"]); return r.av([0, 1]) ? { type: "valg", sp: "Hvilken komposisjon har fotografen brukt?", fig: F.komposisjon(k, m(k)), svar: FKO[k][0], feil: f.map(x => FKO[x][0]), hint: "Hvor er motivet, og hva er rundt det?", losning: FKO[k][1] } : { type: "valg", sp: `Hvilket bilde passer?\n\n«${FKO[k][0]}»`, svar: { f: F.komposisjon(k, m(k)) }, feil: f.map(x => ({ f: F.komposisjon(x, m(x)) })), hint: "Mys, så ser du de store linjene i bildet.", losning: FKO[k][1] }; };
const foLys = kurvene(["Lys fra siden", "Lys bakfra", "Lys rett ovenfra", "Lys rett forfra"], `
0 # Den ene halvdelen av ansiktet er mørk # Lyset treffer bare den ene siden.
0 # Alle ujevnheter i en murvegg blir tydelige # Hver kant får sin egen lille skygge.
0 # Personen står med siden mot et vindu # Vinduet er lampa.
1 # Motivet blir en mørk silhuett # Den siden vi ser, får ikke lys.
1 # Fotografen har sola rett mot seg # Da er motivet mellom kameraet og sola.
1 # Håret får en lysende kant # Lyset kommer rundt kanten bakfra.
2 # Øynene blir skyggelagt av panna # Lyset står høyt.
2 # Sola midt på dagen om sommeren gir korte skygger # Sola står høyt på himmelen.
3 # Skyggene havner bak motivet, og ansiktet blir flatt # Lyset kommer fra samme side som kameraet.
3 # Blitzen på mobilen lyser rett på ansiktet # Blitzen sitter ved siden av linsen.
`, { sp: "Hvor kommer lyset fra? Sorter.", en: t => `«${t}»\n\nHvor kommer lyset fra?`, alle: k => `Velg alt som passer til **${k.toLowerCase()}**.`, hint: "Tenk deg at du er lyset. Hvilken side av motivet ser du?" });
const foTema = kurvene(["Viser temaet tydelig", "Viser det ikke"], `
0 # Nærbilde av en brusboks i lyngen # Søppelet er stort, og vi ser hvor det ligger.
0 # Samme benk før og etter rydding # To bilder ved siden av hverandre viser en endring.
0 # En hanske som plukker opp plast # Bildet viser at noen gjør noe med det.
0 # En full søppelbøtte sett ovenfra # Vinkelen gir oversikt over hvor mye det er.
0 # En lang rekke flaskekorker funnet på én time # Når ting legges på rad, ser vi mengden.
1 # Hele skolen fra langt borte, og søppelet er for lite til å synes # Vi ser ikke hva bildet handler om.
1 # Uskarpt bilde av en sko # Vi forstår ikke hva det har med temaet å gjøre.
1 # Klassen som smiler foran en vegg # Et fint bilde, men det sier ingenting om søppel.
1 # En blå himmel uten noe annet # Det er ikke noe som viser temaet.
`, { sp: "Dere lager en fotoserie om **søppel i nærmiljøet**. Hvilke bilder viser temaet?", en: t => `Fotoserien handler om **søppel i nærmiljøet**.\n\n«${t}»\n\nHva kan du si om bildet?`, alle: (k, i) => i ? "Fotoserien handler om **søppel i nærmiljøet**. Hvilke bilder bør dere bytte ut?" : "Fotoserien handler om **søppel i nærmiljøet**. Hvilke bilder viser temaet?", hint: "Ville en som ikke kjente temaet, forstått det av bildet?" });
const foQ = lesQ(`
12 # Hva betyr ordet **fotografi**? # Å skrive med lys # Å male med vann|Å se i mørket|Å fange tiden # Ordet er satt sammen av to greske ord. Uten lys blir det ikke noe bilde. # Hva trenger alle kameraer?
12 # Hva må du gjøre **før** du tar bilde av noen? # Spørre om det er greit # Telle til tre så høyt du kan|Skru av lyset|Gjemme kameraet # Spør en gang til før du deler bildet. Den som er på bildet, kan ombestemme seg. # Hvem gjelder bildet?
12 # Hva er **utsnittet** i et bilde? # Det som er med innenfor rammen # Lyset som treffer motivet|Skyggen bak motivet|Knappen som tar bildet # Ved å flytte deg nærmere eller lenger bort bestemmer du hva vi får se. # Hva skjer når du går nærmere?
123 # Du vil vise følelsen i et ansikt. Hvilket utsnitt passer best? # Nært # Hele landskapet|Hele kroppen langt borte|Bare skoene # Jo nærmere vi kommer, desto mer ser vi av øyne og munn. # Hva må være stort i bildet?
234 # Julia Margaret Cameron tok dette bildet i 1867. Hvor kommer lyset fra? # Fra siden # Rett forfra|Rett bakfra|Fra gulvet # Den ene siden av ansiktet er lys, og den andre ligger i skygge. Slikt sidelys gir sterk form. # Er begge halvdelene av ansiktet like lyse? # verk:cameron
234 # Lewis Hine fotograferte barn som arbeidet i fabrikker. Hva får jenta til å virke så liten? # De lange maskinene ved siden av # At bildet er tatt i farger|At hun står nærmest kameraet av alle|At lyset er slått av # Linjene i maskinen løper bakover og viser hvor stor hallen er. Bildene ble brukt i kampen for lover mot barnearbeid. # Hva kan du sammenligne henne med? # verk:hine
234 # Knud Knudsen fotograferte denne breen i Hardanger i 1870. Hvorfor er bildet interessant på en ny måte nå? # Breen har minket mye siden da # Breen er blitt grønn|Fjellet er flyttet|Kameraet virker fortsatt # Et foto kan bli en kilde. Når noen tar samme bilde igjen i dag, ser vi endringen. # Hva skjer med isbreer når klimaet blir varmere? # verk:buerbreen
234 # Hva er **tredelingsregelen**? # Motivet legges en tredel inn i bildet # Du tar alltid tre bilder og velger det beste|Bildet skal ha tre farger|Tre personer skal være med # Mange kameraer kan vise linjene på skjermen. Regelen er et tips, og du kan bryte den med vilje. # Se for deg et rutenett over skjermen. # komp:tredel
345 # Anna Atkins laget dette bildet rundt 1853 **uten kamera**. Hvordan? # Hun la planten på lysfølsomt papir i sola # Hun tegnet planten med blått blekk|Hun trykte planten med maling|Hun malte bakgrunnen blå med pensel # Der planten lå, kom det ikke lys til, og papiret ble hvitt. # Hvor på papiret slapp lyset til? # verk:atkins_alge
345 # Muybridge satte opp mange kameraer på rad. Hva kunne bildene vise? # Raske bevegelser, del for del # Hvilken farge hesten hadde på ordentlig|Hvor gammel hesten var|Hva rytteren tenkte # Bildeserien viser bevegelsen litt etter litt. Slike serier var et steg på veien mot film. # Hva er forskjellen fra det ene bildet til det neste? # verk:muybridge
345 # Personen på bildet ditt er blitt helt mørk foran et lyst vindu. Hva er det enkleste du kan gjøre? # Snu personen mot vinduet # Gå lenger bort og zoome|Holde mobilen opp ned|Tørke av linsen # Da får ansiktet lys. Vil du ha silhuett, lar du det være slik. # Hvor kommer lyset fra nå?
345 # Du beskjærer et bilde, så vi ikke ser at det sto mange flere rundt. Hva kan skje? # Bildet kan gi et galt inntrykk # Bildet blir alltid sannere|Bildet får flere farger|Ingenting, for utsnitt betyr ikke noe # Utsnittet er et valg. Derfor er det lurt å spørre hva som er utenfor rammen. # Hva tror den som bare ser det nye bildet?
45 # Et spill skal ha et bilde der en trehytte ser **stor og nifs** ut. Hva passer best? # Lavt kamera og lys bakfra # Høyt kamera og jevnt lys forfra|Øyehøyde og blitz|Rett ovenfra midt på dagen # Lavt kamera gjør hytta høy, og motlyset gjør den til en mørk silhuett. # Hvilken vinkel gjør ting store, og hvilket lys gjør dem mørke?
45 # Du har fem bilder til en serie. Hva binder dem sammen? # Samme tema og samme stil # At de er tatt på samme dag|At de har like lange filnavn|At de er like store på skjermen # Lik vinkel, likt lys eller lik avstand gjør at bildene hører sammen. # Hva kan øyet kjenne igjen fra bilde til bilde?
5 # Hvilken bildetekst passer best til et foto av en søppelfylt strand? # «Samlet på én time, 40 meter strand» # «Et fint bilde fra en tur på stranda»|«Strand»|«Folk er noen griser» # En god bildetekst gir fakta vi ikke kan se selv. Den legger ikke skylden på noen den ikke vet noe om. # Hvilken tekst gir deg noe nytt?
5 # Du vil vise at trafikken ved skolen er farlig, men bilene kjører rolig akkurat da du er der. Hva er ærlig? # Vise det du ser, og skrive når bildet er tatt # Be bilene kjøre fortere|Sette sammen to bilder uten å si fra om det|Skrive at det var mange ulykker den dagen # Et foto som skal fortelle om virkeligheten, må ikke lure noen. # Hva hadde du selv villet vite?
`);
const foP = lesP(`
12 # Et lavt kamera kan få noen til å se store ut. # Et lavt kamera får alltid folk til å se små ut.
12 # Du skal spørre før du deler et bilde av andre. # Du kan dele bilder av andre når de ser fine ut.
12 # Går du nærmere, får du et nærmere utsnitt. # Går du nærmere, kommer mer av stedet med.
123 # I motlys blir motivet ofte mørkt. # I motlys blir motivet alltid lysest.
234 # Fugleperspektiv gir oversikt. # Froskeperspektiv gir best oversikt.
234 # Sidelys gjør ujevnheter tydelige. # Lys rett forfra gjør ujevnheter tydeligst.
234 # Myk, overskyet himmel gir svake skygger. # Overskyet himmel gir de skarpeste skyggene.
345 # Fotografen velger hva vi ikke får se. # Et foto viser alltid hele sannheten.
345 # Tredelingsregelen kan brytes med vilje. # Tredelingsregelen må alltid følges.
45 # Et foto kan bli en kilde til historien. # Gamle bilder kan ikke fortelle oss noe.
`);
const foRegn = lista([
  { g: "23", f: (n, r) => { const b = r.av([600, 900, 1200, 1500, 1800]), t = r.av([1, 2]); return regnut(`Bildet er ${b} piksler bredt. Du deler det i **tre like deler** bortover.\n\nHvor mange piksler fra venstre kant er den ${t === 1 ? "første" : "andre"} linjen?`, b / 3 * t, "piksler", "Hvor bred er én del?", `${b} : 3 = ${b / 3}. ${t === 1 ? `Den første linjen er **${b / 3}** piksler inn.` : `Den andre linjen er 2 · ${b / 3} = **${b / 3 * 2}** piksler inn.`}`, [[b / 2, "Det er midt i bildet."], [b / 3 * (3 - t), "Det er den andre av de to linjene."]]); } },
  { g: "345", f: (n, r) => { const f = r.av([8, 10, 12, 15]), p = r.av([3, 4, 5]), v = r.av([4, 5, 6]); return regnut(`${v} elever tar ${f} bilder hver. Dere skal henge opp ${p} bilder fra hver elev.\n\nHvor mange bilder må dere velge **bort** til sammen?`, v * (f - p), "bilder", "Hvor mange velger hver elev bort?", `Hver elev velger bort ${f} − ${p} = ${f - p}. ${v} · ${f - p} = **${v * (f - p)}**.`, [[v * p, "Det er bildene som blir hengt opp."], [v * f, "Det er alle bildene."]]); } }
]);
const foRek = rekkene(`
123 # Du skal ta et portrett. Hva er rekkefølgen? # Spør om det er greit|Finn et sted med godt lys|Velg vinkel og utsnitt|Ta flere bilder|Velg det beste sammen # Det viktigste først: tillatelsen. # Spør først. Så lys, vinkel og utsnitt. Ta mange, og la den som er på bildet, være med og velge.
345 # Sorter utsnittene fra **videst** til **nærmest**. # Hele stranda|Hele personen|Hode og skuldre|Bare øynene # Hvor mye av stedet ser vi? # Jo nærmere vi kommer, desto mindre ser vi av stedet og desto mer av følelsen.
345 # Dere lager en fotoserie om et tema. Hva er rekkefølgen? # Velg temaet|Skriv ned hva dere vil si|Lag en liste over bilder dere trenger|Ta bildene|Velg ut og sett i rekkefølge|Skriv bildetekster # Hvordan vet dere hva dere skal ta bilde av? # Tema → budskap → liste → bilder → utvalg → tekst. Uten liste får dere mange like bilder.
`);
femte({
  id: "kh5-foto", kap: "Tegne, farge og fotografere", navn: "Fortelle med foto", ikon: "📷", om: "Lys, vinkel og utsnitt er dine valg.",
  forklar: () => [
    { t: "Et foto viser ikke alt. Fotografen velger **utsnittet**. Her er hele stranda, og så et lite utsnitt. Hva handler hvert bilde om?", f: kol(F.utsnitt("hele"), F.utsnitt("hund")) },
    { t: "Flytt rammen selv. Finn tre ulike historier på den samme stranda.", f: F.sim("utsnitt", { x: 62, y: 66, z: 34 }) },
    { t: "**Kameravinkelen** endrer hvordan vi opplever noen. Lavt kamera (froskeperspektiv) gjør dem store. Høyt kamera (fugleperspektiv) gjør dem små og gir oversikt.", f: F.sim("kameravinkel", { hoy: .4 }) },
    { t: "Se etter **lyset**. Sidelys viser form. I motlys blir motivet mørkt. Her har Julia Margaret Cameron brukt lys fra den ene siden, i 1867.", f: VERK("cameron") },
    { t: "Plasser motivet med vilje. Tenk deg at bildet er delt i **tre** hver vei, og legg det viktigste på en linje.", f: F.komposisjon("tredel", "fyr", { linjer: true }) },
    { t: "Foto kan **fortelle om et tema**. Lewis Hine viste barn som måtte arbeide i fabrikker. Bildene ble brukt i kampen for lover mot barnearbeid.", f: VERK("hine") },
    { t: "Spør alltid før du tar bilde av noen, og en gang til før du deler. Du kan også fortelle med hender, skygger, føtter og ting." },
    { t: "**Lag selv:** en serie på **tre bilder** om noe i nærmiljøet, for eksempel søppel, skolevei eller steder å være. Ett oversiktsbilde, ett i øyehøyde og ett nært. Bruk 45 minutter, og skriv én setning til hvert bilde. Du har lyktes når en annen klasse kan si hva temaet er **uten å lese teksten**.", f: kol(F.utsnitt("hele"), F.utsnitt("benk"), F.utsnitt("barn")) }
  ],
  oppgave: blanding(["VhKvUqqpr", "VWhKvSUqqpLn", "WhKlSqqprnFTU", "KLTFSqqprnW", "qqqTFLrpKn"], { V: foVink, W: foVelg, S: foSimV, U: foSimU, h: foHist, K: foKomp, v: foLys.v, l: foLys.f, L: foLys.s, T: foTema.s, F: foTema.f, q: spm(foQ), p: sanne(foP, "Tenk deg at du står bak kameraet."), n: foRegn, r: foRek }),
  rask: raskAv(`
Kamera nede ved bakken # froskeperspektiv
Kamera høyt oppe # fugleperspektiv
Kamera i høyde med øynene # øyehøyde
Lyset bak motivet # motlys
Lyset fra den ene siden # sidelys
Mørk form mot lys bakgrunn # silhuett
Det som er innenfor rammen # utsnitt
Gjør noen store # froskeperspektiv
Gir oversikt # fugleperspektiv
Deler bildet i tre # tredelingsregelen
`)
});
/* ---------- Mønster med programmering ---------- */
FIG.kode = k => F.kodebilde({ start: KOX[k], vis: "kode" });
FIG.kodeb = k => F.kodebilde({ start: KOX[k], vis: "bilde" });
const KOX = { kvadrat: "gjenta 4 { gå 80; snu 90 }", trekant: "gjenta 3 { gå 90; snu 120 }", blomst: "farge fiolett; gjenta 8 { gjenta 4 { gå 60; snu 90 }; snu 45 }", rad: "gjenta 5 { sirkel 24; hopp 30 }", tilf: "gjenta 12 { farge tilfeldig; sirkel 26; hopp 60; snu 100 }", spiral: "gjenta 6 { stjerne 34; hopp 70; snu 60 }" };
const KF2 = ["rød", "blå", "grønn", "oransje", "fiolett", "turkis"], mang = (n, l) => `gjenta ${n} { gå ${l}; snu ${360 / n} }`, MNAVN = { 3: "trekant", 4: "kvadrat", 5: "femkant", 6: "sekskant", 8: "åttekant" }, MSID = { 3: 100, 4: 85, 5: 70, 6: 60, 8: 45 };
const koPol = (n, r) => { const [a, b, c] = r.trekk([3, 4, 5, 6, 8], 3), f = r.av(KF2), k = m => `farge ${f}; ${mang(m, MSID[m])}`; return { type: "kodebilde", slag: "velg", omvendt: n < 3 || r.av([true, false]), sp: "", svar: k(a), feil: [k(b), k(c)], hint: "Tell hvor mange ganger løkka går. Hver runde tegner én side.", losning: `Løkka går ${a} ganger og tegner ${a} like sider. Det blir en **${MNAVN[a]}**. Svingen er 360 : ${a} = ${360 / a}°.` }; };
const koPol2 = (n, r) => { const o = koPol(n, r); o.sp = o.omvendt ? "Hvilket bilde tegner programmet?" : "Hvilket program tegnet bildet?"; return o; };
const koRing = (n, r) => { const [a, b] = r.trekk([4, 5, 6, 8], 2), [s, t] = r.trekk(["sirkel", "firkant", "trekant", "stjerne"], 2), f = r.av(KF2), k = (m, x) => `farge ${f}; gjenta ${m} { ${x} 34; hopp ${m > 6 ? 52 : 70}; snu ${360 / m} }`, omv = r.av([true, false]); return { type: "kodebilde", slag: "velg", omvendt: omv, sp: omv ? "Hvilket bilde tegner programmet?" : "Hvilket program tegnet bildet?", svar: k(a, s), feil: [k(b, s), k(a, t)], hint: "Se på to ting: Hvilken form er det, og hvor mange er det?", losning: `Løkka stempler en ${s}, hopper videre og snur litt, **${a} ganger**. Til sammen snur den 360°, så ringen blir lukket.` }; };
const koRos = (n, r) => { const [a, b] = r.trekk([4, 6, 8, 12], 2), m = r.av([3, 4]), l = m === 3 ? 75 : 60, f = r.av(KF2), k = (g, q) => `farge ${f}; gjenta ${g} { ${mang(q, q === 3 ? 75 : 60)}; snu ${360 / g} }`; return { type: "kodebilde", slag: "velg", omvendt: r.av([true, false]), sp: "Programmet har en løkke **inni** en løkke. Hvilket hører sammen med det?", svar: k(a, m), feil: [k(b, m), k(a, 7 - m)], hint: "Den innerste løkka tegner én form. Den ytterste snur og tegner på nytt.", losning: `Den innerste løkka tegner en ${MNAVN[m]}. Den ytterste gjør det **${a} ganger** og snur ${360 / a}° mellom hver.` }; };
const koFeil = (n, r) => { const f = r.av(KF2), m = r.av([3, 4, 5, 6]), l = MSID[m], s = r.hel(0, n < 4 ? 2 : 4); const V = [
  () => [`farge ${f}; gjenta ${m} { gå ${l}; snu ${360 / m} }`, `farge ${f}; gjenta ${m - 1} { gå ${l}; snu ${360 / m} }`, `Løkka må gå **${m} ganger** for å tegne alle sidene.`],
  () => { const g = r.av([4, 5, 6, 8].filter(x => x !== m)); return [`farge ${f}; gjenta ${m} { gå ${l}; snu ${360 / m} }`, `farge ${f}; gjenta ${m} { gå ${l}; snu ${360 / g} }`, `Pennen må snu 360 : ${m} = **${360 / m}°** i hvert hjørne.`]; },
  () => { const g = r.av(KF2.filter(x => x !== f)); return [`gjenta 6 { farge ${f}; stjerne 34; hopp 70; snu 60 }`, `gjenta 6 { farge ${g}; stjerne 34; hopp 70; snu 60 }`, `Fargen skal være **${f}**.`]; },
  () => [`farge ${f}; gjenta 6 { sirkel 30; hopp 70; snu 60 }`, `farge ${f}; gjenta 6 { sirkel 30; hopp 70; snu ${r.av([45, 75, 90])} }`, "Seks steg rundt en ring krever 360 : 6 = **60°** hver gang."],
  () => [`farge ${f}; gjenta 8 { gjenta 4 { gå 55; snu 90 }; snu 45 }`, `farge ${f}; gjenta 8 { gjenta 4 { gå 55; snu 90 }; snu ${r.av([30, 20, 60])} }`, "Åtte kvadrater skal fordeles rundt: 360 : 8 = **45°**."]
  ]; const [svar, kode, los] = V[s](); return { type: "kodebilde", slag: "feil", sp: "Én blokk er feil. Finn den.", kode, svar, hint: "Sammenlign bildene: Er det antallet, vinkelen eller fargen som er ulik?", losning: los }; };
const koLag = (n, r) => { const f = r.av(KF2), m = r.av([3, 4, 5, 6]), [start, svar, los] = r.av(n < 4 ? [
  [`farge ${f}; gjenta 2 { gå 80; snu 90 }`, `farge ${f}; gjenta 4 { gå 80; snu 90 }`, "Et kvadrat har fire sider, så løkka må gå fire ganger."],
  [`farge ${f}; gjenta 3 { sirkel 30; hopp 70; snu 60 }`, `farge ${f}; gjenta 6 { sirkel 30; hopp 70; snu 60 }`, "Seks runder med 60° blir en hel ring."],
  [`farge ${f}; gjenta 4 { firkant 30; hopp 80; snu 45 }`, `farge ${f}; gjenta 4 { firkant 30; hopp 80; snu 90 }`, "Fire hjørner: 360 : 4 = 90°."]
] : [
  [`farge ${f}; gjenta ${m} { gå 60; snu 90 }`.replace("snu 90", m === 4 ? "snu 60" : "snu 90"), `farge ${f}; gjenta ${m} { gå 60; snu ${360 / m} }`, `Vinkelen må være 360 : ${m} = ${360 / m}°.`],
  [`farge ${f}; gjenta 3 { gjenta 4 { gå 60; snu 90 }; snu 60 }`, `farge ${f}; gjenta 6 { gjenta 4 { gå 60; snu 90 }; snu 60 }`, "Den ytterste løkka må gå 360 : 60 = 6 ganger."],
  [`farge ${f}; gjenta 8 { gjenta 3 { gå 80; snu 120 }; snu 30 }`, `farge ${f}; gjenta 8 { gjenta 3 { gå 80; snu 120 }; snu 45 }`, "Åtte trekanter fordelt rundt: 360 : 8 = 45°."]
]); return { type: "kodebilde", slag: "lag", sp: "Endre programmet, så bildet ditt blir **likt målet**.", start, svar, hint: "Tell formene i målet først. Så ser du på vinkelen.", losning: los }; };
const koRute = (n, r) => { const f = r.trekk(["r", "b", "g", "n", "o", "f", "t"], n < 3 ? 2 : 3), b = 6, h = n < 3 ? 3 : 4, reg = r.av(n < 3 ? [0, 1] : [0, 1, 2]), c = (x, y) => f[[x, x + y, x + 2 * y][reg] % f.length]; const svar = Array.from({ length: h }, (_, y) => Array.from({ length: b }, (_, x) => c(x, y)).join("")), tom = r.trekk(Array.from({ length: 3 * h }, (_, i) => i), n < 3 ? 4 : 6), start = svar.map((q, y) => [...q].map((k, x) => x >= 3 && tom.includes((x - 3) + y * 3) ? "." : k).join("")), navn = { r: "rød", b: "blå", g: "gul", n: "grønn", o: "oransje", f: "fiolett", t: "turkis" }; if (reg === 2 && f.length === 2) return koRute(n, r); return { type: "monsterrute", sp: `Et program fargelegger rutene. Regelen er: **gjenta ${og(f.map(k => navn[k]))} bortover${["", ", og flytt én rute for hver ny rad", ", og flytt to ruter for hver ny rad"][reg]}**.\n\nFyll rutene som mangler.`, svar, start, hint: "Si fargene høyt bortover i en rad som er ferdig.", losning: `Løkka går gjennom ${og(f.map(k => navn[k]))} om igjen. ${reg ? "Når raden flyttes, blir det skrå striper." : "Alle radene er like, så det blir loddrette striper."}` }; };
const KODEN = k => ({ fig: F.kodebilde({ start: k, vis: "kode" }) });
const koRegn = lista([
  { g: "123", f: (n, r) => { const a = r.hel(3, 9), b = r.hel(2, 6); return regnut(`Hvor mange sirkler blir det når programmet kjøres **${b} ganger**, hver gang på et nytt sted?`, a * b, "sirkler", "Hvor mange blir det på én gang?", `Én gang gir ${a} sirkler. ${b} · ${a} = **${a * b}**.`, [[a + b, "Du skal ha hele løkka om igjen, så her må du gange."]], KODEN(`gjenta ${a} { sirkel 30; hopp 40 }`)); } },
  { g: "2345", f: (n, r) => { const m = r.av([3, 4, 5, 6, 8, 9, 10, 12]); return r.av([0, 1]) ? regnut(`Du vil tegne ${m} like blader rundt et punkt. Til sammen skal pennen snu 360°.\n\nHvor mange grader må den snu mellom hvert blad?`, 360 / m, "°", "Del hele runden på antall blader.", `360 : ${m} = **${360 / m}°**.`, [[180 / m, "En hel runde er 360°, ikke 180°."]]) : regnut(`Pennen snur ${360 / m}° hver gang og skal helt rundt (360°).\n\nHvor mange ganger må løkka gå?`, m, "ganger", "Hvor mange slike svinger får plass i 360°?", `360 : ${360 / m} = **${m}**.`, [[m - 1, "Etter så mange svinger mangler det fortsatt én."]]); } },
  { g: "345", f: (n, r) => { const a = r.hel(3, 8), b = r.av([3, 4, 5, 6]); return regnut(`Hvor mange streker tegner programmet?`, a * b, "streker", "Hvor mange streker tegner den innerste løkka?", `Den innerste tegner ${b} streker, og det skjer ${a} ganger: ${a} · ${b} = **${a * b}**.`, [[a + b, "Løkka inni kjører helt ferdig hver gang den ytterste går. Gang."], [a, "Det er bare den ytterste løkka."]], KODEN(`gjenta ${a} { gjenta ${b} { gå 40; snu ${360 / b} }; snu ${r.av([20, 30, 45])} }`)); } },
  { g: "45", f: (n, r) => { const m = r.av([3, 4, 5, 6]), l = r.av([20, 30, 40, 50]); return regnut(`Hvor lang er hele streken pennen tegner?`, m * l, "steg", "Hvor mange ganger går pennen, og hvor langt hver gang?", `${m} · ${l} = **${m * l}** steg. Det er omkretsen av en ${MNAVN[m]}.`, [[l, "Det er bare én side."]], KODEN(`gjenta ${m} { gå ${l}; snu ${360 / m} }`)); } }
]);
const koQ = lesQ(`
12 # Hva gjør en **løkke** i et program? # Gjentar noe mange ganger # Stopper programmet|Sletter det du har tegnet|Bytter navn på filen # Uten løkke må du skrive de samme linjene om og om igjen. # Hvilket ord står på blokka? # kode:kvadrat
12 # Hvorfor passer løkker godt til å lage **mønster**? # Et mønster er noe som gjentas # Et mønster har alltid runde former|Løkker kan bare brukes til mønster|Løkker velger fine farger # En bord, en vev og et tapet bygger også på gjentakelse. # Hva er det samme i alle mønstre?
12 # Hva gjør **snu 90**? # Dreier pennen en kvart runde # Dreier pennen en hel runde|Tegner en strek på 90 steg|Lager 90 kopier # En hel runde er 360 grader. Pennen tegner ikke mens den snur. # Hvor mange slike går det på en hel runde?
123 # Hva er forskjellen på **gå** og **hopp**? # Gå tegner en strek, hopp gjør det ikke # Gå er for korte streker, hopp er for lange|Hopp tegner en stiplet strek|Gå virker bare oppover # Bruk hopp når du vil flytte pennen uten spor. # Se for deg at pennen løftes fra arket. # kodeb:rad
234 # Hva betyr **tilfeldig** i et program som lager bilder? # Maskinen trekker lodd # Programmet har en feil som må rettes|Du må velge selv hver gang|Bildet blir alltid likt # Da kan samme program gi nytt bilde hver gang. Du bestemmer reglene, og maskinen trekker innenfor dem. # Tenk på et terningkast. # kodeb:tilf
234 # Programmet «gjenta 4 { gå 60; snu 90 }» gir et kvadrat. Hva skjer når du endrer 90 til 120, uten å endre 4? # Det blir en trekant # Det blir et større kvadrat|Det blir fire trekanter|Ingenting skjer # Med 120 grader er figuren lukket etter tre streker. Den fjerde legger seg oppå den første. # Hvor mange ganger får 120 plass i 360?
234 # Du vil ha større form, men samme fasong. Hva endrer du? # Tallet etter «gå» # Tallet etter «snu»|Tallet etter «gjenta»|Fargen # Vinkelen og antall ganger bestemmer fasongen. Lengden bestemmer størrelsen. # Hva er lengden på siden? # kode:trekant
345 # Du har én løkke **inni** en annen. Hva skjer? # Den innerste kjører ferdig i hver runde # De kjører samtidig, og hver for seg i hvert sitt hjørne|Bare den ytterste virker|Bare den innerste virker # Slik kan en hel form gjentas og bli til en rosett. # Hva tegnes før pennen snur 45 grader? # kodeb:blomst
345 # Et bilde ble feil. Hva er lurest å gjøre først? # Følge koden én blokk om gangen # Slette alt og begynne på nytt|Endre mange tall samtidig|Bytte farge # Endrer du én ting om gangen, ser du hva som hjelper. Å finne feil kalles feilsøking. # Hvordan vet du hvilken endring som virket?
345 # Hvem har laget et bilde som er tegnet av et program? # Den som laget reglene # Ingen, for maskinen bestemte alt|Bare den som eier maskinen|Den som så det først # Kunstneren bestemmer former, regler og hva som får være tilfeldig, og velger ut resultatet. # Hvem bestemte hva pennen skulle gjøre?
45 # Du vil at mønsteret skal bli likt hver gang noen åpner det. Hva må du unngå? # Tilfeldige tall # Løkker|Farger|Vinkler # Løkker gir det samme hver gang. Tilfeldige tall gir variasjon. # Hva endrer seg fra gang til gang?
45 # Du har «sirkel 30, hopp 40» fem ganger på rad i koden. Hva er en bedre løsning? # gjenta 5 { sirkel 30; hopp 40 } # gjenta 30 { sirkel 5; hopp 40 }|sirkel 150; hopp 200|gjenta 40 { sirkel 30 } # Koden blir kortere, og du kan endre antallet på ett sted. # Hvor mange ganger gjentas de to linjene?
5 # Et vevd belte har et mønster som speiles om midten. Hva kan et program ta fra dette? # Regelen: først fram, så baklengs # Garnet som beltet er vevd av|Lengden på vevstolen|Navnet på den som vevde # Du låner en regel og ikke et bestemt mønster. Bånd kan høre til en slekt eller et sted, så lag alltid ditt eget. # Hva er selve ideen i mønsteret?
5 # Du skal trykke mønsteret på stoff med linoleum. Hva må du tenke på når du flytter tegningen fra skjermen? # Trykket blir speilvendt # Fargene kan ikke endres|Mønsteret må ha 360 deler|Løkka må skjæres ut # Bokstaver og figurer som peker en vei, må skjæres speilvendt. Selve koden kan snu tegningen for deg. # Hva skjer når du trykker en hånd med maling mot et ark?
`);
const koP = lesP(`
12 # En løkke gjentar noe. # En løkke gjør noe bare én gang.
12 # «hopp» flytter pennen uten strek. # «hopp» tegner en tykk strek.
12 # En hel runde er 360 grader. # En hel runde er 100 grader.
123 # Større tall etter «gå» gir lengre strek. # Større tall etter «gå» gir tykkere strek.
234 # En trekant med like sider trenger svinger på 120 grader i koden. # En trekant med like sider trenger svinger på 90 grader i koden.
234 # Tilfeldige tall gir variasjon. # Tilfeldige tall gir samme bilde hver gang.
345 # En løkke kan ligge inni en annen løkke. # Et program kan bare ha én løkke.
345 # Du bør endre én ting om gangen når du leter etter feil. # Du bør endre alt på en gang når du leter etter feil.
45 # Den som lager reglene, har også laget bildet. # Et bilde fra et program har ingen laget.
`);
const koRek = rekkene(`
123 # Du skal programmere en bord av stjerner. Hva er rekkefølgen? # Tegn borden på ruteark|Finn det som gjentas|Skriv koden for én stjerne|Legg koden i en løkke|Juster avstanden # Hva må du vite før du skriver koden? # Finn delen som gjentas, lag den én gang, og la løkka gjøre resten.
345 # Bildet ble feil. Hva er en god rekkefølge når du feilsøker? # Se hva som er galt i bildet|Finn blokka som lager den delen|Endre ett tall|Kjør programmet igjen|Sammenlign med målet # Hvor ser du feilen først? # Se → finn → endre én ting → kjør → sammenlign. Gjenta til det stemmer.
`);
femte({
  id: "kh5-kode", kap: "Kode og vise fram", navn: "Mønster med programmering", ikon: "💻", om: "Gjenta, snu og la maskinen tegne.",
  forklar: () => [
    { t: "Et mønster er noe som **gjentas**. Datamaskiner er gode på å gjenta. Denne koden tegner et kvadrat: gå fram, snu, og gjør det fire ganger.", f: F.kodebilde({ start: KOX.kvadrat }) },
    { t: "«gjenta» er en **løkke**. Prøv å endre tallene. Hva skjer med 3 ganger og 120 grader?", f: F.kodebilde({ start: "gjenta 3 { gå 90; snu 120 }" }) },
    { t: "En hel runde er **360 grader**. Skal noe stå jevnt rundt i en ring, deler du 360 på antallet.\n\n6 stjerner: 360 : 6 = 60 grader", f: F.kodebilde({ start: "farge oransje; " + KOX.spiral }) },
    { t: "Legg en løkke **inni** en løkke. Den innerste tegner én form. Den ytterste snur og tegner på nytt. Da får du en rosett.", f: F.kodebilde({ start: KOX.blomst }) },
    { t: "Med **tilfeldig** trekker maskinen farge eller tall, som et terningkast. Du bestemmer reglene.", f: F.kodebilde({ start: KOX.tilf }) },
    { t: "Ble det feil? Følg koden **én blokk om gangen**, og endre bare én ting før du kjører igjen. Det kalles feilsøking." },
    { t: "**Lag selv:** Bruk et program med blokker, for eksempel det klassen bruker, eller bildet her. Lag en rosett med minst seks deler og to farger på 40 minutter. Skriv den ut og bruk den som kort, stempel eller broderimønster. Du har lyktes når ringen er **lukket**, og en annen får samme bilde ved å følge koden din.", f: F.kodebilde({ start: "farge turkis; gjenta 6 { gjenta 3 { gå 80; snu 120 }; snu 60 }" }) }
  ],
  oppgave: blanding(["PPgmqqpnr", "PgGmfqqpnlr", "PGOmfqqplnr", "GOfmlqqpnr", "Offlqqqpnmr"], { P: koPol2, g: koRing, G: koRing, O: koRos, f: koFeil, l: koLag, m: koRute, n: koRegn, q: spm(koQ), p: sanne(koP, "Følg pennen i tankene, én blokk om gangen."), r: koRek }),
  rask: raskAv(`
Sving i et kvadrat # 90°
Sving i en trekant # 120°
Sving i en sekskant # 60°
Sving i en åttekant # 45°
Sving i en femkant # 72°
En hel runde # 360°
En halv runde # 180°
Gjør noe om igjen # løkke
Flytter uten strek # hopp
Maskinen trekker # tilfeldig
`)
});
}
