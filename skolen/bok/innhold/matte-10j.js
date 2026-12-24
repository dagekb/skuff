/* Matte 10, kapittel 10: Klar for eksamen. Første del (10A–10D). Tegnesakene og tallene i rammen står i matte-10.js.
   Eksamensformene er slått opp hos Udir 23. desember 2026: skriftlig eksamen våren 2027 varer i 5 timer til sammen, begge delene deles ut ved starten, del 1 leveres innen 2 timer og løses uten hjelpemidler. Muntlig-praktisk eksamen er lokalt gitt og har en forberedelsesdel. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar } = BOKER["matte-10"].hj;
BOKER["matte-10"].hj.boble = (hvem, tekst, f = "bla", h = false) => `<div style="border-left:4px solid ${FARGE[f]};padding:.35em .8em;margin:.5em 0 .5em ${h ? "2.2em" : "0"};background:color-mix(in srgb,${FARGE[f]} 7%,transparent);text-align:left"><b style="font-size:.86em">${hvem}</b><br>${T(tekst)}</div>`;
const { boble } = BOKER["matte-10"].hj;
const DEL10 = BOKER["matte-10"].hj.del10 = [];   // delkapitlene i kapittel 10. matte-10k.js (øvingssettet) og matte-10l.js (løsninger og avslutning) legger til resten
DEL10.push(() => [
/* ---------------------------------------------------------------- 10A */
  { navn: "Uten hjelpemidler", ferd: ["m10-eks-uten"], antall: [1, 1, 1, 1, 1], inn: [
      D`Oppgaver uten hjelpemidler er laget slik at tallene går opp når du velger en god vei. Blir regningen stygg, er det som regel et tegn på at du bør se etter en annen. Det er ikke fart som teller mest, men å *se* på oppgaven før du begynner. Bruk gjerne et halvt minutt på det. Det halve minuttet får du som regel igjen med god margin senere.`,
      { eks: D`Regn ut uten kalkulator: a) $18\cdot \frac{25}{15}$ b) $98\cdot 102$ c) 35 % av 240 d) $\frac{x^2-9}{2x+6}$ når $x=17$`, los: [
        D`a) *Forkort før du ganger:* $\frac{25}{15}=\frac{5}{3}$, og $18:3=6$. Svaret er $6\cdot 5=30$.`,
        D`b) *Kvadratsetning:* $(100-2)(100+2)=10\,000-4=9996$.`,
        D`c) *Bygg av enkle prosenter:* 10 % er 24. Da er 30 % lik 72 og 5 % lik 12. Til sammen 84.`,
        D`d) *Skriv enklere først:* $\frac{(x+3)(x-3)}{2(x+3)}=\frac{x-3}{2}$. Med $x=17$ blir det 7. Setter du inn med en gang, får du $\frac{280}{40}$. Det går også, men tar lengre tid.`] },
      D`### Skriv slik at andre kan følge deg
      En sensor kan bare vurdere det som står på arket. Skriv ett steg per linje, og bruk likhetstegnet riktig. Mellom to *uttrykk* som er like, skriver du $=$. Fra én *likning* til den neste går du til ny linje, eller du skriver $\Leftrightarrow$.`,
      { feil: D`$35\cdot 2=70+8=78$`, rett: D`Her står det at $35\cdot 2$ er 78. Tankene er riktige, men det som er skrevet, er ikke sant. Skriv $35\cdot 2+8=70+8=78$.` },
      D`### Når du ikke husker regelen
      Prøv med små tall. Husker du ikke om $(a+b)^2$ er $a^2+b^2$, setter du inn 1 og 2: $3^2=9$, men $1+4=5$. Altså mangler det noe. Er du usikker på om $x^{-2}$ blir negativt, kan du følge mønsteret $x^2$, $x^1$, $x^0$ nedover og dele på $x$ hver gang. En regel du har *forstått*, kan du alltid lage på nytt.

      Regn også baklengs for å kontrollere. Sett løsningen inn i likningen. Gang ut det du har faktorisert. Legg sammen det du har trukket fra. Det tar noen sekunder, og det er den eneste kontrollen du har når kalkulatoren ligger i sekken.`,
      { tab: [["Du ser", "Prøv"], ["et produkt med en brøk", "forkort før du ganger"], ["et uttrykk som skal få en verdi", "skriv det enklere først"], [D`$x^2$ og et ledd med $x$`, "sett utenfor, eller finn to tall"], [D`$49\cdot 51$ eller $31^2$`, "kvadratsetning"], ["17,5 % av noe", "10 %, 5 % og 2,5 %"], ["likning med brøker", "gang med fellesnevneren"]], t: "Når lønner det seg med hva?" },
      { regel: D`Se på hele oppgaven. Velg en vei der tallene blir enkle. Skriv ett steg per linje. Sett prøve på svaret.`, navn: "Uten hjelpemidler" }
    ], oppg: [
      O(1, D`Regn ut i hodet: a) $4\cdot 17\cdot 25$ b) $\frac{3}{8}$ av 56 c) $1000-387$ d) $6^2-2^3$`, D`a) 1700 b) 21 c) 613 d) 28`),
      O(2, D`Finn 17,5 % av 640.`, D`$64+32+16=112$`),
      O(3, D`Løs uten hjelpemidler: a) $\frac{x}{4}+\frac{x}{6}=5$ b) $x^2+3x=0$ c) $3(x-2)=2(x+5)$`, D`a) 12 b) 0 og $-3$ c) 16`),
      O(3, D`Skriv som én potens: a) $\frac{2^5\cdot 2^3}{4^2}$ b) $(3^2)^3:9$`, D`a) $2^4$ b) $3^4$`),
      O(4, D`Regn ut $\frac{37^2-13^2}{24}$ uten å regne ut kvadratene.`, D`$\frac{(37-13)(37+13)}{24}=50$`),
      O(4, D`Er $\frac{7}{12}$ større eller mindre enn $\frac{11}{19}$? Vis det uten kalkulator.`, D`Kryssgang: $7\cdot 19=133$ og $11\cdot 12=132$. Derfor er $\frac{7}{12}$ litt større.`),
      O(5, D`Lag en oppgave som ser vanskelig ut, men som blir lett når du bruker en kvadratsetning. Lag også en som ser lett ut, men der mange vil gjøre samme feil.`, D`For eksempel $\frac{99^2-1}{98}=100$. Den andre kan være $-3^2$ (som er $-9$) eller $\sqrt{9+16}$ (som er 5, ikke 7).`)
    ] },
/* ---------------------------------------------------------------- 10B */
  { navn: "Oppgaver i flere steg", ferd: ["m10-problem"], antall: [1, 1, 1, 0, 1], inn: [
      D`Store oppgaver er flere små etter hverandre. Det vanskelige er at ingen har sagt hvilke. Bruk fire steg: **forstå, planlegg, regn, sjekk**. Det andre steget er det viktigste, og det går ofte best *baklengs*. Begynn med det du skal finne, og spør hva du må vite for å finne det.`,
      { eks: D`Et basseng er 8 m langt, 4 m bredt og 1,5 m dypt. Det skal fylles med to slanger. Den ene gir 20 liter i minuttet og den andre 12. Vannet koster 24 kr per kubikkmeter. Hvor lang tid tar det, og hva koster det?`, f: svg(480, 120, [["tid", 400, 14, "rod"], ["liter i alt", 250, 14, "bla"], ["liter per min", 250, 74, "bla"], ["volum", 90, 14, "gronn"], ["20 + 12", 90, 74, "gronn"]].map(([t, x, y, f]) => R(x - 62, y, 124, 34, f, { o: .32, r: 4 }) + tx(x, y + 22, t, { s: 15.5 })).join("") + L(188, 31, 154, 31, { pil: true }) + L(188, 91, 154, 91, { pil: true }) + L(338, 31, 314, 31, { pil: true }) + L(372, 48, 314, 84, { pil: true }), "Plan baklengs: tiden trenger liter i alt og liter per minutt", 520), los: [
        D`*Planlegg baklengs:* Tiden krever antall liter og liter per minutt. Antall liter krever volumet. Prisen krever også volumet.`,
        D`*Volum:* $8\cdot 4\cdot 1,5=48$ m³ $=48\,000$ liter.`,
        D`*Tid:* $\frac{48\,000}{20+12}=1500$ minutter, altså 25 timer.`,
        D`*Pris:* $48\cdot 24=1152$ kroner.`,
        D`*Sjekk:* Med bare den store slangen ville det tatt 40 timer. To slanger skal gi mindre tid, men mer enn halvparten. Det stemmer.`] },
      D`### Et svar som er til å forstå
      Her er to besvarelser av den samme oppgaven: *Abonnement A koster 199 kroner med 5 GB og 45 kroner per GB ekstra. B koster 349 kroner med fri data. Hvilket lønner seg?*`,
      { f: `<div style="max-width:34em;margin:auto">${boble("Besvarelse 1", D`$199+45x=349$, $x=3,33$. B er best.`, "oransje")}${boble("Besvarelse 2", D`La $x$ være antall GB i måneden. For $x>5$ koster A $199+45(x-5)$ kroner. A og B koster det samme når $199+45(x-5)=349$. Det gir $x-5\approx 3,3$, altså $x\approx 8,3$ GB. **Bruker du mindre enn omtrent 8,3 GB i måneden, lønner A seg. Bruker du mer, lønner B seg.** Er du ofte rundt 8 GB, er B tryggest, for da slipper du overraskelser.`, "gronn")}</div>`, t: "Begge kan løse en likning. Bare den ene har svart på spørsmålet." },
      D`Den første har glemt de 5 GB som er inkludert, og sier ikke *når* B er best. Den andre forteller hva $x$ er, viser likningen og svarer med en setning som kan brukes. Legg merke til at det ikke er lengden som gjør den bedre. Det er at du kan følge tanken, og at svaret passer til spørsmålet.

      ### Når du står fast
      Ingen ser hele løsningen med en gang. Prøv en av disse:
      - Tegn, eller lag en tabell med to–tre verdier.
      - Løs en *enklere* utgave først: én slange, hele tall, halvparten så mange.
      - Skriv opp alt du *kan* finne, også om du ikke vet hva det skal brukes til.
      - Anta et svar på a) hvis du trenger det i b). Skriv at du har antatt det, så kan du fortsatt vise at du får til resten.`,
      { regel: D`1. *Forstå:* Hva skal du finne? Hvilken enhet får svaret?
        2. *Planlegg:* Hva må du vite først? Gå baklengs.
        3. *Regn:* ett steg om gangen, med enheter.
        4. *Sjekk:* Er det rimelig? Har du svart på det de spurte om?`, navn: "Fire steg" }
    ], oppg: [
      O(1, D`Skriv bare *planen*, ikke regn: Hva koster det å legge gulv i et rom på 4,2 m x 3,5 m når en pakke dekker 2,2 m² og koster 389 kr?`, D`Areal → antall pakker (rund opp) → pris. (14,7 m², 7 pakker, 2723 kr)`),
      O(2, D`En bil bruker 0,65 L per mil. Bensinen koster 22,50 kr literen. Fire venner deler på en tur på 38 mil hver vei. Hva må hver betale?`, D`$76\cdot 0,65=49,4$ L, og $49,4\cdot 22,5=1111,50$ kr. Ca. 278 kr hver`),
      O(3, D`To tog kjører mot hverandre fra to byer som ligger 300 km fra hverandre. Det ene holder 80 km/t, det andre 120 km/t. Det raskeste starter en halvtime senere. Når og hvor møtes de?`, D`Det første har kjørt 40 km. De siste 260 km tar $\frac{260}{200}=1,3$ timer. De møtes altså 1,8 timer etter at det første startet, $40+104=144$ km fra byen det kom fra.`),
      O(4, D`Et rektangelformet jorde er dobbelt så langt som det er bredt. Rundt går det en 3 m bred vei. Veien alene er 936 m². Hvor stort er jordet?`, D`$(2b+6)(b+6)-2b^2=18b+36=936$ gir $b=50$. Jordet er $50\cdot 100=5000$ m².`),
      O(4, D`En sirkelrund duk er sydd av en kvadratisk. Hvor mange prosent av stoffet ble avfall? Gjelder svaret for alle størrelser? Vis det.`, D`$\frac{4r^2-\pi r^2}{4r^2}=1-\frac{\pi}{4}\approx 21,5$ %. $r$ forsvinner, så det gjelder alle.`),
      O(5, D`Lag en oppgave i tre steg der svaret er 25 timer, men der ingen av tallene i oppgaven er 25. La en annen løse den og fortelle hvilket steg som var uklart.`, D`Åpen oppgave. Skriv planen baklengs først: 25 timer er for eksempel 1500 minutter, som er 30 000 liter med 20 liter i minuttet.`)
    ] },
/* ---------------------------------------------------------------- 10C */
  { navn: "Forklar og samtal", inn: [
      D`Noen trekkes ut til skriftlig eksamen i matematikk, noen til muntlig-praktisk og noen til andre fag. På **muntlig-praktisk eksamen** får du et tema eller en problemstilling og tid til å forberede deg. Så legger du fram det du har gjort, og snakker om det med faglæreren og en sensor. Læreren din sier hvor lang tid du får, og hvilke hjelpemidler som er lov der du går. Oppdaterte regler ligger på *udir.no*.

      I juni ble Jesper trukket ut. Temaet hans var *å velge mellom to tilbud*. Han brukte prisene fra våren: Runde to tok $100+150t$ kroner for $t$ timer, og verkstedet i Vika tok $400+90t$.`,
      { f: graf({ x: [0, 10], y: [0, 1600], b: 420, h: 270, steg: 1, vis: 2, stegY: 200, xnavn: "timer", ynavn: "kr", f: [{ f: x => 100 + 150 * x, navn: "Runde to", navnX: 7.2, ved: 1 }, { f: x => 400 + 90 * x, navn: "Vika", navnX: 8.6, ved: -1 }], punkt: [{ x: 5, y: 850, farge: "rod" }] }), t: "Grafene krysser i (5, 850)." },
      D`Han hadde forberedt grafen og likningen. Så kom det et spørsmål han ikke hadde tenkt på. Her er to måter å svare på:`,
      { f: `<div style="max-width:35em;margin:auto">${boble("Sensor", "«Hva skjer hvis verkstedet i Vika setter opp timeprisen til 110 kroner?»", "graa")}${boble("Svar 1", "«Da blir det dyrere hos dem.»", "oransje", true)}${boble("Svar 2", D`«Timeprisen er stigningstallet, så linja deres blir brattere. Den begynner fortsatt i 400. Da må krysningspunktet flytte seg mot høyre. Jeg kan regne det ut: $100+150t=400+110t$ gir $40t=300$, altså 7,5 timer. Vi er billigst for flere jobber enn før.»`, "gronn", true)}</div>` },
      { f: `<div style="max-width:35em;margin:auto">${boble("Sensor", "«Kan det skje at de aldri er billigst?»", "graa")}${boble("Svar 2, videre", "«Ja, hvis timeprisen deres er 150 eller mer. Da er linjene parallelle, eller så blir avstanden bare større. De har jo høyest fast pris også.»", "gronn", true)}</div>`, t: "Det første svaret er riktig. Det andre viser hva eleven kan." },
      D`Hva gjør det andre svaret bedre? Eleven *kobler* spørsmålet til matematikken (stigningstallet), *forutser* hva som skjer, *kontrollerer* det med regning og *svarer* i den virkelige situasjonen. Det er de samme tingene du kan gjøre med nesten alle spørsmål som begynner med «hva hvis».`,
      { tab: [["Middels", "Bedre"], ["Sier hva du gjorde", "Sier også hvorfor du valgte det"], ["Én metode", "To metoder, og når hver av dem passer"], ["Viser grafen", "Forklarer hva et punkt på grafen betyr"], ["Svaret er riktig", "Svaret er riktig, og du vet når det ikke gjelder"]], t: "Hva som skiller et middels og et godt svar." },
      { eks: D`Du blir spurt: «Hva betyr tallet 400 i uttrykket $400+90t$?» Bygg svaret i tre steg.`, los: [
        D`*I matematikken:* Det er konstantleddet, der grafen krysser $y$-aksen.`,
        D`*I situasjonen:* Det er det kunden betaler selv om reparasjonen nesten ikke tar tid, altså den faste prisen.`,
        D`*En følge:* Derfor lønner Vika seg dårlig for korte jobber. For en halvtime blir det $400+45=445$ kroner, mot 175 hos Runde to.`] },
      { tenk: D`Hva kan du si hvis du ikke forstår spørsmålet, eller ikke vet svaret?`, svar: D`Be om å få spørsmålet på en annen måte. Si hva du *vet*: «Jeg er ikke sikker, men jeg kan prøve med et eksempel.» Så prøver du med et tall. Samtalen skal vise hva du kan, og det er lov å tenke høyt.` },
      { regel: D`Koble til matematikken → forutsi → kontroller med tall → svar i situasjonen. Øv med en venn som stiller tre spørsmål: *Hvorfor? Hva hvis? Hvordan vet du det?*`, navn: "Når du skal svare muntlig" }
    ], oppg: [
      O(1, D`Forklar til en som går i 8. klasse: Hva er forskjellen på 5 % og 5 prosentpoeng? Bruk et eksempel.`, D`For eksempel: Går renta fra 4 % til 5 %, er det 1 prosentpoeng, men 25 % høyere rente.`),
      O(2, D`Fortell hva punktet (5, 850) på grafen betyr. Bruk ordene *timer*, *kroner* og *lik*.`, D`For eksempel: Når reparasjonen tar 5 timer, er prisen lik hos begge, 850 kroner.`),
      O(3, D`Hva hvis Runde to hadde tatt 200 kr fast i stedet for 100? Svar med de fire stegene i regelen.`, D`Linja flyttes opp, men er like bratt. Krysningen kommer tidligere. $200+150t=400+90t$ gir $t=3\frac{1}{3}$. Vika blir billigst alt etter 3 timer og 20 minutter.`),
      O(3, D`Velg én av oppgavene du har løst i kapittel 5. Forklar løsningen høyt på ett minutt uten å se på arket. Hva glemte du?`, D`Åpen oppgave. Vanlige ting å glemme: hva $x$ er, enheten, og hvorfor du valgte metoden.`),
      O(4, D`Lag tre «hva hvis»-spørsmål til denne påstanden: «En sykkel til 6000 kr som synker med 20 % i året, er verdt 3072 kr etter tre år.» Svar på dem.`, D`For eksempel: Hva hvis den synker 10 %? (4374 kr) Hva hvis det går seks år? (ca. 1573 kr) Hva hvis den synker med 1200 kr i året? (2400 kr)`),
      O(4, D`En elev sier: «Jeg brukte abc-formelen fordi vi alltid gjør det.» Oppgaven var $x^2-9x=0$. Hva ville du sagt i stedet?`, D`For eksempel: «Det mangler et konstantledd, så jeg setter $x$ utenfor: $x(x-9)=0$. Da ser jeg løsningene 0 og 9 med en gang.»`),
      O(5, D`Lag en presentasjon på tre minutter over temaet *sparing* eller *form og størrelse*. Den skal ha ett spørsmål, én figur, to metoder og én begrensning. La noen stille deg tre spørsmål etterpå.`, D`Åpen oppgave. Bruk tabellen «Middels – Bedre» til å vurdere den.`)
    ] },
/* ---------------------------------------------------------------- 10D */
  { navn: "Alt om hverandre", ferd: ["m10-eksamen"], antall: [1, 1, 1, 1, 1], inn: [
      D`I denne boka har du alltid visst hvilket tema en oppgave hører til. Det står jo i overskriften. På en prøve står det ikke noe slikt, og derfor kjennes den vanskeligere enn den er. Øv på å kjenne igjen *typen* før du regner.`,
      { tab: [["Når du leser …", "… så tenk på"], ["«når koster de like mye?»", "to uttrykk satt lik hverandre"], ["to ukjente, to opplysninger", "likningssett"], ["«øker med 3 % hvert år»", D`vekstfaktor $1,03^x$`], ["«størst», «høyest», «minst»", "toppunkt eller bunnpunkt"], ["«fordeles likt på …»", "omvendt proporsjonal"], ["«minst én»", D`$1-P(\text{ingen})$`], ["«vis at», «forklar hvorfor»", "algebra med bokstaver, ikke eksempler"], ["«er det rimelig?»", "overslag og modellens grenser"]], t: "Ord som avslører hva det handler om." },
      D`Pass på: Tabellen er en hjelp, ikke en fasit. «Hvor mange prosent?» kan handle om vekst, sannsynlighet eller areal. Les hele oppgaven, og si med egne ord hva du skal finne.`,
      { eks: D`Hva slags oppgaver er dette? Finn typen, og løs. a) En sirkel har like stort areal som et kvadrat med side 10 cm. Finn radien. b) To tall har summen 20 og produktet 91. c) En vare er satt opp 25 %. Hvor mange prosent må den settes ned for å koste det samme som før?`, los: [
        D`a) *Likning med formel:* $\pi r^2=100$ gir $r^2\approx 31,8$ og $r\approx 5,6$ cm.`,
        D`b) *Andregradslikning:* $x(20-x)=91$, altså $x^2-20x+91=0$. To tall med sum 20 og produkt 91 er 7 og 13.`,
        D`c) *Vekstfaktor:* $1,25\cdot v=1$ gir $v=0,8$. Den må ned 20 %.`] },
      D`### Bruk tiden riktig
      Les først gjennom alt. Ta det du kan, og sett et merke ved resten. Det siste spørsmålet i en oppgave er ikke alltid vanskeligere enn det første, og du kan ofte svare på c) selv om du ikke fikk til b). Har du stått fast i fem minutter, går du videre. Mange ser løsningen når de kommer tilbake til den med friske øyne.

      Skriv *noe* på alle oppgavene: en figur, en formel, et overslag. Du kan få uttelling for en riktig tanke uten at svaret er riktig, men ikke for et tomt ark.`,
      { regel: D`1. Les alt.
        2. Ta det sikre først.
        3. Gå tilbake til resten.
        4. Bruk den siste tiden til å kontrollere enheter, fortegn og at du har svart på alle spørsmålene.`, navn: "Når du arbeider med et helt oppgavesett" },
      D`Ingen klarer alt. En prøve er laget for å vise forskjeller, og derfor har den noen oppgaver som få får til. Det betyr ikke at du har gjort noe galt.`
    ], oppg: [
      O(1, D`Finn bare typen: a) Et beløp dobles på 18 år. b) 48 liter fordeles på $x$ flasker. c) En ball følger $h(x)=-x^2+4x$. d) Tre is og to brus koster 155 kr.`, D`a) eksponentiell b) brøk (omvendt proporsjonal) c) andregrad d) likning med to ukjente. Du trenger én opplysning til.`),
      O(2, D`Summen av tre hele tall på rad er 96. Finn dem.`, D`$3n+3=96$ gir 31, 32 og 33.`),
      O(3, D`Prisen på en billett er satt opp to ganger, først med 10 % og så med 20 %. Nå koster den 198 kr. Hva kostet den?`, D`$198:1,32=150$ kr`),
      O(3, D`Gjennomsnittet av fem tall er 14, og medianen er 12. Finn fem tall som passer. Finnes det bare ett svar?`, D`Summen må være 70 og det midterste 12, for eksempel 8, 10, 12, 18 og 22. Det finnes mange.`),
      O(4, D`En pizza med diameter 30 cm koster 159 kr. En med diameter 40 cm koster 229 kr. Hvilken gir mest for pengene? Hvor mange prosent mer pizza får du i den store?`, D`Areal: $225\pi$ og $400\pi$. Den store har ca. 78 % mer, men koster bare 44 % mer. Den store.`),
      O(5, D`Skriv en prøve på fem oppgaver fra fem ulike kapitler i boka. Lag fasit, og bytt med noen. Hvilken var vanskeligst å lage?`, D`Åpen oppgave. Pass på at det ikke går an å se temaet av rekkefølgen.`)
    ] }
]);
BOKER["matte-10"].mer = [...(BOKER["matte-10"].mer || []), () => [
{ navn: "Klar for eksamen", laer: [
    "Regne sikkert uten hjelpemidler",
    "Planlegge oppgaver i flere steg",
    "Forklare og samtale om matematikk",
    "Kjenne igjen hva en oppgave handler om",
    "Arbeide deg gjennom et helt oppgavesett"],
  inn: [D`I juni var det stille i Hauksund. Tiendeklassingene leste til eksamen, og på døra til verkstedet hang det en lapp: «Åpent lørdag 13. juni. Siste dag. Alt skal ut.»

    Dette kapitlet er til øving. Det inneholder lite nytt stoff. Du får prøve oppgaver uten hjelpemidler, oppgaver i flere steg og en faglig samtale. Så kommer et helt øvingssett med løsninger. Til slutt får du vite hva regnskapet til Runde to viste, og hva som sto i kassaboka til Oddveig.

    Du trenger ikke være klar for alt på én gang. Velg det du er mest usikker på, og bla tilbake til kapitlet det står i.`],
  del: DEL10.flatMap(f => f()),
  sam: [
    D`Se på hele oppgaven før du regner. Velg en vei der tallene blir enkle.`,
    D`Planlegg baklengs: Hva må du vite for å finne svaret?`,
    D`Skriv ett steg per linje, og svar på det du ble spurt om, med enhet.`,
    D`Når du forklarer: Koble til matematikken, forutsi, kontroller med tall og svar i situasjonen.`,
    D`Med hjelpemidler må du skrive hva du gjorde: funksjonen, området og det du leste av.`,
    D`«Lønner det seg?» har ikke ett svar. Si hva du har regnet med, og hva du har utelatt.`],
  samf: `<div style="display:flex;flex-wrap:wrap;gap:.45em;align-items:center;justify-content:center;width:100%">${[["Forstå", "Hva skal du finne?", "bla"], ["Planlegg", "Gå baklengs", "gul"], ["Regn", "Ett steg per linje", "oransje"], ["Sjekk", "Rimelig? Enhet?", "gronn"]].map(([a, b, f]) => `<div style="padding:.5em .8em;border-radius:5px;text-align:center;line-height:1.35;background:color-mix(in srgb,${FARGE[f]} 26%,transparent)"><b>${a}</b><br>${b}</div>`).join("<b>→</b>")}</div>` }
]];
}
