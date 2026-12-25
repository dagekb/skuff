/* Matte R2, kapittel 7: Trigonometriske funksjoner. Hode og hjelpere står i matte-r2.js. */
{
const { D, tx, n1, abc, svar, kode, cas, graf, areal, pigraf, enhet, S, C, UTEN, MED } = BOKER["matte-r2"].hj;
const PI = Math.PI, dg = v => v * PI / 180;
// Vannstanden i Bodø 28. september 2026, time for time (Kartverkets tidevannsberegning, cm over middelvann, UTC+1)
const BODO = [125.1, 136.4, 112.2, 59.7, -6.1, -68.4, -113.1, -131.8, -121.1, -82.2, -22.4, 44.7, 101.1, 129.9, 122.3, 82.0, 22.4, -38.9, -86.6, -110.9, -107.1, -74.8, -19.7, 45.6, 103.3];
const bodo = (f = [], o = {}) => graf({ x: [0, 25], y: [-160, 160], steg: 6, stegY: 50, b: 430, h: 270, xnavn: "timer", ynavn: "cm", f, punkt: BODO.map((y, x) => ({ x, y, farge: "bla" })), ...o });
// Punkt på enhetssirkelen med merkelapp utenfor
const pkt = (X, Y, v, t, f = "bla", r = 1.2) => tx(X(r * Math.cos(dg(v))), Y(r * Math.sin(dg(v))) + 5, t, { s: 15, f });
// Beviset for sin(x)/x: trekant, sektor og trekant oppå hverandre
const sinx = () => { const R = 250, x0 = 26, y0 = 250, v = .72, X = a => x0 + R * a, Y = a => y0 - R * a, c = Math.cos(v), s = Math.sin(v), t = Math.tan(v); return F.svg(360, 280, `<path d="M${X(0)} ${Y(0)}L${X(1)} ${Y(0)}L${X(1)} ${n1(Y(t))}Z" fill="${FARGE.oransje}" fill-opacity=".3" stroke="${FARGE.oransje}" stroke-width="2"/><path d="M${X(0)} ${Y(0)}L${X(1)} ${Y(0)}A${R} ${R} 0 0 0 ${n1(X(c))} ${n1(Y(s))}Z" fill="${FARGE.gul}" fill-opacity=".75" stroke="${FARGE.ink}" stroke-width="2"/><path d="M${X(0)} ${Y(0)}L${X(1)} ${Y(0)}L${n1(X(c))} ${n1(Y(s))}Z" fill="${FARGE.bla}" fill-opacity=".4" stroke="${FARGE.bla}" stroke-width="2"/>` + F.linje(X(c), Y(s), X(c), Y(0), { f: "rod", b: 2.6, stiplet: true }) + `<path d="M${X(.2)} ${Y(0)}A${.2 * R} ${.2 * R} 0 0 0 ${n1(X(.2 * c))} ${n1(Y(.2 * s))}" fill="none" stroke="${FARGE.ink}" stroke-width="2"/>` + tx(X(.27), Y(.09), "x", { s: 17 }) + tx(X(c) - 28, Y(s / 2.4), "sin x", { s: 16, f: "rod" }) + tx(X(1) + 26, Y(t / 2), "tan x", { s: 16, f: "oransje" }) + tx(X(.5), Y(0) + 20, "1", { s: 16 }) + tx(X(c) - 8, Y(s) - 9, "P", { s: 17 }), { alt: "En trekant inni en sektor inni en større trekant", maks: 380 }); };
BOKER["matte-r2"].mer = [...(BOKER["matte-r2"].mer || []), () => [
/* ================================================================ 7 */
{ navn: "Det som gjentar seg", laer: [
    "Måle vinkler i radianer, og bruke dem til buer og sektorer",
    "Bevise sammenhenger mellom sinus og cosinus fra enhetssirkelen",
    "Løse likninger med sinus, cosinus og tangens, og finne alle løsningene",
    "Derivere og integrere trigonometriske funksjoner, og vise hvor reglene kommer fra",
    "Skrive en svingning på formen $A\\sin(kx+\\varphi)+d$ og lage modeller av virkelige data"],
  inn: [
    D`Mandag 28. september 2026 steg sjøen i Bodø til omtrent 136 centimeter over middelvann, sank til 132 under, steg igjen, sank igjen og var på vei opp da døgnet var over. Ingen ble overrasket. Kartverket hadde regnet det ut lenge på forhånd, og de kan gjøre det samme for årene som kommer.`,
    { f: bodo(), t: D`Tidevannet i Bodø 28. september 2026, regnet ut time for time. Kilde: Kartverket. Timene er i normaltid. Klokka viste én time mer, for det var sommertid.` },
    D`Verken polynomer eller eksponentialfunksjoner kan beskrive noe som gjentar seg i det uendelige. Til det trengs funksjoner som er bygd på en sirkel, for på en sirkel kommer man alltid tilbake til start. Dette er det lengste kapitlet i boka, og det bruker nesten alt som har stått før: bevis, grenseverdier, integraler og numerikk.`
  ],
  del: [
/* ---------------------------------------------------------------- 7A */
  { navn: "Radianer", ferd: ["m13-radianer"], antall: [1, 1, 1, 1, 1], inn: [
      D`At en runde er 360 grader, er en avtale. Den er svært gammel, og tallet er praktisk fordi så mange tall går opp i det. Men det har ingenting med sirkelen å gjøre. Hadde vi hatt en avtale om 400, ville sirkelen vært like rund. (Landmålere har faktisk den avtalen. De måler i *gon*, og en rett vinkel er 100 gon.)

      Skal vi derivere og integrere, trenger vi et mål som kommer fra sirkelen selv. Vi måler hvor langt man *går* langs buen, og bruker radien som målestokk.`,
      { regel: D`En vinkel $v$ med toppunkt i sentrum av en sirkel med radius $r$, og som spenner over en bue med lengde $b$, er

        $$v=\frac{b}{r}$$

        radianer. En hel runde er $\frac{2\pi r}{r}=2\pi$. Derfor er $180°=\pi$ og $90°=\frac{\pi}{2}$.`, navn: "Radianer" },
      D`En radian er altså vinkelen der buen er like lang som radien. Den er $\frac{180°}{\pi}\approx 57,3°$. Lengde delt på lengde gir et tall uten benevning, og derfor skriver vi bare $v=\frac{\pi}{3}$ og ingenting bak.

      Snur vi definisjonen, får vi buelengden gratis: $b=v\cdot r$. En sektor med vinkel $v$ er $\frac{v}{2\pi}$ av hele sirkelen, så arealet er $\frac{v}{2\pi}\cdot\pi r^2=\frac{1}{2}vr^2$. Sammenlign med formlene for grader. Der må du dra med deg $\frac{\pi}{180}$ hver gang.`,
      { eks: D`I kapittel 5 fant vi arealet av et tunnelløp. Hvor lang er buen fra bunn til bunn? Sprengningsprofilet består av to veggbuer med radius 5,19 meter og vinkel 1,306, og en takbue som er satt sammen av to med radius 6,35 meter og vinkel 0,675.`, navn: "Tunnelbuen igjen", los: [
        D`Hver bue er vinkel ganger radius: $1,306\cdot 5,19\approx 6,78$ og $0,675\cdot 6,35\approx 4,29$.`,
        D`Det er to av hver: $2\cdot(6,78+4,29)\approx 22,1$ meter.`,
        D`Ingen integraler og ingen røtter. Integralet for buelengde fra kapittel 5 måtte gitt det samme, men her er det raskere å gange.`] },
      D`### Enhetssirkelen
      Når radien er 1, er vinkelen og buelengden samme tall. Går vi en bue med lengde $x$ mot klokka fra $(1, 0)$, havner vi i punktet $(\cos(x), \sin(x))$. Det er *definisjonen* av sinus og cosinus, og den virker for alle reelle tall. Negative tall går med klokka, og store tall går flere runder. Derfor er $\sin(x+2\pi)=\sin(x)$ for alle $x$.`,
      { f: enhet({ hel: true, s: 380, pk: [{ v: 60, bue: 40, t: "π/3" }, { v: 120, farge: "gronn" }, { v: 240, farge: "oransje" }, { v: 300, farge: "rod" }], ekstra: (X, Y) => F.linje(X(-.5), Y(.866), X(.5), Y(.866), { b: 1.6, f: "graa", stiplet: true }) + F.linje(X(-.5), Y(-.866), X(.5), Y(-.866), { b: 1.6, f: "graa", stiplet: true }) + F.linje(X(.5), Y(.866), X(.5), Y(-.866), { b: 1.6, f: "graa", stiplet: true }) + F.linje(X(-.5), Y(.866), X(-.5), Y(-.866), { b: 1.6, f: "graa", stiplet: true }) + tx(X(.5) + 30, Y(.866) - 8, "(½, ½√3)", { s: 15, f: "bla" }) + pkt(X, Y, 123, "2π/3", "gronn", 1.13) + pkt(X, Y, 237, "4π/3", "oransje", 1.13) + pkt(X, Y, 303, "5π/3", "rod", 1.13) }), t: D`Fire punkter med samme avstander til aksene. Bare fortegnene skiller dem.` },
      D`Noen vinkler har eksakte verdier. De for $\frac{\pi}{4}$ kommer fra et halvt kvadrat, og de for $\frac{\pi}{6}$ og $\frac{\pi}{3}$ fra en halv likesidet trekant. Der er den korte kateten halvparten av hypotenusen, og Pytagoras gir den andre: $\sqrt{1-\frac{1}{4}}=\frac{\sqrt{3}}{2}$.`,
      { tab: [[D`$x$`, D`$\frac{\pi}{6}$`, D`$\frac{\pi}{4}$`, D`$\frac{\pi}{3}$`], [D`$\sin(x)$`, D`$\frac{1}{2}$`, D`$\frac{\sqrt{2}}{2}$`, D`$\frac{\sqrt{3}}{2}$`], [D`$\cos(x)$`, D`$\frac{\sqrt{3}}{2}$`, D`$\frac{\sqrt{2}}{2}$`, D`$\frac{1}{2}$`], [D`$\tan(x)$`, D`$\frac{1}{\sqrt{3}}$`, "1", D`$\sqrt{3}$`]], t: "Disse må sitte. Resten av sirkelen følger av symmetri." },
      { eks: D`En retning er målt $0,01°$ feil. Hvor mye til siden havner du etter 5 kilometer?`, navn: "En liten vinkel over en lang avstand", los: [
        D`I radianer er feilen $0,01\cdot\frac{\pi}{180}\approx 0,000175$.`,
        D`Buen er $b=v\cdot r\approx 0,000175\cdot 5000\text{ m}\approx 0,87\text{ m}$.`,
        D`Avstanden til siden er egentlig $5000\cdot\sin(0,000175)$, men for så små vinkler er bue og høyde like på mange desimaler. En hundredels grad er mindre enn du klarer å tegne, og likevel ble det nesten en meter.`] },
      D`Merk deg regelen: *Feilen til siden er avstanden ganger feilen i radianer.* For den som skal drive en tunnel mange kilometer etter en retning man har målt ved inngangen, er det en ubehagelig setning.`,
      { feil: D`$\sin(2)\approx 0,035$`, rett: D`Det er sinus til 2 *grader*. $\sin(2)$ betyr 2 radianer, omtrent 115°, og er 0,909. I alt som har med funksjoner og derivasjon å gjøre, er $x$ i radianer. Kontroller kalkulatoren med $\sin\left(\frac{\pi}{2}\right)$. Får du 1, er alt i orden.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Gjør om 150° til radianer og $\frac{7\pi}{4}$ til grader.`, svar: D`$150\cdot\frac{\pi}{180}=\frac{5\pi}{6}$ og $\frac{7}{4}\cdot 180°=315°$.` },
      { grad: 2, sp: UTEN + D`Finn $\sin\left(\frac{7\pi}{6}\right)$, $\cos\left(\frac{3\pi}{4}\right)$ og $\tan\left(\frac{5\pi}{3}\right)$.`, svar: D`$-\frac{1}{2}$, $-\frac{\sqrt{2}}{2}$ og $-\sqrt{3}$.` },
      { grad: 2, sp: D`Armen på en tårnkran er 45 meter og svinger 1,2 radianer. Hvor langt går den ytterste enden, og hvor stort område sveiper armen over?`, svar: D`$b=1,2\cdot 45=54$ meter. $\frac{1}{2}\cdot 1,2\cdot 45^2=1215$ kvadratmeter.` },
      { grad: 3, sp: D`En nautisk mil var opprinnelig ett bueminutt, altså $\frac{1}{60}$ av en grad, langs en stor sirkel på jordoverflaten. Regn ut lengden når jordradien er 6371 kilometer. I dag er en nautisk mil 1852 meter.`, svar: D`$\frac{1}{60}\cdot\frac{\pi}{180}\cdot 6371\approx 1,853$ kilometer. Det stemmer på én meter nær.` },
      { grad: 4, sp: D`En korde deler av et sirkelsegment (området mellom korden og buen). Vis at arealet er $\frac{1}{2}r^2(v-\sin(v))$ når $0<v<\pi$. Gjelder formelen også når $\pi<v<2\pi$?`, svar: D`Sektoren er $\frac{1}{2}vr^2$, og trekanten er $\frac{1}{2}r^2\sin(v)$. Differansen er segmentet. For $v>\pi$ er segmentet sektoren *pluss* en trekant med vinkel $2\pi-v$. Arealet av trekanten er $\frac{1}{2}r^2\sin(2\pi-v)=-\frac{1}{2}r^2\sin(v)$, så formelen gjelder der også.` },
      { grad: 5, sp: D`Sett inn grader i stedet for radianer i formlene for buelengde og sektor. Hva må endres? Skriv et kort svar til en som mener at radianer bare er «grader med et annet tall».`, svar: D`$b=\frac{\pi}{180}vr$ og $A=\frac{\pi}{360}vr^2$. Radianen er definert ved buen, så buelengde og vinkel er samme tall på enhetssirkelen. Derfor blir formlene uten ekstra faktorer, og (som vi snart skal se) derfor er den deriverte av sinus akkurat cosinus. Med grader ville hver derivasjon gitt en ekstra faktor $\frac{\pi}{180}$.` }
    ] },
/* ---------------------------------------------------------------- 7B */
  { navn: "Identiteter", ferd: ["m13-trigidentiteter"], antall: [1, 1, 1, 1, 1], inn: [
      D`En **identitet** er en likning som gjelder for *alle* verdier der begge sidene har mening. Den kan brukes til å bytte ut et uttrykk med et annet, når som helst. Alle identitetene i dette delkapitlet kommer fra enhetssirkelen, og de fleste fra ett eneste bevis.

      ### Det du kan lese av sirkelen
      Punktet $(\cos(x), \sin(x))$ ligger i avstanden 1 fra origo. Pytagoras gir **enhetsformelen**

      $$\cos^2(x)+\sin^2(x)=1$$

      Her er $\sin^2(x)$ en skrivemåte for $(\sin(x))^2$. Symmetrien gir resten: Speiler vi om førsteaksen, blir $x$ til $-x$, og $\cos(-x)=\cos(x)$ mens $\sin(-x)=-\sin(x)$. Speiler vi om andreaksen, blir $x$ til $\pi-x$, og $\sin(\pi-x)=\sin(x)$. Speiler vi om linja $y=x$, blir $x$ til $\frac{\pi}{2}-x$, og koordinatene bytter plass: $\cos\left(\frac{\pi}{2}-x\right)=\sin(x)$. Til slutt definerer vi $\tan(x)=\frac{\sin(x)}{\cos(x)}$, som har mening når $\cos(x)\neq 0$.

      ### Vinkelen mellom to vektorer
      Hva er $\cos(u-v)$? Skalarproduktet fra R1 gir svaret på noen få linjer.`,
      { f: enhet({ s: 380, pk: [{ v: 105, navn: "(cos u, sin u)", farge: "bla", dx: 6, dy: -12 }, { v: 35, navn: "(cos v, sin v)", farge: "oransje", dx: -40, dy: -26 }], ekstra: (X, Y) => { const r = .34, p = v => `${n1(X(r * Math.cos(dg(v))))} ${n1(Y(r * Math.sin(dg(v))))}`, R = X(r) - X(0); return `<path d="M${p(35)}A${R} ${R} 0 0 0 ${p(105)}" fill="none" stroke="${FARGE.gronn}" stroke-width="3"/>` + tx(X(.5 * Math.cos(dg(70))), Y(.5 * Math.sin(dg(70))) + 4, "u − v", { s: 17, f: "gronn" }); } }), t: D`To enhetsvektorer. Vinkelen mellom dem er $u-v$.` },
      { eks: D`Vis at $\cos(u-v)=\cos(u)\cos(v)+\sin(u)\sin(v)$.`, navn: "Bevis", los: [
        D`La $\vec{a}=[\cos(u), \sin(u)]$ og $\vec{b}=[\cos(v), \sin(v)]$. Begge har lengde 1 etter enhetsformelen.`,
        D`Med koordinater er $\vec{a}\cdot\vec{b}=\cos(u)\cos(v)+\sin(u)\sin(v)$.`,
        D`Med lengder og vinkel er $\vec{a}\cdot\vec{b}=1\cdot 1\cdot\cos(\alpha)$, der $\alpha$ er vinkelen mellom vektorene.`,
        D`$\alpha$ er enten $u-v$ eller det med motsatt fortegn, kanskje med noen hele runder til. Cosinus gir samme verdi i alle tilfellene, så $\cos(\alpha)=\cos(u-v)$.`] },
      D`Resten faller ut som dominobrikker. Bytt ut $v$ med $-v$, og du har $\cos(u+v)$. Bruk $\sin(u+v)=\cos\left(\frac{\pi}{2}-(u+v)\right)=\cos\left(\left(\frac{\pi}{2}-u\right)-v\right)$, og du har sinus til en sum.`,
      { regel: D`For alle $u$ og $v$ gjelder

        $$\cos(u\pm v)=\cos(u)\cos(v)\mp\sin(u)\sin(v)$$

        $$\sin(u\pm v)=\sin(u)\cos(v)\pm\cos(u)\sin(v)$$

        Med $u=v=x$ får vi **dobbel vinkel**:

        $$\sin(2x)=2\sin(x)\cos(x)$$

        $$\cos(2x)=\cos^2(x)-\sin^2(x)$$`, navn: "Sum, differanse og dobbel vinkel" },
      D`Den siste kan skrives på to måter til, ved å bytte ut det ene kvadratet med enhetsformelen: $\cos(2x)=2\cos^2(x)-1=1-2\sin^2(x)$. Løser vi dem med hensyn på kvadratene, får vi

      $$\cos^2(x)=\frac{1+\cos(2x)}{2}\qquad\sin^2(x)=\frac{1-\cos(2x)}{2}$$

      Et kvadrat er blitt til noe uten kvadrat. Det får vi bruk for når vi skal integrere.`,
      { eks: D`Finn den eksakte verdien av $\cos\left(\frac{\pi}{12}\right)$, altså cosinus til 15°.`, navn: "En ny eksakt verdi", los: [
        D`$\frac{\pi}{12}=\frac{\pi}{4}-\frac{\pi}{6}$, og begge de er i tabellen.`,
        D`$\cos\left(\frac{\pi}{4}-\frac{\pi}{6}\right)=\frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2}+\frac{\sqrt{2}}{2}\cdot\frac{1}{2}$`,
        D`$\cos\left(\frac{\pi}{12}\right)=\frac{\sqrt{6}+\sqrt{2}}{4}\approx 0,966$. Rimelig, for 15° er en liten vinkel, og $\cos(0)=1$.`] },
      D`### Å vise en identitet
      Oppgaver av typen «vis at …» har et svar som er oppgitt. Det er veien som teller, og den må gå *én* vei: Begynn med den ene siden, og skriv om til du står med den andre. Flytter du ledd over likhetstegnet underveis, har du brukt det du skulle vise.

      Er du i tvil om påstanden er sann, prøv med et tall først. Stemmer den ikke for $x=1$, er det ingenting å bevise. Stemmer den, vet du bare at det er verdt å prøve. Skriv til slutt hvor identiteten gjelder. Står det en nevner, må den være forskjellig fra null.`,
      { eks: D`Vis at $\frac{1-\cos(2x)}{\sin(2x)}=\tan(x)$ når nevneren ikke er null.`, navn: "Fra den ene siden til den andre", los: [
        D`Begynn med den mest innviklede siden, og gjør den om til den andre. Her er det venstresiden.`,
        D`Telleren: $1-\cos(2x)=1-(1-2\sin^2(x))=2\sin^2(x)$. Vi valgte den varianten der 1 blir borte.`,
        D`Nevneren: $\sin(2x)=2\sin(x)\cos(x)$, som er forskjellig fra null. Da er $\sin(x)\neq 0$, og vi kan forkorte.`,
        D`$\frac{2\sin^2(x)}{2\sin(x)\cos(x)}=\frac{\sin(x)}{\cos(x)}=\tan(x)$`] },
      { feil: D`$\sin(u+v)=\sin(u)+\sin(v)$`, rett: D`Med $u=v=\frac{\pi}{2}$ er venstresiden $\sin(\pi)=0$ og høyresiden $1+1=2$. Sinus kan ikke «ganges inn» i en parentes. Den er en funksjon, ikke et tall.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$\sin(x)=\frac{3}{5}$, og $x$ er mellom $\frac{\pi}{2}$ og $\pi$. Finn $\cos(x)$ og $\sin(2x)$.`, svar: D`$\cos^2(x)=1-\frac{9}{25}=\frac{16}{25}$. I andre kvadrant er cosinus negativ, så $\cos(x)=-\frac{4}{5}$. $\sin(2x)=2\cdot\frac{3}{5}\cdot\left(-\frac{4}{5}\right)=-\frac{24}{25}$.` },
      { grad: 2, sp: UTEN + D`Vis at $(\sin(x)+\cos(x))^2=1+\sin(2x)$.`, svar: D`Kvadratet er $\sin^2(x)+2\sin(x)\cos(x)+\cos^2(x)$. Første og siste ledd er til sammen 1, og det midterste er $\sin(2x)$.` },
      { grad: 3, sp: UTEN + D`Vis at $\cos^4(x)-\sin^4(x)=\cos(2x)$.`, svar: D`Konjugatsetningen gir $\cos^2(x)-\sin^2(x)$ ganger $\cos^2(x)+\sin^2(x)$. Den første faktoren er $\cos(2x)$, og den andre er 1.` },
      { grad: 4, sp: UTEN + D`Vis at $\tan(u+v)=\frac{\tan(u)+\tan(v)}{1-\tan(u)\tan(v)}$, og si når formelen gjelder.`, svar: D`Skriv $\tan(u+v)$ som $\sin(u+v)$ delt på $\cos(u+v)$, og bruk formlene for sum. Del teller og nevner på $\cos(u)\cos(v)$. Det krever at $\tan(u)$ og $\tan(v)$ finnes. I tillegg må $\cos(u+v)\neq 0$, og det er det samme som at $\tan(u)\tan(v)\neq 1$.` },
      { grad: 4, sp: D`Noor skriver: «Enhetsformelen gir $\cos(x)=\sqrt{1-\sin^2(x)}$ for alle $x$.» Finn et moteksempel, og rett påstanden.`, svar: D`For $x=\pi$ er venstresiden $-1$ og høyresiden 1. Roten er aldri negativ, så det riktige er $|\cos(x)|=\sqrt{1-\sin^2(x)}$. Fortegnet må vi finne fra kvadranten.` },
      { grad: 5, sp: abc("Tredobbel vinkel:", D`Vis at $\sin(3x)=3\sin(x)-4\sin^3(x)$.`, D`Vis at $s=\sin\left(\frac{\pi}{18}\right)$ er en løsning av $8s^3-6s+1=0$.`, D`Bruk ett steg med Newtons metode fra $s_0=0,17$ til å finne sinus til 10°.`), svar: svar(D`$\sin(2x+x)=2\sin(x)\cos^2(x)+(1-2\sin^2(x))\sin(x)$. Bytt $\cos^2(x)$ med $1-\sin^2(x)$, og trekk sammen.`, D`$3s-4s^3=\sin\left(\frac{\pi}{6}\right)=\frac{1}{2}$. Gang med 2 og flytt over.`, D`$f(0,17)\approx 0,0193$ og $f'(0,17)\approx -5,306$, så $s_1\approx 0,17364$. Det nøyaktige er 0,17365.`) }
    ] },
/* ---------------------------------------------------------------- 7C */
  { navn: "Likninger med mange løsninger", ferd: ["m13-triglikninger"], antall: [1, 1, 1, 1, 1], inn: [
      D`Når var vannet i Bodø akkurat 50 centimeter over middelvann? Kurven krysser den høyden fire ganger på ett døgn, og hvis vi ikke avgrenser tida, uendelig mange. Slik er det med alle likninger som $\sin(x)=\frac{1}{2}$. Derfor oppgis det nesten alltid et intervall, og derfor er det *antall* løsninger som skaper trøbbel, ikke regningen.`,
      { f: pigraf({ til: 4, steg: 1 / 6, hopp: 6, y: [-1.4, 1.4], stegY: .5, b: 460, h: 210, f: [{ f: Math.sin, farge: "bla" }, { f: () => .5, farge: "rod" }], punkt: [PI / 6, 5 * PI / 6, 13 * PI / 6, 17 * PI / 6].map(x => ({ x, y: .5, farge: "rod" })) }), t: D`$\sin(x)=\frac{1}{2}$ har to løsninger for hver runde: $\frac{\pi}{6}$ og $\frac{5\pi}{6}$, og de samme pluss $2\pi$, $4\pi$ og så videre.` },
      { regel: D`Er $x_0$ én løsning, og $n$ et helt tall, er alle løsningene

        - $\sin(x)=a$: $x=x_0+n\cdot 2\pi$ eller $x=\pi-x_0+n\cdot 2\pi$
        - $\cos(x)=a$: $x=\pm x_0+n\cdot 2\pi$
        - $\tan(x)=a$: $x=x_0+n\cdot\pi$

        De to første har løsning bare når $-1\leq a\leq 1$.`, navn: "Grunnlikningene" },
      D`Reglene er enhetssirkelen satt på formel. To punkter har samme høyde når de er speilbilder om andreaksen, og like langt til høyre når de er speilbilder om førsteaksen. Tangens er stigningstallet til linja gjennom origo og punktet, og den linja treffer sirkelen to ganger, med en halv runde imellom.

      Den første løsningen $x_0$ finner du i tabellen eller med $\sin^{-1}$ på kalkulatoren. Husk at kalkulatoren bare gir *én*: for sinus og tangens en mellom $-\frac{\pi}{2}$ og $\frac{\pi}{2}$, og for cosinus en mellom 0 og $\pi$. Resten er din jobb.`,
      { eks: D`Løs likningen $2\sin(2x)=\sqrt{3}$ når $x\in[0, 2\pi\rangle$.`, navn: "Når kjernen er 2x", los: [
        D`$\sin(2x)=\frac{\sqrt{3}}{2}$, og $\sin\left(\frac{\pi}{3}\right)=\frac{\sqrt{3}}{2}$.`,
        D`Kjernen: $2x=\frac{\pi}{3}+n\cdot 2\pi$ eller $2x=\pi-\frac{\pi}{3}+n\cdot 2\pi$`,
        D`Del alt på 2, også perioden: $x=\frac{\pi}{6}+n\cdot\pi$ eller $x=\frac{\pi}{3}+n\cdot\pi$`,
        D`Velg de $n$ som gir svar i intervallet: $x=\frac{\pi}{6}$, $\frac{\pi}{3}$, $\frac{7\pi}{6}$ eller $\frac{4\pi}{3}$`,
        D`Fire løsninger. Rimelig, for $\sin(2x)$ rekker to runder på samme strekning.`] },
      D`### Tell før du svarer
      Intervallet og kjernen forteller hvor mange løsninger du skal ha. En vannrett linje mellom $-1$ og 1 treffer sinuskurven to ganger i hver runde. Med kjernen $kx$ og et intervall på $2\pi$ blir det $k$ runder, altså $2k$ løsninger. Går linja gjennom toppene, er det bare halvparten så mange. Får du et annet antall enn du ventet, er det noe å finne ut av før du går videre.

      Står ikke tallet i tabellen, gjør du akkurat det samme med desimaltall. $\sin(x)=0,3$ gir $x_0\approx 0,305$ på kalkulatoren, og den andre er $\pi-0,305\approx 2,837$. Rund ikke av før til slutt.

      ### Tre typer til
      Mange likninger kan gjøres om til en grunnlikning. Se etter disse tre.

      **Kvadrater.** Med $\sin^2(x)$ og $\sin(x)$ har du en andregradslikning i $\sin(x)$. Står det både $\cos^2(x)$ og $\sin(x)$, bytter du ut kvadratet med enhetsformelen.

      **Felles faktor.** $\sin(2x)=\cos(x)$ blir $2\sin(x)\cos(x)-\cos(x)=0$. Sett $\cos(x)$ utenfor, og bruk at et produkt er null når en av faktorene er det.

      **Bare førstepotenser, og null på den ene siden.** $a\sin(x)=b\cos(x)$ blir $\tan(x)=\frac{b}{a}$ når vi deler på $\cos(x)$. Da må du først si hvorfor det er lov: Var $\cos(x)=0$, måtte også $\sin(x)$ være null, og det går ikke, for da ville ikke kvadratsummen blitt 1.`,
      { eks: D`Løs likningen $2\cos^2(x)+\sin(x)-1=0$ når $x\in[0, 2\pi\rangle$.`, navn: "En andregradslikning i forkledning", los: [
        D`Enhetsformelen: $2(1-\sin^2(x))+\sin(x)-1=0$, som blir $2\sin^2(x)-\sin(x)-1=0$.`,
        D`Sett $u=\sin(x)$: $2u^2-u-1=0$ har løsningene $u=1$ og $u=-\frac{1}{2}$.`,
        D`$\sin(x)=1$ gir $x=\frac{\pi}{2}$.`,
        D`$\sin(x)=-\frac{1}{2}$ gir $x=\frac{7\pi}{6}$ eller $x=\frac{11\pi}{6}$.`,
        D`Prøve med $x=\frac{\pi}{2}$: $2\cdot 0+1-1=0$. Det stemmer.`] },
      { feil: D`$\sin(x)\cos(x)=\sin(x)$ gir $\cos(x)=1$, så $x=0$ er den eneste løsningen i $[0, 2\pi\rangle$.`, rett: D`Å dele på $\sin(x)$ er å love at $\sin(x)\neq 0$, og løsningene der den *er* null, forsvinner uten et ord. Skriv $\sin(x)(\cos(x)-1)=0$ i stedet. Da kommer $x=\pi$ med også.` },
      { feil: D`$\sin(2x)=1$ gir $2x=\frac{\pi}{2}$, så $x=\frac{\pi}{4}+n\cdot 2\pi$.`, rett: D`Perioden må legges til *før* du deler: $2x=\frac{\pi}{2}+n\cdot 2\pi$ gir $x=\frac{\pi}{4}+n\cdot\pi$. Ellers mister du $\frac{5\pi}{4}$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Løs $\cos(x)=-\frac{1}{2}$ når $x\in[0, 2\pi\rangle$.`, svar: D`$x=\frac{2\pi}{3}$ eller $x=\frac{4\pi}{3}$` },
      { grad: 2, sp: UTEN + D`Løs $\sin(3x)=0$ når $x\in[0, \pi\rangle$.`, svar: D`$3x=n\cdot\pi$ gir $x=n\cdot\frac{\pi}{3}$. I intervallet: 0, $\frac{\pi}{3}$ og $\frac{2\pi}{3}$.` },
      { grad: 3, sp: UTEN + D`Løs $\sin(2x)=\sin(x)$ når $x\in[0, 2\pi\rangle$.`, svar: D`$\sin(x)(2\cos(x)-1)=0$. $\sin(x)=0$ gir 0 og $\pi$. $\cos(x)=\frac{1}{2}$ gir $\frac{\pi}{3}$ og $\frac{5\pi}{3}$.` },
      { grad: 3, sp: MED + D`Løs $3\sin(x)=4\cos(x)$ når $x\in[0, 2\pi\rangle$.`, svar: D`$\cos(x)=0$ er ikke en løsning, for da er $\sin(x)=\pm 1$. $\tan(x)=\frac{4}{3}$ gir $x\approx 0,927$ eller $x\approx 0,927+\pi\approx 4,069$.` },
      { grad: 4, sp: D`Hvor mange løsninger har $\cos^2(x)=a\cos(x)$ i $[0, 2\pi\rangle$? Svaret avhenger av $a$.`, svar: D`$\cos(x)(\cos(x)-a)=0$. Den første faktoren gir alltid $\frac{\pi}{2}$ og $\frac{3\pi}{2}$. Den andre gir ingen nye når $|a|>1$ eller $a=0$ (2 løsninger i alt), én når $a=\pm 1$ (3 i alt) og to ellers (4 i alt).` },
      { grad: 5, sp: D`Løs $\sin(x)+\cos(x)=1$ på $[0, 2\pi\rangle$ ved å kvadrere begge sidene. To av svarene er falske. Forklar hvor de kommer fra, og hva de er løsninger av.`, svar: D`$1+\sin(2x)=1$ gir $\sin(2x)=0$ og $x=0$, $\frac{\pi}{2}$, $\pi$ og $\frac{3\pi}{2}$. Prøve: Bare 0 og $\frac{\pi}{2}$ stemmer. Kvadrering er ikke en ekvivalens, for både 1 og $-1$ har kvadratet 1. De to andre er løsninger av $\sin(x)+\cos(x)=-1$.` }
    ] },
/* ---------------------------------------------------------------- 7D */
  { navn: "Derivere og integrere", ferd: ["m13-derivere-trig"], antall: [1, 1, 1, 1, 1], inn: [
      D`I R1 var noen derivasjonsregler bevist og andre tatt for gitt. Her er det én grenseverdi som bærer alt sammen. Når $x$ går mot null, går både $\sin(x)$ og $x$ mot null. Hva gjør forholdet?`,
      { f: sinx(), t: D`Sektor av enhetssirkelen med vinkel $x$.` }, { f: kode(["from math import sin", "for h in [0.1, 0.01, 0.001]:", "    print(h, round(sin(h)/h, 8))"], { ut: ["0.1 0.99833417", "0.01 0.99998333", "0.001 0.99999983"] }), t: "Et program tipper 1. Det er ikke et bevis." },
      { eks: D`Vis at $\lim_{x\to 0}\frac{\sin(x)}{x}=1$.`, navn: "Bevis", los: [
        D`La $0<x<\frac{\pi}{2}$. På figuren ligger den blå trekanten inni sektoren, og sektoren inni den store trekanten.`,
        D`Den blå har grunnlinje 1 og høyde $\sin(x)$. Sektoren har arealet $\frac{1}{2}x$. Den store har kateter 1 og $\tan(x)$. Altså er $\frac{1}{2}\sin(x)<\frac{1}{2}x<\frac{1}{2}\tan(x)$.`,
        D`Gang med $\frac{2}{\sin(x)}$, som er positivt: $1<\frac{x}{\sin(x)}<\frac{1}{\cos(x)}$.`,
        D`Snu brøkene (alt er positivt, så ulikhetene snur): $\cos(x)<\frac{\sin(x)}{x}<1$.`,
        D`Når $x\to 0^+$, går $\cos(x)$ mot 1. Brøken er klemt mellom to ting som begge går mot 1, og må selv gå mot 1.`,
        D`For negative $x$ er $\frac{\sin(-x)}{-x}=\frac{\sin(x)}{x}$, så grensen er den samme fra venstre.`] },
      D`Sektoren har arealet $\frac{1}{2}x$ bare når $x$ er i *radianer*. Det er her valget av vinkelmål betaler seg. Vi trenger én grense til, og den følger av den første:

      $$\frac{\cos(h)-1}{h}=\frac{\cos^2(h)-1}{h(\cos(h)+1)}=-\frac{\sin(h)}{h}\cdot\frac{\sin(h)}{\cos(h)+1}$$

      Når $h\to 0$, går den første faktoren mot 1 og den andre mot $\frac{0}{2}=0$. Grensen er 0.`,
      { eks: D`Vis at $(\sin(x))'=\cos(x)$.`, navn: "Bevis", los: [
        D`Definisjonen og formelen for sinus til en sum: $\frac{\sin(x+h)-\sin(x)}{h}=\frac{\sin(x)\cos(h)+\cos(x)\sin(h)-\sin(x)}{h}$`,
        D`Samle leddene med $\sin(x)$: $\sin(x)\cdot\frac{\cos(h)-1}{h}+\cos(x)\cdot\frac{\sin(h)}{h}$`,
        D`Når $h\to 0$, blir det $\sin(x)\cdot 0+\cos(x)\cdot 1=\cos(x)$.`] },
      D`De andre følger av regler du kan. $\cos(x)=\sin\left(\frac{\pi}{2}-x\right)$, så kjerneregelen gir $-\cos\left(\frac{\pi}{2}-x\right)=-\sin(x)$. For tangens bruker vi brøkregelen: $\frac{\cos^2(x)+\sin^2(x)}{\cos^2(x)}=\frac{1}{\cos^2(x)}$.`,
      D`### Hvorfor akkurat cosinus?
      Beviset er vanntett, men det forklarer ikke så mye. Her er et bilde. Et punkt går rundt enhetssirkelen med farten 1. Etter tida $x$ har det gått buelengden $x$ og er i $(\cos(x), \sin(x))$. Farten peker alltid langs tangenten, og den står vinkelrett på radien. Dreier vi radien $[\cos(x), \sin(x)]$ en kvart runde mot klokka, får vi $[-\sin(x), \cos(x)]$, som også har lengde 1. Det *må* være fartsvektoren. Førstekoordinaten er den deriverte av cosinus, og andrekoordinaten er den deriverte av sinus. Minustegnet sier bare at punktet går mot venstre når det er over førsteaksen.

      Hadde vinklene vært i grader, ville farten vært $\frac{\pi}{180}$ i stedet for 1, og den faktoren ville fulgt med i hver eneste derivasjon.`,
      { regel: D`Når $x$ er i radianer, og $k\neq 0$:

        - $(\sin(x))'=\cos(x)$ og $(\cos(x))'=-\sin(x)$
        - $(\tan(x))'=\frac{1}{\cos^2(x)}$ når $\cos(x)\neq 0$
        - $\int\sin(kx)\,dx=-\frac{1}{k}\cos(kx)+C$
        - $\int\cos(kx)\,dx=\frac{1}{k}\sin(kx)+C$`, navn: "Regler" },
      { f: pigraf({ til: 2, steg: .25, hopp: 2, y: [-1.4, 1.4], stegY: 1, b: 440, h: 200, f: [{ f: Math.sin, navn: "sin", navnX: 1.9, farge: "bla" }, { f: Math.cos, navn: "cos", navnX: 5.9, farge: "oransje" }], flate: { f: Math.sin, g: Math.cos, a: PI / 4, b: 5 * PI / 4, farge: "gul", o: .5 }, punkt: [{ x: PI / 4, y: S(45), farge: "rod" }, { x: 5 * PI / 4, y: -S(45), farge: "rod" }] }), t: D`Der sinus er brattest, er cosinus 1. Der sinus har topp, er cosinus null. Arealet av det gule området er $2\sqrt{2}$.` },
      { eks: D`Finn arealet av det gule området.`, navn: "Mellom to kurver", los: [
        D`$\sin(x)=\cos(x)$ gir $\tan(x)=1$, altså $x=\frac{\pi}{4}$ og $x=\frac{5\pi}{4}$. Mellom dem ligger sinus øverst.`,
        D`$\int_{\frac{\pi}{4}}^{\frac{5\pi}{4}}(\sin(x)-\cos(x))\,dx=\left[-\cos(x)-\sin(x)\right]_{\frac{\pi}{4}}^{\frac{5\pi}{4}}$`,
        D`Øvre grense gir $\frac{\sqrt{2}}{2}+\frac{\sqrt{2}}{2}=\sqrt{2}$, nedre gir $-\sqrt{2}$. Arealet er $2\sqrt{2}\approx 2,83$.`] },
      D`### Integraler med potenser
      Kjerneregelen baklengs virker når den deriverte av kjernen står der. I $\int\sin^4(x)\cos(x)\,dx$ er $\cos(x)$ den deriverte av $\sin(x)$, så svaret er $\frac{1}{5}\sin^5(x)+C$. Er potensen av sinus eller cosinus *odde*, kan du alltid skaffe deg en slik faktor ved å ta én til side og gjøre om resten med enhetsformelen. Er den *jevn*, hjelper ikke det. Da er dobbel vinkel redningen.`,
      { eks: D`Regn ut $\int_0^\pi\sin^2(x)\,dx$.`, navn: "Bli kvitt kvadratet", los: [
        D`Ingen av metodene fra kapittel 4 passer direkte. Men $\sin^2(x)=\frac{1-\cos(2x)}{2}$.`,
        D`$\int_0^\pi\left(\frac{1}{2}-\frac{1}{2}\cos(2x)\right)dx=\left[\frac{x}{2}-\frac{1}{4}\sin(2x)\right]_0^\pi=\frac{\pi}{2}$`,
        D`Rimelig: $\sin^2(x)$ svinger mellom 0 og 1, og gjennomsnittet er en halv.`] },
      { feil: D`$\left(\sin^2(x)\right)'=\cos^2(x)$`, rett: D`Kjernen er $\sin(x)$, og den ytre funksjonen er $u^2$: $2\sin(x)\cdot\cos(x)=\sin(2x)$. I $\sin(x^2)$ er det omvendt, og den deriverte er $2x\cos(x^2)$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Deriver $f(x)=3\sin(2x)-\cos(x)$, og regn ut $\int_0^{\frac{\pi}{6}}\cos(3x)\,dx$.`, svar: D`$f'(x)=6\cos(2x)+\sin(x)$. $\left[\frac{1}{3}\sin(3x)\right]_0^{\frac{\pi}{6}}=\frac{1}{3}$.` },
      { grad: 2, sp: UTEN + D`Regn ut $\int_0^\pi x\sin(x)\,dx$.`, svar: D`Delvis integrasjon med $u=x$ og $v'=\sin(x)$: $\left[-x\cos(x)+\sin(x)\right]_0^\pi=\pi$.` },
      { grad: 3, sp: UTEN + D`Finn topp- og bunnpunkt på grafen til $f(x)=x+2\cos(x)$ når $x\in\langle 0, 2\pi\rangle$.`, svar: D`$f'(x)=1-2\sin(x)=0$ gir $x=\frac{\pi}{6}$ og $x=\frac{5\pi}{6}$. $f'$ er positiv, negativ og positiv. Toppunkt $\left(\frac{\pi}{6}, \frac{\pi}{6}+\sqrt{3}\right)$ og bunnpunkt $\left(\frac{5\pi}{6}, \frac{5\pi}{6}-\sqrt{3}\right)$.` },
      { grad: 4, sp: UTEN + D`Finn $\int\sin^3(x)\,dx$. (Del opp i $\sin(x)\cdot\sin^2(x)$ først.)`, svar: D`$\int\sin(x)(1-\cos^2(x))\,dx$. Med $u=\cos(x)$ er $du=-\sin(x)\,dx$, så det blir $-\int(1-u^2)\,du=-\cos(x)+\frac{1}{3}\cos^3(x)+C$.` },
      { grad: 4, sp: D`Vis at $f(x)=A\sin(kx+\varphi)$ oppfyller $f''(x)=-k^2f(x)$. Hva sier likningen om kraften på et lodd som svinger i ei fjær?`, svar: D`$f'(x)=Ak\cos(kx+\varphi)$ og $f''(x)=-Ak^2\sin(kx+\varphi)=-k^2f(x)$. Akselerasjonen, og dermed kraften, er proporsjonal med avstanden fra likevekt og peker alltid tilbake mot den. Slik er en fjærkraft, og derfor svinger loddet som en sinusfunksjon.` },
      { grad: 5, sp: D`Tre elever finner $\int\sin(x)\cos(x)\,dx$ og får $\frac{1}{2}\sin^2(x)+C$, $-\frac{1}{2}\cos^2(x)+C$ og $-\frac{1}{4}\cos(2x)+C$. Hvem har rett?`, svar: D`Alle. Deriver svarene, så får du $\sin(x)\cos(x)$ i alle tre. De to første skiller seg med $\frac{1}{2}\left(\sin^2(x)+\cos^2(x)\right)=\frac{1}{2}$, en konstant. $-\frac{1}{4}\cos(2x)=\frac{1}{2}\sin^2(x)-\frac{1}{4}$, også bare en konstant unna. Forskjellen gjemmer seg i $C$.` }
    ] },
/* ---------------------------------------------------------------- 7E */
  { navn: "Svingninger og modeller", ferd: ["m13-harmonisk", "m13-trigmodell"], antall: [1, 2, 2, 1, 1], inn: [
      D`Kurven til tidevannet er en sinuskurve som er strukket, klemt og flyttet. Fire tall forteller hvordan.`,
      { regel: D`Funksjonen $f(x)=A\sin(kx+\varphi)+d$ med $A>0$ og $k>0$ har

        - **likevektslinja** $y=d$, midt mellom største og minste verdi
        - **amplituden** $A$, avstanden fra likevektslinja til toppen
        - **perioden** $T=\frac{2\pi}{k}$, lengden av én hel svingning
        - **faseforskyvningen** $-\frac{\varphi}{k}$: Der krysser grafen likevektslinja på vei opp.`, navn: "Harmonisk svingning" },
      { f: graf({ x: [0, 13], y: [0, 9], steg: 1, stegY: 1, b: 440, h: 270, f: [{ f: x => 3 * Math.sin(PI / 4 * (x - 1)) + 5, farge: "bla", fra: 0, til: 12.6 }, { f: () => 5, farge: "graa", stiplet: true }], punkt: [{ x: 1, y: 5, farge: "rod" }, { x: 9, y: 5, farge: "rod" }], linje: [{ x1: 3, y1: 5, x2: 3, y2: 8, farge: "gronn" }, { x1: 1, y1: 1.2, x2: 9, y2: 1.2, farge: "oransje" }] }, M => tx(M.X(3) + 14, M.Y(6.4), "A = 3", { s: 16, f: "gronn", a: "start" }) + tx(M.X(5), M.Y(.35), "T = 8", { s: 16, f: "oransje" }) + tx(M.X(12.2), M.Y(5) + 20, "d = 5", { s: 16 })), t: D`$f(x)=3\sin\left(\frac{\pi}{4}(x-1)\right)+5$. Skrevet slik ser du starten på svingningen rett i formelen: $x=1$.` },
      D`Hvorfor er perioden $\frac{2\pi}{k}$? Sinus har gjort en hel runde når kjernen har vokst med $2\pi$. Når $x$ øker med $T$, øker $kx$ med $kT$, så $kT=2\pi$. Et stort tall $k$ gir altså kort periode og raske svingninger.

      ### To svingninger blir til én
      Legger vi sammen $a\sin(kx)$ og $b\cos(kx)$, der perioden er den samme, blir resultatet en ny sinuskurve med samme periode. Det er ikke opplagt. Beviset er formelen for sinus til en sum, lest baklengs.`,
      { eks: D`Vis at $a\sin(kx)+b\cos(kx)$ kan skrives som $A\sin(kx+\varphi)$ når $a$ og $b$ ikke begge er null.`, navn: "Bevis", los: [
        D`$A\sin(kx+\varphi)=A\cos(\varphi)\cdot\sin(kx)+A\sin(\varphi)\cdot\cos(kx)$`,
        D`Vi må finne $A$ og $\varphi$ slik at $A\cos(\varphi)=a$ og $A\sin(\varphi)=b$.`,
        D`Kvadrer og legg sammen: $A^2(\cos^2(\varphi)+\sin^2(\varphi))=a^2+b^2$, så $A=\sqrt{a^2+b^2}$.`,
        D`Punktet $\left(\frac{a}{A}, \frac{b}{A}\right)$ ligger da på enhetssirkelen, og $\varphi$ er vinkelen til det punktet. Den finnes alltid.`] },
      { regel: D`$$a\sin(kx)+b\cos(kx)=A\sin(kx+\varphi)$$

        der $A=\sqrt{a^2+b^2}$, $\tan(\varphi)=\frac{b}{a}$ når $a\neq 0$, og $\varphi$ ligger i samme kvadrant som punktet $(a, b)$.`, navn: "Sammenslåing" },
      { eks: D`Skriv $f(x)=\sqrt{3}\sin(x)+\cos(x)$ som én sinusfunksjon, og finn toppunktet i $[0, 2\pi\rangle$ uten å derivere.`, navn: "Topp uten derivasjon", los: [
        D`$A=\sqrt{3+1}=2$, og $\tan(\varphi)=\frac{1}{\sqrt{3}}$. Punktet $(\sqrt{3}, 1)$ ligger i første kvadrant, så $\varphi=\frac{\pi}{6}$.`,
        D`$f(x)=2\sin\left(x+\frac{\pi}{6}\right)$`,
        D`Størst når $x+\frac{\pi}{6}=\frac{\pi}{2}$, altså $x=\frac{\pi}{3}$. Toppunktet er $\left(\frac{\pi}{3}, 2\right)$.`] },
      { feil: D`$-\sin(x)+\cos(x)$: Kalkulatoren gir $\tan^{-1}(-1)=-\frac{\pi}{4}$, så $\varphi=-\frac{\pi}{4}$.`, rett: D`Punktet $(-1, 1)$ ligger i *andre* kvadrant. Kalkulatoren svarer alltid med en vinkel i første eller fjerde, så når $a<0$, må du legge til $\pi$: $\varphi=\frac{3\pi}{4}$. Prøv med $x=0$: $\sqrt{2}\sin\left(\frac{3\pi}{4}\right)=1$, som det skal være.` },
      D`### Fire tall fra en tabell
      Når passer en sinusmodell? Først og fremst når det finnes en *grunn* til at noe skal gjenta seg: Jorda går rundt sola, månen rundt jorda, hjertet slår. At en graf går opp og så ned igjen, er ikke nok. Det gjør en parabel også, og den kommer aldri tilbake.

      Deretter finner vi de fire tallene i denne rekkefølgen: $d$ fra midten mellom størst og minst, $A$ fra avstanden mellom dem, $k$ fra perioden, og til slutt tidspunktet $t_0$ der grafen krysser likevektslinja på vei opp. Perioden bør vi helst kjenne fra naturen og ikke fra målingene. Et år er 365 døgn også om vi bare har målt i tre måneder.

      ### En modell av tidevannet, for hånd
      Nå tar vi tallene fra Bodø. Største verdi er 136, minste er $-132$ centimeter. Da er likevektslinja $d=\frac{136-132}{2}=2$ og amplituden $A=\frac{136+132}{2}=134$.

      Perioden er tida fra topp til topp, omtrent fra klokka 1 til litt etter 13. Tidevannet lages mest av månen, og fra ett høyvann til det neste går det i gjennomsnitt 12 timer og 25 minutter. Vi bruker 12,4 timer, og da er $k=\frac{2\pi}{12,4}\approx 0,507$.

      Grafen krysser likevektslinja på vei opp mellom klokka 10, da vannet sto på $-22$, og 11, da det sto på 45. En rett linje mellom punktene gir omtrent 10,4. Modellen er

      $$f(t)=134\sin(0,507(t-10,4))+2$$`,
      { f: bodo([{ f: t => 134 * Math.sin(.507 * (t - 10.4)) + 2, farge: "rod", fra: 0, til: 24.5 }], { linje: [{ x1: 0, y1: 100, x2: 24.5, y2: 100, farge: "graa", stiplet: true }] }), t: D`Modellen og tallene fra Kartverket. Den stiplede linja er 100 centimeter over middelvann.` },
      { eks: D`En båt kommer bare ut av havna når vannet står minst 100 centimeter over middelvann. Hvor lenge varer hver åpning, og hvor fort stiger vannet på det raskeste?`, navn: "Bruk modellen", los: [
        D`$134\sin(u)+2=100$ gir $\sin(u)=\frac{98}{134}\approx 0,7313$, der $u=0,507(t-10,4)$.`,
        D`$u\approx 0,820$ eller $u\approx\pi-0,820\approx 2,321$. Forskjellen er 1,501.`,
        D`Tida er $\frac{1,501}{0,507}\approx 2,96$ timer, altså knapt tre timer.`,
        D`$f'(t)=134\cdot 0,507\cdot\cos(u)$ er størst når cosinus er 1: omtrent 68 centimeter i timen, akkurat i det grafen krysser likevektslinja.`] },
      D`### Hvor god er den?
      Se på figuren igjen. Fra klokka 7 til 13 ligger punktene tett på kurven. Om kvelden bommer modellen med opptil 31 centimeter, for det andre lavvannet er 21 centimeter høyere enn det første. En sinusfunksjon kan ikke ha to ulike bunner.

      Et program med sinusregresjon prøver alle fire tallene på en gang og finner den kurven som passer best med alle målingene.`,
      { f: cas([["RegSin(liste1)", "129,56 sin(0,5122 x + 1,0819) + 2,58"]]), t: "Sinusregresjon på 27 timeverdier, fra klokka 0 og 26 timer framover." },
      D`Største avvik er nå 15 centimeter. Bedre, men perioden er blitt $\frac{2\pi}{0,5122}\approx 12,27$ timer. Forskjellen fra 12,42 ser ubetydelig ut. Den er det i et døgn. Men etter tre uker, 504 timer, er forskjellen i kjernen $(0,5122-0,5059)\cdot 504\approx 3,2$ radianer. Det er en halv svingning, så modellen lover fjære når det er flo. Den er tilpasset ett døgn, og den vet ingenting om resten av måneden.

      Grunnen er at tidevannet er en *sum* av mange svingninger med forskjellige perioder, noen fra månen og noen fra sola. Perioder som er ulike, smelter ikke sammen til én sinuskurve slik som i beviset over. Kartverket regner med mange slike ledd, og det er derfor de kan regne ut vannstanden årevis fram i tid. En modell med ett ledd er en god forklaring og en dårlig tabell.`,
      { eks: D`Den 21. juni 2026 var dagen i Stavanger 18,49 timer lang, og 21. desember 6,19 timer. Den 21. mars var den 12,28. Lag en modell for daglengden $t$ døgn ut i året, og prøv den. (Kilde: timeanddate.com.)`, navn: "Lengden på dagen", los: [
        D`$d=\frac{18,49+6,19}{2}=12,34$ og $A=\frac{18,49-6,19}{2}=6,15$. Perioden er 365 døgn.`,
        D`21. mars er dag 80, og da er daglengden nesten på likevektslinja og på vei opp. $f(t)=6,15\sin\left(\frac{2\pi}{365}(t-80)\right)+12,34$.`,
        D`Prøve 21. februar (dag 52): Modellen gir 9,49 timer. Den virkelige dagen var 9,85 timer, 22 minutter lengre. 21. april (dag 111) er modellen 29 minutter for høy.`,
        D`Modellen sier at dagen vokser fortest med $6,15\cdot\frac{2\pi}{365}\approx 0,106$ timer, altså 6 minutter og 21 sekunder i døgnet. Tabellen sier 5 minutter og 15 sekunder. Den virkelige kurven er slakere på midten enn en sinuskurve.`] },
      D`Legg merke til mønsteret i de to eksemplene. Vi lagde modellen av noen få tall, *prøvde* den på tall vi ikke hadde brukt, og spurte hvorfor den bommet. Det siste er det viktigste. Et avvik som er tilfeldig, må vi leve med. Et avvik som har et mønster, forteller at noe mangler i modellen.

      Når du oppgir en modell, skal gyldighetsområdet følge med. For håndmodellen av tidevannet er det Bodø, omtrent ett døgn, og med en feil på opptil 30 centimeter. For daglengden er det Stavanger, alle år, med en feil på opptil en halv time. Den første er mer nøyaktig i et kort øyeblikk. Den andre varer.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn likevektslinje, amplitude, periode og verdimengde for $f(x)=3\sin\left(\frac{\pi}{6}x\right)+5$.`, svar: D`$y=5$, $A=3$, $T=\frac{2\pi}{\pi/6}=12$ og $V_f=[2, 8]$.` },
      { grad: 2, sp: UTEN + D`Finn et funksjonsuttrykk for grafen.`, f: pigraf({ til: 2, steg: .25, hopp: 2, y: [-2.5, 3.5], stegY: 1, b: 380, h: 220, f: [{ f: x => 2 * Math.sin(2 * x) + 1, farge: "bla" }] }), svar: D`Størst 3 og minst $-1$ gir $d=1$ og $A=2$. Perioden er $\pi$, så $k=2$. Den krysser likevektslinja på vei opp i $x=0$: $f(x)=2\sin(2x)+1$.` },
      { grad: 2, sp: UTEN + D`Skriv $\sin(x)+\sqrt{3}\cos(x)$ på formen $A\sin(x+\varphi)$.`, svar: D`$A=2$, $\tan(\varphi)=\sqrt{3}$ i første kvadrant: $2\sin\left(x+\frac{\pi}{3}\right)$.` },
      { grad: 3, sp: MED + D`Finn største verdi av $f(x)=-3\sin(x)+4\cos(x)$, og for hvilken $x\in[0, 2\pi\rangle$ den kommer.`, svar: D`$A=5$. $(-3, 4)$ ligger i andre kvadrant, så $\varphi=\pi-\tan^{-1}\left(\frac{4}{3}\right)\approx 2,214$. Største verdi er 5, når $x+2,214=\frac{\pi}{2}+2\pi$, altså $x\approx 5,64$.` },
      { grad: 3, sp: MED + D`London Eye er 135 meter høyt, hjulet er 120 meter i diameter, og en runde tar omtrent 30 minutter. Du går på nederst når $t=0$. Lag en modell for høyden $h(t)$, og finn hvor lenge du er mer enn 100 meter over bakken.`, svar: D`$h(t)=75-60\cos\left(\frac{\pi}{15}t\right)$ (eller $60\sin\left(\frac{\pi}{15}(t-7,5)\right)+75$). $h>100$ når $\cos\left(\frac{\pi}{15}t\right)<-\frac{5}{12}$. Det varer i omtrent 10,9 minutter.` },
      { grad: 4, sp: abc(D`Normal middeltemperatur i Tromsø (1991–2020, Meteorologisk institutt) er lavest i februar, $-3,3\,°\text{C}$, og høyest i juli, 12,3 °C. April har 1,2 og mai 5,5. La $t=1$ være januar.`, D`Lag en modell for hånd, slik vi gjorde med tidevannet.`, D`Sinusregresjon på alle tolv månedene gir $7,6\sin(0,524t-2,26)+3,4$. Regn ut hva modellene gir for oktober, da normalen er 3,1. Hvorfor er de så ulike?`), svar: svar(D`$d=4,5$, $A=7,8$, $k=\frac{\pi}{6}$. Midtlinja krysses omtrent når $t=4,8$: $7,8\sin\left(\frac{\pi}{6}(t-4,8)\right)+4,5$.`, D`Håndmodellen gir omtrent 7,7 °C, regresjonen 4,6 °C. Håndmodellen bygger på bare fire måneder og bruker månedene *før* sommeren til å plassere kurven. Avkjølingen om høsten går i en annen takt enn oppvarmingen. Regresjonen fordeler feilen på hele året.`) },
      { grad: 4, sp: D`Kan daglengden i Tromsø beskrives med en funksjon av typen $A\sin(kt+\varphi)+d$? Begrunn, og foreslå hvordan modellen kan rettes.`, svar: D`Nei, ikke hele året. Der er det midnattssol i omtrent to måneder og mørketid i omtrent to, så daglengden er 24 timer lenge, og 0 timer lenge. En sinusfunksjon har ingen flate partier. En funksjon med delt forskrift kan være 24 i midnattssola, 0 i mørketida og en stigende eller synkende kurve imellom.` },
      { grad: 5, sp: abc(D`Månens og solas bidrag til tidevannet har perioder på 12,42 og 12,00 timer.`, D`Vis at $\sin(p)+\sin(q)=2\sin\left(\frac{p+q}{2}\right)\cos\left(\frac{p-q}{2}\right)$.`, D`Forklar hvorfor summen av to like sterke svingninger med disse periodene ser ut som én svingning med en amplitude som langsomt vokser og avtar.`, D`Hvor lenge er det mellom hver gang de er i takt? Slå opp ordet springflo.`), svar: svar(D`Skriv $p=u+v$ og $q=u-v$ med $u=\frac{p+q}{2}$ og $v=\frac{p-q}{2}$. Formlene for sum og differanse gir $\sin(u+v)+\sin(u-v)=2\sin(u)\cos(v)$.`, D`Sinusfaktoren svinger med gjennomsnittlig fart, omtrent to ganger i døgnet. Cosinusfaktoren har differansen i kjernen og endrer seg langsomt.`, D`De er i takt når den ene har gjort én runde mer: $\frac{t}{12}-\frac{t}{12,42}=1$ gir $t\approx 355$ timer, omtrent 14,8 døgn. Springflo kommer annenhver uke, ved nymåne og fullmåne.`) }
    ] },
/* ---------------------------------------------------------------- 7F */
  { navn: "Test deg selv", ferd: [], km: "KM3104 KM3099 KM3120", inn: [
      D`Her møtes identiteter, likninger, derivasjon og integrasjon i én oppgave. Dekk til løsningen, og prøv selv først. Alt skal gå uten hjelpemidler.`,
      { eks: D`$f(x)=\sqrt{3}\sin(x)+\cos(x)$ for $x\in[0, 2\pi]$. Finn nullpunktene, ekstremalpunktene og arealet av området i første kvadrant mellom grafen og aksene.`, navn: "Alt på en gang", los: [
        D`Slå sammen: $f(x)=2\sin\left(x+\frac{\pi}{6}\right)$. Da er nesten alt gjort.`,
        D`Nullpunkter: $x+\frac{\pi}{6}=n\cdot\pi$ gir $x=\frac{5\pi}{6}$ og $x=\frac{11\pi}{6}$.`,
        D`Toppunkt når kjernen er $\frac{\pi}{2}$: $\left(\frac{\pi}{3}, 2\right)$. Bunnpunkt når kjernen er $\frac{3\pi}{2}$: $\left(\frac{4\pi}{3}, -2\right)$. Intervallet er lukket, så endene teller også: $(0, 1)$ er et lokalt bunnpunkt og $(2\pi, 1)$ et lokalt toppunkt.`,
        D`Arealet: $\int_0^{\frac{5\pi}{6}}f(x)\,dx=\left[-\sqrt{3}\cos(x)+\sin(x)\right]_0^{\frac{5\pi}{6}}$`,
        D`Øvre grense gir $\frac{3}{2}+\frac{1}{2}=2$. Nedre gir $-\sqrt{3}$. Arealet er $2+\sqrt{3}\approx 3,73$.`,
        D`Rimelig? Området er omtrent 2,6 bredt og høyst 2 høyt, så arealet må være under 5,2 og godt over halvparten av det.`] },
      { f: pigraf({ til: 2, steg: 1 / 6, hopp: 2, y: [-2.6, 2.6], stegY: 1, b: 460, h: 240, f: [{ f: x => 2 * Math.sin(x + PI / 6), navn: "f", navnX: 2, farge: "bla" }], flate: { f: x => 2 * Math.sin(x + PI / 6), a: 0, b: 5 * PI / 6, farge: "bla", o: .3 }, punkt: [{ x: PI / 3, y: 2, farge: "rod" }, { x: 4 * PI / 3, y: -2, farge: "rod" }, { x: 5 * PI / 6, y: 0, farge: "gronn" }, { x: 11 * PI / 6, y: 0, farge: "gronn" }] }), t: D`Grafen til $f$ med nullpunkter, topp og bunn. Skisser den før du regner, så oppdager du feil fortegn med en gang.` },
      D`### Kan du bevisene?
      Lukk boka og skriv dem på et tomt ark. Går det i stå, åpne, les ett skritt og lukk igjen.

      - $\cos(u-v)$ fra skalarproduktet, og derfra sinus til en sum og dobbel vinkel
      - $\lim_{x\to 0}\frac{\sin(x)}{x}=1$ fra tre arealer
      - $(\sin(x))'=\cos(x)$ fra definisjonen av den deriverte
      - $a\sin(kx)+b\cos(kx)=A\sin(kx+\varphi)$

      De tre siste henger sammen. Sinus til en sum trengs i både det tredje og det fjerde, og grensen trengs i det tredje. Den som ser den rekkefølgen, har mindre å huske.

      ### Hvordan ser du hva som skal gjøres?
      Står det to ulike vinkler i likningen, for eksempel $x$ og $2x$, begynner du med å gjøre om til *én* vinkel. Står det både sinus og cosinus, prøver du å få *én* funksjon. Står det et kvadrat i et integral, bruker du dobbel vinkel til å bli kvitt det. Og står det en sum av sinus og cosinus med samme kjerne, slår du dem sammen.

      Til slutt: Skal du finne største og minste verdi av et uttrykk der alt er slått sammen til $A\sin(kx+\varphi)+d$, trenger du ikke å derivere. Sinus går fra $-1$ til 1, så verdiene går fra $d-A$ til $d+A$. Å derivere gir samme svar med mer arbeid og flere steder å gjøre feil. Derivasjon er redskapet når leddene har *ulike* kjerner, eller når sinus er ganget med noe annet, som i $e^{-x}\sin(x)$.

      ### Fire vanlige feller
      **Grader på kalkulatoren.** Sjekk den før hver oppgave i del 2. $\sin(1)$ skal være 0,84.

      **Manglende løsninger.** Tegn enhetssirkelen, sett av høyden eller lengden, og tell. Regn med $k$ ganger så mange løsninger når kjernen er $kx$.

      **Feil kvadrant.** $\tan^{-1}$ kjenner ikke fortegnet til $a$ og $b$ hver for seg. Tegn punktet $(a, b)$.

      **Fortegn i derivasjon.** Cosinus får minus når den deriveres, sinus når den integreres. Er du usikker, se på grafene: Cosinus synker fra $x=0$, så den deriverte *må* være negativ der. For sinus er det omvendt: Den stiger fra $x=0$, og $\cos(0)=1$ er positiv. To sekunder med en skisse er bedre enn en huskeregel du kan snu feil vei.

      Noen av formlene står i formelarket til eksamen. Hvilke, ser du i eksamensveiledningen fra Utdanningsdirektoratet. Formelen er likevel til liten hjelp hvis du ikke kjenner igjen situasjonen den passer til.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`Løs $2\sin(x)+1=0$ når $x\in[0, 2\pi\rangle$.`, svar: D`$\sin(x)=-\frac{1}{2}$ gir $x=\frac{7\pi}{6}$ eller $x=\frac{11\pi}{6}$.` },
      { grad: 3, sp: UTEN + D`Området mellom $x$-aksen og grafen til $f(x)=\sin(x)$, $x\in[0, \pi]$, roteres 360° om $x$-aksen. Finn volumet.`, svar: D`$\pi\int_0^\pi\sin^2(x)\,dx=\pi\cdot\frac{\pi}{2}=\frac{\pi^2}{2}\approx 4,93$` },
      { grad: 3, sp: MED + D`Likningen $\cos(x)=x$ har én løsning. Bruk ett steg med Newtons metode fra $x_0=\frac{\pi}{4}$.`, svar: D`$f(x)=\cos(x)-x$ og $f'(x)=-\sin(x)-1$. $x_1=\frac{\pi}{4}-\frac{0,7071-0,7854}{-1,7071}\approx 0,7395$. Løsningen er 0,7391.` },
      { grad: 4, sp: UTEN + D`Vis at $\cos\left(\frac{\pi}{8}\right)=\frac{1}{2}\sqrt{2+\sqrt{2}}$. Forklar hvordan du kan fortsette til $\frac{\pi}{16}$.`, svar: D`$\cos^2\left(\frac{\pi}{8}\right)=\frac{1+\cos(\pi/4)}{2}=\frac{2+\sqrt{2}}{4}$, og cosinus er positiv i første kvadrant. Bruk samme formel en gang til: $\cos\left(\frac{\pi}{16}\right)=\frac{1}{2}\sqrt{2+\sqrt{2+\sqrt{2}}}$.` },
      { grad: 4, sp: D`Lag en likning som har nøyaktig tre løsninger i $[0, 2\pi\rangle$, og vis at den har det.`, svar: D`For eksempel $\sin(x)(\sin(x)-1)=0$: $\sin(x)=0$ gir 0 og $\pi$, og $\sin(x)=1$ gir $\frac{\pi}{2}$. En tangentsituasjon (sinus lik 1 eller $-1$) gir én løsning, og det er slik man får et odde antall.` },
      { grad: 5, sp: D`Iben påstår at $f(x)=\sin(x)+\sin(\sqrt{2}x)$ er periodisk, fordi begge leddene er det. Vis at det er feil. Hint: Hvis $f$ har perioden $T$, har $f''$ det også. Regn ut $f''(x)+2f(x)$ og $f''(x)+f(x)$.`, svar: D`$f''(x)=-\sin(x)-2\sin(\sqrt{2}x)$, så $f''+2f=\sin(x)$ og $f''+f=-\sin(\sqrt{2}x)$. Har $f$ perioden $T$, har begge disse det også. Da er $T=2\pi m$ og $\sqrt{2}\,T=2\pi n$ for hele tall $m$ og $n$, og $\sqrt{2}=\frac{n}{m}$. Men $\sqrt{2}$ er irrasjonal, som vi viste i kapittel 2. Altså finnes ingen slik $T$.` }
    ] }
  ],
  sam: [
    D`**Radianer:** $v=\frac{b}{r}$, så $180°=\pi$, $b=vr$ og arealet av en sektor er $\frac{1}{2}vr^2$.`,
    D`**Identiteter:** $\cos^2(x)+\sin^2(x)=1$, $\sin(2x)=2\sin(x)\cos(x)$ og $\cos(2x)=\cos^2(x)-\sin^2(x)$.`,
    D`**Likninger:** Finn alle løsningene for *kjernen* først, legg til hele perioder, og del til slutt. Faktoriser i stedet for å dele.`,
    D`**Derivasjon:** $(\sin(x))'=\cos(x)$ og $(\cos(x))'=-\sin(x)$, fordi $\frac{\sin(x)}{x}\to 1$ når $x\to 0$ i radianer.`,
    D`**Svingninger:** $A\sin(kx+\varphi)+d$ har amplitude $A$, periode $\frac{2\pi}{k}$ og likevektslinje $y=d$. Summen $a\sin(kx)+b\cos(kx)$ er én slik med $A=\sqrt{a^2+b^2}$.`,
    "En modell skal prøves på tall den ikke er laget av. Avvik med mønster forteller hva som mangler."],
  samf: F.svg(640, 230, (() => { const cx = 116, cy = 112, R = 84, v = .9, X0 = 240, L = 380, X = x => X0 + x / (2 * PI) * L, Y = y => cy - R * y; let q = ""; for (let i = 0; i <= 80; i++) { const x = 2 * PI * i / 80; q += (i ? " L" : "M") + n1(X(x)) + " " + n1(Y(Math.sin(x))); } const px = cx + R * Math.cos(v), py = cy - R * Math.sin(v); return F.linje(cx - R - 14, cy, cx + R + 18, cy, { b: 2, pil: true }) + F.linje(cx, cy + R + 14, cx, cy - R - 18, { b: 2, pil: true }) + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${FARGE.ink}" stroke-width="2.6"/><path d="M${cx + R} ${cy}A${R} ${R} 0 0 0 ${n1(px)} ${n1(py)}" fill="none" stroke="${FARGE.oransje}" stroke-width="6"/>` + F.linje(cx, cy, px, py, { b: 3, f: "bla" }) + F.linje(px, py, px, cy, { b: 4, f: "rod" }) + F.linje(cx, cy, px, cy, { b: 4, f: "gronn" }) + F.linje(px, py, X(v), Y(Math.sin(v)), { b: 1.6, f: "graa", stiplet: true }) + F.linje(X0, cy, X0 + L + 12, cy, { b: 2, pil: true }) + F.linje(X0, cy + R + 14, X0, cy - R - 18, { b: 2, pil: true }) + `<path d="${q}" fill="none" stroke="${FARGE.bla}" stroke-width="3.4"/>` + F.linje(X(0), cy, X(v), cy, { b: 6, f: "oransje" }) + F.linje(X(v), cy, X(v), Y(Math.sin(v)), { b: 4, f: "rod" }) + tx(cx + R + 16, cy - 40, "x", { s: 18, f: "oransje" }) + tx(px + 6, cy + 22, "cos x", { s: 16, f: "gronn", a: "end" }) + tx(X(v / 2) + 2, cy + 22, "x", { s: 18, f: "oransje" }) + tx(X(v) + 12, cy - 22, "sin x", { s: 17, f: "rod", a: "start" }) + tx(X(PI), cy + 22, "π", { s: 17 }) + tx(X(2 * PI) - 2, cy + 22, "2π", { s: 17 }); })(), { alt: "Enhetssirkelen brettet ut til en sinuskurve", maks: 640 })
}
]];
}
