/* Spansk 9, kapittel 7: lørdag. Strategier for å lytte, samtale, snakke, lese og skrive. */
BOKER["spansk-9"].mer = [...(BOKER["spansk-9"].mer || []), () => {
  const { ut, gloser, skjema, boy, Sam, D, lapp, lista, O, W, Les, Feil, Regel, Tenk, Snakk, Visste, Eks, B } = BOKER["spansk-9"].verktoy();
  const melodi = () => F.svg(600, 210, [[20, "¿Vienes mañana?", "M40 96C90 100 130 92 170 74S235 46 262 34"], [310, "¿Dónde vives?", "M330 40C380 38 420 52 460 72S520 98 552 102"]].map(([x, t, d], i) => `<rect x="${x}" y="10" width="270" height="190" rx="8" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/><path d="${d}" fill="none" stroke="${i ? "#3f7fae" : "#d9622b"}" stroke-width="7" stroke-linecap="round"/><text x="${x + 135}" y="146" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor">${t}</text><text x="${x + 135}" y="178" text-anchor="middle" font-size="18" fill="currentColor">${i ? "med spørreord: ned" : "uten spørreord: opp"}</text>`).join(""), { alt: "Melodien i et spørsmål: uten spørreord går den opp til slutt, med spørreord går den ned", maks: 600 });
  return ut([{
    navn: "Sábado: å få det sagt", laer: ["å forstå mer av det du hører, uten å forstå alt", "å holde en samtale i gang når du mangler ord", "å snakke tydelig og øve på uttalen alene", "å lese en tekst med ukjente ord", "å bygge ut og rette dine egne tekster"],
    inn: [Les("Sábado 27 de febrero, 10.45", "En fotballbane i utkanten av Triana. 16 grader, sol.", `Lucía spiller høyreback og roper mer enn alle de andre til sammen. Jonas og Amina står på sidelinjen med hver sin kopp varm sjokolade. Den er så tykk at skjeen blir stående.

Telefonen til Jonas ligger i jakka, og jakka ligger på benken. På benken sitter Hugo.

Klokka kvart på elleve ringer det. Hugo ser på telefonen. Han ser på banen. Han gjør det han alltid gjør når en telefon ringer: Han tar den.

Etterpå, når kampen er slutt og laget til Lucía har tapt 3–2, kommer han på det.

– Forresten, sier Hugo. – Ei dame ringte.`),
      Sam([["Lucía", "¿Una señora? ¿Qué dice?"], ["Hugo", "No sé. Habla raro. Dice «vos» y «valija»."], ["Lucía", "¿Y qué más?"], ["Hugo", "Mañana es su último día. Está en la plaza hasta la una. Después sale su tren."]], ["Ei dame? Hva sier hun?", "Vet ikke. Hun snakker rart. Hun sier «vos» og «valija».", "Og hva mer?", "I morgen er den siste dagen hennes. Hun er på plassen til klokka ett. Etterpå går toget hennes."]),
      `Lucía setter seg på huk foran broren sin, slik man gjør med vitner på film.`,
      Sam([["Lucía", "¿En qué plaza?"], ["Hugo", "En la plaza. En el banco, dice."], ["Lucía", "¿No preguntas en qué plaza?"], ["Hugo", "Tengo once años."]], ["På hvilken plass?", "På plassen. På el banco, sier hun.", "Spør du ikke hvilken plass?", "Jeg er elleve år."]),
      Tenk("Hun ringte fra telefonen på Bar El Pato, og baren er stengt på søndager. Hvorfor er samtalen likevel mye verdt? Skriv de tre viktigste opplysningene.", "De vet at hun er på en plass i morgen, at hun er der til klokka ett, og at det er noe som heter <el banco> der. Og de vet at det er siste sjanse.")],
    del: [
      { navn: "Lytte", ferd: ["es9-lytt"], km: "KM12609 KM12615", antall: 0, inn: [
        `Hugo hørte alt og forstod det viktigste. Det han gjorde galt, var å ikke spørre. Å lytte på et fremmed språk er likt: Du trenger ikke hvert ord, men du må vite hva du mangler.

### Hvorfor det høres så fort ut

Spansk har mange korte stavelser, og ordene henger sammen. Slutter ett ord på vokal og begynner det neste på vokal, glir de over i hverandre: <¿Qué vas a hacer?> høres ut som «kebasather». Det er ikke ett ord, og du er ikke treg. Øret må bare lære hvor sømmene er.`,
        { tab: [["Skrevet", "Slik kan det høres ut"], ["<¿Qué vas a hacer?>", "kebasather"], ["<Voy a hablar.>", "boyablar"], ["<¿Cómo estás?>", "komoestas"], ["<Está en el armario.>", "estáenelarmario"], ["<los amigos>", "losamigos"]], t: "Les venstre side høyt, først med pauser og så uten." },
        `### Før, under og etter

**Før** du lytter: Les spørsmålet, og avgjør hva slags svar det er. <¿Cuándo?> gir et klokkeslett eller en dag, <¿dónde?> et sted, <¿cuánto?> et tall. Da kan du la resten passere.

**Mens** du lytter: Stopp aldri ved ordet du ikke kjenner. Mens du grubler på det, går tre andre forbi. Skriv ned tall og navn med en gang, for de er vanskeligst å huske.

**Etterpå:** Si med egne ord hva du har forstått. Hør så en gang til. Første gang finner du temaet. Andre gang finner du svaret.`,
        Regel("Tre ting som røper mye", `- **Verbet:** Endelsen sier hvem.
- **Tida:** <hoy, mañana, después, antes>.
- **Vendepunktet:** Etter <pero> kommer nesten alltid det viktigste.`),
        `### Ord som likner

Noen lyder skiller ord fra hverandre, og de må du trene på. Kort <r> eller lang <rr>, <s> eller <t>, <a> eller <o>.`,
        { tab: [["Dette", "eller dette"], ["<pero> men", "<perro> hund"], ["<caro> dyr", "<carro> bil (Latin-Amerika)"], ["<hambre> sult", "<hombre> mann"], ["<sesenta> 60", "<setenta> 70"], ["<dos> to", "<doce> tolv"], ["<nueve> ni", "<nuevo> ny"], ["<cuento> jeg teller", "<cuánto> hvor mye"]], t: "Bare en lyd eller to skiller dem. La noen lese opp det ene, og pek." },
        `### Spansk fra forskjellige steder

I Latin-Amerika og deler av Sør-Spania er det ingen th-lyd: <gracias> uttales med s. I Andalucía faller s-en ofte bort på slutten av ord. I Buenos Aires høres <ll> og <y> ut omtrent som «sj», så <calle> blir «kasje». Mange der sier <vos> i stedet for <tú>. Alt dette er vanlig spansk. Etter noen minutter venner øret seg til det.`,
        Eks("Du hører: «El tren de las diez y veinte no sale del andén cuatro, pero sale a la misma hora del andén catorce.» Hva må du gjøre?", "Spørsmålet ditt er *hvor* og *når*. Lytt etter tall.", "Første del har <no>: Det er **ikke** perrong 4.", "Etter <pero> kommer det viktige: perrong 14.", "<A la misma hora>: samme tid, altså 10.20. Gå til perrong 14."),
        Feil("Mange tror at de må forstå hvert ord for å ha forstått en beskjed.", "Du forstår sjelden hvert ord på norsk heller, for eksempel på en jernbanestasjon. Forstår du verbet, tallet og stedet, har du beskjeden."),
        Snakk("Den ene leser opp fem telefonnumre, klokkeslett eller priser i vanlig fart. Den andre skriver. Kontroller, og les så opp igjen bare dem som ble feil. Alene: Les dem inn på mobilen i dag, og skriv dem ned i morgen."),
        Tenk("Kelneren hørte <sesenta> da Jonas sa <setenta>. Nevn to ting Jonas kunne ha gjort, og to ting kelneren kunne ha gjort.", "Jonas kunne ha sagt <siete, cero> eller skrevet det selv. Kelneren kunne ha gjentatt tallet eller spurt <¿Sesenta o setenta?>")
      ], oppg: [
        O(1, "Be noen lese ett ord fra hvert par for deg, eller les dem inn på mobilen og hør på dem i morgen: <pero/perro, dos/doce, hambre/hombre, sesenta/setenta>. Skriv ordet du hører.", "Sammenlign med det som ble lest. Bommer du på samme par to ganger, så øv på å si det selv."),
        O(2, "Hva lytter du etter? a) <¿Cuánto cuesta?> b) <¿A qué hora empieza?> c) <¿Dónde quedamos?> d) <¿Por qué no viene?>", "a) et tall og en valuta b) et klokkeslett c) et sted d) <porque>, og det som kommer etter"),
        O(3, "Be noen lese beskjeden i fasiten to ganger mens du har boka lukket. Finn ut: a) Hvem ringer? b) Når møtes de? c) Hva skal du ta med?", "Beskjeden: <Hola, soy Nerea. Mañana no quedamos a las cinco, quedamos a las seis y media, porque tengo clase de tenis. Trae una chaqueta, por favor. ¡Hasta mañana!> a) Nerea b) halv sju i morgen c) ei jakke"),
        O(4, "Be noen lese teksten i fasiten én gang. Skriv ned to ting som er sikre, og én ting du er usikker på. Hva ville du ha spurt om for å bli sikker?", "Teksten: <Atención, por favor. El museo cierra hoy a las siete, no a las ocho. La cafetería está cerrada, pero hay una máquina de agua en la segunda planta.> Sikkert: Museet stenger klokka sju, og kafeen er stengt. Er du usikker på hvor vannet er, kan du spørre <¿En qué planta está el agua?>"),
        W(5, "Lag en lytteprøve til en medelev: en beskjed på fire setninger på spansk, der planen endrer seg underveis, og tre spørsmål til den. Les den inn eller les den høyt.", "<Hola, soy Pablo. El partido no es en el instituto, es en el polideportivo. Empieza a las cinco, pero tenemos que estar allí a las cuatro y media. No necesitas agua, pero sí zapatillas.> Hvor er kampen? Når må du være der? Hva må du ha med?")
      ] },
      { navn: "Holde samtalen i gang", ferd: ["es9-samtale"], km: "KM12610 KM12615", antall: [2, 2, 2, 1, 1], inn: [
        `Du kommer til å stå fast. Alle gjør det, også folk som har bodd i Spania i tjue år. Det som skiller en samtale som dør, fra en som fortsetter, er om du har en setning klar når det skjer.

### Når du ikke forstår`,
        { tab: [["Spansk", "Norsk"], ["<Perdona, no entiendo.>", "Beklager, jeg forstår ikke."], ["<¿Puedes repetir?>", "Kan du gjenta det?"], ["<¿Puedes hablar más despacio?>", "Kan du snakke saktere?"], ["<¿Qué significa «valija»?>", "Hva betyr «valija»?"], ["<¿Cómo se dice «brunost»?>", "Hvordan sier man «brunost»?"], ["<¿Cómo se escribe?>", "Hvordan skrives det?"], ["<Entonces, ¿a las seis?>", "Altså klokka seks?"]], t: "Den siste er den beste: Gjenta det du tror du har forstått, som et spørsmål." },
        `### Når du mangler et ord

Ikke stopp for å lete. Beskriv det du mener:

- <Es una cosa para …> + infinitiv: en ting til å …
- <Es un sitio donde …>: et sted der …
- <Es una persona que …>: en person som …
- <Es como …, pero …>: det er som …, men …`,
        Sam([["Jonas", "Necesito… una cosa para dormir. Es como una bolsa, pero blanda."], ["Lucía", "¿Una almohada?"], ["Jonas", "¡Eso! Una almohada. Churro tiene la mía."], ["Lucía", "Churro tiene dos. Una es de Hugo."]], ["Jeg trenger … en ting til å sove. Den er som en pose, men myk.", "En pute?", "Nettopp! En pute. Churro har min.", "Churro har to. Den ene er Hugos."], "<Blando> = myk, <la mía> = min."),
        `### Når du trenger tid

På norsk sier vi «eh» og «liksom». På spansk finnes egne ord for det, og bruker du dem, høres det ut som du tenker, og ikke som du har gitt opp: <Pues …> (vel), <A ver …> (la meg se), <Bueno …> (tja), <Es que …> (saken er at …).

### Når svaret ditt er kort

Svar med mer enn du blir spurt om, og send ballen tilbake. Et <sí> alene er en vegg. <Sí, mucho. ¿Y a ti?> er en dør.`,
        Eks("Bygg ut svaret på <¿Te gusta Sevilla?>", "Kort: <Sí.> Samtalen er over.", "Med styrke: <Sí, me gusta mucho.>", "Med grunn: <… porque la gente es muy simpática.>", "Med motsetning: <… pero la cena es muy tarde.>", "Med spørsmål tilbake: <¿Y a ti te gusta Oslo?> Nå har den andre noe å svare på."),
        `### Enig og uenig

Er du enig i noe positivt, bruker du <también>. Er det noe med <no>, bruker du <tampoco>. Setninger med <me gusta> får <a mí> foran.`,
        { tab: [["Noen sier", "Enig", "Uenig"], ["<Tengo hambre.>", "<Yo también.>", "<Yo no.>"], ["<No como carne.>", "<Yo tampoco.>", "<Yo sí.>"], ["<Me gusta el mar.>", "<A mí también.>", "<A mí no.>"], ["<No me gusta el frío.>", "<A mí tampoco.>", "<A mí sí.>"]], t: "Vil du mene mer: <(No) estoy de acuerdo, porque …>, <Creo que …>, <Para mí, …>" },
        `### Tú eller usted?

I Spania sier folk <tú> til de fleste, også til mange voksne. Er du i tvil overfor en eldre person du ikke kjenner, er <usted> tryggest. Da bøyes verbet som for «han»: <¿Puede repetir?> I store deler av Latin-Amerika brukes <usted> oftere, og flertallet er alltid <ustedes>, også til venner.`,
        Feil("Mange tror at det er flauere å spørre enn å late som.", "Nikker du til noe du ikke har forstått, kan du havne på feil plass på feil dag. <Perdona, ¿puedes repetir?> tar to sekunder, og folk setter pris på at du prøver."),
        Tenk("Hugo sa <Está en la plaza. En el banco.> Lucía spurte <¿En qué plaza?> Hvilket spørsmål burde Hugo ha stilt til damen? Skriv det på spansk, høflig, og legg til en kontroll.", "<Perdone, ¿en qué plaza está? ¿Puede repetir, por favor?> Og så: <Entonces, ¿mañana hasta la una en la plaza …?>"),
        Snakk("Snakk sammen i tre minutter uten ett norsk ord. Tema: Hva ville du ha gjort med kofferten? Stopper noen, må den andre hjelpe med et spørsmål. Tell hvor mange ganger dere brukte en setning fra tabellen øverst.")
      ], oppg: [
        O(1, "Hva sier du? a) Du vil at noen skal snakke saktere. b) Du vil vite hva et ord betyr. c) Du vil høre det en gang til.", "a) <¿Puedes hablar más despacio?> b) <¿Qué significa …?> c) <¿Puedes repetir, por favor?>"),
        O(3, "Forklar ordene på spansk uten å si dem: a) <la llave> b) <la biblioteca> c) <el camarero>", "For eksempel: a) <Es una cosa para abrir la puerta.> b) <Es un sitio donde hay muchos libros y nadie habla.> c) <Es una persona que trabaja en un restaurante.>"),
        O(4, "Svar enig og så uenig: a) <No me gusta madrugar.> (stå tidlig opp) b) <Me gustan los perros.> c) <No tengo sueño.>", "a) <A mí tampoco. / A mí sí.> b) <A mí también. / A mí no.> c) <Yo tampoco. / Yo sí.>"),
        W(5, "Skriv en samtale på minst ti replikker der den ene mangler det viktigste ordet hele tida, og den andre gjetter feil tre ganger.", "<– Busco una cosa para la lluvia. – ¿Un abrigo? – No, es más larga y más delgada. – ¿Unos pantalones? – No, se abre. – ¿Una puerta? – No. La llevas en la mano. – ¿Un teléfono? – ¡No! Está encima de la cabeza. – ¿Un sombrero? – Pues… es como un sombrero con un palo. – ¡Un paraguas! Pero hoy hace sol. – Es que el paraguas es de mi abuela.>")
      ] },
      { navn: "Snakke", ferd: ["es9-snakk"], km: "KM12610 KM12611", antall: 0, inn: [
        `Man lærer å snakke ved å snakke. Det går an å øve alene, på rommet, med døra igjen. Det er faktisk en fordel i starten, for da kan du ta feil så mange ganger du trenger.

### Uttalen i korte trekk

- **Vokalene** er korte og rene. <U> er norsk o i «bok», <o> er å i «gått». Dra dem ikke ut.
- **R-en** er ett slag med tunga: <pero>. **RR-en** er flere: <perro>. Får du den ikke til, så øv på «brrr» når du fryser.
- **B og v** er samme lyd: <vaca> og <baca> høres like ut.
- **D-en** mellom vokaler er myk, nesten som i engelsk {en:the}: <nada, adiós>.
- **P, t og k** uten pust etter seg. Hold hånda foran munnen: Du skal nesten ikke kjenne noe.

### Melodien`,
        { f: melodi(), t: "Tonen gjør jobben når ordstillingen er lik." },
        `Et spørsmål uten spørreord går opp til slutt, for ellers ville det bare vært en påstand: <Vienes mañana.> – <¿Vienes mañana?> Med spørreord går tonen gjerne ned.

### Slik øver du alene

1. Les teksten stille, og sett strek under trykket i lange ord.
2. Les den høyt, sakte.
3. Hør setningene i øvingene på Skolen, og gjenta rett etterpå, mens du har lyden i øret.
4. Ta opp deg selv. Hør på det én gang uten å rette.
5. Velg **én** ting å gjøre bedre. Ta det opp igjen.`,
        Eks("Slik gjør du et manus om til stikkord.", "Manuset: <Me llamo Amina, tengo catorce años y vivo en Oslo con mi madre y mis dos hermanos. Me gusta el baloncesto porque es rápido.>", "Stikkord: <catorce · Oslo · madre, 2 hermanos · baloncesto, rápido>.", "Legg bort manuset. Snakk fra stikkordene. Det blir ikke likt hver gang, og det er meningen."),
        Les("Discurso de despedida", "Amina øver på takketalen til familien til Nerea. Les den høyt.", `<Buenas noches a todos. Tengo que hablar dos minutos, y mi español tiene un minuto y medio.>

<Gracias por esta semana. Gracias por la cama, por la comida y por la segunda comida. En mi casa no hay segunda comida.>

<En Sevilla la gente habla en el ascensor. Al principio tengo miedo. Ahora me gusta. En Oslo voy a hablar en el ascensor también. Los vecinos no van a entender nada.>

<Nerea, tú hablas muy rápido, pero siempre repites. Eso es ser una buena amiga.>

<Si venís a Oslo, vais a cenar a las cinco. Lo siento. Es la ley.>`, "<la despedida> = avskjed · <el ascensor> = heis · <al principio> = i begynnelsen · <tengo miedo> = jeg er redd · <la ley> = lov"),
        Snakk("Hold talen til Amina, først fra boka og så fra seks stikkord. Hør på opptaket: Går tonen ned når du slutter en setning? Får publikum tid til å le etter <la segunda comida>?", { navn: "Lær den utenat" }),
        `### En minuttstale

Når du skal fortelle om noe på egen hånd, trenger du tre deler: en setning som sier hva det handler om, tre ting du vil si, og en avslutning. <Voy a hablar de …> (jeg skal snakke om), <Primero …, además …, también …> og <Y eso es todo. Gracias.> holder til en hel presentasjon.`,
        { tab: [["Del", "Setninger du kan bruke"], ["start", "<Voy a hablar de mi barrio.>"], ["første", "<Primero, es muy tranquilo.>"], ["andre", "<Además, está cerca del bosque.>"], ["tredje", "<Lo que más me gusta es …>"], ["slutt", "<Y eso es todo. ¿Tenéis preguntas?>"]], t: "<Además> = dessuten. <Lo que más me gusta> = det jeg liker best." },
        Feil("Mange tror at det er best å lese opp en ferdig tekst, for da blir alt riktig.", "Opplest tekst er vanskelig å følge, og du ser ned hele tida. Stikkord gir noen feil og mye bedre kontakt. Læreren hører om du forstår det du sier."),
        Tenk("Hvilken av de fem uttalereglene over er vanskeligst for deg? Lag en setning på spansk der den lyden kommer minst fire ganger.", "For eksempel for rr: <El perro de Rita corre por la carretera.>")
      ], oppg: [
        O(1, "Les høyt og kjenn etter trykket: <café, mesa, hablar, música, Madrid, jueves>. Hvilke tre har trykket på siste stavelse?", "<Café, hablar, Madrid>"),
        O(2, "Går tonen opp eller ned til slutt? Si dem høyt: a) <¿Tienes hambre?> b) <¿Cuándo vuelves?> c) <¿Te gusta el té?> d) <¿Qué haces?>", "a) opp b) ned c) opp d) ned"),
        O(3, "Presenter deg selv i 30 sekunder: navn, alder, bosted, familie, en ting du liker og en du ikke liker. Ta opp to ganger. Hva ble bedre andre gang?", "Sjekk: Sa du <tengo … años>? Er h-en i <hola> borte? Brukte du <me gusta> om én ting og <me gustan> om flere? Klarte du deg uten manus?"),
        O(4, "Beskriv veien fra hjemmet ditt til skolen i ett minutt, ut fra fem stikkord. Den som hører på, skal tegne den.", "Eksempel på stikkord: <salgo 7:45 · derecha · parada, autobús 21 · bajo en la plaza · 200 metros>. Sjekk at du brukte <primero> og <después>, og at tegningen likner."),
        O(5, "Hold en tale på to minutter om noe du mener. Bruk minst to grunner, ett motargument og en avslutning. Hør på opptaket og gi deg selv ett råd.", "Eksempel på start: <Voy a hablar de los deberes. Creo que tenemos demasiados deberes. Primero, después del instituto estamos cansados. Además, necesitamos tiempo para hacer deporte. Algunos dicen que los deberes ayudan. Es verdad, pero no todos los días.>")
      ] },
      { navn: "Lese", ferd: ["es9-lese"], km: "KM12612 KM12615", inn: [
        `Å lese er ikke å oversette. Oversetter du ord for ord, kommer du til linje tre og har glemt linje én. Du skal finne ut hva teksten vil deg.

### Fem steg

1. **Se** på teksten før du leser: tittel, bilder, tall, form. Er det et brev, en annonse, et skilt?
2. **Gjett** hva den handler om.
3. **Les alt** uten å stoppe.
4. **Finn verbene** i setningene som er vanskelige. Endelsen sier hvem det gjelder.
5. **Slå opp** det du må. Som regel er det tre ord, ikke tjue.

### Ord du får gratis

Mange spanske ord likner på norske eller engelske, for de har samme opphav i latin eller gresk. Kjenner du mønstrene, kan du hundrevis av ord du aldri har pugget.`,
        { tab: [["Mønster", "Spansk", "Norsk"], ["<-ción>", "<información, estación>", "-sjon"], ["<-dad>", "<universidad, realidad>", "-tet"], ["<-ico>", "<práctico, eléctrico>", "-isk"], ["<-ista>", "<turista, artista>", "-ist"], ["<-mente>", "<normalmente, rápidamente>", "-vis, «på en … måte»"]], t: "Fem endelser som gir deg mye." },
        `### Ord som lurer deg

Falske venner likner på noe du kan, men betyr noe annet: <largo> er lang, ikke stor. <La carpeta> er ei mappe. <El vaso> er et drikkeglass. <Embarazada> er gravid, og ikke flau. Hvis en setning plutselig blir merkelig, er det ofte en falsk venn som står der.

### Ord med to betydninger

Den siste gruppa er den lureste, for du **kan** ordet. Du kan bare ikke den riktige betydningen. <La carta> er et brev, men på restaurant er det menyen. <La cuenta> er regningen, men <cuenta> kan også være «forteller». Blir du sittende fast, så slå opp et ord du er sikker på.`,
        Eks("Forstå setningen <La dueña de la tienda cuelga el cartel en el escaparate>, uten å kunne <dueña, cuelga, cartel> og <escaparate>.", "Det du kan: <de la tienda> (i butikken), <el … en el …> (noe på eller i noe).", "Verbet: <cuelga> slutter på <-a>, altså «hun» gjør noe. <La dueña> er den som gjør det. Hvem er «hun i butikken»? Eieren, kanskje, eller ei som jobber der.", "<Cartel> er hankjønn og henger sammen med verbet. Hva setter man i en butikk? Et skilt, en plakat.", "<Escaparate> er stedet. Hvor er plakater i butikker? I vinduet. Løsning: Eieren av butikken henger plakaten i utstillingsvinduet. Du trengte ingen ordbok for å forstå nok."),
        Les("Se alquilan barcas", "Oppslag ved en kanal i Sevilla. Oppdiktet tekst. Prøv uten å bruke ordhjelpen først.", `**<HORARIO:>** <todos los días de 10:00 a 18:00. Si llueve, no abrimos.>

**<PRECIO:>** <6 euros por barca, 35 minutos. Máximo cuatro personas.>

**<NORMAS>**

- <Los menores de 12 años van con un adulto.>
- <No hay que ponerse de pie en la barca.>
- <Los patos no son juguetes. Tampoco son comida.>
- <Si pierde un remo, espere. El remo vuelve casi siempre.>
- <No nos hacemos responsables de sombreros, gafas o novios que caen al agua.>`, "<alquilar> = leie (ut) · <la barca> = robåt · <la norma> = regel · <de pie> = stående · <el juguete> = leketøy · <el remo> = åre · <hacerse responsable> = ta ansvar · <el novio> = kjæreste"),
        Tenk("Hva i oppslaget er alvorlig ment, og hva er mest på spøk? Hvordan merker du det i en tekst på et språk du ikke kan så godt?", "Åpningstid, pris og reglene om barn og om å stå er alvorlige. Endene og kjæresten er spøk. Man merker det når noe er tatt med som ingen trenger å få vite, eller når ei liste plutselig får noe som ikke hører hjemme der."),
        Feil("Mange tror at et oversettelsesprogram gjør at de slipper å lære å lese.", "Programmet gir deg svaret på denne teksten. Neste gang er du like langt. Bruk ordboka til enkeltord, og sjekk alle betydningene som står der, ikke bare den første."),
        Snakk("Den ene leser et avsnitt av en tekst i boka stille og forteller innholdet på norsk med lukket bok. Den andre leser det samme og kontrollerer: Hva kom med, og hva ble borte?")
      ], antall: [2, 2, 1, 1, 1], oppg: [
        O(1, "Gjett hva ordene betyr: a) <la nacionalidad> b) <la decisión> c) <el dentista> d) <fantástico>", "a) nasjonalitet b) beslutning (engelsk {en:decision}) c) tannlege d) fantastisk"),
        O(3, "Svar etter oppslaget: a) <¿Cuánto cuesta una barca para cuatro personas?> b) <¿Puede ir sola una chica de once años?> c) <¿Qué pasa si llueve?>", "a) <Seis euros.> b) <No, tiene que ir con un adulto.> c) <No abren.>"),
        O(4, "Slå opp <la planta>, <la carta>, <el banco> og <la muñeca> i en ordbok. Skriv alle betydningene du finner, og en kort setning på spansk til hver.", "<La planta>: plante og etasje. <La carta>: brev, meny og spillkort. <El banco>: bank og benk (og stim, for eksempel av fisk). <La muñeca>: håndledd og dukke. For eksempel: <Vivo en la tercera planta. Leo la carta. Me siento en el banco. Me duele la muñeca.>"),
        W(5, "Skriv et oppslag med pris, tider og fem regler for noe du leier ut. Tre av reglene skal være fornuftige.", "<Se alquila hermano pequeño. Horario: de 16:00 a 19:00. Precio: gratis. Normas: 1. Hay que darle de comer a las cinco. 2. No le gusta el pescado. 3. Tiene que hacer los deberes. 4. Si pierde al hermano, no llore. Vuelve siempre. 5. No aceptamos cambios.>")
      ] },
      { navn: "Skrive", ferd: ["es9-skrive"], km: "KM12613 KM12615", antall: [2, 2, 1, 1, 0], inn: [
        `Skriv med ordene du **kan**, ikke med dem du skulle ønske du kunne. Tenker du ut en flott setning på norsk først, blir den nesten alltid for vanskelig. Begynn med en kort setning på spansk, og bygg den ut.`,
        { tab: [["Steg", "Setning"], ["kjerne", "<Buscamos a una señora.>"], ["hvor", "<Buscamos a una señora en Sevilla.>"], ["hvordan hun er", "<… con el pelo blanco y un sombrero.>"], ["hvorfor", "<… porque tenemos su maleta.>"], ["motsetning", "<… pero no sabemos su nombre.>"]], t: "Fem korte steg, og hvert av dem er enkelt." },
        `### Limet

Uten bindeord blir en tekst ei liste. Du klarer deg langt med disse:`,
        { tab: [["Legge til", "Forklare", "Motsi", "Ordne"], ["<y> og", "<porque> fordi", "<pero> men", "<primero> først"], ["<también> også", "<por eso> derfor", "<sin embargo> likevel", "<después> etterpå"], ["<además> dessuten", "<para> + infinitiv for å", "<aunque> selv om", "<al final> til slutt"]], t: "Velg ett fra hver kolonne i en tekst på ti setninger." },
        `### Brev og meldinger

Til en venn: <Querida Lucía:> eller <Querido Mateo:>, med **kolon** etter navnet, ikke komma. Avslutt med <Un abrazo> eller <Un beso>. Formelt er det <Estimada señora:> først og <Un saludo> til slutt. Etter avslutningen kommer et komma, og navnet ditt står på en ny linje. I en melding holder det å begynne med <Hola, Lucía>.`,
        Eks("Gjør denne teksten bedre: <Voy a la playa. Hace sol. Mi hermano viene. No sabe nadar.>", "Alt er riktig, men det henger ikke sammen. Finn grunnene: <Voy a la playa porque hace sol.>", "Finn motsetningen: <Mi hermano viene también, pero no sabe nadar.>", "Legg til en følge: <Por eso tengo que vigilarlo todo el tiempo.> (<vigilarlo> = passe på ham)", "Fire opplysninger er blitt til en liten fortelling."),
        Regel("Sjekk til slutt", `- Passer **verbet** til personen?
- Passer **adjektivet** til substantivet?
- Er **artikkelen** på plass?
- Har spørsmålene **¿** først?
- Er **aksentene** med?

Les teksten baklengs, setning for setning. Da ser du feilene bedre, fordi du ikke lar deg rive med.`),
        `### Ordbok og oversettelsesprogram

Slå opp ett ord om gangen, og sjekk det andre veien også: Får du tilbake det norske ordet du startet med? Kjører du hele teksten gjennom en maskin, blir resultatet ofte bra, men det er ikke du som har skrevet det, og du kan ikke svare når noen spør om det.`,
        Feil("Mange tror at lange setninger er bedre enn korte.", "En kort setning som er riktig, er bedre enn en lang en som ikke er det. Varier. Etter tre lange setninger virker en kort veldig godt. Sånn."),
        Les("Una carta que no llega", "Utkastet Lucía skrev til oppslagstavla på baren, onsdag kveld. Torsdag var baren stengt, og brevet ble aldri hengt opp.", `<Estimada señora:>

<Tenemos su maleta. Es azul y pequeña, y dentro hay un cojín, un sombrero, unas gafas y doce lápices. No miramos nada más, solo un poco.>

<Usted tiene la maleta de nuestro amigo Jonas. Es un chico alto y triste. Dentro hay ropa, un pijama gordo y un queso marrón. El queso no está malo. Es así.>

<¿Podemos quedar? Estamos libres todas las tardes. También hablamos inglés y Jonas habla noruego.>

<Un saludo,>

<Lucía Romero y sus amigos>`, "<nada más> = ikke noe mer · <solo un poco> = bare litt · <es así> = den er sånn"),
        Tenk("Hvor blir brevet til Lucía morsomt uten at hun later til å vite det? Finn to steder, og forklar hva hun gjør.", "For eksempel <No miramos nada más, solo un poco>: Hun motsier seg selv i samme setning. Og <El queso no está malo. Es así>: Hun regner med at mottakeren tror osten er ødelagt. Hun bruker <estar> for tilstanden og <ser> for slik den er."),
        Les("Sábado, 22.40", "Kjøkkenet til familien Romero.", `Middagen er over. På bordet ligger lista, kartet til Lucía, servietten fra baren og Cuaderno azul. Hugo har fått lov til å være oppe, fordi han er vitne.

– En plass med noe som heter <el banco>, sier Lucía. – I morgen er det søndag. Alle bankene er stengt. De var stengt i dag også.

Det blir stille. Så legger Amina fingeren på et ord i ordboka på telefonen. Hun har ikke slått opp et vanskelig ord. Hun har slått opp det letteste ordet i hele notatboka.

– Det står to betydninger, sier hun. – **Bank.** Og **benk.**

– Selvfølgelig, sier Lucía. – Men det er tusen benker i Sevilla, på hundre plasser …

Så stopper hun. Hun ser på lista. <Barcelona, Cádiz, Cuenca, Huesca>. Alfabetisk. Klokka elleve. Puta. Hun legger begge hendene på hodet.

– Jeg er fra Sevilla, sier hun. – Jeg har gått forbi dem **hele livet**.`),
        Les("Cuaderno azul, página 6", "Sábado, muy tarde. Lucía skriver så fort at det nesten ikke kan leses.", `<¡La Plaza de España! Está en el Parque de María Luisa, a cinco minutos del bar. Es de 1929. Es enorme y tiene forma de medio círculo. Y en la plaza hay cuarenta y ocho bancos de azulejos. ¡Un banco para cada provincia! Están casi en orden alfabético.>

<La señora no viaja a siete ciudades. Va a siete bancos.>

<Mañana es domingo. Según la lista, a las once está en el banco de Segovia. Nosotros también.>

<No sé qué hace allí. No sé por qué necesita dos vasos de agua. Hugo dice que tiene mucha sed. Hugo, vete a dormir.>`, "<tiene forma de medio círculo> = er formet som en halvsirkel · <cada> = hver · <la provincia> = provins, fylke · <vete a dormir> = gå og legg deg"),
        { navn: "Test deg selv", gjor: `- Hva gjør du **før** du lytter til en beskjed?
- Forklar ordet <paraguas> på spansk uten å si det.
- Hold en tale på ett minutt fra fem stikkord.
- Nevn tre falske venner.
- Bygg ut setningen <Como pan> i fire steg.` }
      ], oppg: [
        O(1, "Sett inn <porque>, <pero> eller <por eso>: a) Quiero salir, ____ llueve. b) Llueve, ____ no salgo. c) No salgo ____ llueve.", "a) <pero> b) <por eso> c) <porque>"),
        O(3, "Bygg ut setningen <Estudio español> til den har svar på hvor, når og hvorfor.", "For eksempel: <Estudio español en el instituto los martes y los jueves porque quiero viajar a México.>"),
        O(4, "Rett brevet, det har fem feil: <Querida Mateo, estoy bien. Me gusta mucho los libros. Mi hermana es enfermo hoy. Tú quieres venir?>", "<Querido Mateo: Estoy bien. Me gustan mucho los libros. Mi hermana está enferma hoy. ¿Quieres venir?> Feilene: <querido>, <gustan>, <está>, <enferma> og <¿> foran spørsmålet. Kolon etter navnet er også riktigst på spansk."),
        W(5, "Skriv et brev til den som eier kofferten, slik du ville ha gjort det. Forklar hva som har skjedd, be om noe, og foreslå tid og sted. Minst ti setninger.", "<Estimada señora: No nos conocemos, pero conozco sus lápices. Usted tiene mi maleta y yo tengo la suya. Las dos son azules y pequeñas. Busco mi maleta desde el lunes. Dentro hay un regalo para una familia de Sevilla. Es un queso y tiene un olor especial. ¿Podemos quedar el domingo a las once? Voy a llevar un jersey azul. Mi amiga lleva muchas trenzas largas. Un saludo, Jonas>")
      ] }
    ],
    sam: ["**Lytte:** Vit hva du leter etter. Tall, sted og verb er nok til å forstå de fleste beskjeder.", "**Samtale:** Gjenta det du tror du har forstått, som et spørsmål. Mangler du et ord, så beskriv tingen.", "**Snakke:** Stikkord, ikke manus. Ta det opp, velg én ting å gjøre bedre, og ta det en gang til.", "**Lese:** Se, gjett, les alt, finn verbene, slå opp. I den rekkefølgen.", "**Skrive:** Kort kjerne først, så hvor, når, hvorfor og men. Sjekk verb, adjektiv og aksenter til slutt."]
  }]);
}];
