/* ============================================================
   Gitarboka: de animerte forklaringene

   Hver scene er en funksjon (el, p, c) som tegner i el og svarer
   med en funksjon som rydder opp. c.om(ms, f) kjører noe senere,
   c.igjen(f, ms) gjentar, og c.lyd er usann når det leses høyt.
   Med «redusert bevegelse» hopper alt rett til sluttbildet.
   ============================================================ */
const SCENER = (() => {
  const { INK, F, vent, rolig } = HB;
  const dele = (el, h) => { el.innerHTML = h; return [...el.children]; };
  const spill = (c, s, b, o = {}) => { if (c.lyd) LYD.spill(GREP.tone(s, b, o), { klang: "gitar", styrke: o.styrke || .7, demp: o.demp, lengde: o.lengde }); };
  const navn = (s, b) => LYD.norsk(GREP.tone(s, b));
  const ord = n => ({ 1: "pekefinger", 2: "langfinger", 3: "ringfinger", 4: "lillefinger" }[n]);
  // Et slag over strengene med lyd og svingende strenger
  function slaa(c, g, hals, felt, { ned = true, hvor = "alle", demp, styrke = .5, kapo } = {}) {
    const t = GREP.klang(g, { kapo }).map((m, i) => ({ m, s: 6 - i })).filter(x => x.m !== null);
    let l = t; if (hvor === "bass") l = t.slice(0, 1); else if (hvor === "lyse") l = t.filter(x => x.s <= 4).slice(-3); else if (!ned) l = t.filter(x => x.s <= 4);
    if (demp && hvor === "alle") l = t.filter(x => x.s >= 4);
    if (c.lyd) LYD.akkord(l.map(x => x.m), { ned, styrke, demp });
    if (felt) felt.dra(ned ? "ned" : "opp", { hvor, demp });
    if (hals) l.forEach(x => hals.sving(x.s, { demp }));
  }

  // Så mange toner at den siste takten blir hel
  function heltakt(s, n) { if (!n) return 999; let k = n; while (k < s.hend.length && Math.abs(((s.hend[k].t - s.opptakt) / s.taktlengde + 9) % 1) > .001) k++; return k; }
  // Notetegnet for en lengde, til klossene
  function notetegn(x) {
    if (x < 0) return `<svg viewBox="0 0 24 40"><path d="M9 6l7 9-6 7 7 9c-7-3-11 0-6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const hul = x >= 2, prikk = [1.5, 3].includes(x);
    return `<svg viewBox="0 0 ${prikk ? 32 : 24} 40"><ellipse cx="9" cy="33" rx="6.6" ry="4.8" transform="rotate(-20 9 33)" ${hul ? 'fill="none" stroke="currentColor" stroke-width="2.8"' : 'fill="currentColor"'}/>${x < 4 ? '<path d="M15 31V5" stroke="currentColor" stroke-width="2.6"/>' : ""}${x === .5 ? '<path d="M15 5q1 7 6 9t1 9" fill="none" stroke="currentColor" stroke-width="2.8"/>' : ""}${prikk ? '<circle cx="24" cy="32" r="2.8" fill="currentColor"/>' : ""}</svg>`;
  }

  const S = {
    // Hele gitaren. del: ["hode", …] lyser og får navn én etter én.
    gitar(el, p, c) {
      const d = p.del || []; let k = 0;
      const vis = () => { el.innerHTML = TEGN.gitar({ lys: d.slice(k, k + 1), merkelapper: d.slice(0, k + 1) }); };
      if (rolig() || d.length < 2) { el.innerHTML = TEGN.gitar({ lys: d, merkelapper: d }); return; }
      vis(); c.igjen(() => { if (k < d.length - 1) { k++; vis(); } }, 1100);
    },
    sitte(el, p) { el.innerHTML = `<div class="to-bilder">${p.begge ? `<figure>${TEGN.spiller({ feil: true })}<figcaption class="nei">✕ Krum rygg</figcaption></figure><figure>${TEGN.spiller({})}<figcaption class="ja">✓ Rett rygg</figcaption></figure>` : `<figure class="stor">${TEGN.spiller({ lys: p.lys, pynt: p.pynt })}</figure>`}</div>`; },
    figur(el, p, c) { el.innerHTML = `<div class="hoppende">${TEGN.spiller({ pynt: p.pynt || "hatt" })}</div>`; if (p.toner) p.toner.forEach((n, i) => c.om(i * 170, () => c.lyd && LYD.spill(n, { klang: "gitar", styrke: .5 }))); },
    plekter(el, p) { el.innerHTML = `<div class="plekt steg${p.steg || 3}">${TEGN.plekterhand()}</div>`; },
    hand(el, p, c) {
      const l = p.lys || []; let k = 0; const vis = () => { el.innerHTML = `<div class="haand">${TEGN.hand({ sett: p.sett || "tall", lys: l.slice(k, k + 1) })}</div>`; };
      vis(); if (l.length > 1 && !rolig()) c.igjen(() => { k = (k + 1) % l.length; vis(); }, 1000);
    },
    // Strengene fra tykk til tynn, eller en liste
    strenger(el, p, c) {
      const [b, t] = dele(el, `<div></div><p class="sctekst"></p>`), h = HALS.lag(b, { hand: false });
      const l = p.liste || [6, 5, 4, 3, 2, 1], o = p.ord || {}; let k = 0;
      const neste = () => { const s = l[k % l.length]; h.sving(s, { styrke: 1.4 }); h.merk([[s, 0, "vil"]]); spill(c, s, 0); t.innerHTML = `<b class="stor">${navn(s, 0)}</b> ${o[s] || (s === 6 ? "den tykkeste" : s === 1 ? "den tynneste" : "")}`; k++; };
      c.om(250, neste); c.igjen(() => { if (k < l.length * (p.runder || 1)) neste(); }, p.fart || 1100, 250);
      return () => h.stopp();
    },
    // Toner på halsen, én og én: [[streng, bånd, finger], …]
    hals(el, p, c) {
      const [b, t] = dele(el, `<div></div><p class="sctekst">${p.tekst || ""}</p>`), h = HALS.lag(b, { hand: p.hand, fra: p.fra, til: p.til, pos: p.pos });
      if (p.merk) h.merk(p.merk);
      const l = p.toner || []; let k = 0;
      const neste = async () => { const q = l[k++ % l.length], [s, bb, f] = q; await h.finger(s, bb, f, 330); if (c.dod) return; h.sving(s, { styrke: 1.3 }); spill(c, s, bb); if (p.vis !== false) t.innerHTML = `Streng <b>${navn(s, 0)}</b>, ${bb ? `bånd <b>${bb}</b>${p.finger === false ? "" : `, ${ord(f || 1)}`}` : "<b>løs</b>"} = <b class="stor">${navn(s, bb)}</b>`; };
      if (l.length) { c.om(350, neste); c.igjen(() => { if (k < l.length * (p.runder || 1)) neste(); }, p.fart || 1300, 350); }
      return () => h.stopp();
    },
    // Et grep, finger for finger, så et slag
    grep(el, p, c) {
      const g = GREP.grep(p.navn), [boks, b] = dele(el, `<div class="grepboks">${DIAGRAM.svg(g, { vis: 0 })}<p class="sctekst"></p></div><div></div>`), tekst = boks.querySelector(".sctekst"), h = HALS.lag(b, { til: p.til });
      let n = 0;
      (async () => {
        await vent(200);
        if (!g.fingre.length) tekst.innerHTML = "Ingen fingre! Bare slå på strengene.";
        const ok = await h.grep(g, { stegvis: true, pause: p.pause || 650, ved: f => { n++; boks.querySelector("svg").outerHTML = DIAGRAM.svg(g, { vis: n }); tekst.innerHTML = `<b class="fing f${f.f}">${f.f}</b> ${ord(f.f)[0].toUpperCase() + ord(f.f).slice(1)}: ${f.barre ? `over strengene i bånd ${f.b}` : `streng ${navn(f.s, 0)}${f.s === 6 ? " (tykk)" : f.s === 1 ? " (tynn)" : ""}, bånd ${f.b}`}`; } });
        if (!ok || c.dod) return;
        boks.querySelector("svg").outerHTML = DIAGRAM.svg(g, {});
        await vent(250); if (c.dod) return;
        const k = GREP.klang(g).map((m, i) => ({ m, s: 6 - i })).filter(x => x.m !== null);
        if (p.enOgEn) for (const x of k) { if (c.dod) return; h.sving(x.s); if (c.lyd) LYD.spill(x.m, { klang: "gitar", styrke: .6 }); await vent(420); }
        slaa(c, g, h, null); tekst.innerHTML = p.slutt || `Det er <b class="stor">${GREP.vis(p.navn.split("/")[0])}</b>`;
      })();
      return () => h.stopp();
    },
    // Akkorddiagrammet forklart. lys: "strenger" | "baand" | "prikker" | "ox"
    diagram(el, p) { const g = GREP.grep(p.navn || "C"); el.innerHTML = `<div class="diaforklar lys-${p.lys || "ingen"}"><div>${DIAGRAM.svg(g, { vis: p.lys === "strenger" || p.lys === "baand" ? 0 : undefined })}</div><p class="sctekst">${p.tekst || ""}</p></div>`; },
    // Tab: linjene er strengene, tallet er båndet
    tab(el, p, c) {
      const [ta, b, t] = dele(el, `<div class="tabrad"></div><div></div><p class="sctekst"></p>`), h = HALS.lag(b, {}), l = p.toner || [[1, 0, 0], [1, 3, 3], [2, 1, 1], [5, 3, 3]];
      const W = 60 + l.length * 66; const tegn = k => { ta.innerHTML = `<svg viewBox="0 0 ${W} 128" font-family="'Baloo 2',system-ui,sans-serif">${["E", "H", "G", "D", "A", "E"].map((n, i) => `<path d="M30 ${14 + i * 20}H${W - 6}" stroke="currentColor" stroke-width="${1.4 + i * .35}"/><text x="14" y="${19 + i * 20}" font-size="15" font-weight="800" text-anchor="middle" fill="currentColor">${n}</text>`).join("")}${l.map(([s, bb], i) => `<g class="${i === k ? "naa" : ""}"><circle cx="${70 + i * 66}" cy="${14 + (s - 1) * 20}" r="14" fill="${i === k ? "#ffd23f" : "var(--card)"}" stroke="${i === k ? INK : "none"}" stroke-width="2.6"/><text x="${70 + i * 66}" y="${20 + (s - 1) * 20}" font-size="19" font-weight="800" text-anchor="middle" fill="${i === k ? INK : "currentColor"}">${bb}</text></g>`).join("")}</svg>`; };
      tegn(-1); let k = 0;
      const neste = async () => { const i = k++ % l.length, [s, bb, f] = l[i]; tegn(i); await h.finger(s, bb, f, 330); if (c.dod) return; h.sving(s, { styrke: 1.3 }); spill(c, s, bb); t.innerHTML = `Linje <b>${s}</b>, tallet <b>${bb}</b>: streng ${navn(s, 0)}, ${bb ? `bånd ${bb}` : "ingen finger"}.`; };
      c.om(400, neste); c.igjen(() => { if (k < l.length * 2) neste(); }, 1700, 400);
      return () => h.stopp();
    },
    // Finger midt i båndet, oppå staven og tett ved staven
    feilrett(el, p, c) {
      const [b, t] = dele(el, `<div></div><p class="sctekst"></p>`), h = HALS.lag(b, {}), l = [[-2.4, "nei", "✕ Langt fra staven: det surrer."], [1.15, "nei", "✕ Oppå staven: det blir dumpt."], [0, "ja", "✓ Tett ved staven: klart og fint!"]]; let k = 0;
      const neste = async () => { const [dx, kl, tx] = l[k++ % 3]; await h.flytt({ 1: { s: 3, b: 2, dx } }, 420); if (c.dod) return; h.sving(3, { demp: kl === "nei", styrke: 1.4 }); if (c.lyd) { LYD.spill(GREP.tone(3, 2), { klang: "gitar", demp: kl === "nei", styrke: .7 }); if (k % 3 === 1) [.05, .1, .15].forEach(n => LYD.spill(GREP.tone(3, 2) + 12, { klang: "gitar", demp: true, naar: n, styrke: .16 })); } h.blink(3, 2, kl); t.innerHTML = `<b class="${kl}">${tx}</b>`; };
      c.om(300, neste); c.igjen(() => { if (k < 6) neste(); }, 2100, 300);
      return () => h.stopp();
    },
    // Buet og flat finger sett fra enden av halsen
    bue(el, p, c) {
      const [b, t] = dele(el, `<div class="tverr"></div><p class="sctekst"></p>`); let v = p.bare === "rett" ? 1 : 0, til = v, raf = 0;
      const vis = () => { b.innerHTML = TEGN.tverrsnitt(v); t.innerHTML = til ? `<b class="ja">✓ Rund finger. Alle strengene klinger.</b>` : `<b class="nei">✕ Flat finger. De tynne strengene blir stumme.</b>`; };
      vis(); if (p.bare) return;
      const gaa = () => { const t0 = performance.now(), a = v; til = til ? 0 : 1; const r = n => { const k = Math.min(1, (n - t0) / 650); v = a + (til - a) * HB.myk(k); vis(); if (k < 1 && !c.dod) raf = requestAnimationFrame(r); else if (c.lyd && !c.dod) [3, 2, 1].forEach((s, i) => LYD.spill(GREP.tone(s, s === 3 ? 2 : 0), { klang: "gitar", naar: i * .16, demp: !til && s < 3, styrke: .55 })); }; if (rolig()) { v = til; vis(); } else raf = requestAnimationFrame(r); };
      c.om(900, gaa); let k = 1; c.igjen(() => { if (k++ < 4) gaa(); }, 2600, 900);
      return () => cancelAnimationFrame(raf);
    },
    // Slagmønster: plekteret går over strengene i takt, og pilene lyser
    slag(el, p, c) {
      const mo = SANGER.monster(p.monster), g = GREP.grep(p.navn || "Em"), [r, b, t] = dele(el, `<div></div><div></div><p class="sctekst">${p.tekst || mo.si}</p>`);
      const rad = SLAGRAD.lag(r, mo), felt = SLAGFELT.lag(b, { demp: mo.id === "demp" }); felt.akkord(g);
      let i = 0; const bpm = p.bpm || 72, ms = 30000 / bpm;
      const steg = () => { const s = mo.slag[i % mo.slag.length]; rad.lys(i % mo.slag.length); if (s.r) slaa(c, g, null, felt, { ned: s.r === "ned", hvor: s.hvor, demp: s.demp || s.dod, styrke: s.trykk ? .55 : .38 }); else felt.dra(s.luft, { luft: true, ms: Math.min(240, ms * .8) }); i++; };
      c.om(400, steg); c.igjen(() => { if (i < mo.slag.length * (p.runder || 3)) steg(); else rad.lys(-1); }, ms, 400);
      return () => felt.stopp();
    },
    // Trykk eller hvil fingrene: klang eller «tsjakk»
    hvile(el, p, c) {
      const g = GREP.grep(p.navn || "Am"), [b, t] = dele(el, `<div></div><p class="sctekst"></p>`), h = HALS.lag(b, {}); let k = 0; h.grep(g, { ms: 0 });
      const steg = () => { const d = k++ % 2 === 1; t.innerHTML = d ? "<b class='stor'>Hvil</b> fingrene ligger lett: tsjakk!" : "<b class='stor'>Trykk</b> strengene klinger"; h.el.classList.toggle("lett", d); slaa(c, g, h, null, { demp: d }); };
      c.om(300, steg); c.igjen(() => { if (k < 6) steg(); }, 1500, 300); return () => h.stopp();
    },
    // Ett og ett slag, for å vise ned og opp
    nedopp(el, p, c) {
      const [b, t] = dele(el, `<div></div><p class="sctekst"></p>`), felt = SLAGFELT.lag(b, { demp: p.demp }), g = GREP.grep(p.navn || "Em"); felt.akkord(g); let k = 0; const l = p.liste || ["ned", "opp"];
      const neste = () => { const r = l[k++ % l.length]; t.innerHTML = r === "ned" ? "<b class='stor'>↓ Ned</b> mot gulvet" : "<b class='stor'>↑ Opp</b> mot taket"; slaa(c, g, null, felt, { ned: r === "ned" }); };
      c.om(500, neste); c.igjen(() => { if (k < 6) neste(); }, p.fart || 1300, 500); return () => felt.stopp();
    },
    // Fingerspill: p i m a
    plukk(el, p, c) {
      const s = SANGER.hent(p.id || "arp-em"), [r, b, t] = dele(el, `<div class="plukkrad"></div><div></div><p class="sctekst">${p.tekst || ""}</p>`), felt = SLAGFELT.lag(b, { hand: "fingre" });
      const l = s.hend.slice(0, p.antall || 8); felt.akkord(GREP.grep(s.akkorder[0].a));
      r.innerHTML = l.map(h => `<span class="pk">${[...h.plukk].map(x => `<b class="pf ${x}">${x}</b>`).join("")}</span>`).join(""); let k = 0;
      const steg = () => { const i = k++ % l.length, h = l[i]; [...r.children].forEach((x, j) => x.classList.toggle("paa", j === i)); felt.plukk([...h.plukk], h.plass.map(q => q[0])); if (c.lyd) h.toner.forEach(x => LYD.spill(x, { klang: "gitar", styrke: .5 })); };
      c.om(400, steg); c.igjen(() => { if (k < l.length * 3) steg(); }, p.fart || 480, 400); return () => felt.stopp();
    },
    // Noter (og tab) med en markør som går i takt
    noter(el, p, c) {
      const s = p.id ? SANGER.hent(p.id) : null, tekst = p.noter || s.noter.split(" ").slice(0, heltakt(s, p.antall)).join(" ");
      const [b, t] = dele(el, `<div class="ark"></div><p class="sctekst">${p.tekst || ""}</p>`), hend = s ? s.hend : null;
      const nt = NOTER.vis(b, { noter: tekst, takt: p.takt || (s && s.takt) || "4/4", toneart: (s && s.toneart) || 0, opptakt: s && s.opptakt }, { oktav: 1, navn: p.navn !== false, under: p.under, tab: p.tab === false ? undefined : n => hend ? hend[n.i].plass : n.n.map(x => GREP.plass(LYD.midi(x))) });
      const slag = 60000 / (p.bpm || 80); let om = 500;
      nt.noter.forEach((n, i) => { c.om(om, () => { nt.marker(null); nt.marker(i, "naa her"); if (c.lyd) n.n.forEach(x => LYD.spill(x, { klang: "gitar", styrke: .65 })); }); om += n.d * slag; });
      c.om(om, () => nt.marker(null)); return () => nt.stopp();
    },
    // Lengder som klosser på en linje med telling
    lengder(el, p, c) {
      const l = p.l, sum = l.reduce((a, x) => a + Math.abs(x), 0), slag = 60000 / (p.bpm || 72);
      const teg = x => ({ 4: "helnote", 2: "halvnote", 1: "fjerdedel", .5: "åttedel" }[Math.abs(x)] || "");
      const [b, t] = dele(el, `<div class="lengder" style="--sum:${sum}"><div class="lrad">${l.map((x, i) => `<span class="lkl${x < 0 ? " pause" : ""}" style="flex:${Math.abs(x)}">${notetegn(x)}${Math.abs(x) / sum >= .24 && teg(x) ? `<i>${x < 0 ? "pause" : teg(x)}</i>` : ""}</span>`).join("")}</div><div class="ltell">${Array.from({ length: sum }, (_, i) => `<b>${i % (p.takt || 4) + 1}</b>`).join("")}</div><i class="lstrek"></i></div><p class="sctekst">${p.tekst || ""}</p>`);
      const kl = [...b.querySelectorAll(".lkl")], te = [...b.querySelectorAll(".ltell b")], st = b.querySelector(".lstrek");
      const runde = r0 => { let x0 = 0; if (!rolig()) { st.style.transition = "none"; st.style.left = "0%"; void st.offsetWidth; c.om(r0 + 30, () => { st.style.transition = "none"; st.style.left = "0%"; void st.offsetWidth; st.style.transition = `left ${sum * slag}ms linear`; st.style.left = "100%"; }); }
        l.forEach((x, i) => { c.om(r0 + x0 * slag, () => { kl.forEach((k, j) => k.classList.toggle("paa", j === i)); if (x > 0 && c.lyd) LYD.spill(p.tone || "E4", { klang: "gitar", styrke: .7, lengde: x * slag / 1000 * .95 }); }); x0 += Math.abs(x); });
        for (let i = 0; i < sum; i++) c.om(r0 + i * slag, () => { te.forEach((k, j) => k.classList.toggle("paa", j === i)); if (c.lyd) LYD.klikk(i % (p.takt || 4) === 0); }); };
      runde(500); runde(500 + sum * slag); c.om(500 + 2 * sum * slag, () => [...kl, ...te].forEach(k => k.classList.remove("paa")));
    },
    skrue(el, p, c) {
      const vis = r => { el.innerHTML = `<div class="skrueboks">${TEGN.skrue({ retning: r })}<p class="sctekst">${r === "stram" ? "<b class='stor'>Stram</b> tonen går opp ↑" : "<b class='stor'>Slakk</b> tonen går ned ↓"}</p></div>`; if (c.lyd) [0, 1, 2].forEach(i => LYD.spill(r === "stram" ? 50 + i : 52 - i, { klang: "gitar", naar: .2 + i * .4, lengde: .45, styrke: .6 })); };
      if (p.retning) { vis(p.retning); return; } vis("stram"); let k = 0; c.igjen(() => { if (k < 3) vis(k++ % 2 ? "stram" : "slakk"); }, 2600);
    },
    // Bytte mellom to grep. anker: fingeren som blir liggende
    bytte(el, p, c) {
      const a = GREP.grep(p.fra), b = GREP.grep(p.til), [r, h0, t] = dele(el, `<div class="byttepar"><div>${DIAGRAM.svg(a, {})}</div><span>⇄</span><div>${DIAGRAM.svg(b, {})}</div></div><div></div><p class="sctekst">${p.tekst || ""}</p>`), h = HALS.lag(h0, {});
      const par = r.querySelectorAll("div"); let k = 0;
      const steg = async () => { const g = k++ % 2 ? b : a; par[0].classList.toggle("paa", g === a); par[1].classList.toggle("paa", g === b); await h.grep(g, { ms: p.ms || 520 }); if (c.dod) return; (p.anker || []).forEach(n => { const f = g.fingre.find(x => x.f === n); if (f) h.blink(f.s, f.b, "ja"); }); slaa(c, g, h, null); };
      c.om(250, steg); c.igjen(() => { if (k < 6) steg(); }, p.fart || 1900, 250); return () => h.stopp();
    },
    kapo(el, p, c) {
      const [b, t] = dele(el, `<div></div><p class="sctekst"></p>`), h = HALS.lag(b, { til: 5, hand: false }); let k = 0;
      const steg = () => { const kp = [0, p.b || 2][k++ % 2]; h.settKapo(kp); h.sving(1); if (c.lyd) LYD.akkord([6, 5, 4, 3, 2, 1].map(s => GREP.tone(s, kp)), {}); for (let s = 1; s <= 6; s++) h.sving(s); t.innerHTML = kp ? `Kapo i bånd <b>${kp}</b>: alt klinger lysere.` : "Uten kapo"; };
      c.om(300, steg); c.igjen(() => { if (k < 4) steg(); }, 2300, 300); return () => h.stopp();
    },
    // Skala som en trapp. trinn: avstandene i halvtoner
    trapp(el, p, c) {
      const rot = LYD.midi(p.rot || "C3"), tr = p.trinn || [2, 2, 1, 2, 2, 2, 1], h = [0]; tr.forEach(x => h.push(h[h.length - 1] + x));
      const W = 340, n = h.length, w = W / n, maks = h[n - 1], vis = i => 34 + h[i] / maks * 96;
      const [b, t] = dele(el, `<div class="trapp"><svg viewBox="0 0 ${W} 194" font-family="'Baloo 2',system-ui,sans-serif">${h.map((x, i) => `<g class="tr" data-i="${i}"><rect x="${i * w + 1.5}" y="${176 - vis(i)}" width="${w - 3}" height="${vis(i)}" rx="7" fill="${(p.lys || []).includes(i) ? "#ffd23f" : "#bfe6ff"}" stroke="${INK}" stroke-width="2.6"/><text x="${(i + .5) * w}" y="${176 - vis(i) + 22}" font-size="17" font-weight="800" text-anchor="middle" fill="${INK}">${LYD.norsk(rot + x)}</text></g>${i ? `<text x="${i * w}" y="191" font-size="15" font-weight="800" text-anchor="middle" fill="${tr[i - 1] === 1 ? "#ff4f3b" : "currentColor"}">${tr[i - 1] === 1 ? "½" : tr[i - 1] === 2 ? "1" : "1½"}</text>` : ""}`).join("")}</svg></div><p class="sctekst">${p.tekst || ""}</p>`);
      const g = [...b.querySelectorAll(".tr")]; let k = 0; const rekke = p.opp ? [...h.keys()] : [...h.keys(), ...[...h.keys()].reverse()];
      c.igjen(() => { g.forEach(x => x.classList.remove("paa")); if (k < rekke.length) { const i = rekke[k++]; g[i].classList.add("paa"); if (c.lyd) LYD.spill(rot + h[i], { klang: "gitar", styrke: .6 }); } }, 430, 500);
    },
    // Akkorden som klosser på halvtonelinjen: dur 4 + 3, moll 3 + 4
    klosser(el, p, c) {
      const rot = LYD.midi(p.rot || "C3"); let type = p.type === "m" ? "m" : "dur";
      const [b, t] = dele(el, `<div class="klosser"></div><p class="sctekst"></p>`);
      b.innerHTML = `<div class="kl-linje">${Array.from({ length: 8 }, (_, i) => `<span>${LYD.norsk(GREP.NAVN[(rot + i) % 12])}</span>`).join("")}</div><div class="kl-opp">${[0, 1, 2].map(i => `<b class="kl k${i}"></b>`).join("")}</div>`;
      const kl = [...b.querySelectorAll(".kl")];
      const vis = () => { const x = type === "m" ? [0, 3, 7] : [0, 4, 7]; kl.forEach((k, i) => { k.style.left = (x[i] / 8 * 100) + "%"; k.textContent = LYD.norsk(GREP.NAVN[(rot + x[i]) % 12]); }); t.innerHTML = type === "m" ? "<b class='stor'>Moll</b> 3 små steg, så 4. Litt vemodig." : "<b class='stor'>Dur</b> 4 små steg, så 3. Glad!"; if (c.lyd) { x.forEach((q, i) => LYD.spill(rot + q, { klang: "gitar", naar: .2 + i * .32, styrke: .6 })); LYD.akkord(x.map(q => rot + q), { naar: 1.35 }); } };
      vis(); if (p.type) return; let k = 0; c.igjen(() => { if (k++ < 3) { type = type === "m" ? "dur" : "m"; vis(); } }, 3200);
    },
    // Akkordfamilien i en toneart
    familie(el, p, c) {
      const rot = LYD.midi((p.rot || "G") + "3") % 12, t7 = [0, 2, 4, 5, 7, 9, 11], ty = ["", "m", "m", "", "", "m", "dim"], a = t7.map((x, i) => GREP.NAVN[(rot + x) % 12] + ty[i]);
      const lys = p.lys || [0, 3, 4], [b, t] = dele(el, `<div class="familie">${a.map((x, i) => `<div class="fa ${ty[i] === "m" ? "mol" : ty[i] ? "dimm" : "dur"}${lys.includes(i) ? " lys" : ""}"><small>${i + 1}</small><b>${i === 6 ? LYD.norsk(x.replace("dim", "")) + "dim" : GREP.vis(x)}</b></div>`).join("")}</div><p class="sctekst">${p.tekst || ""}</p>`), d = [...b.children];
      const rk = p.rekke || lys; let k = 0; const sp = () => { const i = rk[k++ % rk.length]; d.forEach((x, j) => x.classList.toggle("paa", j === i)); if (c.lyd) LYD.akkord(i === 6 ? [0, 3, 6, 12].map(x => 48 + (rot + 11) % 12 + x) : GREP.klang(GREP.grep(a[i])), {}); };
      c.om(500, sp); c.igjen(() => { if (k < rk.length) sp(); else d.forEach(x => x.classList.remove("paa")); }, 1200, 500);
    },
    // Flytte en sang: alle akkordene går like mange steg
    flytt(el, p, c) {
      const a = p.akk, st = p.steg, om = (x, n) => { const d = GREP.del(x); return GREP.NAVN[(d.pc + n) % 12] + GREP.TYPER[d.type].kort; };
      const [b, t] = dele(el, `<div class="flytt">${a.map(x => `<div><b class="fra">${GREP.vis(x)}</b><i>+${st}</i><b class="til">${GREP.vis(om(x, st))}</b></div>`).join("")}</div><p class="sctekst">${p.tekst || ""}</p>`), d = [...b.children]; let k = 0;
      c.igjen(() => { const n = a.length, i = k % n, ny = Math.floor(k / n) % 2; if (k++ >= n * 2) { d.forEach(x => x.classList.remove("paa", "ny")); return; } d.forEach((x, j) => { x.classList.toggle("paa", j === i); x.classList.toggle("ny", !!ny); }); if (c.lyd) LYD.akkord(GREP.klang(GREP.grep(ny ? om(a[i], st) : a[i])), {}); }, 1100, 500);
    },
    // Hammer-on og pull-off
    hammer(el, p, c) {
      const [b, t] = dele(el, `<div></div><p class="sctekst"></p>`), h = HALS.lag(b, {}), dra = p.type === "p", s = p.s || 1, a = p.fra === undefined ? 0 : p.fra, m = p.til || 3; let k = 0;
      const en = async () => {
        if (dra) { await h.finger(s, m, 3, 250); if (c.dod) return; h.sving(s, { styrke: 1.6 }); spill(c, s, m, { lengde: .5 }); t.innerHTML = "1. Slå på strengen"; await vent(700); if (c.dod) return; await h.finger(s, a, 1, 120); if (c.dod) return; h.sving(s, { styrke: 1.1 }); spill(c, s, a, { styrke: .5 }); t.innerHTML = "2. Napp fingeren av: <b>tonen faller</b>"; }
        else { await h.finger(s, a, 1, 250); if (c.dod) return; h.sving(s, { styrke: 1.6 }); spill(c, s, a, { lengde: .5 }); t.innerHTML = "1. Slå på strengen"; await vent(700); if (c.dod) return; await h.finger(s, m, 3, 120); if (c.dod) return; h.blink(s, m, "ja"); h.sving(s, { styrke: 1.1 }); spill(c, s, m, { styrke: .5 }); t.innerHTML = "2. Hamre fingeren ned: <b>ny tone uten å slå</b>"; }
      };
      c.om(300, en); c.igjen(() => { if (++k < 4) en(); }, 2400, 300); return () => h.stopp();
    },
    // En form som flyttes oppover halsen
    flyttform(el, p, c) {
      const l = p.liste || ["F", "G", "A"], [b, t] = dele(el, `<div></div><p class="sctekst"></p>`), h = HALS.lag(b, { fra: 0, til: 8 }); let k = 0;
      const steg = async () => { const x = l[k++ % l.length], g = { ...GREP.grep(x + "/barre"), fra: 0 }; await h.grep(g, { ms: 520 }); if (c.dod) return; slaa(c, g, h, null); t.innerHTML = `Pekefingeren i bånd <b>${g.r}</b> = <b class="stor">${GREP.vis(x)}</b>`; };
      c.om(300, steg); c.igjen(() => { if (k < l.length * 2) steg(); }, 2000, 300); return () => h.stopp();
    },
    // Et ark med stikkord, når en liste forklarer best
    kort(el, p) { el.innerHTML = `<div class="kortliste">${p.l.map(([a, b], i) => `<div style="--i:${i}"><b>${a}</b><span>${b}</span></div>`).join("")}</div>`; }
  };

  // Kjører en scene med egne klokker som stoppes når man går videre.
  function kjor(el, sc, { lyd = true } = {}) {
    const [navnet, p] = Array.isArray(sc) ? sc : [sc, {}], tid = [], c = { lyd, dod: false };
    c.om = (ms, f) => { tid.push(setTimeout(() => !c.dod && f(), ms)); };
    c.igjen = (f, ms, start = 0) => { const kjede = () => { tid.push(setTimeout(() => { if (c.dod) return; f(); kjede(); }, ms)); }; if (start) tid.push(setTimeout(kjede, start)); else kjede(); };
    el.innerHTML = ""; el.dataset.scene = navnet;
    const rydd = S[navnet](el, p || {}, c);
    return () => { c.dod = true; tid.forEach(clearTimeout); if (rydd) rydd(); LYD.stopp(); };
  }
  return { S, kjor, slaa };
})();
if (typeof window !== "undefined") window.SCENER = SCENER;
