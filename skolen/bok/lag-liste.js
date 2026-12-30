/* Lager bok/liste.js, som bokhylla leser: node skolen/bok/lag-liste.js
   Kjør etter alle endringer i bok/innhold/, og etter lag-pdf.js --ferdig (som skriver sidetall i pdf.json og forsidene i forsider/).
   --publiser tar bare med bøkene som har ferdig PDF. Bruk det når sidene skal ut på nettet mens andre bøker fortsatt skrives. --ingen gir en tom liste, og da viser Skolen ingen lenker til lærebøker. */
const fs = require("fs"), path = require("path"), crypto = require("crypto"), last = require("./last"), her = f => path.join(__dirname, f), hash = f => crypto.createHash("sha1").update(fs.readFileSync(f)).digest("hex").slice(0, 8);
const tall = fs.existsSync(her("pdf.json")) ? JSON.parse(fs.readFileSync(her("pdf.json"), "utf8")) : {}, ut = [];
// Alt bokhylla trenger å vite om én bok (brukes også av se-over.js, for bøker som ikke står i lista ennå)
const linje = (id, b) => {
  const K = bokKap(b), filer = fs.readdirSync(her("innhold")).filter(f => new RegExp(`^${id}[b-z]?\\.js$`).test(f)).sort((a, c) => a.length - c.length || (a < c ? -1 : 1)), tekst = filer.map(f => fs.readFileSync(her("innhold/" + f), "utf8")).join("\n");
  const planene = new Set(K.flatMap(k => k.del.flatMap(d => (d.ferd || []).flatMap(x => (FERD[x].tegn || []).map(t => t === "kart" ? "kart" : "tegn/" + t)))));
  const tegn = [...new Set([...last.brukt(tekst), ...b.tegn.map(t => "tegn/" + t)])].filter(t => !planene.has(t)), bilde = her(`forsider/${id}.webp`);
  return { id, navn: b.navn, under: b.under, om: b.om, fag: b.fag, trinn: b.trinn, kurs: b.kurs, sett: b.sett, stil: b.stil, filer: filer.map(f => [f.slice(0, -3), hash(her("innhold/" + f))]), tegn, ferd: K.flatMap(k => k.del.flatMap(d => d.ferd || [])), kap: K.map(k => [k.navn, k.del.map(d => d.navn)]), harOrd: Object.keys(b.ord).length ? 1 : 0, bilde: fs.existsSync(bilde) ? hash(bilde) : "", ...(tall[id] || {}) };
};
if (require.main !== module) { module.exports = linje; return; }
const bare = process.argv.includes("--publiser");
for (const id of last.liste()) {
  if (bare && !tall[id] || process.argv.includes("--ingen")) continue;
  let b; try { b = last(id); } catch (e) { console.log(`Hopper over ${id}, som ikke kan leses ennå: ${e.message}`); continue; }
  ut.push(linje(id, b));
}
const orden = ["norsk", "matte", "engelsk", "samfunn", "natur", "krle", "fysikk", "kjemi", "biologi", "mathelse", "kunst", "musikk", "spansk"], fag = b => orden.indexOf(b.fag.length > 1 ? "norsk" : b.fag[0]); ut.sort((a, b) => a.trinn - b.trinn || fag(a) - fag(b) || (a.navn < b.navn ? -1 : 1));
const s = `/* Laget av lag-liste.js. Ikke rediger for hånd. ${ut.length} bøker. */\nconst BOKPDF = ${JSON.stringify("https://raw.githubusercontent.com/dagekb/skuff/boker/")};\nconst BOKLISTE = [\n${ut.map(x => JSON.stringify(x)).join(",\n")}\n];\n`;
fs.writeFileSync(her("liste.js"), s); let h = fs.readFileSync(her("index.html"), "utf8"); const v = (f, p) => { h = h.replace(new RegExp(`(${f.replace(/[./]/g, "\\$&")}\\?v=)\\w+`), "$1" + p); };
v("liste.js", hash(her("liste.js"))); for (const f of ["papir.js", "motor.js", "merker.js", "leser.js", "les.js", "bok.css", "hylle.css", "leser.css"]) v(f, hash(her(f)));
// De felles filene skal ha samme versjon som i ../ov/index.html, også på forsiden av Skolen
const mor = fs.readFileSync(her("../ov/index.html"), "utf8"); for (const m of mor.matchAll(/((?:js|css|plan)\/[\w-]+\.(?:js|css))\?v=(\w+)/g)) v("../" + m[1], m[2]);
fs.writeFileSync(her("index.html"), h);
h = fs.readFileSync(her("../index.html"), "utf8"); v("bok/liste.js", hash(her("liste.js"))); v("bok/merker.js", hash(her("merker.js"))); for (const m of mor.matchAll(/((?:js|css|plan)\/[\w-]+\.(?:js|css))\?v=(\w+)/g)) v(m[1], m[2]); fs.writeFileSync(her("../index.html"), h);
console.log(`${ut.length} bøker, ${Math.round(s.length / 1000)} kB`);
