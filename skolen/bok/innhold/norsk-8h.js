/* Norsk 8, kapittel 8: grafer, sammensatte tekster, tekstbinding, fagartikkel, leserinnlegg. Se norsk-8.js for rammen rundt.
   Første runde, på/av per stopp: 5/0 4/1 6/4 2/4 2/4 4/5 1/1 1/3 1/2 0/1. Om bord etterpå: 5 8 10 8 6 5 5 3 2 1. 128 passasjerkm : 32 km = 4,0. Uten returen: 117 : 21 = 5,57.
   104 netter · 78 = 8112 reiser. 1 900 000 : 8112 = 234 kr. */
{
const { NATT, AMB, GUL8, ROD8, BLA8, GRO8, LIL8, ORA8, GRA8, PAP8, BLK8, nn, p8, r8, c8, t8, ark8, STOPP, KM8, skilt8, boks8, rapport, ramme8, merk8, setn8, lapper8, hode8, avis8 } = BOKER["norsk-8"].v;

const OMB = [5, 8, 10, 8, 6, 5, 5, 3, 2, 1];
/* Trappegraf: hvor mange som er om bord for hver kilometer */
const trapp8 = () => { const X = k => 52 + k * 17.6, Y = n => 246 - n * 20, km = [...KM8, 32]; return ark8(640, 306, [0, 2, 4, 6, 8, 10].map(n => p8(`M52 ${Y(n)}H616`, "none", "color-mix(in srgb,var(--ink) 16%,var(--kort))", 1.5) + t8(42, Y(n) + 6, n, { s: 17, a: "end", v: 500 })).join("") + OMB.map((n, i) => r8(X(km[i]), Y(n), (km[i + 1] - km[i]) * 17.6, n * 20, i === 9 ? `color-mix(in srgb,${GRA8} 38%,var(--kort))` : `color-mix(in srgb,${BLA8} 46%,var(--kort))`, 0, `stroke="var(--kort)" stroke-width="2"`) + t8(X((km[i] + km[i + 1]) / 2), Y(n) + (n === 3 ? 19 : -6), n, { s: 17 })).join("") + p8(`M52 ${Y(0)}H616`, "none", "var(--ink)", 3) + p8(`M52 ${Y(4)}H616`, "none", ROD8, 4, `stroke-dasharray="11 7"`) + t8(606, Y(4) - 9, "snitt: 4,0", { s: 18, a: "end", f: ROD8, v: 700 }) + [0, 5, 10, 15, 20, 25, 30].map(k => t8(X(k), 270, k, { s: 17, v: 500 })).join("") + t8(334, 298, "kilometer fra Kaia", { s: 17, v: 500 }) + t8(518, 196, "tilbake uten stopp", { s: 17, v: 500 }), "Søylediagram langs ruta. Antall om bord er 5, 8, 10, 8, 6, 5, 5, 3 og 2 på strekningene med stopp, og 1 på de elleve siste kilometerne. En stiplet linje viser snittet, 4,0.", 600); };
/* Søyler med valgfri start på aksen */
const soyl8 = (tit, l, fra, til, steg, f, b = 300) => { const h = 150, y = v => 208 - (v - fra) / (til - fra) * h, bw = Math.min(58, (b - 66) / l.length - 9); return `<g>${t8(b / 2 + 14, 24, tit, { s: 18, v: 700 })}${Array.from({ length: Math.round((til - fra) / steg) + 1 }, (_, i) => fra + i * steg).map(v => p8(`M48 ${y(v)}H${b - 6}`, "none", "color-mix(in srgb,var(--ink) 16%,var(--kort))", 1.5) + t8(40, y(v) + 6, v, { s: 17, a: "end", v: 500 })).join("")}${l.map(([n, v], i) => { const x = 58 + i * ((b - 66) / l.length); return r8(x, y(v), bw, 208 - y(v), f) + t8(x + bw / 2, y(v) - 7, v, { s: 17 }) + t8(x + bw / 2, 230, n, { s: 17, v: 500 }); }).join("")}${p8(`M48 208H${b - 6}`, "none", "var(--ink)", 3)}</g>`; };
const togrupper8 = () => ark8(640, 244, soyl8("Tverrsund Blad", [["2019", 86], ["2027", 78]], 76, 88, 4, ROD8) + `<g transform="translate(330 0)">${soyl8("Plakat fra 8B, utkast", [["2020", 31], ["2027", 78]], 0, 90, 30, GRO8)}</g>`, "To søylediagrammer. Til venstre 86 i 2019 og 78 i 2027, med en akse som starter på 76. Til høyre 31 i 2020 og 78 i 2027, med en akse som starter på 0.", 600);
const hele8 = () => ark8(640, 244, soyl8("Passasjerer per natt på N8", [["2019", 86], ["2020", 31], ["2021", 38], ["2022", 63], ["2023", 70], ["2024", 73], ["2025", 75], ["2026", 76], ["2027", 78]], 0, 90, 30, BLA8, 636), "Søylediagram over passasjerer per natt: 2019 86, 2020 31, 2021 38, 2022 63, 2023 70, 2024 73, 2025 75, 2026 76, 2027 78.", 600);
/* Utsnitt: samme person på tre avstander */
const pers8 = (x, y, s, f = BLA8) => `<g transform="translate(${x} ${y}) scale(${s})">${c8(0, -34, 13, "#c99b76", `stroke="${BLK8}" stroke-width="1.6"`)}${p8("M-13 -36C-14 -52 14 -52 13 -36C8 -42 -8 -42 -13 -36Z", "#d8d4cd", BLK8, 1.4)}${p8("M-20 24C-20 -8 -14 -18 0 -18S20 -8 20 24Z", "#80868f", BLK8, 1.6)}${p8("M-5 -33h.1M5 -33h.1", "none", BLK8, 2.6)}${p8("M-3 -26h6", "none", BLK8, 1.4)}</g>`;
const utsnitt8 = () => { const ram = (i, tit, u, inni) => { const x = 8 + i * 212; return `<svg x="${x}" y="36" width="200" height="140" viewBox="0 0 200 140">${inni}</svg>` + r8(x, 36, 200, 140, "none", 2, `stroke="var(--ink)" stroke-width="2.5"`) + t8(x + 100, 24, tit, { s: 18, v: 700 }) + t8(x + 100, 200, u, { s: 17, v: 500 }); }; const seter = (n, s, y0) => Array.from({ length: n }, (_, i) => r8(8 + i * s, y0, s * .62, s * .95, "#8b9099", 4)).join(""); return ark8(640, 212, ram(0, "totalbilde", "alene i en stor buss", r8(0, 0, 200, 140, "#cfd6e2") + r8(0, 18, 200, 34, NATT) + r8(0, 104, 200, 36, "#7d8088") + seter(10, 20, 78) + pers8(118, 88, .42) + seter(0, 20, 100)) + ram(1, "halvnært", "hva hun gjør", r8(0, 0, 200, 140, "#cfd6e2") + r8(0, 0, 200, 62, NATT) + pers8(100, 116, 1.5) + r8(76, 118, 48, 20, "#f5f0de", 2, `stroke="${BLK8}" stroke-width="1.5"`) + p8("M100 118V138M112 122L128 108", "none", GUL8, 4)) + ram(2, "nærbilde", "hvem hun er", r8(0, 0, 200, 140, NATT) + pers8(100, 178, 3.2)), "Samme kvinne i tre utsnitt. Totalbilde: liten i en tom buss. Halvnært: Hun skriver i en liten bok. Nærbilde: ansiktet.", 620); };
/* To fotografier fra samme runde */
const tofoto8 = () => { const buss = (pers, kl) => r8(0, 0, 290, 160, "#d8dde6") + r8(0, 16, 290, 44, NATT) + r8(114, 3, 62, 24, "#14161a", 3) + t8(145, 21, kl, { s: 18, f: AMB }) + r8(0, 128, 290, 32, "#7d8088") + Array.from({ length: 8 }, (_, i) => r8(8 + i * 35, 84, 24, 44, "#8b9099", 5)).join("") + pers.map(([x, f]) => pers8(x, 102, .82).replace("#80868f", f).replace("#d8d4cd", ["#3b2a1e", "#6d4a2b", "#1d1a1a", "#b98a4d"][Math.round(x) % 4])).join(""); return ark8(640, 200, `<svg x="10" y="6" width="300" height="165" viewBox="0 0 290 160">${buss([[195, "#80868f"]], "23.20")}</svg><svg x="330" y="6" width="300" height="165" viewBox="0 0 290 160">${buss([[21, "#c2643a"], [56, "#3d6a8f"], [90, "#2e7d4f"], [126, "#7a4fa0"], [161, "#c2643a"], [195, "#80868f"], [230, "#3d6a8f"], [266, "#b03a2e"]], "22.48")}</svg>` + r8(10, 6, 300, 165, "none", 0, `stroke="var(--ink)" stroke-width="2.5"`) + r8(330, 6, 300, 165, "none", 0, `stroke="var(--ink)" stroke-width="2.5"`) + t8(160, 193, "A", { s: 18 }) + t8(480, 193, "B", { s: 18 }), "To bilder fra samme buss. A: én passasjer alene klokka 23.20. B: åtte passasjerer på rad klokka 22.48.", 600); };

const ARTIKKEL = `En buss kan ha 26 passasjerer og bare fire om bord. Det høres umulig ut, men begge tallene kan være riktige. Hva er det egentlig vi måler når vi sier at en buss er full? [1]

### To måter å telle på [2]

Den enkleste måten er å telle **påstigninger**. Hver gang noen går om bord, legger vi til én. Statistisk sentralbyrå bruker dette tallet når de viser hvor mange som reiser kollektivt. [3]

Men da teller en som sitter på i to minutter, like mye som en som sitter på i en time. Derfor finnes det et mål til. **Gjennomsnittlig belegg** forteller hvor mange som er om bord i snitt for hver kilometer bussen kjører. [4]

### Et eksempel

På linje N8 i Tverrsund går det på 26 passasjerer i løpet av en runde. De fleste skal bare noen få stopp. På den siste tredelen av runden kjører bussen tilbake uten stopp, og da er den nesten tom. Regner man med hele runden, blir belegget 4,0. Regner man bare strekningen med stopp, blir det 5,6.

### Hva skal vi bruke tallene til?

Påstigninger viser hvor mange som har nytte av bussen. Belegg viser hvor godt plassen blir brukt. Den som skal bestemme hvor stor bussen må være, trenger det siste. Den som vil vite hvor mange som kommer seg hjem, trenger det første.

En buss kan altså være både full og tom. Det kommer an på hva man spør om. [5]

*Kilder: Statistisk sentralbyrå, ssb.no, lest 22. november 2027. Fylkeskommunen: «Evaluering av linje N8», 2027, side 14 og vedlegg 2.* [6]`;

const kapittel8 = { navn: "Fire passasjerer", f: skilt8(8), laer: ["å lese grafer og kart sammen med teksten", "å se hva utsnitt, vinkel og bildevalg gjør", "å binde setninger og avsnitt sammen", "å skrive en fagartikkel med problemstilling, mellomtitler og kilder", "å skrive et leserinnlegg som svarer på motargumenter"],
  inn: [`«Fire kan ikke stemme», sa Jakob.

«Fire stemmer», sa Halvard. «Spørsmålet er hva det stemmer *med*.»

Mandag 22. november skrev Jakob opp alle tallene fra vedlegget på tavla. Det tok ham tolv minutter. Så ble det stille ganske lenge. Dette sto det for en gjennomsnittlig første runde:`,
    { tab: [["Stopp", "På", "Av", "Om bord etterpå"], ...STOPP.map((s, i) => [s, [5, 4, 6, 2, 2, 4, 1, 1, 1, 0][i], [0, 1, 4, 4, 4, 5, 1, 3, 2, 1][i], OMB[i]]), ["**Sum**", "**26**", "**25**", ""]], t: "Tellingen i vedlegg 2. Den ene som ikke går av, vet alle hvem er." }],
  del: [
    { navn: "Fire og tjueseks", ferd: ["l8-grafer"], km: "KM14193 KM14190", inn: [
      `Det går altså på **26** passasjerer på en runde. Hvordan kan rapporten si 4,0?

Tenk på kilometerne. Bussen er fullest mellom Torget og Industriveien, men det stykket er bare to kilometer. Så går folk av. Fra Vendeplassen kjører bussen elleve kilometer rett tilbake til Kaia, og da sitter det én om bord. **Gjennomsnittlig belegg** er hvor mange som er om bord *i snitt for hver kilometer*. Da drar det lange, tomme stykket snittet kraftig ned.`,
      { f: trapp8(), t: "Bredden på søylene viser hvor langt bussen kjører. Høyden viser hvor mange som er med." },
      `Rapporten tok ikke feil. Avisa skrev av tallet riktig. Likevel ble budskapet galt, fordi «fire passasjerer» høres ut som noe annet enn det er.

Journalisten hadde også delt kostnaden på fire personer per runde og fått over 1500 kroner per tur. Men det går på 78 passasjerer hver natt, og linja går 104 netter i året. Det blir 8112 reiser, og da koster hver av dem omtrent 234 kroner. Det er fortsatt mye penger for en busstur. Det er bare et helt annet tall.

(Og Borghild? Hun har 77 fordi hun ikke teller seg selv. Det skjønte Jakob midt i en gymtime.)

### Slik leser du en graf

Grafer, kart og tabeller er også tekst. Les alltid i samme rekkefølge:

1. **Tittelen**: Hva viser den?
2. **Aksene og enhetene**: Hva måles, og hvor starter tallene?
3. **Formen**: Stiger den, synker den, eller er den flat? Hvor er den brattest?
4. **Enkeltverdiene**: Hva er høyest og lavest?

### Den avkortede aksen

Tverrsund Blad trykte en graf til saken sin. Redaksjonen laget en til plakaten sin. Begge to brukte ekte tall:`,
      { f: togrupper8(), t: "Faller den, eller stiger den? Se på årstallene, og se på hvor aksene starter." },
      `Avisa valgte to år og lot aksen starte på 76. Det kalles en **avkortet akse**. Da ser åtte passasjerer ut som et ras. Redaksjonen valgte to andre år og fikk en rakett. I 2020 var det koronapandemi, og langt færre enn ellers var ute og reiste. «Det er jo juks», sa Live om den første grafen. Så så hun på den andre og ble stille.

Den ærlige grafen er ikke like spennende:`,
      { f: hele8(), t: "Alle årene, og en akse som starter på null. Et fall, og så en langsom vei tilbake." },
      { eks: "Hva kan du si, og hva kan du ikke si, ut fra grafen over alle årene?", los: ["**Tittel og akser:** Passasjerer per natt, fra 0 til 90, for årene 2019 til 2027.", "**Formen:** Et stort fall fra 2019 til 2020. Så stiger den hvert år, raskest fra 2021 til 2022, og flater ut.", "**Enkeltverdier:** Høyest i 2019 (86), lavest i 2020 (31). I 2027 mangler det åtte på nivået fra 2019.", "**Det du ikke kan si:** *Hvorfor*. At pandemien er årsaken til fallet, må du vite fra andre kilder. Grafen viser *hva* som skjer."] },
      { feil: "Grafen viser at folk sluttet å ta bussen fordi de har fått biler.", rett: "Grafen viser at antallet falt fra 2019 til 2020 og har steget siden. Den sier ikke hvorfor.\n\nEn graf har ikke noe *fordi*. Årsaken må komme fra teksten eller fra en annen kilde, og den kan være usikker." },
      { regel: "Spør om hver graf:\n- Hvor **starter** aksen?\n- Hvilke år eller tall er **ikke** med?\n- Hvem har **laget** den, og hva vil de vise?", navn: "Husk" },
      `Et **kart** leser du på samme måten. Tittelen sier hva det viser, **målestokken** hvor langt noe er, og tegnforklaringen hva fargene betyr. Linjekartet i kapittel 1 har for eksempel ingen målestokk. Det viser rekkefølgen på stoppene, og avstandene står som tall, men du *ser* ikke at det er lengst mellom Vendeplassen og Kaia. Hadde avisa trykt et kart med riktige avstander ved siden av tallet fire, ville mange ha skjønt det med en gang.`,
      { tenk: "Kan du gjøre belegget på N8 høyere uten at en eneste ny passasjer tar bussen? Hvordan?", svar: "Ja. Hvis bussen kjører en kortere vei tilbake til Kaia, blir det færre tomme kilometer, og da stiger snittet. Regner man bare strekningen med stopp, er belegget alt 117 : 21, altså omtrent 5,6. Det viser at tallet sier like mye om ruta som om folkene." }
    ], oppg: [
      { grad: 1, sp: "Bruk grafen over alle årene:\na) Hvor mange passasjerer var det per natt i 2023?\nb) Hvilket år var tallet lavest?\nc) Mellom hvilke to år steg det mest?", svar: "a) 70 b) 2020 c) Mellom 2021 og 2022 (fra 38 til 63, altså 25)" },
      { grad: 2, sp: "Bruk trappegrafen:\na) Hvor mange er om bord ni kilometer fra Kaia?\nb) Hvor mange kilometer kjører bussen med færre enn fire om bord?", svar: "a) 6 (mellom Kvernbrua på 8 km og Idrettshallen på 10 km) b) 17 km: fra Skolen (15 km) til Kaia (32 km)." },
      { grad: 3, sp: "Kontroller regnestykket: Gang antallet om bord med lengden på hver strekning, legg sammen, og del på 32. Bruk tallene fra tabellen og linjekartet.", svar: "Kaia: 5 · 1 = 5. Sykehuset: 8 · 2 = 16. Torget: 10 · 2 = 20. Industriveien: 8 · 3 = 24. Kvernbrua: 6 · 2 = 12. Idrettshallen: 5 · 3 = 15. Steinåsen: 5 · 2 = 10. Skolen: 3 · 3 = 9. Kirkebakken: 2 · 3 = 6. Vendeplassen: 1 · 11 = 11. Summen er 128, og 128 : 32 = 4,0." },
      { grad: 4, sp: "Skriv en ny tittel og en ny ingress til saken i Tverrsund Blad, der tallet fire er forklart riktig. Du skal ikke ta stilling til om linja bør legges ned.", svar: "For eksempel: «78 tar nattbussen hver natt. – For få, mener Hauge.» Ingress: «I snitt er det fire om bord for hver kilometer N8 kjører, blant annet fordi den siste tredelen av ruta er uten stopp. Nå skal fylkestinget avgjøre om linja er verd 1,9 millioner kroner i året.» Begge sidene må kunne kjenne igjen saken." },
      { grad: 5, sp: "Finn en graf i en avis, i en rapport eller på nett. Vurder den med de tre spørsmålene i Husk-ruta. Tegn den på nytt slik at den gir et annet inntrykk, uten å endre ett eneste tall. Hvilken av de to er mest rettferdig?", svar: "Du kan endre aksen, velge andre år, bytte rekkefølge eller bruke en annen type graf. Det mest rettferdige er som regel å starte på null for søyler, ta med alle årene og skrive hva som måles. For linjegrafer kan det noen ganger være riktig å ikke starte på null, for eksempel for kroppstemperatur. Da må det komme tydelig fram." }
    ], antall: [0, 0, 0, 0, 1] },
    { navn: "Det bildet ikke sier", ferd: ["l8-sammensatt"], km: "KM14189 KM14193", inn: [
      `Saken i avisa hadde også et bilde. Det viste en nesten tom buss, med en gammel dame alene på et sete. Dawit så på klokka på veggen i bildet. Den viste 23.20.

«De tok det i pausen på Vendeplassen», sa han. «Klokka 22.48 er det ti stykker her.»`,
      { f: tofoto8(), t: "Samme buss, samme kveld. Ingen av bildene er redigert, men i B sitter det to til utenfor utsnittet." },
      `En **sammensatt tekst** bruker flere uttrykk på en gang: ord, bilder, farger, lyd, tall. En avisside er sammensatt. Det er også en plakat, en film, et spill og en matpakke med lapp på. Du må lese hver del og spørre hva de gjør **sammen**.

### Utsnitt

**Utsnittet** er hvor mye av motivet vi får se. Det bestemmer hvor nær vi kommer:`,
      { f: utsnitt8(), t: "Det første bildet handler om en buss. Det siste handler om et menneske." },
      `### Vinkel

Ser kameraet **opp** på noen, kalles det froskeperspektiv, og personen virker stor eller mektig. Ser det **ned**, kalles det fugleperspektiv, og personen virker liten eller alene. Avisas fotograf sto på en stol i midtgangen. Det var ikke for å gjøre Borghild liten. Men det gjorde det.

### Farge, lys og plassering

Mørke farger, ett enkelt lys, mye tomt rom rundt: Alt er valg. Det som er stort, sterkt farget eller i midten, blir lest først. På en plakat er det gjerne tittelen eller et ansikt.

### Hva gjør bildet med teksten?`,
      { tab: [["Bildet kan …", "Eksempel", "Virkning"], ["**gjenta** teksten", "«Bruk hjelm» + en med hjelm", "tydelig, litt kjedelig"], ["**utfylle** den", "«Hun ventet» + en tom perrong", "vi får vite mer"], ["**motsi** den", "«En rolig kveld» + kaos", "humor eller kritikk"]] },
      { eks: "Lag en plakat til den åttende ramma. Forklar valgene.", los: ["**Hva skal leseren tenke?** At «fire» og «tjueseks» er samme buss.", "**Hva skal bildet vise?** Trappegrafen, for den viser begge tallene på en gang. Et foto av en full buss ville bare snudd avisas triks.", "**Hva skal ordene gjøre?** Stille spørsmålet, ikke svare: *Fire eller tjueseks?*", "**Hvordan ser det ut på fire minutter?** Tittelen stor, grafen under, og én setning nederst: «I snitt er det fire om bord for hver kilometer. Men 26 går på.»"] },
      { f: ramme8(8, `<div style="text-align:center"><b style="font:800 1.7em/1.2 'Schibsted Bok',system-ui,sans-serif">Fire eller tjueseks?</b><div style="color-scheme:light;--ink:${BLK8};--kort:${PAP8}">${trapp8()}</div><p style="margin:.4em 0 0">I snitt er det fire om bord for hver kilometer.<br><b>Men 26 går på.</b> Begge tallene er sanne.</p></div>`, { b: 520 }), t: "Den åttende ramma, fredag 26. november." },
      `Dawit ville først ha med et stort, rødt utropstegn. Emine strøk det. «Er det sant, trenger det ikke rope», sa hun. Det var ikke slik hun snakket i september.`,
      { feil: "På bildet er det en buss, et vindu, en dame og åtte seter.", rett: "Damen er plassert til høyre med sju tomme seter rundt seg. Det gjør at bildet handler om tomhet og ikke om henne.\n\nÅ ramse opp er å observere. En analyse sier hva observasjonen betyr." },
      { regel: "1. **Hva ser jeg?** (motiv, utsnitt, vinkel, farge)\n2. **Hva står det?**\n3. **Hva gjør de sammen?** Gjentar, utfyller eller motsier?\n4. **Hva er valgt bort?**", navn: "Fire spørsmål til en sammensatt tekst" },
      { gjor: "Ta seks bilder av det samme rommet på fem minutter. Tre av dem skal få rommet til å se trist ut, og tre skal få det til å se hyggelig ut. Du kan ikke flytte på noe eller bruke filter. Vis dem til noen andre, og la dem gjette hvilke som er hvilke.", navn: "Seks bilder, ett rom" },
      { tenk: "Løy avisa med bildet?", svar: "Ingenting i bildet er falskt. Men klokkeslettet står ikke i bildeteksten, og leseren tror at bildet viser hvordan bussen vanligvis ser ut. Man kan si at avisa villedet uten å lyve. Fotografen kan også ha tatt bildet da bussen sto stille, fordi det var enklest. Uansett burde det ha stått når det ble tatt." }
    ], oppg: [
      { grad: 1, sp: "Hvilket utsnitt passer best?\na) Du vil vise at en person er redd.\nb) Du vil vise hvor stort fjellet er.\nc) Du vil vise hva noen lager med hendene.", svar: "a) Nærbilde. b) Totalbilde. c) Halvnært bilde (eller et nærbilde av hendene)." },
      { grad: 2, sp: "Bildet viser en våt hund som ser rett i kameraet. Lag tre tekster: én som gjentar bildet, én som utfyller det, og én som motsier det.", svar: "For eksempel: Gjentar: «Våt hund.» Utfyller: «Han hoppet uti for å hente noe som ikke var hans.» Motsier: «Alltid klar for et bad.» eller «Min verdige venn.»" },
      { grad: 3, sp: "Finn forsiden til en bok eller en film. Beskriv utsnitt, vinkel, farger og skrift. Hva lover den leseren, og hvordan?", svar: "Svaret bør gå fra det du ser, til det det betyr: «Skriften er skjev og rød, og det gjør at jeg venter noe utrygt.» Ta også med hva som er størst, og hva som ikke vises." },
      { grad: 4, sp: "Lag en plakat for noe du mener noe om. Bruk høyst 15 ord og ett bilde eller én graf. Skriv en begrunnelse på 100 ord: Hvorfor dette utsnittet, denne fargen og disse ordene? Hvorfor plakat og ikke en tekst?", svar: "Begrunnelsen er like viktig som plakaten. Den bør si hvem mottakeren er, hva hen skal gjøre eller tenke, og hva du valgte bort. «Fordi det er fint» holder ikke. «Fordi den skal ses fra en buss i fart» holder." },
      { grad: 5, sp: "Sammenlign de tre måtene saken om N8 er fortalt på: nyheten, reportasjen og den åttende ramma. Hva klarer hver av dem som de andre ikke klarer? Hvilken ville du vist fylkestinget, og hvorfor?", svar: "Nyheten er rask og har begge partene, men tallet ble misforstått. Reportasjen viser menneskene, men ikke hvor mange de er. Plakaten forklarer tallet på sekunder, men sier ingenting om hvem de er, eller om Øvre Dal. Et godt svar velger ut fra mottakeren: Politikere trenger tallet, men kanskje er det reportasjen de husker." }
    ], antall: [1, 1, 1, 0, 0] },
    { navn: "Lim", ferd: ["s8-tekstbinding"], km: "KM14191 KM14194", inn: [
      `Jakob skrev ned det han hadde funnet ut. Slik så det ut første gang:`,
      { f: merk8(`Bussen har 26 passasjerer. Bussen har fire passasjerer om bord i snitt. [1] Bussen kjører 32 kilometer. Bussen kjører 11 kilometer uten stopp. Bussen er nesten tom da. [2] Avisa skrev «fire passasjerer». Folk trodde at det bare er fire som tar bussen. [3]`, ["Er de to setningene enige eller uenige? Det står ikke.", "Er dette grunnen til det forrige? Leseren må gjette.", "Alt er riktig. Men det er en liste, ikke en tekst."], { tittel: "Utkast" }) },
      `Det mangler ikke opplysninger. Det mangler **lim**. **Tekstbinding** er ordene som viser hvordan setningene henger sammen. Det finnes tre slags lim.

### 1. Ord som peker tilbake

Pronomen og andre pekeord gjør at du slipper å gjenta: *bussen – **den***, *på Torget – **der***, *at de tok feil – **det***. Du kan også bruke et ord som betyr omtrent det samme: *nattbussen – linja – N8*.

### 2. Bindeord

Bindeordene sier *hvilken* sammenheng det er. Bytter du bindeord, bytter du mening:`,
      { tab: [["Sammenheng", "Bindeord"], ["tillegg", "dessuten, i tillegg, også"], ["motsetning", "men, likevel, derimot, selv om"], ["årsak og følge", "fordi, derfor, dermed, på grunn av"], ["tid", "først, deretter, samtidig, til slutt"], ["eksempel", "for eksempel, blant annet"], ["oppsummering", "altså, kort sagt, med andre ord"]] },
      `### 3. Den røde tråden

Hvert avsnitt bør begynne med noe leseren alt kjenner, og legge til noe nytt. Da går teksten framover uten å hoppe. Avsnittene skal også henge sammen med hverandre. Slutter det ene med et spørsmål, bør det neste svare. Begynner et avsnitt med noe helt nytt, trenger leseren en setning som sier hvorfor vi plutselig er her. Etter litt lim så utkastet slik ut:`,
      { les: "Avsnitt 2", av: "Jakob Nes", tekst: `På en runde går det på 26 passasjerer. **Likevel** er det bare fire om bord i snitt. **Det** høres rart ut, **men** forklaringen ligger i ruta. Bussen kjører 32 kilometer, **og** de siste 11 er uten stopp. **Da** er den nesten tom. Avisa skrev «fire passasjerer» uten å forklare **dette**, **og derfor** trodde mange at det bare er fire som tar bussen.` },
      { f: F.flyt(["På en runde går det på 26.", "**Likevel** (motsetning): bare fire om bord i snitt", "**men** (motsetning): Forklaringen ligger i ruta.", "**Da** (tid): På de siste 11 kilometerne er den nesten tom.", "**derfor** (følge): Mange misforsto."]), t: "Bindeordene er skilt langs veien. Leseren vet hva slags sving som kommer." },
      { eks: "Bind sammen: «Regnet øste ned. Vi gikk hjem til fots. Vi var våte. Vi var i godt humør.»", los: ["Er *regnet* og *gikk til fots* enige? Nei, regnet taler imot. **Selv om** eller **likevel**.", "*Våte* er en følge av regnet. **Så** eller **derfor**.", "*Godt humør* er uventet når man er våt. **Men**.", "Ferdig: «Selv om regnet øste ned, gikk vi hjem til fots. Da vi kom fram, var vi gjennomvåte, men i godt humør.» Legg merke til at *da vi kom fram* også er lim."] },
      { feil: "Ali ringte Henrik fordi han var syk.", rett: "Ali var syk og ringte derfor Henrik.\n\n*Han* kan peke på begge to. Er du i tvil om hvem ordet peker på, er leseren det også. Gjenta navnet, eller bygg om setningen." },
      { regel: "- Les teksten din høyt og stopp ved hvert punktum. Spør: **Hva har dette med det forrige å gjøre?**\n- Finner du svaret, setter du inn et ord som sier det.\n- Finner du ikke noe svar, hører kanskje setningen til et annet sted.\n- Ikke bruk lim overalt. To setninger som åpenbart henger sammen, trenger ikke noe.", navn: "Limprøven" },
      { tenk: "Novellen «Tøfler» har få bindeord som forklarer. «Jonas skulle av på Kvernbrua. Døra gikk opp, den kalde lufta kom inn, og han ble sittende.» Hvorfor virker det der, når det ikke virker i fagteksten?", svar: "I en novelle skal leseren finne sammenhengen selv, og tomrommet mellom setningene er en del av virkningen. I en fagtekst skal leseren forstå nøyaktig det samme som skriveren. Der er tomrommet en feil." }
    ], oppg: [
      { grad: 1, sp: "Velg riktig bindeord:\na) Det var sent, (likevel / derfor) gikk vi hjem.\nb) Hun var trøtt. (Likevel / Dermed) ble hun med.\nc) Han kom for sent (fordi / selv om) bussen var forsinket.", svar: "a) derfor b) Likevel c) fordi" },
      { grad: 2, sp: "Hva peker de uthevede ordene på?\n«Tor-Arne hengte skiltet over døra. **Det** hadde han funnet på loftet. **Der** lå **det** sammen med gamle regnskap.»", svar: "Det første *det*: skiltet. *Der*: på loftet. Det andre *det*: skiltet." },
      { grad: 3, sp: "Skriv om til en sammenhengende tekst med minst fire bindeord:\n«Søvn er viktig. Mange unge sover for lite. De legger seg sent. Skolen begynner tidlig. Noen skoler har prøvd å begynne senere. Elevene sov mer.»", svar: "For eksempel: «Søvn er viktig, men mange unge sover for lite. Det skyldes blant annet at de legger seg sent, samtidig som skolen begynner tidlig. Derfor har noen skoler prøvd å begynne senere, og resultatet var at elevene sov mer.»" },
      { grad: 4, sp: "Ta de to første setningene i den sammenhengende teksten du skrev om søvn, og bytt ut to av bindeordene så meningen blir en annen. Hva sier teksten nå?", svar: "Bytter du *men* med *derfor* («Søvn er viktig, derfor sover mange unge for lite»), blir årsaken snudd, og setningen blir ulogisk. Bytter du *samtidig som* med *fordi* («de legger seg sent fordi skolen begynner tidlig»), får du en ny påstand, og den må du kunne begrunne." },
      { grad: 5, sp: "Klipp opp en fagtekst på seks–åtte setninger, slik at hver setning står på en egen lapp. La en medelev legge dem i rekkefølge. Hvilke ord avslørte rekkefølgen? Prøv så å skrive en tekst der rekkefølgen er *umulig* å finne. Hva mangler den?", svar: "Pekeord (*den, disse, der*) og bindeord (*derfor, likevel, til slutt*) avslører rekkefølgen, for de trenger noe foran seg. En tekst uten slike ord blir en liste. Det viser at det er limet, og ikke bare innholdet, som gjør setninger til en tekst." }
    ], antall: 1 },
    { navn: "En fagartikkel", ferd: ["s8-fagartikkel"], km: "KM14188 KM14190", inn: [
      `Halvard foreslo at Jakob skulle skrive en fagartikkel om det han hadde funnet ut. Den skulle ikke si om bussen burde legges ned. Den skulle bare forklare.

En **fagartikkel** forklarer et emne og svarer på et spørsmål. Alt som står i den, skal kunne kontrolleres. Her er artikkelen, med merknader om hvordan den er bygd:`,
      { f: merk8(ARTIKKEL.replace(/^### (.*)$/gm, "**$1**"), ["**Innledningen** begynner med noe overraskende og slutter med spørsmålet artikkelen skal svare på: **problemstillingen**.", "**Mellomtitlene** viser vei. Leser du bare dem, skjønner du gangen.", "Det kommer fram hvor opplysningen er hentet fra.", "**Fagordet** blir forklart i samme setning som det blir brukt.", "**Avslutningen** svarer på spørsmålet. Ingen nye opplysninger.", "**Kildelista**: hvem, hva, når og hvor."], { tittel: "Hvor full er en buss?" }), t: "Jakob Nes. Trykt i skoleavisa." },
      `### Fra emne til problemstilling

*Buss* er et emne. *Kollektivtrafikk* er et enda større emne. Ingen av dem kan besvares. En **problemstilling** er et spørsmål som er så smalt at du kan svare på det på en side:`,
      { f: F.flyt(["Emne: **buss**", "Smalere: **hvor mange som tar bussen**", "Spørsmål: **Hva måler vi når vi sier at en buss er full?**"]), t: "Problemstillingen skal kunne ende med et spørsmålstegn og et svar." },
      `### Hoveddelen

Del spørsmålet i to eller tre mindre spørsmål. Hvert av dem får sin egen mellomtittel og ett–tre avsnitt. I hvert avsnitt sier den første setningen hva avsnittet handler om, og resten forklarer eller gir eksempler.

### Språket

Fagspråk er **nøytralt og presist**. Du skriver ikke *jeg synes* eller *kjempekult*, og du overdriver ikke. Men du trenger ikke være kjedelig. «En buss kan ha 26 passasjerer og bare fire om bord» er både saklig og en god åpning.`,
      { tab: [["Ikke slik", "Men slik"], ["Buss er utrolig viktig for alle!", "Mange er avhengige av buss for å komme på jobb."], ["Jeg synes det er rart at …", "Det kan virke overraskende at …"], ["Forskere sier at …", "Ifølge Statistisk sentralbyrå …"], ["Masse folk", "78 passasjerer per natt"]] },
      { eks: "En elev har skrevet: «Søvn. Søvn er kjempeviktig. Alle må sove. Hvis man ikke sover, blir man trøtt og sur, og det er ikke bra. Dyr sover også.» Hvordan kan innledningen bli bedre?", los: ["**Finn spørsmålet.** Hva vil eleven svare på? For eksempel: Hvorfor blir mange trøtte senere på kvelden når de blir tenåringer?", "**Begynn med noe konkret.** «Klokka er halv tolv, og du er lys våken. Sju timer senere klarer du nesten ikke å åpne øynene.»", "**Ta bort det alle vet**, og alt som ikke hører til spørsmålet. Dyrene kan gå.", "**Avslutt med problemstillingen:** «Hva er det som skjer med døgnrytmen i tenårene?»"] },
      { feil: "Fagartikkelen min handler om hai fordi hai er det kuleste dyret som finnes.", rett: "Hvert år dør langt flere av fall hjemme enn av haiangrep. Hvorfor er vi likevel så redde for haier?\n\nI en fagartikkel er det emnet som skal være interessant, ikke det at du er interessert." },
      { regel: "- **Innledning**: vekk interesse, og still spørsmålet.\n- **Hoveddel**: to–fire mellomtitler, én bit av svaret under hver.\n- **Avslutning**: svar kort. Ikke noe nytt.\n- **Kilder**: hvem, hva, når og hvor. (Mer om sitat og kildehenvisning på 9. trinn.)", navn: "Oppskriften" },
      { tenk: "Artikkelen til Jakob nevner N8, men den tar ikke stilling. Finn et sted der ordvalget kunne ha avslørt hva han mener, men ikke gjør det.", svar: "For eksempel «da er den nesten tom»: Han kunne ha skrevet «da er den helt unødvendig» eller «da er den selvsagt tom». Og i avslutningen sier han ikke hvilket av tallene som er riktigst, bare at det kommer an på spørsmålet. En leser som er for nedleggelse, og en som er imot, kan bruke den samme artikkelen." }
    ], oppg: [
      { grad: 1, sp: "Hører setningen hjemme i en innledning, en hoveddel eller en avslutning?\na) «Svaret er altså at begge har rett.»\nb) «Hvorfor gjesper vi når andre gjesper?»\nc) «Den andre forklaringen handler om temperatur.»", svar: "a) Avslutning. b) Innledning (problemstilling). c) Hoveddel." },
      { grad: 2, sp: "Gjør emnene smalere, og lag en problemstilling til hvert:\na) musikk\nb) verdensrommet\nc) mat", svar: "For eksempel: a) Hvorfor setter en sang seg fast i hodet? b) Hvordan får astronautene drikkevann? c) Hva skjer med brød når det blir gammelt? Problemstillingen skal være et spørsmål du kan svare på med kilder." },
      { grad: 3, sp: "Skriv om til saklig språk:\n«Plast i havet er helt sykt! Det er masse plast overalt, og noen må gjøre noe NÅ. Jeg blir så sint når jeg ser fugler som har spist det.»", svar: "For eksempel: «Store mengder plast havner i havet hvert år. Sjøfugler kan ta plastbiter for mat, og flere arter er funnet med plast i magen.» Følelsene er borte, og opplysningene er blitt tydeligere. *Store mengder* bør byttes med et tall og en kilde i den ferdige teksten." },
      { grad: 4, sp: "Skriv en fagartikkel på 400–500 ord om et emne du kan noe om eller vil vite noe om. Den skal ha problemstilling, minst tre mellomtitler, minst to fagord som blir forklart, og to kilder.", svar: "Bruk oppskriften som sjekkliste. Les så bare innledningen og avslutningen: Svarer den siste på spørsmålet i den første? Les bare mellomtitlene: Kan en annen gjette hva artikkelen handler om? Stryk alt som ikke hjelper til med å svare på problemstillingen." },
      { grad: 5, sp: "Skriv to innledninger til den samme fagartikkelen: én for leserne av skoleavisa og én for et tidsskrift som leses av voksne som kan emnet. Forklar etterpå hva du endret, og hvorfor.", svar: "Forskjellen bør ligge i hvilke ord som blir forklart, hva du regner med at leseren vet, og hva slags åpning som fanger. Voksne som kan emnet, vil vite hva som er nytt. Skoleavisa trenger noe de kjenner igjen. Nøyaktigheten skal være den samme i begge." }
    ], antall: [1, 0, 1, 0, 0] },
    { navn: "Et innlegg", ferd: ["s8-innlegg"], km: "KM14186 KM14188", inn: [
      `Nå kunne de mene noe. Emine hadde ventet i tolv dager. Dette var det hun hadde begynt på 10. november, før Halvard la hånda over tastaturet:`,
      { f: merk8(`ALLE er sinte på politikerne nå!!! [1] De som bestemmer dette, har sikkert aldri tatt buss i hele sitt liv, de sitter bare og teller penger. [2] Avisa lyver også, det er IKKE fire på bussen. [3] Hvis de legger ned nattbussen, kommer folk til å dø. [4] Tenk på det neste gang dere stemmer!`, ["Alle? Vis heller hvem og hvor mange.", "Angrep på personer. Hauge kjørte skolebuss i elleve år.", "Avisa løy ikke. Her mister hun de leserne som vet det.", "Overdrivelse som skremmer. Den sier heller ikke hvorfor."], { tittel: "10. november" }) },
      `Et **leserinnlegg** er et forsøk på å få noen til å skifte mening. Det klarer du ikke ved å rope til dem som er enige. Tenk deg en leser som er **uenig, men høflig**. Hva må til for at hen leser ferdig?`,
      { les: "Det er ikke fire av oss", av: "Leserinnlegg i Tverrsund Blad, 26. november", tekst: `Tverrsund Blad skrev 10. november at N8 kjører rundt med fire passasjerer. Tallet er riktig. Vi brukte tolv dager på å finne ut hva det betyr.

Fire er ikke hvor mange som tar bussen. Det er hvor mange som er om bord i snitt for hver kilometer, også de elleve siste, der bussen ikke stopper. Hver natt går det på 78 passasjerer. Det blir over 8000 reiser i året, og hver av dem koster fylket rundt 230 kroner, ikke 1500.

Vi mener at fylkestinget bør la linja gå i ett år til.

For det første er det ikke noe annet som tar over. Den siste vanlige bussavgangen går 21.15. For det andre er mange av dem som reiser, på vei til eller fra jobb. Vi har snakket med en sykepleier, en baker og en som passer en bensinstasjon. De kan ikke bestemme når arbeidsdagen er slutt.

Randi Hauge har rett i at Øvre Dal trenger flere busser. Én avgang i døgnet er for lite, og 230 kroner er mye penger for en busstur. Men den siste tredelen av hver runde er bussen nesten tom. Kan den kjøre en kortere vei? Kan tre runder bli to? Vi vet ikke svaret, men vi ser ikke at noen har spurt.

Til dere som skal stemme: Les side 14 i rapporten en gang til, og så vedlegg 2. Bli så med på en runde. Den tar 55 minutter, og det er ledige seter.

*Emine Yılmaz, Live Sætre, Jakob Nes og Dawit Tesfay, 8B, Nordre ungdomsskole*` },
      { f: F.flyt(["**Overskrift og krok**: Det er ikke fire av oss.", "**Påstand**: La linja gå i ett år til.", "**Begrunnelse**: Ingenting annet tar over. Mange er på jobb.", "**Motargument**: Øvre Dal trenger flere busser. Det er dyrt.", "**Tilsvar**: Kortere vei? To runder?", "**Oppfordring**: Les side 14. Bli med på en runde."]), t: "Byggverket. Rekkefølgen kan varieres, men delene bør være der." },
      `### Motargumentet er ikke fienden

Det sterkeste avsnittet er det som begynner med *Randi Hauge har rett*. Et **motargument** er det beste den andre siden kan si. Tar du det med, viser du at du har tenkt på det, og du får svare med en gang. Svaret heter **tilsvar**. Lar du det være, tenker leseren på det selv, og da er du ikke der og kan svare.

### Skriv om saken

Du kan kritisere det noen *mener* eller *gjør*, så tydelig du vil. Du skal ikke angripe det de *er*. Et leserinnlegg har navn under, og det du skriver, kan leses om ti år.`,
      { eks: "Lag et motargument og et tilsvar til påstanden «Skolen bør ha telefonfrie friminutt».", los: ["Finn det **beste** motargumentet, ikke det dummeste. «Noen bruker telefonen til å høre på musikk fordi de trenger en pause fra bråk.»", "**Innrøm** det som er sant: «Det er et godt poeng, og noen elever trenger det.»", "**Svar**: «Derfor bør biblioteket være åpent for dem som vil ha ro.»", "Et tilsvar trenger ikke knuse motargumentet. Det kan også gjøre påstanden din bedre."] },
      { feil: "Noen er imot dette, men de tar feil.", rett: "Noen er imot fordi det er dyrt. Det er det også. Men prisen må sammenlignes med hva det koster å la være.\n\n«De tar feil» er ikke et tilsvar. Si *hva* de mener, og svar på akkurat det." },
      { regel: "- Si **påstanden** tidlig, i én setning.\n- Gi to eller tre **grunner**, den beste sist.\n- Ta med det beste **motargumentet**, og svar på det.\n- Avslutt med hva du vil at leseren skal **gjøre**.\n- Høyst 300 ord. Avisa kutter, og da er det bedre at du gjør det selv.", navn: "Leserinnlegget" },
      `Fire dager senere fikk redaksjonen svar fra Randi Hauge. Det var på to linjer: *«Dere har lest rapporten bedre enn jeg gjorde. Når går den første runden?»*

Fredag 3. desember satt hun i sete 9.`,
      { tenk: "Er Hauge blitt enig med redaksjonen? Hva kan vi si sikkert ut fra de to linjene, og hva kan vi bare gjette?", svar: "Sikkert: Hun har lest innlegget, hun innrømmer at hun hadde oversett noe, og hun vil være med på en runde. Vi vet ikke om hun har skiftet mening. Hun kan synes at tallet er blitt klarere og likevel mene at pengene trengs mer i Øvre Dal. Å lytte er ikke det samme som å være enig." }
    ], oppg: [
      { grad: 1, sp: "Påstand, begrunnelse, motargument eller oppfordring?\na) «Skriv under på oppropet!»\nb) «Noen vil si at det blir dyrt.»\nc) «Biblioteket bør ha åpent på søndager.»\nd) «Da har flest tid til å gå dit.»", svar: "a) Oppfordring. b) Motargument. c) Påstand. d) Begrunnelse." },
      { grad: 2, sp: "Gjør angrepene om til saklig kritikk:\na) «Rektor er en idiot som stenger biblioteket.»\nb) «De som kjører elsparkesykkel på fortauet, har ikke hjerne.»", svar: "For eksempel: a) «Det er en dårlig beslutning å stenge biblioteket, for der er det mange som gjør lekser.» b) «Elsparkesykler på fortauet er farlige for dem som ser eller hører dårlig.»" },
      { grad: 3, sp: "Finn det beste motargumentet til hver påstand, og skriv et tilsvar:\na) Alle skoler bør servere varm lunsj.\nb) Lekser bør avskaffes.", svar: "For eksempel: a) Det koster mye, og pengene må tas fra noe annet. Tilsvar: Man kan begynne med ett måltid i uka og se om det gir mer ro og bedre læring. b) Noen trenger å øve for å lære. Tilsvar: Da bør øvingen skje på skolen, der alle kan få hjelp." },
      { grad: 4, sp: "Skriv et leserinnlegg på 200–300 ord om noe du vil ha endret der du bor. Bruk alle delene i byggverket. Send det gjerne til lokalavisa.", svar: "Kontroller: Står påstanden i én setning? Er motargumentet det beste, og ikke bare et du lett kan slå? Er alle tall riktige, med kilde? Er det skrevet til en som er uenig, men høflig? Les det høyt, og stryk det siste du skrev i sinne." },
      { grad: 5, sp: "Skriv svaret fra Øvre Dal: et leserinnlegg fra en som må sitte seks timer på et venterom før legetimen. Det skal være like godt og like høflig som det 8B skrev. Hva oppdager du om din egen mening mens du skriver?", svar: "Innlegget bør vise en konkret hverdag, innrømme noe (for eksempel at nattbussen betyr mye for dem som bruker den) og ha et forslag. Mange oppdager at de ikke lenger er helt sikre, og det er en god grunn til å gjøre øvelsen. Det går også an å bli sikrere, men da vet man hvorfor." }
    ], antall: [1, 0, 1, 0, 1] },
    { navn: "Test deg selv", km: "KM14186 KM14193 KM14190", inn: [
      `Søndag kveld kom det en e-post til redaksjonen. Den var fra en gutt i Øvre Dal som hadde lest innlegget. Han hadde først tenkt å sende den til avisa, skrev han, men så ville han heller at de skulle lese den. Han har sagt ja til at den står her.

Det er noe annet å skrive til noen enn om noen. Et leserinnlegg går til hele byen, men denne e-posten har fire mottakere, og avsenderen vet navnet på alle. Det merker du på tonen.

Les den som et leserinnlegg. Hvilke av grepene i dette kapitlet bruker han, og hvilke bruker han ikke?`,
      { les: "Hei, 8B", av: "E-post fra Eskil Bakken (14), Øvre Dal, 28. november", tekst: `Jeg har lest innlegget deres tre ganger. Det er bra. Det er derfor jeg skriver.

Bussen vår går ti på sju. Kommer jeg for sent, kjører mamma meg, og da kommer hun for sent. Bussen hjem går rett etter siste time. Den venter ikke. Det betyr at jeg aldri har vært med på fotball, kor, leksehjelp eller noe annet som begynner etter skoletid. Jeg sier at jeg ikke liker fotball. Det er enklere.

Dere skriver at N8 har 78 passasjerer hver natt. Jeg tror på det. Bussen til Øvre Dal har i snitt ni. Men vi er bare 212 som bor her oppe. Hvis dere regner på det, tar fire av hundre av oss bussen hver dag. I Tverrsund bor det 31 000. Da er det bare én av fire hundre som tar nattbussen. Så hvem er det som bruker bussen mest? Det kommer an på hva man spør om. Det sto i artikkelen til Jakob.

Jeg sier ikke dette for å vinne. Jeg sier det fordi dere skrev at Øvre Dal trenger flere busser, og så gikk dere videre. Det var to linjer. Jeg tenkte: Vi er motargumentet deres.

Det er litt rart å være et motargument.

Farfar bor ved siden av oss. Han kan ikke kjøre lenger etter at han fikk noe med øynene. Før dro han til byen hver onsdag for å spille sjakk på biblioteket. Nå spiller han mot meg, og jeg er ikke god nok. Han sier at det går fint. Han lar meg vinne av og til, og det er det verste. Han ville aldri ha ringt til en politiker. Han sier at det er andre som har det verre, og det er det sikkert. Det er det alltid.

Jeg har et forslag. Kanskje er det dumt. Dere sier at N8 kjører elleve kilometer uten stopp, nesten tom. Veien opp til oss tar av fra den veien. Jeg har målt på kartet, og det er ni kilometer. Hva om bussen kjørte hit den siste runden på fredager i stedet for å kjøre tom tilbake? Da kunne vi ha vært med på noe i hvert fall én kveld i uka. Jeg vet ikke hva det koster. Jeg vet ikke hvem man spør.

Dere trenger ikke svare på alt dette. Men neste gang dere skriver om oss, kan dere ringe først.

Hilsen Eskil

PS: Jeg liker egentlig fotball.` }
    ], oppg: [
      { grad: 1, sp: "Hva er problemet til Eskil, og hva foreslår han?", svar: "Den eneste bussen hjem går rett etter skolen, så han kan ikke være med på noe om ettermiddagen, og farfaren kommer seg ikke til byen. Han foreslår at N8 kjører til Øvre Dal på den siste runden på fredager i stedet for å kjøre tom tilbake." },
      { grad: 2, sp: "Finn fire bindeord eller pekeord i avsnittet som begynner «Dere skriver at N8 …». Hva binder de sammen?", svar: "For eksempel: *det* («Jeg tror på det») peker på at N8 har 78 passasjerer. *Men* viser en motsetning mellom ni passasjerer og hvor få som bor der. *Hvis* viser en betingelse. *Da* og *så* trekker en slutning av tallene." },
      { grad: 3, sp: "Kontroller regnestykket til Eskil. Stemmer det omtrent at fire av hundre i Øvre Dal og én av fire hundre i Tverrsund tar «sin» buss? Hva er det han *ikke* tar hensyn til?", svar: "9 : 212 er omtrent 0,042, altså fire av hundre. 78 : 31 000 er omtrent 0,0025, altså én av fire hundre. Regningen stemmer. Men han sammenligner en dagbuss med en nattbuss. I Tverrsund går det mange andre busser om dagen, og de er ikke med. Det går også an å regne samme person to ganger hvis hen reiser begge veier." },
      { grad: 4, sp: "«Det er litt rart å være et motargument.» Forklar hva han mener. Hvilken appellform er dette, og hva gjør setningen med leseren?", svar: "Han minner leserne om at det står mennesker bak ordet *motargument*. For 8B var Øvre Dal et avsnitt i en tekst. For ham er det livet hans. Setningen er patos, men den er stillferdig og litt morsom, og derfor går man ikke i forsvar. Den styrker også etos, fordi han er ærlig og ikke angriper." },
      { grad: 5, sp: "Skriv svaret fra 8B på 150–250 ord. Bruk minst to av poengene hans, still minst ett spørsmål, og unngå å love noe dere ikke kan holde.", svar: "Et godt svar begynner med å innrømme at de skrev om Øvre Dal uten å spørre noen der. Det tar forslaget på alvor, for eksempel ved å si hvem de vil spørre (Oddgeir, ruteselskapet, Hauge), og det spør om noe de faktisk lurer på. Det sier ikke «vi skal fikse det». Tonen bør ligne på hans: korte setninger, ærlig og litt humor." }
    ] }
  ],
  sam: ["Les grafer i rekkefølgen tittel, akser, form og enkeltverdier. Spør hvor aksen starter, og hva som ikke er med.", "En graf viser *hva*, ikke *hvorfor*.", "I en sammensatt tekst kan bildet gjenta, utfylle eller motsi ordene.", "Bindeord og pekeord viser hvordan setninger henger sammen.", "En fagartikkel svarer på en problemstilling, har mellomtitler og oppgir kilder.", "Et leserinnlegg har en tydelig påstand, grunner, det beste motargumentet med tilsvar og en oppfordring."] };

BOKER["norsk-8"].mer = [...(BOKER["norsk-8"].mer || []), () => [kapittel8]];
}
