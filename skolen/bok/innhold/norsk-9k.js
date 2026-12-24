/* Norsk 9, kapittel 11: Dommen (l9-dikt, s9-sjangerlek, s9-skriv). Her leses de siste sidene i romanen.
   Peder sier det aldri rett ut, heller ikke her (bevis I i kapittel 8 bygger på det). Løsningen skal ikke stå i kapittelnavn, figurer, ordliste eller sammendrag.
   Eldre dikt: Henrik Ibsen (1828–1906), «Borte!», Digte 1871. Arne Garborg (1851–1924), «Vond Dag» (første strofe), Haugtussa 1895. */
{
const { nn, sv, da, r9, c9, p9, t9, ark9, aapner9, merk9, boks9, avsn9, brev9, bevis9, ARK9, SV9, ROD9, BLA9, GRO9, OKR9, GRA9, LIL9, SERIF9 } = BOKER["norsk-9"].v;
const ROM5 = `Bare én har spurt meg om jeg gikk rett til Hanna den kvelden, og han hørte ikke etter hva jeg svarte.

Det hang ei lykt på det siste naustet. Der var det le, og der stoppet jeg. Det var bare meninga å stå til det verste hadde gitt seg.

Konvolutten var ikke helt igjen. Alma limte alltid, men lim trenger tid, og den kvelden var det ingen av oss som hadde tid.

Jeg kunne lese. Det var det nye med meg.

Jeg sto der til jeg ikke kjente fingrene. Jeg tenkte på kjøkkenet til Hanna, og på skolen på fastlandet. Jeg tenkte på at hun snart skulle bo i en by med lys i gatene, og at det kom til å bli mørkt i vinduet hennes.

Jeg har aldri eid en penn. Jeg hadde en blyant, den korteste på øya, og den satt bak øret, der den alltid satt.

Alma blandet blekket sitt selv. Hun kjente det igjen hvor som helst. Hun kjente også igjen det som ikke var blekk.

Onsdag var hun hos Hanna. Torsdag kom hun bort til benken min og satte seg. Det hadde hun aldri gjort før. Hun så på støvlene mine en stund.

«Du er et godt bud», sa hun. «Du kommer alltid fram.»

Så gikk hun tilbake til apparatet, og linja var i orden, og hun sendte det som skulle sendes den dagen.

Jeg fikk kort fra henne hver jul til hun døde. Det sto alltid det samme. *Tenk ikke mer på det.* Den som skriver det trettifire ganger, har tenkt på det.

Etterpå reiste jeg til Hanna. Hun var femtitre år og hadde et bilde av en gutt på veggen. Jeg hadde øvd på én setning hele veien. Hun skjenket kaffe og sa at jeg måtte ha noe varmt før jeg gikk ut i været. Det var stille ute. Jeg fikk aldri sagt den.

I stedet har jeg skrevet hundre og sekstifire sider.

Et komma er en dør, sa Hanna da hun lærte meg å lese. Jeg trodde at jeg åpnet den.`;
const TREORD = `Budet sto på trappa og holdt fram telegrammet. Han så på støvlene sine, så da visste jeg det før jeg hadde åpnet. En som ikke vet noe, ser deg i ansiktet.

NILS DØD BEGRAVET TIRSDAG HAN LED IKKE.

Jeg ga gutten et eple, og så lukket jeg døra.

Jeg la papiret på bordet og satte på poteter. Det var fredag. Nils likte dem med skall. Jeg satte fram én tallerken, og så satte jeg fram én til, og så tok jeg den bort igjen og stilte den nederst i bunken.

Mens de kokte, leste jeg det en gang til.

Jeg har solgt fisk i førti år. Jeg vet hva ting koster. Ordene på telegrafen koster også, og skipperen på «Haabet» er den gjerrigste mannen på kysten. Han skrev ikke *kjære*. Han skrev ikke *dessverre*. Han skrev ikke hvor de hadde lagt ham.

Jeg telte. Fire ord fra ham. Tre til.

Søndag gikk jeg til kirke. Jenta fra telegrafen satt på den bakerste benken, som hun pleide. Hun så på hendene sine da jeg kom. Det var blekk på dem.

Jeg tenkte at jeg burde si noe. At det ikke er lov. At en gammel kone tåler mer enn folk tror. At jeg hadde hørt på Nils hoste i to vintre og visste godt hvordan det måtte ha vært.

Jeg satte meg ved siden av henne. Da vi reiste oss til salmen, holdt jeg boka slik at vi begge kunne se.

Papiret lå mellom sidene. Hun så det. Jeg bladde om.`;
const grind = () => ark9(640, 300, r9(0, 0, 640, 300, "#1c2740", 8) + c9(534, 58, 24, "#e9e2c4") + c9(524, 52, 22, "#1c2740") + [[60, 40], [140, 74], [250, 34], [402, 60], [600, 110], [330, 92]].map(([x, y]) => c9(x, y, 1.8, "#cfd6ea")).join("")
  + p9("M0 236Q170 214 330 232T640 224V292Q640 300 632 300H8Q0 300 0 292Z", "#2c3b38")
  + p9("M52 236V126L126 82L200 126V236Z", "#3a4460") + p9("M42 130L126 78L210 130", "none", "#566083", 7) + r9(82, 142, 32, 36, "#f3cf7c", 2) + p9("M98 142V178M82 160H114", "none", "#3a4460", 3) + r9(138, 162, 34, 74, "#f3cf7c", 2) + p9("M138 236L172 236L214 268L110 268Z", "rgba(243,207,124,.28)")
  + [[262, 0], [286, 0], [310, 0], [500, 0], [524, 0], [548, 0], [572, 0], [596, 0], [620, 0]].map(([x]) => r9(x, 182, 9, 60, "#8b94ad", 2)).join("") + r9(256, 196, 76, 7, "#8b94ad", 2) + r9(494, 196, 146, 7, "#8b94ad", 2) + r9(332, 170, 14, 76, "#a9b1c6", 2) + r9(480, 170, 14, 76, "#a9b1c6", 2)
  + p9("M346 184L402 160V252L346 240Z", "none", "#8b94ad", 5) + p9("M364 177V244M383 169V248", "none", "#8b94ad", 5)
  + [[424, 262], [448, 270], [470, 256], [496, 264], [524, 252], [552, 258], [580, 246]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="3.4" fill="#1d2a28" transform="rotate(-14 ${x} ${y})"/>`).join(""), "Natt. Et hus med lys i vinduet og åpen dør. Hagegrinda står på gløtt, og fotspor går bort fra den og ut av bildet.", 540);
const lapper = () => { const L = (x, y, r, f, l) => `<g transform="translate(${x} ${y}) rotate(${r})">` + r9(-46, -18, 92, 36, f, 2, `stroke="#8a8371" stroke-width="1.4"`) + (l ? p9(l, "none", "#4a4a58", 2.4) : "") + `</g>`; const krus = "M-30 2Q-22 -9 -14 2T2 2T18 1T30 -2"; return ark9(640, 256, [[160, BLA9, "frifinnes"], [480, ROD9, "dømmes"]].map(([x, f, t], k) => Array.from({ length: 12 }, (_, i) => L(x - 54 + (i % 2) * 108 + ((i * 7 + k * 3) % 5) * 3 - 6, 40 + Math.floor(i / 2) * 27, ((i * 5 + k * 4) % 9) - 4, i % 3 ? "#fbf7ea" : "#f3ecd6", krus)).join("") + t9(x, 224, "12", { s: 30, v: 700, f }) + t9(x, 248, t, { s: 19, v: 600 })).join("") + L(320, 112, -5, "#fffdf6", "") + t9(320, 158, "Din", { s: 20, v: 700 }), "To hauger med tolv lapper hver, frifinnes og dømmes. Mellom dem ligger en tom lapp som er din.", 540); };

const vei11 = () => { const pil = x => p9(`M${x} 78H${x + 26}M${x + 16} 68L${x + 27} 78L${x + 16} 88`, "none", GRA9, 3), under = (x, a, b, c, f) => t9(x, 190, a, { s: 22, v: 700, f }) + t9(x, 216, b, { s: 18, v: 500 }) + t9(x, 239, c, { s: 18, v: 500 });
  return ark9(640, 250, r9(12, 10, 176, 140, "#1c2740", 6, `stroke="${BLA9}" stroke-width="3"`) + c9(150, 42, 13, "#e9e2c4") + p9("M12 118Q70 106 188 116V144Q188 150 182 150H18Q12 150 12 144Z", "#2f3d33") + p9("M34 128V82M48 128V82M62 128V82M28 94H68M28 112H68M122 128V82M136 128V82M150 128V82M164 128V82M116 94H170M116 112H170M72 130V76M112 128V76M72 92L98 82V124L72 118M85 87V121", "none", "#b8c0cf", 4) + pil(196)
    + r9(232, 10, 176, 140, ARK9, 6, `stroke="#cdc3a6" stroke-width="3"`) + r9(248, 90, 112, 17, "#f0cf7a", 3) + p9("M252 34H372M252 56H346M252 77H366M252 98H354M252 119H338", "none", "#6b6250", 4.5) + `<circle cx="352" cy="98" r="27" fill="none" stroke="${OKR9}" stroke-width="6"/>` + p9("M372 118L392 138", "none", OKR9, 9) + pil(416)
    + p9("M460 10H620Q628 10 628 18V108Q628 116 620 116H530L498 148V116H460Q452 116 452 108V18Q452 10 460 10Z", `color-mix(in srgb,${ROD9} 16%,var(--kort))`, ROD9, 3) + t9(540, 56, "«Det handler", { s: 20 }) + t9(540, 82, "om …»", { s: 20 })
    + under(100, "Motivet", "det du kan", "ta bilde av", BLA9) + under(320, "Sporet", "stedet der", "diktet snur", OKR9) + under(540, "Temaet", "det du må", "sette ord på", ROD9), "Fra motiv til tema i tre steg. Motivet er det du kan ta bilde av, her ei åpen grind om natta. Sporet er stedet der diktet snur. Temaet er det du må sette ord på.", 560); };
const runder = () => ark9(640, 236, [["1  Innhold", "Svarer teksten på oppgaven?", 628, GRO9], ["2  Oppbygning", "Bygger avsnittene på hverandre?", 556, BLA9], ["3  Setninger", "Er de klare, og ulike nok?", 484, OKR9], ["4  Rettskriving", "Stemmer hvert ord?", 412, ROD9]].map(([a, b, w, f], i) => r9(6, 4 + i * 58, w, 50, `color-mix(in srgb,${f} 16%,var(--kort))`, 6, `stroke="${f}" stroke-width="2.4"`) + t9(24, 36 + i * 58, a, { s: 20, a: "start", v: 700 }) + t9(200, 36 + i * 58, b, { s: 18, a: "start", v: 500 })).join(""), "Fire runder når du retter, fra stort til smått: innhold, oppbygning, setninger og rettskriving.", 520);
BOKER["norsk-9"].mer = [...(BOKER["norsk-9"].mer || []), () => [{ navn: "Dommen", f: aapner9(11), laer: ["å tolke dikt fra ulike tider ved å gå fra motiv til tema", "å leke med sjangrer og bryte dem med vilje", "å skrive en lengre tekst fra bestilling til ferdig utgave", "å begrunne en avgjørelse"],
  inn: [`Den siste torsdagen lå det en liten haug på kateteret: 26 binders. Ingunn hadde tatt dem av selv før timen.

«Dere kan bla om når dere har levert», sa hun. «Ikke før.»

Leveringen var *én egen tekst om saken*. Det kunne være hva som helst: et dikt, en novelle, en drøfting, en bruksanvisning. Eneste krav var at den skulle vise hva du mener nå, før du vet mer.

«Hvorfor det?» spurte Ylva.

«Fordi du aldri kommer til å vite så lite igjen.»

Dette kapitlet følger samme rekkefølge. Først dikt, så sjangerlek, så din egen tekst. Deretter de siste sidene.`],
  del: [
    { navn: "Fra motiv til tema", ferd: ["l9-dikt"], km: "KM14193 KM14197", inn: [
      `Henrik Ibsen er mest kjent for skuespillene, men han skrev også dikt. Dette kom i samlingen *Digte* i 1871. *Nys* betyr «nylig», og *berused* er «beruset».`,
      { les: "Borte!", av: "Henrik Ibsen, Digte, 1871", dikt: true, tekst: `De sidste gæster
vi fulgte til grinden;
farvellets rester
tog nattevinden.

I tifold øde
lå haven og huset,
hvor toner søde
mig nys berused.

Det var en fest kun,
før natten den sorte;
hun var en gæst kun, –
og nu er hun borte.` },
      { f: grind(), t: "Motivet i «Borte!» kan tegnes. Temaet må du sette ord på." },
      `### Les tre ganger

**Første gang: stemningen.** Hvordan er det i dette huset? Tomt, mørkt, og stillere enn før festen. *Tifold øde* er ti ganger så øde. Det er ikke bare tomt. Det er tomt *etter* noe.

**Andre gang: bildene.** Vinden tar «farvellets rester», som om ordene var papir som lå igjen på gårdsplassen. Musikken har gjort jeget beruset. Så kommer den svarte natta.

**Tredje gang: formen.** Linjene er korte og rimer annenhver gang (*gæster, rester, grinden, nattevinden*). Diktet er like fort over som festen. Og se på den siste strofen: Der begynner *hun*. Hun er ikke nevnt før, bare «de sidste gæster». Først når alle er borte, skjønner vi hvem det handler om. Det gjør kanskje jeget også.

- **Motivet** er det du kunne ha tatt bilde av: noen følger gjester til grinda om natta.
- **Temaet** er det du måtte brukt ord for å forklare: savnet etter en du ikke rakk å si noe til.

### To par briller

Et gammelt dikt må leses to ganger på en annen måte også: Hva betydde det **da**, og hva sier det **nå**? I 1871 kunne en som reiste, bli borte for godt. Telefonen var ikke oppfunnet. I dag kan du følge gjesten på et kart mens hen går hjem. Likevel er det mange som vet hvordan det er å stå igjen ved grinda og komme på hva man skulle ha sagt.

Slik er det også med dette. **Arne Garborg** ga ut *Haugtussa* i 1895. Veslemøy venter på Jon, som har lovet å komme på søndag. Diktet heter «Vond Dag», og dette er den første strofen. *Trufast* er «trofast», *attunder* er «inn under», og *eismal* er «alene»:`,
      { les: "Fra «Vond Dag»", av: "Arne Garborg, Haugtussa, 1895", dikt: true, tekst: nn(`Ho reknar Dag og Stund og seine Kveld
til Sundag kjem; han hev so trufast lova,
at um det regnde Smaastein yver Fjell,
so skal dei finnast der i «Gjætarstova».
Men Sundag kjem og gjeng med Regn og Rusk;
ho eismal sit og græt attunder Busk.`) },
      `I fire linjer bygger diktet opp et løfte som er større enn det trenger å være. *Om det så regnet småstein* skulle han komme. Så kommer ordet *Men*, og på to linjer er det over. Det regner ikke småstein. Det regner vanlig regn, og det var nok.

Se på rimene også. De fire første linjene rimer annenhver gang og venter på hverandre. De to siste rimer rett på hverandre: *Rusk, Busk*. Døra går igjen.

### Et dikt fra i år

Linh leverte dette:`,
      { les: "Koppen", av: "Linh, 9B", dikt: true, tekst: `Den står der fremdeles.
Ingen har flyttet den,
ingen har sagt hvorfor.

Kaffen har fått hinne.
Det er slik du ser
at noe har stått lenge:
Det ser helt rolig ut.` },
      { eks: "Tolk «Koppen» kort. Gå fra motiv til tema.", los: ["**Motiv:** en kopp med kald kaffe som ingen har rørt.", "**Hva er rart?** Ingen flytter den, og «ingen har sagt hvorfor». Alle vet altså noe.", "**Bildet:** Hinna på kaffen skjuler det som er under. Den ser rolig ut *fordi* den har stått.", "**Tema:** en taushet som har vart så lenge at den ligner på fred.", "**I én setning:** Diktet *viser* en kopp, men *handler om* det folk lar være å snakke om."] },
      { feil: "Diktet handler om en kopp.", rett: "Diktet viser en kopp som ingen flytter. Det handler om taushet, for «ingen har sagt hvorfor».\n\nBegynn gjerne med koppen. Bare ikke stopp der." },
      { regel: "1. Les tre ganger: **stemning, bilder, form**.\n2. Si **motivet**. Kan du ta bilde av det?\n3. Finn det som er rart, eller stedet der diktet snur.\n4. Si **temaet**, og vis til ord i diktet.\n5. Gammelt dikt: Hva betydde det **da**? Hva sier det **nå**?", navn: "Å tolke et dikt" }
    ], oppg: [
      { grad: 1, sp: "Motiv eller tema?\na) En kvinne venter i regnet.\nb) Å bli sviktet av en man stoler på.\nc) En kopp med kald kaffe.\nd) Savn", svar: "a) Motiv b) Tema c) Motiv d) Tema" },
      { grad: 2, sp: "Finn rimordene i den siste strofen i «Borte!». Hva slags rim er det?", svar: "*Fest kun* og *gæst kun*, *sorte* og *borte*. Linjene rimer annenhver gang (kryssrim)." },
      { grad: 3, sp: "Skriv strofen av Garborg om til en melding på moderne nynorsk eller bokmål, høyst 40 ord. Hva blir borte?", svar: nn("For eksempel: «Du sa søndag. Du sa at du skulle kome same kva vêr det vart. No er det søndag, og det regnar litt.»") + " Rimene, bildet av steinene og rytmen blir borte. Det som blir igjen, er selve situasjonen, og den er ganske lik i dag." },
      { grad: 4, sp: "Sammenlign «Borte!» og «Koppen». Finn én likhet og to forskjeller, og forklar hva formen gjør. Skriv 150–200 ord.", svar: "Et godt svar kan ta opp at begge viser et rom etter at noen har gått, og at det viktigste blir sagt til slutt. Ibsen har rim, fast rytme og et jeg. Linh har frie linjer og ikke noe jeg, og hun bruker hverdagsord. Formen til Ibsen er som musikken som nettopp stoppet. Linhs er som stillheten på et kjøkken. Hver påstand har et sitat." },
      { grad: 5, sp: "Skriv et dikt på 8–14 linjer der noe helt vanlig viser noe som ikke blir sagt. Skriv etterpå 100 ord om motiv, tema og ett formvalg.", svar: "Et godt dikt holder seg til tingen og lar være å forklare den. I kommentaren kan du for eksempel si hvorfor en linje er kortere enn de andre, eller hvorfor du valgte bort rim. Prøv diktet på en annen: Fant hen det samme temaet?" }
    ], antall: [1, 1, 1, 1, 0] },
    { navn: "Bryt avtalen", ferd: ["s9-sjangerlek"], km: "KM14187 KM14194", inn: [
      `En **sjanger** er en avtale med leseren. Står det «Det var en gang», venter vi oss troll. Står det «Ingredienser», venter vi oss ikke troll. Den som kjenner avtalen, kan bryte den, og da skjer det noe i hodet på leseren.

Samir hadde ikke lyst til å skrive novelle. Han leverte dette:`,
      { f: boks9(`<b style="display:block;font-size:1.15em;margin-bottom:.5em;letter-spacing:.02em">HEMMELIGHET, middels stor</b><p style="margin:0 0 .7em">Takk for at du valgte å ikke si noe. Les bruksanvisningen før bruk.</p>` + ["Ta hemmeligheten ut av esken. Den kan ikke legges tilbake.", "Plasser den et sted der ingen leter. Husk stedet.", "Må ikke ristes, nevnes eller oppbevares nær venner.", "Blir den tyngre etter noen dager, er det helt normalt.", "Produktet lager lyd om natta. Dette er ikke en feil.", "Ved behov: Gå til den det gjelder. Garantien dekker ikke ventetid."].map((l, i) => `<p style="margin:0 0 .45em;padding-left:1.7em;text-indent:-1.7em"><b>${i + 1}.</b>&nbsp; ${l}</p>`).join("") + `<p style="margin:.7em 0 0;font-size:.9em">Varer i 10–40 år ved riktig bruk.</p>`, { b: 520, bg: "#fffdf7" }), t: "Samir, 9B. Formen er en bruksanvisning. Innholdet er noe helt annet." },
      `Hvorfor virker det? En bruksanvisning er saklig, rolig og sikker på seg selv. En hemmelighet er ingen av delene. Når det vonde blir sagt med den nøytrale stemmen, blir det både morsomt og litt trist. «Garantien dekker ikke ventetid» kunne ikke stått i et vanlig dikt uten at det ble pinlig.

Dette er en **sjangerblanding**: formen er lånt fra ett sted og innholdet fra et annet.

### Med faste regler

Noen sjangrer har avtalen skrevet inn i formen.

En **haiku** kommer fra Japan. Den har tre linjer med 5, 7 og 5 stavelser, og den viser gjerne et øyeblikk i naturen. Ravdna leverte denne:

> Linja er nede.
> En måke skriver i snø
> og får ikke svar.

En **limerick** er et tullevers på fem linjer. Rimmønsteret er **aabba**: Linje 1, 2 og 5 rimer, og de to korte i midten rimer på hverandre. Noah leverte denne fem minutter før fristen:

> Et komma på Gråvær, så lite,
> fikk folk til å krangle og slite.
> «Hvem har satt deg?» de ba.
> «Det er passiv», det sa,
> «så det får dere aldri å vite.»

### Å herme

Tre ord som ofte blir blandet:`,
      { tab: [["Ord", "Hva du gjør", "Eksempel"], ["**Parodi**", "Overdriver for å gjøre narr.", "en værmelding med katastrofevarsel for litt duskregn"], ["**Pastisj**", "Hermer stilen med respekt.", "et nytt kapittel til en gammel krim, i samme språk"], ["**Adapsjon**", "Flytter innholdet til et nytt medium.", "forhøret som storyboard (kapittel 6)"]] },
      `Parodien trenger at leseren kjenner det du gjør narr av. Pastisjen trenger at du kjenner det svært godt selv.

### Ikke for mye på en gang

Den vanligste feilen er å bryte alle reglene samtidig. Da er det ingen avtale igjen å bryte. Hold formen helt streng, og la *én* ting være gal. Samirs tekst har nummererte punkter, garanti og en advarsel om riktig bruk. Bare varen er feil.

Prøv også omvendt vei. Ta et alvorlig emne, og velg den minst alvorlige formen du kan komme på: et skoleskjema, en spilleliste, en anmeldelse med terningkast. Så tar du et latterlig emne og skriver det som en leder i en avis. Du kommer til å oppdage at noen former er strengere enn du trodde, og at strengheten hjelper deg. Det er lettere å finne på noe når du har fått seks punkter å fylle ut, enn når du har fått et hvitt ark.`,
      { eks: "Lag en sjangerblanding om en mandag morgen.", los: ["**Velg en form med klare regler:** værmelding.", "**Hva kjennetegner den?** Steder, tidspunkter, *ventes, enkelte, utover dagen, fare for*.", "**Velg innholdet:** humøret i klasserommet.", "**Hold formen streng:** «Tett tåke langs bakerste rad fram til klokka ni. Utover dagen ventes enkelte lyse perioder.»", "**La siste linje overraske:** «Fare for lokale utbrudd når prøven deles ut. Ta med regntøy.»"] },
      { feil: "Det var en gang en værmelding som var en haiku om en detektiv, og så var alt en drøm.", rett: "Etterlyst: Én sommerferie. Sist sett i juni. Kan ha skiftet farge.\n\nÉn form (etterlysning) og ett innhold (sommerferien) er nok." },
      { regel: "- Velg en form leseren kjenner igjen etter én setning.\n- Hold på alle reglene i formen, unntatt én.\n- Bruk ordene som hører til: *garanti, ventes, etterlyst*.\n- Stopp før det blir forklart.", navn: "Å bryte en avtale" }
    ], oppg: [
      { grad: 1, sp: "Tell stavelsene i haikuen til Ravdna. Stemmer det?", svar: "Lin-ja er ne-de (5). En må-ke skri-ver i snø (7). og får ik-ke svar (5). Ja, det stemmer." },
      { grad: 2, sp: "Hvilken form har disse lånt?\na) «Prepp: 5 minutter. Tilsett én dårlig nyhet. Rør til alle har fått litt.»\nb) «Terningkast 2. Lang ventetid, svak slutt og for mange foreldre.» (om et foreldremøte)\nc) «Tid: 08.30. Til stede: tre. Fravær: lysten.»", svar: "a) Matoppskrift b) Anmeldelse c) Møtereferat" },
      { grad: 3, sp: "Skriv en haiku og en limerick om det samme emnet. Hva slags stemning får du i hver av dem, og hvorfor?", svar: "Kontroller 5–7–5 og aabba. Haikuen blir gjerne stille og åpen, fordi den er kort og bare viser. Limericken blir lett og litt frekk, fordi rytmen hopper og rimet på slutten lager en poengtert avslutning." },
      { grad: 4, sp: "Lag en sjangerblanding på 100–150 ord om noe alvorlig. Skriv etterpå tre setninger om hvilken regel i formen du brøt, og hva bruddet gjør med leseren.", svar: "Et godt svar er lett å kjenne igjen som sin form fra første linje. Det alvorlige kommer inn gjennom ett tydelig brudd. Kommentaren forklarer virkningen, for eksempel at det nøytrale språket får følelsen til å virke større fordi ingen nevner den." },
      { grad: 5, sp: "Skriv en pastisj: en ny side (150–200 ord) av *Seks ord*, i Peders stil. Studer først tre avsnitt fra kapittel 1 og 2. Skriv en liste over fem trekk ved språket hans som du vil bruke.", svar: "Trekk du kan finne: korte setninger, opplysninger som ser uviktige ut, tørr humor, ting i stedet for følelser (støvler, lim, kaffe), og setninger som slutter før de sier det viktigste. Et godt svar bruker trekkene uten å overdrive dem. Overdriver du, blir det en parodi." }
    ], antall: [1, 1, 0, 1, 1] },
    { navn: "Fra bestilling til ferdig tekst", ferd: ["s9-skriv"], km: "KM14188 KM14187", inn: [
      `Når du får en skriveoppgave, får du en **bestilling**. Les den som en håndverker: Hva skal lages, til hvem, hvor stort, og hva *må* være med? Strek under verbene. *Drøft* er ikke det samme som *fortell*, og *vis* er ikke det samme som *forklar*.

Birk valgte å fortelle. Hele vinteren hadde han lest Peder høyt, og det var én person han ikke ble ferdig med. Hun er bare så vidt nevnt på side 31.

### Før du skriver

**Synsvinkel først.** Birk tenkte på tre: Alma, budet og gamle Marit Nøst. «Marit», sa Samir. «Hun er den eneste som ikke har sagt noe.»

**Den første setningen tre ganger.** Skriv tre helt ulike åpninger, og velg så. Birks tre var:

1. *Marit Nøst var en gammel kone som bodde på Gråvær.*
2. *Det var tre ord for mye.*
3. *Budet sto på trappa og holdt fram telegrammet.*

Den første forklarer. Den andre er god, men den røper alt. Den tredje begynner midt i noe, og den lar leseren lure.

**Én ting som går igjen.** Birk valgte pris. Hun har solgt fisk i førti år og vet hva ting koster.

### Teksten`,
      { les: "Tre ord", av: "Novelle av Birk, 9B", tekst: TREORD },
      `### Etter at du har skrevet

Første utkast sluttet annerledes. Slik så de siste linjene ut da Birk leste dem høyt for Tiril:`,
      { f: merk9(`Marit satte seg ved siden av Alma i kirka. Hun var veldig takknemlig for at Alma hadde lagt til de tre ordene, for da skjønte hun at Alma var et godt menneske, selv om det ikke var lov. [1] Hun tilga henne. [2] Alma ble glad. [3]`, ["Forklarer det leseren nettopp har skjønt selv.", "Et stort ord uten noen handling.", "Plutselig er vi inni hodet på Alma. Synsvinkelen har glippet."], { tittel: "Første slutt" }) },
      `Tiril sa: «Jeg visste alt det der. Hva *gjorde* hun?» Birk gikk hjem og tenkte på hva to mennesker gjør i en kirke når de ikke kan snakke. De holder en salmebok.

Det finnes en rekkefølge som sparer deg for arbeid når du skal gjøre en tekst ferdig:

1. **Innholdet:** Svarer teksten på bestillingen? Mangler leseren noe?
2. **Oppbygningen:** Begynner den sent nok? Slutter den tidlig nok?
3. **Setningene:** Les høyt. Der du snubler, vil leseren også snuble.
4. **Rettskrivingen:** Til slutt. Det er bortkastet å rette komma i et avsnitt du skal stryke.

De fleste gjør dette baklengs og blir aldri ferdige med punkt 4.

### Når du heller vil drøfte

Er bestillingen en drøfting, gjelder de samme fire punktene, men forberedelsen er en annen. Lag to spalter, for og mot, og finn så det som *veier tyngst*. Skriv konklusjonen på en lapp før du begynner. Den kan du endre underveis, men du bør vite hvor du er på vei. Bruk trinnene fra 10D.

### Å be om hjelp på riktig måte

«Er den bra?» er et dårlig spørsmål. Svaret er alltid ja. Spør heller: *Hvor sluttet du å følge med? Hva tror du hun mener på slutten? Hvilken setning ville du ha strøket?* Den som svarer, trenger ikke å kunne skrive. Hen må bare ha lest.

Det samme gjelder når det er du som skal svare. Pek på et sted. «Jeg ble forvirret da hun satte bort tallerkenen» hjelper mer enn «litt utydelig».`,
      { eks: "Gjør slutten bedre: «Da jeg så den tomme stolen, ble jeg veldig trist, for jeg savnet bestefar så mye.»", los: ["**Hva vet leseren alt?** At stolen er tom, og hvem som pleide å sitte der.", "**Hva kan strykes?** *veldig trist, savnet så mye*.", "**Hva gjør personen?** Velg en liten handling.", "**Prøv:** «Jeg flyttet stolen nærmere vinduet, dit han likte å ha den.»", "**Kontroller:** Skjønner leseren følelsen uten at den er nevnt? Da er du ferdig. Ikke legg til en setning."] },
      { feil: "Så våknet jeg, og alt var bare en drøm.", rett: "Klokka var sju. På pulten lå nøkkelen.\n\nDrømmeslutten tar tilbake alt leseren har vært med på. En ting som ligger der den ikke skulle ligge, gjør det motsatte." },
      { regel: "1. Les **bestillingen**. Strek under verbene.\n2. Velg **synsvinkel** eller **problemstilling**.\n3. Skriv den første setningen **tre ganger**.\n4. Skriv ferdig uten å rette.\n5. Rett i rekkefølge: **innhold, oppbygning, setninger, rettskriving**.", navn: "Fra bestilling til tekst" }
    ], oppg: [
      { grad: 1, sp: "Hva blir du bedt om? Finn verbet og sjangeren:\na) «Drøft om skolen bør begynne klokka ni.»\nb) «Fortell om en gang noe ble misforstått.»\nc) «Skriv et innlegg der du overbeviser rektor.»", svar: "a) *Drøft*: en drøftende artikkel, flere sider. b) *Fortell*: en fortelling eller novelle. c) *Overbevis(er)*: et argumenterende innlegg til en bestemt mottaker." },
      { grad: 2, sp: "Skriv tre ulike åpningssetninger til en fortelling om en gjenglemt sekk. Velg den beste, og si hvorfor.", svar: "For eksempel: «Sekken hadde ligget på bussen siden Lillestrøm.» «Ingen av oss ville være den som åpnet den.» «Det var navnet mitt på den, men det var ikke min.» Den siste vekker et spørsmål med en gang. Det gjør den andre også, men der er vi flere om det." },
      { grad: 3, sp: "I «Tre ord»: Hvordan får leseren vite at Marit har skjønt hvem som skrev de siste ordene? Finn tre steder.", svar: "Hun vet hva ord koster og kjenner skipperen («den gjerrigste mannen på kysten»). Hun teller: «Fire ord fra ham. Tre til.» Hun legger merke til blekket på hendene til «jenta fra telegrafen» og viser henne telegrammet i salmeboka uten å si noe." },
      { grad: 4, sp: "Finn en tekst du har skrevet i år. Gå gjennom de fire punktene i rekkefølge. Stryk minst en femdel, og skriv en ny slutt.", svar: "Et godt svar viser før og etter, og sier hva du strøk og hvorfor. Ofte er det første avsnittet og den siste setningen som kan bort. Den nye slutten viser en handling eller en ting i stedet for å forklare." },
      { grad: 5, sp: "Skriv en novelle på 500–700 ord fra synsvinkelen til en som bare er nevnt i forbifarten i en tekst du kjenner. Bruk én ting som går igjen, og la det viktigste være usagt.", svar: "Et godt svar holder synsvinkelen hele veien, begynner midt i noe og har en ting som får ny betydning mot slutten. Personen vet noe som hovedpersonene i den andre teksten ikke vet. Novellen må kunne leses av noen som ikke kjenner den andre teksten." }
    ], antall: [1, 1, 1, 0, 1] },
    { navn: "De siste sidene", km: "KM14193 KM14186 KM14192", inn: [
      `Alle hadde levert. Ingunn nikket til Birk.

Har du ikke skrevet din egen tekst ennå, så gjør det først. Det er bare denne ene gangen du kan.`,
      { les: "Seks ord, side 161–164", av: "Randi Skogvoll, 1974", tekst: ROM5 },
      `Det gikk lenge før noen sa noe. Så begynte det å rasle i papir. Folk bladde bakover.

«Han sier det ikke», sa Yusuf. «Han sier det ikke nå heller.»

«Nei», sa Ylva. «Men det står der.» Hun satt med boka åpen på side 7. «Det har stått der hele tida.»

### Gå tilbake

Dette er sporene klassen rakk å skrive på tavla før det ringte. Finn stedene selv før du leser den siste spalten.`,
      { tab: [["Sted", "Det står", "Så da?"], ["Kapittel 1", "Peder gikk fem over ti. Veien tok ti minutter.", "Klokka slo elleve da han banket på (bevis D)."], ["Kapittel 1", "«ble det satt et komma»", "Av hvem? Fortelleren var der."], ["Kapittel 2", "Han leste Marits telegram på veien.", "Det hadde han gjort før."], ["Kapittel 3", "«Det er ikke lov å lese andres telegrammer.»", "Det var ikke det Rieber spurte om."], ["Kapittel 5", "Kommaet var lyst, nesten som en flekk.", "Almas blekk var mørkt (bevis B)."], ["Kapittel 5", "Han sa at hun slapp å reise.", "Hun hadde ikke fått konvolutten ennå."], ["Kapittel 6", "fotografiet av Peder", "Se bak øret."]] },
      `Morsestrimlene øverst i kapitlene var det Ingunn som lagde. Hun var den eneste i rommet som hadde lest hele boka.`,
      { tenk: "Tolk strimlene i kapittel 1 til 11 i rekkefølge, hvis du ikke alt har gjort det. Hva står det, og hvilket brev er det snakk om?", svar: "LES BREVET EN GANG TIL OG SE PÅ KLOKKA OG BLEKKET. Det er brevet fra Hanna i kapittel 5 (bevis D). Der slår klokka elleve når Peder banker på, og kommaet er så lyst at hun først tror det er en flekk." },
      `Legg merke til at ingen av disse sporene *beviser* noe alene. Det er summen som gjør det vanskelig å tro noe annet. Slik er det ofte med indisier. Og slik er det med en god tolkning: Den skal forklare flest mulig av stedene i teksten, ikke bare det ene du liker best.

### Det første punktet

Ylva reiste seg. «Aktor ber om at Alma Voll blir frifunnet for å ha endret telegrammet», sa hun. «Og jeg vil gjerne at det står i protokollen at jeg tok feil i ti uker.»

Det gjør det.

Yusuf skrev dommen:`,
      { f: merk9(`Alma Voll frifinnes for det første punktet. [1]

Ingen har sett henne sette kommaet, og hun har aldri sagt at hun gjorde det. [2] Tegnet er lysere enn blekket hennes. Budet brukte tre kvarter mer enn veien tar, og konvolutten var åpen. [3] Retten kan ikke si med sikkerhet hva som skjedde ved naustet, men det er mer enn rimelig tvil om at det skjedde ved apparatet. [4]`, ["Avgjørelsen først. Den som er tiltalt, skal slippe å lete.", "Hva som *mangler* i bevisene.", "Det som peker et annet sted.", "Et ærlig forbehold. Retten dømmer i saken mot Alma, ikke mot Peder."], { tittel: "Dom, punkt 1" }) },
      `Dommen var enstemmig. Det tok fire minutter.

### Det andre punktet

Det andre tok resten av timen. For nå var saken en annen. Alma hadde ikke tidd om sin egen feil. Hun hadde tidd om et barn.

**Tiril:** «Hun leste alt som gikk ut fra den øya. Hun må ha visst hva slags skole det var. Hva skulle hun ha gjort?»

**Ravdna:** «Sagt til Hanna at noe var feil. Hun trengte ikke å si hvem. Fire ord, sa Ylva. De fire ordene er fortsatt gratis.»

**Samir:** «Da ville Hanna ha spurt hvem.»

**Ravdna:** «Ja. Og Alma kunne ha sagt at det ville hun ikke svare på. Det er hun jo god til.»

**Birk:** «Hanna fikk aldri vite hvorfor.»

**Sunniva:** ${nn("«Det veit vi ikkje. Ho hadde biletet på veggen.»")}

Her er to begrunnelser fra lappene:`,
      { rad: [{ f: boks9(avsn9(`**Frifinnes.** Hanna mistet en plass, men hun fant en ny. Peder var tolv år, og han kunne ha mistet alt han hadde. Alma så hvem som tålte det minst, og beskyttet ham. Hun betalte selv.`), { b: 330, bg: "#eef3f6", kant: "#a9bccb" }), t: "Lapp 9" }, { f: boks9(avsn9(`**Dømmes.** Å beskytte Peder var riktig. Men hun valgte for Hanna uten å spørre henne. Hun satt ved bordet hennes og svarte «jau». Man kan være snill mot én og gjøre urett mot en annen samtidig.`), { b: 330, bg: "#f8eeea", kant: "#d3b0a5" }), t: "Lapp 17" }] },
      `Aktor og forsvarer stemte ikke. Resten la lappene sine i kaffekoppen til Ingunn, og Linh telte dem to ganger.`,
      { f: lapper(), t: "24 lapper, og én til." },
      `«Tolv mot tolv», sa Linh.

Alle så på Ingunn. Hun ristet på hodet. «Jeg stemmer ikke. Det er en meddommer til.»

Det er deg.

Skriv dommen for punkt 2 på et eget ark. Ta med det beste argumentet mot deg selv. Den som får dommen, kommer til å tenke på det uansett.`,
      { regel: "1. **Avgjørelsen** i første setning.\n2. **Begrunnelsen**, med bevis og side.\n3. Det som taler **imot**, og hvorfor det ikke avgjør saken.\n4. **Forbeholdet:** Hva vet du ikke?\n5. Skriv slik at den som taper, kan forstå hvorfor.", navn: "En dom" }
    ], oppg: [
      { grad: 1, sp: "Finn i de siste sidene:\na) Hvor stoppet Peder?\nb) Hvorfor var konvolutten åpen?\nc) Hva sto det på julekortene?", svar: "a) Ved det siste naustet, under ei lykt. b) Limet hadde ikke rukket å tørke. c) «Tenk ikke mer på det.»" },
      { grad: 2, sp: "Alma sier «Du er et godt bud. Du kommer alltid fram.» Hva kan hun mene *under* ordene?", svar: "At hun vet at han brukte lang tid, og at noe skjedde underveis. Hun sier også at hun ikke er sint, og at hun fortsatt stoler på ham. Hun gir ham en sjanse til å si noe selv, uten å spørre." },
      { grad: 3, sp: "Les den siste setningen i romanen én gang til: «Jeg trodde at jeg åpnet den.» Hvilken dør, og for hvem? Skriv 80–100 ord.", svar: "Et godt svar kan si at kommaet skulle holde døra åpen for ham selv: Hanna ble, og kjøkkenet var der fortsatt. For Hanna stengte det en annen dør, den til København. *Trodde* viser at han skjønner det nå. Setningen er også det nærmeste han kommer å si hva han gjorde." },
      { grad: 4, sp: "Finn to steder tidligere i boka som du leser annerledes nå. Skriv for hvert sted hva du trodde første gang, og hva du ser nå. 200 ord.", svar: "Gode steder er for eksempel «Da Hanna begynte å snakke om København, sa jeg at det hørtes ut som en fin by» (side 31), at Peder ser ned på støvlene i forhøret, at han sier at Hanna slapp å reise før hun hadde lest, eller at Almas brev sier at hun måtte «svare for en til». Vis til ordene, og forklar hva som var gjemt." },
      { grad: 5, sp: "Avsi dommen på punkt 2. Skriv 300–400 ord etter oppskriften, og les den opp for noen som ikke har lest saken. Skriv til slutt hvilket spørsmål de stilte først.", svar: "Begge avgjørelsene kan begrunnes godt. En god dom sier avgjørelsen med en gang, bruker minst tre steder i teksten, tar motargumentet på alvor (hensynet til Peder eller hensynet til Hanna) og sier hva retten ikke vet, for eksempel om Hanna skjønte det selv. Klarte tilhøreren å gjengi begrunnelsen, var den klar." }
    ] },
    { navn: "Test deg selv", km: "KM14200 KM14191 KM14187", inn: [
      `Dette er det siste delkapitlet i boka. Det begynner med et tilbakeblikk og slutter med et par brev.

### Hva du har gjort

Du har lest en roman i biter. Underveis har du skrevet og lest novelle, dramatekst, dikt, nyhet, leder, essay, kåseri, anmeldelse, fagtekst, debattinnlegg, kronikk, tale og bruksanvisning. Noe av det var på nynorsk, noe på dansk og svensk, og noe på et norsk som ikke er i bruk lenger.

Det er lett å tro at slikt er tretten forskjellige ting. Det er stort sett de samme fire spørsmålene:

- Hvem snakker, og til hvem?
- Hva står det, og hva står det *ikke*?
- Hvorfor akkurat dette ordet, dette tegnet, denne rekkefølgen?
- Hvor står det?

Det siste var kravet den første dagen. Det er fortsatt det beste spørsmålet i boka. Det passer i en rettssal, i en krangel ved middagsbordet og foran en skjerm, og det koster ikke noe per ord.

### Se på din egen side

Finn fram arket med «Det står» og «Jeg tror». Les det fra toppen. Hvor tidlig hadde du noe som viste seg å være viktig? Hvor lenge trodde du noe som ikke sto der?

De fleste i 9B hadde notert alle tidene. Fem over ti og ti minutter i januar, elleve i februar. Tallene sto pent under hverandre i 19 av 26 bøker. Ingen hadde lagt dem sammen. Vi ser det vi leter etter, og alle lette etter Alma.

Det betyr ikke at du skal mistenke alle. Det betyr at du bør lese en gang til før du er sikker, og at det ikke er noen skam å skrive «side 7» bak det du mente.

### Åpen kveld

Om kvelden sto det en plakat med et altfor stort komma utenfor kantina. Klassen leste de siste sidene høyt, og alle som kom, fikk en tom lapp. Linh lot være å telle dem. «De får ta lappen med hjem», sa hun. «Det er slik med de vanskelige sakene.»

### Post fra Växjö og Odense

Vennskapsklassene hadde også fått de siste sidene. Mandagen etter kom det svar.`,
      { rad: [{ f: boks9(sv(avsn9(`Hej 9B!

Vi har läst de sista sidorna två gånger. Alla i klassen vill fria Alma på den första punkten. På den andra blev det sjutton mot nio. De flesta tycker att hon borde ha sagt något till Hanna. Men Hugo säger att man inte kan döma någon för att hon var snäll.

Hur röstade ni?

Hälsningar
Elin`)), { b: 330, bg: "#fffdf7" }), t: "Växjö, 3. april" }, { f: boks9(da(avsn9(`Kære 9B!

Tak for de sidste sider. Vi blev helt stille, og det sker ikke så tit her. Vi stemte også: fjorten mod elleve for, at Alma ikke skulle dømmes for at tie. Malthe synes, at Peder burde have sagt det, mens hun levede. Det synes jeg også, men jeg er ikke sikker på, at jeg selv havde turdet.

Hilsen
Frida`)), { b: 330, bg: "#fffdf7" }), t: "Odense, 3. april" }] },
      `### Tre språk om det samme

Legg brevene ved siden av hverandre: *röstade* og *stemte*, *tycker* og *synes*, *borde ha sagt* og *burde have sagt*. Resten skjønner du uten ordbok. Legg også merke til kommaene til Frida. Hun setter komma foran *at*, og det gjør mange i Danmark. Det kalles å sette komma foran leddsetninger. På norsk gjør vi det som regel bare når leddsetningen står først, eller når den er skutt inn. Hadde Edvard skrevet brev på dansk, hadde han altså hatt enda flere kommaer å velge mellom.

De tre klassene leste den samme boka og kom fram til tre ulike svar. Det betyr ikke at noen har lest feil. På det første punktet var alle enige, for der gjaldt det hva som står. På det andre gjaldt det hva som veier tyngst, og det står ikke i noen bok.

### En siste runde i protokollen

Linh leverte 74 sider. Den siste inneholdt bare dette:

> Retten er hevet. Kaffen er kald. Yusuf har igjen lua si.

«Er det viktig?» spurte Noah.

«Jeg vet ikke», sa Linh. «Det var det folk sa om kommaet også.»

### Før du begynner på oppgavene

Oppgavene under henter noe fra hele boka. Kapitlet står foran. Får du ikke til en oppgave, så bla tilbake, les regelen og eksempelet, og prøv en gang til. Det er ikke juks. Det er slik bøker er ment å brukes.`
    ], oppg: [
      { grad: 1, sp: "Kapittel 7: Les brevene fra Växjö og Odense.\na) Hvor mange i den svenske klassen ville dømme eller frifinne på det andre punktet, og hvilken vei gikk det?\nb) Hvordan gikk det i den danske klassen?\nc) Hva er *tycker* og *synes* på norsk?", svar: "a) Sytten mot ni. De fleste mente at hun burde ha sagt noe, så flertallet ville dømme. b) Fjorten mot elleve for at hun *ikke* skulle dømmes. c) Begge betyr *synes*." },
      { grad: 2, sp: "Kapittel 1: Sett komma der det skal være.\na) Fordi hun tidde mistet Hanna reisen.\nb) Alma som hadde lovet å tie sa ingenting.\nc) Kom Peder så går vi.", svar: "a) Fordi hun tidde, mistet Hanna reisen. b) Alma, som hadde lovet å tie, sa ingenting. c) Kom, Peder, så går vi." },
      { grad: 3, sp: "Kapittel 5 og 9: Rett til god nynorsk.\n«Alma sa ikke noe. Brevet ble skrevet i 1913, og det kan fremdeles leses. Hanna glemte aldri sin venninne.»", svar: nn("«Alma sa ikkje noko. Brevet vart skrive i 1913, og det kan framleis lesast. Hanna gløymde aldri venninna si.»") + " *Blei skrive* er også riktig." },
      { grad: 4, sp: "Kapittel 2, 3 og 8: Skriv 200 ord om hvordan Randi Skogvoll får leseren til å mistenke feil person. Bruk minst to virkemidler du har lært navnet på (for eksempel upålitelig forteller, frampek, passiv, undertekst), og siter med kilde.", svar: "Et godt svar kan ta opp passivsetningen på side 7, at fortelleren er med i handlingen og ikke sier at han holder noe tilbake, at det sanne blir sagt slik at det kan misforstås (Alma sier «Jeg limer alltid»), og at frampek som blyanten på fotografiet ser uviktige ut. Sitatene er korte, ordrette og har sidetall." },
      { grad: 5, sp: "Siste oppgave: Skriv en tekst i en sjanger du ikke har prøvd i år. Den skal være til en bestemt person, og du skal gi den til hen. Legg ved en lapp der du skriver hva du strøk.", svar: "Her er det bare to krav: at teksten holder det sjangeren lover (eller bryter det med vilje), og at mottakeren faktisk får den. Lappen viser at du har tatt valg. Det er det en forfatter gjør." }
    ] }
  ],
  sam: ["Motivet kan du ta bilde av. Temaet må du sette ord på.", "Gamle dikt leses to ganger: hva betydde det da, og hva sier det nå?", "En sjanger er en avtale. Hold på alle reglene unntatt én når du vil bryte den.", "Rett i rekkefølge: innhold, oppbygning, setninger, rettskriving.", "En dom begynner med avgjørelsen og tar med det som taler imot.", "Det beste spørsmålet er fortsatt: Hvor står det?"], samf: `<div style="display:grid;gap:1em;width:100%">${vei11()}${runder()}</div>` }]];
}
