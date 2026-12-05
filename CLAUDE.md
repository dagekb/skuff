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
