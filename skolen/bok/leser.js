/* Leseren: læreboka som en bok man blar i. Hylla og ruten (les.js) åpner den med LESER.aapne(B, b, adresse, forste).

   Et kapittel legges i spalter (CSS columns) med nøyaktig samme høyde som arket, og «rullen» flyttes sidelengs, så én spalte er én side.
   Mobil og stående nettbrett viser én side, brede skjermer et oppslag på to. Bladet som snur seg, er små kopier av sidene (kopi()), så
   hele kapitlet aldri må tegnes to ganger. Merker og sted huskes av MERKER (merker.js) som tegn i teksten, ikke som sidetall.
   Fargemerkene tegnes i et eget lag (.lag) over teksten, så de ikke rører innholdet. */
const LESER = (() => {
  "use strict";
  const H = document.getElementById("h"), rolig = matchMedia("(prefers-reduced-motion: reduce)"), $ = (s, r = document) => r.querySelector(s), klem = (x, a, b) => Math.max(a, Math.min(b, x));
  const FARGER = { gul: "Gul", gronn: "Grønn", blaa: "Blå", rosa: "Rosa" }, STR = [.5, .6, .7, .8, .9, 1, 1.15, 1.3, 1.5, 1.75];
  const ik = d => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, IK = {
    innhold: ik('<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'), tusj: ik('<path d="M14.500 4.500l5 5L11 18H6v-5zM4 21h16"/>'), notat: ik('<path d="M5 4h14v10l-5 6H5zM14 20v-6h5M8.500 8.500h7M8.500 12h4"/>'),
    bok: ik('<path class="fyll" d="M7 4h10v16l-5-4-5 4z"/>'), les: ik('<path d="M4 10v4h3.500L12 18V6l-4.500 4zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'), stopp: ik('<rect x="6.500" y="6.500" width="11" height="11" rx="1.500"/>'),
    lukk: ik('<path d="M6 6l12 12M18 6L6 18"/>'), v: ik('<path d="M15 5l-7 7 7 7"/>'), h: ik('<path d="M9 5l7 7-7 7"/>'), slett: ik('<path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13"/>'), endre: ik('<path d="M5 19l1-4L16 5l3 3L9 18z"/>'), visk: ik('<path d="M9 19l-5-5L14 4l6 6-9 9zM8.500 9.500l6 6M9 19h11"/>')
  };
  IK.tegn = ik('<path d="M4 15c2.500-7 6-11 7.500-9.500S6 16 8.500 16.500 12.500 9 14.500 9.500s-1.500 5.500.500 6 2-1.500 5-2M4 20.500h16"/>'); IK.angre = ik('<path d="M8 5L4 9l4 4M4.500 9H14a5.500 5.500 0 0 1 0 11H9"/>');
  // Størrelsen er lagret som tekst (deler av 100). Før ble plassen i en kortere liste lagret (str), og da var teksten 12 % større
  const lestStr = () => { const f = MERKER.felles(), g = [.8, .9, 1, 1.15, 1.3, 1.5][f.str], v = +f.tekst / 100 || (g && f.str !== 2 ? g * 1.12 : 1); return STR.reduce((b, s, i) => Math.abs(s - v) < Math.abs(STR[b] - v) ? i : b, 0); };
  let S = null;   // boka som er åpen

  /* ---------- kapitlene ---------- */
  const rentNavn = s => { const t = document.createElement("template"); t.innerHTML = T(s); return t.content.textContent.replace(/\u00ad/g, ""); };
  function leddene(b) { return [["innhold", "Innhold"], ...bokKap(b).map((k, n) => [String(n + 1), k.navn]), ["fasit", "Fasit"], ...(Object.keys(b.ord).length ? [["ord", "Ordliste"]] : []), ...(b.sett.length ? [["maal", "Kompetansemålene"]] : [])]; }
  const kapAv = k => { const m = /^\d+/.exec(k); return m ? m[0] : k; }, leddAv = k => S.ledd.findIndex(x => x[0] === kapAv(k));
  // Navnet på en del: «3B Brøk»
  function delnavn(k) { const m = /^(\d+)([A-Z]?)(\.s)?$/.exec(k), K = m && bokKap(S.b)[m[1] - 1]; if (!K) return (S.ledd.find(x => x[0] === k) || ["", "Boka"])[1]; const d = m[2] && K.del[m[2].charCodeAt(0) - 65]; return m[3] ? `Sammendrag av kapittel ${m[1]}` : d ? `${m[1]}${m[2]} ${rentNavn(d.navn)}` : `${m[1]} ${rentNavn(K.navn)}`; }
  function kapHtml(i) {
    const { b, B, ledd } = S, k = ledd[i][0];
    if (/^\d/.test(k)) return bokKapittel(b, k - 1).h;
    if (k === "innhold") return `<div class="omslag">${S.forside(B).replace(' loading="lazy"', "")}</div><section class="innh"><h2 class="b-h">Innhold</h2>${bokInnhold(b)}<p class="b-liten">Bla med pilene, eller dra bladet med fingeren. Merk tekst for å gi den farge eller skrive et notat. Boka åpner seg der du slapp.</p></section>`;
    return k === "fasit" ? `<h2 class="b-h">Fasit</h2>${bokFasit(b)}` : k === "ord" ? `<h2 class="b-h">Ordliste</h2>${bokOrd(b)}` : `<h2 class="b-h">Kompetanse&shy;målene</h2><p class="b-liten">Læreplanen er laget av Utdanningsdirektoratet (LK20). Her ser du hvor i boka du øver på hvert mål.</p>${bokMaalH(b)}`;
  }
  // Delene av et kapittel, hver med sin egen tekst: innledningen, 3A, 3B … og sammendraget
  function delene(rot, k) {
    const kap = rot.querySelector(".b-kap"); if (!kap) return [{ k, noder: [...rot.children].filter(e => !e.matches(".slutt")) }];
    const barn = [...kap.children]; return [{ k, noder: barn.filter(e => !e.matches(".b-del,.b-sam")) }, ...barn.filter(e => e.matches(".b-del")).map(e => ({ k: e.id.slice(S.B.id.length + 1), noder: [e] })), ...barn.filter(e => e.matches(".b-sam")).map(e => ({ k: k + ".s", noder: [e] }))];
  }
  function byggKap(i) {
    const { b, B, ledd } = S, k = ledd[i][0], rull = document.createElement("div"), flyt = document.createElement("div"), lag = document.createElement("div");
    rull.className = "rull"; flyt.className = "flyt bok " + bokStil(b); flyt.dataset.trinn = b.trinn; lag.className = "lag"; flyt.innerHTML = kapHtml(i) + '<div class="slutt"></div>'; const kap = { i, k, rull, flyt, lag, svar: {}, antall: 1 };
    if (/^\d/.test(k)) {
      kap.svar = Object.fromEntries(bokKapittel(b, k - 1).svar.flatMap(d => d.l));
      flyt.querySelectorAll(".b-opg,.b-tenk").forEach(e => { if (kap.svar[$(".b-nr", e).textContent]) e.lastElementChild.insertAdjacentHTML("beforeend", `<button type="button" class="svkn" aria-expanded="false">Vis svaret</button>`); });
      flyt.querySelectorAll(".b-del").forEach((e, j) => { const f = (bokKap(b)[k - 1].del[j].ferd || []).map(id => FERD[id]).filter(Boolean); if (f.length) (o => o ? o.insertAdjacentHTML("afterend", l(f)) : e.insertAdjacentHTML("beforeend", l(f)))($(".b-opgtittel", e)); });
      function l(f) { return `<p class="omer">Øv mer på Skolen: ${f.map(x => `<a href="../ov/#ov/${x.id}/1">${T(x.navn)}</a>`).join(" ")}</p>`; }
    }
    flyt.querySelectorAll(".fig[style*='max-height:none']").forEach(e => { e.style.removeProperty("max-height"); e.classList.add("helside"); });   // store letebilder fyller hele siden på papir
    kap.deler = delene(flyt, k); rull.append(flyt, lag); S.vindu.append(rull);
    flyt.querySelectorAll(".simb[data-sim]:not([data-klar])").forEach(e => { if (SIM[e.dataset.sim]) { const [s, v] = JSON.parse(e.dataset.o); simKoble(e, e.dataset.sim, s, v); } });   // med en gang, så høyden er riktig når sidene telles
    maal(kap); return kap;
  }
  const hentKap = i => { let k = S.kap.find(x => x.i === i); if (!k) { k = byggKap(i); S.kap.push(k); } return k; };
  // Bare kapitlet man leser og det neste ligger klart
  const rydd = () => { S.kap = S.kap.filter(k => { const nær = k === S.naa || Math.abs(k.i - S.naa.i) === 1 && k === S.klar; if (!nær) k.rull.remove(); return nær; }); };

  /* ---------- mål: hvor stor er siden, og hvor mange blir det ---------- */
  function ramme() {
    const r = S.scene.getBoundingClientRect(), mobil = innerWidth < 700, bred = innerWidth, luft = mobil ? 0 : 14, hoy = Math.floor(r.height) - 2 * luft, pil = mobil ? 0 : 58;
    let per = !mobil && (bred - 2 * pil) / 2 >= 430 && bred > hoy * 1.12 ? 2 : 1, W = mobil ? bred : per === 2 ? Math.min((bred - 2 * pil) / 2, Math.max(hoy * .82, 430), 700) : Math.min(bred - 2 * pil, Math.max(hoy * .8, 600), 760); W = Math.floor(W / 2) * 2;
    const Ho = mobil ? hoy : Math.min(hoy, Math.round(W * 1.55)), p = mobil ? klem(Math.round(W * .05), 16, 36) : klem(Math.round(W * .07), 26, 52), pt = mobil ? 14 : klem(Math.round(Ho * .04), 18, 36), pb = mobil ? 38 : klem(Math.round(Ho * .055), 36, 46);
    return { per, W, Ho, p, pt, pb, hc: Ho - pt - pb, wc: W - 2 * p, mobil };
  }
  function settRamme() {
    const m = S.m = ramme(), s = S.rot.style; S.rot.classList.toggle("to", m.per === 2); S.rot.classList.toggle("mobil", m.mobil);
    for (const [k, v] of Object.entries({ W: m.W, HO: m.Ho, P: m.p, PT: m.pt, hc: m.hc, wc: m.wc })) s.setProperty("--" + k, v + "px"); s.setProperty("--per", m.per); s.setProperty("--str", STR[S.str]);
  }
  const spalte = (kap, x) => Math.floor((x - kap.flyt.getBoundingClientRect().left + 1) / S.m.W);
  // Siden det siste som synes, står på. Luften etter det kan havne på en ny spalte, og den skal ikke telles
  function tell(kap) { const l = kap.flyt.querySelectorAll("p,li,h2,h3,td,dt,dd,svg,button,a,.b-forside,img"); let s = 0; for (let i = l.length - 1, n = 0; i >= 0 && n < 6; i--) { const r = [...l[i].getClientRects()].filter(r => r.width && r.height); if (r.length) { n++; s = Math.max(s, spalte(kap, r[r.length - 1].left)); } } return s + 1; }
  function maal(kap) {
    if (typeof passFig === "function") passFig(kap.flyt); const { wc, hc } = S.m, F = kap.flyt, alle = q => [...F.querySelectorAll(q)];
    const hoyde = e => [...e.getClientRects()].reduce((s, r) => s + r.height, 0);
    // Alt måles først og endres etterpå, så nettleseren slipper å regne ut sidene mange ganger
    alle(".delbar,.rullbar,.enkel,.hel,.lin,.tett").forEach(e => e.classList.remove("delbar", "rullbar", "enkel", "hel", "lin", "tett")); const brede = alle(".b-tab,.p-tab,.ftabb table,.b-fig table,.b-formel,math").filter(e => !e.closest(".simb") && !e.parentElement.closest(".b-tab,.p-tab,.b-formel")); brede.forEach(e => { e.style.fontSize = ""; }); const sim = alle(".simb"); sim.forEach(e => { e.style.zoom = ""; e.style.setProperty("--simh", "20px"); });   // så lav at den ikke er delt mens den måles
    // En modell skal ha tegning og brytere på samme side
    sim.map(e => { const g = e.querySelector(".fig"), f = e.closest("figure") || e; return [e, g ? hc - (f.offsetHeight - g.getBoundingClientRect().height) - 14 : 0]; }).forEach(([e, h]) => { if (h) e.style.setProperty("--simh", Math.max(120, Math.round(Math.min(h, hc * .62))) + "px"); });
    sim.map(e => [e, hoyde(e)]).forEach(([e, h]) => { if (h > hc - 4) e.style.zoom = Math.max(.7, (hc - 8) / h).toFixed(3); });
    // Oppskriftskort: smale kort får én spalte, og kort som er høyere enn siden, legges ut som linjer så de kan deles mellom to sider
    alle(".fopp").map(e => { e.classList.remove("smal", "lang"); return [e, Math.max(...[...e.getClientRects()].map(r => r.width))]; }).map(([e, b]) => { if (b <= 460) e.classList.add("smal"); return e; }).map(e => [e, hoyde(e)]).forEach(([e, h]) => { if (h > hc * .96) e.classList.add("lang"); });
    // Brede tabeller og formler krymper, og kan rulles sidelengs hvis de fortsatt er for brede
    const ramme = e => { let q = e.parentElement; while (q !== F && /^(inline|contents)/.test(getComputedStyle(q).display)) q = q.parentElement; return e.matches(".b-formel") ? e : q; }, forBred = ([e, q]) => (e === q ? e.scrollWidth : Math.max(0, ...[...e.getClientRects()].map(r => r.width))) > Math.min(q.clientWidth || wc, wc) + 1;   // en tabell over flere sider har én rute per side
    let igjen = brede.map(e => [e, ramme(e)]).filter(forBred).map(([e, q]) => [e, q, parseFloat(getComputedStyle(e).fontSize)]); for (let f = .92; f > .7 && igjen.length; f -= .07) { igjen.forEach(([e, , px]) => { e.style.fontSize = px * f + "px"; }); igjen = igjen.filter(forBred); } igjen.forEach(([, q]) => { if (q !== F) q.classList.add("rullbar"); });
    // Rutenett i en figur der en spalte er klemt til nesten ingenting, får mindre skrift
    let klemt = alle(".b-fig [style*='grid-template-columns']").map(e => { if (e.dataset.fs === undefined) e.dataset.fs = e.style.fontSize; else e.style.fontSize = e.dataset.fs; return e; }).filter(e => !e.closest(".simb")).map(e => [e, parseFloat(getComputedStyle(e).fontSize)]); const trang = ([e]) => [...e.children].some(c => { const q = c.getClientRects()[0]; return q && q.width < 40 && c.textContent.trim().length > 4; }); klemt = klemt.filter(trang);
    for (let f = .9; f > .65 && klemt.length; f -= .08) { klemt.forEach(([e, px]) => { e.style.fontSize = px * f + "px"; }); klemt = klemt.filter(trang); }
    // Rader med navn og forklaring: er forklaringen klemt til en smal stripe, settes den under navnet i alle radene i figuren
    const rader = alle("figure [style*='display:flex'],.b-fig [style*='display:flex']").filter(e => !e.closest("svg,.simb,.fopp") && e.children.length > 1 && !e.querySelector("svg,img") && !getComputedStyle(e).flexDirection.startsWith("column")); rader.forEach(e => e.classList.remove("stabl"));
    const smale = rader.filter(e => { const b = [...e.children], px = parseFloat(getComputedStyle(e).fontSize); return b.every(c => c.textContent.trim().length > 3) && b.some(c => { const q = c.getClientRects()[0]; return q && q.width < px * 7.5 && c.textContent.trim().length > 16 && hoyde(c) > px * 3.6; }); });
    if (smale.length) { const f = new Set(smale.map(e => e.closest("figure,.b-fig"))); rader.filter(e => f.has(e.closest("figure,.b-fig")) && [...e.children].every(c => c.textContent.trim().length > 3)).forEach(e => e.classList.add("stabl")); }
    // Høye tabeller i en figur krymper, og to høye ting ved siden av hverandre settes under hverandre
    alle(".ftabb table").map(e => [e, e.getBoundingClientRect().height]).filter(x => x[1] > hc * .92).forEach(([e, h]) => { e.style.fontSize = parseFloat(getComputedStyle(e).fontSize) * Math.max(.7, hc * .84 / h) + "px"; });
    // Er det ikke plass til dem ved siden av hverandre, får de også hver sin linje
    alle(".b-rad").filter(e => [...e.firstElementChild.children].some(c => { const r = c.getClientRects()[0]; return r && [c, ...c.querySelectorAll("div,p")].some(q => !q.closest(".simb,.rullbar") && q.scrollWidth > q.clientWidth + 6 && q.clientWidth); })).forEach(e => e.classList.add("enkel"));
    // En boks med fast høyde og tekst som ikke får plass, får vokse
    alle(".fri").forEach(e => e.classList.remove("fri")); alle("[style*='height:']").filter(e => /px$/.test(e.style.height) && !e.closest("svg,.simb,math") && e.textContent.trim() && e.scrollHeight > e.clientHeight + 3).forEach(e => e.classList.add("fri"));
    alle(".b-rad").map(e => [e, Math.max(...[...e.firstElementChild.children].map(hoyde)), hoyde(e)]).forEach(([e, h, alt]) => { if (h > hc * .7) e.classList.add("enkel", "delbar"); else if (alt > hc * .96) e.classList.add("delbar"); });
    // Store bokser og oppgaver kan deles mellom to sider, ellers blir det halvtomme sider
    alle(".b-boks,.b-sam,.b-opg,.b-tenk,.b-ik,.p-tekst,.b-les").map(e => [e, hoyde(e) > hc * (e.matches(".b-opg,.b-tenk") ? .8 : .38)]).forEach(([e, stor]) => { if (stor) e.classList.add("delbar"); });
    // En figur som er høyere enn siden, må deles uansett. Da begynner den rett etter teksten, ikke øverst på en ny side
    alle(".b-fig,.b-fig [style*='break-inside:avoid']").filter(e => !e.closest("svg,.simb")).map(e => [e, hoyde(e)]).forEach(([e, h]) => { if (h > hc) e.classList.add("delbar"); });
    // Safari deler et rutenett tvers gjennom figurene i det. Da holdes rutenettet samlet, eller det legges ut som linjer når det er for høyt. Chrome gjør dette selv
    for (let n = 0; n < 6; n++) { const d = new Set(alle("svg,img,.utf,.simb").filter(e => e.getClientRects().length > 1 && hoyde(e) < hc * .97 && !e.parentElement.closest("svg,.simb")).map(e => { let ut = e.parentElement === F ? e : e.parentElement; for (let q = e.parentElement; q !== F; q = q.parentElement) if (/grid|flex/.test(getComputedStyle(q).display)) ut = q; return ut; })); if (!d.size) break;
      [...d].map(q => [q, hoyde(q), q.firstElementChild ? q.firstElementChild.getClientRects()[0] : null, parseFloat(getComputedStyle(q).columnGap) || 0]).forEach(([q, h, b, g]) => { if (h < hc * .95 && !q.classList.contains("hel")) q.classList.add("hel"); else if (b) { q.classList.remove("hel"); q.classList.add("lin"); q.style.setProperty("--lb", b.width + "px"); q.style.setProperty("--lg", g / 2 + "px"); } }); }
    alle(".b-laer,.b-boks,.b-sam,.p-tekst,.b-les").filter(e => { const r = e.getClientRects(); return r.length > 1 && r[r.length - 1].height <= parseFloat(getComputedStyle(e).paddingBottom) + 3; }).forEach(e => e.classList.add("tett"));
    kap.antall = tell(kap); kap.deler.forEach(d => { d.kol = null; }); tegnLag(kap);
  }

  /* ---------- fra tegn i teksten til plass på siden, og tilbake ---------- */
  const strom = d => d.S || (d.S = MERKER.strom(d.noder)), delMed = (kap, k) => kap.deler.find(d => d.k === k);
  const RA = document.createRange();
  function rekter(d, a, e) {   // rutene rundt tegnene a til e, uten figurer
    const s = strom(d), ut = []; if (!s.ledd.length) return ut;
    for (let i = MERKER.leddVed(s, a); i < s.ledd.length && s.ledd[i].a < e; i++) { const l = s.ledd[i]; if (l.figur || !/\S/.test(l.n.data)) continue; RA.setStart(l.n, klem(a - l.a, 0, l.l)); RA.setEnd(l.n, klem(e - l.a, 0, l.l)); for (const r of RA.getClientRects()) if (r.width > .5 && r.height > 1) ut.push(r); }
    return ut;
  }
  const leddRekt = l => { if (l.figur) { const r = l.n.getBoundingClientRect(); return r.width ? [r] : []; } if (!/\S/.test(l.n.data)) return []; RA.selectNodeContents(l.n); return [...RA.getClientRects()].filter(r => r.width > .1); };
  // Ruta til det første tegnet fra og med a som synes
  function rektVed(d, a) {
    const s = strom(d); for (let i = s.ledd.length ? MERKER.leddVed(s, a) : 0, n = 0; i < s.ledd.length && n < 60; i++, n++) { const l = s.ledd[i]; if (l.figur) { const r = l.n.getBoundingClientRect(); if (r.width) return r; continue; } for (let o = klem(a - l.a, 0, l.l - 1), t = 0; o < l.l && t < 40; o++, t++) { if (/\s/.test(l.n.data[o])) continue; RA.setStart(l.n, o); RA.setEnd(l.n, o + 1); const r = RA.getClientRects()[0]; if (r && r.width) return r; } }
    return d.noder[0] ? d.noder[0].getBoundingClientRect() : null;
  }
  const sideFor = (kap, k, a) => { const d = delMed(kap, k) || kap.deler[0], r = rektVed(d, a); return r ? klem(spalte(kap, r.left + r.width / 2), 0, kap.antall - 1) : 0; };
  // Det første som står på en side: { k, a }
  function forstePaa(kap, side) {
    const kol = l => { const r = leddRekt(l); return r.length ? [spalte(kap, r[0].left), spalte(kap, r[r.length - 1].left)] : null; };
    for (const d of kap.deler) {
      const s = strom(d), L = s.ledd; if (!L.length) continue; if (!d.kol) { let siste = null; for (let i = L.length - 1; i >= 0 && !siste; i--) siste = kol(L[i]); d.kol = siste ? siste[1] : -1; } if (d.kol < side) continue;
      let v = 0, h = L.length - 1; while (v < h) { const m = (v + h) >> 1; let i = m, c = null; while (i <= h && !(c = kol(L[i]))) i++; if (c && c[1] >= side) h = m; else v = Math.max(m, c ? m : i - 1) + 1; } while (v < L.length - 1 && !kol(L[v])) v++;
      let l = L[v], c = kol(l);
      if (c && c[0] > side) { const x = L.slice(0, v).find(q => { const r = kol(q); return r && r[0] <= side && r[1] >= side; }); if (x) { l = x; c = kol(l); } }   // to spalter ved siden av hverandre: den venstre kan gå over flere sider enn den høyre
      if (l.figur || !c || c[0] >= side) return { k: d.k, a: l.a };
      let p = 0, q = l.l - 1; while (p < q) { const m = (p + q) >> 1; RA.setStart(l.n, m); RA.setEnd(l.n, m + 1); const r = RA.getClientRects()[0]; if (r && spalte(kap, r.left + r.width / 2) >= side) q = m; else p = m + 1; } while (p < l.l - 1 && /\s/.test(l.n.data[p])) p++; return { k: d.k, a: l.a + p };
    }
    const d = kap.deler[kap.deler.length - 1]; return { k: d.k, a: 0 };
  }

  /* ---------- laget med fargemerker, notater og bokmerker ---------- */
  const linjer = (kap, rk) => {   // rutene på samme linje slås sammen til ett strøk
    const o = kap.flyt.getBoundingClientRect(), l = rk.map(r => ({ x: r.left - o.left, y: r.top - o.top, r: r.right - o.left, b: r.bottom - o.top })), ut = [];
    for (const r of l) { r.s = Math.floor((r.x + 1) / S.m.W); const f = ut.find(u => u.s === r.s && Math.min(u.b, r.b) - Math.max(u.y, r.y) > .5 * Math.min(u.b - u.y, r.b - r.y) && r.x < u.r + 14 && r.r > u.x - 14); if (f) { f.x = Math.min(f.x, r.x); f.r = Math.max(f.r, r.r); f.y = Math.min(f.y, r.y); f.b = Math.max(f.b, r.b); } else ut.push(r); } return ut;
  };
  const strok = (kap, d, a, e, kl, id) => linjer(kap, rekter(d, a, e)).map(r => `<i class="strok ${kl}"${id ? ` data-id="${id}"` : ""} style="left:${r.x - 2}px;top:${r.y - 1}px;width:${r.r - r.x + 4}px;height:${r.b - r.y + 2}px"></i>`).join("");
  function tegnLag(kap) {
    const her = MERKER.alle(S.B.id).filter(m => kapAv(m.k) === kap.k), h = [], brukt = {}; kap.merker = {};
    for (const m of her.sort((a, b) => a.t - b.t)) {
      const d = delMed(kap, m.k), f = d && MERKER.finn(strom(d), m); if (!f) continue; const r = rektVed(d, f[0]); if (!r) continue; const o = kap.flyt.getBoundingClientRect(), side = klem(spalte(kap, r.left + r.width / 2), 0, kap.antall - 1); kap.merker[m.id] = { side, a: f[0], e: f[1], d };
      if (m.type === "farge") h.push(strok(kap, d, f[0], f[1], m.f, m.id));
      if (m.type === "bok") h.push(`<i class="baand" style="left:${side * S.m.W + S.m.wc - 26}px"></i>`);
      if (m.type === "tegn") h.push(tegning(kap, m, kap.merker[m.id], r, o));
      if (m.type === "notat" || m.n) { let y = klem(r.top - o.top + Math.min(r.height, 30) / 2 - 15, -6, S.m.hc - 26); const n = brukt[side] = brukt[side] || []; while (n.some(v => Math.abs(v - y) < 30)) y += 30; n.push(y); h.push(`<button type="button" class="lapp" data-id="${m.id}" aria-label="Notat: ${escT(MERKER.pen(m.n).slice(0, 60))}" style="left:${side * S.m.W + S.m.wc + S.m.p / 2 - 16}px;top:${y}px">${IK.notat}</button>`); }
    }
    kap.lag.innerHTML = h.join("");
  }
  const tegnAlle = () => { S.kap.forEach(tegnLag); knapper(); if (S.skuff.open) fyllSkuff(); };

  /* ---------- én side som en egen, liten kopi (til bladet som snus) ---------- */
  const DELBAR = ".b-kap,.b-del,.b-oppgaver,.b-grad,.b-opgl,.b-fasitkap,.b-fasit,.b-ord,.b-innhold,.b-ik,.innh";
  function kopi(kap, side, kl = "") {
    const { W } = S.m, ark = document.createElement("div"); ark.className = "arks " + kl; ark.setAttribute("aria-hidden", "true"); ark.inert = true; if (!kap || side < 0 || side >= kap.antall) return ark;
    const o = kap.flyt.getBoundingClientRect(), f = kap.flyt.cloneNode(false); let start = null;
    const ta = (fra, til) => { for (const e of fra.children) { const r = e.getBoundingClientRect(); if (!r.width && !r.height) continue; const c1 = Math.floor((r.left - o.left + 1) / W), c2 = Math.floor((r.right - o.left - 1) / W); if (c2 < side || c1 > side) continue;
      const del = e.matches(DELBAR) && c1 !== c2 && !(c1 === side && c2 === side + 1 && e.children.length < 6), n = e.cloneNode(!del); til.append(n); if (del) { if (!start) n.style.setProperty("margin-top", "0", "important"); ta(e, n); } else if (!start) { start = { c: c1, y: e.getClientRects()[0].top - o.top }; n.style.setProperty("margin-top", "0", "important"); for (let x = e.firstElementChild, y = n.firstElementChild; x && y && x.getClientRects().length && Math.abs(x.getClientRects()[0].top - o.top - start.y) < 1; x = x.firstElementChild, y = y.firstElementChild) y.style.setProperty("margin-top", "0", "important"); }
      if (!del) { const a = e.querySelectorAll("input"), b = n.querySelectorAll("input"); a.forEach((x, i) => { b[i].value = x.value; }); } } };
    ta(kap.flyt, f); if (!start) return ark; const mell = document.createElement("div"); mell.style.cssText = `height:${Math.max(0, start.y)}px;margin:0;break-after:avoid`; f.prepend(mell);
    const rull = document.createElement("div"); rull.className = "rull"; rull.style.transform = `translateX(${-(side - start.c) * W}px)`; const lag = document.createElement("div"); lag.className = "lag"; lag.style.left = -start.c * W + S.m.p + "px"; [...kap.lag.children].forEach(e => { const x = parseFloat(e.style.left); if (x > side * W - 60 && x < side * W + W) lag.append(e.cloneNode(true)); });
    rull.append(f, lag); ark.append(rull); const nr = document.createElement("span"); nr.className = "nr"; nr.textContent = sidetall(kap, side); ark.append(nr); return ark;
  }
  /* Bladet mellom to steder. sett(0…1) snur det, slutt(true) legger det ferdig og slutt(false) tilbake. */
  function lagBlad(til, side, frem) {
    const { per, W } = S.m, fra = S.naa, fs = S.side, bok = S.bokb, blad = document.createElement("div"), deler = [blad], lys = document.createElement("div"); blad.className = "blad " + (frem ? "frem" : "bak"); lys.className = "bladsk";
    const snu = (a, b) => { a.classList.add("for"); b.classList.add("bakside"); blad.append(a, b); };
    if (per === 2) {
      const ro = kopi(fra, frem ? fs : fs + 1, "ro " + (frem ? "v" : "h")); snu(kopi(fra, frem ? fs + 1 : fs, frem ? "h" : "v"), kopi(til, frem ? side : side + 1, frem ? "v" : "h")); deler.push(ro, lys); lys.classList.add(frem ? "h" : "v"); bok.append(lys, ro, blad); plasser(til, side);
    } else { const b = document.createElement("div"); b.className = "arks"; if (frem) { snu(kopi(fra, fs), b); bok.append(lys, blad); plasser(til, side); } else { snu(kopi(til, side), b); bok.append(lys, blad); } deler.push(lys); }
    const sett = t => { const v = per === 2 ? t * 180 : frem ? t * 115 : (1 - t) * 115, m = Math.sin(Math.min(v, 180) * Math.PI / 180); blad.style.transform = `rotateY(${frem || per === 1 ? -v : v}deg)`; blad.style.setProperty("--m", m); lys.style.opacity = per === 2 ? (1 - t) * .8 : (1 - v / 115) * .8; if (per === 1) blad.style.opacity = klem((115 - v) / 22, 0, 1); };
    const slutt = ok => { deler.forEach(e => e.remove()); if (ok) { S.naa = til; S.side = side; } plasser(S.naa, S.side); S.blad = null; if (ok) framme(); };
    sett(0); return S.blad = { sett, slutt, t: 0, til, side };
  }
  function animer(b, fra, til, ms) {
    return new Promise(ok => { const t0 = performance.now(); b.stans = () => { b.stans = null; b.slutt(til === 1); ok(); };
      const steg = n => { if (!b.stans) return; const x = klem((n - t0) / ms, 0, 1), e = x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2; b.sett(fra + (til - fra) * e); if (x < 1) requestAnimationFrame(steg); else b.stans(); }; requestAnimationFrame(steg); setTimeout(() => b.stans && b.stans(), ms + 400); });
  }
  const stansBlad = () => { if (S.blad) S.blad.stans ? S.blad.stans() : S.blad.slutt(false); };

  /* ---------- bla ---------- */
  function plasser(kap, side) { S.kap.forEach(k => { const her = k === kap; k.rull.classList.toggle("gjemt", !her); k.rull.inert = !her; }); kap.rull.style.transform = `translateX(${-side * S.m.W}px)`; tegnSider(kap, side); }
  function tegnSider(kap, side) {
    const { per } = S.m; S.nr.forEach((e, i) => { const n = side + i; e.textContent = i < per && n < kap.antall ? sidetall(kap, n) : ""; }); const p = andel(kap, side); S.rot.style.setProperty("--lest", p); S.rot.style.setProperty("--igjen", 1 - p);
  }
  /* ---------- sidetallet i hele boka ----------
     Hvert kapittel må legges ut for å vite hvor mange sider det er. Det gjøres i ledige øyeblikk, og tallene huskes (skuff-sidetall) for denne skjermen og tekststørrelsen */
  const rund = n => Math.ceil(n / S.m.per) * S.m.per, tallNokkel = () => [S.B.id, S.m.W, S.m.hc, S.str, S.ledd.length].join(" ");
  const lesTall = () => { try { const o = JSON.parse(localStorage.getItem("skuff-sidetall")); return Array.isArray(o) ? o : []; } catch (e) { return []; } };
  function nyeTall() { const h = lesTall().find(x => x[0] === tallNokkel()); S.tall = h && h[1].length === S.ledd.length ? h[1].slice() : []; S.delsted = h && h[2] || {}; S.sjekket = new Set(); }
  function foran(i) { let n = 0; for (let j = 0; j < i; j++) { if (!S.tall[j]) return null; n += rund(S.tall[j]); } return n; }   // sidene før kapittel i, eller null før de er talt
  const sidetall = (kap, side) => { const f = foran(kap.i); return f === null ? "" : f + side + 1; }, helBok = () => { const n = S.ledd.length - 1, f = foran(n); return f === null || !S.tall[n] ? null : f + S.tall[n]; };
  function settTall(kap) {
    const i = kap.i, n = kap.antall, D = Object.fromEntries(kap.deler.filter(d => /\d[A-Z]$/.test(d.k)).map(d => [d.k, sideFor(kap, d.k, 0)])), likt = S.tall[i] === n && Object.keys(D).every(k => S.delsted[k] === D[k]); S.sjekket.add(i); if (likt) return false; S.tall[i] = n; Object.assign(S.delsted, D); if (helBok() !== null) try { localStorage.setItem("skuff-sidetall", JSON.stringify([[tallNokkel(), S.tall, S.delsted], ...lesTall().filter(x => x[0] !== tallNokkel())].slice(0, 20))); } catch (e) { } return true;
  }
  // Sidetallene i innholdet, både i boka og i menyen
  function fyllInnhold(rot) { rot.querySelectorAll("i[data-side]").forEach(e => { const k = e.dataset.side.startsWith(S.B.id + "-") ? e.dataset.side.slice(S.B.id.length + 1) : e.dataset.side, f = foran(leddAv(k)); e.textContent = f === null ? "" : f + (S.delsted[k] || 0) + 1; }); }
  function tellBoka(vent = 250) {
    clearTimeout(S.teller); const den = S; S.teller = setTimeout(() => {
      if (S !== den) return; if (S.blad || S.strek || S.dra || !S.linje.hidden || !getSelection().isCollapsed || !S.klarNaa || document.querySelector(".leser dialog[open]")) return tellBoka(400); const i = S.ledd.findIndex((_, j) => !S.sjekket.has(j)); if (i < 0) return;
      const finnes = S.kap.find(k => k.i === i), kap = finnes || byggKap(i), nytt = settTall(kap); if (!finnes) kap.rull.remove(); if (nytt) { tegnSider(S.naa, S.side); visHvor(); fyllInnhold(S.rot); } tellBoka(60);
    }, vent);
  }
  function visHvor() {
    const { per } = S.m, k = S.naa, f = foran(k.i), hele = helBok(), til = Math.min(S.side + per, k.antall), a = (f || 0) + S.side + 1, b = (f || 0) + til, h = S.hvor;
    h.innerHTML = f === null ? "Teller sidene …" : `Side <b>${b > a ? a + "–" + b : a}</b> av ${hele === null ? "…" : `<b>${hele}</b>`}`; h.title = `${delnavn(kapAv(S.her.k))}: side ${S.side + 1} av ${k.antall}`;
    const g = S.glid; g.disabled = hele === null; if (hele !== null) { g.max = Math.max(0, Math.ceil(hele / per) - 1); g.value = Math.floor((f + S.side) / per); g.setAttribute("aria-valuetext", h.textContent); }
  }
  // Siden i boka → kapittel og side
  function sted(n) { let i = 0, f = 0; while (i < S.ledd.length - 1 && n >= f + rund(S.tall[i])) f += rund(S.tall[i++]); return [i, n - f]; }
  const andel = (kap, side) => klem((kap.i + (side + S.m.per) / Math.max(kap.antall, S.m.per)) / (S.ledd.length), 0, 1);
  function nesteMaal(ret) {
    const { per } = S.m, s = S.side + ret * per; if (s >= 0 && s < S.naa.antall) return [S.naa, s]; const i = S.naa.i + ret; if (i < 0 || i >= S.ledd.length) return null; const k = hentKap(i); return [k, ret > 0 ? 0 : k.antall - 1 - (k.antall - 1) % per];
  }
  const LEST_ETTER = 1500; let sistBladd = 0;
  function bla(ret, av = "") {
    if (!S) return; if (av !== "tale") stoppTale(); stansBlad(); lukkSmaa(); const m = nesteMaal(ret); if (!m) return dytt(ret); const naa = performance.now(), fort = naa - sistBladd < 260; sistBladd = naa; vis(m[0], m[1], ret > 0, !fort);
  }
  function vis(kap, side, frem, med = true) {
    stansBlad(); side = klem(side, 0, kap.antall - 1); side -= side % S.m.per; if (kap === S.naa && side === S.side) { framme(); return; } if (frem === undefined) frem = kap.i > S.naa.i || kap === S.naa && side > S.side;
    if (!med || rolig.matches || document.hidden) { S.naa = kap; S.side = side; plasser(kap, side); framme(); return; } const b = lagBlad(kap, side, frem); animer(b, 0, 1, S.m.per === 2 ? 620 : 420);
  }
  function dytt(ret) { if (rolig.matches || !S.bokb.animate) return; S.bokb.animate([{ transform: "none" }, { transform: `translateX(${-ret * 14}px)` }, { transform: "none" }], { duration: 260, easing: "ease-out" }); }
  // Vi er kommet fram til en ny side: husk stedet, og vis hvor vi er
  function framme(husk = true) {
    const k = S.naa; if (husk) { S.her = forstePaa(k, S.side); S.lest = true; MERKER.settSted(S.B.id, { ...S.her, p: Math.round(andel(k, S.side) * 1000) / 1000 }); } const del = S.her.k.replace(/\.s$/, "");
    try { history.replaceState(null, "", "#" + S.B.id + "-" + del); } catch (e) { } S.tittel.innerHTML = `<b>${escT(S.B.navn)}</b><span>${escT(delnavn(S.her.k))}</span>`; if (settTall(k)) tegnSider(k, S.side); visHvor(); fyllInnhold(S.rot); tellBoka();
    const forst = !k.i && !S.side, sist = !nesteFinnes(1); S.rot.querySelectorAll("[data-bla='-1']").forEach(e => { e.disabled = forst; }); S.rot.querySelectorAll("[data-bla='1']").forEach(e => { e.disabled = sist; }); knapper(); tellLest(); clearTimeout(S.vent); S.vent = setTimeout(gjorKlar, 350);
  }
  // En side teller som lest når den har vært framme i halvannet sekund. Forsiden, fasiten og resten bakerst er ikke med
  function tellLest() { clearTimeout(S.lt); const den = S, k = S.naa, s = S.side; if (!/^\d/.test(k.k)) return; S.lt = setTimeout(() => { if (S !== den || S.naa !== k || S.side !== s) return; if (document.hidden || !S.klarNaa || S.blad) return tellLest(); MERKER.settLest(S.B.id, k.k - 1, s / k.antall, (s + S.m.per) / k.antall); }, LEST_ETTER); }
  const nesteFinnes = ret => ret > 0 ? S.side + S.m.per < S.naa.antall || S.naa.i < S.ledd.length - 1 : S.side > 0 || S.naa.i > 0;
  // Lager kapitlet ved siden av i ledige øyeblikk, så det er klart når man blar dit
  function gjorKlar() { if (!S || S.blad) return; const { per } = S.m, i = S.side + 3 * per >= S.naa.antall ? S.naa.i + 1 : S.side < per ? S.naa.i - 1 : -1; const lag = () => { if (!S || S.blad) return; S.klar = i >= 0 && i < S.ledd.length ? hentKap(i) : null; rydd(); plasser(S.naa, S.side); }; "requestIdleCallback" in window ? requestIdleCallback(lag, { timeout: 1500 }) : setTimeout(lag, 60); }
  // Til et sted i boka: { k, a } eller et merke. blink viser hvor på siden det er
  function gaaTil(m, { med = true, blink = false } = {}) {
    let i = leddAv(m.k); if (i < 0) i = 0; stoppTale(); const kap = hentKap(i), d = delMed(kap, m.k) || kap.deler[0], f = MERKER.finn(strom(d), m), a = f ? f[0] : 0; vis(kap, sideFor(kap, d.k, a), undefined, med);
    if (blink && f && f[1] > f[0]) setTimeout(() => { if (!S) return; kap.lag.insertAdjacentHTML("beforeend", strok(kap, d, f[0], f[1], "blink")); setTimeout(() => kap.lag.querySelectorAll(".blink").forEach(e => e.remove()), 2200); }, med && !rolig.matches ? 650 : 50);
  }
  // Skjermen, skriften eller tekststørrelsen er endret: samme sted i teksten, nye sider
  function leggOm() { if (!S) return; stansBlad(); const strLukket = S.str_.hidden, valgt = !S.linje.hidden && velger; lukkSmaa(); S.str_.hidden = strLukket; settRamme(); nyeTall(); S.kap.filter(k => k !== S.naa).forEach(k => k.rull.remove()); S.kap = [S.naa]; S.klar = null; maal(S.naa); S.side = sideFor(S.naa, S.her.k, S.her.a); S.side -= S.side % S.m.per; plasser(S.naa, S.side); framme(false); if (valgt) { const r = valgt.id ? S.naa.lag.querySelector(`[data-id="${valgt.id}"]`) : utvalg() && getSelection().getRangeAt(0); if (r) visLinje(valgt, r.getBoundingClientRect()); } }
  // Noe på siden kan ha fått ny høyde (en modell man stiller på)
  function tellOm() { if (!S || S.blad) return; const k = S.naa, d = tell(k); if (d === k.antall) return; k.antall = d; k.deler.forEach(x => { x.kol = null; }); settTall(k); tegnLag(k); S.side = Math.min(S.side, k.antall - 1); S.side -= S.side % S.m.per; plasser(k, S.side); framme(); }

  /* ---------- merke, skrive og slette ---------- */
  let velger = null;   // det som er valgt akkurat nå: { d, a, e } eller { id }
  const synlige = () => { const { per } = S.m; return Object.entries(S.naa.merker).filter(([, x]) => x.side >= S.side && x.side < S.side + per).map(([id, x]) => ({ m: MERKER.alle(S.B.id).find(m => m.id === id), ...x })).filter(x => x.m); };
  const lagre = (legg, fjern) => { const forr = MERKER.alle(S.B.id); if (!MERKER.endre(S.B.id, legg, fjern)) beskjed("Det er ikke plass til flere merker på enheten."); tegnAlle(); return () => { MERKER.angre(S.B.id, forr); tegnAlle(); }; };
  // Hele ord, og hele formler
  function heleOrd(d, a, e) {
    const s = strom(d), ord = c => c && /[\p{L}\p{N}\u00ad'’-]/u.test(c); while (a < e && /[\s￼]/.test(s.txt[a])) a++; while (e > a && /[\s￼]/.test(s.txt[e - 1])) e--; if (a === e) { while (ord(s.txt[e])) e++; }
    if (ord(s.txt[a])) while (a > 0 && ord(s.txt[a - 1])) a--; if (ord(s.txt[e - 1])) while (ord(s.txt[e])) e++;
    const kant = (p, forst) => { const l = s.ledd[MERKER.leddVed(s, p)], m = l && l.n.parentElement && l.n.parentElement.closest("math"); if (!m) return null; const alle = s.ledd.filter(x => m.contains(x.n)); return forst ? alle[0].a : alle[alle.length - 1].a + alle[alle.length - 1].l; }; const x = kant(a, true), y = e > a ? kant(e - 1, false) : null; return [x === null ? a : Math.min(a, x), y === null ? e : Math.max(e, y)];
  }
  const utenRom = (d, [a, e]) => { const t = strom(d).txt; while (a < e && /[\s￼]/.test(t[a])) a++; while (e > a && /[\s￼]/.test(t[e - 1])) e--; return [a, e]; };
  const merke = (d, a, e, f, n) => ({ id: MERKER.nyId(), type: "farge", k: d.k, a, e, s: strom(d).txt.slice(a, Math.min(e, a + 400)), f, ...(n ? { n } : {}) });
  function fargelegg(d, a, e, f, n = "") {
    if (e <= a) return null; const legg = [], fjern = [];
    for (const [id, x] of Object.entries(S.naa.merker)) { const m = MERKER.alle(S.B.id).find(y => y.id === id); if (!m || m.type !== "farge" || x.d !== d || x.e <= a || x.a >= e) continue;
      if (m.f === f) { a = Math.min(a, x.a); e = Math.max(e, x.e); if (m.n) n = n && n !== m.n ? m.n + "\n" + n : m.n; fjern.push(id); continue; }
      const igjen = MERKER.minus([x.a, x.e], [a, e]).map(q => utenRom(d, q)).filter(([p, q]) => q > p); if (!igjen.length) { fjern.push(id); if (m.n) n = n ? m.n + "\n" + n : m.n; } else igjen.forEach(([p, q], i) => legg.push(i ? { ...merke(d, p, q, m.f), t: 0 } : { ...m, a: p, e: q, s: strom(d).txt.slice(p, Math.min(q, p + 400)) })); }
    const m = merke(d, a, e, f, n); S.farge = f; return { m, angre: lagre([...legg, m], fjern) };
  }
  // Det som er valgt i nettleseren, som tegn i teksten
  function utvalg() {
    const v = getSelection(); if (!v || !v.rangeCount || v.isCollapsed) return null; const r = v.getRangeAt(0); if (!S.naa.flyt.contains(r.commonAncestorContainer)) return null;
    for (const d of S.naa.deler) { const s = strom(d); let a = -1, e = -1; for (const l of s.ledd) { if (l.figur || !r.intersectsNode(l.n)) continue; const p = l.n === r.startContainer ? r.startOffset : 0, q = l.n === r.endContainer ? r.endOffset : l.l; if (q <= p) continue; if (a < 0) a = l.a + p; e = l.a + q; } if (a >= 0 && e > a && /[^\s￼]/.test(s.txt.slice(a, e))) { [a, e] = heleOrd(d, a, e); return { d, a, e }; } } return null;
  }
  const fargeknapper = valgt => Object.entries(FARGER).map(([f, n]) => `<button type="button" class="tus ${f}" data-farge="${f}" aria-label="${n}" title="${n}" aria-pressed="${f === valgt}"></button>`).join("");
  // Den lille linja ved teksten som er valgt, eller ved et merke man trykker på
  function visLinje(v, r) {
    const m = v.id && MERKER.alle(S.B.id).find(x => x.id === v.id), L = S.linje; velger = v; L.innerHTML = `${fargeknapper(m ? m.f : "")}<span></span><button type="button" data-gjor="notat">${IK.notat}${m && m.n ? "Endre notatet" : "Notat"}</button>${m ? `<button type="button" data-gjor="slett">${IK.slett}Fjern</button>` : "speechSynthesis" in window ? `<button type="button" data-gjor="les">${IK.les}Les høyt</button>` : ""}`; L.hidden = false;
    L.classList.toggle("nede", S.finger || S.m.mobil); if (S.finger || S.m.mobil) { L.style.left = L.style.top = ""; return; } const b = L.getBoundingClientRect(), y = r.top - b.height - 10; L.style.left = klem(r.left + r.width / 2 - b.width / 2, 8, innerWidth - b.width - 8) + "px"; L.style.top = (y > 60 ? y : Math.min(r.bottom + 10, innerHeight - b.height - 8)) + "px";
  }
  function lukkSmaa() { velger = null; S.linje.hidden = true; if (S.svarb) { S.svarb.remove(); S.svarb = null; S.rot.querySelectorAll(".svkn[aria-expanded=true]").forEach(k => { k.setAttribute("aria-expanded", "false"); k.textContent = "Vis svaret"; }); } S.str_.hidden = true; }
  const fjernValg = () => { const v = getSelection(); if (v && v.rangeCount) v.removeAllRanges(); };
  function skrivNotat(m, ny) {
    lukkSmaa(); const D = S.ark, felt = $("textarea", D); $("h2", D).textContent = ny || !m.n ? "Nytt notat" : "Notat"; $(".hvor", D).textContent = delnavn(m.k); const q = $("blockquote", D), s = m.type === "farge" ? MERKER.pen(m.s) : kort(m.s); q.hidden = !s; q.textContent = s.length > 220 ? s.slice(0, 220).replace(/\s+\S*$/, "") + " …" : s; q.className = m.type === "farge" ? m.f : ""; felt.value = m.n || ""; $("[data-gjor=slett]", D).hidden = !!ny; D.showModal(); felt.focus();
    const forr = MERKER.alle(S.B.id); let venter = 0; const lagreNaa = () => { clearTimeout(venter); const n = felt.value.trim(), da = MERKER.alle(S.B.id).find(x => x.id === m.id); if (n === ((da && da.n) || "")) return; if (!n && m.type === "notat") MERKER.endre(S.B.id, [], [m.id]); else MERKER.endre(S.B.id, [{ ...(da || m), n: n || undefined }]); }; felt.oninput = () => { clearTimeout(venter); venter = setTimeout(lagreNaa, 500); };
    D.onclose = () => { lagreNaa(); D.onclose = null; if (S) tegnAlle(); if (D.returnValue === "slett") { MERKER.endre(S.B.id, [], [m.id]); tegnAlle(); beskjed(m.type === "farge" ? "Merket og notatet er slettet." : "Notatet er slettet.", () => { MERKER.angre(S.B.id, forr); tegnAlle(); }); } D.returnValue = ""; };
  }
  // Oppgavene på Skolen i en stor boks oppå boka. Går man ut av øvingen inne i boksen, er man tilbake i boka
  function visOving(a) {
    lukkSmaa(); stoppTale(); const D = document.createElement("dialog"); D.className = "l-ov"; D.setAttribute("aria-label", "Øv: " + a.textContent);
    D.innerHTML = `<header><h2></h2><button type="button" class="l-ovut">${IK.lukk}<span>Tilbake til boka</span></button></header><iframe title="Oppgaver"></iframe>`; $("h2", D).textContent = a.textContent; const f = $("iframe", D), lukkOv = () => D.open && D.close();
    f.addEventListener("load", () => { let w, h; try { w = f.contentWindow; h = w.location; if (h.href === "about:blank") return; if (!/\/skolen\/ov\/(index\.html)?$/.test(h.pathname)) return lukkOv(); } catch (e) { return lukkOv(); }
      const s = w.document.createElement("style"); s.textContent = ".topp .hjem,.topp .tema,.bunn,.stm-knapp{display:none!important}"; w.document.head.append(s);
      w.addEventListener("hashchange", () => { if (!/^#(ov|start|meteor|prove|mester|om)\//.test(h.hash)) lukkOv(); }); w.focus(); });
    D.addEventListener("close", () => { D.remove(); if (a.isConnected) a.focus({ preventScroll: true }); }); $(".l-ovut", D).onclick = lukkOv; f.src = a.href; S.rot.append(D); D.showModal();
  }
  // Et notat til siden, uten at noe er merket
  function sideNotat() { const v = utvalg(); if (v) return notatTil(v); const s = S.her, d = delMed(S.naa, s.k), t = strom(d).txt; skrivNotat({ id: MERKER.nyId(), type: "notat", k: s.k, a: s.a, s: t.slice(s.a, s.a + 90) }, true); }
  // Trykk på Notat, og så på stedet der notatet skal feste seg
  function settNotat(paa) { S.notat = paa; S.rot.classList.toggle("festes", paa); const b = $("[data-verk=notat]", S.rot); b.setAttribute("aria-pressed", paa); b.classList.toggle("er-paa", paa); if (paa) { beskjed("Trykk på stedet der notatet skal stå."); clearTimeout(bt); } else S.besk.hidden = true; }
  // Nærmeste tekst på siden man trykket på, også når man trykker i margen, mellom to avsnitt eller på en tegning
  function stedVed(x, y) {
    const b = S.vindu.getBoundingClientRect(), v = b.left + (S.m.per === 2 && x > b.left + b.width / 2 ? S.m.W : 0) + S.m.p, h = v + S.m.wc, topp = b.top + S.m.pt, bunn = topp + S.m.hc, xs = [klem(x, v + 2, h - 2), v + 6, v + S.m.wc * .25, v + S.m.wc * .5, v + S.m.wc * .75]; y = klem(y, topp + 2, bunn - 2);
    for (let d = 0; d <= S.m.hc; d += 8) for (const s of d ? [-d, d] : [0]) { const yy = y + s; if (yy < topp || yy > bunn) continue; for (const xx of xs) { const t = tegnVed(xx, yy), l = t && strom(t.d).txt.length; if (!t || !l) continue; const a = Math.min(t.a, l - 1), r = rekter(t.d, a, a + 1)[0]; if (r && r.left >= v - 4 && r.left <= h + 4 && Math.abs((r.top + r.bottom) / 2 - yy) < 26) return { d: t.d, a }; } }
    return null;
  }
  function festNotat(x, y) { const t = stedVed(x, y); settNotat(false); if (!t) return sideNotat(); const s = strom(t.d).txt; let a = t.a; while (a > 0 && /[\p{L}\p{N}\u00ad]/u.test(s[a - 1]) && t.a - a < 40) a--; skrivNotat({ id: MERKER.nyId(), type: "notat", k: t.d.k, a, s: s.slice(a, a + 90) }, true); }
  function notatTil(v) { fjernValg(); const r = fargelegg(v.d, v.a, v.e, S.farge); if (r) skrivNotat(r.m, true); }
  function bokmerke() { const l = synlige().filter(x => x.m.type === "bok"); if (l.length) { const a = lagre([], l.map(x => x.m.id)); beskjed("Bokmerket er tatt bort.", a); return; } const s = S.her, d = delMed(S.naa, s.k); lagre([{ id: MERKER.nyId(), type: "bok", k: s.k, a: s.a, s: strom(d).txt.slice(s.a, s.a + 90) }], []); beskjed("Siden har fått et bokmerke."); }
  let bt = 0; function beskjed(t, angre) { const e = S.besk; e.innerHTML = `<span></span>${angre ? `<button type="button">Angre</button>` : ""}`; e.firstChild.textContent = t; e.hidden = false; if (angre) e.lastChild.onclick = () => { angre(); e.hidden = true; }; clearTimeout(bt); bt = setTimeout(() => { e.hidden = true; }, angre ? 7000 : 2600); }
  function knapper() { const har = synlige().some(x => x.m.type === "bok"), b = $("[data-verk=bok]", S.rot); b.setAttribute("aria-pressed", har); b.classList.toggle("er-paa", har); }

  /* ---------- tusjen: dra over teksten, så får den farge ---------- */
  function tegnVed(x, y) { let n, o; if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); n = p && p.offsetNode; o = p && p.offset; } else if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); n = r && r.startContainer; o = r && r.startOffset; } if (!n || n.nodeType !== 3) return null; for (const d of S.naa.deler) { const l = strom(d).av.get(n); if (l) return { d, a: l.a + o }; } return null; }
  function settTusj(paa, visk = false) { S.tusj = paa ? (visk ? "visk" : S.farge) : null; S.rot.classList.toggle("tusjer", !!paa); lukkSmaa(); fjernValg(); const b = $("[data-verk=tusj]", S.rot); b.setAttribute("aria-pressed", !!paa); b.classList.toggle("er-paa", !!paa); S.pennal.hidden = !paa; if (paa) S.pennal.innerHTML = `${fargeknapper(visk ? "" : S.farge)}<button type="button" class="visk" data-gjor="visk" aria-pressed="${visk}">${IK.visk}<span>Visk ut</span></button><button type="button" class="ferdig" data-gjor="ferdig">Ferdig</button>`; }
  function tusjStart(e) { const p = tegnVed(e.clientX, e.clientY); if (!p) return; S.dra = { d: p.d, fra: p.a, til: p.a, x: e.clientX, y: e.clientY }; tusjDra(e, true); try { S.vindu.setPointerCapture(e.pointerId); } catch (x) { } }
  function tusjDra(e, forst) { const g = S.dra; if (!forst) { const p = tegnVed(e.clientX, e.clientY); if (!p || p.d !== g.d) return; g.til = p.a; if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 6) g.flyttet = true; } [g.a, g.e] = heleOrd(g.d, Math.min(g.fra, g.til), Math.max(g.fra, g.til)); S.naa.lag.querySelectorAll(".prove").forEach(x => x.remove()); S.naa.lag.insertAdjacentHTML("beforeend", strok(S.naa, g.d, g.a, g.e, "prove " + (S.tusj === "visk" ? "viskes" : S.tusj))); }
  function tusjSlutt(ok) { const g = S.dra; S.dra = null; if (!g) return; S.naa.lag.querySelectorAll(".prove").forEach(x => x.remove()); if (!ok || g.e <= g.a) return; if (S.tusj === "visk") { const bort = Object.entries(S.naa.merker).filter(([id, x]) => x.d === g.d && x.e > g.a && x.a < g.e && MERKER.alle(S.B.id).some(m => m.id === id && m.type === "farge")).map(([id]) => id); if (bort.length) beskjed(bort.length > 1 ? "Merkene er visket ut." : "Merket er visket ut.", lagre([], bort)); } else fargelegg(g.d, g.a, g.e, S.tusj); }

  /* ---------- pennen: tegne og skrive for hånd ----------
     En tegning er festet til et tegn i teksten og målt etter skriftstørrelsen, så den følger ordet når sidene deles om. Streker nær hverandre blir én tegning, så ord ikke sprekker */
  const PENNER = [["ink", "Svart"], ["bl", "Blå"], ["ro", "Rød"], ["gr", "Grønn"]], TYKK = [2, 3.6, 7], TNAVN = ["Tynn", "Middels", "Tykk"], MAKS_TEGN = 40000, MAKS_ALT = 1.2e6; let harPenn = false;
  const enhet = kap => parseFloat(getComputedStyle(kap.flyt).fontSize) / 60, r1 = n => Math.round(n * 10) / 10;
  const bane = p => p.length < 2 ? `M${r1(p[0][0])} ${r1(p[0][1])}h.01` : p.length < 3 ? `M${p.map(q => q.map(r1).join(" ")).join("L")}` : `M${p[0].map(r1).join(" ")}` + p.slice(1, -1).map((q, i) => { const n = p[i + 2], s = i + 3 === p.length; return `Q${r1(q[0])} ${r1(q[1])} ${r1(s ? n[0] : (q[0] + n[0]) / 2)} ${r1(s ? n[1] : (q[1] + n[1]) / 2)}`; }).join("");
  const strekHtml = (f, t, p, u, i) => `<path class="p-${PENNER[f] ? PENNER[f][0] : "ink"}" data-i="${i}" stroke-width="${r1((TYKK[t] || 3) * u * 60 / 17)}" d="${bane(p)}"/>`, sideAv = x => Math.floor((x + S.m.p) / S.m.W);
  const boksen = l => { const b = [1e9, 1e9, -1e9, -1e9]; l.forEach(p => p.forEach(([x, y]) => { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); })); return b; };
  function tegning(kap, m, sett, r, o) {
    const u = enhet(kap); let ax = r.left - o.left, ay = r.top - o.top, l = (m.l || []).map(s => MERKER.lesStrek(s[2]).map(([x, y]) => [ax + x * u, ay + y * u])); if (!l.length) return ""; const b = boksen(l), v = sett.side * S.m.W - S.m.p + 3, h = v + S.m.W - 6, dx = b[0] < v ? v - b[0] : b[2] > h ? Math.max(v - b[0], h - b[2]) : 0, topp = 3 - S.m.pt, bunn = S.m.Ho - S.m.pt - 3, dy = b[1] < topp ? topp - b[1] : b[3] > bunn ? Math.max(topp - b[1], bunn - b[3]) : 0;   // holdes på siden
    if (dx || dy) l = l.map(p => p.map(([x, y]) => [x + dx, y + dy])); Object.assign(sett, { ax: ax + dx, ay: ay + dy, u, l, b: [b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy] }); const x0 = sett.side * S.m.W; return `<svg class="tegn" data-id="${m.id}" style="left:${x0}px;top:0" width="1" height="1" aria-hidden="true">${l.map((p, i) => strekHtml(m.l[i][0], m.l[i][1], p.map(([x, y]) => [x - x0, y]), u, i)).join("")}</svg>`;
  }
  function settPenn(paa, visk = false) {
    S.penn = paa ? { ...{ f: 0, t: 1 }, ...S.pennvalg, visk } : null; S.rot.classList.toggle("tegner", !!paa); lukkSmaa(); fjernValg(); const b = $("[data-verk=tegn]", S.rot); b.setAttribute("aria-pressed", !!paa); b.classList.toggle("er-paa", !!paa); S.pennal.hidden = !paa; S.rot.classList.toggle("viskes-ut", !!paa && visk); if (!paa) { S.angrer = []; return; } S.angrer = S.angrer || []; const { f, t } = S.penn;
    S.pennal.innerHTML = `${PENNER.map(([k, n], i) => `<button type="button" class="tus p-${k}" data-penn="${i}" aria-label="${n}" title="${n}" aria-pressed="${!visk && i === f}"></button>`).join("")}<button type="button" class="tyk" data-gjor="tykk" aria-label="Tykkelse: ${TNAVN[t].toLowerCase()}" title="${TNAVN[t]}"><i style="--t:${[5, 10, 17][t]}px"></i></button><button type="button" class="visk" data-gjor="pvisk" aria-label="Visk ut" aria-pressed="${visk}">${IK.visk}<span>Visk ut</span></button><button type="button" class="visk" data-gjor="pangre" aria-label="Angre"${S.angrer.length ? "" : " disabled"}>${IK.angre}<span>Angre</span></button><button type="button" class="ferdig" data-gjor="pferdig">Ferdig</button>`;
  }
  const velgPenn = o => { S.pennvalg = { f: 0, t: 1, ...S.pennvalg, ...o }; settPenn(true); };
  function pennStart(e) {
    stansBlad(); const kap = S.naa, o = kap.flyt.getBoundingClientRect(), x = e.clientX - o.left, y = e.clientY - o.top, s = sideAv(x); pennBort(); S.strek = { id: e.pointerId, type: e.pointerType, kap, o, s, p: [[x, y]], bort: new Map() }; try { S.scene.setPointerCapture(e.pointerId); } catch (f) { }
    if (S.penn.visk) return pennVisk(x, y); kap.lag.insertAdjacentHTML("beforeend", `<svg class="tegn" style="left:${s * S.m.W}px;top:0" width="1" height="1"></svg>`); S.strek.svg = kap.lag.lastElementChild; pennTegn();
  }
  const pennTegn = () => { const g = S.strek, x0 = g.s * S.m.W; g.svg.innerHTML = strekHtml(S.penn.f, S.penn.t, g.p.map(([x, y]) => [x - x0, y]), enhet(g.kap), 0); };
  function pennDra(e) {
    const g = S.strek; if (e.pointerId !== g.id) return; const v = g.s * S.m.W - S.m.p + 2, l = e.getCoalescedEvents ? e.getCoalescedEvents() : []; for (const q of l.length ? l : [e]) { const x = klem(q.clientX - g.o.left, v, v + S.m.W - 4), y = klem(q.clientY - g.o.top, 2 - S.m.pt, S.m.Ho - S.m.pt - 2), f = g.p[g.p.length - 1]; if (Math.hypot(x - f[0], y - f[1]) < .6) continue; g.p.push([x, y]); if (S.penn.visk) pennVisk(x, y, f); }
    if (!S.penn.visk && !g.venter) { g.venter = true; requestAnimationFrame(() => { g.venter = false; if (S && S.strek === g) pennTegn(); }); }
  }
  const tilLinje = (x, y, [a, b], [c, d]) => { const l = (c - a) ** 2 + (d - b) ** 2, t = l ? klem(((x - a) * (c - a) + (y - b) * (d - b)) / l, 0, 1) : 0; return Math.hypot(x - a - t * (c - a), y - b - t * (d - b)); };
  // Viskelæret tar hele streker, også når det dras fort over dem
  function pennVisk(x, y, fra = [x, y]) {
    const g = S.strek, n = Math.ceil(Math.hypot(x - fra[0], y - fra[1]) / 6) || 1; for (const [id, m] of Object.entries(g.kap.merker)) { if (!m.l) continue; m.l.forEach((p, i) => { const bort = g.bort.get(id) || new Set(); if (bort.has(i)) return; for (let k = 1; k <= n; k++) { const qx = fra[0] + (x - fra[0]) * k / n, qy = fra[1] + (y - fra[1]) * k / n; if (p.some((q, j) => tilLinje(qx, qy, q, p[j + 1] || q) < 11)) { bort.add(i); g.bort.set(id, bort); const e = g.kap.lag.querySelector(`svg[data-id="${id}"] [data-i="${i}"]`); if (e) e.style.opacity = .15; return; } } }); }
  }
  function pennBort() { const g = S.strek; S.strek = null; if (g && g.svg) g.svg.remove(); return g; }
  function pennSlutt(ok) {
    const g = S.strek, visk = S.penn && S.penn.visk; pennBort(); if (!ok || !S.penn) return void (g.bort.size && tegnAlle()); const alle = MERKER.alle(S.B.id), id = S.B.id; let legg = [], fjern = [];
    if (visk) { if (!g.bort.size) return; for (const [i, b] of g.bort) { const m = alle.find(x => x.id === i); if (!m) continue; const l = m.l.filter((_, j) => !b.has(j)); if (l.length) legg.push({ ...m, l }); else fjern.push(i); } }
    else {
      if (MERKER.plassBrukt() > MAKS_ALT) return beskjed("Det er ikke plass til flere tegninger. Visk ut noe først."); const u = enhet(g.kap), p = MERKER.forenkle(g.p, .35), b = boksen([p]), nær = 34, F = [S.penn.f, S.penn.t], str = m => m.l.reduce((n, s) => n + s[2].length, 0), i = Object.entries(g.kap.merker).filter(([q, m]) => m.l && m.side === g.s && m.b[0] - nær < b[2] && m.b[2] + nær > b[0] && m.b[1] - nær / 2 < b[3] && m.b[3] + nær / 2 > b[1]).map(([q, m]) => [alle.find(x => x.id === q), m]).filter(([m]) => m && str(m) < MAKS_TEGN).pop();
      const pakk = (ax, ay) => [...F, MERKER.pakkStrek(p.map(([x, y]) => [(x - ax) / u, (y - ay) / u]))]; if (i) legg.push({ ...i[0], l: [...i[0].l, pakk(i[1].ax, i[1].ay)] });
      else { const t = stedVed(g.o.left + b[0], g.o.top + (b[1] + b[3]) / 2) || { d: delMed(g.kap, S.her.k), a: S.her.a }, r = rektVed(t.d, t.a); if (!r) return; legg.push({ id: MERKER.nyId(), type: "tegn", k: t.d.k, a: t.a, s: strom(t.d).txt.slice(t.a, t.a + 90), l: [pakk(r.left - g.o.left, r.top - g.o.top)] }); }
    }
    S.angrer.push(lagre(legg, fjern)); if (S.angrer.length > 60) S.angrer.shift(); const k = $("[data-gjor=pangre]", S.pennal); if (k) k.disabled = false;
  }

  /* ---------- svaret på en oppgave ligger i en boble, så siden ikke flytter på seg ---------- */
  function visSvar(kn) {
    const aapen = kn.getAttribute("aria-expanded") === "true"; lukkSmaa(); if (aapen) return; const nr = $(".b-nr", kn.closest(".b-opg,.b-tenk")).textContent, b = S.svarb = document.createElement("div"), o = S.bokb.getBoundingClientRect(), r = kn.getBoundingClientRect(), side = S.m.per === 2 && r.left > o.left + S.m.W ? 1 : 0, x0 = side * S.m.W + 10, br = S.m.W - 20;
    b.className = `svarb bok ${bokStil(S.b)}`; b.setAttribute("role", "status"); b.innerHTML = `<b class="b-nr">${escT(nr)}</b><div>${S.naa.svar[nr]}</div><button type="button" class="kryss" aria-label="Skjul svaret">${IK.lukk}</button>`; b.style.maxWidth = Math.min(br, 460) + "px"; S.bokb.append(b); const h = b.offsetHeight, w = b.offsetWidth, under = r.bottom - o.top + 6;
    b.style.left = klem(r.left - o.left - 12, x0, x0 + br - w) + "px"; b.style.top = (under + h < S.m.Ho - 6 ? under : Math.max(6, r.top - o.top - h - 6)) + "px"; kn.setAttribute("aria-expanded", "true"); kn.textContent = "Skjul svaret";
  }

  /* ---------- lese høyt, og bla når stemmen kommer til neste side ---------- */
  const LESES = "p,li,h2,h3,h4,h5,figcaption,td,th,dt,dd"; let taler = null;
  function tekstTale(t, ferdig) { const en = "", u = new SpeechSynthesisUtterance(t.replace(/\u00ad/g, "").replace(/−/g, " minus ").replace(/·/g, " ganger ")); return stemme(u, en, ferdig); }
  function stemme(u, en, ferdig) { if (en === "es" && !STEMME.har("es")) return void setTimeout(ferdig, 60); STEMME.gi(u, en || "nb"); u.rate = .92; u.onend = ferdig; u.onerror = () => stoppTale(); speechSynthesis.speak(u); }
  function lesHoyt() {
    if (taler) return stoppTale(); const kap = S.naa, s = S.her, d = delMed(kap, s.k), l0 = strom(d).ledd[MERKER.leddVed(strom(d), s.a)], sted = l0 && (l0.n.nodeType === 3 ? l0.n.parentElement : l0.n), iOppg = sted && !!sted.closest(".b-oppgaver");
    const l = [...kap.flyt.querySelectorAll(LESES)].filter(e => !e.closest("svg,.simb,.omer,.slutt") && (iOppg || !e.closest(".b-oppgaver")) && !e.querySelector(LESES) && e.textContent.trim()); let i = l.findIndex(e => e === sted || e.contains(sted) || sted && sted.compareDocumentPosition(e) & 4); if (i < 0) return beskjed("Det er ikke noe mer å lese høyt i dette kapitlet.");
    const min = taler = {}, kn = $("[data-verk=les]", S.rot); kn.setAttribute("aria-pressed", "true"); kn.classList.add("er-paa"); kn.innerHTML = IK.stopp + "<span>Stopp</span>"; speechSynthesis.cancel();
    const neste = () => { if (taler !== min || !S) return; kap.flyt.querySelectorAll(".leses").forEach(e => e.classList.remove("leses")); if (i >= l.length) return stoppTale(); const e = l[i++], side = spalte(kap, (e.getClientRects()[0] || e.getBoundingClientRect()).left + 2); if (side < S.side || side >= S.side + S.m.per) vis(kap, side, undefined, true); e.classList.add("leses");
      const k = e.cloneNode(true); k.querySelectorAll("button,annotation").forEach(x => x.remove()); const en = $("[lang=en]", e) && $("[lang=en]", e).textContent.length > e.textContent.length * .7 ? "en" : "", tale = t => new SpeechSynthesisUtterance(t.replace(/\u00ad/g, "").replace(/−/g, " minus ").replace(/·/g, " ganger "));
      if (!k.querySelector("[lang=es]")) return stemme(tale(k.textContent), en, neste);
      // Spanske ord midt i en norsk tekst: bitene leses etter hverandre med hver sin stemme
      const biter = [], gaa = (n, l) => { for (const x of n.childNodes) if (x.nodeType === 3) { const s = biter[biter.length - 1]; if (s && s[1] === l) s[0] += x.data; else biter.push([x.data, l]); } else gaa(x, x.lang || l); }; gaa(k, ""); const l = biter.filter(b => /[\p{L}\p{N}]/u.test(b[0])); let j = 0;
      const bit = () => { if (taler !== min || !S) return; if (j >= l.length) return neste(); const b = l[j++]; stemme(tale(b[0]), b[1], bit); }; bit(); }; neste();
  }
  function stoppTale() { if (!taler) return; taler = null; try { speechSynthesis.cancel(); } catch (e) { } if (!S) return; const kn = $("[data-verk=les]", S.rot); if (kn) { kn.setAttribute("aria-pressed", "false"); kn.classList.remove("er-paa"); kn.innerHTML = IK.les + "<span>Les høyt</span>"; } S.rot.querySelectorAll(".leses").forEach(e => e.classList.remove("leses")); }

  /* ---------- skuffen: innhold, det man har merket, og søk ---------- */
  function visSkuff(fane) { lukkSmaa(); S.fane = fane || S.fane || "innhold"; if (!S.skuff.open) S.skuff.showModal(); fyllSkuff(); if (S.fane === "sok") $("input", S.skuff).focus(); else { const n = $("[aria-current=true]", S.skuff); if (n) n.scrollIntoView({ block: "center" }); } }
  function fyllSkuff() {
    const D = S.skuff, u = $(".sk-ut", D), l = MERKER.sortert(S.B.id); D.querySelectorAll("[data-fane]").forEach(b => b.setAttribute("aria-pressed", b.dataset.fane === S.fane)); $("[data-fane=merker] i", D).textContent = l.length || ""; $(".sk-sok", D).hidden = S.fane !== "sok"; const her = S.her.k.replace(/\.s$/, "");
    if (S.fane === "innhold") {
      const lenke = (k, nr, n, kl = "") => `<button type="button" class="${kl}" data-til="${k}"${k === her ? ' aria-current="true"' : ""}><b>${nr}</b><span>${n}</span><i data-side="${k}"></i></button>`, med = new Set(l.map(m => m.k.replace(/\.s$/, "")));
      const L = MERKER.lestKap(S.B.id, bokKap(S.b).length), P = MERKER.prosent(MERKER.lestAndel(S.B.id, L.length)); u.innerHTML = `<p class="sk-lest"><i class="lest" style="--p:${P / 100}"></i>${P === 100 ? "Hele boka er lest" : P + " % av boka er lest"}</p>${BRUKER.inne() ? "" : `<p class="sk-lagr">Fremdriften, notatene og merkene ligger bare i denne nettleseren. <button type="button" class="lagr-l" data-bruker="ny">Lag en bruker</button> for å ta vare på dem.</p>`}<nav class="sk-innh" aria-label="Innhold">${S.ledd.map(([k, n]) => /^\d/.test(k) ? `<div>${lenke(k, k, T(n) + lestKapH(L[k - 1]), "kapk")}${bokKap(S.b)[k - 1].del.map((d, j) => { const x = k + String.fromCharCode(65 + j); return lenke(x, x, T(d.navn), med.has(x) ? "med" : ""); }).join("")}</div>` : `<div>${lenke(k, "", escT(k === "innhold" ? "Forsiden og innhold" : n), "kapk")}</div>`).join("")}</nav>`; fyllInnhold(u);
    } else if (S.fane === "merker") {
      if (!l.length) { u.innerHTML = `<div class="sk-tom"><p>Her samles det du merker i boka.</p><ul><li>${IK.tusj}<span><b>Merk</b> gir teksten farge når du drar over den.</span></li><li>${IK.tegn}<span><b>Tegn</b> lar deg skrive og tegne for hånd på siden.</span></li><li>${IK.notat}<span><b>Notat</b> fester du der du trykker på siden, eller til tekst du har valgt.</span></li><li>${IK.bok}<span><b>Bokmerke</b> setter du på sidene du vil finne igjen.</span></li></ul></div>`; return; }
      const vis = l.filter(m => !S.filter || (S.filter === "notat" ? m.n : m.type === S.filter)); let forr = ""; const filt = [["", "Alle"], ["notat", "Notater"], ["farge", "Farger"], ["tegn", "Tegninger"], ["bok", "Bokmerker"]].filter(([f]) => !f || l.some(m => f === "notat" ? m.n : m.type === f));
      u.innerHTML = `${filt.length > 2 ? `<div class="sk-filt" role="group" aria-label="Vis">${filt.map(([f, n]) => `<button type="button" data-filt="${f}" aria-pressed="${f === (S.filter || "")}">${n}</button>`).join("")}</div>` : ""}<ul class="sk-l">${vis.map(m => { const kk = kapAv(m.k), h = kk !== forr ? `<li class="sk-h">${escT(delnavn(kk))}</li>` : ""; forr = kk; const s = m.type === "farge" ? MERKER.pen(m.s) : kort(m.s); return `${h}<li class="sk-m ${m.type} ${m.f || ""}"><button type="button" class="sk-gaa" data-merke="${m.id}">${m.type === "farge" ? "" : `<i>${m.type === "bok" ? IK.bok : m.type === "tegn" ? IK.tegn : IK.notat}</i>`}<span>${m.type === "tegn" ? smaategn(m) : ""}${s && m.type !== "notat" && m.type !== "tegn" ? `<q>${escT(s.length > 150 ? s.slice(0, 150).replace(/\s+\S*$/, "") + " …" : s)}</q>` : ""}${m.n ? `<em>${escT(m.n)}</em>` : ""}<small>${escT(m.k === kk ? (m.type === "bok" ? "Bokmerke" : m.type === "notat" ? "Notat til siden" : m.type === "tegn" ? "Tegning" : "Innledningen") : delnavn(m.k))}</small></span></button>${m.type === "bok" || m.type === "tegn" ? "" : `<button type="button" class="sk-kn" data-rett="${m.id}" aria-label="${m.n ? "Endre notatet" : "Skriv et notat"}">${IK.endre}</button>`}<button type="button" class="sk-kn" data-bort="${m.id}" aria-label="Slett">${IK.slett}</button></li>`; }).join("")}</ul><p class="sk-alt"><button type="button" data-gjor="kopier">Kopier alle notatene</button></p>`;
    } else sok();
  }
  let sokNr = 0; async function sok() {
    const u = $(".sk-ut", S.skuff), q = $("input", S.skuff).value.trim().toLowerCase(), nr = ++sokNr; if (q.length < 2) { u.innerHTML = `<p class="sk-info">Skriv et ord, så finner du alle stedene det står i boka.</p>`; return; } u.innerHTML = `<ul class="sk-l"></ul><p class="sk-info">Leter …</p>`; const ul = $("ul", u); let n = 0;
    S.tekst = S.tekst || []; for (let i = 1; i < S.ledd.length && n < 80; i++) {
      if (!S.tekst[i]) { await new Promise(r => setTimeout(r)); if (nr !== sokNr || !S) return; const t = document.createElement("template"); t.innerHTML = kapHtml(i); S.tekst[i] = delene(t.content, S.ledd[i][0]).map(d => ({ k: d.k, txt: MERKER.strom(d.noder).txt })); }
      let h = ""; for (const d of S.tekst[i]) { const l = d.txt.toLowerCase(); let forr = -400; for (let p = l.indexOf(q); p >= 0 && n < 80; p = l.indexOf(q, p + q.length)) { if (p - forr < 160) continue; forr = p; n++; const a = Math.max(0, p - 42), ren = x => escT(x.replace(/[￼\u00ad]/g, "").replace(/\s+/g, " ")); h += `<li class="sk-m"><button type="button" class="sk-gaa" data-k="${d.k}" data-a="${p}" data-l="${q.length}"><span><q>${a ? "… " : ""}${ren(d.txt.slice(a, p).replace(a ? /^\S*\s/ : /^/, ""))}<mark>${ren(d.txt.slice(p, p + q.length))}</mark>${ren(d.txt.slice(p + q.length, p + q.length + 70))} …</q><small>${escT(delnavn(d.k))}</small></span></button></li>`; } } ul.insertAdjacentHTML("beforeend", h);
    } if (nr === sokNr && S) $(".sk-info", u).textContent = n ? n >= 80 ? "Viser de 80 første treffene." : `${n} treff` : "Fant ingenting. Prøv et annet ord.";
  }
  // Tegningen i liten utgave i lista
  const smaategn = m => { const l = (m.l || []).map(s => MERKER.lesStrek(s[2])); if (!l.length) return ""; const b = boksen(l), w = b[2] - b[0] + 24, h = b[3] - b[1] + 24; return `<svg class="tegn sm" viewBox="${b[0] - 12} ${b[1] - 12} ${w} ${h}" style="width:${Math.round(Math.min(220, w / 3.5, 90 * w / h))}px" aria-hidden="true">${l.map((p, i) => strekHtml(m.l[i][0], m.l[i][1], p, 1, i)).join("")}</svg>`; };
  const kort = s => { const p = MERKER.pen(s); return s && s.length >= 90 ? p.replace(/\s+\S*$/, "") + " …" : p; };
  const alleTekst = () => { let forr = "", u = S.B.navn + "\n"; for (const m of MERKER.sortert(S.B.id)) { if (m.type === "bok" || m.type === "tegn") continue; if (m.k !== forr) u += "\n" + delnavn(m.k) + "\n"; forr = m.k; if (m.type === "farge") u += "«" + MERKER.pen(m.s) + "»\n"; if (m.n) u += m.n + "\n"; } return u; };
  async function kopier() { try { await navigator.clipboard.writeText(alleTekst()); beskjed("Notatene er kopiert."); } catch (e) { beskjed("Fikk ikke kopiert."); } S.skuff.close(); }

  /* ---------- skallet ---------- */
  function skall() {
    const e = document.createElement("div"), v = [["innhold", "Innhold", "innhold"], ["tusj", "Merk", "tusj"], ["tegn", "Tegn", "tegn"], ["notat", "Notat", "notat"], ["bok", "Bokmerke", "bok"], ...("speechSynthesis" in window ? [["les", "Les høyt", "les"]] : [])]; e.className = "leser"; e.style.setProperty("--f", bokFarge(S.B));
    e.innerHTML = `<header class="l-topp"><a class="l-ut" href="#${S.B.id}">${IK.v}<span>Boka</span></a><p class="l-tittel"></p><nav class="l-verk" aria-label="Verktøy">${v.map(([k, n, i]) => `<button type="button" data-verk="${k}"${k === "innhold" ? "" : ' aria-pressed="false"'}>${IK[i]}<span>${n}</span></button>`).join("")}</nav><button type="button" class="l-str" data-verk="str" aria-label="Tekststørrelse" aria-expanded="false">Aa<span>Tekststørrelse</span></button></header>
<main class="scene"><button type="button" class="pil" data-bla="-1" aria-label="Forrige side">${IK.v}</button><div class="bokb"><div class="bunke"></div><div class="vindu"></div><span class="nr"></span><span class="nr"></span><div class="rygg"></div></div><button type="button" class="pil" data-bla="1" aria-label="Neste side">${IK.h}</button></main>
<footer class="l-fot"><button type="button" class="pil2" data-bla="-1" aria-label="Forrige side">${IK.v}</button><input type="range" min="0" step="1" aria-label="Gå til side"><p class="hvor" aria-live="polite"></p><button type="button" class="pil2" data-bla="1" aria-label="Neste side">${IK.h}</button></footer>
<div class="l-linje" role="toolbar" aria-label="Merk teksten" hidden></div><div class="l-pennal" role="toolbar" aria-label="Tusjer" hidden></div><div class="l-strb" role="group" aria-label="Tekststørrelse" hidden><button type="button" data-str="-1" aria-label="Mindre tekst">A</button><output></output><button type="button" data-str="1" aria-label="Større tekst">A</button></div><div class="l-besk" role="status" hidden></div>
<dialog class="l-ark" aria-label="Notat"><form method="dialog"><header><h2>Notat</h2><p class="hvor"></p></header><blockquote></blockquote><textarea rows="6" maxlength="5000" aria-label="Notatet" placeholder="Skriv her …"></textarea><div class="l-kn"><button value="ferdig" class="hoved">Ferdig</button><button value="slett" data-gjor="slett">${IK.slett}Slett</button></div></form></dialog>
<dialog class="l-skuff" aria-label="Innhold og notater"><div class="sk-topp"><div class="sk-faner" role="group" aria-label="Vis"><button type="button" data-fane="innhold">Innhold</button><button type="button" data-fane="merker">Notater <i></i></button><button type="button" data-fane="sok">Søk</button></div><button type="button" class="kryss" data-gjor="lukk" aria-label="Lukk">${IK.lukk}</button></div><div class="sk-sok" hidden><input type="search" placeholder="Søk i boka" aria-label="Søk i boka"></div><div class="sk-ut"></div></dialog>`;
    const tema = $(".htopp .htema"); if (tema) { const t = tema.cloneNode(true); t.hidden = false; $(".l-topp", e).append(t); } H.replaceChildren(e);
    Object.assign(S, { rot: e, scene: $(".scene", e), bokb: $(".bokb", e), vindu: $(".vindu", e), nr: [...e.querySelectorAll(".bokb>.nr")], tittel: $(".l-tittel", e), hvor: $(".l-fot .hvor", e), glid: $(".l-fot input", e), linje: $(".l-linje", e), pennal: $(".l-pennal", e), str_: $(".l-strb", e), besk: $(".l-besk", e), ark: $(".l-ark", e), skuff: $(".l-skuff", e) });
    koble(e);
  }
  const ikkeBla = t => { if (t.closest("button,a,input,select,textarea,summary,.svarb")) return true; for (let e = t; e && e !== S.vindu; e = e.parentElement) if (e.style && e.style.cursor === "grab" || e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(e).overflowX)) return true; return false; };
  function koble(e) {
    e.addEventListener("click", klikk); const v = S.vindu, sc = S.scene; let g = null;
    S.glid.addEventListener("input", () => { const [i, s] = sted(S.glid.value * S.m.per), n = foran(i) + s + 1; S.hvor.innerHTML = `Side <b>${n}</b> av <b>${helBok()}</b>`; S.tittel.lastChild.textContent = delnavn(S.ledd[i][0]); S.glid.setAttribute("aria-valuetext", S.hvor.textContent); }); S.glid.addEventListener("change", () => { stoppTale(); const [i, s] = sted(S.glid.value * S.m.per); vis(hentKap(i), s, undefined, false); }); $("input", S.skuff).addEventListener("input", () => { clearTimeout(S.sokv); S.sokv = setTimeout(sok, 250); });
    for (const d of [S.skuff, S.ark]) d.addEventListener("click", x => { if (x.target === d) d.close(); });
    // Fingeren drar bladet. Musa velger tekst som vanlig, og blar med pilene
    sc.addEventListener("pointerdown", x => { S.finger = x.pointerType !== "mouse"; S.haddeLinje = !S.linje.hidden || !!S.svarb; if (S.penn && v.contains(x.target)) { if (x.pointerType === "pen") harPenn = true; if (S.strek && !(x.pointerType === "pen" && S.strek.type !== "pen")) return; if (x.button === 0 && (x.pointerType !== "touch" || !harPenn && x.isPrimary)) { x.preventDefault(); return pennStart(x); } } if (S.tusj && x.isPrimary && x.button === 0 && !x.target.closest("button,a,input") && v.contains(x.target)) { tusjStart(x); return; } if (!S.finger || !x.isPrimary) { if (g && g.blad) { g.blad.slutt(false); } g = null; return; } if (!v.contains(x.target) || ikkeBla(x.target) || zoomet()) return; g = { id: x.pointerId, x: x.clientX, y: x.clientY, t: performance.now() }; });
    sc.addEventListener("pointermove", x => { if (S.strek) return pennDra(x); if (S.dra) return tusjDra(x); if (!g || x.pointerId !== g.id) return; const dx = x.clientX - g.x, dy = x.clientY - g.y; if (!g.blad) { if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { g = null; return; } if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.2) return; const s = getSelection(); if (s && !s.isCollapsed) { g = null; return; } stansBlad(); const ret = dx < 0 ? 1 : -1, m = nesteMaal(ret); if (!m) { dytt(ret); g = null; return; } stoppTale(); lukkSmaa(); if (rolig.matches) { vis(m[0], m[1], ret > 0, false); g = null; return; } g.ret = ret; g.blad = lagBlad(m[0], m[1], ret > 0); g.x = x.clientX; try { sc.setPointerCapture(x.pointerId); } catch (f) { } }
      const t = klem(-(x.clientX - g.x) * g.ret / (S.m.W * (S.m.per === 2 ? 1.6 : .95)), 0, 1); g.fart = (t - g.blad.t) / Math.max(1, performance.now() - g.t); g.t = performance.now(); g.blad.t = t; g.blad.sett(t); });
    const slipp = ok => x => { if (S.strek) return x.pointerId === S.strek.id && pennSlutt(ok); if (S.dra) return tusjSlutt(ok); if (!g || x.pointerId !== g.id) return; const b = g.blad, f = g.fart || 0; g = null; if (!b) return; S.dratt = performance.now(); const ferdig = ok && (b.t > .32 && f > -.0008 || f > .0009); animer(b, b.t, ferdig ? 1 : 0, 120 + 380 * (ferdig ? 1 - b.t : b.t)); }; sc.addEventListener("pointerup", slipp(true)); sc.addEventListener("pointercancel", slipp(false));
    v.addEventListener("touchstart", x => { if (S.penn || S.tusj && !x.target.closest("button,a,input")) x.preventDefault(); }, { passive: false }); v.addEventListener("mousedown", x => { if (S.penn || S.tusj && !x.target.closest("button,a,input")) x.preventDefault(); });
    v.addEventListener("scroll", () => { v.scrollLeft = v.scrollTop = 0; }); v.addEventListener("input", () => requestAnimationFrame(tellOm)); v.addEventListener("focusin", x => { if (S.blad || !S.naa.flyt.contains(x.target)) return; const s = spalte(S.naa, x.target.getBoundingClientRect().left + 2); if (s < S.side || s >= S.side + S.m.per) vis(S.naa, s, undefined, false); });
    let hjul = 0, sistHjul = 0; sc.addEventListener("wheel", x => { if (x.ctrlKey) return; const naa = performance.now(), d = Math.abs(x.deltaX) > Math.abs(x.deltaY) ? x.deltaX : x.deltaY; if (naa - sistHjul > 160) hjul = 0; sistHjul = naa; if (hjul === null) return; hjul += d; if (Math.abs(hjul) > 30) { bla(hjul > 0 ? 1 : -1); hjul = null; } }, { passive: true });
    S.obs = new ResizeObserver(() => { clearTimeout(S.rv); S.rv = setTimeout(() => { if (!S || document.activeElement && document.activeElement.matches("textarea,input[type=search]")) return; const m = ramme(), o = S.m; if (["per", "W", "Ho"].some(k => m[k] !== o[k])) leggOm(); }, 120); }); S.obs.observe(sc);
  }
  const zoomet = () => window.visualViewport && visualViewport.scale > 1.02;
  function klikk(e) {
    const k = e.target.closest("button,a"), D = k && k.dataset; if (S.dratt && performance.now() - S.dratt < 80) return;
    if (k && k.matches(".omer a") && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); return visOving(k); }
    if (S.penn && S.vindu.contains(e.target)) return e.preventDefault();
    if (S.notat && S.vindu.contains(e.target)) { e.preventDefault(); return festNotat(e.clientX, e.clientY); }
    if (k && !k.matches(".b-innhold a,.b-maalt a")) {
      if (D.bla) return bla(+D.bla); if (k.matches(".svkn")) return visSvar(k); if (k.matches(".svarb .kryss")) return lukkSmaa(); if (k.matches(".lapp")) { const m = MERKER.alle(S.B.id).find(x => x.id === D.id); return m && skrivNotat(m); }
      if (D.verk) { const v = D.verk; if (v !== "tusj" && v !== "str" && S.tusj) settTusj(false); if (v !== "notat" && S.notat) settNotat(false); if (v !== "tegn" && v !== "str" && S.penn) settPenn(false); if (v === "tegn") return settPenn(!S.penn); if (v === "innhold") visSkuff("innhold"); else if (v === "tusj") { const u = !S.tusj && utvalg(); if (u) { fjernValg(); lukkSmaa(); fargelegg(u.d, u.a, u.e, S.farge); } else settTusj(!S.tusj); } else if (v === "notat") { if (S.notat) settNotat(false); else if (utvalg() || !e.detail) sideNotat(); else { lukkSmaa(); settNotat(true); } } else if (v === "bok") bokmerke(); else if (v === "les") lesHoyt(); else if (v === "str") { const a = S.str_.hidden; lukkSmaa(); S.str_.hidden = !a; k.setAttribute("aria-expanded", a); visStr(); } return; }
      if (D.str) { S.str = klem(S.str + +D.str, 0, STR.length - 1); MERKER.settFelles({ str: undefined, tekst: String(Math.round(STR[S.str] * 100)) }); leggOm(); S.str_.hidden = false; return visStr(); }
      if (D.farge) { if (S.tusj) { S.farge = D.farge; return settTusj(true); } if (!velger) return; const v = velger; fjernValg(); lukkSmaa(); S.farge = D.farge; if (v.id) { const m = MERKER.alle(S.B.id).find(x => x.id === v.id); if (m) lagre([{ ...m, f: D.farge }], []); } else fargelegg(v.d, v.a, v.e, D.farge); return; }
      if (D.fane) return visSkuff(D.fane); if (D.til) { S.skuff.close(); return gaaTil({ k: D.til, a: 0 }); } if (D.filt !== undefined) { S.filter = D.filt; return fyllSkuff(); }
      if (D.merke) { const m = MERKER.alle(S.B.id).find(x => x.id === D.merke); S.skuff.close(); return m && gaaTil(m, { blink: m.type !== "farge" }); } if (D.k) { S.skuff.close(); return gaaTil({ k: D.k, a: +D.a, e: +D.a + +D.l }, { blink: true }); }
      if (D.rett) { const m = MERKER.alle(S.B.id).find(x => x.id === D.rett); S.skuff.close(); if (m) { gaaTil(m, { med: false }); skrivNotat(m); } return; } if (D.bort) { const a = lagre([], [D.bort]); return beskjed("Slettet.", () => { a(); }); }
      if (D.penn) return velgPenn({ f: +D.penn }); if (D.gjor && D.gjor[0] === "p" || D.gjor === "tykk") { if (D.gjor === "tykk") velgPenn({ t: ((S.penn ? S.penn.t : 1) + 1) % 3 }); else if (D.gjor === "pvisk") settPenn(true, !S.penn.visk); else if (D.gjor === "pferdig") settPenn(false); else { const a = S.angrer.pop(); if (a) a(); k.disabled = !S.angrer.length; } return; }
      if (D.gjor) { const v = velger; if (D.gjor === "lukk") S.skuff.close(); else if (D.gjor === "kopier") kopier(); else if (D.gjor === "ferdig") settTusj(false); else if (D.gjor === "visk") settTusj(true, S.tusj !== "visk"); else if (v && D.gjor === "notat") { if (v.id) skrivNotat(MERKER.alle(S.B.id).find(x => x.id === v.id)); else notatTil(v); } else if (v && D.gjor === "slett") { lukkSmaa(); beskjed("Merket er fjernet.", lagre([], [v.id])); } else if (v && D.gjor === "les") { const t = MERKER.pen(strom(v.d).txt.slice(v.a, v.e)); lukkSmaa(); fjernValg(); stoppTale(); speechSynthesis.cancel(); tekstTale(t); } }
      return;
    }
    if (k || !S.scene.contains(e.target) || S.tusj) return; if (S.svarb && S.svarb.contains(e.target)) return;
    const s = getSelection(); if (s && !s.isCollapsed) return; const hadde = S.haddeLinje; lukkSmaa(); if (hadde) return;
    const tr = [...S.naa.lag.querySelectorAll(".strok[data-id]")].reverse().find(x => { const r = x.getBoundingClientRect(); return e.clientX >= r.left - 2 && e.clientX <= r.right + 2 && e.clientY >= r.top - 3 && e.clientY <= r.bottom + 3; }); if (tr) return visLinje({ id: tr.dataset.id }, tr.getBoundingClientRect());
    // Et trykk på spansk leser det høyt. Ytterst på siden blar fingeren likevel, for i språkbøkene er det spansk nesten overalt
    const r = S.bokb.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, es = e.target.closest("[lang=es]"); if (es && !e.target.closest("button,a,label,summary") && (!S.finger || x > .2 && x < .8) && window.STEMME && STEMME.har("es")) { stoppTale(); speechSynthesis.cancel(); return stemme(new SpeechSynthesisUtterance(es.textContent), "es", null); }
    if (!S.finger || e.target.closest(".utf,.simb,[lang=en]") || zoomet()) return; if (x > .8) bla(1); else if (x < .2) bla(-1);
  }
  const visStr = () => { $("output", S.str_).textContent = Math.round(STR[S.str] * 100) + " %"; const [a, , b] = S.str_.children; a.disabled = !S.str; b.disabled = S.str === STR.length - 1; };
  let vv = 0; document.addEventListener("selectionchange", () => { if (!S || S.tusj) return; clearTimeout(vv); vv = setTimeout(() => { if (!S || S.ark.open || S.nede && !S.finger) return; const v = utvalg(); if (v) { const r = getSelection().getRangeAt(0).getBoundingClientRect(); visLinje(v, r); } else if (velger && !velger.id) lukkSmaa(); }, S.finger ? 350 : 60); });
  addEventListener("pointerdown", e => { if (S && e.pointerType === "mouse") S.nede = true; }, true); addEventListener("pointerup", () => { if (!S) return; S.nede = false; if (!S.finger && !S.tusj) setTimeout(() => { const v = S && !S.ark.open && S.linje.hidden && utvalg(); if (v) visLinje(v, getSelection().getRangeAt(0).getBoundingClientRect()); }, 10); }, true);
  addEventListener("keydown", e => {
    if (!S || S.ark.open || S.skuff.open || e.altKey) return; if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") { e.preventDefault(); visSkuff("sok"); return; } if (e.ctrlKey || e.metaKey) return; const a = document.activeElement, felt = a && a.matches("input,select,textarea"), kn = a && a.matches("button,a");
    if (e.key === "Escape") { if (S.tusj) settTusj(false); if (S.notat) settNotat(false); if (S.penn) settPenn(false); lukkSmaa(); fjernValg(); return; } if (felt) return; const v = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key] || (e.key === " " && !kn ? e.shiftKey ? -1 : 1 : 0); if (v && !e.shiftKey || v && e.key === " ") { e.preventDefault(); bla(v); } else if (e.key === "Home") { e.preventDefault(); vis(S.naa, 0); } else if (e.key === "End") { e.preventDefault(); vis(S.naa, S.naa.antall - 1); }
  });
  // Noe nytt fra en annen fane eller en annen enhet
  // Stedet kom fra en annen enhet: gå dit, men lagre det ikke på nytt. Sidene er ulike på de to, så da ville de dyttet hverandre bakover i boka
  function folg(s) { const i = leddAv(s.k); if (i < 0) return; stoppTale(); stansBlad(); S.naa = hentKap(i); S.her = { k: s.k, a: s.a }; S.side = sideFor(S.naa, s.k, s.a); S.side -= S.side % S.m.per; plasser(S.naa, S.side); framme(false); }
  const nytt = k => { if (!S) return; if (k === MERKER.nokkel(S.B.id)) tegnAlle(); else if (k === MERKER.LAGER && !S.rort) { const s = MERKER.steder()[S.B.id]; if (s && (s.k !== S.her.k || s.a !== S.her.a)) folg(s); } };
  addEventListener("storage", e => { if (e.key === MERKER.nokkel(S && S.B.id)) nytt(e.key); }); document.addEventListener("konto-hentet", e => (e.detail || []).forEach(nytt)); for (const h of ["pointerdown", "keydown"]) addEventListener(h, () => { if (S) S.rort = true; }, true);
  addEventListener("pagehide", stoppTale); if (document.fonts) document.fonts.addEventListener("loadingdone", () => { if (S && S.klarNaa) { clearTimeout(S.fv); S.fv = setTimeout(() => S && !S.blad && leggOm(), 60); } });

  // adr er «3», «3B», «fasit» …, eller «videre»: der man var. forste: siden er nettopp lastet, så stedet man var, går foran begynnelsen på samme kapittel
  function aapne(B, b, adr, forste, forside) {
    if (S && S.B.id === B.id) { gaaTil({ k: adr === "videre" ? S.her.k : adr, a: adr === "videre" ? S.her.a : 0 }); return true; } lukk();
    S = { B, b, forside, kap: [], farge: "gul", str: lestStr(), ledd: null, side: 0 }; S.ledd = leddene(b); const husket = MERKER.steder()[B.id]; if (adr !== "videre" && leddAv(adr) < 0) { S = null; return false; } document.documentElement.classList.add("leses-bok"); skall(); settRamme(); nyeTall();
    const s = husket && leddAv(husket.k) >= 0 && (adr === "videre" || forste && (adr === husket.k.replace(/\.s$/, "") || adr === kapAv(husket.k))) ? husket : { k: adr === "videre" ? "innhold" : adr, a: 0 }, kap = S.naa = hentKap(leddAv(s.k)); S.her = { k: delMed(kap, s.k) ? s.k : kap.deler[0].k, a: s.a || 0 };
    const vis1 = () => { S.side = sideFor(S.naa, S.her.k, S.her.a); S.side -= S.side % S.m.per; plasser(S.naa, S.side); framme(!husket || s !== husket); }; vis1();
    // Skriftene kan komme litt etter. Da telles sidene på nytt, og boka vises først når de sitter
    const den = S, klar = () => { if (S !== den || den.klarNaa) return; den.klarNaa = true; maal(S.naa); vis1(); S.rot.classList.add("klar"); }; if (document.fonts && document.fonts.status !== "loaded") { document.fonts.ready.then(klar); setTimeout(klar, 1500); } else klar(); return true;
  }
  function lukk() { if (!S) return; stoppTale(); stansBlad(); S.obs.disconnect(); clearTimeout(S.vent); clearTimeout(S.teller); clearTimeout(S.lt); S.rot.remove(); S = null; document.documentElement.classList.remove("leses-bok"); }
  // Til testene: hva som er åpent, og kopien av en side
  return { aapne, lukk, bla, get S() { return S; }, kopi: (...a) => kopi(...a), hentKap: i => hentKap(i), plasser: (...a) => plasser(...a), vis: (...a) => vis(...a), gaaTil: (...a) => gaaTil(...a), forstePaa: (...a) => forstePaa(...a), sideFor: (...a) => sideFor(...a), lagBlad: (...a) => lagBlad(...a), utvalg: () => utvalg(), delnavn: k => delnavn(k), leddene };
})();
