/* Engelsk 8, kapittel 7: Side A. Engelsk i verden, urfolk, ord som reiser, kultur, og løsningen på gåten. */
BOKER["engelsk-8"].mer = [...(BOKER["engelsk-8"].mer || []), () => {
  const { FAG, MORK, GRAA, LYSGRAA, KREM, TEAL, SENNEP, BLAA, GRONN, RUST, LILLA, HVIT, SPORF, p, s, c, el, r, g, tx, linjer, fig, pil, lys, mork, kassett, bandet, bolge, stoy, paraply, rute, epost, logg, hoyt, Les, Spor, Spm, O, W, Par, Sorter, Rekke, Bygg, Valg, Feil, Regel, Note, Gjor, To, Eks, ut } = BOKER["engelsk-8"].verktoy();
  /* ---------- Figurer ---------- */
  // Østkysten ved soloppgang, etter syklonen
  const kysten = () => { const sau = (x, y, k) => g(x, y, k, el(0, 0, 24, 15, "#f7f4ec") + [-14, 0, 14].map(a => c(a, -9, 10, "#f7f4ec")).join("") + el(26, -6, 9, 7, "#3a3f4c") + s("M-12 12V24M-2 13V24M8 13V24M16 11V24", "#3a3f4c", 4)); return fig(900, 420, r(0, 0, 900, 420, "#f6c99a") + r(0, 0, 900, 90, "#f2b98a") + c(560, 214, 62, "#fdf0c8") + r(0, 214, 900, 206, "#5f93a6") + [[520, 236, 80], [500, 256, 120], [530, 278, 70], [490, 300, 130]].map(([x, y, b]) => s(`M${x} ${y}h${b}`, "#fbe6bb", 5)).join("") + p("M0 214V96Q60 60 120 92L190 40L226 58L262 30L330 118Q380 170 440 214Z", "#4f5f78") + p("M0 420V230Q140 214 280 262Q420 300 470 420Z", "#6d8b4f") + p("M290 268Q420 300 470 420H340Q320 330 250 282Z", "#a9835a")
    + s("M20 262V312M70 258V306M120 256V304", "#7a5c40", 7) + s("M20 276L70 270L120 270L170 300M20 294L70 288L120 288L150 316", "#7a5c40", 3)
    + g(190, 376, 1, r(-120, -74, 240, 84, "#e9b13b", 10) + r(-120, -34, 240, 12, MORK) + [-100, -54, -8, 38].map(x => r(x, -62, 38, 24, "#a9cbd6", 3)).join("") + r(86, -62, 26, 60, "#a9cbd6", 3) + tx(-20, -4, "SCHOOL BUS", { s: 20 }) + c(-74, 12, 20, MORK) + c(-74, 12, 8, LYSGRAA) + c(74, 12, 20, MORK) + c(74, 12, 8, LYSGRAA)) + sau(150, 276, 1) + sau(226, 278, .9)
    + p("M470 420Q560 372 640 392Q720 412 790 380T900 372V420Z", "#e3cfa0") + s("M600 344q24 -14 48 0t48 0t48 0M690 320q20 -11 40 0t40 0t40 0", "#dcecee", 5), "Ei strand ved soloppgang. Et fjell til venstre, et gjerde som har rast, og to sauer oppå en skolebuss.", 760); };
  // Tjue personer, fem av dem farget
  const folk = () => fig(900, 190, r(0, 0, 900, 190, "#f6f7f9") + Array.from({ length: 20 }, (_, i) => g(40 + i * 43.2, 70, 1, c(0, -22, 11, i < 5 ? FAG : "#a9b4c4") + p("M-15 44V12Q-15 -6 0 -6Q15 -6 15 12V44Z", i < 5 ? FAG : "#a9b4c4"))).join("") + s("M26 134H226", FAG, 4) + s("M242 134H874", "#8391a6", 4) + tx(126, 168, "first language", { s: 22, f: FAG }) + tx(558, 168, "learned it later", { s: 22, f: GRAA }), "Tjue personer som snakker engelsk. Fem av dem har engelsk som førstespråk. Femten har lært det senere.");
  // UK, Great Britain, England
  const uk = () => fig(900, 300, r(0, 0, 900, 300, "#f6f7f9") + r(18, 18, 640, 264, lys(BLAA, .82), 12, `stroke="${BLAA}" stroke-width="3"`) + tx(38, 50, "The UK (the United Kingdom)", { s: 24, a: "start", v: 800, f: BLAA }) + r(38, 70, 410, 192, lys(TEAL, .8), 10, `stroke="${TEAL}" stroke-width="3"`) + tx(56, 102, "Great Britain (the island)", { s: 22, a: "start", v: 800, f: TEAL }) + [["Scotland", 58, 120, 176], ["England", 252, 120, 176], ["Wales", 58, 194, 176]].map(([t, x, y, b]) => r(x, y, b, 54, HVIT, 8, `stroke="${TEAL}" stroke-width="2"`) + tx(x + b / 2, y + 35, t, { s: 24 })).join("") + r(466, 120, 174, 70, HVIT, 8, `stroke="${BLAA}" stroke-width="2"`) + tx(553, 149, "Northern", { s: 24 }) + tx(553, 177, "Ireland", { s: 24 }) + r(682, 86, 200, 128, lys(GRONN, .82), 10, `stroke="${GRONN}" stroke-width="3"`) + tx(782, 138, "Ireland", { s: 27 }) + tx(782, 170, "its own country", { s: 21, f: GRONN }), "The UK består av Great Britain og Northern Ireland. Great Britain er øya med England, Scotland og Wales. Ireland er et eget land.");
  // To tidslinjer: Aotearoa New Zealand og Norge
  const tider = () => { const x = a => 60 + (a - 1835) * 780 / 195, rad = (y, f, navn, l, opp) => s(`M50 ${y}H860`, f, 5) + tx(24, opp ? 34 : 432, navn, { s: 23, a: "start", v: 800, f }) + l.map(([a, t, h, dx = 0]) => { const k = t.split("|"), yy = opp ? y - h : y + h; return s(`M${x(a)} ${y}V${yy + (opp ? 6 : -22)}`, f, 2.5) + c(x(a), y, 7, f) + linjer(x(a) + dx, opp ? yy - (k.length - 1) * 23 - 24 : yy, [String(a), ...k], { s: 19, mellom: 23, v: 650 }); }).join(""); return fig(900, 450, r(0, 0, 900, 450, "#f6f7f9") + rad(206, FAG, "Aotearoa New Zealand", [[1840, "Treaty of|Waitangi", 34, 26], [1867, "schools|in English", 100], [1913, "9 of 10|speak it", 34], [1953, "1 of 4|speak it", 34], [1972, "petition", 112], [1987, "official|language", 34, 14]], true) + rad(244, BLAA, "Norway", [[1850, "policy|begins", 46], [1898, "schools|in Norwegian", 46], [1960, "policy|ends", 46], [1989, "Sámi|parliament", 112, -8], [2024, "Storting|apologises", 46, -6]], false)); };
  // Lapper på kofferten
  const koffert = () => { const l = [[150, 128, "sky, egg, window", "Old Norse", BLAA, -5], [420, 112, "jungle, pyjamas", "Hindi and Urdu", SENNEP, 3], [706, 134, "hurricane, barbecue", "Taíno", TEAL, -3], [166, 238, "slogan, trousers", "Gaelic", GRONN, 4], [444, 226, "safari", "Swahili", LILLA, -4], [700, 246, "moose, skunk", "Algonquian", RUST, 4], [180, 344, "kiwi, haka", "Māori", RUST, -3], [452, 336, "ski, krill, slalom", "Norwegian", FAG, 3], [714, 352, "ukulele", "Hawaiian", BLAA, -5]]; return fig(900, 430, r(0, 0, 900, 430, "#ece6d8") + s("M370 40V22Q370 10 384 10H516Q530 10 530 22V40", "#6b4a33", 14) + r(24, 38, 852, 374, "#9b6b48", 26) + r(38, 52, 824, 346, "#a9775110", 18) + r(24, 38, 852, 374, "none", 26, 'stroke="#7c5236" stroke-width="8"') + l.map(([x, y, a, b, f, v]) => { const w = Math.max(a.length * 12.4, b.length * 11) + 36; return g(x, y, 1, r(-w / 2, -40, w, 80, HVIT, 8) + r(-w / 2, 12, w, 28, f, 8) + r(-w / 2, 12, w, 12, f) + tx(0, -4, a, { s: 25, v: 800 }) + tx(0, 33, b, { s: 20, f: HVIT, v: 700 }), { snu: v }); }).join(""), "En koffert med lapper. Old Norse: sky, egg, window. Hindi og urdu: jungle, pyjamas. Taíno: hurricane, barbecue. Gaelic: slogan, trousers. Swahili: safari. Algonquian: moose, skunk. Māori: kiwi, haka. Norwegian: ski, krill, slalom. Hawaiian: ukulele.", 760); };
  // Ringen med kryssede armer
  const ringen = () => { const f = [[BLAA, "#3a2c22", "#d9a077"], [SENNEP, "#b9702f", "#f0c9a6"], [TEAL, "#2a2330", "#8a5a3c"], [RUST, "#d9d5cc", "#e9bd98"], [LILLA, "#e3c06a", "#f3cfae"], [GRONN, "#201a1a", "#b57a50"]]; return fig(900, 300, r(0, 0, 900, 300, "#2b3350") + Array.from({ length: 26 }, (_, i) => c((i * 137) % 900, (i * 53) % 120, 2, "#f5e6b4")).join("") + [[150, 60, SENNEP], [470, 44, FAG], [770, 66, TEAL]].map(([x, y, q]) => Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return s(`M${x + 14 * Math.cos(a)} ${y + 14 * Math.sin(a)}L${x + 38 * Math.cos(a)} ${y + 38 * Math.sin(a)}`, q, 4); }).join("")).join("") + r(0, 262, 900, 38, "#1f2640") + f.map(([a, h, u], i) => g(100 + i * 140, 210, 1, c(0, -58, 25, u) + p("M-27 -58Q-30 -90 0 -88Q30 -90 27 -58Q14 -74 -4 -72Q-20 -72 -27 -58Z", h) + p("M-36 62V-8Q-36 -30 0 -30Q36 -30 36 -8V62Z", a) + c(-8, -56, 2.4, MORK) + c(8, -56, 2.4, MORK) + s("M-8 -46Q0 -38 8 -46", MORK, 2.5))).join("") + f.slice(0, -1).map(([a], i) => { const b = f[i + 1][0], x = 100 + i * 140; return s(`M${x - 14} 196Q${x + 44} 214 ${x + 70} 236`, mork(a, .75), 12) + s(`M${x + 154} 196Q${x + 96} 214 ${x + 70} 236`, mork(b, .75), 12) + c(x + 70, 238, 9, "#e2b48f"); }).join(""), "Seks personer står på rekke med armene i kryss og holder hverandre i hendene. Fyrverkeri over dem.", 720); };
  // Skiltet på døra, med paraplyen
  const skiltet = () => fig(900, 266, r(0, 0, 900, 266, "#5d7f74") + r(120, 0, 660, 266, "#4a685f") + r(170, 0, 560, 266, "#c9dbe2") + Array.from({ length: 34 }, (_, i) => s(`M${182 + (i * 97) % 540} ${(i * 61) % 280}l-8 22`, "#ffffff", 3, 'opacity=".75"')).join("") + s("M330 92L450 30L570 92", "#8a6a3b", 4) + c(450, 28, 7, "#8a6a3b") + r(284, 92, 332, 150, KREM, 10, `stroke="${MORK}" stroke-width="5"`) + tx(394, 158, "Back in", { s: 38, v: 800 }) + tx(394, 206, "5 minutes", { s: 38, v: 800 }) + paraply(548, 166, .85, FAG, 6) + c(746, 180, 13, "#d8b45a"), "Et skilt som henger på innsiden av butikkdøra: Back in 5 minutes, med en liten tegnet paraply. Regn på ruta.", 560);
  // Side B til slutt: navnene på plass og tre minutter igjen
  const ferdig = () => bandet(["Moira", "Aoife", "Rohan", "Dale", "Marcia", "Peter", "Hine"], { siste: "you" });
  const siste = () => fig(900, 250, r(0, 0, 900, 250, KREM) + g(24, 30, .5, kassett(0, 0, 1, { side: "B", fyll: .06 })) + tx(362, 66, "Track 8", { s: 34, a: "start", v: 800, f: FAG }) + tx(362, 98, "42:00–45:00. Name:", { s: 22, a: "start", v: 600, f: GRAA }) + [138, 176, 214].map(y => s(`M362 ${y}H870`, "#b9b2a0", 2.5, 'stroke-dasharray="3 8"')).join("") + s("M572 98H870", "#b9b2a0", 2.5), "Kassetten med nesten alt båndet på den ene spolen. Ved siden av: Track 8, 42 til 45 minutter, og tomme linjer.");
  return ut([{ navn: "Side A", f: kysten(),
    laer: ["Fortelle om livet i land der engelsk brukes", "Drøfte hvilken rolle engelsk har, i verden og i Norge", "Sammenligne situasjonen til maorier og samer", "Se slektskap mellom engelske og norske ord", "Snakke om en sang, en film eller et spill så andre får lyst til å oppleve det"],
    inn: [
      "Den siste stemmen snakker fort. Hun har seks minutter på seg, og båndet er snart fullt.",
      Spor(7, `Kia ora, all of you. That's hello. You came home with a teacher who cried when she saw our beach.

      What can I hear? The sea, my uncle's tractor, and about thirty cousins in the next room, because somebody is turning seventy.

      This is difficult. At home we don't start with our own name. We say our mountain first, then our river and our people, and the name comes last, because it's the smallest part. So I can't tell you my mountain. It would be cheating. I can only tell you that the sun gets to it before it gets to you.

      Voice 5, the same thing happened to us last March. It rained for three days. It took the road, the fences and half a hill, and we found two of our sheep on top of the school bus. The river runs in a different place now. How do you say your river when it has moved? My nanny says that it's still ours. It just went for a walk.

      My word is long: *tūrangawaewae*. A place where you can stand. Your feet know it. You can have more than one.

      Voice 1, this side is almost full, so I'm posting you home. Your address was in the box all the time, on a bit of paper under the card. We've all been good. Nobody told.

      You said that the other side was for the answers, but nobody dared to record on it. So we've answered each other here instead. I think you'll like it. We all started talking to you, you know. I hope you're still there.

      There's a bit left at the end. I haven't got time to`, "tractor = traktor; cousin = søskenbarn; turn seventy = fylle sytti; cheat = jukse; fence = gjerde; nanny = bestemor (på New Zealand); go for a walk = gå tur; post = sende i posten; bit = bit, stykke; dare = tørre"),
      Spm("The last voice.", ["Why can't Voice 7 tell us the name of her mountain?", "<It would show where she is, and maybe who her people are. The second rule says that you mustn't say where you are.>"], ["“The same thing happened to us last March.” What happened to both Voice 5 and Voice 7?", "<A storm destroyed things where they live: a hurricane in Jamaica in September 1988, and a tropical storm with three days of rain where Voice 7 lives, in March 1988.>"], ["The other side is “for the answers”. Did Voice 1 get any? Where are they?", "<Yes. The answers are on Side B, because everybody was afraid to record over Side A.> Men om hun fikk høre dem, vet vi ikke ennå."])
    ],
    del: [
      { navn: "Four answers", ferd: ["e8-verden"], antall: [1, 1, 2, 1, 0], inn: [
        "Mot slutten av mai har fire av stemmene svart. Synne spurte alle om det samme: <What does English do in your life?>",
        Les("What does English do in your life?", "Four answers, May 2027", `**Rohan, Mumbai.** I argue with my sister in Gujarati, sing in Hindi and send bills in English. For me, English is an office shirt. I look good in it, and I take it off at home.

        **Marcia, Jamaica.** I'm a teacher. In the classroom I write Standard English. In the yard we speak Patois, which isn't “bad English”. It has its own grammar and its own jokes. My pupils ask why the exam is only in one of them. I think that's a very good question.

        **Peter, Nairobi.** Kenya has two official languages, Swahili and English, and more than forty others. I write for a newspaper in English, and I dream in Kikuyu. My children speak something called Sheng, which changes every time I begin to understand it.

        **Dale, Montana.** English is all I've got, plus two words of Norwegian. Folks come here from all over the world to look at wolves, and they all speak my language. I can't say good morning in any of theirs. I've started to feel kinda bad about that.`, "argue = krangle; bill = regning; yard = gårdsplass, hage; official = offisiell; dream = drømme; folks = folk; wolf (wolves) = ulv; theirs = deres; kinda = litt, liksom"),
        "### Engelsk i tall\n\nRundt halvannen milliard mennesker kan engelsk, og bare omtrent hver fjerde av dem har det som førstespråk. De fleste er altså som Rohan, Peter og deg: De har lært det i tillegg til noe annet.",
        { f: folk(), t: "Anslag fra 2025: <about 1.5 billion speakers. One in four has English as a first language.>" },
        "Engelsk er offisielt språk i rundt seksti land, men det betyr ikke det samme overalt:\n\n- **Førstespråk for de fleste:** <the UK, Ireland, the USA, Canada, Australia, New Zealand>.\n- **Offisielt, men ikke førstespråk for de fleste:** <India, Kenya, Nigeria, Jamaica>. Der brukes engelsk gjerne på skolen og i avisene, mens folk har andre språk hjemme.\n- **Lært på skolen:** nesten overalt ellers, også her.\n\nMange tidligere britiske kolonier har beholdt engelsk, fordi det er et språk som ikke tilhører bare én av gruppene i landet. Men det kom med makt, og det merkes ennå i hvilke språk som «teller» på en eksamen.",
        "### Og her hjemme?\n\nI Norge er engelsk ikke offisielt språk, men det er på vinduet i butikken, i spillet, på jobben til tante og i pensumbøkene på universitetet. Det gir oss tilgang til mye. Samtidig sier noen forskere at vi mister norske ord på enkelte områder når alt skrives på engelsk. Det kalles **domenetap**. Du kan mene at det er en god byttehandel, eller en dårlig. Men det er en byttehandel.",
        "### UK, Great Britain og England",
        { f: uk(), t: "Kall aldri en skotte for engelsk." },
        { tab: [["Land", "Hovedstad", "Kjent dag"], ["<Scotland>", "<Edinburgh>", "<Burns Night, 25 January>"], ["<the USA>", "<Washington, D.C.>", "<Thanksgiving, in November>"], ["<Canada>", "<Ottawa>", "<Thanksgiving, in October>"], ["<Australia>", "<Canberra>", "<Anzac Day, 25 April>"], ["<Wales>", "<Cardiff>", "<St David's Day, 1 March>"], ["<India>", "<New Delhi>", "<Diwali, in October or November>"], ["<Kenya>", "<Nairobi>", "<Jamhuri Day, 12 December>"], ["<Jamaica>", "<Kingston>", "<Independence Day, 6 August>"]], t: "Den største byen er ofte en annen: Glasgow i Skottland, New York i USA, Toronto i Canada og Sydney i Australia." },
        "Wales har også <the National Eisteddfod> /ai-STEDH-våd/, en festival i august for sang og diktning på walisisk. Den flytter til et nytt sted hvert år.",
        Feil("<Indians eat spicy food and love cricket.>", "<**Many** Indians love cricket, and **some** of the food is spicy.>\n\nIndia har over 1,4 milliarder mennesker. <Some, many, most, often> gjør setningen sannere. Et **stereotyp** er et bilde av en gruppe der alle er like."),
        Regel("UK = England, Scotland, Wales og Northern Ireland. Great Britain = øya.\n\nDe fleste som snakker engelsk, har et annet førstespråk.\n\n<Some, many, most>, ikke <all>.")
      ], oppg: [
        O(1, "Match the countries with the capitals.\n\nCanberra, Ottawa, Nairobi, Wellington\n\na) Kenya b) New Zealand c) Australia d) Canada", "a) <Nairobi> b) <Wellington> c) <Canberra> d) <Ottawa>"),
        O(2, "Who is it: Rohan, Marcia, Peter or Dale?\n\na) speaks only one language well b) uses English at work, but not at home with family c) thinks that the exam should be in two languages, maybe d) has children who speak in a new way", "a) Dale b) Rohan c) Marcia d) Peter"),
        O(3, "Correct these sentences, and explain in Norwegian.\n\na) Edinburgh is in England. b) Everybody in Jamaica listens to reggae. c) Ireland is a part of the UK. d) Most people who speak English have it as their first language.", "a) <Edinburgh is in Scotland.> Skottland og England er to ulike land i <the UK>. b) <Many people in Jamaica listen to reggae.> «Alle» er et stereotyp. c) <Northern Ireland is a part of the UK. Ireland is its own country.> d) <Most people who speak English have another first language.>"),
        O(4, "Dale says that he feels “kinda bad”. Why? What are the advantages and disadvantages of having English as your only language? Write five sentences.", "For eksempel: <He never has to learn anything to be understood, but he can't meet people halfway. The advantage is that he can travel almost anywhere and read almost anything. The disadvantage is that he misses jokes, songs and thoughts that don't exist in English. He also depends on other people doing the work. Most people in the world speak more than one language, so he is the unusual one.>"),
        W(5, "Is it good for Norway that we use so much English? Write a text (150 words) with one argument for, one against and your own conclusion. Use at least one example from your own day.", "<Before breakfast I have already heard more English than Norwegian, because my alarm is a radio programme from Leeds. That is mostly a good thing. We are five and a half million people, and nobody else will translate the world for us. With English I can read about anything, play with someone in Ghana and understand a doctor in Spain. On the other hand, a language that isn't used gets smaller. My aunt works with oil and can't explain her job in Norwegian, because she has never read about it in Norwegian. If the same thing happens to science, games and business, Norwegian will be a language for weather and food. In my opinion, we shouldn't choose. We should learn English really well, and also ask every time: is there a Norwegian word for this? If there isn't, we can make one. Somebody made up “datamaskin” once.>")
      ] },
      { navn: "The river before the name", km: "KM13385 KM13387", inn: [
        "Også den sjuende stemmen har svart. Hun heter Hine Walker, og hun er lærer på østkysten av New Zealand. <Māori> er **urfolk** (<Indigenous people>) der: De bodde i landet før europeerne kom og tok makten, og de er der fortsatt.",
        Les("My name comes last", "By Hine Walker, May 2027", `My grandmother was hit on the hand at school for speaking her own language. She told me about it only once, in English. Then she made tea.

        That's how a language goes quiet. Nobody decides to forget it. People decide to protect their children, and speak something else to them.

        In 1913, about nine out of ten Māori schoolchildren could speak *te reo*, our language. Forty years later it was one in four. Then people began to push back. In 1972, young Māori carried more than thirty thousand names to Parliament. From 1982, grandparents went to “language nests” and spoke te reo to babies all day. In 1987 it became an official language.

        I teach te reo now. My daughters complain in it. That's how I know that it's alive.

        Please don't write about us in the past tense. We're nurses, bus drivers, film directors and grandmothers. We don't agree about everything, and we're not finished.

        When I was a girl, I couldn't tell you my mountain, because of the rules. I can now. First comes the mountain that I see from my classroom. Then the river below it. Then my people. And then me. I'm Hine.

        You see? The name comes last.`, "protect = beskytte; push back = slå tilbake, yte motstand; parliament = parlament; nest = rede; complain = klage; alive = levende; past tense = fortid; director = regissør; agree = være enig"),
        Spm(["Why did many Māori parents stop speaking te reo to their children?", "<They wanted to protect them, because children were sometimes punished for speaking it at school.>"], ["How does Hine know that the language is alive?", "<Her daughters complain in it. You complain in the language you really use.>"], ["Why does she ask us not to write about Māori in the past tense?", "<Because they are here now. The past tense makes it sound as if they had disappeared.>"]),
        "### Å presentere seg med et fjell\n\nEn slik presentasjon heter <**pepeha**>. Fjellet, elva og folket kommer først, for de var der før deg. Nettopp derfor kan ikke andre låne en pepeha, eller lage sin egen kopi for moro. Den tilhører noen. (Hine er funnet på, og derfor nevner hun ikke navnet på noe virkelig fjell her.) Men du kan godt fortelle, med vanlige ord, hvilket landskap du selv kommer fra.\n\nI samisk tradisjon finnes noe som ligner og likevel er helt annerledes. En **joik** kan høre til én bestemt person, et dyr eller et sted. Du joiker ikke *om* noen. Du joiker *dem*. Mange får en personlig joik av noen som er glad i dem.",
        "### To land, samme mønster",
        { f: tider(), t: "Øverst: Aotearoa New Zealand. Nederst: Norge. Årstallene 1850 og 1960 er omtrentlige." },
        "I Norge kalles det **fornorsking**. I omtrent hundre år, fra rundt 1850, var det statens politikk at samer og kvener skulle bli norske i språk og kultur. Fra 1898 ble skolen i praksis bare på norsk, og mange barn bodde på internat, langt fra familien. Mange foreldre sluttet å snakke samisk til barna, akkurat som i Hines familie.\n\nI 1989 åpnet Sametinget. I 2023 la Sannhets- og forsoningskommisjonen fram rapporten sin, og 12. november 2024 ba Stortinget om unnskyldning. Samisk og norsk er i dag likeverdige språk etter loven. Men å ha rett til et språk er ikke det samme som å få det tilbake. Det tar like lang tid som å miste det, minst.\n\nAt mønsteret er likt, betyr ikke at alt er likt. Maoriene skrev under en avtale med den britiske kronen i 1840, <the Treaty of Waitangi>, og partene er fremdeles uenige om hva den betyr. Samene har aldri hatt en slik avtale, og Sápmi ligger i fire land.",
        "### Slik skriver du om urfolk på engelsk\n\n- Bruk **presens**: <The Sámi **live** in four countries.>\n- Bruk navnet folket bruker om seg selv: <Māori, Sámi, Inuit>. Er du nøyaktig, er det enda bedre: <Ngāti Porou>, <the Navajo Nation>.\n- <Indigenous> skrives nå oftest med stor I når det gjelder mennesker. I Australia sier man <Aboriginal and Torres Strait Islander peoples>, i Canada <First Nations, Inuit and Métis>.\n- <Tribe> brukes av noen folk om seg selv, for eksempel i USA. Følg den bruken du ser hos folket det gjelder.",
        Note("New Zealands nasjonaldag er <Waitangi Day>, 6. februar, dagen da avtalen ble underskrevet i 1840. Samefolkets dag er også 6. februar, til minne om det første samiske landsmøtet i Trondheim i 1917. Det er tilfeldig. Uttalen: <Māori> er omtrent /MAU-ri/, <te reo> /te RE-o/, <tūrangawaewae> /TUU-rang-a-wai-wai/, og <wh> i te reo uttales vanligvis som f."),
        Regel("Urfolk var i landet før staten slik den er nå, og de er der fortsatt.\n\nSkriv i presens, og bruk navnet folket bruker selv.\n\nSamme mønster: skole, taushet, motstand, rettigheter. Men hver historie er sin egen.")
      ], oppg: [
        O(1, "Finish the sentences.\n\na) In a pepeha, the … comes last. b) Te reo became an official language in New Zealand in … c) The Sámi parliament in Norway opened in …", "a) <name> b) <1987> c) <1989>"),
        O(2, "Rewrite these in a more respectful and correct way.\n\na) The Māori were a people in New Zealand. b) The Sámi people used to have their own language. c) All Indigenous people live close to nature.", "a) <Māori **are** the Indigenous people of New Zealand.> b) <The Sámi **have** several languages of their own.> c) <**Some** Indigenous people live close to nature, and others live in cities.> Det finnes flere samiske språk, for eksempel nordsamisk, lulesamisk og sørsamisk."),
        O(3, "Use the two timelines. Write four sentences in English that compare New Zealand and Norway. Use <in both countries, while, long after> and <at almost the same time>.", "For eksempel: <In both countries, children were taught in the majority language. In New Zealand, English schools came in 1867, while Norwegian schools became strict in 1898. Te reo became official in 1987, and at almost the same time, in 1989, the Sámi parliament opened. Norway's parliament apologised in 2024, long after the policy ended.>"),
        O(4, "“Nobody decides to forget it. People decide to protect their children.” Explain what Hine means. Do you know of other things that disappear in the same way: a dialect, a recipe, a name?", "Åpent. For eksempel: <She means that parents stopped using the language out of love, not because they didn't care. In my family it was the dialect. My grandfather was laughed at in the city, so he spoke differently to my mother. She has only a few of his words left, and I have two.>"),
        W(5, "Introduce the place you come from in 80–100 words of ordinary English, without saying your own name until the last sentence. Then find out who lived there first, and add two sentences about it. Say where you found it.", "<There is a mountain that looks like a sleeping dog, and everybody uses it to tell the weather. Under it there is a river that we aren't allowed to swim in, and where everybody has learned to swim. The people here say little, but they come with a shovel before you have asked. In winter the sun is away for seven weeks, and nobody is quite themselves until it comes back over the ear of the dog. My family have fished here for four generations. According to the local museum, people have lived here for thousands of years, and there are old Sámi names for both the mountain and the river. On the new road sign you can see both. My name is Kasper.>")
      ] },
      { navn: "Words that travelled", ferd: ["e8-ordreise"], antall: [1, 1, 1, 1, 1], inn: [
        "Båndet reiste nesten sytti tusen kilometer. Ordene på det har reist lenger.",
        Les("The woman who didn't sell eggs", "A true story from the 1400s, retold", `Around 1490, the printer William Caxton told a story about how hard English was to print. Nobody agreed on what English was.

        Some merchants were sailing down the Thames, but there was no wind. So they went ashore in Kent, and one of them knocked on a door and asked for something to eat. He especially asked for *eggs*.

        The good woman answered that she couldn't speak French.

        The merchant got angry. He couldn't speak French either! He only wanted eggs, and she didn't understand him. In the end, another man said that they would like some *eyren*. Then she said that she understood him very well.

        Both words were English. *Eyren* was the old word in the south. *Egg* had come to the north with the Vikings. “What should a man write these days,” Caxton asked, “eggs or eyren?”

        We know who won.`, "printer = boktrykker; merchant = kjøpmann; ashore = i land; knock = banke på; especially = spesielt; good woman = kona i huset; either = heller (ikke); in the end = til slutt"),
        "### Engelsk og norsk er i slekt\n\nEngelsk, norsk og tysk stammer fra samme språk for lenge siden. Derfor ligner de eldste og vanligste ordene på hverandre, slik tabellen viser.",
        { tab: [["Engelsk", "Norsk", "Tysk"], ["<night>", "natt", "Nacht"], ["<milk>", "melk", "Milch"], ["<bread>", "brød", "Brot"], ["<house>", "hus", "Haus"], ["<drink, drank, drunk>", "drikke, drakk, drukket", "trinken, trank, getrunken"]] },
        "Så kom vikingene og ga engelsk en ny ladning norrøne ord. Mange av dem brukes hver dag uten at noen tenker over det: <**they, egg, knife, husband, leg, wrong, ugly**>. <**Window**> var *vindauga*, vindøyet. <**Sky**> var *ský*, som betydde sky. Engelskmennene løftet blikket litt og lot det bety hele himmelen.\n\nVokabularet på veggen i butikken er også fullt av slike reiser. <Flit> er norrønt *flytja*, å flytte. <Dreich> er i slekt med norrønt *drjúgr*, som er blitt til vårt «drøy».",
        "**Slik bruker du slektskapet:** Møter du et ukjent ord, spør om det ligner på noe du kan. <Bairn> er skotsk og nordengelsk for *barn*. <Dale> er en *dal*. <To gape> er å *gape*. Sett så betydningen inn i setningen. Passer den, har du trolig rett. Skurrer det, slå opp.",
        { f: koffert(), t: "Ord som er blitt med hjem til engelsk fra andre språk." },
        "### Den andre veien\n\nNå går trafikken mest mot oss. Noen ord har vært her så lenge at de har fått norsk drakt: <strike> ble *streik*, <tough> ble *tøff*, <cakes> ble *kjeks*, og <google> ble *å google, googlet*. Vi har sendt tilbake <fjord, ski, slalom> og <krill>.\n\nPass på ordene som bare *ser* engelske ut. Tabellen viser fire som ikke virker i England.",
        { tab: [["Norsk", "Engelsk"], ["smoking", "<a dinner jacket>, i USA <a tuxedo>"], ["dress", "<a suit>"], ["babycall", "<a baby monitor>"], ["overhead", "<an overhead projector>"]], t: "<Smoking> betyr røyking, og <a dress> er en kjole." },
        Feil("<He was wearing a black smoking and she had a dress.>", "<He was wearing a black **dinner jacket**, and she was wearing a **suit**.>\n\nHvis du mener at hun hadde kjole, er <a dress> riktig. Poenget er å sjekke at ordet betyr det samme på begge sider av havet."),
        Regel("Gamle hverdagsord er ofte i slekt: <night – natt>.\n\nFra norrønt: <they, egg, sky, window, knife>.\n\nSer engelsk ut, men er ikke det: smoking, dress, babycall.")
      ], oppg: [
        O(1, "Which Norwegian words are related to these?\n\na) a stone b) a hound c) to bake d) a stool e) to wash f) a knee", "a) stein b) hund c) bake d) stol e) vaske f) kne"),
        O(2, "What do you say in English?\n\na) Han kom i smoking. b) Jeg kjøpte en grå dress. c) Babycallen virker ikke. d) Hun hadde på seg en rød kjole.", "a) <He came in a dinner jacket.> (USA: <a tuxedo>) b) <I bought a grey suit.> c) <The baby monitor isn't working.> d) <She was wearing a red dress.>"),
        O(3, "<Hound> means “jakthund”, and <a stool> is a “krakk”, not a “stol”. The words are related to Norwegian words, but the meaning has moved. Can you explain how that might happen? Find one more example.", "For eksempel: <English got a new word for the general thing (“dog”, “chair”), and the old word kept a narrower meaning. Another example is “deer”, which is related to «dyr». In English it means only “hjort”.> Også: <sky> / sky, <starve> / tysk «sterben» (dø)."),
        O(4, "Caxton asked if he should write “eggs” or “eyren”. What would he ask about Norwegian or English today? Choose a pair of words and argue for one of them.", "Åpent. For eksempel: <Should I write “snacks” or “småmat”? I would choose “småmat”, because everybody understands it, and it sounds like something you can eat. On the other hand, nobody says it at a party, so maybe Caxton would have printed “snacks”.>"),
        W(5, "Be a word detective. Choose one English word you like. Find out where it comes from, when it came into English and whether it has changed its meaning. Use a dictionary with word history, say which one, and write 100 words.", "<My word is “shampoo”. According to Merriam-Webster's dictionary, it comes from Hindi and Urdu, from a verb that means “press” or “massage”. When the word came to English, it had nothing to do with hair. A shampoo was a massage. It wasn't until the middle of the 1800s that people began to use it for washing their hair, probably because you massage your head when you do it. I like that the word travelled from the shoulders to the head. When it reached Norway, it became “sjampo”, with a “sj” that looks as if it had always lived here. I have used it twice a week all my life without knowing that I was speaking Hindi.>")
      ] },
      { navn: "Songs without passports", ferd: ["e8-kultur"], antall: [1, 1, 1, 1, 1], inn: [
        "«<Songs don't need a passport>,» sa bestemoren til Zain. Her er en som har reist mer enn de fleste. Mange kan melodien uten å vite hva ordene betyr. Det gjelder også dem som synger den.",
        Les("Auld Lang Syne", "Robert Burns, 1788. Three of the verses, with the chorus", `Should auld acquaintance be forgot,
        And never brought to mind?
        Should auld acquaintance be forgot,
        And auld lang syne?

        *For auld lang syne, my jo,*
        *For auld lang syne,*
        *We'll tak a cup o' kindness yet,*
        *For auld lang syne.*

        We twa hae run about the braes,
        And pou'd the gowans fine;
        But we've wander'd mony a weary fit,
        Sin' auld lang syne.

        We twa hae paidl'd in the burn,
        Frae morning sun till dine;
        But seas between us braid hae roar'd
        Sin' auld lang syne.`, "auld = old; acquaintance = bekjentskap, venner; bring to mind = minnes; auld lang syne = for lenge siden; jo = kjære; tak a cup o' kindness = skåle for vennskapet; twa hae = two have; braes = bakker; pou'd the gowans = plukket prestekrager; mony a weary fit = many a tired foot; paidl'd in the burn = vasset i bekken; frae … till dine = fra … til middag; braid = broad, brede; roar = bruse", { dikt: 1, bred: true }),
        { f: ringen(), t: "<Hogmanay> er skotsk nyttårsaften. I Skottland krysser man gjerne armene først i det siste verset." },
        "Språket er **skotsk** (<Scots>), som er i nær slekt med engelsk. To venner lekte sammen som barn. De løp i bakkene og vasset i bekken. Siden har brede hav bruset mellom dem. Skal vi glemme hverandre? Nei, vi tar en skål.\n\nBurns sendte sangen til en venn i 1788. Senere skrev han at han hadde den etter en gammel mann som sang. Hvor mye som er Burns og hvor mye som er eldre, vet ingen helt. Teksten og melodien vi kjenner, ble trykt sammen først i 1799, etter at han var død. Nå brukes den ved avskjeder over hele verden. I Japan har den fått en egen tekst om lyset fra ildfluer, og den spilles når skoleelever går ut for siste gang.",
        "### Ordene du trenger",
        { tab: [["Om", "Ord"], ["musikk", "<lyrics, verse, chorus, tune, beat, genre>"], ["film og serier", "<plot, scene, setting, director, soundtrack, subtitles>"], ["spill", "<player, level, controls, graphics, storyline>"], ["bøker", "<novel, chapter, character, author>"], ["ros", "<gripping, original, moving, well worth seeing>"], ["kritikk", "<predictable, slow, it dragged on, it fell flat>"]] },
        "### Snakk så andre får lyst\n\nSkal du vise fram noe du liker, trenger du ikke fortelle alt. Du trenger fire ting og ett minutt:\n\n1. **Hva det er:** <It's a game about a postman on an island.>\n2. **Hva det handler om, uten slutten:** <Every day he has to choose which letters to deliver.>\n3. **Ett konkret øyeblikk:** <There's a scene where he sits outside a house for ten minutes with a letter in his hand.>\n4. **Hva det gjorde med deg, og hvorfor:** <I'd never thought about what it costs to bring bad news.>\n\nPunkt tre er det viktigste. <It was cool> er et tomt ord. En mann som sitter utenfor et hus med et brev, ser alle for seg.",
        "### Hvor kommer det fra?\n\nSpør også hvem som har laget det, og når. **Hip-hop** begynte på fester i Bronx i New York i 1973, blant unge med lite penger og to platespillere. **Reggae** vokste fram på Jamaica på slutten av 1960-tallet. **Blues** ble skapt av svarte amerikanere i sørstatene. Kjenner du historien, hører du mer. Du ser også når noen låner et uttrykk uten å si hvor de har det fra.",
        Feil("<It was a very action film. It handled about a bank.>", "<It was an **action film**. It was **about** a bank robbery.>\n\n- «handler om» = <**is about**>. <Handle> betyr håndtere.\n- <I **saw** a film>, <I **watched** a series>, ikke <I looked at>.\n- Røp ikke slutten. Skriv <I won't tell you how it ends> i stedet."),
        Regel("Hva er det, hva handler det om, ett øyeblikk, hva gjorde det med deg?\n\n«Handler om» = <is about>.\n\nHvem laget det, når og hvor?")
      ], oppg: [
        O(1, "Which words belong to music, film or games? Some fit more than one.\n\nchorus, plot, level, lyrics, director, controls, soundtrack, verse", "Musikk: <chorus, lyrics, verse> (også <soundtrack>). Film: <plot, director, soundtrack>. Spill: <level, controls>, og gjerne <plot> og <soundtrack>. <Verse> og <plot> kan også brukes om dikt og bøker."),
        O(2, "Write these lines from the song in modern English.\n\na) <We twa hae run about the braes> b) <But seas between us braid hae roar'd> c) <Sin' auld lang syne>", "For eksempel: a) <The two of us have run about the hills.> b) <But broad seas have roared between us.> c) <Since long, long ago. / Since the old days.>"),
        O(3, "Is it praise, criticism or just information?\n\na) The film is two hours long. b) The last scene fell flat. c) The soundtrack is haunting. d) You can guess the ending after five minutes. e) It was made in Ireland.", "a) <information> b) <criticism> c) <praise> d) <criticism> e) <information>"),
        O(4, "Why do you think people all over the world sing a song that they don't fully understand? Use “Auld Lang Syne” and one other example.", "For eksempel: <The tune does a lot of the work, and so does the situation. When everybody holds hands at midnight, you know what the song means even if you don't know what “gowans” are. It is the same with songs in Korean or Spanish. People sing along because of the rhythm and the company, and sometimes they look up the words later.>"),
        W(5, "Present a song, film, series, game or book in English in one minute. Write it first (120–140 words), with the four points above and one sentence about who made it. Then practise without the paper.", "<I want to tell you about a series that is only six episodes long. It's about two sisters who inherit a cinema that nobody goes to. The older one wants to sell it. The younger one goes on showing films every night, to an empty room. In the third episode, the older sister sits down at the back without saying anything, and the camera stays on her face for a whole minute while she watches a comedy. You hear the jokes, but you only see her. I have never seen anybody lose an argument so quietly. It was made by a small team in Wales, and you can hear both Welsh and English in it. I don't usually like slow series. This one made me ring my brother. I won't tell you what happens to the cinema.>")
      ] },
      { navn: "Rewind: Two up, left", inn: [
        Les("Two up, left", "Synne's story, part 11. Saturday 12 June", `I'm going home to Florø in two weeks. We had found five of the seven voices. We still had no nurse, and no girl in the rain.

        Then Hine sent us a photo of a page from her old diary. She had copied the address before she posted the tape. But water had got into the book, and only three words were left: *two up, left*.

        *I thought it was a dance*, she wrote.

        “It's an address,” said Ailsa. “Second floor, the door on the left. My aunt lives three up, right.”

        Zain pulled out box seven and turned it round. *KERR 1/1*. First floor, the first door on the left. He looked up at the ceiling. “She lived right above him,” he said. “He was the radio under the floor.”

        The bell clicked. Three slow notes and a cough.

        “Morning, Abba,” said Mr Rennie.

        I turned round so that I could see his face. “Mr Rennie,” I said, “did you carry the post to Mr Kerr's house in 1987? Who lived two up, left?”

        He didn't even have to think. “That was the McPhees. They flitted in '88, in the rain, with a piano. Then I got a new round, and there they were again.” He nodded towards the other end of the shop. “But what are you asking me for? Ask Wireless.”

        Nobody said anything.

        Moira was up on the ladder with her back to us, changing a light bulb. She was wearing one green sock and one with snowmen on it.

        I had heard him say it every Saturday since February. I had even written it down.`, "diary = dagbok; copy = skrive av; ceiling = tak (inni); nod = nikke; towards = mot; ladder = stige; light bulb = lyspære; snowman (snowmen) = snømann"),
        { f: skiltet(), t: "<Back in 5 minutes.> Skiltet har hengt på døra hele tiden." },
        Spm("Stop the tape. Do this before you read on.", ["What has Synne just understood?", "<That Moira is Voice 1, the girl in the rain.>"], ["Go back and find at least three clues. Where were they?", "<Moira is fifty-three, and the girl was fourteen in 1987 and “as old as hip-hop”. Moira keeps the hip-hop records for herself. Mr Rennie calls her Wireless, just as the girl's gran did. She says that “dreich” is hers. She taught Synne that word. She misses rain on a window. The umbrella on the sign is the same as the one on the paper card. Her surname, McPhee, is in her e-mail, and she once told a customer that her family flitted in '88, in the rain, with a piano.>"], ["Moira asked about the tape several times. What did the three friends answer? Why, do you think?", "Åpent. For eksempel: <They said that it was “just sound” and “hard to explain”. They thought that a tape couldn't interest somebody who is deaf, and they were a bit embarrassed. They decided for her instead of asking her.>"]),
        Les("Thirty-eight minutes", "Synne's story, part 12. The same day", `I printed it. All seven tracks, eleven pages. It was the only thing I could think of. We had written every word down in the winter, for the school newspaper. We had shown it to everybody except one person.

        I waited until she had come down the ladder and could see my face.

        “Moira,” I said, “we've got something that belongs to you. I should have shown you in January. It wasn't hard to explain. It was only hard to begin.”

        She sat down on the box of towels and read. *Is it on? The wee red light's on. Right.* She held one finger under the line, and her lips moved a little.

        “Two million umbrellas,” she said. “I'd forgotten that.”

        “Did you know?” said Zain.

        “I wondered. A tape from my old street, and *dreich* at the top of your list. I'm deaf. I'm not daft.”

        “Why didn't you say anything?”

        “I asked,” said Moira. “You said it was just sound.” She wasn't angry, and that was the worst part. “People often decide for me what I'm not missing.”

        “I'm sorry,” I said. There are three kinds of *sorry*. I meant two of them.

        She read all of it. She laughed at the tin whistle, and at the roof she put her hand over her mouth. Then she went back to one line and read it again. *We all started talking to you, you know.*

        “I waited for that tape for two years,” she said. “I thought that nobody had liked it.”

        Zain had put the picture of the two sides on the screen, so that she could *see* the voices. She looked at it for a while. Then she pointed. “And what's that wee bump?”

        Far out to the right on Side A, the flat line wasn't flat.

        “That's …” said Zain. He went white, and then red. “We only listened for ten minutes.”

        He wound the tape forward to thirty-eight minutes and pressed PLAY. He typed while it was playing, and all four of us read it at the same time.`, "belong to = tilhøre; lip = leppe; daft = dum; missing = gå glipp av; bump = kul, ujevnhet; go white = bli hvit; wind forward (wound) = spole fram; type = skrive på tastatur"),
        Les("Side A, 38:00", "A man's voice. April 1989", `This is for the McPhee lassie, two up, left. I don't know if this thing's on.

        The postie brought a parcel for you, all the way from New Zealand. But you'd flitted, and he was new and didn't know where to. So I said that I'd keep it for you.

        I'm the one with the radio. The football. You heard me through the floor, so I thought it was only fair if I heard you. I wasn't going to listen to all of it. Then I listened to all of it. Twice.

        I've never been further than Rothesay. And now I've been everywhere. I've sat on a roof in Bombay. I've seen ice on the equator.

        They're all asking for you, hen. You should know that. You asked a question, and the whole world picked up the phone.

        I'll keep the tape in the player, so I know where it is. Somebody will come for it.

        You were right about the rain, by the way. It's still on.`, "lassie = jente (skotsk); postie = postbud; only fair = bare rett og rimelig; further = lenger; Rothesay = badeby på øya Bute, ikke langt fra Glasgow; hen = kjære deg (skotsk); by the way = forresten"),
        Les("Side A, 40:00", "Moira McPhee, Glasgow. 12 June 2027", `Is it on? They're nodding. The wee red light's on. Right.

        Hello, all of you. I'm sorry I'm late.

        What can I hear? Nothing. But I've got my feet flat on the floor, and I can feel the train. It's still going round.

        I can see three people who say that they've got dust in their eyes.

        Mr Kerr, you hit the ceiling with a broom every time I played a record. I thought you hated me. Thank you for keeping the post.

        Voice 2, we're still looking for you. Voice 3, I'd still like to know what was for lunch. Voice 4: *uff da*. Voice 5, I hope the roof is still on. Voice 6, I needed that word more than you know. Voice 7, my feet know what to do here.

        My new word is *flit*. It means to move house. It's also what a bird does, or a voice.

        And now I'm going to break two of my own rules. My name is Moira McPhee, and I'm in Glasgow.

        There are three minutes left on the other side. They aren't mine. Give them to somebody who thinks that nobody is listening.

        Say something.`, "nod = nikke; dust = støv; broom = kost /bruum/; hate = hate; move house = flytte; break a rule = bryte en regel"),
        { f: rute(7), t: "Seks etapper ut og én lang hjem: omtrent 70 000 kilometer. Det er mer enn halvannen gang rundt jorda." },
        { f: epost({ fra: "A. Nolan", til: "The school newspaper, Glasgow", dato: "21 June", emne: "The stairs", tekst: `Dear all,

        A friend sent me your article. I believe that I'm the one on the stairs.

        My brother still plays. It still doesn't sound better anywhere.

        Am I too late to answer?

        Aoife Nolan` }) },
        { f: ferdig(), t: "Side B, førti år etter." },
        "### Hva de hadde glemt\n\nDe tre vennene var snille hele tiden. De gjorde bare én feil, og de gjorde den igjen og igjen: De bestemte for Moira hva hun ikke hadde bruk for. Det skjer lett, og det er sjelden vondt ment. Slik unngår du det når noen i samtalen er døv eller hører dårlig:\n\n- Stå slik at ansiktet ditt synes, og snakk vanlig. Ikke rop.\n- Skriv det ned. Slå på teksting på videoer, og lag en utskrift av opptak.\n- Si aldri <never mind> eller «det var ikke noe viktig». Det er den andre som avgjør det.\n- Spør: <What works best for you?>\n\nMoira ble døv som nittenåring, og hun snakker og leser på leppene. Mange andre døve har **tegnspråk** som førstespråk. Britisk tegnspråk, <BSL>, er et eget språk med egen grammatikk, og det er et helt annet enn det norske. Det engelske ordet er <**deaf**>, og det er et greit ord å bruke.",
        "**Sluttoppgave:** Det er tre minutter igjen på Side B.",
        { f: siste(), t: "<Four rules: don't say your name, don't say where you are, say what you can hear, and teach us one word.>" }
      ], oppg: [
        O(1, "Test deg selv. Who said it: Moira, Synne, Mr Kerr or Mr Rennie?\n\na) “I've never been further than Rothesay.” b) “Ask Wireless.” c) “I'm deaf. I'm not daft.” d) “It was only hard to begin.”", "a) <Mr Kerr> b) <Mr Rennie> c) <Moira> d) <Synne>"),
        O(2, "Put the events in the right order, from 1987 to 2027.\n\na) Mr Kerr records a message. b) Moira becomes deaf. c) Moira's family flits. d) Moira records Track 1. e) Synne hears “Morning, Wireless” for the first time.", "<d (November 1987), c (1988), a (April 1989), b (when she was nineteen, about 1992), e (February 2027)>"),
        O(3, "“There are three kinds of <sorry>. I meant two of them.” Which two? Explain.", "<The apology (“it was my fault, I should have told you”) and the sympathy (“I can see that it's hard: you waited for two years and thought that nobody had answered”). She doesn't mean “say it again”.>"),
        O(3, "Find and correct the mistakes. There is one in each sentence.\n\na) The film handles about a girl with a radio. b) Edinburgh is the capital of England. c) The Māori was the first people in New Zealand. d) My uncle bought a new black smoking.", "a) <The film **is about** a girl with a radio.> b) <Edinburgh is the capital of **Scotland**.> c) <The Māori **were** the first people in New Zealand.> Folket er flertall. Handler setningen om i dag, skriver du <Māori are the Indigenous people of New Zealand>. d) <My uncle bought a new black **dinner jacket**.> (USA: <tuxedo>)"),
        O(3, "The seven voices gave us seven words. Explain four of them in English, without using a dictionary and without translating.\n\ndreich, banjaxed, prepone, uff da, likkle more, pole, tūrangawaewae", "For eksempel: <**Dreich** is what you call the weather when it's grey, wet and cold and won't stop. If something is **banjaxed**, it's completely broken. To **prepone** something is to move it to an earlier time. You say **uff da** when something is heavy, sad or a bit too much. **Likkle more** means goodbye, but only until next time. You say **pole** to somebody who is having a hard time. Your **tūrangawaewae** is a place where you belong and have the right to stand.>"),
        O(4, "Look back at how Synne writes in the first part of the story and in the last. What has she learned, about English and about people? Use two quotations.", "For eksempel: <In the first part she hears Ailsa say “It's only sound”, and writes it down without a comment. She knows that you have to turn your face towards Moira, but in February she talks to the wall. In part 11 she writes: “I turned round so that I could see his face.” Now she does it without thinking. Her English has also changed. In February she said “In Norway go we out”. In June she uses easy words, and they are the right ones: “I should have shown you in January.”>"),
        O(4, "Was it wrong of Mr Kerr to listen to a tape that wasn't his? Discuss, with one argument for and one against.", "Åpent. For eksempel: <It was private post, and he opened it without asking. On the other hand, he couldn't find her, he kept the tape safe for more than thirty years, and he told her honestly what he had done. If he hadn't listened, she would never have got his message.>"),
        W(5, "Record or write Track 8. You have three minutes at most (200–300 words). Follow the four rules. Let somebody who hasn't read this book guess where you are.", "<Is it on? Right. Hello, all of you. I'm late too. What can I hear? A boat that has been about to start for ten minutes. My mother, who is telling the boat what she thinks of it. Snow falling off a roof. That's a big, soft sound, like a cow sitting down. And a bell on a sheep that shouldn't be there. Yesterday I wasn't going to say anything. I thought that nothing happens here. Then I sat on the steps for twenty minutes with my mouth shut, and it turned out that it never stops. I'm going to give you a word. It's “døgn”. English doesn't have it, and I don't understand how you manage. It's a day and a night together, twenty-four hours, sold as one. The shop is open all of it. My sister once cried for a whole one. In June it's light all through it, and in December it isn't, and we still call both of them the same. Voice 1, I read your side. I'm glad that they asked you in the end. There's somebody in my class whom nobody asks. I think I'll start with the easiest word I know. The boat has started now. Can you hear it? There's a little bit of tape left. I'm not going to fill it. I'm just going to leave it running, so that you can hear what it sounds like when I'm listening.>")
      ] }
    ],
    sam: [
      "**Engelsk** er offisielt i rundt seksti land. De fleste som snakker det, har et annet førstespråk.",
      "**UK** = England, Scotland, Wales og Northern Ireland. <Some, many, most>, ikke <all>.",
      "**Urfolk:** Skriv i presens, og bruk navnet folket selv bruker. Maorier og samer har møtt samme slags press og arbeider begge for å ta språket tilbake.",
      "**Ord i slekt:** <night – natt>. Fra norrønt: <they, egg, sky, window>.",
      "**Ser engelsk ut, men er det ikke:** smoking, dress, babycall.",
      "**Kultur:** hva det er, hva det handler om, ett øyeblikk, hva det gjorde med deg. «Handler om» = <is about>.",
      "**Spør**, i stedet for å bestemme for andre: <What works best for you?>"
    ], samf: hoyt(["What is the difference between the UK, Great Britain and England?", "Name three countries where English is official, but not the first language of most people.", "What do the stories of Māori and the Sámi have in common? What is different?", "Which four things should you say when you present a film or a song?", "Explain three words that sound English, but don't work in England.", "Which word from the tape would you like to keep? Why?"]) }
  ]);
}];
