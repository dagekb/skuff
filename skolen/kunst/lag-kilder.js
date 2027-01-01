/* Lager siden med kreditering av alle kunstverkene (index.html): node skolen/kunst/lag-kilder.js. Kjøres når det er lagt til eller endret verk i tegn/kunstverk.js. */
const fs = require("fs"), path = require("path"), vm = require("vm"), rot = path.join(__dirname, "..");
globalThis.klem = (x, a, b) => Math.max(a, Math.min(b, x));
["js/kjerne.js", "js/figurer.js", "js/kart.js", "js/bilde.js", "js/sim.js", "tegn/kunstverk.js"].forEach(f => vm.runInThisContext(fs.readFileSync(path.join(rot, f), "utf8"), { filename: f }));
const esk = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const K = vm.runInThisContext("F").KUNST, lisens = { "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/deed.no", "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/deed.no", "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/deed.no", "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/deed.no", CC0: "https://creativecommons.org/publicdomain/zero/1.0/deed.no" };
const rad = id => { const v = K[id], l = /^Public/.test(v.lisens) ? "offentlig eie" : v.lisens;
  return `<li><img src="s/${id}.webp" alt="${esk(v.alt)}" loading="lazy" width="${v.b}" height="${v.h}"><div><b>${esk(v.t)}</b><span>${v.k ? esk(v.k) + ", " : ""}${esk(v.ar)}</span><small><a href="${esk(v.kilde)}" rel="noopener">Foto: ${esk(v.foto)}</a> ${lisens[l] ? `<a href="${lisens[l]}" rel="noopener">${l}</a>` : esk(l)}</small></div></li>`; };
const ids = Object.keys(K);
fs.writeFileSync(path.join(__dirname, "index.html"), `<!DOCTYPE html>
<html lang="nb">
<head>
<meta charset="utf-8">
<script src="/pinmur.js?v=8"></script>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<title>Kunstverkene på Skolen</title>
<link rel="icon" href="../ikon/ikon.svg" type="image/svg+xml">
<script src="/tema.js"></script>
<style>
:root{--bg:#f4f5f9;--fl:#fff;--tx:#1d2030;--sv:#5b6075;--li:#dfe2ec;--le:#4338b0}
@media (prefers-color-scheme:dark){:root:not([data-tema="lys"]){--bg:#14161f;--fl:#1e212d;--tx:#eceef6;--sv:#a8adc0;--li:#333849;--le:#b3abff}}
:root[data-tema="mork"]{--bg:#14161f;--fl:#1e212d;--tx:#eceef6;--sv:#a8adc0;--li:#333849;--le:#b3abff}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font:16px/1.5 system-ui,sans-serif;padding:max(16px,env(safe-area-inset-top)) clamp(14px,3vw,40px) 40px}
header{display:flex;justify-content:space-between;align-items:center;gap:12px}a{color:var(--le)}header a{padding:10px 0;text-decoration:none;font-weight:600}
button{font:inherit;min-height:44px;padding:0 14px;border:1px solid var(--li);border-radius:10px;background:var(--fl);color:var(--tx)}
h1{margin:14px 0 6px;font-size:clamp(24px,4vw,34px)}p{max-width:70ch;color:var(--sv);margin:0 0 22px}
ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(100%,310px),1fr))}
li{display:flex;gap:14px;background:var(--fl);border:1px solid var(--li);border-radius:12px;padding:12px;align-items:center;overflow-wrap:anywhere}
img{width:88px;height:88px;object-fit:contain;flex:none}li div{display:grid;gap:2px;min-width:0}span{color:var(--sv)}small{font-size:14px}small a{display:block;padding:3px 0}
</style>
</head>
<body>
<header><a href="../">← Skolen</a><button type="button" data-temabryter hidden>Lyst eller mørkt</button></header>
<main><h1>Kunstverkene på Skolen</h1>
<p>${ids.length} kunstverk vises i kunst og håndverk. Alle er så gamle at de er falt i det fri. Her står hvem som har tatt bildet av hvert verk, og hvilken lisens bildet har. Bildene er gjort mindre, og noen er beskåret.</p>
<ul>
${ids.map(rad).join("\n")}
</ul></main>
</body>
</html>
`); console.log(ids.length + " verk");
