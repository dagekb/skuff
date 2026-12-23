/* Samfunnsfag 6, andre del: Norge blir et demokrati, nyheter og penger, og likeverd (kapittel 3 til 5). Kapittel 1 og 2 står i samfunn-6.js. */
{
// 100 mennesker i hvert felt: de som kunne stemme, har farge
const hundre = l => {
  const m = (x, y, f, o) => `<g fill="${f}" opacity="${o}"><circle cx="${x}" cy="${y}" r="3.1"/><path d="M${x - 3.9} ${y + 11}v-3.4a3.9 3.6 0 0 1 7.8 0v3.4z"/></g>`, b = 136;
  return F.svg(l.length * b, 224, l.map(([navn, n, farge], i) => F.tx(i * b + 62, 18, navn, { s: 18 }) + Array.from({ length: 100 }, (_, k) => m(i * b + 12 + (k % 10) * 11.2, 34 + Math.floor(k / 10) * 15.6, k < n ? FARGE[farge] : "var(--ink)", k < n ? 1 : .17)).join("") + F.tx(i * b + 62, 214, `${n} av 100`, { s: 17, f: farge })).join(""), { alt: "Hundre små mennesker for hvert år: " + l.map(([a, n]) => `${a}: ${n} av 100 kunne stemme`).join(", "), maks: 560 });
};
// Året 1814, måned for måned
const aar1814 = () => {
  const x = (m, d) => 24 + (m - 1 + (d - 1) / 31) * 46, H = [[1, 14, ["Kiel: Norge gis", "til Sverige"], "rod", 1, 0], [2, 25, ["Ed i kirkene"], "bla", -1, 8], [4, 10, ["112 menn møtes", "på Eidsvoll"], "lilla", 1, 16], [5, 17, ["17. mai:", "Grunnloven"], "gronn", -1, 14], [7, 27, ["Krig mot", "Sverige"], "rod", 1, 0], [8, 14, ["Avtale i Moss"], "oransje", -1, 20], [11, 4, ["4. november:", "union med Sverige"], "bla", 1, 0]];
  return F.svg(600, 240, [..."JFMAMJJASOND"].map((m, i) => `<rect x="${24 + i * 46}" y="106" width="46" height="26" fill="${FARGE[i % 2 ? "graa" : "bla"]}" opacity=".22" stroke="var(--ink)" stroke-width="1"/>` + F.tx(47 + i * 46, 125, m, { s: 15 })).join("") + H.map(([m, d, t, f, opp, dx]) => { const X = x(m, d), y = opp > 0 ? 106 : 132, y2 = opp > 0 ? 62 : 176; return `<path d="M${rd(X)} ${y}V${y2}" stroke="${FARGE[f]}" stroke-width="3"/><circle cx="${rd(X)}" cy="${y}" r="6" fill="${FARGE[f]}" stroke="var(--kort)" stroke-width="2"/>` + t.map((s, i) => F.tx(Math.max(62, Math.min(522, X + dx)), opp > 0 ? y2 - 8 - (t.length - 1 - i) * 18 : y2 + 18 + i * 18, s, { s: 15, f })).join(""); }).join(""), { alt: "Tidslinje over 1814: januar Kieltraktaten, februar ed i kirkene, april Eidsvoll, 17. mai Grunnloven, juli krig, august avtale i Moss, 4. november union med Sverige", maks: 600 });
};
// Maktfordelingen: tre bygninger som passer på hverandre
const tredeling = () => {
  const boks = (x, y, t, u, f) => `<rect x="${x - 82}" y="${y - 30}" width="164" height="62" rx="12" fill="${FARGE[f]}" opacity=".22"/><rect x="${x - 82}" y="${y - 30}" width="164" height="62" rx="12" fill="none" stroke="${FARGE[f]}" stroke-width="2.6"/>` + F.tx(x, y - 4, t, { s: 17 }) + F.tx(x, y + 18, u, { s: 14, v: 500 });
  const pil = (a, b, c, d) => F.linje(a, b, c, d, { f: "graa", b: 3, pil: true });
  return F.svg(520, 262, pil(206, 74, 142, 150) + pil(160, 158, 224, 82) + pil(314, 74, 378, 150) + pil(360, 158, 296, 82) + pil(184, 196, 330, 196) + pil(336, 210, 190, 210) + boks(260, 40, "Stortinget", "lager lovene", "bla") + boks(98, 194, "Regjeringen", "styrer etter dem", "gronn") + boks(422, 194, "Domstolene", "dømmer etter dem", "oransje"), { alt: "Stortinget lager lovene, regjeringen styrer etter dem, og domstolene dømmer etter dem. Piler begge veier viser at de passer på hverandre.", maks: 480 });
};
// Brikker under hverandre, uten piler
const brikker = (l, farger) => F.flyt(l, { farger, d: -1 }).replace(/<i aria-hidden="true">↓<\/i>/g, "");
// To diagram med de samme tallene: ett der aksen starter på 0, og ett der den er kuttet
const toAkser = () => {
  const en = (x0, a, b, steg, tittel) => { const y = v => 196 - (v - a) / (b - a) * 150, D = [["Skole A", 83, "bla"], ["Skole B", 86, "oransje"]]; let u = F.tx(x0 + 110, 20, tittel, { s: 16 }); for (let v = a; v <= b; v += steg) u += `<path d="M${x0 + 34} ${rd(y(v))}h170" stroke="var(--ink)" stroke-width="1" opacity="${v === a ? .9 : .22}"/>` + F.tx(x0 + 27, y(v) + 4, tall(v), { s: 12, a: "end", v: 600 }); return u + D.map(([n, v, f], i) => `<rect x="${x0 + 56 + i * 74}" y="${rd(y(v))}" width="50" height="${rd(196 - y(v))}" fill="${FARGE[f]}" stroke="var(--ink)" stroke-width="1.5"/>` + F.tx(x0 + 81 + i * 74, 214, n, { s: 14 })).join(""); };
  return F.svg(470, 226, en(0, 0, 100, 25, "Diagram 1") + en(240, 82, 87, 1, "Diagram 2"), { alt: "To søylediagrammer med samme tall, 83 og 86 prosent. I diagram 1 starter aksen på 0, og søylene er nesten like høye. I diagram 2 starter aksen på 82, og den ene søylen er fire ganger så høy.", maks: 520 });
};
// En nyhetssak med tall på delene
const avisside = () => {
  const l = (x, y, b, o = .4, w = 2.6) => `<path d="M${x} ${y}h${b}" stroke="var(--ink)" stroke-width="${w}" opacity="${o}"/>`, nr = (n, x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="${FARGE.rod}"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="800" text-anchor="middle" fill="#fff">${n}</text>`;
  const elg = `<g transform="translate(96 92)"><rect x="-60" y="-22" width="250" height="94" rx="6" fill="${FARGE.gronn}" opacity=".28"/><path d="M-60 52h250" stroke="${FARGE.graa}" stroke-width="22"/><path d="M-50 52h26m16 0h26m16 0h26m16 0h26m16 0h26m16 0h26" stroke="#fff" stroke-width="2.5"/><g fill="${FARGE.brun}"><path d="M4 8q18 -10 44 -5q8 -13 20 -13q14 1 13 9l-9 5q-7 1 -11 10q0 12 -5 16l1 22h-5l-3 -21q-14 3 -29 0l-4 21h-5l1 -22q-10 -8 -8 -22z"/></g><path d="M68 -10q-2 -11 -12 -13m9 6l-10 1m17 -4q3 -10 13 -10m-10 5l9 3" stroke="${FARGE.brun}" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(120 28)"><path d="M0 18v-9l12 -2l8 -11h22l9 11l10 3v8z" fill="${FARGE.rod}" stroke="var(--ink)" stroke-width="1.6"/><circle cx="14" cy="19" r="6" fill="var(--ink)"/><circle cx="48" cy="19" r="6" fill="var(--ink)"/></g></g>`;
  return F.svg(430, 330, `<rect x="14" y="4" width="400" height="322" rx="8" fill="var(--kort)" stroke="var(--ink)" stroke-width="2.4"/>` + F.tx(34, 44, "Elg stoppet trafikken", { s: 28, a: "start" }) + `<g transform="translate(0 0)">${elg}</g>` + F.tx(36, 182, "Foto: Mina Aas. Elgen fant veien tilbake til skogen.", { s: 11, a: "start", v: 500 }) + F.tx(34, 208, "En elg sto midt på Storgata i 40 minutter tirsdag", { s: 14.5, a: "start" }) + F.tx(34, 226, "morgen. Ingen ble skadet.", { s: 14.5, a: "start" }) + [246, 259, 272, 285].map((y, i) => l(34, y, i === 3 ? 200 : 326)).join("") + F.tx(34, 312, "Av Jonas Vik, tirsdag 3. november", { s: 12, a: "start", v: 500 }) + nr(1, 388, 34) + nr(2, 312, 112) + nr(3, 388, 214) + nr(4, 388, 264) + nr(5, 262, 308), { alt: "En nyhetssak med tittel, bilde, ingress, brødtekst og navnet på journalisten", maks: 440 });
};
// Tre barn ved et gjerde: like kasser til venstre, og det hver trenger til høyre
const likeKasser = () => {
  const barn = (x, h, kasser, tr) => { const ku = 24, topp = 176 - kasser * ku - h; return Array.from({ length: kasser }, (_, i) => `<rect x="${x - 17}" y="${176 - (i + 1) * ku}" width="34" height="${ku}" fill="${FARGE.oransje}" stroke="var(--ink)" stroke-width="1.8"/>`).join("") + `<path d="M${x - 5} ${176 - kasser * ku}v-${Math.round(h * .38)}M${x + 5} ${176 - kasser * ku}v-${Math.round(h * .38)}" stroke="#1d1a2f" stroke-width="6" stroke-linecap="round"/><rect x="${x - 12}" y="${topp + 18}" width="24" height="${Math.round(h * .62) - 14}" rx="9" fill="${FARGE[tr]}" stroke="#1d1a2f" stroke-width="1.6"/><circle cx="${x}" cy="${topp + 9}" r="11" fill="${["#e8b48c", "#8d5a3b", "#c98d63"][["bla", "rod", "gronn"].indexOf(tr)]}" stroke="#1d1a2f" stroke-width="1.6"/>`; };
  const en = (x0, k, t) => F.tx(x0 + 105, 18, t, { s: 16 }) + `<path d="M${x0 + 4} 176h202" stroke="var(--ink)" stroke-width="2"/>` + barn(x0 + 42, 104, k[0], "bla") + barn(x0 + 105, 84, k[1], "rod") + barn(x0 + 168, 58, k[2], "gronn") + Array.from({ length: 14 }, (_, i) => `<rect x="${x0 + 6 + i * 14.4}" y="98" width="11" height="78" fill="${FARGE.brun}" opacity=".62"/>`).join("") + `<path d="M${x0 + 4} 112h202M${x0 + 4} 158h202" stroke="${FARGE.brun}" stroke-width="5"/>`;
  return F.svg(450, 184, en(4, [1, 1, 1], "Likt til alle") + en(236, [0, 1, 2], "Det hver trenger"), { alt: "Tre barn med ulik høyde ved et gjerde. Til venstre har alle én kasse hver, og den laveste ser ikke over. Til høyre har den høyeste ingen, den mellomste én og den laveste to, og alle ser over.", maks: 500 });
};
BOKER["samfunn-6"].mer = [...(BOKER["samfunn-6"].mer || []), () => [
/* ==================== KAPITTEL 3 ==================== */
{ navn: "Norge blir et demokrati", f: aar1814(),
  laer: ["Fortelle hvordan Norge ble styrt i unionen med Danmark", "Forklare hva som skjedde i 1814, og hva som var nytt i Grunnloven", "Forklare hvem som fikk stemme når, og hva folk gjorde for å få det til", "Fortelle hvordan Norge ble selvstendig i 1905", "Sammenligne hvor mye et vanlig menneske kan påvirke i ulike styresett"],
  inn: [
    `En av de siste dagene i februar 1814 ringte kirkeklokkene i bygd etter bygd i Sør-Norge. Det var ikke søndag, men kirkene ble fulle likevel. Vi kan tenke oss Ola på tolv år, klemt inn mellom faren og storebroren på benken. Alle visste at noe stort var i ferd med å skje. Kongen i København hadde gitt bort Norge.`,
    `Presten leste opp et brev. Så spurte han om folket ville hevde Norges selvstendighet og våge liv og blod for det. Mennene reiste seg, rakte hånda i været og svarte: «Det sverger vi, så sant hjelpe oss Gud og hans hellige ord!»`,
    `Ola er funnet på, men eden er ekte. Etterpå valgte menigheten to menn som skulle være med og velge utsendinger til et møte på Eidsvoll. Noe slikt hadde aldri skjedd i Norge før. Kvinnene sang salmene og hørte på. Ingen spurte hva de mente.`,
    `Dette kapitlet handler om veien fra en konge som bestemte alt, til et land der alle voksne kan stemme. Den tok over hundre år, og noen måtte dytte på hele tida.`,
    { snakk: "Hva ville du ha gjort hvis noen ga bort landet ditt uten å spørre? Hvem har egentlig rett til å bestemme over et land?" }
  ], del: [
  /* ---------- 3A ---------- */
  { navn: "Norge i union med Danmark", ferd: ["sf6-union"], km: "KM14695", inn: [
    `I 1380 døde den norske kongen. Sønnen hans, Olav, var bare ni år. Men han var alt konge i Danmark, som han hadde arvet etter morfaren sin. Nå fikk han Norge også. Mora, **dronning Margrete**, styrte for ham, og hun ble en av de mektigste i Norden.

    Når flere land har samme konge, er de i **union**. I 1397 kom Sverige med, og den store unionen fikk navn etter byen Kalmar. Sverige gikk ut i 1523. Norge og Danmark holdt sammen i 434 år, helt til 1814.`,
    { f: F.kart("verden", { d: -1, utsnitt: [53, -58, 78, 34], farg: { NO: "rod", DK: "bla", IS: "turkis", GL: "gronn" }, punkt: [["København", 55.7, 12.6, "ink", "h"], ["Bergen", 60.4, 5.3, "ink", "v"]], tekst: [["Grønland", 72, -40, "ink", 13], ["Island", 65.6, -18.5, "ink", 13], ["Færøyene", 62.6, -7.5, "ink", 11]], maks: 520 }), t: "Kongen i København styrte Danmark, Norge, Island, Færøyene og Grønland, og etter hvert øyer i Karibia. Hvor langt måtte et brev fra Bergen reise for å nå ham?" },
    `### Norge mister riksrådet
    I begynnelsen var Norge et eget rike med eget **riksråd**, en gruppe mektige menn som styrte sammen med kongen. Det tok slutt i 1536 og 1537. Kong Christian 3. lovet adelen i Danmark at Norge ikke skulle være et eget rike lenger. Samtidig innførte han **reformasjonen**: Kirken skulle ikke være katolsk, men følge læren til Martin Luther. Erkebiskopen i Trondheim, Olav Engelbrektsson, prøvde å stå imot, men måtte flykte med skip.

    Kongen tok jorda til kirken, og slik ble han med ett den største jordeieren i Norge. Klostrene ble stengt. Prestene fikk bibler på dansk, og **dansk** ble skriftspråket i Norge. Folk fortsatte å snakke dialektene sine.`,
    { tenk: "Språket vi kaller bokmål, har vokst fram av det danske skriftspråket. Nynorsk laget Ivar Aasen av dialektene på 1800-tallet. Hvordan henger dette sammen med unionen?", svar: "Fordi Norge hadde dansk skriftspråk i flere hundre år, ble dansk etter hvert fornorsket til bokmål. Aasen ville ha et skriftspråk som bygde på det folk snakket. Derfor har vi to skriftspråk i dag." },
    `### Én mann bestemmer alt
    I 1660 fikk Danmark–Norge **enevelde**. Det betyr at kongen alene lagde lovene, styrte landet og var øverste dommer. Makten gikk i arv til sønnen. Det sto i loven at kongen bare hadde Gud over seg.`,
    { f: F.flyt(["Kongen i København", "Embetsmenn: prester, dommere, offiserer og fogder", "Folk flest: bønder, fiskere, husmenn og byfolk"], { farger: ["gul", "lilla", "gronn"], d: -1 }), t: "Ordrene gikk nedover. Hvilken vei tror du skattene gikk?" },
    `**Embetsmennene** var kongens folk i Norge. **Fogden** krevde inn skatt. Mellom slutten av 1500-tallet og midten av 1600-tallet vokste skattene fra Norge fra rundt 10 000 til rundt 280 000 riksdaler i året. Mye av pengene gikk til kriger mot Sverige. I krigene mistet Norge blant annet Jemtland, Herjedalen og Bohuslän, som i dag er svenske.`,
    { les: "Bonden som gikk til kronprinsen", tekst: "Christian Lofthuus var bonde, skipper og handelsmann ved Lillesand. I 1786 var folk i bygdene på Sørlandet rasende. Embetsmenn tok for store avgifter, og de rike i byen krevde for høy pris for kornet.\n\nLofthuus seilte til København og fikk snakke med kronprinsen selv. To ganger! Kronprinsen lyttet og ba om bevis. Hjemme samlet Lofthuus hundrevis av underskrifter, og bønder møttes i flokk og følge for å høre ham.\n\nDa ble embetsmennene redde. I mars 1787 ble han arrestert og ført til Akershus festning. Der satt han lenket til han døde i 1797. To år etter bestemte den øverste domstolen at dommen var riktig.\n\nMen da klagene ble undersøkt, viste det seg at flere av dem stemte. Tre embetsmenn ble satt til side.", av: "Christian Lofthuus (ca. 1750–1797)" },
    { snakk: "Folk hadde lov til å klage til kongen. Hvorfor ble Lofthuus likevel straffet, tror dere? Hva skjer med folk som sier fra i dag?" },
    `### Skip, sølv og skole
    Unionstida hadde to sider. Norge solgte **trelast** til hele Nord-Europa, fisk fra kysten og kobber fra **Røros**. På **Kongsberg** ble det funnet sølv i 1623. Bergen var den største byen i landet. Der ble også forfatteren Ludvig Holberg født, han som skrev morsomme skuespill i København. Sjøhelten Petter Wessel, kalt **Tordenskiold**, kom fra Trondheim.

    I **1739** ga kongen en lov om at alle barn skulle gå på skole og lære å lese. Han ville at de skulle kjenne Bibelen. Men den som kan lese Bibelen, kan også lese aviser og skrifter om frihet. Det fikk kongene merke senere.`,
    { visste: "I 1751 ble grensa mellom Norge og Sverige trukket i nord. Den gikk tvers over landet der samene bodde. Derfor fikk grenseavtalen et tillegg som ga samene rett til å flytte med reinen over grensa, slik de alltid hadde gjort. Tillegget kalles *Lappekodisillen*, og det blir fortsatt diskutert i rettssaler.", navn: "Grensa og reinen" },
    { tab: [["Bra for Norge", "Dårlig for Norge"], ["Kobber, sølv, trelast og fisk ga arbeid og nye byer", "De viktigste avgjørelsene ble tatt i København"], ["Lov om skole for alle i 1739", "Høye skatter og mange kriger"], ["Fred i lange perioder på 1700-tallet", "Fram til 1788 måtte Sør-Norge kjøpe korn fra Danmark"], ["Eget universitet i 1811", "Ikke noe storting og ingen valg"]], t: "Et regnskap over unionstida. Mangler det noe?" },
    `### Nødsårene
    I 1807 var det krig i Europa. **Napoleon** i Frankrike kjempet mot Storbritannia. Britene var redde for at han skulle få tak i den danske flåten. Derfor bombet de København og tok skipene. Da gikk kongen med på Napoleons side.

    Britiske krigsskip stengte havet, det vi kaller en **blokade**. Norge dyrket ikke nok korn selv, og nå kom det nesten ikke fram noe. Folk blandet bark i brødet. Noen rodde i åpen båt over havet til Danmark for å hente korn. Dikteren Henrik Ibsen skrev siden om en av dem, *Terje Vigen*, som ble tatt til fange på vei hjem til kona og den lille dattera.`,
    { f: F.flyt(["Danmark–Norge er på Napoleons side", "Britene stenger havet", "Nød og sult i Norge", "Napoleon taper krigen", "Kieltraktaten: Norge blir gitt til Sverige"], { farger: ["lilla", "bla", "rod", "oransje", "gul"], d: -1 }), t: "Fra krig i Europa til Kiel, 14. januar 1814" },
    { feil: "«Norge gikk over til Sverige fordi nordmennene ville det.»", rett: "Ingen nordmenn ble spurt. Det var den tapende kongen som måtte gi fra seg landet i en fredsavtale." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr det?\n\na) union\n\nb) enevelde\n\nc) fogd\n\nd) blokade", svar: "a) land som hører sammen, for eksempel med samme konge, b) at én person har all makt, c) kongens mann som krevde inn skatt, d) å stenge et land så varer ikke slipper inn" },
    { grad: 2, sp: "Hvor mange år gikk det\n\na) fra unionen begynte i 1380, til eneveldet i 1660?\n\nb) fra eneveldet i 1660 til Grunnloven i 1814?", svar: "a) 280 år, b) 154 år" },
    { grad: 3, sp: "Loven om skole i 1739 fikk en følge som kongen kanskje ikke hadde tenkt på. Forklar.", linjer: 3, svar: "For eksempel: Folk lærte å lese for å kjenne Bibelen, men da kunne de også lese om frihet, rettigheter og hva andre land gjorde. Det gjorde det lettere å kreve å få være med og bestemme." },
    { grad: 4, sp: "Skriv brevet som Lofthuus kunne ha gitt til kronprinsen. Ha med hvem han er, hva som er galt, og hva han ber om. Husk at han måtte være høflig.", linjer: 7, svar: "Et godt brev har en høflig start, minst ett tydelig eksempel (for eksempel for høye avgifter eller for dyrt korn) og et bestemt krav, som at noen må undersøke saken." },
    { grad: 5, sp: "«Unionen med Danmark var dårlig for Norge.» Bruk tabellen, og finn minst to ting til i teksten. Skriv om du er enig, uenig eller begge deler.", linjer: 6, svar: "For eksempel: Jeg er delvis enig. Norge fikk ikke bestemme selv, og skattene var høye. Samtidig fikk vi skole for alle, og folk solgte varer til hele Europa. Det er vanskelig å vite hvordan det ville ha gått uten unionen." }
  ] },
  /* ---------- 3B ---------- */
  { navn: "1814: Grunnloven og 17. mai", ferd: ["sf6-1814"], km: "KM14695", inn: [
    `Den yngste på Eidsvoll var **Thomas Konow** fra Bergen. Han var bare sytten år, men alt sjøoffiser. Rundt ham satt prester, dommere, offiserer og bønder. Mange hadde reist i ukevis med slede og hest. Alle var der for å svare på det samme spørsmålet: Hvordan skal et land styres når ingen konge har all makt?

    Konow ble også den som levde lengst av dem. Da han døde i 1881, var Grunnloven han hadde vært med på, 67 år gammel. Den gjelder fortsatt.`,
    `### Prinsen som ikke ville gi seg
    Den danske prinsen **Christian Frederik** styrte i Norge for kongen. Han likte ikke avtalen i Kiel, og helst ville han bli norsk konge selv. Først tenkte han å ta makten fordi han var født til den. Men en gruppe mektige nordmenn sa til ham: Nå som kongen har gitt fra seg Norge, tilhører makten *folket*. Prinsen hørte på dem. Han ba om at det ble valgt menn i hele landet, og at de skulle lage en grunnlov.`,
    `En **grunnlov** er den viktigste loven i et land. Den sier hvem som har makt, og hva de ikke har lov til. Alle andre lover må passe med den.`,
    { f: F.soyler([["Embetsmenn", 57, "lilla"], ["Bønder", 37, "gronn"], ["Kjøpmenn", 13, "bla"], ["Verkseiere", 5, "oransje"]], { d: -1, over: true, steg: 10 }), t: "De 112 mennene på Eidsvoll. Ni av ti nordmenn bodde på landet. Hvor stor del av mennene her var bønder? Hvem mangler helt?" },
    { tenk: "Ingen fra Nord-Norge var med på Eidsvoll. Hva var grunnen? Hva kan det ha betydd for det de bestemte?", svar: "Det tok for lang tid å få beskjed nordover og å reise til Eidsvoll. Da ble ikke forholdene i nord nevnt, for eksempel fiskerne og samene." },
    `### Fem uker på Eidsvoll
    Møtet begynte 10. april. Mennene var enige om det meste, men ikke om alt. Noen ville at Norge skulle være helt fritt. Andre trodde at det var klokest å gå i union med Sverige. De kranglet, spiste middag sammen, skrev og strøk. Ideene hentet de blant annet fra USA, som hadde fått grunnlov i 1787, og fra Frankrike, der folket hadde gjort opprør mot kongen i 1789.

    **17. mai 1814** var Grunnloven ferdig, og Christian Frederik ble valgt til konge. Da de skiltes noen dager etter, tok de hverandre i hendene og ropte: «Enige og tro til Dovre faller!»`,
    `### Tre nye tanker
    **1. Makten kommer fra folket.** Det kalles **folkesuverenitet**. Kongen skulle fortsatt styre, men folket skulle velge et **storting** som lagde lovene og bestemte over skattene.

    **2. Makten må deles.** Ingen skulle ha all makt alene. Derfor ble den delt i tre, og de tre passer på hverandre:`,
    { f: tredeling(), t: "Maktfordelingen. I 1814 var det kongen som valgte regjeringen. I dag må regjeringen ha støtte i Stortinget." },
    `**3. Alle har rettigheter.** Ingen kan dømmes uten lov, og ingen kan straffes uten dom. Og «Trykkefrihed bør finde Sted», står det i § 100. Det betyr at folk skal få skrive det de mener. I dag kaller vi det **ytringsfrihet**.`,
    { eks: "Hva endret seg fra mai til november 1814? Sammenlign den aller første paragrafen.", f: F.tabell([["17. mai 1814, § 1", "4. november 1814, § 1"], ["Kongeriget Norge er et frit, uafhængigt og udeleligt Rige.", "Kongeriget Norge er et frit, selvstændigt, udeleligt og uafhændeligt Rige, forenet med Sverrige under een Konge."]]), los: ["*Les sakte og oversett.* «Uafhængigt» betyr uavhengig. «Udeleligt» betyr at det ikke kan deles. «Uafhændeligt» betyr at det ikke kan gis bort.", "*Hva er likt?* Norge er et fritt rike i begge.", "*Hva er nytt?* Norge er ikke lenger «uafhængigt», men «forenet med Sverrige under een Konge».", "*Hvorfor kom ordet «uafhændeligt» med?* Tenk på Kiel. Nordmennene hadde nettopp opplevd at en konge ga bort landet. Det skulle aldri skje igjen."], navn: "Les to kilder ord for ord" },
    `### De som ikke var med
    Grunnloven var en av de friere i verden. Likevel gjaldt ikke friheten alle. Bare menn over 25 år som var embetsmenn, som eide eller leide jord, eller som hadde hus eller borgerskap i en by, fikk stemme. Kvinner, tjenestefolk og de fattige var utenfor.

    I § 2 sto det også at **jøder** ikke fikk komme inn i riket. Det var urett, og noen sa det høyt. Dikteren **Henrik Wergeland** kjempet for å få paragrafen fjernet. Han skrev dikt, samlet argumenter og fikk saken opp på Stortinget. I 1842 stemte flertallet ja, men det var ikke nok: To av tre må være enige for å endre Grunnloven. Wergeland døde i 1845. Først i 1851 ble paragrafen fjernet.`,
    `### Krig og kompromiss
    Sverige hadde ikke tenkt å gi opp Norge. I slutten av juli gikk den svenske hæren til angrep. Den var større og hadde mye mer erfaring. Etter under tre uker ble det fred, med en avtale i Moss den 14. august. Christian Frederik måtte gi fra seg kronen og reise. Norge måtte gå med på en union. Til gjengjeld fikk nordmennene **beholde Grunnloven**, med de endringene som trengtes. Den 4. november var saken avgjort.`,
    { feil: "«Norge ble helt fritt 17. mai 1814.»", rett: "Norge fikk sin egen grunnlov og sitt eget storting. Men fra november samme år var landet i union med Sverige, med felles konge og felles utenrikspolitikk. Helt selvstendig ble Norge i 1905." },
    `Hvorfor feirer vi da 17. mai og ikke 4. november? Fordi det er loven vi feirer. Den svenske kongen likte det dårlig, og i 1820-årene prøvde han å forby festen. I 1829 red soldater inn i folkemengden på Stortorvet i Christiania. Folk fortsatte å feire. I 1870 gikk rundt 1 200 gutter i det første store barnetoget i byen. Jentene fikk vente til 1889.`,
    { gjor: "Klassen er på Eidsvoll. Gå sammen i grupper på fire: en prest, en bonde, en kjøpmann og en offiser. Bli enige om fem regler for hvordan klassen skal styres. Hver regel må ha tre stemmer for å bli med. Hva var dere uenige om? Hvem i klassen hadde ikke noen som talte for seg?", navn: "Skriv klassens grunnlov" }
  ], oppg: [
    { grad: 1, sp: "Sett ord fra teksten der det mangler:\n\nI ____ ble Norge gitt til Sverige. På ____ skrev 112 menn en ____. Den er datert ____. I november gikk Norge i ____ med Sverige.", svar: "Kiel, Eidsvoll, grunnlov, 17. mai 1814, union" },
    { grad: 2, sp: "Se på tidslinja i starten av kapitlet. Hvor mange måneder gikk det omtrent\n\na) fra Kiel til Grunnloven?\n\nb) fra Grunnloven til unionen med Sverige?", svar: "a) rundt 4 måneder, b) rundt 5 og en halv måned" },
    { grad: 3, sp: "Hvorfor er det lurt å dele makten i tre? Forklar med et eksempel på hva som kan gå galt hvis den samme personen lager lovene, styrer og dømmer.", linjer: 4, svar: "For eksempel: En leder kunne lage en lov som sier at det er forbudt å kritisere ham, sende politiet på dem som gjør det, og dømme dem selv. Når makten er delt, kan de andre stoppe det." },
    { grad: 4, sp: "Tegn et skjema med tre spalter: *prest*, *husmann uten jord* og *bondekone*. Skriv for hver av dem hva Grunnloven i 1814 ga, og hva den ikke ga.", svar: "For eksempel: Presten fikk stemme, kunne bli valgt og hadde trykkefrihet. Husmannen kunne ikke dømmes uten lov, men fikk ikke stemme. Bondekona var også vernet av loven, men kunne verken stemme eller bli valgt." },
    { grad: 5, sp: "Var 1814 en seier eller et tap for Norge? Finn to grunner til hvert av svarene, og skriv hva du mener er riktigst.", linjer: 7, svar: "For eksempel, seier: egen grunnlov og storting, og Norge ble regnet som et eget rike. Tap: krigen gikk dårlig, og Norge måtte ha svensk konge. Mange historikere sier at Norge tapte krigen, men vant mye likevel." }
  ] },
  /* ---------- 3C ---------- */
  { navn: "Kampen om stemmeretten og 1905", ferd: ["sf6-stemmerett"], km: "KM14695 KM14684", inn: [
    `Vi kan tenke oss Hanna, lærer i Christiania i 1885. Foran henne sitter tjue gutter. Hun forklarer dem hva Grunnloven sier, hvordan Stortinget virker, og hvorfor det er viktig å stemme. «Hvem stemmer du på, frøken?» spør en av dem. Klassen ler. Alle vet svaret. Guttene kan få stemme en dag. Hun som lærer dem det, kan ikke.`,
    `### Få fikk være med
    Grunnloven sa at makten skulle komme fra folket. Men hvem var *folket*? Se på figuren. Hver rute er 100 innbyggere, også barna. Personene med farge hadde **stemmerett** ved stortingsvalg.`,
    { f: hundre([["1815", 7, "rod"], ["1900", 19, "oransje"], ["1915", 44, "bla"], ["2025", 72, "gronn"]]), t: "Hvor mange av 100 innbyggere som kunne stemme. I 1915 var rundt halvparten av folket barn og unge under 25 år. Hvorfor blir det aldri 100 av 100?" },
    { tab: [["Fra", "Hvem kunne stemme ved stortingsvalg?"], ["1814", "menn over 25 år som var embetsmenn, som eide eller leide jord, eller som hadde hus eller borgerskap i en by"], ["1884", "også menn med nok inntekt"], ["1898", "alle menn over 25 år*"], ["1907", "også kvinner med nok inntekt (eller gift med en mann som hadde det)"], ["1913", "alle kvinner og menn over 25 år*"], ["Nå", "alle norske statsborgere fra det året de fyller 18"]], t: "* Den som fikk fattighjelp, mistet stemmeretten helt til 1919." },
    `### Arbeiderne som ville bli hørt
    I 1848 startet **Marcus Thrane** en forening for arbeidere og husmenn i Drammen. På to år hadde den spredt seg til hele landet, med over 20 000 medlemmer. De skrev et brev til kongen og ba om stemmerett for alle menn, billigere korn og bedre skoler. Nesten 13 000 skrev under. Svaret var nei, og Thrane måtte flere år i fengsel. Men kravene ble ikke glemt.

    I **1884** vant Stortinget en lang strid mot kong Oscar 2., som var konge i både Sverige og Norge. Etter det kan ikke en regjering styre hvis flertallet på Stortinget er imot den. Dette kalles **parlamentarisme**. Samme år ble de første **partiene** dannet, Venstre og Høyre. I **1898** fikk alle menn stemmerett.`,
    { f: F.flyt(["Folket velger Stortinget", "Regjeringen må ha støtte i Stortinget", "Mister den støtten, må den gå av"], { farger: ["bla", "gronn", "rod"], d: -1 }), t: "Parlamentarisme. Hvem har den siste makten i denne kjeden?" },
    `### Gina Krog gir seg ikke
    I desember 1885 startet **Gina Krog** og noen få andre kvinner **Kvinnestemmerettsforeningen**. De holdt møter, skrev i aviser og fikk venner på Stortinget til å fremme forslag. I 1890 ble det første gang debatt om saken i stortingssalen. Den varte i to dager. 44 stemte for og 70 imot.`,
    { rad: [{ f: F.kilde("Kvinnens plass er i hjemmet. Der har hun en gjerning som er like viktig som mannens. Politikk vil bare skape strid i familien.", { slag: "avis", tittel: "Imot, 1890", hvem: "Forkortet og fritt gjengitt etter argumenter i debatten" }), t: "" }, { f: F.kilde("Kvinner betaler skatt og må følge lovene. Da må de også få være med og bestemme over dem. Det handler om rettferd.", { slag: "avis", tittel: "For, 1890", hvem: "Forkortet og fritt gjengitt etter argumenter i debatten" }), t: "" }], t: "Finn en påstand hos hver av dem som kan sjekkes, og en som er en mening." },
    { visste: "**Anna Rogstad** var lærer og hadde vært med fra starten i 1885. I 1911 ble hun den første kvinnen som møtte på Stortinget. Galleriet var fullt av folk som ville se, og stortingspresidenten kalte det en merkedag i landets historie. I 1921 ble **Karen Platou** den første kvinnen som var valgt inn med fast plass.", navn: "Den første på talerstolen" },
    `### 1905: Et ja uten kvinnene
    Unionen med Sverige knirket. Norge hadde mange flere skip på havet enn Sverige og ville ha egne konsulater i utlandet, kontorer som hjelper sjøfolk og kjøpmenn. Kongen sa nei. Den **7. juni 1905** erklærte Stortinget at unionen var slutt. Hærene på begge sider gjorde seg klare. Mange var redde for krig.

    Sverige krevde at folket skulle spørres. 13. august var det **folkeavstemning**. 368 208 menn stemte ja til å gå ut av unionen, og 184 stemte nei.`,
    { f: F.soyler([["Ja", 368208, "gronn"], ["Nei", 184, "rod"]], { d: -1, h: 150, steg: 100000, over: true }), t: "Folkeavstemningen i august 1905. Hvorfor kan du ikke se den røde søylen?" },
    `Kvinnene fikk ikke stemme. Men **Fredrikke Marie Qvam** og foreningene hennes satte i gang likevel. På få uker gikk de fra dør til dør, fra kysten til fjellbygdene, og samlet nesten 280 000 underskrifter fra kvinner som sa ja. Politikerne sa takk. Nå var det vanskeligere å påstå at kvinner ikke brydde seg om landet sitt.

    Norge og Sverige ble enige i byen Karlstad, uten krig. En dansk prins ble valgt til konge og tok navnet **Haakon 7.** Endelig var Norge helt selvstendig.`,
    `### 11. juni 1913
    I 1907 fikk kvinner med nok inntekt stemme. Så, den **11. juni 1913**, vedtok Stortinget at alle kvinner skulle ha stemmerett på samme måte som menn. Ingen stemte imot. Bare noen få land var tidligere ute, blant dem New Zealand (1893), Australia (1902) og Finland (1906). Australia lot likevel ikke de fleste av urfolkene sine stemme før i 1960-årene.`,
    { eks: "Hvorfor vant de som kjempet for stemmerett for kvinner? Slik kan du forklare det med flere årsaker.", los: ["*Folk organiserte seg.* Foreningene holdt på i nesten 30 år og ga seg ikke etter nederlag.", "*De brukte flere måter.* Møter, aviser, brev til politikere og underskrifter.", "*Samfunnet endret seg.* Flere kvinner tok utdanning, tjente egne penger og betalte skatt.", "*Andre viste vei.* Kvinner i New Zealand og Finland stemte alt, og det gikk fint.", "*Avslutt med hva du mener betydde mest.* Skriv «Jeg tror det viktigste var …, fordi …»."], navn: "Forklar med flere årsaker" },
    { feil: "«Alle fikk stemme da Grunnloven kom i 1814.»", rett: "I 1815 kunne bare rundt 7 av 100 innbyggere stemme. Alle menn fikk det i 1898 og alle kvinner i 1913. Aldersgrensa gikk ned fra 25 år til 23 (1920), 21 (1946), 20 (1967) og 18 (1978)." },
    { gjor: "Finn ut om noen i familien din hadde stemmerett i 1900 og i 1915. Spør de eldste du kjenner, eller let i digitalarkivet.no sammen med en voksen. Har familien din røtter i et annet land? Når fikk alle stemme der?", navn: "Familien min og stemmeretten" }
  ], oppg: [
    { grad: 1, sp: "Hvor mange år er det fra\n\na) alle menn fikk stemme, til alle kvinner fikk det?\n\nb) Kvinnestemmerettsforeningen ble startet i 1885, til 1913?", svar: "a) 15 år (1913 − 1898), b) 28 år" },
    { grad: 2, sp: "Bruk tabellen. Hvem av disse kunne stemme ved stortingsvalget i 1900?\n\na) Peder, 40 år, som tjente på en gård\n\nb) Johanne, 45 år, som eide en butikk\n\nc) Lars, 23 år, som var student", svar: "Bare Peder. Johanne var kvinne, og Lars var under 25 år." },
    { grad: 3, sp: "Hvorfor synes nesten ikke nei-søylen i diagrammet fra 1905? Hvilken annen måte kunne du vist tallene på, så leseren forstår hvor få det var?", svar: "Fordi 184 er bitte lite sammenlignet med 368 208. Man kan for eksempel skrive at det var ett nei for hver 2 000. ja, eller tegne ett nei-menneske ved siden av 2 000 prikker." },
    { grad: 4, sp: "Skriv et leserinnlegg fra 1890 der du argumenterer for at kvinner skal få stemme. Svar også på minst ett av argumentene fra motstanderne.", linjer: 7, svar: "Et godt innlegg har et klart krav, minst to grunner (for eksempel skatt, lover og at kvinner er like kloke), og et svar på motstanderne, som at en kvinne kan stemme og likevel ta seg av hjemmet." },
    { grad: 5, sp: "Noen mener at stemmerettsalderen i Norge bør ned til 16 år. Andre vil beholde 18. Finn to grunner for hvert syn. Hva sier historien om aldersgrensa, og hva mener du?", linjer: 8, svar: "For eksempel, for 16: Unge må leve lenge med det som blir bestemt, og grensa er senket fire ganger før. For 18: Da er man myndig og har ansvar for seg selv på andre områder også. Begge syn finnes på Stortinget." }
  ] },
  /* ---------- 3D ---------- */
  { navn: "Hvem bestemmer? Fire måter å styre på", km: "KM14695 KM14684", inn: [
    `Et problem har oppstått: Veien gjennom bygda er ødelagt, og noen må betale for å få den i stand. Hvem bestemmer hva som skal skje? Hva kan *du* gjøre? Svaret kommer an på når og hvor du lever. Her møter du fire mennesker som vil ha den samme veien. De er funnet på, men reglene er ekte.`,
    { rad: [{ f: F.ark("**Tora**, bonde i år 1020\nHvert år møtes de frie mennene på *tinget*. Der kan de snakke om veien og dømme i krangler. Tora er enke og styrer gården sin. Hun kan sende sønnen for å snakke for seg. Trellene på gården får ikke si noe.", { tittel: "Tinget", farge: "oransje" }) }, { f: F.ark("**Peder**, bonde i 1720\nKongen i København bestemmer alt. Peder kan skrive et ærbødig brev og be om hjelp. Svaret kan ta et år. Klager han for høyt og samler folk rundt seg, kan han havne i fengsel, slik Lofthuus gjorde senere.", { tittel: "Enevelde", farge: "lilla" }) }], t: "" },
    { rad: [{ f: F.ark("**Mirela**, 30 år, i et land uten frie valg i dag\nEn leder har styrt i mange år. Det holdes valg, men bare folk han liker, får stille. Mirela skriver på nettet at veipengene er borte. Dagen etter banker politiet på døra.", { tittel: "Diktatur", farge: "rod" }) }, { f: F.ark("**Adam**, 11 år, i Norge i dag\nAdam er for ung til å stemme. Men han tar saken til elevrådet, skriver til avisa og samler underskrifter. Kommunestyret må behandle forslaget. De kan si ja eller nei, og Adam får vite hva de bestemte.", { tittel: "Demokrati", farge: "gronn" }) }], t: "Hvem av de fire har størst sjanse til å få fikset veien? Hvem tar størst risiko?" },
    `### Fire ord for makt
    En måte å styre et land på kalles et **styresett** eller en **styreform**.
    - På **tinget** i vikingtida og middelalderen bestemte frie menn sammen. De mektigste hadde mest å si.
    - I et **enevelde** har kongen eller dronninga all makt, og den går i arv.
    - I et **diktatur** har én person eller en liten gruppe all makt. De som er uenige, blir stoppet med tvang.
    - I et **demokrati** har folket makten. De velger hvem som skal styre, og kan bytte dem ut ved neste valg.`,
    { tab: [["", "Tinget", "Enevelde", "Diktatur", "Demokrati"], ["Hvem har makten?", "frie menn", "kongen", "én leder eller gruppe", "folket"], ["Kan folk bytte ut den som styrer?", "delvis", "nei", "nei", "ja, ved valg"], ["Kan folk kritisere?", "ja, på tinget", "forsiktig", "nei, det er farlig", "ja"], ["Er alle med?", "nei", "nei", "nei", "alle voksne kan stemme"]], t: "Når du sammenligner, må du stille de samme spørsmålene til alle." },
    { regel: "**Et demokrati trenger mer enn valg.** Det trenger også frie aviser, domstoler som ikke styres av politikerne, rett til å si sin mening og vern for dem som er i mindretall.", navn: "Mer enn å telle stemmer" },
    { tenk: "Klassen skal på tur. 17 vil i svømmehallen, og 6 vil på museum. En elev bruker rullestol, og svømmehallen har trapp og ingen heis. Er det nok å telle stemmer?", svar: "Nei. Flertallet bestemmer mye, men kan ikke bestemme at noen skal stenges ute. Et godt demokrati finner en løsning som tar hensyn til mindretallet også, for eksempel en annen svømmehall." },
    `### Direkte eller gjennom andre
    Ordet *demokrati* er gresk og betyr folkestyre. I Aten for 2 500 år siden møttes borgerne på en høyde og stemte selv over sakene. Det kalles **direkte demokrati**. Men kvinner, slavegjorte og innflyttere fikk ikke være med.

    I Norge velger vi folk som skal bestemme for oss, på Stortinget og i kommunestyret. Det kalles **indirekte** eller **representativt demokrati**. Av og til spør vi alle direkte, i en **folkeavstemning**, som i 1905.

    I verden i dag finnes det både demokratier og diktaturer, og mange land er noe midt imellom. Forskere ved et svensk universitet følger med på dette hvert år. De regnet ut at bare rundt en firedel av verdens folk bodde i et demokrati i 2025. Noen land blir friere, andre blir mindre frie. Demokrati er altså noe som må passes på.`,
    `### Du er elleve, og du kan påvirke
    Du kan ikke stemme ennå. Men barn har rett til å bli hørt i saker som gjelder dem. Det står i Grunnloven § 104. Her er noen veier inn:`,
    { f: brikker(["Elevrådet på skolen", "Ungdomsrådet i kommunen", "En organisasjon, for eksempel for miljø, idrett eller barns rettigheter", "Leserinnlegg i avisa eller brev til en politiker", "Innbyggerforslag med underskrifter"], ["bla", "gronn", "turkis", "oransje", "lilla"]), t: "Fem måter å si fra på. Samler man underskrifter fra minst 300 innbyggere i kommunen (eller 2 av 100), må kommunestyret ta stilling til forslaget." },
    { eks: "Elevrådet vil ha tryggere skolevei. Hvordan går de fram?", los: ["**Finn fakta.** De teller bilene ved overgangen i en uke: 214 biler mellom klokka 8 og halv ni på mandag.", "**Finn ut hvem som bestemmer.** Er det en kommunal vei, er det kommunen. Er det en fylkesvei, er det fylket.", "**Lag ett tydelig forslag.** «Vi foreslår en fartshump og bedre lys ved skolen.»", "**Få flere med.** De spør foreldrene, snakker med ungdomsrådet og skriver til avisa.", "**Følg opp.** Sier politikerne nei, spør de hvorfor. Kanskje finnes det en billigere løsning."], navn: "Fra irritasjon til vedtak" },
    { gjor: "Finn én ting på skolen eller der du bor som du vil endre. Finn ut hvem som bestemmer over den. Skriv et forslag på høyst fem setninger: hva som er problemet, hva du foreslår, og hvorfor det hjelper. Send det!", navn: "Påvirk på ordentlig" }
  ], oppg: [
    { grad: 1, sp: "Hvilket styresett passer?\n\na) Kongen har all makt, og sønnen arver den.\n\nb) Alle voksne kan stemme, og avisene kan skrive det de vil.\n\nc) En general har tatt makten og fengsler dem som protesterer.", svar: "a) enevelde, b) demokrati, c) diktatur" },
    { grad: 1, sp: "Hva er forskjellen på direkte og indirekte demokrati?", svar: "I et direkte demokrati stemmer folk over sakene selv. I et indirekte velger de noen som bestemmer for dem." },
    { grad: 2, sp: "Hvem fikk ikke være med på å bestemme\n\na) i Aten for 2 500 år siden?\n\nb) i Norge i 1814?", svar: "a) Kvinner, slavegjorte og innflyttere. b) Kvinner, tjenestefolk, fattige og menn under 25 år." },
    { grad: 3, sp: "En leder sier: «Vi har valg, så vi er et demokrati.» Hvilke tre spørsmål ville du ha stilt for å finne ut om det stemmer?", linjer: 4, svar: "For eksempel: Kan hvem som helst stille til valg? Kan avisene kritisere deg? Er domstolene frie? Hva skjer med dem som er uenige? Gikk du av hvis du tapte?" },
    { grad: 4, sp: "Sammenlign mulighetene til Peder i 1720 og Adam i dag. Skriv to ting som er like, og tre som er ulike.", linjer: 6, svar: "For eksempel, likt: Begge kan skrive et brev, og begge kan få nei. Ulikt: Adam blir ikke straffet for å klage. Han kan bruke avis og elevråd. De som bestemmer over ham, er valgt og kan byttes ut." },
    { grad: 5, sp: "«Det går raskere å bestemme når én person har makten.» Hvorfor velger mange land likevel demokrati? Skriv en tekst med minst tre argumenter, og ta med det som er vanskelig med demokrati.", linjer: 8, svar: "For eksempel: Demokrati tar tid og kan gi krangling. Men flere får sagt fra om feil, folk kan bytte ut dårlige ledere uten vold, og rettighetene er bedre vernet. Når mange har vært med, er det også lettere å godta det som blir bestemt." }
  ] }
  ],
  sam: [
    "Norge og Danmark hadde felles konge fra 1380 til 1814. Fra 1660 var det **enevelde**, og kongen bestemte alt.",
    "I januar 1814 ble Norge gitt til Sverige i **Kieltraktaten**. Nordmennene laget sin egen **grunnlov**, datert 17. mai 1814.",
    "Tre viktige tanker i Grunnloven: Makten kommer fra folket, makten er delt i tre, og alle har rettigheter.",
    "Fra november 1814 til 1905 var Norge i union med Sverige, men med egen grunnlov og eget storting.",
    "Stemmeretten ble utvidet litt etter litt: noen menn i 1814, alle menn i 1898 og alle kvinner i 1913.",
    "Det skjedde fordi folk organiserte seg: Thrane og arbeiderne, Gina Krog og Fredrikke Marie Qvam og mange flere.",
    "I et **diktatur** kan ikke folk bytte ut dem som styrer. I et **demokrati** kan de det, og de kan si hva de mener.",
    "Barn kan ikke stemme, men har rett til å bli hørt og kan påvirke på mange måter."
  ]
},
/* ==================== KAPITTEL 4 ==================== */
{ navn: "Undersøk, nyheter og penger", f: F.chat([["Leo", "Har dere hørt det?? Skolen stenger i morgen!!!"], ["Aisha", "Hvem sier det?"], ["Leo", "Alle"], ["Tuva", "Broren min har sett et bilde av plakaten på døra"], ["Aisha", "Men har noen spurt rektor?"]], { d: -1 }),
  laer: ["Lage en undersøkelse fra spørsmål til ferdig rapport", "Lese diagrammer uten å bli lurt", "Skille mellom fakta, mening og reklame", "Finne ut om en nyhet er til å stole på, og presentere en nyhetssak", "Lage et budsjett og kjenne igjen triksene som skal få deg til å bruke penger"],
  inn: [
    `Klokka 19.42 en søndag begynte det å pipe i mobilene til 6A. Ti minutter senere «visste» hele klassen at skolen skulle være stengt. Noen la bort leksene. Klokka 20.10 skrev Aisha til læreren. Svaret kom fort: «Nei, det er gymsalen som er stengt. Gulvet skal lakkes. Vi ses i morgen!»`,
    `Bildet var ekte. Plakaten var ekte. Men ingen hadde lest hele. Ingen hadde løyet heller. Likevel tok 6A feil, hele gjengen unntatt Aisha, som spurte den som visste.`,
    `I dette kapitlet får du verktøyene til Aisha: hvordan du finner ting ut selv, hvordan du ser hvem som vil deg noe, og hvordan du passer på pengene dine.`,
    { snakk: "Har dere trodd på et rykte som viste seg å være feil? Hva gjorde at det virket sant?" }
  ], del: [
  /* ---------- 4A ---------- */
  { navn: "Spør, tell og vis fram", ferd: ["sf6-undersok"], km: "KM14681", inn: [
    `Rektor på Bjerkelia skole har fått 40 000 kroner til skolegården. Noen lærere tror at elevene vil ha fotballmål. Guttene i 6B er enige. Men er det det *elevene* vil ha? Klasse 6B bestemte seg for å finne det ut på ordentlig. Vi følger dem gjennom fem steg. (Skolen er funnet på, men metoden er ekte.)`,
    { f: F.flyt(["1 Bestem hva du lurer på", "2 Lag gode spørsmål", "3 Samle inn svar", "4 Tell og lag diagram", "5 Fortell hva du fant ut"], { farger: ["lilla", "bla", "turkis", "gronn", "oransje"], d: -1 }), t: "Slik arbeider også forskere, bare med større undersøkelser." },
    `### Steg 1 og 2: Et spørsmål som går an å svare på
    «Hvordan er skolegården?» er for stort. Hva er det egentlig 6B lurer på? De ble enige om dette: *Hva ønsker elevene på skolen seg mest i skolegården?*

    Så skulle de lage spørsmålene. Et godt spørsmål er kort, og alle forstår det på samme måte. Det må heller ikke være **ledende**. Et ledende spørsmål dytter deg mot et bestemt svar.`,
    { tab: [["Dårlig spørsmål", "Hva er galt?", "Bedre"], ["Du vil vel ha nye fotballmål?", "Det er ledende.", "Hva ønsker du deg mest i skolegården?"], ["Er skolegården fin og trygg?", "Det er to spørsmål i ett.", "Føler du deg trygg i skolegården?"], ["Er du ofte ute?", "Hva er «ofte»?", "Hvor mange friminutt er du ute på en vanlig dag?"]], t: "Tre vanlige feil" },
    { tenk: "Hva er galt med dette spørsmålet: «Er du enig i at leksene er altfor vanskelige og kjedelige?» Lag et bedre.", svar: "Det er ledende («er du enig», «altfor»), og det spør om to ting. Bedre: «Hva synes du om leksene i matte?» med svarene for lette, passe og for vanskelige." },
    `### Steg 3: Hvem skal dere spørre?
    På Bjerkelia går det 300 elever. 6B rakk ikke å spørre alle. Da må man ta et **utvalg**, altså noen få som skal svare for resten. Utvalget må ligne på hele gruppa. Spør du bare fotballaget, vinner fotballmålene hver gang.

    6B skrev alle navnene i hver av de tolv klassene på lapper og trakk fem fra hver. Det ble 60 elever. Da hadde alle på skolen omtrent like stor sjanse for å bli med, enten de var seks eller tolv år.`,
    { regel: "- Fortell hva svarene skal brukes til.\n- Det er **frivillig** å svare.\n- La folk være **anonyme**: Ikke skriv navn.\n- Spør aldri om noe som kan gjøre vondt eller er veldig privat.", navn: "Folkeskikk for forskere" },
    `### Steg 4: Tell, og velg riktig diagram
    Slik ble svarene. Klassen skrev dem inn i et regneark og lot maskinen legge sammen:`,
    { rad: [{ f: F.regneark([["Ønske", "Elever"], ["Klatrestativ", "24"], ["Fotballmål", "15"], ["Benker", "12"], ["Bordtennis", "9"], ["Sum", "=SUMMER(B2:B5)"]], { merk: ["B6"] }), t: "Formelen i B6 gir 60." }, { f: F.sektor([["Klatrestativ", 24, "gronn"], ["Fotballmål", 15, "bla"], ["Benker", 12, "oransje"], ["Bordtennis", 9, "lilla"]], { d: -1 }), t: "Hvor stor del hver ting fikk" }], t: "De samme svarene i en tabell og i et sektordiagram" },
    { tab: [["Diagram", "Passer når du vil vise …", "Eksempel"], ["Søyler", "hvem som har mest og minst", "ønsker til skolegården"], ["Sektor", "deler av en helhet", "hvor stor del av klassen som sykler"], ["Linje", "hvordan noe endrer seg over tid", "elevtallet på skolen fra 2015 til i dag"]], t: "Velg diagram etter hva du vil fortelle" },
    { eks: "Klatrestativ fikk 24 av 60 svar. Fotballmål fikk 15. Hvor mange prosent er det, og hvor stor er forskjellen?", los: ["Del antallet på alle som svarte: 24 : 60 = 0,40. Det er 40 prosent.", "Gjør det samme med fotballmål: 15 : 60 = 0,25. Det er 25 prosent.", "Forskjellen mellom to prosenttall måler vi i **prosentpoeng**: 40 − 25 = 15 prosentpoeng.", "*Skriv det med ord:* Fire av ti elever ønsket seg klatrestativ, og én av fire ønsket seg fotballmål."], navn: "Fra antall til prosent" },
    `### Diagrammer som lurer øyet
    To skoler har spurt hvor mange som er fornøyde med skolematen. Begge diagrammene under viser de samme tallene.`,
    { f: toAkser(), t: "Se på tallene til venstre i hvert diagram. Hvilket av dem ville en reklame ha brukt?" },
    `I diagram 2 begynner tallene på 82 i stedet for 0. Da ser 86 ut som fire ganger så mye som 83. Egentlig er forskjellen bare tre prosentpoeng. Se alltid på tallene ved siden av søylene før du ser på hvor høye de er.`,
    `### Steg 5: Fortell alt, også det som gikk galt
    En god **rapport** sier hva du spurte om, hvem som svarte, hva du fant, og hva du er usikker på. 6B skrev:`,
    { f: F.ark("**Hva vi lurte på:** Hva ønsker elevene seg mest i skolegården?\n**Hvem vi spurte:** 60 av 300 elever, fem fra hver klasse, trukket med lapper.\n**Hva vi fant:** 40 prosent ønsker klatrestativ, 25 prosent fotballmål, 20 prosent benker og 15 prosent bordtennis.\n**Hva vi er usikre på:** Elevene fikk velge bare én ting. Tre av de spurte var syke, så vi trakk tre nye.\n**Hva vi foreslår:** Klatrestativ først, og benker hvis det er penger igjen.", { tittel: "Rapport fra 6B", farge: "gronn" }), t: "Finn de fem delene. Hvorfor tror du klassen skrev om dem som var syke?" },
    { feil: "«Undersøkelsen viser at barn i Norge helst vil ha klatrestativ.»", rett: "Nei. Den viser hva elevene på *denne* skolen ønsker. Et utvalg kan bare svare for den gruppa det er trukket fra." },
    `### Andre måter å finne ut ting på
    En **spørreundersøkelse** gir korte svar fra mange. Et **intervju** gir lange svar fra få, og du kan spørre «Hvorfor det?». Du kan også **observere**, altså se og telle selv: Hvor mange bruker ballbingen i storefri? Av og til sier folk én ting og gjør en annen. Da er det lurt å bruke to måter.`,
    { gjor: "Intervju en som er over 60 år, om skoledagen da vedkommende var elleve. Lag fem spørsmål som ikke kan besvares med ja eller nei. Spør om lov til å ta opp eller notere. Skriv etterpå tre ting som er annerledes i dag, og én ting som er lik.", navn: "Intervju med fortida" }
  ], oppg: [
    { grad: 1, sp: "Hvilket diagram passer best?\n\na) temperaturen ute hver dag i januar\n\nb) hvilket kjæledyr elevene i klassen har\n\nc) hvor stor del av lommepengene du sparer", svar: "a) linjediagram, b) søylediagram, c) sektordiagram" },
    { grad: 2, sp: "Gjør spørsmålene bedre:\n\na) Du liker vel sommeren best?\n\nb) Hvor ofte og hvor lenge leser du?\n\nc) Sover du nok?", svar: "For eksempel: a) Hvilken årstid liker du best? b) Hvor mange minutter leste du i går? c) Når la du deg i går, og når sto du opp?" },
    { grad: 3, sp: "En klasse på 25 elever ble spurt om de har søsken på skolen. 8 svarte ja.\n\na) Hvor mange prosent er det?\n\nb) I en annen klasse svarte 9 av 20 ja. Hvor mange prosentpoeng er forskjellen?", svar: "a) 8 : 25 = 0,32 = 32 prosent. b) 9 : 20 = 45 prosent. Forskjellen er 45 − 32 = 13 prosentpoeng." },
    { grad: 4, sp: "En iskremfabrikk skriver: «9 av 10 barn elsker Isbjørn-isen!» Skriv fem spørsmål du ville ha stilt før du trodde på det.", linjer: 5, svar: "For eksempel: Hvor mange barn spurte dere? Hvem var de? Hva var spørsmålet? Fikk de gratis is først? Hva kunne de velge mellom? Hvem betalte for undersøkelsen?" },
    { grad: 5, sp: "Lag din egen undersøkelse på skolen med minst 20 svar. Skriv en rapport med de fem delene fra 6B, og lag diagrammet for hånd eller i et regneark.", linjer: 9, svar: "Sjekk rapporten: Er spørsmålet tydelig og ikke ledende? Har du skrevet hvem som svarte? Starter diagrammet på 0? Har du skrevet hva du er usikker på?" }
  ] },
  /* ---------- 4B ---------- */
  { navn: "Nyheter: fakta, mening og reklame", ferd: ["sf6-nyheter"], km: "KM14687 KM14686", inn: [
    `I august 1835 kunne leserne av New York-avisa *The Sun* lese en utrolig nyhet. En berømt astronom hadde fått en ny kikkert og sett liv på månen! Der gikk det bisonokser og enhjørninger, og små folk med vinger som flaggermus fløy rundt. Saken kom i seks deler, og avisa solgte bedre enn noen gang.

    Ikke et ord var sant. Astronomen fantes, men han hadde aldri sagt noe slikt. Avisa hadde diktet det opp, og den tjente godt på det. Falske nyheter er altså ikke noe nytt. Det nye er hvor fort de sprer seg.`,
    `### Tre ting som ligner på hverandre
    - **Fakta** er noe som kan sjekkes. «Kampen endte 3–1.»
    - En **mening** er det noen synes. «Kampen var kjedelig.» Se etter ord som *bør*, *best*, *altfor* og *dessverre*.
    - **Reklame** vil selge deg noe. «Kjøp drakta i dag og få 20 prosent!»

    Alle tre har rett til å finnes. I et demokrati skal folk få si hva de mener, og butikker skal få fortelle om varene sine. Problemet kommer når du tror at du leser det ene, og så er det egentlig det andre.`,
    { tenk: "Del setningen i to: «Den vakre, nye broen, som kostet 40 millioner, åpnet på lørdag.» Hva er fakta, og hva er mening?", svar: "Fakta: Broen er ny, den kostet 40 millioner og åpnet på lørdag. Mening: at den er vakker." },
    `### Slik er en nyhet bygd
    En **nyhet** forteller hva som har hendt. Den svarer på seks spørsmål: *hvem, hva, hvor, når, hvordan* og *hvorfor*. Det viktigste kommer først, for mange leser bare starten.`,
    `Norske aviser har felles regler for hva som er god presseskikk. De heter **Vær varsom-plakaten**. Der står det blant annet at den som får sterk kritikk, skal få svare med en gang. Gjør avisa feil, skal den rette det og si fra. **Redaktøren** har ansvaret for alt som står der. På sosiale medier er det ofte ingen redaktør. Da er det du som må være det.`,
    { f: avisside(), t: "**1** tittel. **2** bilde med bildetekst. **3** ingress, som sier det viktigste kort. **4** brødtekst med resten. **5** hvem som har skrevet saken, og når. Hvilke av de seks spørsmålene får du svar på her?" },
    { eks: "Er dette en god nyhetssak? «Naboene er rasende. Den nye butikken bråker hele natta!»", los: ["*Se etter de seks spørsmålene.* Hvilken butikk? Hvor er den? Når bråker det? Vi får ikke vite det.", "*Hvem er kilden?* «Naboene». Er det to eller to hundre? En god sak sier hvem som er spurt.", "*Har begge sider fått svare?* Butikken blir kritisert, men får ikke si noe. Da er det bare halve saken.", "*Bedre:* «Fire av naboene til butikken i Elvegata har klaget til kommunen på støy fra varebiler om natta. Butikksjefen sier at varene fra neste uke skal komme etter klokka sju.»"], navn: "Les som en redaktør" },
    `### Samme sak, tre kilder
    En svømmehall skal stenge. Her er tre tekster om det samme:`,
    { rad: [{ f: F.kilde("Svømmehallen stenger 1. februar. Taket må repareres for 12 millioner kroner. Hallen åpner igjen til høsten.", { slag: "nett", tittel: "Informasjon fra kommunen", tenkt: true }) }, { f: F.kilde("Igjen er det barna som må betale! I flere år har politikerne visst om taket uten å gjøre noe. Nå mister 900 barn svømmekurset.", { slag: "avis", tittel: "Skammelig!", hvem: "Leserinnlegg fra en trener", tenkt: true }) }, { f: F.kilde("Hallen er stengt, men sommeren er ikke avlyst! Badelandet har rabatt til alle i kommunen fram til juni.", { slag: "reklame", tittel: "Bad hos oss i stedet", tenkt: true }) }], t: "Hvem skriver, og hva vil de? Hva får du vite bare hos én av dem? Hvem har *valgt bort* noe viktig?" },
    `Ingen av de tre lyver. Men de har valgt ulike ting å fortelle. Kommunen skriver ikke at taket har vært dårlig lenge. Treneren skriver ikke at hallen åpner igjen. Derfor er det lurt å lese mer enn én kilde om saker som betyr noe.`,
    `### Reklame i forkledning
    I Norge skal reklame være **merket**. Se etter ord som «annonse», «reklame», «annonsørinnhold» eller «sponset». Influensere må også merke det når de får betalt eller får ting gratis. Merkingen er ofte liten, og det er ikke tilfeldig: Folk stoler mer på en nyhet eller en venn enn på en annonse.`,
    `### Stopp før du deler
    Av og til deler noen noe som er feil uten å vite det. Andre lager **falske nyheter** med vilje, for å lure folk, tjene penger eller skape uro. Bilder og filmer kan være klippet, tatt et helt annet sted eller laget med **kunstig intelligens** (KI). Du kan ikke alltid se det på bildet. Men du kan spørre:`,
    { f: F.flyt(["Stopp! Les hele saken først.", "Hvem har laget det?", "Hvorfor? Informere, mene, selge eller lure?", "Finnes det samme hos andre jeg stoler på?", "Nå kan du bestemme om du vil dele"], { farger: ["rod", "oransje", "gul", "turkis", "gronn"], d: -1 }), t: "Klassen i starten av kapitlet hoppet over ett av stegene. Hvilket?" },
    { regel: "Får du veldig lyst til å dele noe med en gang, er det en grunn til å vente. Den som vil lure deg, prøver gjerne å gjøre deg sint, redd eller begeistret. Da tenker vi dårligere. Husk også at du må spørre før du deler bilder av andre.", navn: "Magefølelsen" },
    { gjor: "Hold en nyhetssending på tre minutter for klassen. 1. Velg én aktuell sak, og finn den hos to forskjellige kilder. 2. Fortell hva som har hendt, og svar på de seks spørsmålene. 3. Vis ett eksempel på en *mening* om saken, og si hvem som mener det. 4. Fortell hva de to kildene gjorde ulikt, og om det var reklame rundt saken. 5. La klassen stille to spørsmål.", navn: "Nyhetssendingen" }
  ], oppg: [
    { grad: 1, sp: "Skriv F for fakta, M for mening og R for reklame:\n\na) Biblioteket har åpent til klokka 19.\n\nb) Biblioteket burde hatt åpent hele natta.\n\nc) Bli med i bokklubben nå, og få en gratis sekk!\n\nd) Norge har 15 fylker.", svar: "a) F, b) M, c) R, d) F" },
    { grad: 2, sp: "Skriv en tittel og en ingress om noe som hendte på skolen denne uka. Ingressen skal svare på hvem, hva, hvor og når.", linjer: 4, svar: "For eksempel: «6A vant bokkampen. Elevene i 6A leste til sammen 212 bøker i november og vant skolens lesekonkurranse fredag.»" },
    { grad: 3, sp: "Bruk de tre tekstene om svømmehallen. Lag en tabell som viser hvem som skriver, hva de vil, ett faktum og én ting de ikke forteller.", svar: "For eksempel: Kommunen vil informere, taket koster 12 millioner, forteller ikke at det har vært dårlig lenge. Treneren vil få politikerne til å handle, 900 barn går på kurs, forteller ikke at hallen åpner til høsten. Badelandet vil selge billetter, de har rabatt til juni, forteller ikke hva det koster." },
    { grad: 4, sp: "En venn sender deg et bilde av en hai i en gate full av vann og skriver «Dette skjedde i går!!». Skriv svaret ditt. Forklar vennlig hvordan dere kan sjekke det.", linjer: 5, svar: "For eksempel: «Wow! Jeg er litt usikker på om det er ekte. Skal vi søke og se om noen aviser har skrevet om det? Vi kan også søke på selve bildet. Vet du hvem som la det ut først?»" },
    { grad: 5, sp: "Bør en avis få betalt for å skrive om et produkt, hvis den merker det? Drøft saken fra tre sider: leseren, avisa og firmaet.", linjer: 7, svar: "For eksempel: Leseren kan bli lurt hvis merkingen er liten. Avisa trenger penger for å lønne journalister. Firmaet når flere kunder. Mange mener at det er greit når merkingen er tydelig, og andre mener at det gjør at vi stoler mindre på avisa." }
  ] },
  /* ---------- 4C ---------- */
  { navn: "Penger, reklame og press", ferd: ["sf6-okonomi"], km: "KM14691", inn: [
    `Emil fylte tolv og fikk 500 kroner av besteforeldrene. Han skulle spare til sykkel. En uke senere var det 64 kroner igjen. «Jeg har jo ikke kjøpt noe!» sa han til pappa. Da kikket de på kontoen sammen: 59 kroner til mynter i et spill. 45 til godteri. 199 til en genser på salg. 59 til mynter igjen. 74 til is og brus med vennene.

    Emil hadde ikke løyet. Han hadde bare ikke lagt merke til det. Det er akkurat det mange håper på når de vil ha pengene dine.`,
    { tenk: "Regn etter: Stemmer det at Emil hadde 64 kroner igjen? Hvor mye brukte han på spillmynter til sammen?", svar: "59 + 45 + 199 + 59 + 74 = 436. 500 − 436 = 64 kroner, så det stemmer. Spillmyntene kostet 118 kroner." },
    `### Et budsjett er en plan
    **Inntekt** er penger som kommer inn. **Utgift** er penger som går ut. Et **budsjett** er en plan for begge *før* måneden begynner. Etterpå kan du skrive hva som faktisk skjedde. Det kalles et **regnskap**.`,
    { f: F.tabell([["Emil i november", "Budsjett", "Regnskap"], ["Ukepenger (inn)", "240 kr", "240 kr"], ["Hundepass (inn)", "150 kr", "100 kr"], ["Kino med venner (ut)", "130 kr", "130 kr"], ["Snacks (ut)", "40 kr", "75 kr"], ["Sparing til sykkel (ut)", "200 kr", "135 kr"], ["Igjen", "20 kr", "0 kr"]]), t: "Budsjettet er planen, regnskapet er det som skjedde. Hva gikk annerledes enn Emil hadde tenkt?" },
    { eks: "Emil vil kjøpe en brukt sykkel til 1 200 kroner. Han har 135 kroner og vil spare 150 i måneden. Hvor lang tid tar det?", los: ["Finn ut hvor mye som mangler: 1 200 − 135 = 1 065 kroner.", "Del på det han sparer hver måned: 1 065 : 150 = 7,1.", "Etter sju måneder mangler det fortsatt litt, så det tar åtte måneder.", "*Kan det gå raskere?* Passer han hunden to ganger til i måneden for 50 kroner gangen, sparer han 250. Da tar det fem måneder."], navn: "Spare til noe" },
    `### Trenger eller ønsker?
    Mat, varme klær og et sted å bo *trenger* alle. En ny mobil når den gamle virker, er noe man *ønsker* seg. Det er lov å ønske seg ting! Men når pengene er få, må det man trenger, komme først. Familier har også ulikt mye penger, og det sier ingenting om hvem de er. Tenk over det før du spør noen hvorfor de ikke har det nyeste.`,
    `### Triksene
    Reklame er laget av folk som kan mye om hvordan vi tenker. Her er de vanligste triksene deres:`,
    { tab: [["Triks", "Slik høres det ut", "Hva du kan tenke"], ["Hastverk", "«Bare i dag! 3 igjen på lager!»", "Er det sant? Trenger jeg det i morgen også?"], ["Rabatt", "«Før 399, nå 199!»", "Ville jeg ha kjøpt det for 199 hvis det ikke sto noe om 399?"], ["Alle andre", "«Skolegårdens favoritt!»", "Hvem har de spurt?"], ["Kjendis eller influenser", "«Jeg elsker denne kremen, bruk koden min!»", "Får hun betalt for å si det?"], ["Gratis", "«Gratis i 7 dager!»", "Hva skjer på dag åtte?"]], t: "Fem triks og fem motspørsmål" },
    { f: F.kilde("🎁 GRATIS gave! De kule har den alt. Bare 14 minutter igjen! Kjøp to, og SPAR 50 %!", { slag: "reklame", tittel: "GLIMT-flaska: 249 kr", tenkt: true }), t: "Finn minst fire triks i denne annonsen. Hva får du ikke vite om selve flaska?" },
    `### Penger som ikke ser ut som penger
    I mange spill kjøper du mynter eller diamanter først, og bruker dem etterpå. Det er gjort med vilje. «450 mynter» føles ikke som ekte penger. Ofte passer heller ikke pakkene til prisen:`,
    { eks: "En drakt i et spill koster 550 mynter. Du kan kjøpe pakker med 80 mynter for 12 kroner eller 500 mynter for 59 kroner. Hva koster drakta egentlig?", los: ["Én stor pakke gir 500 mynter. Det er 50 for lite.", "Du må kjøpe en liten pakke også: 500 + 80 = 580 mynter.", "Det koster 59 + 12 = 71 kroner.", "Du sitter igjen med 30 mynter som ikke er nok til noe. Da får du lyst til å kjøpe flere. Også det er et triks."], navn: "Regn om til kroner" },
    `Små beløp blir store når de kommer ofte. 29 kroner i uka blir 29 · 52 = 1 508 kroner på et år.`,
    `### Bilder som gjør noe med deg
    Reklame selger ofte en følelse: Kjøp dette, så blir du populær, pen eller tøff. Folk i sosiale medier viser gjerne det aller beste bildet av mange, og noen endrer det etterpå. Sammenligner du en vanlig tirsdag i ditt eget liv med det, er det ikke rart om **selvbildet** får seg en knekk. Selvbildet er hvordan du ser på deg selv.

    Siden 2022 har Norge hatt en lov som sier at reklame der en kropp er endret, skal merkes. Det hjelper litt. Det hjelper enda mer å vite hvordan bildene blir til. Og ingen kropp trenger å godkjennes av en annonse.`,
    { regel: "**Før du kjøper:** 1. Trenger jeg det, eller ønsker jeg det? 2. Har jeg råd? 3. Kan jeg låne det, kjøpe brukt eller fikse det gamle? 4. Vent til i morgen. Vil du ha det fortsatt?", navn: "Fire stopp" },
    { feil: "«Jeg sparte 200 kroner, for genseren var på halv pris!»", rett: "Emil *brukte* 199 kroner på en genser han ikke hadde tenkt å kjøpe. Man sparer bare hvis det er noe man uansett skulle hatt." },
    { visste: "Kjøper du noe på nett, har du vanligvis 14 dagers **angrerett**. Da kan du sende varen tilbake og få pengene igjen. Men for mynter i et spill kan angreretten forsvinne idet du sier ja til å få dem med en gang. Har du kjøpt noe uten lov, si det til en voksen. Det går ofte an å ordne opp.", navn: "Angrer du?" },
    { gjor: "Tell reklame i én time en vanlig ettermiddag: på bussen, i spill, på nett, på klær og i postkassa. Lag en tabell med *hvor*, *hva de selger* og *hvilket triks de bruker*. Sammenlign med en annen. Hvilket triks er vanligst?", navn: "Reklamejakten" }
  ], oppg: [
    { grad: 1, sp: "Inntekt eller utgift?\n\na) ukepenger\n\nb) kinobillett\n\nc) lønn for å klippe plenen\n\nd) abonnement på et spill", svar: "a) inntekt, b) utgift, c) inntekt, d) utgift" },
    { grad: 2, sp: "Lag et budsjett for Sana. Hun får 300 kroner i måneden og 120 kroner for å passe naboens katt. Hun vil bruke 90 kroner på en bursdagsgave, 60 på snacks og spare resten. Hvor mye kan hun spare?", svar: "Inn: 300 + 120 = 420 kroner. Ut: 90 + 60 = 150 kroner. Hun kan spare 420 − 150 = 270 kroner." },
    { grad: 3, sp: "Et spill er gratis, men selger et månedskort til 49 kroner.\n\na) Hva koster det på et år?\n\nb) Hvorfor sier reklamen «bare 49 kroner», og ikke hva det koster i året?", svar: "a) 49 · 12 = 588 kroner. b) Fordi 49 kroner høres lite ut. Hvis de hadde skrevet 588 kroner i året, ville flere ha tenkt seg om." },
    { grad: 4, sp: "Skriv om annonsen for GLIMT-flaska så den bare inneholder ærlig og nyttig informasjon. Finn på det du trenger av fakta om flaska.", linjer: 5, svar: "For eksempel: «Drikkeflaske i stål, 0,5 liter. Holder vannet kaldt i 12 timer. Kan vaskes i oppvaskmaskin. Finnes i tre farger. 249 kroner, to års garanti.»" },
    { grad: 5, sp: "«Reklame rettet mot barn burde være forbudt.» Drøft. Hva sier en forelder, en som lager spill, og du?", linjer: 8, svar: "For eksempel: Forelderen mener at barn lettere blir lurt og at det blir mas hjemme. Spillmakeren sier at reklame gjør at spillet kan være gratis. I Norge finnes det alt regler: Reklame skal ikke oppfordre barn direkte til å kjøpe eller mase på foreldrene." }
  ] }
  ],
  sam: [
    "En **undersøkelse** har fem steg: bestem, spør, samle inn, tell og fortell. Spørsmålene må ikke være ledende.",
    "**Utvalget** må ligne på hele gruppa. Svarene gjelder bare for den gruppa du har trukket fra.",
    "Se på tallene ved siden av søylene. Starter de ikke på 0, kan en liten forskjell se stor ut.",
    "**Fakta** kan sjekkes, en **mening** er det noen synes, og **reklame** vil selge.",
    "En nyhet svarer på hvem, hva, hvor, når, hvordan og hvorfor. Den som får kritikk, skal få svare.",
    "Før du deler: Les alt, finn ut hvem som har laget det og hvorfor, og se om andre skriver det samme.",
    "Et **budsjett** er en plan for inntekter og utgifter. Regn alltid om til kroner.",
    "Hastverk, rabatt, «alle andre», kjendiser og «gratis» er triks. Vent en dag før du bestemmer deg."
  ]
},
/* ==================== KAPITTEL 5 ==================== */
{ navn: "Like mye verdt", f: F.bilde("menneskerett", { navn: ["hender", "jord", "due", "ark"], anim: false }),
  laer: ["Forklare hva likeverd og likestilling er, og hvorfor et demokrati trenger det", "Kjenne igjen fordommer, rasisme og diskriminering", "Lage forslag til hvordan vi kan motarbeide dem", "Fortelle hva menneskerettighetene er, og sammenligne hvordan de blir tatt vare på i ulike land", "Skrive rapport, forslag og drøfting"],
  inn: [
    `På slutten av 1940-årene satt mennesker fra mange land rundt et bord i FN. En lang og grusom krig var slutt. Nå skulle de skrive ned hvilke rettigheter alle i hele verden har. Det første utkastet begynte omtrent slik: *Alle menn er født frie og like.*

    **Hansa Mehta** fra India sa stopp. I hennes eget land hadde kvinner lenge kjempet for å bli regnet med. Skrev de *menn*, ville noen bruke det til å stenge kvinner ute. Andre rundt bordet mente at alle jo forsto at *menn* betydde alle. Mehta ga seg ikke. Til slutt ble det stående: *Alle mennesker.*`,
    `Ett ord. Hvor viktig kan det være? Det skal dette kapitlet handle om.`,
    { snakk: "Kan du komme på andre ord som gjør at noen føler seg utenfor, selv om det ikke er meningen?" }
  ], del: [
  /* ---------- 5A ---------- */
  { navn: "Likeverd og fordommer", ferd: ["sf6-likeverd"], km: "KM14684", inn: [
    `To menn søker den samme jobben. De har like god utdanning, like lang erfaring og like fine søknader. Den ene heter Andreas. Den andre heter Kamran. Hvem tror du blir ringt opp?

    Forskerne Arnfinn Midtbøen og Jon Rogstad ville finne det ut. De lagde 1 800 søknader fra folk som ikke fantes, og sendte dem til 900 ekte jobber. Til hver jobb gikk det to like gode søknader: én med et norsk navn og én med et utenlandsk navn. Resultatet kom i 2012. Hver gang søkerne med norske navn fikk fire intervjuer, fikk de andre bare tre.

    Ingen av sjefene hadde møtt Kamran. De kunne ikke vite noe om ham. De så bare navnet.`,
    `### Tanken og handlingen
    En **fordom** er en mening om noen du ikke kjenner, bare fordi de hører til en gruppe. «Jenter kan ikke reparere sykler.» «Gamle folk forstår ikke data.» Alle har fordommer. Hjernen vår liker å sortere, og den gjør det fort. Problemet starter når vi tror på dem og handler etter dem.

    **Diskriminering** er å behandle noen dårligere uten god grunn, for eksempel på grunn av kjønn, hudfarge, religion, funksjonsnedsettelse, alder eller hvem de er glad i. Det er forbudt i Norge.`,
    { f: F.flyt(["**Fordom:** «Sånne som ham kan man ikke stole på.»", "**Ord:** vitser, rykter og kallenavn", "**Diskriminering:** Han får ikke jobben."], { farger: ["gul", "oransje", "rod"], d: -1 }), t: "Fra tanke til handling. Hvor i kjeden er det lettest å stoppe det?" },
    { f: F.kilde("Alle er like for loven. Intet menneske må utsettes for usaklig eller uforholdsmessig forskjellsbehandling.", { slag: "lov", tittel: "Grunnloven § 98", hvem: "Tatt inn i Grunnloven i 2014" }), t: "«Intet» betyr «ingen». «Usaklig» betyr uten god grunn." },
    `### Likeverd og likestilling
    **Likeverd** betyr at alle mennesker er like mye verdt. **Likestilling** betyr at alle har like rettigheter og like muligheter. Vi er ikke like, men vi er like mye verdt.

    Av og til må folk få *ulik* hjelp for å få *like* muligheter:`,
    { f: likeKasser(), t: "Til venstre får alle det samme. Til høyre får alle det de trenger. Hva er rettferdig?" },
    `En elev som strever med å lese, får lengre tid på prøven. En annen får teksting på filmen fordi hun hører dårlig. Det er ikke diskriminering. Det er **tilpasning**, og grunnen er god. Når du lurer på om noe er diskriminering, så spør: *Blir noen behandlet annerledes? Er det en god grunn? Hjelper det noen inn, eller stenger det noen ute?*`,
    { eks: "Er det diskriminering? En danseskole sier: «Nye elever må være med på en prøvetime først.» En annen sier: «Vi tar ikke inn gutter.»", los: ["*Første skole:* Regelen er lik for alle nye, og grunnen er å finne riktig gruppe. Ingen blir stengt ute på grunn av hvem de er. Det er ikke diskriminering.", "*Andre skole:* Gutter blir stengt ute bare fordi de er gutter. Spør etter en god grunn. «Gutter liker ikke dans» er en fordom, ikke en grunn.", "*Svar:* Den andre regelen ser ut til å være diskriminering."], navn: "Spør etter grunnen" },
    `### Når det får et navn
    **Rasisme** er å behandle eller omtale noen som mindre verdt på grunn av hudfarge, opphav eller kultur. Forskere er enige om at mennesker ikke kan deles i raser der noen er bedre enn andre. Likevel har tanken gjort stor skade, som i slavehandelen.

    Hat mot jøder kalles **antisemittisme**. Det er hundrevis av år gammelt. Under andre verdenskrig ble rundt seks millioner jøder drept av nazistene og dem som hjalp dem. Hat mot samer kalles **samehets**. Også muslimer, romer og andre grupper blir møtt med hat i dag. Hat begynner sjelden med vold. Det begynner med ord som får lov til å bli stående.`,
    `### Det har forandret seg
    I 1933 var bare to av hundre på Stortinget kvinner. I dag er det rundt fire av ti. Men det går ikke alltid oppover:`,
    { f: F.soyler([["1933", 2, "lilla"], ["1961", 9, "lilla"], ["1981", 26, "lilla"], ["2001", 36, "lilla"], ["2021", 45, "lilla"], ["2025", 41, "lilla"]], { over: true, steg: 10, d: -1 }), t: "Prosent kvinner på Stortinget etter noen av valgene (kilde: Stortinget og SSB). Når økte det mest?" },
    { tab: [["År", "Hva skjedde i Norge?"], ["1972", "Det ble ikke lenger straffbart for menn å være sammen med menn."], ["1978", "Likestillingsloven kom. Man kan ikke avvise en søker fordi hun er kvinne."], ["1981", "Norge fikk en kvinnelig statsminister for første gang."], ["2009", "To kvinner eller to menn kan gifte seg med hverandre."], ["2025", "Kvinner tjente i gjennomsnitt 88 kroner for hver hundrelapp menn tjente (SSB)."]], t: "Steg på veien" },
    `Hvorfor tjener kvinner fortsatt mindre? Mye av forklaringen er at kvinner og menn ofte har ulike yrker, og at det er flest menn i de best betalte jobbene. Folk er uenige om hva som bør gjøres med det, og om hvor mye staten skal blande seg inn.`,
    `### Hvorfor demokratiet trenger likeverd
    Tenk deg et klasseråd der fire elever aldri tør å si noe, fordi de andre ler. Klassen stemmer, og alt ser riktig ut. Men fire stemmer mangler, og kanskje den beste ideen også. Slik er det i et land også. Blir en gruppe møtt med hat hver gang de sier noe, slutter de til slutt å snakke. Da er det ikke lenger *folket* som bestemmer.`,
    `### Hva hjelper?
    Forskere har funnet ut noe som er ganske enkelt: Fordommer blir svakere når folk blir kjent med hverandre og gjør noe *sammen*, som å spille på samme lag eller lage en forestilling. Regler hjelper også, og voksne som sier tydelig fra.`,
    { regel: "**Lytt** til den det gjelder. **Si fra** hvis det er trygt: «Det der var ikke greit.» **Støtt** etterpå: «Jeg så det. Går det bra?» **Hent en voksen** når det er alvorlig eller fortsetter.", navn: "Fire ting du kan gjøre" },
    { feil: "«Det var jo bare en spøk! Du må tåle litt.»", rett: "Det er den som blir truffet, som kjenner om det gjør vondt. En spøk er morsom for alle. Er den ikke det, kan du si: «Unnskyld. Jeg tenkte meg ikke om.»" },
    `Opplever du selv noe slikt, er det aldri din skyld. Snakk med en voksen du stoler på, en lærer eller helsesykepleieren. Du kan også ringe eller chatte med **Alarmtelefonen for barn og unge, 116 111**. Den er gratis og åpen hele døgnet.`,
    { gjor: "Gå sammen i grupper på tre. Velg ett sted: garderoben, storefri, idrettslaget eller en gruppechat. 1. Hvilke fordommer kan dukke opp her? 2. Hvem kan bli stengt ute? 3. Lag *ett* forslag som kan prøves i to uker. 4. Hvordan skal dere finne ut om det virket? Legg det fram for klassen, og prøv det beste forslaget.", navn: "Forslag som kan prøves" }
  ], oppg: [
    { grad: 1, sp: "Fordom, diskriminering eller tilpasning?\n\na) «Alle gutter er bråkete.»\n\nb) Trappa får en rampe, så Oda kommer inn med rullestolen.\n\nc) En familie får ikke leie leilighet fordi de har et utenlandsk navn.", svar: "a) fordom, b) tilpasning, c) diskriminering" },
    { grad: 2, sp: "Forklar forskjellen på likeverd og likestilling med dine egne ord. Gi ett eksempel på hver.", linjer: 4, svar: "For eksempel: Likeverd er at alle er like mye verdt, både kongen og en baby. Likestilling er at alle har like muligheter, for eksempel at både jenter og gutter kan bli brannfolk." },
    { grad: 3, sp: "Hvorfor sendte forskerne to like gode søknader til hver jobb, og ikke bare én med utenlandsk navn?", linjer: 3, svar: "Fordi de måtte ha noe å sammenligne med. Når alt er likt unntatt navnet, må det være navnet som gjør forskjellen." },
    { grad: 4, sp: "Bruk diagrammet over kvinner på Stortinget.\n\na) Hvor mange prosentpoeng gikk andelen opp fra 1961 til 1981?\n\nb) Hva skjedde fra 2021 til 2025?\n\nc) Hvorfor kan det være viktig at både kvinner og menn sitter på Stortinget?", linjer: 4, svar: "a) 26 − 9 = 17 prosentpoeng. b) Den gikk ned fra 45 til 41, altså 4 prosentpoeng. c) For eksempel: Folk med ulike erfaringer ser ulike problemer, og flere kjenner seg igjen i dem som bestemmer." },
    { grad: 5, sp: "Noen mener at arbeidsgivere bør få søknader *uten navn*, så alle vurderes likt. Hva kan være bra med det, og hva kan være vanskelig? Hva ville du ha gjort som sjef?", linjer: 7, svar: "For eksempel: Bra fordi navnet ikke kan påvirke hvem som får intervju. Vanskelig fordi sjefen møter personen på intervjuet uansett, og fordi utdanning og språk kan røpe mye. Man kan også bestemme spørsmålene på forhånd og være flere som velger." }
  ] },
  /* ---------- 5B ---------- */
  { navn: "Menneskerettigheter i verden", ferd: ["sf6-menneskerett"], km: "KM14689", inn: [
    `Den 16. juni 1976 gikk tusenvis av skoleelever ut i gatene i Soweto i Sør-Afrika. Mange var ikke stort eldre enn deg. Staten hadde bestemt at svarte elever skulle ha halvparten av fagene på *afrikaans*, språket til dem som styrte. Mange av elevene, og mange av lærerne, kunne det dårlig. Politiet skjøt mot barna, og mange ble drept. Bilder fra den dagen gikk verden rundt. I dag er 16. juni en fridag i Sør-Afrika, til minne om dem.

    Hvilke rettigheter hadde elevene egentlig? Og hvem skulle passe på dem, når det var staten selv som brøt dem?`,
    `### Rettigheter du er født med
    **Menneskerettigheter** er rettigheter du har fordi du er et menneske. Du trenger ikke gjøre deg fortjent til dem, og ingen kan ta dem fra deg. De gjelder i alle land, også når de blir brutt.

    **FN** er en organisasjon der nesten alle verdens land er med. Den ble laget i 1945, etter andre verdenskrig. Den **10. desember 1948** vedtok FN **Verdenserklæringen om menneskerettigheter**. 48 land stemte for, 8 lot være å stemme, og ingen stemte imot. Her er noen av de 30 punktene, som kalles *artikler*:`,
    { tab: [["Artikkel", "Hva den handler om", "Hva det kan bety"], ["1", "Alle er født frie og like mye verdt", "Ingen gruppe er bedre enn en annen"], ["10", "Rettssikkerhet", "Du får forklare deg for en dommer som ikke tar parti"], ["12", "Privatliv", "Ingen skal lese brevene dine uten grunn"], ["14", "Asyl", "Den som er i fare, kan be om beskyttelse i et annet land"], ["18", "Trosfrihet", "Du kan tro på det du vil, bytte tro eller ikke tro"], ["19", "Ytringsfrihet", "Du kan si og skrive hva du mener"], ["26", "Utdanning", "Du får gå på skole, og grunnskolen er gratis"]], t: "Sju av de tretti artiklene, med våre egne ord" },
    { tenk: "Hvilke av rettighetene i tabellen ble brutt i Soweto i 1976?", svar: "For eksempel artikkel 1 (de ble behandlet som mindre verdt), artikkel 19 (de ble skutt på da de sa hva de mente) og artikkel 26 (skolen var dårligere og på et språk de ikke kunne)." },
    `### Barn har egne rettigheter
    I 1989 vedtok FN **Barnekonvensjonen**. Alle FN-landene unntatt USA har bundet seg til den. Norge gjorde det i 1991. Fire tanker går igjen:
    - Ingen barn skal diskrimineres.
    - De voksne skal tenke på hva som er best for barnet.
    - Barn har rett til liv og til å utvikle seg.
    - Barn har rett til å si hva de mener og bli hørt.

    I 1981 fikk Norge verdens første **barneombud**. Barneombudet skal passe på at staten og kommunene følger reglene, og si høyt ifra når de ikke gjør det.`,
    { les: "Gutten som ikke ville tilbake til vevstolen", tekst: `Iqbal Masih ble født i Pakistan i 1983. Familien var fattig og lånte penger av en mann som eide et teppeverksted. For å betale måtte Iqbal arbeide der fra han var omtrent fire år. Dagene var lange, og gjelda bare vokste.

    Da han var rundt ti, hørte han på et møte at slikt arbeid var forbudt. Han kom seg fri, begynte på skole og leste så fort at han hoppet over trinn. Så begynte han å snakke, i Pakistan, i Sverige og i USA. Han fortalte om barna som fortsatt satt ved vevstolene, og hjalp mange av dem ut.

    I april 1995 ble Iqbal skutt og drept hjemme i Pakistan. Han var tolv år. Ingen har funnet helt ut av hvorfor. Men historien hans fikk folk i mange land til å spørre: Hvem har laget teppet mitt?`, av: "Iqbal Masih (1983–1995)" },
    { f: F.utvikling([[2000, 246], [2004, 222], [2008, 215], [2012, 168], [2016, 152], [2020, 160], [2024, 138]], { enhet: "", farge: "oransje", d: -1 }), t: "Barn i verden som må arbeide så mye eller så farlig at det kan skade dem, i millioner (kilde: ILO og UNICEF). Når gikk det feil vei?" },
    `### Hvem passer på?
    Det er **staten** som har ansvaret for at rettighetene blir holdt. Men hvem passer på staten? Frie domstoler gjør det. Frie aviser gjør det, og derfor er **pressefrihet** så viktig. Det gjør også organisasjoner og vanlige folk som sier fra. I Europa kan man til slutt klage til en egen domstol i Strasbourg.`,
    { f: F.flyt(["En rettighet blir brutt", "Klage til dem som har gjort det", "Domstolene i landet", "Menneskerettsdomstolen i Strasbourg"], { farger: ["rod", "oransje", "bla", "gronn"], d: -1 }), t: "Klageveien i Europa. Også Norge har tapt saker i Strasbourg." },
    `### Kampen mot apartheid
    I Sør-Afrika hadde staten fra 1948 et system som het **apartheid**. Det betyr «å være atskilt». Folk ble sortert etter hudfarge. Loven bestemte hvor du kunne bo, hvilken skole du kunne gå på, og hvem du kunne gifte deg med. De fleste i landet var svarte, men de fikk ikke stemme ved valgene til parlamentet.

    Mange kjempet imot, både svarte og hvite. **Nelson Mandela** satt 27 år i fengsel. Folk i andre land lot være å kjøpe varer fra Sør-Afrika. Det kalles **boikott**. Til slutt ga staten etter. I april 1994 sto folk i kilometerlange køer for å stemme for første gang, og Mandela ble president.`,
    `### Det skjer også her
    Det er lett å tro at slikt bare skjer langt borte. Men i mer enn hundre år skulle samiske og kvenske barn i Norge bare snakke norsk på skolen. Mange mistet språket sitt og skammet seg over hvem de var. I november 2024 ba Stortinget om unnskyldning. I dag har samiske barn rett til å lære samisk på skolen.`,
    { tab: [["Spørsmål", "Norge 1950", "Sør-Afrika 1970", "Afghanistan 2026", "Norge 2026"], ["Kan alle voksne stemme ved frie valg?", "ja", "nei, nesten bare hvite", "nei, ingen valg", "ja, statsborgere"], ["Får alle barn gå på skole?", "nesten alle", "ja, men skolene var delt og ulike", "nei, jenter må slutte etter sjette trinn", "ja"], ["Kan avisene kritisere lederne?", "ja", "delvis, mye ble forbudt", "nei, det er farlig", "ja"], ["Får alle bruke språket sitt på skolen?", "nei, ikke samer og kvener", "bare de første årene", "delvis", "delvis, ikke alle får tilbudet"]], t: "Samme spørsmål, fire tider og steder. Hvilken forskjell synes du er viktigst?" },
    { eks: "Hvordan sammenligner jeg to land på en rettferdig måte?", los: ["*Velg noen få spørsmål, og still de samme til begge.* For eksempel: Kan folk kritisere lederne? Får alle barn gå på skole?", "*Bruk tall og kilder med år.* Ting forandrer seg, og fort.", "*Se etter både det som er bra og det som er dårlig, i begge land.*", "*Skill mellom landet og folkene.* I Afghanistan er det lederne som har stengt jentene ute av skolen. Mange afghanske familier er imot, og noen holder hemmelig skole hjemme.", "*Avslutt med hva som er likt, hva som er ulikt, og hva du er usikker på.*"], navn: "Sammenlign land" },
    { feil: "«I land der menneskerettighetene blir brutt, har ikke folk noen rettigheter.»", rett: "De *har* rettighetene. De får dem bare ikke oppfylt. Det er derfor andre kan si fra og kreve at det endrer seg." },
    { gjor: "Velg én artikkel fra tabellen. Finn ett eksempel fra nyhetene denne måneden der den blir tatt vare på, og ett der den blir brutt. Bruk to kilder på hvert. Lag en plakat med kart, og heng den ved siden av plakatene til de andre. Ser dere et mønster?", navn: "Rettighetsveggen" }
  ], oppg: [
    { grad: 1, sp: "Hvilken rettighet handler det om?\n\na) Mina skriver et innlegg der hun er uenig med statsministeren.\n\nb) Yusuf bytter religion.\n\nc) En jente på flukt ber om beskyttelse.\n\nd) En som er mistenkt for tyveri, får en advokat.", svar: "a) ytringsfrihet, b) trosfrihet, c) asyl, d) rettssikkerhet" },
    { grad: 2, sp: "Når kom Verdenserklæringen, og hvorfor kom den akkurat da?", svar: "10. desember 1948. Andre verdenskrig var nettopp slutt, og landene ville hindre at noe så grusomt skulle skje igjen." },
    { grad: 3, sp: "Bruk grafen om barnearbeid.\n\na) Hvor mange færre barn arbeidet i 2024 enn i 2000?\n\nb) Hva skjedde mellom 2016 og 2020?\n\nc) Hva kan være grunner til at barn må arbeide?", linjer: 4, svar: "a) 246 − 138 = 108 millioner færre. b) Tallet gikk opp fra 152 til 160 millioner. c) For eksempel fattigdom, krig, gjeld, at skolen koster penger eller er for langt unna." },
    { grad: 4, sp: "Folk i mange land lot være å kjøpe varer fra Sør-Afrika. Skriv ett argument for en slik boikott og ett imot. Hva tror du virker best for å få et land til å endre seg?", linjer: 6, svar: "For eksempel, for: Lederne merker det når landet taper penger, og folk som kjemper, føler seg ikke alene. Imot: Vanlige arbeidere kan miste jobben. Mange historikere mener at presset både innenfra og utenfra var viktig." },
    { grad: 5, sp: "Velg to av kolonnene i tabellen med fire tider og steder. Sammenlign dem i en tekst på minst åtte setninger. Bruk minst tre av spørsmålene.", linjer: 9, svar: "Sjekk teksten: Har du stilt de samme spørsmålene til begge? Har du skrevet både hva som er likt og hva som er ulikt? Har du skrevet årstall? Har du skilt mellom lederne og folket?" }
  ] },
  /* ---------- 5C ---------- */
  { navn: "Skriv om samfunnet", ferd: ["sf6-skriv"], km: "KM14681 KM14684 KM14687 KM14689", inn: [
    `Hansa Mehta endret ett ord. Lofthuus samlet underskrifter. Gina Krog skrev i avisene. 6B lagde en rapport til rektor. De som får til endringer, har ofte én ting felles: De kan si det de mener, så andre forstår det. Nå er det din tur.`,
    { f: F.flyt(["**Les** oppgaven to ganger", "**Tenk**, og skriv stikkord", "**Skriv** uten å stoppe for mye", "**Sjekk** og gjør det bedre"], { farger: ["bla", "lilla", "gronn", "oransje"], d: -1 }), t: "Fire steg. Hvilket hopper du vanligvis over?" },
    `### Fire slags tekster
    Hva du skal skrive, kommer an på hva du vil.`,
    { tab: [["Tekst", "Når?", "Hva må være med?", "Nyttige ord"], ["Rapport", "Du har undersøkt noe", "spørsmål, hvem som svarte, resultat med tall, hva du er usikker på", "«Vi spurte …» «Resultatet viser …»"], ["Nyhet", "Noe har hendt", "hvem, hva, hvor, når, hvordan, hvorfor", "«ifølge …» «sier …»"], ["Forslag", "Du vil endre noe", "problemet, forslaget, hvorfor det hjelper", "«Jeg foreslår … fordi …»"], ["Drøfting", "Noe har flere sider", "for, imot, hva du mener", "«På den ene siden …» «På den andre siden …»"]], t: "Velg riktig tekst" },
    `### Vet eller mener?
    Leseren må kunne se hva som er fakta, og hva som er din mening. «12 av 24 svarte ja» er noe du **vet**. «Jeg synes det er mange» er noe du **mener**. Begge deler er bra. De må bare ikke blandes sammen.`,
    `### Gi en grunn
    «Det er dumt» overbeviser ingen. Skriv *fordi*, og gjerne et *for eksempel* etterpå:`,
    { tab: [["Svakt", "Sterkt"], ["Mobilforbudet er teit.", "Jeg er imot mobilforbudet, fordi noen trenger mobilen til å oversette ord."], ["Alle vet at folk liker det.", "I vår klasse svarte 18 av 25 at de liker det."], ["Det er synd på dem.", "De mister skoletid, og det bryter med retten til utdanning."]], t: "Hva har de sterke setningene som de svake mangler?" },
    { regel: "**Påstand:** Hva mener du?\n\n**Grunn:** Hvorfor? («fordi …»)\n\n**Eksempel:** Når har det skjedd, eller hvilket tall viser det?\n\n**Motsvar:** Hva ville en som er uenig ha sagt, og hva svarer du?", navn: "Argumentet på fire bein" },
    { eks: "Et firma vil gi skolen gratis baller hvis det får henge opp en stor reklame i gymsalen. Skriv en kort drøfting.", los: ["**Start med saken.** «Et firma tilbyr skolen gratis baller mot at det får ha reklame i gymsalen. Bør skolen si ja?»", "**Den ene siden.** «På den ene siden får vi nye baller, og skolen kan bruke pengene på noe annet, for eksempel bøker.»", "**Den andre siden.** «På den andre siden må elevene se reklamen i hver gymtime. De kan ikke velge den bort. Noen har heller ikke råd til det firmaet selger.»", "**Hva du mener, med grunn.** «Jeg mener at skolen bør si nei, fordi elevene må være på skolen. Da bør det være et sted uten reklame.»", "**Sjekk.** Er begge sider med? Har meningen en grunn? Har jeg vært høflig mot dem som er uenige?"], navn: "Bygg en drøfting" },
    `### Skriv om vonde ting med respekt
    Når du skriver om diskriminering, krig eller fattigdom, skriver du om ekte mennesker. Spør deg selv: *Ville jeg ha lest dette høyt for en som har opplevd det?* Skriv «mennesker som ble gjort til slaver» heller enn bare «slaver». Bruk aldri navn på folk du kjenner uten å spørre dem.`,
    `### Sjekk til slutt
    Les teksten høyt. Der du snubler, vil leseren også snuble. Gå så gjennom listen:
    - Har jeg svart på det oppgaven spør om?
    - Har jeg gitt minst én grunn?
    - Ser leseren hva jeg vet, og hva jeg mener?
    - Har jeg skrevet hvor tallene kommer fra?
    - Er begge sider med, hvis det er en drøfting?`,
    { feil: "«Jeg må velge side med en gang, ellers er teksten dårlig.»", rett: "Mange gode tekster ender med «Jeg er ikke helt sikker, men …». Det viktige er at du viser hvordan du har tenkt." },
    { gjor: "Lag et samfunnsmagasin sammen i klassen, på papir eller digitalt. Alle bidrar med minst én tekst: en rapport fra en undersøkelse, en nyhet, et portrett av en person fra historien, et kart med forklaring, et leserinnlegg eller en drøfting. Velg en redaktør som passer på at fakta er sjekket. Gi bladet til biblioteket, en annen klasse eller et eldresenter.", navn: "Klassens samfunnsmagasin" }
  ], oppg: [
    { grad: 1, sp: "Skriv V for noe skribenten *vet*, og M for noe skribenten *mener*:\n\na) Kvinner fikk full stemmerett i 1913.\n\nb) Det var altfor sent.\n\nc) 6 av 10 i klassen går til skolen.\n\nd) Flere burde gå.", svar: "a) V, b) M, c) V, d) M" },
    { grad: 2, sp: "Gjør setningene sterkere:\n\na) Leksefri er best.\n\nb) Det er for lite å gjøre i friminuttet.", linjer: 4, svar: "For eksempel: a) Jeg ønsker leksefri på fredager, fordi mange er på trening og kommer sent hjem. b) Vi trenger flere baller, for i går delte 60 elever på én." },
    { grad: 3, sp: "Skriv et forslag til kommunen om noe som kan gjøre det lettere for alle å være med på fritida. Bruk påstand, grunn, eksempel og motsvar.", linjer: 7, svar: "For eksempel: Kommunen bør låne ut skiutstyr gratis, fordi utstyr er dyrt. I klassen min ble to hjemme på skidagen. Noen vil si at det koster for mye, men brukt utstyr kan samles inn." },
    { grad: 4, sp: "Skriv en nyhetssak på minst seks setninger om en hendelse fra dette skoleåret *eller* fra historien, for eksempel 11. juni 1913. Husk tittel, ingress og minst én kilde.", linjer: 9, svar: "Sjekk saken: Sier tittelen hva som har hendt? Svarer ingressen på hvem, hva, hvor og når? Er du nøytral, uten egne meninger? Har du skrevet hvem som er kilden?" },
    { grad: 5, sp: "«I Norge er alle like mye verdt, så vi trenger ikke å snakke mer om diskriminering.» Drøft påstanden. Bruk minst to fakta fra kapitlet.", linjer: 9, svar: "For eksempel: Loven sier at alle er like for loven, og mye er blitt bedre, som at alle kan stemme og gifte seg med den de elsker. På den andre siden viste forsøket fra 2012 at navnet kunne avgjøre hvem som fikk komme på intervju. Likeverd er noe vi må passe på hele tiden." }
  ] }
  ],
  sam: [
    "**Likeverd** betyr at alle er like mye verdt. **Likestilling** betyr like rettigheter og muligheter.",
    "En **fordom** er en mening om noen du ikke kjenner. **Diskriminering** er å behandle noen dårligere uten god grunn, og det er forbudt.",
    "Tilpasning er ikke diskriminering. Den hjelper folk inn.",
    "Et demokrati trenger at alle tør å si hva de mener. Lytt, si fra, støtt og hent en voksen.",
    "**Menneskerettighetene** gjelder alle, alltid. FN vedtok Verdenserklæringen 10. desember 1948 og Barnekonvensjonen i 1989.",
    "**Staten** har ansvaret for rettighetene. Domstoler, frie aviser og folk som sier fra, passer på.",
    "Når du sammenligner land, stiller du de samme spørsmålene til alle og skiller mellom lederne og folket.",
    "En god tekst skiller mellom det du vet og det du mener, og gir alltid en grunn.",
    "Opplever du noe vondt, er det aldri din skyld. Alarmtelefonen for barn og unge: **116 111**."
  ]
}
]];
}
