# Trading-boten (skuff.no/trading/)

En dagshandel-bot for BTC, ETH, XRP og BNB mot USDT, med dashbord. Den startet med 1 000 fiktive USD
(papirhandel) på ekte kurser fra Binance, med Binance sine gebyrer, kjøps-/salgskurser og avrundingsregler.
Den samme koden kan senere handle på Binance (testbørsen først, så ekte penger).

## Slik henger det sammen

| Del | Fil |
| --- | --- |
| Motor: indikatorer, strategi, risiko, gebyrer, regnskap, backtest | `js/motor.js` (brukes av både boten og dashbordet) |
| Boten: én runde per kjøring | `bot/bot.js` |
| Markedsdata (åpent API, ingen nøkkel) | `bot/marked.js` |
| Papirbørs (fiktive penger) | `bot/bors/papir.js` |
| Binance (testbørs eller ekte) | `bot/bors/binance.js` |
| Innstillinger | `innstillinger.json` |
| Dashbordet | `index.html`, `js/dashbord.js`, `js/graf.js`, `css/stil.css` |
| Tester | `bot/test.js` (`node --test trading/bot/test.js`) |

- `.github/workflows/trading-bot.yml` kjører boten hvert kvarter på GitHub og lagrer `tilstand.json`, `handler.json` og
  `kurve.json` på grenen `trading-data`. Dashbordet leser dem derfra (raw.githubusercontent.com).
- «Run workflow» med «nullstill» under Actions starter på nytt med startkapitalen.
- `"aktiv": false` i innstillingene stopper nye kjøp. Åpne posisjoner forvaltes fortsatt (stopp, kursmål, tidsgrense).

## Strategien (standard)

1-times lys. Kjøper bare i opptrend (kurs over EMA 200, EMA 21 over EMA 55) når RSI har vært under 40 og krysser
tilbake over 50 (et tilbaketrekk som snur). Stopp 2 × ATR under, kursmål 4 × ATR over, stoppen flyttes til
«gevinst etter gebyr» når kursen har steget like mye som risikoen, og følger deretter 2,5 × ATR under toppen.
Alt selges senest etter 24 timer. Høyst 1 % av verdien risikeres per handel og høyst 30 % i én mynt. Dagens
tapsgrense er 3 % og nødstopp ved 20 % fall fra toppen.

Backtest over de siste 12 månedene (desember 2025 til desember 2026, et år der de fire myntene falt ca. 50 % samlet):

| Oppsett | Resultat | Kjøp og hold | Handler | Gebyrer | Største fall |
| --- | --- | --- | --- | --- | --- |
| 1 t, tilbaketrekk (standard) | −3,6 % | −50 % | 68 | 40 USD | 7,7 % |
| 1 t, tilbaketrekk + utbrudd | −15,9 % | −50 % | 247 | 132 USD | 21,8 % |
| 15 min, tilbaketrekk | −20,6 % | −50 % | 203 | 109 USD | 21,3 % |

Gebyrene avgjør: 0,1 % per handel er 0,2 % per runde, og på 15-minutterslys er bevegelsene for små til å dekke det.
Ingen av oppsettene tjente penger i et fallende marked, og et år med historikk sier lite om fremtiden.
Prøv selv under «Test strategi» i dashbordet.

## Kjøre lokalt

```sh
node trading/bot/bot.js trading/data                  # én runde (papirhandel), data i trading/data/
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
   og sett `"modus": "testnet"` i din fil.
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

I testnet og live legges stopp og kursmål som en OCO-ordre på Binance rett etter kjøpet, så posisjonen er beskyttet
selv om maskinen stopper. Når stoppen flyttes, byttes ordren ut. Saldoen hentes fra Binance i hver runde.
Ikke handle de samme myntene for hånd på kontoen mens boten kjører, da blir regnskapet feil.

Binance-delen er skrevet etter Binance sin API-dokumentasjon, men er ikke prøvd mot ekte nøkler. Kjør den på
testbørsen en stund før ekte penger.

Data fra ekte handel bør bli på egen maskin: grenen `trading-data` er offentlig.
