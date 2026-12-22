/* Småting alle delene av Fløyteboka bruker: ikoner, trygg tekst og omregning mellom notert og klingende tone. */
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const KLANG = {
  // Noten C4 klinger som C5 på sopranfløyta. Bare disse to regner om (se grep.js).
  klingende: n => LYD.midi(n) + 12,
  notert: m => GREP.nk(LYD.navn(m - 12)),
  spill: (n, valg = {}) => LYD.spill(LYD.midi(n) + 12, { klang: "floyte", styrke: .6, lengde: .7, ...valg }),
  rekke: (l, tid = .5) => l.forEach((n, i) => LYD.spill(LYD.midi(n) + 12, { klang: "floyte", naar: i * tid, lengde: tid * .92, styrke: .6 })),
  bra: () => ["G4", "B4", "D5", "G5"].forEach((n, i) => LYD.spill(LYD.midi(n) + 12, { klang: "piano", naar: i * .1, lengde: .3, styrke: .4 })),
  feil: () => LYD.spill(50, { klang: "piano", lengde: .2, styrke: .35 }),
  fanfare: () => [["G4", 0], ["G4", .14], ["G4", .28], ["C5", .42], ["E5", .42], ["G5", .84]].forEach(([n, t]) => LYD.spill(LYD.midi(n) + 12, { klang: "floyte", naar: t, lengde: t > .4 ? .6 : .12, styrke: .5 }))
};
const komma = (n, d = 1) => n.toFixed(d).replace(".", ",");
const bland = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const trekk = l => l[Math.floor(Math.random() * l.length)];
const rolig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const IK = (d, f = "none") => `<svg viewBox="0 0 24 24" width="24" height="24" fill="${f}" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IKON = {
  spill: IK('<path d="M7 4.5v15l12-7.500z"/>', "currentColor"), stopp: IK('<rect x="6" y="6" width="12" height="12" rx="2"/>', "currentColor"), hoyt: IK('<path d="M4 9.500v5h4l5 4v-13l-5 4zM16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>'),
  mik: IK('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/>'), finger: IK('<path d="M9 12V5a1.700 1.700 0 0 1 3.400 0v6l5 1.200a2 2 0 0 1 1.500 2.200L18 20H10l-4-5.500a1.600 1.600 0 0 1 2.500-2z"/>'), note: IK('<path d="M9 18V6l10-2.500V15"/><circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="16.500" cy="15" r="2.500" fill="currentColor"/>'),
  hjem: IK('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'), tilbake: IK('<path d="M15 5l-7 7 7 7"/>'), frem: IK('<path d="M9 5l7 7-7 7"/>'), hake: IK('<path d="M5 12.500l5 5L20 6.500"/>'), laas: IK('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  mer: IK('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'), igjen: IK('<path d="M5 12a7 7 0 1 0 2.300-5.200M5 4v4h4"/>'), pluss: IK('<path d="M12 5v14M5 12h14"/>'), minus: IK('<path d="M5 12h14"/>')
};
const GLAD = (type, s = 62) => `<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="${["#ffd9a0", "#ffd23f", "#7fe0a0"][type]}" stroke="#1d1a2f" stroke-width="3"/><circle cx="22" cy="27" r="4" fill="#1d1a2f"/><circle cx="42" cy="27" r="4" fill="#1d1a2f"/><path d="${["M21 43q11-3 22 0", "M20 39q12 10 24 0", "M18 37q14 20 28 0z"][type]}" fill="${type === 2 ? "#b3454d" : "none"}" stroke="#1d1a2f" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
