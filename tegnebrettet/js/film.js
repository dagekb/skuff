// Tegnefilm: hvert bilde i filmen er et lag i motoren, så angring og lagring virker som ellers.
const FILM = (() => {
  let timer = 0;
  const F = { skall: true };
  const el = () => $("filmstripe");
  function vis() {
    const m = TEGN.m; if (!m || !m.film) { el().hidden = true; return; }
    el().hidden = false;
    el().innerHTML = `<div class="fs-kn"><button type="button" class="tk gronn" data-k="spill">${IKONER.svg("spill")}<span>Spill</span></button><button type="button" class="tk" data-k="skall" aria-pressed="${F.skall}">${IKONER.svg("lag")}<span>Forrige</span></button></div>
      <div class="fs-bilder">${m.lag.map((l, i) => `<button type="button" class="fs-b" data-i="${i}" aria-pressed="${i === m.aktiv}" aria-label="Bilde ${i + 1}"><canvas width="116" height="87"></canvas><b>${i + 1}</b></button>`).join("")}<button type="button" class="fs-b fs-ny" data-k="ny" ${m.lag.length >= 24 ? "disabled" : ""}>${IKONER.svg("pluss")}<span>Nytt</span></button></div>
      <div class="fs-kn"><button type="button" class="tk" data-k="kopi" ${m.lag.length >= 24 ? "disabled" : ""}>${IKONER.svg("kopi")}<span>Kopier</span></button><button type="button" class="tk" data-k="slett" ${m.lag.length < 2 ? "disabled" : ""}>${IKONER.svg("slett")}<span>Slett</span></button></div>`;
    el().querySelectorAll("[data-i]").forEach(b => mini(+b.dataset.i));
    const na = el().querySelector("[aria-pressed=true][data-i]"), B = el().querySelector(".fs-bilder"); if (na) B.scrollLeft = na.offsetLeft - B.clientWidth / 2 + na.offsetWidth / 2;
  }
  function mini(i) { const c = el().querySelector(`[data-i="${i}"] canvas`), m = TEGN.m; if (!c) return; const s = m.bilde(116, { bare: i }); c.width = s.width; c.height = s.height; c.getContext("2d").drawImage(s, 0, 0); s.width = 0; }
  const miniatyr = () => { const m = TEGN.m; if (m && m.film) { clearTimeout(timer); timer = setTimeout(() => TEGN.m === m && mini(m.aktiv), 60); } };
  function velg(i) { const m = TEGN.m; m.aktiv = i; TEGN.visLag(); LYD.trykk(); vis(); TEGN.planlegg(); }
  function hendelser() {
    el().addEventListener("click", async e => {
      const m = TEGN.m, b = e.target.closest("[data-i]"), k = e.target.closest("[data-k]"); if (!m || TEGN.tegner) return;
      if (b) velg(+b.dataset.i);
      if (!k) return;
      if (k.dataset.k === "spill") spill();
      if (k.dataset.k === "skall") { F.skall = !F.skall; TEGN.visLag(); vis(); brod(F.skall ? "Du ser forrige bilde svakt" : "Forrige bilde er skjult", "lag"); }
      if (k.dataset.k === "ny") { m.leggTilLag("Bilde"); LYD.plopp(); }
      if (k.dataset.k === "kopi") { const fra = m.na; if (m.leggTilLag("Bilde")) { m.strek.setTransform(1, 0, 0, 1, 0, 0); m.strek.drawImage(fra.c, 0, 0); m.fliser.fill(1); m.fest({ t: "kopi" }); LYD.plopp(); brod("Nå kan du endre litt på kopien", "kopi"); } }
      if (k.dataset.k === "slett") { if (await sporsmaal("Slette bildet?", "Du kan angre etterpå.", "Slett", "Nei", true)) { m.fjernLag(m.aktiv); LYD.bla(); } }
    });
  }
  function spill() {
    const T = TEGN.T, m = T.motor;
    if (m.lag.length < 2) { brod("Lag ett bilde til først", "film"); LYD.nei(); return; }
    const bilder = m.lag.map((_, i) => m.bilde(900, { bare: i })), b = bilder[0].width, h = bilder[0].height;
    let fart = T.meta.fart || 6, i = 0, sist = 0, gaar = true, rf = 0;
    const d = dialog("Filmen din", `<canvas class="avsp" width="${b}" height="${h}"></canvas><div class="rad spillrad"><button type="button" class="rund" id="f-spill" aria-label="Spill eller stopp">${IKONER.svg("pause")}</button><label class="gl"><span>Fart<output id="f-ut">${fart} bilder i sekundet</output></span><input type="range" min="1" max="14" value="${fart}" id="f-fart"></label></div>
      <div class="rad"><button type="button" class="knapp" id="f-gif">${IKONER.svg("last")}<span>Lagre som GIF</span></button>${EKSPORT.videoSlag() ? `<button type="button" class="knapp alt" id="f-video">${IKONER.svg("film")}<span>Lagre som video</span></button>` : ""}</div>`, { kl: "bred", lukket: () => { cancelAnimationFrame(rf); bilder.forEach(c => { c.width = 0; }); } });
    const c = d.querySelector("canvas"), cx = c.getContext("2d"), vis1 = () => cx.drawImage(bilder[i], 0, 0);
    (function gaa(naa) { rf = requestAnimationFrame(gaa); if (gaar && naa - sist >= 1000 / fart) { sist = naa; i = (i + 1) % bilder.length; vis1(); } })(0);
    vis1();
    d.querySelector("#f-fart").oninput = e => { fart = +e.target.value; T.meta.fart = fart; $("f-ut").textContent = fart + (fart === 1 ? " bilde" : " bilder") + " i sekundet"; };
    d.querySelector("#f-spill").onclick = e => { gaar = !gaar; e.currentTarget.innerHTML = IKONER.svg(gaar ? "pause" : "spill"); };
    const navn = T.meta.navn || "Tegnefilm";
    d.querySelector("#f-gif").onclick = () => { const smaa = m.lag.map((_, n) => m.bilde(600, { bare: n })), f = fart; d.lukk(); EKSPORT.delDialog("Lagre filmen", navn, fr => EKSPORT.gif(smaa, 1000 / f, fr).finally(() => smaa.forEach(x => { x.width = 0; })), { tekst: "En GIF spiller av seg selv, også i meldinger." }); };
    const v = d.querySelector("#f-video");
    if (v) v.onclick = async () => {
      v.disabled = true; v.querySelector("span").textContent = "Tar opp …"; i = bilder.length - 1; gaar = true; sist = 0;
      const tid = Math.max(3000, bilder.length / fart * 1000 * Math.max(1, Math.ceil(3 / (bilder.length / fart))));
      const blob = await EKSPORT.video(c, () => vent(tid)); if (!d.isConnected) return; d.lukk(); EKSPORT.delDialog("Lagre filmen", navn, async () => blob, { tekst: erIOS() ? "Trykk på knappen, og velg «Arkiver video»." : "Filen lagres på enheten din." });
    };
    d.antall = bilder.length;
  }
  const lukk = () => { el().hidden = true; el().innerHTML = ""; };
  return Object.assign(F, { vis, miniatyr, hendelser, spill, lukk });
})();
