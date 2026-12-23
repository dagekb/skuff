/* Engelsk 1, kapittel 5: beskjeder, følelser og leker */
{
BOKER["engelsk-1"].mer = [...(BOKER["engelsk-1"].mer || []), () => {
  const { fig, bg, G, sol, sky, person, selma, joe, ruby, biscuit, si, tom, bilde, P, C, R, E, TX, EM, S, HV, lite, serie, kort, samtale, prat, fet, lytt, O, pic, rader, ring, strek, tilhoyre, velgOrd, hull, skrivelinjer, strekTil, ark, linje, jaNei, GJOR, F0, b, nr, hvem, hus, note, fart, bredde, tre } = BOKER["engelsk-1"].verktoy();
  const inne = (w, h) => bg(w, h, "#fdf0d5", "#d9b183", h * .72), ute = (w, h) => bg(w, h, "#cdeaf7", "#a5d68b", h * .62);
  // Dansekort: gjøreord på rad med pil mellom
  const dans = l => ark(1000, 200, l.map((w, i) => { const d = 1000 / l.length; return R(i * d + 6, 6, d - 26, 188, HV, 14, 2.2) + bilde(i * d + d / 2 - 8, 100, "e_" + w, 1.7) + (i < l.length - 1 ? TX((i + 1) * d - 8, 112, "›", { s: 44, f: "#b0245f" }) : ""); }).join(""));
  // Skilt som sier at noe ikke er lov
  const forbud = p => () => C(0, 0, 45, HV, 0) + bilde(0, 0, pic(p), .62) + `<circle r="42" fill="none" stroke="#e2392c" stroke-width="8"/><path d="M-30 -30L30 30" stroke="#e2392c" stroke-width="8"/>`;
  // Ulven med ryggen til, og barna som sniker seg
  const ulv = fig(1000, 400, ute(1000, 400) + EM(850, 250, "🐺", 130) + ["ruby", "omar", "leo"].map((n, i) => G(120 + i * 150, 374, 1.05, hvem(n, { munn: i ? "smil" : "ler", to: true, ...(n === "leo" ? { h: [40, -90] } : {}) }))).join("") + si(230, 20, "What's the time,\nMr Wolf?", { s: 30, til: [-60, 46] }) + si(820, 40, "It's three o'clock!", { s: 30, til: [20, 50] }), "Barna spør ulven hva klokka er", 900);

  return fet([
  /* ================= 5 ================= */
  { navn: "Simon says jump!", f: fig(1000, 520, inne(1000, 520) + R(60, 60, 200, 150, "#8d98ab", 8) + [...Array(12)].map((_, i) => `<path d="M${76 + (i * 53) % 170} ${72 + (i * 37) % 100}l-7 20" stroke="#cfe6f7" stroke-width="4"/>`).join("") + P("M160 60V210M60 135H260", "none", 5) + G(330, 490, 1.15, GJOR.jump()) + G(500, 490, 1.15, GJOR.clap()) + G(670, 490, 1.1, GJOR["turn around"]()) + G(860, 490, 1.15, ruby({ munn: "ler", to: true, h: [48, -140] })) + G(140, 490, 1.2, biscuit({ munn: "ler" })) + si(800, 36, "Simon says jump!", { s: 38, til: [40, 100] }), "Barna leker Simon says inne mens det stormer ute"),
    laer: ["å forstå og gi beskjeder på engelsk", "å si hvordan du har det, og be om det du trenger", "leker som barn leker i Storbritannia"],
    inn: ["Stormen varer i tre dager. Ingen båter går, og ingen vil ut. Fem barn, en sel og en hund er stuet sammen i gymsalen på skolen.\n\n«{en:Let's play!}» sier Ruby."],
    del: [
      { navn: "Biscuit kan triks", ferd: ["e1-instruks"], antall: 0,
        inn: [
          "Ruby viser hva Biscuit kan. «{en:Sit!}» sier hun. Biscuit setter seg. «{en:Roll over!}» Biscuit ruller rundt. «{en:Jump!}» Biscuit hopper høyt.\n\nDa får Leo en idé. «{en:Jump, Una!}» roper han. Og Una hopper!",
          { f: kort("jump clap wave run walk stop sit_down stand_up") },
          { navn: "Ett ord er nok", regel: "Når du gir en beskjed, sier du bare ordet: {en:Jump! Stop! Sit down!}\n\nVil du være høflig, legger du til {en:please}: {en:Sit down, please.}\n\nSkal noen la være, sier du {en:don't}: {en:Don't run!} Ikke løp!" },
          { f: kort("turn_around dance climb kick sleep swim read sing") },
          { feil: "Noen tror at {en:spring} betyr å springe.", rett: "{en:Spring} er våren. Å springe heter {en:run}." },
          { navn: "Simon says", gjor: "På norsk heter leken «Kongen befaler».\n\n1. Én er Simon. Simon sier: {en:Simon says clap your hands!} Da gjør alle det.\n2. Sier Simon bare {en:Clap your hands!}, skal alle stå **stille**. Simon sa jo ikke {en:Simon says}!\n3. Den som lar seg lure, er Simon neste gang.\n\nPrøv {en:touch your nose, touch your toes, jump, turn around} og {en:sit down}." },
          "### Først og så\n\nNoen beskjeder har to deler. Da må du lytte til hele før du begynner.",
          { eks: "{en:First clap, then jump.} Hva gjør du først?", los: "{en:First} betyr først. {en:Then} betyr så.\n\nFørst klapper du. Så hopper du." },
          "### En sang du kanskje kan\n\nHør på melodien. Den likner på «Så går vi rundt om en enebærbusk»! Hold hender, gå i ring, og gjør det sangen sier.",
          { les: "Here we go round the mulberry bush", tekst: "{en:Here we go round the mulberry bush,}\n{en:the mulberry bush, the mulberry bush.}\n{en:Here we go round the mulberry bush}\n{en:on a cold and frosty morning.}\n\n{en:This is the way we wash our hands,}\n{en:wash our hands, wash our hands.}\n{en:This is the way we wash our hands}\n{en:on a cold and frosty morning.}", av: "Gammel engelsk sanglek", dikt: true },
          "Lag flere vers: {en:brush our teeth} (pusse tenner), {en:comb our hair} (gre håret) eller {en:put on our boots}.",
          { navn: "Til den voksne: gjør det med", visste: "Barnet lærer gjøreord raskest når det gjør dem. Gi gjerne vanlige beskjeder på engelsk i løpet av dagen: {en:Wash your hands, please. Put on your shoes. Open the door.} I {en:walk} hører vi ikke l-en, og i {en:climb} hører vi ikke b-en." }
        ],
        oppg: [
          O(1, lytt("Lytt, og gjør det med kroppen. Sett så ring rundt bildet.", "One. Clap!", "Two. Sit down!", "Three. Sleep!"), ring([["dance", "clap", "kick"], ["sit down", "stand up", "jump"], ["run", "swim", "sleep"]], { h: 128 }), "1: den som klapper. 2: den som sitter. 3: den som sover."),
          O(1, "Finn ordet som passer. Trekk strek.", strek("jump swim read wave".split(" "), [2, 3, 1, 0]), "{en:Jump} er hopp, {en:swim} er svøm, {en:read} er les og {en:wave} er vink."),
          O(2, "Dansekort! Gjør det bildene viser, fra venstre til høyre. Si ordene høyt mens du danser.", dans(["clap", "jump", "turn around", "wave", "dance"]), "{en:Clap, jump, turn around, wave, dance!}"),
          O(2, lytt("Lytt, og tegn. Ta én beskjed om gangen.", "Draw a big sun.", "Draw a small house.", "Colour the house red.", "Draw a cat. Colour the cat orange."), fig(1000, 360, R(4, 4, 992, 352, HV, 16)), "Ei stor sol, et lite rødt hus og en oransje katt."),
          O(3, lytt("Hva kommer først? Lytt, og skriv 1, 2 og 3 i rutene.", "First eat, then read, then sleep."), rader(["sleep", "eat", "read"], { kol: 3, h: 230, s: 1.5 }), "Spise er 1, lese er 2 og sove er 3."),
          O(4, "Hører du {en:Simon says}? Den voksne leser. Sett ring rundt det du skal gjøre.\n\n1. {en:Simon says jump!}\n2. {en:Clap your hands!}\n3. {en:Simon says sit down!}\n4. {en:Stand up!}", ring([["jump", "stop"], ["clap", "stop"], ["sit down", "stop"], ["stand up", "stop"]], { h: 116 }), "1: hopp. 2: stå stille. 3: sett deg. 4: stå stille."),
          O(4, "Hva sier skiltet? Trekk strek.", tilhoyre([[forbud("run"), "Don't swim!"], [forbud("swim"), "Don't run!"], [forbud("eat"), "No dogs!"], [forbud("dog"), "Don't eat!"]].map(([f], i) => [f, ["Don't run!", "Don't swim!", "Don't eat!", "No dogs!"][i]]), [1, 3, 0, 2], { h: 112 }), "Løping: {en:Don't run!} Svømming: {en:Don't swim!} Spising: {en:Don't eat!} Hund: {en:No dogs!}"),
          O(5, "En voksen er robot! Skriv eller tegn fire beskjeder. Les dem høyt. Roboten gjør nøyaktig det du sier.", ark(1000, 330, [1, 2, 3, 4].map((n, i) => R(i * 250 + 6, 6, 238, 200, HV, 14) + nr(i * 250 + 34, 36, n) + linje(i * 250 + 20, 300, 210)).join("")), "For eksempel: {en:Stand up. Walk. Stop. Sing!}")
        ] },
      { navn: "Når du har det vondt", ferd: ["e1-behov"], antall: 0,
        inn: [
          "Den tredje dagen sitter Ruby alene ved vinduet. Hun leker ikke. Mira ser det. Hun setter seg ved siden av.",
          { f: samtale([["mira", "Are you OK, Ruby?", "Går det bra, Ruby?"], ["ruby", "No. I'm sad. I miss my mum.", "Nei. Jeg er lei meg. Jeg savner mamma."], ["mira", "Do you want a hug?", "Vil du ha en klem?"], ["ruby", "Yes, please.", "Ja takk."]]) },
          "De sitter der litt. Det trengs ikke så mange ord. Etterpå ringer de til Shetland sammen.",
          { f: kort("happy sad angry scared tired hungry thirsty cold hot ill", { kol: 5 }) },
          { navn: "Slik har jeg det", regel: "Si {en:I'm}, og så ordet: {en:I'm happy. I'm tired. I'm hungry.}\n\nSpør en venn: {en:Are you OK?} eller {en:How are you?}" },
          { feil: "Mange sier {en:I freeze} når de fryser.", rett: "Si {en:I'm cold}. {en:I freeze} betyr at du blir til is! Er du skikkelig kald, kan du si {en:I'm freezing!}" },
          { navn: "Hungry eller angry?", visste: "{en:Hungry} betyr sulten. {en:Angry} betyr sint. De høres nesten like ut, så lytt etter h-en. Pust på hånda når du sier {en:hungry}: da skal du kjenne luft. (Til den voksne: noen er begge deler. Det finnes et eget tulleord for det: {en:hangry}!)" },
          { navn: "Gjett følelsen", gjor: "Lag et ansikt og vis en følelse uten ord. De andre spør: {en:Are you angry? Are you scared?} Svar {en:Yes, I am!} eller {en:No, I'm not!}\n\nPrøv foran speilet også." },
          "### Be om det du trenger\n\nNår du vet hva du trenger, kan andre hjelpe deg.",
          { tab: [["Du sier", "Og så spør du"], ["{en:I'm thirsty.}", "{en:Can I have some water, please?}"], ["{en:I'm cold.}", "{en:Can I have my jacket, please?}"], ["{en:I'm tired.}", "{en:Can I go to bed, please?}"], ["{en:It's difficult.}", "{en:Can you help me, please?}"], ["{en:I need a wee.}", "{en:Can I go to the toilet, please?}"]], t: "{en:Difficult} er vanskelig, og {en:a wee} er å tisse." },
          { navn: "Det gjør vondt", regel: "Pek der det gjør vondt, og si {en:My … hurts}: {en:My tummy hurts. My tooth hurts. My knee hurts.}\n\n{en:Ouch!} Au!" },
          { f: prat([["una", "Ouch! My knee hurts.", { munn: "trist", v: [-22, -40], h: [20, -42] }], ["laerer", "Oh dear! Here's a plaster.", { munn: "smil", v: [-50, -100] }]], { s: 32 }), t: "{en:A plaster} er et plaster." },
          { snakk: "Hva hjelper når dere er lei dere? En klem, en tur, en bok, å være alene litt? Hvem kan du si fra til hvis noe er vondt? Du kan alltid si fra til en voksen du stoler på.", navn: "Snakk om det" }
        ],
        oppg: [
          O(1, lytt("Lytt, og sett ring rundt riktig ansikt.", "One. I'm happy.", "Two. I'm tired.", "Three. I'm scared."), ring([["sad", "happy", "angry"], ["tired", "hot", "thirsty"], ["cold", "ill", "scared"]], { h: 128 }), "1: det glade ansiktet. 2: det trøtte ansiktet. 3: det redde ansiktet."),
          O(1, "Hvordan har du det nå? Tegn ansiktet ditt i speilet, og si {en:I'm …}", fig(1000, 340, E(500, 170, 150, 162, HV, 5) + E(500, 170, 132, 144, "#f3fafd", 2)), "Alle svar er riktige."),
          O(2, "Tegn munn og øyne på ansiktene. Den voksne leser ordene.", ark(1000, 240, ["happy", "sad", "angry", "scared"].map((w, i) => C(125 + i * 250, 96, 82, HV, 3) + TX(125 + i * 250, 224, w, { s: 38 })).join("")), "Glad, lei seg, sint og redd."),
          O(2, "Hva trenger barnet? Trekk strek.", strekTil([["@e_hungry", "🩹"], ["@e_thirsty", "🥪"], ["@e_cold", "💧"], ["@e_tired", "🛏️"]].map(([p], i) => [p, ["🥪", "💧", "🧥", "🛏️"][i]]), [2, 3, 1, 0]), "Den som er sulten, trenger brødskiva. Den som er tørst, trenger vann. Den som fryser, trenger jakka. Den som er trøtt, trenger senga."),
          O(3, lytt("{en:Hungry} eller {en:angry}? Lytt godt, og sett ring.", "One. I'm hungry.", "Two. I'm angry.", "Three. I'm angry.", "Four. I'm hungry."), ring([["hungry", "angry"], ["hungry", "angry"], ["hungry", "angry"], ["hungry", "angry"]], { h: 92 }), "1: sulten. 2: sint. 3: sint. 4: sulten."),
          O(3, "Hvor gjør det vondt? Den voksne leser. Sett et rødt kryss på Leo.\n\n1. {en:My tummy hurts.}\n2. {en:My knee hurts.}\n3. {en:My head hurts.}", fig(1000, 340, G(500, 330, 1.75, person("leo", { munn: "trist", v: [-44, -66], h: [44, -66] }))), "Kryss på magen, på kneet og på hodet."),
          O(4, "Hva sier du? Den voksne leser. Sett ring.\n\n1. Du får ikke opp glidelåsen.\n2. Du må på do.\n3. Du fryser.", ring([["=Can you help me, please?", "=I'm hungry."], ["=Good night!", "=Can I go to the toilet, please?"], ["=I freeze.", "=I'm cold."]], { h: 92, s: 32 }), "1: {en:Can you help me, please?} 2: {en:Can I go to the toilet, please?} 3: {en:I'm cold.}"),
          O(4, "Skriv ordet som mangler. Velg {en:sad}, {en:hot} eller {en:tired}.", hull([["@e_sad", "I'm", 330, "."], ["@e_tired", "I'm", 330, "."], ["@e_hot", "I'm", 330, "."]], { h: 112 }), "{en:I'm sad. I'm tired. I'm hot.}"),
          O(5, "Tegn en gang du var veldig glad, eller veldig sint. Skriv én setning, og fortell om det.", fig(1000, 340, R(4, 4, 992, 332, HV, 16)) + hull([["I'm", 500, "."]], { h: 92 }), "For eksempel: {en:I'm happy.} Du kan fortelle resten på norsk.")
        ] },
      { navn: "Let's play!", ferd: [], km: "KM13333 KM13332 KM13337", antall: 0,
        inn: [
          "Endelig er stormen over! Skolegården er full av vanndammer. Alle løper ut.",
          { f: serie([(w, h) => ute(w, h) + G(w * .24, h - 16, .95, ruby({ munn: "ler", to: true, h: [44, -100] })) + G(w * .72, h - 16, .95, person("omar", { munn: "smil" })) + si(w * .66, 14, "Can I play too?", { s: 28, til: [16, 44] }), (w, h) => ute(w, h) + G(w * .28, h - 16, .95, ruby({ munn: "ler", to: true, h: [48, -130] })) + G(w * .75, h - 16, .95, person("omar", { munn: "ler" })) + si(w * .54, 14, "Yes! Let's play tag!", { s: 28, til: [-30, 26] }),
            (w, h) => ute(w, h) + G(w * .3, h - 16, .95, ruby({ munn: "ler", to: true, h: [62, -86] })) + G(w * .52, h - 16, .95, person("leo", { munn: "o" })) + si(w * .3, 14, "You're it!", { s: 28, til: [-4, 26] }), (w, h) => ute(w, h) + G(w * .2, h - 16, .92, GJOR.run()) + G(w * .62, h - 16, .92, person("leo", { munn: "ler", v: [-44, -120], h: [40, -100] })) + si(w * .62, 14, "I'm coming!", { s: 28, til: [4, 28] })], { kol: 2, h: 310 }) },
          "**1** Omar: {en:Can I play too?} Kan jeg være med?\n\n**2** Ruby: {en:Yes! Let's play tag!} Ja! La oss leke sisten!\n\n**3** Ruby: {en:You're it!} Du har den!\n\n**4** Leo: {en:I'm coming!} Jeg kommer!",
          { navn: "Let's …", regel: "{en:Let's} betyr «la oss» eller «nå skal vi»: {en:Let's play! Let's go! Let's dance!}\n\n{en:My turn!} Min tur! {en:Your turn!} Din tur!" },
          { feil: "Noen sier {en:My tour!} når de vil prøve.", rett: "Si {en:My turn!} Ordet {en:tour} betyr en reise." },
          "### Hvem skal begynne?\n\nHold fram begge knyttnevene. Én teller og dunker lett på dem etter tur. Den som blir truffet på {en:more}, tar bort den hånda. Den siste som har en hånd igjen, begynner.",
          { les: "One potato, two potato", tekst: "{en:One potato, two potato,}\n{en:three potato, four,}\n{en:five potato, six potato,}\n{en:seven potato, MORE!}", av: "Gammel telleregle", dikt: true },
          "Hører du at de sier {en:two potato} uten s? Det er bare i regla. Ellers heter det {en:two potatoes}.\n\n### Rock, paper, scissors",
          { rad: [{ f: lite("✊"), t: "{en:rock}" }, { f: lite("✋"), t: "{en:paper}" }, { f: lite("✌️"), t: "{en:scissors}" }], t: "Stein, papir og saks. Si {en:Rock, paper, scissors!} og vis hånda." },
          { f: ulv },
          { navn: "What's the time, Mr Wolf?", gjor: "1. Én er ulven og står med ryggen til.\n2. De andre roper: {en:What's the time, Mr Wolf?}\n3. Ulven svarer: {en:It's three o'clock!} Da går alle tre skritt fram. Ved {en:five o'clock} går de fem.\n4. Plutselig roper ulven: {en:It's dinner time!} (Middag!) og prøver å fange noen. Løp hjem!" },
          { navn: "Hide-and-seek", gjor: "Gjemsel på engelsk: Den som leter, lukker øynene og teller høyt til ti. Så kommer ropet: {en:Ready or not, here I come!} Når noen blir funnet: {en:I found you!}" },
          { visste: "Om høsten leker mange britiske barn med kastanjer på snor. Leken heter {en:conkers}. De slår på hverandres kastanjer til den ene går i stykker.", navn: "Conkers" },
          { navn: "Til den voksne: heiarop", visste: "Bruk korte rop når dere leker: {en:Well done!} (bra jobba), {en:Good try!} (godt forsøk), {en:Ready, steady, go!} (klar, ferdig, gå) og {en:Again!} (en gang til). De setter seg fort, for de betyr noe akkurat der og da." }
        ],
        oppg: [
          O(1, lytt("Lytt, og sett ring rundt det du hører.", "One. Rock!", "Two. Scissors!", "Three. Let's dance!"), ring([["✊", "✋", "✌️"], ["✋", "✌️", "✊"], ["sleep", "dance", "read"]], { h: 118 }), "1: stein. 2: saks. 3: den som danser."),
          O(2, "Hvem vinner? Sett ring rundt vinneren, og si {en:Rock wins! Paper wins! Scissors win!}", ring([["✊", "✌️"], ["✋", "✊"], ["✌️", "✋"]], { h: 112 }), "1: {en:Rock}, for steinen ødelegger saksa. 2: {en:Paper}, for papiret pakker inn steinen. 3: {en:Scissors}, for saksa klipper papiret."),
          O(2, lytt("Hvor mange skritt går du? Lytt til ulven, og skriv tallet.", "One. It's two o'clock.", "Two. It's five o'clock.", "Three. It's ten o'clock.", "Four. It's one o'clock."), ark(1000, 110, [1, 2, 3, 4].map((n, i) => nr(40 + i * 250, 54, n) + R(76 + i * 250, 10, 130, 88, HV, 12)).join("")), "1: 2 skritt. 2: 5 skritt. 3: 10 skritt. 4: 1 skritt."),
          O(3, "Hva sier du når …? Trekk strek.", tilhoyre([["… du vil være med?", "You're it!"], ["… det er din tur?", "Can I play too?"], ["… du tar noen i sisten?", "My turn!"]].map(([q], i) => [q, ["Can I play too?", "My turn!", "You're it!"][i]]), [2, 0, 1], { s: 34, b2: 630 }), "Du vil være med: {en:Can I play too?} Det er din tur: {en:My turn!} Du tar noen: {en:You're it!}"),
          O(4, "Gjemsel er rotet til. Skriv 1, 2, 3 og 4 i riktig rekkefølge.", fig(1000, 296, [["Ready or not,\nhere I come!", "mira", { munn: "ler" }], ["I found you!", "mira", { munn: "ler", h: [48, -100] }], ["Let's play\nhide-and-seek!", "leo", { munn: "ler" }], ["One, two,\nthree, four …", "mira", { oye: "lukket", v: [-12, -132], h: [12, -132] }]].map(([t, n, o], i) => R(i * 250 + 6, 6, 238, 284, "#eef7ea", 14) + si(i * 250 + 125, 18, t, { s: 25, til: [-10, 24] }) + G(i * 250 + 95, 278, .84, person(n, o)) + R(i * 250 + 176, 222, 58, 60, HV, 8)).join("")), "{en:Let's play} er 1. {en:One, two, three, four} er 2. {en:Ready or not} er 3. {en:I found you} er 4."),
          O(5, "Lær noen en lek på engelsk. Tegn leken, og skriv det dere roper.", fig(1000, 330, R(4, 4, 992, 322, HV, 16)) + skrivelinjer(1, .7), "For eksempel {en:Ready, steady, go!}")
        ] }
    ],
    sam: ["{en:Jump! Sit down, please. Don't run!} Slik gir du beskjeder.", "{en:First} betyr først, og {en:then} betyr så.", "{en:I'm sad. I'm cold. I'm hungry.} Slik sier du hvordan du har det.", "{en:Can you help me, please?} Slik ber du om hjelp.", "{en:Let's play! My turn! Can I play too?}"] }
  ]);
}];
}
