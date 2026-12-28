// Prøver oppskriftene: node oppskrifter/lag/test.js. Finner formfeil (varer, enheter, bilder som mangler, mengder i teksten), ikke om maten er god.
const fs = require("fs"), path = require("path"), { VARER, REDSKAP, AVDELING } = require("../js/varer.js"), { OPPSKRIFTER } = require("../js/oppskrifter.js"), B = path.join(__dirname, "../bilder"), feil = [], f = (o, t) => feil.push(`${o.id}: ${t}`);
const ENH = ["", "dl", "ss", "ts", "g", "skiver", "fedd", "boks", "pose", "glass", "klype", "neve"], type = e => (["dl", "ss", "ts"].includes(e) ? "ml" : e || "stk"), typer = {}, sett = new Set(), finnes = n => fs.existsSync(path.join(B, n + ".webp"));
for (const o of OPPSKRIFTER) {
  if (sett.has(o.id) || !/^[a-z0-9-]+$/.test(o.id)) f(o, "id-en er brukt før eller har rare tegn"); sett.add(o.id);
  if (!["frokost", "middag", "dessert"].includes(o.slag) || ![1, 2, 3].includes(o.vansk) || !(o.min > 0) || !(o.por > 0) || !o.navn || !o.inn || !o.tips) f(o, "noe mangler øverst");
  const v = new Set(); for (const [id, x, e] of o.varer) { if (!VARER[id]) { f(o, "ukjent vare " + id); continue; } if (v.has(id)) f(o, id + " står to ganger"); v.add(id); if (!(x > 0) || !ENH.includes(e)) f(o, `${id}: rar mengde ${x} ${e}`); (typer[id] = typer[id] || {})[!e && VARER[id].stk ? "ml" : type(e)] = o.id; if (!finnes("v/" + id)) f(o, "mangler bilde av " + id); }
  for (const u of o.utstyr) { if (!REDSKAP[u]) f(o, "ukjent redskap " + u); if (!finnes("v/r-" + u)) f(o, "mangler bilde av " + u); }
  for (const n of [o.id, o.id + "-l", ...o.steg.map((_, i) => `${o.id}-${i + 1}`)]) if (!finnes(n)) f(o, "mangler bildet " + n + ".webp"); if (finnes(`${o.id}-${o.steg.length + 1}`)) f(o, "har et bilde for mye");
  o.steg.forEach((s, i) => {
    if (!s.t || !s.b) f(o, `steg ${i + 1} mangler tekst eller bilde`); if (s.t.length > 210) f(o, `steg ${i + 1} er langt (${s.t.length} tegn)`);
    if (/ovnen i \d|Stek |Kok |kniv|plata|panna/.test(s.t) && !s.v && !/uten|Ta kjelen/.test(s.t)) f(o, `steg ${i + 1}: varme eller kniv uten «En voksen hjelper»: ${s.t}`);
    if (/\d+(–\d+)? minutt/.test(s.t) && !s.min) f(o, `steg ${i + 1} har minutter, men ingen klokke: ${s.t}`);
  });
}
for (const [id, t] of Object.entries(typer)) if (Object.keys(t).length > 1) feil.push(`${id} måles på flere måter: ${JSON.stringify(t)}`);
for (const [id, v] of Object.entries(VARER)) { if (!typer[id]) feil.push("varen brukes ikke: " + id); if (!AVDELING.some(a => a[0] === v.g)) feil.push("ukjent avdeling: " + id); }
const l = k => ["frokost", "middag", "dessert"].map(s => `${OPPSKRIFTER.filter(o => o.slag === s && (!k || o.vansk === k)).length} ${s}`).join(", ");
console.log(`${OPPSKRIFTER.length} oppskrifter (${l()}), ${OPPSKRIFTER.reduce((s, o) => s + o.steg.length, 0)} steg. Lett: ${l(1)}. Middels: ${l(2)}. Krevende: ${l(3)}.`); console.log(feil.length ? feil.join("\n") + `\n${feil.length} feil` : "Alt i orden"); process.exitCode = feil.length ? 1 : 0;
