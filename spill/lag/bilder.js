// Lager de små bildene av spillene til de minste (spill/bilder/<spill>.svg), brukt på /spill/ og på Barnas side. Kjør: node spill/lag/bilder.js
const fs = require("fs"), path = require("path"), vm = require("vm"), R = path.join(__dirname, ".."), I = "#1d1a2f";
const ramme = (bg, s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice"><rect width="240" height="150" fill="${bg}"/>${s}</svg>\n`;
const hent = (fil, navn, mer = {}) => vm.runInNewContext(fs.readFileSync(path.join(R, "..", fil), "utf8") + ";" + navn, { window: {}, ...mer });
const bland = (a, b, t) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
// En ferdig tegning lagt inn på (x, y) med bredde b
const inn = (svg, x, y, b, h = b) => svg.replace(/<svg([^>]*)>/, (m, a) => `<svg viewBox="${/viewBox="([^"]+)"/.exec(a)[1]}" x="${x}" y="${y}" width="${b}" height="${h}" overflow="visible">`);
const BILDER = {
  isbutikken() {
    const T = require("../isbutikken/js/tegn.js"), F = hent("barn/figur.js", "FIGUR");
    return ramme("#ffe7ef", `<g stroke="#ffd6e3" stroke-width="9">${[20, 60, 100, 140, 180, 220].map(x => `<path d="M${x} 20V130"/>`).join("")}</g>` + inn(F.svg({ kropp: "kanin", farge: "hvit", topp: "ingen", klaer: "stripet" }, { uttrykk: "glad", storrelse: 130, ro: true }), 12, 26, 116, 139)
      + `<g transform="scale(.43)">${T.markise(560)}</g><g transform="translate(0 -73) scale(.43)">${T.disk(560)}</g>` + `<g transform="translate(176 86) scale(.5)">${T.stativ()}${T.is({ i: "kjeks", kuler: ["jordbaer", "vanilje", "pistasj"], topp: ["kirsebaer", "vaffel"] })}</g>`);
  },
  vendespill() {
    const S = hent("tegnebrettet/js/stempler.js", "STEMPLER", { PENSLER: { bland } });
    const kort = (x, y, v, inni) => `<g transform="translate(${x} ${y}) rotate(${v})"><rect x="-27" y="-29" width="54" height="66" rx="10" fill="${I}"/><rect x="-27" y="-33" width="54" height="66" rx="10" fill="${inni ? "#fffaf0" : "#8a5cf0"}" stroke="${I}" stroke-width="3.500"/>${inni ? inn(inni, -21, -21, 42) : `<rect x="-20" y="-26" width="40" height="52" rx="6" fill="none" stroke="#c9b3ff" stroke-width="2.500"/><path d="M0 -15L4.600 -5L15 -4L7 3L9.500 14L0 8.500L-9.500 14L-7 3L-15 -4L-4.600 -5Z" fill="#ffd23f" stroke="${I}" stroke-width="2.500" stroke-linejoin="round"/>`}</g>`;
    return ramme("#c9b3ff", `<g fill="#b79bff">${[[20, 20], [70, 130], [120, 16], [172, 134], [222, 22], [12, 92], [228, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>` + kort(42, 78, -9, S.svg("katt", "#ffb04a")) + kort(94, 74, 4) + kort(146, 78, -4) + kort(198, 74, 9, S.svg("katt", "#ffb04a")));
  },
  reven() {
    const T = require("../reven/js/tegn.js"), kort = (x, y, k, f) => `<g transform="translate(${x} ${y})"><rect x="-15" y="-13" width="30" height="30" rx="8" fill="${I}"/><rect x="-15" y="-16" width="30" height="30" rx="8" fill="${f}" stroke="${I}" stroke-width="3"/><g transform="translate(0 -1) scale(.4)" fill="#fff" stroke="${I}" stroke-width="4" paint-order="stroke"><path d="M0 -26L24 0H10V24H-10V0H-24Z" transform="rotate(${k})"/></g></g>`;
    return ramme("#bfe9ff", `<circle cx="128" cy="26" r="13" fill="#ffd23f" stroke="${I}" stroke-width="3"/><path d="M-4 92Q60 62 124 84T244 78V154H-4Z" fill="#94cb78" stroke="${I}" stroke-width="3"/><path d="M-4 120Q70 96 244 112V154H-4Z" fill="#b7e08f" stroke="${I}" stroke-width="3"/>`
      + T.S4(`<g transform="translate(22 96) scale(.62)">${T.gran("#3fa35c", "#2c7f45")}</g><g transform="translate(116 90) scale(.5)">${T.gran("#4fb56b", "#338c50")}</g><g transform="translate(186 112) scale(.92)">${T.hus()}</g>`) + `<g transform="translate(72 118) scale(.9)">${T.rev("h")}</g>` + `<path d="M112 120Q134 130 150 118" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 13"/>` + kort(90, 139, 90, "#ff5a45") + kort(123, 139, 0, "#3f9bff") + kort(156, 139, 90, "#ff5a45"));
  }
};
for (const [id, f] of Object.entries(BILDER)) fs.writeFileSync(path.join(R, "bilder", id + ".svg"), f().replace(/ class="[^"]*"/g, ""));
console.log(Object.keys(BILDER).join(", "));
