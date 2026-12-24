/* Norsk 9, kapittel 6: Det avisene visste (s9-nyhet, l9-digital + s9-digitalt, l9-sammensatt, s9-sammensatt). Avisnotisen, fotografiet og julekortet er laget for boka. Reglene for pressen er hentet fra Vær varsom-plakaten (4.4 og 4.14, presse.no). */
{
const { nn, r9, c9, p9, t9, ark9, aapner9, merk9, boks9, brev9, bevis9, avis9, chat9, ROD9, BLA9, GRO9, OKR9, GRA9, LIL9, SV9, ARK9, GUL9, BLEKK9, SERIF9 } = BOKER["norsk-9"].v;
const S1 = "#e9dcc0", S2 = "#cdb990", S3 = "#a48a60", S4 = "#6f5a3c", S5 = "#3d3022";
// Fotografiet av Peder: helfigur på trappa, i hans egen høyde. Blyanten bak øret er med vilje liten
const foto = () => ark9(440, 560, r9(0, 0, 440, 560, "#f6efe0", 3, `stroke="#cdbd9a" stroke-width="2"`) + r9(24, 24, 392, 490, S2)
  + Array.from({ length: 9 }, (_, i) => r9(24 + i * 43.5, 24, 1.6, 400, S3)).join("") + r9(142, 46, 160, 378, S4) + r9(154, 58, 136, 366, "#836b49") + p9("M222 58V424M154 176H290M154 300H290", "none", S4, 4) + c9(276, 250, 6, S2)
  + r9(90, 424, 264, 34, S1, 2) + r9(56, 458, 332, 56, "#dccba4", 2) + p9("M90 458H354", "none", S3, 3)
  + p9("M178 330H262L268 384H226L221 352L216 384H172Z", S5, S5, 2)
  + p9("M170 380H216V416H226Q228 432 212 432H146Q142 412 170 406Z", "#2a211a", S5, 2) + p9("M270 380H224V416H222Q220 432 236 432H302Q304 412 270 406Z", "#2a211a", S5, 2) + p9("M176 392H212M230 392H264", "none", "#6d5d49", 2)
  + p9("M168 236Q172 206 204 202H236Q268 206 272 236L280 338H160Z", "#54442f", S5, 2.5) + p9("M172 238Q146 280 152 330", "none", "#54442f", 24) + p9("M268 238Q294 280 288 330", "none", "#54442f", 24) + c9(152, 342, 11, S1) + c9(288, 342, 11, S1)
  + [228, 256, 284, 312].map(y => c9(222, y, 3.6, S2)).join("") + p9("M186 206L268 318", "none", "#2f251a", 7) + r9(248, 304, 52, 42, "#6b5333", 4, `stroke="${S5}" stroke-width="2.5"`) + p9("M248 318H300", "none", S5, 2.5)
  + r9(208, 184, 26, 24, S1) + p9("M190 146Q188 194 221 198Q254 194 252 146Z", S1, S4, 1.6) + p9("M252 156Q264 152 262 168Q260 178 251 176", S1, S4, 1.6)
  + p9("M184 148Q184 112 221 110Q258 112 258 148Z", "#46382a", S5, 2) + p9("M180 149Q200 138 238 146Q214 156 180 153Z", "#2a211a", S5, 2)
  + c9(207, 164, 2.9, S5) + c9(234, 164, 2.9, S5) + p9("M221 166L218 175H222", "none", S4, 1.8) + p9("M211 184Q221 187 231 183", "none", S4, 2.2)
  + p9("M247 151L272 142", "none", "#b98f3c", 4.4) + p9("M272 142L277 140.2", "none", S5, 3)
  + t9(220, 540, "Gråvær, november 1911", { s: 18, f: "#4b3e2c", font: SERIF9, kurs: true }), "Et gammelt fotografi i helfigur. En gutt på rundt tolv år står på en trapp foran en dør og ser rett i kameraet. Han har skyggelue, en lang jakke med fire knapper, veske over skulderen, svært store støvler og en kort blyant bak øret.", 300);
const rute = (x, y, nr, navn, inni) => `<g transform="translate(${x} ${y})"><svg width="300" height="168" viewBox="0 0 300 168">${r9(0, 0, 300, 168, "#26344f")}${inni}</svg>${r9(0, 0, 300, 168, "none", 0, `stroke="var(--ink)" stroke-width="3"`)}${c9(18, 18, 13, "#fff")}${t9(18, 24, nr, { s: 18, f: "#24211d", v: 700 })}${t9(150, 194, navn, { s: 19 })}</g>`;
const regn = p9("M30 20L10 50M90 8L70 38M150 24L130 54M210 6L190 36M270 22L250 52M60 70L40 100M240 74L220 104M286 96L270 122", "none", "#8fa2c2", 2);
const storyboard = () => ark9(640, 420, rute(8, 4, 1, "Totalbilde", p9("M0 168V128Q80 84 160 112Q230 88 300 120V168Z", "#131c2e") + r9(196, 78, 40, 30, "#0d1422") + p9("M190 80L216 60L242 80Z", "#0d1422") + r9(210, 86, 12, 12, GUL9) + r9(52, 92, 26, 18, "#0d1422") + r9(60, 97, 7, 7, GUL9) + p9("M0 150Q40 138 80 150T160 150T240 150T320 150", "none", "#8fa2c2", 3) + regn)
  + rute(332, 4, 2, "Helfigur", p9("M0 140H300V168H0Z", "#131c2e") + `<g transform="translate(150 0) rotate(10 0 140)">${p9("M-18 60H18L24 112H-24Z", "#6b5333")}${c9(0, 44, 13, "#d9b48c")}${p9("M-15 42Q-14 28 0 28T15 42Z", "#2a211a")}${p9("M-12 110L-20 138H-4L-2 112ZM4 110L10 138H28L16 110Z", "#0d1422")}${p9("M16 70L40 92", "none", "#6b5333", 9)}</g>` + c9(204, 98, 9, GUL9) + c9(204, 98, 22, GUL9, `opacity=".25"`) + regn)
  + rute(8, 216, 3, "Nærbilde", r9(0, 0, 300, 168, "#1b2740") + p9("M88 168V70Q92 22 150 20T212 70V168Z", "#d9b48c") + p9("M78 66Q84 0 150 0T222 66Q150 40 78 66Z", "#2a211a") + c9(128, 90, 6, "#24211d") + c9(174, 90, 6, "#24211d") + p9("M150 96L145 116H154M134 138Q150 134 168 139", "none", "#8a6440", 3) + p9("M212 80Q240 100 240 168H212Z", GUL9, "", 0, `opacity=".45"`))
  + rute(332, 216, 4, "Ultranært", r9(0, 0, 300, 168, "#1b2740") + `<g transform="rotate(-7 150 90)">${r9(60, 40, 190, 104, "#f7f1df", 2)}${p9("M60 40L155 100L250 40", "none", "#b9aa86", 3)}</g>` + p9("M0 168V120Q50 104 96 116Q112 122 100 132L70 136Q110 136 106 150Q90 160 60 168Z", "#d9b48c")), "Fire ruter i et storyboard. 1: Totalbilde av en øy i storm med to lys. 2: Helfigur av en gutt som går mot vinden med en lykt. 3: Nærbilde av ansiktet hans. 4: Ultranært bilde av en hånd og en konvolutt.", 600);
const trekant = () => ark9(640, 300, p9("M20 12H620L490 108H150Z", `color-mix(in srgb,${ROD9} 26%,var(--kort))`, ROD9, 2.5) + p9("M158 114H482L394 194H246Z", `color-mix(in srgb,${OKR9} 26%,var(--kort))`, OKR9, 2.5) + p9("M254 200H386L320 290Z", `color-mix(in srgb,${GRO9} 26%,var(--kort))`, GRO9, 2.5) + t9(320, 48, "Det viktigste", { s: 23, v: 700 }) + t9(320, 78, "tittel og ingress: hvem, hva, hvor, når", { s: 19, v: 500 }) + t9(320, 146, "Utdyping", { s: 21, v: 700 }) + t9(320, 172, "sitater, hvorfor", { s: 18, v: 500 }) + t9(320, 232, "Bakgrunn", { s: 18, v: 700 }), "Nyhetstrekanten: en trekant med spissen ned. Øverst og bredest står det viktigste. Så kommer utdyping, og nederst bakgrunn.", 480);
const NOTIS = `Telegrafisten paa Graavær, frk. A. Voll, er avskediget efter klage fra en avsender i Kjøbenhavn. Et telegram til øen var blit forandret, og en ung kvinde skal derved ha mistet en stilling i utlandet.

Frk. Voll har ikke villet uttale sig. Ny telegrafist er ansat fra nytaar.`;

const bat6 = x => `<g transform="translate(${x} 0)">${r9(0, 0, 300, 176, "#26385a") + c9(236, 40, 17, "#e9e2c4") + p9("M0 112Q40 104 80 112T160 112T240 112T300 110V176H0Z", "#17233b") + p9("M66 128H226Q214 158 188 158H104Q78 158 66 128Z", "#7a5a37") + p9("M66 128H226", "none", "#a98255", 5) + p9("M118 130L92 96M176 130L204 98", "none", "#a98255", 5) + p9("M20 166Q60 160 100 168T190 168T290 164", "none", "#4c628c", 3)}</g>`;
const totekster = () => ark9(640, 268, bat6(8) + bat6(332) + t9(158, 206, "«Robåt ved Gråvær, 1911.»", { s: 20, kurs: true, v: 500 }) + t9(482, 206, "«Han skulle bare ut en tur.»", { s: 20, kurs: true, v: 500 }) + t9(158, 236, "Forankring", { s: 21, v: 700, f: GRO9 }) + t9(482, 236, "Avløsning", { s: 21, v: 700, f: ROD9 }) + t9(158, 260, "sier hva bildet viser", { s: 18, v: 500 }) + t9(482, 260, "forteller noe mer", { s: 18, v: 500 }), "Det samme bildet av en tom robåt om natta står to ganger. Teksten Robåt ved Gråvær, 1911 er forankring. Teksten Han skulle bare ut en tur er avløsning.", 560);
const trapp6 = () => ark9(640, 216, [["Beskriv", "Hva ser du?", GRO9], ["Navngi", "Hva heter det?", BLA9], ["Forklar", "Hva gjør det?", OKR9], ["Knytt til", "Hva betyr det?", ROD9]].map(([a, b, f], i) => { const x = 6 + i * 158, y = 120 - i * 36; return r9(x, y, 154, 210 - y, `color-mix(in srgb,${f} 16%,var(--kort))`, 5, `stroke="${f}" stroke-width="2.4"`) + t9(x + 77, y + 34, a, { s: 21, v: 700 }) + t9(x + 77, y + 62, b, { s: 17, v: 500 }); }).join(""), "Fire trinn i en bildeanalyse: beskriv, navngi, forklar, og knytt til det teksten handler om.", 540);
BOKER["norsk-9"].mer = [...(BOKER["norsk-9"].mer || []), () => [{ navn: "Det avisene visste", f: aapner9(6), laer: ["å skrive en nyhetsartikkel der meningene holdes utenfor", "å vurdere hvordan nett og mobil påvirker måten vi skriver på", "å analysere utsnitt, perspektiv, klipp og lyd", "å lage en sammensatt tekst og begrunne valgene"],
  inn: [`Noah hadde ventet på denne torsdagen. Tre nye bevis skulle legges fram, og alle hadde med pressen eller bilder å gjøre. Det første var en avisnotis. Det andre var et fotografi. Det tredje var et postkort som ingen skjønte noe av.`,
    { f: bevis9("E", "Avisnotis fra romanen, side 88", avis9("Søndre Strands Tidende", "14. december 1911", "Telegrafist avskediget", "", NOTIS, { b: 520 })) },
    { rad: [{ f: bevis9("F", "Fotografi", foto()), t: "«Slik ser jeg ut på det eneste bildet som finnes av meg fra den tida. Hanna tok det.» (side 90)" }, { f: bevis9("G", "Julekort", brev9(`Kjære Peder!\n\nGod jul. Tænk ikke mer paa det.`, { sted: "December 1912", hils: "Alma V.", b: 300 })), t: "Alma flyttet fra øya på nyåret 1912. Kortet kom til jul samme år." }] },
    `«*Har ikke villet uttale sig*», leste Noah. «Spurte de henne, eller er det bare noe de skriver?»

«Hva er det hun ikke vil at han skal tenke på?» spurte Yusuf.

Det siste ble det helt stille av.`],
  del: [
    { navn: "Nyheten", ferd: ["s9-nyhet"], km: "KM14188 KM14194", inn: [
      `Den lille notisen er på 47 ord, og den svarer på det meste: *hvem* (telegrafisten), *hva* (avskjediget), *hvor* (Gråvær) og *hvorfor* (klage). Slik er **nyhetsartikkelen** bygd: Det viktigste kommer først. Leseren skal kunne slutte når som helst og likevel ha fått med seg saken.`,
      { f: trekant(), t: "Nyhetstrekanten. En novelle er bygd omvendt: Der kommer det viktigste sist." },
      `### Delene

- **Tittelen** sier hva som har skjedd. Den er kort, i presens eller uten verb, og den har helst et aktivt verb: *Skoleklasse dømmer telegrafist*.
- **Ingressen** er de første setningene, gjerne med større skrift. Den svarer på hvem, hva, hvor og når.
- **Brødteksten** utdyper: hvordan, hvorfor, hva folk sier.
- **Bakgrunn** kommer til slutt. Den kan redaktøren kutte uten at saken faller sammen.

Noah hadde skrevet om rettssaken i flere uker, og nå fikk han den tilbake fra Ingunn med to merknader. Dette er begynnelsen på det første utkastet og på det siste:`,
      { f: merk9(`I januar begynte vi med noe spennende i norsktimene. [1] Vi hadde lest en bok som heter «Seks ord», og så delte læreren ut roller. Ylva er heldigvis en utrolig flink aktor. [2] Etter hvert kom det fram mange ting, og i dag skjedde det noe nytt. [3]`, ["Tidsrekkefølge. Det er slik man forteller, ikke slik man melder.", "En mening, og den er Noahs egen.", "Her er nyheten. Hvor mange lesere er igjen?"], { tittel: "9B har rettssak!!!" }) },
      { f: merk9(`Tre nye bevis ble lagt fram da 9B fortsatte rettssaken mot en telegrafist i romanen «Seks ord» torsdag. [1] Et av dem er et julekort som ingen har klart å forklare.

– Vi vet ikke hva det betyr, og det sier jeg som det er, [2] sier aktor Ylva (15).

Forsvareren ønsker ikke å kommentere kortet før neste møte. [3] Dommen faller 30. mars.`, ["Hvem, hva, hvor og når i én setning.", "Sitatet får bære usikkerheten. Journalisten mener ingenting.", "Begge parter har fått spørsmålet. Leseren får vite at den ene ikke svarte."], { tittel: "Fant kort ingen forstår" }), t: "Den samme dagen, skrevet for en som kanskje bare leser tre linjer." },
      `### Hvem mener hva?

I en nyhet er journalisten **nøytral**. Meningene finnes, men de tilhører noen andre, og de står i sitater. *Heldigvis, dessverre, utrolig, skandale* og *svimlende* er meninger forkledd som fakta. Den beste testen er å spørre: Kan Ylva og Sunniva begge godta denne setningen?

I norske aviser markeres sitater ofte med **replikkstrek**, slik som over. Bruker du hermetegn, setter du dem rundt det som ble sagt, og ingenting annet. Du kan korte ned et sitat, men aldri endre meningen.

### Reglene pressen har laget selv

Norske medier følger en liste med etiske regler som heter **Vær varsom-plakaten**. Alle kan klage til Pressens Faglige Utvalg hvis et medium bryter dem. To av reglene passer rett på saken vår:`,
      { tab: [["Regelen, kort fortalt", "Hva den betyr for Noah"], ["Tittel og ingress skal ikke gå lenger enn det er dekning for i saken.", "Han kan ikke skrive «Telegrafist løy» når ingen har bevist det."], ["Den som får sterke beskyldninger mot seg, skal så langt det går få svare i samme sak.", "Skriver han at Alma ødela for Hanna, må forsvareren spørres *før* saken legges ut."]] },
      { eks: "Lag tittel og ingress av disse opplysningene: En rørlegger fant et brev bak en vegg. Det var fra 1938. Det skjedde i Fagergata skole i går. Vaktmesteren sier at brevet lå under gulvet. Rektor leste det for alle. Det var en unnskyldning fra en elev.", los: ["**Hva er nyheten?** At et gammelt brev er funnet, og hva det var.", "**Hvem, hva, hvor, når?** En rørlegger, fant et brev fra 1938, Fagergata skole, i går.", "**Se etter noe som ikke stemmer.** *Bak en vegg* eller *under gulvet*? Kildene er uenige. Det må sjekkes før noe trykkes.", "**Tittel:** *Fant unnskyldning fra 1938 på skolen*. Verb først, og leseren får vite det viktigste.", "**Ingress:** «En rørlegger fant i går et brev fra 1938 på Fagergata skole. Det var en unnskyldning fra en elev.» Stedet i bygningen venter vi med til vi vet det."] },
      { feil: "Tittel: «Hjerteløs telegrafist lot venninne råtne på øya»", rett: "Tittel: «Telegrafist tiltalt for å ha endret telegram»\n\n*Hjerteløs* er en mening, og *råtne* er en overdrivelse. Begge kan stå i en kommentar, der leseren vet hvem som mener det." },
      { regel: "1. Skriv nyheten i én setning. Det er begynnelsen på ingressen.\n2. Det viktigste først, bakgrunnen sist.\n3. Stryk ord som viser hva *du* mener.\n4. La minst to parter uttale seg.\n5. Kontroller navn, alder, tall og sitater før du legger ut.", navn: "Før du publiserer" }
    ], oppg: [
      { grad: 1, sp: "Nyhet eller kommentar?\na) Rådmannen foreslår å legge ned to skoler.\nb) Det er på tide at noen tar ansvar.\nc) Over 200 møtte opp på torget.\nd) Dette er en seier for fornuften.", svar: "a) Nyhet b) Kommentar c) Nyhet d) Kommentar" },
      { grad: 2, sp: "Skriv notisen fra 1911 om til en nyhet på dagens bokmål, med tittel og ingress. Hvilket spørsmål svarer den ikke på?", svar: "For eksempel: «Telegrafist mistet jobben. Telegrafisten på Gråvær, Alma Voll, er avskjediget etter en klage fra København. Et telegram ble endret, og en ung kvinne skal ha mistet en stilling i utlandet på grunn av det.» Notisen sier ikke *hvem* som endret telegrammet, bare at det «var blit forandret»." },
      { grad: 3, sp: "Finn tre steder i Noahs første utkast som må endres, og skriv dem om. Begrunn med ord fra kapitlet.", svar: "For eksempel: Tittelen har utropstegn og sier ikke hva som er nytt. Åpningen følger tidsrekkefølgen i stedet for nyhetstrekanten. *Heldigvis* og *utrolig flink* er journalistens egne meninger. Nyheten («i dag skjedde det noe nytt») må fram i ingressen." },
      { grad: 4, sp: "Du er journalist i 1911 og skal skrive om saken på 120–150 ord. Du får stille tre spørsmål hver til Alma, Rieber og Hanna. Skriv spørsmålene først, så saken. Du vet bare det som står i forhøret (kapittel 3).", svar: "Et godt svar har åpne spørsmål («Hva skjedde da …?») og en sak som sier *skal ha* og *ifølge* der noe ikke er bevist. Alma svarer lite, så saken må si at hun ikke ville forklare kommaet, uten å gjøre det til en innrømmelse." },
      { grad: 5, sp: "Skriv den samme hendelsen (velg noe som skjedde på skolen din) som nyhet på 150 ord og som novelleåpning på 150 ord. Forklar til slutt med fem setninger hva som måtte bytte plass, og hva du måtte ta bort i hver av dem. Ingen må kunne kjenne seg uthengt.", svar: "Et godt svar viser at nyheten begynner med resultatet og novellen med et øyeblikk. I nyheten må tanker og stemning bort. I novellen må oppsummeringen bort. Personer er anonymisert eller har sagt ja." }
    ], antall: [1, 1, 1, 1, 0] },
    { navn: "Språket på skjermen", ferd: ["l9-digital", "s9-digitalt"], km: "KM14199 KM14196", inn: [
      `Telegrammet til Hanna og en melding på mobilen har mer til felles enn man skulle tro. Begge er korte. Begge kommer fort. Og begge mangler det du ellers forstår folk med: stemmen, ansiktet og en sjanse til å spørre «hva mente du nå?».`,
      { tab: [["", "Telegram i 1911", "Melding i dag"], ["**Pris**", "per ord", "ingenting per ord"], ["**Hvem leser underveis?**", "telegrafisten i begge ender, og budet hvis hen er nysgjerrig", "ingen bør, men mottakeren kan sende den videre til alle"], ["**Tone**", "finnes ikke", "smilefjes, *haha*, *neeeei*, STORE BOKSTAVER"], ["**Svar**", "timer eller dager", "sekunder, og stillhet blir lagt merke til"]] },
      `Fordi ord kostet penger, ble telegrammene knappe. Fordi ord er gratis, har vi råd til å skrive slik vi snakker. En chat er **skrift som ligner på tale**: korte replikker, ingen hilsen, ofte dialekt. Vi har aldri skrevet så mye som nå, og det aller meste er samtaler.

### Tegn for tone

Når stemmen mangler, lager vi andre signaler. En strek av vokaler gjør *nei* til en klage. Et smilefjes viser at du ikke er sur. Og punktumet, som i en stil bare betyr at setningen er slutt, kan i en melding bety at *samtalen* er slutt.`,
      { f: chat9([["Tiril", "kommer du på øving i dag"], ["Samir", "Ja.", 1], ["Tiril", "er du sur"], ["Samir", "nei?? jeg skrev jo ja", 1], ["Tiril", "du skrev Ja. med punktum"], ["Samir", "det er sånn man skriver", 1], ["Tiril", "ikke til meg"]]), t: "Begge har rett. De bruker regler for to ulike slags tekster." },
      `Å skrive ulikt til ulike folk er ikke falskt. Det kalles å velge **register**, og alle gjør det i tale også. Du sier ikke det samme til tannlegen som til søsteren din. Feilen er å bruke riktig språk på galt sted: chatspråk i en søknad, eller søknadsspråk til en som er lei seg.

### Hva er nytt, og hva er gammelt?

Mye som virker nytt, er det ikke. Munkene som skrev av bøker i middelalderen, brukte forkortelser hele tida. Det sparte både tid og pergament. Telegrafister hadde korte koder seg imellom. Slang har unge alltid laget.

Tre ting er likevel endret for alvor:

1. **Alle kan publisere.** Før måtte noen trykke det du skrev. Nå er det du selv som er redaktøren.
2. **Skriften blir værende.** En setning ropt i skolegården er borte etter et sekund. En kommentar kan ligge i årevis og leses av folk den ikke var ment for.
3. **En maskin velger hva du ser.** En **algoritme** sorterer innleggene ut fra hva du har stoppet ved før. Den er laget for å holde på deg så lenge som mulig. Den vet ikke hva som er sant, og den bryr seg ikke.

Det siste påvirker også språket. Tekster som gjør folk sinte eller nysgjerrige, blir sett av flere, og da lønner det seg å skrive slike.

### Den som skriver sammen med deg

Lenge før du er ferdig med et ord, foreslår telefonen resten. Den foreslår det de fleste ville skrevet. Trykker du på forslaget ti ganger om dagen, skriver du etter hvert litt likere alle andre. Forslagene er dessuten ofte best på bokmål, og mange som skriver nynorsk, dialekt eller samisk, må rette på maskinen hele tida. Noen gir opp og skifter språk i stedet. Slik kan et program ha en mening om språket ditt uten at noen har bestemt det.

Språkmodeller går et skritt videre og kan skrive hele tekster. De er gode på det vanlige. De er dårligere på å vite om noe er sant, og de vet ikke hva *du* så, tenkte eller lurte på. Bruker du en slik modell til skolearbeid, må du følge reglene på skolen din, si fra at du har brukt den, og kontrollere alt den påstår. Og du bør spørre deg om det som ble borte, var nettopp det som var ditt.

### Samme nyhet, tre steder

Mediet former teksten, også når innholdet er det samme:`,
      { tab: [["Sted", "Teksten", "Hvorfor slik?"], ["nettavisa", "*Tre nye bevis ble lagt fram torsdag.*", "Leserne kjenner ikke alle i 9B. Setningen må kunne stå alene."], ["et innlegg med bilde", "*Hva har gutten med dette å gjøre? Les saken.*", "Bildet gjør halve jobben. Teksten skal få deg til å stoppe."], ["gruppechatten", "*OK HVA betyr det kortet*", "Alle var der. Ingenting må forklares."]] },
      `Flytter du en av tekstene til et av de andre stedene, blir den merkelig. Det er en god måte å finne ut hva et medium krever på.`,
      { eks: "Noah ville ha flere enn 41 lesere og prøvde to titler på samme sak: «DU VIL IKKE TRO hva telegrafisten gjorde» og «Telegrafist sa aldri fra om feilen». Hva gjør de med leseren?", los: ["**Den første er en klikkfelle.** Den skjuler det viktigste. *Hva telegrafisten gjorde* er et hull leseren må klikke for å fylle.", "**Språket:** store bokstaver, *du*, og et løfte om noe utrolig.", "**Den andre er en ærlig tittel.** Leseren vet hva saken handler om, og kan velge.", "**Hva skjer over tid?** Den første får kanskje flere klikk én gang. Får leseren ikke det hen ble lovet, tror hen mindre på den neste tittelen.", "**Vurdering:** Den andre er bedre journalistikk. Den er også spennende, for *sa aldri fra* gjør at man lurer på hvorfor."] },
      `### Når ord treffer hardere enn du tror

Den som skriver, ser et tastatur. Den som leser, ser kanskje hele klassen. Derfor kan en kommentar som var ment som en spøk, føles som om alle ler. Er du i tvil, så les det høyt og tenk deg at mottakeren sitter rett overfor deg. Ville du sagt det da?

Blir du selv utsatt for noe som gjør vondt, er det ikke din feil. Ta skjermbilde, si det til en voksen, eller ring Alarmtelefonen for barn og unge på 116 111. Den er åpen hele døgnet.`,
      { feil: "Ungdom kan ikke skrive lenger. De bruker jo ikke stor bokstav.", rett: "Ungdom bruker ulike regler i ulike tekster. I chat er det vanlig å droppe stor bokstav og punktum. I en stil er det en feil.\n\nSpør ikke «er det riktig?», men «er det riktig *her*?»." },
      { regel: "- Hvem leser dette, og hvem *kan* komme til å lese det?\n- Passer registeret til mottakeren?\n- Kan tonen misforstås? Legg til et ord, ikke bare et tegn.\n- Lover tittelen mer enn teksten holder?\n- Hvorfor ser jeg akkurat dette nå?", navn: "Fem spørsmål" },
      { snakk: "Åpne den samme appen på to telefoner som tilhører to ulike personer, eller sammenlign av hukommelsen. Hva er likt på forsiden, og hva er ulikt? Hva tror appen at hver av dere er opptatt av?" }
    ], oppg: [
      { grad: 1, sp: "Hvem er meldingen trolig til: en venn eller en lærer? Hva i språket viser det?\na) «Hei! Kan jeg levere i morgen? Jeg har vært syk. Hilsen Tiril»\nb) «serr glemte boka IGJEN»", svar: "a) Læreren: hilsen, hele setninger, stor bokstav og punktum. b) En venn: slang (*serr*), store bokstaver for følelser, ingen hilsen." },
      { grad: 2, sp: "Skriv beskjeden «Jeg kommer for sent» i tre utgaver: til en venn, til en trener og i et telegram på høyst fire ord.", svar: "For eksempel: «blir litt sein, bare start» · «Hei! Bussen er forsinket, så jeg er der kvart over fem. Hilsen Samir» · «FORSINKET KOMMER KVART OVER»" },
      { grad: 3, sp: "Finn to titler på nettet som er laget for å få klikk. Skriv dem om til ærlige titler. Hva forsvant, og hva ble bedre?", svar: "Et godt svar viser hva tittelen skjulte (hvem, hva eller resultatet) og setter det inn. Spenningen blir gjerne mindre, men leseren vet hva hen får." },
      { grad: 4, sp: "«Mobilen ødelegger språket.» Skriv 150–200 ord der du nyanserer påstanden. Bruk minst ett eksempel på noe som er nytt, og ett på noe som er gammelt.", svar: "Et godt svar skiller mellom *endrer* og *ødelegger*, viser at chat har egne regler, og innrømmer noe: For eksempel kan den som bare skriver kort, få lite trening i lange tekster. Gammelt: forkortelser og slang. Nytt: at alle kan publisere, og at algoritmer velger." },
      { grad: 5, sp: "Undersøk ditt eget skriftspråk gjennom ett døgn. Tell hvor mange tekster du skriver, til hvem og i hvilket register. Lag en tabell uten å sitere andre. Skriv en fagtekst på 250 ord om hva du fant, med ett forbehold om hva undersøkelsen *ikke* kan vise.", svar: "Et godt svar har tall, en tydelig inndeling i register og et forbehold: Ett døgn og én person sier ingenting om «ungdom». Det kan også nevne at man skriver annerledes når man vet at man blir undersøkt." }
    ], antall: [0, 1, 1, 0, 0] },
    { navn: "Å lese bilder", ferd: ["l9-sammensatt"], km: "KM14189 KM14193", inn: [
      `Bevis F gikk fra hånd til hånd. De fleste sa «så søt» og sendte det videre. Linh holdt det lenge. «Hun må ha satt seg på huk», sa hun. «Kameraet er like høyt som ansiktet hans.»

Der begynte hun å lese bildet. Et fotografi ser ut som et vindu, men det er en tekst. Noen har valgt hvor de skulle stå, når de skulle trykke, og hva som skulle være med. Begynn alltid med å **beskrive** før du **tolker**: Hva er det faktisk på bildet? Først når du har sett alt, spør du hva det betyr.

### Fire ord du trenger`,
      { tab: [["Ord", "Spørsmål", "I fotografiet av Peder"], ["**utsnitt**", "Hvor nær er vi?", "Helfigur: Vi ser hele gutten, og klærne forteller mye."], ["**perspektiv**", "Hvor er kameraet?", "I hans egen høyde. Han blir ikke gjort liten."], ["**lys**", "Hva er lyst, hva er mørkt?", "Ansiktet er lysest. Døra bak er mørk."], ["**blikk**", "Hvem ser på hvem?", "Han ser rett på fotografen, altså på Hanna. Og på oss."]] },
      `Ser kameraet ned på noen (**fugleperspektiv**), virker de små og alene. Ser det opp (**froskeperspektiv**), virker de mektige. Er kameraet på høyde med øynene (**normalperspektiv**), møtes dere som likemenn. Hanna er atten år og tar bilde av en tolvåring i for store støvler, og hun har gått ned i knestående for å gjøre det. Bildet sier altså noe om fotografen også.

### Film: bilder etter hverandre

Samir vil lage en kortfilm av romanen. Han har tegnet et **storyboard** til den kvelden telegrammet kom:`,
      { f: storyboard(), t: "Fra totalbilde til ultranært. For hvert bilde vet vi mindre om øya og mer om gutten." },
      `Legg merke til hva som skjer *mellom* rutene. I rute 3 ser vi et ansikt. I rute 4 ser vi en konvolutt. Ingen har sagt at det er konvolutten han ser på, men hjernen din setter dem sammen. Slik virker **klippet**. Bytter du rute 4 med et bilde av et lys i et vindu, blir det samme ansiktet lengtende i stedet for nysgjerrig.

**Lyden** gjør minst like mye. Prøv å se for deg de fire rutene med lys pianomusikk. Så med dype strykere. Så helt uten lyd, bortsett fra vind. Musikk forteller deg hva du skal føle. Stillhet lar deg bestemme selv, og derfor bruker regissører den når det er alvor.`,
      { eks: "Analyser rute 2 i storyboardet: Hva ser vi, hvilke virkemidler er brukt, og hva gjør de med oss?", los: ["**Beskriv:** En gutt går mot høyre med en lykt. Han lener seg forover. Regnet kommer skrått. Bakgrunnen er mørk og nesten tom.", "**Navngi:** Helfigur, normalperspektiv, ett lyspunkt.", "**Forklar virkningen:** Den skrå kroppen *viser* vinden, så vi trenger ikke høre den. Lykta er det eneste lyse, og derfor følger blikket den.", "**Knytt til handlingen:** Tomrommet rundt ham gjør at vi skjønner at ingen andre er ute. Det som skjer på veien, er det bare han som vet.", "**Skriv det sammen:** «Helfiguren og den tomme bakgrunnen får gutten til å virke alene, og lyset fra lykta trekker blikket vårt mot hendene hans.»"] },
      { feil: "Regissøren har brukt nærbilde, totalbilde, musikk og klipp.", rett: "Nærbildet av ansiktet får oss til å lete etter hva han tenker, og klippet til konvolutten gir oss et svar.\n\nÅ ramse opp virkemidler er å beskrive. Analysen begynner når du skriver *får oss til å* …" },
      { regel: "1. **Beskriv** det du ser, uten å tolke.\n2. **Navngi:** utsnitt, perspektiv, lys, klipp, lyd.\n3. **Forklar:** Hva gjør det med den som ser?\n4. **Knytt** det til hva teksten handler om.\n\nPrøv en scene uten lyd, og så lyden uten bilde.", navn: "Fire steg" },
      { snakk: "Finn et bilde av en politiker, en artist eller en idrettsutøver i en avis. Hvorfor tror dere avisa valgte akkurat det bildet, når fotografen sikkert tok hundre?" }
    ], oppg: [
      { grad: 1, sp: "Hvilket utsnitt er dette: totalbilde, helfigur, nærbilde eller ultranært bilde?\na) bare et øye og en tåre\nb) en liten båt på et stort hav\nc) en danser fra topp til tå\nd) et ansikt som fyller ruta", svar: "a) ultranært b) totalbilde c) helfigur d) nærbilde" },
      { grad: 2, sp: "Se på fotografiet av Peder i ett minutt. Lag en liste over alt du ser, uten å tolke. Du skal finne minst ti ting.", svar: "For eksempel: trapp i to trinn, dør med panel og håndtak, plankevegg, skyggelue, ører, jakke med fire knapper, reim over brystet, veske, svært store støvler med streker over, blyant bak øret, hendene ned langs siden, et svakt smil, blikket rett fram." },
      { grad: 3, sp: "Hva ville forandret seg hvis Hanna hadde tatt bildet stående, altså ovenfra? Forklar med ordet *perspektiv*, og si hva vi da ville trodd om forholdet mellom de to.", svar: "I fugleperspektiv ville Peder virket mindre og mer hjelpeløs, kanskje søt eller stakkarslig. Når kameraet er i hans høyde, ser vi ham som en person hun tar på alvor. Bildet passer til at hun lærte ham å lese og snakket med ham ved kjøkkenbordet." },
      { grad: 3, sp: "Tenk deg at rute 3 i storyboardet, ansiktet, vises tre ganger. Hver gang klippes det til noe nytt. Hva tror vi at gutten føler i hvert av tilfellene, og hva forteller det om klipp?\na) et bord fullt av varm mat\nb) et tomt rom med døra åpen\nc) en hund som logrer", svar: "Trolig a) sult b) uro eller savn c) glede eller lettelse. Ansiktet er helt likt, så følelsen kommer fra rekkefølgen. Vi leser to bilder etter hverandre som om de hører sammen, og legger selv inn det som mangler. Andre følelser er også riktige hvis du kan si hva i det neste bildet som skaper dem." },
      { grad: 4, sp: "Lag et femte og et sjette bilde til storyboardet. Beskriv dem med ord eller tegn dem. Velg utsnitt og lyd, og begrunn valgene. Du skal vise at konvolutten kommer fram, men ikke hva den inneholder.", svar: "Et godt svar varierer utsnittet (etter et ultranært bilde kan det være godt med et videre bilde) og begrunner med virkning: For eksempel et bilde innenfra, der vi ser Hannas rygg og hører tre bank. Da får hun høre det før hun ser det, og vi holder pusten sammen med henne." },
      { grad: 4, sp: "En scene skal vise at Peder er redd, men han får verken gråte, løpe eller si noe. Foreslå tre grep: ett med utsnitt eller perspektiv, ett med lys og ett med lyd. Forklar hva hvert av dem gjør med oss.", svar: "For eksempel: 1) Fugleperspektiv og totalbilde. Han blir liten i et stort landskap, og vi kjenner at han er alene. 2) Bare lykta lyser. Vi ser ikke lenger enn han gjør, så alt utenfor lyset kan være noe. 3) Vinden blir plutselig stille, og vi hører bare pusten hans. Da begynner vi å lytte etter det han lytter etter. Et godt svar har en virkning til hvert grep, ikke bare navnet på det." },
      { grad: 5, sp: "Velg en scene på ett til to minutter fra en film eller serie. Se den tre ganger: vanlig, uten lyd og uten bilde. Skriv en analyse på 250–300 ord der du forklarer hvilken jobb bildet gjør, og hvilken jobb lyden gjør.", svar: "Et godt svar navngir virkemidler og kobler hvert av dem til virkning med *får oss til å* eller noe som ligner. Det peker på minst ett sted der bilde og lyd sier ulike ting, og sier hva scenen ville tapt uten den ene." }
    ], antall: [0, 1, 0, 1, 0] },
    { navn: "Skrift og bilde i arbeid", ferd: ["s9-sammensatt"], km: "KM14189", inn: [
      `Noah satte fotografiet av Peder på forsiden av nettavisa. Så prøvde han tre bildetekster. Bildet var det samme hver gang.`,
      { tab: [["Bildetekst", "Hva leseren tror"], ["*Peder, telegrafbud på Gråvær, november 1911.*", "Dette er en opplysning. Så så han slik ut."], ["*Han bar beskjeden som forandret alt.*", "Gutten er en hovedperson, og noe går galt."], ["*Hun lærte ham å lese.*", "Hvem er *hun*? Bildet handler plutselig om en som ikke er på det."]] },
      `En **sammensatt tekst** bruker flere uttrykksformer på en gang: skrift, bilde, lyd, farge og plassering. Poenget er at de samarbeider. Det kan de gjøre på to måter:

- **Forankring:** Skriften forklarer bildet og binder det til én mening. Den første bildeteksten gjør det.
- **Avløsning:** Skrift og bilde forteller hver sin del, og vi trenger begge. Den tredje gjør det. Ingen av dem er nok alene.

I en lærebok trenger du som regel forankring. I en plakat, en tegneserie eller en film er avløsning mer spennende, for da må leseren legge to og to sammen selv.

### Blikket går en tur

På en plakat leser ingen fra øverst til venstre slik du leser denne sida. Blikket går dit det er størst, lysest eller mest alene. Du bestemmer altså rekkefølgen med størrelse, kontrast og luft. Den siste rettsdagen skulle det være åpen kveld i kantina. 9B trengte en plakat, og de første to forslagene var slik:`,
      { rad: [{ f: boks9(`<div style="text-align:center;font-size:.8em;line-height:1.3;height:235px;overflow:hidden"><b style="color:#b2321f">Velkommen til rettssak!!</b><br><span style="color:#2f6f55">Klasse 9B har rettssak om en telegrafist</span><br><b style="color:#2b5f8a">SAKEN MOT ALMA VOLL</b><br><span style="color:#6c4a8c">Torsdag 30. mars i kantina kl. 18.00</span><br>☎ ✉ ✍ ⚖<br><span style="color:#9a6512">Det blir kaker og kaffe og dere får være med og stemme om hun er skyldig eller ikke skyldig så ta med noen dere kjenner!</span><br><b>Vi gleder oss til å se dere!</b><br><small>Arr.: 9B</small></div>`, { b: 270, bg: "#fffdf7" }), t: "Forslag 1. Alt er like viktig, så ingenting er det." }, { f: boks9(`<div style="text-align:center;height:235px;display:flex;flex-direction:column;justify-content:space-between"><span style="font-size:.8em;letter-spacing:.12em">SEKS ORD</span><span style="font:italic 1.5em/1.35 ${SERIF9.replace(/'/g, "&#39;")};color:${BLEKK9}">Kom ikke<span style="font-size:2.6em;line-height:.3;color:${ROD9}">,</span><br>vent paa brev</span><span style="font-size:.86em;line-height:1.4"><b>Er hun skyldig?</b><br>Torsdag 30. mars kl. 18<br>Kantina</span></div>`, { b: 270 }), t: "Forslag 2. Du ser kommaet først, så spørsmålet." }] },
      `Forslag 2 har en tredel av ordene. Kaffen er borte, og likevel kommer det flere. Legg merke til at kommaet er rødt og altfor stort. Det er ikke pynt, for det er det saken gjelder.

### Begrunn valgene

Når du lager noe sammensatt på skolen, skal du som regel også kunne forklare hvorfor det ble slik. «Det ble fint» er ikke en begrunnelse. Bruk *fordi* og *for at*: *Vi valgte ett stort tegn i stedet for et bilde av en telegrafist, fordi publikum skal lure på hva det betyr.*`,
      { eks: "Begrunn dette valget: En podkast om ensomhet begynner med ti sekunder kjøkkenlyder før noen sier noe.", los: ["**Hva er valget?** Lyd uten tale, og ganske lenge.", "**Hva kunne de ha gjort i stedet?** Begynt med musikk, eller med «Hei og velkommen».", "**Hva gjør det med den som hører?** Vi leter etter en stemme og finner den ikke. Da har vi kjent på temaet før noen har nevnt det.", "**Er det en risiko?** Ja, noen skrur av. Derfor må lyden være interessant nok til at de fleste blir.", "**Begrunnelse:** «Vi åpner med kjøkkenlyder for at lytteren skal merke at det mangler en stemme. Ti sekunder er lenge nok til at det kjennes, og kort nok til at folk blir.»"] },
      { feil: "Vi har brukt et bilde av en solnedgang fordi det var pent.", rett: "Vi har brukt et bilde av en tom stol, fordi teksten handler om en som ikke kom.\n\nTest: Ta bort bildet. Mister teksten noe? Hvis ikke, var det pynt." },
      { visste: "Bilder du finner på nettet, tilhører som regel noen. Den som tok bildet, har **opphavsrett** og bestemmer om du får bruke det. Bruk egne bilder, eller bilder med en lisens som sier at de kan brukes. Skriv alltid hvem som har tatt dem. Er det folk på bildet, skal de ha sagt ja før du deler det." },
      { regel: "- Hva skal mottakeren **se først**?\n- Forklarer skriften bildet, eller forteller de hver sin del?\n- Hva kan strykes?\n- Kan du si *fordi* om hvert valg?\n- Har du lov til å bruke bildet og lyden?", navn: "Sjekkliste" }
    ], oppg: [
      { grad: 1, sp: "Forankring eller avløsning?\na) Bilde av en bro. Tekst: *Drammen bybru, 1936.*\nb) Bilde av to sko på en trapp. Tekst: *Han kom hjem likevel.*\nc) Diagram. Tekst: *Figur 2: Nedbør per måned.*", svar: "a) Forankring b) Avløsning c) Forankring" },
      { grad: 2, sp: "Skriv to nye bildetekster til fotografiet av Peder: en som forankrer, og en som avløser. Den andre skal få leseren til å lure på noe.", svar: "For eksempel: «Telegrafbud i støvler fra Telegrafverket, 1911.» og «Støvlene var de beste på øya.» Den siste sier noe bildet ikke kan vise, og får oss til å se på støvlene på nytt." },
      { grad: 3, sp: "Sammenlign de to plakatforslagene. Hva ser du først, så, og til slutt i hver av dem? Hva bestemmer rekkefølgen?", svar: "I forslag 1 hopper blikket, for alle linjene roper, og fargene skifter hele veien. I forslag 2 kommer kommaet først (størst og rødt), så setningen, så spørsmålet og til slutt tid og sted. Størrelse, kontrast og luft styrer rekkefølgen." },
      { grad: 4, sp: "Lag en plakat eller en forside til romanen *Seks ord*. Bruk høyst tolv ord og høyst to farger. Skriv en begrunnelse på 100 ord der ordet *fordi* står minst tre ganger.", svar: "Et godt svar har én ting som er størst, og et bilde og en tekst som ikke sier det samme. Begrunnelsen forklarer minst ett valg som ble *forkastet*. Forsiden røper ikke mer enn det som står i de første kapitlene." },
      { grad: 5, sp: "Lag en sammensatt tekst på ett til to minutter (film, lydfortelling eller bildeserie) om noe som ble misforstått. Bruk minst ett sted med avløsning og ett sted med stillhet. Skriv en refleksjon på 200 ord: Hva gjorde bildet eller lyden som skriften ikke kunne?", svar: "Vurder om hver uttrykksform har en egen jobb. Refleksjonen viser til bestemte steder («fra 0:20») og sier hva som ikke virket første gang, og hva du endret." }
    ], antall: [1, 1, 1, 1, 0] },
    { navn: "Test deg selv", km: "KM14188 KM14199 KM14189", inn: [
      `Noah la ut denne saken en fredag. Den er bedre enn de første han skrev. Den er ikke feilfri.`,
      { f: avis9("9B Nytt", "Fredag 18. februar", "Romanfigur vekker sterke følelser", "Rettssaken mot telegrafisten Alma Voll skaper debatt på ungdomstrinnet. Torsdag ble tre nye bevis lagt fram.", `Et av bevisene er en avisnotis fra 1911 der det står at telegrafisten «ikke har villet uttale sig».

– Hun hadde sjansen til å forklare seg og tok den ikke, sier aktor Ylva (15).

Forsvarer Sunniva (14) svarer slik:

${nn("– Å teie er ikkje det same som å vere skuldig.")}

Saken har dessverre tatt mye tid fra vanlig undervisning. Flere elever 9B Nytt har snakket med, synes likevel at den er lærerik.

### Slik er saken

I romanen «Seks ord» får en ung kvinne et telegram som er endret. Hun blir hjemme og mister en stilling. Telegrafisten får skylda.

Dommen faller 30. mars.`, { b: 600 }) },
      `### Les den som redaktør

Før en sak går ut, leser en redaktør den med fire briller på. Det er en god måte å ta en prøve på også, for da vet du hva du ser etter:`,
      { tab: [["Briller", "Spør"], ["**Faktabrillene**", "Stemmer navn, datoer og sitater? Er sitatet fra 1911 gjengitt riktig?"], ["**Meningsbrillene**", "Er det ord som viser hva journalisten synes?"], ["**Rettferdsbrillene**", "Får begge parter svare? Hvem er *flere elever*?"], ["**Leserbrillene**", "Kommer det viktigste først? Skjønner en som ikke går i 9B hva det gjelder?"]] },
      `Ta én om gangen. Den som prøver å se alt på en gang, ser det som er lettest å se, og det er som regel en skrivefeil.

### Når teksten har bilder

Er det en sammensatt tekst du skal svare på, legger du til to spørsmål: *Hva gjør bildet som skriften ikke gjør?* og *Hva ville jeg trodd hvis bildet var et annet?* Saken til Noah hadde fotografiet av Peder øverst. Det ga nesten alle leserne det samme spørsmålet, og det sto ikke i teksten: Hva har gutten med dette å gjøre?

Et bilde kan altså stille et spørsmål helt uten ord. Noah hadde valgt det fordi det var det fineste han hadde. Ingunn sa at det var en dårlig grunn til å velge et bilde, og at det i dette tilfellet var et godt valg likevel. Slik er det av og til. Da må man bare oppdage det selv etterpå og late som ingenting.

### Kilder som ikke har navn

*Flere elever* er en kilde uten ansikt. Noen ganger må den være det, for eksempel når noen kan få problemer av å si noe. Da skal journalisten vite hvem det er, og leseren skal få vite *hvorfor* navnet ikke står der. I saken til Noah er det ingen slik grunn. Han hadde spurt to, og de sto i kø i kantina. Han burde ha skrevet hvor mange han spurte, og helst navnene deres.

Det samme gjelder når du svarer på en oppgave. «Mange mener at …» er sjelden et argument. Hvem er de, og hvor står det? Klarer du ikke å svare på det, bør setningen skrives om til noe du kan stå for selv.`,
      { eks: "Journalisten har skrevet: «Hele skolen er opptatt av rettssaken.» Hva gjør redaktøren?", los: ["**Hva må være sant?** At alle på skolen er opptatt av den.", "**Hva vet journalisten?** Han har snakket med sju elever i to klasser.", "**Hva kan han skrive?** «Sju elever 9B Nytt har snakket med, følger rettssaken.»", "**Er det fortsatt en sak?** Kanskje ikke. Da må han spørre flere eller finne en annen vinkel.", "**Tittel til slutt:** Den skal passe til saken slik den er blitt, ikke til den han hadde håpet på."] },
      { feil: "Mange er misfornøyde med den nye timeplanen.", rett: "37 av 112 elever på 9. trinn har skrevet under på et opprop mot den nye timeplanen.\n\n*Mange* kan være tre eller tre hundre. Med tallet kan leseren avgjøre selv." },
      `### Skriv svaret slik

Begynn med det teksten gjør bra, og gå så til det som kan bli bedre. Vis til stedet: *I tredje avsnitt under ingressen …* Foreslå en endring i stedet for bare å klage. En redaktør som bare finner feil, får til slutt ingen journalister.

Skill mellom det som *må* endres, og det du ville gjort annerledes. En faktafeil må rettes. Et galt sitat må rettes. At du selv hadde valgt et annet bilde eller en kortere ingress, er et forslag, og journalisten kan si nei. Den som blander de to slagene, blir sittende og krangle om smak mens feilen går i trykken.

Til slutt leser du saken en gang til, som om du aldri hadde hørt om 9B. Hva lurer du på? Skriv det ned.`
    ], oppg: [
      { grad: 1, sp: "Finn i saken til Noah:\na) tittelen\nb) ingressen\nc) to sitater fra personer som er intervjuet\nd) bakgrunnen", svar: "a) «Romanfigur vekker sterke følelser» b) De to setningene som begynner med «Rettssaken mot telegrafisten …» c) Ylva og Sunniva d) Delen under «Slik er saken»" },
      { grad: 2, sp: "Ett ord i saken viser hva journalisten selv mener. Hvilket? Skriv setningen om så den blir nøytral.", svar: "*Dessverre*. For eksempel: «Saken har tatt seks norsktimer så langt.» Tallet må være kontrollert. Eller: La en lærer eller elev si det i et sitat." },
      { grad: 3, sp: "Sitatet fra 1911 er litt endret. Sammenlign med bevis E, og forklar hva som er riktig måte å gjøre det på.", svar: "I notisen står det «Har ikke villet uttale sig». Noah har byttet rekkefølgen til «ikke har villet uttale sig» inne i hermetegnene. Riktig: Skriv ordrett det som står i hermetegnene, og tilpass setningen rundt: «der det står at frøken Voll «har ikke villet uttale sig»», eller gjengi det uten hermetegn." },
      { grad: 4, sp: "Skriv en ny tittel og en ny ingress som er mer konkrete. Skriv også en bildetekst til fotografiet av Peder som *forankrer* uten å mistenkeliggjøre noen.", svar: "For eksempel: «Fant avisnotis om telegrafisten» og «Tre nye bevis ble lagt fram i rettssaken mot romanfiguren Alma Voll torsdag. Aktor og forsvarer er uenige om hva de viser.» Bildetekst: «Peder, som forteller historien i romanen, som tolvåring.» En tekst som «Hva skjuler han?» ville vært en påstand uten dekning." },
      { grad: 5, sp: "Skriv en kommentar på 200–250 ord med tittelen «Hva et bilde kan gjøre». Bruk fotografiet av Peder eller et annet bilde du kjenner, og vis hvordan det samme bildet kan brukes til å fortelle to ulike historier. Kommentaren skal ha en mening.", svar: "Et godt svar har en tydelig mening (for eksempel at bildeteksten har mer makt enn vi tror), to konkrete eksempler på bildetekster eller sammenhenger og en avslutning som sier hva leseren bør gjøre: se hvem som har laget teksten, og hva som er utenfor bildet." }
    ] }
  ],
  sam: ["I en nyhet kommer det viktigste først, og meningene står i sitater.", "Tittelen skal ikke love mer enn saken holder. Begge parter skal få svare.", "Språket på nett har egne regler. Feil blir det når registeret ikke passer til mottakeren.", "Det nye er at alle kan publisere, at skriften blir værende, og at en algoritme velger hva du ser.", "Beskriv bildet før du tolker det: utsnitt, perspektiv, lys, blikk.", "Forankring: Skriften forklarer bildet. Avløsning: De forteller hver sin del.", "Kan du ikke si *fordi* om et valg, er det pynt."], samf: `<div style="display:grid;gap:1em;width:100%">${totekster()}${trapp6()}</div>` }]];
}
