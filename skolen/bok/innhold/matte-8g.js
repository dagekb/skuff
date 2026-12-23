/* Matte 8, kapittel 7: Ulikheter. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Ulikheter", laer: [
    "Lese, skrive og tegne ulikheter",
    "Løse ulikheter på flere måter",
    "Forklare hvorfor tegnet noen ganger må snu",
    "Bruke ulikheter til å finne ut hva som er mulig"],
  inn: [D`Avtalen med kommunen er full av grenser. *Høyst* 120 personer i hallen. Kontingent på *høyst* 120 kr. *Høyst* seks utleiekvelder. Og i budsjettet må inntektene være *minst* like store som utgiftene.

    Ingen av dem sier nøyaktig hva tallet skal være. De sier hva som er lov. Til slikt er ikke likhetstegnet nok.`],
  del: [
/* ---------------------------------------------------------------- 7A */
  { navn: "Hva en ulikhet sier", ferd: ["m8-ulikhet"], antall: [1, 1, 1, 0, 0], inn: [
      D`La $p$ være antall personer i hallen. At det høyst kan være 120, skriver vi $p\leq 120$. Det er en **ulikhet**. Den er sann for 120, for 87 og for 3, men ikke for 121. Mens en likning som regel har én løsning, har en ulikhet vanligvis svært mange.`,
      { tab: [["Tegn", "Leses", "Vanlige ord"], [D`$x<8$`, "x er mindre enn 8", "under, færre enn"], [D`$x>8$`, "x er større enn 8", "over, mer enn"], [D`$x\leq 8$`, "x er mindre enn eller lik 8", "høyst, maks, inntil"], [D`$x\geq 8$`, "x er større enn eller lik 8", "minst, fra og med"]], t: "Den åpne siden av tegnet vender mot det største. Streken under betyr «eller lik»." },
      D`Alle løsningene får plass på en tallinje. En **fylt** prikk viser at grensen er med. En **åpen** ring viser at den ikke er med. Pilen viser at løsningene fortsetter i det uendelige.`,
      { rad: [{ f: intervall(-3, 5, [[2, null, false, false]], { b: 300 }), t: D`$x>2$` }, { f: intervall(-3, 5, [[null, 1, false, true]], { b: 300 }), t: D`$x\leq 1$` }] },
      D`For å sjekke om et tall er en løsning, setter du det inn og ser om det som står der, er *sant*. $2x+3>11$: For $x=4$ blir det $11>11$. Det er usant, så 4 er ikke en løsning. For $x=5$ blir det $13>11$, og det er sant.`,
      { eks: D`Hvilke av tallene $-3$, 0, 2 og 4 er løsninger av $5-2x\leq 1$?`, los: [
        D`$x=-3$: $5+6=11$. $11\leq 1$ er usant.`,
        D`$x=0$: $5\leq 1$ er usant.`,
        D`$x=2$: $5-4=1$. $1\leq 1$ er sant, fordi streken under tegnet tar med likhet.`,
        D`$x=4$: $5-8=-3$. $-3\leq 1$ er sant. Løsningene er altså 2 og 4.`] },
      { feil: D`Du må være minst 15 år: $x\leq 15$.`, rett: D`«Minst» høres ut som noe lite, men betyr 15 *eller mer*: $x\geq 15$. Er du i tvil, prøver du et tall du vet svaret på. En som er 40, er gammel nok, og $40\geq 15$ er sant.` },
      D`### To grenser samtidig
      Skal hallen brukes til dansekurs, må det være minst 8 deltakere, men færre enn 25 for at det ikke skal bli trangt. Da skriver vi begge grensene i samme linje: $8\leq d<25$. Det leses fra midten og ut: $d$ er minst 8, og mindre enn 25.`,
      { f: intervall(0, 30, [[8, 25, true, false]], { steg: 5 }), t: D`$8\leq d<25$. Åtte er med, tjuefem er ikke med.` },
      { eks: D`Et tall $x$ er rundet av til 40, til nærmeste tier. Hva kan $x$ ha vært?`, los: [
        D`Det minste tallet som rundes opp til 40, er 35. Det skal være med.`,
        D`44, 44,9 og 44,99 rundes ned til 40, men 45 rundes opp til 50. Grensen 45 er altså ikke med.`,
        D`$35\leq x<45$. Er $x$ et helt tall, er det største mulige 44. Er det et desimaltall, finnes det ikke noe største tall, for du kan alltid legge på en nier til.`] },
      { tenk: D`Alle tallene på stolpen er mellom 0 og 9678. I kapittel 2 fant Marte ut at det finnes $2^{14}$ ulike rader. Skriv det som en ulikhet for et tall $n$ på stolpen, hvis tallene er numre på rader og vi begynner å telle på 0.`, svar: D`$0\leq n<2^{14}$, altså $0\leq n\leq 16\,383$. Alle de elleve tallene passer. Det beviser ingenting, men det ville vært nok med ett tall på 17 000 for å motbevise ideen.` }
    ], oppg: [
      O(1, abc(D`Skriv som en ulikhet.`, "$x$ er mindre enn 7", "Du må være minst 18 år gammel ($a$)", "Det er plass til høyst 5 personer i bilen ($p$)"), svar("$x<7$", D`$a\geq 18$`, D`$p\leq 5$`)),
      O(1, abc(D`Er 4 en løsning?`, "$x+3<8$", D`$2x\geq 8$`, "$10-x>6$"), svar("Ja, $7<8$.", D`Ja, $8\geq 8$.`, "Nei, $6>6$ er usant.")),
      O(2, D`Skriv ulikheten som hører til hver tallinje.`, D`Øverst: $x>-1$. Nederst: $x\leq 3$.`, { f: intervall(-5, 5, [[-1, null, false, false]], { b: 320 }) + intervall(-5, 5, [[null, 3, false, true]], { b: 320 }) }),
      O(2, D`Hvilke hele tall er løsninger av $-2<x\leq 3$?`, D`$-1$, 0, 1, 2 og 3`),
      O(3, D`En heis tåler høyst 630 kg. Vi regner 75 kg per person. Skriv en ulikhet for antall personer $n$, og finn hvor mange det er plass til.`, D`$75n\leq 630$. $8\cdot 75=600$ og $9\cdot 75=675$, så det er plass til 8.`),
      O(3, D`På skiltet ved en berg-og-dal-bane står det: «Du må være minst 150 cm, og ikke høyere enn 195 cm.» Skriv det som én ulikhet, og tegn den på en tallinje.`, D`$150\leq h\leq 195$. Begge endepunktene er fylte.`),
      O(4, abc(D`Er dette sant for alle tall $x$? Begrunn, eller finn et moteksempel.`, "$x+1>x$", D`$x^2\geq 0$`, "$x^2>x$"), svar("Ja. Et tall pluss 1 er alltid større enn tallet.", "Ja. Et tall ganger seg selv er aldri negativt, for to negative gir pluss.", D`Nei. For $x=\frac{1}{2}$ er $x^2=\frac{1}{4}$, som er mindre. Også $x=0$ og $x=1$ er moteksempler.`)),
      O(4, D`En lengde er målt til 2,4 m, rundet av til én desimal. Skriv med en ulikhet hva lengden egentlig kan være. Hvor mye kan summen av ti slike planker avvike fra 24 m?`, D`$2,35\leq l<2,45$. Hver planke kan være opptil 5 cm feil, så ti planker kan til sammen være opptil 0,5 m kortere eller nesten 0,5 m lengre.`),
      O(5, D`Lag tre ulikheter som hver har nøyaktig fire hele tall som løsning. Den ene skal bruke tegnet $<$ på begge sider, den andre $\leq$ på begge sider, og den tredje ett av hvert.`, D`For eksempel $2<x<7$ (3, 4, 5, 6), $\;3\leq x\leq 6$ og $2<x\leq 6$. De tre beskriver de samme hele tallene.`),
      O(5, D`Nora tenker på et helt tall. Det dobbelte av tallet er mer enn 15. Tallet er høyst 10. Det er ikke delelig med 2. Hvilket tall er det? Lag en lignende gåte der det finnes nøyaktig ett svar, og bruk så få opplysninger som mulig.`, D`$2x>15$ gir 8 eller mer, så tallet er 8, 9 eller 10. Bare 9 er oddetall. Kontroller gåten din ved å skrive opp alle tallene som passer etter hver opplysning.`)
    ] },
/* ---------------------------------------------------------------- 7B */
  { navn: "Å løse ulikheter", ferd: ["m8-ulikhet-los"], antall: [1, 0, 1, 0, 1], inn: [
      D`Et korps har 1500 kr og vil leie hallen så lenge som mulig. Prisen må være høyst 1500:

      $$250t+400\leq 1500$$

      En ulikhet er en vekt som ikke er i balanse. Den ene skåla henger lavest. Tar du bort like mye fra begge, henger den samme skåla fortsatt lavest. Derfor kan vi legge til og trekke fra på begge sider, akkurat som i en likning. Å dele begge sider på et positivt tall går også bra.`,
      { f: F.steg([[D`250t+400\leq 1500`], [D`250t\leq 1100`, "trekk fra 400"], [D`t\leq 4,4`, "del på 250"]]) },
      D`Korpset kan leie i høyst 4,4 timer, altså 4 timer og 24 minutter. I tillegg må $t$ være større enn 0. Det sier ikke ulikheten noe om, men det gjør situasjonen.

      ### Når tegnet må snu
      Ta en ulikhet som helt sikkert er sann: $2<5$. Gang begge sider med $-1$. Da får du $-2$ og $-5$. Men $-2$ er *større* enn $-5$, for det ligger lenger til høyre på tallinja.`,
      { f: linje(-6, 6, { merk: [[2, "bla", "2"], [5, "oransje", "5"], [-2, "bla", "−2"], [-5, "oransje", "−5"]], hopp: [[2, -2, "", "bla"], [5, -5, "", "oransje"]], b: 520, alt: "Tallinje der 2 speiles til minus 2 og 5 til minus 5" }), t: "Å gange med −1 speiler tallinja om null. Det som lå til venstre, havner til høyre." },
      { regel: D`Du kan legge til, trekke fra, og gange med eller dele på et **positivt** tall på begge sider uten at tegnet endres.

        Ganger du med eller deler på et **negativt** tall, må ulikhetstegnet **snu**.`, navn: "Å løse ulikheter" },
      { eks: D`Løs ulikheten $10-2x<4$ på to måter.`, los: [
        D`**Dele på et negativt tall.** Trekk fra 10: $-2x<-6$. Del på $-2$, og snu tegnet: $x>3$.`,
        D`**Unngå det negative.** Legg til $2x$ på begge sider: $10<4+2x$. Trekk fra 4: $6<2x$. Del på 2: $3<x$. Det er det samme som $x>3$.`,
        D`**Kontroll:** Prøv et tall som skal passe, for eksempel 5: $10-10=0$, og $0<4$ er sant. Prøv et som ikke skal passe, for eksempel 0: $10<4$ er usant.`] },
      D`Den andre måten er litt lengre, men du slipper å huske regelen. Mange foretrekker den når det er lett å gjøre feil.

      ### En tredje strategi: finn grensen først
      Du kan også løse likningen i stedet, og så finne ut hvilken side løsningene ligger på. For $5x-8\geq 2x+7$ løser du $5x-8=2x+7$, som gir $3x=15$ og $x=5$. Det er grensen. Prøv så ett tall på hver side: $x=6$ gir $22\geq 19$, som er sant. $x=4$ gir $12\geq 15$, som er usant. Altså er $x\geq 5$.

      Denne strategien virker også når du ser på en graf eller en tabell, og den er en god kontroll på de to andre.`,
      { eks: D`I et klatresenter koster ett besøk 55 kr. Et månedskort koster 480 kr. Når lønner månedskortet seg?`, los: [
        D`La $x$ være antall besøk i måneden. Kortet lønner seg når enkeltbesøkene koster mer: $55x>480$.`,
        D`$x>8,72…$`,
        D`Antall besøk er et helt tall, så kortet lønner seg fra og med 9 besøk. Kontroll: 8 besøk koster 440 kr, og 9 koster 495 kr.`] },
      { feil: D`$-4x\leq 12$, altså $x\leq -3$.`, rett: D`Vi delte på $-4$, så tegnet må snu: $x\geq -3$. Prøv med 0: $-4\cdot 0=0$, og $0\leq 12$ er sant. Da *må* 0 være med i løsningen, og det er det bare i $x\geq -3$.` }
    ], oppg: [
      O(1, abc(D`Løs ulikhetene.`, "$x+6<10$", D`$3x\geq 21$`, D`$x-4\leq -1$`), svar("$x<4$", D`$x\geq 7$`, D`$x\leq 3$`)),
      O(1, D`Løs $5x+3<38$. Skriv ett tall som passer, og ett som ikke passer.`, D`$x<7$. For eksempel passer 6, mens 7 ikke passer.`),
      O(2, abc(D`Løs ulikhetene. Pass på fortegnene.`, "$-2x<8$", D`$9-x\geq 4$`, D`$\frac{x}{3}>2$`), svar("$x>-4$", D`$x\leq 5$`, "$x>6$")),
      O(2, D`Et badeland tar 140 kr for en dagsbillett. Et sesongkort koster 900 kr. Hvor mange besøk må til før kortet lønner seg?`, D`$140x>900$ gir $x>6,43$. Fra og med 7 besøk.`),
      O(3, D`Løs ulikheten $3(x-2)>x+4$, og vis løsningen på en tallinje.`, D`$3x-6>x+4$ gir $2x>10$ og $x>5$. Åpen ring på 5 og pil mot høyre.`),
      O(3, D`Løs $20-3x\geq 5$ både ved å dele på et negativt tall og ved å flytte $x$-leddet. Hvilken måte liker du best, og hvorfor?`, D`$-3x\geq -15$ gir $x\leq 5$. Eller $20\geq 5+3x$, $15\geq 3x$ og $5\geq x$. Svaret er det samme. Begrunnelsen er din egen.`),
      O(4, D`Etter tre prøver har Tuva fått 62, 71 og 68 av 100 poeng. Hva må hun få på den fjerde for at gjennomsnittet skal bli minst 70? Kan gjennomsnittet bli 76?`, D`$\frac{201+x}{4}\geq 70$ gir $x\geq 79$. For 76 trengs $x\geq 103$, og det er umulig.`),
      O(4, D`En elev løser $2x+1<x+4$ ved å prøve $x=0$, $x=1$ og $x=2$. Alle passer, og hen skriver: «Løsningen er 0, 1 og 2.» Forklar hva som mangler, og løs ulikheten.`, D`$x<3$. Alle tall under 3 er løsninger, også $-50$, 1,5 og 2,99. Eleven har bare funnet tre av uendelig mange.`),
      O(5, D`For hvilke hele tall $n$ gjelder begge disse samtidig: $\;2n+5<3n-2$ og $3n-2\leq 2n+10$?`, D`Den første gir $n>7$, og den andre $n\leq 12$. Tallene er 8, 9, 10, 11 og 12.`),
      O(5, D`Hva er galt med denne løsningen? «$\frac{6}{x}>2$. Vi ganger begge sider med $x$ og får $6>2x$, altså $x<3$.» Prøv med $x=-1$, og finn den riktige løsningen.`, D`For $x=-1$ er $\frac{6}{x}=-6$, og det er ikke større enn 2. Når $x$ er negativ, må tegnet snu når vi ganger med $x$. Negative $x$ gir uansett en negativ brøk, så bare positive tall kan passe. Løsningen er $0<x<3$.`)
    ] },
/* ---------------------------------------------------------------- 7C */
  { navn: "Test deg selv", km: "KM13305 KM13301", inn: [
      D`### Konserten
      En lørdag i uke 20 skal tre band spille i hallen midt på dagen. Bandene skal ha 2400 kr til sammen, og leie av lydanlegg koster 1800 kr. Billetten er satt til 60 kr. Overskuddet skal gå til nye mikrofoner, og gjengen vil helst slippe underskudd.`,
      { eks: D`Hvor mange billetter må de selge for at konserten ikke skal gå med tap, og hvor mange kan de selge?`, los: [
        D`La $x$ være antall solgte billetter. Inntektene må være minst like store som utgiftene: $60x\geq 2400+1800$.`,
        D`$60x\geq 4200$ gir $x\geq 70$.`,
        D`I hallen er det lov med høyst 120 personer. Tre band har til sammen 13 medlemmer, og de fire i gjengen skal også være der. Det blir plass til høyst $120-13-4=103$ gjester.`,
        D`Altså er $70\leq x\leq 103$. Innenfor de grensene kan de selge så mange de vil, og overskuddet blir $60x-4200$ kr.`] },
      { f: intervall(60, 120, [[70, 103, true, true]], { steg: 10 }), t: "Alle antall billetter som er både lovlige og lønnsomme." },
      D`De selger 85. Overskuddet blir $60\cdot 85-4200=900$ kr, og hallen er full av lyd. I pausen går Jonatan ut for å få luft. Det er sol og nysnø, og han må holde hånda over øynene. Da han går inn igjen, er det som å gå ned i en kjeller. 48 lamper brenner over hodet på dem, klokka ett på dagen.

      «Dette er rart», sier han til Runa. Hun hører ikke hva han sier.

      ### Når du er usikker på hvilken vei
      Den vanligste feilen med ulikheter er ikke regningen, men at tegnet peker feil vei. Kontrollen er den samme hver gang: Velg et tall som du *vet* skal passe, og sett det inn. Er 200 solgte billetter nok til å dekke utgiftene? Ja. Da må 200 gjøre ulikheten $60x\geq 4200$ sann.

      Velg helst et tall som er lett å regne med. Null er ofte best, for da forsvinner alle leddene med $x$.

      ### Tre strategier
      - **Regne** gjennom ulikheten steg for steg. Det går raskest når du er trygg på når tegnet snur.
      - **Finne grensen** ved å løse likningen, og prøve ett tall på hver side. Det er tryggest når det er mange minustegn.
      - **Prøve og forbedre** når bare hele tall er mulige, og det er få av dem. For konserten kunne de regnet ut overskuddet for 60, 70 og 80 billetter og sett når det ble positivt.

      Uansett strategi er du ikke ferdig før du har spurt om løsningen er *gyldig*. Ulikheten $60x\geq 4200$ sier at en million billetter går fint. Hallen er uenig.`
    ], oppg: [
      O(1, D`Skriv som ulikhet: Et fly kan ta med høyst 23 kg bagasje per person ($b$). Er 23 kg lov?`, D`$b\leq 23$. Ja, for likhet er med.`),
      O(1, abc(D`Løs ulikhetene.`, "$x-9>2$", D`$4x\leq 28$`), svar("$x>11$", D`$x\leq 7$`)),
      O(2, D`Tegn $-4\leq x<1$ på en tallinje, og skriv alle de hele tallene som passer.`, D`Fylt prikk på $-4$ og åpen ring på 1. $-4$, $-3$, $-2$, $-1$ og 0.`),
      O(2, D`Løs $7x+2\geq 4x+20$.`, D`$3x\geq 18$ gir $x\geq 6$.`),
      O(3, D`Løs $8-3x>2(x-1)$.`, D`$8-3x>2x-2$ gir $10>5x$ og $x<2$.`),
      O(3, D`Omkretsen av et rektangel er høyst 50 cm. Lengden er 4 cm mer enn bredden. Hvor bredt kan rektangelet være?`, D`$2b+2(b+4)\leq 50$ gir $4b\leq 42$ og $b\leq 10,5$. Bredden må være større enn 0 og høyst 10,5 cm.`),
      O(4, D`Hva må billettprisen til konserten minst være hvis de regner med 65 gjester, og utgiftene er 4200 kr? Hva sier du til en som foreslår 64 kr?`, D`$65p\geq 4200$ gir $p\geq 64,6$. Med 64 kr får de inn 4160 kr og mangler 40 kr. Prisen må være 65 kr hvis den skal være et helt antall kroner.`),
      O(4, D`Finn feilen, og rett den: $\;5-x<2x-4$, $\;-3x<-9$, $\;x<3$.`, D`Når vi deler på $-3$, snur tegnet: $x>3$. Prøve med $x=0$: $5<-4$ er usant, så 0 kan ikke være med.`),
      O(5, D`Avtalen sier høyst 120 kr i kontingent og høyst 120 personer i hallen. Betyr det at hallen kan ha høyst 120 medlemmer? Skriv det du kommer fram til med ulikheter, og foreslå en ordning som gjør at hallen kan ha 150 medlemmer.`, D`Nei. $p\leq 120$ gjelder dem som er *inne samtidig*, ikke antall medlemmer $m$. $m$ kan være større, så lenge de ikke kommer på en gang. For eksempel kan de telle i døra, eller gi trinnene hver sin kveld.`),
      O(5, D`$a$ og $b$ er to positive tall, og $a<b$. Hva kan du si om $\frac{1}{a}$ og $\frac{1}{b}$? Prøv med flere tall, forklar hvorfor det blir slik, og undersøk om det også gjelder når det ene tallet er negativt.`, D`Når begge er positive, er $\frac{1}{a}>\frac{1}{b}$. Deler du én pizza på færre, blir bitene større. Er $a$ negativ og $b$ positiv, er $\frac{1}{a}$ negativ og derfor mindre enn $\frac{1}{b}$.`)
    ] }
  ],
  sam: [
    D`En ulikhet sier hvilke verdier som er mulige. Den har som regel mange løsninger.`,
    D`«Minst» er $\geq$, og «høyst» er $\leq$. Fylt prikk betyr at grensen er med, og åpen ring at den ikke er det.`,
    D`Løs en ulikhet som en likning, men snu tegnet når du ganger med eller deler på et negativt tall.`,
    D`Å gange med $-1$ speiler tallinja. Derfor snur tegnet.`,
    D`Du kan også løse likningen først, og prøve ett tall på hver side av grensen.`,
    D`Sjekk svaret med et tall du vet skal passe, og husk grensene som situasjonen selv setter.`] }
]];
}
