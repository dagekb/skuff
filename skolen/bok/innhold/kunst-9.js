/* Kunst og håndverk 9: «Ikke søkt om». Ni små ting er festet med slangeklemmer rundt i Straumhamn. Ingen har søkt om lov, og kommunen vil ta dem ned tirsdag 1. juni 2027. Klasse 9C skal registrere dem først.
   Straumhamn, Valen Mekaniske, menneskene og de ni tingene er funnet på (det sier boka selv under «Slik bruker du boka»). Teknikkene, kunstverkene, årstallene i kunsthistorien, lovene og tallene er ekte (faktagrunnlaget, desember 2026).
   PERSONENE: 9C ved Straumhamn skole (Selina, Tarek, Åsne, Jostein), læreren Rønnaug Lyngmo, Kåre Myhre i teknisk etat, Margot Dahl (leder Åpent verksted fra desember 2026). Kommer først i 5C: Oddbjørg Kvamme, f. 1959, platearbeider ved Valen Mekaniske 1977–2011.
   GÅTEN: Hvem lager tingene, og hva er de til? Svaret kommer i 5C og 5D. Ikke røp det før, verken i tekst, figur, alt-tekst, ordliste, kapittelnavn, fasit eller baksidetekst.
   SVARET: Tingene er ikke laget for å ses på. De er veimerker for hånda. Oddbjørg Kvamme har mistet det meste av synet (ser forskjell på lys og mørke) og går hver torsdag fra Garverveien 3 til Åpent verksted i den gamle fabrikken Valen Mekaniske.
     Hver ting sier hvor hun er, og hvor langt det er til neste. Hun lager dem selv, i verkstedet, uten å se dem. Ni ulike materialer kjennes ulikt ut. Kommunen skrev «ingen funksjon» fordi alle så på dem, og ingen tok på dem.
   TABELLEN   nr | klassens navn | materiale | sted | funnet (alltid fredag, etter torsdagsåpent verksted) | hakk = titalls steg à 60 cm til neste | hva formen sier
     1 Taket        messingtråd   lyktestolpen ved Garverveien 3   fre 4.9.2026    7 (42 m)   hjemme: mønet på et hus
     2 Trekkspillet aluminium     rekkverket ved Garvertrappa      fre 18.9        4 (24 m)   fem rygger = fem trinn
     3 Hullet       stålplate     skiltstolpen ved gangfeltet      fre 2.10        9 (54 m)   åpningen: her går du over
     4 Pinnsvinet   spiker i tre  stolpen ved bakeriet             fre 23.10       5 (30 m)   hold avstand: stoler og skilt på fortauet
     5 Bølgen       kobber        nedløpsrøret på Fisketorget      fre 6.11       12 (72 m)   her begynner kaia, vannet er på høyre side
     6 Knuten       tau           rekkverket på kaia               fre 20.11       3 (18 m)   her slutter rekkverket
     7 Skjeen       smeltet plast porten til verftet               fre 4.12        8 (48 m)   håndtak: porten åpner innover
     8 Kinnet       brent leire   stolpen ved Valens hjørne        fre 22.1.2027   6 (36 m)   glatt på den ene siden, ru på den andre: sving til den ru
     9 V-en         lindetre      dørkarmen til Åpent verksted     fre 12.2.2027   ingen      framme. V som i Valen
     54 hakk = 540 steg = 324 m. Regnet over med skript. Midten sitter 88–93 cm over bakken: der hånda er når armen er litt bøyd.
   SPORENE: innledningen: ingen hull (slangeklemmer), alltid fredag. 1A baksiden er finest, fargen er ujevn. 1B laget for hånd; «bare Oddbjørg og båtfolket torsdager». 1C blankslitt øverst, hakk under. 1D tauet i to farger, reparert. 2A hva er de til? 2B plakaten får ikke svar.
     2C bokstaven er skåret dypere enn øyet trenger. 3A alle henger i 90 cm. 3B hakkene er avstander: det er en vei. 3C loggen: «Kvinne, grå jakke, stokk. Stopper ved 5. Ser ikke på den.» 4A hver ting har sin egen lyd. 4B lyset er av i metallrommet torsdager.
     4C avisa kalte dem kunst. 4D frottasjen viser det øyet ikke så. 4E maskinen gjetter ut fra bilder. 5B kommunens skjema: «Funksjon: ingen». 5C to ting tas ned mandag 10. mai, og torsdag 13. mai leter en hånd på en tom stolpe.
   DATOENE 2027: mandag 11.1 starter klassen · tirsdag 25.5 frist for uttalelse · tirsdag 1.6 møtet · torsdag 10.6 åpningen.
   Hjelperne deles gjennom BOKER["kunst-9"].v. Kapittel 1 står her, resten i kunst-9b.js … */
{
const S = "var(--ink)", ROD = "#b8432f", BLA = "#2f6f9f", GRONN = "#5f7d5b", GUL = "#d9a02e", GRA = "#8d929b", PAPIR = "#faf6ea", MESSING = "#d8b04a", KOBBER = "#c67a4a", STAL = "#c3c9ce", ALU = "#dfe3e6", TRE = "#dcb27a", LEIRE = "#c58a66", MORK = "#3f3a36";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 3, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 600, k = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.22)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 2.6) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const mm = (x1, y1, x2, y2, t, o = {}) => { const lodd = Math.abs(x1 - x2) < 1, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, k = o.f || BLA; return pil(mx, my, x1, y1, k, 1.8) + pil(mx, my, x2, y2, k, 1.8) + (lodd ? `<g transform="rotate(-90 ${rd(mx - 8)} ${rd(my)})">${TX(mx - 8, my, t, { s: o.s || 18, f: k, v: 700 })}</g>` : TX(mx, my + (o.under ? 21 : -8), t, { s: o.s || 18, f: k, v: 700 })); };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h) => svg.replace(/^[\s\S]*?<svg[^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`).replace(/<\/svg>[\s\S]*$/, "</svg>");
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
let nr = 0; const klipp = (form, inni) => { const i = "ku9" + (++nr).toString(36); return `<clipPath id="${i}">${form}</clipPath><g clip-path="url(#${i})">${inni}</g>`; };

/* ---------- De ni tingene ---------- midten i (0, 0), omtrent 120 brede. o.uten: uten stolpe og klemmer */
const klemme = y => R(-25, y - 5, 50, 10, "#e9ecee", 2, 1.8) + seri(5, i => strek(`M${-19 + i * 9} ${y - 3}l4 6`, GRA, 1.2)) + R(17, y - 8, 15, 16, "#aeb5ba", 2, 1.8) + strek(`M20 ${y - 4}l9 8`, S, 1.8);
const TING = [
  // 1 Taket: messingtråd
  () => strek("M-46 34V-6L0 -44L46 -6V34", "#7d5f18", 13) + strek("M-46 34V-6L0 -44L46 -6V34", MESSING, 9) + strek("M-46 14H46", "#7d5f18", 11) + strek("M-46 14H46", MESSING, 7) + [[-46, 14], [46, 14], [0, -44]].map(([x, y]) => E(x, y, 9, 8, "#c9c2ab", 1.6)).join(""),
  // 2 Trekkspillet: aluminium med fem rygger
  () => R(-48, -36, 96, 72, ALU, 8) + seri(5, i => P(`M${-42 + i * 18} 30V-30q5 -5 10 0V30Z`, i % 2 ? "#f4f6f7" : "#eef1f3", 1.8)),
  // 3 Hullet: stålplate
  () => R(-40, -40, 80, 80, STAL, 9) + C(0, 0, 17, "#fff") + strek("M-30 -22L-18 -33M-32 -8L-8 -32", "#eef1f3", 2.4),
  // 4 Pinnsvinet: spiker i trekloss
  () => R(-44, -30, 88, 62, "#b98650", 7) + strek("M-40 -12q30 -8 80 0M-40 14q36 8 80 -2", "#8a5f33", 1.8) + seri(4, r => seri(6, k => C(-34 + k * 13.6, -20 + r * 14, 4.2, "#8c9298", 1.4) + C(-35 + k * 13.6, -21.4 + r * 14, 1.3, "#e8ecee", 0))),
  // 5 Bølgen: kobberplate
  () => P("M-50 -34H50V34H-50Z", KOBBER) + seri(4, i => strek(`M-46 ${-20 + i * 14}q12 -11 24 0t24 0t24 0t20 -4`, "#8a4c28", 3.4) + strek(`M-46 ${-23 + i * 14}q12 -11 24 0t24 0t24 0t20 -4`, "#eab58d", 1.6)),
  // 6 Knuten: tau rundt rekkverket
  () => seri(6, i => P(`M-30 ${-38 + i * 13}q30 -12 60 0v11q-30 -12 -60 0Z`, i < 3 ? "#6f8f5e" : "#b05a45", 1.8) + seri(6, k => strek(`M${-22 + k * 9} ${-37 + i * 13 - 3}l5 7`, "#3f3a36", 1))) + C(2, 2, 17, "#b05a45", 2.2) + strek("M-9 -4q12 -8 22 2M-10 6q12 8 22 -2", MORK, 2) + strek("M12 16l20 26M4 18l6 30", "#6f8f5e", 7) + strek("M12 16l20 26M4 18l6 30", MORK, 1),
  // 7 Skjeen: smeltet plast
  () => P("M-46 -20q22 -26 44 -8q12 12 30 10q24 -4 24 14q0 20 -26 18q-22 -2 -36 10q-26 16 -40 -8q-8 -18 4 -36Z", "#d98c4a") + P("M-40 -8q18 -16 34 0q10 14 -6 22q-22 4 -28 -22Z", "#c7698a", 0) + P("M10 -4q20 -2 34 6q-10 10 -28 6Z", "#8a6b4a", 0) + P("M-20 -26q10 -6 18 2l-6 8Z", "#e7d27a", 0),
  // 8 Kinnet: brent leire, glatt til venstre og ru til høyre
  () => P("M-44 4q-4 -44 44 -44t44 44q-2 38 -44 38t-44 -38Z", LEIRE) + P("M-34 -4q2 -26 28 -28", "none", 3.4, "#efc7ab") + seri(26, i => C(8 + (i * 17) % 31, -28 + (i * 11) % 60, 1.6 + i % 3 * .5, "#8f5a3c", 0)),
  // 9 V-en: lindetre med dypt skåret bokstav
  () => R(-40, -46, 80, 92, "#ecd6a6", 6) + strek("M-34 -30q34 8 68 0M-34 34q34 -8 68 2", "#d0b178", 1.6) + P("M-28 -28h22l12 38l8 -38h16l-20 60h-14Z", "#a07a44") + P("M-28 -28h10l16 60h-6Z", "#6f5228", 0)
];
const TNAVN = ["Taket", "Trekkspillet", "Hullet", "Pinnsvinet", "Bølgen", "Knuten", "Skjeen", "Kinnet", "V-en"], TMAT = ["messingtråd", "aluminium", "stål", "spiker i tre", "kobber", "tau", "plast", "brent leire", "lindetre"];
const ting = (n, o = {}) => (o.uten ? "" : R(-16, -80, 32, 160, o.stolpe || "#6d747a", 0, 2) + strek("M-7 -80V80", "#a5acb1", 3)) + TING[n - 1]() + (o.uten || n === 6 ? "" : klemme(-58) + klemme(58));
const tingfig = (n, maks = 190) => fig(150, 170, G(75, 85, 1, ting(n)), `Ting nummer ${n}, laget av ${TMAT[n - 1]}, festet til en stolpe med to slangeklemmer`, maks);
// Undersiden: en smal kant med hakk
const hakk = (n, x, y, b = 180) => R(x, y, b, 34, "#d9d2c2", 4) + seri(n, i => { const X = x + b / 2 + (i - (n - 1) / 2) * 13; return P(`M${X - 4} ${y}h8l-4 13Z`, "#4d463c", 1.2); });

/* ---------- Felles blokker ---------- */
// Et helt arbeid: innkjøpsliste først, stegene som egne blokker, så vurderingen
const verksted = (n, navn, o) => ({ gjor: [`**Tid:** ${o.tid}`, `**Du trenger:** ${o.trenger}`, o.bytt && `**Har du det ikke:** ${o.bytt}`, o.trygt && `**Trygt:** ${o.trygt}`].filter(Boolean).join("\n\n"), navn: `Arbeid ${n}: ${navn}` });
const etter = (godt, galt, ditt) => ({ tab: [["Vurder", ""], ["Godt nok når", godt], ["Går det galt", galt], ["Gjør det til ditt", ditt]] });
const verk = (id, t, maks = 440, o = {}) => ({ f: F.kunstverk(id, { tittel: true, maks, ...o }), ...(t ? { t } : {}), stor: true });
const steg = (id, o = {}) => ({ f: F.teknikkark(id, { tekst: true, min: 165, ...o }), stor: true });
const skisse = (n, navn, tekst, f) => ({ gjor: tekst, navn: `Skissebok ${n}: ${navn}`, ...(f ? { f } : {}) });
const logg = (l, t) => ({ tab: [["Vi ser", "Vi tror", "Vi mangler"], ...l], t: t || "Fra registeret til 9C" });
const V = { S, ROD, BLA, GRONN, GUL, GRA, PAPIR, MESSING, KOBBER, STAL, ALU, TRE, LEIRE, MORK, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, klemme, TING, TNAVN, TMAT, ting, tingfig, hakk, verksted, etter, verk, steg, skisse, logg };

/* ---------- Forsiden ---------- ni ting i et rutenett, som et skjema, med stempel */
const forside = () => fig(1000, 680, klipp(`<rect width="1000" height="680" rx="10"/>`, R(0, 0, 1000, 680, "#dfe5e4", 0, 0) + seri(9, i => { const x = 30 + (i % 5) * 190 + (i > 4 ? 95 : 0), y = i > 4 ? 356 : 40; return R(x, y, 170, 284, "#fbfaf4", 4, 2.6, "#57646a") + klipp(`<rect x="${x + 2}" y="${y + 48}" width="166" height="234"/>`, R(x, y + 46, 170, 238, "#eef1ec", 0, 0) + G(x + 85, y + 166, 1.24, ting(i + 1, { stolpe: ["#4f5a60", "#7b858b", "#5f7a6a"][i % 3] }))) + strek(`M${x} ${y + 46}h170`, "#57646a", 2.4) + TX(x + 85, y + 34, `Nr. ${i + 1}`, { s: 26, f: "#2f3a3f", v: 700 }); })
  + G(770, 620, 1, R(-214, -50, 428, 84, "none", 8, 7, "#b8432f") + TX(0, 10, "IKKE SØKT OM", { s: 48, f: "#b8432f", v: 800, k: 'letter-spacing="3"' }), -6)), "Ni små gjenstander av ulike materialer, hver festet til en stolpe og satt opp i ruter med nummer fra 1 til 9. Over det hele er det stemplet: Ikke søkt om.");

/* ---------- Figurer til innledningen og kapittel 1 ---------- */
const skjema = () => fig(640, 470, R(4, 4, 632, 460, "#fdfcf6", 3, 2.4) + TX(30, 44, "STRAUMHAMN KOMMUNE · TEKNISK ETAT", { s: 20, a: "start", v: 700 }) + TX(30, 74, "Uautoriserte gjenstander i sentrum", { s: 20, a: "start", v: 500 }) + strek("M30 90H610", S, 1.6)
  + [["Nr.", "Sted", "Meldt inn"], ["1", "Lyktestolpe, Garverveien 3", "fre. 4. sept."], ["2", "Rekkverk, Garvertrappa", "fre. 18. sept."], ["3", "Skiltstolpe ved gangfeltet", "fre. 2. okt."], ["4", "Stolpe utenfor bakeriet", "fre. 23. okt."], ["5", "Nedløpsrør, Fisketorget", "fre. 6. nov."], ["6", "Rekkverk på kaia", "fre. 20. nov."], ["7", "Port til verftet", "fre. 4. des."]].map((r, i) => TX(34, 122 + i * 32, r[0], { s: 19, a: "start", v: i ? 500 : 700 }) + TX(92, 122 + i * 32, r[1], { s: 19, a: "start", v: i ? 500 : 700 }) + TX(450, 122 + i * 32, r[2], { s: 19, a: "start", v: i ? 500 : 700 })).join("")
  + strek("M30 364H610", S, 1.6) + TX(34, 394, "Eier: ukjent", { s: 19, a: "start", v: 500 }) + TX(254, 394, "Skade på feste: ingen (slangeklemmer)", { s: 19, a: "start", v: 500 }) + TX(34, 422, "Søknad: ikke søkt om", { s: 19, a: "start", v: 500 }) + TX(254, 422, "Funksjon: ingen", { s: 19, a: "start", v: 500 }) + TX(34, 450, "Fjernes 1. juni 2027", { s: 19, a: "start", v: 700, f: ROD }), "Et skjema fra teknisk etat med sju gjenstander, stedet de sitter, og datoen de ble meldt inn. Nederst står det: Eier ukjent, ingen skade på feste, ikke søkt om, funksjon ingen, fjernes 1. juni 2027.", 640);
const rekke = (fra, til, ord) => fig((til - fra + 1) * 158, 206, seri(til - fra + 1, i => G(79 + i * 158, 82, .92, ting(fra + i)) + TX(79 + i * 158, 186, `${fra + i} ${ord ? TNAVN[fra + i - 1] : ""}`, { s: 19 })), `Ting nummer ${fra} til ${til} på rad, av ${TMAT.slice(fra - 1, til).join(", ")}.`, (til - fra + 1) * 158);
// Loddeskjøten sett forfra og bakfra
const forbak = () => fig(620, 236, R(10, 10, 290, 176, "#eef1ec", 6, 1.6, GRA) + R(320, 10, 290, 176, "#eef1ec", 6, 1.6, GRA) + strek("M40 98H270M155 98V30", "#7d5f18", 25) + strek("M40 98H270M155 98V30", MESSING, 20) + P("M126 82q8 -18 30 -14q30 -4 32 16q8 20 -10 28q-30 12 -46 0q-14 -12 -6 -30Z", "#cfc8b4", 2) + P("M128 84q-16 26 -10 40l10 -4Z", "#5f6f52", 0) + strek("M60 90l30 14M210 92l34 10M76 104l22 -10", "#7d5f18", 1.6)
  + strek("M350 98H580M465 98V30", "#7d5f18", 25) + strek("M350 98H580M465 98V30", MESSING, 20) + P("M448 86q17 -10 34 0q14 12 0 24q-17 8 -34 0q-14 -12 0 -24Z", "#dcd6c4", 1.4) + strek("M362 92H440M490 92H566", "#f3dc9a", 4) + TX(155, 216, "siden vi ser", { s: 20 }) + TX(465, 216, "siden mot stolpen", { s: 20 }), "Den samme loddeskjøten fra to sider. Siden som vender ut, har ujevn farge, flekker og riper. Siden som vender mot stolpen, er jevn og glatt.", 620);
const plasttall = () => fig(640, 150, [["1", "PET", "flasker"], ["2", "HDPE", "korker, kanner"], ["3", "PVC", "aldri varme"], ["4", "LDPE", "poser"], ["5", "PP", "bokser"], ["6", "PS", "begre"]].map(([n, a, b], i) => G(54 + i * 106, 0, 1, P("M0 8L34 66H-34Z", n === "3" ? "#f2d6cf" : "#fff", 4, n === "3" ? ROD : S) + TX(0, 54, n, { s: 26, v: 700 }) + TX(0, 96, a, { s: 20, v: 700 }) + TX(0, 122, b.split(" ").join(b.length > 10 ? "\n" : " "), { s: 17, v: 500 }))).join(""), "Seks trekanter med tall: 1 PET, flasker. 2 HDPE, korker og kanner. 3 PVC, skal aldri varmes. 4 LDPE, poser. 5 PP, matbokser. 6 PS, engangsbegre.", 640);
// Trådfigur av én strek: en katt på en kloss
const traadfigur = () => fig(620, 250, G(10, 14, 1, R(0, 0, 180, 176, "#fff", 4, 1.8) + strek("M20 150q30 -8 26 -46q-18 -26 -6 -52l14 16h26l14 -16q14 26 -4 50q34 6 40 48q30 4 24 -40q-4 -16 10 -14", S, 3.4) + TX(90, 206, "1 Én strek på papir", { s: 18 })) + G(214, 14, 1, R(0, 0, 180, 176, "#fff", 4, 1.8) + strek("M20 150q30 -8 26 -46q-18 -26 -6 -52l14 16h26l14 -16q14 26 -4 50q34 6 40 48q30 4 24 -40q-4 -16 10 -14", BLA, 7, 'opacity=".45"') + strek("M20 150q30 -8 26 -46q-18 -26 -6 -52l14 16h26", "#7d5f18", 3) + C(92, 68, 5, ROD, 0) + TX(90, 206, "2 Snor langs streken", { s: 18 })) + G(418, 14, 1, R(0, 0, 190, 176, "#fff", 4, 1.8) + strek("M36 132q24 -8 20 -36q-16 -22 -6 -44l12 14h22l12 -14q12 22 -4 42q30 6 36 40q26 4 20 -34q-4 -14 9 -12", "#7d5f18", 5) + R(26, 132, 140, 26, TRE, 3) + TX(95, 206, "3 Tråd, ned i klossen", { s: 18 })), "Tre steg: en katt tegnet med én sammenhengende strek, en snor lagt langs streken for å måle lengden, og den samme formen i metalltråd festet ned i en trekloss.", 620);
// Punktbilde og vektor: den samme buen forstørret
const vektor = () => fig(640, 214, R(14, 10, 170, 160, "#fff", 3, 1.6, GRA) + strek("M84 104q0 -28 28 -28", MORK, 7) + TX(99, 200, "liten", { s: 19 }) + pil(196, 90, 222, 90)
  + R(234, 10, 190, 160, "#fff", 3, 1.6, GRA) + [[0, 6], [0, 5], [0, 4], [1, 4], [1, 3], [2, 3], [2, 2], [3, 2], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1]].map(([x, y]) => R(250 + x * 20, 20 + y * 20, 20, 20, MORK, 0, 1, "#fff")).join("") + TX(329, 200, "punktbilde", { s: 19 })
  + R(444, 10, 182, 160, "#fff", 3, 1.6, GRA) + strek("M466 158q0 -112 142 -112", MORK, 18) + strek("M466 158V46H608", BLA, 1.8, 'stroke-dasharray="6 5"') + R(460, 152, 12, 12, "#fff", 0, 2.4, BLA) + R(602, 40, 12, 12, "#fff", 0, 2.4, BLA) + C(466, 46, 6, BLA, 0) + TX(535, 200, "vektor", { s: 19 }), "En liten bue til venstre. I midten er den forstørret som punktbilde og er blitt en trapp av firkanter. Til høyre er den forstørret som vektor og er en jevn bue mellom to punkter med et styrepunkt.", 640);
Object.assign(V, { skjema, rekke, forbak });

const ORD = {
  "assemblage": "skulptur satt sammen av ting som finnes fra før",
  "avkapp": "det som blir igjen av materialet når delene er skåret ut",
  "demontere": "å ta fra hverandre uten å ødelegge",
  "grønnvasking": "å få noe til å virke mer miljøvennlig enn det er",
  "korrosjon": "at metall reagerer med luft og vann, for eksempel rust",
  "laghøyde": "hvor tykt hvert lag i et 3D-trykk er",
  "land art": "kunst laget i og av landskapet",
  "negativ form": "form der det som skal stikke ut, er en fordypning",
  "performance": "kunst der en handling er selve verket",
  "planlagt foreldelse": "at noe er laget slik at det må byttes ut tidligere enn nødvendig",
  "sokkel": "det en skulptur står på",
  "tetthet": "hvor mye én kubikkcentimeter av et stoff veier",
  "vektorfil": "tegning lagret som linjer med mål, ikke som ruter med farge",
  "verdiperspektiv": "at den viktigste personen er tegnet størst",
  "ergonomi": "å tilpasse ting til kroppen som skal bruke dem",
  "brukskunst": "ting som er laget både for å brukes og for å ses",
  "serieproduksjon": "å lage mange like etter samme oppskrift",
  "designvern": "enerett til utseendet på et produkt i en viss tid",
  "logo": "fast merke for en bedrift eller en gruppe",
  "visuell identitet": "farger, skrifter og former som alltid går igjen hos samme avsender",
  "infografikk": "bilde som forklarer opplysninger eller tall",
  "manipulerende design": "utforming som lurer deg til å gjøre noe du ikke ville",
  "målgruppe": "de du lager noe for",
  "versaler": "store bokstaver",
  "minuskler": "små bokstaver",
  "monogram": "merke laget av forbokstaver",
  "fugleperspektiv": "sett ovenfra",
  "froskeperspektiv": "sett nedenfra",
  "luftperspektiv": "at det som er langt borte, blir lysere, blåere og mindre skarpt",
  "forkortning": "at noe som peker mot deg, ser kortere ut enn det er",
  "plantegning": "bygning sett ovenfra, som om taket var løftet av",
  "fasade": "en side av en bygning sett rett forfra",
  "situasjonsplan": "tegning som viser hvor bygningen ligger på tomta",
  "kotelinje": "strek på et kart mellom punkter som ligger like høyt",
  "volumstudie": "enkel modell som bare viser størrelser og mellomrom",
  "stedsidentitet": "det som gjør at et sted er akkurat dette stedet",
  "panorering": "at kameraet svinger sidelengs mens det står på samme sted",
  "tilting": "at kameraet vippes opp eller ned",
  "kryssklipping": "å klippe fram og tilbake mellom to ting som skjer samtidig",
  "kontinuitet": "at klær, ting og lys er like fra bilde til bilde",
  "mikrokontroller": "liten datamaskin som styrer én ting",
  "grenseverdi": "tallet der et program bytter fra én handling til en annen",
  "generativ kunst": "kunst der kunstneren lager regler, og regelen lager bildet",
  "retusjere": "å endre et bilde etter at det er tatt",
  "kontekst": "alt rundt et bilde som er med på å bestemme hva det betyr",
  "satire": "å bruke humor og overdrivelse til å kritisere",
  "paradoks": "noe som motsier seg selv og likevel virker sant",
  "assosiasjon": "det som dukker opp i hodet når du tenker på noe annet",
  "treningsdata": "bildene og tekstene en modell har lært av",
  "samtykke": "å si ja fritt, og vite hva du sier ja til",
  "metafor": "å la en ting stå for noe annet",
  "aksjon": "handling som skal få folk til å reagere",
  "antikrigskunst": "kunst som viser hva krig gjør med mennesker",
  "dokumentarfoto": "bilde av noe som faktisk skjedde, uten at det er stilt opp",
  "sensur": "at noen med makt stanser det du vil vise eller si",
  "ytringsfrihet": "retten til å si, skrive og vise det du mener",
  "proveniens": "historien om hvem som har eid en ting, og hvor den har vært",
  "restaurere": "å sette i stand noe gammelt og ta vare på det som er ekte",
  "nasjonalromantikk": "retning på 1800-tallet som dyrket landskap, bondeliv og norsk historie",
  "alter ego": "en figur en kunstner går inn i som et annet jeg",
  "iscenesettelse": "å bygge opp og stille ut noe foran kamera",
  "kanon": "de verkene og kunstnerne som alltid blir nevnt",
  "iterasjon": "én runde med å lage, prøve og forbedre",
  "portefølje": "samling av arbeider som viser hva du kan",
  "problemstilling": "spørsmålet et arbeid skal svare på",
  "aksonometri": "romtegning der parallelle linjer forblir parallelle",
  "antikva": "skrift med små føtter på enden av strekene",
  "attributt": "ting i et bilde som forteller hvem personen er",
  "avstiver": "skrå del som hindrer at en konstruksjon blir skjev",
  "collage": "bilde limt sammen av biter",
  "deepfake": "falskt opptak av en ekte person, laget med kunstig intelligens",
  "duodji": "nordsamisk ord for samisk håndverk",
  "dáidda": "nordsamisk ord for kunst",
  "forsvinningspunkt": "punktet der linjer som går innover i et bilde, ser ut til å møtes",
  "fornorsking": "politikk som presset samer og kvener til å gi opp språk og kultur",
  "frottage": "avtrykk du får når du gnir med blyant på papir som ligger over en struktur",
  "funksjonalisme": "stil der bruken skal bestemme formen",
  "gjæring": "skjøt der to deler er skåret i 45 grader",
  "grotesk": "skrift uten seriffer",
  "grunnlinje": "linja bokstavene står på",
  "hierarki": "rekkefølgen øyet leser delene i",
  "installasjon": "kunstverk som fyller et sted eller et rom",
  "interaktiv": "som svarer på det publikum gjør",
  "kerning": "å justere avstanden mellom to og to bokstaver",
  "konnotasjon": "det et bilde får deg til å tenke på",
  "denotasjon": "det du faktisk ser i et bilde",
  "kulturarv": "det en gruppe fører videre fra dem som var før",
  "ledetekst": "teksten du skriver for å få et bilde fra en bildemodell",
  "legering": "blanding av et metall og ett eller flere andre stoffer",
  "lodde": "å binde metaller med et annet metall som smelter lettere",
  "medvirkning": "å få være med og påvirke en avgjørelse",
  "motreklame": "bilde som bruker reklamens egne grep mot den",
  "målkonflikt": "når to gode ønsker ikke kan oppfylles samtidig",
  "overheng": "del av et 3D-trykk som stikker ut uten noe under seg",
  "prege": "å trykke former inn i tynt metall",
  "rapport": "den delen av et mønster som gjentas",
  "redesign": "å bygge om noe til noe nytt",
  "relieff": "form som stikker opp fra en flate",
  "rutenett": "usynlige linjer som bestemmer hvor tekst og bilde skal stå",
  "sashiko": "japansk søm med jevne forsting, brukt til å styrke og lappe klær",
  "seriff": "liten fot på enden av en strek i en bokstav",
  "skjevhet": "at noe er vist oftere eller sjeldnere enn det burde",
  "snittbredde": "hvor bredt spor en laserkutter eller sag tar bort",
  "stedsspesifikk": "laget for akkurat ett sted",
  "stereotypi": "forenklet forestilling om en hel gruppe",
  "stop motion": "film laget av stillbilder der noe flyttes litt for hvert bilde",
  "storyboard": "tegnet plan for en film, rute for rute",
  "surrealisme": "retning i kunsten som brukte drømmer og tilfeldigheter",
  "termoplast": "plast som blir myk når den varmes, og kan formes på nytt",
  "tomrom": "det som er mellom og rundt formene",
  "universell utforming": "at hovedløsningen kan brukes av flest mulig",
  "x-høyde": "høyden på små bokstaver uten overlengde, som x og o"
};

bok("kunst-9", { navn: "Kunst og håndverk 9", under: "Ikke søkt om", fag: ["kunst"], trinn: 9, sett: ["kunst-10"], tegn: ["kunst", "handverk", "design", "kunstverk"], forside,
  om: "Ni små ting har dukket opp i Straumhamn. En tak-form av messing, en plate med hull, en kloss full av spiker. De er festet med slangeklemmer, ingen har søkt om lov, og teknisk etat har en dato i kalenderen: Tirsdag 1. juni skal de ned.\n\n9C får i oppdrag å registrere dem først. For å beskrive en ting må du vite hvordan den er laget, og for å vite det må du lage noe selv.\n\nBoka har tjue arbeider fra idé til ferdig, i metall, papp, gips, tekstil, tre, trykk og film. Den har et tegnekurs, over førti ekte kunstverk og en oppslagsdel til verkstedet. Og en rubrikk i et skjema der noen har skrevet noe som må undersøkes.",
  ord: ORD
}, () => [
{ navn: "Materialer og maskiner", laer: ["å bøye, prege og lodde metall, og kjenne igjen ulike slags plast", "å gjøre en tegning klar for en maskin, og finne feilen før maskinen gjør den", "å bygge, ta bort og støpe form, og lyssette den", "å gjøre om noe som er i veien, til noe som blir brukt", "å flette, knytte og male i lag"],
  inn: [
    `Mandag 11. januar har Rønnaug Lyngmo skrevet to ord på tavla: *Ikke søkt om*. Under henger et skjema hun har fått på e-post fra teknisk etat.`,
    { f: skjema(), stor: true },
    `«Alle i byen har gått forbi dem», sier hun. «Noen har kanskje sett dem. Kåre Myhre i teknisk etat har skrudd løs den første for å se om den satte merker i stolpen. Det gjorde den ikke. Så skrudde han den på igjen, og det synes jeg er litt fint gjort.»

    Kåre har likevel en jobb. Det som henger på kommunens stolper, skal noen ha ansvar for. Ingen har meldt seg. Tirsdag 1. juni er det møte, og da blir tingene tatt ned hvis ikke noen finner en grunn til å la dem henge.

    Før det skal alt registreres, og det er her 9C kommer inn. Hver ting skal få et ark med mål, materiale, teknikk, tegning og bilde. Som på et museum. Rønnaug har til og med kjøpt en pakke hvite bomullshansker, for fett fra fingrene setter seg i metallet. «Dere har dem på hver gang dere tar i en av tingene», sier hun.`,
    { f: rekke(1, 4), stor: true }, { f: rekke(5, 7), t: "De sju tingene slik de henger i januar. Ingen er bredere enn en hånd.", stor: true },
    `Klassen går runden første dag. Det tar tjue minutter, alle fryser, og de hvite hanskene er grå før de er ved kaia. Tarek skriver navn på tingene, for «nummer 4» sier ingenting om en kloss full av spikerhoder. De blir hetende Taket, Trekkspillet, Hullet, Pinnsvinet, Bølgen, Knuten og Skjeen.

    Åsne blar i skjemaet på vei tilbake. «Alle ble meldt inn på en fredag», sier hun.

    «Da er det noen som har fri på fredager», sier Jostein.

    «Eller på torsdager», sier Selina.`,
    { tenk: "Se på skjemaet en gang til. Hvilke av opplysningene er noe kommunen *har undersøkt*, og hvilke er noe den bare *har antatt*? Skriv svaret ditt på første side i skisseboka. Du skal bruke det i mai.", svar: "Undersøkt: stedene, datoene de ble meldt inn, og at festet ikke gjør skade, for Kåre skrudde løs en av dem. «Eier: ukjent» betyr at ingen har meldt seg. «Søknad: ikke søkt om» kan sjekkes i arkivet. «Funksjon: ingen» er derimot en antakelse. Skjemaet sier ikke hvem som har spurt, eller hva de har prøvd." },
    { regel: `Boka følger 9C fra januar til juni. **Straumhamn, de ni tingene og menneskene som snakker, er funnet på.** Kunstverkene, teknikkene, lovene og tallene er ekte.

    De store arbeidene er nummerert fra 1 til 20. Ingen rekker alle. Velg sammen med læreren, og gjør heller få grundig enn mange halvveis. «Skissebok 1–9» er et tegnekurs som bygger på seg selv. Ta øvelsene i rekkefølge.

    Boka virker i svart-hvitt. Står det «trenger farge», må du se siden i farger. Kapittel 6 er til å slå opp i mens hendene er opptatt.

    Maskiner og skarpt verktøy bruker du der du har fått opplæring og læreren sier ja. En bok kan forklare, men den ser ikke hvor fingrene dine er.`, navn: "Slik bruker du boka" }
  ],
  del: [
    { navn: "Metall og plast", ferd: ["kh9-hardt"], antall: [1, 1, 1, 1, 1], inn: [
      `Nummer 1, Taket, er bøyd av en messingstang så tykk som en blyant. Jostein får låne den inn i klasserommet, med kvittering. Han tar på de hvite hanskene og snur den. Så snur han den tilbake.

      «Den er finest på feil side», sier han.`,
      { f: forbak(), t: "Skjøten på Taket, sett fra gata og fra stolpen", stor: true },
      `Han har rett. På siden som vender ut, er tinnet klattete, og messingen har fått flekker av varmen. Det bryr de fleste seg om når de skal vise fram noe. På baksiden, som ingen ser, er skjøten glatt som en perle, og hver kant er filt rund.`,
      `### Metall som gir etter
      Metall kan bøyes, valses og hamres fordi atomene kan gli forbi hverandre uten å slippe taket. Et stoff som tåler det, kalles **duktilt**. Glass er det motsatte: Det er **sprøtt** og knekker uten å bøye seg først.

      Bøyer du en ståltråd fram og tilbake på samme sted, blir den hardere for hver gang, helt til den ryker. Derfor planlegger du en bøy før du lager den. Du har omtrent ett forsøk, og et halvt til å rette opp.`,
      { tab: [["Metall", "Kjennetegn", "Brukes fordi"], ["kobber", "rødbrunt, mykt, blir grønt ute", "leder strøm og varme godt"], ["aluminium", "lyst, svært lett", "veier en tredel av stål"], ["stål", "jern med litt karbon", "er sterkt og billig, men ruster"], ["messing", "kobber og sink, gult", "er lett å frese, bore og lodde"], ["bronse", "kobber og tinn, brunt", "flyter godt ut i støpeformer"]], t: "Messing, bronse og stål er **legeringer**, altså blandinger." },
      { f: F.kunstverk("nataraja", { tittel: true, maks: 340 }), side: true },
      `Bronse har vært brukt til skulptur i flere tusen år. Den dansende Shiva ble støpt i Sør-India på 1000-tallet. Metallet ble helt flytende inn i en form av leire. Se på armene: Fire tynne armer og et løftet bein som bare holdes på plass i den ene enden. I stein ville de knekt. I bronse kan de stå fritt ut i lufta.

      Å se på et materiale er å spørre: Hva kan dette som de andre ikke kan?`,
      `### Tre ting du kan undersøke
      **Tetthet** er hvor mye én kubikkcentimeter veier. **Smeltepunktet** er temperaturen der metallet går fra fast til flytende. Begge er faste for et rent metall, så med en vekt og en linjal kan du ofte finne ut hva noe er laget av, uten å spørre noen.`,
      { tab: [["Metall", "Tetthet", "Smelter ved omtrent"], ["aluminium", "2,7 g/cm³", "660 °C"], ["stål", "7,8 g/cm³", "1500 °C"], ["messing", "8,5 g/cm³", "900 °C"], ["kobber", "8,9 g/cm³", "1085 °C"], ["tinn", "7,3 g/cm³", "232 °C"]], t: "Tall for legeringene varierer litt med blandingen." },
      { eks: "En malt plate er 10 cm lang, 6 cm bred og 0,3 cm tykk. Den veier 140 g. Er den av stål eller aluminium?", los: ["Volumet: 10 · 6 · 0,3 = 18 cm³.", "Stål: 18 · 7,8 ≈ 140 g.", "Aluminium: 18 · 2,7 ≈ 49 g.", "Plata er av stål. Du trengte ikke skrape av malingen."] },
      `Den tredje tingen er **korrosjon**: Metallet reagerer med luft og vann. Jern ruster, og rusten slipper vannet videre inn, så det fortsetter til det ikke er mer igjen. På kobber og aluminium blir det øverste laget tett og stopper resten. Det grønne på et gammelt kobbertak kalles *irr*, og det er grunnen til at taket er gammelt. Stål som skal stå ute, må derfor males, oljes eller få et lag sink.`,
      `### Bøye tråd
      Tråden får den formen den bøyes rundt. Vil du ha en jevn bue, bøyer du rundt en penn. Vil du ha et skarpt hjørne, bruker du kanten på en flattang.`,
      steg("staaltraad", { fra: 1, til: 4 }),
      { regel: `**Hold i begge endene når du klipper.** Den korte biten kan ellers fly gjennom rommet i stor fart. Vernebriller på alle som sitter ved bordet, ikke bare på den som klipper.

      Brett inn trådendene til en liten løkke med en gang. En ende som stikker opp fra et bord, er i øyehøyde når noen bøyer seg ned.`, navn: "Tråd spretter" },
      `### Prege folie
      Nummer 5, Bølgen, er en kobberplate der bølgene stikker opp. Den er **preget**: Noen har lagt plata på et mykt underlag og presset bølgene inn fra baksiden med en butt pinne. Metallfolie til hobbybruk er tynn nok til at du kan gjøre det samme med en strikkepinne.`,
      steg("folie", { fra: 1, til: 3 }),
      `### Lodde
      Når du **lodder**, binder du to metaller sammen med et tredje som smelter lettere. Rent tinn smelter ved 232 grader, og blyfritt loddetinn litt før, fordi det er en legering. Kobber og messing er fortsatt helt faste da. Hemmeligheten er å varme *delene*, ikke tinnet. Er de varme nok, suges tinnet inn mellom dem.`,
      steg("lodde", { fra: 1, til: 4 }),
      { feil: "Å smelte tinn på bolten og dryppe det ned på skjøten. Tinnet stivner som en ball på kaldt metall og løsner når du drar i det.", rett: "Hold bolten mot begge delene i noen sekunder. Ta tinnet bort til delene, ikke til bolten. Blir overflaten blank og tynn i kantene, har det festet." },
      { regel: `Loddebolten er over 300 grader og ser ut akkurat som når den er kald. Den skal alltid stå i stativet. Bruk **blyfritt tinn og avsug**, så du slipper å puste inn røyken fra flussmiddelet. Vask hendene etterpå. Du lodder sammen med læreren.

      Har du brent deg: 20 minutter under lunkent, rennende vann.`, navn: "Varmt metall ser kaldt ut" },
      `### Plast er ikke ett stoff
      Nummer 7, Skjeen, er oransje, rosa og brun på en gang. Fargene ligger i striper, som når du rører for lite i en kakerøre. Den er smeltet av korker.

      **Termoplast** blir myk når den varmes, og kan formes om igjen. Kasserte korker, kanner og bokser er termoplast. **Herdeplast** stivner for godt, som epoksylim. Varmer du den, blir den brent, ikke myk. Tallet i trekanten forteller hvilken plast det er.`,
      { f: plasttall(), stor: true },
      { regel: `Tall **3, PVC**, og plast du ikke vet hva er, skal aldri varmes. Gassen er giftig. Skal dere smelte korker (2 eller 5), gjør dere det sammen med læreren, i en ovn med styrt temperatur og avsug, aldri på komfyren hjemme.`, navn: "Vet du ikke hva det er, varmer du det ikke" },
      `Å smelte om brukt aluminium krever omtrent fem prosent av energien det tar å lage ny. Det er en god grunn til å levere bokser og rester for seg. En god grunn til å bruke tingen lenger er at da trenger du null prosent.`,
      verksted(1, "En figur av én strek", { tid: "45 minutter til en time", trenger: "1 meter myk metalltråd, 1,5–2 mm tykk (aluminium eller glødet ståltråd), snor, blyant, avbitertang, flattang, trekloss omtrent 6 × 4 × 2 cm, bor i samme tykkelse som tråden.", bytt: "To tynne tråder tvunnet sammen blir stive nok. Klossen kan være en kork eller en klump leire.", trygt: "Vernebriller. Hold i begge ender når du klipper. Klossen er spent fast når du borer." }),
      { f: traadfigur(), stor: true },
      `1. Tegn et dyr, en hånd eller et ansikt med **én strek** uten å løfte blyanten. Prøv fem ganger. Streken kan krysse seg selv, men ikke stoppe.
      2. Velg den der streken forteller mest med minst. Legg snora langs hele streken, og mål den. Er den lengre enn 90 cm, tegner du mindre. Du trenger 5 cm i hver ende til festet.
      3. Rull ut tråden, og rett den mot bordkanten. Klipp den ikke.
      4. Bøy fra midten og utover, og legg tråden på tegningen etter hver bøy. Runde former bøyer du rundt en penn, skarpe med flattanga.
      5. Reis figuren. Vri noen av delene ut av flaten: et øre fram, halen bak. Nå har streken blitt en skulptur.
      6. Bor to hull i klossen, omtrent 1 cm dype, og stikk endene ned.`,
      etter("figuren står, og noen som går rundt den, kan si hva det er fra minst to sider", "Blir buen knudrete, gni tråden mellom to tresklosser før du bøyer på nytt. Faller den, er klossen for lett eller tyngden utenfor den", "Flytt en lampe, og tegn skyggen den kaster. Er skyggen bedre enn figuren, er det skyggen du skal stille ut"),
      logg([["Baksiden er penere enn framsiden.", "Den er montert feil vei?", "Er de andre også slik?"], ["Alle kanter er filt runde.", "Noen er redd for at folk skal skade seg.", "Hvem skulle ta på dem?"], ["Sju ting, sju materialer.", "Noen viser hva de kan.", "Hvorfor aldri to like?"]])
    ], oppg: [
      { grad: 1, sp: "Hvorfor kan du lodde messing med tinn uten at messingen mister formen?", svar: "Tinnet smelter rundt 230 grader. Messing smelter først rundt 900 grader, så den er fortsatt helt fast." },
      { grad: 1, sp: "Hvilke to metaller er messing laget av?", svar: "Kobber og sink." },
      { grad: 2, sp: "Du finner tre plastbiter med tallene 2, 3 og 5. Hvilken må aldri varmes, og hvorfor?", svar: "Tall 3, som er PVC. Den gir fra seg giftig gass når den varmes." },
      { grad: 3, sp: "Loddetinnet ligger som en rund ball på skjøten. Hva har skjedd, og hvordan retter du det?", svar: "Delene var for kalde, så tinnet stivnet før det fløt ut. Varm begge delene med bolten til tinnet smelter igjen og flyter ut. Eventuelt fjerner du ballen, renser og begynner på nytt." },
      { grad: 4, sp: "Den dansende Shiva står på ett bein med fire armer ut i lufta. Forklar hvorfor bronse passer bedre til den formen enn stein.", svar: "Bronse er seig og tåler å bli dratt i, så tynne deler kan stikke ut uten støtte. Stein er sprø og tung. En tynn steinarm ville knekt av sin egen vekt eller ved det første støtet." },
      { grad: 5, sp: "Jostein skriver: «Den er montert feil vei.» Gi én annen forklaring på at baksiden er finere enn framsiden, og si hvordan klassen kan undersøke hvilken forklaring som er best.", svar: "For eksempel: Den som lagde den, var mest opptatt av at festet satt godt mot stolpen. Kanskje var baksiden det siste som ble gjort, da hånda var blitt varm. De kan se på de andre tingene: Er baksiden finest på alle, er det neppe en feil. Et godt svar har en forklaring som kan vise seg å være gal." }
    ] },

    { navn: "Digitale maskiner", ferd: ["kh9-fabrikk"], antall: [1, 1, 2, 2, 1], inn: [
      `«Er de laget på Åpent verksted?» spør Tarek. Verkstedet ligger i den gamle fabrikken Valen Mekaniske, og alle over 13 år kan komme dit på torsdager. Der er det laserkutter, 3D-skriver og broderimaskin i det ene rommet, og metall og tre i det andre.

      Margot Dahl har ledet det siden desember. Hun åpner loggen på maskinene. Laserkutteren har skåret navneskilt og juletrepynt. 3D-skriveren har laget kroker. «Ingenting som ligner», sier hun. «Og på torsdager er det mest båtfolk her, og Oddbjørg. Noen kunstnere har jeg ikke sett.»`,
      { rad: [{ f: fig(300, 200, R(6, 6, 288, 150, STAL, 4, 2.2) + C(92, 82, 44, "#fff", 2.4) + C(212, 82, 44, "#fff", 2.4) + seri(18, i => { const a = i * 20 * Math.PI / 180; return strek(`M${rd(92 + 44 * Math.cos(a))} ${rd(82 + 44 * Math.sin(a))}l${rd(5 * Math.cos(a + .8))} ${rd(5 * Math.sin(a + .8))}`, S, 1.6); }) + strek("M160 14l-20 8M260 130l18 12M40 140l14 8", GRA, 1.6) + TX(92, 186, "boret og filt", { s: 19 }) + TX(212, 186, "maskinskåret", { s: 19 }), "To hull i en stålplate. Det venstre har små filemerker rundt kanten, det høyre har helt jevn kant."), t: "Hullet i nummer 3 og et hull fra laserkutteren" }], t: "" },
      `Tingene er altså laget for hånd. Men klassen er der likevel, og maskinene står på.`,
      `### Fila bestemmer
      En digital maskin gjør nøyaktig det tegningen sier, også når tegningen er dum. Feilen må derfor finnes før du starter. Alle de tre maskinene går gjennom de samme fem stegene: tegne, sjekke mål og enhet, velge innstillinger, prøve på en rest, og så lage.`,
      `Tegningen må også være av riktig slag. Et foto er bygd av ruter med hver sin farge og kalles et **punktbilde**. En **vektorfil** er noe annet: Den husker *linjer* som mål og retninger. «Gå fra her til hit, i denne buen.» Bare en slik fil kan fortelle en laser hvor den skal kjøre, og den er like skarp enten figuren er som et frimerke eller en låvedør. Filnavnet slutter ofte på *svg* eller *dxf*.`,
      { f: vektor(), t: "Den samme buen, gjort tolv ganger større. Punktbildet blir en trapp.", stor: true },
      { rad: [{ f: F.bilde("laserkutter", { navn: false }), t: "**Laserkutteren** brenner seg gjennom plater med lys." }, { f: F.bilde("skriver3d", { navn: false }), t: "**3D-skriveren** bygger opp av smeltet plast, lag for lag." }, { f: F.bilde("broderimaskin", { navn: false }), t: "**Broderimaskinen** flytter stoffet under en nål som står på samme sted." }] },
      { tab: [["Maskin", "Trenger", "Vanlig feil"], ["laserkutter", "strektegning (vektor)", "tynne deler brenner opp"], ["3D-skriver", "tett 3D-form", "overheng uten støtte"], ["broderi", "få, lukkede former", "stoffet rynker seg"]], t: "Tre maskiner, tre slags filer" },
      `### Laser: strålen har bredde
      Laseren fjerner en smal stripe materiale. Den kalles **snittbredden** og er ofte 0,1–0,3 mm. Det høres lite ut. Men to deler som skal sitte fast i hverandre, merker det godt. Plata er heller ikke alltid så tykk som det står på den. Finer som selges som 3 mm, kan være 2,8. Derfor måler du først, og så skjærer du prøvespor.`,
      { eks: "Pappen er 3,0 mm tykk, og laseren tar 0,2 mm. Hvor bredt skal sporet tegnes for at delene skal sitte stramt?", los: ["Laseren tar halve snittbredden på hver side av streken: 0,1 mm til venstre og 0,1 mm til høyre.", "Sporet blir altså 0,2 mm bredere enn du tegnet det.", "3,0 − 0,2 = 2,8 mm. Tegn sporet 2,8 mm bredt.", "Lag likevel tre prøvespor: 2,6, 2,8 og 3,0 mm. Bruk det som holder når du løfter den ene delen."] },
      `Rekkefølgen betyr også noe. Gravér først, skjær hull etterpå og ytterkanten til slutt. Er ytterkanten skåret, kan delen flytte seg.`,
      { regel: `**Laseren skal aldri stå alene mens den går.** Papp og tre kan ta fyr. Lokket er lukket, avsuget er på, og læreren er der.

      Noen materialer gir giftig gass og er forbudt i maskinen: PVC og annen vinyl, ABS, kunstskinn, skumplast, polykarbonat og impregnert tre. Vet du ikke hva det er, skal det ikke inn.`, navn: "Det maskinen ikke spør om" },
      `### 3D-skriver: alt må stå på noe
      Skriveren legger et tynt lag plast, så ett til oppå. Hvert lag må ha noe under seg. En vegg som skråner mer enn omtrent 45 grader fra loddrett, begynner å henge i lufta. Det kalles **overheng**. Da må skriveren bygge støtte som du brekker av etterpå, eller du kan snu formen.

      Tykkelsen på hvert lag kalles **laghøyde**. Den er ofte 0,2 mm. En kloss på 2 cm blir da 20 : 0,2 = 100 lag. Halverer du laghøyden, blir trappetrinnene i skrå flater finere, og utskriften tar omtrent dobbelt så lang tid. Bruk grove lag til prøven og fine til det som skal stå framme.`,
      { f: fig(640, 206, [["står", (g => g)(P("M20 150V60h120v90Z", "#cfd9de"))], ["skrå på 45°", P("M50 150L20 60h120L110 150Z", "#cfd9de")], ["henger i lufta", P("M60 150V96H10V60h140v36H100v54Z", "#cfd9de") + strek("M14 100l8 30M34 100l-4 34M112 100l8 32M136 100l-6 30", ROD, 2.4)]].map(([t, s], i) => G(26 + i * 208, 10, 1, seri(1, () => s) + seri(9, k => strek(`M${i === 2 && k < 4 ? 12 : 26} ${66 + k * 9}H${i === 2 && k < 4 ? 148 : i === 2 ? 98 : 134}`, "#9fb0b8", 1, 'opacity=".55"')) + strek("M-6 152H166", S, 3) + TX(80, 190, t, { s: 19 }))).join(""), "Tre former på en byggeplate: en rett kloss, en form som skråner utover i 45 grader, og en T der armene stikker rett ut og drypper."), t: "Snu T-en på hodet, så trenger den ingen støtte.", stor: true },
      `Plasten heter ofte **PLA** og er laget av plantestoffer. Den er grei å skrive med, men blir myk i en varm bil. Vent til dysen er kald før du tar ut delen.`,
      `### Broderi: stoffet vil ikke stå stille
      Tusen sting drar i stoffet fra alle kanter. Derfor spenner du det i rammen sammen med **vlies**, et stivt mellomlag. Forenkle tegningen: få farger, lukkede former, ingen streker tynnere enn en millimeter. Sy en prøve på en rest av *samme* stoff.`,
      `### Det som blir igjen
      Rundt delene ligger det alltid igjen noe. Det heter **avkapp**, og det er betalt for. Legg delene tett, la rette kanter dele samme kutt, og snu dem til de passer i hverandre. Maskinen gjør ikke det for deg. Fire sirkler på 10 cm klipt ut av en plate på 20 × 20 cm bruker 314 av 400 kvadratcentimeter. Fire kvadrater på 10 cm bruker alt.`,
      { tenk: "Hva kan en maskin aldri vite om det du lager?", svar: "Hva det er til, om målet du skrev inn, var riktig målt, om det blir tungt, skarpt eller stygt, og om noen trenger det. Den kan heller ikke vite at du mente centimeter når du skrev millimeter." },
      verksted(2, "Telefonstativ uten lim", { tid: "to skoletimer", trenger: "stiv bølgepapp 25 × 35 cm, helst 3 mm tykk, linjal, blyant, papirkniv, stållinjal, skjæreunderlag. Eller: tegneprogram og laserkutter.", bytt: "To lag papp fra en eske, limt sammen med bølgene på tvers av hverandre. Mål tykkelsen etterpå.", trygt: "Tre lette drag med kniven er tryggere enn ett hardt. Hånda som holder linjalen, ligger bak bladet. Kniven inn mellom hvert kutt." }),
      { f: fig(640, 274, G(36, 32, 1.1, P("M0 160V0H120V160H93V100H90V160H33V100H30V160Z", TRE) + mm(0, -5, 120, -5, "120", { s: 16 }) + mm(-9, 160, -9, 0, "160", { s: 16 }) + mm(62, 100, 62, 160, "60", { s: 16 })) + TX(102, 246, "rygg (1 stk.)") + G(236, 208, 1.4, P("M0 0V-120H30V-60H33V-120H45V-20H90V-35H100V0Z", TRE) + mm(0, 5, 100, 5, "100", { under: 1, s: 13 }) + TX(66, -26, "20", { s: 13, f: BLA, v: 700 }) + TX(113, -20, "35", { s: 13, f: BLA, v: 700 }) + TX(62, -98, "60", { s: 13, f: BLA, v: 700 }) + TX(-14, -56, "120", { s: 13, f: BLA, v: 700 })) + TX(306, 264, "side (2 stk.)") + G(456, 208, 1.2, P("M31 0V-160h3V0Z", "#c49a60") + P("M0 0V-120H45V-20H90V-35H100V0Z", TRE) + P("M81 -20L33 -160l8 -3L89 -23Z", "#5b6670") + strek("M-14 0H128", S, 3)) + TX(520, 246, "satt sammen"), "Delene til stativet. Ryggen er 120 ganger 160 millimeter med to spor nedenfra, 60 dype. Siden er 100 lang og 120 høy, med et spor ovenfra som er 60 dypt, 30 fra bakkanten. Foran er den 20 høy med en kant på 35. Til høyre står stativet ferdig med en telefon i."), t: "Mål i mm. Sporene i ryggen begynner 30 mm fra hver kant.", stor: true },
      `1. Mål tykkelsen på pappen med linjal. Legg fire lag oppå hverandre, og del på fire, så blir målet bedre. Dette tallet er sporbredden din.
      2. Skjær tre **prøvespor** i en rest: ett så bredt som pappen, ett 0,5 mm smalere og ett 0,5 mm bredere. Velg det som holder uten at pappen bretter seg.
      3. Tegn opp én rygg og to sider. La bølgene i pappen gå loddrett.
      4. Skjær sporene først, så ytterkantene.
      5. Skyv ryggen ned i sidene. Sporene er 60 mm i begge deler, og til sammen blir det 120, som er høyden på siden. Derfor blir alt jevnt mot bordet.
      6. Sett telefonen i. Den lener seg i omtrent 71 grader.`,
      etter("stativet tåler at du trykker på skjermen med én finger uten at det sklir eller vipper", "Vipper det bakover, er sidene for korte bak. Vakler det, er sporene for vide: Lim en papirstrimmel inni sporet", "Lag plass til ladekabelen, endre profilen på sidene, eller tegn om målene til et nettbrett"),
      `Nederst på arket for nummer 3 skriver Selina: «Laget med bor og fil. Ingen maskin har vært i nærheten.» Så stryker hun den siste setningen. En drill er også en maskin.`
    ], oppg: [
      { grad: 1, sp: "Hvilken av de tre maskinene bygger opp en form av smeltet plast?", svar: "3D-skriveren." },
      { grad: 2, sp: "En laser tar 0,2 mm. Du tegner et hull som er 10,0 mm bredt. Hvor bredt blir det?", svar: "10,2 mm, for laseren tar 0,1 mm på hver side." },
      { grad: 3, sp: "Finerplata måler 2,8 mm, og laseren tar 0,2 mm. Hvor bredt skal sporet tegnes?", svar: "2,8 − 0,2 = 2,6 mm. Lag gjerne prøvespor på 2,4, 2,6 og 2,8 mm også." },
      { grad: 4, sp: "Du skal skrive ut bokstaven T i 3D. Forklar to måter å gjøre det på uten støtte.", svar: "Legg den flatt på ryggen, så ingenting henger. Eller snu den på hodet, så den brede streken står på plata og stammen peker opp. Liggende bokstav tåler også mest, fordi lagene da går langs stammen." },
      { grad: 5, sp: "Margot sier: «Ingenting i loggen ligner, så de er ikke laget her.» Finn hullet i resonnementet.", svar: "Loggen gjelder bare de digitale maskinene. I det andre rommet er det metall og tre, og der er det ingen logg over bor, filer og loddebolter. Hun kan bare si at tingene ikke er laget på laserkutteren, 3D-skriveren eller broderimaskinen." }
    ] },

    { navn: "Skulptur, relieff og installasjon", ferd: ["kh9-skulptur"], antall: [1, 1, 2, 1, 1], inn: [
      `Fredag 22. januar ringer Kåre Myhre til skolen. Det har kommet en til. Den sitter på stolpen ved hjørnet av den gamle fabrikken og er av brent leire, rund som et kinn. Den ene siden er glatt og den andre ru.

      Klassen tar den med lommelykter, for klokka er fire og det er alt i ferd med å bli mørkt. Åsne holder lykta helt inntil stolpen, så lyset stryker bortover tingen.`,
      { rad: [{ f: fig(200, 220, R(0, 0, 200, 176, "#2c3136", 4, 0) + G(100, 88, 1, ting(8)) + TX(100, 208, "lys rett forfra", { s: 19 }), "Ting nummer 8 lyst opp rett forfra. Den ser flat ut."), t: "" }, { f: fig(200, 220, R(0, 0, 200, 176, "#1e2226", 4, 0) + G(100, 88, 1, ting(8)) + P("M108 48q42 4 36 46q-4 34 -40 32q26 -36 4 -78Z", "#1e2226", 0, S, 'opacity=".62"') + P("M60 84q2 -28 32 -32q-20 14 -24 40Z", "#fff3dd", 0, S, 'opacity=".55"') + TX(100, 208, "lys fra siden", { s: 19 }), "Ting nummer 8 lyst opp fra venstre. Den venstre siden er lys, den høyre ligger i skygge, og formen er tydelig."), t: "" }, { f: fig(200, 220, R(0, 0, 200, 176, "#1e2226", 4, 0) + hakk(6, 12, 60, 176) + strek("M12 60H188", "#f1e6c8", 3) + TX(100, 208, "kanten under", { s: 19 }), "Undersiden av ting nummer 8, en smal kant med seks hakk."), t: "" }], t: "Den samme tingen, tre plasseringer av lykta" },
      `Da ser hun to ting ingen har skrevet opp. Øverst er det et felt på størrelse med en tommel som er blankere enn resten. Og på undersiden er det seks små hakk.

      De går tilbake til de andre sju. Alle har det blanke feltet på samme sted. Alle har hakk under, men ikke like mange.`,
      { tab: [["Nr.", "Navn", "Hakk under"], ["1", "Taket", "7"], ["2", "Trekkspillet", "4"], ["3", "Hullet", "9"], ["4", "Pinnsvinet", "5"], ["5", "Bølgen", "12"], ["6", "Knuten", "3 knuter"], ["7", "Skjeen", "8"], ["8", "Kinnet", "6"]], t: "Fra registeret, 22. januar. Jostein tror det er signaturen. Tarek tror det er en kode." },
      `### Tre måter å lage form på
      Du kan **ta bort**, som når du hogger i stein og ikke angrer. Du kan **legge til**, som i leire, der alt kan gjøres om. Eller du kan **støpe**, og da er det tomrommet du lager først.`,
      { rad: [{ f: F.kunstverk("vigeland_ibsen", { tittel: true, maks: 280 }), t: "Ta bort: marmor" }, { f: F.kunstverk("nok", { tittel: true, maks: 230 }), t: "Legge til: leire" }] },
      `Vigeland har latt steinen være ru under hodet til Ibsen, så du ser merkene etter verktøyet. Det glatte ansiktet virker glattere og mer levende ved siden av. Hodet fra Nok-kulturen i Nigeria er mellom 1400 og 2000 år gammelt. Det er bygd i leire, med hull i øynene. Formen er enkel, og blikket er sterkt likevel.

      Skulpturer som står fritt, kaller vi **friskulptur**. Sitter formen fast på en flate, er det et **relieff**. En mynt er et relieff du har i lomma.

      Mellom figuren og gulvet står ofte en **sokkel**. Den løfter tingen opp i øyehøyde, og den sier «se her». Noen kunstnere tar den bort med vilje, så figuren står på samme gulv som deg. Prøv med en skrutrekker: på bordet, så på en eske med hvitt papir over.

      Store figurer i leire trenger et **skjelett** inni, bøyd av ståltråd eller netting, ellers siger de. Skjelettet bestemmer stillingen. Leira er bare kroppen utenpå.`,
      `### Den viktigste er størst
      I gamle relieffer fra Egypt og Benin er kongen ofte mye større enn soldatene ved siden av. Han var ikke det. Størrelsen viser **makt**, ikke avstand, og det kalles **verdiperspektiv**. Du finner det samme på filmplakater, der helten er på størrelse med en by.`,
      `### Tomrommet er også form
      Se på hodepryden fra Mali. Den er skåret av tre og metall og festes på en flettet hette under en dans som hyller jordbruk. Hvor er det tre, og hvor er det luft? Hornene, nakken og manken er tegnet like mye av hullene som av treet.`,
      verk("ciwara", "Dekk til figuren med hånda, og se bare på mellomrommene. De har rytme.", 250),
      `### Støping snur alt
      Trykker du en knapp i leire og heller gips i avtrykket, får du knappen igjen. Men det du *graver* ned, kommer *opp*, og det du bygger opp, blir en grop. Venstre blir høyre. Tenk som en stempelmaker.

      Avtrykket i leira kalles en **negativ form**. Det du støper i den, er den *positive*. En kakeform er negativ, og kaka er positiv, helst.`,
      { f: fig(640, 200, G(10, 20, 1, P("M0 110V40H60q14 44 40 0h20l12 24l12 -24h46V110Z", LEIRE) + TX(95, 150, "leire: det dype …", { s: 19 })) + pil(218, 90, 250, 90) + G(268, 20, 1, P("M0 110V40H60q14 44 40 0h20l12 24l12 -24h46V110Z", LEIRE) + P("M0 40V0H190V40H144l-12 24l-12 -24H100q-26 44 -40 0Z", "#f3f1ea") + TX(95, 150, "hell i gips", { s: 19 })) + pil(474, 90, 498, 90) + G(512, 20, .62, P("M0 110V40H46l12 -24l12 24h20q26 -44 40 0h60V110Z", "#f3f1ea")) + TX(572, 170, "… blir høyt", { s: 19 }), "Tverrsnitt av støping. Fordypninger i leira fylles med gips. Når gipsen snus, stikker de samme formene opp."), stor: true },
      `### Større er tyngre enn du tror
      Gjør du en skulptur dobbelt så høy, blir den også dobbelt så bred og dobbelt så dyp. Da trengs 2 · 2 · 2 = 8 ganger så mye materiale, og den blir åtte ganger så tung. Derfor er store skulpturer oftest hule.`,
      { eks: "En modell av en skulptur er 20 cm høy og veier 0,6 kg i massiv gips. Den skal bli 80 cm høy. Hva ville den veid, massiv?", los: ["80 : 20 = 4 ganger så høy.", "4 · 4 · 4 = 64 ganger så mye gips.", "64 · 0,6 kg = 38,4 kg.", "Lag den hul, eller bygg den på en kjerne av isopor eller netting."] },
      `### Når rommet er materialet
      En **installasjon** er kunst du går inn i. Kinesiske Ai Weiwei dekket i 2010 gulvet i en enorm hall i London med omtrent hundre millioner solsikkefrø av porselen, laget og malt for hånd. Ett frø er ingenting. Hundre millioner er et landskap. Mange arbeider av den typen er **stedsspesifikke**: Flytter du dem, er de noe annet.

      Det finnes flere måter å la være å lage en figur på en sokkel:

      - **Assemblage** er en skulptur satt sammen av ting som finnes. Picasso laget i 1942 et tyrehode av et sykkelsete og et styre.
      - **Land art** er laget i og av landskapet. Robert Smithson la i 1970 en spiral av stein ut i en saltsjø i Utah. Den er over fire hundre meter lang, og i lange perioder har den ligget under vann.
      - **Performance** er kunst der handlingen er verket. Når den er over, finnes bare minnet, og kanskje et bilde.

      Er de åtte tingene i Straumhamn en installasjon? Rønnaug lar spørsmålet stå på tavla.`,
      verksted(3, "Støpt relieff", { tid: "to timer, og et døgn til tørking", trenger: "omtrent 1 kg leire, avispapir til bordet, kjevle, to lister på 1 cm, pappstrimler 4 cm høye, modellerpinner, 200 g gips, 1,3 dl vann, engangsbeger, pinne til å røre med, bøtte med vann, forkle, støvmaske.", bytt: "Leira kan brukes om igjen, men ikke bland den med leire som skal brennes: Gipsrester sprenger i ovnen. Uten gips kan du stoppe ved leirplata og fotografere den i sidelys.", trygt: "Læreren måler opp gipsen. Støvmaske på når pulveret drysses. Gips blir varm når den stivner. Støp **aldri** på hud eller rundt fingre, for det kan gi alvorlige brannskader. Vask hendene etterpå. Gipsrester går i restavfallet, aldri i vasken." }),
      { f: fig(640, 220, [["1 Leire, 10 × 10", R(20, 60, 130, 70, LEIRE, 2) + strek("M36 84q20 -18 40 0t40 0M50 108h60", MORK, 3)], ["2 Tre dybder", R(10, 90, 150, 40, LEIRE, 2) + P("M26 90v10h26v-10M66 90v20h26v-20M108 90v30h30v-30", "#f7f2ea", 2) + TX(39, 82, "2", { s: 17, f: BLA }) + TX(79, 82, "5", { s: 17, f: BLA }) + TX(123, 82, "8", { s: 17, f: BLA })], ["3 Kant og gips", R(18, 92, 134, 40, LEIRE, 0) + R(18, 62, 134, 30, "#f3f1ea", 0) + R(10, 34, 9, 98, "#c9a469", 0) + R(151, 34, 9, 98, "#c9a469", 0)], ["4 Løft av, puss", R(24, 90, 120, 40, "#f3f1ea", 2) + P("M34 90v-8h24v8M70 90v-16h24v16M102 90v-26h28v26", "#f3f1ea", 2)]].map(([t, s], i) => G(i * 160, 20, .94, s + TX(84, 172, t, { s: 19 }))).join(""), "Fire steg i støping av relieff: en leirplate med motiv, spor i tre dybder på 2, 5 og 8 millimeter, en kant av papp med gips over leira, og det ferdige relieffet der sporene stikker opp."), stor: true },
      `1. Kjevle leira ut mellom listene. Skjær en plate på 10 × 10 cm.
      2. Velg et motiv fra et sted du går forbi hver dag: en dør, en rist, en gren mot himmelen. Tegn det **speilvendt** hvis det har bokstaver.
      3. Lag tre dybder: 2 mm for det som ligger bakerst, 5 mm for midten og 8 mm for det fremste. Ikke lag kanter som går innunder seg selv, for da henger gipsen fast.
      4. Sett pappstrimler tett rundt. Tett skjøtene med leirpølser på utsiden.
      5. Ha vannet i begeret først. Dryss gipsen i, vent et minutt, og rør rolig til den er som drikkeyoghurt. Posen bestemmer hvis den sier noe annet.
      6. Hell i ett hjørne, og la det flyte. 200 cm³ gir et lag på 2 cm over 100 cm². Bank lett i bordet, så boblene stiger.
      7. La det stå til gipsen er blitt varm og så kald igjen. Dra av leira, skyll relieffet i bøtta, og la det tørke til neste dag.
      8. La bøtta stå til neste dag. Da har gipsen sunket. Hell av det klare vannet, og ha bunnfallet i restavfallet.`,
      etter("du kan peke ut hva som ligger foran, i midten og bak, også når lyset er slått av og du bare har en lykt fra siden", "Små hull er luftbobler: Fyll dem med tynn gips. Sitter leira fast i kantene, var de for bratte. Pirk ut med en tannstikker", "Lag to avstøpninger av samme form: én med blyant gnidd inn i det dype, én hvit. Eller mal den svart og puss toppene"),
      skisse(1, "tre toner", `Sett et egg eller en appelsin på et hvitt ark, med én lampe fra siden. Tegn den to ganger, 6 cm høy.

      Første gang: bare tre toner, papirhvitt, grått og mørkt, og ingen konturstrek. Andre gang: flytt lampa rett foran, og tegn det du ser nå. Skriv under hvilken som er lettest å kjenne igjen, og hvorfor. Dette arket skal du ta fram igjen i skissebok 9.`, F.kroppsform("kule", { lys: "venstre", stil: "blyant" })),
      logg([["Blankt felt øverst på alle, så stort som en tommel.", "Den er pusset der, eller noen tar på dem.", "Hvem? Hvor ofte?"], ["Hakk på undersiden: 7, 4, 9, 5, 12, 3, 8, 6.", "Signatur? Kode? Rekkefølge?", "Hva telles?"], ["Hakkene synes ikke uten lykt.", "De er ikke ment for oss.", "Hvem er de ment for?"]])
    ], oppg: [
      { grad: 1, sp: "Hva er forskjellen på et relieff og en friskulptur?", svar: "Et relieff sitter fast på en flate og stikker opp fra den. En friskulptur kan du gå rundt." },
      { grad: 2, sp: "Du skal støpe ordet BY i gips. Hvordan må det stå i leira, og skal bokstavene graves ned eller bygges opp for å stikke ut i gipsen?", svar: "Speilvendt, og gravd ned. Det dype i leira blir høyt i gipsen." },
      { grad: 3, sp: "En skulptur på 15 cm skal bli 45 cm høy. Hvor mange ganger så mye materiale går med hvis den er massiv?", svar: "45 : 15 = 3, og 3 · 3 · 3 = 27 ganger så mye." },
      { grad: 4, sp: "Hva ville skjedd med uttrykket i Ibsen-hodet hvis Vigeland hadde pusset også den nederste delen blank?", svar: "Kontrasten ville vært borte. Nå trekker det ru blikket mot ansiktet og får det til å se ut som det vokser fram av steinen. Helt blankt ville det lignet mer på en vanlig byste. Et godt svar viser til noe du ser i bildet." },
      { grad: 5, sp: "Klassen har åtte tall: 7, 4, 9, 5, 12, 3, 8, 6. Jostein mener det er en signatur, Tarek mener det er en kode. Hva taler mot at det er en signatur, og hva må Tarek finne for å få rett?", svar: "En signatur er vanligvis lik hver gang, og her er alle tallene ulike. En nummerering ville gått i rekkefølge, og det gjør de ikke. For at det skal være en kode, må tallene høre sammen med noe annet som kan telles eller måles, og det må stemme for alle åtte." }
    ] },

    { navn: "Redesign og reparasjon", ferd: ["kh9-redesign"], antall: [1, 1, 1, 1, 2], inn: [
      `Nummer 6, Knuten, er et tau surret rundt rekkverket på kaia. Halve tauet er grønt og halve er rødbrunt, og overgangen kommer midt i en runde. Selina har tegnet det nøyaktig av. «Det ser ut som om den ene gikk tom», sier hun.

      Så oppdager hun at det grønne er slitt, og at det røde ikke er det. Det grønne er skjøtt inn i det røde med en liten, stram surring. Noen har ikke bare laget Knuten. Noen har kommet tilbake og **reparert** den, og brukt det tauet som var der.`,
      { f: fig(620, 210, seri(12, i => P(`M${20 + i * 48} 40q14 46 0 110h34q14 -58 0 -110Z`, i < 7 ? "#6f8f5e" : "#b05a45", 2.2) + seri(6, k => strek(`M${28 + i * 48 + (k % 2) * 4} ${50 + k * 17}l18 9`, i < 7 ? "#4e6a40" : "#7c3a2a", 1.8))) + seri(9, i => strek(`M${46 + i * 30} ${46 + (i * 31) % 90}l${i % 2 ? 10 : -8} 9`, "#a9bf98", 2)) + seri(5, i => strek(`M${350} ${66 + i * 13}q18 5 36 0`, "#efe7d4", 4) + strek(`M${350} ${66 + i * 13}q18 5 36 0`, MORK, 1)) + TX(170, 192, "slitt", { s: 20 }) + TX(368, 192, "surring", { s: 20 }) + TX(500, 192, "nytt", { s: 20 }), "Tau i nærbilde. Til venstre er det grønt og loslitt, til høyre rødbrunt og helt. I overgangen er de to endene surret sammen med tynn, lys tråd."), t: "Knuten, sett tett på. Trenger farge, men slitasjen synes uten.", stor: true },
      `### Fire ord som ikke betyr det samme
      Å **reparere** er å gjøre noe helt igjen. **Ombruk** er å bruke det som det er. **Redesign** er å bygge det om til noe annet. **Materialgjenvinning** er å male det opp til råstoff. De står i den rekkefølgen av en grunn: Jo lenger ned du kommer, desto mer av arbeidet som alt er gjort, går tapt.

      En T-skjorte er dyrket, spunnet, strikket, farget, klippet og sydd. Reparerer du den, beholder du alt det. Klipper du den til filler, beholder du fibrene.`,
      { f: F.livslop({ ting: "tskjorte" }), t: "Hver runde innover i sirkelen er billigere enn å begynne på nytt utenfra." },
      `Tallene er store. En undersøkelse fra rundt 2016 fant at hver person i Norge eide omtrent 359 plagg i snitt, og at rundt hvert femte plagg sjelden eller aldri ble brukt. Siden 1. januar 2025 skal kommunene samle inn ødelagte tekstiler for seg, så de ikke brennes sammen med restavfallet.`,
      { eks: "En jakke til 1200 kr blir brukt 300 ganger. En genser til 300 kr blir brukt 10 ganger. Hva koster de per gang?", los: ["Jakka: 1200 : 300 = 4 kr per gang.", "Genseren: 300 : 10 = 30 kr per gang.", "Koster det 200 kr å bytte glidelåsen, og jakka blir brukt 200 ganger til, blir det (1200 + 200) : 500 = 2,80 kr per gang."] },
      `### Laget for å gå i stykker?
      Noen ting er vanskelige å reparere fordi ingen tenkte på det. Andre er det med vilje. Når et produkt er laget slik at det må byttes ut før det hadde trengt det, kalles det **planlagt foreldelse**. Tre spørsmål avslører mye:

      - Kan den **demonteres**, altså tas fra hverandre uten å ødelegges? Skruer kan løsnes. Lim kan ikke.
      - Finnes det **reservedeler**, og kan du kjøpe bare den delen?
      - Hva slites først, og er det den delen som er lettest å komme til?

      Tingene i Straumhamn sitter fast med slangeklemmer. Fire omdreininger med en skrutrekker, og de er løse. Den som lagde dem, visste at de skulle kunne tas av.`,
      `### Grønt på utsiden
      «Bevisst kolleksjon» på en lapp betyr ingenting i seg selv. Å få noe til å virke mer miljøvennlig enn det er, kalles **grønnvasking**. Se etter tall, og etter hva tallet gjelder: «30 prosent resirkulert» kan bety hele plagget, eller bare knappene. Et løfte uten tall er pynt.`,
      `### Synlig er også et valg
      På 1800-tallet styrket japanske bønder og fiskere arbeidsklærne sine med tette rader av forsting. Lapp ble lagt på lapp, og stingene ble til mønstre. Teknikken heter **sashiko**. I dag blir den brukt av folk som vil vise at noe er reparert, i stedet for å skjule det. Det kalles **synlig reparasjon**. Lappen forteller at noen brydde seg nok til å bruke en kveld på den.`,
      { f: fig(640, 210, G(10, 8, 1, R(0, 0, 190, 150, "#34506b", 3) + seri(6, r => strek(`M10 ${20 + r * 22}H180`, "#f2eee2", 3, 'stroke-dasharray="11 6"')) + TX(95, 182, "rader", { s: 19 })) + G(225, 8, 1, R(0, 0, 190, 150, "#34506b", 3) + seri(5, r => strek(`M10 ${20 + r * 27}H180`, "#f2eee2", 3, 'stroke-dasharray="11 6"')) + seri(7, k => strek(`M${15 + k * 27} 10V142`, "#f2eee2", 3, 'stroke-dasharray="11 6"')) + TX(95, 182, "ruter", { s: 19 })) + G(440, 8, 1, R(0, 0, 190, 150, "#34506b", 3) + seri(4, r => strek(`M10 ${34 + r * 32}l21 -20l21 20l21 -20l21 20l21 -20l21 20l21 -20l21 20`, "#f2eee2", 3, 'stroke-dasharray="11 6"')) + TX(95, 182, "sikksakk", { s: 19 })), "Tre mørkeblå stoffbiter med lyse forsting i rader, ruter og sikksakk."), t: "Tegn mønsteret med kritt og linjal først. Stingene på oversiden er litt lengre enn mellomrommene.", stor: true },
      `Amishkvinner i USA har sydd tepper av store, ensfargede ullstykker. Dette er fra 1892. Det er nesten to meter bredt og er bygd av firkanter og bånd. Små sting holder lagene sammen og lager et eget mønster i overflaten.`,
      verk("amishteppe", "Hvor få former er det egentlig? Tell dem.", 360),
      `### Når redesign er en dårlig idé
      Du klipper opp en hel jakke til en veske du aldri bruker. Da har du ødelagt noe som virket. Still tre spørsmål først: Er den i veien slik den er? Hvem kommer til å bruke det nye? Klarer jeg å gjøre det ferdig?

      Gamle ting kan også inneholde noe du ikke vil ha på fingrene. Grønnlig, impregnert tre skal ikke sages eller pusses. Møbler med maling fra før 1980 kan ha bly i seg. Spør læreren før du pusser.`,
      { feil: "En lapp av tøystoff på en strikket genser. Genseren strekker seg, og lappen gjør det ikke. Etter første vask river den hull ved siden av.", rett: "Lapp og plagg skal strekke seg omtrent likt og tåle samme vask. Strikk på strikk, vevd på vevd." },
      steg("lapp"),
      verksted(4, "Fra T-skjorte til nett som holder", { tid: "halvannen time", trenger: "en utslitt T-skjorte i tykk bomull, stoffsaks, linjal, sykritt, symaskin eller nål og sterk tråd, 3 kg til prøven (tre liter vann eller melk).", bytt: "Uten symaskin syr du attersting for hånd, to rader med 5 mm mellom. Eller klipp frynser på 2 × 8 cm og knyt dem to og to.", trygt: "Fingrene bak trykkfoten. Slå av maskinen før du bytter nål." }),
      { f: fig(640, 236, [["1 Klipp av", P("M30 40l34 -22q20 16 40 0l34 22l-14 30l-14 -8v104H58V62l-14 8Z", "#a9c0cc") + strek("M60 20v44M108 20v44M62 34q22 26 44 0", ROD, 3, 'stroke-dasharray="7 5"')], ["2 Vreng, sy bunn", P("M46 30h22q0 24 16 26q16 -2 16 -26h22v136H46Z", "#c7d5dc") + strek("M50 152H118", ROD, 3, 'stroke-dasharray="6 4"') + TX(84, 140, "1 cm", { s: 17, f: BLA })], ["3 Hjørner", P("M50 60H118V150l-16 16H66l-16 -16Z", "#c7d5dc") + strek("M50 150l16 16M118 150l-16 16", ROD, 3.4) + TX(84, 120, "6 cm", { s: 17, f: BLA })], ["4 Prøv", P("M50 74h68v92H50Z", "#a9c0cc") + strek("M56 74q0 -56 14 -60M112 74q0 -56 -14 -60M70 14h28", "#7d99a8", 9) + TX(84, 128, "3 kg", { s: 22 })]].map(([t, s], i) => G(i * 158, 4, 1, s + TX(84, 208, t, { s: 19 }))).join(""), "Fire steg: klipp av ermer og halslinning på en T-skjorte, sy igjen bunnen på vrangen 1 centimeter fra kanten, sy over hjørnene så bunnen blir 6 centimeter bred, og prøv nettet med 3 kilo."), stor: true },
      `1. Legg skjorta flatt. Klipp av ermene like innenfor sømmen, og klipp ut halsen. Skuldrene blir hanker og skal være minst 5 cm brede.
      2. Vreng den. Sy igjen bunnen, 1 cm fra kanten, med to rader. Bruk sikksakk eller elastisk søm hvis maskinen har det, for stoffet strekker seg.
      3. Brett hvert hjørne til en spiss, og sy tvers over der spissen er 6 cm bred. Da får nettet en bunn å stå på.
      4. Vreng det tilbake. Fyll 3 kg i, og løft det i hankene i to minutter.
      5. Se over sømmene. Der trådene spriker, syr du en rad til.`,
      etter("nettet bærer 3 kg i to minutter, og hankene er like lange når det henger tomt", "Blir hankene for lange, var stoffet tynt: Legg en folde på skulderen, og sy den fast. Ryker sømmen, var stingene for lange", "La det gamle trykket på skjorta være midt på nettet, bruk ermene til en lomme, eller lapp et hull med sashiko så det synes"),
      `Selina fullfører arket for nummer 6: «Materiale: tau i to farger. Tilstand: reparert minst én gang.» Så lurer hun på en ting til. Den som reparerer noe ute i januar, venter at det skal brukes.`
    ], oppg: [
      { grad: 1, sp: "Sett i rekkefølge etter hvor mye av arbeidet som blir tatt vare på, mest først: redesign, reparasjon, materialgjenvinning.", svar: "Reparasjon, redesign, materialgjenvinning." },
      { grad: 2, sp: "Et par bukser koster 800 kr og blir brukt 200 ganger. Hva koster de per gang?", svar: "800 : 200 = 4 kr." },
      { grad: 3, sp: "Et par hodetelefoner har batteri som er limt inn. En lapp på esken sier «Nå 100 % grønnere». Hva er problemet med batteriet, og hva er problemet med lappen?", svar: "Batteriet slites først, og når det er limt inn, kan det ikke byttes, så alt må kastes. Lappen er grønnvasking: Grønnere enn hva, og hvordan er det målt?" },
      { grad: 3, sp: "Hvorfor syr du over hjørnene i bunnen av nettet, i stedet for å la dem være spisse?", svar: "Da får nettet en flat bunn med bredde, så det kan stå, og vekta fordeles på en flate i stedet for å samles i en søm." },
      { grad: 4, sp: "Finn noe hjemme eller på skolen som er ødelagt. Skriv hva som må til for å gjøre det helt, hvor lang tid det tar, og hva som stopper folk fra å gjøre det.", svar: "For eksempel: En ryggsekk med ødelagt glidelås. Ofte er det bare løperen som er slitt, og den kan byttes på ti minutter. Folk stopper fordi de ikke vet at løperen kan kjøpes alene. Et godt svar skiller mellom det som er *vanskelig*, og det som bare er *ukjent*." },
      { grad: 5, sp: "En butikk selger nye bukser med ferdiglagde hull og påsydde lapper. Er det reparasjon, redesign eller noe annet? Begrunn.", svar: "Ingen av delene. Buksa er ny, og lappene styrker ingenting som var slitt. Butikken låner uttrykket fra reparerte klær som et tegn på at noe er levd i. Hullene gjør i tillegg at buksa varer kortere. Noen vil svare at det er en stil som alle andre, og det er greit hvis svaret sier hva lappen *betyr* i de to tilfellene." }
    ] },
    ...V.ekstra.tau()
  ],
  sam: ["Metall kan bøyes og smelte sammen. Varm delene, ikke tinnet.", "Tall 3, PVC, og ukjent plast skal aldri varmes.", "En digital maskin gjør det fila sier. Mål materialet, og lag prøvespor.", "Du kan ta bort, legge til eller støpe. I støping blir det dype høyt og venstre blir høyre.", "Dobbelt så høy betyr åtte ganger så mye materiale.", "Reparer først, bygg om etterpå, og gjenvinn til slutt.", "Tau låser seg selv fordi hvert lag er tvinnet motsatt vei."] }
]);
BOKER["kunst-9"].v = V;
}
