/* Norsk 6, kapittel 7: Brev fra tre kanter. Tegnesakene og rammen er forklart øverst i norsk-6.js.
   Nynorskformene er slått opp i Nynorskordboka (ordbokene.no). Brevene er skrevet til boka. */
{
const { TEPPE, GULL, NATT, PAPIR, SOT, VANN, TRE, SERIF, SKRIV, p6, c6, e6, r6, g6, t6, ark6, ton6, glod6, klipp6, vegg6, O } = BOKER["norsk-6"].v;
const konvolutter = () => { const b = 680, h = 330, [d, f] = ton6(["#8f6240", "#6d4629"]); const K = (x, y, v, land, by, farge, motiv) => g6(x, y, 1, r6(-128, -80, 262, 172, "#2a1a10", 6, `opacity=".25"`) + r6(-131, -86, 262, 172, "#fbf4e2", 5, `stroke="#d9c7a0" stroke-width="2"`) + r6(62, -74, 58, 68, "#fff", 0, `stroke="${farge}" stroke-width="3" stroke-dasharray="3 3"`) + r6(68, -68, 46, 56, farge) + motiv + t6(91, -16, land, { s: 9.500, f: "#fff" }) + c6(44, -38, 27, "none", `stroke="${SOT}" stroke-width="2" opacity=".55"`) + t6(44, -42, by, { s: 9.500, v: 600 }) + t6(44, -28, "2.11.27", { s: 10, v: 600 }) + ["Teatergruppen", "Folkets Hus", "Dunfoss"].map((l, i) => t6(-108, 6 + i * 26, l, { s: 17, a: "start", v: 600, font: SKRIV })).join(""), ` rotate(${v})`); return ark6(b, h, d + klipp6(r6(0, 0, b, h, "#000", 10), r6(0, 0, b, h, f) + [58, 132, 210, 280].map(y => p6(`M0 ${y}q170 ${y % 3 ? 7 : -7} 340 0t340 0`, "none", "#5b3a22", 2, `opacity=".5"`)).join("")
  + K(156, 118, -8, "DANMARK", "AARHUS", "#a8323a", p6("M76 -34q15 -26 30 0", "none", "#fff", 4) + p6("M91 -58v24", "none", "#fff", 3)) + K(500, 122, 6, "SVERIGE", "ÖSTERSUND", "#2b5f8f", p6("M74 -28l10 -18 8 10 8 -20 10 28Z", "#fff")) + K(330, 226, -2, "NOREG", "VOLDA", "#2f7053", p6("M91 -60c-12 12 -14 20 0 30c14 -10 12 -18 0 -30Z", "#fff")) + p6("M596 300l54 -70l9 7l-54 70l-13 6Z", "#e2ab3f", SOT, 1.500)), 680, "Tre brev på et bord. Frimerkene er fra Danmark, Sverige og Norge. Alle er adressert til teatergruppen, Folkets Hus, Dunfoss."); };
// Bru av planker mellom målformene
const bru = (par, a, c, alt) => { const b = 460, n = par.length, h = n * 40 + 62; return ark6(b, h, klipp6(r6(0, 0, b, h, "#000", 8), r6(0, 0, b, h, "#a9d3e6") + Array.from({ length: Math.ceil(h / 26) }, (_, i) => p6(`M60 ${14 + i * 26}q42 -9 85 0t85 0t85 0t85 0`, "none", "#fff", 2.500, `opacity=".7"`)).join("") + p6(`M0 0H92Q74 ${h * .3} 90 ${h * .6}T84 ${h}H0Z`, "#7fb069") + p6(`M${b} 0H368Q386 ${h * .3} 370 ${h * .6}T376 ${h}H${b}Z`, "#d9a35a")) + t6(116, 32, a, { s: 20, halo: "#dcecc9" }) + t6(b - 116, 32, c, { s: 20, halo: "#f6e2c4" }) + par.map(([x, y], i) => { const yy = 46 + i * 40; return r6(40, yy, 380, 33, "#b98650", 4, `stroke="#7d5233" stroke-width="1.500"`) + c6(50, yy + 16, 2.500, "#5c3a22") + c6(410, yy + 16, 2.500, "#5c3a22") + t6(214, yy + 23, x, { s: 20, a: "end", f: "#2b1a0e" }) + p6(`M224 ${yy + 16}h16m-6 -5l6 5l-6 5`, "none", "#5c3a22", 2.500) + t6(254, yy + 23, y, { s: 20, a: "start", f: "#7a1526", v: 800 }); }).join(""), 460, alt); };
const slekt = () => { const b = 640, h = 292, B = (x, y, w, t, u, f) => r6(x - w / 2, y, w, 48, f, 8) + t6(x, y + (u ? 21 : 30), t, { s: 19, f: "#fff" }) + (u ? t6(x, y + 40, u, { s: 15, f: "#fff", v: 500 }) : ""); const L = d => p6(d, "none", "#6b5a4a", 3); return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + L("M250 62V96M66 96H434M66 96V116M158 96V116M250 96V116M342 96V116M434 96V116M250 164V196M184 196H250M184 196V216M250 196H316V216") + p6("M342 164C342 190 330 196 322 214", "none", "#a8323a", 3, `stroke-dasharray="6 5"`) + B(250, 14, 230, "Nordisk", "språket i vikingtida", "#6b5a4a") + B(66, 116, 88, "Islandsk", "", "#7a7f8c") + B(158, 116, 88, "Færøysk", "", "#7a7f8c") + B(250, 116, 88, "Norsk", "dialektene", "#8c1c2b") + B(342, 116, 88, "Dansk", "", "#a8323a") + B(434, 116, 88, "Svensk", "", "#2b5f8f") + B(184, 222, 118, "Nynorsk", "fra dialektene", "#8c1c2b") + B(322, 222, 132, "Bokmål", "fra dansk skrift", "#8c1c2b") + r6(508, 100, 122, 170, "none", 10, `stroke="#1f7a5c" stroke-width="2" stroke-dasharray="5 5"`) + t6(569, 124, "En annen", { s: 17, v: 600 }) + t6(569, 143, "språkfamilie", { s: 17, v: 600 }) + B(569, 152, 104, "Samisk", "", "#1f7a5c") + B(569, 208, 104, "Finsk", "", "#1f7a5c"), 640, "Slektstre: Fra språket i vikingtida kommer islandsk, færøysk, norsk, dansk og svensk. Nynorsk bygger på dialektene, bokmål på dansk skrift. Samisk og finsk er i en annen språkfamilie."); };

BOKER["norsk-6"].mer = [...(BOKER["norsk-6"].mer || []), () => [
  {
    navn: "Brev fra tre kanter", f: konvolutter(),
    laer: ["å lese og forstå nynorsk", "de vanligste småordene på nynorsk, og å bruke dem selv", "mønstrene som skiller bokmål og nynorsk", "å lese svensk og dansk, og passe seg for falske venner", "å sammenligne måter å snakke på, og hva språket betyr for oss"],
    inn: [
      { les: "Dagboka mi, mandag 8. november", av: "Nayla", tekst: `Kjære dagbok (jeg vet at du er et regneark, men du får prøve å late som),

I dag kom det tre brev på én gang. Oddvar bar dem inn på et serveringsbrett.

Wiktoria hadde skrevet til alle vi kunne finne. Ett svar kom fra Aarhus: Et barnebarn av ingeniør Henning Krogh hadde lett i en skuff og funnet et brev bestefaren skrev hjem til søsteren sin i 1952. Ett kom fra Östersund i Sverige. Og ett kom fra Volda, med bokstaver så store at det bare var plass til fem ord på linja.

Vi leste dem oppå scenen med beina dinglende ut i salen. Teodor tok det danske, for han påstår at han kan dansk etter en uke i Legoland. Han leste: «*Fru* Lund, som har skrevet stykket …»

Så sluttet han å lese.

«Fru?» sa han.

Oline holdt opp det svenske. Der sto det i første avsnitt. Wiktoria sa ingenting. Hun så bare på Teodor med det ansiktet hun har når hun har visst noe i tre uker.

E. Lund het **Elna**. Hun sto ved maskinene på bruket om dagen og skrev om natta. Teodor gikk bort til veggen, tok ned lappen der det sto «sagmester Einar Lund, kilde: nettet», og spiste den. (Nesten.)

Det rareste sto i brevet fra Volda. Jeg skriver det av her så jeg ikke glemmer det: *Spør heller kva døra bak scena er til.*

Men det finnes ingen dør bak scenen. Vi har sett. Der henger det bare et bakteppe med fjell på.` },
      `Et ekte dagboknotat er skrevet for den som skriver. Derfor kan Nayla spøke med seg selv, hoppe over ting og si hva hun føler. Legg merke til det neste gang du leser en dagbok: Det *utelatte* forteller også noe.

Tre brev, tre språk, og ingen av dem er skrevet på bokmål. Du kommer til å forstå nesten alt.`
    ],
    del: [
      {
        navn: "Brevet frå Åsta", ferd: ["l6-nynorsk"], antall: [1, 0, 1, 0, 1],
        inn: [
          `Åsta Bakken spilte Jenta i 1952. Hun er den eneste av de fem som lever. Brevet hennes er på **nynorsk**. Les hele én gang uten å stoppe, også når det kommer et ord du ikke kjenner.`,
          { les: "Kjære teatergruppe!", av: "Brev frå Åsta Bakken (87)", tekst: `Takk for brevet. Eg heiter Åsta, og eg var tolv år då eg spelte Jenta. No er eg åttisju, og eg hugsar kvar einaste replikk.

De spør om eg mista stemma. Nei, eg mista ikkje stemma! Den laurdagen song eg så høgt for veslebror min at han byrja å gråte.

De spør òg kva eg skulle seie i fjerde akt. Det kan eg ikkje svare på. Eg lova Elna at eg aldri skulle røpe det, og eg har halde det i syttifem år. Det er den einaste løyndommen min som er verd noko.

Men eg lova aldri å teie om *alt*. Så her er eit råd frå ei gammal dame: De har leita under golvet og på biblioteket. Spør heller kva døra bak scena er til.

Og ein ting til. Når de spelar, må Jenta halde handa bak øyret heilt til det gjer vondt. Det var det vanskelegaste eg gjorde.

Beste helsing

Åsta

P.S. Eg ser ikkje så godt lenger, så bokstavane er store. Høyrselen er det ingenting i vegen med.` },
          { tenk: "Kan Åsta strykes på tavla? Skriv setningen som beviser det, på nynorsk.", svar: "Ja. «Nei, eg mista ikkje stemma! Den laurdagen song eg så høgt for veslebror min at han byrja å gråte.»" },
          `### Slik leser du nynorsk uten ordbok
Du forsto nesten alt, gjorde du ikke? Nynorsk og bokmål er to måter å skrive samme språk på. Når du møter et ord du ikke kjenner, har du tre redskaper:

1. **Si det høyt.** *Høyrselen, åttisju, øyret* ligner på ord du har hørt noen si.
2. **Les videre.** Resten av setningen forklarer ofte ordet. *Eg lova Elna at eg aldri skulle røpe det … den einaste **løyndommen** min.* Det hun ikke skal røpe, er en hemmelighet.
3. **Se etter mønstre.** *Kva, kvar, kven* begynner på *kv* der bokmål har *hv*.`,
          { tab: [["På nynorsk", "På bokmål"], ["eg hugsar", "jeg husker"], ["mista, lova, byrja, leita", "mistet, lovet, begynte, lette"], ["laurdag", "lørdag"], ["løyndom", "hemmelighet"], ["teie", "tie"], ["høgt", "høyt"], ["einaste, vanskelegaste", "eneste, vanskeligste"], ["bokstavane", "bokstavene"]], t: "Ord fra brevet" },
          `Se på to av endingene. Mange verb slutter på **-a** i fortid: *mista, lova, byrja, leita*. Og når mange av hankjønn blir bestemt, slutter de på **-ane**: *bokstavane, gutane, dagane*. Kjenner du igjen de to, går lesingen dobbelt så fort.

### Hvor kommer nynorsk fra?
I flere hundre år var Norge styrt fra Danmark, og da skrev nordmenn dansk. På 1840-tallet gikk **Ivar Aasen**, en bondesønn fra Sunnmøre, fra bygd til bygd og skrev ned hvordan folk faktisk snakket. Av dialektene bygde han et eget norsk skriftspråk. Andre gikk en annen vei. De gjorde det danske skriftspråket mer og mer norsk, og det ble bokmål.

Siden 1885 har de to vært likestilte. I 2025 hadde omtrent 11 av 100 grunnskoleelever nynorsk som hovedmål, de fleste på Vestlandet. Den norske dramatikeren **Jon Fosse**, som fikk Nobelprisen i litteratur i 2023, skriver på nynorsk. I stykkene hans er det ofte pausene som sier mest.`,
          { eks: "Hva betyr *«Høyrselen er det ingenting i vegen med»*?", los: ["Si det høyt: *høyrselen* ligner *hørselen*. *Vegen* ligner *veien*.", "Se på mønsteret: øy på nynorsk er ofte ø på bokmål: *høyre – høre, øyre – øre, drøyme – drømme*.", "Hele setningen: *Hørselen er det ingenting i veien med.* Hun hører godt.", "Hvorfor skriver hun det? Rett før står det at hun ser dårlig. Men kanskje er det også et lite hint fra en som liker hemmeligheter."] },
          { feil: "Mange tror at nynorsk er en dialekt, eller at ingen snakker det.", rett: "Nynorsk er et **skriftspråk**, akkurat som bokmål. Alle snakker sin egen dialekt, og skriver enten bokmål eller nynorsk. Mange dialekter ligger tett på nynorsk, andre tett på bokmål, og de fleste har litt av begge." }
        ],
        oppg: [
          O(1, "Hva heter ordene på bokmål?\n\na) hugsar\n\nb) laurdag\n\nc) kvar\n\nd) noko", "a) husker b) lørdag c) hver (i brevet), kan også bety hvor d) noe"),
          O(2, "Svar på bokmål: Hva lovet Åsta?", "Hun har lovet Elna Lund at hun aldri skal røpe hva som skjer i fjerde akt."),
          O(3, "Finn fire verb i fortid på *-a* i brevet, og skriv hva de heter på bokmål.", "Eksempler: mista – mistet, byrja – begynte, lova – lovet, leita – lette"),
          O(4, "Åsta skriver: «Men eg lova aldri å teie om *alt*.» Hva viser det om henne? Bruk ett sted til i brevet som passer med det du skriver.", "Hun holder det hun har lovet, men hun vil gjerne at de finner det ut selv. Hun er lur og har humor. Det ser vi også av «Det er den einaste løyndommen min som er verd noko» og av P.S.-en.", { linjer: 4 }),
          O(5, "Les brevet høyt med innlevelse, slik du tror Åsta ville sagt det. Hvilke tre ord var vanskeligst å si, og hvilke ord ligner på noe folk sier der du bor?", "Du vurderer selv. Kanskje fant du ut at noen av ordene er vanligere i dialekten din enn bokmålsordene er.", { linjer: 3 })
        ]
      },
      {
        navn: "Småorda som ber alt", ferd: ["s6-nynorsk-1"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Gruppa ville svare Åsta på hennes eget språk. «Vi kan jo ikke nynorsk», sa Teodor. «Du kan to hundre ord allerede», sa Ingvild. «Du mangler bare tjue.»

Hun hadde rett. De lengste ordene i en tekst, *biblioteket, teateret, replikk*, er like på bokmål og nynorsk. Det er **småordene** som skiller, og dem bruker vi hele tiden. Lærer du dem, er du over elva.`,
          { f: bru([["jeg", "eg"], ["hun", "ho"], ["de (flere andre)", "dei"], ["ikke", "ikkje"], ["hva", "kva"], ["hvem", "kven"], ["hvordan", "korleis"], ["noe", "noko"], ["mye", "mykje"], ["fra", "frå"], ["være, er", "vere, er"], ["hjem", "heim"]], "Bokmål", "Nynorsk", "Bru med tolv planker: jeg–eg, hun–ho, de–dei, ikke–ikkje, hva–kva, hvem–kven, hvordan–korleis, noe–noko, mye–mykje, fra–frå, være–vere, hjem–heim"), t: "Tolv planker over elva" },
          { regel: "Mange spørreord følger et mønster: **hv → kv**\n\n*hva – kva, hvem – kven, hvorfor – kvifor, hver – kvar*\n\nMen se opp: *hvordan* heter **korleis**, og *hvor* heter oftest **kvar** eller **kor**." },
          `### Den lille fella: de og dei
På bokmål er **de** flere andre: *De kommer snart.* På nynorsk heter det **dei**: *Dei kjem snart.* Skriver du *de* på nynorsk, betyr det *dere*! Åsta skrev: «*De har leita under golvet.*» Hun snakker *til* gruppa, ikke *om* noen.`,
          { tab: [["Hvem?", "Bokmål", "Nynorsk"], ["den som snakker", "jeg, meg, min", "eg, meg, min"], ["den du snakker til", "du, deg, din", "du, deg, din"], ["en kvinne eller jente", "hun, henne, hennes", "ho, henne *eller* ho, hennar"], ["en mann eller gutt", "han, ham *eller* han, hans", "han, hans"], ["vi", "vi, oss, vår", "vi *eller* me, oss, vår"], ["flere du snakker til", "dere", "de *eller* dokker"], ["flere andre", "de, dem, deres", "dei, deira"]] },
          { eks: "Skriv på nynorsk: *Hva sier hun, og hvor er de andre?*", los: ["Bytt spørreordene: *hva → kva, hvor → kvar*.", "Bytt pronomenet: *hun → ho*.", "*De* er vanskeligere. *De andre* betyr flere andre, altså *dei*: *dei andre*.", "Verbene: *sier → seier*. *Er* er likt.", "Ferdig: *Kva seier ho, og kvar er dei andre?*"] },
          `### Slik ble svaret
Alle seks skrev en setning hver, og Ingvild rettet ikke før de hadde prøvd selv:

> Kjære Åsta! Takk for brevet. Vi las det tre gonger. Vi veit ikkje kvar døra er, men vi skal leite. Kven laga ho? Og kvifor måtte Jenta halde handa bak øyret så lenge? Vil du kome på premieren? Vi hentar deg gjerne! Helsing frå Nayla, Eskil, Wiktoria, Teodor, Oline og Lamin

Se på *Kven laga **ho***? På nynorsk viser *ho* ofte tilbake til et hunkjønnsord, her *døra*. Og *han* kan vise til et hankjønnsord: *Stolen er gammal, men **han** held.* Du trenger ikke skrive slik selv, for *den* er også lov. Men når du leser, må du vite at *ho* ikke alltid er et menneske.`,
          { feil: "Mange blander i samme setning: *Eg vet ikkje hva du mener.*", rett: "Halvparten er nynorsk, halvparten bokmål. Skriver du nynorsk, må *alle* ordene over brua: *Eg veit ikkje kva du meiner.* Les gjennom én gang bare for småordene." },
          { gjor: "Skriv en melding på nynorsk til en i klassen: tre setninger og ett spørsmål. Den andre svarer på nynorsk. Slå opp minst to ord på ordbokene.no og velg «Nynorskordboka».", navn: "Skriv over elva" }
        ],
        oppg: [
          O(1, "Hva heter ordene på nynorsk: *jeg, ikke, hvem, mye*?", "eg, ikkje, kven, mykje"),
          O(2, "Skriv på nynorsk.\n\na) Jeg kommer fra Volda.\n\nb) Hun vet ikke hva det er.", "a) Eg kjem frå Volda. b) Ho veit ikkje kva det er.", { linjer: 2 }),
          O(3, "Hvem er *de* her?\n\na) (nynorsk) De må kome før klokka sju.\n\nb) (bokmål) De må komme før klokka sju.\n\nSkriv setning b på nynorsk.", "a) dere b) flere andre. På nynorsk: *Dei må kome før klokka sju.*", { linjer: 2 }),
          O(4, "Rett teksten så alt blir nynorsk: *Eg heter Lamin. Jeg spelar nattevakta. Hvorfor vet eg ikkje. Hun som skreiv stykket, heter Elna.*", "Eg **heiter** Lamin. **Eg** spelar nattevakta. **Kvifor veit** eg ikkje. **Ho** som skreiv stykket, **heiter** Elna.", { linjer: 4 }),
          O(5, "Skriv et kort brev til Åsta på nynorsk, fem til sju setninger. Fortell hvem du er, still to spørsmål, og si noe om hennes eget brev. Bruk minst åtte av ordene fra brua.", "Du vurderer selv. Les gjennom tre ganger: én gang for småordene, én gang for verbene, og én gang høyt.", { linjer: 9 })
        ]
      },
      {
        navn: "Side om side", ferd: ["s6-nynorsk-side"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Nayla laget to plakater til premieren, én på hver målform. Da hun hengte dem ved siden av hverandre, så hun noe hun ikke hadde lett etter: Forskjellene kom ikke hulter til bulter. De fulgte mønstre.`,
          { rad: [{ f: F.ark("**DA FOSSEN TIDDE**\n\nHva skjer når det blir helt stille?\n\nEn klasse på 6. trinn spiller et stykke som ingen har sett ferdig. Elevene skriver slutten selv.\n\nVi tar imot gjester fra klokka halv seks. Kle deg godt!", { tittel: "Bokmål", farge: "bla" }) }, { f: F.ark("**DÅ FOSSEN TAGDE**\n\nKva skjer når det blir heilt stille?\n\nEin klasse på 6. trinn spelar eit stykke som ingen har sett ferdig. Elevane skriv slutten sjølve.\n\nVi tek imot gjester frå klokka halv seks. Kle deg godt!", { tittel: "Nynorsk", farge: "rod" }) }] },
          { tab: [["Mønster", "Bokmål", "Nynorsk"], ["**1.** hv → kv", "hva, hvem, hvorfor", "kva, kven, kvifor"], ["**2.** en, et → ein, eit", "en klasse, et stykke", "ein klasse, eit stykke"], ["**3.** Mange verb får **-ar**", "spiller, elsker, venter", "spelar, elskar, ventar"], ["**4.** Sterke verb mister endelsen", "skriver, leser, sover", "skriv, les, søv"], ["**5.** e → ei i mange ord", "vet, helt, heter, alene", "veit, heilt, heiter, aleine"], ["**6.** -ene → -ane i hankjønn", "elevene, stolene", "elevane, stolane"]], t: "Seks mønstre som dekker det meste" },
          `Mønster 4 er lett å huske hvis du tenker på kapittelet om verb. De **sterke** verbene får ingen endelse i fortid (*skrev, sang*). På nynorsk har de heller ingen i nåtid: *han skriv, ho syng, dei søv*. Å *lese* er også et sterkt verb på nynorsk: *eg les, eg las*.

Fortiden av *å tie* er kort på bokmål, *tidde*. På nynorsk heter det *å teie*, og da blir det *tagde*. Nayla måtte slå det opp. Det er ikke juks. Det gjør forfattere hver dag.`,
          { eks: "Skriv på nynorsk: *Hun synger en gammel sang og venter på svar.*", los: ["Småordene først: *hun* blir *ho*, og *en* blir *ein*. *Og* og *på* er like.", "*Synger* er et sterkt verb (sang). Mønster 4: *syng*.", "*Venter* er svakt (ventet). Mønster 3: *ventar*.", "*Gammel sang* er du kanskje usikker på. Slå opp: *gammal song*.", "Ferdig: *Ho syng ein gammal song og ventar på svar.* Fire av endringene kunne du. To måtte du slå opp."] },
          `### Hvorfor to?
Noen spør om det ikke hadde vært enklere med ett skriftspråk. Kanskje. Men da måtte vi valgt hvem sitt. Med to skriftspråk kan både den som sier *jeg ikke* og den som sier *eg ikkje*, finne noe som ligner på seg selv i en bok. Du får dessuten noe gratis: Den som leser både bokmål og nynorsk, forstår også mer svensk og dansk, for øyet er vant til at samme ord kan ha flere utseender.`,
          { regel: "Når du skriver sidemål:\n\n1. Skriv ferdig setningen uten å stoppe.\n2. Gå gjennom småordene.\n3. Gå gjennom verbene.\n4. Slå opp de to ordene du er mest usikker på.\n5. Ikke bland. Velg én form av hvert ord, og hold på den." },
          { feil: "Mange tror at man lager nynorsk ved å bytte ut e med a overalt.", rett: "Det blir fort feil: *jentar* og *bøkar* finnes ikke. Mønster 6 gjelder hankjønnsord. Hunkjønn beholder oftest *-ene*: *jentene, dørene*. Er du usikker, viser ordboka alle formene i en tabell." }
        ],
        oppg: [
          O(1, "Bokmål eller nynorsk?\n\na) Kva gjer du?\n\nb) Hun kjenner ham ikke.\n\nc) Vi har eit nytt bakteppe.", "a) nynorsk b) bokmål c) nynorsk"),
          O(2, "Hvilket mønster (1–6) forklarer forskjellen?\n\na) hvem – kven\n\nb) et hus – eit hus\n\nc) hopper – hoppar\n\nd) guttene – gutane", "a) 1 b) 2 c) 3 d) 6"),
          O(3, "Skriv på nynorsk: *Hun leser et brev og venter på en venn.*", "Ho les eit brev og ventar på ein ven. (*Venn* er også lov på nynorsk.)", { linjer: 2 }),
          O(4, "Skriv på bokmål: *Dei syng ikkje så høgt lenger, men eg høyrer kvart ord. Kvifor sluttar du?*", "De synger ikke så høyt lenger, men jeg hører hvert ord. Hvorfor slutter du?", { linjer: 3 }),
          O(5, "Skriv en plakattekst på fire–fem setninger for noe som skjer på din skole. Lag den på begge målformene. Sett strek under alle ordene som er like. Hvor stor del av teksten er det, omtrent?", "Du vurderer selv. De fleste finner at mer enn halvparten av ordene er helt like.", { linjer: 10 })
        ]
      },
      {
        navn: "Naboer med rare ord", ferd: ["l6-nabosprak"], antall: [1, 1, 1, 1, 1],
        inn: [
          `«Fru Lund er meget rar», leste Teodor fra det danske brevet. «Det var ikke pent sagt!»

«Jo», sa Ingvild. «Det var det faktisk.» På dansk betyr *rar* snill og hyggelig.

Norsk, svensk og dansk er **nabospråk**. For tusen år siden snakket nordmenn, svensker, dansker og islendinger så likt at de kunne prate sammen uten problemer. Siden har språkene gått hver sin vei, men norsk, svensk og dansk har ikke gått lenger enn at vi fortsatt kan rope over gjerdet.`,
          { f: slekt(), t: "Språkene i Norden. De som har samme forelder, ligner hverandre. Islandsk og færøysk har forandret seg minst, og derfor er de vanskeligst for oss." },
          `### Tre triks som åpner dansk og svensk
**1. Bytt bokstavene.** Svensk har **ä** og **ö** der vi har *æ* (ofte *e*) og *ø*: *äta – ete, höra – høre*. Dansk har *æ, ø* og *å* som oss.

**2. Bløt opp eller stram inn.** Dansk har ofte **b, d, g** etter vokal der norsk har **p, t, k**. *Skib – skip, mad – mat, bog – bok, tabe – tape, uge – uke.* Bytt bokstaven, og ordet dukker opp.

**3. Si det høyt.** Svensk *kväll* er *kveld*. Dansk *måske* er *kanskje*. Å nei, det hjalp ikke. Da er det trikset over alle triks: Les videre.`,
          { tab: [["Norsk", "Svensk", "Dansk"], ["jeg", "jag", "jeg"], ["ikke", "inte", "ikke"], ["hva", "vad", "hvad"], ["veldig", "mycket, väldigt", "meget"], ["bare", "bara", "kun, bare"], ["kanskje", "kanske", "måske"], ["morsom", "rolig", "sjov, morsom"], ["foss", "fors, vattenfall", "vandfald"]] },
          `### Falske venner
Noen ord ser ut som gamle kjente, men er noen helt andre. De kalles **falske venner**.`,
          { tab: [["Ordet", "Det ser ut som", "Det betyr"], ["*rolig* (svensk)", "rolig", "morsom"], ["*glass* (svensk)", "glass", "is, iskrem"], ["*snål* (svensk)", "snål, altså rar", "gjerrig"], ["*rar* (dansk)", "rar, altså merkelig", "snill, hyggelig"], ["*frokost* (dansk)", "frokost", "lunsj"], ["*grine* (dansk)", "grine, altså gråte", "le"], ["*må* (dansk)", "må", "ofte: får lov til"]], t: "På norsk har også *snål* og *grine* flere betydninger fra dialekt til dialekt." },
          { eks: "Oversett den danske setningen: *Du må gerne tage en bog med hjem.*", los: ["Let etter ordene du kan: *Du … en … med hjem.*", "*Tage*: bytt g med k. Du får *ta(ke)*, altså *ta*. *Bog*: bytt g med k, og du får *bok*.", "*Må* er en falsk venn. *Du må gerne* betyr *du får gjerne*, altså *du har lov til å*.", "Ferdig: *Du kan gjerne ta med ei bok hjem.* Den som oversetter ord for ord, tror det er en ordre."] },
          { visste: "Danskene teller på en måte som gjør nordmenn svimle. *Tres* er 60, for det er kort for «tre ganger tjue». *Halvtreds* er 50: Den tredje tjueren er bare halv, altså to og en halv ganger tjue. *Halvfems* er 90. Regn etter!" },
          { feil: "Mange tror at svensk og dansk bare er norsk med skrivefeil.", rett: "Det er egne språk med egne regler. En svenske ville sagt det samme om norsk. Når du møter en regel som virker rar, kan du spørre: *Hvordan gjør vi det egentlig selv?* Å se på naboen er den beste måten å oppdage sitt eget språk på." }
        ],
        oppg: [
          O(1, "Svensk eller dansk?\n\na) Jag vill inte gå hem.\n\nb) Hvad laver du i aften?\n\nc) Vi läser en bok.", "a) svensk b) dansk c) svensk"),
          O(2, "Bytt bokstaven, og finn det norske ordet: *skib, mad, uge, løbe, gade*.", "skip, mat, uke, løpe, gate"),
          O(3, "Hva er 60, 80 og 90 på dansk? Du får dem i feil rekkefølge: *halvfems, tres, firs*. Forklar hvordan du tenkte.", "60 = tres (tre ganger tjue), 80 = firs (fire ganger tjue), 90 = halvfems (fire og en halv ganger tjue)", { linjer: 3 }),
          O(4, "En svensk gutt skriver til deg: *«Din film var jätterolig! Min bror är så snål att han inte ville köpa glass.»* Hva mener han? Hva ville en som ikke kan falske venner, trodd?", "Filmen din var kjempemorsom! Broren min er så gjerrig at han ikke ville kjøpe is. En annen ville trodd at filmen var veldig rolig, og at broren ikke ville kjøpe et glass.", { linjer: 4 }),
          O(5, "Lag en egen huskelapp for falske venner: tre ord, én setning til hvert der misforståelsen kan bli morsom, og riktig oversettelse.", "Eksempel: *Jeg grinede hele aftenen* (dansk). Ikke synd på personen: Hen lo hele kvelden.", { linjer: 6 })
        ]
      },
      {
        navn: "To brev til", ferd: ["l6-nabotekst"], antall: [1, 0, 1, 0, 1],
        inn: [
          `Nå er du klar for resten av posten. Det danske brevet er skrevet dagen etter at forestillingen skulle ha vært. Les det først uten å se på ordlista under.`,
          { les: "Kære Grete!", av: "Henning Krogh til søsteren. Dunfoss, søndag den 14. december 1952", tekst: `Tak for dit brev. Du spørger, hvordan det gik med premieren. Det gik slet ikke! Den blev aflyst.

Jeg har haft en mærkelig uge. Torsdag blev lugen lukket, fire dage for tidligt, fordi kulden kom. De andre ville have, at jeg skulle holde i hjulet. Det ville jeg ikke. Jeg har tegnet tunnelen, og den er god. Men jeg ville ikke være den, der lukkede.

I går talte jeg i telefon med kontoret i København i to timer. Jeg talte og talte, så i dag er jeg helt hæs.

Om aftenen gik jeg ned til elven. Der stod halvtreds mennesker, for mange havde ikke læst avisen. Ingen sagde noget. Nordmænd plejer ellers ikke at være så stille, når de kan skændes.

Fru Lund, som har skrevet stykket, er ikke vred på mig. Hun er meget rar. Hun er bare ked af det.

Du må gerne læse brevet for mor, men ikke for far.

Din bror Henning` },
          { tab: [["Dansk", "Norsk"], ["slet ikke", "slett ikke, ikke i det hele tatt"], ["aflyst", "avlyst"], ["lugen", "luken"], ["hæs", "hes"], ["plejer", "pleier"], ["skændes", "krangle"], ["vred", "sint"], ["ked af det", "lei seg"]], t: "Åtte ord du kan trenge" },
          `### Les slik
1. **Les alt én gang.** Ikke stopp. Du skal bare finne ut hvem som skriver til hvem, og om hva.
2. **Finn det du kan.** Sett i tankene strek under alt du forstår. Det blir mye.
3. **Gjett resten ut fra sammenhengen.** *Ingen sagde noget … så stille, når de kan **skændes**.* Det motsatte av å være stille sammen, er altså noe med bråk.
4. **Sjekk de falske vennene** til slutt. *Rar. Må gerne. Halvtreds.*`,
          { tenk: "«Han er hes!» ropte Teodor. «Det er *ham* som har mistet stemmen!» Hvorfor tar Teodor feil? Bruk dagene i brevet.", svar: "Henning er hes *i dag*, og det er søndag 14. desember. Avlysningen sto i avisen fredag 12. Dagen etter, lørdag, snakket han i telefon i to timer. Da kan han ikke ha mistet stemmen før forestillingen. Han kan strykes." },
          `Det siste brevet er fra **Britta**, datteren til forfatteren. Hun var fire år i 1952. Året etter flyttet familien til Sverige.`,
          { les: "Hej alla i teatergruppen!", av: "Brev från Britta Sjöberg (79), Östersund", tekst: `Jag är Elna Lunds dotter. Ja, E. Lund var en kvinna! Folk trodde alltid att det var en man. Det tyckte mamma var roligt.

Jag var bara fyra år när pjäsen skulle spelas, så jag minns inte mycket. Mamma arbetade på bruket, vid de stora maskinerna. Där inne kunde ingen höra vad någon sa, så de läste på läpparna. Hon hörde dåligt resten av livet. «Därför skrev jag teater», sa hon. «Så att folk skulle lyssna på varandra i två timmar.»

Jag frågade henne en gång om den sjätte rollen. «Den kunde ingen annan spela», sa hon. Mer ville hon inte säga.

Men en sak minns jag. Vi bodde nära forsen, och jag kände den i bröstet när jag skulle sova. I Sverige kunde jag inte somna. Det var för tyst.

Mamma skrev aldrig någon mer pjäs. Hon sa att den hon hade skrivit redan var färdig.

Många hälsningar

Britta` },
          { eks: "Hva betyr *«Så att folk skulle lyssna på varandra i två timmar»*?", los: ["Ordene du kjenner: *så at folk skulle … på … i to timer*. *Så at* sier vi sjelden på norsk. Vi sier *slik at*.", "*Lyssna* ligner på *lytte*. *Varandra* ligner på *hverandre*.", "Sammen: *Slik at folk skulle lytte til hverandre i to timer.*", "Sjekk mot resten: Elna arbeidet et sted der ingen kunne høre hverandre. Da gir det mening at hun ville ha et sted der folk måtte lytte."] },
          { feil: "Mange stopper ved det første ordet de ikke kan, og gir opp.", rett: "Tell heller ordene du *kan*. I det første avsnittet fra Britta er det bare to eller tre du må gjette på. Resten kan du allerede, selv om de er kledd i litt andre klær." }
        ],
        oppg: [
          O(1, "Svar på norsk ut fra brevet til Henning.\n\na) Hvem skriver han til?\n\nb) Hva ville han ikke gjøre?", "a) til søsteren sin, Grete b) holde i hjulet da luken ble lukket"),
          O(2, "«Hun er meget rar. Hun er bare ked af det.» Hva sier Henning om Elna Lund? Skriv det på norsk.", "Hun er veldig snill (hyggelig). Hun er bare lei seg."),
          O(3, "Svar på norsk ut fra brevet til Britta.\n\na) Hvorfor hørte Elna dårlig?\n\nb) Hvorfor klarte ikke Britta å sovne i Sverige?", "a) Hun arbeidet ved de store maskinene på bruket, der det var mye bråk. b) Det var for stille.", { linjer: 3 }),
          O(4, "Skriv det siste avsnittet i brevet til Britta («Mamma skrev aldrig …») på norsk. Hva kan Elna ha ment? Gi to muligheter.", "Mamma skrev aldri noe mer skuespill. Hun sa at det hun hadde skrevet, allerede var ferdig. Eksempler: Hun hadde sagt alt hun ville si. Eller: Hun mente at stykket faktisk var ferdig, selv om fjerde akt ser tom ut.", { linjer: 5 }),
          O(5, "Sett opp tre ting vi får vite om E. Lund i de tre brevene, og hvilket brev det står i. Er kildene uavhengige av hverandre? Hva betyr det for hvor sikre vi kan være?", "Eksempler: Hun het Elna (Åsta og Britta) og var kvinne (alle tre). Hun jobbet på bruket (Britta). Hun ba Åsta holde på en hemmelighet (Åsta). Brevene kommer fra tre land, og Henning skrev sitt i 1952, så de tre har neppe avtalt hva de skulle si. Når tre uavhengige kilder forteller det samme, kan vi være ganske sikre. Noe står bare i ett brev, og det er vi litt mindre sikre på.", { linjer: 7 })
        ]
      },
      {
        navn: "Slik snakker vi", ferd: [], km: "KM14178 KM14179", antall: 0,
        inn: [
          `Eskil spilte inn alle seks mens de sa den samme setningen, og så ringte han folk de kjente rundt i landet. Britta og barnebarnet til Henning skrev den på sine språk. Så spilte han av alt etter hverandre i den tomme salen. Setningen var: *Jeg vet ikke hva hun heter.*`,
          { tab: [["Hvor", "Omtrent slik høres det ut"], ["Oslo", "Jæi veit ikke hva hu heter."], ["Trondheim", "Æ veit itj ka hu heite."], ["Tromsø", "Æ vet ikkje ka ho hete."], ["Bergen", "Eg vet ikkje ka hon heter."], ["Stavanger", "Eg vett ikkje ka hu hette."], ["Sverige (skrevet)", "Jag vet inte vad hon heter."], ["Danmark (skrevet)", "Jeg ved ikke, hvad hun hedder."]], t: "Folk fra samme sted snakker ikke helt likt. Dette er bare eksempler." },
          `Les dem høyt. Hører du hvor tett de ligger? Den som sier *hon* i Bergen, har samme ord som en svenske. *Hvordan* folk snakker, stopper ikke ved en riksgrense.

### Tre ting å lytte etter
**Ordene.** *Æ, eg, jæi, e, i.* Bare ordet for «jeg» finnes i mange varianter.

**Lydene.** Noen ruller r-en med tungespissen. Andre har **skarre-r** bak i halsen, som på Sørlandet og i deler av Vestlandet. Danskene skarrer også.

**Melodien.** Norsk og svensk har noe de fleste språk i Europa mangler: to ulike tonefall som kan skille ord. Si *bønder* og *bønner* høyt. I mange dialekter er det bare melodien som forteller om du snakker om folk på gård eller om mat. Dansk har ikke denne melodien. Der brukes i stedet et lite knekk i stemmen, som kalles **stød**.`,
          { f: F.tabell([["Tale", "Skrift"], ["forsvinner med en gang", "blir værende"], ["melodi, blikk og pauser hjelper", "punktum og komma må gjøre jobben"], ["egen for hvert sted og hver person", "felles regler, så alle kan lese"], ["du kan spørre: «Hva mente du?»", "leseren er alene med teksten"]]), t: "Dialekten er talen din. Bokmål og nynorsk er skrift." },
          { regel: "Det finnes ingen dialekter som er penere, dummere eller riktigere enn andre. Når noen synes at en dialekt høres «fin» eller «tøff» ut, er det fordi de har lært å forbinde den med noe. Det handler om oss som hører, ikke om språket." },
          `### Hvorfor vi bytter
Lamin snakker én måte med kameratene, en annen med farmor og en tredje når han spiller Nattvakten. Nayla sier at hun får bergensk av å være hos søskenbarna sine i to dager. Det er ikke å late som. Vi tilpasser oss dem vi snakker med, ofte uten å merke det, fordi vi vil høre til og bli forstått.

Men å bytte *fordi noen ler av deg*, er noe annet. Ánne snakket norsk i Dunfoss fordi ingen spurte om noe annet. Det er en forskjell på å velge et språk og å gjemme et.

### Norge har mange språk
Norsk er ikke alene. Her har vi også samiske språk, kvensk, romani og romanes, og **norsk tegnspråk**, som er et eget språk med egen grammatikk og ikke norsk med hendene. I klasserommet ditt finnes det kanskje enda flere: polsk, arabisk, somali, ukrainsk, urdu. Et språk forsvinner ikke fordi det er dårlig. Det forsvinner når ingen bruker det sammen.`,
          { eks: "Er *Æ vet ikkje ka ho hete* nærmest bokmål eller nynorsk?", los: ["Sett opp setningene under hverandre:\n\n> Jeg vet ikke hva hun heter. (bokmål)\n> Eg veit ikkje kva ho heiter. (nynorsk)\n> Æ vet ikkje ka ho hete. (Tromsø)", "Sammenlign ord for ord. *Ikkje* og *ho* er som nynorsk, og *ka* er nærmest *kva*. *Vet* er som bokmål, og *hete* er nærmest *heter*.", "*Æ* er verken *jeg* eller *eg*. Dialekten har sitt eget.", "Svar: Den har litt av begge, og litt mer av nynorsk. Likevel skriver de fleste i Tromsø bokmål. Hva du snakker og hva du skriver, er to ulike valg."] },
          { feil: "Mange sier: «Jeg har ikke dialekt.»", rett: "Alle har en. Vi hører den bare ikke selv, for vi er vant til den. Spør noen fra et helt annet sted. De hører den på to sekunder." },
          { snakk: "Ta opp dere selv mens dere forteller hva dere gjorde i går. Hør på opptaket sammen. Skriv ned fem ord akkurat slik dere *sier* dem. Hvilken målform ligner de mest på? Var det noen som snakket annerledes fordi opptakeren var på?" }
        ],
        oppg: [
          O(1, "Hvilket språk har *stød*, og hvilke to språk har to tonefall som kan skille ord?", "Dansk har stød. Norsk og svensk har to tonefall."),
          O(2, "Finn tre ord i tabellen over som er like på bergensk og svensk.", "*vet*, *hon* og *heter*"),
          O(3, "Skriv setningen *Jeg vet ikke hva hun heter* slik du selv sier den. Sammenlign med bokmål og nynorsk, ord for ord.", "Du vurderer selv. Husk at det ikke finnes noen riktig skrivemåte for tale. Skriv det du hører.", { linjer: 3 }),
          O(4, "Skriv om en gang du snakket annerledes enn du pleier. Hvem var du sammen med, hva gjorde du med språket, og hvorfor?", "Du vurderer selv. Var det noe du valgte, noe som skjedde av seg selv, eller noe du følte at du måtte?", { linjer: 6 }),
          O(5, "«Alle på TV burde snakke bokmål, så alle forstår.» Skriv et svar på seks til åtte setninger. Gi påstanden rett i noe først, og si så hva du mener.", "Eksempel: Det er riktig at folk må forstå nyhetene. Men vi forstår hverandre fordi vi er vant til å høre mange dialekter. Hvis vi bare hørte én, ville vi blitt dårligere til det. Dessuten er bokmål et skriftspråk, ikke en måte å snakke på. Jeg mener at folk på TV bør snakke slik de gjør, men tydelig.", { linjer: 6 }),
          O(5, "Se på den tomme tavla: Alle fem er strøket. Likevel hadde «en av de medvirkende» mistet stemmen. Skriv ned hva du tror nå, og hvilke tre spor du bygger på.", "Åpent svar. Se etter spor på veggen fra alle kapitlene. Ikke slett svaret ditt når du har lest neste kapittel. Sammenlign i stedet.", { linjer: 5 })
        ]
      }
    ],
    samf: vegg6("8. november", [["«Spør heller kva", "døra bak scena", "er til.»"], ["«Den kunde", "ingen annan", "spela.»"], ["Alle fem hadde", "stemmen sin.", "Hvem da?"]], ["Halfdan", "Johan", "Anne", "Henning", "Åsta"]),
    sam: ["Nynorsk og bokmål er to likeverdige **skriftspråk**. Les videre, si ordet høyt, og se etter mønstre.", "Småordene skiller mest: **eg, ho, dei, ikkje, kva, kven, korleis, noko, frå**.", "Mønstre: *hv → kv, en → ein, et → eit*, mange verb på **-ar**, sterke verb uten endelse, *-ene → -ane* i hankjønn. Ikke bland.", "Svensk har **ä** og **ö**. Dansk har ofte **b, d, g** der vi har *p, t, k*. Pass på **falske venner**: *rolig, rar, frokost, må*.", "Dialekten er talen din. Ingen er penere enn andre. Å velge språk er noe annet enn å måtte gjemme det."]
  }
]];
}
