/* Kunst og håndverk 9, kapittel 6: å slå opp i. Farge, tegning, metall, tre, lim og sting, verk for fingrene, bildeord, tidslinje og krediteringen av bildene */
{
const V = BOKER["kunst-9"].v, { S, ROD, BLA, GRONN, GUL, GRA, STAL, TRE, KOBBER, MESSING, ALU, P, C, E, R, G, TX, strek, pil, mm, fig, seri, verk } = V;
const stor = t => t[0].toUpperCase() + t.slice(1), vt = (id, t) => ({ f: F.verktoy(id, { b: 116, alt: stor(F.VERKTOY[id].navn) }), t: `**${stor(F.VERKTOY[id].navn)}:** ${t}` }), sk = id => ({ f: F.treskjot(id, { b: 270, vis: "begge" }), t: `**${stor(F.TRESKJOT[id].navn)}:** ${F.TRESKJOT[id].om}` }), st = (id, n, t) => ({ f: F.teknikk(id, n, { nr: false }), t: `**${stor(F.TEKNIKK[id].navn)}:** ${t}` });
// Alle bildene i boka, også de som står i de automatiske oppgavene (kontrollert med skript mot den ferdige boka)
const TING = "amishteppe babylon_love benin_plate ciwara dresser idia jordbaertyv nataraja nok olaf_liljekrans pomokurv rustning rutevev shoowa solje thonet vigeland_ibsen waka_huia warifjaer".split(" ");
const VERK = "amishteppe baatturen babylon_love benin_plate bolgen bondebegravelse ciwara dresser fire_aarstider gogh_selv grande_jatte hammershoi hellesen hoystakker idia jordbaertyv kampen keyser koranside labille_guiard leyster livets_dans merian mondrian_rute muybridge nataraja nok olaf_liljekrans paris_regn rembrandt rustning rutevev ruysch savio_sarvvis shoowa solje syke_barn thonet manuel pomokurv nauny soverommet sainte_victoire vigeland_ibsen waka_huia warifjaer zodiaque".split(" ");
const farger = () => { const l = [["gul", "#f2c230"], ["oransje", "#e0752a"], ["rød", "#b8322a"], ["fiolett", "#6a3f86"], ["blå", "#275f9c"], ["grønn", "#3f7d4a"]], gr = h => { const n = parseInt(h.slice(1), 16), v = Math.round(.3 * (n >> 16) + .59 * (n >> 8 & 255) + .11 * (n & 255)); return `rgb(${v},${v},${v})`; }; return fig(620, 190, l.map(([n, h], i) => R(6 + i * 102, 6, 94, 66, h, 4, 1.4) + R(6 + i * 102, 82, 94, 66, gr(h), 4, 1.4) + TX(53 + i * 102, 174, n, { s: 18 })).join(""), "Seks farger i en rad, og de samme fargene i gråtoner under. Gul blir lysest, fiolett mørkest. Rød, blå og grønn blir nesten like grå."); };
const papir = () => fig(620, 180, [["80", 9, "form"], ["120", 6, "riper bort"], ["180", 4, "før maling"], ["240", 2.6, "til hånda"], ["400", 1.6, "metall, vått"]].map(([n, r, t], i) => G(6 + i * 124, 6, 1, R(0, 0, 112, 100, "#c9a27a", 3, 1.6) + klippprikk(r) + TX(56, 128, n, { s: 21, v: 800 }) + TX(56, 154, t, { s: 17, v: 500 }))).join(""), "Fem slags pussepapir fra grovt til fint: 80, 120, 180, 240 og 400. Jo høyere tall, jo mindre korn.");
const klippprikk = r => { const n = Math.floor(108 / (r * 2.9)), m = Math.floor(96 / (r * 2.9)), d = 112 / n, e = 100 / m; return seri(n * m, i => C(d * (i % n + .5), e * (Math.floor(i / n) + .5), r, "#6b4a2c", 0)); };
const skruer = () => fig(620, 150, [["3,5 mm", "bor 2 mm", 7], ["4 mm", "bor 2,5 mm", 8.5], ["5 mm", "bor 3 mm", 10.5]].map(([a, b, r], i) => G(14 + i * 206, 40, 1, P(`M0 ${-r * 1.9}L10 ${-r}H128L144 0L128 ${r}H10L0 ${r * 1.9}Z`, STAL, 1.8) + seri(9, k => strek(`M${38 + k * 11} ${-r - 1}l-5 ${2 * r + 2}`, S, 1.6)) + TX(70, 52, a, { s: 20, v: 700 }) + TX(70, 78, b, { s: 18, v: 500, f: BLA }))).join(""), "Tre treskruer med hullet du borer først: 3,5 millimeter skrue og 2 millimeter bor, 4 millimeter skrue og 2,5 millimeter bor, 5 millimeter skrue og 3 millimeter bor.");

BOKER["kunst-9"].mer.push(() => [
{ navn: "Å slå opp i", laer: ["å finne det du trenger mens du har noe i hendene", "å velge lim, papir, bor og sting ut fra jobben"],
  inn: [`Dette kapitlet er laget for å ligge oppslått på benken med limflekker på. Du trenger ikke lese det i rekkefølge.`],
  del: [
    { navn: "Farge, tone og tegning", km: "KM13550", inn: [
      { f: F.fargesirkel({ deler: 12, navn: true }), side: true, t: "Farger rett overfor hverandre er **komplementære**." },
      `### Når du blander
      - Begynn alltid med den **lyseste** fargen, og ta litt av den mørke inn i den.
      - Vil du dempe en farge, tar du en dråpe av den som står rett overfor. Svart gjør den bare død.
      - Akryl tørker mørkere. Vannfarge tørker lysere. Lag en prøve, og vent.
      - Skriv ned forholdet: «3 gul : 1 rød». Du kommer ikke til å huske det.

      ### Tåler den svart-hvitt?
      To farger kan være helt ulike og likevel ha samme **lyshet**. Da forsvinner formen når bildet kopieres, og den som er fargeblind, ser den kanskje aldri. Ta et svart-hvitt-bilde med mobilen, så ser du det med en gang.`,
      { f: farger(), t: "Rød, blå og grønn skiller seg nesten ikke. Skal de stå mot hverandre, må den ene gjøres lysere.", stor: true },
      { rad: [{ f: F.fargetrapp("rød", { slag: "lyshet", n: 6 }), t: "**Lyshet:** hvor lys eller mørk" }, { f: F.fargetrapp("rød", { slag: "metning", n: 6 }), t: "**Metning:** hvor klar eller grå" }] },
      { tab: [["Målestokk", "3 meter blir", "Passer til"], ["1 : 5", "60 cm", "møbler"], ["1 : 10", "30 cm", "dører, benker"], ["1 : 20", "15 cm", "ett rom"], ["1 : 50", "6 cm", "et hus"], ["1 : 200", "1,5 cm", "et torg"]], t: "Virkelig til tegning: del. Tegning til virkelig: gang." },
      `### Strekene i en arbeidstegning
      Tykk, hel strek er en kant du ser. Stiplet er en kant som er skjult. Tynn med piler er mål, og de står i millimeter. Strek og prikk er midtlinje. I et snitt skraverer du det saga har gått gjennom.`,
      { rad: [{ f: F.perspektiv("rom", { linjer: true }), t: "**Ett forsvinningspunkt:** du ser rett på en vegg" }, { f: F.topunkt({ linjer: true }), t: "**To forsvinningspunkter:** du ser på et hjørne" }] },
      { f: F.ansiktmaal({ vis: "linjer" }), t: "Ansiktet forfra. Målene er et utgangspunkt. Ingen passer helt." },
      `### Når tegningen ikke stemmer
      1. Snu arket opp ned. Feil du har vent deg til, blir synlige.
      2. Hold blyanten loddrett foran motivet: Hva ligger rett over hva?
      3. Tegn hullene mellom tingene i stedet for tingene.
      4. Er alt middels grått, så finn det svarteste stedet og gjør det svart.
      5. Ser den død ut, er alle strekene like tykke. Trykk hardere der formen vender bort fra lyset.
      6. Er du usikker, så tegn den nye streken ved siden av den gamle. Visk til slutt, eller ikke i det hele tatt.`,
      { tab: [["Du vil ha", "Bland", "Pass på"], ["klar grønn", "gul + litt kald blå", "rødlig blå gjør den grumsete"], ["klar fiolett", "blå + kald rød", "varm rød gjør den brun"], ["brun", "oransje + litt blå", "mer blå gir mørkere, ikke rødere"], ["dyp mørk", "blå + brun", "livligere enn svart fra tube"], ["hud", "oransje + hvit eller brun, en dråpe blå", "begynn på nytt for hver person"]], t: "Blandinger som ofte går galt" },
      `### Hvilken blyant?
      H betyr hard, og B betyr myk og mørk. Tallet foran sier hvor mye. Bruk 2H til hjelpelinjer og arbeidstegninger, HB til å skrive med, 2B til skisser og 4B eller 6B til skygger. En arbeidstegning med 6B blir et svart ark i løpet av en time.

      ### Regn mellom størrelser
      Skal en skisse på 12 × 9 cm bli til en plakat på 40 cm i bredden, deler du 40 på 12. Det gir 3,33. Gang høyden med det samme tallet: 9 · 3,33 = 30 cm. Bruker du ulike tall på bredden og høyden, blir figurene strukket. Sjekk alltid begge målene mot arket du faktisk har. Et A3-ark er 42 × 29,7 cm. Bredden på 40 cm går fint, men 30 cm er 3 mm for høyt. Gjør bredden til 39 cm, så blir høyden 9 · 3,25 = 29,25 cm.`
    ], oppg: [
      { grad: 1, sp: "Hvilken farge er komplementær til rød?", svar: "Grønn." },
      { grad: 2, sp: "En benk er 180 cm. Hvor lang er den i 1 : 20 og i 1 : 5?", svar: "180 : 20 = 9 cm. 180 : 5 = 36 cm." },
      { grad: 4, sp: "En plakat har rød tekst på grønn bunn. Bruk figuren over til å forklare problemet, og foreslå to løsninger.", svar: "Fargene er nesten like lyse, så teksten blir borte i svart-hvitt og for mange som er fargeblinde. Løsning: gjør den ene mye lysere eller mørkere, eller legg teksten på et lyst felt." }
    ] },

    { navn: "Metall, tre og lim", km: "KM13546", inn: [
      { tab: [["Metall", "Kjennes igjen på", "Husk"], ["kobber", "rødbrunt, blir grønt ute", "mykt, blir hardt av slag"], ["messing", "gult, blankt", "kobber og sink, lett å lodde"], ["aluminium", "lett, matt grått", "kan ikke loddes med vanlig tinn"], ["stål", "tungt, magnetisk", "ruster uten vern"], ["tinn", "sølvgrått, mykt", "smelter alt ved 232 °C"]], t: "Metaller på skolen" },
      { rad: [vt("blikksaks", "tynn plate, hansker på"), vt("metallsag", "tennene peker framover"), vt("fil", "rett fram, aldri tilbake"), vt("nebbtang", "løkker og buer")] },
      { rad: [vt("skrustikke", "holder arbeidet, ikke du"), vt("tvinge", "med trebit imellom"), vt("stemjern", "begge hender bak eggen"), vt("ryggsag", "rette kutt i lister")] },
      `### Pusse
      Gå aldri fra 80 rett til 240. Hvert papir skal fjerne ripene fra det forrige, og det klarer bare det neste i rekka. Puss *med* fibrene i tre. Mellom siste og nest siste runde fukter du treet lett, så fibrene reiser seg, og lar det tørke.`,
      { f: papir(), t: "Oddbjørgs regel: Lukk øynene og stryk. Kjenner du retningen på ripene, er du ikke ferdig.", stor: true },
      `### Skru uten å sprekke
      Et hull som er litt tynnere enn skruen, gir gjengene feste og treet fred. Gå minst 2 cm inn fra enden.`,
      { f: skruer(), t: "Mål for gran og furu. I hardt tre borer du en halv millimeter større.", stor: true },
      `### Skjøter`,
      { rad: [sk("butt"), sk("plugg")] }, { rad: [sk("kryss"), sk("tapp")] }, { rad: [sk("gjaering"), sk("sink")] },
      { tab: [["Lim", "Til", "Tid", "Pass på"], ["trelim", "tre, papp", "press 30 min, tørt neste dag", "tørk søl med en gang"], ["limstift", "papir", "straks", "slipper etter noen år"], ["limpistol", "modeller, tekstil mot papp", "ett minutt", "rundt 200 grader"], ["tekstillim", "stoff", "ett døgn", "les vaskerådet"], ["sekundlim", "små brudd", "sekunder", "hansker, briller, frisk luft"]], t: "Rengjort og litt ru flate holder best, uansett lim." },
      `### Før du starter en maskin
      1. Har du fått opplæring på akkurat denne, og sier læreren ja?
      2. Er arbeidet spent fast, så du har begge hendene fri?
      3. Er håret oppe, snorer og løse ermer borte og brillene på?
      4. Er hanskene *av* når noe går rundt? Et bor kan dra dem med seg.
      5. Vet du hvor stoppknappen er uten å lete?

      Er svaret nei på ett av dem, begynner du ikke.

      ### Når det går galt i tre og metall
      - **Boret vandrer:** Lag et merke med syl eller kjørner først.
      - **Flis på baksiden:** Skru en bit avfallstre fast under før du borer.
      - **Plata er skarp:** Fil alle kanter med en gang den er klippet, også dem som skal skjules.
      - **Tinnet ruller av i kuler:** Metallet er skittent eller for kaldt. Puss, ha på flussmiddel, og varm lenger.
      - **Lista er blitt for kort:** Mål den andre veien neste gang. Bruk den korte som mal, og finn ut hva den passer til.`,
      { rad: [{ f: F.trygg("limpistol"), t: "" }, { f: F.trygg("har"), t: "" }] },
      { regel: `**Kutt:** Trykk en ren klut mot såret, hold det høyt, og si fra.

      **Brannskade:** 20 minutter under lunkent, rennende vann. Ta av ringer og klokke.

      **Støv eller spon i øyet:** Ikke gni. Skyll, og få hjelp.

      **Lim på fingrene:** Ikke riv. Lunkent såpevann og tålmodighet.

      **Alvorlig:** Ring 113.`, navn: "Når det skjer noe" }
    ], oppg: [
      { grad: 1, sp: "Hvor stort hull borer du i furu for en skrue på 4 mm?", svar: "2,5 mm." },
      { grad: 3, sp: "Du har pusset med 80 og hopper til 240. Overflaten er blank, men full av riper. Hva har skjedd, og hva gjør du?", svar: "240 er for fint til å fjerne ripene etter 80. Gå tilbake til 120, så 180 og til slutt 240." },
      { grad: 4, sp: "Hvorfor er sinking (svalehale) sterkere enn gjæring i en skuff?", svar: "Tennene er bredest ytterst og låser delene når du drar i skuffen. En gjæring holdes bare av limet." }
    ] },

    { navn: "Sting, papir og trykk", km: "KM13546", inn: [
      { rad: [st("forsting", 3, "tråkle, rynke, pynte"), st("attersting", 3, "søm som skal holde")] },
      { rad: [st("kastesting", 2, "så kanten ikke rakner"), st("tungesting", 3, "synlig kant på ull og filt")] },
      { rad: [st("korssting", 2, "mønster på rutet stoff"), st("knapp", 3, "la den stå litt opp fra stoffet")] },
      { tab: [["Fiber", "Kjennes", "Vask og stryk"], ["bomull", "myk, krøller", "40–60 grader, varmt jern"], ["lin", "kjølig, stiv", "40–60 grader, varmt og fuktig"], ["ull", "fjærende, varm", "30 grader ullprogram, lunkent jern"], ["polyester", "glatt, tørker fort", "40 grader, lunkent jern"]], t: "Se alltid på lappen først." },
      `### Papirvekt
      Vekten står i gram per kvadratmeter. Vanlig kopipapir har 80. Et tegneark har 120–200. Akvarellpapir har gjerne 300 og bulker mindre når det blir vått. Kartong til modeller har 200–400.

      ### Fiberretning
      Papir og papp bøyes lettest langs fiberretningen. Bøy arket forsiktig begge veier, og kjenn hvor det gir minst motstand. Legg bretten den veien.

      ### Fire trykk, fire virkninger`,
      { rad: [{ f: F.teknikk("stempeltrykk", 3, { nr: false }), t: "**Stempel:** kjapt, i rapport" }, { f: F.teknikk("sjablong", 3, { nr: false }), t: "**Sjablong:** like kanter hver gang" }] },
      { rad: [{ f: F.teknikk("monotypi", 3, { nr: false }), t: "**Monotypi:** bare ett eksemplar" }, { f: F.teknikk("linotrykk", 3, { nr: false }), t: "**Lino:** mange like, skarpe kanter" }] },
      { tab: [["Det ble …", "Fordi", "Neste gang"], ["flekkete", "for lite farge", "rull ut til det spraker lett"], ["klumper i kantene", "for mye farge", "rull av på et avispapir"], ["dobbel kant", "arket flyttet seg", "teip en hengsel"], ["speilvendt tekst", "glemte å snu", "sjekk i speil før du skjærer"]], t: "Når trykket ikke blir som du ville" },
      `### Papir og penn i riktig rekkefølge
      Tegn med blyant først, så med vannfast tusj, la den tørke i ti minutter, visk, og mal til slutt. Snur du om på de to siste, river viskelæret opp den våte flata. Fyllepenn og de fleste tynne fiberpenner er *ikke* vannfaste. Test på et hjørne.

      ### Klippe stoff
      1. Vask og stryk stoffet først. Bomull krymper gjerne noen prosent i den første vasken.
      2. Finn **trådretningen**. Den går langs den faste kanten. Pila på mønsteret skal ligge samme vei.
      3. Legg stoffet flatt på bordet. Løfter du det, blir de to lagene ulike.
      4. Tegn på **sømrom**, vanligvis 1 cm, og 3 cm der det skal være fald.
      5. Klipp med hele saksebladet, og hold spissen nede mot bordet.
      6. Bruk stoffsaksa bare til stoff. Papir gjør den sløv på en ettermiddag.

      ### Når det går galt på symaskinen
      - **Rede av tråd på undersiden:** Overtråden er tredd feil. Løft foten, og tre på nytt.
      - **Hopper over sting:** Nåla er bøyd, sløv eller feil type. Strikket stoff trenger nål med rund spiss.
      - **Stoffet rynker seg:** Du drar. Hendene skal styre, og maskinen skal trekke.
      - **Sømmen ryker når du strekker:** Du sydde rett søm på noe tøyelig. Bruk smal sikksakk.
      - **Den låter rart:** Stopp, slå av, og se etter lo under stingplata.

      ### Ta vare på utstyret
      Valser vaskes med en gang og legges med gummien opp. Pensler vaskes i lunkent vann, formes med fingrene og tørkes liggende. En pensel som har stått på hodet i et glass over helga, er en liten kost. Linoleum og stempler tørkes av med fuktig klut og lagres flatt. Sakser henges opp, for en saks som har falt i gulvet, klipper aldri helt som før. Skriv navn på det som er ditt, og sett resten tilbake der du fant det, også når timen er slutt.`
    ], oppg: [
      { grad: 1, sp: "Hvilket sting velger du til å sy sammen siden på en pute?", svar: "Attersting, eller rettsøm på symaskin." },
      { grad: 2, sp: "Du skal male med mye vann. Hvilken papirvekt velger du, og hvorfor?", svar: "Rundt 300 gram per kvadratmeter. Tykt papir tåler vannet uten å bulke så mye." },
      { grad: 3, sp: "Hvilket trykk velger du til a) femti like invitasjoner, b) ett bilde som aldri kan gjentas, c) nummer på åtte skapdører?", svar: "a) linotrykk eller stempel b) monotypi c) sjablong" }
    ] },

    { navn: "Fire verk du skulle ha tatt på", km: "KM13554", inn: [
      `På museum er regelen «ikke rør», og den er god. Fett fra fingrene sliter på ting i hundre år etter at du har gått. Mange av tingene i montrene ble likevel laget for å bæres, åpnes, klirre og kjennes på. Her er fire du får lov til å ta på med øynene. Bruk fem minutter på hver.

      Gjør det slik: Bestem først hvor på tingen fingeren ville begynt. Flytt blikket like sakte som en finger. Spør om det er kaldt eller varmt, om det gir etter, hvor det har en kant, og om det ville laget lyd. Skriv ned to ord for hver ting før du leser videre. Ord som *fin*, *gammel* og *verdifull* teller ikke.`,
      `### Den som ble sett nedenfra
      I en *waka huia* oppbevarer maorier dyrebare ting. Esken hang under taket.`,
      verk("waka_huia", "Den er skåret på undersiden også. Hvorfor?", 500),
      `**Se:** Følg én linje til den møter en annen. **Tenk:** Hvilken side ville en registrator med kamera kalt «forsiden»? **Prøv:** Finn en ting hjemme der den viktigste siden er en annen enn den som vises. Tegn den fra den siden.

      Mønsteret er skåret så tett at det nesten ikke finnes en glatt flate. Den som skar den, måtte snu esken i hendene hele tiden.`,
      `### Den som lager lyd
      En *sølje* er en brystnål til bunad. Ringene rundt kanten henger løst.`,
      verk("solje", "Hva skjer når den som har den på, går?", 330),
      `**Se:** Tell delene som kan bevege seg. **Tenk:** Mange trodde før at sølv kunne verne mot underjordiske. Hva gjør lyd og blink med en slik tanke? **Prøv:** Heng fem små metallbiter i tråd, og finn ut hvilken avstand som gir lyd.`,
      `### Den som er myk
      Tusenvis av små fjær er knyttet på snorer og sydd fast på stoff i dagens Peru for mer enn tusen år siden.`,
      verk("warifjaer", "Hvilken vei ligger fjærene?", 520),
      `**Se:** Hele panelet er bare to farger og fire ruter, og likevel lever flata. **Tenk:** Hvorfor blir fargen ulik når du går forbi? **Prøv:** Klipp trettito papirstrimler, og lim dem som takstein. Stryk over dem begge veier. Den ene veien er glatt, og den andre gjør motstand. Det er det samme du kjenner på en fugl og på taket av et hus: Lagene ligger slik at noe skal renne av.`,
      `### Den som er bygd av murstein
      Løver som denne sto langs den store prosesjonsveien i Babylon. Hver stein ble formet, glasert og brent for seg.`,
      verk("babylon_love", "Finn skjøtene mellom steinene. Hvor mange lag stein er den høy?", 520),
      `**Se:** Hvor stikker relieffet lengst fram? **Tenk:** Steinene måtte passe sammen *etter* brenning, og leire krymper. Hva må de ha gjort for å holde orden? **Prøv:** Del en tegning i tolv ruter, og la tolv personer lage hver sin i leire uten å se helheten. Legg dem sammen, og se hvor linjene bommer. Der har dere lært mest om hvorfor verksteder bruker maler.

      Gå tilbake til de to ordene du skrev om hver ting. Hvilke av dem kunne du ikke ha brukt om et *foto* av tingen? De ordene er ofte de mest nøyaktige.`
    ], oppg: [
      { grad: 3, sp: "Velg ett av de fire verkene, og beskriv det med bare ord for *berøring* og *lyd*. Fem setninger.", svar: "Et godt svar bruker ord som kald, ru, glatt, skarp, dirrende og hul, og ingen ord for farge." },
      { grad: 4, sp: "Et museum vil la publikum ta på noe. Hva kan de gjøre uten å ødelegge de ekte tingene?", svar: "Lage kopier i samme materiale, ha prøvebiter av materialene, 3D-skrive former i riktig størrelse eller ha timer der en konservator er med. De bør si tydelig hva som er kopi." }
    ] },

    { navn: "Ord for bilder, tidslinje og kilder", km: "KM13551 KM13554", inn: [
      { tab: [["Når du snakker om", "kan du bruke"], ["linje", "tynn, brutt, myk, kantete, retning, omriss"], ["flate", "tett, åpen, mønstret, tom, overlapp"], ["lys", "sidelys, motlys, kontrast, halvtone, slagskygge"], ["farge", "varm, kald, dempet, komplementær, lyshet"], ["rom", "forgrunn, dybde, horisont, utsnitt, beskåret"], ["komposisjon", "balanse, tyngde, rytme, blikkfang, tomrom"], ["overflate", "ru, blank, porøs, riflet, slitt, lagvis"]] },
      { rad: [{ f: F.komposisjon("tredel", "fyr", { linjer: true }), t: "**Tredeling:** blikkfanget på en av linjene" }, { f: F.komposisjon("symmetri", "tre", { linjer: true }), t: "**Midtstilt:** rolig, alvorlig" }, { f: F.komposisjon("diagonal", "båt", { linjer: true }), t: "**Diagonal:** fart, uro" }] },
      `### Setninger å begynne på
      - Det første jeg legger merke til, er …
      - Øyet mitt går fra … til …, fordi …
      - Kunstneren har valgt å la være å vise …
      - Hvis … var borte, ville bildet …
      - Jeg tolker det som …, og det bygger jeg på …

      ### Når var det?
      Årstallene er til hjelp når du skal finne ut hvem som *kan* ha sett hvem.`,
      { f: F.kunsttid({ ider: ["fire_aarstider", "leyster", "labille_guiard", "bolgen"], fra: 1550, til: 1850 }), stor: true },
      { f: F.kunsttid({ ider: ["livets_dans", "zodiaque", "hellesen", "mondrian_rute"], fra: 1890, til: 1930 }), stor: true },
      { tab: [["År", "Kom til etter bildene over"], ["1924", "Surrealismen starter i Paris."], ["1936", "Meret Oppenheim kler en kopp i pels."], ["1971", "Linda Nochlin spør hvem som fikk slippe til."], ["1978", "Mázejoavku starter i Masi."], ["2003–07", "Britta Marakatt-Labba broderer *Historjá*."], ["2022", "Benin-verker begynner å gå tilbake."]] },
      `### Fire steg, fire hjelpespørsmål
      1. **Beskriv:** Kunne en som ikke ser bildet, tegnet det etter det jeg sier?
      2. **Undersøk:** Hvilket virkemiddel gjør mest av jobben? Hva skjer om jeg dekker det til?
      3. **Tolk:** Hva i bildet bygger jeg på? Finnes det noe i bildet som taler *mot* meg?
      4. **Finn sammenhengen:** Hvem betalte, hvor hang det, og hvem fikk se det?

      ### Ord som ligner
      - **Motiv** er det du ser. **Tema** er det bildet handler om.
      - **Form** er tredimensjonal. **Figur** er et omriss på en flate.
      - **Tekstur** er hvordan overflaten kjennes eller ser ut til å kjennes. **Struktur** er hvordan noe er bygd opp.
      - **Original** er det ene verket. **Reproduksjon** er et bilde av det, som alle bildene i denne boka. Størrelse, overflate og lukt mangler alltid.
      - **Kopi** sier fra om at den er en kopi. En **forfalskning** lar være.

      ### Ett minutt om et bilde
      Slik kan det høres ut når noen bruker alle fire stegene på *En bondebegravelse* i kapittel 4:

      «Åtte mennesker står rundt en haug med jord i sterk sol. En mann leser fra ei bok. Ingen tar på hverandre. Lyset er hardt, og det er grønt overalt, så det ser ut som en helt vanlig sommerdag. Det gjør det tristere for meg, for sola bryr seg ikke. Jeg bygger det på kontrasten mellom de mørke klærne og den lyse bakken. Werenskiold malte ute i Telemark på 1880-tallet, da mange kunstnere ville vise folk slik de levde.»

      Les det høyt, og tell setningene med *ser*, *bygger på* og *da*. Det er de som gjør dette til en analyse og ikke bare en mening.`,
      `### Bildene i boka
      Alle kunstverkene er falt i det fri, og bildene av dem er frie eller har en lisens som gir lov til å bruke dem når kilden er oppgitt. Vil du bruke et av dem selv, følger du lenken, leser hva som gjelder, og skriver samme kreditering. Tegningene er laget til boka.

      Skulpturer, tekstiler og bruksting:`,
      { f: F.kunstkilder(VERK.filter(id => TING.includes(id))) },
      `Malerier, tegninger, trykk og fotografier:`,
      { f: F.kunstkilder(VERK.filter(id => !TING.includes(id))) },
      `Straumhamn finnes ikke, og heller ikke menneskene der eller de ni tingene. Kunsthistorien, teknikkene, tallene og lovene er ekte og kontrollert i desember 2026.`
    ], oppg: [
      { grad: 2, sp: "Beskriv teppet *Olaf Liljekrans* i kapittel 5 med minst fire ord fra tabellen.", svar: "For eksempel: tett, mønstret, rytme, omriss, overlapp, lite dybde." },
      { grad: 3, sp: "Kan Hokusai ha sett Cassatts bilde *Båtturen*? Kan Cassatt ha sett *Bølgen*?", svar: "Nei. *Bølgen* er fra rundt 1831, og *Båtturen* fra 1893–94. Hokusai var død da. Cassatt kan ha sett den, for japanske tresnitt ble vist og solgt i Paris." }
    ] }
  ], sam: ["Lys farge først, og litt av den mørke inn i den.", "Puss med ett papir om gangen, og prøv med fingrene.", "Bor litt tynnere enn skruen.", "Oppgi alltid hvem som har laget bildet, og hvor det er hentet."] }
]);
}
