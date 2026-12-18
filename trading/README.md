# Trading-boten (skuff.no/trading/)

En dagshandel-bot for 8 kryptomynter mot USDT (se «Myntene»), med dashbord. Den har 77 strategier (24 typer på 15-minutters,
1-times og 4-timers lys og to typer bare på 4-timers lys, minus de 33 som tapte penger hvert år siden 2018, pluss våre
egne v1–v6, v1.1, v1.2, v2.1, v2.2, v3.2 og v4.2 på alle tre lyslengdene, se «Våre egne strategier»), og hver av dem handler med sine egne 1 000 fiktive USD (papirhandel) på ekte kurser fra Binance,
med Binance sine gebyrer, kjøps-/salgskurser og avrundingsregler. Én gang i døgnet kjøres alle strategiene sammenhengende
fra 2018 til i går (historikk), og alle periodene på dashbordet (90, 180 og 365 dager, siste 2, 4 og 6 år, år for år og
velg periode) regnes fra den. På dashbordet kan man sammenligne dem, se hvordan hver av dem har handlet, og
stjernemerke («aktivere») de man vil bruke. Den samme koden kan senere handle på Binance med de aktive strategiene
(testbørsen først, så ekte penger).

## Slik henger det sammen

| Del | Fil |
| --- | --- |
| Motor: indikatorer, strategiene, risiko, gebyrer, regnskap, backtest | `js/motor.js` (brukes av både boten og dashbordet) |
| Boten: én runde for alle strategiene per kjøring | `bot/bot.js` |
| Backtest av alle strategiene (90, 180 og 365 dager med ny konto; brukes ikke lenger av dashbordet, bare for hånd) | `bot/backtest.js` |
| Historikk: alle strategiene fra 2018 til i dag (År for år, Velg periode) | `bot/historikk.js` |
| Forskning på egne strategier (utviklings- og prøveperiode) | `bot/forsk.js` |
| Markedsdata (åpent API, ingen nøkkel) | `bot/marked.js` |
| Papirbørs (fiktive penger) | `bot/bors/papir.js` |
| Binance (testbørs eller ekte) | `bot/bors/binance.js` |
| Innstillinger | `innstillinger.json` |
| Dashbordet | `index.html`, `js/dashbord.js`, `js/graf.js`, `css/stil.css` |
| Tester | `bot/test.js` (`node --test trading/bot/test.js`) |

- `.github/workflows/trading-bot.yml` kjører boten hvert kvarter på GitHub (og når noe under `trading/` endres på `main`),
  og historikken når forrige er over 20 timer gammel. Alt lagres på grenen `trading-data`: `tilstand.json`,
  `handler.json`, `kurve.json` og mappen `historikk/` (`aar.json`, `dager.json` og resten, se under). Den egne backtesten
  (`backtest/`) kjøres ikke lenger, og arbeidsflyten tar mappen bort fra grenen (se «Korte perioder» under). Kursene til historikken (15-minutterslys siden 2017, ca. 70 MB) ligger i GitHub sin
  hurtiglagring (actions/cache), så bare de nye hentes fra Binance. Grenen har bare én lagring, som erstattes
  hver gang. Dashbordet leser filene derfra (raw.githubusercontent.com).
- «Run workflow» under Actions: «nullstill» starter papirhandelen på nytt, «backtest» kjører historikken med en gang.
- `"aktiv": false` i innstillingene stopper nye kjøp. Åpne posisjoner forvaltes fortsatt (stopp, kursmål, tidsgrense).
- `"overstyr": { "tilbaketrekk-1h": { "stoppAtr": 2.5 } }` endrer innstillingene for én strategi (i boten og backtesten).
  «Test strategi» i dashbordet lager teksten.

## Myntene

Boten handler 8 mynter på Binance mot USDT: BTC, ETH, XRP, BNB, SOL, ADA, LINK og NEXO (`"mynter"` i `innstillinger.json`). Fram til 13. desember 2026 var det bare de fire første;
eieren ba da om ti til og om å kunne velge mynt for mynt. DOGE, TRX, AVAX, LTC, DOT, BCH og XLM var med fra 13. til 17. desember 2026, og
ble tatt ut etter ønske fra eieren (papirhandelen startet da på nytt). NEXO ble lagt til 17. desember 2026 etter ønske fra
eieren (papirhandelen startet på nytt igjen). NEXO kom på Binance 29. april 2022, så den handles først derfra, og den er
mye mindre og mindre omsatt enn de andre sju. Tallene merket «7 mynter» lenger ned i denne filen er fra før NEXO kom med.
På dashbordet er de de samme som når NEXO ikke er krysset av (felles konto for de sju andre, se «Felles konto for flere utvalg»). Endres listen, starter papirhandelen på nytt (boten lagrer
myntene i `tilstand.json`), og historikken regnes ut på nytt ved neste kjøring.

Hver strategi har én konto for alle myntene, med høyst fire åpne handler samtidig og høyst 30 % i én mynt. Med flere
mynter blir det flere signaler å velge mellom, så resultatene er ikke de samme som med fire mynter. Tallene og
lærdommene lenger ned i denne filen (pakke 2, v1–v4) er regnet med de fire første myntene.

På dashbordet:
- **Dine mynter** (under «Oversikt», lagres i nettleseren som `trading-mynter`): hvilke mynter man ser i myntkortene,
  kursgrafene, under «Handler» og i tallene per mynt. Linjen `"mynter": [...]` kan kopieres til innstillingene når
  boten skal handle med ekte penger. Papirhandelen på GitHub handler alltid alle myntene i innstillingene.
- **Mynter** under «Strategier» og «Handler»: de samme avkrysningsboksene som «Dine mynter». Er alle krysset av, vises
  hele kontoen; ellers vises tallene for de avkryssede myntene. Under «Handler» og på siden for én strategi vises
  *bidraget*: gevinst og tap etter gebyrer på avsluttede handler i mynten, i prosent av startkapitalen (for «År for år»:
  av verdien ved årets start). Åpne handler er ikke med. Med bare noen av myntene ville strategien handlet annerledes
  (kapitalen og plassene til fire handler ville gått til dem), så for et ekte svar brukes «Test strategi», som har dine
  mynter som standard.
- **Dine mynter, delt likt**: når ikke alle myntene er krysset av, viser «Strategier» (90/180/365 dager, «Siste 2 år»,
  «Siste 4 år», «Siste 6 år», «År for år» og «Velg periode») og siden for én strategi (fliser, verdigrafen og «År for år»; myntvalget
  står også der) de samme tabellene med de samme kolonnene, men regnet for 1 000 USD delt likt på de avkryssede
  myntene, der hver mynt handles for seg med sin del (samme regler, men hele delen kan stå i mynten,
  `M.soloStrategi`). Pengene deles ved periodens start og omfordeles ikke. Mynter som kom på Binance senere, står som
  kontanter til de kom, også i «Kjøp og hold». «Største fall» regnes av summen av hver mynts laveste verdi i døgnet,
  så det er et anslag. Dette er ikke helt det samme som én felles konto med bare disse myntene (det gjør
  «Test strategi»), men det gir et ekte regnet tall for hvert utvalg. «Live» har bare den felles kontoen, og får i
  tillegg kolonnen «Bidrag fra dine mynter». Utregningen er `delStat`/`delKurve` i motor.js. «Spol gjennom tiden»,
  handlene og «Per mynt» på strategisiden er fortsatt fra den felles kontoen, med dine mynter først.
- **Felles konto for noen utvalg** (17. desember 2026, etter ønske fra eieren): tallene for alle myntene (én felles konto)
  og tallene for et utvalg (pengene delt likt, hver mynt for seg) er to ulike regnestykker og kan ikke sammenlignes
  rett. Eksempel fra v5 siden 2018: alle sju +19 596 % (felles konto), mens «alle unntatt ADA» ga +219 % delt likt. For
  de vanligste utvalgene regner historikken derfor også ut én felles konto med bare de myntene: alle unntatt én (åtte
  utvalg; «alle unntatt NEXO» er de sju myntene fra før NEXO kom med), og BTC, ETH, XRP og BNB. Når valget er et av dem, viser «Siste 2/4/6 år», «År for år», «Velg periode» og
  «Siden 2018» den felles kontoen (v5 uten ADA: +11 958 %, altså 71 % i året mot 80 % med alle). Indikatorene og
  markedsfilteret (Bitcoin) er de samme som med alle myntene. Andre utvalg vises fortsatt delt likt, og teksten under
  myntvalget sier alltid hvilket regnestykke som vises. 90/180/365 dager har bare delt likt. Filene ligger i
  `historikk/utvalg/<mynter>/` (`aar.json`, `dager.json`, `mynter.json`, og `handler/` bare for våre egne strategier på
  4-timers lys, `M.handlerOveralt()`, så «Alle bevegelser» og «Spol» finnes bare for dem; på 15 minutter har én strategi
  opptil 18 000 handler, og med ni utvalg og tre lånenivåer ville det blitt rundt 1 GB), og listen står i `utvalg` i `historikk/aar.json`
  (`utvalgFor()` og `regnUtvalg()` i historikk.js, `utvalg()`/`sett()` i dashbord.js). Det samme gjelder aksjene og
  valutaene (alle unntatt én).
- **Perioder**: «90 dager», «180 dager», «365 dager», «Siste 2 år», «Siste 4 år» og «Siste 6 år» (90, 180, 365, 730, 1 461 og
  2 191 døgn fram til og med i går) er faste valg både under «Strategier» og på siden for én strategi, regnet fra historikken
  som «Velg periode» (`FASTE` i dashbord.js). Alle har de samme kolonnene, sparing, lån, børs, «Alle bevegelser» og «Spol».
- **Korte perioder** (eieren ba om det 18. desember 2026): 90, 180 og 365 dager var før en egen backtest (`bot/backtest.js`)
  der hver periode startet med ny konto og tom beholdning, med egen visning (handlene som tabell, per mynt og kursgraf).
  Nå regnes de fra historikken som de lange periodene, så de viser det samme som «Siste 2 år». Forskjellen: i historikken
  er en handel som var åpen ved starten av perioden, med (kontoen har gått siden 2018 og regnes om til 1 000 USD ved
  starten), og perioden slutter i går i stedet for nå. Tallene ble omtrent de samme (Egen v6 på 4 timer, 365 dager:
  −1,9 % i den gamle backtesten, −1,6 % fra historikken). «Min portefølje» viser «Siste 365 dager» fra historikken (alle
  myntene i én konto; døgntallene hentes når det finnes aktive strategier). Aksjer og valuta har nå også de korte periodene.
- På siden for én strategi: «Spol gjennom tiden» (papirhandelen og alle periodene fra historikken): en
  glider over hele perioden, der man drar fram og tilbake (også i grafene og tidslinjen, eller med «Spill av», ett lys
  om gangen eller «Forrige/Neste handel»). Lengden på hvert lys velges (15 min, 1 time, 4 timer, 1 døgn, 1 uke), og
  lysene hentes fra Binance i biter på 1 000 etter hvert som man spoler, så også 15 minutter over flere år virker.
  Den viser kursen i én mynt fram til tidspunktet med kjøp og salg, kjøpspris og stopp og skravert mens boten eier
  mynten, en tidslinje med én rad per mynt (når boten eide den, med kjøp og salg; trykk på en rad for å se mynten),
  kontoens verdi med en «nå»-linje, hva boten eier og de siste handlene. Stoppen er den som ble satt ved kjøpet (en
  glidende stopp flyttes senere, men det lagres ikke). Kontoverdien er lest av kurven, så den er omtrentlig mellom
  punktene. For historikken lagrer `historikk.js` alle handlene i `historikk/handler/<id>.json` med beløpene som andel
  av kontoen (kjøringen bruker en kunstig stor konto); dashbordet ganger dem med verdien i grafen.
- **Alle bevegelser** (siden for én strategi, periodene fra historikken): én tabell med innskudd ved start og hver måned,
  uttak ved nyttår, kjøp og salg (også short og kjøpt tilbake), med antall mynter, kurs og beløp i USD, filtrert på år og
  på «Inn og ut» eller «Kjøp og salg», med summer for året og CSV. Beløpene er andelen fra kjøringen ganget med kontoen i
  grafen (med sparing når den er valgt). Med bare noen mynter brukes `historikk/handler-solo/<id>.json` (hver mynt alene i
  egen konto, andelen er av den myntens konto). Mynter kjøpt før perioden som fortsatt var åpne, står som «Eide ved start».
  Kolonnen `vekst` i handlefilene er kontoens verdi rett før handelen delt på verdien ved start i 2018, så beløpet regnes
  av kontoen ved handelen og ikke ved starten av døgnet (kursen kan falle mye i løpet av et døgn). Et kjøp viser
  resultatet av handelen i parentes, eller «(eies)» når den fortsatt er åpen.
- **Sparing** (under «Siste 2 år», «Siste 4 år», «Siste 6 år», «År for år» og «Velg periode» i «Strategier», og på siden for én strategi for
  periodene fra historikken,
  lagres i nettleseren som `trading-sparing`): et fast beløp i USD som settes inn den 1. i hver måned, og en andel i
  prosent av beholdningen som tas ut ved hvert nyttår (også i tapsår). Tabellen får kolonnene «Satt inn»,
  «Verdi til slutt», «Tatt ut» og «Gevinst med sparing» (verdi + uttak − innskudd), og strategisiden fliser og en graf
  med det som er satt inn (stiplet). Regnet med `M.sparing()` på døgntallene: pengene, også det som settes inn senere,
  følger den samme prosentvise utviklingen som kontoen. Det er en forenkling: ekte innskudd ville stått som kontanter
  til neste kjøp. Kjøp og hold regnes på samme måte. «Per år med sparing» er internrenten (`M.internrente`): avkastningen per år på
  pengene fra den dagen de ble satt inn, sammenlignbar med «Snitt per år». Den blir lavere enn uten sparing når de beste
  årene kom tidlig, fordi det meste av pengene da ikke var satt inn ennå. Under «År for år» regnes sparingen fra 1. januar 2018, og valget «Med sparing»
  viser verdien ved hvert nyttår etter uttaket, med uttaket under. I sparegrafen på strategisiden er hvert nyttår en stiplet loddrett linje med
  uttaket over (`hendelser` i graf.js), og hele teksten i verktøytipset.
- **Lån** (bryteren «Lån» ved siden av sparingen, eieren ba om den 17. desember 2026; lagres i nettleseren som
  `trading-laan`): Av, eller 25, 50 eller 100 % av kontoen kan lånes, til 10 % rente per år. Gjelder de samme periodene
  som sparingen, bare for krypto. Papirhandelen er alltid uten lån (`cfg.laan = 0` i `bot.js`, og i `backtest.js`),
  og kjøp og hold er alltid uten lån.
  - **Slik regnes det** (`cfg.laan` i `storrelse()`): strategien handler som om kontoen var så mye større. Med 2 000 USD
    og 50 % lån handles det for inntil 3 000 USD: hvert kjøp, grensen per mynt og reserven regnes av verdien × 1,5, og
    det som mangler i USDT, lånes. Lånet er høyst 50 % av verdien når det kjøpes. Faller kursene etterpå, blir andelen
    større. Renten (`laanRente`, 10 % per år) trekkes fortløpende av det som er lånt og legges til lånet
    (`belastRente()`, `gjeld()`). Slår en stopp inn midt i et lys, betales rente for hele lyset.
  - **Tvangssalg**: er verdiene mindre enn 1,1 ganger lånene (`laanGrense`, som Binance Cross Margin) på lysets
    dårligste kurser (`laanNivaa()`), selges alt på kursen der dekningen var 1,1. Det har aldri skjedd i historikken for
    noen av de 77 strategiene: laveste dekning med 100 % lån var 1,77 for dem som bare kjøper (1,54 med én mynt alene), og
    1,25 for v5 (som også shorter; 1,22 på 15-minutterslys). Stoppene i backtesten selger på stoppkursen. I et krakk kan ekte salg bli dårligere, og Binance tar et
    eget gebyr ved tvangssalg. Ingen av delene er med.
  - **Dataene**: `historikk.js` kjører alt en gang til per nivå (`M.LAAN_NIVAA`, hvert nivå i sin egen prosess) og
    skriver `historikk/laan-<N>/` med de samme filene som ellers (også `solo.json` og `utvalg/`), men `handler/` og
    `handler-solo/` bare for våre egne strategier på 4-timers lys (`M.handlerOveralt()`). `aar.json` i hovedmappen har `laan` (nivåene som er regnet ut;
    bryteren lages av listen). Døgntallene får `r` (renten i ppm av verdien) og `ls` (største lån, laveste dekning,
    antall tvangssalg), og handlene kolonnen `lan` (lånet rett etter handelen). Uten lån er alle filene som før, og
    alle tallene uten lån er helt uendret. Ca. 45 MB ekstra per nivå.
  - **Dashbordet** (`LAAN`, `hist()`, `byttLaan()` i dashbord.js): tabellen får kolonnen «Renter på lånet»,
    strategisiden flisene «Renter på lånet», «Største lån» og «Laveste dekning», og «Alle bevegelser» kolonnen «Lån
    etter». Teksten under tabellene og grafene sier alltid at lånet er med (`laanMerknad()`).
  - **Resultater** (7 mynter i felles konto, til 17. desember 2026; største fall er siden 2018):

    | | Uten lån | 25 % | 50 % | 100 % |
    |---|---|---|---|---|
    | v6, siste 4 år | +325 % | +461 % | +614 % | +972 % |
    | v6, siste 6 år | +4 062 % | +7 464 % | +13 884 % | +39 599 % |
    | v6, siste 2 år | −5 % | −7 % | −8 % | −12 % |
    | v6, største fall | 24 % | 29 % | 34 % | 41 % |
    | v1.2, siste 4 år | +171 % | +218 % | +266 % | +345 % |
    | v1.2, siste 6 år | +1 806 % | +2 917 % | +4 475 % | +9 090 % |
    | v1.2, siste 2 år | −10 % | −12 % | −15 % | −21 % |
    | v1.2, største fall | 25 % | 30 % | 35 % | 44 % |

  - **Forbehold**: lånet gjør alt større, også tapene (se siste 2 år). Tallene er fra den samme historikken som
    strategiene er utviklet på, så de er ingen ærlig prøve. Ekte lånerente varierer fra time til time, og
    `bors/binance.js` kan ikke låne.
- **Børs** (bryteren «Børs» ved siden av lånet, eieren ba om den 17. desember 2026; lagres i nettleseren som
  `trading-bors`): Binance eller Nexo Pro. Bare gebyret er forskjellig: kursene er de samme (fra Binance), siden Nexo
  ikke har historiske kurser i API-et sitt. `M.BORSER` har satsene for en markedsordre på laveste trinn uten rabatter:
  Binance 0,10 %, Nexo Pro 0,40 % (0,30 % for ordre som blir stående; under 10 000 USD omsatt på 30 dager, fra
  pro.nexo.com/fees lest 17. desember 2026; halvparten når gebyret betales med NEXO-mynten, som ikke er regnet inn).
  - **Dataene**: `historikk.js` kjører alt en gang til per børs i `M.BORS_EKSTRA` (etter lånenivåene, i egen prosess)
    og skriver `historikk/bors-<navn>/` med de samme filene som ellers, og handlene bare for våre egne strategier på
    4-timers lys, som for lånene. `aar.json` i hovedmappen har `borser` (dem som er regnet ut) og `borsBedt`. Alle
    tallene for Binance er helt uendret. Å regne om fra de samme handlene ble prøvd og forkastet: det ga opptil 20
    prosentpoeng for høy avkastning over seks år for strategier med mange handler, fordi størrelsen på kjøpene, pausene
    etter tap og bremsene avhenger av kontoens verdi.
  - **Dashbordet** (`BORS`, `hist()`, `byttBors()`, `borsMerknad()` i dashbord.js): gjelder de samme periodene som
    lånet og sparingen. Lån er bare regnet ut med Binance sine gebyrer, så lånebryteren er slått av når en annen børs
    er valgt. Papirhandelen er alltid med Binance sine gebyrer.
  - **Ekte handel**: skjemaet for nye oppsett har valget «Børs», men bare Binance kan kobles til. Nexo Pro tar bare
    imot ordre som REST-kall med egne hoder (`X-API-KEY`, `X-NONCE`, `X-SIGNATURE`), som en nettside ikke får sende
    uten at børsen tillater det (CORS), og WebSocket-en deres gir bare kurser og ordreoppdateringer. Adressen i
    dokumentasjonen (`pro-api.nexo.io`, sist endret april 2023) svarte med Cloudflare-feil 1016 herfra 17. desember
    2026, og Nexo har ingen testbørs. Derfor er ingenting bygget som sender ordre til Nexo.
  - **Tallene** (felles konto, 8 mynter, til 17. desember 2026; Binance → Nexo Pro):

    | | Siste 2 år | Siste 4 år | Siste 6 år | Siden 2018 |
    |---|---|---|---|---|
    | v6, 4 timer | −6,7 % → −15,0 % | +277,0 % → +204,9 % | +3 129 % → +2 346 % | +8 260 % → +5 603 % |
    | v1.2, 4 timer | −9,4 % → −17,4 % | +155,6 % → +106,8 % | +1 392 % → +1 038 % | +2 390 % → +1 593 % |
    | v4, 4 timer | −5,2 % → −11,1 % | +59,8 % → +57,7 % | +296,9 % → +273,4 % | +901,3 % → +674,2 % |
    | v5, 4 timer | +38,4 % → +5,8 % | +204,8 % → +75,5 % | +1 962 % → +732,8 % | +22 866 % → +6 306 % |
    | v6, 1 time | −16,9 % → −45,6 % | +64,8 % → −33,3 % | +273,2 % → +1,3 % | +979,7 % → +90,9 % |
    | v1.2, 1 time | −8,5 % → −26,0 % | +51,7 % → −19,6 % | +222,3 % → +20,4 % | +613,7 % → +58,7 % |
    | v2.1, 1 time | −35,6 % → −45,1 % | +155,6 % → +18,8 % | +2 707 % → +655,3 % | +17 421 % → +2 258 % |
    | v6, 15 minutter | −65,2 % → −76,1 % | −68,4 % → −89,9 % | −74,2 % → −97,5 % | −65,4 % → −99,1 % |
    | Kjøp og hold | −67,5 % → −67,6 % | +82,9 % → +82,4 % | +630,6 % → +628,4 % | +1 748 % → +1 743 % |

    Fire ganger så høyt gebyr koster lite for strategiene med få handler (v6 og v1.2 på 4 timer: rundt 500 handler på
    ni år) og nesten alt for dem med mange. Av de tolv egne på 1 time er bare én i pluss de siste 4 årene med
    Nexo-gebyr (åtte med Binance), og på 15 minutter taper alle tolv i alle periodene. Av alle 77 strategiene er 28 i
    pluss siden 2018 med Nexo-gebyr, mot 54 med Binance. Forbehold: tallene er sett i ettertid, kursene er Binance sine
    (Nexo har færre kjøpere og selgere, så forskjellen mellom kjøps- og salgskurs er trolig større enn `slure` regner
    med), og rabatten for å betale gebyret med NEXO er ikke med.
- På siden for én strategi: «Per mynt» (dine mynter først, med summer) og «Per mynt, år for år» med myntens egen
  kursendring under hvert tall.

Dataene: `historikk/mynter.json` har `strategier[id][SYM][år] = [bidrag, handler, vunnet]` og `kurs[SYM][år]`.
Hver mynt alene: `solo` i `mynter.json` (per år) som `[vekstfaktor, handler, vunnet]`, og døgn for døgn i
`historikk/solo.json` (`{start, dager, ref, s: {id: {SYM: …}}}`). Døgntallene har samme form som i `dager.json`.

## Strategiene

Strategiene står i `FAMILIER` i `js/motor.js`. Hver har et kjøpssignal (`inn`), eventuelt et eget salgssignal (`ut`), og
felles stopp-tap (× ATR), kursmål, glidende stopp og tidsgrense. Id-en er `<type>-<lys>`, for eksempel `macd-4h`.

| Type | Kjøper når | Selger når |
| --- | --- | --- |
| Tilbaketrekk i opptrend | RSI snur opp fra under 40 mens kursen er over EMA 200 og EMA 21 over EMA 55 | kursmål 4 × ATR, glidende stopp |
| Utbrudd med volum | kursen lukker over toppen for perioden med høyt volum, i opptrend | glidende stopp |
| Bollinger-sprett | kursen lukker under nedre Bollinger-bånd med RSI under 30 | tilbake ved midten av båndet |
| EMA-kryss 9/21 | EMA 9 krysser over EMA 21 over EMA 200 | EMA 9 krysser under |
| MACD-kryss | MACD krysser over signallinjen over EMA 200 | MACD krysser under |
| RSI-2 (Connors) | RSI(2) under 10 over SMA 200 | kursen lukker over SMA 5 |
| Supertrend | Supertrend snur opp (stopp på linjen) | Supertrend snur ned |
| Skilpadde (Donchian 55/20) | ny 55-lystopp | under 20-lysbunnen |
| Momentum | rask stigning over en terskel, over EMA 50 | glidende stopp |
| Stokastisk kryss | %K krysser over %D under 20 i opptrend | %K over 80, kursmål 3 × ATR |
| Z-score | mer enn 2 standardavvik under SMA 50 | tilbake over snittet |
| Bollinger-klem | bryter ut over øvre bånd etter en periode med smale bånd | glidende stopp |
| Heikin-Ashi-trend | to grønne Heikin-Ashi-lys etter et rødt, over EMA 200 | første røde lys |
| Myntkast (kontroll) | tilfeldig | stopp og kursmål |

Pakke 2 (desember 2026): kjente strategier fra bøker, forskning og ideer som er vanlige på TradingView. Alle er skrevet
på nytt her ut fra den offentlige beskrivelsen av indikatoren. Ingen kode er kopiert, og ingenting er hentet automatisk
fra TradingView.

| Type | Kjøper når | Selger når |
| --- | --- | --- |
| Gullkors 50/200 døgn (bare 4t) | snittet for 50 døgn er over snittet for 200 døgn og kursen over det raske | dødskorset (raskt under tregt), stopp 4 × ATR |
| Tidsserie-momentum (bare 4t) | kursen er høyere enn for 30 døgn siden | kursen er lavere enn for 30 døgn siden |
| Keltner-utbrudd | lukker over EMA 20 + 2 × ATR, over EMA 200 | under EMA 20 |
| ADX-trend | +DI krysser over −DI med ADX over 25, over EMA 200 | −DI over +DI |
| Ichimoku-skyen | Tenkan krysser over Kijun med kursen over skyen | kursen lukker under Kijun |
| Parabolic SAR | SAR snur under kursen, over EMA 200 (stopp på SAR) | SAR snur over kursen |
| Trend med Chandelier-stopp | kursen krysser over EMA 50 mens EMA 50 er over EMA 200 | under toppen for 22 lys − 3 × ATR |
| Adaptivt snitt (KAMA) | kursen krysser over KAMA (10/2/30), over EMA 200 | under KAMA |
| Hull-snitt | Hull-snittet (55) snur opp, over EMA 200 | Hull-snittet snur ned |
| Aroon-kryss | Aroon opp krysser over Aroon ned og er over 70, over EMA 200 | Aroon ned over Aroon opp |
| Williams %R-sprett | %R snur opp fra under −80 over SMA 200 | %R over −20 |
| Volum-trend (OBV) | OBV krysser over sin EMA 20, med kursen over EMA 100 | OBV under snittet |

**Tatt ut 13. desember 2026:** de 33 strategiene som tapte penger i hvert eneste år 2018–2026 (`FJERNET` i
`js/motor.js`): alle på 15-minutters lys unntatt Skilpadde, RSI-2 på alle lys, og på 1-times lys Bollinger-sprett,
Momentum, Stokastisk, Z-score, Heikin-Ashi, KAMA, Williams %R og myntkastet. Boten, backtesten og historikken kjører
dem ikke lenger, men de kan fortsatt prøves under «Test strategi». Myntkastet på 4-timers lys er beholdt som kontroll.

Myntkastet er med for å vise hva flaks gir etter gebyrer. En strategi som ikke slår det tydelig, har ikke vist noe.

Felles risiko: høyst 1 % av verdien risikeres per handel og høyst 30 % i én mynt, ingen nye kjøp resten av dagen etter
3 % fall, og to timers pause i en mynt etter en tapshandel. Nødstoppen (ingen nye kjøp etter 20 % fall fra toppen) er
slått av i sammenligningen, så man ser hele perioden. Dashbordet viser når den ville slått inn. Mot Binance gjelder den.

Backtest over de siste 12 månedene (desember 2025 til desember 2026, et år der de fire myntene falt ca. 52 % samlet):
bare Bollinger-klem på 4-timers lys gikk i pluss (+4 %, 30 handler). Strategiene på 4-timers og 1-times lys tapte
for det meste 1–25 %, og alle på 15-minutters lys tapte 20–75 %, mest på gebyrer, omtrent som myntkastet.
Gebyrene avgjør: 0,1 % per handel er 0,2 % per runde, og på 15-minutterslys er bevegelsene for små til å dekke det.
Med over 40 strategier vil noen se gode ut av flaks, og et år med historikk sier lite om fremtiden. Ikke velg strategi bare
etter beste backtest (overtilpasning). Se også om den holder seg i papirhandelen fremover.

## Historikk fra 2018

`bot/historikk.js` kjører alle strategiene i én sammenhengende kjøring fra 1. januar 2018 til siste hele døgn. 1 time og
4 timer settes sammen av 15-minutterslysene, slik Binance gjør. For hvert døgn lagres endringen i verdien, døgnets
laveste verdi, antall handler og gebyrene (`dager.json`). Av det regner `periodeStat()` i `js/motor.js` ut hvilken som
helst periode, med 1 000 USD ved starten av perioden: i `aar.json` for hvert år, og på dashbordet for «Velg periode».
Kjøringen har ingen minste ordre og ingen avrunding til Binance sine steg, så prosentene blir de samme uansett hvor
stor kontoen er (ellers blir strategier som taper nesten alt, stående fast under minste ordre). En handel som var åpen
ved starten av en periode, er med. Derfor kan et år avvike noen prosentpoeng fra en egen kjøring som starter tom 1. januar.
Mynter som kom på Binance senere (XRP mai 2018, og for eksempel SOL, AVAX og DOT i 2020), handles fra de kom. Kjøp og
hold for en periode er snittet av myntene som fantes ved starten av perioden.

Hele kjøringen (77 strategier, hver mynt alene og ni utvalg med egen felles konto, og det samme en gang til for hvert
lånenivå: 25, 50 og 100 %, se «Lån» over) tar ca. fem minutter på en maskin med fire kjerner. Lånenivåene regnes ut
samtidig med resten i hver sin prosess (de startes så snart lysene er hentet), og hver prosess har et minnetak på
2,3 GB (`MINNE_MB`; uten det brukte hver av dem opptil 3,6 GB, og maskinen gikk tom). Da våre egne strategier kom på 15
minutter og 1 time (17. desember 2026), ble kjøringen lagt om uten at ett eneste tall endret seg: indikatorene og
kjøpssignalene regnes ut én gang per strategi og brukes om igjen for felles konto, hver mynt alene og utvalgene
(`valg.signaler` i `backtest()`), Bitcoin-filteret regnes ut én gang per lyslengde (`btcLinje()`), og glidende topp og
bunn regnes bare om når det gamle ytterpunktet glir ut av vinduet. Den ble også tre til
elleve ganger raskere 17. desember 2026 uten at tallene endret seg: strategiene skriver en statustekst med kursen for
hvert lys, og `prisTekst()` laget et nytt tallformat hver gang (over halvparten av tiden). Nå lages formatet én gang,
`osloDato()` husker datoen til døgnet skifter, og `backtest()` finner lyset for hvert tidspunkt med en peker per mynt
i stedet for et oppslag.

Resultater 2018 til desember 2026 med de fire første myntene (kjøp og hold av like mye i hver mynt: +1 837 %, mest takket være BNB):
- Bare 11 av de 42 ferdige strategiene tjente penger over hele perioden, og ingen av dem slo kjøp og hold. Best var Skilpadde 4t (+515 %,
  ca. 22 % i året), EMA-kryss 4t (+356 %) og EMA-kryss 1t (+285 %). De beste trendstrategiene på 4 timer tapte
  mindre i de dårlige årene (2018, 2022, 2026) og tjente mindre i de gode.
- Alle strategiene på 15-minutters lys tapte nesten alt (−82 til −100 %), år etter år, på gebyrene. Det samme gjorde
  myntkastet på 15 minutter og 1 time.
- Pakke 2 (lagt til etterpå, så tallene er sett i ettertid): 15 av de 32 nye tjente penger. Best var Tidsserie-momentum
  4t (+1 438 %, største fall 30 %), Keltner-utbrudd 4t (+854 %, fall 21 %) og Hull-snitt 4t (+542 %). Ichimoku 4t tjente
  mindre (+206 %), men falt aldri mer enn 14 %. Gullkorset ga +306 % med fall på 51 %. Alle de nye på 15 minutter tapte
  90–100 %. Totalt tjente 27 av 75 penger, og bare egen v1 slo kjøp og hold.
- Også her er det mange strategier og ett marked. At noe har virket i 2018–2026, er ingen garanti for at det virker videre.

## Aksjer og valuta (egne moduser, 17. desember 2026)

Bryteren **Krypto | Aksjer | Valuta** øverst på dashbordet bytter marked. De blandes aldri: aksjene og valutaene har egne
filer (`aksjer/historikk/` og `valuta/historikk/` på datagrenen), eget valg (localStorage `trading-aksjer`, `trading-valuta`)
og bare historikken (Siste 2/4/6 år, År for år, Velg periode, Siden 2018, Alle bevegelser og sparing). Ingen papirhandel,
Spol eller Handle selv. Valget huskes i `trading-marked`, og `?marked=krypto|aksjer|valuta` i adressen setter det.
Alt unntatt Equinor kan handles på Binance (eierens krav), og testene sjekker det.

- Aksjene: Equinor, Apple, Microsoft, Nvidia, Amazon, Alphabet, Meta, Tesla, Netflix, Coinbase, Strategy (MicroStrategy),
  S&P 500-fondet SPY og Nasdaq 100-fondet QQQ (`AKSJER` i motor.js). Nøkkelen i motoren er `<ticker>USDT` (motoren slår
  opp kursene slik), men dashbordet viser tickeren.
- Kurser: døgnlys fra Yahoo Finance (`query1.finance.yahoo.com/v8/finance/chart`, åpent, uten nøkkel), fra 2012 så de lange
  snittene er klare i 2018, justert for utbytte og splitt (utbyttet regnes som kjøpt inn igjen). Equinor er EQNR på
  New York-børsen, samme selskap i USD, så kronekursen er med. Stooq og Euronext har robotsperre og brukes ikke.
- Binance har 122 tokeniserte aksjer (`<ticker>BUSDT`, f.eks. `AAPLBUSDT`) som handles døgnet rundt. Alle de tolv
  amerikanske her finnes der, ikke Equinor. Kursene der starter 11. juni 2026, så historikken bruker børskursene.
- Strategiene er alle typene på døgnlys (`<type>-1d`, `M.strategiIder('aksjer')`), med de samme reglene: ett lys er én
  handelsdag. Der en type har egne innstillinger per lys, brukes de for 4 timer. Tidsgrensen i timer ganges med seks.
  Gullkorset bruker 50 og 200 døgn. Markedsfilteret (Bitcoin for kryptoen) er SPY. Ingenting er tilpasset aksjene, og
  forklaringene tar ut resultatene fra kryptoforskningen. Samme gebyr og slure som for kryptoen.
- `node trading/bot/aksjer.js <datamappe> [--tving]` henter kursene og kjører `historikk.js` med aksjene (ca. 20 sekunder).
  Arbeidsflyten kjører den én gang i døgnet. Helger og helligdager får forrige kurs (`fyllRef`).
- Valutaene (`VALUTAER` i motor.js): alle de ekte valutaene som kunne handles mot USDT på Binance i desember 2026:
  euro (EURUSDT), og omvendt (USDT<valuta>, man kjøper valutaen ved å selge USDT) tyrkisk lira, brasiliansk real,
  sørafrikansk rand, argentinsk peso, meksikansk peso, colombiansk peso, indonesisk rupiah, kasakhstansk tenge og
  thailandsk baht. Pund, australske dollar, rubel, zloty, rumenske lei, tsjekkiske kroner, hryvnia og naira står som
  stengt (BREAK) og er ikke med. Kursene på Binance starter 2019–2026, så historikken bruker de offisielle kursene fra
  Yahoo (`EURUSD=X`, `TRY=X` …, de omvendte snus til valutaens pris i USD). På Binance kan kursen avvike, mest for
  argentinske pesos. Markedsfilteret er euroen (svak dollar). Yahoo har ikke omsetning for valuta, så strategiene som
  ser på volum, handler aldri. Enkeltdager som avviker over 10 % fra begge naboene (feil hos Yahoo, f.eks. rand
  15. november 2024) tas bort, bare for valutaene. `node trading/bot/aksjer.js <datamappe> --valuta`.
  Første kjøring: kjøp og hold −35 % (2018 til i dag), egen v5 (short når euroen er svak) +64 %, nesten alle andre
  rundt null eller i minus.
- På dashbordet gjøres ord om mynter til ord om aksjer eller valutaer, og «Bitcoin» til «S&P 500» eller «euroen», i all
  tekst under `<main>` (`markedOrd`, med en MutationObserver).
- Første kjøring (17. desember 2026), 2018 til i dag med alle 13 i én konto: kjøp og hold (likt i hver) ga +630 %, mest
  på grunn av Nvidia, Tesla og MicroStrategy. Beste strategi var egen v1 med +267 % (største fall 24 %), deretter gullkorset
  (+228 %) og Skilpadde (+227 %). Myntkastet ga +113 %. Ingen av strategiene slo kjøp og hold.

## Våre egne strategier

Egne strategier står sist i `FAMILIER` i `js/motor.js` med navnet `egen-v<n>`. Hver versjon er en egen strategi med
egen papirkonto og egen historikk, så vi ser om en ny versjon faktisk er bedre. En versjon som er tatt i bruk, endres
ikke: forbedringer blir en ny versjon (`egen-v2`), og den gamle kan fjernes senere.

Slik lages en ny versjon, så vi ikke lurer oss selv:
1. Utvikle og juster bare på **2018–2023**: `node trading/bot/forsk.js egen-v2-4h egen-v1-4h skilpadde-4h`
   (prøv innstillinger med `--sett innLengde=80,utLengde=30`). Lysene må være hentet først med `historikk.js`.
2. Velg innstillinger der resultatet er jevnt for nabotallene, ikke den beste toppen. Store sprang mellom nabotall er støy.
3. Lås versjonen og kjør **prøveperioden 2024 til i dag én gang**: `node trading/bot/forsk.js egen-v2-4h --prove`.
   Justeres den etter prøven, er prøven brukt opp. Da er det bare papirhandelen fremover som er en ærlig test.
4. Legg den inn i `FAMILIER`, kjør testene og publiser. Den kommer da med i papirhandelen, backtesten og historikken.

### Egne strategier på 15 minutter og 1 time (17. desember 2026)

Eieren ba om at alle egne strategier også kan handles på 15-minutters og 1-times lys. Alle tolv finnes derfor på alle
tre lyslengdene (`egen-v6-15m`, `egen-v6-1h`, `egen-v6-4h` osv.), som de andre strategitypene. Reglene og tallene er
de samme, regnet i lys: «toppen de siste 100 lysene» er ca. 17 døgn på 4 timer, ca. 4 døgn på 1 time og ca. 25 timer
på 15 minutter. Tidsgrensen følger `TIDSGRENSE.trend` (24, 72 og 240 timer). Forklaringen på dashbordet sier dette
øverst (`forklaringKortLys()`), og tar bort tallene fra forskningen, som bare gjelder 4 timer.

**Strategiene er laget og prøvd på 4-timers lys, og er ikke tilpasset de korte.** Slik gikk det (8 mynter i felles
konto, til 17. desember 2026, 1 000 USD ved start av hver periode):

| | Siste 2 år | Siste 4 år | Siste 6 år | Siden 2018 | Største fall siden 2018 | Handler |
|---|---|---|---|---|---|---|
| v6, 4 timer | −7 % | +277 % | +3 129 % | +8 260 % | 24 % | 506 |
| v6, 1 time | −17 % | +65 % | +273 % | +980 % | 35 % | 2 329 |
| v6, 15 min | −65 % | −68 % | −74 % | −65 % | 85 % | 9 851 |
| v1.2, 4 timer | −9 % | +156 % | +1 392 % | +2 390 % | 23 % | 469 |
| v1.2, 1 time | −9 % | +52 % | +222 % | +614 % | 32 % | 2 009 |
| v1.2, 15 min | −52 % | −65 % | −75 % | −67 % | 84 % | 7 778 |
| v2.1, 4 timer | −13 % | +186 % | +991 % | +2 975 % | 37 % | 265 |
| v2.1, 1 time | −36 % | +156 % | +2 707 % | +17 421 % | 53 % | 1 124 |
| v2.1, 15 min | −75 % | −82 % | −57 % | +200 % | 90 % | 4 863 |
| v5, 4 timer | +38 % | +205 % | +1 962 % | +22 866 % | 38 % | 756 |
| v5, 1 time | −56 % | −48 % | +24 % | +1 710 % | 82 % | 2 914 |
| v5, 15 min | −97 % | −100 % | −100 % | −99 % | 100 % | 10 404 |
| Kjøp og hold | −68 % | +83 % | +631 % | +1 748 % | | |

- **15 minutter**: ingen av de tolv slo sin egen 4-timersutgave i noen av periodene, og alle tolv tapte penger både de
  siste 2 og de siste 4 årene. Fem tapte 65–100 % siden 2018 (v3, v3.2, v5, v1.2 og v6). Mange små handler gir mange
  gebyrer og mange falske utbrudd, som for de andre strategiene på 15 minutter.
- **1 time**: alle tolv gikk i pluss siden 2018 og de siste 6 årene, men bare tre slo 4-timersutgaven siden 2018 (v1.1,
  v2.1 og v3), ingen gjorde det de siste 4 årene, og fallene underveis var større for alle. v2.1 på 1 time er best av
  alle strategiene siden 2018 (+17 421 %), men mesteparten kom i 2020–2021 (+305 % og +817 %), den falt 53 % på det verste, og den tapte
  36 % de siste 2 årene.
- **Forbehold**: 24 nye varianter er 24 nye lodd. At én av dem topper listen, er ventet også om ingen av dem er bedre
  enn 4-timersutgaven. Tallene er sett i ettertid og er ingen ærlig prøve. Papirhandelen fremover er den eneste.
- Handlene («Alle bevegelser», «Spol») lagres for felles konto med alle myntene og for hver mynt alene. For utvalgene
  med egen felles konto og for lån lagres de bare for 4-timersutgavene (`M.handlerOveralt()`), ellers ville dataene
  blitt rundt 1 GB.

Egne strategier kan bruke `intervaller` (bare noen av lysene), `lysTrengs` (flere lys enn 1000 til lange indikatorer;
boten og backtestene henter da flere), `marked: true` (får lysene for alle myntene og Bitcoin som `ctx.alle` i `ind`),
og egen risiko med `risikoPerHandel` og `maksAndelPerMynt` i `param`.

### v1: trend med markedsfilter (`egen-v1-4h`, desember 2026)

- Kjøper på 4-timers lys når kursen lukker over toppen de siste 100 lysene (ca. 17 døgn), men bare når Bitcoin er over
  sin trendlinje (EMA 600, ca. 100 døgn). Selger under bunnen de siste 40 lysene, ved stopp 2 × ATR, eller etter 10 døgn.
- Risikerer 2 % per handel og høyst 50 % i én mynt (de andre 1 % og 30 %).
- Bakgrunnen (2018–2023): trendfølging på 4 timer var best, 15 minutter tapte på gebyrene, og de største tapene kom når
  hele markedet falt. Bitcoin-filteret bedret resultatet og kuttet fallene for alle trendlinjer fra 200 til 800 lys
  (2022: fra −16 % til rundt 0 %). Momentum på tvers av myntene ga ikke mer og større fall, så det er ikke med.
- Utviklingsperioden 2018–2023: +1 272 % (største fall 26 %), mot +309 % for Skilpadde 4t og +444 % for EMA-kryss 1t.
  Med samme risiko som de andre (1 %): +676 % (28 %).
- Prøveperioden 2024–2026, sett én gang: +62 % (største fall 25 %), best av alle 43. Nest best var Skilpadde 4t (+50 %).
  Kjøp og hold: +11 %. Med 1 % risiko ville den gitt +68 % (18 %). Det er ikke endret i v1, men tas med til v2.
- Hele 2018–2026: +2 120 % (ca. 41 % i året, største fall 25 %), mot +1 837 % for kjøp og hold (som falt 61 % både i
  2018 og 2022). Siste 365 dager: −10 % (kjøp og hold −52 %).
- Idéer til v2: lavere risiko (1–1,5 %), selge når Bitcoin går under trendlinjen, styrke på tvers av myntene som
  rangering i stedet for filter, og flere mynter.

### v1.1: v1 uten tidsgrense (`egen-v1-1-4h`, 17. desember 2026)

- Eieren spurte hvorfor v1 selger etter 240 timer, og ba om en versjon uten. 240 timer (10 døgn) er standarden for alle
  trendstrategiene på 4-timers lys (`TIDSGRENSE` i motor.js). Den ble ikke valgt for v1, men v1 ble utviklet med den.
  I arbeidet med v2 ga det større fall å fjerne den (33–37 %).
- v1.1 er ellers helt lik v1. Den er laget etter at hele 2018–2026 var sett, så det er ingen ærlig prøve.
- Hvem som vinner, avhenger av hvor mange mynter som deler kontoen (`forsk.js --mynter`, én felles konto):

  | | 2018–2023 v1 | 2018–2023 v1.1 | 2024–2026 v1 | 2024–2026 v1.1 | Største fall v1 / v1.1 |
  | --- | --- | --- | --- | --- | --- |
  | 7 mynter | **+5 543 %** | +3 074 % | **+69 %** | +36 % | 33 % / 39 % |
  | BTC, ETH, XRP, BNB | +1 272 % | **+1 619 %** | +62 % | **+87 %** | 26 % / 36 % |

  Med hver mynt handlet for seg (myntvalget på dashbordet) vinner også v1.1 for de fire.
- Hvorfor: v1 har høyst fire handler og 50 % i én mynt. Tidsgrensen frigjør plassen fra en trend som har stoppet opp,
  så pengene kan gå til neste utbrudd. Med 7 mynter er det ofte kø om plassene, og da lønner det seg. Med fire mynter
  (eller én) er det sjelden kø, og da er det bedre å la trenden løpe til den snur, men fallene blir større.
- Fire mynter valgt etter å ha sett tallene er også en form for overtilpasning, og forskjellen hviler mye på 2021 og 2024.

### v1.2: v1.1 med lik del av kontoen (`egen-v1-2-4h`, 17. desember 2026)

- Eieren spurte hvorfor v1.1 kjøpte for 21 000 USD med 36 000 i kontoen, og ba om en versjon som bruker hele
  beholdningen delt likt på myntene: 100 % med én mynt, 50 % med to, 20 % med fem. v1 og v1.1 regner størrelsen ut fra
  stoppen (høyst 2 % tap ved stopp, høyst 50 % i én mynt).
- `likDel: 1` i `param`: `risikoFor(cfg, strat, antall)` setter `maksAndelPerMynt` til 1 / antall mynter (antall mynter
  i backtesten, ellers `cfg.mynter`), `maksPosisjoner` til antall mynter og `kontantReserve` til 0, og risikoen så høyt at
  grensen alltid bestemmer. Med én mynt (hver mynt for seg) står hele delen i mynten. Ellers som v1.1, også stoppen.
- Resultater (`forsk.js`, ny konto i hver periode):

  | | 2018–2023 | største fall | 2024–i dag | største fall |
  |---|---|---|---|---|
  | v1.2, 7 mynter | +1 727 % | 25 % | +97 % | 26 % |
  | v1.1, 7 mynter | +3 074 % | 39 % | +36 % | 32 % |
  | v1, 7 mynter | +5 543 % | 33 % | +69 % | 25 % |
  | v1.2, BTC/ETH/XRP/BNB | +822 % | 37 % | +104 % | 25 % |
  | v1.1, BTC/ETH/XRP/BNB | +1 619 % | 36 % | +87 % | 30 % |
  | v1, BTC/ETH/XRP/BNB | +1 272 % | 26 % | +62 % | 25 % |

  Hver mynt for seg (BTC/ETH/XRP/BNB, historikken): 2018–2023 +506 % (36 %) mot +230 % (14 %) for v1.1 og +148 % (9 %)
  for v1; siste 6 år +547 % (29 %) mot +184 % (18 %) og +123 % (11 %).
- Laget etter at hele 2018–2026 var sett, så 2024–i dag er ingen ærlig prøve.

### v2.2, v3.2 og v4.2: lik del av kontoen (`egen-v2-2-4h`, `egen-v3-2-4h`, `egen-v4-2-4h`, 17. desember 2026)

- Eieren ba om lik del (som v1.2) også for v2, v3 og v4, kalt X.2 selv om det ikke finnes noen v3.1 eller v4.1.
  v2.2 bygger på v2.1 (uten tidsgrense), slik v1.2 bygger på v1.1. v3.2 og v4.2 er v3 og v4 med sine egne regler, også
  tidsgrensen. I v4.2 virker gevinstlåsen og tapsgrensen for året på den like delen (`storrelse` regner lik del ut
  direkte og ganger med `bremsFaktor`; for v1.2 gir det det samme som før).
- Resultater (største fall i parentes; X er originalen v2, v3 eller v4):

  | | 7 mynter 2018–2023 | 7 mynter 2024–i dag | 4 mynter 2018–2023 | 4 mynter 2024–i dag | 4 hver for seg, siste 6 år |
  |---|---|---|---|---|---|
  | v2.2 | +2 316 % (30 %) | +77 % (28 %) | +1 029 % (42 %) | +97 % (27 %) | +627 % (32 %) |
  | v2.1 | +2 006 % (37 %) | +61 % (28 %) | +1 664 % (33 %) | +63 % (23 %) | +133 % (15 %) |
  | v2 | +3 555 % (28 %) | +55 % (25 %) | +1 168 % (20 %) | +43 % (21 %) | +85 % (7 %) |
  | v3.2 | +767 % (32 %) | +45 % (26 %) | +585 % (38 %) | +51 % (24 %) | +319 % (27 %) |
  | v3 | +908 % (37 %) | +96 % (27 %) | +551 % (29 %) | +58 % (20 %) | +55 % (11 %) |
  | v4.2 | +344 % (18 %) | +18 % (17 %) | +118 % (22 %) | +43 % (11 %) | +88 % (18 %) |
  | v4 | +755 % (16 %) | +26 % (17 %) | +341 % (14 %) | +44 % (13 %) | +63 % (6 %) |

  Lik del vinner stort når hver mynt handles for seg (hele delen står i mynten), men med mye større fall. I én felles
  konto er den som regel svakere enn originalen i 2018–2023. Laget etter at hele perioden var sett: ingen ærlig prøve.

### v2.1: v2 uten tidsgrense (`egen-v2-1-4h`, 17. desember 2026)

- Eieren ba om den etter v1.1. Helt lik v2 (stopp 3 × ATR), men uten tidsgrensen på 240 timer. Også laget etter at
  hele 2018–2026 var sett.

  | | 2018–2023 v2 | 2018–2023 v2.1 | 2024–2026 v2 | 2024–2026 v2.1 | Største fall v2 / v2.1 |
  | --- | --- | --- | --- | --- | --- |
  | 7 mynter | **+3 555 %** | +2 006 % | +55 % | **+61 %** | 28 % / 37 % |
  | BTC, ETH, XRP, BNB | +1 168 % | **+1 664 %** | +43 % | **+63 %** | 20 % / 33 % |

- Samme mønster som v1.1: uten tidsgrensen blir fallene større, og med få mynter (lite kø om plassene) tjener den mer.
  Med 7 mynter tapte den stort i 2020 (+166 % mot +297 %), men var litt bedre i 2024–2026.

### v2: romsligere stopp (`egen-v2-4h`, desember 2026)

- Som v1, men stopp-tap 3 × ATR i stedet for 2 × ATR. Alt annet er likt (100/40 lys, Bitcoin over EMA 600, 2 % risiko,
  høyst 50 % i én mynt, tidsgrense 240 timer).
- Prøvd på 2018–2023 og målt som avkastning per år delt på største fall, fordi mer risiko alltid gir både mer avkastning
  og større fall. Stopp 3–3,5 × ATR med tidsgrense 120–240 timer ga 2,4–2,7 mot 2,1 for v1, jevnt for nabotallene.
  Uten tidsgrense ble fallene større (33–37 %).
- Prøvd og forkastet fordi det ikke ga noe tydelig, eller bare var støy: selge når Bitcoin går under linjen, at mynten
  selv er over sin trendlinje, markedsbredde (hvor mange av myntene som er i opptrend), at Bitcoin-linjen stiger,
  margin over toppen, volumkrav, glidende stopp (tapte mye), kjøp på momentum i tillegg til utbrudd (fall 40–47 %),
  1-times lys og høyere risiko. Bitcoin-linjen fra 300 til 1000 lys ga omtrent det samme, så filteret er robust.
- Utviklingsperioden 2018–2023: +1 168 % (største fall 20 %, verste år −2 %), mot +1 272 % (26 %, −9 %) for v1.
- **Prøveperioden 2024–2026, sett én gang: +43 % (største fall 21 %), mot +62 % (25 %) for v1.** v2 slo altså ikke v1
  der: den tapte mindre i 2026 (0 % mot −10 %), men tjente mindre i 2024 og 2025. Forbedringen fra utviklingsperioden
  holdt ikke. Begge er med i papirhandelen, så de kan sammenlignes videre.
- Til sammenligning i samme prøveperiode: Tidsserie-momentum 4t +98 % og Keltner-utbrudd 4t +82 %. De ble lagt til
  etter at hele perioden var sett, så det er ingen ærlig prøve for dem. Skal de brukes i en v3, er det bare
  papirhandelen fremover som kan vise om de virker.

### v3: tre trendsignaler med markedsfilter (`egen-v3-4h`, desember 2026)

Prøveperioden 2024–2026 var allerede sett, så v3 ble laget og prøvd på **andre mynter**
(`node trading/bot/forsk.js <id> --mynter A,B,C,D`, som henter lysene fra det samme åpne arkivet hos Binance).
Myntene ble valgt etter hva som var store på Binance i 2018–2019, også de som senere er fjernet (EOS, ICX, OMG,
WAVES), så det ikke bare er vinnerne som er med.

- Utvikling på 2018–2023 med fem kurver à fire mynter: BTC/ETH/XRP/BNB, LTC/ADA/NEO/XLM, TRX/ETC/EOS/IOTA,
  QTUM/ICX/ONT/VET og LINK/DASH/ZEC/DOGE. Mål: median og verste avkastning per år delt på største fall over kurvene.
- Det første funnet: v1 og v2 så mye bedre ut på BTC/ETH/XRP/BNB (fall 20–26 %) enn på de andre myntene (fall 33–62 %).
  På bred data var de jevnere strategiene Hull, MACD, Aroon og EMA-kryss bedre. Keltner og Tidsserie-momentum,
  som så best ut av pakke 2, tapte på flere av de nye kurvene, altså flaks.
- Bitcoin-filteret hjalp Hull, Aroon og EMA-kryss, men ikke MACD, Ichimoku og Supertrend. Å kjøpe når ett av tre
  signaler slår inn og selge når alle tre har snudd, ga median 0,92 og verste 0,54 (v2: 0,53 og 0,13), jevnt for stopp
  2–4 × ATR. Uten Bitcoin-filteret falt det til 0,56.
- v3: kjøper når Hull-snittet (55) snur opp, Aroon(25) krysser opp over 70 eller EMA 9 krysser over EMA 21, med mynten
  over EMA 200 og Bitcoin over EMA 600. Selger når alle tre har snudd ned, ved stopp 2,5 × ATR eller etter 240 timer.
  Risiko 1,5 % per handel, høyst 40 % i én mynt.
- Forkastet underveis: v2 OG Keltner (så best ut, men bare for én bestemt innstilling), styrke over Keltner-båndet,
  å la vinnere løpe uten tidsgrense (større fall), slingringsmonn på Bitcoin-filteret (hjalp for noen linjer, skadet
  andre), at mynten er sterkere enn Bitcoin, rolig periode før utbruddet og trendfiltrert kjøp og hold (fall 55–73 %).
- **Endelig prøve, kjørt én gang**: 12 mynter ingen strategi var sett på (BAT/ZIL/OMG/WAVES, XTZ/ATOM/ALGO/HOT og
  ENJ/ZRX/FET/THETA, 2019–2026) og de fem utviklingskurvene i 2024–2026, i alt åtte prøver:

  | | Median avkastning per fall | Verste | I pluss | Slo kjøp og hold |
  | --- | --- | --- | --- | --- |
  | v3 | 0,42 | 0,02 | 8 av 8 | 7 av 8 |
  | **v2** | **0,61** | **0,19** | 8 av 8 | 7 av 8 |
  | v1 | 0,48 | −0,02 | 7 av 8 | 7 av 8 |

  v3 slo altså ikke v2. Fordelen til Hull og Aroon gjaldt 2018–2023. På BTC/ETH/XRP/BNB i 2024–2026 var v3 likevel
  best av de tre etter fallet: +58 % (fall 20 %), mot +43 % (21 %) for v2 og +62 % (25 %) for v1.
- Lærdom: **v2 er den mest robuste av våre versjoner**, også på mynter den aldri er sett på. At den tapte for v1 på de
  fire myntene i 2024–2026, var ett tilfelle. Alle tre er med i papirhandelen.
- Til v4: bruk de 32 myntene over (16 til utvikling, 12 som prøve er nå brukt) og finn nye, usette mynter til neste
  prøve. Nye idéer bør prøves mot v2, ikke mot v1.

### v4: gevinstlås og tapsgrense for året (`egen-v4-4h`, desember 2026)

Eieren ba om en versjon som går i pluss alle årene. Det er lett å finne i historikken (tilpass til årene), men vanskelig
på data strategien ikke har sett. Målet i utviklingen var derfor andelen kurv-år i pluss på de fem kurvene 2018–2023
(29 kurv-år), og et så lite verste år som mulig.

- Utgangspunkt: v2 gikk i pluss i 19 av 29 kurv-år (med 1 % risiko 20). De tapende årene var særlig 2023 for
  altcoin-kurvene (Bitcoin steg, de falt) og 2018.
- Ny brems i motoren (`bremsFaktor()` i `storrelse()`, årets start i `oppdaterRisiko()`, likt i boten og backtesten),
  bare for strategier som ber om den: `aarsTapsgrense` (ingen kjøp resten av året), `aarsMinus` (lavere risiko når
  året er i minus), `aarsLaas` + `laasRisiko` (lavere risiko når året er i pluss), `toppBrems` + `bremsMin`.
- Funn: bremser gjør dårlige år mindre, men gjør dem ikke gode. Tapsgrense alene ga færre år i pluss (strategien står
  stille og henter seg ikke inn). Gevinstlåsen ga flest år i pluss: 22–23 av 29 for lås ved +5–10 % og risiko × 0,15–0,25,
  men 19 av 29 ved +15 % og mer. Filtrene (mynten i egen opptrend, stigende eller lengre Bitcoin-linje, markedsbredde)
  hjalp ikke.
- v4 = v2 + gevinstlås (fra +10 % i året bare en firedel av risikoen) + tapsgrense (ingen kjøp etter −10 % i året).
  Utvikling: 21 av 29 kurv-år i pluss, verste år −12 % (v2: −28 %), største fall i snitt 24 % (v2: 39 %). På
  BTC/ETH/XRP/BNB i pluss alle seks årene: +10, +19, +67, +59, +4 og +22 %.
- **Endelig prøve, kjørt én gang**: 16 mynter ingen strategi var sett på (MATIC/ONE/FTM/CHZ, KAVA/BAND/RVN/IOST,
  SOL/DOT/AVAX/EGLD og NEAR/FIL/UNI/AAVE, 2019/2020–2026; LUNA ble byttet med EGLD før prøven fordi kursrekken har et
  brudd da den nye mynten kom i 2022) og de fem utviklingskurvene i 2024–2026, i alt 45 kurv-år:

  | | År i pluss | Verste år | Medianår | Største fall i snitt |
  | --- | --- | --- | --- | --- |
  | **v4** | 31 av 45 | **−11 %** | 15 % | **22 %** |
  | v2 | **34 av 45** | −24 % | 15 % | 32 % |
  | v1 | 34 av 45 | −24 % | 14 % | 39 % |
  | v3 | 32 av 45 | −31 % | 12 % | 34 % |

  v4 gikk altså **ikke** i pluss alle år, og hadde færre år i pluss enn v2: tapsgrensen gjør at flere år ender rundt
  −10 %. Men de dårlige årene ble halvparten så store, og fallene en tredjedel mindre. Prisen er mindre gevinst i de
  beste årene (MATIC/ONE/FTM/CHZ 2021: +85 % mot +542 % for v2). På BTC/ETH/XRP/BNB 2024–2026: +30, +10 og 0 %.
- Lærdom: med bare kjøp (ingen shorting) og krypto som falt over 50 % i 2018, 2022 og 2026, er «i pluss hvert år» ikke
  noe vi har klart å få til på data strategien ikke har sett. v4 er den forsiktigste av våre, v2 den mest robuste.

### v5: trend begge veier, med short (`egen-v5-4h`, 17. desember 2026)

Eieren ba om en versjon som også tjener på fall: å låne krypto og selge den (short), og kjøpe den tilbake billigere.

- **Slik virker short i motoren** (som Binance Margin): `simulerShort` selger lånte mynter til budkursen,
  pengene havner i USDT, men er bundet som sikkerhet (`storrelse()` trekker dem fra det ledige). Hver short er høyst
  halve kontoen, men egne penger bindes ikke av en short, så fire short samtidig kan til sammen bli større enn kontoen
  (på det meste rundt 190 % i historikken; oppdaget 17. desember 2026, teksten sa før «uten giring»). Lånet står i
  `konto.lan`, og `verdi()` trekker det fra til dagens kurs. Lånet koster rente (`laanRente` i innstillingene, standard
  10 % i året, et forsiktig anslag; Binance sine satser varierer), som `belastRente()` trekker fra kontoen. Stoppen ligger
  over kursen, og `sjekkStoppMal()` er speilvendt. `simulerDekk` kjøper tilbake til tilbudskursen. Gebyrene er de samme
  som ved kjøp og salg.
- I handlene er `side` hendelsen: `kjop` åpner og `selg` lukker, også for short (`short: true`). Da teller statistikken,
  resultat per mynt og historikken riktig uten endringer. Historikken og backtesten har kolonnen `short`, og
  dashbordet viser «Short» og «Kjøpt tilbake», med ▼ når shorten åpnes og ▲ når den lukkes.
- Short er bare med i papirhandelen. `bors/binance.js` kan ikke låne ennå, så mot Binance gir boten bare en melding.
- v5: når Bitcoin er over EMA 600, som v2 (kjøp over 100-lystoppen, selg under 40-lysbunnen). Når Bitcoin er under,
  short ved lukking under 100-lysbunnen og kjøp tilbake over 40-lystoppen. Stopp 3 × ATR, risiko 2 % per handel og
  høyst 50 % i én mynt, begge veier. Ingen finjustering: short-siden er v2 speilvendt.
- **Utvikling 2018–2023**: med 7 mynter +9 981 % (største fall 38 %) mot +3 555 % (28 %) for v2. Short-siden alene
  ga +216 % (2018 +77 %, 2022 +57 %, men −16 % i 2021). Med 30 % lånerente +8 197 %. Andre lengder (short inn 50/150,
  ut 20/60) ga +5 985 % til +13 405 %, alle bedre enn v2. Med BTC/ETH/XRP/BNB: +2 652 % (27 %) mot +1 168 % (20 %).
- **Prøve, kjørt én gang på 2024–2026**:

  | | 2024 | 2025 | 2026 | Totalt | Største fall |
  | --- | --- | --- | --- | --- | --- |
  | v5, 7 mynter | +32 % | −18 % | **+82 %** | **+95 %** | 34 % |
  | v2, 7 mynter | **+53 %** | **−3 %** | +4 % | +55 % | **25 %** |
  | short-siden alene | −14 % | −19 % | +74 % | +21 % | 38 % |
  | v5, BTC/ETH/XRP/BNB | +16 % | −13 % | +58 % | +60 % | 29 % |
  | v2, BTC/ETH/XRP/BNB | +34 % | +6 % | 0 % | +43 % | 21 % |

  v5 vant totalt, men bare fordi 2026 var et langt fall (kjøp og hold −54 %). I 2024 og 2025 tapte short-siden, og v5
  var dårligere enn v2. Short tjener i lange fall og taper i sidelengs marked med falske brudd ned. Fallene underveis
  er større enn for v2. Lang-siden er v2, som var sett i hele perioden før, så prøven er bare ærlig for short-siden.
- Forsiktig: tapet på en short har ikke noe tak hvis kursen hopper over stoppen, og renten er et anslag.

### v6: tidligere inn, ut med Bitcoin (`egen-v6-4h`, 17. desember 2026)

Eieren ba om en smartere strategi enn v1.2 som slår den de siste 4 og 6 årene, og om at den bare skal kjøpe (ingen
lån og ingen short).

- **Reglene.** v1.2 med tre endringer, ellers likt (100-lystopp inn, 40-lysbunn ut, Bitcoin over EMA 600, lik del av
  kontoen, ingen tidsgrense):
  1. *Tidligere inn* (`innAtr: 1`): kjøper når kursen lukker høyst 1 × ATR under 100-lystoppen, ikke først over den.
  2. *Bredere stopp* (`stoppAtr: 3`, v1.2 har 2): færre handler stoppes ut av vanlige svingninger. Siste 6 år endte
     217 av 329 handler i v1.2 med stopp-tap, mot 117 av 337 i v6, og andelen vinnere gikk fra 28 % til 40 %.
  3. *Ut med Bitcoin* (`btcUt: 400`): selger alt når Bitcoin lukker under EMA 400 (ca. 67 døgn), og kjøper ikke før
     Bitcoin er over igjen. v1.2 lar bare være å kjøpe når Bitcoin er under EMA 600.
- **Metoden.** Målet var siste 4 og 6 år med våre 7 mynter, så den perioden er brukt til å velge. For ikke å velge støy
  ble hver idé også målt på to ting som ikke var målet: 2018–2020 for de samme myntene, og 17 andre mynter (LTC, TRX,
  DOGE, BCH, DOT, AVAX, XLM, ETC, ATOM, UNI, NEAR, AAVE, ALGO, VET, HBAR, FIL, NEO). I tillegg til sluttsummene, som
  styres av noen få kjempehandler (SOL i 2021), ble hver mynt og hvert kalenderår sammenlignet parvis («mynt-år»).
  En endring ble bare tatt med når den hjalp i begge gruppene og nabotallene ga omtrent det samme.
- **Det som ble prøvd** (rundt 300 varianter): lengdene for topp, bunn og Bitcoin-linjen; filtre på egen trend, momentum,
  markedsbredde, ADX, volum, rolig marked før utbruddet og relativ styrke mot Bitcoin; utganger med EMA, lysekrone,
  glidende stopp, gevinstsikring, tidsgrense og «døde» handler; gjeninngang etter stopp; bekreftelse av utbruddet; kjøp av
  fall i opptrend; short; færre plasser enn mynter i kontoen; døgnlys og timelys. Short, kjøp av fall, glidende stopp og
  de fleste filtrene gjorde det verre. Færre plasser ga sprikende resultater fra tall til tall. Døgnlys var dårligere og
  timelys omtrent likt. Bare de tre endringene over holdt i begge myntgruppene.
- **Resultat** (historikken per 17. desember 2026, slik dashbordet viser det; største fall i parentes):

  | | Siste 2 år | Siste 4 år | Siste 6 år | Siden 2018 |
  |---|---|---|---|---|
  | v6, 7 mynter i én konto | −5 % (24 %) | **+325 %** (24 %) | **+4 062 %** (24 %) | +12 190 % (24 %) |
  | v1.2, 7 mynter i én konto | −10 % (23 %) | +171 % (24 %) | +1 806 % (24 %) | +3 305 % (25 %) |
  | v6, BTC/ETH/XRP/BNB i én konto | −7 % | **+264 %** | **+1 687 %** | +4 355 % |
  | v1.2, BTC/ETH/XRP/BNB i én konto | −8 % | +138 % | +979 % | +1 754 % |
  | v6, 1 000 USD delt likt på 7 | −2 % | **+262 %** | **+4 261 %** | +7 124 % |
  | v1.2, 1 000 USD delt likt på 7 | −6 % | +127 % | +3 118 % | +3 001 % |

  Hver mynt for seg, siste 4 år og siste 6 år (v6 mot v1.2): BTC +261 % mot +111 % og +525 % mot +229 %; ETH +199 % mot
  +154 % og +1 220 % mot +1 215 %; XRP +405 % mot +138 % og +1 664 % mot +199 %; BNB +66 % mot −7 % og +1 870 % mot
  +545 %; SOL +427 % mot +298 % og +18 469 % mot +16 808 %; ADA +310 % mot +167 % og +5 612 % mot +2 894 %; LINK +169 %
  mot +25 % og +469 % mot −66 %. Alle de åtte utvalgene med egen felles konto er også bedre i begge periodene.
  År for år (7 mynter, v6 mot v1.2): 2018 −5 % mot −13 %, 2019 +51 % mot +18 %, 2020 +122 % mot +82 %, 2021 +845 % mot
  +577 %, 2022 −3 % mot 0 %, 2023 +91 % mot +45 %, 2024 +109 % mot +86 %, 2025 +8 % mot 0 %, 2026 −1 % mot 0 %.
- **Kontroll.** 2018–2020: +216 % (største fall 23 %) mot +85 % (25 %). De 17 kontrollmyntene, hver for seg: bedre
  for 14 siste 6 år og 10 siste 4 år (geometrisk snitt +643 % mot +239 % og +82 % mot +47 %). Mynt-år parvis 2021–2026: i snitt
  ca. 18 % mer vekst per mynt og år for våre 7 (26 bedre, 16 dårligere) og ca. 14 % for de 17 (58 bedre, 44 dårligere).
- **Robusthet.** 27 nabovarianter (kjøp 0,5–1,5 × ATR under toppen, stopp 3–5 × ATR, Bitcoin-linje 300–400) ga
  +295 % til +362 % siste 4 år og +2 492 % til +4 451 % siste 6 år: alle slo v1.2 for våre mynter på hvert mål (felles
  konto og delt likt, 7 og 4 mynter, 4 og 6 år), og 24 av 27 også for alle kontrollgruppene. Med
  4-timerslys som starter 1, 2 eller 3 timer senere: +248 % til +350 % og +2 986 % til +4 146 %, mens v1.2 selv svingte
  mellom +999 % og +1 806 % siste 6 år, så v1.2 sitt tall er den heldigste av de fire. Med dobbelt gebyr og fem ganger
  kursglidning: +267 % og +3 327 % mot +129 % og +1 437 %. Alle rullerende perioder på 2, 4 og 6 år (slutt hver måned)
  var bedre enn v1.2 i felles konto.
- **Forbehold.** Dette er overtilpasning i den forstand at hele 2018–2026 var sett, og at strategien er valgt nettopp
  fordi den slo v1.2 i denne perioden. Kontrollmyntene ble brukt som sjekk underveis, så heller ikke de er en ren prøve.
  Tallet som ble valgt, ligger litt over naboene sine, så forvent mindre forskjell framover. Siste 2 år er både v6 og
  v1.2 i minus, og v6 var litt dårligere i 2022 og 2026. Nesten hele gevinsten kommer fra noen få lange oppturer
  (2020–2021 og 2023–2024). Bare papirhandelen fra 17. desember 2026 er en ærlig test.

## Kjøre lokalt

```sh
node trading/bot/bot.js trading/data                  # én runde (papirhandel), data i trading/data/
node trading/bot/backtest.js trading/data --tving     # egen backtest på 90/180/365 dager med ny konto (bare for hånd)
node trading/bot/historikk.js trading/data --tving    # fra 2018 (første gang ca. 1 min henting og 2 min regning)
node trading/bot/forsk.js egen-v1-4h skilpadde-4h     # egne strategier år for år på 2018–2023
node trading/bot/forsk.js egen-v3-4h --mynter LTCUSDT,ADAUSDT,NEOUSDT,XLMUSDT   # samme på andre mynter
node trading/bot/bot.js trading/data --sloyfe         # kjør hvert minutt
node trading/bot/bot.js trading/data --server 8080    # dashbordet på http://localhost:8080/trading/ (leser trading/data/)
```

Node 20 eller nyere, ingen pakker å installere. `trading/data/` er i `.gitignore`.

## Ekte handel i nettleseren (fanen «Ekte handel», 17. desember 2026)

Eieren ba om en ekte trader på siden: API Key og Secret Key fylles inn i nettleseren, og siden handler på eierens
egen Binance-konto. Flere oppsett kan gå samtidig, hvert med sin strategi, sine mynter, sin lyslengde (15 minutter,
1 time eller 4 timer) og sin del av pengene.

- **«Dette kjører nå» øverst** (eieren syntes 18. desember 2026 at det var uklart hva som kjørte, og med hvilken
  strategi). Det første kortet i fanen (`tegnMotor()`) sier om motoren går, og har ett felt per oppsett: strategi og
  lyslengde, mynter og valuta, satt inn og verdi nå, hva oppsettet eier, og et merke fra `oppsettStatus()` som også
  står på oppsettets eget kort («Handler», «Kjøp på pause», «Står: motoren er stoppet», «Prøvemodus …»). Merket skal
  aldri si at noe kjøper når motoren står. Før noe kan handle, viser kortet de tre stegene (koble til, lag et oppsett,
  start motoren). Skjemaet for nye oppsett er lukket når det alt finnes oppsett (`S.skjema.aapent`), så det ikke ser ut
  som det som kjører.
- **Tallene i skjemaet gjelder myntene som er valgt** (`histTall(id, bors, syms)` i dashbord.js): alle myntene i én
  konto, et ferdig utregnet utvalg i én konto, eller ellers pengene delt likt med hver mynt for seg, og teksten sier
  hvilket. «Siste 2 år» og «siste 4 år» står med startdato, og de to siste kalenderårene står ved siden av, fordi
  noen dager fra eller til på starten kan snu fortegnet (v6 på 4 timer: −5,4 % fra 17. desember 2024, men +7,8 % i
  2025 og −1,4 % hittil i 2026, fordi de to siste ukene av desember 2024 kostet 10,9 %).
- **E-post om handler** (eieren ba om det 18. desember 2026). Kortet «E-post når det handles» i fanen: man skriver
  adressen, får en e-post med en lenke, og trykker «Bekreft» på siden lenken går til. Etter det sender siden hver
  handel (kjøp og salg, samlet per runde) til `webhotell/onskeliste/handelsvarsel.php`, som sender e-posten. Tjenesten
  ligger på webhotellet fordi databasen og e-posten finnes der (som tilbudsvarslene), og publiseres av
  `publiser-onskeliste.yml`. Slik er den sikret:
  - Nettleseren lager en tilfeldig nøkkel (256 biter, localStorage `trading-ekte-varsel` sammen med adressen og hva som
    er sendt). Tjenesten lagrer bare SHA-256 av den, og sender bare til adressen som er bekreftet for den nøkkelen.
  - Bekreftelsen er en knapp (POST), ikke selve lenken, så e-postprogram som åpner lenker for å sjekke dem, ikke
    bekrefter noe. Hver e-post har en lenke som stopper varslene og sletter adressen.
  - E-posten settes sammen på tjeneren av kontrollerte felt (side, mynt, tall, og korte tekster med et snevert
    tegnsett), så tjenesten kan ikke brukes til å sende fri tekst eller lenker. Bremser: 20 e-poster i timen og 100 i
    døgnet per nøkkel, 5 påmeldinger i døgnet per adresse. Samme handel sendes aldri to ganger (`hv_sendt`).
  - Til tjenesten sendes bare handlene, summen av oppsettene og varselnøkkelen: aldri nøklene til Binance, og ingen
    informasjonskapsler. Adressen skal aldri i repoet (det er åpent), og varselet er ikke med i sikkerhetskopien.
  - Motoren venter aldri på e-posten. Går den ikke, prøver siden igjen etter 1, 2, 4 … høyst 30 minutter, og kortet
    sier fra. E-posten sendes bare mens siden er åpen: en stopp som slår inn hos Binance mens siden er lukket, gir
    e-post når siden åpnes igjen og salget bokføres. I prøvemodus handles det ikke, og da sendes det ingenting.
  - Prøvd lokalt med PHP og MariaDB (påmelding, bekreftelse, sending, bremser, stopp) og fra nettleseren mot
    liksom-børsen. Lokalt: `varsel_opphav` og `epost_logg` i `_config.php`, og localStorage
    `trading-ekte-varsel-adresse` (bare på localhost) peker siden til den lokale tjenesten.
- **Bare mens siden er åpen.** Motoren går i nettleseren (`js/ekte-ui.js`), én runde i minuttet og like etter hvert
  kvarter. Lukkes siden eller sovner enheten, skjer ingenting nytt. Stoppen (og kursmålet) legges derfor som ordre hos
  Binance rett etter hvert kjøp, og bokføres neste gang siden åpnes.
- **WebSocket-API-et, ikke REST.** Binance avviser signerte REST-kall fra nettsider (CORS stopper `X-MBX-APIKEY`).
  WebSocket-API-et (`wss://ws-api.binance.com:443/ws-api/v3`) tar nøkkel, tid og signatur som vanlige felt, og virker
  fra en nettside. Signaturen er HMAC-SHA256 over feltene sortert på navn (`nyttelast()`), kontrollert mot
  eksempelet i Binance sin dokumentasjon. Lysene til signalene hentes åpent fra `data-api.binance.vision`.
- **Nøklene blir i nettleseren.** Secret Key gjøres straks om til en WebCrypto-nøkkel som ikke kan leses ut igjen
  (`lagSignNokkel`, `extractable: false`). Med «Husk på denne enheten» lagres API Key og den nøkkelen i IndexedDB
  (`skuff-trading-ekte`). Teksten til Secret Key lagres aldri, verken i localStorage, logger eller sikkerhetskopien.
  Nøklene skal aldri til repoet, datagrenen eller noen annen tjener. Nøkkelen skal ikke ha «Enable Withdrawals».
- **Samme regler som papirhandelen.** `js/ekte.js` (motoren for ekte handel, også kjørbar i Node) bruker signalene,
  stoppene, størrelsene og regnskapet fra `motor.js`. Hvert oppsett har sin egen konto i regnskapet, mens myntene
  ligger samlet på Binance-kontoen. Ingen lån og ingen short (v5 kan ikke velges). Dagens tapsgrense og pausen etter
  tap gjelder, nødstoppen er av som i historikken.
- **USDC eller USDT** (`valuta` per oppsett, parene heter `BTCUSDC` osv.). Binance stengte handel mot USDT for kunder
  i EØS 31. mars 2025 (MiCA), så en norsk konto må trolig bruke USDC. Siden prøver en ordre mot begge ved tilkobling
  (`order.test`) og leser kontoens tillatelser: er USDT stengt, sier den fra og foreslår USDC. Alle myntene unntatt
  NEXO finnes mot USDC. Signalene regnes på lysene til paret som handles, mens historikken er regnet mot USDT.
- **Sikringer:** kjøp bare like etter at lyset er lukket (15 min / 20 min / 1 time for de tre lyslengdene), ett
  kjøpsforsøk per lys, minste kjøp 10 USD (Binance krever 5), høyst oppsettets egne penger, en ordre uten svar
  sendes ikke på nytt før børsen er spurt (`order.status` på vår egen ordre-id), avstemming mot saldoen etter hver
  runde, bare én fane kan kjøre motoren (Web Locks), stopp ved nøkkelfeil, og prøvemodus som ikke sender ordre.
- **Når noe svikter underveis** (rettet etter en uavhengig gjennomgang av koden 17. desember 2026, hver med test i
  `bot/test-ekte.js`). Regelen er at ingenting sendes to ganger, og at stopp og salg alltid går foran nye kjøp:
  - Hver ordre får vår egen id (`sk-<oppsettets merke>-<mynt>-<slag><tid><teller>`), også stoppen og OCO-listen, og
    det som sendes, lagres før det sendes (`o.venter` for kjøp og salg, `pos.beskytter` for stoppen). Kommer ikke
    svaret fram, spør neste runde Binance om ordren på id-en og bokfører eller tar den i bruk, i stedet for å sende
    en til. «Selg nå» og «Selg alt» avklarer det samme først. Navnene på feltene (`newClientOrderId`,
    `listClientOrderId`, `origClientOrderId`, `retryAfter`) er sjekket mot Binance sin dokumentasjon
    (`web-socket-api.md` og `errors.md`). Den sier ikke hvilken kode en ukjent ordreliste gir, så får oppslaget et
    nei med en annen kode enn -2013, avgjør listen over åpne ordre (`openOrderLists.status`) om stoppen kom fram.
  - Svar som betyr «vet ikke» (HTTP 5xx, kode -1006 og -1007) regnes som uavklart, ikke som avvist.
  - Stoppen som står hos Binance sammenlignes med posisjonen hver runde (`beskyttAvvik`). Ble en flytting ikke
    gjennomført, flyttes den i neste runde.
  - Stopp som er fylt bokføres, salg som feilet prøves igjen og manglende stopp legges inn før kursene hentes, så en
    feil hos kurstjenesten aldri står i veien for det.
  - Fylles kursmålet i en OCO bare delvis, har Binance avbrutt stoppen: resten avbrytes, det solgte bokføres, og
    resten får ny stopp og nytt kursmål.
  - Kan ikke nettleseren lagre (fullt lager), sendes ingen nye kjøp. Motoren går videre bare for å passe på det som
    eies (stopp, flytting av stopp og salg), og siden ber om at den ikke lukkes før en sikkerhetskopi er lastet ned.
  - Etter den andre gjennomgangen samme dag:
    - Svarer Binance -2011 på en avbryting, spørres det om ordren. Står den fortsatt (Binance bruker samme kode for
      «Market is closed»), er stoppen fortsatt vår, og ingenting selges ved siden av den.
    - Sier Binance tydelig nei til stoppen (f.eks. for mange stoppordre på mynten), går strategiens egne salg likevel,
      advarselen øverst sier at mynten står uten stopp, og mynten kjøpes ikke på nytt før det har gått et døgn eller
      en stopp er kommet inn (`o.stoppNei`).
    - Før en ny stopp legges inn for en posisjon uten kjent stopp, ses det etter åpne stopp med oppsettets id hos
      Binance (`egneStopp`, prefiks `sk-<merke>-<mynt>-b`; beina i en OCO får id-en med `-m` og `-s` bak). Én som
      passer helt, tas i bruk. Alle andre avbrytes, så det aldri står to.
    - Er tilstanden i nettleseren eldre enn det som er gjort hos Binance (lagringen sviktet før siden ble lastet på
      nytt, eller en eldre sikkerhetskopi ble hentet inn), ville regnskapet vært feil: oppsettet kunne solgt mynter
      det ikke eier, eller kjøpt for penger det alt har brukt. `merkForeldet()` sammenligner telleren i id-en på de
      siste ordrene hos Binance med telleren oppsettet husker, ved tilkobling og når en sikkerhetskopi hentes inn. Er
      Binance foran, merkes oppsettet (`o.foreldet`): det handler ikke mer og kan bare fjernes, og siden sier hvilke
      ordre eieren selv må se over hos Binance. Et kjøp som bare mangler svar, er ikke foreldet (det ble lagret
      først).
    - «Fjern uten å selge» bokfører salget når stoppen viser seg å være fylt, i stedet for å føre mynten som tapt.
    - En gammel forbindelse som stenges sent, avviser ikke lenger kall som venter på svar på den nye.
    - «Kom aldri fram» avgjøres 20 sekunder etter at ordren ble sendt (ikke etter at runden startet).
  - Svarer Binance 429 eller 418 (for mange kall), sendes ingenting før tiden Binance oppgir, er ute.
  - Innstillingene motoren handler etter leses bare fra `innstillinger.json` ved siden av siden, aldri fra
    datakilden (`?kilde=`), som en lenke kunne styrt.
  - Er mer låst i ordre hos Binance enn stoppene oppsettene kjenner, eller eier oppsettene mer enn kontoen har,
    vises en advarsel.
  - Det som selges for hånd, kjøpes ikke tilbake på det samme lyset.
- **Gebyrer:** leses fra hver handel hos Binance og summeres per valuta. Trekkes de i BNB, føres verdien som kostnad
  i oppsettet, også når BNB tar slutt midt i en ordre og resten trekkes i mynten.
- **Tilstanden** (oppsett, handler, logg) ligger i localStorage `trading-ekte` på enheten, med sikkerhetskopi som fil.
  Den følger ikke med til andre enheter, og motoren skal bare gå på én enhet.

**Ikke prøvd mot ekte Binance.** Binance svarer 451 herfra, så alt er prøvd mot `bot/binance-liksom.js`: en
liksom-børs som snakker samme WebSocket-API (signaturkontroll, saldo, markedsordre, stopp, OCO, gebyrer, regler for
steg og minstebeløp, EØS-sperre) med kurser testene styrer. `node --test trading/bot/test-ekte.js` kjører motoren mot
den (kjøres også av `test.js`). Lokalt i nettleseren: start `node trading/bot/binance-liksom.js 8098`, og sett
localStorage `trading-ekte-adresse` til `{"ws":"ws://127.0.0.1:8098/ws-api/v3","data":"http://127.0.0.1:8098"}`
(virker bare på localhost, og siden merker det tydelig). Første gang mot ekte konto bør man bruke prøvemodus, og så
et lite beløp mens man følger med.

## Koble til Binance

Binance stenger API-et for maskiner i USA (svar 451), og GitHub sine servere står i USA. Testbørsen og ekte handel
må derfor kjøres fra en maskin i Norge, for eksempel en Raspberry Pi eller en PC som står på. Papirhandelen på
GitHub kan fortsette ved siden av.

1. **Lag en egen innstillingsfil** på maskinen, så repoets fil fortsatt sier `papir` (ellers stopper GitHub-boten):
   kopier `trading/innstillinger.json` til f.eks. `~/trading/innstillinger.json`.
2. **Testbørs først** (lekepenger, men ekte ordre): logg inn på testnet.binance.vision med GitHub, lag en API-nøkkel,
   og sett `"modus": "testnet"` i din fil. Sett `"aktive"` til strategiene du vil bruke (kopier linjen fra
   «Min portefølje» i dashbordet), og `"startkapital"` til beløpet hver strategi skal handle for.
3. **Start boten** med nøklene som miljøvariabler (aldri i repoet):
   ```sh
   export BINANCE_API_KEY=...  BINANCE_API_SECRET=...
   export TRADING_INNSTILLINGER=~/trading/innstillinger.json
   node trading/bot/bot.js ~/trading/data --nullstill    # første gang
   node trading/bot/bot.js ~/trading/data --sloyfe --server 8080
   ```
   Dashbordet med dine egne data: http://localhost:8080/trading/ (eller `?kilde=` med en annen adresse).
4. **Ekte penger**: lag en API-nøkkel på binance.com med bare «Enable Spot & Margin Trading». Aldri «Enable
   Withdrawals». Lås nøkkelen til IP-adressen hjemme. Sett `"modus": "live"` og i tillegg `export BINANCE_LIVE=ja`
   (en ekstra sikring). `live.maksOrdreUsdt` (standard 50) er et tak per kjøp. Start smått.

I testnet og live handler bare strategiene i `"aktive"`, hver med sitt eget regnskap og `startkapital`. Kontoen på
Binance må ha minst så mange USDT som antall aktive strategier ganger `startkapital`, ellers avviser Binance kjøpene.
Stopp og kursmål legges som en OCO-ordre på Binance rett etter kjøpet, så posisjonen er beskyttet selv om maskinen
stopper. Når stoppen flyttes, byttes ordren ut. Strategier som shorter (v5) handler ikke mot Binance ennå. Ikke handle de samme myntene for hånd på kontoen mens boten kjører,
da blir regnskapet feil. Strategier på 15-minutters lys bør kjøres med `--sloyfe`, så ingen signaler kommer for sent.

Binance-delen er skrevet etter Binance sin API-dokumentasjon, men er ikke prøvd mot ekte nøkler. Kjør den på
testbørsen en stund før ekte penger.

Data fra ekte handel bør bli på egen maskin: grenen `trading-data` er offentlig.
