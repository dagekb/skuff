/* ============================================================
   Hjem: hilsen, figuren og kortene til de andre sidene.
   Kortene går bare til sider som er laget for barn.
   ============================================================ */
const TEGNING = (() => {
  const I = "#1d1a2f", S = `stroke="${I}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const stj = (x, y, R, f, k = "") => { let d = ""; for (let i = 0; i < 10; i++) { const v = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * .45 : R; d += (i ? "L" : "M") + (x + q * Math.cos(v)).toFixed(1) + " " + (y + q * Math.sin(v)).toFixed(1); } return `<path d="${d}Z" fill="${f}" stroke="none" ${k}/>`; };
  const note = (x, y, f, k = "") => `<g class="an-note ${k}"><path d="M${x} ${y}V${y - 22}L${x + 14} ${y - 26}V${y - 5}" fill="none"/><ellipse cx="${x - 5}" cy="${y}" rx="6" ry="4.500" fill="${f}"/><ellipse cx="${x + 9}" cy="${y - 4}" rx="6" ry="4.500" fill="${f}"/></g>`;
  const ut = (bg, s, vb = "0 0 240 150") => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-200" width="640" height="150" fill="${bg}"/><g ${S}>${s}</g></svg>`;
  return {
    reise: ut("#231c5c", stj(26, 30, 6, "#fff3a8", 'class="an-blink"') + stj(66, 16, 4, "#fff") + stj(118, 28, 5, "#fff3a8", 'class="an-blink b"') + stj(18, 92, 4, "#fff") + stj(146, 12, 3.500, "#fff", 'class="an-blink"') + stj(98, 122, 4, "#fff3a8") + stj(224, 118, 5, "#fff", 'class="an-blink b"')
      + `<circle cx="200" cy="42" r="24" fill="#ff9f45"/><path d="M178 34Q200 44 223 34M180 54Q200 60 220 54" fill="none" stroke="#e07a1c"/><ellipse cx="200" cy="42" rx="38" ry="8" fill="none" stroke="#ffe0a0" stroke-width="5" transform="rotate(-16 200 42)"/>
      <circle cx="34" cy="152" r="42" fill="#5fd6b4"/><circle cx="24" cy="130" r="6" fill="#38b293"/><circle cx="48" cy="126" r="4" fill="#38b293"/>
      <g class="an-rakett"><g transform="translate(122 84) rotate(52)"><path class="an-flamme" d="M-9 26Q0 58 9 26Z" fill="#ffb21f"/><path d="M0 -40C20 -22 20 8 14 26H-14C-20 8 -20 -22 0 -40Z" fill="#fff"/><path d="M0 -40C10 -32 15 -20 16 -10H-16C-15 -20 -10 -32 0 -40Z" fill="#ff4f3b"/><circle cx="0" cy="6" r="8" fill="#5ab0ff"/><path d="M-16 8L-28 28L-13 26ZM16 8L28 28L13 26Z" fill="#ff4f3b"/></g></g>
      <g class="an-svev" style="animation-delay:-1s"><rect x="58" y="42" width="30" height="30" rx="8" fill="#ffd23f"/><text x="73" y="65" class="bok">A</text></g><g class="an-svev"><rect x="166" y="90" width="30" height="30" rx="8" fill="#ff8fc4"/><text x="181" y="113" class="bok">7</text></g>
      ${stj(-24, 26, 6, "#fff3a8", 'class="an-blink b"')}${stj(-86, 40, 5, "#fff")}${stj(-52, 78, 4, "#fff", 'class="an-blink"')}${stj(-96, 104, 6, "#fff3a8")}${stj(262, 88, 5, "#fff3a8")}${stj(286, 30, 6, "#fff", 'class="an-blink"')}${stj(330, 62, 5, "#fff3a8", 'class="an-blink b"')}${stj(318, 126, 4, "#fff")}
      <g class="an-svev" style="animation-delay:-2s"><rect x="-44" y="92" width="30" height="30" rx="8" fill="#6fce5a"/><text x="-29" y="115" class="bok">+</text></g><g class="an-svev" style="animation-delay:-1.5s"><rect x="252" y="42" width="30" height="30" rx="8" fill="#5ab0ff"/><text x="267" y="65" class="bok">s</text></g>
      <circle cx="312" cy="96" r="13" fill="#c9b6ff"/><circle cx="307" cy="92" r="3" fill="#a98bff" stroke="none"/><circle cx="317" cy="100" r="2.500" fill="#a98bff" stroke="none"/>`, "-105 0 450 150"),
    skrive: ut("#fff3cf", `<path d="M0 44H240M0 104H240" stroke="#8fc4ff" stroke-width="2.500"/><path d="M0 74H240" stroke="#ffb3b3" stroke-width="2" stroke-dasharray="7 7"/>
      <path d="M36 104L60 44L84 104M45 84H75" fill="none" stroke="#e8dcb8" stroke-width="15"/><path class="an-skriv" pathLength="100" d="M36 104L60 44L84 104M45 84H75" fill="none" stroke="#ff4f3b" stroke-width="9"/>
      <path d="M126 104V44H146Q162 46 160 60Q158 72 144 73Q166 74 166 89Q166 104 148 104Z" fill="none" stroke="#e8dcb8" stroke-width="15"/>
      <g class="an-blyant"><g transform="rotate(28)"><path d="M-9 -58H9V-6L0 14L-9 -6Z" fill="#ffd23f"/><path d="M-9 -6H9L0 14Z" fill="#ffe0b8"/><path d="M-3.500 6H3.500L0 14Z" fill="${I}"/><rect x="-9" y="-70" width="18" height="14" rx="4" fill="#ff8fc4"/><path d="M-9 -50H9" /></g></g>`),
    tegne: ut("#d8f3ff", `<path d="M10 150V40Q10 26 24 26H216Q230 26 230 40V150Z" fill="#fff"/>
      <path class="an-skriv" pathLength="100" d="M46 128A74 74 0 0 1 194 128" fill="none" stroke="#ff4f3b" stroke-width="12"/><path class="an-skriv b" pathLength="100" d="M60 128A60 60 0 0 1 180 128" fill="none" stroke="#ffd23f" stroke-width="12"/><path class="an-skriv c" pathLength="100" d="M74 128A46 46 0 0 1 166 128" fill="none" stroke="#6fce5a" stroke-width="12"/><path class="an-skriv d" pathLength="100" d="M88 128A32 32 0 0 1 152 128" fill="none" stroke="#5ab0ff" stroke-width="12"/>
      <circle cx="42" cy="52" r="13" fill="#ffd23f"/><path d="M42 30V34M42 70V74M20 52H24M60 52H64M27 37L30 40M57 37L54 40M27 67L30 64M57 67L54 64" stroke="#ff9f45"/>
      <g class="an-pensel"><g transform="rotate(34)"><rect x="-5" y="-66" width="10" height="46" rx="4" fill="#b4763f"/><rect x="-7" y="-24" width="14" height="12" fill="#c9d1dc"/><path d="M-7 -12Q-10 2 0 12Q10 2 7 -12Z" fill="#a98bff"/></g></g>`),
    piano: ut("#8fd3ff", `<rect x="14" y="70" width="212" height="90" rx="10" fill="#3b3560"/>` + Array.from({ length: 7 }, (_, i) => `<rect class="${[0, 2, 4].includes(i) ? "an-tast t" + i : ""}" x="${22 + i * 28}" y="80" width="28" height="80" rx="4" fill="#fff"/><circle cx="${36 + i * 28}" cy="136" r="8" fill="${["#ff4f3b", "#ff9a1f", "#ffd23f", "#3cc46b", "#2f8cff", "#9b5cff", "#ff6fb5"][i]}" stroke-width="2.500"/>`).join("") + [0, 1, 3, 4, 5].map(i => `<rect x="${41 + i * 28}" y="80" width="18" height="40" rx="3" fill="${I}"/>`).join("")
      + `<g class="an-hopp"><ellipse cx="58" cy="50" rx="20" ry="18" fill="#ffd23f"/><path d="M75 46L90 50L75 55Z" fill="#ff9f45"/><circle cx="65" cy="44" r="3" fill="${I}" stroke="none"/><path d="M44 50Q54 60 60 48" fill="#e5a91a"/><path d="M54 32Q56 22 64 24" fill="none"/></g>` + note(124, 50, "#ff4f3b") + note(170, 40, "#2f8cff", "b") + note(210, 54, "#3cc46b", "c")),
    gitar: ut("#ffd9a8", `<circle cx="120" cy="80" r="66" fill="#ffc583" stroke="none"/><g transform="rotate(-38 110 88)"><rect x="118" y="78" width="112" height="16" fill="#8a5a35"/><path d="M140 78V94M160 78V94M180 78V94M200 78V94" stroke="#e8c49a" stroke-width="2.500"/><path d="M226 72H252V100H226Z" fill="#b4763f"/><path d="M128 86C132 62 104 52 84 64C64 44 28 58 28 86C28 114 64 128 84 108C104 120 132 110 128 86Z" fill="#ff7a4d"/><circle cx="96" cy="86" r="15" fill="#3a2413"/><rect x="48" y="74" width="8" height="24" rx="2" fill="#3a2413"/><g class="an-streng"><path d="M52 80H238M52 86H238M52 92H238" stroke="#fff" stroke-width="1.800"/></g></g>` + note(38, 46, "#a98bff") + note(196, 128, "#1fb5a8", "b")),
    floyte: ut("#d3f5c4", `<path d="M0 126Q60 104 120 124T240 118V150H0Z" fill="#8fdc6f"/><g transform="rotate(-22 120 80)"><path d="M22 66H40L46 62H196Q206 62 206 66V94Q206 98 196 98H46L40 94H22Q16 80 22 66Z" fill="#fff3cf"/><path d="M50 62V98M174 62V98" /><path d="M56 70H72L66 82H56Z" fill="${I}"/>` + [90, 106, 122, 138, 154].map((x, i) => `<circle class="an-hull" style="animation-delay:${i * .25}s" cx="${x}" cy="80" r="5" fill="#6b4a2b"/>`).join("") + `<circle cx="188" cy="80" r="4" fill="#6b4a2b"/></g>` + note(176, 44, "#ff8fc4") + note(212, 92, "#5ab0ff", "b") + note(56, 40, "#ffb21f", "c")),
    spill: ut("#ffd23f", `<g class="an-terning"><g transform="translate(76 82) rotate(-14)"><rect x="-32" y="-32" width="64" height="64" rx="14" fill="#fff"/>` + [[-16, -16], [16, 16], [0, 0], [16, -16], [-16, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" fill="${I}" stroke="none"/>`).join("") + `</g></g><g class="an-terning b"><g transform="translate(150 96) rotate(16)"><rect x="-26" y="-26" width="52" height="52" rx="12" fill="#ff4f3b"/>` + [[-11, -11], [11, 11]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="none"/>`).join("") + `</g></g><g class="an-svev"><path d="M190 60C190 44 222 44 222 60V70Q222 74 218 72L206 66L194 72Q190 74 190 70Z" fill="#a98bff"/><circle cx="200" cy="58" r="3" fill="${I}" stroke="none"/><circle cx="212" cy="58" r="3" fill="${I}" stroke="none"/></g>` + stj(30, 34, 9, "#fff") + stj(120, 30, 7, "#ff8fc4", 'class="an-blink"') + stj(218, 122, 8, "#fff", 'class="an-blink b"'))
  };
})();

const STEDER = [
  { id: "reise", navn: "Stjernereisen", hva: "Les, skriv, regn, lær engelsk og finn ut mer om verden.", kort: "Lese, skrive, regne, engelsk og verden", href: "/stjernereisen/" },
  { id: "skrive", navn: "Skriveboka", hva: "Skriv bokstaver og ord med fingeren.", kort: "Skrive bokstaver", href: "/skriveboka/" },
  { id: "tegne", navn: "Tegnebrettet", hva: "Tegn og mal akkurat det du vil.", kort: "Tegne og male", href: "/tegnebrettet/" },
  { id: "piano", navn: "Pianoboka", hva: "Lær å spille piano med fuglen og bjørnen.", kort: "Spille piano", href: "/pianoboka/" },
  { id: "gitar", navn: "Gitarboka", hva: "Lær å spille gitar.", kort: "Spille gitar", href: "/gitarboka/" },
  { id: "floyte", navn: "Fløyteboka", hva: "Lær å spille blokkfløyte.", kort: "Spille fløyte", href: "/floyteboka/" },
  { id: "spill", navn: "Spill", hva: "Spill sammen med noen.", kort: "Leke sammen", href: "/spill/?fra=barn" }
];

function hilsen() {
  const t = new Date().getHours();
  return t < 5 ? "Hei" : t < 10 ? "God morgen" : t < 18 ? "Hei" : "God kveld";
}
const REPLIKKER = ["Hei! Så fint at du er her!", "Hva vil du gjøre i dag?", "Skal vi finne på noe gøy?", "Du er en god venn.", "Jeg liker å være sammen med deg.", "Hopp og sprett!", "Det er lov å ta en pause.", "Å øve gjør deg flinkere.", "Vil du lese noe for meg?", "Hihi, det kilte!"];

let hjemReplikk = "Hva vil du gjøre?";
VIS.hjem = () => {
  const n = navnet(), d = new Date(), rad = SKATT.dager(), neste = nesteKort(), f = minFigur();
  const venter = klistreVenter();
  return `
  <section class="hero">
    <button type="button" class="scene ${f.bakgrunn === "ingen" ? "tom" : ""}" data-a="kile" aria-label="Figuren din"><span id="hjem-figur">${FIGUR.svg(f, { uttrykk: "vink" })}</span></button>
    <div class="hei">
      <p class="boble" id="hjem-boble">${esc(hjemReplikk)}</p>
      <h1>${hilsen()}${n ? ", " + esc(n) : ""}!</h1>
      <p class="under">${stor(UKEDAG[d.getDay()])} ${datoTekst(d)}</p>
      <div class="merker">
        ${rad ? `<span class="merke-p" data-si="${rad === 1 ? "Du har vært her i dag" : `Du har vært her ${rad} dager på rad`}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2C15 7 19 9 19 15A7 7 0 0 1 5 15C5 11 8 10 8 6C10 7 11 8 11 10C12 8 12.500 5 12 2Z" fill="#ff7a2f" stroke="#1d1a2f" stroke-width="1.800" stroke-linejoin="round"/><path d="M12 13C13.500 15 15 15.500 15 17.500A3 3 0 0 1 9 17.500C9 16 11 15.500 12 13Z" fill="#ffd23f"/></svg> ${rad} ${rad === 1 ? "dag" : "dager på rad"}</span>` : ""}
        ${venter ? `<a class="merke-p lys" href="#skatter/klistre">${venter} ${venter === 1 ? "nytt klistremerke" : "nye klistremerker"}!</a>` : ""}
      </div>
      ${neste ? `<a class="nesteboks" href="#dag/${neste.del}"><span class="nb-i" style="--c:${kortFarge(neste.ikon)}">${IKON.svg(neste.ikon)}</span><span><small>Nå</small><b>${esc(neste.tekst)}</b></span>${strek("hoyre", 30)}</a>`
        : `<a class="nesteboks" href="#dag"><span class="nb-i" style="--c:#fff3a8">${IKON.svg("stjerne")}</span><span><small>Min dag</small><b>Alt er gjort!</b></span>${strek("hoyre", 30)}</a>`}
    </div>
  </section>
  <h2 class="linje">Lær og lek</h2>
  <div class="dorer">${STEDER.map((s, i) => `<div class="dor ${i === 0 ? "bred" : ""}"><a href="${s.href}" aria-label="${s.navn}. ${s.hva}">${TEGNING[s.id]}<span class="dor-t"><b>${s.navn}</b><small>${s.kort}</small></span></a>${lesKnapp(s.navn + ". " + s.hva)}</div>`).join("")}</div>`;
};
LESE.hjem = () => { const n = nesteKort(); return `${hilsen()}${navnet() ? ", " + navnet() : ""}! I dag er det ${UKEDAG[new Date().getDay()]}. ${n ? "Nå er det: " + n.tekst + "." : ""} Hva vil du gjøre?`; };

let kileTid = null;
HANDLING.kile = () => {
  hjemReplikk = REPLIKKER[(REPLIKKER.indexOf(hjemReplikk) + 1 + Math.floor(Math.random() * 3)) % REPLIKKER.length];
  $("hjem-boble").textContent = hjemReplikk;
  $("hjem-figur").innerHTML = FIGUR.svg(minFigur(), { uttrykk: "hurra" });
  PLING.plopp(); si(hjemReplikk);
  clearTimeout(kileTid);
  kileTid = setTimeout(() => { if ($("hjem-figur")) $("hjem-figur").innerHTML = FIGUR.svg(minFigur(), { uttrykk: "vink" }); }, 1900);
};

/* ---------------- Første gang: navnet ---------------- */
function spoerNavn() {
  boks(`<div class="velkommen"><div class="vk-f">${FIGUR.svg(minFigur(), { uttrykk: "vink", storrelse: 150 })}</div>
    <h2>Hei!</h2><p>Hva heter du?</p>
    <form id="navneskjema"><input class="felt stort" id="navn-inn" maxlength="20" autocomplete="off" autocapitalize="words" spellcheck="false" aria-label="Navnet ditt"><button class="knapp">Ferdig</button></form>
    <p class="smaa">Navnet lagres på denne skjermen, og i kontoen til den voksne som er logget inn.</p></div>`, null, "smal");
  $("navneskjema").onsubmit = e => {
    e.preventDefault();
    const n = $("navn-inn").value.trim().slice(0, 20);
    if (!n) { $("navn-inn").focus(); return; }
    SKATT.settProfil({ navn: n });
    lukkBoks(); tegn(); PLING.hurra(); konfetti(); si(`Hei, ${n}! Så fint å møte deg.`);
  };
  setTimeout(() => si("Hei! Hva heter du?"), 400);
}
