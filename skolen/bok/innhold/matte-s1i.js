/* Lærebok: Matematikk S1, kapittel 9 Språk og bevis. Hodet og hjelperne står i matte-s1.js. */
{
const { D, kap, graf, intervall, n1, tx, inni, kode, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
// Små venndiagram ved siden av hverandre: [[navn, hvilke felter som er fylt (a, b, s = snitt, u = utenfor)]]
const venner = l => F.svg(460, 128, l.map(([navn, m], i) => { const o = i * 115 + 5, id = "s1v" + navn.length + i; return `<g transform="translate(${o} 0)"><clipPath id="${id}a"><circle cx="40" cy="48" r="25"/></clipPath><mask id="${id}m"><rect width="105" height="96" fill="#fff"/><circle cx="40" cy="48" r="25" fill="#000"/><circle cx="66" cy="48" r="25" fill="#000"/></mask><mask id="${id}n"><rect width="105" height="96" fill="#fff"/><circle cx="66" cy="48" r="25" fill="#000"/></mask><mask id="${id}o"><rect width="105" height="96" fill="#fff"/><circle cx="40" cy="48" r="25" fill="#000"/></mask>` + (/u/.test(m) ? `<rect x="1" y="4" width="103" height="90" fill="${FARGE.gul}" fill-opacity=".6" mask="url(#${id}m)"/>` : "") + (/a/.test(m) ? `<circle cx="40" cy="48" r="25" fill="${FARGE.gul}" fill-opacity=".6" mask="url(#${id}n)"/>` : "") + (/b/.test(m) ? `<circle cx="66" cy="48" r="25" fill="${FARGE.gul}" fill-opacity=".6" mask="url(#${id}o)"/>` : "") + (/s/.test(m) ? `<circle cx="66" cy="48" r="25" fill="${FARGE.gul}" fill-opacity=".6" clip-path="url(#${id}a)"/>` : "") + `<rect x="1" y="4" width="103" height="90" rx="4" fill="none" stroke="${FARGE.ink}" stroke-width="1.6"/><circle cx="40" cy="48" r="25" fill="none" stroke="${FARGE.rod}" stroke-width="2.4"/><circle cx="66" cy="48" r="25" fill="none" stroke="${FARGE.bla}" stroke-width="2.4"/>` + F.tx(16, 22, "A", { s: 14.5, f: "rod" }) + F.tx(90, 22, "B", { s: 14.5, f: "bla" }) + F.tx(52, 117, navn, { s: 16 }) + "</g>"; }).join(""), { alt: "Fire venndiagram", maks: 520 });
// En sirkel med punkter og alle linjene mellom dem
const sirkel = (v, antall, x0) => { const P = v.map(a => [x0 + 34 * Math.cos(a * Math.PI / 180), 44 - 34 * Math.sin(a * Math.PI / 180)]); let s = `<circle cx="${x0}" cy="44" r="34" fill="${FARGE.bla}" fill-opacity=".1" stroke="${FARGE.ink}" stroke-width="2"/>`; P.forEach((p, i) => P.slice(i + 1).forEach(q => { s += `<path d="M${n1(p[0])} ${n1(p[1])}L${n1(q[0])} ${n1(q[1])}" stroke="${FARGE.bla}" stroke-width="1.5"/>`; })); return s + P.map(p => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="3.6" fill="${FARGE.rod}"/>`).join("") + F.tx(x0, 102, `${v.length} punkt${v.length > 1 ? "er" : ""}`, { s: 13, v: 600 }) + F.tx(x0, 124, String(antall), { s: 18 }); };
// De fire påstandene man kan lage av «hvis P, så Q»
const boks = (x, y, w, a, b, f) => `<rect x="${x}" y="${y}" width="${w}" height="52" rx="5" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2.2"/>` + F.tx(x + w / 2, y + 22, a, { s: 15.5 }) + F.tx(x + w / 2, y + 42, b, { s: 13.5, v: 600 });
const fire = F.svg(460, 190, boks(6, 8, 190, "P ⇒ Q", "påstanden", "gronn") + boks(264, 8, 190, "Q ⇒ P", "den omvendte", "oransje") + boks(6, 130, 190, "ikke P ⇒ ikke Q", "den omvendtes tvilling", "oransje") + boks(264, 130, 190, "ikke Q ⇒ ikke P", "den kontrapositive", "gronn") + F.linje(160, 64, 296, 126, { f: "gronn", b: 2.6, pil: true }) + F.linje(296, 64, 160, 126, { f: "oransje", b: 2.6, pil: true }) + F.linje(296, 126, 160, 64, { f: "gronn", b: 2.6, pil: true }) + F.linje(160, 126, 296, 64, { f: "oransje", b: 2.6, pil: true }) + tx(97, 99, "sier det samme", { s: 13.5, f: "gronn" }) + tx(364, 99, "sier det samme", { s: 13.5, f: "oransje" }), { alt: "Fire påstander og hvilke som sier det samme", maks: 500 });
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 9 */
{ navn: "Språk og bevis", laer: [
    "Lese og skrive intervaller, mengder, hendelser og piler riktig",
    "Skille mellom en påstand, den omvendte og den kontrapositive",
    "Motbevise med et moteksempel, og føre enkle bevis",
    "Skrive en løsning som en annen kan følge uten å spørre"],
  inn: [
    D`Avtalen fra august henger bak disken, festet med en magnet formet som en løper fra et sjakkspill. En stille kveld i mars tar Kasim den ned og leser den høyt: «Står det under 100 000 kr på kontoen søndag 30. august 2026, legger vi ned.»

    «Og står det over, fortsetter vi», sier Ylva.

    «Det står det ikke noe om.»

    Hun tar kvitteringen fra ham og leser en gang til. Han har rett. Avtalen sier hva som skal skje i det ene tilfellet. Om det andre sier den ingenting. I et halvt år har hun gått og trodd at den sa mer enn den gjør.

    De fleste krangler om regler handler om noe slikt. Noen har lest «hvis» som «bare hvis», eller «alle» som «de fleste jeg kjenner». Matematikken har et språk der det ikke går an. Det er ikke særlig poetisk, men det har en stor fordel: To mennesker som er uenige, kan finne ut hvem som har rett.`
  ],
  del: [
/* ---------------------------------------------------------------- 9A */
  { navn: "Tegn som sier nøyaktig én ting", ferd: ["m12-symbolsprak"], antall: [1, 1, 1, 1, 0], inn: [
      D`«Unge mellom 13 og 18 år betaler halv pris.» Gjelder det for den som er 13? For den som er 18? Et skilt kan være uklart, og så ordner man det i døra. En regel som skal programmeres, eller en løsning som skal rettes, må være helt klar. Derfor har vi tegn som bare kan leses på én måte.`,
      { f: intervall(11, 20, [[13, 18, 1, 0]], { b: 440 }), t: D`Fra og med 13 til, men ikke med, 18: $[13, 18\rangle$. Fylt punkt er med, åpent punkt er ikke med.` },
      { tab: [["Tegn", "Leses", "Eksempel"], [D`$[a, b\rangle$`, "fra og med a til b", D`$x\in[13, 18\rangle$ betyr $13\leq x<18$`], [D`$\in$`, "er med i", D`$3\in\{1, 3, 5\}$`], [D`$A\cap B$`, "A og B (snitt)", "begge skjer"], [D`$A\cup B$`, "A eller B (union)", "minst én skjer"], [D`$\overline{A}$`, "ikke A", "A skjer ikke"], [D`$P(A\mid B)$`, "P av A gitt B", "vi vet at B har skjedd"], [D`$\Rightarrow$`, "medfører", D`$x=3\Rightarrow x^2=9$`], [D`$\Leftrightarrow$`, "er det samme som", D`$2x=6\Leftrightarrow x=3$`]], t: "Tegnene du trenger i S1" },
      D`### Hendelser
      En **hendelse** er en mengde av utfall. La $A$ være at en tilfeldig gjest har med seg barn, og $B$ at gjesten kjøper noe å drikke. Da kan vi skrive helt presist hva vi er interessert i, uten en eneste setning. Legg merke til at «eller» i matematikken betyr *minst én av dem, og gjerne begge*. Når noen på en kafé spør om du vil ha te eller kaffe, betyr ordet noe annet.`,
      { f: venner([["A ∩ B", "s"], ["A ∪ B", "abs"], ["ikke A", "bu"], ["A, ikke B", "a"]]), t: D`Fire hendelser. De to siste skrives $\overline{A}$ og $A\cap\overline{B}$.` },
      { eks: D`Av 80 gjester hadde 24 med barn ($A$), 50 kjøpte drikke ($B$), og 18 gjorde begge deler. Finn $P(A\cup B)$ og $P(\overline{A}\cap\overline{B})$ for en tilfeldig valgt gjest.`, navn: "Fra ord til tegn", los: [
        D`Legger vi sammen 24 og 50, teller vi de 18 to ganger. $A\cup B$ har $24+50-18=56$ gjester.`,
        D`$P(A\cup B)=\frac{56}{80}=0,70$`,
        D`$\overline{A}\cap\overline{B}$ er alle som verken hadde barn eller kjøpte drikke, altså resten: $80-56=24$. $P(\overline{A}\cap\overline{B})=\frac{24}{80}=0,30$.`,
        D`De to hendelsene er motsatte av hverandre: «Ikke minst én» er det samme som «ingen». Sammen blir sannsynlighetene 1.`] },
      { regel: D`$$P(A\cup B)=P(A)+P(B)-P(A\cap B)$$

        «Ikke ($A$ eller $B$)» er det samme som «ikke $A$ og ikke $B$».
        «Ikke ($A$ og $B$)» er det samme som «ikke $A$ eller ikke $B$».`, navn: "Union og motsetning" },
      D`Regelen om «ikke» er verdt å tenke gjennom en gang til, for den går galt selv for folk som skriver lover og reglement. Tenk deg et reglement der et krav blir avvist hvis du er for sent ute *og* mangler kvittering, og ellers blir godtatt. Da er det nok at *én* av delene er i orden. Står det *eller*, må begge være i orden. Ett lite ord flytter hele grupper av mennesker fra den ene siden til den andre.`,
      { feil: D`$3\cdot 45=135+20=155$`, rett: D`Her står det at $3\cdot 45$ er 155. Likhetstegnet betyr at det som står på hver side, er *samme tall*. Det betyr ikke «og så». Skriv $3\cdot 45=135$ på én linje og $135+20=155$ på den neste, eller alt i ett: $3\cdot 45+20=155$.` },
      D`### Fire tegn som blir blandet
      - $f(2)$ er en *verdi*. $f'(2)$ er en *vekstfart*. $f(x)=2$ er en *likning*.
      - $(2, 5)$ er et punkt. $\langle 2, 5\rangle$ er et intervall.
      - $\{2, 5\}$ er en mengde med to tall. $[2, 5]$ er en mengde med uendelig mange.
      - $\approx$ brukes når du har rundet av. Skriver du $\frac{1}{3}=0,33$, er det galt.`,
      { tenk: D`Et treningssenter gir rabatt til «studenter og pensjonister». Skriv hvem som får rabatt, med tegn, når $S$ er studentene og $R$ pensjonistene. Hvorfor er ordet «og» forvirrende her?`, svar: D`$S\cup R$: De som er minst én av delene. Bokstavelig lest er «studenter og pensjonister» $S\cap R$, altså bare pensjonister som også studerer. I dagligtalen legger «og» gjerne sammen grupper, mens $\cap$ krever at begge deler gjelder for samme person.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Skriv som intervall: a) $x\geq 0$ og $x<100$   b) alle tall større enn 7   c) alle tall $x$ der $|x|\leq 3$`, svar: svar(D`$[0, 100\rangle$`, D`$\langle 7, \to\rangle$, også skrevet $\langle 7, \infty\rangle$`, D`$[-3, 3]$`) },
      { grad: 2, sp: UTEN + D`$P(A)=0,5$, $P(B)=0,4$ og $P(A\cap B)=0,2$. Finn $P(A\cup B)$, $P(\overline{A})$ og $P(\overline{A}\cap\overline{B})$.`, svar: D`$0,7$, $0,5$ og $0,3$` },
      { grad: 2, sp: UTEN + D`Rett opp skrivemåten: «$x^2=16=x=4$».`, svar: D`$x^2=16\Leftrightarrow x=4$ eller $x=-4$. Likhetstegn kan ikke stå mellom to likninger, og en løsning manglet.` },
      { grad: 3, sp: D`En rabatt gjelder for dem som er under 20 år *eller* har studentbevis, men *ikke* i helgene. La $U$ være at kunden er under 20, $S$ at kunden har bevis, og $H$ at det er helg. Skriv hendelsen «kunden får rabatt» med tegn, og så hendelsen «kunden får ikke rabatt».`, svar: D`Rabatt: $(U\cup S)\cap\overline{H}$. Ikke rabatt: $(\overline{U}\cap\overline{S})\cup H$, altså at kunden verken er ung eller har bevis, eller at det er helg.` },
      { grad: 4, sp: UTEN + D`Vis at $P(A\cap B)\geq P(A)+P(B)-1$. Bruk det til å si noe om dette: 80 prosent av elevene i en klasse har spilt sjakk, og 70 prosent har spilt poker uten penger.`, svar: D`$P(A\cup B)\leq 1$, så $P(A)+P(B)-P(A\cap B)\leq 1$, og det gir ulikheten. Minst $0,8+0,7-1=50$ prosent har gjort begge deler. (Og høyst 70 prosent.)` }
    ] },
/* ---------------------------------------------------------------- 9B */
  { navn: "Hvis og bare hvis", ferd: ["m12-bevis"], antall: [0, 1, 1, 1, 0], inn: [
      D`Sett punkter på en sirkel, og trekk alle linjene mellom dem. Hvor mange områder deles sirkelen i?`,
      { f: F.svg(560, 132, [[90], [20, 200], [90, 215, 330], [35, 125, 220, 310], [90, 160, 228, 300, 12], [80, 130, 188, 242, 312, 18]].map((v, i) => sirkel(v, i === 5 ? "?" : 2 ** i, 48 + i * 93)).join(""), { alt: "Seks sirkler med 1 til 6 punkter", maks: 620 }), t: "Med ett til fem punkter blir det 1, 2, 4, 8 og 16 områder. Hva med seks?" },
      D`De fleste sier 32. Det riktige svaret er 31. (Tell gjerne. Ingen tre av linjene møtes i samme punkt.) Fem tall som fulgte et enkelt mønster, var ikke nok. Eksempler kan gi deg en god *idé* om hva som er sant. De kan aldri fortelle deg at det *alltid* er sant. Til det trengs et **bevis**.

      Den andre veien er det mye lettere. Skal du vise at en påstand om *alle* er gal, trenger du bare *ett* **moteksempel**. Seks punkter på en sirkel er moteksemplet til «antallet områder er $2^{n-1}$».`,
      { regel: D`$P\Rightarrow Q$ leses «hvis $P$, så $Q$». Den er gal bare når $P$ er sann og $Q$ er gal.

        - Den **omvendte** er $Q\Rightarrow P$. Den må vurderes for seg.
        - Den **kontrapositive** er «ikke $Q\Rightarrow$ ikke $P$». Den sier nøyaktig det samme som $P\Rightarrow Q$.
        - Er både påstanden og den omvendte sanne, skriver vi $P\Leftrightarrow Q$, «$P$ hvis og bare hvis $Q$».`, navn: "Implikasjon og ekvivalens" },
      { f: fire, t: "De to grønne sier det samme. De to oransje sier det samme. De grønne sier ikke det samme som de oransje." },
      { eks: D`La $P$ være «det står under 100 000 kr på kontoen», og $Q$ «vi legger ned». Avtalen sier $P\Rightarrow Q$. Skriv de tre andre påstandene, og si hvilke som følger av avtalen.`, navn: "Hva står det egentlig?", los: [
        D`*Omvendt:* «Legger vi ned, står det under 100 000 kr.» Følger ikke. De kan legge ned av andre grunner.`,
        D`*Ikke $P\Rightarrow$ ikke $Q$:* «Står det minst 100 000 kr, legger vi ikke ned.» Følger ikke. Dette var det Ylva trodde.`,
        D`*Kontrapositiv:* «Legger vi ikke ned, står det minst 100 000 kr.» Følger. Holder de døra åpen etter 30. august *og* avtalen, må pengene være der.`,
        D`I kapittel 3 laget vi en funksjon $B(x)$ som sa «fortsette» for alle beløp fra 100 000 kr. Da hadde vi stilltiende gjort $\Rightarrow$ om til $\Leftrightarrow$.`] },
      { feil: "Alle som har vunnet i Lotto, har kjøpt lodd. Altså vinner de som kjøper lodd.", rett: "Det er den omvendte påstanden. Sagt slik er feilen lett å se. Den er vanskeligere å se i «alle vellykkede gründere har tatt stor risiko», der det mangler en opplysning om alle dem som tok stor risiko og gikk konkurs." },
      D`### Tre måter å bevise på
      **Direkte:** Start med det du vet, og regn deg fram. **Kontrapositivt:** Vis i stedet at når $Q$ ikke gjelder, gjelder heller ikke $P$. **Ved selvmotsigelse:** Anta at påstanden er gal, og vis at noe da går i stykker.`,
      { eks: D`En pris settes opp med $r$ prosent og så ned med $r$ prosent. Bevis at den nye prisen alltid er lavere enn den første (når $0<r\leq 100$).`, navn: "Direkte bevis", los: [
        D`La prisen være $K$ kr, der $K>0$, og sett $q=\frac{r}{100}$. Da er $0<q\leq 1$.`,
        D`Etter begge endringene er prisen $K(1+q)(1-q)=K(1-q^2)$.`,
        D`Siden $q\neq 0$, er $q^2>0$ og $1-q^2<1$. Altså er $K(1-q^2)<K$.`,
        D`Den nye prisen er lavere. Og siden $K(1-q)(1+q)$ er det samme, spiller rekkefølgen ingen rolle.`] },
      { eks: "Det kommer 43 gjester på quiz, og det er 10 bord. Bevis at minst fem må sitte ved samme bord.", navn: "Kontrapositivt bevis", los: [
        D`Påstanden er: 43 gjester $\Rightarrow$ minst ett bord har fem eller flere.`,
        D`Vi viser den kontrapositive: Har *ingen* bord fem eller flere, er det ikke 43 gjester.`,
        D`Har alle de 10 bordene høyst fire gjester, er det høyst $10\cdot 4=40$ gjester. Altså ikke 43.`,
        D`Dermed er påstanden bevist. Vi trenger ikke å vite *hvilket* bord det blir trangt ved. Resonnementet kalles gjerne *skuffeprinsippet*.`] },
      { eks: "Bevis at det ikke går an at alle i en gruppe tjener mer enn gjennomsnittet i gruppen.", navn: "Bevis ved selvmotsigelse", los: [
        D`Anta det motsatte: Alle de $n$ personene tjener mer enn gjennomsnittet $m$.`,
        D`Legger vi sammen alle lønningene, blir summen da større enn $n\cdot m$.`,
        D`Men gjennomsnittet er definert som summen delt på $n$, så summen er *nøyaktig* $n\cdot m$.`,
        D`Et tall kan ikke være større enn seg selv. Antakelsen var gal, og påstanden er bevist.`] },
      { tenk: "Kan 90 prosent av bilførerne kjøre bedre enn gjennomsnittet?", svar: D`Ja, hvis noen få kjører svært dårlig. Får ni førere 6 poeng og den tiende 0, er gjennomsnittet 5,4, og ni av ti ligger over. Beviset over sier bare at det ikke kan gjelde *alle*. Men 90 prosent kan ikke være bedre enn *medianen*, for den deler gruppen på midten.` }
    ], oppg: [
      { grad: 1, sp: D`Finn et moteksempel: a) Alle oddetall større enn 1 er primtall. b) $\sqrt{a+b}=\sqrt{a}+\sqrt{b}$. c) Er $f'(a)=0$, har $f$ et topp- eller bunnpunkt i $a$.`, svar: svar("9", D`$a=b=1$: $\sqrt{2}\neq 2$`, D`$f(x)=x^3$ i $a=0$`) },
      { grad: 2, sp: D`Skriv den omvendte og den kontrapositive påstanden til «Har du billett, slipper du inn». Hvilken av dem sier det samme som den første?`, svar: "Omvendt: «Slipper du inn, har du billett.» Kontrapositiv: «Slipper du ikke inn, har du ikke billett.» Den kontrapositive sier det samme. (Slipper personalet inn uten billett, er den omvendte gal.)" },
      { grad: 2, sp: UTEN + D`Sett inn $\Rightarrow$, $\Leftarrow$ eller $\Leftrightarrow$: a) $p=45\ \ldots\ p>40$   b) $e^x=1\ \ldots\ x=0$   c) $x^2=4x\ \ldots\ x=4$   d) $I'(x)=K'(x)\ \ldots\ O'(x)=0$`, svar: svar(D`$\Rightarrow$`, D`$\Leftrightarrow$`, D`$\Leftarrow$ (også $x=0$ passer)`, D`$\Leftrightarrow$, for $O'(x)=I'(x)-K'(x)$`) },
      { grad: 3, sp: D`Bevis at summen av tre hele tall etter hverandre alltid er delelig med 3. Gjelder det samme for fire tall og 4?`, svar: D`$n+(n+1)+(n+2)=3n+3=3(n+1)$. Fire tall: $4n+6$ gir alltid rest 2, så nei, aldri.` },
      { grad: 4, sp: D`Bevis: Har et tog med 60 seter solgt billetter til 61 personer, må minst én stå eller dele sete. Hvilken bevismetode brukte du? Finn på et lignende resonnement om bursdager.`, svar: "Kontrapositivt: Hvis alle har hvert sitt sete, er det høyst 60 personer. Det er 61, altså har ikke alle hvert sitt. Bursdager: Blant 367 personer må minst to ha bursdag på samme dato, for det finnes 366 datoer." },
      { grad: 5, sp: D`Bevis at $\frac{a+b}{2}\geq\sqrt{ab}$ når $a$ og $b$ er positive. Når er det likhet? Noen begynner beviset med «$\frac{a+b}{2}\geq\sqrt{ab}$, altså $(a+b)^2\geq 4ab$, altså $(a-b)^2\geq 0$, som er sant». Hva må til for at det skal være et gyldig bevis?`, svar: D`Start med $(\sqrt{a}-\sqrt{b})^2\geq 0$. Gang ut: $a-2\sqrt{ab}+b\geq 0$, så $\frac{a+b}{2}\geq\sqrt{ab}$. Likhet når $a=b$. Det andre beviset går feil vei: Fra noe galt kan man komme til noe sant. Det blir gyldig hvis hver pil er $\Leftrightarrow$, og det er de her, fordi begge sidene er positive når vi kvadrerer.` }
    ] },
/* ---------------------------------------------------------------- 9C */
  { navn: "Skriv så en annen kan følge deg", km: "KM3135", inn: [
      D`En løsning er et brev til noen som ikke har sett hva du tenkte. Kanskje er det en sensor, kanskje en kollega, og svært ofte er det deg selv om tre uker. Her er samme oppgave løst to ganger. Begge har rett svar.

      *Oppgave: En kinosal har 200 plasser. Etterspørselen er $x(p)=300-1,25p$. Hvilken pris gir størst inntekt?*`,
      { tab: [["Besvarelse 1", "Besvarelse 2"], [D`$300p-1,25p^2=300-2,5p=0$`, D`La $p$ være prisen i kroner og $I(p)$ inntekten: $I(p)=p(300-1,25p)=300p-1,25p^2$.`], [D`$p=120=150$ stk`, D`$I'(p)=300-2,5p=0$ gir $p=120$.`], [D`$18\,000$`, D`$I''(p)=-2,5<0$, så $I$ er størst der. $x(120)=150\leq 200$, så det er plass til alle.`], ["", D`Den beste prisen er 120 kr. Inntekten blir da $120\cdot 150=18\,000$ kr.`]], t: "Samme oppgave, samme svar, ikke samme verdi" },
      D`Den første er skrevet av noen som *kan* dette. Likevel er den vanskelig å gi full uttelling. Første linje påstår at en funksjon er lik sin egen deriverte. Andre linje sier at 120 er lik 150. Ingen får vite hva $p$ er, om toppen er en topp, eller hvilket av de tre tallene som er svaret. Regningen er det minste av det en løsning består av.`,
      { regel: D`1. **Si hva bokstavene betyr**, med enhet. «La $p$ være prisen i kroner.»
        2. **Én påstand per linje.** Hver linje skal være sann når den leses alene.
        3. **Vis hvorfor**, med et ord eller en pil: «gir», «fordi», «siden $p>0$».
        4. **Nevn det du bruker.** «Produktregelen gir …» «Etter skjæringssetningen …»
        5. **Sjekk forutsetningene.** Er $x$ i definisjonsmengden? Er det plass til alle?
        6. **Avslutt med en setning** som svarer på det det ble spurt om.`, navn: "En løsning som kan leses" },
      { eks: D`Løs likningen $\sqrt{x+6}=x$, og bruk piler riktig.`, navn: "Pilene avslører falske løsninger", los: [
        D`$\sqrt{x+6}=x\Rightarrow x+6=x^2$. Pila går bare én vei, for når vi kvadrerer, kan en gal likning bli sann: $-2\neq 2$, men $(-2)^2=2^2$.`,
        D`$x+6=x^2\Leftrightarrow x^2-x-6=0\Leftrightarrow x=3$ eller $x=-2$.`,
        D`Så langt vet vi: *Hvis* $x$ er en løsning, er $x$ enten 3 eller $-2$. Vi vet ikke at de *er* løsninger. Derfor må vi prøve.`,
        D`$x=3$: $\sqrt{9}=3$ stemmer. $x=-2$: $\sqrt{4}=2\neq -2$ stemmer ikke. Løsningen er $x=3$.`] },
      D`Slik er det med alle likninger der du har brukt en $\Rightarrow$ underveis: Du må sette prøve. Har du bare brukt $\Leftrightarrow$, trenger du det egentlig ikke. Når du ganger med en nevner som kan være null, eller bruker en logaritmeregel som krever positive tall, er pila også bare enveis.

      ### Et resonnement kan være riktig og likevel overraske
      Tre venner skal velge ett spill blant A, B og C. De rangerer spillene slik:`,
      { tab: [["", "Best", "Nest best", "Dårligst"], ["Person 1", "A", "B", "C"], ["Person 2", "B", "C", "A"], ["Person 3", "C", "A", "B"]], t: "Tre personer, tre meninger" },
      D`Person 1 og 3 setter A foran B, så et flertall foretrekker A framfor B. Person 1 og 2 setter B foran C. Da må vel flertallet foretrekke A framfor C? Nei. Person 2 og 3 setter C foran A. Uansett hvilket spill de velger, er det et flertall som heller ville hatt et annet.

      Vi er vant til at $a>b$ og $b>c$ gir $a>c$. For tall er det alltid sant. For flertall er det ikke det, og tabellen er moteksemplet. Franskmannen Condorcet skrev om dette i 1785. Det betyr ikke at avstemninger er meningsløse, men at *regelen* for hvordan man stemmer, kan avgjøre hva som vinner. Den som får bestemme rekkefølgen i en runde med to og to forslag, har mer makt enn det ser ut til.`,
      { tenk: "Person 1 leder møtet og vil helst ha A. Hvilke to spill bør stemmes over først?", svar: "B mot C. Der vinner B (person 1 og 2). Så stemmes det over B mot A, og der vinner A (person 1 og 3). Startet de med A mot B, ville A vunnet og så tapt mot C." }
    ], oppg: [
      { grad: 1, sp: D`Finn tre ting som bør rettes i denne løsningen: «$f(x)=x^2-4x=2x-4=0$, $x=2=-4$. Bunnpunkt.»`, svar: D`Skriv $f'(x)=2x-4$ på egen linje. $x=2$ og $f(2)=-4$ er to ulike opplysninger. Begrunn at det er et bunnpunkt ($f''(x)=2>0$). Punktet er $(2, -4)$.` },
      { grad: 2, sp: UTEN + D`Løs $\sqrt{2x+3}=x$, og skriv riktig pil mellom hver linje.`, svar: D`$\Rightarrow 2x+3=x^2\Leftrightarrow x=3$ eller $x=-1$. Prøve: $\sqrt{9}=3$ stemmer, $\sqrt{1}\neq -1$. $x=3$` },
      { grad: 3, sp: D`Hva er galt her? «La $a=b$. Da er $a^2=ab$, så $a^2-b^2=ab-b^2$. Altså $(a-b)(a+b)=b(a-b)$, og $a+b=b$. Med $a=b=1$ får vi $2=1$.»`, svar: D`Når $a=b$, er $a-b=0$, og da kan man ikke dele på $a-b$. Riktig er $(a-b)(a+b)=b(a-b)\Leftarrow a+b=b$, ikke motsatt vei.` },
      { grad: 3, sp: D`Skriv en fullstendig løsning, slik at en i klassen kan følge den: Et gartneri har faste kostnader på 900 kr og 30 kr per plante, og selger $x=200-2p$ planter når prisen er $p$ kr. Hvilken pris gir størst overskudd?`, svar: D`La $p$ være prisen i kroner. $O(p)=(p-30)(200-2p)-900=-2p^2+260p-6900$. $O'(p)=-4p+260=0$ gir $p=65$. $O''(p)=-4<0$, så $O$ er størst der. Med prisen 65 kr selges $200-130=70$ planter, og overskuddet er $35\cdot 70-900=1\,550$ kr.` },
      { grad: 4, sp: "Tre partier skal velge mellom budsjettene A, B og C. Parti 1 (40 seter) rangerer A, B, C. Parti 2 (35 seter) rangerer B, C, A. Parti 3 (25 seter) rangerer C, A, B. Det kreves flertall av 100 seter. Hvem vinner hvis man stemmer over B og C først, og så vinneren mot A? Hva hvis man begynner med A og B? Hva kan du slutte?", svar: "B mot C: 75 mot 25, B vinner. A mot B: 65 mot 35, A vinner. Begynner man med A mot B, vinner A (65), og så taper A mot C (40 mot 60). Rekkefølgen avgjør utfallet. Man kan ikke slutte at noen har jukset, bare at flertallet ikke har én mening." },
      { grad: 5, sp: D`Et oddetall av personer rangerer A, B og C. Forklar at Condorcets sirkel ikke kan oppstå hvis det finnes et alternativ som *ingen* setter sist.`, svar: D`La B være alternativet ingen setter sist. Da er hver persons sisteplass A eller C. Er det sirkel med A foran B, B foran C og C foran A, foretrekker et flertall A framfor B. Hver av dem har A først, for B er ikke sist, og altså C sist. Da har et flertall A foran C, og det strider mot at et flertall har C foran A. Den andre sirkelen (C foran B, B foran A, A foran C) går på samme måte.` }
    ] },
/* ---------------------------------------------------------------- 9D */
  { navn: "Test deg selv", km: "KM3135", inn: [
      D`Resonnement er ikke et eget emne som du er ferdig med når kapitlet er slutt. Alt du har lært hittil, er setninger av typen «hvis …, så …», og de fleste feil kommer av at man glemmer det som står etter «hvis». Her er noen av dem samlet. Dekk til den høyre kolonnen, og prøv å huske forutsetningen.`,
      { tab: [["Setning", "Forutsetning"], [D`$\lg(ab)=\lg(a)+\lg(b)$`, D`$a>0$ og $b>0$`], [D`$f$ deriverbar i $a\Rightarrow f$ kontinuerlig i $a$`, "ingen, men den omvendte er gal"], [D`$f$ skifter fortegn i $[a, b]\Rightarrow f$ har et nullpunkt der`, D`$f$ er kontinuerlig`], [D`$f'$ skifter fortegn i $a\Rightarrow$ topp eller bunn`, D`$f$ er kontinuerlig i $a$`], [D`$f'(a)=0$ og $f''(a)>0\Rightarrow$ bunnpunkt`, "to krav, begge må være oppfylt"], [D`$P(A\cup B)=P(A)+P(B)$`, "A og B kan ikke skje samtidig"]], t: "Hvis er det viktigste ordet" },
      { eks: D`Vis at en bedrift med kostnaden $K(x)=ax^2+bx+c$, der $a, b, c>0$, har lavest enhetskostnad akkurat der enhetskostnaden er lik grensekostnaden.`, navn: "Et bevis med innhold", los: [
        D`La $E(x)=\frac{K(x)}{x}$ være enhetskostnaden for $x>0$.`,
        D`Kvotientregelen gir $E'(x)=\frac{K'(x)\cdot x-K(x)}{x^2}$.`,
        D`Siden $x^2>0$, er $E'(x)=0\Leftrightarrow K'(x)\cdot x=K(x)\Leftrightarrow K'(x)=\frac{K(x)}{x}=E(x)$.`,
        D`Er punktet et minimum? $E(x)=ax+b+\frac{c}{x}$ og $E''(x)=\frac{2c}{x^3}>0$ for $x>0$. Grafen krummer oppover overalt, så det eneste stasjonære punktet er et minimum.`,
        D`Det finnes også: $E'(x)=a-\frac{c}{x^2}=0$ gir $x=\sqrt{\frac{c}{a}}$. Dermed er påstanden bevist for *alle* slike bedrifter på én gang.`] },
      D`Sammenlign med kapittel 7, der du fant dette for ett bestemt selskap om gangen. Beviset er ikke lengre enn eksemplet. Det er hele poenget med bokstaver: De lar deg gjøre arbeidet én gang og bruke det mange ganger. Se også hvor forutsetningene kom inn. At $x$ er positiv, brukte vi to steder: $x^2$ er ikke null, så vi kunne gange med den, og $x^3$ er positiv, så $E''$ er det også. At $c$ er positiv, brukte vi til slutt. En bedrift uten faste kostnader ($c=0$) har ikke noe minimum, for der er $E(x)=ax+b$, og den blir lavere jo mindre bedriften lager.

      Når du har skrevet et bevis, bør du lete etter hver forutsetning og spørre hvor den ble brukt. Finner du ikke stedet, er det enten en unødvendig forutsetning eller et hull i beviset. Det siste er vanligst.

      ### Når noen vil overbevise deg
      Du kommer ikke til å føre mange bevis etter videregående. Derimot kommer du til å møte tusenvis av argumenter. De fleste er ikke bevis, og de later sjelden som. Det er i orden. Men tre spørsmål er alltid nyttige:

      - **Hva er påstanden, helt nøyaktig?** «Alle», «noen» eller «som oftest»?
      - **Hvilken vei går pila?** Er det vist at $P$ fører til $Q$, eller bare at $Q$ ofte kommer sammen med $P$?
      - **Hva ville vært et moteksempel?** Kan ikke den som påstår noe, svare på det, er påstanden kanskje så løs at den ikke sier noe.

      Det siste spørsmålet er det beste. Still det til deg selv også.

      Ylva hengte avtalen opp igjen. Hun tok fram en penn, tenkte seg om og la den ned. «Du kunne skrevet det til», sa Kasim. «Nei», sa hun. «Det er to underskrifter på den. Da kan ikke den ene rette på den alene.»`
    ], oppg: [
      { grad: 1, sp: D`Sann eller gal? a) $x>5\Rightarrow x>3$   b) $x>3\Rightarrow x>5$   c) $x^2=x\Leftrightarrow x=1$`, svar: svar("Sann", D`Gal ($x=4$)`, D`Gal ($x=0$ passer også)`) },
      { grad: 2, sp: "En lege sier: «Har du sykdommen, får du feber.» Kasim har feber. Hva kan han slutte? Hva kunne han sluttet hvis han ikke hadde feber?", svar: "Ingenting sikkert, for feber kan ha andre årsaker (den omvendte påstanden er ikke gitt). Uten feber: Da har han ikke sykdommen (den kontrapositive)." },
      { grad: 3, sp: D`Bevis at produktet av to oddetall er et oddetall. Bruk det til å forklare hvorfor et partall aldri kan skrives som et produkt av bare oddetall.`, svar: D`$(2m+1)(2n+1)=2(2mn+m+n)+1$, som er et oddetall. Ganger man inn flere oddetall, forblir produktet et oddetall hver gang. Altså kan det aldri bli et partall.` },
      { grad: 3, sp: D`I kapittel 5 lærte du at $(u\cdot v)'\neq u'\cdot v'$. Finn to ulike funksjoner $u$ og $v$ som er et moteksempel, og finn så ett par der det tilfeldigvis stemmer.`, svar: D`$u=x$, $v=x$: $(x^2)'=2x$, men $1\cdot 1=1$. Stemmer: for eksempel når begge er konstante, for da er begge sider 0.` },
      { grad: 4, sp: D`Påstand: «Vokser $f$ for alle $x$, er $f'(x)>0$ for alle $x$.» Er den sann? Hva med den omvendte?`, svar: D`Gal. $f(x)=x^3$ vokser hele veien, men $f'(0)=0$. Den omvendte er sann: Er $f'(x)>0$ for alle $x$, vokser $f$.` },
      { grad: 5, sp: D`La $n$ være et helt tall med $n\geq 2$. I en gruppe på $n$ personer har alle hilst på noen av de andre (ingen hilser på seg selv, og en hilsen gjelder begge veier). Bevis at minst to har hilst på like mange. Tips: Hvor mange kan hver person ha hilst på?`, svar: D`Hver har hilst på 0, 1, …, $n-1$ personer. Det er $n$ muligheter for $n$ personer. Har ingen hilst på like mange, må alle tallene være brukt, også 0 og $n-1$. Men den som har hilst på $n-1$, har hilst på alle, også på den som har hilst på 0. Det er en selvmotsigelse. Altså har minst to samme antall.` }
    ] }
  ],
  sam: [
    D`$[a, b\rangle$ har med $a$, men ikke $b$. $\cap$ er «og», $\cup$ er «minst én av», $\overline{A}$ er «ikke $A$».`,
    D`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$`,
    D`$P\Rightarrow Q$ sier det samme som «ikke $Q\Rightarrow$ ikke $P$», men *ikke* det samme som $Q\Rightarrow P$. Gjelder begge veier, skriver vi $\Leftrightarrow$.`,
    "Ett moteksempel er nok til å felle en påstand om alle. Mange eksempler er ikke et bevis.",
    "Tre bevismetoder: direkte, kontrapositivt og ved selvmotsigelse.",
    "En god løsning forklarer bokstavene, har én sann påstand per linje, begrunner overgangene og slutter med en setning."
  ],
  samf: F.svg(460, 150, [["Direkte", "gronn", ["P", "⇒ … ⇒", "Q"], "Start med det du vet."], ["Kontrapositivt", "bla", ["ikke Q", "⇒ … ⇒", "ikke P"], "Snu, og si «ikke»."], ["Selvmotsigelse", "oransje", ["P og ikke Q", "⇒ … ⇒", "umulig"], "Anta at det er galt."]].map(([n, f, l, t], i) => { const x = 6 + i * 152; return `<rect x="${x}" y="6" width="144" height="138" rx="6" fill="${FARGE[f]}" fill-opacity=".14" stroke="${FARGE[f]}" stroke-width="2.4"/>` + F.tx(x + 72, 30, n, { s: 16 }) + l.map((q, j) => F.tx(x + 72, 60 + j * 22, q, { s: 15.5, v: 600 })).join("") + F.tx(x + 72, 133, t, { s: 12.5, v: 600 }); }).join(""), { alt: "Tre bevismetoder", maks: 520 })
}
])];
}
