/* ============================================================
   Innloggingen på Barnas side (eieren ba 1. januar 2027 om at den skal være gøyere, og at man skal se hvor man er).
   /pinmur.js lager låsen og /konto.js skjemaet. Her pyntes de bare: fire venner på en bakke følger med på det som skjer.
   De lukker øynene når noen skriver passordet, og blir lei seg når det er feil. Ingenting av det som skrives, leses her.
   Er noen alt logget inn, finnes ingen lås, og da gjør filen ingenting. Stilen er mur.css.
   ============================================================ */
(() => {
  const VENNER = [
    { kropp: "dino", farge: "gronn", topp: "ingen", hatt: "propell", munn: "tann", hand: "ballong" },
    { kropp: "rev", farge: "oransje", topp: "ingen", klaer: "skjerf", munn: "ler" },
    { kropp: "enhjorning", farge: "hvit", topp: "ingen", oyne: "vipper", hand: "blomst" },
    { kropp: "love", farge: "gul", topp: "ingen", briller: "stjerne", munn: "ler", hand: "ball" }
  ];
  const TEKST = { hei: "Hei! Kom inn og lek!", hvem: "Hei! Hvem er du?", kikk: "Vi kikker ikke!", feil: "Oi! Prøv en gang til.", kode: "Kan du den hemmelige koden?", vent: "Vi gleder oss til du kommer inn!" };
  const MINE = { hei: "vink", hvem: "vink", kikk: "sover", feil: "trist", kode: "tenker", vent: "glad" };
  const S = 'stroke="#1d1a2f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  const tre = (x, y, f) => `<g transform="translate(${x} ${y})" ${S}><path d="M-9 0L-7 -52H7L9 0Z" fill="#a5683a"/><path d="M0 -150C34 -150 50 -124 44 -104C66 -92 58 -52 28 -50H-28C-58 -52 -66 -92 -44 -104C-50 -124 -34 -150 0 -150Z" fill="${f}"/><path d="M-22 -112C-20 -124 -12 -130 -2 -131" fill="none" stroke="#fff" opacity=".55"/></g>`;
  const blomst = (x, y, f) => `<g transform="translate(${x} ${y})"><path d="M0 0V-22" stroke="#2c7a3c" stroke-width="4" stroke-linecap="round"/><g fill="${f}" stroke="#1d1a2f" stroke-width="2.5">${[0, 72, 144, 216, 288].map(v => `<circle r="6.5" transform="translate(0 -28) rotate(${v}) translate(0 -7)"/>`).join("")}</g><circle cy="-28" r="5" fill="#ffd23f" stroke="#1d1a2f" stroke-width="2.5"/></g>`;
  const sky = k => `<svg class="bm-sky bm-${k}" viewBox="0 0 140 70" aria-hidden="true"><path d="M30 62C10 62 6 38 26 36C26 14 56 8 66 24C80 10 108 18 106 38C130 36 132 62 112 62Z" fill="#fff" ${S}/></svg>`;
  const LAND = `<svg class="bm-land" viewBox="0 0 1200 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path class="bm-b1" d="M-10 470V230C110 130 270 120 400 180S690 190 830 170S1100 130 1210 220V470Z" ${S}/>
    ${tre(36, 262, "#4fb968")}${tre(1128, 228, "#4fb968")}
    <g ${S} transform="translate(945 250)"><path d="M-62 0V-84H62V0Z" fill="#ff8fc4"/><path d="M-80 -80L0 -146L80 -80Z" fill="#ff4f3b"/><path d="M-17 0V-44C-17 -66 17 -66 17 -44V0Z" fill="#5ab0ff"/><circle cx="9" cy="-26" r="3" fill="#ffd23f" stroke-width="3"/><path d="M-50 -62H-28V-40H-50ZM28 -62H50V-40H28Z" fill="#fff3a8"/><path d="M0 -146V-182" fill="none"/><path d="M0 -182L34 -172L0 -160Z" fill="#ffd23f"/></g>
    <path class="bm-b2" d="M-10 470V300C150 220 320 240 470 282S860 230 1210 320V470Z" ${S}/>
    ${tre(775, 296, "#8bd94f")}${blomst(250, 300, "#ff8fc4")}${blomst(300, 322, "#fff")}${blomst(880, 316, "#a98bff")}${blomst(1010, 330, "#ff8fc4")}
    <path class="bm-b3" d="M-10 470V390C200 335 400 345 600 372S1000 345 1210 400V470Z" ${S}/>
    ${blomst(420, 400, "#a98bff")}${blomst(470, 424, "#ffd23f")}${blomst(740, 408, "#ff8fc4")}${blomst(790, 432, "#fff")}</svg>`;
  const SOL = `<svg class="bm-sol" viewBox="0 0 160 160" aria-hidden="true"><g class="bm-straler" ${S}>${Array.from({ length: 10 }, (_, i) => `<path d="M72 34L80 8L88 34Z" fill="#ffb02e" transform="rotate(${i * 36} 80 80)"/>`).join("")}</g><circle cx="80" cy="80" r="42" fill="#ffd23f" ${S}/><g fill="none" ${S}><path d="M63 76Q68 69 73 76M87 76Q92 69 97 76M66 90Q80 104 94 90"/></g></svg>`;
  const MAANE = `<svg class="bm-maane" viewBox="0 0 160 160" aria-hidden="true"><path d="M104 24A58 58 0 1 0 138 104A48 48 0 0 1 104 24Z" fill="#ffe9a3" ${S}/><path d="M58 92Q64 98 70 92M70 112Q82 118 92 110" fill="none" ${S}/></svg>`;
  const STJERNER = [[8, 12], [22, 30], [36, 8], [55, 20], [70, 7], [86, 34], [93, 14], [14, 48], [64, 40], [46, 46]].map(([x, y], i) => `<i style="left:${x}%;top:${y}%;animation-delay:${-i * .7}s"></i>`).join("");
  const FARGER = ["#ff4f3b", "#ffd23f", "#6fe08a", "#5ab0ff", "#ff8fc4", "#ffb02e", "#a98bff", "#6fe08a", "#ff4f3b", "#ffd23f"];

  function pynt() {
    const mur = document.getElementById("pinmur"), boks = mur && mur.querySelector(".pm-boks"); if (!boks || !window.FIGUR) return;
    mur.classList.add("barnmur"); mur.setAttribute("aria-label", "Logg inn på Barnas side");
    const h = boks.querySelector("h1"); let n = 0; h.setAttribute("aria-label", "Barnas side");
    h.innerHTML = ["Barnas", "side"].map(o => `<span class="bm-ord" aria-hidden="true">${[...o].map(b => `<span style="color:${FARGER[n]};--v:${n++ % 2 ? 4 : -4}deg">${b}</span>`).join("")}</span>`).join(" ");
    mur.insertAdjacentHTML("afterbegin", `<div class="bm-himmel" aria-hidden="true"><div class="bm-stjerner">${STJERNER}</div>${SOL}${MAANE}${sky("a")}${sky("b")}${sky("c")}${LAND}</div>`);
    const inn = document.createElement("div"), topp = document.createElement("div"); inn.className = "bm-inn"; topp.className = "bm-topp";
    topp.innerHTML = `<div class="bm-boble"><span role="status"></span><button type="button" aria-label="Les høyt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500H8L13 5V19L8 14.500H4Z" fill="currentColor"/><path d="M16.500 9Q18.500 12 16.500 15M19 6.500Q22.500 12 19 17.500"/></svg></button></div><div class="bm-venner">${VENNER.map((_, i) => `<button type="button" tabindex="-1" aria-hidden="true" data-i="${i}"></button>`).join("")}</div>`;
    topp.prepend(h); inn.append(topp, boks); mur.append(inn);

    const plasser = [...topp.querySelectorAll(".bm-venner button")], boble = topp.querySelector(".bm-boble span"), lytt = topp.querySelector(".bm-boble button"); let naa = "";
    const tegn = (i, u) => { plasser[i].innerHTML = FIGUR.svg(u === "sover" ? { ...VENNER[i], briller: "ingen", munn: "smil" } : VENNER[i], { uttrykk: u }); };
    const sett = hva => { if (hva === naa) return; naa = hva; boble.textContent = TEKST[hva]; plasser.forEach((_, i) => tegn(i, hva === "hei" || hva === "hvem" ? i % 2 ? "glad" : "vink" : MINE[hva])); };
    // Hva som skjer, leses av det som vises: feltet man står i, feilmeldinger, pinkoden eller listen over hvem man kan være
    const se = () => {
      const a = document.activeElement, synlig = x => x && x.offsetParent && x.textContent.trim();
      sett(a && a.type === "password" && mur.contains(a) ? "kikk" : [...mur.querySelectorAll(".ko-feil, .pm-feil")].some(synlig) ? "feil" : mur.querySelector(".pm-pin") && !mur.querySelector(".pm-pin").hidden ? "kode"
        : boks.querySelector(".ko-fam, .ko-kontoer") ? "hvem" : boks.querySelector("form") || !boks.querySelector(".ko-t") ? "hei" : "vent");
    };
    let t = 0; const snart = () => { clearTimeout(t); t = setTimeout(se, 60); };
    mur.addEventListener("focusin", snart); mur.addEventListener("focusout", snart); new MutationObserver(snart).observe(boks, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["hidden", "class"] });
    plasser.forEach((b, i) => { let s = 0; b.onmousedown = e => e.preventDefault(); b.onclick = () => { clearTimeout(s); tegn(i, "hurra"); s = setTimeout(() => { const u = naa; naa = ""; sett(u); }, 1500); }; });
    const les = window.STEMME && window.speechSynthesis; lytt.hidden = !les; lytt.onclick = () => { try { speechSynthesis.cancel(); speechSynthesis.speak(STEMME.gi(new SpeechSynthesisUtterance(boble.textContent), "nb")); } catch (e) { } };
    se();
  }
  // pinmur.js lager låsen når siden er lest ferdig, og begynte å vente før denne filen
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pynt); else pynt();
})();
