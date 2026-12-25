/* Samfunnskunnskap VG1, kapittel 8: Vis hva du kan, og trekningen. Forskriften om læreplan i samfunnskunnskap (SAK01-01) om standpunkt og muntlig eksamen er slått opp 24. desember 2026.
   Husets tall (skript): 24 000 kr på seks rom, halvparten likt og halvparten etter størrelse (60 m²): 3 400, 3 600, 4 000, 4 400, 4 600 og 4 000 kr. */
{
const K = BOKER["samfunnskunnskap"].K, { I, LYS, st, re, ci, te, tl, kasse, pil } = K;
K.TING.koffert = () => re(-15, -24, 30, 22, "#3f8f8a", 4) + st("M-6 -24v-7h12v7M-7 -24v22M7 -24v22", "none", 2) + ci(-9, -1, 2, I, 1) + ci(9, -1, 2, I, 1);
const hatt = () => F.svg(640, 250, `<rect width="640" height="250" rx="8" fill="#d7dee2"/>` + st("M120 196q-6 -118 100 -118t100 118Z", "#8a3f3a", 3) + st("M108 190h224v34H108Z", "#f0ece0", 3) + ci(220, 72, 17, "#f0ece0", 3) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => st(`M${128 + i * 27} 194v26`, "none", 1.6)).join("") + [[378, 60, 0, -7], [470, 46, 1, 4], [560, 66, 2, 9], [400, 140, 3, 5], [494, 132, 4, -5]].map(([x, y, i, v]) => `<g transform="rotate(${v} ${x} ${y})">` + re(x - 38, y - 22, 76, 44, "#fffdf6", 1, 2) + te(x, y + 6, 17, "Rom " + (i + 1)) + "</g>").join("") + `<g transform="rotate(-8 566 188)">` + re(528, 166, 76, 44, "#fffdf6", 1, 2) + te(566, 195, 21, "?") + "</g>", { alt: "Ei strikkelue og seks lapper. På fem av dem står det Rom 1, Rom 2, Rom 3, Rom 4 og Rom 5. På den sjette står det et spørsmålstegn.", maks: 560 });
const ark8 = () => { const P = [...["Den som vil ha en regel, må ha en grunn.", "En lukket dør er et nei. Et bilde er også en dør.", "Alle får se tallene. Ingen får bruke dem til noe annet.", "Likt er ikke alltid rettferdig. Da må vi si hvorfor.", "Arbeid er arbeid, også når ingen ser det.", "Flertallet bestemmer det som gjelder alle.", "Vi spør dem det går ut over, før vi bestemmer."]]; return F.svg(640, 448, `<rect width="640" height="448" rx="6" fill="#d7dee2"/><rect x="26" y="16" width="588" height="414" fill="#fffdf6" stroke="${I}" stroke-width="2"/>` + ci(320, 18, 9, "#c8442f") + te(320, 56, 21, "Vi fem som bor her, er enige om dette:") + st("M160 50L200 48", "none", 4) + P.map((t, i) => `<path d="M46 ${92 + i * 38}H594" stroke="#c9c2ae" stroke-width="1.4"/>` + te(50, 85 + i * 38, 18, "§ " + (i + 1), "#8a3324", "start") + te(96, 85 + i * 38, 18, t, I, "start", 600)).join("") + te(50, 358, 18, "§ 8", "#8a3324", "start") + te(96, 358, 18, "Alle som bor her, kan be om å få endret en regel,", "#27415c", "start", 600) + te(96, 386, 18, "også den som kom sist.", "#27415c", "start", 600) + `<path d="M46 396H594" stroke="#c9c2ae" stroke-width="1.4"/>`, { alt: "Arket på kjøleskapet. I overskriften, Vi fem som bor her, er enige om dette, er ordet fem strøket over. Under de sju første paragrafene står paragraf 8 med en annen håndskrift: Alle som bor her, kan be om å få endret en regel, også den som kom sist." }); };

BOKER["samfunnskunnskap"].mer = [...(BOKER["samfunnskunnskap"].mer || []), () => [
/* ==================== 8 VIS HVA DU KAN ==================== */
{
  navn: "Vis hva du kan",
  f: K.hus({ lys: [1, 2, 3, 4, 5], alt: "Huset om kvelden. Det lyser i alle fem rommene." }),
  laer: ["Vite hva du blir vurdert i, og hvordan muntlig eksamen er lagt opp", "Gå fra et vidt tema til en problemstilling du kan svare på", "Se hva som skiller en middels presentasjon fra en god", "Svare på oppfølgingsspørsmål, også når du ikke vet svaret", "Bruke hele boka på én gang"],
  inn: [
    `Torsdag 11. desember står Amund på en kjøkkenstol og holder foredrag for fire personer og en gryte. I morgen skal han fram i samfunnskunnskap. Læreren har gitt klassen et tema, og de har fått tid til å forberede seg, omtrent slik det er på en muntlig eksamen.

    Han er ferdig på fire minutter. Han er fornøyd. «Spørsmål?»

    «Ja,» sier Kasim. «Hvem er uenig med deg?»

    «Ingen med vett,» sier Amund. Så hører han hva han har sagt, og går ned av stolen.`
  ],
  del: [
  /* ---------- 8A ---------- */
  { navn: "Fire minutter og et spørsmål", km: "KM464 KM476", inn: [
    `### Hva du blir vurdert i
    Du får én **standpunktkarakter** i samfunnskunnskap. Den bygger på det du viser skriftlig, muntlig og i praktisk arbeid gjennom året. Noen blir i tillegg trukket ut til **muntlig eksamen**. Den lages lokalt og har en **forberedelsesdel**: Du får et tema på forhånd og arbeider med det før du møter læreren din og en sensor. Hvor lang tid du får, og hvilke hjelpemidler som er lov, forteller skolen deg. Regler kan bli endret, så sjekk udir.no hvis du er i tvil.

    Sensoren er ikke ute etter å ta deg. Sensoren er ute etter å finne ut hvor langt du kommer. Derfor blir spørsmålene ofte vanskeligere når det går bra. Det er et godt tegn, selv om det ikke kjennes slik.`,
    { tab: [["Dette viser du", "Middels", "God"], ["**Kunnskap**", "Kjenner begrepene og kan forklare dem", "Bruker begrepene til å se noe nytt i saken"], ["**Kilder**", "Nevner hvor det kommer fra", "Sier hvorfor kilden er til å stole på, og hva den ikke dekker"], ["**Drøfting**", "Har argumenter for og imot", "Veier dem mot hverandre og sier hva som avgjør"], ["**Sammenheng**", "Holder seg til ett emne", "Kobler for eksempel økonomi, makt og rettigheter"], ["**Selvstendighet**", "Svarer på det det blir spurt om", "Ser svakheten i sitt eget svar før andre gjør det"]], t: "En forenkling. Læreplanen har sin egen beskrivelse, og læreren din vurderer helheten." },
    `### Fra tema til spørsmål
    Temaet du får, er vidt med vilje. «Makt og ressurser i et lokalsamfunn» er ikke noe du kan svare på. Du må lage spørsmålet selv, og da gjelder det du lærte i kapittel 1: Det må kunne få et svar du ikke liker.`,
    { f: F.flyt(["**Temaet:** makt og ressurser i et lokalsamfunn", "**En sak du kan noe om:** datasenteret i Kvernhavn", "**Et spørsmål med motstand i:** Bør kommunen si ja til et anlegg som gir 40 jobber og bruker mer strøm enn hele byen?", "**Begreper som hjelper:** næringsgrunnlag, dagsorden, medborgerskap, livskvalitet", "**Kilder som ikke er enige:** selskapet, naboer, erfaringer fra andre steder, tall"]), t: "Bruk god tid på det midterste leddet. Et godt spørsmål gjør halve arbeidet." },
    `Så lager du en disposisjon, ikke et manus. Skriver du alt ordrett, kommer du til å lese det ordrett, og da kan du ikke se på dem du snakker med. Stikkord på et ark er nok: åpning, tre hovedpunkter, avveining, forbehold.

    ### Versjon én
    Dette er Amund på kjøkkenstolen. Les den som sensor.`,
    { les: "Amund, torsdag kveld", tekst: `Jeg skal snakke om datasenteret i Kvernhavn. Et datasenter er et stort bygg med mange datamaskiner. Det trenger mye strøm.

Det er fordeler og ulemper med datasenteret. En fordel er at det gir 40 arbeidsplasser. En annen fordel er at kommunen får mer skatt. Det er bra for velferden. En ulempe er at det bruker mye strøm, og at det kan bråke. Noen er imot det, men de er ofte imot alt nytt.

Norge har en nordisk modell med velferdsstat, og den må betales av noen. Vi trenger innovasjon. Joseph Schumpeter snakket om kreativ ødeleggelse.

Jeg mener at kommunen bør si ja, fordi det er flere fordeler enn ulemper. Kilden min er kommunens nettside.`, av: "Laget for boka" },
    `Kasim får være lærer. Han tar det alvorlig.`,
    K.replikker([["Kasim", "Hvem er det som er imot?"], ["Amund", "Naboene, mest. Og noen som er opptatt av natur."], ["Kasim", "Hva er det beste argumentet deres?"], ["Amund", "At det bråker. Men det kan man jo venne seg til."], ["Kasim", "Du nevnte kreativ ødeleggelse. Hva blir ødelagt her?"], ["Amund", "Eh. Naturen, kanskje?"]]),
    `Dette er ikke dårlig. Han kan forklare hva et datasenter er, han har argumenter på begge sider, og han kjenner begrepene. Men se hva som skjer med dem: Schumpeter blir nevnt og så forlatt, som en gjest ingen har presentert. Motstanderne får det svakeste argumentet sitt og ikke det sterkeste. Og «flere fordeler enn ulemper» er telling, ikke drøfting. Tre små ting veier ikke mer enn én stor bare fordi de er tre.

    ### Det de gjør på kjøkkenet
    Tobias foreslår at Amund skal argumentere for nei i fem minutter, som om han mente det. Amund blir irritert, og så blir han stille, og så blir han ganske god. Risten vil ha færre ord. Synne spør om hvem han *ikke* har snakket med. Klokka halv elleve skriver han alt på nytt.`,
    { les: "Amund, fredag", tekst: `På Stokmarknes klaget naboene i årevis på støyen fra et anlegg som laget kryptovaluta. I september 2024 måtte det stenge. Naboene fikk ro. Og så gikk nettleia opp med rundt 20 prosent, for den største kunden var borte. Jeg begynner der, fordi det viser at spørsmålet er vanskeligere enn jeg trodde i går.

Jeg spør: Bør Kvernhavn si ja til et datasenter som gir 40 jobber, men bruker mer strøm enn hele byen?

Det beste argumentet for er at stedet trenger flere bein å stå på. Mo i Rana mistet jernverket og ble reddet av hundre mindre bedrifter. 40 jobber er mye her. Det beste argumentet mot handler ikke om støy, men om avhengighet og om makt. Strømmen er begrenset. Får én bedrift det meste, kan det være ti andre som aldri kommer, og dem hører vi ikke fra, for de finnes ikke ennå.`, av: "Laget for boka" },
    { les: "Amund, fredag (resten)", tekst: `Jeg har brukt tre kilder. Selskapet lover 40 jobber, men sier ikke at de må gå til folk herfra. Kommunens saksframlegg gjengir selskapets tall uten å sjekke dem. Det er dagsordenmakt: Den som leverer tallene, bestemmer hva vi snakker om. Avisene fra Stokmarknes viser hva som skjedde et annet sted, men stedene er ikke like.

Jeg lander på et ja med tre vilkår: støygrense, at varmen brukes til noe, og en avtale om hva som skjer når de drar. Uten det tredje ville jeg ha sagt nei. Det som kunne ha fått meg til å skifte mening, er om strømmen heller ble etterspurt av noe som ga flere jobber. Det har jeg ikke klart å finne ut.`, av: "Laget for boka" },
    `### Når spørsmålene kommer
    Fredag er det den ordentlige læreren som spør.`,
    K.replikker([["Læreren", "Du sier at de ti bedriftene ikke finnes ennå. Hvordan kan man ta hensyn til noen som ikke finnes?"], ["Amund", "Det er det samme problemet som med dem som ikke er født. Man kan ikke spørre dem. Men man kan la være å bruke opp alt. For eksempel kan kommunen holde av en del av strømmen."], ["Læreren", "Er ikke det å si nei til noe sikkert til fordel for noe usikkert?"], ["Amund", "Jo. Det er svakheten i det jeg sier. Hvis byen var i ferd med å dø, ville jeg nok ha tatt det sikre."], ["Læreren", "Hvordan ville en liberaler ha sett på dette?"], ["Amund", "Jeg er ikke helt sikker. Jeg tror hun ville ha sagt at prisen på strøm skulle avgjøre hvem som får den, og ikke kommunen. Og at jeg har for stor tro på planer."]]),
    `Legg merke til det siste svaret. Han vet det ikke, og han sier det. Så tenker han høyt med det han *kan*. Det viser mer enn et svar han hadde pugget.`,
    { f: K.spalter([["Hva versjon 2 gjør", [["Åpner med noe som", "virkelig skjedde"], ["Bruker begrepene til å", "forklare saken"], ["Gir motstanderen det", "beste argumentet"], ["Sier hva som avgjør, og", "hva som er usikkert"]], "gronn"], ["Hva versjon 2 ikke gjør", [["Ramser opp alt han har", "lært dette året"], ["Later som om alle kilder", "er like gode"], ["Teller argumenter i", "stedet for å veie dem"], ["Skjuler at han har", "skiftet mening"]], "rod"]]), t: "Forskjellen er ikke at han kan mer. Han hadde bare én kveld til. Forskjellen er hva han gjør med det han kan." },
    { regel: "**Når du ikke vet svaret:** 1. Gjenta spørsmålet med egne ord. Da får du tid, og du viser at du har forstått det. 2. Si hva du ikke vet. 3. Si hva du vet som ligger i nærheten. 4. Tenk høyt derfra: «Hvis det er slik, så burde …»", navn: "Fire steg" },
    { feil: "Mange tror at man blir trukket for å si «jeg er usikker».", rett: "Å skille det du vet fra det du tror, er noe av det faget handler om. Det som trekker ned, er å si noe galt med stor sikkerhet, eller å gi opp etter «vet ikke»." },
    `### Hjelp av maskiner
    Er KI lov i forberedelsen, og hvor mye? Det er læreren og skolen som svarer på det. Uansett hva svaret er, gjelder dette: En presentasjon du ikke forstår, varer til det første oppfølgingsspørsmålet. Bruk heller maskinen som motstander: «Hva er det beste argumentet mot dette?» Sjekk deretter svaret i en ordentlig kilde, og si fra om hva du har brukt.`
  ], oppg: [
    { grad: 1, sp: "Hvilken er en problemstilling man kan drøfte? a) «Sosiale medier». b) «Når ble folketrygden innført?» c) «Bør kommunen betale for gratis buss til ungdom?» d) «Hvorfor er rasisme galt?»", svar: "c). a) er et tema, b) har ett kort svar, og d) har konklusjonen inne i spørsmålet." },
    { grad: 1, sp: "Hva er forskjellen på en standpunktkarakter og en eksamenskarakter i samfunnskunnskap?", svar: "Standpunkt settes av læreren din ut fra det du har vist gjennom opplæringen. Eksamen er én dag, bare noen blir trukket ut, og en sensor er med og vurderer." },
    { grad: 2, sp: "Finn tre steder i versjon én der et begrep blir nevnt, men ikke brukt. Velg ett av dem, og skriv to setninger der det gjør nytte for seg.", svar: "Nordisk modell, innovasjon og kreativ ødeleggelse. For eksempel: «Schumpeter kalte det kreativ ødeleggelse når noe nytt slår ut noe gammelt. Her kan det gamle være små bedrifter som ikke får strøm, og da må vi spørre om det nye er bedre for byen eller bare større.»" },
    { grad: 3, sp: "Lag problemstillinger til disse temaene: a) identitet og grenser b) forbruk og påvirkning c) menneskerettigheter i Norge. Kontroller hver av dem med spørsmålet: Kan svaret bli et annet enn det jeg tror?", svar: "For eksempel: a) «Bør foreldre kunne følge posisjonen til en 15-åring?» b) «Har angreretten gjort oss til dårligere kunder?» c) «Var det et demokratisk problem at tre domstoler måtte til før familiene på Fosen fikk medhold?» Alle tre har minst to svar som kan forsvares." },
    { grad: 4, sp: "Skriv tre oppfølgingsspørsmål til versjon to som er vanskeligere enn lærerens. Svar på det ene slik du ville ha gjort muntlig, på 80–100 ord, med minst ett ærlig forbehold.", svar: "Gode spørsmål går rett på det svakeste punktet: «Hvem skal avgjøre om selskapet bryter vilkårene?» «Hvorfor skal en kommune bestemme over strøm som hele landet har betalt for å bygge ut?» «Du brukte ett eksempel fra Stokmarknes. Hva kan vi egentlig slutte av ett tilfelle?» Et godt svar på det siste innrømmer at ett tilfelle viser hva som *kan* skje, ikke hva som pleier å skje, og sier hva man måtte ha undersøkt." },
    { grad: 5, sp: "Velg et tema fra boka, og lag en presentasjon på fire–fem minutter: problemstilling, stikkord, tre kilder som ikke er enige, og et forbehold. Hold den for noen. Be dem stille to spørsmål du ikke har sett på forhånd. Skriv etterpå fem setninger om hvor det skar seg.", svar: "Bruk tabellen øverst i delkapitlet, og se etter én ting om gangen. Vanligst er at drøftingen kommer for sent, fordi bakgrunnen tok tre av fire minutter. Begynn med saken, og fortell bakgrunnen når den trengs. Skar det seg på et spørsmål, er det akkurat det du skal lese mer om. Det er derfor man øver." }
  ] },
  /* ---------- 8B ---------- */
  { navn: "Trekningen", km: "KM470", inn: [
    `Søndag 14. desember klokka 18 sitter de fem rundt kjøkkenbordet. Arket henger der det skal, med sju paragrafer. Det tok 17 uker. Ingen har fått alt slik de ville, og ingen har reist hjem.

    De er spente på hver sin måte. Risten har pakket ned alt på loftet, så det er gjort. Tobias har regnet på alle fem utfallene. Det går, uansett. Det var derfor de delte leia slik.

    Gudveig kommer i vinterkåpe og med ei strikkelue i hånda. Hun leser arket én gang til, helt til slutten. Så legger hun lua på bordet.`,
    { f: hatt(), t: "Lua til Gudveig, litt senere." },
    `De trekker etter alder, den yngste først, for det har de stemt over.

    Risten får rom 1. Sju kvadratmeter, vegg i vegg med dusjen. Hun ser på lappen lenge, og så begynner hun å le. Tobias får rom 2 og sparer 480 kroner i måneden. Amund får rom 3. Kasim får balkongen. Og Synne, som kom sist i august og tok det som var igjen, får loftet.

    «Ja, ja,» sier Amund. «Da var det gjort.»

    «Nei,» sier Kasim. Han har lua i hånda. Han klemmer på den som på et brød. «Det er en til.»`,
    `### Døra
    På lappen står det *Rom 6*.

    Du har sett døra på hver eneste tegning av huset. Den er i midten av andre etasje, brun, mellom Amund og Kasim. De fem har gått forbi den fire ganger om dagen siden august. Den første uka lurte de på hva den var. Så sluttet de å se den. Utenfor henger det seks postkasser.

    «Dere har aldri spurt,» sier Gudveig.

    Hun låser opp. Det er et rom på ti kvadratmeter med ei seng, et skrivebord og et vindu mot havna. Det lukter stengt. «Hun heter Ylva,» sier Gudveig. «Hun begynner på skolen i januar. Hvorfor hun bytter midt i året, er hennes sak, og nå har jeg sagt det, så dere slipper å spørre.»

    Det er Synne som skjønner det først. Hun ser ikke på rommet. Hun ser mot kjøkkenet, på arket.

    De hadde laget reglene bak et slør. De hadde tenkt på alt de ikke visste om seg selv: hvem som fikk loftet, og hvem som fikk dusjen. De hadde ikke tenkt på hvem de ikke visste om.`,
    `### 4. januar
    De krangler om det hele den siste uka før jul, og de kommer ikke noen vei. Amund vil skrive en ny paragraf, så hun føler seg velkommen. «Uten å spørre henne?» sier Risten. Tobias regner på leia: Med seks blir det billigere for alle. Kasim sier at det er bra, og at det ikke er det det handler om.`,
    { tab: [["Rom", "Leie med fem", "Leie med seks"], ["1 (7 m²)", "4 080", "3 400"], ["2 (8 m²)", "4 320", "3 600"], ["3 (10 m²)", "4 800", "4 000"], ["4 (12 m²)", "5 280", "4 400"], ["5 (13 m²)", "5 520", "4 600"], ["6 (10 m²)", "–", "4 000"]], t: "Kroner i måneden. Halvparten av leia på 24 000 er delt likt, og resten etter størrelsen på rommet." },
    `Søndag 4. januar 2026 står det en jente i gangen med snø på skuldrene og en grønn koffert. Alle fem har stilt seg opp for å hilse. Det ser litt ut som et bryllup og litt som et avhør.

    Hun hilser på dem alle, og så ser hun arket. Hun går bort og leser det, hele, uten å si noe. Det tar tid. Kasim har rukket å bli stolt.

    Så legger hun fingeren på den øverste linja.

    «Vi fem som bor her,» leser hun. Hun snur seg. «Hvem er *vi*?»`,
    { f: K.hus({ lys: [6], hvem: { 1: "ball", 2: "eske", 3: "verktoy", 4: "gryte", 5: "trombone", 6: "koffert" }, aapen: true, alt: "Huset sett tvers gjennom. Alle har byttet rom, og døra i midten av andre etasje er åpnet. Rom 6 på 10 m² er det eneste det lyser i. Der står det en grønn koffert." }), t: "Søndag 4. januar 2026." },
    `### Spørsmålet under alle de andre
    Ingen hadde gjort noe galt. Hver paragraf var god, og den sjuende var den beste: *Vi spør dem det går ut over, før vi bestemmer.* De hadde skrevet den uten å spørre den ene personen den var laget for. Ikke fordi de ikke ville. De visste ikke at hun fantes, og døra hadde stått der hele tiden.

    Det samme har skjedd før, med større ark. «Vi, folket» begynner grunnloven i USA fra 1787. De som skrev det, var hvite menn, og flere av dem eide mennesker. I 1814 samlet 112 menn seg på Eidsvoll og snakket på vegne av Norge. Ingen av dem var kvinne, og ingen var fra Nord-Norge. Det ble ikke tid til å vente på dem.

    Betyr det at det de skrev, var verdiløst? Nei. Det er noe av det beste som er skrevet. Det er nettopp *fordi* det står «vi» og «alle» at noen senere kunne legge fingeren på ordet og spørre: Hvorfor ikke jeg? Kvinnene gjorde det. Arbeiderne gjorde det. Samene gjorde det. Hver gang ble løftet litt mer sant.

    I politisk teori kalles det **demosproblemet** (på engelsk *the demos problem*), etter det greske ordet for folk: Et folk kan stemme over nesten alt. Men hvem som *er* folket, må være bestemt før den første avstemningen. Det finnes ingen måte å stemme seg ut av det på. Man kan bare holde døra åpen.`,
    { eks: "Må den som kommer sist, følge regler hun aldri fikk være med på å lage? Drøft det, for Ylva og for alle andre.", los: ["*Hva handler det om?* Nesten alle regler vi lever under, er laget før vi kom. Ingen av oss har skrevet under på straffeloven.", "*Ja:* Et hus eller et land kan ikke begynne på nytt hver gang noen kommer. Reglene gjør at hun vet hva hun kan vente seg. Hun visste dessuten at det bodde folk der, og kunne ha valgt noe annet.", "*Nei:* «Du kan jo bo et annet sted» er bare et svar hvis det finnes et annet sted. Og regler laget uten henne kan ramme henne på måter ingen har tenkt på. Med seks kan § 6 ende tre mot tre. Hvem bestemmer da?", "*En gammel idé:* Thomas Jefferson skrev i 1789 at jorda tilhører de levende, og at ingen generasjon kan binde den neste. Han mente at alle lover burde falle bort etter 19 år. Han eide selv over 600 mennesker i løpet av livet. Dem spurte han ikke. En god tanke blir ikke dårlig av at den som tenkte den, sviktet den, men den blir en påminnelse.", "*Avveining:* Hun må følge reglene fra første dag, for ellers er de bare vaner. Men hun må ha like mye å si om dem i dag som de som skrev dem. Det som gjør en regel rettmessig, er ikke at du var med da den ble laget. Det er at du kan være med når den endres."] },
    `### Den åttende paragrafen
    Amund kommer med en penn før hun har fått av seg jakka. «Hva vil du endre?» sier han. Han mener det godt. Han har ment det godt siden september, og han er blitt mye flinkere til det.

    Ylva ser på pennen. «Jeg vet ikke ennå,» sier hun. «Kan jeg få bo her en uke først?»

    Så det er det de gjør. Hun bor der en uke. Hun finner ut at suppe faktisk bråker litt, og at Risten synger når hun dusjer. En kveld sitter hun og Synne på trappa til loftet, og Synne forteller henne noe hun ikke har fortalt de andre: at hun satt på brygga en natt i oktober. Det var ikke noe galt. Hun trengte bare et sted der ingen visste at hun var. Ylva sier ikke at hun forstår. Hun sier: «Er det langt dit?»

    Søndag 11. januar har de møte. Ylva har skrevet ett punkt på lista. De bruker under en halvtime. Hun vil ikke ha bort noen av paragrafene. Hun vil ha én til, og hun vil stryke ett ord.`,
    { f: ark8(), t: "Kjøleskapet 11. januar 2026." },
    `«Skal det ikke stå *seks* i stedet?» sier Tobias.

    «Nei,» sier Ylva.`,
    `### Etterpå
    Svaret fra fylkeskommunen kom i mars, på halvannen side. Fra 1. april går siste buss 22.10 på tirsdager og torsdager, som en prøveordning ut året. Sjåførene var blitt spurt. Hun med datteren på fire hadde byttet til dagruta, og en kollega ville gjerne ha kveldene.

    I mai spilte Synne solo på vårkonserten. På tredje rad satt en mann i femtiårene som hadde byttet vakt.

    Fredag 19. juni 2026 er huset tomt for esker og fullt av støv. De seks går gjennom rommene én gang til. På kjøkkenet stopper de. Arket er krøllete og har en flekk av taco i det ene hjørnet.

    «Vi må ta det ned,» sier Risten. «Det er våre regler. De nye må lage sine egne.»

    «Vi må la det henge,» sier Amund. «Ellers må de begynne på nytt med varmtvannet.»

    De ser på hverandre. Dette kunne de ha stemt over. Det ville ha blitt tre mot tre. I stedet finner Kasim en hyssing i skuffen, og Ylva finner en blyant. De knytter den fast i magneten, slik at den henger ned ved siden av den siste linja.

    Så går de ut, og denne gangen lar de alle dørene stå åpne.`,
    `### Din tur
    Nå er det bare én oppgave igjen, og den har ingen fasit. Finn fram lista du skrev i begynnelsen av boka, de fem uskrevne reglene som gjelder der du bor. Du strøk under dem du aldri hadde vært med på å bestemme. Se på dem igjen.

    **Test deg selv.** Oppgavene under henter fra hele boka.`
  ], oppg: [
    { grad: 1, sp: "**Test deg selv.** Hvilket kapittel hører ordet hjemme i, og hva betyr det? a) formålsutglidning b) fornorsking c) allmenngjort d) parlamentarisme e) sosialisering f) realvekst", svar: "a) Kapittel 3: Opplysninger brukes til noe annet enn de ble samlet inn for. b) Kapittel 4: Statens politikk for å gjøre samer og kvener til nordmenn i språk og kultur. c) Kapittel 5: En tariffavtale er gjort gjeldende for alle i bransjen. d) Kapittel 6: Regjeringen må ha støtte i, eller bli tålt av, Stortinget. e) Kapittel 2: Å lære normene i samfunnet. f) Kapittel 7: Vekst når prisstigningen er trukket fra." },
    { grad: 2, sp: "**Test deg selv.** Ylva flytter inn, og Tobias sier at det er bra, for da blir leia lavere. a) Hvor mye sparer den som bor på rom 5, i måneden og fra januar til og med juni? b) Hva er feil med å la det være hovedgrunnen til å si velkommen?", svar: "a) 5 520 − 4 600 = 920 kroner i måneden, og 6 · 920 = 5 520 kroner på et halvår. b) Da er hun velkommen så lenge hun lønner seg. Menneskeverdet er ikke avhengig av nytten. Det samme gjelder når noen forsvarer eller avviser innvandring bare med regnskap: Tallene er viktige, men de svarer ikke på hvem folk er." },
    { grad: 3, sp: "**Test deg selv.** Gudveig visste om det sjette rommet hele høsten. Var det galt av henne å ikke si det? Bruk minst to av paragrafene på arket mot henne, og gi henne ett forsvar.", svar: "Mot: § 3 (alle får se tallene): Hun holdt tilbake noe som gjaldt leia og plassen. § 7 (vi spør dem det går ut over): Verken de fem eller Ylva fikk vite om hverandre. Man kan også kalle det skjult makt, for hun avgjorde hva de skulle diskutere. Forsvar: Hun hadde ikke skjult døra, bare latt være å svare på et spørsmål ingen stilte. Hadde hun sagt det, hadde de lært om Ylva, men ikke om hvor lett det er å slutte å se en dør." },
    { grad: 4, sp: "**Test deg selv.** § 6 sier at flertallet bestemmer det som gjelder alle. Nå er de seks. Lag to ulike løsninger på hva som skjer ved tre mot tre, og drøft dem på 200–250 ord. Hvem får makt i hver av dem?", svar: "Loddtrekning: rettferdig over tid, men lar tilfeldigheten avgjøre viktige saker. Forslaget faller: Da vinner den som vil at alt skal være som før, og det kan være greit når endringer er risikable. En møteleder med dobbeltstemme: raskt, men gir én person mer makt, og da må vervet gå på omgang. Utsettelse til neste søndag: gir tid til å finne en tredje vei, men den som tjener på at ingenting skjer, kan trenere. Stortinget unngår problemet ved å ha 169 plasser, et oddetall. Et godt svar ser at uavgjort ikke er en feil i systemet. Det er en beskjed om at saken ikke er ferdig snakket." },
    { grad: 5, sp: "**Den siste oppgaven.** Velg én av de uskrevne reglene på lista di. Skriv den om til en paragraf på høyst to setninger. Skriv så en begrunnelse på 300–400 ord: hvem regelen gjelder for, hvem den koster noe, hva det beste argumentet mot den er, og hvem du måtte ha spurt før du hengte den opp. Vis den til en av dem.", svar: "Det finnes ingen fasit, men du kan prøve paragrafen mot de åtte. Har du en grunn (§ 1)? Respekterer den et nei (§ 2)? Er det noe du holder skjult (§ 3)? Er den lik for alle, og hvis ikke, har du sagt hvorfor (§ 4)? Ser den arbeidet ingen ser (§ 5)? Gjelder den virkelig alle (§ 6)? Har du spurt (§ 7)? Og kan den endres av den som kommer etter deg (§ 8)?" }
  ] }
  ],
  sam: ["Standpunkt bygger på hele året. Muntlig eksamen har en forberedelsesdel, og bare noen trekkes ut.", "Et tema er ikke et spørsmål. Lag en problemstilling som kan få et svar du ikke liker.", "Forskjellen på middels og god er sjelden hvor mye du kan, men hva du gjør med det: bruker begreper, veier argumenter og kjenner svakheten i ditt eget svar.", "Når du ikke vet: Gjenta spørsmålet, si hva du ikke vet, og tenk høyt fra det du vet.", "Ingen regel er bedre enn spørsmålet om hvem den ble laget av, og hvem som ikke var i rommet.", "Hvem som er folket, kan ikke avgjøres med en avstemning. Man kan bare holde døra åpen."],
  samf: K.fire([[["De som bor der, også", "den som kom sist"], ["Folket. Spør alltid", "hvem det er."]], [["Seks, etter hva de", "tåler"], ["Vi, og noen som", "ikke er født ennå"]], [["En samtale før en", "straff"], ["Loven, som er lik", "for alle"]], [["Ylva"], ["Se etter døra."]]])
}
]];
}
