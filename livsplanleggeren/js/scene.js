/* ============================================================
   Landskapet øverst på Livsplanleggeren, Matplan og Pengeplan

   Et bilde for hvert design (data-design fra lilla.js), der noe skjer
   for hver ting man gjør. Alt er tegnet med kode her:
     fjell, nordlys   en fjellvandrer går opp en sti
     kyst             en seilbåt nærmer seg et fyr
     hage             et tre vokser
     papir, rolig     uten bilde Fargene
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
  // Andre farger i de andre designene. Det som ikke står her, er som i LYS.
  const EGNE = {
    nordlys: {
      morgen: { himmel: ["#c9bdf0", "#e6cdf0", "#fbe3ee"], fjell: "#8a74c8", vann: "#cbbcec" },
      dag: { himmel: ["#c3b4f2", "#dccff8", "#f6eefc"], fjell: "#8b78cf", vann: "#bcaeea", tone: "#efe6ff", styrke: .1 },
      kveld: { himmel: ["#a992e2", "#dea0cf", "#ffcdb6"], fjell: "#7a5cb4", tone: "#c26aa8", vann: "#b983bf" },
      natt: { himmel: ["#160d38", "#2f1d64", "#5b3c94"], fjell: "#4c3a8c", tone: "#1d1146", vann: "#33246c" }
    },
    kyst: {
      morgen: { himmel: ["#bfd9e8", "#f3dfd6", "#fdeeda"], fjell: "#7f9fb2", vann: "#a9cfd6" },
      dag: { himmel: ["#9fd4ee", "#cdeaf5", "#f2f9f5"], fjell: "#7ba3b6", vann: "#62b3c6" },
      kveld: { himmel: ["#7f9cc4", "#f2a58c", "#ffd8a0"], fjell: "#6f7fa4", vann: "#c98f92" },
      natt: { himmel: ["#071d2b", "#12384c", "#2a6478"], fjell: "#2f5b70", tone: "#0a2738", vann: "#174a60" }
    },
    hage: {
      morgen: { himmel: ["#cfe0ea", "#f6e6d8", "#fff3d9"], fjell: "#8fae98" },
      dag: { himmel: ["#a9dcee", "#d9f0ee", "#fbf9e4"], fjell: "#8db498" },
      kveld: { himmel: ["#b0a6cf", "#f3b095", "#ffe0a6"], fjell: "#8d8a7c" },
      natt: { himmel: ["#0f2230", "#1f4247", "#3f6f61"], fjell: "#37604f", tone: "#10262a" }
    }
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
  /* ---------- Det som er felles for bildene ---------- */
  const glimt = (x, y) => `<g class="sc-glede">${[[-34, -30], [30, -44], [-20, -56], [46, -18], [-46, -8], [8, -62]].map(([a, c], i) => `<path class="g${i % 3}" transform="translate(${x + a} ${y + c})" d="M0 -6L1.600 -1.600L6 0L1.600 1.600L0 6L-1.600 1.600L-6 0L-1.600 -1.600z"/>`).join("")}</g>`;
  const hode = lue => `<circle cx="0" cy="-28" r="7.500" fill="#ffe3cd"/>${lue}<circle cx="1.600" cy="-26.500" r=".95" fill="#2c3157"/><circle cx="5" cy="-26.500" r=".95" fill="#2c3157"/><path d="M1.600 -23.600q1.800 1.600 3.500 0" stroke="#2c3157" stroke-width=".9" fill="none" stroke-linecap="round"/><circle cx="-.3" cy="-24.700" r="1.200" fill="#f5a99b"/>`;
  function himmel() {
    const stjerner = Array.from({ length: 70 }, () => `<circle cx="${(r() * 1400).toFixed(0)}" cy="${(r() * 230).toFixed(0)}" r="${(.6 + r() * 1.3).toFixed(1)}" class="b${Math.floor(r() * 3)}"/>`).join("");
    const rad = (n, x0, x1, y, s0, s1) => Array.from({ length: n }, (_, i) => gran(x0 + (x1 - x0) * (i + r() * .7) / n, y + r() * 5, s0 + r() * (s1 - s0))).join("");
    const nedbor = Array.from({ length: 46 }, () => { const x = (r() * 1400).toFixed(0), t = (r() * -9).toFixed(1), v = (6 + r() * 5).toFixed(1), z = 1.4 + r() * 2.1;
      return `<g class="sc-fnugg" style="animation-delay:${t}s;animation-duration:${v}s"><circle cx="${x}" cy="-8" r="${z.toFixed(1)}"/><path d="M${x} -20l-3 15"/></g>`; }).join("");
    const defs = `<defs><linearGradient id="sc-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--h1)"/><stop offset=".45" style="stop-color:var(--h2)"/><stop offset=".8" style="stop-color:var(--h3)"/></linearGradient>
        <radialGradient id="sc-sol"><stop offset="0" style="stop-color:var(--sol)" stop-opacity=".95"/><stop offset=".3" style="stop-color:var(--sol)" stop-opacity=".45"/><stop offset="1" style="stop-color:var(--sol)" stop-opacity="0"/></radialGradient>
        <linearGradient id="sc-straale" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="sc-dis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--h3)" stop-opacity="0"/><stop offset="1" style="stop-color:var(--h3)" stop-opacity=".9"/></linearGradient>
        <linearGradient id="sc-lys-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dffc4" stop-opacity="0"/><stop offset=".55" stop-color="#7dffc4" stop-opacity=".75"/><stop offset="1" stop-color="#b58cff" stop-opacity="0"/></linearGradient>
        <linearGradient id="sc-lys-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d79bff" stop-opacity="0"/><stop offset=".5" stop-color="#d79bff" stop-opacity=".7"/><stop offset="1" stop-color="#7dffc4" stop-opacity="0"/></linearGradient>
        <linearGradient id="sc-fyrlys" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff3b8" stop-opacity=".85"/><stop offset="1" stop-color="#fff3b8" stop-opacity="0"/></linearGradient></defs>`;
    return { nedbor: `<g class="sc-nedbor">${nedbor}</g>`, rad, html: defs + `
      <rect x="-1400" y="-400" width="4200" height="402" style="fill:var(--h1)"/><rect x="-1400" width="4200" height="460" fill="url(#sc-himmel)"/>
      <g class="sc-stjerner">${stjerner}</g>
      <g class="sc-sol"><circle cx="990" cy="150" r="190" fill="url(#sc-sol)"/><circle cx="990" cy="150" r="27" style="fill:var(--sol)"/></g>
      <g class="sc-maane"><circle cx="1010" cy="112" r="90" fill="url(#sc-sol)" opacity=".45"/><path d="M1024 88a27 27 0 1 0 14 38a22 22 0 0 1 -14 -38z" fill="#fdf8e4"/></g>
      ${skyen(330, 96, 1, "a")}${skyen(905, 70, .8, "b")}${skyen(1210, 128, 1.15, "a")}${skyen(80, 160, .7, "b")}` };
  }
  const NORDLYS = `<g class="sc-nordlys"><path class="n1" d="M-400 70Q-150 10 60 74T420 50T800 86T1180 40T1800 80V230Q1500 190 1180 210T800 250T420 214T60 244T-400 220z" fill="url(#sc-lys-g)"/><path class="n2" d="M-400 30Q0 100 300 26T700 60T1100 10T1800 50V170Q1500 130 1100 160T700 190T300 150T-400 180z" fill="url(#sc-lys-l)"/></g>`;
  const ramme = inni => `<svg viewBox="0 0 1400 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${inni}</svg>`;

  /* ---------- Fjell (og Nordlys, som er det samme fjellet i lilla) ---------- */
  function tegnFjell(nordlys) {
    const { html, rad, nedbor } = himmel();
    return ramme(`${html}${nordlys ? NORDLYS : ""}
      ${sider("sc-side-fjell")}<g id="sc-side-fjell"><g opacity=".75">${fjell(60, 190, 190, 230, 352, 1, .24)}${fjell(330, 172, 210, 200, 352, 1, .26)}${fjell(1010, 184, 200, 210, 352, 1, .26)}${fjell(1330, 162, 230, 220, 352, 1, .28)}</g>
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
      ${glimt(766, 97)}
      ${vandrer()}
      <g id="sc-skog">${rad(15, 20, 560, 372, .42, .62)}${rad(17, 850, 1390, 374, .42, .62)}</g>
      <g class="sc-fugler">${fugl(858, 118, 1)}${fugl(884, 130, .8)}${fugl(836, 134, .7)}</g>
      <path id="sc-eng2" d="M0 402Q240 372 480 396T960 392T1400 396V460H0z" style="fill:var(--eng2)"/>
      ${AAR[aar].lauv ? lauv(470, 398, 1) + lauv(842, 396, .9) + lauv(1140, 400, 1.1) : ""}
      ${hytte(1010, 402)}${telt(560, 398, .9)}${telt(1200, 404, .8)}
      ${gran(420, 412, 1.15)}${gran(510, 404, .9)}${gran(640, 410, 1.1)}${gran(884, 410, 1.2)}${gran(958, 404, .85)}${gran(1132, 412, 1.1)}${gran(230, 408, 1)}${gran(90, 414, 1.2)}${gran(1290, 412, 1.2)}
      ${nedbor}`);
  }

  /* ---------- Kyst: seilbåten kommer nærmere fyret ---------- */
  const LED = "M556 404C600 416 640 412 676 402S744 384 790 388S838 396 852 388";
  const bolge = (y, a, l, navn, klasse = "") => { let d = `M-1480 ${y}`; for (let x = -1480; x < 2900; x += l) d += `q${l / 4} ${-a} ${l / 2} 0t${l / 2} 0`; return `<path class="${klasse}" d="${d}V520H-1480z" style="fill:var(--${navn})"/>`; };
  function naust(x, y, s, farge) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M4 0v14M22 0v14M40 0v14" stroke="#5d4a3f" stroke-width="3.500"/><rect x="-6" y="-2" width="58" height="4" style="fill:var(--stein)"/>
      ${f(farge, P([0, -24], [22, -44], [44, -24], [44, -2], [0, -2]))}${f("tak-lys", P([22, -49], [-6, -23], [-1, -19], [22, -40], [45, -19], [50, -23]))}<rect x="15" y="-20" width="14" height="18" style="fill:var(--dor)"/><path d="M22 -20v18" stroke="#8a6f5a" stroke-width="1"/><rect x="18" y="-35" width="8" height="7" style="fill:var(--vindu)"/></g>`;
  }
  const skjaer = (x, y, b, h) => f("berg", P([x - b, y], [x - b * .72, y - h * .5], [x - b * .3, y - h * .85], [x + b * .12, y - h], [x + b * .5, y - h * .7], [x + b * .82, y - h * .3], [x + b, y])) + f("berg-mork", P([x + b * .12, y - h], [x + b * .5, y - h * .7], [x + b * .82, y - h * .3], [x + b, y], [x + b * .2, y])) + f("eng1", P([x - b * .5, y - h * .66], [x - b * .3, y - h * .85], [x + b * .12, y - h], [x + b * .42, y - h * .76], [x + b * .05, y - h * .7]));
  function fyr(x, y) {
    return `<g transform="translate(${x} ${y})"><g class="sc-fyrlys"><path d="M-4 -139L-560 -190V-88z" fill="url(#sc-fyrlys)"/></g>
      ${f("fyr", P([-15, 0], [-10, -118], [10, -118], [15, 0]))}<path d="M-14 -24h28l-1 -24h-26zM-12 -72h24l-1 -24h-22z" style="fill:var(--vegg)"/><path d="M0 -118H10L15 0H3z" fill="#1d2b4a" opacity=".1"/>
      <rect x="-4" y="-16" width="8" height="16" rx="3" style="fill:var(--dor)"/><rect x="-3" y="-62" width="6" height="8" style="fill:var(--vindu)"/>
      <rect x="-15" y="-123" width="30" height="5" style="fill:var(--stein)"/><rect x="-8" y="-141" width="16" height="18" class="sc-lykt"/><path d="M-8 -141v18M0 -141v18M8 -141v18" stroke="#4b5566" stroke-width="1.500"/><path d="M-12 -141L0 -154L12 -141z" style="fill:var(--vegg)"/><circle cx="0" cy="-156" r="2.500" style="fill:var(--vegg)"/><circle class="sc-glo" cx="0" cy="-132" r="24" fill="url(#sc-sol)"/></g>`;
  }
  const baat = () => `<g class="sc-vandrer"><path d="M-46 6q12 -5 24 0t24 0t24 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/><g class="sc-kropp sc-baat">
      <path d="M2 -8V-96" stroke="#7a5a42" stroke-width="3" stroke-linecap="round"/><path d="M6 -92Q46 -52 42 -18H6z" fill="#fffaf0"/><path d="M6 -92Q46 -52 42 -18H26Q30 -56 6 -92z" fill="#e2574b"/><path d="M-3 -82Q-26 -46 -32 -20H-3z" fill="#fff" opacity=".94"/>
      <path d="M2 -96l14 5l-14 5z" fill="#ffc94d"/><g transform="translate(-20 6) scale(.86)">${'<rect x="-6" y="-21.500" width="11.500" height="14" rx="5" fill="#f2b33d"/>'}${hode('<path d="M-7.700 -29.500a7.700 7.700 0 0 1 15.400 0z" fill="#f2b33d"/><path d="M-10 -29.500h20" stroke="#dc9a26" stroke-width="2.600" stroke-linecap="round"/>')}</g>
      <path d="M-42 -10H48Q42 8 28 9H-24Q-38 8 -42 -10z" fill="#c4473a"/><path d="M-42 -10H48L46 -4H-40z" fill="#fff"/></g></g>`;
  const maake = (x, y, s) => `<path d="M${x - 14 * s} ${y - 2 * s}q${7 * s} ${-9 * s} ${14 * s} 0q${7 * s} ${-9 * s} ${14 * s} 0q${-8 * s} ${-3 * s} ${-14 * s} ${4 * s}q${-6 * s} ${-7 * s} ${-14 * s} ${-4 * s}z" style="fill:var(--sky);stroke:var(--strek)" stroke-width=".8"/>`;
  function tegnKyst() {
    const { html, nedbor } = himmel(), sno = AAR[aar].sno ? .3 : 0;
    return ramme(`${html}${sider("sc-side-fjell")}
      <g id="sc-side-fjell"><g opacity=".8">${fjell(70, 268, 210, 190, 352, 1, sno)}${fjell(330, 236, 190, 230, 352, 1, sno)}${fjell(690, 288, 200, 190, 352, 1, sno)}${fjell(1160, 246, 210, 190, 352, 1, sno)}${fjell(1370, 280, 170, 170, 352, 1, sno)}</g>
      <rect y="262" width="1400" height="92" fill="url(#sc-dis)" opacity=".5"/>${fjell(180, 300, 170, 170, 354, 2, sno)}${fjell(530, 312, 150, 150, 354, 2, 0)}${fjell(1270, 296, 190, 180, 354, 2, sno)}</g>
      <rect x="-1400" y="350" width="4200" height="170" style="fill:var(--sjo1)"/><g stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".45"><path d="M150 364h46M330 372h30M560 362h40M700 370h26M1060 364h52M1190 372h30M420 382h26M620 384h34"/></g>
      ${skjaer(1130, 378, 60, 16)}${bolge(378, 3, 90, "sjo2", "sc-bolge1")}
      ${skjaer(906, 404, 92, 36)}${fyr(906, 372)}${skjaer(990, 406, 44, 15)}
      <path d="${LED}" class="sc-sti"/><path d="${LED}" class="sc-sti gaatt"/>
      ${naust(410, 398, 1.05, "vegg")}${naust(472, 402, .95, "naust")}${glimt(860, 330)}${baat()}
      <g class="sc-fugler">${maake(770, 170, 1)}${maake(812, 190, .7)}${maake(700, 200, .8)}</g>
      ${bolge(430, 4, 120, "sjo3", "sc-bolge2")}
      ${sider("sc-side-eng")}<path id="sc-eng1" d="M0 398Q120 372 220 392T400 424Q430 436 440 470H0z" style="fill:var(--berg)"/><path id="sc-eng2" d="M0 392Q110 366 210 386T360 414Q250 410 130 400T0 412z" style="fill:var(--eng1)"/>
      <g id="sc-skog"><path d="M1400 384Q1300 362 1200 388T1050 424Q1020 440 1010 470H1400z" style="fill:var(--berg)"/><path d="M1400 380Q1300 356 1200 382T1080 410Q1200 408 1290 398T1400 404z" style="fill:var(--eng1)"/>${gran(60, 392, .9)}${gran(110, 386, 1.1)}${gran(1330, 384, 1.1)}${gran(1376, 390, .9)}</g>
      ${hytte(1190, 392)}${gran(300, 398, .8)}${gran(1160, 396, .8)}
      ${nedbor}`);
  }

  /* ---------- Hage: treet vokser. Om vinteren er det en gran med lys ---------- */
  const blomst = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-20M0 -7q-7 -1 -9 -8M0 -10q7 -1 9 -8" stroke="#4d8a57" stroke-width="2.200" fill="none" stroke-linecap="round"/><g style="fill:var(--${k})">${[0, 72, 144, 216, 288].map(v => `<ellipse cx="0" cy="-27" rx="4" ry="6" transform="rotate(${v} 0 -21)"/>`).join("")}</g><circle cx="0" cy="-21" r="3.200" fill="#ffd35a"/></g>`;
  function tre() {
    const vinter = AAR[aar].sno, n = 14;
    const pynt = vinter ? [[-10, -54], [12, -72], [-20, -84], [24, -106], [-4, -108], [-30, -128], [14, -136], [-12, -150], [30, -58], [-34, -62], [6, -168], [-14, -184], [10, -200], [0, -222]]
      : [[-46, -112], [40, -120], [-16, -98], [66, -146], [-70, -142], [12, -132], [-36, -158], [44, -172], [-6, -180], [-58, -184], [20, -206], [70, -176], [-26, -212], [4, -156]];
    const krone = vinter ? gran(0, 0, 3.9) : `<path d="M-9 0Q-5 -50 -8 -92L8 -92Q6 -50 11 0z" style="fill:var(--stamme)"/><path d="M-3 -66Q-22 -84 -34 -108M3 -74Q22 -90 34 -116" style="stroke:var(--stamme)" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${[[-52, -134, 44, "krone2"], [52, -138, 44, "krone2"], [0, -122, 46, "krone2"], [-34, -172, 46, "krone1"], [36, -176, 46, "krone1"], [0, -204, 42, "krone1"], [0, -160, 46, "krone1"]].map(([x, y, rr, k]) => `<circle cx="${x}" cy="${y}" r="${rr}" style="fill:var(--${k})"/>`).join("")}`;
    return `<g class="sc-tre"><ellipse cx="0" cy="2" rx="60" ry="8" fill="#000" opacity=".1"/><g class="sc-krone">${krone}${pynt.slice(0, n).map(([x, y], i) => `<g class="sc-pynt" transform="translate(${x} ${y})">${vinter ? `<circle r="9" fill="#ffd982" opacity=".3"/><circle r="4" fill="${["#ffd34d", "#ff8f7a", "#8fd3ff"][i % 3]}"/>`
      : aar === "var" ? `<g fill="#ffd3e2">${[0, 72, 144, 216, 288].map(v => `<circle cx="0" cy="-5" r="4.200" transform="rotate(${v})"/>`).join("")}</g><circle r="2.600" fill="#ffd35a"/>` : `<circle r="8" fill="#d9483b"/><circle cx="-2.500" cy="-2.500" r="2.200" fill="#fff" opacity=".55"/><path d="M0 -8q1 -4 4 -5" stroke="#5a4231" stroke-width="1.800" fill="none"/>`}</g>`).join("")}
      ${vinter ? `<path class="sc-toppstjerne" transform="translate(0 -244)" d="M0 -15L4 -5L15 -4L6.500 3L9.500 14L0 8L-9.500 14L-6.500 3L-15 -4L-4 -5z" fill="#ffd34d"/>` : ""}</g></g>`;
  }
  const gartner = (x, y) => `<g class="sc-gartner" transform="translate(${x} ${y}) scale(1.25)"><ellipse cx="0" cy="1" rx="9" ry="2.400" fill="#000" opacity=".16"/><g class="sc-kropp"><path d="M-2 -9L-3 0M2 -9L3 0" stroke="#3a6b8c" stroke-width="4" stroke-linecap="round"/><rect x="-6" y="-21.500" width="11.500" height="14" rx="5" fill="#3f7fa8"/>
      <g class="sc-kanne"><path d="M3 -17L11 -13" stroke="#ffe3cd" stroke-width="3" stroke-linecap="round"/><path d="M10 -17h10v9h-10zM20 -11l8 -6" fill="#6fa8a0" stroke="#6fa8a0" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path class="sc-draaper" d="M29 -13v3M32 -10v3M28 -6v3" stroke="#7cc4ee" stroke-width="1.700" stroke-linecap="round"/></g>
      ${hode(AAR[aar].sno ? '<path d="M-7.700 -29.500a7.700 7.700 0 0 1 15.400 0z" fill="#2f6f8f"/><rect x="-8.200" y="-31" width="16.400" height="3.400" rx="1.700" fill="#fff"/><circle cx="0" cy="-37.500" r="2.600" fill="#fff"/>' : '<path d="M-6 -31q0 -8 6 -8t6 8z" fill="#ecc777"/><path d="M-12 -30.500h24" stroke="#ecc777" stroke-width="3" stroke-linecap="round"/>')}</g></g>`;
  const sommerfugl = (x, y, k) => `<g transform="translate(${x} ${y})"><g class="sc-vinge" style="fill:var(--${k})"><ellipse cx="-5" cy="-3" rx="5" ry="6"/><ellipse cx="5" cy="-3" rx="5" ry="6"/><ellipse cx="-3.500" cy="4" rx="3.500" ry="4"/><ellipse cx="3.500" cy="4" rx="3.500" ry="4"/></g><path d="M0 -7V6" stroke="#4a3f55" stroke-width="1.600" stroke-linecap="round"/></g>`;
  const gjerde = (x, y, n) => `<g transform="translate(${x} ${y})" style="fill:var(--gjerde)">${Array.from({ length: n }, (_, i) => `<path d="M${i * 17} 0v-26l4.500 -5l4.500 5v26z"/>`).join("")}<rect x="-4" y="-21" width="${n * 17}" height="3.500"/><rect x="-4" y="-10" width="${n * 17}" height="3.500"/></g>`;
  const drivhus = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0V-34L34 -56L68 -34V0z" fill="#e6f7f7" opacity=".78"/><path d="M0 0V-34L34 -56L68 -34V0zM0 -34H68M17 0V-45M34 0V-56M51 0V-45" fill="none" stroke="#fff" stroke-width="2.600" stroke-linejoin="round"/><path d="M8 0q2 -14 8 -16M24 0q-1 -16 4 -22M44 0q0 -18 6 -20M60 0q-4 -10 -2 -16" stroke="#5c9d63" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  function tegnHage() {
    const { html, nedbor } = himmel(), vinter = AAR[aar].sno, busk = (x, y, z) => `<path d="M${x - 2 * z} ${y}v${-20 * z}h${4 * z}v${20 * z}z" style="fill:var(--stamme)"/><ellipse cx="${x}" cy="${y - 28 * z}" rx="${13 * z}" ry="${17 * z}" style="fill:var(--krone2)"/><ellipse cx="${x - 3 * z}" cy="${y - 32 * z}" rx="${9 * z}" ry="${12 * z}" style="fill:var(--krone1)"/>`,
      traer = l => l.map(([x, y, z]) => vinter ? gran(x, y, z * .8) : busk(x, y, z)).join("");
    return ramme(`${html}${sider("sc-side-fjell")}
      <g id="sc-side-fjell"><path d="M0 330Q170 262 360 312T720 296T1080 300T1400 322V460H0z" style="fill:var(--aas1)"/><path d="M0 352Q200 306 420 344T860 330T1230 340T1400 350V460H0z" style="fill:var(--aas2)"/></g>
      <g class="sc-straaler" fill="url(#sc-straale)"><polygon points="800,-20 850,-20 640,380 540,380"/><polygon points="1090,-20 1200,-20 960,380 780,380"/></g>
      ${sider("sc-side-eng")}<path id="sc-eng1" d="M0 378Q180 350 380 372T760 362T1140 374T1400 366V460H0z" style="fill:var(--eng1)"/>
      <g id="sc-skog">${traer([[60, 374, .9], [130, 366, 1.1], [205, 364, .8], [300, 368, 1], [1240, 372, 1], [1310, 370, 1.2], [1376, 368, .9]])}</g>
      ${traer([[430, 374, .7], [1120, 376, .7]])}${gjerde(392, 398, 11)}${gjerde(1100, 400, 11)}${drivhus(1010, 402)}
      <path id="sc-eng2" d="M0 404Q240 380 480 398T960 396T1400 400V460H0z" style="fill:var(--eng2)"/>
      ${glimt(742, 190)}<g transform="translate(742 408)">${tre()}</g>${gartner(652, 410)}
      ${vinter ? "" : `<g class="sc-fugler">${sommerfugl(840, 250, "bl1")}${sommerfugl(620, 300, "bl2")}${sommerfugl(890, 310, "bl3")}</g>
      ${[[560, 416, 1, 1], [584, 420, .8, 2], [606, 417, 1.1, 3], [812, 418, 1.1, 2], [838, 421, .9, 1], [866, 417, 1, 3], [892, 420, .8, 1], [930, 418, 1, 2], [330, 416, 1, 3], [360, 420, 1.1, 1], [480, 418, .9, 2], [1130, 420, 1, 3], [1170, 417, 1.1, 1], [1240, 420, 1, 2]].map(([x, y, z, k]) => blomst(x, y, z, "bl" + k)).join("")}`}
      ${nedbor}`);
  }

  const BILDE = { fjell: { tegn: () => tegnFjell(false), sti: STI, utsnitt: [560, 60, 260, 330] }, nordlys: { tegn: () => tegnFjell(true), sti: STI, utsnitt: [560, 60, 260, 330] },
    kyst: { tegn: tegnKyst, sti: LED, utsnitt: [530, 356, 350, 80] }, hage: { tegn: tegnHage } };
  const design = () => document.documentElement.dataset.design || "fjell";
  let el, sti, mann, treet, gaatt, lengde = 0, naa = 0, bilde = 0, tegnet = "";
  function farger() {
    if (!el) return;
    const lysNaa = document.documentElement.dataset.lys, l = Object.assign({}, LYS[lysNaa] || LYS.dag, (EGNE[design()] || {})[lysNaa]), a = AAR[aar], t = h => bland(h, l.tone, l.styrke), s = (n, v) => el.style.setProperty("--" + n, v);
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
    s("sjo1", bland(l.vann, "#ffffff", lysNaa === "natt" ? .08 : .24)); s("sjo2", l.vann); s("sjo3", bland(l.vann, "#0d4a66", lysNaa === "natt" ? .3 : .2));
    s("berg", bland(bland("#a9a7a6", l.tone, l.styrke), l.fjell, .3)); s("berg-mork", bland(bland("#8a898d", l.tone, l.styrke), l.fjell, .3)); s("fyr", t("#fffdf8")); s("naust", t("#e0a43f"));
    s("aas1", bland(t(a.eng[0]), l.fjell, .42)); s("aas2", bland(t(a.eng[0]), l.fjell, .2)); s("gjerde", t(a.sno ? "#b98f6a" : "#fffaf0"));
    s("krone1", t(a.lauv ? "#e39a4a" : "#7fbd78")); s("krone2", t(a.lauv ? "#c97b38" : "#5f9f64")); s("bl1", t("#f08a9c")); s("bl2", t("#b79fe6")); s("bl3", t("#ffb65c"));
    s("telt1", t("#f2a65a")); s("telt2", t("#d9843c")); s("strek", bland(l.fjell, "#2b2f66", .4)); s("straale", l.straale);
  }
  function plasser(a) {
    el.classList.toggle("paa-toppen", a >= .999);
    if (treet) {
      treet.setAttribute("transform", `scale(${(.3 + .7 * a).toFixed(3)})`);
      treet.querySelectorAll(".sc-pynt").forEach((k, i, l) => { k.style.opacity = a * l.length > i + .4 ? 1 : 0; });
    }
    if (!sti) return;
    const p = sti.getPointAtLength(lengde * a), q = sti.getPointAtLength(Math.min(lengde, lengde * a + 3)), v = a < 1 && q.x < p.x - .3 ? -1 : 1;
    mann.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${v * 1.02} 1.02)`);
    gaatt.style.strokeDashoffset = (lengde * (1 - a)).toFixed(1);
  }
  function gaa(til) {
    cancelAnimationFrame(bilde);
    if (!BILDE[design()] || rolig.matches || document.hidden || Math.abs(til - naa) < .002) { naa = til; el.classList.remove("gaar"); return plasser(til); }
    const fra = naa, t0 = performance.now(), tid = Math.min(3200, 700 + Math.abs(til - fra) * 4200);
    el.classList.add("gaar");
    (function steg(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / tid)), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
      naa = fra + (til - fra) * e; plasser(naa);
      if (k < 1) bilde = requestAnimationFrame(steg); else el.classList.remove("gaar");
    })(t0);
  }
  function start() {
    if (!document.body) return;
    if (!el) { el = document.createElement("div"); el.className = "lpl-scene"; document.body.appendChild(el); }
    const d = design(), b = BILDE[d];
    if (tegnet === d) return;
    tegnet = d; fro = 7; sti = mann = treet = null; el.innerHTML = b ? b.tegn() : "";
    if (!b) return;
    treet = el.querySelector(".sc-tre"); mann = el.querySelector(".sc-vandrer");
    if (b.sti) {
      sti = el.querySelector(".sc-sti");
      // Den delen av stien som er gått: samme prikker, avdekket med en maske laget av stien selv.
      const ny = n => document.createElementNS("http://www.w3.org/2000/svg", n), maske = ny("mask"), [x, y, w, h] = b.utsnitt;
      gaatt = ny("path"); lengde = sti.getTotalLength();
      maske.id = "sc-maske"; Object.entries({ maskUnits: "userSpaceOnUse", x, y, width: w, height: h }).forEach(([k, v]) => maske.setAttribute(k, v));
      gaatt.setAttribute("d", b.sti); gaatt.setAttribute("fill", "none"); gaatt.setAttribute("stroke", "#fff"); gaatt.setAttribute("stroke-width", "12"); gaatt.style.strokeDasharray = lengde; maske.appendChild(gaatt);
      el.querySelector("defs").appendChild(maske); el.querySelector(".gaatt").setAttribute("mask", "url(#sc-maske)");
    }
    farger(); bredde(); plasser(naa); maal();
  }
  // Skjermer som er så brede at fjelltoppen ellers ville havnet utenfor: vis hele høyden, og landskapet på sidene
  const vid = matchMedia("(min-width: 1500px)");
  function bredde() { if (el && el.firstElementChild) { el.classList.toggle("vid", vid.matches); el.firstElementChild.setAttribute("preserveAspectRatio", "xMidYMax " + (vid.matches ? "meet" : "slice")); } }
  vid.addEventListener("change", bredde);
  // Ute av syne: stopp animasjonene, så iPaden slipper å tegne dem.
  function maal() { if (el) el.classList.toggle("ute", scrollY > el.offsetHeight || document.hidden); }
  addEventListener("scroll", maal, { passive: true });
  document.addEventListener("visibilitychange", maal);
  document.addEventListener("lpl-lys", farger);
  document.addEventListener("lpl-design", start);
  window.SCENE = { sett({ andel, vaer }) {
    start();
    if (!el) return;
    if (vaer !== undefined) el.dataset.vaer = vaer || "";
    if (andel != null) gaa(Math.max(0, Math.min(1, andel)));
  } };
  start();
})();
