/* KRLE 9, kapittel 5: Samisk religion, med lån nr. 5 og 6. Tegnehjelperne ligger på boka (v) i krle-9.js. Risten, saksbehandleren og turdagboka er diktet opp. */
{
BOKER["krle-9"].mer = [...(BOKER["krle-9"].mer || []), () => { const v = BOKER["krle-9"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, TING, seddel, notat, tidslinje, lys, mork } = v;
// Fire uavhengige kilder som peker på det samme
const fireKilder = () => { const l = [["Misjonæren", ["skrev det ned i", "1720-årene"], 8, 10, FA.rust], ["Stedsnavnene", ["Sieidi og Bassi", "står på kartet"], 436, 10, FA.sjo], ["Funnene", ["horn, bein og mynter", "under steinen"], 8, 168, FA.oker], ["Familiene", ["«Der gikk vi stille", "forbi», sa bestemor"], 436, 168, FA.salvie]]; return fig(640, 266, [[204, 60, 246, 106], [436, 60, 394, 106], [204, 206, 246, 164], [436, 206, 394, 164]].map(([a, b, c, d]) => L(`M${a} ${b}L${c} ${d}`, "#a99f8c", 5)).join("") + l.map(([a, t, x, y, f]) => R(x, y, 196, 88, "#fffdf8", 8, 2.4, f) + TX(x + 98, y + 26, a, { s: 18.5, v: 800, f: S }) + TL(x + 98, y + 50, t, { s: 16.5, v: 500, f: "#5c564c", lh: 21 })).join("") + E(320, 134, 100, 52, "#efe9dc", 2.6, FA.brun) + TL(320, 118, ["Folk la gaver", "ved bestemte", "steiner"], { s: 18, v: 800, f: S, lh: 21 }), { maks: 620, alt: "Fire kilder peker mot den samme påstanden, at folk la gaver ved bestemte steiner: misjonæren som skrev det ned i 1720-årene, stedsnavnene på kartet, funnene under steinen og det familiene har fortalt." }); };
return [
{ navn: "Samisk religion", f: seddel(5, () => G(0, 0, 1, TING.stein()), { av: "ingen. Jeg tok den.", dato: "6. juli 1978", naar: "så snart jeg vet hvem jeg skal spørre" }),
  laer: ["å gjøre rede for det gamle samiske verdensbildet, noaidien og tromma", "å fortelle hva misjonen og fornorskingen gjorde", "å vurdere kilder som er skrevet av noen som ville ha slutt på det de skrev om", "å fortelle hva som lever i dag, uten å la én snakke for alle"],
  inn: [
    { les: "Frids liste, tirsdag 8. september", av: "Rom 23. Til stede: alle tre", tekst: `1. **Lån nr. 5.** En stein. Grå med hvit stripe. Långiver: ingen. Aud skrev den inn i 1992, fjorten år etter at hun tok den.

2. **Lån nr. 6.** Ei sølvkule med små ringer, i et vevd bånd. Lånt av Risten, mor til en elev, 8. februar 1993. «Skal leveres tilbake når det kommer et barn.»

3. **Hvem eier dem?** Kula: Risten. Hun er flyttet hjem til Karasjok. Hun svarte på første ring. Steinen: Det er det som er problemet.

4. **Vedtak.** Vi tar steinen først. Ronja ville legge den tilbake der den lå. «Hvor da?» sa Kacper. «Finnmark», sa Ronja.` },
    `Finnmark er større enn Danmark. Det sto heldigvis litt mer i boka. Aud hadde vært på fottur i juli 1978 og funnet en stor, enslig stein ved et vann. Rundt den lå det småstein, reinhorn og noen gamle mynter. Hun tok med seg en av de små steinene, for den var pen.

    Først mange år senere leste hun om hva slags sted det kunne ha vært.`
  ],
  del: [
  { navn: "Et landskap fullt av noen", km: "KM14614", inn: [
    `Samene er et **urfolk**. De bodde i området sitt før statsgrensene ble trukket opp, og har egne språk og tradisjoner. Området heter **Sápmi** og ligger i fire land. Fra Engerdal i sør til Kolahalvøya i øst er det langt, og skikker og navn varierte. Når det står «samene mente» i en bok, bør du derfor alltid tenke: Hvilke samer, hvor og når?`,
    { f: F.kart("europa", { utsnitt: [61, 6, 71.5, 40], farg: { NO: "bla", SE: "gul", FI: "turkis", RU: "rosa" }, tekst: [["Norge", 63.9, 10.6, "ink"], ["Sverige", 64.2, 17, "ink"], ["Finland", 64, 27, "ink"], ["Russland", 65.6, 35.5, "ink"], ["Sápmi", 68.7, 23.5, "rod", 17]], maks: 520, alt: "Kart over nordlige deler av Norge, Sverige, Finland og Russland, der Sápmi ligger" }), t: "Sápmi strekker seg over fire land. I dag snakkes flere samiske språk, blant annet nordsamisk, lulesamisk og sørsamisk." },
    `Før kristendommen hadde samene sin egen religion. Den hadde ingen hellig bok, ingen stifter og ikke noe navn. Den var en del av måten å leve på, og ble båret videre i fortellinger, steder, handlinger og sang.

    ### Krefter med navn
    I dette verdensbildet var naturen ikke bare *noe*. Den var full av *noen*. Sola het **Beaivi** og ga lys og liv. **Horagállis** rådde over tordenen og **Bieggolmmái** over vinden. Den som skulle på fjellet, hadde god grunn til å stå på god fot med begge.

    Også inne i gammen bodde det noen. Stammoren **Máttaráhkká** hadde ifølge kildene tre døtre som fulgte menneskene fra før de ble født. Sáráhkká holdt til ved ildstedet og hjalp til ved fødsler. Uksáhkká passet på ved døra. Hjemmet var altså et hellig sted, og mye av religionen foregikk der, ikke i et eget hus man gikk til én gang i uka.

    Når naturen oppleves som full av ånder og krefter, kaller forskere det **animisme**. Ordet er nyttig, men det er laget av folk som så på *utenfra*.

    ### Stedene
    En **sieidi** er et hellig sted, ofte en stein eller et fjell som skiller seg ut. Der la folk gaver: horn, fisk, mynter eller fett som ble smurt på steinen. De ba om noe eller takket for det de hadde fått. Skikken bygde på gjensidighet: Du tar ikke fisk opp av et vann år etter år uten å gi noe tilbake.`,
    { f: F.bilde("sieidi", { navn: true, anim: false }), t: "En sieidi. Slik omtrent beskrev Aud stedet i låneboka, bortsett fra at hun ikke visste hva hun så på." },
    { feil: "Mange tror at folk tilba selve steinen, omtrent som en gudestatue.", rett: "Det var misjonærene som skrev det slik. Andre kilder tyder på at steinen var et *møtested*: Der kunne man få kontakt med kreftene som rådde over dyr, fisk og vær. Det ligner det du leste om *murti* i kapittel 1." },
    `### Hvem spør man om en stein?
    Kacper ringte Sametinget. Det er samenes folkevalgte organ i Norge, og det har ansvaret for samiske kulturminner. Han ble satt over to ganger og havnet hos en saksbehandler som ikke lo.

    Samiske kulturminner fra 1917 eller eldre er automatisk fredet. Det betyr at ingen trenger å bestemme det for hvert sted. En offerplass er fredet også når det ikke står noe skilt der, og også når turisten ikke vet det. I 1978 var det en annen lov, men også da var det mange som kunne ha spurt.

    «Hva gjør vi?» sa Kacper.

    «Ingenting», sa saksbehandleren. «Det er en god begynnelse. Ikke vask den og ikke reis nordover med den. Skriv ned alt dere vet. Så spør vi dem som kjenner området.»

    «Hva om det bare er en stein?»

    «Da har dere tatt godt vare på en stein», sa saksbehandleren.`
  ], oppg: [
    { grad: 1, sp: "Hvem eller hva er dette? a) Beaivi b) Bieggolmmái c) Horagállis d) sieidi", svar: "a) sola b) den som rår over vinden c) den som rår over tordenen d) et hellig sted, ofte en stein eller et fjell der folk la gaver" },
    { grad: 2, sp: "Forklar *animisme* med egne ord, og finn et eksempel på det i teksten.", svar: "Å oppleve naturen som full av ånder og krefter. For eksempel at noen råder over vinden, eller at man gir en gave ved et vann for å få god fiskelykke." },
    { grad: 3, sp: "Hva mener teksten med at naturen «ikke bare var *noe*, men full av *noen*»? Hvilken forskjell gjør det for hvordan man oppfører seg?", svar: "Naturen ble opplevd som full av levende krefter man hadde et forhold til, ikke bare ting man kunne bruke. Et forhold har regler: Man spør, takker og tar ikke mer enn man kan svare for. Mot en ting har man ingen slike plikter." },
    { grad: 4, sp: "Ronja vil legge steinen tilbake med en gang. Saksbehandleren vil vente. Gi en god grunn for hvert av standpunktene.", svar: "Ronja: Den er tatt med urett, og det er riktig å rette opp en feil så raskt som mulig. Saksbehandleren: De vet ikke nøyaktig hvor den lå, og kan gjøre en ny skade ved å gjette. Det er også de som har tilknytning til stedet, som bør få si hva som er riktig, ikke den som tok den." },
    { grad: 5, sp: "Aud skrev «Jeg tok den» i 1992, selv om ingen hadde oppdaget det. Skriv det hun kan ha tenkt den dagen, i 6–8 setninger. Få med både hva hun visste i 1978, og hva hun visste nå.", svar: "Et godt svar viser at hun ikke mente noe vondt, men at det ikke er det samme som at ingen skade er gjort. For eksempel: «Jeg visste det ikke. Det er sant, og det hjelper ingen. Jeg så at steinene lå der noen hadde lagt dem, og jeg tok likevel den peneste. I dag leste jeg hva horn og mynter ved en stein kan bety. Jeg kunne ha kastet den i hagen, og ingen ville fått vite det. I stedet gir jeg den nummer 5.»" }
  ] },

  { navn: "Tromma på bordet i Vadsø", km: "KM14614 KM14617", inn: [
    `En dag i februar 1692 satt en gammel mann i retten i Vadsø med en tromme foran seg. Han het **Anders Poulsen**, var same og var tiltalt for trolldom. Dommerne ville vite hva han brukte tromma til. Så forklarte han den, tegn for tegn.

    Det er en av de viktigste kildene vi har. Nesten alt annet vi vet om trommene, er fortalt av folk som aldri hadde brukt en.

    ### Noaidien
    **Noaidien** var den som kunne reise mellom verdenene og snakke med åndene. Folk oppsøkte noaidien når noen var syke, når dyr var borte, eller når de måtte ta et vanskelig valg. Tromma var et av redskapene. Når man slo på den, flyttet en ring eller et stykke horn, **viseren**, seg over tegnene på skinnet, og det kunne tydes. Også vanlige familier kunne ha en tromme.`,
    { f: F.bilde("runebomme", { navn: true, anim: false }), t: "En samisk tromme. Tegningen er laget etter mønster fra flere bevarte trommer, ikke fra én bestemt." },
    `### Hva kaller vi den?
    «Runebomme» er det norske ordet mange kjenner. Men tegnene er ikke runer. Navnet ble brukt av folk som mente at tromma var trolldom. Samene har egne ord:`,
    { tab: [["", "Nordsamisk", "Lulesamisk", "Sørsamisk"], ["Tromma", "goavddis", "goabdes", "gievrie"], ["Joiken", "luohti", "vuolle", "vuelie"], ["Noaidien", "noaidi", "noajdde", "nåejtie"]], t: "Tre språk, tre sett med ord. Skriv *tromme* når du er i tvil." },
    `Mange samiske forskere er også kritiske til å kalle noaidien «sjaman». Det ordet er lånt fra Sibir og får lett alle tradisjoner til å se like ut.

    ### Hva Anders Poulsen sa
    Det var 25 tegn på tromma. Fem av dem forklarte han med naturen: storm, torden, villrein, sol og måne. Resten forklarte han med kristne ord, som treenigheten, kirka og djevelen. Han sa at han brukte tromma til å hjelpe folk som var i nød.

    Hva skal man tro om det? Noen lesere har ment at han var kristen på sin egen måte og hadde satt de to tradisjonene sammen. Andre har pekt på at han sto for en domstol som kunne dømme ham til døden, og at det da er klokt å legge vekt på Gud og kirka. Begge deler kan være sant samtidig. Vi får aldri vite hvordan det hadde gått. Dagen etter rettsmøtet ble Anders Poulsen drept av en tjener hos amtmannen, en mann som retten mente ikke var tilregnelig. Noen dom over Poulsen falt aldri.

    ### Misjonen
    Fra 1716 ledet presten **Thomas von Westen** misjonen blant samene. Året etter åpnet han *Seminarium Scholasticum* i Trondheim, en skole for misjonærer. Trommer ble samlet inn eller ødelagt, i hundrevis. Mange av dem ble sendt til København og brant opp der i den store bybrannen i 1728. Mellom 70 og 80 gamle trommer er bevart i dag, de fleste på museer langt fra Sápmi.`,
    { f: tidslinje([["1692", "Rettssak|i Vadsø", 0], ["1716", "Misjonen under|von Westen begynner", .16], ["1840-årene", "Læstadius'|vekkelse", .46], ["1997", "Kong Harald|beklager", .74], ["2023", "Kommisjonens|rapport", 1]], { alt: "Tidslinje: 1692 rettssak i Vadsø, 1716 misjonen under von Westen begynner, 1840-årene Læstadius' vekkelse, 1997 kong Harald beklager, 2023 rapporten fra Sannhets- og forsoningskommisjonen." }), t: "Tre hundre år på én linje. De siste to punktene hører til neste delkapittel." },
    `### Tromma som kom hjem
    Tromma til Anders Poulsen ble også sendt til Danmark. I 1979 ble den *lånt ut* til museet i Karasjok. Der sto den i over førti år, på lån, i hjemlandet til folket den ble tatt fra. I januar 2022 ble eieren endelig det samiske museet selv.

    Frid leste det høyt to ganger. «De måtte *låne* den», sa hun.

    Året etter kom en sørsamisk tromme hjem fra et museum i Meiningen i Tyskland. Den heter **Freavnantjahke gievrie** og er nå på museet Saemien Sijte i Snåsa. Direktører og museumsfolk har diskutert slike saker lenge. Den ene siden har sagt at museene har reddet trommene fra å gå tapt, og at mange kan se dem der. Den andre siden har spurt hvem de ble reddet *fra*.`
  ], oppg: [
    { grad: 1, sp: "Hvorfor er ordet *runebomme* misvisende? Hva heter tromma på nordsamisk og på sørsamisk?", svar: "Tegnene på tromma er ikke runer, og ordet ble brukt av folk som mente at tromma var trolldom. Nordsamisk: goavddis. Sørsamisk: gievrie." },
    { grad: 2, sp: "Hva var oppgavene til en noaidi? Hva ble tromma brukt til?", svar: "Noaidien kunne reise mellom verdenene og snakke med åndene, og hjalp folk når noen var syke, når dyr var borte eller ved vanskelige valg. Når man slo på tromma, flyttet viseren seg over tegnene, og det kunne tydes." },
    { grad: 3, sp: "Hvorfor er protokollen fra saken mot Anders Poulsen en verdifull kilde? Hvorfor må den likevel leses med forsiktighet?", svar: "Den er verdifull fordi en som selv brukte tromma, forklarer den. Men han var tiltalt og kunne bli dømt til døden, så han kan ha valgt ordene sine for å redde seg. Ordene er dessuten skrevet ned av retten, kanskje etter oversettelse, og ikke av ham selv." },
    { grad: 4, sp: "«Hvis museene i København og Tyskland ikke hadde tatt vare på trommene, hadde ingen av dem funnes.» Hva er sterkt og svakt ved dette argumentet?", svar: "Sterkt: Gamle gjenstander av tre og skinn går lett tapt, og museene har stelt dem godt. Svakt: Trommene var i fare først og fremst fordi noen tok dem og ødela dem. Og selv om et museum har tatt vare på noe, følger det ikke at det har rett til å beholde det når eierne spør etter det." },
    { grad: 5, sp: "Du er dommer i en tenkt sak i dag: Et museum har kjøpt en tromme lovlig i 1890 av en som hadde kjøpt den av en annen. En samisk forening vil ha den tilbake. Skriv dommen: hvem får medhold, hva er de to viktigste grunnene, og hva får den andre parten?", svar: "For eksempel: «Foreningen får tromma. Kjøpet i 1890 var lovlig, men tromma var opprinnelig tatt med tvang, og en urett blir ikke borte av å bli solgt. For det andre betyr den mer for dem den hører til hos. Museet får en kopi, navnet sitt på skiltet og rett til å låne den til en utstilling, hvis foreningen vil.» Man kan også gi museet medhold. Da må man forklare hvorfor tid eller tillit til lovlige kjøp veier tyngst." }
  ] },

  { navn: "Det som ble skrevet ned, og det som ble fortalt videre", ferd: ["kr9-samisk"], antall: [1, 2, 2, 1, 2], km: "KM14614 KM14617", inn: [
    { f: seddel(6, () => G(2, 0, 1, TING.kule()), { av: "Risten", dato: "8. februar 1993", naar: "når det kommer et barn", alt: "Låneseddel nummer 6: en sølvkule i et vevd bånd. Lånt av Risten 8. februar 1993. Skal leveres tilbake når det kommer et barn." }), t: "Samefolkets dag ble markert for første gang lørdag 6. februar 1993. Mandagen etter tok Risten med kula til 8C for å fortelle." },
    `«Den hang i komsa til moren min, og til meg, og til sønnen min», sa Risten på telefonen. En **komse** er en samisk barnevugge til å bære med seg. Kula klirrer når den rører på seg, så barnet har noe å se på og høre på. Etter gammel tradisjon skal sølvet også verne barnet mot de underjordiske, så de ikke bytter det ut med et av sine egne.

    «Tror du på det?» spurte Kacper.

    «Jeg ville ikke lagt en unge i en komse uten», sa Risten. «Det er ikke det samme spørsmålet.»

    ### Hvem hadde pennen?
    De fleste gamle, skriftlige kildene til samisk religion er skrevet av misjonærer. De var ofte lærde og nøyaktige folk, og de var på plass. Men de hadde ett mål: at det de beskrev, skulle ta slutt.`,
    { f: F.kilde("De dyrker steiner og fjell som om de var guder, og tromma er et redskap fra djevelen. Vi tok med oss fire stykker, for at de skal slippe fri fra mørket.", { slag: "Laget for øving", tittel: "Brev fra en misjonær", naar: "slik en misjonær kunne ha skrevet i 1720-årene" }) },
    { eks: "Hva kan du bruke brevet fra misjonæren til?", los: ["**Hvem, og hvorfor?** En misjonær som skriver til sine egne. Han vil vise at arbeidet er nødvendig og går framover.", "**Det han ser:** Folk gjør noe ved steiner og fjell, og de har trommer. Han tok fire. Dette er handlinger, og han hadde liten grunn til å dikte dem opp.", "**Det han mener:** «som om de var guder», «djevelen», «mørket». Det forteller oss om *ham*, ikke om samene.", "**Svar:** Brevet er en god kilde til at det fantes trommer og hellige steder, og en svært god kilde til hva misjonærer tenkte. Hva samene selv mente, må vi finne andre steder."] },
    `Slikt arbeid heter **kildekritikk**. Forskerne ser etter andre kilder som ikke har hørt på hverandre: trommene selv, stedsnavn, joik, ting i jorda og det familier har fortalt videre. Når de peker samme vei, står vi tryggere.`,
    { f: fireKilder(), t: "Fire kilder med hver sin svakhet. Sammen er de sterkere enn den beste av dem alene. På nordsamisk betyr *bassi* hellig." },
    `### Da skolen ville gjøre alle like
    Fra omkring 1850 og langt ut på 1900-tallet drev staten **fornorsking**. Samiske og kvenske barn skulle bli norske, og skolen var redskapet. Mange fikk ikke bruke språket sitt i timene, og mange bodde på internat langt hjemmefra. Religion var en del av dette, men ikke på en enkel måte.

    Presten **Lars Levi Læstadius** hadde selv samisk bakgrunn og startet en kristen vekkelse i 1840-årene. I forsamlingene hans ble det talt samisk og finsk, også i de årene da skolen forbød det. Samtidig så mange læstadianere på **joiken**, den samiske sangtradisjonen, som synd, fordi den hørte sammen med den gamle religionen og med drikking. Kirka tok altså vare på språket med den ene hånda og la bort joiken med den andre.

    I 1997 beklaget kong Harald det staten hadde gjort. I 2023 leverte Sannhets- og forsoningskommisjonen sin rapport til Stortinget, og 12. november 2024 vedtok Stortinget en beklagelse til samer, kvener/norskfinner og skogfinner.

    ### I dag
    Hva tror samer nå? Det samme som alle andre folk: ulikt. Mange er kristne, en god del i den læstadianske tradisjonen. Mange er ikke religiøse. Noen henter fram eldre tradisjoner, lager trommer eller går til en sieidi. Joik høres i noen kirker, men da det ble diskutert i Kautokeino i 2013 og 2014, var samer selv uenige. For noen er joiken hjertespråket. For andre hører den ikke hjemme i et kirkerom.

    En som joiker, sier gjerne at man ikke joiker *om* en person. Man *joiker personen*. Mange har sin egen joik fra de er små, og så lenge noen joiker den, er man på en måte der.`,
    { les: "Kvittering nr. 5 og 6", av: "Skrevet i låneboka", tekst: `**Stein, 640 gram.** Ikke levert. Sametinget undersøker. Vi har pakket den i et håndkle og skrevet «Ikke rør» på. Så skrev Ronja «Dette gjelder oss også» under.

    **Komsekule.** Ikke levert *ennå*. Risten skal bli farmor for første gang om en uke eller to. Hun vil ikke ha kula i posten. Sønnen hennes henter den når barnet er født. Frid sjekker telefonen hvert kvarter.

    *Hvem har vi glemt å spørre?* Risten kom på noe Aud hadde sagt i 1993: at hun bare hadde lånt ting fra folk som levde. «Jeg syntes det var rart å si», sa Risten. Kacper har en teori om nr. 12. «1,40 meter. 31 kilo. Det er en tiåring. Hun har lånt et *barn*.» Ronja viste ham linja «62 kg. Rekord.» og den neste, «9 kg». Teorien er lagt bort inntil videre.` }
  ], oppg: [
    { grad: 3, sp: "Risten svarer «Det er ikke det samme spørsmålet». Hva mener hun? Bruk minst to av dimensjonene *lære*, *ritual*, *fellesskap* og *ting*.", svar: "Kacper spør om læren: Tror hun at underjordiske finnes? Hun svarer om ritualet, tingen og fellesskapet: Kula har fulgt familien i flere slektsledd, og det å henge den i komsa er noe man gjør for å vise omsorg og høre sammen. Man kan gjøre det uten å ha bestemt seg for hva man tror." },
    { grad: 4, sp: "Kristendommen var *både* et redskap for makt og et sted der samisk språk overlevde. Forklar hvordan begge deler kan være sant, og hvorfor det er viktig å ta med begge.", svar: "Misjonen tok trommer og bekjempet religionen, og kirke og skole var med på fornorskingen. Samtidig ble det i læstadianske forsamlinger talt samisk da skolen forbød det, og mange samer gjorde troen til sin egen. Tar man bare med det ene, blir samene enten bare ofre, eller så blir uretten borte." },
    { grad: 5, sp: "Skriv om misjonærbrevet til en nøytral beskrivelse på 3–4 setninger. Du kan bare bruke det misjonæren *så*, og du må si hva vi ikke vet. Sett så strek under alle ordene i brevet som du måtte kaste.", svar: "For eksempel: «I 1720-årene beskrev en misjonær at samer i området brukte bestemte steiner og fjell i religionen sin, og at noen hadde trommer. Misjonærene tok fire av trommene. Brevet sier ikke hva folk selv mente at steinene var, eller om de ga fra seg trommene frivillig.» Ord som må bort: dyrker, som om de var guder, redskap fra djevelen, slippe fri, mørket." }
  ] },

  { navn: "Test deg selv", inn: [
    `Det femte løse arket er en side fra en turdagbok. Den er skrevet med blå penn i 1978. Fjorten år senere har den samme personen rettet den med rødt, slik hun rettet elevene sine.`,
    { les: "Løst ark 5: fra Auds turdagbok, 6. juli 1978", av: "Rettelsene i kursiv er fra november 1992", tekst: `Strålende vær. Gikk elleve kilometer. *Greit.*

    Ved det tredje vannet fant jeg en artig steinhaug. *Fant? Den var ikke mistet. Haug? Den var bygd.*

    Den lå midt i ødemarka, på et sted der ingen har vært. *Det lå mynter der. Hvem trodde jeg hadde lagt dem? Reinen?*

    Det var horn og gammelt rusk rundt. *Gaver.*

    Vi hadde en fin rast der og kokte pølser. *Som å steke pølser på et alter. Vi visste det ikke. Vi lurte heller ikke.*

    Tok med en liten, stripete stein til klassen, så de kan få se litt av Finnmark. *Tok den. Ja. Det er det eneste ordet på hele siden som er helt riktig.*

    Under står det med rødt: *Karakter: 2. Ser godt, men spør ikke. Bør lese mer om hvem som bor der hun går tur.*` },
    `Legg merke til at *fakta* nesten ikke er endret. Vannet, hornene, myntene og steinen er de samme i 1978 og 1992. Det som er rettet, er **ordene** hun valgte og **spørsmålene** hun lot være å stille. Det er en sterk øvelse, og den virker på alle slags tekster.

    ### Tre ord å se etter
    Når du leser eller skriver om andres religion, særlig om folk som har mistet mye, er det noen ord som ofte lurer seg inn.

    **Fortid.** «Samene *trodde* at naturen var levende.» Da høres det ut som noe som er over. Skriv når og hvem: «På 1600-tallet beskrev flere kilder …» eller «Noen samer *bruker* i dag …».

    **Funnet.** Ting blir «funnet», land blir «oppdaget», og fjell er «ukjente». Spør: ukjent for hvem?

    **Overtro.** Ordet betyr egentlig bare «tro jeg ikke deler». Det er vanskelig å bruke det uten at det blir en dom. Skriv heller hva folk gjorde, og hva de mente med det.

    ### Aud som kilde
    Turdagboka er selv en kilde, og kan leses på samme måte som brevet fra misjonæren. Aud i 1978 er til å stole på når hun sier at det lå horn og mynter ved det tredje vannet. Hun er ikke til å stole på når hun sier at ingen hadde vært der. Den ene setningen er noe hun så. Den andre er noe hun tok for gitt.

    Det som gjør siden uvanlig, er at vi får se den samme personen to ganger. De færreste kilder har en rød penn med seg. Da må leseren ha den. Når du leser på nettet, er det du som må huske å ta den med.

    Det går an å være for forsiktig også. Den som er så redd for å si noe galt at hen bare skriver «samene hadde en spennende kultur», har ikke sagt noe som helst. Bruk navn, årstall, steder og kilder. Presise ord er en måte å vise respekt på.`,
    { f: fig(640, 172, [["«Samene trodde at", "steiner var guder.»", 8, FA.rust, "Hvem? Når? Hvem sier det?"], ["«Folk la gaver ved en", "sieidi, viser funnene.»", 330, FA.salvie, "Handling, sted og kilde"]].map(([a, b, x, f, u]) => R(x, 6, 302, 112, "#fffdf8", 8, 2.6, f) + TL(x + 151, 52, [a, b], { s: 20, v: 700, f: S, lh: 27 }) + TX(x + 151, 148, u, { s: 18, v: 700, f: SVAK })).join(""), { maks: 600, alt: "To setninger ved siden av hverandre. Samene trodde at steiner var guder: Hvem, når og hvem sier det? Folk la gaver ved en sieidi, viser funnene: handling, sted og kilde." }), t: "Den samme kunnskapen, skrevet på to måter" }
  ], oppg: [
    { grad: 1, sp: "Rett eller galt? a) Sápmi ligger i fire land. b) Tegnene på tromma er runer. c) Samiske kulturminner fra 1917 eller eldre er automatisk fredet. d) Samisk religion har en hellig bok.", svar: "a) rett b) galt c) rett d) galt" },
    { grad: 2, sp: "Sett i riktig rekkefølge: *Stortingets beklagelse til samer, kvener og skogfinner*, *rettssaken mot Anders Poulsen*, *Læstadius' vekkelse*, *von Westens misjon*.", svar: "Rettssaken (1692), von Westens misjon (fra 1716), Læstadius' vekkelse (1840-årene), Stortingets beklagelse (2024)." },
    { grad: 3, sp: "Velg to av Auds rettelser. Forklar hva som var galt med ordet hun brukte først.", svar: "For eksempel: «fant» får det til å høres ut som om ingen eide det. «Ødemark, der ingen har vært» gjør dem som la myntene der, usynlige. «Rusk» er en dom over noe hun ikke forsto. «Haug» skjuler at noen hadde bygd stedet." },
    { grad: 4, sp: "Er det rettferdig av Aud å gi seg selv karakteren 2 for noe hun ikke visste? Drøft forskjellen på *å ikke vite* og *å ikke lure*.", svar: "Hun kan ikke klandres for å mangle kunnskap ingen hadde gitt henne. Men hun så myntene og hornene, og det burde ha fått henne til å spørre. Å ikke lure er noe man kan gjøre noe med. Man kan også mene at hun er for streng, fordi skolen i 1978 nesten ikke fortalte om samisk religion." },
    { grad: 4, sp: "Sammenlign en sieidi med et husalter hos Nila (kapittel 1). Finn to likheter og én viktig forskjell.", svar: "Likheter: Begge er steder der mennesker møter noe større, og begge steder gir man gaver. Forskjell: Husalteret er laget av mennesker og kan flyttes, mens sieidien er et bestemt sted i landskapet. En annen forskjell er at den gamle samiske religionen ble forbudt og forfulgt i Norge." },
    { grad: 5, sp: "Finn en kort tekst om samisk religion på nettet eller i en eldre bok, og rett den med «rød penn» slik Aud gjorde. Skriv en ny versjon av minst tre setninger, og forklar hva du endret. Husk å si hvor teksten er hentet fra.", svar: "Et godt svar endrer ikke fakta uten kilde, men bytter ut dømmende eller upresise ord, sier hvem og når det gjelder, og skiller mellom det en kilde så, og det den mente. Forklaringen skal vise hvorfor det nye ordet er mer presist, ikke bare penere." }
  ] }
  ],
  samf: v.hylle(5),
  sam: ["Samene er et **urfolk** i **Sápmi**, som ligger i fire land. Skikker og navn varierte fra område til område.", "I den gamle religionen var naturen full av krefter: **Beaivi** (sola), **Horagállis** (tordenen), **Bieggolmmái** (vinden) og **Máttaráhkká** med døtrene.", "En **sieidi** er et hellig sted der folk la gaver. Samiske kulturminner fra 1917 eller eldre er automatisk fredet.", "**Noaidien** kunne reise mellom verdenene. Tromma heter **goavddis** på nordsamisk og **gievrie** på sørsamisk.", "I 1692 måtte **Anders Poulsen** forklare tromma si i retten. Fra 1716 ledet **Thomas von Westen** misjonen, og hundrevis av trommer ble tatt eller ødelagt.", "**Fornorskingen** varte fra omkring 1850 og langt ut på 1900-tallet. Stortinget vedtok en beklagelse i 2024.", "**Kildekritikk:** Skill mellom det misjonærene *så*, og det de *mente*, og se etter kilder som ikke har hørt på hverandre.", "I dag er samer like ulike som andre i synet på tro. Trommer kommer hjem, og sieidier blir vernet."] }
]; }];
}
