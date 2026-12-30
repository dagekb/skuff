/* ============================================================
   Lærebøkene på Skolen: motoren

   Én bok per fag og trinn (norsk = lesing og skriving sammen), i bok/innhold/<id>.js. Den samme boka leses på skjermen (bok/index.html)
   og settes som PDF (bok/lag-pdf.js). Hvordan en bok skrives, står i bok/OPPSKRIFT.md.

   bok("matte-5", {
     navn: "Matte 5", under: "Brøkåret",         tittelen på forsiden
     fag: ["matte"], trinn: 5, kurs: "",          fagene i portalen som boka dekker (norsk: ["lesing", "skriving"])
     sett: ["matte-5"],                           målsettene boka skal dekke
     om: "…",                                     baksideteksten
     tegn: ["kropp"],                             tegnefiler (tegn/*.js) boka bruker i tillegg til dem planene alt har
     fro: 2,                                      andre oppgaver enn i en bok som deler ferdighetene (S1 og R1, S2 og R2). Utelates ellers
     forside: () => F.…                           bildet på forsiden (utelates: fagets eget mønster)
     ord: { teller: "Tallet over brøkstreken." }  ordlista bakerst
   }, () => [ { navn: "Hele tall", inn: […blokker], laer: ["…"], del: [ { navn: "Store tall", ferd: ["m5-store-tall"], km: "KM13268", inn: […blokker], oppg: […], antall: 2 (eller én per grad: [1, 1, 0, 1, 2]) } ], sam: ["…"], samf: "<svg>" (valgfri figur i sammendraget, fin når det blir stående alene på en side) } ]);

   Blokkene (i inn): en tekst er brødtekst (tom linje = nytt avsnitt, «- » punktliste, «1. » nummerert, «### » mellomtittel), eller
     { f: figur, t: "bildetekst", side: true }    figur, eventuelt ved siden av teksten
     { regel: "…", navn: "Husk" }                 det viktigste, i ramme
     { eks: "spørsmålet", f, los: ["steg", …] }   gjennomregnet eksempel eller mønstersvar
     { feil: "…", rett: "…" }                     en vanlig feil, og hvorfor
     { visste: "…" }   { gjor: "…", navn }        fakta til side, og noe å gjøre på ordentlig (forsøk, samtale, lek)
     { tenk: "…", svar: "…" }                     et spørsmål midt i teksten. Svaret står i fasiten
     { les: "Tittel", tekst: "…", av: "…", f }    en tekst å lese
     { snakk: "…" }                               noe å snakke om eller gjøre sammen med andre (muntlig)
     { rad: [{ f, t }, { f, t }], t: "…" }        to til fire figurer ved siden av hverandre
     { sim: "kast", o: { v: 15 }, tid: 1, t: "…" } en modell fra tegn/: står stille på papir (tid = sekunder fra start), kan stilles på i nettleseren
     { tab: [["Hode", …], …], t: "…" }            tabell med overskrift i første rad
     { linjer: 4 }                                linjer å skrive på
   ============================================================ */
const BOKER = {};
const bok = (id, m, kap) => { if (BOKER[id]) throw new Error("Boka finnes fra før: " + id); BOKER[id] = Object.assign({ id, kurs: "", sett: [], tegn: [], ord: {}, om: "", under: "" }, m, { kap }); };
const bokStil = b => b.stil || (b.trinn <= 4 ? "lek" : b.trinn <= 7 ? "toff" : "ren");
// Kapitlene lages først når boka åpnes. Store bøker er delt: <id>b.js legger til flere med BOKER["<id>"].mer = [...(BOKER["<id>"].mer || []), () => [ … ]]
const bokKap = b => (globalThis.SIMTRINN = b.trinn, typeof b.kap === "function" ? (b.kap = [b.kap, ...(b.mer || [])].flatMap(f => f())) : b.kap);
const bokFarge = b => ({ norsk: "#c23f1c", lesing: "#c23f1c", matte: "#4c3fc4", engelsk: "#b0245f", samfunn: "#94620a", natur: "#25702d", krle: "#83492a", fysikk: "#1a5f9f", kjemi: "#7c2f9f", biologi: "#566b10", mathelse: "#a81d31", musikk: "#3f4e80", spansk: "#0a6a84", kunst: "#7d3277" })[b.fag.length > 1 ? "norsk" : b.fag[0]];
const bokFagnavn = b => b.fag.length > 1 ? "Norsk" : FAG[b.fag[0]].navn;
const GRADNAVN = { lek: ["Start", "Øv", "Trygg", "Sterk", "Ekspert"], toff: ["Start", "Øve", "Trygg", "Sterk", "Ekspert"], ren: ["Start", "Øve", "Trygg", "Sterk", "Ekspert"] };

// Brødtekst med enkle merker. T() tar seg av **fet**, *kursiv*, farger, engelsk og formler
function bokTekst(s) {
  return String(s).trim().split(/\n\s*\n/).map(a => {
    a = a.replace(/^[ \t]+/gm, ""); const l = a.split("\n");
    if (/^\s*(\$\$[^$]+\$\$\s*)+$/.test(a)) return a.match(/\$\$[^$]+\$\$/g).map(x => `<div class="b-formel">${MT(x.slice(2, -2).trim(), true)}</div>`).join("");
    if (/^### /.test(l[0])) return `<h4>${T(l[0].slice(4))}</h4>` + (l.length > 1 ? bokTekst(l.slice(1).join("\n")) : "");
    const i = l.findIndex(x => /^(- |\d+\. )/.test(x));
    if (i >= 0 && l.slice(i).every(x => /^(- |\d+\. )/.test(x)) && !(i === l.length - 1 && /^\d+\. [a-zæøå]/.test(l[i]))) { /* «15. april» alene er ikke en liste */ const ol = /^\d/.test(l[i]), start = ol ? parseInt(l[i], 10) : 1; return (i ? `<p>${T(l.slice(0, i).join(" "))}</p>` : "") + `<${ol ? "ol" + (start > 1 ? ` start="${start}"` : "") : "ul"}>${l.slice(i).map(x => `<li>${T(x.replace(/^(- |\d+\. )/, ""))}</li>`).join("")}</${ol ? "ol" : "ul"}>`; }
    if (l.every(x => /^> /.test(x))) return `<blockquote>${l.map(x => T(x.slice(2))).join("<br>")}</blockquote>`;
    const m = /^([a-h])\) ([\s\S]*)$/.exec(l.join(" ")); if (m) return `<p class="b-abc"><b>${m[1]}</b><span>${T(m[2])}</span></p>`;
    return `<p>${T(l.join(" "))}</p>`;
  }).join("");
}
// Engelske bøker fra 8. trinn: rette anførselstegn i de automatiske oppgavene blir “ ”, som i resten av boka
const enSitat = h => String(h).replace(/&quot;/g, (m, i, s) => { while (s[i - 1] === ">") { const j = s.lastIndexOf("<", i - 1); if (!/^<\/(b|i|em|strong|span)>/.test(s.slice(j, i))) return "“"; i = j; } return /[\s([–—‘/]/.test(s[i - 1] || " ") ? "“" : "”"; });
const bokFigur = (f, t, kl = "") => f ? `<figure class="b-fig ${kl}">${f}${t ? `<figcaption>${T(t)}</figcaption>` : ""}</figure>` : "";
// Figuren i en boks: ved siden av teksten, men brede figurer og tabeller får hele bredden under den
const bokSide = (x, t) => { const m = /^\s*<svg[^>]*viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/.exec(x.f || ""), bred = x.bred ?? (!m || m[1] / m[2] > 1.7); return x.f && !bred ? bokFigur(x.f, "", "side") + bokTekst(t) : bokTekst(t) + bokFigur(x.f); };
const boksB = (kl, tittel, inni) => `<aside class="b-boks ${kl}">${tittel ? `<h5>${T(tittel)}</h5>` : ""}${inni}</aside>`;
const BLOKKER = {
  regel: x => boksB("b-regel", x.navn || "Husk", bokTekst(x.regel) + bokFigur(x.f)),
  eks: (x, c) => boksB("b-eks", x.navn || `Eksempel ${++c.eks}`, `<div class="b-sp">${bokTekst(x.eks)}</div>${bokFigur(x.f)}${[].concat(x.los || []).length ? `<ol class="b-los">${[].concat(x.los).map(s => typeof s === "string" ? { t: s } : s).map(s => `<li>${bokTekst(s.t)}${bokFigur(s.f)}</li>`).join("")}</ol>` : ""}`),
  feil: x => boksB("b-feil", x.navn || "En vanlig feil", x.rett ? `<div class="b-gal"><i aria-hidden="true">✗</i><div>${bokTekst(x.feil)}</div></div><div class="b-rett"><i aria-hidden="true">✓</i><div>${bokTekst(x.rett)}</div></div>` + bokFigur(x.f) : bokTekst(x.feil) + bokFigur(x.f)),
  visste: x => boksB("b-visste", x.navn || "Visste du?", bokSide(x, x.visste)),
  gjor: x => boksB("b-gjor", x.navn || "Prøv selv", bokSide(x, x.gjor)),
  snakk: x => boksB("b-gjor", x.navn || "Snakk sammen", bokSide(x, x.snakk)),
  rad: x => `<figure class="b-rad" style="--n:${x.rad.length}"><div>${x.rad.map(y => `<div>${y.f || (typeof y === "string" ? (/</.test(y) ? y : T(y)) : y.t ? "" : (() => { throw new Error("rad tar bare { f, t }, ikke " + JSON.stringify(y).slice(0, 60)); })())}${y.t ? `<p>${T(y.t)}</p>` : ""}</div>`).join("")}</div>${x.t ? `<figcaption>${T(x.t)}</figcaption>` : ""}</figure>`,
  sim: x => bokFigur(typeof document === "undefined" ? simTegn(x.sim, { ...SIM[x.sim].start, ...(x.o || {}) }, x.tid || 0) + (x.les === false ? "" : `<div class="b-simles">${simLes(x.sim, { ...SIM[x.sim].start, ...(x.o || {}) }, x.tid || 0)}</div>`) : F.sim(x.sim, x.o || {}, { stille: true, ...(x.valg || {}) }), x.t),
  tenk: (x, c) => { const n = c.nr(); c.svar(n, x.svar ? T(x.svar) : ""); return `<div class="b-tenk"><b class="b-nr">${n}</b><div>${bokTekst(x.tenk)}${bokFigur(x.f)}${x.linjer ? pLinjer(x.linjer) : ""}</div></div>`; },
  les: x => `<article class="b-les"><h4>${T(x.les)}</h4>${x.av ? `<p class="b-av">${T(x.av)}</p>` : ""}${bokFigur(x.f, x.t)}${x.dikt ? `<div class="b-dikt">${String(x.tekst).trim().split(/\n\s*\n/).map(v => `<p>${v.split("\n").map(l => T(l.trim())).join("<br>")}</p>`).join("")}</div>` : bokTekst(x.tekst)}</article>`,
  tab: x => `<figure class="b-tabf"><table class="b-tab">${x.tab.map((r, i) => `<tr>${r.map(c => i ? `<td>${T(c)}</td>` : `<th>${T(c)}</th>`).join("")}</tr>`).join("")}</table>${x.t ? `<figcaption>${T(x.t)}</figcaption>` : ""}</figure>`,
  linjer: x => `<div class="b-linjer">${pLinjer(x.linjer)}</div>`
};
function bokBlokk(x, c) {
  if (typeof x === "string") return bokTekst(x);
  for (const k of Object.keys(BLOKKER)) if (x[k] !== undefined) return BLOKKER[k](x, c);
  if (x.f) return bokFigur(x.f, x.t, x.side ? "side" : x.stor ? "stor" : "");
  throw new Error("Ukjent blokk: " + JSON.stringify(x).slice(0, 80));
}
// Et kapittel som HTML, med alle svarene til fasiten
// Fra 5. trinn står oppgavene i to spalter gjennom hele delen. En oppgave går over begge spaltene bare når den trenger det
const abc = s => { s = String(s); if (/\{es:/.test(s)) s = s.replace(/([.:?!]\})\s+(a\) (?=[\s\S]*\sb\) ))/, "$1\n$2"); if (!/(^|[.:?!][*»)]*\s+|\n\s*)a\) [\s\S]*\sb\) /.test(s)) return s; let k = -1; return s.replace(/(^|\s)([a-h])\) /g, (m, f, c, i) => { const nr = c.charCodeAt(0) - 97; if (nr !== k + 1 || !nr && !/(^|[.:?!\n][*»)]*\s*)$/.test(s.slice(0, i))) return m; k = nr; return `\n\n${c}) `; }).trim(); };
const trengerBredde = (h, kart) => {
  for (const [, b, x] of h.matchAll(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/g)) { if (!kart && +b > 440 || (kart || +b > 250) && b / x > 1.75) return true; break; }
  for (const [, t] of h.matchAll(/<table([\s\S]*?)<\/table>/g)) { const r = /<tr[\s\S]*?<\/tr>/.exec(t), n = r ? (r[0].match(/<t[hd]/g) || []).length : 0; if (n >= 4 && t.replace(/<[^>]*>/g, "").length > n * 6 || n >= 7) return true;
    // Tre kolonner med lange ord (Parasympatisk, Fordøyelsen …) får ikke plass i en spalte
    if (n === 3 && /^ class="ftab/.test(t) && [0, 1, 2].reduce((s, i) => s + Math.max(...[...t.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map(x => ([...x[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)][i] || ["", ""])[1].replace(/<[^>]*>/g, " ").split(/\s+/).reduce((m, o) => Math.max(m, o.length), 0))), 0) > 30 && !/<(svg|math)/.test(t)) return true; }
  const par = /class="p-tab p-par/.test(h) && h.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]*>/g, " ").split(/\s{2,}/).some(x => x.trim().length > 24); return par;
};
const gradTittel = (g, stil) => `<h5><span class="b-prikker" aria-hidden="true">${"<i></i>".repeat(g)}</span>${GRADNAVN[stil][g - 1]}</h5>`;
const bokOppgave = (o, c, bred = o.bred) => { const n = c.nr(); c.svar(n, o.s); return `<li class="b-opg${bred ? " bred" : ""}"><b class="b-nr">${n}</b><div>${o.h}</div></li>`; };
// De smale oppgavene står først på hver grad. Er en smal oppgave alene mellom to brede, blir den bred, så det ikke blir et tomt felt ved siden av
function bokSpalter(alle, stil, c) {
  const l = alle.flatMap(([g, o]) => [...o.filter(x => !x.bred), ...o.filter(x => x.bred)].map((x, k) => ({ ...x, g, ny: !k }))); let smale = [];
  const slutt = () => { if (smale.length === 1) smale[0].bred = true; smale = []; }; l.forEach(x => { if (x.bred) slutt(); else smale.push(x); }); slutt();
  // Alle oppgavene ligger rett under hverandre i én liste. Ligger de i egne lister per grad, lar Chrome av og til den venstre spalten stå tom
  return l.length ? `<ol class="b-opgl b-spalter">${l.map(x => x.ny ? `<li class="b-grad b-samle g${x.g}${x.bred ? " bred" : ""}">${gradTittel(x.g, stil)}${bokOppgave(x, c, false).replace(/^<li/, "<div").replace(/<\/li>$/, "</div>")}</li>` : bokOppgave(x, c)).join("")}</ol>` : "";
}
function bokKapittel(b, i) {
  if (b.ferdig && b.ferdig[i]) return b.ferdig[i];
  const K = bokKap(b)[i], stil = bokStil(b), svar = []; let n = 0, eks = 0, denne = [];
  const c = { get eks() { return eks; }, set eks(v) { eks = v; }, nr: () => `${i + 1}.${++n}`, svar: (n, s) => { if (s) denne.push([n, s]); } }, sett = new Set();
  const lek = stil === "lek", oppgave = (h, s, bred, kart) => ({ h, s, bred: bred || !lek && trengerBredde(h, kart) });
  const kapInn = (K.inn || []).map(x => bokBlokk(x, c)).join(""), foran = denne;   // innledningen lages først, så spørsmålene der får de første numrene
  const deler = K.del.map((d, j) => {
    denne = []; const inn = d.inn.map(x => bokBlokk(x, c)).join(""), bok = BOKST[j].toUpperCase(), id = `${b.id}-${i + 1}${bok}`, alle = []; let opg = "";
    for (let g = 1; g <= 5; g++) {
      const egne = (d.oppg || []).filter(o => (o.grad || 2) === g).map(o => oppgave(`<div class="p-sp">${bokTekst(abc(o.sp))}</div>${bokFigur(o.f)}${o.linjer && stil !== "ren" ? pLinjer(o.linjer) : ""}`, o.svar ? T(o.svar) : "", o.bred || lek && !!o.linjer));
      const auto = (d.ferd || []).flatMap(id => { const f = FERD[id]; if (!f || !f.oppgave) throw new Error("Ukjent ferdighet: " + id); return papirOppgaver(f, { antall: d.antall === undefined ? 2 : Array.isArray(d.antall) ? d.antall[g - 1] || 0 : d.antall, fro: b.fro || 1, grader: [g], sett })[g] || []; }).map(p => b.fag[0] === "engelsk" && b.trinn > 7 ? { ...p, h: enSitat(p.h), svar: enSitat(p.svar) } : p).map(p => oppgave(p.h, p.svar, (lek ? ["passasje", "sorter", "par", "kart", "trykk", "tallinje", "fri"] : ["passasje", "tallinje"]).includes(p.type) || p.h.length > 6000 && /class="p-valg (mbilde|bilder)"/.test(p.h), p.type === "kart"));
      if (egne.length + auto.length) { alle.push([g, egne.concat(auto)]); if (lek) opg += `<div class="b-grad g${g}">${gradTittel(g, stil)}<ol class="b-opgl">${egne.concat(auto).map(o => bokOppgave(o, c)).join("")}</ol></div>`; }
    }
    svar.push({ navn: `${i + 1}${bok} ${d.navn}`, l: denne });
    return `<section class="b-del" id="${id}"><h3><span>${i + 1}${bok}</span> ${T(d.navn)}</h3>${inn}${opg = lek ? opg : bokSpalter(alle, stil, c), opg ? `<div class="b-oppgaver"><h4 class="b-opgtittel"><span>Oppgaver til ${i + 1}${bok}</span></h4>${stil === "lek" && /class="p-(valg|biter|ring)\b/.test(opg) ? `<p class="p-hint">Sett ring rundt svaret når det er flere å velge mellom.</p>` : ""}${opg}</div>` : ""}</section>`;
  }).join("");
  const h = `<section class="b-kap" id="${b.id}-${i + 1}" style="page:kap${i + 1}"><header class="b-kaph"><p class="b-kapnr">Kapittel ${i + 1}</p><h2>${T(K.navn)}</h2>${K.f ? `<div class="b-kapf">${K.f}</div>` : ""}${K.laer && K.laer.length ? `<div class="b-laer"><h5>Dette skal du lære</h5><ul>${K.laer.map(x => `<li>${T(x)}</li>`).join("")}</ul></div>` : ""}</header>${kapInn}${deler}${K.sam && K.sam.length ? `<section class="b-sam"><h3>Sammendrag</h3>${K.samf ? `<div class="b-samf">${K.samf}</div>` : ""}<ul>${K.sam.map(x => `<li>${T(x)}</li>`).join("")}</ul></section>` : ""}</section>`;
  if (foran.length) svar.unshift({ navn: "Innledning", l: foran });
  return (b.ferdig = b.ferdig || [])[i] = { h, svar };
}
const bokFasit = b => bokKap(b).map((K, i) => `<section class="b-fasitkap"><h3>Kapittel ${i + 1} ${T(K.navn)}</h3>${bokKapittel(b, i).svar.filter(d => d.l.length).map(d => `<h5>${T(d.navn)}</h5><ol class="b-fasit">${d.l.map(([n, s]) => `<li><b>${n}</b> <span>${s}</span></li>`).join("")}</ol>`).join("")}</section>`).join("");
const bokOrd = b => Object.keys(b.ord).length ? `<dl class="b-ord">${Object.entries(b.ord).sort((x, y) => { const r = q => q[0].replace(/\{en:|[{}*]/g, ""); return r(x).localeCompare(r(y), "nb"); }).map(([o, f]) => `<div${f.length > 260 ? ` class="lang"` : ""}><dt>${T(o)}</dt><dd>${T(f)}</dd></div>`).join("")}</dl>` : "";
// Hvilke deler av boka som øver på hvert kompetansemål
function bokMaal(b) {
  const hvor = {}; bokKap(b).forEach((K, i) => K.del.forEach((d, j) => { const m = new Set([...String(d.km || "").split(/\s+/), ...(d.ferd || []).flatMap(id => (FERD[id] || {}).maal || [])].filter(Boolean)); m.forEach(k => { (hvor[k] = hvor[k] || []).push([i, j]); }); }));
  const sett = (typeof MAALSETT !== "undefined" ? MAALSETT : MAALSETTENE).filter(s => b.sett.includes(s.id));
  return { hvor, sett, mangler: sett.flatMap(s => s.maal.filter(([k]) => !hvor[k]).map(([k, t]) => [k, t])) };
}
const bokMaalH = b => { const { hvor, sett } = bokMaal(b); return sett.map(s => `<h4>${escT(s.navn)}</h4><table class="b-tab b-maalt"><tr><th>Mål for opplæringen er at eleven skal kunne</th><th>Her i boka</th></tr>${s.maal.map(([k, t]) => `<tr><td>${escT(t)}</td><td>${(hvor[k] || []).map(([i, j]) => `<a href="#${b.id}-${i + 1}${BOKST[j].toUpperCase()}">${i + 1}${BOKST[j].toUpperCase()}</a>`).join(", ") || "–"}</td></tr>`).join("")}</table>`).join(""); };
const bokInnhold = b => `<nav class="b-innhold${(n => n > 52 ? n > 94 ? " tett tettere" : " tett" : "")(bokKap(b).reduce((n, K) => n + 1.6 + K.del.length, 3))}">${bokKap(b).map((K, i) => `<div class="b-ik"><a class="b-il" href="#${b.id}-${i + 1}"><b>${i + 1}</b><span>${T(K.navn)}</span><i data-side="${b.id}-${i + 1}"></i></a>${K.del.map((d, j) => `<a href="#${b.id}-${i + 1}${BOKST[j].toUpperCase()}"><b>${i + 1}${BOKST[j].toUpperCase()}</b><span>${T(d.navn)}</span><i data-side="${b.id}-${i + 1}${BOKST[j].toUpperCase()}"></i></a>`).join("")}</div>`).join("")}<div class="b-ik">${[["fasit", "Fasit"], ...(Object.keys(b.ord).length ? [["ord", "Ordliste"]] : []), ...(b.sett.length ? [["maal", "Kompetansemålene"]] : [])].map(([k, n]) => `<a class="b-il" href="#${b.id}-${k}"><b></b><span>${n}</span><i data-side="${b.id}-${k}"></i></a>`).join("")}</div></nav>`;

/* ---------- Forsiden ----------  hvert fag har sitt eget mønster i 210 x 297 (A4 i millimeter) */
const FORSIDER = {
  matte(r, s) { let u = ""; for (let i = 0; i < 11; i++) for (let j = 0; j < 8; j++) { const x = 105 + j * 15 - 7, y = 118 + i * 15, k = r.hel(0, 5); if (x > 205) continue; u += k === 0 ? `<circle cx="${x + 7.5}" cy="${y + 7.5}" r="6"/>` : k === 1 ? `<path d="M${x} ${y + 15}H${x + 15}L${x} ${y}Z"/>` : k === 2 ? `<path d="M${x} ${y + 15}A15 15 0 0 1 ${x + 15} ${y}V${y + 15}Z"/>` : k === 3 ? `<rect x="${x + 3}" y="${y + 3}" width="9" height="9"/>` : k === 4 ? `<path d="M${x + 7.5} ${y + 1}V${y + 14}M${x + 1} ${y + 7.5}H${x + 14}" stroke="currentColor" stroke-width="2.4" fill="none"/>` : ""; } return u; },
  norsk(r) { const l = [..."ABCDEFGHIJKLMNOPRSTUVYÆØÅabdefghjkmnprstuvyæøå?!,.«»"]; let u = ""; for (let i = 0; i < 13; i++) for (let j = 0; j < 9; j++) u += `<text x="${96 + j * 14 + (i % 2) * 5}" y="${132 + i * 13.5}" font-size="${r.hel(10, 17)}" font-weight="700" font-family="var(--bhode)" opacity="${rd(.35 + r.tall() * .65)}">${r.av(l)}</text>`; return u; },
  // Fliser som på et mosaikkgulv, med ord og tegn fra spansk innimellom
  spansk(r) { const l = ["hola", "¿qué?", "sol", "ñ", "amigo", "sí", "luna", "¡vamos!", "mañana", "yo", "mar", "tú"], s = `fill="none" stroke="currentColor" stroke-width=".9"`; let u = "", f = "";
    for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { const x = 84 + j * 25, y = 122 + i * 25, k = r.hel(0, 5); u += `<g transform="translate(${x} ${y})"><rect width="24" height="24" rx="1.500" ${s}/>`; if (k === 0) { let o = r.av(l); while (o === f) o = r.av(l); f = o; u += `<text x="12" y="${o.length < 3 ? 17.5 : 14.5}" text-anchor="middle" font-size="${o.length < 3 ? 16 : o.length < 5 ? 9 : 6}" font-weight="700" font-family="var(--bhode)" fill="currentColor">${o}</text>`; }
      else u += k === 1 ? `<path d="M12 2L22 12L12 22L2 12ZM12 7L17 12L12 17L7 12Z" ${s}/>` : k === 2 ? `<path d="M0 12A12 12 0 0 0 12 0M12 0A12 12 0 0 0 24 12M24 12A12 12 0 0 0 12 24M12 24A12 12 0 0 0 0 12" ${s}/><circle cx="12" cy="12" r="2.500" fill="currentColor"/>` : k === 3 ? `<circle cx="12" cy="12" r="4.500" ${s}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(v => `<path d="M12 4.500V1.500" transform="rotate(${v} 12 12)" ${s}/>`).join("")}` : k === 4 ? `<path d="M12 12C8 8 8 3 12 2C16 3 16 8 12 12C16 8 21 8 22 12C21 16 16 16 12 12C16 16 16 21 12 22C8 21 8 16 12 12C8 16 3 16 2 12C3 8 8 8 12 12" ${s}/>` : `<path d="M0 0L24 24M24 0L0 24M12 0V24M0 12H24" ${s}/>`; u += "</g>"; } return u; },
  engelsk(r) { const l = ["hello", "why", "once", "though", "world", "read", "say", "write", "think", "you", "story", "I", "listen", "maybe", "through"]; let u = "", y = 126; while (y < 285) { let x = 84 + r.hel(0, 26); while (x < 200) { const o = r.av(l), s = r.hel(8, 13), b = o.length * s * .56 + 10; u += `<path d="M${x} ${y}h${rd(b)}a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h${rd(-b + 8)}l-5 5v-5h-3a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4Z" fill="none" stroke="currentColor" stroke-width=".9"/><text x="${x + 4}" y="${y + 12}" font-size="${s}" font-weight="600" font-family="var(--bhode)">${o}</text>`; x += b + 14; } y += 28; } return u; },
  samfunn(r) { let u = ""; for (let k = 0; k < 15; k++) { const R = 14 + k * 9; let d = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, q = R * (1 + .16 * Math.sin(3 * a + k * .16) + .09 * Math.sin(5 * a - k * .21)); d += (i ? "L" : "M") + rd(150 + q * Math.cos(a)) + " " + rd(222 + q * .82 * Math.sin(a)); } u += `<path d="${d}Z" fill="none" stroke="currentColor" stroke-width="${k % 5 === 0 ? 1.5 : .7}"/>`; } return u; },
  natur(r) { let u = ""; const blad = (x, y, s, v) => `<g transform="translate(${x} ${y})rotate(${v})scale(${s})"><path d="M0 0C-13 -13 -11 -34 0 -46C11 -34 13 -13 0 0Z"/><path d="M0 6V-40M0 -10L-7 -18M0 -10L7 -18M0 -21L-6.5 -29M0 -21L6.5 -29" stroke="var(--f)" stroke-width="1.1" fill="none"/></g>`; for (let i = 0; i < 26; i++) u += blad(r.hel(92, 205), r.hel(150, 292), .5 + r.tall() * .75, r.hel(-70, 70)); return u; },
  krle(r) { let u = ""; const p = (x, y) => { let s = ""; for (let i = 0; i < 8; i++) s += `<ellipse cx="${x}" cy="${y - 8}" rx="3.4" ry="8" transform="rotate(${i * 45} ${x} ${y})" fill="none" stroke="currentColor" stroke-width=".9"/>`; return s + `<circle cx="${x}" cy="${y}" r="2.6"/>`; }; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) u += p(100 + j * 31 + (i % 2) * 15.5, 140 + i * 28); return u; },
  fysikk() { let u = ""; for (let k = 0; k < 16; k++) u += `<circle cx="112" cy="214" r="${8 + k * 9}" fill="none" stroke="currentColor" stroke-width="${rd(1.6 - k * .07)}"/><circle cx="176" cy="214" r="${8 + k * 9}" fill="none" stroke="currentColor" stroke-width="${rd(1.6 - k * .07)}"/>`; return `<clipPath id="fk"><rect x="70" y="118" width="140" height="179"/></clipPath><g clip-path="url(#fk)">${u}</g>`; },
  kjemi(r) { let u = ""; const s = 15, h = s * Math.sqrt(3); for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { if (r.tall() < .28) continue; const x = 92 + i * s * 1.5, y = 136 + j * h + (i % 2) * h / 2, p = [0, 1, 2, 3, 4, 5].map(k => [x + s * Math.cos(k * Math.PI / 3), y + s * Math.sin(k * Math.PI / 3)]); u += `<path d="M${p.map(q => q.map(rd).join(" ")).join("L")}Z" fill="none" stroke="currentColor" stroke-width="1.3"/>`; if (r.sjanse(.35)) u += `<circle cx="${rd(p[r.hel(0, 5)][0])}" cy="${rd(p[r.hel(0, 5)][1])}" r="3.2"/>`; } return u; },
  biologi(r) { let u = ""; for (let i = 0; i < 40; i++) { const y = 110 + i * 5, a = i * .42, x1 = 158 + 32 * Math.sin(a), x2 = 158 - 32 * Math.sin(a); u += `<path d="M${rd(x1)} ${y}L${rd(x2)} ${y}" stroke="currentColor" stroke-width=".8" opacity=".6"/><circle cx="${rd(x1)}" cy="${y}" r="${rd(2.4 + Math.cos(a) * 1.1)}"/><circle cx="${rd(x2)}" cy="${y}" r="${rd(2.4 - Math.cos(a) * 1.1)}"/>`; } return u; },
  mathelse(r) { let u = ""; const s = `fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"`, ting = [
    `<path d="M0 12C-5 4 -5 -4 0 -6C5 -4 5 4 0 12ZM0 -6C-3 -10 -5 -11 -6 -11M0 -6V-12M0 -6C3 -10 5 -11 6 -11M-2 1H1M-1 5H2" ${s}/>`,
    `<path d="M0 -6C-4 -9 -10 -7 -9 1C-8 8 -4 11 0 9C4 11 8 8 9 1C10 -7 4 -9 0 -6ZM0 -6C0 -9 1 -11 3 -12" ${s}/>`,
    `<path d="M-9 -1H9C9 6 5 10 0 10C-5 10 -9 6 -9 -1ZM-3 -4C-5 -7 -1 -8 -3 -11M3 -4C1 -7 5 -8 3 -11" ${s}/>`,
    `<path d="M0 12V0M0 0C-5 -3 -5 -12 0 -12C5 -12 5 -3 0 0ZM-2 -10C-3 -7 -3 -4 0 0M2 -10C3 -7 3 -4 0 0" ${s}/>`,
    `<path d="M-10 0C-5 -7 4 -7 8 0C4 7 -5 7 -10 0ZM8 0L13 -5V5ZM-6 -1H-5.8" ${s}/>`,
    `<path d="M0 12V-10M0 -7C-4 -7 -5 -3 0 -2C5 -3 4 -7 0 -7M0 -1C-5 -2 -6 3 0 4C6 3 5 -2 0 -1M0 -10C-2 -12 2 -12 0 -10" ${s}/>`,
    `<ellipse cx="0" cy="1" rx="8" ry="10" ${s}/><circle cx="0" cy="3" r="4" ${s}/>`];
    let f = -1; for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) { let k = r.hel(0, 6); if (k === f) k = (k + 1) % 7; f = k; u += `<g transform="translate(${100 + j * 31 + (i % 2) * 15} ${134 + i * 25})rotate(${r.hel(-24, 24)})">${ting[k]}</g>`; } return u; },
  // Lappeteppe: hver lapp er en teknikk (vev, buer, korssting, skravering, flette, blad, trekanter)
  kunst(r) { let u = ""; const s = `fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round"`, f = `fill="currentColor"`, lapp = [
    () => [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => (i + j) % 2 ? `<path d="M${j * 6 + 1} ${i * 6 + 1.6}h4M${j * 6 + 1} ${i * 6 + 4.4}h4" ${s}/>` : `<path d="M${j * 6 + 1.6} ${i * 6 + 1}v4M${j * 6 + 4.4} ${i * 6 + 1}v4" ${s}/>`).join("")).join(""),
    () => `<path d="M0 6A6 6 0 0 0 6 0M0 12A12 12 0 0 0 12 0M0 18A18 18 0 0 0 18 0M24 18A6 6 0 0 0 18 24M24 12A12 12 0 0 0 12 24" ${s}/>`,
    () => { const m = ["..x.x..", ".xxxxx.", "xxxxxxx", ".xxxxx.", "..xxx..", "...x..."]; return m.map((l, i) => [...l].map((c, j) => c === "x" ? `<path d="M${rd(j * 3.2 + 1.2)} ${rd(i * 3.2 + 2.6)}l2.2 2.2m0 -2.2l-2.2 2.2" ${s}/>` : "").join("")).join(""); },
    () => [2, 5, 8, 11, 14, 17, 20].map((x, i) => `<path d="M${x} ${22 - i}L${x + 3} ${2 + i}" ${s}/>`).join(""),
    () => [0, 8, 16].map(y => `<path d="M6 ${y}C6 ${y + 4} 18 ${y + 4} 18 ${y + 8}M18 ${y}C18 ${y + 2} 15 ${y + 3} 13.600 ${y + 3.6}M10.400 ${y + 4.6}C8 ${y + 5.4} 6 ${y + 6} 6 ${y + 8}" ${s}/>`).join(""),
    () => `<path d="M12 22C4 16 4 7 12 2C20 7 20 16 12 22ZM12 22V6M12 17L8 13M12 17L16 13M12 12L9 9M12 12L15 9" ${s}/>`,
    () => [0, 1].map(i => [0, 1].map(j => `<path d="M${j * 12} ${i * 12 + 12}H${j * 12 + 12}L${(i + j) % 2 ? j * 12 : j * 12 + 12} ${i * 12}Z" ${f}/>`).join("")).join(""),
    () => `<circle cx="12" cy="12" r="10" ${s}/><circle cx="12" cy="12" r="6" ${f}/>`]; let g = -1;
    for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { let k = r.hel(0, 7); if (k === g) k = (k + 3) % 8; g = k; u += `<g transform="translate(${84 + j * 25} ${122 + i * 25})"><rect x="-.5" y="-.5" width="25" height="25" fill="none" stroke="currentColor" stroke-width=".5" stroke-dasharray="1.600 1.100"/>${lapp[k]()}</g>`; } return u; },
  musikk(r) { let u = ""; const s = `fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"`, f = `fill="currentColor"`, Y = i => 132 + i * 38; for (let i = 0; i < 5; i++) { u += `<path d="${[0, 1, 2, 3, 4].map(k => `M88 ${Y(i) + k * 5}H220`).join("")}" stroke="currentColor" stroke-width=".5"/>`; let x = 96 + r.hel(0, 6), p = r.hel(2, 6); while (x < 208) { const k = r.hel(0, 4), y = q => Y(i) + 20 - q * 2.5, ny = () => { p = Math.max(0, Math.min(8, p + r.hel(-2, 2))); return p; }, hode = (X, q, hul) => `<ellipse cx="${X}" cy="${rd(y(q))}" rx="3.1" ry="2.2" transform="rotate(-20 ${X} ${rd(y(q))})" ${hul ? s : f}/>`; if (k < 2) { const a = ny(), b = ny(), t = Math.min(y(a), y(b)) - 15; u += hode(x, a) + hode(x + 10, b) + `<path d="M${x + 2.9} ${rd(y(a))}V${rd(t)}H${x + 12.9}V${rd(y(b))}" ${s}/><path d="M${x + 2.4} ${rd(t)}h11" stroke="currentColor" stroke-width="2.2"/>`; x += 23; } else { const a = ny(), ned = a > 4; u += hode(x, a, k === 4) + `<path d="M${x + (ned ? -2.9 : 2.9)} ${rd(y(a))}v${ned ? 16 : -16}" ${s}/>`; x += 14; } } } return u; }
};
function bokForside(b) {
  const m = b.fag.length > 1 ? "norsk" : b.fag[0], r = tilfeldig(b.trinn * 97 + m.length * 13 + b.kurs.length), nr = /^(.*?)\s*(\d+|[12][PT]|[RS][12])$/.exec(b.navn), navn = nr ? nr[1] : b.navn, lengst = Math.max(...navn.split(" ").map(x => x.length), nr && !navn.includes(" ") ? navn.length + nr[2].length + 1 : 0), st = m === "kunst" ? 156 / `håndverk ${b.trinn}`.length : Math.min(17, (lengst > 13 ? 138 : 150) / lengst), lin = navn.includes(" ") && b.navn.length * st * .52 > 84 ? 2 : 1;   // en tittel på to linjer gir mindre plass til bildet
  return `<div class="b-forside ${bokStil(b)}"><svg class="b-monster" viewBox="0 0 210 297" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="currentColor">${FORSIDER[m](r)}</g></svg>${b.forside ? `<div class="b-forf"${lin > 1 ? ` style="--fh:66cqw"` : ""}>${b.forside()}</div>` : ""}<div class="b-tittel"><p>${escT(TRINN[b.trinn].navn)}</p><h1 style="font-size:${rd(st)}cqw">${escT(navn)}${nr ? ` <span>${escT(nr[2])}</span>` : ""}</h1>${b.under ? `<p class="b-under">${T(b.under)}</p>` : ""}</div><p class="b-merke">Skolen · skuff.no</p></div>`;
}
// Hele boka, slik den settes på papir
function bokHele(b) {
  const K = bokKap(b), stil = bokStil(b);
  return `<main class="bok ${stil}" style="--f:${bokFarge(b)}" lang="nb"><section class="b-cover">${bokForside(b)}</section>
<section class="b-foran"><h2 class="b-h">Innhold</h2>${bokInnhold(b)}</section>
<section class="b-foran b-bruk"><h2 class="b-h">Slik bruker du boka</h2>${bokTekst(b.bruk || (stil === "lek" && b.trinn > 2 ? BRUK.lek3 : BRUK[stil]))}<div class="b-grader">${GRADNAVN[stil].map((n, i) => `<p class="g${i + 1}"><span class="b-prikker">${"<i></i>".repeat(i + 1)}</span><b>${n}</b> ${["Rett etter forklaringen", "Vanlige oppgaver", "Dette skal du kunne på trinnet", "Sammensatte oppgaver", "Tenk selv og finn veien"][i]}</p>`).join("")}</div></section>
${K.map((_, i) => bokKapittel(b, i).h).join("\n")}
<section class="b-bak b-fasitd" id="${b.id}-fasit"><h2 class="b-h">Fasit</h2><p class="b-liten">I oppgaver der du skriver selv, står det et eksempel eller ingenting. ${b.trinn < 5 ? "Vis fram svaret, og fortell om det." : b.trinn < 11 ? "Vis svaret til en voksen eller en medelev." : "Vis svaret til en medelev eller læreren din."}</p><div class="b-fasitl">${bokFasit(b)}</div></section>
${Object.keys(b.ord).length ? `<section class="b-bak" id="${b.id}-ord"><h2 class="b-h">Ordliste</h2>${bokOrd(b)}</section>` : ""}
${b.sett.length ? `<section class="b-bak" id="${b.id}-maal"><h2 class="b-h">Kompetansemålene</h2><p class="b-liten">Læreplanen er laget av Utdanningsdirektoratet (LK20). Her ser du hvor i boka du øver på hvert mål.${(({ hvor, sett }) => sett.some(s => s.maal.some(([k]) => !hvor[k])))(bokMaal(b)) ? " Målene gjelder for flere trinn, og dem med strek lærer du om i bøkene for de andre trinnene." : ""}</p>${bokMaalH(b)}</section>` : ""}
<section class="b-baksiden ${stil}"><div>${b.om ? bokTekst(b.om) : ""}<p class="b-merke">Les boka, øv mer og prøv modellene på skuff.no/skolen</p></div></section></main>`;
}
const BRUK = {
  lek: "Les sammen med en voksen. Se på tegningene, og snakk om dem.\n\nDu kan skrive og tegne rett i boka. Fasiten står bakerst.\n\nVil du øve mer? På skuff.no/skolen finner du mange flere oppgaver, og der kan du høre tekstene.",
  lek3: "Les forklaringen først, og se nøye på tegningene. Løs så oppgavene. Begynn med de letteste, og gå videre når det sitter.\n\nDu kan skrive og tegne rett i boka. Svarene står bakerst, men prøv selv før du ser etter. Står du fast, leser du forklaringen en gang til, eller spør noen.\n\nVil du øve mer? På skuff.no/skolen finner du mange flere oppgaver.",
  toff: "Hver del starter med en forklaring. Les den rolig, og se nøye på tegningene og eksemplene. Løs så oppgavene. Begynn med de letteste, og gå videre når det sitter.\n\nSvarene står i fasiten bakerst. Prøv alltid selv før du ser etter. Skjønner du ikke hvorfor svaret er riktig, går du tilbake til eksemplet.\n\nPå skuff.no/skolen finner du mange flere oppgaver til hver del, og modeller du kan stille på.",
  ren: "Hvert delkapittel har en forklaring, gjennomgåtte eksempler og oppgaver på fem nivåer. Les med blyant i hånda, og regn eller skriv eksemplene selv før du går videre.\n\nSvarene står i fasiten bakerst. Står du fast, er det som regel ett steg i forklaringen som mangler: gå tilbake og finn det.\n\nPå skuff.no/skolen finner du flere oppgaver til hvert delkapittel, prøver på hver vanskelighetsgrad og modeller du kan stille på."
};
if (typeof window === "undefined") Object.assign(globalThis, { BOKER, bok, bokKap, bokKapittel, bokHele, bokMaal, bokStil, bokFarge, bokForside, bokFagnavn });
