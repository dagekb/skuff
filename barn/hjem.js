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
    skole: ut("#a9dcf7", `<path d="M-140 118Q-30 84 90 106T360 98V150H-140Z" fill="#a9d6b0" stroke="none"/><path d="M-140 122H360V150H-140Z" fill="#8fcb7a"/><path d="M70 150Q100 122 112 122H146Q158 122 188 150Z" fill="#a9b2c0"/>
      <circle cx="292" cy="32" r="17" fill="#ffd23f"/><path d="M292 6V0M292 58V64M266 32H260M318 32H324M274 14L269 9M310 14L315 9M274 50L269 55M310 50L315 55" stroke="#ff9f45"/>
      <path d="M129 34V8" fill="none"/><path d="M130 9H156L149 17L156 25H130Z" fill="#ff9f45"/>
      <path d="M34 78H224V122H34Z" fill="#ffc94f"/><path d="M26 79L40 60H218L232 79Z" fill="#c8402c"/><path d="M94 62H164V122H94Z" fill="#ffc94f"/><path d="M84 66L129 32L174 66Z" fill="#c8402c"/><circle cx="129" cy="55" r="8" fill="#fff"/><path d="M129 55V50.500M129 55L132 57" fill="none" stroke-width="2"/>
      <path d="M116 122V88Q129 74 142 88V122Z" fill="#5ab0ff"/><path d="M129 122V83" fill="none" stroke-width="2.400"/>${[42, 66, 172, 196].map(x => `<rect x="${x}" y="86" width="17" height="19" rx="2" fill="#e4f5fb"/><path d="M${x + 8.500} 86V105M${x} 95H${x + 17}" fill="none" stroke-width="1.800"/>`).join("")}
      <path d="M6 124V106" stroke="#7a4a26" stroke-width="7"/><path d="M6 58L-12 86H-4L-16 110H28L16 86H24Z" fill="#3b9160"/><path d="M262 124V104" stroke="#7a4a26" stroke-width="7"/><circle cx="262" cy="90" r="20" fill="#4fa95d"/>
      <g class="an-svev"><rect x="-62" y="28" width="30" height="30" rx="8" fill="#ff8fc4"/><text x="-47" y="51" class="bok">A</text></g><g class="an-svev" style="animation-delay:-1s"><rect x="30" y="25" width="30" height="30" rx="8" fill="#6fce5a"/><text x="45" y="48" class="bok">7</text></g><g class="an-svev" style="animation-delay:-2s"><rect x="200" y="25" width="30" height="30" rx="8" fill="#ff7a4d"/><text x="215" y="48" class="bok">+</text></g><g class="an-svev" style="animation-delay:-1.5s"><rect x="-90" y="76" width="30" height="30" rx="8" fill="#ffd23f"/><text x="-75" y="99" class="bok">s</text></g><g class="an-svev" style="animation-delay:-.5s"><rect x="300" y="76" width="30" height="30" rx="8" fill="#c9b6ff"/><text x="315" y="99" class="bok">&amp;</text></g>`, "-105 0 450 150"),
    skrive: ut("#fff3cf", `<path d="M0 44H240M0 104H240" stroke="#8fc4ff" stroke-width="2.500"/><path d="M0 74H240" stroke="#ffb3b3" stroke-width="2" stroke-dasharray="7 7"/>
      <path d="M36 104L60 44L84 104M45 84H75" fill="none" stroke="#e8dcb8" stroke-width="15"/><path class="an-skriv" pathLength="100" d="M36 104L60 44L84 104M45 84H75" fill="none" stroke="#ff4f3b" stroke-width="9"/>
      <path d="M126 104V44H146Q162 46 160 60Q158 72 144 73Q166 74 166 89Q166 104 148 104Z" fill="none" stroke="#e8dcb8" stroke-width="15"/>
      <g class="an-blyant"><g transform="rotate(28)"><path d="M-9 -58H9V-6L0 14L-9 -6Z" fill="#ffd23f"/><path d="M-9 -6H9L0 14Z" fill="#ffe0b8"/><path d="M-3.500 6H3.500L0 14Z" fill="${I}"/><rect x="-9" y="-70" width="18" height="14" rx="4" fill="#ff8fc4"/><path d="M-9 -50H9" /></g></g>`),
    tegne: ut("#d8f3ff", `<path d="M10 150V40Q10 26 24 26H216Q230 26 230 40V150Z" fill="#fff"/>
      <path class="an-skriv" pathLength="100" d="M46 128A74 74 0 0 1 194 128" fill="none" stroke="#ff4f3b" stroke-width="12"/><path class="an-skriv b" pathLength="100" d="M60 128A60 60 0 0 1 180 128" fill="none" stroke="#ffd23f" stroke-width="12"/><path class="an-skriv c" pathLength="100" d="M74 128A46 46 0 0 1 166 128" fill="none" stroke="#6fce5a" stroke-width="12"/><path class="an-skriv d" pathLength="100" d="M88 128A32 32 0 0 1 152 128" fill="none" stroke="#5ab0ff" stroke-width="12"/>
      <circle cx="42" cy="52" r="13" fill="#ffd23f"/><path d="M42 30V34M42 70V74M20 52H24M60 52H64M27 37L30 40M57 37L54 40M27 67L30 64M57 67L54 64" stroke="#ff9f45"/>
      <g class="an-pensel"><g transform="rotate(34)"><rect x="-5" y="-66" width="10" height="46" rx="4" fill="#b4763f"/><rect x="-7" y="-24" width="14" height="12" fill="#c9d1dc"/><path d="M-7 -12Q-10 2 0 12Q10 2 7 -12Z" fill="#a98bff"/></g></g>`),
    kokebok: ut("#ffe3b0", `<path d="M-200 112H440V150H-200Z" fill="#e0a562"/><path d="M-200 112H440" />
      <g class="an-svev"><path d="M38 66C22 66 18 48 32 42C34 28 58 24 64 34C76 26 92 36 88 46C98 54 90 68 78 66V84H40Z" fill="#fff"/><path d="M40 76H78M52 62V52M66 62V52" fill="none" stroke="#b9c6d3"/></g>
      <path d="M176 104L236 92" stroke="#3a3f4b" stroke-width="10"/><ellipse cx="140" cy="106" rx="44" ry="15" fill="#3a3f4b"/><ellipse cx="140" cy="102" rx="37" ry="10" fill="#5b6170"/>
      <g class="an-hopp"><ellipse cx="140" cy="66" rx="32" ry="12" fill="#c98a36"/><ellipse cx="140" cy="62" rx="32" ry="12" fill="#f6cf7e"/><circle cx="130" cy="60" r="5" fill="#4a5fa8"/><circle cx="142" cy="64" r="5" fill="#ff4f3b"/><circle cx="152" cy="58" r="5" fill="#4a5fa8"/></g>
      <path d="M112 30Q106 22 112 14M168 30Q162 22 168 14" fill="none" stroke="#fff" stroke-width="4"/><circle cx="60" cy="122" r="15" fill="#ff4f3b"/><path d="M60 108L52 104M60 108L68 103M60 108V101" stroke="#3b9160" fill="none"/>
      <path d="M196 34H224L221 70H199Z" fill="#8fd3ff"/><path d="M194 34H226" /><path d="M201 48H219" stroke="#fff"/>`),
    piano: ut("#8fd3ff", `<rect x="14" y="70" width="212" height="90" rx="10" fill="#3b3560"/>` + Array.from({ length: 7 }, (_, i) => `<rect class="${[0, 2, 4].includes(i) ? "an-tast t" + i : ""}" x="${22 + i * 28}" y="80" width="28" height="80" rx="4" fill="#fff"/><circle cx="${36 + i * 28}" cy="136" r="8" fill="${["#ff4f3b", "#ff9a1f", "#ffd23f", "#3cc46b", "#2f8cff", "#9b5cff", "#ff6fb5"][i]}" stroke-width="2.500"/>`).join("") + [0, 1, 3, 4, 5].map(i => `<rect x="${41 + i * 28}" y="80" width="18" height="40" rx="3" fill="${I}"/>`).join("")
      + `<g class="an-hopp"><ellipse cx="58" cy="50" rx="20" ry="18" fill="#ffd23f"/><path d="M75 46L90 50L75 55Z" fill="#ff9f45"/><circle cx="65" cy="44" r="3" fill="${I}" stroke="none"/><path d="M44 50Q54 60 60 48" fill="#e5a91a"/><path d="M54 32Q56 22 64 24" fill="none"/></g>` + note(124, 50, "#ff4f3b") + note(170, 40, "#2f8cff", "b") + note(210, 54, "#3cc46b", "c")),
    gitar: ut("#ffd9a8", `<circle cx="120" cy="80" r="66" fill="#ffc583" stroke="none"/><g transform="rotate(-38 110 88)"><rect x="118" y="78" width="112" height="16" fill="#8a5a35"/><path d="M140 78V94M160 78V94M180 78V94M200 78V94" stroke="#e8c49a" stroke-width="2.500"/><path d="M226 72H252V100H226Z" fill="#b4763f"/><path d="M128 86C132 62 104 52 84 64C64 44 28 58 28 86C28 114 64 128 84 108C104 120 132 110 128 86Z" fill="#ff7a4d"/><circle cx="96" cy="86" r="15" fill="#3a2413"/><rect x="48" y="74" width="8" height="24" rx="2" fill="#3a2413"/><g class="an-streng"><path d="M52 80H238M52 86H238M52 92H238" stroke="#fff" stroke-width="1.800"/></g></g>` + note(38, 46, "#a98bff") + note(196, 128, "#1fb5a8", "b")),
    floyte: ut("#d3f5c4", `<path d="M0 126Q60 104 120 124T240 118V150H0Z" fill="#8fdc6f"/><g transform="rotate(-22 120 80)"><path d="M22 66H40L46 62H196Q206 62 206 66V94Q206 98 196 98H46L40 94H22Q16 80 22 66Z" fill="#fff3cf"/><path d="M50 62V98M174 62V98" /><path d="M56 70H72L66 82H56Z" fill="${I}"/>` + [90, 106, 122, 138, 154].map((x, i) => `<circle class="an-hull" style="animation-delay:${i * .25}s" cx="${x}" cy="80" r="5" fill="#6b4a2b"/>`).join("") + `<circle cx="188" cy="80" r="4" fill="#6b4a2b"/></g>` + note(176, 44, "#ff8fc4") + note(212, 92, "#5ab0ff", "b") + note(56, 40, "#ffb21f", "c")),
    spill: ut("#ffd23f", `<g class="an-terning"><g transform="translate(76 82) rotate(-14)"><rect x="-32" y="-32" width="64" height="64" rx="14" fill="#fff"/>` + [[-16, -16], [16, 16], [0, 0], [16, -16], [-16, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" fill="${I}" stroke="none"/>`).join("") + `</g></g><g class="an-terning b"><g transform="translate(150 96) rotate(16)"><rect x="-26" y="-26" width="52" height="52" rx="12" fill="#ff4f3b"/>` + [[-11, -11], [11, 11]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="none"/>`).join("") + `</g></g><g class="an-svev"><path d="M190 60C190 44 222 44 222 60V70Q222 74 218 72L206 66L194 72Q190 74 190 70Z" fill="#a98bff"/><circle cx="200" cy="58" r="3" fill="${I}" stroke="none"/><circle cx="212" cy="58" r="3" fill="${I}" stroke="none"/></g>` + stj(30, 34, 9, "#fff") + stj(120, 30, 7, "#ff8fc4", 'class="an-blink"') + stj(218, 122, 8, "#fff", 'class="an-blink b"'))
  };
})();

const STEDER = [
  { id: "skole", navn: "Skolen", hva: "Øv i alle fagene på skolen, og les i lærebøkene.", kort: "Alle fagene, med øving og lærebøker", href: "/skolen/?fra=barn" },
  { id: "skrive", navn: "Skriveboka", hva: "Skriv bokstaver og ord med fingeren.", kort: "Skrive bokstaver", href: "/skriveboka/" },
  { id: "tegne", navn: "Tegnebrettet", hva: "Tegn og mal akkurat det du vil.", kort: "Tegne og male", href: "/tegnebrettet/" },
  { id: "kokebok", navn: "Kokeboka", hva: "Lag mat! Velg en rett, og følg bildene.", kort: "Lage mat med bilder", href: "/oppskrifter/?fra=barn" },
  { id: "piano", navn: "Pianoboka", hva: "Lær å spille piano med fuglen og bjørnen.", kort: "Spille piano", href: "/pianoboka/" },
  { id: "gitar", navn: "Gitarboka", hva: "Lær å spille gitar.", kort: "Spille gitar", href: "/gitarboka/" },
  { id: "floyte", navn: "Fløyteboka", hva: "Lær å spille blokkfløyte.", kort: "Spille fløyte", href: "/floyteboka/" },
  { id: "spill", navn: "Spill", hva: "Spill sammen med noen.", kort: "Leke sammen", href: "/spill/?fra=barn" }
];

// Spillene til de minste (/spill/<mappe>/). Bildene lages av spill/lag/bilder.js.
const SMAASPILL = [
  { id: "reven", navn: "Hjelp reven hjem", hva: "Legg piler, så går reven dit du vil.", kort: "Legg piler og finn veien" },
  { id: "vendespill", navn: "Vendespill", hva: "Snu to kort, og finn to som er like.", kort: "Finn to like" },
  { id: "isbutikken", navn: "Isbutikken", hva: "Et dyr bestiller is, og du lager den.", kort: "Lag is til dyrene" },
  { id: "let", navn: "Let i bildet", hva: "Finn tingene og musene i de store bildene.", kort: "Finn tingene og musene" }
];

// Sider den voksne har slått av for profilen, eller som ikke er med i kontoen, vises ikke (PINMUR og «av» i /konto.js)
const faar = sti => !window.PINMUR || !PINMUR.kan || PINMUR.kan(PINMUR.omraadeFor(sti));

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
  <div class="dorer">${STEDER.filter(s => faar(s.href)).map((s, i) => `<div class="dor ${i === 0 ? "bred" : ""}"><a href="${s.href}" aria-label="${s.navn}. ${s.hva}">${TEGNING[s.id]}<span class="dor-t"><b>${s.navn}</b><small>${s.kort}</small></span></a>${lesKnapp(s.navn + ". " + s.hva)}</div>`).join("")}</div>
  ${!faar("/spill/") ? "" : `<h2 class="linje">Små spill</h2>
  <div class="dorer spillrad">${SMAASPILL.map(s => `<div class="dor"><a href="/spill/${s.id}/?fra=barn" aria-label="${s.navn}. ${s.hva}"><img src="/spill/bilder/${s.id}.svg" alt="" width="240" height="150"><span class="dor-t"><b>${s.navn}</b><small>${s.kort}</small></span></a>${lesKnapp(s.navn + ". " + s.hva)}</div>`).join("")}</div>`}`;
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
