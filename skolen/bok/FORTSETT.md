# Fortsette på lærebøkene

Planen er 92 bøker: én per fag og trinn fra førskolen til VG3 (alle id-ene står i `OPPSKRIFT.md`). Eieren vil ha dem «nok utfylt til å dekke alt som skal læres», til å lese på siden og laste ned som PDF, og med én samlet norskbok per trinn. 23. desember 2026 ble det bestemt å gjøre ferdig førskolen, 1. og 2. trinn og bøkene som alt var begynt på. Samme kveld ba eieren om alle bøkene til 6. og 7. trinn. Senere samme kveld ba eieren om bøkene for ungdomsskolen (8.–10. trinn), og 25. desember om «alle bøkene for 1. klasse», som ble tolket som VG1. Senere samme dag kom «Ta resten av bøkene til videregående»: ni bøker på VG2 og ti på VG3.

## Status
Bøkene som er ferdige og ligger ute, står i `pdf.json`:
- **Ferdig (92 av 92):** alle fagene på alle trinn fra førskolen til og med VG3, 25. desember 2026. En bok som ikke står i `pdf.json`, er ikke ferdig kontrollert, også når teksten ligger i `innhold/`.
- **Mat og helse, 1.–10. trinn** (eieren ba om dem 26. desember 2026): id-ene er `mathelse-1` til `mathelse-10`. De som er kontrollert og lagt ut, står i `pdf.json`.
- **Musikk, 1.–10. trinn**: id-ene er `musikk-1` til `musikk-10`. De tre første kom 26. desember. 28. desember ba eieren om 4. og 5. trinn, og samme kveld om resten («ta resten også, 6.-10. klasse. Publiser når du er ferdig»).
  Alle sju ble skrevet, kontrollert av en annen og lagt ut samme kveld. Dermed er alle de 112 bøkene ferdige.
  Navn og ord på samisk, og uttalen av «Sakura», er ikke hørt av noen som kan språket. Versene i sangene må være like gamle som melodien: «Michael, Row the Boat» hadde først to vers fra 1950-tallet.

En bok tar omtrent en time å skrive og en halv time å kontrollere, og flere kan lages samtidig.

## Slik lages en bok
1. Én skriver boka i `innhold/<bok-id>.js` (og `…b.js`, `…c.js`) etter `OPPSKRIFT.md`, planen i `plan/`, målene i `plan/maal.js` og forklaringene i `fag/`. Se på en ferdig bok som forbilde: `norsk-1` (de yngste), `samfunn-6` (mellomtrinnet), `samfunn-9` eller `matte-10` (ungdomsskolen), `matte-1t`, `samfunnskunnskap` eller `geografi` (VG1), eller `matte-r1`, `kjemi-1`, `historie-12` eller `fysikk-2` (VG2 og VG3).
2. En annen kontrollerer alt: slår opp fakta, regner over oppgaver og fasit, sjekker at målene er dekket, leser språket og ser på alle sidene. Dette har funnet feil i hver eneste bok, så det må ikke hoppes over.
3. `node skolen/bok/test.js <bok-id>` uten feil. Tynne sider: `node skolen/bok/lag-pdf.js <mappe med full sti> <bok-id>` og `python3 -I skolen/bok/luft.py <mappe>/<bok-id>.pdf .45`.
   `lag-pdf.js` sier fra om «For bredt» når noe er bredere enn arket. Da krymper hele boka, så det må rettes.
4. `node skolen/bok/lag-pdf.js <mappe> <bok-id> --ferdig` lager den endelige PDF-en, forsiden og sidetallet.
5. `bash skolen/bok/legg-ut-pdf.sh <mappe> <bok-id>` legger PDF-en på grenen `boker` (eieren har sagt ja til at bøkene legges ut når de er kontrollert).
6. `node skolen/bok/lag-liste.js --publiser`, `node skolen/lag-indeks.js`, og `lag-liste.js --publiser` en gang til. Prøv med `node skolen/bok/prov-side.js http://localhost:<port>` før publisering og `… https://skuff.no` etterpå.
7. `node skolen/bok/se-over.js http://localhost:<port> <bok-id> …` finner tabeller som kuttes på papir, tekst som forsvinner i mørkt tema, tekster i en figur som ligger oppå hverandre, og ruter i sorteringsoppgaver som er for trange til navnet. Taktartstall og andre tegn på det hvite notepapiret meldes også i mørkt tema, men de er i orden.
8. `node skolen/bok/prov-leser.js http://localhost:<port> <bok-id> …` ser på alle sidene i leseren på mobil, iPad og PC (også bøker som ikke står i `liste.js` ennå): figurer som ikke får plass, tabeller som er for brede, tekst under kanten og tomme sider.

To bøker som deler ferdigheter (som `matte-r1` og `matte-s1`), får ulike automatiske oppgaver når den ene har `fro: 2` øverst i boka. `test.js` sier fra om felt motoren ikke kjenner, for eksempel `fig` i stedet for `f`.

Er motoren (`motor.js`, `papir.js`, `bok.css`) eller en oppgave i `fag/` endret, må PDF-ene lages på nytt, ellers er boka på siden og PDF-en ulike.

## Dette har gått galt før
- Innledninger eller figurer som røper svaret på en oppgave. Svaralternativer der det riktige er klart lengst. Bilder rett under sin egen forklaring i «trekk strek».
- Fasit som bare gir ett av flere riktige svar. Historier der et spor aldri blir forklart.
- Mange halvtomme sider. En fortelling i bøkene til og med 4. trinn deles ikke, så legg noe nyttig foran den: skrivelinjer, en figur eller et spørsmål. Sammendrag blir finere med en figur (`samf`). To figurer i samme `samf` må ligge i en `<div style="display:grid">`.
- `tegn: [...]` med en fil som ikke finnes, eller hjelpefunksjoner som bare finnes i testene. Da åpner ikke boka seg på siden.
- Emojier fra 2021 eller nyere, som mangler på eldre iPad-er. Se alltid på PDF-en, for papir og skjerm er ikke like.
- Mørk tekst rett på siden i egne figurer. Figurene får lys bunn i mørkt tema (`hylle.css`), men bruk likevel `var(--ink)` og de andre fargevariablene i egne figurer.
- Ulike tall for det samme i to bøker, eller i boka og i `fag/`. Søk etter tallet i begge før det skrives, og oppgi alltid kilde og år.
- Automatiske oppgaver som er for lette på grad 4 og 5, eller nesten like. Slå dem av med `antall` i boka, og rett dem i `fag/` hvis de er dårlige der også.
- Navn, lover og tall som er skrevet etter hukommelsen. Kontrollen har rettet slike i nesten hver bok i samfunnsfag, naturfag og KRLE.
- Oppgavene i `fag/` bruker av og til navnene på figurene i småskolebøkene (Selma, Leo, Mira, Omar og Una). Bytt dem fra og med 5. trinn.
- Regneark og brede tabeller ved siden av hverandre (`.b-rad`): på mobil blir de kuttet. Sett dem under hverandre.
- Lange titler på forsiden og i bokhylla: se på begge på 390 og 320 punkter bredde. En tittel på to linjer gir mindre plass til undertittelen.
- Forfattere som bygger boka med et eget skript: kjør det aldri etter at kontrollen har begynt, for det skriver over rettelsene. Det skjedde med `fysikk-2`, og bare lagringen i git reddet boka. Lagre alltid i git med en gang en bok er kontrollert.
- Svært lange formler i fasiten kan gjøre hele PDF-en for bred. Bare `lag-pdf.js` ser det.
- Nakne påstander om tro. Skriv «mange kristne tror». Profeter i islam avbildes aldri.

## Innhold som er med med vilje
Læreplanen krever tekster om kropp, grenser og overgrep, vold, folkemord og fornorsking. De er saklige, sier alltid at det aldri er barnets skyld, og viser til Alarmtelefonen for barn og unge 116 111. Samiske ord og tekster bør helst leses av en som snakker samisk. Tall og lover med årstall bør ses over én gang i året.

## Rammer som er brukt
Hver bok for de yngste har sin egen rammefortelling med en gåte. Finn alltid en ny. Fra 4. trinn: radiostasjon på havna (norsk-4), forbyttede kofferter i Edinburgh (engelsk-4), gammelt hus på brygga og ti brev (krle-4), øya Sennif på et gammelt kart (samfunn-5), base på en steinvidde (natur-5), ballong til stratosfæren (matte-5), innesnødd på fjellhytta Stormbu (norsk-5), et filmteam i Skjellvika (engelsk-5), gamle skilt på et museum (natur-6), minigolfbane med ti hull (matte-6), en byhage (krle-6), et gjestehus i Irland (engelsk-6), et rollehefte fra 1952 (norsk-6), skoleavisa Ospeløvet (norsk-7), tårnuret i Ullersund (matte-7), tunnelen Skorva (natur-7), en nedlagt stasjon i Grenfoss (samfunn-7), fem ungdommer som lager et dataspill på nettet (engelsk-7) og en klasse på pilegrimsleden mot Nidaros (krle-7).
På ungdomstrinnet: tomme reklamerammer på en nattbuss (norsk-8), en veverihall i 40 uker (matte-8), et kassettbånd i Glasgow (engelsk-8), et veggmaleri fra 1957 (samfunn-8), et vrak på 38 meter (natur-8), stillerommet på et sykehus (krle-8), en rettssak om et telegram (norsk-9), en seilregatta i 1959 (matte-9), toget fra Toronto til Vancouver (engelsk-9), én gate fra 1905 til 2026 (samfunn-9), en skitur over Grønland (natur-9), et skap med lånte ting (krle-9), en tale på fire minutter (norsk-10), en nedlagt bensinstasjon (matte-10), en minneplate på 25 ord (engelsk-10), en tidskapsel (samfunn-10), vulkanøya Surtsey (natur-10) og et folkepanel (krle-10).
På VG1 er rammen nærmere virkeligheten: en debattredaksjon og et skilt på tre språk (norsk-11), en rapport om en ferje (matte-1p), en ordbokredaksjon i Leeds (engelsk-11), den sekstiende breddegraden rundt jorda (geografi, der alt er ekte), fem elever som deler hus og skriver husregler (samfunnskunnskap), en forskningsby der man ikke får sende radiosignaler (natur-sf) og en låve som skal bli festival (natur-yf). På VG2 og VG3 er nesten alt ekte: skriftene i Bergen fra runepinnene til i dag (norsk-12), voksenlivets regnestykker (matte-2p), målingene av Nigardsbreen (matte-r1), en brettspillkafé (matte-s1, fortsetter i matte-s2), en undertekstredaksjon (engelsk-12), funnene i isen på Lendbreen (historie-12), malmtoget på Ofotbanen (fysikk-1), vannet fra Folldal gruver (kjemi-1), Hardangervidda (biologi-1), døra i litteraturen fra 1879 (norsk-13), tunnelen Rogfast (matte-r2), talene som aldri ble holdt (engelsk-13), det som er utenfor kjente bilder (historie-13), letingen etter liv i universet (natur-pb), et kalenderutvalg i en kommune (religion), rakettene på Andøya (fysikk-2), Rjukan og Notodden (kjemi-2) og villaksen (biologi-2). Ikke røp løsningen på gåtene i omtaler eller på forsider.
I musikk fra 4. trinn: seks kofferter etter Solhall Orkester og konserten som stoppet før nummer 8 (musikk-4), bussen til et band som ga seg i 1975 (musikk-5), en trommemaskin med fire sporark (musikk-6), en musikal i en gammel kino med vareheis (musikk-7), et øvingsrom i et tilfluktsrom med en låt på åtte spor (musikk-8), åtte toner fra et klokkespill som ingen vet hvem som har laget (musikk-9), og ventemusikken på en telefon (musikk-10). musikk-9 og musikk-10 leter begge etter hvem som har laget en melodi, så ikke bruk det en gang til.
I spansk: en familieoppskrift (spansk-8), sju dager i Sevilla og en benk (spansk-9) og to søsken som husker samme dag i 1962 ulikt (spansk-10).

## Må ses på igjen
- **Kunst og håndverk** (står med år): klestallene (359 plagg, 23 nye i året, 19 kg i 2022, 105 000 tonn tekstiler, 50 000 tonn i restavfallet) og regelen om tekstilavfall fra 2025, bunad- og strikketallene, UNESCO-listene, Benin-verkene (British Museum, Tate), KI-loven og åndsverkloven (endringen fra 18. desember 2026 var ikke trådt i kraft), merket «Retusjert person», målene for dør, rampe og snusirkel (TEK17), klimakravene til bygg fra 2027, og verdens lengste hengebru (1915 Çanakkale, 2023 m; to lengre er ventet i 2028).
- **Spansk** (står med år i bøkene): antall som snakker spansk, folketall, høyden på Sagrada Família, hovedstaden i Ekvatorial-Guinea (Ciudad de la Paz fra januar 2026, også i `lag-kart.js` og flaggspillet), 12. oktober i Argentina, fridagen i Andalucía 2027, stemmerettsaldrene, priser og reglene for muntlig eksamen.
- **Musikk** (står med år i bøkene): TONO og kjønn, teknikere, Kunst i tall, reglene for strømming (30 sekunder, 1000 avspillinger), åndsverkloven (endringen fra 18. desember 2026 var ikke trådt i kraft), dommen om KI i München, saken mot Suno, EUs merking av KI og norsk KI-lov, rådene om hørsel, Eurovision 2026, og artistene og festivalene i `musikk-4` 5A.
- **Mat og helse** (står med år i bøkene): matsvinn (`F.MATTALL`; ny rapport fra Matvett ventes i januar 2027), pant, sortering, selvforsyning, burhøns, laks, sult, Fairtrade, dagligvarekjedene, klimatall for mat, reglene for reklame, energidrikk og miljøpåstander, matsvinnloven, nøkkelhullet, studentbudsjettet, og datoene for ramadan og nyttår i ulike kulturer.
- `samfunn-7`, 5B og en oppgave i 7C: aldersgrensen på sosiale medier var bare et lovforslag da boka ble skrevet (18. desember 2026). Rett teksten når Stortinget har stemt.
- **Eksamen på 10. trinn** (siste kapittel i bøkene for 10. trinn): reglene er slik de var i desember 2026 (blant annet sikker nettleser fra våren 2027, med bare de nettsidene som er lenket i oppgaven, og hjelpemidler på papir). Se etter hver høst på udir.no om noe er endret.
- **Tall som blir gamle:** renter, skatt, stipend og SIFO-tall i `matte-9` og `matte-10`, klima, utslipp og laksefiske i `natur-9` og `natur-10`, og folketall, kriger og valg i `samfunn-9` og `samfunn-10`. De står med år.
- **Vurdering og eksamen på VG1** (siste kapittel i hver VG1-bok): slik Udir hadde det i desember 2026. Fra våren 2027 kan ikke datamaskin brukes på noen del av matematikkeksamen (`matte-1t`, `matte-1p`), og engelsk skal bruke sikker nettleser (`engelsk-11`). Norsk har ikke standpunkt eller eksamen på VG1.
- **Satser, priser og lover på VG1:** strømstøtte, Norgespris, minstelønn, skatt og frikort 2026 (`matte-1p`), stipend, purregebyr, Engebø-saken og aldersgrensen på sosiale medier (`samfunnskunnskap`), energi, gruver og folketall (`geografi`), bioteknologi, PFAS og genredigert mat (`natur-sf`), grenseverdier og regler på arbeidsplassen (`natur-yf`) og språklov og skilt (`norsk-11`).
- **Eksamen på VG2 og VG3:** reglene er slik Udir hadde dem i desember 2026. Fra våren 2027 er datamaskin ikke lov på noen del av eksamen i matematikk, fysikk 2, kjemi 2 og biologi 2, og norsk og engelsk skal bruke sikker nettleser.
- **Lover, satser og tall på VG2 og VG3** (de står med år eller dato i bøkene):
  - `matte-2p`: inkassolov, skatt og KPI. `matte-s1`: trygdeavgift, SSB-tall, sperregrense, Lotto-regler og Hjelpelinjens nummer. `matte-r1`: målingene av Nigardsbreen. `matte-r2`: Rogfast (dybde, gjennomslag, åpning, kostnad), elbilandel, strøm og CO₂. `matte-s2`: rentene fra høsten 2026, BSU-regler, SSB-tall og FN-prognosen for folketallet.
  - `norsk-12`: nynorskandel, antall runeinnskrifter og rettskriving.
  - `engelsk-12`: aldersgrenser på sosiale medier i Storbritannia, Norge og Australia. `engelsk-13`: Overhuset og stemmerett, Commonwealth, tall fra SIPRI og IMF, og folketellinger for irsk og maori.
  - `historie-12`: valg- og kirketall. `historie-13`: tallene for Ukraina og Gaza (desember 2026). `religion`: høytidsdatoer for 2027, tall fra SSB, trossamfunnsloven og høyesterettsdommen fra 2026.
  - `natur-pb`: eksoplaneter, Hubble-tallet, PFAS, NGT, U-864, ozonhull og 2G. `biologi-1`: skrantesjuke, vernetall, rødliste, villreinnorm, reindrift og tall fra FHI. `biologi-2`: villakstall, stengte elver og Tana, luseregler og trafikklys, triploid og steril laks, friluftsloven, genteknologiloven og EUs regler, rovdyr- og hjortetall og Global Carbon Budget.
  - `fysikk-1`: CO₂ og temperatur for 2025, LKAB, ITER og NIF, strømtall. `fysikk-2`: oppskytinger på Andøya, EISCAT 3D, Einstein-teleskopet, HL-LHC, ITER og nobelpriser.
  - `kjemi-1`: tallene fra Folldal, priser og grenseverdi for NO₂. `kjemi-2`: kraftproduksjon, pant, Yara og Hydro, EUs batterikrav og GWP.
