# Trading-boten (skuff.no/trading/)

En dagshandel-bot for BTC, ETH, XRP og BNB mot USDT, med dashbord. Den har 42 strategier (14 typer, hver på 15-minutters,
1-times og 4-timers lys), og hver av dem handler med sine egne 1 000 fiktive USD (papirhandel) på ekte kurser fra Binance,
med Binance sine gebyrer, kjøps-/salgskurser og avrundingsregler. Én gang i døgnet testes alle strategiene på de siste
90, 180 og 365 dagene (backtest), og hvert år fra 2018 til i dag (historikk). På dashbordet kan man sammenligne dem, se hvordan hver av dem har handlet, og
stjernemerke («aktivere») de man vil bruke. Den samme koden kan senere handle på Binance med de aktive strategiene
(testbørsen først, så ekte penger).

## Slik henger det sammen

| Del | Fil |
| --- | --- |
| Motor: indikatorer, strategiene, risiko, gebyrer, regnskap, backtest | `js/motor.js` (brukes av både boten og dashbordet) |
| Boten: én runde for alle strategiene per kjøring | `bot/bot.js` |
| Backtest av alle strategiene (90, 180 og 365 dager) | `bot/backtest.js` |
| Historikk: alle strategiene fra 2018 til i dag (År for år, Velg periode) | `bot/historikk.js` |
| Markedsdata (åpent API, ingen nøkkel) | `bot/marked.js` |
| Papirbørs (fiktive penger) | `bot/bors/papir.js` |
| Binance (testbørs eller ekte) | `bot/bors/binance.js` |
| Innstillinger | `innstillinger.json` |
| Dashbordet | `index.html`, `js/dashbord.js`, `js/graf.js`, `css/stil.css` |
| Tester | `bot/test.js` (`node --test trading/bot/test.js`) |

- `.github/workflows/trading-bot.yml` kjører boten hvert kvarter på GitHub (og når noe under `trading/` endres på `main`),
  og backtesten og historikken når forrige er over 20 timer gammel. Alt lagres på grenen `trading-data`: `tilstand.json`,
  `handler.json`, `kurve.json`, mappen `backtest/` (`oversikt.json` og én fil per strategi) og mappen `historikk/`
  (`aar.json` og `dager.json`). Kursene til historikken (15-minutterslys siden 2017, ca. 70 MB) ligger i GitHub sin
  hurtiglagring (actions/cache), så bare de nye hentes fra Binance. Grenen har bare én lagring, som erstattes
  hver gang. Dashbordet leser filene derfra (raw.githubusercontent.com).
- «Run workflow» under Actions: «nullstill» starter papirhandelen på nytt, «backtest» kjører backtesten og historikken med en gang.
- `"aktiv": false` i innstillingene stopper nye kjøp. Åpne posisjoner forvaltes fortsatt (stopp, kursmål, tidsgrense).
- `"overstyr": { "tilbaketrekk-1h": { "stoppAtr": 2.5 } }` endrer innstillingene for én strategi (i boten og backtesten).
  «Test strategi» i dashbordet lager teksten.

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

Myntkastet er med for å vise hva flaks gir etter gebyrer. En strategi som ikke slår det tydelig, har ikke vist noe.

Felles risiko: høyst 1 % av verdien risikeres per handel og høyst 30 % i én mynt, ingen nye kjøp resten av dagen etter
3 % fall, og to timers pause i en mynt etter en tapshandel. Nødstoppen (ingen nye kjøp etter 20 % fall fra toppen) er
slått av i sammenligningen, så man ser hele perioden. Dashbordet viser når den ville slått inn. Mot Binance gjelder den.

Backtest over de siste 12 månedene (desember 2025 til desember 2026, et år der de fire myntene falt ca. 52 % samlet):
bare Bollinger-klem på 4-timers lys gikk i pluss (+4 %, 30 handler). Strategiene på 4-timers og 1-times lys tapte
for det meste 1–25 %, og alle på 15-minutters lys tapte 20–75 %, mest på gebyrer, omtrent som myntkastet.
Gebyrene avgjør: 0,1 % per handel er 0,2 % per runde, og på 15-minutterslys er bevegelsene for små til å dekke det.
Med 42 strategier vil noen se gode ut av flaks, og et år med historikk sier lite om fremtiden. Ikke velg strategi bare
etter beste backtest (overtilpasning). Se også om den holder seg i papirhandelen fremover.

## Historikk fra 2018

`bot/historikk.js` kjører alle strategiene i én sammenhengende kjøring fra 1. januar 2018 til siste hele døgn. 1 time og
4 timer settes sammen av 15-minutterslysene, slik Binance gjør. For hvert døgn lagres endringen i verdien, døgnets
laveste verdi, antall handler og gebyrene (`dager.json`). Av det regner `periodeStat()` i `js/motor.js` ut hvilken som
helst periode, med 1 000 USD ved starten av perioden: i `aar.json` for hvert år, og på dashbordet for «Velg periode».
Kjøringen har ingen minste ordre og ingen avrunding til Binance sine steg, så prosentene blir de samme uansett hvor
stor kontoen er (ellers blir strategier som taper nesten alt, stående fast under minste ordre). En handel som var åpen
ved starten av en periode, er med. Derfor kan et år avvike noen prosentpoeng fra en egen kjøring som starter tom 1. januar.
XRP kom på Binance i mai 2018 og BNB i november 2017, så i 2018 handlet strategiene XRP bare fra mai, og kjøp og hold
for 2018 er BTC, ETH og BNB.

Resultater 2018 til desember 2026 (kjøp og hold av like mye i hver mynt: +1 837 %, mest takket være BNB):
- Bare 11 av 42 strategier tjente penger over hele perioden, og ingen slo kjøp og hold. Best var Skilpadde 4t (+515 %,
  ca. 22 % i året), EMA-kryss 4t (+356 %) og EMA-kryss 1t (+285 %). De beste trendstrategiene på 4 timer tapte
  mindre i de dårlige årene (2018, 2022, 2026) og tjente mindre i de gode.
- Alle strategiene på 15-minutters lys tapte nesten alt (−82 til −100 %), år etter år, på gebyrene. Det samme gjorde
  myntkastet på 15 minutter og 1 time.
- Også her er det mange strategier og ett marked. At noe har virket i 2018–2026, er ingen garanti for at det virker videre.

## Kjøre lokalt

```sh
node trading/bot/bot.js trading/data                  # én runde (papirhandel), data i trading/data/
node trading/bot/backtest.js trading/data --tving     # backtest av alle strategiene (ca. et halvt minutt)
node trading/bot/historikk.js trading/data --tving    # fra 2018 (første gang ca. 1 min henting og 2 min regning)
node trading/bot/bot.js trading/data --sloyfe         # kjør hvert minutt
node trading/bot/bot.js trading/data --server 8080    # dashbordet på http://localhost:8080/trading/ (leser trading/data/)
```

Node 20 eller nyere, ingen pakker å installere. `trading/data/` er i `.gitignore`.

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
stopper. Når stoppen flyttes, byttes ordren ut. Ikke handle de samme myntene for hånd på kontoen mens boten kjører,
da blir regnskapet feil. Strategier på 15-minutters lys bør kjøres med `--sloyfe`, så ingen signaler kommer for sent.

Binance-delen er skrevet etter Binance sin API-dokumentasjon, men er ikke prøvd mot ekte nøkler. Kjør den på
testbørsen en stund før ekte penger.

Data fra ekte handel bør bli på egen maskin: grenen `trading-data` er offentlig.
