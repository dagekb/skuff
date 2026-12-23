/* Naturfag 7: «Fjellet som puster». Klasse 7B følger byggingen av Skorvatunnelen høsten 2026. Bygda Skorvdal, fjellet Skorva og menneskene der er funnet på (boka sier det selv). Alt om naturen er fakta.
   27. august 2026 kommer det fram en sprekk 1180 m inne, 26 m over havet, 350 m fra fjorden. Lufta blåser ut i omtrent seks timer og så inn i omtrent seks timer.
   Tidene er regnet ut av Kartverkets tidevannstabell for Narvik (TV under), 20 minutter forsinket (trang passasje). Sommertid til 25. oktober, og derfor hopper klokkeslettene den dagen.
   Tavla i brakka har fem forklaringer, og én strykes i hvert kapittel:
     1 A viftene (de sto søndag 13. september)   2 B varm og kald luft (4,2 °C hele tida, og ute var det jevnt 26.–27. september)   3 C været (lufttrykket falt i tre døgn 5.–8. oktober)
     4 D noe levende (energien strekker ikke til)   5 E noe som går i takt: månen og tidevannet   7 kameraet bekrefter det 10. desember
   Loggen: 1 søndag 13.9  2 helga 26.–27.9  3 saltkorn  4 lufttrykket  5 sterk 10.–12.10, svak 18.–20.10  6 klokka som hopper 25.10  7 varselet for 26.11  8 trykket i lungene/fjellet
   Bieggaráigi («vindhullet») er et stedsnavn laget til boka. Bestemora til Máret kjente hullet, som ble fylt med stein da vegen kom i 1971.
   LØSNINGEN (en marmorgrotte med sjøvann i bunnen) nevnes først i kapittel 5. Forsiden, baksiden, ordlista og kapittelnavnene røper den ikke.
   Kapittel 1 står her, resten i natur-7b.js … natur-7g.js. Tegnesakene deles gjennom BOKER["natur-7"].v. */
{
const S = "#1d1a2f", ROD = "#e23b3b", UT = "#ff8a3d", INN = "#3f86d9", BERG = "#5a5d75", LYSB = "#767a94", MORKB = "#2b2d42", LAMPE = "#ffd166", MARMOR = "#e9e4ee", SJO = "#4f9fcf";
const P = (d, f = "none", w = 2.4, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.4, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.4, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 4, w = 2.4, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const SERIF = "Kildeserif,Georgia,serif";
const TX = (x, y, t, { s = 20, f = S, a = "middle", v = 700, k = "", serif = false, halo = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.18)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${SERIF}"` : ""}${halo ? ` stroke="${halo}" stroke-width="${rd(s * .24)}" stroke-linejoin="round" paint-order="stroke"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.4, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 3) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h, ekstra = "") => svg.replace(/^<svg viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}" ${ekstra}>`);
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
// Vind: to myke streker med krøll
const kast = (x, y, l, f, snu = false) => { const k = snu ? -1 : 1, X = d => rd(x + k * d); return strek(`M${X(0)} ${y}C${X(l * .35)} ${y - 9} ${X(l * .6)} ${y + 8} ${X(l * .86)} ${y - 2}C${X(l * 1.06)} ${y - 10} ${X(l * 1.02)} ${y - 26} ${X(l * .9)} ${y - 22}`, f, 4.5) + strek(`M${X(l * .12)} ${y + 14}C${X(l * .4)} ${y + 6} ${X(l * .6)} ${y + 22} ${X(l * .82)} ${y + 13}`, f, 4.5); };

/* ---------- Tall: Kartverkets beregnede tidevann for Narvik høsten 2026 (norsk tid, cm over sjøkartnull) ---------- */
const TV = {}; "0907 L0409/108 H1004/250 L1635/112 H2238/278;0908 L0516/86 H1121/274 L1739/93 H2339/304;0909 L0611/61 H1215/300 L1830/75;0910 H0027/328 L0659/41 H1300/321 L1914/60;0911 H0111/345 L0741/29 H1341/335 L1953/53;0912 H0151/355 L0819/26 H1420/341 L2029/53;0913 H0230/355 L0853/33 H1458/339 L2103/59;0914 H0307/346 L0924/47 H1534/332 L2135/72;0915 H0344/330 L0953/66 H1609/319 L2208/88;0916 H0420/309 L1020/87 H1645/303 L2245/108;0917 H0457/286 L1050/109 H1721/284 L2332/128;0918 H0537/262 L1131/130 H1803/265;0919 L0038/145 H0627/241 L1234/148 H1859/248;0920 L0205/152 H0742/225 L1411/158 H2029/240;0921 L0332/147 H0944/226 L1550/152 H2215/250;0922 L0439/131 H1100/244 L1656/136 H2310/268;0923 L0529/112 H1143/264 L1743/117 H2348/287;0924 L0609/91 H1218/285 L1822/98;0925 H0021/306 L0644/72 H1250/304 L1856/81;0926 H0054/323 L0717/56 H1323/322 L1930/68;0927 H0127/337 L0749/44 H1357/335 L2003/61;0928 H0202/346 L0822/39 H1432/343 L2038/60;0929 H0239/348 L0855/41 H1509/344 L2114/65;0930 H0319/343 L0930/52 H1548/337 L2156/77;1001 H0401/329 L1009/71 H1629/324 L2246/93;1002 H0448/308 L1055/95 H1716/306 L2355/110;1003 H0543/282 L1203/120 H1812/286;1004 L0119/121 H0652/259 L1340/136 H1926/270;1005 L0246/117 H0826/250 L1514/134 H2102/271;1006 L0401/102 H1003/262 L1627/120 H2224/289;1007 L0502/83 H1108/286 L1725/103 H2320/311;1008 L0553/65 H1156/309 L1812/87;1009 H0006/329 L0637/53 H1238/327 L1853/75;1010 H0047/342 L0715/47 H1317/339 L1931/69;1011 H0126/347 L0750/48 H1353/345 L2005/70;1012 H0204/345 L0821/56 H1429/345 L2038/75;1013 H0240/336 L0848/69 H1503/339 L2110/85;1014 H0316/323 L0914/84 H1537/328 L2143/99;1015 H0352/306 L0941/101 H1611/314 L2220/114;1016 H0428/287 L1013/119 H1646/297 L2306/130;1017 H0509/267 L1055/138 H1726/279;1018 L0005/144 H0557/249 L1155/154 H1816/262;1019 L0120/151 H0705/236 L1321/164 H1930/251;1020 L0239/147 H0846/234 L1456/160 H2107/254;1021 L0347/134 H1010/249 L1608/147 H2215/269;1022 L0440/116 H1100/270 L1701/129 H2301/288;1023 L0524/97 H1139/292 L1744/110 H2340/307;1024 L0602/78 H1214/314 L1823/93;1025 H0017/325 L0539/62 H1150/334 L1801/79 H2355/340;1026 L0615/51 H1227/349 L1838/70;1027 H0035/350 L0651/47 H1305/358 L1918/66;1028 H0117/352 L0730/52 H1345/359 L2001/69;1029 H0202/346 L0811/64 H1428/353 L2050/78;1030 H0250/331 L0857/84 H1514/339 L2148/90;1031 H0343/311 L0952/108 H1604/321 L2257/103;1101 H0442/288 L1106/129 H1703/302;1102 L0014/109 H0553/270 L1235/140 H1815/289;1103 L0131/107 H0717/264 L1356/138 H1939/287;1104 L0239/99 H0839/274 L1504/129 H2054/296;1105 L0337/89 H0941/291 L1601/117 H2151/308;1106 L0427/80 H1030/309 L1649/105 H2239/318;1107 L0510/75 H1112/324 L1732/97 H2322/326;1108 L0549/74 H1151/335 L1810/92;1109 H0002/329 L0623/76 H1228/342 L1846/90;1110 H0041/328 L0653/82 H1303/343 L1920/93;1111 H0118/323 L0721/90 H1338/340 L1953/98;1112 H0155/314 L0749/100 H1411/333 L2027/106;1113 H0231/302 L0819/111 H1445/322 L2105/115;1114 H0309/290 L0853/124 H1520/309 L2148/126;1115 H0349/276 L0934/137 H1558/295 L2239/134;1116 H0435/262 L1027/149 H1644/281 L2339/140;1117 H0532/252 L1136/159 H1742/270;1118 L0043/139 H0644/248 L1255/160 H1853/267;1119 L0146/131 H0800/254 L1408/154 H2004/272;1120 L0243/119 H0903/270 L1510/141 H2104/285;1121 L0332/104 H0953/292 L1602/125 H2154/301;1122 L0418/88 H1036/314 L1649/108 H2241/318;1123 L0502/74 H1118/334 L1734/93 H2327/332;1124 L0546/64 H1200/351 L1819/80;1125 H0015/343 L0630/60 H1244/362 L1905/71;1126 H0103/347 L0716/63 H1328/366 L1955/67;1127 H0153/344 L0803/73 H1415/363 L2048/69;1128 H0246/335 L0854/88 H1504/354 L2146/75;1129 H0340/320 L0951/105 H1555/340 L2248/84;1130 H0437/302 L1056/122 H1651/324 L2354/93;1201 H0538/287 L1208/134 H1753/308;1202 L0100/99 H0645/277 L1321/139 H1901/296;1203 L0203/103 H0756/277 L1429/139 H2010/292;1204 L0302/104 H0903/285 L1530/134 H2114/292;1205 L0356/103 H0959/297 L1624/126 H2210/296;1206 L0443/102 H1046/310 L1712/119 H2259/301;1207 L0525/101 H1129/322 L1754/112 H2343/306;1208 L0602/101 H1208/330 L1832/106;1209 H0025/308 L0635/102 H1244/335 L1908/103;1210 H0104/309 L0706/104 H1319/336 L1942/102;1211 H0141/306 L0736/106 H1353/333 L2016/103;1212 H0217/302 L0807/110 H1426/328 L2052/106".split(";").forEach(r => { const [d, ...x] = r.split(" "); TV[d] = x.map(q => ({ h: q[0] === "H", t: +q.slice(1, 3) * 60 + +q.slice(3, 5), cm: +q.slice(6) })); });
const kl = m => String(Math.floor(m / 60) % 24).padStart(2, "0") + "." + String(m % 60).padStart(2, "0");
const DAGER = Object.keys(TV), MND = ["", "jan.", "feb.", "mars", "april", "mai", "juni", "juli", "aug.", "sep.", "okt.", "nov.", "des."], UKE = ["søn.", "man.", "tir.", "ons.", "tor.", "fre.", "lør."];
const datonavn = d => `${UKE[new Date(Date.UTC(2026, +d.slice(0, 2) - 1, +d.slice(2))).getUTCDay()]} ${+d.slice(2)}. ${MND[+d.slice(0, 2)]}`;
// Når lufta snur: 20 minutter etter flo (fra ut til inn) og fjære (fra inn til ut)
const VEND = DAGER.flatMap((d, i) => TV[d].map(e => ({ abs: i * 1440 + e.t + 20, til: e.h ? "inn" : "ut", cm: e.cm })));
const snur = d => { const i = DAGER.indexOf(d); return VEND.filter(e => Math.floor(e.abs / 1440) === i).map(e => ({ ...e, t: e.abs - i * 1440 })); };
/* Ett felt per døgn: oransje = blåser ut, blått = suger inn. o.tid: klokkeslett der lufta snur, o.flo: flo og fjære fra tabellen, o.rund: til nærmeste ti minutter */
const doegn = (dager, o = {}) => {
  const L = 128, B = 500, H = o.H || 40, gap = o.tid || o.flo ? 28 : 7, X = m => L + m / 1440 * B; let y = 34, u = "";
  for (let h = 0; h <= 24; h += 6) u += TX(X(h * 60), 20, String(h).padStart(2, "0"), { s: 17 });
  for (const d of dager) {
    const s = snur(d); let a = 0, na = s[0].til === "inn" ? "ut" : "inn";
    for (const e of [...s, { t: 1440 }]) { const b = X(e.t) - X(a); u += R(X(a), y, b, H, na === "ut" ? UT : INN, 0, 0); if (b > 54 && !o.uten) u += TX(X(a) + b / 2, y + H / 2 + 6, na === "ut" ? "UT" : "INN", { s: 16, f: na === "ut" ? S : "#fff" }); a = e.t; na = e.til; }
    u += R(L, y, B, H, "none", 0, 2.2) + TX(L - 10, y + H / 2 + 6, datonavn(d), { s: 17, a: "end" });
    if (o.tid) u += s.map(e => TX(Math.min(X(e.t), X(1380)), y + H + 19, kl(o.rund ? Math.round(e.t / 10) * 10 : e.t), { s: 16, v: 600 })).join("");
    if (o.flo) u += TV[d].map(e => P(`M${rd(X(e.t))} ${y + H + 3}l-7 11h14Z`, e.h ? "#123f73" : "#fff", 2, "#123f73") + TX(X(e.t) + (e.t > 1400 ? -26 : 0), y + H + 27, "", { s: 12 })).join("");
    y += H + gap;
  }
  return fig(L + B + 20, y - (gap > 7 ? 0 : 2) + 2, u, o.alt || "Hvert felt er ett døgn. Oransje viser når lufta blåser ut av sprekken, og blått når den går inn", o.maks || 600);
};
// Farten på lufta i sprekken (m/s, pluss er ut) time for time. Størst midt mellom to vendinger, og større når det er stor forskjell på flo og fjære
const FART = .82;
const vindpunkt = (dager, steg = 60) => { const alle = VEND.map(e => ({ t: e.abs, cm: e.cm })), i0 = DAGER.indexOf(dager[0]), ut = []; for (let m = 0; m <= dager.length * 1440; m += steg) { const t = i0 * 1440 + m, j = alle.findIndex(e => e.t > t); if (j < 1) continue; const a = alle[j - 1], b = alle[j]; ut.push([m / 60, Math.sin(Math.PI * (t - a.t) / (b.t - a.t)) * (b.cm - a.cm) / 100 * FART]); } return ut; };

/* ---------- Sprekken fra siden: båndet henger, står ut eller suges inn ---------- */
const sprekkside = (v, x = 0) => {
  const baand = d => strek(d, S, 17) + strek(d, "#fff", 13) + strek(d, ROD, 13, 'stroke-dasharray="17 17" style="stroke-linecap:butt"');
  return G(x, 0, 1, R(0, 0, 206, 250, "#d5d8e6", 8, 0) + P("M0 0H92C88 26 96 44 90 66H0Z", BERG, 0) + P("M0 176H92C96 200 88 226 94 250H0Z", BERG, 0) + R(0, 66, 88, 110, "#191a28", 0, 0) + strek("M92 0C88 26 96 44 90 66H0M0 176H92C96 200 88 226 94 250", S, 3) + strek("M20 22L44 34M58 14L74 30M16 206L38 214M52 226L70 212", LYSB, 4) + C(98, 60, 6, "#c9ccd8", 2.4)
    + (v === "ut" ? kast(60, 122, 96, UT) + baand("M100 62C124 84 146 70 164 84C176 94 186 90 196 86") : v === "inn" ? kast(196, 136, 92, INN, true) + baand("M100 62C92 84 76 82 60 94C46 104 32 98 14 108") : baand("M100 62C106 92 98 122 104 152C107 166 103 178 105 190"))
    + R(0, 0, 206, 250, "none", 8, 2.6));
};
const tresprekker = () => fig(660, 292, ["ut", "stille", "inn"].map((v, i) => sprekkside(v, i * 227) + TX(i * 227 + 103, 280, ["UT av fjellet", "Helt stille", "INN i fjellet"][i], { s: 22, f: [UT, S, INN][i] === UT ? "#b84f0c" : [UT, S, INN][i] })).join(""), "Sprekken sett fra siden tre ganger. Først blåser sperrebåndet ut fra fjellveggen, så henger det rett ned, og til slutt suges det inn i sprekken", 620);

/* ---------- Tavla i brakka ---------- */
const FORKL = [["A", "Viftene i tunnelen"], ["B", "Varm og kald luft"], ["C", "Været ute"], ["D", "Noe levende"], ["E", "Noe annet …"]];
const tavla = (n, grunn = [], e = "") => {
  const h = 92 + FORKL.length * 56;
  return fig(640, h, R(0, 0, 640, h, "#9aa0b4", 14, 3) + R(12, 12, 616, h - 24, "#fbfcff", 6, 2.4) + TX(320, 50, "Hvorfor puster fjellet?", { s: 30, serif: true, f: "#20438a" }) + strek("M176 62C260 58 380 66 466 60", "#20438a", 2.6)
    + FORKL.map(([b, t], i) => { const y = 102 + i * 56, tt = i === 4 && e ? e : t; return TX(50, y, b, { s: 28, serif: true, f: "#20438a" }) + TX(84, y, tt, { s: 26, v: 400, serif: true, a: "start", f: i < n ? "#8a90a3" : S }) + (i < n ? strek(`M40 ${y - 6}C140 ${y - 14} 240 ${y - 4} ${92 + tt.length * 12.4} ${y - 10}`, ROD, 4.4) + (grunn[i] ? TX(610, y, grunn[i], { s: 20, v: 400, serif: true, a: "end", f: "#b3261e", k: 'font-style="italic"' }) : "") : ""); }).join("")
    + C(30, 30, 7, ROD, 2) + C(610, 30, 7, "#4aa36a", 2), `Tavla i brakka med overskriften «Hvorfor puster fjellet?». ${FORKL.map(([b, t], i) => `${b}: ${i === 4 && e ? e : t}${i < n ? ", strøket" + (grunn[i] ? " fordi " + grunn[i] : "") : ""}`).join(". ")}`, 560);
};
const LOGG = (n, t, f) => ({ visste: t, navn: `Loggen ved sprekken, del ${n}`, ...(f ? { f } : {}) });

/* ---------- Tverrsnittet: fjorden, fjellet og tunnelen rett mot oss ---------- */
const snitt = (o = {}) => {
  const H = 404, sy = 304, fjell = "M196 304C206 262 236 244 262 206C292 164 322 154 352 112C382 72 414 62 440 40C468 58 500 66 526 92C566 124 610 130 700 158V404H150C168 372 188 340 196 304Z", vann = o.vann || sy;
  let u = `<defs><clipPath id="sk7b"><path d="${fjell}"/></clipPath></defs>` + R(0, 0, 700, H, "#dfeaf6", 8, 0) + P(`M0 ${vann}H210V${H}H0Z`, SJO, 0) + strek(`M0 ${vann}Q26 ${vann - 7} 52 ${vann}T104 ${vann}T156 ${vann}T200 ${vann}`, "#fff", 3.4) + P(fjell, BERG, 0)
    + (o.marmor ? `<g clip-path="url(#sk7b)">` + P("M140 372C250 270 370 214 470 204C560 184 640 176 710 160V232C640 246 570 262 500 300C400 350 280 396 180 420H120Z", MARMOR, 2.4, "#9b93ab") + "</g>" : "") + `<g clip-path="url(#sk7b)">` + strek("M260 240C320 214 380 160 440 150C520 150 600 190 700 196M300 380C420 372 560 340 700 330M430 90C480 110 540 130 620 150", "#ffffff", 2.4, 'opacity=".22"') + "</g>" + P(fjell, "none", 3.2) + P("M414 58C424 50 432 46 440 40C456 50 474 58 492 66C476 64 466 72 454 66C442 74 430 60 414 58Z", "#fff", 2.4);
  if (o.grotte) { const w = o.grottevann || sy; u += P("M186 356C214 352 232 356 250 346C268 330 276 292 300 268C326 246 372 244 396 262C412 272 428 270 448 272V280C424 282 410 286 398 296C384 318 352 330 326 330C300 336 280 352 262 362C238 374 206 372 180 370Z", "#1f2033", 3) + `<clipPath id="gr7b"><path d="M186 356C214 352 232 356 250 346C268 330 276 292 300 268C326 246 372 244 396 262C412 272 428 270 448 272V280C424 282 410 286 398 296C384 318 352 330 326 330C300 336 280 352 262 362C238 374 206 372 180 370Z"/></clipPath><g clip-path="url(#gr7b)">` + R(170, w, 300, 120, SJO, 0, 0) + "</g>" + P("M186 356C214 352 232 356 250 346C268 330 276 292 300 268C326 246 372 244 396 262C412 272 428 270 448 272V280C424 282 410 286 398 296C384 318 352 330 326 330C300 336 280 352 262 362C238 374 206 372 180 370Z", "none", 3); }
  if (o.gjett) u += P("M190 354C236 354 256 340 276 300C300 254 372 238 400 264L448 274", "none", 4, "#fff", 'stroke-dasharray="4 11"') + TX(330, 304, "?", { s: 44, f: "#fff" });
  u += P("M452 292V262A24 24 0 0 1 500 262V292Z", LAMPE, 3) + strek("M446 268L453 275L446 281", S, 5) + (o.navn === false ? "" : TX(476, 322, o.tunnel || "tunnelen", { s: 19, f: "#fff", halo: S }));
  if (o.maal !== false) u += pil(330, 276 + (o.grotte ? -70 : 0), 232, 276 + (o.grotte ? -70 : 0), "#fff", 2.6) + pil(330, 276 + (o.grotte ? -70 : 0), 446, 276 + (o.grotte ? -70 : 0), "#fff", 2.6) + TX(338, 266 + (o.grotte ? -72 : 0), "350 m", { s: 20, f: "#fff", halo: S }) + strek(`M500 ${sy}H640`, "#fff", 2.4, 'stroke-dasharray="7 7"') + pil(612, 284, 612, 264, "#fff", 2.6) + pil(612, 284, 612, 303, "#fff", 2.6) + strek("M500 263H640", "#fff", 2.4, 'stroke-dasharray="7 7"') + TX(630, 290, "26 m", { s: 20, f: "#fff", halo: S, a: "start" });
  return fig(700, H, u + TX(84, 352, "Skorvfjorden", { s: 21, f: "#fff", halo: "#1f5f88" }) + TX(560, 104, "Skorva", { s: 24, a: "start" }) + (o.x || "") + R(0, 0, 700, H, "none", 8, 2.6), o.alt || "Fjellet Skorva delt på tvers. Til venstre ligger fjorden. 350 meter inne i fjellet ligger tunnelen, 26 meter over havet, og fra veggen mot fjorden går det en sprekk innover", o.maks || 620);
};
/* ---------- Lengdesnittet: tunnelen fra Skorvdal til Nordbotn, drevet fra to sider ---------- */
const langs = (sor, nord, o = {}) => {
  const X = m => 40 + m / 3600 * 620, y = 176; let u = R(0, 0, 700, 236, "#dfeaf6", 8, 0) + P("M0 196H34C80 176 120 128 172 108C232 84 262 44 328 36C396 30 430 72 486 90C548 112 600 160 664 196H700V236H0Z", BERG, 3) + R(X(0), y, 620, 18, MORKB, 0, 0) + R(X(0), y, X(sor) - X(0), 18, LAMPE, 0, 0) + R(X(3600 - nord), y, X(3600) - X(3600 - nord), 18, LAMPE, 0, 0) + R(X(0), y, 620, 18, "none", 0, 2.4);
  u += strek(`M${X(1180)} ${y - 4}V120`, ROD, 3) + C(X(1180), y + 9, 6, ROD, 2) + TX(X(1180), 90, "sprekken\n1180 m", { s: 19, f: "#fff", halo: S }) + TX(60, 224, "Skorvdal", { s: 19, a: "start", f: "#fff" }) + TX(640, 224, "Nordbotn", { s: 19, a: "end", f: "#fff" });
  if (o.maal) u += TX(X(sor), y - 10, tall(sor) + " m", { s: 18, a: "start", f: "#fff", halo: S }) + TX(X(3600 - nord), y - 10, tall(nord) + " m", { s: 18, a: "start", f: "#fff", halo: S });
  return fig(700, 236, u + R(0, 0, 700, 236, "none", 8, 2.6), `Fjellet delt på langs. Tunnelen skal gå 3600 meter fra Skorvdal til Nordbotn. ${tall(sor)} meter er drevet fra Skorvdal og ${tall(nord)} meter fra Nordbotn. Sprekken er 1180 meter inne`, o.maks || 620);
};
/* ---------- Hjelmene på knaggrekka: hvem er hvem ---------- */
const hjelm = (x, y, f, n, u = "", s = 1) => G(x, y, s, P("M-46 14C-48 -26 -24 -46 0 -46C24 -46 48 -26 46 14Z", f, 3) + strek("M0 -46V6M-20 -42C-26 -26 -27 -10 -26 6M20 -42C26 -26 27 -10 26 6", "#00000040", 3) + P("M-56 14C-40 6 40 6 56 14C50 24 -50 24 -56 14Z", f, 3) + R(-13, -14, 26, 18, "#e8edf7", 5, 2.4) + C(0, -5, 6, LAMPE, 2) + TX(0, 50, n, { s: 21 }) + (u ? TX(0, 72, u, { s: 17, v: 500 }) : ""));
const FOLK7 = [["Iben", "7B", "#ffd23f"], ["Sivert", "7B", "#ffd23f"], ["Nadia", "7B", "#ffd23f"], ["Teodor", "7B", "#ffd23f"], ["Berit", "leder", "#ffffff"], ["Dawit", "skiftbas", "#ff7b2e"], ["Runa", "geolog", "#5cb37a"], ["Kamal", "elektriker", "#4f8fe0"], ["Jorunn", "biolog", "#a7d36b"], ["Hanne", "sykepleier", "#f07fa0"]];
const hjelmer = () => fig(680, 296, R(0, 0, 680, 296, "#e7dfd2", 10, 0) + [0, 1].map(r => R(14, 14 + r * 142, 652, 14, "#a8713f", 4, 2.4)).join("") + FOLK7.map(([n, u, f], i) => { const x = 78 + (i % 5) * 131, y = 74 + Math.floor(i / 5) * 142; return strek(`M${x} ${y - 46}V${y - 58}`, S, 5) + hjelm(x, y, f, n, u); }).join("") + R(0, 0, 680, 296, "none", 10, 2.6), "Ti hjelmer på en knaggrekke. Iben, Sivert, Nadia og Teodor går i 7B. Berit er leder på anlegget, Dawit skiftbas, Runa geolog, Kamal elektriker, Jorunn biolog og Hanne sykepleier", 600);
/* ---------- Diagram med målepunkter og linjer ----------  { x: [fra, til, steg], y: [fra, til, steg], xn, yn, serier: [{ p: [[x, y], …], f, navn, sted: [x, y], punkt: false, linje: false, glatt }], b, h, soner: [[x0, x1, farge, navn]], xt: x => tekst } */
const diagram = o => {
  const b = o.b || 440, h = o.h || 280, L = o.L || 58, T0 = 30, X1 = b - 16, Y1 = h - 46, [xa, xb, xs] = o.x, [ya, yb, ys] = o.y, X = v => L + (v - xa) / (xb - xa) * (X1 - L), Y = v => Y1 - (v - ya) / (yb - ya) * (Y1 - T0); let u = "";
  for (const [a, c, f, n] of o.soner || []) u += `<rect x="${rd(X(a))}" y="${T0}" width="${rd(X(c) - X(a))}" height="${Y1 - T0}" fill="${f}" opacity=".35"/>` + (n ? TX((X(a) + X(c)) / 2, T0 + 17, n, { s: 14 }) : "");
  for (let v = ya; v <= yb + 1e-9; v += ys) u += strek(`M${L} ${rd(Y(v))}H${X1}`, S, 1, 'opacity=".2"') + TX(L - 8, Y(v) + 5, tall(Math.round(v * 100) / 100), { s: 14.5, a: "end", v: 600 });
  for (let v = xa; v <= xb + 1e-9; v += xs) u += strek(`M${rd(X(v))} ${Y1}v6`, S, 1.8) + TX(X(v), Y1 + 22, o.xt ? o.xt(v) : tall(Math.round(v * 100) / 100), { s: 14.5, v: 600 });
  const glatt = p => p.map(([x, y], i) => { if (!i) return `M${rd(X(x))} ${rd(Y(y))}`; const q = p[i - 1], e = p[i - 2] || q, n = p[i + 1] || p[i]; return `C${rd(X(q[0] + (x - e[0]) / 6))} ${rd(Y(q[1] + (y - e[1]) / 6))} ${rd(X(x - (n[0] - q[0]) / 6))} ${rd(Y(y - (n[1] - q[1]) / 6))} ${rd(X(x))} ${rd(Y(y))}`; }).join("");
  for (const s of o.serier) { const f = s.f || "#2f6fe0"; if (s.linje !== false) u += strek(s.glatt === false ? "M" + s.p.map(([x, y]) => `${rd(X(x))} ${rd(Y(y))}`).join("L") : glatt(s.p), f, 3.4, s.stiplet ? 'stroke-dasharray="7 7"' : ""); if (s.punkt !== false) u += s.p.map(([x, y]) => C(X(x), Y(y), 5.5, f, 2)).join(""); if (s.navn) u += TX(X(s.sted[0]), Y(s.sted[1]), s.navn, { s: 15.5, f, halo: "#fff", a: s.a || "middle" }); }
  return fig(b, h, R(L, T0, X1 - L, Y1 - T0, "#fff", 0, 0) + u + strek(`M${L} ${T0 - 6}V${Y1}H${X1 + 4}`, S, 2.6) + TX(8, 17, o.yn, { s: 15, a: "start" }) + TX(X1, h - 4, o.xn, { s: 15, a: "end" }), o.alt, o.maks || b);
};
/* ---------- Figurene i kapittel 1 ---------- */
// Skjev og tilfeldig feil: samme klokkeslett målt mange ganger
const feiltyper = () => { const X = v => 60 + v * 56, rad = (y, navn, p, f) => TX(30, y - 58, navn, { s: 21, a: "start" }) + strek(`M40 ${y}H640`, S, 3) + seri(11, i => strek(`M${X(i)} ${y - 6}v12`, S, 2)) + strek(`M${X(5)} ${y - 44}V${y + 16}`, "#2f9e5b", 4, 'stroke-dasharray="8 6"') + p.map(([x, k]) => C(X(x), y - 14 - (k || 0) * 19, 8.5, f, 2.2)).join("");
  return fig(680, 268, R(0, 0, 680, 268, "#f7f8fd", 10, 0) + rad(94, "Tilfeldige feil spriker til alle kanter", [[2.7], [3.8], [4.6], [5.4], [6.1], [6.9], [4.1, 1], [5.8, 1], [7.6]], "#5aa7ee") + rad(208, "En skjev feil drar alle samme vei", [[7.2], [7.6], [8], [8.4], [7.5, 1], [8.1, 1], [7.9, 2], [8.6, 1], [7.8, -.02]].slice(0, 8), "#ff9d57") + TX(X(5) + 10, 250, "det riktige", { s: 19, a: "start", f: "#1d7a41" }) + R(0, 0, 680, 268, "none", 10, 2.4), "To tallinjer med målinger. På den øverste ligger målingene spredt på begge sider av det riktige. På den nederste ligger de tett sammen, men alle er for langt til høyre", 600); };
// To mulige årsakskjeder: felles årsak
const felles = () => { const boks = (x, y, t, f, b = 176) => R(x - b / 2, y - 34, b, 68, f, 12, 2.8) + TX(x, y - (t.includes("\n") ? 6 : -7), t, { s: 21 }); return fig(620, 226, boks(310, 44, "Stor brann", "#ffb27a", 190) + boks(116, 176, "Mange\nbrannbiler", "#bfe0f7") + boks(504, 176, "Store skader", "#ffd9df", 190) + pil(258, 82, 160, 138, S, 4) + pil(362, 82, 460, 138, S, 4) + strek("M214 176H398", "#8a90a3", 4, 'stroke-dasharray="10 9"') + TX(306, 164, "følges ad", { s: 20, f: "#5a6170" }) + G(306, 196, 1, strek("M-11 -11L11 11M11 -11L-11 11", ROD, 5)), "En stor brann er årsak både til mange brannbiler og til store skader. Brannbilene og skadene følges ad, men det ene er ikke årsak til det andre", 520); };
// Samme tall, to akser
const tosoyler = () => { const dia = (x, fra, til, st, navn) => { const Y = v => 214 - (v - fra) / (til - fra) * 160; let u = R(x, 46, 230, 168, "#fff", 0, 0); for (let v = fra; v <= til; v += st) u += strek(`M${x} ${rd(Y(v))}H${x + 230}`, S, 1, 'opacity=".25"') + TX(x - 8, Y(v) + 6, v, { s: 17, a: "end", v: 600 }); return u + [["Mai", 36, "#8fa0c8"], ["Juni", 38, UT]].map(([n, v, f], i) => R(x + 34 + i * 98, Y(v), 62, 214 - Y(v), f, 0, 2.4) + TX(x + 65 + i * 98, 236, n, { s: 19 })).join("") + strek(`M${x} 40V214H${x + 236}`, S, 2.8) + TX(x + 115, 26, navn, { s: 20 }); };
  return fig(640, 246, dia(52, 35, 39, 1, "Graf 1") + dia(388, 0, 40, 10, "Graf 2"), "To søylediagrammer med de samme tallene: 36 meter i mai og 38 meter i juni. I det første begynner aksen på 35, og juni ser ut som tre ganger så mye. I det andre begynner aksen på 0, og søylene er nesten like høye", 560); };
// Broad Street 1854, forenklet: pumpa i midten og dødsfallene rundt
const kolerakart = () => { let k = 7, u = R(0, 0, 640, 400, "#f3ead6", 8, 0); const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647;
  const gater = [[0, 74, 640, 30, "Oxford"], [0, 196, 640, 30, "Broad Street"], [0, 322, 640, 26, "Brewer"], [120, 0, 28, 400], [306, 0, 26, 400], [498, 0, 28, 400]]; u += gater.map(([x, y, b, h]) => R(x, y, b, h, "#fffaf0", 0, 0)).join("");
  const plass = []; for (let i = 0; i < 3000 && plass.length < 104; i++) { const x = 20 + rnd() * 600, y = 20 + rnd() * 360, a = Math.hypot((x - 330) / 1.25, y - 206); if (rnd() > Math.exp(-(a * a) / 9800)) continue; if (gater.some(([gx, gy, b, h]) => x > gx - 7 && x < gx + b + 7 && y > gy - 7 && y < gy + h + 7)) continue; if (plass.some(p => Math.hypot(p[0] - x, p[1] - y) < 12) || (x > 388 && x < 482 && y > 236 && y < 306) || Math.hypot(x - 344, y - 211) < 26) continue; plass.push([x, y]); }
  u += plass.map(([x, y]) => R(x - 5, y - 4, 10, 8, "#2b2d42", 1, 0)).join("") + R(392, 240, 86, 62, "#cfe3b8", 4, 2.4) + TX(435, 278, "bryggeri", { s: 18 });
  const pumpe = (x, y, r) => C(x, y, 13, r ? ROD : "#4f8fe0", 3) + strek(`M${x} ${y - 13}v-9h9`, S, 3.4); u += pumpe(334, 211, true) + pumpe(40, 88) + pumpe(588, 334) + pumpe(134, 374);
  return fig(640, 400, u + TX(214, 218, "Broad Street", { s: 20 }) + TX(372, 190, "", {}) + G(14, 366, 1, "") + R(0, 0, 640, 400, "none", 8, 2.6), "Et forenklet kart over gatene rundt Broad Street i London i 1854. Hver mørk firkant er et dødsfall. De ligger tett rundt pumpa i Broad Street og blir færre lenger unna. Ved bryggeriet like ved er det ingen", 560); };
// Modellforsøket: rett papir og papir i bue
const buebro = () => { const bok = (x, y) => R(x, y, 84, 20, "#4f8fe0", 3, 2.4) + R(x, y + 20, 84, 22, "#e8a23d", 3, 2.4) + R(x, y + 42, 84, 24, "#7fae5a", 3, 2.4), mynt = (x, y) => E(x, y, 15, 6, "#e6c15a", 2.2);
  const en = (x, bue) => bok(x, 118) + bok(x + 214, 118) + (bue ? P(`M${x + 62} 116C${x + 96} 58 ${x + 202} 58 ${x + 236} 116L${x + 228} 118C${x + 196} 70 ${x + 102} 70 ${x + 70} 118Z`, "#fff", 2.6) + strek(`M${x + 62} 116h-18M${x + 236} 116h18`, S, 2.6) + mynt(x + 149, 66) + mynt(x + 149, 59) + mynt(x + 149, 52) : strek(`M${x + 40} 116C${x + 96} 116 ${x + 120} 138 ${x + 149} 140C${x + 178} 138 ${x + 202} 116 ${x + 258} 116`, S, 7) + strek(`M${x + 40} 116C${x + 96} 116 ${x + 120} 138 ${x + 149} 140C${x + 178} 138 ${x + 202} 116 ${x + 258} 116`, "#fff", 3) + mynt(x + 149, 132)) + TX(x + 149, 214, bue ? "bue" : "flatt", { s: 21 });
  return fig(640, 226, en(8, false) + en(328, true), "To papirbruer mellom bøker. Den flate henger ned under én mynt. Den som er bøyd til en bue, bærer flere", 560); };
/* ---------- Forsiden: inne i tunnelen ---------- */
const forside = () => {
  let k = 11; const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647;
  const flate = (x, y, b, h, n, l) => seri(n, () => { const X = x + rnd() * b, Y = y + rnd() * h, r = 16 + rnd() * 44; return P(`M${rd(X)} ${rd(Y)}l${rd(r)} ${rd(-r * .5 + rnd() * 14)}l${rd(r * .7)} ${rd(r * .5)}l${rd(-r * .5)} ${rd(r * .6)}l${rd(-r * .9)} ${rd(-r * .1)}Z`, l ? "#8a8fae" : "#3b3e58", 0, S, `opacity="${rd(.16 + rnd() * .26)}"`); });
  const baand = d => strek(d, S, 38) + strek(d, "#fff", 31) + strek(d, ROD, 31, 'stroke-dasharray="40 40" style="stroke-linecap:butt"');
  const elev = (x, y, s, jakke, hj, ansikt, haar, snu) => G(x, y, s, P("M-34 118C-38 60 -34 26 0 24C34 26 38 60 34 118Z", jakke, 3) + strek("M-34 74H34", "#ffe27a", 9) + strek("M-34 74H34", S, 1.4) + C(0, 0, 25, ansikt, 3) + (haar ? P("M-26 0C-32 26 -28 40 -20 44C-18 28 -20 12 -20 0ZM26 0C32 26 28 40 20 44C18 28 20 12 20 0Z", haar, 2.6) : "") + P("M-30 -4C-30 -32 -14 -42 0 -42C14 -42 30 -32 30 -4Z", hj, 3) + P("M-36 -4C-24 -10 24 -10 36 -4C32 2 -32 2 -36 -4Z", hj, 2.6) + C(snu * 16, -16, 6, "#fff8d8", 2.4) + `<path d="M${snu * 20} -20L${snu * 210} -84L${snu * 214} 16Z" fill="#fff3b8" opacity=".2"/>`);
  const sprekk = "M640 214L664 296L646 372L678 452L658 540L690 620L668 706L694 790L716 794L712 700L730 616L706 536L720 448L694 366L706 292L676 206Z";
  return fig(1000, 1060, `<defs><radialGradient id="f7l" cx=".28" cy=".52" r=".62"><stop offset="0" stop-color="#ffdf9a"/><stop offset=".34" stop-color="#d99a56"/><stop offset=".72" stop-color="#5a5470"/><stop offset="1" stop-color="#26273c"/></radialGradient><clipPath id="f7k"><rect width="1000" height="1060" rx="14"/></clipPath></defs><g clip-path="url(#f7k)">` + R(0, 0, 1000, 1060, "url(#f7l)", 0, 0)
    // tunnelen innover til venstre
    + P("M-20 830V420C-20 250 90 150 230 150C370 150 470 260 470 420V830Z", "#e9b870", 0, S, 'opacity=".45"') + P("M60 800V460C60 340 130 262 226 262C322 262 392 340 392 460V800Z", "#fbd78c", 0, S, 'opacity=".55"') + P("M136 772V506C136 430 174 382 226 382C278 382 316 430 316 506V772Z", "#fff1c4", 0, S, 'opacity=".9"')
    + strek("M-20 830V420C-20 250 90 150 230 150C370 150 470 260 470 420V830", "#3a2f45", 7) + strek("M60 800V460C60 340 130 262 226 262C322 262 392 340 392 460V800", "#7a5a50", 5) + strek("M136 772V506C136 430 174 382 226 382C278 382 316 430 316 506V772", "#a87f55", 4)
    + [[230, 176, 1], [226, 284, .7], [226, 398, .45]].map(([x, y, s]) => G(x, y, s, R(-46, -9, 92, 18, "#fffbe6", 9, 4))).join("")
    + P("M-20 1080V836L136 772H316L520 850L1020 940V1080Z", "#4a4358", 0) + strek("M-20 836L136 772H316L520 850L1020 940", "#2d2840", 6) + strek("M200 776C170 860 120 960 60 1070M256 776C270 860 292 960 326 1070", "#2d2840", 26, 'opacity=".5"')
    // veggen til høyre
    + P("M470 840V-20H1020V960L520 856Z", "#50526b", 0, S, 'opacity=".55"') + flate(480, 10, 500, 800, 46, false) + flate(480, 10, 500, 800, 30, true) + P("M470 -20C500 120 560 90 640 214M720 -20L676 206", "none", 0)
    + P(sprekk, "#0e0f1a", 0) + strek("M640 214L664 296L646 372L678 452L658 540L690 620L668 706L694 790", "#b8bdd8", 7) + strek("M676 206L706 292L694 366L720 448L706 536L730 616L712 700L716 794", "#1a1b2c", 8) + strek("M664 296L612 268M646 372L590 392M678 452L618 470M720 448L784 424M730 616L800 640M706 292L760 260", "#22233a", 6)
    + C(640, 236, 13, "#d3d7e6", 4) + baand("M640 240C560 268 540 210 458 236C396 256 372 300 300 282C262 272 240 250 210 262")
    + [[612, 350, 190], [634, 452, 250], [648, 566, 210], [660, 676, 170]].map(([x, y, l]) => strek(`M${x} ${y}C${x - l * .35} ${y - 24} ${x - l * .6} ${y + 20} ${x - l * .86} ${y - 6}C${x - l * 1.06} ${y - 24} ${x - l} ${y - 56} ${x - l * .88} ${y - 46}`, "#ffffff", 8, 'opacity=".62"')).join("")
    + elev(120, 900, 1.12, "#e85a3a", "#ffd23f", "#8a5a3c", "", 1) + elev(270, 880, 1.06, "#3f86d9", "#ffd23f", "#f3c9a4", "#c8742f", 1) + elev(420, 896, 1.12, "#4aa36a", "#ffd23f", "#c98d63", "#2b2233", 1) + elev(560, 912, 1.16, "#8a5bc2", "#ffd23f", "#f0c6a0", "", 1) + elev(880, 850, 1.5, "#ff7b2e", "#5cb37a", "#e9b88e", "#6b4430", -1)
    + strek("M836 900C800 880 776 846 764 800", S, 20) + strek("M836 900C800 880 776 846 764 800", "#ff7b2e", 13) + R(738, 742, 44, 62, "#2b2d42", 8, 4) + R(745, 750, 30, 24, "#8be3a8", 3, 2.4) + strek("M750 742C744 716 752 694 730 676", S, 5)
    + "</g>" + R(2, 2, 996, 1056, "none", 14, 5), "Fire elever med hjelm og hodelykt og en geolog med et måleapparat står inne i en tunnel. I fjellveggen er det en høy, smal og mørk sprekk, og et rødt og hvitt sperrebånd blåser rett ut fra den", 1000);
};
const flytkort = (l, o = {}) => { const n = l.length, b = o.b || 640 / n - 16, h = o.h || 92, H = h + 8; return fig(n * (b + 24) - 24, H, l.map(([t, f], i) => R(i * (b + 24), 4, b, h, f, 12, 2.6) + TX(i * (b + 24) + b / 2, 4 + h / 2 + 7 - (t.split("\n").length - 1) * 12, t, { s: o.s || 20 }) + (i ? pil(i * (b + 24) - 22, 4 + h / 2, i * (b + 24) - 3, 4 + h / 2, S, 3.4) : "")).join(""), o.alt || l.map(x => x[0].replace(/\n/g, " ")).join(", så "), o.maks || 600); };
const ORD = {
  "argument": "en påstand med belegg og en grunn som binder dem sammen",
  "art": "en gruppe levende vesener som kan få unger sammen, og ungene kan også få unger",
  "atom": "den minste biten av et grunnstoff",
  "bakterie": "levende vesen med bare én celle, uten cellekjerne",
  "behov": "det noen trenger å få til, uansett hvordan det blir løst",
  "belegg": "det som støtter en påstand, for eksempel målinger",
  "biologisk mangfold": "alle arter, forskjellene innenfor artene og alle leveområdene",
  "bæreevne": "hvor mange av en art et område har plass og mat til",
  "den beboelige sonen": "området rundt en stjerne der vann kan være flytende",
  "diabetes type 1": "sykdom der kroppen ikke lager insulin selv",
  "diffusjon": "at partikler sprer seg og blander seg av seg selv",
  "dilemma": "et valg der du må gi opp noe viktig uansett hva du velger",
  "dyphavsgrop": "dyp renne i havbunnen der en plate synker ned under en annen",
  "eggstokkene": "organene som modner egg og lager østrogen",
  "elektromagnet": "en magnet som bare virker når det går strøm i spolen",
  "ereksjon": "at penis blir stiv fordi den fylles med blod",
  "erosjon": "at stein, sand og jord blir slitt løs og fraktet bort",
  "fagfellevurdering": "at andre forskere leter etter feil før et resultat blir publisert",
  "faremerke": "rødt og hvitt skilt med et bilde som viser hva slags fare et stoff har",
  "faresetning": "setning på en etikett som sier hva som kan skje",
  "faseovergang": "når et stoff går fra fast til flytende, fra flytende til gass eller motsatt vei",
  "feilkilde": "noe som kan gjøre en måling eller en konklusjon gal",
  "fjord": "dal som en isbre har gravd ut, og som havet har fylt",
  "fjære": "når havet står på det laveste. Også stranda som blir tørr",
  "flo": "når havet står på det høyeste",
  "forbruker": "levende vesen som må spise andre for å få energi",
  "fordampe": "gå fra væske til gass",
  "forvitring": "at stein går i stykker eller løses opp der den ligger",
  "fremmed art": "art som mennesker har flyttet til et sted der den ikke hører hjemme",
  "frostsprengning": "at vann fryser i en sprekk, utvider seg og sprenger steinen",
  "fysisk endring": "stoffet er det samme, men form, fase eller størrelse endrer seg",
  "generator": "maskin som gjør bevegelse om til strøm",
  "geologisk kretsløp": "at bergarter blir til, brytes ned og blir til på nytt",
  "gneis": "stripete, omdannet bergart, ofte laget av granitt",
  "grenseverdi": "tallet som avgjør når et automatisk system skal gjøre noe",
  "grotte": "naturlig hulrom i fjell, ofte laget av vann i kalkstein eller marmor",
  "hormon": "stoff som går med blodet og gir beskjed til andre deler av kroppen",
  "hypofysen": "liten kjertel i hjernen som styrer andre kjertler",
  "hypotese": "en gjetning med en grunn, som kan prøves",
  "induksjon": "at det blir strøm i en spole når en magnet beveger seg ved den",
  "inndamping": "å la vannet fordampe så det som var løst, blir igjen",
  "insulin": "hormon som får cellene til å ta imot sukker fra blodet",
  "jordskjelv": "rystelser når berg har hengt fast og plutselig løsner",
  "kalk": "stoffet kalsiumkarbonat, som finnes i marmor, skjell og eggeskall",
  "kjemisk reaksjon": "når stoffer blir til nye stoffer",
  "kokepunkt": "temperaturen der et stoff koker",
  "kommutator": "del i en motor som snur strømmen for hver halve runde",
  "kompromiss": "en løsning der du gir litt på ett punkt for å få noe på et annet",
  "kondensere": "gå fra gass til væske",
  "konsultasjon": "at samene skal bli spurt før det tas avgjørelser som angår dem",
  "kontroll": "den delen av et forsøk der du ikke endrer noe, så du har noe å sammenligne med",
  "krav": "noe et produkt må klare, skrevet så det kan testes",
  "krystall": "fast stoff der partiklene ligger i et mønster som gjentar seg",
  "kvikkleire": "leire fra havet som har mistet saltet og kan begynne å renne",
  "kvote": "hvor mye det er lov til å fange av en art",
  "landheving": "at landet stiger etter at isen fra istida smeltet",
  "lav": "sopp og alge som lever sammen og ser ut som én plante",
  "leddyr": "virvelløse dyr med skall utenpå og bein med ledd",
  "logger": "apparat som måler og lagrer tall av seg selv",
  "lungeblærer": "ørsmå blærer i lungene der oksygen går over i blodet",
  "lyskurve": "graf som viser hvor sterkt en stjerne lyser over tid",
  "løkke": "linjer i et program som blir gjentatt",
  "magmatisk bergart": "bergart som er størknet magma, for eksempel granitt",
  "magnetfelt": "området rundt en magnet eller en strøm der magnetiske krefter virker",
  "marin grense": "det høyeste havet har stått etter istida",
  "marmor": "bergart som var kalkstein før trykk og varme omdannet den",
  "mellomgulvet": "flat muskel under lungene som gjør at du puster",
  "mens": "blod fra livmoren, omtrent én gang i måneden",
  "metamorf bergart": "bergart som er omdannet av trykk og varme uten å smelte",
  "midthavsrygg": "fjellkjede på havbunnen der to plater glir fra hverandre",
  "miljøgift": "farlig stoff som brytes sakte ned og hoper seg opp i dyr",
  "modell": "forenklet bilde av virkeligheten som hjelper oss å forklare og forutsi",
  "mørketid": "tida om vinteren da sola ikke kommer opp",
  "månedøgn": "tida fra månen står i sør til den står i sør igjen, omtrent 24 timer og 50 minutter",
  "nedbryter": "sopp, bakterie eller smådyr som lever av dødt stoff",
  "nikotin": "stoff i tobakk, snus og mange e-sigaretter som gjør hjernen avhengig",
  "nippflo": "når forskjellen på flo og fjære er liten, ved halvmåne",
  "nisje": "rollen en art har: hva den spiser, når den er ute og hvor den holder til",
  "nymåne": "når den lyse siden av månen vender bort fra oss",
  "nyrene": "to organer som renser blodet og lager urin",
  "næringsnett": "tegning som viser hvem som spiser hvem i naturen",
  "nøkkelart": "art som mange andre er avhengige av",
  "observasjon": "noe du ser, hører eller måler",
  "organ": "del av kroppen med en bestemt oppgave, for eksempel hjertet",
  "organsystem": "flere organer som løser en oppgave sammen",
  "parasitt": "art som lever på en annen og skader den",
  "partikkelmodellen": "tanken om at alt er bygd av små partikler som alltid beveger seg",
  "plate": "stor bit av jordskorpa som flytter seg sakte",
  "platetektonikk": "læren om at jordskorpa er delt i plater som flytter seg",
  "polarsirkelen": "linja der sola er oppe hele døgnet minst én dag om sommeren",
  "produsent": "levende vesen som lager maten sin selv, for eksempel en plante",
  "prototype": "et første utkast som er laget for å bli prøvd",
  "puberteten": "årene da kroppen blir voksen",
  "rødlista": "oversikt over arter som kan dø ut i Norge",
  "sammenheng": "at to ting følges ad. Det betyr ikke alltid at den ene er årsaken",
  "samtykke": "et ekte ja som er frivillig, tydelig og kan trekkes tilbake",
  "sedimentær bergart": "bergart av lag som er presset sammen, for eksempel sandstein",
  "seksualitet": "hvem vi blir tiltrukket av, nærhet, og hvem vi er",
  "sensor": "del som måler noe, for eksempel lys, gass eller varme",
  "signalord": "«Fare» eller «Advarsel» på en etikett",
  "sikkerhetssetning": "setning på en etikett som sier hva du skal gjøre",
  "sikring": "del som slår av strømmen når den blir for sterk",
  "silikose": "lungesykdom man kan få av fint steinstøv",
  "slektstre": "tegning med greiner som viser hvem som er i slekt",
  "slutning": "noe du tror ut fra det du har observert",
  "smeltepunkt": "temperaturen der et stoff smelter",
  "spole": "ledning som er viklet rundt og rundt",
  "spretthale": "lite, vingeløst leddyr som lever i jord og kan hoppe",
  "springflo": "når forskjellen på flo og fjære er stor, ved nymåne og fullmåne",
  "symbiose": "at to arter lever tett sammen og begge har nytte av det",
  "sædceller": "cellene som kan befrukte et egg",
  "særtrekk": "noe som gjør en art spesiell og hjelper den",
  "taushetsplikt": "plikt til ikke å fortelle videre det du får vite",
  "temperatur": "mål på hvor fort partiklene beveger seg",
  "termostat": "del som måler temperaturen og slår varme eller kulde av og på",
  "testiklene": "organene som lager sædceller og testosteron",
  "testosteron": "kjønnshormon som testiklene lager mest av",
  "tidevann": "at havet stiger og synker, omtrent to ganger i døgnet",
  "tilbakemelding": "at det et system gjør, virker tilbake på det som blir målt",
  "tiltak": "noe man gjør for å løse et problem",
  "tradisjonell kunnskap": "det folk har lært av å leve i et område og gitt videre i generasjoner",
  "transformator": "to spoler som gjør spenningen høyere eller lavere",
  "trykk": "hvor hardt noe presser mot en flate",
  "tsunami": "bølge som blir til når havbunnen flytter seg brått",
  "U-dal": "bred dal med bratte sider, gravd av en isbre",
  "universell utforming": "å lage noe slik at alle kan bruke det",
  "variabel": "noe som kan endre seg i et forsøk eller i et program",
  "virus": "bitte små smittestoffer som bare kan formere seg inne i celler",
  "virvelløst dyr": "dyr uten ryggrad",
  "østrogen": "kjønnshormon som eggstokkene lager mest av",
  "årsak": "det som gjør at noe skjer"
};
const V = { S, ROD, UT, INN, BERG, LYSB, MORKB, LAMPE, MARMOR, SJO, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, kast, TV, DAGER, kl, datonavn, snur, doegn, vindpunkt, sprekkside, tavla, LOGG, snitt, langs, hjelm, flytkort, diagram };

bok("natur-7", {
  navn: "Naturfag 7", under: "Fjellet som puster", fag: ["natur"], trinn: 7, sett: ["natur-7"], tegn: ["fysikk", "stoff", "natur", "dyr", "celle", "jord", "rom", "bolger", "kropp"], v: V, forside,
  om: "Inne i fjellet Skorva bygger de en tunnel. 1180 meter fra dagslyset kommer det fram en sprekk, og foran den henger et rødt og hvitt sperrebånd. I seks timer blåser det rett ut. Så faller det ned, snur og blir sugd inn i fjellet. I seks timer til. Og så snur det igjen.\n\nKlasse 7B får følge arbeidet hele høsten. På tavla i brakka står det fem forklaringer. De skal strykes én for én, til bare den riktige er igjen.\n\nUnderveis lærer du å planlegge egne undersøkelser og lage argumenter som holder. Du finner ut hva partiklene gjør, når det blir et nytt stoff, og hvordan en motor virker. Du følger jordplatene og månen, livet over bakken og hvordan kroppen og puberteten virker. Boka har 26 forsøk og undersøkelser, oppgaver på fem nivåer, fasit og ordliste.\n\nNår du er ferdig, er du klar for naturfag på ungdomsskolen. Og du vet hvorfor fjellet puster.",
  bruk: "Hver del starter med en forklaring. Les den rolig, og se nøye på tegningene og eksemplene. Løs så oppgavene. Begynn med de letteste, og gå videre når det sitter.\n\nSvarene står i fasiten bakerst. Prøv alltid selv før du ser etter. Skjønner du ikke hvorfor svaret er riktig, går du tilbake til forklaringen.\n\nBygda Skorvdal, fjellet Skorva og menneskene der er funnet på. Alt om naturen, stoffene, kroppen og de virkelige forskerne er sant, og tall som endrer seg, har årstall. Også det som skjer ved sprekken, følger naturlovene. Du kan altså løse gåten selv, hvis du følger med.\n\nForsøkene kan du gjøre med ting dere har hjemme eller på skolen. Når det står at en voksen skal være med, er det en grunn til det. En tunnel som blir bygd, ei gruve eller ei grotte skal du aldri gå inn i uten lov og følge av noen som kan stedet.\n\nPå skuff.no/skolen finner du mange flere oppgaver til hver del, og modeller du kan stille på.",
  ord: ORD
}, () => [

/* ==================== 1 FORSKE ==================== */
{ navn: "Sprekken på 1180", f: tresprekker(),
  laer: ["gjøre noe du lurer på, om til et spørsmål som kan måles", "planlegge en undersøkelse med variabler, kontroll og flere målinger", "skille mellom en sammenheng og en årsak, og bygge et argument som holder", "bruke modeller, og si hva de viser og ikke viser", "forklare hvordan kunnskap blir prøvd, rettet på og byttet ut"],
  inn: [
    `Det går bare én vei til Skorvdal. Hver vinter går det snøskred over den, og da er bygda stengt inne, av og til i flere dager. Derfor bygges det en tunnel tvers gjennom fjellet Skorva. Den skal bli 3600 meter lang, og det arbeides fra begge sider.

Torsdag 27. august 2026 kom de til noe rart. 1180 meter inne, i veggen på venstre side, åpnet det seg en sprekk. Den var like høy som en seksåring og så smal at du så vidt får inn ei hånd. Dawit, som er skiftbas, festet et rødt og hvitt sperrebånd foran den, så ingen skulle gå for nær.

Båndet sto rett ut i lufta. Det blåste *fra fjellet*.

Etter matpausen hang båndet slapt. En time senere lå det inne i sprekken, som om noen dro i det. «Fjellet puster,» sa Dawit. Så ringte han geologen.

### Hvem er hvem

Skorvdal skole ligger to kilometer unna, og klasse 7B har fått lov til å følge arbeidet hele høsten. Iben, Sivert, Nadia og Teodor har ansvaret for loggen ved sprekken.`,
    { f: hjelmer(), stor: true },
    `I brakka utenfor tunnelen henger ei tavle. Der har Runa, geologen, skrevet opp de forklaringene folk har kommet med. Hun vet ikke svaret selv.`,
    { f: tavla(0), t: "Fem forklaringer. Bare den som ikke kan strykes, får stå igjen." }
  ],
  del: [
  { navn: "Et spørsmål som kan måles", ferd: ["nf7-undersokelse"], antall: 1, inn: [
    `Torsdag 10. september får 7B komme inn. De har hatt kurs, og alle har hjelm, vernebriller, hørselvern og vest med refleks. Berit Moe, som leder anlegget, går først. «Ingen går foran meg, og ingen rører veggen,» sier hun.

Ved sprekken står båndet rett ut. Iben kjenner lufta mot ansiktet. Den er kald og rå, og den lukter svakt av noe hun kjenner igjen, men ikke kommer på. Klokka 13.20 synker båndet sakte ned. Så legger det seg inn mot fjellet.

På bussen hjem skriver de opp alt de lurer på. Lista blir lang. Men et spørsmål er ikke til hjelp før det kan besvares med noe du kan **måle eller telle**.`,
    { tab: [["Vagt spørsmål", "Kan måles"], ["Hvorfor puster fjellet?", "Hvor lang tid går det fra lufta snur, til den snur igjen?"], ["Blåser det mye?", "Hvor mange meter i sekundet går lufta i sprekken?"], ["Er det viftene?", "Snur lufta også når viftene står stille?"]] },
    `De vage spørsmålene er ikke dumme. Det er de som får oss i gang. Men de må deles opp i små spørsmål som et måleinstrument kan svare på.

### Endre, måle, holde likt

Når spørsmålet er klart, bestemmer du tre ting: hva du **endrer**, hva du **måler**, og hva du **holder likt**. Alt slikt som kan forandre seg, kalles **variabler**. Endrer du to variabler på en gang, vet du ikke hvilken av dem som virket.

Slik planlegger de å teste forklaring A på tavla:`,
    { f: flytkort([["ENDRE\nviftene på\neller av", "#ffd9a8"], ["MÅLE\nhvilken vei\nbåndet peker", "#c8e2fa"], ["HOLDE LIKT\nsamme bånd,\nsamme kamera", "#d5ecc6"]], { h: 104, b: 196, alt: "Planen: endre om viftene er på eller av, måle hvilken vei båndet peker, og holde bånd og kamera likt" }) },
    `Skorva går ikke an å flytte til et laboratorium. Her må de *observere*, altså se nøye på det som skjer av seg selv. Men de er heldige: Hver søndag er anlegget stengt, og da står viftene. Søndagen blir en **kontroll**. Alt er som ellers, bortsett fra den ene tingen de vil teste.

En kontroll trengs nesten alltid når du lurer på om noe *virker*. Vil du vite om gjødsel får tomater til å vokse, må du ha en like stor plante uten gjødsel ved siden av. Ellers vet du ikke hva som ville skjedd uansett.

### To slags feil

Mål det samme fem ganger, og du får sjelden fem like tall. **Tilfeldige feil** gjør noen tall for høye og andre for lave. Mot dem hjelper det å måle mange ganger og regne ut **gjennomsnittet**.

En **skjev feil** drar alle tallene samme vei. Er klokka på kameraet stilt åtte minutter feil, blir alle tidene åtte minutter gale, uansett hvor mange bilder du tar. Da må du finne feilen og rette den. Sjekk måleinstrumentet mot noe du vet er riktig.`,
    { f: feiltyper(), stor: true },
    { eks: "Runa holder en vindmåler foran sprekken fem ganger. Den viser 1,9 – 2,3 – 2,0 – 2,2 og 2,1 meter i sekundet. Hva kan de skrive i loggen?", los: ["**Summen:** 1,9 + 2,3 + 2,0 + 2,2 + 2,1 = 10,5", "**Gjennomsnittet:** 10,5 : 5 = 2,1 meter i sekundet.", "**Spredningen:** Laveste tall er 1,9 og høyeste 2,3. Tallene spriker lite, så målingen er ganske sikker.", "**I loggen:** «10. september kl. 11: omtrent 2,1 m/s ut av fjellet, fem målinger.» De skriver *når* og *hvor mange*, så andre kan sjekke."] },
    `### Fra tall til svar

Tall er lettest å forstå når du ser dem. Bruk **søyler** når du sammenligner ulike ting. Bruk **linje** når noe forandrer seg over tid.

Til slutt trekker du en **konklusjon**. Den skal ikke si mer enn målingene viser. «Lufta gikk ut av sprekken fra vi kom og til klokka 13.20» er riktig. «Fjellet puster ut hver formiddag» er for mye etter bare én dag.`,
    { tenk: "En klasse vil vite om hunder liker kylling best. De setter fram ei skål med kylling og ei skål med tørrfôr. Alle hundene går til kyllingen først. Skåla med kylling sto alltid til venstre, nærmest hundene. Hva kan de konkludere med?", svar: "Ikke så mye ennå. To ting var ulike på en gang: maten og plassen. De må bytte plass på skålene og prøve igjen, med like mye mat i hver." },
    { gjor: "**Du trenger:** fire like kluter eller sokker, vann, snor, klesklyper, klokke og gjerne kjøkkenvekt.\n\n**Spørsmål:** Hva får en våt klut til å tørke fortest: vind, varme eller at den er brettet ut?\n\n1. Velg *én* ting du vil teste. Skriv en hypotese.\n2. Gjør alle klutene like våte. Vei dem.\n3. Heng to kluter som vanlig (kontroll) og to med den ene forskjellen, for eksempel foran en vifte.\n4. Vei eller kjenn på dem hvert tjuende minutt til de er tørre.\n5. Hva var ulikt? Hva holdt du likt? Hva kan ha gitt feil?\n\n**Husk:** Heng aldri noe over en panelovn. Det kan ta fyr.", navn: "Undersøkelse: det som tørker klær" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr det å *endre*, *måle* og *holde likt* i en undersøkelse? Skriv ett eksempel på hver fra undersøkelsen med klutene.", linjer: 3, svar: "Endre: det du vil teste, for eksempel vind eller ikke vind. Måle: hvor lang tid det tar før kluten er tørr, eller hvor mye den veier. Holde likt: alt det andre, for eksempel størrelse, vannmengde og temperatur." },
    { grad: 2, sp: "Gjør spørsmålene om til noe som kan måles.\n\na) Er det mye trafikk utenfor skolen?\n\nb) Er den nye ballen bedre?", linjer: 3, svar: "For eksempel: a) Hvor mange biler kjører forbi porten mellom klokka 8 og 8.30? b) Hvor høyt spretter hver ball når den slippes fra 2 meter?" },
    { grad: 3, sp: "Sivert måler fem ganger hvor langt det er fra sprekken til nærmeste nødtelefon: 201, 200, 199, 200 og 200 meter. Etterpå viser det seg at han hele tida sto 4 meter for nær telefonen.\n\na) Hva er gjennomsnittet?\n\nb) Er feilen med de 4 meterne tilfeldig eller skjev?\n\nc) Hva er den riktige avstanden?", linjer: 3, svar: "a) 1000 : 5 = 200 m. b) Skjev: Alle målingene er 4 m for korte. c) 204 m" },
    { grad: 4, sp: "En fabrikk skriver: «Barn som drakk vår juice i ti dager, ble mindre forkjølet!» Hva mangler i undersøkelsen? Skriv tre ting du ville spurt om.", linjer: 4, svar: "For eksempel: Var det en kontrollgruppe som ikke fikk juicen? Hvor mange barn var med? Hvordan ble de valgt ut? Hvordan målte de forkjølelse? Forkjølelse går ofte over på rundt ti dager uansett." },
    { grad: 5, sp: "Planlegg en undersøkelse som kan vise om bakrus fra sprengningen, ikke viftene, får lufta til å snu. Hva må dere endre eller sammenligne, hva måler dere, hva er kontrollen, og hva ville gjort at dere strøk forklaringen?", linjer: 6, svar: "Sammenlign dager med sprengning og dager uten. Mål når båndet snur, hele døgnet, med samme kamera. Kontrollen er dagene uten sprengning. Snur lufta like ofte på dager uten sprengning, eller snur den lenge før og etter salvene, kan forklaringen strykes." }
  ] },

  { navn: "Viftene får skylda", ferd: ["nf7-argument"], antall: 1, inn: [
    `Avisa på stedet er alt på saken.`,
    { f: F.kilde("Nå er det klart hva som blåser i Skorvatunnelen. Samme dag som sprekken ble funnet, startet entreprenøren ei ny, kraftig vifte. «Det er jo helt åpenbart,» sier en mann på butikken. Dermed er saken løst.", { slag: "avis", tittel: "Mysteriet i fjellet er løst!", hvem: "Skorvdal Blad", naar: "4. september 2026", tenkt: true }) },
    `Den nye vifta og sprekken kom samme dag. Det er en **sammenheng**: To ting følges ad. Men er vifta *årsaken*? Det vet vi ikke ennå.

Når A og B følges ad, finnes det alltid flere mulige forklaringer:

- A er årsak til B.
- B er årsak til A.
- En tredje ting er årsak til begge.
- Det er tilfeldig.

Se på dette: Jo flere brannbiler som kommer til en brann, jo større blir skadene. Betyr det at brannbiler ødelegger hus?`,
    { f: felles(), t: "Den store brannen er den *felles årsaken*." },
    `Selvsagt ikke. Den store brannen er årsak til begge deler. En sammenheng er altså ikke det samme som en årsak. Vil du vise at noe er årsaken, må du kunne forklare *hvordan* det virker, ledd for ledd. Slik kan en ekte årsakskjede se ut:`,
    { f: F.flyt(["Det **regner** i to døgn", "Vann siver inn i sprekker i fjellet", "Vannet fryser og **utvider seg**", "En stein **løsner** og faller"]) },
    `Ordene «fordi», «derfor» og «fører til» viser at du snakker om årsak og virkning. Kontroller at de står riktig vei. «Det regner fordi veien er våt» er feil.

### Et argument har tre deler

**Påstanden** er det du mener er riktig. **Belegget** er det du har sett eller målt. **Grunnen** forklarer hvorfor belegget støtter påstanden. Mangler belegget, er det bare en mening. Mangler grunnen, skjønner ikke andre hvorfor belegget betyr noe.`,
    { eks: "Avisa sier: «Vifta får lufta i sprekken til å blåse.» Lag et argument som holder, og som bygger på noe man kan sjekke.", los: ["**Hva ville skjedd hvis avisa har rett?** Når vifta står, skal det være stille i sprekken.", "**Belegg:** Søndag 13. september var alle viftene av. Kameraet tok et bilde hvert tiende minutt. Lufta snudde fire ganger likevel.", "**Grunn:** En ting som er slått av, kan ikke være årsaken til noe som fortsetter som før.", "**Påstand:** Viftene er ikke det som får fjellet til å puste.", "**Hva argumentet ikke sier:** Det forteller ikke hva som *er* årsaken."] },
    LOGG(1, "Søndag 13. september. Alle vifter av. Ingen på jobb. Kameraet tar et bilde hvert tiende minutt.\n\nLufta snudde omtrent klokka **02.50**, **09.10**, **15.20** og **21.20**.\n\n*Iben:* Det går litt over seks timer hver gang. Hele døgnet, også når ingen er der. Vi stryker A.", doegn(["0913"], { tid: true, rund: true, alt: "Søndag 13. september: Lufta går ut fra midnatt til 02.50, inn til 09.10, ut til 15.20, inn til 21.20 og så ut igjen", maks: 640 })),
    `### Når diagrammer lurer deg

Tallene kan være riktige og likevel gi feil inntrykk. Her er det samme målt to ganger: Hvor mange meter tunnel det ene skiftet drev i uka.`,
    { f: tosoyler(), t: "Samme tall i begge grafene: 36 meter og 38 meter." },
    `I graf 1 ser juni ut til å være tre ganger så bra. Men aksen begynner på 35. Se alltid på *tallene langs aksen* før du ser på søylene. Andre triks er å bare vise de årene som passer, eller å bruke en tegning der alt blir dobbelt så høyt *og* dobbelt så bredt.

### Hvem sier det, og hvordan vet de det?

Bruker du noe andre har sagt, sjekker du kilden: Hvem står bak? Når ble det skrevet? Hvordan har de funnet det ut? Tjener de på at du tror på det? Det beste tegnet er at **flere kilder som ikke har skrevet av hverandre**, sier det samme. «En mann på butikken» er én stemme. Fire hundre bilder fra et kamera er noe annet.

Bladet skrev forresten om saken igjen uka etter. «Vi tok feil,» sto det. Det er ikke flaut å skifte mening når belegget sier noe annet. Det er slik man får rett til slutt.`,
    { feil: "Mange tror at to ting som skjer samtidig, må ha noe med hverandre å gjøre.", rett: "Hvert døgn skjer det millioner av ting samtidig. Det er en god grunn til å *undersøke*, men ikke et bevis. Test det: Hva skjer med den ene når den andre er borte?" },
    { gjor: "**Du trenger:** målebånd, papir og minst åtte personer i ulik alder.\n\n1. Mål lengden på foten til hver person.\n2. Spør hvor mange land de kan nevne på ett minutt, og tell.\n3. Lag et diagram med fotlengde bortover og antall land oppover. Sett ett punkt for hver person.\n4. Ser du en sammenheng?\n\n**Forklaring:** Med både små barn og voksne finner du som oftest at de med store føtter kan flest land. Hva er den felles årsaken? Hva tror du ville skjedd hvis alle var like gamle?", navn: "Undersøkelse: gjør store føtter deg klok?" }
  ], oppg: [
    { grad: 1, sp: "Hvilke tre deler har et godt argument? Hva kaller vi det som bare har påstanden?", svar: "Påstand, belegg og grunn. Har det bare påstanden, er det en mening." },
    { grad: 2, sp: "Snu setningene som er feil vei.\n\na) Båndet blåser utover, og derfor kommer det luft ut av sprekken.\n\nb) Elevene får låne hjelm fordi de skal inn i tunnelen.\n\nc) Trærne svaier, og derfor blåser det.", linjer: 3, svar: "a) Det kommer luft ut av sprekken, og derfor blåser båndet utover. b) Riktig. c) Det blåser, og derfor svaier trærne." },
    { grad: 3, sp: "Finn en mulig *felles årsak*.\n\na) Når det selges mange paraplyer, øker også salget av gummistøvler.\n\nb) Barn med flere tenner kan flere ord.", svar: "a) Regnvær. b) Alder: Eldre barn har både flere tenner og flere ord." },
    { grad: 4, sp: "Bruk graf 1 og graf 2.\n\na) Hvor mange prosent mer ble drevet i juni enn i mai? Rund av til en hel prosent.\n\nb) Hvor mange ganger så høy er junisøylen som maisøylen i graf 1?\n\nc) Når kan det være riktig å begynne aksen et annet sted enn på 0?", linjer: 4, svar: "a) 2 : 36 = 0,055…, altså omtrent 6 %. b) Tre ganger: Søylene er 1 og 3 meter over starten på aksen. c) For eksempel når små forskjeller er viktige, som feber. Da må det stå tydelig, og en linje er bedre enn søyler." },
    { grad: 5, sp: "Berit sier: «Men viftene ble slått på samme dag som sprekken kom fram. Det kan ikke være tilfeldig.» Forklar hvorfor det faktisk *ikke* er tilfeldig, selv om vifta ikke lager vinden. (Tips: Hvorfor trenger de ei kraftigere vifte når tunnelen blir lengre?)", linjer: 5, svar: "Den felles årsaken kan være arbeidet i tunnelen. Jo lenger inn de driver, jo kraftigere vifte trenger de for å få frisk luft fram. Og jo lenger inn de driver, jo flere sprekker kan de treffe på. Begge deler skjedde fordi tunnelen var blitt over tusen meter lang." }
  ] },

  { navn: "Fjellet på et ark", ferd: ["nf7-modeller"], antall: 1, inn: [
    `Ingen kan se tvers gjennom Skorva. Likevel visste Runa hva slags stein de ville komme til, lenge før de var der. Hun har en **modell**.

En modell er en forenkling. Den viser noe viktig og hopper over resten. Her er to modeller av det samme fjellet:`,
    { f: snitt(), stor: true, t: "Fjellet delt på tvers. Tunnelen er tegnet altfor stor. Ellers hadde du ikke sett den." },
    { f: langs(1250, 1340, { maal: true }), stor: true, t: "Fjellet delt på langs, slik det så ut 10. september. Det gule er ferdig drevet." },
    `Den øverste viser hvor nær fjorden sprekken er, men ikke hvor lang tunnelen er. Den nederste er omvendt. Ingen av dem viser lukta, støyen eller hvor kaldt det er. Spør derfor alltid to ting: Hva viser modellen **godt**? Og hva viser den **ikke**?

### Mange slags modeller

- **Ting:** en globus, en dukke til førstehjelpskurs, et skjelett av plast
- **Tegninger:** et kart, et tverrsnitt, et næringsnett
- **Regnestykker:** en formel eller en tabell som forutsier noe
- **Dataprogrammer:** et værvarsel eller et kart over hvor et skred kan gå
- **Bilder i hodet:** partiklene i luft, som små kuler i fart

En modell er ikke dårlig fordi den er enkel. Den er dårlig hvis den er feil om akkurat det du skal bruke den til.

### Modellen må tåle å bli prøvd

En god modell kan **forutsi** noe. Så måler du. Stemmer det ikke, er det modellen som må endres, ikke virkeligheten.`,
    { eks: "Den 10. september er det drevet 1250 meter fra Skorvdal og 1340 meter fra Nordbotn. Til sammen driver de to lagene omtrent 78 meter i uka. Når møtes de?", los: ["**Hvor mye gjenstår?** 3600 − 1250 − 1340 = 1010 meter", "**Hvor mange uker?** 1010 : 78 = 12,9…, altså omtrent 13 uker", "**Dato:** 13 uker etter 10. september er 10. desember.", "**Hva modellen hopper over:** Den regner med at alle ukene er like. Dårlig fjell eller en maskin som ryker, er ikke med. Derfor må de regne på nytt underveis."] },
    `Et **værvarsel** er også en modell. Dataprogrammet begynner med målinger av lufta nå og regner seg framover. Små feil i starten vokser for hver dag. Derfor er varselet for i morgen mye sikrere enn det for om ti dager. Når det står «70 % sjanse for regn», er varselet godt hvis det regner på omtrent 7 av 10 slike dager.

Noen modeller må byttes helt ut. Tenk på **atomet**, den minste biten av et grunnstoff. Forskerne har tegnet det på nytt mange ganger, fordi nye forsøk viste noe den gamle tegningen ikke kunne forklare.`,
    { f: F.bilde("modeller", { navn: ["dalton", "thomson", "rutherford", "bohr", "sky"], anim: false }), stor: true, t: "Fem modeller av atomet. Den første var ikke dum. Den passet med alt man visste da." },
    { feil: "Mange tror at en modell er riktig når den ligner på det den viser.", rett: "Et oversiktskart over T-banen ligner ikke på byen i det hele tatt, men det er perfekt når du skal bytte tog. Det som teller, er om modellen gir riktig svar på det du spør om." },
    { gjor: "**Du trenger:** seks bøker, to ark og noen mynter.\n\nTaket i Skorvatunnelen er en bue. Lag en modell som viser hvorfor.\n\n1. Lag to like høye bunker med bøker, 15 cm fra hverandre.\n2. Legg et ark flatt over. Hvor mange mynter tåler det?\n3. Bøy det andre arket til en bue mellom bunkene, og klem kantene fast under den øverste boka på hver side. Hvor mange mynter tåler det nå?\n4. Hva viser modellen godt om en tunnel? Skriv to ting den *ikke* viser.\n\n**Forklaring:** I en bue blir vekta ledet ut til sidene og ned. Fjellet over tunnelen klemmer steinene sammen, og da holder de hverandre oppe.", navn: "Forsøk: buen som bærer", f: buebro() }
  ], oppg: [
    { grad: 1, sp: "Hvilken av de to tegningene av Skorva bruker du for å finne ut\n\na) hvor langt det er til fjorden?\n\nb) hvor mye tunnel som gjenstår?", svar: "a) Den øverste, tverrsnittet. b) Den nederste, lengdesnittet." },
    { grad: 2, sp: "En globus er en modell av jorda. Skriv to ting den viser godt, og to ting den ikke viser.", linjer: 3, svar: "For eksempel: Viser godt at jorda er rund, og hvor land og hav ligger. Viser ikke at den er varm inni, hvor høye fjellene er, været eller hvem som bor der." },
    { grad: 3, sp: "På lengdesnittet er 3600 meter tunnel tegnet 12 cm lang.\n\na) Hvor mange meter er 1 cm?\n\nb) Hvor mange centimeter fra Skorvdal er sprekken på 1180 meter? Rund av til én desimal.", svar: "a) 3600 : 12 = 300 meter. b) 1180 : 300 = 3,93…, altså omtrent 3,9 cm" },
    { grad: 4, sp: "Runas modell sa at de skulle komme til lys stein 1150 meter inne. Den kom 1164 meter inne. Hva bør hun gjøre med modellen, og hvorfor er ikke dette det samme som å ta feil?", linjer: 4, svar: "Hun bør rette modellen med den nye målingen, så den blir bedre for resten av tunnelen. Modellen traff nesten, og alle modeller er forenklet. Det var nettopp ved å måle at de fant ut hvor god den var." },
    { grad: 5, sp: "Et værvarsel sier «30 % sjanse for regn», og det regner. En i klassen sier: «Varselet var feil!» Har hen rett? Forklar hvordan du kunne funnet ut om varselet er til å stole på.", linjer: 5, svar: "Nei, ikke nødvendigvis. 30 % betyr at det regner på omtrent 3 av 10 slike dager. Du må samle mange dager med akkurat det varselet, for eksempel 50, og telle. Regner det på omtrent 15 av dem, er varselet godt." }
  ] },

  { navn: "Da alle tok feil", ferd: ["nf7-historie"], antall: 1, inn: [
    `«Dårlig luft» er ikke noe nytt å snakke om. I hundrevis av år trodde de fleste leger at det var *stanken* fra søppel og kloakk som gjorde folk syke. Ideen virket fornuftig: Der det stinket, var folk oftere syke. Du kjenner igjen fella fra forrige del. Det var en sammenheng.

I august 1854 brøt sykdommen **kolera** ut i Broad Street i London. Over 500 mennesker døde på rundt ti dager. Legen **John Snow** trodde ikke på stanken. Han mente at sykdommen kom med *vannet*. Men hvordan viser man det, når ingen vet at bakterier gjør oss syke?

Snow gikk fra dør til dør og spurte. Så tegnet han dødsfallene inn på et kart.`,
    { f: kolerakart(), stor: true, t: "Forenklet etter John Snows kart. Hver mørk firkant er ett dødsfall, og sirklene er vannpumper." },
    `Ser du mønsteret? De fleste som døde, bodde nær én bestemt pumpe. Men ett sted midt i det verste var nesten ingen syke: bryggeriet. Arbeiderne der drakk øl og vann fra bryggeriets egen brønn.

Snow viste funnene til dem som bestemte, og 8. september ble håndtaket på pumpa tatt av. Da var utbruddet alt på vei ned, og Snow skrev det selv, ærlig nok. Seinere ble det funnet ut at kloakk hadde lekket inn i brønnen.

Ble alle overbevist? Nei. Mange holdt fast ved stanken i flere tiår. Først da **Robert Koch** og andre på 1880-tallet kunne vise fram kolerabakterien i mikroskop, var det nesten ingen som tvilte.`,
    { f: F.tidslinje([[1847, "Semmelweis: vask hendene!"], [1854, "Snow: kartet over Broad Street"], [1884, "Koch viser fram kolerabakterien"], [1928, "Fleming oppdager penicillin"]]), stor: true },
    `### Slik blir kunnskap til

Fortellingen om Snow viser nesten alt som skal til:

- **Observasjoner:** Noen ser etter og skriver ned.
- **Tvil:** Noen spør om forklaringen alle tror på, faktisk stemmer.
- **Nytt utstyr:** Med mikroskopet kunne man se det Snow bare kunne slutte seg til.
- **Samarbeid:** Presten Henry Whitehead ville først vise at Snow tok feil. Jo mer han undersøkte, desto mer enig ble han, og det var han som fant ut hvordan brønnen var blitt forurenset.
- **Kritikk:** Forskere leser hverandres arbeid og leter etter feil før det blir trykt. Så prøver andre å få det samme.`,
    { visste: "Tradisjonen er eldre enn du tror. For over tusen år siden, i Kairo og Bagdad, skrev **Ibn al-Haytham** at den som leter etter sannheten, må tvile på det han leser og prøve det selv. Han fant ut at vi ser fordi lys går *inn* i øyet, ikke fordi øyet sender ut stråler, som mange lærde mente." },
    `Ikke alle får æren de fortjener. Kvinner fikk lenge ikke studere eller være med i de lærde selskapene, og folk uten utdanning ble sjelden nevnt, selv når det var de som så det først. I Skorva var det skiftbasen Dawit som oppdaget pusten. Runa skrev navnet hans øverst i rapporten.

### Hva kan du stole på?

Hvis kunnskap kan byttes ut, er da ingenting sikkert? Jo. At jorda er rund, at stoffer er laget av partikler, og at bakterier kan gi sykdom, er prøvd så mange ganger at vi er trygge på det. Det er oftest *detaljene* som blir bedre. Det nyeste funnet, som bare er sett én gang, skal du være mer forsiktig med.`,
    { tenk: "Arbeiderne på bryggeriet ble ikke syke. Hvorfor var det et så godt argument *mot* at stanken var årsaken?", svar: "De pustet inn den samme lufta som alle andre i gata. Var stanken årsaken, skulle de blitt like syke. Det som var annerledes, var vannet de drakk. Bryggeriet virket som en kontroll." },
    { gjor: "**Du trenger:** et kart over skolegården eller nabolaget, og en blyant.\n\nVelg noe du kan telle, for eksempel søppel på bakken, tyggis eller sykler som er parkert feil.\n\n1. Gå samme rute, og sett en prikk på kartet for hver ting du ser.\n2. Hvor ligger prikkene tettest? Hva er i nærheten?\n3. Skriv en hypotese om årsaken.\n4. Foreslå én ting som kan endres (ditt «pumpehåndtak»), og hvordan du kunne undersøkt om det virket.", navn: "Undersøkelse: et kart som røper noe" },
    { f: tavla(1, ["går også når de står"]), t: "Tavla i brakka 20. september. Én strøket, fire igjen." }
  ], oppg: [
    { grad: 1, sp: "Hva trodde de fleste leger var årsaken til kolera i 1854? Hva mente John Snow?", svar: "De fleste trodde på stanken, altså dårlig luft. Snow mente at sykdommen kom med vannet." },
    { grad: 2, sp: "Se på kartet. Hvorfor er det ikke nok å si «det døde mange i Broad Street»? Hva viser kartet i tillegg?", linjer: 3, svar: "Kartet viser *hvor* det døde flest. Dødsfallene ligger tettest rundt én pumpe og blir færre lenger unna. Det peker på vannet fra den pumpa." },
    { grad: 3, sp: "Er dette en oppdagelse eller en oppfinnelse?\n\na) mikroskopet\n\nb) kolerabakterien\n\nc) at kolera smitter med vann\n\nd) hjelmen", svar: "Oppdagelse: b og c (det fantes fra før). Oppfinnelse: a og d (noen lagde det)." },
    { grad: 4, sp: "Snow skrev selv at utbruddet var på vei ned da håndtaket ble tatt av. Hvorfor er det viktig at forskere forteller om slikt, selv når det svekker saken deres?", linjer: 4, svar: "Fordi andre skal kunne vurdere belegget riktig. Hadde han latt være, kunne noen trodd at håndtaket alene stoppet kolera. Skjuler forskere det som ikke passer, kan man ikke stole på resten heller." },
    { grad: 5, sp: "Noen sier: «Forskerne har tatt feil før, så jeg tror heller på det jeg føler.» Skriv et svar på 4–6 setninger. Bruk historien om kolera, og forklar hva som må til for at kunnskap skal bli byttet ut.", linjer: 6, svar: "Et godt svar har med: Ja, forskere har tatt feil, og legene tok feil om stanken. Men det var ikke en følelse som viste det. Det var kart, telling og til slutt mikroskopet. Kunnskap blir byttet ut når noen har bedre belegg som andre kan sjekke." }
  ] }
  ],
  sam: ["Et godt spørsmål kan besvares ved å **måle eller telle**.", "**Endre** én ting, **mål** én ting, og hold resten likt. En **kontroll** viser hva som ville skjedd uansett.", "Mange målinger hjelper mot **tilfeldige feil**, men ikke mot **skjeve feil**.", "At to ting følges ad, betyr ikke at den ene er **årsak** til den andre.", "Et argument trenger **påstand, belegg og grunn**.", "En **modell** er forenklet. Spør hva den viser, hva den ikke viser, og om den er prøvd.", "Kunnskap blir til med observasjoner, tvil, utstyr, samarbeid og kritikk. Den blir rettet når belegget krever det."] }
]);
}
