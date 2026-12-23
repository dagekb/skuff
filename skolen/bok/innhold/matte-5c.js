/* Matte 5, kapittel 4 og 5: regne med brøk, og sammenhengen mellom brøk, desimaltall og prosent. Figurene og hjelperne ligger i matte-5.js. */
{
const { fr, bl, M, FR, O, TX, G, R, P, C, svg, BR, TB, stang, linje, kuler, hundre, stilt, logg, rens, boks, skjerm } = BOKER["matte-5"].hent();
const HV = "var(--kort)";
/* Kapittelbildet: hele rekka ligger på golvet, med lapper på snorene */
const rekkaFlat = () => { const B = 640, H = 262, u = `<rect width="${B}" height="${H}" rx="12" fill="#cfd9e6"/><path d="M0 206H${B}" stroke="#1d1a2f" stroke-width="2.4"/><rect y="206" width="${B}" height="56" fill="#f7e3a1"/>` + Array.from({ length: 32 }, (_, i) => `<path d="M${i * 20 + 10} 206v${i % 5 ? 12 : 24}" stroke="#1d1a2f" stroke-width="${i % 5 ? 1.4 : 2.4}"/>` + (i % 10 ? "" : `<text x="${i * 20 + 10}" y="250" font-size="16" font-weight="800" text-anchor="middle" fill="#1d1a2f">${i * 10}</text>`)).join("")
  + `<path d="M126 118H300M384 118H500" stroke="#1d1a2f" stroke-width="3.4"/><path d="M20 118C18 66 60 62 92 88Q112 104 130 114v8Q112 132 92 148C60 176 20 170 20 118z" fill="#f4f1ea" stroke="#1d1a2f" stroke-width="2.6"/><path d="M40 98q18 10 34 2M38 138q22 -10 44 0" fill="none" stroke="#c9c2b4" stroke-width="3"/><circle cx="133" cy="118" r="6" fill="#c9402f" stroke="#1d1a2f" stroke-width="2"/>`
  + `<path d="M300 118L334 72L384 92V144L334 164z" fill="#ff7a1a" stroke="#1d1a2f" stroke-width="2.6" stroke-linejoin="round"/><path d="M300 118L384 105M300 118L384 131" stroke="#1d1a2f" stroke-width="1.6"/><circle cx="296" cy="118" r="6" fill="#c9402f" stroke="#1d1a2f" stroke-width="2"/><circle cx="390" cy="118" r="6" fill="#c9402f" stroke="#1d1a2f" stroke-width="2"/>`
  + `<path d="M500 118L526 96M500 118L526 140" stroke="#1d1a2f" stroke-width="3"/><circle cx="498" cy="118" r="6" fill="#c9402f" stroke="#1d1a2f" stroke-width="2"/>` + G(562, 80, 1.5, boks());
  const lapp = (x, y, b) => `<rect x="${x - 27}" y="${y - 28}" width="54" height="52" rx="6" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><path d="M${x} ${y + 24}V118" stroke="#1d1a2f" stroke-width="1.6"/>` + BR(x, y - 3, b, { s: 17, f: "#1d1a2f" }); return svg(B, H, u + lapp(212, 62, [1, 1, 2]) + lapp(442, 62, [3, 4]), "Ballong, fallskjerm og boks ligger på rekke på gulvet med snor imellom. Fire røde knuter. Lappene på snorene viser en og en halv og tre firedeler.", 640); };
/* Stang der hver del har en verdi. hele og del skrives over og under */
const stangAv = (n, t, per, { b = 440, hele = "", del = "", f = "bla", alt } = {}) => { const w = (b - 20) / n; let u = ""; for (let i = 0; i < n; i++) u += R(10 + i * w, 34, w, 40, i < t ? f : HV, { o: i < t ? .6 : 1 }) + (per !== "" ? TX(10 + (i + .5) * w, 60, per, { s: 17 }) : ""); const kl = (x1, x2, y, o, tx, c) => P(`M${x1} ${y}v${o * 7}H${x2}v${-o * 7}`, "none", { w: 2, k: c }) + TX((x1 + x2) / 2, y + (o < 0 ? -12 : 27), tx, { s: 16, f: c }); return svg(b, del ? 112 : 84, u + (hele !== "" ? kl(11, b - 11, 28, -1, hele, "ink") : "") + (del ? kl(11, 9 + t * w, 80, 1, del, f) : ""), alt || `En stang delt i ${n} like deler. ${t} av dem er farget.`, b); };
/* Tre linjer over hverandre: brøk, desimaltall og prosent */
const trippel = () => { const X = v => 74 + v * 390, y = [34, 96, 146]; let u = [0, 1, 2].map(j => F.linje(66, y[j], 476, y[j], { b: 2.4 }) + TX(4, y[j] + 5, ["Brøk", "Desimal", "Prosent"][j], { s: 13, a: "start" })).join(""); for (let i = 0; i <= 20; i++) u += y.map(q => F.linje(X(i / 20), q - (i % 5 ? 4 : 8), X(i / 20), q + (i % 5 ? 4 : 8), { b: i % 5 ? 1.2 : 2.6 })).join(""); [[0, "0", "0", "0 %"], [.1, [1, 10], "0,1", "10 %"], [.2, [1, 5], "0,2", "20 %"], [.25, [1, 4], "", ""], [.5, [1, 2], "0,5", "50 %"], [.75, [3, 4], "0,75", "75 %"], [1, "1", "1", "100 %"]].forEach(([v, b, d, p]) => { u += TB(X(v), y[0] + 27, b, { s: Array.isArray(b) ? 13 : 16 }) + (d ? TX(X(v), y[1] + 25, d, { s: 14 }) : "") + (p ? TX(X(v), y[2] + 25, p, { s: 14 }) : ""); }); return svg(490, 178, u + y.map(q => C(X(.75), q, 7, "rod")).join(""), "Tre tallinjer under hverandre. Brøk, desimaltall og prosent står på samme sted.", 500); };
/* Kapittelbildet til kapittel 5: fryseren med tre ting som viser strøm på hver sin måte */
const fryseren = () => { const B = 640, H = 300, is = (x, y, s) => `<path d="M${x - s} ${y}h${2 * s}M${x} ${y - s}v${2 * s}M${x - s * .7} ${y - s * .7}l${s * 1.4} ${s * 1.4}M${x + s * .7} ${y - s * .7}l${-s * 1.4} ${s * 1.4}" stroke="#7fb2dc" stroke-width="2.4" stroke-linecap="round"/>`;
  let u = `<rect width="${B}" height="${H}" rx="12" fill="#6f8fb0"/><rect x="18" y="18" width="604" height="264" rx="10" fill="#e8f4fd" stroke="#1d1a2f" stroke-width="3"/><path d="M18 236H622" stroke="#1d1a2f" stroke-width="3"/><rect x="20" y="237" width="600" height="44" fill="#c5dff2"/>` + [[60, 58, 11], [330, 46, 8], [584, 74, 12], [420, 70, 7], [230, 60, 9], [150, 262, 9], [500, 260, 8]].map(q => is(...q)).join("");
  u += `<rect x="54" y="132" width="150" height="104" rx="8" fill="#2e7d5b" stroke="#1d1a2f" stroke-width="2.8"/><rect x="72" y="150" width="114" height="54" rx="4" fill="#111a2b"/><text x="129" y="188" font-size="32" font-weight="800" text-anchor="middle" fill="#7ff0a8">0,8</text><circle cx="74" cy="220" r="4" fill="#ffd23f"/><circle cx="90" cy="220" r="4" fill="#ffd23f"/><path d="M110 220h72" stroke="#1d1a2f" stroke-width="5" stroke-dasharray="6 5"/>`;
  u += `<rect x="248" y="128" width="154" height="108" rx="12" fill="#3a3f55" stroke="#1d1a2f" stroke-width="2.8"/><rect x="276" y="112" width="44" height="18" rx="4" fill="#3a3f55" stroke="#1d1a2f" stroke-width="2.4"/><circle cx="296" cy="184" r="34" fill="#8890ab" stroke="#1d1a2f" stroke-width="2.6"/><circle cx="296" cy="184" r="17" fill="#8fc3f5" stroke="#1d1a2f" stroke-width="2"/><rect x="338" y="146" width="58" height="34" rx="4" fill="#111a2b"/><text x="367" y="170" font-size="19" font-weight="800" text-anchor="middle" fill="#fff">75 %</text>`;
  u += `<path d="M566 118V56" stroke="#1d1a2f" stroke-width="5"/><rect x="446" y="118" width="140" height="118" rx="10" fill="#d8452f" stroke="#1d1a2f" stroke-width="2.8"/><rect x="462" y="136" width="108" height="46" rx="4" fill="#111a2b"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${470 + i * 19.5}" y="144" width="14" height="30" rx="2" fill="${i < 4 ? "#7ff0a8" : "none"}" stroke="#7ff0a8" stroke-width="2"/>`).join("") + `<path d="M470 200h92M470 212h92" stroke="#1d1a2f" stroke-width="4"/>`;
  return svg(B, H, u, "Tre ting i en fryser. Datamaskinen viser 0,8. Kameraet viser 75 prosent. Radioen viser fire av fem streker.", 640); };

BOKER["matte-5"].mer = [...(BOKER["matte-5"].mer || []), () => rens([
/* ==================== 4 REGNE MED BRØK ==================== */
{ navn: "Regne med brøk", f: rekkaFlat(),
  laer: ["Legge sammen og trekke fra brøker, også når bitene er ulike", "Gange en brøk med et helt tall", "Finne en brøk av et tall, og gå baklengs", "Løse tekstoppgaver med brøk, og lage dine egne"],
  inn: [
    logg("Loggbok, 43 dager igjen", `I dag la vi alt på rekke på gulvet i gymsalen: ballong, snor, fallskjerm, snor, boks.

Bjørk hadde skrevet lengdene på snorene på to lapper: ${bl(1, 1, 2)} meter mellom ballongen og fallskjermen, og ${fr(3, 4)} meter mellom fallskjermen og boksen. «Og husk knutene,» sa hun. «Hver knute spiser en åttedels meter.»

Det er fire knuter. Vi har én snor på nøyaktig tre meter, og butikken er stengt til mandag.

Sander tok saksa. Tuva tok saksa fra Sander.`, "Skrevet av Johanne"),
    `Halve, firedeler og åttedeler i samme regnestykke. Rekker snora? Du får vite det når kapitlet er slutt, men du kan jo gjette allerede nå.`
  ],
  del: [
  { navn: "Pluss og minus med brøk", ferd: ["m5-brok-pluss"], km: "KM13268 KM13269", antall: [0, 1, 0, 1, 1], inn: [
    `To femdeler og en femdel er tre femdeler. Det er ikke vanskeligere enn to epler og ett eple. Når nevnerne er **like**, er bitene like store, og da teller vi dem bare:

$$\\frac{2}{5}+\\frac{1}{5}=\\frac{2+1}{5}=\\frac{3}{5}$$

Nevneren forandrer seg ikke. Den er jo bare *navnet* på bitene. Når to epler og ett eple blir tre epler, er det ingen som mener at det er blitt en ny slags frukt.`,
    { feil: `«${M(FR(1, 2) + "+" + FR(1, 4) + "=" + FR(2, 6))}. Jeg la sammen oppe, og så la jeg sammen nede.»`, rett: `${fr(2, 6)} er en tredel, og det er *mindre* enn den halve du begynte med. Du kan ikke legge til noe og få mindre. Lag like biter først: ${M(FR(2, 4) + "+" + FR(1, 4) + "=" + FR(3, 4))}.`, f: stang([{ n: 2, t: 1, f: "bla", navn: [1, 2] }, { n: 6, t: 2, f: "rod", navn: [2, 6] }], { b: 400, h: 28, alt: "To seksdeler er kortere enn en halv" }) },
    `### Ulike biter: gjør dem like

En halv og en firedel. Kan vi telle dem? Nei, for det ene er en stor bit, og det andre er en liten. Men kutter vi den halve i to, har vi bare firedeler. Du kan det alt fra kapittel 3: Vi *utvider*.`,
    { f: svg(500, 158, R(20, 10, 160, 38, "bla", { o: .6 }) + BR(100, 29, [1, 2], { s: 16 }) + TX(200, 36, "+", { s: 24 }) + R(220, 10, 80, 38, "rod", { o: .6 }) + BR(260, 29, [1, 4], { s: 16 }) + F.linje(100, 56, 100, 84, { b: 2.4, pil: true }) + R(20, 92, 80, 38, "bla", { o: .6 }) + R(100, 92, 80, 38, "bla", { o: .6 }) + R(180, 92, 80, 38, "rod", { o: .6 }) + R(260, 92, 80, 38, HV) + [0, 1, 2].map(i => BR(60 + i * 80, 111, [1, 4], { s: 15 })).join("") + TX(354, 118, "=", { s: 22 }) + BR(384, 111, [3, 4], { s: 20 }), "En halv deles i to firedeler. Sammen med en firedel til blir det tre firedeler.", 500), t: "Kutt den halve i to firedeler. Nå er alle bitene like store." },
    { regel: `1. Er nevnerne ulike? Utvid til bitene er like store.
2. Legg sammen eller trekk fra **tellerne**. La nevneren stå.
3. Forkort, eller skriv som blandet tall, hvis det gjør svaret lettere å lese.`, navn: "Pluss og minus med brøk" },
    { eks: M(FR(2, 3) + "+" + FR(1, 6)), f: stang([{ n: 3, t: 2, f: "bla", navn: [2, 3] }, { n: 6, t: 4, t2: 1, f: "bla", f2: "rod", navn: [5, 6] }], { b: 460, h: 34, alt: "To tredeler er fire seksdeler. Med en seksdel til blir det fem seksdeler." }), los: ["Seks finnes i tregangen: 3 · 2 = 6. Vi gjør tredelene om til seksdeler.", M(FR(2, 3) + "=" + FR(4, 6)), `${M(FR(4, 6) + "+" + FR(1, 6) + "=")} **${fr(5, 6)}**`] },
    { eks: `En kanne har ${fr(4, 5)} liter saft. Vi heller ut ${fr(1, 2)} liter. Hvor mye er igjen?`, los: ["Femdeler kan ikke bli halve, og halve kan ikke bli femdeler. Da må **begge** brøkene endres.", "Femgangen: 5, 10. Togangen: 2, 4, 6, 8, 10. Tideler passer til begge.", `${M(FR(4, 5) + "-" + FR(1, 2) + "=" + FR(8, 10) + "-" + FR(5, 10) + "=" + FR(3, 10))}`, `Det er **${fr(3, 10)} liter** igjen, altså 3 dl. Kan det stemme? Litt under en hel minus en halv skal bli litt under en halv. Ja.`] },
    { eks: `${M("1\\," + FR(1, 4) + "-" + FR(1, 2))}`, f: linje({ til: 2, n: 4, b: 460, hopp: [[1.25, .75, [1, 2]]], merk: [[1.25, ""], [.75, "", "bla"]], navn: true, alt: "Tallinje fra 0 til 2 delt i firedeler. Et hopp tilbake på en halv, fra en og en firedel til tre firedeler." }), los: [`${bl(1, 1, 4)} er ${fr(5, 4)}. Da slipper vi å tenke på den hele for seg.`, `${M(FR(1, 2) + "=" + FR(2, 4))}`, `${M(FR(5, 4) + "-" + FR(2, 4) + "=")} **${fr(3, 4)}**`] },
    { tenk: `Regn ut ${fr(1, 2)} + ${fr(1, 4)} + ${fr(1, 8)}. Legg så til ${fr(1, 16)}, og så ${fr(1, 32)}. Fortsetter du slik, med halvparten så mye hver gang, kommer du noen gang til 1?`, svar: `${fr(7, 8)}, ${fr(15, 16)}, ${fr(31, 32)} … Det mangler alltid akkurat like mye som den siste biten du la til. Du kommer nærmere og nærmere 1, men aldri helt fram.` },
    { gjor: `Klipp fem like lange papirstrimler til hver spiller. La den første være hel. Brett og klipp de andre i halve, firedeler, åttedeler og sekstendeler. Skriv brøken på hver bit, og legg alle bitene i en haug. Den hele strimla beholder du foran deg.

Kast terningen på tur, og ta en bit fra haugen:

1 gir ${fr(1, 2)}. 2 gir ${fr(1, 4)}. 3 og 4 gir ${fr(1, 8)}. 5 og 6 gir ${fr(1, 16)}.

Legg bitene på den hele strimla. Den som først fyller den **nøyaktig**, vinner. Biter som stikker utenfor, må ligge til neste gang. Du kan veksle når som helst, for eksempel ${fr(1, 4)} i to ${fr(1, 8)}, men si det høyt: «en firedel er to åttedeler».`, navn: "Spill: Fyll en hel" }
  ], oppg: [
    O(1, `Regn ut. a) ${M(FR(3, 9) + "+" + FR(4, 9))} b) ${M(FR(7, 8) + "-" + FR(4, 8))} c) ${M(FR(2, 5) + "+" + FR(2, 5))} d) ${M("1-" + FR(2, 7))}`, `a) ${fr(7, 9)} b) ${fr(3, 8)} c) ${fr(4, 5)} d) ${fr(5, 7)}`),
    O(2, `Gjør om den ene brøken først. a) ${M(FR(1, 2) + "+" + FR(3, 8))} b) ${M(FR(1, 3) + "+" + FR(2, 9))} c) ${M(FR(9, 10) + "-" + FR(2, 5))} d) ${M(FR(3, 4) + "-" + FR(5, 12))}`, `a) ${fr(7, 8)} b) ${fr(5, 9)} c) ${M(FR(5, 10) + "=" + FR(1, 2))} d) ${M(FR(4, 12) + "=" + FR(1, 3))}`),
    O(3, `Skriv svaret som blandet tall. a) ${M(FR(5, 6) + "+" + FR(1, 3))} b) ${M(FR(3, 4) + "+" + FR(7, 8))} c) ${M("2\\," + FR(1, 5) + "-" + FR(4, 5))}`, `a) ${M(FR(7, 6) + "=1\\," + FR(1, 6))} b) ${M(FR(13, 8) + "=1\\," + FR(5, 8))} c) ${M(FR(7, 5) + "=1\\," + FR(2, 5))}`),
    O(3, `Tre maurstier er ${fr(1, 2)} m, ${fr(2, 5)} m og ${fr(3, 10)} m. Hvor lange er de til sammen?`, `${M(FR(5, 10) + "+" + FR(4, 10) + "+" + FR(3, 10) + "=" + FR(12, 10) + "=1\\," + FR(1, 5))} m`),
    O(4, `Regn ut. Begge brøkene må endres. a) ${M(FR(1, 2) + "+" + FR(1, 3))} b) ${M(FR(3, 4) + "-" + FR(2, 3))} c) ${M(FR(2, 5) + "+" + FR(1, 4))}`, `a) ${fr(5, 6)} b) ${fr(1, 12)} c) ${fr(13, 20)}`),
    O(4, `Finn feilen, og regn riktig. ${M(FR(5, 6) + "-" + FR(1, 3) + "=" + FR(4, 3))}`, `Tellerne og nevnerne er trukket fra hver for seg. ${fr(4, 3)} er til og med mer enn vi startet med. Riktig: ${M(FR(5, 6) + "-" + FR(2, 6) + "=" + FR(3, 6) + "=" + FR(1, 2))}.`),
    O(5, `En egypter ville bare bruke ulike **stambrøker** (1 i telleren). a) Vis at ${M(FR(1, 2) + "+" + FR(1, 3) + "+" + FR(1, 6) + "=1")}. b) Skriv ${fr(5, 8)} som to stambrøker. c) Skriv ${fr(2, 3)} som to ulike stambrøker.`, `a) ${M(FR(3, 6) + "+" + FR(2, 6) + "+" + FR(1, 6) + "=" + FR(6, 6))} b) ${M(FR(1, 2) + "+" + FR(1, 8))} c) ${M(FR(1, 2) + "+" + FR(1, 6))}`)
  ] },

  { navn: "Gange en brøk med et helt tall", ferd: ["m5-brok-gange"], km: "KM13268 KM13269", antall: 1, inn: [
    `Tuva syr stropper til fallskjermen av tynt bånd. Det skal være tre stropper, og hver av dem er ${fr(2, 5)} meter. Hvor mye bånd går det med?

Vi kan legge sammen: ${M(FR(2, 5) + "+" + FR(2, 5) + "+" + FR(2, 5) + "=" + FR(6, 5))}. Men tre like tall etter hverandre er jo ganging: ${M("3\\cdot" + FR(2, 5))}.`,
    { f: linje({ til: 2, n: 5, b: 480, hopp: [[0, .4, [2, 5]], [.4, .8, [2, 5]], [.8, 1.2, [2, 5]]], merk: [[1.2, "", "rod"]], alt: "Tallinje fra 0 til 2 delt i femdeler, med tre hopp på to femdeler" }), t: `Tre hopp på to femdeler. Vi lander på ${M(FR(6, 5) + "=1\\," + FR(1, 5))}` },
    `Hva er det som blir større når vi ganger? *Antallet* biter. Det var 2, og nå er det 3 · 2 = 6. Bitene er fortsatt femdeler, for ingen har kuttet dem. Derfor er det bare telleren som ganges:

$$3\\cdot\\frac{2}{5}=\\frac{3\\cdot 2}{5}=\\frac{6}{5}$$`,
    { feil: `${M("3\\cdot" + FR(2, 5) + "=" + FR(6, 15))} «Jeg ganget oppe og nede, for det er rettferdig.»`, rett: `Å gange både oppe og nede er å **utvide**, og da er brøken like mye verdt som før. ${M(FR(6, 15) + "=" + FR(2, 5))}: Det er bare *én* stropp. Tre stropper må bli mer enn én.`, f: stang([{ n: 5, t: 2, f: "bla", navn: [2, 5] }, { n: 15, t: 6, f: "rod", navn: [6, 15] }], { b: 420, h: 28, strek: [[.4]], alt: "To femdeler og seks femtendeler er like lange" }) },
    { eks: M("4\\cdot" + FR(3, 8)), f: stang([{ n: 8, t: 12, antall: 16, f: "gronn", s: 13, i: [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4].map(String) }], { b: 500, venstre: 10, hele: 2, strek: [[1]], alt: "Fire grupper på tre åttedeler blir tolv åttedeler" }), los: ["Gang telleren: 4 · 3 = 12. Det blir " + fr(12, 8) + ".", `Åtte åttedeler er én hel, og da er det 4 igjen: ${M("1\\," + FR(4, 8))}.`, `Forkort: **${bl(1, 1, 2)}**`] },
    `### Når det er et blandet tall

En øvelse på trening tar ${bl(1, 1, 3)} minutt, og den skal gjøres 5 ganger. Her er to veier til svaret:`,
    { tab: [["Del opp", "Gjør om til én brøk"], [M("5\\cdot 1=5"), M("1\\," + FR(1, 3) + "=" + FR(4, 3))], [M("5\\cdot" + FR(1, 3) + "=" + FR(5, 3) + "=1\\," + FR(2, 3)), M("5\\cdot" + FR(4, 3) + "=" + FR(20, 3))], [M("5+1\\," + FR(2, 3) + "=6\\," + FR(2, 3)), M(FR(20, 3) + "=6\\," + FR(2, 3))]], t: "Samme svar: 6 minutter og 40 sekunder." },
    { feil: `${M("5\\cdot 1\\," + FR(1, 3) + "=5\\," + FR(1, 3))} «5 · 1 er 5, og så er det en tredel.»`, rett: `Tredelen skal også gjøres fem ganger. Du løper ikke det siste stykket bare på den første øvelsen. ${M("5\\cdot" + FR(1, 3) + "=" + FR(5, 3))}, så svaret er ${bl(6, 2, 3)}.` },
    { eks: `En syltetøyoppskrift trenger ${fr(3, 4)} kg sukker. Farida lager 6 porsjoner. Holder det med fire poser sukker på 1 kg?`, los: [`${M("6\\cdot" + FR(3, 4) + "=" + FR(18, 4))}`, "18 : 4 = 4 rest 2, så det er " + M("4\\," + FR(2, 4) + "=4\\," + FR(1, 2)) + " kg.", "Fire poser er en halv kilo for lite. Farida må ha **fem poser**."] },
    { tenk: `Smoothie til én: ${bl(1, 1, 2)} dl yoghurt, ${fr(3, 4)} dl bær og ${fr(1, 2)} banan. Regn ut hvor mye du trenger til 3 personer og til 5 personer.`, svar: `Til 3: ${bl(4, 1, 2)} dl yoghurt, ${bl(2, 1, 4)} dl bær og ${bl(1, 1, 2)} banan. Til 5: ${bl(7, 1, 2)} dl yoghurt, ${bl(3, 3, 4)} dl bær og ${bl(2, 1, 2)} banan.` },
    { gjor: `Finn en oppskrift hjemme eller på nettet som er til fire. Regn den om så den passer til dem som bor hos deg, eller til hele klassen. Hvilke mål er lette å gjøre om? Hvilke er vanskelige? (Halvannet egg er ikke lett.)

Skriv den nye oppskriften pent, med alle brøkene så enkle som mulig.`, navn: "Regn om en oppskrift" }
  ], oppg: [
    O(1, `Regn ut. a) ${M("2\\cdot" + FR(3, 7))} b) ${M("4\\cdot" + FR(1, 9))} c) ${M("3\\cdot" + FR(2, 11))}`, `a) ${fr(6, 7)} b) ${fr(4, 9)} c) ${fr(6, 11)}`),
    O(1, `Skriv som et gangestykke, og regn ut. ${M(FR(2, 9) + "+" + FR(2, 9) + "+" + FR(2, 9) + "+" + FR(2, 9))}`, `${M("4\\cdot" + FR(2, 9) + "=" + FR(8, 9))}`),
    O(2, `Regn ut, og skriv svaret så enkelt du kan. a) ${M("6\\cdot" + FR(1, 4))} b) ${M("5\\cdot" + FR(3, 5))} c) ${M("8\\cdot" + FR(2, 3))}`, `a) ${bl(1, 1, 2)} b) 3 c) ${bl(5, 1, 3)}`),
    O(3, `Et trappetrinn er ${fr(1, 5)} m høyt. a) Hvor høyt er 12 trinn? b) Hvor mange trinn må til for å komme 4 m opp?`, `a) ${M(FR(12, 5) + "=2\\," + FR(2, 5))} m b) 5 trinn per meter: 20 trinn`),
    O(3, `En hund går tre turer om dagen, og hver tur er ${bl(1, 1, 4)} km. Hvor langt går den på en dag, og på en uke?`, `${M("3\\cdot 1\\," + FR(1, 4) + "=3\\," + FR(3, 4))} km på en dag. ${M("7\\cdot" + FR(15, 4) + "=" + FR(105, 4) + "=26\\," + FR(1, 4))} km på en uke.`),
    O(4, `Hvilket tall mangler? a) ${M("?\\cdot" + FR(2, 3) + "=4")} b) ${M("6\\cdot" + FR("?", 8) + "=3\\," + FR(3, 4))} c) ${M("5\\cdot" + FR(3, "?") + "=1\\," + FR(1, 2))}`, `a) 6 b) ${M("3\\," + FR(3, 4) + "=" + FR(30, 8))}, så 5 c) ${M(FR(15, "?") + "=" + FR(3, 2))}, så 10`),
    O(5, `Mateo påstår: «${M("3\\cdot" + FR(2, 5))} er det samme som ${fr(2, 5)} av 3.» a) Tegn begge, og finn ut om det stemmer. b) Stemmer det for ${M("4\\cdot" + FR(3, 7))} og ${fr(3, 7)} av 4 også?`, `a) Ja. Tre hopp på ${fr(2, 5)} er ${fr(6, 5)}. Og deler du 3 hele i femdeler, er det 15 biter; to femdeler av dem er 6 biter, altså ${fr(6, 5)}. b) Ja, begge er ${fr(12, 7)}.`)
  ] },

  { navn: "Brøk av et tall", ferd: ["m5-brok-av"], km: "KM13268 KM13269", antall: 1, inn: [
    `Alt under ballongen kan veie 1200 gram, og Sander fører vektregnskapet. Bjørk har gitt ham noen tommelfingerregler:

- Isoporboksen: ${fr(1, 4)} av vekta
- Batteriene: ${fr(1, 5)} av vekta
- Fallskjermen: ${fr(1, 8)} av vekta

Hvor mange gram er ${fr(1, 4)} av 1200? Nå er det 1200 som er den hele. Del i fire like deler: 1200 : 4 = 300. Boksen kan veie 300 gram.

Å finne *én* del er altså bare å dele. Men hva med ${fr(3, 4)} av noe?`,
    { eks: `Hva er ${fr(3, 4)} av 20?`, f: stangAv(4, 3, 5, { hele: "20", del: "3 · 5 = 15" }), los: ["Nevneren er 4. Del i fire like deler: 20 : 4 = 5. Hver del er 5.", "Telleren er 3. Vi vil ha tre av delene: 3 · 5 = 15.", "**15**"] },
    { regel: `**Del på nevneren, og gang med telleren.**

Du deler for å finne ut hvor stor *én* del er. Du ganger fordi du skal ha *flere* av dem.`, navn: "Brøk av et tall" },
    { feil: `${fr(2, 3)} av 18: «18 : 3 = 6. Svaret er 6.»`, rett: `6 er bare ${fr(1, 3)}. Telleren er 2, så du skal ha to slike deler: 2 · 6 = **12**. Se på telleren før du legger fra deg blyanten.`, f: stangAv(3, 2, 6, { b: 380, hele: "18", del: "12", f: "gronn" }) },
    `### Det som blir igjen

Ofte spørres det etter resten. ${fr(3, 8)} av de 240 billettene er solgt. Hvor mange er *ikke* solgt? Du kan regne ut de solgte og trekke fra. Eller du kan tenke at når ${fr(3, 8)} er solgt, er ${fr(5, 8)} igjen, og gå rett på: 240 : 8 = 30, og 5 · 30 = 150.

### Baklengs

Noen ganger vet du hva delen er, men ikke den hele.`,
    { eks: `Idris har programmert ferdig 15 linjer. Det er ${fr(3, 4)} av programmet. Hvor langt blir programmet?`, f: stangAv(4, 3, "", { hele: "?", del: "15 linjer", f: "lilla" }), los: ["Tre av de fire delene er 15 linjer til sammen. Én del er 15 : 3 = 5 linjer.", "Hele programmet er fire deler: 4 · 5 = **20 linjer**.", `Sjekk ved å gå framover: ${fr(3, 4)} av 20 er 15. Det stemmer.`] },
    { feil: `15 er ${fr(3, 4)} av et tall. «15 : 4 går ikke opp, så det finnes ikke noe svar.»`, rett: `15 er ikke den hele, det er **delen**. Den består av *tre* firedeler, så du må dele på 3. Tegn stanga, så ser du hva du har.` },
    `### Når det ikke går opp

${fr(2, 3)} av 10 minutter. 10 : 3 er ikke et helt tall, men det er lov å gange først: 2 · 10 = 20, og 20 : 3 = ${bl(6, 2, 3)}. Rekkefølgen spiller ingen rolle, for å dele i tre og doble er det samme som å doble og dele i tre. Velg det som er lettest.`,
    { eks: `Hva er mest: ${fr(3, 5)} av 40 eller ${fr(5, 6)} av 30?`, los: [`${fr(3, 5)} av 40: 40 : 5 = 8, og 3 · 8 = 24.`, `${fr(5, 6)} av 30: 30 : 6 = 5, og 5 · 5 = 25.`, `**${fr(5, 6)} av 30** er mest. 40 er større enn 30, men brøken bestemmer også.`] },
    { tenk: `Et tall er blitt borte. Du vet at ${fr(1, 2)} av tallet er 6 mer enn ${fr(1, 3)} av tallet. Hvilket tall er det? Tegn en stang som er delt i seks.`, svar: `En halv er 3 av 6 deler, og en tredel er 2 av 6 deler. Forskjellen er én seksdel, og den er 6. Tallet er 36.` },
    { gjor: `Dere trenger to terninger og 36 små ting, for eksempel erter, perler eller knapper. Legg dem i en haug i midten.

Kast begge terningene og lag en brøk med det minste tallet øverst. Finn brøken av 12, og ta så mange erter fra haugen. Kaster du 2 og 3, er det ${fr(2, 3)} av 12, altså 8. Går det ikke opp, eller er det ikke nok erter igjen, står du over. To like gir alle 12.

Den som har flest når haugen er tom eller ingen kan ta mer på tre runder, vinner. Hvilke kast går aldri opp?`, navn: "Spill: Ertetyven" }
  ], oppg: [
    O(1, `Regn ut. a) ${fr(1, 3)} av 27 b) ${fr(1, 7)} av 56 c) ${fr(1, 10)} av 350`, "a) 9 b) 8 c) 35"),
    O(2, `Regn ut. a) ${fr(2, 5)} av 30 b) ${fr(5, 6)} av 42 c) ${fr(3, 8)} av 64 d) ${fr(7, 10)} av 90`, "a) 12 b) 35 c) 24 d) 63"),
    O(3, `Alt under ballongen veier 1200 gram. Hvor mange gram er det? a) batteriene, ${fr(1, 5)} b) fallskjermen, ${fr(1, 8)} c) kameraet, ${fr(3, 20)} d) radiosenderen, ${fr(3, 40)}`, "a) 240 g b) 150 g c) 3 · 60 = 180 g d) 3 · 30 = 90 g"),
    O(3, `Hvilket tall er det? a) ${fr(2, 3)} av tallet er 14. b) ${fr(4, 5)} av tallet er 36. c) ${fr(3, 10)} av tallet er 21.`, "a) 21 b) 45 c) 70"),
    O(4, `En bok er på 180 sider. Mehmet leste ${fr(1, 4)} på lørdag og ${fr(2, 5)} på søndag. a) Hvor mange sider er lest? b) Hvor stor del av boka er igjen?`, `a) 45 + 72 = 117 sider b) 63 av 180 sider er igjen. ${M(FR(63, 180) + "=" + FR(7, 20))}`),
    O(4, `Finn feilen. «${fr(3, 5)} av 45 er 75, for 45 : 3 = 15 og 15 · 5 = 75.»`, `Teller og nevner er byttet om. ${fr(3, 5)} er mindre enn en hel, så svaret må bli mindre enn 45. Riktig: 45 : 5 = 9, og 3 · 9 = 27.`),
    O(5, `En kake er delt mellom fire venner. Lea tok ${fr(1, 3)}. Hassan tok ${fr(1, 4)} av det som var igjen. Så tok Nils ${fr(1, 3)} av det som var igjen da, og Kim fikk resten. Hvem fikk mest? Tegn kaka som 12 like biter.`, `Lea 4 biter. Da er det 8 igjen, og Hassan tar 2. Da er det 6 igjen, og Nils tar 2. Kim får 4. Lea og Kim fikk like mye, og mest.`)
  ] },

  { navn: "Oppgaver med brøk", ferd: ["m5-brok-tekst"], km: "KM13269 KM13267", antall: 1, inn: [
    `«En flaske har ${fr(3, 4)} liter saft. Vi drikker ${fr(1, 2)} liter. Hvor mye er igjen?»

I virkeligheten står det aldri et regnestykke på flaska. Du må finne det selv, og det er den vanskeligste delen. Fire spørsmål hjelper:`,
    { tab: [["Steg", "Spør deg selv", "I saftoppgaven"], ["1", "Hva vet jeg?", `Det var ${fr(3, 4)} liter, og ${fr(1, 2)} liter ble drukket.`], ["2", "Hva spørres det om?", "Hvor mye er igjen."], ["3", "Hva skjer? Hva må jeg regne?", `Noe blir borte: ${M(FR(3, 4) + "-" + FR(1, 2) + "=" + FR(1, 4))}`], ["4", "Kan svaret stemme?", `${fr(1, 4)} liter er mindre enn det var. Ja.`]] },
    `Steg 3 er lettest hvis du **tegner en stang** av det som skjer. Du trenger ikke tegne pent.`,
    { feil: `«Ada har ${fr(3, 4)} liter maling. Det er ${fr(1, 8)} liter **mer** enn Bo har. Hvor mye har Bo?» «Det står *mer*, så jeg plusser: ${fr(7, 8)}.»`, rett: `Ordene kan lure deg. Ada har mest, så Bo må ha **mindre**: ${M(FR(6, 8) + "-" + FR(1, 8) + "=" + FR(5, 8))} liter. Se på hva som skjer, ikke på enkeltord.`, f: stang([{ n: 8, t: 6, f: "bla", navn: "Ada" }, { n: 8, t: 5, f: "oransje", navn: "Bo" }], { b: 420, h: 28, alt: "Ada har seks åttedeler. Bo har fem åttedeler." }) },
    { tab: [["Det som skjer", "Da regner du"], ["Noe legges sammen", "+"], ["Noe blir borte, eller du vil vite forskjellen", "−"], ["Det samme kommer mange ganger", "·"], ["Noe deles likt, eller du vil finne en brøk **av** noe", ": (og så · med telleren)"]], t: "Se for deg det som skjer." },
    `### Av hva?

Dette er den luringen flest går på. «Mei brukte ${fr(1, 3)} av pengene på bøker og ${fr(1, 4)} av **resten** på mat.» Den siste brøken er ikke av alle pengene. Den er av det som var igjen.`,
    { eks: `Mei har 240 kr. Hun bruker ${fr(1, 3)} på bøker og ${fr(1, 4)} av resten på mat. Hvor mye er igjen?`, f: svg(460, 118, R(10, 30, 140, 40, "bla", { o: .6 }) + TX(80, 56, "80 bøker", { s: 15 }) + [0, 1, 2, 3].map(i => R(150 + i * 75, 30, 75, 40, i ? HV : "oransje", { o: i ? 1 : .6 })).join("") + TX(187, 56, "40 mat", { s: 14 }) + [1, 2, 3].map(i => TX(187 + i * 75, 56, "40", { s: 15 })).join("") + P("M11 24v-7H449v7", "none") + TX(230, 13, "240 kr", { s: 14 }) + P("M151 76v7H449v-7", "none", { k: "gronn" }) + TX(300, 103, "resten: 160 kr", { s: 15, f: "gronn" }), "En stang på 240 kroner. En tredel, 80, er bøker. Resten er 160 og er delt i fire deler på 40. En av dem er mat.", 460), los: ["Bøker: 240 : 3 = 80 kr. Da er resten 160 kr.", "Mat: En firedel av **160**, ikke av 240: 160 : 4 = 40 kr.", "Igjen: 160 − 40 = **120 kr**. Hun har altså akkurat halvparten igjen."] },
    `### Lag oppgaven selv

Den beste måten å skjønne en oppgavetype på er å lage den. Oppgaven må ha **nok tall** til at den kan løses, og et **spørsmål** til slutt.`,
    { eks: `Lag en oppgave som passer til ${M("4\\cdot" + FR(2, 3))}.`, los: ["Fire like ganger av to tredeler. Hva kan komme fire ganger? Turer, porsjoner, runder.", `Forslag: «En runde rundt vannet er ${fr(2, 3)} km. Hassan løper fire runder. Hvor langt er det?»`, `Prøv den: ${M(FR(8, 3) + "=2\\," + FR(2, 3))} km. Det er en rimelig løpetur, så oppgaven er god.`, `Dette passer **ikke**: «Hassan løper ${fr(2, 3)} km og så 4 km til.» Det er pluss.`] },
    { tenk: "Hva mangler i denne oppgaven? «Noen pizzaer skal deles likt på seks personer. Hvor mye får hver?» Rett den, og løs den.", svar: `Vi vet ikke hvor mange pizzaer det er. For eksempel: «Fire pizzaer …» Da får hver ${M(FR(4, 6) + "=" + FR(2, 3))} pizza.` },
    { gjor: `Lag tre brøkoppgaver hver, på hver sin lapp: én med pluss eller minus, én med ganging og én med «brøk av». Skriv løsningen på baksiden.

Bytt lapper. Den som får oppgaven, skal både **løse** den og gi den en karakter: Var det nok tall? Var det et tydelig spørsmål? Kunne den misforstås? Rett den opp sammen hvis den ikke var god nok.`, navn: "Oppgavefabrikken" },
    { tenk: `**Sjekkpunkt 4.** Fuglekongen trenger ${bl(1, 1, 2)} m snor mellom ballongen og fallskjermen og ${fr(3, 4)} m mellom fallskjermen og boksen. I tillegg er det fire knuter, og hver av dem bruker ${fr(1, 8)} m. Laget har 3 m. Rekker det? Hvor mye blir til overs, eller hvor mye mangler?`, svar: `Knutene: ${M("4\\cdot" + FR(1, 8) + "=" + FR(1, 2))} m. Til sammen: ${M("1\\," + FR(1, 2) + "+" + FR(3, 4) + "+" + FR(1, 2) + "=2\\," + FR(3, 4))} m. Det rekker, og det er ${fr(1, 4)} m til overs. Saksa kan brukes.` }
  ], oppg: [
    O(1, `Hva skal regnes: +, −, · eller «brøk av»? (Du trenger ikke regne ut.) a) Du går ${fr(2, 5)} km til skolen og ${fr(1, 5)} km videre til hallen. Hvor langt er det i alt? b) ${fr(3, 4)} av 32 elever har svart. Hvor mange er det? c) En kopp er ${fr(1, 4)} liter. Hvor mye er 7 kopper?`, "a) + b) brøk av c) ·"),
    O(2, `Et teppe er ${fr(7, 8)} meter bredt. Vi klipper av ${fr(1, 4)} meter. Hvor bredt er det nå?`, `${M(FR(7, 8) + "-" + FR(2, 8) + "=" + FR(5, 8))} m`),
    O(3, `En klasse på 24 stemte over hva de skulle gjøre på siste skoledag. ${fr(1, 2)} ville bade, ${fr(1, 3)} ville gå på tur, og resten ville spille ball. a) Hvor mange er det i hver gruppe? b) Hvor stor del ville spille ball?`, `a) 12 bade, 8 tur, 4 ball b) ${M(FR(4, 24) + "=" + FR(1, 6))}`),
    O(3, `Lag en fortelling til hvert regnestykke. a) ${M(FR(5, 6) + "-" + FR(1, 2))} b) ${fr(2, 5)} av 35`, `For eksempel: a) En lekse tar ${fr(5, 6)} time. Etter en halv time tar du pause. Hvor lang tid er igjen? (${fr(1, 3)} time) b) ${fr(2, 5)} av de 35 plantene er tomater. Hvor mange er det? (14)`, { linjer: 5 }),
    O(4, `Finn feilen. «Selda har brukt ${fr(1, 2)} av batteriet om morgenen og ${fr(1, 2)} av resten om kvelden. Da er det tomt.»`, `Halvparten av resten er bare ${fr(1, 4)} av hele batteriet. Det er brukt ${fr(3, 4)}, og ${fr(1, 4)} er igjen.`),
    O(5, `En tønne er ${fr(2, 3)} full av regnvann. Når det tappes ut 30 liter, er den ${fr(1, 2)} full. Hvor mange liter tar tønna?`, `${M(FR(2, 3) + "-" + FR(1, 2) + "=" + FR(1, 6))}. En seksdel av tønna er 30 liter, så hele er 6 · 30 = 180 liter.`)
  ] }
  ],
  samf: svg(560, 292, [[1, "graa"], [2, "rod"], [3, "bla"], [4, "gronn"], [5, "oransje"], [6, "lilla"], [8, "turkis"], [10, "rosa"], [12, "gul"]].map(([n, f], j) => Array.from({ length: n }, (_, i) => R(10 + i * 540 / n, 6 + j * 31, 540 / n, 31, f, { o: .4, w: 1.6 }) + TB(10 + (i + .5) * 540 / n, 21.5 + j * 31, n === 1 ? "1" : [1, n], { s: n === 1 ? 16 : 11.5 })).join("")).join(""), "Brøkmur: Den øverste raden er én hel. Under er den delt i 2, 3, 4, 5, 6, 8, 10 og 12 like deler.", 560),
  sam: [
    `**Brøkmuren** viser hvilke brøker som er like mye. Legg en linjal loddrett. Der to streker står rett under hverandre, er brøkene like store, som ${fr(1, 2)} og ${fr(3, 6)}.`,
    "**Pluss og minus:** Lag like store biter først (samme nevner). Legg så sammen eller trekk fra tellerne. Nevneren står.",
    `**Gange med et helt tall:** Gang bare telleren. ${M("3\\cdot" + FR(2, 5) + "=" + FR(6, 5))}`,
    "Ganger du både oppe og nede, har du bare utvidet brøken.",
    "**Brøk av et tall:** Del på nevneren, og gang med telleren.",
    "**Baklengs:** Vet du hva delen er, deler du på telleren og ganger med nevneren.",
    "**Tekstoppgaver:** Hva vet jeg, hva spørres det om, hva skjer, og kan svaret stemme? Se alltid etter hva brøken er en brøk **av**."
  ] },

/* ==================== 5 BRØK, DESIMALTALL OG PROSENT ==================== */
{ navn: "Brøk, desimaltall og prosent", f: fryseren(),
  laer: ["Forklare hva prosent er, og vise det på en hundrerute", "Skrive det samme tallet som brøk, desimaltall og prosent", "Regne med desimaltall, og vite hvor kommaet skal stå"],
  inn: [
    logg("Loggbok, 37 dager igjen", `Det er minus 57 grader på det kaldeste der oppe. Kulde tømmer batterier. Idris har derfor lagt tingene våre i fryseren på skolekjøkkenet over natta, bak fiskepinnene, med en lapp der det står IKKE SPIS.

I morges tok vi dem ut. Datamaskinen viste **0,8**. Kameraet viste **75 %**. Radiosenderen har bare fem små streker, og **fire av dem** lyste.

«Hvilken klarte seg best?» spurte Mei. Vi stirret på dem alle tre. De snakker ikke samme språk.`, "Skrevet av Johanne"),
    `Brøk, desimaltall og prosent er tre måter å skrive de samme tallene på. Når du kan bytte mellom dem, kan du sammenligne nesten hva som helst.`
  ],
  del: [
  { navn: "Prosent betyr av hundre", ferd: ["m5-prosent"], km: "KM13265", antall: 1, inn: [
    `*Per cento* er italiensk og betyr «av hundre». Folk som skrev det ofte, slurvet mer og mer med det, og til slutt ble det til tegnet **%**.

Se på hundreruta. Alt sammen er 100 ruter, altså 100 %. Hver lille rute er 1 %. Hvor mange prosent er blått?`,
    { rad: [{ f: hundre([[35, "bla"]], { alt: "Hundrerute med 35 blå ruter", maks: 170 }), t: `35 av 100 ruter: **35 %**` }, { f: hundre([[50, "rod"]], { alt: "Hundrerute med 50 røde ruter", maks: 170 }), t: "Halvparten: **50 %**" }, { f: hundre([[7, "gronn"]], { alt: "Hundrerute med 7 grønne ruter", maks: 170 }), t: "Sju ruter: **7 %**" }] },
    `35 % kan også skrives ${fr(35, 100)}, eller 0,35 (trettifem hundredeler). Samme tall, tre måter.

### Hvorfor akkurat hundre?

Fordi da kan vi sammenligne. Laget til Per vant 7 av 20 kamper. Laget til Oda vant 9 av 25. Hvem gjorde det best? Ni er flere enn sju, men de spilte også flere kamper. Gjør begge om til hundredeler, så ser du det:`,
    { eks: "Hvor mange prosent er 7 av 20 og 9 av 25?", los: [`Utvid til 100 i nevneren. 20 · 5 = 100, så ${M(FR(7, 20) + "=" + FR(35, 100))} = **35 %**.`, `25 · 4 = 100, så ${M(FR(9, 25) + "=" + FR(36, 100))} = **36 %**.`, "Laget til Oda gjorde det så vidt best."] },
    { feil: "«7 % er det samme som 0,7.»", rett: `7 % er 7 **hundredeler**: 0,07. Det er bare sju små ruter. 0,7 er 7 *tideler*, sju hele kolonner, og det er 70 %. Er antallet prosent mindre enn 10, må det stå en null rett etter kommaet.`, f: svg(300, 150, G(0, 0, .8, hundre([[7, "rod"]]).replace(/<svg[^>]*>|<\/svg>/g, "")) + G(156, 0, .8, hundre([[70, "gronn"]]).replace(/<svg[^>]*>|<\/svg>/g, "")), "Til venstre en hundrerute med 7 ruter farget, til høyre en med 70 ruter farget", 280) },
    `### Hele er alltid 100 %

Derfor er det lett å finne resten. Er 35 % av batteriet igjen, er 100 − 35 = 65 % brukt opp.

De vanligste brøkene bør du kjenne igjen uten å regne:`,
    { f: svg(480, 176, [[1, "100 %", "graa"], [2, "50 %", "rod"], [4, "25 %", "bla"], [5, "20 %", "oransje"], [10, "10 %", "gronn"]].map(([n, t, f], j) => Array.from({ length: n }, (_, i) => R(10 + i * 460 / n, 6 + j * 34, 460 / n, 28, f, { o: i ? .28 : .7 }) + F.tx(10 + (i + .5) * 460 / n, 26 + j * 34, n === 10 ? t.replace(" ", "\u00a0") : t, { s: n === 10 ? 12 : 15, v: 700 })).join("")).join(""), "Fem stenger som er like lange: 100 prosent, to ganger 50, fire ganger 25, fem ganger 20 og ti ganger 10 prosent", 480), t: `Hel, halv, firedel, femdel og tidel` },
    { visste: `Hvorfor er himmelen svart på 30 000 meter? Fordi det nesten ikke er luft igjen der. Det blå lyset vi ser fra bakken, er sollys som treffer luft og blir spredt i alle retninger. Omtrent **50 %** av all lufta på jorda ligger lavere enn 5500 meter. Omtrent **75 %** ligger lavere enn 10 500 meter, der flyene går. Når Fuglekongen er på toppen, har den omtrent **99 %** av lufta under seg.`, navn: "Svart himmel", f: svg(440, 150, `<rect x="10" y="8" width="420" height="104" fill="#0a1236"/>` + [[0, 5.5, "#8cc4f4", "50 %"], [5.5, 10.5, "#4a8ad8", "25 %"], [10.5, 30, "#1f3f8c", "24 %"]].map(([a, b, f, t]) => `<rect x="${rd(10 + a * 12)}" y="8" width="${rd((b - a) * 12)}" height="104" fill="${f}"/><text x="${rd(10 + (a + b) * 6)}" y="66" font-size="19" font-weight="800" text-anchor="middle" fill="${f === "#8cc4f4" ? "#0d1836" : "#fff"}">${t}</text>`).join("") + `<text x="400" y="66" font-size="16" font-weight="800" text-anchor="middle" fill="#fff">1 %</text>` + [[0, "0"], [5.5, "5500"], [10.5, "10 500"], [30, "30 000 m"]].map(([h, t], i) => F.linje(10 + h * 12, 112, 10 + h * 12, 122, { b: 2.4 }) + TX(10 + h * 12, 142, t, { s: 14 })).join(""), "Lufta fra bakken til verdensrommet, lagt på siden. 50 prosent ligger under 5500 meter, 25 prosent mellom 5500 og 10 500, 24 prosent mellom 10 500 og 30 000, og 1 prosent over.", 440) },
    { tenk: "I en flokk fugler på fjæra er en firedel ender, og 65 % er måker. Resten er vadere. Hvor mange prosent er vadere?", svar: "En firedel er 25 %. 25 + 65 = 90, så resten er 10 %." },
    { gjor: `Lag et rutenett på 10 · 10 ruter. Tegn et bilde ved å fargelegge hele ruter. Bruk minst fire farger, og la noen ruter være hvite.

Skriv en fasit på baksiden: hvor mange prosent det er av hver farge, og hva summen blir. Bytt bilder, og la den andre finne prosentene uten å telle rute for rute. (Det går fort hvis du ser etter hele kolonner.)`, navn: "Hundrerutebilde" }
  ], oppg: [
    O(1, "Hvor mange prosent er farget?", "a) 20 % b) 45 % c) 64 %", { f: svg(480, 160, [[[20, "bla"]], [[45, "oransje"]], [[64, "lilla"]]].map((l, i) => G(i * 162, 18, .76, hundre(l).replace(/<svg[^>]*>|<\/svg>/g, "")) + TX(i * 162 + 10, 14, "abc"[i])).join(""), "Tre hundreruter der noe er farget", 460) }),
    O(1, "Hvor mange prosent mangler på 100? a) 80 % b) 45 % c) 3 % d) 99 %", "a) 20 % b) 55 % c) 97 % d) 1 %"),
    O(2, `Gjør om til prosent. a) ${fr(23, 100)} b) ${fr(3, 10)} c) ${fr(4, 5)} d) ${fr(11, 50)}`, "a) 23 % b) 30 % c) 80 % d) 22 %"),
    O(3, "I en undersøkelse svarte 25 personer. 14 ville ha lengre friminutt, 8 ville ha det som nå, og resten visste ikke. Hvor mange prosent var det av hver?", "56 %, 32 % og 12 %. Til sammen 100 %."),
    O(3, "Skriv som desimaltall. a) 60 % b) 6 % c) 16 % d) 100 %", "a) 0,6 b) 0,06 c) 0,16 d) 1"),
    O(4, "Nora fikk 17 av 20 rette på en prøve og 21 av 25 på den neste. Hvilken gikk best?", `Den første: ${M(FR(17, 20) + "=" + FR(85, 100))} = 85 %. Den andre: ${M(FR(21, 25) + "=" + FR(84, 100))} = 84 %. Den første gikk så vidt best.`),
    O(4, "Finn feilen. På en plakat står det: «40 % liker epler best, 35 % liker pærer best og 30 % liker plommer best.»", "Det blir 105 % til sammen. Hvis alle bare har valgt én frukt, kan det ikke bli mer enn 100 %."),
    O(5, `En femteklasse har 20 elever. 60 % av dem spiller et instrument, og ${fr(1, 4)} av dem som spiller, spiller piano. a) Hvor mange spiller piano? b) Hvor mange prosent av **hele** klassen er det?`, `a) 60 % er ${fr(3, 5)}: 12 elever spiller, og 3 av dem spiller piano. b) ${M(FR(3, 20) + "=" + FR(15, 100))} = 15 %`)
  ] },

  { navn: "Tre måter å skrive det samme på", ferd: ["m5-bdp"], km: "KM13265 KM13267", antall: 1, inn: [
    `Tenk på en person med tre navn: ett i passet, ett kallenavn og ett i telefonlista. Det er samme person. Sånn er det med tall også:`,
    { f: trippel(), t: `De røde prikkene: ${fr(3, 4)}, 0,75 og 75 % er ett og samme sted.` },
    `### Slik bytter du

Alle veiene går gjennom **hundredeler**. Prosent er hundredeler, og de to første desimalene er tideler og hundredeler.`,
    { tab: [["Fra", "Til", "Slik gjør du", "Eksempel"], ["brøk", "prosent", "utvid til 100 i nevneren", `${M(FR(3, 20) + "=" + FR(15, 100))} = 15 %`], ["prosent", "desimaltall", "så mange hundredeler", "15 % = 0,15"], ["desimaltall", "prosent", "les hundredelene", "0,4 = 0,40 = 40 %"], ["prosent", "brøk", "skriv over 100 og forkort", `40 % = ${M(FR(40, 100) + "=" + FR(2, 5))}`]] },
    { eks: `Skriv ${fr(16, 25)} som prosent og desimaltall.`, los: ["25 · 4 = 100, så vi utvider med 4: 16 · 4 = 64.", `${M(FR(16, 25) + "=" + FR(64, 100))}`, "**64 %** og **0,64**"] },
    { eks: "Skriv 0,35 som brøk, så enkel som mulig.", los: ["0,35 er 35 hundredeler: " + fr(35, 100) + ".", "5 går opp i begge: 35 : 5 = 7 og 100 : 5 = 20.", `**${fr(7, 20)}**`] },
    { feil: `«${fr(1, 4)} er 4 %, og 0,5 er 5 %.»`, rett: `Se på sifrene, så ser det fristende ut. Men ${fr(1, 4)} er én av fire like deler, og en firedel av 100 er **25**. 0,5 er fem *tideler*, det samme som 0,50: **50 %**. Fem prosent er 0,05.` },
    `### Når tallene er blandet

Skal du sortere tall som er skrevet på ulike måter, gjør du alle om til den samme. Prosent er ofte lettest, for da får du hele tall.`,
    { eks: `Sorter fra minst til størst: 0,3, ${fr(1, 4)}, 28 %, ${fr(2, 5)}, 0,09`, los: ["0,3 = 30 %. " + M(FR(1, 4)) + " = 25 %. 28 % er klar. " + M(FR(2, 5) + "=" + FR(40, 100)) + " = 40 %. 0,09 = 9 %.", "9, 25, 28, 30, 40.", `**0,09, ${fr(1, 4)}, 28 %, 0,3, ${fr(2, 5)}**`] },
    { eks: "Tilbake til fryseren. Hvilken klarte seg best: datamaskinen (0,8), kameraet (75 %) eller radioen (4 av 5 streker)?", f: stang([{ n: 10, t: 8, f: "gronn", navn: "0,8" }, { n: 20, t: 15, f: "bla", navn: "75 %" }, { n: 5, t: 4, f: "rod", navn: [4, 5] }], { b: 460, h: 30, strek: [[.8]], alt: "Tre stenger. Åtte tideler og fire femdeler er like lange. 75 prosent er litt kortere." }), los: ["Datamaskinen: 0,8 = 0,80 = 80 %.", `Radioen: ${M(FR(4, 5) + "=" + FR(80, 100))} = 80 %.`, "Datamaskinen og radioen har like mye igjen. **Kameraet** har litt mindre."] },
    { tenk: `${fr(1, 8)} er halvparten av ${fr(1, 4)}. Hvor mange prosent er da ${fr(1, 8)}? Og ${fr(3, 8)}? Hvordan skriver du dem som desimaltall?`, svar: `Halvparten av 25 % er 12,5 %. ${fr(3, 8)} er tre ganger så mye: 37,5 %. Som desimaltall: 0,125 og 0,375. Da trenger vi en desimal til, tusendelen.` },
    { snakk: `Når er det vanlig å bruke brøk, når bruker vi desimaltall, og når bruker vi prosent? Finn eksempler på hver, og snakk om hvorfor det er blitt slik.

Tenk på oppskrifter, lengdehopp, tilbud i butikken, musikk, batterier, klokka, valg og temperatur. Hvor ville det sett rart ut om noen byttet?`, navn: "Hvem bruker hva?" },
    { gjor: `Lag 24 kort: åtte tall, hvert skrevet på tre måter. Bruk ${fr(1, 2)}, ${fr(1, 4)}, ${fr(3, 4)}, ${fr(1, 5)}, ${fr(3, 5)}, ${fr(1, 10)}, ${fr(9, 10)} og ${fr(1, 20)}.

**Tripleks:** Legg kortene med baksiden opp. Snu tre kort når det er din tur. Er to av dem like mye, får du 1 poeng og legger dem tilbake. Er alle tre like mye, beholder du dem og får 5 poeng. Snu dem ellers tilbake, og husk hvor de lå.`, navn: "Spill: Tripleks" }
  ], oppg: [
    O(1, "Lag tabellen på et ark, og fyll ut det som mangler.", `${fr(1, 2)} = 0,5 = 50 %. ${fr(1, 4)} = 0,25 = 25 %. ${fr(1, 10)} = 0,1 = 10 %. ${fr(3, 5)} = 0,6 = 60 %. ${fr(9, 100)} = 0,09 = 9 %.`, { f: F.tabell([["Brøk", "Desimaltall", "Prosent"], [fr(1, 2), "", ""], ["", "0,25", ""], ["", "", "10 %"], [fr(3, 5), "", ""], ["", "0,09", ""]]) }),
    O(2, "Skriv som prosent. a) 0,9 b) 0,02 c) 0,55 d) 1,5", "a) 90 % b) 2 % c) 55 % d) 150 %"),
    O(3, "Skriv som brøk, så enkel som mulig. a) 75 % b) 0,6 c) 12 % d) 0,85", `a) ${fr(3, 4)} b) ${fr(3, 5)} c) ${fr(3, 25)} d) ${fr(17, 20)}`),
    O(3, `Hvilket tall er størst i hver gruppe? a) 0,7, ${fr(3, 4)}, 72 % b) ${fr(1, 5)}, 0,02, 15 % c) 0,5, ${fr(12, 25)}, 49 %`, `a) ${fr(3, 4)} (75 %) b) ${fr(1, 5)} (20 %) c) 0,5 (50 %)`),
    O(4, `Finn feilen, og rett den. a) ${fr(3, 5)} = 0,35 b) 0,8 = 8 % c) ${fr(1, 20)} = 20 %`, "a) 0,6 b) 80 % c) 5 %"),
    O(4, `I en skål med 40 drops er 0,25 røde, ${fr(2, 5)} grønne og 10 % gule. Resten er hvite. Hvor mange er det av hver farge?`, "10 røde, 16 grønne, 4 gule og 10 hvite"),
    O(5, `Finn et tall som er mellom ${fr(3, 5)} og 65 %, og skriv det på alle tre måtene. Finn så en brøk med 25 i nevneren og en med 50 i nevneren som begge ligger der.`, `For eksempel 0,62 = 62 % = ${fr(31, 50)}. Mellom 60 % og 65 %: ${fr(16, 25)} er 64 %, og ${fr(31, 50)} er 62 %.`)
  ] },

  { navn: "Regne med desimaltall", ferd: ["m5-desimal"], km: "KM13268 KM13265", antall: [1, 1, 1, 0, 1], inn: [
    `Tidtakeren på 60-meteren roper opp to tider: 9,4 og 9,38. Hvem vant?

På den ene siden av kommaet er det hele. På den andre siden er bitene:`,
    { tab: [["Enere", ",", "Tideler", "Hundredeler"], ["9", ",", "4", "0"], ["9", ",", "3", "8"]], t: "9,4 er det samme som 9,40." },
    `**Tideler** kommer først etter kommaet, så **hundredeler**. Plassene fortsetter altså nedover med den samme regelen som i kapittel 1: Hver plass er verdt en tidel av den til venstre.

38 er mer enn 4. Likevel er 9,38 *mindre* enn 9,4, for 4 tideler er 40 hundredeler. Løperen med 9,38 vant med 2 hundredeler. Vil du sammenligne trygt, setter du på en null, så de har like mange desimaler.

### Pluss og minus: komma under komma`,
    { eks: "3,45 + 1,8", f: stilt(["3,45", "+ 1,80", "5,25"], { strek: [1], farger: { 2: "gronn" }, maks: 180, alt: "3,45 pluss 1,80 stilt opp med komma under komma. Svaret er 5,25." }), los: ["Sett komma under komma. Da står tideler under tideler av seg selv.", "Fyll på med en null: 1,8 = 1,80.", "Hundredeler: 5 + 0 = 5. Tideler: 4 + 8 = 12, altså 2 tideler og 1 hel. Hele: 3 + 1 + 1 = 5.", "**5,25**"] },
    { feil: "3,45 + 1,8 = 3,63 eller 4,53. «45 + 8 er 53, og 3 + 1 er 4.»", rett: "Da er 8 **tideler** lagt sammen med 5 **hundredeler**. Det er som å legge sammen åtte tikroner og fem kroner og si at det er 13 kroner. Overslag: 3,5 + 2 er 5,5, så 4,53 kan ikke stemme." },
    { eks: "5 − 2,37", f: stilt(["5,00", "− 2,37", "2,63"], { strek: [1], farger: { 2: "gronn" }, maks: 180, alt: "5,00 minus 2,37 stilt opp. Svaret er 2,63." }), los: ["5 er et helt tall, men vi kan skrive det 5,00.", "Hundredeler: 0 − 7 går ikke, og det er ingen tideler å veksle. Veksle 1 hel i 10 tideler, og så 1 tidel i 10 hundredeler.", "Nå er det 4 hele, 9 tideler og 10 hundredeler: 10 − 7 = 3, 9 − 3 = 6 og 4 − 2 = 2.", "**2,63**. Du kan også telle oppover: 2,37 → 2,40 → 3 → 5 er 0,03 + 0,6 + 2."] },
    `### Gange med et helt tall

4 · 0,3 er fire ganger 3 tideler. Det er 12 tideler, og ti av dem blir en hel: **1,2**. Det er ikke 0,12, for tidelene slutter ikke å være tideler fordi om det blir mange av dem.`,
    { f: linje({ til: 2, n: 1, fin: 10, b: 480, hopp: [[0, .3, "0,3"], [.3, .6, "0,3"], [.6, .9, "0,3"], [.9, 1.2, "0,3"]], merk: [[1.2, "1,2", "gronn", "ned"]], alt: "Tallinje fra 0 til 2 med fire hopp på 0,3 til 1,2" }) },
    { eks: "Et batteri til radioen koster 24,50 kr. Hva koster seks?", los: ["Overslag: 6 · 25 = 150.", "Regn uten komma: 6 · 2450 = 14 700. Det var to desimaler, så svaret skal ha to: 147,00.", "Eller del opp: 6 · 24 = 144 og 6 · 0,50 = 3. Til sammen 147.", "**147 kr**. Det ligger rett under overslaget, som det skal."] },
    { regel: `**Pluss og minus:** Komma under komma. Fyll på med nuller bakerst.

**Gange med et helt tall:** Regn uten komma. Sett kommaet inn igjen, så det blir like mange desimaler som før. Sjekk med et overslag.`, navn: "Kommaet på plass" },
    { tenk: "Hva skjer når du ganger 2,35 med 10? Og med 100? Sier du «kommaet flytter seg», så prøv å forklare hva som egentlig skjer med sifrene.", svar: "23,5 og 235. Hvert siffer blir verdt ti ganger så mye og rykker en plass til venstre: 2 enere blir 2 tiere, og 3 tideler blir 3 enere. Kommaet står stille mellom enere og tideler." },
    { gjor: `Dere trenger en stoppeklokke som viser hundredeler, for eksempel på en telefon.

1. Prøv å stoppe klokka på **nøyaktig** 5,00 sekunder uten å se. Alle prøver tre ganger.
2. Regn ut hvor langt unna du var hver gang. Stoppet du på 4,83, er det 0,17.
3. Legg sammen de tre avstandene. Den som har minst sum, vinner.

Hva var beste og dårligste forsøk i gruppa? Hvor stor er forskjellen mellom dem?`, navn: "Fem blanke" },
    { tenk: `**Sjekkpunkt 5.** Laget krever at radioen skal ha minst 60 % strøm igjen etter tre timer i fryseren. Idris noterer: Etter én time 0,9. Etter to timer ${fr(39, 50)}. Etter tre timer ${fr(13, 20)}. Skriv alle tallene i prosent. Består radioen? Hvor mye mister den hver time?`, svar: `90 %, 78 % og 65 %. Den består, for 65 % er mer enn 60 %. Den mister 10 første time, 12 neste og 13 den tredje. Den mister altså litt mer og mer. Turen tar to og en halv time, så det bør gå bra.` }
  ], oppg: [
    O(1, "Regn ut. a) 2,3 + 4,5 b) 7,9 − 3,6 c) 0,6 + 0,7 d) 1 − 0,4", "a) 6,8 b) 4,3 c) 1,3 d) 0,6"),
    O(1, "Sett inn < eller >. a) 0,5 ___ 0,45 b) 3,07 ___ 3,7 c) 1,9 ___ 1,12", "a) > b) < c) >"),
    O(2, "Still opp og regn ut. a) 12,6 + 3,85 b) 8,2 − 5,47 c) 20 − 6,35", "a) 16,45 b) 2,73 c) 13,65"),
    O(3, "Regn ut. a) 5 · 0,4 b) 3 · 1,25 c) 8 · 2,6 d) 4 · 9,95", "a) 2 b) 3,75 c) 20,8 d) 39,80 (eller 4 · 10 − 4 · 0,05)"),
    O(3, "Fire venner løper stafett. Tidene er 9,8 s, 10,25 s, 9,64 s og 10,1 s. a) Hvem av dem var raskest: nummer én, to, tre eller fire? b) Hva ble tiden til sammen?", "a) Nummer tre (9,64) b) 39,79 s"),
    O(4, "Finn feilen, og regn riktig. a) 0,8 + 0,5 = 0,13 b) 6 − 1,25 = 5,25 c) 3 · 0,25 = 0,075", "a) 8 + 5 tideler er 13 tideler, altså 1,3. b) 4,75. Sjekk: 5,25 + 1,25 er 6,5. c) Regn uten komma: 75. To desimaler: 0,75."),
    O(4, "Sander veier utstyret i kilogram: kamera 0,18, datamaskin 0,12, radio 0,09 og fallskjerm 0,15. a) Hvor mye veier det til sammen? b) Grensa er 1,2 kg. Hvor mye er det igjen til resten?", "a) 0,54 kg b) 1,20 − 0,54 = 0,66 kg"),
    O(5, "Bruk sifrene 2, 4, 7 og 9 én gang hver, og lag to tall med én desimal. a) Hvilken sum er den største du kan få? b) Hvilken forskjell er den minste du kan få?", "a) 9,4 + 7,2 (eller 9,2 + 7,4) = 16,6 b) 1,8. Det går på to måter: 9,2 − 7,4 og 4,7 − 2,9.")
  ] }
  ],
  samf: (() => { const s = 9.4, t = [[1, 2, "0,5", "50 %", "rod"], [1, 4, "0,25", "25 %", "bla"], [1, 5, "0,2", "20 %", "gronn"], [1, 10, "0,1", "10 %", "oransje"], [1, 100, "0,01", "1 %", "lilla"]];
    return svg(560, 186, t.map(([a, n, d, p, f], k) => { const x = 10 + k * 111.5; let u = ""; for (let i = 0; i < 100; i++) u += `<rect x="${rd(x + Math.floor(i / 10) * s)}" y="${rd(6 + (i % 10) * s)}" width="${s}" height="${s}" fill="${i < 100 / n ? fv(f) : "var(--kort)"}" stroke="var(--ink)" stroke-width=".7"/>`; return u + R(x, 6, 10 * s, 10 * s, "none", { w: 2 }) + BR(x + 14, 136, [a, n], { s: 15 }) + TX(x + 36, 142, "= " + d, { s: 15.5, a: "start", v: 700 }) + TX(x + 36, 168, "= " + p, { s: 15.5, a: "start", v: 700 }); }).join(""), "Fem hundreruter: en halv er 50 prosent, en firedel er 25, en femdel er 20, en tidel er 10, og en hundredel er 1 prosent.", 560); })(),
  sam: [
    "**Prosent** betyr «av hundre». Hele er 100 %.",
    `Brøk til prosent: Utvid til **hundredeler**. ${M(FR(7, 20) + "=" + FR(35, 100))} = 0,35 = 35 %`,
    `Utenat: ${fr(1, 2)} = 0,5 = 50 %, ${fr(1, 4)} = 0,25 = 25 %, ${fr(1, 5)} = 0,2 = 20 % og ${fr(1, 10)} = 0,1 = 10 %.`,
    "0,5 er 50 %, men 0,05 er 5 %.",
    "**Pluss og minus med desimaltall:** Komma under komma, og nuller bakerst når det mangler siffer.",
    "**Gange med helt tall:** Regn uten komma, og sett det inn igjen. Gjør et overslag."
  ] }
])];
}
