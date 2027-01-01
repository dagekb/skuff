// Lager de små bildene av spillene til de minste (spill/bilder/<spill>.svg), brukt på /spill/ og på Barnas side. Kjør: node spill/lag/bilder.js
const fs = require("fs"), path = require("path"), vm = require("vm"), R = path.join(__dirname, ".."), I = "#1d1a2f";
const ramme = (bg, s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice"><rect width="240" height="150" fill="${bg}"/>${s}</svg>\n`;
const hent = (fil, navn, mer = {}) => vm.runInNewContext(fs.readFileSync(path.join(R, "..", fil), "utf8") + ";" + navn, { window: {}, ...mer });
const bland = (a, b, t) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
// En ferdig tegning lagt inn på (x, y) med bredde b
const inn = (svg, x, y, b, h = b) => svg.replace(/<svg([^>]*)>/, (m, a) => `<svg viewBox="${/viewBox="([^"]+)"/.exec(a)[1]}" x="${x}" y="${y}" width="${b}" height="${h}" overflow="visible">`);
const BILDER = {
  let() {
    const s = require("fs").readFileSync(path.join(R, "let/js/app.js"), "utf8"), M = vm.runInNewContext(s.slice(s.indexOf("const PYNT"), s.indexOf("const musIkon")) + ";mus");
    return ramme("#bfe9ff", `<circle cx="204" cy="30" r="15" fill="#ffd23f" stroke="${I}" stroke-width="3"/><path d="M-4 88Q50 50 110 82T244 70V154H-4Z" fill="#94cb78" stroke="${I}" stroke-width="3"/><g transform="translate(38 96)"><path d="M-5 0H5V22H-5Z" fill="#a5683a" stroke="${I}" stroke-width="3"/><circle cy="-16" r="24" fill="#4fb56b" stroke="${I}" stroke-width="3"/></g><path d="M-4 118Q70 100 244 112V154H-4Z" fill="#b7e08f" stroke="${I}" stroke-width="3"/><g transform="translate(206 122) scale(.62)">${M("sloyfe")}<path d="M-34 1H34V16H-34Z" fill="#b7e08f"/><path d="M-26 1Q-18 -9 -12 1Q-4 -8 2 1Q10 -9 16 1Q22 -7 28 1" fill="#4fb56b" stroke="${I}" stroke-width="4" stroke-linejoin="round"/></g>`
      + `<path d="M158 112L186 138" stroke="${I}" stroke-width="20" stroke-linecap="round"/><path d="M160 114L184 136" stroke="#ff9f1c" stroke-width="12" stroke-linecap="round"/><circle cx="122" cy="76" r="50" fill="#e4f6ff" stroke="${I}" stroke-width="4"/><circle cx="122" cy="76" r="43" fill="#94cb78" stroke="${I}" stroke-width="3"/><path d="M80 66A43 43 0 0 1 164 66Q122 50 80 66Z" fill="#bfe9ff"/><g transform="translate(122 104) scale(1.28)">${M("hatt")}</g><path d="M82 105Q122 97 162 105A50 50 0 0 1 82 105Z" fill="#b7e08f" stroke="${I}" stroke-width="3" stroke-linejoin="round"/><path d="M92 52Q100 42 112 38" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`);
  },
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
