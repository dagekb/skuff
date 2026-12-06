/* ============================================================
   Pengeplanleggeren for de andre sidene

   Andre sider på skuff.no kan laste denne filen for å bruke tall fra
   Pengeplanleggeren: forbruk per måned og kategori, budsjettet, og om
   forrige måned er lagt inn. Bare oppsummeringen leses, ikke de
   enkelte transaksjonene.

   Tallene ligger i nettleseren (penger_v1, feltet «sammendrag», som
   Pengeplanleggeren oppdaterer hver gang den lagrer). Er de ikke på
   denne enheten, kan hent() hente dem fra databasen når man er logget inn.
   Har man slått av delingen i Pengeplanleggeren, gir alt null.

   Brukes av Matplan (matbudsjett) og Livsplan (påminnelse).
   ============================================================ */
const PENGER = (() => {
  const API = /(^|\.)skuff\.no$/.test(location.hostname)
    ? "https://onskeliste.skuff.no/lager.php?app=penger&gjor=hent"
    : "http://" + location.hostname + ":8099/lager.php?app=penger&gjor=hent";
  let fraDb = null, hentet = null;

  function les() {
    let st = null;
    try { st = JSON.parse(localStorage.getItem("penger_v1")); } catch (e) {}
    if (!st || !st.sammendrag) st = fraDb;
    if (!st || st.del === false || !st.sammendrag) return null;
    return st;
  }
  function mndNokkel(n) {
    const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + n);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }

  // { ut, inn, sparing, kat: { id: kroner } } for en måned ("2026-11"), eller null.
  function mnd(m) { const st = les(); return st && st.sammendrag.mnder[m] || null; }
  function mnder() { const st = les(); return st ? Object.keys(st.sammendrag.mnder).sort() : []; }
  function navn(kat) { const st = les(); return st && st.sammendrag.navn[kat] || kat; }
  function budsjett(kat) { const st = les(); return st && st.budsjett && st.budsjett[kat] || 0; }
  // Snittet for en kategori de siste (inntil) tre månedene som er lagt inn.
  function snitt(kat) {
    const m = mnder().slice(-3);
    return m.length ? m.reduce((s, x) => s + (mnd(x).kat[kat] || 0), 0) / m.length : 0;
  }
  // Hva man kan bruke på mat i uken: budsjettet hvis det er satt, ellers det man pleier å bruke.
  function matUke() {
    const b = budsjett("dagligvarer");
    if (b) return { kr: b * 12 / 52, kilde: "budsjett" };
    const s = snitt("dagligvarer");
    return s ? { kr: s * 12 / 52, kilde: "forbruk" } : null;
  }
  // Er Pengeplanleggeren i bruk, men forrige måned ikke lagt inn?
  function manglerForrige() {
    const st = les(), m = st && st.sammendrag.bankMnder || mnder();   // bare bankfiler, ikke det som er lagt inn for hånd
    return m.length > 0 && !m.includes(mndNokkel(-1));
  }
  function forrigeNavn() {
    return ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"][+mndNokkel(-1).slice(5) - 1];
  }

  // Hvor mange transaksjoner (samlet per sted) Pengeplanleggeren lurer på hva er.
  function usikre() { const st = les(); return st && st.sammendrag.usikre || 0; }

  // Henter fra databasen hvis tallene ikke finnes på denne enheten. Gir true hvis det kom noe nytt.
  function hent() {
    if (hentet) return hentet;
    let lokal = null;
    try { lokal = JSON.parse(localStorage.getItem("penger_v1")); } catch (e) {}
    if (lokal && lokal.sammendrag) return (hentet = Promise.resolve(false));
    hentet = fetch(API, { credentials: "include", cache: "no-store" })
      .then(r => r.json())
      .then(d => {
        if (!d || !d.innlogget || !d.data || !d.data.sammendrag) return false;
        fraDb = { del: d.data.del, budsjett: d.data.budsjett, sammendrag: d.data.sammendrag };
        return !!les();
      })
      .catch(() => false);
    return hentet;
  }

  return { les, mnd, mnder, navn, budsjett, snitt, matUke, manglerForrige, forrigeNavn, usikre, hent };
})();
