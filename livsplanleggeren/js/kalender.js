/* ============================================================
   Livsplan: hvem er hjemme hvilke dager

   Leser Livsplan sine data i nettleseren (localStorage, nøkkel
   livsplan_v1) og svarer på om man er borte, og om man har barnet,
   en gitt dato. Brukes av Livsplan selv og av Matplan, som hopper over
   middag på bortedager og velger enklere middager når barnet er der.

   Navnet på barnet lagres bare i nettleseren og databasen, aldri her.
   ============================================================ */
const LIVSPLAN = (() => {
  const NOKKEL = "livsplan_v1";

  // Matplan spør for mange dager hver gang siden tegnes, så det tolkede huskes til teksten endres.
  let sistRa = null, sistSt = null;
  function les() {
    try {
      const ra = localStorage.getItem(NOKKEL);
      if (ra !== sistRa) {
        const st = JSON.parse(ra);
        sistRa = ra;
        sistSt = st && typeof st === "object" && st.innst ? st : null;
      }
      return sistSt;
    } catch (e) { return null; }
  }
  function iso(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function fraIso(s) { return new Date(s + "T00:00:00"); }
  function dagerMellom(a, b) { return Math.round((b - a) / 864e5); }

  // Den faste ordningen: annenhver uke fra en dato (eventuelt bare noen av dagene, som annenhver helg),
  // eller faste ukedager hver uke.
  function etterRegel(st, d) {
    const r = st.innst.barnRegel || {};
    if (r.type === "annenhver" && /^\d{4}-\d\d-\d\d$/.test(r.start || "")) {
      const uke = Math.floor(dagerMellom(fraIso(r.start), d) / 7);
      if (((uke % 2) + 2) % 2 !== 0) return false;
      const dager = Array.isArray(r.ukedager) ? r.ukedager : [];
      return !dager.some(Boolean) || !!dager[(d.getDay() + 6) % 7];
    }
    if (r.type === "ukedager" && Array.isArray(r.ukedager)) return !!r.ukedager[(d.getDay() + 6) % 7];
    return false;
  }

  // { barn, borte, besok, navn } for en dato. På dager med besøk er man hjemme, men planen legger ingen oppgaver der.
  // En markering i kalenderen går foran den faste ordningen.
  function status(d, st) {
    st = st || les();
    if (!st) return { barn: false, borte: false, besok: false, navn: "" };
    const o = (st.dager || {})[iso(d)] || {};
    return {
      barn: typeof o.barn === "boolean" ? o.barn : etterRegel(st, d),
      borte: !!o.borte,
      besok: !!o.besok,
      navn: (st.innst.barn || "").trim() || "barnet"
    };
  }

  return { NOKKEL, les, status, iso, fraIso, etterRegel, dagerMellom };
})();
