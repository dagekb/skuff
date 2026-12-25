/* Lærebok: Matematikk R1, kapittel 6 (funksjonsdrøfting). Se matte-r1.js for hodet og figurhjelperne. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
// fire former: tegnet på f′ og f″
const former = () => { const s = [["f′ > 0, f″ > 0", "stiger stadig brattere", "M14 86C60 82 96 62 116 14", "gronn"], ["f′ > 0, f″ < 0", "stiger, men flater ut", "M14 90C34 40 70 18 116 14", "bla"], ["f′ < 0, f″ > 0", "synker, men flater ut", "M14 14C34 62 70 84 116 88", "oransje"], ["f′ < 0, f″ < 0", "synker stadig brattere", "M14 14C60 18 96 40 116 90", "rod"]];
  return `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:.7em 1.6em;width:100%;max-width:440px;margin-inline:auto">` + s.map(([a, b, d, f]) => `<div style="text-align:center">${F.svg(130, 100, `<rect x="4" y="4" width="122" height="92" rx="8" fill="${FARGE[f]}" fill-opacity=".1"/><path d="${d}" fill="none" stroke="${FARGE[f]}" stroke-width="4.5" stroke-linecap="round"/>`, { alt: b, maks: 150 })}<div style="font-weight:700">${a}</div><div style="font-size:.9em">${b}</div></div>`).join("") + "</div>"; };
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 6 */
{ navn: "Funksjonsdrøfting", laer: [
    "Finne topper, bunner og terrassepunkter, og avgjøre hvor en funksjon er størst og minst",
    "Bruke den andrederiverte til å finne krumning og vendepunkter",
    "Se sammenhengen mellom grafene til f, f′ og f″",
    "Finne tangenter og normaler, og bruke tangenten som tilnærming",
    "Løse praktiske oppgaver der noe skal bli størst eller minst mulig"],
  inn: [
    D`I 1924 snudde Nigardsbreen. Etter flere tiår med tilbakegang begynte fronten å krype framover igjen, og folk i Jostedalen kan ha trodd at det verste var over. I seks år sto fronten stort sett stille eller gikk litt fram. Så snudde det igjen, og de neste førti årene forsvant omtrent to kilometer av istunga.

    De som bodde der, kunne bare se hva som skjedde, år for år. Har vi en funksjon, kan vi si nøyaktig hvor den snur, hvor den endrer seg raskest og hvor den er på sitt største. Å *drøfte* en funksjon betyr å finne alt som er verdt å vite om den. I 1T gjorde du det med graftegner. Nå gjør du det for hånd, og du kan bevise at du har rett.`],
  del: [
/* ---------------------------------------------------------------- 6A */
  { navn: "Topper og bunner", ferd: ["m12-monotoni"], antall: [1, 1, 1, 2, 1], inn: [
      { f: serie({ x: [1914, 1938], y: [200, 450], steg: 4, stegY: 50, fra: 1916, til: 1936, strl: 4.5 }, M => tx(M.X(1924), M.Y(337) - 13, "1924", { s: 15.5, f: "rod" }) + tx(M.X(1930), M.Y(289) + 24, "1930", { s: 15.5, f: "rod" })), t: D`Tilbaketrekningen av Nigardsbreen siden 1900. 1924 er et lokalt toppunkt og 1930 et lokalt bunnpunkt. Kilde: NVE.` },
      D`337 meter var den største tilbaketrekningen *i nærheten av* 1924. Det var ikke den største noensinne. Derfor skiller vi mellom **lokale** og **globale** ekstremalpunkter. Et lokalt toppunkt ligger høyere enn naboene sine. Et globalt toppunkt ligger høyere enn alt annet på hele grafen. Ordet ekstremalpunkt er en samlebetegnelse for topper og bunner.

      Når en graf snur fra å stige til å synke, og ikke har noen knekk, må tangenten være vannrett akkurat der. Fortegnet til den deriverte forteller altså det meste. Vi trenger ikke å vite *hvor stor* den deriverte er for å finne formen på grafen, bare om den er over eller under null:`,
      { regel: D`- Er $f'(x)>0$ i et intervall, **stiger** $f$ der (er *voksende*).
        - Er $f'(x)<0$ i et intervall, **synker** $f$ der (er *avtakende*).
        - Er $f$ kontinuerlig i $x=a$, og skifter $f'$ fra $+$ til $-$ der, har $f$ et lokalt **toppunkt**. Skifter $f'$ fra $-$ til $+$, er det et lokalt **bunnpunkt**.
        - Er $f'(a)=0$ *uten* at fortegnet skifter, er det et **terrassepunkt**.`, navn: "Monotoni og ekstremalpunkter" },
      D`Den første linja virker selvsagt, men beviset krever en setning som ikke er med i R1 (middelverdisetningen). Vi godtar den. Å finne ut hvor en funksjon stiger og synker kalles å undersøke **monotonien**. Vi samler resultatet på en fortegnslinje, der hel strek er positivt og stiplet er negativt.`,
      { eks: D`Drøft monotonien til $f(x)=x^3-3x^2-9x+5$, og finn ekstremalpunktene.`, navn: "Med fortegnslinje", los: [
        D`Deriver og faktoriser: $f'(x)=3x^2-6x-9=3(x+1)(x-3)$.`,
        { t: D`Fortegnslinja har nullpunkter i $-1$ og 3:`, f: fortegn([-1, 3], [["x + 1", [-1, 1, 1], ["0"]], ["x − 3", [-1, -1, 1], ["", "0"]], ["f′(x)", [1, -1, 1], ["0", "0"]]]) },
        D`$f$ stiger for $x<-1$, synker for $-1<x<3$ og stiger for $x>3$.`,
        D`$y$-verdiene finner vi i $f$: $f(-1)=-1-3+9+5=10$ og $f(3)=27-27-27+5=-22$.`,
        D`Toppunkt $(-1, 10)$ og bunnpunkt $(3, -22)$. Begge er bare lokale, for $f(x)\to\infty$ når $x\to\infty$, og $f(x)\to-\infty$ når $x\to-\infty$.`] },
      { feil: D`$f'(x)=0$ gir $x=a$, så grafen har et topp- eller bunnpunkt der.`, rett: D`Ikke nødvendigvis. $f(x)=x^3$ har $f'(0)=0$, men $f'(x)=3x^2$ er positiv på begge sider. Grafen flater ut et øyeblikk og stiger videre. $f'(a)=0$ gir deg *kandidater*. Fortegnsskiftet avgjør.` },
      { rad: [
        { f: graf({ x: [-2, 2], y: [-3, 3], b: 230, h: 240, f: [{ f: x => x ** 3, farge: "bla" }], punkt: [{ x: 0, y: 0, farge: "rod" }] }), t: D`$x^3$: terrassepunkt, ingen topp eller bunn` },
        { f: graf({ x: [-2, 2], y: [-1, 5], b: 230, h: 240, f: [{ f: x => 1 + 1.6 * Math.abs(x), farge: "oransje" }], punkt: [{ x: 0, y: 1, farge: "rod" }] }), t: "Bunnpunkt i en knekk, der den deriverte ikke finnes" }] },
      D`Den høyre figuren viser den motsatte fella: Et bunnpunkt kan ligge der den deriverte ikke finnes. Skal du være sikker på å få med alt, må du se på tre slags steder: der $f'(x)=0$, der $f'(x)$ ikke finnes, og endepunktene.

      ### Størst og minst på et lukket intervall
      Er funksjonen kontinuerlig på et intervall $[a, b]$, har den alltid en største og en minste verdi der. (Også det godtar vi uten bevis.) De ligger på ett av de tre slags stedene over. Da trenger du ingen fortegnslinje. Regn ut $f$ på alle stedene, og sammenlign.`,
      { eks: D`Finn største og minste verdi av $f(x)=x^3-3x^2-9x+5$ når $x\in[-2, 6]$.`, navn: "Husk endepunktene", los: [
        D`Fra forrige eksempel: $f'(x)=0$ for $x=-1$ og $x=3$. Begge ligger i intervallet.`,
        D`$f(-1)=10$ og $f(3)=-22$.`,
        D`Endepunktene: $f(-2)=-8-12+18+5=3$ og $f(6)=216-108-54+5=59$.`,
        D`Største verdi er 59, i endepunktet $x=6$. Minste verdi er $-22$, for $x=3$. Toppunktet i $x=-1$ er langt fra størst.`] },
      { tenk: D`Var 1924 det globale toppunktet for tilbaketrekningen i perioden 1900–1930? Og i perioden 1900–1988?`, svar: D`I 1900–1930 ja: Ingen målinger viste mer enn 337 m. I 1900–1988 nei, for da er den største verdien 2651 m, i 1988. Hva som er globalt, avhenger av hvilket intervall vi ser på.` }
    ], oppg: [
      { grad: 2, sp: D`Finn ekstremalpunktene til $f(x)=x^3-12x+4$.`, svar: D`$f'(x)=3(x-2)(x+2)$. Toppunkt $(-2, 20)$ og bunnpunkt $(2, -12)$.` },
      { grad: 3, sp: D`Drøft monotonien til $f(x)=x^2e^{-x}$, og finn ekstremalpunktene.`, svar: D`$f'(x)=x(2-x)e^{-x}$. Synker for $x<0$, stiger for $0<x<2$, synker for $x>2$. Bunnpunkt $(0, 0)$, toppunkt $(2, 4e^{-2})$, omtrent $(2;\ 0,54)$.` },
      { grad: 4, sp: D`Lag en funksjon som har $f'(2)=0$, men som verken har topp- eller bunnpunkt for $x=2$. Lag også en som har et bunnpunkt for $x=2$ uten at $f'(2)=0$.`, svar: D`For eksempel $f(x)=(x-2)^3$ og $g(x)=|x-2|$.` },
      { grad: 5, sp: D`For hvilke verdier av $a$ har $f(x)=x^3+ax^2+3x$ to ekstremalpunkter, og for hvilke har den ingen? Hva skjer på grensen mellom de to?`, svar: D`$f'(x)=3x^2+2ax+3$ har diskriminant $4a^2-36$. To ekstremalpunkter når $|a|>3$, ingen når $|a|\leq 3$. For $a=\pm 3$ er $f'(x)=3(x\pm 1)^2$, som gir et terrassepunkt.` }
    ] },
/* ---------------------------------------------------------------- 6B */
  { navn: "Krumning", ferd: ["m12-krumning"], antall: [0, 2, 2, 1, 2], inn: [
      D`To byer vokser. Den ene fikk 100 nye innbyggere for to år siden, 200 i fjor og 300 i år. Den andre fikk 300, så 200 og så 100. Begge folketallene *stiger*, og den deriverte er positiv i begge. Likevel er framtida deres helt ulik. Forskjellen ligger i hvordan *veksten* endrer seg, og det er nettopp det den andrederiverte måler.`,
      { regel: D`- Er $f''(x)>0$ i et intervall, øker stigningstallet, og grafen krummer **oppover** (hul side opp, som en skål).
        - Er $f''(x)<0$, minker stigningstallet, og grafen krummer **nedover** (hul side ned, som en hatt).
        - Skifter $f''$ fortegn i $x=a$, har grafen et **vendepunkt** der. Tangenten i vendepunktet kalles **vendetangenten**.`, navn: "Krumning og vendepunkt" },
      D`Begrunnelsen er bare forrige regel brukt én gang til. $f''$ er den deriverte av $f'$. Er den positiv, vokser $f'$, altså blir stigningstallet større og større når vi går mot høyre. Tangenten dreier mot klokka når vi følger grafen mot høyre. Kjører du bil langs grafen, holder du rattet til venstre når den krummer oppover, og til høyre når den krummer nedover. I vendepunktet står rattet rett et øyeblikk, før du begynner å svinge den andre veien.

      Her er en tredjegradsfunksjon og de to deriverte under hverandre. Følg de røde linjene nedover.`,
      { f: under({ x: [-.5, 4.5], b: 400, merk: [1, 2, 3], fs: [{ f: x => x ** 3 - 6 * x * x + 9 * x + 1, navn: "f(x) = x³ − 6x² + 9x + 1", y: [-2, 7], h: 165, nx: 1.35, ny: 6.4, punkt: [{ x: 1 }, { x: 2 }, { x: 3 }] }, { f: x => 3 * x * x - 12 * x + 9, navn: "f′(x)", y: [-4, 6], stegY: 2, h: 130, nx: 1.6, ny: 4, punkt: [{ x: 1 }, { x: 2 }, { x: 3 }] }, { f: x => 6 * x - 12, navn: "f″(x)", y: [-9, 9], stegY: 3, h: 120, nx: .3, ny: 4, punkt: [{ x: 2 }] }] }), t: D`Der $f$ snur, er $f'$ null. Der $f$ vender, har $f'$ sitt bunnpunkt og $f''$ er null.` },
      { eks: D`Finn vendepunktet og vendetangenten til $f(x)=x^3-6x^2+9x+1$.`, navn: "Midt mellom topp og bunn", los: [
        D`$f'(x)=3x^2-12x+9$ og $f''(x)=6x-12=6(x-2)$.`,
        D`$f''$ er negativ for $x<2$ og positiv for $x>2$. Fortegnet skifter, så det er et vendepunkt i $x=2$.`,
        D`$f(2)=8-24+18+1=3$. Vendepunktet er $(2, 3)$.`,
        D`Stigningstallet der er $f'(2)=12-24+9=-3$. Vendetangenten er $y=3-3(x-2)=-3x+9$.`,
        D`Legg merke til at toppunktet $(1, 5)$ og bunnpunktet $(3, 1)$ ligger symmetrisk om vendepunktet. Slik er det for alle tredjegradsfunksjoner med topp- og bunnpunkt.`] },
      D`### Raskest akkurat der
      I vendepunktet er $f'$ enten størst eller minst i nærheten. Det gjør vendepunktet viktig i praksis: Det er der noe endrer seg *raskest*. Når en epidemi er på sitt verste, målt i nye smittede per dag, er det et vendepunkt på kurven over det *samlede* antallet smittede. Når sola varmer opp en hytte raskest, har temperaturkurven et vendepunkt. Og når avisene skriver at «smitten har nådd toppen», mener de sjelden at antallet som har vært syke, slutter å vokse. De mener at $f''$ har skiftet fortegn.

      ### Den andrederiverte som snarvei
      Er $f'(a)=0$, kan $f''(a)$ avgjøre om det er en topp eller bunn, uten fortegnslinje. Er $f''(a)<0$, krummer grafen nedover, og da må det vannrette punktet være en topp. Er $f''(a)>0$, er det en bunn. Er $f''(a)=0$, sier testen *ingenting*.`,
      { feil: D`$f(x)=x^4$ har $f''(x)=12x^2$, og $f''(0)=0$. Altså er det et vendepunkt i origo.`, rett: D`$12x^2$ er positiv på begge sider av 0, så fortegnet skifter ikke. Grafen krummer oppover hele veien, og origo er et bunnpunkt. Det er samme felle som med $f'$: Å løse $f''(x)=0$ gir kandidater. Du må sjekke fortegnsskiftet.` },
      { eks: D`Finn vendepunktene til $f(x)=e^{-x^2}$.`, navn: "Klokkekurven", los: [
        D`Kjerneregelen: $f'(x)=-2x\cdot e^{-x^2}$.`,
        D`Produktregelen: $f''(x)=-2e^{-x^2}+(-2x)(-2x)e^{-x^2}=(4x^2-2)e^{-x^2}$.`,
        D`$f''(x)=0$ gir $x^2=\frac{1}{2}$, så $x=\pm\frac{1}{\sqrt{2}}\approx\pm 0,71$. $4x^2-2$ skifter fortegn begge steder.`,
        D`$f\left(\pm\frac{1}{\sqrt{2}}\right)=e^{-\frac{1}{2}}\approx 0,61$. Kurven med formen til en klokke går fra å krumme oppover til å krumme nedover og tilbake igjen.`] },
      { f: graf({ x: [-3, 3], y: [0, 1.5], stegY: .5, h: 210, f: [{ f: x => Math.exp(-x * x), farge: "bla" }], punkt: [{ x: -Math.SQRT1_2, y: Math.exp(-.5), farge: "rod" }, { x: Math.SQRT1_2, y: Math.exp(-.5), farge: "rod" }] }, M => tx(M.X(.85), M.Y(.68), "vendepunkt", { s: 15, f: "rod", a: "start" })), t: D`$f(x)=e^{-x^2}$. Kurver med denne formen beskriver hvordan høyder, målefeil og mye annet fordeler seg.` }
    ], oppg: [
      { grad: 1, sp: D`$f(x)=x^3-3x$. Finn $f''(x)$. Hvor krummer grafen oppover, og hvor krummer den nedover?`, svar: D`$f''(x)=6x$. Oppover for $x>0$, nedover for $x<0$. Vendepunkt i origo.` },
      { grad: 2, sp: D`Avgjør med $f''$ om $f(x)=x+\frac{4}{x}$ har topp- eller bunnpunkt for $x=2$ og $x=-2$.`, svar: D`$f'(x)=1-\frac{4}{x^2}$ er null begge steder. $f''(x)=\frac{8}{x^3}$. $f''(2)=1>0$: bunnpunkt $(2, 4)$. $f''(-2)=-1<0$: toppunkt $(-2, -4)$.` },
      { grad: 4, sp: D`En avis skriver: «Arbeidsledigheten øker fortsatt, men stadig saktere.» En politiker sier: «Vi har snudd utviklingen.» Oversett begge påstandene til fortegn for $L'(t)$ og $L''(t)$, og vurder politikeren.`, svar: D`Avisen: $L'>0$ og $L''<0$. «Snudd utviklingen» burde bety $L'<0$, altså at ledigheten synker. Politikeren har bare rett om *veksten* i ledigheten. Fortsetter det slik, kan $L$ snu senere.` },
      { grad: 5, sp: D`Vis at en tredjegradsfunksjon $f(x)=ax^3+bx^2+cx+d$ alltid har nøyaktig ett vendepunkt. Vis også at når den har to ekstremalpunkter, ligger vendepunktets $x$-verdi midt mellom dem.`, svar: D`$f''(x)=6ax+2b$ er lineær med $a\neq 0$ og skifter fortegn én gang, for $x=-\frac{b}{3a}$. $f'(x)=3ax^2+2bx+c$ har røttene $\frac{-2b\pm\sqrt{4b^2-12ac}}{6a}$. Gjennomsnittet av dem er $\frac{-2b}{6a}=-\frac{b}{3a}$.` }
    ] },
/* ---------------------------------------------------------------- 6C */
  { navn: "Tre grafer, én historie", ferd: ["m12-graf-derivert"], antall: [1, 1, 1, 1, 2], inn: [
      D`Tenk deg at du bare ser speedometeret i en bil, ikke veien. Kan du finne ut hvor bilen har kjørt? Et stykke på vei, ja. Du kan se når den sto stille, når den kjørte fortest, og hvor *langt* den har kommet siden start. Men du kan ikke vite hvor den startet. Slik er det også med $f'$ og $f$. Grafen til $f'$ forteller hele historien om formen til $f$, bortsett fra høyden den ligger i.`,
      { tab: [["Grafen til $f'$ …", "… betyr for $f$"], ["ligger over $x$-aksen", "stiger"], ["ligger under $x$-aksen", "synker"], ["krysser aksen ovenfra og ned", "toppunkt"], ["krysser aksen nedenfra og opp", "bunnpunkt"], ["berører aksen uten å krysse", "terrassepunkt"], ["har en topp eller en bunn", "vendepunkt"]], t: D`Oversettelse fra $f'$ til $f$` },
      D`Den samme tabellen virker ett hakk ned: Bytt ut $f'$ med $f''$ og $f$ med $f'$. Er $f$ et polynom, går graden ned med én for hver gang vi deriverer. En tredjegradsfunksjon får en parabel som derivert, og parabelen får en rett linje.`,
      { f: graf({ x: [-2, 5], y: [-3, 5], h: 250, ynavn: "f′", f: [{ f: x => -(x + 1) * (x - 3), farge: "oransje" }], punkt: [{ x: -1, y: 0, farge: "rod" }, { x: 3, y: 0, farge: "rod" }, { x: 1, y: 4, farge: "gronn" }] }), t: D`Grafen til den deriverte, $f'$` },
      { eks: D`Figuren over viser grafen til den *deriverte*, $f'$. Hvor stiger $f$? Hvor har $f$ topp-, bunn- og vendepunkt? Tegn en mulig graf til $f$ når $f(0)=1$.`, navn: "Fra f′ til f", los: [
        D`$f'$ er over aksen mellom $-1$ og 3. Der stiger $f$. Ellers synker den.`,
        D`I $x=-1$ krysser $f'$ nedenfra og opp: bunnpunkt på $f$. I $x=3$ krysser den ovenfra og ned: toppunkt på $f$.`,
        D`$f'$ har sitt toppunkt for $x=1$. Der er $f$ brattest, og der har $f$ et vendepunkt. Stigningstallet er 4.`,
        { t: D`Start i $(0, 1)$, der stigningstallet er $f'(0)=3$. Synk mot venstre til $x=-1$ og stig derfra igjen. Mot høyre stiger grafen brattest i $x=1$ og flater ut til toppen i $x=3$:`, f: graf({ x: [-3, 6], y: [-3, 11], stegY: 1, h: 270, f: [{ f: x => -(x ** 3) / 3 + x * x + 3 * x + 1, navn: "f", navnX: 4.3, ved: 1, farge: "bla" }], punkt: [{ x: -1, y: -2 / 3, farge: "rod" }, { x: 3, y: 10, farge: "rod" }, { x: 1, y: 14 / 3, farge: "gronn" }, { x: 0, y: 1, farge: "ink" }] }) }] },
      { feil: D`Grafen til $f'$ har et toppunkt i $(1, 4)$, så $f$ har toppunkt i $(1, 4)$.`, rett: D`Les alltid navnet på grafen først. Toppen på $f'$ betyr at *stigningstallet* er størst, og det er et vendepunkt på $f$. Tallet 4 er et stigningstall, ikke en høyde. Topper og bunner på $f$ finner du der $f'$ er null og skifter fortegn.` },
      D`### Hvor høyt ligger grafen?
      $x^2$, $x^2+2$ og $x^2-7$ har alle den deriverte $2x$. Å flytte en graf opp eller ned endrer ikke hvor bratt den er. Derfor passer uendelig mange funksjoner til den samme $f'$, og alle er like bortsett fra høyden. Vet vi én verdi, for eksempel $f(0)=1$, er resten bestemt. I R2 lærer du å gå fra $f'$ til $f$ med regning, og der dukker denne ukjente konstanten opp i hver eneste oppgave.

      Tenk også på dette når du leser nyheter. En graf over *endringen* i boligprisene kan synke mens prisene stiger. En graf over antall nye elbiler per år kan falle mens antallet elbiler på veien øker. Spør alltid: Viser denne grafen størrelsen eller vekstfarten? Tittelen svarer ikke alltid tydelig, men enheten på $y$-aksen gjør det. «Prosent per år» og «biler per måned» er deriverte. «Kroner» og «antall biler» er det ikke.

      ### Når bare noen tall er kjent
      Oppgaver kan også gi deg fortegnslinjer eller en tabell i stedet for en graf. Da samler du opplysningene punkt for punkt: Hvor er grafen, hvor bratt er den, og hvilken vei krummer den? $f(2)=5$, $f'(2)=0$ og $f''(2)=-3$ betyr at grafen går gjennom $(2, 5)$, har vannrett tangent der og krummer nedover. Altså er $(2, 5)$ et toppunkt. Tre tall, én setning.`
    ], oppg: [
      { grad: 2, sp: D`$f'(x)=(x-1)(x-5)$. Finn uten å regne ut $f(x)$: hvor $f$ synker, hvor den har topp- og bunnpunkt, og hvor den har vendepunkt.`, svar: D`Synker for $1<x<5$. Toppunkt for $x=1$, bunnpunkt for $x=5$. Vendepunkt der $f'$ er minst, for $x=3$ (midt mellom nullpunktene).` },
      { grad: 3, sp: D`Beskriv punktet på grafen med ord: a) $f(1)=4$, $f'(1)=0$, $f''(1)=2$ b) $f(3)=0$, $f'(3)=-5$, $f''(3)=0$, og $f''$ skifter fortegn der`, svar: svar(D`$(1, 4)$ er et bunnpunkt.`, D`$(3, 0)$ er et nullpunkt og et vendepunkt. Grafen synker der med stigningstall $-5$.`) },
      { grad: 4, sp: D`En syklists fart $v(t)$ er positiv de første 10 minuttene, null i 2 minutter og så negativ i 5 minutter. Skisser en mulig graf til posisjonen $s(t)$. Hva betyr negativ fart? Hvordan ser du på grafen til $s$ om syklisten kommer tilbake til start?`, svar: D`$s$ stiger i 10 minutter, er vannrett i 2 og synker i 5. Negativ fart betyr at syklisten kjører tilbake. Syklisten er ved start når $s(t)=s(0)$, altså når grafen er nede på samme høyde som den begynte.` },
      { grad: 5, sp: D`Funksjonen $f$ er deriverbar overalt, $f'(x)>0$ og $f''(x)<0$ for alle $x>0$. Kan $f$ likevel vokse over alle grenser når $x\to\infty$? Må den gjøre det? Gi eksempler.`, svar: D`Den kan: $\ln(x)$ har $f'=\frac{1}{x}>0$ og $f''=-\frac{1}{x^2}<0$ og vokser uten grense. Den må ikke: $1-e^{-x}$ har $f'=e^{-x}>0$ og $f''=-e^{-x}<0$, men går mot 1.` }
    ] },
/* ---------------------------------------------------------------- 6D */
  { navn: "Tangent og normal", ferd: ["m12-tangent"], antall: [1, 1, 2, 1, 1], inn: [
      D`Sett deg i en karusell og slipp en ball. Den fortsetter ikke i sirkelen. Den flyr rett fram, langs tangenten i det punktet der du slapp. Tangenten er retningen bevegelsen har *akkurat nå*, og den er den beste rette linja vi kan bruke i stedet for en kurve, så lenge vi holder oss i nærheten.

      For å skrive opp likningen trenger vi et punkt og et stigningstall. Punktet er $(a, f(a))$, og stigningstallet er $f'(a)$. Ettpunktsformelen fra 1T gjør resten.`,
      { regel: D`**Tangenten** til grafen til $f$ i $x=a$:

        $$y=f(a)+f'(a)\cdot(x-a)$$

        **Normalen** går gjennom samme punkt og står vinkelrett på tangenten. Stigningstallet er $-\frac{1}{f'(a)}$ når $f'(a)\neq 0$.`, navn: "Tangent og normal" },
      D`Hvorfor $-\frac{1}{k}$? Går du 1 bort og $k$ opp langs en linje og dreier alt 90°, går du i stedet $k$ mot venstre og 1 opp. Det nye stigningstallet er $\frac{1}{-k}$. Produktet av de to stigningstallene blir alltid $-1$. I kapittel 11 får du et kortere bevis med vektorer.

      Ett tilfelle må behandles for seg. Er $f'(a)=0$, er tangenten vannrett, og normalen står loddrett. Da finnes det ikke noe stigningstall å regne ut, og vi skriver normalen som $x=a$. Tangenten blir $y=f(a)$.`,
      { eks: D`Finn tangenten og normalen til $f(x)=x^2-3x$ i punktet med $x=4$.`, navn: "Tre tall først", los: [
        D`$a=4$, $f(4)=16-12=4$, $f'(x)=2x-3$ og $f'(4)=5$.`,
        D`Tangent: $y=4+5(x-4)=5x-16$.`,
        D`Normal: Stigningstallet er $-\frac{1}{5}$, så $y=4-\frac{1}{5}(x-4)=-\frac{1}{5}x+\frac{24}{5}$.`,
        D`Kontroll: Begge linjene går gjennom $(4, 4)$. $5\cdot 4-16=4$ og $-\frac{4}{5}+\frac{24}{5}=4$.`] },
      { feil: D`$f(x)=x^2-3x$ har $f'(x)=2x-3$. Tangenten i $x=4$ er $y=4+(2x-3)(x-4)$.`, rett: D`Det blir en andregradsfunksjon, og en tangent er en rett linje. Stigningstallet må være et *tall*. Sett $x=4$ inn i $f'(x)$ først: $f'(4)=5$.` },
      D`Noen ganger er det tangeringspunktet som er ukjent. Oppgaven kan si at tangenten skal ha et bestemt stigningstall, at den skal være parallell med en linje, eller at den skal gå gjennom et punkt som *ikke* ligger på grafen. Da setter du navn på det du ikke vet, og lar oppgaven gi deg en likning. Kontroller svaret i GeoGebra ved å tegne grafen og linjene du har funnet. Kommandoen Tangent(P, f) hjelper deg ikke her, for den gir bare tangenten til grafen der $x$ er den samme som i $P$.`,
      { eks: D`Fra punktet $P(1, -3)$ kan vi tegne to tangenter til parabelen $y=x^2$. Finn dem.`, navn: "Punktet ligger ikke på grafen", los: [
        D`Vi vet ikke hvor tangentene berører grafen, så vi kaller $x$-verdien der for $a$.`,
        D`Tangenten i $(a, a^2)$ er $y=a^2+2a(x-a)=2ax-a^2$.`,
        D`Den skal gå gjennom $P$: $-3=2a\cdot 1-a^2$, altså $a^2-2a-3=0$. $a=3$ eller $a=-1$.`,
        D`Tangentene er $y=6x-9$ og $y=-2x-1$. Begge gir $-3$ når $x=1$.`] },
      { f: graf({ x: [-3, 5], y: [-4, 11], stegY: 1, h: 300, f: [{ f: x => x * x, navn: "y = x²", navnX: -1.9, ved: 1, farge: "bla" }, { f: x => 6 * x - 9, farge: "rod" }, { f: x => -2 * x - 1, farge: "gronn" }], punkt: [{ x: 1, y: -3, farge: "ink" }, { x: 3, y: 9, farge: "rod" }, { x: -1, y: 1, farge: "gronn" }] }, M => tx(M.X(1) + 12, M.Y(-3) + 5, "P", { s: 17, a: "start" })), t: D`De to tangentene fra $P(1, -3)$` },
      D`### Tangenten som regnemaskin
      Tett inntil punktet er kurven og tangenten nesten like. Derfor er

      $$f(x)\approx f(a)+f'(a)(x-a)\qquad\text{når }x\text{ er nær }a$$

      Skal du finne $\sqrt{4,1}$ i hodet, bruker du $f(x)=\sqrt{x}$ og $a=4$: $f(4)=2$ og $f'(4)=\frac{1}{4}$. Da er $\sqrt{4,1}\approx 2+\frac{1}{4}\cdot 0,1=2,025$. Det riktige svaret er $2,02485$. Feilen er i den fjerde desimalen.

      Teknikken kalles **lineær tilnærming**, og den ligger bak overraskende mye. Fysikere bruker den når de sier at en pendel svinger jevnt. Økonomer bruker den når de sier at 1 % høyere rente gir så og så mye mindre forbruk. Og den forklarer huskeregelen om fordoblingstid fra kapittel 4: Tangenten til $\ln(1+h)$ i $h=0$ er linja $h$, så $\ln(1,05)\approx 0,05$. Men tilnærmingen er bare god i nærheten. Prøv å finne $\sqrt{9}$ med tangenten i $a=4$, så får du 3,25 i stedet for 3. Jo mer grafen krummer, desto fortere går det galt, og det er den andrederiverte som avgjør hvor mye.`
    ], oppg: [
      { grad: 1, sp: D`Finn likningen for tangenten til $f(x)=x^3$ i $x=1$.`, svar: D`$f(1)=1$ og $f'(1)=3$. $y=3x-2$.` },
      { grad: 2, sp: D`Finn tangenten til $f(x)=\ln(x)$ i $x=e$. Hva er spesielt med den?`, svar: D`$f(e)=1$ og $f'(e)=\frac{1}{e}$. $y=1+\frac{1}{e}(x-e)=\frac{x}{e}$. Den går gjennom origo.` },
      { grad: 4, sp: D`Bruk lineær tilnærming til å anslå $e^{0,03}$ og $\frac{1}{1,02}$ uten hjelpemidler. Er anslagene for store eller for små? Begrunn med krumningen.`, svar: D`$e^{0,03}\approx 1+0,03=1,03$. $\frac{1}{1+h}\approx 1-h$ gir $0,98$. Begge grafene krummer oppover, så tangenten ligger under grafen, og begge anslagene er litt for små. (Eksakt: 1,0305 og 0,9804.)` },
      { grad: 5, sp: D`Vis at tangenten til $f(x)=x^2$ i $x=a$ (med $a\neq 0$) skjærer $x$-aksen i $\frac{a}{2}$. Hvor skjærer tangenten til $x^n$ aksen? Forklar hvordan du kan bruke dette til å tegne en tangent med linjal.`, svar: D`$y=a^2+2a(x-a)=0$ gir $x=a-\frac{a}{2}=\frac{a}{2}$. For $x^n$: $a^n+na^{n-1}(x-a)=0$ gir $x=a-\frac{a}{n}$. Legg linjalen gjennom punktet på grafen og punktet på $x$-aksen. Du trenger ikke regne ut stigningstallet.` }
    ] },
/* ---------------------------------------------------------------- 6E */
  { navn: "Best mulig", ferd: ["m12-optimering"], antall: [1, 2, 1, 1, 1], inn: [
      D`Se på en hermetikkboks. Noen er høye og smale, andre lave og brede. Metallet koster penger, og en fabrikk lager millioner av bokser. Finnes det en form som bruker minst mulig metall? Dette er et spørsmål om **optimering**: å velge noe slik at en størrelse blir størst eller minst mulig. Slike spørsmål finnes overalt der noe koster penger, tid eller krefter.`,
      { regel: D`1. Tegn, og velg navn på størrelsene.
        2. Skriv opp det som skal bli størst eller minst.
        3. Bruk opplysningene til å få en funksjon av *én* variabel.
        4. Finn hvilke verdier som er mulige (definisjonsmengden).
        5. Løs $f'(x)=0$. Vis at det er et maksimum eller minimum, og sjekk endepunktene.
        6. Svar på det oppgaven spør om, med enhet.`, navn: "Framgangsmåte" },
      { eks: D`En sylinderformet boks med lokk skal romme 500 cm³. Finn radius og høyde slik at overflaten blir minst mulig.`, navn: "Hermetikkboksen", los: [
        D`Overflaten er to sirkler og en side: $O=2\pi r^2+2\pi rh$. Den har to variabler.`,
        D`Volumet gir en sammenheng: $\pi r^2h=500$, så $h=\frac{500}{\pi r^2}$.`,
        D`Sett inn: $O(r)=2\pi r^2+\frac{1000}{r}$ for $r>0$.`,
        D`$O'(r)=4\pi r-\frac{1000}{r^2}=0$ gir $r^3=\frac{250}{\pi}$, så $r\approx 4,30$ cm.`,
        D`$O''(r)=4\pi+\frac{2000}{r^3}>0$ for alle $r>0$. Grafen krummer oppover hele veien, så dette er det globale minimumet.`,
        D`$h=\frac{500}{\pi r^2}\approx 8,60$ cm. Høyden er dobbelt så stor som radien: Sett fra siden er boksen et kvadrat.`] },
      { rad: [
        { f: graf({ x: [0, 10], y: [0, 800], stegY: 100, b: 290, h: 250, xnavn: "r (cm)", ynavn: "O (cm²)", f: [{ f: r => 2 * Math.PI * r * r + 1000 / r, fra: .8, til: 10, farge: "bla" }], punkt: [{ x: 4.301, y: 348.7, farge: "rod" }] }), t: D`$O(r)$ har minimum for $r\approx 4,3$` },
        { f: (() => { const boks = (x, r, h, f) => { const y = 170, rx = r * 7, hh = h * 7, ry = rx * .28; return `<path d="M${x - rx} ${y - hh}V${y}A${rx} ${ry} 0 0 0 ${x + rx} ${y}V${y - hh}" fill="${FARGE[f]}" fill-opacity=".2" stroke="${FARGE.ink}" stroke-width="2"/><ellipse cx="${x}" cy="${y - hh}" rx="${rx}" ry="${ry}" fill="${FARGE[f]}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="2"/>`; }; return F.svg(250, 215, boks(38, 3, 17.7, "bla") + boks(105, 4.3, 8.6, "gronn") + boks(192, 6.5, 3.77, "oransje") + F.tx(38, 206, "390", { s: 15 }) + F.tx(105, 206, "349", { s: 15, f: "gronn" }) + F.tx(192, 206, "419", { s: 15 }), { alt: "Tre bokser som rommer 500 kubikkcentimeter, med overflate 390, 349 og 419 kvadratcentimeter", maks: 280 }); })(), t: "Tre bokser på 500 cm³ og overflaten i cm²" }] },
      D`Se på bunnen av grafen. Den er flat. Om radien er 4 eller 4,6 cm, spiller nesten ingen rolle for overflaten. Slik er det alltid rundt et minimum der den deriverte er null, og det er godt nytt for den som lager bokser: De kan velge en form som er god å holde i, eller som stabler godt, uten å bruke særlig mer metall. Derfor er heller ikke alle bokser kvadratiske sett fra siden. Modellen vår tok bare hensyn til metallet.`,
      { eks: D`En badevakt står på stranda og ser en person i nød. Personen er 40 m rett ut fra et punkt på stranda, og det punktet er 60 m bortover fra badevakten. Badevakten løper 5 m/s og svømmer 1,5 m/s. Hvor bør badevakten hoppe uti?`, navn: "Den raskeste veien", los: [
        D`La $x$ være avstanden langs stranda fra der badevakten hopper uti, til punktet rett inn fra personen. Løpeturen er $60-x$ og svømmeturen $\sqrt{40^2+x^2}$, der $0\leq x\leq 60$.`,
        D`Tida er $T(x)=\frac{60-x}{5}+\frac{\sqrt{1600+x^2}}{1,5}$.`,
        D`$T'(x)=-\frac{1}{5}+\frac{x}{1,5\sqrt{1600+x^2}}=0$ gir $x=0,3\sqrt{1600+x^2}$.`,
        D`Begge sider er positive. Kvadrer: $x^2=0,09(1600+x^2)$, så $0,91x^2=144$ og $x\approx 12,6$.`,
        D`Sammenlign: $T(12,6)\approx 37,4$ s, $T(0)\approx 38,7$ s og $T(60)\approx 48,1$ s. Minimumet er 37,4 s.`,
        D`Badevakten bør løpe omtrent 47 m og så svømme på skrå. Å svømme rett mot personen fra starten tar nesten 11 sekunder mer.`] },
      { f: F.svg(520, 200, (() => { const X = v => 40 + v * 7, Y = v => 160 - v * 3.1; return `<rect x="0" y="0" width="520" height="160" fill="${FARGE.bla}" fill-opacity=".12"/><rect x="0" y="160" width="520" height="40" fill="${FARGE.gul}" fill-opacity=".3"/>` + F.linje(X(0), 160, X(60), Y(40), { f: "graa", b: 2.4, stiplet: true }) + F.linje(X(0), 160, X(47.4), 160, { f: "gronn", b: 5 }) + F.linje(X(47.4), 160, X(60), Y(40), { f: "gronn", b: 5 }) + F.linje(X(60), 160, X(60), Y(40), { f: "graa", b: 1.6, stiplet: true }) + `<circle cx="${X(0)}" cy="160" r="8" fill="${FARGE.gronn}" stroke="${FARGE.ink}" stroke-width="1.6"/><circle cx="${X(60)}" cy="${Y(40)}" r="8" fill="${FARGE.rod}" stroke="${FARGE.ink}" stroke-width="1.6"/>` + F.tx(X(23), 184, "løper 47 m", { s: 17, f: "gronn" }) + F.tx(X(54.5), 184, "x", { s: 18 }) + F.tx(X(60) + 12, 105, "40 m", { s: 16, a: "start", v: 600 }) + F.tx(X(22), 84, "48 s", { s: 16, v: 600 }) + F.tx(X(50) - 4, 104, "37 s", { s: 17, f: "gronn", a: "end" }); })(), { alt: "Badevakten løper langs stranda og svømmer på skrå ut", maks: 600 }), t: "Den grønne veien er lengre enn den rette, men raskere." },
      { feil: D`Oppgaven spør: «Hvor stort kan arealet bli?» Svar: $x=5$.`, rett: D`$x=5$ er *hvor* arealet er størst, ikke hvor stort det er. Sett inn i funksjonen og svar med enhet. Les alltid spørsmålet én gang til før du skriver svaret. Og husk å begrunne at det er et maksimum. $f'(5)=0$ alene er ikke nok.` },
      D`Lys oppfører seg forresten som badevakten. Når en lysstråle går fra luft til vann, der den går saktere, knekker den akkurat slik at tida blir minst mulig. Pierre de Fermat oppdaget det på 1600-tallet, og Leibniz brukte nettopp denne oppgaven som eksempel da han la fram derivasjonsreglene sine i 1684.`
    ], oppg: [
      { grad: 2, sp: D`Et rektangel har omkretsen 36 cm. Hva er det største arealet det kan ha?`, svar: D`$A(x)=x(18-x)$, $A'(x)=18-2x=0$ gir $x=9$. Arealet er 81 cm². Grafen er en parabel som vender ned, så det er et maksimum.` },
      { grad: 3, sp: D`En kafé selger 120 kaffekopper om dagen for 40 kr. Undersøkelser tyder på at de mister 2 kunder for hver krone prisen øker. Hvilken pris gir størst inntekt, og hva er den? Hvilken forutsetning er mest usikker?`, svar: D`$I(p)=p(120-2(p-40))=p(200-2p)$. $I'(p)=200-4p=0$ gir $p=50$ kr og $I=5000$ kr. Det er usikkert om sammenhengen er lineær, særlig langt fra 40 kr. Kostnadene er heller ikke med.` },
      { grad: 4, sp: D`Finn punktet på grafen til $y=\sqrt{x}$ som ligger nærmest $(3, 0)$. Tips: Kvadratet av avstanden er minst når avstanden er minst.`, svar: D`$d^2=(x-3)^2+x=x^2-5x+9$. Den deriverte $2x-5=0$ gir $x=2,5$. Punktet er $(2,5;\ \sqrt{2,5})$, og avstanden er $\sqrt{2,75}\approx 1,66$.` },
      { grad: 5, sp: D`Vis at *alle* sylinderformede bokser med lokk, uansett volum $V$, bruker minst materiale når $h=2r$. Hvordan endres svaret hvis bunnen og lokket må lages av plater som er dobbelt så tykke?`, svar: D`$O(r)=2\pi r^2+\frac{2V}{r}$. $O'(r)=0$ gir $2\pi r^3=V=\pi r^2h$, så $h=2r$. Med dobbel tykkelse i topp og bunn er materialet $4\pi r^2+\frac{2V}{r}$. Da blir $4\pi r^3=V$ og $h=4r$, en høyere og smalere boks.` }
    ] },
/* ---------------------------------------------------------------- 6F */
  { navn: "Test deg selv", km: "KM3111 KM3119 KM3117", inn: [
      D`Når oppgaven sier «drøft funksjonen», står det ikke hva du skal finne. Da må du ha en liste i hodet. Her er den, i en rekkefølge som gjør at hvert punkt hjelper det neste. Du trenger ikke alle punktene hver gang, men du bør ha tenkt på dem. Rekkefølgen er heller ikke tilfeldig: Bruddene må du kjenne før du lager fortegnslinja, ellers mangler de der, og toppene og bunnene må du kjenne før du kan tegne en skisse som ligner.`,
      { tab: [["Spørsmål", "Verktøy"], ["Hvor er den definert?", "Nevner, rot og logaritme"], ["Hvor krysser den aksene?", D`$f(x)=0$ og $f(0)$`], ["Hva skjer langt ute og ved brudd?", "Grenseverdier og asymptoter"], ["Hvor stiger og synker den?", D`Fortegnet til $f'(x)$`], ["Hvordan krummer den?", D`Fortegnet til $f''(x)$`], ["Hvordan ser den ut?", "Skisse med alle punktene"]], t: "En full funksjonsdrøfting" },
      { eks: D`Drøft funksjonen $f(x)=\frac{x^2+3}{x-1}$.`, navn: "Hele lista", los: [
        D`Definert for $x\neq 1$. Telleren er aldri null, så det er ingen nullpunkter. $f(0)=-3$.`,
        D`Når $x\to 1$, går telleren mot 4 og nevneren mot 0. $x=1$ er vertikal asymptote. Polynomdivisjon gir $f(x)=x+1+\frac{4}{x-1}$. Den siste brøken går mot null når $x\to\pm\infty$, så $y=x+1$ er en skrå asymptote.`,
        D`Kvotientregelen: $f'(x)=\frac{2x(x-1)-(x^2+3)}{(x-1)^2}=\frac{x^2-2x-3}{(x-1)^2}=\frac{(x+1)(x-3)}{(x-1)^2}$`,
        { t: D`Fortegnslinja må ha med $x=1$, der $f$ ikke er definert:`, f: fortegn([-1, 1, 3], [["x + 1", [-1, 1, 1, 1], ["0"]], ["x − 3", [-1, -1, -1, 1], ["", "", "0"]], ["(x − 1)²", [1, 1, 1, 1], ["", "0"]], ["f′(x)", [1, -1, -1, 1], ["0", "×", "0"]]]) },
        D`$f(-1)=\frac{4}{-2}=-2$ og $f(3)=\frac{12}{2}=6$. Toppunkt $(-1, -2)$ og bunnpunkt $(3, 6)$.`,
        D`Deriver formen fra polynomdivisjonen to ganger: $f''(x)=\frac{8}{(x-1)^3}$. Negativ for $x<1$ og positiv for $x>1$. Grafen har likevel ikke noe vendepunkt, for $f$ er ikke definert der fortegnet skifter.`] },
      { f: graf({ x: [-6, 8], y: [-8, 12], stegY: 2, h: 330, f: [{ f: x => x < 1 ? (x * x + 3) / (x - 1) : NaN, fra: -6, til: .98, farge: "bla" }, { f: x => x > 1 ? (x * x + 3) / (x - 1) : NaN, fra: 1.02, til: 8, farge: "bla" }, { f: x => x + 1, farge: "graa", stiplet: true }], asymptote: [{ x: 1, farge: "graa" }], punkt: [{ x: -1, y: -2, farge: "rod" }, { x: 3, y: 6, farge: "rod" }] }, M => tx(M.X(-1) - 34, M.Y(-2) + 26, "topp", { s: 15.5, f: "rod", a: "middle" }) + tx(M.X(3) + 2, M.Y(6) + 24, "bunn", { s: 15.5, f: "rod", a: "start" })), t: "Toppunktet ligger lavere enn bunnpunktet. Det går fint, for begge er lokale." },
      D`### Begrunn, ikke bare pek
      På eksamen gir «grafen viser at» sjelden full uttelling når oppgaven sier «bestem» eller «vis». Et toppunkt trenger enten en fortegnslinje for $f'$ eller fortegnet til $f''$. Et vendepunkt trenger et fortegnsskifte. En global størsteverdi trenger enten en sammenligning med endepunktene eller en setning som «$f$ stiger fram til $x=2$ og synker etterpå, så dette er den største verdien overalt».

      Den siste setningen er nyttig å kunne. Mange modeller har et åpent eller uendelig definisjonsområde, og da finnes det ikke noe endepunkt å sette inn i. Da er det monotonien som er begrunnelsen: Når en funksjon bare stiger før et punkt og bare synker etter, kan ingen verdi være større.

      ### Tre spørsmål til deg selv
      Har du svart med riktig *type* svar? «Hvor» skal ha en $x$-verdi eller et intervall, «hvilket punkt» skal ha to koordinater, og «hvor stor» skal ha en funksjonsverdi. Har du satt inn i riktig funksjon? $y$-verdier finnes i $f$, stigningstall i $f'$. Og ser skissen din ut som resultatene? En graf som skal ha et bunnpunkt i $(3, 6)$ og stige mot høyre, kan ikke gå gjennom $(5, 4)$. Når noe ikke stemmer, er det nesten alltid en fortegnsfeil, og den finner du fortere med skissen enn ved å lese utregningen en gang til. Lag derfor skissen først og finpuss den til slutt. Den trenger ikke være pen, bare riktig: aksene, bruddene og punktene du har funnet.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Finn topp- og bunnpunktet til $f(x)=2x^3-6x$.`, svar: D`$f'(x)=6(x-1)(x+1)$. Toppunkt $(-1, 4)$ og bunnpunkt $(1, -4)$.` },
      { grad: 2, sp: UTEN + D`Finn vendepunktet til $f(x)=x^3+3x^2-2$, og likningen for vendetangenten.`, svar: D`$f''(x)=6x+6$ skifter fortegn i $x=-1$. $f(-1)=0$ og $f'(-1)=-3$. $y=-3x-3$.` },
      { grad: 2, sp: UTEN + D`$f'(x)=x(x-4)^2$. Hvor har $f$ ekstremalpunkt, og av hvilken type?`, svar: D`$f'$ skifter fortegn bare i $x=0$, fra $-$ til $+$: bunnpunkt. I $x=4$ er $f'=0$ uten fortegnsskifte: terrassepunkt.` },
      { grad: 3, sp: UTEN + D`Finn den største og den minste verdien til $f(x)=x-2\ln(x)$ når $x\in[1, 4]$. Du kan bruke at $\ln(2)\approx 0,69$.`, svar: D`$f'(x)=1-\frac{2}{x}=0$ for $x=2$. $f(1)=1$, $f(2)=2-2\ln(2)\approx 0,61$ og $f(4)=4-4\ln(2)\approx 1,23$. Størst: $4-4\ln(2)$. Minst: $2-2\ln(2)$.` },
      { grad: 3, sp: MED + D`Konsentrasjonen av en medisin i blodet er $C(t)=8te^{-0,5t}$ mg/L etter $t$ timer. Når er den størst, og hvor stor er den da? Når synker den raskest?`, svar: D`$C'(t)=(8-4t)e^{-0,5t}=0$ for $t=2$. $C(2)=16e^{-1}\approx 5,9$ mg/L. $C''(t)=(2t-8)e^{-0,5t}=0$ for $t=4$: Der synker den raskest.` },
      { grad: 4, sp: UTEN + D`Funksjonen $f(x)=x^3+ax^2+bx+1$ har bunnpunkt i $(1, -4)$. Bestem $a$ og $b$, og finn toppunktet.`, svar: D`$f'(1)=3+2a+b=0$ og $f(1)=2+a+b=-4$. Trekk fra hverandre: $a+1=4$, så $a=3$ og $b=-9$. $f'(x)=3(x-1)(x+3)$. Toppunkt $(-3, 28)$.` },
      { grad: 4, sp: UTEN + D`En elev skriver: «$f'(x)=\frac{1}{x^2}>0$ for alle $x\neq 0$. Altså er $f(x)=-\frac{1}{x}$ voksende, så $f(-1)<f(1)$.» Sjekk om påstanden stemmer, og forklar hva som er galt med resonnementet.`, svar: D`$f(-1)=1$ og $f(1)=-1$, så $f(-1)>f(1)$. Regelen gjelder i et *intervall*. $f$ er ikke definert i 0, så den er voksende på hver side, men ikke sett under ett.` },
      { grad: 5, sp: UTEN + D`Vis at $e^x\geq x+1$ for alle $x$ ved å drøfte $g(x)=e^x-x-1$. Når gjelder likhet? Bruk resultatet til å vise at $\ln(x)\leq x-1$ for alle $x>0$.`, svar: D`$g'(x)=e^x-1$ er negativ for $x<0$ og positiv for $x>0$. $g$ synker fram til 0 og stiger etterpå, så minste verdi er $g(0)=0$. Altså er $g(x)\geq 0$, med likhet bare for $x=0$. Bytt ut $x$ med $\ln(x)$: $e^{\ln(x)}\geq\ln(x)+1$, altså $x-1\geq\ln(x)$.` }
    ] }
  ],
  sam: [
    D`$f'>0$: stiger. $f'<0$: synker. Topp og bunn der $f'$ skifter fortegn. $f'(a)=0$ alene er ikke nok.`,
    D`På $[a, b]$ sammenligner du verdiene der $f'(x)=0$, der $f'$ mangler, og i endepunktene.`,
    D`$f''>0$: krummer oppover. $f''<0$: krummer nedover. Vendepunkt der $f''$ skifter fortegn. Der endrer $f$ seg raskest eller saktest.`,
    D`Nullpunktene til $f'$ er vannrette steder på $f$. Toppene til $f'$ er vendepunkter på $f$.`,
    D`Tangent: $y=f(a)+f'(a)(x-a)$. Normalen har stigningstall $-\frac{1}{f'(a)}$. Nær $a$ er tangenten en god tilnærming.`,
    D`Optimering: én variabel, definisjonsmengde, $f'(x)=0$, begrunnelse og svar med enhet.`
  ],
  samf: former()
}
]];
}
