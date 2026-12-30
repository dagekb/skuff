/* Kunst og håndverk 6, kapittel 4: metall, farge og bruer */
BOKER["kunst-6"].mer = [...(BOKER["kunst-6"].mer || []), () => { const v = BOKER["kunst-6"].v(), { S, N, AVIS, P, C, E, R, G, tx, TXI, scene, flate, halv, pil, ms, O, verk, verkside, ark, felt, ruter, stripe, kol, fugl } = v;
const TR = "#6d7580", RO = "#c0341d", BL = "#1d61bd";
// Trådfiguren: én meter tråd, bøyd på midten. b = målene
const traad = (b) => F.svg(b ? 560 : 300, 330, G(b ? 110 : 0, 0, 1, P("M150 76C120 70 118 22 150 20C182 22 180 70 150 76L98 128L104 122L150 90L150 170L118 296H92M150 76L212 112L206 120L150 90M150 170L190 290H216M92 296Q88 304 98 304H118M216 290Q222 298 212 300H190", "none", 5, TR) + [98, 108, 118, 128, 138, 148, 158].map(y => P(`M144 ${y}L156 ${y + 7}M156 ${y}L144 ${y + 7}`, "none", 3, TR)).join("") + G(222, 112, 1.1, v.lykt(0, 14)) + `<path d="M60 306H250" stroke="#b08a5a" stroke-width="4"/>`) + (b ? [[20, 48, "hode: 10 cm rundt", 226, 48], [12, 132, "arm: 8 cm ut, 8 tilbake", 206, 124], [30, 180, "kropp: 6 cm", 252, 146], [36, 236, "bein: 12 cm", 236, 236], [40, 290, "fot: 8 cm", 200, 298]].map(([x, y, t, X, Y]) => tx(x, y + 5, t, { s: 16, a: "start", f: "var(--ink)", v: 700, halo: "var(--boks, #fff)" })).join("") : ""), { alt: "En figur av ståltråd som går med en lykt i hånda" + (b ? ". Målene på delene står ved siden av." : "."), maks: b ? 520 : 260 });
const bru = (t) => { const L = (d, w = 5, f = "#5d6573") => P(d, "none", w, f), vei = R(20, 96, 280, 12, "#8f97a3", 0, 1.6, "#3a404a"), land = P("M0 100H46V170H0ZM274 100H320V170H274Z", "#a98d63", 1.6, "#5a4527"), xs = [80, 107, 133, 160, 187, 213, 240];
  const g = { bjelke: vei + pil(120, 84, 146, 84, RO, 3) + pil(200, 84, 174, 84, RO, 3) + pil(146, 122, 116, 122, BL, 3) + pil(174, 122, 204, 122, BL, 3),
    bue: P("M46 168Q160 -10 274 168", "none", 9, RO) + vei + xs.map(x => L(`M${x} 108V${rd(168 - 178 * 2 * ((x - 46) / 228) * (1 - (x - 46) / 228))}`, 2.4)).join("") + pil(40, 158, 14, 166, RO, 3) + pil(280, 158, 306, 166, RO, 3),
    fagverk: L("M46 96L84 50H236L274 96", 7, RO) + L("M84 50L122 96L160 50L198 96L236 50", 4) + L("M46 104H274", 6, BL) + R(20, 100, 280, 8, "#8f97a3", 0, 1.4, "#3a404a"),
    henge: L("M86 14V168M234 14V168", 9, RO) + L("M0 92L86 16Q160 124 234 16L320 92", 4, BL) + [104, 122, 141, 160, 179, 198, 216].map(x => L(`M${x} 96V${rd(16 + 54 * (1 - ((x - 160) / 74) ** 2) * 1)}`, 2, BL)).join("") + R(0, 96, 320, 11, "#8f97a3", 0, 1.4, "#3a404a") }[t];
  return F.svg(320, 180, `<rect x="46" y="150" width="228" height="20" fill="#9cc6e0"/>` + land + g, { alt: { bjelke: "En rett bjelke mellom to bredder. Øverst peker pilene mot hverandre, nederst fra hverandre.", bue: "En bue under og over veien som skyver utover i land", fagverk: "En bru av trekanter", henge: "Vei som henger i kabler mellom to tårn" }[t], maks: 320 }); };
// Papirbrua: to ark med overlapp
const overlapp = () => { const k = 10.5, X = 36, L = 29.7 * k, B = 50 * k; return F.svg(600, 200, R(X, 60, L, 22, "#f7f3e6", 0, 2) + R(X + B - L, 74, L, 22, "#f7f3e6", 0, 2) + R(X - 30, 100, 30 + 5 * k, 60, "#b98a55", 0, 2) + R(X + 45 * k, 100, 5 * k + 30, 60, "#b98a55", 0, 2) + ms(X, 44, X + L, 44, "29,7 cm") + ms(X + 5 * k, 162, X + 45 * k, 162, "40 cm") + ms(X + B - L, 128, X + L, 128, "?") + ms(X, 172, X + 5 * k, 172, "") + ms(X + 45 * k, 172, X + B, 172, "") + tx(X + 2.5 * k, 194, "5 cm", { s: 15, f: "#1f4fa3", v: 700 }) + tx(X + 47.5 * k, 194, "5 cm", { s: 15, f: "#1f4fa3", v: 700 }), { alt: "To ark som ligger delvis over hverandre mellom to bord. Åpningen er 40 cm, og brua ligger 5 cm inn på hvert bord.", maks: 600 }); };
const profil = (t) => F.svg(130, 84, { flat: P("M10 50H120", "none", 6), kant: P("M14 34V58H116V34", "none", 6), brettet: P("M8 60L24 32L40 60L56 32L72 60L88 32L104 60L120 32", "none", 6), ror: [26, 65, 104].map(x => C(x, 46, 17, "none", 6)).join("") }[t].replaceAll(S, "var(--ink)"), { alt: { flat: "Flatt ark sett fra enden", kant: "Ark med to oppbrettede kanter", brettet: "Ark brettet som et trekkspill", ror: "Tre rør ved siden av hverandre" }[t], maks: 150 });
const batikk = (i) => { const f = ["#1d3d73", "#8c2f5e", "#23695a"][i % 3], r = [1, 2, 3, 4, 5].map(k => `<circle cx="100" cy="100" r="${k * 19}" fill="none" stroke="#f6efdf" stroke-width="${6 - k * .6}" stroke-dasharray="${9 + k * 2} ${4 + (k % 3)}"/>`).join(""); return F.svg(200, 200, v.klipp(R(0, 0, 200, 200), R(0, 0, 200, 200, f, 0, 0) + `<circle cx="100" cy="100" r="9" fill="#f6efdf"/>` + (i === 1 ? [0, 45, 90, 135].map(a => `<path d="M-40 100H240" transform="rotate(${a} 100 100)" stroke="#f6efdf" stroke-width="7" stroke-dasharray="16 7"/>`).join("") : r)), { alt: ["Mørkeblått stoff med lyse ringer rundt en lys prikk", "Mørkerødt stoff med lyse striper ut fra midten", "Mørkegrønt stoff med lyse ringer"][i], maks: 200 }); };
const banner = () => scene(640, 150, `<rect width="640" height="150" fill="#ddd2bd"/>` + P("M10 26H630", "none", 4, "#7a5a38") + Array.from({ length: 12 }, (_, i) => G(16 + i * 51, 28, 1, R(0, 0, 49, 49, ["#1d3d73", "#26508f", "#1a2f5c"][i % 3], 0, 1.4) + [6, 12, 18].map(r => `<circle cx="24" cy="24" r="${r}" fill="none" stroke="#f6e7b8" stroke-width="${4 - r / 7}" stroke-dasharray="7 3"/>`).join(""))).join("") + ms(16, 104, 16 + 612, 104, "12 lapper · 40 cm = 480 cm", { under: 1 }), "Tolv firkanter av blått stoff med lyse ringer henger på en snor, kant i kant", 640);
return [
/* ================= 4 ================= */
{ navn: "Metall, farge og bruer", f: v.plate(),
  laer: ["bøye, tvinne og prege metall", "forklare hvordan noe stenger fargen ute", "farge et stoff med mønster", "finne trykk og strekk i en bru", "bygge en papirbru som bærer"],
  inn: [
    "Onsdag 20. oktober er det storrydding i trykkeriet. Under en benk finner Ánte en kasse som veier like mye som ham. Den er full av små metallplater.",
    "«Klisjeer», sier Unni. «Slik ble bildene trykt. Én plate for hver tegning.» De leter i to timer. Så står de der med plata til stripe 12."
  ],
  del: [
  { navn: "Plata forteller", ferd: ["kh6-metall"], km: "KM13534", antall: [1, 1, 1, 1, 1], inn: [
    "Bildet på plata er speilvendt, akkurat som på et linotrykk. Det som skulle bli svart, står opp. Det hvite er senket ned. «Se på rute 4», sier Ellinor. Den er senket hele veien, unntatt fuglen.",
    "«Da var det ingen feil i trykkmaskinen», sier Kian. «Ruta var hvit *før* de begynte å trykke.»",
    { tab: [["Steg", "Slik ble tegningen til avis"], ["1", "Tegneren leverte arket i avisa."], ["2", "Arket ble fotografert på film."], ["3", "Filmen ble overført til en metallplate, og det hvite ble etset bort med syre."], ["4", "Plata fikk trykksverte og ble presset mot papiret."]], t: "Feilen må ha skjedd i steg 1, 2 eller 3." },
    "### Metallene er ulike",
    "Metall kan bøyes uten å brekke, og blir stående slik. Det kan hamres tynt, trekkes ut til tråd og smeltes. Hvert metall har sin egen farge, vekt og hardhet.",
    { tab: [["Metall", "Kjennetegn", "Brukes til"], ["Kobber", "rødbrunt og mykt", "ledninger, tak, gryter"], ["Sink", "blågrått", "takrenner, belegg på stål"], ["Aluminium", "lett og sølvgrått", "folie, sykler, bokser"], ["Stål", "sterkt, kan ruste", "verktøy, bruer, skruer"], ["Tinn", "blankt, smelter ved 232 °C", "lodding"]] },
    "Metaller kan også blandes. Da får vi en **legering**. **Bronse** er kobber og tinn. **Messing** er kobber og sink, og er gulere.",
    verk("bronsejue", "Hvor mange bein står karet på? Hvorfor er tre nok?", { maks: 330 }),
    "Dette karet er støpt i bronse i Kina for rundt 3000 år siden. Det sto over varme, og hadde derfor høye bein. Leireformen ble laget først, med alle de små mønstrene. Så ble den flytende bronsen helt i.",
    verkside("benin_plate", "Hvem er viktigst her? Hvordan ser du det?"),
    "Edofolkets støpere i Benin by, i det som nå er Nigeria, var organisert i et eget laug. Platene deres viste kongens makt og historie. I 1897 angrep britiske soldater byen og plyndret palasset, og tusenvis av kunstverk ble spredt til museer i Europa og USA. En del av dem er nå gitt tilbake.",
    "### Trygt med tråd og folie",
    { regel: "- Bruk **vernebriller** når du klipper tråd. Hold i *begge* delene, så ingen bit spretter.\n- Bøy inn enden med en gang. En trådende ser du ikke når du bøyer deg fram.\n- Kantene på folie er skarpe. Brett dem inn, eller sett på teip.\n- Noen reagerer på **nikkel** i huden. Smykker bør være uten.\n- Å **lodde** er å binde metall sammen med tinn som smelter. Bolten er flere hundre grader. Bruk blyfritt tinn, stativ og avsug, ha en voksen ved siden av deg, og vask hendene etterpå.", navn: "Tråd, folie og varme" },
    "### Én strek uten å løfte blyanten",
    "En trådskulptur er en tegning i lufta. Øv på papir først. Der koster det ingenting å bomme.",
    { gjor: "1. Tegn en katt, en syklist og en hånd. Hver tegning er **én** strek, og blyanten får aldri forlate papiret.\n2. Der streken må gå tilbake, tegner du oppå den gamle. I tråd blir det to tråder som kan tvinnes.\n3. Sett ring rundt stedene der tråden må tvinnes.", navn: "Rett i boka", f: ruter(3, { kol: 3, w: 185, h: 170, tekst: ["katt", "syklist", "hånd"] }) },
    "### Arbeid 10: Lykteløper i tråd",
    "Bøy en figur av én meter ståltråd. Den skal stå av seg selv og holde noe i hånda. Sett av 60 minutter.",
    { tab: [["Du trenger", "Kan byttes med"], ["1 m myk ståltråd, 1–1,5 mm tykk", "Blomstertråd lagt dobbelt"], ["Avbitertang, nebbtang, vernebriller", "Bare fingre, hvis tråden er myk nok"], ["Limstift eller tykk penn til å bøye rundt", ""], ["Tynn tråd til å surre med", ""]] },
    { eks: "Holder én meter tråd?", f: traad(1), los: ["Tråden bøyes på midten. Hodet lages av de midterste 10 cm. Da er det 45 cm igjen på hver side.", "På hver side: arm 8 cm ut og 8 cm tilbake = 16. Kropp tvinnet, 6 cm høy, bruker ca. 7. Bein 12. Fot 8.", "16 + 7 + 12 + 8 = **43 cm**. Det er 2 cm igjen på hver side til å bøye inn enden.", "Høyden blir omtrent 3 + 6 + 12 = 21 cm."] },
    ark("staaltraad", { fra: 1, til: 4 }, "Fire grep du trenger."),
    { gjor: "1. Finn midten av tråden. Bøy den rundt limstiften, og tvinn to ganger. Det er hodet.\n2. Mål 8 cm ut på den ene siden, og bøy tråden tilbake på seg selv. Klem med nebbtanga: en hånd. Gjør det samme på den andre siden.\n3. Tvinn de to trådene til en kropp på 6 cm.\n4. Skill dem, og la hvert bein bli 12 cm.\n5. Bøy en flat løkke av de siste 8 cm til hver fot. Legg enden inn i løkka.\n6. Sett den på bordet. Velter den, flytter du føttene, ikke kroppen.\n7. Bøy knær og albuer. Nå begynner den å gå.", navn: "Slik gjør du" },
    { tab: [["Hva skjedde?", "Prøv dette"], ["Den velter framover", "Flytt den ene foten fram, så hodet er *over* området mellom føttene"], ["Den er slapp", "Tvinn kroppen tettere, eller surr tynn tråd rundt"], ["Tråden brakk", "Du bøyde fram og tilbake på samme sted. Bøy én gang, rolig"]], t: "Når det ikke går som du tenkte." },
    "**Godt nok er det når** figuren står i ett minutt, alle endene er bøyd inn, og en annen ser hva den gjør. **Gjør det til ditt:** Vis en bestemt bevegelse. Hvordan går en som er redd? Hvordan går en som er stolt?",
    { gjor: "Lag din egen lille plate. Klipp 8 × 8 cm metallfolie, eller bunnen av en engangsform av aluminium, og teip kantene. Legg den på et tykt lag avispapir, og press et motiv med en butt pinne. Skal den vise bokstaver, må de være **speilvendt** på den siden du trykker fra.", navn: "Ti minutter: en plate i folie", f: v.ark("folie", { fra: 1, til: 3 }).f }
  ], oppg: [
    O(1, "Hvilket metall er dette?\na) rødbrunt og mykt, brukt i ledninger\nb) lett og sølvgrått, brukt i folie\nc) en gul legering av kobber og sink", "a) kobber  b) aluminium  c) messing"),
    O(2, "Hvorfor holder du i *begge* delene når du klipper en tråd?", "Den løse biten kan sprette og treffe et øye. Derfor skal du også ha vernebriller.", { linjer: 2 }),
    O(3, "Du har 80 cm tråd og vil lage en figur etter samme oppskrift, bare mindre. Alle målene skal bli like mye mindre. Hvor langt blir beinet?", "80 av 100 cm er 80 %. Beinet på 12 cm blir 12 · 0,8 = 9,6 cm."),
    O(4, "Et kar med tre bein står alltid støtt, også på et ujevnt gulv. Et bord med fire bein kan vippe. Hvorfor? Prøv med tre og fire blyanter hvis du er usikker.", "Tre punkter ligger alltid i ett plan, så alle tre beina treffer gulvet. Det fjerde beinet må være akkurat riktig langt, ellers svever det."),
    O(5, "Feilen kan ikke ha skjedd i trykkmaskinen. Skriv én mulig forklaring for hvert av de tre første stegene i tabellen.", "Eksempler: 1 Ruta var tom da den ble levert. 2 Filmen fanget ikke opp det som sto der. 3 Syra tok bort for mye. Alle tre er mulige så langt.", { linjer: 4 })
  ] },
  { navn: "Det som ble hvitt", ferd: ["kh6-tekstilfarge"], km: "KM13534", antall: [1, 1, 1, 1, 1], inn: [
    "Over veggen skal det henge et langt banner. Yusra vil at det skal se ut som lykter i mørket. «Vi farger stoffet mørkeblått», sier hun, «og lar lyset være igjen.»",
    { f: banner(), t: "Tolv lapper på 40 × 40 cm blir 4,8 meter banner." },
    "### Noe stenger fargen ute",
    "Alle måtene å farge mønster på har den samme hemmeligheten: Noe hindrer fargen i å nå fram. Der blir stoffet hvitt. Det hvite er altså ikke malt på. Det er *spart*.",
    { tab: [["Teknikk", "Hva stenger?"], ["Knytebatikk", "Strikker og knuter som strammer"], ["Voksbatikk", "Voks som har trukket inn i stoffet"], ["Sjablong", "Et papir med hull i"], ["Blåkopi", "Tingen som ligger oppå papiret i sola"]] },
    verk("atkins_alge", "Dette er tang. Den er ikke tegnet, og det er ikke brukt kamera. Hva tror du skjedde?", { maks: 330 }),
    "Anna Atkins la planten rett på papir som forandrer seg i sollys. Der sola slapp til, ble papiret blått. Der planten lå, ble det hvitt. Boka hennes om tang regnes som den første med fotografier som bilder.",
    { tenk: "Tenk på bildet til Atkins. Det hvite der betyr ikke at det var tomt. Hva betyr det?", svar: "Det betyr at noe *var* der, og at lyset ikke slapp gjennom.", linjer: 1 },
    "### Batikk",
    "I **voksbatikk** tegner man med smeltet voks. Kunsten er mest kjent fra Java i Indonesia, og står på UNESCOs liste over levende kulturarv. Man begynner med den *lyseste* fargen, dekker det som skal beholde den, og farger mørkere og mørkere. Varm voks er en voksenjobb. Den kan ta fyr og gi stygge brannskader.",
    { f: F.ornament("kawung", { navn: true, maks: 300 }), t: "Kawung er et gammelt batikkmønster fra Java." },
    "I **knytebatikk** trenger du bare strikk. Mønsteret kommer av måten du bretter på:",
    { rad: [{ f: batikk(0), t: "Klyp i midten og surr strikk nedover: ringer" }, { f: batikk(1), t: "Brett som en vifte fra midten: striper ut" }] },
    "### Farger fra planter",
    "Før det fantes farger på pakke, kom de fra planter, lav og insekter. Garnet må **beises** først, ofte med alun, så fargen fester seg i fibrene.",
    { tab: [["Farge", "Planter"], ["Gult", "bjørkeløv, røsslyng, reinfann"], ["Rødt", "krapp, hvitmaure"], ["Blått", "vaid, indigo"]] },
    "Indigo er rart. Stoffet er gulgrønt når det kommer opp av karet. Så møter det lufta, og blir blått mens du ser på.",
    verkside("jordbaertyv", "Fuglene står mot hverandre. Hvor begynner mønsteret på nytt?"),
    "William Morris tegnet dette mønsteret i 1883. Trosten stjal jordbær i hagen hans, og det ga ham ideen. Han ville at vanlige ting i hjemmet skulle være godt laget.",
    { regel: "- Bruk egne gryter. En gryte som er brukt til farge, brukes aldri til mat.\n- Hansker og forkle på. Dekk bordet.\n- **Alun**, varme bad og smeltet voks tar den voksne seg av.\n- Fargepulver skal ikke virvles opp. La en voksen blande det i vannet.\n- Plukk bare planter det er mange av, og som du kjenner. Noen er giftige.\n- Tøm rester slik det står på pakka.", navn: "Trygt med farge" },
    "### Tegn først",
    { gjor: "Hver rute er et stoff som er brettet ut. Tegn hvor det blir **hvitt** når strikkene sitter slik: 1) tre strikker rundt en topp i midten. 2) to strikker på tvers av en lang pølse. 3) et stoff brettet to ganger til en liten firkant, med én strikk rundt hjørnet som er midten av stoffet.", navn: "Rett i boka", f: ruter(3, { kol: 3, w: 185, h: 160, tekst: ["topp i midten", "lang pølse", "brettet firkant"] }) },
    "### Arbeid 11: Lykt i mørket",
    "Farg en lapp på 40 × 40 cm. Arbeidet tar 60 minutter, og så skal fargen virke så lenge det står på pakka.",
    { tab: [["Du trenger", "Kan byttes med"], ["Hvit bomull, 40 × 40 cm, vasket", "Et gammelt laken eller en utvasket T-skjorte"], ["4–6 strikker", "Hyssing"], ["Mørkeblå tekstilfarge for bomull", "En annen mørk farge"], ["Hansker, forkle, plast på bordet, bøtte", ""]] },
    "Stoffet må være av **bomull**, lin eller viskose. Vanlig tekstilfarge fester seg dårlig i polyester. Se på merkelappen.",
    { gjor: "1. Vask stoffet, og la det være fuktig. Appretur fra butikken stenger fargen ute overalt.\n2. Klyp i midten, løft, og stryk stoffet nedover, som en lukket paraply.\n3. Surr første strikk 2 cm fra toppen, så stramt du klarer.\n4. Sett tre strikker til, med 3 cm mellom.\n5. Ta på hansker. Farg etter pakka.\n6. Skyll i kaldt vann til vannet er klart. Klipp av strikkene nå, ikke før.\n7. Heng det til tørk, og stryk det.", navn: "Slik gjør du" },
    ark("knytebatikk", {}, "Slik gjør du. Her vris stoffet til en spiral. Til lykta surrer du strikkene nedover i stedet."),
    { tab: [["Hva skjedde?", "Prøv dette"], ["Nesten ikke noe hvitt", "Strikkene var for løse, eller stoffet for vått. Vri det bedre opp"], ["Blek farge", "Stoffet er ikke bomull, eller det lå for kort. Farg en gang til"], ["Flekker der de ikke skulle være", "Gjør dem til stjerner. Mørket rundt en lykt er sjelden helt tomt"]], t: "Når det ikke går som du tenkte." },
    "**Godt nok er det når** du kan peke på det hvite og forklare *hva som stengte* akkurat der. **Gjør det til ditt:** Sy noen sting med gult garn i det lyseste feltet."
  ], oppg: [
    O(1, "Hva er det som stenger fargen ute?\na) i voksbatikk\nb) i knytebatikk\nc) i en sjablong", "a) voks  b) strikker eller knuter  c) papiret rundt hullet"),
    O(2, "Banneret skal ha 12 lapper på 40 cm. Så finner de ut at de vil sy lappene sammen, og hver søm tar 1 cm fra hver av de to lappene. Hvor langt blir banneret nå?", "Det er 11 sømmer. Hver tar 2 cm til sammen: 22 cm. 480 − 22 = 458 cm, altså 4,58 m."),
    O(3, "Du vil ha et stoff med hvite, gule og mørkeblå felter. I hvilken rekkefølge gjør du dette? *Farg gult · farg blått · voks på det hvite · voks på det gule*", "Voks på det hvite, farg gult, voks på det gule, farg blått. Den lyseste fargen først."),
    O(4, "Se på bildet til Anna Atkins igjen. Hva ville skjedd hvis hun la et *blått glass* oppå papiret i stedet for en plante? Skriv hva du tror, og hvordan du kunne prøvd det.", "Noe av lyset slipper gjennom et farget glass, så feltet ville trolig blitt lysere enn det rundt, men ikke helt hvitt. Du kan prøve med papir som blekner i sola, og farget plast.", { linjer: 3 }),
    O(5, "Skriv en kort forklaring til banneret, som skal henge på veggen. Den skal si hva teknikken heter, hvor lignende teknikker brukes, og hvorfor dere valgte lykter. Høyst 50 ord.", "Et godt svar nevner knytebatikk, at mønstre med noe som stenger fargen brukes mange steder i verden, for eksempel i Indonesia, og ideen om lys i mørket.", { linjer: 5 })
  ] },
  { navn: "Brua i stripe 11", ferd: ["kh6-bruer"], km: "KM13536", antall: [1, 1, 1, 1, 1], inn: [
    { f: stripe(11), t: "Stripe 11, lørdag 11. november 1978." },
    "«Den brua ville aldri holdt», sier Kian. «Den er bare en planke», sier Ellinor. «Men de tenker riktig når de går én om gangen.» Ánte vil vite sikkert. «Vi bygger den.»",
    "### Trykk og strekk",
    "Når noen går over brua, skjer to ting samtidig. **Trykk** er krefter som skyver sammen. **Strekk** er krefter som drar fra hverandre.",
    { gjor: "Ta en tykk svamp. Tegn tette, loddrette streker på siden av den med tusj. Bøy den ned på midten, som en bru med last. Øverst kommer strekene *nærmere* hverandre: trykk. Nederst går de *fra* hverandre: strekk.", navn: "Kjenn det selv" },
    { rad: [{ f: bru("bjelke"), t: "**Bjelkebru.** Trykk øverst, strekk nederst. Best når det er kort." }, { f: bru("bue"), t: "**Buebru.** Alt blir trykk, som føres ned i fjellet på sidene." }] },
    { rad: [{ f: bru("fagverk"), t: "**Fagverksbru.** Trekanter. Sterk uten å bli tung." }, { f: bru("henge"), t: "**Hengebru.** Strekk i kablene, trykk i tårnene. Den kan gå lengst." }], t: "Rødt er trykk, og blått er strekk." },
    "Hardangerbrua er en hengebru med 1310 meter mellom tårnene. Den lengste i verden per 2026 står i Tyrkia, og har 2023 meter. En bjelkebru så lang ville knekt av sin egen vekt.",
    { sim: "bru", t: "Fire bruer og stadig flere biler.", tid: 2 },
    verk("colosseum", "Tell buene i én etasje så langt du ser. Hvorfor tror du det ikke er rette stokker over åpningene?", { maks: 420 }),
    "Romerne var mestre i å bygge med buer. Stein tåler mye trykk, men lite strekk. En lang, rett steinbjelke sprekker på undersiden. I en bue presses alle steinene sammen, og da passer steinen perfekt. Colosseum har stått i nesten 2000 år.",
    "### Papir kan bære",
    "Et flatt ark bøyer seg med en gang. Men formen avgjør, ikke bare materialet. Veggruppa la ett A4-ark mellom to bokstabler og la på fyrstikkesker med mynter i.",
    { rad: [["flat", "flatt: 0 esker"], ["kant", "to kanter: 2 esker"], ["brettet", "trekkspill: 6 esker"], ["ror", "tre rør: 9 esker"]].map(([p, t]) => ({ f: profil(p), t })), t: "Arket sett fra enden. Prøv selv: Du får trolig andre tall." },
    "Når arket får *høyde*, blir det mye stivere. Derfor er stålbjelker formet som en H eller en I, og bølgepapp har bølger inni.",
    { gjor: "Kopier de fire bruene her, men bare med røde og blå streker. Rødt der noe blir trykket, blått der noe blir strukket. Tegn så en femte bru du har sett i virkeligheten.", navn: "Tegn kreftene", f: ruter(4, { kol: 2, w: 285, h: 120 }) },
    "### Arbeid 12: Ti ark og en halv meter teip",
    "Bygg en bru som går 40 cm fra bord til bord. Dere er to eller tre, og har 45 minutter. Dere får **ti** A4-ark og **50 cm** teip, og ikke noe annet.",
    { eks: "Hvor mye må to ark ligge over hverandre?", f: overlapp(), los: ["Brua må gå 40 cm og hvile 5 cm på hvert bord: 40 + 5 + 5 = 50 cm.", "To ark etter hverandre er 2 · 29,7 = 59,4 cm.", "59,4 − 50 = **9,4 cm** kan overlappe. Der er brua dobbelt så tykk, og det passer godt, for på midten er den svakest."] },
    { gjor: "1. Tegn to forslag. Merk hvor det blir trykk og strekk.\n2. Lag en prøve med ett ark, og se hvilken form som bærer best.\n3. Skriv en liste over de ti arkene. Hva skal hvert av dem brukes til?\n4. Rull rørene rundt en blyant, stramt. Fest med *små* biter teip, 1 cm.\n5. Bygg to bærende sider, og legg veibanen oppå.\n6. Legg på én bok om gangen, midt på. Legg ei pute på gulvet under brua, og **hold hender og føtter unna**.\n7. Film eller se nøye etter: Hvor begynner det å gi etter?", navn: "Slik gjør du" },
    { tab: [["Hva skjedde?", "Prøv dette"], ["Brua bøyer seg på midten", "Gi den mer høyde, ikke flere flate ark"], ["Den vrir seg til siden", "Sett inn skrå strimler på undersiden. Trekanter holder formen"], ["Teipen er brukt opp", "Brett arkene inn i hverandre, eller lag spor med saks"], ["Den sklir av bordet", "La den ligge 5 cm inn på hver side"]], t: "Når det ikke går som dere tenkte." },
    "**Godt nok er det når** brua bærer to bøker i ti sekunder, og dere kan peke på stedet der den ville gitt etter først. **Gjør den til deres:** Bygg et tårn på den, eller gjør den så lett som mulig. Hvor mange gram bærer den for hvert gram den veier?"
  ], oppg: [
    O(1, "Trykk eller strekk?\na) tauet i en taukamp\nb) beina på krakken du sitter på\nc) kablene i en hengebru", "a) strekk  b) trykk  c) strekk"),
    O(2, "En papirbru veier 45 gram og bærer 1350 gram. Hvor mange ganger sin egen vekt bærer den?", "1350 : 45 = 30 ganger."),
    O(3, "Tegn inn **to** streker som gjør at ramma ikke kan bli skeiv.", "En skråstrek i hver av de to rutene. Da er ramma delt i trekanter, og trekanter holder formen.", { f: F.svg(300, 130, P("M20 20H280V110H20ZM150 20V110", "none", 5, "var(--ink)") + [[20, 20], [150, 20], [280, 20], [20, 110], [150, 110], [280, 110]].map(q => C(...q, 6, "#d8432a", 1.6)).join(""), { alt: "En ramme delt i to firkanter, med ledd i hjørnene", maks: 300 }) }),
    O(4, "Åpningen er 60 cm, og brua skal hvile 5 cm på hver side. Hvor mange A4-ark på 29,7 cm trenger dere etter hverandre, og hvor mye er det til overs til overlapp?", "60 + 10 = 70 cm. To ark er 59,4 cm, og det er for lite. Tre ark er 89,1 cm. 89,1 − 70 = 19,1 cm til overlapp, altså litt over 9,5 cm i hver av de to skjøtene."),
    O(5, "Bibbi og Geir gikk over én om gangen. Forklar for en på 3. trinn hvorfor det hjelper. Bruk ordene *bøyer seg*, *undersiden* og *strekk*.", "Eksempel: Når to går samtidig, er det dobbelt så tungt, og planken bøyer seg mer. Da blir undersiden strukket. Blir strekket for stort, sprekker planken nedenfra.", { linjer: 4 })
  ] }
  ],
  sam: ["Metall kan bøyes, tvinnes og preges. Messing er kobber og sink, bronse er kobber og tinn.", "Hold i begge delene når du klipper tråd, og bøy inn enden.", "Mønster i stoff kommer av at noe stenger fargen ute.", "Trykk skyver sammen, strekk drar fra hverandre. Trekanter holder formen.", "Papir blir sterkere når det får høyde: brett det eller rull det.", "**Sporene så langt:** Trykkplata er også tom i rute 4. Feilen skjedde altså *før* trykkingen."] }
]; }];
