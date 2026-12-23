/* Norsk 4, kapittel 5 og 6: Ordverkstedet (bøying, ordfamilier, ordbok, pronomen, ordtak) og Stemmer fra hele landet (nynorsk, dialekter, språk, ord på reise). Rammen og tegnesakene står i norsk-4.js. */
{
const { S, P, C, E, R, G, TX, fig, klipp, selma, maake, sau, katt, sild, sol, sky, gran, boble, bg, sekk, BLA, RODT, GRONT, GUL, LILLA, MORK, SJO, f4, port, portrett, skarv, sender, mik, bolger, mast, vakthus, HAVN, INNE, tb, brekk, skrift, LYS, skjema, kortrad, kasser, setn, GF, RF, YF, LF4, NF, lytterkart, O, styrke, tankekart, ringer } = BOKER["norsk-4"].v;
const hjul = (x, y, r = 22) => C(x, y, r, "#2b2b36", 3) + C(x, y, r * .45, "#c8ccd4", 2);
// Lastebil, hjulene står på y = 0, kjører mot høyre
const lastebil = (farge = "#d8432a", inni = "") => R(-190, -150, 250, 122, "#eef1f5", 8, 3.2) + P("M-190 -110H60M-190 -70H60", "none", 2.2) + TX(-65, -80, "FISK & FRAKT", { s: 24, f: MORK }) + R(-190, -34, 330, 14, "#4a4657", 3) + P("M66 -28V-118C66 -128 72 -134 82 -134H122C134 -134 140 -124 144 -110L152 -78C156 -72 158 -66 158 -58V-28Z", farge, 3.2) + klipp(`<path d="M88 -122H120C128 -122 132 -114 136 -80H88Z"/>`, R(80, -130, 70, 60, "#cfe6f4", 0, 0) + inni) + P("M88 -122H120C128 -122 132 -114 136 -80H88Z", "none", 2.8) + R(146, -50, 16, 14, "#ffe08a", 4, 2.4) + hjul(-140, -20) + hjul(-88, -20) + hjul(108, -20);
// Løftekran, foten på y = 0
const havnekran = (h = 260) => P(`M-46 0L-30 ${-h * .62}H30L46 0H30L20 -20H-20L-30 0Z`, "#f3b321") + P(`M-38 -40H38M-34 ${-h * .3}H34M-38 -40L34 ${-h * .3}M38 -40L-34 ${-h * .3}`, "none", 3.4) + R(-34, -h * .62 - 50, 68, 50, "#d8432a", 6) + R(-2, -h * .62 - 42, 28, 24, "#cfe6f4", 3) + P(`M-20 ${-h * .62 - 50}L150 ${-h}L160 ${-h + 10}L14 ${-h * .62 - 50}Z`, "#f3b321") + `<path d="M154 ${-h + 6}V${-h * .45}" stroke="${S}" stroke-width="3"/>` + P(`M154 ${-h * .45}c12 4 12 22 -2 22c-8 0 -10 -8 -8 -12`, "none", 5);
// Vannkran, tuten slutter i (0, 0)
const vannkran = () => P("M-70 -62H-24C0 -62 10 -48 10 -24V-6H-12V-24C-12 -36 -18 -40 -28 -40H-70Z", "#c8ccd4", 3) + R(-54, -84, 12, 24, "#aab0bb", 2) + R(-76, -96, 56, 14, "#d8432a", 7) + R(-84, -70, 14, 38, "#aab0bb", 3) + `<path d="M-1 6c-7 11 -7 18 0 18s7 -7 0 -18z" fill="#6fb6e0" stroke="${S}" stroke-width="2.4"/>`;
const ugle = () => E(0, -34, 26, 32, "#a5774f") + E(0, -26, 16, 20, "#e8cfa6", 0) + P("M-22 -58L-16 -76L-6 -64M22 -58L16 -76L6 -64", "#a5774f", 2.6) + C(-10, -48, 10, "#fff", 2.4) + C(10, -48, 10, "#fff", 2.4) + C(-9, -48, 4, S, 0) + C(9, -48, 4, S, 0) + P("M-4 -40H4L0 -32Z", "#f3b321", 2) + P("M-14 -3v6M-6 -3v6M6 -3v6M14 -3v6", "none", 3);
// Slektstre for ord: roten i stammen, bladene er [ord, x, y, farge?]
const ordtre = (rot, blad, { h = 440 } = {}) => fig(1000, h, R(-5, h - 60, 1010, 70, "#cfe5b8", 0, 0) + P(`M440 ${h - 30}C470 ${h - 110} 470 ${h - 170} 455 ${h - 230}H545C530 ${h - 170} 530 ${h - 110} 560 ${h - 30}Z`, "#b98a5c", 3) + blad.map(([t, x, y]) => `<path d="M500 ${h - 200}Q${(500 + x) / 2} ${y + 30} ${x} ${y}" fill="none" stroke="#b98a5c" stroke-width="12" stroke-linecap="round"/>`).join("") + blad.map(([t, x, y, f]) => { const b = Math.max(78, tb(t, 29) / 2 + 26); return P(`M${x - b} ${y}C${x - b * .8} ${y - 44} ${x + b * .8} ${y - 44} ${x + b} ${y}C${x + b * .8} ${y + 44} ${x - b * .8} ${y + 44} ${x - b} ${y}Z`, f || "#d9efc8", 2.6) + TX(x, y + 10, t, { s: 29 }); }).join("") + R(500 - tb(rot, 36) / 2 - 18, h - 106, tb(rot, 36) + 36, 56, "#fff6dc", 12, 3) + TX(500, h - 66, rot, { s: 36 }), `Et tre med ordet ${rot} på stammen. På bladene: ${blad.map(b => b[0]).join(", ")}`);
// Et oppslag i ordboka med navn på delene
const oppslag = () => fig(1000, 470, R(210, 8, 780, 454, "#fffdf6", 16, 3) + TX(250, 72, "kran", { s: 46, a: "start", f: BLA }) + TX(376, 72, "substantiv, hankjønn eller hunkjønn", { s: 26, a: "start", v: 400 }) + R(250, 98, 700, 58, "#eef6fb", 8, 1.6) + TX(270, 136, "kranen/krana · kraner · kranene", { s: 28, a: "start", v: 400 }) + TX(250, 212, "1", { s: 32, a: "start", f: RODT }) + TX(290, 212, "maskin som løfter tunge ting", { s: 29, a: "start" }) + `<text x="290" y="250" font-size="27" font-style="italic" fill="${S}">En kran løfter båten på land.</text>` + TX(250, 318, "2", { s: 32, a: "start", f: RODT }) + TX(290, 318, "del av et rør som åpner og stenger for vannet", { s: 29, a: "start" }) + `<text x="290" y="356" font-size="27" font-style="italic" fill="${S}">Krana på badet drypper.</text>` + G(900, 268, .34, havnekran(240)) + G(930, 420, .62, vannkran()) + [[62, "oppslagsord", 246, 58], [132, "bøyning", 246, 128], [212, "betydning 1", 246, 204], [270, "eksempel", 286, 244], [322, "betydning 2", 246, 310]].map(([y, t, x2, y2]) => TX(6, y, t, { s: 26, a: "start", f: MORK }) + `<path d="M${10 + tb(t, 26)} ${y - 8}L${x2 - 4} ${y2}" stroke="${RODT}" stroke-width="2.6"/>`).join(""), "Oppslagsordet kran i ei ordbok, med navn på delene: oppslagsord, bøyning, betydning 1, eksempel og betydning 2");
const ruteS = (t, inni, f = "#eaf4fa") => R(4, 4, 312, 232, f, 18, 2.6) + inni + (t ? TX(160, 222, t, { s: 26 }) : "");
Object.assign(BOKER["norsk-4"].v, { lastebil, havnekran, vannkran, ugle, ordtre, oppslag, ruteS });

BOKER["norsk-4"].mer = [...(BOKER["norsk-4"].mer || []), () => [
/* ==================== 5 ==================== */
{
  navn: "Ordverkstedet",
  f: HAVN(470, G(400, 432, 1.36, lastebil("#d8432a", G(112, -78, .5, f4("marek", { munn: "aapen", h: [22, -104] })))) + G(800, 366, .82, vakthus({ topp: skarv({ vinger: false }) })) + boble(500, 66, 420, 92, "Er det farlig?", { til: [40, 74], s: 34 }), "En lastebil venter på kaia. Marek sitter i førerhuset med telefonen."),
  laer: ["navnene på formene når du bøyer ord", "finne ord som er i slekt", "bruke ei ordbok og velge riktig betydning", "velge mellom jeg og meg, de og dem", "forstå ordtak og faste uttrykk"],
  inn: [
    { les: "Notatboka til Marek", tekst: `«Hei! Jeg heter Marek, og jeg kjører lastebil. Jeg står på kaia og venter på ferja. Dere sa på radioen at dere hadde *is i magen*. Er det farlig?»

Omar ser på Selma.

«Det er deilig», sier Selma.

Marek ler så det skurrer i røret. Han er fra Polen. Han har lært norsk i lastebilen, med radioen på, og i hanskerommet har han ei notatbok. Der har han skrevet 312 ord og 41 spørsmål.

«Spørsmålene er vanskelige», sier Marek. «Ingen kan svare. Norske folk sier bare: *Det heter det.*»

«Prøv oss!» sier Leo.

«Hvorfor heter det *to bøker*? Det heter jo ikke *én bøk*.»

Det blir stille i vaktrommet. Mira ser på Una. Una ser på Omar. Omar ser i taket.

«Det … heter det», sier Leo.

«Ser dere?» sier Marek.` },
    "Fra nå av har Radio Skarv en ny post hver fredag: *Ordverkstedet*. Der tar de ett ord fra hverandre og ser hvordan det virker. For det er rart med ting du alltid har kunnet. De er vanskeligst å forklare."
  ],
  del: [
    { navn: "Hvorfor heter det ikke to boker?", ferd: ["s4-boying"], antall: [1, 1, 0, 1, 1], inn: [
      "Du kan bøye ord allerede. Du sier *måsen*, *måser* og *måsene* uten å tenke på det. Nå skal du lære hva formene **heter**. Da kan du spørre om dem, slå dem opp og forklare dem for Marek.",
      { f: fig(1000, 300, [["en måse", "entall, ubestemt", "en hvilken som helst"], ["måsen", "entall, bestemt", "akkurat den"], ["måser", "flertall, ubestemt", "flere"], ["måsene", "flertall, bestemt", "akkurat de"]].map(([o, n, u], i) => R(6 + i * 249, 4, 240, 292, LYS[i], 18, 2.8) + TX(126 + i * 249, 192, o, { s: 34, f: BLA }) + TX(126 + i * 249, 236, n, { s: 25 }) + TX(126 + i * 249, 272, u, { s: 24, v: 400 })).join("") + G(126, 140, 1, maake()) + G(386, 142, 1, maake()) + `<path d="M310 56L346 92M346 72V94H324" fill="none" stroke="${RODT}" stroke-width="7" stroke-linecap="round"/>` + G(566, 104, .62, maake()) + G(650, 90, .62, maake()) + G(610, 146, .62, maake()) + E(872, 110, 104, 56, "#fff6c9", 3) + G(818, 138, .62, maake()) + G(916, 138, .62, maake()) + G(872, 112, .62, maake()), "Fire ruter: en måse, måsen, måser og måsene"), t: "De fire formene til et substantiv." },
      { tab: [["Kjønn", "entall ubestemt", "entall bestemt", "flertall ubestemt", "flertall bestemt"], ["hankjønn", "en båt", "båten", "båter", "båtene"], ["hunkjønn", "ei/en nål", "nåla/nålen", "nåler", "nålene"], ["intetkjønn", "et nebb", "nebbet", "**nebb**", "nebbene"], ["uregelrett", "ei/en bok", "boka/boken", "**bøker**", "bøkene"]], t: "Korte ord med «et» er som regel like i entall og flertall: ett nebb, to nebb." },
      "### Svaret til Marek\nFor mer enn tusen år siden hadde noen ord en lyd som lignet på *i* i flertall. Prøv å si *o* og så *i* fort etter hverandre. Munnen gjør seg klar til i-en for tidlig, og da blir o-en til *ø*. Folk sa det så ofte at det ble slik. I-en falt av til slutt, men ø-en ble igjen, som et fotspor.\n\nDet samme skjedde med *fot – føtter*, *mann – menn*, *hånd – hender* og *natt – netter*. På engelsk også: *foot – feet*.",
      { tab: [["Ordklasse", "Formene heter", "Eksempel"], ["**verb**", "infinitiv · presens · preteritum · perfektum", "å lytte · lytter · lyttet · har lyttet"], ["**adjektiv**", "tre trinn når vi sammenligner", "høy · høyere · høyest"], ["**adjektiv**", "følger substantivet", "en stor båt · et stort nebb · store måser"]], t: "Presens er nåtid. På engelsk betyr «present» *nå*. Preteritum er det som er over." },
      { eks: "Marek spør: «Hva slags form er *skuffene*?»", los: ["**Hvilken ordklasse?** Du kan si *en skuff*. Det er et substantiv.", "**Én eller flere?** Flere. Da er det flertall.", "**En hvilken som helst, eller akkurat de?** Akkurat de. Da er det bestemt.", "*Skuffene* er **flertall, bestemt form**. Grunnformen er *skuff*. Det er den du finner i ordboka."] },
      { feil: "et hus – to **huser**, et dyr – to **dyrer**", rett: "Korte et-ord får som regel ikke -er: to **hus**, to **dyr**. Når du blir usikker, prøver du med et du kan godt: *ett år, to år*. Noen få gjør som de vil, for eksempel *et sted – to steder*. Dem må du bare huske." },
      { visste: "Noen adjektiver skifter helt utseende: *god – bedre – best, liten – mindre – minst, gammel – eldre – eldst*. Lange ord får *mer* og *mest* i stedet: *spennende – mer spennende – mest spennende*. Tenk deg å måtte si «spennenderest» på radio.", f: port("omar", { munn: "gaper" }) }
    ], oppg: [
      O(2, "Skriv de tre formene som mangler.\n\na) en fisker – … – … – …\n\nb) et skjell – … – … – …\n\nc) en tann – … – … – …", "a) fiskeren, fiskere, fiskerne. b) skjellet, skjell, skjellene (eller skjella). c) tannen (eller tanna), tenner, tennene", { linjer: 3 }),
      O(3, "Hvilken form har verbet? Skriv *infinitiv*, *presens* eller *preteritum*.\n\na) Marek **ringte**.\n\nb) Ferja **kommer**.\n\nc) Han liker å **spørre**.", "a) preteritum, b) presens, c) infinitiv"),
      O(4, "Marek har skrevet *en rar hatt, et rar hus, to rar hunder*. To av dem må få en endelse. Rett dem, og forklar regelen for ham.", "et rart hus, to rare hunder. Adjektivet får -t når substantivet er et et-ord i entall, og -e når det er flere.", { linjer: 3 }),
      O(5, "Finn på et substantiv som ikke finnes, for eksempel *en flømp*. Skriv alle fire formene, og bruk dem i en liten tekst. Hvordan kunne du vite hvordan ordet skulle bøyes?", "For eksempel: en flømp, flømpen, flømper, flømpene. Jeg fulgte mønsteret til ord som ligner, som lampe og kropp. Mønstrene sitter i hodet.", { linjer: 6 })
    ] },
    { navn: "Ord i slekt", ferd: ["s4-ordfamilie"], antall: [1, 1, 1, 0, 0], inn: [
      "Marek har funnet ut noe lurt. «Jeg lærte ordet *sende*. Da kunne jeg plutselig åtte ord til!» Han leser fra notatboka: *sender, sending, avsender, sendetid …*",
      { f: ordtre("sende", [["sender", 180, 300], ["sending", 150, 190], ["avsender", 250, 84], ["utsending", 500, 48], ["videresende", 756, 84], ["sendetid", 850, 190], ["sendebud", 816, 300]]), t: "En ordfamilie. Alle har den samme rota." },
      "Ord som er laget av samme rot, er en **ordfamilie**. Vi lager nye medlemmer på tre måter:",
      { tab: [["Slik", "Eksempel", "Hva skjer?"], ["en **forstavelse** foran", "**u**venn, **av**sende, **mis**forstå, **gjen**bruk", "Betydningen endrer seg. *U-* betyr ofte det motsatte."], ["en **endelse** bak", "venn**lig**, send**ing**, bak**er**, vennskap", "Ordet får ofte ny ordklasse: *venn* er substantiv, *vennlig* er adjektiv."], ["to ord blir ett", "sende + tid = sendetid", "Det siste ordet bestemmer: Sendetid er en slags *tid*."]] },
      "### Familien hjelper deg å stave\nDu hører ikke d-en i *sild*. Men i *silda* og *sildestim* er den der, og da må den være med overalt. Er du usikker på et ord, spør slektningene:",
      { f: kasser(["usikker på", "spør", "da vet du"], { n: 3, h: 56, s: 32, fyll: [["mil_t vær", "ven_skap", "go_ venn"], ["mildere", "venner", "gode"], ["mildt", "vennskap", "god"]] }), t: "Slektninger har som regel samme bokstaver i rota, selv når vi ikke hører dem. Ett unntak: Foran t blir to like ofte til én: kjenne – kjent, grønn – grønt." },
      { eks: "Er *soldat* i familie med *sol*?", los: ["**Ser de like ut?** Ja, begge begynner med *sol*.", "**Betyr de noe som henger sammen?** *Solbrent*, *solrik* og *solskinn* handler alle om sola. En soldat gjør ikke det.", "**Da er de ikke i slekt.** *Soldat* kommer fra et gammelt ord for *lønn*. Soldater var folk som fikk betalt for å slåss.", "Slektninger må ligne på **to** måter: i skrivemåte *og* i betydning."] },
      { les: "Slektstreet til Selma", av: "Lest på lufta av Selma, med pause etter hvert ord", tekst: `*Sild.* Det er rota.

*Sildlig.* Det betyr veldig fint. «For et sildlig vær.»

*Usild.* En dag uten sild.

*Å silde.* Å gi noen sild. «Hun sildet meg.» Det har aldri hendt.

*Sildskap.* Når to liker den samme silda, men deler den.

*Takk for meg.*` },
      { tenk: "Ingen av ordene til Selma står i ordboka. Hvorfor forstår du dem likevel?", svar: "Fordi du kjenner rota og bitene. Du vet hva -lig, u- og -skap pleier å gjøre med et ord: venn – vennlig – uvenn – vennskap." },
      { feil: "«Alle ord som begynner med *u-*, betyr det motsatte.»", rett: "*Uvenn* og *uklar*, ja. Men *ull*, *ute* og *ugle* har ingen forstavelse. En *gle* finnes ikke. Ta bort u-en, og se om det står igjen et ord **som hører sammen med det første**. *Ute* blir til *te*, men ute har ikke noe med te å gjøre. *Uvær* er enda rarere: Det er ikke det motsatte av vær, men *dårlig* vær." }
    ], oppg: [
      O(2, "Finn ordet som **ikke** er i slekt med de andre.\n\na) fisk, fisker, fiske, fjell\n\nb) lys, belyse, lysning, lyve\n\nc) lære, lærer, lærling, lær (skinn)", "a) fjell, b) lyve (å si noe som ikke er sant), c) lær"),
      O(3, "Lag det motsatte med *u-* eller *mis-*.\n\na) rolig\n\nb) forstå\n\nc) lykke\n\nd) mulig", "a) urolig, b) misforstå, c) ulykke, d) umulig"),
      O(4, "Lag et ordtre med rota **spill** eller **båt**. Finn minst seks ord. Hvem får flest?", "For eksempel spill: spille, spiller, fotballspill, spillebrett, medspiller, avspille, spilleregel. Båt: robåt, båtfolk, seilbåt, båttur, livbåt, båthus.", { f: ordtre("", [["", 180, 260], ["", 230, 110], ["", 500, 60], ["", 770, 110], ["", 820, 260]], { h: 400 }) }),
      O(5, "Gjør som Selma. Velg et ord du er glad i, og lag fire nye slektninger som ikke finnes. Forklar hva de betyr.", "For eksempel av vaffel: vafflig (som lukter godt), uvaffel (en skuffelse), å vafle (å invitere noen inn), vaffelskap (vennskap over kjøkkenbordet).", { linjer: 5 })
    ] },
    { navn: "Krana som ikke dryppet", ferd: ["s4-ordbok"], antall: [1, 0, 1, 1, 0], inn: [
      { f: fig(480, 400, R(4, 4, 472, 392, "#dff0f8", 18, 0) + R(4, 330, 472, 66, "#cbb188", 0, 0) + G(300, 334, 1.05, havnekran(280)) + G(110, 384, 1.12, f4("marek", { munn: "o", h: [46, -120], over: R(40, -168, 14, 60, "#8b93a1", 4) + P("M34 -170h26v-10l-8 -8h-10l-8 8Z", "#8b93a1", 2.6) })), "Marek står med en rørtang under en høy løftekran"), t: "Marek kom med rørtang.", side: true },
      "Fredag leste Leo opp: «Krana på kaia er ødelagt. Kan noen hjelpe?»\n\nEn halvtime senere sto Marek der med rørtang, bøtte og to håndklær. Han så opp. Krana var tjue meter høy.\n\n«Den drypper ikke», sa han.",
      "*Kran* betyr to forskjellige ting, og Marek kunne bare den ene. Slikt skjer med alle. Løsningen er **ordboka**. Slik ser et oppslag ut:",
      { f: oppslag(), t: "Oppslaget er forenklet. I ordboka på nettet står det enda mer." },
      "I ordboka finner du skrivemåten, bøyningen og betydningen. *Bokmålsordboka* og *Nynorskordboka* er gratis på nettet, og biblioteket har ordbøker på papir.",
      "### Slå opp grunnformen\nDu finner ikke *bøkene* som eget ord i ei papirordbok. Da ville ordboka blitt fem ganger så tykk. Gjør ordet om til **grunnformen** først:",
      { tab: [["I teksten står det", "Grunnformen er", "Slå opp"], ["bøkene, hendene, måser", "én av dem", "**bok, hånd, måse**"], ["gikk, sov, har sunget", "formen etter *å*", "**gå, sove, synge**"], ["større, vakreste, små", "den vanlige formen", "**stor, vakker, liten**"]] },
      "På papir står ordene i alfabetisk rekkefølge. Er første bokstav lik, ser du på den andre, så den tredje. *Sild* står foran *skarv*, fordi *i* kommer foran *k*. Husk at *æ, ø* og *å* kommer helt til slutt.",
      { eks: "Hva betyr *nål* her? *Nåla pekte på 40, og Marek bremset.*", los: ["**Slå opp.** Kort sagt står det: 1 redskap til å sy eller feste med. 2 merke til å feste på jakka. 3 viser. 4 noe som ligner en nål, som på et juletre.", "**Prøv hver betydning i setningen.** Peker en synål på 40? Nei. Et jakkemerke? Nei.", "**Nummer 3 passer.** Det er viseren på fartsmåleren. *Setningen* avgjør, ikke hvilken betydning som står først."] },
      { les: "En lapp i postkassa", av: "Skrevet med blyant, uten navn", tekst: `Til Ordverkstedet!

Kan dere finne ut hva *flåsete* betyr? Noen sa det om meg i dag. Jeg vet ikke om jeg skal bli glad eller sur.` },
      "Mira slår opp. Der står det: *flåsete: fleipete, flåkjeftet*. Nå har hun **to** ord hun må slå opp. Slik er det av og til. *Fleipete* er en som tuller mye. *Flåkjeftet* er en som sier frekke ting uten å tenke seg om.\n\n«Litt av begge deler, altså», sier Omar. «Svar at det kommer an på tullet.»",
      { feil: "Å ta den første betydningen og lukke boka.", rett: "Les **alle** betydningene, og se på eksemplene. Prøv dem i setningen din. «Krana er tjue meter høy» gir ingen mening på badet." }
    ], oppg: [
      O(2, "Hvilket ord slår du opp?\n\na) føttene\n\nb) drakk\n\nc) eldst\n\nd) sauene", "a) fot, b) drikke, c) gammel, d) sau"),
      O(3, "Skriv ordene i alfabetisk rekkefølge: *skrei, sel, skarv, ål, sild, øse, skjell*", "sel, sild, skarv, skjell, skrei, øse, ål", { linjer: 2 }),
      O(4, "Disse ordene har minst to betydninger. Skriv én setning for hver betydning, eller tegn: *lue, blad, bank*.", "For eksempel: Jeg har lue på hodet. Lua slikket oppover veggen (flamme). Bladet falt av treet. Jeg leser et blad. Pengene er i banken. Vi hørte bank på døra.", { linjer: 6 }),
      O(5, "Skriv ditt eget ordbokoppslag for et ord familien din bruker, men som andre kanskje ikke forstår. Ta med ordklasse, bøyning, betydning og eksempel.", "For eksempel: *kosehjørne*, substantiv, intetkjønn, kosehjørnet, kosehjørner, kosehjørnene. Betydning: plassen i sofaen der det alltid ligger et pledd. *Hvem har tatt kosehjørnet?*", { linjer: 5 })
    ] },
    { navn: "Meg og Una, eller Una og jeg?", ferd: ["s4-pronomen"], antall: [1, 1, 1, 0, 1], inn: [
      "Uten **pronomen** ville nyhetene høres slik ut:\n\n> Marek kom til kaia. Marek hadde med rørtanga til Marek. Marek så opp. Marek lo.\n\nPronomen er små ord vi bruker *i stedet for* navn. Mange av dem har to former. Hvilken du skal bruke, kommer an på hva personen gjør i setningen.",
      { tab: [["Den som **gjør** noe", "Den det skjer noe **med**"], ["**jeg** dytter", "måsen dytter **meg**"], ["**du** roper", "hun ser **deg**"], ["**hun / han** synger", "vi hører **henne / ham** (eller *han*)"], ["**vi** venter", "ferja venter på **oss**"], ["**dere** ler", "jeg liker **dere**"], ["**de** kommer", "vi vinker til **dem**"]], t: "Etter små ord som *til, på, med* og *fra* bruker vi den høyre spalten." },
      "### Trikset med vi og oss\n*De* og *dem* er de vanskeligste, for i mange dialekter sier folk det samme i begge tilfeller. Det er helt i orden når du snakker. Når du skriver bokmål, må du velge. Bytt til **vi** og **oss**, og hør:",
      { f: kasser(["prøv", "hør", "skriv"], { n: 2, h: 60, s: 32, fyll: [["… skal reise.", "Jeg så …"], ["Vi skal reise.", "Jeg så oss."], ["De skal reise.", "Jeg så dem."]] }), t: "Passer «vi», skriver du «de». Passer «oss», skriver du «dem»." },
      { eks: "Rett opp Leo: «Meg og Una så en spekkhogger. Den svømte bort til Una og jeg.»", los: ["**Ta bort Una.** Når det er to personer, blir det lettere å høre hvis du fjerner den ene.", "*Meg så en spekkhogger?* Nei! *Jeg* så en spekkhogger. Altså: **Una og jeg** så en spekkhogger.", "*Den svømte bort til jeg?* Nei! Bort til *meg*. Altså: Den svømte bort til **Una og meg**.", "Vi nevner som regel den andre først. Det er bare høflig, ikke en regel om rett og galt."] },
      { feil: "«Una og jeg» er alltid finest, så «Hun ga boller til Una og **jeg**».", rett: "Mange har hørt at «meg og Una» er feil, og så retter de for mye. Ta bort Una: Hun ga boller til **meg**. Da er det *Una og meg*." },
      { f: port("selma", { munn: "smil" }), t: "Selma er Selma.", side: true },
      "Marek spør: «Er Selma *han* eller *hun*?»\n\n«Jeg er Selma», sier Selma.\n\nNavnet virker alltid. I 2022 fikk ordbøkene også ordet **hen**. Det kan brukes når du ikke vet om personen er en han eller en hun, eller når noen helst vil bli kalt det.",
      "### Hvem sin?\n*Petter fant lua **si**.* Da er det Petter som eier lua. *Petter fant lua **hans**.* Da eier noen andre den. *Sin, si, sitt* og *sine* peker alltid tilbake på den som gjør noe. Det lille ordet kan avgjøre om Petter er grei eller har tatt feil lue."
    ], oppg: [
      O(2, "De eller dem?\n\na) … står på kaia.\n\nb) Marek vinket til …\n\nc) Da ferja kom, kjørte … om bord.", "a) De, b) dem, c) de"),
      O(3, "Skriv teksten på nytt med pronomen, så navnene ikke kommer igjen så ofte: *Una fant en krabbe. Una viste krabben til Omar. Omar ville ikke holde krabben.*", "For eksempel: Una fant en krabbe. Hun viste den til Omar. Han ville ikke holde den.", { linjer: 3 }),
      O(4, "Hvem eier sykkelen? Forklar forskjellen, eller tegn begge.\n\na) Nora syklet på sykkelen sin.\n\nb) Nora syklet på sykkelen hennes.", "a) Nora eier sykkelen. b) En annen jente eller dame eier den.", { linjer: 2 }),
      O(5, "Skriv en kort tekst der leseren **ikke** kan vite hvem «han» er. Skriv den så om, så det blir klart.", "For eksempel: Ali møtte Jonas da han hadde kjøpt is. (Hvem hadde is?) Bedre: Da Jonas hadde kjøpt is, møtte han Ali.", { linjer: 4 })
    ] },
    { navn: "Is i magen og ugler i mosen", ferd: ["l4-ordtak"], antall: [1, 0, 1, 1, 0], inn: [
      "Nå skal Marek få svar på det første spørsmålet sitt. Selma har ikke is i magen. (Eller jo. Men det er en annen sak.)",
      { rad: [{ f: fig(320, 240, ruteS("", G(160, 222, 1.24, selma({ munn: "smil" })) + P("M148 142h30v34h-30Z", "#cfeafa", 3) + P("M148 142l8 -8h30l-8 8M178 176l8 -8v-34", "#e8f6fd", 2.4)), "Selma med en isbit tegnet på magen"), t: "å ha is i magen" }, { f: fig(320, 240, ruteS("", R(4, 176, 312, 60, "#7fa35c", 0, 0) + E(80, 184, 70, 18, "#94b86d", 0) + E(236, 190, 80, 20, "#94b86d", 0) + G(110, 190, 1, ugle()) + G(214, 200, 1.2, ugle()), "#dcebf2"), "To ugler sitter i mosen"), t: "ugler i mosen" }, { f: fig(320, 240, ruteS("", G(150, 206, 1.1, f4("leo", { munn: "o", v: [-46, -150], h: [44, -150] })) + G(150, 66, 1, `<path d="M-34 -8C-24 16 -10 20 -4 6M34 -8C24 16 10 20 4 6" fill="none" stroke="#3f74c8" stroke-width="17" stroke-linecap="round"/>` + E(-36, -14, 18, 9, "#d8432a", 2.6) + E(36, -14, 18, 9, "#d8432a", 2.6)), "#fff3cf"), "Leo med to ekstra bein på nakken"), t: "å ta beina på nakken" }] },
      "Hører du slikt for første gang, ser du akkurat disse bildene. Uttrykkene betyr noe *annet* enn det ordene sier. Tar du dem **bokstavelig**, altså ord for ord, blir det tull.",
      { tab: [["Uttrykk", "Betyr", "Når sier du det?"], ["å ha **is i magen**", "å holde seg rolig og vente", "Billettene er nesten utsolgt. Du venter likevel til i morgen."], ["det er **ugler i mosen**", "noe er mistenkelig", "Kakefatet er tomt, og lillebror er veldig stille."], ["å ta **beina på nakken**", "å løpe fort sin vei", "Bølgen kommer."], ["å komme **midt i smørøyet**", "å være heldig med tid og sted", "Du går forbi bakeriet idet de deler ut boller."], ["å **svelge kameler**", "å gå med på noe du egentlig ikke liker", "Dere må ha fløyte i sendinga for å få ha hørespill."]] },
      { visste: "Hvorfor ugler? Det var ikke ugler fra starten av. Uttrykket kommer fra dansk, og der het det først **ulver** i mosen. *Mose* er det danske ordet for *myr*, og ulver i myra er det grunn til å passe seg for. Hvordan ulvene ble til ugler, vet ingen helt sikkert. Kanskje var det fordi ordene ligner på hverandre på dansk." },
      "### Ordtak gir råd\nEt **ordtak** er en hel setning med et råd eller noe folk har erfart. Folk har brukt dem lenge, og derfor kan ordene virke gamle.\n- *Mange bekker små gjør en stor å.* Mye smått blir til noe stort. (*Å* er en liten elv.)\n- *Brent barn skyr ilden.* Har du gjort deg vondt én gang, passer du på neste gang.\n- *Når katten er borte, danser musene på bordet.* Når sjefen er ute, gjør alle som de vil.",
      { eks: "Hva betyr *Liten tue kan velte stort lass*?", los: ["**Lag bildet i hodet.** Et stort lass med høy på en vogn. En liten tue i veien. Hjulet treffer den, og alt velter.", "**Hva er stort, og hva er lite?** Noe bitte lite ødelegger noe stort.", "**Finn noe som ligner i livet ditt.** Radio Skarv var klar for en stor sending. Men noen hadde glemt batteriene.", "Ordtaket betyr: **En liten ting kan stoppe noe stort.** Så sjekk batteriene."] },
      { les: "Marek svarer", tekst: `«Vi har også slike», sier Marek. «På polsk sier vi: *Nie mój cyrk, nie moje małpy.* Det betyr: Ikke mitt sirkus, ikke mine apekatter.»

«Hva betyr det, da?» spør Una.

«Det betyr: Dette har jeg ingenting med å gjøre.»

Omar skriver det rett inn i programmet for neste uke. Så sier Marek noe rart, helt på slutten:

«Forresten. Hver fredag når jeg kjører forbi, sitter det noen på en stol bak huset deres. Rett under vinduet. Med termos. Er det en av dere?»

De ser på hverandre. Alle er inne.

«Ikke mitt sirkus», sier Marek og legger på.` },
      { snakk: "Hvilke uttrykk og ordtak bruker de voksne rundt deg? Samle på dem i en uke, også på andre språk enn norsk. Oversett dem ord for ord først, og la de andre gjette hva de betyr." },
      { f: lytterkart(5), t: "Nål nummer fem. Marek hører på fra alle havnene han kommer til." }
    ], oppg: [
      O(2, "Hva betyr uttrykkene i setningene?\n\na) «Nå må du **legge alle kortene på bordet**», sa Mira.\n\nb) Ravdna **sov som en stein**.", "a) fortelle alt, ikke holde noe hemmelig. b) sov veldig godt og tungt", { linjer: 2 }),
      O(4, "Fortell en liten hendelse på fire–fem setninger. Den skal passe til ordtaket *Den som graver en grav for andre, faller selv i den.* Ikke skriv ordtaket.", "For eksempel: Jonas la såpe på gulvet for at broren skulle skli. Så ringte telefonen, og Jonas løp for å ta den. Han lå lenge på gulvet og luktet sitron.", { linjer: 5 }),
      O(5, "Lag ditt eget ordtak. Det skal være én setning med et bilde i, og det skal gi et råd. Forklar hva det betyr.", "For eksempel: *Den som kaster brød til én måse, får besøk av hundre.* Det betyr at du skal tenke deg om før du begynner med noe som andre også vil ha.", { linjer: 3 }),
      O(5, "Hvem tror du sitter på stolen bak huset hver fredag? Samle sporene du har funnet så langt i boka.", "For eksempel: Havnesjefen. Hun laget rampen, hun har nøklene til ismaskinen, og hun sier alltid at hun ikke vet noe. Kanskje hun hører på sendinga, men ikke vil si det. (Du får svaret i kapittel 9.)", { linjer: 3 })
    ] }
  ],
  sam: ["**Substantiv** har fire former: en måse, måsen, måser, måsene. Entall er én, flertall er flere. Bestemt er akkurat den.", "**Verb:** infinitiv (å lytte), presens (lytter), preteritum (lyttet), perfektum (har lyttet).", "**Ordfamilier** har samme rot. Er du usikker på skrivemåten, spør en slektning.", "**Ordbok:** Slå opp grunnformen, les alle betydningene, og prøv dem i setningen.", "**Pronomen:** Jeg gjør, noe skjer med meg. Bytt med vi og oss for å velge mellom de og dem.", "**Faste uttrykk** betyr noe annet enn ordene sier. **Ordtak** gir et råd."]
},
/* ==================== 6 ==================== */
{
  navn: "Stemmer fra hele landet",
  f: HAVN(500, G(170, 420, 1.02, vakthus({ lys: true })) + `<path d="M250 330L620 250V400Z" fill="#ffe9a8" opacity=".28"/>` + bolger(262, 160, { n: 4, s: 1.3, f: "#ffe9a8" }) + G(720, 372, .9, P("M-80 -22H96C90 6 72 22 56 22H-46C-66 22 -76 4 -80 -22Z", "#8a5c38") + G(-30, 0, .8, f4({ hud: "#f0c9a4", haar: "#6b4a2f", fris: "kort", genser: "#3f7d4a", bukse: "#2f3b57", voksen: true, lue: "#3a3f55" }, { sitt: true })) + G(40, 6, .74, f4({ hud: "#f0c9a4", haar: "#d9b36a", fris: "kort", genser: "#b0492e", bukse: "#2f3b57" }, { sitt: true, munn: "o" })) + P("M-80 -22H96C90 6 72 22 56 22H-46C-66 22 -76 4 -80 -22Z", "#8a5c38")), "Natt og skodde i 1961. Det lyser fra vaktrommet, og en liten båt er på vei mot lyset.", { natt: true, skodde: true }),
  laer: ["lese fortellinger, dikt og beskjeder på nynorsk", "skrive en liten tekst på nynorsk", "snakke om dialekter der du bor", "bli kjent med samisk, kvensk og norsk tegnspråk", "finne ut hvor ord kommer fra"],
  inn: [
    "Selma skal bytte en lampe bak senderen. Skruen faller ned i en sprekk i gulvet. Selma stikker hele armen ned, og sier et ord som ikke står i ordboka.\n\nDet Selma drar opp, er ikke en skrue. Det er ei bok, pakket inn i oljelerret. Utenpå står det: *Vaktbok 1961. Gudrun Nes.*",
    { les: "Natta i skodda", av: "Frå vaktboka til Gudrun, 21 år. Natt til 14. mars 1961", tekst: `**02.00.** Skodda ligg så tett at eg ikkje ser masta. Eg har fyrt i omnen og kokt kaffi.

**02.10.** Eg høyrer ein motor. Han er langt borte. Så høyrer eg han ikkje meir.

**02.15.** Eg kallar på radioen: «Dette er vakta på hamna. Er det nokon der ute?» Ingen svarar.

**02.30.** Kanskje kan dei ikkje svare. Men kanskje kan dei høyre meg, sjølv om eg ikkje høyrer dei. Eg held fram med å snakke.

Eg fortel kva veg vinden kjem frå. Eg fortel kvar skjera ligg. Når eg ikkje har meir å fortelje, les eg høgt frå avisa. Eg syng òg litt. Eg syng ikkje godt.

**04.50.** Eg er hås. Kaffien er kald.

**05.05.** Noko støyter mot kaia! Det er ein liten båt med to menn og ein gut. Dei er blaute og bleike. Guten ser lenge på meg. «Er det du som syng?» spør han.

**05.20.** Dei har fått kaffi og turre klede. Faren seier at dei styrte etter røysta. «Vi kunne ikkje svare», seier han. «Men vi høyrde kvart ord.»

Eg har lært noko i natt. Når ingen svarar, tyder det ikkje at ingen lyttar.

**06.00.** Skarven sit på masta. Han har visst heller ikkje sove.` },
    "På fredag leser Omar hele natta fra vaktboka på lufta. Da han er ferdig, ringer telefonen. Det er Edvard Lie. Først sier han ingenting.\n\n«Det var jeg», sier han til slutt, «som spurte om hun sang.»"
  ],
  del: [
    { navn: "Du kan mer nynorsk enn du tror", ferd: ["l4-nynorsk"], antall: [1, 0, 0, 1, 0], inn: [
      "Forsto du natta i skodda? Da har du nettopp lest en hel fortelling på **nynorsk**.\n\nNorsk kan skrives på to måter, **bokmål** og **nynorsk**. De er like mye verdt, og det står i loven. Alle elever i Norge skal kunne lese begge. Hvor kommer de fra?",
      { f: port({ hud: "#f0c9a4", haar: "#6b4a2f", fris: "kort", skjegg: true, genser: "#4a4657", bukse: "#3a3f55", voksen: true, briller: S }), t: "Ivar Aasen (1813–1896)", side: true },
      "For to hundre år siden skrev folk i Norge dansk. **Ivar Aasen** fra Ørsta syntes det var rart at ingen kunne skrive slik folk snakket. Han gikk rundt i landet i flere år og samlet ord fra dialektene. Av dem laget han et skriftspråk. I dag heter det nynorsk.\n\nBokmål er også laget i Norge. Det vokste fram da folk gjorde dansken mer og mer norsk.",
      "### Slik knekker du koden\nNynorsk følger mønstre. Kan du noen få av dem, åpner resten seg:",
      { tab: [["Mønster", "Bokmål", "Nynorsk"], ["**hv** blir **kv** eller **k**", "hva, hvor, hvem, hvorfor", "kva, kvar, kven, kvifor"], ["**e** blir **ei**", "en, sten, ben, vet", "ein, stein, bein, veit"], ["**ø** blir ofte **øy**", "høre, røst, øre", "høyre, røyst, øyre"], ["korte verb i nåtid", "kommer, leser, sover", "kjem, les, søv"], ["**-er** blir ofte **-ar**", "gutter, båter", "gutar, båtar"]] },
      { eks: "Hva betyr *Korleis veit du kvar dei er?*", los: ["**Finn det du kjenner:** du, er. Så *veit*, som er *vet*.", "**Bruk mønsteret:** kv- er hv-. *Kvar* er altså *hvar* … *hvor*!", "**Dei** er *de*. Nå har vi: … vet du hvor de er?", "**Resten sier seg selv:** *Korleis* må være *hvordan*. Hvordan vet du hvor de er?"] },
      { les: "Nordmannen", av: "Ivar Aasen, frå Symra, 1863. Første vers, med dagens skrivemåte", dikt: true, tekst: `Mellom bakkar og berg ut med havet
heve nordmannen fenge sin heim,
der han sjølv heve tuftene grave
og sett sjølv sine hus oppå deim.` },
      "Dette verset synger mange ennå. *Heve fenge* betyr *har fått*, og *tufter* er grunnen et hus står på. Les det høyt, og hør hvordan det vugger. Hva slags liv ser du for deg?",
      { snakk: "**Gåter på nynorsk.** Les dem for hverandre, og gjett:\n- Kva er det som går og går og aldri kjem til døra?\n- Kva er det som blir våtare di meir det tørkar?\n- Kva er det alle ser, men ingen kan ta på? Det er lengst om kvelden." },
      { feil: "«Jeg stopper ved hvert ord jeg ikke kan.»", rett: "Les hele setningen ferdig. *Dei har fått kaffi og turre klede.* Du kom inn våt og kald, og du får kaffe og … *turre klede*. Tørre klær, selvfølgelig. Setningen forklarer ordet." }
    ], oppg: [
      O(2, "Hva heter ordene på bokmål?\n\na) ikkje\n\nb) kven\n\nc) mykje\n\nd) berre\n\ne) frå", "a) ikke, b) hvem, c) mye, d) bare, e) fra"),
      O(3, "Svar på spørsmålene fra «Natta i skodda».\n\na) Kvifor held Gudrun fram med å snakke når ingen svarar?\n\nb) Kva gjer ho når ho ikkje har meir å fortelje?\n\nc) Korleis fann båten vegen?", "Du kan svare på bokmål eller nynorsk. For eksempel: a) Fordi noen kanskje kan høre henne, selv om de ikke kan svare. b) Hun leser fra avisa og synger. c) De styrte etter stemmen hennes.", { linjer: 3 }),
      O(4, "Gåtene over: Hva er svarene? Skriv svarene på nynorsk hvis du kan.", "Klokka. Handkleet (håndkleet). Skuggen (skyggen)."),
      O(5, "Gudrun skriver: *Når ingen svarar, tyder det ikkje at ingen lyttar.* Hva har det med Radio Skarv å gjøre? Og kan det være sant for noe i ditt eget liv?", "For eksempel: De har ti plasser på lytterlista og vet ikke hvem som hører på. Kanskje er det flere enn de tror. I mitt liv: Da jeg skrev til bestemor, svarte hun ikke, men hun hadde hengt brevet på kjøleskapet.", { linjer: 5 })
    ] },
    { navn: "Kjære Gudrun", ferd: ["s4-nynorsk"], km: "KM14161", antall: [1, 1, 1, 0, 1], inn: [
      "Gudrun Nes er 87 år. Hun bor på andre siden av fjorden. Una vil skrive til henne, og hun vil gjøre det på nynorsk. «Det er *hennes* språk», sier Una. «Da må jeg gå dit.»\n\nUna begynner med ordene hun trenger oftest:",
      { tab: [["bokmål", "nynorsk", "bokmål", "nynorsk"], ["jeg", "**eg**", "hva", "**kva**"], ["ikke", "**ikkje**", "hvem", "**kven**"], ["en / et", "**ein / eit**", "hvor", "**kvar**"], ["hun", "**ho**", "hvorfor", "**kvifor**"], ["de", "**dei**", "hvordan", "**korleis**"], ["noe / noen", "**noko / nokon**", "fra", "**frå**"], ["mye", "**mykje**", "bare", "**berre**"], ["være", "**vere**", "å si – sier", "**å seie – seier**"], ["en uke", "**ei veke**", "hjemme", "**heime**"]] },
      "### Endelsene\nPå bokmål får nesten alle ord *-er* i flertall. På nynorsk kommer det som regel an på kjønnet:",
      { tab: [["", "entall", "", "flertall", ""], ["hankjønn", "ein hund", "hunden", "hund**ar**", "hund**ane**"], ["hunkjønn", "ei jente", "jenta", "jent**er**", "jent**ene**"], ["intetkjønn", "eit hus", "huset", "**hus**", "hus**a**"]], t: "Noen ord går sin egen vei: ein ven – vener, ei bok – bøker." },
      "Verbene i nåtid slutter på *-ar* eller *-er* (eg snakk**ar**, eg høyr**er**), men mange av de vanligste er helt korte: *eg kjem, eg les, eg skriv, eg søv, eg et.*",
      { les: "Brevet til Gudrun", av: "Una, 9 år", tekst: `Kjære Gudrun!

Eg heiter Una, og eg er ni år. Vi har funne vaktboka di. Ho låg under golvet i vaktrommet. Vi har lese alt.

Eg likte best då du song. Eg syng heller ikkje så godt, men eg spelar fløyte.

Eg lurer på noko. Korleis kunne du halde fram heile natta når ingen svara?

Helsing Una

PS: Skarven sit der enno.` },
      { eks: "Skriv på nynorsk: *Jeg vet ikke hvor hundene er.*", los: ["**Bytt de små ordene først:** jeg → *eg*, ikke → *ikkje*, hvor → *kvar*.", "**Så verbet:** vet → *veit*. *Er* er likt.", "**Så substantivet:** hundene er hankjønn, flertall, bestemt → *hundane*.", "**Eg veit ikkje kvar hundane er.** Les det høyt. Klinger det?"] },
      { feil: "Eg vet ikke hva dei gjør.", rett: "Her er tre ord bokmål og resten nynorsk. **Velg ett språk**, og hold på det: Eg *veit ikkje kva* dei *gjer*. Er du usikker på et ord, slår du opp i *Nynorskordboka*." },
      { les: "Svaret", av: "Gudrun Nes", tekst: `Kjære Una og alle i Radio Skarv!

Eg trudde den boka var borte for lenge sidan.

Du spør korleis eg kunne halde fram. Eg tenkte at det sat *éin* der ute og høyrde på. Ikkje mange. Berre éin. Då er det lett å snakke.

Eg hadde ofte dotter mi med på vakt når ho var lita. Ho sov i ei kasse med tau og ville at eg skulle nynne. Ho er vaksen no, og ho seier ikkje så mykje. Men eg trur ho nynnar enno.

Eg har skrudd på radioen. Han står på kjøkenbordet.

Helsing Gudrun

PS: Det er ikkje den same skarven.` },
      { f: lytterkart(6), t: "Nål nummer seks blir satt på andre siden av fjorden." }
    ], oppg: [
      O(2, "Skriv flertall på nynorsk.\n\na) ein båt – to …\n\nb) ei vise – to …\n\nc) eit skip – to …\n\nd) ein fugl – to …", "a) båtar, b) viser, c) skip, d) fuglar"),
      O(3, "Skriv om til nynorsk.\n\na) Jeg liker ikke fisk.\n\nb) Hvem er du?\n\nc) Hun kommer fra Bergen.", "a) Eg liker ikkje fisk. (*Eg likar* er også riktig.) b) Kven er du? c) Ho kjem frå Bergen.", { linjer: 3 }),
      O(4, "Skriv ditt eget brev til Gudrun på nynorsk. Bruk rammen.", "Sjekk: Har du skrevet *eg* og *ikkje* hele veien? Har flertallsordene riktig endelse? For eksempel: Eg heiter Mina, og eg er ti år. Eg likte best då båten kom fram. Eg lurer på kvifor du ikkje sovna. Helsing Mina", { f: skjema([["Eg heiter", 1], ["Eg likte best då", 1], ["Eg lurer på", 2], ["Helsing", 1]]) }),
      O(5, "Sammenlign brevet til Una med hvordan det ville vært på bokmål. Skriv om de fire første setningene. Hvor mange ord ble endret, og hvor mange er helt like?", "Jeg heter Una, og jeg er ni år. Vi har funnet vaktboka di. Den lå under gulvet i vaktrommet. Vi har lest alt. Endret: eg (to ganger), heiter, funne, ho, låg, golvet (*golvet* går også på bokmål), lese. Resten er likt, altså godt over halvparten.", { linjer: 5 })
    ] },
    { navn: "Hvorfor snakker du så rart, Omar?", ferd: [], km: "KM14165", inn: [
      "Den røde lampa tennes. Omar retter ryggen. «God aften, kjære lyttere», sier han med en stemme ingen har hørt før.\n\n«Hvorfor snakker du sånn?» spør Una da lampa er av.\n\n«Sånn snakker de på radio», sier Omar.\n\nDe ringer til Gudrun og spør. Hun ler. «Eg har aldri snakka annleis på radio enn heime», sier hun. «Då hadde dei ikkje kjent meg att i skodda.»",
      "Fredagen etter snakker Omar slik han gjør hjemme. Femten sekunder ut i sendinga ringer Petter. «*Endelig*», sier han.",
      "### Samme språk, mange måter\nEn **dialekt** er måten folk snakker på et sted. Den har egne ord, egne lyder og sin egen melodi. Ingen dialekt er riktigere enn en annen. Det finnes ikke noe sted i Norge der folk snakker «uten dialekt».\n\nHer er samme setning, skrevet omtrent slik den høres ut:",
      { tab: [["Sted", "«Jeg vet ikke hva det er»"], ["Oslo", "Jæ veit ikke hva de er."], ["Toten", "Je veit itte å dæ er."], ["Bergen", "Eg vet ikkje ka det e."], ["Trondheim", "Æ veit itj ka det e."], ["Tromsø", "Æ veit ikkje ka det e."]], t: "Dette er bare eksempler. Også på samme sted snakker folk forskjellig." },
      { f: kasser(["jeg", "ikke", "hva"], { n: 5, h: 54, s: 32, fyll: [["eg", "æ", "je", "i", "jæ"], ["ikkje", "itj", "itte", "ente", "ikke"], ["ka", "kva", "å", "ke", "hva"]] }), t: "Tre små ord avslører mye om hvor noen har vokst opp." },
      "### Dialekten forandrer seg\nFolk flytter, og ordene flytter med. Kanskje snakker mammaen din én dialekt, faren din en annen, og vennene dine en tredje. Da låner du litt fra alle. Mange snakker også ett språk hjemme og et annet på skolen, og er like hjemme i begge.\n\nUnge finner på nye ord, og gamle ord blir borte. Ordet *vannklosett* er det snart ingen som bruker. Spør en som er over sytti, hva de kalte noe du bruker hver dag.",
      { eks: "Hvordan undersøker du dialektord?", los: ["**Velg en ting som har mange navn.** Den ytterste biten av et brød er perfekt: *skalk, ende, skorpe, enden* …", "**Vis tingen, og ikke si ordet selv.** Sier du «Sier du skalk?», svarer folk bare ja.", "**Spør flere:** gamle og unge, og folk som har bodd flere steder.", "**Skriv det slik det høres ut**, og noter hvor de vokste opp."] },
      { feil: "«Hun snakker feil. Det heter *ikke*, ikke *itj*.»", rett: "Når vi **skriver** bokmål, er det regler for skrivemåten. Når vi **snakker**, er *itj* like riktig som *ikke*. Å herme etter noen for å gjøre narr, sårer mer enn folk tror. Stemmen er en del av den man er." },
      { snakk: "Les replikken til Omar høyt slik **du** snakker: *«Jeg vet ikke om jeg tør å være bare meg selv på radio.»* Hør på hverandre. Hvilke ord ble ulike? Hvor kommer din måte å si det på fra?" }
    ], oppg: [
      O(1, "Ett av ordene betyr ikke *jeg*. Hvilket? *æ, eg, je, vi, jæ*", "vi"),
      O(2, "Hvor i landet tror du de som snakker, kommer fra? Bruk tabellen.\n\na) «Æ trur itj det.»\n\nb) «Je er itte trøtt.»", "a) Trondheim (Trøndelag). b) Toten (Innlandet)."),
      O(3, "Spør tre personer hva de kaller disse tingene. Vis eller forklar tingen, men ikke si ordet.", "Svarene er forskjellige fra sted til sted. Vanlige svar på det første er skalk, ende, enden og skorpe. Se etter om alder eller oppvekststed betyr mest.", { f: skjema([["Person og sted", 1], ["ytterst på brødet", 1], ["å gråte høyt", 1], ["gøy / kjempebra", 1]]) }),
      O(4, "Skriv tre setninger slik du snakker dem, med dialekten eller talemåten din. Skriv dem etterpå på bokmål. Hva måtte du endre?", "For eksempel: «Æ skal hjæm» blir «Jeg skal hjem». Jeg endret æ til jeg og hjæm til hjem.", { linjer: 4 }),
      O(5, "Bør de som leser nyhetene på radio, få bruke dialekt? Skriv ett argument for og ett imot, og si hva du mener.", "For eksempel: For: Da hører vi hvordan folk i hele landet snakker. Imot: Noen kan synes det er vanskelig å forstå, særlig hvis de holder på å lære norsk. Jeg mener at de bør få det, for vi blir vant til det.", { linjer: 5 })
    ] },
    { navn: "Lytteren som ikke hører", ferd: ["l4-spraak"], antall: [1, 1, 0, 1, 0], inn: [
      { les: "Et brev fra biblioteket", av: "Elin", f: fig(1000, 300, R(4, 4, 992, 292, "#dff0f8", 18, 0) + R(4, 240, 992, 56, "#cbb188", 0, 0) + R(420, 24, 540, 216, "#b98a5c", 8, 3) + R(440, 44, 500, 176, "#fdf3d8", 6, 3) + [0, 1, 2, 3].map(i => R(462 + i * 118, 66 + (i % 2) * 10, 98, 124, "#fffdf6", 4, 2.6) + [0, 1, 2, 3, 4].map(j => `<path d="M${474 + i * 118} ${92 + (i % 2) * 10 + j * 18}h${74 - (j * 17) % 30}" stroke="#8b93a1" stroke-width="4"/>`).join("")).join("") + TX(690, 20, "", { s: 20 }) + G(270, 284, 1.18, f4("elin", { munn: "ler", se: 6, h: [44, -120] })), "Elin leser manusene som henger i vinduet på biblioteket"), t: "Hver mandag henger det nye manuser i vinduet.", tekst: `Hei, Radio Skarv!

Jeg har aldri hørt dere. Jeg har heller aldri gått glipp av en sending.

Jeg er døv. Hver mandag går jeg til biblioteket og leser manusene i vinduet. Jeg ler på de riktige stedene. Da Edvard fortalte om Bamse, måtte jeg gå en tur rundt kvartalet.

Dere leter etter ti lyttere. Teller jeg?` },
      "Leo klør seg i hodet. «Kan man være lytter hvis man ikke hører?»\n\n«Hva gjør en lytter?» spør Una. «Hun tar imot det vi sier, og tenker på det etterpå. Elin har lest hvert eneste ord. Det har ikke *du*, engang.»\n\n«Da teller alle som leser», sier Omar langsomt.\n\nUna setter nåla i kartet. Ingen av dem tenker noe mer over det Omar sa. Det burde de ha gjort.",
      "### Norsk tegnspråk\nElin kommer på besøk til vaktrommet, sammen med en tolk. Førstespråket hennes er **norsk tegnspråk**. Det er et eget språk med egen grammatikk, ikke norsk med hendene. Ansiktet er med: Løfter du øyebrynene, kan setningen bli et spørsmål.\n- Tegnspråk er **ikke** likt over hele verden. Nesten hvert land har sitt eget.\n- Du klapper for noen ved å løfte hendene og vri dem i lufta.\n- Snakker du gjennom en tolk, ser du på **Elin**, ikke på tolken.",
      { f: port("maret", { munn: "ler" }), t: "Máret, lytter nummer åtte", side: true },
      "Samme uke kommer en telefon langt nordfra: «*Bures, bures! Buorre beaivi, Radio Skárfa!*»\n\n«Hæ?» sier Leo.\n\n«Hun sier hei og god dag», sier Ravdna, som er innom for å hente batterier. «Og hun har oversatt navnet deres. *Skárfa* er skarv på **nordsamisk**.»",
      { tab: [["Norsk", "Nordsamisk", "Norsk", "Nordsamisk"], ["hei", "bures", "fisk", "guolli"], ["god dag", "buorre beaivi", "hav", "mearra"], ["takk", "giitu", "skarv", "skárfa"], ["dag, sol", "beaivi", "hund", "beana"]], t: "Á er en lang a. I nordsamisk finnes også bokstaver som č, đ, ŋ, š, ŧ og ž." },
      "### Mange språk i ett land\nSamene er et **urfolk**, og de samiske språkene er like mye verdt som norsk. Det finnes flere av dem. I Norge brukes mest nordsamisk, lulesamisk og sørsamisk.\n\n**Kvensk** ligner på finsk og er mest brukt i Troms og Finnmark. **Romani** har vært snakket i Norge i rundt fem hundre år, og **romanes** i mer enn hundre år. I tillegg har folk tatt med seg polsk, arabisk, somali, ukrainsk, urdu og mange flere språk hit.\n\nI mange år fikk samiske og kvenske barn ikke bruke språket sitt på skolen. Det het *fornorsking*, og mange mistet språket. Nå er det mange som lærer det tilbake.",
      { tab: [["Hvem er i slekt?", "«fisk» på …"], ["norsk og slektningene", "norsk *fisk* · engelsk *fish* · tysk *Fisch* · islandsk *fiskur*"], ["samisk og slektningene", "nordsamisk *guolli* · sørsamisk *guelie* · kvensk og finsk *kala*"]], t: "Språk er i slekt, som søskenbarn. Samisk og finsk er i samme familie. Norsk er i en annen." },
      { feil: "«Tegnspråk er bare å peke og late som.»", rett: "Med norsk tegnspråk kan du fortelle vitser, krangle, forklare matte og holde foredrag, akkurat som på norsk. Et språk trenger ikke lyd for å være et helt språk." },
      { f: lytterkart(8), t: "Åtte nåler. Det er mai, og det er sju uker til sankthans." }
    ], oppg: [
      O(3, "Du skal intervjue Elin med tolk. Hva er lurt, og hva er dumt? Forklar.\n\na) Rope høyt.\n\nb) Se på Elin når du snakker.\n\nc) La én snakke om gangen.", "a) Dumt. Hun hører ikke, og det ser bare sint ut. b) Lurt. Det er henne du snakker med. c) Lurt. Tolken kan bare tolke én om gangen.", { linjer: 3 }),
      O(4, "Hvilke språk kan folk i klassen din eller i familien din? Finn ut hvordan man sier *hei, takk* og *fisk* på tre av dem.", "For eksempel: polsk: cześć, dziękuję, ryba. Spør gjerne en som kan språket, om hvordan ordene skal uttales.", { f: skjema([["Språk", 1], ["hei", 1], ["takk", 1], ["fisk", 1]]) }),
      O(5, "Omar sa: «Da teller alle som leser.» Forfatteren skriver at de burde tenkt mer over det. Hvorfor, tror du?", "For eksempel: Kanskje er det noen de har glemt å telle. Hvem leser alt som Radio Skarv gjør? (Se i et speil.)", { linjer: 2 })
    ] },
    { navn: "Ord på reise", ferd: [], km: "KM14168", inn: [
      "«Vi har fått besøk fra hele verden», sier Una. «De har vært her lenge. De bor i munnen din.»\n\nHun mener ordene. Mange av dem har reist langt for å komme til deg.",
      { f: fig(1000, 400, [["sofa", "arabisk", "#d8432a"], ["pyjamas", "hindi", "#f3b321"], ["robot", "tsjekkisk", "#3f7fc1"], ["kiosk", "tyrkisk", "#3f9d58"], ["ketsjup", "malayisk", "#c96f8b"], ["joik", "samisk", "#7a5bd0"], ["sauna", "finsk", "#22998b"], ["tomat", "nahuatl", "#e58a3a"]].map(([o, f, c], i) => { const x = 14 + (i % 4) * 247, y = 40 + (i >> 2) * 190; return P(`M${x + 84} ${y}v-22h64v22`, "none", 7) + R(x, y, 232, 134, c, 16, 3.2) + R(x + 22, y, 14, 134, "#fff", 0, 0).replace("/>", ' opacity=".35"/>') + R(x + 196, y, 14, 134, "#fff", 0, 0).replace("/>", ' opacity=".35"/>') + R(x + 34, y + 24, 164, 86, "#fffdf6", 10, 2.4) + TX(x + 116, y + 62, o, { s: 34 }) + TX(x + 116, y + 94, f, { s: 25, v: 400 }); }).join(""), "Åtte kofferter med ord: sofa fra arabisk, pyjamas fra hindi, robot fra tsjekkisk, kiosk fra tyrkisk, ketsjup fra malayisk, joik fra samisk, sauna fra finsk og tomat fra nahuatl"), t: "Språket ordet reiste fra. Nahuatl er språket til aztekerne i Mexico. Mange av ordene kom til oss gjennom engelsk, fransk eller tysk." },
      "Et ord vi har fått fra et annet språk, heter **lånord**. Vi leverer dem aldri tilbake. Som regel følger ordet med *tingen*: Da tomaten kom, kom navnet også.\n\nNorge har lånt bort ord. *Ski, fjord* og *slalåm* brukes over nesten hele verden. *Slalåm* kommer av to gamle ord fra Telemark: *sla*, som betyr litt bratt, og *låm*, som betyr spor.",
      "### Ord som er i slekt\nNoen ord er ikke lånt. De ligner fordi språkene er i familie og en gang var ett språk. Marek leste dette på lufta, og alle stoppet det de holdt på med:",
      { tab: [["norsk", "engelsk", "tysk", "polsk", "spansk", "urdu"], ["to", "two", "zwei", "dwa", "dos", "do"], ["tre", "three", "drei", "trzy", "tres", "tin"], ["natt", "night", "Nacht", "noc", "noche", "(raat)"]], t: "Urdu og norsk er fjerne slektninger. Du ser det best på tallene. «Raat» er et helt annet ord." },
      { tab: [["", "én", "to", "tre"], ["nordsamisk", "okta", "guokte", "golbma"], ["tyrkisk", "bir", "iki", "üç"], ["somali", "kow", "laba", "saddex"]], t: "Disse tre språkene hører til hver sin familie. Her finner du nesten ingen likheter." },
      { eks: "Er *skole*, *school* og *szkoła* i slekt eller lånt?", los: ["**De ligner.** Norsk, engelsk og polsk.", "**Tenk på tingen.** Skolen er noe folk har lært av hverandre. Da følger ordet gjerne med.", "**Slå opp.** Ordboka sier at *skole* kommer fra gresk *skholé*, gjennom latin. Alle tre har altså **lånt** det.", "Og hva betydde det greske ordet? *Fritid.*"] },
      { feil: "«Ordet ligner, altså betyr det det samme.»", rett: "Som regel, men pass på **falske venner**. På svensk betyr *rolig* morsom, og *glass* er iskrem. På dansk er *frokost* det samme som lunsj. På engelsk er *barn* en låve." },
      { gjor: "Lag en koffert for et ord du bruker ofte, for eksempel *sjampo, sjokolade, potet, genser, sjal, kajakk* eller *karri*. Slå opp i Bokmålsordboka, der står det ofte hvor ordet kommer fra. Skriv ordet, språket og én ting du fant ut. Heng koffertene på et verdenskart hvis dere er flere.", navn: "Pakk en koffert" }
    ], oppg: [
      O(1, "Hvilket ord ble lånt **ut** fra norsk? *pyjamas, ski, robot, sofa*", "ski"),
      O(2, "Finn ordene som ligner på hverandre, og skriv dem på norsk.\n\na) engelsk *milk*, tysk *Milch*\n\nb) engelsk *house*, tysk *Haus*\n\nc) engelsk *ship*, tysk *Schiff*", "a) melk, b) hus, c) skip"),
      O(3, "Tallet *tre*: engelsk *three*, polsk *trzy*, spansk *tres*, tyrkisk *üç*. Hvilket språk er ikke i familie med de andre? Hvordan ser du det?", "Tyrkisk. De andre begynner med t (eller th) og har r, men üç har ingen av delene.", { linjer: 2 }),
      O(4, "Marek har også et uttrykk: *Ha fluer i nesa.* På norsk sier vi *å stå opp med feil bein*. Begge betyr at man er i dårlig humør. Finn et uttrykk på et annet språk, og oversett det ord for ord. Hva sier vi på norsk?", "For eksempel engelsk: *It's raining cats and dogs* (det regner katter og hunder). På norsk sier vi: Det høljer ned, eller det pøser ned.", { linjer: 3 }),
      O(5, "Noen mener at vi bør finne norske ord i stedet for å låne. *Smarttelefon* i stedet for *smartphone*, *nettbrett* i stedet for *tablet*. Lag norske ord for tre engelske ord du bruker. Ble de bedre eller verre?", "For eksempel: streame – strømme, headset – hodesett, chatte – prate på nett. Noen blir gode, for da forstår flere dem. Andre høres rare ut til man blir vant til dem.", { linjer: 5 })
    ] }
  ],
  sam: ["**Nynorsk og bokmål** er to likeverdige måter å skrive norsk på. Se etter mønstre: hva – kva, en – ein, høre – høyre.", "**Skriv nynorsk:** eg, ikkje, kva, ho, dei. Ein hund, hundar. Eit hus, husa. Velg ett språk i hele teksten.", "**Dialekter** er samme språk sagt på mange måter. Ingen er riktigere enn andre.", "**Norsk tegnspråk** og de **samiske språkene** er egne språk, like fullverdige som norsk.", "**Lånord** har reist til oss. Andre ord ligner fordi språkene er i slekt. Pass på falske venner."],
  samf: fig(1000, 250, [["gudrun", "Hei!", 110], ["maret", "Bures!", 300], ["marek", "Cześć!", 500], ["omar", "Hallais!", 700], ["una", "Heisann!", 890]].map(([n, t, x], i) => R(x - 92, 6, 184, 236, LYS[i], 18, 2.6) + klipp(`<rect x="${x - 92}" y="6" width="184" height="236" rx="18"/>`, G(x, 196, 1.05, portrett(n, { munn: "ler" }))) + R(x - 92, 6, 184, 236, "none", 18, 2.6) + R(x - 80, 14, 160, 42, "#fff", 12, 2) + TX(x, 44, t, { s: 27 })).join(""), "Fem personer som hilser: Hei, Bures, Cześć, Hallais og Heisann")
}
]];
}
