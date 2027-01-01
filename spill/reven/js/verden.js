// Verdenene i «Hjelp reven hjem». Banene ligger i baner.js, som lages av lag/baner.js.
// kort: hvilke kort som er lov (MOTOR.KORT), direkte: reven går med en gang man trykker, igjen: programmet tas om igjen til reven er hjemme
const VERDEN = [
  { id: "tur", navn: "Gå tur", ny: "Trykk på en pil, så går reven dit.", kort: "vanlig", direkte: true },
  { id: "skog", navn: "I skogen", ny: "Legg pilene etter hverandre. Trykk på start, så går reven.", kort: "vanlig" },
  { id: "bekk", navn: "Over bekken", ny: "Reven må gå over broa.", kort: "vanlig" },
  { id: "baer", navn: "Plukk bær", ny: "Ta med alle bærene før du går hjem.", kort: "vanlig" },
  { id: "hopp", navn: "Hopp!", ny: "Trykk på hopp og så på en pil. Da hopper reven over stokken.", kort: "hopp" },
  { id: "tall", navn: "Tell skrittene", ny: "Velg to eller tre, og trykk på en pil. Da går reven så mange skritt.", kort: "tall" },
  { id: "igjen", navn: "Om igjen", ny: "Reven gjør det samme om igjen og om igjen, helt til han er hjemme.", kort: "vanlig", igjen: true },
  { id: "natt", navn: "I mørket", ny: "Nå styrer du som reven. Fram er dit han ser. Han kan også svinge.", kort: "sving" }
];
if (typeof module !== "undefined") module.exports = VERDEN;
