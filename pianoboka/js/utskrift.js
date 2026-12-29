/* ============================================================
   Pianoboka: skriv ut notearket på A4 (eieren 29. desember 2026)

     UTSKRIFT.vis(el, app, { sanger: [id …], tilbake: "#sang/…", forside: html (et eget ark først), navn: "filnavnet", fast: true (måten å spille på kan ikke byttes) })
   Siden viser arkene slik de blir på papiret, med valgene over. Det er det samme innholdet som skrives ut: @media print i
   pianobok.css skjuler resten. Alt på papiret måles i bredden av arket (cqw), så det ser likt ut på skjermen og på papiret.

   Valgene ligger i innst med «ut» foran, så de ikke endrer notearket på skjermen.
   ============================================================ */
const UTSKRIFT = (() => {
  const STR = { liten: ["Liten", 1040], vanlig: ["Vanlig", 820], stor: ["Stor", 610] };   // enheter på bredden av arket: notelinjene blir 7, 9 og 12 mm høye
  const HOYDE = 273 / 186;                                                                // A4 med 12 mm marg

  function vis(el, app, { sanger, tilbake, forside = "", navn, fast = false }) {
    const esc = app.esc, valgt = (k, std) => (typeof app.S.innst[k] === "boolean" ? app.S.innst[k] : std), l = sanger.map(id => SANGER[id]).filter(Boolean), en = l.length === 1 && !fast ? l[0] : null;
    const har = f => l.some(f), str = () => (STR[app.S.innst.utStr] ? app.S.innst.utStr : "vanlig");
    const BRY = [["utNavn", "Notenavn (C, D, E …) under notene", app.S.innst.arkNavn === true, true], ["utFinger", "Fingertall", true, true], ["utOrd", "Teksten til sangen", true, har(s => s.ord || s.vers)], ["utAkk", "Akkorder over notene", true, har(s => s.akk)], ["utFarger", "Farger i notene", false, true]].filter(b => b[3] && l.length);
    const standalone = navigator.standalone === true, maater = en ? app.utgaver(en) : [];
    el.innerHTML = `<div class="ikkeskriv uts"><a class="pill" href="${tilbake}"><b aria-hidden="true">←</b> Tilbake</a><h1 class="sidet">Skriv ut</h1>
      <section class="kort sfilter">${maater.length > 1 ? `<div class="fr"><span id="u-m">Hvordan</span><div class="seg" role="group" aria-labelledby="u-m">${maater.map(([id, t]) => `<button type="button" data-m="${id}" aria-pressed="${id === en.id}">${esc(t)}</button>`).join("")}</div></div>` : ""}
        ${!l.length ? "" : `<div class="fr"><span id="u-s">Størrelse</span><div class="seg" role="group" aria-labelledby="u-s">${Object.entries(STR).map(([k, [t]]) => `<button type="button" data-s="${k}" aria-pressed="${k === str()}">${t}</button>`).join("")}</div></div>`}
        <div class="ubry">${BRY.map(([k, t, std]) => `<label class="tog"><input type="checkbox" data-u="${k}"${valgt(k, std) ? " checked" : ""}> ${t}</label>`).join("")}</div>
        <div class="urad"><button type="button" class="big teal" id="uSkriv">${OVELSE.IKON.skriv}<span>Skriv ut</span></button><p class="small" id="uSider" role="status"></p></div>
        <p class="small">I vinduet som kommer opp, kan du også lagre arket som PDF.${standalone ? " Skjer det ikke noe når du trykker? Åpne skuff.no/pianoboka i Safari og skriv ut derfra." : ""}</p></section></div>
      <div class="papirer" id="uArk"></div>`;
    const ark = el.querySelector("#uArk"), felt = B => {
      const bi = Object.fromEntries(BRY.map(([k, , std]) => [k, valgt(k, std)]));
      return (s, i) => `<article class="papir" data-i="${i}"><div class="pinn"><header class="phode"><h2>${esc(s.t)}</h2><p class="pm">${s.tempo ? `<b>♩</b> = ${Math.round(s.tempo)} · ` : ""}${esc(app.maate(s))}</p><p class="po">${esc(s.o)}</p></header>${ARK.papir(MUSIKK.tolk(s), { navn: bi.utNavn, finger: bi.utFinger, ord: bi.utOrd !== undefined ? bi.utOrd : true, akk: bi.utAkk !== undefined ? bi.utAkk : true, farger: bi.utFarger, vers: s.vers }, B)}</div></article>`;
    };
    // Hvor mange A4-ark det blir, og hvor fullt det siste er. Ingenting deles midt i en linje.
    function sider(p) {
      const inn = p.querySelector(".pinn"), W = inn.clientWidth, H = W * HOYDE, t0 = inn.getBoundingClientRect().top; let n = 1, start = 0, bunn = 0;
      inn.querySelectorAll(".phode,.plinje,.pvers p").forEach(x => { const r = x.getBoundingClientRect(), a = r.top - t0, b = r.bottom - t0; if (b - start > H && a > start) { n++; start = a; } bunn = Math.max(bunn, b - start); if (a === start) bunn = b - start; });
      return { n, fullt: bunn / H };
    }
    function tegn() {
      const B0 = STR[str()][1]; ark.innerHTML = forside + l.map(felt(B0)).join("");
      // Er det bare litt som havner på et nytt ark, gjøres notene litt mindre, så det går på ett ark mindre
      let sum = forside ? 1 : 0; ark.querySelectorAll(".papir[data-i]").forEach(p => {
        let k = sider(p); if (k.n > 1 && k.fullt < .34) for (const f of [1.05, 1.1, 1.16, 1.22]) { const d = document.createElement("div"); d.innerHTML = felt(B0 * f)(l[+p.dataset.i], +p.dataset.i); const ny = d.firstChild, gml = p.innerHTML; p.innerHTML = ny.innerHTML; const k2 = sider(p); if (k2.n < k.n) { k = k2; break; } p.innerHTML = gml; }
        sum += k.n;
      });
      el.querySelector("#uSider").textContent = `Blir ${sum} ark på A4.`;
    }
    el.querySelector(".sfilter").addEventListener("click", e => {
      const b = e.target.closest(".seg button"); if (!b) return; if (b.dataset.m) { location.replace("#skriv/" + b.dataset.m); return; }
      app.endre(d => { d.innst.utStr = b.dataset.s; }); b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); tegn();
    });
    el.querySelector(".sfilter").addEventListener("change", e => { const k = e.target.dataset.u; if (!k) return; app.endre(d => { d.innst[k] = e.target.checked; }); tegn(); });
    el.querySelector("#uSkriv").onclick = () => print();
    tegn(); document.title = navn || (en ? `${en.t} – ${app.maate(en)}` : "Noter");
  }
  return { vis };
})();
