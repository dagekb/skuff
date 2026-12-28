// HAND: håndskrift i nettleseren. Bokstavformer med skriverekkefølge, animasjon, sporing, skrivefelt og gjenkjenning.
// Selvstendig: ingen avhengigheter, og ingenting sendes noe sted. Brukes av Skriveboka og av læringsspillene.
//
//   HAND.TEGN            streker for A–Å, a–å, 0–9 og . , ! ? -
//   HAND.svg(tekst)      ferdig tegnet tekst (SVG som streng) med samme bokstavformer
//   HAND.vis(el, tekst)  viser hvordan det skrives, strek for strek
//   HAND.spor(el, tekst) barnet følger strekene
//   HAND.felt(el, valg)  fri skriving i ruter eller på linje, med gjenkjenning
//   HAND.les(streker)    rangert liste over hva det ligner på
//   HAND.vurder(streker, tegn)  er dette den bokstaven? Kjenner også igjen speilvendt og stor/liten
//
// Bokstavhuset: y = 0 er taket på loftet, 50 er gulvet på loftet (midtlinjen), 100 er grunnlinjen og 150 er bunnen av kjelleren.
(function (rot) {
  "use strict";

  // ---------- 1. Bokstavformene ----------
  // Hver strek er en liten bane: M x y, L x y, Q cx cy x y, C c1x c1y c2x c2y x y og
  // O cx cy rx ry fra til (bue i grader, 0 = høyre, 90 = nede; synkende tall går mot klokka).
  // Formene følger norsk stavskrift for de minste: a uten tak, enkel g, f ned i kjelleren og små kroker til høyre.
  // Rekkefølgen er den barnet lærer: ovenfra og ned, venstre mot høyre, runde bokstaver mot klokka.
  var FORMER = {
    A: [78, "M39 0 L4 100", "M39 0 L74 100", "M16 64 L62 64"],
    B: [66, "M8 0 L8 100", "M8 0 L26 0 C60 0 60 47 10 47 C72 47 72 100 28 100 L8 100"],
    C: [76, "O40 50 36 50 -48 -312"],
    D: [76, "M8 0 L8 100", "M8 0 L24 0 C86 2 86 98 24 100 L8 100"],
    E: [60, "M8 0 L8 100", "M8 0 L54 0", "M8 48 L46 48", "M8 100 L54 100"],
    F: [58, "M8 0 L8 100", "M8 0 L54 0", "M8 48 L46 48"],
    G: [80, "O40 50 36 50 -48 -338 L74 55 L46 55"],
    H: [74, "M8 0 L8 100", "M66 0 L66 100", "M8 50 L66 50"],
    I: [16, "M8 0 L8 100"],
    J: [50, "M42 0 L42 70 C42 108 8 108 4 80"],
    K: [66, "M8 0 L8 100", "M58 0 L10 54 L62 100"],
    L: [58, "M8 0 L8 100 L54 100"],
    M: [90, "M8 0 L8 100", "M8 0 L45 66 L82 0 L82 100"],
    N: [76, "M8 0 L8 100", "M8 0 L68 100 L68 0"],
    O: [84, "O42 50 38 50 -80 -440"],
    P: [62, "M8 0 L8 100", "M8 0 L26 0 C68 0 68 54 26 54 L8 54"],
    Q: [86, "O42 50 38 50 -80 -440", "M52 72 L82 106"],
    R: [66, "M8 0 L8 100", "M8 0 L26 0 C66 0 66 52 26 52 L10 52 L62 100"],
    S: [68, "M60 15 C50 -6 12 -6 10 24 C9 50 62 46 62 75 C62 106 18 106 6 84"],
    T: [70, "M35 0 L35 100", "M4 0 L66 0"],
    U: [74, "M8 0 L8 62 C8 112 66 112 66 62 L66 0"],
    V: [76, "M4 0 L38 100 L72 0"],
    W: [104, "M4 0 L28 100 L52 14 L76 100 L100 0"],
    X: [70, "M6 0 L64 100", "M64 0 L6 100"],
    Y: [74, "M4 0 L37 52", "M70 0 L37 52 L37 100"],
    Z: [70, "M6 0 L62 0 L6 100 L64 100"],
    "Æ": [104, "M52 0 L4 100", "M52 0 L52 100", "M52 0 L98 0", "M24 58 L88 58", "M52 100 L98 100"],
    "Ø": [84, "O42 50 38 50 -80 -440", "M78 -4 L6 104"],
    "Å": [78, "M39 0 L4 100", "M39 0 L74 100", "M16 64 L62 64", "O39 -13 10 10 -90 -450"],

    a: [62, "O28 75 23 25 -38 -346 L51 52 L51 88 Q51 101 61 97"],
    b: [58, "M8 0 L8 100 L8 76 C12 42 54 40 53 75 C52 107 18 106 8 90"],
    c: [52, "O29 75 23 25 -42 -318"],
    d: [62, "O28 75 23 25 -38 -346 L51 0 L51 88 Q51 101 61 97"],
    e: [54, "M7 74 L49 74 C49 42 6 40 6 76 C6 107 40 106 49 90"],
    f: [48, "M46 8 C38 -6 22 0 22 24 L22 148", "M4 50 L42 50"],
    g: [58, "O28 75 23 25 -38 -346 L51 52 L51 124 C51 156 14 156 8 136"],
    h: [60, "M8 0 L8 100 L8 74 C12 42 48 42 48 70 L48 88 Q48 101 58 97"],
    i: [22, "M8 50 L8 88 Q8 101 19 97", "M8 27 L8.6 28"],
    j: [38, "M30 50 L30 124 C30 156 6 155 2 138", "M30 27 L30.6 28"],
    k: [54, "M8 0 L8 100", "M45 50 L10 76 L40 97 Q45 101 53 97"],
    l: [22, "M8 0 L8 88 Q8 101 19 97"],
    m: [92, "M8 50 L8 100 L8 74 C12 42 44 42 44 70 L44 100 L44 74 C48 42 80 42 80 70 L80 88 Q80 101 90 97"],
    n: [60, "M8 50 L8 100 L8 74 C12 42 48 42 48 70 L48 88 Q48 101 58 97"],
    o: [56, "O28 75 23 25 -80 -440"],
    p: [58, "M8 50 L8 148 L8 76 C12 42 54 40 53 75 C52 107 18 106 8 90"],
    q: [58, "O28 75 23 25 -38 -346 L51 52 L51 148"],
    r: [42, "M8 50 L8 100 L8 74 C11 54 24 45 39 53"],
    s: [48, "M42 58 C34 45 8 46 8 62 C8 77 44 71 44 87 C44 105 13 103 4 91"],
    t: [40, "M18 14 L18 86 Q18 102 34 96", "M4 50 L36 50"],
    u: [60, "M8 50 L8 78 C8 108 42 106 48 78 L48 50 L48 88 Q48 101 58 97"],
    v: [52, "M5 50 L26 100 L47 50"],
    w: [76, "M4 50 L21 100 L38 56 L55 100 L72 50"],
    x: [50, "M6 50 L44 100", "M44 50 L6 100"],
    y: [58, "M8 50 L8 78 C8 108 42 106 49 78 L49 50 L49 124 C49 156 16 156 8 138"],
    z: [50, "M6 50 L44 50 L5 100 L46 100"],
    "æ": [92, "O27 75 21 25 -38 -360 L86 75 C86 42 48 42 48 76 C48 107 78 106 86 90"],
    "ø": [58, "O29 75 23 25 -80 -440", "M53 45 L5 105"],
    "å": [62, "O28 75 23 25 -38 -346 L51 52 L51 88 Q51 101 61 97", "O30 27 9 9 -90 -450"],

    0: [60, "O30 50 25 50 -80 -440"],
    1: [16, "M8 0 L8 100"],
    2: [64, "M7 24 C10 -8 58 -8 56 28 C54 54 24 72 6 100 L60 100"],
    3: [64, "M8 15 C18 -6 56 -5 54 23 C52 44 36 48 24 48 C44 48 61 55 60 76 C58 108 12 107 5 84"],
    4: [66, "M36 0 L5 66 L62 66", "M47 36 L47 100"],
    5: [62, "M14 0 L10 46 C26 34 58 38 57 70 C56 106 16 106 5 86", "M14 0 L54 0"],
    6: [62, "M50 4 C22 8 5 44 5 70 C5 110 58 110 57 72 C56 42 16 40 6 68"],
    7: [60, "M6 0 L56 0 L22 100"],
    8: [64, "M53 17 C44 -6 11 -4 11 23 C11 50 57 46 57 75 C57 108 6 108 6 75 C6 48 61 42 53 17"],
    9: [60, "O29 28 24 28 -20 -360 L53 60 L46 100"],
    ".": [16, "M8 98 L8.6 99"],
    ",": [18, "M11 95 Q12 108 5 115"],
    "!": [16, "M8 0 L8 70", "M8 98 L8.6 99"],
    "?": [56, "M6 20 C10 -7 50 -7 49 26 C48 47 27 46 27 70", "M27 98 L27.6 99"],
    "-": [44, "M6 66 L38 66"],
    ":": [16, "M8 62 L8.6 63", "M8 97 L8.6 98"]
  };

  // Slik forklares det med ord (leses høyt). Korte setninger, samme ord hver gang.
  var SLIK = {
    A: "Start på toppen. Skrått ned til venstre, skrått ned til høyre, og en strek på tvers.",
    B: "Rett ned. Tilbake til toppen, en liten mage og en stor mage.",
    C: "Start øverst til høyre. Rundt mot venstre, og stopp før du lukker.",
    D: "Rett ned. Tilbake til toppen, og en stor mage helt ned.",
    E: "Rett ned. Så tre streker mot høyre: øverst, i midten og nederst.",
    F: "Rett ned. Så to streker mot høyre: øverst og i midten.",
    G: "Som en stor C. Så litt opp og rett inn.",
    H: "Rett ned, rett ned ved siden av, og en strek på tvers i midten.",
    I: "Én strek rett ned.",
    J: "Rett ned, og sving mot venstre nederst.",
    K: "Rett ned. Så skrått inn til midten og skrått ut igjen.",
    L: "Rett ned, og rett mot høyre.",
    M: "Rett ned. Tilbake til toppen, skrått ned, skrått opp og rett ned.",
    N: "Rett ned. Tilbake til toppen, skrått ned og rett opp.",
    O: "Start på toppen. Rundt mot venstre, helt til du er hjemme igjen.",
    P: "Rett ned. Tilbake til toppen, og en mage til midten.",
    Q: "En stor O. Så en liten hale.",
    R: "Rett ned. Tilbake til toppen, en mage til midten og et skrått bein.",
    S: "Start øverst til høyre. Sving mot venstre, og så sving mot høyre, som en slange.",
    T: "Rett ned. Så et tak på toppen.",
    U: "Rett ned, rund bunn, og rett opp.",
    V: "Skrått ned, og skrått opp.",
    W: "Ned, opp, ned, opp. Som to V-er.",
    X: "Skrått ned mot høyre. Så skrått ned mot venstre.",
    Y: "Skrått ned til midten. Så fra den andre siden, og rett ned.",
    Z: "Rett bort, skrått ned, og rett bort igjen.",
    "Æ": "Skrått ned, og rett ned fra toppen. Så tre streker: øverst, i midten og nederst.",
    "Ø": "En stor O. Så en skrå strek fra toppen til høyre.",
    "Å": "En stor A. Så en liten ring på toppen.",
    a: "Start til høyre på midtlinjen. Rundt mot venstre, helt opp, og rett ned med en liten krok.",
    b: "Fra loftet og rett ned. Litt opp igjen, og en rund mage mot høyre.",
    c: "Start øverst til høyre. Rundt mot venstre, og stopp før du lukker.",
    d: "Rund som en a. Så helt opp på loftet, og rett ned igjen.",
    e: "Start i midten. Rett bort, opp og rundt mot venstre.",
    f: "Liten bue på loftet, og helt ned i kjelleren. Så en strek på tvers.",
    g: "Rund som en a. Så ned i kjelleren, med en bue mot venstre.",
    h: "Fra loftet og rett ned. Opp igjen, over haugen og ned.",
    i: "Rett ned med en liten krok. Så prikken over.",
    j: "Rett ned i kjelleren, med en bue mot venstre. Så prikken over.",
    k: "Fra loftet og rett ned. Så skrått inn, og skrått ut igjen.",
    l: "Fra loftet og rett ned, med en liten krok.",
    m: "Rett ned. Opp igjen, over én haug, og over én haug til.",
    n: "Rett ned. Opp igjen, over haugen og ned.",
    o: "Start på toppen. Rundt mot venstre, helt til du er hjemme igjen.",
    p: "Rett ned i kjelleren. Opp igjen, og en rund mage mot høyre.",
    q: "Rund som en a. Så rett ned i kjelleren.",
    r: "Rett ned. Opp igjen, og en liten arm mot høyre.",
    s: "Start øverst til høyre. Sving mot venstre, og så sving mot høyre, som en slange.",
    t: "Rett ned med en liten krok. Så en strek på tvers på midtlinjen.",
    u: "Ned, rund bunn og opp. Så rett ned med en liten krok.",
    v: "Skrått ned, og skrått opp.",
    w: "Ned, opp, ned, opp. Som to v-er.",
    x: "Skrått ned mot høyre. Så skrått ned mot venstre.",
    y: "Ned, rund bunn og opp. Så ned i kjelleren, med en bue mot venstre.",
    z: "Rett bort, skrått ned, og rett bort igjen.",
    "æ": "Rund som en a. Så rett bort, og videre rundt som en e.",
    "ø": "En liten o. Så en skrå strek fra toppen til høyre.",
    "å": "En liten a. Så en liten ring på loftet.",
    0: "Start på toppen. Rundt mot venstre, høy og smal.",
    1: "Én strek rett ned.",
    2: "En bue på toppen, skrått ned, og rett bort.",
    3: "Én bue, og så én bue til.",
    4: "Skrått ned, og rett bort. Så en strek rett ned.",
    5: "Rett ned, og en stor mage. Så taket på toppen.",
    6: "En lang bue ned, og rundt i en ring nederst.",
    7: "Rett bort, og skrått ned.",
    8: "Som en S. Så opp igjen på den andre siden.",
    9: "En ring øverst. Så rett ned.",
    ".": "En prikk på grunnlinjen.",
    ",": "En liten hale under grunnlinjen.",
    "!": "Rett ned. Så en prikk under.",
    "?": "En bue på toppen og ned til midten. Så en prikk under.",
    "-": "En kort strek mot høyre."
  };

  // Andre vanlige måter å skrive tegnene på. Brukes bare til å kjenne dem igjen, ikke til å lære dem bort.
  var VARIANTER = {
    A: ["M4 100 L39 0 L74 100|M16 64 L62 64", "M6 100 L6 40 C6 -12 70 -12 70 40 L70 100|M6 56 L70 56", "M30 0 L4 100|M30 0 L60 100|M10 74 L56 74"],
    B: ["M10 0 L10 100|M2 8 C24 -8 56 0 52 22 C48 40 28 46 18 48 C44 46 66 58 60 80 C54 102 24 104 4 98", "M8 0 L8 100 L8 0 C60 -4 60 46 12 48 C70 46 70 104 8 100", "M8 0 L8 100|M8 4 C48 -4 48 44 8 46|M8 50 C66 44 66 104 8 98", "M8 100 L8 0 L36 6 L44 24 L10 46 L48 62 L48 84 L8 100"],
    C: ["O40 50 36 50 -70 -290", "M66 8 L30 4 L6 40 L10 80 L36 100 L68 90"],
    D: ["M20 0 L18 98|M2 10 C40 -10 74 14 72 54 C70 90 40 106 4 98", "M8 100 L8 0 C80 10 80 90 8 100", "M8 0 L8 100|M4 2 C40 -4 66 30 62 56 C58 86 30 102 4 98"],
    E: ["M10 0 C4 60 4 98 26 98 L56 94|M8 4 L52 0|M10 50 L48 48", "M54 4 L14 4 L10 48 L44 48 M10 48 C0 104 30 104 56 94", "M54 0 L8 0 L8 100 L54 100|M8 48 L46 48", "M54 8 C30 -8 8 4 12 26 C14 44 30 48 40 48 C20 48 4 58 6 78 C8 104 40 106 56 90", "M8 0 L8 100 L54 100|M8 0 L54 0|M8 48 L46 48"],
    F: ["M14 0 L6 100|M10 6 L62 2|M12 50 L50 46", "M54 0 L8 0 L8 100|M8 48 L46 48", "M12 0 L12 100|M12 6 L50 2|M12 40 L40 38"],
    G: ["M60 6 C28 -8 6 24 6 56 C6 92 44 108 62 90 L64 58|M44 58 L80 56", "O40 50 36 50 -48 -330|M44 56 L76 56 L76 100", "O40 50 36 50 -48 -345 L76 60|M46 60 L84 60", "M66 10 C30 -14 4 24 6 56 C8 100 60 112 70 74 L68 56 L40 56"],
    H: ["M8 0 L8 100|M8 50 L66 50|M66 0 L66 100", "M8 0 L8 100 L8 50 L56 50 L56 0 L56 100"],
    I: ["M10 0 L52 0|M31 0 L31 100|M10 100 L52 100", "M8 0 L8 100", "M30 0 L30 100|M8 0 L52 0|M8 100 L52 100"],
    J: ["M8 4 L64 0|M42 2 L42 70 C42 108 10 108 6 82", "M44 0 C40 30 52 60 46 84 C38 106 10 104 4 92", "M42 0 L42 70 C42 108 8 108 4 80|M20 0 L60 0", "M34 0 L34 86 Q30 102 4 98"],
    K: ["M10 0 L10 100|M62 0 C40 20 20 44 12 52 C24 56 40 90 62 98", "M8 0 L8 100|M56 4 L10 50|M22 42 L60 100", "M8 0 L8 100|M48 12 L10 58 L50 100"],
    L: ["M20 0 C6 50 2 100 24 100 L58 94", "M10 0 L6 98 L48 94", "M8 0 L8 88 Q10 100 50 98"],
    M: ["M6 100 L18 0 L40 50 L66 0 L74 100", "M10 0 L8 100|M10 2 L36 44 L60 0 L66 100", "M4 100 L14 0 L44 70 L74 0 L86 100", "M8 100 L8 0 L42 40 L76 0 L76 100", "M8 100 L10 0 L44 100 L78 0 L80 100"],
    N: ["M4 100 L18 0 L44 100 L68 0", "M10 0 L6 100|M10 0 C24 40 34 100 48 98 C60 94 62 40 62 0", "M8 100 L8 0 L64 100 L64 0", "M8 0 L8 100|M8 0 L64 100|M64 0 L64 100"],
    O: ["O42 50 44 50 -80 -440"],
    P: ["M10 0 L10 100|M2 12 C24 -10 66 0 60 28 C56 48 34 54 14 52", "M8 100 L8 0 C64 -6 64 58 8 54", "M8 0 L8 100|M8 4 C50 -8 60 40 8 44"],
    Q: ["O42 50 38 50 -80 -440|M56 80 L76 100", "O42 50 38 50 -80 -440|M44 60 L88 112"],
    R: ["M8 0 L8 100|M2 12 C24 -10 62 0 56 26 C52 44 30 52 14 52 C28 56 40 92 64 98", "M8 100 L8 0 C64 -6 62 50 12 52 L58 100", "M8 0 L8 100|M8 2 C54 -6 54 44 8 46|M24 46 L58 100"],
    S: ["M58 10 C36 -8 8 6 12 28 C16 48 56 50 58 72 C60 102 24 104 8 92", "M56 6 L14 14 L12 40 L54 58 L52 90 L8 98"],
    T: ["M4 0 L66 0|M35 0 L35 100", "M8 4 L62 2|M36 2 L32 100"],
    U: ["M8 0 L8 62 C8 112 64 112 64 62 L64 0 L64 100", "M10 0 C4 60 8 100 36 100 C64 100 66 60 62 0"],
    V: ["M4 0 C10 50 18 100 28 100 C40 98 54 50 62 0", "M4 0 L34 100 L64 0"],
    W: ["M4 0 L26 100 L48 40 L70 100 L92 0", "M6 0 C6 60 10 100 26 100 C44 100 46 60 46 30 C46 70 54 100 68 100 C86 100 90 50 88 0"],
    X: ["M10 0 L58 100|M62 4 L4 96"],
    Y: ["M4 0 L38 54|M70 0 L20 100", "M4 0 L32 46 L60 0|M32 46 L32 100", "M8 0 L8 26 C10 60 60 60 62 26 L62 0 L62 70 C62 106 16 106 10 84"],
    Z: ["M6 0 L62 0 L6 100 L64 100|M16 50 L54 50", "M8 6 L58 2 L8 96 L60 96"],
    "Æ": ["M50 0 L4 100|M50 0 L50 100|M50 0 L94 0|M50 48 L88 48|M50 100 L94 100|M18 66 L50 66", "M4 100 L52 0 L96 0|M52 0 L52 100 L96 100|M22 54 L86 54", "M40 0 L4 100|M40 0 L56 100|M40 0 L86 0|M18 56 L82 56|M56 100 L98 100"],
    "Ø": ["O42 50 38 50 -80 -440|M66 14 L18 86", "O42 50 38 50 -80 -440|M6 104 L78 -4", "O36 50 30 50 -80 -440|M70 -6 L2 106"],
    "Å": ["M4 100 L39 6 L74 100|M16 64 L62 64|O39 -10 8 8 -90 -450", "M39 24 L6 100|M39 24 L72 100|M18 70 L60 70|O39 10 12 12 -90 -450", "M39 6 L4 100|M39 6 L74 100|M16 64 L62 64|M39 -14 L40 -12"],
    a: ["M46 58 C30 44 8 56 8 78 C8 102 30 104 44 74 L50 52 C46 80 48 102 60 96", "O28 75 23 25 -80 -440|M51 50 L51 100", "O28 75 23 25 -38 -346 L51 52 L51 100", "M10 58 C18 44 46 44 46 66 L46 100|M46 74 C30 70 8 72 8 86 C8 104 40 104 46 88", "M12 60 C16 46 44 44 46 64 L46 92 Q48 100 56 98 M46 74 C24 70 6 76 8 88 C12 104 38 102 46 88", "M50 54 C30 44 6 54 6 78 C6 104 34 104 46 84 L52 54 L52 98"],
    b: ["M4 90 C26 50 36 4 24 2 C12 4 8 60 10 84 C14 106 40 100 42 80 Q42 66 30 72", "M8 0 L8 100|O31 75 23 25 -180 180", "M10 0 L6 80 C6 104 48 106 50 80 C50 56 20 54 8 72", "M10 0 L8 86 C10 104 46 104 48 74 C48 54 34 50 30 56 Q36 66 58 58", "M8 0 L8 100|M8 60 C44 46 60 90 8 100"],
    c: ["O29 75 20 25 -70 -290", "M44 54 L20 52 L8 74 L18 98 L46 96"],
    d: ["O28 75 23 25 -80 -440|M51 0 L51 100", "O28 75 23 25 -38 -346 L51 0 L51 100", "M51 0 L51 100|M50 56 C20 40 0 70 10 90 C22 106 44 100 50 86"],
    e: ["M8 80 L46 66 C40 40 6 46 6 78 C6 106 38 104 50 92", "M6 72 L44 74 C46 46 10 44 7 72 C4 98 24 104 48 98", "M4 90 C30 86 46 70 40 56 C32 42 8 54 8 78 C8 104 34 104 52 86"],
    f: ["M46 8 C38 -6 22 0 22 24 L22 100|M4 50 L42 50", "M44 4 C30 -4 24 6 24 20 L20 130 C18 148 6 148 0 140|M6 54 L40 52", "M40 10 C30 -4 18 4 18 24 L18 100|M2 40 L38 40"],
    g: ["O28 75 23 25 -80 -440|M51 50 L51 124 C51 156 14 156 6 136", "O28 75 23 25 -38 -346 L51 52 L48 136 L10 146", "O28 72 22 22 -38 -346 L50 52 L46 128 C40 156 6 146 14 130 C20 118 40 112 58 100"],
    h: ["M20 6 C40 -10 14 40 8 100 C18 60 44 52 42 76 L42 94 Q46 102 56 94", "M10 0 L8 100 C14 66 36 56 44 76 Q48 98 60 96", "M8 0 L8 100 L8 74 C12 42 48 42 48 70 L48 100", "M8 0 L8 100|M8 70 C16 44 46 44 46 72 L46 100"],
    i: ["M8 50 L8 100|M8 27 L8.6 28", "M8 50 L8 100", "M8 50 L8 88 Q8 101 19 97", "M8 52 L8 100|O8 26 6 6 -90 -450"],
    j: ["M30 50 L28 126 C26 156 4 154 6 138 C10 122 34 112 48 102|M30 27 L30.6 28", "M30 50 L30 124 C30 156 6 155 2 138", "M24 50 L22 138 Q18 150 2 146|M26 27 L26.6 28", "M30 52 L30 100 Q28 114 8 110|M30 27 L30.6 28"],
    k: ["M12 0 L8 100|M44 50 C26 58 16 68 10 76 C24 78 36 92 52 98", "M14 48 L8 100|M46 46 L12 74|M20 70 L48 98", "M8 0 L8 100|M42 52 L10 76|M20 70 L46 100", "M8 0 L8 100|M46 50 L10 74 L48 100", "M8 0 L8 100 L8 76 C20 44 48 50 40 66 C34 78 18 76 10 76 L46 100"],
    l: ["M8 0 L8 100", "M4 90 C30 60 40 10 26 2 C12 -2 8 40 10 80 Q14 102 30 94"],
    m: ["M4 60 Q8 48 12 58 L10 98 C16 64 30 48 36 62 L36 98 C40 64 58 48 64 62 L64 92 Q68 102 78 94", "M8 50 L8 100 L8 74 C12 42 40 42 40 70 L40 100 L40 74 C44 42 72 42 72 70 L72 100", "M8 100 L8 50|M8 66 C16 46 38 46 38 66 L38 100|M38 66 C46 46 70 46 70 66 L70 100", "M6 100 L10 54 L34 96 L58 54 L66 100"],
    n: ["M4 60 Q10 50 12 58 L10 98 C16 66 34 46 40 62 L42 92 Q46 102 56 94", "M8 50 L8 100 L8 74 C12 42 48 42 48 70 L48 100", "M8 100 L8 50|M8 66 C16 46 44 46 44 66 L44 100", "M6 100 C6 40 46 40 46 100"],
    o: ["O28 75 25 25 -80 -440", "O28 75 18 25 -80 -440", "O26 75 22 25 -60 -430 Q46 62 60 58"],
    p: ["M8 50 L8 150|O31 75 23 25 -180 180", "M8 50 L8 150|M8 56 C50 40 62 92 8 98", "M8 150 L8 54 C50 42 58 94 10 98"],
    q: ["O28 75 23 25 -38 -346 L51 52 L48 148|M34 118 L66 112", "O28 75 23 25 -80 -440|M51 50 L51 150", "O28 75 23 25 -38 -346 L51 52 L51 148 L64 132"],
    r: ["M4 52 L10 98 C14 70 24 54 44 54", "M8 50 L8 100|M8 70 C14 54 28 48 40 56", "M8 52 L10 100 L10 80 L20 58 L40 52", "M8 100 L8 54 L36 52"],
    s: ["M34 50 C10 50 10 66 24 74 C44 84 36 104 8 98", "M44 52 C30 48 14 52 16 64 C20 78 42 82 40 94 C34 106 14 102 14 94", "M40 54 C20 44 4 58 12 68 C22 78 46 78 42 92 C36 104 14 102 6 96", "M42 52 L10 56 L12 72 L42 80 L40 96 L6 98", "M4 98 L28 52 C28 74 46 82 40 94 C32 104 16 100 12 94"],
    t: ["M18 4 L16 78 C16 106 40 104 42 88|M2 44 L40 42", "M22 10 L10 88 C10 104 34 102 42 90|M2 46 L42 44", "M18 10 L18 100|M2 44 L36 44", "M18 14 L18 86 Q18 102 34 96|M4 34 L36 34", "M20 0 L20 100|M4 30 L38 30", "M18 14 L18 100|M18 50 L40 50"],
    u: ["M2 98 L20 50 L16 84 C16 106 40 104 46 80 L52 50 L50 88 Q50 102 62 94", "M8 50 L8 78 C8 108 44 108 46 78 L46 50", "M8 50 L8 78 C8 108 42 106 48 78 L48 50|M48 50 L48 100", "M8 50 C4 90 14 100 26 100 C42 100 48 86 46 50"],
    v: ["M4 50 C6 80 10 100 22 100 C38 100 42 70 40 52", "M4 60 Q14 44 16 70 C18 108 44 100 46 66 Q46 48 38 52 Q42 66 60 60", "M5 50 L22 100 L42 50", "M4 50 Q16 60 24 98 Q40 80 42 52 Q50 60 60 56"],
    w: ["M4 50 C4 86 10 100 20 100 C34 100 38 80 38 60 C38 84 42 100 54 100 C70 100 74 80 72 50", "M4 50 L20 100 L36 70 L52 100 L68 50"],
    x: ["M8 50 L40 100|M44 54 L4 96", "M4 54 C24 46 26 74 26 76 C26 90 40 104 50 94|M46 52 C30 50 26 70 24 80 C20 98 8 102 2 96"],
    y: ["M8 50 C6 88 34 92 46 52 L44 120 C42 156 12 156 14 138 C16 124 40 112 58 102", "M6 52 C10 84 34 84 44 52 L22 140 C14 158 2 148 8 134 L52 96", "M5 50 L28 98|M50 50 L14 148", "M5 50 L28 96 L50 50 L28 96 L12 146", "M8 50 L8 78 C8 104 42 104 46 78 L46 50|M46 50 L46 130 C44 152 20 152 10 144", "M8 50 C8 90 40 94 46 54 L38 140 L8 148"],
    z: ["M6 50 L44 52 L6 100 L48 98|M12 74 L46 74", "M10 54 Q24 44 40 52 L8 98 Q28 92 48 98", "M6 50 L44 50 L5 100 L46 100|M12 76 L40 76", "M8 56 C20 44 42 50 38 62 C34 74 20 76 18 78 C44 76 46 110 34 130 C22 150 6 140 6 130"],
    "æ": ["O24 75 19 25 -80 -440|M44 74 L82 74 C82 42 44 42 44 76 C44 107 76 106 84 90", "M8 58 C14 44 42 44 44 66 L44 88|M44 74 C28 70 6 72 6 86 C6 104 40 104 44 86 M44 74 L84 74 C84 42 46 42 45 74 C44 106 76 106 84 92", "O26 75 21 25 -38 -346 L47 52 L47 98|M48 74 L84 74 C84 42 48 42 48 76 C48 107 76 106 84 90", "M44 60 C20 40 0 70 8 88 C18 106 40 96 48 72 C56 40 90 50 80 66 C74 76 52 76 48 78 C50 106 78 104 88 92"],
    "ø": ["O29 75 23 25 -80 -440|M44 58 L14 92", "O29 75 23 25 -80 -440|M5 105 L53 45", "O29 75 20 25 -80 -440|M60 38 L-4 112"],
    "å": ["O28 75 23 25 -80 -440|M51 50 L51 100|O34 28 9 9 -90 -450", "O28 75 23 25 -38 -346 L51 52 L51 100|O30 30 7 7 -90 -450", "M10 58 C18 44 46 44 46 66 L46 100|M46 74 C30 70 8 72 8 86 C8 104 40 104 46 88|O28 26 9 9 -90 -450", "O28 75 23 25 -38 -346 L51 52 L51 98|M30 28 L30.6 29", "O28 75 23 25 -38 -346 L51 52 L51 88 Q51 101 61 97|O30 34 14 12 -90 -450"],
    0: ["O30 50 30 50 -80 -440", "O24 50 19 50 -80 -440"],
    1: ["M6 24 L30 0 L30 100", "M4 40 L30 2 L24 100", "M6 24 L30 0 L30 100|M10 100 L50 100", "M2 40 L30 0 L30 100", "M22 6 L30 0 L28 100"],
    2: ["M6 20 C14 -8 60 -4 54 30 L6 98 L58 98", "M8 24 C14 -6 54 -6 52 26 C50 52 20 80 8 94 C-2 104 18 82 26 90 Q40 104 60 94", "M10 8 L48 6 L46 40 L8 98 L56 98"],
    3: ["M8 0 L52 0 L26 40 C62 38 66 78 48 94 Q26 106 6 92", "M10 6 C50 -8 60 38 22 46 C66 46 62 104 8 96", "M8 4 L48 6 L20 46 L52 70 L40 96 L6 98"],
    4: ["M30 0 C20 30 10 50 4 60 L58 58|M44 30 L38 100", "M36 0 L5 66 L62 66|M36 0 L36 100", "M12 0 L10 50 L52 50|M52 0 L52 100", "M44 100 L44 0 L4 66 L62 66", "M10 4 L8 46 Q26 54 48 46|M50 4 L46 100"],
    5: ["M52 2 L14 4 L10 44 C30 36 52 48 50 72 C46 100 20 102 4 92", "M54 0 L14 0 L10 46 C26 34 58 38 57 70 C56 106 16 106 5 86", "M50 0 L16 4 L14 42 L48 54 L48 88 L6 98", "M14 0 L14 44 C50 34 64 90 8 98|M14 0 L50 0"],
    6: ["M40 0 C16 30 4 56 6 78 C10 106 54 104 52 76 C50 50 14 56 8 76", "M30 0 L6 74 C6 104 48 104 46 78 C44 56 12 60 8 80"],
    7: ["M6 0 L56 0 L22 100|M20 50 L52 50", "M6 14 L6 0 L54 0 L26 100", "M4 6 L50 2 Q34 50 30 100", "M6 0 L48 0 L44 100"],
    8: ["O32 24 20 24 -90 -450|O32 74 26 26 -90 -450", "M50 10 C20 -10 0 20 24 40 L46 60 C66 90 20 110 10 84 C6 66 40 50 50 30 C54 20 50 12 46 8", "M10 10 L50 90 C40 108 14 104 14 88 L52 14 C40 -6 14 0 10 10"],
    9: ["M48 12 C30 -8 8 6 8 26 C8 50 40 50 48 24 L50 10 C50 50 48 80 40 100", "O29 28 24 28 -20 -360 L53 60 C50 96 24 108 10 92", "O26 26 20 26 -90 -450|M46 20 L46 100", "O29 30 24 28 -20 -360 L50 100"],
    ",": ["M10 92 L4 112"],
    "!": ["M10 0 L8 74|O8 96 4 4 -90 -450"],
    "?": ["M6 22 C8 -8 52 -8 48 26 C44 44 26 44 26 72|O26 96 4 4 -90 -450", "M10 10 C34 -8 56 14 44 34 Q30 48 30 70|M30 97 L30.6 98"]
  };

  // Punktene langs en strek, med omtrent to enheter mellom hvert.
  function bane(d) {
    var t = d.replace(/([MLQCO])/g, " $1 ").trim().split(/[\s,]+/), i = 0, ut = [], x = 0, y = 0;
    function tall() { return parseFloat(t[i++]); }
    function til(nx, ny) { x = nx; y = ny; ut.push([x, y]); }
    function kurve(n, f) { for (var k = 1; k <= n; k++) { var p = f(k / n); til(p[0], p[1]); } }
    while (i < t.length) {
      var k = t[i++];
      if (k === "M") { til(tall(), tall()); }
      else if (k === "L") {
        var x0 = x, y0 = y, x1 = tall(), y1 = tall(), n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 2));
        kurve(n, function (s) { return [x0 + (x1 - x0) * s, y0 + (y1 - y0) * s]; });
      } else if (k === "Q" || k === "C") {
        var a = [x, y], b = [tall(), tall()], c = [tall(), tall()], e = k === "C" ? [tall(), tall()] : null;
        kurve(24, function (s) {
          var r = 1 - s;
          return e ? [0, 1].map(function (j) { return r * r * r * a[j] + 3 * r * r * s * b[j] + 3 * r * s * s * c[j] + s * s * s * e[j]; })
            : [0, 1].map(function (j) { return r * r * a[j] + 2 * r * s * b[j] + s * s * c[j]; });
        });
      } else if (k === "O") {
        var cx = tall(), cy = tall(), rx = tall(), ry = tall(), fra = tall(), slutt = tall(), g = Math.PI / 180;
        til(cx + rx * Math.cos(fra * g), cy + ry * Math.sin(fra * g));
        kurve(Math.max(8, Math.round(Math.abs(slutt - fra) / 7)), function (s) {
          var v = (fra + (slutt - fra) * s) * g;
          return [cx + rx * Math.cos(v), cy + ry * Math.sin(v)];
        });
      } else throw new Error("Ukjent bane: " + d);
    }
    return ut;
  }

  var TEGN = {};
  Object.keys(FORMER).forEach(function (c) {
    var f = FORMER[c];
    TEGN[c] = { tegn: c, bredde: f[0], streker: f.slice(1).map(bane), slik: SLIK[c] };
  });

  // ---------- 2. Gjenkjenning ----------
  // Tegnet gjøres om til en punktsky med retning på hvert punkt, og sammenlignes med malene begge veier (hvert punkt mot det
  // nærmeste i den andre skyen). Da spiller strekrekkefølge og løft liten rolle. I tillegg teller skriverekkefølgen litt,
  // bredde mot høyde, plasseringen mot linjene, og små merker over og under (prikk og ring).
  var N = 36;
  var V = { form: 0.58, retn: 3, tak: 2.4, rekke: 0.15, rekkeTak: 1.2, bredde: 0.045, plass: 0.04, sig: 33, vri: 0.05, merke: 0.6, prikk: 0.15, blekk: 1.2 };

  function xy(p) { return Array.isArray(p) ? p : [p.x, p.y]; }
  function rensStreker(streker) {
    var ut = [];
    (streker || []).forEach(function (s) {
      var r = [];
      (s.p || s).forEach(function (q) {
        var p = xy(q), f = r[r.length - 1];
        if (isFinite(p[0]) && isFinite(p[1]) && (!f || Math.hypot(p[0] - f[0], p[1] - f[1]) > 0.01)) r.push([p[0], p[1]]);
      });
      if (r.length) ut.push(r);
    });
    return ut;
  }
  function lengde(s) { var l = 0; for (var i = 1; i < s.length; i++) l += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); return l; }
  function ramme(streker) {
    var r = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
    streker.forEach(function (s) { s.forEach(function (p) {
      if (p[0] < r.x0) r.x0 = p[0]; if (p[0] > r.x1) r.x1 = p[0]; if (p[1] < r.y0) r.y0 = p[1]; if (p[1] > r.y1) r.y1 = p[1];
    }); });
    r.b = r.x1 - r.x0; r.h = r.y1 - r.y0; r.cx = (r.x0 + r.x1) / 2; r.cy = (r.y0 + r.y1) / 2;
    return r;
  }

  // Jevnt fordelte punkter langs alt blekket. Små streker (prikker) får alltid minst ett punkt.
  function punkter(streker, n) {
    var L = streker.map(lengde), sum = L.reduce(function (a, b) { return a + b; }, 0) || 1, steg = sum / n, ut = [], rest = steg / 2;
    streker.forEach(function (s, si) {
      var fra = ut.length;
      for (var i = 1; i < s.length; i++) {
        var a = s[i - 1], b = s[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), brukt = 0;
        while (d - brukt >= rest) {
          brukt += rest; rest = steg;
          var f = brukt / d;
          ut.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 0, 0, si]);
        }
        rest -= d - brukt;
      }
      if (ut.length === fra) { var r = ramme([s]); ut.push([r.cx, r.cy, 0, 0, si]); rest = steg / 2; }
      // Retningen tas over to steg, så skjelving ikke betyr noe.
      for (var j = fra; j < ut.length; j++) {
        var p = ut[Math.max(fra, j - 1)], q = ut[Math.min(ut.length - 1, j + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
        if (l > 0) { ut[j][2] = (q[0] - p[0]) / l; ut[j][3] = (q[1] - p[1]) / l; }
      }
    });
    return ut;
  }

  // Små merker holdes utenfor formen: prikk eller ring over, og prikk under. Gir typen, og strekene uten merkene.
  function merker(streker) {
    var m = { over: "", under: "", kropp: streker };
    if (streker.length < 2) return m;
    var alt = ramme(streker), H = Math.max(alt.h, alt.b, 1), ta = {};
    streker.forEach(function (s, i) {
      var r = ramme([s]), st = Math.max(r.b, r.h);
      if (st > H * 0.4) return;
      var andre = ramme(streker.filter(function (_, j) { return j !== i && !ta[j]; }));
      if (andre.h < st) return;
      var ring = lengde(s) > 1.9 * st && Math.min(r.b, r.h) > 0.45 * st && st > H * 0.07;
      if (!ring && st > H * 0.25) return;
      if (r.cy < andre.y0 + (ring ? 0.1 : 0.02) * H && r.y1 < andre.y0 + H * 0.2) { m.over = ring ? "ring" : (m.over || "prikk"); ta[i] = 1; }
      else if (r.cy > andre.y1 - H * 0.02 && st < H * 0.2) { m.under = "prikk"; ta[i] = 1; }
    });
    m.kropp = streker.filter(function (_, i) { return !ta[i]; });
    if (!m.kropp.length) m.kropp = streker;
    return m;
  }

  function normaliser(pkt) {
    var n = pkt.length, mx = 0, my = 0, i;
    for (i = 0; i < n; i++) { mx += pkt[i][0]; my += pkt[i][1]; }
    mx /= n; my /= n;
    var sx = 0, sy = 0;
    for (i = 0; i < n; i++) { sx += (pkt[i][0] - mx) * (pkt[i][0] - mx); sy += (pkt[i][1] - my) * (pkt[i][1] - my); }
    sx = Math.sqrt(sx / n); sy = Math.sqrt(sy / n);
    var s = Math.sqrt(sx * sx + sy * sy) || 1, gx = Math.max(sx, 0.3 * s), gy = Math.max(sy, 0.3 * s);
    // Halvveis mellom å beholde formen og å strekke den ut: barn skriver ofte for bredt eller for smalt.
    var fx = 1 / (Math.pow(s, 1 - V.form) * Math.pow(gx * 1.414, V.form)), fy = 1 / (Math.pow(s, 1 - V.form) * Math.pow(gy * 1.414, V.form));
    var ut = new Float64Array(n * 4);
    for (i = 0; i < n; i++) {
      ut[i * 4] = (pkt[i][0] - mx) * fx; ut[i * 4 + 1] = (pkt[i][1] - my) * fy;
      var dx = pkt[i][2] * fx, dy = pkt[i][3] * fy, l = Math.hypot(dx, dy);
      if (l > 0) { ut[i * 4 + 2] = dx / l; ut[i * 4 + 3] = dy / l; }
    }
    return { p: ut, n: n, forhold: Math.log(gx / gy) };
  }

  function beskriv(streker, hel) {
    var m = merker(streker), kropp = hel ? streker : m.kropp, r = ramme(kropp), k = normaliser(punkter(kropp, N));
    k.topp = r.y0; k.bunn = r.y1; k.merke = hel ? { over: "", under: "" } : m; k.kropp = kropp;
    k.blekk = Math.log((kropp.reduce(function (l, s) { return l + lengde(s); }, 0) + 5) / (Math.hypot(r.b, r.h) + 5));
    return k;
  }

  // Avstand mellom to skyer: hvert punkt mot det nærmeste i den andre, i sted og retning (uten å se på hvilken vei streken gikk).
  function skyAvstand(a, b) {
    var A = a.p, B = b.p, na = a.n, nb = b.n, tak = V.tak, w = V.retn, sumA = 0, sumB = 0, i, j;
    var best = skyAvstand.best; if (best.length < nb) best = skyAvstand.best = new Float64Array(nb + 20);
    for (j = 0; j < nb; j++) best[j] = tak;
    for (i = 0; i < na; i++) {
      var x = A[i * 4], y = A[i * 4 + 1], u = A[i * 4 + 2], v = A[i * 4 + 3], m = tak;
      for (j = 0; j < nb; j++) {
        var dx = x - B[j * 4], dy = y - B[j * 4 + 1], d = dx * dx + dy * dy;
        if (d >= m && d >= best[j]) continue;
        var c = u * B[j * 4 + 2] + v * B[j * 4 + 3];
        d += w * (1 - c * c) * ((u || v) && (B[j * 4 + 2] || B[j * 4 + 3]) ? 1 : 0.3);
        if (d < m) m = d;
        if (d < best[j]) best[j] = d;
      }
      sumA += m;
    }
    for (j = 0; j < nb; j++) sumB += best[j];
    return (sumA / na + sumB / nb) / 2;
  }
  skyAvstand.best = new Float64Array(80);

  // Samme rekkefølge og samme vei gir en liten fordel.
  function rekkeAvstand(a, b) {
    var n = Math.min(a.n, b.n), sum = 0;
    for (var i = 0; i < n; i++) {
      var ia = Math.round(i * (a.n - 1) / (n - 1 || 1)) * 4, ib = Math.round(i * (b.n - 1) / (n - 1 || 1)) * 4;
      var dx = a.p[ia] - b.p[ib], dy = a.p[ia + 1] - b.p[ib + 1];
      sum += dx * dx + dy * dy + 0.5 * (1 - (a.p[ia + 2] * b.p[ib + 2] + a.p[ia + 3] * b.p[ib + 3]));
    }
    return Math.min(V.rekkeTak, sum / n);
  }

  function klem(x, tak) { return x > tak ? tak : x; }
  function merkeStraff(k, m) {
    var s = 0, a = k.merke, b = m.merke;
    if (a.over !== b.over) s += (a.over === "ring" && b.over === "prikk") || (a.over === "prikk" && b.over === "ring") ? V.prikk : (a.over || b.over) === "prikk" ? V.prikk * 1.5 : V.merke;
    if (a.under !== b.under) s += V.prikk * 2;
    return s;
  }

  // Kruseduller har mye mer blekk enn en bokstav på samme størrelse.
  function blekkStraff(x) { x = Math.max(0, Math.abs(x) - 0.2); return V.blekk * klem(x * x, 1); }

  var MALER = null;
  function maler() {
    if (MALER) return MALER;
    MALER = [];
    Object.keys(TEGN).forEach(function (c) {
      var alle = [TEGN[c].streker].concat((VARIANTER[c] || []).map(function (v) { return v.split("|").map(bane); }));
      alle.forEach(function (s, i) {
        var k = beskriv(s); k.tegn = c; k.nr = i; MALER.push(k);
        // Ringen henger av og til fast i bokstaven, og da er alt én form.
        if (k.merke.over === "ring") { k = beskriv(s, true); k.tegn = c; k.nr = i; MALER.push(k); }
      });
    });
    return MALER;
  }

  // Litt vridd og litt skrå utgaver av det som ble skrevet, så skjeve bokstaver også passer.
  function vridd(streker, vinkel, skraa) {
    var c = Math.cos(vinkel), s = Math.sin(vinkel);
    return streker.map(function (st) { return st.map(function (p) { var x = p[0] + skraa * p[1]; return [x * c - p[1] * s, x * s + p[1] * c]; }); });
  }
  var STILLINGER = [[0.17, 0], [-0.17, 0], [0, 0.25], [0, -0.2], [0, 0.45]];

  function plassStraff(k, m, linjer) {
    if (!linjer) return 0;
    var a = (k.topp - m.topp) / V.sig, b = (k.bunn - m.bunn) / V.sig;
    return V.plass * (klem(a * a, 9) + klem(b * b, 9));
  }

  // Avstanden til hvert tegn (lav er bra). «streker» er i enheter der grunnlinjen er 100 og taket er 0 når «linjer» er med.
  function avstander(streker, tegn, linjer, egne) {
    var k = beskriv(streker), liste = egne || maler(), ut = {}, i, m;
    var med = null; if (tegn) { med = {}; tegn.forEach(function (t) { med[t] = 1; }); }
    function samlet(kk, m, ekstra) {
      return skyAvstand(kk, m) + V.rekke * rekkeAvstand(kk, m) + V.bredde * klem((k.forhold - m.forhold) * (k.forhold - m.forhold), 2) +
        plassStraff(k, m, linjer) + merkeStraff(k, m) + blekkStraff(k.blekk - m.blekk) + ekstra;
    }
    var beste = {};
    for (i = 0; i < liste.length; i++) {
      m = liste[i];
      if (med && !med[m.tegn]) continue;
      var d = samlet(k, m, 0);
      if (!(ut[m.tegn] <= d)) { ut[m.tegn] = d; beste[m.tegn] = m; }
    }
    // Bare de som alt ligner, prøves i andre stillinger.
    var topp = Object.keys(ut).sort(function (a, b) { return ut[a] - ut[b]; }).slice(0, 10);
    STILLINGER.forEach(function (st) {
      var kk = normaliser(punkter(vridd(k.kropp, st[0], st[1]), N));
      topp.forEach(function (c) { var d = samlet(kk, beste[c], V.vri); if (d < ut[c]) ut[c] = d; });
    });
    return ut;
  }

  function iLinjer(streker, linjer) {
    if (!linjer) return streker;
    var g = linjer.grunn, f = 100 / (g - linjer.topp);
    if (linjer.topp === 0 && g === 100) return streker;
    return streker.map(function (s) { return s.map(function (p) { return [p[0] * f, 100 + (p[1] - g) * f]; }); });
  }
  function poeng(d) { return Math.exp(-2.6 * d); }

  // Rangert liste: [{tegn, score}] med score 0–1. kandidater er en streng eller liste (standard alle tegn).
  // linjer: {topp, grunn} gir y for taket og grunnlinjen, og trengs for å skille stor og liten (c/C, o/O, s/S …).
  function les(streker, valg) {
    valg = valg || {};
    var s = rensStreker(streker); if (!s.length) return [];
    s = iLinjer(s, valg.linjer);
    var kand = valg.kandidater ? Array.from(valg.kandidater) : null;
    if (kand && valg.forventet && kand.indexOf(valg.forventet) < 0) kand.push(valg.forventet);
    var d = avstander(s, kand, valg.linjer);
    if (valg.forventet && d[valg.forventet] != null) d[valg.forventet] = Math.max(0, d[valg.forventet] - 0.06);
    return Object.keys(d).map(function (c) { return { tegn: c, score: poeng(d[c]) }; }).sort(function (a, b) { return b.score - a.score; });
  }

  // Tegn som har samme form som stor og liten. De skilles bare på høyden mot linjene.
  var LIKE = "cCoOpPsSuUvVwWxXzZøØyYjJ";
  // Speilvending betyr ingenting for disse (eller gir en annen bokstav med samme form).
  var SYMMETRISK = "AHIMOTUVWXYilotuvwx08.,!?-ØøÅ";
  var BOKSTAVER = "ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅabcdefghijklmnopqrstuvwxyzæøå";
  var SIFFER = "0123456789", PUNKTUM = ".,!?-";
  // Forveksles lett av barn: her skal formen være tydeligere før den godtas.
  var FARLIG = { b: "dpqh", d: "bpqa", p: "qbd", q: "pdg", a: "ådqo", "å": "a", o: "øa", "ø": "o", O: "ØQ", "Ø": "O", Q: "O", A: "Å", "Å": "A", n: "hmu", h: "nbk", m: "nw", u: "vn", v: "u", U: "V", V: "U",
    e: "c", c: "e", g: "qy", y: "g", "æ": "a", E: "F", F: "E", P: "R", R: "P", M: "NHW", N: "MHW", H: "MN", W: "VM", K: "X", X: "K", C: "G", G: "CO", D: "BO", B: "D", i: "j", j: "i", l: "t", t: "lf", f: "t",
    0: "6", 6: "90", 9: "64", 1: "74", 7: "12", 2: "57", 5: "26", 3: "85", 8: "3", 4: "91" };
  var KRAV = {
    snill: { tak: 0.95, slakk: 0.2, farlig: 0.07, liten: 6, stor: 44 },
    vanlig: { tak: 0.88, slakk: 0.14, farlig: 0.04, liten: 14, stor: 36 },
    streng: { tak: 0.65, slakk: 0.08, farlig: 0.02, liten: 24, stor: 28 }
  };

  function annenStr(c) { var s = c.toUpperCase(), l = c.toLowerCase(); return s === l ? null : (c === s ? l : s); }
  function speil(streker) { var r = ramme(streker); return streker.map(function (s) { return s.map(function (p) { return [r.x0 + r.x1 - p[0], p[1]]; }); }); }
  function kandidaterFor(tegn) {
    if (SIFFER.indexOf(tegn) >= 0) return Array.from(SIFFER);
    if (PUNKTUM.indexOf(tegn) >= 0) return Array.from(PUNKTUM + "lIi1");
    return Array.from(BOKSTAVER);
  }

  // ---------- Er alle strekene med? ----------
  // En i uten prikk eller en H uten tverrstrek skal ikke godkjennes (eieren 28. desember 2026). Det som er skrevet, sammenlignes med
  // uferdige utgaver av tegnet: uten én av strekene, og med bare de første. Ligner det mest på en av dem, mangler det en strek.
  var UFERDIG = {}, UFERDIG_KRAV = 0.03;
  // Halve utgaver av andre vanlige skrivemåter: [nummeret på streken som mangler, det som står der]
  var HALVE = {
    K: [[1, "M8 0 L8 100|M56 4 L10 50"], [1, "M8 0 L8 100|M22 42 L60 100"]],
    k: [[1, "M8 0 L8 100|M42 52 L10 76"], [1, "M8 0 L8 100|M20 70 L46 100"]],
    N: [[1, "M8 0 L8 100|M8 0 L64 100"]],
    f: [[1, "M44 4 C30 -4 24 6 24 20 L20 130 C18 148 6 148 0 140"]],
    "å": [[0, "O28 75 23 25 -80 -440|O34 28 9 9 -90 -450"]]
  };
  function uferdige(tegn) {
    if (UFERDIG[tegn]) return UFERDIG[tegn];
    var st = TEGN[tegn] ? TEGN[tegn].streker : [], ut = [], sett = {};
    function ny(med, mangler) { var id = med.join(); if (!med.length || sett[id]) return; sett[id] = 1; var s = med.map(function (i) { return st[i]; }), k = beskriv(s); k.tegn = "u" + ut.length; k.mangler = mangler; k.streker = s; ut.push(k); }
    var alle = st.map(function (_, i) { return i; });
    if (st.length > 1) { alle.forEach(function (i) { ny(alle.filter(function (j) { return j !== i; }), i); }); for (var n = st.length - 2; n > 0; n--) ny(alle.slice(0, n), n); }
    (HALVE[tegn] || []).forEach(function (h) { var s = h[1].split("|").map(bane), k = beskriv(s); k.tegn = "u" + ut.length; k.mangler = h[0]; k.streker = TEGN[tegn].streker.filter(function (_, i) { return i !== h[0]; }); ut.push(k); });
    return UFERDIG[tegn] = ut;
  }
  // En liten strek, prikk eller ring over (eller under) resten av bokstaven. Barn lager gjerne prikken som en kort strek.
  function harMerke(streker, under, naboer) {
    var andre = streker.length > 1 ? streker.slice().sort(function (a, b) { return lengde(b) - lengde(a); }) : streker, kropp = ramme([andre[0]]), H = Math.max(kropp.h, 30);
    return streker.concat(naboer || []).some(function (s) {
      if (s === andre[0]) return false;
      var r = ramme([s]); if (Math.max(r.b, r.h) > H * 0.65 || r.cx < kropp.x0 - 24 || r.cx > kropp.x1 + 24) return false;
      return under ? r.cy > kropp.y1 - H * 0.02 : r.cy < kropp.y0 + H * 0.2;
    });
  }
  // Armene på E, F, Æ og 5 telles for seg: barn lager dem gjerne korte, og da ligner en hel E mye på en med bare to.
  // Høyrekanten av bokstaven måles i 24 høyder. Ryggen er den rette linjen de fleste ligger på, og armene er det som stikker ut.
  var ARMER = { E: 3, F: 2, "Æ": 3, 5: 1 };
  function harArmer(s, tegn) {
    var B = 24, r = ramme(s), H = Math.max(r.h, 20), V0 = [], H0 = [], i, j, q;
    for (i = 0; i < B; i++) { V0.push(1e9); H0.push(-1e9); }
    function sett(x, y) { var b = Math.max(0, Math.min(B - 1, Math.floor((y - r.y0) / H * B))); if (x < V0[b]) V0[b] = x; if (x > H0[b]) H0[b] = x; }
    s.forEach(function (st) { st.forEach(function (p, n) { var a = st[n - 1] || p, ant = Math.ceil(Math.hypot(p[0] - a[0], p[1] - a[1]) / 2) || 1; for (q = 0; q <= ant; q++) sett(a[0] + (p[0] - a[0]) * q / ant, a[1] + (p[1] - a[1]) * q / ant); }); });
    if (tegn === "5") { for (i = 0; i < B * 0.25; i++) if (H0[i] - V0[i] > H * 0.13) return true; return false; }
    var best = -1, rygg = null;
    for (i = 0; i < B; i++) for (j = i + 4; j < B; j++) {
      if (H0[i] < -1e8 || H0[j] < -1e8) continue; var k = (H0[j] - H0[i]) / (j - i), n = 0; if (Math.abs(k) * B > H * 0.5) continue;
      for (q = 0; q < B; q++) { var d = H0[q] - H0[i] - k * (q - i); if (Math.abs(d) < H * 0.05) n++; else if (d < 0 && H0[q] > -1e8) n -= 0.5; }
      if (n > best) { best = n; rygg = function (y) { return this.a + this.k * y; }.bind({ a: H0[i] - k * i, k: k }); }
    }
    if (!rygg) return false;
    var antall = 0, inne = false; for (i = 0; i < B; i++) { var ut = H0[i] - rygg(i) > H * 0.1; if (ut && !inne) antall++; inne = ut; }
    return antall >= ARMER[tegn];
  }
  function manglerStrek(s, tegn, dHel, linjer, naboer) {
    if (tegn === "i" || tegn === "j") return harMerke(s, false, naboer) ? null : { strek: 1, av: 0 };
    if (tegn === "!" || tegn === "?") return harMerke(s, true, naboer) ? null : { strek: 1, av: 0 };
    if (tegn === ":") return s.length > 1 ? null : { strek: 1, av: 0 };
    var u = uferdige(tegn), krav = UFERDIG_KRAV, sikkert = false; if (!u.length) return null;
    if (ARMER[tegn]) {
      if (!harArmer(s, tegn)) { sikkert = true; u = u.filter(function (x) { return x.mangler > 0; }); }
      else if (tegn === "Æ") { u = u.filter(function (x) { return x.mangler < 2; }); krav = 0.06; } // armene er der, men ryggen eller skråstreken kan mangle
      else return null;
    }
    var d = avstander(s, null, linjer, u), best = u.slice().sort(function (a, b) { return d[a.tegn] - d[b.tegn]; })[0];
    return sikkert || d[best.tegn] < dHel - krav ? { strek: best.mangler, av: d[best.tegn], mal: best.streker } : null;
  }
  function mangelTekst(c, i) {
    if (c === "i" || c === "j") return "Husk prikken over " + c + "-en!";
    if (c === "å") return i === 1 ? "Husk ringen over å-en!" : "Nesten ferdig! Det mangler en strek.";
    if (c === "Å" && i === 3) return "Husk ringen på toppen!";
    if (c === "!" || c === "?") return "Husk prikken under!";
    if (c === ":") return "Husk begge prikkene!";
    if ((/[ft]/.test(c) && i === 1) || (/[AHÅ]/.test(c) && i === 2)) return "Husk streken på tvers!";
    if (/[øØ]/.test(c) && i === 1) return "Husk den skrå streken!";
    if (c === "Q" && i === 1) return "Husk den lille halen!";
    if (/[T5]/.test(c) && i === 1) return "Husk taket på toppen!";
    if (c === "E" && i > 0) return "E skal ha tre armer!";
    if (c === "F" && i > 0) return "F skal ha to armer!";
    return "Nesten ferdig! Det mangler en strek.";
  }

  // Er dette bokstaven vi venter? Svaret forteller også hva det ligner på, og hva som skiller.
  //   {riktig, lest, sikker 0–1, speilvendt, storliten, mangler, liste}
  //   mangler: null, eller {strek (nummer fra 0), tekst, form (resten ligner på bokstaven)} når bokstaven er begynt på, men ikke ferdig
  // valg: {linjer:{topp, grunn}, streng: "snill"|"vanlig"|"streng", storliten: "skill"|"likt", kandidater}
  function vurder(streker, tegn, valg) {
    valg = valg || {};
    var ut = { riktig: false, ventet: tegn, lest: "", sikker: 0, speilvendt: false, storliten: false, mangler: null, liste: [] };
    var s = rensStreker(streker); if (!s.length) return ut;
    s = iLinjer(s, valg.linjer);
    // En liten klatt ved grunnlinjen er et punktum, uansett form.
    if (tegn === "." && valg.linjer) { var kl = ramme(s); if (kl.b < 24 && kl.h < 22 && kl.cy > 78 && kl.cy < 124) { ut.riktig = true; ut.lest = "."; ut.sikker = 1; ut.liste = [{ tegn: ".", score: 1 }]; return ut; } }
    var krav = KRAV[valg.streng] || KRAV.vanlig;
    var kand = valg.kandidater ? Array.from(valg.kandidater) : kandidaterFor(tegn);
    if (kand.indexOf(tegn) < 0) kand.push(tegn);
    var d = avstander(s, kand, valg.linjer), annen = annenStr(tegn);
    // Ventes en liten bokstav, er store bokstaver av andre slag mindre sannsynlige, og omvendt.
    if (annen) kand.forEach(function (c) { if (c !== annen && annenStr(c) && (c === c.toLowerCase()) !== (tegn === tegn.toLowerCase())) d[c] += 0.07; });
    ut.liste = Object.keys(d).map(function (c) { return { tegn: c, score: poeng(d[c]) }; }).sort(function (a, b) { return b.score - a.score; });
    var samme = annen && LIKE.indexOf(tegn) >= 0 && d[annen] != null;
    var dE = samme ? Math.min(d[tegn], d[annen]) : d[tegn], best = null;
    // Den beste av de andre. Tegn som ser helt like ut når ordet er kjent, er ikke konkurrenter.
    var lik = { l: "I", I: "li", i: "lI" }[tegn] || "";
    kand.forEach(function (c) {
      if (c === tegn || c === annen || lik.indexOf(c) >= 0) return;
      if (best === null || d[c] < d[best]) best = c;
    });
    function holder(x) {
      // Jo mindre det ligner, jo tydeligere må det være nærmere denne bokstaven enn de andre. Ellers slipper kruseduller inn.
      var f = klem(Math.max(0, x - 0.45) / (krav.tak - 0.45), 1), slakk = krav.slakk * (0.4 + x) * (1 - f) - 0.1 * f;
      if (x > krav.tak || (best !== null && x > d[best] + slakk)) return false;
      return !Array.from(FARLIG[tegn] || "").some(function (f) { return d[f] != null && x > d[f] + krav.farlig; });
    }
    var ok = holder(dE);
    ut.lest = ok ? tegn : ut.liste[0].tegn;
    // Stor eller liten? Har de samme form, avgjør høyden mot linjene. Ellers formen.
    if (annen && d[annen] != null) {
      var feilStr = false, stor = tegn !== tegn.toLowerCase();
      if (samme && ok && valg.linjer) {
        var kr = ramme(merker(s).kropp);
        if ("pPyYjJ".indexOf(tegn) >= 0) feilStr = stor ? kr.y0 > krav.stor && kr.y1 > 122 : kr.y0 < krav.liten && kr.y1 < 116;
        else feilStr = stor ? kr.y0 > krav.stor : kr.y0 < krav.liten && kr.h > 100 - krav.liten * 2;
      } else if (!samme && d[annen] < dE - 0.07) feilStr = d[annen] <= krav.tak && (best === null || d[annen] <= d[best] + krav.slakk);
      if (feilStr) { if (valg.storliten === "likt") ok = true; else { ok = false; ut.storliten = true; ut.lest = annen; } }
    }
    if (ok) ut.lest = tegn;
    // Speilvendt? Vanlig hos barn, og skal få sin egen beskjed.
    if (!ut.storliten && SYMMETRISK.indexOf(tegn) < 0 && dE > 0.2) {
      var dS = avstander(speil(s), [tegn], valg.linjer)[tegn];
      if (dS <= krav.tak && dS < dE * 0.75 - 0.03 && (ok || best === null || dS <= d[best] + 0.08)) {
        ut.speilvendt = true;
        if (ok) { ok = false; ut.lest = ut.liste[0].tegn; }
      }
    }
    if (!ut.speilvendt && !ut.storliten) {
      var m = manglerStrek(s, tegn, dE, valg.linjer, valg.naboer && iLinjer(rensStreker(valg.naboer), valg.linjer));
      if (m && (ok || (m.mal && m.av < krav.tak * 0.6 && (best === null || m.av < d[best] + 0.05)) || (m.mal && ut.liste[0].tegn === tegn && m.av < krav.tak))) { ut.mangler = { strek: m.strek, tekst: mangelTekst(tegn, m.strek), form: ok, mal: m.mal || null }; ok = false; ut.lest = tegn; }
    }
    ut.riktig = ok;
    ut.sikker = Math.max(0, Math.min(1, 0.5 + (ok ? 1 : -1) * ((best === null ? 0.5 : d[best]) - dE) * 1.6));
    if (!ok) ut.sikker = Math.max(ut.sikker, 1 - ut.sikker);
    return ut;
  }

  // ---------- 3. Lesing av hele ord ----------
  // Strekene sorteres fra venstre, og deles i bokstaver der det til sammen passer best (én bokstav er 1–4 streker).
  // Sammenbundet skrift, der én strek går gjennom flere bokstaver, kan ikke leses.
  function sorterStreker(streker) {
    return streker.map(function (s, i) { var r = ramme([s]); return { s: s, i: i, r: r, x: r.cx }; }).sort(function (a, b) { return a.x - b.x; });
  }
  function gruppeKost(biter, fra, til) {
    // Bitene i en bokstav skal ligge oppå eller tett ved hverandre.
    var kost = 0, r = { x0: biter[fra].r.x0, x1: biter[fra].r.x1 };
    for (var i = fra + 1; i < til; i++) {
      var g = Math.max(biter[i].r.x0 - r.x1, r.x0 - biter[i].r.x1);
      if (g > 12) kost += (g - 12) / 40;
      r.x0 = Math.min(r.x0, biter[i].r.x0); r.x1 = Math.max(r.x1, biter[i].r.x1);
    }
    return kost;
  }
  function delt(biter, i, fra, til) {
    // To bokstaver etter hverandre skal ikke ligge midt oppi hverandre.
    if (i <= 0) return 0;
    var a = biter.slice(fra, i), b = biter.slice(i, til), ax = -1e9, bx = 1e9, ab = 0, bb = 0;
    a.forEach(function (q) { ax = Math.max(ax, q.r.x1); ab = Math.max(ab, q.r.b); });
    b.forEach(function (q) { bx = Math.min(bx, q.r.x0); bb = Math.max(bb, q.r.b); });
    var o = ax - bx; return o > 14 ? Math.min(0.5, (o - 14) / 60) : 0;
  }

  // Kjent ord: hvilke streker hører til hvilken bokstav? Gir en liste med streker per bokstav, eller null.
  function delOrd(streker, ord, valg) {
    var b = sorterStreker(rensStreker(streker)), n = b.length, m = ord.length, hurtig = {}, i, j, k;
    if (!n || n < m) return null;
    function kost(fra, til, c) {
      var nokkel = fra + "," + til + "," + c;
      if (hurtig[nokkel] == null) {
        var s = b.slice(fra, til).map(function (q) { return q.s; }), a = annenStr(c), d = avstander(s, a ? [c, a] : [c], valg && valg.linjer);
        hurtig[nokkel] = Math.min(d[c], a && d[a] != null ? d[a] + 0.05 : 9, 1.6) + gruppeKost(b, fra, til);
      }
      return hurtig[nokkel];
    }
    var K = [], V2 = [];
    for (i = 0; i <= n; i++) { K.push(new Array(m + 1).fill(1e9)); V2.push(new Array(m + 1).fill(0)); }
    K[0][0] = 0;
    for (j = 1; j <= m; j++) for (i = j; i <= n - (m - j); i++) for (k = 1; k <= Math.min(5, i - j + 1); k++) {
      if (K[i - k][j - 1] >= 1e9) continue;
      var x = K[i - k][j - 1] + kost(i - k, i, ord[j - 1]) + delt(b, i - k, i - k - (V2[i - k][j - 1] || 0), i);
      if (x < K[i][j]) { K[i][j] = x; V2[i][j] = k; }
    }
    if (K[n][m] >= 1e9) return null;
    var ut = []; i = n;
    for (j = m; j > 0; j--) { k = V2[i][j]; ut.unshift(b.slice(i - k, i).map(function (q) { return q.s; })); i -= k; }
    ut.kost = K[n][m] / m;
    return ut;
  }

  var PAR = { liste: null, par: null };
  function bokstavpar(liste) {
    if (!liste || liste.length < 100) return null;
    if (PAR.liste !== liste) { PAR = { liste: liste, par: {} }; liste.forEach(function (o) { for (var i = 1; i < o.length; i++) PAR.par[o[i - 1].toLowerCase() + o[i].toLowerCase()] = 1; }); }
    return PAR.par;
  }

  // Ukjent ord: prøver både bokstav for bokstav og ordene i listen, og velger det som passer best.
  // Gir {tekst, sikker, fraListe, deler}
  function lesOrd(streker, valg) {
    valg = valg || {};
    var b = sorterStreker(rensStreker(streker)), n = b.length, hurtig = {}, i, k;
    if (!n) return { tekst: "", sikker: 0, fraListe: false, deler: [] };
    var kand = valg.kandidater ? Array.from(valg.kandidater) : Array.from(BOKSTAVER);
    function alle(fra, til) {
      var nk = fra + "," + til;
      if (!hurtig[nk]) {
        var g = gruppeKost(b, fra, til), d = avstander(b.slice(fra, til).map(function (q) { return q.s; }), kand, valg.linjer), best = null;
        for (var c in d) { d[c] += g; if (best === null || d[c] < d[best]) best = c; }
        hurtig[nk] = { d: d, best: best };
      }
      return hurtig[nk];
    }
    var FAST = -0.05; // litt billigere å dele enn å slå sammen, ellers blir to smale bokstaver lest som én
    var K = [0], V3 = [0];
    for (i = 1; i <= n; i++) { K[i] = 1e9; for (k = 1; k <= Math.min(4, i); k++) {
      var a = alle(i - k, i), x = K[i - k] + a.d[a.best] * (0.65 + 0.35 * k) + FAST + delt(b, i - k, i - k - V3[i - k], i);
      if (x < K[i]) { K[i] = x; V3[i] = k; }
    } }
    var deler = [], tekst = ""; i = n;
    while (i > 0) { k = V3[i]; deler.unshift({ streker: b.slice(i - k, i).map(function (q) { return q.s; }), lest: alle(i - k, i).best, d: alle(i - k, i).d }); i -= k; }
    deler.forEach(function (d) { tekst += d.lest; });
    var ant = deler.length, snitt = K[n] / ant - FAST, beste = null, bk = 1e9;
    (valg.ordliste || []).forEach(function (ord) {
      var m = ord.length; if (m > n || n > m * 4 || Math.abs(m - ant) > 2) return;
      var P = [0]; for (var q = 1; q <= n; q++) P[q] = 1e9;
      for (var j = 1; j <= m; j++) {
        var Q = []; for (q = 0; q <= n; q++) Q[q] = 1e9;
        var c = ord[j - 1], C = annenStr(c);
        for (q = j; q <= n - (m - j); q++) for (var r = 1; r <= 4 && r <= q; r++) {
          if (P[q - r] >= 1e9) continue;
          var e = alle(q - r, q).d, v = e[c] == null ? 1.5 : e[c]; if (C && e[C] != null) v = Math.min(v, e[C] + (j === 1 ? 0 : 0.05));
          v = P[q - r] + v * (0.65 + 0.35 * r); if (v < Q[q]) Q[q] = v;
        }
        P = Q;
      }
      var s = P[n] / m; if (s < bk) { bk = s; beste = ord; }
    });
    if (beste && bk < Math.min(0.75, snitt + 0.16)) {
      var forste = deler[0].lest, T = beste[0].toUpperCase() + beste.slice(1);
      var stor = forste !== forste.toLowerCase() && forste.toLowerCase() === beste[0] && "cosuvwxzøkpyj".indexOf(beste[0]) < 0;
      if (stor || (deler[0].d[T[0]] < (deler[0].d[beste[0]] == null ? 9 : deler[0].d[beste[0]]) - 0.08)) beste = T;
      return { tekst: beste, sikker: poeng(bk), fraListe: true, deler: deler };
    }
    // Uten treff i listen: velg bokstavene som også ofte følger hverandre på norsk (parene i ordlisten), og ikke store midt i ordet.
    if (tekst.length > 1) {
      var par = bokstavpar(valg.ordliste), lag0 = deler.map(function (q, j) {
        return Object.keys(q.d).sort(function (x, y) { return q.d[x] - q.d[y]; }).slice(0, 7).map(function (c) { return { c: c, k: q.d[c] + (j && c !== c.toLowerCase() ? 0.15 : 0), fra: null }; });
      });
      for (i = 1; i < lag0.length; i++) lag0[i].forEach(function (q) {
        var bk2 = 1e9, bf = null;
        lag0[i - 1].forEach(function (p) { var x = p.k + (par && !par[(p.c + q.c).toLowerCase()] ? 0.2 : 0); if (x < bk2) { bk2 = x; bf = p; } });
        q.k += bk2; q.fra = bf;
      });
      var siste = lag0[lag0.length - 1].sort(function (x, y) { return x.k - y.k; })[0]; tekst = "";
      while (siste) { tekst = siste.c + tekst; siste = siste.fra; }
    }
    return { tekst: tekst, sikker: poeng(snitt), fraListe: false, deler: deler };
  }

  // Deler strekene på en linje i ord etter mellomrommene. Gir liste av strekgrupper fra venstre.
  function delLinje(streker, minste) {
    var b = sorterStreker(streker).sort(function (a, c) { return a.r.x0 - c.r.x0; }), ut = [], kant = -1e9, gap = [];
    b.forEach(function (q) { if (kant > -1e8 && q.r.x0 > kant) gap.push(q.r.x0 - kant); kant = Math.max(kant, q.r.x1); });
    gap.sort(function (a, c) { return a - c; });
    var grense = Math.max(minste || 30, gap.length > 2 ? gap[Math.floor(gap.length * 0.4)] * 1.9 : 0); kant = -1e9;
    if (grense > 60) grense = 60;
    b.forEach(function (q) {
      if (!ut.length || q.r.x0 - kant > grense) ut.push([]);
      ut[ut.length - 1].push(q.s); kant = Math.max(kant, q.r.x1);
    });
    return ut;
  }

  // ---------- 4. Tegning ----------
  var valgt = { helning: 0.06, venstre: false };
  var LUFT = 15, ORDLUFT = 42, OVER = 30, UNDER = 158;
  var ANNET = { "é": "e", "è": "e", "ê": "e", "ë": "e", "ö": "ø", "ä": "æ", "ü": "u", "ó": "o", "ò": "o", "ô": "o", "á": "a", "à": "a", "ñ": "n", "É": "E", "Ö": "Ø", "Ä": "Æ", "Ü": "U", "’": ",", "–": "-" };
  function tegnFor(c) { return TEGN[c] || TEGN[ANNET[c]] || null; }

  // Plasserer tegnene etter hverandre: [{tegn, x, bredde, streker}] i enheter.
  function oppsett(tekst) {
    var x = 0, ut = [];
    Array.from(String(tekst)).forEach(function (c) {
      var t = tegnFor(c);
      if (!t) { x += ORDLUFT; ut.push({ tegn: c, x: x - ORDLUFT, bredde: ORDLUFT - LUFT, streker: [] }); return; }
      ut.push({ tegn: c, x: x, bredde: t.bredde, streker: t.streker.map(function (s) { return s.map(function (p) { return [p[0] + x + (100 - p[1]) * valgt.helning, p[1]]; }); }) });
      x += t.bredde + LUFT;
    });
    ut.bredde = Math.max(0, x - LUFT);
    return ut;
  }
  function sti(s) {
    var d = "M" + s[0][0].toFixed(1) + " " + s[0][1].toFixed(1);
    for (var i = 1; i < s.length; i++) d += "L" + s[i][0].toFixed(1) + " " + s[i][1].toFixed(1);
    return d;
  }
  function trygg(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }

  // Ferdig tegnet tekst som SVG-streng. Fargen følger teksten rundt (currentColor).
  function svg(tekst, valg) {
    valg = valg || {};
    var o = oppsett(tekst), ned = /[gjpqyfQÆØ,]/.test(tekst) ? 154 : 108, opp = /[ÅØ]/.test(tekst) ? -30 : -8;
    if (valg.fast) { ned = 158; opp = -30; }
    var h = ned - opp, bred = o.bredde + 14 + 100 * valgt.helning;
    return '<svg class="hand-svg" viewBox="-7 ' + opp + " " + bred.toFixed(1) + " " + h + '" role="img" aria-label="' + trygg(tekst) + '" style="height:' + (h / 100 * (valg.em || 1)).toFixed(3) +
      "em;vertical-align:" + (-(ned - 100) / 100 * (valg.em || 1)).toFixed(3) + 'em" fill="none" stroke="currentColor" stroke-width="' + (valg.tykk || 9) + '" stroke-linecap="round" stroke-linejoin="round">' +
      o.map(function (t) { return t.streker.map(function (s) { return '<path d="' + sti(s) + '"/>'; }).join(""); }).join("") + "</svg>";
  }

  var stilLagt = false;
  function stil() {
    if (stilLagt || typeof document === "undefined") return; stilLagt = true;
    var e = document.createElement("style");
    e.textContent = [
      ".hand{--hv:var(--hand-vei,#d9d5e6);--hb:var(--hand-blekk,#2563eb);--ho:var(--hand-ok,#1c9c50);--hf:var(--hand-feil,#e0662f);--hl:var(--hand-linje,#9db7d6);--hp:var(--hand-pil,#fff);--ht:var(--hand-tekst,#1d1a2f);--hk:var(--hand-kort,#fff);",
      "position:relative;width:100%;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}",
      ".hand svg{display:block;overflow:hidden}",
      ".hand .hand-flate{touch-action:none;cursor:crosshair}",
      ".hand canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;-webkit-user-select:none;user-select:none}",
      ".hand .hl0{stroke:var(--hl);stroke-width:1.2}.hand .hl1{stroke:var(--hl);stroke-width:1.2;stroke-dasharray:5 6}.hand .hl2{stroke:var(--hl);stroke-width:3}",
      ".hand .hvei{stroke:var(--hv);stroke-width:13;fill:none;stroke-linecap:round;stroke-linejoin:round}",
      ".hand .hblekk{stroke:var(--hb);stroke-width:9;fill:none;stroke-linecap:round;stroke-linejoin:round}",
      ".hand .hpil{stroke:var(--hp);stroke-width:2.6;fill:none;stroke-linecap:round;stroke-linejoin:round}",
      ".hand .hnr circle{fill:var(--hk);stroke:var(--ht);stroke-width:1.6}.hand .hnr text{fill:var(--ht);font:800 11px system-ui,sans-serif;text-anchor:middle}",
      ".hand .hnr.na circle{fill:var(--ho)}.hand .hnr.na text{fill:#fff}",
      ".hand .hstart{fill:var(--ho);stroke:#fff;stroke-width:2.5}",
      ".hand .hspiss{fill:var(--hf);stroke:#fff;stroke-width:2.5}",
      "@keyframes handpuls{50%{r:11.5px}}.hand .hstart.puls{animation:handpuls .9s ease-in-out infinite}",
      "@keyframes handrist{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}.hand .rist{animation:handrist .22s 2}",
      ".hand-glid{transition:transform .35s ease}",
      ".hand-ruter{position:relative}",
      ".hand-rute{position:absolute;border:3px solid var(--ht);border-radius:16px;background:var(--hk);box-sizing:border-box;overflow:hidden;transition:background .2s,border-color .2s}",
      ".hand-rute>svg{position:absolute;inset:0;width:100%;height:100%}",
      ".hand-rute.fast{background:transparent;border-style:dashed;border-color:var(--hl)}",
      ".hand-rute.ok{border-color:var(--ho);background:color-mix(in srgb,var(--ho) 14%,var(--hk))}",
      ".hand-rute.feil{border-color:var(--hf);background:color-mix(in srgb,var(--hf) 12%,var(--hk))}",
      ".hand-rute.mangler{border-color:var(--hf);border-style:dashed}.hand .hmangler{stroke:var(--hf);opacity:.55;animation:handmangler 1s ease-in-out infinite}@keyframes handmangler{50%{opacity:.15}}",
      ".hand-rute.na{box-shadow:0 0 0 4px color-mix(in srgb,var(--hb) 35%,transparent)}",
      ".hand-lest{position:absolute;display:grid;place-items:center;min-width:34px;height:34px;padding:0 6px;border-radius:17px;border:2.5px solid var(--ht);background:var(--hk);color:var(--ht);font-size:15px;z-index:3;transform:translate(-50%,-50%);box-sizing:border-box}",
      ".hand-lest.ok{background:var(--ho);color:#fff}.hand-lest.feil{background:var(--hf);color:#fff}",
      "button.hand-lest{min-width:44px;height:44px;border-radius:22px;cursor:pointer}",
      ".hand-svar{min-height:48px;margin-top:22px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 12px;text-align:center;font-weight:700;color:var(--ht)}",
      ".hand-svar span{flex:0 1 auto}",
      ".hand-knapp{min-height:44px;min-width:44px;padding:4px 14px;border:3px solid var(--ht);border-radius:99px;background:var(--hk);color:var(--ht);font:inherit;font-weight:700;cursor:pointer;touch-action:manipulation}",
      ".hand-verktoy{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:8px}",
      "@media (prefers-reduced-motion:reduce){.hand *{animation:none!important;transition:none!important}}"
    ].join("\n");
    document.head.appendChild(e);
  }
  function rolig() { return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion:reduce)").matches; }
  var NS = "http://www.w3.org/2000/svg";
  function ns(navn, a, inn) { var e = document.createElementNS(NS, navn); for (var k in a) e.setAttribute(k, a[k]); if (inn) inn.appendChild(e); return e; }
  function lag(navn, klasse, inn) { var e = document.createElement(navn); if (klasse) e.className = klasse; if (inn) inn.appendChild(e); return e; }

  function linjerSvg(g, x0, x1) {
    [[0, "hl0"], [50, "hl1"], [100, "hl2"], [150, "hl0"]].forEach(function (l) { ns("path", { d: "M" + x0 + " " + l[0] + "H" + x1, "class": l[1], fill: "none" }, g); });
  }
  // Små piler inni streken, som viser veien.
  function pilerSvg(g, s) {
    var L = lengde(s), satt = g.piler = g.piler || []; if (L < 16) return;
    var ant = Math.max(1, Math.round(L / 48)), sum = 0, neste = L / ant / 2, d = "";
    for (var i = 1; i < s.length; i++) {
      sum += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]);
      if (sum >= neste) {
        var a = s[Math.max(0, i - 2)], b = s[Math.min(s.length - 1, i + 2)], v = Math.atan2(b[1] - a[1], b[0] - a[0]), p = s[i];
        // Der streken går tilbake over seg selv, ville pilene ligget oppå hverandre. Da flyttes den nye litt fram.
        if (satt.some(function (z) { return Math.hypot(z[0] - p[0], z[1] - p[1]) < 14; })) { neste = sum + 5; continue; }
        satt.push(p);
        [-1, 1].forEach(function (f) { var w = v + Math.PI + f * 0.75; d += "M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + "l" + (5 * Math.cos(w)).toFixed(1) + " " + (5 * Math.sin(w)).toFixed(1); });
        neste += L / ant;
      }
    }
    ns("path", { d: d, "class": "hpil" }, g);
  }
  // Tall ved starten av hver strek, flyttet litt bakover så de ikke dekker streken eller hverandre.
  function tallSvg(g, streker) {
    var brukt = [], alt = [].concat.apply([], streker);
    return streker.map(function (s, i) {
      var p = s[0], q = s[Math.min(s.length - 1, 5)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, best = null, bk = 1e9;
      var bak = Math.atan2(p[1] - q[1], p[0] - q[0]);
      for (var k = 0; k < 16; k++) for (var r = 13; r <= 23; r += 3) {
        var v = bak + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 8, x = p[0] + r * Math.cos(v), y = p[1] + r * Math.sin(v), kost = r * 0.12 + Math.ceil(k / 2) * 0.35;
        for (var m = 0; m < alt.length; m++) { var d = Math.hypot(alt[m][0] - x, alt[m][1] - y); if (d < 15) kost += (15 - d) * 0.12; }
        brukt.forEach(function (b) { var d = Math.hypot(b[0] - x, b[1] - y); if (d < 19) kost += (19 - d) * 2; });
        if (s.length < 3) kost += Math.abs(Math.sin(v)) * 6 + Math.max(0, 19 - r) * 0.5;
        if (y < 11 - OVER || y > UNDER - 11) kost += 30; // ikke utenfor bildet
        if (kost < bk) { bk = kost; best = [x, y]; }
      }
      brukt.push(best);
      var e = ns("g", { "class": "hnr", transform: "translate(" + best[0].toFixed(1) + " " + best[1].toFixed(1) + ")" }, g);
      ns("circle", { r: 8.5 }, e); ns("text", { y: 4 }, e).textContent = i + 1;
      return e;
    });
  }

  // Lager SVG-en vis() og spor() deler: linjer, «veier» med piler, blekk oppå, og tall.
  function lerret(el, tekst, valg) {
    stil();
    el.innerHTML = "";
    var boks = lag("div", "hand", el), o = oppsett(tekst), bred = Math.max(o.bredde, 16), marg = valg.marg == null ? 26 : valg.marg;
    var s = ns("svg", { role: "img", "aria-label": "Slik skrives " + tekst }, boks), glid = ns("g", { "class": "hand-glid" }, s), g = ns("g", {}, glid);
    if (valg.linjer !== false) linjerSvg(glid, -400, bred + 400);
    glid.appendChild(g);
    var deler = [];
    o.forEach(function (t, ti) {
      if (!t.streker.length) return;
      var tg = ns("g", { "class": "hbokstav" }, g), veier = t.streker.map(function (st) { return ns("path", { d: sti(st), "class": "hvei" }, tg); });
      if (valg.piler !== false) t.streker.forEach(function (st) { pilerSvg(tg, st); });
      var blekk = t.streker.map(function (st) {
        var p = ns("path", { d: sti(st), "class": "hblekk" }, tg), L = Math.max(lengde(st), 0.5);
        p.setAttribute("stroke-dasharray", L + 2 + " " + (L + 40)); p.setAttribute("stroke-dashoffset", L + 3); p.style.visibility = "hidden";
        if (valg.farge) p.style.stroke = valg.farge;
        return p;
      });
      deler.push({ t: t, ti: ti, g: tg, veier: veier, blekk: blekk, tall: [] });
    });
    // Synlig utsnitt: hele ordet hvis det får plass, ellers glir det med bokstaven man er på.
    var k = { boks: boks, svg: s, glid: glid, deler: deler, bredde: bred, skala: 1 };
    k.mal = function () {
      var w = boks.clientWidth || 300, H = OVER + UNDER, h = Math.min((typeof valg.hoyde === "function" ? valg.hoyde() : valg.hoyde) || 300, Math.max(120, w * 1.05));
      var enhet = h / H, trengs = (bred + marg * 2) * enhet;
      if (trengs > w) { var ny = Math.max(w / (bred + marg * 2), valg.minEnhet || 0); enhet = Math.min(enhet, ny); h = enhet * H; }
      if (valg.enhet) { enhet = valg.enhet; h = enhet * H; }
      k.skala = enhet; k.w = w; k.h = h;
      var vb = w / enhet; k.vb = vb; k.fritt = !!valg.enhet || vb >= bred + marg * 2 - 0.5;
      s.setAttribute("width", w); s.setAttribute("height", h); s.setAttribute("viewBox", "0 " + -OVER + " " + vb + " " + H);
      k.til(k.na || 0, true);
    };
    k.til = function (di, straks) {
      k.na = di; var x;
      if (k.fritt) x = (k.vb - bred) / 2;
      else { var t = deler[di] ? deler[di].t : { x: 0, bredde: 0 }; x = k.vb / 2 - (t.x + t.bredde / 2); x = Math.min(marg, Math.max(k.vb - bred - marg, x)); }
      k.x = x; if (straks) glid.style.transition = "none";
      glid.style.transform = "translate(" + x + "px,0)";
      if (straks) { glid.getBoundingClientRect(); glid.style.transition = ""; }
    };
    k.blekkTil = function (d, si, andel) {
      var p = d.blekk[si], L = Math.max(lengde(d.t.streker[si]), 0.5);
      p.style.visibility = andel > 0 ? "visible" : "hidden"; p.setAttribute("stroke-dashoffset", (L + 2) * (1 - andel));
    };
    k.visTall = function (di) {
      deler.forEach(function (d, i) {
        if (i === di) { if (!d.tall.length) d.tall = tallSvg(d.g, d.t.streker); }
        d.tall.forEach(function (e) { e.style.display = i === di ? "" : "none"; });
      });
    };
    k.mal();
    if (typeof ResizeObserver !== "undefined") {
      var sist = boks.clientWidth; k.ro = new ResizeObserver(function () { if (boks.clientWidth && boks.clientWidth !== sist) { sist = boks.clientWidth; k.mal(); } }); k.ro.observe(boks);
    }
    return k;
  }

  // Viser hvordan det skrives, strek for strek.
  // valg: {fart: 1, farge, piler, tall, linjer, hoyde, minEnhet, start: true, ferdig(), bokstav(tegn)}
  function vis(el, tekst, valg) {
    valg = valg || {};
    var k = lerret(el, tekst, valg), raf = 0, tid = 0, lever = true, fart = (valg.fart || 1) * 0.115; // enheter per ms
    var spiss = ns("circle", { r: 7, "class": "hspiss" }, k.glid); spiss.style.display = "none";
    function stans() { cancelAnimationFrame(raf); clearTimeout(tid); }
    function nullstill() { stans(); k.deler.forEach(function (d) { d.blekk.forEach(function (_, i) { k.blekkTil(d, i, 0); }); }); spiss.style.display = "none"; }
    function ferdigAlt() { spiss.style.display = "none"; if (valg.ferdig) valg.ferdig(); }
    function strek(di, si) {
      if (!lever) return;
      var d = k.deler[di];
      if (!d) return ferdigAlt();
      if (si === 0) { k.til(di); if (valg.tall !== false) k.visTall(di); if (valg.bokstav) valg.bokstav(d.t.tegn, di); }
      if (si >= d.blekk.length) { tid = setTimeout(function () { strek(di + 1, 0); }, 260 / (valg.fart || 1)); return; }
      d.tall.forEach(function (e, i) { e.setAttribute("class", "hnr" + (i === si ? " na" : "")); });
      var s = d.t.streker[si], L = lengde(s);
      if (rolig()) { k.blekkTil(d, si, 1); tid = setTimeout(function () { strek(di, si + 1); }, 500); return; }
      var t0 = 0, varer = Math.max(180, L / fart);
      spiss.style.display = ""; k.glid.appendChild(spiss);
      raf = requestAnimationFrame(function steg(t) {
        if (!lever) return;
        if (!t0) t0 = t;
        var a = Math.min(1, (t - t0) / varer), e = a < 0.5 ? 2 * a * a : 1 - 2 * (1 - a) * (1 - a); e = 0.35 * e + 0.65 * a;
        k.blekkTil(d, si, e);
        var p = s[Math.min(s.length - 1, Math.round(e * (s.length - 1)))]; spiss.setAttribute("cx", p[0]); spiss.setAttribute("cy", p[1]);
        if (a < 1) raf = requestAnimationFrame(steg);
        else tid = setTimeout(function () { strek(di, si + 1); }, 220 / (valg.fart || 1));
      });
    }
    function igjen() { nullstill(); lever = true; tid = setTimeout(function () { strek(0, 0); }, 250); }
    if (valg.start === false) { k.deler.forEach(function (d) { d.blekk.forEach(function (_, i) { k.blekkTil(d, i, 1); }); }); if (valg.tall !== false && k.deler.length) k.visTall(0); }
    else igjen();
    return { stopp: function () { lever = false; stans(); if (k.ro) k.ro.disconnect(); }, igjen: igjen, el: k.boks };
  }

  // ---------- 5. Penn og finger ----------
  // Har vi sett en penn nylig, er berøring håndflaten som hviler på skjermen. Den overses.
  var penn = { sist: 0 };
  function flate(el, h) {
    var aktiv = null, vinkel = (h.vinkel || 0) * Math.PI / 180;
    function lokal(e) {
      var r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, c = Math.cos(-vinkel), s = Math.sin(-vinkel);
      var t = e.pointerType === "pen" ? Math.max(0.05, e.pressure || 0.5) : 0.5;
      return [x * c - y * s + (el.offsetWidth || el.clientWidth) / 2, x * s + y * c + (el.offsetHeight || el.clientHeight) / 2, t];
    }
    function hvile(e) {
      if (e.pointerType !== "touch") return false;
      return Date.now() - penn.sist < 8000 || Math.max(e.width || 0, e.height || 0) > 70;
    }
    function ned(e) {
      if (e.button > 0) return;
      if (e.pointerType === "pen") penn.sist = Date.now();
      if (hvile(e)) return;
      if (aktiv !== null) {
        // Pennen kommer etter hånden: det hånden rakk å tegne, tas bort.
        if (e.pointerType === "pen" && aktiv.type === "touch") { h.avbryt(); aktiv = null; } else return;
      }
      e.preventDefault();
      aktiv = { id: e.pointerId, type: e.pointerType };
      try { el.setPointerCapture(e.pointerId); } catch (x) {}
      h.start(lokal(e), e);
    }
    function flytt(e) {
      if (e.pointerType === "pen") penn.sist = Date.now();
      if (!aktiv || e.pointerId !== aktiv.id) return;
      e.preventDefault();
      var alle = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
      h.flytt((alle && alle.length ? alle : [e]).map(lokal), e);
    }
    function opp(e) {
      if (!aktiv || e.pointerId !== aktiv.id) return;
      var t = aktiv.type; aktiv = null;
      if (e.type === "pointercancel" && t === "touch") h.avbryt(); else h.slutt(e);
    }
    function nei(e) { if (e.cancelable) e.preventDefault(); }
    var lytt = [["pointerdown", ned], ["pointermove", flytt], ["pointerup", opp], ["pointercancel", opp],
      // iOS: ingen rulling, forstørrelsesglass, markering eller zoom mens man skriver.
      ["touchstart", nei], ["touchmove", nei], ["touchend", nei], ["gesturestart", nei], ["dblclick", nei], ["contextmenu", nei], ["selectstart", nei], ["dragstart", nei]];
    lytt.forEach(function (l) { el.addEventListener(l[0], l[1], { passive: false }); });
    return function () { lytt.forEach(function (l) { el.removeEventListener(l[0], l[1]); }); };
  }

  // En blekkstrek på lerretet. Trykket på pennen gir tykkelsen.
  function tegnBlekk(c, s, f, ox, oy, tykk, farge) {
    if (!s.length) return;
    c.strokeStyle = c.fillStyle = farge; c.lineCap = c.lineJoin = "round";
    function b(p) { return Math.max(1, tykk * f * (p[2] == null ? 1 : 0.55 + 0.9 * p[2])); }
    function X(p) { return ox + p[0] * f; } function Y(p) { return oy + p[1] * f; }
    if (s.length === 1 || lengde(s) < 1.5) { c.beginPath(); c.arc(X(s[0]), Y(s[0]), b(s[0]) * 0.65, 0, 7); c.fill(); return; }
    var mx = X(s[0]), my = Y(s[0]);
    for (var i = 1; i < s.length; i++) {
      var a = s[i - 1], q = s[i], nx = i === s.length - 1 ? X(q) : (X(a) + X(q)) / 2, ny = i === s.length - 1 ? Y(q) : (Y(a) + Y(q)) / 2;
      c.lineWidth = (b(a) + b(q)) / 2; c.beginPath(); c.moveTo(mx, my); c.quadraticCurveTo(X(a), Y(a), nx, ny); c.stroke(); mx = nx; my = ny;
    }
  }
  function stillLerret(cv, w, h) {
    var d = Math.min(2, (typeof devicePixelRatio !== "undefined" && devicePixelRatio) || 1), W = Math.round(w * d), H = Math.round(h * d);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    var c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0); return c;
  }
  function farge(el, navn, ellers) { return (getComputedStyle(el).getPropertyValue(navn) || "").trim() || ellers; }
  // Bytter siden tema, må blekket tegnes på nytt.
  function vedTema(f) {
    var o = new MutationObserver(f); o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema", "class"] });
    return function () { o.disconnect(); };
  }

  // ---------- 6. Sporing ----------
  // Barnet følger strekene. Blekket fester seg når man er på veien, og fortsetter der man slapp.
  // valg: {ferdig(res), streng, hendelse(type, info), hoyde, farge, vinkel, fra}
  // res: {riktig, presisjon 0–1, feil: [{tegn, strek, type}]}
  function spor(el, tekst, valg) {
    valg = valg || {};
    if (!valg.minEnhet) valg.minEnhet = 0.95;
    var k = lerret(el, tekst, valg), tol = { snill: 23, vanlig: 18, streng: 13 }[valg.streng] || 18;
    var di = 0, si = 0, i = 0, feil = [], avvik = 0, malt = 0, pa = false, ferdig = false, bane = null, ute = 0;
    k.boks.classList.add("hand-spor"); k.svg.classList.add("hand-flate");
    if (valg.vinkel) k.boks.style.transform = "rotate(" + valg.vinkel + "deg)";
    var start = ns("circle", { r: 9, "class": "hstart puls" }, k.glid);
    function si2(type, info) { if (valg.hendelse) valg.hendelse(type, info || {}); }
    function neste() {
      var d = k.deler[di];
      if (!d) return slutt();
      if (si >= d.blekk.length) { si2("bokstav", { tegn: d.t.tegn, nr: di }); di++; si = 0; if (!k.deler[di]) return slutt(); d = k.deler[di]; k.til(di); }
      bane = d.t.streker[si]; i = 0; pa = false; k.visTall(di);
      d.tall.forEach(function (e, n) { e.setAttribute("class", "hnr" + (n === si ? " na" : "")); e.style.opacity = n < si ? 0.25 : 1; });
      plasser();
      if (si === 0) si2("start", { tegn: d.t.tegn, nr: di });
    }
    function plasser() { k.glid.appendChild(start); start.setAttribute("cx", bane[i][0]); start.setAttribute("cy", bane[i][1]); start.style.display = ""; }
    function slutt() {
      ferdig = true; start.style.display = "none"; k.svg.classList.remove("hand-flate");
      var p = Math.max(0, Math.min(1, 1 - (malt ? avvik / malt : 0) * 0.55 - feil.length * 0.07));
      if (valg.ferdig) valg.ferdig({ riktig: p >= (valg.streng === "streng" ? 0.7 : 0.5), presisjon: p, feil: feil });
    }
    function enhet(p) { return [p[0] / k.skala - k.x, p[1] / k.skala - OVER]; }
    function av(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    function bom(type) {
      var sist = feil[feil.length - 1], d = k.deler[di];
      if (!(sist && sist.nr === di && sist.strek === si && sist.type === type)) feil.push({ tegn: d.t.tegn, nr: di, strek: si, type: type });
      si2("feil", { type: type, tegn: d.t.tegn, strek: si + 1 });
      start.classList.remove("puls"); start.getBoundingClientRect(); start.classList.add("puls");
    }
    function vannrett(s) { var r = ramme([s]); return r.h < 8 && r.b > 15; }
    function folg(q) {
      // Det nærmeste punktet litt lenger fram langs veien. Vinduet er kort, så man ikke kan hoppe over svinger.
      var sum = 0, best = -1, bd = 1e9;
      for (var j = i; j < bane.length && sum < 30; j++) {
        if (j > i) sum += av(bane[j], bane[j - 1]);
        var d = av(bane[j], q); if (d < bd - 0.01) { bd = d; best = j; }
      }
      if (bd <= tol) {
        avvik += bd / tol; malt++; ute = 0;
        if (best > i) { i = best; k.blekkTil(k.deler[di], si, i / (bane.length - 1)); start.setAttribute("cx", bane[i][0]); start.setAttribute("cy", bane[i][1]); }
        var igjen = 0; for (j = i + 1; j < bane.length && igjen < 9; j++) igjen += av(bane[j], bane[j - 1]);
        if (igjen < 8) strekFerdig();
      } else if (bd > tol * 1.7 && ++ute === 4) { bom("utenfor"); }
    }
    function strekFerdig() {
      k.blekkTil(k.deler[di], si, 1); pa = false; si2("strek", { tegn: k.deler[di].t.tegn, strek: si + 1 }); si++; neste();
    }
    var slipp = flate(k.svg, {
      vinkel: valg.vinkel,
      start: function (p) {
        if (ferdig) return;
        var q = enhet(p), d = k.deler[di], s0 = bane[i], ende = bane[bane.length - 1]; ute = 0;
        if (lengde(bane) < 3) { if (av(q, s0) < tol * 1.3) strekFerdig(); else bom("start"); return; }
        if (av(q, s0) <= tol * 1.35) { pa = true; start.classList.remove("puls"); folg(q); return; }
        // Venstrehendte drar ofte tverrstreken mot venstre. Det er helt greit.
        if (i === 0 && vannrett(bane) && av(q, ende) <= tol * 1.35 && valgt.venstre) {
          bane = d.t.streker[si] = bane.slice().reverse(); d.blekk[si].setAttribute("d", sti(bane)); pa = true; folg(q); return;
        }
        if (i > 0 || av(q, ende) > tol) {
          for (var j = 0; j < d.t.streker.length; j++) if (j !== si && j > si && av(q, d.t.streker[j][0]) < tol && av(s0, d.t.streker[j][0]) > tol) return bom("rekkefolge");
          return bom("start");
        }
        bom("retning");
      },
      flytt: function (pkt) { for (var j = 0; j < pkt.length && pa && !ferdig; j++) folg(enhet(pkt[j])); },
      slutt: function () { pa = false; if (!ferdig) start.classList.add("puls"); },
      avbryt: function () { pa = false; }
    });
    neste();
    return {
      stopp: function () { slipp(); if (k.ro) k.ro.disconnect(); },
      igjen: function () { k.deler.forEach(function (d) { d.blekk.forEach(function (_, n) { k.blekkTil(d, n, 0); }); }); di = si = 0; feil = []; avvik = malt = 0; ferdig = false; k.svg.classList.add("hand-flate"); k.til(0); neste(); },
      el: k.boks
    };
  }

  // ---------- 7. Fri skriving med gjenkjenning ----------
  // valg:
  //   ord         ordet som ventes (én rute per bokstav), eller
  //   antall      så mange tomme ruter uten kjent svar (f.eks. svaret på et regnestykke)
  //   linje: true skriv på linje i stedet for i ruter (med eller uten «ord»)
  //   tegn        "bokstaver" (standard), "siffer" eller en egen streng med tegn som er lov
  //   fast        [0, 2] ruter som er fylt ut på forhånd
  //   vink        false, "start" (grønn prikk) eller true/"skygge" (svak bokstav å skrive oppå), eller en liste med én per rute
  //   streng      "snill" | "vanlig" | "streng",  storliten: "skill" | "likt"
  //   hemmelig    ikke røp riktig bokstav før andre feil (diktat)
  //   verktoy     false skjuler knappene, melding: false skjuler beskjedene (bruk «hendelse» i stedet)
  //   hoyde       høyeste høyde i px (tall eller funksjon),  vinkel: skrått ark i grader
  //   ved(tekst, res), ferdig(res), hendelse(type, info): "ok" | "feil" | "mangler" | "strek" | "vis"
  // res: {tekst, riktig, perTegn: [{ventet, lest, sikker, riktig, speilvendt, storliten, mangler (teksten), forsok}]}
  function felt(el, valg) {
    valg = valg || {};
    if (valg.linje) return linjefelt(el, valg);
    stil(); el.innerHTML = "";
    var ord = valg.ord != null ? Array.from(valg.ord) : null, n = ord ? ord.length : (valg.antall || 1), FAST = valg.fast || [];
    var tillatt = valg.tegn === "siffer" ? SIFFER : (!valg.tegn || valg.tegn === "bokstaver") ? BOKSTAVER : valg.tegn;
    var BU = ord ? (/[MWÆmwæ]/.test(valg.ord) ? 104 : /^[0-9]+$/.test(valg.ord) ? 78 : 88) : (valg.tegn === "siffer" ? 78 : 96);
    var boks = lag("div", "hand", el), ark = lag("div", "hand-ruter", boks), cv = null, tid = {}, lever = true, na = -1, ferdigMeldt = false;
    var ruter = [], enhet = 1, U = OVER + UNDER;
    for (var i = 0; i < n; i++) {
      var e = lag("div", "hand-rute", ark), s = ns("svg", { "aria-hidden": "true" }, e);
      ruter.push({ i: i, el: e, svg: s, vink: null, streker: [], skrevet: null, status: "", lest: "", res: null, feil: 0, ventet: ord ? ord[i] : null, fast: FAST.indexOf(i) >= 0, tag: null, vist: null });
      if (ord && ord[i] === " ") { ruter[i].fast = true; ruter[i].mellom = true; e.style.visibility = "hidden"; }
    }
    cv = lag("canvas", "hand-flate", ark); cv.style.zIndex = 2;
    var svar = lag("div", "hand-svar", boks); svar.setAttribute("aria-live", "polite"); if (valg.melding === false) svar.style.display = "none";
    if (valg.vinkel) ark.style.transform = "rotate(" + valg.vinkel + "deg)";

    var verk = null;
    if (valg.verktoy !== false) {
      verk = lag("div", "hand-verktoy", boks);
      [["↶ Angre", angre], ["Visk ut", function () { tom(); }], ord ? null : ["✓ Ferdig", function () { sjekk(); }]].forEach(function (k) {
        if (!k) return; var b = lag("button", "hand-knapp", verk); b.type = "button"; b.textContent = k[0]; b.addEventListener("click", k[1]);
      });
    }

    function mal() {
      var W = ark.clientWidth; if (!W) return;
      var maks = (typeof valg.hoyde === "function" ? valg.hoyde() : valg.hoyde) || Math.max(190, (typeof innerHeight !== "undefined" ? innerHeight : 700) * 0.42), gap = Math.min(10, W * 0.02), best = null;
      for (var r = 1; r <= 3 && r <= n; r++) {
        var per = Math.ceil(n / r), w = (W - gap * (per - 1)) / per, u = Math.min(w / BU, (maks - (r - 1) * 28) / r / U, 1.75);
        if (!best || u > best.u * 1.25) best = { r: r, per: per, u: u };
      }
      enhet = best.u;
      var bw = Math.max(BU * enhet, 44), bh = U * enhet;
      ruter.forEach(function (q) {
        var rad = Math.floor(q.i / best.per), iRad = Math.min(best.per, n - rad * best.per), x0 = (W - iRad * bw - (iRad - 1) * gap) / 2;
        q.x = x0 + (q.i - rad * best.per) * (bw + gap); q.y = rad * (bh + 28); q.b = bw; q.h = bh;
        q.el.style.cssText = "left:" + q.x + "px;top:" + q.y + "px;width:" + bw + "px;height:" + bh + "px" + (q.mellom ? ";visibility:hidden" : "");
        q.svg.setAttribute("viewBox", "0 " + -OVER + " " + bw / enhet + " " + U);
      });
      ark.style.height = best.r * bh + (best.r - 1) * 28 + "px";
      ruter.forEach(bakgrunn); ruter.forEach(merke); tegn();
    }
    // Linjer, vink og ferdig utfylte bokstaver i ruten.
    function bakgrunn(q) {
      q.svg.innerHTML = ""; linjerSvg(q.svg, -5, 300);
      var t = q.ventet && tegnFor(q.ventet), dx = t ? (q.b / enhet - t.bredde) / 2 : 0, g = ns("g", { transform: "translate(" + dx + " 0)" }, q.svg);
      q.dx = dx;
      var vink = Array.isArray(valg.vink) ? valg.vink[q.i] : valg.vink;
      function form(c, klasse) {
        var T = tegnFor(c); if (!T) return; var gg = ns("g", { transform: "translate(" + (q.b / enhet - T.bredde) / 2 + " 0)" }, q.svg);
        oppsett(c)[0].streker.forEach(function (st) { var p = ns("path", { d: sti(st), "class": klasse }, gg); if (klasse === "hblekk") { p.style.stroke = "var(--ht)"; p.style.strokeWidth = 9; } });
      }
      if (q.fast && !q.mellom) form(q.ventet, "hblekk");
      else if (q.skrevet) form(q.skrevet, "hblekk");
      else if (t && q.status !== "ok" && (vink === true || vink === "skygge" || q.skygge)) {
        var o = oppsett(q.ventet)[0].streker; o.forEach(function (st) { ns("path", { d: sti(st), "class": "hvei" }, g); }); o.forEach(function (st) { pilerSvg(g, st); });
        ns("circle", { r: 7, cx: o[0][0][0], cy: o[0][0][1], "class": "hstart" }, g);
      } else if (t && q.status !== "ok" && vink === "start") { var p = oppsett(q.ventet)[0].streker[0][0]; ns("circle", { r: 7, cx: p[0], cy: p[1], "class": "hstart" }, g); }
      if (q.status === "mangler") manglende(q);
      q.el.className = "hand-rute" + (q.fast ? " fast" : "") + (q.status ? " " + q.status : "") + (na === q.i ? " na" : "");
    }
    function merke(q) {
      if (q.tag) { q.tag.remove(); q.tag = null; }
      if (!q.lest || q.fast || (ord && (!q.status || q.status === "mangler"))) return;
      var knapp = !ord && !q.skrevet, t = lag(knapp ? "button" : "div", "hand-lest " + (ord ? q.status : ""), ark); q.tag = t;
      if (knapp) { t.type = "button"; t.title = "Trykk for å bytte"; t.setAttribute("aria-label", "Jeg leste " + q.lest + ". Trykk for å bytte."); t.addEventListener("click", function () { bytt(q); }); }
      t.innerHTML = q.status === "ok" ? "✓" : svg(q.lest, { em: 1.15, tykk: 13 });
      t.style.left = q.x + q.b / 2 + "px"; t.style.top = q.y + q.h + "px";
    }
    // Ble det lest feil når svaret ikke er kjent, kan barnet trykke seg til riktig tegn.
    function bytt(q) { if (!q.liste || !q.liste.length) return; q.valg = ((q.valg || 0) + 1) % Math.min(4, q.liste.length); q.lest = q.liste[q.valg].tegn; merke(q); meld(); }

    function tegn(bare) {
      var W = ark.clientWidth, H = parseFloat(ark.style.height) || 10, c = stillLerret(cv, W, H + 40), f = farge(boks, "--hand-blekk", "#2563eb"), ok = farge(boks, "--hand-ok", "#1c9c50"), nei = farge(boks, "--hand-feil", "#e0662f");
      cv.style.height = H + 40 + "px"; cv.style.bottom = "auto"; c.clearRect(0, 0, W, H + 40);
      ruter.forEach(function (q) { q.streker.forEach(function (s) { tegnBlekk(c, s, enhet, q.x, q.y + OVER * enhet, 7.5, q.status === "ok" ? ok : q.status === "feil" ? nei : f); }); });
    }

    var strek = null, ctx = null, fargeNa = "";
    function ruteFor(p) {
      var best = null, bd = 1e9;
      ruter.forEach(function (q) { if (q.fast) return; var dx = Math.max(q.x - p[0], 0, p[0] - q.x - q.b), dy = Math.max(q.y - p[1], 0, p[1] - q.y - q.h), d = dx + dy; if (d < bd) { bd = d; best = q; } });
      return bd < 60 ? best : null;
    }
    function tilEnhet(q, p) { return [(p[0] - q.x) / enhet, (p[1] - q.y) / enhet - OVER, p[2]]; }
    var slipp = flate(cv, {
      vinkel: valg.vinkel,
      start: function (p) {
        strek = [p]; var q = ruteFor(p); if (!q) return;
        if (na !== q.i) { if (na >= 0 && ruter[na].streker.length && ruter[na].status !== "ok" && ruter[na].status !== "mangler") { clearTimeout(tid[na]); vurderRute(ruter[na], true); } sett(q.i); }
        else clearTimeout(tid[na]);
        if (q.status === "feil" || q.skrevet) tomRute(q);
        ctx = cv.getContext("2d"); fargeNa = farge(boks, "--hand-blekk", "#2563eb");
      },
      flytt: function (pkt) {
        if (!strek) return;
        pkt.forEach(function (p) {
          var a = strek[strek.length - 1]; if (Math.hypot(p[0] - a[0], p[1] - a[1]) < 0.8) return;
          strek.push(p); if (ctx) tegnBlekk(ctx, strek.length > 2 ? strek.slice(-3) : strek, 1, 0, 0, 7.5 * enhet, fargeNa);
        });
      },
      slutt: function () {
        var s = strek; strek = null; if (!s) return;
        // Streken hører til ruten der det meste av den ligger, men ikke en ferdig rute når den startet i en annen.
        var tell = {}, q0 = ruteFor(s[0]); s.forEach(function (p) { var q = ruteFor(p); if (q) tell[q.i] = (tell[q.i] || 0) + 1; });
        var best = Object.keys(tell).sort(function (a, b) { return tell[b] - tell[a]; })[0]; if (best == null) return tegn();
        var q = ruter[best]; if (q0 && q !== q0 && q.status === "ok") q = q0;
        var e = s.map(function (p) { return tilEnhet(q, p); });
        if (q.status === "ok" && lengde(e) < 12) return tegn(); // et hvilende håndledd skal ikke ødelegge en ferdig bokstav
        if (q.status) { q.status = ""; bakgrunn(q); merke(q); }
        q.streker.push(e); if (na !== q.i) sett(q.i); tegn();
        if (valg.hendelse) valg.hendelse("strek", { i: q.i });
        planlegg(q);
      },
      avbryt: function () { strek = null; tegn(); }
    });
    function sett(i) { na = i; ruter.forEach(function (q) { q.el.classList.toggle("na", q.i === i); }); }
    // Riktig bokstav bekreftes fort. Feil sies først etter en pause, så barnet rekker å bli ferdig.
    function planlegg(q) {
      clearTimeout(tid[q.i]);
      tid[q.i] = setTimeout(function () { vurderRute(q, false); if (q.status !== "ok" && lever) tid[q.i] = setTimeout(function () { vurderRute(q, true); }, valg.pause || 1300); }, 420);
    }

    // Begynt på riktig bokstav, men en strek mangler. Det som er skrevet, blir stående, og barnet legger bare til resten.
    function mangler(q, r) {
      q.res = r; q.lest = q.ventet; q.status = "mangler"; bakgrunn(q); merke(q); tegn(); minn(q); meld();
    }
    function minn(q) { var t = q.res.mangler.tekst; si(t); if (valg.hendelse) valg.hendelse("mangler", { i: q.i, tegn: q.ventet, res: q.res, tekst: t, tale: t }); }
    // Streken som mangler, vises svakt der den skal være i forhold til det barnet har skrevet.
    function manglende(q) {
      var m = q.res.mangler, st = TEGN[q.ventet].streker, s = st[m.strek], a = ramme(m.mal || st.filter(function (_, i) { return i !== m.strek; })), b = ramme(q.streker), fy = b.h > 12 && a.h > 12 ? b.h / a.h : 1, fx = b.b > 12 && a.b > 24 ? b.b / a.b : fy;
      var p = s.map(function (z) { return [b.cx + (z[0] - a.cx) * fx, b.cy + (z[1] - a.cy) * fy]; });
      if ("ij".indexOf(q.ventet) >= 0) { var topp = q.streker.map(function (z) { return z[0]; }).sort(function (x, y) { return x[1] - y[1]; })[0]; p = [[topp[0], topp[1] - 23], [topp[0] + 0.6, topp[1] - 22]]; }
      ns("path", { d: sti(p), "class": "hvei hmangler" }, q.svg);
    }

    function vurderRute(q, siste) {
      if (!lever || q.fast || (!q.streker.length && !q.skrevet)) return;
      if (!ord) {
        q.liste = q.skrevet ? [{ tegn: q.skrevet, score: 1 }] : les(q.streker, { kandidater: tillatt, linjer: { topp: 0, grunn: 100 } }); q.valg = 0; q.lest = q.liste.length ? q.liste[0].tegn : "";
        merke(q); return meld();
      }
      var r;
      if (q.skrevet) { var lik = q.skrevet === q.ventet || (q.skrevet.toLowerCase() === q.ventet.toLowerCase()); r = { riktig: q.skrevet === q.ventet || (lik && valg.storliten === "likt"), lest: q.skrevet, sikker: 1, storliten: lik && q.skrevet !== q.ventet, speilvendt: false }; }
      else r = vurder(q.streker, q.ventet, { linjer: { topp: 0, grunn: 100 }, streng: valg.streng, storliten: valg.storliten });
      if (!r.riktig && !siste) return;
      if (r.mangler && valg.hemmelig && !r.mangler.form && "ijtf".indexOf(q.ventet) < 0) r.mangler = null; // a i stedet for å i en diktat er en feil bokstav, og det skal ikke røpes
      if (r.mangler) return mangler(q, r);
      var forrige = q.status; q.res = r; q.lest = r.lest; q.status = r.riktig ? "ok" : "feil";
      if (!r.riktig) { q.feil++; q.forst = q.forst || r.lest; }
      bakgrunn(q); merke(q); tegn();
      if (r.riktig) {
        if (forrige !== "ok" && valg.hendelse) valg.hendelse("ok", { i: q.i, tegn: q.ventet, res: r });
        si("");
        var neste = ruter.filter(function (z) { return !z.fast && z.status !== "ok"; });
        // Er bare de uferdige igjen, minner vi om dem: mange setter alle prikkene til slutt.
        if (neste.length && neste.every(function (z) { return z.status === "mangler"; })) minn(neste[0]);
        if (!neste.length) fullfor(); else if (na === q.i || q.skrevet) { var et = neste.filter(function (z) { return z.i > q.i; })[0] || neste[0]; if (q.skrevet) sett(et.i); }
      } else {
        q.el.classList.remove("rist"); q.el.getBoundingClientRect(); q.el.classList.add("rist");
        var t = forklar(q, r); si(t.tekst, q);
        if (valg.hendelse) valg.hendelse("feil", { i: q.i, ventet: q.ventet, res: r, tekst: t.tekst, tale: t.tale, forsok: q.feil });
        if (q.feil >= 2) { q.skygge = true; hvordan(q.i); }
      }
      meld();
    }
    function navn(c) { return c === c.toLowerCase() || !annenStr(c) ? c : "stor " + c; }
    function forklar(q, r) {
      var v = q.ventet, l = v.toLowerCase(), rop = !valg.hemmelig || q.feil >= 2;
      if (r.speilvendt) return { tekst: "Oi, den ble speilvendt! Prøv å snu den andre veien.", tale: "Oi, den ble speilvendt! Prøv å snu den andre veien." };
      if (r.storliten) {
        var t = v === l ? "Riktig bokstav, men den ble stor. Her skal den være liten." : "Riktig bokstav, men her skal den være stor, helt opp til taket.";
        return { tekst: t, tale: t };
      }
      if (rop) return { tekst: (r.sikker > 0.62 && r.lest !== v ? "Jeg leste «" + r.lest + "». " : "Den var vanskelig å lese. ") + "Her skal det være " + (v === l ? "«" + v + "»." : "stor «" + v + "»."), tale: "Her skal det være " + navn(v) + ". " + ((tegnFor(v) || {}).slik || "") };
      if (r.lest === v) return { tekst: "Den var vanskelig å lese. Prøv en gang til.", tale: "Prøv en gang til." };
      return { tekst: "Jeg leste «" + r.lest + "». Si ordet sakte, og prøv igjen.", tale: "Si ordet sakte, og prøv igjen." };
    }
    function si(tekst, q) {
      if (valg.melding === false) return;
      svar.innerHTML = ""; if (!tekst) return;
      lag("span", "", svar).textContent = tekst;
      if (q) { var b = lag("button", "hand-knapp", svar); b.type = "button"; b.textContent = "▶ Vis meg"; b.addEventListener("click", function () { hvordan(q.i); }); }
    }
    // Animerer bokstaven i selve ruten.
    function hvordan(i) {
      var q = ruter[i == null ? (na < 0 ? 0 : na) : i]; if (!q || !q.ventet || q.fast || q.status === "ok") return;
      tomRute(q); if (q.vist) q.vist.stopp(), q.vist.dekk.remove();
      var d = lag("div", "", q.el); d.style.cssText = "position:absolute;inset:0;background:var(--hk)"; q.svg.style.visibility = "hidden";
      q.vist = vis(d, q.ventet, { enhet: enhet, marg: 0, tall: enhet > 0.7, fart: 0.9, ferdig: function () { setTimeout(function () { slippVis(q); }, 500); } }); q.vist.dekk = d; sett(q.i);
      if (valg.hendelse) valg.hendelse("vis", { i: q.i, tegn: q.ventet, slik: (tegnFor(q.ventet) || {}).slik });
    }
    function slippVis(q) { if (q.vist) { q.vist.stopp(); q.vist.dekk.remove(); q.vist = null; } q.svg.style.visibility = ""; if (lever) bakgrunn(q); }
    function tomRute(q) { clearTimeout(tid[q.i]); if (q.vist) slippVis(q); q.streker = []; q.skrevet = null; q.status = ""; q.lest = ""; q.liste = null; bakgrunn(q); merke(q); tegn(); if (na === q.i) q.el.classList.add("na"); }
    function tom(i) { ferdigMeldt = false; if (i == null) ruter.forEach(function (q) { if (!q.fast) tomRute(q); }); else tomRute(ruter[i]); si(""); meld(); }
    function angre() {
      var q = na >= 0 && (ruter[na].streker.length || ruter[na].skrevet) ? ruter[na] : ruter.filter(function (z) { return z.streker.length || z.skrevet; }).pop();
      if (!q) return; if (q.skrevet) { tomRute(q); return meld(); }
      q.streker.pop(); q.status = ""; q.lest = ""; bakgrunn(q); merke(q); tegn(); sett(q.i); if (q.streker.length) planlegg(q); meld();
    }
    // Fra tastaturet: fyller neste ledige rute.
    function skriv(c) {
      var q = ruter.filter(function (z) { return !z.fast && z.status === "feil"; })[0] || ruter.filter(function (z) { return !z.fast && !z.skrevet && !z.streker.length; })[0];
      if (!q) return false; tomRute(q); q.skrevet = c; sett(q.i); bakgrunn(q); vurderRute(q, true); return true;
    }
    function slett() { var q = ruter.filter(function (z) { return !z.fast && z.status !== "ok" && (z.skrevet || z.streker.length); }).pop() || (!ord && ruter.filter(function (z) { return z.skrevet || z.streker.length; }).pop()); if (q) { tomRute(q); sett(q.i); meld(); } }
    function tekst() { return ruter.map(function (q) { return q.fast ? q.ventet : (q.lest || ""); }).join(""); }
    function resultat() {
      return { tekst: tekst(), riktig: !!ord && ruter.every(function (q) { return q.fast || q.status === "ok"; }),
        perTegn: ruter.filter(function (q) { return !q.fast; }).map(function (q) { var r = q.res || {}; return { ventet: q.ventet, lest: q.lest, sikker: ord ? (r.sikker || 0) : (q.liste && q.liste[0] ? q.liste[0].score : 0), riktig: q.status === "ok", speilvendt: !!r.speilvendt, mangler: q.status === "mangler" ? r.mangler.tekst : "", storliten: !!r.storliten, forsok: q.feil + 1, forst: q.forst || q.lest }; }) };
    }
    function meld() { if (valg.ved) valg.ved(tekst(), resultat()); }
    function fullfor() { if (ferdigMeldt) return; ferdigMeldt = true; sett(-1); if (valg.ferdig) setTimeout(function () { if (lever) valg.ferdig(resultat()); }, 250); }
    function sjekk() { ruter.forEach(function (q) { clearTimeout(tid[q.i]); if (q.streker.length && q.status !== "ok") vurderRute(q, true); }); var r = resultat(); if (!ord && valg.ferdig) valg.ferdig(r); return r; }
    var ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(function () { if (lever) mal(); }) : null; if (ro) ro.observe(boks);
    var avTema = vedTema(function () { tegn(); });
    mal(); var f0 = ruter.filter(function (q) { return !q.fast; })[0]; if (f0) sett(f0.i);
    return { el: boks, tilpass: mal, tekst: tekst, resultat: resultat, sjekk: sjekk, tom: tom, angre: angre, skriv: skriv, slett: slett, hvordan: hvordan, ruter: ruter,
      slutt: function () { lever = false; slipp(); avTema(); if (ro) ro.disconnect(); Object.keys(tid).forEach(function (k) { clearTimeout(tid[k]); }); ruter.forEach(function (q) { if (q.vist) q.vist.stopp(); }); } };
  }

  // ---------- 8. Skriving på linjer ----------
  var RAD = 180; // høyden på én linje med loft, stue og kjeller
  // Et ord der vi ikke vet noe på forhånd: tar av tegnet til slutt (. ! ?), og prøver tall hvis ingen ord passer.
  function lesFritt(streker, v) {
    var L = { topp: 0, grunn: 100 }, s = streker.slice(), hale = "";
    if (v.kandidater) return lesOrd(s, { kandidater: v.kandidater, linjer: L });
    var r = s.map(function (q) { return ramme([q]); }), hoyre = Math.max.apply(null, r.map(function (q) { return q.x1; }));
    var pi = -1; r.forEach(function (q, i) { if (q.b < 14 && q.h < 14 && q.cy > 82 && q.cy < 118 && q.x1 > hoyre - 36) pi = i; });
    if (pi >= 0 && s.length > 1) {
      var over = -1; r.forEach(function (q, i) { if (i !== pi && q.y1 < r[pi].y0 + 10 && q.y0 < 34 && q.h > 28 && Math.abs(q.cx - r[pi].cx) < 24 && q.b < 58) over = i; });
      if (over >= 0) r.forEach(function (q, i) { if (i !== pi && i !== over && over >= 0 && q.x1 > r[over].x0 - 3) over = -1; }); // streken hører til bokstaven, som i d
      hale = "."; var bort = [pi];
      if (over >= 0) { var os = s[over], kn = Math.hypot(os[0][0] - os[os.length - 1][0], os[0][1] - os[os.length - 1][1]); hale = lengde(os) < kn * 1.14 ? "!" : "?"; bort.push(over); }
      s = s.filter(function (q, i) { return bort.indexOf(i) < 0; });
      if (!s.length) return { tekst: hale, sikker: 1, fraListe: false };
    }
    var l = lesOrd(s, { ordliste: v.ordliste, linjer: L });
    if (s.length <= 6 && (!l.fraListe || l.tekst.length < 3)) { var tl = lesOrd(s, { kandidater: SIFFER, linjer: L }); if (tl.sikker > l.sikker + (l.fraListe ? 0.03 : 0.06)) l = tl; }
    return { tekst: l.tekst + hale, sikker: l.sikker, fraListe: l.fraListe };
  }

  // Et ark med skrivelinjer. Strekene lagres i enheter, så arket kan vises i alle størrelser og snus.
  // valg: {bredde, linjer (antall), hoyde, farge, tykk, vinkel, strek(), slaa: false (uten linjer)}
  function skriveark(el, valg) {
    stil(); el.innerHTML = "";
    var boks = lag("div", "hand", el), flateEl = lag("div", "", boks), s = ns("svg", { "aria-hidden": "true" }, flateEl), merker = ns("g", {}, s), cv = lag("canvas", "hand-flate", flateEl);
    var a = { boks: boks, ark: flateEl, svg: s, merker: merker, streker: valg.streker || [], bredde: valg.bredde, linjer: valg.linjer || 1, farge: valg.farge || null, tykk: valg.tykk || 7, verktoy: "penn", enhet: 1 };
    var angret = [], na = null, ctx = null;
    flateEl.style.cssText = "position:relative;margin:0 auto;background:var(--hk);border:3px solid var(--ht);border-radius:16px;overflow:hidden;box-sizing:content-box";
    cv.style.zIndex = 2;
    if (valg.vinkel) flateEl.style.transform = "rotate(" + valg.vinkel + "deg)";
    a.mal = function () {
      var W = (boks.clientWidth || 320) - 6, H = a.linjer * RAD, u = W / a.bredde; if (valg.hoyde) u = Math.min(u, (typeof valg.hoyde === "function" ? valg.hoyde() : valg.hoyde) / H);
      a.enhet = u; var w = a.bredde * u, h = H * u; flateEl.style.width = w + "px"; flateEl.style.height = h + "px";
      s.setAttribute("viewBox", "0 0 " + a.bredde + " " + H); s.setAttribute("width", w); s.setAttribute("height", h);
      Array.from(s.querySelectorAll(".hlin")).forEach(function (e) { e.remove(); });
      if (valg.slaa !== false) for (var i = 0; i < a.linjer; i++) { var g = ns("g", { "class": "hlin", transform: "translate(0 " + (i * RAD + OVER) + ")" }); linjerSvg(g, 0, a.bredde); s.insertBefore(g, merker); }
      a.tegn();
    };
    a.tegn = function () {
      var w = a.bredde * a.enhet, h = a.linjer * RAD * a.enhet, c = stillLerret(cv, w, h), f = farge(boks, "--hand-blekk", "#2563eb"); c.clearRect(0, 0, w, h);
      a.streker.forEach(function (st) { tegnBlekk(c, st.p, a.enhet, 0, 0, st.t || 7, st.f || f); });
    };
    function visk(p) {
      var r = 11 / a.enhet, x = p[0] / a.enhet, y = p[1] / a.enhet, for0 = a.streker.length;
      var borte = a.streker.filter(function (st) { return st.p.some(function (q, i) {
        if (Math.hypot(q[0] - x, q[1] - y) < r + 4) return true; var n = st.p[i + 1]; if (!n) return false;
        var dx = n[0] - q[0], dy = n[1] - q[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((x - q[0]) * dx + (y - q[1]) * dy) / l)) : 0; return Math.hypot(q[0] + t * dx - x, q[1] + t * dy - y) < r + 4;
      }); });
      if (!borte.length) return; a.streker = a.streker.filter(function (st) { return borte.indexOf(st) < 0; }); if (na) na.borte = (na.borte || []).concat(borte);
      if (for0 !== a.streker.length) a.tegn();
    }
    a.slipp = flate(cv, {
      vinkel: valg.vinkel,
      start: function (p) { if (valg.ned) valg.ned(); na = { p: [p] }; if (a.verktoy === "visk") return visk(p); ctx = cv.getContext("2d"); na.farge = a.farge || farge(boks, "--hand-blekk", "#2563eb"); },
      flytt: function (pkt) {
        if (!na) return;
        if (a.verktoy === "visk") return pkt.forEach(visk);
        pkt.forEach(function (p) { var q = na.p[na.p.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.8) return; na.p.push(p); tegnBlekk(ctx, na.p.slice(-3), 1, 0, 0, a.tykk * a.enhet, na.farge); });
      },
      slutt: function () {
        var n = na; na = null; if (!n) return;
        if (a.verktoy === "visk") { if (n.borte) { angret.push({ visket: n.borte }); if (valg.strek) valg.strek(); } return; }
        a.streker.push({ p: n.p.map(function (p) { return [p[0] / a.enhet, p[1] / a.enhet, p[2]]; }), f: a.farge, t: a.tykk }); angret.push({ ny: 1 }); a.tegn(); if (valg.strek) valg.strek();
      },
      avbryt: function () { na = null; a.tegn(); }
    });
    a.angre = function () { var x = angret.pop(); if (!x) { if (a.streker.length) a.streker.pop(); } else if (x.visket) a.streker = a.streker.concat(x.visket); else if (x.alt) a.streker = x.alt; else a.streker.pop(); a.merk(); a.tegn(); if (valg.strek) valg.strek(); };
    a.tom = function () { if (a.streker.length) angret.push({ alt: a.streker }); a.streker = []; a.merk(); a.tegn(); if (valg.strek) valg.strek(); };
    a.sett = function (streker) { a.streker = streker || []; angret = []; a.merk(); a.tegn(); };
    a.merk = function (liste) {
      merker.innerHTML = ""; (liste || []).forEach(function (m) { ns("rect", { x: m.x0 - 6, y: m.y0, width: m.x1 - m.x0 + 12, height: m.y1 - m.y0, rx: 12, style: "fill:color-mix(in srgb," + (m.ok ? "var(--ho)" : "var(--hf)") + " 22%,transparent)" }, merker); });
    };
    // Strekene på hver linje, i enheter der grunnlinjen er 100.
    a.rader = function () {
      var ut = []; for (var i = 0; i < a.linjer; i++) ut.push([]);
      a.streker.forEach(function (st) { var r = ramme([st.p]), i = Math.max(0, Math.min(a.linjer - 1, Math.floor((r.cy + 4) / RAD))); ut[i].push(st.p.map(function (p) { return [p[0], p[1] - i * RAD - OVER]; })); });
      return ut;
    };
    a.ord = function () { var ut = []; a.rader().forEach(function (r, i) { if (r.length) delLinje(r).forEach(function (g) { var b = ramme(g); ut.push({ linje: i, streker: g, x0: b.x0, x1: b.x1 }); }); }); return ut; };
    a.les = function (v) { v = v || {}; return a.ord().map(function (o) { var l = lesFritt(o.streker, v); return { tekst: l.tekst, sikker: l.sikker, fraListe: l.fraListe, linje: o.linje, x0: o.x0, x1: o.x1 }; }); };
    a.bilde = function (skala, bakgrunn, blekk) {
      var c = document.createElement("canvas"), u = skala || 1; c.width = a.bredde * u; c.height = a.linjer * RAD * u; var x = c.getContext("2d"); x.fillStyle = bakgrunn || "#fff"; x.fillRect(0, 0, c.width, c.height);
      if (valg.slaa !== false) for (var i = 0; i < a.linjer; i++) [[0, 1], [50, 1], [100, 2.5]].forEach(function (l) { x.strokeStyle = "#c9d6e6"; x.lineWidth = l[1] * u; x.setLineDash(l[0] === 50 ? [6 * u, 7 * u] : []); x.beginPath(); x.moveTo(0, (i * RAD + OVER + l[0]) * u); x.lineTo(c.width, (i * RAD + OVER + l[0]) * u); x.stroke(); });
      x.setLineDash([]); a.streker.forEach(function (st) { tegnBlekk(x, st.p, u, 0, 0, st.t || 7, st.f || blekk || "#1d1a2f"); }); return c;
    };
    var ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(function () { a.mal(); }) : null, avT = vedTema(function () { a.tegn(); });
    a.slutt = function () { a.slipp(); avT(); if (ro) ro.disconnect(); };
    a.mal(); if (ro) ro.observe(boks);
    return a;
  }

  // Lagring: hver strek som heltall (halve enheter, og forskjellen fra punktet før). Små skjelvinger glattes bort.
  function pakk(streker) {
    return streker.map(function (st) {
      var p = st.p, ut = [], f = null;
      p.forEach(function (q, i) { if (f && i < p.length - 1 && Math.hypot(q[0] - f[0], q[1] - f[1]) < 2.2) return; var x = Math.round(q[0] * 2), y = Math.round(q[1] * 2); ut.push(f ? x - f.X : x, f ? y - f.Y : y); f = [q[0], q[1]]; f.X = x; f.Y = y; });
      return [st.f || 0, st.t || 7, ut];
    });
  }
  function pakkUt(data) {
    return (Array.isArray(data) ? data : []).filter(function (d) { return Array.isArray(d) && Array.isArray(d[2]); }).map(function (d) {
      var x = 0, y = 0, p = []; for (var i = 0; i + 1 < d[2].length; i += 2) { x += +d[2][i] || 0; y += +d[2][i + 1] || 0; p.push([x / 2, y / 2, 0.5]); }
      return { f: typeof d[0] === "string" && /^#[0-9a-f]{3,8}$/i.test(d[0]) ? d[0] : null, t: +d[1] || 7, p: p };
    });
  }

  // Et kjent ord eller en setning på linje. Ordene finnes av mellomrommene, og hver bokstav vurderes for seg.
  function vurderSetning(ark, tekst, valg) {
    var ventet = tekst.split(/\s+/).filter(Boolean), grupper = ark.ord(), L = { topp: 0, grunn: 100 }, g = grupper.length, m = ventet.length, hurtig = {};
    function kost(gi, gn, oi, on) {
      var nk = [gi, gn, oi, on].join(); if (hurtig[nk]) return hurtig[nk];
      var s = []; for (var i = gi; i < gi + gn; i++) { if (grupper[i].linje !== grupper[gi].linje) return hurtig[nk] = { k: 1e9 }; s = s.concat(grupper[i].streker); }
      var o = Array.from(ventet.slice(oi, oi + on).join("")), d = delOrd(s, o, { linjer: L });
      return hurtig[nk] = { k: d ? d.kost * o.length + (gn - 1) * 0.5 + (on - 1) * 0.8 : 1e9, d: d, o: o, linje: grupper[gi].linje };
    }
    var K = [[0]], V4 = [[null]], i, j;
    for (i = 0; i <= g; i++) { K[i] = K[i] || []; V4[i] = V4[i] || []; for (j = 0; j <= m; j++) { if (!i && !j) continue; K[i][j] = 1e9;
      if (j && K[i][j - 1] + 2.5 * ventet[j - 1].length < K[i][j]) { K[i][j] = K[i][j - 1] + 2.5 * ventet[j - 1].length; V4[i][j] = [0, 1]; } // ordet mangler
      if (i && K[i - 1][j] + 3 < K[i][j]) { K[i][j] = K[i - 1][j] + 3; V4[i][j] = [1, 0]; } // noe ekstra
      [[1, 1], [2, 1], [3, 1], [1, 2]].forEach(function (q) {
        if (i < q[0] || j < q[1] || K[i - q[0]][j - q[1]] >= 1e9) return; var c = kost(i - q[0], q[0], j - q[1], q[1]).k, x = K[i - q[0]][j - q[1]] + c; if (x < K[i][j]) { K[i][j] = x; V4[i][j] = q; }
      });
    } }
    var res = { perTegn: [], mangler: [], mellomrom: false, ekstra: 0, felt: [], riktig: true }, bit = []; i = g; j = m;
    while (i > 0 || j > 0) { var q = V4[i][j]; bit.unshift([i - q[0], q[0], j - q[1], q[1]]); i -= q[0]; j -= q[1]; }
    bit.forEach(function (b) {
      if (!b[1]) { res.mangler.push(ventet[b[2]]); Array.from(ventet[b[2]]).forEach(function (c) { res.perTegn.push({ ventet: c, lest: "", sikker: 0, riktig: false }); }); res.riktig = false; return; }
      if (!b[3]) { res.ekstra++; var e = grupper[b[0]]; res.felt.push({ x0: e.x0, x1: e.x1, y0: e.linje * RAD + OVER - 20, y1: e.linje * RAD + OVER + 150, ok: false }); res.riktig = false; return; }
      var c = kost(b[0], b[1], b[2], b[3]); if (b[3] > 1) { res.mellomrom = true; res.riktig = false; }
      c.o.forEach(function (tegn, n) {
        var naboer = c.d.reduce(function (x, y, z) { return z === n ? x : x.concat(y); }, []), v = vurder(c.d[n], tegn, { naboer: naboer, linjer: L, streng: valg.streng, storliten: valg.storliten }), r = ramme(c.d[n]);
        res.perTegn.push({ ventet: tegn, lest: v.lest, sikker: v.sikker, riktig: v.riktig, speilvendt: v.speilvendt, storliten: v.storliten, mangler: v.mangler ? v.mangler.tekst : "" });
        if (!v.riktig) { res.riktig = false; res.felt.push({ x0: r.x0, x1: r.x1, y0: c.linje * RAD + OVER - 20, y1: c.linje * RAD + OVER + 150, ok: false }); }
      });
    });
    res.tekst = res.perTegn.map(function (p) { return p.lest; }).join("");
    return res;
  }

  function linjefelt(el, valg) {
    stil(); el.innerHTML = "";
    var boks = lag("div", "", el), arkEl = lag("div", "", boks), tekst = valg.ord || "", lever = true, tid = 0, feil = 0, siste = null;
    var W = (el.clientWidth || 340) - 6, maks = (typeof valg.hoyde === "function" ? valg.hoyde() : valg.hoyde) || Math.max(230, innerHeight * 0.45), len = tekst ? oppsett(tekst).bredde * 1.35 + 80 : 700, u = 1.05, L = 1;
    // Så store bokstaver som mulig, men hele teksten skal få plass.
    for (; u > 0.42; u -= 0.03) { L = valg.linjer || Math.max(1, Math.ceil(len * u / W)); if (L * RAD * u <= maks) break; }
    var a = skriveark(arkEl, { bredde: W / u, linjer: L, hoyde: null, vinkel: valg.vinkel, tykk: 7.5, ned: function () { clearTimeout(tid); a.merk(); }, strek: function () { clearTimeout(tid); if (valg.hendelse) valg.hendelse("strek", {}); if (lever) tid = setTimeout(stille, 1500); } });
    var svar = lag("div", "hand hand-svar", boks); svar.style.marginTop = "8px"; svar.setAttribute("aria-live", "polite"); if (valg.melding === false) svar.style.display = "none";
    if (valg.verktoy !== false) { var v = lag("div", "hand hand-verktoy", boks); [["↶ Angre", function () { a.angre(); }], ["Visk ut", function () { a.tom(); }], ["✓ Ferdig", sjekk]].forEach(function (k) { var b = lag("button", "hand-knapp", v); b.type = "button"; b.textContent = k[0]; b.addEventListener("click", k[1]); }); }
    function stille() {
      if (!lever || !a.streker.length) return;
      if (!tekst) { siste = lesAlt(); if (valg.ved) valg.ved(siste.tekst, siste); return; }
      if (a.streker.length < tekst.replace(/\s/g, "").length) return;
      var r = vurderSetning(a, tekst, valg); if (r.riktig) fullfor(r);
    }
    function lesAlt() { var o = a.les({ ordliste: valg.ordliste, kandidater: valg.tegn === "siffer" ? SIFFER : null }); return { tekst: o.map(function (x) { return x.tekst; }).join(" "), riktig: false, ord: o, perTegn: [] }; }
    function fullfor(r) { if (!lever) return; siste = r; a.merk(); if (valg.ved) valg.ved(tekst, r); svar.textContent = ""; if (valg.hendelse) valg.hendelse("ok", { res: r }); if (valg.ferdig) valg.ferdig(r); }
    function sjekk() {
      clearTimeout(tid);
      if (!tekst) { siste = lesAlt(); if (valg.ferdig) valg.ferdig(siste); return siste; }
      if (!a.streker.length) return null;
      var r = vurderSetning(a, tekst, valg); if (r.riktig) { fullfor(r); return r; }
      feil++; siste = r; a.merk(r.felt);
      var g = r.perTegn.filter(function (p) { return !p.riktig && p.lest; })[0], t;
      if (r.mangler.length) t = "Ordet «" + r.mangler[0] + "» mangler, eller er vanskelig å lese.";
      else if (r.mellomrom) t = "Husk mellomrom mellom ordene. En finger bred holder.";
      else if (g && g.mangler) t = g.mangler;
      else if (g && g.speilvendt) t = "Oi, " + g.ventet + "-en ble speilvendt! Snu den andre veien.";
      else if (g && g.storliten) t = g.ventet === g.ventet.toLowerCase() ? "«" + g.ventet + "» skal være liten her." : "Her skal det være stor «" + g.ventet + "».";
      else if (g) t = "Se på den merkede bokstaven. Her skal det være «" + g.ventet + "».";
      else t = "Noe ble litt ekstra. Visk det ut.";
      svar.textContent = t; if (valg.hendelse) valg.hendelse("feil", { res: r, tekst: t, tale: t, ventet: g ? g.ventet : "", forsok: feil }); if (valg.ved) valg.ved(r.tekst, r);
      return r;
    }
    return { el: boks, ark: a, sjekk: sjekk, tekst: function () { return siste ? siste.tekst : ""; }, resultat: function () { return siste; }, tom: function () { a.tom(); }, angre: function () { a.angre(); }, slutt: function () { lever = false; clearTimeout(tid); a.slutt(); } };
  }

  var HAND = { TEGN: TEGN, les: les, vurder: vurder, lesOrd: lesOrd, delOrd: delOrd, svg: svg, vis: vis, spor: spor, felt: felt, ark: skriveark, pakk: pakk, pakkUt: pakkUt, delLinje: delLinje, valg: valgt, kan: function (t) { return Array.from(t).every(function (c) { return c === " " || tegnFor(c); }); }, _: { V: V, lesFritt: lesFritt, avstander: avstander, bane: bane, maler: maler, nullstill: function () { MALER = null; } } };
  if (typeof module !== "undefined" && module.exports) module.exports = HAND;
  else rot.HAND = HAND;
})(typeof window !== "undefined" ? window : this);
