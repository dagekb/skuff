// Lager de små bildene av spillene til de minste (spill/bilder/<spill>.svg), brukt på /spill/ og på Barnas side. Kjør: node spill/lag/bilder.js
const fs = require("fs"), path = require("path"), vm = require("vm"), R = path.join(__dirname, ".."), I = "#1d1a2f";
const ramme = (bg, s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice"><rect width="240" height="150" fill="${bg}"/>${s}</svg>\n`;
const BILDER = {
  reven() {
    const T = require("../reven/js/tegn.js"), kort = (x, y, k, f) => `<g transform="translate(${x} ${y})"><rect x="-15" y="-13" width="30" height="30" rx="8" fill="${I}"/><rect x="-15" y="-16" width="30" height="30" rx="8" fill="${f}" stroke="${I}" stroke-width="3"/><g transform="translate(0 -1) scale(.4)" fill="#fff" stroke="${I}" stroke-width="4" paint-order="stroke"><path d="M0 -26L24 0H10V24H-10V0H-24Z" transform="rotate(${k})"/></g></g>`;
    return ramme("#bfe9ff", `<circle cx="128" cy="26" r="13" fill="#ffd23f" stroke="${I}" stroke-width="3"/><path d="M-4 92Q60 62 124 84T244 78V154H-4Z" fill="#94cb78" stroke="${I}" stroke-width="3"/><path d="M-4 120Q70 96 244 112V154H-4Z" fill="#b7e08f" stroke="${I}" stroke-width="3"/>`
      + T.S4(`<g transform="translate(22 96) scale(.62)">${T.gran("#3fa35c", "#2c7f45")}</g><g transform="translate(116 90) scale(.5)">${T.gran("#4fb56b", "#338c50")}</g><g transform="translate(186 112) scale(.92)">${T.hus()}</g>`) + `<g transform="translate(72 118) scale(.9)">${T.rev("h")}</g>` + `<path d="M112 120Q134 130 150 118" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 13"/>` + kort(90, 139, 90, "#ff5a45") + kort(123, 139, 0, "#3f9bff") + kort(156, 139, 90, "#ff5a45"));
  }
};
for (const [id, f] of Object.entries(BILDER)) fs.writeFileSync(path.join(R, "bilder", id + ".svg"), f().replace(/ class="[^"]*"/g, ""));
console.log(Object.keys(BILDER).join(", "));
