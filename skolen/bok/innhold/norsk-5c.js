/* Norsk 5, kapittel 3: Sleiva går rundt. Tegnesakene og rammen er forklart øverst i norsk-5.js. */
{
const { NATT, SNO, SNO2, SNO3, VARM, TRE, PAP, BLEKK, TX5, p5, c5, e5, r5, g5, t5, ark5, ton5, klipp5, snofall5, folk5, byste5, rygg5, hytte5, rypestrek5, sleiv5, bokark5, bordet5, skaal5, lykt5, bok5, hund5, O, marg5, felt5 } = BOKER["norsk-5"].v;
// Gullfisken. flekk: "maane" eller "egg"
const fisk = (x, y, s, flekk, snu) => g5(x, y, [snu ? -s : s, s], p5("M58 0C44 -26 4 -30 -20 -12C-28 -6 -34 0 -34 2C-34 6 -26 14 -18 18C6 30 44 26 58 0Z", "#f0792a") + p5("M54 0C74 -22 92 -22 98 -26C90 -8 90 8 98 26C84 22 68 18 54 0Z", "#f59a3e") + p5("M-4 -20C8 -40 30 -36 38 -22ZM2 20C8 34 20 34 26 22Z", "#f59a3e") + p5("M-10 -14C-4 -4 -4 8 -10 16", "none", "#c95a16", 2) + c5(-20, -2, 5, "#fff") + c5(-21, -2, 2.600, TX5) + (flekk === "maane" ? p5("M46 -10A11 11 0 1 0 46 10A9 9 0 1 1 46 -10Z", "#fff") : flekk === "egg" ? e5(38, 0, 7, 9.500, "#fff") : ""));
const akvariet = () => { const b = 700, h = 330, [d, f] = ton5(["#f7e7c8", "#efd9ae"]), [d2, f2] = ton5(["#8fcbe6", "#5da7cf"]); return ark5(b, h, d + d2 + klipp5(r5(0, 0, b, h, "#000", 10), r5(0, 0, b, h, f) + r5(50, 24, 190, 180, "#fff", 4) + r5(60, 34, 170, 160, "#bfe3f7") + c5(196, 70, 24, "#ffd75e") + p5("M145 34V194M60 114H230", "none", "#fff", 7) + p5("M36 16H122C110 60 116 120 100 176L44 180Z", "#d8622a", "#b14a1c", 2) + p5("M62 20C58 80 62 130 58 178M86 20C82 80 88 130 80 176", "none", "#b14a1c", 2) + r5(0, 262, b, 70, "#a96f38") + r5(0, 258, b, 9, "#c98d4f")
  + r5(296, 84, 260, 176, f2, 6) + r5(296, 78, 260, 26, "#e6f4fb", 4) + e5(426, 250, 122, 9, "#d9b06b") + g5(486, 246, 1, r5(-26, -50, 52, 50, "#8b93ab") + r5(-34, -66, 18, 66, "#9aa2ba") + r5(16, -66, 18, 66, "#9aa2ba") + p5("M-36 -66h22v-7h-6v7h-5v-7h-5v7h-6zM14 -66h22v-7h-6v7h-5v-7h-5v7h-6z", "#9aa2ba") + p5("M-8 0V-18a8 8 0 0 1 16 0V0Z", "#4b526c")) + p5("M322 250C316 220 332 206 322 178M334 250C340 224 328 214 338 190", "none", "#3f9a5b", 5) + fisk(386, 168, .95, "maane") + c5(338, 146, 4, "#e6f4fb") + c5(330, 130, 5.500, "#e6f4fb") + c5(340, 116, 3.500, "#e6f4fb") + `<rect x="296" y="78" width="260" height="182" rx="6" fill="none" stroke="#5b6b88" stroke-width="4"/>`
  + r5(596, 206, 50, 56, "#d23f34", 5) + r5(592, 198, 58, 12, "#a92d24", 3) + t5(621, 240, "FISKEMAT", { s: 9.500, f: "#fff" }) + p5("M262 254h20M282 254a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M266 254v7M272 254v6", "none", "#c9a23f", 4)), 700, "Et akvarium på en kjøkkenbenk. Gullfisken har en hvit flekk ved halen, formet som en halvmåne."); };
// Spenningskurve med navn. punkter: [x, y, tekst, linje 2]
const kurve = (pkt, { b = 640, h = 270, alt } = {}) => { const d = `M30 ${h - 44}C${b * .16} ${h - 50} ${b * .2} ${h - 70} ${b * .3} ${h - 96}S${b * .5} ${h * .42} ${b * .62} 66C${b * .68} 40 ${b * .72} 44 ${b * .76} 84S${b * .86} ${h - 66} ${b - 24} ${h - 52}`, [g, f] = ton5(["#f5a37f", "#fde9df"]); return ark5(b, h, g + p5(`${d}V${h - 20}H30Z`, f) + p5(d, "none", "#c23f1c", 5) + p5(`M30 ${h - 20}H${b - 14}M${b - 24} ${h - 26}l10 6 -10 6M30 ${h - 20}V24M24 34l6 -10 6 10`, "none", "var(--ink)", 2) + F.tx(b - 20, h - 4, "tid", { s: 13, a: "end", v: 600 }) + F.tx(42, 24, "spenning", { s: 13, a: "start", v: 600 }) + pkt.map(([x, y, t, u, a, l = 0]) => c5(x, y, 7.500, "#fff", `stroke="#c23f1c" stroke-width="4"`) + F.tx(x + (a === "start" ? 14 : a === "end" ? -14 : 0), y - l - (u ? 32 : 15), t, { s: 15.500, a: a || "middle" }) + (u ? F.tx(x + (a === "start" ? 14 : a === "end" ? -14 : 0), y - l - 15, u, { s: 12.500, v: 500, a: a || "middle" }) : "")).join(""), b, alt); };
const tau = () => ark5(600, 110, r5(0, 0, 600, 110, "#dbe9f6", 10) + p5("M20 60C80 40 120 74 180 58S300 44 320 58S440 70 460 56S560 46 584 60", "none", "#b98a4a", 12) + p5("M20 60C80 40 120 74 180 58S300 44 320 58S440 70 460 56S560 46 584 60", "none", "#e2bd80", 4, `stroke-dasharray="7 9"`) + [150, 312, 470].map((x, i) => g5(x, 58, 1, e5(0, 0, 24, 17, "#b98a4a") + p5("M-18 -8C-6 8 6 -14 18 6M-16 8C-4 -8 8 14 18 -6", "none", "#7f5a28", 3)) + t5(x, 98, ["bør", "kuling", "?"][i], { s: 16 })).join(""), 600, "Et tau med tre knuter. Under knutene står det bør, kuling og et spørsmålstegn.");
const ramme = () => ark5(600, 270, [["#f3e2c4", 0, "Norsk 5: seks elever på Stormbu"], ["#f7c9a8", 1, "Kvelden på Stormbu: Herman holder sleiva"], ["#bfe0f7", 2, "«Admiralen»: Elias passer en gullfisk"], ["#d9f0cf", 3, "Fru Aune forteller Elias en hemmelighet"]].map(([f, i, t]) => r5(8 + i * 44, 8 + i * 42, 584 - i * 88, 254 - i * 54, f, 10, `stroke="#8a4b2a" stroke-width="2.500"`) + t5(300, 36 + i * 42 + (i === 3 ? 10 : 0), t, { s: [18, 17, 16, 14.500][i] })).join("") + t5(300, 218, "«Din er nummer …»", { s: 14.500, v: 500 }), 600, "Fire rammer inni hverandre: boka, kvelden på Stormbu, fortellingen om Admiralen og fru Aunes hemmelighet");
const styrke = (l, f) => ark5(620, 84, l.map((o, i) => { const n = l.length, b = 600 / n, h = 26 + i * (44 / (n - 1)); return r5(10 + i * b, 78 - h, b - 6, h, FARGE[f], 5, `opacity="${rd(.25 + .6 * i / (n - 1))}"`) + t5(10 + i * b + b / 2 - 3, 72 - h / 2 + 11, o, { s: 16 }); }).join(""), 620, l.join(", "));

BOKER["norsk-5"].mer = [...(BOKER["norsk-5"].mer || []), () => [
  {
    navn: "Sleiva går rundt",
    laer: ["Forklare hvem som forteller, og hva det gjør med fortellingen", "Lese en lang fortelling og finne det som ikke står rett ut", "Kjenne igjen start, problem, vendepunkt og slutt", "Skrive replikker med riktig tegnsetting", "Bytte ut slappe ord med presise", "Planlegge, skrive og forbedre din egen fortelling"],
    inn: [
      { les: "Dag 3", av: "Onsdag 17. februar", f: bordet5([["Kasper", "sint"], ["Idris", "noytral"], ["Linh", "undrer"], ["Bergljot", "snakker"], ["Ylva", "undrer"], ["Mattis", "noytral"], ["Sunniva", "glad"]], { ting: skaal5(70, 268) + skaal5(175, 292) + skaal5(600, 292) + skaal5(700, 270) + lykt5(520, 278), sleiva: 3, merket: true }), t: "Rundt langbordet den tredje kvelden",
        tekst: `Den tredje dagen hadde alle hørt vinden så lenge at de var begynt å rope uten å merke det. Kasper ropte at noen hadde flyttet kortene hans. Linh ropte at det ikke var hun. Ylva ropte at de måtte slutte å rope.

Da tok Bergljot sleiva ned fra kroken på veggen og slo den i bordet.

Det ble så stille at de hørte Muohta klø seg.

«Den som held sleiva, har ordet», sa Bergljot. «Ingen andre. Sånn ha vi gjort det her når det storme, så lenge æ kan huske. Og den som har ordet, fortæll.»

Så fortalte hun. Det var om en mann som gikk seg vill i tåka og fulgte sine egne spor i ring til han møtte seg selv i døra. Hun brukte ikke bok, og hun lette aldri etter et ord. Da hun var ferdig, sendte hun sleiva videre.

Sunniva fortalte om farmor og elgen. Risten fortalte om en rein som kunne åpne kjøleskap. Kasper fortalte en vits og ville ikke gi fra seg sleiva. Det var da han fikk se det.

«Her er noe skåret inn», sa han og holdt skaftet opp mot lykta. «1967. Og en fugl.»

Mattis lente seg fram. Han så lenge. «D-det er den samme», sa han. «Se på t-tærne. Den har for mange.»

Ylva hentet hytteboka og la siden ved siden av sleiva. Det var ikke tvil. Samme rype. Samme runde bryst, samme løftede fot, og samme altfor mange tær.

«Så den femte skar ut sleiva», sa Idris sakte. «Eller tegnet av den.»

«Og i 1967 satt de her», sa Linh. «Akkurat her. Og fortalte.»

Bergljot hadde reist seg for å legge i ved. Det var god fyr i ovnen fra før.` },
      { tenk: "Hva har rypa på sleiva og rypa i hytteboka felles? Finn tre ting.", svar: "Det runde brystet, den løftede foten og for mange tær." },
      { tenk: "Les den siste setningen en gang til. Hvorfor tror du Bergljot legger i ved?", svar: "Ovnen trenger det ikke, så hun gjør det nok for å slippe å være med på samtalen. Teksten sier det ikke rett ut.", linjer: 2 },
      `### En fortelling med fortellinger inni
Når noen i en fortelling begynner å fortelle, får du en fortelling inni fortellingen. Den ytterste kalles en **rammefortelling**, for den ligger rundt de andre som en ramme rundt et bilde. Boka du leser nå, er laget slik.

Det er en gammel idé. Rundt 1350 skrev italieneren Giovanni Boccaccio om ti unge mennesker som har flyktet fra pesten til et hus på landet. De forteller hverandre én historie hver, i ti dager. Regn ut hvor mange det blir. Boka heter *Dekameronen*, som betyr omtrent «ti dager». I *Tusen og én natt*, som er samlet av fortellere fra Persia, India og de arabiske landene, forteller Sjeherasad for å redde livet. Du møter henne i kapittel 7.`,
      { f: ramme(), t: "Rammer inni rammer. Den innerste finner du i del 3B." }
    ],
    del: [
      {
        navn: "Hvem er det som forteller?", ferd: ["l5-forteller"], antall: 1,
        inn: [
          `En tekst har en **forfatter**: det virkelige mennesket som skrev den. En fortelling har i tillegg en **forteller**: stemmen inne i teksten som sier hva som skjer. De to er ikke den samme. En voksen forfatter kan la en femåring fortelle, eller en hund.

Her er to tekster om samme kveld. Finn ut hvem som forteller i den første, før du leser den andre.`,
          { les: "Den siste biten", av: "Første utgave", tekst: `Jeg hørte papiret lenge før de andre. Det er en fin lyd. Den kom fra jakka som henger lavest.

Jeg gikk dit, helt rolig, som om jeg bare skulle strekke på meg. Ingen så ned. De ser sjelden ned. Jeg stakk nesa i lomma. Det var mørkt der, og det luktet av votter og lykke.

Etterpå la jeg meg under bordet og lukket øynene. Da ropingen begynte, skyldte de på hverandre. Jeg synes de burde snakke penere til folk.` },
          { les: "Den siste biten", av: "Andre utgave", tekst: `Kasper stakk hånda i jakkelomma og fant bare papir. Han hadde spart den siste sjokoladebiten i to dager.

«Hvem har tatt den?» ropte han. Linh ristet på hodet. Idris viste fram begge hendene. Kasper kjente at øynene ble varme, og det ble han enda sintere av, for han hadde lyst til at de skulle tro at det bare var sjokolade.

Under bordet lå Muohta og sov. Halen hennes slo to ganger i golvet.` },
          { regel: "**Jeg-forteller:** Fortelleren er med selv. Vi får vite det én person (eller én hund) ser, tenker og føler. Se etter *jeg, meg, min, vi*.\n\n**Han/hun-forteller:** Fortelleren står utenfor og sier *han, hun, de* eller navnet. Den kan følge én person tett, eller vite alt om alle.", navn: "To slags fortellere" },
          { tab: [["", "Jeg-forteller", "Han/hun-forteller"], ["Hva får vi vite?", "Bare det jeg-et vet", "Så mye fortelleren vil dele"], ["Fordel", "Du kommer tett på, som om noen betror seg til deg", "Du kan være flere steder"], ["Pass på", "Jeg-et kan ta feil, eller lyve litt", "Kan bli fjernt hvis vi ikke får vite hva noen føler"]], t: "Hva gir de to?" },
          `Hvem vi følger, og hva den personen vet, kalles **fortellersynsvinkelen**. Bytter du den, bytter du hele historien. I den første utgaven synes vi synd på ingen og ler litt. I den andre forstår vi at Kasper er lei seg, og at det handler om mer enn sjokolade.

### Fella med replikkene
Se på denne setningen: *«Jeg er ikke sint», sa Kasper.* Det står *jeg*, men det er Kasper som sier det. Fortelleren sier *Kasper*. Altså er det en han/hun-forteller. Se bort fra alt som står inne i hermetegnene når du leter etter fortelleren.

### Personer og miljø
To ord til trenger du når du snakker om fortellinger. **Personene** er dem det handler om. Den viktigste kalles hovedpersonen. **Miljøet** er stedet og tiden: et rom, en årstid, et århundre. Miljøet er ikke bare pynt. På en fjellhytte i storm kan ingen gå sin vei når de blir uvenner, og derfor må noe skje.`,
          { feil: "Mange tror at det er forfatteren som er «jeg» i en jeg-fortelling.", rett: "Forfatteren kan finne på et jeg, akkurat som andre personer. Ingen tror at det var en hund som skrev «Den siste biten». Si «fortelleren mener …» når du snakker om teksten, ikke «forfatteren mener …»." }
        ],
        oppg: [
          O(1, "Hvem forteller i den første utgaven av «Den siste biten»? Finn to bevis.", "Hunden Muohta. For eksempel: jakka «som henger lavest», «Ingen så ned», «stakk nesa i lomma» og at fortelleren legger seg under bordet."),
          O(2, "Jeg-forteller eller han/hun-forteller?\n\na) Vi hadde gått i en time da skoen min røk.\n\nb) «Jeg vil hjem», sa Linh, men ingen hørte henne.\n\nc) Idris trodde at han var alene.", "a) jeg-forteller b) han/hun-forteller («jeg» står bare i replikken) c) han/hun-forteller"),
          O(3, "I den andre utgaven slår halen til Muohta to ganger i golvet. Hvorfor har forfatteren tatt med det?", "Det er et hint om at Muohta er våken og vet mer enn hun gir seg ut for. Leseren skjønner hvem som tok sjokoladen, men det gjør ikke Kasper.", { linjer: 2 }),
          O(4, "Skriv «Den siste biten» en tredje gang, sett fra Linhs side. Hun har fått skylden. Bruk jeg-forteller, og skriv seks til åtte setninger.", "Du vurderer selv. Sjekk at teksten bare forteller det Linh kan vite, og at hun ikke vet hva Muohta har gjort.", { linjer: 9 }),
          O(5, "«Jeg synes de burde snakke penere til folk», sier fortelleren i den første utgaven. Hvorfor er det morsomt? Hva kaller du en forteller man ikke kan stole helt på?", "Det er hunden selv som har skylden for bråket, men den later som om de andre oppfører seg dårlig. En slik forteller kan vi kalle upålitelig.", { linjer: 4 })
        ]
      },
      {
        navn: "En lang fortelling: Admiralen", ferd: ["l5-fortelling"], antall: [1, 0, 1, 0, 0],
        inn: [
          `Sleiva kom til Herman. Han snudde den et par ganger. «Denne hendte i Bergen for lenge siden», sa han. «Med en gutt jeg kjente.»

Fortellingen tar omtrent ti minutter å lese. Finn et godt sted å sitte. Ikke stopp for hvert ord du lurer på. Det kommer to stopp underveis, med spørsmål som du bare skal *tenke* på, ikke skrive.`,
          { les: "Admiralen", av: "Slik Herman fortalte den", f: akvariet(), t: "Admiralen på kjøkkenbenken hos fru Aune", tekst: `Fru Aune i første etasje skulle til søsteren sin i Kragerø i to uker. Før hun dro, ga hun Elias en nøkkel og en boks med fiskemat.

«Én klype om dagen», sa hun. «Og trekk for gardinen når sola står på. Og snakk litt med ham. Det er han vant til.»

Admiralen var en gullfisk. Han bodde i et akvarium på kjøkkenbenken sammen med et slott av stein, og ved halen hadde han en hvit flekk som lignet en halvmåne. For jobben skulle Elias få to hundre kroner. De pengene hadde han allerede brukt, inni hodet, på et par keeperhansker.

De fire første dagene gikk det fint. Elias låste seg inn klokka ni, ga én klype og sa: «Hei. Det regner i dag også.» Admiralen åpnet og lukket munnen. Det så ut som om han var enig.

Så ble det sol. Når sola skinner i Bergen, venter man ikke. Alle i gata dro ut for å bade, og Elias ble med. Neste dag også. Og den neste. Først på søndag kveld, da han lå i senga med salt i håret, kom han på det. Ikke maten. Den tålte fisken å vente på. Det var gardinen.

Han løp ned trappa i pysjamasen. Hånda skalv så nøkkelen ikke ville inn i låsen. På kjøkkenet var det stille og så varmt som i et drivhus. Vannet i akvariet var grått. Admiralen lå på siden, helt øverst.

«Hei», sa Elias.

Ingen åpnet munnen.` },
          { tenk: "**Stopp her.** Hva var det Elias hadde glemt, og hvorfor var det så farlig? Hva ville *du* ha gjort nå?", svar: "Han hadde glemt å trekke for gardinen. Sola varmet opp vannet i akvariet så mye at fisken døde. Resten svarer du selv på." },
          { les: "Admiralen, del 2", tekst: `Han satt lenge på kjøkkengolvet. Han kunne ringe fru Aune med en gang. Han kunne vente til hun kom, og si det da. Eller han kunne gjøre det han gjorde.

Mandag morgen tømte han sparegrisen. Det var to hundre og tretti kroner i den. I dyrebutikken var det førti gullfisker, og Elias sto med nesa mot glasset i tre kvarter.

«Leter du etter noe spesielt?» spurte mannen i butikken.

«En med en hvit flekk ved halen», sa Elias. «Formet som en halvmåne.»

Mannen så på ham. «En som ligner på en annen», sa han. Det var ikke et spørsmål.

Den de fant, hadde en flekk som lignet mer på et egg. Men i dårlig lys, og hvis man ikke så så nøye etter …

Admiralen begravde han bak sykkelskuret, i en skoeske.

Resten av uka var Elias på kjøkkenet to ganger om dagen. Han trakk for gardinen. Han skrubbet slottet med en tannbørste. Han snakket til han ble hes. Men han sa aldri «Admiralen». Han sa bare «du».

Fru Aune kom hjem en lørdag. Elias sto i gangen med nøkkelen i hånda og hørte at hun satte fra seg kofferten. Hun gikk bort til akvariet, bøyde seg ned og ble stående slik. Klokka på veggen tikket. Elias talte til nitten.

«Han ser godt ut», sa fru Aune til slutt. «Yngre, nesten.»

«Han har spist mye», sa Elias.

Hun ga ham to hundrelapper. Han takket og gikk opp trappa, og for hvert trinn ble de tyngre. I tredje etasje snudde han.` },
          { tenk: "**Stopp igjen.** Hvorfor sier Elias bare «du» til den nye fisken? Hva kan gjøre to papirlapper tunge?", svar: "Fordi han vet at det ikke er Admiralen, og ikke klarer å si navnet. Pengene veier ikke mer, men han har dårlig samvittighet, og den blir verre for hvert trinn." },
          { les: "Admiralen, del 3", tekst: `Da hun åpnet, sto han med pengene i hånda og begynte å gråte før han rakk å si noe. Så kom alt på en gang: sola, gardinen, skoesken, mannen i butikken. «Det er ikke Admiralen», sa han. «Jeg kjøpte en annen. Unnskyld.»

Fru Aune sa ingenting. Hun gikk bort til kjøleskapet og tok ned et gammelt fotografi. En liten gutt holdt armene rundt et akvarium.

«Se på halen», sa hun.

Elias så. Fisken på bildet hadde ingen flekk i det hele tatt.

«Det der er den første Admiralen», sa fru Aune. «Han tilhørte barnebarnet mitt. Han døde mens gutten var på ferie, og jeg syntes så synd på ham at jeg kjøpte en ny. Nummer to strøk med da mannen min skulle skifte vann. Han kjøpte nummer tre samme dag og trodde aldri at jeg merket det. Nummer fire kom hun som passet ham før deg, med. Det var den med halvmånen.» Hun så på akvariet. «Din er nummer fem.»

Elias måtte sette seg. «Så du visste det», sa han. «Med en gang.»

«Da jeg så flekken.»

«Hvorfor sa du ikke noe?»

Fru Aune tenkte seg om. «Jeg sa ikke noe til mannen min heller», sa hun. «Det har jeg angret på. Vi kunne ha ledd av det sammen i mange år.»

Hun tok den ene hundrelappen og puttet den i forklelommen. «Den er for gardinen», sa hun. Så brettet hun fingrene hans rundt den andre. «Og den er for trappa.»

Ute hadde det begynt å regne. Elias ble til kveldsmat. Før han gikk, bøyde han seg ned til glasset.

«Hei», sa han til fisken. «Jeg heter Elias. Hva heter du?»` },
          `Ingen sa noe da Herman la fra seg sleiva. Så sa Kasper: «Var det deg?»

«Den som ikke har sleiva», sa Herman, «må vente på tur.»

### På linjene, mellom linjene og bak linjene
Du kan svare på en tekst på tre dybder.`,
          { tab: [["", "Hvor er svaret?", "Eksempel fra Admiralen"], ["**På linjene**", "Det står der. Du kan peke på det.", "Hvor mange gullfisker var det i butikken? *Førti.*"], ["**Mellom linjene**", "Du må legge sammen flere spor.", "Forsto mannen i butikken hva som hadde skjedd? *Ja. «En som ligner på en annen», sa han, og det var ikke et spørsmål.*"], ["**Bak linjene**", "Du bruker det du vet om livet, og sier hva du mener.", "Var det riktig av fru Aune å vente med å si det?"]], t: "Tre slags spørsmål, tre slags svar" },
          `Det beste i en fortelling står ofte mellom linjene. Forfatteren kunne ha skrevet *Elias hadde dårlig samvittighet*. I stedet ble sedlene tyngre for hvert trinn. Da får *du* tenke ordet selv, og det du har tenkt selv, sitter lenger.`,
          { feil: "Mange svarer på spørsmål mellom linjene med det de selv ville ha gjort eller følt.", rett: "Svaret må ha et bevis i teksten. Skriv «Jeg tror …, for i teksten står det …». Finner du ikke noe å sette etter *for*, er det bare gjetning." }
        ],
        oppg: [
          O(1, "Hvilke tre ting ba fru Aune Elias om å gjøre?", "Gi fisken én klype mat om dagen, trekke for gardinen når sola sto på, og snakke litt med ham."),
          O(2, "Sett hendelsene i riktig rekkefølge:\n\na) Elias tømmer sparegrisen. b) Fru Aune viser et fotografi. c) Elias bader i tre dager. d) Elias snur i tredje etasje. e) Elias begraver Admiralen.", "c, a, e, d, b"),
          O(2, "Hvor mange admiraler har det vært? Hvem kjøpte dem?", "Fem. Den første var barnebarnets. Nummer to kjøpte fru Aune, nummer tre mannen hennes, nummer fire hun som passet fisken før, og nummer fem Elias."),
          O(3, "«Han ser godt ut. Yngre, nesten.» Hva er det fru Aune egentlig sier? Når skjønte du det?", "At hun ser at det er en annen fisk. Det skjønner man helt sikkert først når hun viser fotografiet, men ordet «yngre» er et hint.", { linjer: 3 }),
          O(3, "Hva er den ene hundrelappen «for gardinen» og den andre «for trappa»?", "Den ene tar hun tilbake fordi han glemte gardinen. Den andre får han beholde fordi han kom ned trappa igjen og fortalte sannheten.", { linjer: 3 }),
          O(4, "Hvorfor angrer fru Aune på at hun ikke sa noe til mannen sin? Hva tror du er grunnen til at det ikke går an lenger?", "Hun mistet noe de kunne ha hatt sammen, nemlig å le av det. Trolig er han død, for hun sier «kunne ha ledd» og bor alene, men det står ikke rett ut.", { linjer: 4 }),
          O(4, "Tror du at gutten i fortellingen er Herman selv? Skriv begge deler: det som taler for, og det som taler mot.", "For: Han er fra Bergen, han vet hva gutten tenker, og han svarer ikke på spørsmålet til Kasper. Mot: Han sier selv at det var «en gutt jeg kjente», og en forteller kan dikte hva personer tenker.", { linjer: 5 }),
          O(5, "Hva mener du fortellingen handler om, dypest sett? Velg ett av ordene *skam, ærlighet, vennskap, ansvar*, og forklar med to bevis fra teksten.", "Alle fire går an. For eksempel skam: Alle som mistet en fisk, gjemte det bort. Elias klarer ikke å si navnet, og mannen til fru Aune trodde aldri at hun merket noe.", { linjer: 7 })
        ]
      },
      {
        navn: "Slik er en fortelling bygd", ferd: ["l5-oppbygging"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Ta bort Elias' problem, og se hva som skjer: *Elias passet en gullfisk. Det gikk fint. Fru Aune kom hjem.* Det er sant nok, men ingen ville bedt om å høre det en gang til.

En fortelling trenger noe som går galt. Så lenge vi ikke vet hvordan det skal gå, lener vi oss fram. Hvor mye vi lener oss, kan tegnes som en **spenningskurve**.`,
          { f: kurve([[88, 218, "start", "Elias får jobben", "middle", 10], [232, 158, "problem", "fisken er død", "end"], [416, 57, "vendepunkt", "han snur i trappa", "end"], [598, 214, "slutt", "en ny «Hei»", "middle", 16]], { alt: "Spenningskurve for Admiralen med start, problem, vendepunkt og slutt" }), t: "Spenningskurven til «Admiralen»" },
          { tab: [["Del", "Hva den gjør", "I «Admiralen»"], ["**Start**", "Vi møter hovedpersonen og stedet.", "Elias får nøkkelen til fru Aune."], ["**Problem**", "Noe går galt, og det blir verre.", "Fisken dør. Han kjøper en ny og må lyve."], ["**Vendepunkt**", "Her avgjøres det hvordan det skal gå. Etterpå er det ingen vei tilbake.", "Han snur i tredje etasje og går ned."], ["**Slutt**", "Vi får vite hvordan det gikk.", "Hemmeligheten, hundrelappen og en ny «Hei»."]], t: "Fire deler" },
          `Vendepunktet er ofte lite. Ingen bygning raser. Elias snur i ei trapp, det er alt. Men hadde han fortsatt opp, ville resten av fortellingen aldri ha skjedd. Finn vendepunktet ved å spørre: **Når ble det avgjort?**

### Sagn: korte fortellinger folk har trodd på
Risten tok sleiva. «Når vi først snakker om vind», sa hun. Det hun fortalte, var et **sagn**. Et sagn er kort, er ofte knyttet til et bestemt sted, og ble fortalt som om det var sant. Et **eventyr**, derimot, begynner gjerne med «det var en gang», og ingen venter at du skal tro på det.`,
          { les: "Vindknutene", av: "Sagn, gjenfortalt etter gammel tradisjon fra kysten i nord", f: tau(), t: "Tauet med de tre knutene", tekst: `Ytterst på et nes bodde det en gang ei gammel kone som solgte vind. Folk lo av det når de satt hjemme. De lo mindre når de lå i ro på havet uken før jul og skulle hjem.

En skipper hadde ventet på vind i ni dager. Til slutt rodde han inn til neset. Kona hentet et tau med tre knuter på. «Løs den første når du vil ha god bør», sa hun. «Løs den andre når du vil ha kuling. Den tredje skal du la være.»

Skipperen betalte og løste den første knuten. Seilet fyltes, og båten gled av sted som en skøyte på is. Mannskapet sang. Men det gikk ikke fort nok for skipperen, og han løste den andre. Nå skummet det om baugen, og før kvelden så de lysene hjemme.

«Vi er jo nesten framme», sa styrmannen. «Kast tauet.»

Men skipperen sto med den tredje knuten mellom fingrene. Han hadde betalt for tre. «Hva skal jeg med en knute jeg ikke får vite noe om?» sa han og dro.

Stormen kom fra alle kanter samtidig. Den tok seilet først, så masta og så båten. De ble slått i land på sin egen strand, våte, forslåtte og i live. Alt de hadde om bord, lå på bunnen.

Skipperen gikk aldri til sjøs mer. Men tauet beholdt han. Det hang over døra hans, uten en eneste knute, og når noen spurte hva det var, sa han: «Det er det dyreste jeg har kjøpt.»` },
          { visste: "Troen på knuter som holder på vinden, finnes i mange land rundt havet i nord. I 1555 trykket den svenske presten Olaus Magnus et bilde av en vindselger med tre knuter på tauet." },
          { eks: "Finn vendepunktet i «Vindknutene».", los: ["Start: Skipperen venter på vind og kjøper tauet.", "Problemet vokser: Han løser én knute, så én til. Han vil ha mer.", "Når ble det avgjort? Ikke da stormen kom, for da var det for sent. Det ble avgjort da han **dro i den tredje knuten**. Det er vendepunktet.", "Slutt: Forliset, og tauet over døra."] },
          `Legg merke til tallet *tre*. To knuter går bra, den tredje går galt. Sagn og eventyr over hele verden er bygd slik. Gjentakelsen lærer oss hva vi skal vente, og så kommer det noe annet.

### Fire setninger er nok
Skal du fortelle om ei bok eller en film til noen, trenger du ikke ta med alt. Skriv én setning til hver del: Hvem? Hva ble problemet? Når snudde det? Hvordan gikk det? Vil du at de skal lese boka selv, stopper du etter den andre.`,
          { feil: "Mange tror at vendepunktet er det samme som slutten, eller at det må være det mest dramatiske som skjer.", rett: "Vendepunktet kommer *før* slutten og bestemmer den. Det kan være stille: et valg, en setning, ei hånd som drar i et tau." }
        ],
        oppg: [
          O(1, "Hva skulle hver av de tre knutene gi?", "Den første god bør (god vind i ryggen), den andre kuling. Den tredje ga storm, men det sa kona ikke. Hun sa bare at han skulle la den være."),
          O(2, "Hva er forskjellen på et sagn og et eventyr?", "Et sagn er kort, er ofte knyttet til et sted og ble fortalt som sant. Et eventyr er diktet, begynner gjerne med «det var en gang», og ingen venter at man skal tro på det.", { linjer: 3 }),
          O(3, "Advarte kona skipperen godt nok? Hva kunne hun ha sagt? Hva tror du *han* ville ha gjort da?", "Hun sa «den tredje skal du la være», men ikke hvorfor. Hun kunne ha sagt at det ble storm. Kanskje ville han ha prøvd likevel, for han likte ikke å ha betalt for noe han ikke fikk bruke.", { linjer: 4 }),
          O(4, "Gjenfortell ei bok, en film eller et spill du kjenner, med nøyaktig fire setninger: start, problem, vendepunkt, slutt.", "Du vurderer selv. Sjekk at setning tre sier når det ble avgjort, og ikke hvordan det gikk.", { linjer: 6 }),
          O(4, "Tegn spenningskurven til «Vindknutene» i skriveboka. Sett av minst fem punkter med navn.", "Kurven bør stige litt ved hver knute, være på topp når den tredje knuten løses og stormen kommer, og så falle. For eksempel: venter på vind, kjøper tauet, første knute, andre knute, tredje knute, forlis, tauet over døra.", { fri: true }),
          O(5, "Lag ditt eget sagn på omtrent en halv side. Det skal være knyttet til et sted du kjenner (en stein, en bakke, et hus), ha noe som skjer tre ganger, og slutte med noe man fortsatt kan se.", "Du vurderer selv. Sjekk de tre kravene, og at sagnet er kort. Skriv i skriveboka.", { fri: true })
        ]
      },
      {
        navn: "Når noen snakker i teksten", ferd: ["s5-direkte-tale"], antall: [1, 1, 2, 1, 1],
        inn: [
          `Når du skriver nøyaktig det en person sier, kalles det **direkte tale**. Det du skriver, er en **replikk**. Replikker gjør en fortelling levende, for da hører leseren stemmene. Men leseren må få vite hvor stemmen begynner, og hvor den slutter. Det er tegnene som sier det.

Vi bruker **anførselstegn**, også kalt hermetegn: **«** før og **»** etter.`,
          { tab: [["Navnet kommer …", "Slik skriver du", "Pass på"], ["etter, vanlig replikk", "«Det blåser», sa Idris.", "Ikke punktum inni. Komma *etter* »."], ["etter, spørsmål", "«Blåser det?» spurte Linh.", "**?** inni. Ikke komma. Liten bokstav etterpå."], ["etter, utrop", "«Hold fast!» ropte Herman.", "**!** inni. Ikke komma."], ["foran", "Idris sa: «Det blåser.»", "Kolon, stor bokstav, og punktumet inni."], ["midt i", "«Jeg tror», sa Ylva, «at det snør.»", "Liten bokstav når setningen fortsetter."]], t: "Fem måter å skrive replikker på" },
          { regel: "Tenk på anførselstegnene som to hender som holder rundt det personen sier.\n\n**?** og **!** hører til replikken og blir med inn mellom hendene.\n\n**Kommaet** hører til fortelleren og står utenfor.\n\n**Ny person snakker? Ny linje.**", navn: "To hender" },
          { eks: "Sett tegnene: *kommer det mer snø spurte Kasper ja sa Bergljot det kjæm mer*", los: ["Finn ordene som blir *sagt*: «kommer det mer snø», «ja» og «det kjæm mer».", "Det første er et spørsmål: **«Kommer det mer snø?» spurte Kasper.** Spørsmålstegnet står inni, og det skal ikke være komma.", "Ny person, ny linje: **«Ja», sa Bergljot. «Det kjæm mer.»** Etter *Bergljot* er det punktum, for *Det kjæm mer* er en ny setning."] },
          `### Replikkstrek
I mange bøker finner du en strek i stedet for anførselstegn:

> – Kommer det mer snø? spurte Kasper.
> – Ja, sa Bergljot.

Streken heter **replikkstrek**. Den står bare foran, og hver replikk begynner på ny linje. Begge måtene er riktige. Velg én, og hold deg til den i hele teksten.

### Du trenger ikke «sa» hver gang
Er det bare to som snakker, vet leseren hvem sin tur det er. Da kan du la noen replikker stå helt alene. Du kan også la personen *gjøre* noe i stedet: *«Jeg er ikke redd.» Kasper dro lua ned over øynene.* Nå vet vi hvem som snakket, og litt mer enn det.

Bytt ut *sa* når måten er viktig: *hvisket, mumlet, ropte, freste, innrømmet, løy*. Men ikke hver gang. Ordet *sa* er nesten usynlig, og det er det som er så bra med det.`,
          { feil: "Mange skriver **«Det blåser.» sa Idris** eller **«Blåser det?», spurte Linh**.", rett: "**«Det blåser», sa Idris.** Punktumet venter til hele setningen er slutt. **«Blåser det?» spurte Linh.** Spørsmålstegnet er sterkt nok alene, så kommaet er overflødig." }
        ],
        oppg: [
          O(1, "Sett inn anførselstegn og komma: *Suppa er varm sa Bergljot.*", "«Suppa er varm», sa Bergljot."),
          O(2, "Skriv replikken på nytt, slik at navnet står først: *«Jeg er mett», sa Muohtas eier.*", "Muohtas eier sa: «Jeg er mett.»"),
          O(3, "Sett inn alle tegnene som mangler:\n\n*hvem har spist brunosten spurte Ylva ikke jeg sa Kasper han tørket seg om munnen*", "«Hvem har spist brunosten?» spurte Ylva. (ny linje) «Ikke jeg», sa Kasper. Han tørket seg om munnen.", { linjer: 4 }),
          O(4, "Skriv en samtale på seks replikker mellom to som er uenige om hvem som skal hente ved. *Sa* skal bare stå én gang, men leseren skal alltid vite hvem som snakker.", "Du vurderer selv. Sjekk at hver ny person får ny linje, og at du har brukt handlinger («Linh knyttet skoene ekstra sakte») for å vise hvem som snakker.", { linjer: 9 }),
          O(5, "Den samme replikken, *Så fint*, kan bety to helt forskjellige ting. Skriv to korte scener der den blir sagt: én gang ekte og én gang ironisk (det motsatte av det personen mener). Leseren skal skjønne forskjellen uten at du forklarer den.", "For eksempel: Hun holdt votten opp mot lyset og strøk over mønsteret. «Så fint», sa hun. / Suppa rant langsomt ned i støvelen hans. «Så fint», sa han.", { linjer: 8 })
        ]
      },
      {
        navn: "Ord som treffer", ferd: ["s5-ordvalg"], antall: [1, 1, 1, 1, 1],
        inn: [
          `*Herman gikk ut i gangen.* Greit nok. Men hvordan? Var han sint? Skulle han overraske noen? Hadde han vondt i en tå? Ordet *gikk* er så vanlig at det nesten ikke sier noe.

*Herman* ***listet*** *seg ut i gangen.* Nå vet du mer, enda setningen er like kort. Det kalles et **presist** ord: et ord som treffer akkurat det du mener.`,
          { rad: [["trampet", "sint", [[0, 0], [30, 0], [60, 0], [90, 0]], 1.5], ["tuslet", "lei", [[0, 0], [16, 1], [32, 0], [48, 1], [64, 0]], .8], ["spratt", "glad", [[0, -6], [38, -26], [76, -6]], 1]].map(([o, m, sp, s]) => ({ f: ark5(170, 150, r5(0, 0, 170, 150, "#eaf1fa", 10) + g5(40, 8, .86, `<svg x="0" y="0" width="100" height="112" viewBox="0 0 100 112">${folk5("Herman", { mine: m })}</svg>`) + sp.map(([x, y]) => e5(40 + x, 134 + y, 8 * s, 4.500 * s, "#8ba0c4")).join("")), t: `Herman **${o}** ut i gangen.` })), t: "Samme gang, tre ganger" },
          { tab: [["Slapt ord", "Presise ord", "Tenk på forskjellen"], ["gå", "liste, trampe, tusle, spankulere, slentre, luske", "Den som *lusker*, har noe å skjule."], ["si", "hviske, mumle, brøle, innrømme, påstå", "Den som *påstår*, blir ikke trodd av alle."], ["se", "stirre, skimte, kikke, glo, få øye på", "Å *skimte* er å se nesten ikke noe."], ["fin", "koselig, elegant, stille, blank, fargerik", "Hva er det som er fint?"], ["ting", "verktøy, minner, rot, småstein", "Hvilke ting?"]], t: "Bytt ut ordet når det er for slapt" },
          `### Ord har styrke
Noen ord ligger på samme trapp, men på ulike trinn. Velger du et trinn for høyt, overdriver du. Velger du for lavt, tror ikke leseren at det var så ille.`,
          { f: styrke(["bris", "kuling", "storm", "orkan"], "bla") + styrke(["litt redd", "redd", "vettskremt"], "rod"), t: "Fra svakt til sterkt" },
          `Et råd: Ikke begynn på toppen. Var alt *forferdelig* og *helt utrolig* i første avsnitt, har du ingen ord igjen når hytta mister taket. Ord som *veldig, kjempe* og *utrolig* slites fort. *Veldig kaldt* er svakere enn *isnende*, og svakest av alt er *veldig veldig veldig kaldt*.

### Slipp å si det samme ordet
> **Muohta** er en hund. **Muohta** er svart og hvit. **Muohta** liker brunost.

Leseren blir trøtt. Bruk pronomen (*hun*), et annet navn på det samme (*hunden, gjesten under bordet*), eller slå sammen setningene:

> **Muohta** er en svart og hvit hund som liker brunost. **Hun** har aldri fått nok av den.

Men pass på at det er klart hvem *hun* er. «Linh så på Muohta. Hun gjespet.» Hvem gjespet?`,
          { eks: "Gjør teksten bedre: *Det var kaldt. Vi gikk inn. Det var fint der inne. Det luktet godt.*", los: ["Finn de slappe ordene: *kaldt, gikk, fint, godt*. De sier at noe var bra eller dårlig, men ikke *hva*.", "Spør sansene: Hva så du? Hva hørte du? Hva luktet det?", "**Forslag:** Øyevippene våre var frosset sammen. Vi snublet inn i gangen. Bak døra knitret ovnen, og hele stua luktet av kaffe, våt ull og nystekte lapper."] },
          { feil: "Mange tror at en tekst blir god av mange fine og vanskelige ord.", rett: "Et enkelt ord som treffer, er bedre enn et fint ord du ikke er sikker på. *Hun skimtet rett på meg i fem minutter* er galt, for å skimte er å se utydelig. Er du i tvil, slå opp ordet." }
        ],
        oppg: [
          O(1, "Skriv ordene fra svakest til sterkest: *rasende, irritert, sint*", "irritert, sint, rasende"),
          O(2, "Bytt ut ordet *sa* med et som passer bedre:\n\na) «Hysj, de sover», sa Sunniva.\n\nb) «Det var jeg som tok den», sa Kasper.\n\nc) «Alle ut!» sa Herman.", "For eksempel: a) hvisket b) innrømmet (eller mumlet) c) ropte (eller brølte)"),
          O(3, "Skriv om, slik at *hytta* bare står én gang:\n\n*Hytta er gammel. Hytta har torv på taket. Folk har sovet i hytta i hundre år.*", "For eksempel: Den gamle hytta har torv på taket. Folk har sovet i den i hundre år. / Stormbu er en gammel hytte med torv på taket, og her har folk sovet i hundre år.", { linjer: 3 }),
          O(4, "Beskriv et rom du kjenner, på fem setninger. Du har ikke lov til å bruke ordene *fin, stygg, bra, koselig, er* eller *var*.", "Du vurderer selv. Uten *er* og *var* må du finne andre verb: *Lyset faller inn …, det lukter …, bøkene ligger …*", { linjer: 7 }),
          O(5, "Skriv den samme hendelsen to ganger: Noen åpner ei dør. Første gang skal leseren bli redd, andre gang glad. Du skal ikke skrive hva leseren skal føle. La ordene gjøre jobben.", "For eksempel redd: Dørhåndtaket sank. Langsomt. Ingen hadde banket. / Glad: Døra føk opp, og snø, latter og lukta av boller veltet inn på en gang.", { linjer: 8 })
        ]
      },
      {
        navn: "Skriv din egen fortelling", ferd: ["s5-fortelling"], antall: [1, 1, 1, 0, 1],
        inn: [
          `Idris skulle skrive om noe som hadde hendt på Stormbu. Han skrev dette på fire minutter:`,
          { les: "På do", av: "Idris, første utkast", tekst: `Jeg måtte på do om natta. Herman ble med. Det blåste veldig. Så mistet jeg lykta, og det var skummelt. Så fant vi do. Så gikk vi tilbake, og jeg la meg.` },
          `Det er et godt utkast. Et **utkast** er det første du skriver, og det skal bare få historien ned på papiret. Alt som trengs, er der: et sted, to personer, noe som går galt. Men leseren rekker ikke å bli redd.

Idris fikk tre spørsmål av de andre: *Hvordan var det å gå der ute? Hva tenkte du da lykta ble borte? Hva sa Herman?* Så skrev han på nytt.`,
          marg5([["Tauet dirret mellom vottene mine.", "Vi er midt i det. Ingen «Jeg skal fortelle om …»."], ["«Førti meter», ropte Herman bak meg. «Bare tell skrittene!»", "En replikk. Vi får vite hvor langt det er, og at de er to."], ["Tjueen. Tjueto. Snøen stakk i ansiktet som nåler, og lyset fra hodelykta nådde ikke lenger enn til mine egne føtter.", "Tallene lar oss gå sammen med ham. Sansene forteller hvordan det er."], ["Tjuetre. Så tok vinden tak i lykta. Alt ble svart.", "Problemet kommer. Korte setninger når det haster."], ["Jeg holdt pusten, og jeg holdt tauet. Jeg så ikke Herman. Jeg så ikke utedoen. Og nå husket jeg ikke om jeg hadde kommet til tjuetre eller trettitre.", "Det blir **verre** før det blir bedre. Tre setninger begynner likt, og uroen vokser."], ["Da kjente jeg ei hånd på skulderen. «Jeg har telt, jeg også», sa Herman rett ved øret mitt. «Sytten til.»", "Vendepunktet. Løsningen kommer fra noe som var med hele tiden: tellingen."], ["Jeg har aldri vært så glad for å se en utedo.", "En kort slutt som passer til historien."]], "Tauet", "Idris, andre utkast. Den er tre ganger så lang, men går fortere å lese."),
          { regel: "**1. Planlegg.** Hvem? Hvor? Hva vil personen? Hva står i veien? Hvordan går det? Fem svar på fem linjer.\n\n**2. Skriv utkast.** Ikke rett feil underveis. Bare skriv.\n\n**3. Få spørsmål.** Les høyt for noen. Hva lurer de på?\n\n**4. Skriv om.** Gjør det spennende stedet *lengre*, og det kjedelige kortere.\n\n**5. Rett.** Nå, og ikke før, ser du på punktum og stavemåte.", navn: "Fem steg til en fortelling" },
          `### Gå opp fjellet, ikke rundt det
En fortelling er som et fjell. **Presentasjonen** er kort. Så skjer noe. Så blir det *verre*, og kanskje enda verre, før **høydepunktet**. Derfra går det fort ned. Den vanligste feilen er å løse problemet med en gang: *Vi mistet nøkkelen. Så fant vi den.* Hold på det litt. La personen prøve noe som ikke virker.`,
          { f: kurve([[92, 218, "presentasjon", "", "middle", 10], [196, 173, "noe skjer", "", "end"], [300, 126, "det blir verre", "", "end"], [414, 57, "høydepunkt", "", "end"], [598, 214, "slutt", "", "middle", 6]], { alt: "Fortellingsfjellet med fem punkter: presentasjon, noe skjer, det blir verre, høydepunkt og slutt" }), t: "Fortellingsfjellet. Bruk mest plass på vei opp." },
          `### Fire måter å begynne på`,
          { tab: [["Måte", "Eksempel"], ["Lyd eller handling", "Det smalt."], ["Replikk", "«Du må ikke si det til noen», sa Linh."], ["Noe som ikke stemmer", "Det var fem tallerkener på bordet, men vi var bare fire."], ["Sted med en trussel", "I vest lå det en grå strek."]], t: "Den første setningen skal gjøre leseren nysgjerrig" },
          `### Når kommer det nytt avsnitt?
Lag nytt **avsnitt** (ny linje) når du bytter **sted**, når det har gått **tid**, når en **ny person snakker**, eller når du vil at noe skal **stå alene** og bli lagt merke til. En side uten avsnitt er som en vegg uten dør.

Tidsuttrykk hjelper leseren over fra det ene til det andre: *litt senere, samme kveld, da, plutselig, først, til slutt*. Teller du ordet *så*, og kommer til mer enn tre på en side, er det på tide å bytte.`,
          { feil: "«Så våknet jeg, og alt var bare en drøm.» Mange bruker denne slutten når de ikke vet hvordan de skal komme seg ut av historien.", rett: "Da får leseren vite at ingenting av det de var redde for, var på ekte. De føler seg lurt. La løsningen komme fra noe som alt er i teksten: ei telling, et tau, en ting i lomma." },
          { gjor: "Ylva har elleve påbegynte fortellinger i sekken og ingen som er ferdige. Herman sier at det er greit å begynne på noe nytt, men at en fortelling først blir en fortelling når den har en slutt.\n\nSkriv en fortelling på én til to sider i skriveboka. **Velg én av de fire første setningene i tabellen**, og bruk de fem stegene. Fortellingen må ha et problem som blir verre før det blir bedre, minst fire replikker og en slutt som ikke er en drøm.", navn: "Din side i hytteboka" }
        ],
        oppg: [
          O(1, "Hva var det som ble verre etter at lykta ble borte?", "Idris så verken Herman eller utedoen, og han husket ikke hvor langt han hadde telt."),
          O(2, "Hvilken første setning får deg mest nysgjerrig? Forklar.\n\na) Jeg skal fortelle om da jeg mistet mobilen.\n\nb) Mobilen ringte fra bunnen av søppelkassa.\n\nc) Det var en helt vanlig dag.", "Mange vil velge b. Den begynner midt i noe og gir et spørsmål: Hvordan havnet den der? Grunnen din er viktigst.", { linjer: 2 }),
          O(3, "Lag en plan på fem linjer for en fortelling om noen som har lånt noe uten å spørre. Svar på: Hvem? Hvor? Hva vil personen? Hva står i veien? Hvordan går det?", "Du vurderer selv. Sjekk at det som står i veien, er vanskelig nok til å fylle en hel side.", { linjer: 6 }),
          O(4, "Gjør dette stedet lengre og mer spennende, med minst seks setninger:\n\n*Hun hørte noe på loftet. Det var en fugl.*", "Du vurderer selv. Vent med å røpe fuglen. Bruk lyder, og la henne tro at det er noe annet først.", { linjer: 8 }),
          O(5, "Ta fram en fortelling du har skrevet før. Finn stedet der det er mest spennende. Hvor stor del av teksten handler om det? Skriv bare den delen på nytt, dobbelt så lang.", "Du vurderer selv. Sammenlign med «Tauet»: Nesten alt handler om de sekundene da lykta var borte.", { linjer: 9 })
        ]
      }
    ],
    sam: ["Forfatteren skriver boka. Fortelleren er stemmen inne i den. En jeg-forteller er med selv, en han/hun-forteller står utenfor.", "Se bort fra replikkene når du skal finne ut hvem som forteller.", "Svarene ligger på linjene, mellom linjene eller bak linjene. Et svar mellom linjene må ha bevis i teksten.", "En fortelling har start, problem, vendepunkt og slutt. Vendepunktet er der det blir avgjort.", "«Det blåser», sa Idris. «Blåser det?» spurte Linh. Ny person som snakker, får ny linje.", "Presise ord sier mer enn mange ord. Ikke begynn på det sterkeste trinnet.", "Planlegg, skriv utkast, få spørsmål, skriv om, og rett til slutt. La problemet vokse før det løses."]
  }
]];
}
