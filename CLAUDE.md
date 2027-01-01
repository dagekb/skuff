# skuff.no

Personlige nettsider for eieren av repoet: små hjelpesider til hverdagen og sider under utvikling.
Publiseres med GitHub Pages fra grenen `main`, rotmappen. Domenet står i `CNAME`.

## Struktur
- Hver side ligger i sin egen mappe med en `index.html`: `budsjett/index.html` blir `https://skuff.no/budsjett/`.
- Mappenavn: små bokstaver, uten æøå og mellomrom (bruk bindestrek).
- Når en side legges til, flyttes eller fjernes: oppdater listen i `index.html` («I bruk» / «Under arbeid»).
- Ren HTML/CSS/JS uten byggesteg (`.nojekyll` er satt). Hver side skal fungere på mobil.

## Viktig
- Repoet er offentlig og alt publiseres åpent på nettet. Aldri legg inn passord, API-nøkler eller
  sensitive personopplysninger. Data som skal være private, lagres lokalt i nettleseren (localStorage)
  og ikke i repoet.
- Sidene har `<meta name="robots" content="noindex">` så de ikke dukker opp i søkemotorer. Behold det.
- Skriv på norsk (bokmål).
- **Ingen låser på innhold, noe sted** (eieren 28. desember 2026: «ALLE låser skal oppheves»): alle kapitler, ark, leksjoner, sanger og nivåer kan tas når som helst, og hengelåser
  brukes ikke som pynt. Innlogging, pinkode, skjermlås og «For voksne» er noe annet og blir stående.

## Ønskelisten (onskeliste.skuff.no)
- Ligger i `webhotell/onskeliste/` og kjører på webhotellet hos Domeneshop (PHP + MySQL), ikke på GitHub Pages.
- Publiseres av `.github/workflows/publiser-onskeliste.yml` når noe under `webhotell/onskeliste/` endres på `main`.
  Webhotellet stenger SFTP for GitHub, så filene sendes som JSON over HTTPS til `oppdater.php`. Den ble lastet opp
  én gang for hånd og oppdaterer aldri seg selv: endres den, må eieren laste den opp på nytt (Termius på telefonen).
  Nøkkelen er databasepassordet (hemmeligheten `DB_PASSWORD`, valgfri `ADMIN_EPOST`). Databaseadresse, navn og bruker
  står fast i `oppdater.php`. `_config.php` skrives av `oppdater.php` på serveren og skal aldri i git.
- Oppbygging: `index.php` (ruter) → `app/sider/*.php` (én fil per side), `app/lib.php` (database, innlogging, skjemasikring),
  `app/hent.php` (henter produktinfo og bilder; all henting utenfra går gjennom `trygg_hent()` som nekter interne adresser),
  `app/skjema.php` (tabellene; øk `SKJEMA_VERSJON` ved endringer), `app/oppsett.php` (topp og bunn).
- Noen butikker (Clas Ohlson) svarer webhotellet med en robotsperre («Client Challenge»). `er_sperretittel()` kjenner den igjen, navnet lages av lenken
  (`navn_fra_lenke()`), og siden sier fra. Sperren skal ikke omgås. Bokmerket (`app/sider/verktoy.php`) leser navn, pris og bilde i brukerens egen nettleser.
  Øk `V` i `app/oppsett.php` ved endringer i `assets/`.
- Designet er `assets/style.css` og `assets/app.js` fra den opprinnelige tjenesten. Egne tillegg legges i `assets/ekstra.css`.
  Siden har streng CSP: ingen inline-stil eller inline-skript.
- Eieren av en liste skal aldri se hvem som har kjøpt hva, unntatt i takkelisten.
- Opplastede bilder ligger i `bilder/` på serveren og slettes ikke ved publisering.

## Lyst og mørkt tema
- `tema.js` i roten styrer temaet for alle sidene på skuff.no. Valget lagres i nettleseren (`localStorage`, nøkkel `tema`,
  verdi `lys` eller `mork`) og settes som `data-tema` på `<html>`. Uten lagret valg følger siden enhetens innstilling.
- Nye sider: last `<script src="/tema.js"></script>` i `<head>`, bruk fargevariablene fra `index.html`
  (både `@media (prefers-color-scheme: dark)` med `:root:not([data-tema="lys"])` og `:root[data-tema="mork"]`),
  og legg inn `<button data-temabryter hidden>` hvis siden skal ha egen bryter.
- Ønskelisten har sitt eget tema (informasjonskapsel på onskeliste.skuff.no) og bruker ikke denne filen.

## Stemmen som leser høyt
- `stemme.js` i roten er én bryter for alle sidene (eieren ba om den 22. desember 2026: «Nå maser ho altfor mye»). Valget ligger i
  localStorage `skuff-stemme` (`paa`/`av`, per enhet) og er AV fra start.
- Regelen: alt som leses uten at noen har bedt om det (oppgaver, forklaringer, ros, diktat, ord når man velger et bilde), leses bare når
  `STEMME.paa()` er sann. Trykk på en lytteknapp leser alltid. Lag aldri en egen innstilling for dette på en side.
- Nye sider som snakker: last `/stemme.js?v=2` i `<head>` etter `/tema.js`. Knappen legger seg foran temaknappen. Er toppen skjult i
  en økt, legges `STEMME.knapp("ikon")` i toppen av økta. Matplan har den bare i kokkemodus (`data-uten-knapp` på skriptet).
  Hendelsen `stemme` på `document` sier fra når valget endres. Animasjoner må ikke vente på stemmen når den er av.
- Hvilken stemme som leser, velges også i `stemme.js` (eieren ba om en mer naturlig stemme 26. desember 2026). Sidene kaller `STEMME.gi(ytring, "nb")`
  (eller `"en"`) på hver `SpeechSynthesisUtterance` og velger aldri stemme selv. `STEMME.har("nb")` sier om det finnes en. Standard er den mest naturlige på
  enheten (`klasse()`: naturlig, premium, forbedret, enkel, robot). Eget valg ligger i localStorage `skuff-stemme-valg` (`{nb, en}` med `voiceURI`, eller
  `standard`), per enhet. Leseren i lærebøkene (`skolen/bok/leser.js`) velger fortsatt selv til den er lagt om.
- Velgeren (`STEMME.velger()`) har «Hør» og hjelp per enhet. Den åpnes fra bobla som kommer når stemmen slås på, og fra `STEMME.velgknapp()` i innstillingene.
- Stemmer med `localService: false` sender teksten til den som lager nettleseren. Der navn eller egne ord kan bli lest (Barnas side, Skriveboka), brukes
  `STEMME.gi(u, "nb", true)` og `STEMME.har("nb", true)`, som bare tar stemmer på enheten. Finnes ingen, er Skriveboka stille.
- Safari viser med vilje bare stemmene som fulgte med (WebKit-feil 203689), så nedlastede stemmer hjelper trolig ikke på iPhone og iPad. Ikke lov noe annet.

## Bokstaver (skuff.no/bokstaver/)
- Navnevelger for puffete 3D-bokstaver i fire skrifter. `bokstavnavn.js`, `stiler.json` og mappene `<stil>/`
  er laget av skriptet `bokstaver/lag_bokstaver.py` i det private repoet `dagekb/bastal` og skal ikke redigeres for hånd her.
  `index.html` lages fra `web/demo_mal.html` i samme repo (med tema og tilbakelenke lagt til).
- Utskriftsfilene (STL) ligger bare i det private repoet. De skal ikke legges ut her uten at eieren ber om det.

## Tilbud (skuff.no/tilbud/)
- Hobbyprosjekt: ukens mattilbud med historikk over når varene har vært på tilbud før. Bare tilbud, ikke vanlige priser.
- «📰 Kundeaviser» (`AVISER`/`visAviser()` i tilbud/index.html) lenker til kjedenes egne aviser, med ukenummer fra `aviser` i
  aktive.json. Kiwi lenker rett til PDF-en hos Kiwi. Avisene kopieres aldri hit (kjedenes opphavsrett, og de tillater ikke
  at andre sider åpner filene). Coop-butikkene er de samme som `butikk` i hent.js: endres de der, må de endres her også.
- Søket ser bort fra småord («av», «og» …) og vanlige endelser. `?sok=…&matvare=<id>` (lenken fra Matplan) viser de samme
  tilbudene som Matplan fant for matvaren, via `TILBUDSORD.finn()` (`g.matvarer`), helt til man endrer søket.
- `tilbud/hent.js` åpner kjedenes åpne tilbudssider én gang per kjede og leser vare, pris og kilopris. Kjøres daglig av
  `.github/workflows/hent-tilbud.yml`. Kilder: Coop (`coop.no/minkundeavis?chain=…`, fem kjeder), Norgesgruppens
  nettbutikker (`meny.no`, `spar.no`, `joker.no` under `/varer/tilbud`, med førpris og sluttdato) og Kiwi (se under).
  Varens id er strekkoden. Korte vektvarenumre får kjedegruppen foran (`coop-5722`, `ng-4055`).
- Kiwi: kundeavisen er en PDF. `kiwi.no/api/kundeavis?postCode=0010` gir adressen (eieren har valgt 0010 som standard
  postnummer, `POSTNUMMER` i `hent.js`). `tilbud/kiwi.js` leser den med `pdfjs-dist` og setter varene sammen etter
  plassering: navn med store bokstaver, detaljer under, rund prislapp over. Endrer Kiwi oppsettet, feiler lesingen
  heller enn å lagre en halv liste. Avisen har ikke strekkoder, så id lages av navnet (`kiwi-klementiner`) og varene
  samles ikke med samme vare i andre kjeder. Avisen kommer før uken den gjelder: tilbudene får `start` (mandag) og
  `tom` (søndag, eller datoen i «helt fram til …»), vises som «gjelder 7.–13. des» og kommer i historikken først når
  de gjelder. Forrige ukes tilbud beholdes til de går ut. Prøv leseren uten å hente noe:
  `node tilbud/hent.js --kiwi-fil avis.pdf`. Hent bare én kjede: `node tilbud/hent.js <datamappe> kiwi`.
- Kategorier settes i `tilbud/kategorier.js`. Meny, Spar og Joker oppgir kategori selv. Coop gjør ikke det, så der
  brukes først det som er lært om samme strekkode (`kategorier.json` på datagrenen), og ellers ordlister på varenavnet.
  Ordlistene gjetter og kan ta feil. «Prosent spart» regnes bare ut når førpris, «-30 %» eller «3 for 2» er oppgitt.
- Uker og kommende tilbud: `aktive.json` har `aviser` med hvilken avis som sist ble hentet per kjede (uke, `start`, `tom`,
  for Kiwi også adressen til PDF-en). En avis som alt er hentet, hentes ikke på nytt. Coop sin tilbudsside har ikke
  datoer, så uken leses fra butikkens avis (`kundeavis.coop.no/aviser/?id=<butikk>`, butikknummer står i `KJEDER`).
  Obs har ingen slik avis og får ikke datoer. Tilbud med `start` etter i dag er «kommende»: de vises under
  «Kommende tilbud» i valget «Vis» på siden og kommer i historikken først når de gjelder. Samme valg viser tidligere
  uker fra historikken. Meny, Spar og Joker legger bare ut neste ukes avis som bilder, så de kommer mandag morgen.
- Hentetider (`hent-tilbud.yml`): alt hentes hver morgen. Søndag fra kl. 10 og annenhver time til mandag morgen kjøres
  `node tilbud/hent.js <datamappe> --kommende`, som bare ser etter nye aviser hos kjedene merket `avis` (Coop og Kiwi).
  Steget «Velg hva som skal hentes» hopper over kjøringen når alle har neste ukes avis. Det er to sett med
  klokkeslett fordi GitHub bruker UTC: ett for vintertid og ett for sommertid. Finnes ingenting nytt, lagres ingenting
  og det sendes ingen e-post. Til testing kan datoen settes med miljøvariabelen `TILBUD_DATO`.
- Trykk på en vare åpner en boks (`<dialog id="vareboks">`) med pris, førpris, rabatt, enhetspris, når tilbudet gjelder,
  historikk og en lenke per kjede: varen i nettbutikken for Meny, Spar og Joker (`lenke` på tilbudet er stien, domenet
  tas fra kjedens `lenke`), tilbudet hos Coop (`minkundeavis?chain=…&id=<nummer>`), og kundeavisen som PDF for Kiwi
  (`aviser.kiwi.nokkel` og `side` på tilbudet). Bunnpris og Rema er ikke med, så de har ingen lenker.
- Varianter: `samleVarianter()` i `index.html` slår sammen kort for varer som bare skiller seg i størrelse, farge
  eller smak. Kravet er samme butikker, pris, førpris og datoer, samme første ord og minst halvparten av ordene felles.
  Kortet får fellesnavnet og en linje «4 varianter: L · M · S · XL». I vareboksen står hver variant for seg.
- Mat og drikke eller diverse: tre knapper (Alt, Mat og drikke, Diverse) over kategorivalget, husket i `tilbud-slag`.
  `MATKATEGORIER` i `index.html` sier hvilke kategorier som er mat. «Barn» deles på varenavnet (barnemat er mat, bleier
  er diverse), og «Annet» regnes som diverse.
- Handleliste: i vareboksen kan et tilbud legges i handlelisten med antall. Listen ligger bare i nettleseren
  (localStorage `tilbud-handleliste`), åpnes med knappen «Handleliste», er delt per butikk med omtrentlig sum, og
  varer kan krysses av, deles som tekst eller fjernes. Tilbud som er gått ut, merkes «tilbudet er over».
- Siden husker valgte butikker og sortering i nettleseren (localStorage `tilbud-kjeder`, `tilbud-sorter`).
- Dataene (`aktive.json`, `historikk.json`, `kategorier.json`) ligger på grenen `tilbud-data`, ikke på `main`. Siden leser dem fra
  raw.githubusercontent.com. Lokalt leser den fra `tilbud/data/`.
- Bare fakta lagres. Bilder og oppsett fra kjedene skal ikke kopieres. Hent sjelden: én gang per kjede per døgn, og søndag bare det som trengs for å se om en ny avis er kommet.
- Rema 1000: eieren ba 6. desember 2026 om å få med Rema og Bunnpris (siden er foreløpig bare til eget bruk).
  Fra Rema leses kampanjesidene på `rema.no/kampanjer/<navn>/` (Remas egne sider, åpne i robots.txt). Varene ligger
  som `"feed":{"groups":…,"products":…}` i sidens Next.js-data. Sidene hentes som ren tekst uten at skriptene kjøres,
  slik at kundeavis-visningen fra Tjek på samme sider aldri lastes. `last-pris` hoppes over (faste lave priser, ikke
  tilbud). I lister som blander tilbud og vanlige priser, tas bare varene med førpris. Id er `rema-<nummer>`,
  ingen datoer.
- Ikke med: Bunnpris, og selve kundeavisen til Rema. Begge ligger hos Tjek (Bunnpris sin butikkside laster `sgn-sdk`
  mot `squid-api.tjek.com`). Tjek svarer automatiske nettlesere med 401 «You are not allowed to scrape our API …
  This has been logged», og nøkkelen på siden skal ikke brukes direkte. Dette skal ikke omgås (ingen forkledd
  nettleser e.l.). Bunnpris har ingen nettbutikk eller annen åpen tilbudsside. Eneste vei er at eieren selv legger inn
  bilder av avisen, eller at kjeden gir lov. Joker sin `/tilbud` er stengt i robots.txt og brukes ikke.
  Spør kjedene om lov før flere kilder legges til.
- E-postvarsel: på siden kan man søke på en vare og be om e-post når den kommer på tilbud (søkeord + valgte butikker).
  Tjenesten er `webhotell/onskeliste/tilbudsvarsel.php`. Den ligger sammen med ønskelisten fordi databasen og e-posten
  er der, og publiseres av samme arbeidsflyt. Den låner oppsett, database og bremse fra `app/lib.php`, men har egne
  tabeller (`tv_abonnenter`, `tv_varsler`, `tv_sendt`). Hvert varsel må bekreftes med lenken i en e-post. Lenken i
  e-postene (`?a=…&k=…`) går til siden der mottakeren fjerner varsler eller sletter adressen. Etter hver henting som
  ga noe nytt, sender `hent-tilbud.yml` dagens tilbud dit (nøkkel: `DB_PASSWORD`), og tjenesten sender én e-post per
  mottaker med det som er nytt. Samme tilbud varsles ikke to ganger. Adressene finnes bare i databasen på webhotellet:
  de skal aldri til GitHub, i logger eller i svar fra tjenesten. Lokal test: `epost_logg` og `varsel_opphav` i `_config.php`.

## Kino og teater (skuff.no/kino/)
- Eieren ba om det 26. desember 2026: kino i Florø og Førde for barn til og med 6 år, med teater og plakater. Barnets navn skal ikke stå i koden.
  Samme dag ba eieren om alle filmene og alt teater, med valg av aldersgrense øverst som lagres på kontoen.
- `kino/hent.js <datamappe>` henter fra Førdehuset og Florø kulturhus (samme system, DX: `/page-data/<sti>/page-data.json`, det siden selv viser) og de vanlige
  sidene til Teater Vestland (`/wp-json/` er stengt i robots.txt og skal ikke brukes; det gjelder også hele ebillett.no, som det bare lenkes til).
- `program.json` har alt, med `alder` (0 = A, null = ukjent) og `familie` per tittel. Siden velger: aldersgrense opp til A/6/9/12/15 eller «Vis alt» (standard 6), og
  «Bare for barn og familie» (standard på, for 6 år betyr bare at filmen ikke er skadelig). Ukjent alder vises alltid for barn og familie, ellers bare med «Vis alt».
  Alderen på teater leses av omtalen (`scenealder()`). Konserter og foredrag er bare med når de er for familien (`paaScenen()`). Reglene prøves med `node kino/test.js`.
- `.github/workflows/hent-kino.yml` kjører morgen og ettermiddag og lagrer `program.json` (siden leser den) og `raa.json` (sist hentet per kilde, brukes når en
  kilde feiler) på grenen `kino-data`. Lokalt leser siden `kino/data/` (ikke i git): `node kino/hent.js kino/data`.
- Klokkeslettene er norsk tid uten tidssone. Plakatene vises rett fra kinoenes og teaterets egne adresser og kopieres ikke. Bare korte utdrag av omtalene.
- Trailere (eieren ba om at de spilles av rett på siden, 26. desember 2026): YouTube-nøkkelen kommer fra kinoens filmside, ellers fra `RESERVE` i `hent.js` (offisielle
  engelske, merket «engelsk»). De spilles i kortet fra youtube-nocookie.com, som først lastes når noen trykker.
  «Dag for dag» åpner det samme kortet i en `<dialog>` når man trykker på en rad.
- Valgene ligger i localStorage `kino-alder`, `kino-barn`, `kino-sted` og `kino-visning`, og lagres på brukeren av `konto.js` (`SPILL`).

## Konto (skuff.no/konto/)
- Én konto for hele skuff.no og ønskelisten (eieren ba om «et felles system» 25. desember 2026). Eieren er admin og bestemmer hvem som får tilgang og
  til hva, og det folk gjør, lagres på brukeren så det er der neste gang de kommer.
- **Barnas sider er åpne for alle voksne med konto, og de lager profiler til barna** (eieren ba om det 1. januar 2027: «hvem som helst kan opprette en konto på barnas sider», «det er en voksen som må opprette konto», «alder må tastes inn på
  hver av profilene», og den voksne «kan bestemme hva de enkelte profilene skal ha tilgang til. Som standard skal alt være slått på»).
  - Sidene er `KO_BARNA` i `app/konto.php` og `BARNA` i `konto.js` (må være like). Alle over 18 med fødselsdato slipper inn der uten å vente, og eieren får ikke e-post.
  - **De slipper ikke inn på resten av skuff.no, heller ikke forsiden** (eieren, samme dag: «de som oppretter konto skal ikkje få tilgang til skuff.no»). `bare` i `konto.js` er sann for kontoer som bare har sidene i `BARNA`, og profilene deres.
    De får «Kontoen din gjelder for Barnas side», og ingen knapp for å be om mer. Eieren kan gi mer under Brukere på `/konto/`.
  - **Barnas sider lenker aldri til skuff.no**, heller ikke for eieren (samme dag). Spill, Bokstaver og Barnas kokebok går tilbake til `/barn/`, og `/konto/` og 404-siden gjør det samme for dem som hører til der. `bokstaver/index.html` lages i det private repoet: lenken må rettes der også.
 
    Den som oppgir å være under 18, får ikke laget konto der (bare på Skolen). Alderen er det folk selv skriver; den kontrolleres ikke.
  - En profil er en egen rad i `ol_brukere` med `forelder` og `figur`, uten e-post og passord. Derfor er alt som lagres per bruker, adskilt av seg selv. Den arver tilgangen til kontoen (`ko_tilgang()`), minus `ko_tilgang.av`, som er sidene den voksne har slått av.
    `av` går foran alt, også pinkoden og at Skolen er åpen (`laast()` i `pinmur.js`). Nye sider er på av seg selv. Alderen er måned og år (siste dag i måneden lagres). Høyst ti profiler.
  - Bare kontoen styrer profilene, på `/konto/#profiler`. Et barn bytter fritt til søsken, men må ha passordet til kontoen for å komme til en voksen, og kan ikke logge ut. Logges kontoen ut eller får nytt passord, gjelder det profilene også (`ko_familie()`, `ko_glem_profiler()`).
  - «Ta med det som alt er lagret på kontoen din» kopierer lærespillene, spillene og tegningene til en ny profil (`ko_kopier()`, `tg_kopier()`: tegningene får nye id-er, også inne i filene). Kontoen beholder sitt.
  - Familier eieren ikke har sluppet inn selv (`godkjent` er usann), har mindre plass: 150 MB tegninger til sammen, høyst 4 GB for alle slike, og to sikkerhetskopier i stedet for 14.
  - Profiler skal aldri kunne søkes opp på ønskelisten, og admin ser bare hvor mange de er. Hva som lagres, står i `app/sider/personvern.php`: endres det, må teksten endres.
- **Ingen overvåking.** Med «logges» mente eieren «huskes til neste gang». Besøk, tid, trykk og enheter skal ikke registreres, og brukerne skal ikke få
  opp beskjeder om logging.
- Tjenesten: `webhotell/onskeliste/brukerkonto.php` (adressene) og `app/konto.php` (funksjonene, også brukt av `lager.php`). Brukerne er `ol_brukere`.
  Egne tabeller: `ko_tilgang` (status `venter`/`aktiv`/`sperret`, rolle, områder), `ko_resultater` (ferdige spill, vises bare for brukeren selv) og
  `ko_kopi` (kopi av `sk_lager`, høyst én om dagen, de 14 siste). I `ol_meta`: `ko_pin`, `ko_18`, `ko_skjema`. Alt admin kan gjøre, sjekkes på serveren.
- Admin: rollen gis bare i `nyttpassord.php`, når passordet velges fra en lenke sendt til eierens adresse (`KO_EIER`, bare en hash, for repoet er åpent).
  Å registrere adressen gir ingenting. Derfor slettes alle utestående lenker når noen bytter e-postadresse. Behold begge deler.
- Klienten: `/konto.js`, lastet av `pinmur.js` på alle sidene (og direkte av `/konto/` og `slektstre/`). `window.KONTO`. Svaret fra tjenesten huskes som
  `skuff-konto`, og `pinmur.js` avgjør ut fra det. Er tjenesten nede, gjelder det siste svaret. Øk `?v=` på `/konto.js` i `pinmur.js`, `konto/` og `slektstre/`.
- **Flere kontoer på samme enhet** (`KONTO.velger()`, åpnes fra navnet på forsiden og `/konto/`, og fra låsen): informasjonskapselen `ol_kontoer` har en «husk meg»-nøkkel per
  konto, og `ol_husk` er den som er i bruk (`enhet_kontoer()` i `app/lib.php`). `?gjor=bytt` bytter. Bare en voksen kan bytte til en voksen uten passord. Behold det, ellers er
  aldersgrensen verdiløs. Å logge ut tar aldri i bruk en annen konto av seg selv.
- Alt som lagres for en bruker, sendes med `som=<bruker-id>` i adressen, og tjenesten svarer 401 (`feil_konto()`) når en annen er logget inn. En fane som står åpen mens noen
  bytter konto i en annen, starter på nytt uten å skrive til localStorage (`paaNytt()`), unntatt Trading. Ny lagring må gjøre det samme.
- **Fødselsdato** (`ol_brukere.fodt`): legges inn én gang, i skjemaet eller på låsen («fodt»), og bare admin kan endre den etterpå. Den som er under 18, får `skjult` i svaret fra tjenesten:
  Spill 18+ alltid, og det eieren har valgt under Innstillinger (Trading fra starten). Det går foran både tilgang og en tastet pinkode. Selve datoen sendes bare til brukeren og admin.
- Områdene (`KO_OMRAADER` i `app/konto.php` og `NAVN` i `konto.js`) er mappene, og `voksenspill` er `/spill/18-pluss/`. Ny side: legg mappen til begge steder,
  ellers ser bare de med «Alt» den.
- Spillene: alt i localStorage som passer med `SPILL` i `konto.js`, lagres i `lager.php?app=spill`. Nytt spill: legg nøkkelen til der (lærespill i `BARN`, som må være lik `NOKLER` i `barn/synk.js`, ellers følger tallene med til den neste på enheten). Trading og private planer
  skal ikke med. Tegningene fra Tegnebrettet lagres for seg (`tegninger.php`, se Tegnebrettet). Egne puslespillbilder ligger foreløpig bare på enheten. Lærespillene for barn flettes fortsatt av `barn/synk.js` (app=barn).
  Lærebøkene (`LEVENDE`) hentes og flettes også mens noen leser: hvert merke og hver bok for seg, der det som er endret sist, vinner. Siden får beskjed med hendelsen `konto-hentet`.
  Logger en annen inn på samme enhet, legges det som ikke er lagret, til side som `skuff-gjemt-<bruker>-<…>`. To brukeres ting skal aldri blandes.
- Resultater: et spill sier fra selv når det er slutt: `if (window.KONTO) KONTO.resultat("sjakk", "Sjakk mot …: Du vant!", { detaljer }, id)`,
  der `id` hindrer at samme parti lagres to ganger. Bare for innloggede.
- `node konto/test.js [api|profiler|side]` prøver alt mot en tom lokal database (se toppen av filen). Lokalt er kontoen av til `skuff-konto-lokal` = `1` i localStorage.

## Pinkode-mur (hele skuff.no)
- **Skolen er åpen for alle** (eieren ba om det 28. desember 2026: «100% åpen», men «det må komme tydelig fram at fremdriften som skjer der forblir kun i nettleseren»).
  Åpne områder står i `AAPNE` i `pinmur.js` og `KO_AAPNE` i `app/konto.php`, som må være like. `PINMUR.kan(omraade)` sier om noen slipper inn på et område.
- Muren viser innlogging, og pinkoden ligger bak «Bruk pinkode». En dialog siden åpner bak muren, blir ikke vist (`showModal` er stoppet), ellers kunne ingen trykke på innloggingen. Eieren kan slå pinkoden av under Innstillinger på `/konto/`. Da må alle ha konto.
- `/pinmur.js?v=8` lastes rett etter `<meta charset>` på ALLE html-sidene (ikke de rene videresendingene `livsplan/` og `imposter/`,
  ikke `konto/`, og ikke `slektstre/`, som har sin egen lås med to koder, se Slektstre).
  Nye sider må også ha den. Uten riktig kode skjules alt i `<body>` (`html.pinmur`), og en tastatur-mur med fire sifre vises.
  Koden sjekkes med PBKDF2-SHA256 (200 000 runder, `SALT`/`HASH` i filen); riktig kode lagres som `skuff_pin` i localStorage,
  så hver enhet (og hver hjemskjerm-app) taster den én gang, og siden lastes på nytt. Fem feil gir 30 sekunders ventetid.
- Spill har i tillegg en egen kode som kan deles (eieren ba om den 23. desember 2026, etter mønster fra slektstreet). Sidene under `/spill/` har
  `data-kode="spill"` på skriptet til muren, og koden står som hash i `EGNE` i `pinmur.js` (samme `SALT`), lagret som `skuff_pin_spill`. Hovedkoden
  åpner også Spill. Spillkoden åpner bare Spill: `<html>` får klassen `pin-egen`, og portalen skjuler lenken til skuff.no. Nye spill må ha
  `data-kode="spill"`. `/spill/18-pluss/` skal aldri ha det, for spillkoden er for barn og familie.
- Selve pinkodene skal aldri stå i repoet. Ny kode: regn ut ny `HASH` med Node `crypto.pbkdf2Sync` og øk `?v=` på alle sidene.
  Behold `SALT`, ellers slutter de egne kodene i `EGNE` å virke til de også er regnet ut på nytt.
- Eieren vet at muren bare stopper vanlige besøkende: filene ligger åpent på GitHub, og en firesifret kode kan knekkes. Det gjelder også tilgangen per konto.
  Det som er lagret på brukerne, er ekte beskyttet på serveren.

## Skjermlås (alle tre sidene)
- `/livsplanleggeren/js/laas.js` lastes i `<head>` rett etter `/tema.js` på Livsplanleggeren, Matplan og Pengeplan (uten defer,
  så innholdet skjules med `html.lpl-skjult` før det vises). Mønster med 3 x 3 prikker (minst fire), lagret på enheten som
  SHA-256 med salt (`lpl_monster`). Låses etter 5 min uten bruk (`lpl_sist`, delt mellom faner og sider), og med hengelåsen
  som legges inn ved siden av temabryteren (`.lpl-hode-knapper`). «Ikke lås automatisk på denne enheten» (`lpl_laas_aldri`).
  Kortet i Innstillinger kommer fra `LAAS.kort()` (via `innstEkstra()`). Fem feil gir ventetid. «Glemt mønsteret?» logger ut;
  utlogging fjerner mønsteret (i `LOKALE` i konto.js). Bare aktiv når man er logget inn (`lpl_inn`).

## Matplan (skuff.no/matplan/)
- Måltidsplanleggeren MatPlan, flyttet hit fra babybrukt.no/matplanlegger. Eget grønt design, med mørkt tema via `/tema.js`
  og bryteren øverst. Fargene ligger som variabler i `:root` i `css/style.css` (`--flate`, `--linje`, `--gul-bg` osv.);
  bruk dem i stedet for faste lyse farger, ellers blir det hvite flekker i mørkt tema. `--bg` er toppfargen (statuslinjen).
- Lagring: planen ligger alltid i nettleseren (`localStorage`, nøkkel `matplan_v1`). Er man logget inn med ønskeliste-brukeren,
  lagres den også i databasen på webhotellet: `js/lagring.js` snakker med `webhotell/onskeliste/matplan.php` (tabell
  `mp_planer`, én rad per bruker med planen som JSON og et versjonsnummer). Databasen bestemmer: er planen endret fra en annen
  enhet, avvises lagringen (409) og den nyeste hentes. `matplan_sky` i `localStorage` husker bruker og versjon på enheten.
  Informasjonskapslene til onskeliste.skuff.no følger med fordi skuff.no er samme nettsted (SameSite=Lax), og matplan.php
  svarer bare skuff.no (CORS med `Access-Control-Allow-Credentials`). Etter innlogging sender `matplan.php?gjor=tilbake`
  brukeren videre med en meta refresh, fordi CSP `form-action 'self'` stopper en omdirigering til skuff.no rett etter skjemaet.
  Lokalt: `matplan_side` og `varsel_opphav` i `_config.php`.
- `js/data.js`: matvarer (`INGREDIENSER`, med pris, kategori og næring) og 2000 oppskrifter (`OPPSKRIFTER`). `js/app.js`:
  planlegging og visning. `img/`: bilder av matvarene fra Wikipedia (kilden står i `MATBILDER`). Øk `?v=` i `index.html` ved endringer.
- Kobling til Tilbud:
  - `js/tilbudsord.js` kobler varenavn fra tilbudene til matvare-id-ene i `data.js` (mønster + unntak per matvare, og
    hvilke tilbudskategorier som kan gi hvilke matvarer). Brukes også av tilbudssiden. Krydder og basisvarer er ikke med.
    `MIDDAG` er matvarene som er hovedvaren i minst to middager; bare de får lenke fra tilbudssiden.
  - `js/tilbud.js` henter `aktive.json` (samme kilde som tilbudssiden), finner tilbud som gjelder den viste uken hos
    butikkene som er valgt (`settings.tilbudKjeder`, tom = alle; første gang hentet fra tilbudssidens `tilbud-kjeder`),
    og lar `kandidater()` i `app.js` velge middager der en hovedvare er på tilbud (kjøtt/fisk, eller minst 25 % av
    rettens pris), helst en ny hovedvare hver dag. Av/på: `settings.tilbudPaa`.
  - Tilbud uten sluttdato (Rema, Obs) regnes som gyldige ut inneværende uke.
  - `/matplan/?vare=<id>` åpner «Middager med tilbudsvarer» for den matvaren. Tilbudssiden lenker dit fra vareboksen.
  - Sparing: `andel()` i `tilbud.js` regner rabatten fra `spart`, «-30 %» eller før-pris. Ukjent rabatt (vanlig hos Coop og
    Kiwi) regnes som 15 %, og «3 for 2» som halv rabatt. Kronene regnes fra planleggerens egen pris på matvaren, så det er anslag.
    Vises per måltid, som sum for uken og som «Ukens kupp».
  - «Hvor lønner det seg å handle?» øverst i handlelisten: sparing per butikk for ukens varer, og beste par av to butikker når
    det gir merkbart mer. Varene kan legges i handlelisten på tilbudssiden (`tilbud-handleliste` i `localStorage`, samme
    format som tilbudssiden lager), og `/tilbud/?liste` åpner den. «Lag uken med bare …» velger butikken(e) og lager uken på nytt.
  - Fredag til søndag vises en lenke til neste uke når kundeavisene for den er kommet.
- Livsplanleggeren: Matplan laster `/livsplanleggeren/js/kalender.js`. `dagAktiv()` er usann på datoer markert som borte i Livsplan (med mindre
  dagen er planlagt «likevel», `days[i].likevel`), dager med barnet får 👧 i dagkortet, og `kandidater(…, dagIndex)` velger
  enklere middager da. `/matplan/?oppskrift=<id>` åpner oppskriften, `?uke=YYYY-MM-DD` viser en uke og
  `?fane=handleliste` åpner handlelisten (lenkes fra påminnelsene).

- Matlageret (eieren ba om en enklere mathverdag 22. desember 2026): fanen «🧊 Lager». `state.lager` = [{id, ing, navn, mengde, enhet,
  sted: kjol/frys/skap, dato, aapnet, lagt, slag: vare/rest/porsjon, rett}], `state.basis` = {ing: minste mengde}, `state.strekkoder` =
  lærte koder. `migrer()` tåler at feltene mangler. `js/varer.js` har sted, holdbarhet og pakke per matvare (anslag, og skal merkes som
  det), `js/lager.js` logikken og `js/lager-ui.js` visningen.
  - `LAGER.simuler()` går gjennom uken dag for dag og er den ene kilden til handlelisten («har 4 dl, kjøp 6 dl»), «mangler», «brukes
    torsdag» og tining. Med tomt lager skal plan, priser og handleliste være helt som uten matlageret.
  - Kryss i handlelisten legger varen i lageret. «✓ Laget» trekker ingrediensene fra og spør om rester. `LAGER.ta()` før en endring og
    `LAGER.ferdig(tekst)` etter gir «Angre». Brytere i `settings`: `lagerInn`, `lagerPakker`, `lagerTrekk`, `lagerForst`, `lagerAuto`.
  - `days[i].laget[slot]` og `days[i].fra[slot]` (mat som alt er laget: `{id, navn, rett}`, `rett` null for en rest uten oppskrift)
    gjelder bare når de passer med `days[i][slot]`, for Livsplanleggeren kan bytte middagen. Bruk `erLaget()` og `fraLager()`, og
    `middagFraMatplan()` i Livsplanleggeren.
  - `js/lagerdata.js` (`LAGERDATA.les/utloper/frysemiddager`) er for andre sider og leser bare. Ikke endre navnene.
- Personer per dag: `PERS(i, mon)` = `days[i].pers`, ellers vanlig antall pluss `settings.barnTillegg` på dager med barnet (null = ikke spurt
  ennå). Alt som regner mengder, pris eller sparing, må bruke den med dag.
- Strekkode (`js/strekkode.js`): BarcodeDetector, ellers ZXing fra jsDelivr når kameraet åpnes. Oppslag: lært, tilbudsdataene, Open Food
  Facts (bare strekkoden sendes), ellers skriver man selv.
- Reise (`js/reise.js`): borte to dager eller mer i Livsplanleggeren gir hva som går ut, middager før avreise og frysing, og en
  hjemkomstkurv fra dagen før hjemkomst. Kurven er en del av handlelisten.
- Kokkemodus (`js/kokk.js`, `?kokk=<id>`): steg, tidtakere funnet i teksten, opplesing og barnekokk (hva barnet kan gjøre, og hva en
  voksen må ta). Økten ligger i localStorage `matplan_kokk`, tidtakerne i `matplan_tider`. Mengder i stegteksten er for én person og
  skaleres (`skaler`). Tidtakerne ringer bare mens siden er åpen, og det skal stå der.
- Storkok (`js/storkok.js`): to eller tre middager i én økt med tidslinje, felles kutting og porsjoner til fryseren (`uke.storkok`).
  Tidene er anslag og skal kalles det. `?fane=lager` åpner lageret.

## Livsplanleggeren (skuff.no/livsplanleggeren/)
- Livsplanleggeren er hovedsiden, og Matplan (`/matplan/`) og Pengeplanleggeren (`/pengeplan/`) er delene for mat og penger.
  `js/meny.js` legger samme meny på alle tre, med antall påminnelser (`lpl_merke` i `localStorage`): et svevende glasspanel nederst på mobil og
  stående iPad (det som er festet), en smal rad til venstre fra 1000 px, og fra 1100 px et panel til venstre med alle sidene, året og årets ord øverst.
  Tegnene er egne strektegninger (`TEGN`). Felles `manifest.webmanifest` (scope `/`) og ikoner i `ikon/`, så den kan legges på hjemskjermen
  som én app. `/livsplan/` sender videre hit. Ønskeliste, Tilbud og Bokstaver er egne sider, lenket fra «Mer».
  Hva som er festet i menyen (standard I dag, Uke, Oppgaver, Mat, Penger; også Mål, Avtaler, Kalender, Innstillinger; maks 6
  pluss «Mer») velges i kortet `#lpl-meny-valg` under Mer, som meny.js fyller selv, og lagres per enhet i localStorage `lpl_meny`.
- Fanene er adresser (`#idag`, `#uke`, `#kalender`, `#oppgaver`, `#mer`, `#mal`, `#avtaler`, `#rutiner`, `#innst`). `js/app.js` er kjernen og har
  registrene `FANER`, `TITLER`, `HANDLING` (`data-a`), `ENDRING` (`data-c`) og `SKJEMA` (skjema-id). Modulene lastes etter app.js
  og fyller dem: `paminnelser.js` (smarte påminnelser og sesongforslag), `avtaler.js` (avtaler og bursdager), `vaner.js` (vaner
  og mål), `rutiner.js` (rutiner og humør), `mer.js` (ukesgjennomgang, avslutt dagen, statistikk, Mer-fanen, .ics-eksport og sikkerhetskopi). `start.js` lastes
  sist og tegner. Klassiske skript med felles globale navn: unngå å bruke samme navn to steder.
- Rutiner og humør (`rutiner.js`, fanen `#rutiner`): rutiner er sjekklister for morgen/dag/kveld (`state.rutiner`: navn, ikon,
  `del`, `dager` = alle/hverdag/helg/barn/utenBarn, `steg` med `min` og `kjerne`). Avkrysning i `state.rutineLogg[dato][id]`.
  Rutinen teller som gjort når de viktigste (`kjerne`) stegene er gjort; med energi «lite» vises bare de. «I dag» viser rutinene
  med delen av dagen man er i først, og fem fjes for humøret (`state.humor[dato]` = { h 1–5, ord, tekst }) ved siden av energien.
  Humør ≤ 2 foreslår «Lite energi». Fanen har maler, månedskalender og «Hva gjør deg godt?» (snitt med/uten rutine, vane,
  oppgave, barnet, ukedag, ord på tunge dager). `sikreRutiner()` pakker inn `migrer()`. Loggene beholdes i 400 dager.
- Utseendet (eieren ba om det 27. desember 2026, etter mønster av en digital planlegger på iPad; alle tegningene er våre egne): fire stemninger i lyset, morgen, dag, kveld og natt,
  på Livsplanleggeren, Matplan og Pengeplan. `livsplanleggeren/js/lilla.js` (navnet er fra det forrige utseendet) erstatter /tema.js på de tre sidene. Valget ligger i localStorage
  `lpl_scene` (`auto` følger klokka og er standard, ellers `morgen`, `dag`, `kveld`, `natt`; per enhet). Siden får `data-lys`, `data-tema` (natt = `mork`, ellers `lys`) og klassen `lilla`.
  Knapper med `data-lysvalg` velger, og `data-temabryter` bytter mellom lyst og natt (laas.js legger hengelåsen ved siden av den). `window.LYS` har `sett()`, som må kalles når knapper er tegnet på nytt.
  `css/lilla.css` lastes SIST og setter alle variablene med `:root.lilla.lilla[data-tema=…]`, også `--db-*`, `--c-*` (kategorifarger), `--h1–5`, `--k1–6` (vanekortene, RGB-tall), `--glass`
  og `--ov` (RGB-tall for overlegg; bruk `rgba(var(--ov), .06)`). Nye farger: legg dem som variabler. Overskriftene bruker `--serif` (Fraunces i `fonter/`, åpen lisens).
- Landskapet (`js/scene.js`, `SCENE.sett({andel, vaer})`) ligger i `.lpl-scene` på `<body>`, utenfor `#app`, så det ikke tegnes på nytt. På «I dag» (klassen `scene-stor` på `<html>`) går en
  fjellvandrer oppover stien etter hvor mye av dagen som er gjort, og det snør eller regner når værmeldingen sier det. På de andre sidene er det bare et svakt bakteppe, så teksten er lett å lese.
  Årstiden følger måneden.
- Design (eieren ba om «forskjellige design på dashbordet» 27. desember 2026): `fjell` (standard), `kyst`, `hage`, `nordlys`, `papir` og `rolig`, valgt i kortet «Design» øverst i Innstillinger (`designKort()` i
  dashbord.js, også fra «🎨 Velg design» nederst på dashbordet). Per enhet i localStorage `lpl_design`, satt som `data-design` på `<html>` av `lilla.js` på alle tre sidene (`LYS.design()`, hendelsen `lpl-design`).
  Fargene ligger i `css/design.css` (lastes etter lilla.css), bildene i `scene.js` (`BILDE`, og `EGNE` for farger på himmel og fjell): seilbåt til et fyr, og et tre som vokser (gran med lys om vinteren, blomster
  om våren, ellers epler). Papir og Rolig har ikke bilde, men en strek (`.db-frem`). Nytt design: legg det i `DESIGN`/`DTOPP` i lilla.js, `DESIGN`/`DESIGNBILDE` i dashbord.js og design.css, og prøv alle
  fire lysene. «Lyset» (morgen, dag, kveld, natt) velges for seg og gjelder i alle designene. Bruk aldri faste farger i nye kort, bare variablene.
- Fliser (`js/fliser.js`, `css/fliser.css`; eieren 27. desember 2026: «Eg må kunne flytte på flisene på dashbordet, fjerne og legge til»): «Endre flisene» (knapp øverst, nederst og i Innstillinger) gir
  dra og slipp (musen hele flisen, finger og penn linjen øverst), piler, ✕ og «Legg til». Lagres på kontoen i `innst.fliser` = { av: {id: true fjernet / false lagt til}, plass: {antall spalter: rekkefølge} }: det som er
  fjernet, gjelder alle enhetene, plasseringen gjelder per antall spalter (`antallSpalter()`: 1 til 5). `FLISER` er alle flisene, `STANDARD` oppsettet, `BREDE` de som går over hele bredden, og `EKSTRA` de fem som er av
  fra start (klokke, avtaler, måneden, notat i `state.notat`, snarveier). Ny flis: legg den i `FLISER` og i alle `STANDARD`, og innholdet i `kort` i `visDashbord()` eller i `EKSTRA`. `render()` gjør ingenting mens en flis dras.
- Dashbordet ER «I dag» (`dashbord.js` setter `FANER.idag = visDashbord`; `visIdag` i app.js er gammel og ubrukt; `#dashbord` sendes til `#idag`).
  Det gjenbruker paminnelseKort, vaerKort/stedKort, kveldKort, malKort, middagskort, statusKnapper, dagensIde, vaerMelding og (uten rutiner) rutineKort
  inne i glasskort (`.db .db-kort > .kort` gjøres gjennomsiktig). Oppskriften på Apple Watch-snarveien ligger under Innstillinger (`#apple-watch`).
  Lastes etter rutiner.js, med egen `css/dashbord.css`: én skjerm
  (`.db` overstyrer CSS-variablene, så gjenbrukte biter som `energiValg`/`humorValg` får riktige farger). Kortene har klassen
  `dbk-<navn>` (ikke `db-`, det kolliderer med indre klasser). Nye data: `state.sovn[dato]={legg,opp}`, `state.vann[dato]=ml`,
  `state.rekker=[{id,navn,ikon,start,best}]` («dager uten …», medaljer 1/3/7/14/30/…), `innst.vannMaal`, `innst.ukensVane`;
  vaskes ved å pakke inn `migrer`, holdes 400 dager. Tipsene er enkle regler i nettleseren (ingen KI/API-nøkkel).
  Toppen (`dbHelt`) er hilsenen og verktøylinjen rett på landskapet. Så kommer «Dagens vaner» (`dbVaner`): vaner og dagens rutiner som fargede kort. Et trykk krysser av vanen, eller neste
  steg i rutinen. Ukestripen (`dbUke7`) og «Året i prikker» (`dbAar`) går over hele bredden, og resten står i tre spalter (`.db-kol`) fra 1000 px. Hele bredden brukes på PC (eieren ba om det 27. desember 2026): fire spalter fra 1700 px og fem fra 2300 (`STANDARD` og `antallSpalter()` i `fliser.js`), og de andre fanene får flere spalter fra 1500 px (`stil.css`). Fra 1500 px fortsetter landskapet speilvendt på sidene (`.sc-side`), så fjelltoppen alltid vises. Under 1000 px er det én liste uten spalter, også den fra `fliser.js`.
  Poeng, nivå og dager på rad regnes ut av det som er krysset av (`poengPerDag()`: 10 for vane, oppgave, vannmål og skrittmål, 5 for et steg i en rutine og for humøret) og lagres ikke.
  `innst.aarsord` = { aar, ord } er årets ord, som også vises i menyen (localStorage `lpl_ord`, slettes ved utlogging). `innst.ukensVane` brukes ikke lenger.
  Apple Watch: en iPhone-snarvei åpner `/livsplanleggeren/?helse&sovn=…&skritt=…&trening=…&kcal=…&puls=…&legg=HH:MM&opp=HH:MM`
  (søvn i timer/min/sek). Tallene venter i localStorage `lpl_helse_vent` i 15 min og flettes inn i hver `migrer`, så et svar
  fra databasen ikke sletter dem før de er lagret. `state.helse[dato]={skritt,trening,kcal,puls}`, søvn som `sovn[dato].timer`.
  Fast skjerm (localStorage `lpl_fast`, per enhet): åpner på #dashbord, skjuler tilbakelenken og låsen (CSS `:has(.fane-idag .db)`), Wake Lock,
  `SKY.oppdater()` hvert 5. min, vær hvert 30. min, dempes 23–06 og laster siden på nytt kl. 4.
- Konto er påkrevd: `js/konto.js` lastes på alle tre sidene og legger en innloggingsport (`.lpl-port`, eget CSS) over hele siden
  til man er logget inn. Fanene «Logg inn» (`lager.php?app=livsplan&gjor=inn`) og «Ny bruker» (`gjor=ny`, samme krav og bremser
  som `nybruker.php`), begge JSON. Porten styres av hendelsen `sky-status` fra `lagring.js` (`SKY.info()`): «ok» skjuler den,
  «ute» viser den. `lpl_inn` i `localStorage` husker at man var innlogget, så siden ikke blinker eller stenger ved nettfeil.
  «Husk meg» er alltid på, og `bruker()` i `app/lib.php` fornyer husk-nøkkelen (90 dager) hver gang den brukes. Lenker med
  `data-konto="inn"`/`"ut"` åpner innlogging/utlogging. Utlogging lagrer først, kaller `gjor=ut` og sletter alle lokale data
  (`LOKALE`) fra enheten. Etter inn/ut sender konto.js hendelsen `lpl-konto` (og `lpl_konto` i `localStorage` for andre faner),
  og alle `lagring.js` henter på nytt.
- Nettbrett: hver fane pakkes i `<div class="fane fane-X">` (også i Pengeplan). I dag bygges med `toKolonner()` (`.grid2`/`.kol`
  med `order`, én kolonne på mobil og to fra 700px). Andre faner bruker CSS-kolonner fra 700px. `meny.js` gir større bunnmeny
  fra 700px og sidemeny til venstre fra 1000px (iPad liggende). Test med 820x1180, 1180x820 og 390x844 uten vannrett rulling.
- Påminnelser (`lagPaminnelser()`): matplan for denne/neste uke (fra `innst.matplanDag`), handledag, bankfiler for forrige måned
  og overskredet budsjett (via `PENGER`), frister, bursdager (`innst.bursdagVarsel` dager før), avtaler i morgen, barnet kommer,
  fint vær for uteoppgaver, ukesgjennomgang (`innst.gjennomgangDag`) og sesongting (`SESONG`). De forsvinner av seg selv når
  det er gjort, eller lagres i `state.paminnelser` (id -> «ferdig» eller dato de er utsatt til).
- Energi per dag (`dager[dato].energi`: lav = halv tid og høyst to oppgaver, mye = 1,4 ganger) og avtalenes varighet trekkes fra
  tiden i `kapasitet()`. `state.logg` (oppgaver som er gjort) brukes til statistikken.
- Planlegger resten av uken og de to neste hele ukene (`antallDager()`, til og med søndag; på mandager 14 dager): oppgaver (inne/ute, 0–1/1–2/2–4 t = 30/90/180 min, frist, gjentakelse, viktig) fordeles
  etter tid per dag (hverdag/helg/dag med barnet), værmeldingen og når man har barnet eller er borte. Uteoppgaver bare på
  dager med opphold, minst 2 grader og lite vind (`erFint()`); dager med barnet bare små oppgaver, høyst to. Se `lagPlan()`.
- Størrelse på oppgaver (`STORRELSE`): under 15 min, 15–30 min, 30–60 min, 1–2 t og 2–4 t (nøklene mini/halv/liten/middels/stor),
  som planen regner som 15/30/45/90/180 min. `kortOppgave()` (inntil en time) kan legges på dager med barnet.
- «Legg til mange på en gang» (`masseKort()` i Oppgaver): én oppgave per linje, felles inne/ute, og tid for hver (`masse.str`,
  med «Alle» som standard). Det som alt står på listen hoppes over. Listen tegnes på nytt bare ved «input» (`masseOppdater()`). En lenke kan fylle ut listen: `/livsplanleggeren/?nye=<linjer>&sted=inne&str=stor` (fjernes fra
  adressen med en gang; brukeren trykker selv «Legg til», så dataene er hentet fra databasen først).
- Forslag (`js/forslag.js`, lastes etter mer.js): `FORSLAGBANK` er en stor gruppert liste ([tekst, sted, størrelse, gjentas]).
  Oppgaver-fanen viser `forslagFor(sted, 5)` som brikker med ✕ («aldri foreslå» -> `state.skjultForslag`, små bokstaver, gjelder
  også sesongforslagene). «Se flere forslag» åpner en `<dialog>` (`fdApne()`) med søk, inne/ute, avkrysning og tid per valgt
  oppgave, og en liste over skjulte forslag som kan hentes tilbake. Ikke foreslå elektrisk arbeid som krever elektriker.
- «Har besøk» (`dager[dato].besok`, eieren ba om det 27. desember 2026): en merking på linje med «borte», men man er hjemme. `fri(st)` (borte eller besøk) betyr ingen oppgaver
  på dagen, heller ikke de som er valgt selv eller hører til akkurat den dagen (`o.dag`). Hindrer besøket en frist, legges oppgaven på første ledige dag etterpå. Rutiner, vaner,
  avtaler og middag er som før, og besøk blir ikke en reise. Tegnet er ☕, fargene `--besok` og `--besok-lys`, og Matplan viser det i dagkortet.
- Navnet på barnet og stedet står bare i dataene (nettleseren og databasen), aldri i koden. Stedet lagres avrundet til to desimaler.
- Været: Open-Meteo (ingen nøkkel), hurtiglagret en time i `livsplan_vaer` (`vaer.dager`, `vaer.timer` for 30 timer, `vaer.naa`).
  Værkortet (`vaerKort()`) på I dag viser nå, time for time, 7 dager og fine dager for uteoppgaver. Uten sted vises `stedKort()`
  med stedsvalg (`stedVelger()`: «Bruk der jeg er» eller søk med Open-Meteo sin geokoding).
- Lagring: `livsplan_v1` i `localStorage`, og i databasen via `webhotell/onskeliste/lager.php?app=livsplan` (generell tabell
  `sk_lager`, én rad per bruker og app, samme opplegg som matplan.php). `js/lagring.js` er en kopi av Matplans med annen adresse.
  Lokalt: `skuff_url` i `_config.php`.
- `js/kalender.js` (`LIVSPLAN.status(dato)`) svarer på barn/borte for en dato: markering i kalenderen går foran den faste ordningen
  (annenhver uke fra en startdato, eventuelt bare noen ukedager, eller faste ukedager).
- Middag: viser middagen fra Matplan (`matplan_v1`) for dagen, ellers et forslag bygget på tilbudsvarer hos butikkene valgt i
  Matplan (enkle retter på dager med barnet). Laster `/matplan/js/data.js` først når det trengs; ikke bruk de globale navnene
  derfra (`OPPSKRIFTER`, `INGREDIENSER`, `SLOTS` osv.) i Livsplanleggeren. «Legg i Matplan» skriver i `matplan_v1` og setter
  `matplan_sky.ulagret`.

- Autopilot (`autopilot-bank.js`, `autopilot.js`, `autopilot-side.js`, fanen `#autopilot`; eieren ba om mer automatikk 22. desember 2026):
  regler «Når … så …» i `state.regler` = { id, navn, ikon, paa, fra, naar, vilkar, gjor }. Utløserne står i `AP_UTLOSERE` (reise, barnet,
  ukedag, dato, måned, vær, mat som går ut, manglende matplan, lenge siden, avtale). Handlingene er oppgave, liste, husk og rutine.
  80 ferdige regler ligger i `APBANK` og får id `m-<mal>`. En publisert mal skal ikke bytte id.
  - `apKjor()` gir hver hendelse en fast nøkkel i `state.autoLogg` (`<regel>|<hendelse>`), så ingenting lages to ganger, og det som er
    slettet, ikke kommer tilbake. Flyttes en reise, følger urørte oppgaver med; avlyses den, fjernes de. Det brukeren har endret, røres aldri.
  - Kjøres fra `render()` via `apPlanlegg()`, bare når `SKY` er «ok» eller «lagrer», ikke mens man skriver, og bare når `apSignatur()` er
    ny. Loggen holdes i 100 dager (210 for sesongregler), høyst 400 rader. Høyst 120 regler.
  - Oppgavene er vanlige oppgaver med `auto` og eventuelt `dag` (står på akkurat den dagen, også når man er borte). `lagPlan()` lar dem
    vike for egne oppgaver til dagen før fristen. Endres fristen, slettes `dag`. Sjekklister ligger i `state.sjekklister`, rutiner for én
    dag i `state.autoRutiner[dato]`.
- Reise (`reise.js`, fanen `#reise`): sammenhengende «borte»-dager blir reiser (`synkReiser()`, `reiserNaa()`), detaljene ligger i
  `state.reiser`. Kalenderen bestemmer alltid datoene. Pakklisten regnes ut av netter, type, vær og barn (`pakkGrupper()`).
  `state.reiseInnst` husker «alltid med» og det som aldri skal foreslås. Været på reisemålet ligger i sessionStorage
  `livsplan_vaer_reise`. Kortet på «I dag» vises fra tre dager før.
- Overlevering (`overlevering.js`, fanen `#overlevering`): `ovHendelser()` finner når barnet kommer og drar («drar» er den siste dagen
  barnet er merket). `state.overlev` = { faste, aldri, ok, notater }.
- «✨ Planlegg uken for meg» (`ukeplan.js`): dialog med hele uken på én skjerm. «Uke N er planlagt» setter samme `state.gjennomgang` som
  ukesgjennomgangen; ikke lag et eget system ved siden av.
- Rekkefølgen i `index.html`: `reise.js` før `autopilot.js`, og begge før `overlevering.js`, `autopilot-side.js` og `ukeplan.js`.
  `css/autopilot.css` før `lilla.css`. Prefikser på navnene: `ap` autopilot, `re`/`pakk`/`koffert` reise, `ov` overlevering, `up` ukeplan.
- Kalenderabonnement og morgenbrev (`js/varsling.js` + `webhotell/onskeliste/kalender.php`): nettleseren lager en ferdig «feed»
  (hendelser, og innhold per dag i 21 dager) og sender den når noe er endret (8 s etter siste endring, ellers høyst hver sjette time).
  Tjenesten gjør den til en .ics telefonen abonnerer på, og til en e-post om morgenen. Alt er av fra starten, og feeden slettes når begge
  er av. `VARSLING.kort()` gir kortene i Innstillinger, `VARSLING.endret()` kalles i `lagre()`. Lastes også på Matplan, der den bare
  sender middagene og det som skal tines (`gjor=middager`).
  - Hendelser: `{t, id, d, til (siste dag), kl, min, s, b, sted, l}` med t = middag, avtale, bursdag, reise, barn, oppgave eller frist.
    Id-en må være stabil, for den blir UID i kalenderen. Lenker er bare stier på skuff.no. Dager: `v` (vær), `frys`, `ut`, `husk`, `mf`
    (middagsforslag). Nye felt må inn i `kv_les_hendelse()`/`kv_les_dag()`, ellers fjernes de.
  - Tabeller `kv_brukere` og `kv_feed`, skjemanummer `kv_skjema` i `ol_meta`. Nøklene i adressene er 160 biter, regnet ut av
    databasepassordet og et salt. Bare saltet og SHA-256 lagres. Byttes databasepassordet, må kalenderen legges til på nytt.
  - Brevet sendes bare til kontoens e-postadresse, og først når den er bekreftet fra innboksen. Endres adressen, må den bekreftes på
    nytt. Adressene skal aldri i svar, logger eller på GitHub. Avmelding står i hvert brev (`List-Unsubscribe`, også ett trykk).
  - `.github/workflows/morgenbrev.yml` kaller `kalender.php?gjor=send` hver time om morgenen (nøkkel: `DB_PASSWORD`). Tjenesten avgjør i
    norsk tid hvem som skal ha brev. `brev_sist` settes i én spørring før sending, så ingen får to brev samme dag. Planen regnes som
    gammel etter 3 dager, og brevet tar pause etter 14.
  - Den hemmelige kalenderadressen lagres aldri på enheten. Lokal test: `test_naa` (tidspunkt), `vaer_url`, `epost_logg`,
    `varsel_opphav` og `skuff_url` i `_config.php`. Siden bruker port 8099 lokalt.

## Pengeplanleggeren (skuff.no/pengeplan/)
- Man legger inn forrige måneds transaksjoner, og siden viser hva pengene gikk til, faste trekk, utvikling, budsjett og sparetips.
- `js/les.js` leser CSV/tekst (skilletegn og tegnsett gjettes), Excel `.xlsx` (egen zip/XML-leser med `DecompressionStream`,
  ingen bibliotek) og tekst limt inn fra PDF/app (dato først, beløp sist per linje). Bankenes formater er ikke dokumentert, så
  kolonnene finnes fra overskrifter eller innhold, og brukeren kan velge dem selv. Står de fleste beløpene som pluss
  (kortutskrifter), snus fortegnet. Ingen filer sendes noe sted.
- Skjermbilder og PDF (`js/bilde.js`): PDF-tekst hentes med pdf.js, bilder (og skannede PDF-er) leses med Tesseract (norsk).
  Begge lastes fra jsDelivr med fast versjon først når de trengs; bildet forlater aldri telefonen. Før lesing skaleres bildet
  til ca. 1750 punkter bredt og gjøres svart/hvitt med lokal terskel (integralbilde; mørke kort, fargede felt og overganger i
  appene). Tesseract kjører i modus 11 (spredt tekst), og linjene bygges av ordene etter høyde (`linjerFraOrd`, store mellomrom
  blir tre mellomrom, så ikoner til venstre kan fjernes). `LES.skjerm()` velger det beste av `fraLinjer()` (dato først) og
  `fraSkjerm()`: «før» (datoen som overskrift) eller «etter» (navn, beløp og så «30.11.2026 - Kjøp» under; typeordet på
  datolinjen gir fortegnet). Beløp må ha øre, «kr» eller fortegn. «311.2026» tolkes med måneden man legger inn.
  Ekte skjermbilder fra brukeren testes bare lokalt og legges aldri i repoet.
  Linjen rett under et kjøp («Matvarer», «Overføring», «Vennebetaling») blir `bk`; `BANKKATEGORI` har de norske navnene, og
  `BK_INTERN` («Overføring») gjør transaksjonen til «Mellom egne kontoer», også for pluss.
- Egne kategorier (`state.egneKat`, id `e_…`): slag `utgift` (forbruk), `utlegg` (telles ikke; «🧾 Utlegg» i Oversikt viser
  lagt ut, fått igjen og til gode over alle måneder) eller `inntekt`. `byggKategorier()` i kategorier.js fyller `KATEGORIER`/`KAT`
  på nytt (utgiftene alfabetisk med «Annet» sist) og kalles fra `migrer()`. «➕ Ny kategori» (`NY_KAT`) finnes i alle
  kategorilistene og åpner `katSkjema()`; kortet «Kategorier» under Legg inn (også lenket fra Transaksjoner) endrer og fjerner alle kategorier.
  Egne fjernes helt (rydder `t.kat`, regler og budsjett). Innebygde lagres i `state.katEndring[id]` (`navn`, `ikon`, `skjult`);
  skjulte faller tilbake til «Annet» og kan hentes tilbake. `FASTE_KAT` (annet, inntekt, sparing, intern, utelat) kan bare få nytt navn.
- Endres kategorien på én rad i Transaksjoner, gjelder det bare den raden, med mindre «Ny kategori gjelder alle fra samme sted»
  er krysset av (`alleFraSted`, lagret per enhet i localStorage `penger_alle_sted`, standard av).
- «🚫 Utelat (telles ikke)» (`utelat`, slag `intern`) tar en transaksjon ut av alle tall uten å slette den. Den finnes i
  kategorilistene, som knapp i spørsmålene og i «Velg flere». Spørsmålene viser også egne kategorier som knapper
  (pluss: inntekt og utlegg, minus: forbruk og utlegg).
- Kommentar på en transaksjon: 💬 i Transaksjoner lagrer `t.notat` (maks 500 tegn, ryddes i `migrer()`), vises under raden og
  tas med i søket. Feltet lagres også ved `change` (uten ny tegning), så «Lagre» fortsatt kan trykkes. Ikke på faste utgifter.
- Spørsmål om flere transaksjoner fra samme sted har «Svar hver for seg» og «Se de N». Stedet (fortegn + `stedNokkel`, f.eks.
  `+KARI NORDMANN`) lagres i `state.hverForSeg`; da blir hver transaksjon et eget spørsmål (svaret settes på `t.kat`, ingen regel),
  også nye senere. «Slå sammen» fjerner stedet fra listen igjen.
- Transaksjoner → «Velg flere»: trykk på rader (eller «Velg alle» etter søk/filter), og slett eller merk som mellom egne
  kontoer. Slettede id-er huskes i `state.slettet` (maks 5000), så `utkastPlan()` ikke legger dem inn igjen.
  Utkast fra bilder (`u.bilde`) viser alle radene med tekst og beløp som kan rettes eller fjernes, og «Se teksten som ble lest».
  `utkastPlan()` avgjør hva som er nytt: fra bilder telles samme kort + dato + beløp bare så mange ganger det står i ett bilde
  (overlappende skjermbilder og ulik lesing gir ikke dobbelt). `render()` har sperre mot å tegne inni seg selv (blur under tegning).
- `js/kategorier.js`: kategorier og regler (første regel som passer gjelder; de presise først). `stedFra()` lager et kort stedsnavn
  som også er nøkkelen for brukerens egne regler (`state.regler`). Kategorien regnes ut hver gang, så forbedrede regler virker bakover.
- Betaling av kortregningen fra kontoen og innbetalinger på kortene er «Mellom egne kontoer» og telles ikke (ellers dobbelttelling).
  Kilder har type konto/kort; positive beløp uten regel er inntekt på konto og innbetaling på kort.
- For hånd (`manuellKort()`, i Oversikt og Legg inn): én gang blir en vanlig transaksjon med kilde `HAND` («hand», `kat` satt);
  hver måned lagres i `state.inntekter` / `state.fasteUt` og gjelder alle måneder. `leggTilInntekt()` og `fasteUtFor()` i `analyse()`
  teller de faste bare når de ikke finnes i bankfilene (et ord fra navnet, eller ±20 % av beløpet, for utgifter i samme kategori),
  så ingenting telles to ganger. Faste utgifter blir «virtuelle» transaksjoner (`fast: id`) i `a.trans`. Gamle `ekstraInn` flyttes til
  transaksjoner i `migrer()`. `bankMnder()` (uten `HAND`) brukes for påminnelsen om bankfiler. `inntektKort()` spør tydelig når det
  ikke finnes sikker inntekt.
- Spørsmål: `usikker(t)` sier om siden er usikker (ukjent sted uten regel eller bankkategori, Vipps/overføring på minst 200 kr,
  eller pluss på en konto uten regel). `sporsmal()` samler dem per sted og fortegn, og `svar()` lagrer en regel (`STED`, eller
  `+STED` for penger inn, så det ikke gjelder betalinger til samme sted), `t.kat` for «Ukjent», eller `t.ok` for «Vet ikke».
- Lært: transaksjoner man har sett (svart på eller endret) får `t.svart`. `laert(t)` = kategorien kommer fra en egen regel uten at
  man har sett akkurat den, altså noe som er kjent igjen fra før. De merkes «🧠 husket» og vises i «Kjent igjen fra før»
  (`laertKort()`), der man kan si «Stemmer» eller rette (`laertSvar()`).
  Antallet står i `sammendrag.usikre`, og Livsplanleggeren minner om det (`PENGER.usikre()`). `regelFor()` i kategorier.js gir
  regelens kategori eller null.
- «Lag budsjett for meg» (`lagBudsjettPlan()`): inntekt og sparebeløp (standard 10 %) inn, budsjett per kategori ut. Faste
  utgifter (ikke `fleks`) beholdes og rundes opp, strøm etter den dyreste av de siste månedene. Mangler det penger til
  sparingen, kuttes de fleksible kategoriene etter hvor mye de kan kuttes (`MIN_ANDEL`). Uten data brukes `MAL_ANDEL` av inntekten.
  `state.plan` = { inntekt, sparing, laget }. Oversikten viser status for budsjettet og sparingen.
- Budsjett-fanen har tre visninger (`budsjettModus`): status for måneden (standard når det finnes et budsjett: «X kr igjen»,
  én rad per kategori med budsjett, og «Uten budsjett»), «Endre beløpene» (felt per kategori, «pleier å bruke» = `snittKat()`,
  ubrukte under «Andre kategorier») og «Lag nytt forslag» (`planKort()`, vises med en gang når det ikke finnes noe budsjett).
- Beløpene i forslaget kan endres: egne tall ligger i `planEgne` (ikke lagret), `planMedEgne()` bruker dem og regner summene på
  nytt i `#plan-sum` uten ny tegning. «Bruk dette budsjettet» tar dem med og tømmer `planEgne`.
- Samme transaksjon får samme id (kilde, dato, beløp, tekst og løpenummer for like kjøp samme dag), så filer kan legges inn flere ganger.
- Lagring: `penger_v1` i `localStorage`, og `lager.php?app=penger` når man er logget inn. Transaksjonene er personlige data: aldri
  ekte eksempeldata i repoet.
- Kobling til de andre sidene: `js/penger.js` (`PENGER`) lar andre sider lese oppsummeringen (`state.sammendrag`: sum per måned
  og kategori for tolv måneder, regnes ut i `lagre()`) og budsjettet, aldri enkelttransaksjonene. `hent()` henter fra databasen
  hvis tallene ikke er på enheten. `state.del = false` slår av delingen. Matplan viser matbudsjett per uke (budsjett for
  dagligvarer, ellers snittet) og lagrer prisen per uke (`weeks[key].pris`), som Pengeplanleggeren sammenligner med forbruket.
  Livsplanleggeren bruker `PENGER` til påminnelser og sparemål. `/pengeplan/#inn` åpner «Legg inn». Nye sider: last `/pengeplan/js/penger.js` og bruk `PENGER`.


## Spill (skuff.no/spill/)
- Spillportal for familien, alt på én mobil (Flagg, Mattestykker, Sjakk og Minesveiper også på hver sin enhet). `spill/index.html` er portalen med kort til hvert spill.
- Spillene for de minste står først i portalen og under «Små spill» på Barnas side, se «Spill for de minste».
- Spillene: `sjakk/`, `minesveiper/`, `fjellposten/`, `imposter/`, `hva-er-jeg/`, `pantomime/`, `sannhet-eller-utfordring/`, `stopp-dans/`, `mest-sannsynlig/`,
  `reaksjon/`, `skattejakt/`, `kjenner-du-meg/` (210 samtalekort for familien), `puslespill/`, `flagg/` og `matte/`.
  Legges et spill til, må det også inn i portalen.
- Felles filer: `spill/felles.css` (farger, knapper, kort; hvert spill setter `--bg` og `--aksent`), `spill/felles.js`
  (`$`, `esc`, `les`/`skriv` for localStorage, `bland`, `trekk`, `vis()` for skjermer, lyd med `PIP`, `konfetti()`,
  `vaaken()` som holder skjermen på, dialoger og `spillerliste()`) og `spill/ord.js` (1000 ord i 34 kategorier,
  `ORD_RAW` som «Ord|hint|emoji|nivå», `ORD` og `ORD_KAT`). Et ord står bare i én kategori.
- Imposter har egen CSS, men bruker `ord.js`. `/imposter/` sender videre til `/spill/imposter/`.
- Alt lagres bare i nettleseren (nøkler som `imp-set`, `hva-set`, `panto-lag`, `skatt-set`), unntatt rommene under.
- Stopp-dans lager musikken selv med Web Audio (ingen lydfiler). Hva er jeg? bruker `deviceorientation`
  (iOS spør om lov ved start), med trykk som reserve.
- Innholdet skal passe for barn: ingen flaue eller skumle spørsmål og oppdrag, og ingen kjente figurer med opphavsrett.

### Rom: spille mot hverandre på hver sin enhet
- Eieren ba om det 23. desember 2026, først for Flagg: «litt sånn som kahoot», alene og flere, der man blir med i samme rom med en kode, og «når alle har svart, så
  ser man hva som er riktig, og hvem som har valgt hva». Samme dag kom Mattestykker «med samme opplegg».
- `spill/rom.js` (`ROM.start({...})`) lager fanene «Alene» og «Flere spillere» og alle skjermene til rommet (rom, oppgave med svar, sluttavle). Spillet gir bare
  oppgavene, bildet, svarene og tekstene. `spill/quiz.css` er stilen som Flagg, Mattestykker og rommene deler. Øk `?v=` på begge i alle spillene som bruker dem.
- `webhotell/onskeliste/spillrom.php` er tjenesten (tabellene `sr_rom`, `sr_spillere` og `sr_svar`, skjemanummer `sr_skjema` i `ol_meta`). Den ligger sammen med
  ønskelisten fordi databasen er der, og publiseres av samme arbeidsflyt. Enhetene spør omtrent én gang i sekundet, og tjenesten bestemmer fasen, tiden (databasens
  klokke) og poengene: 50 for riktig svar og opptil 50 til for fart, eller 100 uten tid. Hva de andre valgte, og hva som er riktig, sendes først når alle har svart.
- Et nytt spill med rom legges inn i `SR_SPILL` med nivåer og et snevert mønster for oppgaver og svar, så rommene ikke kan brukes til å sende annet. Nye figurer i
  `FIGURER` i `rom.js` må telles med i `SR_FIGURER`.
- Koden er fem tall. Høyst 20 spillere. Den som laget rommet, styrer; er vedkommende borte i 20 sekunder, tar en annen over. Det ventes ikke på en som har vært borte
  i 12 sekunder, og den som laster siden på nytt, kommer inn igjen. Delt lenke: `?rom=<kode>`. En kode til et annet spill sender videre dit.
- Ingen innlogging. Bare kallenavn, figur og svar lagres. Rommet slettes når alle har gått ut, ellers når det har stått ubrukt i tre timer og noen lager et nytt.
  Navn og figur huskes på enheten i `spill-meg`. Riktige svar i et rom teller også i flaggboka og gangetabellen.
- Timer når man spiller alene (eieren ba om den 23. desember 2026): `spill/timer.js` (`TIMER`) med Av, 10, 20, 30 eller 60 sekunder på hver oppgave, av fra start og husket
  per spill på enheten (`flagg-timer`, `matte-timer`). Går tiden ut, vises svaret, og oppgaven teller som bom. Rommene har sin egen klokke.
- Lokalt bruker siden `http://<vert>:8099/spillrom.php`, med `varsel_opphav` i `_config.php`.

### Spill for de minste (fra 4 år)
- Eieren spurte 30. desember 2026 om spill som passer for 4-åringer, og ba 1. januar 2027 om alle fire forslagene: Hjelp reven hjem (`reven/`), Vendespill, Isbutikken og Let i bildet (`let/`), «og legg ut etter hvert».
- De skal kunne spilles uten å kunne lese: tegninger, store knapper og en knapp som leser høyt på hver side. Ingenting er låst, feil er ufarlig, og lyspæra hjelper alltid videre.
- Felles: `spill/smaa.js` (`SMAA`: toppen, ikoner, lyder, `SMAA.si()`, lagring, mynter med høyst 30 om dagen per spill, og boksen når noe er klart) og `spill/smaa.css`. Øk `?v=` i alle spillene som bruker dem.
  `SMAA.si(tekst)` leser bare når stemmen er på, `SMAA.si(tekst, true)` når noen trykket. Lydene slås av med noteknappen (localStorage `smaa-lyd`).
- Kom barnet fra Barnas side (`?fra=barn`), fører tilbakeknappen dit, ellers til Spill.
- Nytt spill her: kort i `spill/index.html`, `SMAASPILL` i `barn/hjem.js`, `KILDER` og `MEDALJER` i `barn/skatter.js`, `NOKLER` i `barn/synk.js`, `KOPINOKLER` i `barn/voksne.js`, og bildet i `spill/lag/bilder.js` (kjør den, så kommer `spill/bilder/<spill>.svg`).
- Figurene er `FIGUR` fra Barnas side. Nye tegninger har samme mørke strek.

#### Hjelp reven hjem (skuff.no/spill/reven/)
- Barnet legger piler, og reven går den veien. Åtte verdener med ti baner (`js/verden.js`): gå med en gang, legge piler, bekk og bro, bær, hopp, to og tre skritt, hele programmet om igjen, og å styre slik reven ser det.
- `js/motor.js` er reglene (også i Node) og lyspæra (`hjelp()`). `js/tegn.js` tegner reven, huset og landskapene. `js/baner.js` er laget av `node spill/reven/lag/baner.js --vis` og skal ikke rettes for hånd. Id-ene er faste, for stjernene ligger på dem.
- Stjerne = reven er hjemme, krone = med færrest mulig kort. localStorage `skuff-reven-v1` (`s`: 1 eller 2 per bane). Mynter med kilden `reven`: 2 for en ny bane og 1 for kronen.
- `node spill/reven/test.js` prøver alle banene og hjelpen, og `… test.js side` spiller alle banene på selve siden.

#### Vendespill (skuff.no/spill/vendespill/)
- 6 til 36 kort, alene, to til fire på samme skjerm, eller mot roboten (tre grader av hukommelse; den husker bare kort som har vært snudd). «Se kortene først» viser alle en stund før start.
- `js/motiver.js` er bildene: dyr, leker, natur, ut på tur, skygger, ting som hører sammen, tall og prikker, store og små bokstaver, og barnets egne tegninger fra Tegnebrettet (minst tre; lastes i en skjult ramme).
  Tegningene er fra `STEMPLER`, `IKON`, `TING` og `FIGUR`. Øk `?v=` på de filene her også når de endres.
- Alene gir tre stjerner etter antall trekk (`legg()` regner ut hvor store kortene kan være). localStorage `skuff-vende-v1` (`s` stjerner, `r` minus færreste trekk, så høyest er best, `valg` som tekst). Mynter med kilden `vende`.
- `node spill/vendespill/test.js` prøver alt i ekte nettlesere.

#### Isbutikken (skuff.no/spill/isbutikken/)
- Fem kunder bestiller is, én om gangen. Seks nivåer: én kule, flere kuler, tall i stedet for bilder, bygg helt likt (rekkefølge, kjeks eller beger, pynt), husk bestillingen, og bare høre den. «Lag din egen» er fri lek.
- `js/tegn.js` (`IS`) tegner smakene, kjeksen, pynten og butikken. `js/app.js` lager bestillingene, og `galt()` sier vennlig hva som ikke stemmer. Kunden betaler én krone per kule, og barnet teller myntene. «Hør etter» viser teksten når enheten ikke har norsk stemme.
- Tre stjerner = alle fem fikk riktig is på første forsøk. localStorage `skuff-is-v1` (`s` stjerner, `solgt`). Mynter med kilden `isbutikk`. Prøv med `node spill/isbutikken/test.js`.

#### Let i bildet (skuff.no/spill/let/)
- Tolv av tegningene fra Puslespill, og tre ting å gjøre i hver: finne seks ting (de runde bildene er utsnitt), finne fem mus som har gjemt seg, og finne fem feil på to nesten like bilder. Alt trekkes på nytt hver gang.
- `js/bilder.js` er hva man kan lete etter og hvor musene kan sitte, målt i tegningene (1200 x 900). `feil/` og `js/feil.js` lages av `node spill/let/lag/feil.js [bilde] --ark <mappe>`, som endrer noe i selve tegningen og lagrer den lille biten som er blitt annerledes.
  Endres et bilde i Puslespill, må begge ses over: `node spill/let/test.js ark <mappe>` tegner inn alle stedene.
- Bildet flyttes med én finger og forstørres med to. På mobil begynner det nærmere, med piler der det er mer å se. Det man leter etter, går foran når to ting ligger oppå hverandre. Ingenting skal ligge oppå bildet og dekke noe man skal finne.
- Lyspæra viser først et område, så stedet. Tre stjerner = uten lyspære. localStorage `skuff-let-v1` (`s["<bilde>-<måte>"]` stjerner, `funnet`). Mynter med kilden `let`: 2 for en ny oppgave og 1 for tre stjerner. Prøv med `node spill/let/test.js`.

### Puslespill (skuff.no/spill/puslespill/)
- Eieren ba om det 22. desember 2026 («med flere nivåer», under Spill): tolv nivåer fra 4 til ca. 500 brikker (`NIVAA` i `js/app.js`), 30 egne
  bilder, egne foto og tegninger fra Tegnebrettet. Nivåsiden er `#<bilde-id>`.
- `js/motor.js` (`PUSLE`) er selvstendig: ett lerret med bordet og skuffen (nederst på stående skjerm, til høyre på liggende). Alt måles i
  bildets egne punkter, og en brikke ligger riktig når gruppen har x = y = r = 0. Formen på brikkene kommer av frøet (`fro`) og må ikke endres,
  ellers passer ikke puslespill som er i gang. Flere fingre kan dra hver sin brikke, to fingre på tomt bord zoomer, og det virker med tastatur.
- Bildene tegnes som SVG med kode i `lag/bilder-*.js` og lagres som WebP i `bilder/` med `node spill/puslespill/lag/lag.js [id]`, som også skriver
  `bilder/liste.js` (øk `?v=` på den i `index.html`). Siden laster aldri `lag/`. Id-ene er faste: endres de, mistes fremgangen.
- Lagring: localStorage `skuff-puslespill-v1` (`ferdig["<bilde>:<nivå>"]` = { n ganger, b minus beste tid i sekunder, u uten hjelp, s snudde brikker };
  synkes av `/barn/synk.js`, der høyeste tall vinner, derfor er tiden negativ), `skuff-puslespill-paagar` (puslespill i gang, høyst 12, bare på
  enheten) og IndexedDB `skuff-puslespill` (egne bilder, som aldri sendes noe sted). Tegnebrettets skript lastes i en skjult ramme (`js/egne.js`).
- Mynter (`SKATT`, kilde `puslespill`): første gang for hvert bilde og nivå, 2 til 20, høyst 30 om dagen.

### Flagg (skuff.no/spill/flagg/)
- Eieren ba om det 23. desember 2026: gjett hvilket land flagget kommer fra, «flere vanskelighetsnivåer, og legg inn hint». Seks nivåer (`NIVAAER` i `js/app.js`), der
  det siste lar en skrive navnet selv, og én runde per verdensdel. Ti flagg per runde. Hvert hint koster ett av fire poeng, og ett galt svar gir et nytt forsøk.
- 196 selvstendige land. `js/land.js` og `flagg/*.svg` lages av `node spill/flagg/lag/lag.js <mappe med npm-pakkene>` ut fra `skolen/fag/kart.js`; nivået på hvert flagg
  står i `NIVAA` der. Setningene om flaggene, andre godtatte navn (`OGSAA`) og flagg som ligner (`FAMILIER`) står i `js/fakta.js`. Bare sikre fakta.
- Flaggene til Indonesia og Monaco, og Romania og Tsjad, er for like til å skilles (`TVILLING`): de står aldri i samme spørsmål, og begge godtas når man skriver selv.
- Kartet i hintet leser `/skolen/fag/kart.js` (hentes i bakgrunnen). Endres formatet der, må `kart()` i `js/app.js` følge med.
- localStorage `skuff-flagg-v1` (`s` stjerner, `r` rekord, `ok`/`feil` per flagg; tall som bare øker, synkes). Mynter med kilden `flagg`: 3 per ny stjerne og 5 for hvert tiende
  nye flagg i flaggboka.
- «Flere spillere» bruker rommene over. Flaggmester (skrive selv) er bare med når man spiller alene.

### Mattestykker (skuff.no/spill/matte/)
- Eieren ba om det 23. desember 2026 («et spill for mattestykker også med samme opplegg»): seks nivåer fra pluss og minus til 10 til prosent, brøk, potenser og likninger, og
  én runde for pluss, minus, gange, deling, tiervenner og dobbelt/halvparten. Ti stykker per runde, hint (tips, tegning, fjern gale svar) og poeng som i Flagg. Alene
  skriver man svaret selv på det siste nivået; i rom har alle nivåene svar å velge i.
- `js/oppgaver.js` lager og leser stykkene. Et stykke er en tekst («7 · 8»), og `SLAG` sier for hvert slag hvordan det kjennes igjen, regnes ut, forklares, og hvilke feil som er
  vanlige (de blir gale svar). Skriv minus som «−», gange som «·» og deling som «:». Nye slag må også passe mønsteret for `matte` i `SR_SPILL`.
- Kjør `node spill/matte/test.js` etter endringer: tusenvis av stykker på hvert nivå regnes ut på nytt på en annen måte, og hint som røper svaret, blir funnet.
- «Gangetabellen min» fylles med stykkene man klarer på første forsøk. localStorage `skuff-matte-v1` (`s` stjerner, `r` rekord, `ok`/`feil` per gangestykke; tall som
  bare øker, synkes). Mynter med kilden `matte`: 3 per ny stjerne og 5 for hver tiende
  nye rute i gangetabellen.

### Sjakk (skuff.no/spill/sjakk/)
- Eieren ba om det 25. desember 2026: sjakk mot datamaskinen, og mot andre på en annen enhet ved å lage rom og skrive kode, «så alle kan spille uten Claude-konto».
  Først laget som en side i Claude (i det private repoet `dagekb/sjakk-mot-pc-og-flerspiller`). Utgaven her er den som gjelder på skuff.no.
- `motor.js` er sjakkreglene og datamaskinen (fem nivåer, `Motor`). Den kjører i en egen tråd (Worker) og virker også i Node. Alt annet ligger i `index.html`, med egne
  farger, egne SVG-brikker og norsk notasjon (K D T L S). Bruker ikke `felles.css`, `felles.js` eller `rom.js`. Øk `?v=` på `motor.js` begge stedene i `index.html` ved endringer.
- Rommene er `webhotell/onskeliste/sjakkrom.php` (tabell `sj_rom`, skjemanummer `sj_skjema` i `ol_meta`), ikke `spillrom.php`, som er for oppgaver med svar å velge i.
  Koden er fem tall. To spiller, og resten med koden ser på. Delt lenke: `?rom=<kode>`. Ingen innlogging: bare kallenavn og trekk lagres.
- Hver spiller har sin egen «halvdel» (navn, parti, alle trekk til nå, gi opp, remis, omkamp) og en nøkkel som ligger på enheten. `utled()` regner ut partiet av de to
  halvdelene. Regel som ikke må brytes: egne trekk er fasiten, og fra den andre tas høyst ett nytt, lovlig trekk når den andre er i trekket. Tjenesten nekter også å ta tilbake trekk
  og å flytte to ganger på rad.
- Trekk som ikke kom fram, sendes når nettet er tilbake, også etter at siden er lastet på nytt. Skriver man samme navn som en som er borte, får man plassen (ny mobil).
  Rom der ingen ble med, slettes etter et døgn, andre 30 dager etter at de sist var i bruk, når noen lager et nytt.
- localStorage `skuff-sjakk-v1` (valg og partiet mot datamaskinen) og `skuff-sjakk-rom` (rom man er med i), sessionStorage `skuff-sjakk-fane`. Ingen mynter.
- `node spill/sjakk/test.js` prøver alt i ekte nettlesere mot tjenesten på port 8099, med `varsel_opphav` = `http://localhost:8098` i `_config.php`.

### Minesveiper (skuff.no/spill/minesveiper/)
- Eieren ba om det 25. desember 2026: «det minesveiper-spillet som var på msn før i gamle dager», mot datamaskinen og mot andre «på samme måte som sjakk». To spillere leter etter
  minene på det samme brettet: funn gir poeng og ny tur, bom sender turen videre. Den som først har over halvparten av minene, vinner.
  Bomben åpner 5 x 5 ruter, én gang per spiller, bare når man ligger under; finner den en mine, fortsetter man. Bombereglene er etter hukommelsen, ikke fra en kilde.
- Brettene (`STR` i `motor.js` og `MI_STR` i `minerom.php`, må være like): 10 x 10, 16 x 16, 22 x 22, 16 x 8, 24 x 12 og 30 x 16, alle med ca. 15 % miner og et odde antall. Eieren ba 26. desember 2026
  om færre miner («veldig lite øyer»), større brett og avlange brett. `l` og `s` er de gamle brettene, bare for partier som var i gang (`ERSTATT`). Avlange brett snus på høykant
  når skjermen er det (`snudd`, `rutenr()` og `sted()` i `spill.js`), men rutene har de samme numrene, så to spillere kan se det hver sin vei.
- Første trykk i et parti er aldri en mine (samme dag): `tryggStart()` i `motor.js` og `mi_trygg_start()` i `minerom.php` flytter mina.
- Egne merker (samme dag): høyreklikk, skift og venstre knapp, eller skift og Enter merker en rute som trygg, og den kan ikke åpnes før merket er fjernet. På berøringsskjerm brukes knappen med haken.
  Merkene ligger bare i nettleseren (`pc.merker` og `net.merker`) og skal aldri sendes til tjenesten eller vises for den andre.
- `motor.js` er reglene (`Stilling`) og datamaskinen. Den kjører i en egen tråd og virker i Node. Datamaskinen får bare det som er synlig (`synlig()`), aldri kartet. `analyser()` teller
  nøyaktig hvor minene kan ligge, og «Mester» tar også hensyn til hva en bom røper. `spill.js` er siden, `stil.css` utseendet (sjøkart). Øk `?v=` i `index.html` og ved `new Worker` i `spill.js`.
- Et trekk er «34» (åpne rute 34) eller «b34» (bombe). Kartet er ett tegn per rute: x er mine, 0–8 tallet, og . er noe vi ikke vet.
- Rommene er `webhotell/onskeliste/minerom.php` (tabell `mi_rom`, skjemanummer `mi_skjema`). I motsetning til sjakken er det tjenesten som legger minene og avgjør trekkene. Den skal aldri
  sende noe om skjulte ruter før partiet er over, ellers kan man lese fasiten i nettleseren. Reglene står både i PHP og i `motor.js`: endres de ett sted, må de endres begge.
  Romkode, delt lenke, tilskuere, «samme navn får plassen tilbake» og sletting er som i Sjakk.
- På mobil er rutene små: fingeren skyver med en lupe, ruta åpnes når man slipper, og man angrer ved å skyve ut av brettet.
- localStorage `skuff-mine-v1` (valg og spillet mot datamaskinen) og `skuff-mine-rom`, sessionStorage `skuff-mine-fane`. Ingen mynter.
- `node spill/minesveiper/test.js` prøver alt. `motor` virker uten noe mer, `tjeneste` spiller hele partier mot PHP-koden og sjekker at begge er enige, og resten er ekte nettlesere.

### Fjellposten (skuff.no/spill/fjellposten/)
- Eieren spurte 25. desember 2026 om «Elma også». Det er noen andres spill, så dette er et eget spill i samme sjanger (balansekjøring på tid) med eget navn, egen figur (en grevling på
  moped), egne tegninger og egne baner. Ikke hent baner, figurer, navn eller lyder fra det gamle spillet.
- `motor.js` er fysikken: faste steg på 2 ms med bare + - * / og kvadratrot, så en tur er helt gitt av knappetrykkene. Ikke bruk `Math.sin`, `Math.random` eller klokka der, for da kan
  samme tur gi ulikt svar i to nettlesere. Rekorder, maskinens turer og lenker til venner er knappetrykkene som tekst (`pakk`/`pakkUt`), og tiden regnes ut på nytt når en lenke åpnes.
- 26. desember ba eieren om styring mer lik sjangeren, litt roligere fart, minst 100 baner i flere vanskelighetsgrader og et lite minikart. Len er korte vipp, og holdes knappen, kommer
  det nye vipp. Bakbremsen biter hardt. Brev kan ha en pil (`opp`, `ned`, `venstre`, `hoyre`) som snur tyngden, så taket eller veggen blir vei.
- 28. desember ba eieren om 50 baner til, «mye mer avanserte, og lengre»: gruppene `ekspedisjon` (lange turer ute), `gruver` (etasjer) og `legende` (rør der tyngden snur).
- Samme dag ba eieren om at mopeden må «bevege seg mer» når man lener seg, «slik som i Elma»: hvert vipp er rundt 80 grader i lufta, og holdt knapp snurrer videre (`VIPP` i `motor.js`, `VERSJON` 3).
- De 154 banene står i ni grupper (`ny`, `lett`, `middels`, `vanskelig`, `ekspert`, `mester` og de tre nye). `baner.js` er laget og skal ikke rettes for hånd: rett `lag/bane-liste.js` (banene) eller `lag/bane-hode.js`
  (byggerne og ordene banene skrives med, forklart der: `vei` ute, `gruve` for etasjer ned eller opp med vind, `ror` og `orm` for rør), og kjør `node spill/fjellposten/lag/bygg.js`. Id-ene er faste, for rekordene ligger på dem.
- `turer.js` er maskinens tur på hver bane og lages av `node spill/fjellposten/lag/bot.js [bane …]`, som også beviser at banen lar seg fullføre. `--kjapp` gjør ett søk per bane, `--bredde n` leter bredere og
  `--prov` lagrer ikke. Turer som fortsatt virker og er raskere, beholdes. En bane uten tur krasjer når den åpnes. Finner ikke boten veien, kan banen få `spor`. Etter en sopp trengs det omtrent 20 meter før neste brev.
  I `orm` må svingene krumme mot veggen man kjører på (V når gulvet er på høyre hånd, H når det er på venstre): snu tyngden med `x` først, ellers mister mopeden taket.
- Nye baner legges til uten å øke `VERSJON`, så rekordene består.
- Endres fysikken eller en bane som er publisert: øk `VERSJON` i `motor.js` (nullstiller rekorder og gamle lenker), kjør boten og testene. Medaljene regnes ut fra maskinens tid (gull 1,5 ganger, sølv 2,2).
- `lag/ark.js <gruppe …>` tegner alle banene i en gruppe på ett bilde i mappen man står i (skal ikke i git), og `lag/vansk.js` måler hvor mye en bane tilgir.
- `tegn.js` tegner alt på et lerret, også minikartet under pauseknappen. `spill.js` er siden. Øk `?v=` i `index.html` når filene endres. Ingen tjener: en utfordring er en lenke med hele turen etter `#`.
- localStorage `skuff-fjell-v1` (navn, valg, gruppe, rekorder og venners turer). Ingen mynter.
- `node spill/fjellposten/test.js` prøver alt. `motor` og `fysikk` virker uten noe mer, og `tur` (en prøve per gruppe, f.eks. `tur-lett`) kjører alle banene gjennom selve siden og krever samme tid på hundredelen.

## Barnas side (skuff.no/barn/)
- Barnets eget sted på iPaden (eieren ba om lærespill med belønning og mer struktur 22. desember 2026): Hjem, Min dag, Klokka, Netter og
  Skatter, og «For voksne» bak et gangestykke (åpent i 5 min). Lenker aldri til voksensider. Barnet omtales nøytralt som «barnet»;
  navnet finnes bare i dataene (`SKATT.profil().navn`, som fylles ut fra profilen på kontoen). Dyret øverst bytter profil, og sider som er slått av for profilen, vises ikke (`faar()` i `hjem.js`).
- Innloggingen (eieren ba 1. januar 2027 om en gøyere en, der man ser at det er Barnas side): `mur.js` og `mur.css` pynter låsen fra `/pinmur.js` bare her, med navnet, et landskap (natt i mørkt tema) og fire venner. Vennene lukker øynene når noen er i
  passordfeltet, og blir lei seg når noe er feil. Skjemaet kommer fortsatt fra `/konto.js`, og `mur.js` leser aldri det som skrives. Bobla leses bare når noen trykker på lytteknappen.
- Klassiske skript med felles globale navn, i denne rekkefølgen: `skatt.js`, `figur.js` (`FIGUR.svg(figur, {uttrykk, storrelse})`, brukes
  også av Stjernereisen: ikke endre navn eller format), `ikoner.js` (`IKON`), `ting.js` (`TING`), Livsplanleggerens `kalender.js`,
  `kjerne.js`, `hjem.js`, `dag.js`, `tid.js`, `netter.js`, `skatter.js`, `voksne.js`, `start.js`, `synk.js`. Fanene er adresser (`#hjem`,
  `#dag`, `#klokke`, `#netter`, `#skatter/<del>`, `#voksne/<del>`). Knapper bruker `data-a` (`HANDLING`) og felt `data-c` (`ENDRING`).
- Mynter: `skatt.js` (`SKATT`) er felles for alle lærespillene. `SKATT.gi(antall, kilde, nøkkel)` gir mynter én gang per nøkkel,
  `SKATT.bruk()`/`SKATT.angre()` for kjøp. `KILDER` i `skatter.js` kobler kildenavnene til medaljer og oversikt: et nytt lærespill må inn
  der, på Hjem (`hjem.js`) og i `NOKLER` i `synk.js`.
- Synk: `synk.js` lagrer alle lærespillene i `lager.php?app=barn` når en voksen er logget inn med ønskeliste-brukeren. To enheter flettes:
  høyeste tall vinner, lister legges sammen, for tekst og valg vinner det som er endret sist, og høyeste `nullstilt` vinner over alt.
  Lærespill må derfor lagre slik at tall bare øker, og sette `nullstilt: Date.now()` når noe tømmes. En side som tåler nye data uten å
  lastes på nytt, setter `window.SYNK_NYTT = f(nøkler)`. Lastes sist på hver side.
- Lagring her: `skuff-mindag-v1` (planer, fremgang, premier, bestillinger, rom, klistremerker), `skuff-skatt-v1` (mynter og kjøp),
  `skuff-barn-enhet` (lyd og tale per enhet) og `skuff-barn-livsplan` (sist kopierte dager). Alt en voksen endrer, må gå gjennom
  `merk(o)`, og det som slettes, blir `{slettet: true}`, ellers kommer det tilbake fra en annen enhet. Les med `levende()`.
- Mynter fra Min dag gis én gang per kort og dag, med grense per dag. Kjøp heter `figur:<del>`, `rom:<ting>`, `romvalg:<rom>` og
  `premie:<id>`. Fjernes en ting fra butikken, mister barnet den. Klistremerker kommer ved faste grenser, aldri ved tilfeldig trekning.
  Premier bestilles av barnet og godkjennes av en voksen; «Ikke nå» gir myntene tilbake.
- Netter: `STED` leser `LIVSPLAN.status()`, ellers en kopi eller dager voksne legger inn. Bare hvor barnet er, kopieres; aldri avtaler
  eller annet fra Livsplan. Tonen er nøytral: to like fine farger, navn de voksne velger, og ingenting som setter hjemmene opp mot
  hverandre. Det barnet velger i følelseshjulet, lagres ikke.
- All tekst fra bruker eller lagring escapes. Nye tekster til barnet: korte, enkle ord og alltid en «les høyt»-knapp. `/spill/?fra=barn` gjør at
  Spill fører tilbake hit.

## Barnas kokebok (skuff.no/oppskrifter/)
- Eieren ba om den 28. desember 2026: «oppskriftsside med oppskrifter for barn», med vanskelighetsgrad og innkjøpsliste, frokoster, middager og desserter, og «så fine illustrasjoner som mulig». 32 oppskrifter
  (10, 12 og 10) med eget bilde til hvert av de 202 stegene. Lenkes fra forsiden og fra Barnas side (`?fra=barn` gir «← Barnas side» så lenge fanen er åpen).
- `js/oppskrifter.js` er innholdet (formatet er forklart øverst), `js/varer.js` varene med avdeling, allergener og pakkestørrelse, `js/app.js` sidene. Adresser: `#<oppskrift>`, `#<oppskrift>/lag/<steg>`
  (kokkemodus, 0 er «Før du begynner») og `#liste`. `{3|dl}` i et steg er en mengde som følger antallet man lager til.
- Bildene i `bilder/` lages av `node oppskrifter/lag/lag.js [oppskrift …]` (`--varer` for de små bildene, `forside` for toppen, `--ark <fil>` gir ett oversiktsbilde uten å lagre) og skal ikke redigeres for hånd. Tegningene bruker maten og redskapene i
  `skolen/tegn/mat.js` og `kjokken.js`: `lag/scener.js` er bordene, `lag/retter.js` rettene som bare finnes her, og `lag/steg.js` stegene. Siden laster aldri `lag/`. Endres et bilde, må `?v=` i `bilde()` i `app.js` økes.
- Kjør `node oppskrifter/lag/test.js` etter endringer: varer, enheter, bilder som mangler, klokke på alt som har minutter, og «En voksen hjelper» (`v: 1`) på alt med varme eller skarp kniv. Uten `v` ligger det en bordkniv på fjøla.
- Samme regler for mat som i Mat og helse på Skolen: ikke noe om vekt, kalorier eller slanking, ingen merkevarer, og rådene om trygg mat følger Mattilsynet.
- Innkjøpslisten legger sammen samme vare fra flere retter og runder opp til hele. Alt ligger i localStorage `skuff-oppskrifter-v1` og lagres på brukeren av `konto.js` (`SPILL`). Tidtakerne ligger i sessionStorage og ringer bare mens siden er åpen.

## Skolen (skuff.no/skolen/)
- Eieren ba om det 23. desember 2026: «Alt dette skolemateriale må legges under ny side som skal hete "Skolen"». `index.html` er forsiden (`css/skolen.css`,
  `js/skolen.js`, tegningen for de yngste i `js/forside.js`): linjalen er trinnvelger, og hvert fag på trinnet er ett kort med øving, lærebok og PDF.
  Norsk er ett kort (lesing og skriving), og på videregående er hvert kurs for seg. `ov/` er øvingsdelen (Stjernereisen) og `bok/` er lærebøkene.
- **Åpen for alle**, se Pinkode-mur. `js/bruker.js` (`BRUKER`) og `css/bruker.css` gir beskjeden om at fremdriften bare lagres i nettleseren, og skjemaet «Lag bruker» (`KONTO.skjema()` med
  `ny` og `ord`). Beskjeden skal stå på forsiden, i øvingen, i bokhylla og i innholdet i leseren til man er logget inn. Det man alt har gjort, følger med til den nye brukeren.
  Den som lager bruker på en åpen side, kommer ikke på ventelisten, og eieren får ikke e-post før de prøver å åpne noe som er låst.
- Skolen skal ikke lenke til Barnas side (eieren, samme dag), unntatt når man kom derfra: Barnas side lenker til `/skolen/?fra=barn`, og da står «← Barnas side» øverst på forsiden av Skolen så lenge fanen er åpen (`skolen-fra-barn` i sessionStorage). Lenker til andre låste sider (Skriveboka) vises bare når `PINMUR.kan()` sier ja.
- `node skolen/aapen-test.js` prøver alt dette (se toppen av filen).
- Hele sidebredden brukes (eieren ba om det 28. desember 2026: «bruk hele sidens bredde»). `#app` og toppen har ingen største bredde, bare luft på sidene (`--sm`). Lister og kort får flere spalter,
  og bare selve teksten har en største linjelengde. I øktene står tegningen til venstre og svaret til høyre fra 1100 px. Kartet er fem planeter bortover fra 1000 px. Reglene ligger nederst i `css/stil.css`.
- Temalisten (`planet()` i `js/sider.js`): kapitlene er fargede felt med store fliser i `lek`. I `toff` og `ren` er hvert kapittel et kort med
  sin egen farge (`--kc` m.fl. i `css/stil.css`), nummer, beskrivelse og temaene som fliser, og kortene fyller bredden etter hvor mange temaer de har (eieren 28. desember 2026: «litt tett og monotont», «det ble veldig
  kollisjon og monotont» om linjene som var der før, og «for de eldre barna må det være en mindre barnslig design»). `toff` har derfor ikke planetnavn, romord eller emojier i fag og meny.
- **Ingenting er låst** (eieren samme dag: «Alt skal være åpent til å kunne tas når som helst»): alle trinn, temaer, grader og prøver kan tas i den rekkefølgen man vil. Ikke legg inn låser igjen.
- Vanskelighetsgradene (samme dag: «Er ser ikkje at noe endrer seg når eg velger»): temaene er de samme, men oppgavene blir vanskeligere. Knappene har en kort forklaring (`kort` i `GRADER`), flisene sier hvilken grad
  de gjelder («Ekspert: 0 av 10»), og `eksempel()` i `js/sider.js` viser en ekte oppgave fra graden man velger, både over kapitlene (`toff` og `ren`) og i boksen for hvert tema.
- Forsiden deler `js/app.js` med øvingsdelen: samme fremgang, navn og utseende. Er ingen elev registrert, følger utseendet trinnet man ser på.
  Sidene i `ov/` og `bok/` bruker filene i `skolen/` med `../` foran (`FAGROT`). Filversjonene (`?v=`) skal være like i alle tre: `lag-indeks.js` og `bok/lag-liste.js` retter
  dem ut fra `ov/index.html`.
- De gamle adressene `/stjernereisen/` og `/stjernereisen/bok/` sender videre med resten av adressen. Nøkkelen `skuff-stjernereisen-v1` og myntkilden `stjernereisen` beholdes.

### Øvingsdelen, Stjernereisen (skuff.no/skolen/ov/)
- Lærested fra førskole til VG3 i lesing, skriving, matte, engelsk og samfunnsfag (eieren ba om det 22. desember 2026: «man skal kunne lære alt inne her», og
  «vi skal utvide senere»). 14 trinn (`TRINN` i `js/kjerne.js`: 0 førskole, 1–10, 11–13 = VG1–VG3). Hvert fag på hvert trinn har fem
  vanskelighetsgrader (`GRADER` i `js/plan.js`: Start, Øve, Trygg, Sterk, Ekspert) med like mange oppgaver: hver ferdighet har ett oppdrag
  per grad, og et oppdrag er 10 riktige svar på første forsøk.
- Innholdet ligger i `fag/<fag>-<trinn>.js` (delt i `…b.js` når den er stor, og per kurs på VG: `matte-11-1p.js`) som kall på
  `ferdighet({...})`, laget etter `OPPSKRIFT.md` (les den først). Planen i `plan/<fag>-<trinn>.js` bestemmer kapitler, rekkefølge, hvilke kompetansemål hver
  ferdighet øver på, og hva som står på siden «Hva skal jeg lære?» (`laere`, `ikke` = kommer senere, `uten` = kan ikke øves her). Matte på VG
  og samfunnsfag på VG1 (Geografi og Samfunnskunnskap) har én plan per kurs (`kurs: "R1"`, listen `KURS` i `js/app.js`). Samfunnsfag på VG2 og VG3 er Historie. `plan/maal.js` er kompetansemålene fra Udir, ordrett, med kilde. Endres læreplanene, må de hentes på nytt.
- Id-ene på ferdighetene er faste: endres de, mister barnet stjernene. Etter hver endring i `fag/` eller `plan/`: kjør
  `node skolen/test.js <fil>` (200 oppgaver per ferdighet), `node skolen/plan-test.js <fag>-<trinn>` (dekker målene, nok ulike oppgaver
  per grad) og til slutt `node skolen/lag-indeks.js`. Den lager `plan/indeks.js`, som er det eneste siden laster ved start; oppgavene
  i `fag/` hentes når de trengs (`hentFor()`). Uten ny indeks vises ikke endringene. Prøv så `node skolen/last-test.js [<fag>-<trinn>]`,
  som laster hvert kapittel med bare de filene siden henter (de andre testene laster alle tegningene, og ser ikke om en mangler).
  Noe som ikke er ferdig kontrollert, holdes utenfor siden med `lag-indeks.js --uten "natur-10 …"`, og bøkene med `--uten-bok` og `bok/lag-liste.js --ingen`.
- Samfunnsfag (eieren ba om det 23. desember 2026): `js/kart.js` har `F.kart`, `F.flagg`, `F.tidslinje`, `F.kilde`, `F.flyt`, `F.pyramide` og `F.utvikling`, og oppgavetypen `kart`
  (trykk på et land, fylke eller sted). `fag/kart.js` (11 kart, 174 flagg, land og fylker) lages av `lag-kart.js` og hentes bare når samfunnsfag åpnes; den brukes også av flaggspillet.
  Kildene til kartene står i Innstillinger og skal bli stående (Kartverket krever det). Ingen nåværende politikere, politisk nøytralt, og saklig om vold, holocaust og fornorsking, som er med
  fordi læreplanen krever det. Tekster om overgrep og kropp sier alltid at det aldri er barnets skyld, og viser til Alarmtelefonen 116 111. Tall som endrer seg, skal ha år.
- Illustrasjoner og modeller (eieren 23. desember 2026: «fokuser på at illustrasjonene blir så gode som mulig»): `tegn/*.js` har bilder (`bilde(id, …)`, vises med `F.bilde`) og modeller man kan
  stille på (`sim(id, …)`, vises med `F.sim`), laget til naturfag, KRLE, fysikk, kjemi og biologi. Motoren er `js/bilde.js` og `js/sim.js`, og oppgavetypene `trykk`, `sim` og `balanser` bruker dem.
  `tegn/OVERSIKT.md` lages av `node skolen/tegn-test.js --oversikt`. Testen finner navn som overlapper, tekst utenfor, og filer som overskriver figurer fra andre filer.
  Planen sier per kapittel hvilke tegnefiler som lastes (`tegn: ["kropp"]`), og `plan-test.js` sier fra når en mangler eller lastes uten å bli brukt. `trykk`-oppgaver og `alt`-tekster skal aldri røpe svaret.
  Muhammed og andre profeter i islam avbildes aldri. Kroppen tegnes saklig og skjematisk.
  Navn i bildene som står rett på siden (ikke oppå tegningen), følger temaet: `js/navnute.js` lages av `node skolen/lag-navnute.js`. Kjør den når det er laget nye bilder.
- Mat og helse 1.–10. trinn (eieren ba om det 26. desember 2026: «Lag til komplett mat og helse», og «Publiser mat og helse når det er klart»). Tegningene ligger i `tegn/mat.js` (`F.mat`, `F.rett`,
  næring og grunnsmaker), `tegn/kjokken.js` (`F.redskap`, `F.oppskrift`, kjøkkenet, og modeller for heving, koking, porsjoner, sukker og temperatur) og `tegn/matvei.js` (`F.vare`, `F.prislapp`, `F.reklame`, kart, fester,
  sortering og `F.MATTALL`). Mat omtales positivt: aldri vekt, kalorier som mål, slanking, idealkropp eller «sunn/usunn» om folk. Ingen ekte merkevarer. Rådene om trygg mat følger Mattilsynet, og kostrådene
  Helsedirektoratet. Grunnoppskriftene er like på alle trinn og i bøkene: pannekaker 3 dl mel, 6 dl melk, 3 egg og ½ ts salt; havregrøt 3 dl gryn, 9 dl vann og ½ ts salt (til fire); scones 6 dl mel og 4 dl kefir.
  Ses over én gang i året: `F.MATTALL` (matsvinn, selvforsyning, klima), burhøns, laks, sult, Fairtrade, pant, reglene for reklame og energidrikk, nøkkelhullet, matsvinnloven og datoene for ramadan.
- Musikk 1.–10. trinn (eieren ba om det 26. desember 2026: «Etterpå kan du lage til musikk», og «Publiser musikk når det er klart»). `tegn/musikk.js` har notene, lydene og oppgavetypene `klaviatur`, `notelinje`,
  `taktslag` og `trommebrett` (`F.noter`, `F.lyd`, `F.hor`, `F.trommer`), `tegn/sanger.js` har `F.SANGER` (sanger, melodier og trommemønstre med opphav), og `tegn/instrumenter.js` og `tegn/musikkliv.js` tegner instrumenter,
  mennesker, danser og musikk fra hele verden. Lydene er laget av egen kode og ligger som mp3 i `/musikk/klang/` (`/musikk/klang.js` spiller dem). B i koden er tonen som heter H på norsk.
  Alle oppgaver med lyd kan løses uten å høre («Jeg kan ikke høre nå» viser `hortekst`, som aldri skal være selve svaret). Lyd spilles bare når noen trykker.
  Bare musikk som er falt i det fri, eller som er laget til Skolen. Nyere låter nevnes med tittel og artist, aldri med tekst eller noter. Ingen oppdiktet joik og ingen noter til joik. Dansetrinn vi har laget selv, skal det stå at vi har laget.
  Ses over én gang i året: tallene om bransjen og kjønn, TONO, reglene for strømming og opphavsrett (en lovendring ble vedtatt 18. desember 2026), og rådene om hørsel.
- Spansk (eieren ba om det 29. desember 2026: «Begynn på spansk»): nivå I på 8.–10. trinn først, så nivå II på VG1 og VG2. Målene er `spansk-10` og `spansk-12` (FSP01-04). `tegn/spansk.js` (`F.es`) bøyer verb, skriver tall og klokka, lager
  glosetrening og har oppgavetypen `snakk` (høre, si høyt, ta opp og sammenlikne; opptaket blir bare på siden og lagres aldri). Bøyningen prøves med `node skolen/spansk-test.js`. `tegn/esbilder.js` har bildene.
  Spansk står i `{es:…}` og leses med spansk stemme (`STEMME.har("es")`); finnes ingen, er det spanske stille og teksten vises. Mangler bare aksenten i et svar, får eleven prøve igjen gratis. Gloser man bommer på, kommer oftere (`S.gloser`, tekst «riktig på rad,dag»).
  Spansk er et valgfag (`VALGFAG` i `js/kjerne.js`): det er ikke med i «Dagens reise» før eleven har begynt på det. Tysk og fransk kan bygges på samme måte (`SPRAAKFAG`). Øvingen og de tre lærebøkene for 8.–10. trinn ble lagt ut 30. desember 2026.
  Nivå II på VG1 (36 temaer) og VG2 (37 temaer) og lærebøkene «Ojalá» og «El Winnipeg» ble skrevet rundt nyttår 2027. `tegn/esverden.js` har bildene fra landene og kulturen, og `subjimperfecto` i `F.es` bøyer konjunktiv i fortid.
  Til eieren har sagt ja til å legge det ut, lages indeksen med `node skolen/lag-indeks.js --uten "spansk-11 spansk-12"`, og bøkene skal ikke stå i `bok/pdf.json`.
- Kunst og håndverk 1.–10. trinn (eieren ba om det 29. desember 2026: «Og etterpå kan du begynne med Kunst og Håndverk»), fag-id `kunst`, målene er KHV01-03. Tegningene ligger i `tegn/kunst.js` (`F.fargebland`, fargesirkel, tegnesteg, perspektiv, skrift, plakat, film og kode),
  `tegn/handverk.js` (`F.teknikk` og `F.teknikkark` steg for steg, verktøy, sting, `F.trygg`), `tegn/design.js` (hus, stoler, drakter, utstilling, bruer, reparasjon og modeller) og `tegn/kunstverk.js` (`F.KUNST`: ekte kunstverk som WebP i `skolen/kunst/`, kildene i `KILDER.md` der, med tittel, kunstner, år,
  teknikk og kreditering; `F.kunstkilder([id …])` lager listen «Bildene i boka»). Bare verk som er falt i det fri, med bilder som er frie eller har CC BY / CC BY-SA. Vernede verk og nålevende kunstnere omtales med ord og vises aldri. Krediteringen skal stå.
  Aldri talent, «flink til å tegne», pent og stygt eller smak som fasit. På tegningene holdes hendene unna egg og varme, og emnet er spent fast. Maskiner: «der du har fått opplæring og læreren sier ja», for det finnes ingen nasjonal liste med aldre.
  Samisk: duodji i nåtid (gákti på nordsamisk, gáppte på lulesamisk, gapta eller gaeptie på sørsamisk), og aldri oppgaver som ber elevene kopiere drakt, slektsbånd eller hellige tegn. Nakenhet i kunsten vises ikke.
  Ses over én gang i året: klær og tekstilavfall, Benin-verkene, KI og opphavsrett, «Retusjert person», TEK17-målene, verdens lengste hengebru og klimakravene til bygg fra 2027.
- Bilder leses høyt med teksten under når barnet trykker på dem (1. og 2. trinn). I språkfagene og matte (`LESFAG` i `js/bildeord.js`) skjer det ikke når ordet er det som skal leses.
- Nytt fag: legg det SIST i `FAG` og `FAGLISTE` (rekkefølgen er lagret i `S.start` for de tre første fagene; nye bruker `S.startx`), gi det en farge
  `--fag-<id>` i begge stilfilene, og lag `fag/` og `plan/`. Resten av siden følger med av seg selv.
- `js/kjerne.js` (tilfeldighet, `T()` for tekst og formler, uttrykk), `js/figurer.js` (`F` figurer som SVG, `A` animasjoner),
  `js/typer.js` (`TYPER`, 23 oppgavetyper med `gyldig`, `fasit`, `bygg`), `js/bildeord.js` (ordet til hvert bilde: trykk på bildet sier
  det for de yngste, men ikke når ordet skal leses), `js/forklar.js` (forklaringsspilleren, lyd, opplesing med norsk og engelsk stemme),
  `js/tegninger.js` (planeter, rakett, mannskap), `js/app.js` (tilstand, fremgang, utseende, ruten), `js/okt.js` (øktene) og `js/sider.js` (sidene).
  Øk `?v=` i `ov/index.html` ved endringer i `js/` og `css/`.
- **Gjennomgang av temaene** (eieren ba om det 28. desember 2026: «både som tekste, og som animasjon»): først matte på førskolen, alle de 29 temaene. `#laer/<id>` er filmen og `#laer/<id>/les` teksten med bilder.
  `js/gang.js` er sidene og avspilleren, `css/gang.css` stilen, `gang/scene.js` figurene og bakgrunnene (`SC`), og `gang/<fag>-<trinn>.js` innholdet: `gang(id, { film: [scener], les: {inn, del, husk, ord, gjor} })`. En scene er
  `{ f, t, les, s, valg … }` på 960 x 540, og hver film har ett spørsmål. Nytt trinn: legg filene i `GANGFILER`. Øk `GANGV` når noe i `gang/` endres.
  Tall og bokstaver som skrives, må ha én bane per strek (`strekene()`), ellers tegnes alle strekene samtidig. Filmen starter aldri av seg selv, og stemmen er bare med når man velger den.
  Sett film lagres som `p[id].g = 1`. Prøv med `node skolen/gang/test.js <adresse> [--bilder <mappe>] [id …]` (alle scenene) og `node skolen/gang/spiller-test.js <adresse>` (avspilleren). Se alltid på bildene av nye scener.
- Utseendet følger trinnet ELEVEN går på (`klasse()`), men aldri yngre enn trinnet man ser på (`visT` i `app.js`: går eleven på 2. trinn og åpner 9., er siden voksen) (eieren: «En 13-åring vil ikkje like det samme designet»): `lek` 0–4
  (`css/stil.css`, verdensrommet), `toff` 5–7 (kontrollrom) og `ren` 8–VG3 (`css/alder.css`; voksent, uten figurer, konfetti, romvesener og synlige mynter). `data-stil` settes på `<html>`, ordene som skiller stilene, står i `STILER` i `app.js` (`O("prove")`), og farger er variabler.
  Kan velges for hånd i Innstillinger (`S.innst.stil`). Prøv alltid nye sider i alle tre, i lyst og mørkt tema.
- Fremgang i localStorage `skuff-stjernereisen-v1`: `p[id]` = { o: {"1": 10, "2": 4} riktige per grad, r, f, m rekord i hurtigtrening, h
  «–,boks,sist,neste» repetisjon, s stjerner fra før det ble fem grader (skrives aldri lenger, men grad 1 til s regnes som gjort) }.
  `prover["matte-5:2"]` er bestått prøve på en grad, `mestre["matte-5"]` er grad 3 (Planetmester), og `aapnet[fag]` er
  fra da trinnene var låst, og brukes ikke. Tall må bare øke, så `synk.js` kan flette; det som kan gå ned, lagres som tekst. `S.start` må
  alltid være tre tall.
- Mynter fra `SKATT` med kilden `stjernereisen`: høyst 40 per dag for enkeltsvar, 5–9 per ferdig oppdrag og litt for prøvene.
- På «For voksne»/«Innstillinger» skriver feltene til `S.innst`, aldri til en kopi: `lesS()` lager et nytt `S` ved hver lagring.
- Engelsk står i `{en:…}` og leses med engelsk stemme (`SI()`). Alt med `lyd` må kunne løses uten stemme (`lydtekst`).
- Tekstene kan leses høyt (`/stemme.js`). Står svaret i spørsmålet når det leses, brukes `les`. Håndskrift kommer fra Skrivebokas `HAND`
  (`haandfelt()` i `typer.js`). Fikk barnet vist bokstaven underveis, teller ikke svaret som riktig på første forsøk (`hjelp`).
- `test.js` tar flere filer og finner formfeil, ikke faglige feil. Med `--antall 300` trekkes flere oppgaver per grad, og da finnes også feil som er sjeldne. `node skolen/lengde-test.js <filer>` viser hvor ofte det riktige svaret er
  klart lengst, så det kan gjettes (mål: 20–35 %). Alt innhold er lest og regnet over av en kontrollør til; gjør det også med nytt innhold.
- I skriveoppgaver (`tekst`) teller komma bare når oppgaven har `noye` eller `start`, eller når spørsmålet nevner komma (`krav()` i `typer.js`).
  Feil i en setning får hjelp om hvilket ord det gjelder (`ordhjelp()`). `passInn()` gjør svar med lange formler smalere, så de får plass på mobil. `passFig()` gjør det samme med utregninger og tabeller.
- Bruk ikke emojier fra 2022 eller senere (elg, gås, rosa hjerte …), for de mangler på eldre iPad-er.
- Egne tegninger oppå en graf må bruke `F.grafmaal()`, så de treffer rutenettet. Uttrykk med `form: "faktorisert"/"enkel"/"utvidet"` må være
  helt ferdige for å godtas (`formOk()` i `typer.js`).
- Regnearkformler («=B2*$C$1») kan skrives rett i tekstene (`arkformel()` i `kjerne.js`). `lesUttrykk()` forstår `sin²(x)`, `sin2x` og `√3cos(x)`.
- Alle tekster er egne. Eldre sitater bare når de er falt i det fri og ordlyden er sikker.

### Lærebøkene (skuff.no/skolen/bok/)
- Eieren ba om dem 23. desember 2026: bokversjon av alle fagene på alle trinn, til å lese på siden og laste ned som PDF, «nok utfylt til å dekke alt som skal
  læres helt fra førskolen til VG3», og «én samlet norskbok per trinn» (lesing og skriving sammen; portalen har dem fortsatt hver for seg).
- `bok/innhold/<bok-id>.js` (delt i `…b.js`, `…c.js` når den er stor) er selve teksten, skrevet etter `bok/OPPSKRIFT.md` (les den først; der står også alle bok-id-ene).
  `motor.js` gjør teksten til sider, `papir.js` gjør oppgavene i `fag/` om til oppgaver som kan løses på papir, med fasit, og `bok.css` er utseendet på skjerm og på A4.
- Utseendet følger trinnet: `lek` til og med 4., `toff` 5–7 og `ren` fra 8. Skriftene ligger i `fonter/` (åpne lisenser, `LISENS.txt`).
- `tegn/folk.js` har de faste figurene i bøkene til og med 4. trinn (selen Selma, Leo, Mira, Omar og Una). Bruk dem i nye bøker, og tegn aldri nye barn ved siden av.
- `bok/index.html`, `hylle.css` og `les.js` er bokhylla og siden om hver bok: `#<bok>`, `#<bok>-3`, `#<bok>-3B`, `#<bok>-fasit`, `#<bok>-videre` (der man var), og
  `#for/<trinn>/<fag>/<kurs>` fra portalen.
- **Leseren** (eieren ba om den 26. desember 2026: bøkene «skal leses som en bok på siden», med notater, bokmerker og markering, og siden må «huske hvor du var»):
  `leser.js` og `leser.css` legger ett kapittel om gangen ut i CSS-spalter, én spalte per side: to sider på iPad liggende og PC, én på mobil. Bladet som snus, er en kopi av siden
  (`kopi()`), så kopien må bli helt lik. `maal()` får tabeller, modeller og bokser til å passe på siden, og holder figurer samlet i Safari, som ellers deler dem.
  En ramme med `overflow:hidden` kan ikke deles mellom to sider, og da forsvinner teksten under kanten. `leser.css` gjør den om til `clip`; det gjelder bare rammer i figurer.
  Bare leseren bruker `leser.css`. `bok.css`, `motor.js` og `papir.js` brukes også av PDF-ene: endres de, må PDF-ene lages på nytt.
- `merker.js` (`MERKER`) er lagringen: `skuff-boker-v1` = { fag, tekst, sted: { <bok>: { k, a, p, t } } } og `skuff-bok-<bok>` = liste med { id, t, type: farge/notat/bok/tegn, k, a, e, s, f, n, l }.
  Stedene er tegn i teksten (kapittel eller del, og tegn nummer a til e), ikke sidetall, så de tåler ny skjermbredde og tekststørrelse. `s` er sitatet, som brukes til å finne
  stedet igjen når boka er rettet. Et slettet merke blir liggende som `{ id, t, x: 1 }`, ellers kommer det tilbake fra en annen enhet.
- Ønsker fra eieren 26. desember 2026 om leseren: mindre tekst som standard («litt lite tekst på hver side») og valg fra 50 til 175 % (`STR`, lagret som `tekst`), notat som festes der man
  trykker, oppgavene i «Øv mer på Skolen» i en stor boks (`visOving()`, øvingssiden i en ramme; går man ut av øvingen, lukkes boksen), «side X av hele boka» og sidetall i innholdet.
  Sidene i hele boka telles i bakgrunnen (`tellBoka()`), ett kapittel om gangen, og huskes per skjerm og størrelse i `skuff-sidetall` (bare på enheten). Tellingen venter mens noen merker eller tegner.
- Tegne for hånd («Tegn», samme dag): `type: "tegn"` med streker i `l`, målt fra et tegn i teksten i 1/60 av skriftstørrelsen, så tegningen følger teksten når sidene deles om. Streker nær hverandre blir én
  tegning. Når en penn er brukt, tegner bare pennen, og fingeren blar. Høyst 1,2 MB merker til sammen, for alt går til kontoen (`lager.php` tar 2 MB).
- Fremdrift (eieren 28. desember 2026: «Trenger progressbar for alle bøkene», og at man kan fjerne den og starte på nytt): linje og prosent på alle bøkene på forsiden av Skolen, i bokhylla, på siden om boka
  og per kapittel i innholdet. `skuff-boker-v1.lest[<bok>]` = { n nullstilt, k: 48 biter per kapittel }. En side teller når den har vært framme i 1,5 sekund (`tellLest()` i `leser.js`); fasit og sidene foran er ikke med,
  og alle kapitlene teller likt. `MERKER.lestAndel(id, antall kapitler)` gir andelen. To enheter legges sammen i `flettBok()` i `/konto.js`, og høyeste `n` vinner. «Start på nytt» (én bok, eller flere fra hylla og
  `bok/#nullstill`) lar notater og merker ligge hvis man ikke krysser av for å slette dem, og kan angres. Et nullstilt sted lagres som `{ t, x: 1 }`.
- Prøv leseren med `node skolen/bok/leser-test.js <http://localhost:port>` (blaing, merking, notater, søk, å komme tilbake, og to enheter med konto) og
  `node skolen/bok/prov-leser.js <http://localhost:port> [bok-id …]` (alle sidene på tre skjermer: kuttede figurer, for brede tabeller og tomme sider).
- Etter endringer i en bok: `node skolen/bok/test.js <bok-id>` (alle ferdigheter og kompetansemål er med, nok tekst, ingen formfeil), så
  `node skolen/bok/lag-pdf.js <mappe> <bok-id> --ferdig` (lager PDF-en, forsiden i `forsider/` og sidetallet i `pdf.json`) og til slutt
  `node skolen/bok/lag-liste.js`. Uten ny `liste.js` vises ikke endringene.
- Skriften i PDF-ene er 80 % av den opprinnelige (eieren valgte det 27. desember 2026 etter å ha sett eksempler fra 100 til 50 %). Det styres ett sted, i utskriftsdelen av `bok.css`.
- Eieren sa 23. desember 2026 ja til å legge ut bøkene med PDF etter hvert som de er kontrollert. PDF-ene ligger ikke på `main`, men på grenen `boker` (én lagring uten
  historikk), og siden laster dem ned derfra: `bash skolen/bok/legg-ut-pdf.sh <mappe> [<bok-id> …]`. Når siden publiseres, lages listen med `lag-liste.js --publiser`, som bare tar
  med bøkene som står i `pdf.json`.
- Eieren bestemte samme dag at førskolen, 1. og 2. trinn og bøkene som alt var begynt på, gjøres ferdig nå. Samme kveld ba eieren om alle bøkene til 6. og 7. trinn, så
  hele barneskolen er med. Senere samme kveld ba eieren om
  ungdomsskolen (8.–10. trinn), som også er ferdig. Hele grunnskolen er dermed med. 25. desember ba eieren om
  «alle bøkene for 1. klasse», altså VG1 (norsk, matte 1T og 1P, engelsk, geografi, samfunnskunnskap og naturfag for studieforberedende og yrkesfag), og senere
  samme dag om «resten av bøkene til videregående»: VG2 og VG3. Dermed var de 92 bøkene i de første fagene ferdige, kontrollert og lagt ut.
  26. desember kom mat og helse for 1.–10. trinn i tillegg, og bøkene legges ut etter hvert som de er kontrollert. `bok/pdf.json` viser alltid hvilke bøker som er ferdige.
  Musikkbøkene for 1.–3. trinn kom samme dag, og 28. desember ba eieren om resten (4.–10. trinn). De ble lagt ut samme kveld, og dermed er alle de 112 bøkene ferdige. 30. desember kom spansk for 8.–10. trinn i tillegg. 1. januar 2027 ble kunst og håndverk for 1.–10. trinn lagt ut, både øvingen og de ti bøkene.
  `bok/FORTSETT.md` har status, fremgangsmåten med forfatter og kontrollør, vanlige feil og verktøyene `luft.py` (halvtomme sider), `prov-side.js` (bokhylla på mobil og iPad)
  og `se-over.js` (kuttede tabeller på papir og uleselig tekst i mørkt tema).
- Portalen viser lenken «Lærebok» bare for bøkene i `liste.js`: kjør `lag-indeks.js` etter `lag-liste.js` (`--uten-bok` lager indeksen uten lenkene).
  Tekstene på forsiden av portalen nevner selv fagene som finnes.
- Bøker som deler ferdigheter (R1/S1 og R2/S2), får ulike automatiske oppgaver med `fro: 2` øverst i den ene boka.
- Tall, lover og eksamensregler i bøkene blir gamle: listen «Må ses på igjen» i `bok/FORTSETT.md` ses over én gang i året.
- Endres en oppgave i `fag/`, endres den også i boka. Da må PDF-en lages på nytt, ellers er boka på siden og PDF-en ulike.

## Tegnebrettet (skuff.no/tegnebrettet/)
- Tegneprogram for barn og voksne, laget for iPad med finger og Apple Pencil (eieren ba om det 22. desember 2026). Klassiske skript
  med felles globale navn, lastet i rekkefølgen i `index.html`. Øk `?v=` der ved endringer. Adresser: `#laer`, `#farge`, `#oppdrag`,
  `#galleri`, `#film`, `#bok`, `#bok/<id>`, `#voksen` og `#tegn/<id>`.
- `js/motor.js` er arket: hvert lag er et eget lerret, og streken man tegner, ligger på et felles lerret i det aktive laget. Angring
  lagres som pakkede ruter på 256 piksler (90 MB, telefon 45, høyst 80 steg) og forsvinner når tegningen lukkes. Alt som gjøres, føres
  også i en logg med fast tilfeldig frø (`fro`), så avspillingen (`avspill.js`) blir lik. Endres en pensel i `pensler.js`, ser gamle
  avspillinger annerledes ut, men selve tegningen er lagret som bilde.
- `js/syn.js` tar imot pekere: når en penn er sett, tegner bare pennen og fingrene flytter arket («Hva gjør én finger?» under Valg).
  To fingre zoomer og dreier, trykk med to angrer, med tre gjør om. `tegn.js` er verktøyene, `vinduer.js` vinduene (også
  fargeblandingen `blandMaling`, som regner med rød, gul og blå maling), `skjermer.js` sidene.
- `js/leksjoner.js` har 32 leksjoner som SVG-baner i 400 x 400 (`steg` er strekene, `fyll` fargene). `js/fargelegg.js` har 20 bilder i
  800 x 600 og gjenbruker leksjonsfigurene med `fig()`. Figurene må være lukket, ellers renner fargen ut. I fargebildene er det bare
  strekene i bildet som stopper fargen. Se på alle figurene på skjermbilde etter endringer.
- «Innenfor» i toppen av et fargeleggingsbilde (eieren ba om den 22. desember 2026; `INNST.inne`, av fra start): alt unntatt Fyll og Ord holdes
  i feltet der streken begynner (for former: under midten). `feltkart()`, `holdInne()` og `klipp()` i `motor.js` fjerner det som havner
  utenfor for hvert bilde som tegnes, også for viskelæret. Punktet lagres som `inne` i loggen, så avspillingen blir lik.
- Lagring på enheten: IndexedDB `skuff-tegnebrettet` (`meta`, `lag`, `logg`). «Lagre alle» gir en zip med PNG/GIF/PDF og
  mappen «For Tegnebrettet» (`.tegn`), som «Hent tilbake» leser. localStorage: `tegnebrett-innst`, `-apen`, `-leksjoner`, `-nivaa`,
  `-emne`, `-dagens`.
- **På kontoen** (eieren ba om det 31. desember 2026, fordi tegningene fra iPaden ikke var på iPhonen): er noen logget inn, lagres alle tegningene på kontoen også og kommer fram på de andre
  enhetene av seg selv. De sendes ingen andre steder. `js/synk.js` (`TSYNK`) sender og henter, og regnestykket står forklart øverst i filen. Siden tegner fortsatt fra lageret på enheten, så alt virker uten nett.
  - Tjenesten er `webhotell/onskeliste/tegninger.php` og `app/tegninger.php` (tabell `tg_tegninger`, skjemanummer `tg_skjema`). Innholdet ligger som filer med tilfeldige navn i `tegninger/` på webhotellet, som er
    stengt med `.htaccess`. Mappen er ikke i git og røres ikke ved publisering. Bare den som er logget inn og har tilgang til Tegnebrettet, slipper til. Høyst 60 MB per tegning og 1 GB per konto. Slettes brukeren, slettes filene.
  - En annen enhet får først bare navnet og miniatyren (`meta.bare` = utgaven på kontoen). Resten hentes når tegningen åpnes (`LAGER.klar(id)`), så alt som endrer eller kopierer en tegning, må gå gjennom den. `meta.eier` er kontoens
    nummer: to kontoers tegninger på samme enhet blandes aldri, og `LAGER.alle()` viser bare dem som hører til den som er logget inn.
  - Ingenting overskrives når begge er endret: den som var på enheten, blir en kopi. Det som er slettet ett sted og tegnet videre et annet, kommer tilbake. Tegningen som er åpen, byttes bare ut når ingenting er gjort med den.
    «Alt er lagret på kontoen» skal aldri stå der når noe gjenstår.
  - Endres `LAGER` eller `TSYNK`: puslespillet laster de samme filene i en skjult ramme (`spill/puslespill/js/egne.js`). Kjør `node tegnebrettet/synk-test.js` (se toppen av filen), som prøver tjenesten og to nettlesere mot hverandre.
- PDF, GIF og zip skrives av egen kode i `js/eksport.js`, uten bibliotek. Deling må kalles rett fra et trykk (Safari), så filen lages først.
- Mynter: `SKATT.gi` med nøklene `leksjon-<id>` (5, 8 eller 12 etter nivå) og `oppdrag-<dato>` (5).
- Safari på iPad har lite lerretminne: hold arket på høyst 2360 x 1640, og ikke øk antall lag (`maksLag()`) uten å prøve på en iPad.
  `ctx.filter` og `OffscreenCanvas` brukes ikke.

## Skriveboka (skuff.no/skriveboka/)
- Barnet skriver for hånd med finger eller Apple Pencil, og siden leser det (eieren ba om det 22. desember 2026). Kapitlene går fra
  bokstaver og korte ord til setninger, tall og klokka. I tillegg finnes Skriv selv (brev, lister, historie) og en tavle.
- `js/handskrift.js` (`HAND`) er selvstendig og brukes også av Stjernereisen: ikke endre `TEGN`, `vis`, `spor`, `felt` eller `les`.
  `HAND.TEGN` er malene (streker, rekkefølge). Tallet 1 er én strek rett ned uten hake, her, i øvingen, i filmene og i bøkene (eieren 28. desember 2026), men en 1 med hake godtas fortsatt når barnet skriver. Endres de, må gjenkjenningen måles på nytt. Den er målt på forvrengte og
  egne varianter og på voksen håndskrift, ikke på barneskrift. Sammenhengende skrift kan ikke leses.
- Klassiske skript i denne rekkefølgen: `handskrift.js`, `bilder.js`, `ord.js` (kapitler, ord og setninger), `figur.js` (Krusedull og
  klistremerker), `tilstand.js` (lagring), `tale.js`, `tastatur.js`, `ovelser.js` (`OVELSER`, én funksjon per type), `bok.js` (kart, økter,
  voksensiden), `skriv.js` (tavle og Skriv selv, starter siden). `/barn/synk.js` lastes sist. Øk `?v=` ved endringer, også i
  `skolen/ov/index.html` når `handskrift.js` endres.
- Arkene i `KAPITLER` har faste id-er: endres de, mistes stjernene.
- Store bokstaver først (eieren 28. desember 2026: «man begynner med små bokstaver ALTFOR tidlig»): kapitlene med `stor: true` (Store bokstaver, Korte ord, Lengre ord) skriver ordene med STORE
  bokstaver, og de små kommer i kapittel 4. `F()` i `ovelser.js` velger ut fra `_stor`, som settes når en økt begynner. En voksen kan velge bare store eller bare små (`innst.skrift`: `auto`, `store`, `smaa`),
  og hvor «Fortsett» går (`innst.fra`).
- Alle strekene må være med (samme dag: «liten i godkjennes uten prikken over»): `vurder()` gir `mangler` når bokstaven er begynt på, men ikke ferdig. Det som er skrevet, blir stående, streken som mangler, blinker
  svakt, og det teller ikke som feil. Gjelder også setninger og håndskriften i Skolen. På E, F, Æ og 5 telles armene (`harArmer()`), for med korte armer ligner en hel E for mye på en med to (eieren samme dag). `HALVE` er halve utgaver av andre skrivemåter. Endres dette, må det måles at hele bokstaver fortsatt godkjennes, og at uferdige ikke gjør det.
- Lagring i localStorage: `skuff-skrivebok-v1` (fremgang og valg, synkes), `skuff-skrivebok-mine-v1` (navn, egne ord og øvingen på dem) og
  `skuff-skrivebok-verk-v1` (tekstene fra Skriv selv). De to siste skal aldri synkes, for siden lover at navn og egne ord bare
  ligger på enheten. Valg som er tall (`vinkel`, `fart`), lagres som tekst fordi synken velger det høyeste tallet.
- Mynter fra `SKATT` med kilden `Skriveboka`: 2 per ny stjerne, 15 per kapittel, 1 per dag for øving og 3 per dag for Skriv selv.
- Feil er ufarlig: vis bokstaven og la barnet prøve igjen. Uten norsk stemme byttes diktat ut med bilder.

## Gitarboka (skuff.no/gitarboka/)
- Gitarkurs for barn og voksne nybegynnere (eieren ba om det 22. desember 2026): 11 kapitler, 98 leksjoner, 31 sanger og åtte verktøy.
  Hver leksjon har animerte forklaringssteg og én eller flere øvelser. Alt kan fullføres på skjermen; mikrofonen er et valg.
- Klassiske skript med felles globale navn, i denne rekkefølgen (etter `/musikk/lyd.js`, `/musikk/noter.js` og `/barn/skatt.js`):
  `js/grep.js` (`GREP`: akkordgrep og toner), `sanger.js` (`SANGER`: melodier, akkorder, slagmønstre, opphav), `hals.js` (`HALS`,
  `DIAGRAM`, `SLAGFELT`, `HB`), `tegn.js` (figurer og deler), `scener.js` (`SCENER`: animasjonene), `bok.js` (`KAPITLER`, `LEKSJONER`),
  `ovelser.js` (`OVELSE`, `MIK`, `MOTOR`), `verktoy.js` og `app.js` (ruter, lagring, belønning, «For voksne»). `/barn/synk.js` sist.
  Øk `?v=` i `index.html` ved endringer.
- Streng 1 er lys E. Halsen vises slik den som spiller ser den (tykkeste streng nederst, som i tab), slagfeltet er sett forfra
  (tykkeste øverst). `HB.venstre()` speiler alt for venstrehendte. Tonen heter H, og B er halvtonen under.
- Leksjonene og sangene har faste id-er: endres de, mistes stjernene. En ny leksjon legges i `bok.js` med `steg` (tekst + scene) og `ov`.
  Nye sanger skal være falt i det fri, med opphav i `opph`.
- Øvelsene svarer med `c.ferdig(stjerner)`. `OVELSE.start()` gir en funksjon som rydder opp, og etter den teller ikke svaret lenger.
  `HALS` og `SLAGFELT` tegnes etter bredden på elementet, som derfor må være synlig når de lages.
- Marker noter med klassen `naa her`, ikke `naa` alene (`noter.js` ruller da hele siden).
- Lytting: enkelttoner høres godt, akkorder bare omtrent («ser ut til å mangle»). Lyden lagres eller sendes aldri.
- Lagring: localStorage `skuff-gitarbok-v1` (`p` stjerner per leksjon, `sanger`, `rekord`, `tid` per dag, `grep` med oddetall = «kan»,
  `premier`, `egen` sang, `innst`, `navn`, `nullstilt`). Tall skal bare øke, så `synk.js` kan flette.
- Mynter (`SKATT`, kilde `gitar`): 5 per ny leksjon, 1 per stjerne, 2 per ny sang, 15 per medalje, 50 for diplomet og 3 for en dag med
  minst fem minutter øving. Hver gis bare én gang.
- Lenker til `/barn/`, aldri til forsiden av skuff.no.

## Fløyteboka (skuff.no/floyteboka/)
- Kurs i sopranblokkfløyte for barn (eieren ba om det 22. desember 2026): 11 kapitler, 103 leksjoner, 46 sanger og 33 egne øvelser.
  Hver leksjon har animerte steg med opplesing, så øving, så stjerner. Alt kan fullføres uten fløyte og mikrofon («Jeg klarte det»).
- Tonehøyde: overalt i koden brukes NOTERT tone (C4 = lav C, B4 = første H, D6 = høyest). Fløyta klinger en oktav høyere, og bare `KLANG`
  i `js/hjelp.js` regner om mot `LYD` og mikrofonen.
- Klassiske skript i denne rekkefølgen: `grep.js` (`GREP`: grep som ti tegn, tommel, 1–5, 6a, 6b, 7a, 7b med 1/0/h, barokk først og tysk
  etter; kildene står øverst), `sanger.js` (`SANG`), `tegning.js` (`TEGN`: fløyte, hender, figurer, klistremerker), `hjelp.js`, `scener.js`
  (`SCENE.vis`, animasjonene), `bok.js` (`BOK`, leksjonene), `ovelse.js` (`OVING`: spill med, lytt, skjermfløyte), `spill.js` (`SPILL`:
  pust, rytme, hermegåsa, notekort m.m.) og `app.js`. Adresser: `#l/<leksjon>`, `#s/<sang>`, `#v/<verktøy>`.
- Leksjonene har fast `id`: endres den, mistes stjernene. En leksjon skal bare bruke toner som er lært til og med den (`BOK.laert(i)`).
  Sangtekster er egne eller falt i det fri, og opphavet står i `o`.
- Grepene er sjekket mot Yamaha og Woodwind Fingering Guide. Endres et grep, må det sjekkes mot en grepstabell for begge systemer.
- Grepene under notene settes inn i SVG-en fra `NOTER` etterpå (`noteark` i `ovelse.js`). Endres tab-linjene i `/musikk/noter.js`, må den
  følge med. Tonefargene er `GREP.farge()`, men `GREP.noteFarge()` på notepapir, ellers blir gult og mørkeblått borte.
- Lytting: tonenavnet teller, men i kapitlet med høye toner kreves riktig oktav. Lyd lagres eller sendes aldri, og siden leser ikke høyt
  mens den lytter.
- Lagring i localStorage `skuff-floytebok-v1`: `p[id]` stjerner, `medalje`, `premier`, `ovd[dato][enhet]` sekunder øvd, `best`, `vis`,
  `system` (barokk/tysk). Fremgang er tall som bare øker, og nullstilling setter `nullstilt`. Mynter med kilden `floyte`: 5 per ny
  leksjon, 1 per ny stjerne, 10 per medalje, 3 for ti minutter øving på en dag og 1 per spill og dag.
- Øk `?v=` i `index.html` ved endringer i `css/` eller `js/`.

## Pianoboka (skuff.no/pianoboka/)
- Pianokurs for barn, fra første tone til enkle klassiske stykker. Lagt ut 21. desember 2026 og bygd ut 22. desember 2026 (eieren: «Pianoboka må ha
  masse mere leksjoner. Iværtfall 10 ganger så mange»): 20 kapitler, 287 leksjoner og 336 sanger i Sangboka. Hver leksjon har animerte steg, så øvelse,
  så stjerner og et eget klistremerke. Kapittelprøven («Kan jeg dette?») har ingen forklaring. Ingenting er låst.
- Klassiske skript med felles globale navn, i denne rekkefølgen (etter `/barn/skatt.js`): `musikk.js` (`MUSIKK`, `PIANO`, `TALE`), `sanger.js` (`SANGER`),
  `tegn.js` (`TEGN`: figurer, hender, klistremerker), `klaver.js` (`KLAVER`), `noteark.js` (`ARK`), `lytt.js` (`LYTT`, mikrofonen),
  `ovelser.js` (`OVELSE`: spill, takt og rytme), `leker.js` (de andre øvelsene), `scener.js` (`SCENER`, animasjonene), `bok.js`/`bok2.js`/`bok3.js`
  (`BOK`, leksjonene), `verktoy.js`, `utskrift.js`, `konsert.js` og `app.js` (sider, lagring, belønning). `/barn/synk.js` sist. Øk `?v=` i `index.html` ved endringer.
- Leksjonene og sangene har faste id-er: endres de, mistes stjernene. De 17 første leksjonene står i `GAMLE` i `app.js`, som sørger for at
  gammel fremgang fortsatt gjelder. En ny leksjon er `lek(id, tittel, lærer, steg, øvelse)`; «lærer» sier hvilke toner og tegn som er nye, og
  ingenting skal brukes før det er lært. En sang må finnes i `sanger.js`, ellers stopper leksjonen.
- Tonen etter A heter B i hele Pianoboka, ikke H (eieren 28. desember 2026: «Legg inn B ja istedenfor H», slik det står på klistremerkene på pianoet). Den svarte ved siden av heter bess (B♭).
- Toner skrives `C4@1:2` (tone@finger:slag). Nye sanger skal være falt i det fri, med opphav i `o`.
- Eierens krav: tangentene, «Spill nå» og notene skal være synlige samtidig uten å rulle, og tangentene som skal finnes eller spilles, skal
  lyse tydelig. Noter i G-nøkkel (og F-nøkkel ved to hender) skal alltid være med fra kapittel 2. Notene starter helt til venstre og følger med;
  rullingen styres av `rull()` i `noteark.js`, ikke av nettleseren. På små skjermer skjules fargeraden når et ark med to hender blir for smått.
- Lange sanger øves i deler. Alle delene hver for seg gir høyst to stjerner, hele sangen gir tre.
- Hånda (`TEGN.hand` i `tegn.js`, eieren ba om en langt bedre 22. desember 2026) er i hudfarge med negler, blått erme for høyre og brunt for
  venstre. Den regnes ut av de fem fingertuppene, så den virker i alle grep. Håndflaten har fast størrelse, og fingeren som spiller, blir gul.
  Tegn omrisset for alle delene først og fargen etterpå, ellers kommer det streker mellom fingrene og hånda.
- Lytting (skrevet på nytt 28. desember 2026: eieren måtte prøve fire–fem ganger, og den hørte som oftest C): `lytt.js` ser bare på det som er nytt i lyden ved hvert anslag, og har ingen faste lydgrenser, for iPad-mikrofonen
  er svak. Ikke gå tilbake til å lete etter én grunntone i hele lyden: C, E og G som klinger sammen, blir da en C. Prøv endringer med `node pianoboka/lytt-test.js` (pianolyd regnet ut, ikke et ekte piano).
- Bare pianoet teller, ikke stemmer (eieren, samme dag): `piano()` i `lytt.js` ser om hver deltone kommer brått og ligger helt stille i høyden. Snakk gir nesten ingenting, og pianoet høres selv om noen snakker. En som synger akkurat
  den riktige tonen, kan av og til lure den. `node pianoboka/lytt-test.js 1 stemme` prøver det (også norsk datastemme hvis `espeak-ng` finnes). Avgjørelsen kommer ca. 0,12 s etter anslaget (`mikr` i `startTakt()` må følge med).
- Klang i rommet (eieren, samme dag: «den bommer på cirka 5% av notene», mest A, E og F): ekko får overtoner til å skjelve som i en stemme, og det rammer noen tangenter mer enn andre. `krav()` er derfor mildt når tonen passer svært godt
  med tangenten (`p` over 0,74, det gjør stemmer nesten aldri), ellers strengt. Får en tone ikke ja med en gang, prøves den igjen i opptil 0,4 s. Samme tone to ganger på rad, der den andre er svakere, har ingenting «nytt» i seg og sjekkes for seg (deltonene hopper opp idet hammeren treffer).
- Siden lærer pianoet (eieren: «Klarer siden å lære seg tonene ut fra hva den hører?»): styrken på åtte deltoner per tangent ligger i `pianobok-lytt-laert` på enheten, læres litt av hver sikker tone og i verktøyet «Lær siden pianoet ditt»
  (`#v/laer`). Der spilles hver tone fem ganger, to svakt, to vanlig og én hardt (eieren, samme dag: «styrkegraden varierer veldig når et barn spiller»): hvert anslag huskes for seg (`v`), hvor sikkert nettet hørte det svakeste (`s`) og
  hvordan tangenten er stemt (`c`, hundredeler). Stemmingen betyr mye: nettet hører svake anslag klart bedre når det vet den. Lyden lagres ikke. Læringen gjør kravene mildere bare for tonen øvelsen venter på.
- **Barnet synger med** (eieren, samme dag: «Hvis ho synger litt samtidig, så bommer den mye»): `lagSlag()` i `lytt.js` er et lite nettverk (`js/slagnett.js`, 20 000 vekter) som følger tangenten øvelsen venter på og hører hammerslaget i mange deltoner
  på en gang. Det har øvd på lyd regnet ut av `lag/slagnett/` (ingen opptak), også sang i samme tone. Nettet leter bare når øvelsen venter på høyst fire toner (`venter` i `mikMal`), og det må si ja før en gal tone meldes. Den gamle metoden er reserve.
  Prøv alltid `node pianoboka/lytt-test.js 4 synger` etter endringer, og de andre delene: `riktig`, `gjenta`, `gal`, `annet`, `akkord`, `stemme`, `barn` (helt ulik styrke) og `laer`.
  Det vanskeligste er samme tangent to ganger på rad når den andre er mye svakere, som i ABC-sangen: den kan drukne i klangen fra den første.
- Lyttingen starter av seg selv i øvelsene når noen har slått den på én gang (samme dag: «irriterende å måtte trykke på "Lytt til pianoet" hele tiden»). Valget ligger på enheten (`pianobok-lytt`), og «Stopp» slår det av. Mellom øvelsene er
  mikrofonen på vent (`LYTT.av()`), ikke stoppet, ellers spør Safari på nytt. `LYTT.slukk()` slipper den helt, og det skjer også etter tre minutter på vent.
- Siden kan ikke zoomes, og leksjonene fyller hele skjermen (`.leksjon` er `position:fixed`; samme dag). Safari ser bort fra `user-scalable=no`, så klypingen stoppes av `touch-action` og hendelsene nederst i `app.js`. Å holde på en tangent
  skal ikke merke tekst eller åpne menyen med «Kopier». En feil tangent blinker rødt og blir hvit igjen (`feil()` i `klaver.js`).
- Lyd på iPad: Safari slår bare på lyden når fingeren slippes (`PIANO.vekk()`), og `navigator.audioSession` må være `playback`, ellers er pianoet stumt når stillebryteren er på (`PIANO.okt()`).
- **Sangboka** (`#sanger`; eieren ba 28. desember 2026 om «masse sanger som ikkje er i leksjoner», minst 60 for høyre hånd og 40 for begge): sangene ligger i `js/sangbok.js`, som er laget. Rett i `lag/sangkilder.js` (listen, nivå 1–3 lett,
  4–7 middels, 8–10 vanskelig, og hva venstre hånd gjør) eller `lag/stykker.js` (utskrevne stykker), og kjør `node pianoboka/lag/sangbok.js`. Den henter melodi, tekst og akkorder fra `skolen/tegn/sanger.js`, lager venstre hånd, regner ut fingrene og
  nekter å skrive hvis noe ikke stemmer. Id-ene er faste. `bok: 1` = ikke i leksjonene, `slag` styrer valgene i Sangboka. Valgene, åpne nivåer og hvor langt ned man var, huskes i sessionStorage `pianobok-sangbok`, så «Flere sanger» fører tilbake til samme oversikt (eieren, samme dag).
- **Fem måter å spille hver sang på** (eieren 29. desember 2026: «Alle sangene på pianoet skal ha kun melodi», og filter på Melodi, Med bass, To hender, Med akkorder, Høyre hånd og Venstre hånd): `melodi` (det samme som høyre hånd, derfor én knapp),
  `venstre` (melodien med venstre hånd), `bass`, `akkord` og `full` (To hender). `MAATER` og `maate()` i `app.js` styrer knappene og filteret. Utgavene som ikke er skrevet for hånd, ligger i `js/utgaver.js`, som lages av `lag/utgaver.js` når `lag/sangbok.js`
  kjøres (id `<sang>-<måte>`, `av` = sangen den bygger på). Akkorder til sanger som mangler det, og unntak, står i `lag/utgavevalg.js`. 18 klassiske stykker har ikke bass og akkorder, for der passer det ikke. Kjør skriptet også når `js/sanger.js` endres.
- **Favoritter** (eieren 29. desember 2026): hjertet på sangkortet og i toppen av sangen, og knappen «Favoritter» ved siden av søket. Gjelder sangen (`grunn`), uansett måte å spille på. Lagres som `fav[grunn]`, et tall som øker for hvert trykk, der oddetall
  er favoritt, så to enheter kan flettes. Beholdes når fremgangen nullstilles. Et kort man tar hjertet av, blir stående til oversikten tegnes på nytt.
- «Spilt sist», «Overrask meg» og «Filtre» (samme dag; forslag eieren sa ja til): `spilt[<utgave>]` er tidspunktet sangen sist ble spilt (første tone eller ferdig, ikke bare åpnet), de 30 siste, og de fem nyeste sangene vises når ingen filtre er valgt.
  `overrask()` trekker en sang som passer med valgene, ellers rundt `sangnivaa()`. Under 640 px (og på liggende mobil) ligger filtrene bak knappen «Filtre», og den husker om den er åpen i `vv.vis`.
- **Konsert** (`#konsert`, samme dag; forslag eieren sa ja til): `js/konsert.js`. Man velger høyst 12 sanger og måten hver skal spilles på, og `#konsert/spill` er en scene med teppe og dyr i salen: plakaten, hver sang («Vent på meg», som i Sangboka, og stjernene teller der),
  applaus etter hver sang og en avslutning. `#konsert/program` og `#konsert/noter` skriver ut plakaten og notene med `UTSKRIFT`. Lagres i `konsert` = { l: "id id id", navn, hvem, naar }, bare tekst, så det som er endret sist, vinner. Applausen (`PIANO.applaus`) er regnet ut, ikke et opptak.
  Åpnes fra Verktøy og fra favorittene i Sangboka.
- 115 av sangene (56 til jul) kom samme dag og står i `lag/flere.js`. Melodier skal leses av åpne notekilder, aldri skrives etter hukommelsen. Både melodi og tekst må være falt i det fri (opphavsmannen død for mer enn 70 år siden): er bare teksten vernet, tas sangen med uten tekst.
  Ikke funnet noter til: På låven sitter nissen, Nå tennes tusen julelys, Raska fötter, Kimer, I klokker og Mitt hjerte alltid vanker.
- **Vanlig noteark** (samme dag: «det skal være et valg», «valgfri om det skal stå note under eller ikkje»): `js/noteblad.js` (`ARK.blad`) har samme svar som `ARK.lag`, så øvelsene ikke merker forskjell. Taktene fordeles på linjer som strekkes til bredden, med
  sangtekst, og resten av versene under. Valgene ligger i `innst`: `notevis` (Sangboka) og `notevisL` (leksjonene) = `ark`/`linje`, `arkNavn` (notenavn under), `arkOrd`, `arkFarger` og `arkStort` («Stort ark»: tangentene viker). En tone som varer over en
  taktstrek, tegnes med bindebue (`delTakt()` i `noteark.js`). Halve og hele noter er uten fyll, så notelinjen synes gjennom dem (eieren, samme dag). `.ark-naa` (den gule boksen) skal ikke ha `transition` eller animasjon: da får notene et eget lag i Safari og hopper litt for hver tone.
- **Skriv ut** (`#skriv/<sang>`, eieren 29. desember 2026): `js/utskrift.js` (`UTSKRIFT.vis`) viser arkene som de blir på A4, med måte å spille på, størrelse, notenavn, fingertall, tekst, akkorder og farger, og skriver ut med `print()` (der kan man også lagre PDF).
  Linjene kommer fra `ARK.papir()` i `noteblad.js`. Alt på papiret måles i `cqw`, og `@media print` skjuler alt annet enn `.papirer`. Antall ark regnes ut på siden. Valgene ligger i `innst` med `ut` foran. Åpnes fra knapperaden i sangen, på små skjermer bare fra «Valg».
- «Skjul pianoet» (eieren, samme dag: «Greit å skjule det når man spiller på ekte piano. Men det må komme tydelig opp hvilke tone den hører»): klassen `utenpiano`, husket i `innst.skjulPiano`, bare i øvelser som kan lytte.
  «Spill nå» og «Jeg hører» blir da to store felt, og tonen som høres, får ✓ eller ✕ (`visHort()` i `ovelser.js`).
- Bare tonenavnet sjekkes, ikke oktaven. «Jeg spilte det på ekte piano»
  finnes alltid. Lyden lagres eller sendes aldri.
- Lagring i localStorage `skuff-pianobok-v1`: `p[id]` stjerner, `med`, `prem` og `dipl` per kapittel, `sanger`, `fav`, `spilt`, `konsert`, `rekord`, `tid[dato][enhet]`
  sekunder øvd, `egne` melodier, `innst`. `md`, `rw` og `dd` er fra den gamle siden og leses fortsatt. Tall skal bare øke;
  innstillinger som er tall, lagres som tekst fordi synken velger det høyeste tallet. Nullstilling setter `nullstilt`.
- Mynter (`SKATT`, kilde `piano`): 3 per ny stjerne, med nøkkelen `<id>:<stjerne>`.
- «For voksne» (bak et regnestykke): premier per kapittel, øvelogg og råd.

## Spill 18+ (skuff.no/spill/18-pluss/)
- Drikkeleker for voksne, med egen portal. Lenkes fra forsiden av skuff.no, men aldri fra barneportalen `/spill/`.
- Spillene: `jeg-har-aldri/`, `kaos/`, `pekeleken/`, `sannhet-eller-drikk/`, `dette-eller-det/`, `bomben/` og `kongens-kopp/`.
  Bruker `felles.css`/`felles.js` fra `/spill/`, med mørkt utseende som overstyrer temaet (ingen temabryter).
- `spill/18-pluss/voksen.js` lastes i `<head>` på alle sidene: aldersbekreftelse (`v-18` i localStorage, «under 18» sender til
  `/spill/`), og `V` med «krydret»-valget (`v-krydret`, gjelder alle spillene), `V.filtrer()` og `V.stokk()`.
- Innholdet står i hvert spill som lister. Linjer som starter med `!` er «krydret» (flørt og dating) og vises bare når
  det er slått på. Kaos-kort bruker `{a}` og `{b}` for tilfeldige spillernavn (felles liste `v-spillere`).
- Tonen: morsomt og inkluderende, aldri grovt, seksuelt eksplisitt, nedverdigende eller farlig. Slurker, ikke shots,
  og hver side har linjen om å drikke ansvarlig.
- `oss-to/`: 200 samtalekort for par i ni kategorier (også «Intimitet»), samme motor som «Kjenner du meg?» i `/spill/`:
  kategorivalg, «Begge svarer» / «Gjett svaret» / «Én svarer», favoritter (`osstoo-fav`) og tilbake-knapp. Begge er egne
  spørsmål inspirert av samtalekortspill som «Bedre Kjent», men uten noe kopiert innhold, navn eller design.
- Sexleker (eieren ba om dem 12. desember 2026), uten drikking: `parlek/` (to personer: sannhet, utfordring og
  kjærlighetsterning) og `gruppelek/` (tre eller flere). Innholdet har nivå foran hver linje (`1|` flørt, `2|` het,
  `3|` hetest, `4|` glohett), og «Øk gradvis» starter på flørt. Sensuelt og frekt, men aldri grafisk: ingen kjønnsorganer,
  ingen beskrevne sexhandlinger og ingen navngitte eller tegnede stillinger. Parleken har «⏱️ Stillinger» med nedtelling og
  utfordringer som lar paret velge selv (`STILL`), uten å beskrive noe.
- Egne oppgaver: begge lekene har et felt der brukerne skriver sine egne (`nivå|tekst`, `{a}`/`{b}`), lagret bare i
  nettleseren (`par-egne`, `gruppe-egne`) og aldri i repoet. De blandes inn med de innebygde, eller brukes alene
  («Bruk bare egne oppgaver»). I gruppeleken gjelder de samme grensene for egne oppgaver som for de innebygde.
- Samtykke er bygget inn: alle må krysse av for at de er over 18 og vil være med, «Pass» gir alltid en ny oppgave uten
  straff, og i gruppeleken velger hver spiller hemmelig sitt eget nivå og hvem de er komfortable med. Oppgaver med to
  personer (`{b}`) gis bare til to som har valgt hverandre, og «Alle»-oppgaver bare når alle tåler nivået. Grensene lagres
  ikke. Disse sidene har «Spill trygt»-linjen i stedet for drikkelinjen.

## Slektstre (skuff.no/slektstre/)
- Slektstreet for Klakegg Bergheim, laget som en side i Claude og lagt ut her 14. desember 2026 etter ønske fra eieren.
  Samme dag ble det et 2D-kart man kan dra rundt i og zoome (mus, finger, klyp, rullehjul, piltaster og + / −),
  med søk, «Hele treet» og «Til meg». Trykk på en person åpner `<dialog id="dlg">` med foreldre, søsken, barn, fakta og kilder.
  Når siden er åpen, er toppen én smal linje (tilbake, tittel, søk, tema) med fanene under, og kartet fyller resten av skjermen (`--topp`).
  Faner (eieren ba om dem 15. desember 2026): Treet, Bøkene, Bilder, Statistikk, Steder og Om treet (`FANER`, `velgFane()`,
  `rute()`). Fanen står i adressen (`#bilder`, `#statistikk` …; ingen element-id-er med de navnene), og tilbakeknappen virker.
  Personer (`#<id>`) og bøker (`#bok-<id>`) åpnes over fanen man er i, og «Vis i treet» i personboksen går til treet.
  Treet bygges mens kartet vises; linjene tegnes ikke mens det er skjult (`tegnSenere`).
  Tverrstrekene får høyde (`fam[4]`) slik at de ikke krysser hverandre, og hver barneflokk står for seg under foreldrene.
  Kartet har marg på sidene og luft under, så siden kan rulles. Statistikk-fanen er regnet ut i nettleseren
  (`statistikk()`): snittalder ved død per generasjon og kjønn, bare for dem som ble over 18 år (`P[id].k` = m/k),
  et varmekart over steder (`P[id].sted`, koordinater i `D.steder`; Leaflet og leaflet.heat lastes fra unpkg med
  integrity først når fanen Steder åpnes, kartfliser fra OpenStreetMap) og «Visste du?». Ingen tidslinje.
- Bilder (eieren ba om dem 15. desember 2026, hentet fra nettet, og om flere 23. desember 2026): `D.bilder` med `f` (filen), tekst,
  kreditering, kilde, mål, gård (`g`), område (`o`), `p` (portrett) og `m` (merke foran teksten), og `P[id].bl` (nøklene). Bildene ligger som
  egne filer i `slektstre/bilde/<tilfeldig navn>.bin` (12 byte iv + AES-GCM, felles nøkkel `D.bn` inne i `ENC`) og hentes først når de skal
  vises (`bildeUrl()`, `lastBilder()`). Filnavnene skal ikke si noe om innholdet. Bildene og siden må publiseres sammen.
  Fanen Bilder er delt i områder med knapper øverst og valg for Klakegg/Bergheim, og et trykk på et bilde åpner det større
  (`<dialog id="bildedlg">`). I personboksen vises det første, resten under «N bilder til».
  Nøklene: `p_` er personens eget, sikre portrett (gir 📷 på kortet), `g_` gårder og steder, `s_` slektninger som ikke står i treet
  og portretter der det er usikkert hvem det er (merkes i teksten, aldri 📷).
  Bare portretter av døde, og bilder av gårder og bygder, fra åpne arkiv (Nasjonalbiblioteket, UiB Spesialsamlingene, Riksantikvaren,
  Norsk Folkemuseum o.l.) som er falt i det fri eller har åpen lisens (ikke NC eller ND), alltid med kreditering. Ingen bilder
  fra dødsannonser, minnesider eller sosiale medier. Fra slekta (Oscars samling, 30. desember 2026): bare gamle bilder der alle som er navngitt er døde eller bildet er svært gammelt, bilder familien har tatt selv,
  og utsnitt fra kirkebøkene. Flyfoto og bilder merket Fylkesarkivet eller NRK er ikke fri til bruk, og bilder med levende personer legges ikke ut uten at de har sagt ja. Mange gårder har samme navn: kontroller kommune, sokn eller gårdsnummer
  (Kartverkets stedsnavn) før et bilde knyttes til en person, og skriv i teksten når folk er ukjente eller bildet bare viser bygda.
- Innholdet bygger på eierens fars slektsbøker (2005 og 2021–22) og slektsfiler (GEDCOM, 30. desember 2026: 1242 personer i treet), folketellinger, kirkebøker, dødsregistre og
  aviser. Bøkene, slektsfilene og andre personopplysninger skal aldri inn i repoet, heller ikke skriptene som leser dem.
- Hver person har ett kort, også når noen er ane på flere måter. `D.par2` er de som har foreldrene et annet sted i treet: kortet får «↔», og personboksen lenker
  til foreldrene. Bare to personer med barn i to ekteskap står to steder, og det står i teksten. I bøkene stopper linjen ned til den andre forelderen, med henvisning til den andre boka.
- Navn på slekta skal bare stå inne i `ENC`, aldri i den åpne delen av `index.html` (heller ikke i faste tekster).
- `D.sb` er listen «Søskenbarn og tremenninger» under Om treet. Om levende: bare navn, slektskap og fødselsår, og ingen som er født etter 2008. Adresser, fullstendige fødselsdatoer og e-post fra slektsfilene skal aldri med.
- Lenker og opplysninger i slektsfilene som er prøvd mot kildene og funnet feil, skal ikke legges inn igjen. Det gjelder også når en ny utgave av filene kommer.
- Alle personopplysningene ligger kryptert i `ENC` (AES-GCM med en tilfeldig datanøkkel). Datanøkkelen ligger kryptert én gang per
  kode i `ENC.k` (nøkkel fra koden med PBKDF2-SHA256, 310 000 runder): hovedkoden (samme som pinkode-muren) og en familiekode (`f: 1`)
  som eieren deler med familien (15. desember 2026). Familiekoden åpner bare slektstreet og bøkene, ikke resten av skuff.no, og da
  skjules lenken til skuff.no. Derfor laster slektstreet ikke `pinmur.js`. Kodene skal aldri stå i repoet. Eieren vet at en
  firesifret kode kan knekkes av den som laster ned siden, og valgte likevel å beholde det slik.
- Dataene (`D`): `P` (personer: `name`, `first`, `last`, `yrs`, `sub`, `facts`, `src`), `S` (kilder; `u` kan være tom),
  `par` (id -> [far, mor]), `T` (tidslinje), `N` (neste steg) og `G` (oppsettet: `pos` id -> [x i kortbredder, generasjon],
  `fam` [far, mor, barn, giftår, nivå for tverrstreken], `rader` (navn per generasjon), `topp` (y per generasjon)).
  Oppsettet regnes ut før kryptering: hver person står over sine aner, ektefeller inntil hverandre, og generasjon 0–3 tett samlet.
- Endres opplysningene: dekrypter, endre, regn ut `G` på nytt hvis noen legges til, og krypter med begge kodene (hovedkoden først), ny datanøkkel, nytt salt og ny iv
  (Node `crypto` gir samme format som `crypto.subtle`: chifferteksten med 16 byte autentiseringskode til slutt). Klartekst skal aldri inn i git.
- Slektsbøker (eieren ba om dem 14. desember 2026): én PDF for Klakegg-siden (Karis aner) og én for Bergheim-siden (Oscars aner),
  laget fra de samme dataene utenfor repoet (HTML med anenummer, kapittel per generasjon, anetavle, tall, kilder og navneregister,
  satt med Paged.js i Chromium). Klartekst-utgavene og skriptene som lager dem skal aldri inn i repoet.
- Bøkene på siden (eieren ba om det 15. desember 2026): fanen «Bøkene». PDF-ene ligger bare kryptert i
  `slektstre/bok/<klakegg|bergheim>.bin` (AES-GCM, én tilfeldig nøkkel per bok). Nøkkel, iv, sidetall og `v` (hash for
  hurtiglageret) står i `D.boker` inne i den krypterte `ENC`, så bøkene kan bare åpnes med PIN-koden. Leseren
  (`<dialog id="bokdlg">`) bruker pdf.js 3.11.174 fra jsDelivr (skriptet med `integrity`, arbeideren sjekkes mot SHA-384
  før den brukes): oppslag med to sider fra 700 px (forsiden alene), én side på mobil, bla-animasjon (ikke med
  «redusert bevegelse»), sveip, piltaster, glider, «Innhold» fra bokmerkene i PDF-en, «Forstørr», «Last ned» og
  lenkene i boka (innhold, navneregister) som knapper over siden. Siste side huskes i `slekt-bok-<id>` i localStorage.
  `#bok-<id>` åpner en bok. Lages bøkene på nytt, må `.bin`-filene og siden krypteres og publiseres sammen.

## Trading (skuff.no/trading/)
- Dagshandel-bot for 8 mynter mot USDT (BTC, ETH, XRP, BNB, SOL, ADA, LINK, NEXO; SOL, ADA og LINK
  lagt til 13. desember 2026 etter ønske fra eieren; DOGE, TRX, AVAX, LTC, DOT, BCH og XLM tatt ut igjen 17. desember 2026 etter ønske fra eieren;
  NEXO lagt til 17. desember 2026 etter ønske fra eieren, med kurser fra 29. april 2022), med dashbord. Eieren ba 13. desember 2026 om en bot som starter med
  1 000 fiktive USD, tar med gebyrer og senere kan kobles til Binance, og samme dag om minst 10 strategier med 1 000 fiktive
  USD hver, som kan sammenlignes over 90–365 dager og aktiveres. Detaljer og Binance-oppsett: `trading/README.md`.
- `trading/js/motor.js` er felles for boten (Node) og dashbordet (nettleseren): indikatorer, strategiene (`FAMILIER`: 24 typer
  × `INTERVALLER` 15m/1h/4h = 72, to typer bare på 4h, pluss våre tolv egne `egen-v<n>` på alle tre lyslengdene, minus `FJERNET` (33 som tapte hvert år
  2018–2026, tatt ut 13. desember 2026 etter ønske fra eieren; kan fortsatt prøves under «Test strategi») = 77, id `<type>-<lys>`, `lagStrategi(id, overstyr)`), felles `signalInn`/`forvaltPosisjon`
  (stopp × ATR, kursmål, glidende stopp, tidsgrense), risiko, gebyrer (`simulerKjop`/`simulerSalg`: som Binance trekkes
  kjøpsgebyret i mynten og salgsgebyret i USDT, avrundet til Binance sine steg), regnskap og `backtest(data, cfg, strategi, valg)`.
  «Myntkast» er en kontroll som kjøper tilfeldig (fast `terning`, likt i backtest og live). Kjør `node --test trading/bot/test.js`.
- `trading/bot/bot.js <datamappe>` kjører én runde for alle strategiene (i papirhandel; mot Binance bare `aktive`), hver med
  egen konto i `tilstand.json` (`strategier[id]`), handlene i `handler.json` (`{id: [...]}`) og kurven i `kurve.json`
  (`{t, ref, s: {id: [...]}}`, komprimert). Sjekker stopp/kursmål for lukkede lys (papirbørsen mot minuttlys), flytter stoppen
  og kjøper bare på et ferskt signal. `--nullstill`, `--sloyfe`, `--server <port>` (lokalt dashbord, datamappen på `/trading-data/`).
- `trading/bot/backtest.js <datamappe>` tester alle strategiene på 90, 180 og 365 dager (hver periode med ny konto) og skriver
  `backtest/`. Brukes ikke lenger av dashbordet og kjøres ikke av arbeidsflyten (som sletter `backtest/` på datagrenen):
  eieren ba 18. desember 2026 om at de korte periodene regnes fra historikken som de lange (`FASTE` i dashbord.js har
  nøklene `90`, `180`, `365`, `2aar`, `4aar`, `6aar`), så alle periodene viser det samme. Bare for hånd.
- `trading/bot/historikk.js <datamappe>` kjører alle strategiene sammenhengende fra 1. januar 2018 (15-minutterslys hentet én
  gang og lagret ett år per fil i `~/.cache/skuff-trading-lys`, i GitHub sin hurtiglagring; 1h og 4h settes sammen av dem) og
  skriver `historikk/dager.json` (per strategi og døgn: endring i ln(verdi), døgnets laveste, handler, gebyrer) og
  `historikk/aar.json`. Indikatorene og kjøpssignalene regnes ut én gang per strategi og brukes om igjen for felles konto,
  hver mynt alene og utvalgene (`valg.signaler` i `backtest()`); endringer der må gi nøyaktig de samme tallene som før. `periodeStat()`/`periodeKurve()` i motor.js regner ut en periode med 1 000 USD ved start, både i
  skriptet og på dashbordet («År for år» og «Velg periode» under Strategier, «Siden 2018» på siden for en strategi).
  Uten minste ordre og avrunding, så prosentene ikke avhenger av kontoens størrelse.
- Børsene har samme grensesnitt: `bors/papir.js` (kjøp til ask, salg til bid, pluss `slure`) og `bors/binance.js`
  (testnet/live, signerte kall, stopp og kursmål som OCO-ordre på Binance). Nøkler bare som miljøvariabler
  (`BINANCE_API_KEY`, `BINANCE_API_SECRET`, live krever også `BINANCE_LIVE=ja`), aldri i repoet.
- Markedsdata fra `data-api.binance.vision` (åpent, virker fra GitHub). `api.binance.com` og testbørsen svarer 451 fra
  USA, så ekte handel kan ikke kjøres i GitHub Actions: den kjøres på eierens egen maskin med egen innstillingsfil
  (`TRADING_INNSTILLINGER`). Arbeidsflyten setter `TRADING_BARE_PAPIR=1` og gjør ingenting hvis modus ikke er `papir`.
- `trading/innstillinger.json`: modus, mynter, `aktive` (strategiene som handler mot Binance), `overstyr` (innstillinger per
  strategi), risiko, gebyr (0,1 %, `bnbRabatt`), `slure`. Ikke still inn strategiene etter beste backtest uten å si at det er
  overtilpasning; med over 40 strategier ser noen gode ut av flaks.
- Egne strategier (eieren ba 13. desember 2026 om å utvikle en sammen, i versjoner): `egen-v1`, `egen-v2` … sist i
  `FAMILIER`. En versjon som er publisert endres ikke; forbedringer blir en ny versjon. Utvikles bare på 2018–2023 med
  `node trading/bot/forsk.js <id>`, låses, og testes én gang på 2024–i dag med `--prove`. `egen-v1-1` og `egen-v2-1` (v1.1 og v2.1: v1 og v2 uten tidsgrensen på 240 timer, 17. desember 2026 etter ønske fra eieren)
  er lagt til etter at hele perioden var sett, og er ingen ærlig prøve. Det gjelder også `egen-v2-2`, `egen-v3-2` og `egen-v4-2` (lik del på v2.1, v3 og v4) og `egen-v1-2` (v1.2, samme dag: som v1.1, men hvert kjøp er
  kontoen delt likt på antall mynter, `likDel` i `risikoFor(cfg, strat, antall)`, som også gir `maksPosisjoner` = antall mynter). `egen-v5` (17. desember 2026, eieren ba om det) shorter i tillegg
  når Bitcoin er i nedtrend: signalet har `short: true`, motoren låner og selger (`simulerShort`/`bokforShort`, lånet i `konto.lan`,
  rente `laanRente` via `belastRente`, sikkerheten bundet i `storrelse`) og kjøper tilbake (`simulerDekk`/`bokforDekk`, `lukkFyll`/`bokforLukk`).
  I handlene er `side` hendelsen (`kjop` åpner, `selg` lukker) også for short, med `short: true`; dashbordet bruker `markType`/`handlingNavn`.
  Short finnes bare i papirbørsen (`shortSalg`/`dekk`), ikke i `bors/binance.js`. `egen-v6` (17. desember 2026: eieren ba om en
  strategi som slår v1.2 de siste 4 og 6 årene, og som bare kjøper, aldri låner eller shorter) er v1.2 med tre endringer: kjøper
  alt når kursen er innen `innAtr` × ATR fra toppen, stopp 3 × ATR, og selger når Bitcoin lukker under EMA `btcUt`. Forsket fram
  med hele perioden sett og 17 kontrollmynter som sjekk, så tallene er ingen ærlig prøve (se «v6» i `trading/README.md`).
  Nye egne strategier skal bare kjøpe, med mindre eieren ber om short. Alle egne finnes også på 15 minutter og 1 time
  (eieren ba om det 17. desember 2026): samme regler og like mange lys, ikke tilpasset de korte lysene. Forklaringen
  (`forklaringKortLys()`) skal alltid si det, og tallene fra forskningen gjelder bare 4 timer. På 15 minutter taper alle
  de siste 2 og 4 årene (se «Egne strategier på 15 minutter og 1 time» i `trading/README.md`). Fra v3 utvikles og prøves de
  også på andre mynter (`--mynter A,B,…`, lys fra data-api.binance.vision i hurtiglageret), fordi 2024– er sett. Familiene kan ha `intervaller`,
  `lysTrengs` (boten og backtestene henter flere lys), `marked: true` (`ind` får `ctx.alle` med alle myntene og Bitcoin)
  og egen risiko (`risikoPerHandel`, `maksAndelPerMynt` i `param`, brukt via `risikoFor`), og en brems for året eller fall fra
  toppen (`aarsLaas`/`laasRisiko`, `aarsTapsgrense`, `aarsMinus`, `toppBrems`/`bremsMin`; `bremsFaktor()`, årets start i `konto.aar`). Metode og resultater:
  «Våre egne strategier» i `trading/README.md`.
- `.github/workflows/trading-bot.yml` kjører hvert kvarter (minutt 4, 19, 34, 49) og ved endringer under `trading/` på main,
  og historikken én gang i døgnet. Alt lagres på grenen `trading-data` som én lagring uten historikk (`git commit-tree` +
  force push), så grenen ikke vokser. «Run workflow» har «nullstill» og «backtest».
- Dashbordet leser datagrenen fra raw.githubusercontent.com (lokalt `/trading-data/`, eller `?kilde=`), og henter kurser og
  lys rett fra Binance i nettleseren. Fanene er `#oversikt` (Min portefølje: de aktive strategiene), `#strategier` (tabell
  med Live og fra historikken 90/180/365 dager, Siste 2 år, Siste 4 år, Siste 6 år, År for år og Velg periode, sortering og ☆), `#strategi/<id>` (én strategi, med de samme
  periodene og myntvalget, og «Spol gjennom
  tiden»: glider og dra i grafene for å se kurs, handler, stopp og kontoverdi lys for lys, valgfri lyslengde (lys hentet
  i biter, `spolBit`) og tidslinje per mynt (`spolBaner`); også «Siden 2018» via `historikk/handler/<id>.json`); og «Alle bevegelser» for periodene fra historikken: innskudd, uttak, kjøp og salg i mynt og USD, filtrert på år
  (`detaljBev`/`bevRader`; med bare noen mynter fra `historikk/handler-solo/<id>.json`, eierens ønske 17. desember 2026), `#handler`, `#test`, `#selv`, `#om`. Aktive
  strategier lagres i nettleseren (localStorage `trading-aktive`, standard `aktive` fra innstillingene); «Min portefølje»
  viser linjen som kan kopieres til innstillingene. «Handle selv» er en egen papirkonto bare i nettleseren (`trading-selv`).
- Endres noe under `trading/js/` eller `trading/css/`: øk `?v=` i `trading/index.html` og `VERSJON` i motor.js (`MOTOR_VERSJON` i
  dashbord.js), ellers kan nettleseren blande gamle og nye filer og stoppe siden. `tegnFane()` fanger feil, så fanene alltid virker.
- Grafene tegnes av `trading/js/graf.js` (canvas, trådkors, verktøytips, piltaster, tabell med tallene; også fast tidsakse `tMin`/`tMax`, «nå»-linje `naa`, skraverte `soner` og dra med `vedDra`). Graffargene er
  CSS-variabler (`--graf-linje`, `--graf-opp`, `--graf-ned`, `--graf-ref`) kontrollert for fargeblindhet mot kortflaten i
  begge temaene; lys som stiger er hule og lys som faller er fylte, så farge ikke er eneste skille.
- Mynter: `"mynter"` i innstillingene. Hver strategi har én konto for alle myntene. Endres listen, starter papirhandelen
  på nytt (`tilstand.mynter`), og backtesten/historikken kjøres på nytt. «Dine mynter» (avkrysning under Oversikt, Strategier og Handler, localStorage
  `trading-mynter`, standard alle) styrer bare hva dashbordet viser, og gir linjen `"mynter"` til innstillingene. Tall per mynt er *bidrag* i den felles
  kontoen (avsluttede handler / startkapital): `historikk/mynter.json` (per år, med `kurs`).
  Si tydelig at de ikke er det samme som å handle bare de myntene (det gjør «Test strategi»).
  Med ikke alle mynter avkrysset viser «Strategier» de samme tabellene og kolonnene, men for 1 000 USD delt likt på dem,
  hver mynt handlet for seg (også på strategisiden; `M.soloStrategi`: hele delen kan stå i mynten; døgntall i
  `historikk/solo.json`, regnet sammen av `M.delStat`/`M.delKurve`). Alle kolonnene skal alltid vises, uansett mynter.
  For noen utvalg (alle unntatt én mynt, og BTC, ETH, XRP og BNB; eieren ba om det 17. desember 2026) regner historikken
  i tillegg ut én felles konto med bare de myntene (`historikk/utvalg/<mynter>/`, listen i `utvalg` i `aar.json`,
  handlene bare for `egen-*` på 4 timer, `M.handlerOveralt()`). Da viser periodene fra historikken den felles kontoen (`utvalg()`/`sett()` i dashbord.js,
  `deltH()` er sann bare når pengene er delt likt), fordi delt likt og felles konto ikke kan sammenlignes. Teksten under
  myntvalget skal alltid si hvilket regnestykke som vises.
- Sparing (eieren ba om det 17. desember 2026): fast innskudd i USD hver måned og uttak av en andel av beholdningen ved
  nyttår (også i tapsår), under «Siste 2 år»/«Siste 4 år»/«Siste 6 år»/«År for år» (fra 2018, tallvalget «Med sparing»: verdien ved hvert nyttår)/«Velg periode» og på strategisiden for historikken (localStorage `trading-sparing`, `M.sparing()` med
  `histRel`/`histRefRel`/`delRel`/`delRefRel`). Innskuddene følger kontoens prosentvise utvikling (en forenkling).
- Lån (eieren ba om det 17. desember 2026, i stedet for en egen v6.1 med lån): bryteren «Lån» ved siden av sparingen
  (Av, 25, 50, 100 % av kontoen, 10 % rente per år, localStorage `trading-laan`, bare krypto og bare periodene fra
  historikken). `cfg.laan` i `storrelse()`: strategien handler som om kontoen var så mye større, og det som mangler,
  lånes (høyst lån × verdien ved kjøpet). Renten på lånte USDT trekkes i `belastRente()` (`gjeld()`), og er verdiene
  under `laanGrense` (1,1) ganger lånene, selges alt (`laanNivaa()`, `TVANGSSALG`). `historikk.js` kjører alt en gang
  til per nivå (`M.LAAN_NIVAA`, egne prosesser med minnetak `MINNE_MB`) til `historikk/laan-<N>/`, med handlene bare for våre egne strategier på 4 timer;
  døgntallene får `r` (rente) og `ls`, handlene kolonnen `lan`. Dashbordet bytter datasett med `LAAN`/`hist()`/
  `byttLaan()`, og `laanMerknad()` skal alltid stå i teksten når lånet er med. Uten lån skal alle tall være helt
  uendret. Boten og backtestene låner aldri (`cfg.laan = 0`). Se «Lån» i `trading/README.md`.
- Børs (eieren ba om det 17. desember 2026): bryteren «Børs» ved siden av lånet (Binance eller Nexo Pro, localStorage
  `trading-bors`, bare krypto og bare periodene fra historikken). Bare gebyret er forskjellig (`M.BORSER`: Binance
  0,10 %, Nexo Pro 0,40 % per markedsordre, fra pro.nexo.com/fees). `historikk.js` kjører alt en gang til per børs i
  `M.BORS_EKSTRA` til `historikk/bors-<navn>/` (uten lån, handlene bare for våre egne på 4 timer); dashbordet bytter
  datasett med `BORS`/`hist()`/`byttBors()`, og `borsMerknad()` skal stå i teksten når en annen børs er valgt. Med
  Binance skal alle tall være helt uendret. Ekte handel mot Nexo er ikke bygget: API-et deres kan ikke nås fra en
  nettside (se «Børs» i `trading/README.md`), og ingenting skal sende ordre til en børs det ikke er prøvd mot.
- Aksjer og valuta (eieren ba om dem 17. desember 2026): bryteren «Krypto | Aksjer | Valuta» øverst (localStorage
  `trading-marked`, `?marked=`). Markedene blandes aldri: egne filer i `aksjer/historikk/` og `valuta/historikk/` på
  datagrenen (`trading/bot/aksjer.js [--valuta]`, døgnlys fra Yahoo Finance; aksjene justert for utbytte, Equinor som EQNR
  i USD), eget valg (`trading-aksjer`, `trading-valuta`), strategiene på døgnlys (`<type>-1d`, `M.strategiIder('aksjer'|'valuta')`,
  `M.AKSJER`, `M.VALUTAER`; SPY eller euroen i stedet for Bitcoin) og bare historikken. Alt unntatt Equinor skal kunne
  handles på Binance (eierens krav): aksjene som tokeniserte aksjer (`<ticker>BUSDT`), valutaene mot USDT. Dashbordet
  skjuler fanene, stjernene og Spol (`body.ikke-krypto .bare-krypto`) og gjør «mynt» om til «aksje»/«valuta» i teksten
  (`markedOrd`). Stooq og Euronext har robotsperre og skal ikke omgås. Se «Aksjer og valuta» i `trading/README.md`.
- Ekte handel i nettleseren (eieren ba om det 17. desember 2026): fanen `#ekte`. `trading/js/ekte.js` er motoren
  (også i Node): `EkteBors` snakker med Binance over WebSocket-API-et (`ws-api.binance.com`; signerte REST-kall stoppes
  av CORS), og `runde()` kjører oppsettene (`T.oppsett`: strategi `<type>-<15m|1h|4h>`, mynter, `valuta` USDT eller USDC,
  beløp, egen `konto` fra motor.js) med de samme signalene og stoppene som papirhandelen. Stoppen legges hos Binance
  rett etter kjøpet. Ingen lån eller short. `trading/js/ekte-ui.js` er fanen (motor hvert minutt mens siden er åpen,
  Web Locks så bare én fane kjører, tilstand i localStorage `trading-ekte`). Nøklene: Secret Key blir en WebCrypto-nøkkel
  som ikke kan leses ut (`extractable: false`) og lagres bare i nettleserens IndexedDB. Nøkler skal aldri i repoet, på
  datagrenen, i logger eller i sikkerhetskopien, og jeg skal aldri be om eller ta imot dem. USDC er med fordi Binance
  stengte USDT-parene for EØS i 2025 (`sperret`/`tillatt()`). Binance svarer 451 herfra, så alt prøves mot liksom-børsen
  `trading/bot/binance-liksom.js` (`trading/bot/test-ekte.js`, kjøres av `test.js`; i nettleseren via localStorage
  `trading-ekte-adresse`, bare på localhost). Si alltid ærlig at det ikke er prøvd mot ekte Binance. Fanen skal alltid
  vise tydelig at det er ekte penger. Regler som ikke må brytes ved endringer: hver ordre (også stoppen) får vår egen
  id og lagres før den sendes, et svar som mangler eller er «vet ikke» (5xx, -1006, -1007) avklares hos Binance før noe
  sendes på nytt, stopp og salg går foran kursene og foran nye kjøp, ingen nye kjøp når nettleseren ikke får lagret,
  innstillingene leses bare fra `innstillinger.json` ved siden av siden (aldri `?kilde=`), en avbryting som får nei
  (-2011), betyr ikke at ordren er borte før Binance er spurt, det ses etter egne stopp hos Binance før en ny legges
  inn (`egneStopp`), og et oppsett som er eldre enn det som er gjort hos Binance (`merkForeldet`, `o.foreldet`), handler
  ikke mer og kan bare fjernes. Hver av dem har en test i `test-ekte.js`. Se «Ekte handel i nettleseren» i `trading/README.md`.
- Øverst i `#ekte` står «Dette kjører nå» (`tegnMotor()`, eieren ba om det 18. desember 2026): om motoren går, og ett felt
  per oppsett med strategi, mynter, beløp og et merke fra `oppsettStatus()`. Merket skal aldri si at noe kjøper når
  motoren står. Skjemaet for nye oppsett er lukket når det finnes oppsett, og tallene fra historikken i det gjelder
  myntene som er valgt, med startdato og kalenderår (`histTall(id, bors, syms)`).
- E-post om handler (eieren ba om det 18. desember 2026): kortet «E-post når det handles» i `#ekte` sender hver handel
  til `webhotell/onskeliste/handelsvarsel.php` (tabeller `hv_*`, publiseres med ønskelisten), som sender e-post til
  adressen som er bekreftet med en knapp fra innboksen. Nettleseren har en tilfeldig varselnøkkel (localStorage
  `trading-ekte-varsel`), tjenesten bare SHA-256 av den. Dit sendes bare handlene, aldri nøklene til Binance, og
  motoren venter aldri på e-posten. Adressen skal aldri i repoet, i logger eller i svar fra tjenesten. E-posten
  settes sammen på tjeneren av kontrollerte felt og har bremser, så den ikke kan misbrukes til å sende annet.
- Papirhandel er ikke investeringsråd: dashbordet skal alltid vise tydelig om det er fiktive eller ekte penger.

## Huset (skuff.no/huset/)
- Gåbar 3D-modell (førsteperson) av eierens halvdel av en tomannsbolig: kjeller, hovedetasje og loft, med møbler, hage og nabolag.
  Eieren ba om den 14.–15. desember 2026. Bygget etter salgsbildene og -teksten; det finnes ingen plantegning, så romfordelingen
  på loftet og i kjelleren er et anslag. Adresse, finnkode, bilder og plantegninger fra annonsen skal ikke inn i repoet.
- Vi bor i venstre halvdel sett fra veien. Planen bygges i plankoordinater (x fra skilleveggen mot gavlen 0–5,4, d fra fasaden
  mot hagen 0–7,5, y opp; GK -2,25, GH 0, GL 2,6) og hele scenen speiles (`scene.scale.x = -1`). Kamera, styring og kart regner
  om: verden = (-x, y, -d). Tekst og bilder på flater må snus (`scale.x = -1`).
- Filer: `hus.js` (hovedfil: lys, himmel, GTAO, spiller, styring, kart, `window.HUSET` for testing), `js/grunn.js` (mål,
  teksturer, materialer `M`, byggeklosser `boks`/`mo`/`dor`, kollisjon `KOL`, gulv `FLATER`, `SKJUL`, `TRYKK`), `js/bygning.js`
  (vegger, vinduer, dører, trapper, tak, naboens halvdel utenfra), `js/inne.js` (innredning, lysbrytere, peis, TV, vaskemaskin)
  og `js/ute.js` (terreng, garasjer med takterrasse, trapper, terrasse, hage med gress i vind, nabolag).
- Alt fast slås sammen per materiale (`legg` → `byggBotter`). Ting man kan trykke på er egne mesher i `TRYKK` med
  `userData.handling = { tekst(), gjor() }`; vegger og gulv i `SKJUL` hindrer at man trykker gjennom vegger.
- Lys: hver lampe er en kilde i `LYSKILDER` som hører til et rom i `ROMLYS` med bryter. Et fast antall punktlys (6, mobil 4)
  flyttes til de nærmeste lampene som er på. Kveld slår på alle romlys.
- Kvalitet (✨): «hoy» bruker EffectComposer med GTAO og MSAA, «lav» tegner rett. «lav» er standard overalt; valget lagres
  i localStorage `huset-kval` bare når man trykker på ✨. Oppløsningen (`pr`, 0,6 til 1,5, mobil 1,25) går ned når det tegnes
  under ca. 40 bilder i sekundet (`tilpassOpplosning`). Himmelen tegnes til et kubekart bare når sola flyttes, gresset er
  delt i ruter på 5 x 5 m som skjules langt unna (`gressAvstand`), og skyggene tegnes på nytt først når en dør har stoppet.
- Gåing: flatene i `FLATER` er det man står på. Der man går gjennom en vegg (dører, terskler, overgangen fra trappa til
  loftet), må det ligge en flate, ellers faller man gjennom. Spilleren er 0,22 m bred til hver side, så åpninger må være
  over 0,44 m. Test ruter med tastene etter endringer i trapper og vegger.
- «Tilpass» i ?-menyen: høyden din (150–200 cm, standard 180; øynene 11 cm under) og synsvinkelen (bredden, 60–120°,
  standard 100°; loddrett høyst 90° liggende og 105° på høykant). Lagres i localStorage `huset-innst`. Eieren syntes alt
  så for stort ut. Gangfart 2,2 m/s, løping 4 m/s.
- Hovedtrappa starter 0,7 m fra ytterveggen mot veien (`T0` i bygning.js), med repos foran. Den går rett opp langs gavlen
  til `DV` (8 trinn) og har så tre svingtrinn som dreier 90° mot skilleveggen (kiler fra hjørnet ved entréveggen,
  `grunnflate` i grunn.js; gangflaten stiger med vinkelen). Man kommer opp i enden av gangen og ser rett på baderomsdøra.
  Kjellertrappa under den går fra døra i entreen (d 2,9) ned til d 0,9.
- Loftet: badet foran mot skilleveggen går rundt enden av gangen (`LOFT.badGang`), med døra i enden av gangen. Det minste
  rommet (foran mot gavlen) er «Kontoret». Kledning og fliser på vegger med dører må ha hull for åpningen.
- Dører kan åpnes og lukkes også ved å se gjennom døråpningen (`D.handling`, `boksTreff` i hus.js); ting man ser på går foran.
- Three.js 0.170.0 fra jsDelivr (import map med `three/addons/`). Teksturene i `tekstur/` er CC0 fra Poly Haven (`LISENS.txt`).
  Øk `?v=` på `hus.js` i `index.html` ved endringer.
