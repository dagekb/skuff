// Egne tegninger til ord som ikke har en tydelig emoji, og klistremerkene. Alt er tegnet for Skriveboka.
const TEGNINGER = (() => {
  const K = '#1d1a2f', s = 'stroke="#1d1a2f" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
  const p = (d, f, e = "") => `<path d="${d}" fill="${f || "none"}" ${e} ${s}/>`;
  const c = (x, y, r, f, e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f || "none"}" ${s} ${e}/>`;
  const l = (x, y, rx, ry, f, e = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f || "none"}" ${s} ${e}/>`;
  const b = (x, y, w, h, f, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f || "none"}" ${s}/>`;
  const o = (x, y, r = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/>`;
  const klatt = f => `<path d="M32 6C44 4 50 12 55 18C62 27 60 36 55 43C52 52 42 60 31 58C20 60 11 54 8 44C2 36 5 24 11 18C15 10 22 5 32 6Z" fill="${f}" ${s}/><path d="M18 22Q22 14 31 14" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>`;
  return {
    gul: klatt("#ffd60a"), roed: klatt("#e5262b"), blaa: klatt("#1f6bff"), graa: klatt("#9a9aa5"), groenn: klatt("#25a244"), rosa: klatt("#ff8fc3"), lilla: klatt("#8a4fd8"), hvit: klatt("#ffffff"),
    lue: c(32, 11, 6, "#fff") + p("M10 46C8 20 24 15 32 15C40 15 56 20 54 46Z", "#ffc93c") + p("M20 42L26 22M32 42V20M44 42L38 22", "", 'stroke-opacity=".35"') + b(7, 42, 50, 13, "#ff6b4a", 6),
    kam: p("M7 22H57V32H54V52H49V33H45V52H40V33H36V52H31V33H27V52H22V33H18V52H13V33H7Z", "#38c0b0"),
    bur: p("M10 26C10 8 54 8 54 26V54H10Z", "#fff7d6") + p("M20 14V54M32 12V54M44 14V54M10 28H54", "") + c(32, 7, 3.4) + b(7, 52, 50, 6, "#c98b4a") + p("M24 42C24 36 34 34 37 40L42 41L37 44C36 49 25 49 24 42Z", "#4da3ff") + o(34, 40.5, 1.6),
    lampe: p("M20 8H44L54 32H10Z", "#ffd23f") + p("M32 32V52", "") + p("M18 58C18 50 46 50 46 58Z", "#ff7a4a") + p("M42 32V42", "") + c(42, 44, 2, "#fff"),
    bord: p("M4 22H60V30H4Z", "#c98b4a") + p("M10 30H17L15 58H10ZM54 30H47L49 58H54Z", "#a86f35"),
    genser: p("M22 8C26 14 38 14 42 8L54 14L62 40L52 43L48 30V56H16V30L12 43L2 40L10 14Z", "#ff6b4a") + p("M16 36L22 30L28 36L34 30L40 36L48 30", "", 'stroke="#fff"') + p("M16 50H48", ""),
    votter: `<g transform="rotate(-12 20 34)">${p("M8 46V22C8 10 28 10 28 22V30C30 24 38 26 35 33L28 44V46Z", "#ff5d8f")}${b(6, 45, 24, 9, "#fff", 4)}</g><g transform="rotate(12 46 34)">${p("M56 46V22C56 10 36 10 36 22V30C34 24 26 26 29 33L36 44V46Z", "#ff5d8f")}${b(34, 45, 24, 9, "#fff", 4)}</g>`,
    ball: c(32, 32, 25, "#fff") + p("M32 7C18 18 18 46 32 57C10 58 2 40 9 22C13 13 22 7 32 7Z", "#ff4f3b") + p("M32 7C46 18 46 46 32 57C54 58 62 40 55 22C51 13 42 7 32 7Z", "#2f8bff") + c(32, 32, 4, "#ffd23f"),
    kopp: p("M46 24C60 20 62 42 45 42", "") + p("M8 16H48V44C48 58 8 58 8 44Z", "#4fc3c7") + p("M14 32C20 26 24 38 30 32C35 27 38 36 43 31", "", 'stroke="#fff"') + p("M20 10C18 7 22 5 20 2M32 10C30 7 34 5 32 2", ""),
    troll: p("M14 26C4 18 2 34 12 38M50 26C60 18 62 34 52 38", "#8bbf5a") + p("M12 30C12 12 52 12 52 30V42C52 60 12 60 12 42Z", "#a5d36b") + p("M12 26C8 6 20 10 22 4C26 10 30 2 34 6C40 0 42 10 48 8C52 14 54 18 52 26C40 18 24 18 12 26Z", "#5a3b28") + c(23, 32, 4.5, "#fff") + c(41, 32, 4.5, "#fff") + o(24, 32.5) + o(40, 32.5) + p("M32 32C26 42 28 48 33 47C39 47 37 40 32 32Z", "#8bbf5a") + p("M20 50Q32 57 44 50", "") + p("M26 52V47.5L30 53Z", "#fff"),
    flagg: p("M8 4V62", "") + p("M8 8H60V42H8Z", "#ef2b2d") + '<path d="M20 9.3V40.7M9.3 25H58.7" stroke="#fff" stroke-width="10"/><path d="M20 9.3V40.7M9.3 25H58.7" stroke="#002868" stroke-width="5"/>' + p("M8 8H60V42H8Z", ""),
    trapp: p("M4 58H60V10H46V22H32V34H18V46H4Z", "#ffb45c") + p("M46 22H60M32 34H60M18 46H60", "", 'stroke-opacity=".3"'),
    padde: p("M8 48C2 40 10 30 18 32C24 22 40 22 46 32C54 30 62 40 56 48C52 56 12 56 8 48Z", "#9c8b4a") + c(21, 22, 7, "#b6a45c") + c(43, 22, 7, "#b6a45c") + o(21, 22, 3) + o(43, 22, 3) + p("M18 38Q32 48 46 38", "") + c(16, 46, 2.4, "#7a6b34") + c(48, 45, 2.8, "#7a6b34") + c(32, 50, 2.2, "#7a6b34") + p("M8 52L2 58H16M56 52L62 58H48", ""),
    baal: p("M32 4C36 16 50 22 48 38C46 50 18 50 16 38C15 30 20 28 22 20C26 24 28 22 32 4Z", "#ff7a1a") + p("M32 24C34 30 41 32 39 40C37 46 27 46 25 40C24 35 30 33 32 24Z", "#ffd23f") + p("M6 58L56 46M8 46L58 58", "", 'stroke-width="8"') + '<path d="M6 58L56 46M8 46L58 58" stroke="#a86f35" stroke-width="4.5" stroke-linecap="round"/>',
    aal: '<path d="M6 46C14 28 22 56 32 38C40 24 46 40 56 18" fill="none" stroke="#1d1a2f" stroke-width="13" stroke-linecap="round"/><path d="M6 46C14 28 22 56 32 38C40 24 46 40 56 18" fill="none" stroke="#5f7f86" stroke-width="8" stroke-linecap="round"/>' + '<circle cx="55" cy="18" r="2" fill="#fff"/><circle cx="55.4" cy="17.6" r="1.1" fill="#1d1a2f"/>' + p("M6 58Q12 54 18 58T30 58T42 58T54 58", "", 'stroke="#4da3ff"'),
    kjele: p("M2 26H10M54 26H62", "", 'stroke-width="6"') + p("M9 22H55V46C55 56 9 56 9 46Z", "#c7ccd8") + p("M7 22C7 10 57 10 57 22Z", "#dfe3ec") + c(32, 9, 3.6, "#ff4f3b") + p("M16 30V42", "", 'stroke="#fff"'),
    kjegle: p("M27 6H37L50 52H14Z", "#ff7a1a") + p("M23.5 20H40.5L44 33H20Z", "#fff") + b(6, 51, 52, 8, "#ff7a1a", 3),
    sjoe: b(3, 5, 58, 54, "#bfe8ff", 10) + p("M4 34Q12 27 20 34T36 34T52 34T60.7 32V49C60.7 56 56 58.7 51 58.7H13C7 58.7 3.3 55 3.3 49Z", "#2f8bff") + p("M12 45Q18 40 24 45T36 45M34 52Q40 47 46 52T56 51", "", 'stroke="#fff"') + c(48, 16, 5.5, "#ffd23f"),
    vinge: p("M6 16C22 4 48 8 58 26C54 28 50 28 47 27C52 32 54 36 54 40C48 40 44 38 41 35C44 41 44 46 43 50C36 48 32 44 30 38C30 44 28 48 26 52C16 44 6 32 6 16Z", "#fff") + p("M14 20C24 16 38 20 47 27M16 26C24 26 34 28 41 35M19 32C24 32 28 34 30 38", ""),
    tau: '<path d="M8 48C-2 20 46 2 50 26C54 50 14 52 20 32C26 16 60 30 58 54" fill="none" stroke="#1d1a2f" stroke-width="11" stroke-linecap="round"/><path d="M8 48C-2 20 46 2 50 26C54 50 14 52 20 32C26 16 60 30 58 54" fill="none" stroke="#e0b06a" stroke-width="6.5" stroke-linecap="round"/><path d="M8 48C-2 20 46 2 50 26C54 50 14 52 20 32C26 16 60 30 58 54" fill="none" stroke="#a86f35" stroke-width="6.5" stroke-dasharray="1.6 5"/>',
    floeyte: `<g transform="rotate(38 32 32)">${b(-4, 26, 72, 12, "#fff3d0", 5)}${b(-4, 26, 14, 12, "#c98b4a", 5)}${o(22, 32)}${o(31, 32)}${o(40, 32)}${o(49, 32)}${p("M12 26V32H17", "")}${b(60, 24, 8, 16, "#c98b4a", 3)}</g>`,
    hoey: p("M6 56C6 28 20 10 32 10C44 10 58 28 58 56Z", "#ffcf4a") + p("M16 50L22 38M28 52L30 40M40 52L38 38M48 48L44 34M24 30L30 20M36 28L32 18M20 24L14 18M46 26L52 18", "", 'stroke="#b47d12"'),
    roeyk: p("M22 60V38H42V60Z", "#d9593f") + p("M18 32H46V39H18Z", "#b8442e") + p("M28 28C18 28 18 18 27 17C26 8 40 4 42 12C52 8 58 20 48 24C48 32 36 32 34 27C32 29 30 29 28 28Z", "#dfe3ec") + p("M22 49H42M32 39V49M27 49V60", "", 'stroke-opacity=".5"'),
    hjul: c(32, 32, 27, "#3b3850") + c(32, 32, 18, "#dfe3ec") + p("M32 14V50M14 32H50M19.3 19.3L44.7 44.7M44.7 19.3L19.3 44.7", "") + c(32, 32, 5, "#ff4f3b"),
    gjerde: p("M2 26H62V32H2ZM2 44H62V50H2Z", "#e6b877") + [6, 21, 36, 51].map(x => p(`M${x} 58V16L${x + 4.5} 9L${x + 9} 16V58Z`, "#fff")).join(""),
    lim: b(20, 26, 24, 34, "#ffd23f", 5) + p("M24 26V18H40V26Z", "#fff") + p("M22 18H42V10C42 4 22 4 22 10Z", "#ff4f3b") + '<text x="32" y="48" font-family="system-ui,sans-serif" font-weight="800" font-size="11" text-anchor="middle" fill="#1d1a2f">lim</text>',
    spade: p("M22 4H42V10H22Z", "#ff4f3b") + p("M29 10H35V34H29Z", "#e6b877") + p("M18 32H46V44C46 52 38 56 32 61C26 56 18 52 18 44Z", "#8fa3b8"),
    gaffel: p("M22 4V20C22 28 28 30 28 34L27 58Q32 63 37 58L36 34C36 30 42 28 42 20V4H38V18H34V4H30V18H26V4Z", "#c7ccd8")
  };
})();
// Bildet til et ord: egen tegning (#navn) eller emoji.
const bildeHtml = (b, tekst) => b && b[0] === "#" ? `<svg class="bilde" viewBox="0 0 64 64" role="img" aria-label="${tekst || "bilde"}">${TEGNINGER[b.slice(1)] || ""}</svg>` : `<span class="bilde emoji" role="img" aria-label="${tekst || "bilde"}">${b || ""}</span>`;
if (typeof module !== "undefined") module.exports = { TEGNINGER, bildeHtml };
