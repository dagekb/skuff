// Reglene i «Hjelp reven hjem». Virker både på siden og i Node (testen og bane-lageren).
//
// En bane: { id, kart: ["R..T", "..SH"], n: antall kort det er plass til, ser: hvor reven ser først (o/h/n/v) }
//   Tegnene: . gress   T tre/busk   S stein   V vann   B bro   b bær (må plukkes)   L stokk (kan hoppes over)   R reven   H hjemme
// Et program er en liste med kort:
//   "o" "h" "n" "v"   ett skritt opp, høyre, ned, venstre        "h^"  hopp over en stokk mot høyre (to ruter)        "h3"  tre skritt mot høyre
//   "f" "l" "r"       fram, sving mot venstre og sving mot høyre (i verdenen der man styrer slik reven ser det)
// I verdenen «Om igjen» tas hele programmet om igjen til reven er hjemme.
const MOTOR = (() => {
  const RET = { o: [0, -1], h: [1, 0], n: [0, 1], v: [-1, 0] }, REKKE = "ohnv";
  function les(b) {
    const r = { w: b.kart[0].length, h: b.kart.length, rute: b.kart.map(l => [...l]), baer: [], ser: b.ser || "h", n: b.n };
    r.rute.forEach((l, y) => l.forEach((t, x) => { if (t === "R") { r.sx = x; r.sy = y; } if (t === "H") { r.hx = x; r.hy = y; } if (t === "b") r.baer.push(x + "," + y); }));
    return r;
  }
  const inne = (r, x, y) => x >= 0 && y >= 0 && x < r.w && y < r.h;
  const fri = (r, x, y) => inne(r, x, y) && !"TSVL".includes(r.rute[y][x]);
  const start = r => ({ x: r.sx, y: r.sy, ser: r.ser, mask: 0 });
  const hjemme = (r, s) => s.x === r.hx && s.y === r.hy && s.mask === (1 << r.baer.length) - 1;
  // Gjør ett kort. Gir { skritt: [...], s: ny stilling } eller { skritt, feil } når noe står i veien.
  function kort(r, s0, k) {
    let s = { ...s0 }; const skritt = [], g = { f: s.ser }[k[0]] || (RET[k[0]] ? k[0] : null);
    if (k === "l" || k === "r") { s.ser = REKKE[(REKKE.indexOf(s.ser) + (k === "r" ? 1 : 3)) % 4]; skritt.push({ t: "snu", ...s, vei: k }); return { skritt, s }; }
    const hopp = k[1] === "^", ganger = /\d/.test(k[1] || "") ? +k[1] : 1, [dx, dy] = RET[g]; s.ser = g;
    for (let i = 0; i < ganger; i++) {
      const x = s.x + dx * (hopp ? 2 : 1), y = s.y + dy * (hopp ? 2 : 1), mx = s.x + dx, my = s.y + dy;
      // Et hopp går bare over en stokk eller gress, ikke over trær, steiner og vann
      // og huset åpner ikke før alle bærene er plukket
      const hinder = hopp && inne(r, mx, my) && "TSVH".includes(r.rute[my][mx]) ? [mx, my] : !inne(r, x, y) ? [s.x + dx, s.y + dy] : !fri(r, x, y) || r.rute[y][x] === "H" && s.mask !== (1 << r.baer.length) - 1 ? [x, y] : null;
      if (hinder) { const [hx, hy] = hinder; skritt.push({ t: "feil", ...s, hx, hy, hva: inne(r, hx, hy) ? r.rute[hy][hx] : "kant" }); return { skritt, feil: true, s }; }
      s = { ...s, x, y }; const b = r.baer.indexOf(x + "," + y); let plukk = false; if (b >= 0 && !(s.mask >> b & 1)) { s.mask |= 1 << b; plukk = true; }
      skritt.push({ t: hopp ? "hopp" : "gaa", ...s, plukk }); if (hjemme(r, s)) return { skritt, s, hjem: true };
    }
    return { skritt, s };
  }
  // Kjører et helt program. Svaret: { skritt (med .kort = nummeret på kortet), slutt: "hjem" | "feil" | "stopp", brukt: kort brukt }
  function kjor(r, prog, igjen = false) {
    let s = start(r); const ut = []; if (!prog.length) return { skritt: ut, slutt: "stopp", s, brukt: 0 };
    for (let i = 0; i < (igjen ? 80 : prog.length); i++) {
      const k = i % prog.length, q = kort(r, s, prog[k]); q.skritt.forEach(x => ut.push({ ...x, kort: k, runde: Math.floor(i / prog.length) })); s = q.s;
      if (q.feil) return { skritt: ut, slutt: "feil", s, brukt: k + 1 }; if (q.hjem) return { skritt: ut, slutt: "hjem", s, brukt: igjen ? prog.length : k + 1 };
    }
    return { skritt: ut, slutt: "stopp", s, brukt: prog.length };
  }
  // Korteste vei hjem fra en stilling: listen med kort, eller null. alle = kortene som er lov.
  function vei(r, alle, fra = start(r)) {
    const nk = s => s.x + "," + s.y + "," + s.ser + "," + s.mask, sett = new Map([[nk(fra), null]]), ko = [fra];
    for (let i = 0; i < ko.length; i++) {
      const s = ko[i];
      for (const k of alle) {
        const q = kort(r, s, k); if (q.feil) continue;
        if (q.hjem) { const ut = [k]; let p = sett.get(nk(s)); while (p) { ut.unshift(p[1]); p = sett.get(nk(p[0])); } return ut; }
        if (!sett.has(nk(q.s))) { sett.set(nk(q.s), [s, k]); ko.push(q.s); }
      }
    }
    return null;
  }
  // I «Om igjen» prøves alle programmene, de korteste først. pre = kortene som alt ligger der.
  function veiIgjen(r, alle, maks, pre = []) {
    for (let n = Math.max(1, pre.length); n <= maks; n++) {
      const p = pre.slice(), prov = () => { if (p.length === n) return kjor(r, p, true).slutt === "hjem" ? p.slice() : null; for (const k of alle) { p.push(k); const q = prov(); p.pop(); if (q) return q; } return null; };
      const q = prov(); if (q) return q;
    }
    return null;
  }
  const A = ["h", "n", "o", "v"];
  const KORT = { vanlig: A, hopp: [...A, ...A.map(k => k + "^")], tall: [...A, ...A.map(k => k + "2"), ...A.map(k => k + "3")], sving: ["f", "l", "r"] };
  const losning = (v, b) => { const r = les(b); return v.igjen ? veiIgjen(r, KORT[v.kort], b.n) : vei(r, KORT[v.kort]); };
  // Hjelpen: { bytt: nummer } = dette kortet må bort, { neste: kort } = legg dette nå, { start: true } = alt er klart
  function hjelp(v, b, prog) {
    const r = les(b), alle = KORT[v.kort];
    if (kjor(r, prog, v.igjen).slutt === "hjem") return { start: true };
    for (let k = prog.length; k >= 0; k--) {
      const pre = prog.slice(0, k); let rest = null;
      if (v.igjen) { const q = veiIgjen(r, alle, b.n, pre); rest = q && q.slice(k); }
      else { const q = kjor(r, pre); if (q.slutt === "feil") continue; if (q.slutt === "hjem") return { bytt: k }; rest = vei(r, alle, q.s); if (rest && k + rest.length > b.n) rest = null; }
      if (rest) return k < prog.length ? { bytt: k, neste: rest[0] } : { neste: rest[0] };
    }
    return { bytt: 0 };
  }
  return { RET, REKKE, les, fri, inne, start, hjemme, kort, kjor, vei, veiIgjen, KORT, losning, hjelp };
})();
if (typeof module !== "undefined") module.exports = MOTOR;
