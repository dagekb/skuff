/* Kontrollerer lærebøkene: node skolen/bok/test.js [<bok-id> …]   (uten id: alle)
   Finner ferdigheter og kompetansemål boka mangler, tynne kapitler, formfeil og tekst som ikke kan settes. */
const last = require("./last"), ider = process.argv.slice(2).filter(x => !x.startsWith("--")); let feil = 0; const samlet = {};
const MINST = t => t <= 0 ? 35 : t <= 1 ? 50 : t <= 2 ? 90 : t <= 4 ? 170 : t <= 7 ? 320 : t <= 10 ? 480 : 600;   // ord læretekst per ferdighet, uten oppgavene
const tekstI = x => typeof x === "string" ? x : Array.isArray(x) ? x.map(tekstI).join(" ") : x && typeof x === "object" ? Object.entries(x).filter(([k]) => !["f", "o", "sim", "valg", "side", "stor", "linjer", "navn", "dikt", "tid"].includes(k)).map(([, v]) => tekstI(v)).join(" ") : "";
const ord = s => (s.replace(/\$[^$]*\$/g, " x ").match(/[A-Za-zæøåÆØÅ]{2,}/g) || []).length;
// Feltene motoren kjenner. Andre navn (som `fig` for `f`) blir borte uten at noen ser det, så testen sier fra
const FELT = { kapittel: "navn laer inn del sam f samf", delkapittel: "navn inn oppg ferd antall km", oppgave: "grad sp svar f linjer bred fri", innhold: "f t navn eks los tab regel feil rett les tekst av tenk svar gjor visste snakk rad stor dikt side linjer bred sim o tid" };
const ukjent = (x, slag) => x && typeof x === "object" && !Array.isArray(x) ? Object.keys(x).filter(k => !FELT[slag].split(" ").includes(k)).map(k => `ukjent felt «${k}» i ${slag}`) : [];
const antall = (inn, k) => inn.filter(x => x && typeof x === "object" && x[k] !== undefined).length;
for (const id of ider.length ? ider : last.liste()) {
  const f = [], v = []; let b; try { b = last(id); } catch (e) { feil++; console.log(`✗ ${id}: ${e.message}`); continue; }
  try {
    const K = bokKap(b), brukt = {}, plan = FERDIGHETER.filter(x => b.fag.includes(x.fag) && x.trinn === b.trinn && (!b.kurs || !x.kurs || x.kurs.split(" ").includes(b.kurs))); let sum = 0, figurer = 0, eks = 0;
    for (const t of b.tegn || []) if (!require("fs").existsSync(__dirname + "/../tegn/" + t + ".js")) f.push(`tegn/${t}.js finnes ikke, så boka åpner seg ikke på siden`);
    if (!b.navn || !b.om) f.push("mangler navn eller om (baksiden)"); if (Object.keys(b.ord).length < (b.trinn < 3 ? 5 : 20)) v.push(`ordlista har bare ${Object.keys(b.ord).length} ord`);
    K.forEach((k, i) => {
      [...ukjent(k, "kapittel"), ...(k.inn || []).flatMap(x => ukjent(x, "innhold"))].forEach(x => f.push(`kapittel ${i + 1}: ${x}`));
      if (!(k.laer || []).length) f.push(`kapittel ${i + 1} mangler laer`); if (!(k.sam || []).length) f.push(`kapittel ${i + 1} mangler sam (sammendrag)`);
      k.del.forEach((d, j) => {
        const n = ord(tekstI(d.inn)), antallF = (d.ferd || []).length || 1, hvor = `${i + 1}${"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[j]} ${d.navn}`, bilder = d.inn.filter(x => x && x.f || x && (x.sim || x.rad || x.tab)).length; sum += n; figurer += bilder; eks += antall(d.inn, "eks");
        const krav = Math.round(MINST(b.trinn) * antallF * (b.fag[0] === "matte" ? .7 : 1)); if (n < krav) f.push(`${hvor}: bare ${n} ord læretekst (minst ${krav})`); if (!bilder) v.push(`${hvor}: ingen figur`);
        if (["matte", "fysikk", "kjemi"].includes(b.fag[0]) && b.trinn > 2 && !antall(d.inn, "eks")) f.push(`${hvor}: ingen gjennomregnede eksempler`);
        d.inn.forEach(x => { if (x && x.les && x.t && !x.f) f.push(`${hvor}: «${String(x.les).slice(0, 30)}» har t uten f, og t er bildeteksten: den vises ikke`); });
        (d.ferd || []).forEach(x => { if (!FERD[x]) f.push(`${hvor}: ukjent ferdighet ${x}`); else if (brukt[x]) f.push(`${x} står to steder`); brukt[x] = 1; });
        if (d.km && typeof d.km !== "string") f.push(`${hvor}: km skal være tekst med mellomrom mellom målene, ikke ei liste`);
        String(d.km || "").split(/[\s,]+/).filter(Boolean).forEach(m => { if (!MAAL[m]) f.push(`${hvor}: ukjent mål ${m}`); }); if (!(d.ferd || []).length && !(d.oppg || []).length) f.push(`${hvor}: ingen oppgaver`);
        [...ukjent(d, "delkapittel"), ...d.inn.flatMap(x => ukjent(x, "innhold")), ...(d.oppg || []).flatMap(o => ukjent(o, "oppgave").map(u => `${u}: ${String(o.sp).slice(0, 40)}`))].forEach(x => f.push(`${hvor}: ${x}`));
        (d.oppg || []).forEach(o => { if (!o.sp) f.push(`${hvor}: egen oppgave uten sp`); if (!o.svar && !o.linjer && !o.fri) f.push(`${hvor}: egen oppgave uten svar: ${String(o.sp).slice(0, 50)}`); });
      });
    });
    const uten = plan.filter(x => !brukt[x.id]); if (uten.length) f.push(`${uten.length} av ${plan.length} ferdigheter er ikke med: ${uten.map(x => x.id).join(" ")}`);
    const { mangler, hvor, sett } = bokMaal(b); b.sett.forEach(s => { if (!sett.some(x => x.id === s)) f.push("ukjent målsett " + s); });
    for (const s of sett) { samlet[s.id] = samlet[s.id] || { maal: s.maal, har: new Set(), boker: [] }; samlet[s.id].boker.push(id); s.maal.forEach(([k]) => { if (hvor[k]) samlet[s.id].har.add(k); }); }
    const maa = mangler.filter(([k]) => sett.some(s => s.etter === b.trinn && s.maal.some(m => m[0] === k))); if (maa.length) f.push(`${maa.length} kompetansemål er ikke dekket: ${maa.map(m => m[0] + " " + m[1].slice(0, 70)).join("; ")}`); else if (mangler.length) v.push(`${mangler.length} mål dekkes ikke her (må dekkes i de andre bøkene mot samme mål): ${mangler.map(m => m[0]).join(" ")}`);
    const h = bokHele(b), ren = h.replace(/<div class="fkode">[\s\S]*?<\/div><\/div>/g, " ").replace(/<(ul|ol|span|p)\b[^>]*class="[^"]*\bmono\b[^"]*"[^>]*>[\s\S]*?<\/\1>/g, " ").replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<math[\s\S]*?<\/math>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]*>/g, " "), oppg = (h.match(/class="b-opg[ "]/g) || []).length;
    // Tegningene: ingen kode inni egenskapene, og alle <g> lukket (nettleseren retter det i stillhet, men skriver feil i loggen)
    const naer = m => (h.slice(0, m.index).match(/class="b-nr">[^<]*</g) || ["b-nr\">starten<"]).pop().replace(/.*>|</g, "");
    for (const m of h.matchAll(/<[a-zA-Z][\w:-]*(?:\s+[\w:-]+(?:="[^"]*")?)*\s*\/?>/g)) if (/="[^"]*(<\/?[a-z]|NaN|undefined|\[object)/.test(m[0])) f.push(`ugyldig kode i ei tegning (etter oppgave ${naer(m)}): ${m[0].slice(0, 110)}`);
    { const st = []; let sist = -1; for (const m of h.matchAll(/<(\/?)(svg|g)(?=[\s>])[^>]*?(\/?)>/g)) { if (m[3]) continue; if (!m[1]) { st.push([m[2], m]); continue; } const x = st.pop(); if (!x || x[0] !== m[2]) { if (m.index - sist > 5000) f.push(`<${m[2]}> og </${m[2]}> stemmer ikke i ei tegning (etter oppgave ${naer(m)}): …${h.slice(Math.max(0, m.index - 70), m.index + 6)}`); sist = m.index; if (m[2] === "svg") while (st.length && st.pop()[0] !== "svg"); else if (x) st.push(x); } } }
    for (const [re, t] of [[/undefined|NaN(?!O)|\[object/, "undefined eller NaN"], [/(?<![\w)])\*\*\S|\*\*[^\s\d]/, "** som ikke ble fet skrift"], [/\\[a-z]{3,}/, "formel uten $"], [/\{(rod|bla|gronn|en|es|f):/, "fargekode som ikke ble tolket"], [/[a-zæøå] \$ ?[a-z]/i, "løst dollartegn"]]) { const m = re.exec(ren); if (m) f.push(`${t}: …${ren.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, " ")}…`); }
    for (const x of h.match(/<svg[\s\S]*?<\/svg>/g) || []) { const m = /="[^"]*(?:undefined|NaN)[^"]*"|>[^<]*(?:undefined|NaN(?!O))/.exec(x); if (m) { f.push(`undefined eller NaN i en figur: ${m[0].slice(0, 80)} (${x.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 60)})`); break; } }
    { const m = /\\+(?:int|sum|prod)(?:_(?:\{[^}]*\}|[^\s^{]))?\^\d{2,}[a-zA-Z(\\]/.exec(require("fs").readdirSync(__dirname + "/innhold").filter(x => new RegExp("^" + id + "[b-z]?\\.js$").test(x)).map(x => require("fs").readFileSync(__dirname + "/innhold/" + x, "utf8")).join("\n")); if (m) f.push(`øvre grense med flere sifre rett foran en bokstav: ${m[0]} (leses som ${m[0].match(/\^(\d+)/)[1]}). Skriv mellomrom eller {} rundt grensen`); }
    if (/[—]/.test(tekstI(K.map(k => [k.inn || [], k.del.map(d => d.inn)])))) v.push("lang tankestrek (—) i teksten: bruk punktum, komma eller kort strek");
    console.log(`${f.length ? "✗" : "✓"} ${id}: ${K.length} kapitler, ${K.reduce((a, k) => a + k.del.length, 0)} delkapitler, ${sum} ord læretekst, ${figurer} figurer og tabeller, ${eks} eksempler, ${oppg} oppgaver, ${Object.keys(brukt).length} av ${plan.length} ferdigheter`);
  } catch (e) { f.push(e.stack.split("\n").slice(0, 3).join(" | ")); console.log("✗ " + id); }
  f.forEach(x => console.log("   ✗ " + x)); v.forEach(x => console.log("   · " + x)); feil += f.length;
}
if (!ider.length) for (const [s, x] of Object.entries(samlet)) { const m = x.maal.filter(([k]) => !x.har.has(k)); if (m.length) console.log(`   · ${s}: ${m.length} mål er ikke dekket i ${x.boker.join(" + ")}: ${m.map(y => y[0]).join(" ")}`); }
console.log(feil ? `${feil} feil.` : "Bøkene er i orden."); process.exitCode = feil ? 1 : 0;
