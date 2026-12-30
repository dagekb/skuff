/* Kunst og håndverk 9, kapittel 4: bilder som virker, andre halvdel (4D–4F). Delene settes inn i kapitlet i kunst-9d.js */
{
const V = BOKER["kunst-9"].v, { S, ROD, BLA, GRONN, GUL, GRA, PAPIR, STAL, TRE, MORK, KROPP, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, ting, tingfig, rekke, verksted, etter, verk, steg, skisse, logg } = V;

/* ---------- Figurer ---------- */
// Frottage: blyantstreker over fire av tingene
const gni = (n, x, y) => { const lin = seri(34, i => strek(`M${-70 + i * 5} 62l${22 + i % 3} -124`, "#9a9a9a", 1.1, `opacity="${.35 + (i % 4) * .08}"`)); const m = { 2: seri(5, i => strek(`M${-36 + i * 18} -34V34`, "#4c4c4c", 7, 'stroke-dasharray="3 1.4"')), 3: C(0, 0, 40, "none", 0) + strek("M-40 -40H40V40H-40Z", "#555", 5, 'stroke-dasharray="3 1.6"') + C(0, 0, 19, "#fff", 5, "#555"), 4: seri(4, r => seri(6, k => C(-34 + k * 13.6, -20 + r * 14, 4.4, "#4c4c4c", 0))), 8: P("M-44 4q-4 -44 44 -44t44 44q-2 38 -44 38t-44 -38Z", "none", 3.6, "#6a6a6a") + seri(34, i => C(4 + (i * 17) % 36, -30 + (i * 11) % 64, 2 + i % 3 * .6, "#4c4c4c", 0)) }[n]; return G(x, y, 1, klipp('<rect x="-66" y="-60" width="132" height="120"/>', R(-66, -60, 132, 120, "#fbfaf5", 0, 0) + lin + (m || "")) + R(-66, -60, 132, 120, "none", 1, 1.4, GRA) + TX(0, 84, `nr. ${n}`, { s: 18 })); };
const frott = () => fig(620, 160, gni(2, 72, 64) + gni(3, 230, 64) + gni(4, 388, 64) + gni(8, 546, 64), "Fire avtrykk gnidd med blyant på tynt papir. Nummer 2 har fem loddrette striper, nummer 3 en ring, nummer 4 prikker på rad, og nummer 8 er blank til venstre og prikkete til høyre.");
const slik = () => fig(620, 180, [["1 Tynt papir over", G(80, 78, 1, ting(5, { uten: 1 }) + P("M-66 -52H60V56H-66Z", "#ffffff", 1.6, GRA, 'opacity=".62"'))], ["2 Blyanten på siden", G(80, 78, 1, P("M-66 -52H60V56H-66Z", "#fbfaf5", 1.6, GRA) + seri(4, i => strek(`M-50 ${-26 + i * 16}q12 -11 24 0t24 0t24 0`, "#666", 5)) + P("M20 -30L74 -48l5 13L25 -17Z", "#d9a02e") + P("M20 -30l5 13l-16 -1Z", MORK, 1.6))], ["3 Hold papiret i ro", G(80, 78, 1, P("M-66 -52H60V56H-66Z", "#fbfaf5", 1.6, GRA) + seri(4, i => strek(`M-50 ${-26 + i * 16}q12 -11 24 0t24 0t24 0t20 -4`, "#444", 6)) + pil(-40, 46, 40, 46, ROD) + pil(40, 46, -40, 46, ROD))]].map(([t, s], i) => G(i * 212, 0, 1, s + TX(80, 164, t, { s: 18 }))).join(""), "Tre steg i frottage: legg tynt papir over tingen, gni med siden av blyanten, og hold papiret helt i ro mens du gnir fram og tilbake.");
const kollasj = () => fig(620, 250, [["lyset er enig", 1], ["lyset krangler", 0]].map(([t, ok], i) => G(10 + i * 310, 6, 1, klipp('<rect width="290" height="200" rx="4"/>', R(0, 0, 290, 200, "#cfdbe0", 0, 0) + R(0, 140, 290, 60, "#b9a98a", 0, 0) + C(262, 28, 16, "#f4e3a4", 0) + P(ok ? "M36 76q-34 2 -28 30t38 16" : "M36 76q-34 2 -28 30t38 16", "none", 9, "#cfc4a6") + P("M34 60H146L128 148H54Z", "#e9e2cf") + P(ok ? "M34 60H62L74 148H54Z" : "M146 60H118L106 148H128Z", "#b7ab8c", 0) + E(90, 60, 56, 11, "#7a5a3a") + P("M54 150H128l-64 28H-10Z", "#8d7c5e", 0, S, 'opacity=".5"') + G(210, 116, 1, P("M0 40V-30", "none", 7, "#6b4a2c") + C(0, -46, 34, "#7f9b70") + P(ok ? "M0 -80a34 34 0 0 0 0 68q-22 -34 0 -68Z" : "M0 -80a34 34 0 0 1 0 68q22 -34 0 -68Z", "#5b7750", 0) + P(ok ? "M-4 40H4l-60 24h-14Z" : "M-4 40H4l66 24h-14Z", "#8d7c5e", 0, S, 'opacity=".5"'))) + R(0, 0, 290, 200, "none", 4, 2) + TX(145, 228, t, { s: 18 }))).join(""), "To collager med en stor kopp og et tre på en slette. I den første faller skyggene fra begge samme vei, bort fra sola. I den andre faller de hver sin vei.");
const fotooppsett = () => fig(620, 260, P("M30 30Q30 200 210 200H400V214H16V30Z", "#fbfaf5", 2.4) + TX(60, 26, "ark bøyd som en bakke", { s: 18, a: "start" }) + G(250, 164, .56, ting(4, { uten: 1 })) + G(470, 72, 1, R(-20, -14, 44, 28, "#efe0b8", 4, 2.2) + strek("M2 14V128M-20 128H26", S, 3)) + strek("M446 82L300 146M446 74L300 128", GUL, 2.6, 'stroke-dasharray="7 5"') + TX(474, 34, "vindu eller lampe", { s: 18 }) + R(112, 118, 7, 76, "#fff", 0, 2.2) + TX(150, 108, "hvitt ark", { s: 17 }) + pil(178, 150, 126, 150, GUL, 2) + G(300, 214, 1, R(-46, 0, 92, 9, "#fff", 0, 1.6) + seri(9, i => strek(`M${-36 + i * 9} 0v${i % 5 ? 4 : 7}`, S, 1.2))) + TX(300, 244, "linjal med i minst ett bilde", { s: 18 }) + R(520, 140, 74, 48, "#53606a", 5) + C(557, 164, 15, "#dfe5e8") + TX(550, 212, "i samme\nhøyde", { s: 17 }), "Oppsett for å fotografere en liten ting: et ark som bøyer seg opp bak tingen, en lampe fra høyre, et hvitt ark som kaster lys tilbake fra venstre, en linjal foran og et kamera i samme høyde.");
const kikast = () => { const pr = [["dekorativ skulptur", 91], ["moderne kunst", 88], ["fra ca. 1965", 74], ["funksjon: pynt", 97]]; return fig(620, 214, R(6, 6, 608, 200, "#f4f2ea", 8, 2.2) + G(94, 104, .98, ting(8)) + TX(196, 40, "Hva er dette?", { s: 20, a: "start", v: 700 }) + pr.map(([t, p], i) => TX(196, 78 + i * 34, t, { s: 18, a: "start", v: 500 }) + R(376, 64 + i * 34, 170, 17, "#fff", 2, 1.4) + R(376, 64 + i * 34, 1.7 * p, 17, "#8fa7b3", 2, 0) + TX(556, 79 + i * 34, `${p} %`, { s: 17, a: "start" })).join(""), "Svaret fra et bildeprogram om ting nummer 8: dekorativ skulptur 91 prosent, moderne kunst 88 prosent, fra omkring 1965 74 prosent, og funksjon pynt 97 prosent."); };
const skjev = () => fig(620, 176, [["bildene modellen har sett", 70, 0], ["bildene den lager", 92, 1]].map(([t, n, i]) => G(20 + i * 320, 6, 1, seri(100, k => C(7 + (k % 20) * 13, 8 + Math.floor(k / 20) * 24, 5.4, k < n ? "#4b6b80" : "#e6a24d", 1)) + TX(130, 146, t, { s: 18 }) + TX(130, 168, `${n} av 100 er like`, { s: 17, v: 500 }))).join(""), "To felt med hundre prikker. I det første, bildene modellen har sett, er 70 mørke. I det andre, bildene den lager, er 92 mørke.");

V.kap4sam = ["Tolv bilder i sekundet holder i stop motion. Tett er sakte, langt er raskt.", "Klippet lager meningen. Hold kameraet på samme side av linja.", "Et interaktivt verk merker, bestemmer og svarer.", "Beskriv før du tolker. Kan to være uenige, er det en tolkning.", "Et utsnitt kan være sant og likevel villede.", "Sett to kjente ting sammen på feil måte, og la lyset være enig.", "En bildemodell vet hva som er vanlig, ikke hva som er sant.", "Skriv alltid når noe er laget med KI, og last aldri opp bilder av andre."];
V.kap4del = () => [
    { navn: "Surrealisme, collage og frottage", ferd: ["kh9-blikk"], antall: [1, 1, 1, 1, 1], inn: [
      `En kopp med skål og skje, kledd i pels. Meret Oppenheim laget den i 1936. Den er **absurd**, altså uten fornuftig mening: Du vet nøyaktig hva den er, og likevel kjenner du håret på tunga. Hun fant ikke opp noe nytt. Hun satte sammen to ting alle kjente fra før.`,
      `### Når fornuften tar pause
      **Surrealismen** begynte i Paris i 1924. Etter første verdenskrig hadde mange mistet troen på at fornuften alene gjorde verden bedre. Kunstnerne hadde lest Sigmund Freud, som mente at mye av det vi tenker og vil, foregår i **det underbevisste**, der vi ikke selv har oversikt. De lette etter ideer der: i drømmer, lek og tilfeldigheter. René Magritte malte i 1929 en pipe, svært nøyaktig, og skrev under på fransk at dette *ikke* er en pipe. Han hadde rett. Den kan ikke røykes. Bildet er et **paradoks**: Det motsier seg selv, og det stemmer likevel.

      Ideen om å bygge noe av noe annet er mye eldre.`,
      verk("fire_aarstider", "Giuseppe Arcimboldo, rundt 1590. Finn vinter, vår, sommer og høst i det samme hodet.", 330),
      `### Fem grep
      - Bytt **materiale**: en pute av stein.
      - Bytt **størrelse**: et eple som fyller stua.
      - Flytt til **feil sted**: en seng i en åker.
      - Slå **sammen** to ting: en fugl med nøkkel til hode.
      - **Gjenta** til det blir rart: hundre dører på en strand.

      De virker fordi hodet ikke klarer å la være å lete etter en sammenheng. Ser du en nøkkel og en fugl, tenker du på frihet, bur, hemmeligheter eller morgen. Slike sprang kalles **assosiasjoner**. Skriv dem ned i rekkefølge, fort, uten å vurdere: *nøkkel, dør, låst, stengt, vinter, rim.* Det tredje eller fjerde ordet er som regel bedre enn det første, for det første har alle.`,
      { rad: [{ f: fig(180, 150, R(0, 0, 180, 150, "#eceae0", 3, 1.6, GRA) + strek("M10 96L90 60L170 96V146H10Z", GRA, 2) + C(90, 88, 50, "#b5503f") + strek("M90 40q2 -16 14 -22", "#6b4a2c", 5) + R(30, 118, 22, 26, "#fff", 0, 1.6), "Et eple så stort at det fyller en stue"), t: "størrelse" }, { f: fig(180, 150, R(0, 0, 180, 150, "#eceae0", 3, 1.6, GRA) + P("M50 108q-10 -42 36 -46q42 -2 48 34q4 26 -40 28q-34 0 -44 -16Z", "#58758a") + P("M134 96l30 12l-28 10Z", "#58758a") + strek("M80 124v18M98 124v18", S, 3) + C(56, 42, 16, "none", 7, "#a88a3a") + strek("M60 58L70 84", "#a88a3a", 8) + strek("M63 68l-12 5M67 78l-12 5", "#a88a3a", 6), "En fugl med en nøkkel til hode"), t: "slå sammen" }, { f: fig(180, 150, R(0, 0, 180, 150, "#d5e2e6", 3, 1.6, GRA) + R(0, 92, 180, 58, "#dfd0a8", 0, 0) + seri(9, i => { const x = 14 + (i % 5) * 36 + (i > 4 ? 14 : 0), b = i > 4 ? 26 : 16, h = i > 4 ? 60 : 36, y = i > 4 ? 78 : 62; return R(x, y, b, h, ["#b5503f", "#5f7d5b", "#d9a02e"][i % 3], 0, 1.8) + C(x + b - 5, y + h / 2, 1.8, "#fff", 0); }), "Mange dører stilt opp på en strand"), t: "gjenta" }] },
      `### Collage: biter med minne
      I en **collage** limer du sammen biter fra ulike steder. Hannah Höch klippet i aviser og ukeblader på 1920-tallet og laget **fotomontasjer** om samfunnet hun levde i. En politiker fikk kroppen til en badegjest. Det er **satire**: å overdrive og sette sammen til folk ler, og så ser hva de ler av. Når en bit er kjent fra før, tar den med seg betydningen sin inn i det nye bildet.

      Thorvald Hellesen gjorde noe lignende med maling. Han delte en balalaika opp i biter og viste dem alle på én gang.`,
      verk("hellesen", "Finn strengene, lydhullet og halsen. Hvor mange steder har han sett den fra?", 330),
      `Skal en collage lure øyet et sekund, må lyset være enig. En **illusjon** er noe som ser virkelig ut uten å være det, og den ryker på skyggene lenge før den ryker på motivet. Finn ut hvor sola står i den første biten, og velg resten etter det.`,
      { f: kollasj(), stor: true },
      `### Frottage: å tegne det du ikke ser
      Max Ernst la papir på gamle gulvbord og gned over med blyant. I strukturen så han skoger og dyr han ikke hadde tenkt på. Teknikken heter **frottage** etter det franske ordet for å gni.`,
      { f: slik(), stor: true },
      `9C gjør det med tingene. Det er første gang noen i klassen tar av hanskene. Åsne holder papiret fast rundt Kinnet med hele hånda mens Selina gnir.

      «Den er helt annerledes enn på bildet», sier Åsne. «Den er … den peker på en måte.»`,
      { f: frott(), t: "Fire av arkene deres. Sammenlign med tegningene i kapittel 1.", stor: true },
      `På fotoene ser alle at Kinnet er brunt og rundt. På papiret er det ene som er tydelig at det er to *sider*: en stille og en bråkete. Selina skriver det opp og legger til et spørsmål hun ikke vet hvordan hun skal svare på: *Hvorfor viser papiret noe annet enn øynene?*`,
      `### Cadavre exquis
      Surrealistene brettet et ark i fire. Én tegnet hodet, brettet over, og sendte videre. Neste tegnet overkroppen uten å se. Resultatet ble en skapning ingen av dem ville funnet på alene. Bruk det som oppvarming. Det tar åtte minutter, og ingen kan gjøre det feil.`,
      skisse(7, "hånda uten å kikke", `**Blindkontur.** Se bare på den venstre hånda di, eller den høyre hvis du er venstrehendt. Sett blyanten på arket, og la øyet krype langs kanten av hånda. La blyanten følge like sakte. Du får ikke se ned og ikke løfte.

      Bruk fire minutter. Tegningen blir skeiv. Se likevel etter: Der er det folder og knoker du aldri har tegnet før. Gjør det en gang til med øynene igjen mens du kjenner på hånda med den andre.`, F.tegnesteg("hand", "ferdig")),
      verksted(14, "Feil sted, riktig lys", { tid: "to skoletimer", trenger: "gamle blader og kataloger, spiss saks, limstift, A4-kartong, tynt papir, myk blyant.", bytt: "Skriv ut egne bilder i svart-hvitt. Da passer alt sammen i farge fra starten." }),
      `1. Lag tre **frottager** først: en vegg, en sil, en skosåle, et blad. De skal bli bakgrunn, himmel eller hud.
      2. Klipp ut ti ting du liker formen på. Klipp nøyaktig. En slurvete kant avslører limet.
      3. Legg to som **ikke** hører sammen, inntil hverandre. Bytt til du ler eller får litt vondt i magen.
      4. Finn stedet der ingen av dem passer.
      5. Sjekk lyset. Snu en bit speilvendt ved å velge en annen om nødvendig.
      6. Lim det bakerste først. Ta et bilde før du limer noe som helst.
      7. Gi det en tittel på ett ord.`,
      etter("en som ser det, først ser et vanlig bilde og så stopper opp", "Ser det ut som rot, er det for mange ting: Behold tre. Ser det ut som klistremerker, mangler det skygge under", "Tegn av hele collagen med blyant i én strektykkelse. Da forsvinner limkantene, og verden blir hel")
    ], oppg: [
      { grad: 1, sp: "Hvilket grep er brukt? a) en stol av kaktus b) en badering stor som en by c) et skilt midt i havet", svar: "a) materiale b) størrelse c) feil sted" },
      { grad: 2, sp: "Begynn med ordet *stol*, og skriv seks assosiasjoner på tretti sekunder. Slå sammen det første og det siste til én ting.", svar: "For eksempel: stol, sitte, vente, lege, sprøyte, veps, vinger. En stol med vinger er mer overraskende enn en stol med pute, fordi veien dit var lengre." },
      { grad: 2, sp: "Hvordan lager du en frottage av en mynt?", svar: "Legg tynt papir over, hold det helt i ro, og gni med siden av en myk blyant." },
      { grad: 3, sp: "Velg to ting i rommet du er i, og slå dem sammen til én. Tegn den, og gi den et navn.", svar: "Et godt svar har to ting som begge er lette å kjenne igjen, og en ny ting som virker nesten brukbar. For eksempel en vannkoker med snøre som en hund." },
      { grad: 4, sp: "Magritte skrev at pipa ikke er en pipe. Forklar hva han mente, og bruk det på et bilde du har sett på nett denne uka.", svar: "Et bilde av en ting er ikke tingen. Et bilde av en fest er ikke festen: Noen har valgt øyeblikket, utsnittet og hvem som er med. Et godt svar sier hva som mangler i bildet." },
      { grad: 5, sp: "Sammenlign fotografiet og frottagen av nummer 8. Hva viser det ene som det andre skjuler? Hva kan det bety for hvordan klassen har undersøkt tingene til nå?", svar: "Fotoet viser farge, form og sted. Frottagen viser overflaten: at den ene siden er glatt og den andre ru, og nøyaktig hvor det skifter. Klassen har fotografert, målt og sett på dem i flere måneder. De har brukt øynene til nesten alt." }
    ] },

    { navn: "Fotografere ting", km: "KM13554", inn: [
      `Registeret trenger bilder som kan brukes. De første var tatt i motlys, på skrå, med tommelen til Tarek i hjørnet. En ting på 8 centimeter ser lett ut som et hus når det ikke er noe ved siden av den.`,
      `### Tre slags bilder av samme ting
      - **Registerbildet** er for den som skal måle. Lyset er jevnt, bakgrunnen er tom, og en linjal er med.
      - **Detaljbildet** er for den som skal forstå hvordan den er laget. Lyset kommer lavt fra siden, og vi er tett på.
      - **Stedsbildet** er for den som skal vite hvor den hører hjemme. Vi ser stolpen, gata og høyden.

      Rekkefølgen er lur også: Ta stedsbildet først, mens tingen henger der den hører hjemme. Når den først er skrudd løs, får du ikke det bildet igjen. Ta registerbildet sist, når du vet hva som er opp og ned.

      Ett bilde kan ikke være alle tre. Prøver du, blir det ingen av dem.`,
      { f: fotooppsett(), t: "Atelier på en skolepult. Arket må bøye seg mykt, så det ikke blir en strek bak tingen.", stor: true },
      `### Lyset gjør jobben
      Et vindu mot nord er den beste lampa du har. Sett tingen en halv meter unna, med vinduet på siden, og et hvitt ark på den andre siden. Arket kaster lys tilbake, så skyggen ikke blir svart. Slå av taklyset. To slags lys gir to slags farger.

      ### Skarpt der det teller
      Trykk på tingen i bildet for å velge hva som skal være skarpt. Gå heller nærmere enn å zoome. Hold albuene inntil kroppen, eller sett mobilen mot en bok, og bruk selvutløser. Ta bildet med linsa i **samme høyde som midten av tingen**. Ovenfra blir firkanter til trapeser.`,
      { tab: [["Det ble …", "Fordi", "Gjør dette"], ["uskarpt", "lang lukkertid, hånda rørte seg", "støtt mobilen, mer lys"], ["gult", "taklampa var på", "bare vinduslys"], ["for mørkt på hvit bunn", "kameraet tror hvitt er for lyst", "dra lysstyrken litt opp"], ["flatt", "blits forfra", "blits av, lys fra siden"]] },
      `Noen kunstnere arbeider nesten slik en forsker gjør. Maria Sibylla Merian fôret larver på 1600-tallet og tegnet det hun så, fra larve til puppe til svermer. Hun viste alt i ett bilde, men bare det hun hadde sett selv.`,
      verk("merian", "Hvilket av de tre slags bildene ligner dette mest på? Eller er det alle tre?", 470),
      { gjor: `Velg en liten ting du bruker hver dag, som en nøkkel, en skje eller en blyantspisser. 45 minutter.

      1. Ta et registerbilde, et detaljbilde og et stedsbilde. Bruk oppsettet over.
      2. Ta fem av hver, og velg den beste av dem. Slett resten. Å velge er halve arbeidet.
      3. Skriv et **registerkort**: navn, materiale, mål, teknikk, tilstand, sted. Bare det du kan måle eller se.
      4. Skriv ett punkt til: *Bruk*. Hvordan vet du det?
      5. Gi kortet til en annen uten bildene. Kan vedkommende tegne tingen?`, navn: "Prøv det: tre bilder og et kort" },
      `Selina lager kort til alle ni. På punktet *Bruk* har hun til slutt skrevet det samme på alle: «Ikke undersøkt.» Hun sender dem til Kåre og ber ham rette skjemaet. Han svarer at det må tas i møtet.`
    ], oppg: [
      { grad: 1, sp: "Hvorfor legger man en linjal ved siden av tingen på et registerbilde?", svar: "For at andre skal kunne se hvor stor den er." },
      { grad: 2, sp: "Bildet ditt av en hvit kopp på hvitt ark ble grått. Hvorfor, og hva gjør du?", svar: "Kameraet prøver å gjøre alt middels lyst og gjør hvitt til grått. Øk lysstyrken i appen før du tar bildet, eller slipp mer lys til." },
      { grad: 3, sp: "Hvilket av de tre slags bildene trenger a) politiet som leter etter en stjålet vase, b) en som skal lage en kopi, c) en som skriver om nabolaget?", svar: "a) registerbildet b) registerbildet og detaljbildet, og helst riss med mål c) stedsbildet" },
      { grad: 4, sp: "Ta to bilder av samme ting: ett som får den til å se verdifull ut, og ett som får den til å se verdiløs ut. Skriv opp alt du endret.", svar: "Vanlige grep: mørk bakgrunn, lys fra siden og luft rundt mot blits forfra, rot i bakgrunnen og skjev kant. Tingen er den samme. Et godt svar nevner minst tre grep." },
      { grad: 5, sp: "Merian tegnet larve, puppe og svermer på samme plante, selv om de ikke finnes samtidig. Er bildet sant?", svar: "Hver del er sant observert, men øyeblikket har aldri funnet sted. Bildet viser en *utvikling*, ikke et øyeblikk, og det er sannere enn et foto hvis det er livsløpet du vil forstå. Det er greit så lenge leseren skjønner hva slags bilde det er." }
    ] },

    { navn: "Kunstig intelligens og bilder", ferd: ["kh9-ki"], antall: [1, 1, 1, 2, 1], inn: [
      `Jostein har prøvd en snarvei. Han har lagt inn bildene av tingene i et program som kjenner igjen gjenstander. Svaret kom på under ett sekund.`,
      { f: kikast(), t: "Svaret på bildet av nummer 8", stor: true },
      `«Nittisju prosent», sier Jostein. «Det er nesten hundre.»

      «Prosent av *hva*?» sier Selina.`,
      `### Hva den gjør, og hva den ikke vet
      Slike programmer har sett svært mange bilder med tekst til. De har funnet **mønstre**: hvilke former og farger som pleier å høre sammen med hvilke ord. Tallet sier hvor godt bildet ligner på det de har sett før. Det sier ikke hvor sannsynlig det er at svaret er *riktig*.

      Alle bildene og tekstene modellen har lært av, kalles **treningsdata**. Det som ikke er med der, finnes ikke for den. Ingen har merket et bilde med «det her er nummer 8 i Straumhamn», så det svaret er ikke blant dem den kan gi.

      **Generativ KI** snur det rundt. Du skriver «katt i romdrakt», og modellen regner ut et bilde som ligner på det som pleier å høre til de ordene. Den vet ikke hva en katt er. Den har aldri blitt klort.`,
      verk("ruysch", "Rachel Ruysch satte sammen blomster som ikke blomstrer samtidig. Forskjellen er at hun visste det.", 300),
      `### Skjevhet
      Modellen gjentar det den har sett mest av. Er nesten alle bildene merket «sjef» av menn i dress, blir de nye det også. Det heter **skjevhet**, og det er vanskelig å oppdage i ett bilde. Du må telle.`,
      { f: skjev(), t: "En modell som har sett 70 like av 100, kan gi deg enda flere like. Tallene er et eksempel.", stor: true },
      { eks: "En klasse ber om 40 bilder av «en sykepleier» og får 36 kvinner. I Norge er omtrent 9 av 10 sykepleiere kvinner. De ber om 40 bilder av «en ingeniør» og får 39 menn. Er begge like skjeve?", los: ["Sykepleier: 36 : 40 = 90 %. Det er omtrent slik det er i Norge.", "Ingeniør: 39 : 40 = 97,5 %. Finn tallet for ingeniører hos Statistisk sentralbyrå, og sammenlign.", "Skjevhet er avstanden mellom bildene og virkeligheten, ikke bare at det ene er vanligst.", "Neste spørsmål er et annet: Skal bilder vise hvordan det *er*, eller hvordan det *kan* være?"] },
      `### Hvem har laget det den har lært av?
      Bildene i treningsdataene er laget av noen: fotografer, tegnere, folk på ferie. Mange av dem ble aldri spurt. Å la et program gå gjennom store mengder verk for å finne mønstre kalles **tekst- og datautvinning**. Stortinget vedtok i desember 2026 nye regler om det, som ennå ikke gjaldt da denne boka ble skrevet. De åpner for det når bildene er lovlig tilgjengelige, men kunstneren skal kunne si nei på forhånd.

      En *stil* er ikke vernet. Et bilde som ligner for mye på ett bestemt verk, kan likevel være ulovlig, enten det er laget av deg eller av en maskin. Vær ryddig: Skriv ikke navnet på en nålevende kunstner i ledeteksten. Beskriv heller det du er ute etter, med fagordene.`,
      `### Ledeteksten er et håndverk
      Teksten du skriver, heter **ledetekst**. Vage ord gir det vanligste. Skriv som til en illustratør: motiv, sted, utsnitt, lys, teknikk, farger. Da er det ordene fra denne boka som gir deg styringen.`,
      { tab: [["Vagt", "Med fagord"], ["en fin hund", "gammel hund, sett ovenfra, kullstift, mye tomrom"], ["et kult hus", "smalt trehus i tåke, akvarell, froskeperspektiv"], ["noe trist", "tom stol, sidelys fra venstre, to toner"]] },
      `### Ekte eller ikke
      En **deepfake** får det til å se ut som en ekte person gjør eller sier noe. Rare fingre og tekst som ikke gir mening, kan røpe et KI-bilde. Men **mangel på feil beviser ingenting**. Et ekte foto kan også være **manipulert**, altså endret for å villede, uten at noen maskin har funnet på det. Sjekk heller kilden:

      1. Hvem la det ut først?
      2. Har andre du stoler på, det samme?
      3. Hva gir et omvendt bildesøk?
      4. Hvem tjener på at du tror det?

      Per desember 2026 har Norge ingen egen KI-lov i kraft. Vanlige lover gjelder likevel, om personvern, opphavsrett og krenkelser. Hvem som eventuelt eier et bilde som er laget av en maskin alene, er ikke helt avklart.`,
      { regel: `- **Åpenhet:** Skriv alltid at bildet er laget med KI, og hva du ba om.
      - Last aldri opp bilder av andre. Lag aldri bilder av folk du kjenner uten **samtykke**. Det betyr at de vet hva bildet skal brukes til, og at de sier ja uten å bli presset. De kan ombestemme seg.
      - Bruk det aldri til å lure eller såre noen.

      Har noen laget et falskt eller krenkende bilde av deg, er det **aldri din skyld**. Ikke slett det før du har vist det til en voksen du stoler på. Alarmtelefonen for barn og unge, 116 111, er åpen hele døgnet.`, navn: "Det dette koster andre" },
      verksted(15, "Vær en bildemodell", { tid: "45 minutter, fire sammen, uten maskin", trenger: "papir, blyanter, klokke, en konvolutt.", bytt: "Er dere bare to, tegner dere begge, og bytter på å skrive." }),
      `1. Én skriver en **ledetekst** på høyst femten ord og leser den høyt én gang.
      2. De tre andre tegner i fem minutter uten å snakke sammen eller kikke.
      3. Legg tegningene ved siden av hverandre. Sett ring rundt det som er *likt*, men som *ikke* sto i teksten.
      4. Snakk om det: Hvor kom det fra? Det er mønstrene *dere* har med dere.
      5. Skriv teksten om, og tegn på nytt. Blir de tre likere hverandre?
      6. Skriv så en tekst som får alle tre til å tegne noe de ikke pleier. Bruk høyst femten ord denne gangen også.`,
      etter("de tre siste tegningene er likere hverandre enn de tre første, og dere kan peke på ordet som gjorde det", "Tegnet alle det samme første gang, var motivet for vanlig. Prøv et yrke, en fest eller et hjem", "Gi den samme teksten til en ekte bildemodell hvis skolen har en dere får bruke. Hva fylte den ut som dere ikke gjorde?"),
      `Tarek har sittet og sett på svaret om nummer 8 lenge. «Den har bare sett bildet», sier han. «Den har aldri vært her.»

      «Nei», sier Rønnaug.

      «Men det har vel egentlig vi også. Bare sett på dem, mener jeg.»

      Ingen svarer på det. Det ringer ut, og det er fredag.`,
      logg([["Lyset var av, men noen filte.", "Glemt å slå på.", "Hvem?"], ["Hver ting har sin egen lyd.", "Tilfeldig?", "Kan man kjenne dem igjen med øynene lukket?"], ["Papiret viste to sider på nr. 8.", "Den peker.", "Hvor peker den?"], ["Avisa og maskinen sier kunst.", "Da er det kunst.", "Hvordan vet de det?"]], "Registeret, 30. april"),
      { gjor: `1. Hvor mange bilder er 8 sekunder stop motion med 12 i sekundet?
      2. Hva er 180-gradersregelen?
      3. Hvor mange grader er det mellom hver av ti prikker i en ring?
      4. Hva er forskjellen på denotasjon og konnotasjon?
      5. Nevn tre av de fem surrealistiske grepene.
      6. Hva betyr det egentlig når et program sier «97 %»?

      Svarene står i 4A (1 og 2), 4B (3), 4C (4), 4D (5) og 4F (6).`, navn: "Test deg selv uten å bla" }
    ], oppg: [
      { grad: 1, sp: "Hva er en ledetekst?", svar: "Teksten du skriver for å få en bildemodell til å lage et bilde." },
      { grad: 1, sp: "Hva er treningsdata?", svar: "Bildene og tekstene en modell har lært mønstre av." },
      { grad: 2, sp: "En i klassen lager et morsomt KI-bilde av en venn og sier: «Hun lo jo.» Er det samtykke? Hva mangler?", svar: "Nei. Hun så det etter at det var laget. Samtykke er å bli spurt først, vite hvor bildet skal deles, og kunne si nei uten å bli ledd av." },
      { grad: 2, sp: "Skriv om «en kul bil» til en ledetekst med minst fire fagord.", svar: "For eksempel: rusten varebil, froskeperspektiv, sidelys, tresnitt i to farger, mye tomrom over." },
      { grad: 3, sp: "Du ser et bilde av en kjent idrettsutøver som sier noe sjokkerende. Hendene ser helt riktige ut. Hva gjør du før du deler det?", svar: "Riktige hender beviser ingenting. Sjekk hvem som la det ut først, om seriøse medier har det samme, og gjør et omvendt bildesøk. Er du fortsatt i tvil, lar du være å dele." },
      { grad: 4, sp: "Finn på en undersøkelse som kan vise om en bildemodell er skjev når den lager bilder av «et hjem». Hva teller dere, hvor mange bilder trenger dere, og hva sammenligner dere med?", svar: "For eksempel: Lag 40 bilder med samme ledetekst. Tell enebolig eller blokk, størrelse, land det ligner på og hvem som er med. Sammenlign med tall fra Statistisk sentralbyrå eller fra klassen. Et godt svar har noe å telle og noe å sammenligne med." },
      { grad: 5, sp: "«Men det har vel egentlig vi også», sier Tarek. Hva mener han? Og hva kan klassen gjøre som maskinen ikke kan?", svar: "Han mener at klassen også har dømt ut fra hvordan tingene *ser ut*. De kan gjøre det maskinen ikke kan: gå dit, bruke hendene og ørene, snakke med folk, følge ruta selv. Og de kan spørre andre enn dem som svarte på plakaten." }
    ] }
];
}
