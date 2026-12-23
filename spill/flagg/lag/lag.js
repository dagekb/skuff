/* Lager flaggene (flagg/*.svg) og js/land.js til flaggspillet. Kjøres bare når noe skal lages på nytt:
     node spill/flagg/lag/lag.js <mappe>      der «npm i flag-icons svgo @resvg/resvg-wasm» er kjørt (utenfor repoet)
   Navn, hovedsteder og naboland kommer fra stjernereisen/fag/kart.js. Flaggene er tegnet av flag-icons (MIT-lisens).
   Hvilke flagg som ligner på hverandre, regnes ut ved å sammenligne dem punkt for punkt. */
const fs = require("fs"), path = require("path"), N = path.join(path.resolve(process.argv[2] || "."), "node_modules"), { optimize } = require("module").createRequire(path.join(N, "x.js"))("svgo"), { initWasm, Resvg } = require(path.join(N, "@resvg/resvg-wasm")), ROT = path.join(__dirname, ".."), UT = path.join(ROT, "flagg");

// Hvor kjent flagget er: 1 er flaggene barn møter først, 5 er de færreste kan
const NIVAA = [
  "NO SE DK FI IS GB DE FR US ES IT JP",
  "PL NL BE IE CH AT GR PT CA BR AU CN IN TR ZA MX KR UA",
  "HU CZ HR RO BG RS EE LV LT RU AR CL CO PE UY CU JM EG MA KE NG GH TH VN ID PH PK IL SA NZ SG MY IR NP LB",
  "SK SI AL MK ME BA XK BY MD CY MT LU MC AD LI SM VA GE AM AZ KZ MN BD LK AF IQ SY JO QA KW AE OM YE KH LA MM KP BT BN MV PS EC BO PY VE SR GY PA CR NI HN SV GT BZ BS BB TT HT DO DZ TN LY SD ET SO UG TZ RW ZM ZW MZ AO NA BW SN CI CM CD MG FJ PG"
];
const D = { land: null }; global.KARTDATA = d => Object.assign(D, d); require("vm").runInThisContext(fs.readFileSync(path.join(ROT, "../../stjernereisen/fag/kart.js"), "utf8"));
const land = Object.entries(D.land).filter(([k, l]) => l[2] && !["GL", "TW", "EH"].includes(k)), nivaa = {}; NIVAA.forEach((l, i) => l.split(" ").forEach(k => { if (nivaa[k]) console.log("står to ganger:", k); if (!D.land[k]) console.log("ukjent:", k); nivaa[k] = i + 1; }));

initWasm(fs.readFileSync(path.join(N, "@resvg/resvg-wasm/index_bg.wasm"))).then(() => {
  const punkter = (s, b) => new Resvg(s, { fitTo: { mode: "width", value: b }, background: "#888" }).render().pixels, smaa = {}; let sum = 0;
  fs.mkdirSync(UT, { recursive: true });
  for (const [k] of land) {
    const original = fs.readFileSync(path.join(N, "flag-icons/flags/4x3", k.toLowerCase() + ".svg"), "utf8"), fasit = punkter(original, 200); let s = original;
    // Så få desimaler som mulig uten at det synes
    for (const p of [1, 2, 3, 4]) { const t = optimize(original, { multipass: true, plugins: [{ name: "preset-default", params: { overrides: { cleanupNumericValues: { floatPrecision: p }, convertPathData: { floatPrecision: p }, convertTransform: { floatPrecision: p + 2 } } } }] }).data, q = punkter(t, 200); let d = 0; for (let i = 0; i < q.length; i += 4) if (Math.abs(q[i] - fasit[i]) + Math.abs(q[i + 1] - fasit[i + 1]) + Math.abs(q[i + 2] - fasit[i + 2]) > 45) d++; if (d / (q.length / 4) < .0015) { s = t; break; } }
    fs.writeFileSync(path.join(UT, k.toLowerCase() + ".svg"), s); sum += s.length; smaa[k] = punkter(s, 32);
  }
  const forskjell = (a, b) => { let d = 0; for (let i = 0; i < a.length; i += 4) d += Math.hypot(a[i] - b[i], a[i + 1] - b[i + 1], a[i + 2] - b[i + 2]); return d / (a.length / 4); }, rader = {};
  for (const [k, l] of land) { const lik = land.filter(([x]) => x !== k).map(([x]) => [forskjell(smaa[k], smaa[x]), x]).sort((a, b) => a[0] - b[0]); if (lik[0][0] < 12) console.log("nesten helt like:", k, lik[0][1], lik[0][0].toFixed(1)); rader[k] = [l[0], l[1], l[2], nivaa[k] || 5, l[3], l[6], lik.slice(0, 9).map(x => x[1]).join(" ")]; }
  fs.writeFileSync(path.join(ROT, "js/land.js"), `/* Laget av lag/lag.js. Ikke rediger for hånd. kode: [navn, hovedstad, verdensdel, nivå 1–5, merknad, naboland, flagg som ligner]\n   Merknad: «?» verdensdelen er delt, «!» hovedstaden er ikke entydig og brukes ikke som hint. */\nconst LAND = {\n${Object.entries(rader).map(([k, v]) => `  ${k}: ${JSON.stringify(v)}`).join(",\n")}\n};\n`);
  console.log(land.length, "flagg,", Math.round(sum / 1000), "kB. Per nivå:", [1, 2, 3, 4, 5].map(n => Object.values(rader).filter(r => r[3] === n).length).join(" "));
});
