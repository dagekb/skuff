/* ============================================================
   Pianoboka: tegningene (alt er egne SVG-er)

     TEGN.dyr("chick", farge, farge2)    et dyr
     TEGN.FUGL(), TEGN.BJORN()           de to som følger barnet
     TEGN.klistremerke(i)                {navn, svg}: dyr nr. i % 16 med en ting, en hatt og en farge
     TEGN.medalje(farge, tegn)           medalje, med et lite tegn i midten
     TEGN.hender(...)                    hånd sett ovenfra, se under
   ============================================================ */
const TEGN = (() => {
  const INK = "#1d1a2f", SW = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  const tri = (d, f) => `<path d="M${d}Z" fill="${f}" ${SW}/>`;

  // Innmaten i et dyr på 100 x 100
  function kropp(k, c, c2) {
    let back = "", front = "", eyes = 1, mouth = 1, snout = 0;
    switch (k) {
      case "cat": case "fox": back = tri("26 42 L22 10 L48 28", c) + tri("74 42 L78 10 L52 28", c);
        if (k === "fox") front = `<path d="M30 62 Q50 90 70 62 Q50 72 30 62Z" fill="#fff" ${SW}/>`; break;
      case "bear": case "lion": case "dog": case "panda": case "monkey":
        if (k === "lion") back = `<circle cx="50" cy="55" r="42" fill="${c2}" ${SW}/>`;
        if (k === "dog") back = `<ellipse cx="22" cy="50" rx="10" ry="21" fill="${c2}" ${SW} transform="rotate(22 22 50)"/><ellipse cx="78" cy="50" rx="10" ry="21" fill="${c2}" ${SW} transform="rotate(-22 78 50)"/>`;
        else if (k === "monkey") back = `<circle cx="19" cy="52" r="11" fill="${c2}" ${SW}/><circle cx="81" cy="52" r="11" fill="${c2}" ${SW}/>`;
        else back += `<circle cx="27" cy="31" r="11" fill="${k === "panda" ? INK : c}" ${SW}/><circle cx="73" cy="31" r="11" fill="${k === "panda" ? INK : c}" ${SW}/>`;
        if (k === "panda") front = `<ellipse cx="39" cy="53" rx="8" ry="10" fill="${INK}" transform="rotate(20 39 53)"/><ellipse cx="61" cy="53" rx="8" ry="10" fill="${INK}" transform="rotate(-20 61 53)"/>`;
        if (k === "monkey") { front = `<path d="M50 40Q36 34 31 46T36 66Q50 90 64 66 73 58 69 46T50 40Z" fill="${c2}"/>`; mouth = 0; front += `<path d="M42 68Q50 76 58 68" fill="none" ${SW} stroke-linecap="round"/><circle cx="47" cy="61" r="1.8" fill="${INK}"/><circle cx="53" cy="61" r="1.8" fill="${INK}"/>`; }
        snout = k !== "panda" && k !== "monkey" ? 1 : 0; break;
      case "mouse": back = [24, 76].map(x => `<circle cx="${x}" cy="30" r="16" fill="${c}" ${SW}/><circle cx="${x}" cy="30" r="8" fill="#ffb3cf"/>`).join(""); break;
      case "elephant": back = [16, 84].map(x => `<ellipse cx="${x}" cy="52" rx="15" ry="21" fill="${c}" ${SW}/><ellipse cx="${x}" cy="52" rx="8" ry="13" fill="${c2}"/>`).join(""); mouth = 0; front = `<path d="M44 60Q43 86 55 88 65 88 62 80 54 80 56 60Z" fill="${c}" ${SW}/><path d="M45 69h10M46 76h8" stroke="${INK}" stroke-width="1.6"/>`; break;
      case "bunny": back = [38, 62].map(x => `<ellipse cx="${x}" cy="18" rx="9" ry="22" fill="${c}" ${SW}/><ellipse cx="${x}" cy="20" rx="4" ry="14" fill="#ffb3cf"/>`).join(""); break;
      case "sheep": back = [[24, 40], [34, 26], [50, 21], [66, 26], [76, 40], [80, 56], [20, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${c2}" ${SW}/>`).join(""); break;
      case "frog": eyes = 0; mouth = 0; front = [34, 66].map(x => `<circle cx="${x}" cy="32" r="13" fill="${c}" ${SW}/><circle cx="${x}" cy="32" r="7" fill="#fff"/><circle cx="${x + 1}" cy="33" r="3.5" fill="${INK}"/>`).join("") + `<path d="M34 64 Q50 78 66 64" fill="none" ${SW} stroke-linecap="round"/>`; break;
      case "pig": back = tri("28 38 L24 18 L42 30", c) + tri("72 38 L76 18 L58 30", c); mouth = 0; front = `<ellipse cx="50" cy="66" rx="12" ry="9" fill="${c2}" ${SW}/><circle cx="46" cy="66" r="2.3" fill="${INK}"/><circle cx="54" cy="66" r="2.3" fill="${INK}"/>`; break;
      case "owl": back = tri("26 40 L24 16 L42 30", c) + tri("74 40 L76 16 L58 30", c); eyes = 0; mouth = 0; front = [38, 62].map((x, i) => `<circle cx="${x}" cy="50" r="12" fill="#fff" ${SW}/><circle cx="${x + (i ? -1 : 1)}" cy="51" r="5" fill="${INK}"/>`).join("") + `<path d="M45 60 L55 60 L50 70Z" fill="#ff9a1f" ${SW}/>`; break;
      case "penguin": eyes = 1; mouth = 0; front = `<path d="M50 42Q42 32 33 40 24 52 32 68 50 90 68 68 76 52 67 40 58 32 50 42Z" fill="#fff"/><path d="M43 60 L57 60 L50 69Z" fill="#ff9a1f" ${SW}/>`; break;
      case "chick": back = `<path d="M44 28 Q48 10 52 26 Q56 12 58 28" fill="none" ${SW} stroke-linecap="round"/>`; mouth = 0; front = `<path d="M43 60 L57 60 L50 70Z" fill="#ff9a1f" ${SW}/>`; break;
    }
    let s = back + `<circle cx="50" cy="55" r="30" fill="${c}" ${SW}/>` + front;
    if (eyes) s += [40, 60].map(x => `<circle cx="${x}" cy="52" r="4.5" fill="${k === "panda" ? "#fff" : INK}"/><circle cx="${x + 1.5}" cy="50.5" r="1.5" fill="${k === "panda" ? INK : "#fff"}"/>`).join("");
    if (snout) s += `<ellipse cx="50" cy="66" rx="12" ry="9" fill="${c2 || "#fff"}" ${SW}/><ellipse cx="50" cy="63" rx="4.5" ry="3" fill="${INK}"/><path d="M46 69 Q50 72 54 69" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
    else if (mouth) s += `<path d="M44 66 Q50 72 56 66" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
    if (k !== "elephant") s += `<circle cx="31" cy="63" r="5" fill="#ff6f9f" opacity=".45"/><circle cx="69" cy="63" r="5" fill="#ff6f9f" opacity=".45"/>`;
    return s;
  }
  const svg = (s, vb = "0 0 100 100", ekstra = "") => `<svg viewBox="${vb}" aria-hidden="true"${ekstra}>${s}</svg>`;
  const dyr = (k, c, c2) => svg(kropp(k, c, c2));
  const FUGL = () => dyr("chick", "#5ab0ff"), BJORN = () => dyr("bear", "#b07a4a", "#e8c49a");

  /* ---------- Hatter (oppå hodet, midt i x = 50) ---------- */
  const HATT = [
    c => `<path d="M30 30L70 30 64 6 50 16 36 6Z" fill="#ffcf3f" ${SW}/><circle cx="50" cy="24" r="3" fill="${c}"/>`,                                                             // krone
    c => `<path d="M50 -4L66 31H34Z" fill="${c}" ${SW}/><circle cx="50" cy="-3" r="5" fill="#fff" ${SW}/><path d="M43 15h14M39 23h22" stroke="#fff" stroke-width="3"/>`,                 // festhatt
    () => `<rect x="35" y="0" width="30" height="27" rx="3" fill="#2b2740" ${SW}/><rect x="35" y="17" width="30" height="7" fill="#ff4f3b"/><path d="M24 28h52" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`,   // flosshatt
    c => `<path d="M28 30Q30 8 50 8T72 30Z" fill="${c}" ${SW}/><path d="M70 30Q88 28 90 35 78 36 68 33Z" fill="${c}" ${SW}/>`,                                                       // caps
    () => `<path d="M28 32Q32 2 62 8 76 12 82 24" fill="#ff4f3b" ${SW}/><path d="M28 32L70 32Q66 18 62 12" fill="#ff4f3b" ${SW}/><rect x="25" y="26" width="50" height="9" rx="4.5" fill="#fff" ${SW}/><circle cx="83" cy="27" r="6" fill="#fff" ${SW}/>`,   // nisselue
    c => [0, 72, 144, 216, 288].map(a => `<circle cx="${68 + 7 * Math.cos(a * Math.PI / 180)}" cy="${28 + 7 * Math.sin(a * Math.PI / 180)}" r="5.5" fill="${c}" ${SW}/>`).join("") + `<circle cx="68" cy="28" r="4.5" fill="#ffd23f" ${SW}/>`,   // blomst
    c => `<path d="M50 24L32 14V34ZM50 24L68 14V34Z" fill="${c}" ${SW}/><circle cx="50" cy="24" r="5" fill="${c}" ${SW}/>`,                                                           // sløyfe
    c => `<path d="M19 54Q18 18 50 18T81 54" fill="none" stroke="${INK}" stroke-width="9"/><path d="M19 54Q18 18 50 18T81 54" fill="none" stroke="${c}" stroke-width="4"/><rect x="12" y="46" width="13" height="21" rx="6" fill="${c}" ${SW}/><rect x="75" y="46" width="13" height="21" rx="6" fill="${c}" ${SW}/>`,   // hodetelefoner
    () => `<path d="M34 30V20Q22 16 30 6 40 -2 50 4 60 -2 70 6 78 16 66 20V30Z" fill="#fff" ${SW}/>`,                                                                                    // kokkehatt
    c => `<path d="M18 30Q50 38 82 30 74 24 66 26 64 8 50 8T34 26Q26 24 18 30Z" fill="#f3d489" ${SW}/><path d="M34.500 23Q50 28 65.500 23" stroke="${c}" stroke-width="5" fill="none"/>`,   // solhatt
    () => `<circle cx="40" cy="52" r="9.500" fill="#2b2740" ${SW}/><circle cx="60" cy="52" r="9.500" fill="#2b2740" ${SW}/><path d="M49 50h2M21 47l10 2M79 47l-10 2" stroke="${INK}" stroke-width="3"/><path d="M35 49l4-3M55 49l4-3" stroke="#fff" stroke-width="2"/>`   // solbriller
  ];
  /* ---------- Ting de spiller på, i en rute på 40 x 40 ---------- */
  const s2 = `stroke="${INK}" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"`;
  const TING = [
    ["trompet", `<path d="M4 18H24L36 10V32L24 24H4Z" fill="#ffcf3f" ${s2}/><path d="M12 18v-6M17 18v-6M22 18v-6" ${s2}/><rect x="10" y="22" width="13" height="8" rx="4" fill="none" ${s2}/>`],
    ["tromme", `<path d="M6 14V30Q20 38 34 30V14" fill="#ff4f3b" ${s2}/><ellipse cx="20" cy="14" rx="14" ry="6" fill="#fff" ${s2}/><path d="M8 18l6 14 6-12 6 12 6-14" fill="none" stroke="#ffd23f" stroke-width="2.200"/><path d="M12 4l7 9M30 4l-7 9" ${s2}/>`],
    ["gitar", `<path d="M22 18L36 4" stroke="${INK}" stroke-width="7"/><path d="M22 18L36 4" stroke="#8a5a32" stroke-width="3.500"/><path d="M21 15Q25 20 24 24 27 34 17 37 5 38 4 27 5 19 14 18 17 13 21 15Z" fill="#e7a857" ${s2}/><circle cx="15" cy="27" r="4" fill="${INK}"/>`],
    ["fiolin", `<path d="M20 14L32 3" stroke="${INK}" stroke-width="5"/><path d="M19 13Q26 16 23 21 28 29 19 34 9 38 6 29 7 23 11 22 12 13 19 13Z" fill="#b8562b" ${s2}/><path d="M4 12L36 34" stroke="#fff" stroke-width="2.400"/><path d="M4 12L36 34" stroke="${INK}" stroke-width="1"/>`],
    ["fløyte", `<path d="M6 34L33 7" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M6 34L33 7" stroke="#f3d489" stroke-width="5.500" stroke-linecap="round"/><path d="M12 28h.1M17 23h.1M22 18h.1M27 13h.1" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`],
    ["triangel", `<path d="M18 5L34 33H5L16 13" fill="none" stroke="${INK}" stroke-width="6.500" stroke-linejoin="round" stroke-linecap="round"/><path d="M18 5L34 33H5L16 13" fill="none" stroke="#c9d1dc" stroke-width="2.800" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 8l10 9" ${s2}/>`],
    ["maracas", `<path d="M12 18l5 18M28 18l-5 18" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><ellipse cx="11" cy="11" rx="8" ry="9.500" fill="#ff9a1f" ${s2}/><ellipse cx="29" cy="11" rx="8" ry="9.500" fill="#3cc46b" ${s2}/><path d="M5 11h12M23 11h12" stroke="#fff" stroke-width="2.400"/>`],
    ["lite piano", `<rect x="3" y="8" width="34" height="25" rx="4" fill="#2b2740" ${s2}/><path d="M7 19h26v11H7Z" fill="#fff"/><path d="M12.200 19v11M17.400 19v11M22.600 19v11M27.800 19v11" stroke="${INK}" stroke-width="1.500"/><path d="M12.200 19v6M17.400 19v6M27.800 19v6" stroke="${INK}" stroke-width="3.400"/><path d="M8 13h9" stroke="#ffd23f" stroke-width="2.600" stroke-linecap="round"/>`],
    ["bjelle", `<path d="M20 5Q31 7 31 20L35 29H5L9 20Q9 7 20 5Z" fill="#ffcf3f" ${s2}/><circle cx="20" cy="33" r="4" fill="#ff9a1f" ${s2}/><path d="M14 12q-2 4-2 8" stroke="#fff" stroke-width="2.600" fill="none"/>`],
    ["mikrofon", `<path d="M17 20L8 36" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M17 20L8 36" stroke="#5a5570" stroke-width="4" stroke-linecap="round"/><circle cx="23" cy="13" r="10" fill="#c9d1dc" ${s2}/><path d="M16 9l12 10M20 5l10 9M14 15l9 8" stroke="${INK}" stroke-width="1.200"/>`],
    ["saksofon", `<path d="M10 5h6l6 20q2 6 6 3l5-12" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 5h6l6 20q2 6 6 3l5-12" fill="none" stroke="#ffcf3f" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 13h.1M21 19h.1" stroke="${INK}" stroke-width="3.400" stroke-linecap="round"/>`],
    ["noteark", `<path d="M7 4h26v32H7Z" fill="#fff" ${s2}/><path d="M10 13h20M10 17h20M10 21h20M10 25h20" stroke="${INK}" stroke-width=".900"/><ellipse cx="16" cy="24" rx="3.600" ry="2.700" fill="#ff4f3b" stroke="${INK}"/><path d="M19.400 24V11" stroke="${INK}" stroke-width="1.600"/><ellipse cx="25" cy="20" rx="3.600" ry="2.700" fill="#2f8cff" stroke="${INK}"/><path d="M28.400 20V8" stroke="${INK}" stroke-width="1.600"/>`],
    ["cymbal", `<path d="M20 12V37M11 37h18" ${s2}/><ellipse cx="20" cy="13" rx="17" ry="5" fill="#ffcf3f" ${s2} transform="rotate(-8 20 13)"/><circle cx="20" cy="11" r="2.600" fill="#ff9a1f" ${s2}/>`]
  ];
  const DYR = [["Kylling", "chick", ["#ffd23f", "#ffe58a"]], ["Katt", "cat", ["#ff9a1f", "#c9c3dc", "#ff8fc4"]], ["Mus", "mouse", ["#c9c3dc", "#7cc0ff"]], ["Kanin", "bunny", ["#ffffff", "#c7a3ff", "#f3d489"]], ["Frosk", "frog", ["#3cc46b", "#8ad96b"]], ["Gris", "pig", ["#ffa3c8"], "#ff7aa8"], ["Rev", "fox", ["#ff7a2f", "#e85f2a"]], ["Bjørn", "bear", ["#b07a4a", "#f4f7ff"], "#e8c49a"], ["Hund", "dog", ["#e0b07a", "#ffffff"], "#8a5a32"], ["Ugle", "owl", ["#9b7653", "#b48cff"]], ["Panda", "panda", ["#ffffff"]], ["Løve", "lion", ["#ffc23a"], "#d9781e"], ["Sau", "sheep", ["#f3d9c2", "#5a5570"], "#ffffff"], ["Elefant", "elephant", ["#a9b8d6", "#c7a3ff"], "#ffb3cf"], ["Ape", "monkey", ["#a8693d", "#7a5136"], "#f3cfa5"], ["Pingvin", "penguin", ["#3d4a78", "#2b2740"]]];
  const PYNT = ["#ff4f3b", "#2f8cff", "#3cc46b", "#b48cff", "#ff6fb5", "#ff9a1f"];
  // Merke nr. i. Dyr og ting gir et navn som bare finnes én gang i de 208 første. Hatt og farge følger nummeret, uten tilfeldighet.
  function klistremerke(i) {
    const d = i % 16, q = Math.floor(i / 16), [navn, k, farger, c2] = DYR[d], [ting, bilde] = TING[(q + d * 3) % 13], h = (i * 7 + q) % (HATT.length + 1), hatt = HATT[h];
    return { navn: `${navn} med ${ting}`, svg: svg(kropp(k, farger[q % farger.length], c2) + (hatt ? hatt(PYNT[(i + q) % 6]) : "") + `<g transform="translate(57 56)">${bilde}</g>`, "0 -8 100 108") };
  }
  // De 17 første leksjonene hadde sine egne merker fra før. De skal barnet beholde.
  const GAMLE = [["Kylling", "chick", "#ffd23f"], ["Katt", "cat", "#ff9a1f"], ["Mus", "mouse", "#c9c3dc"], ["Kanin", "bunny", "#ffffff"], ["Frosk", "frog", "#3cc46b"], ["Gris", "pig", "#ffa3c8", "#ff7aa8"], ["Rev", "fox", "#ff7a2f"], ["Bjørn", "bear", "#b07a4a", "#e8c49a"], ["Hund", "dog", "#e0b07a", "#8a5a32"], ["Ugle", "owl", "#9b7653"], ["Panda", "panda", "#ffffff"], ["Løve", "lion", "#ffc23a", "#d9781e"], ["Isbjørn", "bear", "#f4f7ff", "#dfe6f5"], ["Rosa katt", "cat", "#ff8fc4"], ["Blå mus", "mouse", "#7cc0ff"], ["Lilla kanin", "bunny", "#c7a3ff"], ["Gullbjørn", "bear", "#ffd23f", "#fff1a8"]];
  const gammelt = i => ({ navn: GAMLE[i][0], svg: dyr(...GAMLE[i].slice(1)) });

  function stjerne(cx, cy, R, r) { let d = ""; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r : R; d += (i ? "L" : "M") + (cx + q * Math.cos(a)).toFixed(1) + " " + (cy + q * Math.sin(a)).toFixed(1); } return d + "Z"; }
  // tegn: tekst eller emoji i midten, ellers en stjerne
  const medalje = (c, tegn) => `<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M28 2h18l12 40H40z" fill="#ff4f3b" ${SW}/><path d="M72 2H54L42 42h18z" fill="#2f8cff" ${SW}/><circle cx="50" cy="80" r="34" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="80" r="26" fill="none" stroke="${INK}" stroke-width="1.500" opacity=".35"/>${tegn ? `<text x="50" y="92" text-anchor="middle" font-size="34" font-weight="800" font-family="'Baloo 2',system-ui,sans-serif" fill="${INK}">${tegn}</text>` : `<path d="${stjerne(50, 80, 20, 9)}" fill="#fff" ${SW}/>`}</svg>`;
  const LAAS = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3" fill="${INK}"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="${INK}" stroke-width="3"/></svg>`;
  const nest = (s, x, y, w) => s.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
  function forside() {
    const ls = ["C", "D", "E", "F", "G", "A", "B", "C"], w = 40; let k = "";
    ls.forEach((l, i) => { k += `<rect x="${22 + i * w}" y="110" width="${w - 3}" height="84" rx="6" fill="#fff"/><circle cx="${22 + i * w + 18.5}" cy="176" r="9" fill="${MUSIKK.COL[l]}" stroke="${INK}" stroke-width="2"/>`; });
    [0, 1, 3, 4, 5].forEach(i => { k += `<rect x="${22 + (i + 1) * w - 13}" y="110" width="23" height="50" rx="4" fill="#2b2740"/>`; });
    return `<svg viewBox="0 0 364 210" role="img" aria-label="Et piano med bjørnen og fuglen">${nest(BJORN(), 18, 6, 118)}<rect x="10" y="98" width="344" height="108" rx="18" fill="${INK}"/>${k}${nest(FUGL(), 250, 14, 96)}<text x="168" y="62" font-size="40" fill="currentColor" font-family="serif">♪</text><text x="206" y="40" font-size="30" fill="currentColor" font-family="serif">♫</text></svg>`;
  }

  /* ---------- Hender ----------
     En hånd sett ovenfra, med hanske i fuglens eller bjørnens farge. tips: fem punkter [x, y] for finger 1–5 (der fingertuppene er),
     haand: "h" eller "v". lys: fingre som lyser. Tegnes på nytt for hvert bilde i en animasjon, så hold den enkel. */
  const HANSKE = { h: ["#8fcbff", "#5ab0ff"], v: ["#d9ab7c", "#b07a4a"] };
  function hand(tips, haand, { lys = [], tall = true, b = 25, under } = {}) {
    const [lysF, f] = HANSKE[haand], d = haand === "h" ? 1 : -1, mx = (tips[1][0] + tips[4][0]) / 2, spenn = Math.max(60, Math.abs(tips[4][0] - tips[1][0])), y0 = Math.max(...tips.slice(1).map(t => t[1])) + 58;
    // Knokene ligger tettere enn fingertuppene
    const knoke = i => [mx + d * (i - 3) * spenn * .27 + (i === 1 ? -d * 4 : 0), y0 + (i === 1 ? 34 : Math.abs(i - 3) * 3)];
    const fing = i => { const [x, y] = tips[i - 1], [kx, ky] = knoke(i), bb = i === 1 ? b * 1.06 : i === 5 ? b * .86 : b; return { i, x, y, bb, d: `M${x.toFixed(1)} ${y.toFixed(1)}L${kx.toFixed(1)} ${ky.toFixed(1)}` }; };
    const w = spenn * .56 + 14, palme = `M${mx - w} ${y0 + 2}Q${mx - w - 3} ${y0 + 52} ${mx - w * .62} ${y0 + 78}L${mx - w * .58} ${y0 + 130}H${mx + w * .58}L${mx + w * .62} ${y0 + 78}Q${mx + w + 3} ${y0 + 52} ${mx + w} ${y0 + 2}Q${mx} ${y0 - 14} ${mx - w} ${y0 + 2}Z`;
    const strek = (q, utv, farge) => `<path d="${q.d}" stroke="${farge}" stroke-width="${q.bb + utv}" stroke-linecap="round" fill="none"/>`;
    const en = q => strek(q, 5, INK) + strek(q, 0, lys.includes(q.i) ? "#ffd23f" : lysF);
    const alle = [1, 2, 3, 4, 5].map(fing), tom = alle[0], andre = alle.slice(1);
    // Tommelen ligger under de andre når den går under hånda
    const nr = q => tall ? `<circle cx="${q.x}" cy="${q.y}" r="${q.bb * .42}" fill="${lys.includes(q.i) ? INK : "#fff"}" stroke="${INK}" stroke-width="2"/><text x="${q.x}" y="${q.y + q.bb * .22}" text-anchor="middle" font-size="${q.bb * .64}" font-weight="800" fill="${lys.includes(q.i) ? "#fff" : INK}">${q.i}</text>` : "";
    return `<g font-family="'Baloo 2',system-ui,sans-serif">${en(tom)}${under ? nr(tom) : ""}${andre.map(q => strek(q, 5, INK)).join("")}<path d="${palme}" fill="${lysF}" stroke="${INK}" stroke-width="2.500"/>${andre.map(q => strek(q, 0, lys.includes(q.i) ? "#ffd23f" : lysF)).join("")}${under ? "" : strek(tom, 0, lys.includes(1) ? "#ffd23f" : lysF)}<path d="M${mx - w * .56} ${y0 + 112}H${mx + w * .56}V${y0 + 132}H${mx - w * .56}Z" fill="${f}" stroke="${INK}" stroke-width="2.500"/>${(under ? andre : alle).map(nr).join("")}</g>`;
  }
  return { INK, SW, dyr, kropp, svg, FUGL, BJORN, klistremerke, gammelt, medalje, stjerne, LAAS, nest, forside, hand, DYR, HATT, TING, antallMerker: 208 };
})();
