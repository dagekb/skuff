/* ============================================================
   Tegningene i Fløyteboka

   TEGN.floyte(el, valg)  stor fløyte sett forfra, med et vindu som viser
                          baksiden. Svarer med { sett(grep, {farge, lekk, blink}) }.
   Fløyta er tegnet slik man ser den når noen står foran deg og spiller:
   venstre hånd (øverst) kommer derfor fra HØYRE side av bildet, og hull 7
   ligger litt til venstre, akkurat som på en ekte fløyte og i grepstabellene.
   TEGN.mini(grep)        lite grepsbilde (tommelhullet øverst til venstre)
   TEGN.figur(navn)       Pip (fuglen) og Damp (dragen)
   TEGN.dyr(i)            klistremerke nummer i
   TEGN.medalje(k)        medalje for kapittel k
   ============================================================ */
const TEGN = (() => {
  const INK = "#1d1a2f", TRE = "#fff3da", TRE2 = "#f0d6a4", BRUN = "#9a6236";
  const HUD = "#f6c7a0", HUD2 = "#e9ad80", VEN = "#ff8a5c", HOY = "#4aa3ff";
  const CX = 180, Y = [0, 196, 232, 268, 312, 348, 384, 470], X7 = CX - 9;
  const r1 = n => Math.round(n * 10) / 10;
  const hx = i => i === 7 ? X7 : CX;

  const hull = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><path d="M${x - r * .7} ${y + r * .55}a${r} ${r} 0 0 0 ${r * 1.4} 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".45"/>`;
  // Størrelsen på hull 4 og 5 er det man ser forskjellen på barokk og tysk fløyte på.
  const hullR = (i, system) => i === 4 ? (system === "tysk" ? 9 : 5.8) : i === 5 ? (system === "tysk" ? 5.8 : 9) : 8.4;
  function hullene(system) {
    let u = "";
    for (let i = 1; i <= 5; i++) u += hull(CX, Y[i], hullR(i, system));
    [6, 7].forEach(i => { u += hull(hx(i) - 6.5, Y[i], 6.4) + hull(hx(i) + 7.5, Y[i], 4.4); });
    return u;
  }
  // Selve fløyta: munnstykke, midtstykke og fotstykke som egne grupper, så de kan settes sammen i animasjonen.
  function kropp(system, id = "") {
    return `<g class="del-munn"><path d="M168 16Q180 8 192 16L206 70V138H154V70Z" fill="${TRE}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M168 16Q180 8 192 16L196 32H164Z" fill="${TRE2}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M166 82h28v13h-28z" fill="${INK}"/><path d="M166 95h28l5 21h-38z" fill="${TRE2}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="147" y="130" width="66" height="24" rx="8" fill="${BRUN}" stroke="${INK}" stroke-width="3.5"/><path d="M154 136h52" stroke="#fff" stroke-width="2.5" opacity=".35" stroke-linecap="round"/></g>
      <g class="del-midt"><path d="M156 152H204L201 428H159Z" fill="${TRE}" stroke="${INK}" stroke-width="3.5"/><path d="M165 158l2 262" stroke="#fff" stroke-width="5" opacity=".8" stroke-linecap="round"/></g>
      <g class="del-fot"><path d="M157 440H203L201 500Q203 520 212 540H148Q157 520 159 500Z" fill="${TRE}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="149" y="422" width="62" height="22" rx="8" fill="${BRUN}" stroke="${INK}" stroke-width="3.5"/><path d="M156 428h48" stroke="#fff" stroke-width="2.5" opacity=".35" stroke-linecap="round"/><path d="M150 532h60" stroke="${BRUN}" stroke-width="5"/></g>`;
  }
  // En finger med negl og nummer. dx er retningen hånden kommer fra (1 = høyre side av bildet).
  function finger(i) {
    const f = GREP.FINGRE[i], x = hx(i), y = Y[i], v = i <= 3;
    const spiss = v ? x - 17 : x + 17, rot = i === 7 ? 9 : 0, b = v ? 330 - spiss : spiss - 30;
    const kap = v ? `<rect x="${spiss}" y="${y - 14.5}" width="${b}" height="29" rx="14.5"` : `<rect x="${spiss - b}" y="${y - 14.5}" width="${b}" height="29" rx="14.5"`;
    const nx = v ? spiss + 17 : spiss - 17;
    return `<g class="fi fi${i} ${v ? "fv" : "fh"}" data-f="${i}"><g ${rot ? `transform="rotate(${rot} ${x} ${y})"` : ""}><ellipse class="skygge" cx="${x}" cy="${y + 4}" rx="20" ry="12" fill="#000" opacity="0"/>
      ${kap} fill="${HUD}" stroke="${INK}" stroke-width="3"/><path d="M${v ? nx + 34 : nx - 34} ${y - 9}q${v ? 4 : -4} 9 0 18M${v ? nx + 41 : nx - 41} ${y - 9}q${v ? 4 : -4} 9 0 18" stroke="${HUD2}" stroke-width="2.4" fill="none"/>
      <circle class="ring" cx="${nx}" cy="${y}" r="14" fill="none" stroke="${f.farge}" stroke-width="4" opacity="0"/>
      <circle cx="${nx}" cy="${y}" r="11" fill="${f.farge}" stroke="${INK}" stroke-width="2.4"/><text x="${nx}" y="${y + 5.4}" font-size="15.5" font-weight="800" text-anchor="middle" fill="${INK}" transform="${rot ? `rotate(${-rot} ${nx} ${y})` : ""}">${i}</text></g></g>`;
  }
  function hender() {
    return `<g class="hand-v">${[1, 2, 3].map(finger).join("")}<path d="M310 178Q300 170 316 168H360V300H318Q300 296 306 284Q298 232 310 178Z" fill="${HUD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M342 160h900v148h-900q-7-74 0-148z" fill="${VEN}" stroke="${INK}" stroke-width="3"/></g>
      <g class="hand-h">${[4, 5, 6, 7].map(finger).join("")}<path d="M50 294Q60 286 44 284H0V478H34Q58 474 52 452Q62 372 50 294Z" fill="${HUD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M18 276h-900v210h900z" fill="${HOY}" stroke="${INK}" stroke-width="3"/></g>`;
  }
  // Vinduet med baksiden: her ser man tommelen slik man ser den selv.
  function bakside() {
    const f = GREP.FINGRE[0];
    return `<g class="bak"><rect x="6" y="26" width="116" height="136" rx="20" fill="var(--bakrute,#dff1ff)" stroke="${INK}" stroke-width="3"/>
      <clipPath id="bk"><rect x="7.5" y="27.5" width="113" height="133" rx="18"/></clipPath><g clip-path="url(#bk)">
      <rect x="48" y="24" width="48" height="150" fill="${TRE}" stroke="${INK}" stroke-width="3"/><path d="M57 24v140" stroke="#fff" stroke-width="5" opacity=".8"/>
      ${hull(72, 88, 9)}<g class="bakluft"></g>
      <g class="fi fi0" data-f="0"><g transform="rotate(-14 72 88)"><ellipse class="skygge" cx="72" cy="93" rx="22" ry="14" fill="#000" opacity="0"/><rect x="-40" y="70" width="132" height="37" rx="18.5" fill="${HUD}" stroke="${INK}" stroke-width="3"/><path d="M36 77q-5 11 0 23M28 77q-5 11 0 23" stroke="${HUD2}" stroke-width="2.6" fill="none"/>
      <circle class="ring" cx="72" cy="88.5" r="17" fill="none" stroke="${f.farge}" stroke-width="4" opacity="0"/><circle cx="72" cy="88.5" r="13" fill="${f.farge}" stroke="${INK}" stroke-width="2.4"/><text x="72" y="94" font-size="16" font-weight="800" text-anchor="middle" fill="${INK}" transform="rotate(14 72 88.5)">T</text></g></g></g>
      <text x="64" y="50" font-size="14" font-weight="800" text-anchor="middle" fill="${INK}" stroke="#fff" stroke-width="4" paint-order="stroke">bak</text></g>`;
  }
  // Lufta svinger fra vinduet og ned til det første åpne hullet.
  function bolge(til, amp = 7) {
    let d = `M${CX} 100`; for (let y = 100, k = 0; y < til; y += 13, k++) d += `q${k % 2 ? -amp : amp} ${Math.min(6.5, (til - y) / 2)} 0 ${Math.min(13, til - y)}`;
    return d;
  }
  const pust = (x, y, vei, farge) => [0, 1, 2].map(k => `<circle class="pf p${k} ${vei}" cx="${x}" cy="${y}" r="7" fill="${farge}"/>`).join("");
  let nr = 0;
  function floyte(el, { system = "barokk", bak = true, hender: medHender = true, luft = true, klasse = "" } = {}) {
    const id = ++nr;
    el.innerHTML = `<svg class="floyte ${klasse}" viewBox="0 0 360 556" role="img" aria-label="Blokkfløyte sett forfra" font-family="'Baloo 2',system-ui,sans-serif">
      <g class="kropp">${kropp(system)}</g><g class="luft"></g><g class="hullene">${hullene(system)}</g><g class="ut"></g>${medHender ? hender() : ""}${bak ? bakside().replace(/bk"/g, `bk${id}"`).replace("#bk)", `#bk${id})`) : ""}<g class="lekk"></g></svg>`;
    const svg = el.firstElementChild, q = s => svg.querySelector(s);
    function sett(g, { farge = "#2f8cff", lekk = null, blink = [], blas = luft } = {}) {
      const f = g ? GREP.fingre(g) : [0, 0, 0, 0, 0, 0, 0, 0];
      f.forEach((v, i) => { const e = q(".fi" + i); if (!e) return; e.classList.toggle("oppe", v === 0); e.classList.toggle("halv", v === .5); e.classList.toggle("skjev", lekk === i); e.classList.toggle("blink", blink.includes(i)); });
      const ut = g ? GREP.forsteApne(g) : -1, L = q(".luft"), U = q(".ut"), B = q(".bakluft"), K = q(".lekk");
      const y = lekk !== null && lekk > 0 && lekk < ut ? Y[lekk] : ut === 0 ? 178 : ut === 8 ? 540 : ut > 0 ? Y[ut] : 100;
      L.innerHTML = blas && g ? `<path class="bolge" d="${bolge(y)}" fill="none" stroke="${farge}" stroke-width="5.5" stroke-linecap="round"/>` : "";
      U.innerHTML = blas && g && lekk === null ? (ut === 8 ? pust(CX, 546, "ned", farge) : ut > 0 ? pust(hx(ut), Y[ut], ut <= 3 ? "venstre" : "hoyre", farge) : "") : "";
      if (B) B.innerHTML = blas && g && lekk === null && f[0] < 1 ? pust(72, f[0] ? 78 : 86, "opp", farge) : "";
      K.innerHTML = lekk === null ? "" : (() => { const x = lekk ? hx(lekk) + (lekk <= 3 ? -26 : 26) : 104, yy = lekk ? Y[lekk] : 84, s = lekk && lekk <= 3 ? -1 : 1; return `<g class="pip"><path d="M${x} ${yy - 8}q${10 * s}-8 ${20 * s} 0t${20 * s} 0M${x} ${yy + 3}q${10 * s}-8 ${20 * s} 0t${20 * s} 0" fill="none" stroke="#ff3b30" stroke-width="4" stroke-linecap="round"/><text x="${x + 30 * s}" y="${yy - 20}" font-size="25" font-weight="800" text-anchor="middle" fill="#ff3b30" stroke="#fff" stroke-width="6" paint-order="stroke">PIP!</text></g>`; })();
    }
    return { svg, sett };
  }

  /* ---------- Lite grepsbilde ---------- */
  // Tommelhullet til venstre for hull 1. Fylt = dekket. Halvt fylt = halvt.
  let mnr = 0;
  function mini(g, { h = 62, farge = null, under = false } = {}) {
    const c = farge || "currentColor", f = GREP.fingre(g), w = 26, u = [];
    const o = (x, y, r, v) => v === 1 ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="currentColor" stroke-width="1.2"/>` : v === "h" ? `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--papir,#fff)" stroke="currentColor" stroke-width="1.2"/><path d="M${x - r} ${y}a${r} ${r} 0 0 0 ${2 * r} 0z" fill="${c}"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--papir,#fff)" stroke="currentColor" stroke-width="1.2"/>`;
    u.push(o(4.2, 6, 3.5, g[0]));
    [8, 16.5, 25].forEach((y, i) => u.push(o(14, y, 3.7, g[i + 1])));
    u.push(`<path d="M8 31.2h12" stroke="currentColor" stroke-width="1.2" opacity=".6"/>`);
    [37.4, 45.9].forEach((y, i) => u.push(o(14, y, 3.7, g[i + 4])));
    [[54.4, 6], [63.5, 8]].forEach(([y, k]) => { u.push(o(12, y, 3.2, g[k])); u.push(o(18.6, y, 2.3, g[k + 1])); });
    const ut = `<g class="minig">${u.join("")}</g>`;
    return under ? ut : `<svg class="mini" viewBox="0 0 ${w} 68" width="${r1(h * w / 68)}" height="${h}" aria-hidden="true">${ut}</svg>`;
  }

  /* ---------- Figurene ---------- */
  const oye = (x, y, r = 5) => `<g class="oye"><circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/></g>`;
  const FIG = {
    // Pip: liten gul fugl. blaser = spiss munn med luft.
    pip: (s = "") => `<g class="figur pip-fugl"><ellipse cx="50" cy="58" rx="33" ry="31" fill="#ffd23f" stroke="${INK}" stroke-width="3.5"/><path d="M40 28q-4-14 6-18 0 8 6 8 2-10 10-8-6 6-4 18z" fill="#ff9a1f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="68" rx="20" ry="17" fill="#fff3c4"/><path class="vinge" d="M19 54q-14 8-6 24 12-2 14-14z" fill="#ff9a1f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${oye(41, 50)}${oye(62, 50)}<path d="M46 58h12l-6 9z" fill="#ff6b3d" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="33" cy="60" r="4.5" fill="#ff9aa2" opacity=".8"/><circle cx="70" cy="60" r="4.5" fill="#ff9aa2" opacity=".8"/><path d="M42 88v8m-5 0h9M58 88v8m-5 0h9" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`,
    // Damp: dragen som må lære å blåse forsiktig.
    damp: (s = "") => `<g class="figur damp"><path d="M16 84q-14-4-12-20 8 6 14 4z" fill="#2fb36a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M22 92Q10 60 26 40 40 20 62 26 88 32 88 54 88 66 74 68 80 80 74 92Z" fill="#4fd68a" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M34 92Q30 72 44 64 58 72 58 92Z" fill="#c9f7d8"/><path d="M28 38l-6-14 14 6 2-14 12 12 8-12 6 13" fill="#ff9a1f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${oye(52, 44, 5.5)}${oye(70, 45, 5.5)}<circle cx="80" cy="53" r="2" fill="${INK}"/><circle cx="86" cy="54" r="1.6" fill="${INK}"/><path d="M62 61q9 4 18-1" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="45" cy="56" r="4.5" fill="#ff9aa2" opacity=".8"/></g>`
  };
  const figur = (n, kl = "") => `<svg class="fig ${kl}" viewBox="0 0 100 100" aria-hidden="true">${FIG[n]()}</svg>`;

  /* ---------- Et barn som spiller, sett forfra ---------- */
  // feil: null | "krum" | "skrå" | "hender" (høyre hånd øverst)
  function barn(feil) {
    const krum = feil === "krum", skra = feil === "skrå", bytt = feil === "hender";
    const ov = bytt ? HOY : VEN, ned = bytt ? VEN : HOY;
    return `<g class="barnfig"><path d="M${krum ? 46 : 52} 262Q${krum ? 40 : 50} ${krum ? 176 : 152} 88 ${krum ? 158 : 134}H132Q${krum ? 182 : 170} ${krum ? 176 : 152} 168 262Z" fill="#ffd23f" stroke="${INK}" stroke-width="3.5"/>
      <g ${krum ? `transform="translate(0 26)"` : ""}><rect x="98" y="112" width="24" height="26" rx="8" fill="${HUD2}" stroke="${INK}" stroke-width="3"/><circle cx="110" cy="74" r="43" fill="${HUD}" stroke="${INK}" stroke-width="3.5"/><path d="M66 74Q62 26 110 26T154 74Q144 50 122 50 110 58 96 50 76 54 66 74Z" fill="#7a4a24" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>${oye(94, 72)}${oye(126, 72)}<circle cx="82" cy="86" r="6" fill="#ff9aa2" opacity=".7"/><circle cx="138" cy="86" r="6" fill="#ff9aa2" opacity=".7"/>${feil ? `<path d="M88 60l12 4M132 60l-12 4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` : ""}</g>
      <g transform="${skra ? "rotate(-58 110 98)" : krum ? "translate(0 22)" : ""}"><path d="M103 92h14l3 14v108q0 6 6 12h-32q6-6 6-12V106z" fill="${TRE}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><rect x="99" y="118" width="22" height="8" rx="3" fill="${BRUN}" stroke="${INK}" stroke-width="2.4"/>${[134, 143, 152, 168, 177, 186, 204].map(y => `<circle cx="110" cy="${y}" r="2.6" fill="${INK}"/>`).join("")}</g>
      ${skra ? `<path d="M160 168Q196 150 176 132" fill="none" stroke="${VEN}" stroke-width="20" stroke-linecap="round"/><circle cx="168" cy="136" r="13" fill="${HUD}" stroke="${INK}" stroke-width="3"/><path d="M60 178Q90 210 202 168" fill="none" stroke="${HOY}" stroke-width="18" stroke-linecap="round"/><circle cx="204" cy="160" r="13" fill="${HUD}" stroke="${INK}" stroke-width="3"/>`
        : `<g transform="${krum ? "translate(0 18)" : ""}"><path d="M160 160Q184 186 132 144" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round"/><path d="M160 160Q184 186 132 144" fill="none" stroke="${ov}" stroke-width="19" stroke-linecap="round"/><path d="M60 160Q36 214 88 180" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round"/><path d="M60 160Q36 214 88 180" fill="none" stroke="${ned}" stroke-width="19" stroke-linecap="round"/><ellipse cx="122" cy="143" rx="15" ry="12" fill="${HUD}" stroke="${INK}" stroke-width="3"/><ellipse cx="98" cy="178" rx="15" ry="12" fill="${HUD}" stroke="${INK}" stroke-width="3"/></g>`}</g>`;
  }

  /* ---------- Klistremerker: 17 dyr og seks ting de kan ha på seg ---------- */
  const DYR = [
    ["Katten", "#ffb35c", "spiss", "værhår"], ["Bjørnen", "#b9804e", "rund", "snute"], ["Kaninen", "#f4e9ff", "lang", "tenner"], ["Reven", "#ff7a3d", "spiss", "rev"],
    ["Musa", "#c9ccd8", "stor", "værhår"], ["Pandaen", "#ffffff", "svart", "panda"], ["Frosken", "#6bd16b", "oyne", "bred"], ["Grisen", "#ffb3c7", "slapp", "tryne"],
    ["Ugla", "#a88bd6", "dusk", "nebb"], ["Løven", "#ffc53d", "man", "snute"], ["Hunden", "#d9a05b", "heng", "snute"], ["Pingvinen", "#3d4663", "ingen", "pingvin"],
    ["Elgen", "#a26a3c", "gevir", "mule"], ["Kua", "#ffffff", "horn", "mule"], ["Tigeren", "#ff9a2e", "rund", "striper"], ["Koalaen", "#a9b4c4", "stor", "nese"], ["Dragen", "#58d08c", "pigg", "bred"]];
  const PAA = [["med nisselue", "#e5383b"], ["med krone", "#ffd23f"], ["med sløyfe", "#ff5fa8"], ["med hodetelefoner", "#2f8cff"], ["med festhatt", "#7b61ff"], ["med solbriller", "#1d1a2f"]];
  const BUNN = ["#8fd3ff", "#ffd6a5", "#caffbf", "#ffc6ff", "#fdffb6", "#bdb2ff", "#9bf6ff"];
  function ansikt(d) {
    const [, c, ore, trekk] = d, S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
    const O = { spiss: `<path d="M26 40L22 12 44 28ZM74 40L78 12 56 28Z" fill="${c}" ${S}/>`, rund: `<circle cx="27" cy="29" r="11" fill="${c}" ${S}/><circle cx="73" cy="29" r="11" fill="${c}" ${S}/>`, lang: `<path d="M36 34Q24-2 36 2 46 6 44 32ZM64 34Q76-2 64 2 54 6 56 32Z" fill="${c}" ${S}/><path d="M38 28Q34 10 38 10M62 28Q66 10 62 10" stroke="#ff9ac1" stroke-width="4" stroke-linecap="round" fill="none"/>`,
      stor: `<circle cx="22" cy="32" r="16" fill="${c}" ${S}/><circle cx="78" cy="32" r="16" fill="${c}" ${S}/><circle cx="22" cy="32" r="8" fill="#ffc2d4"/><circle cx="78" cy="32" r="8" fill="#ffc2d4"/>`, svart: `<circle cx="27" cy="28" r="11" fill="${INK}"/><circle cx="73" cy="28" r="11" fill="${INK}"/>`, oyne: `<circle cx="20" cy="38" r="12" fill="${c}" ${S}/><circle cx="80" cy="38" r="12" fill="${c}" ${S}/>`,
      slapp: `<path d="M24 38Q14 18 34 22 42 26 40 34ZM76 38Q86 18 66 22 58 26 60 34Z" fill="#ff9db8" ${S}/>`, dusk: `<path d="M28 34L24 14 44 26ZM72 34L76 14 56 26Z" fill="${c}" ${S}/>`, man: `<path d="${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 6.283, b = a + .262; return `${i ? "L" : "M"}${r1(50 + 44 * Math.cos(a))} ${r1(55 + 42 * Math.sin(a))}L${r1(50 + 35 * Math.cos(b))} ${r1(55 + 34 * Math.sin(b))}`; }).join("")}Z" fill="#c46a1b" ${S}/>`,
      heng: `<path d="M24 34Q4 34 12 62 20 72 28 56ZM76 34Q96 34 88 62 80 72 72 56Z" fill="#9a6236" ${S}/>`, ingen: "", gevir: `<path d="M34 28Q20 24 12 8M22 20L8 22M66 28Q80 24 88 8M78 20L92 22" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M34 28Q20 24 12 8M22 20L8 22M66 28Q80 24 88 8M78 20L92 22" fill="none" stroke="#e8c79a" stroke-width="4.5" stroke-linecap="round"/>`,
      horn: `<path d="M32 28Q20 22 22 10 32 12 40 24ZM68 28Q80 22 78 10 68 12 60 24Z" fill="#f3e3c3" ${S}/><path d="M22 42Q6 38 8 50 18 56 26 50ZM78 42Q94 38 92 50 82 56 74 50Z" fill="#6b5a4c" ${S}/>`, pigg: `<path d="M32 30L30 10 44 22 50 6 56 22 70 10 68 30Z" fill="#ff9a1f" ${S}/>` }[ore];
    const oyne = trekk === "panda" ? `<ellipse cx="36" cy="52" rx="10" ry="12" fill="${INK}"/><ellipse cx="64" cy="52" rx="10" ry="12" fill="${INK}"/><circle cx="37" cy="52" r="4.5" fill="#fff"/><circle cx="63" cy="52" r="4.5" fill="#fff"/><circle cx="37.5" cy="52.5" r="2.4" fill="${INK}"/><circle cx="62.5" cy="52.5" r="2.4" fill="${INK}"/>` : ore === "oyne" ? `<circle cx="35" cy="47" r="10" fill="#fff" stroke="${INK}" stroke-width="2.4"/><circle cx="65" cy="47" r="10" fill="#fff" stroke="${INK}" stroke-width="2.4"/>${oye(36, 48, 5)}${oye(64, 48, 5)}` : trekk === "nebb" ? `<circle cx="36" cy="50" r="12" fill="#fff" stroke="${INK}" stroke-width="2.4"/><circle cx="64" cy="50" r="12" fill="#fff" stroke="${INK}" stroke-width="2.4"/>${oye(37, 51, 5.5)}${oye(63, 51, 5.5)}` : oye(37, 51) + oye(63, 51);
    const smil = `<path d="M42 70q8 7 16 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`, nese = `<path d="M45 61h10l-5 6z" fill="${INK}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    const T = { "værhår": nese + smil + `<path d="M24 62l-14-3M24 68l-13 3M76 62l14-3M76 68l13 3" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`, snute: `<ellipse cx="50" cy="67" rx="16" ry="12" fill="#fff" opacity=".75"/>` + nese + smil, tenner: `<path d="M46 61h8l-4 5z" fill="#ff7aa5"/>` + `<path d="M45 70h10v8h-10zM50 70v8" fill="#fff" stroke="${INK}" stroke-width="2.2"/>`,
      rev: `<path d="M18 60Q34 56 50 74 66 56 82 60 74 88 50 90 26 88 18 60Z" fill="#fff" opacity=".9"/>` + nese + smil, panda: nese + smil, bred: `<path d="M30 66q20 18 40 0" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><circle cx="45" cy="60" r="1.8" fill="${INK}"/><circle cx="55" cy="60" r="1.8" fill="${INK}"/>`,
      tryne: `<ellipse cx="50" cy="66" rx="13" ry="9.5" fill="#ff8fae" stroke="${INK}" stroke-width="2.6"/><circle cx="45" cy="66" r="2.4" fill="${INK}"/><circle cx="55" cy="66" r="2.4" fill="${INK}"/><path d="M42 80q8 5 16 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`, nebb: `<path d="M44 58h12l-6 12z" fill="#ffb02e" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`,
      pingvin: `<path d="M50 40Q30 34 28 56 30 82 50 86 70 82 72 56 70 34 50 40Z" fill="#fff"/>${oye(39, 53)}${oye(61, 53)}<path d="M43 61h14l-7 9z" fill="#ffb02e" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`, mule: `<ellipse cx="50" cy="71" rx="21" ry="13" fill="#e9c6a5" stroke="${INK}" stroke-width="2.6"/><circle cx="42" cy="68" r="2.4" fill="${INK}"/><circle cx="58" cy="68" r="2.4" fill="${INK}"/><path d="M43 76q7 4 14 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
      striper: `<path d="M50 24v12M40 26l3 9M60 26l-3 9M18 58l11 2M20 68l10-1M82 58l-11 2M80 68l-10-1" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` + nese + smil, nese: `<ellipse cx="50" cy="61" rx="7" ry="10" fill="${INK}"/><path d="M42 76q8 6 16 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` }[trekk];
    return O + `<ellipse cx="50" cy="56" rx="35" ry="32" fill="${c}" ${S}/>` + oyne + T + `<circle cx="25" cy="64" r="5" fill="#ff7f8a" opacity=".45"/><circle cx="75" cy="64" r="5" fill="#ff7f8a" opacity=".45"/>`;
  }
  function paa(k) {
    const [, c] = PAA[k], S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
    return [`<path d="M24 32Q30 4 62 4 82 6 88 22L72 30Z" fill="${c}" ${S}/><rect x="20" y="25" width="60" height="11" rx="5.5" fill="#fff" ${S}/><circle cx="89" cy="24" r="6.5" fill="#fff" ${S}/>`, `<path d="M28 32L24 8 38 20 50 4 62 20 76 8 72 32Z" fill="${c}" ${S}/><circle cx="50" cy="24" r="3.4" fill="#e5383b"/>`,
      `<path d="M50 24L30 12Q24 24 30 36ZM50 24L70 12Q76 24 70 36Z" fill="${c}" ${S}/><circle cx="50" cy="24" r="6" fill="${c}" ${S}/>`, `<path d="M16 54Q14 14 50 14T84 54" fill="none" stroke="${INK}" stroke-width="9"/><path d="M16 54Q14 14 50 14T84 54" fill="none" stroke="${c}" stroke-width="4"/><rect x="8" y="46" width="14" height="24" rx="7" fill="${c}" ${S}/><rect x="78" y="46" width="14" height="24" rx="7" fill="${c}" ${S}/>`,
      `<path d="M34 32L52-2 68 30Z" fill="${c}" ${S}/><path d="M42 20l18-4M39 28l24-5" stroke="#ffd23f" stroke-width="4"/><circle cx="52" cy="1" r="5" fill="#ffd23f" ${S}/>`,
      `<path d="M14 46h72" stroke="${INK}" stroke-width="4"/><path d="M22 43h24v10q0 10-12 10T22 53zM54 43h24v10q0 10-12 10T54 53z" fill="#2b2740" ${S}/><path d="M27 48l7 0M59 48l7 0" stroke="#8fd3ff" stroke-width="4" stroke-linecap="round"/>`][k];
  }
  // Den aller siste leksjonen gir gullfløyta.
  const SISTE = 102, GULL = `<circle cx="50" cy="48" r="52" fill="#fff3a8" stroke="#fff" stroke-width="5"/><g transform="rotate(38 50 48)"><path d="M44-2q6-5 12 0l4 18v70l5 14H35l5-14V16z" fill="#ffc83d" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M38 24h24v8H38zM37 76h26v7H37z" fill="#f08a00" stroke="${INK}" stroke-width="2.4"/>${[40, 47, 54, 61, 68].map(y => `<circle cx="50" cy="${y}" r="2.5" fill="${INK}"/>`).join("")}<path d="M44 12h12v5H44z" fill="${INK}"/></g><path d="M16 22l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM84 60l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  const dyrNavn = i => i === SISTE ? "Gullfløyta" : DYR[i % 17][0] + " " + PAA[Math.floor(i / 17) % 6][0];
  const dyr = i => `<svg class="dyr" viewBox="-6 -10 112 112" role="img" aria-label="${dyrNavn(i)}">${i === SISTE ? GULL + "</svg>" : `<circle cx="50" cy="48" r="52" fill="${BUNN[(i * 3 + Math.floor(i / 17)) % 7]}" stroke="#fff" stroke-width="5"/>${ansikt(DYR[i % 17])}${paa(Math.floor(i / 17) % 6)}</svg>`}`;

  /* ---------- Stjerne, medalje, mynt ---------- */
  const stjerne = (paa, s = 26) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.8l-6.3 3.4L7 14.1 1.8 9.2l7.1-.9z" fill="${paa ? "#ffd23f" : "none"}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" ${paa ? "" : `opacity=".45"`}/></svg>`;
  const KFARGE = ["#ff9a1f", "#ff6fb5", "#3cc46b", "#2f8cff", "#9b5cff", "#00b8a9", "#ff4f3b", "#4d7cff", "#f15bb5", "#0b9a6d", "#ffb703"];
  const medalje = (k, paa = true) => `<svg class="medalje" viewBox="0 0 100 120" aria-hidden="true" ${paa ? "" : `opacity=".35"`}><path d="M30 4h18l8 38H40zM70 4H52l-8 38h16z" fill="${paa ? KFARGE[k % 11] : "#bbb"}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="76" r="36" fill="${paa ? "#ffd23f" : "#ccc"}" stroke="${INK}" stroke-width="3.5"/><circle cx="50" cy="76" r="26" fill="${paa ? "#ffe89a" : "#ddd"}" stroke="${INK}" stroke-width="2" stroke-dasharray="3 5"/><text x="50" y="88" font-size="34" font-weight="800" text-anchor="middle" fill="${INK}">${k + 1}</text></svg>`;

  return { INK, TRE, TRE2, BRUN, HUD, HUD2, VEN, HOY, CX, Y, hx, hull, hullR, kropp, floyte, mini, figur, FIG, barn, dyr, dyrNavn, DYR, stjerne, medalje, KFARGE, pust, oye };
})();
window.TEGN = TEGN;
