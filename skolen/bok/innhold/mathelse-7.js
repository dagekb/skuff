/* Mat og helse 7: «Førti pluss én». 7A fra Brattberg skole er på Skarvøra leirskole en uke i mars. Kokken har brukket håndleddet, så fem elever tar over kjøkkenet og lager mat til førti. Og til én til, som ingen vet hvem er.
   Skarvøra, skolen, menneskene, prisene og regnskapet er funnet på (boka sier det selv i kapittel 1). Maten, reglene og tallene om kropp, mat og miljø er virkelige.

   FOLKENE: Ylva (planlegger, sover dårlig), Emre (regner, spiser halal), Kaia (cøliaki), Biret (samisk, tante Ristin har rein), Sander (liker tre ting). Kokk Torgeir (høyre arm i gips, begynte i august), lærer Øyvind, vaktmester Trygve.
     40 = 35 elever + 3 voksne fra skolen + kokken + vaktmesteren. Av de 40: 2 cøliaki, 1 melkeallergi, 1 nøtteallergi, 1 fiskeallergi, 4 halal, 3 vegetarianere, 28 uten spesielle behov.
   LØSNINGEN (kommer i 6C og 6D, og skal ikke røpes i ordliste, bakside, forside, kapittelnavn, figurer eller fasit før det): Tallerkenen spises av Tove Bakken, som kjører brøytebilen. Hun kommer ca. kl. 04.40 når det har snødd eller blåst snø
     over veien, og hun er allergisk mot melk. GOŚĆ er polsk og betyr gjest. Halina, som var kokk på Skarvøra i over tretti år, satte fram en ekstra tallerken på julaften (vanlig i Polen). En natt i januar 1994 satt brøytebilen fast utenfor. Arnulf kjørte, og datteren
     Tove (8 år) satt på. De fikk varme pierogi, og siden har tallerkenen stått der. Tove kjører selv nå. Halina sluttet i fjor sommer og rakk bare å si «Alltid én til» til Torgeir, som ikke turte å spørre hvorfor. Laget løser ordet med kortet fra mormoren til Nikodem i 7A (6C).
   NETTENE: man→tirs snø 12 cm, tom og vasket, ingen spor på gårdsplassen (den er nybrøytet) · tirs→ons snø 6 cm, tom, men yoghurtsausen og desserten med krem står igjen · ons→tors stjerneklart, urørt · tors→fre snø 15 cm, tom, svar på lappen.
     Torgeirs perm, de 14 nettene før: snø 8 (alle tomme), ikke snø 6 (5 urørt, 1 tom: klart, men sterk vind og fokksnø). PERM under.
   SPOR: 1 ingen spor i snøen, GOŚĆ 94 under tallerkenen · 2 melkematen står igjen · 3 Ylva ser gult lys gå rundt i taket og hører noe skrape · urørt den klare natta · 4 merket er malt for hånd · 5 permen: snø = tom · 6 ordet og svaret.
   UKA: mandag suppe kl. 18 · tirsdag torsk · onsdag skitur og kyllinglår · torsdag butikken og restemiddag · fredag festmåltid kl. 13, bussen går kl. 15.
   BUDSJETTET: 40 · 5 · 75 kr = 15 000 kr. Brukt før torsdag 11 400 (lager 8 000, fisk 1 300, kylling 700, reinkjøtt 1 400). Igjen 3 600. Handlet torsdag for 3 100, så 500 kr er til overs (de blir liggende i en konvolutt i 6D). Se BUD under. Porselenspennen i 6D er fra formingsrommet, ikke kjøpt.
   Kapittel 1 står her, resten i mathelse-7b.js … mathelse-7g.js. Tegnesakene deles gjennom BOKER["mathelse-7"].v. */
{
const S = "#1b2440", NATT = "#1f3157", SNO = "#eef4fb", IS = "#cfe0f1", VARM = "#ffcb66", ROD = "#c8483a", GRONN = "#3f8a57", BLA = "#2f6aa8", ORA = "#ef9b3c", TRE = "#b9895a", LYS = "#fbf4e6", GRA = "#8c97a8", SERIF = "Kildeserif,Georgia,serif";
const P = (d, f = "none", w = 2.4, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.4, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.4, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 4, w = 2.4, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${Array.isArray(s) ? s.join(" ") : s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 20, f = S, a = "middle", v = 700, k = "", serif = false } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.2)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${SERIF}"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.4, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 3) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
// Et ferdig bilde fra tegn/ inne i en annen tegning
const inn = (svg, x, y, b, h) => svg.replace(/^[\s\S]*?<svg[^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`).replace(/<\/svg>[\s\S]*$/, "</svg>");
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
let nr = 0; const id = () => "mh7" + (++nr).toString(36);
const flate = (x, y, b, h, l, r = 0) => { const i = id(); return `<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${l.map((c, k) => `<stop offset="${rd(k / (l.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="url(#${i})"/>`; };
const klipp = (form, inni) => { const i = id(); return `<clipPath id="${i}">${form}</clipPath><g clip-path="url(#${i})">${inni}</g>`; };
const HAND = { serif: true, v: 400, f: "#2c3f73", k: 'font-style="italic"' };
const kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`;
const kr = n => String(n).replace(/(\d)(?=(\d{3})+$)/g, "$1\u00a0") + "\u00a0kr";

/* ---------- Tallene ---------- */
const BUD = { per: 75, folk: 40, dager: 5, ut: [["Lageret: tørrvarer, melk, brød, grønnsaker", 8000], ["Torsk fra fiskemottaket", 1300], ["Kyllinglår", 700], ["Reinkjøtt til fredag", 1400]] };
// Torgeirs perm: netter i uke 9 og 10. s = snø, k = klart eller skyet uten snø, v = klart med sterk vind. tom = tallerkenen er tom om morgenen
const PERM = [["ma", "s", 8], ["ti", "k", 0], ["on", "s", 15], ["to", "s", 4], ["fr", "k", 0], ["lø", "k", 0], ["sø", "s", 10], ["ma", "s", 7], ["ti", "k", 0], ["on", "v", 0], ["to", "s", 5], ["fr", "s", 20], ["lø", "k", 0], ["sø", "s", 9]].map(([d, v, cm], i) => ({ d, v, cm, uke: i < 7 ? 9 : 10, tom: v !== "k" }));

/* ---------- Folkene ---------- hode med origo midt i ansiktet, og byste */
const FOLK = {
  ylva: { hud: "#f4d3b8", haar: "#a5532c", fris: "flette", gen: "#2f7d7a" }, emre: { hud: "#dda97c", haar: "#231a18", fris: "topp", gen: "#c8483a" }, kaia: { hud: "#7a4a30", haar: "#1c1412", fris: "krus", gen: "#e6a832" },
  biret: { hud: "#eec39c", haar: "#3b271d", fris: "lang", gen: "#2f58a8" }, sander: { hud: "#f8dcc6", haar: "#e4c272", fris: "lugg", gen: "#6d7f4a", briller: 1 },
  torgeir: { hud: "#eebf9b", haar: "#6b4a34", fris: "kokk", gen: "#f5f5f2", skjegg: "#6b4a34" }, oyvind: { hud: "#c98f63", haar: "#2b2522", fris: "topp", gen: "#4a5a86", skjegg: "#2b2522" }, trygve: { hud: "#f0c5a4", haar: "#b8bdc7", fris: "lue", gen: "#7a5a3c" },
  tove: { hud: "#f0c8a8", haar: "#c9a15a", fris: "lue2", gen: "#f0a02c" }
};
const hode = (n, blid = 1) => {
  const p = FOLK[n], h = p.haar, w = 2.2;
  const bak = { flette: P("M-19 -4C-30 8 -26 24 -33 40L-23 44C-17 28 -14 16 -10 8Z", h, w) + strek("M-34 36L-23 40", "#ffd166", 4), krus: [[-20, -4, 10], [20, -4, 10], [-22, 10, 9], [22, 10, 9], [-14, -20, 11], [14, -20, 11], [0, -26, 12]].map(q => C(...q, h, 0)).join(""), lang: P("M-22 -6C-28 14 -28 30 -26 40H26C28 30 28 14 22 -6Z", h, w), lue2: P("M-20 0C-27 14 -25 26 -28 36L-14 34C-14 22 -13 12 -10 4ZM20 0C27 14 25 26 28 36L14 34C14 22 13 12 10 4Z", h, w) }[p.fris] || "";
  const foran = { flette: P("M-21 0C-26 -26 -12 -33 1 -33C16 -33 26 -24 21 0C18 -10 10 -17 -4 -20C-9 -12 -16 -8 -21 0Z", h, w), topp: P("M-21 -2C-25 -20 -20 -30 -8 -33C2 -40 22 -34 22 -18C24 -12 22 -6 21 -2C18 -10 16 -14 10 -16C2 -12 -12 -14 -16 -14C-18 -10 -20 -6 -21 -2Z", h, w), krus: P("M-20 -6C-20 -26 20 -26 20 -6C12 -16 -12 -16 -20 -6Z", h, 0), lang: P("M-22 4C-26 -26 -10 -33 0 -33C10 -33 26 -26 22 4C20 -8 12 -18 0 -22C-12 -18 -20 -8 -22 4Z", h, w),
    lugg: P("M-22 -1C-27 -26 -12 -34 2 -34C18 -34 27 -22 22 -1L17 -10L10 -7L3 -11L-5 -7L-12 -11Z", h, w), kokk: P("M-21 -4C-23 -12 -21 -17 -18 -20H18C21 -17 23 -12 21 -4C18 -10 14 -13 8 -14H-8C-14 -13 -18 -10 -21 -4Z", h, w) + P("M-19 -18C-34 -26 -26 -46 -12 -42C-6 -54 12 -52 13 -42C28 -45 32 -26 19 -18Z", "#fff", w) + P("M-20 -24H20V-14H-20Z", "#eef1f5", w),
    lue: P("M-23 -8C-26 -38 26 -38 23 -8Z", "#8d2f2a", w) + P("M-24 -15H24V-5H-24Z", "#b9443a", w) + C(0, -34, 5, "#f3e7d4", w), lue2: P("M-23 -8C-26 -38 26 -38 23 -8Z", "#24406e", w) + P("M-24 -15H24V-5H-24Z", "#3c66a8", w) }[p.fris];
  return bak + E(0, 0, 20.5, 23.5, p.hud, w) + E(-20.5, 2, 3.6, 5, p.hud, 1.8) + E(20.5, 2, 3.6, 5, p.hud, 1.8) + (p.skjegg ? P("M-19.5 3C-19 31 19 31 19.5 3C12 9 7 8 0 8C-7 8 -12 9 -19.5 3Z", p.skjegg, 1.8) : "") + foran
    + C(-7.5, 0, 2.5, S, 0) + C(7.5, 0, 2.5, S, 0) + strek("M-1 2L-2.5 6.5H1.5", S, 1.6) + (blid ? P("M-7 12q7 7 14 0Z", "#fff", 1.8) : strek("M-6 14q6 -3 12 0", S, 2)) + (p.briller ? C(-7.5, 0, 6.6, "none", 1.8) + C(7.5, 0, 6.6, "none", 1.8) + strek("M-1 -1H1M-14 -1L-20 -2M14 -1L20 -2", S, 1.6) : "");
};
const byste = (n, x, y, s = 1, blid = 1) => G(x, y, s, P("M-44 66C-42 38 -24 28 0 28C24 28 42 38 44 66Z", FOLK[n].gen, 2.4) + (n === "torgeir" ? P("M-30 66C-14 46 12 44 30 52L34 66Z", "#fdfdfb", 2.4) + strek("M-14 53L-10 66M2 48L4 66M18 48L18 66", "#c9d1da", 2) + strek("M-22 34L30 54", "#5b7fb0", 5) : "") + P("M-9 20V30C-4 35 4 35 9 30V20Z", FOLK[n].hud, 2) + hode(n, blid));
const gjeng = () => { const l = [["ylva", "Ylva", "planlegger"], ["emre", "Emre", "regner"], ["kaia", "Kaia", "leser etiketter"], ["biret", "Biret", "kjenner fjorden"], ["sander", "Sander", "liker tre ting"], ["torgeir", "Torgeir", "kokk, i gips"], ["oyvind", "Øyvind", "lærer"], ["trygve", "Trygve", "vaktmester"]];
  return fig(640, 356, flate(0, 0, 640, 356, ["#dbe9f6", "#f7ecd6"], 14) + l.map(([n, a, t], i) => { const x = 82 + i % 4 * 158, y = i < 4 ? 66 : 238; return byste(n, x, y, 1.06) + R(x - 74, y + 58, 148, 44, "#fffdf6", 8, 2) + TX(x, y + 77, a, { s: 20 }) + TX(x, y + 96, t, { s: 16, v: 500 }); }).join(""), "Folkene på kjøkkenet: Ylva, Emre, Kaia, Biret og Sander fra 7A, kokken Torgeir med armen i gips, læreren Øyvind og vaktmesteren Trygve", 640); };

/* ---------- Skarvøra ---------- */
const fjell = (b, y, f1 = "#5b7196", f2 = "#7f96b8") => P(`M0 ${y}L${b * .1} ${y - 70}L${b * .17} ${y - 40}L${b * .3} ${y - 130}L${b * .4} ${y - 60}L${b * .52} ${y - 104}L${b * .66} ${y - 34}L${b * .8} ${y - 118}L${b * .92} ${y - 50}L${b} ${y - 80}V${y}Z`, f1, 0) + P(`M${b * .3} ${y - 130}L${b * .255} ${y - 96}L${b * .29} ${y - 104}L${b * .31} ${y - 88}L${b * .335} ${y - 102}L${b * .36} ${y - 88}ZM${b * .8} ${y - 118}L${b * .75} ${y - 82}L${b * .785} ${y - 92}L${b * .81} ${y - 78}L${b * .85} ${y - 82}ZM${b * .1} ${y - 70}L${b * .07} ${y - 48}L${b * .1} ${y - 54}L${b * .13} ${y - 52}Z`, SNO, 0) + P(`M0 ${y}C${b * .2} ${y - 34} ${b * .4} ${y - 10} ${b * .6} ${y - 26}C${b * .8} ${y - 40} ${b * .9} ${y - 12} ${b} ${y - 20}V${y}Z`, f2, 0);
const fisk = (x, y, s = 1) => G(x, y, s, P("M0 0C7 8 8 26 3 40L9 50H-9L-3 40C-8 26 -7 8 0 0Z", "#d9c49a", 1.6) + strek("M0 6V38", "#a98f5e", 1.4));
const hjell = (x, y, s = 1) => G(x, y, s, strek("M-70 0L-40 -76L-10 0M40 0L70 -76L100 0", "#7a5a3c", 5) + strek("M-52 -70H86M-46 -52H92", "#8f6c48", 4) + seri(9, i => fisk(-40 + i * 15, -68 + (i % 2) * 17, .72)));
const hus = (x, y, s = 1, natt = 0) => G(x, y, s, R(-120, -86, 240, 86, "#a63a30", 2) + seri(11, i => strek(`M${-98 + i * 20} -86V0`, "#8a2c25", 1.4)) + P("M-134 -84L-96 -142H96L134 -84Z", SNO, 2.6) + R(-24, -58, 40, 34, natt ? VARM : "#dfeefa", 2) + strek("M-4 -58V-24M-24 -41H16", "#fff", 2.4) + R(-92, -58, 40, 34, natt ? "#51648c" : "#dfeefa", 2) + strek("M-72 -58V-24M-92 -41H-52", "#fff", 2.4) + R(44, -58, 40, 34, natt ? "#51648c" : "#dfeefa", 2) + strek("M64 -58V-24M44 -41H84", "#fff", 2.4)
  + P("M120 -66H176L184 -48H120Z", SNO, 2.4) + R(122, -50, 54, 50, "#c7564a", 2) + R(136, -40, 26, 40, natt ? "#e8b45a" : "#f3e7d4", 2) + C(157, -20, 2, S, 0) + (natt ? C(178, -36, 5, VARM, 1.6) : "") + strek("M40 -142V-166H58V-142", S, 2.4) + P("M44 -170C38 -184 56 -186 50 -200", "none", 2.4, natt ? "#9fb0cc" : "#b9c6d8"));
const snofall = (b, h, n, f = "#fff") => seri(n, i => C((i * 73.7 + 19) % b, (i * 47.3 + 11) % h, 2 + i % 3, f, 0, "", 'opacity=".9"'));
// Gårdsplassen er flat og ren, med rette kanter av snø på begge sider (sporet i kapittel 1)
const plass = (natt = 0) => P("M300 262L560 262L640 320V336H190Z", natt ? "#7f93b8" : "#d3deeb", 0) + P("M300 262L190 336H150L286 256Z", natt ? "#a9bad6" : "#fff", 2, natt ? "#6b80a6" : "#b7c6d8") + P("M560 262L640 312V292L574 254Z", natt ? "#a9bad6" : "#fff", 2, natt ? "#6b80a6" : "#b7c6d8");
const skarvora = (natt = 0, sno = 0) => fig(640, 336, klipp(`<rect width="640" height="336" rx="14"/>`, flate(0, 0, 640, 336, natt ? ["#101c38", "#2b4472"] : ["#a9c8e6", "#e8f0f6"]) + (natt ? seri(30, i => C((i * 97.3) % 640, (i * 31.7) % 120, 1.4, "#fff", 0)) : "") + G(0, 0, 1, fjell(640, 206, natt ? "#2f4468" : "#6d86ab", natt ? "#3c547d" : "#93a9c8")) + `<rect y="204" width="640" height="24" fill="${natt ? "#22375f" : "#5f8fbd"}"/>` + strek("M20 214H90M140 220H210M250 212H290", natt ? "#3d5a8c" : "#9cc0df", 2) + P("M0 230C120 216 300 226 640 218V336H0Z", natt ? "#9db0d0" : SNO, 0) + plass(natt) + hjell(108, 292, .92) + hus(400, 262, .98, natt) + (sno ? snofall(640, 330, 60) : "")), natt ? "Skarvøra leirskole om natta. Det lyser fra kjøkkenvinduet og bislaget" : "Skarvøra leirskole ved fjorden: et rødt hus med et lite bislag, en ryddet gårdsplass og en hjell med tørrfisk", 640);

/* ---------- Tallerkenen ---------- ovenfra med blå kant, og undersiden med merket */
const GO = "GO\u015a\u0106 94";
const blaatall = (x, y, r, inni = "") => C(x, y, r, "#fdfdfb", 2.6) + C(x, y, r * .88, "none", r * .09, "#3a6fb4") + seri(16, i => C(x + Math.cos(i * Math.PI / 8) * r * .77, y + Math.sin(i * Math.PI / 8) * r * .77, r * .03, "#3a6fb4", 0)) + C(x, y, r * .66, "#f4f7fb", 1.6, "#c4cfdc") + inni;
const under = (x, y, r) => C(x, y, r, "#f3f1ea", 2.6) + C(x, y, r * .6, "#faf8f2", 2.2, "#b9b4a6") + C(x, y, r * .52, "none", 1.4, "#d5d0c2") + TX(x, y + r * .02, "GO\u015a\u0106", { s: r * .3, f: "#2b5597", v: 700, serif: true }) + TX(x, y + r * .3, "94", { s: r * .24, f: "#2b5597", v: 700, serif: true });
const tallerkenen = () => fig(640, 250, flate(0, 0, 640, 250, ["#e9d3b2", "#d9b98d"], 14) + seri(5, i => strek(`M0 ${40 + i * 46}C200 ${32 + i * 46} 420 ${50 + i * 46} 640 ${40 + i * 46}`, "#c7a476", 2)) + blaatall(178, 118, 92) + under(462, 118, 92) + R(118, 216, 120, 28, "#fffdf6", 8, 2) + TX(178, 236, "oversiden", { s: 19 }) + R(402, 216, 120, 28, "#fffdf6", 8, 2) + TX(462, 236, "undersiden", { s: 19 }), "En hvit tallerken med blå kant. På undersiden står det GOŚĆ 94 med blå skrift", 560);

/* ---------- Tidslinje for en middag ---------- rader: [navn, [[fra, til, "jobb" eller "vent", tekst]]], tider i minutter etter midnatt */
const plan = (rader, { fra, til, hver = 15, slutt, alt, tittel = "" } = {}) => { const L = 150, B = 474, X = m => L + (m - fra) / (til - fra) * B, T0 = tittel ? 34 : 6, y0 = T0 + 32, H = y0 + rader.length * 46 + 44; let u = flate(0, 0, 640, H, ["#fbf4e6", "#f5e8cf"], 12) + (tittel ? TX(16, 28, tittel, { s: 20, a: "start" }) : "");
  for (let m = fra; m <= til; m += hver) u += strek(`M${rd(X(m))} ${y0 - 6}V${H - 40}`, "#d9c6a2", 1.6) + ((m - fra) % (hver * 2) === 0 ? TX(X(m), y0 - 12, kl(m), { s: 17, v: 600 }) : "");
  rader.forEach(([n, l], i) => { const y = y0 + i * 46; u += TX(L - 10, y + 25, n, { s: 17, a: "end" }); l.forEach(([a, b, slag, t = ""]) => { const br = X(b) - X(a); u += R(X(a), y + 2, br, 34, slag === "jobb" ? ORA : "#bfdaf0", 6, 2) + (t ? TX(X(a) + br / 2, y + 24, t, { s: 15, v: 700 }) : ""); }); });
  if (slutt) u += strek(`M${rd(X(slutt))} ${y0 - 6}V${H - 40}`, ROD, 4);
  return fig(640, H, u + R(L, H - 30, 24, 18, ORA, 4, 1.8) + TX(L + 32, H - 15, "du jobber", { s: 16, a: "start", v: 600 }) + R(L + 150, H - 30, 24, 18, "#bfdaf0", 4, 1.8) + TX(L + 182, H - 15, "maten passer seg selv", { s: 16, a: "start", v: 600 }), alt, 640); };

/* ---------- Tavla på kjøkkenet ---------- det laget har sett. Ett kapittel, ett nytt punkt */
const SETT = [["Snø hele natta. Tallerkenen tom, vasket og tørket.", "Ingen spor på gårdsplassen."], ["Alt spist, bortsett fra yoghurtsausen", "og bondepikene med krem."], ["Klar natt: tallerkenen var ikke rørt.", "Ylva: gult lys i taket, noe som skrapte."], ["Merket under er malt med pensel.", "Ingen butikk selger GO\u015a\u0106."], ["Permen: snø om natta = tom tallerken.", "Klart = urørt. Unntatt én natt med vind."]];
const tavle = (n, spm = "") => { let y = 82, u = ""; SETT.slice(0, n).forEach((l, i) => { u += C(44, y - 7, 15, "#fff", 2.2, "#7a5a3c") + TX(44, y - 1, String(i + 1), { s: 18, f: "#7a5a3c" }) + TX(74, y, l.join("\n"), { ...HAND, s: 23, a: "start", f: "#22356b" }); y += 68; }); if (spm) { u += TX(320, y + 6, spm, { ...HAND, s: 25, f: ROD }); y += 44; } const H = y - 12;
  return fig(640, H, R(0, 0, 640, H, "#a98055", 10) + R(12, 12, 616, H - 24, "#fbfcfd", 4, 2) + TX(320, 46, "+1", { ...HAND, s: 34, v: 700, f: ROD }) + u, `Tavla på kjøkkenet med tittelen pluss én: ${SETT.slice(0, n).map(l => l.join(" ")).join(" ")} ${spm}`, 600); };

/* ---------- Forsiden ---------- førti hvite tallerkener med mat, og én med blå kant */
const forside = () => { const r = ["fiskesuppe", "laks", "dal", "taco", "wok", "bidos", "rakost", "pannekaker", "havregrot", "pierogi", "stektris", "salat", "suppe", "borsjtsj", "omelett", "gahkku", "falafel", "fruktsalat", "ovnsgronnsaker", "lefse"];
  return fig(720, 528, seri(41, i => { const k = i % 7, rad = Math.floor(i / 7), x = 60 + k * 100, y = 49 + rad * 86; return i === 31 ? blaatall(x, y, 41) : C(x, y, 39, "#fff", 2.4) + C(x, y, 30, "#f3f6fa", 1.2, "#cdd7e3") + inn(F.rett(r[(i * 7 + rad) % r.length], { b: 160, skygge: false }), x - 34, y - 26, 68, 51); }), "Førti hvite tallerkener med ulik mat, og én tom tallerken med blå kant", 720); };

// Smaksprofil: hvor tydelig hver grunnsmak er, 0 til 5
const profil = (l, t, alt, etter) => fig(300, 236, flate(0, 0, 300, 236, ["#fffaf0", "#f8ecd4"], 12) + TX(150, 28, t, { s: 19 }) + ["salt", "søtt", "surt", "bittert", "umami"].map((n, i) => { const y = 46 + i * 37, f = ["#5b8bc4", "#e2779a", "#d9b92c", "#7a8f4e", "#a8573a"][i]; return TX(84, y + 20, n, { s: 18, a: "end", v: 600 }) + seri(5, k => R(94 + k * 38, y + 3, 33, 23, k < l[i] ? f : "#fff", 4, 1.8)) + (etter && etter[i] > l[i] ? seri(etter[i] - l[i], k => R(94 + (l[i] + k) * 38, y + 3, 33, 23, f, 4, 2.6, S, 'stroke-dasharray="4 3" fill-opacity=".45"')) : ""); }).join(""), alt, 300);
const V = { S, NATT, SNO, IS, VARM, ROD, GRONN, BLA, ORA, TRE, LYS, GRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, id, flate, klipp, HAND, kl, kr, BUD, PERM, FOLK, hode, byste, fjell, fisk, hjell, hus, snofall, skarvora, blaatall, under, tallerkenen, plan, tavle, profil };
bok("mathelse-7", { navn: "Mat og helse 7", under: "Førti pluss én", fag: ["mathelse"], trinn: 7, sett: ["mathelse-7"], tegn: ["mat", "kjokken", "matvei", "kropp"], v: V, forside,
  om: "Kokken på leirskolen har brukket håndleddet, og fem elever må lage mat til førti i fem dager. Til førtién, egentlig. For hver kveld setter kjøkkenet fram en ekstra tallerken, og ingen vet hvem som spiser av den. Boka viser deg hvordan du planlegger et helt måltid, regner om oppskrifter, smaker til, leser en vareetikett, gjennomskuer reklame og lager ny mat av rester. Den har over tjue oppskrifter til fire, fra kaldhevede rundstykker til fylte deigputer. Alle har noe å lære deg.",
  ord: {
    allergen: "Stoff i maten som kan gi en allergisk reaksjon. Fjorten av dem må merkes tydelig på varene.",
    anretning: "Måten maten er lagt opp på tallerkenen eller fatet.",
    arbeidstid: "Tiden du faktisk jobber med maten, i motsetning til tiden den passer seg selv.",
    belgvekster: "Erter, bønner, linser og kikerter. De har både protein og fiber.",
    "best før": "Datoen varen minst holder full kvalitet til. Maten er ofte god lenge etterpå.",
    bidos: "Suppe eller gryte med reinkjøtt, potet og gulrot. Festmat i Sápmi. Ordet er nordsamisk.",
    blindtest: "Smakstest der de som smaker, ikke vet hvilken prøve de får.",
    blodsukker: "Sukkeret (glukosen) som er i blodet, og som cellene henter energi fra.",
    bruning: "Maten blir brun, sprø og smaker mer når overflaten blir omtrent 140 grader.",
    "bærekraftig": "Slik at natur, folk og økonomi tåler det, også for dem som lever etter oss.",
    "cøliaki": "Sykdom der kroppen ikke tåler gluten, som finnes i hvete, rug og bygg.",
    dal: "Gryte av linser eller andre belgvekster. Hverdagsmat for mange i India, Pakistan og Nepal.",
    enhetspris: "Prisen per kilo, liter eller stykk. Da kan du sammenligne pakker i ulik størrelse.",
    faresonen: "Temperaturer mellom 8 og 60 grader. Der formerer mange bakterier seg fort.",
    fiber: "Karbohydrater som tynntarmen ikke bryter ned. De er mat for bakteriene i tykktarmen.",
    frese: "Å varme mat rolig i litt fett til den blir myk og blank.",
    "gáhkku": "Mykt, flatt gjærbrød som stekes i panne eller ved ild. Ordet er nordsamisk.",
    halal: "Mat som er tillatt etter muslimske matregler.",
    hjell: "Stativ av trestokker der fisk henger til tørk.",
    impulskjøp: "Noe du kjøper uten å ha planlagt det.",
    kjernetemperatur: "Temperaturen midt inne i maten.",
    klimaavtrykk: "All klimagassen en vare har ført til, fra jord eller hav til bord.",
    klippfisk: "Torsk eller annen hvit fisk som er saltet og tørket.",
    konservering: "Å behandle mat så den holder seg lenger, for eksempel ved å tørke, salte eller syrne.",
    kontrast: "Tydelig forskjell, for eksempel mellom mykt og sprøtt eller lyst og mørkt.",
    kostmodell: "Et bilde som viser hvordan vi kan sette sammen mat, for eksempel tallerkenmodellen.",
    kryssmitte: "Når bakterier flytter seg fra én matvare til en annen, ofte via hender, fjøl eller kniv.",
    matsvinn: "Mat som kunne vært spist, men som blir kastet.",
    mikrober: "Levende ting som er så små at du trenger mikroskop, for eksempel bakterier og muggsopp.",
    "målgruppe": "De menneskene en reklame er laget for å nå.",
    "næringsstoffer": "Stoffene i maten som kroppen bruker: karbohydrater, fett, protein, vitaminer og mineraler.",
    porsjon: "Så mye mat som er beregnet til én person.",
    preferanse: "Det du liker best eller helst velger.",
    råvare: "Mat slik den er før vi har laget noe av den, for eksempel en potet eller en torsk.",
    skaleringsfaktor: "Tallet du ganger alle mengdene med når en oppskrift skal bli større eller mindre.",
    skrei: "Torsk som svømmer inn til kysten for å gyte om vinteren.",
    "smake til": "Å smake og justere litt om gangen til smakene passer sammen.",
    suovas: "Saltet reinkjøtt som ofte røykes over åpen ild. Ordet er nordsamisk.",
    svinnlogg: "Liste over hva som blir kastet, hvor mye det veier, og hvorfor.",
    tekstur: "Hvordan maten kjennes i munnen: sprø, myk, seig, kremet.",
    "tørrfisk": "Fisk som er tørket i vind og kulde uten salt.",
    umami: "Den fyldige grunnsmaken i moden ost, sopp, tomat og kjøttkraft.",
    virkemiddel: "Noe reklamen bruker for å påvirke deg, for eksempel hast eller en kjent person."
  } }, () => [
{ navn: "Mat til førti", f: skarvora(0, 1),
  laer: ["lage en arbeidsplan som ender på riktig klokkeslett", "holde maten trygg fra levering til tallerken", "velge metode etter hva maten trenger", "regne en oppskrift om fra fire til førti, og se om svaret er fornuftig"],
  inn: [`Bussen svinger ned mot Skarvøra i tett snødrev. Det siste stykket går veien mellom brøytekanter som er høyere enn vinduene, og så er det slutt på den. Der ligger et rødt hus, en hjell med fisk og en fjord som er helt svart.

7A skal være her fra mandag til fredag. De skal gå på ski, lære om tørrfisk og sove altfor lite. Men i døra til kjøkkenet står kokken med høyre arm i gips.

«Agurk», sier Torgeir. «Én eneste skive. På gulvet.»

Han kan ikke løfte en gryte. Han kan ikke skjære en løk. Det nærmeste vikariatbyrået ligger tre timer unna, og det er førti mennesker i huset som vil ha middag klokka seks. Torgeir ser utover flokken av elever, og så på læreren deres.

«Jeg trenger ti friske hender.»`,
    { f: gjeng(), t: "Kjøkkenlaget og de voksne." },
    `Fem stykker rekker opp hånda. **Ylva** lager lister over alt. **Emre** regner fortere i hodet enn andre gjør på papir. **Kaia** har cøliaki og leser hver eneste ingrediensliste. **Biret** har en tante som driver med rein lenger inne i fjorden. **Sander** liker tre ting: pasta, pølse og agurk. Han sier det selv, og han er bare med fordi Kaia løftet armen hans.

Skarvøra, skolen og menneskene i boka er funnet på, og prisene er tenkte. Maten, reglene og tallene om kropp og mat er virkelige. Alle oppskriftene er til vanlige kjøkken og passer til fire når ikke noe annet står.`,
    `### Førtién

Torgeir gir dem tre regler. Vask hendene. Spør før dere bruker noe skarpt eller varmt. Og lag alltid mat til **én mer enn vi er**.

«Vi er førti», sier Emre. «35 elever, tre voksne fra skolen, Trygve og deg.»

«Da lager dere til førtién. Den siste porsjonen legger dere på denne.» Torgeir nikker mot en hvit tallerken med blå kant. «Den skal i kjøleskapet ute i bislaget.»

«Hvem er den til?»

«Aner ikke. Jeg begynte i august. Det var det eneste hun som var her før, sa til meg: *Alltid én til.* Jeg trodde det var til Trygve.»

Vaktmesteren ser opp fra kaffen. «Til *meg*? Jeg har hele tiden trodd det var til deg.»

Kaia snur tallerkenen. Under den står det noe med blå bokstaver.`,
    { f: tallerkenen(), t: "Alle de andre tallerkenene er helt hvite. Denne finnes det bare én av." },
    { tenk: "Hva kan skriften bety? Skriv ned det første du tenker på. Du får bruk for det senere i boka." }
  ],
  del: [
  { navn: "Planlegg baklengs", ferd: ["mh7-arbeidsplan"], km: "KM13625 KM13626", antall: [1, 1, 1, 1, 1], inn: [
    `Klokka er 14.40. Middagen er 18.00. Emre vil begynne med en gang. Ylva setter seg ned med et ark i stedet.

«Suppa må koke i tjue minutter», sier hun. «Når må den koke, da? Og når må gryta på?»

Hun gjør det kokker flest gjør: Hun begynner med klokkeslettet maten skal være ferdig, og regner **bakover**. Da ser du når du *må* starte. Begynner du i den andre enden, oppdager du det først når det er for sent.`,
    { regel: "Skriv ned når dere skal spise. Trekk fra det siste som skal skje, så det nest siste, helt til du kommer til det første. Da har du starttiden.", navn: "Baklengs fra bordet" },
    `### To slags tid

I en oppskrift er det to slags tid, og de er ikke like mye verdt:

- **Arbeidstid** er tiden du bruker hendene: skrelle, kutte, røre, forme.
- **Ventetid** er tiden maten passer seg selv: koke, steke i ovnen, heve, avkjøle.

Mens noe venter, er hendene dine ledige. Der får du plass til å lage salat, dekke bordet eller vaske opp. En god plan legger arbeidet *inn i* ventetiden, i stedet for etter hverandre.`,
    { f: plan([["kutte grønt", [[975, 1005, "jobb", "30 min"]]], ["frese løk", [[1005, 1015, "jobb", "10"]]], ["koke opp", [[1015, 1045, "vent", "30 min"]]], ["småkoke", [[1045, 1065, "vent", "20 min"]]], ["dekke bord", [[1045, 1065, "jobb", "20 min"]]], ["smake til", [[1065, 1075, "jobb", "10"]]], ["øse opp", [[1075, 1080, "jobb"]]]], { fra: 960, til: 1080, hver: 15, slutt: 1080, tittel: "Mandagssuppe til 41", alt: "Tidslinje for suppa. Kutte 16.15 til 16.45, frese løk til 16.55, koke opp til 17.25, småkoke til 17.45, dekke bord mens suppa småkoker, smake til 17.55 og øse opp til 18.00" }), t: "Ylvas plan. Den røde streken er klokka 18.00." },
    { eks: "Når må laget begynne på suppa, og hvor mye av tiden jobber de?", los: ["Spisetid: 18.00. Regn bakover: øse opp 5 min → 17.55. Smake til 10 min → 17.45.", "Småkoke 20 min → 17.25. Koke opp 30 min → 16.55. En stor gryte bruker lang tid.", "Frese løk 10 min → 16.45. Kutte 30 min → **16.15**.", "Fra start til mat går det 105 minutter. 50 av dem passer suppa seg selv, og da rekker de å dekke bordet."], navn: "Eksempel: fra 18.00 til 16.15" },
    { feil: "Mange tror at middagen til flere tar like lang tid som hjemme, bare i en større gryte.", rett: "Koketiden er den samme når vannet først koker. Men å *koke opp* 16 liter tar mye lengre tid enn å koke opp halvannen, og noen må kutte tjue gulrøtter i stedet for to. Det er kuttingen og oppkokingen som vokser." },
    `### Før du skrur på plata

Kokker har et fransk uttrykk for å gjøre klart: *mise en place*. Det betyr omtrent «alt på plass».

1. **Les hele oppskriften**, også det siste steget. Står det «la stå kaldt i to timer» nederst, vil du vite det nå.
2. **Finn fram alt**, og sett det i den rekkefølgen du skal bruke det.
3. **Mål og kutt** det som tåler det, før noe blir varmt.
4. **Del jobbene.** To som kutter, blir ferdige på halve tiden. To som venter på en gryte, venter like lenge som én.
5. **Legg inn ti minutter ekstra.** Noen kommer til å lete etter boksåpneren.`,
    { f: F.bilde("rekkefolge"), t: "En plan til vanlig middag: laks, poteter og salat klokka fem." },
    { tenk: "Du er alene på kjøkkenet. Riskokingen tar 25 minutter og passer seg selv, og salaten tar 15 minutter å lage. Hvor lang tid trenger du?", svar: "25 minutter. Salaten får plass mens risen koker." },
    `### Den late kokkens triks

Klokka 20.00 er kjøkkenet ryddet. Da setter laget deigen til tirsdagens frokost. Det tar ti minutter, og så gjør deigen resten selv, mens alle sover. Når det er kaldt, jobber gjæren sakte. På ti timer rekker melet å suge til seg vannet, og deigen får mer smak. Du trenger verken å elte eller stå opp klokka fem.`,
    { f: F.oppskrift({ tittel: "Kaldhevede rundstykker", porsjoner: 16, enhet: "stk.", tid: "25 min arbeid + natta", ovn: "225 °C", voksen: "ved ovnen", bilde: F.mat("rundstykke", { b: 150, alt: "Et rundstykke" }), ting: [[7, "dl", "hvetemel (420 g)"], [5, "dl", "sammalt hvetemel (275 g)"], [1, "dl", "havregryn (40 g)"], [1.5, "ts", "salt"], [1, "ts", "tørrgjær"], [5, "dl", "kaldt vann"]], utstyr: ["stor bolle med lokk", "sleiv", "bakepapir", "to skjeer"], steg: ["**Om kvelden:** Bland alt det tørre i bollen. Hell i vannet, og rør med sleiv til det ikke er tørt mel igjen. Deigen skal være klissete.", "Legg på lokk. Sett bollen i kjøleskapet i 10–12 timer.", "**Om morgenen:** Ta fram bollen. Legg 16 klatter på to brett med to våte skjeer. Ikke elt, for du vil beholde luftboblene.", "La dem heve under et håndkle i 30 minutter mens ovnen blir varm.", "Stek ett brett om gangen midt i ovnen i 14–16 minutter. Avkjøl på rist."], tips: "Dryss på frø før steking. I fryseren holder de seg i tre måneder." }) },
    `**Slik vet du at de er ferdige:** Undersiden er brun, og det låter hult når du banker på den.

**Dette lærer rundstykkene deg:** Arbeidstiden er 25 minutter, selv om det går et halvt døgn. Ble de flate? Da hevet deigen for lenge eller for varmt. Ble de tunge? Da fikk de ikke stått lenge nok på brettet før de gikk inn i ovnen. Kaia får sine av glutenfri melblanding, stekt først og på eget brett. Følg oppskriften på pakken, for glutenfritt mel trenger mer vann.`
  ], oppg: [
    { grad: 1, sp: "Finn arbeidstiden og ventetiden i oppskriften på rundstykker. Hva gjør du, og hva gjør deigen alene?", svar: "Arbeidstid: blande om kvelden (ca. 10 min) og legge ut klattene om morgenen (ca. 15 min). Ventetid: 10–12 timer i kjøleskapet, 30 minutter på brettet og omtrent 15 minutter per brett i ovnen." },
    { grad: 2, sp: "Frokosten er klokka 08.00. Rundstykkene skal heve 30 minutter på brettet, de to brettene skal stekes etter hverandre i 15 minutter hver, og de må avkjøles i 10. Å legge ut klattene tar 15 minutter. Når må noen stå opp?", svar: "15 + 30 + 15 + 15 + 10 = 85 minutter. Senest 06.35. Det er lurt å legge til ti minutter ekstra." },
    { grad: 3, sp: "Se på planen for suppa.\na) Når er hele laget ledig til å gjøre noe annet?\nb) Hva bruker de tiden til i planen?\nc) Hva annet kunne de rukket?", svar: "a) Fra 16.55 til 17.45, mens suppa koker opp og småkoker. Noen må likevel røre og passe på.  b) De dekker bordet fra 17.25 til 17.45.  c) For eksempel vaske opp fjøler og kniver, skjære brød eller helle vann i mugger." },
    { grad: 4, sp: "Lag en plan for kyllinglår i ovnen (15 min å gjøre klart, 45 min i ovnen), kokt ris (5 min + 25 min) og råkost (15 min). Dere er to kokker og skal spise 17.30. Ovnen trenger 15 minutter på å bli varm.", svar: "For eksempel: 16.25 sett på ovnen og gjør klar kyllingen. 16.40 kyllingen inn. 16.55 sett på risen (5 min arbeid). 17.00 lag råkost. 17.15 dekk bordet. 17.25 mål temperaturen i kyllingen. 17.30 server.", linjer: 6 },
    { grad: 5, sp: "«Hvis vi er fem kokker, er vi ferdige fem ganger så fort.» Forklar når det stemmer, og når det ikke stemmer. Bruk ordene arbeidstid og ventetid.", svar: "Arbeidstiden kan deles, så fem som kutter, blir ferdige mye fortere enn én. Ventetiden kan ikke deles: Suppa koker ikke raskere om fem ser på. Er det for mange på liten plass, går de dessuten i veien for hverandre.", linjer: 4 }
  ] },
  { navn: "Fire våpen mot bakterier", ferd: ["mh7-tryggmat"], km: "KM13625", antall: [1, 1, 1, 1, 1], inn: [
    `Klokka tre kommer varebilen. Trygve bærer inn 38 kyllinglår til onsdag, seks kilo torsk, melk, kål og poteter. Kyllingen er merket halal, så Emre og tre andre kan spise den også. Kartongene står på gulvet. Ute er det sju kuldegrader, inne er det tjueto.

«Hva først?» spør Torgeir.

Sander tar potetsekken, siden den står nærmest. Kaia griper kyllingen. Hun har rett. Poteter kan stå på gulvet i timevis. Rå kylling og fisk kan ikke det.

Bakterier finnes nesten overalt, og de fleste er helt ufarlige. Problemet er når de *farlige* får tid og varme nok til å bli mange. Midt i **faresonen**, fra 8 til 60 grader, kan noen av dem doble seg på tjue minutter. Kjøkkenet har fire våpen mot dem.`,
    { tab: [["Våpen", "Det betyr"], ["**Hold rent**", "Vask hendene med såpe i 40 sekunder før du lager mat, etter rått kjøtt og etter do. Rene kluter hver dag."], ["**Hold atskilt**", "Rått kjøtt og rå fisk får egen fjøl og kniv, og ligger nederst i kjøleskapet."], ["**Varm nok**", "Kylling, kjøttdeig og rester skal ha 75 grader i midten. Hold ferdig mat over 60."], ["**Kjøl fort**", "Kjøleskapet skal ha 4 grader. Mat står framme i høyst to timer."]], t: "Glemmer du ett våpen, må de tre andre jobbe hardere." },
    { f: F.bilde("temperaturer"), t: "Den røde delen er faresonen." },
    `### Hvem får ligge øverst?

Kjøttsaft drypper. Derfor ligger rått kjøtt og rå fisk nederst i kjøleskapet, på et fat med kant. Ferdig mat som ikke skal varmes mer, ligger over. Ligger kyllingen øverst, kan én dråpe lande i salaten, og salaten skal aldri bli varm. Det kalles **kryssmitte**.`,
    { f: F.bilde("kjoleskapet"), t: "Rått nederst, ferdig mat øverst." },
    { feil: "Mange tror at de kan se om en karbonade eller en kyllingbit er gjennomstekt.", rett: "Kjøtt kan bli brunt lenge før det er varmt nok, og noen ganger er det rosa selv om det er trygt. Bare et termometer vet. Stikk det inn i den tykkeste delen, uten å treffe beinet, for beinet kan ha en annen temperatur enn kjøttet." },
    { rad: [{ f: F.steketermometer({ grader: 58, ting: "kylling" }), t: "Tilbake i ovnen." }, { f: F.steketermometer({ grader: 75, ting: "kylling" }), t: "Ferdig." }] },
    `### Fem liter for mye

Etter middagen er det fem liter suppe igjen i den store gryta. Emre vil sette den rett i kjøleskapet. Torgeir stopper ham.

En stor, varm gryte er som en dyne. Midten kan være lunken i mange timer, og den varmer opp alt rundt seg. Fordel suppa i **grunne former**, sett dem i kaldt vann og rør av og til. Fra 60 til 10 grader skal det gå på høyst to timer. *Så* inn i kjøleskapet, med dato på.`,
    { eks: "Middagen ble satt fram klokka 18.00. Klokka 19.40 er alle ferdige. Kan resten spares?", los: ["Fra 18.00 til 19.40 er det 1 time og 40 minutter.", "Grensen er to timer. De har tjue minutter igjen, så suppa må i former med en gang.", "Grunne former i kaldt vann, så inn i kjøleskapet, og en lapp: «Suppe, mandag».", "Den må spises innen torsdag eller fryses, og den skal helt opp i 75 grader når den varmes."], navn: "Eksempel: rekker vi det?" },
    `### Når det gjelder deg, og ikke maten

Torgeirs agurkskive er et eksempel på det vanligste som skjer på et kjøkken: Noen søler, og ingen tørker opp. Tørk med en gang, snu håndtakene på gryter og panner innover, og gå med kniven pekende ned.`,
    { rad: [{ f: F.bilde("forstehjelp"), t: "Brent deg? Lunkent, rennende vann i 20 minutter." }, { f: F.bilde("brann"), t: "Brann i fett: lokk på, plata av. Aldri vann." }] },
    { tab: [["Det skjer", "Gjør dette først", "Så"], ["du skjærer deg", "press rent papir mot såret, og hold hånda høyt", "plaster, ny fjøl, og kast maten det kom blod på"], ["du brenner deg", "lunkent, rennende vann i 20 minutter", "vis det til en voksen, uansett"], ["noen får vondt for å puste etter å ha spist", "hent en voksen, bruk adrenalinpennen hvis personen har en, og ring 113", "bli hos den som er syk"], ["noen har svelget noe giftig", "ring Giftinformasjonen, 22 59 13 00", "ta med pakken til telefonen"], ["det brenner i en panne", "lokk på og plata av", "sprer det seg: alle ut, ring 110"]], t: "Heng den ved komfyren. Da slipper du å lete når det haster." },
    `Torgeir har en fast prøve for alle som skal jobbe på kjøkkenet hans. Før de får lov til å ta i en kniv, skal de finne tre ting med øynene igjen: det nærmeste lokket, brannteppet og førstehjelpsskrinet. Sander går rett i skapdøra. Så han må prøve en gang til. Etterpå flytter de skrinet, for det sto bak pastaen.

Det er poenget med prøven. Du finner ut hva som står feil *før* det gjelder.`,
    "Hent en voksen med en gang noe skjer. Telefonnumrene er 110 for brann, 112 for politi og 113 for ambulanse. Onsdagens middag blir den første der termometeret bestemmer. Her er den til fire.",
    { f: F.oppskrift({ tittel: "Kyllinglår på en seng av rotgrønnsaker", tid: "20 min + 45 min i ovnen", ovn: "200 °C", voksen: "ved ovnen", bilde: F.mat("kyllinglar", { b: 150, alt: "Et kyllinglår" }), ting: [[800, "g", "poteter"], [3, "stk.", "gulrøtter"], [250, "g", "kålrot"], [1, "stk.", "løk"], [2, "ss", "rapsolje"], [1, "ts", "timian"], [1, "ts", "salt"], [0.5, "ts", "pepper"], "Til slutt, på egen fjøl", [4, "stk.", "kyllinglår"]], utstyr: ["langpanne", "to skjærefjøler", "steketermometer"], steg: ["Sett ovnen på 200 grader. Vask og skjær rotgrønnsakene i like store biter, og løken i båter.", "Bland alt det grønne med oljen, timianen og halvparten av saltet i langpanna.", "Legg kyllingen oppå, med skinnet opp. Dryss på resten av saltet og pepperen. Vask hender, kniv og fjøl med såpe.", "Stek midt i ovnen i 45 minutter.", "Mål i det tykkeste låret. Viser det 75 grader, er alle ferdige."], tips: "Ikke skyll kyllingen. Da spruter bakteriene ut i vasken. Varmen tar dem." }) },
    "**Slik vet du at den er ferdig:** Termometeret viser 75 grader i den tykkeste delen, og skinnet er gyllent og sprøtt.\n\n**Dette lærer kyllingen deg:** Rekkefølgen. Det rå kjøttet kommer til slutt, så fjøla bare trenger én vask. Ble potetene harde? Da var bitene for store. Bytt ut kyllingen med to bokser avrente kikerter de siste 15 minuttene, så har du en vegetarrett."
  ], oppg: [
    { grad: 1, sp: "Hvilket av de fire våpnene bruker du her?\na) Du setter resten av suppa i kjøleskapet.\nb) Du måler midt i kyllinglåret.\nc) Du bytter fjøl etter rå fisk.\nd) Du skifter kjøkkenklut.", svar: "a) Kjøl fort  b) Varm nok  c) Hold atskilt  d) Hold rent" },
    { grad: 2, sp: "Varebilen har med dette. Skriv rekkefølgen du ville satt det på plass i: hvetemel, rå torsk, melk, poteter, frosne erter.", svar: "Først det som tåler minst: rå torsk (nederst i kjøleskapet), frosne erter (fryseren) og melk (kjøleskapet). Så poteter (kjølig og mørkt) og til slutt hvetemel (tørt). Å begynne med ertene er også greit." },
    { grad: 3, sp: "En bakterie dobler seg hvert tjuende minutt når det er varmt. Det er 100 bakterier i en kjøttsaus klokka 14.00. Hvor mange er det klokka 16.00, hvis sausen står på benken?", svar: "To timer er 6 doblinger: 100 → 200 → 400 → 800 → 1 600 → 3 200 → 6 400. Omtrent 6 400." },
    { grad: 4, sp: "En gryte med åtte liter gryterett skal kjøles ned. Lag en framgangsmåte i fire trinn, og forklar hvorfor hvert trinn hjelper.", svar: "1 Fordel i flere grunne former, for da er det kortere vei fra midten og ut.  2 Sett formene i kaldt vann, for vann tar varmen fortere enn luft.  3 Rør av og til, så midten ikke blir liggende varm.  4 Sett i kjøleskapet med lokk og dato innen to timer, så maten kommer raskt ut av faresonen.", linjer: 5 },
    { grad: 5, sp: "Kjøkkenet har bare én skjærefjøl. Dere skal lage salat, skjære brød og dele rå kylling. Lag en trygg rekkefølge, og forklar hva som kan gå galt hvis dere snur den.", svar: "Brød, så grønnsaker, og kyllingen helt til slutt. Vask fjøl, kniv og hender med såpe etterpå. Snur man rekkefølgen, kan bakterier fra kyllingen havne på salaten og brødet, som ikke skal varmes og derfor ikke får drept dem. Å vaske svært grundig imellom er mulig, men én slurvete vask er nok til at det går galt.", linjer: 4 }
  ] },
  { navn: "Velg riktig varme", ferd: ["mh7-metoder"], km: "KM13625", antall: [1, 1, 1, 1, 1], inn: [
    `Kjøkkenet på Skarvøra har fire plater, to stekeovner og en wok så stor at Sander får plass i den. Han prøver.

«Hvorfor kan vi ikke bare koke alt?» spør han når han er kommet ut igjen.

Det kan man. Men en kokt gulrot og en ovnsbakt gulrot smaker som to ulike grønnsaker. Når du velger **metode**, bestemmer du både smaken, teksturen og hvor lang tid det tar.`,
    `### Fuktig eller tørr varme

All tilberedning er en av to typer:

- **Fuktig varme:** koke, småkoke, dampe, la trekke. Vannet blir aldri varmere enn 100 grader. Maten blir myk og saftig, men den blir ikke brun.
- **Tørr varme:** steke i panne, bake i ovn, wokke, grille. Overflaten kan bli mye varmere enn 100 grader. Når den når omtrent 140, starter **bruningen**. Da dannes det hundrevis av nye smaker som ikke fantes i den rå maten.`,
    { f: F.bilde("varmemetoder"), t: "Sju metoder. Hvilke av dem bruker vann?" },
    `Derfor er det skorpa på brødet som smaker mest. Og derfor blir kjøttkaker grå og kjedelige i en overfylt panne: Vannet som renner ut, må bort før det kan bli varmere enn 100 grader, og så lenge det er vann i panna, blir maten egentlig kokt.`,
    { tab: [["Du vil ha …", "Da passer det å …", "Fordi …"], ["myke poteter", "småkoke", "vannet varmer jevnt helt inn"], ["fisk som ikke faller fra hverandre", "la trekke ved 75–80 °C", "vannet dytter ikke på bitene"], ["sprø, søte rotgrønnsaker", "bake i ovn", "overflaten tørker og blir brun"], ["sprø grønnsaker på fem minutter", "wokke", "høy varme og små biter"], ["mørt kjøtt av en seig bit", "småkoke i timevis", "de seige trådene løser seg opp"], ["mest mulig vitamin C", "dampe eller spise rått", "vitaminet lekker ikke ut i vannet"]], t: "Begynn med resultatet, og velg metode etterpå." },
    { eks: "En hel kjele med poteter koker så lokket spretter. Hva bør Emre gjøre?", los: ["Vann som koker, er 100 grader, enten det fosskoker eller småkoker.", "Potetene blir altså ikke ferdige fortere av at det bobler voldsomt.", "Han kan skru ned fra 9 til 3 og beholde lokket på. Da holder varmen seg, og kjøkkenet bruker mindre strøm.", "Med lokk på trenger han heller ikke mer vann enn at det dekker potetene."], navn: "Eksempel: lokk på, plata ned" },
    { gjor: "**Gulrot på fire måter.** Skjær fire gulrøtter i like tykke skiver, omtrent en halv centimeter. En voksen er med ved plata og ovnen.\n\n1. La den første porsjonen være rå.\n2. Kok den andre i 8 minutter i så vidt nok vann til å dekke.\n3. Damp den tredje i en sil over kokende vann, med lokk, i 10 minutter.\n4. Bland den fjerde med 1 ts olje, og bak den på 210 grader i 20–25 minutter.\n\nIkke ha salt på noen av dem. Smak på alle fire, og lag en tabell: Hvor søt er den? Hvor sprø? Hvilken farge har den?", navn: "Prøv selv" },
    { visste: "Kokevannet fra gulrøttene er gult og smaker søtt. Litt av fargen, sukkeret og vitaminene er altså der. Bruk det i en suppe, så får du dem tilbake." },
    `### Wok er et kappløp

I en wok går alt fort. Har du ikke kuttet ferdig før panna blir varm, brenner løken mens du leter etter paprikaen. Tre ting avgjør:

1. **Alt er kuttet på forhånd**, i små, like store biter.
2. **Det harde først.** Gulrot trenger fem minutter, kål tre, vårløk ett. Regn bakover, så alt blir ferdig samtidig.
3. **Lite om gangen.** Er woken full, faller temperaturen, og grønnsakene koker i sin egen saft.`,
    { f: F.oppskrift({ tittel: "Kålwok med egg og nudler", tid: "30 min", voksen: "ved komfyren", bilde: F.rett("wok", { b: 190, alt: "Wok med grønnsaker" }), ting: [[250, "g", "nudler (risnudler er uten gluten)"], [400, "g", "hodekål"], [3, "stk.", "gulrøtter"], [1, "stk.", "løk"], [2, "stk.", "vårløk, eller litt purre"], [4, "stk.", "egg"], [2, "ss", "rapsolje"], "Saus", [3, "ss", "soyasaus"], [1, "ss", "sitronsaft"], [1, "ts", "honning"]], utstyr: ["wok eller stor stekepanne", "tre små boller"], steg: ["Strimle kålen. Skjær gulrøttene i tynne staver og løken i båter. Legg hver ting for seg.", "Rør sammen sausen. Kok nudlene slik det står på pakken, og skyll dem i kaldt vann.", "Varm 1 ss olje. Hell i eggene, rør dem til store flak, og legg dem på et rent fat.", "Varm resten av oljen på høy varme. Wok gulrot og løk i 2 minutter. Ha i kålen, og wok i 3 minutter til.", "Vend inn nudler, saus og egg. La alt bli varmt, og dryss over vårløken."], tips: "Vanlig soyasaus er laget av soya og hvete. Kaia bruker *tamari*, som finnes uten hvete." }) },
    "**Slik vet du at den er ferdig:** Kålen er blank og har så vidt fått brune kanter, men den knaser når du tygger.\n\n**Dette lærer woken deg:** Forarbeidet er hele jobben. Ble alt bløtt? Da var panna for full eller for kald. Stek i to omganger neste gang."
  ], oppg: [
    { grad: 1, sp: "Fuktig eller tørr varme?\na) småkokte linser\nb) pizza i ovnen\nc) dampet brokkoli\nd) grillet mais\ne) fisk som trekker", svar: "Fuktig: a, c og e. Tørr: b og d." },
    { grad: 2, sp: "Hvorfor blir en potet aldri brun av å koke, uansett hvor lenge den koker?", svar: "Vannet blir ikke varmere enn 100 grader, og bruningen starter først ved omtrent 140." },
    { grad: 3, sp: "Alt skal bli ferdig samtidig i woken: gulrot 5 minutter, blomkål 4 minutter, sukkererter 2 minutter, spinat 1 minutt. Skriv når hver ting skal i, regnet fra du begynner.", svar: "Gulrot med en gang, blomkål etter 1 minutt, sukkererter etter 3 minutter og spinat etter 4 minutter. Alt er ferdig etter 5 minutter." },
    { grad: 4, sp: "Du har en kålrot, 40 minutter og en stekeovn, en kjele og en panne. Velg to metoder du kan bruke. Beskriv hvordan kålroten blir med hver av dem, og hva du ville servert den til.", svar: "For eksempel: Koke i terninger i 20 minutter og mose til stappe: myk, mild og kremet, god til pinnekjøtt eller linser. Eller bake i staver på 210 grader i 30–35 minutter: brune kanter, søt og seig, god til fisk eller i en salat.", linjer: 4 },
    { grad: 5, sp: "En kokebok sier: «Stek kjøttet i svært varm panne først, så småkok det i to timer.» Hvorfor bruker oppskriften både tørr og fuktig varme? Hva ville manglet hvis du bare gjorde én av delene?", svar: "Stekingen gir bruning, og dermed smak og farge. Småkokingen gjør kjøttet mørt helt inn. Med bare steking ville en seig bit blitt brun, men seig. Med bare koking ville den blitt mør, men blek og med mindre smak. Smaken fra panna havner dessuten i sausen.", linjer: 4 }
  ] },
  { navn: "Fra fire til førtién", ferd: ["mh7-porsjoner"], km: "KM13626", antall: [1, 1, 1, 1, 1], inn: [
    `Oppskriften på suppa er til fire. Emre skriver ett tall øverst på arket og setter ring rundt det: 10.

40 personer delt på 4 personer er 10. Alt skal altså ganges med 10. Tallet du ganger med, kalles **skaleringsfaktoren**.`,
    { regel: "Skaleringsfaktor = hvor mange du skal lage til, delt på hvor mange oppskriften er til. Gang hver mengde med faktoren.", navn: "Regelen" },
    { tab: [["Ingrediens", "4 porsjoner", "6 porsjoner (· 1,5)", "40 porsjoner (· 10)"], ["røde linser", "2 dl", "3 dl", "20 dl = 2 l"], ["hakkede tomater", "1 boks", "1½ boks", "10 bokser"], ["gulrøtter", "2 stk.", "3 stk.", "20 stk."], ["løk", "1 stk.", "1½ stk.", "10 stk."], ["tomatpuré", "1 ss", "1½ ss", "10 ss = 1,5 dl"], ["vann", "9 dl", "13,5 dl", "90 dl = 9 l"]], t: "Samme suppe i tre størrelser. 1 ss er 15 ml, så 10 ss er 150 ml." },
    `### Og den siste?

Men de skal lage til 41. Da blir faktoren 41 : 4 = 10,25, og ingen har lyst til å måle opp 20,5 dl linser eller kjøpe en kvart boks tomater. Emre tenker annerledes. Fire porsjoner er omtrent 16 dl suppe. Ti ganger så mye er 160 dl. Deler han det på 41 i stedet for 40, blir det 3,9 dl til hver i stedet for 4. Det merker ingen.`,
    { eks: "Er 16 liter suppe nok til 41 sultne mennesker?", los: ["En vanlig porsjon suppe som middag er omtrent 4 dl.", "41 · 4 dl = 164 dl = 16,4 l. De har 16 l.", "160 dl : 41 = 3,9 dl. Det er nesten det samme.", "I tillegg er det brød til. Ja, det holder."], navn: "Eksempel: et øyemål på svaret" },
    `Det siste steget er det viktigste: **Kan svaret stemme?** Forrige uke, forteller Torgeir, regnet noen seg fram til 40 *liter* melk i vaffelrøra. Kommaet hadde flyttet seg. En rask sammenligning med hva én person spiser, ville avslørt det.`,
    { tab: [["Til én middagsporsjon", "Omtrent", "Til 40"], ["ris, ukokt", "1 dl", "4 l"], ["pasta, ukokt", "100 g", "4 kg"], ["poteter", "200 g", "8 kg"], ["fisk", "150 g", "6 kg"], ["suppe som middag", "4 dl", "16 l"], ["grønnsaker", "150 g", "6 kg"]], t: "Lær deg den midterste kolonnen, så kan du sjekke nesten alt." },
    `### Det du ikke skal gange

Ovnen skal ha like mange grader. Suppa skal småkoke like lenge. Salt og sterkt krydder ganger du forsiktig: Ta to tredeler av det du regnet ut, smak, og ha i resten hvis det trengs. Det går alltid an å ha i mer, men aldri mindre.`,
    { feil: "Mange tror at steketiden må ganges med to når de dobler oppskriften på boller.", rett: "Hver bolle er like stor som før, og varmen har like lang vei inn. Tiden er den samme. Bare hvis selve *kaka* eller *steken* blir tykkere, tar det lengre tid." },
    `### La regnearket gjøre jobben

Ylva legger oppskriften i et regneark. I celle B1 står det hvor mange oppskriften er til, og i C1 hvor mange de skal lage til. Endrer hun C1, regner arket ut alt på nytt.`,
    { f: F.regneark([["Suppe", "4", "40"], ["linser (dl)", "2", "=B2/B$1*C$1"], ["vann (dl)", "9", "=B3/B$1*C$1"], ["gulrøtter", "2", "=B4/B$1*C$1"]]), t: "Dollartegnet sier at rad 1 skal stå fast når formelen kopieres nedover." },
    { f: F.oppskrift({ tittel: "Mandagssuppe", tid: "40 min", voksen: "ved komfyren", bilde: F.rett("suppe", { b: 190, alt: "En skål med oransje suppe" }), ting: [[2, "dl", "tørre røde linser"], [1, "boks", "hakkede tomater (400 g)"], [2, "stk.", "gulrøtter"], [1, "stk.", "løk"], [1, "ss", "rapsolje"], [1, "ss", "tomatpuré"], [1, "ts", "spisskummen"], [9, "dl", "vann"], [1.5, "stk.", "buljongterninger"], "Til slutt", [1, "ss", "sitronsaft"], ["", "", "salt og pepper"]], utstyr: ["stor kjele", "stavmikser"], steg: ["Hakk løken. Skrell gulrøttene, og skjær dem i tynne skiver. Skyll linsene i en sil.", "Fres løken i oljen på middels varme i 5 minutter. Rør inn tomatpuré og spisskummen det siste minuttet.", "Ha i gulrøtter, linser, tomater, vann og smuldret buljong. Kok opp.", "Småkok under lokk i 20 minutter.", "Kjør suppa glatt med stavmikseren, eller la den være grov. Smak til med sitron, salt og pepper."], tips: "Les på buljongen. Noen slag har gluten, melk eller selleri." }) },
    "**Slik vet du at den er ferdig:** Linsene har gått i oppløsning, og suppa er tykk uten at du har brukt mel.\n\n**Dette lærer suppa deg:** Linser jevner av seg selv, og én gryte passer nesten alle: Den er uten melk, egg, gluten og kjøtt når buljongen er det. Smaker den flatt? Prøv sitron før du prøver salt.",
    `### Klokka 19.50

Skålene er tomme, og Øyvind har spist tre porsjoner. Kaia øser den siste opp i en skål, setter den på tallerkenen med blå kant og legger to brødskiver ved siden av. Så bærer hun det ut i bislaget. Det er et lite, uoppvarmet rom mellom kjøkkenet og ytterdøra. Der står det et kjøleskap, en mikrobølgeovn og en vask.

Hun setter fatet i kjøleskapet og lukker døra til kjøkkenet. Ute laver snøen ned.`
  ], oppg: [
    { grad: 1, sp: "Hvilken skaleringsfaktor trenger du?\na) fra 4 til 8 porsjoner\nb) fra 4 til 2\nc) fra 4 til 10\nd) fra 2 til 7", svar: "a) 2  b) 0,5  c) 2,5  d) 3,5" },
    { grad: 2, sp: "Bruk tabellen over porsjoner. Dere er sju til middag. Hvor mye trenger dere?\na) pasta\nb) fisk\nc) poteter", svar: "a) 7 · 100 g = 700 g  b) 7 · 150 g = 1 050 g, omtrent 1 kg  c) 7 · 200 g = 1 400 g" },
    { grad: 3, sp: "Regn om mandagssuppa til 10 personer. Skriv alle mengdene slik at de er lette å måle.", svar: "Faktoren er 10 : 4 = 2,5. Linser 5 dl, tomater 2½ boks, gulrøtter 5 stk., løk 2½ stk. (bruk 2 store eller 3 små), olje 2½ ss, tomatpuré 2½ ss, spisskummen 2½ ts, vann 22,5 dl, buljong omtrent 4 terninger, sitronsaft 2½ ss. Tomatene kan rundes opp til 3 bokser, og da kan du ta litt mindre vann." },
    { grad: 4, sp: "En oppskrift på rundstykker gir 16 stykker av 735 g mel og gryn. Alle 40 skal ha to hver.\na) Hvor mange ganger må oppskriften lages?\nb) Hvor mange kilo mel og gryn blir det?\nc) Er 5 dl vann per oppskrift fortsatt riktig?", svar: "a) 80 : 16 = 5 ganger  b) 5 · 735 g = 3 675 g, altså knapt 3,7 kg  c) Ja, for hver oppskrift. Til sammen blir det 25 dl. Forholdet mellom mel og vann er det samme." },
    { grad: 5, sp: "Kjøkkenet har 30 dl linser, 12 bokser tomater, 40 gulrøtter og 14 løk. Hvor mange porsjoner mandagssuppe kan de lage? Hva tar slutt først, og hva kan de gjøre med det?", svar: "Linser: 30 : 2 = 15 oppskrifter. Tomater: 12. Gulrøtter: 20. Løk: 14. Tomatene setter grensen: 12 · 4 = 48 porsjoner. De kan bruke tomatpuré og litt mer vann, eller en suppe med færre tomater og mer gulrot, og da er det løken som stopper dem på 56.", linjer: 4 }
  ] }
  ],
  sam: ["Regn bakover fra spisetiden, og legg arbeidet inn i ventetiden.", "Hold rent, hold atskilt, varm nok (75 grader) og kjøl fort (høyst to timer framme).", "Fuktig varme gjør maten myk. Tørr varme over 140 grader gjør den brun.", "Skaleringsfaktoren er det du skal lage til, delt på det oppskriften er til. Gang mengdene, men ikke tiden og temperaturen.", "Sjekk alltid svaret mot det én person spiser."],
  samf: skarvora(1, 1)
}
]);
}
