/* Matte R2, kapittel 9: Kurver og bevegelse. Hode og hjelpere står i matte-r2.js. */
{
const { D, tx, n1, abc, svar, kode, graf, rom, pluss, UTEN, MED } = BOKER["matte-r2"].hj;
const PI = Math.PI;
// Parameterkurve i planet med like akser. k: piksler per enhet, kurve: [{ r, fra, til, farge, b, stiplet }], pil: [[fra, til, farge, "navn", dx, dy]], punkt: [[x, y, farge, "navn", dx, dy]]
const bane = ({ x, y, k = 30, steg = 1, kurve = [], pil = [], punkt = [], alt = "Kurve", rutenett = true, ekstra }) => {
  const l = 26, X = a => l + (a - x[0]) * k, Y = b => l + (y[1] - b) * k, W = X(x[1]) + l, H = Y(y[0]) + l; let s = "";
  if (rutenett) { for (let i = Math.ceil(x[0] / steg); i * steg <= x[1]; i++) s += F.linje(X(i * steg), Y(y[0]), X(i * steg), Y(y[1]), { b: .8, f: "graa" }).replace("<line", '<line opacity=".35"') + (i ? tx(X(i * steg), Y(0) + 16, String(i * steg).replace("-", "−"), { s: 12 }) : ""); for (let i = Math.ceil(y[0] / steg); i * steg <= y[1]; i++) s += F.linje(X(x[0]), Y(i * steg), X(x[1]), Y(i * steg), { b: .8, f: "graa" }).replace("<line", '<line opacity=".35"') + (i ? tx(X(0) - 7, Y(i * steg) + 4, String(i * steg).replace("-", "−"), { s: 12, a: "end" }) : ""); }
  s += F.linje(X(x[0]) - 6, Y(0), X(x[1]) + 16, Y(0), { b: 2, pil: true }) + F.linje(X(0), Y(y[0]) + 6, X(0), Y(y[1]) - 16, { b: 2, pil: true }) + tx(X(x[1]) + 14, Y(0) - 9, "x", { s: 15 }) + tx(X(0) + 12, Y(y[1]) - 10, "y", { s: 15 });
  kurve.forEach(q => { let d = ""; for (let i = 0; i <= 160; i++) { const [a, b] = q.r(q.fra + (q.til - q.fra) * i / 160); d += (i ? "L" : "M") + n1(X(a)) + " " + n1(Y(b)); } s += `<path d="${d}" fill="${q.fyll ? FARGE[q.fyll] : "none"}" fill-opacity=".25" stroke="${FARGE[q.farge || "bla"]}" stroke-width="${q.b || 3.2}" stroke-linecap="round" ${q.stiplet ? 'stroke-dasharray="6 6"' : ""}/>`; });
  pil.forEach(([a, b, f, n, dx = 0, dy = 0]) => { s += F.linje(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), { b: 3.2, f, pil: true }) + (n ? tx(X(b[0]) + dx, Y(b[1]) + dy, n, { s: 16, f }) : ""); });
  punkt.forEach(([a, b, f = "rod", n, dx = 10, dy = -8]) => { s += `<circle cx="${n1(X(a))}" cy="${n1(Y(b))}" r="5" fill="${FARGE[f]}" stroke="${FARGE.ink}" stroke-width="1.4"/>` + (n ? tx(X(a) + dx, Y(b) + dy, n, { s: 15, a: dx > 3 ? "start" : dx < -3 ? "end" : "middle" }) : ""); });
  return F.svg(W, H, s + (ekstra ? ekstra(X, Y) : ""), { alt, maks: Math.min(460, W * 1.15) });
};
const skrue = (R, c, n, o = {}) => ({ r: t => [R * Math.cos(t), R * Math.sin(t), c * t], fra: 0, til: n * 2 * PI, ...o });
BOKER["matte-r2"].mer = [...(BOKER["matte-r2"].mer || []), () => [
/* ================================================================ 9 */
{ navn: "Kurver og bevegelse", laer: [
    "Beskrive sirkler, ellipser og skruelinjer med parameterframstillinger",
    "Gå fra parameterframstilling til likning, og tilbake",
    "Regne ut lengden av en kurve i planet og i rommet",
    "Finne fart og akselerasjon ved å derivere, og posisjon ved å integrere",
    "Bruke vektorfunksjoner på kast, svinger og andre bevegelser"],
  inn: [
    D`Midt i Drammen går en vei rett inn i fjellet og kommer ut igjen nesten på toppen. Tunnelen heter Spiralen. Den er 1650 meter lang, stiger omtrent 160 meter og går seks og en halv runde rundt seg selv på veien opp. Den ble sprengt ut fra 1953 til 1961, og steinen ble brukt til gatene i byen. (Kilder: Drammen kommune og Visit Drammen.)`,
    { f: rom({ x: [-1.4, 1.4], y: [-1.4, 1.4], z: [0, 3.65], k: 62, akser: false, kurve: [skrue(1.15, .0825, 6.5, { farge: "bla", b: 4 })], v: [[[0, 0, 0], [0, 0, 3.65], "", { f: "graa", b: 1.6, stiplet: true }]], p: { inn: [1.15, 0, 0, { navn: "inn", dx: -10, dy: 14 }], ut: [-1.15, 0, 3.37, { navn: "ut", dx: 10, dy: -8 }] } }), t: D`En modell av Spiralen: seks og en halv runde med jevn stigning. Høyden er strukket.` },
    D`Hvilken funksjon er dette? Ingen, i den vanlige betydningen. Sett ovenfra er veien en sirkel som blir gått rundt mer enn seks ganger, og ingen $y=f(x)$ får til det. Men vi kan si hvor bilen er til enhver tid. Det er tre vanlige funksjoner, én for hver koordinat, og alt vi kan om derivasjon og integrasjon, virker på dem.`
  ],
  del: [
/* ---------------------------------------------------------------- 9A */
  { navn: "Kurver med parameter", ferd: ["m13-kurver"], antall: [1, 2, 2, 1, 1], inn: [
      D`En **parameterframstilling** av en kurve gir posisjonen som funksjon av en parameter, ofte tida $t$. Vi skriver den som en vektorfunksjon, $\vec{r}(t)=[x(t), y(t)]$ i planet og $\vec{r}(t)=[x(t), y(t), z(t)]$ i rommet. Linjene i forrige kapittel er det enkleste eksemplet. Der var alle koordinatene lineære.

      Sirkelen kjenner du fra enhetssirkelen. Gang med $R$, og legg til koordinatene til sentrum. Bruker vi ulike tall foran cosinus og sinus, blir sirkelen strukket mer den ene veien enn den andre. Det er en **ellipse**. Lar vi i tillegg punktet stige jevnt, får vi en **skruelinje**.`,
      { regel: D`- **Sirkel** med sentrum $(a, b)$ og radius $R$: $\vec{r}(t)=[a+R\cos(t), b+R\sin(t)]$
        - **Ellipse** med halvakser $a$ og $b$: $\vec{r}(t)=[a\cos(t), b\sin(t)]$
        - **Skruelinje** med radius $R$: $\vec{r}(t)=[R\cos(t), R\sin(t), ct]$

        En hel runde er $t\in[0, 2\pi]$.`, navn: "Tre kurver" },
      { rad: [{ f: bane({ x: [-3, 3], y: [-2, 2], k: 34, kurve: [{ r: t => [3 * Math.cos(t), 2 * Math.sin(t)], fra: 0, til: 2 * PI, farge: "bla" }], punkt: [[3, 0, "rod", "", 0, 0], [3 * Math.cos(PI / 4), 2 * Math.sin(PI / 4), "rod", "t = π/4", 8, -8]] }), t: D`Ellipsen $[3\cos(t), 2\sin(t)]$` }, { f: rom({ x: [-2, 2], y: [-2, 2], z: [0, 4], k: 34, tallvis: false, kurve: [skrue(1.6, .3, 2, { farge: "rod", b: 3.4 }), { r: t => [1.6 * Math.cos(t), 1.6 * Math.sin(t), 0], fra: 0, til: 2 * PI, farge: "graa", b: 1.8, stiplet: true }] }), t: D`To runder av en skruelinje. Skyggen er en sirkel.` }], t: "" },
      { eks: D`Finn en likning uten $t$ for ellipsen $x=3\cos(t)$, $y=2\sin(t)$.`, navn: "Bli kvitt parameteren", los: [
        D`Løs for $\cos(t)=\frac{x}{3}$ og $\sin(t)=\frac{y}{2}$.`,
        D`Enhetsformelen binder dem sammen: $\left(\frac{x}{3}\right)^2+\left(\frac{y}{2}\right)^2=1$.`,
        D`For andre kurver kan vi løse den ene likningen for $t$ og sette inn i den andre. $x=t-1$, $y=t^2$ gir $y=(x+1)^2$.`] },
      D`Når vi fjerner $t$, mister vi noe. Likningen forteller *hvor* kurven er, men ikke når punktet er der, hvor fort det går, eller hvilken vei. Både $[t, t^2]$, $[2t, 4t^2]$ og $[-t, t^2]$ gir parabelen $y=x^2$. Den andre går dobbelt så fort, og den tredje går motsatt vei.

      Pass også på hvor mye av kurven som er med. $[\sin(t), \sin^2(t)]$ oppfyller $y=x^2$, men punktet kommer aldri lenger ut enn til $x=\pm 1$. Det pendler fram og tilbake på et lite stykke av parabelen.

      ### Lengden av en kurve
      I kapittel 5 fant vi lengden av en graf ved å legge sammen bittesmå hypotenuser. Her er det enda enklere. På en kort tid $\Delta t$ flytter punktet seg omtrent $\vec{r}\,'(t)\cdot\Delta t$, og lengden av det er $|\vec{r}\,'(t)|\cdot\Delta t$. Summen går mot et integral.`,
      { regel: D`Er $\vec{r}\,'(t)$ kontinuerlig på $[a, b]$, er lengden av kurven

        $$L=\int_a^b|\vec{r}\,'(t)|\,dt$$

        i planet og i rommet. (Går punktet samme vei to ganger, telles den to ganger.)`, navn: "Kurvelengde" },
      D`En graf $y=f(x)$ er kurven $[t, f(t)]$ med derivert $[1, f'(t)]$. Da får vi $\int_a^b\sqrt{1+(f'(t))^2}\,dt$, akkurat som i kapittel 5.`,
      { eks: D`Modellen av Spiralen er $\vec{r}(t)=[R\cos(t), R\sin(t), ct]$ med seks og en halv runde. Finn en formel for lengden, og bruk den til å anslå radien.`, navn: "Spiralen", los: [
        D`$\vec{r}\,'(t)=[-R\sin(t), R\cos(t), c]$, og $|\vec{r}\,'(t)|=\sqrt{R^2\sin^2(t)+R^2\cos^2(t)+c^2}=\sqrt{R^2+c^2}$.`,
        D`Den er konstant, så lengden av seks og en halv runde er $L=13\pi\sqrt{R^2+c^2}$.`,
        D`Stigningen: $c\cdot 13\pi=160$ gir $c\approx 3,92$ meter per radian.`,
        D`$\sqrt{R^2+c^2}=\frac{1650}{13\pi}\approx 40,4$ gir $R\approx 40,2$ meter.`,
        D`Visit Drammen oppgir at radien er 35 meter. Da er rundene bare $13\pi\sqrt{35^2+3,92^2}\approx 1438$ meter. Vi regnet som om hele tunnelen var skruelinje. Stemmer tallene, er omtrent 210 meter noe annet, for eksempel strekninger inn til rundene og ut av dem.`] },
      { eks: D`Et punkt på et hjul med radius 1 som ruller bortover, følger **sykloiden** $\vec{r}(t)=[t-\sin(t), 1-\cos(t)]$. Finn lengden av én bue, og arealet under den.`, navn: "Refleksen på sykkelhjulet", los: [
        D`$\vec{r}\,'(t)=[1-\cos(t), \sin(t)]$, og $|\vec{r}\,'|^2=1-2\cos(t)+\cos^2(t)+\sin^2(t)=2-2\cos(t)$.`,
        D`Dobbel vinkel: $1-\cos(t)=2\sin^2\left(\frac{t}{2}\right)$, så $|\vec{r}\,'|=\sqrt{4\sin^2\left(\frac{t}{2}\right)}=2\sin\left(\frac{t}{2}\right)$. Sinus er ikke negativ her, for $\frac{t}{2}\in[0, \pi]$.`,
        D`$L=\int_0^{2\pi}2\sin\left(\frac{t}{2}\right)dt=\left[-4\cos\left(\frac{t}{2}\right)\right]_0^{2\pi}=8$`,
        D`Arealet er $\int y\,dx$. Med substitusjonen $x=t-\sin(t)$ er $dx=(1-\cos(t))\,dt$, og $\int_0^{2\pi}(1-\cos(t))^2\,dt=3\pi$.`,
        D`Buen er altså nøyaktig fire ganger så lang som diameteren i hjulet, og arealet er nøyaktig tre ganger hjulet. Ingen $\pi$ i lengden, til tross for all rullingen.`] },
      { f: bane({ x: [0, 6.3], y: [0, 2], k: 54, rutenett: false, kurve: [{ r: t => [t - Math.sin(t), 1 - Math.cos(t)], fra: 0, til: 2 * PI, farge: "rod", fyll: "rod" }, { r: t => [2.2 + Math.cos(t), 1 + Math.sin(t)], fra: 0, til: 2 * PI, farge: "graa", b: 2 }], punkt: [[2.2 - Math.sin(2.2), 1 - Math.cos(2.2), "bla"], [2.2, 1, "ink"]] }), t: D`Sykloiden. Det blå punktet sitter fast på hjulet, som ruller mot høyre.` },
      { feil: D`Lengden av ellipsen $[3\cos(t), 2\sin(t)]$ er omtrent $2\pi\cdot 2,5=15,71$, for gjennomsnittsradien er 2,5.`, rett: D`Godt gjettet, men galt. $L=\int_0^{2\pi}\sqrt{9\sin^2(t)+4\cos^2(t)}\,dt$ har ingen antiderivert vi kan skrive opp. Midtpunktmetoden med $n=100$ gir 15,8654. Et gjennomsnitt av radiene er en tilnærming og ikke en formel.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Lag en parameterframstilling for sirkelen $(x-2)^2+(y+1)^2=9$. Hvor er punktet når $t=\frac{\pi}{2}$?`, svar: D`$[2+3\cos(t), -1+3\sin(t)]$. Når $t=\frac{\pi}{2}$, er det i $(2, 2)$.` },
      { grad: 2, sp: UTEN + D`Finn en likning uten $t$ for kurven $x=2t+1$, $y=t^2-t$.`, svar: D`$t=\frac{x-1}{2}$ gir $y=\frac{(x-1)^2}{4}-\frac{x-1}{2}=\frac{(x-1)(x-3)}{4}$.` },
      { grad: 3, sp: UTEN + D`Finn lengden av kurven $\vec{r}(t)=[3t^2, 4t^2, 5]$ for $t\in[0, 2]$. Hva slags kurve er det?`, svar: D`$\vec{r}\,'=[6t, 8t, 0]$ med lengde $10t$. $L=\int_0^2 10t\,dt=20$. Det er et rett linjestykke fra $(0, 0, 5)$ til $(12, 16, 5)$, gått med økende fart.` },
      { grad: 4, sp: UTEN + D`Finn lengden av $\vec{r}(t)=[e^t\cos(t), e^t\sin(t)]$ for $t\in[0, \pi]$. Beskriv kurven.`, svar: D`$\vec{r}\,'=e^t[\cos(t)-\sin(t), \sin(t)+\cos(t)]$. Kvadratet av lengden er $e^{2t}\cdot 2$. $L=\int_0^\pi\sqrt{2}e^t\,dt=\sqrt{2}(e^\pi-1)\approx 31,3$. Det er en spiral som fjerner seg fra origo fortere og fortere.` },
      { grad: 5, sp: D`Vis at skruelinja $[R\cos(t), R\sin(t), ct]$ er den korteste veien mellom to punkter på en sylinder når den går mindre enn en halv runde. Hint: Klipp opp sylinderen langs ei loddrett linje, og brett den ut. Hvor dukker lengden $\sqrt{R^2+c^2}$ opp?`, svar: D`Utbrettet er sylinderen et rektangel, og avstander langs flaten er uendret. Et punkt med vinkel $t$ og høyde $ct$ havner i $(Rt, ct)$, som ligger på ei rett linje gjennom origo. Rette linjer er kortest. (Går den mer enn en halv runde, er det kortere å gå andre veien.) Lengden for $t=1$ er hypotenusen i en trekant med kateter $R$ og $c$.` }
    ] },
/* ---------------------------------------------------------------- 9B */
  { navn: "Fart og akselerasjon", ferd: ["m13-fart"], antall: [1, 1, 1, 1, 1], inn: [
      D`Den deriverte av en posisjon er en fart, og den deriverte av en fart er en akselerasjon. Med vektorer gjelder det for hver koordinat, og vi får både størrelse *og* retning.`,
      { regel: D`Er $\vec{r}(t)$ posisjonen til tida $t$, er

        - **fartsvektoren** $\vec{v}(t)=\vec{r}\,'(t)$, som peker langs tangenten til banen
        - **banefarten** $|\vec{v}(t)|$, tallet et speedometer viser
        - **akselerasjonsvektoren** $\vec{a}(t)=\vec{v}\,'(t)$

        Går vi baklengs, integrerer vi koordinat for koordinat. Da trengs startfarten og startposisjonen for å finne konstantene.`, navn: "Posisjon, fart, akselerasjon" },
      D`Tilbakelagt vei fra $t=a$ til $t=b$ er $\int_a^b|\vec{v}(t)|\,dt$, altså kurvelengden. Forflytningen er $\vec{r}(b)-\vec{r}(a)=\int_a^b\vec{v}(t)\,dt$. Den er en vektor. Løper du en runde på banen, har du løpt 400 meter, og forflytningen er null.

      ### To slags akselerasjon
      I en bil merker du akselerasjon på to måter. Når føreren gir gass, blir du presset bakover i setet. I en sving blir du presset sidelengs, også når speedometeret står helt stille. Det siste er lett å bevise.`,
      { eks: D`Vis at når banefarten er konstant, står $\vec{a}$ vinkelrett på $\vec{v}$ (eller er null).`, navn: "Bevis", los: [
        D`Banefarten er konstant, så $|\vec{v}|^2=x'(t)^2+y'(t)^2+z'(t)^2=K$, der $K$ ikke avhenger av $t$.`,
        D`Deriver begge sidene med kjerneregelen: $2x'x''+2y'y''+2z'z''=0$.`,
        D`Det er $2\,\vec{v}\cdot\vec{a}=0$, altså $\vec{v}\perp\vec{a}$ når $\vec{a}\neq\vec{0}$.`,
        D`Vi kan lese ut mer: Uansett er $\left(|\vec{v}|^2\right)'=2\,\vec{v}\cdot\vec{a}$. Er skalarproduktet positivt, øker farten. Er det negativt, bremser punktet.`] },
      { f: bane({ x: [-3, 3], y: [-3, 3], k: 36, rutenett: false, kurve: [{ r: t => [2.6 * Math.cos(t), 2.6 * Math.sin(t)], fra: 0, til: 2 * PI, farge: "bla" }], pil: [.6, 2.4, 4.4].flatMap((t, i) => { const p = [2.6 * Math.cos(t), 2.6 * Math.sin(t)], v = [-Math.sin(t) * 1.5, Math.cos(t) * 1.5], a = [-Math.cos(t) * 1.2, -Math.sin(t) * 1.2]; return [[p, [p[0] + v[0], p[1] + v[1]], "gronn", i ? "" : "v", 14, 4], [p, [p[0] + a[0], p[1] + a[1]], "rod", i ? "" : "a", -4, 18]]; }), punkt: [.6, 2.4, 4.4].map(t => [2.6 * Math.cos(t), 2.6 * Math.sin(t), "ink"]) }), t: D`Jevn fart i sirkel. Farten endrer retning hele tida, og akselerasjonen peker mot sentrum.` },
      { eks: D`En bil kjører med banefart $v$ i en sirkel med radius $R$. Hvor stor er akselerasjonen? Regn ut for 80 kilometer i timen og radius 2000 meter.`, navn: "En sving i tunnelen", los: [
        D`Bilen går en vinkel $\frac{v}{R}$ per sekund: $\vec{r}(t)=\left[R\cos\left(\frac{v}{R}t\right), R\sin\left(\frac{v}{R}t\right)\right]$.`,
        D`$\vec{v}(t)=v\left[-\sin\left(\frac{v}{R}t\right), \cos\left(\frac{v}{R}t\right)\right]$, som har lengde $v$. Bra.`,
        D`$\vec{a}(t)=-\frac{v^2}{R}\left[\cos\left(\frac{v}{R}t\right), \sin\left(\frac{v}{R}t\right)\right]$. Den peker motsatt vei av posisjonen, altså innover, og har lengden $\frac{v^2}{R}$.`,
        D`$\frac{(80/3,6)^2}{2000}\approx 0,25$ meter per sekund i andre. Det merkes knapt. Med radius 500 blir det fire ganger så mye, og med dobbelt så stor fart også.`] },
      D`I en tunnel er det som regel *sikten* og ikke akselerasjonen som bestemmer hvor krapp en sving kan være. Tunnelveggen er i veien, og føreren må se langt nok framover til å kunne stoppe. Er radien for liten til det, må tunnelen gjøres bredere på innsiden av svingen. (Kilde: Statens vegvesens håndbok om tunneler, høringsutgaven fra 2015.)

      Men hvordan kommer bilen *inn* i svingen? Går veien rett fra ei linje over i en sirkel, hopper akselerasjonen fra null til $\frac{v^2}{R}$ på et øyeblikk, og føreren måtte ha vridd rattet like brått. Derfor legger veibyggere inn en **overgangskurve**, der svingen strammes jevnt.`,
      { eks: D`Et punkt går med banefart 1, og fartsretningen har vinkelen $\frac{s^2}{100\,000}$ når det har gått $s$ meter. Hvor er det etter 100 meter?`, navn: "Veien som ikke rykker", los: [
        D`Fartsvektoren er $\left[\cos\left(\frac{s^2}{100\,000}\right), \sin\left(\frac{s^2}{100\,000}\right)\right]$. Lengden er 1, så $s$ er både tid og veilengde.`,
        D`Akselerasjonen har lengden $\frac{2s}{100\,000}$ (kjerneregelen). Den vokser jevnt fra null, akkurat som vi ville. Ved $s=100$ er den $\frac{1}{500}$, det samme som i en sirkel med radius 500 meter.`,
        D`Posisjonen er integralet av farten, men ingen av de to har en antiderivert vi kan skrive opp. Vi bruker midtpunktmetoden.`,
        D`Programmet gir $(99,90; 3,33)$. Etter 100 meter har veien flyttet seg 3,3 meter til siden.`] },
      { f: kode(["from math import cos, sin", "", "x = 0", "y = 0", "ds = 1", "for i in range(100):", "    s = (i + 0.5)*ds", "    x = x + cos(s**2/100000)*ds", "    y = y + sin(s**2/100000)*ds", "print(round(x, 2), round(y, 2))"], { ut: ["99.9 3.33"] }), t: "Kurven kalles en klotoide. Veiingeniører bruker den mellom rette strekninger og svinger." },
      D`### Kast
      Når vi kjenner kreftene, kjenner vi akselerasjonen, og alt annet følger ved integrasjon. For et kast uten luftmotstand er $\vec{a}=[0, 0, -g]$ med $g=9,81$ meter per sekund i andre.`,
      { eks: D`En brannslange sikter fra $(0; 0; 1,5)$ med startfart $[12; 5; 14,7]$ (meter og sekunder). Hvor treffer vannet bakken, og hvor høyt når det?`, navn: "Vann i en bue", los: [
        D`Integrer akselerasjonen: $\vec{v}(t)=[12; 5; 14,7-9,81t]$. Konstantene er startfarten.`,
        D`Integrer en gang til: $\vec{r}(t)=[12t; 5t; 1,5+14,7t-4,905t^2]$. Konstantene er startpunktet.`,
        D`Høyest når $z'(t)=0$: $t\approx 1,50$ og $z\approx 12,5$ meter.`,
        D`Bakken er $z=0$: $t\approx 3,096$ (den negative løsningen er før kastet). Vannet treffer i $(37,1; 15,5)$.`,
        D`Avstanden bortover er $13\cdot 3,096\approx 40,2$ meter, for $\sqrt{12^2+5^2}=13$. I virkeligheten bremser lufta vannet og river det i dråper, så strålen når mye kortere.`] },
      { feil: D`$\vec{r}(t)=[3t; 4t; 5]$, så farten når $t=2$ er $|\vec{r}(2)|=\sqrt{36+64+25}\approx 11,2$.`, rett: D`Det er *avstanden til origo*. Deriver først: $\vec{v}=[3, 4, 0]$ og banefarten er 5, hele tida.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$\vec{r}(t)=[t^2, 2t, t^3]$. Finn fartsvektoren, banefarten og akselerasjonsvektoren når $t=1$.`, svar: D`$\vec{v}=[2t, 2, 3t^2]=[2, 2, 3]$ med banefart $\sqrt{17}$. $\vec{a}=[2, 0, 6t]=[2, 0, 6]$.` },
      { grad: 2, sp: UTEN + D`En drone har akselerasjonen $[2, 0, 6t]$, startfarten $[0, 3, 0]$ og starter i $(1, 0, 0)$. Finn posisjonen.`, svar: D`$\vec{v}=[2t, 3, 3t^2]$ og $\vec{r}=[t^2+1, 3t, t^3]$.` },
      { grad: 3, sp: UTEN + D`Et punkt følger $\vec{r}(t)=[2\cos(t), 2\sin(t), t]$. Vis at banefarten er konstant, og finn vinkelen mellom fartsvektoren og $xy$-planet uttrykt med tangens.`, svar: D`$\vec{v}=[-2\sin(t), 2\cos(t), 1]$ med lengde $\sqrt{5}$. Den vannrette delen har lengde 2 og den loddrette 1, så $\tan(\alpha)=\frac{1}{2}$, hele tida.` },
      { grad: 4, sp: D`Når $\vec{r}(t)=[t^2-4t, t^3-3t]$: Finn når punktet er i ro, når farten er vannrett, og om punktet øker farten eller bremser når $t=1$.`, svar: D`$\vec{v}=[2t-4, 3t^2-3]$. Null i begge samtidig: $t=2$ gir $[0, 9]$, så punktet er aldri i ro. Vannrett når $3t^2-3=0$: $t=\pm 1$. $\vec{a}=[2, 6t]$ og $\vec{v}\cdot\vec{a}=4t-8+18t^3-18t=18t^3-14t-8$. I $t=1$ er den $-4$, så punktet bremser der.` },
      { grad: 5, sp: abc(D`En ball kastes fra bakken med banefart $v$ i vinkel $\alpha$ med bakken, uten luftmotstand.`, D`Vis at den lander $\frac{v^2}{g}\sin(2\alpha)$ unna.`, D`Hvilken vinkel gir lengst kast? Hvorfor gir 30° og 60° like langt?`, D`I kulestøt slippes kula omtrent to meter over bakken. Vil den beste vinkelen da være større eller mindre enn i b? Forklar uten å regne.`), svar: svar(D`$x=vt\cos(\alpha)$ og $y=vt\sin(\alpha)-\frac{1}{2}gt^2$. $y=0$ gir $t=\frac{2v\sin(\alpha)}{g}$, og $x=\frac{2v^2\sin(\alpha)\cos(\alpha)}{g}=\frac{v^2}{g}\sin(2\alpha)$.`, D`$\sin(2\alpha)=1$ gir 45°. $\sin(60°)=\sin(120°)$.`, D`Mindre. Kula har de to meterne som ekstra falltid uansett. Da lønner det seg å bruke mer av farten bortover.`) }
    ] },
/* ---------------------------------------------------------------- 9C */
  { navn: "Test deg selv", ferd: [], km: "KM3107", inn: [
      D`En parameterframstilling er bare to eller tre funksjoner som reiser sammen. Alt i dette kapitlet er derfor derivasjon, integrasjon og vektorregning du har gjort før. Det nye er å vite hvilken av dem spørsmålet handler om.`,
      { eks: D`Et punkt følger skruelinja $\vec{r}(t)=[3\cos(t), 3\sin(t), 4t]$ for $t\in[0, 2\pi]$. Finn banefarten, lengden av banen, akselerasjonen, og punktet der banen skjærer planet $z=2\pi$. I hvilken vinkel skjærer den planet?`, navn: "Alt på en gang", los: [
        D`$\vec{v}=[-3\sin(t), 3\cos(t), 4]$ og $|\vec{v}|=\sqrt{9+16}=5$. Farten er konstant.`,
        D`Lengden er $\int_0^{2\pi}5\,dt=10\pi\approx 31,4$.`,
        D`$\vec{a}=[-3\cos(t), -3\sin(t), 0]$, som har lengden 3, er vannrett og peker rett mot $z$-aksen.`,
        D`Kontroll: $\vec{v}\cdot\vec{a}=9\sin(t)\cos(t)-9\sin(t)\cos(t)+0=0$. Det må den være når farten er konstant.`,
        D`$4t=2\pi$ gir $t=\frac{\pi}{2}$ og punktet $(0, 3, 2\pi)$. Farten er da $[-3, 0, 4]$.`,
        D`Planet har normalvektor $[0, 0, 1]$, så $\sin(\alpha)=\frac{4}{5}$ og $\alpha\approx 53,1°$.`] },
      { f: rom({ x: [-3.4, 3.4], y: [-3.4, 3.4], z: [0, 26], k: 10.5, steg: 4, tallvis: false, kurve: [skrue(3, 4, 1, { farge: "bla", b: 3.6 })], v: [[[0, 3, 2 * PI], [-4.5, 3, 2 * PI + 6], "v", { f: "gronn", midt: .9 }], [[0, 3, 2 * PI], [0, .3, 2 * PI], "a", { f: "rod", midt: .7 }]], p: { P: [0, 3, 2 * PI, { dx: 10, dy: 10 }] }, maks: 260 }), t: D`Én runde av skruelinja, med fart og akselerasjon når $t=\frac{\pi}{2}$. Akselerasjonen er vannrett og peker mot aksen.` },
      D`### Hvilket redskap?
      - *Hvor er det?* Sett inn i $\vec{r}(t)$.
      - *Hvor fort går det?* Deriver, og ta lengden etterpå.
      - *Hvor langt har det gått?* Integrer banefarten.
      - *Når er det nærmest noe?* Lag kvadratet av avstanden, og deriver.
      - *Når treffer det noe?* Sett koordinatene inn i likningen for linja, planet eller kula, og løs for $t$.
      - *Når snur det, eller når bremser det?* Se på fortegnet til en koordinat i $\vec{v}$, eller på $\vec{v}\cdot\vec{a}$.

      ### Kan du bevisene?
      - Lengden av fartsvektoren til skruelinja er $\sqrt{R^2+c^2}$
      - $\vec{v}\cdot\vec{a}=0$ når banefarten er konstant
      - Akselerasjonen i en jevn sirkelbevegelse er $\frac{v^2}{R}$ inn mot sentrum
      - Formelen for kurvelengden til en graf er et spesialtilfelle av $\int|\vec{r}\,'(t)|\,dt$

      ### Fire vanlige feller
      **Lengden før den deriverte.** $|\vec{r}(t)|$ er avstanden til origo, ikke farten. Rekkefølgen er alltid: Deriver først.

      **Glemte konstanter.** Når du integrerer akselerasjonen, får du én konstant *for hver koordinat*. De to neste linjene i løsningen skal sette inn startfarten og startpunktet.

      **Feil hjelpemiddel.** Mange kurvelengder lar seg ikke regne ut for hånd. Er uttrykket under roten et fullstendig kvadrat, eller blir det konstant med enhetsformelen, går det. Ellers setter du opp integralet og bruker en numerisk metode. På skriftlig eksamen er tallene valgt slik at det går, eller så blir du bare bedt om å sette opp uttrykket.

      **To punkter som møtes.** Banene kan krysse hverandre uten at punktene møtes. De møtes bare hvis de er på samme sted for samme $t$. Skal du undersøke begge deler, trenger du to parametre for det første spørsmålet og én for det andre.

      ### Enhetene kontrollerer deg
      Skriv enheter på alt i praktiske oppgaver. Er posisjonen målt i meter og tida i sekunder, er fartsvektoren målt i meter per sekund og akselerasjonen i meter per sekund i andre. $\frac{v^2}{R}$ gir kvadratmeter per sekund i andre, delt på meter, og det går opp. Hadde du husket formelen som $\frac{v}{R}$, ville enheten ha avslørt deg med en gang, lenge før fasiten gjør det.

      Et digitalt verktøy kan tegne banen og la punktet gå langs den. Det er den beste måten å få en følelse av hva $R$, $c$ og $t$ gjør.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`Finn lengden av kurven $\vec{r}(t)=[\cos(2t), \sin(2t), \sqrt{5}\,t]$ for $t\in[0, 4]$.`, svar: D`Koordinatene i $\vec{r}\,'$ er $-2\sin(2t)$, $2\cos(2t)$ og $\sqrt{5}$, så lengden er $\sqrt{4+5}=3$. $L=3\cdot 4=12$.` },
      { grad: 3, sp: UTEN + D`To skip følger $\vec{r}_1(t)=[t; 2t]$ og $\vec{r}_2(t)=[8-t; t+2]$ (nautiske mil og timer). Krysser rutene hverandre? Kolliderer skipene?`, svar: D`Med parametrene $s$ og $t$: $s=8-t$ og $2s=t+2$ gir $t=\frac{14}{3}$ og $s=\frac{10}{3}$, så rutene krysser i $\left(\frac{10}{3}, \frac{20}{3}\right)$. Skipene er der til ulik tid. Samme tid krever $t=4$ fra $x$ og $t=2$ fra $y$, så de kolliderer ikke.` },
      { grad: 3, sp: MED + D`Spiralen i Drammen har fartsgrense. Regn med radius 35 meter og 30 kilometer i timen. Finn akselerasjonen mot sentrum, og sammenlign med $g=9,81$.`, svar: D`$\frac{(30/3,6)^2}{35}\approx 1,98$ meter per sekund i andre, omtrent 20 % av $g$. (Vi ser bort fra stigningen, som er liten.)` },
      { grad: 4, sp: UTEN + D`Vis at kurven $\vec{r}(t)=[\cos(t), \sin(t), \cos(t)]$ ligger både på en sylinder og i et plan. Hva slags kurve må det være?`, svar: D`$x^2+y^2=1$ er en sylinder rundt $z$-aksen. $z=x$, altså $x-z=0$, er et plan på skrå. Snittet er en ellipse, slik overflaten av vannet i et skråstilt glass er.` },
      { grad: 4, sp: D`En elev finner posisjonen ved å integrere $\vec{v}(t)=[\cos(t), \sin(t)]$ med start i origo og svarer $\vec{r}(t)=[\sin(t), -\cos(t)]$. Finn feilen, og beskriv den riktige banen.`, svar: D`Konstantene mangler. $\vec{r}(0)$ blir $[0, -1]$, ikke origo. Riktig: $[\sin(t), 1-\cos(t)]$. Det er en sirkel med radius 1 og sentrum $(0, 1)$, gått mot klokka fra det laveste punktet.` },
      { grad: 5, sp: D`Et punkt beveger seg slik at $\vec{a}(t)=-\vec{r}(t)$ i planet, med $\vec{r}(0)=[2, 0]$ og $\vec{v}(0)=[0, 1]$. Vis at $\vec{r}(t)=[2\cos(t), \sin(t)]$ oppfyller alt dette. Hvilken form har banen, og når er farten størst?`, svar: D`$\vec{v}=[-2\sin(t), \cos(t)]$ og $\vec{a}=[-2\cos(t), -\sin(t)]=-\vec{r}$. Startverdiene stemmer. Banen er ellipsen $\frac{x^2}{4}+y^2=1$. $|\vec{v}|^2=4\sin^2(t)+\cos^2(t)=1+3\sin^2(t)$ er størst når $\sin(t)=\pm 1$, altså når punktet er nærmest origo.` }
    ] }
  ],
  sam: [
    D`En kurve kan gis som en vektorfunksjon $\vec{r}(t)$. Samme kurve har mange parameterframstillinger.`,
    D`**Sirkel** $[R\cos(t), R\sin(t)]$, **ellipse** $[a\cos(t), b\sin(t)]$ og **skruelinje** $[R\cos(t), R\sin(t), ct]$. Bruk enhetsformelen for å bli kvitt $t$.`,
    D`**Fart** $\vec{v}=\vec{r}\,'$ peker langs tangenten. **Banefarten** er $|\vec{v}|$, og **akselerasjonen** er $\vec{a}=\vec{v}\,'$.`,
    D`**Lengden** av kurven er integralet av banefarten.`,
    D`Konstant banefart gir $\vec{v}\cdot\vec{a}=0$. I en sirkel er akselerasjonen $\frac{v^2}{R}$ inn mot sentrum.`,
    "Kjenner du akselerasjonen, startfarten og startpunktet, finner du hele bevegelsen ved å integrere to ganger."],
  samf: F.svg(640, 176, (() => { const b = (x, w, f, t, u) => `<rect x="${x}" y="52" width="${w}" height="64" rx="10" fill="${FARGE[f]}" fill-opacity=".2" stroke="${FARGE[f]}" stroke-width="2.4"/>` + vn(x + w / 2, 80, t) + tx(x + w / 2, 104, u, { s: 15 }), vn = (x, y, t) => tx(x, y, t, { s: 21 }), bue = (a, c, y, opp, t, f) => `<path d="M${a} ${y}Q${(a + c) / 2} ${opp ? y - 46 : y + 46} ${c} ${y}" fill="none" stroke="${FARGE[f]}" stroke-width="2.6" marker-end=""/>` + F.linje(c + (a < c ? -7 : 7), opp ? y - 9 : y + 9, c, y, { b: 2.6, f, pil: true }) + tx((a + c) / 2, opp ? y - 28 : y + 42, t, { s: 16, f }); return b(20, 150, "bla", "r(t)", "posisjon") + b(245, 150, "gronn", "v(t)", "fart") + b(470, 150, "rod", "a(t)", "akselerasjon") + bue(120, 295, 48, true, "deriver", "ink") + bue(345, 520, 48, true, "deriver", "ink") + bue(520, 345, 120, false, "integrer, og bruk v(0)", "lilla") + bue(295, 120, 120, false, "integrer, og bruk r(0)", "lilla"); })(), { alt: "Posisjon, fart og akselerasjon henger sammen ved derivasjon og integrasjon", maks: 640 })
}
]];
}
