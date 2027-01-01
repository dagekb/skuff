/* Kunst og håndverk 9, kapittel 5: kunst og samfunn, andre halvdel (5D–5F). Delene settes inn i kapitlet i kunst-9f.js */
{
const V = BOKER["kunst-9"].v, { S, ROD, BLA, GRONN, GUL, GRA, PAPIR, STAL, TRE, MORK, KOBBER, MESSING, LEIRE, KROPP, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, klemme, ting, tingfig, hakk, rekke, forbak, skjema, kart, verksted, etter, verk, steg, skisse, logg, haand } = V;

/* ---------- Figurer ---------- */
const boerste = (x, y, v = 0) => G(x, y, 1, R(-46, -10, 92, 16, "#7a5a3a", 6, 1.8) + seri(12, i => strek(`M${-40 + i * 7.2} 6v14`, "#d8c7a0", 3)), v);
// Portrett uten ansikt: lomma til Oddbjørg
const lomme = () => fig(620, 250, R(4, 4, 612, 214, "#e6e0d2", 4, 2) + G(76, 92, 1, P("M-26 30L-20 -42Q0 -52 20 -42L26 30Z", "#6b7a84") + strek("M-20 -20H20", S, 1.6) + E(0, 34, 27, 9, "#59666f")) + G(190, 96, 1, R(-10, -62, 20, 74, "#d9a02e", 4) + R(-13, 10, 26, 46, "#8b9297", 4) + strek("M-3 -56V4M4 -56V4", "#a87a1e", 2)) + G(318, 98, 1, C(0, 0, 50, "#2c2f33") + C(0, 0, 17, "#c67a4a") + C(0, 0, 3, "#fff", 0) + seri(3, i => C(0, 0, 26 + i * 8, "none", .8, "#666"))) + G(438, 94, 1, C(0, 0, 32, "#fbfaf5") + C(0, 0, 27, "#fff", 1.4) + strek("M0 0V-18M0 0L13 7", S, 3) + seri(12, i => C(23 * Math.sin(i * Math.PI / 6), -23 * Math.cos(i * Math.PI / 6), i % 3 ? 1.6 : 2.8, S, 0)) + P("M-26 -26Q-46 -56 -14 -46", "#c3c9ce")) + G(550, 98, 1, R(-38, -44, 76, 88, "#fff", 2) + seri(4, r => seri(5, k => ((r * 5 + k * 3) % 4 ? C(-26 + k * 13, -28 + r * 18, 2.6, S, 0) : ""))) ) + [[76, "termosen"], [190, "merkepennen"], [318, "Bowie, 1977"], [438, "klokka"], [550, "matliste"]].map(([x, t]) => TX(x, 178, t, { s: 18 })).join("") + TX(310, 206, "ingen stokk", { s: 17, f: GRA, v: 500 }), "Fem ting lagt på rad: en termos, en merkepenn i gult og stål, en grammofonplate, et lommeur med lokket åpent og store punkter på skiva, og et ark med punktskrift.");
// Nr. 10
const ti1 = () => G(0, 0, 1, R(-62, -52, 124, 104, TRE, 6) + strek("M-54 -38q10 -8 20 0t20 0", KOBBER, 4) + strek("M-54 -26q10 -8 20 0t20 0", KOBBER, 4) + seri(6, i => C(12 + (i % 3) * 15, -38 + Math.floor(i / 3) * 14, 4, STAL, 1.4)) + R(-52, -8, 38, 48, "#c58a66", 4, 1.8) + seri(4, i => strek(`M${2 + i * 14} -4V40`, "#dfe3e6", 6)));
const ti2 = () => G(0, 0, 1, P("M-60 0Q-58 -44 0 -44Q34 -44 66 0Q34 44 0 44Q-58 44 -60 0Z", TRE) + E(-14, 0, 20, 15, "#c39a62", 1.8) + strek("M-50 -10q20 -22 50 -22M-50 10q20 22 50 22", "#b98f55", 1.6));
const nrti = () => fig(620, 210, G(120, 74, 1, ti1()) + G(480, 74, 1, ti2()) + pil(220, 74, 372, 74) + TX(296, 62, "prøvd", { s: 18 }) + TX(120, 158, "første utkast", { s: 19, v: 700 }) + TX(120, 182, "fem beskjeder på én gang", { s: 17, v: 500 }) + TX(480, 158, "fjerde utkast", { s: 19, v: 700 }) + TX(480, 182, "én beskjed: denne veien", { s: 17, v: 500 }), "To utkast til nummer ti. Det første er en plate full av bølger, nagler, leire og striper. Det siste er en glatt trebit som er rund i den ene enden og smal i den andre, med en grop til tommelen.");
// Ledelinje og varselfelt sett ovenfra
const felt = () => fig(620, 206, [["riller: følg retningen", seri(6, i => R(16, 16 + i * 21, 248, 10, "#8d949a", 5, 1.2))], ["knotter: stopp", seri(6, r => seri(11, k => C(27 + k * 22.6 + 0, 21 + r * 21, 6.4, "#8d949a", 1.2)))]].map(([t, s], i) => G(20 + i * 310, 8, 1, R(0, 0, 280, 148, "#e3e1da", 2, 2.2) + s + TX(140, 182, t, { s: 19 }))).join(""), "To felt i bakken sett ovenfra. Det ene har lange, parallelle riller. Det andre har runde knotter i rette rader.");
const plan6 = () => { const l = [["1", "Finne", "prøve med\nlukkede øyne"], ["2", "Skisse", "tre utkast\ni papp"], ["3", "Prøve", "materiale\nog feste"], ["4", "Lage", "hovedjobben"], ["5", "Lage", "kanter først,\nfarge sist"], ["6", "Reserve", "og prosess-\nboka ferdig"]]; return fig(640, 190, l.map(([n, a, b], i) => R(4 + i * 106, 8, 100, 128, i === 5 ? "#fff" : i > 2 ? "#e9d3b5" : "#dfe6e4", 4, 2, S, i === 5 ? 'stroke-dasharray="7 5"' : "") + TX(54 + i * 106, 38, n, { s: 22, v: 800 }) + TX(54 + i * 106, 64, a, { s: 18, v: 700 }) + TX(54 + i * 106, 90, b, { s: 14, v: 500 })).join("") + mm(4, 152, 528, 152, "fem økter arbeid: 375 min", { under: 1, s: 17 }) + mm(534, 152, 634, 152, "75 min", { under: 1, s: 17 }), "Seks økter på 75 minutter: finne, skisse, prøve, lage, lage og reserve. De fem første er til sammen 375 minutter, og den siste er reserve."); };
// Åpningen: rommet med hyller i hoftehøyde
const rommet = () => fig(620, 290, R(0, 0, 620, 226, "#3d4a55", 0, 0) + R(0, 226, 620, 40, "#6b5b48", 0, 0) + strek("M0 226H620", S, 2) + R(470, 60, 92, 166, "#26313a", 0, 2) + TX(516, 48, "inngang", { s: 17, f: "#e9edf0" }) + R(30, 146, 400, 10, TRE, 0, 1.8) + seri(6, i => G(64 + i * 66, 118, .42, ting([1, 2, 3, 5, 8, 9][i], { uten: 1 }))) + G(118, 226, 1, KROPP(150, "#c9a27a") + strek("M8 -100L26 -84", "#c9a27a", 9)) + G(262, 226, 1, KROPP(132, "#8fa7b3") + strek("M8 -88L20 -80", "#8fa7b3", 9)) + strek("M452 156V226M448 156h8", "#fff", 1.6) + TX(446, 196, "90 cm", { s: 16, f: "#fff", a: "end" }) + strek("M516 236H24", "#e8c25a", 5, 'stroke-dasharray="3 7"') + TX(270, 286, "tau på gulvet: følg det med foten eller stokken", { s: 18 }), "Et mørkt rom sett fra siden. Seks av tingene ligger på en hylle 90 centimeter over gulvet, og to personer kjenner på dem. Et tau på gulvet leder fra inngangen langs hylla.");

V.kap5del = () => [
    { navn: "Kunstnere og identitet", ferd: ["kh9-kunstneridentitet"], antall: [1, 1, 1, 1, 1], inn: [
      `De går sammen. Åsne henter esken på kontoret til Kåre, og han blir med ut i regnet og bærer den selv. Oddbjørg legger hånda på Pinnsvinet og nikker. «Der er du.»

      Hun heter Oddbjørg Kvamme og er 67 år. Hun var platearbeider på Valen fra 1977 til det stengte i 2011. I dag ser hun forskjell på lys og mørke og ikke stort mer. Hver torsdag går hun fra Garverveien 3 til verkstedet, og hver ting hun har hengt opp, sier hvor hun er. Med hånda.`,
      { tab: [["Ting", "I registeret", "I hånda"], ["1 Taket", "dekorativ form", "Du er hjemme."], ["2 Trekkspillet", "fem rygger", "Fem trinn."], ["3 Hullet", "åpning", "Her går du over."], ["4 Pinnsvinet", "aggressivt uttrykk?", "Hold avstand. Stolene står ute."], ["5 Bølgen", "naturmotiv", "Kaia begynner. Vannet er til høyre."], ["6 Knuten", "maritimt", "Rekkverket slutter."], ["7 Skjeen", "ubestemt", "Porten åpner innover."], ["8 Kinnet", "abstrakt", "Sving mot den ru siden."], ["9 V-en", "initial?", "Framme."]], t: "Den midterste kolonnen er det 9C hadde skrevet." },
      `Hakkene er ti steg hver. Det blanke feltet er der tommelen hviler, og det viser hva som er opp. Baksiden er finest fordi fingrene kommer dit først. De ble meldt inn på fredager fordi hun gikk på torsdager. Lyset i metallrommet var av fordi hun ikke trenger det.

      «Men stokken?» spør Selina.

      «Stokken sier hva som ligger på bakken», sier Oddbjørg. «Den sier ikke hvor jeg *er*.»`,
      { regel: `- **Si hei, og si hvem du er.** Hun kan ikke se at du smiler.
      - Snakk til *henne*, ikke til den hun går sammen med.
      - **Spør før du hjelper**, og godta et nei. Dra aldri i en arm eller en stokk.
      - Vil hun ha følge, tar *hun* tak i armen din over albuen og går et halvt skritt bak. Si fra om trapper, og om de går opp eller ned.
      - Si «døra er to skritt til høyre», ikke «der borte».
      - Si fra når du går, så hun ikke står og snakker med lufta.
      - La førerhunder være i fred. De er på jobb.
      - Ord som «se» og «vi ses» er helt greie. Alle bruker dem.
      - Sett ikke sykkel, sparkesykkel eller stol i gangfeltet på fortauet. Det er der stokken går.`, navn: "Når du møter en som ikke ser" },
      { gjor: `Dette har du fått vite underveis. Strek under dem du la merke til.

      - Rubrikken *Funksjon: ingen* var skrevet av en som ikke hadde spurt. (Innledningen)
      - Alle kanter var filt, også de ingen ser. (1A)
      - «Det er mest båtfolk her, og Oddbjørg.» (1B)
      - Tommelfeltet og hakkene (1C)
      - Ingen av tingene er malt. (1F)
      - Plakaten fikk ikke svar. Den kunne bare leses. (2B)
      - Bokstaven var dypere enn øyet trenger. (2C)
      - «Hva *krever* de av deg?» spurte Rønnaug om skiltene. (2D)
      - Alle satt 88–93 cm over bakken. (3A)
      - Hakkene er avstander, og de går én vei. (3B)
      - «Kvinne, grå jakke, stokk. Ser ikke på den.» (3D)
      - «Folk ser dem jo. De gjør bare ikke noe mer.» (3E)
      - Lyset var av, men noen filte. (4B)
      - Papiret viste noe annet enn fotoet. (4D)`, navn: "Sporene, samlet" },
      `Hvorfor hadde ingen sagt noe? «Det var ikke hemmelig», sier hun. «Ingen spurte.» Margot hadde trodd at klassen visste det. De hadde jo bare spurt om maskinene. Og plakaten? «Dere hengte opp en lapp, sa Margot. Jeg visste ikke hva som sto på den.»`,
      `### Et selvportrett er et valg
      Klassen vil ha et bilde av henne til registeret. Oddbjørg vil vite hva slags. Det er et godt spørsmål. Et portrett forteller med **blikket**, **klærne**, **rommet** og **måten** det er laget på.

      Rembrandt malte seg selv hele livet. Her er han 53 år. Tre år tidligere gikk han konkurs. Han har ikke malt bort noe.`,
      `Vincent van Gogh malte minst 24 selvportretter i Paris. En grunn var enkel: Modeller kostet penger. Speilet var gratis.`,
      { rad: [{ f: F.kunstverk("rembrandt", { tittel: true, maks: 190 }), t: "Hvor er lyset sterkest? Hvor mye kan du se av hendene?" }, { f: F.kunstverk("gogh_selv", { tittel: true, maks: 190 }), t: "Følg strekene rundt øynene. Hvor beveger de seg raskest?" }] },
      `### Portrettet som argument
      I 1785 malte Adélaïde Labille-Guiard seg selv ved staffeliet, i silkekjole, med to elever bak seg. Akademiet i Paris tok bare inn fire kvinner om gangen. Bildet svarer på noe hun var lei av å høre: at kvinner ikke kunne bli malere. Elevene heter Marie Gabrielle Capet og Marie Marguerite Carraux de Rosemond. Hun sørget for at vi vet det.`,
      { rad: [{ f: F.kunstverk("labille_guiard", { tittel: true, maks: 290 }), t: "Hva sier kjolen? Hva sier de to bak?" }, { f: F.kunstverk("leyster", { tittel: true, maks: 300 }), t: "Judith Leyster ser ut som om du avbrøt henne. Etter at hun døde, ble bildene tilskrevet andre til 1893." }] },
      `I 1971 spurte kunsthistorikeren Linda Nochlin hvorfor det ikke har vært noen store kvinnelige kunstnere. Svaret hennes var at spørsmålet er stilt feil. Se på hvem som fikk gå på skolene, tegne etter modell og bli med i laugene. **Representasjon** handler om hvem som blir vist, av hvem og hvordan.

      Rekka av kunstnere som alltid blir nevnt, kalles **kanon**. Den er ikke falt ned fra himmelen. Noen har valgt, og noen kan velge om igjen.`,
      `### Å stille seg ut
      I Horten rundt 1900 drev Marie Høeg og Bolette Berg et fotostudio. Privat tok de bilder der de kledde seg ut og lekte med **kjønnsrollene**, altså reglene for hvordan en mann og en kvinne skulle være. Bildene er **iscenesatt**: bygd opp og stilt ut foran kamera, som et lite teater. I 1970-årene tok Cindy Sherman bilder av seg selv som ulike kvinner fra filmer som ikke finnes. Hun er med på alle. Ingen av dem er henne.

      Et **alter ego** er et annet jeg du går inn i. David Bowie var Ziggy Stardust på scenen i 1972 og la ham bort året etter. Du driver også med **selvframstilling** hver gang du velger hvilket av tolv bilder som skal deles. Det er ikke å lyve. Men det er å velge.

      Frida Kahlo malte over femti selvportretter. I *De to Fridaer* fra 1939 er hun to, hånd i hånd.`,
      `### Uten ansikt
      Portrettet trenger ikke ansikt. Ragnhild Keyser malte dette i Paris rundt 1926 og kalte det *Rustning*. Er det en person?`,
      verk("keyser", "Finn det som minner om en kropp. Hva ville skjedd om sirkelen var grå?", 190),
      `Et **attributt** er en ting som forteller hvem en person er. En **stereotypi** gjør det samme med hele grupper, og tar feil. «Blind kvinne med stokk» er en stereotypi. Det er sant at hun er blind. Det er bare ikke det første hun ville fortalt deg.`,
      { f: lomme(), t: "Oddbjørgs valg til portrettet. «Stokken vet dere om», sier hun.", stor: true },
      skisse(8, "et ansikt etter mål", `Tegn et egg, og del det i to med en vannrett strek. **Øynene sitter på midten**, ikke oppe i panna. Halvveis fra øynene til haka er undersiden av nesa. Munnen er en tredel ned derfra. Ørene går fra øyebrynet til nesetippen.

      Tegn først etter målene. Tegn så en som sitter foran deg, og noter hvert sted målene *ikke* stemmer. Det er der likheten er.`, F.ansiktmaal({ vis: "linjer" })),
      verksted(19, "Selvportrett uten ansikt", { tid: "to til tre skoletimer", trenger: "fem ting fra dagen din, hvitt ark, mobil eller blyant, A4-ark, tusj eller vannfarge.", bytt: "Kan du ikke ta med tingene, tegner du dem etter hukommelsen. Det du husker feil, er også et portrett." }),
      `1. Tøm lomma, sekken eller nattbordet. Velg **fem** ting. Minst én skal være noe folk ikke vet om deg.
      2. Ta bort den første du tenkte på. Den er nok for andre.
      3. Legg dem på et ark. Prøv tre måter: rad, haug, ett stort og fire små. Tenk på avstanden mellom dem.
      4. Velg et lys. Skarpt sidelys er ærlig. Mykt lys er høflig.
      5. Fotografer eller tegn. Sett inn **ett** sted med tomrom som betyr noe.
      6. Lag en tittel som ikke er navnet ditt.
      7. Heng dem opp uten navn. Gjett på hverandre, og si hva som røpet det.`,
      etter("en som kjenner deg, kjenner deg igjen, og en som ikke gjør det, blir nysgjerrig", "Ser det ut som reklame, er tingene for nye. Bytt ut to", "Lag det samme portrettet av en på 70 år. Spør først, og la vedkommende velge tingene"),
      { regel: "Skal du lage portrett av noen, bestemmer de selv hva som er med, og de skal se det før andre. Lag aldri bilder som gjør noen mindre enn de er.", navn: "Den som er i bildet" }
    ], oppg: [
      { grad: 1, sp: "Hva er et attributt? Gi ett eksempel fra et bilde i dette delkapitlet.", svar: "En ting som forteller hvem personen er. For eksempel paletten og penslene til Judith Leyster." },
      { grad: 2, sp: "Hvor på hodet sitter øynene når du måler fra issen til haka?", svar: "Omtrent på midten." },
      { grad: 2, sp: "Du møter en med hvit stokk ved et fotgjengerfelt. Hva gjør du, og hva gjør du ikke?", svar: "Du sier hei, sier hvem du er, og spør om hun vil ha følge over. Sier hun ja, byr du fram armen. Du drar ikke i henne eller stokken, og du blir ikke fornærmet hvis hun sier nei. Kanskje venter hun bare på noen." },
      { grad: 3, sp: "Hvorfor tok Labille-Guiard med de to elevene i selvportrettet?", svar: "Hun viser at hun ikke bare maler, men også utdanner andre kvinner til å bli malere. Bildet blir et argument i en debatt om hvem som fikk være med på akademiet." },
      { grad: 4, sp: "Hvordan ville avisa ha skrevet om Oddbjørg med en stereotypi? Skriv overskriften. Skriv så en bedre.", svar: "For eksempel «Blind kvinne trosser mørket». Bedre: «Platearbeider merket veien selv». Den første handler om hva hun mangler. Den andre handler om hva hun har gjort." },
      { grad: 5, sp: "Nochlin mente at spørsmålet om store kvinnelige kunstnere var stilt feil. Hvilket spørsmål stilte 9C feil fra januar til mai? Skriv det riktige.", svar: "De spurte «Hvem har laget dette, og hva skal det *forestille*?» De tok for gitt at tingene var laget for å bli sett. Et bedre spørsmål er «Hvem bruker dette, og hvordan?» Da er hånda med fra starten." }
    ] },

    { navn: "Fra idé til resultat", ferd: ["kh9-fordypning"], antall: [1, 1, 1, 1, 2], inn: [
      `Onsdag skriver Selina uttalelsen på nytt. Den er på en halv side. Ordet kunst står ikke i den.

      Tirsdag 1. juni leser Kåre Myhre den høyt i møtet. Oddbjørg søkte om ledelinjer i 2023, står det. Hun fikk svar: De skulle komme i neste byggetrinn. «Det byggetrinnet er ikke bygd», sier Kåre. Han ser ned i skjemaet sitt. Så sier han at det er én rubrikk han gjerne vil rette selv.`,
      { f: fig(560, 200, R(4, 4, 552, 192, "#fff", 2, 2.2) + TX(24, 38, "Straumhamn kommune, teknisk etat", { s: 18, a: "start", v: 500 }) + strek("M20 52H540", S, 1.4) + [["Eier", "ukjent", "Oddbjørg Kvamme"], ["Søknad", "ikke søkt om", "søkt om i 2023"], ["Funksjon", "ingen", "viser vei"]].map(([a, b, c], i) => TX(24, 86 + i * 42, a, { s: 19, a: "start", v: 700 }) + TX(140, 86 + i * 42, b, { s: 18, a: "start", v: 500, f: GRA }) + strek(`M136 ${80 + i * 42}h${b.length * 9.4 + 8}`, ROD, 2.6) + TX(270, 86 + i * 42, c, { s: 18, a: "start", f: BLA })).join(""), "Skjemaet fra teknisk etat, rettet med blå penn. Eier er endret fra ukjent til Oddbjørg Kvamme, søknad til søkt om i 2023, og funksjon fra ingen til viser vei."), t: "Tingene blir hengende. Kommunen har ansvaret for klemmene.", stor: true },
      `Det mangler bare én ting. På andre siden av Garverveien er det en bussholdeplass uten merke. Oddbjørg har aldri rukket å gjøre noe med den. Hun spør om klassen har tid.`,
      `### Begynn med et spørsmål
      «Jeg vil lage noe i tre» er et ønske. «Hvor lite tre kan holde meg oppe?» er et spørsmål. Et spørsmål forteller deg hva du skal prøve, og når du er ferdig. I oppgaver på skolen heter det gjerne en **problemstilling**. Kan den besvares med ja eller nei, er den for liten. Kan den ikke besvares på seks økter, er den for stor.

      9C sitt spørsmål er: *Hvordan kan en hånd få vite hvilken vei bussen går?*

      ### Fra ønske til plan
      Regn med at noe går galt. Sett av en **femdel** til det. Skriv hva du skal være ferdig med etter hver økt, ikke bare hva du skal gjøre. Det er et **delmål**, og alle delmålene med dato blir en **tidsplan**. «Jobbe med hylla» er ikke et delmål. «Begge sidene er skåret og passer sammen» er.`,
      { f: plan6(), t: "Seks økter på 75 minutter", stor: true },
      { eks: "Klassen har 6 økter à 75 minutter. En femdel er reserve. Hvor mye tid har de til å arbeide?", los: ["6 · 75 = 450 minutter.", "En femdel: 450 : 5 = 90 minutter.", "450 – 90 = 360 minutter til arbeid.", "Hovedjobben må altså ha plass i 360 minutter, og da er skisser og prøver med. Reserven bruker de den siste økta (75 minutter) og 15 minutter til."] },
      `### Runde på runde
      Skisse, prøve, spørre, endre. Én slik runde kalles en **iterasjon**. Mange korte runder slår én lang, for da finner du feilen mens den fortsatt er av papp. Endre helst bare én ting om gangen. Endrer du tre, vet du ikke hvilken som hjalp.

      ### Prøv på den det gjelder
      Første utkast er en plate med bølger for buss, nagler for tall, en leirflate for vent og striper for retning. Klassen er stolt av den. Oddbjørg holder den lenge.

      «Hva er dette?» sier hun.

      «Alt du trenger å vite», sier Jostein.

      «Det er jo en hel avis.» Hun gir den tilbake. «Jeg står i regnet og bussen kommer. Hva er det *ene* jeg lurer på?»`,
      { f: nrti(), t: "Nummer ti", stor: true },
      `Det tok tre utkast til. Den fjerde er en trebit, rund bak og smal foran, med en grop til tommelen. Den peker dit bussen kjører. Det er alt.

      God **tilbakemelding** får du når du spør om noe bestemt. «Hva synes du?» gir deg «fin». «Hvilken vei peker den?» gir deg et svar du kan bruke.`,
      { regel: `**Spør før du fester noe.** Stolper, rekkverk og skilt eies av noen, som regel kommunen. Er det på et hus, er det den som eier huset. Oddbjørg fikk beholde tingene sine fordi kommunen sa ja og overtok ansvaret. Rekkefølgen bør være den motsatte: ja først, klemmer etterpå.

      **Lag ikke noe som ligner offisielle merker.** I gater og på stasjoner ligger det felt du kan kjenne med foten og stokken. Riller på langs betyr *følg meg*. Rader med knotter betyr *stopp, her er det fare*. De er like overalt etter en standard, og folk stoler på dem med livet. En hjemmelaget prikkeplate på feil sted kan sende noen ut foran en buss. Det du lager, skal være et tillegg, avtalt med dem som skal bruke det.`, navn: "Før noe henges opp ute" },
      { f: felt(), t: "To felt du ikke skal kopiere, men kjenne igjen", stor: true },
      { tab: [["Loggen", "Slik", "Ikke slik"], ["Gjorde", "Pusset forsiden med 80, 120 og 240", "Jobbet med tre"], ["Oppdaget", "Tommelen gled, gropa var for grunn", "Det gikk bra"], ["Neste gang", "Gropa ned til 6 mm, prøv med hansker", "Fortsette"]] },
      `Andre har arbeidet lenge med ett spørsmål. Claude Monet malte de samme høystakkene om og om igjen gjennom en høst og en vinter. Han spurte ikke hva en høystakk er. Han spurte hva lyset gjør.`,
      `Den som laget denne rustningen, hadde et annet spørsmål: Hvordan kan noe være hardt nok til å stoppe en pil og mykt nok til å bevege seg i? Svaret ble hundrevis av små lakkerte plater som er bundet sammen med silkesnorer.`,
      { rad: [{ f: F.kunstverk("hoystakker", { tittel: true, maks: 380 }), t: "Se på skyggene. Hvilken farge har de egentlig?" }, { f: F.kunstverk("rustning", { tittel: true, maks: 260 }), t: "Hvor kan den bøye seg? Hvor kan den ikke?" }] },
      verksted(20, "En ting for hånda", { tid: "seks økter à 75 minutter", trenger: "materiale etter valg (tre, leire, tekstil, metall, resirkulert), papp eller leire til skisser, pussepapir 80, 120 og 240, det verktøyet planen din sier, bind for øynene.", bytt: "Kort tid? Lag den i papp og hyssing på to økter. Spørsmålet er det samme.", trygt: "Bind for øynene bare når du *kjenner* på ferdige prøver, sittende. Aldri ved verktøy, trapper eller i trafikken." }),
      `1. **Finn.** Gå til et sted du bruker hver dag. Stå stille, lukk øynene, og kjenn etter mens en venn passer på. Hva er vanskelig å finne eller forstå med hånda? En bryter, en hylle, ditt eget skap, den riktige krydderboksen.
      2. Skriv spørsmålet ditt: *Hvordan kan en hånd få vite at …?*
      3. **Skisse** tre utkast i papp eller leire. Ikke tegn dem. Øynene liker andre ting enn fingrene.
      4. La to prøve med øynene igjen. Spør bare: «Hva forteller den deg?» Ikke forklar.
      5. **Prøv** materialet. Vått, kaldt, med votter på.
      6. **Lag** den. Ta kantene først. Vent med farge til sist, og velg den med kontrast, så også svaksynte har nytte av den.
      7. **Spør eieren av stedet.** Først når du har fått ja, fester du den, og bare slik at den kan tas ned uten merker.
      8. Skriv i prosessboka hva du forkastet, og hvorfor.`,
      etter("en ny person forstår hva den sier med hånda alene, på under ti sekunder", "Må du forklare den, er det for mange beskjeder. Ta bort alle unntatt én", "Lag nummer to i samme «språk», slik at den som kjenner den ene, forstår den andre"),
      `«Hvor har du lært å merke av sånn?» spør Tarek mens hun kjenner over den siste utgaven.

      «På Valen», sier Oddbjørg. «Vi risset i plata før vi klippet. Da kunne du finne streken med neglen når lyset var dårlig.» Hun gir ham trebiten. «Der var lyset alltid dårlig.»`
    ], oppg: [
      { grad: 1, sp: "Gjør om til et spørsmål: «Jeg vil lage noe med gamle bukser.»", svar: "For eksempel: Hvordan kan en bukse bli til noe som tåler enda ti år? Hvor mange lommer kan én veske ha?" },
      { grad: 2, sp: "Delmål eller bare et ønske? a) Bli ferdig med det meste. b) Alle fire hjørner er limt og i vinkel. c) Jobbe videre med lampa. d) To prøver av glasuren er brent.", svar: "b) og d) er delmål, for du kan se om de er nådd. a) og c) er ønsker." },
      { grad: 4, sp: "Naboen din vil hjelpe en venn som ikke ser, og limer hjemmelagde prikkeplater på fortauet foran huset. Hva er galt med ideen, og hva ville du foreslått?", svar: "Knotter i bakken betyr stopp eller fare, så platene gir feil beskjed. De kan også løsne og bli noe å snuble i, og fortauet eies av kommunen. Forslag: Spør vennen hva som trengs, og ta det opp med kommunen. Et merke på naboens egen port kan de avtale selv." },
      { grad: 2, sp: "Du har 5 økter à 60 minutter. Hvor mye reserve bør du ha når du setter av en femdel?", svar: "5 · 60 = 300 minutter. 300 : 5 = 60 minutter, altså én hel økt." },
      { grad: 3, sp: "Skriv om loggen: «I dag jobbet jeg med maska. Det gikk ganske bra.» Ta med gjorde, oppdaget og neste gang.", svar: "For eksempel: Gjorde: la tre lag papir over nesa. Oppdaget: Det sprakk der papiret lå på langs. Neste gang: små biter på kryss, og tørk mellom lagene." },
      { grad: 4, sp: "Hvorfor var det fjerde utkastet til nr. 10 bedre enn det første, selv om det sa mindre? Finn et verk i boka der det samme gjelder.", svar: "Det svarte på det ene brukeren trengte å vite, fort og uten forklaring. Det samme gjelder plakaten med ett blikkfang i 2B, og Hammershøis nesten tomme rom i kapittel 3. Et godt svar viser *hva* som er utelatt, og hvorfor det hjelper." },
      { grad: 5, sp: "Lag en plan for ditt eget fordypningsarbeid: spørsmål, tre prøver, seks økter med mål, reserve og hvem du skal prøve det på.", svar: "En god plan har et spørsmål som kan besvares ved å lage noe, prøver som kan mislykkes, et tydelig mål for hver økt, en femdel reserve og en person som ikke er i vennegjengen din." }
    ] },

    { navn: "Vise fram, vurdere og avslutte", km: "KM13551", inn: [
      `Det gamle lønningskontoret er 3,2 ganger 2,6 meter. I kapittel 3 bygget du det i målestokk. Nå blir det brukt. Klassen har malt veggene mørke, satt en hylle på 90 cm langs den ene veggen og festet et tau på gulvet.

      Det er ingen lamper. Ved døra henger det en plakat med store bokstaver og et stykke tynn plast med punktskrift. På begge står det *Ta på*.`,
      { f: rommet(), t: "Utstillingen, sett fra siden", stor: true },
      `### Hvem er den for?
      En utstilling er et møte, og du bestemmer hvordan det blir.

      - **Rekkefølge:** Hva møter de først? Hva tar de med seg ut?
      - **Høyde:** Bilder henger vanligvis med midten rundt 150 cm over gulvet. Det passer for voksne som står. Barn og folk i rullestol har øynene lavere.
      - **Luft:** To ting tett sammen snakker med hverandre. Vil du ikke det, må de stå lenger fra hverandre.
      - **Lys:** Fra siden for det som har form, jevnt for det som er flatt.
      - **Skilt:** Navn, tittel, materiale, år. Høyst femti ord til.`,
      { f: F.utstilling({ maal: true }), t: "En vanlig utstilling for øyne. Regn ut plasseringen før du slår i den første spikeren.", stor: true },
      { eks: "En vegg er 420 cm. Tre bilder på 60 cm skal henge med like stor avstand mellom hverandre og ut til kantene. Hvor stor blir avstanden?", los: ["Bildene: 3 · 60 = 180 cm.", "Igjen: 420 – 180 = 240 cm.", "Tre bilder gir fire mellomrom: 240 : 4 = 60 cm.", "Vil du at bildene skal høre sammen, kan du ha 30 cm mellom dem og resten på sidene: (240 – 60) : 2 = 90 cm."] },
      `### Prosessboka
      Du får ikke karakter for hvor flink du var fra før, og heller ikke for hvor fint det ble. Vurderingen ser på hva du kan, og da må du *vise* det. Prosessboka er beviset ditt. Den skal ha med det som ikke virket.

      Spør læreren om **vurderingskriteriene** før du begynner, ikke etterpå. De sier hva som blir sett etter, og hva som skal til. Mot slutten av året kan du samle det beste i en **portefølje**: et utvalg, ikke alt, der hvert arbeid har en grunn til å være med. Til hvert av dem hører en **refleksjon**. Den forteller ikke hva du gjorde, for det ser vi. Den forteller hva du tenkte, hva du lærte, og hva du ville gjort nå.`,
      { tab: [["Dette viser du", "med dette i boka"], ["at du kan teknikken", "prøver med mål, tid og materiale"], ["at du kan velge", "to løsninger og grunnen til at du tok den ene"], ["at du lærer av feil", "et foto av det som sprakk, og hva du endret"], ["at du ser sammenhenger", "et verk som hjalp deg, og på hvilken måte"], ["at du kan fagordene", "tekst ved bildene, ikke bare bilder"]] },
      `Skal du **vurdere andre**, så begynn med det du ser, og ikke med det du liker. Tre setninger holder: *Jeg legger merke til … Det får meg til å … Hva skjer om du …?* Den siste er en gave. Den som får den, kan la være å bruke den.`,
      { feil: "«Jeg liker det.» «Fint.» «Litt rotete, kanskje?»", rett: "«Jeg legger merke til at øyet mitt går til hjørnet først. Det får meg til å overse ansiktet. Hva skjer om du gjør hjørnet mørkere?»" },
      { regel: `Når arbeidet er ferdig, har du tre valg: gi det bort, ta det med hjem, eller ta det fra hverandre og bruke materialene igjen. Å la det ligge i hylla til august er ikke et av dem.`, navn: "Etterpå" },
      skisse(9, "det samme en gang til", `Finn fram skissebok 1. Der tegnet du et egg eller en appelsin i tre toner. Tegn det samme nå, på samme størrelse ark, med samme blyant og like lang tid. **Ikke se på den gamle før du er ferdig.**

      Legg dem ved siden av hverandre. Skriv tre ting du gjør annerledes, og én ting du gjorde bedre den gangen. Den finnes nesten alltid.`),
      { gjor: `45 minutter, alene.

      1. Legg alle arbeidene fra i år ut på et bord. Ta et bilde ovenfra.
      2. Sorter dem etter hva du lærte *mest* av. Ikke hva som ble best.
      3. Velg tre. Skriv ett skilt til hver: tittel, materiale og én setning som begynner med «Her fant jeg ut at …».
      4. Skriv én ting du vil bli god på i tiende, som et spørsmål.`, navn: "Prøv det: årets register" },
      `### Torsdag 10. juni
      Det kommer førti mennesker, og det er plass til seks. De står i kø i verkstedet og drikker kaffe. Kåre går inn med slips. Kvinnen fra Straumhamn Avis går inn uten kamera, for det er ikke noe å ta bilde av.

      Inne hører du bare folk som puster og fingre som finner noe. «Å», sier noen. «Å, det er *trinn*.»

      Oddbjørg står utenfor. Hun har sett den før. Tarek spør om hun skal lage flere.

      «Ni var alt som trengtes», sier hun. «Ti, nå.» Hun finner dørkarmen, og tommelen legger seg i det blanke feltet som om den bodde der. «Men dere må gjerne male den stolpen ferdig.»

      Etterpå går Åsne hjem den lange veien. Ved bakeriet stopper hun, lukker øynene og legger hånda på Pinnsvinet. Hun tar et halvt skritt til venstre.

      Stolen står akkurat der den skal.`,
      { gjor: `1. Hva er *duodji*, og hvilket språk er ordet på?
      2. Nevn de fire måtene protestkunst kan si nei på.
      3. Hvor lenge varer opphavsretten?
      4. Hvor mange trykk trenger du på 32 × 24 cm med en rapport på 8 × 8 cm?
      5. Hvor mye reserve setter du av i en plan?
      6. Hvor høyt henger midten av et bilde vanligvis?

      Svarene står i 5A (1), 5B (2), 5C (3 og 4), 5E (5) og 5F (6).`, navn: "Test deg selv uten å bla" }
    ], oppg: [
      { grad: 1, sp: "Hvilke opplysninger skal stå på et skilt ved et verk?", svar: "Navn, tittel, materiale (teknikk) og år." },
      { grad: 2, sp: "En vegg er 350 cm. To bilder på 70 cm skal ha like store mellomrom. Hvor store?", svar: "350 – 140 = 210 cm. To bilder gir tre mellomrom: 210 : 3 = 70 cm." },
      { grad: 3, sp: "Skriv en tilbakemelding på et arbeid i klassen med de tre setningene.", svar: "Et godt svar begynner med noe du kan peke på, sier hva det gjør med deg, og slutter med et ekte spørsmål. Unngå «fint» og «liker»." },
      { grad: 4, sp: "Utstillingen til 9C er mørk. Hvem blir den vanskeligere for, og hva kan de gjøre uten å slå på lyset?", svar: "Den som er døv eller tunghørt og trenger å se munnen eller hendene til den som snakker, den som ser litt, og den som blir redd i mørket. De kan ha en lys runde først, et tau å følge, noen å gå sammen med, og bilder av rommet utenfor. Fri utgang må alltid være tydelig, og rømningsveien må være merket." },
      { grad: 5, sp: "Skriv registerkortet til en av de ni tingene på nytt, slik det burde sett ut i januar. Ta med det du *ikke* vet.", svar: "Et godt kort skiller mellom målt, observert og ukjent. For eksempel: «Nr. 5. Kobberplate, drevet. 91 cm over bakken. Tolv hakk under. Blankt felt øverst, trolig slitt av berøring. Bruk: ikke kjent, ikke undersøkt med hånda.»" }
    ] }
];
}
