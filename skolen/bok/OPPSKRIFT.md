# Slik skrives en lærebok

Bøkene skal kunne brukes alene. En elev som bare har denne boka, skal lære alt faget krever på trinnet, forstå det, og kunne øve til det sitter. Les også `../OPPSKRIFT.md` (figurene `F.…`, tegningene i `tegn/`, formler med `$…$`, farger og engelsk) og `../tegn/OVERSIKT.md` (alle tegninger og modeller med delnavn).

## Filene
- Én bok er én fil: `bok/innhold/<id>.js`. Blir den over ca. 2500 linjer eller 350 kB, deles kapitlene: `<id>b.js`, `<id>c.js` osv. legger til kapitler med `BOKER["<id>"].mer = [...(BOKER["<id>"].mer || []), () => [ … ]]`.
- Id: `norsk-0` … `norsk-13` (lesing og skriving sammen), `matte-0` … `matte-10`, `matte-1p`, `matte-1t`, `matte-2p`, `matte-r1`, `matte-s1`, `matte-r2`, `matte-s2`, `engelsk-0` … `engelsk-13`, `samfunn-0` … `samfunn-10`, `geografi`, `samfunnskunnskap`, `historie-12`, `historie-13`, `natur-0` … `natur-10`, `natur-sf`, `natur-yf`, `natur-pb`, `krle-1` … `krle-10`, `religion`, `mathelse-1` … `mathelse-10`, `musikk-1` … `musikk-10`, `fysikk-1`, `fysikk-2`, `kjemi-1`, `kjemi-2`, `biologi-1`, `biologi-2`.
- Alle felt og blokker står forklart øverst i `motor.js`. Bruk bare dem.

```js
bok("matte-5", { navn: "Matte 5", under: "Kort, lokkende undertittel", fag: ["matte"], trinn: 5, sett: ["matte-5"],
  om: "Baksideteksten: hva eleven kan når boka er ferdig, tre–fem setninger.",
  ord: { teller: "Tallet over brøkstreken. Det sier hvor mange deler vi har.", … } }, () => [
  { navn: "Brøk", laer: ["…"], inn: ["En åpning som vekker nysgjerrighet"], del: [
    { navn: "Hva er en brøk?", ferd: ["m5-brok-del"], km: "KM13266", inn: [ "Tekst …", { f: F.brok(3, 4), t: "…" }, { eks: "…", los: ["…"] }, … ], oppg: [ { grad: 3, sp: "…", svar: "…" } ] }
  ], sam: ["…"], samf: "<svg …>" }   // samf: valgfri figur i sammendraget (over punktene), når det ellers blir stående alene på en tom side. Én SVG blir høyst 88 mm høy; flere figurer legges i en <div style="display:grid;gap:1em;width:100%">
]);
```
`sett` er de samme målsettene som i planen (`plan/<fag>-<trinn>.js`). Har trinnet ingen egne mål (planen sier `mot`), settes målsettet det arbeides mot.

## Innholdet
1. **Start med planen.** Boka følger planen for trinnet: samme kapitler, eller en bedre rekkefølge når det gjør boka bedre. Hver ferdighet i planen skal være med i ett delkapittel (`ferd`). To eller tre ferdigheter som hører tett sammen, kan dele ett. Les forklaringene og oppgavene til ferdighetene i `fag/` før du skriver, så bokas ord, metoder og tegn er de samme som i portalen.
2. **Skriv ny læretekst.** Ikke lim sammen skjermteksten. En bok har plass til sammenheng: hvorfor vi trenger dette, hvordan det henger sammen med det vi kan, hele tanken bak en regel, og flere eksempler av ulik slag.
3. **Kompetansemålene** (`plan/maal.js`) er kontrakten. Gå gjennom dem ett for ett når boka er ferdig, og spør: Kan eleven gjøre akkurat dette etter boka? Mål som ikke har noen ferdighet i portalen (samtale, forsøk, å låne bøker, å bygge noe), får sitt eget delkapittel eller en `snakk`/`gjor` og føres opp med `km`. `test.js` sier fra om mål som mangler.
4. **Hvert delkapittel** bygges omtrent slik, men varier, så boka ikke blir en mal:
   - en åpning: et spørsmål, en situasjon, noe overraskende. Aldri «I dette kapitlet skal vi …»
   - forklaringen i små skritt, med minst én figur som viser selve ideen (ikke pynt)
   - `eks`: gjennomregnede eksempler eller mønstersvar, fra lett til sammensatt, der hvert steg sier *hvorfor*
   - `regel`: det viktigste, kort
   - `feil`: misforståelsen mange har, og hvorfor den er gal
   - `tenk`: ett eller to spørsmål midt i teksten, der eleven må tenke før hen leser videre (med svar)
   - `visste`, `gjor`, `snakk`: når det gir noe. Fakta skal være sikre
   - oppgavene kommer av seg selv fra ferdighetene: to på hver av de fem gradene (`antall` kan endres, også per grad: `antall: [1, 1, 0, 1, 2]`). Legg til egne (`oppg`) når papir gir bedre oppgaver enn skjermen: lengre regnestykker, tegne, konstruere, skrive, drøfte, forklare for noen. Egne oppgaver har `sp`, `grad` 1–5 og `svar` (eller `linjer` når eleven skriver fritt, gjerne med `svar: "For eksempel: …"`). Deloppgaver skrives «a) … b) … c) …» i `sp`, så blir de en liste (tekst etter listen må ha en blank linje foran seg). Fra 5. trinn står oppgavene i to spalter: `bred: true` bare når en figur eller tabell ellers blir uleselig. Fra 8. trinn tegnes ikke skrivelinjer, for elevene skriver i egen bok
5. **Sammendraget** (`sam`) er det eleven repeterer kvelden før prøven. **Ordlista** (`ord`) forklarer alle fagord med enkle ord: 5–15 ord for de minste, 30–80 ellers.

## Hvor mye
Læretekst per ferdighet, uten oppgavene (`test.js` krever omtrent halvparten): førskole 60–90 ord som en voksen leser høyt, 1. trinn 80–120, 2. trinn 150–200, 3.–4. trinn 300–400, 5.–7. trinn 500–700, 8.–10. trinn 700–1000, VG 900–1400. I matte teller formlene lite, så der er det greit med færre ord og flere eksempler. Lengde er ikke målet: skriv det eleven trenger for å forstå, og ikke noe fyll. Minst én figur per delkapittel, gjerne tre.

## Språket
- Skriv til eleven («du»), i elevens språk: korte setninger for de yngste, ordentlig fagspråk fra 5. trinn, voksen tone fra 8. Alt fagspråk forklares første gang. Bokmål, bortsett fra det som skal være nynorsk, samisk eller engelsk (`{en:…}`).
- Levende og konkret. Ekte steder, tall og situasjoner. Humor når det faller naturlig. Ingen fraser («spennende verden», «la oss dykke ned i», «ikke bare X, men Y»), ingen tomme innledninger, ingen lange tankestreker (—).
- Boka er papir: aldri «trykk», «skjermen», «appen», «dra» eller «lytt til opptaket» i egen tekst. `trykk på delene` finnes ikke: skriv navnene på figuren (`F.bilde("hjerte", { navn: true })`) og forklar delene i teksten.
- Fra førskole til 2. trinn leser en voksen lærerteksten høyt. Det barnet selv skal lese, står i `les` eller som egne ord.
- Samme regler som portalen: nøytralt i politikk og religion, ingen nåværende politikere som gode eller dårlige, respektfulle ord, to hjem er like vanlig som ett, ingen kropps- eller slankefokus, saklig om det som er vondt, og Alarmtelefonen 116 111 der det passer. Muhammed og andre profeter i islam avbildes aldri. Tall som endrer seg, skal ha år. Alle tekster er egne. Eldre dikt og sitater bare når de er falt i det fri og ordlyden er sikker. Kong Haakon 8. er konge (fra 28. august 2026).

## Figurer
- `F.…` gir de samme figurene som i portalen, og alle tegninger i `tegn/` kan brukes: `F.bilde("celle", { navn: true, anim: false })`, med `navn: ["kjerne"]`, `tall: [...]`, `lys: [...]` eller `utsnitt`.
- Modeller (`tegn/`-filene med `sim`) brukes med `{ sim: "kast", o: { v: 20, a: 45 }, tid: 1.4, t: "…" }`. På papir står den stille på det tidspunktet, i nettleseren kan eleven stille på den. Vil du vise flere tilstander: `{ rad: [{ f: simTegn("kast", {...}, 0), t: "Start" }, …] }`.
- `side: true` legger en liten figur ved siden av teksten (ikke for figurer med mye liten skrift). `stor: true` for detaljrike figurer. `rad` for sammenlikning.
- Animasjoner står stille på papir og vises i sluttstillingen. Se at figuren gir mening da.
- Mangler du en figur, tegner du den selv som SVG med `F.svg(b, h, …)`, i samme stil: rene flater, `var(--ink)`, `var(--bla)` osv. Lag den stor og tydelig nok til å leses på papir.

- **Folk og dyr for de yngste:** `tegn/folk.js` (`tegn: ["folk"]` i boka, `F.folk` i koden) har selen Selma, barna Leo, Mira, Omar og Una, voksne, dyr, hus, båter og ferdige oppgaveark. Bøkene til og med 4. trinn bruker dem, så barnet kjenner dem igjen fra bok til bok. Selma omtales uten «han» eller «hun». Barna blir eldre: i 3. og 4. trinn er de 8–9 år og gjør andre ting. Andre personer kan komme i tillegg.

## Lært av de første bøkene
- **Sammenheng:** la noe gå igjen gjennom hele boka (en ramme, et sted, en gjeng, et stort spørsmål), så den blir en bok og ikke en samling sider. Finn noe som passer faget og alderen, ikke det samme som i de andre bøkene.
- **Figurer:** mange store figurer etter hverandre gir halvtomme sider. Legg tekst mellom dem, sett små figurer ved siden av teksten (`side: true`) eller i `rad`, og ikke ha to figurer over en halv side rett etter hverandre. Se etter tomme felt på bildene av sidene.
- **Egne oppgaver:** se hva de automatiske blir på papir. Blir en ferdighet dårlig på papir (bildevalg, lytting, «trykk på»), settes `antall: 0` og boka får egne oppgaver på alle fem gradene. Automatiske oppgaver kan endre seg når `fag/` endres, så vis aldri til oppgavenummer i teksten.
- **Nivåene:** alle fem gradene skal finnes i hvert delkapittel. Er det få automatiske på Sterk og Ekspert, lager du egne: de skal kreve mer tenkning, ikke bare større tall.
- **`feil`:** `feil` er det mange tror eller gjør (vises med ✗), og `rett` er det som stemmer og hvorfor (✓). Skriv `feil` slik at den gale tanken er tydelig gal: «Mange tror at …».
- **`av`** er en kort linje under tittelen på en lesetekst. Flere mellomrom på rad slås sammen: skill ord i lister med « · ».
- **Kart:** `F.kart(…, { navn: [...] })` flytter navn som kolliderer ut til siden med en strek. Zoom inn med `rundt` når landene er små.
- **Fakta:** kontrollørene har funnet feil i det forfatterne var nesten sikre på (årstall, «først», «størst», avstander, antall). Er du ikke sikker, søker du, eller du skriver det rundere.
- **Lengden:** 130–280 sider er vanlig. Er boka mye lengre, er det trolig for mye luft eller for mange store figurer.

## Prøv boka
```bash
node skolen/bok/test.js <id>                          # dekker boka planen og målene, og er alt i orden?
node skolen/bok/lag-pdf.js <mappe> <id>               # setter hele boka som PDF (noen sekunder)
pdftoppm -r 60 -f 4 -l 15 -png <mappe>/<id>.pdf <mappe>/s    # sidene som bilder
montage <mappe>/s-*.png -tile 4x -geometry +6+6 <mappe>/ark.png
```
Se på **alle** sidene når kapitlet er ferdig (små bilder for helheten, 110 punkter for sider med figurer og formler): riktige figurer, ingen tekst oppå tekst, ingen nesten tomme sider, tabeller som får plass, formler som er riktige. Les teksten på nytt som en streng lærer og som en elev som ikke forstår: Hvor hopper den over noe? Regn over alle eksempler og svar. Slå opp fakta du ikke er helt sikker på.
