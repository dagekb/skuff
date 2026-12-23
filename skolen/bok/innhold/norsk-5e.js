/* Norsk 5, kapittel 5: Ordverkstedet. Tegnesakene og rammen er forklart øverst i norsk-5.js. */
{
const { NATT, SNO, SNO2, SNO3, VARM, TRE, TRE2, PAP, BLEKK, TX5, p5, c5, e5, r5, g5, t5, ark5, ton5, glod5, klipp5, snofall5, folk5, byste5, hytte5, rypestrek5, spor5, scene5, bokark5, bordet5, skaal5, lykt5, bok5, hund5, O, marg5, lapp5, felt5 } = BOKER["norsk-5"].v;
// En votte. f er fargen
const vott = (x, y, s, f, snu) => g5(x, y, snu ? [-s, s] : s, p5("M-16 26V-10C-16 -30 14 -30 14 -10V-2C20 -12 32 -8 28 2C24 14 16 18 14 26Z", f, "#fff", 1.500) + r5(-19, 24, 36, 13, "#fff", 3, `stroke="${f}" stroke-width="2"`) + p5("M-10 0L-1 -9L8 0L-1 9ZM-1 -9V9M-10 0H8", "none", "#fff", 2));
const votter = () => ark5(600, 236, [["en votte", "én, og vi vet ikke hvilken", 1], ["votten", "én, og vi vet hvilken", 1, 1], ["votter", "flere, og vi vet ikke hvilke", 4], ["vottene", "alle sammen, og vi vet hvilke", 4, 1]].map(([o, k, n, b], i) => { const x = i % 2 * 300, y = (i >> 1) * 118; return r5(x + 4, y + 4, 292, 110, b ? "#fde3d3" : "#e4eef9", 8) + (n === 1 ? vott(x + 62, y + 54, 1.150, b ? "#c23f1c" : "#2f78b8") : [[34, 42], [84, 40], [48, 74], [98, 72]].map(([a, c], j) => vott(x + a, y + c, .72, b ? "#c23f1c" : ["#2f78b8", "#3f9a5b", "#d99a1f", "#7a4bb3"][j], j % 2)).join("")) + t5(x + 128, y + 56, o, { a: "start", s: 21 }) + t5(x + 128, y + 80, k, { a: "start", s: 11.500, v: 500 }); }).join(""), 600, "Fire felt: en votte, votten, votter, vottene");
// Tre fonner
const fonner = () => ark5(620, 210, r5(0, 0, 620, 210, "#cfe0f2", 10) + p5("M0 186C16 176 26 128 92 128C150 128 160 180 206 180C224 170 232 88 306 88C372 88 378 178 414 178C434 168 444 36 516 36C592 36 598 176 620 180V210H0Z", "#fff", SNO3, 2) + [[96, 128, "høy", "positiv"], [308, 88, "høyere", "komparativ"], [518, 36, "høyest", "superlativ"]].map(([x, y, o, n], i) => p5(`M${x} ${y + 4}V${y - 28}`, "none", TRE, 4) + p5(`M${x} ${y - 28}l22 7 -22 7z`, "#c23f1c") + t5(x, y + [36, 62, 92][i], o, { s: 21 }) + t5(x, y + [56, 82, 112][i], n, { s: 13.500, v: 500 })).join(""), 620, "Tre snøfonner. Den første er høy, den neste høyere, den siste høyest.");
// Fire knagger med verb
const knagger = () => ark5(640, 230, r5(0, 0, 640, 230, "#e9d6b0", 10) + Array.from({ length: 5 }, (_, i) => p5(`M0 ${46 * i + 40}H640`, "none", "#d6bb8a", 2)).join("") + r5(20, 26, 600, 26, TRE, 4) + [["-et", ["kastet", "danset", "hoppet"], "bla"], ["-te", ["spilte", "kjøpte", "lærte"], "gronn"], ["-de", ["prøvde", "bygde", "levde"], "oransje"], ["-dde", ["bodde", "trodde", "nådde"], "lilla"]].map(([e, l, f], i) => { const x = 96 + i * 150; return p5(`M${x} 40v26q0 12 -12 10`, "none", "#3a3f55", 6) + c5(x, 40, 6, "#3a3f55") + r5(x - 54, 80, 108, 134, PAP, 4, `stroke="${FARGE[f]}" stroke-width="3"`) + t5(x, 112, e, { s: 25, f: `var(--${f}t, ${FARGE[f]})` }) + p5(`M${x - 40} 122h80`, "none", FARGE[f], 2) + l.map((o, k) => t5(x, 146 + k * 25, o, { s: 18, v: 600 })).join(""); }).join(""), 640, "Fire knagger med hver sin lapp: -et, -te, -de og -dde, med tre verb på hver");
// Pulker på rad: setningen som hundespann. [[tekst, farge, navn], …]
const pulker = (l, alt) => { let x = 128; const d = l.map(([o, f, n]) => { const b = Math.max(o.length * 10.5 + 34, 84), s = p5(`M${x - 22} 74H${x}`, "none", "#6b3620", 3) + p5(`M${x} 78C${x - 12} 76 ${x - 12} 60 ${x - 4} 58M${x - 6} 80H${x + b - 8}`, "none", "#6b3620", 4) + r5(x, 34, b - 14, 42, FARGE[f] || "#8a93ad", 5, `opacity=".22"`) + r5(x, 34, b - 14, 42, "none", 5, `stroke="${FARGE[f] || "#8a93ad"}" stroke-width="2.500"`) + F.tx(x + (b - 14) / 2, 61, o, { s: 18 }) + (n ? F.tx(x + (b - 14) / 2, 102, n, { s: 13.500, v: 600 }) : ""); x += b + 12; return s; }).join(""); return ark5(x, 112, p5(`M0 86C${x * .3} 78 ${x * .6} 92 ${x} 84`, "none", SNO3, 3) + g5(62, 60, .62, hund5(0, 0, 1)) + d, Math.min(x * 1.050, 680), alt); };
// Beskjeden som kunne leses på to måter
const loper = (x, y, s) => g5(x, y, s, p5("M-34 38L30 30M-26 44L38 36", "none", "#20243c", 4) + p5("M-4 10L-12 34M2 10L16 30", "none", "#33507e", 8) + p5("M0 -22L-2 12", "none", "#7a3030", 17) + p5("M0 -16L18 -2L30 -10M0 -16L-16 -4L-26 6", "none", "#7a3030", 6) + p5("M30 -14L22 34M-26 2L-40 36", "none", "#8a7a5a", 2.500) + c5(4, -42, 11, "#f0c9a6") + p5("M-9 -44Q3 -64 16 -44Z", "#33507e") + r5(-20, -18, 13, 24, "#5a4a2a", 3));
const kommabilde = () => ark5(640, 210, klipp5(r5(0, 0, 314, 210, "#000", 10), r5(0, 0, 314, 210, "#5a331f") + r5(24, 40, 78, 60, "#cfe0f2", 3) + klipp5(r5(24, 40, 78, 60, "#000"), g5(30, 41, 1, snofall5(76, 58, 26, 4, 10))) + r5(24, 40, 78, 60, "none", 3, `stroke="#e9d6b0" stroke-width="5"`) + r5(0, 176, 314, 34, "#7d4a2b") + r5(214, 96, 70, 82, "#3a3f55", 4) + r5(240, 20, 18, 78, "#3a3f55") + r5(226, 116, 46, 34, "#ffb347", 3) + p5("M236 150C230 134 246 130 246 120C254 130 264 136 258 150Z", "#e8562b") + glod5(250, 134, 90, VARM, .5) + p5("M126 178V126H172V178M126 126V92", "none", "#c98d4f", 7) + p5("M146 124L146 96", "none", "#7a3030", 20) + c5(146, 74, 13, "#f0c9a6") + p5("M132 72Q146 50 160 72Z", "#5a4a44") + p5("M150 126L178 128L180 172", "none", "#33507e", 10) + p5("M148 100L168 112L182 104", "none", "#7a3030", 7) + r5(180, 94, 13, 13, "#fff", 2)) + klipp5(r5(326, 0, 314, 210, "#000", 10), r5(326, 0, 314, 210, "#a9bdd8") + p5("M326 150L640 116V210H326Z", "#fff") + loper(486, 116, 1.150) + g5(326, 0, 1, snofall5(340, 210, 90, 12, 34))) + r5(38, 12, 238, 28, "#fff", 5) + t5(157, 32, "Vent, ikke kom!", { s: 17 }) + r5(364, 12, 238, 28, "#fff", 5) + t5(483, 32, "Vent ikke, kom!", { s: 17 }), 640, "To bilder av den samme doktoren. Under «Vent, ikke kom!» sitter doktoren ved ovnen. Under «Vent ikke, kom!» går doktoren på ski i storm.");

BOKER["norsk-5"].mer = [...(BOKER["norsk-5"].mer || []), () => [
  {
    navn: "Ordverkstedet",
    laer: ["Kjenne igjen fem ordklasser og bruke dem når du snakker om en tekst", "Bøye substantiv, også de som skifter vokal eller mister en e", "Bøye og gradbøye adjektiv", "Velge riktig endelse på svake verb i fortid", "Finne subjekt og verbal i en setning", "Sette komma etter fire regler"],
    inn: [
      { les: "Dag 5", av: "Fredag 19. februar", tekst: `Radioen sprakte. «Stormbu, det løyer lørdag kveld», sa damen fra Røde Kors. «Men ikke gå noe sted. Det ligger mye fersk snø i bratta, og den må få sette seg.»

«Femte dagen», sa Idris og satte en strek i vindloggen. «Nå har vi like lang storm som dem i 1967.»

Alle hadde skrevet hver dag, og nå lå det papir over hele bordet. Herman satt med en bunke og en rød blyant. Han strøk ikke over noe. Han bare sukket litt innimellom.

«Er det så ille?» spurte Linh.

«Det er ikke ille. Dere har masse å si. Men noen av skruene er løse.» Han holdt opp et ark. «*Fire tallerkner, mange votter og alle støvlerne.* Her må vi ha verksted.»

Så de laget et. Kasper fant hammer og spiker og hengte opp skiltet. Det sto ORDVERKSTED på det, og S-en hang opp ned, men det kan man ikke se på en S.

Sunniva ble sittende med den femte hytteboka. Hun hadde gått gjennom februar 1967 en gang til, og bak permen, der papiret var løsnet fra pappen, kjente hun noe. Hun stakk to fingre inn og dro ut et ark som var brettet i fire.

«Det er nynorsk», sa hun. «Det er eit eventyr.»

Øverst sto det: *Rypa som gjekk. Fortalt av ei som ikkje ville skrive. Skrive ned av A. Lid.*

«Anna Lid!» ropte Ylva. «Læreren fra Jølster!»

«*Ei*», sa Linh. «Den femte er ei jente. Eller ei dame.»

Sunniva leste høyt. Det var et langt eventyr, og alle var blitt helt stille da hun kom til den siste siden. Bergljot sto med ryggen til og vasket en kjele som var ren.

«Den vinteren lærte rypene å gå», leste Sunniva. «Og på vegger og steinar rundt om på fjellet står det …» Hun måtte snu arket.

«*Den som flyg, er fort framme*», sa Bergljot til kjelen. «*Den som går, set spor.*»

Sunniva snudde arket. Der sto det. Ord for ord.` },
      { tenk: "Sunniva hadde ikke lest slutten høyt ennå. Hva betyr det da at Bergljot kan den? Skriv to mulige forklaringer.", svar: "For eksempel: Hun har hørt eventyret før. Hun har funnet arket og lest det. Eller hun har fått det fortalt av noen som var der i 1967. Du vet ikke nok til å være sikker ennå.", linjer: 3 },
      { tenk: "Hva tror du setningen *Den som flyg, er fort framme. Den som går, set spor* betyr? Hele eventyret får du i kapittel 7.", svar: "Du svarer selv. For eksempel: Det som går fort og lett, merkes ikke så godt etterpå. Den som må streve, etterlater seg noe som andre kan følge." }
    ],
    del: [
      {
        navn: "Hvert ord har en jobb", ferd: ["s5-ordklasser"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Kasper foreslo en lek ved middagen: Ingen fikk lov til å si navnet på en ting. Den som gjorde det, måtte ta oppvasken.`,
          { les: "Ett kvarter uten substantiv", av: "Fra hytteboka, skrevet av Kasper", tekst: `«Kan du sende meg den?» sa Linh.

«Hvilken?» sa Ylva.

«Den hvite. Den kalde. Den som er god på.»

«På hva?»

«På den myke.»

Ylva sendte smøret. Det var riktig. Vi heiet.

«Jeg vil gjerne ha den lange, blanke, som man skjærer med», sa Idris. Han fikk den og takket.

Så reiste Herman seg og kikket ned i gryta. «Hvem har spist den siste kjøttkaka?» sa han.

Det ble helt stille.

«Ute!» ropte vi. Herman tok oppvasken. Den varte lenge, for vi var ni, og ingen kunne fortelle ham hvor den våte skulle henge.` },
          `Prøv selv, og du merker det fort: Uten **substantiv** kan vi nesten ikke snakke om verden. Alle ord hører til i en **ordklasse**, etter hvilken jobb de gjør i setningen. Her er de fem du bruker mest.`,
          { tab: [["Ordklasse", "Jobben", "Prøven", "Eksempler"], ["{bla:**Substantiv**}", "er navn på ting, dyr, personer, steder og følelser", "Kan du sette *en, ei* eller *et* foran?", "smør, hund, glede, Oslo"], ["{rod:**Verb**}", "sier hva noen gjør, eller hva som skjer", "Kan du sette *å* foran?", "spise, blåse, være"], ["{gronn:**Adjektiv**}", "sier hvordan noe er", "Kan du sette *veldig* foran?", "hvit, kald, modig"], ["{lilla:**Pronomen**}", "står i stedet for et navn", "Kan du bytte det ut med et navn?", "jeg, du, hun, vi, dem"], ["{oransje:**Preposisjon**}", "sier ofte hvor noe er", "Passer det foran *bordet*?", "på, under, bak, ved"]], t: "Fem ordklasser og fem prøver" },
          { f: felt5([["Den", "graa", ""], ["sultne", "gronn", "adjektiv"], ["hunden", "bla", "substantiv"], ["så", "rod", "verb"], ["på", "oransje", "preposisjon"], ["meg", "lilla", "pronomen"]], "Den sultne hunden så på meg, med ordklassen under hvert ord"), t: "En setning med alle fem" },
          `Navn på personer og steder er også substantiv: *Linh, Stormbu, Norge*. De kalles **egennavn** og har stor forbokstav. Du kan ikke sette *en* foran dem, men de er navn på noe, og det er det som teller.

### Ord kan bytte jobb
Ordet *spill* er et substantiv i *Hun laget et spill*, men et verb i *Spill den en gang til!* Du må altså se på hele setningen før du bestemmer deg. Det er som med Herman: Han er lærer om dagen og oppvaskhjelp om kvelden, men han er den samme mannen.`,
          { eks: "Hvilken ordklasse hører ordene til? *Den modige gutten hvisket noe under teppet.*", los: ["*gutten*: Jeg kan si *en gutt*. **Substantiv.** *Teppet* også: *et teppe*.", "*hvisket*: Jeg kan si *å hviske*. **Verb.**", "*modige*: Jeg kan si *veldig modig*. **Adjektiv.**", "*under*: *under bordet* går fint. **Preposisjon.**"] },
          `### Hva skal vi med ordklasser?
De gir deg verktøy når du skal forbedre en tekst. Er teksten kjedelig? Se på **verbene**: Står det bare *er, var, gikk* og *sa*? Er det vanskelig å se noe for seg? Se på **substantivene**: Står det *ting* og *noe*? Er det uklart hvem som gjør hva? Se på **pronomenene**. Da kan dere snakke om teksten på en måte som hjelper, i stedet for å si at den er «litt rar».`,
          { feil: "Mange tror at ord som *glede, tanke* og *fart* ikke kan være substantiv fordi man ikke kan ta på dem.", rett: "Bruk prøven: *en glede, en tanke, en fart*. Den holder. Substantiv er også navn på det vi føler, tenker og opplever." }
        ],
        oppg: [
          O(1, "Hvem tapte leken, og hvilket ord var det som felte ham?", "Herman. Han sa *kjøttkaka* (kjøttkake)."),
          O(2, "Sorter ordene i fem ordklasser: *redd, lykt, bak, de, løpe, sovepose, tung, mellom, oss, knirke*", "Substantiv: lykt, sovepose. Verb: løpe, knirke. Adjektiv: redd, tung. Pronomen: de, oss. Preposisjon: bak, mellom.", { linjer: 5 }),
          O(3, "Ordet *lys* står i alle tre setningene. Hvilken ordklasse hører det til i hver av dem?\n\na) Vi tente et lys. b) Natta var ikke lys. c) Lys på meg, da!", "a) substantiv b) adjektiv c) verb"),
          O(4, "Skriv en samtale på åtte replikker ved et frokostbord der ingen bruker substantiv. Leseren skal likevel skjønne hva de snakker om.", "Du vurderer selv. Prøv *en, ei, et* foran alle ordene dine. Går det, er det et substantiv, og du må ta oppvasken.", { linjer: 10 }),
          O(5, "Finn en halv side i en tekst du har skrevet før. Skriv opp alle verbene i den. Hvor mange er forskjellige? Hvor mange er *er, var, gikk* eller *sa*? Bytt ut minst tre, og skriv hva som skjer med teksten.", "Du vurderer selv. Som regel blir teksten tydeligere når verbene viser akkurat hva som skjer.", { linjer: 8 })
        ]
      },
      {
        navn: "Votter, føtter og sykler", ferd: ["s5-substantiv"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Ved døra på Stormbu står det en kasse. Idris fikk i oppdrag å telle hva som lå i den.`,
          { les: "Gjenglemt på Stormbu", av: "Oppslag laget av Idris og Risten", tekst: `Følgende ting venter på **eierne** sine:

- elleve **votter**, og ingen av dem er like
- fire **støvler**, tre av dem til venstre fot
- to **bøker** med våte **sider**
- seks **sykler** på et kort (noen har glemt en kortstokk med **bilder** av **sykler**)
- ti **par** strømper og én enslig strømpe
- to **tenner** i en fyrstikkeske, svært små. Vi spør ikke.

Kjenner du igjen noe? Da er det kanskje **bestemødrene** eller **fedrene** dine som har vært her. Kassa er fra 1924.` },
          `Et substantiv har **fire former**. Er noe nytt i teksten, bruker du **ubestemt** form: *Vi fant en votte.* Vet leseren hvilken du mener, bruker du **bestemt** form: *Votten var rød.*`,
          { f: votter(), t: "Samme ord, fire former" },
          `Tar du *en, ei* eller *et* foran, finner du **kjønnet**: hankjønn (*en votte*), hunkjønn (*ei bok*) eller intetkjønn (*et bilde*). På bokmål kan de fleste hunkjønnsord også ha *en*: både *ei bok – boka* og *en bok – boken* er riktig. Velg én måte, og hold på den.

### De som ikke følger strømmen
De fleste ordene får **-er** og **-ene** i flertall. Men verkstedet er til for de andre.`,
          { tab: [["Gruppe", "én", "den", "flere", "alle"], ["**Vokalen skifter**", "en fot\nei hånd\nei bok\net tre", "foten\nhånda\nboka\ntreet", "føtter\nhender\nbøker\ntrær", "føttene\nhendene\nbøkene\ntrærne"], ["**Folk på -er**", "en lærer\nen eier", "læreren\neieren", "lær**ere**\nei**ere**", "lær**erne**\nei**erne**"], ["**Ord på -el**", "en sykkel\nen nøkkel\nen støvel", "sykkelen\nnøkkelen\nstøvelen", "sy**kl**er\nnø**kl**er\nstø**vl**er", "syklene\nnøklene\nstøvlene"], ["**Korte et-ord**", "et mål\net hus", "målet\nhuset", "mål\nhus", "mål**ene**\nhus**ene**"]].map((r, i) => i ? r.map(c => c.replace(/\n/g, "\n\n")) : r), t: "Fire grupper det er verdt å kunne" },
          { regel: "**Ord på -el** mister *e* i flertall. Da står det en konsonant rett etter *k*, og det er bare plass til én: *sykkel – sykler, nøkkel – nøkler*.\n\n**Folk på -er** får *-ere* når det er mange, og *-erne* når det er alle: *mange lærere, alle lærerne*.\n\n**Korte et-ord** får ingenting når det er mange: *tre hus*. Men alle får *-ene*: *husene*.", navn: "Tre regler til veggen" },
          { eks: "Rett setningen til Kasper: *Alle trenerene fant tre nøkkler og fire paret ski.*", los: ["*Trenerene*: en trener er en person på *-er*. Alle sammen: **trenerne**.", "*nøkkler*: *e*-en er borte, så *k*-en står foran *l*. Da holder det med én: **nøkler**.", "*fire paret*: Kort et-ord, flere, vi vet ikke hvilke: **fire par**.", "**Alle trenerne fant tre nøkler og fire par ski.**"] },
          `Står du fast, er det et triks som nesten alltid virker: Sett ordet inn i fire korte setninger. *Jeg ser en … . Der er … . Jeg ser mange … . Der er alle … .* Øret ditt vet mer enn du tror.`,
          { feil: "«Bøkerne», «føtterne» og «hånder».", rett: "**Bøkene, føttene, hender.** Formen *-erne* er bare for folk som *lærer, trener* og *baker*, og for noen få andre ord. Ord som skifter vokal, får *-ene*." }
        ],
        oppg: [
          O(1, "Skriv de fire formene av *en ski, en lykt* og *et teppe*.", "en ski, skien, ski (eller skier), skiene – en lykt, lykten (eller lykta), lykter, lyktene – et teppe, teppet, tepper, teppene", { linjer: 3 }),
          O(2, "Sett ordet i flertall:\n\na) en tann b) en gaffel c) en baker d) et barn e) en bror", "a) tenner b) gafler c) bakere d) barn e) brødre"),
          O(3, "Finn de fem feilene, og skriv teksten riktig:\n\n*Begge lærerene tok av seg støvelene. To gutter hadde kalde hånder, og alle barna fikk hver sin nøkkkel. «Hvor er bøkerne?» sa den ene.*", "lærerene → lærerne, støvelene → støvlene, hånder → hender, nøkkkel → nøkkel, bøkerne → bøkene", { linjer: 5 }),
          O(4, "Lag din egen gjenglemt-liste fra et sted du kjenner. Den skal ha minst åtte substantiv i flertall, og minst ett fra hver gruppe i tabellen.", "Du vurderer selv. Sjekk formene i tabellen, og slå opp de du er i tvil om.", { linjer: 9 }),
          O(5, "En som lærer norsk, spør: «Hvorfor heter det *en hatt – hatter*, men *en mann – menn*, og *et hus – hus*?» Skriv et svar på fem til seks setninger. Kom med et råd om hvordan man kan lære formene.", "For eksempel: De fleste ord får *-er*, men noen av de eldste og vanligste skifter vokal, og korte et-ord får ingen endelse. Et godt råd er å lære de vanligste utenat, å slå opp i ordboka og å lese mye.", { linjer: 7 })
        ]
      },
      {
        navn: "Høy, høyere, høyest", ferd: ["s5-adjektiv"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Når man har vært innesnødd lenge nok, begynner folk å skryte. Det begynte med lapskausen.`,
          { les: "Skryteturneringen", av: "Lyttet til og skrevet ned av Linh", tekst: `«Farmoren min lager **bedre** lapskaus enn dette», sa Sunniva.

«Min lager den **beste** i verden», sa Kasper. «Den er **tykkere** enn asfalt.»

«Min er så **tykk** at skjeen står», sa Ylva.

«I vår står bestefar», sa Kasper.

Slik holdt de på. Idris hadde sett den **største** edderkoppen, Linh hadde sovet i den **minste** køya, og Herman hadde vært på verdens **kjedeligste** møte. Det varte ennå.

«Æ har hørt **verre** skryt», sa Bergljot. «Men det va av **eldre** folk.»

Mattis hadde ikke sagt noe. «Jeg er den m-mest **beskjedne** i hele verden», sa han. «Ingen er i n-nærheten.»

Han vant.` },
          `Et **adjektiv** sier hvordan noe er. Det retter seg etter substantivet det står til: *en stor hund, et stor**t** hus, store hunder*. Og når vi sammenligner, kan det bøyes i tre grader. Det kalles **gradbøying**.`,
          { f: fonner(), t: "Positiv, komparativ og superlativ" },
          { tab: [["", "en / ei", "et", "flere, og etter *den, det, de*"], ["De fleste", "en grønn dør", "et grøn**t** hus", "grønn**e** tak, den grønn**e** døra"], ["Trykksterk vokal til slutt", "en ny ski", "et ny**tt** spor", "nye ski"], ["På -ig, -lig og mange på -sk", "en viktig dag", "et viktig brev", "viktige dager"]], t: "Adjektivet retter seg etter substantivet" },
          { regel: "**1.** Foran *t* blir to like konsonanter til én: *grønn – grønt, trygg – trygt, tykk – tykt*.\n\n**2.** Slutter ordet på trykksterk vokal, blir det to t-er: *ny – nytt, blå – blått, grå – grått*.\n\n**3.** Ord på *-ig* og *-lig* får aldri *t*, og det gjør heller ikke *norsk, svensk* og *fransk*: *et farlig fjell, et norsk flagg*.", navn: "Når får adjektivet t?" },
          `### Mer og mest
Mange korte adjektiv får *-ere* og *-est*: *kald – kaldere – kaldest*. Noen av de vanligste er uregelrette, og dem må du bare lære: *god – bedre – best, stor – større – størst, liten – mindre – minst, ung – yngre – yngst, gammel – eldre – eldst*.

Lange adjektiv, og ord på *-ende* og *-isk*, får **mer** og **mest** foran seg i stedet: *spennende – mer spennende – mest spennende*. Høres det tungt ut å si ordet med endelse, er det gjerne et tegn på at du trenger *mer*.

Superlativ finnes det bare én av. Derfor bruker vi den når noe er på topp: *den kaldeste natta*. Sammenligner du bare to ting, bruker du komparativ: *Denne køya er kortere enn den andre.*`,
          { eks: "Fyll ut: *Dette er et (viktig) brev i en (blå) konvolutt, og det er det (morsom) jeg har lest.*", los: ["*et brev*: et-ord, men *viktig* slutter på *-ig*. Ingen t: **et viktig brev**.", "*en konvolutt*: en-ord. Ingen endelse: **en blå konvolutt**.", "*det (morsom) jeg har lest*: øverst på pallen, altså superlativ: **morsomste**. Etter *den* og *det* får superlativen en *-e* til slutt.", "**Dette er et viktig brev i en blå konvolutt, og det er det morsomste jeg har lest.**"] },
          { feil: "«Det var mer bedre enn i går.» «Hun er den mest snilleste.»", rett: "Velg **én** måte å gradbøye på: *bedre* **eller** *mer*, ikke begge. **Det var bedre enn i går. Hun er den snilleste.**" }
        ],
        oppg: [
          O(1, "Skriv riktig form av adjektivet:\n\na) et (grå) fjell b) et (trygg) sted c) et (farlig) skred d) et (tynn) teppe e) to (rød) nesetipper", "a) grått b) trygt c) farlig d) tynt e) røde"),
          O(2, "Gradbøy: *varm, ung, god, praktisk*", "varm – varmere – varmest, ung – yngre – yngst, god – bedre – best, praktisk – mer praktisk – mest praktisk", { linjer: 4 }),
          O(3, "Hvorfor er det morsomt når Mattis sier at han er den mest beskjedne i verden?", "Den som er beskjeden, skryter ikke. Mattis skryter av at han ikke skryter, og da er han jo ikke beskjeden likevel.", { linjer: 3 }),
          O(4, "Hold en skryteturnering på papiret. Skriv ti replikker der hver replikk overgår den forrige. Bruk minst fire komparativer og fire superlativer. Den siste skal overraske.", "Du vurderer selv. Strek under gradbøyingen, og sjekk at du ikke har skrevet *mer bedre* eller *mest finest*.", { linjer: 12 }),
          O(5, "En reklame sier: «Verdens beste sjokolade – nå enda bedre!» Hva er rart med den? Finn eller lag to andre eksempler på reklame som bruker gradbøying for å lure oss litt.", "Var den alt den beste, var det ingen vei opp. Se etter ord som *best, bedre, billigst* og *mest* uten at det står hva det sammenlignes med.", { linjer: 6 })
        ]
      },
      {
        navn: "Verb som er ferdige", ferd: ["s5-svake-verb"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Ylva skrev dagbok hver kveld. Problemet var at hun skrev i **presens** (nåtid) når det gikk fort, og i **preteritum** (fortid) når hun hadde god tid, og noen ganger midt i mellom:

> Vi *spiser* suppe, og så *spillte* vi kort. Kasper *jukser* og jeg *merket* det med en gang.

Velger du fortid, holder du deg i fortid, ellers vet ikke leseren om det skjer nå eller er over. *Spiste, spilte, jukset, merket.* Nå står alle på samme sted i tida.

### Fire knagger
De fleste verb er **svake verb**. Det betyr bare at de får en endelse når de settes i preteritum. Det finnes fire, og hver har sin knagg i verkstedet.`,
          { f: knagger(), t: "Knaggrekka i verkstedet" },
          { regel: "**Kjenn etter i slutten av stammen** (det som er igjen når du tar bort *-e*):\n\n**Trykksterk vokal? → -dde.** *bo – bodde, tro – trodde, nå – nådde*\n\n**v, g eller diftong? → som regel -de.** *prøve – prøvde, bygge – bygde, eie – eide*\n\n**k, p, s eller en enkel l, n, r? → ofte -te.** *kjøpe – kjøpte, reise – reiste, låne – lånte*\n\n**To eller flere konsonanter? → ofte -et.** *hoppe – hoppet, danse – danset, kaste – kastet*", navn: "Hvilken knagg?" },
          `Hvorfor *d* i *prøvde* og *t* i *kjøpte*? Legg hånda på halsen og si *vvv* og *ppp*. Når du sier *v*, dirrer det. Det gjør det når du sier *d* også, så de to passer sammen. *P* og *t* dirrer ikke. Språket velger det som er lettest å si.

### Bare én konsonant foran t og d
Har verbet to like konsonanter, mister det den ene når endelsen er *-te* eller *-de*: *spille – spilte, bygge – bygde, kjenne – kjente*. Er endelsen *-et*, beholder verbet begge: *hoppe – hoppet, takke – takket*.

### Kastet eller kasta?
Begge deler er riktig bokmål. Verb på **-et** kan også ha **-a**: *kastet* eller *kasta*, *hoppet* eller *hoppa*. Velg det som ligner mest på slik du snakker, men gjør det samme i hele teksten.`,
          { les: "Natta i rasteplassbua", av: "Risten fortalte, Ylva skrev", tekst: `Den verste natta jeg har **opplevd**, var i ei bu på størrelse med et kjøleskap. Jeg **kjørte** alene over vidda, og snøen føyket så tett at jeg ikke lenger så panseret på bilen. Da jeg **skimtet** ei bu ved veien, **stoppet** jeg, **pakket** på meg alt jeg **eide**, og løp.

Det satt en mann der inne fra før. Han **nikket**. Jeg **nikket**. Så satt vi der. Etter en time **åpnet** han matpakka og **delte** den i to uten å si noe. Det var geitost. Jeg **hatet** geitost.

Jeg **smakte** på den likevel, og jeg **takket**. Klokka fire **løyet** vinden. Mannen reiste seg, **børstet** snøen av døra og **ønsket** meg god tur. Det var det eneste han sa hele natta.

Jeg har **savnet** den skiva mange ganger siden.` },
          `De verbene som ikke er uthevet, men som også står i fortid (*var, så, løp, satt, sa*), er **sterke verb**. De får ingen endelse. I stedet skifter de ofte vokal: *løpe – løp, sitte – satt*. Noen går sine helt egne veier. Dem lærer du mer om i 6. klasse, men du bruker dem riktig nesten hver gang alt, fordi du har hørt dem tusenvis av ganger.`,
          { eks: "Sett verbene i preteritum: *Hun (tro) at vinden (løye), så hun (kjenne) på døra og (åpne) den.*", los: ["*tro*: Slutter på trykksterk vokal. **trodde**", "*løye*: Diftong (*øy*). **løyde** eller **løyet**. Begge er riktige.", "*kjenne*: To n-er blir til én foran *t*. **kjente**", "*åpne*: To konsonanter, *p* og *n*. **åpnet** (eller *åpna*)"] },
          { feil: "«Vi spillte og byggde», «han bode» og «jeg prøvte».", rett: "**Spilte** og **bygde**: én konsonant foran endelsen. **Bodde**: to d-er etter trykksterk vokal, for vokalen er kort. **Prøvde**: *-de* etter *v*." }
        ],
        oppg: [
          O(1, "Sett verbene i preteritum: *a) kaste b) lære c) leve d) bo e) hente f) nå*", "a) kastet (kasta) b) lærte c) levde d) bodde e) hentet (henta) f) nådde"),
          O(2, "Skriv de to setningene til Ylva om suppa og kortspillet riktig, med alt i preteritum.", "Vi spiste suppe, og så spilte vi kort. Kasper jukset, og jeg merket det med en gang.", { linjer: 3 }),
          O(3, "Hvorfor savner Risten den skiva, enda hun hatet geitost? Finn svaret mellom linjene.", "Mannen delte maten sin med en fremmed uten å si noe. Det er vennligheten hun husker, ikke osten.", { linjer: 3 }),
          O(4, "Skriv om en gang du ventet på noe. Bruk preteritum hele veien og minst åtte svake verb, to fra hver knagg. Strek under dem.", "Du vurderer selv. Sjekk hvert verb mot knaggrekka.", { linjer: 11 }),
          O(5, "Språket lager stadig nye verb: *å game, å google, å chatte*. Hvilken endelse får de i preteritum? Finn to eksempler til, og prøv å lage en regel for nye verb.", "gamet, googlet, chattet (eller *-a*). Nye verb får nesten alltid *-et* (eller *-a*), uansett hvilken lyd de slutter på.", { linjer: 5 })
        ]
      },
      {
        navn: "Hvem gjør hva?", ferd: ["s5-subjekt-verbal"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Til nå har du sett på ett ord om gangen. Nå skal ordene i arbeid. En setning er bygd av **setningsledd**, omtrent som et følge på tur: Hvert ledd har sin plass og sin oppgave. To av dem er så viktige at det nesten ikke blir noen setning uten.

**Verbalet** er det som skjer. Det består av ett eller flere verb. **Subjektet** er den eller det som gjør det.`,
          { f: pulker([["Muohta", "bla", "subjekt"], ["har spist", "rod", "verbal"], ["brunosten", "", ""]], "Hunden Muohta foran tre pulker: Muohta er subjekt, har spist er verbal, og så kommer brunosten"), t: "Muohta nekter å trekke, men setningen er riktig." },
          { regel: "**Steg 1:** Finn verbalet. Hva *skjer*? Ta med alle verbene som hører sammen: *har spist, skal vaske, kan ha sett*.\n\n**Steg 2:** Spør **hvem** eller **hva** + verbalet. *Hvem har spist?* Svaret er subjektet: *Muohta*.", navn: "Verbalet først, så spørsmålet" },
          `### Subjektet kan være langt
> Den gamle dama med brillene i panna rørte i gryta.

Hvem rørte? Ikke bare *dama*. Hele *den gamle dama med brillene i panna* er subjekt. Ta med alt som hører til. En fin prøve: Kan du bytte ut hele leddet med ett pronomen? *Hun rørte i gryta.* Da fikk du med alt.

### Subjektet kan stå bak verbalet
Dette er stedet der flest går i fella. På norsk kan vi begynne setningen med nesten hva som helst, og det første leddet får litt ekstra trykk.`,
          { tab: [["Først i setningen", "Verbalet", "Så kommer", "Hva får trykk?"], ["{bla:**Ylva**}", "{rod:fant}", "arket i går.", "hvem"], ["I går", "{rod:fant}", "{bla:**Ylva**} arket.", "når"], ["Arket", "{rod:fant}", "{bla:**Ylva**} i går.", "hva"], ["Bak permen", "{rod:fant}", "{bla:**Ylva**} et ark.", "hvor"]], t: "Fire måter å begynne på. Se hvor verbalet står." },
          `Så du det? Subjektet flytter seg, men verbalet står på **plass nummer to** hver gang. Slik er det i vanlige norske fortellende setninger. Det er derfor det skurrer når noen sier *I går Ylva fant arket*. Mange språk har det slik, men ikke norsk.

Dette kan du bruke når du skriver. Begynner alle setningene dine med *jeg* eller *så*, kan du flytte fram noe annet: *Etter middag … Under bordet … Helt uten grunn …* Da får teksten rytme, og du sier akkurat det samme.`,
          { eks: "Finn subjekt og verbal: *Midt på natta hadde noen fra 5B åpnet vinduet.*", los: ["**Verbalet:** Hva skjedde? *hadde åpnet*. To verb som hører sammen, enda subjektet står imellom.", "**Spør:** Hvem hadde åpnet? *Noen fra 5B*. Det er **subjektet**.", "*Midt på natta* forteller når. Det er et ledd, men verken subjekt eller verbal."] },
          { feil: "Mange tror at det første leddet i setningen alltid er subjektet.", rett: "I *På taket lå det en ski* er *på taket* ikke subjekt. Taket gjorde ingenting. Finn verbalet, og spør *hvem* eller *hva*. Da er det ikke rekkefølgen som bestemmer, men jobben." },
          { gjor: "**Setningsfabrikken.** Lag tjue lapper: fem med subjekt (*Den sure katten, Naboen vår …*), fem med verbal (*har spist, danser …*) og ti med resten (*i dusjen, sju ostepoper, midt på natta …*). Legg setninger, og flytt et annet ledd først. Hvilken ble den rareste som likevel er riktig bygd?" }
        ],
        oppg: [
          O(1, "Finn subjekt (S) og verbal (V):\n\na) Idris leser. b) Snøen dekker vinduet. c) Risten har kokt kaffe.", "a) S: Idris, V: leser b) S: Snøen, V: dekker c) S: Risten, V: har kokt"),
          O(2, "Finn hele subjektet:\n\na) De to minste hyttene i Lidalen ligger under snøen.\n\nb) Etter frokost måtte eleven med blå lue måke trappa.", "a) De to minste hyttene i Lidalen b) eleven med blå lue"),
          O(3, "Skriv setningen på tre måter ved å begynne med ulike ledd: *Mattis skrev et dikt på kvelden.*", "Mattis skrev et dikt på kvelden. På kvelden skrev Mattis et dikt. Et dikt skrev Mattis på kvelden.", { linjer: 3 }),
          O(4, "Alle setningene begynner likt. Skriv teksten på nytt, slik at høyst to av dem begynner med *vi*:\n\n*Vi våknet tidlig. Vi måtte måke oss ut fra trappa. Vi spiste graut etterpå. Vi spilte kort hele formiddagen. Vi hørte en lyd fra taket klokka ett.*", "For eksempel: Vi våknet tidlig. Først måtte vi måke oss ut fra trappa. Etterpå spiste vi graut. Hele formiddagen spilte vi kort. Klokka ett hørte vi en lyd fra taket.", { linjer: 6 }),
          O(5, "I en avisoverskrift sto det: *Mann bet hund.* Hvorfor er rekkefølgen så viktig her? Lag to egne overskrifter der leseren får seg en overraskelse når subjektet ikke er det man venter.", "Bare rekkefølgen viser hvem som er subjekt. Bytter du om, blir det en helt vanlig nyhet: *Hund bet mann.* For eksempel: *Elever ga lærer lekser. Fisk fanget fisker.*", { linjer: 5 })
        ]
      },
      {
        navn: "Et komma kan redde en doktor", ferd: ["s5-komma-1"], antall: [1, 1, 1, 1, 1],
        inn: [
          `På veggen ved radioen henger det en gammel lapp i glass og ramme. Det står bare tre ord på den. Risten spurte Bergljot hvorfor noen hadde rammet den inn, og da fikk alle høre historien.`,
          { les: "Tre ord til doktoren", av: "En hyttehistorie, slik den går på Stormbu", tekst: `Dette skal ha hendt en januar i trettiårene. Det gikk én telefonlinje inn til Austdalen, og meldinger som skulle videre, ble skrevet ned av den som satt ved apparatet. Denne dagen var det Torvald, som var tolv år og passet telefonen mens moren hans var i fjøset.

I Lidalen, på den andre siden av fjellet, ventet ei kone barn. Doktoren i Austdalen hadde lovet å komme over på ski når det var tid. Nå ringte jordmora. Linja knitret. Torvald skrev så fort han kunne, og løp til doktoren med lappen:

**VENT IKKE KOM**

Doktoren leste den to ganger. *Vent ikke, kom!* Så knyttet han skiene, tok veska og gikk rett ut i uværet.

Han brukte ni timer. Da han falt inn døra på Stormbu, hadde han is i øyebrynene, og han så ikke lenger forskjell på opp og ned. Der ble han liggende i to døgn mens vinden tok i veggene, og drakk alt som fantes av kaffe.

Den tredje dagen kom han seg ned til Lidalen. Kona satt i kjøkkenet og skrelte poteter. I kurven ved ovnen lå ei jente og sov.

«Men kjære deg», sa jordmora. «Alt gikk jo så fint! Det var det jeg ringte for å si. Jeg sa: *Vent, ikke kom!* Det var jo meldt storm!»

Doktoren tok fram lappen og så på den en stund. Så spurte han om å få låne en blyant. Han satte ett komma, rammet den inn da han kom hjem igjen, og sendte den til Stormbu. Under skrev han: *Her lå jeg i to døgn for et komma.*

Torvald ble siden lærer.` },
          { f: kommabilde(), t: "Samme ord, to doktorer" },
          { tenk: "Hva gjorde Torvald feil, og hva kunne doktoren ha gjort? Hvorfor er den siste setningen morsom?", svar: "Torvald skrev uten komma, så meldingen kunne leses på to måter. Doktoren kunne ha spurt en gang til. Den siste setningen får oss til å tenke at Torvald nok underviste mye i kommaregler.", linjer: 4 },
          `Et **komma** viser leseren hvor det er et lite stopp, og hva som hører sammen. Her er fire regler som du får bruk for hver dag.`,
          { regel: "**1. Oppramsing.** Komma mellom tingene, men ikke foran *og* før den siste.\n*Vi har ved, erter, havregryn og brunost.*\n\n**2. Foran *men*.** Alltid.\n*Det er kaldt, men vakkert.*\n\n**3. Mellom to hele setninger** som er bundet sammen med *og, eller, for* eller *så*.\n*Vinden løyet, og alle sovnet.*\n\n**4. Når du snakker til noen, og etter svarord.**\n*Kom inn, Mattis! Ja, det vil jeg gjerne. Oi, så mye snø!*", navn: "Fire kommaregler" },
          `### Fella i regel 3
Kommaet kommer bare når det er en **hel setning på begge sider**, med hvert sitt subjekt og verbal. Se på disse:

> Herman reiste seg, **og Linh** tok på seg skoene.
> Herman reiste seg **og tok** på seg skoene.

I den første er det to subjekter: *Herman* og *Linh*. Da er det to setninger, og kommaet skal være der. I den andre gjør Herman begge deler. Det er én setning med to verbal, og da er det **ikke** komma. Nå har du bruk for det du lærte om subjekt og verbal.`,
          { eks: "Sett komma der det trengs: *Nei Kasper du kan ikke hoppe fra taket men du kan måke trappa og hente ved.*", los: ["*Nei* er et svarord, og *Kasper* er den hun snakker til: **Nei, Kasper, du kan …**", "Foran *men*: **… hoppe fra taket, men du kan …**", "*måke trappa og hente ved*: Kasper gjør begge deler. Ingen komma foran *og*.", "**Nei, Kasper, du kan ikke hoppe fra taket, men du kan måke trappa og hente ved.**"] },
          { feil: "Mange setter komma der de tilfeldigvis trekker pusten når de leser.", rett: "Pusten kan gi deg et hint, men den er ingen regel. Bruk de fire reglene. Finner du ingen regel som passer, dropper du kommaet." },
          { gjor: "Skriv dagens side i skriveboka som en **morsom hyttehistorie der en liten skrivefeil får store følger**: et komma, en bokstav, et mellomrom. Det kan være ei handleliste, et skilt eller en melding på mobilen. Bruk preteritum hele veien.\n\nNår den er ferdig, kjører du den gjennom verkstedet: Sjekk substantivene, adjektivene og verbene, og finn en regel til hvert komma.", navn: "Din side i hytteboka" }
        ],
        oppg: [
          O(1, "Sett komma i oppramsingen: *I sekken lå det skift lykt sjokolade kart og en bok.*", "I sekken lå det skift, lykt, sjokolade, kart og en bok."),
          O(2, "Komma eller ikke? Skriv setningene riktig.\n\na) Det var mørkt men ingen var redde.\n\nb) Sunniva lo og dro lua ned over øynene.\n\nc) Muohta bjeffet og Idris våknet.", "a) Det var mørkt, men ingen var redde. b) ingen komma (Sunniva gjør begge deler) c) Muohta bjeffet, og Idris våknet.", { linjer: 3 }),
          O(3, "Hva er forskjellen?\n\na) Vi spiser Herman.\n\nb) Vi spiser, Herman.", "I a er Herman maten. I b sier noen til Herman at de spiser."),
          O(4, "Skriv en melding på høyst seks ord som betyr to forskjellige ting etter hvor kommaet står. Tegn begge betydningene.", "For eksempel: *Ikke gå, spring!* og *Ikke, gå, spring* gir ingen mening, men *Nei, ikke gi den sukker* og *Nei ikke, gi den sukker* gjør det. *Stopp ikke, kjør* og *Stopp, ikke kjør* virker også.", { linjer: 3 }),
          O(5, "Skriv regel 3 med dine egne ord, slik at en elev i 4. klasse forstår den. Bruk ordene *subjekt* og *verbal*, og lag to eksempler: ett med komma og ett uten.", "For eksempel: Sett komma foran *og* når det kommer en ny person som gjør noe, for da er det to setninger med hvert sitt subjekt og verbal. *Ola hoppet, og Eva lo. Ola hoppet og lo.*", { linjer: 6 })
        ]
      }
    ],
    sam: ["Substantiv: *en, ei, et*. Verb: *å*. Adjektiv: *veldig*. Pronomen står for et navn, og preposisjoner sier ofte hvor.", "Et substantiv har fire former. Noen skifter vokal (*fot – føtter*), og folk på *-er* får *-ere* og *-erne*.", "Adjektivet får *t* med et-ord, men ikke på *-ig*. Sammenlign med *-ere/-est* eller med *mer/mest*, aldri begge.", "Svake verb får *-et (-a), -te, -de* eller *-dde* i preteritum. Hold deg i samme tid i hele teksten.", "Finn verbalet først, og spør *hvem* eller *hva*. Subjektet står ikke alltid først.", "Komma i oppramsing, foran *men*, mellom to hele setninger, og når du snakker til noen eller svarer."]
  }
]];
}
