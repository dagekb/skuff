/* Matte 9, kapittel 12: Penger på vei mot 10. trinn. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;
// Konsumprisindeksen, 2025 = 100. Kilde: SSB, tabell 14711
const KPI = [[1959, 6.0], [1970, 9.3], [1980, 20.8], [1990, 43.5], [2000, 54.8], [2010, 66.9], [2015, 72.6], [2020, 81.5], [2025, 100]];
const RENTE = (p, n, a = 10) => Array.from({ length: n + 1 }, (_, i) => [i, a * Math.pow(1 + p / 100, i)]);
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Penger på vei mot 10. trinn", laer: [
    "Bruke vekstfaktor til å regne med prosent i flere steg, framover og bakover",
    "Regne om priser og lønn fra ett år til et annet",
    "Forklare renters rente, og regne ut hva sparing og lån koster over tid",
    "Sammenlikne lånetilbud og kjenne igjen dyre avtaler"],
  inn: [
    { les: "Bilag 12: Regler og resultatliste", av: "Tangnes Seilforening, 1959", tekst: D`§ 4. Vinneren får vandrepokalen i ett år og 600 kr.

      § 5. Store båter går fortere enn små. Derfor regnes *korrigert tid*: seilt tid i minutter ganger $\frac{\sqrt{L}}{3}$, der $L$ er lengden i vannlinja i meter. Lavest korrigert tid vinner.

      Resultat: 1. «Havørn», 9,00 m, 494 minutter. Strøket: «Terna», 5,76 m, 600 minutter.

      *Notat med blyant:* «Terna» kom sist av alle. Om hun rundet eller ikke, er uten betydning for premien. *K. S.*` },
    D`Det siste bilaget handler om penger. 600 kroner høres ikke mye ut, men det var i 1959. Hva var de verdt? Og hva koster det å sette i stand en gammel seilbåt? Svarene trenger vekstfaktorer.`],
  del: [
/* ---------------------------------------------------------------- 12A */
  { navn: "Vekstfaktor", ferd: ["m9-vekstfaktor"], antall: [1, 0, 1, 1, 0], inn: [
      D`Øker en pris med 20 %, får du 100 % *og* 20 % av det du hadde. Det er 120 %, eller 1,20. Synker den med 20 %, er det 80 % igjen, altså 0,80. Tallet du ganger med, kalles **vekstfaktoren**.`,
      { f: stolper([["før", 100, "graa", "500 kr"], ["opp 20 %", 120, "bla", "600 kr"], ["ned 20 %", 80, "oransje", "400 kr"]], { b: 330, h: 180 }), t: D`$500\cdot 1,20=600$ og $500\cdot 0,80=400$` },
      { regel: D`Ny verdi = gammel verdi · vekstfaktor

        - Øker med $p$ %: vekstfaktoren er $1+\frac{p}{100}$.
        - Synker med $p$ %: den er $1-\frac{p}{100}$.
        - Skjer det flere endringer etter hverandre, *ganger* du vekstfaktorene.
        - Skal du tilbake, *deler* du på vekstfaktoren.`, navn: "Vekstfaktor" },
      D`Hvorfor ganger vi, og legger ikke sammen prosentene? Fordi den andre prosenten regnes av et nytt tall. 20 % opp og så 20 % ned gir $1,20\cdot 0,80=0,96$. Du ender 4 % *under* der du begynte, for de 20 prosentene du mistet, ble regnet av et større beløp enn de 20 du fikk.`,
      { eks: D`En jakke er satt ned 25 % og koster nå 600 kr. Hva kostet den før?`, los: [
        D`Vekstfaktoren er 0,75: $\text{før}\cdot 0,75=600$.`,
        D`Del: $600:0,75=800$ kr.`,
        D`Legger du 25 % på 600, får du 750. Det er feil, for de 25 prosentene var regnet av den *gamle* prisen.`] },
      D`### Finn prosenten
      Vet du både gammel og ny verdi, deler du den nye på den gamle. Går leien fra 6000 til 6900 kr, er vekstfaktoren $6900:6000=1,15$, og økningen er 15 %. Går den fra 6000 til 5100, er den 0,85. Da mangler det 0,15 på 1, og nedgangen er 15 %. Den gamle verdien skal alltid stå nederst, for det er den endringen måles mot.

      Vekstfaktoren har en fordel til: Den gjør lange regnestykker korte. Endrer noe seg med 3 % hvert år i ti år, slipper du ti mellomregninger. Du ganger med $1,03^{10}$, og det er omtrent 1,34.

      ### Hva er 600 kroner fra 1959 verdt?
      Statistisk sentralbyrå måler hvert år hva vanlige varer og tjenester koster, og regner det om til en **prisindeks**. I 2025 er den satt til 100. I 1959 var den 6,0. Det som kostet 6 kroner i 1959, kostet altså i gjennomsnitt 100 kroner i 2025. Noe er blitt langt dyrere enn det, som boliger, og noe billigere, som elektronikk.`,
      { f: kurve([["", KPI, "bla"]], { x: [1959, 2025], y: [0, 100], steg: 11, stegY: 20, h: 230 }), t: "Konsumprisindeksen, 2025 = 100. Kilde: SSB, tabell 14711." },
      { eks: D`Regn om premien på 600 kr til 2025-kroner.`, los: [
        D`Vekstfaktoren fra 1959 til 2025 er $\frac{100}{6,0}\approx 16,7$.`,
        D`$600\cdot \frac{100}{6,0}=10\,000$ kr.`,
        D`Indeksen er oppgitt med én desimal, så svaret er omtrent. Med 5,95 eller 6,05 blir det 10 100 eller 9900 kr.`] },
      { eks: D`Gjennomsnittslønna for heltidsansatte var 45 040 kr i måneden i 2015 og 64 650 kr i 2025 (SSB). Prisindeksen gikk fra 72,6 til 100. Fikk folk bedre råd?`, los: [
        D`Lønna: $\frac{64\,650}{45\,040}\approx 1,435$, altså opp 43,5 %.`,
        D`Prisene: $\frac{100}{72,6}\approx 1,377$, altså opp 37,7 %.`,
        D`$\frac{1,435}{1,377}\approx 1,042$. Lønna kjøpte omtrent 4 % mer i 2025 enn i 2015. Dette kalles vekst i **reallønn**.`] },
      { feil: D`5 % økning gir vekstfaktoren 1,5.`, rett: D`1,5 er 50 % økning. 5 % er $0,05$, så vekstfaktoren er 1,05.` }
    ], oppg: [
      O(1, D`Skriv vekstfaktoren: a) opp 12 % b) ned 8 % c) opp 2,5 % d) opp 100 %`, D`a) 1,12 b) 0,92 c) 1,025 d) 2`),
      O(2, D`Hvor mange prosent endring er det når vekstfaktoren er a) 1,07 b) 0,65 c) 3 d) 0,995?`, D`a) opp 7 % b) ned 35 % c) opp 200 % d) ned 0,5 %`),
      O(2, D`En sykkel til 8000 kr settes ned 30 %. Senere settes den nye prisen ned 20 % til. Hva koster den? Hvor mange prosent er den satt ned i alt?`, D`$8000\cdot 0,7\cdot 0,8=4480$ kr. $0,7\cdot 0,8=0,56$, så den er satt ned 44 %, ikke 50 %.`),
      O(3, D`Prisen med 25 % merverdiavgift er 1250 kr. Hva er prisen uten? Hvor mange prosent av prisen i butikken er avgift?`, D`$1250:1,25=1000$ kr. $\frac{250}{1250}=20$ % av butikkprisen.`),
      O(3, D`En vare kostet 80 kr i 1990, da prisindeksen var 43,5. I 2025 kostet den 150 kr (indeks 100). Har den blitt dyrere eller billigere enn andre varer?`, D`$80\cdot \frac{100}{43,5}\approx 184$ kr. Den koster bare 150, så den er blitt billigere enn resten.`),
      O(4, D`En butikk setter opp prisene 25 % og reklamerer så med «20 % avslag på alt». Regn ut, og kommenter.`, D`$1,25\cdot 0,80=1$. Prisen er som før. Slik reklame er ikke lov: Avslaget skal regnes fra den laveste prisen varen har hatt de siste 30 dagene.`),
      O(4, D`En aksje synker 50 %. Hvor mange prosent må den stige for å komme tilbake? Finn svaret for et fall på 20 % og 90 % også. Hva ser du?`, D`100 %, 25 % og 900 %. Vekstfaktoren tilbake er 1 delt på vekstfaktoren ned. Jo større fall, desto brattere er veien opp.`),
      O(5, D`Fra 2015 til 2025 økte prisene med faktoren 1,377. Hvor mange prosent ble det i året, hvis økningen var like stor hvert år? Prøv deg fram med kalkulator: $1,03^{10}$, $\;1,035^{10}$ og videre.`, D`$1,03^{10}\approx 1,344$ er for lite, og $1,035^{10}\approx 1,411$ er for mye. $1,0325^{10}\approx 1,377$, altså omtrent 3,3 %. Å dele 37,7 % på 10 gir 3,8 %, som er for mye.`)
    ] },
/* ---------------------------------------------------------------- 12B */
  { navn: "Sparing og lån", ferd: ["m9-laan"], antall: [1, 1, 0, 0, 1], inn: [
      D`**Rente** er leie for penger. Setter du penger i banken, leier banken dem av deg. Låner du, er det du som betaler leien. Rentesatsen gjelder for ett år hvis ikke noe annet står.

      Setter du inn 10 000 kr til 5 %, har du 10 500 kr etter ett år. Året etter får du rente av *hele* beløpet, altså også av renten fra i fjor. Det kalles **renters rente**. Hvert år ganger du med 1,05.`,
      { f: kurve([["renters rente", RENTE(5, 40), "bla"], ["bare rente", [[0, 10], [40, 30]], "oransje", true]], { x: [0, 40], y: [0, 80], steg: 10, stegY: 20, prikk: false, h: 240 }), t: "10 000 kr til 5 % i 40 år, i tusen kroner. Den stiplede linja viser 500 kr i rente hvert år uten renters rente." },
      { regel: D`Etter $n$ år med $p$ % rente i året:

        $$\text{beløp}=\text{start}\cdot \left(1+\frac{p}{100}\right)^n$$`, navn: "Renters rente" },
      D`Etter ti år er forskjellen mellom kurvene liten. Etter førti har den ene vokst til 70 000 og den andre til 30 000. Tid betyr mer enn de fleste tror, både når du sparer, og når du skylder.`,
      { eks: D`Hvor mange år tar det før 10 000 kr er blitt til 20 000 kr med 5 % rente? La en datamaskin prøve seg fram.`, f: kode(["saldo = 10000", "aar = 0", "while saldo < 20000:", "    saldo = saldo * 1.05", "    aar = aar + 1", "print(aar, round(saldo))"], { ut: ["15 20789"] }), los: [
        D`Løkka går så lenge det er mindre enn 20 000 på kontoen. Etter 14 år er det 19 799, og etter 15 år 20 789.`,
        D`En tommelregel gir nesten det samme uten datamaskin: Del 72 på rentefoten. $72:5=14,4$ år.`] },
      D`### Å låne
      Hver gang du betaler på et lån, betaler du et **terminbeløp**. Det består av to deler: **avdraget**, som gjør lånet mindre, og **rentene**, som er prisen for å låne. Tabellen viser et lån på 60 000 kr til 8 % rente, der avdraget er like stort hvert år i tre år.`,
      { tab: [["År", "Renter", "Avdrag", "Å betale"], ["1", "4800", "20 000", "24 800"], ["2", "3200", "20 000", "23 200"], ["3", "1600", "20 000", "21 600"]], t: "Restlånet er 60 000, 40 000 og 20 000 kr når året begynner." },
      D`Et slikt lån kalles **serielån**. Rentene synker fordi du skylder mindre og mindre. Til sammen koster det $4800+3200+1600=9600$ kr å låne pengene. Mange lån er i stedet **annuitetslån**, der terminbeløpet er like stort hver gang. Da er avdragene små i starten, og lånet blir litt dyrere i alt, men det er lettere å planlegge.`,
      { eks: D`Tangnes Seilforening vil sette i stand «Terna» til jubileet. Det koster 180 000 kr. Banken tilbyr et serielån over 5 år til 6 % rente. Hva må klubben betale det første og det siste året, og hva koster lånet i alt?`, los: [
        D`Avdraget er $180\,000:5=36\,000$ kr hvert år.`,
        D`År 1: $180\,000\cdot 0,06=10\,800$ kr i rente, i alt 46 800 kr.`,
        D`Rentene synker med $36\,000\cdot 0,06=2160$ kr hvert år. Det siste året er de 2160 kr, i alt 38 160 kr.`,
        D`Alle rentene: $10\,800+8640+6480+4320+2160=32\,400$ kr.`] },
      D`### Når lån blir dyrt
      Kredittkort og forbrukslån har mye høyere rente enn boliglån, for banken har ingen sikkerhet i noe du eier. I tillegg kommer gebyrene. Se etter den **effektive renten**. Den tar med alt og er den eneste som kan sammenliknes mellom banker. «Rentefritt» betyr ikke gratis. Er du under 18 år, kan du ikke ta opp lån på egen hånd.`,
      { feil: D`20 % rente på kredittkortet i 5 år er 100 %, så gjelda dobler seg.`, rett: D`Med renters rente blir det $1,20^5\approx 2,49$. Gjelda er nesten to og en halv gang så stor hvis du ikke betaler noe.` }
    ], oppg: [
      O(1, D`Du setter 4000 kr i banken til 3 % rente. Hvor mye får du i rente på ett år? Hva står på kontoen etter to år?`, D`120 kr. $4000\cdot 1,03^2=4243,60$ kr.`),
      O(2, D`Et lån er på 30 000 kr med 9 % rente og avdrag på 10 000 kr i året. Lag tabellen.`, D`Renter: 2700, 1800 og 900. Å betale: 12 700, 11 800 og 10 900. Renter i alt: 5400 kr.`),
      O(3, D`En telefon koster 9000 kr kontant. På avbetaling er det 24 måneder à 425 kr og 495 kr i etablering. Hvor mye dyrere er det i kroner og i prosent?`, D`$24\cdot 425+495=10\,695$ kr. 1695 kr dyrere, altså omtrent 19 %.`),
      O(3, D`Bruk regelen om 72: Hvor lenge tar det å doble pengene med 2 %, 4 % og 8 % rente? Kontroller den siste med $1,08^9$.`, D`36, 18 og 9 år. $1,08^9\approx 1,999$.`),
      O(3, D`Du får 4 % rente i banken, og prisene stiger 3 %. Har du blitt rikere? Regn med vekstfaktorer.`, D`$\frac{1,04}{1,03}\approx 1,0097$. Du kan kjøpe omtrent 1 % mer enn før.`),
      O(4, D`To søsken: Den ene sparer 10 000 kr når hen er 20 år og lar dem stå til hen er 60. Den andre sparer 20 000 kr når hen er 40. Begge får 5 % i året. Hvem har mest ved 60?`, D`Den første: $10\,000\cdot 1,05^{40}\approx 70\,400$ kr. Den andre: $20\,000\cdot 1,05^{20}\approx 53\,100$ kr.`),
      O(4, D`En venn vil låne 2000 kr av en nettside i 30 dager. Gebyret er 250 kr. «Det er bare 12,5 %», sier hen. Hva blir det på et år hvis lånet fornyes hver måned? Hva ville du sagt?`, D`Bare gebyrene blir 3000 kr, mer enn hele lånet. Legges gebyret til lånet hver gang, blir faktoren $1,125^{12}\approx 4,1$. Det er bedre å vente, eller å spørre noen hjemme.`),
      O(5, D`Lag et regneark for et serielån der du kan endre lånebeløp, rente og antall år. Hvilke celler trenger dollartegn? Undersøk hva som gjør lånet dyrest: dobbelt så høy rente eller dobbelt så mange år.`, D`Cellene med rente og avdrag må låses. Står renten i B2 og restgjelden i B5, er renten i kroner =B5*$B$2. Lånet på 180 000 kr: 12 % rente gir 64 800 kr i rente. 6 % i 10 år gir 59 400 kr. Dobbel rente er litt dyrest.`)
    ] },
/* ---------------------------------------------------------------- 12C */
  { navn: "Test deg selv", inn: [
      D`Her er det penger i alle oppgavene. Skriv alltid opp vekstfaktoren før du regner, og spør til slutt om svaret er rimelig. Et tilbud som ser for godt ut, er en prosentoppgave noen håper at du ikke regner ut. Og husk at prosent alltid er prosent *av* noe. Finn ut hva, så er halve jobben gjort.`,
      { eks: D`Et fond stiger 20 % det første året, synker 25 % det andre og stiger 10 % det tredje. Du satte inn 10 000 kr. Hva har du igjen? Hvor mange prosent har fondet endret seg i alt?`, los: [
        D`$1,20\cdot 0,75\cdot 1,10=0,99$. Det er 1 % ned.`,
        D`$10\,000\cdot 0,99=9900$ kr.`,
        D`Legger du sammen prosentene, får du $20-25+10=5$ og tror at du har tjent penger.`] },
      D`### Protokollen, linje 12
      Sand skriver: *«Terna» kom sist av alle. Om hun rundet eller ikke, er uten betydning for premien.*

      Det første er sant. Men en seilas med respitt vinnes ikke av den som kommer først i mål. Den vinnes av den som seiler best *med den båten hen har*, og derfor finnes § 5. Vi setter inn i formelen.

      - «Havørn»: $494\cdot \frac{\sqrt{9,00}}{3}=494\cdot 1=494$ minutter.
      - «Terna»: $600\cdot \frac{\sqrt{5,76}}{3}=600\cdot \frac{2,4}{3}=480$ minutter.

      Skriv *holder ikke*. Rundet Astri Vollan fyret, slo hun regattasjefens båt med 14 minutter i korrigert tid. I kapittel 5 fant du at «Terna» burde bruke 1,25 ganger så lang tid som «Havørn». $494\cdot 1,25=617,5$ minutter er altså det man kunne vente av henne. Hun brukte 600.

      Er det rettferdig at en båt som er nesten to timer seinere i mål, vinner? Det kan man diskutere, men regelen sto der før starten, og den var lik for alle. Regattaer bruker fortsatt målebrev og omregning av tid, for ellers ville den som har råd til den lengste båten, vunnet hver gang.

      Hva kostet det å bli strøket? En pokal i ett år og 600 kroner, som svarer til omtrent 10 000 kroner i dag. For en sekstenåring i 1959 var det mye penger. Likevel er det neppe det hun har tenkt på siden.

      Nå har protokollen tolv linjer. Bla tilbake og les den fra begynnelsen, før du går videre til dommen. Har du skrevet *vet ikke ennå* eller et spørsmål i margen noe sted? Prøv å svare selv først. Alt du trenger, står i bilagene.

      ### Før du begynner
      - Opp eller ned? Skriv vekstfaktoren før du regner.
      - Flere endringer: gang. Tilbake: del.
      - Prosent av *hva*?
      - Rente per år eller per måned? Er gebyrene med?`
    ], oppg: [
      O(1, D`En leie på 7500 kr øker med 4 %. Hva blir den?`, D`$7500\cdot 1,04=7800$ kr`),
      O(1, D`Forklar forskjellen på avdrag, renter og terminbeløp.`, D`Avdraget er det du betaler tilbake av lånet. Rentene er prisen for å låne. Terminbeløpet er begge deler til sammen.`),
      O(2, D`En pc koster 6800 kr etter 15 % avslag. Hva kostet den før?`, D`$6800:0,85=8000$ kr`),
      O(2, D`Du har 15 000 kr til 4 % rente. Hvor mye er det etter 5 år? Hvor mye av det er rente?`, D`$15\,000\cdot 1,04^5\approx 18\,250$ kr, og omtrent 3250 kr av det er rente.`),
      O(3, D`Prisen på en vare er 40 kr i dag og stiger 3 % i året. Lag en formel for prisen etter $x$ år. Hva koster den om 10 år? Er dette en lineær modell?`, D`$y=40\cdot 1,03^x$. Om 10 år: omtrent 53,80 kr. Den er ikke lineær, for økningen i kroner blir større for hvert år.`),
      O(3, D`Noen tjente 1100 kr i måneden i 1959. Hva svarer det til i 2025-kroner? Bruk prisindeksen, 6,0 og 100.`, D`$1100\cdot \frac{100}{6,0}\approx 18\,300$ kr i måneden.`),
      O(4, D`Lønn A stiger med 1000 kr hvert år fra 30 000 kr i måneden. Lønn B stiger med 3 % fra samme beløp. Hvilken er høyest etter 1, 5 og 10 år? Forklar.`, D`A: 31 000, 35 000 og 40 000. B: 30 900, 34 778 og 40 317. A leder først, men 3 % av et voksende beløp blir til slutt mer enn 1000 kr.`),
      O(4, D`En avis skriver: «Boligprisene falt 10 % i fjor, men har nå tatt igjen alt etter en oppgang på 10 %.» Rett den.`, D`$0,90\cdot 1,10=0,99$. De er fortsatt 1 % lavere. Oppgangen måtte vært omtrent 11,1 %.`),
      O(5, D`Lag en oppgave om et tilbud som *ser* billig ut, men er dyrere enn det andre tilbudet når alt er regnet med. Tallene skal være realistiske. Bytt med en annen.`, D`Åpen oppgave. For eksempel lav månedspris med etableringsgebyr og lang bindingstid mot høyere månedspris uten. Løsningen må vise totalsummen for begge.`)
    ] },
/* ---------------------------------------------------------------- 12D */
  { navn: "Dommen", inn: [
      D`Juryen hadde et kart og en klokke. Begge var i orden. Det var også regnestykkene. Hvordan kunne svaret da bli feil? La oss ta dem én om gangen.

      ### Kartet
      Astri styrte 214° i fem timer, og loggen viste 25 nautiske mil. Avisa tegnet det rett inn i kartet og havnet 7 nautiske mil fra fyret. Men kursen og loggen forteller hvordan båten beveget seg *gjennom vannet*. To dager før hadde Astri målt at vannet selv flyttet seg mot nordvest med 1,4 knop.`,
      { f: kart({ vis: ["rett", "logg"], k: 13, tekst: { rett: "24 nm over grunnen", logg: "25 nm i vannet" }, ekstra: (X, Y, q) => { const a = q(NM(214, 25)), b = q(NM(230, 24)); return L(a[0], a[1], a[0] + (b[0] - a[0]) * .9, a[1] + (b[1] - a[1]) * .9, { f: "rod", b: 4, pil: true }) + tx((a[0] + b[0]) / 2 - 12, (a[1] + b[1]) / 2 + 22, "strøm 7 nm", { f: "rod", a: "end" }); }, alt: "Kart der 25 nautiske mil gjennom vannet og 7 nautiske mil strøm mot nordvest til sammen fører fra Tangnes til Gråskallen" }), t: "Det svarte er veien gjennom vannet, det røde er det vannet flyttet seg. Til sammen ender de på fyret." },
      { eks: D`Hvor kom «Terna» når strømmen regnes med?`, los: [
        D`På 5 timer flytter vannet seg $1,4\cdot 5=7$ nautiske mil mot nordvest. Det er nøyaktig avstanden fra avisas endepunkt til fyret, og retningen er riktig.`,
        D`$7^2+24^2=49+576=625=25^2$. Derfor gikk tallene opp så pent i kapittel 3: Strømmen gikk langs land, på tvers av veien til fyret, og da blir trekanten rettvinklet.`,
        D`Over grunnen gikk hun 24 nautiske mil på 5 timer, altså 4,8 knop.`,
        D`Hjem gjorde hun det samme speilvendt. Retningen var 50°, og hun styrte 66°.`] },
      D`Tallet 214 var altså ingen feil. Hun pekte baugen 16 grader til side for å komme rett fram. Derfor var fyret «litt om styrbord» hele tiden, og derfor sto det «der det sto». Juryen brukte det beste beviset hennes som bevis mot henne.

      ### Klokka
      Fra 10.00 til 14.00 er det fire timer, hvis det er samme klokke. Les det nederste på avissida i bilag 7: «Alle tider er sommertid.» Det måtte stå der, for sommertid var nytt. Norge hadde innført den igjen søndag 15. mars 1959. På brygga ble klokka stilt fram. Fyrvokteren førte journalen i normaltid, slik at dagene kunne sammenliknes hele året, og «Ternas» klokke gikk også på normaltid.`,
      { f: dobbel([[0, "09.00"], [.5, "14.00"], [1, "19.00"]], [[0, "10.00"], [.5, "15.00"], [1, "20.00"]], { navn: ["fyret og «Terna»", "brygga"] }), t: "Start, rundet og i mål på begge klokkene. Det er fem timer hver vei." },
      D`Med fem timer til fyret er farten 4,8 knop, godt under skrogfarten på 5,8. Og «Havørn», som med juryens klokke gikk fortere enn en slik båt kan, får nå 5,8 knop, mens skrogfarten er 7,3. Alle elleve tidene faller på plass på en gang. Det er slik det skal være når en forklaring er riktig.

      ### Hva vi ikke vet
      Vi vet ikke om strømmen var nøyaktig 1,4 knop også på lørdag. Var den 1,2 eller 1,6, passerte hun én nautisk mil fra skjæret. Da ville hun likevel hørt tåkeluren, og kunne rettet opp. Vi har heller ingen som så seilnummeret. Men tre uavhengige kilder passer sammen: loggen, fyrjournalen og «Havørns» egen bok. Vi vet heller ikke hva Konrad Sand tenkte. Han kan ha tatt feil i god tro. Det som var galt, er at han dømte alene i en sak der han selv hadde noe å tjene.`,
      { les: "Vedtak", av: "Tangnes Seilforening, styremøte høsten 2026", tekst: D`1. «Terna» rundet Gråskallen fyr 20. juni 1959 kl. 14.00 normaltid. Strykningen var feil og oppheves.
        2. Vinner av seilasen i 1959 er Astri Vollan, med 480 minutter korrigert tid.
        3. Premien betales ut, regnet om til dagens kroner.
        4. Lørdag 19. juni 2027 seiler «Terna» samme løype på nytt, med følgebåt.

        *Nora Lien, styreleder*` },
      D`Nora Lien ringte og leste opp vedtaket. Det var stille en stund. Så sa Astri Vollan, 83 år: «Jeg visste det jo. Det var dere som måtte regne.» Premien sa hun ja takk til. Men først ville hun ha igjen loggboka si.

      I dag ville ingen klubb sluppet en sekstenåring alene ut på 48 nautiske mil, og det er bra. I 2027 blir de fire om bord. Alle har på vest, for det er påbudt i små båter i fart, og alle har sovet godt. De har VHF, GPS og et kart på papir, og de melder fra til Kystradioen, som har nummer 120, før de går. Og kvelden før skal noen måle strømmen.`
    ], oppg: [
      O(1, D`Regn ut farten til «Terna» på veien ut og i hele seilasen, i knop over grunnen. Bruk 24 nautiske mil hver vei og 10 timer i alt.`, D`4,8 knop begge deler.`),
      O(2, D`«Havørn» rundet kl. 14.07 på samme klokke som startskuddet 10.00. Regn ut farten, og sammenlikn med skrogfarten 7,3 knop.`, D`$24:\frac{247}{60}\approx 5,8$ knop. Det er godt under.`),
      O(3, D`To av juryens påstander fikk *holder* i protokollen, linje 1 og 2. Forklar hvordan konklusjonen likevel kunne bli gal.`, D`Regnestykkene var riktige, men forutsetningene var gale: at klokkene var stilt likt, og at en båt på 214° også beveger seg mot 214° over bunnen.`),
      O(3, D`Tenk deg at strømmen i 2027 måles til 1,1 knop mot nordvest, og at «Terna» gjør 5,0 knop gjennom vannet. Hvor fort går de over grunnen? Hvor lenge er de på vei til fyret?`, D`$\sqrt{5,0^2-1,1^2}\approx 4,88$ knop. $24:4,88\approx 4,92$ timer, altså 4 timer og 55 minutter.`),
      O(4, D`Astri hadde verken kalkulator eller GPS. Vis hvordan hun kunne finne kursen med blyant, passer og gradskive. Bruk 1 cm for 1 knop. Hvilken kurs får du hvis strømmen er 1,1 knop?`, D`Tegn linja mot fyret (230°). Sett av strømmen fra startpunktet, 1,4 cm mot 320°. Slå en bue på 5 cm fra enden av den, så den treffer linja. Streken dit er kursen: 214°. Med 1,1 cm blir den omtrent 217°.`),
      O(4, D`Skriv dommen på høyst 100 ord til en som ikke kan Pytagoras. Ingen formler.`, D`Den bør forklare to ting: at vannet flyttet båten, så hun måtte styre skrått, og at to klokker var stilt med en times forskjell. Den bør også si hvor sikkert det er.`),
      O(4, D`En skeptiker sier: «Dere har funnet to unnskyldninger, en for kartet og en for klokka. Med nok unnskyldninger kan man forklare alt.» Hva svarer du? Hvilke bilag støtter hver av forklaringene uten å komme fra Astri?`, D`Klokka: «Havørns» logg, avissida og farten til alle de andre båtene. Strømmen: Den ble målt to dager *før* seilasen, og avviket på kartet er like stort som regnestykket gir. Forklaringene kan prøves, og det gjør dem til mer enn unnskyldninger.`),
      O(5, D`Lag din egen mappe med tre bilag, der et riktig regnestykke gir galt svar fordi en forutsetning er feil. Velg noe annet enn klokker og strøm. La en annen løse saken.`, D`Åpen oppgave. Gode forutsetninger å gjemme feil i: måleenheter, målestokk, prosent av hva, et gjennomsnitt der medianen passer bedre, eller et diagram der aksen er kuttet.`)
    ] }
  ],
  sam: [
    D`Ny verdi = gammel verdi · vekstfaktor. Opp 5 % er 1,05, og ned 5 % er 0,95.`,
    D`Flere endringer etter hverandre: gang vekstfaktorene. Tilbake til det opprinnelige: del.`,
    D`Prisindeksen gjør det mulig å sammenlikne penger fra ulike år.`,
    D`Renters rente: Beløpet ganges med samme tall hvert år, så veksten blir større og større.`,
    D`Terminbeløp = avdrag + renter. Bare avdraget gjør lånet mindre. Sammenlikn lån med effektiv rente.`,
    D`Et regnestykke er aldri sikrere enn det du gikk ut fra før du begynte å regne.`] }
]];
}
