# Slik lages innholdet i Stjernereisen

Innholdet ligger i `fag/<fag>-<trinn>.js` (for eksempel `fag/matte-5.js`), og planen for trinnet i `plan/<fag>-<trinn>.js`. Fagene er
matte, lesing, skriving, engelsk og samfunnsfag (`samfunn`). En fil er bare en rekke kall på `ferdighet({...})`, inni `{ … }`
så hjelpefunksjonene i filen ikke kolliderer med andre filer. Alt må virke uten nettleser (ingen `document`/`window`).

```js
{
const ferdig = 1;           // egne hjelpere og ordlister er greit her inne
ferdighet({
  id: "m2-ganging-5",       // unik og FAST: endres den, mister barnet stjernene. m/l/s/e/sf + trinn + navn, små bokstaver
  fag: "matte",             // "matte" | "lesing" | "skriving" | "engelsk" | "samfunn"
  trinn: 3,                 // 0 førskole, 1–10, 11 = VG1, 12 = VG2, 13 = VG3
  kap: "Gangetabellen",     // kapittel. Ferdigheter med samme kapittel samles
  navn: "Femgangen", ikon: "5·", om: "Tell med fem og finn svaret.",   // ikon: emoji eller høyst 4 tegn
  forklar: () => [ {t, f, les}, … ],       // 3–6 steg, med animert figur på de fleste
  oppgave(n, r) { … return {type, sp, …}; },   // n = nivå 1–5, r = tilfeldighet
  rask: (r, n) => ({ q: "5 · 7", svar: "35", feil: ["30", "40", "36"] })   // bare der fart er bra å øve på (Meteorregn)
});
}
```

Valgfrie felt på ferdigheten: `krever: ["matte-8"]` (andre filer som må være lastet), `per` (riktige svar i hvert oppdrag, standard 10; bare
for lange skriveoppgaver o.l.), `lang: true` (lange tekster eller fri skriving: holdes utenfor
«Dagens reise»), `uprovd: true` (ikke med i Planetmester og plassering; bruk for `fri` og `haand`), `faa: 6` (hvis færre ulike oppgaver
enn testen krever, er riktig), `sekunder` (tid per meteor, standard 11).

## De fem vanskelighetsgradene
Hver ferdighet har fem oppdrag, ett per nivå n: **1 Start, 2 Øve, 3 Trygg, 4 Sterk, 5 Ekspert**. Hvert oppdrag er 10 riktige svar, like mye på
hver grad. Derfor må `oppgave(n, r)` gi MANGE ulike oppgaver på HVER grad, og gradene må kjennes forskjellige.
Nivå 1 skal nesten alle klare rett etter forklaringen. Nivå 3 er det man skal kunne på trinnet. Nivå 5 er en skikkelig utfordring på samme
trinn. La nivået styre tall, lengde, oppgavetype og om figuren er med. En ferdighet bør bruke 2–4 oppgavetyper, ikke bare `valg`.

## Teksten
`T()` tolker: `**fet**`, `*kursiv*`, `{en:engelsk tekst}` (leses med engelsk stemme), `{rod:farget}` (rod bla gronn oransje lilla rosa turkis graa), linjeskift og formler `$\frac{1}{2}$`. Skal stjerne eller dollartegn vises som de er (regneark, kode), skrives `\\*` og `\\$` i JS-teksten: `"=B2\\*1,02"`.
I JavaScript-strenger må `\` dobles: `"$\\frac{1}{2}$"`, eller bruk String.raw. Formlene kan: `\frac \sqrt[n]{} ^ _ \cdot \leq \geq \neq
\approx \pm \infty \pi` (greske bokstaver) `\int_{a}^{b} \sum \lim_{x \to 2} \vec{a} \overline{} \binom{n}{k} \text{…} \farge{rod}{…} \vek{1 \\ 2}
\cases{a & b \\ c & d} \Rightarrow \Leftrightarrow \lor \in \cup \cap \mathbb{R} \sin \cos \tan \ln \lg \quad`. Desimaltegn er komma, gangetegn `·`.
Bruk `tall(x)` når et tall settes inn i vanlig tekst (12345.5 → «12 345,5», minus blir «−»), og `tallord(n)` for ord.
Parenteser rundt brøker og vektorer blir store av seg selv. I formler skrives desimaltall med `tall(x)` også. Tallene i `{…}`-merker kan ikke inneholde krøllparenteser.

## Tilfeldighet: `r`
`r.hel(a, b)` (begge ender med), `r.ikke0(a, b)`, `r.des(a, b, desimaler)`, `r.av(liste)`, `r.sjanse(.5)`, `r.bland(liste)`, `r.trekk(liste, n)`,
`r.valgTall(svar, 4, [typiske feil], {min, steg, vis})` gir ferdig liste til `valg` (svaret settes da som `svar: tall(svar)`).
Bruk ALDRI Math.random. Andre hjelpere: `sfd(a, b)`, `mfm(a, b)`, `forkort(t, n)`, `regn(lesUttrykk("2x+1"), {x: 3})`, `uttrykkTex(lesUttrykk(s))`.

## Oppgavetypene
Felles felt: `sp` (spørsmålet, må være med), `fig` (figur over svaret), `lyd` (tekst som bare leses høyt, f.eks. diktat: «Hør»-knapp),
`les` (egen opplesing av spørsmålet når `sp` ikke bør leses som det står), `hint`, `losning` (må være med, unntatt for `fri`: tekst eller liste av steg
`{t, f}` som viser hvordan man kommer fram til svaret MED TALLENE I OPPGAVEN), `hvis: {"12": "Du la sammen i stedet for å gange."}`
(egen melding for et bestemt feilsvar, nøkkelen er teksten på valget eller tallet slik `tall()` skriver det).

| type | felt |
|---|---|
| `valg` | `svar` + `feil: [1–5]` (stokkes), eller `valg: [fast rekkefølge]` + `svar`. Et valg kan være `{f: svg, t: tekst}` |
| `flervalg` | `riktige: []`, `feil: []` (velg alle som passer) |
| `tall` | `svar`: tall, `[teller, nevner]` eller `[hel, teller, nevner]`. `enhet`, `foran`, `tol` (tillatt avvik, bruk ved avrunding), `forkortet: true`, `aar: true` når svaret er et årstall (vises 1814, ikke 1 814) |
| `tekst` | `svar`: ord/setning eller liste med godtatte. `noye: true` når store bokstaver og tegn teller. `start`: feil tekst som skal rettes. `tegn: ["é"]` ekstra taster |
| `haand` | `ord` (1–9 bokstaver/sifre, skrives med finger eller Apple Pencil). `spor: true` følger strekene |
| `bygg` | `svar: [biter i rekkefølge]`, `ekstra: []`, `skille: " "` for ord til setning (standard ""), `ogsaa: ["annen riktig rekkefølge"]` (mellomrom betyr ingenting), `tomt: "teksten før noe er valgt"` |
| `rekke` | `svar: [3–8 i riktig rekkefølge]`, `liggende: true`, `mono: true` for kodelinjer |
| `par` | `par: [[venstre, høyre], …]` 2–6 par |
| `sorter` | `kurver: [2–4 navn]`, `ting: [[tekst, kurvnummer], …]` 3–10 |
| `fyll` | `tekst: "Jeg [har|hadde|ha] en [hund]."` Første er riktig, resten er feil. Bare ett alternativ: eleven skriver selv. Finnes det flere riktige svar da, settes `godta: [["I am"], [], …]`, én liste per hull |
| `merk` | `tekst: "Den [store] hunden løp [fort]."` (trykk på ordene i klammer), eller `biter: [setninger]` + `svar: [nummer fra 0]`, `mono: true` for kodelinjer. `godta: ["ord"]`: ord som ikke er med i fasiten, men som ikke regnes som feil |
| `tallinje` | `fra`, `til`, `steg` (streker), `vis` (avstanden mellom strekene som får tall, for eksempel 10), `snapp` (hvor nøyaktig), `svar`, `tol`, `fmt: aar` når tallene er årstall |
| `plott` | `x: [fra, til]`, `y: [fra, til]`, `svar: [[x, y], …]` eller `paa: x => 2 * x + 1` med `antall`. `linje: true`, `graf: {f: […]}` |
| `uttrykk` | `svar: "2x+3"` (alt som er matematisk likt, godtas), `vars: "x"`, `form: "faktorisert"/"utvidet"/"enkel"`, `foran: "$f'(x)=$"`, `konstant: true` (+ C), `tol: 0.01` (så mye tallene foran x kan avvike når de rundes av) |
| `losninger` | `svar: ["2", "-3"]` (uttrykk; tom liste = ingen løsning), `navn: "x"`, `tol` |
| `klokke` | `svar: [time, minutt]`, `steg: 5` |
| `brokfarg` | `svar: [teller, nevner]`, `deler` (antall ruter i figuren), `form: "sirkel"/"rekt"` |
| `penger` | `svar: kroner`, `mynter: [1, 5, 10, 20, 50, 100, 200, 500]` |
| `kart` | trykk på kartet: `kart: "europa"`, `svar: "FR"` eller `["NO", "SE"]` (alle skal trykkes på), eller et sted: `punkt: [["Oslo", 59.9, 10.7], …]` (3–8, uten navn på kartet) + `svar: "Oslo"`. Ellers som `F.kart`: `utsnitt`, `rundt`, `farg`, `navn`, `elver`, `tekst`, `linje` |
| `trykk` | trykk på en del av en tegning: `bilde: "hjerte"`, `svar: "aorta"` eller `["hoyreForkammer", "venstreForkammer"]` (nøklene til delene), `blant: ["aorta", …]` hvis bare noen deler skal kunne trykkes på, `o: { demp: false }` = valg til `F.bilde` |
| `sim` | still inn en modell: `sim: "kast"`, `start: { v: 15, a: 30 }`, `maal: { rekkevidde: [39, 42] }` (tallene fra `verdi`, minst og størst), `riktige: { v: 20, a: 45 }` (én innstilling som er riktig), `vis: ["v"]` = bare disse gliderne, `avlesning: false` skjuler tallene, `bare: { ting: ["stein", "korkpropp"] }` tar med bare noen av knappene i et valg |
| `balanser` | reaksjonslikning med pluss og minus: `venstre: ["H2", "O2"]`, `hoyre: ["H2O"]`, `svar: [2, 1, 2]` (minste hele tall), `tell: true` viser atomene på hver side (grad 1–2), `navn: [...]`, `tilstand: ["g", "g", "l"]`, ioner skrives `"Fe^3+"` |
| `snakk` | uttale og samtale på spansk, se Spansk under |
| `fri` | `sjekk: [2–5 ting å se etter]`, `eksempel`: et godt svar, `min`: antall ord (eksempelet må ha minst like mange), `start` |

Lesetekster: `return { passasje: { tittel, tekst, fig }, deler: [oppgave, oppgave, …] }`. Avsnitt skilles med tom linje. 3–5 spørsmål per tekst. Er teksten på et annet språk, settes `sprak: "en"`, `"sv"`, `"da"` eller `"se"` i `passasje`: bare norsk, engelsk og spansk (`"es"`) kan leses høyt.

I uttrykk som eleven skriver (`uttrykk`, `losninger`) brukes `*` eller ingenting for gange, `/`, `^`, `sqrt(…)`, `ln(…)`, `sin(…)`, `e`, `pi`.

## Figurene
Se `js/figurer.js` (hver figur har en kommentar med feltene): `F.ord F.brikker F.emoji F.tallinje F.tiramme F.tierstaver F.rutenett F.areal
F.oppstilling F.brok F.klokke F.penger F.vekt F.soyler F.sektor F.graf F.tabell F.steg F.mangekant F.sirkel F.rom F.enhetssirkel F.valgtre F.venn`,
`F.kode F.regneark F.chat F.ark` (HTML: programkode, regneark, samtale og tekstark),
eller egne med `F.svg(bredde, høyde, innhold)` og `F.tx F.linje F.bue F.smil`. `F.steg(["2x+3=11", ["2x=8", "trekk fra 3"], "x=4"])` viser en
utregning linje for linje. Linjene i `F.steg` er formler: vanlig tekst må stå i `\\text{…}`, eller som den lille forklaringen ved siden av. Animasjon: `A.inn A.ut A.vis A.flytt A.puls A.rist A.voks A.snu A.tegn A.rekke` (sekunder: d = når, v = hvor lenge).
Farger: `rod bla gronn oransje lilla rosa gul turkis graa brun ink`. Bruk bare disse navnene: et ukjent navn blir svart, og testen sier fra. I en forklaring står figuren over teksten, men under når teksten slutter med kolon. En figur i spørsmålet må aldri røpe svaret (husk alt-teksten og `navn`).

## Samfunnsfag: kart, flagg, tidslinjer og kilder (`js/kart.js`)
Kartdataene ligger i `fag/kart.js` (laget av `lag-kart.js`, ikke rør den) og lastes av seg selv.
- `LAND.FR` = { k, navn, hovedstad, del (verdensdel), naboer: ["BE", …], tvil, delikat }, `LANDLISTE` = alle selvstendige land (`tvil`: verdensdelen er delt, ikke
  spør om den. `delikat`: ikke spør om hovedstaden). `FYLKER["46"]` = { k, navn, senter }. `flaggland()` = kodene som har flagg. Kodene er ISO (NO, SE, GB, US, DE …).
- `F.kart(navn, {farg, navn, merk, punkt, linje, utsnitt, rundt, elver, fjell, plater, tekst, alt})`. Kartene: `verden europa norden afrika asia midtosten
  nordamerika mellomamerika soramerika oseania norge` (fylkene). `farg: { FR: "bla" }` eller `["FR", "DE"]`, `navn: ["FR"]` eller `true`, `merk: "FR"` (blinker), `punkt: [STED("Bergen")]`
  eller `[[tekst, bredde, lengde, farge, "v"/"h"]]`, `linje: [{ p: [[bredde, lengde], …], farge, stiplet, pil: false, navn }]`, `tekst: [["Nordsjøen", 56.5, 3]]`, `utsnitt: [sør, vest, nord, øst]` eller `rundt: "BE"`,
  `elver: ["Donau"]` (se `KARTET.elver`), `fjell: ["Alpene"]` (se `FJELLKJEDER`), `plater: true`. `kartLand("europa")` = kodene som kan spørres om på kartet. `STEDENE` har plassen til ca. 90 byer og steder.
- `F.flagg("NO", {b: 120})`, også `"SAPMI"`, `"EU"`. Som svar: `valg: [{ f: F.flagg("SE") }, …]`. Bruk aldri flagg-emojier: de vises som bokstaver på Windows.
- `F.tidslinje([[1814, "Grunnloven"], …], { perioder: [[793, 1066, "Vikingtiden"]], skjul: [1814] })` (år før Kristus er negative, høyst fem korte hendelser), `F.flyt(["Tørke", "Sult"], { ring })` for årsak
  og virkning, `F.kilde("teksten", { slag: "dagbok" | "brev" | "avis" | "nett" | "plakat" | "lov" | "intervju" | "reklame" | "post", tittel, hvem, naar, adresse, tenkt: true })` (`tenkt` når kilden er laget for øving og ikke er ekte), `F.pyramide([["0–14", 5, 5], …])` og
  `F.utvikling([[1900, 2.2], [1950, 3.3]], { enhet })`. `aar(-500)` gir «500 f.Kr.». Årstall settes rett inn i teksten, aldri med `tall()` (den gir 1 814).

## Illustrasjoner og modeller: naturfag, KRLE, fysikk, kjemi, biologi og mat og helse (`js/bilde.js`, `js/sim.js`, `tegn/`)
Tegningene ligger i `tegn/*.js`, og alle står i `tegn/OVERSIKT.md` med deler, valg og tall (lages av `node skolen/tegn-test.js --oversikt`). Planen sier hvilke filer trinnet bruker: `tegn: ["kropp", "celle"]`
på planen, eller helst på hvert kapittel, for bare de lastes ned til telefonen. Trengs kartene, skrives også `"kart"`. `node skolen/plan-test.js <fag>-<trinn>` sier hvilke filer hvert kapittel mangler eller
laster uten å bruke (dyrene i `F.naeringsnett`, `F.naeringskjede` og `F.energipyramide` kommer fra `dyr`, så da trengs både `"natur"` og `"dyr"`, eller `lett: true`).
- `F.bilde("oye")` er tegningen uten navn. Valg: `navn: true` (alle navnene) eller `navn: ["linse", "iris"]`, `tall: ["linse", "iris"]` (1, 2 … i den rekkefølgen), `spor: "linse"` (delen får et spørsmålstegn), `lys: "linse"` eller en liste
  (delen lyser), `demp: true` (resten blir svakt), `utforsk: true` (trykk på delene og les om dem), `utforsk: { lar: "Den lengste knokkelen du har.", hjerne: ["hjernen", "Her tenker du."] }` (bare disse delene kan trykkes på, med egne korte tekster; bruk det til og med 4. trinn når de vanlige tekstene er for vanskelige), `utsnitt: [x, y, bredde, høyde]`, `maks: 260` (største bredde i piksler), `anim: false` og `alt`.
  `BILDER.oye.deler.linse` = [navnet, punktet, plassen til navnet, forklaringen]: bruk navnene derfra, så stemmer oppgaven med tegningen.
- `F.sim("kast", { v: 20 }, { vis: ["v"], avlesning: false })` er en modell eleven kan stille på. `SIM.kast.verdi({ v: 20, a: 45 })` gir tallene, så fasiten kan regnes ut med den samme modellen.
- I `forklar` virker `utforsk: true` og `F.sim` som vanlige figurer (`f`). Bruk høyst én av dem i hvert steg, og si hva eleven skal gjøre: «Dra i glideren til kula lander på 40 m. Hva skjer når vinkelen blir større?»
- I en oppgave skal figuren aldri røpe svaret: ikke `navn: true` når det spørres om en del, og `alt` skal ikke si navnet. Med `spor` og fire navn blir det en `valg`-oppgave, med `trykk` finner eleven delen selv, og med `tall` kan en `rekke`
  eller `par` bruke numrene.
- `F.soyler([["Navn", 4], …], { over: true })` skriver tallet over hver søyle. Lange navn deles på mellomrommet, så skriften ikke blir for liten.
- Kjemiske formler skrives med `kjem("2 H2 + O2 -> 2 H2O")`, som gir 2 H₂ + O₂ → 2 H₂O. Ladning: `kjem("SO4^2-")`. Likevekt: `<=>`. `atomer("Ca(OH)2")` teller atomene.
- Ny tegning: les toppen av `js/bilde.js`, se på `oye` i `tegn/kropp.js`, og kjør `node skolen/tegn-test.js <fil>`. Se alltid på den i nettleseren etterpå.
- Nytt fag legges sist i `FAG` og `FAGLISTE`. `fagNavn(fag, trinn)` gir navnet (KRLE heter Religion og etikk på VG3, samfunnsfag heter Historie på VG2 og VG3), og `fagHer()` i `js/app.js` sier hvilke fag eleven ser på forsiden.

## Musikk (`tegn/musikk.js`, lydene i `/musikk/klang.js`)
Toppen av `tegn/musikk.js` sier hvordan toner («C4», «F#4», «H4»), notetekst («G4 G4 A4:2 | r:1 C5:.5») og et stykke (`{ n, i, bpm, spor, tr, gj }`) skrives. Planen må ha `tegn: ["musikk"]`.
- Figurer: `F.noter`, `F.rytme`, `F.klaver`, `F.grep`, `F.flotegrep`, `F.trommer`. Med lyd: `F.hor` (noter som lyser når de spilles), `F.lyd`, `F.lyder`, `F.lydbord`. Til å lage musikk: `F.trommemaskin`, `F.melodibrett`, `F.mikser`, `F.tonelab`, `F.notekode`, `F.tonehoyde`.
- Lytteoppgaver: feltet `hor` på en vanlig oppgave er et stykke, eller 2–4 stykker (knappene A, B, C …, eller egne navn i `hornavn`). `hortekst` må være med: det eleven får lese i stedet, slik at oppgaven kan løses uten å høre («Først kommer C, så den høye C-en to oktaver over», med tonenavn eleven kjenner, aldri «C4»). `sakte: true` gir en knapp som spiller saktere. Musikk i `fig` røper ofte svaret (notene står der), så bruk `hor`.
- Egne oppgavetyper: `klaviatur` (`svar: ["C4", "E4"]`, `fra`, `til`, `navn: false`, `oktav: false`, `start`, `i`), `notelinje` (`svar: ["E4", "G4"]`, `nokkel: "g"/"f"`, `start`), `taktslag` (slå rytmen: `svar: "x x:.5 x:.5 x:2"`, `takt`, `bpm`, `skjul`) og `trommebrett` (`svar: { hihat: "x.x.x.x.", basstromme: "x...x..." }`, `start`, `puls`, `bpm`).
- `start` betyr to ulike ting: i `klaviatur` er det toner som er spilt FØR svaret (de står ikke i `svar`), i `notelinje` er det de første tonene AV svaret (de står også i `svar`).
- Trommeruter (`tr`) spilles alltid med fire ruter per slag, og gjentas til stykket er slutt. `puls` styrer bare tallene over rutene. Har mønsteret to ruter per slag, sendes dobbelt `bpm`. Unntaket er `F.trommemaskin`, der `puls: 2` også gir to ruter per slag i lyden. Skal noe bare spilles én gang, fylles raden ut med tomme ruter.
- For de yngste: `baller: true` på `taktslag` viser baller i stedet for noter (`F.baller(svar)` er tegningen), og `navn: { basstromme: "stor tromme" }` gir egne navn på radene i `trommebrett` og `F.trommer`.
- Knappene i `F.lyder` heter A, B, C. Bruk `navn: ["Lyd 1", "Lyd 2"]` når eleven kan forveksle dem med toner.
- `F.mus` har hjelpere: `norsk("Bb4")` = B, `midi`, `tone`, `akkordToner("gitar", "Am")`, `INSTRUMENT` (navn og familie) og `TROMME`. Tonen B i koden heter H på norsk, og Bb heter B: skriv alltid norske navn i tekstene.

## Prøving
`node skolen/test.js matte-5` lager 200 oppgaver av hver ferdighet og sjekker dem. `--vis <id>` skriver ut eksempler. Testen finner
ikke faglige feil: regn og les gjennom selv. I matte til og med 2. trinn leses også svarene høyt når de er ord.

Testen kan heller ikke se at brikkene i en `bygg`-oppgave gir mer enn én riktig setning: før opp alle i `ogsaa`, særlig når «ikke», «endelig» eller
«egentlig» er en egen brikke. I `rekke` med setninger trengs bindeord («derfor», «den krangelen»), ellers finnes det fort flere gode rekkefølger.

`node skolen/lengde-test.js lesing-9` viser hvor ofte det riktige svaret er klart lengst. Da kan det gjettes uten å lese. Rundt 20–35 % er
som det skal være: gjør gale svar lengre og mer fristende (typiske misforståelser), eller kort ned det riktige.

Skal noe tegnes oppå `F.graf(o)`: `const { X, Y } = F.grafmaal(o)` gjør om fra koordinater til plass i figuren (margen til venstre varierer).

## Engelsk
Alt som er engelsk i `sp`, `hint`, `losning`, `lyd` og forklaringene, står i `{en:…}`: «Hva betyr `{en:cat}`?». Da blir det lest med engelsk
stemme, og eleven kan trykke på det for å høre det. Merket kan ikke inneholde krøllparenteser eller andre merker. Er svarene, valgene, brikkene
eller teksten som skal fylles ut engelske, settes `sprak: "en"` på oppgaven (og i `passasje`), så siden vet det. `lyd: "{en:The dog is big.}"`
gir en «Hør»-knapp. Engelske ord inne i en norsk forklaring blir kursive fra 5. trinn når de ikke står i «» eller fet skrift. Noen enheter har ingen stemme: oppgaver med `lyd` må ha `lydtekst` når de ikke kan løses uten å høre, og da vises den.

## Spansk (`tegn/spansk.js`)
Som engelsk, men med `{es:…}` og `sprak: "es"`. Alt spansk i `sp`, `hint`, `losning`, `lyd`, `hvis` og forklaringene står i `{es:…}`, ellers leses det med norsk stemme. Er svarene, valgene, brikkene eller
hullteksten spanske, settes `sprak: "es"` på oppgaven, også i `passasje`. Planen må ha `tegn: ["spansk"]`. Øverst i `tegn/spansk.js` står alt som finnes:
- `F.es.gloser(G, n, r)` og `F.es.raskGlose(G, r, n)` lager glosetrening på alle fem gradene av en liste med minst 20 ord: `[spansk med artikkel, norsk i ubestemt form uten «en/ei/et», "Setning med [ordet].", "Setningen på norsk."]`.
  Ordet i klammer er formen som passer i setningen, og den norske setningen må bare passe med det ene ordet. Verb står i infinitiv, på norsk med «å». Ord som bommes på, kommer oftere igjen.
- `F.es.verb(verb, person, tid)`, `F.es.boying(verb, tid, n, r)`, `F.es.skjema(verb, tid)`: skriv aldri bøyningsformer for hånd der de kan regnes ut. `F.es.tall`, `F.es.klokka`, `F.es.flertall`, `F.es.glosebord`.
- Oppgavetypen `snakk` (`svar` = det som skal sies, `betyr`, `sjekk: [1–4 ting å høre etter]`, `skjul: true` når eleven skal si noe eget først): hør, si det høyt, ta opp og sammenlikn. Ferdigheter med bare `snakk` eller `fri` har `uprovd: true`.
- Når eleven skriver spansk, kommer tastene á é í ó ú ü ñ (og ¿ ¡) av seg selv. Manglende ¿ og ¡ er aldri feil uten `noye: true`. Mangler bare aksenten, får eleven prøve igjen uten at det teller. Sett `aksent: true` når oppgaven handler om aksentene.
- `tegn/esbilder.js` har bildene til spansk (huset, byen, familien, kroppen, klærne, land og fester) med deler til `trykk`.

Andre fremmedspråk kan bygges på samme måte: `SPRAAKFAG` og `VALGFAG` i `js/kjerne.js`, `SPRAK` i `/stemme.js`, og en egen fil i `tegn/` med samme funksjoner. `node skolen/spansk-test.js` prøver bøyningen og verktøyene.

## Planen for et trinn
Se `js/plan.js` (formatet) og `plan/maal.js` (kompetansemålene fra Udir). `node skolen/plan-test.js matte-5 --mal` sjekker at hvert mål
øves i minst to ferdigheter, at det er nok ulike oppgaver på hver grad, og at ferdigheten spør på flere måter.

## Kunst og håndverk (`tegn/kunst.js`, `handverk.js`, `design.js`, `kunstverk.js`)
Bruken står øverst i hver fil. Ta bare med de filene kapitlet bruker i `tegn: [...]`.
- `kunst`: farger og blanding, streker (`F.strekslag`), lys og skygge, perspektiv, ansikter og kropp, tegn steg for steg (`F.tegnesteg`), mønstre, skrift, plakater, foto og koding. Oppgavetypene `fargebland`, `monsterrute`, `tegnfelt` (eleven tegner og krysser av selv, må ha `losning`) og `kodebilde`.
- `handverk`: `F.VERKTOY`, `F.STOFF`, `F.teknikk(id, steg)`, `F.trygg(id, true/false)`, treskjøter, og oppgavetypen `mask` (neste sting).
- `design`: bygninger, plantegning og arbeidstegning, `F.projeksjon`, drakter, gjenstander, ornamenter, møbler, reparasjon og modeller av bruer og tårn. `alt` nevner navnet på tingen: skriv egen når navnet er svaret.
- `kunstverk`: ekte verk i `skolen/kunst/` (`F.kunstverk(id)`, `F.KUNST`, `bilde`-ene `verk_*` med deler). Bare verk som er falt i det fri i Norge og USA, med fritt foto. Nytt verk: legg det i `F.KUNST` og `kunst/KILDER.md`, og kjør `node skolen/kunst/lag-kilder.js`, som lager siden med kreditering. Med `liten: true` vises ikke krediteringen under bildet.
- Vernede verk (Picasso, Kahlo, nålevende kunstnere …) nevnes med ord, men vises og etterlignes ikke. Ingen nakenhet. Samisk duodji omtales i nåtid, og elevene kopierer ikke gákti eller hellige tegn.
