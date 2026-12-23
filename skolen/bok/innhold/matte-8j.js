/* Matte 8, kapittel 10: Prosent. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
// Prosentlinje: prosent over, tallene under. merk: [[prosent, "under", "over"]]
const plinje = (hel, merk, { fyll = 0, farge = "bla", enhet = "" } = {}) => { const x0 = 26, b = 368, X = p => x0 + p / 100 * b; let s = R(x0, 34, b, 30, "var(--kort)", { w: 1.8 }) + (fyll ? R(x0, 34, X(fyll) - x0, 30, farge, { w: 1.8, o: .6 }) : ""); [[0, "0", "0 %"], ...merk, [100, hel, "100 %"]].forEach(([p, u, o]) => { s += L(X(p), 28, X(p), 70, { b: 1.8 }) + tx(X(p), 20, o, { s: 15.5, f: p && p < 100 ? "rod" : undefined }) + tx(X(p), 88, u, { s: 15.5, f: p && p < 100 ? "bla" : undefined }); }); return svg(420, 98, s, "Prosentlinje med prosent over og tall under" + enhet, 500); };
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Prosent", laer: [
    "Finne delen, prosenten eller det hele, på flere måter",
    "Regne ut prosentvis økning og nedgang",
    "Skille mellom prosent og prosentpoeng",
    "Vurdere om en påstand med prosent er riktig"],
  inn: [D`Uke 30. 144 av de 240 elevene på skolen er medlemmer. I lokalavisa står det at «over halvparten av ungdommene bruker hallen». Idris vil heller skrive et tall. Han vil også vite hvor stor del av utgiftene lyset er, og hvor stor del av det de må kvitte seg med.

    «Hvor stor del» er et spørsmål om **prosent**. Du kan en god del om det fra før. Her setter vi det i system.`],
  del: [
  { navn: "Delen, prosenten og det hele", ferd: ["m8-prosent"], antall: [1, 1, 1, 0, 0], inn: [
      D`**Prosent** betyr «av hundre». 35 % er $\frac{35}{100}=0,35$. Prosent, brøk og desimaltall er tre måter å skrive det samme på.

      Alle oppgaver med prosent handler om tre størrelser: **det hele**, **delen** og **prosenten**. Kjenner du to av dem, kan du finne den tredje.`,
      { f: plinje("240", [[60, "144", "60 %"]], { fyll: 60 }), t: "144 av 240 elever er 60 %. Prosenten står over, antallet under." },
      D`### Finne delen
      Hva er 35 % av 240? Her er tre måter som er like riktige:

      - **Via 1 %:** 1 % av 240 er $240:100=2,4$. 35 % er $35\cdot 2,4=84$.
      - **Med desimaltall:** $0,35\cdot 240=84$.
      - **Sett sammen lette biter:** 10 % er 24, så 30 % er 72. 5 % er halvparten av 10 %, altså 12. $72+12=84$.

      Den siste er best i hodet. Den andre er best på kalkulator og i regneark. Den første er best når du ikke husker noen av de andre, for den virker alltid. Gjør gjerne overslag først: 35 % er litt over en tredel, og en tredel av 240 er 80. Da vet du at 8,4 og 840 er feil svar før du har begynt.`,
      { eks: D`**Finne prosenten.** I uke 10 var 96 av de 240 elevene medlemmer. Hvor mange prosent er det?`, los: [
        D`Skriv delen over det hele: $\frac{96}{240}$.`,
        D`Forkort, eller del: $\frac{96}{240}=\frac{2}{5}=0,4=40\,\%$.`,
        D`Kontroll: 10 % av 240 er 24, og $4\cdot 24=96$.`] },
      { eks: D`**Finne det hele.** Idris vet at lyset koster 10 800 kr i året, og at det er 30 % av alle utgiftene. Hvor store er utgiftene til sammen?`, f: plinje("?", [[30, "10 800", "30 %"]], { fyll: 30, farge: "gul" }), los: [
        D`30 % er 10 800 kr. Da er 10 % en tredel av det: 3600 kr.`,
        D`100 % er ti ganger så mye: 36 000 kr.`,
        D`Du kan også bruke en likning. La $x$ være det hele: $0,30x=10\,800$, som gir $x=\frac{10\,800}{0,30}=36\,000$.`] },
      { regel: D`$$\text{del}=\text{prosent}\cdot\text{det hele}$$

        der prosenten skrives som desimaltall (30 % er 0,30). De to andre finner du ved å snu formelen:

        $$\text{prosent}=\frac{\text{del}}{\text{det hele}}\qquad\text{det hele}=\frac{\text{del}}{\text{prosent}}$$`, navn: "De tre spørsmålene" },
      { feil: D`$5\,\%$ skrives $0,5$.`, rett: D`5 % er $\frac{5}{100}=0,05$. $0,5$ er 50 %. Tenk på 5 % av 200 kr: Det er 10 kr, ikke 100.` },
      D`Er delen svært liten, brukes ofte **promille** (‰), som betyr «av tusen». 1 ‰ er 0,1 %.

      Legg merke til at det hele ikke alltid er et stort tall, og at delen kan være *større* enn det hele. Trengte du 200 kr og fikk inn 260, har du 130 % av det du trengte. Men 130 % av elevene på en skole kan ikke være medlemmer. Det er situasjonen som avgjør.`,
      { tenk: D`Hva er størst: 18 % av 50 eller 50 % av 18? Regn ut begge. Hvorfor blir det slik, og hvordan kan du bruke det til å regne ut 24 % av 75 i hodet?`, svar: D`Begge er 9. $0,18\cdot 50$ og $0,50\cdot 18$ er begge $\frac{18\cdot 50}{100}$, og faktorenes rekkefølge spiller ingen rolle. 24 % av 75 er det samme som 75 % av 24, altså 18.` }
    ], oppg: [
      O(1, abc(D`Regn ut i hodet.`, "10 % av 350", "25 % av 80", "50 % av 46", "1 % av 700"), svar("35", "20", "23", "7")),
      O(1, abc(D`Skriv som prosent.`, "0,07", D`$\frac{3}{4}$`, "1,2", D`$\frac{1}{8}$`), svar("7 %", "75 %", "120 %", "12,5 %")),
      O(2, D`Av 60 straffekast ble 45 mål. Hvor mange prosent er det?`, D`$\frac{45}{60}=0,75=75\,\%$`),
      O(2, D`Finn 35 % av 160 på to ulike måter.`, D`56. For eksempel $0,35\cdot 160$, eller $48+8$ (30 % og 5 %).`),
      O(3, D`12 % av et beløp er 54 kr. Hva er hele beløpet?`, D`1 % er 4,50 kr, så hele beløpet er 450 kr.`),
      O(3, D`En pose på 175 gram potetgull inneholder 33 % fett. Hvor mange gram fett er det? En tallerken linsesuppe på 400 gram inneholder 3 % fett. Hvor mye er det?`, D`Omtrent 58 gram, og 12 gram.`),
      O(4, D`I en klasse er 40 % av elevene med i korps. 75 % av dem spiller et blåseinstrument. Hvor mange prosent av *klassen* er det? Klassen har 20 elever. Kontroller svaret med antall.`, D`$0,75\cdot 0,40=0,30$, altså 30 %. 8 elever er i korpset, og 6 av dem blåser. $\frac{6}{20}=30\,\%$.`),
      O(4, D`Skole A har 180 elever, og 45 % av dem sykler. Skole B har 420 elever, og 30 % sykler. Hvor mange prosent sykler av alle elevene til sammen? Hvorfor er ikke svaret 37,5 %?`, D`81 og 126 er 207 elever av 600, altså 34,5 %. Skole B er størst og teller mest, så svaret ligger nærmest 30.`),
      O(5, D`Friske agurker er 96 % vann. En kilo agurk får ligge og tørke til den er 92 % vann. Hvor mye veier den da? Gjett først. Tips: Hvor mye veier det som ikke er vann?`, D`40 gram er ikke vann, og det forsvinner ikke. Etterpå er de 40 grammene 8 %. Da er hele agurken $\frac{40}{0,08}=500$ gram. Den har mistet halve vekten.`)
    ] },
/* ---------------------------------------------------------------- 10B */
  { navn: "Endring og prosentpoeng", inn: [
      D`I uke 20 var det 120 medlemmer. I uke 30 var det 144. Hvor mange prosent har medlemstallet økt?

      Økningen er 24. Men 24 av *hva*? En prosentvis endring måles alltid mot det du **startet** med, altså 120: $\frac{24}{120}=0,20=20\,\%$.`,
      { f: stang([{ navn: "Uke 20", d: [[120, "120", "bla"]] }, { navn: "Uke 30", d: [[120, "120", "bla"], [24, "24", "oransje"]] }], { b: 440 }), t: "Det nye er 100 % av det gamle, og 20 % til." },
      { regel: D`$$\text{endring i prosent}=\frac{\text{ny verdi }-\text{ gammel verdi}}{\text{gammel verdi}}$$

        Skal du *finne* den nye verdien, kan du gå rett på den: Øker noe med 20 %, er det nye 120 % av det gamle. Gang med 1,20. Minker det med 20 %, er 80 % igjen. Gang med 0,80.`, navn: "Prosentvis endring" },
      { eks: D`En leverandør gir hallen 15 % avslag på materialer til 1800 kr. Hva må de betale?`, los: [
        D`**I to steg:** 15 % av 1800 er $180+90=270$ kr. $1800-270=1530$ kr.`,
        D`**I ett steg:** De betaler 85 %: $0,85\cdot 1800=1530$ kr.`,
        D`Den siste måten er raskest når du bare trenger sluttprisen, og den er nyttig når det skal regnes flere ganger etter hverandre.`] },
      { eks: D`En jakke til 1000 kr settes ned 20 %. Etterpå settes prisen *opp* 20 %. Er vi tilbake til start?`, los: [
        D`Ned: $0,80\cdot 1000=800$ kr.`,
        D`Opp: $1,20\cdot 800=960$ kr. Nei, den er 40 kr billigere enn den var.`,
        D`Grunnen er at det siste regnes av 800, ikke av 1000. 20 % av et mindre tall er mindre. For å komme tilbake må prisen økes med $\frac{200}{800}=25\,\%$.`] },
      { feil: D`Fra 120 til 150 er det 25 % økning. Da er det 25 % nedgang fra 150 til 120.`, rett: D`Nedgangen er 30, men nå er startverdien 150: $\frac{30}{150}=20\,\%$. Samme forskjell gir ulik prosent når den måles mot ulike tall.` },
      D`### Prosent eller prosentpoeng?
      I uke 10 var 40 % av elevene medlemmer. I uke 20 var det 50 %. Har andelen økt med 10 prosent?

      Forskjellen mellom to prosenttall kalles **prosentpoeng**. Fra 40 % til 50 % er det 10 prosentpoeng. Men andelen har økt med $\frac{10}{40}=25\,\%$, for 10 er en firedel av 40. Begge deler er sant. De svarer bare på hvert sitt spørsmål.`,
      { eks: D`Et parti gikk fra 4 % til 6 % av stemmene. Avis A skriver «økte med 2 prosent». Avis B skriver «økte med 50 prosent». Hvem har rett?`, los: [
        D`Forskjellen er $6-4=2$ prosentpoeng.`,
        D`Økningen er $\frac{2}{4}=50\,\%$ av det partiet hadde.`,
        D`Avis B har rett. Avis A mente trolig 2 prosent*poeng*, men skrev noe annet. Likevel gir A et mer rolig bilde. Den beste avisa oppgir begge deler.`] },
      D`Når du ser en prosent i en overskrift, bør du spørre: Prosent *av hva*? «Dobbelt så stor risiko» høres dramatisk ut, men går risikoen fra 1 av 100 000 til 2 av 100 000, er den fortsatt svært liten.`
    ], oppg: [
      O(1, abc(D`Hva må du gange med?`, "Prisen øker med 30 %.", "Prisen settes ned 40 %.", "Antallet øker med 5 %."), svar("1,30", "0,60", "1,05")),
      O(1, D`En lue koster 250 kr og settes ned 30 %. Hva koster den nå?`, D`$0,70\cdot 250=175$ kr`),
      O(2, D`Et busskort steg fra 400 kr til 460 kr. Hvor mange prosent er det?`, D`$\frac{60}{400}=0,15=15\,\%$`),
      O(2, D`Andelen elever som går eller sykler til en skole, økte fra 50 % til 65 %. Hvor mange prosentpoeng er det? Hvor mange prosent har andelen økt?`, D`15 prosentpoeng. $\frac{15}{50}=30\,\%$.`),
      O(3, D`Etter 25 % avslag koster et par sko 600 kr. Hva kostet de før? En elev svarer 750 kr. Hva har eleven gjort galt?`, D`600 kr er 75 % av prisen: $\frac{600}{0,75}=800$ kr. Eleven la til 25 % av 600, men avslaget ble regnet av den opprinnelige prisen.`),
      O(3, D`En butikk setter ned prisen med 20 % og ukene etter med 20 % til. Er det samme avslag som 40 % på en gang?`, D`Nei. $0,80\cdot 0,80=0,64$, så avslaget er 36 %. Det andre avslaget regnes av en lavere pris.`),
      O(4, D`I regnearket skal det stå hvor mange prosent hver post er av summen. Hva skal stå i C2? Hvorfor bør B6 ha dollartegn? Regn ut alle prosentene.`, D`=B2/$B$6, vist som prosent. Dollartegnene låser cellen, så alle radene deler på den samme summen når formelen kopieres. Lys 30 %, internett 10 %, materialer 33,3 % og vedlikehold 26,7 %.`, { f: ark([["Post", "Kroner", "Andel"], ["Lys", "10800", "?"], ["Internett", "3600", ""], ["Materialer", "12000", ""], ["Vedlikehold", "9600", ""], ["Sum", "=SUM(B2:B5)", ""]]) }),
      O(4, D`En plante på 40 cm vokser 10 % i uka. Hvor høy er den etter tre uker? Hvorfor blir det ikke 52 cm?`, D`$40\cdot 1,10^3=53,24$ cm. Hver uke regnes 10 % av den *nye* høyden, så veksten blir litt større for hver gang: 4, 4,4 og 4,84 cm.`),
      O(5, D`Prisen på en vare settes opp 25 %. Hvor mange prosent må den settes ned for å komme tilbake? Hva hvis den ble satt opp 100 %? Finn et mønster ved å regne med brøk.`, D`25 % opp er ganger $\frac{5}{4}$. Tilbake er ganger $\frac{4}{5}$, altså 20 % ned. 100 % opp er ganger 2, og tilbake er ganger $\frac{1}{2}$, altså 50 % ned. Du må alltid gange med den omvendte brøken.`),
      O(5, D`Finn en overskrift med prosent, eller lag en selv som er sann, men misvisende. Skriv den om så den blir ærlig.`, D`Åpen oppgave. For eksempel: «Dobbelt så mange uhell i hallen!» Ærlig versjon: «To småuhell i år, mot ett i fjor.» Oppgi det hele, tidsrommet og de faktiske antallene.`)
    ] },
/* ---------------------------------------------------------------- 10C */
  { navn: "Test deg selv", inn: [
      D`### Hvor mye av lyset?
      Med 144 medlemmer i uke 30 kan Idris regne på nytt. Formelen fra kapittel 5 gir inntektene for neste hallår: $I=120\cdot 144+13\,100=30\,380$ kr. Utgiftene er 36 000 kr.`,
      { f: F.sektor([["Lys", 10800, "gul"], ["Internett", 3600, "bla"], ["Materialer", 12000, "gronn"], ["Vedlikehold", 9600, "oransje"]]), t: "Utgiftene i et vanlig hallår." },
      { eks: D`Hvor mye mangler de? Hvor mange prosent av utgiftene til lys måtte de spart for å gå i null?`, los: [
        D`Det mangler $36\,000-30\,380=5620$ kr.`,
        D`Av utgiftene til lys er det $\frac{5620}{10\,800}\approx 0,520=52\,\%$.`,
        D`Kontroll: Halvparten av 10 800 er 5400, og 5620 er litt mer.`] },
      D`«Vi må altså skru av lyset litt over halve tiden», sier Marte. «Mens vi er her.»

      Forslagene kommer. Halvparten av lampene? Da ser ingen hva de sager i verkstedet. Halvparten av åpningstiden? Da er det en halv hall. Internett er bare 10 % av utgiftene, så om de kuttet alt, ville det ikke holde. Idris skriver opp alt likevel, med prosent bak.

      Er det rart at lyset er en så stor post? Ikke egentlig. 48 lamper på 125 watt i 30 timer hver uke blir mye, selv om hver enkelt lampe er billig. Slik er det med mange utgifter: Det er antallet og tiden som gjør dem store. Derfor lønner det seg å regne på *hele* posten før du bestemmer deg for hva du skal kutte, og ikke bare på det som irriterer deg mest. Runa synes for eksempel at det går altfor mye tape i hallen. Tapen er 0,4 % av budsjettet. Hun kunne ha kuttet ut hver eneste rull uten at noen hadde merket det i regnskapet. Prosenten avslører slikt med en gang, og derfor skriver Idris den alltid ved siden av kronene.

      Ute regner det kraftig. Over de grå platene hører de dråpene tydelig, en lys og hard tromming som svinger fram og tilbake.

      «Hør på det», sier Runa. «Sånn låter det ikke hjemme hos oss.»

      «Hva slags tak har dere hjemme?» sier Jonatan.

      «Et helt vanlig et. Med takstein.» Jonatan noterer.

      ### Før du begynner
      - Spør først: Hva er det hele? Alt annet avhenger av det.
      - Er det delen, prosenten eller det hele du leter etter?
      - Ved endring er det *start*verdien som er 100 %.
      - Sammenligner du to prosenttall, må du velge mellom prosent og prosentpoeng, og skrive hva du mener.
      - Overslag med 10 %, 25 % og 50 % avslører de fleste feilene.`
    ], oppg: [
      O(1, D`Regn ut 15 % av 80 kr.`, D`12 kr`),
      O(1, D`18 av 24 elever tok bussen. Hvor mange prosent er det?`, D`75 %`),
      O(2, D`Et abonnement koster 199 kr i måneden og øker med 10 %. Hva blir den nye prisen?`, D`$1,10\cdot 199=218,90$ kr`),
      O(2, D`30 % av billettene til en forestilling er solgt. Det er 66 billetter. Hvor mange finnes det til sammen?`, D`$\frac{66}{0,30}=220$`),
      O(3, D`Medlemstallet i hallen gikk fra 60 til 96. Hvor mange prosent økte det? Fra 96 til 120?`, D`$\frac{36}{60}=60\,\%$, og $\frac{24}{96}=25\,\%$.`),
      O(3, D`Finn feilen: «Oppslutningen gikk ned fra 80 % til 60 %, altså med 20 %.» Skriv to riktige setninger.`, D`Den gikk ned 20 prosent*poeng*. Den gikk ned $\frac{20}{80}=25\,\%$.`),
      O(4, D`I butikk A er en sykkel til 4500 kr satt ned 30 %. I butikk B er den samme sykkelen til 4200 kr satt ned 15 %, og så får du 10 % på det igjen med medlemskort. Hvor er den billigst?`, D`A: $0,70\cdot 4500=3150$ kr. B: $0,85\cdot 4200=3570$, og $0,90\cdot 3570=3213$ kr. A er 63 kr billigere.`),
      O(4, D`Internett er 10 % av utgiftene i hallen. Prisen på internett øker med 20 %. Hvor mange prosent øker de samlede utgiftene? Regn ut med kroner, og forklar.`, D`20 % av 3600 er 720 kr. $\frac{720}{36\,000}=2\,\%$. Det er 20 % av 10 %.`),
      O(5, D`Et rektangel får lengden økt med 10 % og bredden minket med 10 %. Hva skjer med arealet? Gjett, regn med tall, og forklar med bokstaver.`, D`$1,1\cdot 0,9=0,99$, så arealet minker med 1 %. Med bokstaver: $1,1l\cdot 0,9b=0,99lb$. Det gjelder uansett hvor stort rektangelet er.`),
      O(5, D`Lag et forslag til hvordan hallen kan gå i null neste år uten å øke inntektene. Utgiftene er 36 000 kr, og de må ned med 5620 kr. Oppgi hvor mange prosent du kutter i hver post, vis at det går opp, og skriv hva hvert kutt fører til for dem som bruker hallen.`, D`Åpen oppgave. For eksempel 20 % på materialer (2400 kr), 20 % på vedlikehold (1920 kr) og 12,5 % på lys (1350 kr). Det er 5670 kr, så det holder. Mindre materialer betyr færre kurs i verkstedet, mindre vedlikehold straffer seg senere, og mindre lys betyr kortere åpningstid.`)
    ] }
  ],
  sam: [
    D`Prosent betyr av hundre. 35 % er $\frac{35}{100}=0,35$.`,
    D`Delen er prosenten ganger det hele. Prosenten er delen over det hele. Det hele er delen delt på prosenten.`,
    D`En endring i prosent måles mot startverdien.`,
    D`Øker noe med 20 %, ganger du med 1,20. Minker det med 20 %, ganger du med 0,80.`,
    D`Prosentpoeng er forskjellen mellom to prosenttall.`,
    D`Spør alltid: Prosent av hva?`] }
]];
}
