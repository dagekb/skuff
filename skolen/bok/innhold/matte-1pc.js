/* Matematikk 1P, kapittel 3: Priser, lønn og valg. Satsene for lønn, skatt, renter og valuta er slått opp i desember 2026 (kildene står i teksten). */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, stang, maskin, stiplet, prikker, akse, kurve, kode, ark, tabell, stolper, O, abc, svar, gg, punkter, ferge, bolger, PREMISS, premisser } = BOKER["matte-1p"].hj;
BOKER["matte-1p"].mer = [...(BOKER["matte-1p"].mer || []), () => [
{ navn: "Priser, lønn og valg", laer: [
    "Finne enhetspriser og avgjøre om et tilbud lønner seg",
    "Regne ut lønn med timebetaling, tillegg, overtid, provisjon og akkord",
    "Finne ut hva du får utbetalt når skatten er trukket",
    "Gjøre om mellom kroner og annen valuta",
    "Se hvordan svaret endrer seg når du endrer det du har gått ut fra"],
  inn: [D`Etter jul ville Oddvar Moen ha en brosjyre. «Fylket sier hva de sparer», sa han. «Da må vi si hva vi taper. I kroner. Folk skjønner kroner.»

    De satt rundt kjøkkenbordet hans, og på bordet lå strømregninger, bilpapirer og en pose med tørrfisk. Fylket sparer 11,2 millioner i året på å bytte ut ferja, sto det i rapporten. Hva måtte lomværingene betale i stedet? Samira begynte å stille spørsmål, og ingen hadde de samme svarene.`,
    D`Dette kapittelet handler om å regne på penger når du skal velge: hva som er billigst, hva du tjener, hva du får utbetalt og hva noe koster i et annet land. Regnestykkene er sjelden vanskelige. Det vanskelige er å bestemme seg for hva som skal være med. Satsene i kapittelet er ekte der det står en kilde, og de gjelder det året som står. Se alltid etter nye.`],
  del: [
/* ---------------------------------------------------------------- 3A */
  { navn: "Tilbud og enhetspris", ferd: ["m11p-tilbud"], antall: [1, 1, 0, 0, 0], inn: [
      D`Hva er billigst: et beger yoghurt på 500 gram til 24,90 kr eller et spann på 1 kilo til 44,90 kr? For å sammenlikne må vi se på like mye av begge. Det gjør vi med **enhetsprisen**, altså prisen for én kilo, én liter eller ett stykk.`,
      { regel: D`$$\text{enhetspris}=\frac{\text{pris}}{\text{mengde}}$$

        Mengden må være i samme enhet for alt du sammenlikner. Den laveste enhetsprisen er billigst *per enhet*, men det er ikke sikkert du trenger så mye.`, navn: "Enhetspris" },
      { eks: D`Sammenlikn de to yoghurtene.`, los: [
        D`Begeret: 500 g er 0,5 kg. $\frac{24,90}{0,5}=49,80$ kr per kg.`,
        D`Spannet: $\frac{44,90}{1}=44,90$ kr per kg. Det er 4,90 kr billigere per kilo.`,
        D`Men hvis en firedel av spannet blir gammelt og må kastes, har du betalt 44,90 kr for 0,75 kg. $\frac{44,90}{0,75}\approx 59,87$ kr per kg du faktisk spiste. Da var begeret billigst.`] },
      D`Butikkene må vise enhetsprisen på hylla. Den står med liten skrift på etiketten, og det er ofte det nyttigste tallet der.

      ### Ta 3, betal for 2
      Mengderabatter kan skrives på mange måter. Gjør dem om til pris per stykk, så kan de sammenliknes.`,
      { f: svg(520, 172, [["Ta 3, betal for 2", 3, 2, "33 % avslag"], ["Den andre til halv pris", 2, 1.5, "25 % avslag"], ["Kjøp 4, få 1 gratis", 5, 4, "20 % avslag"]].map(([t, n, b, r], i) => { const x = 10 + i * 172; let s = R(x, 8, 158, 156, "bla", { o: .05, r: 4, w: 1.4 }) + F.tx(x + 79, 32, t, { s: n === 2 ? 13.6 : 15.5 }); for (let j = 0; j < n; j++) { const bx = x + 79 - (n * 28 - 4) / 2 + j * 28; s += R(bx, 56, 24, 46, j < Math.floor(b) ? "oransje" : j < b ? "oransje" : "gronn", { o: j < Math.floor(b) ? .6 : j < b ? .3 : .3 }) + F.tx(bx + 12, 84, j < Math.floor(b) ? "1" : j < b ? "½" : "0", { s: 16 }); } return s + F.tx(x + 79, 134, r, { s: 17, f: "rod" }) + F.tx(x + 79, 154, "per stykk", { s: 14.5, v: 500 }); }).join(""), "Tre tilbud: ta 3 betal for 2 gir 33 prosent avslag, den andre til halv pris gir 25 prosent, og kjøp 4 få 1 gratis gir 20 prosent", 580), t: D`Tallet på varen viser hvor mye av full pris du betaler for den.` },
      { eks: D`Sjampo koster 60 kr. Butikk A har «ta 3, betal for 2». Butikk B har «den andre til halv pris». Hva lønner seg hvis du trenger a) tre flasker b) to flasker?`, los: [
        D`a) A: $2\cdot 60=120$ kr for tre. B: to for $60+30=90$ kr og den tredje til 60 kr, til sammen 150 kr. A er billigst.`,
        D`b) A: Tilbudet gjelder tre, så to koster 120 kr. Men tre koster også 120 kr. B: 90 kr. Trenger du bare to, er B billigst.`,
        D`Svaret avhenger av hvor mange du skal ha, ikke av hvilket skilt som er størst.`] },
      { feil: D`«Den andre til halv pris» er 50 % avslag.`, rett: D`Avslaget gjelder bare den ene av de to. Du betaler $1+0,5=1,5$ priser for 2 varer. $\frac{1,5}{2}=0,75$, altså 25 % avslag per stykk.` },
      D`### Krympet pose, samme pris
      Noen ganger blir ikke prisen høyere, men posen blir mindre. En pose på 250 g til 35 kr kostet $\frac{35}{0,25}=140$ kr per kilo. Blir posen 210 g og prisen er den samme, koster den $\frac{35}{0,21}\approx 167$ kr per kilo. $\frac{167}{140}\approx 1,19$. Det er en prisøkning på 19 %, selv om det står det samme på prislappen.`,
      { eks: D`En enkeltbillett på bussen koster 42 kr. En billett for 30 dager koster 650 kr. Hvor mange turer må du ta for at 30-dagersbilletten skal lønne seg?`, los: [
        D`$\frac{650}{42}\approx 15,5$ turer. Du kan ikke ta en halv tur.`,
        D`15 turer koster $15\cdot 42=630$ kr, og det er billigere enn 650 kr. 16 turer koster 672 kr. Den lønner seg fra og med 16 turer.`,
        D`Her må du runde *opp*, selv om det hadde stått 15,1.`] },
      { tenk: D`Et treningssenter gir «første måned gratis» og tar 399 kr i måneden etterpå, med tolv måneders binding. Hva vil du vite før du kan regne ut hva det koster per måned?`, svar: D`Om bindingen gjelder tolv måneder i tillegg til den gratis, eller om den er medregnet. Er den medregnet, blir det $\frac{11\cdot 399}{12}\approx 366$ kr per måned. Du bør også vite om det er innmeldingsavgift, og hvor lang oppsigelsestida er.` }
    ], oppg: [
      O(1, D`Finn enhetsprisen: a) 6 egg til 27 kr b) 750 g brød til 36 kr c) 1,5 L brus til 30 kr`, D`a) 4,50 kr per egg b) 48 kr per kg c) 20 kr per liter`),
      O(2, D`En pakke med 400 g kaffe koster 72 kr, og en med 500 g koster 85 kr. Hvilken er billigst per kilo?`, D`$\frac{72}{0,4}=180$ kr/kg og $\frac{85}{0,5}=170$ kr/kg. Den store er billigst.`),
      O(3, D`En sjokolade på 200 g til 40 kr blir til 180 g til 42 kr. Hvor mange prosent har kiloprisen økt?`, D`Fra 200 kr/kg til $\frac{42}{0,18}\approx 233,3$ kr/kg. $\frac{233,3}{200}\approx 1,167$, altså 16,7 %.`),
      O(4, D`En strømmetjeneste koster 129 kr i måneden eller 1 190 kr for et helt år. Du er bare interessert fra september til og med mars. Hva lønner seg, og hvor mange måneder må du bruke tjenesten for at årsprisen skal være best?`, D`Sju måneder koster $7\cdot 129=903$ kr, så månedsprisen er best. $\frac{1190}{129}\approx 9,2$, så årsprisen lønner seg fra og med ti måneder.`),
      O(5, D`En butikk vil gi 30 % avslag per stykk, men skrive det som en «kjøp … få … gratis»-kampanje. Finn en kampanje som gir akkurat 30 %, og en som gir omtrent 30 % og er lettere å forstå.`, D`Akkurat 30 %: Kjøp 7, få 3 gratis (betal for 7 av 10). Omtrent: ta 3, betal for 2, som er 33 %, eller ta 7, betal for 5, som er 28,6 %.`)
    ] },
/* ---------------------------------------------------------------- 3B */
  { navn: "Lønn på flere måter", ferd: ["m11p-lonn"], antall: [1, 1, 1, 1, 1], inn: [
      D`De fleste som jobber ved siden av skolen, får **timelønn**: et fast beløp for hver time. I tillegg kan det være tillegg for kveld og helg. Reglene står i arbeidsavtalen din, og den skal være skriftlig.`,
      { eks: D`Brage får 165 kr timen på Lomvær Handel. På lørdager etter klokka 13 får han et tillegg på 55 kr timen. Han jobber fra 10 til 16 og har betalt pause. Hva tjener han?`, los: [
        D`Seks timer med vanlig lønn: $6\cdot 165=990$ kr.`,
        D`Tre timer med tillegg (fra 13 til 16): $3\cdot 55=165$ kr.`,
        D`Til sammen $990+165=1\,155$ kr. I gjennomsnitt er det $\frac{1155}{6}=192,50$ kr timen.`] },
      D`### Minstelønn og overtid
      Norge har ingen felles minstelønn. Men i noen bransjer er det bestemt i forskrift at ingen kan få mindre enn en bestemt sats. Slik er det for eksempel i serveringsbransjen, på gårder og i renhold.`,
      { tab: [["Overnatting og servering", "kr per time"], ["Under 17 år", "153,08"], ["17 år", "162,58"], ["18 år", "176,84"], ["Over 20 år, eller 18 med fire måneders erfaring", "215,29"]], t: "Laveste lovlige timelønn fra 6. november 2026. Kilde: Arbeidstilsynet. Satsene blir endret omtrent hvert år." },
      D`Jobber du mer enn det loven regner som vanlig arbeidstid (ni timer i døgnet eller 40 timer i uka), er det **overtid**. Da skal du ha minst 40 % ekstra, og mange avtaler gir 50 % eller 100 %. Er du under 18 år, er grensa åtte timer i døgnet, og du har ikke lov til å jobbe overtid.`,
      { eks: D`Leila er 19 år, har 210 kr timen og jobbet 44 timer ei uke. Avtalen hennes gir 40 % overtidstillegg etter 40 timer. Hva tjente hun?`, los: [
        D`Vanlig tid: $40\cdot 210=8\,400$ kr.`,
        D`Overtid: 40 % tillegg er vekstfaktor 1,40. $210\cdot 1,40=294$ kr timen, og $4\cdot 294=1\,176$ kr.`,
        D`Til sammen $8\,400+1\,176=9\,576$ kr.`] },
      D`### Fastlønn, provisjon og akkord
      Andre jobber lønnes etter noe annet enn tid. **Fastlønn** er det samme beløpet hver måned. **Provisjon** er en prosent av det du selger for. **Akkord** er betaling for hvor mye du gjør, for eksempel per kurv jordbær. Ofte blandes de. Da kan lønna skrives som en formel.`,
      { eks: D`En selger kan velge mellom fast lønn på 28 000 kr i måneden, eller 18 000 kr og 5 % av salget. Når lønner det seg å velge provisjon?`, los: [
        D`Kall salget $x$. Med provisjon er lønna $L=18\,000+0,05x$.`,
        D`De er like når $18\,000+0,05x=28\,000$. Trekk fra 18 000: $0,05x=10\,000$. Del på 0,05: $x=200\,000$.`,
        D`Selger du for mer enn 200 000 kr i måneden, er provisjon best. Selger du for mindre, er fastlønn best. Er du usikker på salget, er fastlønn i tillegg tryggest.`], f: graf({ x: [0, 400], y: [0, 40], b: 420, h: 240, steg: 100, stegY: 10, xnavn: "salg (1000 kr)", ynavn: "lønn (1000 kr)", f: [{ f: x => 18 + .05 * x, navn: "provisjon", navnX: 330, ved: 1 }, { f: () => 28, navn: "fast", navnX: 50, ved: 1 }], punkt: [{ x: 200, y: 28, farge: "rod" }] }) },
      { feil: D`40 % overtidstillegg på 210 kr er $210\cdot 0,40=84$ kr timen, så overtidslønna er 84 kr.`, rett: D`84 kr er bare *tillegget*. Du får fortsatt den vanlige lønna: $210+84=294$ kr timen.` },
      { tenk: D`Et spedisjonsfirma vil gå fra timelønn til akkord per pakke. Hvem tjener på det, og hva kan gå galt?`, svar: D`De raske tjener mer, og firmaet vet hva hver pakke koster. Men noen kan komme til å jobbe for fort, slurve eller løfte feil, og de som får de tunge pakkene, taper. Avtalen må derfor si noe om hva som skjer på dager med få eller tunge pakker.` }
    ], oppg: [
      O(1, D`Du har 170 kr timen og jobber 4,5 timer. Hva tjener du?`, D`765 kr.`),
      O(2, D`Emil får 22 kr for hver kurv jordbær han plukker. Han kunne fått 153,40 kr timen i stedet. Hvor mange kurver må han klare i timen for at akkord skal lønne seg?`, D`$\frac{153,40}{22}\approx 6,97$, så han må klare minst 7 kurver.`),
      O(3, D`Aisha jobber på kafé og er 17 år. Hun har den laveste lovlige lønna i tabellen og jobber 12 timer i uka i fire uker. Hva tjener hun?`, D`$162,58\cdot 48\approx 7\,804$ kr.`),
      O(4, D`En telefonselger får 120 kr timen og 45 kr for hvert salg. En annen får 190 kr timen uten provisjon. Hvor mange salg i timen må den første ha for å tjene mest? Hvorfor bør han likevel tenke seg om?`, D`$120+45x>190$ gir $x>1,56$, altså minst 2 salg i timen (eller mer enn 1,56 i gjennomsnitt). Salget svinger, så på en dårlig dag tjener han bare 120 kr timen.`),
      O(5, D`En arbeidsgiver tilbyr deg 185 kr timen uten tillegg, eller 165 kr timen med 30 % tillegg på lørdager og 100 % på søndager. Finn to ulike arbeidsplaner på 10 timer i uka der det første tilbudet er best i den ene og det andre er best i den andre.`, D`For eksempel: Ti timer på hverdager gir 1 850 kr mot 1 650 kr, så det første er best. Seks timer lørdag og fire timer søndag gir 1 850 kr mot $6\cdot 165\cdot 1,30+4\cdot 165\cdot 2=1\,287+1\,320=2\,607$ kr, så det andre er best.`)
    ] },
/* ---------------------------------------------------------------- 3C */
  { navn: "Fra lønn til utbetaling", km: "KM328 KM335", inn: [
      D`**Bruttolønn** er det du tjener. **Nettolønn** er det du får utbetalt når skatten er trukket. Hvor mye som skal trekkes, står på **skattekortet**, som arbeidsgiveren henter fra Skatteetaten.

      ### Frikort
      Tjener du 100 000 kr eller mindre i løpet av et år, betaler du ikke skatt (gjelder både 2026 og 2027). Da kan du ha **frikort**. Passerer du grensa uten å bestille nytt skattekort, trekker arbeidsgiveren 50 % av det som er over. Det du har betalt for mye, får du igjen når skatten er regnet ut året etter, men du må vente på pengene.`,
      { eks: D`Yusuf har frikort og har tjent 92 000 kr til og med oktober. I november tjener han 13 000 kr. Hvor mye får han utbetalt den måneden hvis han ikke har bestilt nytt skattekort?`, los: [
        D`Han har $100\,000-92\,000=8\,000$ kr igjen på frikortet.`,
        D`Resten er $13\,000-8\,000=5\,000$ kr. Av det trekkes 50 %, altså 2 500 kr.`,
        D`Utbetalt: $13\,000-2\,500=10\,500$ kr.`] },
      D`### Slik regnes skatten ut
      Skatten til en lønnsmottaker består av tre deler. Tabellen viser reglene for 2026.`,
      { tab: [["Del", "Sats", "Regnes av"], ["Trygdeavgift", "7,6 %", "hele lønna"], ["Skatt på alminnelig inntekt", "22 %", "lønna minus to fradrag"], ["Trinnskatt", "1,7 % og oppover", "det som er over 226 100 kr"]], t: "Skatt på lønn i 2026. Kilde: Skatteetaten. De to fradragene er minstefradraget (46 % av lønna, høyst 95 700 kr) og personfradraget (114 540 kr)." },
      D`Trinnskatten er satt sammen av trinn. Fra 226 100 kr til 318 300 kr betaler du 1,7 %, og fra 318 300 kr til 725 050 kr betaler du 4,0 %. Over det blir prosenten høyere. Det viktige er at hver prosent bare gjelder den delen av lønna som ligger *på* det trinnet.`,
      { eks: D`Maria tjener 600 000 kr i 2026. Hva betaler hun i skatt?`, los: [
        D`Trygdeavgift: $600\,000\cdot 0,076=45\,600$ kr.`,
        D`Alminnelig inntekt: Minstefradraget er høyst 95 700 kr. Da er det igjen $600\,000-95\,700-114\,540=389\,760$ kr. 22 % av det er omtrent 85 747 kr.`,
        D`Trinnskatt: $(318\,300-226\,100)\cdot 0,017\approx 1\,567$ kr og $(600\,000-318\,300)\cdot 0,04=11\,268$ kr.`,
        D`Til sammen $45\,600+85\,747+1\,567+11\,268=144\,182$ kr. $\frac{144\,182}{600\,000}\approx 0,24$, altså 24 % av lønna.`] },
      { f: svg(500, 196, (() => { const X = v => 20 + v / 600000 * 460; let s = R(X(0), 120, X(226100) - X(0), 34, "bla", { o: .1 }) + R(X(226100), 104, X(318300) - X(226100), 50, "gul", { o: .45 }) + R(X(318300), 72, X(600000) - X(318300), 82, "oransje", { o: .45 }) + L(12, 154, 492, 154); s += F.tx(X(113000), 142, "0 %", { s: 17 }) + F.tx(X(272200), 134, "1,7 %", { s: 17 }) + F.tx(X(459000), 118, "4,0 %", { s: 18 }); [[0, "0"], [226100, "226 100"], [318300, "318 300"], [600000, "600 000"]].forEach(([v, t], i) => { s += L(X(v), 154, X(v), 161) + F.tx(X(v), 178, t, { s: 15.5, a: i === 3 ? "end" : i ? "middle" : "start" }); }); return s + F.tx(250, 32, "Hver prosent gjelder bare sin del av lønna", { s: 17 }) + F.tx(X(459000), 60, "11 268 kr", { s: 16, f: "rod" }) + F.tx(X(272200), 94, "1 567 kr", { s: 16, f: "rod" }); })(), "Trinnskatten for en lønn på 600 000 kroner: 0 prosent opp til 226 100, 1,7 prosent opp til 318 300 og 4 prosent av resten", 540), t: D`Trinnskatten til Maria. Høyden på trinnene viser prosenten.` },
      { feil: D`Får jeg lønnsøkning, kan jeg havne på et høyere trinn og sitte igjen med mindre enn før.`, rett: D`Nei. Den høyere prosenten gjelder bare kronene *over* grensa. Tjener du 1 000 kr mer, får du alltid utbetalt mer. For Maria er skatten på den neste tusenlappen $7,6+22+4,0=33,6$ %, og hun sitter igjen med 664 kr.` },
      D`### Feriepenger
      Du får ikke vanlig lønn når du har ferie. I stedet får du **feriepenger**, som er en prosent av det du tjente året *før*. Loven sier minst 10,2 %, og mange tariffavtaler gir 12 %. Tjente du 60 000 kr i fjor, får du altså minst $60\,000\cdot 0,102=6\,120$ kr i juni. Slutter du i en jobb, har du fortsatt krav på dem.`,
      { tenk: D`Noen venner tjener akkurat 100 000 kr hver. Den ene har hatt én jobb, den andre fem små. Må de tenke ulikt om frikortet?`, svar: D`Ja. Grensa på 100 000 kr gjelder alt du tjener til sammen. Hver av de fem arbeidsgiverne ser bare sin egen lønn hvis kortet ikke er delt mellom dem, så den med fem jobber må selv følge med på summen.` }
    ], oppg: [
      O(1, D`Du tjener 2 400 kr og blir trukket 30 % skatt. Hvor mye får du utbetalt?`, D`$2\,400\cdot 0,70=1\,680$ kr.`),
      O(2, D`Hvor mye får du i feriepenger når du tjente 85 000 kr i fjor, og satsen er a) 10,2 % b) 12 %?`, D`a) 8 670 kr b) 10 200 kr`),
      O(3, D`Finn hvor mye trinnskatt en person med 300 000 kr i lønn betaler i 2026.`, D`$(300\,000-226\,100)\cdot 0,017\approx 1\,256$ kr.`),
      O(4, D`Regn ut all skatten i 2026 for en person som tjener 400 000 kr. Hvor mange prosent av lønna er det?`, D`Trygdeavgift 30 400 kr. Alminnelig inntekt $400\,000-95\,700-114\,540=189\,760$ kr gir 41 747 kr. Trinnskatt: 1 567 kr på det første trinnet og $81\,700\cdot 0,04=3\,268$ kr på det andre, til sammen 4 835 kr. Til sammen 76 982 kr, altså 19,2 %.`),
      O(5, D`Yusuf i eksemplet vet i oktober at han kommer til å tjene 124 000 kr til sammen i år. Hva bør han gjøre, og hvorfor er det bedre enn å la arbeidsgiveren trekke 50 %?`, D`Han bør bestille nytt skattekort hos Skatteetaten før han når grensa. Da blir trekket omtrent det han faktisk skal betale. Trekkes det 50 % av de 24 000 kronene over grensa, er det 12 000 kr, som er mer enn skatten hans blir, og han får det først igjen året etter.`)
    ] },
/* ---------------------------------------------------------------- 3D */
  { navn: "Valuta", ferd: ["m11p-valuta"], antall: [1, 1, 1, 1, 1], inn: [
      D`**Kursen** på en valuta er prisen i norske kroner. I november 2026 var gjennomsnittskursen på euro 10,59. Da kostet én euro 10,59 kr. Kursen endrer seg hver dag, og Norges Bank publiserer den på nettsidene sine.

      Siden kursen er kroner *per* euro, er dette den samme typen regnestykke som en literpris. Skal du fra euro til kroner, ganger du. Skal du fra kroner til euro, deler du.`,
      { f: maskin("84", "· 10,59", "890", { b: 420 }), t: D`84 euro inn, omtrent 890 kroner ut. Går du baklengs, deler du på 10,59.` },
      { eks: D`Bruk kursen 10,59 og gjør om: a) prisen på et par sko, 84 euro, til kroner b) 2 000 kr i reisepenger til euro`, los: [
        D`a) $84\cdot 10,59\approx 890$ kr.`,
        D`b) $\frac{2\,000}{10,59}\approx 189$ euro.`,
        D`Kontroll: En euro er verdt mer enn en krone, så tallet i euro skal alltid være minst.`] },
      D`For noen valutaer oppgir banken prisen for **100** enheter, fordi én enhet er verdt så lite. Slik er det med svenske og danske kroner og japanske yen.`,
      { tab: [["Valuta", "2025", "Nov. 2026"], ["1 euro (EUR)", "11,72", "10,59"], ["1 dollar (USD)", "10,39", "9,58"], ["1 pund (GBP)", "13,68", "12,68"], ["100 svenske (SEK)", "105,88", "95,40"], ["100 danske (DKK)", "157,00", "141,70"]], t: "Gjennomsnittskurser i norske kroner. Kilde: Norges Bank." },
      { eks: D`En middag i Göteborg koster 350 svenske kroner i november 2026. Hva er det i norske?`, los: [
        D`Kursen 95,40 gjelder for 100 svenske. Én svensk krone koster $\frac{95,40}{100}=0,954$ norske.`,
        D`$350\cdot 0,954\approx 334$ kr.`] },
      { feil: D`350 svenske kroner er $350\cdot 95,40=33\,390$ norske kroner.`, rett: D`Det ville vært en dyr middag. Kursen er for 100 kroner, så du må dele på 100. Et raskt overslag redder deg: Svenske og norske kroner er verdt omtrent det samme.` },
      D`### Sterk og svak krone
      I tabellen ser du at euroen kostet 11,72 kr i 2025 og 10,59 kr i november 2026. Euroen ble altså billigere for oss. $\frac{10,59}{11,72}\approx 0,904$, og det er 9,6 % ned. Vi sier at krona er blitt **sterkere**: Hver krone kjøper mer. Det er bra for deg som skal på ferie i Spania. Det er dårligere for en bedrift på Lomvær som selger fisk og får betalt i euro, for den får færre kroner for den samme fisken. En sterk krone er derfor verken bra eller dårlig for alle. Det kommer an på om du kjøper fra utlandet eller selger dit, og mange i Norge gjør begge deler uten å tenke over det.`,
      { eks: D`Du betaler et hotell på 250 dollar med bankkort i november 2026. Banken legger 2 % på kursen. Hva blir trukket fra kontoen?`, navn: "Med påslag", los: [
        D`Kursen med påslag: $9,58\cdot 1,02\approx 9,77$ kr per dollar.`,
        D`$250\cdot 9,7716\approx 2\,443$ kr. Uten påslaget ville det vært 2 395 kr.`,
        D`Påslaget kostet 48 kr. Det står ikke på kvitteringen, men i vilkårene for kortet.`] },
      { tenk: D`En kortterminal i utlandet spør om du vil betale i norske kroner eller i landets egen valuta. Sier du norske, bestemmer butikkens bank kursen. Hvorfor er det nesten alltid dyrest?`, svar: D`Da er det butikkens bank som legger på, og påslaget der er ofte høyere enn det din egen bank tar. Den eneste måten å vite det på er å regne ut kursen: Del kronebeløpet på beløpet i den andre valutaen, og sammenlikn med kursen fra Norges Bank.` }
    ], oppg: [
      O(1, D`Bruk kursene fra november 2026. Hvor mange kroner er a) 20 euro b) 15 pund c) 200 danske kroner?`, D`a) omtrent 212 kr b) omtrent 190 kr c) omtrent 283 kr`),
      O(2, D`Du har 500 kr igjen etter en tur til London og vil veksle dem i pund med kursen 12,68. Hvor mange pund får du?`, D`$\frac{500}{12,68}\approx 39,4$ pund.`),
      O(3, D`En T-skjorte koster 25 dollar i en nettbutikk. Frakten er 12 dollar. Når varen kommer til Norge, legges det til 25 % moms av alt. Hva blir prisen i kroner med kursen 9,58?`, D`$(25+12)\cdot 9,58\cdot 1,25\approx 443$ kr.`),
      O(4, D`Hvor mange prosent billigere ble en ferie til Sverige, i norske kroner, fra 2025 til november 2026 hvis prisene i Sverige var de samme?`, D`$\frac{95,40}{105,88}\approx 0,901$, altså omtrent 9,9 % billigere.`),
      O(5, D`Fra 2025 til november 2026 falt euroen 9,6 % målt i kroner. Hvor mange prosent *steg* krona målt i euro? Forklar hvorfor tallene er ulike.`, D`Én krone var verdt $\frac{1}{11,72}\approx 0,0853$ euro i 2025 og $\frac{1}{10,59}\approx 0,0944$ euro i november 2026. $\frac{0,0944}{0,0853}\approx 1,107$, altså 10,7 %. Prosentene regnes av hvert sitt tall. Vekstfaktorene er omvendte: $\frac{1}{0,9036}\approx 1,107$.`)
    ] },
/* ---------------------------------------------------------------- 3E */
  { navn: "Hva det koster å låne", km: "KM328 KM324", inn: [
      D`Når du låner penger, betaler du **rente**: en prosent av det du skylder, for hvert år du skylder det. Renta på et boliglån er mye lavere enn på et kredittkort. Banken kan ta huset hvis du ikke betaler, og derfor tar den mindre risiko.`,
      { tab: [["Type lån", "Rente", "Når"], ["Nytt boliglån", "5,39 %", "oktober 2026"], ["Kredittkort", "22,7 %", "3. kvartal 2026"]], t: "Gjennomsnittlig rente per år. Kilde: SSB. For kredittkort gjelder tallet den gjelda som ikke er betalt ved forfall." },
      { eks: D`Hva koster det i renter det første året å låne a) 3 000 000 kr til bolig b) 10 000 kr på kredittkort, når ingenting betales ned?`, los: [
        D`a) $3\,000\,000\cdot 0,0539=161\,700$ kr, altså rundt 13 500 kr i måneden.`,
        D`b) $10\,000\cdot 0,227=2\,270$ kr. Beløpet er mindre, men hver lånte krone er over fire ganger så dyr.`] },
      D`### Når gjelda vokser
      På et kredittkort legges renta til hver måned. Betaler du ikke, må du neste måned betale rente av renta også. Det er flere endringer etter hverandre, og de kan du regne på med vekstfaktor.`,
      { eks: D`Du skylder 10 000 kr og betaler ingenting. Renta er 1,9 % i måneden. Hvor mye skylder du etter ett år?`, los: [
        D`Tolv måneder med vekstfaktor 1,019: $10\,000\cdot 1,019^{12}\approx 12\,534$ kr.`,
        D`Det er 25,3 % mer, ikke $12\cdot 1,9=22,8$ %. Den årlige renta når alt er regnet med, heter **effektiv rente**. I virkeligheten kommer det gebyrer og purringer i tillegg.`] },
      D`Hvor lang tid det tar å bli kvitt gjelda, kommer an på hvor mye du betaler hver måned. Tabellen viser hva som skjer med 5 000 kr når renta er 1,9 % i måneden.`,
      { tab: [["Du betaler", "Tid", "Renter til sammen"], ["200 kr i måneden", "35 måneder", "1 847 kr"], ["500 kr i måneden", "12 måneder", "599 kr"], ["alt med en gang", "0 måneder", "0 kr"]], t: "Regnet ut måned for måned i et regneark. Hvordan du lager det, står i kapittel 6." },
      { f: svg(500, 150, [[0, "200 kr i måneden", 35, "oransje"], [1, "500 kr i måneden", 12, "bla"]].map(([i, t, n, f]) => { let s = F.tx(10, 28 + i * 62, t + ": " + n + " måneder", { s: 16, a: "start" }); for (let j = 0; j < n; j++) s += R(10 + j * 13.6, 38 + i * 62, 12, 20, f, { o: .5, w: 1 }); return s; }).join("") + F.tx(10, 142, "Hver rute er en måned med gjeld.", { s: 15, a: "start", v: 500 }), "Med 200 kroner i måneden tar det 35 måneder å betale ned 5 000 kroner. Med 500 kroner tar det 12 måneder", 540) },
      { feil: D`2,5 ganger så høy innbetaling betyr at det går 2,5 ganger så fort.`, rett: D`Det går nesten tre ganger så fort. Av de første 200 kronene går 95 til renter, og bare 105 minker gjelda. Av 500 kr går også 95 til renter, men da er det 405 kr igjen til å betale ned med.` },
      D`Sammenlikn alltid lån med effektiv rente. Banker og butikker må oppgi den, og da er gebyrene regnet med. To lån med samme rente kan ha svært ulik effektiv rente når det ene har et gebyr på 50 kr hver måned, særlig når beløpet er lite.

      Betaler du hele regningen når den kommer, koster kredittkortet vanligvis ingenting i renter. Det er det som gjør det vanskelig å vurdere: Det samme kortet er gratis for den ene og svært dyrt for den andre. SSB sine tall viser at det løper renter på litt under halvparten av kredittkortgjelda i Norge (3. kvartal 2026).`,
      { tenk: D`En butikk tilbyr deg en telefon til 6 000 kr «rentefritt i 12 måneder» med et gebyr på 45 kr i måneden. Er det rentefritt?`, svar: D`I navnet, men ikke i praksis. Gebyrene er $12\cdot 45=540$ kr. Du skylder i gjennomsnitt omtrent halvparten av 6 000 kr gjennom året, så 540 kr tilsvarer rundt 18 % i året.` }
    ], oppg: [
      O(1, D`Hvor mye rente blir det på ett år av 40 000 kr når renta er 7 %?`, D`2 800 kr.`),
      O(2, D`Du skylder 8 000 kr på et kort med 2 % rente i måneden og betaler ikke på tre måneder. Hvor mye skylder du?`, D`$8\,000\cdot 1,02^3\approx 8\,490$ kr.`),
      O(3, D`Boliglånsrenta går opp fra 5,1 % til 5,4 %. Hvor mye mer i året betaler en som skylder 2 500 000 kr?`, D`0,3 prosentpoeng av 2 500 000 kr er 7 500 kr.`),
      O(4, D`Månedsrenta på et lån er 1,5 %. Hva er renta per år når det blir rente av renta? Hva blir forskjellen fra å gange med 12?`, D`$1,015^{12}\approx 1,196$, altså 19,6 %. $12\cdot 1,5=18$ %. Forskjellen er 1,6 prosentpoeng.`),
      O(5, D`Sett opp de tre første månedene for en gjeld på 5 000 kr der renta er 1,9 % i måneden og du betaler 200 kr. Vis hvor mye som går til renter, og hva som står igjen.`, D`Måned 1: rente 95 kr, igjen 4 895 kr. Måned 2: rente 93,01 kr, igjen 4 788,01 kr. Måned 3: rente 90,97 kr, igjen 4 678,98 kr. Etter 600 kr innbetalt har gjelda gått ned med 321 kr.`)
    ] },
/* ---------------------------------------------------------------- 3F */
  { navn: "Hva har du gått ut fra?", ferd: ["m11p-premisser"], antall: [1, 1, 1, 0, 1], inn: [
      D`Et **premiss** er noe du går ut fra når du regner. Noen premisser er opplysninger du har fått, og andre er antakelser du har gjort selv fordi du ikke visste. Et svar er aldri bedre enn premissene. To mennesker kan regne helt riktig på det samme spørsmålet og komme til hvert sitt svar, fordi de har gått ut fra ulike ting.`,
      { f: F.chat([["Brage", "Hytteturen koster 980 kr hver"], ["Leila", "Jeg fikk 1580 kr"], ["Samira", "Hva har dere gått ut fra?"]]), t: D`Begge har regnet riktig.` },
      { eks: D`Hytta koster 3 600 kr for ei helg, og det er 240 km fram og tilbake. Brage går ut fra at de blir seks stykker, bruker 150 kr på mat om dagen i to dager og at bilen koster 2 kr per km. Leila går ut fra fire personer, 250 kr til mat og 3 kr per km. Vis at begge har regnet riktig.`, navn: "To svar på én tur", los: [
        D`Brage: $\frac{3\,600}{6}+2\cdot 150+\frac{240\cdot 2}{6}=600+300+80=980$ kr.`,
        D`Leila: $\frac{3\,600}{4}+2\cdot 250+\frac{240\cdot 3}{4}=900+500+180=1\,580$ kr.`,
        D`Nå vet vi hva de er uenige om: hvor mange som blir med, og hvor dyrt de skal spise. Det kan avgjøres ved å spørre. Prisen kan ikke det.`] },
      { regel: D`Når du ikke vet et tall sikkert:

        1. Skriv ned hva du går ut fra.
        2. Regn med et **lavt** og et **høyt** anslag.
        3. Bytt ett premiss om gangen, og se hvilket som flytter svaret mest.`, navn: "Å regne med det du ikke vet" },
      D`### Regnestykket til fylket
      På side 22 i rapporten sto kostnadene for ferja og for hurtigbåten som skulle ta over. Hurtigbåten tar bare folk, så varene skal komme med en lastebåt én gang i uka.`,
      { tab: [["Mill. kr i året", "Ferje", "Hurtigbåt"], ["Mannskap", "15,6", "8,9"], ["Drivstoff", "1,8", "1,7"], ["Vedlikehold", "4,8", "2,6"], ["Leie av båten", "6,2", "3,9"], ["Kai og administrasjon", "2,6", "1,6"], ["Lastebåt", "0", "1,1"], ["**Sum**", "**31,0**", "**19,8**"]], t: "Side 22 i rapporten. Forskjellen er 11,2 millioner kroner i året." },
      D`Fylket går ut fra at det bare er fylkets utgifter som teller. Oddvar gikk ut fra noe annet. Uten bilferje må bilen stå på fastlandet, mente han, og da trenger hver husholdning en bil på hver side.`,
      { eks: D`Det er 140 husholdninger på Lomvær. Oddvar anslår at en ekstra bil koster 62 000 kr i året, og at dyrere frakt koster øya 3,2 millioner. Hva taper øyboerne til sammen?`, navn: "Regnestykket i brosjyren", los: [
        D`Biler: $140\cdot 62\,000=8\,680\,000$ kr, altså 8,68 millioner.`,
        D`Til sammen: $8,68+3,2=11,88\approx 11,9$ millioner kroner i året.`,
        D`Det er mer enn de 11,2 millionene fylket sparer. Oddvar slo i bordet, og de andre nikket.`] },
      D`Regnestykket er riktig. Men det har et premiss som bærer nesten alt: at *alle* 140 kjøper en bil til. Hva skjer hvis det er færre? Kall antallet $x$. Da er tapet i millioner $T=0,062x+3,2$.`,
      { f: graf({ x: [0, 160], y: [0, 14], b: 470, h: 280, steg: 20, stegY: 2, xnavn: "husholdninger som kjøper bil", ynavn: "mill. kr", f: [{ f: x => .062 * x + 3.2, fra: 0, til: 140, navn: "øyboerne taper", navnX: 62, ved: 1 }, { f: () => 11.2, farge: "rod", stiplet: true, navn: "fylket sparer 11,2", navnX: 38, ved: 1 }], punkt: [{ x: 140, y: 11.88, farge: "bla" }, { x: 129, y: 11.2, farge: "rod" }] }), t: D`Linjene krysser der $0,062x+3,2=11,2$, altså ved $x\approx 129$.` },
      D`Konklusjonen i brosjyren holder bare hvis minst 130 av 140 husholdninger kjøper en bil til. Det er verdt å vite *før* noen spør.`,
      { feil: D`Hvis premisset er usikkert, er hele regnestykket verdiløst.`, rett: D`Nei. Regnestykket forteller hvor sikker du må være. «Det lønner seg hvis minst 130 kjøper bil» er et nyttig svar, og det sier hva du må finne ut.` },
      { tenk: D`Hvor kunne 62 000 kr for en ekstra bil ha kommet fra? Hva bør være med i et slikt tall?`, svar: D`Verditap, forsikring, service, dekk, parkering, drivstoff og eventuelle renter. Tallet er mye lavere for en gammel bil enn for en ny, så det bør stå hva slags bil det gjelder.` }
    ], oppg: [
      O(1, D`Ei klasse skal selge vafler. Skriv ned tre ting dere må gå ut fra før dere kan anslå hvor mye dere tjener.`, D`For eksempel: hvor mange vafler dere selger, hva én vaffel koster, og hva ingrediensene koster per vaffel.`),
      O(2, D`Bruk formelen $T=0,062x+3,2$. Hva blir tapet hvis 60 husholdninger kjøper en ekstra bil?`, D`$0,062\cdot 60+3,2=6,92$ millioner kroner.`),
      O(3, D`En familie bruker mellom 250 og 400 L varmtvann i døgnet. Hver liter koster omtrent 6 øre å varme opp. Finn et lavt og et høyt anslag for hva varmtvannet koster på et år.`, D`Lavt: $250\cdot 0,06\cdot 365=5\,475$ kr. Høyt: $400\cdot 0,06\cdot 365=8\,760$ kr.`),
      O(4, D`En elbil koster 90 000 kr mer enn en bensinbil. Eieren kjører 12 000 km i året og regner med å spare 1,10 kr per km. Etter hvor mange år er forskjellen tjent inn? Hva skjer med svaret hvis besparelsen bare er 0,70 kr per km?`, D`$\frac{90\,000}{12\,000\cdot 1,10}\approx 6,8$ år. Med 0,70 kr: $\frac{90\,000}{8\,400}\approx 10,7$ år. Svaret er følsomt for hva du går ut fra om strøm- og bensinprisen.`),
      O(5, D`Finn to premisser i regnestykket til fylket (tabellen fra side 22) som du ville spurt om. Skriv spørsmålene slik at de kan besvares med tall.`, D`For eksempel: Er én lastebåt i uka nok, og hvor mange tonn varer kommer det nå? Hva gjør dere når hurtigbåten er på verksted, og hva koster en reservebåt? Hvor mange av dem som reiser i dag, har bil med? Hva koster det å bygge parkering på fastlandet?`)
    ] },
/* ---------------------------------------------------------------- 3G */
  { navn: "Test deg selv", km: "KM328 KM324", inn: [
      D`Her er alt om penger blandet. Mange av oppgavene har flere steg. Skriv først hva du skal finne, så hva du vet, og til slutt hva du må gå ut fra. Du må velge metode selv, og i noen av oppgavene finnes det mer enn ett rimelig svar.

      Er tallene store eller mange, lønner det seg å sette dem i en liten tabell før du regner. Er du usikker på om du skal gange eller dele, prøver du med tall du kan i hodet: Koster ei brus 20 kr for en halv liter, er literprisen 40 kr. Da må du ha delt på 0,5.`,
      { eks: D`Nora har sommerjobb i seks uker og jobber 30 timer i uka for 180 kr timen. Hun har frikort og ingen annen inntekt. Året etter får hun 12 % feriepenger. Hvor mye får hun til sammen, og hva er den egentlige timelønna når feriepengene er med?`, navn: "Flere steg", los: [
        D`Timer: $6\cdot 30=180$. Lønn: $180\cdot 180=32\,400$ kr. Det er under frikortgrensa, så hun får alt.`,
        D`Feriepenger: $32\,400\cdot 0,12=3\,888$ kr. Til sammen 36 288 kr.`,
        D`$\frac{36\,288}{180}=201,60$ kr per time. Eller rett på: $180\cdot 1,12=201,60$ kr.`] },
      D`Legg merke til kontrollen i siste steg. Når to veier gir samme svar, er det lite sannsynlig at begge er feil. Prøv alltid å finne en annen vei når det står penger på spill, enten det er dine egne eller andres.

      ### Med liten skrift
      Brosjyren skulle i trykken mandag 12. januar. Kvelden før satt de igjen på kjøkkenet til Oddvar.`,
      { les: "Brosjyren", tekst: D`«Har vi spurt noen?» sa Samira.

        «Om hva da?»

        «Om de kommer til å kjøpe bil til.»

        «Jeg kjenner alle på denne øya», sa Oddvar. «Hva skal de gjøre ellers? Ro?»

        «Noen har ikke bil i det hele tatt. Hjørdis på Neset har ikke hatt lappen siden 1998.»

        Oddvar så på henne en stund. «Du vil at vi skal skrive at vi ikke vet det?»

        «Jeg vil at vi skal skrive hva vi har gått ut fra.»

        De ble enige til slutt. På forsida sto det *HVA FERJA ER VERDT: 11,9 millioner i året for 67 000 mennesker*. På baksida, nederst, med skrift så liten at Ylvas mor måtte ta av seg brillene, sto det: *Vi har gått ut fra at alle husholdninger må ha en bil på fastlandet.*` },
      D`Onsdag 14. januar delte de ut 400 brosjyrer på kaia. Samira skrev det tredje spørsmålet på lista den kvelden. Fylket hadde bare regnet med det fylket betaler, og Oddvar bare med det øya betaler. Ingen av dem hadde sagt det høyt.`,
      { f: premisser(3) },
      { tenk: D`Er det greit å skrive premisset på baksida med liten skrift?`, svar: D`Det er bedre enn å la være. Men den som bare leser forsida, får vite tallet og ikke hva det bygger på. Et premiss som er avgjørende for svaret, bør stå ved siden av svaret.` }
    ], oppg: [
      O(1, D`En pakke med 6 boller koster 45 kr, og en med 10 koster 69 kr. Hvilken har lavest pris per bolle?`, D`$\frac{45}{6}=7,50$ kr og $\frac{69}{10}=6,90$ kr. Pakken med 10.`),
      O(1, D`Du har 178 kr timen og jobber 7 timer. Hva tjener du?`, D`1 246 kr.`),
      O(2, D`En klokke koster 1 200 svenske kroner. Kursen er 95,40 for 100 svenske. Hva koster den i norske?`, D`$1\,200\cdot 0,954\approx 1\,145$ kr.`),
      O(2, D`Jonas får 195 kr timen og 50 % tillegg etter klokka 18. Hva tjener han på en vakt fra 15 til 21?`, D`$3\cdot 195+3\cdot 195\cdot 1,5=585+877,50=1\,462,50$ kr.`),
      O(3, D`Et gavekort på 500 kr selges for 425 kr. Butikken har samtidig 20 % avslag på alt. Du skal kjøpe en vare med ordinær pris 625 kr og betaler med gavekortet. Hvor mange prosent sparer du til sammen?`, D`Varen koster $625\cdot 0,80=500$ kr, som er akkurat gavekortet. Du har betalt 425 kr. $\frac{425}{625}=0,68$, altså 32 % spart.`),
      O(3, D`En kaffetrakter bruker 80 W når den bare holder varmen. Den står på seks timer hver dag i et år, og strømmen koster 1,20 kr per kWh. Hva koster det? (80 W i én time er 0,08 kWh.)`, D`$0,08\cdot 6\cdot 365\cdot 1,20\approx 210$ kr.`),
      O(4, D`Du skal kjøpe en brukt moped til 14 000 kr. Du kan låne med 14 % rente i året og betale alt etter ett år, eller vente i sju måneder og spare 2 000 kr i måneden. Hva taler for hvert av valgene?`, D`Lånet koster $14\,000\cdot 0,14=1\,960$ kr, men du får mopeden nå. Sparer du, er det gratis, men du venter i sju måneder og må betale andre reiser i mellomtida. Trenger du mopeden for å komme deg på jobb, kan lånet lønne seg.`),
      O(4, D`En arbeidsgiver tilbyr fast lønn 3 000 kr i uka eller 120 kr timen pluss 8 % av salget. Du jobber 15 timer. For hvilket salg er tilbudene like gode?`, D`$15\cdot 120+0,08x=3\,000$ gir $0,08x=1\,200$ og $x=15\,000$ kr.`),
      O(5, D`Regn ut hva det koster deg å bruke mobilen i ett år. Skriv ned premissene, og finn et lavt og et høyt anslag. Hvilket premiss betyr mest?`, D`For eksempel: Telefonen koster 6 000 kr og varer i to til fire år: 1 500 til 3 000 kr i året. Abonnementet koster 200 til 350 kr i måneden: 2 400 til 4 200 kr i året. Strømmen er noen få kroner. Til sammen omtrent 3 900 til 7 200 kr. Abonnementet betyr mest.`)
    ] }
  ],
  sam: [
    D`**Enhetspris** er pris delt på mengde. Gjør kampanjer om til pris per stykk før du sammenlikner.`,
    D`**Lønn:** timelønn $\cdot$ timer pluss tillegg. 40 % overtidstillegg er vekstfaktor 1,40. Provisjon og akkord gir formler du kan sammenlikne.`,
    D`**Skatt:** Frikort opp til 100 000 kr (2026 og 2027). Hver prosent i trinnskatten gjelder bare sin del av lønna.`,
    D`**Valuta:** Fra annen valuta til kroner ganger du med kursen, og fra kroner deler du. Se om kursen gjelder 1 eller 100.`,
    D`**Lån:** Renter av renter gir flere endringer etter hverandre. Bruk vekstfaktor.`,
    D`**Premisser:** Skriv ned hva du går ut fra, regn lavt og høyt, og finn hva som flytter svaret mest.`],
  samf: svg(520, 178, R(190, 60, 140, 52, "gul", { o: .3, r: 4 }) + F.tx(260, 92, "Svaret", { s: 19 }) + [[8, 10, "Pris og mengde", "bla"], [8, 118, "Lønn og timer", "gronn"], [370, 10, "Kurs og påslag", "oransje"], [370, 118, "Rente og tid", "lilla"]].map(([x, y, t, f]) => R(x, y, 142, 44, f, { o: .16, r: 4 }) + F.tx(x + 71, y + 28, t, { s: 16 })).join("") + L(152, 40, 188, 68, { pil: true, b: 2 }) + L(152, 132, 188, 106, { pil: true, b: 2 }) + L(368, 40, 332, 68, { pil: true, b: 2 }) + L(368, 132, 332, 106, { pil: true, b: 2 }) + tx(260, 30, "Hva har du gått ut fra?", { s: 16.5, f: "rod" }) + L(260, 38, 260, 57, { pil: true, f: "rod", b: 2 }) + F.tx(260, 146, "Skriv premissene", { s: 16, v: 500 }) + F.tx(260, 166, "ved siden av svaret.", { s: 16, v: 500 }), "Svaret bygger på pris og mengde, lønn og timer, kurs og påslag, rente og tid, og på det du har gått ut fra", 560) }
]];
}
