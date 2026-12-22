# Slik lages innholdet i Stjernereisen

Innholdet ligger i `fag/*.js`, én fil per fag og trinngruppe. En fil er bare en rekke kall på `ferdighet({...})`, inni `{ … }`
så hjelpefunksjonene i filen ikke kolliderer med andre filer. Alt må virke uten nettleser (ingen `document`/`window`).

```js
{
const ferdig = 1;           // egne hjelpere og ordlister er greit her inne
ferdighet({
  id: "m2-ganging-5",       // unik og FAST: endres den, mister barnet stjernene. m/l/s + trinn + navn, små bokstaver
  fag: "matte",             // "matte" | "lesing" | "skriving"
  trinn: 3,                 // 0 førskole, 1–10, 11 = VG1, 12 = VG2, 13 = VG3
  kap: "Gangetabellen",     // kapittel. Ferdigheter med samme kapittel samles
  navn: "Femgangen", ikon: "5·", om: "Tell med fem og finn svaret.",   // ikon: emoji eller høyst 4 tegn
  forklar: () => [ {t, f, les}, … ],       // 3–6 steg, med animert figur på de fleste
  oppgave(n, r) { … return {type, sp, …}; },   // n = nivå 1–5, r = tilfeldighet
  rask: (r, n) => ({ q: "5 · 7", svar: "35", feil: ["30", "40", "36"] })   // bare der fart er bra å øve på (Meteorregn)
});
}
```

Valgfrie felt på ferdigheten: `antall` (oppgaver i en økt, standard 8), `lang: true` (lange tekster eller fri skriving: holdes utenfor
«Dagens reise»), `uprovd: true` (ikke med i Planetmester og plassering; bruk for `fri` og `haand`), `faa: 6` (hvis færre ulike oppgaver
enn testen krever, er riktig), `sekunder` (tid per meteor, standard 11).

## Nivåene
Nivå 1 skal nesten alle klare rett etter forklaringen. Nivå 3 er det man skal kunne på trinnet. Nivå 5 er en skikkelig utfordring på samme
trinn. La nivået styre tall, lengde, oppgavetype og om figuren er med. En ferdighet bør bruke 2–4 oppgavetyper, ikke bare `valg`.

## Teksten
`T()` tolker: `**fet**`, `*kursiv*`, `{rod:farget}` (rod bla gronn oransje lilla rosa graa), linjeskift og formler `$\frac{1}{2}$`.
I JavaScript-strenger må `\` dobles: `"$\\frac{1}{2}$"`, eller bruk String.raw. Formlene kan: `\frac \sqrt[n]{} ^ _ \cdot \leq \geq \neq
\approx \pm \infty \pi` (greske bokstaver) `\int_{a}^{b} \sum \lim_{x \to 2} \vec{a} \overline{} \binom{n}{k} \text{…} \farge{rod}{…} \vek{1 \\ 2}
\cases{a & b \\ c & d} \Rightarrow \Leftrightarrow \lor \in \cup \cap \mathbb{R} \sin \cos \tan \ln \lg \quad`. Desimaltegn er komma, gangetegn `·`.
Bruk `tall(x)` når et tall settes inn i vanlig tekst (12345.5 → «12 345,5», minus blir «−»), og `tallord(n)` for ord.
I formler skrives desimaltall med `tall(x)` også. Tallene i `{…}`-merker kan ikke inneholde krøllparenteser.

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
| `tall` | `svar`: tall, `[teller, nevner]` eller `[hel, teller, nevner]`. `enhet`, `foran`, `tol` (tillatt avvik, bruk ved avrunding), `forkortet: true` |
| `tekst` | `svar`: ord/setning eller liste med godtatte. `noye: true` når store bokstaver og tegn teller. `start`: feil tekst som skal rettes. `tegn: ["é"]` ekstra taster |
| `haand` | `ord` (1–9 bokstaver/sifre, skrives med finger eller Apple Pencil). `spor: true` følger strekene |
| `bygg` | `svar: [biter i rekkefølge]`, `ekstra: []`, `skille: " "` for ord til setning (standard ""), `ogsaa: ["annen riktig rekkefølge"]` |
| `rekke` | `svar: [3–8 i riktig rekkefølge]`, `liggende: true` |
| `par` | `par: [[venstre, høyre], …]` 2–6 par |
| `sorter` | `kurver: [2–4 navn]`, `ting: [[tekst, kurvnummer], …]` 3–10 |
| `fyll` | `tekst: "Jeg [har|hadde|ha] en [hund]."` Første er riktig, resten er feil. Bare ett alternativ: eleven skriver selv |
| `merk` | `tekst: "Den [store] hunden løp [fort]."` (trykk på ordene i klammer), eller `biter: [setninger]` + `svar: [nummer fra 0]` |
| `tallinje` | `fra`, `til`, `steg` (streker), `vis` (hvilke som får tall), `snapp` (hvor nøyaktig), `svar`, `tol` |
| `plott` | `x: [fra, til]`, `y: [fra, til]`, `svar: [[x, y], …]` eller `paa: x => 2 * x + 1` med `antall`. `linje: true`, `graf: {f: […]}` |
| `uttrykk` | `svar: "2x+3"` (alt som er matematisk likt, godtas), `vars: "x"`, `form: "faktorisert"/"utvidet"/"enkel"`, `foran: "$f'(x)=$"`, `konstant: true` (+ C) |
| `losninger` | `svar: ["2", "-3"]` (uttrykk; tom liste = ingen løsning), `navn: "x"`, `tol` |
| `klokke` | `svar: [time, minutt]`, `steg: 5` |
| `brokfarg` | `svar: [teller, nevner]`, `deler` (antall ruter i figuren), `form: "sirkel"/"rekt"` |
| `penger` | `svar: kroner`, `mynter: [1, 5, 10, 20, 50, 100, 200, 500]` |
| `fri` | `sjekk: [2–5 ting å se etter]`, `eksempel`: et godt svar, `min`: antall ord (eksempelet må ha minst like mange), `start` |

Lesetekster: `return { passasje: { tittel, tekst, fig }, deler: [oppgave, oppgave, …] }`. Avsnitt skilles med tom linje. 3–5 spørsmål per tekst.

I uttrykk som eleven skriver (`uttrykk`, `losninger`) brukes `*` eller ingenting for gange, `/`, `^`, `sqrt(…)`, `ln(…)`, `sin(…)`, `e`, `pi`.

## Figurene
Se `js/figurer.js` (hver figur har en kommentar med feltene): `F.ord F.brikker F.emoji F.tallinje F.tiramme F.tierstaver F.rutenett F.areal
F.oppstilling F.brok F.klokke F.penger F.vekt F.soyler F.sektor F.graf F.tabell F.steg F.mangekant F.sirkel F.rom F.enhetssirkel F.valgtre F.venn`,
eller egne med `F.svg(bredde, høyde, innhold)` og `F.tx F.linje F.bue F.smil`. `F.steg(["2x+3=11", ["2x=8", "trekk fra 3"], "x=4"])` viser en
utregning linje for linje. Animasjon: `A.inn A.ut A.vis A.flytt A.puls A.rist A.voks A.snu A.tegn A.rekke` (sekunder: d = når, v = hvor lenge).
Farger: `rod bla gronn oransje lilla rosa gul turkis graa brun ink`. En figur i spørsmålet må aldri røpe svaret (husk alt-teksten og `navn`).

## Prøving
`node stjernereisen/test.js matte-0-4` lager 200 oppgaver av hver ferdighet og sjekker dem. `--vis <id>` skriver ut eksempler. Testen finner
ikke faglige feil: regn og les gjennom selv.

Skal noe tegnes oppå `F.graf(o)`: `const { X, Y } = F.grafmaal(o)` gjør om fra koordinater til plass i figuren (margen til venstre varierer).
