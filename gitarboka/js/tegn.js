/* ============================================================
   Gitarboka: figurer, gitaren, hender, klistremerker og medaljer
   Alt er egne tegninger i SVG. Dyrene er de samme som i Pianoboka,
   her med gitar, solbriller og andre ting på seg.
   ============================================================ */
const TEGN = (() => {
  const { INK, HUD, HUD2, F, n1 } = HB;
  const SW = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  const tri = (d, f) => `<path d="M${d}Z" fill="${f}" ${SW}/>`;

  // Innmaten i et 100 x 100-dyr. pynt: noe de har på seg.
  function dyr(k, c, c2, pynt) {
    let bak = "", foran = "", oyne = 1, munn = 1, snute = 0;
    switch (k) {
      case "katt": case "rev": bak = tri("26 42 L22 10 L48 28", c) + tri("74 42 L78 10 L52 28", c); if (k === "rev") { munn = 0; bak += `<path d="M27.5 34L25.5 19 37 28.5ZM72.5 34L74.5 19 63 28.5Z" fill="#7a3b1c"/>`; foran = `<path d="M20.4 60Q36 55 50 65 64 55 79.6 60A30 30 0 0 1 20.4 60Z" fill="#fff"/><circle cx="50" cy="55" r="30" fill="none" ${SW}/><ellipse cx="50" cy="65" rx="6" ry="4.6" fill="${INK}"/><path d="M43 73.5Q50 79.5 57 73.5" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; } break;
      case "bjorn": case "love": case "hund": case "panda":
        if (k === "love") bak = `<circle cx="50" cy="55" r="42" fill="${c2}" ${SW}/>`;
        if (k === "hund") bak = `<ellipse cx="22" cy="50" rx="10" ry="21" fill="${c2}" ${SW} transform="rotate(22 22 50)"/><ellipse cx="78" cy="50" rx="10" ry="21" fill="${c2}" ${SW} transform="rotate(-22 78 50)"/>`;
        else bak += `<circle cx="27" cy="31" r="11" fill="${k === "panda" ? INK : c}" ${SW}/><circle cx="73" cy="31" r="11" fill="${k === "panda" ? INK : c}" ${SW}/>`;
        if (k === "panda") foran = `<ellipse cx="39" cy="53" rx="8" ry="10" fill="${INK}" transform="rotate(20 39 53)"/><ellipse cx="61" cy="53" rx="8" ry="10" fill="${INK}" transform="rotate(-20 61 53)"/>`;
        snute = k !== "panda" ? 1 : 0; break;
      case "mus": bak = [24, 76].map(x => `<circle cx="${x}" cy="30" r="16" fill="${c}" ${SW}/><circle cx="${x}" cy="30" r="8" fill="#ffb3cf"/>`).join(""); break;
      case "kanin": bak = [38, 62].map(x => `<ellipse cx="${x}" cy="18" rx="9" ry="22" fill="${c}" ${SW}/><ellipse cx="${x}" cy="20" rx="4" ry="14" fill="#ffb3cf"/>`).join(""); break;
      case "frosk": oyne = 0; munn = 0; foran = [34, 66].map(x => `<circle cx="${x}" cy="32" r="13" fill="${c}" ${SW}/><circle cx="${x}" cy="32" r="7" fill="#fff"/><circle cx="${x + 1}" cy="33" r="3.5" fill="${INK}"/>`).join("") + `<path d="M34 64 Q50 78 66 64" fill="none" ${SW} stroke-linecap="round"/>`; break;
      case "gris": bak = tri("28 38 L24 18 L42 30", c) + tri("72 38 L76 18 L58 30", c); munn = 0; foran = `<ellipse cx="50" cy="66" rx="12" ry="9" fill="${c2}" ${SW}/><circle cx="46" cy="66" r="2.3" fill="${INK}"/><circle cx="54" cy="66" r="2.3" fill="${INK}"/>`; break;
      case "ugle": bak = tri("26 40 L24 16 L42 30", c) + tri("74 40 L76 16 L58 30", c); oyne = 0; munn = 0; foran = [38, 62].map((x, i) => `<circle cx="${x}" cy="50" r="12" fill="#fff" ${SW}/><circle cx="${x + (i ? -1 : 1)}" cy="51" r="5" fill="${INK}"/>`).join("") + `<path d="M45 60 L55 60 L50 70Z" fill="#ff9a1f" ${SW}/>`; break;
      case "kylling": bak = `<path d="M44 28 Q48 10 52 26 Q56 12 58 28" fill="none" ${SW} stroke-linecap="round"/>`; munn = 0; foran = `<path d="M43 60 L57 60 L50 70Z" fill="#ff9a1f" ${SW}/>`; break;
    }
    let s = bak + `<circle cx="50" cy="55" r="30" fill="${c}" ${SW}/>` + foran;
    if (oyne) s += [40, 60].map(x => `<circle cx="${x}" cy="52" r="4.5" fill="${k === "panda" ? "#fff" : INK}"/><circle cx="${x + 1.5}" cy="50.5" r="1.5" fill="${k === "panda" ? INK : "#fff"}"/>`).join("");
    if (snute) s += `<ellipse cx="50" cy="66" rx="12" ry="9" fill="${c2 || "#fff"}" ${SW}/><ellipse cx="50" cy="63" rx="4.5" ry="3" fill="${INK}"/><path d="M46 69 Q50 72 54 69" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
    else if (munn) s += `<path d="M44 66 Q50 72 56 66" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
    s += `<circle cx="31" cy="63" r="5" fill="#ff6f9f" opacity=".45"/><circle cx="69" cy="63" r="5" fill="#ff6f9f" opacity=".45"/>`;
    return s + (PYNT[pynt] || "");
  }
  // En bitte liten gitar: (0,0) er midt på lydhullet, halsen peker oppover.
  const GITARTOPP = (farge, midt) => `<path d="M-6-12C-22-16-22 2-14 8-30 16-24 44 0 44S30 16 14 8C22 2 22-16 6-12Z" fill="${farge}" ${SW}/><rect x="-4" y="-52" width="8" height="46" fill="#5b3a26" stroke="${INK}" stroke-width="2.4"/><path d="M-7-66h14l-2 15H-5Z" fill="#a86a3d" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><circle r="7" cy="10" fill="${midt || "#2a1a12"}"/><rect x="-9" y="27" width="18" height="5" rx="2" fill="#5b3a26"/>`;
  const gitarliten = (x, y, k, rot, farge) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${GITARTOPP(farge || "#e7a857")}</g>`;
  const PYNT = {
    solbriller: `<path d="M27 46h20q1 14-9 14T27 46ZM53 46h20q1 14-10 14T53 46ZM46 49q4-3 8 0M27 47l-7-3M73 47l7-3" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M32 50l5 5M58 50l5 5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
    hatt: `<ellipse cx="50" cy="29" rx="32" ry="6.5" fill="#7a4a27" ${SW}/><path d="M33 28C32 8 40 4 50 8 60 4 68 8 67 28Z" fill="#a86a3d" ${SW}/><path d="M33 24q17 5 34 0" fill="none" stroke="#ffd23f" stroke-width="5"/>`,
    lue: `<path d="M23 38C22 14 78 14 77 38Z" fill="#ff4f3b" ${SW}/><rect x="19" y="33" width="62" height="11" rx="5.5" fill="#fff" ${SW}/><circle cx="50" cy="15" r="8" fill="#fff" ${SW}/>`,
    hodetelefon: `<path d="M20 55C16 12 84 12 80 55" fill="none" stroke="${INK}" stroke-width="9"/><path d="M20 55C16 12 84 12 80 55" fill="none" stroke="#8f63e8" stroke-width="4"/><rect x="11" y="46" width="14" height="23" rx="7" fill="#8f63e8" ${SW}/><rect x="75" y="46" width="14" height="23" rx="7" fill="#8f63e8" ${SW}/>`,
    sloyfe: `<path d="M50 90L31 80V99ZM50 90L69 80V99Z" fill="#ff4f3b" ${SW}/><circle cx="50" cy="90" r="5" fill="#ffd23f" ${SW}/>`,
    krone: `<path d="M29 32L25 8 39 20 50 4 61 20 75 8 71 32Z" fill="#ffd23f" ${SW}/><circle cx="50" cy="24" r="3.5" fill="#ff4f3b"/>`,
    note: `<g fill="${INK}"><ellipse cx="79" cy="30" rx="7" ry="5.2" transform="rotate(-20 79 30)"/><path d="M84 29V6l11 4v7l-8-3v15Z"/></g>`,
    blomst: `<g transform="translate(74 30)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-8" rx="5.5" ry="7" fill="#ff93c9" stroke="${INK}" stroke-width="2.2" transform="rotate(${a})"/>`).join("")}<circle r="5" fill="#ffd23f" stroke="${INK}" stroke-width="2.2"/></g>`,
    plekter: `<path d="M81 92C70 78 67 66 71 62 75 59 87 59 91 62 95 66 92 78 81 92Z" fill="#1fb5a8" ${SW}/>`,
    gitar: gitarliten(74, 78, .42, 38),
    elgitar: gitarliten(74, 78, .42, 38, "#ff4f3b"),
    skjerf: `<path d="M25 78Q50 96 75 78L73 89Q50 104 27 89Z" fill="#2f8cff" ${SW}/><path d="M62 90l8 14 8-6-7-13Z" fill="#2f8cff" ${SW}/>`
  };
  const figur = (k, c, c2, pynt) => `<svg viewBox="0 -2 100 108" aria-hidden="true">${dyr(k, c, c2, pynt)}</svg>`;
  const REV = pynt => figur("rev", "#ff8a3c", null, pynt);

  /* ---------- Klistremerker: ett til hver leksjon ---------- */
  const DYR = [["Reven", "rev", "#ff8a3c"], ["Bjørnen", "bjorn", "#b07a4a", "#e8c49a"], ["Katten", "katt", "#ffb347"], ["Pandaen", "panda", "#ffffff"], ["Musa", "mus", "#c9c3dc"], ["Frosken", "frosk", "#4fcf7a"], ["Ugla", "ugle", "#9b7653"], ["Løven", "love", "#ffc23a", "#d9781e"], ["Kaninen", "kanin", "#ffffff"], ["Grisen", "gris", "#ffa3c8", "#ff7aa8"], ["Hunden", "hund", "#e0b07a", "#8a5a32"], ["Kyllingen", "kylling", "#ffd23f"]];
  const MED = [["med gitar", "gitar"], ["med solbriller", "solbriller"], ["med hatt", "hatt"], ["med hodetelefoner", "hodetelefon"], ["med sløyfe", "sloyfe"], ["med lue", "lue"], ["med plekter", "plekter"], ["med elgitar", "elgitar"], ["med krone", "krone"], ["med blomst", "blomst"], ["med note", "note"]];
  // 12 dyr og 11 ting har ingen felles faktor, så de 132 første er alle forskjellige.
  function merke(i) { const d = DYR[i % DYR.length], p = MED[i % MED.length]; return { navn: d[0] + " " + p[0], svg: figur(d[1], d[2], d[3], p[1]) }; }

  function stjerne(cx, cy, R, r) { let d = ""; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r : R; d += (i ? "L" : "M") + (cx + q * Math.cos(a)).toFixed(1) + " " + (cy + q * Math.sin(a)).toFixed(1); } return d + "Z"; }
  // Medalje formet som et plekter
  const medalje = c => `<svg viewBox="0 0 100 124" aria-hidden="true"><path d="M28 2h18l12 40H40z" fill="#ff4f3b" ${SW}/><path d="M72 2H54L42 42h18z" fill="#2f8cff" ${SW}/><path d="M50 120C24 94 10 66 18 52 28 38 72 38 82 52 90 66 76 94 50 120Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="${stjerne(50, 72, 18, 8)}" fill="#fff" ${SW}/></svg>`;
  const LAAS = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3" fill="${INK}"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="${INK}" stroke-width="3"/></svg>`;

  /* ---------- Hele gitaren, sett forfra ---------- */
  const DELER = {
    hode: { navn: "hodet", sier: "Hodet", x: 150, y: 36, side: 1 }, skruer: { navn: "stemmeskruene", sier: "Stemmeskruene", x: 122, y: 40, side: -1 }, sal: { navn: "salen", sier: "Salen", x: 150, y: 70, side: 1 },
    hals: { navn: "halsen", sier: "Halsen", x: 150, y: 170, side: -1 }, baandstav: { navn: "en båndstav", sier: "Båndstavene", x: 158, y: 147, side: 1 }, strenger: { navn: "strengene", sier: "Strengene", x: 150, y: 235, side: 1 },
    lydhull: { navn: "lydhullet", sier: "Lydhullet", x: 150, y: 318, side: 1 }, kropp: { navn: "kroppen", sier: "Kroppen", x: 88, y: 395, side: -1 }, stol: { navn: "stolen", sier: "Stolen", x: 150, y: 392, side: 1 }
  };
  function gitar({ lys = [], merkelapper = [] } = {}) {
    const sv = HB.venstre(), L = k => lys.includes(k) ? " lys" : "";
    const KROPP = "M150 262C116 250 84 268 86 300 88 322 98 326 90 344 60 372 62 446 150 446S240 372 210 344C202 326 212 322 214 300 216 268 184 250 150 262Z";
    let u = `<g data-del="kropp" class="del${L("kropp")}"><path d="${KROPP}" fill="#e7a857" stroke="${INK}" stroke-width="4"/><path d="${KROPP}" fill="none" stroke="#fff" stroke-width="3" opacity=".35" transform="translate(12 28) scale(.92)"/><path d="M168 340C196 336 200 372 176 384 164 376 160 356 168 340Z" fill="#7a4a27" opacity=".55"/></g>`;
    u += `<g data-del="lydhull" class="del${L("lydhull")}"><circle cx="150" cy="318" r="32" fill="#7a4a27"/><circle cx="150" cy="318" r="28.5" fill="none" stroke="#f3cf97" stroke-width="2.6" stroke-dasharray="6 5"/><circle cx="150" cy="318" r="24" fill="#2a1a12" stroke="${INK}" stroke-width="2"/></g>`;
    u += `<g data-del="hode" class="del${L("hode")}"><path d="M130 72L124 14Q150 2 176 14L170 72Z" fill="#a86a3d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
    u += `<g data-del="skruer" class="del${L("skruer")}">${[0, 1, 2].map(i => [-1, 1].map(r => `<rect x="${150 + r * 36 - 9}" y="${17 + i * 17}" width="18" height="10" rx="5" fill="#fff7e6" stroke="${INK}" stroke-width="2.6"/><circle cx="${150 + r * 14}" cy="${22 + i * 17}" r="4" fill="#d9d9e2" stroke="${INK}" stroke-width="1.8"/>`).join("")).join("")}</g>`;
    u += `<g data-del="hals" class="del${L("hals")}"><path d="M133 74H167L170 288H130Z" fill="#5b3a26" stroke="${INK}" stroke-width="3.4"/></g>`;
    const st = []; for (let b = 1; b <= 13; b++) st.push(74 + 316 * (1 - 2 ** (-b / 12)) * 1.02);
    u += `<g data-del="baandstav" class="del${L("baandstav")}">${st.map(y => `<path d="M${132} ${n1(y)}H168" stroke="#d9d9e2" stroke-width="3"/>`).join("")}</g>`;
    [3, 5, 7, 9].forEach(b => { u += `<circle cx="150" cy="${n1((st[b - 1] + (st[b - 2] || 74)) / 2)}" r="3.2" fill="#e9dcc6"/>`; });
    u += `<g data-del="stol" class="del${L("stol")}"><rect x="112" y="386" width="76" height="16" rx="7" fill="#5b3a26" stroke="${INK}" stroke-width="3"/><rect x="122" y="389" width="56" height="4" rx="2" fill="#fff7e6"/></g>`;
    u += `<g data-del="strenger" class="del${L("strenger")}">${[0, 1, 2, 3, 4, 5].map(i => { const x = 136 + i * 5.6, y = [56, 39, 22, 22, 39, 56][i], px = [136, 136, 136, 164, 164, 164][i]; return `<path d="M${px} ${y}L${x} 74V392" fill="none" stroke="${i < 3 ? "#e8c186" : "#f5f6fb"}" stroke-width="${2.6 - i * .28}"/>`; }).join("")}</g>`;
    u += `<g data-del="sal" class="del${L("sal")}"><rect x="130" y="69" width="40" height="8" rx="2" fill="#fff7e6" stroke="${INK}" stroke-width="2.6"/></g>`;
    let t = "";
    merkelapper.forEach(k => { const d = DELER[k], sd = d.side * (sv ? -1 : 1), px = sv ? 300 - d.x : d.x, x = 150 + sd * 92, w = d.sier.length * 9.8 + 20; t += `<path d="M${px} ${d.y}L${x} ${d.y - 6}" stroke="${INK}" stroke-width="3"/><circle cx="${px}" cy="${d.y}" r="5" fill="#ffd23f" stroke="${INK}" stroke-width="2.4"/><rect x="${sd > 0 ? x - 6 : x - w + 6}" y="${d.y - 22}" width="${w}" height="30" rx="15" fill="#ffd23f" stroke="${INK}" stroke-width="2.6"/><text x="${sd > 0 ? x + w / 2 - 6 : x - w / 2 + 6}" y="${d.y - 1}" font-size="17" font-weight="800" text-anchor="middle" fill="${INK}">${d.sier}</text>`; });
    return `<svg class="helgitar" viewBox="-96 0 492 456" role="img" aria-label="En gitar" font-family="'Baloo 2',system-ui,sans-serif"><g${sv ? ' transform="translate(300 0) scale(-1 1)"' : ""}>${u}</g>${t}</svg>`;
  }

  /* ---------- Hendene ---------- */
  // sett "tall": hånda på halsen (1–4). sett "pima": hånda som plukker. Begge ses fra oversiden, slik du ser dem selv.
  function hand({ sett = "tall", lys = [] } = {}) {
    // Venstre hånd sett ovenfra har tommelen til høyre. Tegnes slik, og speiles for den andre hånda eller venstrehendte.
    const snu = (sett === "pima") !== HB.venstre(), X = x => snu ? 260 - x : x;
    const fg = [[52, 118, 40, 62], [92, 100, 86, 26], [134, 98, 136, 14], [176, 108, 184, 34]];   // lillefinger, ringfinger, langfinger, pekefinger: rot og tupp
    const id = sett === "pima" ? ["c", "a", "m", "i", "p"] : ["4", "3", "2", "1", "t"], navn = sett === "pima" ? { p: "p", i: "i", m: "m", a: "a" } : { 1: "1", 2: "2", 3: "3", 4: "4" };
    const fr = sett === "pima" ? { p: "#c9a2ff", i: F[1], m: F[2], a: F[3] } : F;
    const cap = (a, b, c, d, r) => `<path d="M${X(a)} ${b}L${X(c)} ${d}" stroke="${INK}" stroke-width="${r * 2 + 6}" stroke-linecap="round"/><path d="M${X(a)} ${b}L${X(c)} ${d}" stroke="${HUD}" stroke-width="${r * 2}" stroke-linecap="round"/>`;
    let u = "";
    const palm = `M${X(34)} 128C${X(28)} 170 ${X(46)} 214 ${X(66)} 236L${X(162)} 236C${X(182)} 212 ${X(202)} 176 ${X(196)} 122Z`;
    u += `<g class="del${lys.includes(id[4]) ? " lys" : ""}" data-f="${id[4]}">${cap(178, 176, 234, 118, 17)}</g>`;
    u += `<path d="${palm}" fill="${HUD}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
    fg.forEach((q, i) => { u += `<g class="del${lys.includes(id[i]) ? " lys" : ""}" data-f="${id[i]}">${cap(...q, i ? 17 : 14.5)}<path d="M${X(q[2] * .6 + q[0] * .4) - 8} ${q[3] * .55 + q[1] * .45}q8 5 16 0" fill="none" stroke="${HUD2}" stroke-width="2.6" stroke-linecap="round"/></g>`; });
    u += `<path d="${palm}" fill="${HUD}"/><path d="M${X(80)} 142q${snu ? -4 : 4} 14 0 26M${X(122)} 138q${snu ? -4 : 4} 14 0 26" fill="none" stroke="${HUD2}" stroke-width="2.6" stroke-linecap="round"/>`;
    u += `<path d="M${X(58)} 262V232Q${X(114)} 222 ${X(170)} 232V262Z" fill="${sett === "pima" ? "#ff7a5c" : "#1fb5a8"}" stroke="${INK}" stroke-width="4"/>`;
    const alle = [...fg.map((q, i) => [id[i], q[2], q[3]]), [id[4], 234, 118]];
    alle.forEach(([k, x, y]) => { if (navn[k]) u += `<g data-f="${k}" class="fnavn${lys.includes(k) ? " lys" : ""}"><circle cx="${X(x)}" cy="${y}" r="15" fill="${fr[k]}" stroke="${INK}" stroke-width="3"/><text x="${X(x)}" y="${y + 7}" font-size="21" font-weight="800" text-anchor="middle" fill="${INK}">${navn[k]}</text></g>`; });
    return `<svg class="haandsvg" viewBox="0 -8 268 268" role="img" aria-label="En hånd med navn på fingrene" font-family="'Baloo 2',system-ui,sans-serif">${u}</svg>`;
  }

  /* ---------- Reven som spiller ---------- */
  function spiller({ feil = false, lys = "", dyret = ["rev", "#ff8a3c"], farge = "#1fb5a8", pynt } = {}) {
    const sv = HB.venstre(), pels = dyret[1], hel = (d, f, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const o = feil ? 'transform="rotate(15 165 235) translate(8 10)"' : "";
    let u = `<ellipse cx="165" cy="312" rx="120" ry="9" fill="${INK}" opacity=".15"/>`;
    u += `<path d="M112 232L98 308M218 232L232 308M165 236V304" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><rect x="92" y="222" width="146" height="18" rx="9" fill="#a86a3d" stroke="${INK}" stroke-width="3.4"/>`;
    u += hel("M150 216L112 232 108 292", "#3b4a8c", 27) + hel("M184 216L222 232 226 292", "#3b4a8c", 27);
    u += `<path d="M84 306q2-17 22-17 18 0 20 17Z" fill="#ff4f3b" stroke="${INK}" stroke-width="3.2"/><path d="M208 306q2-17 22-17 18 0 20 17Z" fill="#ff4f3b" stroke="${INK}" stroke-width="3.2"/>`;
    u += `<g ${o}>`;
    u += `<path d="M124 134Q165 112 206 134L212 224Q165 238 118 224Z" fill="${farge}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>`;
    u += hel(feil ? "M203 140L238 192 222 236" : "M203 140L250 178 256 150", farge, 21);   // armen til halsen
    u += `<svg x="105" y="22" width="120" height="126" viewBox="0 -2 100 105">${dyr(dyret[0], pels, dyret[2], pynt)}</svg>`;
    // Gitaren på låret, halsen litt oppover (eller hengende når det er feil)
    u += `<g transform="translate(152 196) rotate(${feil ? 108 : 70}) scale(1.62)">${GITARTOPP("#e7a857")}<path d="M0-52V30" stroke="#fff" stroke-width="1.6" opacity=".7"/></g>`;
    u += feil ? `<circle cx="226" cy="230" r="13" fill="${pels}" stroke="${INK}" stroke-width="3.2"/>` : `<circle cx="252" cy="152" r="13" fill="${pels}" stroke="${INK}" stroke-width="3.2"/><path d="M244 146q8-5 15 0" fill="none" stroke="${INK}" stroke-width="2"/>`;
    u += `<g class="slaarm">` + hel("M127 140L88 178 142 190", farge, 21) + `<circle cx="150" cy="193" r="14" fill="${pels}" stroke="${INK}" stroke-width="3.2"/></g></g>`;
    const P = { rygg: [165, 150, 46], laar: [130, 222, 40], hals: [262, 142, 38], fot: [167, 292, 76], skuldre: [165, 134, 60], albue: [92, 172, 30] }[lys];
    if (P) u += `<ellipse class="ring" cx="${P[0]}" cy="${P[1]}" rx="${P[2]}" ry="${lys === "fot" ? 26 : lys === "skuldre" ? 24 : P[2]}" fill="none" stroke="#ffd23f" stroke-width="7"/><ellipse class="ring" cx="${P[0]}" cy="${P[1]}" rx="${P[2]}" ry="${lys === "fot" ? 26 : lys === "skuldre" ? 24 : P[2]}" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
    return `<svg class="spiller" viewBox="0 0 330 324" role="img" aria-label="${feil ? "En rev som sitter krumt med gitaren" : "En rev som sitter rett i ryggen med gitaren"}"><g${sv ? ' transform="translate(330 0) scale(-1 1)"' : ""}>${u}</g></svg>`;
  }

  /* ---------- Stemmeskruen ----------
     side "v": strengene som har skruen på venstre side av hodet (sett forfra). Strengen går på innsiden av
     stiften, så stiften må dreie bort fra den for å stramme. */
  function skrue({ side = "v", retning = "stram", navn = "" } = {}) {
    const mot = (side === "v") === (retning === "stram"), k = side === "v" ? 1 : -1, X = x => 110 + k * (x - 110), ro = retning === "ro";
    return `<svg class="skrue" viewBox="0 0 220 210" role="img" aria-label="${ro ? "Stemmeskrue" : retning === "stram" ? "Stram strengen" : "Slakk strengen"}" font-family="'Baloo 2',system-ui,sans-serif">
      <path d="M${X(62)} 6H${X(214)}V204H${X(80)}Q${X(52)} 110 ${X(62)} 6Z" fill="#a86a3d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="${Math.min(X(8), X(112))}" y="92" width="104" height="11" fill="#d9d9e2" stroke="${INK}" stroke-width="2.6"/>
      <g class="${ro ? "" : "vri"}"><rect x="${Math.min(X(2), X(36))}" y="74" width="34" height="46" rx="14" fill="#fff7e6" stroke="${INK}" stroke-width="3.6"/><path d="M${X(12)} 86h${14 * k}M${X(12)} 97h${14 * k}M${X(12)} 108h${14 * k}" stroke="${INK}" stroke-width="2.4" opacity=".5"/></g>
      <path d="M${X(133)} 98V204" stroke="${INK}" stroke-width="9"/><path class="${ro ? "" : retning === "stram" ? "opp" : "ned"}" d="M${X(133)} 98V204" stroke="#f3cf97" stroke-width="4.5"/>
      <circle cx="${X(112)}" cy="97" r="25" fill="#d9d9e2" stroke="${INK}" stroke-width="3.6"/>
      <g class="${ro ? "" : mot ? "mot" : "med"}" style="transform-origin:${X(112)}px 97px"><circle cx="${X(112)}" cy="97" r="19" fill="none" stroke="#e8c186" stroke-width="5"/><path d="M${X(112)} 82v30" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="${X(112)}" cy="82" r="3.4" fill="#fff"/></g>
      ${ro ? "" : `<g><path d="${mot ? `M${X(112) + 40} 70A44 44 0 1 0 ${X(112) - 6} 141` : `M${X(112) - 40} 70A44 44 0 1 1 ${X(112) + 6} 141`}" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="${mot ? `M${X(112) + 40} 70A44 44 0 1 0 ${X(112) - 6} 141` : `M${X(112) - 40} 70A44 44 0 1 1 ${X(112) + 6} 141`}" fill="none" stroke="${retning === "stram" ? "#1fb5a8" : "#ff7a5c"}" stroke-width="5.5" stroke-linecap="round"/><path d="${mot ? `M${X(112) + 4} 141l-16-14 2 25Z` : `M${X(112) - 4} 141l16-14-2 25Z`}" fill="${retning === "stram" ? "#1fb5a8" : "#ff7a5c"}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/></g>`}
      ${navn ? `<text x="${X(186)}" y="186" font-size="30" font-weight="800" text-anchor="middle" fill="#fff7e6">${navn}</text>` : ""}</svg>`;
  }

  /* ---------- Plekteret i hånda ---------- */
  function plekterhand() {
    const sv = HB.venstre(), hel = (d, w, kl) => `<g class="${kl || ""}"><path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 7}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${HUD}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return `<svg class="plekterhand" viewBox="0 0 330 230" role="img" aria-label="En hånd som holder plekteret"><g${sv ? ' transform="translate(330 0) scale(-1 1)"' : ""}>
      <path d="M-10 60L74 44 88 168-10 190Z" fill="#ff7a5c" stroke="${INK}" stroke-width="4"/>
      ${hel("M126 150Q186 176 162 192L128 190", 30)}${hel("M122 128Q196 150 176 170L136 168", 31)}
      <path d="M72 62Q110 34 146 54 170 100 146 166 104 190 78 160Z" fill="${HUD}" stroke="${INK}" stroke-width="3.6"/>
      ${hel("M134 76Q214 72 226 104 226 130 186 130", 32)}
      <g class="plk"><path d="M262 156C236 150 214 134 212 122 214 108 238 96 250 100 262 108 268 132 262 156Z" fill="#ff4f3b" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/></g>
      <g class="tommel">${hel("M106 98Q160 116 224 118", 33)}<path d="M216 108q16 0 19 10-5 9-18 9" fill="#ffe0c4" stroke="${INK}" stroke-width="2.4"/></g></g></svg>`;
  }

  /* ---------- Halsen i tverrsnitt: buet og flat finger ---------- */
  function tverrsnitt(b) {   // b: 0 = flat (feil), 1 = buet (rett)
    const sv = HB.venstre(), l = (a, c) => a + (c - a) * b, pkt = [[312, 132], [l(300, 304), l(74, 34)], [l(238, 222), l(66, 26)], [l(166, 172), l(82, 84)]];
    const d = "M" + pkt.map(p => p.map(n1).join(" ")).join("L"), hel = (d2, w) => `<path d="${d2}" fill="none" stroke="${INK}" stroke-width="${w + 7}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d2}" fill="none" stroke="${HUD}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const st = [70, 100, 130, 160, 190, 220].map((x, i) => { const tatt = b < .5 && i >= 4, ned = i === 3; return `<circle cx="${x + (ned ? 4 : 0)}" cy="${ned ? 107 : 101}" r="${6.4 - i * .6}" fill="${ned ? F[1] : tatt ? "#ff4f3b" : i < 3 ? "#e8c186" : "#f5f6fb"}" stroke="${INK}" stroke-width="2.4"/>`; }).join("");
    return `<svg class="tverrsnitt" viewBox="0 0 360 236" role="img" aria-label="${b > .5 ? "Finger som er rund og står på tuppen" : "Finger som ligger flatt og tar borti andre strenger"}"><g${sv ? ' transform="translate(360 0) scale(-1 1)"' : ""}>
      ${hel(`M318 138Q316 ${n1(l(178, 214))} ${n1(l(250, 210))} ${n1(l(202, 214))}L${n1(l(236, 148))} ${n1(l(190, 206))}`, 34)}
      <path d="M48 124H242C246 176 200 200 145 200S44 176 48 124Z" fill="#a86a3d" stroke="${INK}" stroke-width="3.6"/><rect x="44" y="110" width="202" height="16" rx="4" fill="#5b3a26" stroke="${INK}" stroke-width="3"/><path d="M46 109H244" stroke="#d9d9e2" stroke-width="5"/>
      ${st}${hel(d, 30)}<circle cx="${n1(pkt[3][0])}" cy="${n1(pkt[3][1] + 4)}" r="13" fill="${F[1]}" stroke="${INK}" stroke-width="3"/><text x="${n1(pkt[3][0])}" y="${n1(pkt[3][1] + 10)}" font-size="17" font-weight="800" text-anchor="middle" fill="${INK}"${sv ? ` transform="translate(${n1(pkt[3][0] * 2)} 0) scale(-1 1)"` : ""}>1</text></g></svg>`;
  }

  return { dyr, figur, REV, merke, medalje, LAAS, stjerne, DELER, gitar, hand, spiller, skrue, plekterhand, tverrsnitt, gitarliten, PYNT };
})();
if (typeof window !== "undefined") window.TEGN = TEGN;
