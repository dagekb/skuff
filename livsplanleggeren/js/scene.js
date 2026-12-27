/* ============================================================
   Landskapet øverst på Livsplanleggeren, Matplan og Pengeplan

   Et fjell med en sti og en liten fjellvandrer som kommer høyere
   for hver ting man gjør. Alt er tegnet med kode her. Fargene
   følger lyset (data-lys fra lilla.js) og årstiden, og på «I dag»
   også været (regn og snø), når stedet er valgt.

   Ligger utenfor det som tegnes på nytt, så figuren kan gå videre
   der den sto. SCENE.sett({ andel, vaer }) flytter figuren (0–1) og
   setter været ("sno", "regn" eller "").
   ============================================================ */
(function () {
  const rolig = matchMedia("(prefers-reduced-motion: reduce)");
  const LYS = {
    morgen: { himmel: ["#cfd0ec", "#f3d9dc", "#fdeed8"], fjell: "#8a83bd", tone: "#f2c9c0", styrke: .16, sky: "#ffffff", sol: "#ffe6b0", vann: "#c3d3ea", straale: .5 },
    dag: { himmel: ["#a9d0f2", "#d3e8f8", "#f4f8f4"], fjell: "#7d93c4", tone: "#dfeefc", styrke: .06, sky: "#ffffff", sol: "#fff0b8", vann: "#9fcbe9", straale: .28 },
    kveld: { himmel: ["#a9a1d8", "#f0a79b", "#ffd9a8"], fjell: "#7b6aa9", tone: "#e98a6f", styrke: .26, sky: "#ffdccb", sol: "#ffcf8a", vann: "#e8b0a6", straale: .42 },
    natt: { himmel: ["#161b45", "#2b3474", "#525da3"], fjell: "#4d5796", tone: "#1c2460", styrke: .7, sky: "#8d97d2", sol: "#f4f1ff", vann: "#39458a", straale: .1 }
  };
  const AAR = {
    vinter: { eng: ["#eef3fb", "#dfe8f5"], gran: ["#4d7f7a", "#39655f"], sno: true },
    var: { eng: ["#cfe3b0", "#b5d59a"], gran: ["#5b9a78", "#43795f"] },
    sommer: { eng: ["#bddb9b", "#9cc887"], gran: ["#4f9270", "#3a7258"] },
    host: { eng: ["#e6d3a0", "#d8bd84"], gran: ["#5f8a63", "#4a6d50"], lauv: true }
  };
  const mnd = new Date().getMonth(), aar = mnd <= 2 || mnd === 11 ? "vinter" : mnd <= 4 ? "var" : mnd <= 7 ? "sommer" : "host";

  const tall = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const bland = (a, b, t) => { const x = tall(a), y = tall(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  let fro = 7;
  const r = () => (fro = (fro * 16807) % 2147483647) / 2147483647;
  const P = (...p) => p.map(q => q.map(n => +n.toFixed(1)).join(",")).join(" ");
  const f = (navn, punkt, ekstra = "") => `<polygon points="${punkt}" style="fill:var(--${navn})" ${ekstra}/>`;

  /* Et fjell med lys side til venstre, skygge til høyre, noen flater og snø på toppen */
  function fjell(x, topp, vb, hb, bunn, lag, sno) {
    const h = bunn - topp, k = [[x, topp], [x + hb * .06, topp + h * .2], [x - hb * .04, topp + h * .42], [x + hb * .1, topp + h * .66], [x + hb * .02, bunn]];
    const v = [[x, topp], [x - vb * .2, topp + h * .25], [x - vb * .42, topp + h * .43], [x - vb * .66, topp + h * .72], [x - vb, bunn]];
    const e = [[x, topp], [x + hb * .24, topp + h * .22], [x + hb * .45, topp + h * .5], [x + hb * .74, topp + h * .74], [x + hb, bunn]];
    let s = f(`f${lag}-lys`, P(...v, ...k.slice().reverse())) + f(`f${lag}-mork`, P(...k, ...e.slice().reverse()));
    s += f(`f${lag}-mid`, P(v[1], k[1], k[2], v[2])) + f(`f${lag}-mid`, P(v[3], [x - vb * .3, topp + h * .62], [x - vb * .12, bunn], v[4]), 'opacity=".55"');
    s += f(`f${lag}-dyp`, P(k[2], e[2], e[3], k[3])) + f(`f${lag}-dyp`, P(k[4], [x + hb * .3, topp + h * .7], [x + hb * .5, bunn]), 'opacity=".6"');
    if (sno) {
      const a = sno;
      const pv = t => [x - vb * .42 * t / .43 * (t < .25 ? .87 : 1), topp + h * t], ph = t => [x + hb * (t < .22 ? t * 1.09 : .24 + (t - .22) * .75), topp + h * t];
      s += f("sno-lys", P([x, topp], pv(a * .5), pv(a), [x - vb * a * .55, topp + h * a * .82], [x - vb * a * .34, topp + h * a * 1.16], [x - vb * a * .08, topp + h * a * .86], k[1][1] < topp + h * a ? k[1] : [x + hb * .03, topp + h * a * .6]));
      s += f("sno-mork", P([x, topp], ph(a * .5), ph(a * .92), [x + hb * a * .62, topp + h * a * .72], [x + hb * a * .42, topp + h * a * 1.12], k[1][1] < topp + h * a ? k[1] : [x + hb * .03, topp + h * a * .6]));
    }
    return s;
  }
  function gran(x, y, s) {
    const e = [];
    for (let i = 0; i < 3; i++) {
      const b = (11 + i * 5) * s, t = y - (62 - i * 15) * s, n = y - (34 - i * 14) * s;
      e.push(f("gran-lys", P([x, t], [x - b, n], [x, n - 3 * s])) + f("gran-mork", P([x, t], [x + b, n], [x, n - 3 * s])));
      if (AAR[aar].sno) e.push(f("eng1", P([x, t], [x - b * .5, t + (n - t) * .52], [x - b * .12, t + (n - t) * .42], [x + b * .42, t + (n - t) * .5]), 'opacity=".95"'));
    }
    return `<rect x="${x - 2 * s}" y="${y - 8 * s}" width="${4 * s}" height="${9 * s}" style="fill:var(--stamme)"/>` + e.reverse().join("");
  }
  const lauv = (x, y, s) => `<rect x="${x - 1.6 * s}" y="${y - 16 * s}" width="${3.2 * s}" height="${17 * s}" style="fill:var(--stamme)"/><ellipse cx="${x}" cy="${y - 28 * s}" rx="${12 * s}" ry="${16 * s}" style="fill:var(--lauv)"/>`;
  const skyen = (x, y, s, k) => `<g class="sc-sky ${k}"><g transform="translate(${x} ${y}) scale(${s})" style="fill:var(--sky)"><ellipse cx="0" cy="0" rx="58" ry="15"/><ellipse cx="-18" cy="-11" rx="25" ry="18"/><ellipse cx="16" cy="-15" rx="29" ry="23"/><ellipse cx="40" cy="-5" rx="22" ry="13"/></g></g>`;
  const fugl = (x, y, s) => `<path d="M${x - 9 * s} ${y - 3 * s}q${5 * s} ${-3 * s} ${9 * s} ${3 * s}q${4 * s} ${-6 * s} ${9 * s} ${-3 * s}" fill="none" style="stroke:var(--strek)" stroke-width="1.7" stroke-linecap="round"/>`;
  const telt = (x, y, s) => f("telt1", P([x, y - 15 * s], [x - 15 * s, y], [x + 3 * s, y])) + f("telt2", P([x, y - 15 * s], [x + 3 * s, y], [x + 17 * s, y]));

  const STI = "M612 352C640 334 716 338 730 318S668 290 676 268S752 256 754 236S700 212 712 192S762 182 764 164S742 142 752 126Q757 114 762 104";

  function hytte(x, y) {
    return `<g transform="translate(${x} ${y})">
      <g class="sc-royk">${[0, 1, 2].map(i => `<circle class="r${i}" cx="58" cy="-54" r="5" style="fill:var(--sky)"/>`).join("")}</g>
      <rect x="53" y="-50" width="9" height="20" style="fill:var(--stein)"/>
      ${f("vegg-mork", P([48, -30], [84, -30], [84, 0], [48, 0]))}${f("vegg", P([0, -26], [24, -48], [48, -26], [48, 0], [0, 0]))}
      ${f("tak", P([24, -53], [66, -53], [90, -27], [50, -25]))}${f("tak-lys", P([24, -53], [-6, -24], [-1, -20], [24, -45], [48, -21], [53, -25]))}
      <rect x="8" y="-21" width="12" height="11" style="fill:var(--vindu)"/><rect x="60" y="-20" width="14" height="10" style="fill:var(--vindu)"/>
      <path d="M14 -21v11M8 -15.5h12M67 -20v10" stroke="#fff" stroke-width="1.3"/><rect x="28" y="-19" width="11" height="19" style="fill:var(--dor)"/>
      <ellipse class="sc-glod" cx="36" cy="0" rx="74" ry="13"/></g>`;
  }
  function vandrer() {
    return `<g class="sc-vandrer"><ellipse cx="0" cy="1" rx="9" ry="2.4" fill="#000" opacity=".16"/><g class="sc-kropp">
      <path class="sc-bein1" d="M-2 -9L-4 0" stroke="#2c3157" stroke-width="3.6" stroke-linecap="round"/><path class="sc-bein2" d="M2 -9L4.500 0" stroke="#2c3157" stroke-width="3.6" stroke-linecap="round"/>
      <rect x="-9.500" y="-21" width="8" height="12" rx="3" fill="#e0a43f"/><rect x="-6" y="-21.500" width="11.500" height="13.500" rx="5" fill="#d9503f"/>
      <path class="sc-arm" d="M3 -18L9 -12" stroke="#d9503f" stroke-width="3.300" stroke-linecap="round"/><path class="sc-stav" d="M9.500 -15L11 1" stroke="#6b4a33" stroke-width="1.300" stroke-linecap="round"/>
      <circle cx="0" cy="-28" r="7.500" fill="#ffe3cd"/><path d="M-7.700 -29.500a7.700 7.700 0 0 1 15.400 0z" fill="#2f6f8f"/><rect x="-8.200" y="-31" width="16.400" height="3.400" rx="1.700" fill="#fff"/><circle cx="0" cy="-37.500" r="2.600" fill="#fff"/>
      <circle cx="1.600" cy="-26.500" r=".95" fill="#2c3157"/><circle cx="5" cy="-26.500" r=".95" fill="#2c3157"/><path d="M1.600 -23.600q1.800 1.600 3.500 0" stroke="#2c3157" stroke-width=".9" fill="none" stroke-linecap="round"/><circle cx="-.3" cy="-24.700" r="1.200" fill="#f5a99b"/>
    </g></g>`;
  }
  /* Brede skjermer: landskapet fortsetter på hver side, som et speilbilde av det i midten (se bredde()) */
  const SIDER = { "sc-side-fjell": ["sc-side-fjell"], "sc-side-eng": ["sc-eng1", "sc-skog", "sc-eng2"] };
  const sider = navn => `<g class="sc-side">${["scale(-1 1)", "translate(2800 0) scale(-1 1)"].map(t => `<g transform="${t}">${SIDER[navn].map(id => `<use href="#${id}"/>`).join("")}</g>`).join("")}</g>`;
  function tegn() {
    const stjerner = Array.from({ length: 70 }, () => `<circle cx="${(r() * 1400).toFixed(0)}" cy="${(r() * 230).toFixed(0)}" r="${(.6 + r() * 1.3).toFixed(1)}" class="b${Math.floor(r() * 3)}"/>`).join("");
    const rad = (n, x0, x1, y, s0, s1) => Array.from({ length: n }, (_, i) => gran(x0 + (x1 - x0) * (i + r() * .7) / n, y + r() * 5, s0 + r() * (s1 - s0))).join("");
    const nedbor = Array.from({ length: 46 }, () => { const x = (r() * 1400).toFixed(0), t = (r() * -9).toFixed(1), v = (6 + r() * 5).toFixed(1), z = 1.4 + r() * 2.1;
      return `<g class="sc-fnugg" style="animation-delay:${t}s;animation-duration:${v}s"><circle cx="${x}" cy="-8" r="${z.toFixed(1)}"/><path d="M${x} -20l-3 15"/></g>`; }).join("");
    return `<svg viewBox="0 0 1400 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id="sc-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--h1)"/><stop offset=".45" style="stop-color:var(--h2)"/><stop offset=".8" style="stop-color:var(--h3)"/></linearGradient>
        <radialGradient id="sc-sol"><stop offset="0" style="stop-color:var(--sol)" stop-opacity=".95"/><stop offset=".3" style="stop-color:var(--sol)" stop-opacity=".45"/><stop offset="1" style="stop-color:var(--sol)" stop-opacity="0"/></radialGradient>
        <linearGradient id="sc-straale" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="sc-dis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--h3)" stop-opacity="0"/><stop offset="1" style="stop-color:var(--h3)" stop-opacity=".9"/></linearGradient></defs>
      <rect x="-1400" y="-400" width="4200" height="402" style="fill:var(--h1)"/><rect x="-1400" width="4200" height="460" fill="url(#sc-himmel)"/>
      <g class="sc-stjerner">${stjerner}</g>${sider("sc-side-fjell")}
      <g class="sc-sol"><circle cx="990" cy="150" r="190" fill="url(#sc-sol)"/><circle cx="990" cy="150" r="27" style="fill:var(--sol)"/></g>
      <g class="sc-maane"><circle cx="1010" cy="112" r="90" fill="url(#sc-sol)" opacity=".45"/><path d="M1024 88a27 27 0 1 0 14 38a22 22 0 0 1 -14 -38z" fill="#fdf8e4"/></g>
      ${skyen(330, 96, 1, "a")}${skyen(905, 70, .8, "b")}${skyen(1210, 128, 1.15, "a")}${skyen(80, 160, .7, "b")}
      <g id="sc-side-fjell"><g opacity=".75">${fjell(60, 190, 190, 230, 352, 1, .24)}${fjell(330, 172, 210, 200, 352, 1, .26)}${fjell(1010, 184, 200, 210, 352, 1, .26)}${fjell(1330, 162, 230, 220, 352, 1, .28)}</g>
      <rect y="250" width="1400" height="105" fill="url(#sc-dis)" opacity=".55"/>
      ${fjell(196, 226, 190, 190, 356, 2, .3)}${fjell(1165, 214, 200, 210, 356, 2, .3)}
      ${fjell(520, 178, 230, 190, 358, 2, .34)}${fjell(925, 170, 200, 220, 358, 2, .34)}
      ${fjell(764, 96, 235, 225, 360, 3, .36)}</g>
      <g class="sc-straaler" fill="url(#sc-straale)"><polygon points="560,-20 640,-20 330,380 170,380"/><polygon points="800,-20 850,-20 640,380 540,380"/><polygon points="1090,-20 1200,-20 960,380 780,380"/></g>
      <rect x="-1400" y="350" width="4200" height="34" style="fill:var(--vann)"/><g stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".5"><path d="M250 366h46M330 374h26M860 366h52M1000 375h34M1120 365h26M520 372h30"/></g>
      <g transform="translate(956 371)"><path d="M-17 0h34l-6 8h-22z" style="fill:var(--vegg)"/><path d="M0 -2v-24l14 22z" fill="#fff" opacity=".92"/><path d="M-2 -4v-16l-10 16z" fill="#fff" opacity=".75"/></g>
      ${sider("sc-side-eng")}<path id="sc-eng1" d="M0 372Q160 352 330 366T640 356Q800 350 880 376T1400 364V460H0z" style="fill:var(--eng1)"/>
      <path d="${STI}" class="sc-sti"/><path d="${STI}" class="sc-sti gaatt"/>
      <g class="sc-flagg" transform="translate(766 97)"><path d="M0 0V-26" stroke="#5a4a63" stroke-width="2" stroke-linecap="round"/><g class="sc-duk"><rect x="1" y="-26" width="19" height="13" fill="#d5463c"/><path d="M8 -26v13M1 -19.500h19" stroke="#fff" stroke-width="4"/><path d="M8 -26v13M1 -19.500h19" stroke="#2b3f7d" stroke-width="1.900"/></g></g>
      <g class="sc-glede">${[[-34, -30], [30, -44], [-20, -56], [46, -18], [-46, -8], [8, -62]].map(([x, y], i) => `<path class="g${i % 3}" transform="translate(${766 + x} ${97 + y})" d="M0 -6L1.600 -1.600L6 0L1.600 1.600L0 6L-1.600 1.600L-6 0L-1.600 -1.600z"/>`).join("")}</g>
      ${vandrer()}
      <g id="sc-skog">${rad(15, 20, 560, 372, .42, .62)}${rad(17, 850, 1390, 374, .42, .62)}</g>
      <g class="sc-fugler">${fugl(858, 118, 1)}${fugl(884, 130, .8)}${fugl(836, 134, .7)}</g>
      <path id="sc-eng2" d="M0 402Q240 372 480 396T960 392T1400 396V460H0z" style="fill:var(--eng2)"/>
      ${AAR[aar].lauv ? lauv(470, 398, 1) + lauv(842, 396, .9) + lauv(1140, 400, 1.1) : ""}
      ${hytte(1010, 402)}${telt(560, 398, .9)}${telt(1200, 404, .8)}
      ${gran(420, 412, 1.15)}${gran(510, 404, .9)}${gran(640, 410, 1.1)}${gran(884, 410, 1.2)}${gran(958, 404, .85)}${gran(1132, 412, 1.1)}${gran(230, 408, 1)}${gran(90, 414, 1.2)}${gran(1290, 412, 1.2)}
      <g class="sc-nedbor">${nedbor}</g>
    </svg>`;
  }

  let el, sti, mann, gaatt, lengde = 0, naa = 0, bilde = 0;
  function farger() {
    if (!el) return;
    const l = LYS[document.documentElement.dataset.lys] || LYS.dag, a = AAR[aar], t = h => bland(h, l.tone, l.styrke), s = (n, v) => el.style.setProperty("--" + n, v);
    l.himmel.forEach((h, i) => s("h" + (i + 1), h));
    [[1, .5], [2, .22], [3, 0]].forEach(([n, d]) => {
      const g = bland(l.fjell, l.himmel[2], d);
      s(`f${n}-lys`, bland(g, "#ffffff", .3)); s(`f${n}-mid`, bland(g, "#ffffff", .15)); s(`f${n}-mork`, g); s(`f${n}-dyp`, bland(g, "#2b2f66", .16));
    });
    s("sno-lys", bland("#ffffff", l.tone, l.styrke * .6)); s("sno-mork", bland(bland("#dfe4f6", l.fjell, .12), l.tone, l.styrke * .6));
    s("eng1", t(a.eng[0])); s("eng2", t(a.eng[1])); s("gran-lys", t(a.gran[0])); s("gran-mork", t(a.gran[1]));
    s("lauv", t("#d98a45")); s("stamme", t("#76563f")); s("sky", l.sky); s("sol", l.sol); s("vann", l.vann);
    s("vegg", t("#c4473a")); s("vegg-mork", t("#a23a30")); s("tak", t(a.sno ? "#f4f7fd" : "#5b5470")); s("tak-lys", t(a.sno ? "#ffffff" : "#6e6685")); s("stein", t("#8d8598")); s("dor", t("#f3e6d2"));
    const m = document.documentElement.dataset.lys; s("vindu", m === "natt" || m === "kveld" ? "#ffd982" : "#dcecf8");
    s("telt1", t("#f2a65a")); s("telt2", t("#d9843c")); s("strek", bland(l.fjell, "#2b2f66", .4)); s("straale", l.straale);
  }
  function plasser(a) {
    if (!sti) return;
    const p = sti.getPointAtLength(lengde * a), q = sti.getPointAtLength(Math.min(lengde, lengde * a + 3)), v = a < 1 && q.x < p.x - .3 ? -1 : 1;
    mann.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${v * 1.02} 1.02)`);
    gaatt.style.strokeDashoffset = (lengde * (1 - a)).toFixed(1);
    el.classList.toggle("paa-toppen", a >= .999);
  }
  function gaa(til) {
    cancelAnimationFrame(bilde);
    if (rolig.matches || document.hidden || Math.abs(til - naa) < .002) { naa = til; el.classList.remove("gaar"); return plasser(til); }
    const fra = naa, t0 = performance.now(), tid = Math.min(3200, 700 + Math.abs(til - fra) * 4200);
    el.classList.add("gaar");
    (function steg(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / tid)), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
      naa = fra + (til - fra) * e; plasser(naa);
      if (k < 1) bilde = requestAnimationFrame(steg); else el.classList.remove("gaar");
    })(t0);
  }
  function start() {
    if (el || !document.body) return;
    el = document.createElement("div"); el.className = "lpl-scene"; el.innerHTML = tegn();
    document.body.appendChild(el);
    sti = el.querySelector(".sc-sti"); mann = el.querySelector(".sc-vandrer");
    // Den delen av stien som er gått: samme prikker, avdekket med en maske laget av stien selv.
    gaatt = document.createElementNS("http://www.w3.org/2000/svg", "path");
    lengde = sti.getTotalLength();
    const maske = document.createElementNS("http://www.w3.org/2000/svg", "mask"); maske.id = "sc-maske"; maske.setAttribute("maskUnits", "userSpaceOnUse"); maske.setAttribute("x", 560); maske.setAttribute("y", 60); maske.setAttribute("width", 260); maske.setAttribute("height", 330);
    gaatt.setAttribute("d", STI); gaatt.setAttribute("fill", "none"); gaatt.setAttribute("stroke", "#fff"); gaatt.setAttribute("stroke-width", "12"); gaatt.style.strokeDasharray = lengde; maske.appendChild(gaatt);
    el.querySelector("defs").appendChild(maske); el.querySelector(".gaatt").setAttribute("mask", "url(#sc-maske)");
    farger(); bredde(); plasser(0); maal();
  }
  // Skjermer som er så brede at fjelltoppen ellers ville havnet utenfor: vis hele høyden, og landskapet på sidene
  const vid = matchMedia("(min-width: 1500px)");
  function bredde() { if (el) { el.classList.toggle("vid", vid.matches); el.firstElementChild.setAttribute("preserveAspectRatio", "xMidYMax " + (vid.matches ? "meet" : "slice")); } }
  vid.addEventListener("change", bredde);
  // Ute av syne: stopp animasjonene, så iPaden slipper å tegne dem.
  function maal() { if (el) el.classList.toggle("ute", scrollY > el.offsetHeight || document.hidden); }
  addEventListener("scroll", maal, { passive: true });
  document.addEventListener("visibilitychange", maal);
  document.addEventListener("lpl-lys", farger);
  window.SCENE = { sett({ andel, vaer }) {
    start();
    if (vaer !== undefined) el.dataset.vaer = vaer || "";
    if (andel != null) gaa(Math.max(0, Math.min(1, andel)));
  } };
  start();
})();
