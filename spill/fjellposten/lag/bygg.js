// Setter sammen baner.js: node spill/fjellposten/lag/bygg.js
// bane-hode.js er hjelperne, bane-liste.js er banene (rett der, ikke i baner.js), og bane-gamle.json er formen på de tolv første banene (@id@ i lista).
const fs = require('fs'), path = require('path'), les = f => fs.readFileSync(path.join(__dirname, f), 'utf8'), gamle = JSON.parse(les('bane-gamle.json'));
fs.writeFileSync(path.join(__dirname, '../baner.js'), les('bane-hode.js') + les('bane-liste.js').replace(/@(\w+)@/g, (_, id) => gamle[id]) + "Baner.Grupper = Grupper;\nif (typeof module !== 'undefined' && module.exports) module.exports = Baner; else rot.Baner = Baner;\n})(typeof self !== 'undefined' ? self : globalThis);\n");
