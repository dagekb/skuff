// Øvelsene. Hver øvelse får oppgaven (o) og scenen (K) fra bok.js, og kaller K.ferdig() når barnet er i mål.
// Store bokstaver i de første kapitlene, små etterpå, hvis ikke en voksen har valgt noe annet. _stor settes når en økt begynner.
let _stor = true;
const kanSmaa = () => KAPITLER.some(k => !k.stor && k.id !== "tall" && ferdigeI(k) > (k.id === "smaa" ? 2 : 0));
const F = o => S.innst.skrift === "store" || (S.innst.skrift === "auto" && _stor) ? o.toUpperCase() : o;
const skrift = (t, em = 1) => HAND.svg(t, { em });
const ORDSETT = new Set(ORDLISTE);
const ROS = ["Bra!", "Kjempefint!", "Der satt den!", "Så flink du er!", "Helt riktig!", "Nydelig skrevet!", "Yes!", "Akkurat sånn!"];
const el = (tag, klasse, inn, html) => { const e = document.createElement(tag); if (klasse) e.className = klasse; if (html != null) e.innerHTML = html; if (inn) inn.appendChild(e); return e; };
const knapp = (klasse, inn, html, gjor) => { const b = el("button", klasse, inn, html); b.type = "button"; b.addEventListener("click", gjor); return b; };
const TALLORD = ["null", "en", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni", "ti", "elleve", "tolv", "tretten", "fjorten", "femten", "seksten", "sytten", "atten", "nitten"];
const TIERE = ["", "", "tjue", "tretti", "førti", "femti", "seksti", "sytti", "åtti", "nitti"];
const tallord = n => n < 20 ? TALLORD[n] : TIERE[Math.floor(n / 10)] + (n % 10 ? TALLORD[n % 10] : "");

// Vanlige skrivefeil, brukt i «rett feilen» og «hvilket ord er riktig?». Aldri et ord som finnes.
const BYTTE = { o: "åu", "å": "oa", u: "oy", y: "iu", i: "ye", e: "æi", "æ": "ea", "ø": "oå", d: "bt", b: "dp", t: "dk", k: "gt", g: "kj", p: "bq", v: "fw", f: "v", s: "z", a: "eå", n: "mh", m: "n", l: "i", j: "gi", r: "n", h: "n" };
function byttFeil(ord) {
  const ut = [];
  [...ord].forEach((c, i) => [...(BYTTE[c] || "")].forEach(b => { const f = ord.slice(0, i) + b + ord.slice(i + 1); if (!ORDSETT.has(f)) ut.push({ i, feil: f }); }));
  return ut;
}
function feilord(ord, antall = 2) {
  const ut = new Set(), leggTil = f => { if (f !== ord && !ORDSETT.has(f)) ut.add(f); };
  const m = ord.match(/([bdfgklmnprst])\1/); if (m) leggTil(ord.replace(m[0], m[1]));
  else { const e = ord.match(/[aeiouyæøå]([bdfgklmnprst])(?![bdfgklmnprst])/); if (e) leggTil(ord.slice(0, e.index + 1) + e[1] + ord.slice(e.index + 1)); }
  [["skj", "sj"], ["kj", "skj"], ["sj", "skj"], ["øy", "oi"], ["au", "æu"], ["ei", "ai"], ["ng", "n"], ["hv", "v"], ["hj", "j"], ["gj", "j"]].forEach(([a, b]) => { if (ord.includes(a)) leggTil(ord.replace(a, b)); });
  bland(byttFeil(ord)).slice(0, 6).forEach(x => leggTil(x.feil));
  return bland([...ut].slice(0, 2).concat(bland([...ut].slice(2)))).slice(0, antall);
}
// Bokstaven(e) som er vanskeligst i ordet: dobbel konsonant, æøå, sammensatte lyder, ellers en vokal.
function luke(ord) {
  const m = ord.match(/skj|stj|kj|sj|ng|øy|au|ai|ei|hj|hv|gj|([bdfgklmnprst])\1|[æøå]/) || ord.slice(1).match(/[aeiouy]/);
  const i = m ? ord.indexOf(m[0], m.index) : 0, n = m ? m[0].length : 1; return Array.from({ length: n }, (_, j) => i + j);
}

const OVELSER = {
  // Se, og spor etterpå
  spor(o, K) {
    const ord = F(o.ord); K.bilde(o.bilde);
    K.boble(`Se hvordan jeg skriver «${ord}».`, { tale: `Se hvordan jeg skriver ${o.ord}.` });
    const boks = el("div", "", K.arbeid); let v = null, s = null;
    const start = () => { if (v) v.stopp(); if (s) return; b.remove(); K.boble("Nå er det din tur! Start på den grønne prikken."); boks.innerHTML = "";
      s = HAND.spor(boks, ord, { hoyde: () => K.hoyde(), streng: S.innst.streng, vinkel: +S.innst.vinkel, hendelse(t, i) {
        if (t === "strek") LYD.strek(); if (t === "bokstav") LYD.bokstav(i.nr);
        if (t === "feil") { LYD.nesten(); K.humor("oi", 900); K.boble({ start: "Start på den grønne prikken.", retning: "Andre veien! Start på den grønne prikken.", rekkefolge: "Ta strekene i rekkefølge. Nå er det nummer " + i.strek + ".", utenfor: "Ops, utenfor veien! Fortsett der prikken er." }[i.type], { stille: S.innst.tale ? false : true }); }
      }, ferdig(r) { K.ferdig({ feil: 0, stjerne: r.presisjon }); } });
    };
    v = HAND.vis(boks, ord, { hoyde: () => K.hoyde(), fart: Math.max(1, ord.length / 5), ferdig: () => setTimeout(start, 700) });
    const b = knapp("big teal", el("div", "midt", K.arbeid), "Nå kan jeg! ✋", start);
    K.rydd(() => { v.stopp(); if (s) s.stopp(); });
    K.verktoy({ igjen: () => { if (s) s.igjen(); else v.igjen(); } });
  },
  // Skriv med vink: ordet står over, og rutene har svake bokstaver eller startprikker
  vink(o, K) {
    const ord = F(o.ord); K.bilde(o.bilde, ord);
    K.boble(o.igjen ? `En gang til: «${ord}».` : `Skriv «${ord}».`, { tale: o.igjen ? `En gang til. Skriv ${o.ord}.` : `Skriv ${o.ord}.` });
    K.felt(ord, { vink: o.svak ? "skygge" : "start" });
  },
  bilde(o, K) {
    K.bilde(o.bilde, "", o.ord); K.boble("Hva er dette? Skriv ordet.", { etter: () => {} });
    K.felt(F(o.ord), { hemmelig: true });
  },
  diktat(o, K) {
    if (!TALE.kan()) return OVELSER.bilde(o, K);
    K.lytt(o.ord); K.boble("Hør ordet, og skriv det.", { etter: () => setTimeout(() => TALE.si(o.ord), 250) });
    K.felt(F(o.ord), { hemmelig: true, etter: () => K.bilde(o.bilde) });
  },
  mangler(o, K) {
    const hull = luke(o.ord), ord = F(o.ord); K.bilde(o.bilde, "", o.ord);
    K.boble(hull.length > 1 ? "Noen bokstaver er borte! Skriv dem." : "En bokstav er borte! Hvilken?");
    K.felt(ord, { fast: [...ord].map((_, i) => i).filter(i => !hull.includes(i)), hemmelig: true });
  },
  // Bokstavene har rotet seg. Skriv ordet, eller trykk på brikkene i riktig rekkefølge.
  stokk(o, K) {
    const ord = F(o.ord); K.bilde(o.bilde, "", o.ord); K.boble("Bokstavene har rotet seg! Skriv ordet riktig.");
    let b = [...ord].map((c, i) => ({ c, i })); for (let n = 0; n < 9; n++) { b = bland(b); if (b.map(x => x.c).join("") !== ord) break; }
    const rad = el("div", "brikker", K.arbeid); let f;
    const knapper = b.map(x => { const k = knapp("brikke", rad, skrift(x.c, 1.05), () => { if (!k.disabled) f.skriv(x.c); }); k.dataset.c = x.c; k.setAttribute("aria-label", x.c); return k; });
    f = K.felt(ord, { hemmelig: true, ok: i => { const k = knapper.find(q => q.dataset.c === i.tegn && !q.disabled); if (k) { k.disabled = true; k.classList.add("borte"); } }, tom: () => knapper.forEach(k => { k.disabled = false; k.classList.remove("borte"); }) });
  },
  // Én bokstav er feil. Finn den, og skriv den riktige.
  rett(o, K) {
    const feil = trekk(byttFeil(o.ord)); if (!feil) return OVELSER.mangler(o, K);
    K.bilde(o.bilde, "", o.ord); K.boble("Én bokstav er feil. Trykk på den!");
    const rad = el("div", "brikker", K.arbeid), ord = F(o.ord); let bom = 0;
    [...F(feil.feil)].forEach((c, i) => { const k = knapp("brikke stor", rad, skrift(c, 1.4), () => {
      if (i !== feil.i) { bom++; LYD.nesten(); k.classList.remove("rist"); void k.offsetWidth; k.classList.add("rist"); K.humor("tenk", 900); K.boble("Den er riktig. Prøv en annen!"); return; }
      LYD.riktig(); rad.remove(); K.humor("jubel", 900); K.boble("Der er den! Skriv den riktige bokstaven.");
      K.felt(ord, { fast: [...ord].map((_, j) => j).filter(j => j !== i), hemmelig: true, bom });
    }); k.setAttribute("aria-label", c); });
    K.verktoy({});
  },
  // Hvilket ord er riktig skrevet? Etterpå skrives det fra hukommelsen.
  velg(o, K) {
    K.bilde(o.bilde, "", o.ord); K.boble("Hvilket ord er riktig?"); let bom = 0;
    const rad = el("div", "valgord", K.arbeid);
    bland([o.ord].concat(feilord(o.ord))).forEach(w => { const k = knapp("ordkort", rad, skrift(F(w), 1), () => {
      if (w !== o.ord) { bom++; LYD.nesten(); k.disabled = true; K.humor("tenk", 900); K.boble("Ikke helt. Se en gang til!"); return; }
      LYD.riktig(); K.humor("jubel", 900); [...rad.children].forEach(q => { q.disabled = true; if (q !== k) q.classList.add("borte"); else q.classList.add("rett"); }); K.boble("Ja! Se godt på ordet.");
      setTimeout(() => { if (!K.lever()) return; rad.remove(); K.boble("Kan du skrive det nå?"); K.felt(F(o.ord), { hemmelig: true, bom }); }, 1500);
    }); k.setAttribute("aria-label", w); });
    K.verktoy({});
  },
  // kj, skj eller sj? Velg, og skriv det som mangler.
  lydvalg(o, K) {
    const m = o.ord.match(o.lyd.m); if (!m) return OVELSER.mangler(o, K);
    const riktig = m[0], i0 = m.index, ord = F(o.ord), hull = [...riktig].map((_, i) => i0 + i); let bom = 0;
    K.bilde(o.bilde, "", o.ord); K.boble("Hva mangler? Hør på ordet.", { etter: () => setTimeout(() => TALE.si(o.ord), 200) });
    const vis = el("div", "lukeord", K.arbeid, skrift(F(o.ord.slice(0, i0)), 1.3) + `<span class="hull">?</span>` + skrift(F(o.ord.slice(i0 + riktig.length)), 1.3)), rad = el("div", "valgord", K.arbeid);
    bland([riktig].concat(o.lyd.v.filter(x => x !== riktig).slice(0, 2))).forEach(w => { const k = knapp("ordkort", rad, skrift(F(w), 1), () => {
      if (w !== riktig) { bom++; LYD.nesten(); k.disabled = true; K.humor("tenk", 900); K.boble("Den lyden skrives på en annen måte her."); return; }
      LYD.riktig(); K.humor("jubel", 900); vis.remove(); rad.remove(); K.boble(`Ja, ${riktig}! Skriv det i rutene.`, { tale: "Ja! Skriv det i rutene." });
      K.felt(ord, { fast: [...ord].map((_, j) => j).filter(j => !hull.includes(j)), bom });
    }); k.setAttribute("aria-label", w); });
    K.verktoy({});
  },

  // ---- Bokstaver ----
  bokstav(o, K) {
    const c = o.ord, slik = HAND.TEGN[c].slik, navn = c === c.toLowerCase() ? c : "stor " + c;
    K.boble(slik, { tale: slik }); const boks = el("div", "", K.arbeid); let s = null, v = null;
    const b = knapp("big teal", el("div", "midt", K.arbeid), "Nå kan jeg! ✋", () => spor());
    function spor() { if (s) return; v.stopp(); b.remove(); boks.innerHTML = ""; K.boble("Følg streken. Start på den grønne prikken.");
      s = HAND.spor(boks, c, { hoyde: () => K.hoyde(), streng: S.innst.streng, vinkel: +S.innst.vinkel, hendelse(t, i) { if (t === "strek") LYD.strek(); if (t === "feil") { LYD.nesten(); K.humor("oi", 900); K.boble({ start: "Start på den grønne prikken.", retning: "Andre veien!", rekkefolge: "Ta strek nummer " + i.strek + " først.", utenfor: "Fortsett der prikken er." }[i.type]); } },
        ferdig() { LYD.riktig(); K.humor("jubel", 1200); setTimeout(() => { if (!K.lever()) return; s.stopp(); boks.remove(); K.boble(`Skriv ${navn} tre ganger. Først oppå den grå.`); K.felt(c + c + c, { vink: ["skygge", "start", false], bokstav: true }); }, 700); } });
      K.verktoy({ igjen: () => s.igjen() }); }
    v = HAND.vis(boks, c, { hoyde: () => K.hoyde(), fart: 0.8 }); K.verktoy({ igjen: () => { TALE.si(slik); v.igjen(); } });
    K.rydd(() => { v.stopp(); if (s) s.stopp(); });
  },

  // ---- Setninger ----
  storbokstav(o, K) {
    const t = o.s.t, liten = t[0].toLowerCase() + t.slice(1, -1); K.bilde(o.s.b); K.boble("Hvilken bokstav skal være stor? Trykk på den."); let bom = 0;
    const rad = el("div", "setning", K.arbeid), tegn = [];
    liten.split(" ").forEach(w => { const g = el("span", "ord", rad); [...w].forEach(c => { const i = tegn.length; const k = knapp("bt", g, skrift(c, .9), () => trykk(i)); k.setAttribute("aria-label", c); tegn.push(k); }); });
    function trykk(i) {
      if (i) { bom++; LYD.nesten(); tegn[i].classList.remove("rist"); void tegn[i].offsetWidth; tegn[i].classList.add("rist"); K.boble("Den første bokstaven i setningen skal være stor."); return; }
      if (tegn[0].classList.contains("rett")) return;
      tegn[0].innerHTML = skrift(t[0], .9); tegn[0].classList.add("rett"); tegn.forEach(q => q.disabled = true); LYD.riktig(); K.boble("Hvilket tegn skal stå til slutt?");
      const v = el("div", "valgord", K.arbeid); [".", "?", "!"].forEach(c => { const k = knapp("ordkort smal", v, skrift(c, 1.1), () => {
        if (c !== o.s.s) { bom++; LYD.nesten(); k.disabled = true; K.boble({ ".": "Dette er en helt vanlig setning. Da passer punktum.", "?": "Setningen spør om noe. Da passer spørsmålstegn.", "!": "Dette roper vi ut! Da passer utropstegn." }[o.s.s]); return; }
        rad.lastElementChild.insertAdjacentHTML("beforeend", `<span class="bt rett">${skrift(c, .9)}</span>`); v.remove(); K.ferdig({ feil: bom, tekst: t });
      }); k.setAttribute("aria-label", { ".": "punktum", "?": "spørsmålstegn", "!": "utropstegn" }[c]); });
    }
    K.verktoy({});
  },
  mellomrom(o, K) {
    const t = o.s.t, alt = [...t], rad = el("div", "setning tett", K.arbeid); let igjen = t.split(" ").length - 1, bom = 0; K.bilde(o.s.b);
    K.boble("Ordene har klistret seg sammen! Trykk der det skal være mellomrom.");
    const c = alt.filter(x => x !== " "), etter = new Set(); let n = 0; alt.forEach(x => { if (x === " ") etter.add(n - 1); else n++; });
    const glipper = [];
    c.forEach((x, i) => { el("span", "bt", rad, skrift(x, .9)); if (i < c.length - 1) { const k = el("button", "glippe", rad); k.type = "button"; k.setAttribute("aria-label", `Mellomrom etter ${x}`); glipper.push(k); } });
    // Mellomrommene er smale. Trykket gjelder det nærmeste, så man slipper å treffe helt nøyaktig.
    rad.onclick = e => {
      let i = glipper.indexOf(e.target.closest(".glippe")), bd = 60;
      if (i < 0) glipper.forEach((k, n) => { const r = k.getBoundingClientRect(), d = Math.abs(r.x + r.width / 2 - e.clientX) + Math.max(0, Math.abs(r.y + r.height / 2 - e.clientY) - r.height / 2) * 3; if (d < bd) { bd = d; i = n; } });
      if (i < 0 || glipper[i].disabled) return; const k = glipper[i];
      if (!etter.has(i)) { bom++; LYD.nesten(); K.humor("tenk", 900); K.boble("Der er vi midt i et ord. Les en gang til!"); return; }
      k.classList.add("aapen"); k.disabled = true; LYD.bokstav(8 - igjen); if (!--igjen) K.ferdig({ feil: bom, tekst: t });
    };
    K.verktoy({});
  },
  stokksetning(o, K) {
    const t = o.s.t, ord = t.split(" "), maal = el("div", "setning", K.arbeid), rad = el("div", "valgord", K.arbeid); let n = 0, bom = 0; K.bilde(o.s.b);
    K.boble("Sett ordene i riktig rekkefølge. Hvilket ord har stor bokstav?");
    let b = ord.map((w, i) => ({ w, i })); for (let k = 0; k < 9; k++) { b = bland(b); if (b.map(x => x.w).join(" ") !== t) break; }
    b.forEach(x => { const k = knapp("ordkort", rad, skrift(x.w, .8), () => {
      if (x.w !== ord[n]) { bom++; LYD.nesten(); k.classList.remove("rist"); void k.offsetWidth; k.classList.add("rist"); K.boble(n ? "Ikke det ordet enda. Les det du har så langt." : "Setningen begynner med stor bokstav."); return; }
      el("span", "ord ny", maal, skrift(x.w, .9)); k.disabled = true; k.classList.add("borte"); LYD.bokstav(n); if (++n === ord.length) { rad.remove(); K.ferdig({ feil: bom, tekst: t }); }
    }); k.setAttribute("aria-label", x.w); });
    K.verktoy({});
  },
  fyll(o, K) {
    const t = o.s.t, ord = t.slice(0, -1).split(" "); K.bilde(o.s.b);
    const mulige = ord.map((w, i) => ({ w, i })).filter(x => x.i && /^[a-zæøå]{3,8}$/.test(x.w)), v = mulige.sort((a, b) => b.w.length - a.w.length)[Math.floor(Math.random() * Math.min(2, mulige.length))];
    if (!v) return OVELSER.stokksetning(o, K);
    const andre = bland(SETNINGER.flatMap(s => s.t.slice(0, -1).split(" ")).filter(w => /^[a-zæøå]{3,8}$/.test(w) && w !== v.w && Math.abs(w.length - v.w.length) < 3 && !ord.includes(w))).slice(0, 2); let bom = 0;
    const rad = el("div", "setning", K.arbeid, ord.map((w, i) => { const s = i === ord.length - 1 ? o.s.s : ""; return i === v.i ? `<span class="ord hull">?</span>` + (s ? `<span class="ord">${skrift(s, .85)}</span>` : "") : `<span class="ord">${skrift(w + s, .85)}</span>`; }).join("")), valg = el("div", "valgord", K.arbeid);
    K.boble("Hvilket ord mangler?", { etter: () => setTimeout(() => TALE.si(t), 200) });
    bland([v.w].concat(andre)).forEach(w => { const k = knapp("ordkort", valg, skrift(w, .85), () => {
      if (w !== v.w) { bom++; LYD.nesten(); k.disabled = true; K.boble("Les setningen med det ordet. Passer det?"); return; }
      LYD.riktig(); valg.remove(); K.boble("Ja! Skriv ordet."); K.felt(w, { hemmelig: true, bom, alltidLiten: true, tekst: t });
    }); k.setAttribute("aria-label", w); });
    K.verktoy({});
  },
  skrivsetning(o, K) {
    K.bilde(o.s.b, "", ""); el("div", "setning modellset", K.arbeid, o.s.t.split(" ").map(w => `<span class="ord">${skrift(w, .8)}</span>`).join(""));
    K.boble("Skriv setningen. Husk mellomrom.", { etter: () => setTimeout(() => TALE.si(o.s.t), 200) }); K.linje(o.s.t);
  },
  diktatsetning(o, K) {
    if (!TALE.kan()) return OVELSER.skrivsetning(o, K);
    K.lytt(o.s.t); K.boble("Hør setningen, og skriv den.", { etter: () => setTimeout(() => TALE.si(o.s.t), 250) });
    const kikk = el("div", "setning modellset", K.arbeid, o.s.t.split(" ").map(w => `<span class="ord">${skrift(w, .8)}</span>`).join("")); kikk.hidden = true;
    K.linje(o.s.t, { kikk: () => { kikk.hidden = !kikk.hidden; if (!kikk.hidden) setTimeout(() => kikk.hidden = true, 4000); } });
  },

  // ---- Tall og klokke ----
  siffer(o, K) {
    const c = o.ord, slik = HAND.TEGN[c].slik; K.boble(slik, { tale: `Tallet ${tallord(+c)}. ${slik}` }); const boks = el("div", "", K.arbeid); let s = null;
    const v = HAND.vis(boks, c, { hoyde: () => K.hoyde(), fart: 0.8 }), b = knapp("big teal", el("div", "midt", K.arbeid), "Nå kan jeg! ✋", () => {
      v.stopp(); b.remove(); boks.innerHTML = ""; K.boble("Følg streken. Start på den grønne prikken.");
      s = HAND.spor(boks, c, { hoyde: () => K.hoyde(), streng: S.innst.streng, vinkel: +S.innst.vinkel, hendelse(t) { if (t === "strek") LYD.strek(); if (t === "feil") { LYD.nesten(); K.boble("Start på den grønne prikken, og følg pilene."); } },
        ferdig() { LYD.riktig(); setTimeout(() => { if (!K.lever()) return; s.stopp(); boks.remove(); K.boble(`Skriv ${c} tre ganger.`); K.felt(c + c + c, { vink: ["skygge", "start", false], bokstav: true }); }, 600); } });
      K.verktoy({ igjen: () => s.igjen() });
    });
    K.verktoy({ igjen: () => v.igjen() }); K.rydd(() => { v.stopp(); if (s) s.stopp(); });
  },
  tell(o, K) {
    const b = trekk(["🐟", "🐚", "🦀", "⭐", "🍎", "🐠", "🌸", "🎈"]); K.boble("Hvor mange er det? Tell og skriv tallet.");
    const r = el("div", "tellerad", K.arbeid); for (let i = 0; i < o.n; i++) { const k = knapp("telleting", r, b, () => { if (!k.classList.contains("talt")) { k.classList.add("talt"); LYD.bokstav(i % 8); k.dataset.n = r.querySelectorAll(".talt").length; } }); k.setAttribute("aria-label", "Ting å telle"); }
    K.felt(String(o.n), { hemmelig: true, tall: true, tekst: tallord(o.n) });
  },
  tallord(o, K) {
    el("div", "bigtall", K.modell, skrift(String(o.n), 1)); K.boble("Skriv tallet med bokstaver.", { etter: () => setTimeout(() => TALE.si(tallord(o.n)), 200) });
    if (o.vink) el("div", "modellord", K.modell, skrift(F(tallord(o.n)), 1)); K.felt(F(tallord(o.n)), { hemmelig: !o.vink });
  },
  talldiktat(o, K) {
    const t = tallord(o.n); K.lytt(t); el("div", "modellord", K.modell, skrift(t, .9)); K.boble("Skriv tallet med siffer.", { etter: () => setTimeout(() => TALE.si(t), 200) });
    K.felt(String(o.n), { hemmelig: true, tall: true, tekst: t });
  },
  klokke(o, K) {
    const { h, m, slag } = o, neste = h % 12 + 1, setn = m === 0 ? ["Klokka er", h] : m === 30 ? ["Klokka er halv", neste] : m === 15 ? ["Klokka er kvart over", h] : ["Klokka er kvart på", neste], hele = setn[0] + " " + tallord(setn[1]) + ".";
    el("div", "klokkeboks", K.modell, klokkeSvg(h, m));
    if (slag === "digital") {
      el("div", "setning", K.arbeid, hele.split(" ").map(w => `<span class="ord">${skrift(w, .75)}</span>`).join("")); K.boble("Skriv det slik det står på en klokke med tall.", { tale: hele + " Skriv det med tall." });
      const t = h + ":" + String(m).padStart(2, "0"); K.felt(t, { fast: [t.indexOf(":")], hemmelig: true, tall: true, tekst: hele });
    } else {
      el("div", "setning", K.arbeid, setn[0].split(" ").map(w => `<span class="ord">${skrift(w, .85)}</span>`).join("") + `<span class="ord hull">?</span>`); K.boble("Hva er klokka? Skriv det som mangler.");
      if (o.siffer) K.felt(String(setn[1]), { hemmelig: true, tall: true, tekst: hele }); else K.felt(tallord(setn[1]), { hemmelig: true, alltidLiten: true, tekst: hele });
    }
  }
};

function klokkeSvg(h, m) {
  const v = m * 6, t = (h % 12) * 30 + m * 0.5, p = (g, r) => [100 + r * Math.sin(g * Math.PI / 180), 100 - r * Math.cos(g * Math.PI / 180)];
  return `<svg class="klokkesvg" viewBox="0 0 200 200" role="img" aria-label="Klokke"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#1d1a2f" stroke-width="7"/>` +
    Array.from({ length: 60 }, (_, i) => { const a = p(i * 6, 88), b = p(i * 6, i % 5 ? 83 : 78); return `<path d="M${a}L${b}" stroke="#1d1a2f" stroke-width="${i % 5 ? 1.5 : 4}"/>`; }).join("") +
    Array.from({ length: 12 }, (_, i) => { const a = p((i + 1) * 30, 66); return `<text x="${a[0]}" y="${a[1] + 7}" text-anchor="middle" font-family="'Baloo 2',system-ui,sans-serif" font-weight="800" font-size="21" fill="#1d1a2f">${i + 1}</text>`; }).join("") +
    `<g class="viser time" style="transform:rotate(${t}deg)"><path d="M100 108V68" stroke="#ff4f3b" stroke-width="10" stroke-linecap="round"/></g><g class="viser minutt" style="transform:rotate(${v}deg)"><path d="M100 110V50" stroke="#2f8bff" stroke-width="6.5" stroke-linecap="round"/></g><circle cx="100" cy="100" r="7" fill="#1d1a2f"/></svg>`;
}
