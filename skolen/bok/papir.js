/* ============================================================
   Lærebøkene: oppgavene fra portalen på papir

   papir(o, r) gjør én oppgave om til { h: oppgaven som HTML, svar: fasiten som HTML, type }.
   Passer den ikke på papir (lytteoppgaver, modeller man stiller på), blir svaret null.
   papirOppgaver(f, { grad, antall, fro }) velger oppgaver fra en ferdighet, med ulike typer og ulike spørsmål.
   ============================================================ */
const BOKST = "abcdefghijklmnopqrstuvwxyz";
const pSkriv = n => `<span class="p-strek" style="--n:${n}"></span>`;                                  // en linje inni teksten, n tegn bred
const pLinjer = n => `<span class="p-linjer">${"<i></i>".repeat(Math.max(1, Math.min(14, Math.round(n))))}</span>`;   // hele linjer å skrive på
const pRute = `<i class="p-rute"></i>`;
// Et bilde som bare er ett tall, ett ord eller et symbol, skrives som tekst: på skjermen er det en stor knapp, på papir skal det stå på linje
const pBit = x => {
  if (!x || typeof x !== "object" || typeof x.f !== "string") return x; const m = /^<svg\b[^>]*>\s*<text\b[^>]*>([^<&]*)<\/text>\s*<\/svg>$/.exec(x.f.trim()); if (!m) return x; const s = m[1].replace(/\u200b/g, "").trim();
  return !/^[\d\s.,+−=:·?!a-zæøå]{1,14}$/i.test(s) ? { f: `<span class="p-sym">${s}</span>`, t: x.t, sym: 1 } : x.t ? x : s;
};
const pLen = x => typeof x === "object" && x ? (x.sym ? 3 : x.f ? 60 : 0) + String(x.t || "").length : String(x).replace(/\*\*|\{\w+:|\}|\$/g, "").length;
const pBilde = x => x && typeof x === "object" && x.f && !x.sym, pBare = x => pBilde(x) && !x.t;

// Spørsmålene er skrevet for en skjerm. Her får de papirord. null: oppgaven kan ikke stå på papir.
function papirSp(o) {
  let s = String(o.sp || "");
  if (o.lyd || o.hor || /\b(lytt|hør|listen|hear)\b/i.test(s.replace(/hører (sammen|til|hjemme)/gi, ""))) return null;
  const b = [
    [/\bTrykk på linja der\b/g, "Sett et kryss på linja der"], [/\bTrykk der\b/g, "Sett et kryss der"], [/\bTrykk på (dem|bildene|setningene|ordene|tallene|delene|hendelsene) i riktig rekkefølge/g, "Sett $1 i riktig rekkefølge"], [/\bTrykk på tallene i rekkefølge/g, "Sett tallene i rekkefølge"], [/\bTrykk i rekkefølge/g, "Sett i rekkefølge"],
    [/,? og trykk på (det|den|dem)\b(?! \w)/g, ""], [/\bTrykk på kartet\b(?=\.|$)/g, "Finn stedet på kartet"],
    [/ Trykk på det\.(?=\s|$)/g, " Sett ring rundt det."], [/\bTrykk på det som skjer/g, "Finn det som skjer"], [/(?<!legge |legger |legg )\b[Tt]rykk på(?![a-zæøå])/g, m => m[0] === "T" ? "Finn" : "finn"], [/\bTap (on )?/g, "Find "], [/\btap (on )?/g, "find "], [/\bPress\b/g, "Find"],
    [/\bi riktig kurv\b/g, "i riktig gruppe"], [/\briktig kurv\b/g, "riktig gruppe"], [/\bdra (dem|ordene|kortene|bitene|tingene) (til|i)\b/gi, "skriv dem i"], [/\bDra /g, "Flytt "],
    [/\bStill klokka\b/gi, m => m[0] === "S" ? "Tegn viserne på klokka" : "tegn viserne på klokka"], [/\b([Bb])ygg (den|det)\b/g, (m, x, y) => (x === "B" ? "Skriv " : "skriv ") + y], [/\b([Bb])ygg /g, (m, x) => (x === "B" ? "Lag" : "lag") + " "], [/\bav brikkene\b/g, "av bitene"], [/\bmed brikkene\b/g, "med bitene"],
    [/\bbrikkene\b/g, "bitene"], [/ Du trenger kanskje ikke alle\./g, " Kanskje blir noe til overs."], [/\bpå skjermen\b(?=\?| skriver)/g, "på skjermen"]
  ];
  for (const [a, c] of b) s = s.replace(a, c);
  if (/\b(glider|knappen|trykk(er)? på knapp|dra i|i kurven)\b/i.test(s) && o.type !== "sorter") return null;
  return s;
}
const pTabell = (rader, kl = "") => `<table class="p-tab ${kl}">${rader.map(r => `<tr>${r.join("")}</tr>`).join("")}</table>`;
// Bitene er korte: på linje. Lange: under hverandre. Bilder: i ruter.
const pForm = l => l.every(pBare) ? "bilder" : l.some(pBilde) ? "mbilde" : Math.max(...l.map(pLen)) <= 18 ? "rad" : "liste";
const pValg = (l, merke) => `<ol class="p-valg ${pForm(l)}">${l.map((x, i) => `<li>${merke(i)}<span>${visBit(x)}</span></li>`).join("")}</ol>`;

const pUten = (l, t) => t <= 4 && !l.some(pBilde);   // til og med 4. trinn: ingen a, b, c foran ord og bokstaver, for det forvirrer dem som lærer å lese
const uPkt = s => String(s).replace(/\.((?:<\/[a-z]+>)*)$/, "$1");
const pTekst = x => x && x.f && x.t ? T(x.t) : visBit(x);   // i fasiten holder det med ordet når bildet har et
const pRing = l => `<ul class="p-ring ${Math.max(...l.map(pLen)) <= 18 ? "rad" : "liste"}">${l.map(x => `<li>${visBit(x)}</li>`).join("")}</ul>`;

const PAPIR = {
  valg(o, r, t) { const l = o.valg ? o.valg.slice() : r.bland([o.svar, ...o.feil]), i = l.findIndex(x => nk(x) === nk(o.svar)); if (pUten(l, t)) return [pRing(l), visBit(o.svar)]; return [pValg(l, i => `<b>${BOKST[i]}</b>`), `<b>${BOKST[i]}</b>${pBare(o.svar) ? "" : ") " + visBit(o.svar && o.svar.f ? o.svar.t : o.svar)}`]; },
  flervalg(o, r, t) { const l = r.bland([...o.riktige, ...o.feil]), ok = l.map((x, i) => o.riktige.some(y => nk(y) === nk(x)) ? i : -1).filter(i => i >= 0); if (pUten(l, t)) return [pRing(l) + `<p class="p-hint">${ok.length > 1 ? "Flere er riktige." : "Ett eller flere er riktige."}</p>`, visListe(ok.map(i => l[i]))]; return [pValg(l, i => `<b>${BOKST[i]}</b>`) + `<p class="p-hint">${ok.length > 1 ? "Flere svar er riktige." : "Ett eller flere svar er riktige."}</p>`, ok.map(i => `<b>${BOKST[i]}</b>`).join(", ")]; },
  tall: o => [`<p class="p-svar">${o.foran ? T(o.foran) + " " : ""}${Array.isArray(o.svar) ? pSkriv(8) : pSkriv(Math.max(6, String(o.svar).length + 3))}${o.enhet ? " " + T(o.enhet) : ""}</p>`, TYPER.tall.fasit(o)],
  tekst(o, r, t) { const s = String([].concat(o.svar)[0]); return [(o.start ? `<p class="p-rett">${T(o.start)}</p>` : "") + `<p class="p-svar">${s.length <= 22 && !o.start ? pSkriv(Math.max(12, s.length * 1.5)) : pLinjer(Math.ceil(s.length / 55) + (s.length > 30 ? 1 : 0))}</p>`, TYPER.tekst.fasit({ ...o, trinn: t })]; },
  uttrykk: o => [`<p class="p-svar">${o.foran ? T(o.foran) + " " : ""}${pSkriv(18)}</p>`, TYPER.uttrykk.fasit(o)],
  losninger: o => [`<p class="p-svar">${pSkriv(18)}</p>`, TYPER.losninger.fasit(o)],
  fyll(o, r) { return [`<p class="p-fyll">${fyllDeler(o.tekst).map(d => !d.valg ? T(d.t) : pSkriv(Math.max(5, ...d.valg.map(x => x.length + 2))) + (d.valg.length > 1 ? ` <small${d.valg.join("").length < 40 ? ' class="p-hel"' : ""}>(${r.bland(d.valg).map(x => T(x)).join(" / ")})</small>` : "")).join("")}</p>`, fyllDeler(o.tekst).filter(d => d.valg).map(d => T(d.valg[0])).join(", ")]; },
  merk(o, r, t) { if (o.biter && t <= 4 && !o.mono && Math.max(...o.biter.map(pLen)) <= 14) return [pRing(o.biter), o.svar.map(i => T(o.biter[i])).join(", ")]; if (o.biter) return [`<ul class="p-biter${o.mono ? " mono" : Math.max(...o.biter.map(pLen)) <= 14 ? " rad" : ""}">${o.biter.map((b, i) => `<li><b>${BOKST[i]}</b> <span>${T(b)}</span></li>`).join("")}</ul>`, o.svar.map(i => `<b>${BOKST[i]}</b>`).join(", ")]; return [`<p class="p-merk">${escT(merkBiter(o).map(b => b.t).join("")).replace(/\n/g, "<br>")}</p><p class="p-hint">Sett strek under i teksten.</p>`, merkBiter(o).filter(b => b.r).map(b => escT(b.t)).join(", ")]; },
  bygg(o, r) { const s = T(o.svar.join(o.skille || "")), l = r.bland([...o.svar, ...(o.ekstra || [])]); return [`<p class="p-bank">${l.map(b => `<span>${T(b)}</span>`).join("")}</p><p class="p-svar">${o.svar.join(o.skille || "").length > 26 ? pLinjer(o.svar.join(" ").length > 60 ? 2 : 1) : pSkriv(Math.max(14, o.svar.join(o.skille || "").length * 1.7))}</p>${(o.ekstra || []).length ? `<p class="p-hint">Du trenger ikke alle.</p>` : ""}`, s]; },
  rekke(o, r) { let l = r.bland(o.svar), k = 0; while (k++ < 9 && l.every((x, i) => nk(x) === nk(o.svar[i]))) l = r.bland(o.svar); return [`<ul class="p-rekke ${pForm(l)}${o.mono ? " mono" : ""}">${l.map(x => `<li>${pRute}<span>${visBit(x)}</span></li>`).join("")}</ul><p class="p-hint">Skriv 1, 2, 3 … i rutene.</p>`, o.svar.some(pBare) ? l.map(x => o.svar.findIndex(y => nk(y) === nk(x)) + 1).join(", ") + " (fra venstre)" : visListe(o.svar.map(x => x && x.f ? x.t : x), " → ")]; },
  par(o, r, t) { let h = r.bland(o.par.map(p => p[1])), k = 0; while (k++ < 9 && h.every((x, i) => nk(x) === nk(o.par[i][1]))) h = r.bland(o.par.map(p => p[1])); if (pUten(o.par.flat(), t)) return [pTabell(o.par.map((p, i) => [`<td>${visBit(p[0])}</td>`, `<td class="p-mell"><i></i></td>`, `<td><i></i>${visBit(h[i])}</td>`]), "p-par strek") + `<p class="p-hint">Trekk strek.</p>`, o.par.map(p => uPkt(pTekst(p[0])) + " → " + uPkt(pTekst(p[1]))).join(o.par.some(p => /[.!?]»?$|,/.test(nk(p[0]) + "") || /[.!?]»?$|,/.test(nk(p[1]) + "")) ? "; " : ", ")]; return [pTabell(o.par.map((p, i) => [`<td><b>${i + 1}</b> ${o.par.every((q, j) => nk(q[0]) === String(j + 1)) ? "" : visBit(p[0])}</td>`, `<td class="p-mell"></td>`, `<td><b>${BOKST[i]}</b> ${visBit(h[i])}</td>`]), "p-par"), o.par.map((p, i) => `${i + 1}<b>${BOKST[h.findIndex(x => nk(x) === nk(p[1]))]}</b>`).join(", ")]; },
  // Lange navn i mange ruter blir uleselige ved siden av hverandre: fra 8. trinn står rutene da under hverandre. Fire ruter med lange navn får hele bredden (bredt, se trengerBredde i motor.js)
  sorter(o, r, tr) { const navnK = k => ({ "?": "Spørsmålstegn", ".": "Punktum", "!": "Utropstegn", ",": "Komma" }[k] || T(k)), lengst = Math.max(...o.kurver.flatMap(k => String(k).replace(/\*\*|\{\w+:|\}/g, "").split(/[\s-]+/)).map(x => x.length)), plass = lengst * o.kurver.length, voksen = tr >= 8, bredt = voksen && o.kurver.length > 3 && lengst < 16 && o.kurver.join("").length > o.kurver.length * 6, under = voksen && !bredt && plass > (o.kurver.length > 2 ? 36 : 44), smal = plass > 29 && !under && !bredt ? ` style="font-size:${(voksen ? Math.min(.92, 30 / plass) : Math.max(.62, 27 / plass)).toFixed(2)}em;padding-inline:.25em"` : "", ruter = td => pTabell(under ? o.kurver.map((k, i) => [`<th>${T(k)}</th>`, td(k, i)]) : [o.kurver.map(k => `<th${smal}>${T(k)}</th>`), o.kurver.map(td)], under ? "p-kurv under" : "p-kurv"), t = r.bland(o.ting), bilde = t.some(x => x[0] && x[0].f); if (pUten(t.map(x => x[0]), tr) && Math.max(...t.map(x => pLen(x[0]))) <= 14) return [`<p class="p-bank">${t.map(x => `<span>${visBit(x[0])}</span>`).join("")}</p>` + ruter(() => { const n = Math.max(...o.kurver.map((_, j) => t.filter(x => x[1] === j).length)); return `<td style="height:${under ? .6 + 1.75 * Math.ceil(n / 2) : 1.2 + 1.75 * n}em"></td>`; }) + `<p class="p-hint">Skriv i riktig rute.</p>`, o.kurver.map((k, i) => `<b>${navnK(k)}</b> ${t.filter(x => x[1] === i).map(x => pTekst(x[0])).join(", ") || "ingen"}`).join(". ")]; return [`<ol class="p-valg ${bilde ? (t.every(x => pBare(x[0])) ? "bilder" : "mbilde") : Math.max(...t.map(x => pLen(x[0]))) <= 18 ? "rad" : "liste"}">${t.map((x, i) => `<li><b>${BOKST[i]}</b><span>${visBit(x[0])}</span></li>`).join("")}</ol>` + ruter(() => `<td></td>`) + `<p class="p-hint">Skriv bokstavene i riktig rute.</p>`, o.kurver.map((k, i) => `${navnK(k)}${/.[?!:]$/.test(k) ? "" : ":"} ${t.map((x, j) => x[1] === i ? `<b>${BOKST[j]}</b>` : "").filter(Boolean).join(", ") || "ingen"}`).join(". ")]; },
  fri: (o, r, trinn) => [(String(o.start || "").trim() ? String(o.start).trim().length < 60 ? `<p class="p-hint">${o.sprak === "en" ? "You can begin like this" : "Du kan begynne slik"}: ${T(o.start.trim())} …</p>` : `<div class="p-tekst">${String(o.start).trim().split(/\n\s*\n/).map(x => `<p>${T(x)}</p>`).join("")}</div>` : "") + (trinn >= 8 ? `<p class="p-hint">Skriv i en egen bok.</p>` : pLinjer(Math.max(3, Math.min(12, (o.min || 20) / 7 + 1), trinn < 5 ? Math.min(8, (String(o.eksempel || "").match(/[.!?](\s|$)/g) || []).length + 1) : 0))) + (o.sjekk && o.sjekk.length ? `<ul class="p-sjekk">${o.sjekk.map(x => `<li>${pRute}${T(x)}</li>`).join("")}</ul>` : ""), `<i>Eksempel:</i> ${T(o.eksempel || "")}`],
  klokke: o => [`<div class="p-fig">${F.klokke(12, 0, { s: 130, d: 0, anim: false }).replace(/<line[^>]*stroke-linecap[^>]*>|<g class="viser[\s\S]*?<\/g>/g, "")}</div>`, `kl. ${o.svar[0]}.${String(o.svar[1]).padStart(2, "0")}`],
  plott: (o, r, t) => [`<div class="p-fig">${F.graf({ x: o.x || [-5, 5], y: o.y || [-5, 5], steg: o.steg || 1, stegY: o.stegY, ...(o.graf || {}) })}</div>`, o.paa || t < 5 ? `<div class="p-fig liten">${TYPER.plott.fasit(o)}</div>` : o.svar.map(p => `(${tall(p[0])}, ${tall(p[1])})`).join(", ")],
  tallinje: o => [`<div class="p-fig bred">${F.tallinje({ fra: o.fra, til: o.til, steg: o.steg || 1, vis: o.vis, fmt: o.fmt, merk: o.merk || [], d: 0 })}</div><p class="p-hint">Sett et kryss på linja.</p>`, "ved " + T(linjetall(o, o.svar))],
  brokfarg(o) { const d = o.deler || o.svar[1], n = o.svar[0] * d / o.svar[1]; return [`<div class="p-fig">${F.brok(0, d, { form: o.form, d: 0, tekst: false })}</div>`, `${n} av ${d} deler er farget`]; },
  penger(o) { const ut = []; let x = o.svar; (o.mynter || [1, 5, 10, 20]).slice().sort((a, b) => b - a).forEach(m => { while (x >= m) { ut.push(m); x -= m; } }); return [`<p class="p-hint">Du kan bruke ${(o.mynter || [1, 5, 10, 20]).join(", ").replace(/, ([^,]*)$/, " og $1")} kr. Skriv eller tegn pengene.</p>${pLinjer(1)}`, ut.join(" + ") + " (for eksempel)"]; },
  // Musikk (tegn/musikk.js). Rytmen man slår på tromma, finnes bare på siden
  klaviatur: o => [`<p class="p-hint">${o.svar.length > 1 ? `Skriv tallene 1 til ${o.svar.length} på tangentene, i den rekkefølgen de skal spilles.` : "Sett kryss på tangenten."}</p><div class="p-fig">${F.klaver({ fra: o.fra, til: o.til, navn: o.navn })}</div>`, T(o.svar.map(F.mus.norsk).join(", "))],
  notelinje: o => [`<div class="p-fig">${F.noter(o.svar.join(" "), { nokkel: o.nokkel, tom: true, slutt: false })}</div><p class="p-hint">Tegn ${o.svar.length > 1 ? "notene" : "noten"}.</p>`, `<div class="p-fig liten">${TYPER.notelinje.fasit(o)}</div>`],
  trommebrett: o => { const k = Object.keys(o.svar), n = o.svar[k[0]].replace(/[\s|]/g, "").length; return [`<div class="p-fig">${F.trommer(Object.fromEntries(k.map(x => [x, (o.start || {})[x] || ".".repeat(n)])), { puls: o.puls, navn: o.navn, tall: o.tall, og: true })}</div><p class="p-hint">Fargelegg rutene.</p>`, `<div class="p-fig liten">${TYPER.trommebrett.fasit(o)}</div>`]; },
  // Kunst og håndverk (tegn/kunst.js)
  fargebland: o => [`<div class="p-fig">${F.farge([["", F.farge.hex ? (o.enkel ? F.farge.bland(Object.fromEntries(o.svar.map(k => [k, 1]))) : F.farge.bland(o.svar)) : "#888"]], { navn: false })}</div><p class="p-hint">Maling: ${o.tuber.join(", ")}</p>${pLinjer(1)}`, o.enkel ? o.svar.join(" og ") : Object.entries(o.svar).map(([k, n]) => `${tall(n)} ${n === 1 ? "del" : "deler"} ${k}`).join(", ")],
  mask: o => [`<div class="p-fig">${F.mask(o)}</div><p class="p-hint">Sett kryss der nåla skal.</p>`, `<div class="p-fig liten">${TYPER.mask.fasit(o)}</div>`],
  monsterrute: o => [`<div class="p-fig">${F.monsterrute(o.start, { akse: o.akse, vev: o.vev, bokstaver: true })}</div><p class="p-hint">Fargelegg rutene. ${[...new Set((o.svar.join("") + o.start.join("") + (o.ekstra || "")).replace(/\./g, ""))].map(c => `${c} = ${F.RUTEFARGER[c]}`).join(", ")}.</p>`, `<div class="p-fig liten">${F.monsterrute(o.svar, { akse: o.akse, vev: o.vev, bokstaver: true })}</div>`],
  tegnfelt: o => [`${o.forlegg ? `<div class="p-fig">${/^</.test(o.forlegg) ? o.forlegg : F.tegnesteg(o.forlegg, "ferdig")}</div>` : o.steg ? `<div class="p-fig bred">${F.tegnesteg(o.steg, "alle", { tekst: true })}</div>` : ""}<div class="p-fig">${F.tegnefelt({ format: o.format, rute: o.rute, bunn: o.bunn })}</div>${o.sjekk && o.sjekk.length ? `<ul class="p-sjekk">${o.sjekk.map(x => `<li>${pRute}${T(x)}</li>`).join("")}</ul>` : ""}`, "Se på tegningen din, og kryss av i lista."],
  kodebilde(o, r) {
    const K = (k, vis) => F.kodebilde({ start: k, vis, fro: o.fro });
    if (o.slag === "velg") { const v = r.bland([o.svar, ...o.feil]), i = v.indexOf(o.svar), en = o.omvendt ? "kode" : "bilde", to = o.omvendt ? "bilde" : "kode"; return [`<div class="p-fig">${K(o.svar, en)}</div><ul class="p-valg bilder">${v.map((k, j) => `<li><b>${"ABCDEF"[j]}</b>${K(k, to)}</li>`).join("")}</ul>`, "ABCDEF"[i]]; }
    return [`<div class="p-fig">${K(o.svar, "bilde")}</div><div class="p-fig">${K(o.slag === "feil" ? o.kode : o.start, "kode")}</div>${pLinjer(2)}`, `<div class="p-fig liten">${K(o.svar, "kode")}</div>`];
  },
  balanser: o => [`<p class="p-svar">${[o.venstre, o.hoyre].map((l) => l.map(f => `${pSkriv(3)} ${T(kjem(f))}`).join(" + ")).join(" → ")}</p>`, TYPER.balanser.fasit(o)],
  haand: (o, r, t) => t > 4 ? null : [`<p class="p-spor">${escT(o.ord)}</p><p class="p-svar p-stor">${pLinjer(2)}</p>`, T(o.ord)],
  trykk(o, r) { const B = BILDER[o.bilde], l = [].concat(o.svar), a = (o.blant || Object.keys(B.deler)).filter(k => !l.includes(k)), v = r.bland([...l, ...r.trekk(a, Math.max(0, 5 - l.length))]); if (v.length < 2) return null; return [`<div class="p-fig stor">${F.bilde(o.bilde, { ...(o.o || {}), tall: v, anim: false })}</div><p class="p-svar">Tall: ${pSkriv(6)}</p>`, l.map(k => v.indexOf(k) + 1).sort((x, y) => x - y).join(" og ") + (l.length < 3 ? ` (${l.map(k => T(delNavn(o.bilde, k))).join(", ")})` : "")]; },
  // På papir får stedene bokstaver, og man skriver bokstaven
  kart(o, r) {
    const K = KARTET.kart[o.kart], l = [].concat(o.svar), [vx, vy, vb, vh] = kartUtsnitt(o.kart, o), inne = (x, y) => x > vx + vb * .04 && y > vy + vh * .05 && x < vx + vb * .96 && y < vy + vh * .95; let v;
    if (o.punkt) v = r.bland(o.punkt).map(p => [p[0], ...kartPunkt(o.kart, p[1], p[2])]);
    else { const navngitt = new Set([].concat(o.navn === true ? [] : o.navn || [])), ok = K.egne.split(" ").filter(k => K.m[k] && !l.includes(k) && !navngitt.has(k) && inne(K.m[k][0], K.m[k][1]) && Math.min(K.m[k][3], K.m[k][4]) > vb / 34), ut = l.slice(); for (const k of r.bland(ok)) { if (ut.length >= Math.max(5, l.length + 2)) break; if (ut.every(q => Math.hypot(K.m[q][0] - K.m[k][0], K.m[q][1] - K.m[k][1]) > vb / 11)) ut.push(k); } if (ut.length < 3) return null; v = r.bland(ut).map(k => [k, K.m[k][0], K.m[k][1]]); }
    const s = vb / 360, svg = F.kart(o.kart, { utsnitt: o.utsnitt, rundt: o.rundt, luft: o.luft, navn: o.navn, elver: o.elver, fjell: o.fjell, tekst: o.tekst, linje: o.linje, plater: o.plater, farg: o.farg, deler: o.deler, maks: 520, d: 0, alt: "Kart med bokstaver" }).replace(/<\/svg>\s*$/, v.map(([, x, y], i) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(9.5 * s)}" fill="#fff" stroke="#1d1a2f" stroke-width="${rd(1.6 * s)}"/><text x="${rd(x)}" y="${rd(y + 4.4 * s)}" font-size="${rd(13 * s)}" font-weight="800" text-anchor="middle" fill="#1d1a2f">${BOKST[i].toUpperCase()}</text>`).join("") + "</svg>");
    return [`<div class="p-fig stor">${svg}</div><p class="p-svar">Bokstav: ${pSkriv(6)}</p>`, l.map(k => `<b>${BOKST[v.findIndex(p => p[0] === k)].toUpperCase()}</b>`).join(", ") + (o.punkt ? ` (${T(o.svar)})` : l.length < 4 ? ` (${l.map(k => T(kartNavn(o.kart, k))).join(", ")})` : "")];
  }
};
function papir(o, r = tilfeldig(1), trinn = 8) {
  if (Array.isArray(o.deler)) {
    const d = o.deler.map(x => papir({ ...(o.passasje.sprak ? { sprak: o.passasje.sprak } : {}), ...x }, r, trinn)).filter(Boolean); if (!d.length) return null;
    const p = o.passasje, u = d.map((x, i) => `<li>${x.h}</li>`).join("");
    return { type: "passasje", sp: p.tittel || String(p.tekst).slice(0, 60), h: `<div class="p-tekst">${p.tittel ? `<h5>${escT(p.tittel)}</h5>` : ""}${p.fig ? `<div class="p-fig">${p.fig}</div>` : ""}${String(p.tekst).split(/\n\s*\n/).map(a => `<p>${T(a)}</p>`).join("")}</div><ol class="p-deler">${u}</ol>`, svar: d.length === 1 ? d[0].svar : d.map((x, i) => `<span class="p-dsvar">${i + 1}) ${x.svar}</span>`).join(" ") };
  }
  const f = PAPIR[o.type]; let sp = papirSp(o); if (!f || !sp) return null; if (o.type === "merk" && !o.biter) sp = sp.replace(/ (Sett ring rundt det|Finn (det|den|dem))\.(?=\s|$)/, ""); o = { ...o }; for (const k of ["valg", "feil", "riktige"]) if (Array.isArray(o[k])) o[k] = o[k].map(pBit); if (o.svar && o.type !== "merk") o.svar = Array.isArray(o.svar) ? o.svar.map(pBit) : pBit(o.svar); if (o.par) o.par = o.par.map(p => p.map(pBit)); if (o.ting) o.ting = o.ting.map(([x, ...y]) => [pBit(x), ...y]);
  const x = f({ trinn, ...o }, r, trinn); if (!x) return null;
  const kodeInn = f => String(f).replace(/(<pre [^>]*?font:600 )14\.5px([^>]*>)([\s\S]*?)(?=<\/pre>)/g, (m, a, b, k) => { const n = Math.max(...k.replace(/<[^>]*>/g, "").replace(/&\w+;/g, "x").split("\n").map(l => l.length)); return a + (n > 28 ? Math.floor(4060 / n) / 10 : 14.5) + "px" + b + k; });   // kode med lange linjer får mindre skrift, så den holder seg i spalten
  const h = `<div class="p-sp">${T(sp)}</div>${o.fig ? `<div class="p-fig">${kodeInn(o.fig)}</div>` : ""}${x[0]}`;
  if (/undefined|NaN(?!O)|\[object/.test(h.replace(/<[^>]*>/g, "") + x[1].replace(/<[^>]*>/g, ""))) throw new Error("undefined eller NaN i oppgaven: " + sp.slice(0, 60));
  return { type: o.type, sp, h, svar: x[1], fig: o.fig ? String(o.fig).replace(/id="[^"]*"|url\([^)]*\)/g, "") : "" };
}
/* Oppgavene til en ferdighet: { 1: [...], … 5: [...] }. Samme frø gir alltid samme oppgaver, så boka og fasiten er like fra gang til gang. */
function papirOppgaver(f, { antall = 2, fro = 1, grader = [1, 2, 3, 4, 5], sett = new Set() } = {}) {
  const ut = {}; let h = 0; for (const c of f.id) h = (h * 31 + c.charCodeAt(0)) % 99991;
  for (const g of grader) {
    const l = [], typer = new Set(); let reserve = [];
    for (let i = 0; i < 90 && l.length < antall; i++) {
      let p = null; const r = tilfeldig(h * 7 + g * 1009 + i * 31 + fro * 100003); try { p = papir(f.oppgave(g, r), tilfeldig(h + g * 77 + i), f.trinn); } catch (e) { if (typeof window === "undefined") throw e; }
      if (!p) continue; const n = p.sp + "|" + p.svar, m = p.sp.replace(/\d+/g, "#"), b = p.fig && "fig|" + p.fig; if (sett.has(n)) continue;
      if (typer.has(p.type) && i < 45 || (sett.has("mal|" + m) || b && sett.has(b)) && i < 60) { reserve.push([n, p, m]); continue; } l.push(p); typer.add(p.type); sett.add(n); sett.add("mal|" + m); if (b) sett.add(b);
    }
    for (const [n, p, m] of reserve.sort((a, b) => sett.has("mal|" + a[2]) - sett.has("mal|" + b[2]))) { if (l.length >= antall) break; if (!sett.has(n)) { l.push(p); sett.add(n); sett.add("mal|" + m); } }
    ut[g] = l;
  }
  return ut;
}
if (typeof window === "undefined") Object.assign(globalThis, { papir, papirSp, papirOppgaver, PAPIR, pSkriv, pLinjer, pRute });
