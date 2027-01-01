// Bildebøker: hver side er en vanlig tegning med en tekst under. Boka kan leses med blaing, leses høyt og lagres som PDF.
const BOK = (() => {
  let B = null, side = 0, tid = 0;
  const el = () => $("s-bok");
  const bilder = new Map(); // side-id -> { u: adresse til bildet, e: når siden sist ble endret }
  async function bildeAv(id) {
    const m = await LAGER.hentMeta(id), har = bilder.get(id); if (!m || !m.lag || !m.steg) return null;
    if (har && har.e === m.endret) return har.u;
    // Ligger siden bare på kontoen, og nettet er borte, vises miniatyren
    let c; try { c = await LAGER.bilde(m, 1100); } catch (e) { return m.mini ? SIDER.mini(m) : null; } if (!c) return null;
    const u = URL.createObjectURL(await EKSPORT.blobAv(c, "image/jpeg", .9)); c.width = 0; if (har) URL.revokeObjectURL(har.u); bilder.set(id, { u, e: m.endret }); return u;
  }
  const lagre = () => { clearTimeout(tid); tid = 0; B.endret = Date.now(); return LAGER.lagreMeta(B); };
  const snart = () => { clearTimeout(tid); tid = setTimeout(lagre, 500); };
  const skriver = () => !!tid || !!document.querySelector("dialog[open]") || el().contains(document.activeElement) && /INPUT|TEXTAREA/.test(document.activeElement.tagName); // da skal ikke boka byttes ut (synk.js)

  // ---------- Bokhylla ----------
  async function hylle() {
    B = null; const alle = (await LAGER.alle()).filter(m => m.slag === "bok");
    el().innerHTML = SIDER.topp("Bildebøker", "bok") + `<p class="lead">Lag din egen bok. Tegn en side, skriv en setning, og bla videre.</p>
      <div class="hylle"><button type="button" class="bokrygg ny" id="b-ny">${IKONER.svg("pluss")}<b>Ny bok</b></button>${alle.map((b, i) => `<a class="bokrygg" href="#bok/${esc(b.id)}" style="--c:${["#ff8a7a", "#6ec6ff", "#ffd23f", "#a8e6a1", "#c9b6ff"][i % 5]}"><span class="b-bilde" data-b="${esc(b.id)}"></span><b>${esc(b.navn || "Boka mi")}</b><small>${b.sider.length} ${b.sider.length === 1 ? "side" : "sider"}</small></a>`).join("")}</div>`;
    for (const b of alle) { const s = b.sider[0] && await LAGER.hentMeta(b.sider[0].id), p = el().querySelector(`[data-b="${b.id}"]`); if (p && s && s.mini) p.style.backgroundImage = `url(${SIDER.mini(s)})`; }
    $("b-ny").onclick = async () => { const n = await spoerNavn("Hva heter boka?", "", "Tittel", "Lag boka"); if (n == null) return; const b = { id: LAGER.nyId(), slag: "bok", navn: n || "Boka mi", av: "", laget: Date.now(), endret: Date.now(), sider: [nySide()] }; b.sider[0].tekst = ""; await LAGER.lagreMeta(b); location.hash = "#bok/" + b.id; };
  }
  const nySide = () => ({ id: LAGER.nyId(), tekst: "" });

  // ---------- Lage boka ----------
  async function rediger(id, n) {
    const m = await LAGER.hentMeta(id); if (!m || m.slag !== "bok" || !LAGER.min(m)) { location.hash = "#bok"; return; }
    if (!B || B.id !== id) side = 0; B = m; if (n != null) side = n; side = klem(side, 0, B.sider.length - 1);
    el().innerHTML = SIDER.topp("", "bok", "#bok", "Bøkene") + `<div class="bok-topp"><input class="felt tittel" id="b-navn" maxlength="50" value="${esc(B.navn)}" aria-label="Tittelen på boka" autocomplete="off"><button type="button" class="knapp gronn" id="b-les">${IKONER.svg("bok")}<span>Les boka</span></button><button type="button" class="knapp alt" id="b-pdf">${IKONER.svg("last")}<span>Lagre som PDF</span></button></div>
      <div class="bokflate"><button type="button" class="rund pil" id="b-bak" aria-label="Forrige side">${IKONER.svg("venstre")}</button><div class="bokside" id="b-side"></div><button type="button" class="rund pil" id="b-fram" aria-label="Neste side">${IKONER.svg("hoyre")}</button></div><div class="b-stripe" id="b-stripe"></div>`;
    $("b-navn").oninput = e => { B.navn = e.target.value; snart(); };
    $("b-les").onclick = () => lese(0); $("b-pdf").onclick = pdf;
    $("b-bak").onclick = () => bla(-1); $("b-fram").onclick = () => bla(1);
    await visSide(); stripe();
  }
  function sideHtml(s, i) {
    return `<div class="b-ark"><button type="button" class="b-bilde" id="b-tegn" aria-label="Tegn på side ${i + 1}"><span class="b-tom">${IKONER.svg("blyant")}<b>Trykk her for å tegne</b></span></button>
      <div class="b-skriv"><textarea id="b-tekst" class="felt stor" rows="2" maxlength="240" placeholder="Skriv en setning her" aria-label="Teksten på side ${i + 1}" autocapitalize="sentences">${esc(s.tekst)}</textarea><button type="button" class="rund" id="b-hor" aria-label="Les teksten høyt">${IKONER.svg("les")}</button></div></div>`;
  }
  async function visSide() {
    const s = B.sider[side], h = $("b-side"); h.innerHTML = sideHtml(s, side);
    $("b-bak").disabled = side === 0; const siste = side === B.sider.length - 1; $("b-fram").innerHTML = IKONER.svg(siste ? "pluss" : "hoyre"); $("b-fram").setAttribute("aria-label", siste ? "Ny side" : "Neste side");
    $("b-tekst").oninput = e => { s.tekst = e.target.value; snart(); };
    $("b-hor").onclick = () => s.tekst.trim() ? TALE.si(s.tekst) : brod("Skriv noe først", "navn");
    $("b-tegn").onclick = () => tegnSide(s);
    const u = await bildeAv(s.id); if (u && $("b-tegn") && B.sider[side] === s) { $("b-tegn").innerHTML = `<img src="${u}" alt="Tegningen på side ${side + 1}"><span class="b-endre">${IKONER.svg("blyant")}</span>`; }
  }
  async function tegnSide(s) {
    await lagre(); const finnes = await LAGER.hentMeta(s.id);
    if (!finnes) await TEGN.ny({ slag: "side", meta: { id: s.id, bok: B.id, navn: "Side " + (B.sider.indexOf(s) + 1), oppdrag: s.tekst || "" } });
    location.hash = "#tegn/" + s.id;
  }
  // «Boka» og «Ferdig» i tegningen kommer hit
  async function tilbake(meta) { const b = meta.bok; await TEGN.lukk(); await bildeAv(meta.id); const m = await LAGER.hentMeta(b); if (m) { side = Math.max(0, m.sider.findIndex(s => s.id === meta.id)); B = m; } location.hash = "#bok/" + b; }
  async function bla(v) {
    if (side + v < 0) return;
    if (side + v >= B.sider.length) { if (B.sider.length >= 40) { brod("Boka er full. Lag en ny!", "bok"); return; } B.sider.push(nySide()); await lagre(); }
    const gammel = $("b-side").firstChild.cloneNode(true); side += v; await visSide(); vend($("b-side"), gammel, v); LYD.bla(); stripe();
  }
  // Den gamle siden blar seg bort (eller den nye blar seg inn)
  function vend(holder, gammel, v) {
    if (rolig()) return;
    gammel.querySelectorAll("[id]").forEach(x => x.removeAttribute("id")); gammel.classList.add("blar", v > 0 ? "ut" : "inn"); gammel.setAttribute("aria-hidden", "true");
    if (v < 0) { const ny = holder.firstChild.cloneNode(true); ny.querySelectorAll("[id]").forEach(x => x.removeAttribute("id")); ny.classList.add("blar", "inn"); holder.append(ny); setTimeout(() => ny.remove(), 620); return; }
    holder.append(gammel); setTimeout(() => gammel.remove(), 620);
  }
  async function stripe() {
    const h = $("b-stripe"); if (!h) return;
    h.innerHTML = B.sider.map((s, i) => `<button type="button" class="b-mini" data-s="${i}" aria-pressed="${i === side}" aria-label="Side ${i + 1}"><span></span><b>${i + 1}</b></button>`).join("") + `<div class="b-kn"><button type="button" class="rund liten" data-g="bak" aria-label="Flytt siden bakover i boka" ${side ? "" : "disabled"}>${IKONER.svg("venstre")}</button><button type="button" class="rund liten" data-g="fram" aria-label="Flytt siden framover i boka" ${side < B.sider.length - 1 ? "" : "disabled"}>${IKONER.svg("hoyre")}</button><button type="button" class="rund liten" data-g="slett" aria-label="Slett siden" ${B.sider.length > 1 ? "" : "disabled"}>${IKONER.svg("slett")}</button></div>`;
    h.onclick = async e => {
      const b = e.target.closest("[data-s]"), g = e.target.closest("[data-g]");
      if (b) { side = +b.dataset.s; LYD.bla(); await visSide(); stripe(); }
      if (!g) return;
      if (g.dataset.g === "slett") { if (!await sporsmaal("Slette siden?", "Tegningen og teksten på siden blir borte.", "Slett", "Nei", true)) return; const [s] = B.sider.splice(side, 1); await LAGER.slett(s.id); side = Math.min(side, B.sider.length - 1); }
      else { const v = g.dataset.g === "bak" ? -1 : 1, [s] = B.sider.splice(side, 1); side += v; B.sider.splice(side, 0, s); }
      await lagre(); await visSide(); stripe();
    };
    const na = h.querySelector("[aria-pressed=true]"); if (na) h.scrollLeft = na.offsetLeft - h.clientWidth / 2;
    for (let i = 0; i < B.sider.length; i++) { const m = await LAGER.hentMeta(B.sider[i].id), p = h.querySelector(`[data-s="${i}"] span`); if (p && m && m.mini) p.style.backgroundImage = `url(${SIDER.mini(m)})`; }
  }

  // ---------- Lese boka ----------
  async function lese(start) {
    await lagre(); const b = B; for (const s of b.sider) { const m = await LAGER.hentMeta(s.id); if (m && m.bare) { brod("Henter boka …", "last"); break; } }
    const ark = [{ forside: true }, ...b.sider, { slutt: true }], adr = [null];
    for (const s of b.sider) adr.push(await bildeAv(s.id)); adr[0] = adr[1]; adr.push(null);
    let i = start, les1 = false, opptatt = false;
    const d = document.createElement("dialog"); d.className = "lesebok"; document.body.append(d);
    const venstre = n => { const a = ark[n]; if (a.forside) return `<div class="lb-bilde perm">${adr[0] ? `<img src="${adr[0]}" alt="">` : IKONER.svg("bok")}</div>`; if (a.slutt) return `<div class="lb-bilde perm slutt">${STEMPLER.svg("stjerne", "#ffd23f")}</div>`; return `<div class="lb-bilde">${adr[n] ? `<img src="${adr[n]}" alt="">` : `<span class="b-tom">${IKONER.svg("bilde")}</span>`}</div>`; };
    const hoyre = n => { const a = ark[n]; if (a.forside) return `<div class="lb-tekst perm"><h2>${esc(b.navn || "Boka mi")}</h2><p>En bildebok</p></div>`; if (a.slutt) return `<div class="lb-tekst perm"><h2>Slutt</h2><p>Snipp, snapp, snute.</p></div>`; return `<div class="lb-tekst"><p>${esc(a.tekst || "")}</p><small>${n}</small></div>`; };
    d.innerHTML = `<div class="lb-topp"><button type="button" class="knapp alt" data-v="lukk">${IKONER.svg("lukk")}<span>Lukk</span></button><button type="button" class="knapp" data-v="les" aria-pressed="false">${IKONER.svg("les")}<span>Les for meg</span></button></div><div class="lb"><div class="lb-side v"></div><div class="lb-side h"></div></div><div class="lb-bunn"><button type="button" class="rund pil" data-v="bak" aria-label="Forrige side">${IKONER.svg("venstre")}</button><button type="button" class="rund pil" data-v="fram" aria-label="Neste side">${IKONER.svg("hoyre")}</button></div>`;
    const V = d.querySelector(".v"), H = d.querySelector(".h"), bok = d.querySelector(".lb");
    const sett = () => { V.innerHTML = venstre(i); H.innerHTML = hoyre(i); d.querySelector("[data-v=bak]").disabled = i === 0; d.querySelector("[data-v=fram]").disabled = i === ark.length - 1; };
    async function gaa(v) {
      if (opptatt || i + v < 0 || i + v >= ark.length) return; opptatt = true; const fra = i; i += v; LYD.bla();
      if (!rolig()) {
        const blad = document.createElement("div"), smal = bok.clientWidth < bok.clientHeight * 1.05; blad.className = "blad" + (smal ? " smal" : "");
        // Liggende bok: høyresiden er baksiden av neste bilde. Stående: hele siden blar bort.
        if (smal) { blad.innerHTML = `<div class="f"><div class="lb-side">${venstre(v > 0 ? fra : i)}</div><div class="lb-side">${hoyre(v > 0 ? fra : i)}</div></div>`; if (v > 0) sett(); }
        else { blad.innerHTML = `<div class="f"><div class="lb-side">${hoyre(v > 0 ? fra : i)}</div></div><div class="b"><div class="lb-side">${venstre(v > 0 ? i : fra)}</div></div>`; if (v > 0) H.innerHTML = hoyre(i); else V.innerHTML = venstre(i); }
        bok.append(blad); blad.classList.add(v > 0 ? "fram" : "bak"); await vent(720); sett(); blad.remove();
      } else sett();
      opptatt = false; if (les1) hoyt();
    }
    function hoyt() { const a = ark[i], t = a.forside ? b.navn : a.slutt ? "Slutt. Snipp, snapp, snute." : a.tekst, n = i; TALE.si(t || " ", async () => { await vent(700); if (!les1 || !d.isConnected || n !== i) return; if (i < ark.length - 1) gaa(1); else { les1 = false; d.querySelector("[data-v=les]").setAttribute("aria-pressed", false); } }); }
    d.addEventListener("click", e => { const k = e.target.closest("[data-v]"); if (!k) return; const v = k.dataset.v; if (v === "lukk") d.close(); if (v === "bak") gaa(-1); if (v === "fram") gaa(1); if (v === "les") { les1 = !les1; k.setAttribute("aria-pressed", les1); les1 ? hoyt() : TALE.stopp(); } });
    d.addEventListener("keydown", e => { if (e.key === "ArrowRight") gaa(1); if (e.key === "ArrowLeft") gaa(-1); });
    let x0 = null; bok.addEventListener("pointerdown", e => { x0 = e.clientX; }); bok.addEventListener("pointerup", e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) gaa(dx < 0 ? 1 : -1); });
    d.addEventListener("close", () => { les1 = false; TALE.stopp(); d.remove(); });
    sett(); d.showModal();
  }

  // ---------- PDF ----------
  // Hver side tegnes ferdig på et lerret (bilde og tekst) og legges inn som JPEG, så boka ser lik ut overalt
  function brytTekst(cx, t, b) { const ut = []; for (const avs of t.split("\n")) { let l = ""; for (const o of avs.split(/\s+/)) { const p = l ? l + " " + o : o; if (cx.measureText(p).width > b && l) { ut.push(l); l = o; } else l = p; } ut.push(l); } return ut; }
  async function sideLerret(b, n) { // n = 0: forsiden
    const c = PENSLER.lerret(1754, 1240), cx = c.getContext("2d"), s = n ? b.sider[n - 1] : b.sider[0], skrift = "'Baloo 2', sans-serif";
    cx.fillStyle = n ? "#fffdf7" : "#ffe27a"; cx.fillRect(0, 0, 1754, 1240);
    const m = await LAGER.hentMeta(s.id), bilde = m && m.steg ? await LAGER.bilde(m, 1600) : null;
    cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillStyle = "#1d1a2f";
    let y0 = 70, hoyde = 900;
    if (!n) { let st = 110; do { cx.font = `800 ${st}px ${skrift}`; st -= 6; } while (cx.measureText(b.navn).width > 1560 && st > 40); cx.fillText(b.navn || "Boka mi", 877, 130); y0 = 230; }
    if (bilde) { const k = Math.min(1500 / bilde.width, hoyde / bilde.height), B0 = bilde.width * k, H0 = bilde.height * k, x = (1754 - B0) / 2; cx.lineWidth = 8; cx.strokeStyle = "#1d1a2f"; cx.lineJoin = "round"; cx.strokeRect(x, y0, B0, H0); cx.drawImage(bilde, x, y0, B0, H0); bilde.width = 0; }
    if (n && s.tekst.trim()) { let st = 64, l; do { cx.font = `700 ${st}px ${skrift}`; l = brytTekst(cx, s.tekst.trim(), 1520); st -= 4; } while (l.length * st * 1.2 > 200 && st > 24); const midt = bilde ? 1095 : 620; l.forEach((t, i) => cx.fillText(t, 877, midt + (i - (l.length - 1) / 2) * (st + 4) * 1.18)); }
    if (n) { cx.font = `700 26px ${skrift}`; cx.fillStyle = "#8a849c"; cx.fillText(String(n), 877, 1210); }
    return c;
  }
  async function lagPdf(b, fr) {
    try { await document.fonts.load("800 60px 'Baloo 2'"); await document.fonts.load("700 60px 'Baloo 2'"); } catch (e) {}
    const sider = [];
    for (let i = 0; i <= b.sider.length; i++) { const c = await sideLerret(b, i), j = await EKSPORT.blobAv(c, "image/jpeg", .9); sider.push({ jpg: new Uint8Array(await j.arrayBuffer()), b: c.width, h: c.height }); c.width = 0; fr && fr((i + 1) / (b.sider.length + 1)); }
    return EKSPORT.pdf(sider, b.navn || "Boka mi");
  }
  async function pdf() { await lagre(); const b = B; EKSPORT.delDialog("Lagre boka", b.navn || "Boka mi", fr => lagPdf(b, fr), { tekst: "Boka blir en PDF som kan skrives ut eller sendes. Hver side får sitt eget ark." }); }

  return { hylle, rediger, tilbake, lagPdf, lese, get B() { return B; }, get skriver() { return skriver(); } };
})();
