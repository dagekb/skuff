/* Norsk 9, kapittel 5: Hanna (nynorsk I: l9-nynorsk, s9-nynorsk-uregel, -samsvar, -ord, -binding). Hannas brev er skrevet for boka. 5A er skrevet på nynorsk, «av Sunniva». Alle former er slått opp i Nynorskordboka. */
{
const { nn, r9, c9, p9, t9, ark9, aapner9, merk9, setn9, boks9, brev9, bevis9, avis9, ROD9, BLA9, GRO9, OKR9, GRA9, LIL9, SV9, ARK9 } = BOKER["norsk-9"].v;
const BREV2 = nn(`Kjære Edvard!

Takk for telegrammet. Det kom måndag kveld, midt i stormen. Klokka på veggen slo elleve då Peder banka på. Han var gjennomvåt og andpusten, og det første han sa, var at no kom eg til å bli glad, for no slapp eg å reise. Så fekk eg konvolutten. Han var ikkje limt att, og det var rart, for ho Alma er nøyen med slikt.

Eg las det tre gonger. Kommaet var så lyst at eg først trudde det var ein flekk på papiret. Så heldt eg det opp mot lampa, og der stod det, og då skjøna eg kva du meinte.

Skipet gjekk i går utan meg. Eg stod i vindauget og såg lyktene. No ventar eg på brevet, slik du vil. Var ikkje bileta gode nok? Skriv det som det er.

Alma var innom i dag. Eg viste henne telegrammet, og ho las det lenge. «Er det ikkje rart?» sa eg. «Jau», sa ho, og så måtte ho attende på vakt. Ho har drukke kaffi her kvar onsdag i to år, men i dag lét ho koppen stå.

Eg skal seie deg noko som du ikkje må fortelje nokon. Det verste er ikkje at eg må bli. Det verste er at eg er litt letta.

Hels København frå meg. Eg har høyrt at det er ein fin by.`);
const FAG = nn(`Den første telegraflinja i Noreg opna i 1855, mellom Christiania og Drammen. Tre år seinare byrja Telegrafverket å lære opp kvinner. Det var uvanleg. Staten var ein arbeidsplass for menn, og det skulle gå mange år før kvinner kunne bli embetsmenn.

Arbeidet kravde eit godt øyre, ei stø hand og sikker rettskriving. Telegrafisten måtte høyre teikna, skrive dei ned og ikkje leggje til noko sjølv. Ho visste ofte meir om folk enn presten gjorde, men ho hadde lova å teie.

Ein arbeidsplass var ikkje det same som lik rett. Kvinnene fekk lågare løn enn mennene. Dei måtte også vere ugifte. Først i 1904 vart den regelen fjerna. Ei kvinne som ville gifte seg før det, måtte altså velje.

Likevel søkte mange. For ei jente frå ei øy eller ein fjelldal var telegrafen ein av få vegar til eiga inntekt, eigen nøkkel og ein grunn til å bli teken på alvor.`);
const vokalskift = () => ark9(640, 262, [["ei bok", "boka", "bøker", "bøkene", "o → ø", ROD9], ["ei hand", "handa", "hender", "hendene", "a → e", BLA9], ["ein mann", "mannen", "menn", "mennene", "a → e", GRO9], ["ein bror", "broren", "brør", "brørne", "o → ø", LIL9]].map((r, i) => { const y = 18 + i * 60; return r.slice(0, 4).map((o, k) => r9(6 + k * 132, y, 124, 42, `color-mix(in srgb,${r[5]} ${k > 1 ? 30 : 12}%,var(--kort))`, 6, `stroke="${r[5]}" stroke-width="2"`) + t9(68 + k * 132, y + 28, o, { s: 20, v: k > 1 ? 700 : 500 })).join("") + t9(586, y + 28, r[4], { s: 20, v: 700, f: r[5] }); }).join(""), "Fire substantiv med vokalskifte i flertall: ei bok, boka, bøker, bøkene; ei hand, handa, hender, hendene; ein mann, mannen, menn, mennene; ein bror, broren, brør, brørne.", 600);
const samsvar = () => { const L = [["Døra", "er open", ROD9], ["Vindauget", "er ope", BLA9], ["Dørene", "er opne", GRO9]], x = [6, 220, 434]; return ark9(640, 214, L.map(([s, a, f], i) => r9(x[i], 6, 200, 92, `color-mix(in srgb,${f} 14%,var(--kort))`, 7, `stroke="${f}" stroke-width="2.4"`) + t9(x[i] + 100, 42, s, { s: 22, v: 700 }) + t9(x[i] + 100, 76, a, { s: 22, f, v: 700 })).join("") + r9(6, 128, 628, 78, `color-mix(in srgb,${GRA9} 14%,var(--kort))`, 7, `stroke="${GRA9}" stroke-width="2.4"`) + t9(320, 160, "Etter har: alltid samme form", { s: 20 }) + t9(320, 190, "Eg har opna døra, vindauget og dørene.", { s: 20, v: 500, kurs: true }), "Døra er open. Vindauget er ope. Dørene er opne. Etter har er formen alltid den samme: Eg har opna døra, vindauget og dørene.", 560); };

BOKER["norsk-9"].mer = [...(BOKER["norsk-9"].mer || []), () => [{ navn: "Hanna", f: aapner9(5), laer: ["å lese ulike slags tekster på nynorsk uten å oversette ord for ord", "å bøye de vanligste uregelrette ordene", "å bøye adjektiv og partisipp etter substantivet", "å velge gode nynorske ord og bindeord"],
  inn: [`«I dag er det min tur», sa Sunniva den femte torsdagen, og så skiftet hun språk. ${nn("«Eg har eit brev. Det er ikkje til deg, Ylva. Det er til Edvard, og det er skrive to dagar etter telegrammet.»")}

Hannas brev kom fram til København omtrent samtidig med at Edvards kom fram til Gråvær. Randi Skogvoll lar Hanna skrive nynorsk. Les brevet som meddommer først. Skriv det du finner, under «Det står». Språket ser vi på etterpå.`,
    { f: bevis9("D", "Hannas brev, side 1", brev9(BREV2.split("\n\nSkipet")[0], { sted: "Gråvær, onsdag 15. november 1911", b: 600 })) },
    { f: bevis9("D", "Hannas brev, side 2", brev9("Skipet" + BREV2.split("\n\nSkipet")[1], { hils: "Di syster\nHanna", b: 600 })) },
    `Ylva hadde lest brevet før timen, slik reglene krever. «Alma visste det altså på onsdag», sa hun. «Og hun gikk.»

${nn("«Ho gjekk», sa Sunniva. «Men les det siste avsnittet ein gong til. Er du sikker på at det er Alma som er lei for noko?»")}

Begge skrev. Linh skrev mest.`],
  del: [
    { navn: "Å lese nynorsk", ferd: ["l9-nynorsk"], km: "KM14193 KM14201", inn: [
      `Dette delkapitlet har Sunniva skrevet. Hun fikk velge språk selv.

### ${nn("Les, ikkje omset")}

${nn(`Mange les nynorsk som om det var ei kodeskrift. Dei tek eitt ord om gongen, finn bokmålsordet og går vidare. Etter tre linjer har dei gløymt kva teksten handla om. Gjer heller slik: Les heile avsnittet utan å stoppe. Sei så med eigne ord kva det stod der. Var det noko du ikkje forstod, og som er *viktig*, slår du opp det eine ordet.

Du kan meir enn du trur. Les brevet frå Hanna høgt, og du høyrer det. *Trudde, fekk, gjekk, kvar* og *noko* har du høyrt heile livet, i songar, på TV og hos folk frå andre stader i landet.`)}`,
      { tab: [["Mønster", "Nynorsk", "Bokmål"], ["*kv-* i spørjeord", nn("kva, kven, kvar, kvifor, korleis"), "hva, hvem, hvor, hvorfor, hvordan"], ["*-leik* og *-dom*", nn("kjærleik, sjukdom"), "kjærlighet, sykdom"], ["diftong", nn("høyre, auge, bein"), "høre, øye, ben (eller bein)"], ["*-ar* i presens", nn("ventar, kastar"), "venter, kaster"], ["småord", nn("ikkje, frå, noko, mykje, berre"), "ikke, fra, noe, mye, bare"]], t: "Fem mønster som forklarar det meste." },
      `### ${nn("Kvar sjanger har sin måte")}

${nn(`Nynorsk blir brukt i alle slags tekstar, og du må lese dei ulikt. Brevet frå Hanna er personleg. Der ligg det viktigaste *under* orda, slik som i ei novelle. No kjem ein **fagtekst**. Der skal det viktigaste stå rett fram. Sjå etter temasetninga i kvart avsnitt.`)}`,
      { les: nn("Kvinnene ved telegrafen"), av: nn("Fagtekst av Sunniva, 9B"), tekst: FAG },
      `${nn(`Prøv deg no på *kvifor* forfattaren skreiv det slik. Andre avsnittet seier kva arbeidet kravde. Den siste setninga der, «ho hadde lova å teie», er ein **faktaopplysning** om teieplikt. Men eg valde å setje henne sist i avsnittet, og det gjorde eg med vilje. Eg er forsvarar.`)}`,
      { f: merk9(nn(`Ein arbeidsplass var ikkje det same som lik rett. [1] Kvinnene fekk lågare løn enn mennene. Dei måtte også vere ugifte. Først i 1904 vart den regelen fjerna. [2] Ei kvinne som ville gifte seg før det, måtte altså velje. [3]`), [nn("Temasetninga: Avsnittet skal handle om skilnader."), nn("To fakta og eit årstal. Dei kan du kontrollere."), nn("*Altså* viser at dette er ein konklusjon, ikkje eit nytt faktum.")]), t: nn("Slik er eit godt fagavsnitt bygd, på alle språk.") },
      { eks: nn("Du møter setninga: «Ho kjende seg att i skildringa, sjølv om ho tykte forfattaren overdreiv.» Finn meininga utan å slå opp alt."), los: [nn("**Les heile setninga.** Ho kjenner att noko, men er ikkje heilt samd."), nn("**Finn bindeordet.** *Sjølv om* er «selv om». Då kjem det ei motsetning."), nn("**Ta dei ukjende orda.** *Skildring* er slekt med *å skildre*, altså ei beskriving. *Tykte* høyrer til *å tykkje*, som er «å synes»."), nn("**Sei det med eigne ord:** Ho kjente seg igjen, men syntes at forfatteren tok litt for hardt i.")] },
      { feil: nn("Eg skjøna ikkje «tykte», så eg gav opp teksten."), rett: nn("Eg skjøna ikkje «tykte», men eg skjøna at ho var usamd i noko.\n\nEitt ukjent ord er ikkje ein vegg. Les vidare, og kom tilbake om du treng det.") },
      { regel: nn("- Les eit heilt avsnitt før du stoppar.\n- Sei meininga med eigne ord.\n- Bruk mønstera: *kv-*, *-leik*, diftongar.\n- Slå opp berre det du treng.\n- Spør som ved alle tekstar: Kven skriv, til kven, og kvifor?"), navn: nn("Slik les du") }
    ], oppg: [
      { grad: 1, sp: "Svar på bokmål eller nynorsk ut fra Hannas brev:\na) Når banket Peder på?\nb) Hvordan var konvolutten?\nc) Hva gjorde Alma med kaffen på onsdag?", svar: "a) Klokka elleve mandag kveld. b) Den var ikke limt igjen. c) Hun lot koppen stå." },
      { grad: 2, sp: "Hva betyr ordene i Hannas brev? Bruk sammenhengen før du slår opp.\na) gjennomvåt\nb) nøyen\nc) skjøna\nd) attende\ne) letta", svar: "a) gjennomvåt, klissvåt b) nøye c) skjønte, forsto d) tilbake e) lettet" },
      { grad: 3, sp: "Hanna skriver at «det verste» er noe annet enn det vi venter. Hva er det, og hva sier det om henne? Vis til to andre steder i brevet.", svar: "Det verste er at hun er lettet over å slippe å reise. Hun ønsket det altså ikke bare. Andre steder: Hun så på lyktene fra skipet, så hun har også lyst til å dra. Hun spør om bildene ikke var gode nok, så hun er redd for å ikke holde mål. Den siste setningen, «Eg har høyrt at det er ein fin by», kan være både lengsel og en måte å slippe å si mer på." },
      { grad: 4, sp: "Sammenlign brevet og fagteksten. Hvordan får vi vite noe om arbeidet til Alma i hver av dem? Hvilken tekst stoler du mest på, og til hva?", svar: "Brevet viser ett øyeblikk, sett av Hanna: Alma leser lenge og går. Fagteksten sier hva som gjaldt for telegrafister flest: lytte, skrive av, tie, tjene mindre. Fagteksten er best til å si hva som var vanlig. Brevet er best til å si hva som skjedde hos Hanna, men det viser bare det hun la merke til." },
      { grad: 5, sp: "Les fagteksten én gang til. Skriv et sammendrag på nynorsk på høyst 60 ord. Bruk minst fire ord fra teksten, men ingen hele setninger.", svar: nn("For eksempel: «Telegrafverket lærte opp kvinner frå 1858. Dei måtte høyre godt, skrive rett og halde på løyndomar. Kvinnene fekk eiga inntekt, men mindre enn mennene, og fram til 1904 måtte dei vere ugifte. Mange valde yrket likevel, fordi det gav dei eit sjølvstendig liv.»") }
    ], antall: [0, 0, 0, 1, 1] },
    { navn: "Ordene som går sine egne veier", ferd: ["s9-nynorsk-uregel"], km: "KM14191 KM14194", inn: [
      `Tell verbene i det andre avsnittet i Hannas brev: *las, var, trudde, heldt, stod, skjøna, meinte*. Bare tre av dem følger de vanlige reglene. Det er ikke tilfeldig. De ordene vi bruker aller mest, er ofte **uregelrette**, fordi alle har hørt de gamle formene så tidlig og så ofte at ingen har fått glattet på dem.

Derfor er det lite å forstå her og noe å lære. Til gjengjeld får du bruk for det i hver eneste tekst.

### Verb du trenger hver dag

Lær dem som rekker, og si dem høyt:`,
      { tab: [["Infinitiv", "Presens", "Preteritum", "Etter «har»"], ...nn("å vere er var vore|å få får fekk fått|å gå går gjekk gått|å stå står stod stått|å sjå ser såg sett|å kome kjem kom kome|å lese les las lese|å skrive skriv skreiv skrive|å halde held heldt halde|å drikke drikk drakk drukke|å bere ber bar bore|å seie seier sa sagt|å vite veit visste visst|å spørje spør spurde spurt").split("|").map(r => { const o = r.split(" "); return ["å " + o[1], ...o.slice(2)]; })], t: "Fjorten verb. *Å bli* har to rekker, og begge er riktige: *blir – blei – blitt* og *blir – vart – vorte*." },
      `To ting er verdt å merke seg. For det første: Mange av dem har **ingen endelse i presens**. Det heter *eg les, eg skriv, eg kjem, eg spør*, ikke *leser* eller *kommer*. For det andre: Vokalen i presens kan være en annen enn i infinitiv: *halde – held, kome – kjem*. Hører du dialekten din i noen av formene, har du allerede gratis hjelp. Mange sier *kjem* og *held* uten å tenke på at det er nynorsk.

### Substantiv som skifter vokal

Noen av de vanligste substantivene bytter vokal i flertall. Bestemt form flertall slutter da som regel på *-ene*:`,
      { f: vokalskift(), t: "Flertallet er merket. *Brør* får *brørne*, ikke *brørene*." },
      `På samme måte går *fot – føter – føtene*, *tann – tenner – tennene*, *natt – netter – nettene*, *rot – røter – røtene* og *bonde – bønder – bøndene*.

Ord på *-ar, -er* og *-el* mister gjerne en vokal: ${nn("*sommar – somrar, vinter – vintrar, finger – fingrar*")}. Det er til å leve med, for slik er det på bokmål også: *sommer – somre*.`,
      { eks: `Sett setningen i preteritum: ${nn("«Eg les brevet, held det opp mot lampa og ser at noko står der.»")}`, los: ["**Finn verbene:** *les, held, ser, står*.", "**Finn rekka:** *lese – les – las*, *halde – held – heldt*, *sjå – ser – såg*, *stå – står – stod*.", nn("**Sett inn:** «Eg las brevet, heldt det opp mot lampa og såg at noko stod der.»"), "**Kontroll:** Les høyt. Høres et av verbene bokmål ut (*leste, holdt, så*), har du glidd over."] },
      { feil: "Eg kommer i morgon, og broren min spørrer om du også kommer.", rett: nn("Eg kjem i morgon, og broren min spør om du også kjem.") + "\n\nDisse verbene har kort presens uten *-er*. Er du usikker, slår du opp ordet på ordbokene.no. Der står hele bøyningen." },
      { regel: "- Lær rekkene utenat, tre om dagen.\n- Kort presens: *les, skriv, kjem, held, drikk, spør, finn, ligg, sit*.\n- Vokalskifte i flertall: *bøker, hender, føter, netter, menn, brør*.\n- Bestemt flertall: som regel *-ene*, men *brørne*.", navn: "Husk" },
      { snakk: "Verbet *å gå* heter *å gå* på bokmål, *att gå* på svensk og *at gå* på dansk, men fortiden er *gikk, gjekk, gick* og *gik*. Hvorfor tror dere at akkurat de vanligste verbene har beholdt slike rare former i alle språkene?" }
    ], oppg: [
      { grad: 1, sp: `Sett inn preteritum:\na) ${nn("Hanna ___ (få) telegrammet.")}\nb) ${nn("Alma ___ (lese) det lenge.")}\nc) ${nn("Skipet ___ (gå) tysdag.")}\nd) ${nn("Peder ___ (stå) på trappa.")}`, svar: "a) fekk b) las c) gjekk d) stod" },
      { grad: 2, sp: "Skriv alle fire formene på nynorsk (ubestemt og bestemt entall, ubestemt og bestemt flertall):\na) hand\nb) natt\nc) sommar\nd) bror", svar: nn("a) ei hand, handa, hender, hendene b) ei natt, natta, netter, nettene c) ein sommar, sommaren, somrar, somrane d) ein bror, broren, brør, brørne") },
      { grad: 3, sp: `Skriv om til preteritum: ${nn("«Ho kjem inn, seier god dag og spør om kaffien er varm. Ingen veit kven som eig koppen.»")}`, svar: nn("«Ho kom inn, sa god dag og spurde om kaffien var varm. Ingen visste kven som åtte koppen.»") + " *Eige* heter *åtte* eller *eigde* i preteritum." },
      { grad: 4, sp: "Skriv et kort svar fra Edvard til Hanna på nynorsk, åtte til ti setninger, i preteritum. Bruk minst ti av verbene i tabellen, og strek under dem.", svar: nn("For eksempel: «Eg fekk brevet ditt i går. Eg las det to gonger, og så gjekk eg rett til telegrafen. Eg visste ikkje kva eg skulle seie. Mannen der såg på meg og spurde om eg var sjuk …»") + " Kontroller hver form mot tabellen eller ordboka." },
      { grad: 5, sp: "Lag en gåte, en regle eller et kort dikt på nynorsk der minst fire av rekkene med uregelrette verb er med, slik at den som lærer den, også lærer bøyningen.", svar: nn("For eksempel: «Eg ser deg no, eg såg deg då, eg har sett deg heile tida. Du kjem i dag, du kom i går, du har kome utan å blunke.»") + " Prøven er om en annen kan bøye verbene etter å ha hørt den to ganger." }
    ], antall: 1 },
    { navn: "Når ordene må passe sammen", ferd: ["s9-nynorsk-samsvar"], km: "KM14191", inn: [
      `«Konvolutten er open.» «Vindauget er ope.» «Dørene er opne.» Tre ganger det samme adjektivet, og tre ulike former. Det kalles **samsvar**: Adjektivet retter seg etter kjønn og tall i substantivet det beskriver. Det gjør det på bokmål også, men nynorsk er strengere noen steder.

### Tre slags adjektiv`,
      { tab: [["", "Hankjønn/hunkjønn", "Intetkjønn", "Flertall"], ["**vanlige**", nn("ein stor båt"), nn("eit stort hus"), nn("store hus")], ["**på -leg**", nn("ein vanleg dag"), nn("eit vanleg brev"), nn("vanlege brev")], ["**på -en**", nn("ei open dør"), nn("eit ope brev"), nn("opne brev")]] },
      `Adjektiv på *-leg* får **ikke** *-t*: ${nn("*eit vanleg brev, eit farleg komma*")}. Det er likt på bokmål (*et vanlig brev*), så stol på øret. Adjektiv på *-en* mister *n* i intetkjønn og får *-ne* i flertall: ${nn("*open – ope – opne*")}. *Gammal* går sin egen vei: ${nn("*gammal – gammalt – gamle*")}.

### Partisippet: her er nynorsk annerledes

Et **perfektum partisipp** er formen du bruker etter *har*: *har skrevet, har funnet*. Men den samme formen kan også stå etter *er, var, blir* og *blei*, og da beskriver den substantivet. På bokmål skjer det ingenting. På nynorsk må partisippet av **sterke verb** bøyes, akkurat som *open*:`,
      { tab: [["Bokmål", "Nynorsk"], ["Boka er skrevet.", nn("Boka er skriv**en**.")], ["Brevet er skrevet.", nn("Brevet er skriv**e**.")], ["Brevene er skrevet.", nn("Breva er skriv**ne**.")], ["Hun har skrevet brevene.", nn("Ho har skriv**e** breva.")]] },
      { f: samsvar(), t: "Etter *er* retter ordet seg etter substantivet. Etter *har* gjør det ikke det." },
      `Hvorfor? Etter *er* svarer ordet på *hvordan er det?*, og da er det et slags adjektiv. Etter *har* svarer det på *hva har hun gjort?*, og da er det et verb. Tenker du slik, slipper du å pugge regelen.

For **svake verb** velger du selv: ${nn("*Bileta er kjøpt* og *Bileta er kjøpte*")} er begge riktige. Bestem deg for det ene, og hold deg til det gjennom hele teksten.

En siste ting er lett å overse. Setningen kan være så lang at substantivet er blitt borte på veien: ${nn("*Breva som Edvard sende frå København hausten 1911, er skrivne med penn*")}. Da må du lete deg tilbake. Hva er det som er skrevet? Brevene, altså flertall.`,
      { eks: `Rett partisippene: ${nn("«Skipet er komen. Bileta er tekne av Hanna, og eitt av dei er blitt funnen att. Ho har tekne mange.»")}`, los: ["**Skipet** er intetkjønn: " + nn("«Skipet er *kome*.»"), "**Bileta** er flertall: " + nn("«Bileta er *tekne* av Hanna»") + " er riktig.", "**Eitt av dei** er intetkjønn entall (*eit bilete*): " + nn("«eitt av dei er blitt *funne* att»."), "**Etter har** skal det ikke bøyes: " + nn("«Ho har *teke* mange.»") + " *Har tatt* er også riktig, for *ta* har to bøyninger."] },
      { feil: "Eg har skrivne to brev.", rett: nn("Eg har skrive to brev.") + "\n\nDen vanligste feilen er å bøye *for mye* når man først har lært regelen. Etter *har* er formen alltid den samme." },
      { regel: "1. Finn substantivet. Hvilket kjønn og hvilket tall?\n2. Står det *har* eller *hadde* foran? Ikke bøy.\n3. Står det *er, var, blir, blei* eller *vart*? Bøy sterke partisipp: *-en, -e, -ne*.\n4. *-leg* får aldri *-t*.", navn: "Fire spørsmål" },
      { tenk: `I et brev står det: ${nn("«Namnet er skrive med raudt, og tala er skrivne med blått.»")} Hvorfor er det to former av det samme ordet?`, svar: "*Namnet* er intetkjønn entall, så partisippet får *-e*. *Tala* er flertall, så det får *-ne*." }
    ], oppg: [
      { grad: 1, sp: `Velg riktig form:\na) ${nn("eit (viktig / viktigt) spor")}\nb) ${nn("eit (vanleg / vanlegt) komma")}\nc) ${nn("to (opne / open) brev")}\nd) ${nn("eit (stor / stort) skip")}`, svar: "a) viktig b) vanleg c) opne d) stort" },
      { grad: 2, sp: `Sett inn riktig form av *skriven*:\na) ${nn("Lista er ___.")}\nb) ${nn("Brevet er ___.")}\nc) ${nn("Forteljingane er ___ i 1974.")}\nd) ${nn("Ho har ___ fire forteljingar.")}`, svar: "a) skriven b) skrive c) skrivne d) skrive" },
      { grad: 3, sp: "Skriv på nynorsk: «Døra var åpen. Vinduet var åpent. To kopper var drukket tomme, og brevet var borte. Noen hadde tatt det.»", svar: nn("«Døra var open. Vindauget var ope. To koppar var drukne tomme, og brevet var borte. Nokon hadde teke (eller tatt) det.»") },
      { grad: 4, sp: "Forklar med egne ord hvorfor det heter *breva er skrivne*, men *ho har skrive breva*. Bruk ordene *partisipp*, *verb* og *adjektiv*.", svar: "Etter *er* beskriver partisippet substantivet, slik et adjektiv gjør, og derfor retter det seg etter *breva*, som er flertall. Etter *har* er partisippet en del av verbet og forteller hva noen har gjort. Da har det ingen å rette seg etter, og formen er fast." },
      { grad: 5, sp: "Beskriv et rom etter at noen har forlatt det i all hast. 100–130 ord på nynorsk. Bruk minst seks partisipp etter *er* eller *var*, i alle tre former. Bytt tekst med en annen, og kontroller hverandre.", svar: nn("For eksempel: «Kaffien var drukken, men koppen var ikkje vaska. Eit vindauge var ope. Gardinene var rivne ned, og på golvet låg eit brev som var skrive i ein fart …»") + " Kontroller kjønn og tall for hvert partisipp." }
    ], antall: 1 },
    { navn: "Ord med røtter", ferd: ["s9-nynorsk-ord"], km: "KM14191 KM14195", inn: [
      `Noah skulle skrive en sak på nynorsk til nettavisa. Han skrev først på bokmål, så byttet han ut endelser. Sunniva leste og sa ikke noe på en stund. «Alt er omtrent riktig», sa hun. «Men det høres ut som om du har på deg klærne til noen andre.»`,
      { f: merk9(`Tiltalte har en stor kjærlighet [1] til vennene sine. Telegrammet var en overraskelse [2] for alle, og hennes begrunnelse [3] er vanskelig å forstå.`, ["*-het* → *-leik*. Eller bruk et verb: *er glad i*.", "*-else* → *-ing*: *overrasking*.", "Kan sies med et verb: *grunngje, forklare*."], { tittel: "Slik tenkte Noah" }) },
      { f: merk9(nn(`Alma er glad i venene sine. [1] Alle vart overraska [2] over telegrammet, og det er vanskeleg å forstå kvifor ho gjorde det. [3]`), ["Et adjektiv i stedet for et tungt substantiv.", "Et verb gjør jobben.", "En leddsetning i stedet for *begrunnelse*. Nå er det en person i setningen."], { tittel: "Slik ble det" }), t: "Den nynorske versjonen er ikke en oversettelse. Den er tenkt på nytt." },
      `Nynorsk er bygd på dialektene, og når vi snakker, bruker vi verb. Bokmål har arvet mange tunge substantiv fra språket på kontorene. Det sikreste rådet er dette: **Bytt et tungt substantiv mot et verb**. Teksten blir bedre på bokmål også.

### Endelsene

Når du trenger substantivet, hjelper det å kjenne mønstrene:`,
      { tab: [["Bokmål", "Nynorsk", "Eksempel"], ["*-het*", "*-leik*", nn("kjærleik, tryggleik, moglegheit (eller høve)")], ["*-het*", "*-dom* eller *-semd*", nn("fridom, sjukdom, merksemd, verksemd")], ["*-else*", "*-ing*", nn("oppleving, overrasking, undersøking")], ["*be-, an-, er-*", "ofte et eget ord", nn("tilrå (anbefale), røynsle (erfaring), byrje (begynne)")]] },
      `Tabellen er en hjelp, ikke en lov. ${nn("*Moglegheit*")} viser at noen ord har beholdt *-heit*, og ordboka godtar mange ord som ligner bokmål: ${nn("*forskjell, erfaring, begynne, størrelse*")}. De er **riktige**. Spørsmålet er hva som høres best ut i teksten din. ${nn("*Skilnad, røynsle, byrje*")} og ${nn("*storleik*")} har en annen klang, og blander du dem hulter til bulter, merker leseren det.

### Fem gode ord

Disse får du bruk for i nesten hver tekst:`,
      { tab: [["Ord", "Betyr", "I en setning"], [nn("høve"), "anledning, forhold", nn("Eg hadde ikkje høve til å svare.")], [nn("løyndom"), "hemmelighet", nn("Telegrafisten bar på mange løyndomar.")], [nn("tevle"), "konkurrere", nn("Dei tevla om den siste kaka.")], [nn("gløyme"), "glemme", nn("Det er lett å gløyme tida.")], [nn("tidleg"), "tidlig", nn("Ho gjekk tidleg heim.")]] },
      `### Ikke gjør alt annerledes

Den motsatte feilen er like vanlig. Mange ord er **helt like**: ${nn("*ungdom, søknad, språk, lys, brev, ulykke, svar*")}. Skriver du *ljos* eller *vitnemål* fordi det føles mer nynorsk, så sjekk at ordet finnes, og at det betyr det du tror. ${nn("*Ljos*")} er riktig. ${nn("*Vitnemål*")} er et papir fra skolen eller det et vitne sier, ikke et vitne.`,
      { eks: "Gjør setningen til god nynorsk: «Hennes taushet skapte stor usikkerhet blant de berørte.»", los: ["**Finn de tunge substantivene:** *taushet, usikkerhet, de berørte*.", "**Spør hvem som gjør hva:** Hun tidde. Folk ble usikre.", nn("**Skriv med verb:** «Ho tagde, og dei det galdt, vart usikre.»"), nn("**Eller med gode substantiv:** «Tagnaden hennar gjorde mange usikre.»"), "**Sammenlign:** Den første er mest muntlig, den andre mest høytidelig. Man kunne også skrevet *Tausheita hennar skapte stor usikkerheit*. Alle ordene står i ordboka, men setningen er bokmål i nynorske klær."] },
      { feil: "Den store forskjelligheten mellom de to er en viktig hendelse.", rett: nn("Dei to er svært ulike, og det har noko å seie.") + "\n\nPrøv å oversette *meningen* i setningen, ikke ordene. Spør: Hvordan ville jeg sagt dette høyt til noen?" },
      { regel: "1. Finn substantiv på *-het* og *-else*.\n2. Kan du bruke et verb eller et adjektiv? Gjør det.\n3. Hvis ikke: *-leik, -dom, -semd, -ing*.\n4. Slå opp. Står ordet i Nynorskordboka, er det riktig, også om det ligner bokmål.\n5. Les høyt.", navn: "Fra tungt til lett" },
      { snakk: "Velg et nynorsk ord hver som dere mener bokmål burde låne. Gi en grunn som ikke er «det er fint»." }
    ], oppg: [
      { grad: 1, sp: "Hva betyr ordene på bokmål?\na) kjærleik\nb) merksemd\nc) oppleving\nd) skilnad\ne) løyndom", svar: "a) kjærlighet b) oppmerksomhet c) opplevelse d) forskjell e) hemmelighet" },
      { grad: 2, sp: "Bytt det tunge substantivet mot et verb eller et adjektiv, og skriv setningen på nynorsk:\na) «Vi har en forventning om at du kommer.»\nb) «Hun viste stor vennlighet mot oss.»", svar: nn("a) «Vi ventar at du kjem.» b) «Ho var svært venleg mot oss.»") },
      { grad: 3, sp: "Skriv på god nynorsk: «Undersøkelsen viste at mange unge har en opplevelse av ensomhet. Muligheten for fellesskap på skolen er av stor betydning.»", svar: nn("For eksempel: «Undersøkinga viste at mange unge kjenner seg einsame. Det har mykje å seie at skulen gjev dei høve til å vere saman med andre.»") + " Flere løsninger er gode, så lenge meningen er den samme." },
      { grad: 4, sp: "Noah vil vite hvorfor han ikke bare kan bytte ut endelsene. Forklar det for ham på 80–100 ord, på bokmål eller nynorsk, med ett eksempel.", svar: "Et godt svar sier at et språk også er en måte å bygge setninger på: Nynorsk bruker gjerne verb der bokmål bruker substantiv. Bytter man bare endelser, blir setningene tunge og fremmede, selv om hvert ord er lov. Eksempelet viser en setning før og etter." },
      { grad: 5, sp: "Finn et avsnitt på 60–100 ord fra et skriv, en nettside eller en brukerveiledning på bokmål. Skriv det om til så god nynorsk du kan. Marker tre steder der du valgte noe annet enn ord-for-ord, og begrunn valgene.", svar: "Et godt svar har færre substantiv enn originalen, en tydelig person i de fleste setningene, og begrunnelser som viser til klang, tydelighet eller leseren. Hvert usikkert ord er slått opp." }
    ], antall: 1 },
    { navn: "Limet i teksten", ferd: ["s9-nynorsk-binding"], km: "KM14191 KM14194", inn: [
      `Les det femte avsnittet i Hannas brev uten bindeord: *Det verste er ikke. Jeg må bli. Det verste er. Jeg er litt lettet.* Det hun forteller Edvard, er borte. **Tekstbinding** er det som holder setningene sammen, og de fleste av bindeordene er så små at vi ikke ser dem før de er feil.

I nynorsk er noen av dem andre ord enn på bokmål. Et eneste *hvis* eller *selv om* røper at teksten er tenkt på bokmål først.`,
      { tab: [["Mening", "Bokmål", "Nynorsk"], ["vilkår", "hvis, dersom", nn("dersom, viss")], ["motsetning", "selv om, men, likevel", nn("sjølv om, men, likevel")], ["årsak", "fordi, siden, for", nn("fordi, sidan, for")], ["følge", "derfor, dermed", nn("derfor, difor, dermed")], ["tid", "da, når, mens, siden, til slutt", nn("då (da), når, medan (mens), sidan, til slutt")], ["eksempel", "for eksempel, blant annet", nn("til dømes, mellom anna")], ["sammen", "sammen med, i stedet for", nn("saman med, i staden for")]], t: "Mange er like. Lag ikke nye former av dem." },
      `### Riktig ord er ikke nok

Bindeordet må passe til *meningen*. Se hva som skjer med Alma i disse tre setningene:

- ${nn("Ho tagde, **fordi** ho var redd.")}
- ${nn("Ho tagde, **sjølv om** ho var redd.")}
- ${nn("Ho var redd. **Likevel** tagde ho.")}

I den første forklarer redselen hvorfor hun tidde. I de to andre tidde hun *på tross av* den, og da må hun ha vært redd for noe annet enn å si det. Ylva og Sunniva kan bruke de samme to opplysningene og lage hver sin historie, bare med å velge bindeord.

### Andre slags lim

Bindeord er ikke det eneste som binder. Du kan også peke tilbake med pronomen (${nn("*ho, han, det, dette*")}), gjenta et nøkkelord, eller si det samme med et annet ord:`,
      { f: merk9(nn(`Telegrafisten på Gråvær heitte Alma Voll. Ho [1] var nitten år og kom frå fastlandet. Den unge kvinna [2] fekk raskt ord på seg for å vere streng. Det [3] var ho ikkje, seier Peder. Ho var nøyaktig. [4]`), ["Pronomen viser tilbake til Alma.", "Et nytt navn på samme person gir en ny opplysning.", "*Det* viser til hele tanken i setningen foran.", "Ingen bindeord her. Punktumet lager motsetningen selv."]), t: "Fire setninger, fire slags lim." },
      `Pass på at pronomenet er entydig. ${nn("*Alma viste Hanna brevet, og ho gret*")}: Hvem gråt? Skriv navnet en gang til. Nynorsk har dessuten en ekstra mulighet: Substantiv kan vises til med ${nn("*han, ho* og *det*")} etter kjønn: ${nn("*Konvolutten låg der. Han var ikkje limt att.*")} Konvolutten er hankjønn, og derfor er den *han*.`,
      { eks: "Bind sammen til to–tre setninger på nynorsk: «Linja var i orden torsdag. Alma spurte ikke København. Hun visste at noe var galt. Skipet gikk fredag.»", los: ["**Finn forholdene:** Linja var i orden + hun spurte ikke = *motsetning*. Hun visste + spurte ikke = *motsetning*. Skipet gikk = det som skjedde *etterpå*.", "**Velg bindeord:** *sjølv om* til den første, *endå* eller *likevel* til den andre, *dagen etter* for tida.", nn("**Skriv:** «Sjølv om linja var i orden torsdag, spurde ikkje Alma København. Likevel visste ho at noko var gale. Dagen etter gjekk skipet.»"), "**Kontroller meningen:** *Likevel visste ho* er skjevt, for det er ikke det hun visste, som er overraskende. " + nn("«Ho visste at noko var gale. Likevel spurde ho ikkje København, sjølv om linja var i orden torsdag. Dagen etter gjekk skipet.»") + " Nå står motsetningen der den hører hjemme."] },
      { feil: "Hvis du ser etter, så finner du det, selv om det er lite.", rett: nn("Dersom du ser etter, finn du det, sjølv om det er lite.") + "\n\nHusk kommaet etter leddsetningen. Det er den samme regelen som på bokmål." },
      { regel: nn("dersom, viss · sjølv om · likevel · fordi, sidan · derfor, difor · til dømes · mellom anna · saman med · i staden for · framleis · medan · då") + "\n\nLær dem som faste brikker, ikke som oversettelser. (*For eksempel* og *blant anna* er også tillatt på nynorsk.)", navn: "Tolv brikker" },
      { tenk: `Hva blir forskjellen? ${nn("«Hanna vart heime. Ho fekk telegrammet.»")} og ${nn("«Hanna vart heime fordi ho fekk telegrammet.»")}`, svar: "Den første sier bare at to ting skjedde. Den andre påstår at det ene var årsaken til det andre. En aktor vil ha den andre. En forsvarer kan spørre: Er det sikkert? Hun skrev jo at hun var lettet." }
    ], oppg: [
      { grad: 1, sp: "Hva heter det på nynorsk?\na) hvis\nb) selv om\nc) for eksempel\nd) blant annet\ne) sammen med", svar: nn("a) dersom eller viss b) sjølv om c) til dømes (eller for eksempel) d) mellom anna (eller blant anna) e) saman med") },
      { grad: 2, sp: `Velg bindeordet som gir mening:\na) ${nn("Ho reiste ikkje, (fordi / sjølv om) ho trudde det var det Edvard ville.")}\nb) ${nn("(Dersom / Medan) kommaet ikkje hadde stått der, hadde ho reist.")}\nc) ${nn("Linja var i orden. (Difor / Likevel) spurde ingen.")}`, svar: "a) fordi b) Dersom c) Likevel" },
      { grad: 3, sp: "Skriv på nynorsk: «Siden det regnet, tok vi bussen i stedet for å sykle. Vi kom likevel for sent, blant annet fordi vi gikk av på feil sted.»", svar: nn("«Sidan det regna, tok vi bussen i staden for å sykle. Vi kom likevel for seint, mellom anna fordi vi gjekk av på feil stad.»") },
      { grad: 4, sp: "Skriv to korte tekster på nynorsk med de samme fire opplysningene om Alma: Hun så telegrammet onsdag. Hun sa ingenting. Hun var venn med Hanna. Hun mistet stillingen. Den ene skal få leseren til å mislike henne, den andre skal vekke sympati. Bare bindeord og rekkefølge får være ulike.", svar: nn("For eksempel: «Ho var venn med Hanna. Likevel sa ho ingenting då ho såg telegrammet onsdag. Difor mista ho stillinga.» Og: «Alma såg telegrammet onsdag. Ho sa ingenting, fordi ho var venn med Hanna. Det kosta henne stillinga.»") + " Den siste får leseren til å spørre hvordan vennskapet kan forklare tausheten." },
      { grad: 5, sp: "Skriv et leserinnlegg på nynorsk på 150–180 ord om noe på skolen din. Bruk minst åtte av de tolv brikkene. Strek dem under, og skriv i margen hva hver av dem viser (årsak, motsetning, eksempel …).", svar: "Et godt innlegg bruker bindeordene fordi tanken trenger dem, ikke for å nå åtte. Prøv å stryke et av dem: Blir teksten dårligere, var det på plass. Kontroller komma etter leddsetninger som står først." }
    ], antall: 1 },
    { navn: "Test deg selv", km: "KM14191 KM14193 KM14195", inn: [
      `Oppgavene er blandet, og alle handler om den samme teksten. Den er skrevet av Sunniva, og hun ville svare på noe Ylva hadde sagt i korridoren.`,
      { les: nn("Ho gjekk"), av: nn("Kommentar av Sunniva, 9B"), tekst: nn(`«Alma visste det onsdag, og ho gjekk.» Det sa Ylva, og ho sa det som om saka var avgjord.

Eg har tenkt på det ordet i to dagar. Alle går. Peder gjekk med telegrammet. Skipet gjekk utan Hanna. Edvard gjekk vel til kaien kvar morgon og såg etter syster si. Berre når Alma går, blir det eit bevis.

Men lat oss seie at Ylva har rett: Ho såg feilen, og ho tagde. Kva vil vi då vite? Vi vil vite kvifor. Den som teier, kan vere feig. Ho kan òg vere lojal, redd, i tvil eller trøytt. Ei stille er ikkje tom, ho er berre vanskeleg å lese.

Hanna skriv at det verste er at ho er letta. Kanskje sa ho det høgt òg, over kaffien. Kva gjer du når venen din har fått ei dårleg nyheit og er glad for det?

Eg veit ikkje kva Alma tenkte. Det gjer ikkje Ylva heller. Skilnaden er at eg seier det.`) },
      `### Kontroll av din egen nynorsk

Når du har skrevet noe på nynorsk, bør du lese gjennom det fem ganger, og se etter bare én ting hver gang. Det høres mye ut, men hver runde tar et halvt minutt:`,
      { tab: [["Runde", "Se etter", "Eksempel"], ["1. Verb", "Kort presens? Riktig preteritum?", nn("kjem, las, gjekk")], ["2. Substantiv", "Riktig kjønn og flertall?", nn("bøkene, somrar, breva")], ["3. Samsvar", "Partisipp etter *er* og *blir*? *-leg*?", nn("er skrivne, eit vanleg brev")], ["4. Tunge ord", "*-het* og *-else*?", nn("kjærleik, oppleving, eit verb")], ["5. Bindeord", "*Hvis, selv om, sammen*?", nn("dersom, sjølv om, saman")]] },
      `Ta de fem rundene i samme rekkefølge hver gang. Etter noen uker går runde 1 og 2 av seg selv.

Bruk ordboka som et arbeidsredskap, ikke som en dommer. På ordbokene.no kan du slå opp på begge skriftspråk samtidig, og hvert oppslag har en tabell med alle bøyningsformene. Står det flere former i tabellen, er alle riktige. *Blei* og *vart* er begge fortid av *å bli*. I én og samme tekst bør du likevel holde deg til den ene. Leseren merker det når du skifter underveis.

Rettskriving er lettest å rette når teksten er ferdig tenkt. Skriv derfor først, og kontroller etterpå. Den som stopper ved hvert ord for å slå opp, mister det hen skulle si, og det er som regel viktigere. Sett heller et lite kryss over ordet, og kom tilbake til det.

### Hva retten vet nå

Legg spalten «Det står» ved siden av kommentaren til Sunniva. Hun skiller mellom det hun vet (*Hanna skriv at …*) og det hun lurer på (*Kanskje sa ho …*). Klarer du å gjøre det samme på nynorsk, har du gjort to vanskelige ting på en gang.`,
      { feil: "Sunniva mener at Alma er uskyldig. Det står i teksten.", rett: "Sunniva skriver at hun *ikke vet* hva Alma tenkte. Hun ber leseren vente med å dømme.\n\nLes hva teksten sier, ikke hva du venter at en forsvarer skal si." }
    ], oppg: [
      { grad: 1, sp: `Bøy verbene i preteritum:\na) ${nn("Skipet ___ (gå) utan henne.")}\nb) ${nn("Eg ___ (vite) det ikkje.")}\nc) ${nn("Ho ___ (seie) ingenting.")}\nd) ${nn("Dei ___ (kome) for seint.")}`, svar: "a) gjekk b) visste c) sa d) kom" },
      { grad: 2, sp: "Finn i kommentaren til Sunniva:\na) bindeordet som snur teksten i en ny retning\nb) et partisipp som er bøyd etter substantivet\nc) et ord som er helt likt på bokmål\nd) et pronomen i hunkjønn som viser til en ting", svar: nn("a) *men* («Men lat oss seie at Ylva har rett») b) *avgjord* (saka var avgjord) c) for eksempel *feig, bevis, lojal, tom* d) *ho* i «Ei stille er ikkje tom, ho er berre vanskeleg å lese»") },
      { grad: 3, sp: "Hva er hovedpoenget til Sunniva? Forklar med to setninger på nynorsk, og bruk *difor* eller *likevel* minst én gang.", svar: nn("For eksempel: «Sunniva meiner at vi ikkje veit kvifor Alma tagde. Difor kan vi ikkje bruke stilla som bevis aleine.»") },
      { grad: 4, sp: "Rett de seks feilene:\n«Hanna har skrivne eit langt brev. Hun kommer ikkje til København, selv om broren ventar. Breva er skrive same veka. Difor visste ikkje Edvard at konvolutten var ope.»", svar: nn("«Hanna har skrive eit langt brev. Ho kjem ikkje til København, sjølv om broren ventar. Breva er skrivne same veka. Difor visste ikkje Edvard at konvolutten var open.»") + " (skrive, Ho, kjem, sjølv om, skrivne, open)" },
      { grad: 5, sp: "Skriv svaret til Ylva på 150–200 ord, på nynorsk. Hun skal være saklig, og hun skal gi Sunniva rett i én ting før hun sier imot. Ta de fem kontrollrundene etterpå, og noter hva du fant i hver.", svar: "Et godt svar innrømmer at ingen vet hvorfor Alma tidde, og sier så hvorfor det likevel er alvorlig: Hun hadde plikt til å si fra, linja var i orden torsdag, og skipet gikk fredag. Hver kontrollrunde skal ha funnet noe, og er lista tom i alle fem, bør en annen lese." }
    ] }
  ],
  sam: ["Les nynorsk som du leser alt annet: hele avsnittet først, så ett og ett ord hvis du trenger det.", "De vanligste verbene er uregelrette. Mange har kort presens: *les, skriv, kjem, spør*.", "Etter *er* og *blir* bøyes sterke partisipp: *boka er skriven, brevet er skrive, breva er skrivne*. Etter *har* bøyes de ikke.", "Bytt tunge substantiv på *-het* og *-else* mot verb når du kan. Ellers: *-leik, -dom, -semd, -ing*.", "Bindeordene bestemmer hvordan opplysningene henger sammen. *Dersom, sjølv om, til dømes, mellom anna*.", "Bevis D viser når Hanna fikk telegrammet, at konvolutten var åpen, og at Alma leste det onsdag."] }]];
}
