/* Norsk 6, kapittel 6: Gamle historier om vann. Tegnesakene og rammen er forklart øverst i norsk-6.js.
   Fossegrimen, Tor hos Utgard-Loke, Ekko, joiken, de samiske bokstavene og navneskikken i Lyngen og Kåfjord er kontrollert mot kilder. Lamins fortelling, sagnet fra Dunfoss og fabelen er skrevet til boka. */
{
const { TEPPE, GULL, NATT, PAPP, PAPIR, SOT, VANN, TRE, KANT, SERIF, p6, c6, e6, r6, g6, t6, ark6, ton6, glod6, klipp6, slump6, scene6, vegg6, O } = BOKER["norsk-6"].v;
const pinne = (x, y, h) => r6(x - 4, y, 8, h, PAPP);
// Øyet, munnen og øret som papirfigurer på pinner
const figurer = () => scene6(p6("M80 278V60H600V278Z", "#7a3b4e") + glod6(340, 170, 260, "#ffcf87", .8) + Array.from({ length: 16 }, (_, i) => p6(`M340 178L${rd(340 + 420 * Math.cos(i * Math.PI / 8))} ${rd(178 + 420 * Math.sin(i * Math.PI / 8))}`, "none", "#f2b880", 5, `opacity=".28"`)).join(""), { foran:
  pinne(196, 196, 90) + g6(196, 168, 1, p6("M-62 0Q0 -58 62 0Q0 58 -62 0Z", "#fff", KANT, 12) + p6("M-62 0Q0 -58 62 0Q0 58 -62 0Z", "#fff", SOT, 2.500) + c6(0, 0, 22, "#3b6d8c") + c6(0, 0, 10, SOT) + c6(7, -8, 5, "#fff") + p6("M-62 0Q0 -58 62 0Q0 -30 -62 0Z", "#d99b72", SOT, 2.500))
  + pinne(340, 206, 80) + g6(340, 180, 1, p6("M-54 0Q-26 -34 0 -20Q26 -34 54 0Q0 56 -54 0Z", "#c23f1c", KANT, 12) + p6("M-54 0Q-26 -34 0 -20Q26 -34 54 0Q0 56 -54 0Z", "#c9402f", SOT, 2.500) + p6("M-40 0Q0 -12 40 0Q0 28 -40 0Z", "#4a1020") + p6("M-30 -3Q0 -11 30 -3L26 4Q0 -3 -26 4Z", "#fff"))
  + pinne(484, 206, 80) + g6(484, 164, 1, (k => p6(k, "#e3ae86", KANT, 12) + p6(k, "#e3ae86", SOT, 2.500))("M-10 48Q-34 36 -30 6Q-38 -46 6 -52Q44 -50 38 -10Q34 12 18 22Q12 46 -10 48Z") + p6("M-14 6Q-24 -34 6 -38Q30 -36 24 -10Q18 6 6 8Q-6 14 0 28", "none", "#9b5f3f", 5) + p6("M2 -22Q14 -18 8 -4", "none", "#9b5f3f", 4)), alt: "Papirteater med tre store papirfigurer på pinner: et øye, en munn og et øre" });
const fugler = () => { const b = 640, h = 270, [d, f] = ton6(["#e4f1f6", "#bcdcec"]), S = (x, y, w, hh) => p6(`M${x} ${y}q${w * .1} ${-hh} ${w * .45} ${-hh}t${w * .55} ${hh}Z`, "#6f7480") + p6(`M${x + w * .14} ${y - hh * .55}q${w * .12} ${-hh * .42} ${w * .34} ${-hh * .42}`, "none", "#969ba8", 4); return ark6(b, h, d + klipp6(r6(0, 0, b, h, "#000", 8), r6(0, 0, b, h, f) + Array.from({ length: 26 }, (_, i) => p6(`M${i * 26 + 6} 0q${i % 2 ? 6 : -6} 60 0 ${120 + (i * 37) % 60}`, "none", i % 3 ? "#fff" : "#8fc0d8", 5, `opacity=".7"`)).join("") + r6(0, 196, b, 74, "#7fb6cf") + p6("M0 206q40 -14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0", "none", "#fff", 5) + S(56, 236, 200, 74) + S(330, 244, 130, 56) + S(478, 244, 130, 56)
  + g6(158, 164, 1, p6("M-40 -6Q-30 -44 14 -44Q20 -72 48 -70Q66 -68 66 -52L96 -58L68 -40Q58 -6 10 0L-78 16L-74 2Z", "#5d6068", SOT, 2.500) + p6("M66 -52L96 -58L68 -40Q58 -48 66 -52Z", SOT) + p6("M66 -46L92 -36L64 -36Z", SOT) + p6("M14 -44Q20 -72 48 -70Q66 -68 66 -52L68 -40Q40 -26 14 -44Z", "#23232b") + c6(50, -56, 4, "#fff") + p6("M-40 -6Q-10 -34 22 -26Q0 0 -78 16Z", "#23232b") + p6("M8 0V16M20 -2V16", "none", SOT, 4))
  + [[392, 190, 1], [542, 190, -1]].map(([x, y, s]) => g6(x, y, [s, 1], p6("M-24 -8Q-22 -40 8 -42Q30 -42 32 -26L46 -22L31 -18Q28 0 0 2Q-14 2 -24 -8Z", "#4a3428", SOT, 2) + p6("M10 -14Q22 -28 31 -20Q28 0 6 2Q2 -6 10 -14Z", "#fff") + p6("M-24 -8L-38 -20L-30 -2Z", "#4a3428", SOT, 2) + c6(20, -31, 2.800, "#fff") + p6("M-2 2V8M8 2V8", "none", SOT, 3))).join("") + p6("M446 150q10 6 0 14M458 142q16 12 0 28", "none", "#c23f1c", 3) + p6("M268 76l34 -18M272 98l44 -4M266 118l40 14", "none", "#c23f1c", 6)), 640, "Ei kråke skriker fra en stein i fossen. To små fossekaller sitter på hver sin stein tett ved hverandre."); };
// Hornet hos Utgard-Loke i snitt: spissen ligger i havet utenfor veggen
const hornet = () => { const b = 660, h = 290, [d, f] = ton6(["#5a3a26", "#7d5233"]), [d2, f2] = ton6(["#1f4d6b", "#0f2c44"]); return ark6(b, h, d + d2 + klipp6(r6(0, 0, b, h, "#000", 8), r6(0, 0, b, h, "#c9dce6") + r6(0, 0, 330, h, f) + [40, 100, 160, 220, 280].map(x => r6(x, 0, 4, h, "#4c2f1e")).join("") + r6(0, 246, 330, 44, "#3d2618") + r6(330, 0, 26, h, "#9a7a5a") + [30, 80, 130, 180, 230, 280].map((y, i) => p6(`M330 ${y}H356M${340 + (i % 2) * 8} ${y}v-50`, "none", "#6f5540", 2)).join("")
  + p6("M356 128q26 -12 50 0t50 0t50 0t50 0t50 0t60 0V290H356Z", f2) + p6("M356 128q26 -12 50 0t50 0t50 0t50 0t50 0t60 0", "none", "#fff", 4) + p6("M600 84V176M592 94l8 -12 8 12M592 166l8 12 8 -12", "none", "#c23f1c", 4) + t6(588, 100, "flo", { s: 17, a: "end", halo: "#c9dce6" }) + t6(588, 172, "fjære", { s: 17, a: "end", f: "#fff" })
  + g6(120, 250, 1, p6("M-46 0L-40 -76Q-34 -98 0 -98Q34 -98 40 -76L46 0Z", "#3e6b52") + r6(-44, -44, 88, 12, "#2b2420") + r6(-8, -46, 16, 16, GULL, 2) + c6(0, -122, 30, "#eebf98") + p6("M-32 -124Q-34 -160 0 -160Q34 -160 32 -124Q24 -142 0 -142Q-24 -142 -32 -124Z", "#b5461f") + p6("M-30 -118Q-34 -76 0 -66Q34 -76 30 -118Q16 -106 0 -108Q-16 -106 -30 -118Z", "#b5461f") + p6("M-16 -126h8M8 -126h8", "none", SOT, 4) + p6("M34 -82Q62 -84 66 -104", "none", "#3e6b52", 20) + c6(66, -108, 10, "#eebf98") + g6(-64, -6, 1, r6(-4, -58, 8, 58, "#8a5b34") + r6(-22, -78, 44, 24, "#8d95a1", 3)))
  + p6("M150 128Q176 152 220 158Q330 172 420 212Q470 234 504 240Q460 216 420 190Q330 142 226 130Q190 126 168 104Z", "#efe0bd", SOT, 2.500) + p6("M150 128Q144 112 168 104Q174 118 150 128Z", "#c9a464", SOT, 2.500) + p6("M208 129Q204 144 212 157M262 135Q256 150 264 165", "none", GULL, 7)
  + t6(76, 32, "Hallen", { s: 17, f: "#fff" }) + t6(440, 32, "Havet utenfor", { s: 17 })), 660, "Tor drikker av et langt horn i en hall. Hornet går gjennom veggen, og spissen ligger ute i havet."); };
const veien = () => { const b = 660, h = 280, r = slump6(77), [d, f] = ton6(["#101a36", "#2b3b63"]); return ark6(b, h, d + klipp6(r6(0, 0, b, h, "#000", 8), r6(0, 0, b, h, f) + Array.from({ length: 60 }, () => c6(r() * b, r() * 120, .8 + r() * 1.400, "#fff")).join("") + p6("M0 150L90 90L170 130L280 60L390 128L500 78L660 146V280H0Z", "#18233f") + p6("M0 176Q200 150 380 170T660 158V280H0Z", "#dfe7f2") + p6("M300 280Q340 214 430 194T660 172V204Q540 208 480 230T420 280Z", "#5f6c80") + Array.from({ length: 26 }, (_, i) => { const t = i / 26; return e6(345 + 300 * t + (r() - .5) * 50 * (1 - t), 266 - 78 * Math.pow(t, .6) + (r() - .5) * 26 * (1 - t), 13 - 8 * t, 7 - 4 * t, "#8a96a8"); }).join("") + p6("M30 280Q120 214 300 188T560 160", "none", "#f6f9ff", 22) + Array.from({ length: 12 }, (_, i) => { const t = i / 12; return e6(62 + 236 * t, 258 - 60 * Math.pow(t, .75) + (i % 2 ? 4 : -4), 5 - 3 * t, 3 - 1.500 * t, "#9fb0c8"); }).join("") + g6(306, 192, .46, p6("M-26 0L-18 -66Q0 -84 18 -66L26 0Z", "#3a2f45") + c6(0, -84, 17, "#eebf98") + p6("M-20 -80Q-20 -106 0 -106Q20 -106 20 -80Q14 -64 0 -62Q-14 -64 -20 -80Z", "#b5312b") + c6(3, -83, 10, "#eebf98")) + g6(560, 150, 1, r6(-22, -24, 44, 26, "#3a2320") + p6("M-28 -24L0 -46L28 -24Z", "#dfe7f2") + r6(-7, -17, 14, 12, "#ffd98a")) + glod6(560, 138, 40, "#ffd98a", .5) + p6("M318 146q10 -8 6 -20M332 152q18 -14 12 -36M346 158q26 -20 18 -52", "none", "#ffd98a", 3)), 660, "Vinternatt. En kvinne med rødt skaut går alene på en snøvei langs et nesten tørt elveleie med runde steiner."); };
// Ord delt i biter: [[del, betydning, farge], …] per linje, med svaret til høyre
const deler = (l, alt) => { const b = 640, h = l.length * 84 + 8; return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + l.map(([dl, ut], j) => { const y = 14 + j * 84; let x = 18; return dl.map(([o, m, f], i) => { const w = Math.max(o.length * 13.500, m.length * 9.500) + 24, k = (i ? t6(x + 8, y + 27, "+", { s: 20 }) : ""); if (i) x += 18; const u = k + r6(x, y, w, 40, f, 6) + t6(x + w / 2, y + 27, o, { s: 20, f: "#fff" }) + t6(x + w / 2, y + 60, m, { s: 15, v: 500 }); x += w; return u; }).join("") + p6(`M${x + 14} ${y + 21}H${606 - ut.length * 9.6}`, "none", "#b9a98c", 2.500, `stroke-dasharray="2 7" stroke-linecap="round"`) + t6(622, y + 27, ut, { s: 17.500, a: "end" }); }).join(""), 640, alt); };

BOKER["norsk-6"].mer = [...(BOKER["norsk-6"].mer || []), () => [
  {
    navn: "Gamle historier om vann", f: figurer(),
    laer: ["å kjenne igjen eventyr, sagn og fabler", "hva myter forklarer, og hva de advarer mot", "å lese samiske tekster og snakke om verdiene i dem", "å uttale de samiske bokstavene i navn", "hva et navn kan fortelle om språk og folk"],
    inn: [
      { les: "Hvorfor øret ikke kan lukkes", av: "Fortalt av Lamin ved ovnen i Folkets Hus. Skrevet ned av Oline etter opptak.", tekst: `Er alle her? *(Ja.)* Jeg hørte ikke. Er alle her? *(JA!)*

Bra. Da begynner jeg der alt begynner, og det er før det fantes ansikter.

Den som laget ansiktene, hadde tre ting igjen på bordet: et øye, en munn og et øre. Og de maste. Du vet hvordan de er.

Øyet sa: «Jeg vil ha et lokk. Tenk om det kommer noe jeg ikke orker å se!» Øyet fikk et lokk. Det prøvde det med en gang. Opp, ned. Opp, ned. Det gjør det ennå.

Munnen sa: «Jeg vil ha en dør. Tenk om jeg holder på å si noe dumt!» Munnen fikk en dør. Har den brukt den? *(Nei!)* Nei. Nesten aldri.

Så var det øret. Øret er tregt, det måtte jo høre på de andre først. Det sa: «Da vil jeg også ha noe å lukke med.»

Og hva svarte den som laget ansiktene? Ingenting. Lenge. Så lenge at øret lente seg fram for å høre bedre, og derfor sitter det slik, litt ut fra hodet, på oss alle sammen.

«Du får ingenting», kom det til slutt. «Når øyet sover og munnen hviler, må én av dere stå på vakt.»

Siden den gang har øret aldri fått fri. Ikke en eneste natt. Så neste gang noen sier til deg at du må høre etter, kan du svare at det gjør du. Du kan ikke la være.` },
      `Farfar til Lamin kommer fra en familie av **grioter** i Vest-Afrika. En griot er forteller og musiker, og husker historien til slekter og folk utenat. «Akkurat denne har jeg funnet på selv», sier Lamin. «Men *måten* er farfars. Du må spørre folk om de er der, ellers er de ikke det.»

Legg merke til at teksten er **muntlig**: korte setninger, spørsmål til dem som hører på, og gjentakelser som er lette å huske. De eldste fortellingene i verden er laget for øret. I dette kapittelet skal du møte noen av dem, og mange handler om vann.`
    ],
    del: [
      {
        navn: "Tre slags gamle fortellinger", ferd: ["l6-sjanger"], antall: [1, 1, 0, 1, 1],
        inn: [
          `Ingvild ba gruppa samle alt de fant av historier om fossen. Bibliotekar Tormod Aas hadde en perm. Her er to av historiene.`,
          { les: "Spelemannen på Kvernhaugen", av: "Fra permen «Fortalt i Dunfoss»", tekst: `De eldste i bygda visste at det bodde en fossegrim under den største steinen i Dunfossen. Han spilte så trærne svaiet i takt. Ville du lære av ham, måtte du komme en torsdagskveld og gi ham et stykke kjøtt.

Det gjorde Tore Kvernhaugen en høst for lenge siden. Men Tore var gjerrig, og det var nesten bare bein på stykket. Grimen grep hånda hans og dro fingrene over strengene til de blødde. Så slapp han.

Da Tore kom hjem, kunne han stemme fela finere enn noen annen i dalen. Men spille på den kunne han ikke. Fela skal ha hengt på veggen der til gården brant i 1894.` },
          { les: "Kråka og fossekallen", av: "Fra samme perm", f: fugler(), tekst: `Kråka satt på en stein midt i fossen og skrek. «Hør på meg! Ingen har en stemme som min!»

På steinen ved siden av satt fossekallen og sang så lavt at nebbet knapt rørte seg.

«Stakkars deg», skrek kråka. «I dette bråket er det ingen som hører deg.»

«Jo», sa fossekallen. «Hun der.»

På neste stein satt en annen fossekall, og hun hørte hver tone.

*Du trenger ikke rope til den som sitter nær deg.*` },
          `Begge har en foss, og begge er korte. Likevel merker du at de er forskjellige slag. Den første later som om den er sann: Den har et navn, en gård og et årstall. Den andre later ikke som noe. Fugler snakker ikke, og det vet både fortelleren og du. Den første er et **sagn**, den andre en **fabel**. Når tekster ligner hverandre på denne måten, sier vi at de hører til samme **sjanger**.`,
          { tab: [["", "Eventyr", "Sagn", "Fabel"], ["**Hvor og når**", "«Det var en gang», et rike uten navn", "Et bestemt sted, ofte en bestemt tid", "Spiller ingen rolle"], ["**Hvem**", "Konger, troll, den yngste av tre", "Vanlige folk som møter noe uvanlig", "Dyr som oppfører seg som mennesker"], ["**Er det sant?**", "Nei, og alle vet det", "Blir fortalt som om det er sant", "Nei, men lærdommen er alvorlig ment"], ["**Slutt**", "Lykkelig, med lønn til den som fortjener det", "Ofte et bevis: en stein, et merke, ei fele", "**Moralen**: det vi skal lære"]] },
          `### Hvorfor tre?
I eventyr skjer alt tre ganger. Tre brødre, tre prøver, tre hoder på trollet. Hvorfor ikke to eller fem?

*Første gang* lærer du hvordan det går. *Andre gang* ser du at det er et mønster, og du begynner å gjette. *Tredje gang* brytes mønsteret. Du trenger minst to for å lage et mønster og én til for å bryte det. Tre er altså det korteste som gir en overraskelse. Dessuten er det lett å huske, og det er viktig når fortelleren ikke har noen bok.

### Hvorfor er sagnene så nøye på navn?
Et sagn vil bli trodd. Derfor får vi vite hvilken gård, hvilken stein og hvilket år. Men se på småordene i sagnet om Tore: *De eldste i bygda visste*. *Fela **skal ha** hengt på veggen.* Fortelleren har ikke sett noe av det selv. Slike ord møtte du i avisen fra 1952 også. De sier: *Jeg har dette fra andre.*`,
          { eks: "Hvilken sjanger? *Nord for Dunfoss ligger det en stein så stor som en låve. Den dagen kirkeklokka ringte for første gang, ble trollet i Storfjellet så rasende at det kastet steinen mot tårnet. Det bommet. Du kan ennå se merkene etter fingrene.*", los: ["Er det et bestemt sted? Ja: Dunfoss og Storfjellet. Det peker mot sagn.", "Er det dyr som snakker, eller en moral til slutt? Nei. Ikke fabel.", "Trollet hører til i eventyr også. Er vi i et rike uten navn? Nei. Troll kan bo i begge sjangrene.", "Er det et «bevis»? Ja, merkene etter fingrene. Det er et **sagn**. Det forklarer noe rart i naturen."] },
          { feil: "Mange tror at alt med dyr som snakker, er en fabel.", rett: "Dyr snakker i eventyr også. Se etter **moralen**. I en fabel finnes dyrene bare for å lære oss noe om mennesker. Bytt ut kråka med en onkel, og historien virker like godt." },
          { visste: "Fabler er blant de eldste fortellingene vi har. Mange av de mest kjente kobles til grekeren **Æsop**, som skal ha levd for rundt 2600 år siden. Ingen vet sikkert om han fantes. Når du sier at rognebærene er sure om noe du egentlig ville ha, bruker du en fabel som er eldre enn det norske språket." }
        ],
        oppg: [
          O(1, "Hvilken sjanger?\n\na) Det var en gang ei jente som hadde sju løver til brødre.\n\nb) Huldra viste seg ved Kvernhaugen sommeren 1846.\n\nc) En maur og en gresshoppe møttes da vinteren kom.", "a) eventyr b) sagn c) fabel (hvis den slutter med en lærdom)"),
          O(2, "Finn tre ting i «Spelemannen på Kvernhaugen» som skal få deg til å tro på historien.", "Eksempler: navnet på mannen, navnet på gården, fela på veggen, årstallet 1894, «de eldste i bygda visste»"),
          O(3, "Skriv en annen moral til «Kråka og fossekallen» som også passer. Forklar hvorfor.", "Eksempler: *Den som skryter av stemmen sin, har kanskje ingen å synge for.* *Det er bedre å bli hørt av én enn å bråke for alle.* Moralen må kunne vises med noe som skjer i fabelen.", { linjer: 3 }),
          O(4, "Skriv et sagn på åtte til ti setninger om et sted der du bor: en stein, et tre, et gammelt hus. Ta med minst tre ting som får det til å virke sant, og ett bevis til slutt. Ikke bruk ekte personer.", "Du vurderer selv. Sjekk at du har et bestemt sted, en tid og ord som *skal ha* eller *folk sier*.", { linjer: 10 }),
          O(5, "Gjør om sagnet om Tore til et eventyr. Skriv bare planen: Hvem er han nå, hvilke tre forsøk gjør han, og hvordan slutter det? Hva mistet historien da den ble eventyr, og hva fikk den?", "Eksempel: En kongssønn (uten navn) gir grimen et bein, så et tørt brød, så det siste han har å spise. Tredje gang lærer han å spille så kongen gråter. Historien mister stedet, årstallet og spørsmålet om den er sann. Den får spenning gjennom tretallet og en lykkelig slutt.", { linjer: 7 })
        ]
      },
      {
        navn: "Da havet var et horn", ferd: ["l6-myter"], antall: [1, 0, 0, 1, 1],
        inn: [
          `Lenge før noen visste at månen trekker i havet, så folk at vannet steg og sank to ganger i døgnet. Hvorfor gjorde det det? Når ingen kan svare, begynner mennesker å fortelle. **Myter** er gamle fortellinger om guder og uhyrer og om hvordan verden ble slik den er.`,
          { les: "Tor og hornet", av: "En norrøn myte, fortalt på nytt", f: hornet(), t: "Slik så det ut fra siden. Tor kunne ikke se det.", tekst: `Tor var den sterkeste av gudene, og det sa han gjerne selv. En dag kom han til hallen til jotnen Utgard-Loke, der alt var så stort at han måtte bøye hodet bakover for å se taket.

«Så dette er Tor», sa Utgard-Loke. «Jeg trodde han var større. Kan du noe?»

«Jeg kan drikke», sa Tor.

De hentet et horn. Det var ikke så bredt, men langt. «Hos oss tømmer de fleste det i én slurk», sa Utgard-Loke. «Noen trenger to. Ingen er så svak at han trenger tre.»

Tor drakk til han ble svimmel. Hornet var like fullt. Han drakk en gang til, så lenge at det svartnet for ham. Knapt en fingerbredd. Tredje gang drakk han av raseri. Da kunne man så vidt se at det manglet litt, og han ga hornet fra seg med røde ører.

Neste morgen fulgte Utgard-Loke ham ut. «Nå kan jeg si det», sa han. «Jeg lurte deg. Spissen av hornet lå i havet. Da du drakk, sank vannet langs hver strand i verden, og vi ble redde, alle sammen. Du kommer aldri inn hos oss igjen.»

Tor løftet hammeren. Men det var ingen hall der lenger. Bare en slette, og langt borte havet, som sank og steg.` },
          { regel: "To spørsmål til en myte:\n\n1. **Hva forklarer den?** (Hvorfor er verden slik?)\n2. **Hva advarer den mot?** (Hvordan bør vi ikke være?)" },
          `Myten om hornet forklarer flo og fjære. Og hva advarer den mot? Kanskje mot å tro at styrke er nok, når du ikke vet hva du egentlig kjemper mot.

Det gikk forresten bedre enn Tor trodde. Han *tapte* og *skremte* dem på én gang. Slike doble slutter er grunnen til at myter ikke blir gamle.

### To familier av guder
Den **norrøne** mytologien er fra Norden. Gudene bor i Åsgard: **Odin**, som ga det ene øyet sitt for visdom, **Tor** med hammeren Mjølner og **Loke**, som lager trøbbel og ofte må rydde opp i det selv. De **greske** gudene bodde på fjellet Olympos: **Zevs** på himmelen, **Poseidon** i havet og **Athene**, som var klok. De ligner mennesker til forveksling. De blir sjalu, forelsket og sure.

### Hun som bare hadde stemmen igjen
Grekerne lurte også på hvorfor fjellet svarer når du roper. De fortalte om nymfen **Ekko**, som pratet så mye at gudinnen Hera ble lurt og ikke merket hva mannen hennes drev med. Til straff mistet Ekko sine egne ord. Hun kunne bare gjenta slutten av det andre sa. Så ble hun forelsket i Narkissos, som var mest forelsket i seg selv. Hun kunne ikke si det til ham. Hun ble tynnere og tynnere av sorg, til det bare var stemmen igjen. Den bor i fjellene ennå.

«Hun er det motsatte av stykket vårt», sa Oline. «Hun mistet alt *unntatt* stemmen.»`,
          { eks: "Bruk de to spørsmålene på myten om Ekko.", los: ["**Hva forklarer den?** Hvorfor det kommer et svar når du roper mot en fjellvegg, og hvorfor svaret bare er slutten av det du ropte.", "**Hva advarer den mot?** Se på hva som utløste straffen. Hun brukte ordene sine til å lure noen.", "Kan den også advare mot noe annet? Ja: mot å være som Narkissos, som ikke hører på noen andre enn seg selv. En myte kan ha flere lærdommer.", "Vis det i teksten: *Hun kunne ikke si det til ham.* Det er den setningen som gjør vondt."] },
          `### Er myter bare feil svar?
I dag vet vi at flo og fjære skyldes at månen og sola trekker i havet, og at et ekko er lyd som blir kastet tilbake. Naturfaget kan forklare *hvordan*. Da er mytene likevel ikke tomme. De handler om det naturfaget ikke måler: hvordan det *kjennes* å bli lurt, å være liten i en stor hall, eller å ikke få sagt det viktigste.

Lamins fortelling om øret er laget på samme måte. Den forklarer noe alle kan se (at ører ikke kan lukkes), og den sier noe om hvordan vi bør være.`,
          { feil: "Mange tror at det finnes én riktig versjon av en myte, og at de andre er feil.", rett: "Myter ble fortalt muntlig i hundrevis av år før noen skrev dem ned, og hver forteller gjorde dem litt til sine egne. De norrøne mytene kjenner vi mest fra Island. Der skrev **Snorre Sturlason** ned mange av dem på 1200-tallet, lenge etter at folk hadde sluttet å tro på Tor." },
          { snakk: "Finn på en ny gud for noe som ikke fantes før: strømbrudd, wifi eller busser som er forsinket. Hva heter guden? Hvordan ser hen ut, og hva må til for at hen skal bli blid? Fortell det høyt for hverandre uten å skrive det ned først. Hva endret seg fra første til andre gang du fortalte det?" }
        ],
        oppg: [
          O(1, "Norrøn eller gresk?\n\na) Zevs\n\nb) Odin\n\nc) Poseidon\n\nd) Loke", "a) gresk b) norrøn c) gresk d) norrøn"),
          O(2, "Tor prøver å drikke tre ganger. Hvilken sjanger bruker også tretallet slik, og hva gjør det med spenningen her?", "Eventyrene. Du håper at han klarer det tredje gangen, slik det pleier å gå i eventyr. Men her klarer han det ikke, og det er en overraskelse."),
          O(3, "Hvorfor blir Tor både taper og vinner i denne myten? Bruk ett sted fra teksten til hvert svar.", "Taper: Han fikk ikke tømt hornet og ga det fra seg «med røde ører». Vinner: «Da du drakk, sank vannet langs hver strand i verden, og vi ble redde, alle sammen.» Jotnene ville ikke ha ham inn igjen.", { linjer: 4 }),
          O(4, "Skriv en kort myte (åtte til tolv setninger) som forklarer hvorfor det blir stille når det snør. Den skal også advare mot noe.", "Du vurderer selv. Kan en annen svare på begge spørsmålene (Hva forklarer den? Hva advarer den mot?) etter å ha lest den?", { linjer: 11 }),
          O(5, "«Myter er bare gammeldags naturfag.» Skriv et svar på fem–seks setninger der du gir påstanden rett i noe, men ikke i alt.", "Eksempel: Det er riktig at mange myter prøver å forklare naturen, og at forklaringene er feil. Myten om hornet forklarer ikke flo og fjære slik vi vet det i dag. Men mytene handler også om mennesker. Vi kan fortsatt kjenne oss igjen i Ekko, som ikke får sagt det hun vil. Derfor leser vi dem ennå, selv om ingen tror på Tor.", { linjer: 7 })
        ]
      },
      {
        navn: "Marja forteller om Ánne", ferd: ["l6-samisk"], antall: [1, 0, 1, 0, 1],
        inn: [
          `På tavla til Wiktoria står det fortsatt et spørsmålstegn ved Anne Nilsen, som spilte Gamla. Det tok fem e-poster å finne noen som kjente henne. Tirsdag 2. november ringte barnebarnet **Marja** på video fra **Gáivuotna**, Kåfjord i Troms. Hun begynte med å si *Bures!*, som betyr «hei» på nordsamisk.`,
          { les: "Hun som gikk hjem sammen med noen", av: "Marja forteller om farmoren sin", f: veien(), tekst: `Dere kaller henne Anne Nilsen. Det var det som sto i papirene. Hjemme het hun Niillas Ánne, for faren hennes het Niillas. Jeg kalte henne *áhkku*, bestemor.

Hun kom til Dunfoss for å arbeide på kjøkkenet på bruket. Der snakket hun norsk. Ingen forbød henne å snakke samisk. Det var bare ingen som spurte. «Jeg hadde ett språk til å bestille kaffe på», sa hun, «og ett til å tenke på.»

I tre år trodde hun at hun hadde glemt hvordan hun joiket. Hun prøvde på vei hjem fra bruket, men hun kunne ikke høre seg selv for fossen, og da visste hun ikke om det var riktig.

Så kom den lørdagen de skulle ha spilt teater. Hun hadde sydd kostymet sitt selv, og nå gikk hun hjem med det under armen. Det var helt stille langs elva. Hun begynte ganske lavt. Og så hørte hun det. For første gang hørte hun sin egen stemme ute i Dunfoss.

«Hvem joiket du, áhkku?» spurte jeg da jeg var liten. Hun måtte tenke seg om. «En jeg pleide å gå hjem sammen med», sa hun. «En som var blitt borte.»

Jeg trodde alltid det var en venninne.

Hun flyttet hjem til Gáivuotna året etter. Hun lærte meg å plukke bær uten å ta alt på busken. «La det stå litt», sa hun. «Du er ikke den eneste som er sulten.»` },
          { tenk: "Kan Anne Nilsen være den som hadde mistet stemmen? Finn setningen som svarer.", svar: "Nei. «For første gang hørte hun sin egen stemme ute i Dunfoss.» Det var samme lørdag som forestillingen skulle ha vært. Anne kan strykes på tavla." },
          `### Å joike noen
En **joik** er en samisk sangform, og den regnes som en av de eldste i Europa. Mange joiker har få ord eller ingen. Det merkeligste for den som ikke er vant til det, er grammatikken: Du joiker ikke *om* noen. Du **joiker noen**. En personjoik er nesten som et navn laget av toner, og det sies ofte at den tilhører den som blir joiket, ikke den som laget den. Man kan også joike dyr og steder.

Derfor svarer ikke Ánne «jeg joiket om en venn». Hun svarer på *hvem*.

### Verdier i en tekst
En **verdi** er noe man mener er viktig i livet. I fortellinger står de sjelden rett ut. Du finner dem i det folk gjør og sier. Her er noen som går igjen i mange samiske tekster:`,
          { tab: [["Dette står i teksten", "Verdien bak"], ["«Du er ikke den eneste som er sulten.»", "Dele med andre og med naturen. Ikke ta mer enn du trenger."], ["Hun het *Niillas Ánne*, etter faren.", "Slekt. Du hører til hos noen."], ["Hun sydde kostymet selv.", "Klare seg med det man har og kan."], ["Hun lærte videre til barnebarnet.", "Kunnskap går fra gammel til ung."]] },
          `Verdiene er ikke bare samiske. Kanskje har din egen bestemor sagt noe lignende om bær. Men de er fortalt og tatt vare på på en særlig måte i **Sápmi**, som er området der samene har bodd fra gammelt av: i deler av Norge, Sverige, Finland og Russland.

### En lang tradisjon på papir også
Fortellinger og joik gikk fra munn til øre i mange hundre år. I 1910 kom boka *Muitalus sámiid birra*, «En fortelling om samene», av **Johan Turi**. Det var den første boka på samisk som var skrevet av en same om samenes eget liv. Forfatteren og kunstneren **Nils-Aslak Valkeapää** fikk Nordisk råds litteraturpris i 1991 for *Beaivi, áhčážan*, «Solen, min far». Han var både dikter og joiker.`,
          { eks: "Forklar hva Ánne mener med «ett språk til å bestille kaffe på, og ett til å tenke på».", los: ["Se på hva språkene brukes til. Kaffe bestiller man av andre, i det praktiske livet. Å tenke gjør man alene, inni seg.", "Hvilket språk er hvilket? Norsk er det hun snakker på jobben. Samisk er tankespråket.", "Hva føler hun? Hun klager ikke, men det er noe ensomt ved det: Det viktigste språket hennes har ingen å snakke med.", "Samlet: Hun mener at norsk var et verktøy, mens samisk var en del av den hun var, og at ingen rundt henne visste om det."] },
          { feil: "Mange tror at alle samer driver med rein og bor på vidda.", rett: "De fleste samer gjør ikke det. Mange har levd ved kysten av fiske og små gårder, slik familien til Ánne gjorde. I dag er samer lærere, sykepleiere, programmerere og fiskere, og svært mange bor i byer." },
          `### Når du leser tekster fra en annen kultur enn din egen
Les nysgjerrig, ikke som en turist. Spør *hva er viktig for menneskene her?* før du spør *hva er rart?* Og ikke la én person stå for et helt folk. Dette er historien til Ánne, slik Marja husker den. En annen samisk familie har en annen.`
        ],
        oppg: [
          O(1, "Hva het Anne Nilsen hjemme, og hvorfor?", "Niillas Ánne, fordi faren hennes het Niillas."),
          O(2, "Hvorfor trodde Ánne at hun hadde glemt hvordan hun joiket?", "Hun prøvde på vei hjem, men hun kunne ikke høre seg selv for fossen. Da visste hun ikke om det ble riktig."),
          O(3, "Forklar forskjellen på å synge *om* noen og å *joike noen*, med egne ord.", "Eksempel: Synger du om en venn, forteller du noe om vennen til andre. Når du joiker en venn, er joiken nesten som et navn eller et bilde av vennen selv, som om hen er til stede.", { linjer: 4 }),
          O(4, "«La det stå litt», sier Ánne om bærene. Skriv om en regel eller en vane i din egen familie som også handler om noe viktig. Hva gjør dere, og hvilken verdi ligger bak?", "Du vurderer selv. Eksempel: Hos oss venter vi med å spise til alle sitter. Verdien bak er at alle er like viktige.", { linjer: 4, bred: true }),
          O(5, "«Jeg trodde alltid det var en venninne», sier Marja. Hva får setningen deg til å tenke på? Skriv minst to forklaringer på hvem Ánne kan ha gått hjem sammen med.", "Åpent svar. Marja sier *trodde*, og det betyr at hun ikke er sikker lenger. Det kan ha vært en kollega, noen som flyttet eller døde, eller kanskje en hund. Det viktigste er at du viser hvor i teksten du fikk ideen.", { linjer: 5 })
        ]
      },
      {
        navn: "Navn som bærer språk", ferd: [], km: "KM14184 KM14179", antall: 0,
        inn: [
          `Etter samtalen satt Wiktoria og så på plakaten fra 1952. *Anne Nilsen*, sto det. «Hun het jo ikke det», sa hun. «Ikke egentlig. Skal vi skrive det slik i programmet vårt også?»

De spurte Marja. Hun svarte fort: «Skriv *Niillas Ánne*. Og øv på å si det.»

### Bokstavene du trenger
Det finnes flere samiske språk. I Norge er **nordsamisk** det største, og i tillegg snakkes blant annet **lulesamisk** og **sørsamisk**. Samisk er ikke i slekt med norsk. Det er i slekt med finsk. Nordsamisk har noen bokstaver som norsk ikke har. Trykket ligger på første stavelse i ordet.`,
          { tab: [["Bokstav", "Omtrent som", "Prøv å si"], ["**á**", "en lang, lys a, mellom a og æ", "Ánne, Máret"], ["**č**", "tsj", "Čáhcesuolu (Vadsø)"], ["**š**", "sj, som i *sjø*", "Kárášjohka (Karasjok)"], ["**đ**", "th i engelsk *that*", "Ođđa (ny, i stedsnavn)"], ["**ŋ**", "ng, som i *sang*", "maŋŋá (etter)"], ["**ž**", "dsj", "áhčážan (min far)"]], t: "Nordsamiske bokstaver. Det finnes én til: en t med strek gjennom, som uttales som th i engelsk *thing*. Uttalen her er omtrentlig. Det aller beste er å høre en som kan språket, og å spørre." },
          { regel: "Er du usikker på et navn, spør: *«Hvordan uttaler du navnet ditt?»* Det er ikke flaut å spørre. Det er flaut å la være og si det feil i tre år." },
          `### Navneskikken der Ánne kom fra
I bygdene rundt Lyngenfjorden var det vanlig at folk hadde et norsk navn i papirene og et samisk navn til daglig. Det samiske navnet begynte ofte med navnet til en av foreldrene: *Niillas Ánne* er Ánne, barnet til Niillas. Da visste alle hvem du hørte til. På norsk hadde vi en skikk som lignet: *Nilsen* betydde en gang «sønnen til Nils». Men *Nilsen* står bak navnet, og *Niillas* står foran.

At hun het to ting, var ikke tilfeldig. I omtrent hundre år førte staten en politikk som skulle gjøre samer og kvener norske. Barn skulle lære norsk på skolen, og mange fikk ikke bruke sitt eget språk der. Det kalles **fornorsking**. Mange familier sluttet å snakke samisk med barna sine, fordi de trodde det var best for dem. I 2024 ba Stortinget om unnskyldning for denne politikken. I dag lærer barn samisk på skolen igjen, også i Kåfjord, og kommunen har navn på flere språk på skiltet.

### Stedsnavn er små setninger
Et stedsnavn er ofte en beskrivelse noen har sagt så mange ganger at den ble et navn. Tar du det fra hverandre, kan du høre hva de så, eller hva de hørte:`,
          { f: deler([[[["Olmmái", "mann", "#8c1c2b"], ["vággi", "dal", "#1f7a5c"]], "Manndalen i Kåfjord"], [[["Káráš", "usikkert", "#6b5a8c"], ["johka", "elv", "#1f5f8a"]], "Karasjok"], [[["Sand", "sand", "#b0742a"], ["vik", "vik", "#1f7a5c"]], "Sandvik"], [[["Dun", "drønn", "#c23f1c"], ["foss", "foss", "#1f5f8a"]], "Dunfoss"]], "Fire stedsnavn delt i to: Olmmái og vággi, Káráš og johka, Sand og vik, Dun og foss"), t: "Stedsnavn delt i biter. *Vággi* betyr dal, *johka* betyr elv, *vuotna* betyr fjord, *várri* betyr fjell og *jávri* betyr innsjø." },
          `Den første har til og med sitt eget sagn. Der sier noen at det bodde en mann på vidda over dalen, og at han het nettopp Olmmái. Kanskje er sagnet laget for å forklare navnet, og ikke omvendt. Det skjer ofte.`,
          `Det var Wiktoria som slo opp den siste. På bokmål er *dun* bare de myke fjærene på en fugl, og gruppa hadde alltid trodd at navnet hadde med ender å gjøre. Men i den nynorske ordboka på **ordbokene.no** står et ord til: ***dun***, «døn, drønn». Ordboka har til og med et eksempel om dunen fra en foss.

«Så bygda heter Bråkfossen», sa Eskil.

«*Het*», sa Wiktoria. «Nå er det bare navnet som bråker.»

### Hva heter du egentlig?
Navnene i gruppa har også reist langt:`,
          { tab: [["Navn", "Hvor det kommer fra"], ["Eskil", "Norrønt: *åss* (gud) og *kjel*. Altså «gudekjele»."], ["Teodor", "Gresk: «gudegave». («Det visste jeg jo», sa Teodor.)"], ["Nayla", "Arabisk: «en som når målet sitt»"], ["Wiktoria", "Latin: «seier», skrevet på polsk med w og k"], ["Oline", "Laget av Ola eller Ole, som kommer av norrønt *Óláfr*"], ["Lamin", "Vanlig i Gambia og Senegal, fra et arabisk ord for «pålitelig». I Lamins slekt får den eldste sønnen ofte det navnet."]] },
          `### Språk og hvem du er
Wiktoria snakker polsk hjemme, norsk på skolen og engelsk når hun spiller. «Jeg er morsommere på polsk», sier hun, «og flinkere til å krangle på norsk.» De fleste mennesker i verden bruker mer enn ett språk. Språket er ikke bare et verktøy vi bytter ut når vi vil. Det henger sammen med hvem vi er sammen med, og hvem vi kjenner oss som. Derfor er det ikke en liten ting når noen uttaler navnet ditt riktig, og heller ikke når et språk forsvinner fra et sted.`,
          { eks: "Hva kan du finne ut om stedet *Gáivuotna* uten å ha vært der?", los: ["Del navnet: *Gái* + *vuotna*.", "*Vuotna* står i oversikten: fjord. Stedet ligger altså ved en fjord.", "Sammenlign med det norske navnet: *Kåfjord*. Der står *fjord* på samme plass. Det stemmer.", "*Gái* kan du ikke vite noe sikkert om uten en kilde. Da skriver du det: *Første ledd vet jeg ikke hva betyr.*"] },
          { gjor: "Finn ut hva navnet ditt betyr, og hvem som valgte det. Spør noen hjemme: Hadde du nesten fått et annet? Har noen i slekta båret det før? Er det noen som pleier å si det feil? Skriv et kort portrett av navnet ditt, som om navnet var en person.", navn: "Portrett av et navn" }
        ],
        oppg: [
          O(1, "Hva slags sted er det, bare ut fra slutten av navnet?\n\na) Ivguvuotna\n\nb) Mielkevággi\n\nc) Sandnes\n\nd) Iešjávri", "a) en fjord (Lyngenfjorden) b) en dal c) et nes d) en innsjø"),
          O(1, "Hvilken bokstav høres ut som *sj* i *sjø*: č, š eller ž?", "š"),
          O(2, "Marja vil ha *Niillas Ánne* i programmet. Skriv to grunner til at det er riktig å gjøre som hun ber om.", "Eksempler: Det var navnet Ánne brukte om seg selv. Familien kjenner henne best. Navnet viser at hun var samisk, noe ingen spurte om i 1952."),
          O(3, "Øv på å uttale navnene høyt: *Ánne, Máret, Niillas, Kárášjohka*. Hvor ligger trykket? Hvilken lyd er vanskeligst for deg, og hvorfor tror du den er det?", "Trykket ligger på første stavelse. Det som er vanskelig, er ofte lyder som ikke finnes i ditt eget språk, fordi øret og tunga ikke er vant til dem."),
          O(4, "Finn tre stedsnavn der du bor. Del dem i biter, og skriv hva du tror de betyr. Hva er du sikker på, og hva må du sjekke?", "Du vurderer selv. Eksempel: *Myrvoll* = myr + voll (en gresslette). Se etter vanlige endinger som -vik, -nes, -dal, -rud, -stad og -heim. Norske stedsnavn kan du sjekke i leksikon og ordbøker.", { linjer: 3 }),
          O(5, "«Nå er det bare navnet som bråker», sier Wiktoria. Forklar hva hun mener, og hva det kan bety at et navn varer lenger enn det det forteller om.", "Eksempel: *Dun* betyr drønn, men fossen drønner ikke lenger. Navnet minner om noe som er borte. Slik kan et navn være en slags kilde, som et avtrykk etter noe som har vært der.", { linjer: 3 }),
          O(5, "Er språket ditt en del av hvem du er? Skriv åtte til ti setninger i skriveboka. Ta med et øyeblikk da du snakket annerledes enn du pleier, og hvorfor du gjorde det.", "Du vurderer selv. Et godt svar har et konkret eksempel: Snakker du annerledes med besteforeldre, på nett, på fotballbanen eller på et annet språk?")
        ]
      }
    ],
    samf: vegg6("2. november", [["Ánne joiket på", "vei hjem lørdag."], ["Hvem pleide hun", "å gå hjem", "sammen med?"], ["«Dun» betyr", "«drønn»."]], ["Halfdan", "Johan", "Anne"]),
    sam: ["**Eventyr** skjer et sted uten navn og har ofte tretall. **Sagn** er knyttet til et sted og blir fortalt som sanne. **Fabler** har ofte dyr og slutter med en **moral**.", "**Myter** forklarer verden med guder og uhyrer. Spør: Hva forklarer den? Hva advarer den mot?", "**Verdier** i en tekst finner du i det folk gjør og sier. Man *joiker noen*, ikke *om* noen.", "Samiske navn: **á** er en lys a, **č** er tsj, **š** er sj. Trykket ligger først. Spør hvis du er usikker.", "**Navn** er små fortellinger om språk, steder og slekt. Språket ditt er en del av hvem du er."]
  }
]];
}
