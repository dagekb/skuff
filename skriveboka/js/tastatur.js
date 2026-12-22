// Stort, enkelt skjermtastatur med Æ Ø Å: alfabetisk eller som på en vanlig PC. Vanlig tastatur virker samtidig.
const TASTER = { abc: ["abcdefghij", "klmnopqrst", "uvwxyzæøå"], qwerty: ["qwertyuiopå", "asdfghjkløæ", "zxcvbnm"], tall: ["12345", "67890"] };
let _tast = null; // tastaturet som er aktivt, for det fysiske tastaturet
function tastatur(el, { tegn, slett, ferdig, tall = false, setning = false, store = false }) {
  let stor = store;
  const k = document.createElement("div"); k.className = "tastatur" + (tall ? " tall" : ""); el.appendChild(k);
  function tegnOpp() {
    const rader = TASTER[tall ? "tall" : S.innst.tast] || TASTER.abc;
    k.innerHTML = rader.map((r, i) => `<div class="tr">${setning && i === rader.length - 1 ? `<button type="button" class="tast vid" data-stor aria-pressed="${stor}" aria-label="Stor bokstav">⇧</button>` : ""}${[...r].map(c => { const v = stor && !tall ? c.toUpperCase() : c; return `<button type="button" class="tast" data-t="${v}">${v}</button>`; }).join("")}${i === rader.length - 1 ? `<button type="button" class="tast vid" data-slett aria-label="Slett">⌫</button>` : ""}</div>`).join("") +
      (setning ? `<div class="tr"><button type="button" class="tast" data-t=",">,</button><button type="button" class="tast" data-t="?">?</button><button type="button" class="tast rom" data-t=" ">mellomrom</button><button type="button" class="tast" data-t="!">!</button><button type="button" class="tast" data-t=".">.</button></div>` : "");
  }
  // pointerdown er raskere enn click, og flere fingre kan trykke etter hverandre
  k.addEventListener("pointerdown", e => {
    const b = e.target.closest("button"); if (!b) return; e.preventDefault();
    if ("stor" in b.dataset) { stor = !stor; tegnOpp(); return; }
    if ("slett" in b.dataset) return slett();
    trykk(b.dataset.t);
  });
  // Skjermlesere og «bytt kontroll» sender bare click.
  k.addEventListener("click", e => { const b = e.target.closest("button"); if (b && e.detail === 0) { if ("slett" in b.dataset) slett(); else if (b.dataset.t) trykk(b.dataset.t); } });
  function trykk(c) { LYD.plopp(); tegn(c); if (setning && stor && c !== " " && !store) { stor = false; tegnOpp(); } }
  tegnOpp();
  const denne = _tast = { tegn, slett, ferdig, tall, store };
  return { el: k, slutt() { k.remove(); if (_tast === denne) _tast = null; } };
}
// Vanlig tastatur (PC, eller tastatur koblet til iPaden).
document.addEventListener("keydown", e => {
  if (!_tast || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || document.querySelector("dialog[open]")) return;
  if (e.key === "Backspace") { e.preventDefault(); _tast.slett(); }
  else if (e.key === "Enter" && _tast.ferdig && e.target.tagName !== "BUTTON") _tast.ferdig();
  else if (e.key.length === 1 && (_tast.tall ? /[0-9]/ : /[a-zæøå .,!?]/i).test(e.key)) { if (e.key === " ") e.preventDefault(); _tast.tegn(_tast.store ? e.key.toUpperCase() : e.key); }
});
