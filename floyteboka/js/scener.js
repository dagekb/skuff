/* ============================================================
   Scenene: korte animasjoner som forklarer ett steg av gangen.

   SCENE.vis(el, navn, p) tegner scenen og svarer med { stopp(), lyd } der lyd
   er en funksjon som spiller det scenen viser (eller null). Alt som beveger
   seg med tidsur, stoppes i stopp(). Med «redusert bevegelse» står bildene
   stille på det viktigste, og fingrene skifter uten å gli.
   ============================================================ */
const SCENE = (() => {
  const { INK, TRE, BRUN, HUD, HUD2, VEN, HOY } = TEGN;
  const S3 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
  const ro = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const ram = (inn, w = 400, h = 300, bg = "") => `<svg viewBox="0 0 ${w} ${h}" font-family="'Baloo 2',system-ui,sans-serif" role="img" aria-hidden="true">${bg}${inn}</svg>`;
  const himmel = `<rect width="400" height="300" fill="#cdeeff"/><circle cx="345" cy="52" r="26" fill="#ffd23f"/><path d="M0 232Q90 190 190 226T400 214V300H0Z" fill="#8fdc9b"/><path d="M0 262Q120 226 240 258T400 250V300H0Z" fill="#6cc97f"/>`;
  const rom = `<rect width="400" height="300" fill="#fff4dc"/><rect y="236" width="400" height="64" fill="#e7b98a"/><path d="M0 236h400" stroke="${INK}" stroke-width="3"/>`;
  const fig = (n, x, y, s = 1, kl = "") => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${kl}">${TEGN.FIG[n]()}</g></g>`;
  const tx = (x, y, t, st = 20, f = INK, ek = "") => `<text x="${x}" y="${y}" font-size="${st}" font-weight="800" text-anchor="middle" fill="${f}" ${ek}>${t}</text>`;
  const ja = (x, y) => `<g class="sv sv-inn"><circle cx="${x}" cy="${y}" r="24" fill="#27c06a" ${S3}/><path d="M${x - 11} ${y + 1}l8 9 15-19" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const nei = (x, y) => `<g class="sv sv-inn"><circle cx="${x}" cy="${y}" r="24" fill="#ff4f3b" ${S3}/><path d="M${x - 9} ${y - 9}l18 18m0-18l-18 18" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`;
  // Fløyta liggende, munnstykket til venstre.
  const ligg = (y = 150, s = .7, x = 12) => `<g transform="translate(${x} ${y}) rotate(-90) scale(${s}) translate(-180 0)">${TEGN.kropp(sys())}<g class="hull">${Array.from({ length: 5 }, (_, i) => TEGN.hull(180, TEGN.Y[i + 1], TEGN.hullR(i + 1, sys()))).join("")}${[6, 7].map(i => TEGN.hull(TEGN.hx(i) - 6.5, TEGN.Y[i], 6.4) + TEGN.hull(TEGN.hx(i) + 7.5, TEGN.Y[i], 4.4)).join("")}</g></g>`;
  let sys = () => "barokk";
  const vind = (x, y, n, tykk, farge = "#2f8cff", lang = 26) => Array.from({ length: n }, (_, i) => `<path class="sv-vind" style="animation-delay:${i * .22}s" d="M${x} ${y + (i - (n - 1) / 2) * 15}q${lang / 3}-7 ${lang * .66} 0t${lang * .66} 0" fill="none" stroke="${farge}" stroke-width="${tykk}" stroke-linecap="round"/>`).join("");
  const spill = (l, tid = .55, klang = "floyte") => l.forEach((n, i) => LYD.spill(LYD.midi(n) + 12, { klang, naar: i * tid, lengde: tid * .92, styrke: .6 }));

  const V = {};
  /* ---------- Hei, delene, montering, stell ---------- */
  V.hei = (el, p) => {
    const b = p.fig === "begge";
    el.innerHTML = ram(himmel + (b ? fig("pip", 60, 122, 1.25, "sv-hopp") + fig("damp", 210, 104, 1.45) : fig(p.fig || "pip", 126, 88, 1.5, "sv-hopp")) +
      [[60, 70, "#ff4f3b"], [110, 40, "#9b5cff"], [300, 96, "#2f8cff"], [255, 56, "#ff6fb5"]].map(([x, y, c], i) => `<g class="sv sv-hopp" style="animation-delay:${i * .2}s"><ellipse cx="${x}" cy="${y}" rx="9" ry="7" transform="rotate(-20 ${x} ${y})" fill="${c}" ${S3}/><path d="M${x + 8} ${y - 3}v-28q10 2 10 12" fill="none" stroke="${INK}" stroke-width="3.4"/></g>`).join(""));
  };
  V.del = (el, p) => {
    const D = { munn: ["Munnstykket", 62], vindu: ["Vinduet", 74], midt: ["Midtstykket", 214], fot: ["Fotstykket", 352], hull: ["Hullene", 216], bak: ["Tommelhullet er bak", 122] }[p.del];
    el.innerHTML = ram(`<rect width="400" height="300" fill="#eaf7ff"/><g class="d-${p.del}">${ligg(170)}</g>${p.del === "bak" ? `<g class="sv-pek"><rect x="26" y="196" width="196" height="92" rx="18" fill="#fff" ${S3}/><path d="M40 224h168v36H40z" fill="${TRE}" ${S3}/>${TEGN.hull(124, 242, 9)}<path d="M124 242m-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0" fill="none" stroke="#ff4f3b" stroke-width="4"/></g>` : ""}
      <g class="sv-pek"><path d="M${D[1]} 122v-34m-11 22l11 14 11-14" fill="none" stroke="#ff4f3b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>${tx(p.del === "bak" ? 170 : Math.max(118, Math.min(300, D[1])), 70, D[0], 27)}`);
    const v = p.del === "vindu" ? null : el.querySelector({ munn: ".del-munn", midt: ".del-midt", fot: ".del-fot", hull: ".hull" }[p.del] || ".hull");
    if (v && p.del !== "bak") v.classList.add("lys");
  };
  V.monter = el => {
    el.innerHTML = `<style>.mo .del-munn{animation:mo1 3.4s ease-in-out infinite}.mo .del-fot{animation:mo2 3.4s ease-in-out infinite}@keyframes mo1{0%,12%{transform:translateY(-46px)}55%,88%{transform:none}100%{transform:translateY(-46px)}}@keyframes mo2{0%,12%{transform:translateY(46px)}55%,88%{transform:none}100%{transform:translateY(46px)}}</style>` +
      ram(`<rect width="400" height="300" fill="#eaf7ff"/><g class="mo">${ligg(150, .58, 45)}</g><path d="M104 216q26 26 52 0m-3 12l4-13-13-2" fill="none" stroke="#ff4f3b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M262 216q26 26 52 0m-3 12l4-13-13-2" fill="none" stroke="#ff4f3b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${tx(200, 60, "Vri forsiktig sammen", 24)}`);
  };
  V.stell = (el, p) => {
    if (p.hva === "tork") el.innerHTML = `<style>.klut{animation:klut 2.6s ease-in-out infinite}@keyframes klut{0%,8%{transform:translateX(120px)}55%{transform:translateX(-150px)}100%{transform:translateX(120px)}}</style>` + ram(`<rect width="400" height="300" fill="#eaf7ff"/><g class="klut"><path d="M160 150H420" stroke="${BRUN}" stroke-width="8" stroke-linecap="round"/><path d="M120 138q20-10 44 2l4 10-4 10q-24 12-44 2-12-12 0-24z" fill="#9b5cff" ${S3}/></g><rect x="70" y="124" width="230" height="52" rx="8" fill="${TRE}" ${S3} opacity=".88"/>${[110, 140, 170, 205, 235, 265].map(x => TEGN.hull(x, 150, 7)).join("")}${[[92, 216], [150, 230], [210, 214]].map(([x, y]) => `<path class="sv-pek" d="M${x} ${y}q10 14 0 20q-10-6 0-20z" fill="#5bb8ff" stroke="${INK}" stroke-width="2.5"/>`).join("")}${tx(200, 80, "Tørk den inni", 26)}`);
    else if (p.hva === "varm") el.innerHTML = ram(`<rect width="400" height="300" fill="#fff0e2"/>${ligg(160, .6, 40)}<path d="M120 122q46-26 92 0l6 72q-52 26-104 0z" fill="${HUD}" ${S3}/><path d="M138 128v58M160 122v72M184 122v72" stroke="${HUD2}" stroke-width="4" stroke-linecap="round"/>${[90, 170, 250].map((x, i) => `<path class="sv-damp" style="animation-delay:${i * .5}s" d="M${x} 96q-12-14 0-28t0-28" fill="none" stroke="#ff7a3d" stroke-width="6" stroke-linecap="round"/>`).join("")}${tx(200, 262, "Varm fløyta i hendene", 24)}`);
    else el.innerHTML = ram(`<rect width="400" height="300" fill="#eaf7ff"/><path d="M60 120h280v110q0 18-18 18H78q-18 0-18-18z" fill="#3cc46b" ${S3}/><path d="M60 120q140 46 280 0" fill="#7fe0a0" ${S3}/><g class="sv-pek">${ligg(104, .5, 66)}</g><path d="M60 122h280v40H60z" fill="#3cc46b"/><path d="M60 162q140 34 280 0" fill="none" ${S3}/>${tx(200, 214, "FLØYTE", 30, "#fff")}${tx(200, 52, "Ta godt vare på den", 25)}`);
  };
  /* ---------- Holde, hender ---------- */
  V.hold = (el, p) => { el.innerHTML = ram(`${p.feil ? `<rect width="400" height="300" fill="#ffe6e0"/>` : `<rect width="400" height="300" fill="#e2f8ea"/>`}<g transform="translate(78 14) scale(1.08)">${TEGN.barn(p.feil)}</g>${p.feil ? nei(340, 60) : ja(340, 60)}`); };
  V.hender = el => {
    el.innerHTML = ""; const f = TEGN.floyte(el, { system: sys(), luft: false });
    f.svg.insertAdjacentHTML("beforeend", `<g class="sv-pek"><rect x="222" y="104" width="134" height="44" rx="14" fill="${VEN}" ${S3}/>${tx(289, 133, "venstre hånd", 19)}</g><g class="sv-pek"><rect x="4" y="226" width="118" height="44" rx="14" fill="${HOY}" ${S3}/>${tx(63, 255, "høyre hånd", 19)}</g>`);
    return veksle([() => f.sett(GREP._les("0000000000")), () => f.sett(GREP._les("1111000000")), () => f.sett(GREP._les("1111111111"))], 1300);
  };
  function veksle(l, ms) { let i = 0; l[0](); if (l.length < 2) return null; const t = setInterval(() => { i = (i + 1) % l.length; l[i](); }, ms); return () => clearInterval(t); }

  /* ---------- Pusten ---------- */
  V.pust = (el, p) => {
    const skal = splut => `<g transform="translate(262 176)"><path d="M-74 0H74Q70 66 0 66T-74 0Z" fill="#4aa3ff" ${S3}/><ellipse cx="0" cy="0" rx="74" ry="15" fill="#ffb03a" ${S3}/>${splut ? [[-40, -40, -20], [-8, -62, 0], [34, -48, 24], [64, -26, 40]].map(([x, y], i) => `<circle class="sv-pek" style="animation-delay:${i * .13}s;animation-duration:.5s" cx="${x}" cy="${y}" r="${9 - i}" fill="#ffb03a" ${S3}/>`).join("") : `<path d="M-44-2q12-7 24 0t24 0 24 0" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>`}</g>`;
    const damp = [230, 264, 298].map((x, i) => `<path class="sv-damp" style="animation-delay:${i * .6}s" d="M${x} 152q-10-13 0-26t0-26" fill="none" stroke="#9fb6c4" stroke-width="6" stroke-linecap="round"/>`).join("");
    if (p.t === "inn") {
      el.innerHTML = `<style>.mage{animation:mage 6s ease-in-out infinite;transform-box:fill-box;transform-origin:center 60%}@keyframes mage{0%{transform:scale(.72)}38%{transform:scale(1.06)}100%{transform:scale(.72)}}.pti{animation:pti 6s infinite}.ptu{animation:ptu 6s infinite}@keyframes pti{0%,36%{opacity:1}42%,100%{opacity:0}}@keyframes ptu{0%,38%{opacity:0}44%,98%{opacity:1}}</style>` +
        ram(`<rect width="400" height="300" fill="#e6f6ff"/><circle class="mage" cx="200" cy="166" r="100" fill="#a9e0ff" stroke="${INK}" stroke-width="3"/><g class="mage">${fig("pip", 118, 92, 1.6)}</g><g class="pti">${tx(200, 42, "Pust inn … magen blir stor", 23)}</g><g class="ptu">${tx(200, 42, "Pust ut … rolig og lenge", 23)}</g>`);
    } else if (p.t === "lys") {
      el.innerHTML = `<style>.fl{animation:fl 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes fl{0%,100%{transform:rotate(16deg)}50%{transform:rotate(26deg)}}</style>` + ram(rom + fig("pip", 40, 92, 1.4) + vind(178, 178, 2, 4) + `<rect x="288" y="176" width="34" height="78" rx="6" fill="#fff" ${S3}/><path d="M305 176v-12" stroke="${INK}" stroke-width="4"/><path class="fl" d="M305 168q-18-18 0-46 18 28 0 46z" fill="#ffb703" ${S3}/>` + ja(362, 92) + tx(200, 44, "Flammen bøyer seg, men slukker ikke", 20));
    } else {
      const hard = p.t === "hard", d = hard || p.t === "myk";
      el.innerHTML = ram(rom + fig(d ? "damp" : "pip", d ? 22 : 34, d ? 104 : 108, d ? 1.5 : 1.35, hard ? "pip" : "") + (hard ? vind(160, 172, 4, 8, "#ff4f3b", 40) : vind(166, 172, 2, 4)) + skal(hard) + (hard ? "" : damp) + (hard ? nei(356, 48) : ja(356, 48)) + tx(190, 52, hard ? "For hardt!" : "Mykt og jevnt", 26));
    }
  };
  /* ---------- Tungen ---------- */
  // Hodet sett fra siden, åpnet, så man ser at tungespissen tar borti bak tennene.
  V.tunge = (el, p) => {
    const leg = p.t === "legato", st = p.t === "stakkato", tid = st ? .8 : 1.2;
    el.innerHTML = `<style>.tg{animation:${leg ? "tgl 4.8s" : `tg ${tid}s`} ease-in-out infinite;transform-origin:120px 190px}@keyframes tg{0%,22%{transform:rotate(-11deg)}40%,88%{transform:rotate(5deg)}100%{transform:rotate(-11deg)}}@keyframes tgl{0%,5%{transform:rotate(-11deg)}10%,96%{transform:rotate(5deg)}100%{transform:rotate(-11deg)}}
      .du{animation:${leg ? "dul 4.8s" : `du ${tid}s`} infinite}@keyframes du{0%,22%{opacity:0;transform:scale(.6)}34%,80%{opacity:1;transform:none}100%{opacity:0}}@keyframes dul{0%,5%{opacity:0;transform:scale(.6)}10%,94%{opacity:1;transform:none}100%{opacity:0}}
      .bnd{animation:bnd 4.8s linear infinite}@keyframes bnd{to{transform:translateX(-192px)}}</style>` +
      ram(`<rect width="400" height="300" fill="#eef6ff"/><path d="M34 214Q10 96 92 44 166 6 214 60 226 82 222 104L240 128Q242 138 226 140L224 152 236 160 224 170 228 188Q226 216 176 216L160 246H70Z" fill="${HUD}" ${S3}/><path d="M104 172Q112 134 160 134H224V152L236 160 224 170 212 196Q150 214 112 200Z" fill="#b3454d"/><path d="M212 136h11v18h-11zM210 174h11v16h-11z" fill="#fff" stroke="${INK}" stroke-width="2"/><g class="tg"><path d="M108 198Q104 164 150 162 190 158 214 158 216 172 196 178 150 196 108 198Z" fill="#ff8fa0" ${S3}/></g>
      <path d="M226 150h64v20h-64q-6-10 0-20z" fill="${TRE}" ${S3}/><path d="M290 142h110v36H290z" fill="${TRE}" ${S3}/><path d="M306 146h22v12h-22z" fill="${INK}"/><g class="du">${vind(232, 160, 1, 5, "#2f8cff", 40)}${tx(312, 116, leg ? "duuuuuu" : st ? "dut!" : "duuu", leg ? 29 : 34, "#2f8cff", 'class="sv"')}</g>${TEGN.oye(176, 88, 8)}<path d="M160 66q14-9 28 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <g transform="translate(0 236)"><clipPath id="tbc"><rect x="196" y="0" width="190" height="50" rx="12"/></clipPath><rect x="196" y="0" width="190" height="50" rx="12" fill="#fff" ${S3}/><g clip-path="url(#tbc)"><g class="bnd">${Array.from({ length: 9 }, (_, i) => leg ? `<rect x="${200 + i * 48 - 1}" y="14" width="${i % 4 === 3 ? 42 : 50}" height="22" rx="${i % 4 === 3 || i % 4 === 0 ? 8 : 0}" fill="${["#ff6fb5", "#9b5cff", "#2f8cff", "#3cc46b"][i % 4]}"/>` : `<rect x="${200 + i * 48}" y="14" width="${st ? 16 : 40}" height="22" rx="8" fill="${["#ff6fb5", "#9b5cff", "#2f8cff", "#3cc46b"][i % 4]}"/>`).join("")}</g></g></g>`);
    return { lyd: () => { const l = ["B4", "A4", "G4", "A4"]; leg ? spillBue(l, .5) : l.forEach((n, i) => LYD.spill(LYD.midi(n) + 12, { klang: "floyte", naar: i * .5, lengde: st ? .14 : .44, styrke: .6 })); } };
  };
  // Bundne toner: hver tone overlapper så vidt den neste, så det ikke blir noe nytt anslag i hullet mellom dem.
  const spillBue = (l, tid) => l.forEach((n, i) => LYD.spill(LYD.midi(n) + 12, { klang: "floyte", naar: i * tid, lengde: tid + (i < l.length - 1 ? .06 : 0), styrke: .55 }));

  /* ---------- Grep ---------- */
  const skilt = (svg, n, x = 296, y = 60) => svg.insertAdjacentHTML("beforeend", `<g class="skilt"><rect x="${x - 40}" y="${y - 44}" width="80" height="80" rx="22" fill="${GREP.farge(n)}" ${S3}/>${tx(x, y + 13, GREP.tekst(n), 44, GREP.morkFarge(n) ? "#fff" : INK)}${GREP.hoyde(n) ? tx(x, y + 58, GREP.hoyde(n) > 1 ? "høyest" : "høy", 19, INK, 'stroke="#fff" stroke-width="5" paint-order="stroke"') : ["C", "D"].includes(GREP.tekst(n)) ? tx(x, y + 58, "lav", 19, INK, 'stroke="#fff" stroke-width="5" paint-order="stroke"') : ""}</g>`);
  V.grep = (el, p) => {
    const g = GREP.grep(p.n, sys()), f = TEGN.floyte(el, { system: sys() }), ut = GREP._les("0000000000"), F = GREP.fingre(g), med = F.map((v, i) => v ? i : -1).filter(i => i >= 0);
    skilt(f.svg, p.n);
    if (ro()) { f.sett(g, { farge: GREP.farge(p.n) }); return { lyd: () => spill([p.n], 1.6) }; }
    // Fingrene legger seg på én etter én, og lufta kommer når alle er på plass.
    let k = 0, t = null;
    const runde = () => {
      if (k > med.length) { k = 0; t = setTimeout(runde, 3600); f.sett(g, { farge: GREP.farge(p.n) }); return; }
      const nu = F.map((v, i) => med.slice(0, k).includes(i) ? v : 0);
      f.sett(k ? GREP.fraFingre(nu) : ut, { blas: false, blink: k ? [med[k - 1]] : [] }); k++; t = setTimeout(runde, k === 1 ? 500 : 520);
    };
    runde();
    return { stopp: () => clearTimeout(t), lyd: () => spill([p.n], 1.6) };
  };
  V.bytte = (el, p) => {
    const a = GREP.grep(p.a, sys()), b = GREP.grep(p.b, sys()), f = TEGN.floyte(el, { system: sys() }), bl = GREP.endring(a, b).map(e => e.f);
    f.svg.insertAdjacentHTML("beforeend", `<g class="by"></g>`);
    const G = f.svg.querySelector(".by"), vis = (n, g, andre) => () => {
      f.sett(g, { farge: GREP.farge(n), blink: bl });
      G.innerHTML = [p.a, p.b].map((x, i) => { const paa = x === n, xx = 252 + i * 74; return `<g opacity="${paa ? 1 : .35}"><rect x="${xx - 32}" y="${paa ? 16 : 24}" width="64" height="64" rx="18" fill="${GREP.farge(x)}" ${S3}/>${tx(xx, paa ? 60 : 68, GREP.tekst(x), 34, GREP.morkFarge(x) ? "#fff" : INK)}</g>`; }).join("");
    };
    const st = veksle([vis(p.a, a), vis(p.b, b)], 1700);
    return { stopp: st, lyd: () => spill([p.a, p.b, p.a, p.b], .6) };
  };
  V.pip = (el, p) => {
    const g = GREP.grep(p.n, sys()), f = TEGN.floyte(el, { system: sys() });
    f.svg.insertAdjacentHTML("beforeend", `<g class="by"></g>`); const G = f.svg.querySelector(".by");
    const st = veksle([() => { f.sett(g, { farge: "#ff3b30", lekk: p.f, blink: [p.f] }); G.innerHTML = nei(300, 50); }, () => { f.sett(g, { farge: GREP.farge(p.n) }); G.innerHTML = ja(300, 50); }], 2000);
    return { stopp: st, lyd: () => { LYD.spill(LYD.midi(p.n) + 12 + 19, { klang: "floyte", lengde: .35, styrke: .35 }); LYD.spill(LYD.midi(p.n) + 12, { klang: "floyte", naar: .7, lengde: 1.2, styrke: .6 }); } };
  };
  V.tommel = (el, p) => {
    el.innerHTML = `<style>.tm{transition:transform .5s cubic-bezier(.3,1.3,.5,1)}.tm.h{transform:translate(-10px,26px)}</style>` + ram(`<rect width="400" height="300" fill="#dff1ff"/><rect x="150" y="-10" width="150" height="330" fill="${TRE}" stroke="${INK}" stroke-width="4"/><path d="M172-6v320" stroke="#fff" stroke-width="12" opacity=".8"/>${TEGN.hull(225, 128, 32)}<g class="mne" opacity="0">${TEGN.pust(236, 100, "opp", "#ffb703")}</g><g class="tm"><g transform="rotate(-14 225 132)"><rect x="-90" y="80" width="372" height="104" rx="52" fill="${HUD}" stroke="${INK}" stroke-width="4"/><path d="M232 90q46 4 46 42t-46 42q-20-42 0-84z" fill="#ffe3d0" stroke="${INK}" stroke-width="3"/><path d="M92 92q-14 40 0 80M72 92q-14 40 0 80" stroke="${HUD2}" stroke-width="5" fill="none"/></g></g><rect x="250" y="246" width="140" height="42" rx="14" fill="#fff" ${S3}/><g class="tk"></g>`);
    const q = s => el.querySelector(s), sett = h => () => { q(".tm").classList.toggle("h", h); q(".mne").setAttribute("opacity", h ? 1 : 0); q(".tk").innerHTML = tx(320, 275, h ? "halvt: høy E" : "helt: lav E", 20); };
    return { stopp: veksle([sett(false), sett(true)], 1900), lyd: () => spill(["E4", "E5"], .9) };
  };
  V.system = el => {
    const hol = (x, s, navn, bok) => `<g><rect x="${x}" y="58" width="172" height="196" rx="24" fill="#fff" ${S3}/><rect x="${x + 54}" y="60" width="64" height="192" fill="${TRE}" ${S3}/>${[3, 4, 5, 6].map((i, k) => { const y = 88 + k * 46, xx = x + 86; return i === 6 ? TEGN.hull(xx - 8, y, 9) + TEGN.hull(xx + 11, y, 6) : TEGN.hull(xx, y, i === 3 ? 12 : TEGN.hullR(i, s) * 1.45); }).join("")}${[3, 4, 5, 6].map((i, k) => tx(x + 34, 95 + k * 46, i, 20)).join("")}<g class="lys"><circle cx="${x + 86}" cy="${88 + (s === "tysk" ? 2 : 1) * 46}" r="21" fill="none" stroke="#ff4f3b" stroke-width="5"/></g>${tx(x + 86, 40, navn, 27)}<circle cx="${x + 146}" cy="${84}" r="19" fill="#ffd23f" ${S3}/>${tx(x + 146, 93, bok, 25)}</g>`;
    el.innerHTML = ram(`<rect width="400" height="300" fill="#eaf7ff"/>${hol(16, "barokk", "Barokk", "B")}${hol(212, "tysk", "Tysk", "G")}${tx(102, 284, "hull 4 er lite", 19)}${tx(298, 284, "hull 5 er lite", 19)}`);
  };

  /* ---------- Noter, lengde og takt ---------- */
  // Få noter fyller ikke hele notelinjen. Utsnittet legges tett rundt dem, så de blir store og står i midten.
  function beskjaer(el, maksH, taktart = true) {
    const v = el.querySelector("svg.noteark"); if (!v) return;
    if (!taktart) v.querySelectorAll("text").forEach(x => { if (/^\d+$/.test(x.textContent.trim())) x.remove(); });
    let b; try { b = v.getBBox(); } catch (e) { return; } if (!b.width) return;
    v.setAttribute("viewBox", `${b.x - 6} ${b.y - 6} ${b.width + 12} ${b.height + 12}`); v.style.cssText = `display:block;margin:0 auto;width:100%;max-width:none;height:auto;max-height:${maksH}px`;
  }
  const noteark = (el, noter, valg = {}) => {
    el.innerHTML = `<div style="padding:22px 14px 14px;min-height:250px;display:grid;align-items:center"><div class="na"></div></div>`;
    const ark = NOTER.vis(el.querySelector(".na"), { noter: noter.join(" "), takt: valg.takt || "4/4", toneart: valg.toneart }, { bredde: 340, skala: 1.35, farge: n => n.n[0] ? GREP.noteFarge(n.n[0]) : null, under: noter.map(x => { const n = x.split(":")[0]; return n === "r" ? "" : GREP.tekst(n); }) });
    beskjaer(el, 230); return ark;
  };
  V.note = (el, p) => {
    const ark = noteark(el, p.n.map(x => /:/.test(x) ? x : x + ":" + (p.n.length === 1 ? 4 : 1)), p); let i = 0;
    const t = setInterval(() => { ark.marker(null); ark.marker(i % p.n.length, "lyser"); el.querySelectorAll(".nt").forEach((g, k) => g.style.filter = k === i % p.n.length ? "drop-shadow(0 0 7px #ffb703)" : ""); i++; }, 700);
    return { stopp: () => { clearInterval(t); ark.stopp(); }, lyd: () => spill(p.n.map(x => x.split(":")[0]), p.n.length === 1 ? 1.6 : .55) };
  };
  // En ball som hopper ett hopp per slag, over en stripe som er så lang som tonen varer.
  V.lengde = (el, p) => {
    const tot = p.d.reduce((s, d) => s + Math.abs(d), 0), W = 344, sl = W / tot; let x = 28, u = "", nt = "";
    const navn = { 4: "4 slag", 3: "3 slag", 2: "2 slag", 1: "1", .5: "½", 1.5: "1½" };
    p.d.forEach((d, i) => { const w = Math.abs(d) * sl, c = ["#ff6fb5", "#9b5cff", "#2f8cff", "#3cc46b", "#ff9a1f", "#00b8a9", "#ffd23f", "#ff4f3b"][i % 8]; u += d < 0 ? `<rect x="${x + 2}" y="200" width="${w - 4}" height="44" rx="12" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="7 7"/>${tx(x + w / 2, 230, "hysj", w > 60 ? 21 : 16)}` : `<rect x="${x + 2}" y="200" width="${w - 4}" height="44" rx="12" fill="${c}" ${S3}/>${tx(x + w / 2, 230, navn[Math.abs(d)] || "", 20)}`; x += w; });
    const N = Math.round(tot), hopp = Array.from({ length: N + 1 }, (_, i) => { const a = i / N * 100, b = 28 + sl * i; return `${a.toFixed(2)}%{transform:translate(${b.toFixed(1)}px,176px)}` + (i < N ? `${((i + .5) / N * 100).toFixed(2)}%{transform:translate(${(b + sl / 2).toFixed(1)}px,128px)}` : ""); }).join("");
    el.innerHTML = `<style>.ball{animation:ball${N} ${N * .7}s linear infinite}@keyframes ball${N}{${hopp}}</style>` + ram(`<rect width="400" height="300" fill="#fff8e8"/>${u}${Array.from({ length: N }, (_, i) => tx(28 + sl * (i + .5), 274, i % (p.takt || 4) + 1, 21)).join("")}<g class="ball"><circle r="16" fill="#ff6b3d" ${S3}/></g><foreignObject x="0" y="0" width="400" height="118"><div xmlns="http://www.w3.org/1999/xhtml" class="nl" style="padding:4px 20px;--note:${INK};--papir:#fff8e8"></div></foreignObject>`);
    const ark = NOTER.vis(el.querySelector(".nl"), { noter: p.d.map(d => (d < 0 ? "r" : p.n || "B4") + ":" + Math.abs(d)).join(" "), takt: (p.takt || 4) + "/4" }, { bredde: 360, skala: 1.05 });
    return { stopp: () => ark.stopp(), lyd: () => { let t = 0; p.d.forEach(d => { if (d > 0) LYD.spill(LYD.midi(p.n || "B4") + 12, { klang: "floyte", naar: t, lengde: d * .6 - .06, styrke: .6 }); t += Math.abs(d) * .6; }); for (let i = 0; i < N; i++) LYD.klikk(i % (p.takt || 4) === 0, i * .6); } };
  };
  V.takt = (el, p) => {
    const n = p.t || 4;
    el.innerHTML = `<style>.tl{animation:tl${n} ${n * .7}s infinite}@keyframes tl${n}{0%{transform:scale(1.35)}${(70 / n).toFixed(0)}%,100%{transform:none}}</style>` + ram(himmel + Array.from({ length: n }, (_, i) => { const x = 200 + (i - (n - 1) / 2) * 86; return `<g class="sv tl" style="animation-delay:${i * .7}s"><circle cx="${x}" cy="150" r="${i ? 30 : 39}" fill="${i ? "#fff" : "#ff6b3d"}" ${S3}/>${tx(x, i ? 160 : 163, i + 1, i ? 30 : 40)}</g>`; }).join("") + tx(200, 66, n === 4 ? "EN to tre fire" : "EN to tre", 31));
    return { lyd: () => { for (let i = 0; i < n * 2; i++) LYD.klikk(i % n === 0, i * .55); } };
  };
  V.skala = (el, p) => {
    const l = p.n, W = 372 / l.length, st = Math.min(24, 150 / l.length), ned = LYD.midi(l[0]) > LYD.midi(l[l.length - 1]), h = i => 236 - (ned ? l.length - 1 - i : i) * st;
    const tid = l.length * .45, kf = l.map((n, i) => { const x = 14 + W * i + W / 2, a = i / l.length * 100; return `${a.toFixed(1)}%,${(a + 55 / l.length).toFixed(1)}%{transform:translate(${x.toFixed(1)}px,${h(i)}px)}`; }).join("") + `100%{transform:translate(${(14 + W * l.length - W / 2).toFixed(1)}px,${h(l.length - 1)}px)}`;
    el.innerHTML = `<style>.hp${l.length}${ned ? "n" : ""}{animation:hp${l.length}${ned ? "n" : ""} ${tid + 1}s ease-in-out infinite}@keyframes hp${l.length}${ned ? "n" : ""}{${kf}}</style>` + ram(`<rect width="400" height="300" fill="#e4f5ff"/>` + l.map((n, i) => `<rect x="${14 + W * i}" y="${h(i)}" width="${W}" height="${300 - h(i)}" fill="${GREP.farge(n)}" ${S3}/>${tx(14 + W * i + W / 2, h(i) + 25, GREP.tekst(n), Math.min(23, W * .62), GREP.morkFarge(n) ? "#fff" : INK)}`).join("") + `<g class="hp${l.length}${ned ? "n" : ""}"><g transform="translate(-29 -57) scale(.58)">${TEGN.FIG.pip()}</g></g>`);
    return { lyd: () => spill(l, .42) };
  };

  /* ---------- Uttrykk ---------- */
  V.styrke = (el, p) => {
    const T = { hard: ["For hardt: tonen blir for høy", 52, "damp", 4, 8, "#ff4f3b", 40], svak: ["For svakt: tonen blir for lav", -52, "pip", 1, 3, "#8fa3b5", 20], jevn: ["Akkurat passe", 0, "pip", 2, 5, "#2f8cff", 28] }[p.t];
    el.innerHTML = `<style>.nl${p.t}{animation:nl${p.t} 2.2s ease-in-out infinite;transform-origin:292px 214px}@keyframes nl${p.t}{0%,100%{transform:rotate(${T[1] * .8 - 3}deg)}50%{transform:rotate(${T[1] + 3}deg)}}</style>` + ram(`<rect width="400" height="300" fill="#eef8ff"/>${fig(T[2], 18, 122, T[2] === "damp" ? 1.35 : 1.2, p.t === "hard" ? "pip" : "")}${vind(p.t === "hard" ? 146 : 136, 190, T[3], T[4], T[5], T[6])}<path d="M204 214A88 88 0 0 1 380 214" fill="none" stroke="${INK}" stroke-width="38"/><path d="M204 214A88 88 0 0 1 238 144.500" fill="none" stroke="#8fd3ff" stroke-width="31"/><path d="M241 143A88 88 0 0 1 343 143" fill="none" stroke="#7fe0a0" stroke-width="31"/><path d="M346 145A88 88 0 0 1 380 214" fill="none" stroke="#ffb09c" stroke-width="31"/><g class="nl${p.t}"><path d="M287 214L292 122 297 214Z" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g><circle cx="292" cy="214" r="12" fill="#ffd23f" ${S3}/>${tx(208, 250, "lav", 19)}${tx(378, 250, "høy", 19)}${tx(200, 48, T[0], 24)}${p.t === "jevn" ? ja(362, 74) : ""}`);
    return { lyd: () => LYD.spill(LYD.midi("A4") + 12 + (p.t === "hard" ? .45 : p.t === "svak" ? -.45 : 0), { klang: "floyte", lengde: 1.3, styrke: p.t === "hard" ? .9 : p.t === "svak" ? .3 : .6 }) };
  };
  V.vibrato = el => {
    const b = (y, a, c) => `<path d="M20 ${y}${Array.from({ length: 18 }, (_, i) => `q12 ${i % 2 ? a : -a} 24 0`).join("")}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;
    el.innerHTML = `<style>.vb{animation:vb 1.1s linear infinite}@keyframes vb{to{transform:translateX(-48px)}}</style>` + ram(`<rect width="400" height="300" fill="#f3efff"/>${tx(200, 48, "Rett tone", 23)}<path d="M20 86H380" stroke="#9b5cff" stroke-width="8" stroke-linecap="round"/>${tx(200, 140, "Vibrato: ho, ho, ho i magen", 23)}<g class="vb">${b(186, 24, "#ff6fb5")}</g>${fig("pip", 160, 214, .82, "sv-hopp")}`);
    return { lyd: () => { LYD.spill(LYD.midi("A4") + 12, { klang: "floyte", lengde: 1, styrke: .55 }); for (let i = 0; i < 7; i++) LYD.spill(LYD.midi("A4") + 12, { klang: "floyte", naar: 1.3 + i * .2, lengde: .23, styrke: i % 2 ? .4 : .62 }); } };
  };
  V.tempo = (el, p) => {
    const snile = `<g class="tpS"><path d="M10 40q30 8 74 0l8-22 8 0-4 26q-6 12-20 12H8q-6-8 2-16z" fill="#ffd9a0" ${S3}/><circle cx="38" cy="22" r="24" fill="#c46a1b" ${S3}/><path d="M38 22m-13 0a13 13 0 1 1 9 12" fill="none" stroke="#ffd9a0" stroke-width="5"/><path d="M92 18l-4-14M99 18l5-13" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`, har = `<g class="tpH"><g transform="translate(0 -16) scale(.78)">${TEGN.dyr(2).replace(/<svg[^>]*>|<\/svg>/g, "").replace(/<circle cx="50" cy="48" r="52"[^>]*>/, "")}</g></g>`;
    el.innerHTML = `<style>.tpS{animation:tps 9s linear infinite}.tpH{animation:tph 2.2s linear infinite}@keyframes tps{from{transform:translateX(-40px)}to{transform:translateX(330px)}}@keyframes tph{0%{transform:translate(-60px,0)}10%{transform:translate(-10px,-34px)}20%{transform:translate(40px,0)}30%{transform:translate(90px,-34px)}40%{transform:translate(140px,0)}50%{transform:translate(190px,-34px)}60%{transform:translate(240px,0)}70%{transform:translate(290px,-34px)}80%{transform:translate(340px,0)}100%{transform:translate(430px,0)}}</style>` + ram(himmel + `<g transform="translate(0 116)">${snile}</g><g transform="translate(0 226)">${har}</g>${tx(168, 60, "Sakte først. Så fortere.", 24)}`);
    return { lyd: () => { [0, .6, 1.2, 1.8, 2.4, 2.65, 2.9, 3.15, 3.4, 3.65].forEach((t, i) => LYD.klikk(i === 0 || i === 4, t)); } };
  };
  V.fortegn = (el, p) => {
    const kryss = p.t === "#", l = kryss ? ["F4", "F#4", "G4"] : ["A4", "Bb4", "B4"];
    el.innerHTML = ram(`<rect width="400" height="300" fill="#e4f5ff"/>${l.map((n, i) => `<rect x="${46 + i * 104}" y="${204 - i * 46}" width="104" height="${96 + i * 46}" fill="${GREP.farge(n)}" ${S3}/>${tx(98 + i * 104, 240 - i * 46, GREP.uttale(n), 28, i === 1 ? "#fff" : INK)}`).join("")}<g class="sv-hopp"><circle cx="202" cy="92" r="40" fill="#fff" ${S3}/>${tx(202, 112, kryss ? "♯" : "♭", 56)}</g>${tx(74, 60, kryss ? "litt opp" : "litt ned", 25)}<path d="M${kryss ? "46 96q30-26 72-20m-14-13l15 13-13 15" : "46 74q30 30 72 22m-14-13l15 13-13 15"}" fill="none" stroke="#ff4f3b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`);
    return { lyd: () => spill(l, .6) };
  };
  V.duett = el => {
    const n = (x, y, c, d) => `<g class="sv-hopp" style="animation-delay:${d}s"><ellipse cx="${x}" cy="${y}" rx="10" ry="8" transform="rotate(-20 ${x} ${y})" fill="${c}" ${S3}/><path d="M${x + 9} ${y - 4}v-32" stroke="${INK}" stroke-width="3.4"/></g>`;
    el.innerHTML = ram(himmel + fig("pip", 14, 138, 1.25) + fig("damp", 252, 122, 1.4) + [[150, 76], [186, 60], [222, 70], [258, 50]].map(([x, y], i) => n(x, y, "#ff6fb5", i * .15)).join("") + [[150, 128], [186, 112], [222, 122], [258, 102]].map(([x, y], i) => n(x, y, "#2f8cff", i * .15)).join(""));
    return { lyd: () => ["G4", "A4", "B4", "D5"].forEach((x, i) => { const u = ["B4", "C5", "D5", "G5"][i]; [x, u].forEach(y => LYD.spill(LYD.midi(y) + 12, { klang: "floyte", naar: i * .6, lengde: i === 3 ? 1.4 : .55, styrke: .42 })); }) };
  };
  V.ekko = el => {
    el.innerHTML = `<style>.rg{animation:rg 2.4s ease-out infinite;transform-box:fill-box;transform-origin:0 50%}@keyframes rg{0%{opacity:0;transform:scale(.4)}25%{opacity:1}100%{opacity:0;transform:scale(1.15)}}</style>` + ram(himmel + `<path d="M296 262L352 96 400 170V262Z" fill="#a9b4c4" ${S3}/><path d="M334 150l18-54 26 40-18 10-10-8z" fill="#fff"/>` + fig("damp", 8, 130, 1.3) + [0, 1, 2].map(i => `<path class="rg" style="animation-delay:${i * .25}s" d="M${142 + i * 26} ${176 - i * 10}q${16 + i * 6} ${18 + i * 10} 0 ${36 + i * 20}" fill="none" stroke="#ff4f3b" stroke-width="9" stroke-linecap="round"/>`).join("") + [0, 1].map(i => `<path class="rg" style="animation-delay:${1.2 + i * .25}s" d="M${288 - i * 18} 180q-8 9 0 18" fill="none" stroke="#2f8cff" stroke-width="4" stroke-linecap="round"/>`).join("") + tx(110, 70, "HALLO!", 38, "#ff4f3b") + tx(296, 78, "hallo …", 20, "#2f8cff"));
    return { lyd: () => [["G4", .85], ["B4", .85], ["D5", .85], ["G4", .22], ["B4", .22], ["D5", .22]].forEach(([n, s], i) => LYD.spill(LYD.midi(n) + 12, { klang: "floyte", naar: i * .45 + (i > 2 ? .3 : 0), lengde: .4, styrke: s })) };
  };
  // Samme fløyte, dobbelt så rask svingning: én bølge blir til to.
  V.oktav = el => {
    const b = (k, y, c) => { const n = k * 2, w = 300 / n; return `<path class="bolge" d="M50 ${y}${Array.from({ length: n }, (_, i) => `q${w / 2} ${i % 2 ? 48 / Math.sqrt(k) : -48 / Math.sqrt(k)} ${w} 0`).join("")}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`; };
    el.innerHTML = ram(`<rect width="400" height="300" fill="#eef8ff"/><rect x="42" y="76" width="316" height="66" rx="33" fill="${TRE}" ${S3}/>${b(1, 109, "#2f8cff")}<rect x="42" y="196" width="316" height="66" rx="33" fill="${TRE}" ${S3}/>${b(2, 229, "#ff6fb5")}${tx(200, 60, "Lav G: én stor bølge", 23)}${tx(200, 182, "Høy G: to små bølger", 23)}`);
    return { lyd: () => spill(["G4", "G5"], .9) };
  };
  V.impro = (el, p) => {
    const l = p.n, pl = [[62, 214], [132, 140], [206, 208], [276, 134], [344, 206]], r = [0, 2, 1, 3, 4, 3, 2, 0];
    el.innerHTML = `<style>.im{animation:im 5.6s ease-in-out infinite}@keyframes im{${r.map((k, i) => `${(i / 8 * 100).toFixed(1)}%,${(i / 8 * 100 + 6).toFixed(1)}%{transform:translate(${pl[k][0]}px,${pl[k][1]}px)}`).join("")}100%{transform:translate(${pl[0][0]}px,${pl[0][1]}px)}}</style>` + ram(`<rect width="400" height="300" fill="#bfe9ff"/><path d="M0 250Q100 236 200 250T400 246V300H0Z" fill="#7cc8ee"/>` + l.map((n, i) => `<ellipse cx="${pl[i][0]}" cy="${pl[i][1] + 24}" rx="36" ry="21" fill="${GREP.farge(n)}" ${S3}/>${tx(pl[i][0], pl[i][1] + 33, GREP.tekst(n), 25)}`).join("") + `<g class="im"><g transform="translate(-29 -50) scale(.58)">${TEGN.FIG.pip()}</g></g>${tx(200, 48, "Hopp som du vil!", 27)}`);
    return { lyd: () => spill(r.map(k => l[k]), .38) };
  };

  /* ---------- Slik går øvingen ---------- */
  // De første taktene av sangen, med en markør som følger tonene.
  V.hor = (el, p) => {
    const s = SANG[p.s], tk = s.n.split("|"), ta = tk.slice(0, s.opptakt ? 3 : 2).join("|"), q = NOTER.tolk(ta), sek = 60 / s.bpm / (s.takt.endsWith("/8") ? 1.5 : 1);
    el.innerHTML = `<div style="padding:18px 12px 8px;min-height:240px;display:grid;align-items:center"><div class="na"></div></div>`;
    const ark = NOTER.vis(el.querySelector(".na"), { noter: ta, takt: s.takt, opptakt: s.opptakt, toneart: s.toneart }, { bredde: 360, skala: 1.1, farge: n => n.n[0] ? GREP.noteFarge(n.n[0]) : null, under: q.map(x => x.pause ? "" : GREP.tekst(x.n[0])) }); beskjaer(el, 260);
    let i = -1, t = null;
    const nxt = () => { i = (i + 1) % (q.length + 1); el.querySelectorAll(".nt").forEach((g, k) => g.style.filter = k === i ? "drop-shadow(0 0 7px #ffb703)" : ""); t = setTimeout(nxt, (i < q.length ? q[i].d : 1) * sek * 1000); };
    nxt();
    return { stopp: () => { clearTimeout(t); ark.stopp(); }, lyd: () => { let x = 0; q.forEach(n => { if (!n.pause) LYD.spill(LYD.midi(n.n[0]) + 12, { klang: "floyte", naar: x, lengde: n.d * sek * .94, styrke: .6 }); x += n.d * sek; }); } };
  };
  V.kort = (el, p) => {
    const a = p.n[0], b = p.n[1 % p.n.length], x = p.n[2 % p.n.length];
    const k = (n, i) => `<div style="width:112px;height:150px;border:3px solid ${INK};border-radius:18px;background:#fff;color:${INK};display:grid;place-items:center;transform:rotate(${[-6, 2, 7][i]}deg);--papir:#fff" class="sv-hopp" >${[`<b style="font-size:52px;width:76px;height:76px;border-radius:50%;display:grid;place-items:center;line-height:1;background:${GREP.farge(n)};color:${GREP.morkFarge(n) ? "#fff" : INK}">${GREP.tekst(n)}</b>`, TEGN.mini(GREP.grep(n, sys()), { h: 124, farge: GREP.farge(n) }), `<div class="nn" style="width:100px;--note:${INK}"></div>`][i]}</div>`;
    el.innerHTML = `<div style="min-height:270px;display:flex;gap:10px;justify-content:center;align-items:center;background:#e4f5ff;padding:18px 6px">${[a, b, x].map(k).join("")}</div>`;
    const ark = NOTER.vis(el.querySelector(".nn"), { noter: x + ":4", takt: "4/4" }, { bredde: 260 }); beskjaer(el, 96, false);
    return { stopp: () => ark.stopp(), lyd: () => spill([a, b, x], .6) };
  };
  V.gehor = (el, p) => {
    const l = [p.n[1], p.n[0], p.n[2]], b = (n, x, y, i, kl) => `<g class="sv-hopp" style="animation-delay:${i * .25}s"><circle cx="${x}" cy="${y}" r="21" fill="${GREP.farge(n)}" ${S3} ${kl}/>${kl ? tx(x, y + 9, "?", 25) : tx(x, y + 9, GREP.tekst(n), 25, GREP.morkFarge(n) ? "#fff" : INK)}</g>`;
    el.innerHTML = ram(himmel + fig("pip", 20, 132, 1.1) + `<g transform="translate(404 132) scale(-1 1)">${fig("pip", 20, 0, 1.1)}</g>` + l.map((n, i) => b(n, 66 + i * 46, 96 - i % 2 * 16, i, "")).join("") + l.map((n, i) => b(n, 244 + i * 46, 96 - i % 2 * 16, i + 4, 'fill-opacity=".35"')).join("") + tx(108, 46, "Jeg spiller", 22) + tx(290, 46, "Du hermer", 22));
    return { lyd: () => spill(l, .6) };
  };

  function vis(el, navn, p = {}, system = "barokk") {
    sys = () => system; el.innerHTML = "";
    let r = null; try { r = V[navn](el, p); } catch (e) { console.error(navn, e); }
    if (typeof r === "function") r = { stopp: r };
    return { stopp: () => { if (r && r.stopp) r.stopp(); }, lyd: r && r.lyd || null };
  }
  return { vis, navn: Object.keys(V), beskjaer, ram, himmel, tx, fig, ja, nei, S3 };
})();
window.SCENE = SCENE;
