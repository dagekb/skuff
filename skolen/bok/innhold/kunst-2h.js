/* Kunst og håndverk 2, kapittel 8: å slå opp i. Lista «Bildene i boka» må ha med alle kunstverkene i kapittel 1 til 7 */
BOKER["kunst-2"].mer = [...(BOKER["kunst-2"].mer || []), () => {
const { S, G, C, P, R, E, TX, TL, FA, strek, flate, rekt, scene, fig, ark, tegn, N, inni, vk, stoff, O, kort, kobl, rader, VG, felt, pil, rut, U, pp, selma, toning, gulv, hylle, knapp } = BOKER["kunst-2"].v();
const VERK = ["soverommet", "dragekrukke", "nokken", "inkatunika", "iznik", "neshorn", "danseklassen", "brudeferd", "bolgen", "haaret_flettes", "hoystakker", "soria_moria", "skogtroll", "tang_hest", "enhjorning", "baldishol", "shoowa", "waka_huia", "melkepiken", "rosekiste", "savio_sarvvis", "rousseau_aper", "leiv_eiriksson", "musikkinterior", "hestemarked", "tre_prinsesser", "fire_aarstider", "grande_jatte", "eplekurv", "solje"];
const F6 = { gul: "#ffd400", oransje: "#f28a1c", rød: "#d92b2b", fiolett: "#7a3fa0", blå: "#2563b8", grønn: "#3a9a47", hvit: "#ffffff", svart: "#26242c", brun: "#7a4a2a", rosa: "#f39ab0", lyseblå: "#9cc9ec", mørkeblå: "#1f3a78" };
const klatt = (x, y, f, r = 30) => C(x, y, r, F6[f], 2.6);
const bland = l => ark(1000, l.length * 84, l.map(([a, b, c], i) => { const y = 42 + i * 84; return (i ? strek(`M20 ${i * 84}H980`, "#e0e3ec", 2) : "") + klatt(60, y, a) + TX(104, y + 11, a, { s: 30, a: "start" }) + TX(290, y + 12, "+", { s: 40 }) + klatt(360, y, b.replace("litt ", ""), b.startsWith("litt") ? 18 : 30) + TX(404, y + 11, b, { s: 30, a: "start" }) + TX(630, y + 12, "=", { s: 40 }) + klatt(710, y, c, 34) + TX(760, y + 11, c, { s: 32, a: "start" }); }).join(""), "To farger og fargen de blir til sammen");
const vrad = (l, kol = 3) => ark(1000, Math.ceil(l.length / kol) * 236, l.map(([id, navn, t], i) => { const d = 1000 / kol, x = (i % kol) * d, y = Math.floor(i / kol) * 236; return R(x + 6, y + 6, d - 12, 224, "#fff", 16, 2.2) + G(x + d / 2, y + 72, 1, vk(id, 112)()) + TX(x + d / 2, y + 156, navn, { s: 31 }) + TL(x + d / 2, y + 188, t, { s: 24, v: 600, f: "#3d4258", lh: 28 }); }).join(""), "Verktøy med navn og hva de brukes til");
return [
{ navn: "Å slå opp i", laer: ["Finne igjen det du har glemt.", "Bruke gode **ord** når du snakker om bilder.", "Finne ut hvem som har laget kunstverkene i boka."], inn: [
  { f: scene(1000, 400, toning(1000, 400, "#f8e6bd", "#f4d0a4") + hylle(20, 20, 960, 270, 3, 23) + gulv(1000, 300, 400) + G(180, 392, 1.4, pp("mira", { munn: "smil", v: [-30, -70], h: [30, -70] })) + G(420, 392, 1.4, pp("leo", { munn: "ler", v: [-40, -90], h: [44, -114] })) + G(640, 392, 1.4, pp("omar", { munn: "smil", v: [-36, -76], h: [36, -76] })) + G(840, 392, .9, selma({ munn: "ler", lue: null })), "Mira, Leo, Omar og Selma foran bokhylla"), t: "Mira har skrevet av alt det lure fra sporboka." },
  "Alle som lager ting, glemmer noe. Da slår de opp. Disse sidene er til å komme tilbake til, midt i arbeidet, med maling på fingrene."
], del: [
  { navn: "Farger og verktøy", antall: 0, inn: [
    "### Fargesirkelen\n\nGul, rød og blå er **grunnfargene**. Mellom dem ligger alle fargene du kan blande av dem. Farger som ligger ved siden av hverandre, er **naboer** og går rolig sammen. Farger som ligger rett overfor hverandre, gir stor **kontrast**.",
    { f: F.fargesirkel({ deler: 12, navn: true, maks: 330 }), t: "De tre klattene i midten er grunnfargene." },
    "### Slik blander du",
    { f: bland([["gul", "litt blå", "grønn"], ["gul", "litt rød", "oransje"], ["rød", "litt blå", "fiolett"], ["hvit", "litt rød", "rosa"], ["hvit", "litt blå", "lyseblå"], ["blå", "litt svart", "mørkeblå"], ["oransje", "litt blå", "brun"]]), t: "Begynn alltid med den **lyseste**, og ta litt av den mørke om gangen." },
    "### Verktøy\n\nEt godt verktøy varer i mange, mange år hvis du steller det. Vask pensler med en gang, og sett dem med hårene opp. Heng saga på plass. Tørk leira av pinnene før den blir hard. Da er alt klart til neste gang du får en idé.",
    { f: vrad([["linjal", "linjal", "måle. Begynn på 0"], ["vinkel", "vinkelhake", "rett strek på tvers"], ["fuksvans", "sag", "dele tre, med voksen"], ["tvinge", "tvinge", "holde treet fast"], ["sandpapir", "sandpapir", "lavt tall er grovt"], ["stoffsaks", "stoffsaks", "bare til stoff"], ["stoppenaal", "stoppenål", "stort øye, rund spiss"], ["modellerpinner", "modellerpinner", "lage riss og mønster"], ["penselflat", "flat pensel", "store flater"], ["penselrund", "rund pensel", "streker og detaljer"], ["staffeli", "staffeli", "holde bildet oppe"], ["knappenaal", "knappenål", "holde stoff sammen"]]), stor: true }
  ], oppg: [
    O(1, "Hvilket verktøy trenger du? Trekk strek.", kobl([["måle", [vk("linjal", 90), ""]], ["dele tre", [vk("fuksvans", 100), ""]], ["klippe stoff", [vk("stoffsaks", 90), ""]]], [1, 2, 0], { h: 110 }), "Måle: linjal. Dele tre: sag. Klippe stoff: stoffsaks."),
    O(2, "Hvilken farge får du? Slå opp, og fargelegg den tomme klatten.", ark(1000, 220, [["gul", "blå"], ["rød", "blå"], ["hvit", "rød"]].map(([a, b], i) => { const x = 20 + i * 332; return klatt(x + 40, 110, a, 36) + TX(x + 98, 124, "+", { s: 40 }) + klatt(x + 152, 110, b, 24) + TX(x + 200, 124, "=", { s: 40 }) + C(x + 264, 110, 44, "#fff", 3); }).join(""), "Tre fargestykker med tom klatt til slutt"), "Grønn, fiolett og rosa."),
    O(3, "Finn en farge på noe du har på deg. Hvilke farger måtte du blandet for å få akkurat den?", "", "Prøv etterpå. De fleste farger trenger mer enn to blandinger, og ofte litt hvitt.", { linjer: 2 }),
    O(4, "Sett inn det som mangler: Når jeg blander, begynner jeg med den …………… fargen og tar litt av den …………… om gangen. Hvorfor?", "", "Lyse og mørke. Det skal bare litt mørk farge til før den lyse forandrer seg.", { linjer: 1 }),
    O(5, "Tegn et verktøy som ikke finnes, men som du skulle ønske du hadde. Hva heter det?", tegn(330), "Sett piler på delene, og skriv hva de gjør.", { bred: true })
  ] },
  { navn: "Sting og ord", antall: 0, inn: [
    "### Forsting og knapp",
    { rad: [{ f: F.teknikk("forsting", 2, { nr: false }), t: "**Forsting:** opp og ned, like langt hver gang." }, { f: F.teknikk("knapp", 2, { nr: false }), t: "**Knapp:** opp og ned gjennom hullene, fire ganger." }] },
    { regel: "Tell nålene før du begynner og når du slutter. Nåla skal bo i **nåleputa**. Fest tråden på vranga med noen små sting på samme sted.", navn: "Når du syr" },
    "### Ord til å snakke om bilder",
    { tab: [["Ord", "Det betyr"], ["forgrunn", "det som er nærmest oss"], ["bakgrunn", "det som er lengst bak"], ["kontrast", "stor forskjell, som lyst mot mørkt"], ["rytme", "noe som gjentar seg, som i musikk"], ["mønster", "noe som gjentar seg etter en regel"], ["motiv", "det bildet er av"], ["skisse", "en rask tegning før den ordentlige"], ["samling", "ting som hører sammen"]] },
    "### Slik kan du begynne\n\n- «Det første jeg ser, er …»\n- «Jeg tror det handler om …, fordi …»\n- «Fargene får meg til å tenke på …»\n- «Jeg lurer på hvordan du fikk til …»",
    "### Hva fester hva?",
    { tab: [["Dette", "festes slik"], ["papir til papir", "limstift eller litt lim"], ["tre til tre", "trelim og tvinge til det er tørt"], ["leire til leire", "riss, slikker og trykk"], ["stoff til stoff", "nål og tråd"], ["pinne til pinne", "snor, mange ganger rundt"], ["papp til papp", "teip på baksiden, eller lim og klype"]] },
    { regel: "- **Et lite kutt:** Trykk noe rent rett på, og hold der.\n- **Brent deg?** Lunkent, rennende vann i 20 minutter.\n- **Noe i øyet?** Ikke gni. Skyll med rent vann.\n- Si **alltid** fra til en voksen med en gang.", navn: "Hvis noen skader seg" }
  ], oppg: [
    O(1, "Hva fester du med? Trekk strek.", kobl([["leire til leire", "riss, slikker\nog trykk"], ["stoff til stoff", "nål og tråd"], ["tre til tre", "trelim og tvinge"]], [2, 0, 1]), "Leire: riss, slikker og trykk. Stoff: nål og tråd. Tre: trelim og tvinge."),
    O(2, "Skriv riktig ord: **forgrunn** eller **bakgrunn**.", ark(1000, 320, R(20, 10, 560, 300, "#dff1fa", 6, 3) + flate("M22 200L160 90L280 190L420 70L578 190V200Z", "#9fb4c9") + rekt(21.5, 200, 557, 108, "#a9c98a") + C(200, 250, 34, "#fff", 2.6) + [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="200" cy="222" rx="13" ry="24" fill="#ffc93c" stroke="${S}" stroke-width="2" transform="rotate(${i * 60} 200 250)"/>`).join("") + C(200, 250, 15, "#8a5c38", 2.4) + pil("M640 100L450 106") + pil("M640 250L250 250") + TX(660, 110, "……………………………", { s: 30, a: "start" }) + TX(660, 260, "……………………………", { s: 30, a: "start" }), "En stor blomst foran og fjell langt bak"), "Fjellene er bakgrunn, og blomsten er forgrunn."),
    O(3, "Velg en ting en annen har laget. Skriv to setninger om den. Bruk «Jeg lurer på …» i den ene.", "", "For eksempel: «Jeg ser at du har brukt mange blåfarger. Jeg lurer på hvordan du fikk til bølgene.»", { linjer: 3 }),
    O(4, "Hva er forskjellen på en **skisse** og en ferdig tegning? Når er det lurt å lage en skisse først?", "", "En skisse er rask og kan endres mange ganger. Den er lur når du ikke vet hva som skal være hvor.", { linjer: 2 }),
    O(5, "Hva i boka vil du gjøre **en gang til**? Tegn hvordan det skal bli denne gangen.", tegn(360), "Mange kunstnere lager det samme om og om igjen. Hver gang oppdager de noe nytt.", { bred: true })
  ] },
  { navn: "Bildene i boka", antall: 0, inn: [
    `I boka finnes **${VERK.length} ekte kunstverk**. De er fra mange land og mange tider: Det eldste er over tusen år gammelt. Her står hvem som har laget dem, og hvem som har tatt vare på dem. Der det ikke står noe navn, vet vi ikke hvem det var.\n\nBildene er fra museer som lar alle se og bruke dem. Du kan også se etter kunst der du bor. Kanskje henger det et bilde i gangen på skolen som ingen har sett ordentlig på på lenge.`,
    { f: F.kunstkilder(VERK), stor: true },
    { gjor: "Velg det kunstverket du husker best. Lukk boka, og **tegn det fra hukommelsen**. Åpne så boka og se etter. Hva husket du, og hva var borte?", navn: "Husketegningen" }
  ], oppg: [
    O(1, "Hvilket av kunstverkene ville du hatt på rommet ditt? Skriv navnet.", "", "Det bestemmer du.", { linjer: 1 }),
    O(2, "Finn et kunstverk av et **dyr** i boka. Hva heter det, og hvor er det i boka?", "", "For eksempel *Neshornet*, *Hestemarkedet* eller hesten av leire fra Kina.", { linjer: 1 }),
    O(3, "Finn tre ting i lista som **ikke** er malerier. Hva er de?", "", "For eksempel kista, sølja, teppet, krukka, tunikaen, flisene og esken for skatter.", { linjer: 2 }),
    O(4, "Hvorfor skriver vi navnet på den som har laget bildet?", "", "Fordi den som har laget noe, skal få ære for det. Da kan også andre finne fram til mer av den samme kunstneren.", { linjer: 2 }),
    O(5, "Lag en side som kunne stått i denne boka om **ditt** eget verk. Husk bilde, navn, årstall og materiale.", ark(1000, 520, R(6, 6, 988, 508, "#fff", 16, 3) + R(60, 40, 880, 330, "#fff", 4, 2.6) + strek("M60 420H640M690 420H940M60 480H940", "#9aa0b5", 2.6), "En tom side med ramme og linjer"), "Nå er du med i samlingen!", { bred: true })
  ] }
], sam: ["Alle som lager ting, slår opp.", "Begynn med den **lyseste** fargen.", "Si hva du **ser**, og hva du **lurer på**."] }
];
}];
