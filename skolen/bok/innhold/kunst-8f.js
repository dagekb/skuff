/* Kunst og håndverk 8, kapittel 6: fordypning, prosessbok, vurdering, løsningen og utstillingen. Rammen står øverst i kunst-8.js. Løsningen kommer i 6C, og ingenting i 6A, 6B eller i navnene på delkapitlene røper den. */
{
const { S, ROD, GRONN, BLA, GUL, GRA, PAPIR, TRE, BJORK, STAL, MORK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, klipp, stol, papirfram, spor, arbeid, sjekk, kv, steg, mm, nalring } = BOKER["kunst-8"].v;
const HAND = 'font-style="italic" font-family="Kildeserif,Georgia,serif"', PAK = "#d8b98a";

// Et oppslag i prosessboka: skisse, prøve, feil, valg
const oppslag = () => fig(640, 340, R(0, 0, 632, 330, "#fffdf6", 4, 2.2) + strek("M316 0V330", GRA, 2)
  + TX(20, 34, "26. april · sete", { s: 20, a: "start", v: 700 }) + G(60, 176, .13, stol({ tone: "neg", w: 14 })) + pil(190, 108, 128, 128, ROD, 2.4) + TX(196, 104, "vipper her", { s: 18, a: "start", f: ROD }) + TX(20, 214, "Prøve 1: ett fjøl.", { s: 18, a: "start", v: 500 }) + TX(20, 238, "Sprakk langs fibrene.", { s: 18, a: "start", v: 500 }) + strek("M40 268H270M40 294H270", MORK, 1.4) + P("M40 262H270V300H40Z", TRE, 2) + strek("M150 262l-14 12 16 10-10 16", ROD, 3)
  + TX(338, 34, "Prøve 2", { s: 20, a: "start", v: 700 }) + seri(4, i => R(348 + i * 62, 56, 60, 96, i % 2 ? BJORK : TRE, 1, 2)) + TX(338, 184, "Fire smale bord, limt.", { s: 18, a: "start", v: 500 }) + TX(338, 208, "Annethvert snudd.", { s: 18, a: "start", v: 500 }) + R(334, 226, 280, 88, "#eaf1ec", 4, 1.6) + TX(346, 252, "Valgte 2 fordi treet får", { s: 18, a: "start" }) + TX(346, 277, "bevege seg uten å sprekke.", { s: 18, a: "start" }) + TX(346, 302, "Neste gang: lim dagen før.", { s: 18, a: "start", f: BLA }), "To sider i en prosessbok. Til venstre en skisse av en stol, og en prøve som sprakk. Til høyre fire smale bord limt sammen, og begrunnelsen for valget.");
// Papirmønsteret
const hakk = (x, y, n, ned) => seri(n, i => P(`M${x + i * 12 - 5} ${y}l5 ${ned ? -11 : 11}l5 ${ned ? 11 : -11}Z`, "#fffdf6", 1.6));
const monster = () => fig(640, 400, R(0, 0, 632, 392, "#efe7d6", 3, 0) + P("M20 24L600 18L604 62L20 66Z", PAK, 2.2) + TX(120, 50, "bakbein · 2", { s: 20, k: HAND }) + pil(330, 42, 250, 42, MORK, 2) + pil(330, 42, 410, 42, MORK, 2) + TX(470, 49, "trådretning", { s: 18, k: HAND }) + hakk(560, 20, 2)
  + P("M20 92L352 90L354 132L20 134Z", PAK, 2.2) + TX(110, 118, "forbein · 2", { s: 20, k: HAND }) + TX(234, 118, "46", { s: 22, k: HAND }) + strek("M216 112L254 110", S, 2.4) + TX(286, 118, "43", { s: 22, k: HAND, v: 700 }) + hakk(326, 92, 1)
  + P("M20 162L262 160V222L20 224Z", PAK, 2.2) + TX(128, 190, "sarg · 4", { s: 20, k: HAND }) + C(216, 192, 7, "#fffdf6", 1.8) + TX(128, 214, "hull til posen", { s: 18, k: HAND }) + hakk(24, 162, 1) + hakk(238, 162, 2)
  + P("M20 252L262 250V314L20 316Z", PAK, 2.2) + TX(140, 290, "ryggbrett · 2", { s: 20, k: HAND }) + P("M20 342L262 340V366L20 368Z", PAK, 2.2) + TX(140, 362, "stag · 2", { s: 20, k: HAND })
  + P("M300 162L610 158L614 368L300 372Z", PAK, 2.2) + TX(456, 208, "sete · 1", { s: 22, k: HAND }) + strek("M456 224V350", BLA, 2.4, 'stroke-dasharray="10 7"') + TX(380, 262, "stol til systua", { s: 21, k: HAND }) + TX(380, 292, "mars 1951", { s: 21, k: HAND }) + G(556, 320, .8, nalring(MORK, 5)), "Mønsterdeler klippet i brunt papir: bakbein, forbein, sarg, ryggbrett, stag og sete. Delene har små hakk i kantene. På forbeinet er tallet 46 strøket over, og 43 står ved siden av. På setet står det «stol til systua, mars 1951» og et lite tegn: en ring med en nål gjennom.");
// Bein med plugghull som går forbi hverandre
const plugg = () => { const k = 5.2; return fig(620, 250, G(20, 30, 1, TX(80, -8, "bein, to sider", { s: 18 }) + R(0, 0, 80, 200, TRE, 1, 2.2) + R(80, 0, 80, 200, "#cda064", 1, 2.2) + [12, 42].map(y => C(40, 10 + y * 3, 10, MORK, 0)).join("") + [22, 52].map(y => C(120, 10 + y * 3, 10, MORK, 0)).join("") + [12, 22, 42, 52].map((y, i) => TX(i % 2 ? 176 : -2, 16 + y * 3, i % 2 ? String(y) : "", { s: 18, f: BLA, a: "start", v: 700 })).join("") + TX(62, 16 + 36, "12", { s: 18, f: BLA, v: 700 }) + TX(62, 16 + 126, "42", { s: 18, f: BLA, v: 700 })) + G(270, 40, 1, R(0, 0, 60, 150, TRE, 1, 2.2) + R(60, 14, 270, 120, BJORK, 1, 2.2) + [38, 98].map(y => R(20, y, 80, 16, "#a87a42", 2, 1.8)).join("") + TX(220, 80, "sarg", { s: 19 }) + TX(30, 180, "bein", { s: 18 }) + mm(20, 152, 100, 152, "", {}) + TX(130, 158, "plugg 40 mm: 20 i hver del", { s: 18, a: "start", f: BLA })), "Til venstre et bein med to hull på hver av to naboflater, i ulik høyde. Til høyre et snitt der to plugger går halvveis inn i beinet og halvveis inn i sargen."); };
const nyttskilt = () => fig(620, 250, R(10, 8, 596, 230, "#f3efe2", 6, 4, "#33415c") + ["STOLENE PÅ FRAM", "Tegnet av sydame Dagny Strand i 1951", "Nr. 14 er laget av henne.", "Nr. 1–13 er laget av snekker Nils Aasen i 1958.", "Nr. 15 er laget av 8A ved Hallvika skole i 2027."].map((t, i) => TX(38, i ? 74 + i * 34 : 56, t, { s: i ? 21 : 30, a: "start", f: "#33415c", v: i ? 600 : 800 })).join("") + G(556, 54, .62, nalring("#33415c", 6)), "Et lyst skilt: Stolene på Fram. Tegnet av sydame Dagny Strand i 1951. Nr. 14 er laget av henne. Nr. 1 til 13 er laget av snekker Nils Aasen i 1958. Nr. 15 er laget av 8A ved Hallvika skole i 2027.");
// Posen til knaggen: stykket før det brettes, og den ferdige posen
const pose22 = () => fig(620, 400, G(70, 24, 1, R(0, 0, 138, 324, "#e9dcc0", 0, 2.2) + strek("M0 18H138M0 306H138", ROD, 1.8, 'stroke-dasharray="6 5"') + strek("M9 0V324M129 0V324", GRA, 1.6, 'stroke-dasharray="4 4"') + strek("M0 162H138", BLA, 2.2, 'stroke-dasharray="12 7"') + G(69, 90, .7, nalring(MORK, 5)) + TX(69, 156, "brett", { s: 18, f: BLA }) + TX(69, 42, "fald 3 cm", { s: 17, f: ROD }) + mm(-14, 0, -14, 324, "54 cm") + mm(0, 340, 138, 340, "23 cm", { under: 1 }))
  + G(300, 24, 1, R(0, 0, 290, 72, TRE, 1, 2.2) + TX(248, 44, "sargen", { s: 18 }) + C(174, 46, 7, MORK, 1.6) + strek("M156 128Q150 52 174 44Q198 52 192 128", "#7d8fb3", 11) + P("M114 96H234V240H114Z", "#e9dcc0", 2.2) + strek("M114 108H234", ROD, 1.6, 'stroke-dasharray="6 5"') + G(174, 176, .7, nalring(MORK, 5)) + mm(266, 96, 266, 240, "24 cm") + mm(114, 256, 234, 256, "20 cm", { under: 1 }) + strek("M0 324H290", MORK, 3) + mm(74, 46, 74, 322, "38 cm") + TX(252, 316, "gulv", { s: 18, v: 500 })), "Til venstre: et stoffstykke på 23 ganger 54 centimeter med fald på 3 centimeter i hver ende, sømrom på sidene og en brettelinje midt på. Til høyre: den ferdige posen, 20 centimeter bred og 24 centimeter høy, henger på knaggen 38 centimeter over gulvet.");
Object.assign(BOKER["kunst-8"].v, { oppslag, monster, plugg, nyttskilt, pose22 });
const V = BOKER["kunst-8"].v;

BOKER["kunst-8"].mer.push(() => [
{ navn: "Fra idé til utstilling", laer: ["å velge én uttrykksform og gå dypt i den", "å vise valgene dine fra idé til ferdig resultat", "å gi og bruke respons, og å vurdere eget arbeid", "å stille ut så arbeidet kommer til sin rett"],
  inn: [
    `Mandag 12. april. Det er under fire uker til Fram åpner igjen. Femtiseks bein sitter som de skal. Rampen er bestilt. Det eneste som mangler, er det klassen ble bedt om i august: teksten på skiltet.

    Bashir skriver på tavla: «LAGET AV N. AASEN (1–13) OG O. STRAND (14)?» Han lar spørsmålstegnet stå en stund. Så visker han ut hele den siste delen.

    «Hun lo», sier han. «Da kan jeg ikke skrive det.»`,
    { f: fig(640, 200, seri(4, i => G(8 + i * 158, 6, 1, R(0, 0, 146, 178, "#fffdf6", 4, 2) + TX(73, 30, ["Aasen", "Vik", "Moe", "Strand, Odd"][i], { s: 19, v: 700 }) + strek("M12 42H134", GRA, 1.4) + TX(73, 72, ["laget tretten", "født 1941", "kom 1954", "rette vinkler?"][i], { s: 18, v: 500 }) + TX(73, 98, ["«etter modell»", "barn i 1951", "etter bildet", "hakkene?"][i], { s: 18, v: 500 }) + TX(73, 124, ["eget stempel", "", "", "tegnet?"][i], { s: 18, v: 500 }) + strek("M34 142L112 168M112 142L34 168", ROD, 4))), "Fire kort med navn, alle krysset ut: Aasen, Vik, Moe og Odd Strand. På hvert kort står det som taler mot."), t: "Veggen i sløydsalen, 12. april", stor: true },
    `Silje står med ryggen til og ser på fotografiet fra 1953. Hun snur det. Leser baksiden, enda en gang. Så sier hun, ganske lavt:

    «Hvem har vi egentlig spurt om?»`,
    `### Siste del av året
    I dette kapitlet skal du samle det du kan. Du velger én uttrykksform, går lenger enn før og viser veien dit. Til slutt henger du det opp så andre kan se det. Og den fjortende stolen får svaret sitt.`
  ],
  del: [
    { navn: "Velg én ting og gå dypt", km: "KM13551 KM13546 KM13549", inn: [
      `Gjennom året har du prøvd mye. Å **fordype** seg er noe annet: å velge bort resten og bli lenge nok til at det slutter å være lett. Da oppdager du ting som ikke står i noen oppskrift.`,
      kv("dragekrukke", 340),
      `Denne krukka ble laget i Kina tidlig på 1400-tallet. Den har én farge, men flere styrker av blått. Følg dragen rundt formen. Hvor mange ganger tror du den som malte, hadde gjort akkurat den buen før?`,
      `### Finn uttrykksformen din
      Bla i prosessboka. Se etter tre ting: Hva mistet du tida i? Hva ville du ha gjort om igjen, bedre? Hva har du en mening om?`,
      { tab: [["Likte du …", "gå videre med", "for eksempel"], ["tre", "møbel, eske, redskap", "stol, brett, smørkniv i sett"], ["leire", "platearbeid, relieff", "tre krus med samme mål"], ["stoff og sting", "mønster og søm", "veske, synlig reparasjon"], ["tegning og farge", "en serie", "ett rom, seks tider på døgnet"], ["trykk", "opplag og bok", "åtte sider med linosnitt"], ["foto", "fotofortelling", "ti bilder av ett arbeid"], ["3D og modell", "prototype i flere runder", "et grep som passer ei bestemt hånd"], ["sted", "plan og modell", "et hjørne av skolegården"]], t: "Åtte veier inn i en fordypning" },
      `### Lag et oppdrag til deg selv
      Et godt oppdrag er *trangt* nok til å hjelpe og *åpent* nok til å gi valg. «Jeg skal lage noe i tre» er for åpent. «Jeg skal lage nøyaktig den krakken» er for trangt. «Jeg skal lage noe å sitte på ved vinduet på rommet mitt, av bord som er til overs, uten skruer» er et oppdrag.`,
      { regel: `**Hva:** Jeg skal lage …

      **Til hvem og hvor:** Det skal brukes av … på …

      **Jeg vil undersøke:** hvordan … virker når …

      **Rammer:** materialer, størrelse, antall timer.

      **Jeg er ferdig når:** tre kjennetegn som en annen kan kontrollere.`, navn: "Oppdraget på fem linjer" },
      { eks: "Hedvig har ti timer. Hvordan kan hun dele dem i en fordypning i tekstil?", los: ["Oppdraget: tre poser til knaggene på stolene, med synlig søm.", "Idé og ti skisser: 1 time. Prøvelapper med tre sting: 1 time.", "Mønster og prototype i gammelt laken: 2 timer.", "Søm: 4 timer.", "Feil og endringer: 1 time. Bilder, tekst og oppheng: 1 time.", "Sum: 1 + 1 + 2 + 4 + 1 + 1 = 10. Hun har satt av tid til å ta feil, og det er det de fleste glemmer."] },
      `### Tre elever, tre veier
      Slik valgte tre av dem i 8A.`,
      { tab: [["", "Silje", "Matheo", "Bashir"], ["Oppdrag", "fem portretter av hender som arbeider", "krakk til gangen hjemme, uten skruer", "fotofortelling fra et naust"], ["Undersøkte", "hvordan lyset viser alder", "om en kryssfelling holder", "hvor mye han kan vise uten folk"], ["Gikk galt", "alle hendene lå stille", "hakket ble 2 mm for bredt", "førti like bilder"], ["Endret", "tegnet mens de skrelte poteter", "limte inn flis og byttet side", "bestemte seg for bare høyre lys"], ["Ferdig når", "en annen ser hva hver hånd gjør", "den tåler at faren hans står på den", "ti bilder gir en dag"]], t: "Legg merke til raden «Gikk galt». Alle tre har noe der." },
      `Bashirs nittende bilde viser en båt med to bokstaver på baugen. Under står det: «Jeg så etter en stol her inne i to timer. Da jeg sluttet, så jeg båten.»`,
      `### Når det stopper
      Alle fordypninger har en uke der ingenting virker. Da er det tre ting som pleier å hjelpe.

      - **Gjør det mindre.** Lag bare hjørnet, bare hanken, bare ett ansikt.
      - **Gjør det tre ganger fort** i stedet for én gang sakte.
      - **Bytt én ting:** papir, lys, verktøy, hånd eller størrelse. Ikke alt.`,
      kv("trett", 330),
      `Mathias Skeibrok formet *Trett* i 1882. Før den tid var det oftest guder, konger og helter som fikk stå i bronse. Han valgte en ung kvinne utslitt av arbeid. Hvordan har han vist at hun sover tungt? Det var også en fordypning: å se på noe vanlig lenge nok til at andre måtte se det.`,
      { gjor: `Skriv oppdraget ditt på fem linjer. Bytt med en annen. Still hverandre bare to spørsmål: «Hvordan ser jeg at du er ferdig?» og «Hva kan gå galt?». Skriv om oppdraget etterpå. Lag en tidslinje med datoer, og regn baklengs fra den dagen det skal stå ferdig.`, navn: "Et oppdrag som holder (45 minutter)" }
    ], oppg: [
      { grad: 1, sp: "Hvilket oppdrag er tydeligst? a) Jeg skal lage noe fint i leire. b) Jeg skal lage tre krus som kan stables, til kjøkkenet på Fram.", svar: "b). Det sier hva, hvor mange, til hvem og et krav som kan prøves: at de kan stables." },
      { grad: 2, sp: "Gjør «jeg vil tegne mer» om til et oppdrag med fem linjer.", svar: "For eksempel: Hva: en serie på seks tegninger av kjøkkenbordet hjemme. Til hvem: familien, skal henge i gangen. Undersøke: hvordan lyset endrer formene gjennom døgnet. Rammer: blyant og kull, A4, åtte timer. Ferdig når: alle seks er tegnet fra samme sted, og en annen kan legge dem i riktig rekkefølge etter lyset." },
      { grad: 3, sp: "Du har 12 timer. Lag en tidsplan der minst en firedel går til idé og prøver, og en tidel til feil.", svar: "En firedel av 12 er 3 timer, og en tidel er 1,2 timer. For eksempel: idé og prøver 3, prototype 2, utførelse 4,5, feil og endringer 1,5, dokumentasjon og oppheng 1. Sum: 3 + 2 + 4,5 + 1,5 + 1 = 12." },
      { grad: 4, sp: "Hvorfor kan en trang ramme gi flere ideer enn helt fritt valg? Bruk et arbeid du har gjort i år som eksempel.", svar: "Når noe er bestemt, slipper du å lete overalt og kan bruke kreftene på variasjoner. Et eksempel er bildet med ett motiv og tre fargevalg: Fordi motivet var låst, ble fargene det du undersøkte. Svaret bør vise til noe du selv har laget." },
      { grad: 5, sp: "En i klassen velger foto «fordi det går fort». Hva ville du spurt om, og hvordan kan foto bli en like dyp fordypning som et møbel?", svar: "Spør: Hva vil du undersøke, og hvordan vet du når du er ferdig? Foto blir dypt når det er et tydelig spørsmål, mange forsøk med én endring om gangen, notater om blender, tid og lys, et strengt utvalg og en rekkefølge som gir mening. Tiden går da til å se, velge og ta om igjen, ikke til å trykke på knappen." }
    ] },

    { navn: "Prosessboka viser veien", km: "KM13551 KM13547 KM13554", inn: [
      `Et ferdig arbeid viser hva du endte med. Prosessboka viser hva du *valgte bort*. Det er den som gjør at læreren, og du selv, kan se hva du har lært. 8A vet hva det koster når noen lar være å skrive ned én ting.`,
      { f: V.oppslag(), t: "Et oppslag er godt når en annen kan følge tanken fra problem til valg.", stor: true },
      `### Hva som skal være med
      - **Utgangspunktet:** oppdraget, og hva som satte deg på sporet.
      - **Inspirasjonen:** hvem du har sett på. Skriv navn, tittel og sted. Det er ikke juks å se på andre. Det er juks å late som om du ikke gjorde det.
      - **Skisser og prøver:** også de du forkastet, med dato.
      - **Valgene:** hva du valgte, *fordi* …
      - **Feilene:** hva som gikk galt, og hva du gjorde da.
      - **Resultatet:** bilder fra flere sider, i godt lys, med noe som viser størrelsen.`,
      { feil: "Jeg lagde først en skisse, og så lagde jeg krukka, og så glaserte jeg den. Det ble bra.", rett: "Den første krukka sprakk i bunnen fordi leira var 15 mm der og 6 mm i veggen. Jeg lagde den neste med 8 mm overalt. Da holdt den, men ble tyngre å se på, så jeg trakk inn foten for å gi den skygge." },
      `Den første forteller rekkefølgen. Den andre forteller hva du forsto. Ordet du skal lete etter i din egen tekst, er **fordi**.`,
      `### Å få respons
      Den som viser fram noe uferdig, er modig. Den som svarer, har et ansvar. Bruk tre trinn, i denne rekkefølgen:
      1. **Jeg ser** … (bare det som er der, uten mening)
      2. **Det får meg til å** … (hva det gjør med deg, med begrunnelse)
      3. **Hva hvis** … (ett forslag, som den andre kan si nei til)`,
      { rad: [{ f: F.kunstverk("labille_guiard", { tittel: true, maks: 260 }) }, { f: F.kunstverk("soverommet", { tittel: true, maks: 290 }) }], t: "Øv på de tre trinnene på disse to før du gjør det på en venn." },
      `Adélaïde Labille-Guiard malte seg selv med to elever i 1785: Marie Gabrielle Capet og Marie Marguerite Carraux de Rosemond. Akademiet i Paris tok bare inn noen få kvinner, og hun arbeidet for at flere skulle få komme inn. Hvem ser på hvem i bildet? Hva har hun valgt å vise om jobben sin?

      Vincent van Gogh malte soverommet sitt tre ganger. Han ville at fargene skulle gi en følelse av hvile. Virker det slik på deg? Pek på hva som gjør det, eller hva som ikke gjør det.`,
      `### Fem minutter foran klassen
      Noen valg er lettere å *si* enn å skrive. En kort presentasjon kan bygges slik:

      - **Ett minutt:** Vis det ferdige. Si hva oppdraget var.
      - **To minutter:** Vis to prøver, én som ble forkastet og én som ble brukt. Si hvorfor.
      - **Ett minutt:** Pek på et sted i arbeidet der du er fornøyd, og et der du ville gjort noe annet.
      - **Ett minutt:** Svar på ett spørsmål. Vet du ikke svaret, sier du det, og forteller hvordan du ville funnet det ut.

      Ha tingen i hånda, ikke bare på et bilde. Den som hører på, skal kunne se skjøten, stinget eller streken du snakker om. Synes du det er vanskelig å stå foran andre, kan du ta opp lyd og vise bilder i stedet. Det er valgene dine som skal fram.`,
      `### Slik sa Hedvig det
      Hedvig var ikke ferdig da hun sto foran klassen. Hun hadde sydd to av tre poser. Dette er begynnelsen av det hun sa:

      «Jeg skulle lage poser som henger på knaggen på stolene. Kravet var at de skulle tåle en halv kilo og ikke ta i gulvet. Den første var 34 centimeter høy. Den så fin ut på bordet, men på stolen lå den og subbet. Jeg hadde målt stoffet, ikke stolen.

      Her er løkka som røk. Jeg hadde sydd én rad med sting, og hele tyngden hang i den. Nå syr jeg et kvadrat med kryss i, så draget blir delt på mange sting. Den har hengt i to dager med en murstein i. Fargen valgte jeg fordi stolene er grønne: Rødt er motfargen, og da ser man posen med en gang. Kanskje for godt. Det vil jeg gjerne høre hva dere mener om.»`,
      { tenk: "Finn i teksten: ett krav, én feil, én årsak, ett valg med begrunnelse og én ting hun er usikker på. Hva mangler hvis du skulle laget posen etter det hun sier?", svar: "Krav: tåle en halv kilo og ikke ta i gulvet. Feil: Posen var for lang, eller løkka røk. Årsak: Hun målte stoffet og ikke stolen, eller all tyngden hang i én rad sting. Valg: kvadrat med kryss, eller rødt fordi det er motfargen til grønt. Usikker: om fargen blir for sterk. Det mangler mål på den nye posen, hva slags stoff hun brukte, og sømrommet." },
      `### Vurdering
      Vurderingen i faget handler ikke om hvem som er født med noe. Den handler om hva du kan *vise* at du kan. Kjennetegn hjelper deg å se det selv før andre gjør det.`,
      { tab: [["", "på vei", "godt", "svært godt"], ["Idé", "én idé", "flere ideer, ett valg", "valget er begrunnet og prøvd"], ["Håndverk", "det henger sammen", "nøyaktig, trygt verktøyvalg", "teknikken er valgt for uttrykket"], ["Prosess", "rekkefølgen vises", "valg og feil forklares", "feil ble brukt til å forbedre"], ["Faglig språk", "hverdagsord", "fagord brukt riktig", "fagord brukt til å sammenligne"]], t: "Fire ting å se etter. Læreren kan ha andre, og de gjelder." },
      { gjor: `Legg arbeidene dine fra i år på gulvet, i den rekkefølgen du laget dem. Ta et bilde. Svar skriftlig:

      1. Hvor ser du en endring? Pek på to arbeider.
      2. Hvilket er du minst fornøyd med, og hva lærte du akkurat der?
      3. Hva vil du at den som vurderer, skal legge merke til?
      4. Hva er det neste du må øve på?

      Skriv én side. Bruk ordet *fordi* minst fire ganger.`, navn: "Egenvurdering på gulvet (40 minutter)" }
    ], oppg: [
      { grad: 1, sp: "Hvilken setning er en god begrunnelse? a) Jeg brukte blått. b) Jeg brukte blått fordi bakgrunnen skulle trekke seg unna.", svar: "b). Den sier hvorfor, og hva valget skulle gjøre i bildet." },
      { grad: 2, sp: "Gi respons i tre trinn på soverommet til van Gogh.", svar: "For eksempel: Jeg ser tykke konturer, gule møbler og blå vegger. Det får meg til å kjenne at rommet er trangt, men lunt, fordi senga er så stor. Hva hvis vinduet sto åpent? Trinn 1 må ikke inneholde en mening." },
      { grad: 3, sp: "Du har fem minutter foran klassen og har brukt ett minutt på hver av disse: hva det skulle bli, prøven som sprakk, prøven som virket. Hva må du få med på de to siste?", svar: "Ett minutt på noe du er fornøyd med, og noe du ville gjort annerledes, vist på selve arbeidet. Ett minutt til spørsmål." },
      { grad: 4, sp: "En medelev viser deg en skisse og sier: «Si akkurat hva du mener.» Du synes den er kjedelig. Skriv en respons i tre trinn som kan hjelpe.", svar: "For eksempel: «Jeg ser at alt er like stort og står midt på arket. Det får meg til å se på alt på én gang, og da stopper jeg ikke noe sted. Hva hvis båten ble dobbelt så stor og gikk ut av kanten?» Ordet kjedelig sier bare noe om deg. De tre trinnene peker på noe i bildet som kan endres." },
      { grad: 3, sp: "Skriv om: «Jeg malte et tre. Det var vanskelig. Så tok jeg mer maling.» Bruk «fordi» to ganger.", svar: "For eksempel: Jeg malte treet mørkest på høyre side fordi lyset kom fra venstre. Det første forsøket ble flatt fordi jeg brukte samme grønntone overalt, så jeg la på et lag med blå i skyggen." },
      { grad: 4, sp: "To elever har laget like gode krakker. Den ene har en tom prosessbok. Hvorfor kan de få ulik vurdering, og er det rettferdig?", svar: "Målet i læreplanen er å presentere valg fra idé til ferdig resultat. Den ene viser det, den andre ikke. Rettferdig er det hvis begge visste om det på forhånd, og hvis man kan vise valgene på flere måter, som muntlig, med bilder eller film. Den som har vansker med å skrive, skal ikke tape på det." },
      { grad: 5, sp: "«En prosessbok lages etterpå, så den ser bra ut.» Hva går tapt da? Finn et eksempel på det samme i saken om stol nr. 14.", svar: "Da blir omveiene borte, og historien blir rettere enn den var. Det er de feilene og valgene man lærer av. I saken om stolen ble skiltet skrevet i 1987, nesten tretti år etter regningen. Da var noe allerede glemt, og det som ikke passet, falt ut. Regningen fra 1958 er mer til å stole på fordi den ble skrevet mens det skjedde." }
    ] },

    { navn: "Det noen har tatt vare på", km: "KM13551 KM13552 KM13546", inn: [
      `«Snekker, lærling, sløydlærer, båtbygger», sier Silje. «Fire menn. Vi skrev *Snekkere i Hallvika* øverst på arket, og så fant vi snekkere.»

      Hun snur fotografiet så alle ser baksiden. *Fra venstre: Borghild, Inga, Solveig, Dagny.*

      «Vi har brukt over fire måneder på å finne ut hvem som sto *bak* kameraet. Det er fire mennesker *foran* det. De brukte rommet stolen ble malt i, og stolen står rett ved siden av dem. Og vi har ikke spurt om en eneste.»

      Ingen sier noe. Så reiser Bashir seg og henter telefonen.`,
      `### «Mor»
      «Så fint at du ringte igjen», sier Unni Strand. «Hva ville du spørre om denne gangen?»

      «Hva het moren din?»

      «Dagny», sier Unni. «Hun var sydame.»

      Mandag 19. april står Unni i døra til sløydsalen med en flat eske under armen. På lokket står det *Mønstre*. Under en kåpe, to barnekjoler og et forkle ligger en konvolutt av brunt papir. «Den har jeg aldri skjønt noe av», sier hun. «Jeg trodde det var til en slags bag.»`,
      { f: V.monster(), t: "Det som lå i konvolutten. Delene er tegnet mindre enn de er.", stor: true },
      `Hedvig er den første som ser det. Hun rekker ut hånda mot tallet som er strøket over.`,
      { tenk: "Stopp her. Se på mønsteret, og bla tilbake i sporene dine. Hvilke seks ting på stol nr. 14 får en forklaring nå?", svar: "1. Hakkene i endene (1F): Det er mønsterhakk, som viser hvilke kanter som hører sammen. 2. Det blå støvet: skredderkritt. 3. Tallet 46 strøket over og 43 ved siden av (2A): Det samme står på mønsteret. 4. Hullet i sargen (2B): «hull til posen», til sytøy på en knagg. 5. Merket med nål og ring (5A): Det står på mønsteret, på duken og på stolen, og nåla hører til en sydame. 6. Malingen på gulvet i systua (5B) og avisa fra april 1951 (4A): Stolen ble laget til systua i mars og malt der etterpå." },
      `De klipper ikke i papiret. De legger det forsiktig mot stolen, del for del. Sargen passer. Ryggbrettet passer. Hakk møter hakk: ett mot ett, to mot to.

      Så tar Matheo nummer 6, en av de tretten med stempel. Mønsteret passer på den også. Han tar nummer 2. Nummer 11.

      «Det passer på *alle*», sier han.`,
      { regel: `**Nr. 14 er ikke den siste stolen. Den er den første.**

      Dagny Strand var sydame og fylte 22 år i 1951. Den våren tegnet hun stolen, klippet mønster til den og bygde den til systua på loftet. Snekker Nils Aasen lånte den i 1958 og laget tretten etter den. Han skrev det rett ut på regningen: *etter modell*.`, navn: "Svaret" },
      `### Papiret som bekrefter
      Nå vet Torill hvilket ord hun skal lete etter. Hun finner det på en halvtime.`,
      { f: papirfram(["Møtebok for Huset Fram", "Mandag 3. mars 1958. Sak 4: Stoler", "Syforeningen ber om fjorten stoler til basaren.", "Vi har én fra før. Snekker Aasen får låne den", "med seg og lager tretten etter den.", "Vedtatt. Alle males i samme farge."]), t: "Fra møteboka", stor: true },
      spor([["Rette sagspor, bein av bjørk.", "Unni: Dagny lånte håndsag og bjørk av broren sin, Odd.", "–"], ["Alle fjorten har hull i sargen.", "Aasen kopierte alt, også et hull han ikke visste hva var til.", "Spurte han?"], ["1987: «laget av snekker Nils Aasen».", "Noen leste regningen fort og hørte bare fjorten og Aasen.", "Hvem skrev det?"]], "Arbeidsboka, 26. april"),
      `Ingen hadde løyet. Aasen skrev sant. Møteboka skrev sant. Odd skrev navnene til de fire kvinnene bak på bildet. Feilen kom i 1987, da noen skulle gjøre en lang historie kort. Så gjorde 8A den samme feilen en gang til. De så en stol og lette etter en mann.`,
      `### Hvem står det ikke navn på?
      Dette er ikke bare en historie om en stol.`,
      kv("leyster", 380),
      `Judith Leyster var en av få kvinner i malerlauget i Haarlem på 1600-tallet. Etter at hun døde, trodde folk at bildene hennes var malt av andre. Først i 1893 ble hun oppdaget igjen. Se på dette selvportrettet, der hun snur seg mot oss med penslene i hånda. Hun gjemte seg ikke.`,
      kv("tiffany", 330),
      `Denne lampen kommer fra Tiffany Studios. Trolig er den tegnet av Clara Driscoll. Hun og andre kvinner i verkstedet laget mange av lampene, men navnene deres var lenge ukjente. På lampen sto det bare Tiffany.`,
      { snakk: "Hvilke yrker så du for deg da du leste om stolen? Var du mer våken enn 8A? Finn en ting hjemme uten navn på. Hvem kan ha laget den, og hvem kan du spørre?" },
      `### Stol nummer femten
      «Skal det ikke være én til?» sier Unni før hun går. «Når dere først har mønsteret.»`,
      arbeid(21, "en stol i full størrelse", { tid: "ti til tolv timer, gjerne to eller tre sammen", trenger: "høvlet furu etter kapplista, 32 treplugger på 8 × 40 mm, trelim, fire små vinkler med skruer på 15 mm til setet, kritt, håndsag og gjæringskasse, bor på 8 mm med dybdemerke, skrutrekker, vinkel, fire tvinger, klubbe, sandpapir 80, 120 og 180, maling eller olje.", bytt: "Finner dere ikke bord på 30 × 30 mm, kan læreren høvle dem til, eller dere kan bruke en litt annen tykkelse og regne alt om. Skruer i stedet for plugger går fortere. Er verkstedet for lite, lager du modellen i 1 : 5 fra kapittel 2 ferdig.", trygt: "Fest alt før du sager og borer. Vernebriller ved boring, og hår og snorer unna. Søylebor bruker dere bare der dere har fått opplæring og læreren sier ja." }),
      { tab: [["Del", "Antall", "Lengde", "Tverrmål"], ["forbein", "2", "410", "30 × 30"], ["bakbein", "2", "800", "30 × 30"], ["sarg", "4", "300", "60 × 20"], ["stag", "2", "300", "30 × 20"], ["ryggbrett", "2", "300", "80 × 20"], ["sete, limt", "1", "400", "380 × 20"]], t: "Kappliste, mål i millimeter" },
      { f: V.plugg(), t: "Hullene i de to flatene sitter i ulik høyde. Da går pluggene forbi hverandre inne i beinet.", stor: true },
      `1. **Sete først.** Lim fire bord på 95 × 20 mm kant i kant (4 · 95 = 380). La det stå i tvinger til neste dag.
      2. **Kapp** delene. Mål to ganger, og kapp to like samtidig når det går.
      3. **Merk** hvert hjørne med hakk: ett møter ett, to møter to. Bruk kritt, så kan det pusses bort.
      4. **Bor** 21 mm dypt: 20 til pluggen og 1 til limet. På beina sitter hullene 12 og 42 mm fra oversiden av sargen på den ene flaten, og 22 og 52 mm på den andre. I stagene sitter hullene 8 mm fra hver kant, og i ryggbrettene 20 mm.
      5. **Tørrmonter** alt uten lim. Mål diagonalene. Er de like lange, er rammen rett.
      6. **Lim sidene** først: ett forbein, ett bakbein, sarg og stag. Lag to.
      7. **Bind sammen** med sargene foran og bak og de to ryggbrettene. Sett stolen på en flat benk mens limet tørker.
      8. **Fest setet** med fire vinkler nedenfra, skrudd i innsiden av sargene. I bakkant må det skjæres ut to hakk på 30 × 30 mm til bakbeina, 20 mm inn fra hver side.
      9. **Puss** med fibrene: 80, 120, 180. Bryt alle kanter.
      10. **Overflate:** Mal eller olje i to tynne strøk. Oljekluter kan ta fyr av seg selv. Legg dem i vann eller heng dem ut flatt.
      11. **Signer** med ditt eget merke, og skriv dato.`,
      { eks: "Hvor mange meter bord på 30 × 30 mm trengs til stolen, og hvorfor er det 32 plugger?", los: ["Forbein: 2 · 410 = 820 mm. Bakbein: 2 · 800 = 1600 mm. Sammen 2420 mm.", "Legg til sagspor og litt å rette opp med: To og en halv meter er for knapt. Kjøp 2,7 m.", "Fire sarger, to stag og to ryggbrett er åtte deler. Hver har to ender: 8 · 2 = 16 skjøter.", "To plugger i hver skjøt: 16 · 2 = 32."] },
      sjekk("Stolen", "den står på alle fire beina uten å vippe, tåler at en voksen setter seg rolig og reiser seg igjen ti ganger, og ingen kant lager merke i hånda.", "Vipper den, legger du sandpapir på en flat benk og drar stolen fram og tilbake til alle beina tar i. Er rammen skjev, løsner du tvingene, drar i den lengste diagonalen og spenner på nytt mens limet er vått. Er et hull boret feil, limer du inn en plugg, sager den av og borer på nytt.", "Hva mangler på stolen til Dagny for det *du* gjør når du sitter? Hun laget hull til en sypose. Hva er din pose?")
    ], oppg: [
      { grad: 1, sp: "Sett i rekkefølge: Aasen lager tretten stoler. Fotografiet blir tatt. Skiltet blir laget. Dagny lager mønsteret. Stolen blir satt på en avis med våt maling.", svar: "Mønsteret (mars 1951), avisa (tidligst 14. april 1951), fotografiet (7. november 1953), de tretten stolene (1958), skiltet (1987)." },
      { grad: 2, sp: "Hvorfor sto det «etter modell» på regningen, og hvorfor var det rart at ingen la merke til det?", svar: "Aasen laget stolene etter en som fantes fra før. Ordene sto der hele tiden, men alle lette etter hvem som var *snekker*, og leste forbi dem." },
      { grad: 3, sp: "Finn to spor som ble tolket feil underveis. Hva fikk klassen til å tro noe annet?", svar: "For eksempel: «Foto: O. S.» og bokstavene i gangen pekte mot Odd Strand, men de sa bare hvem som tok bildet og var i huset. Merket ble tolket som husets merke, fordi det også sto på duken. At stolen var ulik de andre, ble tolket som at den var laget av en nybegynner eller lærling. Den var ulik fordi den var først." },
      { grad: 4, sp: "Hva er forskjellen på å ha *tegnet* stolen og å ha *laget* den? Hvem har rett til æren for de tretten?", svar: "Den som tegner, bestemmer form, mål og løsninger. Den som lager, utfører det i materialet. Dagny har æren for formen på alle fjorten og for å ha bygd én. Aasen har æren for håndverket i tretten. Et godt skilt nevner begge, og hva hver av dem har gjort." },
      { grad: 5, sp: "Silje sier: «Vi fant det vi lette etter, og derfor fant vi feil.» Lag to regler for neste gang noen skal undersøke hvem som har laget noe.", svar: "For eksempel: 1. Skriv spørsmålet uten å gjette svaret: «Hvem laget den?», ikke «Hvilken snekker laget den?». 2. Skriv ned hvem som var til stede og brukte tingen, før du lager en liste over hvem som *kunne* ha laget den. Andre gode regler: Let etter det som taler mot din egen idé. Les ordene som står, også de du ikke forstår." }
    ] },

    { navn: "Vis det fram", km: "KM13551 KM13554", inn: [
      `Et arbeid som ligger i en skuff, kan ikke bety noe for andre. Å stille ut er å bestemme hvordan noen skal møte det du har laget. Det er også en del av arbeidet.`,
      { rad: [{ f: F.utstilling({ hoyde: "passe", maal: true, alt: "Tre bilder på en vegg i øyehøyde, med god avstand, lys og merkelapper" }), t: "Midten av bildene i øyehøyde, luft imellom, lys rett på" }, { f: F.utstilling({ hoyde: "hoy", lys: false, merkelapp: false, jevnt: false, luft: false, alt: "Tre bilder som henger høyt, skjevt og tett på en mørk vegg" }), t: "De samme bildene. Hva er galt?" }] },
      `### Heng det opp
      Midten av bildet skal være omtrent **145 cm** over gulvet. Da kan både voksne, barn og en som sitter i rullestol, se det uten å strekke seg. Regn slik: høyden på kroken = 145 + halve bildehøyden − avstanden fra overkanten ned til snora.`,
      { eks: "Et bilde er 40 cm høyt. Snora ligger 6 cm under overkanten når den er stram. Hvor høyt skal kroken sitte?", los: ["Halve høyden: 40 : 2 = 20 cm.", "Overkanten: 145 + 20 = 165 cm.", "Kroken: 165 − 6 = 159 cm over gulvet."] },
      `**Avstanden** mellom bildene avgjør om de leses sammen eller hver for seg. **Lyset** bør komme skrått ovenfra. Relieff, stoff og leire trenger lys fra siden, slik Hedvig holdt lommelykta. **Rekkefølgen** er en fortelling: Hva skal folk se først, og hva skal de gå hjem med?`,
      `### Merkelappen
      Tittel, navn, år, teknikk, størrelse. Så høyst førti ord som åpner bildet uten å fortelle hva man skal mene.`,
      { rad: [{ f: fig(300, 200, R(4, 4, 288, 190, "#fff", 2, 2) + ["Kveld i gangen", "Silje, 2026", "Linosnitt, 10 × 10 cm", "Lyset kommer fra et rom", "vi ikke ser. Hvem er der?"].map((t, i) => TX(22, 40 + i * 32, t, { s: i ? 19 : 22, a: "start", v: i ? 500 : 700 })).join(""), "Merkelapp: Kveld i gangen. Silje, 2026. Linosnitt, 10 ganger 10 centimeter. Lyset kommer fra et rom vi ikke ser. Hvem er der?"), t: "Åpner" }, { f: fig(300, 200, R(4, 4, 288, 190, "#fff", 2, 2) + ["Mitt bilde", "Dette er en gang.", "Jeg syntes det var", "vanskelig, men det", "ble ganske bra."].map((t, i) => TX(22, 40 + i * 32, t, { s: i ? 19 : 22, a: "start", v: i ? 500 : 700 })).join(""), "Merkelapp: Mitt bilde. Dette er en gang. Jeg syntes det var vanskelig, men det ble ganske bra."), t: "Lukker" }] },
      { feil: "Feltet for navn står tomt fordi «alle vet jo hvem som har laget det».", rett: "Navn og år står på alt, også på det som er laget sammen. Om femti år er det ingen som vet." },
      `### Invitasjonen
      Hedvig øver seg på to plakater for et loppemarked. Teksten er den samme, og papiret er like stort.`,
      { rad: [{ f: F.plakat("loppemarked", "hierarki"), t: "Alt er like stort. Hvor begynner du?" }, { f: F.plakat("loppemarked", "god"), t: "Én ting er størst. Resten venter på tur." }], t: "Samme tekst, to plakater" },
      `Et **hierarki** er en rekkefølge du bygger med størrelse, tykkelse og luft. Bestem den før du tegner: Hva må folk vite om de bare ser på plakaten i to sekunder? Hva må de vite hvis de stopper? Skriv *hva*, *når* og *hvor* på tre lapper, og legg dem i ulik rekkefølge til du er sikker.`,
      { gjor: `Lag en invitasjon til utstillingen din i A5. Bruk ett bilde av et arbeid, høyst to skriftstørrelser og én farge i tillegg til svart.

      Heng den på en dør. Be to personer gå forbi i vanlig fart. Spør hva som skjer, når og hvor. Kan de svare på to av tre, virker den. Kan de ikke det, gjør du *én* ting større og *én* ting mindre, og prøver igjen.`, navn: "En invitasjon på A5 (40 minutter)" },
      `### Skiltet
      I åtte måneder har klassen lurt på hva som skulle stå. Mandag 26. april skriver de det på en time. Den vanskeligste linja er den øverste. Matheo foreslår «De femten stolene». Silje vil at det første navnet folk leser, skal være hennes.`,
      { f: V.nyttskilt(), stor: true },
      `Les skiltet slik du ville lest et bilde. Hva er størst? Hvilken rekkefølge har navnene, og hva sier den? Hva har de *ikke* skrevet? De snakket lenge om de skulle nevne feilen på det gamle skiltet. Til slutt ble det gamle hengende på loftet, over bordet i systua, med en lapp under.

      Skriften er enkel og mørk på lys bunn. Den er prøvd utskrevet i full størrelse og lest fra fire meter før noen laget den endelige utgaven.`,
      `### Lørdag 8. mai 2027
      Rampen er av tre og lukter av det. Femten stoler står i en ring, ikke på rad, for da er det ingen som er sist. Nummer 15 er ikke malt. Den har fått olje, så man kan se hakkene og fire små merker på innsiden av sargen, risset inn av fire elever.

      Matheos bestefar går bort til nummer 14. Han står der en stund. «Jeg har sagt til folk i førti år at det var Arne», sier han. «Det var bare noe jeg syntes hørtes rimelig ut.»

      Unni henger en pose på knaggen. Den er sydd av stoffet fra et forkle. Så setter hun seg ned, og stolen sier ikke en lyd.`,
      arbeid(22, "posen på knaggen", { tid: "to til tre timer", trenger: "et stykke bomull eller lin på 23 × 54 cm, en strimmel på 8 × 22 cm, sytråd, skredderkritt, saks, nåler, strykejern, symaskin eller synål, en rundstokk på 12 mm.", bytt: "Et forkle, en skjorte eller et gammelt kjøkkenhåndkle er sterkt nok. Har du ingen stol med hull, henger du posen på en krok.", trygt: "Nålene ligger på tvers av sømmen, og du tar dem ut før de når symaskinfoten. Strykejernet står på høykant når du ikke holder i det." }),
      { eks: "Hullet på stolen sitter omtrent 38 cm over gulvet. Posen skal være 20 cm bred og 24 cm høy, med en løkke som stikker 8 cm opp. Rekker det, og hvor stort stykke trengs?", los: ["Høyden når den henger: 24 + 8 = 32 cm. Da er det 38 − 32 = 6 cm ned til gulvet. Det rekker.", "Posen klippes i ett stykke som brettes i bunnen, så bunnen får ingen søm. To sider: 2 · 24 = 48 cm.", "Faldet øverst: 3 cm i hver ende. 48 + 6 = 54 cm langt.", "Bredden: 20 + 1,5 + 1,5 = 23 cm.", "Løkka: 2 · 8 = 16 cm, pluss 3 cm i hver ende til å sy fast: 22 cm. Strimmelen er 8 cm bred og blir 2 cm når den brettes i fire."] },
      { f: V.pose22(), stor: true },
      `1. Klipp stykket langs trådretningen, 23 × 54 cm. Klipp et lite hakk i hver kant der bretten i bunnen skal være, altså 27 cm fra enden. Hakket skal være høyst 5 mm.
      2. Trykk eller sy merket ditt på nå, mens stoffet ligger flatt. Midten av merket skal være 15 cm fra den ene enden, med toppen mot enden, og midt på bredden.
      3. Brett 1 cm i hver kortende og press. Brett 2 cm til, press og sy. Det er de 3 centimeterne til faldet.
      4. Brett stykket dobbelt med retten mot retten, hakk mot hakk. Sy de to sidene med 1,5 cm sømrom. Fest tråden godt øverst, der posen blir dratt mest.
      5. Løkka: Brett strimmelen på langs til midten fra begge sider, og så en gang til. Press, og sy langs kanten.
      6. Vreng posen. Sy løkka fast på innsiden av bakstykket, 3 cm ned, med et kvadrat og et kryss inni.
      7. Knaggen: Kapp 70 mm av rundstokken og puss endene. 20 mm står i sargen, 10 mm innenfor og 40 mm utenfor: 20 + 10 + 40 = 70. Ikke lim den. Da kan den byttes.`,
      sjekk("Posen", "den er 20 cm bred, henger rett og tåler en halv kilo uten at løkka gir seg.", "Henger den skjevt, sitter ikke løkka midt på. Mål 10 cm fra hver side. Ryker sømmen øverst, har du ikke festet tråden: Sy tre sting fram og tilbake. Glir knaggen ut, er den for tynn. Rull den i ett lag papir med lim, la det tørke, og prøv igjen.", "Bestem hva posen skal romme, og endre målene etter det. En sykurv, et par briller og ei bok trenger tre ulike poser."),
      { gjor: `Lag en utstilling med minst tre av arbeidene dine, i klasserommet, i en gang eller hjemme på en vegg.

      1. Velg. Skriv hvorfor akkurat disse hører sammen.
      2. Legg alt på gulvet, og prøv tre rekkefølger. Fotografer hver av dem.
      3. Regn ut høyden på krokene. Merk med blyant.
      4. Skriv merkelapper på høyst førti ord.
      5. Vis noe fra prosessboka ved siden av minst ett arbeid.
      6. Be en gjest gå gjennom uten at du sier noe. Se hvor hun eller han stopper. Spør etterpå: Hva husker du?

      **Slik vet du at det virker:** Gjesten kan si hva som binder arbeidene sammen, uten å ha fått det fortalt.`, navn: "Din egen utstilling (to timer)" },
      BOKER["kunst-8"].v.ov(15, "den siste stolen", "20 minutter", `Tegn en stol to–tre meter unna, over en hel side, akkurat som i øvelse 1. Skriv dato.

      Legg de to tegningene ved siden av hverandre. Ikke spør hvilken som er finest. Spør: Hva *så* jeg denne gangen som jeg ikke så i november?`),
      `### Når veggen er tom igjen
      En utstilling varer i noen dager. Så skal alt ned, og da er det mye som forsvinner. Bestem på forhånd hva som skal tas vare på, hva som skal brukes, og hva som kan bli til materiale for noe nytt. Alt trenger ikke å spares, men *du* bør velge det, ikke søppelkassa.`,
      { tab: [["Slag", "Slik tar du vare på det"], ["tegning og trykk", "flatt og mørkt, med rent papir mellom arkene"], ["stoff", "rent og tørt, rullet eller løst brettet, ikke i sol"], ["tre", "ikke ved en ovn eller i en fuktig kjeller"], ["leire", "løft med to hender under, aldri i hanken"], ["foto og filer", "to steder, med navn og dato i filnavnet"]], t: "Lys, fukt og manglende navn gjør mest skade." },
      `Skriv bak eller under hvert arbeid med blyant: navnet ditt, året, hva det er laget av, og én setning om hvorfor. Tusj kan slå gjennom papir, og en lapp som er limt på, kan falle av. Det tar et halvt minutt. Klassen i Hallvika brukte åtte måneder på å finne ut det som kunne stått på undersiden av et sete.`,
      `### Etterpå
      Bla helt fram i prosessboka di. På den første siden skrev du hva du visste, og hva du trodde. Les det en gang til. Skriv nederst på arket hva du ville spurt om først, hvis du begynte på nytt.`
    ], oppg: [
      { grad: 1, sp: "Finn fire feil i den utstillingen til høyre øverst i delkapitlet.", svar: "Bildene henger for høyt, de henger skjevt, de står for tett, det mangler lys, og det er ingen merkelapper. Fire av disse fem er nok." },
      { grad: 2, sp: "Et bilde er 30 cm høyt, og snora ligger 4 cm under overkanten. Hvor høyt skal kroken sitte når midten skal være 145 cm over gulvet?", svar: "145 + 15 = 160 cm til overkanten. 160 − 4 = 156 cm." },
      { grad: 3, sp: "En vegg er 4 m lang. Du skal henge fire bilder som er 50 cm brede, med like stor avstand mellom dem og ut til kantene. Hvor stor blir avstanden?", svar: "Bildene tar 4 · 50 = 200 cm. Det er 400 − 200 = 200 cm igjen, fordelt på 5 mellomrom: 200 : 5 = 40 cm." },
      { grad: 4, sp: "Skriv en merkelapp på høyst førti ord til stol nr. 14, slik at den får en gjest til å lete etter noe på stolen.", svar: "For eksempel: «Stol til systua. Dagny Strand, 1951. Bjørk og furu, malt i to lag. Hun var sydame og bygde slik hun sydde. Finn hullet i siden, og gjett hva som hang der.» En god lapp har navn, år og materiale og røper ikke alt." },
      { grad: 5, sp: "Skal det nye skiltet si at det gamle tok feil? Argumenter for begge, og velg.", svar: "For: Folk har lest det gamle i førti år, og en åpen retting viser at historie kan undersøkes på nytt. Mot: Skiltet skal hedre dem som laget stolene, og da bør ikke feilen ta plassen. En mellomting er det 8A gjorde: Skiltet sier det riktige, og det gamle henger på loftet med forklaring. Et godt svar sier hvem som skal lese skiltet, og hva de trenger å vite." }
    ] }
  ],
  sam: ["Å fordype seg er å velge bort og bli lenge nok.", "Et godt oppdrag sier hva, til hvem, hva du undersøker, rammene og når du er ferdig.", "Prosessboka viser valg og feil. Se etter ordet fordi.", "Respons: Jeg ser, det får meg til å, hva hvis.", "Heng midten av bildet omtrent 145 cm over gulvet.", "Skriv navn og år på alt du lager."] }
]);
}
