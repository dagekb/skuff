/* Fysikk 2, kapittel 7. Tegnesakene kommer fra fysikk-2.js */
{
const { r, S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, kode, rute4, samfig, rakettF, satF, folkF, kloden, kryssF, prikkF, buePil, vinkelF, logg } = BOKER["fysikk-2"].v;
/* ---------- Figurene i kapittel 7 ---------- */
const urF = (x, y, q, v, f = "#fff") => C(x, y, q, f, 2.2) + seri(12, i => { const a = i * Math.PI / 6; return strek(`M${rd(x + (q - 3) * Math.sin(a))} ${rd(y - (q - 3) * Math.cos(a))}L${rd(x + (q - 7) * Math.sin(a))} ${rd(y - (q - 7) * Math.cos(a))}`, KULL, 1.4); }) + strek(`M${x} ${y}V${y - q * .5}`, KULL, 2.6) + strek(`M${x} ${y}L${rd(x + q * .74 * Math.sin(v * Math.PI / 180))} ${rd(y - q * .74 * Math.cos(v * Math.PI / 180))}`, ROD, 2.4);
const aapning7 = () => { const cx = 130, cy = 208, id = "f7a"; return fig(640, 340, `<defs><clipPath id="${id}"><rect width="640" height="340" rx="10"/></clipPath></defs><g clip-path="url(#${id})">` + R(0, 0, 640, 340, "#101d33", 10, 0) + C(cx, cy, 332, "none", 1.6, "#6fa3dc", 'stroke-dasharray="6 7"') + C(cx, cy, 86, "none", 1.6, "#6fa3dc", 'stroke-dasharray="4 5"') + kloden(cx, cy, 78, { w: 1.4 }) + "</g>" + urF(208, 132, 21, -30) + urF(400, 60, 25, 40) + urF(130, 208, 19, 0) + TX(238, 124, "FramSat-1", { s: 18, f: "#fff", a: "start", v: 700 }) + TX(238, 148, "23 mikrosekunder etter", { s: 18, f: "#ffb9a8", a: "start" }) + TX(456, 56, "GPS-satellitt", { s: 18, f: "#fff", a: "start", v: 700 }) + TX(456, 80, "38 mikrosekunder\nforan", { s: 18, f: "#8df0b1", a: "start" }) + TX(268, 262, "tre like klokker,\netter ett døgn", { s: 20, f: "#fff", a: "start", v: 700 }), "Jorda med to satellittbaner og tre klokker. Etter ett døgn er klokka i den lave FramSat-1 23 mikrosekunder etter klokka på bakken, og klokka i en GPS-satellitt høyt oppe er 38 mikrosekunder foran", 620); };
const lysklokkeF = () => { const y1 = 46, y2 = 196, sp = (x, y, b = 76) => R(x - b / 2, y - (y < 100 ? 10 : 0), b, 10, "#c7ccd2", 1, 1.8); return fig(640, 292, TX(82, 20, "følger klokka", { s: 18.5, v: 700 }) + sp(82, y1) + sp(82, y2) + pil(76, y2, 76, y1 + 2, "#e2a100", 4) + pil(90, y1, 90, y2 - 2, "#e2a100", 4) + TX(410, 20, "ser klokka fare forbi", { s: 18.5, v: 700 }) + [240, 410, 580].map(x => sp(x, y1, 64) + sp(x, y2, 64)).join("") + pil(240, y2, 408, y1 + 3, "#e2a100", 4) + pil(410, y1 + 2, 578, y2 - 3, "#e2a100", 4) + strek(`M410 ${y1}V${y2}`, S, 1.8, 'stroke-dasharray="6 6"') + TX(306, 112, "ct/2", { s: 20, i: true, a: "end" }) + TX(400, 146, "d", { s: 20, i: true, a: "end" }) + maalpil(240, 226, 410, 226) + TX(325, 250, "vt/2", { s: 20, i: true }) + pil(470, 254, 560, 254, ORANSJE, 4) + TX(570, 260, "v", { s: 21, i: true, a: "start", f: "#b35c14" }) + TX(68, 146, "d", { s: 20, i: true, a: "end" }) + TX(82, 250, "ett tikk: 2d = ct_0", { s: 17.5, v: 500 }), "En lysklokke med to speil. For den som følger klokka, går lyset rett opp og ned. For den som ser klokka fare forbi, går lyset på skrå opp og på skrå ned, en lengre vei. Halve veien, den halve strekningen klokka flytter seg og avstanden mellom speilene danner en rettvinklet trekant"); };
const gammaF = () => diagram({ b: 560, h: 310, x: [0, 1, .2], y: [0, 8, 2], xn: "fart (brøkdel av lysfarten)", yn: "γ", serier: [{ p: pkt(b => 1 / Math.sqrt(1 - b * b), 0, .99, 200).concat([[.992, 7.92]]), f: ROD }], ekstra: (X, Y) => strek(`M${rd(X(1))} ${rd(Y(8))}V${rd(Y(0))}`, S, 1.8, 'stroke-dasharray="6 6"') + [[.1, 1.005, "elektron i nordlyset nesten her", 0], [.8, 1.667, "0,8c: 1,67", 1], [.6, 1.25, "0,6c: 1,25", 1]].map(([x, y, t, m]) => C(X(x), Y(y), 5, ROD, 1.6) + (m ? TX(X(x) - 10, Y(y) - 12, t, { s: 17.5, a: "end", halo: "#fff" }) : "")).join(""), alt: "Lorentz-faktoren mot fart. Den er nesten 1 fram til omtrent en tredel av lysfarten, 1,25 ved 0,6 og 1,67 ved 0,8 av lysfarten, og går mot uendelig ved lysfarten" });
const myonF = () => { const del = (x, t, h, n, ty, u) => G(x, 0, 1, TX(140, 20, t, { s: 19, v: 700 }) + R(0, 34, 280, 210, "#e6eff7", 6, 1.6) + strek(`M40 ${222 - h}H200`, GRA, 1.8, 'stroke-dasharray="6 6"') + P("M20 222H260V244H20Z", "#9fc3a6", 1.8) + C(110, 222 - h, 8, LILLA, 1.8) + pil(110, 232 - h, 110, 214, LILLA, 3.4) + maalpil(192, 222 - h, 192, 222) + TX(202, 226 - h / 2, n, { s: 19, a: "start" }) + TX(140, 272, ty, { s: 18, v: 500 }) + TX(140, 298, u, { s: 18.5, f: ROD })); return fig(620, 306, del(0, "fra bakken", 162, "15 km", "lufta er tykk", "myonet lever lenge") + del(340, "fra myonet", 34, "0,95 km", "lufta er tynn", "myonet lever kort"), "Det samme myonet sett fra bakken og fra myonet. Fra bakken er strekningen 15 kilometer og myonet lever lenge. Fra myonet er strekningen 0,95 kilometer og levetida kort"); };
const samtidF = () => { const vogn = (y, d, t, u) => G(0, y, 1, (d ? strek("M20 104H620", S, 2.2) : "") + R(130, 26, 330, 66, "#f3f6fa", 6, 2.2) + (d ? [190, 400].map(x => C(x, 98, 8, "#8b96a0", 1.8)).join("") + pil(474, 60, 540, 60, ORANSJE, 4.4) + TX(548, 66, "v", { s: 21, i: true, a: "start", f: "#b35c14" }) : "") + C(d ? 262 : 295, 58, 6, "#e2a100", 1.8) + (d ? pil(254, 58, 134, 58, "#e2a100", 3.6) + pil(270, 58, 390, 58, "#e2a100", 3.6) : pil(287, 58, 134, 58, "#e2a100", 3.6) + pil(303, 58, 456, 58, "#e2a100", 3.6)) + TX(20, 14, t, { s: 18.5, a: "start", v: 700 }) + TX(620, 14, u, { s: 18.5, a: "end", f: ROD })); return fig(640, 238, vogn(0, false, "i toget", "begge vegger samtidig") + vogn(126, true, "fra perrongen", "bakveggen først"), "En lampe midt i en togvogn blinker. I toget når lyset begge veggene samtidig. Fra perrongen beveger vogna seg mot høyre, så lyset når bakveggen før det når framveggen"); };
const energiF = () => diagram({ b: 560, h: 320, L: 60, x: [0, 1, .2], y: [0, 4, 1], xn: "fart (brøkdel av lysfarten)", yn: "kinetisk energi (antall mc²)", serier: [{ p: pkt(b => 1 / Math.sqrt(1 - b * b) - 1, 0, .979, 200), f: ROD, navn: "(γ − 1)mc²", sted: [.77, 2.5] }, { p: pkt(b => b * b / 2, 0, 1, 40), f: BLA, stiplet: true, navn: "½mv²", sted: [.5, .42] }], ekstra: (X, Y) => strek(`M${rd(X(1))} ${rd(Y(4))}V${rd(Y(0))}`, S, 1.8, 'stroke-dasharray="6 6"'), alt: "Kinetisk energi mot fart. Den klassiske kurven når bare en halv gang mc² ved lysfarten. Den relativistiske følger den klassiske ved lav fart, men går mot uendelig nær lysfarten" });
const paarF = () => fig(560, 190, C(210, 95, 14, "#4a7fc0", 2) + strek("M203 95h14", "#fff", 2.6) + C(350, 95, 14, "#d9584a", 2) + strek("M343 95h14M350 88v14", "#fff", 2.6) + TX(210, 136, "elektron", { s: 18 }) + TX(350, 136, "positron", { s: 18 }) + pil(228, 95, 258, 95, S, 2.4) + pil(332, 95, 302, 95, S, 2.4) + [[190, -1], [370, 1]].map(([x, d]) => { const p = Array.from({ length: 60 }, (_, i) => [x + d * (i * 2.1), 48 + 11 * Math.sin(i * .62)]); return strek("M" + p.map(z => z.map(rd).join(" ")).join("L"), "#e2a100", 3) + pil(...p[57], ...[x + d * 142, 48], "#e2a100", 3); }).join("") + TX(100, 26, "511 keV", { s: 18, f: "#9a6b00" }) + TX(460, 26, "511 keV", { s: 18, f: "#9a6b00" }) + TX(280, 52, "etterpå", { s: 18, v: 500 }) + TX(280, 170, "før", { s: 18, v: 500 }), "Et elektron og et positron møtes. Etterpå er begge borte, og to fotoner på 511 kiloelektronvolt farer hver sin vei", 500);
const ekviF = () => { const rom = (x, t, u, m) => G(x, 0, 1, TX(130, 20, t, { s: 18.5, v: 700 }) + R(40, 36, 180, 180, "#f3f6fa", 4, 2.6) + folkF(90, 214, 2.4) + C(168, 104, 9, "#e88b8b", 2) + pil(168, 118, 168, 196, ROD, 3.6) + (m ? P("M96 216L80 246H180L164 216Z", "#8b96a0", 2) + P("M104 248Q130 300 156 248Z", "#ffb067", 0) + pil(18, 180, 18, 76, ORANSJE, 5) + TX(18, 208, "a", { s: 21, i: true, f: "#b35c14" }) : P("M0 216H260V292H0Z", "#9fc3a6", 2)) + TX(130, m ? 316 : 262, u, { s: 18, v: 500 })); return fig(600, 326, rom(0, "langt ute i rommet", "a = 9,81 m/s²", true) + rom(330, "på bakken", "g = 9,81 N/kg", false), "To like rom uten vinduer. Det ene er en rakett langt ute i rommet med akselerasjon 9,81 meter per sekund i andre. Det andre står på bakken. I begge faller en ball mot gulvet på samme måte"); };
const klokkeHoyde = () => { const f = h => { const r = 6.37 + h, k = 3.98e14 / 9e16 / 1e6 * 86400e6; return k * (1 / 6.37 - 1.5 / r); }; return diagram({ b: 600, h: 330, x: [0, 40, 10], y: [-40, 60, 20], xn: "høyde over bakken (1000 km)", yn: "klokka i satellitten foran per døgn (µs)", serier: [{ p: pkt(f, .2, 40, 160), f: ROD }], ekstra: (X, Y) => [[.566, "FramSat-1: −23", 12, 18], [20.19, "GPS: +38", 0, -14], [35.79, "geostasjonær: +46", 0, 28]].map(([h, t, dx, dy], i) => C(X(h), Y(f(h)), 6, KULL, 1.6) + TX(X(h) + dx, Y(f(h)) + dy, t, { s: 18, a: i ? "middle" : "start", halo: "#fff" })).join(""), alt: "Hvor mye klokka i en satellitt i sirkelbane går foran en klokke på bakken per døgn, mot høyden. Lavest er den etter, null ved omtrent 3200 kilometer, og 46 mikrosekunder foran i geostasjonær bane" }); };
const eplefallF = () => { const rom = (x, t, fall, u) => G(x, 0, 1, R(0, 30, 290, 196, "#e6eff7", 6, 1.6) + P("M0 196H290V226H0Z", "#dcc9a0", 1.8) + TX(145, 18, t, { s: 18.5, v: 700 }) + folkF(72, 197, 2.4) + C(206, 78, 9, "#d9584a", 2) + (fall ? pil(206, 94, 206, 180, ROD, 4) : pil(150, 190, 150, 116, ORANSJE, 5) + pil(250, 190, 250, 116, ORANSJE, 5)) + TX(145, 252, u, { s: 18, v: 500 })); return fig(610, 262, rom(0, "sett fra stranda", true, "eplet akselererer nedover") + rom(320, "sett fra eplet", false, "stranda akselererer oppover"), "Samme hendelse sett fra to steder. Fra stranda faller eplet ned. Fra eplet er eplet i ro, og stranda med personen på akselererer oppover"); };
const chirpF = () => { const tc = .2, f = t => 35 * Math.pow((tc - t) / .2, -.375), n = 1200; let fase = 0; const p = []; for (let i = 0; i < n; i++) { const t = i / n * .1995, dt = .1995 / n, F0 = Math.min(f(t), 250); fase += 2 * Math.PI * F0 * dt; p.push([t * 1000, .32 * Math.pow(F0 / 35, .667) * Math.sin(fase)]); } const [t1, a1] = p[p.length - 1]; const amp = .32 * Math.pow(250 / 35, .667); for (let i = 1; i < 80; i++) { const t = .1995 + i * .0002; fase += 2 * Math.PI * 250 * .0002; p.push([t * 1000, amp * Math.exp(-i * .0002 / .004) * Math.sin(fase)]); } return diagram({ b: 600, h: 280, x: [0, 220, 50], y: [-1.5, 1.5, .5], xn: "tid (ms)", yn: "endring i lengde (10⁻²¹ av lengden)", serier: [{ p, f: LILLA, w: 2.2 }], alt: "Beregnet signal fra to sorte hull som smelter sammen: svingningene blir raskere og sterkere fram til sammensmeltingen ved 200 millisekunder, og så dør de ut" }); };
const samfig7 = () => samfig([
  { t: "Fart", f: "#e7eff7", u: TX(16, 72, "γ = 1/√(1 − v²/c²)", { s: 20, a: "start", f: ROD }) + TX(16, 106, "t = γt_0", { s: 20, a: "start" }) + TX(130, 106, "L = L_0/γ", { s: 20, a: "start" }) + TX(16, 140, "egentida er kortest", { s: 18, a: "start", v: 500 }) },
  { t: "Energi", f: "#e7eff7", u: TX(16, 72, "E_0 = mc²", { s: 20, a: "start" }) + TX(16, 106, "E = γmc²", { s: 20, a: "start" }) + TX(16, 140, "E_k = (γ − 1)mc²", { s: 20, a: "start", f: ROD }) },
  { t: "Gravitasjon", f: "#fbf0d8", u: TX(16, 72, "fritt fall = rett fram", { s: 19, a: "start" }) + TX(16, 106, "i krum romtid", { s: 19, a: "start" }) + TX(16, 140, "klokker går saktere nede", { s: 18, a: "start", v: 500 }) },
  { t: "Tall", f: "#fbf0d8", u: TX(16, 72, "høyde: Δt/t = gh/c²", { s: 19, a: "start" }) + TX(16, 106, "sort hull: r_s = 2GM/c²", { s: 19, a: "start" }) + TX(16, 140, "GPS: 45,6 − 7,2 = 38 µs/døgn", { s: 18, a: "start", f: ROD }) }
], "Fire ruter: Lorentz-faktoren med tid og lengde, energi, gravitasjon som krum romtid, og tall for klokker og sorte hull");
BOKER["fysikk-2"].mer = [...(BOKER["fysikk-2"].mer || []), () => [
{ navn: "Relativitet", f: aapning7(),
  laer: ["forklare tidsutvidelse, lengdekontraksjon og samtidighet ut fra to enkle påstander", "regne med Lorentz-faktoren og vite når du kan la være", "regne ut hvileenergi, total energi og kinetisk energi for partikler nær lysfarten", "forklare hva Einstein mente med at gravitasjon ikke er en kraft", "forklare hvorfor satellittklokker må korrigeres, og regne ut hvor mye"],
  inn: [
    r`Sett en nøyaktig klokke i FramSat-1 og en helt lik klokke på stranda på Andøya. Etter ett døgn er klokka i satellitten 23 mikrosekunder *etter*. Gjør det samme med en GPS-satellitt høyere oppe. Den klokka er 38 mikrosekunder *foran*.

Det er ikke noe galt med klokkene. De har rett, alle tre. Det er tida som ikke er den samme.

Tidligere i boka har vi tatt noen ting for gitt uten å si fra. Tida går likt for alle. En meter er en meter. Massen er alltid bevart. Gravitasjonen er en kraft. I 1905 satt Albert Einstein på patentkontoret i Bern og viste at de tre første er feil. Ti år senere tok han den siste. Svaret vårt fra kapittel 3, «ingenting holder den oppe, den faller», overlever. Men det får en helt ny mening.`
  ],
  del: [
  { navn: "Når tida strekker seg", ferd: ["fy2-tid"], km: "KM5122", antall: [1, 1, 1, 1, 1], inn: [
    r`Loggen i forrige kapittel sluttet med en underlighet. En ladning som farer forbi en magnet, kjenner en magnetkraft. En magnet som farer forbi en ladning, induserer et elektrisk felt. To ulike forklaringer, men nøyaktig samme dytt. Einstein mente at fysikken ikke kunne vite hvem av dem som *egentlig* var i ro. Han bygde teorien på to påstander:`,
    { regel: r`1. **Naturlovene er de samme** for alle som beveger seg med konstant fart i forhold til hverandre.
2. **Lysfarten i vakuum er den samme for alle**, $c = 3,00 \cdot 10^8$ m/s, uansett hvor fort de selv eller lyskilden går.`, navn: "Den spesielle relativitetsteorien" },
    r`Den første høres selvsagt ut. Du kan drikke kaffe i et fly. Den andre er vill. Løper du etter et lysglimt med halve lysfarten, burde det trekke fra deg med halv fart. Det gjør det ikke. Det farer fra deg med $c$, og den som står stille, ser det *samme* glimtet fare fra seg med $c$. Skal begge ha rett, må de være uenige om noe annet. De er uenige om tid og lengde.

### Lysklokka

Bygg en klokke av to speil og et lysglimt som spretter mellom dem. Et tikk er en tur fram og tilbake.`,
    { f: lysklokkeF(), t: "Lyset går en lengre vei for den som ser klokka fare forbi. Med samme lysfart tar det lengre tid." },
    r`La $t_0$ være tida for et tikk målt av den som følger klokka, og $t$ tida for det samme tikket målt av den som ser den fare forbi. Pytagoras på den halve trekanten gir

$$\left(\frac{ct}{2}\right)^2 = \left(\frac{ct_0}{2}\right)^2 + \left(\frac{vt}{2}\right)^2$$

Løs for $t$, og du har resultatet. Det trengs ikke mer matematikk enn i ungdomsskolen for å velte Newton.`,
    { regel: r`En klokke som farer forbi med farten $v$, går saktere:

$$t = \gamma t_0 \qquad \gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}}$$

$\gamma$ er **Lorentz-faktoren**. $t_0$ er **egentida**: tida på en klokke som er til stede ved både begynnelsen og slutten. Den er alltid kortest.

En ting som farer forbi, er kortere i fartsretningen: $L = \frac{L_0}{\gamma}$. **Egenlengden** $L_0$ måles av den som er i ro i forhold til tingen, og er alltid lengst.`, navn: "Tidsutvidelse og lengdekontraksjon" },
    { f: gammaF(), t: "Ved vanlige farter er γ så nær 1 at ingen merker noe. For FramSat-1 er den 1,0000000003." },
    r`### Regn det ut i lufta over deg

Kosmisk stråling treffer lufta omtrent 15 km oppe og lager **myoner**, tunge slektninger av elektronet. Et myon lever i snitt bare 2,2 µs før det går i stykker. Likevel går det flere hundre av dem gjennom deg hvert minutt.`,
    { eks: r`Et myon lages 15 km oppe og har farten $0,998c$. a) Hvor langt kommer det på 2,2 µs uten tidsutvidelse? b) Hvor langt kommer det i snitt med? c) Hvordan ser det ut for myonet?`, navn: "Partikkelen som burde vært død", f: myonF(), los: [
      r`**a)** $s = 0,998 \cdot 3,00 \cdot 10^8 \cdot 2,2 \cdot 10^{-6}\text{ m} = 660\text{ m}$. Etter en slik regning burde nesten ingen nå bakken.`,
      r`**b)** $\gamma = \frac{1}{\sqrt{1 - 0,998^2}} = 15,8$. Fra bakken lever myonet $15,8 \cdot 2,2\text{ µs} = 35\text{ µs}$ og rekker $10\text{ km}$ i snitt. Omtrent en firedel av dem når helt ned.`,
      r`**c)** Myonet merker ingenting til noen lang levetid. Det lever i 2,2 µs. Men for myonet er det *jorda* som kommer farende, og de 15 kilometerne er bare $\frac{15}{15,8}\text{ km} = 0,95\text{ km}$.`,
      r`**Rimelig?** De to er uenige om både tida og lengden, men helt enige om det som skjer: Myonet når bakken.`] },
    r`Det er regelen for all relativitetsteori. Folk kan være uenige om målinger, men aldri om *hendelser*.

### Samtidig for hvem?`,
    { f: samtidF(), t: "Lyset har samme fart i begge retninger for begge. Da kan de ikke være enige om hva som er samtidig." },
    r`En lampe blinker midt i en togvogn. I toget når lyset veggene samtidig. Fra perrongen går lyset også like fort begge veier, men bakveggen kjører *mot* lyset og blir truffet først. Begge har rett. **Samtidighet** er ikke noe hendelser *har*. Det avhenger av hvem som spør. «Akkurat nå» på en annen planet er et uttrykk uten bestemt mening.

### Tvillingene

Den ene tvillingen reiser til en stjerne og tilbake med $0,8c$. Den andre blir hjemme. For begge er det den andre som farer av gårde, så hvem er yngst når de møtes? Den som reiste. Situasjonen er ikke lik for de to, for bare den ene har snudd. Den som snur, bytter referansesystem midtveis og kjenner det i magen.`,
    { eks: r`Stjerna er 8,0 lysår unna, og skipet går med $0,80c$. Hvor lang tid tar turen dit a) målt fra jorda og b) i skipet? c) Hvor langt er det dit, målt fra skipet?`, navn: "Åtte lysår", los: [
      r`**a)** $t = \frac{8,0}{0,80}\text{ år} = 10\text{ år}$.`,
      r`**b)** $\gamma = \frac{1}{\sqrt{1 - 0,80^2}} = 1,67$. Klokka i skipet er til stede ved både start og ankomst, så den viser egentida: $\frac{10}{1,67}\text{ år} = 6,0\text{ år}$.`,
      r`**c)** $L = \frac{8,0}{1,67}\text{ lysår} = 4,8\text{ lysår}$. Kontroll: 4,8 lysår på 6,0 år er $0,80c$. Det stemmer.`] },
    { feil: r`Mange bytter om på $t$ og $t_0$ fordi de setter «$t_0$ = tida på jorda».`, rett: r`Spør: Hvilken klokke er *på stedet* både når det begynner og når det slutter? Den viser $t_0$. For en romreise er det klokka i skipet. For et myon er det myonets egen.` }
  ], oppg: [
    { grad: 2, sp: r`Finn $\gamma$ for $v = 0,60c$. Et romskip passerer jorda med denne farten. Mannskapet ser en film som varer i 2,0 timer etter klokka om bord. Hvor lenge varer den målt fra jorda? Skipet er 100 m langt for mannskapet. Hvor langt er det målt fra jorda?`, svar: r`$\gamma = \frac{1}{\sqrt{1 - 0,36}} = 1,25$. $t = 1,25 \cdot 2,0 = 2,5$ timer. $L = \frac{100}{1,25} = 80$ m.` },
    { grad: 3, sp: r`I 1971 tok Hafele og Keating med seg atomklokker på rutefly rundt jorda. Regn på et fly som går 250 m/s i 10 timer. Hvor mye går klokka etter på grunn av farten? (Bruk at $\gamma - 1 \approx \frac{v^2}{2c^2}$ når $v$ er liten.) Hvorfor går det ikke an å bruke kalkulatoren rett på formelen for $\gamma$?`, svar: r`$\gamma - 1 = \frac{250^2}{2 \cdot (3,00 \cdot 10^8)^2} = 3,5 \cdot 10^{-13}$. På 36 000 s blir det $1,3 \cdot 10^{-8}$ s = 13 ns.
$\frac{v^2}{c^2} = 7 \cdot 10^{-13}$. Mange kalkulatorer runder $1 - 7 \cdot 10^{-13}$ slik at svaret blir unøyaktig eller nøyaktig 1.` },
    { grad: 4, sp: r`Hvor fort må et romskip gå for at mannskapet skal rekke fram til en stjerne 100 lysår unna på 40 år av sitt eget liv? Hvor lang tid går det på jorda?`, svar: r`$\frac{100}{v} = \gamma \cdot 40$ (med $v$ i $c$ og tid i år). $\frac{100}{40} = 2,5 = \gamma v = \frac{v}{\sqrt{1 - v^2}}$. Da er $v^2 = \frac{6,25}{7,25}$ og $v = 0,928c$. På jorda går det $\frac{100}{0,928} = 108$ år.` },
    { grad: 5, sp: r`En stang som er 10 m lang i ro, bæres med $0,87c$ gjennom en låve som er 5,0 m lang og har dører i begge ender. Fra låven er stanga 5,0 m og får akkurat plass, så bonden lukker begge dørene samtidig og åpner dem igjen. Men for den som bærer stanga, er det låven som er kort: 2,5 m. Hvordan kan begge ha rett?`, svar: r`Nøkkelordet er «samtidig». For bonden lukkes dørene samtidig. For bæreren gjør de ikke det: Den fremste døra lukkes og åpnes *først*, før fronten av stanga når den, og den bakerste lukkes senere, når den bakerste enden er inne. Stanga er aldri helt inne i låven for bæreren. Begge er enige om det som faktisk skjer: Stanga treffer ingen dør.` }
  ] },
  { navn: "Masse er energi", ferd: ["fy2-energimasse"], km: "KM5122", antall: [1, 1, 1, 1, 1], inn: [
    r`Når tid og lengde må endres, må energi også det. Einstein så dette noen måneder senere samme år og skrev en artikkel på tre sider. Konklusjonen er den mest kjente formelen som finnes, og den sier mer enn folk flest tror.`,
    { regel: r`**Hvileenergien** til noe med massen $m$: $E_0 = mc^2$

**Total energi** når det har farten $v$: $E = \gamma mc^2$

**Kinetisk energi** er forskjellen: $E_k = (\gamma - 1)mc^2$`, navn: "Masse og energi" },
    r`Den første linja sier at en ting i ro har energi bare ved å *finnes*. Mengden er vanvittig, siden $c^2$ er $9 \cdot 10^{16}$. Ett gram svarer til $9 \cdot 10^{13}$ J, eller 25 GWh. Det er en sjettedel av det vindparken på Ånstadblåheia lager på et år. (Du kan ikke bare hente det ut. Det skal vi komme til.)

Regelen gjelder også andre veien: All energi har masse. En varm kopp te veier mer enn en kald. En strukket strikk veier mer enn en slapp. Forskjellen er bare for liten til å måles.

### Hvor ble det av ½mv²?

Den tredje formelen ligner ikke på det du har brukt i to år. Prøv med liten fart. Da er $\gamma - 1 \approx \frac{v^2}{2c^2}$, og

$$E_k = (\gamma - 1)mc^2 \approx \frac{v^2}{2c^2} \cdot mc^2 = \frac{1}{2}mv^2$$

Newton tok altså ikke feil. Han hadde et spesialtilfelle.`,
    { f: energiF(), t: "Under en tidel av lysfarten er forskjellen mindre enn én prosent." },
    r`Grafen viser også hvorfor ingenting med masse når lysfarten. Energien går mot uendelig. Du kan dytte så mye du vil, og farten øker mindre og mindre. Det er ikke fordi motoren er for svak eller fordi noe bremser. Energien går inn, men den viser seg som større $\gamma$ og nesten ikke som større fart. Den øverste farten i universet er ikke en sperre noen har satt opp. Den ligger i hvordan tid og rom henger sammen.`,
    { eks: r`Elektroner akselereres over a) 5,0 kV, som i nordlyset, og b) 1,0 MV. Hvileenergien til et elektron er 511 keV. Finn farten, og sammenlign med $\frac{1}{2}mv^2$.`, navn: "Når holder ikke Newton lenger?", los: [
      r`**a)** $\gamma = 1 + \frac{E_k}{mc^2} = 1 + \frac{5,0}{511} = 1,0098$.`,
      r`**Farten:** $v = c\sqrt{1 - \frac{1}{\gamma^2}} = 0,139c = 4,17 \cdot 10^7\text{ m/s}$. Newton ga $4,19 \cdot 10^7\text{ m/s}$. Vi slapp unna med det i kapittel 4.`,
      r`**b)** $\gamma = 1 + \frac{1000}{511} = 2,96$, og $v = 0,94c$. Newton gir $1,98c$, nesten to ganger lysfarten.`,
      r`**Rimelig?** Regel: Sammenlign $E_k$ med $mc^2$. Er den mindre enn en hundredel, kan du bruke $\frac{1}{2}mv^2$. Er de omtrent like store, må du bruke $\gamma$.`] },
    r`Legg merke til at vi aldri trengte kilogram. I partikkelfysikken oppgir man *masser* i energienheter: Elektronet er 511 keV og protonet 938 MeV. Protonene i LHC hadde 6,8 millioner MeV. Da er $\gamma = 7250$, og de gikk bare tre meter per sekund saktere enn lyset.

### Å hente det ut

I all energiomforming endrer massen seg. Når bensin brenner, veier eksosen en ti-milliarddel mindre enn det som gikk inn. I kjernereaksjoner er endringen millioner av ganger større, fordi kreftene i kjernen er så sterke.`,
    { f: F.bilde("fusjon", { navn: true }), t: "Fusjon av deuterium og tritium, reaksjonen man vil bruke i ITER." },
    { eks: r`Når deuterium (2,01410 u) og tritium (3,01605 u) smelter sammen, blir det helium-4 (4,00260 u) og et nøytron (1,00866 u). Hvor mye energi frigjøres?`, navn: "To hundredels u", los: [
      r`**Massen som mangler:** $2,01410 + 3,01605 - 4,00260 - 1,00866 = 0,01889$, altså 0,01889 u.`,
      r`**Energien:** $E = mc^2 = 0,01889 \cdot 1,66 \cdot 10^{-27} \cdot (3,00 \cdot 10^8)^2\text{ J} = 2,82 \cdot 10^{-12}\text{ J} = 17,6\text{ MeV}$.`,
      r`**Rimelig?** Å brenne et karbonatom gir omtrent 4 eV. Her får vi fire millioner ganger mer fra noe som er lettere. Bare 0,4 % av massen ble brukt.`] },
    r`Sola gjør noe lignende med vanlig hydrogen. Den sender ut $3,8 \cdot 10^{26}$ W, og det svarer til $\frac{3,8 \cdot 10^{26}}{c^2} = 4,2 \cdot 10^9$ kg hvert sekund. Sola blir over fire millioner tonn lettere *i sekundet*. Den har holdt på i 4,6 milliarder år og har mistet mindre enn en tusendel.

### Alt eller ingenting

Den eneste måten å hente ut *all* hvileenergien på er å la en partikkel møte antipartikkelen sin.`,
    { f: paarF(), t: "Energi, ladning og bevegelsesmengde er bevart. Derfor blir det to fotoner i motsatt retning." },
    r`På sykehus gjøres dette hver dag. I en **PET-undersøkelse** får pasienten et stoff som sender ut positroner. Hvert av dem møter et elektron etter en millimeter eller to, og to fotoner på 511 keV farer hver sin vei. Detektorer rundt pasienten fanger dem, og linja mellom dem går gjennom stedet det skjedde. Slik finner legene små svulster uten å åpne kroppen. Tenk på det neste gang noen sier at relativitetsteori ikke angår folk.`,
    { feil: r`Mange sier at massen øker når noe går fort.`, rett: r`Det sto i eldre bøker, men vi sier det ikke lenger. Massen $m$ er den samme for alle. Det er *energien* og bevegelsesmengden som vokser med $\gamma$.` }
  ], oppg: [
    { grad: 2, sp: r`Et proton har hvileenergien 938 MeV. Finn total energi og kinetisk energi når $\gamma = 1,40$. Hvor fort går det?`, svar: r`$E = 1,40 \cdot 938 = 1313$ MeV. $E_k = 0,40 \cdot 938 = 375$ MeV. $v = c\sqrt{1 - \frac{1}{1,40^2}} = 0,70c$.` },
    { grad: 3, sp: r`I kapittel 4 ga formelen $v = \sqrt{\frac{2eU}{m}}$ farten $0,48c$ for elektroner over 60 kV. Finn den riktige farten. Hvor mange prosent feil var svaret?`, svar: r`$\gamma = 1 + \frac{60}{511} = 1,117$. $v = c\sqrt{1 - \frac{1}{1,117^2}} = 0,446c$. Svaret i kapittel 4 var $\frac{0,484}{0,446} - 1 = 9\,\%$ for høyt.` },
    { grad: 4, sp: r`Tenk deg et kraftverk som leverer 600 MW døgnet rundt i et helt år. (Ingen norske kraftverk lager så mye.) Hvor stor masse svarer den energien til? En gravitasjonsbølge målt i 2015 kom fra to sorte hull som mistet tre solmasser på under et sekund. Hvor mange slike kraftverk-år er det? (Solmassen er $1,99 \cdot 10^{30}$ kg.)`, svar: r`$E = 600 \cdot 10^6 \cdot 3,16 \cdot 10^7 = 1,9 \cdot 10^{16}$ J. $m = \frac{E}{c^2} = 0,21$ kg.
Tre solmasser er $5,97 \cdot 10^{30}$ kg, så det er $2,8 \cdot 10^{31}$ kraftverk-år.` },
    { grad: 5, sp: r`Bevegelsesmengden til en partikkel er $p = \gamma mv$. a) Vis at $E^2 = (pc)^2 + (mc^2)^2$. b) Hva sier formelen om et foton, som har masse null? c) Bruk b) og bevaring av bevegelsesmengde til å forklare hvorfor et elektron og et positron i ro ikke kan bli til *ett* foton.`, svar: r`a) $E^2 - (pc)^2$ $= \gamma^2m^2c^4 - \gamma^2m^2v^2c^2$ $= \gamma^2m^2c^4\left(1 - \frac{v^2}{c^2}\right)$ $= m^2c^4$.
b) $E = pc$. Et foton har bevegelsesmengde selv om det ikke har masse.
c) Før er bevegelsesmengden null. Ett foton med energi over null har $p = \frac{E}{c} > 0$, så bevegelsesmengden ville ikke vært bevart. To fotoner i motsatt retning gir null til sammen.` }
  ] },
  { navn: "Gravitasjon uten kraft", ferd: ["fy2-generell"], km: "KM5122", antall: [1, 1, 1, 1, 1], inn: [
    r`I kapittel 3 dukket det opp noe mistenkelig. Massen til satellitten forkortes. Massen til eplet forkortes. Alt faller likt. Vi godtok det, og gikk videre.

Tenk over hvor rart det er. *Treg masse* sier hvor vanskelig noe er å flytte. *Tung masse* sier hvor hardt gravitasjonen drar. Det er ingen grunn til at de skal være like. Ladningen til en partikkel har ingenting med tregheten å gjøre, så hvorfor skulle «gravitasjonsladningen» ha det? De er likevel målt like med en nøyaktighet på femten desimaler.

Det finnes én annen type kraft som er proporsjonal med massen på nettopp den måten: den du kjenner når bussen bremser. Den er ikke en ekte kraft. Den dukker opp fordi *bussen* akselererer.

I 1907 fikk Einstein det han kalte sitt livs lykkeligste tanke: En som faller fra et tak, kjenner ikke sin egen vekt.`,
    { regel: r`I et lite rom er det umulig å skille mellom gravitasjon og akselerasjon.

- Å stå stille i et gravitasjonsfelt $g$ er som å være i en rakett med akselerasjonen $g$.
- Å falle fritt er som å sveve langt ute i rommet.`, navn: "Ekvivalensprinsippet" },
    { f: ekviF(), t: "Ingen forsøk i rommene kan avgjøre hvilket du er i." },
    r`### Snu det rundt

Hvis fritt fall og ingenting er det samme, hvorfor ikke ta det på alvor? Da er den som faller fritt, den som *ikke* er utsatt for noen kraft. Eplet på vei ned går rett fram. Det gjør FramSat-1 også.`,
    { f: eplefallF(), t: "To beskrivelser av det samme. En akselerasjonsmåler gir den til høyre rett: På eplet viser den null, på stranda 9,81 m/s² oppover." },
    r`Men rett fram i hva? FramSat-1 kommer jo tilbake til samme sted halvannen time senere. Svaret er at **romtida er krum**. Romtid er rommet og tida sett under ett, fire retninger i alt. Masse og energi krummer den, og alt som faller fritt, følger den retteste veien som finnes. To fly som starter ved ekvator og flyr rett nordover, kommer nærmere og nærmere hverandre. Ingen kraft drar i dem. Det er flaten som er krum.

Den **generelle relativitetsteorien** fra 1915 kan oppsummeres i to setninger, etter fysikeren John Wheeler: Masse forteller romtida hvordan den skal krumme. Romtida forteller massen hvordan den skal bevege seg.`,
    { f: F.bilde("romtid", { navn: true }), t: "Et bilde av krum romtid i to retninger i stedet for fire. Alt følger krumningen, også lys." },
    r`Hva med Newton? Han får rett så lenge gravitasjonen er svak og farten lav. Alt vi regnet ut i kapittel 3, gjelder fortsatt. Men Einstein har noen svar som Newton ikke har, og de kan måles:

- **Lyset bøyes.** I 1919 målte to britiske ekspedisjoner stjerner nær sola under en solformørkelse. De var forskjøvet med mellom 1,6 og 2,0 buesekunder. Einstein hadde sagt 1,75.
- **Klokker går saktere nede.** Det kommer vi til nå.
- **Sorte hull** finnes. Presses massen $M$ sammen innenfor radien $r_s = \frac{2GM}{c^2}$, slipper ikke engang lys ut. For sola er det 3 km, for jorda 9 mm. Det første bildet av skyggen til et sort hull kom i 2019.
- **Gravitasjonsbølger** er skjelvinger i romtida selv. De ble målt første gang i 2015.

### Klokka på fjellet

Forskjellen mellom to klokker med høydeforskjellen $h$ nær bakken er

$$\frac{\Delta t}{t} = \frac{gh}{c^2}$$

En klokke 1000 m oppe går 9,4 nanosekunder foran i døgnet. Lever du et helt liv på en fjelltopp, blir du noen få hundre mikrosekunder eldre enn de i dalen. Tida går altså *langsommere* der gravitasjonen har dratt deg dypere ned.

I en satellitt virker to ting mot hverandre. Høyden gjør at klokka går for fort. Farten gjør at den går for sakte.`,
    { eks: r`En GPS-satellitt går i en bane med radius $2,656 \cdot 10^7$ m med farten 3,87 km/s. Finn hvor mye klokka går feil på et døgn (86 400 s) på grunn av a) farten og b) høyden. c) Hvor stor feil i avstand ville det gitt etter ett døgn?`, navn: "GPS trenger Einstein", los: [
      r`**a) Farten:** $\gamma - 1 \approx \frac{v^2}{2c^2} = \frac{3870^2}{2 \cdot 9,0 \cdot 10^{16}} = 8,3 \cdot 10^{-11}$. På et døgn blir det 7,2 µs *etter*.`,
      r`**b) Høyden:** $g$ er ikke konstant så langt opp, så vi bruker forskjellen i potensiell energi per kilogram, delt på $c^2$: $\frac{GM}{c^2}\left(\frac{1}{R} - \frac{1}{r}\right)$ $= \frac{3,98 \cdot 10^{14}}{9,0 \cdot 10^{16}}\left(\frac{1}{6,37 \cdot 10^6} - \frac{1}{2,656 \cdot 10^7}\right)$ $= 5,3 \cdot 10^{-10}$. På et døgn blir det 45,6 µs *foran*.`,
      r`**c) Til sammen** $45,6 - 7,2 = 38$ µs foran. Lyset går $3,00 \cdot 10^8 \cdot 38 \cdot 10^{-6}\text{ m} = 11\text{ km}$ på den tida.`,
      r`**Rimelig?** Klokkene stilles derfor til å gå litt for sakte før oppskyting. Mobilen din bruker både den spesielle og den generelle relativitetsteorien hver gang du ser på kartet.`] },
    { f: klokkeHoyde(), t: "Lave satellitter går etter, høye går foran. Ved 3200 km høyde går det opp i opp." },
    r`I 2014 havnet to europeiske Galileo-satellitter ved en feil i avlange baner. Forskerne så en mulighet: Klokkene om bord kom nå vekselvis nærmere og lenger fra jorda, to ganger i døgnet, i flere år. I 2018 kunne de vise at klokkene følger Einsteins formel med en nøyaktighet på noen hundretusendeler, fem ganger bedre enn noe forsøk før. En mislykket oppskyting ble til et av de beste forsøkene på gravitasjon som er gjort.`,
    { f: chirpF(), t: "Beregnet signal fra to sorte hull som smelter sammen, i samme størrelse som det første som ble målt, i september 2015. Svingningene varer i to tideler av et sekund." },
    r`Målingen i 2015 er kanskje den mest utrolige som er gjort. Hver arm i detektorene er 4 km lang, og de endret lengde med omtrent en tusendel av bredden til et proton. De to sorte hullene var på 35,6 og 30,6 solmasser. Etterpå var det ett på 63,1. De tre som manglet, var blitt til bølger.`,
    { feil: r`Mange tror at et sort hull suger til seg alt rundt seg.`, rett: r`På avstand er gravitasjonen den samme som fra en stjerne med samme masse. Ble sola byttet ut med et sort hull på én solmasse, ville jorda gått videre i samme bane. Det ville bare blitt mørkt.` }
  ], oppg: [
    { grad: 2, sp: r`To nøyaktige klokker står i et hus, den ene 10 m over den andre. Hvor mye går den øverste foran på et år ($3,16 \cdot 10^7$ s)? Hvilken nøyaktighet må klokkene ha for at du skal merke det på ett døgn?`, svar: r`$\frac{gh}{c^2} = \frac{9,81 \cdot 10}{9,0 \cdot 10^{16}} = 1,1 \cdot 10^{-15}$. På et år 34 ns. For å merke det må klokkene ikke gå mer feil enn omtrent $10^{-15}$, under 0,1 ns i døgnet. De beste atomklokkene klarer langt bedre.` },
    { grad: 3, sp: r`Finn Schwarzschild-radien til et sort hull på 63 solmasser og til det i midten av galaksen M87, på 6,5 milliarder solmasser. (Solmassen er $1,99 \cdot 10^{30}$ kg.) Sammenlign den siste med avstanden fra sola til Neptun, $4,5 \cdot 10^{12}$ m.`, svar: r`$r_s = 2,95$ km per solmasse. 63 solmasser: 186 km. M87: $1,9 \cdot 10^{13}$ m, omtrent fire ganger avstanden til Neptun.` },
    { grad: 4, sp: r`Vis at farten og høyden gir motsatt og like stor virkning på klokka i en satellitt i sirkelbane med radius $r = \frac{3}{2}R$, der $R$ er jordradien. Hvor høyt over bakken er det?`, svar: r`Fart: $v^2 = \frac{GM}{r}$, så $\frac{v^2}{2c^2} = \frac{GM}{2rc^2}$. Høyde: $\frac{GM}{c^2}\left(\frac{1}{R} - \frac{1}{r}\right)$. Like når $\frac{1}{2r} = \frac{1}{R} - \frac{1}{r}$, altså $\frac{3}{2r} = \frac{1}{R}$ og $r = \frac{3}{2}R$. Høyden er $\frac{R}{2} = 3185$ km.` },
    { grad: 5, sp: r`I august 2017 ble gravitasjonsbølger fra to nøytronstjerner målt 1,7 sekunder før et glimt av gammastråling fra samme sted, 130 millioner lysår unna. a) Hvor stor kan den relative forskjellen mellom farten til de to signalene være, hvis de ble sendt ut samtidig? b) Hvorfor er dette en streng prøve av teorien, selv om vi ikke vet at de ble sendt ut samtidig?`, svar: r`a) 130 millioner år er $4,1 \cdot 10^{15}$ s. $\frac{1,7}{4,1 \cdot 10^{15}} = 4 \cdot 10^{-16}$.
b) Forskjellen i start kan være noen sekunder, kanskje flere, men det er fortsatt sekunder mot milliarder av år. Forskjellen i fart må uansett være mindre enn omtrent $10^{-15}$. Teorier som sier at gravitasjonsbølger går med en annen fart enn lyset, ble forkastet den dagen.` }
  ] },
  { navn: "Test deg selv", km: "KM5122", inn: [
    r`Kompetansemålet spør ikke bare om du kan regne. Det spør hvordan relativitetsteorien har endret *forståelsen* av tid, rom og felt. Denne tabellen er et sted å begynne, men i en muntlig prøve må du kunne si hver linje med egne ord og gi et eksempel.`,
    { tab: [["", "Før 1905", "Etter 1915"], ["tid", "går likt for alle", "avhenger av fart og høyde"], ["rom", "en fast scene", "krummes av masse"], ["samtidig", "det samme for alle", "avhenger av hvem som måler"], ["masse", "alltid bevart", "en form for energi"], ["gravitasjon", "en kraft", "krum romtid"]], t: "Hva som måtte vike." },
    r`Og feltene? Elektriske og magnetiske felt er to sider av ett felt. Hvor mye du ser av hver, avhenger av hvor fort du beveger deg i forhold til kilden. Det var slik det hele begynte. Gravitasjonsfeltet er ikke lenger noe som *fyller* rommet. Det er formen på rommet og tida selv. Ingen endring i noe felt kan bre seg fortere enn lyset. Ble sola borte nå, ville jorda gått i bane rundt ingenting i åtte minutter.

### Uten kalkulator

- Ved $0,6c$ er $\gamma = 1,25$, og ved $0,8c$ er den $\frac{5}{3}$. De to er verdt å huske.
- Er farten under en tidel av lysfarten, er $\gamma$ under 1,005. Regn klassisk.
- $\gamma = 2$ betyr at den kinetiske energien er like stor som hvileenergien.
- Klokka som er med på reisen, viser alltid minst.`,
    { f: F.bilde("tvilling", { navn: true }), t: "Fire år yngre etter ti år. Målt hjemmefra er stjerna 4,0 lysår unna. For den som reiste, var det 2,4 lysår hver vei." },
    { eks: r`Klokka i FramSat-1 går 23 µs etter i døgnet. Vis det, når baneradien er $6,936 \cdot 10^6$ m.`, navn: "Klokka i studentsatellitten", los: [
      r`**Farten:** $v^2 = \frac{GM}{r}$, så $\frac{v^2}{2c^2} = \frac{GM}{2rc^2} = \frac{3,98 \cdot 10^{14}}{2 \cdot 6,936 \cdot 10^6 \cdot 9,0 \cdot 10^{16}} = 3,19 \cdot 10^{-10}$.`,
      r`**Høyden:** $\frac{GM}{c^2}\left(\frac{1}{R} - \frac{1}{r}\right)$ $= 4,42 \cdot 10^{-3} \cdot 1,28 \cdot 10^{-8} = 5,7 \cdot 10^{-11}$.`,
      r`**Sum per døgn:** $(3,19 - 0,57) \cdot 10^{-10} \cdot 86\,400\text{ s} = 23\text{ µs}$ etter.`,
      r`**Rimelig?** Satellitten er lavt, så høyden betyr lite, men den går fort. Astronauter i romstasjonen eldes av samme grunn litt langsommere enn oss: omtrent 9 millisekunder på et år.`] },
    r`### To svar på samme spørsmål

*«Hva mener vi med at gravitasjon ikke er en kraft i den generelle relativitetsteorien?»*`,
    { les: "Middels svar", tekst: r`Einstein fant ut at gravitasjon egentlig er krumning. Jorda lager en grop i rommet, og ting ruller ned i gropa. Derfor er det ikke noen kraft.` },
    { les: "Godt svar", tekst: r`Alt faller likt uansett masse, og den som faller fritt, merker ingen kraft. Det går ikke an å skille gravitasjon fra akselerasjon i et lite rom (ekvivalensprinsippet). Einstein tok dette på alvor og sa at den som faller fritt, følger den retteste mulige veien i en romtid som er krummet av masse og energi. Banen til en satellitt er altså ikke en rett bane som en kraft bøyer, men en «rett fram» i krum romtid. Den som står på bakken, følger derimot ikke en slik vei. En akselerasjonsmåler viser 9,81 m/s² oppover, og det skyldes en ekte kraft fra bakken. Newtons lov er en god tilnærming når feltet er svakt.` },
    r`Det middels svaret bruker gropa som forklaring, men gropa trenger jo gravitasjon for at noe skal rulle ned i den. Bildet med duken og kula er greit å huske, men det forklarer ingenting. Det gode svaret begynner med en *observasjon*, alt faller likt, og bygger derfra. Det sier hva prinsippet heter, hva det går ut på, og hvilken følge det får. Så nevner det et måleinstrument, slik at påstanden kan prøves, og til slutt når den gamle teorien fortsatt er god nok. Slik ser et svar på høyt nivå ut i alle deler av faget: begrep, begrunnelse, måling og grense.

Les den nest siste setningen i det gode svaret en gang til. Alle snakker om det som faller. Men det er ikke de som er utsatt for en kraft.`,
    logg(7, r`Klokka i FramSat-1 går 23 mikrosekunder etter i døgnet, og Einstein kan regne det ut. Satellitten er ikke dratt ut av kurs. Den går rett fram i krum romtid.`, r`Den som står på stranda, blir akselerert oppover hele tida, med 9,81 m/s². Eplet har fri. Vi har spurt om feil ting.`, r`Hvis noe dytter deg oppover, hva *er* det som dytter? Sanden, ja. Men sanden er atomer, og atomer er nesten tomme. Hvorfor går du ikke rett gjennom?`)
  ], oppg: [
    { grad: 2, sp: r`Uten kalkulator: Et romskip går med $0,80c$ mot en stjerne 12 lysår unna. Hvor lang tid tar turen målt fra jorda og målt i skipet? Hvor lang er veien for mannskapet?`, svar: r`15 år fra jorda. $\gamma = \frac{5}{3}$, så 9 år i skipet. Veien er $12 \cdot \frac{3}{5} = 7,2$ lysår.` },
    { grad: 3, sp: r`Avgjør om påstandene er riktige, og begrunn. a) Et foton kan ikke bøyes av gravitasjon, for det har ingen masse. b) En oppladet mobil veier mer enn en utladet. c) Et romskip som går fort nok, blir til et sort hull fordi massen øker.`, svar: r`a) Feil. Lyset følger den krumme romtida, masse eller ikke. Det ble målt i 1919.
b) Riktig i prinsippet: $\frac{50\,000\text{ J}}{c^2} = 6 \cdot 10^{-13}$ kg. Det kan ikke måles.
c) Feil. Massen øker ikke. For mannskapet er skipet i ro, og ingenting har skjedd med det. Hendelser er det alle er enige om.` },
    { grad: 4, sp: r`Et kaon lever i snitt 12 ns i ro. En stråle av kaoner skal nå et mål 60 m unna. Hvor stor må $\gamma$ minst være for at et kaon med gjennomsnittlig levetid skal rekke fram? Hvor stor kinetisk energi er det, når hvileenergien er 494 MeV?`, svar: r`$60 = \gamma vt_0$, så $\gamma\frac{v}{c} = \frac{60}{3,00 \cdot 10^8 \cdot 12 \cdot 10^{-9}} = 16,7$. Siden $v \approx c$, er $\gamma \approx 16,7$. $E_k = (\gamma - 1) \cdot 494 = 7,8 \cdot 10^3$ MeV = 7,8 GeV.` },
    { grad: 5, sp: r`En klassekamerat sier: «Relativitetsteori er bare en teori, og den gjelder ikke i hverdagen.» Skriv et svar på 6–8 setninger der du bruker minst to målinger fra dette kapitlet, og forklarer hva ordet *teori* betyr i naturvitenskap.`, svar: r`Et godt svar har med: at en teori i naturvitenskap er en sammenhengende forklaring som er prøvd mange ganger, ikke en gjetning. At den har gitt tallfestede forutsigelser som kunne slått feil. To målinger, for eksempel myonene som når bakken, GPS-klokkene (38 µs i døgnet, 11 km feil uten korreksjon), Galileo-satellittene, lysavbøyningen i 1919 eller gravitasjonsbølgene i 2015. Og en presisering: I hverdagen er virkningen så liten at Newton holder, men ting vi bruker hver dag, som kart på mobilen og PET-undersøkelser, avhenger av den.` }
  ] }
  ],
  sam: ["Naturlovene og lysfarten er de samme for alle med konstant fart. Derfor er tid, lengde og samtidighet ulike for ulike observatører.", "$t = \\gamma t_0$ og $L = \\frac{L_0}{\\gamma}$ med $\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$. Egentida er kortest, egenlengden er lengst.", "$E_0 = mc^2$, $E = \\gamma mc^2$ og $E_k = (\\gamma - 1)mc^2$. Bruk $\\frac{1}{2}mv^2$ når $E_k$ er mye mindre enn $mc^2$.", "Gravitasjon og akselerasjon kan ikke skilles i et lite rom. Den som faller fritt, går rett fram i krum romtid.", "Klokker går saktere dypt i et gravitasjonsfelt: $\\frac{\\Delta t}{t} = \\frac{gh}{c^2}$ nær bakken.", "GPS-klokker må korrigeres med 38 µs i døgnet. Lysavbøyning, sorte hull og gravitasjonsbølger er observert."],
  samf: samfig7() }
]];

}
