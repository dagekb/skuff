/* ============================================================
   Starter Barnas side: toppen, beskjeder, ny dag og nye data fra de andre enhetene.
   ============================================================ */
SKATT.vis($("saldo"));
$("les").innerHTML = strek("hoyt", 28);
$("til-voksne").innerHTML = strek("valg", 24);
// Menyen har de samme tegningene som kortene, og klokka har sin egen.
const KLOKKEIKON = '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M16 56L12 61M48 56L52 61" fill="none"/><circle cx="14" cy="14" r="8" fill="#ff4f3b"/><circle cx="50" cy="14" r="8" fill="#ff4f3b"/><circle cx="32" cy="36" r="24" fill="#ffd23f"/><circle cx="32" cy="36" r="17.500" fill="#fff"/><path d="M32 36V24M32 36L40 41" fill="none" stroke-width="3.500"/></g></svg>';
document.querySelectorAll("#nav a").forEach(a => a.insertAdjacentHTML("afterbegin", a.dataset.ikon === "tid" ? KLOKKEIKON : IKON.svg(a.dataset.ikon)));
$("les").onclick = () => { ac(); si(LESE[fane] ? LESE[fane](under) : "", true); };

// Er barnet midt i noe (tidtaker, dialog, drar et kort) eller en voksen skriver, venter ny tegning.
const laast = () => document.documentElement.classList.contains("pinmur"); // bak innloggingen: ikke spør om noe, og ikke snakk
const opptatt = () => laast() || !!lag || $("boks").open || !!drar || !!romGrep || !!document.querySelector(".flyr") || (document.activeElement && $("vis").contains(document.activeElement) && /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName));
let maaTegnes = false;
function tegnNaarDetPasser() { if (opptatt()) { maaTegnes = true; return; } maaTegnes = false; nyTegn(); }

// Beskjeder fra en voksen vises én gang per beskjed, også når barnet bruker flere enheter.
function sjekkBeskjeder() {
  if (opptatt() || fane === "voksne" || !navnet()) return false;
  const d = data(), b = levende(d.beskjeder).filter(x => !d.sett[x.id]).sort((a, c) => (+a.t || 0) - (+c.t || 0))[0];
  if (!b) return false;
  endre(x => { x.sett[b.id] = 1; });
  const t = String(b.tekst || ""), n = klem(Math.round(+b.antall || 0), 0, 1000), mt = n === 1 ? "mynt" : "mynter";
  const v = { gi: [`Du fikk ${n} ${mt}!`, t, "gave", "hurra"], ta: [`${n} ${mt} er brukt.`, t, "handle", "tenker"], ja: ["Ja!", `Det er en avtale: ${t}`, "stjerne", "hurra"], nei: ["Ikke denne gangen", `${t}. Du har fått myntene dine tilbake.`, "klem", "glad"] }[b.type];
  if (!v) return true;
  if (v[3] === "hurra") { PLING.hurra(); konfetti(); } else PLING.plopp();
  si(v[0] + " " + v[1]);
  boks(`<div class="feir"><div class="feir-f">${FIGUR.svg(minFigur(), { uttrykk: v[3], storrelse: 170 })}</div><h2>${v[0]}</h2>${v[1] ? `<p>${esc(v[1])}</p>` : ""}<button type="button" class="knapp" data-svar="ok">Ok</button></div>`, null, "smal");
  return true;
}

// Ny dag: kortene nullstilles av seg selv, fordi fremgangen ligger på datoen. Siden må bare tegnes på nytt.
let sistDag = iso(new Date()), sistDel = klokkeDel();
function sjekkTid() {
  const dag = iso(new Date()), del = klokkeDel();
  if (dag !== sistDag) { sistDag = dag; sistDel = del; dagDel = ""; forrigeStein = null; dagValgt = ""; STED.nullstill(); STED.kopier(); tegnNaarDetPasser(); }
  else if (del !== sistDel) { sistDel = del; if (fane === "hjem" || fane === "dag") { dagDel = ""; tegnNaarDetPasser(); } }
  else if (maaTegnes) tegnNaarDetPasser();
  if (!sjekkBeskjeder()) sjekkMedaljer();
}
setInterval(sjekkTid, 2000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") sjekkTid(); });

addEventListener("storage", e => { if (e.key === NOKKEL || e.key === SKATT.NOKKEL || e.key === LIVSPLAN.NOKKEL) { STED.nullstill(); STED.kopier(); tegnNaarDetPasser(); } });
window.SYNK_NYTT = noekler => { if (noekler.includes(NOKKEL) || noekler.includes(SKATT.NOKKEL)) { STED.nullstill(); if ($("boks").open && $("navneskjema") && navnet()) lukkBoks(); tegnNaarDetPasser(); } };

// Profilen: dyret øverst bytter profil. Har den som er her, en profil, trenger vi ikke å spørre hva de heter.
const kontoNaa = () => { if (window.KONTO) return KONTO.hvem(); try { return JSON.parse(localStorage.getItem("skuff-konto")) || {}; } catch (e) { return {}; } };
let sistFaar = "";
function visHvem() {
  const k = kontoNaa(), b = $("hvem"), fam = k.id && (k.profil || (k.kontoer || []).some(x => x.familie)), s = STEDER.map(x => +faar(x.href)).join("");
  b.hidden = !fam || !window.KONTO; if (fam && window.KONTO) { b.textContent = KONTO.FIGURER[k.figur] || (k.navn || "?").trim()[0].toUpperCase(); b.setAttribute("aria-label", `Bytt profil. Nå: ${k.navn}`); }
  if (s !== sistFaar) { if (sistFaar) tegnNaarDetPasser(); sistFaar = s; }
}
// Navnet settes først når vi vet hva som alt er lagret på profilen
function navnFraProfil() { const k = kontoNaa(); if (!k.profil || !k.navn || navnet() || !window.SYNK || !/^(ok|feil)$/.test(SYNK.status())) return; SKATT.settProfil({ navn: k.navn.slice(0, 20) }); if ($("boks").open && $("navneskjema")) lukkBoks(); tegnNaarDetPasser(); }
$("hvem").onclick = () => KONTO.velger();
document.addEventListener("konto", visHvem); document.addEventListener("synk-status", navnFraProfil); visHvem();

STED.kopier();
lesAdresse();
tegn();
if (!laast() && !navnet() && !kontoNaa().profil && fane !== "voksne") setTimeout(() => { if (!navnet() && !kontoNaa().profil && !$("boks").open && fane !== "voksne") spoerNavn(); }, 500);
