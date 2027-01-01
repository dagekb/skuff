// Lager forskjellene til «Finn fem feil»: node spill/let/lag/feil.js [bilde,bilde] [--ark <mappe>]
// Hver forskjell er en liten bit av bildet, tegnet på nytt med noe endret, og legges oppå det vanlige bildet. Da kan siden trekke fem nye hver gang.
// Bildene er de samme som i Puslespill (spill/puslespill/lag/bilder-*.js). Endres de, må dette kjøres på nytt.
// En linje i LISTE er [hva, x0, y0, x1, y1, tall] i tegningens mål (1200 x 900). Det gjelder alle delene som ligger helt inne i ruta:
//   vekk: fjernes («g»: bare hele grupper)     farge: fargen dreies så mange grader     speil: snus     stor: blir så mange ganger større     kopi: en til, flyttet [dx, dy]
const fs = require("fs"), path = require("path"), { chromium } = require("playwright"), LAG = path.join(__dirname, "../../puslespill/lag"), UT = path.join(__dirname, "../feil");
const { BILDER } = require(path.join(LAG, "hjelp.js")); fs.readdirSync(LAG).filter(f => /^bilder-.*\.js$/.test(f)).sort().forEach(f => require(path.join(LAG, f)));
const LISTE = {
  bondegard: [["vekk", 958, 388, 1004, 440], ["vekk", 706, 122, 784, 192], ["farge", 200, 392, 242, 462, 150], ["vekk", 584, 814, 642, 880], ["speil", 654, 604, 776, 726], ["vekk", 222, 490, 318, 566], ["farge", 1050, 90, 1098, 148, 90], ["vekk", 588, 367, 636, 406]],
  korallrev: [["vekk", 32, 106, 108, 248], ["farge", 380, 84, 510, 158, 130], ["vekk", 156, 836, 244, 892], ["speil", 554, 638, 656, 818], ["farge", 650, 796, 734, 876, 200], ["vekk", 228, 628, 314, 696], ["farge", 616, 550, 740, 650, 250], ["vekk", 1096, 76, 1164, 194], ["vekk", 152, 390, 256, 470]],
  jungel: [["vekk", 346, 370, 454, 464], ["farge", 522, 60, 658, 184, 140], ["vekk", 742, 626, 886, 742], ["vekk", 274, 712, 406, 802], ["farge", 60, 750, 174, 864, 250], ["vekk", 586, 752, 682, 838], ["farge", 2, 700, 84, 782, 200], ["vekk", 976, 578, 1042, 644]],
  slott: [["farge", 516, 74, 564, 104, 140], ["vekk", 166, 730, 280, 794], ["vekk", 850, 808, 894, 854], ["speil", 752, 728, 862, 808], ["vekk", 1122, 696, 1158, 742], ["farge", 716, 526, 750, 592, 130], ["vekk", 10, 510, 130, 654], ["vekk", 208, 44, 464, 140]],
  piratskip: [["vekk", 120, 362, 164, 430], ["vekk", 750, 426, 832, 496], ["farge", 514, 142, 582, 172, 180], ["farge", 336, 758, 510, 886, 110], ["vekk", 694, 772, 792, 816], ["vekk", 42, 820, 132, 866], ["vekk", 934, 596, 988, 652], ["vekk", 726, 836, 812, 900], ["vekk", 1140, 726, 1198, 878]],
  tivoli: [["vekk", 1044, 816, 1150, 896], ["farge", 1096, 718, 1142, 778, 150], ["vekk", 496, 750, 550, 824], ["vekk", 1080, 542, 1130, 604], ["farge", 618, 68, 662, 120, 120], ["vekk", 578, 188, 614, 264], ["vekk", 586, 794, 638, 898], ["farge", 46, 308, 124, 358, 90], ["vekk", 956, 104, 994, 160]],
  bursdag: [["vekk", 808, 784, 904, 900], ["farge", 858, 216, 942, 314, 120], ["vekk", 1004, 288, 1102, 396], ["farge", 148, 814, 256, 894, 140], ["vekk", 754, 718, 848, 784], ["vekk", 240, 416, 304, 454], ["farge", 778, 336, 858, 458, 160], ["vekk", 348, 704, 440, 778]],
  stranda: [["vekk", 146, 790, 248, 868], ["vekk", 926, 652, 1173, 913, "g"], ["vekk", 886, 508, 942, 580], ["farge", 592, 300, 656, 346, 130], ["vekk", 206, 258, 310, 324], ["vekk", 684, 840, 800, 882], ["farge", 292, 284, 384, 404, 200], ["vekk", 932, 470, 1022, 532], ["farge", 356, 798, 426, 874, 140], ["vekk", 408, 2, 548, 214, "g"]],
  torget: [["vekk", 878, 798, 970, 894], ["vekk", 10, 838, 68, 884], ["vekk", 494, 396, 526, 436], ["vekk", 262, 790, 360, 890], ["farge", 476, 624, 584, 676, 180], ["vekk", 316, 690, 364, 732], ["farge", 348, 830, 426, 900, 90], ["vekk", 376, 428, 432, 490], ["vekk", 54, -20, 304, 106]],
  vinterlek: [["vekk", 596, 22, 688, 158], ["vekk", 578, 534, 670, 568], ["farge", 532, 430, 672, 532, 130], ["vekk", 246, 766, 390, 884], ["vekk", 982, 448, 1014, 502], ["vekk", 1018, -10, 1098, 52], ["vekk", 1006, 220, 1134, 352], ["vekk", 926, 28, 980, 86], ["vekk", 140, 480, 268, 632]],
  lekehylle: [["vekk", 728, 704, 806, 790], ["vekk", 1026, 268, 1166, 344], ["farge", 34, 520, 130, 578, 140], ["farge", 776, 294, 948, 454, 130], ["farge", 520, 448, 682, 540, 200], ["vekk", 702, 630, 766, 682], ["vekk", 236, 472, 344, 568], ["farge", 678, 734, 730, 786, 170], ["vekk", 84, 36, 188, 94], ["vekk", 164, 172, 238, 226]],
  byen: [["vekk", 880, 48, 980, 148], ["vekk", 374, 294, 432, 336], ["farge", 328, 682, 450, 752, 180], ["vekk", 194, 826, 290, 896], ["vekk", 1136, 670, 1182, 726], ["vekk", 614, 144, 666, 182], ["farge", 512, 652, 556, 710, 130], ["vekk", 644, 860, 710, 898], ["vekk", 424, 838, 496, 888]]
};
// Kjøres i nettleseren: gjør én endring og gir bredden og høyden på det som ble berørt
function endre([slag, x0, y0, x1, y1, tall]) {
  const S = document.querySelector("svg"), NS = "http://www.w3.org/2000/svg", ut = [], skip = new Set(["defs", "clipPath", "linearGradient", "radialGradient", "stop", "filter", "mask"]);
  const gaa = e => { for (const b of [...e.children]) { if (skip.has(b.tagName)) continue; const r = b.getBoundingClientRect(); if (!r.width && !r.height) continue; if (r.left >= x0 && r.top >= y0 && r.right <= x1 && r.bottom <= y1) { if (tall !== "g" || b.tagName === "g") ut.push(b); } else if (b.tagName === "g" && r.right > x0 && r.left < x1 && r.bottom > y0 && r.top < y1) gaa(b); } }; gaa(S);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  for (const e of ut) {
    const g = document.createElementNS(NS, "g"); e.before(g);
    if (slag === "kopi") { const k = e.cloneNode(true); g.append(k); g.setAttribute("transform", `translate(${tall})`); continue; }
    g.append(e); if (slag === "vekk") g.style.display = "none"; if (slag === "farge") g.style.filter = `hue-rotate(${tall}deg)`;
    // Endringen skjer i skjermens mål, også når delen ligger inne i en flyttet gruppe
    if (slag === "speil" || slag === "stor") { const M = g.parentNode.getScreenCTM(), K = new DOMMatrix([M.a, M.b, M.c, M.d, M.e, M.f]), T = slag === "speil" ? new DOMMatrix([-1, 0, 0, 1, 2 * cx, 0]) : new DOMMatrix([tall, 0, 0, tall, cx * (1 - tall), cy * (1 - tall)]), q = K.inverse().multiply(T).multiply(K); g.setAttribute("transform", `matrix(${q.a} ${q.b} ${q.c} ${q.d} ${q.e} ${q.f})`); }
  }
  return ut.length;
}
(async () => {
  const arg = process.argv.slice(2), ai = arg.indexOf("--ark"), ark = ai >= 0 ? arg.splice(ai, 2)[1] : null, ider = arg[0] ? arg[0].split(",") : Object.keys(LISTE), b = await chromium.launch(), alt = {}; fs.mkdirSync(UT, { recursive: true });
  const fil = path.join(__dirname, "../js/feil.js"); if (fs.existsSync(fil)) Object.assign(alt, require(fil));
  await Promise.all(ider.map(async id => {
    const o = BILDER.find(x => x.id === id), svg = o.tegn(), p = await b.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 5 / 3 }), side = () => p.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" style="display:block">${svg}</svg></body>`), q = await b.newPage();
    await side(); await p.screenshot(); const for0 = (await p.screenshot()).toString("base64"); alt[id] = []; const biter = [];
    for (const l of LISTE[id]) {
      await side(); const n = await p.evaluate(endre, l), etter = (await p.screenshot()).toString("base64");
      const r = await q.evaluate(async ([a, b, l]) => {
        const les = async s => { const i = new Image(); i.src = "data:image/png;base64," + s; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(i, 0, 0); return [c, x.getImageData(0, 0, c.width, c.height).data]; };
        const [A, x] = await les(a), [B, y] = await les(b), W = A.width; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, n = 0; for (let i = 0; i < x.length; i += 4) { const PX = (i / 4) % W * .6, PY = ((i / 4 / W) | 0) * .6; if (PX < l[1] - 8 || PX > l[3] + 8 || PY < l[2] - 8 || PY > l[4] + 8) continue; if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 24) { const X = (i / 4) % W, Y = (i / 4 / W) | 0; n++; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; } }
        if (x1 < 0) return null; const m = 10; x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(W - 1, x1 + m); y1 = Math.min(A.height - 1, y1 + m); const w = x1 - x0 + 1, h = y1 - y0 + 1, ut = C => { const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(C, -x0, -y0); return c; };
        return { x: x0, y: y0, w, h, n, webp: ut(B).toDataURL("image/webp", .9).split(",")[1], for0: ut(A).toDataURL("image/webp", .9) };
      }, [for0, etter, l]);
      if (!r) { console.log(id, l.join(","), "ga ingen forskjell (" + n + " deler)"); continue; }
      const k = alt[id].length; alt[id].push([r.x, r.y, r.w, r.h].map(v => +(v * .6).toFixed(1))); fs.writeFileSync(path.join(UT, `${id}-${k}.webp`), Buffer.from(r.webp, "base64")); biter.push([r.for0, "data:image/webp;base64," + r.webp, l.slice(0, 5).join(" "), Math.round(r.n / 27.8 / 100)]);
    }
    if (ark) { await q.setViewportSize({ width: 1400, height: 900 }); await q.setContent(`<body style="margin:4px;display:flex;flex-wrap:wrap;gap:6px;font:12px sans-serif;background:#888">${biter.map(([a, b, t, n], i) => `<div style="background:#fff;padding:3px">${i}: ${t} (${n})<br><img src="${a}" style="height:150px;max-width:330px"> <img src="${b}" style="height:150px;max-width:330px"></div>`).join("")}</body>`); await q.screenshot({ path: path.join(ark, "feil-" + id + ".png"), fullPage: true }); }
    console.log(id, alt[id].length + " forskjeller"); await p.close(); await q.close();
  }));
  await b.close(); fs.writeFileSync(fil, "// Laget av lag/feil.js: hvor hver forskjell ligger [x, y, bredde, høyde] i tegningens mål. Bildene er feil/<bilde>-<nummer>.webp.\nconst FEIL = {\n" + Object.keys(LISTE).filter(k => alt[k]).map(k => `  ${k}: ${JSON.stringify(alt[k])}`).join(",\n") + "\n};\nif (typeof module !== \"undefined\") module.exports = FEIL;\n");
})();
