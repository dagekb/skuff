/* Naturfag 6, kapittel 3: Hvor er det grønne? Skilt nr. 88 (soppen som plante), nr. 91 (ugress) og nr. 96 (samiske redskaper «fra gamle dager»).
   Notat 3 om nummer 47: skorpelaven er 30 mm bred og vokser under 1 mm i året, og klumpen ble levert til skolen høsten 1934 fra Tindbreen. Jernbruket startet i 1912. */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, skilt, NOTAT, diagram, LAVFLEKK } = BOKER["natur-6"].v;
const dyr = (id, x, y, b) => inn(F.dyr(id, { b: 100 }), x - b / 2, y - b / 2, b, b);
// Bestemmelsesnøkkel for smådyr under en stein
const nokkel = (o = {}) => { const sp = (x, y, b, t) => R(x - b / 2, y - 24, b, 48, "#eaf0ff", 22, 3, "#2459b8") + TX(x, y + 7, t, { s: 18 }), sv = (x, y, t) => TX(x, y, t, { s: 16.5, f: "#b5321b", halo: "#fff" }), l = (a, b, c, d) => strek(`M${a} ${b}L${c} ${d}`, "#7a83a0", 3), d = (id, x, n) => R(x - 58, 214, 116, 118, "#fbf8ef", 12, 2.4) + dyr(id, x, 268, 92) + TX(x, 324, n, { s: 16 });
  return fig(680, 340, l(340, 32, 130, 118) + l(340, 32, 470, 118) + l(130, 118, 66, 214) + l(130, 118, 196, 214) + l(470, 118, 330, 214) + l(470, 118, 470, 214) + l(470, 118, 612, 214) + sp(340, 30, 190, "Har det bein?") + sp(130, 122, 190, "Har det hus?") + sp(470, 122, 230, "Hvor mange bein?") + sv(214, 84, "nei") + sv(426, 84, "ja") + sv(76, 186, "nei") + sv(190, 186, "ja") + sv(374, 186, "seks") + sv(470, 186, "åtte") + sv(566, 186, "tretti eller flere")
    + d("meitemark", 66, "meitemark") + d("snegle", 196, "snegl") + d("maur", 330, "maur") + d("edderkopp", 470, "edderkopp") + d("skolopender", 612, "skolopender"), "En bestemmelsesnøkkel. Første spørsmål er om dyret har bein. Nei fører til spørsmålet om det har hus: meitemark eller snegl. Ja fører til hvor mange bein: seks er maur, åtte er edderkopp, tretti eller flere er skolopender", 620); };
// Snitt gjennom en lav
const lavsnitt = () => { const traad = (n, y0, y1, w) => seri(n, i => { const x = 34 + (i * 53) % 380, y = y0 + (i * 37) % (y1 - y0); return strek(`M${x} ${y}c14 ${-10 + (i % 3) * 10} 26 ${8 - (i % 4) * 7} ${36 + (i % 3) * 8} ${(i % 2) * 8 - 4}`, "#c9a56b", w); });
  return fig(660, 262, R(20, 24, 420, 158, "#fdf4df", 6, 0) + R(20, 24, 420, 26, "#d8b06f", 6, 0) + seri(42, i => strek(`M${24 + i * 10} 48V28`, "#a87a37", 2)) + traad(30, 58, 100, 3.4) + seri(24, i => C(40 + (i * 71) % 384, 66 + (i * 29) % 32, 9, "#59b85a", 2) + C(37 + (i * 71) % 384, 63 + (i * 29) % 32, 2.6, "#bdeab0", 0)) + traad(34, 112, 172, 3.4) + P("M20 182C70 176 100 190 160 184C230 178 280 192 340 184C380 180 410 188 440 182V250H20Z", "#9aa0ab", 2.6) + seri(12, i => C(40 + (i * 83) % 390, 206 + (i * 17) % 36, 3 + i % 3, "#7d8492", 0)) + R(20, 24, 420, 226, "none", 6, 3)
    + [["skinn av tette sopptråder", 37], ["grønnalger lager sukker", 82], ["løse sopptråder\nholder på vannet", 140], ["stein", 222]].map(([t, y]) => strek(`M440 ${y}H466`, S, 2.4) + C(440, y, 4, S, 0) + TX(474, y + 6, t, { s: 17, a: "start" })).join(""), "Snitt gjennom en lav på en stein. Øverst er et tett lag av sopptråder. Under det ligger grønnalgene, og nederst er det løse sopptråder ned mot steinen", 580); };
// Laven på nummer 47 mot en linjal
const lavmaal = () => fig(470, 344, R(0, 0, 470, 274, "#6d5142", 10, 0) + seri(13, i => E(26 + (i * 97) % 430, 22 + (i * 71) % 236, 36, 20, "#5a4236", 0)) + G(235, 168, 5.05, P(LAVFLEKK, "#c3cf6a", .7, "#3d4422") + seri(46, i => { const r = 20 * Math.sqrt((i + .5) / 46), a = i * 2.4; return C(-5 + r * 1.12 * Math.cos(a), -9 + r * .92 * Math.sin(a), .7 + (i % 3) * .3, "#33361f", 0); })) + R(14, 278, 442, 58, "#ffe08a", 4, 2.6) + seri(41, i => strek(`M${30 + i * 10} 278v${i % 10 ? i % 5 ? 10 : 15 : 22}`, S, i % 10 ? 1.4 : 2.6)) + seri(5, i => TX(30 + i * 100, 322, i < 4 ? String(i) : "4 cm", { s: 18, a: i < 4 ? "middle" : "end" }).replace("<text x=\"430\"", "<text x=\"450\"")) + strek("M80 26V278M380 26V278", "#fff", 2.4, 'stroke-dasharray="6 6"'), "En gulgrønn lavflekk på den brune klumpen, målt med linjal. Den går fra 0,5 til 3,5 centimeter", 380);
// Brød i fire poser etter åtte dager
const muggposer = () => { const pose = (x, mengde, t, f) => R(x, 14, 150, 178, "#eef6fb", 10, 2.6, "#6b93ab") + R(x, 14, 150, 13, "#4f86c6", 6, 2, "#2f5f94") + P(`M${x + 24} 168V86C${x + 6} 76 ${x + 14} 46 ${x + 40} 48C${x + 60} 38 ${x + 92} 38 ${x + 112} 48C${x + 138} 46 ${x + 144} 76 ${x + 126} 86V168Z`, f, 3, "#8a5a2b") + seri(mengde, i => { const q = x + 40 + (i * 37) % 72, y = 72 + (i * 53) % 84; return C(q, y, 7 + (i * 5) % 9, i % 3 ? "#5f8f7a" : "#dfe7df", 1.6, "#3c5f50") + C(q + 2, y - 1, 3, "#8fbba6", 0); }) + TX(x + 75, 218, t, { s: 17 }); return fig(700, 252, pose(10, 2, "tørt\ni skapet", "#efcf9b") + pose(186, 13, "fuktig\ni skapet", "#efcf9b") + pose(362, 1, "fuktig\ni kjøleskapet", "#efcf9b") + pose(538, 0, "fuktig\ni fryseren", "#efcf9b"), "Fire poser med brødskiver etter åtte dager. Den tørre i skapet har to muggflekker, den fuktige i skapet har mange, den i kjøleskapet har én, og den i fryseren har ingen", 600); };
// To ruter på en kvadratmeter
const ruter = () => { const pl = (id, x, y, b = 72) => inn(F.plante(id, { b: 100, bunn: false }), x - b / 2, y - b / 2, b, b), rute = (x, t, l) => R(x, 34, 300, 230, "#cfe6b0", 4, 0) + strek(`M${x + 100} 34V264M${x + 200} 34V264M${x} 111H${x + 300}M${x} 188H${x + 300}`, "#ffffff", 2) + l.map(([id, a, b]) => pl(id, x + a, 34 + b)).join("") + R(x, 34, 300, 230, "none", 4, 5, "#8a5a34") + TX(x + 150, 24, t, { s: 19 });
  return fig(640, 272, rute(6, "Rute A: plenen", [["lovetann", 50, 40], ["lovetann", 246, 150], ["klover", 150, 118], ["klover", 60, 186], ["lovetann", 152, 200], ["klover", 250, 46]]) + rute(334, "Rute B: enga", [["prestekrage", 44, 40], ["prestekrage", 254, 110], ["blaklokke", 122, 48], ["klover", 200, 42], ["tiriltunge", 58, 116], ["engsoleie", 146, 122], ["blaklokke", 250, 190], ["klover", 100, 192], ["engsoleie", 256, 42], ["tiriltunge", 180, 196], ["lovetann", 40, 196]]), "To ruter på en kvadratmeter. I plenen vokser det løvetann og kløver mellom gresset. I enga vokser det seks slags blomster", 600); };
// Is og hav
const albedo = () => { const sol = x => C(x, 46, 24, "#ffd23f", 3) + seri(8, i => { const a = i * Math.PI / 4; return strek(`M${rd(x + 31 * Math.cos(a))} ${rd(46 + 31 * Math.sin(a))}L${rd(x + 40 * Math.cos(a))} ${rd(46 + 40 * Math.sin(a))}`, "#e0a010", 3.4); }); const del = (x, t, inni) => `<g transform="translate(${x} 0)">${R(0, 0, 336, 250, "#cfe9f8", 12, 0)}${inni}${R(0, 0, 336, 250, "none", 12, 2.4)}</g>` + TX(x + 168, 278, t, { s: 17.5 });
  return fig(700, 290, del(4, "Isen sender mesteparten tilbake", P("M0 190H336V250H0Z", "#1f5f94", 0) + P("M20 196L46 164L120 158L210 166L292 156L320 196L286 212H60Z", "#fff", 3) + strek("M80 186L130 180M190 188L250 182", "#b9d6e8", 3) + sol(50) + pil(82, 74, 160, 152, "#f08a00", 9) + pil(180, 150, 282, 40, "#f08a00", 7.5)) + del(360, "Havet tar opp mesteparten", P("M0 170C40 160 60 178 100 170C140 160 170 178 210 170C250 162 290 178 336 168V250H0Z", "#1f5f94", 3) + sol(50) + pil(82, 74, 160, 158, "#f08a00", 9) + pil(176, 158, 250, 82, "#f08a00", 2.4) + pil(166, 178, 166, 232, "#ff6a45", 9) + TX(236, 218, "varme", { s: 18, f: "#fff" })), "Til venstre treffer sollys hvit is, og mesteparten blir sendt tilbake. Til høyre treffer sollys mørkt hav, og mesteparten blir tatt opp som varme", 620); };
// To snøprofiler
const snoprofil = () => { const lav = (x, y) => strek(`M${x} ${y}v-13M${x} ${y - 6}l-7 -8M${x} ${y - 6}l7 -8`, "#e9efc9", 3.4), prof = (x, god) => `<g transform="translate(${x} 0)">${R(0, 0, 326, 262, "#c9dff0", 12, 0)}${god ? P("M0 116C60 108 110 116 150 118C176 122 178 196 200 206H284C300 180 304 124 326 118V236H0Z", "#f7fbff", 2.6, "#8fb0c8") : P("M0 116C90 108 240 122 326 114V236H0Z", "#f7fbff", 2.6, "#8fb0c8")}${god ? strek("M0 148C50 142 110 150 158 150", "#a9c5da", 2.4, 'stroke-dasharray="7 6"') : strek("M0 148C90 142 240 152 326 146", "#a9c5da", 2.4, 'stroke-dasharray="7 6"')}${P("M0 220H326V262H0Z", "#6b4a2f", 0)}${seri(13, i => lav(14 + i * 25, 222))}${god ? "" : R(0, 204, 326, 9, "#7fc4ec", 0, 2, "#2f7fb0")}${inn(F.dyr("rein", { b: 100 }), god ? 176 : 196, god ? 98 : 6, 118, 118)}${R(0, 0, 326, 262, "none", 12, 2.4)}${TX(14, 137, god ? "vahca" : "vahca", { s: 17, a: "start", f: "#24547a" })}${TX(14, 178, "løs muohta", { s: 17, a: "start", f: "#24547a" })}${god ? "" : TX(240, 196, "skárta", { s: 17, f: "#17618f" })}</g>`;
  return fig(676, 290, prof(4, true) + prof(346, false) + TX(167, 284, "Reinen graver seg ned til laven.", { s: 16.5 }) + TX(509, 284, "Is på bakken stenger maten inne.", { s: 16.5 }), "To snitt gjennom snøen. Til venstre har reinen gravd en grop i løs snø ned til laven. Til høyre ligger det et islag, skárta, over laven, og reinen kommer ikke til", 620); };
// Tidslinja for laven
const lavtid = () => { const X = a => 40 + (a - 1895) / 45 * 600; return fig(680, 156, strek("M40 92H650", S, 4) + seri(10, i => { const a = 1895 + i * 5; return strek(`M${X(a)} 86v12`, S, 2) + (a % 10 === 0 ? TX(X(a), 118, a, { s: 16, v: 600 }) : ""); }) + R(X(1904), 74, X(1934) - X(1904), 18, "#b9cf4e", 4, 2.4) + TX((X(1904) + X(1934)) / 2 - 50, 62, "laven vokser i minst 30 år", { s: 17 }) + pil(X(1934), 34, X(1934), 70, "#c0391f", 4) + TX(X(1934), 26, "1934: levert skolen", { s: 17, f: "#c0391f" }) + pil(X(1912), 148, X(1912), 100, "#2459b8", 4) + TX(X(1912) + 12, 148, "1912: jernbruket starter", { s: 17, a: "start", f: "#2459b8" }), "Tidslinje fra 1895 til 1940. Laven må ha begynt å vokse senest i 1904. Jernbruket startet i 1912, og klumpen ble levert i 1934", 600); };
BOKER["natur-6"].mer = [...(BOKER["natur-6"].mer || []), () => [

/* ==================== 3 ALT SOM LEVER ==================== */
{ navn: "Hvor er det grønne?", f: skilt(88, "Rød fluesopp", ["Soppene er de laveste plantene.", "De mangler blad, blomst og frø."], ["Hvor er det grønne?  M.F."]),
  laer: ["sortere det som lever etter slektskap, og bruke en bestemmelsesnøkkel", "forklare hva sopp og bakterier er, og hva de gjør i naturen og i maten", "forklare hvorfor biologisk mangfold betyr noe, og hva som truer det", "beskrive livet i nord og hvordan tradisjonell kunnskap og forskning hjelper hverandre"],
  inn: [
    `Den tredje hylla lukter støv og gammelt lim. Her står en utstoppet oter, tolv glass med insekter og en rød fluesopp av voks.

Det overlærer Krag skrev om soppen, sto i mange lærebøker i 1951. Sopp vokser opp av jorda og står stille. Hva skulle den ellers være enn en plante?

M.F. stilte spørsmålet som avgjør saken. Planter er grønne fordi de lager maten sin selv med lys. Hvor er det grønne i en sopp?

Å spørre *hvem hører sammen?* er noe av det viktigste biologer gjør. Svaret forteller hvordan noe lever, hva det trenger, og hvem det er i slekt med.`
  ],
  del: [
  { navn: "Hvem er i slekt med hvem?", ferd: ["nf6-systematikk"], antall: 1, inn: [
    `Forskere har gitt navn til rundt to millioner arter, og nye blir funnet hver uke. Kanskje finnes det fire ganger så mange. Skal noen kunne finne fram blant dem, må de være sortert. Fagområdet som gjør det, heter **systematikk**.

Du kan sortere dyr på mange måter: etter farge, størrelse eller hvor de bor. Men da havner blåhvalen sammen med sardinen og flaggermusa sammen med svalen. Biologene sorterer etter **slektskap**. Alt som lever, stammer fra de samme forfedrene langt tilbake i tid. Arter som skilte lag for kort tid siden, er nære slektninger. Arter som skilte lag for lenge siden, er fjerne.`,
    { f: F.bilde("systematikk", { navn: true, anim: false }), stor: true, t: "Livets store familie. Følg greinene nedover: Der to greiner møtes, hadde gruppene felles forfedre." },
    `Fire av gruppene bør du kunne:

- **Planter** lager maten sin selv av vann, karbondioksid og sollys.
- **Dyr** må spise andre levende ting.
- **Sopp** suger opp næring fra det de vokser i.
- **Bakterier** har bare én celle, og cellen har ingen kjerne.

På figuren er det to til. **Arkeer** har også bare én celle uten kjerne, og mange av dem lever på svært varme eller salte steder. **Protister** er en blandet gruppe med blant annet amøber og mange alger.`,
    { tenk: "Se på figuren. Er soppen nærmest i slekt med plantene eller med dyrene?", svar: "Med dyrene. Greinene til sopp og dyr møtes høyere oppe enn greinen til plantene." },
    `### Dyr med ryggrad

Dyr som har ryggrad, kalles **virveldyr**. De er delt i fem grupper.`,
    { f: F.bilde("virveldyr", { navn: true, anim: false }) },
    { tab: [["Gruppe", "Puster med", "Huden", "Ungene"], ["fisker", "gjeller", "skjell", "egg i vann, de fleste"], ["amfibier", "gjeller som små, lunger og hud som voksne", "tynn og fuktig", "egg i vann"], ["krypdyr", "lunger", "tørre skjell", "egg på land, noen føder"], ["fugler", "lunger", "fjær", "egg med hardt skall"], ["pattedyr", "lunger", "hår eller pels", "får melk"]] },
    { eks: "Nisa lever i havet, har finner og glatt hud. Hvilken gruppe hører den til?", los: ["Finner og et liv i vann ligner på fisk. Men *hvor* et dyr bor, er ikke et kjennetegn på gruppa.", "Se i tabellen: Nisa puster med lunger og må opp for å hente luft. Da er den ikke en fisk.", "Ungen drikker melk. Det gjør bare pattedyr.", "**Svar:** Nisa er et pattedyr. Den har noen få værhår på snuten når den blir født, og inni finnene er det fingerbein."] },
    `Nisa og torsken ligner hverandre fordi de lever på samme måte, ikke fordi de er nære slektninger. En kropp som er formet som en dråpe, glir lett gjennom vannet, og den formen har oppstått flere ganger.

### Dyr uten ryggrad

Nesten alle dyrearter mangler ryggrad. Den største gruppa er **leddyrene**. De har et hardt skall utenpå kroppen og bein med ledd. Tell beina, så er du godt i gang.`,
    { f: F.bilde("leddyr", { navn: true, anim: false }), side: true },
    `- **Insekter** har seks bein og kroppen delt i tre: hode, bryst og bakkropp.
- **Edderkoppdyr** har åtte bein. Flått og midd hører også hit.
- **Krepsdyr** har ofte ti bein eller flere, og de fleste bor i vann. Krabbe, reke og hummer har ti. Skrukketrollet har fjorten og er et krepsdyr som har flyttet på land.
- **Mangefotinger** har mange like ledd med bein på hvert.`,
    `### To ord som virker i hele verden

Den svenske naturforskeren **Carl von Linné** fikk på 1700-tallet orden på navnene. Hver art har et latinsk navn på to ord. Det første er **slekten**, det andre er **arten**. Rødreven heter *Vulpes vulpes* og fjellreven *Vulpes lagopus*. Du ser med en gang at de er i samme slekt. Og når en forsker i Japan leser *Vulpes lagopus*, vet hen nøyaktig hvilket dyr det gjelder.

Linné sorterte etter det han kunne se. I dag sammenligner forskere også **arvestoffet** (DNA), oppskriften som ligger i cellene. Jo likere oppskriftene er, desto nærmere slekt. Det har gitt noen overraskelser. Fuglenes nærmeste slektninger som lever i dag, er krokodillene.

### Når du ikke vet hva du har funnet

Da bruker du en **bestemmelsesnøkkel**. Den stiller ett spørsmål om gangen, og svaret sender deg videre til det bare er ett navn igjen.`,
    { f: nokkel(), stor: true, t: "En enkel nøkkel for fem smådyr du kan finne under en stein." },
    { feil: "Mange tror at edderkopper er insekter.", rett: "Tell beina: Edderkoppen har åtte og insektet seks. Edderkoppen har heller ikke vinger eller følehorn. Begge er leddyr, men de hører til hver sin gruppe." },
    { gjor: "**Du trenger:** ti små ting fra pennalet, verktøykassa eller syskrinet, papir og blyant.\n\n**Problem:** Kan en som aldri har sett tingene før, finne riktig navn med nøkkelen din?\n\n1. Finn et spørsmål som deler tingene i to grupper som er omtrent like store. Det må ha svarene ja og nei.\n2. Del hver gruppe på nytt til det er én ting igjen i hver.\n3. Tegn nøkkelen. Skriv navnene på tingene nederst.\n4. La en annen prøve med tre ting. Skriv ned hvor hen gikk feil.\n\n**Forklaring:** «Er den stor?» er et dårlig spørsmål, for folk svarer ulikt. «Er den lengre enn 5 cm?» kan alle svare likt på. Gode kjennetegn kan måles eller telles.", navn: "Undersøkelse: lag en nøkkel som virker" }
  ], oppg: [
    { grad: 1, sp: "Hvilken gruppe av virveldyr hører de til?\n\na) hoggorm\n\nb) padde\n\nc) flaggermus\n\nd) pingvin\n\ne) sild", svar: "a) krypdyr, b) amfibium, c) pattedyr, d) fugl, e) fisk" },
    { grad: 2, sp: "Bruk nøkkelen i kapitlet. Du finner et dyr med åtte bein og et annet uten bein og uten hus. Hva kommer du fram til?", svar: "Edderkopp og meitemark" },
    { grad: 3, sp: "Her er fire latinske navn: *Canis lupus* (ulv), *Lynx lynx* (gaupe), *Canis aureus* (gullsjakal), *Vulpes vulpes* (rødrev).\n\na) Hvilke to er nærmest i slekt?\n\nb) Hvordan kan du se det?", svar: "a) Ulven og gullsjakalen. b) De har det samme første ordet, *Canis*, og hører altså til samme slekt." },
    { grad: 3, bred: true, sp: "Under steinen sitter det også et skrukketroll. Det har 14 bein.\n\na) Hva skjer når du bruker nøkkelen i kapitlet på det?\n\nb) Tegn den høyre halvdelen av nøkkelen på nytt, så den virker for skrukketrollet også.", linjer: 7, svar: "a) Du stopper ved «Hvor mange bein?», for 14 er ikke et av svarene. Nøkkelen virker bare for de dyrene den er laget for. b) Lag en strek til fra «Hvor mange bein?», med svaret «fjorten», og skriv skrukketroll under." },
    { grad: 4, f: F.artstre(["torsk", { e: "fire bein", g: ["frosk", [["firfisle", "maake"], ["hare", "nise"]]] }]), sp: "Se på slektstreet.\n\na) Hvem er nisa nærmest i slekt med?\n\nb) Er måka nærmest i slekt med firfisla eller med haren?\n\nc) Torsken og nisa har begge finner. Forklar hvorfor de likevel står langt fra hverandre.", svar: "a) Haren. b) Firfisla. c) Finnene har oppstått hver for seg fordi begge lever i vann. Nisa stammer fra dyr med fire bein som levde på land, og det gjør ikke torsken." },
    { grad: 5, sp: "En elev sorterer slik: «dyr som kan fly» (måke, flaggermus, humle) og «dyr som ikke kan fly» (pingvin, hare, maur). Lag en bedre sortering etter slektskap, og forklar hva som var galt med den første.", linjer: 4, svar: "Fugler: måke og pingvin. Pattedyr: flaggermus og hare. Insekter: humle og maur. Å kunne fly har oppstått flere ganger hos dyr som ikke er nære slektninger. Kjennetegn som fjær, melk og antall bein forteller mer om slektskapet." }
  ] },

  { navn: "Sopp og bakterier: ryddegjengen", ferd: ["nf6-sopp"], antall: 1, inn: [
    `I løpet av et år faller det gjerne et tonn eller to med løv, nåler og kvister i en skog så stor som ei fotballbane. Hvor blir det av? Var det ingen som ryddet, ville trærne stått til kvisten i gammelt løv.

Rydderne er **nedbryterne**: sopp, bakterier og smådyr. De spiser det som er dødt, og gjør det om til næring i jorda. Den kan plantene bruke om igjen.`,
    { f: F.bilde("nedbrytere", { navn: true, anim: false }), stor: true },
    `### Soppen er ikke en plante

Det du plukker i skogen, er bare den delen av soppen som sprer sporer. Resten er et nett av tynne tråder i jorda eller i en stokk. Nettet heter **mycel**, og det kan være mange meter bredt.`,
    { f: F.bilde("soppen", { navn: true, anim: false }) },
    `Nå kan vi svare M.F. Det er ikke noe grønt i soppen, for den har ikke **klorofyll** og kan ikke bruke sollyset. Den sender ut stoffer som løser opp maten *utenfor* kroppen, og så suger den næringen inn gjennom trådene. Celleveggene er laget av **kitin**, det samme stoffet som er i skallet til insekter og krabber. Og i stedet for frø lager soppen **sporer**, så små at vinden tar dem.

Flere forskere foreslo at soppen måtte få sin egen gruppe. En av dem var nordmannen **Olav Johan Olsen**, som var så glad i sopp at han tok etternavnet *Sopp*. Han skrev om det allerede på 1890-tallet. Men de fleste lærebøkene holdt på plantene helt til 1960- og 1970-årene. Da forskerne etter hvert kunne lese arvestoffet, viste det seg at soppene er nærmere i slekt med *oss* enn med gresset.`,
    { regel: "En sopp er verken plante eller dyr. Den har ikke fotosyntese, suger opp næring gjennom tråder (**mycel**) og sprer seg med **sporer**.", navn: "Sopp" },
    `### Samarbeid under jorda og på stein

Mange sopper lever sammen med trær. Trådene kler seg rundt røttene og danner **sopprot**. Soppen skaffer treet vann og mineraler fra et mye større område enn røttene når alene. Treet betaler med sukker. Kantarellen er en slik partner. Derfor finner du den der det vokser bjørk, furu eller gran, og derfor er den vanskelig å dyrke i en potte.

En annen slags samarbeid er **lav**. Den ser ut som én plante, men er en sopp og en alge som bor sammen. Algen lager sukker av lyset. Soppen gir et hus som holder på vannet.`,
    { f: lavsnitt(), t: "Snitt gjennom en lav. Tråden og algen klarer seg der ingen av dem kunne levd alene." },
    `Lav kan vokse rett på nakne steiner. De flate som sitter som maling, kalles **skorpelav**. De vokser svært sakte. Den gulgrønne *kartlaven* blir ofte under én millimeter bredere i året. Forskere måler den for å anslå hvor lenge en stein har ligget i dagen, for eksempel etter at en isbre trakk seg tilbake.`,
    { f: lavmaal(), t: "Flekken på nummer 47, målt med linjal." },
    NOTAT(3, "Ravna fant flekken: en gulgrønn skorpelav, 3 cm bred. Vokser den høyst 1 mm i året, har den brukt **minst 30 år**.\n\nI skolens gamle protokoll står det: «Høsten 1934. Mottatt tung sten, funnet ved Tindbreen.» Etter det har klumpen ligget inne, og der vokser ikke laven. Da må den ha ligget ute siden senest 1904. Jernbruket startet i 1912.\n\n**Klumpen lå der før bruket fantes.** Feilkilde: Vi vet ikke sikkert om laven vokser like sakte på jern som på stein.", lavtid()),
    `### Bakterier

En **bakterie** er én eneste celle. Legger du tusen på rad, blir rekka omtrent en millimeter lang. Mange har en lang, tynn tråd som heter **flagell**. Den snurrer som en propell og skyver bakterien framover. I ei teskje hagejord kan det være over hundre millioner.

Bakterier formerer seg ved å dele seg i to. Har de det varmt og har nok mat, kan det ta 20 minutter. Det høres ikke farlig ut, men se hva som skjer når noe dobler seg igjen og igjen:`,
    { tab: [["Timer", "0", "1", "2", "3", "4", "5", "6", "7"], ["Bakterier", "1", "8", "64", "512", "4096", "32 768", "262 144", "2 097 152"]], t: "Fra én bakterie til over to millioner på sju timer." },
    `Ved 4 °C, som i kjøleskapet, går det svært sakte. Derfor skal matrester inn i kulda med en gang.

De fleste bakterier er ufarlige, og mange er nyttige. I tarmen hjelper de deg med å fordøye mat. De lager yoghurt og surkål. **Gjær** er en sopp på én celle som spiser sukker og lager gassen i brøddeigen. Og i 1928 la **Alexander Fleming** merke til at en muggsopp hadde drept bakteriene i en skål han hadde glemt. Det ble starten på **penicillin**, som har reddet millioner av liv.

Men noen bakterier kan gjøre deg syk. Fire vaner stopper de fleste:

- Vask hendene med såpe før mat og etter do.
- Sett maten kaldt.
- Stek kylling og kjøttdeig helt gjennom.
- Bruk en ren kniv og fjøl etter rått kjøtt.`,
    { feil: "Mange tror at du kan se, lukte eller smake om en sopp er giftig.", rett: "Det finnes ingen slik regel. Hvit fluesopp er dødelig og skal lukte og smake helt mildt. Spis bare sopp som en **soppkontroll** har godkjent. Har noen spist feil sopp, ring Giftinformasjonen 22 59 13 00 med en gang, også før de blir dårlige." },
    { visste: "Et av de største levende vesenene på jorda er en honningsopp i en skog i Oregon i USA. Mycelet dekker over 9 km², mer enn tusen fotballbaner, og er trolig flere tusen år gammelt. Oppå bakken ser du bare noen små, brune hatter." },
    { gjor: "**Du trenger:** fire skiver av samme brød, fire poser med lås, teip, vann og en tusj.\n\n**Hypotese:** Hva tror du betyr mest for mugg, fuktighet eller temperatur? Skriv hvorfor.\n\n1. Dynk ti dråper vann på tre av skivene. Den fjerde er tørr.\n2. Legg én skive i hver pose, lås, og teip over låsen. **Posene skal aldri åpnes igjen.** Muggsporer kan være farlige å puste inn.\n3. Sett den tørre og én fuktig i skapet, én fuktig i kjøleskapet og én i fryseren.\n4. Tell flekkene gjennom plasten hver dag i åtte dager. Kast posene uåpnet.\n\n**Resultat:** Tegn et diagram med dager og antall flekker.\n\n**Forklaring:** Muggsopp trenger vann og varme for å vokse. Hvilke to poser må du sammenligne for å si noe om fuktigheten alene?", navn: "Forsøk: hvor trives muggen?" },
    { f: muggposer(), t: "Slik så posene i Tindvik ut etter åtte dager." }
  ], oppg: [
    { grad: 1, sp: "Hva er mycel, og hva er sporer?", svar: "Mycel er nettet av tynne sopptråder i jorda eller veden. Sporer er de bittesmå kornene soppen sprer seg med." },
    { grad: 2, sp: "Bruk tabellen over bakteriene.\n\na) Hvor mange ganger flere blir de på én time?\n\nb) Hvor mange er det etter 3 timer og 20 minutter?", svar: "a) 8 ganger. b) 512 · 2 = 1024" },
    { grad: 3, sp: "Se på bildet av brødposene fra Tindvik.\n\na) Hvilke to poser viser hva fuktigheten betyr?\n\nb) Hvilke tre viser hva temperaturen betyr?\n\nc) Skriv en konklusjon.", svar: "a) Den tørre og den fuktige i skapet. Bare fuktigheten er ulik. b) De tre fuktige: skapet, kjøleskapet og fryseren. c) Muggen vokser best når det er både fuktig og varmt." },
    { grad: 4, sp: "En hogstmaskin fjerner alle trærne i et område. Året etter er det ingen kantareller der. Forklar hvorfor, selv om ingen har plukket dem.", svar: "Kantarellen lever i samarbeid med røttene til trærne og får sukker derfra. Uten levende trær får soppen ikke mat." },
    { grad: 5, sp: "Skriv et nytt skilt til den røde fluesoppen. Det skal forklare hvorfor den ikke er en plante, og ta med minst tre fagord. Skriv også hva du ville gjort for å overbevise en som fortsatt mener at soppen er en plante.", linjer: 6, svar: "For eksempel: «Rød fluesopp, giftig. Soppene er en egen gruppe. De har ikke klorofyll og kan ikke lage mat av lys. Næringen suger de opp med mycelet i jorda, og de sprer seg med sporer.» For å overbevise kan man vise i mikroskop at cellene ikke har klorofyll, at soppen vokser i mørket, og fortelle at arvestoffet ligner mer på dyrenes." }
  ] },

  { navn: "Det store laget", ferd: ["nf6-mangfold"], antall: 1, inn: [
    { f: skilt(91, "Ugress fra skolens mark", ["Prestekrage, blåklokke, tiriltunge.", "Bør fjernes."], ["Humla er uenig.  M.F."]) },
    `Et fotballag med elleve keepere er godt på én ting. Slik er det i naturen også. Humla bærer pollen, soppen rydder, myra holder på regnvannet, og ugla holder musene i sjakk. Når mange ulike arter er med, blir flere jobber gjort. Og når én har en dårlig dag, kan en annen ta over.

**Biologisk mangfold** er all variasjonen i det levende. Den finnes på tre nivåer:

- mange **arter**, fra bakterier til blåhval
- forskjeller **innen** en art, slik ingen katter er helt like
- mange **naturtyper**, som eng, myr, skog, fjell og hav`,
    { f: F.bilde("eng", { navn: true, anim: false }), stor: true, t: "En slåtteeng. Den blir slått sent på sommeren når frøene er modne, og høyet blir tatt vekk." },
    `### Hvorfor betyr det noe for oss?

Pusten din, frokosten din og skapet ditt er fulle av naturens arbeid. Planter og alger lager oksygen. Insekter bestøver epler, bær og raps. Jordlivet holder åkeren i form. Skoger og myrer renser vann og demper flom. Mange medisiner bygger på stoffer som først ble funnet i planter, sopp og bakterier.

Mangfold gir også **trygghet**. Tenk deg to enger. I den ene vokser det nesten bare ett slags gress. I den andre vokser det tretti arter. Kommer det en sykdom som tar nettopp det gresset, står den ene enga brun. Den andre får noen hull som naboene fyller.

Forskjellene *innen* en art virker på samme måte. Når noen få byggplanter i en åker tåler tørke litt bedre enn de andre, er det de som gir frø etter en tørr sommer. Var alle helt like, kunne alle dødd.`,
    { eks: "Ravna og Emil har talt planter i to ruter på 1 m² (figuren under). Hvilken rute har størst mangfold?", los: ["Skill mellom **antall planter** og **antall arter**. Det første er hvor mange individer, det andre er hvor mange *slags*.", "Rute A: 3 løvetann og 3 kløver. Det er 6 planter og 2 arter.", "Rute B: 2 prestekrager, 2 blåklokker, 2 kløver, 2 tiriltunger, 2 engsoleier og 1 løvetann. Det er 11 planter og 6 arter.", "Rute B har størst mangfold fordi den har flest arter. Gresset er ikke med i noen av tellingene, og det må stå i rapporten."] },
    { f: ruter(), stor: true },
    `### Hvordan står det til?

I Norge kjenner vi til nesten **47 000 arter** (2020). Over 2700 av dem er **truet** (2021). Det betyr at de står i fare for å forsvinne fra landet. De er ført opp på **Rødlista**, som eksperter oppdaterer med noen års mellomrom.

Den vanligste grunnen er at artene mister plassen sin: Skog blir hogst, myr blir vei, eng blir plen eller gror igjen.`,
    { f: F.bilde("rodliste", { navn: true, anim: false }), t: "Når leveområdet blir delt i små biter, blir det færre av hver art. Bokstavene er kategoriene på Rødlista." },
    `En annen trussel er **fremmede arter**. Det er arter som mennesker har flyttet, med vilje eller uten å vite det, til steder de ikke kunne kommet av seg selv. Noen har få fiender i sitt nye hjem og sprer seg voldsomt. Hagelupinen gjødsler jorda, så blomstene som tåler lite næring, blir skygget ut. Brunskogsneglen ble funnet i Norge første gang i 1988 og kom trolig med planter og jord.`,
    { f: F.bilde("fremmedarter", { navn: true, anim: false }) },
    `Kongekrabben viser at det ikke alltid er enkelt. Forskere i Sovjetunionen satte den ut i Barentshavet på 1960-tallet for å få mer mat. I Finnmark lever fiskere godt av den. Samtidig spiser den opp mye av dyrelivet på havbunnen. Derfor er det regler som både lar folk fiske den og prøver å stoppe den fra å spre seg videre vestover.

### Hva hjelper?

Naturvernområder, hogst som sparer gamle trær, broer og tunneler for dyr, og bønder som slår enga på gamlemåten, er tiltak som virker. Hvor mye plass naturen skal ha, og hva vi trenger plassen til, er folk uenige om. Det blir avgjort av folkevalgte etter diskusjon. Da er det viktig å *vite* hva som lever der.

Du kan også gjøre noe der du bor: så ville blomster fra ditt eget område, la en løvhaug ligge til pinnsvinet, og aldri slippe ut akvariefisk eller planter i naturen.`,
    { feil: "Mange tror at det er nok å ta vare på de store og søte dyra.", rett: "Pandaen og gaupa får mye oppmerksomhet, men de fleste truede artene i Norge er insekter, sopper, lav og planter. De små gjør mesteparten av arbeidet, og de store er avhengige av dem." },
    { snakk: "Museet eier en gammel eng. Kommunen vil gjerne ha parkeringsplass der, for de som bor i bygda, har problemer med å finne plass når det er arrangement. Hvilke argumenter har hver side? Hva bør dere vite mer om før noen bestemmer seg?" },
    { gjor: "**Du trenger:** fire metermål eller pinner og hyssing, papir og et bilde av vanlige planter.\n\n**Hypotese:** Hvor tror du det er flest arter, i en plen eller i en veikant? Skriv hvorfor.\n\n1. Legg en rute på 1 m × 1 m. Kast en pinne bak ryggen for å velge sted, så du ikke bare velger det fineste.\n2. Tell hvor mange *slags* planter du finner. Du trenger ikke navnene. Kall dem A, B og C, og tegn et blad av hver.\n3. Gjør det samme tre steder i plenen og tre steder i veikanten, der det er trygt.\n4. Regn ut gjennomsnittet for hvert sted.\n\n**Resultat:** Sett tallene i en tabell og et søylediagram.\n\n**Forklaring:** Bruk ordene *slått*, *lys* og *næring*. Hvorfor kaster vi en pinne i stedet for å velge selv?", navn: "Undersøkelse: tell artene i ei rute" },
    { gjor: "**Du trenger:** et rent yoghurtbeger, en spade, en flat stein og fire småstein.\n\n1. Grav begeret ned så kanten er helt i flukt med jorda. Legg den flate steinen over på de fire småsteinene, så det ikke regner ned i.\n2. Sjekk fella etter noen timer, og senest neste morgen. Ingen dyr skal sulte.\n3. Tell beina, og bruk nøkkelen i 3A. Tegn det du finner.\n4. Slipp alle løs på samme sted, og ta opp begeret.\n\nSett en felle i skyggen og en i sola. Fikk du de samme dyra?", navn: "Undersøkelse: hvem går forbi om natta?" }
  ], oppg: [
    { grad: 1, sp: "Hvilke tre nivåer har biologisk mangfold?", svar: "Mange arter, forskjeller innen hver art og mange naturtyper" },
    { grad: 2, f: F.tabell([["Art", "Skogkant", "Plen"], ["løvetann", "2", "9"], ["hvitveis", "7", "0"], ["blåbær", "4", "0"], ["kløver", "1", "6"], ["bregne", "3", "0"]]), sp: "Noen elever har talt planter i to ruter.\n\na) Hvor mange planter er det i hver rute?\n\nb) Hvor mange arter er det i hver?\n\nc) Hvor er mangfoldet størst?", svar: "a) Skogkanten: 17. Plenen: 15. b) Skogkanten: 5. Plenen: 2. c) I skogkanten." },
    { grad: 3, sp: "En bonde har et jorde med bare én sort poteter. Naboen har fem sorter. Et år kommer det en ny sykdom. Hvem er tryggest, og hvorfor?", svar: "Naboen. Når sortene er ulike, er det større sjanse for at noen av dem tåler sykdommen. Er alle like, kan alle bli syke samtidig." },
    { grad: 4, sp: "Lag et årsak-virkning-kart: Hva kan skje videre når humlene i et område blir borte? Ta med minst fire ledd.", linjer: 4, svar: "For eksempel: færre humler → færre blomster blir bestøvet → mindre bær og frø → mindre mat til fugler og mus → færre rovdyr som ugle og røyskatt. Og: færre frø → færre nye blomster neste år → enda mindre mat til humlene." },
    { grad: 5, sp: "Skriv et innlegg på omtrent 100 ord til et møte om enga til museet. Du kan være for å bevare den, for parkeringsplassen eller for en mellomløsning. Bruk minst to fakta fra kapitlet, og svar på ett argument fra den andre siden.", linjer: 7, svar: "Alle standpunkter kan gi full uttelling. Et godt innlegg har minst to riktige fakta (for eksempel om artstall, bestøvning eller at tapt leveområde er den vanligste trusselen), forklarer dem med «fordi», og svarer saklig på et argument fra den andre siden." }
  ] },

  { navn: "Livet i nord", ferd: ["nf6-nordomraadene"], antall: 1, km: "KM13845", inn: [
    { f: skilt(96, "Lasso og melkekopp", ["Slik levde samene i gamle dager."], ["De bor her ennå. Spør dem!  M.F."]) },
    `Ravna ble stående lenge foran det skiltet.

– *Suohpan*, sier hun og peker på lassoen. – Áhkku kastet en i går.

*Áhkku* er bestemor på nordsamisk. Hun bor i Kautokeino, og lassoen hennes er av oransje plast som ikke stivner i kulda. Den i montren er flettet av lær. Redskapet er det samme, og det er i bruk.

### Is, lys og mørke

**Arktis** er området rundt Nordpolen. Midt i ligger det et hav som for det meste er dekket av is. Om sommeren er sola oppe hele døgnet, og om vinteren er den borte i uker eller måneder. På Svalbard varer mørketida i nesten fire måneder.

Dyra som lever her, er bygd for å holde på varmen. Isbjørnen har et lag med **spekk** som kan være ti centimeter tykt. Fjellreven har små ører og kort snute, så lite varme slipper ut. Reinen har hule hår som er fulle av luft, og hover som blir skarpe om vinteren.`,
    { feil: "Mange tror at isbjørner spiser pingviner.", rett: "De møtes aldri. Isbjørnen lever i Arktis i nord, og pingvinene lever på den sørlige halvkule. På Svalbard skal folk holde minst 300 meters avstand til isbjørn, og 500 meter om våren (2025)." },
    `Næringskjeden begynner på et uventet sted: på *undersida* av isen. Der vokser det alger.`,
    { f: F.naeringskjede([["alger", "isalger"], ["dyreplankton", "små krepsdyr"], ["torsk", "polartorsk"], "sel", ["isbjorn", "isbjørn"]]), t: "Pilene går fra den som blir spist, til den som spiser." },
    `I virkeligheten er det ikke én rekke, men mange som henger sammen. Polartorsken blir også spist av sjøfugl og hval. Lenger sør jakter spekkhoggere på sild, ofte sammen i flokk. Grønlandsselen tar gjerne krepsdyr rett fra vannet. Fjellreven følger etter isbjørnen og spiser restene. Tegner du alle pilene, får du et **næringsnett**. Forsvinner ett ledd, merkes det mange andre steder.`,
    { tenk: "Hva kan skje med isbjørnen når isen blir borte tidligere om våren? Finn to grunner.", svar: "Isbjørnen jakter på sel fra isen, så den får kortere tid til å jakte. Og når det blir mindre alger under isen, kan det bli mindre mat til krepsdyr, polartorsk og sel." },
    `### Hvorfor blir det varmt så fort i nord?

Siden 1979 har Arktis blitt varmere nesten **fire ganger så fort** som jorda i gjennomsnitt. En av grunnene kan du kjenne på en svart og en hvit bil i sola.

Hvit snø og is sender mesteparten av sollyset tilbake. Det mørke havet tar opp mesteparten, og lyset blir til varme. Når litt is smelter, blir det mer mørkt hav. Da blir det varmere, og enda mer is smelter. En slik runde som forsterker seg selv, kalles en **tilbakekobling**.`,
    { f: albedo(), stor: true },
    `### Åtte årstider

Samene er et urfolk som har levd i det nordlige Norge, Sverige, Finland og Russland siden lenge før landegrensene ble tegnet. Noen samer driver med rein. De fleste har andre yrker: De er lærere, fiskere, bønder, forskere og sykepleiere, og bor over hele landet.

I reindriften er året delt i åtte. Overgangene er like viktige som sommer og vinter, for det er da flokken flytter seg. Slik finner reinen mat hele året, og plantene der den har vært, får vokse igjen. Kalvene blir født om våren og får eierens merke i øret om sommeren. Om høsten parer reinen seg.`,
    { f: F.bilde("reindrift", { navn: true, anim: false }), stor: true, t: "De åtte årstidene på nordsamisk og norsk." },
    `### Ord som sier om det finnes mat

Reinen lever av lav og planter under snøen hele vinteren. Om den når ned, kommer an på hva slags snø det er. Derfor har nordsamisk et stort og presist ordforråd for snø:

- **muohta** er snø
- **vahca** er nysnø
- **čearga** er hard snø som vinden har pakket
- **cuoŋu** er hard skare om våren, som ofte bærer både folk og rein
- **skárta** er en tynn, hard skorpe av is på bakken og plantene

Ordet *skárta* er en advarsel. Regner det på frossen mark om høsten, kan laven bli liggende innelåst i is.`,
    { f: snoprofil(), stor: true },
    `Slik kunnskap, som folk har samlet og prøvd ut gjennom mange generasjoner, kalles **tradisjonell kunnskap**. Den er ikke mindre nøyaktig enn målinger. **Inger Marie Gaup Eira** fra Kautokeino tok i 2012 doktorgraden på samisk kunnskap om snø. Hun sammenlignet ordene med målinger av lagene i snøen, og viste hvordan de to måtene å vite på utfyller hverandre. Værmeldingen sier at det kommer regn. Den som har fulgt flokken i førti år, vet hva regnet betyr for beitet akkurat her.

### Tiltak som har virket

Langs kysten på **Vega** har folk i mange hundre år bygd små hus til ærfuglen og holdt vakt mens den ruger. Til gjengjeld får de samle dun når fuglen har reist. Uten vakta tar måker og mink eggene. Vegaøyan ble verdensarv i 2004.

Hvalrossen på Svalbard ble jaktet på i 350 år. Da den ble fredet i 1952, var det omtrent hundre dyr igjen. Se hva som skjedde.`,
    { f: diagram({ x: [1950, 2020, 10], y: [0, 6000, 1000], xn: "årstall", yn: "antall hvalrosser", serier: [{ p: [[1952, 100], [2006, 2629], [2012, 3886], [2018, 5503]], f: "#8a4a2a", glatt: false }], alt: "Graf over antall hvalrosser på Svalbard: omtrent 100 i 1952, 2629 i 2006, 3886 i 2012 og 5503 i 2018", maks: 430, xt: x => String(x) }), t: "Hvalross på Svalbard etter fredningen. Kilde: Norsk Polarinstitutt (MOSJ)." },
    { eks: "Hva kan vi lese av grafen over hvalrossen, og hva kan vi ikke vite?", los: ["Vi leser: Fra 1952 til 2018 økte tallet fra omtrent 100 til omtrent 5500.", "Fra 2006 til 2018 er det tre tellinger. Økningen er $5503-2629=2874$ dyr på 12 år, altså rundt 240 i året.", "Mellom 1952 og 2006 finnes det ingen punkter. Den rette streken er bare tegnet for å binde dem sammen. Vi kan ikke vite om det økte jevnt.", "Årsak: Det er rimelig at fredningen er hovedgrunnen. Men forskerne tror at noen dyr også har vandret inn fra russiske øyer i nærheten. Det må stå sammen med tallet."] },
    { gjor: "**Du trenger:** to like termometre, et hvitt og et svart ark, og ei lampe eller en solrik vinduskarm. En voksen ser til lampa.\n\n**Hypotese:** Hvilket ark tror du blir varmest, og hvorfor?\n\n1. Legg termometrene ved siden av hverandre. Vent til de viser det samme.\n2. Legg det hvite arket over det ene og det svarte over det andre.\n3. Les av hvert andre minutt i ti minutter.\n\n**Resultat:** Tegn to kurver i samme diagram.\n\n**Forklaring:** Bruk ordene *sender tilbake* og *tar opp*. Hva på forsøket ligner på is, og hva ligner på hav? Hva er forskjellig fra virkeligheten?", navn: "Forsøk: hvit is og mørkt hav" },
    { gjor: "**Du trenger:** to tynne plastposer, matfett, teip, en bolle isvann og ei klokke.\n\n1. Smør et tykt lag matfett på innsida av den ene posen. Stikk hånda i den andre posen, og før begge inn i den med fett. Nå er fettet mellom posene.\n2. Ha den andre hånda i to poser uten fett.\n3. Senk begge hendene i isvannet. Ta dem opp når det blir ubehagelig, og aldri senere enn etter ett minutt.\n\n**Forklaring:** Fett leder varme dårlig. Derfor klarer sel, hval og isbjørn seg i vann rundt null grader.", navn: "Forsøk: lån et lag med spekk" }
  ], oppg: [
    { grad: 1, sp: "Hvilket nordsamisk ord passer?\n\na) nysnø\n\nb) hard skare om våren\n\nc) snø som vinden har pakket", svar: "a) vahca, b) cuoŋu, c) čearga" },
    { grad: 2, sp: "Forklar med egne ord hvorfor det blir varmere når isen på havet smelter. Bruk ordene *hvit*, *mørk*, *sollys* og *varme*.", linjer: 4, svar: "Den hvite isen sender mesteparten av sollyset tilbake. Når den smelter, kommer det mørke havet fram. Det tar opp mesteparten av sollyset, og det blir til varme." },
    { grad: 3, sp: "I november regner det i to dager på en vidde der bakken er frossen. Så blir det kaldt og snør.\n\na) Hvilket snøord passer på laget nærmest bakken?\n\nb) Hva betyr det for reinen?\n\nc) Hva kan den som passer flokken, gjøre?", linjer: 3, svar: "a) skárta. b) Maten ligger under is, så den er vanskelig å få tak i. c) For eksempel flytte flokken til et område der det ikke har regnet, eller gi dem fôr." },
    { grad: 3, sp: "Bruk grafen over hvalrossene.\n\na) Omtrent hvor mange var det i 2006?\n\nb) Tallet var 3886 i 2012 og 5503 i 2018. Hvor mange flere var det blitt?\n\nc) Kan vi si hvor mange det var i 1980? Begrunn.", linjer: 2, svar: "a) Omtrent 2600. b) 5503 − 3886 = 1617 flere. c) Nei. Ingen tall fra det året står på grafen, og streken mellom 1952 og 2006 er bare tegnet for å binde punktene sammen." },
    { grad: 4, sp: "Tegn et næringsnett med isalger, krepsdyr, polartorsk, sjøfugl, sel, isbjørn og fjellrev. Bruk det du har lest om dem.\n\na) Hvor mange piler går ut fra polartorsken?\n\nb) Hva kan skje med de andre hvis det blir lite polartorsk?", linjer: 7, svar: "Piler: isalger → krepsdyr, krepsdyr → polartorsk, krepsdyr → sel, polartorsk → sel, polartorsk → sjøfugl, sel → isbjørn og sel → fjellrev (restene). a) To. b) Sel og sjøfugl får mindre mat, og da kan det bli mindre mat til isbjørn og fjellrev også. Krepsdyrene kan bli flere, for færre spiser dem." },
    { grad: 4, sp: "Lag en tabell med to kolonner: «Forskning med måleinstrumenter» og «Tradisjonell kunnskap». Skriv to styrker ved hver, og ett eksempel på hvordan de kan brukes sammen.", linjer: 5, svar: "For eksempel: Målinger gir nøyaktige tall som kan sammenlignes mellom steder, og instrumenter kan måle døgnet rundt. Tradisjonell kunnskap bygger på mange generasjoners erfaring fra ett bestemt sted, og ser sammenhengen mellom snø, dyr og beite. Sammen: Forskere måler lagene i snøen, og reineiere forteller hvor og når det er farlig for beitet." },
    { grad: 5, sp: "Skriv et nytt skilt til lassoen og melkekoppen. Vis at samisk kultur lever i dag. Lag også tre spørsmål du ville stilt til en som bruker suohpan nå, før du skrev det ferdig.", linjer: 6, svar: "For eksempel: «Suohpan (lasso) og náhppi (melkekopp). Suohpan brukes fortsatt når reinen skal fanges og merkes. I dag er den ofte av plast.» Gode spørsmål handler om bruken i dag: Når bruker du den? Hva har endret seg? Hva vil du at de som besøker museet, skal vite?" }
  ] }
  ],
  sam: ["Biologer sorterer etter **slektskap**. Hvor et dyr bor, sier lite om hvem det er i slekt med.", "**Virveldyrene** er fisker, amfibier, krypdyr, fugler og pattedyr. **Leddyrene** har skall utenpå og bein med ledd.", "**Sopp** er en egen gruppe. Den har ikke fotosyntese, har **mycel** og sprer seg med **sporer**. **Lav** er en sopp og en alge sammen.", "**Bakterier** har én celle og kan doble seg på 20 minutter når det er varmt. Kulde, skikkelig steking og rene hender stopper de farlige.", "**Biologisk mangfold** er arter, forskjeller innen arter og naturtyper. Tapt leveområde er den vanligste trusselen.", "Når hvit is blir til mørkt hav, tar jorda opp mer varme. Arktis varmes opp raskest.", "**Tradisjonell kunnskap** og forskning er sterkest sammen."] }
]];
}
