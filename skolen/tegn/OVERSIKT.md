# Illustrasjoner og modeller

Laget av `node skolen/tegn-test.js --oversikt`. Ikke rediger for hånd. Bruk: `F.bilde("id", { navn: true })`, `F.sim("id")`, se OPPSKRIFT.md. Navnet i parentes etter hver del er det eleven ser.

## bolger
bolger.js: bølger, lyd, lys, elektrisitet, magnetisme, stråling og moderne fysikk, fra 5. trinn til fysikk 2.  
Faste farger: strøm I rød, magnetfelt B blå, elektrisk felt oransjebrun, kraft F grønn, fart v oransje. Pluss rød, minus blå. Nordpol rød, sørpol blå.  
Strømretningen er alltid fra pluss til minus utenfor batteriet (røde piler). Elektronene går motsatt vei (blå kuler).  
F.krets({ ... }) tegner et koblingsskjema med symbolene som brukes i norske lærebøker, og regner ut strømmer og spenninger.  
serie: [...]          deler etter hverandre. En del er et navn ("paere") eller { t: "motstand", r: 20, navn: "R1" }  
parallell: [a, b, …]  grener ved siden av hverandre. En gren er en del eller en liste med deler i serie  
Blanding: { parallell: [...] } og { serie: [...] } kan stå inni listene, f.eks. serie: ["paere", { parallell: ["paere", ["bryter", "paere"]] }]  
Deler: batteri vekselspenning paere bryter motstand varmotstand sikring amperemeter voltmeter motor diode lysdiode ldr termistor kondensator spole ledning jord ukjent  
På en del: r (ohm, ellers 10), navn, verdi: true/tekst, skjul: true (viser «?»), apen: true (bryter, det samme som "apenbryter"), volt: true (voltmeter over delen), tekst  
Kilden: spenning (volt, eller) kilde: "vekselspenning" | { u, navn, celler, volt, skjul }  
Valg: lys: true (pærene lyser etter effekten), strom: true (røde strømpiler), elektroner: true, maal: true (måleinstrumentene viser riktig tall), sider: { v, t, h, b } (deler på bestemte sider), maks, alt  
F.krets({ serie: ["amperemeter", { t: "motstand", r: 10, navn: "R1", volt: true }, { t: "motstand", r: 20, navn: "R2" }], spenning: 9, maal: true })  
F.kretsregn(samme) gir { R, U, I, P, kortslutning, deler: [{ t, navn, R, U, I, P }] }, så fasiten kan regnes ut.  
F.kretssymbol("paere", { b: 90 }) gir ett symbol alene. F.kretssymbol.navn["paere"] er det norske navnet.  
F.ladning(2, -1, { avstand: 120, kraft: true, navn: ["+2q", "−q"] }) tegner to ladninger og kreftene mellom dem (like store og motsatt rettet).  
Modeller med tall: SIM.<id>.verdi(valgene) gir svaret, f.eks. SIM.brytning.verdi({ … }), SIM.linse, SIM.ohm, SIM.transformator, SIM.bohr, SIM.halvering.  
Valg i bilder: stromkrets { apen: true } (åpen bryter, lampa er slukket), serieparallell { loes: true } (én pære er skrudd ut).
- `bolge` Delene av en bølge: topp (bølgetopp), bunn (bølgebunn), bolgelengde (bølgelengde), amplitude (amplitude (utslag)), likevekt (likevektslinjen), retning (bølgens retning)
- `langs` Tverrbølge og langsbølge: tverr (tverrbølge), langsb (langsbølge), fortetning (fortetning), fortynning (fortynning), svingt (svinger opp og ned), svingl (svinger fram og tilbake), gaar (bølgen går denne veien)
- `lyd` Lyden går fra kilden til øret: kilde (lydkilden), fortetning (fortetning), fortynning (fortynning), luft (luftpartikler), ore (øret), retning (lyden går denne veien)
- `ekko` Ekko: roper (den som roper), ut (lyden går ut), vegg (fjellveggen), tilbake (ekkoet kommer tilbake)
- `lysstraler` Lys og skygge: lyskilde (lyskilden), straaler (lysstråler), ting (ballen), skygge (kjerneskyggen), halv (halvskyggen), skjerm (veggen)
- `totalrefleksjon` Totalrefleksjon i en optisk fiber: straale (lyset), kjerne (kjernen), kappe (kappen), plast (beskyttelse), totalr (totalrefleksjon)
- `prisme` Et prisme deler hvitt lys i farger: hvitt (hvitt lys), prisme (prismet), rodt (rødt lys), fiolett (fiolett lys), spekter (spekteret)
- `regnbue` Slik blir en regnbue til: rod (rødt ytterst), fiolett (fiolett innerst), dem (den som ser), sol (sollys), brytning (lyset brytes), refleks (lyset speiles), ut (fargene kommer ut)
- `emspekter` Det elektromagnetiske spekteret: radio (radiobølger), mikro (mikrobølger), infra (infrarødt), synlig (synlig lys), uv (ultrafiolett), rontgen (røntgen), gamma (gamma)
- `radio` Fra radiostudio til radio: studio (mikrofonen), sender (senderen), bolger (radiobølger), mottaker (radioen), am (AM), fm (FM)
- `digital` Fra analogt til digitalt: analogt (analogt signal), maaling (måling), trinn (trinn), bits (nuller og enere)
- `mobilnett` Slik når en melding fram: fra (mobilen din), base (basestasjon), celle (celle), fiber (fiberkabel), sentral (sentralen), til (den som får meldingen)
- `gps` Satellitter finner ut hvor du er: satellitt (satellitt), signal (radiosignal), avstand (samme avstand), mottaker (mottakeren), jorda (jorda)
- `kretssymboler` Symboler i koblingsskjema: batteri (batteri), paere (lyspære), bryter (bryter), motstand (motstand), varmotstand (variabel motstand), sikring (sikring), amperemeter (amperemeter), voltmeter (voltmeter), motor (motor), lysdiode (lysdiode), ldr (fotomotstand), termistor (termistor), kondensator (kondensator), spole (spole), vekselspenning (vekselspenning)
- `stromkrets` En enkel strømkrets: batteri (batteriet), bryter (bryteren), paere (lyspæra), ledning (ledningen), elektroner (elektroner), strom (strømretningen)
- `serieparallell` Seriekobling og parallellkobling: serie (seriekobling), parallell (parallellkobling), delt (samme strøm gjennom begge), knute (strømmen deler seg)
- `leder` Elektroner i en kobberledning: ion (metallionene), elektron (frie elektroner), e (elektronene går denne veien), strom (strømretning), batteri (batteriet)
- `statisk` Statisk elektrisitet: ballong (ballongen), minus (elektroner (−)), har (håret), pluss (positiv ladning (+)), kraft (tiltrekning)
- `ladning` Like og ulike ladninger: pluss (pluss og pluss), minus (minus og minus), ulike (pluss og minus), kraft (krefter)
- `sikring` Sikringsskapet hjemme: inntak (inntakskabel), maaler (strømmåler), hoved (hovedsikring), automat (jordfeilautomat), kurs (kurs), jord (jordledning)
- `vekselstrom` Vekselspenning i stikkontakten: kurve (vekselspenning), topp (toppverdi), effektiv (effektivverdi), periode (periode), snur (strømmen snur)
- `kondensator` Kondensator: pluss (positiv plate), minus (negativ plate), felt (elektrisk felt), luft (isolator), batteri (batteriet)
- `magnet` Stavmagnet med feltlinjer: nord (nordpol), sor (sørpol), linjer (feltlinjer), sterk (sterkest her), kompass (kompassnål)
- `magnetpar` Magneter som tiltrekker og frastøter: tiltrekker (ulike poler tiltrekker), frastoter (like poler frastøter)
- `kompass` Jorda som magnet: geo (geografisk nordpol), mag (magnetisk nordpol), felt (magnetfeltet), inni (sørpol øverst), kompass (kompass), akse (jordas akse)
- `motor` Elektromotor: magnet (magnet), spole (spole), kraft (kraft), kommutator (kommutator), borster (børster), batteri (batteriet)
- `generator` Generator: magnet (magnet), spole (spole), ringer (sleperinger), borster (børster), sveiv (sveiv), lampe (lampe)
- `hoyrehand` Høyrehåndsreglene: tommel (tommelen: strømmen), fingre (fingrene: magnetfeltet), f (tommelen: kraften), i (fingrene: strømmen), b (håndflaten: magnetfeltet)
- `kraftleder` Kraft på en strømførende ledning: magnet (hesteskomagnet), ledning (ledning), strom (strømmen), kraft (kraften), felt (magnetfeltet)
- `radioaktiv` Alfa-, beta- og gammastråling: alfa (alfa (α)), beta (beta (β)), gamma (gamma (γ)), papir (papir), aluminium (aluminium), bly (bly)
- `fisjon` Fisjon: en tung kjerne deler seg: noytron (nøytron), uran (uran-235), kr (krypton-92), ba (barium-141), nye (nye nøytroner), energi (energi)
- `kjedereaksjon` Kjedereaksjon: start (nøytron), uran (urankjerne), nye (nye nøytroner), flere (flere og flere)
- `fusjon` Fusjon: lette kjerner smelter sammen: d (deuterium), t (tritium), energi (energi), he (helium-4), n (nøytron)
- `kjernekart` Kjernekart: hvilke kjerner er stabile?: stabil (stabile kjerner), pluss (for mange protoner), minus (for mange nøytroner), alfa (for tunge kjerner), linje (like mange av hver)
- `ionisering` Ioniserende stråling: straale (stråling med mye energi), atom (atomet), ut (elektronet slås løs), ion (blir et ion)
- `rontgen` Røntgenbilde: ror (røntgenrør), elektroner (elektroner), metall (metallplate), straaler (røntgen- stråler), plate (detektor), bildet (bildet)
- `foton` Fotoner: små pakker med energi: rod (rødt lys), gronn (grønt lys), fiolett (fiolett lys), uv (ultrafiolett), energi (energien E = hf)
- `romtid` Masse krummer romtiden: sol (sola), krum (krum romtid), planet (planet), flat (nesten flat), lys (lysstråle)
- `tvilling` Tvillingparadokset: start (begge er 20 år), jorda (blir på jorda: 30 år), reise (reiser i 80 % av lysfarten), hjem (kommer hjem: 26 år)
- `elektronsky` Elektronskyen: kjerne (kjernen), sky (elektronsky (1s)), p (2p-orbital), null (aldri her)
- `sammenfiltring` Sammenfiltrede fotoner: kilde (kilde), par (sammenfiltret par), a (måling A), b (måling B)
- `standardmodell` Standardmodellen: u (opp), c (sjarm), t (topp), d (ned), s (sær), b (bunn), e (elektron), mu (myon), tau (tau), ne (elektron- nøytrino), nmu (myon- nøytrino), ntau (tau- nøytrino), g (gluon), foton (foton), z (Z-boson), w (W-boson), higgs (Higgs)
- `cern` Partikkelakseleratoren LHC ved CERN: lhc (LHC), sps (SPS), atlas (ATLAS), cms (CMS), alice (ALICE), lhcb (LHCb), straaler (protonstråler)
- `desibel` Hvor høyt er lyden?: hviske (hvisking 30 dB), prat (samtale 60 dB), bil (trafikk 80 dB), musikk (konsert 105 dB), jet (jetfly 130 dB), grense (85 dB)
- modell `bolgesim` Bølge på et tau. Stilles: a = Amplitude 5–50 cm, f = Frekvens 0.5–4 Hz, v = Bølgefart 1–6 m/s. Tall: bolgelengde, periode, frekvens, fart, amplitude. Kan spilles av
- modell `tone` Høy og lav tone, sterk og svak lyd. Stilles: f = Frekvens (tonehøyde) 100–2000 Hz, a = Lydstyrke 0–10. Tall: frekvens, svingetid, bolgelengde, styrke. Kan spilles av
- modell `ekkolodd` Ekkolodd: lyden måler dybden. Stilles: d = Dybde 30–300 m. Tall: dybde, tid. Kan spilles av
- modell `doppler` Dopplereffekten: en ambulanse kjører forbi. Stilles: u = Farten til ambulansen 0–100 m/s, f = Frekvensen til sirenen 400–1200 Hz. Tall: foran, bak, fart. Kan spilles av
- modell `overlyd` Fra under til over lydfarten. Stilles: m = Farten til flyet i forhold til lyden (Mach) 0–2. Tall: mach, fart, vinkel. Kan spilles av
- modell `interferens` Interferens: to bølger møtes. Stilles: l = Bølgelengde 2.5–6 cm, d = Avstand mellom kildene 4–12 cm, p = Flytt punktet P -9–9 cm. Tall: veiforskjell, bolger, sterk. Kan spilles av
- modell `diffraksjon` Bølger gjennom en åpning (diffraksjon). Stilles: w = Bredden på åpningen 1–16 cm, l = Bølgelengde 2–6 cm. Tall: forhold, bredde, bolgelengde, vinkel. Kan spilles av
- modell `staaende` Stående bølger på en streng. Stilles: n = Antall buker 1–6, v = Bølgefarten på strengen 100–400 m/s. Tall: bolgelengde, frekvens, knuter. Kan spilles av
- modell `dobbeltspalte` Dobbeltspalten: lys er bølger. Stilles: l = Bølgelengde 400–700 nm, d = Avstand mellom spaltene 0.1–0.3 mm, a = Avstand til skjermen 1–3 m. Tall: avstand, vinkel
- modell `skygge` Hvor stor blir skyggen?. Stilles: d = Avstand fra lampen til figuren 40–180 cm. Tall: skygge, avstand, forstorring
- modell `refleksjon` Lys treffer et speil. Stilles: v = Innfallsvinkel 0–80 °, flate = Overflaten er blank/matt. Tall: innfall, refleksjon
- modell `brytning` Lyset brytes (Snells lov). Stilles: v = Innfallsvinkel 0–85 °, fra = Lyset kommer fra luft/vann/glass/diamant, til = Lyset går inn i luft/vann/glass/diamant. Tall: brytning, total, grense, n1, n2, reflektert
- modell `linse` Bildet i en linse. Stilles: a = Avstand fra lyset til linsen 6–56 cm, f = Brennvidde 8–20 cm, type = Linse samle/spre. Tall: b, m, snudd, f
- modell `farger` Farget lys blandes. Stilles: r = Rødt lys 0–100 %, g = Grønt lys 0–100 %, b = Blått lys 0–100 %. Tall: rod, gronn, bla, lys
- modell `fargesyn` Hvorfor har ting farge?. Stilles: ting = Ting eple/blad/ball/banan/snoball, lys = Lyset fra lampen hvitt/rodt/gront/blatt. Tall: rodt, gront, blatt
- modell `modulasjon` Signal, bærebølge og AM eller FM. Stilles: type = Modulasjon am/fm, f = Frekvensen til signalet 1–5, a = Styrken på signalet 0–100 %. Tall: signal, styrke. Kan spilles av
- modell `digitalisering` Hvor mange målinger og bit trengs?. Stilles: m = Målinger 4–40, b = Bit per måling 1–6. Tall: trinn, bit, malinger
- modell `ohm` Ohms lov: spenning, motstand og strøm. Stilles: u = Spenning U 0–12 V, r = Motstand R 10–100 Ω. Tall: strom, effekt, spenning, motstand. Kan spilles av
- modell `efelt` Elektrisk felt rundt to ladninger. Stilles: q1 = Venstre ladning -3–3, q2 = Høyre ladning -3–3, d = Avstand 8–16 cm. Tall: kraft, avstand
- modell `platefelt` Ladning i feltet mellom to plater. Stilles: u = Spenning mellom platene -400–400 V, v = Startfart 10–30 Mm/s. Tall: felt, avboyning, akselerasjon, treffer. Kan spilles av
- modell `partikkelbane` Ladd partikkel i et magnetfelt. Stilles: p = Partikkel elektron/proton/alfa, v = Fart 1–10 · 10⁶ m/s, b = Magnetfelt inn i arket (+) eller ut (−) -1–1 T. Tall: radius, omlop, kraft. Kan spilles av
- modell `elektromagnet` Elektromagnet. Stilles: i = Strøm -3–3 A, n = Vindinger 5–25, kjerne = Jernkjerne ja/nei. Tall: binders, nord
- modell `ledningsfelt` Magnetfeltet rundt en rett leder. Stilles: i = Strøm (+ er ut av arket) -20–20 A, r = Avstand fra ledningen 1–10 cm. Tall: felt
- modell `induksjon` Magnet inn og ut av en spole. Stilles: v = Hvor fort magneten beveges 0–4, n = Vindinger 5–15, pol = Først inn nord/sor. Tall: topp. Kan spilles av
- modell `transformator` Transformator. Stilles: u = Spenning inn (vekselspenning) 10–240 V, n1 = Vindinger primær 100–1000, n2 = Vindinger sekundær 50–1000. Tall: ut, forhold. Kan spilles av
- modell `elmotor` Elektromotor: strøm og magnetfelt. Stilles: i = Strøm -4–4 A, b = Magnetfelt 0–0.5 T. Tall: kraft. Kan spilles av
- modell `vekselgenerator` Generator og vekselspenning. Stilles: f = Omdreininger per sekund 0–1.5, b = Magnetfelt 0.1–0.5 T. Tall: topp, frekvens. Kan spilles av
- modell `lederkraft` Kraft på en ledning i et magnetfelt. Stilles: i = Strøm -5–5 A, b = Magnetfelt 0–200 mT, l = Lengde i feltet 2–8 cm. Tall: kraft
- modell `fluks` Magnetisk fluks gjennom en flate. Stilles: b = Magnetfelt B 0–1 T, a = Areal A 20–100 cm², v = Vinkel mellom feltet og normalen 0–90 °. Tall: fluks
- modell `halvering` Halveringstid. Stilles: stoff = Stoff c14/i131/cs137/tc99, n = Antall halveringstider 0–6. Tall: andel, tid, kjerner
- modell `fotoelektrisk` Fotoelektrisk effekt. Stilles: m = Metall cs/na/zn/cu, l = Bølgelengden til lyset 200–700 nm, n = Lysstyrke 1–5. Tall: foton, arbeid, kinetisk, grense, slipper. Kan spilles av
- modell `bohr` Energinivåene i hydrogen. Stilles: fra = Elektronet starter i nivå 1–6, til = og hopper til nivå 1–6. Tall: energi, bolgelengde, frekvens. Kan spilles av
- modell `tidsutvidelse` Lysklokka: tiden går langsommere i fart. Stilles: v = Farten til romskipet 0–0.95 av lysfarten. Tall: gamma, jord. Kan spilles av
- modell `lengdekontraksjon` Lengdekontraksjon. Stilles: v = Farten til romskipet 0–0.99 av lysfarten. Tall: lengde, gamma
- modell `usikkerhetsrelasjon` Uskarphetsrelasjonen. Stilles: dx = Uskarphet i posisjon Δx 0.05–0.5 nm. Tall: dp. Kan spilles av
- modell `tunnel` Tunneleffekten. Stilles: e = Energien til elektronet 0.5–4.5 eV, v = Høyden på veggen 5–10 eV, l = Tykkelsen på veggen 0.1–1 nm. Tall: sjanse. Kan spilles av
- modell `elektronspalte` Ett og ett elektron gjennom to spalter. Stilles: n = Antall elektroner 1/20/200/2000, m = Måler vi hvilken spalte? nei/ja. Tall: antall
- funksjoner: `F.kretsregn`, `F.krets`, `F.kretssymbol`, `F.ladning` (se forklaringen øverst i filen)

## celle
Stjernereisen: celler, gener og livsprosesser (js/bilde.js og js/sim.js forklarer hvordan bilder og modeller er laget)  
Bilder med egne valg:  
F.bilde("karyotype", { kjonn: "XX", ekstra: 21 })     kjonn: "XY" (standard), "XX", "X", "XXY" …; ekstra eller mangler: nummeret på et kromosom  
F.bilde("kodontabell", { merk: ["AUG", "GCU"] })      gul bakgrunn på kodonene  
F.sim("celledeling", { p: 3 })                        p: 0 interfase, 1 profase, 2 prometafase, 3 metafase, 4 anafase, 5 telofase, 6 ferdig  
F.sim("meiose", { p: 2, vei: "b" })                   p: 0–7 (fra interfase til fire kjønnsceller), vei: "a" eller "b" (hvordan parene legger seg)  
F.sim("proteinbygging", { endring: "borte" })         endring: "nei", "punkt", "stopp", "borte"  
Funksjoner:  
F.dna("ATTGC", { … })          basene som brikker, med komplementær tråd (skjul, skjulForst, rna, enkel, er, ender, merk, kodon, par, alt)  
F.dna("ATTGC", { skjul: true })  F.dna("ATTGC", { skjul: [1, 3] })  F.dna("ATGGCU", { rna: true, kodon: true })  F.dna("AUGGCU", { er: "rna", enkel: true, kodon: true })  
F.krysning("Aa", "Aa", { … })  krysningsskjema (mor til venstre, far øverst). Også to gener ("AaBb"), kjønnsbundet ("XHXh" og "XHY") og blodtyper ("IAi" og "IAIB")  
skjul: true eller [0, 3] (rutene leses fra venstre, linje for linje), skjulM/skjulF: true (skjuler kjønnscellene), merk: [3] eller ["aa"], mor/far: egne navn  
vis: tegning eller farge for egenskapen: { A: "blomst:#a765cf", a: "blomst:#ffffff" }, også "ert:#…", "rynket:#…", "oye:#…" eller bare "#…".  
Nøkkelen er egenskapen ("A", "a", "Ab" …) eller hele genotypen ("Rr", når ingen er dominant)  
F.slektstavle({ par: ["m", "k*"], barn: ["k+", "m*:aa", { par: ["k", "m"], barn: ["u?"] }] }, { nummer: true, merk: ["II-2"], farge: "#e2574c" })  
m mann, k kvinne, u ukjent; * har egenskapen, + bærer, ! død, ? spørsmålstegn; tekst etter kolon står under. I et barn med «par» er det første tegnet barnet selv  
F.gel({ spor: [[1000, 750, 500], [800, 300]], navn: ["stige", "A"], stige: 0, merk: [1] })     tallene er lengden i basepar; stige: -1 når ingen spor er målestokk
- `dyrecelle` Dyrecelle: membran (cellemembranen), plasma (cytoplasma), kjerne (cellekjernen), legeme (kjernelegemet), er (endoplasmatisk nettverk (ER)), ribosom (ribosomer), mito (mitokondrie), golgi (golgiapparatet), lyso (lysosom), sentriol (sentrioler)
- `plantecelle` Plantecelle: vegg (celleveggen), membran (cellemembranen), vakuole (vakuolen), kloro (kloroplast), kjerne (cellekjernen), mito (mitokondrie), golgi (golgiapparatet), er (endoplasmatisk nettverk (ER)), plasma (cytoplasma)
- `bakterie` Bakterie: dna (DNA i en ring), plasmid (plasmid), ribosom (ribosomer), plasma (cytoplasma), membran (cellemembranen), vegg (celleveggen), kapsel (kapsel), flagell (flagell), pili (pili)
- `virus` To slags virus: fag (bakteriofag), hode (proteinkappe (kapsid)), fagarv (arvestoff), hale (hale), bein (halefibre), influ (virus med membran), pigg (overflateprotein), hinne (membran), rna (RNA)
- `soppcelle` Soppceller: hatt (sopp), hyfe (hyfer), vegg (cellevegg av kitin), membran (cellemembranen), kjerne (cellekjerne), mito (mitokondrie), vakuole (vakuole), skille (skillevegg med hull), ribosom (ribosomer)
- `storrelser` Fra atom til menneske: atom (atom), glukose (druesukker), protein (protein), virus (virus), bakterie (bakterie), celle (dyrecelle), egg (eggcelle), maur (maur), mus (mus), menneske (menneske), oye (øyet), lys (lysmikroskop), elektron (elektronmikroskop)
- `mikroskop` Lysmikroskop: okular (okular), tubus (tubus), revolver (revolver), objektiv (objektiv), preparat (preparat), bord (objektbord), kondensor (kondensor og blender), lampe (lampe), skrue (grovskrue og finskrue), stativ (stativ), felt (synsfeltet)
- `celler` Celler med ulike oppgaver: nerve (nervecelle), muskel (muskelcelle), blod (røde blodceller), tarm (tarmcelle), blad (bladcelle), rot (rothårcelle)
- `vev` Fra celle til organisme: celle (celle), vev (vev), organ (organ), system (organsystem), organisme (organisme)
- `cellemembran` Cellemembranen: ute (utsiden av cellen), hode (hode som liker vann), hale (haler som skyr vann), kolesterol (kolesterol), kanal (kanalprotein), reseptor (reseptor), kjede (karbohydratkjede), signal (signalstoff), inne (inne i cellen)
- `transport` Transport gjennom cellemembranen: diff (diffusjon), fas (diffusjon gjennom kanal), osm (osmose), aktiv (aktiv transport), membran (cellemembran), atp (ATP)
- `mitokondrie` Mitokondrie: ytre (ytre membran), indre (indre membran), krista (fold (krista)), matriks (matriks), mellom (mellomrom), dna (eget DNA), ribosom (ribosomer)
- `kloroplast` Kloroplast: ytre (ytre membran), indre (indre membran), stroma (stroma), tylakoid (tylakoid), granum (granum), lamell (lamell), stivelse (stivelseskorn), dna (eget DNA)
- `celleaanding` Celleåndingen: glukose (glukose), glykolyse (glykolyse), pyruvat (pyruvat), krebs (krebssyklusen), baerere (elektronbærere), kjede (elektron- transportkjeden), oksygen (oksygen), vann (vann), co2 (karbondioksid)
- `lysreaksjon` Lysreaksjonen i fotosyntesen: lys (lys), ps2 (fotosystem II), vann (vann), oksygen (oksygen), cyt (cytokrom- kompleks), ps1 (fotosystem I), nadph (NADPH), syntase (ATP-syntase), atp (ATP), ioner (hydrogenioner)
- `calvin` Calvin-syklusen: co2 (karbondioksid), rubisko (enzymet rubisko), pga (6 molekyler med 3 karbon (PGA)), energi (ATP og NADPH), g3p (6 molekyler G3P), sukker (ett G3P går ut og blir sukker), rubp (3 molekyler med 5 karbon (RuBP))
- `atp` ATP, cellens energivaluta: atp (ATP (oppladet)), adp (ADP og fosfat (utladet)), base (adenin), ribose (ribose), fosfat (fosfatgrupper), inn (energi fra maten), ut (energi til arbeid)
- `enzym` Slik virker et enzym: enzym (enzym), sete (aktivt sete), substrat (substrat), kompleks (enzym og substrat sammen), produkt (produkter)
- `enzymhemming` Slik kan et enzym bremses: vanlig (substrat), konk (konkurrerende hemmer), allo (allosterisk hemmer), endret (endret form), enzym (enzym)
- `dna` DNA-molekylet: rygg (ryggrad av sukker og fosfat), par (basepar), stor (stor fure), liten (liten fure), at (adenin og tymin), gc (guanin og cytosin)
- `dnabit` En bit av DNA: fosfat (fosfat), sukker (sukker (deoksyribose)), base (base), hbind (hydrogenbindinger), nukleotid (nukleotid), ende (3′-ende)
- `replikasjon` DNA-replikasjon: helikase (helikase), polymerase (DNA-polymerase), gammel (gammel tråd), lede (ledetråd), fragment (Okazaki-fragment), primer (primer), ligase (ligase), spiral (DNA-spiralen)
- `transkripsjon` Transkripsjon: DNA blir til RNA: polymerase (RNA-polymerase), kodende (kodende tråd), templat (templattråd), rna (mRNA), nukleotid (RNA-nukleotider), dna (DNA)
- `spleising` Spleising: RNA blir klart til bruk: ekson (ekson), intron (intron), pre (pre-mRNA), lokke (intronet klippes ut), hette (hette), mrna (ferdig mRNA), hale (poly-A-hale)
- `kodontabell` Den genetiske koden: forste (første base), andre (andre base), tredje (kodon og aminosyre), start (startkodon), stopp (stoppkodon)
- `translasjon` Translasjon: RNA blir til protein: kjede (proteinkjede), stor (ribosom), amino (aminosyre), trna (tRNA), antikodon (antikodon), kodon (kodon), mrna (mRNA)
- `genregulering` Gener kan slås av og på (lac-operonet): polymerase (RNA-polymerase), repressor (repressor), gen (genene for å bruke laktose), regulator (regulatorgen), promotor (promotor), operator (operator), laktose (laktose), mrna (mRNA), enzym (enzymer)
- `epigenetikk` Epigenetikk: pakkingen styrer genene: metyl (metylgruppe), tett (tettpakket DNA), histon (histoner), acetyl (acetylgruppe), apen (åpent DNA), polymerase (RNA-polymerase), mrna (mRNA)
- `kromosom` Fra kromosom til DNA: kromatid (kromatid), sentromer (sentromer), telomer (telomer), kromatin (kromatin), histon (histoner), dna (DNA), gen (gen)
- `karyotype` Alle kromosomene i en celle (karyotype): par (kromosompar), sentromer (sentromer), band (bånd), kjonn (kjønnskromosomer)
- `mitose` Fasene i mitosen: interfase (interfase), profase (profase), metafase (metafase), anafase (anafase), telofase (telofase), celler (to like celler)
- `cellesyklus` Cellesyklusen: g1 (G1: cellen vokser), s (S: DNA kopieres), g2 (G2: siste sjekk), m (M: mitose), kontroll (kontrollpunkt), g0 (G0: hvile)
- `meiosefaser` Fasene i meiosen: start (før delingen), bytte (overkrysning), rekke (parene på rekke), forste (første deling), andre (andre deling), fire (fire kjønnsceller)
- `overkrysning` Overkrysning: mor (kromosom fra mor), far (kromosom fra far), kryss (her bytter de plass), allel (allel), ny (nye blandinger)
- `kryss` Krysning: slik arves en egenskap: p (foreldre (P)), gam (kjønnsceller), f1 (barna (F1)), dom (dominant), vik (vikende), f2 (barnebarna (F2))
- `slektstavle` Slektstavle: rødt hår i en familie: mann (mann), kvinne (kvinne), foreldre (foreldrepar), sosken (søsken), har (har egenskapen), baerer (bærer)
- `pcr` PCR: kopimaskinen for DNA: skille (trådene skilles), primer (primere fester seg), polymerase (DNA-polymerase bygger videre), kopi (dobbelt så mange for hver runde)
- `crispr` CRISPR: gensaksen: cas9 (Cas9), guide (guide-RNA), mal (genet som skal endres), pam (PAM), kutt (kutt), av (genet slås av), ny (ny bit settes inn)
- `plasmid` Genspleising: bakterier som lager insulin: plasmid (plasmid), saks (restriksjonsenzym), gen (genet for insulin), ender (klebrige ender), ny (plasmid med nytt gen), bakterie (bakterie), insulin (insulin)
- `gel` Gelelektroforese: strom (strømkilde), minus (minuspol), pluss (plusspol), bronn (brønner), stor (store biter), liten (små biter), stige (DNA-stige), gel (gel)
- `stamceller` Stamceller: stam (stamcelle), ny (ny stamcelle), nerve (nervecelle), muskel (muskelcelle), blod (røde blodceller), hvit (hvit blodcelle), hud (hudceller)
- `virusformering` Slik lager et virus kopier av seg selv: fest (fester seg), inn (kommer inn), arv (arvestoffet slipper ut), kopi (cellen lager virusdeler), sett (nye virus settes sammen), ut (slipper ut)
- `resistens` Slik blir antibiotikaresistens vanligere: vanlig (vanlig bakterie), motst (resistent bakterie), medisin (antibiotika), overlever (de resistente overlever), former (de formerer seg)
- `kloning` Kloning av et dyr: a (dyret som skal kopieres), b (dyr som gir eggcelle), kropp (kroppscelle), egg (eggcelle uten kjerne), sam (kjernen settes inn), klump (cellene deler seg), foster (ny mor), klon (klon)
- `celledod` Programmert celledød (apoptose): frisk (cellen får signal), krymp (cellen krymper), biter (deles i små pakker), spis (blir spist), ny (en ny celle tar plassen)
- `kreft` Slik oppstår kreft: frisk (friske celler), skade (celle med skadet DNA), svulst (svulst), are (blodåre), spre (celler som sprer seg), hinne (grensen til vevet under)
- `endosymbiose` Slik fikk cellene mitokondrier og kloroplaster: vert (stor celle), bakt (bakterie som bruker oksygen), mito (mitokondrie), cyano (cyanobakterie), kloro (kloroplast), dyr (celle med mitokondrier)
- modell `diffusjon` Diffusjon: partikler sprer seg. Stilles: temp = Temperatur 0–80 °C, stor = Partiklene er sma/store. Tall: temp. Kan spilles av
- modell `osmose` Osmose: celler i saltvann. Stilles: salt = Salt i vannet utenfor 0–3 %. Tall: salt, volum. Kan spilles av
- modell `enzymfart` Hvor fort enzymet arbeider. Stilles: temp = Temperatur 0–80 °C, ph = pH 1–12, enzym = Enzym amylase/pepsin/trypsin. Tall: temp, ph, fart. Kan spilles av
- modell `celledeling` Vanlig celledeling (mitose). Stilles: p = Hvor langt delingen er kommet 0–6. Tall: p, fase. Kan spilles av
- modell `meiose` Reduksjonsdeling (meiose). Stilles: p = Hvor langt delingen er kommet 0–7, vei = Slik legger parene seg a/b. Tall: p, fase. Kan spilles av
- modell `bakterievekst` Bakterier i vekst. Stilles: temp = Temperatur 0–70 °C, mat = Næring mye/lite. Tall: m, antall. Kan spilles av
- modell `proteinbygging` Fra RNA til protein, og hva en mutasjon gjør. Stilles: endring = Endring i genet nei/punkt/stopp/borte. Tall: antall. Kan spilles av
- funksjoner: `F.dna`, `F.krysning`, `F.slektstavle`, `F.gel` (se forklaringen øverst i filen)

## design
Kunst og håndverk: bygg, rom, konstruksjon, klær, tradisjon, design, sted og digitale verktøy (js/bilde.js og js/sim.js forklarer bildene og modellene)  
Alle funksjonene gir en figur (SVG) til teksten. En ukjent id gir en feil som sier hvilke som finnes. b eller maks er bredden på siden,  
navn: true setter navnet under, og alt er teksten for skjermlesere. alt-teksten nevner navnet på tingen: i oppgaver der navnet er svaret,  
må du skrive en egen, f.eks. { alt: "Et bygg" }.  
BYGNINGER  
F.bygg("lavvo", { b: 240, folk: true, navn })   folk: et menneske ved siden av, i riktig størrelse  
F.BYGG.lavvo                        { navn, hvor, nar, materialer, hvorfor }. Id-ene:  
lavvo gamme njalla stabbur laftehus roykstove langhus stavkirke rorbu sjobod naust fyr lave sveitserhus bryggegard bygard funkishus  
blokk rekkehus tun trehus konserthus iglo jurte tipi leirhus pelehus tehus vindtarn gardsromshus insula tempel katedral pyramide  
trappepyramide pagode skyskraper containerhus jordhus trehytte rundhytte bindingsverkshus borg vindmolle drivhus husbat fjellhytte  
kuppelbygg ishotell bambushus  
F.innside("gamme", { navn, tall, spor })   snitt med navn på delene: gamme, lavvo, laftehus, stavkirke, vegg (moderne yttervegg).  
tall: true (alle delene) eller ["torv", …]. Det samme som F.bilde("snitt_gamme") osv.  
F.bygningsdel("tak_sal", { b: 160, navn })  
F.BYGNINGSDEL.tak_sal               { navn, gruppe, om }. Id-ene: tak_sal tak_valm tak_pult tak_flatt tak_mansard tak_torv vindu_kryss  
vindu_smaa vindu_funkis vindu_spiss vindu_rose vindu_tak soyle_dorisk soyle_jonisk soyle_korintisk bue_rund bue_spiss bue_hestesko  
laft grindverk stav bindingsverk betongskjelett  
F.bilde("lafteknute", { navn: true })   slik låser stokkene hverandre  
ROM OG ARBEIDSTEGNINGER  
F.plantegning({ rom, dor, vindu, mobler, mal: "1:100", maalsett, nord, navn, spor })   alt i meter fra øverste venstre hjørne  
rom: [{ x: 0, y: 0, b: 5, h: 4, navn: "Stue" }]  
dor: [{ x: 4, y: 4, vei: "opp", b: .9, heng: "h" }]   x, y er midten av døra på veggen. vei: opp, ned, hoyre, venstre (dit den slår)  
vindu: [{ x: 2.5, y: 0, l: 2 }]   st: true når veggen er loddrett  
mobler: [{ t: "sofa", x: .6, y: 2, r: 270 }]   x, y er midten, r er 0, 90, 180 eller 270. Uten kontroll av om møblene får plass  
spor: "Stue"                      navnet på rommet byttes ut med «?»  
F.plantegn("dor", { navn })         ett tegn alene: dor skyvedor vindu yttervegg innervegg apning nord, og alle møblene  
F.MOBLER                            { navn, b, d } i meter: seng dobbeltseng bord rundtbord stol spisebord sofa skap hylle pult kjokken  
kjoleskap do vask dusj badekar vaskemaskin peis plante teppe trapp  
F.fasade({ b: 9, h: 2.7, etasjer: 1, tak: "sal", takh, vinduer: 3, dor: 1, retning: "sør", maalsett, mal })   tak: sal gavl pult flatt valm  
F.snitt({ b, etasjer, takh, romnavn: ["Stue", "Soverom"], loft, kjeller, trapp, maalsett, folk })  
F.projeksjon("stol", { vis: ["k", "f", "s", "o"], sett, spor, navn })   k skråbilde, f forfra, s fra siden (venstre), o ovenfra  
sett: "o"                         bare ett riss, uten tekst: til «hvilken hører sammen»  
spor: "o"                         risset byttes ut med «?»  
F.PROJEKSJON                        navnene: terning murstein tarn trapp lform tform uform pall kryss bord stol hjorne podium port hus rampe  
prisme tunnel sylinder kjegle kopp pyramide kule. Kuben og noen andre er like fra flere sider  
F.arbeidstegning("krakk", { mal: true, skjul: ["b"], riss: true })   tre riss med mål i mm. skjul: b, h, d, t, hull gir «?»  
F.sammenstilling("krakk", { ut: 1, nr: true })   delene fra hverandre: ut er 0 (satt sammen) til 1  
F.kuttliste("krakk", { material: "furu", skjul: ["antall", "mal"] })   tabell med de samme tallene som arbeidstegningen  
F.ARBEID                            { navn, b, d, h, tykk, deler: [{ navn, antall, lengde, bredde, tykkelse }] }: kasse krakk skrin fuglekasse  
KLÆR, GJENSTANDER OG MØNSTRE  
F.drakt("karasjok", { b: 170, navn })  
F.DRAKT.karasjok                    { navn, hvor, om }. Bunader: hardanger nordland setesdal beltestakk gudbrandsdal trondelag. Gákti (samiske  
klær i bruk, ikke kostymer): kautokeino karasjok lulesamisk sorsamisk. Andre: sari kimono kente kilt hanbok salwar vysjyvanka dirac.  
Tegningene er forenklet, og båndene er nøytrale: ekte bånd og søm hører til steder og familier. Bruk dem ikke som mønster å sy etter  
F.gjenstand("guksi", { b: 170, navn })  
F.GJENSTAND.guksi                   { navn, samisk (nordsamisk, eller tomt), materialer, bruk }: guksi nahppi komse niibi komager band kiste tine  
olbolle mangletre tvare rokk primstav solje neverkont kurv hardangerduk korssting selbuvott lusekofte  
F.ornament("ranke", { regel: true, navn })   regel: grunnformen, hva som gjøres med den, og mønsteret som blir til  
F.ORNAMENT.ranke                    { navn, sted, om, op }. op: speil, speil4 (to ganger), drei, glid (skyv og speil), halv (snu på hodet), skyv  
ranke akantus drage karveskurd trekantsnitt rosemaling selburose islamsk seksstjerne keltisk flettebaand gresk lopendehund seigaiha  
asanoha shippo dwennimmen sankofa akoma boteh lotus kawung trapp sikksakk sankthans grindvev arabesk  
DESIGN OG TING  
F.stol("pinnestol", { b: 140, navn })   typer, ikke bestemte stoler. F.STOL.pinnestol = { navn, om }: krakk trebeint pinnestol lenestol  
gyngestol spisestol sofa benk kontorstol barkrakk klappstol barnestol kubbestol sekkestol parkbenk fluktstol  
F.designsteg({ her: "skisse", spor: "prove", navn, midt })   sirkelen. her: ring rundt steget, spor: steget blir «?»  
F.DESIGNSTEG                        { navn, om }: forsta ide skisse lage prove forbedre  
F.skisse("lampe", 1, { b: 200, navn })   lampe, ryggsekk, krakk, flaske. Runde 1 rask skisse, 2 med notater, 3 ren strek og mål, 4 ferdig  
F.ergonomi("hand", { valg: "passe", navn })   hand (hånd og håndtak) eller sitte (sittehøyde). valg: liten, passe, stor.  
Haken og krysset vises alltid: til spørsmål brukes navn: false og en alt som ikke røper svaret  
F.livslop({ ting: "tskjorte", avfall: true, spor: "reparer" })   tskjorte, krakk, flaske, mobil.  
Steg: ravare lage frakt bruk reparer gjenvinn. avfall: false tar bort søpla.  
For flaska heter reparer «Ombruk»  
F.reparasjon("sokk", "begge", { navn })   "for", "etter" eller "begge": jakke krus knapp sokk fjol. F.REPARASJON.sokk = { navn, hvordan }  
navn: false tar bort navnet og «Før»/«Etter», og da røper heller ikke alt hva det er  
F.oppsirkulert("jeans", { vis: "begge", navn })   vis: "fra", "til" eller "begge". navn: false som over. F.OPPSIRKULERT.jeans = { fra, til }: blikkboks jeans pall  
glass melkekartong tskjorte stige sykkelslange skuff sokk dekk  
F.vaskemerke("vask30", { b: 90, navn })   F.VASKEMERKE.vask30 er forklaringen: vask30 vask40 vask60 skansom30 handvask ikkevask blek  
ikkeblek trommellav trommel ikketrommel heng ligg strykkald strykmiddels strykvarm ikkestryk rens ikkerens  
STED OG UTSTILLING  
F.byrom({ etter: true })            et torg. Uten valg er det tomt («før»). Slå på hver for seg: benk, rampe, lys, traer, ledelinjer, folk  
F.utstilling({ hoyde: "passe", lys, merkelapp, jevnt, luft, maal })   hoyde: passe, hoy, lav. De andre er true: sett false for å gjøre den  
svakere. maal: true viser øyehøyden  
F.gatekunst({ ferdig: 1, folk })    et oppdiktet veggmaleri på en lovlig vegg. ferdig: 0 til 1, resten er skisse  
F.bilde("verksted"), F.bilde("galleri"), F.bilde("museum")  
DIGITALE VERKTØY  
F.bilde("skriver3d"), F.bilde("laserkutter"), F.bilde("broderimaskin"), F.bilde("mikrokort")  
F.krets_tekstil({ paa: true, feil: "", navn })   sydd krets. paa: bryteren. feil: "kort" (kortslutning) eller "snudd" (lyset feil vei)  
MODELLER (F.sim)  
sammenstilling  ting (kasse krakk skrin fuglekasse), ut 0–100 %  
fagverk         form (uten, med, kryss), kraft 0–10: firkanten blir skeiv, trekanten står  
bru             type (bjelke bue fagverk henge), last 0–6 biler. Rødt er trykk, blått er strekk. Forenklet  
taarn           fot 2–12 cm, vekt (nede midt oppe), vind 0–20 m/s: står det?  
papirprofil     form (flat kant bue brettet ror), last 0–30 klosser på 10 g. Tallene er eksempler, ikke målinger  
utstillingsrom  hoyde 80–230 cm (midten av bildet), avstand 50–400 cm, hvem (voksen barn rullestol). Avlesningen sier «i øyehøyde» innenfor 10 cm, så bruk maal: { hoyde: [øyehøyde − 10, øyehøyde + 10] }  
lagvis          lag .1–.4 mm, overheng 0–90°, stotte (uten, med)
- `snitt_gamme` Inne i en torvgamme: torv (torv), never (never), bjelker (buede bjelker), tverr (tverrbjelke), rokhull (røykhull), ild (ildsted (árran)), skinn (skinn og kvister), stein (steiner), raft (raftestenger)
- `snitt_lavvo` Inne i en lavvo: stenger (stenger), duk (duken), rokhull (røykhull), ild (ildsted (árran)), kjele (kjele), skinn (reinskinn på ris), boassu (boaššu), luft (trekk)
- `snitt_laftehus` Et laftet hus skåret gjennom: torv (torv), never (never), torvhald (torvhald), as (åser), stokk (tømmerstokk), mose (mose), medfar (medfar), svill (svillstokk), golv (gulv), stein (grunnmur)
- `snitt_stavkirke` Stavkirke skåret gjennom: stav (stav), svill (svill), stein (steiner), kors (andreaskors), knaer (bueknær), sperrer (takstol), spon (takspon), sideskip (sideskip), sval (svalgang)
- `snitt_vegg` En moderne yttervegg i lag: kledning (kledning), luft (lekter og luft), vind (vindsperre), iso (isolasjon), stender (stender), damp (dampsperre), plate (innvendig plate)
- `lafteknute` Slik låser stokkene i en laft hverandre: hode (novhode), hakk (hakk), hals (novhals), medfar (medfar med mose), stokk (stokk på vei ned), tyngde (tyngden)
- `galleri` I galleriet: verk (kunstverk), lys (lyskaster), merke (merkelapp), skulptur (skulptur på sokkel), publikum (publikum)
- `museum` På museet: monter (monter), gjenstand (gjenstand), tekst (skilt med tekst), maaler (måler), drakt (drakt i svakt lys), guide (formidler)
- `verksted` I verkstedet: tavle (verktøytavle), benk (høvelbenk), tvinge (tvinge), briller (vernebriller), forstehjelp (førstehjelp), avsug (avsug), gulv (ryddig gulv)
- `skriver3d` 3D-skriver: spole (spole med tråd), dyse (varm dyse), lag (lag på lag), plate (byggeplate), skinne (skinner), skjerm (skjerm)
- `laserkutter` Laserkutter: lokk (lokk med vernefilter), hode (hode med linse), strale (laserstråle), plate (plate), avsug (avsug), stopp (nødstopp)
- `broderimaskin` Digital symaskin til broderi: ramme (broderiramme), naal (nål), traad (tråd), skjerm (skjerm), stoff (stoff med vlies under)
- `mikrokort` Kretskort med lys og sensor: lys (lysdioder), knapp (knapp), sensor (sensor), hjerne (mikrokontroller), pinner (tilkobling), strom (strøm)
- modell `sammenstilling` Delene glir fra hverandre. Stilles: ting = Ting kasse/krakk/skrin/fuglekasse, ut = Fra hverandre 0–100 %. Tall: deler
- modell `fagverk` Firkant eller trekant?. Stilles: form = Ramme uten/med/kryss, kraft = Dytt 0–10. Tall: skjevhet
- modell `bru` Fire slags bruer. Stilles: type = Bru bjelke/bue/fagverk/henge, last = Biler 0–6. Tall: last
- modell `taarn` Står tårnet?. Stilles: fot = Bredde på foten 2–12 cm, vekt = Tyngst nede/midt/oppe, vind = Vindkast 0–20 m/s. Tall: vinkel, faller. Kan spilles av
- modell `papirprofil` Hva bærer papiret?. Stilles: form = Form flat/kant/bue/brettet/ror, last = Klosser på 10 g 0–30. Tall: vekt
- modell `utstillingsrom` Heng opp et bilde. Stilles: hoyde = Midten av bildet 80–230 cm, avstand = Avstand 50–400 cm, hvem = Den som ser voksen/barn/rullestol. Tall: vinkel, hoyde
- modell `lagvis` 3D-utskrift lag på lag. Stilles: lag = Laghøyde 0.1–0.4 mm, overheng = Overheng 0–90 °, stotte = Støtte uten/med. Tall: lag. Kan spilles av
- funksjoner: `F.BYGG`, `F.bygg`, `F.innside`, `F.BYGNINGSDEL`, `F.bygningsdel`, `F.plantegning`, `F.MOBLER`, `F.plantegn`, `F.fasade`, `F.snitt`, `F.PROJEKSJON`, `F.projeksjon`, `F.sammenstilling`, `F.kuttliste`, `F.ARBEID`, `F.arbeidstegning`, `F.DRAKT`, `F.drakt`, `F.GJENSTAND`, `F.gjenstand`, `F.ornament`, `F.ORNAMENT`, `F.STOL`, `F.stol`, `F.DESIGNSTEG`, `F.designsteg`, `F.SKISSE`, `F.skisse`, `F.ergonomi`, `F.livslop`, `F.REPARASJON`, `F.reparasjon`, `F.OPPSIRKULERT`, `F.oppsirkulert`, `F.VASKEMERKE`, `F.vaskemerke`, `F.utstilling`, `F.byrom`, `F.gatekunst`, `F.krets_tekstil` (se forklaringen øverst i filen)

## dyr
Stjernereisen: dyrene (js/bilde.js forklarer hvordan bildene er laget)  
F.dyr("rev", { b: 120 })            én art, fra siden, med hodet mot venstre. b er bredden i piksler. Alle er tegnet i en ramme på 240 x 200  
snu: true                         hodet mot høyre  
tett: true                        rammen følger dyret (ellers er alle rammene like store, så de står pent ved siden av hverandre)  
skygge: false                     uten skyggen på bakken  
x, y                              gir en <svg> som kan settes rett inn i en annen tegning: s += F.dyr("hare", { x: 40, y: 90, b: 80 })  
alt: "…"                          tekst for skjermlesere (ellers «Tegning av et dyr», så navnet ikke røpes)  
F.dyrinfo.rev                       { navn: "rev", art: "en", gruppe: "pattedyr", latin: "Vulpes vulpes" }  
F.dyrinfo                           alle artene. Object.keys(F.dyrinfo).filter(k => F.dyrinfo[k].gruppe === "fugl")  
gruppene: pattedyr, fugl, fisk, amfibium, krypdyr, insekt, edderkoppdyr, krepsdyr, bløtdyr, leddorm, nesledyr, pigghud, mangefoting  
Slik er dyrene laget: K("x,y x,y …") lager en myk kurve gjennom punktene. Bak et punkt kan det stå * (hjørne), ~3 (pels langs kanten  
videre, 3 lang, i retningen man tegner) og ^3 (pels som ligger mot retningen man tegner).
- `fugl` Fuglens kropp: nebb (nebb), oye (øye), ore (øre), bryst (bryst), buk (buk), rygg (rygg), dekk (dekkfjær), sving (svingfjær), stjert (stjert), fot (fot)
- `fuglefjaer` En fjær: fane (fane), skaft (skaft), penn (fjærpenn), dunkant (dun nederst), straler (stråler), kroker (små kroker), dunfjaer (dunfjær)
- `fisk` Fiskens kropp: gjeller (gjeller), rygg (ryggfinne), fett (fettfinne), hale (halefinne), blaere (svømmeblære), ryggrad (ryggrad), hjerte (hjerte), bryst (brystfinne), buk (bukfinne), gatt (gattfinne), side (sidelinje)
- `insekt` Insektets kropp: antenne (antenne), oye (fasettøye), forvinge (forvinge), bakvinge (bakvinge), bein (bein), kurv (pollenkurv), hode (hode), bryst (bryst), bakkropp (bakkropp), brodd (brodd)
- `edderkopp` Edderkoppens kropp: bein (bein), nett (nett), foler (følere), oye (øyne), gift (giftkjever), forkropp (forkropp), bakkropp (bakkropp), spinn (spinnvorter)
- `sommerfugllos` Sommerfuglens livsløp: egg (egg), larve (larve), puppe (puppe), voksen (voksen sommerfugl)
- `frosklos` Froskens livsløp: egg (egg), rumpetroll (rumpetroll), bakbein (bakbein vokser ut), unge (froskunge), voksen (voksen frosk)
- `virveldyr` De fem gruppene av virveldyr: fisk (fisker), amfibium (amfibier), krypdyr (krypdyr), fugl (fugler), pattedyr (pattedyr), ryggrad (ryggrad)
- `leddyr` De fire gruppene av leddyr: insekt (insekter), edderkoppdyr (edderkoppdyr), krepsdyr (krepsdyr), mangefoting (mangefotinger)
- `honelos` Fra egg til høne: hone (høne), egg (egg), foster (foster i egget), klekking (klekking), kylling (kylling)
- `lakslos` Laksens livsløp: rogn (rogn), yngel (plommesekkyngel), parr (lakseunge), smolt (smolt), hav (laks i havet), gyte (gytelaks)
- `nebb` Ulike nebb til ulik mat: orn (ørn), dompap (dompap), and (and), spove (storspove), spett (flaggspett), hegre (gråhegre)
- `spor` Dyrespor i snø: hare (hare), rev (rev), elg (elg), ekorn (ekorn), gaupe (gaupe), rype (rype)
- `forbein` Samme knokler i ulike forbein: overarm (overarmsbein), spole (spolebein), albue (albuebein), handrot (håndrotsbein), fingre (fingerbein), menneske (menneske), katt (katt), hval (hval), flaggermus (flaggermus)
- `tilpasning` Haren om sommeren og om vinteren: sommer (sommerpels), vinter (vinterpels), fotter (store bakføtter), orer (ører)
- `samhandling` Rovdyr og bytte: rovdyr (rovdyr), bytte (bytte), framover (øyne som ser framover), side (øyne på siden), skjul (skjulested), spor (spor)
- `dyrehold` Et godt hønsehus: vagle (vagle), reir (reir), lys (vindu), stro (strø), vann (vann), mat (fôr), plass (plass ute), sand (sandbad)
- `bitavle` En tavle fra bikuben: honning (honning), pollen (pollen), egg (egg), larve (larve), lokk (celler med lokk), dronning (dronning), arbeider (arbeider), drone (drone)
- `bikube` En bikube: tak (tak), skatt (skattekasse), gitter (gitter), yngel (yngelrom), tavle (voksceller), flyhull (flyhull), brett (flybrett), bier (arbeidere)
- `pattedyr` En revemor og ungene hennes: orer (ører), pels (pels), vaerhar (værhår), unger (unger), melk (melk), hi (hi)
- `egget` Inni et hønseegg: skall (skall), hinne (skallhinner), luft (luftrom), hvite (eggehvite), plomme (plomme), kim (kimskive), snor (eggesnor)
- `pusteorganer` Slik får dyr oksygen: gjeller (gjeller), fisk (fisk), anderor (ånderør), insekt (insekt), hud (huden), mark (meitemark), lunger (lunger), pattedyr (pattedyr)
- `dyrehjerter` Hjerter hos ulike dyr: fisk (fisk), frosk (amfibium), pattedyr (pattedyr), gjeller (gjeller), hudlunge (lunger og hud), lunger (lunger), forkammer (for- kammer), kammer (hjerte- kammer), vegg (skillevegg), kropp (kroppen)
- `dyretenner` Tenner som passer til maten: rev (rev: kjøtteter), sau (sau: planteeter), bever (bever: gnager), bjorn (bjørn: alteter), hjorne (hjørnetann), rov (rovtann), jeksler (jeksler), plate (plate uten tenner), for (fortenner), bjornjeksel (brede jeksler)
- funksjoner: `F.dyrinfo`, `F.dyr` (se forklaringen øverst i filen)

## esbilder
Bilder til spansk: hjemmet, skolen, byen, folk, kropp, klær, mat, dyr, vær, steder og fester (js/bilde.js forklarer bildene). Planen må ha tegn: ["esbilder"]  
SAMTALE   F.esDialog([["Lucía", "¡Hola! ¿Qué tal?"], ["Mateo", "Muy bien, gracias."]], { nb: ["Hei! Hvordan går det?", "Veldig bra, takk."] })  
Snakkebobler annenhver side, med portrett. nb: norsk tekst smått under hver replikk (utelat den, eller bruk null på en replikk, når eleven skal forstå selv). **fet** og hull (____) kan brukes i replikkene.  
maks: største bredde i piksler (460). navn: false tar bort navnene over boblene  
PORTRETT  F.esFolk("Lucía", { b: 90 })   hode og skuldre, b er bredden i piksler. humor: se es-emociones (contento, triste …). alt: egen tekst til skjermlesere  
De faste personene ser alltid slik ut (bruk det når utseendet beskrives):  
Lucía   langt, mørkebrunt hår, brune øyne, rød genser, små øreringer  
Mateo   kort, rett, svart hår, brune øyne, grønn hettegenser  
Camila  krøllete, svart hår med gult hårbånd, mørke øyne, dongerijakke og hvit t-skjorte  
Thiago  tykt, bølgete, brunt hår, grønne øyne, briller, lyseblå genser  
Jonas   kort, lyst hår, blå øyne, fregner, mørkeblå genser  
Amina   lange, svarte fletter, brune øyne, lilla genser  
Også: Hugo (broren til Lucía), Andrés (tvillingbroren til Camila), Carmen (mormoren til Mateo), og rollene Camarero, Camarera, Dependiente, Dependienta, Médico, Médica, Profesor, Profesora, Madre, Padre, Abuelo, Abuela.  
Andre navn får en nøytral figur med forbokstaven. Alle navnene som er tegnet, står i F.ESFOLK  
BILDER MED DELER   F.bilde("es-casa", { navn: true }). Nøklene (skilles med komma):  
es-animales   perro, gato, conejo, tortuga, pajaro, pez, caballo, vaca, cerdo, gallina  
es-emociones  contento, triste, enfadado, cansado, nervioso, sorprendido, enamorado, aburrido   (gutter. { jenter: true } gir jenter; da passer ikke navnene på -o)  
es-cara       pelo, ojo, nariz, boca, oreja, diente, ceja, mejilla          es-cuerpo   cabeza, cuello, hombro, brazo, mano, dedo, barriga, espalda, pierna, rodilla, pie  
es-familia    abuelo, abuela, padre, madre, tio, tia, perro, hermano, lucia, prima  
es-casa       tejado, balcon, dormitorio, pasillo, bano, salon, escalera, cocina, garaje, jardin  
es-dormitorio ventana, espejo, estanteria, puerta, armario, cama, ordenador, lampara, escritorio, silla, alfombra  
es-cocina     nevera, fregadero, horno, silla, mesa, plato, vaso, tenedor, cuchillo, cuchara  
es-clase      pizarra, reloj, silla, mochila, papelera, libro, cuaderno, estuche, lapiz, boligrafo, regla, tijeras, mesa  
es-ropa       abrigo, chaqueta, vestido, camiseta, jersey, pantalones, falda, bufanda, calcetines, gorra, zapatos, zapatillas  
es-ciudad     estacion, museo, banco, hospital, iglesia, plaza, farmacia, cine, parque, supermercado, cafeteria, parada, escuela, aqui  
es-fruteria   manzana, platano, naranja, limon, fresa, uva, sandia, tomate, zanahoria, lechuga, patata, cebolla  
es-cafe       cafe, zumo, agua, helado, bocadillo, tortilla, cuenta, churros, chocolate  
es-tiempo     sol, lluvia, nieve, viento, nubes, tormenta, calor, frio  
es-calle      avion, barco, tren, autobus, taxi, semaforo, coche, moto, bicicleta, metro  
es-deportes   futbol, baloncesto, natacion, tenis, ciclismo, esqui, baile, guitarra  
es-dia        despertarse, levantarse, ducharse, desayunar, clase, comer, deberes, deporte, cenar, acostarse  
es-muertos    papel, foto, vela, calavera, pan, flores  
BILDER UTEN DELER (navn, altså teksten til skjermlesere, sier ikke hvilket sted det er)  
Steder: es-alhambra, es-sagrada, es-machu, es-chichen, es-habana, es-andes. Fester og dans: es-reyes, es-pinata, es-flamenco, es-tango. Mat: es-paella, es-tacos, es-tapas
- `es-animales` Dyr på gården: pajaro (el pájaro), caballo (el caballo), vaca (la vaca), cerdo (el cerdo), gallina (la gallina), perro (el perro), gato (el gato), conejo (el conejo), tortuga (la tortuga), pez (el pez)
- `es-emociones` Åtte ansikter med ulike følelser: contento (contento), triste (triste), enfadado (enfadado), cansado (cansado), nervioso (nervioso), sorprendido (sorprendido), enamorado (enamorado), aburrido (aburrido)
- `es-cara` Et ansikt: pelo (el pelo), ceja (la ceja), ojo (el ojo), oreja (la oreja), nariz (la nariz), mejilla (la mejilla), boca (la boca), diente (el diente)
- `es-cuerpo` Kroppen forfra og bakfra, med en forstørret hånd: cabeza (la cabeza), cuello (el cuello), hombro (el hombro), brazo (el brazo), barriga (la barriga), pierna (la pierna), rodilla (la rodilla), pie (el pie), espalda (la espalda), mano (la mano), dedo (el dedo)
- `es-familia` Stamtreet til Lucía: abuelo (el abuelo), abuela (la abuela), padre (el padre), madre (la madre), tio (el tío), tia (la tía), perro (el perro), hermano (el hermano), lucia (Lucía), prima (la prima)
- `es-casa` Et hus sett innenfra: tejado (el tejado), balcon (el balcón), dormitorio (el dormitorio), pasillo (el pasillo), bano (el baño), salon (el salón), escalera (la escalera), cocina (la cocina), garaje (el garaje), jardin (el jardín)
- `es-dormitorio` Et soverom: ventana (la ventana), espejo (el espejo), estanteria (la estantería), puerta (la puerta), armario (el armario), cama (la cama), ordenador (el ordenador), lampara (la lámpara), escritorio (el escritorio), silla (la silla), alfombra (la alfombra)
- `es-cocina` Et kjøkken med dekket bord: nevera (la nevera), fregadero (el fregadero), horno (el horno), silla (la silla), mesa (la mesa), plato (el plato), vaso (el vaso), tenedor (el tenedor), cuchillo (el cuchillo), cuchara (la cuchara)
- `es-clase` Et klasserom med skolesaker på en pult: pizarra (la pizarra), reloj (el reloj), silla (la silla), mochila (la mochila), papelera (la papelera), libro (el libro), cuaderno (el cuaderno), estuche (el estuche), lapiz (el lápiz), boligrafo (el bolígrafo), regla (la regla), tijeras (las tijeras), mesa (la mesa)
- `es-ropa` Klær i et klesskap: abrigo (el abrigo), chaqueta (la chaqueta), vestido (el vestido), camiseta (la camiseta), jersey (el jersey), pantalones (los pantalones), falda (la falda), bufanda (la bufanda), calcetines (los calcetines), gorra (la gorra), zapatos (los zapatos), zapatillas (las zapatillas)
- `es-ciudad` Kart over en by, med en rød nål der du står: estacion (la estación), museo (el museo), banco (el banco), hospital (el hospital), iglesia (la iglesia), plaza (la plaza), farmacia (la farmacia), cine (el cine), parque (el parque), supermercado (el supermercado), cafeteria (la cafetería), parada (la parada), escuela (la escuela), aqui (aquí)
- `es-fruteria` En torgbod med frukt og grønnsaker: manzana (la manzana), platano (el plátano), naranja (la naranja), limon (el limón), fresa (la fresa), uva (la uva), sandia (la sandía), tomate (el tomate), zanahoria (la zanahoria), lechuga (la lechuga), patata (la patata), cebolla (la cebolla)
- `es-cafe` Mat og drikke på et kafébord: cafe (el café), zumo (el zumo), agua (el agua), helado (el helado), bocadillo (el bocadillo), tortilla (la tortilla), cuenta (la cuenta), churros (los churros), chocolate (el chocolate)
- `es-tiempo` Åtte bilder av været: sol (el sol), lluvia (la lluvia), nieve (la nieve), viento (el viento), nubes (las nubes), tormenta (la tormenta), calor (el calor), frio (el frío)
- `es-calle` Trafikk i en by: avion (el avión), barco (el barco), tren (el tren), autobus (el autobús), taxi (el taxi), semaforo (el semáforo), coche (el coche), moto (la moto), bicicleta (la bicicleta), metro (el metro)
- `es-deportes` Åtte bilder av ungdommer som driver med ulike ting: futbol (el fútbol), baloncesto (el baloncesto), natacion (la natación), tenis (el tenis), ciclismo (el ciclismo), esqui (el esquí), baile (el baile), guitarra (la guitarra)
- `es-dia` Dagen til Lucía i ti ruter: despertarse (despertarse), levantarse (levantarse), ducharse (ducharse), desayunar (desayunar), clase (ir a clase), comer (comer), deberes (hacer los deberes), deporte (hacer deporte), cenar (cenar), acostarse (acostarse)
- `es-alhambra` En rødlig borg med firkantede tårn på en skogkledd høyde, med snøkledde fjell bak
- `es-sagrada` En stor kirke med mange høye, spisse tårn, speilet i en dam
- `es-machu` Ruinene av en by av stein høyt oppe i fjellene, med en bratt fjelltopp bak
- `es-chichen` En trappepyramide av stein med ni avsatser og en trapp midt på
- `es-habana` En strandpromenade med fargerike, gamle hus og veteranbiler
- `es-andes` Høye fjell med snø, en innsjø og en gjeter med lamaer
- `es-muertos` Et pyntet alter til minne om døde i familien: papel (el papel picado), foto (la foto), vela (la vela), calavera (la calavera), pan (el pan de muerto), flores (las flores)
- `es-reyes` Tre konger på en pyntet vogn kaster godteri til barna om kvelden
- `es-pinata` Barn slår på en pyntet stjerne med sju spisser som henger i et tau
- `es-flamenco` En danser i lang, rød kjole med volanger, med gitarist og en som klapper
- `es-tango` Et par danser på et torg om kvelden mens en musiker spiller bandoneon
- `es-paella` En stor panne med gul ris, kylling og grønne bønner, sett litt ovenfra
- `es-tacos` Tre sammenbrettede maislefser med fyll på et fat, med sauser og lime rundt
- `es-tapas` En bardisk med mange små retter på hvert sitt fat
- funksjoner: `F.ESFOLK`, `F.esFolk`, `F.esDialog` (se forklaringen øverst i filen)

## esverden
Bilder til spansk på VG1 og VG2 (F.bilde), til samfunn, historie, kultur, arbeid og litteratur.  
Bruk:  F.bilde("es-debate", { navn: true })             alle delene med navn, trykk for å høre og lese en setning  
F.bilde("es-debate")                                      uten navn, som i en oppgave  
F.bilde("es-salar", { navn: ["volcan", "camion"] })       bare noen av navnene  
F.bilde("es-mapasur", { kompass: false })                 uten kompassrosa  
Planen må ha  tegn: ["esverden"].  alt-teksten (navn) er på norsk og sier ikke hva tingene heter på spansk.  
Id-ene og nøklene på delene:  
es-mapasur        sur, norte, ecuador, pacifico, atlantico  
es-tenochtitlan   lago, templo, calzada, chinampa, canoa, montanas  
es-quipu          cuerdaprincipal, cuerda, nudo  
es-rodaje         directora, camara, actriz, foco, guion, claqueta  
es-portada        cabecera, fecha, titular, entradilla, foto, pie, columna  
es-entrevista     entrevistadora, candidato, curriculum, mesa, reloj  
es-debate         moderador, publico, microfono, atril  
es-piso           habitacion, salon, cocina, lavadora, terraza, buzon  
es-panuelos       panuelo, piramide, edificio, plaza  
es-salar          volcan, salar, piscinas, camion, flamencos  
es-cafetal        cosecha, secado, barco, taza  
es-bosque         arbol, rio, casa, canoa, tala  
es-mural          mural, muralista, andamio, pintura  
es-estacion       autobus, panel, despedida, banco, maleta  
es-barco          cerros, barco, pasajeros, muelle  
es-manifestacion  pancarta, altavoz (navnet er «el megáfono»), gente, calle  
es-teatro         telon, actores, escenario, publico  
Tekst som står fast i tegningene (vises også uten navn): avisa (es-portada), «¿Móvil en clase?» (es-debate), «SALIDAS» og  
stedene (es-estacion), «AGUA PARA TODOS» (es-manifestacion) og «BIBLIOTECA» (es-portada). Avisa, byen og sakene er oppdiktet.  
Det historiske: Tenochtitlan er sett fra vest, med Tlalocs helligdom til venstre og Huitzilopochtlis til høyre. Skautene på Plaza de Mayo er malt i en  
ring rundt pyramiden. Skipet i 1939 er tegnet etter slike lasteskip som Winnipeg, og er ikke en nøyaktig gjengivelse. Ingen ekte personer er tegnet.  
Filen er en blokk uten nye globale navn. Hjelperne er de samme som i tegn/esbilder.js, for tegnefilene lastes hver for seg.
- `es-mapasur` Et kart over et kontinent, tegnet med en uvanlig retning opp: sur (el sur), norte (el norte), ecuador (el ecuador), pacifico (el océano Pacífico), atlantico (el océano Atlántico)
- `es-tenochtitlan` En stor by på en øy i en innsjø, sett ovenfra, med et høyt byggverk i midten og fjell bak: montanas (las montañas), lago (el lago), templo (el templo), calzada (la calzada), chinampa (la chinampa), canoa (la canoa)
- `es-quipu` Mange snorer med knuter henger ned fra en tykk, vannrett snor: cuerdaprincipal (la cuerda principal), cuerda (la cuerda), nudo (el nudo)
- `es-rodaje` En gruppe mennesker arbeider med kamera og lys i en gammel gate om kvelden: directora (la directora), camara (la cámara), actriz (la actriz), foco (el foco), guion (el guion), claqueta (la claqueta)
- `es-portada` Forsiden av en spansk avis med overskrift, bilde og spalter: cabecera (la cabecera), fecha (la fecha), titular (el titular), entradilla (la entradilla), foto (la foto), pie (el pie de foto), columna (la columna)
- `es-entrevista` To mennesker snakker sammen ved et skrivebord på et kontor: entrevistadora (la entrevistadora), candidato (el candidato), curriculum (el currículum), mesa (la mesa), reloj (el reloj)
- `es-debate` To ungdommer står på hver sin side av en scene, en person sitter mellom dem, og folk ser på: moderador (el moderador), microfono (el micrófono), atril (el atril), publico (el público)
- `es-piso` Et hus i snitt der fire unge bor sammen: habitacion (la habitación), salon (el salón), cocina (la cocina), lavadora (la lavadora), terraza (la terraza), buzon (el buzón)
- `es-panuelos` Hvite tegn er malt på bakken på en stor plass foran et rosa bygg: panuelo (el pañuelo), piramide (la pirámide), edificio (el edificio), plaza (la plaza)
- `es-salar` En hvit slette i en ørken med fargede dammer, en lastebil, rosa fugler og et fjell: volcan (el volcán), salar (el salar), piscinas (las piscinas), camion (el camión), flamencos (los flamencos)
- `es-cafetal` Fire ruter som viser veien fra bær på en busk til en varm drikk: cosecha (1. la cosecha), secado (2. el secado), barco (3. el barco), taza (4. la taza)
- `es-bosque` En elv i regnskogen med et hus på påler, en båt, et stort tre og et område uten trær: arbol (el árbol), rio (el río), casa (la casa), canoa (la canoa), tala (la tala)
- `es-mural` En person på et stillas maler et stort, fargerikt bilde på en husvegg: mural (el mural), muralista (la muralista), andamio (el andamio), pintura (la pintura)
- `es-estacion` Folk venter, reiser og klemmer hverandre på en stasjon tidlig om morgenen: autobus (el autobús), panel (el panel), despedida (la despedida), banco (el banco), maleta (la maleta)
- `es-barco` Et stort skip fullt av folk kommer inn til en by med fargerike hus i bratte åser: cerros (los cerros), barco (el barco), pasajeros (los pasajeros), muelle (el muelle)
- `es-manifestacion` Mange mennesker går rolig sammen i en gate og holder opp et banner og plakater: pancarta (la pancarta), altavoz (el megáfono), gente (la gente), calle (la calle)
- `es-teatro` To mennesker i gamle drakter på en scene, og folk som sitter og ser på: telon (el telón), actores (los actores), escenario (el escenario), publico (el público)

## folk
Folk, dyr, hus og skrivelinjer til bøkene for de yngste (førskole–4. trinn). Selen Selma og barna Leo, Mira, Omar (rullestol) og Una kommer fra Norsk 1  
og går igjen i bøkene, så barnet kjenner dem. Boka må ha tegn: ["folk"]. Alt ligger i F.folk:  
const { person, selma, hode, G, P, C, E, R, TX, EM, scene, bg, sjo, serie, bilder, skrivTil, … } = F.folk;  
scene(1000, 560, bg(1000, 560, "#cdeaf7", "#8fc47a", 380) + G(300, 500, 1, person("leo", { munn: "ler", h: [44, -90] })) + G(560, 500, 1, selma()), "Beskrivelse")  
Hver tegning står med føttene i (0, 0), og G(x, y, størrelse, tegning, { speil, snu }) setter den på plass.  
- person(navn, { v, h: hendene [x, y], munn: smil ler o sur trist rolig tunge, oye: aapen lukket stor ned, se, sitt, over, under }): leo mira omar una far mamma mor ahkku nabo laerer bib sjafor,  
eller et eget utseende { hud, haar, fris, genser, bukse, sko, voksen }. Omar er i rullestol: { gaa: true } tegner uten  
- dyr: selma selvann maake mus katt hane hund sau geit flue fisk sild trollet krok. Ting: is sol sky tre gran hus blokk baat badekar sekk boka kake buss telt sopp blomst brygge boble  
- ark med oppgaver, alle 1000 brede: ruter velg strekTil skrivTil jaNei bilder bokstavrute tegn (tom tegneramme) serie (tegneserie) spor (skriverader å spore), kort og plakat (bokstavene)
- funksjoner: `F.folk` (se forklaringen øverst i filen)

## fysikk
Stjernereisen: illustrasjoner og modeller til fysikk (js/bilde.js og js/sim.js forklarer hvordan de er laget)  
Faste farger: tyngde blå, normalkraft grønn, friksjon og luftmotstand rød, trekk og skyv oransje, snordrag og fjærkraft lilla, oppdrift turkis, fart rosa, akselerasjon brun.  
Funksjoner som tåler alle rimelige verdier (valgene står foran hver av dem):  
F.krefter({ ting: "kasse", G: 200, N: 200, F: 80, R: 60 })         krefter på en ting, også på skråplan  
F.fartsgraf({ slag: "v", punkter: [[0, 0], [4, 8], [10, 8]] })     fart, strekning eller akselerasjon mot tid  
F.termometer(21, { min: -20, maks: 50, kelvin: false })            termometer man leser av, også digitalt  
F.energikjede([["sol", "strålingsenergi"], ["plante", "kjemisk energi"]], { tap: true })   og F.energiting("sol") for ett ikon  
F.sankey({ inn: ["bensin", 100], ut: [["bevegelse", 25, true], ["varme", 75]], ting: "bil" })   energiflyt og virkningsgrad  
F.bro("bue", { krefter: true })                                    bjelke, bue, fagverk, heng, skraastag  
F.maaler("kraftmaler", 3.4)                                        kraftmaler, stoppeklokke, linjal, voltmeter, amperemeter, multimeter, vekt  
F.usikkerhet({ data: [2.31, 2.35, 2.29], enhet: "s" })             målinger med spredning, og F.usikkerhetTall(data)  
F.forsoksgraf({ punkter: [[1, 2.1], [2, 3.9]], feil: 0.3 })        målepunkter med beste rette linje, og F.lineaer(punkter)
- `krefter` Kreftene på en kasse som blir dratt: normalkraft (normalkrafta), tyngde (tyngdekrafta), trekkraft (trekkrafta), friksjon (friksjonen), snor (snora), gulv (gulvet)
- `fri` Fra virkelighet til kraftfigur: situasjon (situasjonen), punkt (sleden som et punkt), N (normalkraft N), G (tyngde G), S (snordrag S), R (friksjon R)
- `newton1` Newtons første lov: En puck på glatt is: puck (pucken), fart (farten er den samme), N (normalkrafta N), G (tyngden G), avstand (like lange hopp), is (isen)
- `newton3` Newtons tredje lov: To på skøyter: a (Ada), b (Bo), ab (krafta fra Ada på Bo), ba (krafta fra Bo på Ada), is (glatt is)
- `bevegelsesmengde` Like stor bevegelsesmengde: tung (bowlingkule, 6 kg), sakte (fart 2 m/s), lett (fotball, 0,4 kg), fort (fart 30 m/s), p (bevegelsesmengde 12 kg·m/s)
- `arbeid` Arbeid er kraft ganger strekning: kraft (krafta F), vinkel (vinkelen θ), langs (krafta langs gulvet), strekning (strekningen s), start (der kassa startet), person (den som drar)
- `gravfelt` Gravitasjonsfeltet rundt jorda: jorda (jorda), felt (feltlinje), naer (sterkt felt), langt (svakt felt), dobbel (dobbel avstand: en firedel av krafta)
- `trykk` Samme tyngde, ulikt trykk: sko (liten flate), synker (synker ned), ski (stor flate), tyngde (samme tyngde), sno (snø)
- `vanntrykk` Trykket øker med dybden: overst (lite trykk), nederst (stort trykk), vann (vannet), piler (trykket på veggen)
- `trinse` Fast og løs trinse: fast (fast trinse), los (løs trinse), tau (tauet), drafast (hele krafta), dralos (halve krafta), last (lasta)
- `skrue` Skruen er et skråplan rundt en stang: skraplan (skråplan), rundt (rullet rundt en stang), hode (hodet), gjenger (gjengene), tre (treverket), spiss (spissen)
- `kile` Kilen deler ting: slegge (slegga), ned (krafta ned), kile (kilen), ut (kreftene ut), egg (eggen), ved (vedkubben)
- `hjulogaksling` Hjul og aksling: en brønn med sveiv: sveiv (sveiva), aksling (akslingen), tau (tauet), botte (bøtta), liten (stor kraft), stor (liten kraft)
- `enkelmaskiner` De seks enkle maskinene: skraplan (skråplan), kile (kile), skrue (skrue), vektstang (vektstang), trinse (trinse), hjul (hjul og aksling)
- `skyvdra` Krefter kan skyve, dra, løfte og bremse: skyve (skyve), dra (dra), lofte (løfte), vri (trykke og klemme)
- `bro` Fire slags bruer: bjelke (bjelkebru), bue (buebru), fagverk (fagverksbru), heng (hengebru)
- `sykkel` Sykkelen: deler som virker sammen: styre (styret), lykt (lykta), brems (bremsen), sete (setet), ramme (ramma), kassett (bakre tannhjul), kjede (kjedet), krank (fremre tannhjul), pedal (pedalen), dekk (dekket)
- `varmeledning` Varmen går gjennom metallet: flamme (flamma), varm (varm ende), kald (kald ende), dytt (partiklene dytter borti hverandre), voks (voks som slipper), tre (trehåndtak)
- `konveksjon` Varmt vann stiger og kaldt vann synker: opp (varmt vann stiger), avkjol (vannet kjøles ned), ned (kaldt vann synker), plate (varm plate), gryte (gryta)
- `konveksjonrom` Varm luft i et rom: ovn (panelovn), opp (varm luft stiger), tak (varmest under taket), ned (kald luft synker), vindu (kaldt vindu)
- `varmestraling` Varmestråling fra et bål: baal (bålet), straling (varmestråling), varm (varm forside), kald (kald bakside), skygge (skygge)
- `energikjede` Fra sola til sykkelen: en energikjede: sol (strålingsenergi), plante (kjemisk energi i planter), mat (kjemisk energi i mat), sykkel (bevegelsesenergi), varme (varme)
- `energiformer` Energi finnes i mange former: str (stråling), kjem (kjemisk), elek (elektrisk), bev (bevegelse), still (stilling), elast (elastisk), varm (termisk), kjer (kjerneenergi), lyd (lyd)
- `energikvalitet` Energikvalitet: hvor nyttig energien er: elek (elektrisk energi), kjem (kjemisk energi), varm (høy temperatur), lunk (lunken luft), pil (kvaliteten synker)
- `virkningsgrad` Virkningsgrad: LED-pære og glødepære: led (LED-pære), glo (glødepære), lysled (nyttig: lys), varmled (varme), lysglo (nyttig: lys), varmglo (varme)
- `vindturbin` Vindturbinen fra innsiden: vind (vinden), blad (rotorblad), nav (nav), sakte (langsom aksel), gir (girkasse), brems (brems), gen (generator), maler (vindmåler), snu (dreiekrans), taarn (tårn), kabel (kabel)
- `vannkraftverk` Vannkraftverk: magasin (vannmagasin), dam (demning), luke (inntak), ror (rør), turbin (turbin), gen (generator), trafo (transformator), nett (kraftnettet), ut (utløp)
- `solcelle` Hvordan en solcelle virker: sol (sollys), glass (glass), n (n-lag), felt (grensesjikt), p (p-lag), kontakt (metallkontakt), elektron (elektroner), lampe (lampa)
- `kjernekraftverk` Kjernekraftverk med trykkvannsreaktor: staver (kontrollstaver), brensel (brenselsstaver), tank (reaktortank), damp (dampgenerator), vegg (inneslutning), turbin (turbin), gen (generator), kond (kondensator), taarn (kjøletårn)
- `varmekraft` Varmekraftverk: fra brensel til strøm: brensel (brensel), kjele (kjele), pipe (pipe), damp (damp), turbin (turbin), gen (generator), kond (kondensator), pumpe (pumpe)
- `varmepumpe` Varmepumpe: henter varme utenfra: ute (varme fra uteluft), fordamper (fordamper), kompressor (kompressor), kondensator (kondensator), inne (varme til rommet), ventil (ekspansjonsventil)
- `ladebatteri` Oppladbart batteri: bruke og lade: neg (minuspolen), skille (skillevegg), pos (plusspolen), e (elektroner), li (litium-ioner), lade (laderen)
- `hydrogenenergi` Hydrogen som energibærer: strom (strøm fra vind), elek (elektrolyse), oks (oksygen), tank (hydrogentank), celle (brenselcelle), motor (elektrisk motor), vann (vanndamp ut)
- `ladbil` Elbilen: energien fra uttak til hjul: lader (ladestasjon), port (ladekontakt), batt (batteri), styr (omformer), motor (elektrisk motor), brems (energi tilbake)
- `robot` Roboten: sanser, tenker og gjør: avstand (avstandssensor), mik (mikrofon), skjerm (skjerm), prosessor (prosessor), batteri (batteri), arm (gripearm), motor (motor), linje (linjesensor)
- `sensor` Seks sensorer: temp (temperatur), lys (lys), avst (avstand), trykk (trykk), lyd (lyd), bev (bevegelse)
- `maleutstyr` Måleutstyr i fysikken: kraft (kraftmåler), klokke (stoppeklokke), volt (voltmeter), amp (amperemeter), vekt (vekt), linjal (linjal), termometer (termometer)
- `usikkerhet` Nøyaktig eller presist?: begge (nøyaktig og presist), noy (nøyaktig, ikke presist), pres (presist, ikke nøyaktig), ingen (ingen av delene)
- `treghet` Treghet: kroppen fortsetter som før: start (bussen starter), bak (lener seg bakover), brems (bussen bremser), fram (lener seg framover), belte (setebeltet)
- `termos` Termosen stopper alle tre måtene varme sprer seg på: kork (kork), vakuum (tomrom), blank (blank vegg), drikke (varm drikke), ytter (ytre vegg)
- modell `kast` Skrått kast uten luftmotstand. Stilles: v = Startfart 5–30 m/s, a = Vinkel 5–85 °. Tall: rekkevidde, hoyde, tid. Kan spilles av
- modell `skraplan` Kreftene på en kasse på et skråplan. Stilles: a = Vinkel 0–60 °, m = Masse 2–10 kg, mu = Friksjonstall µ 0–0.8. Tall: G, Gparallell, N, R, maksR, sum, akselerasjon, glir. Kan spilles av
- modell `fjaer` Fjær og lodd (Hookes lov). Stilles: m = Masse på loddet 0–1000 g, k = Fjærstivhet k 20–100 N/m. Tall: kraft, forlengelse, energi
- modell `pendel` Pendel. Stilles: L = Lengde på snora 0.2–2 m, m = Masse på kula 0.1–2 kg, a = Utslag 5–45 °. Tall: periode, frekvens, fart. Kan spilles av
- modell `frittfall` Fall med og uten luft. Stilles: luft = I røret er det uten/med, H = Høyde 1–10 m. Tall: tidkule, tidfjaer, fartkule, fartfjaer. Kan spilles av
- modell `bevegelse` Bilen kjører mens grafene tegnes. Stilles: v = Startfart 0–20 m/s, a = Akselerasjon -4–3 m/s². Tall: strekning, sluttfart, akselerasjon, stopptid. Kan spilles av
- modell `newton2` Newtons andre lov: kraft, masse og akselerasjon. Stilles: F = Kraft 0–20 N, m = Masse 1–10 kg, R = Friksjon 0–10 N. Tall: akselerasjon, sum, tid, sluttfart. Kan spilles av
- modell `stot` To vogner kolliderer. Stilles: m1 = Masse på blå vogn 1–5 kg, m2 = Masse på rød vogn 1–5 kg, v1 = Fart på blå vogn 1–6 m/s, slag = Støt elastisk/uelastisk. Tall: u1, u2, p, energifor, energietter, tap. Kan spilles av
- modell `energiskate` Skateren: stillingsenergi og bevegelsesenergi. Stilles: H = Starthøyde 1–4 m, m = Masse 30–90 kg, f = Friksjon nei/litt/mye. Tall: energi, toppfart. Kan spilles av
- modell `sirkelbane` Kule i snor, sett ovenfra. Stilles: r = Radius 0.4–1.2 m, v = Fart 1–8 m/s, m = Masse 0.1–1 kg, snor = Snora hel/ryker. Tall: akselerasjon, kraft, omlopstid. Kan spilles av
- modell `dossert` Bil i dossert sving. Stilles: a = Dosseringsvinkel 0–40 °, r = Svingradius 20–200 m, v = Fart 5–40 m/s. Tall: rettfart, N, friksjon, sum, friksjonstall
- modell `looping` Loop uten friksjon. Stilles: H = Starthøyde 10–40 m, r = Radius i loopen 5–10 m. Tall: toppfart, Ntopp, minstehoyde, klarer, bunnfart. Kan spilles av
- modell `satellitt` Satellitt i bane rundt jorda. Stilles: H = Høyde over bakken 200–36000 km, m = Masse 100–5000 kg. Tall: banefart, omlopstid, g, kraft. Kan spilles av
- modell `unnslipning` Fra jorda og ut i rommet. Stilles: v = Fart fra bakken 1–14 km/s. Tall: slipper, hoyde, restfart. Kan spilles av
- modell `kepler` Keplers lover: en planet i ellipsebane. Stilles: a = Store halvakse 0.5–2 AU, e = Eksentrisitet 0–0.8. Tall: omlopstid, naermest, fjernest, fartnaer, fartfjern. Kan spilles av
- modell `oppdrift` Flyter eller synker?. Stilles: rho = Massetetthet til klossen 100–2000 kg/m³, V = Volum 1–8 dm³, vaeske = Væske vann/salt/olje. Tall: tyngde, oppdrift, under, flyter, masse
- modell `vektstang` Vektstang i balanse. Stilles: m1 = Masse til venstre 5–50 kg, d1 = Avstand til venstre 0.5–3 m, m2 = Masse til høyre 5–50 kg, d2 = Avstand til høyre 0.5–3 m. Tall: momentvenstre, momenthoyre, balanse, kgmvenstre, kgmhoyre
- modell `talje` Trinser og talje. Stilles: n = Tau som bærer lasta 1–4, m = Masse på lasta 10–80 kg, H = Løftehøyde 0–1 m. Tall: kraft, tau, arbeid, tyngde
- modell `tannhjul` To tannhjul. Stilles: z1 = Tenner på det blå hjulet 8–40, z2 = Tenner på det oransje hjulet 8–40, kob = Koblet med tenner/kjede. Tall: forhold, turtall, omdreininger. Kan spilles av
- modell `kelvin` Temperatur, partikler og det absolutte nullpunktet. Stilles: T = Temperatur 0–500 K. Tall: celsius, trykk. Kan spilles av
- modell `varmekapasitet` Like mye varme til ulike stoffer. Stilles: stoff = Stoff vann/olje/alu/jern/kobber, m = Masse 1–3 kg, Q = Tilført varme 0–40 kJ. Tall: endring, slutt, kapasitet
- modell `straling` Stråling fra et varmt legeme (svart legeme). Stilles: T = Overflatetemperatur 3000–10000 K. Tall: topp, utstraling
- modell `stralingsbalanse` Strålingsbalansen til jorda. Stilles: A = Albedo (andelen som reflekteres) 0.1–0.7, e = Atmosfæren tar opp varmestråling 0–1, S = Solinnstråling 1000–1700 W/m². Tall: inn, refl, temperatur, celsius, bakke, atm, gjennom
- modell `friksjonkasse` Friksjon: når begynner kassa å gli?. Stilles: F = Trekkraft 0–400 N, m = Masse 20–60 kg, u = Underlag tre/asfalt/is. Tall: normalkraft, hvilemaks, friksjon, akselerasjon, glir. Kan spilles av
- modell `fallskjerm` Fallskjermhopp: tyngde og luftmotstand. Stilles: m = Masse med utstyr 60–120 kg. Tall: grensefart, landingsfart, tyngde. Kan spilles av
- modell `bremselengde` Reaksjonslengde og bremselengde. Stilles: v = Fart 20–110 km/h, tr = Reaksjonstid 0.5–2.5 s, u = Føre torr/vaat/sno/is. Tall: reaksjon, brems, stopp, akselerasjon, tid. Kan spilles av
- modell `kapplop` Kappløp: fart, strekning og tid. Stilles: a = Farten til den røde 1–10 m/s, b = Farten til den blå 1–10 m/s. Tall: tida, tidb, forsprang. Kan spilles av
- modell `hydraulikk` Hydraulikk: liten kraft løfter en bil. Stilles: F = Kraft på det lille stempelet 50–500 N, A1 = Areal av det lille 5–20 cm², A2 = Areal av det store 100–500 cm², s = Trykk ned det lille 0–40 cm. Tall: trykk, kraft, loft, masse
- modell `vindkraft` Hvor mye strøm gir vinden?. Stilles: v = Vindfart 0–24 m/s, D = Diameter på rotoren 40–160 m. Tall: areal, effekt, megawatt, boliger. Kan spilles av
- modell `termolov` Termofysikkens første lov: varme og arbeid på en gass. Stilles: Q = Varme tilført Q -300–300 J, W = Arbeid på gassen W -300–300 J. Tall: endring. Kan spilles av
- funksjoner: `F.krefter`, `F.fartsgraf`, `F.bro`, `F.termometer`, `F.energiting`, `F.energikjede`, `F.sankey`, `F.maaler`, `F.usikkerhetTall`, `F.usikkerhet`, `F.lineaer`, `F.forsoksgraf` (se forklaringen øverst i filen)

## handverk
Kunst og håndverk: verktøy, materialer, teknikker i steg, skjøter, trygt arbeid, bilder med deler, modeller og oppgavetypen «mask»  
F.verktoy("fuksvans", { b: 120, x, y, snu, rett, alt })   ett verktøy (108 stykker). b = bredde. Med x og y kommer det som <svg> inne i en annen tegning.  
snu: true speilvender. rett: true gir det vannrett eller loddrett i stedet for på skrå. alt: teksten for skjermlesere (standard røper ikke navnet; bruk navnet når det ikke er svaret)  
F.VERKTOY.fuksvans = { navn, flertall, gruppe, til (hva det brukes til), husk (råd om sikkerhet eller stell), farlig: 0 nei, 1 vær forsiktig, 2 sammen med en voksen eller læreren }  
maal: tommestokk meterstokk vinkel smygvinkel vater blyant linjal  
tekstil: maalebaand synaal stoppenaal naalepute knappenaal sytraad fingerbol stoffsaks sprettekniv strikkepinner rundpinne heklenaal garnnoste vevramme grind  
skyttel karder haandtein tovenaal broderramme sykritt  
tre: fuksvans ryggsag lovsag gjaeringskasse sveiv handbor skrutrekker stjerneskrutrekker hammer klubbe knipetang hovel stemjern huljern rasp sandpapir spikkekniv  
skrustikke tvinge limflaske spiker skrue treplugg syl benkhake  
metall: avbitertang nebbtang fil metallsag blikksaks staltrad kombinasjonstang  
elektrisk: drill stikksag bordbor pussemaskin limpistol loddebolt symaskin strykejern printer3d laserkutter brennpenn  
leire: modellerpinner leireskjaerer kjevle svamp dreieskive slikker keramikkovn glasurpensel  
papir: saks papirkniv falsebein limstift  
bilde: penselflat penselrund penselvifte palett staffeli blyanthard blyantmyk kull viskelaer knetgummi passer linokniv valse presse silkeramme kamera stativ  
tegnebrett  
vern: vernebriller horselsvern stovmaske forkle hansker skjaerehanske brannteppe  
F.stoffprove("bjork", { b: 130, blad: true, alt })   en materialprøve (47 stykker). blad: false skjuler bladet eller kvisten på treprøvene, så treslaget må kjennes på veden  
F.STOFF.bjork = { navn, gruppe, fra (hva det kommer fra), fornybar, egenskaper: [korte tekster] }  
tre: gran furu bjork eik osp bok einer rogn finer spon mdf  
natur: never horn bein skinn voks kongle stein skjell siv vier  
ull: raaull kardet garn tovet  
tekstil: bomull lin silke polyester denim filt strikket vevd  
leire: leirevaat leirelaer leirebrent leireglasert gips  
papir: papir papp bolgepapp  
metall: metalltraad kobber aluminium staal  
plast: plast  
glass: glass  
F.teknikk("attersting", 2)   steg 2 som bilde (320 x 240). Valg: { b: 320, alt, nr: false } (nr er tallet i hjørnet)  
F.teknikk("attersting")      hele framgangsmåten med tekst. F.teknikkark("attersting", { fra: 2, til: 4, tekst: true, min: 230 }) er et utvalg (min = minste bredde på hver rute)  
F.TEKNIKK.attersting = { navn, gruppe, husk, steg: [teksten til hvert steg] }  
tekstil: forsting attersting stilkesting kastesting tungesting knappehullsting korssting kjedesting knute trenaal knapp knapphals fald somrom glidelaas lapp stoppe  
legge_opp rett vrang felle luftmasker fingerhekling fastmasker veve grindvev flette3 flette4 makrame halvstikk symaskin_tre symaskin_sy klippe tove spinne  
leire: klypekopp polse plate skjote_leire hulform relieff dreie glasere  
tre: maale_merke sage bore spikre skru_tre pusse spikke lime karveskurd overflate  
metall: staaltraad folie lodde  
papir: brette rette_papir spiral collage papirmasje  
bilde: linotrykk papptrykk stempeltrykk sjablong monotypi maleteknikk vaske_pensel  
farge: batikk knytebatikk plantefarging  
F.treskjot("tapp", { b: 380, vis: "begge" })   "fra" = delene fra hverandre, "sammen" = satt sammen. F.TRESKJOT.tapp = { navn, om }  
butt plugg tapp blad kryss gjaering finger sink  
F.trygg("kniv", true)   true = slik, false = ikke slik. Uten true eller false: begge side om side med tekst. F.TRYGG.kniv = { navn, rett, feil }  
F.trygg("kniv", false, { merke: false })   uten hake, kryss, rød ring og farget bakgrunn, og alt sier bare hva man ser. Til spørsmålet «Er dette trygt?». Vis bildet med merke i svaret.  
kniv sag hammer limpistol har erme saks strykejern symaskin papirkniv  
F.bilde(id, …)   symaskin_deler, sag_deler, drill_deler, kniv_deler, hovel_deler, pensel_deler, strikketoy, vev_deler, keramikkovn, stamme, planker, tradretning, sloydsal, tekstilrom, arbeidsstilling, leire_brent  
F.sim(id, …)     stingbane, vevtrykk, trykkspeil, fibre, krymp  
Oppgavetypen «mask» (neste sting eller neste innslag):  
{ type: "mask", sp: "Du syr attersting. Hvor går nåla nå?", sting: "attersting", sydd: 6, hint, losning }  
sting: forsting, attersting, stilkesting eller korssting. sydd = hvor mange ganger nåla har gått gjennom stoffet (minst 3, forsting 2; høyst 6 for forsting, 11 attersting, 9 stilkesting, 15 korssting)  
{ type: "mask", sp: "Hvilke tråder skal innslaget under?", vev: "toskaft", rad: 0 }   vev: toskaft, kypert eller panama. rad (0, 1, 2 …) flytter mønsteret  
Riktig svar regnes ut. F.mask({ sting: "attersting", sydd: 6 }) er tegningen alene (til bøkene), F.mask(o, true) er fasiten.
- `symaskin_deler` Symaskinen: spoletapp (snelleholder), tradgiver (trådgiver), tradstrammer (tråd- strammer), hjul (håndhjul), velger (stingvelger), lengde (stinglengde), tilbake (tilbakeknapp), nal (nål), fot (trykkfot), undertrad (undertråd)
- `sag_deler` Saga: handtak (håndtak), skruer (skruer), rygg (rygg), blad (sagblad), tenner (tenner), vikk (vikkede tenner)
- `drill_deler` Drillen: bor (bor), chuck (chuck), moment (momentring), motor (motor), bryter (bryter), retning (høyre eller venstre), grep (håndtak), batteri (batteri)
- `kniv_deler` Spikkekniven: spiss (spiss), egg (egg), rygg (rygg), vern (parerplate), skaft (skaft), slire (slire)
- `hovel_deler` Høvelen: kropp (høvelkropp), saale (såle), jern (høveljern), kile (kile), nese (horn), grep (håndtak), spon (spon)
- `pensel_deler` Penselen: tupp (tupp), har (hår), hylse (hylse), skaft (skaft), nummer (størrelse)
- `strikketoy` Strikketøyet: venstre (venstre pinne), hoyre (høyre pinne), maske (maske), rad (omgang eller pinne), kant (oppleggskant), trad (arbeids- tråd), noste (nøste)
- `vev_deler` Bordveven: varpbom (garnbom), renning (renning), skaft (skaft med hoveler), skille (skille), vevskje (vevskje), skyttel (skyttel), innslag (innslag), jarekant (jarekant), toybom (tøybom)
- `keramikkovn` Keramikkovnen: lokk (lokk), stein (ildfast stein), element (varme- element), plate (ovnsplate), stotte (støtte), gods (leirting), styring (styring), kikk (kikkehull)
- `stamme` Trestammen på tvers: bark (bark), yteved (yteved), kjerneved (kjerneved), marg (marg), aarringer (årringer), sprekk (tørkesprekk)
- `planker` Slik slår plankene seg: midt (midtplanke), side (sideplanke), rett (nesten rett), buet (kuver)
- `tradretning` Trådretningen i stoffet: renning (renning), innslag (innslag), jare (jarekant), retning (tråd- retning), skraa (på skrå)
- `sloydsal` En trygg og ryddig sløydsal: tavle (verktøytavle), hjelp (førstehjelp), slukker (brannslukker), avsug (avsug), stopp (nødstopp), briller (vernebriller), benk (høvelbenk), kost (kost), gulv (fritt gulv)
- `tekstilrom` Et trygt og ryddig tekstilrom: garn (garn og stoff), maskin (symaskin), pedal (pedal), ledning (ledning), nalepute (nålepute), saks (saks), jern (strykejern), lys (lampe), kurv (restekurv)
- `arbeidsstilling` En god arbeidsstilling: lys (godt lys), blikk (blikket), rygg (rygg), arm (sagarmen), stotte (støttehånd), benk (benken), fot (føttene)
- `leire_brent` Fra leire til brent: myk (1 myk leire), laer (2 lærhard), torr (3 helt tørr), raa (4 råbrent), glasur (5 glasert), ferdig (6 ferdig)
- modell `stingbane` Slik går tråden i sømmen. Stilles: sting = Sting forsting/attersting/stilkesting/maskin, p = Hvor langt du har sydd 0–100 %. Tall: traad
- modell `vevtrykk` Bindinger i veven. Stilles: bind = Binding toskaft/kypert/panama, rad = Innslag du har vevd 0–10, farge = Garn to/en. Tall: rad
- modell `trykkspeil` Speilvendt eller ikke?. Stilles: motiv = Motiv fugl/r/pil, maate = Teknikk lino/mono/sjablong/silke, vri = Vri motivet -180–180 °. Tall: speilvendt
- modell `fibre` Med og mot fibrene. Stilles: fiber = Fibrene går langs/tvers, last = Trykk midt på 0–100 %. Tall: knakk
- modell `krymp` Leira krymper. Stilles: leire = Leire leirgods/steingods/porselen, cm = Bredde når den er myk 5–20 cm. Tall: krymp, ferdig. Kan spilles av
- funksjoner: `F.VERKTOY`, `F.verktoy`, `F.STOFF`, `F.stoffprove`, `F.TRESKJOT`, `F.treskjot`, `F.TRYGG`, `F.trygg`, `F.mask`, `F.TEKNIKK`, `F.teknikk`, `F.teknikkark` (se forklaringen øverst i filen)

## instrumenter
Skolen: instrumentene, folk som spiller, delene deres, stemmen og øret, musikkscener og lydmodeller (musikkfaget)  
F.instrument("fiolin", { b: 120 })        ett av 96 instrumenter, tegnet i samme stil. navn: true skriver navnet under (navn: "egen tekst" går også),  
snu: true speiler, skygge: false tar bort skyggen, alt: tekst til skjermlesere (ellers røper den ikke svaret), x og y plasserer det i en annen SVG.  
F.INSTRUMENTER.fiolin = { navn: "fiolin", art: "en", flertall: "fioliner", familie: "streng", lyd: "…" }  
De som er tegnet som par eller sett (maracas, pauker, claves …), har også vis: «maracas», som er det som står under.  
familie: streng, tast, tre, messing, slag, elektro, stemme, blas (munnspill, lur, bukkehorn), annet (munnharpe) og utstyr (bue, mikrofon,  
metronom, stemmegaffel, notestativ, kapodaster, plekter, hodetelefoner).  
F.instrumenter("messing") gir nøklene i en familie, F.instrumenter(["tre", "messing"]) i flere, F.instrumenter() alle, F.instrumenter((i, k) => …) det du vil.  
Alle nøklene i F.mus.INSTRUMENT og F.mus.TROMME virker også her. Æ, ø og å kan skrives som de er («fløyte»).  
F.spiller("fiolin", { b: 200 })           et menneske som spiller, med riktig holdning og grep. navn: true gir navnet under, snu, alt, x og y som over.  
F.SPILLERE = { nøkkel: "navn" } viser alle: fiolin hardingfele gitar ukulele elgitar elbass cello blokkfloyte klarinett floyte trompet piano  
trekkspill munnspill djembe trommesett kor dirigent dj produsent harpe altsaks xylofon.  
F.dirigent("4/4", { b: 220, anim: true }) slagfiguren for 2/4, 3/4, 4/4 eller 6/8 (seks slag), slik dirigenten selv ser høyre hånd. Med anim: true  
følger en taktstokk banen, og slag: 0.8 er sekunder per slag. Uten anim står bare banen med tallene (bruk det på papir).  
F.lydmerke("sterk", { b: 100, navn: true }) dyr som viser hvordan lyden er: sterk svak rask langsom lys mork lang kort myk hard (F.LYDMERKER har navnene).  
Bilder med deler (F.bilde): fiolin_deler hardingfele_deler gitar_deler ukulele_deler elgitar_deler blokkfloyte_deler klarinett_deler trompet_deler  
trommesett_deler piano_inni orgel_deler mikrofon_deler stemmen stemmebaand oret_inni orkester band korps storband studio.  
oret_inni viser hårcellene forstørret; «ore» i kropp.js er det enklere øret. band, korps og storband har mange folk og er tunge (130–210 kB):  
bruk høyst én av dem på en side.  
Modeller (F.sim): streng luftrom overtoner ekkotid lydstyrke pianohammer.  
streng, luftrom, overtoner og pianohammer har en «Hør»-knapp i tegningen, og tonen følger gliderne. Den krever at /musikk/klang.js er lastet.  
ekkotid er ekkoet i lufta (bildet «ekko» i bolger.js er noe annet). lydstyrke bruker tallene til WHO for voksne og den norske grensen for konserter.  
Inne i filen: form() er flaten med lys og skygge, ror() et blankt rør, inst(id, …) registrerer et instrument, spiller(id, …) en som spiller.  
h.lett = 1 eller 2 tegner enklere, til små tegninger og scener med mange folk.
- `fiolin_deler` Fiolinen: snegle (sneglen), skruer (stemmeskruene), gripebrett (gripebrettet), fhull (f-hullene), hake (hakebrettet), strenger (strengene), kropp (kroppen), stol (stolen), holder (strengeholderen), bue (buen), bust (hestehårene)
- `hardingfele_deler` Hardingfela: hode (løvehodet), skruer (stemmeskruene), brett (gripebrettet), spille (spillestrengene), under (understrengene), rosing (rosingen), fhull (f-hullene), stol (stolen), hake (hakebrettet)
- `gitar_deler` Gitaren: hode (hodet), skruer (stemmeskruene), sadel (sadelen), baand (båndene), hals (halsen), strenger (strengene), hull (lydhullet), kropp (kroppen), stol (stolen)
- `ukulele_deler` Ukulelen: hode (hodet), skruer (stemmeskruene), hals (halsen), baand (båndene), strenger (strengene), hull (lydhullet), kropp (kroppen), stol (stolen)
- `elgitar_deler` Elgitaren: hode (hodet), skruer (stemmeskruene), hals (halsen), kropp (kroppen), pickup (pickupene), strenger (strengene), stol (stolen), arm (svingarmen), knott (volum og tone), uttak (kontakten)
- `blokkfloyte_deler` Blokkfløyta: munn (munnstykket), labium (vinduet), hull (fingerhullene), dobbel (dobbelthullene), fot (foten), hode (hodet), midt (midtstykket), tommel (tommelhullet)
- `klarinett_deler` Klarinetten: munn (munnstykket), flis (flisa), klemme (klemma), tonne (tønna), over (overstykket), hull (fingerhullene), klaff (klaffene), under (understykket), klokke (klokka)
- `trompet_deler` Trompeten: munn (munnstykket), ror (munnrøret), knapp (ventilknappene), ventil (ventilene), stemme (stemmebøylen), vann (vannklaffen), klokke (klokka)
- `trommesett_deler` Trommesettet: ride (ridecymbalen), crash (crashcymbalen), tam1 (mellomtammen), tam2 (lilletammen), hihat (hi-haten), gulv (gulvtammen), bass (basstromma), skarp (skarptromma)
- `piano_inni` Inni et flygel: tangent (tangenten), hammer (hammeren), streng (strengen), demper (demperen)
- `mikrofon_deler` Inni en dynamisk mikrofon: gitter (gitteret), membran (membranen), spole (spolen), magnet (magneten), skaft (håndtaket), kabel (kabelen)
- `orgel_deler` Orgelet: piper (pipene), vindlade (vindladen), belg (belgen), kanal (vindkanalen), manual (manualene), register (registrene), pedal (pedalene)
- `stemmen` Slik lager kroppen stemmen: nese (nesehulen), munn (munnhulen), tunge (tunga), svelg (svelget), lokk (strupelokket), baand (stemmebåndene), ror (luftrøret), lunger (lungene), gulv (mellomgulvet)
- `stemmebaand` Stemmebåndene sett ovenfra: baand (stemmebåndene), spalte (åpningen), lukket (lukket), lokk (strupelokket), brusk (bruskene)
- `oret_inni` Slik hører vi: ytre (det ytre øret), hinne (trommehinna), bein (øreknoklene), snegle (sneglehuset), haar (hårcellene), nerve (hørselsnerven)
- `band` Et band på scenen: vokal (vokalisten), gitar (gitaristen), bass (bassisten), trommer (trommeslageren), tast (tangentspilleren), monitor (monitoren), pa (PA-anlegget)
- `korps` Et korps: major (tambourmajoren), fane (fanen), tre (treblåserne), messing (messingblåserne), slag (slagverkerne)
- `storband` Et storband: trompeter (trompetene), tromboner (trombonene), sakser (saksofonene), piano (pianoet), bass (bassen), trommer (trommene), gitar (gitaren)
- `orkester` Symfoniorkesteret sett ovenfra: dirigent (dirigenten), fiolin1 (1. fioliner), fiolin2 (2. fioliner), bratsj (bratsjer), cello (celloer), bass (kontrabasser), tre (treblåsere), horn (valthorn), messing (trompeter, tromboner og tuba), slag (pauker og slagverk), harpe (harpe)
- `studio` Et lydstudio: rom (opptaksrommet), mik (mikrofonen), filter (popfilteret), tlf (hodetelefonene), monitor (studiohøyttalerne), daw (musikkprogrammet), miks (miksepulten), tekniker (lydteknikeren)
- modell `pianohammer` Slik lager flygelet lyd. Stilles: u = Tangenten 0–100 % ned. Tall: trykk, tone. Kan spilles av
- modell `streng` Strengen. Stilles: lengde = Lengde 30–100 cm, tykk = Tykkelse 0.3–1 mm, kraft = Stramming 20–120 N. Tall: hz, lengde, tykk, kraft. Kan spilles av
- modell `luftrom` Lufta i fløyta. Stilles: lengde = Lengden på røret 20–60 cm, hull = Åpne hull 0–6. Tall: hz, lengde, hull, luft. Kan spilles av
- modell `overtoner` Grunntone og overtoner. Stilles: d1 = Grunntonen 0–100 %, d2 = 1. overtone 0–100 %, d3 = 2. overtone 0–100 %, d4 = 3. overtone 0–100 %, d5 = 4. overtone 0–100 %. Tall: antall, d1, d2, d3, d4, d5. Kan spilles av
- modell `ekkotid` Ekko. Stilles: avstand = Avstand til fjellveggen 10–340 m. Tall: tid, avstand. Kan spilles av
- modell `lydstyrke` Hvor sterk er lyden?. Stilles: lyd = Lyden hvisk/prat/klokke/rop/mc/foner/oret/sirene/bor. Tall: db. Kan spilles av
- funksjoner: `F.INSTRUMENTER`, `F.instrumenter`, `F.instrument`, `F.SPILLERE`, `F.spiller`, `F.dirigent`, `F.LYDMERKER`, `F.lydmerke` (se forklaringen øverst i filen)

## jord
Stjernereisen: jorda – vann, vær, årstider, geologi, kretsløp, klima, energi og miljø (js/bilde.js forklarer hvordan bildene er laget)  
F.vaersymbol("regn")                et lite bilde av været. sol, lettskyet, skyet, regnbyger, regn, sludd, sno, hagl, torden, taake, vind, natt  
F.VAERNAVN.sno                    "snø", det norske navnet  
F.vaermaaler("termometer", -7)      et måleinstrument som viser verdien og kan leses av. { min, maks } endrer skalaen, { maks_b } bredden i piksler. Verdier utenfor skalaen stopper ved enden  
termometer                        °C, −30 til 40, en strek per to grader  
regnmaaler                        mm, 0 til 40, en strek per mm  
vindmaaler                        m/s, 0 til 40  
barometer                         hPa, 960 til 1060  
fuktmaaler                        % fuktighet i lufta, 0 til 100  
vindfloy                          retningen vinden kommer FRA: "N", "NØ", "Ø", "SØ", "S", "SV", "V", "NV"  
vindpose                          m/s, 0 til 15  
F.stein("granitt")                  en stein med riktig utseende  
magmatiske: granitt, gabbro, larvikitt, basalt, pimpstein. Sedimentære: sandstein, leirstein, kalkstein, konglomerat.  
Metamorfe: gneis, skifer, marmor, kvartsitt, eklogitt, kleberstein  
F.STEINNAVN.gneis                 ["gneis", "metamorf", "kort om bergarten"]  
F.pangea(200, { navn: true })       kart over hvor kontinentene lå, 0 til 250 millioner år siden (modellen «pangea» spiller det av)  
Alle tar også { maks } (største bredde i piksler, unntatt målerne: maks_b). Teksten for skjermlesere røper ikke svaret, unntatt alderen i F.pangea.  
Kystlinjer og plategrenser er forenklet fra skolen/fag/kart.js (Natural Earth, Bird 2003). Plasseringen i fortiden er omtrentlig.
- `arstidvinter` Vinter: snofall (snøfall), tre (bart tre), fjord (is på fjorden), snomann (snømann), skispor (skispor), fjell (snødekte fjell)
- `arstidvaar` Vår: snoflekk (snø som smelter), bekk (bekken blir stor), hvitveis (hvitveis), tre (museører), trekkfugl (trekkfugler kommer), fjell (snø på toppene)
- `arstidsommer` Sommer: tre (bjørk med grønne blad), blomster (blomster), sommerfugl (sommerfugl), baat (seilbåt), fjell (lite snø i fjellet)
- `arstidhost` Høst: tre (gule blad), lauv (blad som faller), sopp (sopp), trekkfugl (trekkfugler drar), fjell (første snø på toppene)
- `arstider` De fire årstidene: vinter (vinter), vaar (vår), sommer (sommer), host (høst)
- `arstider8` De åtte årstidene i samisk tradisjon: dalvi (dálvi vinter), giddadalvi (giđđadálvi vårvinter), gidda (giđđa vår), giddageassi (giđđageassi vårsommer), geassi (geassi sommer), cakcageassi (čakčageassi høstsommer), cakca (čakča høst), cakcadalvi (čakčadálvi høstvinter)
- `vannkretslop` Vannets kretsløp: sol (sola), fordamping (fordamping), fortetting (fortetting), vind (vind), nedbor (nedbør), planter (planter puster ut vann), elv (elv), synker (vann synker ned i jorda), grunnvann (grunnvann), hav (havet)
- `skyer` Skyer i ulike høyder: fjaer (fjærskyer), makrell (makrellskyer), rukle (rukleskyer), haug (haugsky), regnsky (regnsky), taake (tåkesky), byge (bygesky)
- `nedbor` Ulike slags nedbør: sno (snø), sludd (sludd), regn (regn), hagl (hagl), null (null grader)
- `vaertyper` Ulike slags vær: sol (sol), lettskyet (lettskyet), skyet (skyet), regn (regn), sno (snø), sludd (sludd), torden (lyn og torden), taake (tåke), vind (vind)
- `vaermaling` En værstasjon: termometer (termometer), nedborsmaler (nedbørsmåler), vindmaler (vindmåler), vindfloy (vindfløy), barometer (barometer), ballong (værballong)
- `vaerkart` Værkart over Norden: lav (lavtrykk), hoy (høytrykk), isobar (isobar), varm (varmfront), kald (kaldfront), okk (okklusjon), vind (vindpil)
- `lyn` Lyn og torden: sky (bygesky), pluss (positiv ladning), minus (negativ ladning), lyn (lyn), torden (torden), bakke (positiv ladning i bakken), tre (høyt tre)
- `vind` Vind ved kysten: dag og natt: varmdag (varm luft stiger), kalddag (kald luft synker), solgang (solgangsbris), varmnatt (varm luft stiger), kaldnatt (kald luft synker), landbris (landbris)
- `jordlag` Jordas indre: skorpe (jordskorpa), ovre (øvre mantel), nedre (nedre mantel), ytre (ytre kjerne), indre (indre kjerne)
- `platerfra` Plater som går fra hverandre: retning (platene glir fra hverandre), rygg (midthavsrygg), havplate (havbunnsplate), magma (magma stiger opp), strom (strømmer i mantelen)
- `platermot` Havplate som dykker under et kontinent: vulkan (vulkan), grop (dyphavsgrop), havplate (havplate), kontinent (kontinentplate), smelte (magma), skjelv (jordskjelv), magma (mantel)
- `platerkollisjon` To kontinenter som kolliderer: fjell (fjellkjede), plate1 (kontinentplate), plate2 (kontinentplate), folder (folder), mantel (mantel)
- `platerforbi` Plater som glir forbi hverandre: forkastning (forkastning), skjelv (jordskjelv), retning (bevegelse), plate1 (plate), plate2 (plate)
- `platekart` De store jordplatene: nordam (den nord- amerikanske), euras (den eurasiske), afrik (den afrikanske), soram (den sør- amerikanske), stille (stillehavs- plata), nazca (Nazca- plata), indoaus (den indo- australske), antark (den antarktiske)
- `vulkan` En vulkan i snitt: aske (askesky), krater (krater), lava (lava), lag (lag av aske og lava), kanal (hovedkanal), side (sidekrater), magma (magmakammer), bomber (vulkansk bombe)
- `vulkantyper` Tre slags vulkaner: skjold (skjoldvulkan), kjegle (kjeglevulkan), sprekk (sprekkvulkan)
- `jordskjelv` Jordskjelv: hyposenter (hyposenter), episenter (episenter), forkastning (forkastning), bolger (seismiske bølger), hus (skader på hus), seismograf (seismograf)
- `tsunami` Slik blir en tsunami til: skjelv (jordskjelv under havbunnen), dypt (lav og svært rask bølge), vokser (bølgen vokser), trekker (vannet trekker seg ut), land (høyt og trygt sted)
- `bergarter` Vanlige bergarter: granitt (granitt), gneis (gneis), basalt (basalt), skifer (skifer), kalkstein (kalkstein), sandstein (sandstein), marmor (marmor), leirstein (leirstein), eklogitt (eklogitt)
- `magmatiske` Magmatiske bergarter: stivnet magma: granitt (granitt), gabbro (gabbro), larvikitt (larvikitt), basalt (basalt), pimpstein (pimpstein)
- `sedimentaere` Sedimentære bergarter: sammenpressede lag: sandstein (sandstein), leirstein (leirstein), kalkstein (kalkstein), konglomerat (konglomerat)
- `metamorfe` Metamorfe bergarter: omdannet av trykk og varme: gneis (gneis), skifer (skifer), marmor (marmor), kvartsitt (kvartsitt), eklogitt (eklogitt), kleberstein (kleberstein)
- `bergartskretslop` Det geologiske kretsløpet: magmatisk (magmatisk bergart), forvitring (forvitring og erosjon), transport (elva frakter grus og leire), sediment (løse lag på havbunnen), sedimentaer (sedimentær bergart), metamorf (metamorf bergart), magma (magma), heving (bergartene løftes opp)
- `forvitring` Forvitring: stein som brytes ned: frost (frostsprengning), rot (rotsprengning), kjemisk (kjemisk forvitring), vind (slitt av vind og sand)
- `bre` Isbre: sno (snø blir til is), is (breen glir nedover), sprekk (bresprekker), bunn (is og stein sliper fjellet), front (brefront), morene (endemorene), elv (breelv)
- `udal` Slik lager isbreen en U-dal: vdal (V-dal), is (isbreen graver), u (U-dal)
- `fjord` Fjord: fjell (bratte fjellsider), heng (hengende dal med foss), gaard (fjordgård), vann (saltvann fra havet), bunn (U-formet bunn), leire (leire og sand)
- `elv` Elva fra fjellet til havet: kilde (kilden), foss (foss), side (sideelv), sving (elvesving), kroksjo (kroksjø), delta (delta), hav (havet)
- `grotte` Grotte i kalkstein: regn (surt regnvann), sprekk (vannet løser opp kalkstein), stalaktitt (stalaktitt), stalagmitt (stalagmitt), soyle (søyle), elv (underjordisk elv)
- `jordsmonn` Jordsmonnet lag for lag: planter (planter og løv), humus (humuslag), matjord (matjord), under (undergrunnsjord), forvitret (løs stein), berg (berggrunn), mark (meitemark)
- `fossilisering` Slik blir et fossil til: dor (1. Dyret dør), dekkes (2. Dekkes av leire), stein (3. Blir til stein), finnes (4. Fossilet finnes)
- `geotid` Jordas historie: jord (jorda blir til), liv (første liv), oks (oksygen i lufta), hav (dyr i havet), plante (planter på land), land (virveldyr på land), dino (dinosaurer), fugl (første fugler), aste (asteroiden), patte (pattedyr tar over), is (istider), mennesket (mennesket)
- `geodogn` Jordas historie som ett døgn: start (00.00 jorda blir til), liv (05.45 første liv), oks (11.30 oksygen i lufta), dyr (21.10 mange dyr), dino (22.50 dinosaurer), slutt (23.39 asteroiden), menn (23.59.54 mennesket)
- `bevis` Bevis for at kontinentene flytter seg: kyst (kystene passer sammen), fossil (samme fossiler), fjell (samme bergarter), ung (yngst i midten), gammel (eldst ytterst)
- `drivhus` Drivhuseffekten: sol (sola), inn (sollys inn), reflekt (reflektert sollys), varme (varmestråling fra bakken), gass (klimagasser), tilbake (varme tilbake), ut (varme ut)
- `energibudsjett` Strålingsbalansen til jorda: inn (tas opp av bakken), reflekt (reflekteres), ut (varme ut), varme (fra bakken), tilbake (fra klimagassene)
- `klimagasser` Klimagasser og hvor de kommer fra: co2 (karbondioksid), ch4 (metan), n2o (lystgass), h2o (vanndamp)
- `ozonlag` Ozonlaget: uv (farlige UV-stråler), ozon (ozonlaget), hull (tynt ozonlag), lite (litt UV slipper gjennom), mye (mer UV slipper gjennom)
- `havniva` Hvorfor havet stiger: landis (isbreer på land smelter), hav (varmt vann tar mer plass), havis (is som flyter, hever ikke havet), naa (havnivå i dag)
- `karbonkretslop` Karbonkretsløpet: luft (karbondioksid i lufta), foto (fotosyntese), ande (celleånding), ned (nedbryting), brenn (forbrenning), hav (havet tar opp og gir fra seg), lag (blir til kull, olje og gass), opp (vi henter det opp)
- `nitrogenkretslop` Nitrogenkretsløpet: luft (nitrogen i lufta), fiks (nitrogenfiksering), ned (nedbryting (ammonifikasjon)), nitri (nitrifikasjon), opp (planter tar opp nitrogen), dyr (dyr spiser planter), deni (denitrifikasjon)
- `fosforkretslop` Fosforkretsløpet: forv (forvitring), jord (fosfat i jorda), opp (planter tar opp), dyr (dyr spiser), ned (nedbryting), ren (avrenning), sed (lag på bunnen), hev (landet hever seg)
- `iskjerne` Iskjerner forteller om gammelt klima: bor (boret), is (innlandsisen), berg (fjell under isen), aar (ett lag for hvert år), aske (aske fra vulkaner), bobler (luftbobler), gammel (eldst nederst)
- `forsuring` Havet blir surere: luft (mer CO₂ i lufta), reak (gir hydrogenioner), foer (skall som vokser godt), etter (skall som blir tynne), ph (pH faller)
- `klimaendring` Arter flytter når det blir varmere: rype (fjellartene får mindre plass), gammel (gammel tregrense), ny (ny tregrense), nord (arter flytter nordover), makrell (makrell), flaatt (flått)
- `energikilder` Energikilder: vann (vannkraft), vind (vindkraft), sol (solenergi), bio (bioenergi), jord (jordvarme), bolge (bølgekraft), kull (kull), olje (olje og gass), kjerne (kjernekraft)
- `olje` Slik ble olje og gass til: dor (1. Alger synker), begraves (2. Begraves), fanges (3. Fanges)
- `oljefelt` Leting etter og utvinning av olje: skip (seismikkskip), platt (plattform), tett (tett bergart), gass (gass), olje (olje), vann (vann), kilde (kildebergart)
- `gruve` Gruve: dag (dagbrudd), malm (malmåre), sjakt (sjakt), gang (gruvegang), verk (oppredningsverk), avfall (avgangsmasser)
- `arealbruk` Når naturen bygges ned: skog (sammenhengende skog), myr (myr), elv (fri elv), vei (vei deler opp), hytter (hytter), aaker (åker), drener (myr som er fylt igjen)
- `forurensning` Forurensning: luft (røyk og eksos), sur (sur nedbør), jord (farlig avfall i jorda), gjodsel (gjødsel renner ut), utslipp (utslipp fra rør), plast (plast i havet), olje (oljesøl)
- `renseanlegg` Renseanlegg for avløpsvann: inn (1. rist), sand (2. sandfang), slam (3. bunnfelling), bio (4. bakterier), ut (5. rent vann), gass (slammet blir biogass og gjødsel)
- `kompost` Kompost: gront (grønt: matrester), brunt (brunt: løv og kvister), luft (luft), varme (det blir varmt), dyr (småkryp), jord (ferdig kompostjord)
- `livslop` Livsløpet til en T-skjorte: raavare (råvarer), prod (produksjon), frakt (transport), bruk (bruk), ombruk (ombruk og gjenvinning), avfall (avfall)
- `sirkeloko` Sirkulær økonomi: linje (lineær: ta, lag, bruk, kast), lage (lage), bruke (bruke lenge), rep (reparere), om (ombruke), gjen (gjenvinne)
- `vannbruk` Hva verden bruker ferskvann til: land (landbruk), ind (industri), hus (hjem og tjenester)
- `naturvern` Slik tar vi vare på naturen: park (nasjonalpark), rein (villrein), myr (vernet myr), sti (vi følger stien), frem (fremmede arter fjernes), sopp (søpla tas med hjem), insekt (blomstereng og gammelt tre)
- `flom` Flom: regn (mye regn), sno (snøen smelter), slette (flomslette), voll (flomvoll), normal (vanlig vannstand), skog (skog og myr holder på vannet)
- `skred` Fire slags skred: sno (snøskred), stein (steinskred), jord (jordskred), kvikk (kvikkleireskred)
- modell `pangea` Kontinentene over tid. Stilles: alder = Millioner år siden 0–250 mill. år, navn = Navn ja/nei. Tall: alder. Kan spilles av
- modell `plater` Jordplatene beveger seg. Stilles: type = Platene går fra/mot/kollisjon/forbi, tid = Tid 0–100 %. Tall: tid. Kan spilles av
- funksjoner: `F.vaersymbol`, `F.VAERNAVN`, `F.vaermaaler`, `F.pangea`, `F.stein`, `F.STEINNAVN` (se forklaringen øverst i filen)

## kjemi
Stjernereisen: illustrasjoner og modeller til kjemi (js/bilde.js og js/sim.js forklarer hvordan bilder og modeller er laget).  
Funksjonene. Alle gir ferdig SVG og kan stå i fig. Innstillingene i { } kan utelates. Ukjente navn gir feil.  
Molekyler (F.molliste er alle id-ene, F.mol(id) gir navn, formel, atomer og bindinger):  
F.molekyl("etanol", { stil: "kule" | "pinne" | "romfyll", symbol: true, navn: true | "formel" | "egen tekst", vri: [x, y] })  tredimensjonal modell  
F.strek("etansyre", { type: "strek" | "full", gruppe: "karboksyl" | true, skjul: "karboksyl", navn: true, ring: true })  strukturformel. gruppe farger funksjonelle grupper, skjul setter «?» på dem  
F.lewis("vann", { prikker: true, par: false, navn: true })  elektronprikker eller streker med ledige elektronpar  
F.geometri("tetraeder", { vinkel: true, navn: true, par: true, symbol: true })  lineaer, plan, tetraeder, pyramide, vinklet, bipyramide, oktaeder  
F.polymer("kloreten", { skjul: "monomer" | "polymer", navn: true })  eten, propen, kloreten, fenyleten, tetrafluoreten, metylmetakrylat  
Atomer og periodesystem:  
F.elektronkonfig("Fe", { stil: "energi" | "boks" | "tekst", skjul: ["3d"], tom: true }), F.konfig("Fe") gir teksten  
F.trend("atomradius" | "ioneradius" | "ioniseringsenergi" | "elektronegativitet", { merk: ["Na"], skjul: ["Cl"], tall: true, piler: true }), F.trendtall(type, "Na")  
F.spekter("Na" | ["H", "He", "?Li"] | "kontinuerlig" | "sola", { type: "emisjon" | "absorpsjon", navn: true, tall: true, fra: 380, til: 750 })  
Energi, løselighet og elektrokjemi:  
F.energiprofil({ dH: -90, Ea: 60, kat: 30, vis: ["Ea", "dH", "kat"], skjul: ["dH"], tallvis: true, navn: ["A + B", "C"] })  
F.entalpi({ nivaa: [["C + O_2", 0], ["CO_2", -393.5]], piler: [[0, 1, "ΔH"]], skjul: [0], tallvis: true })  nivåer og piler, også til Hess' lov  
F.gibbs({ dH: -92, dS: -199, T: 298, til: 1000 })  ΔG mot temperaturen  
F.loselighet(["KNO3", "NaCl"], { temp: 50, les: "KNO3", punkt: [[30, 80]], maks: 120 }), F.losetall("KNO3", 50) gir tallet. KNO3 NaCl KCl NaNO3 NH4Cl KClO3 CuSO4 PbNO3 sukrose O2  
F.spenningsrekka({ merk: ["Zn"], tall: true, skjul: ["Fe"], bare: ["Mg", "Zn", "Fe", "Cu"] })  
Syrer og baser:  
F.titrerkurve({ stoff: "etansyre", c: .1, V: 25, ct: .1, til: 50, merk: ["halv", "ekvivalens"], indikator: "fenolftalein", sammen: ["saltsyre"] }), F.titrering(stoff, mL, { c, V, ct }) gir pH  
Analyse:  
F.massespektrum("etanol", { tall: true, biter: true, navn: "?" }), eller egne topper [[43, 100], [58, 25, "M^+"]]  
F.ir("etanol", { merk: true, navn: "?", felt: true }), F.nmr("etanol", { merk: true, integral: true, tms: true })  
F.kromatogram([["etanol", 2.1, 100], ["propan-1-ol", 3.8, 40]], { til: 6, tall: true, navn: true }), F.tynnsjikt({ prover: [["A", [.3]], ["X", [.3, .7]]], front: 8, linjal: true })  
Stoffene står i F.massespektrum.stoffer, F.ir.stoffer, F.nmr.stoffer, F.titrerkurve.stoffer og F.polymer.stoffer.  
I tekster i figurene er _2 og _{ab} senket, og ^+ og ^{2−} hevet.
- `vsepr` Formen på molekyler: lineaer (lineær), plan (trigonal plan), tetraeder (tetraedrisk), pyramide (trigonal pyramidal), vinklet (vinklet), bipyramide (trigonal bipyramidal), oktaeder (oktaedrisk), fritt (fritt elektronpar)
- `polaritet` Polare og upolare molekyler: hydrogenklorid (hydrogenklorid), klorgass (klor), vann (vann), karbondioksid (karbondioksid), samlet (samlet dipol)
- `hydrogenbinding` Hydrogenbindinger i vann og is: vann (flytende vann), is (is), hbinding (hydrogenbinding), kovalent (kovalent binding), hull (hulrom)
- `ioneradius` Atomer og ioner: natrium (natriumatom), natriumion (natriumion), klor (kloratom), klorid (kloridion), magnesium (magnesium), magnesiumion (magnesiumion), oksygen (oksygen), oksid (oksidion)
- `orbitaler` Formen på orbitalene: s (s-orbital), px (p langs x), py (p langs y), pz (p langs z), d (d-orbitaler), dz (d-orbital med ring)
- `sigmapi` Sigmabinding og pibinding i eten: sigma (sigmabinding (σ)), pi (pibinding (π)), p (p-orbital), karbon (karbon), hydrogen (hydrogen)
- `spektertyper` Tre slags spektre: kontinuerlig (kontinuerlig spekter), emisjon (emisjonsspekter), absorpsjon (absorpsjonsspekter), lampe (glødende stoff), varm (varm gass), kald (kald gass)
- `energiprofilen` Energiprofil: eksoterm reaksjon: reaktanter (reaktanter), topp (overgangstilstand), Ea (aktiverings- energi), kat (med katalysator), dH (reaksjons- entalpi ΔH), produkter (produkter)
- `kalorimeter` Kalorimeter av isoporkopper: termometer (termometer), rorer (rører), lokk (lokk), isopor (isopor- kopper), luft (luftlag), losning (løsning), reaksjon (reaksjonen)
- `titreroppsett` Oppsett for titrering: byrette (byrette), kran (kran), titrant (titrerløsning), kolbe (erlenmeyerkolbe), prove (prøve med indikator), rorer (magnetrører), pinne (rørepinne), stativ (stativ), klemme (klemme)
- `buffer` Slik virker en buffer: syre (svak syre (HA)), base (korresponderende base (A⁻)), tilsattsyre (tilsatt syre), tilsattbase (tilsatt base)
- `phmeter` pH-meter: skjerm (skjerm), knapper (kalibrering), elektrode (elektrode), membran (glassmembran), losning (prøve), buffere (bufferløsninger)
- `refluks` Koking med refluks (tilbakeløp): kjoler (kjøler), apen (åpen topp), ut (vann ut), inn (vann inn), drape (dråper), damp (damp), kolbe (rundkolbe), blanding (reaksjons- blanding), varme (varmekappe), stativ (stativ)
- `destillasjonsoppsett` Destillasjon med kjøler: termometer (termometer), damp (damp), kolbe (destillasjons- kolbe), blanding (væskeblanding), varme (varmekappe), kjoler (kjøler), inn (vann inn), ut (vann ut), destillat (destillat)
- `sugfilter` Filtrering med sug: trakt (büchnertrakt), krystaller (krystaller), papir (filterpapir), pakning (gummipakning), kolbe (sugekolbe), filtrat (filtrat), slange (vakuumslange), pumpe (vannstrålepumpe)
- `krystallisering` Omkrystallisering: å rense et fast stoff: los (1. løs opp varmt), filtrer (2. filtrer varmt), kjol (3. avkjøl sakte), samle (4. samle og tørk)
- `volumetrisk` Nøyaktig måling av volum: pipette (pipette), ballong (pipettefyller), merke1 (kalibreringsstrek), maalekolbe (målekolbe), merke2 (strek), byrette (byrette), menisk (menisk), oye (øyet i høyde med menisken)
- `galvanisk` Galvanisk celle (Daniell-cellen): venstre (anode (−)), hoyre (katode (+)), bro (saltbro), voltmeter (voltmeter), elektroner (elektroner), ion1 (sinkioner), ion2 (kobberioner), kation (kationer), anion (anioner)
- `elektrolyse` Elektrolyse av kobberklorid: kilde (strømkilde), elektroner (elektroner), katode (katode (−)), anode (anode (+)), kobber (kobber), klorgass (klorgass), pluss (kobberioner), minus (kloridioner)
- `vannelektrolyse` Elektrolyse av vann: hydrogen (hydrogen), oksygen (oksygen), vann (vann med litt salt), katode (katode (−)), anode (anode (+)), kilde (strømkilde)
- `brenselcelle` Brenselcelle med hydrogen: hydrogen (hydrogen inn), anode (anode (−)), membran (membran), katode (katode (+)), oksygen (oksygen inn), vann (vann ut), elektroner (elektroner), protoner (hydrogenioner)
- `litiumbatteri` Litiumionbatteri i bruk: anode (grafitt (−)), katode (metalloksid (+)), ioner (litiumioner), separator (separator), elektroner (elektroner), kobber (kobberfolie), aluminium (aluminiumsfolie)
- `korrosjon` Slik ruster jern under en vanndråpe: drape (vanndråpe), anode (anode), ioner (jernioner), elektroner (elektroner), katode (katode), oksygen (oksygen fra lufta), rust (rust)
- `korrosjonsvern` Tre måter å stoppe rust på: maling (maling), sink (belegg av sink), offer (offeranode)
- `spenningsrekka` Spenningsrekka: uedel (uedle metaller), null (hydrogen), edel (edle metaller)
- `massespektrometer` Massespektrometer: prove (prøve), ionisering (ionisering), akselerasjon (akselerasjon), magnet (magnetfelt), lette (lette ioner), tunge (tunge ioner), detektor (detektor)
- `tynnsjikt` Tynnsjiktskromatografi: kar (kar med lokk), plate (silikaplate), front (væskefront), flekk (flekk), start (startlinje), vaeske (løsemiddel)
- `kolonnekromatografi` Kolonnekromatografi: mobil (løsemiddel), sand (sand), stasjonar (silika), sterk (binder seg sterkt), svak (binder seg svakt), bomull (bomull), kran (kran), fraksjoner (fraksjoner)
- `gasskromatograf` Gasskromatograf: gass (bæregass), injektor (injektor), kolonne (kolonne), ovn (ovn), detektor (detektor), kromatogram (kromatogram)
- `sn2` Substitusjon i ett trinn (SN2): nukleofil (nukleofil), pil (elektronpil), gruppe (utgående gruppe), overgang (overgangstilstand), produkt (produkt)
- `sn1` Substitusjon i to trinn (SN1): gruppe (utgående gruppe), langsom (langsomt trinn), ion (karbokation), nukleofil (nukleofil), rask (raskt trinn), produkt (produkt)
- `addisjon` Addisjon av HBr til eten: dobbel (dobbeltbinding), pil (elektronpil), hbr (hydrogenbromid), ion (karbokation), bromid (bromidion), produkt (brometan)
- `eliminasjon` Eliminasjon i ett trinn (E2): base (base), hydrogen (hydrogenet som tas), dobbel (ny dobbeltbinding), gruppe (utgående gruppe), vann (vann), bromid (bromidion)
- `forestring` Kondensasjon: syre og alkohol blir ester: syre (karboksylsyre), alkohol (alkohol), av (vann spaltes av), ester (esterbinding), vann (vann)
- `radikalreaksjon` Radikalreaksjon: metan og klor i lys: start (1. start), kjede1 (2. kjede), kjede2 (3. kjede), slutt (4. slutt)
- `polymeraddisjon` Addisjonspolymer: fra kloreten til PVC: monomer (monomer), dobbel (dobbeltbinding), kjede (polymerkjede), enhet (enheten som gjentas)
- `kondensasjonspolymer` Kondensasjonspolymer: nylon: disyre (dikarboksylsyre), diamin (diamin), vann (vann), amid (amidbinding), kjede (polymerkjede)
- `peptidbinding` Peptidbinding: aminosyrer kobles sammen: amino (aminogruppe), karboksyl (karboksylgruppe), side (sidegruppe), vann (vann spaltes av), peptid (peptidbinding)
- `proteinstruktur` Et protein har fire nivåer: primar (1. primærstruktur), sekundar (2. sekundærstruktur), tertiar (3. tertiærstruktur), kvartar (4. kvartærstruktur)
- `karbohydrat` Stivelse og cellulose: to måter å koble glukose på: stivelse (stivelse), alfa (α-1,4-binding), enhet (glukoseenhet), cellulose (cellulose), beta (β-1,4-binding), snudd (snudd enhet)
- `fett` Fettmolekyl (triglyserid): glyserol (glyserol), ester (esterbinding), mettet (mettet fettsyre), umettet (umettet fettsyre), dobbel (dobbeltbinding (cis))
- `dnakjemi` Baseparene i DNA: adenin (adenin (A)), tymin (tymin (T)), guanin (guanin (G)), cytosin (cytosin (C)), to (to hydrogenbindinger), tre (tre hydrogenbindinger), ryggrad (sukker og fosfat)
- `katalysator` Katalysator: en metalloverflate: fest (1. fester seg), reager (2. reagerer), slipp (3. slipper taket), metall (platina)
- `enzymkatalyse` Enzym: naturens katalysator: substrat (substrat), aktiv (aktivt sete), enzym (enzym), kompleks (enzym og substrat), produkt (produkter)
- `aluminium` Slik lages aluminium (elektrolyse): anode (anoder av karbon (+)), oksid (aluminiumoksid), elektrolytt (smeltet elektrolytt), gass (CO₂), al (flytende aluminium), katode (katode av karbon (−))
- `jern` Masovn: slik lages jern: fylling (malm, koks og kalk), gass (gass ut), reduksjon (jernet reduseres), co (CO dannes), luft (varm luft), slagg (slagg ut), raajern (råjern ut)
- `plastgjenvinning` Slik blir plast til ny plast: samle (1. samle inn), sorter (2. sortere), kvern (3. kverne), vask (4. vaske), smelt (5. smelte), nytt (6. ny plast), kjemisk (kjemisk gjenvinning)
- `gronnkjemi` Grønn kjemi: de tolv prinsippene: avfall (mindre avfall), atom (atomøkonomi), syntese (ufarlige synteser), produkt (trygge produkter), losemiddel (trygge løsemidler), energi (lite energi), raavare (fornybar råvare), trinn (få trinn), kat (katalysatorer), nedbrytes (brytes ned), maling (måling underveis), sikkerhet (unngå ulykker)
- modell `molekyl3d` Molekyl i 3D. Stilles: mol = Molekyl vann/karbondioksid/ammoniakk/metan/eten/etanol/etansyre/benzen/glukose, stil = Modell kule/pinne/romfyll. Tall: atomer, bindinger, elektronpar. Kan spilles av
- modell `bohrovergang` Elektronet hopper i hydrogenatomet. Stilles: a = Fra nivå 1–6, b = Til nivå 1–6. Tall: energi, bolgelengde. Kan spilles av
- modell `kollisjon` Kollisjoner mellom partikler. Stilles: T = Temperatur 0–80 °C, n = Partikler av hvert slag 4–24, kat = Katalysator nei/ja. Tall: fart. Kan spilles av
- modell `likevekt` Likevekten mellom to gasser i en sprøyte. Stilles: T = Temperatur 0–80 °C, V = Volum 1–4 L, m = Tilsatt NO₂ 0–0.1 mol. Tall: no2, n2o4, K. Kan spilles av
- modell `titrering` Titrering med natriumhydroksid eller saltsyre. Stilles: stoff = Prøven i kolben saltsyre/etansyre/ammoniakk, ind = Indikator bromtymolblatt/fenolftalein/metylrodt, v = Tilsatt fra byretten 0–50 mL. Tall: pH
- modell `buffersim` Buffer og vann når vi tilsetter syre eller base. Stilles: n = Tilsatt: syre (−) eller base (+) -90–90 mmol. Tall: vann, buffer
- modell `cellespenning` Lag en galvanisk celle. Stilles: v = Metall til venstre Mg/Zn/Fe/Cu/Ag, k = Metall til høyre Mg/Zn/Fe/Cu/Ag. Tall: U
- modell `litiumlading` Litiumionbatteri: bruk og lading. Stilles: ladet = Hvor fullt batteriet er 0–100 %, hva = Vi bruk/lad. Tall: ladet
- modell `fotometer` Fotometer: jo mer stoff, jo mindre lys. Stilles: c = Konsentrasjon 0–10 mmol/L, l = Bredde på glasset 1–4 cm. Tall: A
- modell `entropi` Entropi: hvorfor gassen sprer seg. Stilles: n = Antall molekyler 2–40. Tall: W. Kan spilles av
- modell `gibbsenergi` Går reaksjonen av seg selv? ΔG = ΔH − TΔS. Stilles: H = ΔH -200–200 kJ/mol, S = ΔS -300–300 J/(K·mol), T = Temperatur 0–1000 K. Tall: G
- funksjoner: `F.mol`, `F.molliste`, `F.molekyl`, `F.strek`, `F.lewis`, `F.geometri`, `F.trendtall`, `F.trend`, `F.konfig`, `F.elektronkonfig`, `F.spektre`, `F.spekter`, `F.energiprofil`, `F.entalpi`, `F.losetall`, `F.loselighet`, `F.titrering`, `F.titrerkurve`, `F.spenningsrekka`, `F.massespektrum`, `F.ir`, `F.kromatogram`, `F.tynnsjikt`, `F.polymer`, `F.nmr`, `F.gibbs` (se forklaringen øverst i filen)

## kjokken
Kjøkkenet: redskap, mål, teknikker, hygiene, varme, bildeoppskrifter, oppskriftskortet og modeller (mat og helse).  
js/bilde.js og js/sim.js forklarer hvordan bilder og modeller er laget. Filen virker alene, uten tegn/mat.js.  
REDSKAP   F.redskap("visp", { b: 80 })                   ett redskap på gjennomsiktig bunn. snu: true speiler. alt: teksten som leses (sier ikke navnet av seg selv)  
F.redskap("visp", { b: 80, x: 10, y: 20 })     samme, til bruk inne i en annen SVG. grader: false gir kjoleskap og fryser uten gradetallet på døra  
F.REDSKAP.visp = { navn: "visp", bruk: "Piske inn luft", tegn }      alle redskapene, til oppgaver som trekker tilfeldig  
kniver og skjæring: kokkekniv gronnsakskniv brodkniv spekekniv smorekniv skjaerefjol skreller rivjern ostehovel pizzahjul  
røre og løfte: visp spiralvisp slikkepott ose sleiv stekespade tang sil dorslag kjevle pensel potetstapper hvitlokspresse sitronpresse boksapner morter  
maskiner: handmikser stavmikser foodprosessor brodrister vannkoker mikrobolgeovn komfyr kjoleskap fryser oppvaskmaskin vaffeljern takke  
boller og mål: bakebolle miksebolle desilitermal litermal spiseskje teskje kryddermal malesett kjokkenvekt steketermometer minuttur  
gryter og former: kasserolle gryte lokk stekepanne wok langpanne stekebrett brodform kakeform muffinsform ildfastform rist bakepapir  
rent og trygt: grytekluter forkle kjokkenhandkle oppvaskkost svamp klut sape brannteppe  
bordet: gaffel kniv skje bestikk tallerken dyptallerken bolle glass kopp serviett matboks termos syltetoyglass fruktspyd  
MÅL OG KNOTTER (alt: teksten som leses. Den røper ikke tallet av seg selv)  
F.maalebeger({ dl: 2.5, stor: true, farge: "#8fcbe9" })        litermål med 10 dl er det vanlige, stor: false gir et mål på 5 dl. Strek for hver halve dl. tekst: false tar bort tallene  
F.skjemaal(["1 ss", "0,5 ts", "2 krm"])                        måleskjeer med innhold, i riktig forhold (15, 5 og 1 ml). farge på innholdet, tekst: false skjuler målene  
F.kjokkenvekt({ g: 350, ting: "mel" })                         ting: mel sukker salt havregryn ris kakao linser rosiner (i bolle), en vare under, eller egen SVG. enhet: "kg"  
F.steketermometer({ grader: 75, ting: "kjott" })               ting: en vare, egen SVG eller "" (bare termometeret)  
F.ovn({ grader: 200, program: "varmluft", hylle: "midten" })   program: "over- og undervarme" varmluft grill undervarme lys. hylle: øverst midten nederst. mat: egen SVG på platen  
F.platetopp({ plater: [0, 6, 0, 3] })                          ovenfra: bak venstre, bak høyre, foran venstre, foran høyre, 0–9. tekst: false skjuler tallene  
F.mengde(1.5) = "1 ½", F.mengde(2.3) = "2,3"  
varer (ting): gulrot lok tomat agurk salat kylling kjott kjottdeig laks egg melk ost smor brod potet paprika eple mel baer rester  
OPPSKRIFT  F.oppskrift({ tittel: "Havregrøt", porsjoner: 2, til: 6, tid: "10 min", ovn: "200 grader", voksen: "ved komfyren", bilde: F.rett("havregrot"),  
ting: [[2, "dl", "havregryn"], [0.5, "ts", "salt"], "På toppen", ["", "", "litt kanel"]], utstyr: ["kasserolle"], steg: ["…"], bildesteg: [svg, …], tips: "…" })  
Tallene i ting gjelder for «porsjoner» og regnes om til «til». En tekst i ting blir en liten overskrift. voksen: true gir bare «Sammen med en voksen».  
enhet: "boller" når oppskriften gir stykker. Rutene kan krysses av på skjermen og er tomme på papir. Tall inne i stegene regnes ikke om. CSS: klassene fopp…  
F.bildesteg("pannekakesteg")          alle rutene som en liste til bildesteg i kortet. F.bildesteg("pannekakesteg", 4, { b: 150 }) er én rute (til rekke og par)  
F.bildestegtekst("pannekakesteg")     [["visp mel og melk", "Ha mel og …"], …]  
Virker for: handvask eggkoking koking oppvask kutt lokkutt varmemetoder varmeoverforing jevning emulsjon gluten heving deigsteg  
pannekakesteg grotsteg sausesteg suppesteg kakesteg  
BILDER     F.bilde(id, { navn: true })  
hygiene og sikkerhet: handvask korshygiene kledd kjokkenet sikkerkjokken forstehjelp brann kjoleskapet temperaturer oppvask  
teknikk: skjaereteknikk vippegrep tunnelgrep kutt lokkutt eggdeling koking varmemetoder varmeoverforing eggkoking  
hva som skjer i maten: jevning emulsjon bruning gluten heving  
i steg: deigsteg kakesteg pannekakesteg sausesteg suppesteg grotsteg      bordet og planen: dekkebord anretning rekkefolge  
Bilder med nummer i rutene kan vises uten: F.bilde("lokkutt", { nr: false })  
MODELLER   F.sim(id, start)  
porsjoner { n, rett: pannekaker|grot|suppe }   matogtid { temp, timer }   kjernetemperatur { ovn, min, ting: stek|kylling }   koktegg { min }  
hevedeig { temp, min }   kokepunkt { plate, min }   arbeidsplan { potet, fisk, salat: minutter før klokka 17 }  
Tallene er forenklede modeller: de viser hvordan det henger sammen, og er ikke en stektetabell.
- `handvask` Slik vasker du hendene: vaat (skyll), saape (såpe), mellom (mellom fingrene), tommel (tomlene), negler (fingertuppene), tork (skyll og tørk)
- `korshygiene` Hold rått kjøtt og grønnsaker hver for seg: kjott (rått kjøtt), bakterier (bakterier), salat (salat med kjøttsaft), rodfjol (egen fjøl til rått kjøtt), vask (vask i mellom), gronnfjol (egen fjøl til grønt)
- `kledd` Klar for kjøkkenet: haar (samlet hår), erme (oppbrettede ermer), hender (rene hender), ringer (ingen ringer), negler (korte negler), plaster (plaster på sår), forkle (rent forkle)
- `kjokkenet` Kjøkkenet på skolen: kjoleskap (kjøleskap), skap (overskap), vifte (vifte), teppe (brannteppe), forstehjelp (førstehjelp), vask (vask), benk (benk), avfall (avfall), skuff (skuffer), komfyr (komfyr)
- `sikkerkjokken` Finn farene på kjøkkenet: haar (løst hår), haandtak (håndtak ut av kanten), klut (klut ved plata), kniv (kniv i oppvask- vannet), vann (vann på gulvet), skuff (åpen skuff), ledning (ledning ved vann)
- `forstehjelp` Førstehjelp på kjøkkenet: brent (brent deg?), vann (lunkent vann i 20 minutter), kutt (kuttet deg?), press (press og hold hånden opp), plaster (plaster), ring (ring 113)
- `brann` Brann i fett: kvel flammene, bruk aldri vann: lokk (legg på lokk), skru (skru av plata), vann (aldri vann!), ring (ring 110)
- `eggkoking` Så lenge koker egget: m4 (4 minutter), m6 (6 minutter), m8 (8 minutter), m10 (10 minutter)
- `kjoleskapet` Hva skal ligge hvor i kjøleskapet?: ferdig (rester og ferdigmat), meieri (ost, melk og yoghurt), raatt (rått kjøtt og fisk), gront (grønnsaker og frukt), dor (drikke, smør og syltetøy), grader (4 grader)
- `temperaturer` Temperaturer på kjøkkenet: koking (vann koker), kjerne (trygt gjennomstekt), varmhold (holde maten varm), fare (faresonen), kjol (kjøleskap), frys (fryser)
- `skjaereteknikk` Bjørneklo og grepet om kniven: klo (bjørneklo), knoker (knokene styrer kniven), tupper (fingertuppene er trukket inn), spiss (spissen i fjøla), grep (fast grep om skaftet), skiver (like tykke skiver)
- `vippegrep` Vippegrep: hakke urter og løk: spiss (spissen blir stående), flat (flat hånd oppå bladet), skaft (skaftet går opp og ned), urter (hakket persille)
- `tunnelgrep` Tunnelgrep: dele runde ting i to: tommel (tommelen på den ene siden), fingre (fingrene på den andre siden), tunnel (tunnelen), flat (flat side ned), kniv (kniven)
- `kutt` Måter å kutte på: skiver (skiver), staver (staver), terninger (terninger), strimler (strimler), finhakk (finhakk), baater (båter)
- `lokkutt` Slik hakker du løk: del (del i to), langs (snitt mot roten), tvers (skjær på tvers), hakk (små terninger)
- `eggdeling` Skille plomme og hvite: skall (halvt skall), plomme (plomme), hvite (eggehvite), bolle1 (bolle til hviter), bolle2 (bolle til plommer)
- `koking` Fra rolig til fosskoking: posjere (posjere), trekke (trekke), smaakoke (småkoke), fosskoke (fosskoke)
- `oppvask` Vask opp i riktig rekkefølge: glass (1. glass), bestikk (2. bestikk), tallerkener (3. tallerkener), gryter (4. gryter)
- `varmemetoder` Sju måter å varme mat på: koke (koke), dampe (dampe), steke (steke), ovnsbake (bake i ovn), wokke (wok), grille (grille), mikro (mikrobølge)
- `varmeoverforing` Slik kommer varmen fram til maten: ledning (ledning), stromning (strømning), straaling (stråling)
- `jevning` Mel tykner sausen: kaldt (rør ut i kaldt), varm (varm opp, rør), sveller (kornene sveller), tykk (sausen er tykk)
- `emulsjon` Olje og vann blandes med eggeplomme: lag (olje over vann), ristet (ristet), emulsjon (med eggeplomme)
- `bruning` Bruning gir smak og farge: blek (ikke brunet), lys (så vidt gyllen), brun (gyllenbrun), svidd (svidd), grense (bruningen begynner)
- `gluten` Elting lager et seigt nett: for (før elting), etter (etter elting), luft (holder på lufta)
- `heving` Fire måter å få luft i deigen: gjaer (gjær), bakepulver (bakepulver), pisket (pisket luft), damp (damp)
- `deigsteg` Fra mel til ferdig brød: blande (bland), elte (elt), heve (hev), forme (form), etterheve (etterhev), stek (stek)
- `pannekakesteg` Pannekaker i seks steg: mel (visp mel og melk), egg (ha i egg), hvile (la røra svelle), hell (hell i varm panne), snu (snu), spis (server)
- `grotsteg` Havregrøt i seks steg: maal (mål havregryn), vann (ha i vann), kok (kok opp), ror (rør og småkok), salt (smak til med salt), spis (server)
- `sausesteg` Hvit saus i seks steg: smor (smelt smør), mel (rør inn mel), melk (spe med melk), kok (småkok), smak (smak til), bruk (server)
- `suppesteg` Grønnsakssuppe i seks steg: kutt (kutt grønnsaker), fres (fres løk), vann (hell i kraft), kok (småkok), mos (kjør glatt), spis (server)
- `kakesteg` Sukkerbrød i seks steg: pisk (pisk eggedosis), sikt (sikt i mel), vend (vend forsiktig), form (hell i form), stek (stek), pynt (avkjøl og pynt)
- `dekkebord` Slik dekker du bordet: tallerken (tallerken), gaffel (gaffel), kniv (kniv), skje (suppeskje), glass (glass), serviett (serviett), dessert (dessertskje)
- `anretning` Samme mat, to måter å legge den opp på: rotete (rotete), fin (fint lagt opp), farger (farger), hoyde (litt høyde), kant (ren kant)
- `rekkefolge` Plan for middag klokka fem: klar (gjør klar), potet (poteter: skrell og kok), fisk (laks: krydre og stek), salat (salat: skyll og kutt), bord (dekk bordet), spis (spis)
- modell `porsjoner` Oppskriften til flere eller færre. Stilles: n = Personer 1–12, rett = Rett pannekaker/grot/suppe. Tall: n, hvetemel, melk, egg, salt
- modell `matogtid` Bakterier i maten som står framme. Stilles: temp = Temperatur -18–100 °C, timer = Tid 0–12 timer. Tall: temp, timer, antall, fare
- modell `kjernetemperatur` Kjernetemperatur i en stek. Stilles: ovn = Ovnen 100–225 °C, min = Tid i ovnen 0–150 min, ting = Kjøtt stek/kylling. Tall: kjerne, ovn, min
- modell `koktegg` Så lenge koker egget. Stilles: min = Koketid 0–14 min. Tall: min
- modell `hevedeig` Gjærdeig som hever. Stilles: temp = Temperatur 0–60 °C, min = Tid 0–180 min. Tall: ganger, temp, min
- modell `kokepunkt` Vann på plata. Stilles: plate = Plata 0–9, min = Tid 0–30 min. Tall: temp, koker, plate. Kan spilles av
- modell `arbeidsplan` Middagen er klokka fem. Når må du begynne?. Stilles: potet = Poteter, start 5–60 min før, fisk = Laks, start 5–60 min før, salat = Salat, start 5–60 min før. Tall: potet, fisk, salat, passer
- funksjoner: `F.REDSKAP`, `F.redskap`, `F.bildesteg`, `F.bildestegtekst`, `F.mengde`, `F.maalebeger`, `F.skjemaal`, `F.kjokkenvekt`, `F.steketermometer`, `F.ovn`, `F.platetopp`, `F.oppskrift` (se forklaringen øverst i filen)

## kropp
Stjernereisen: illustrasjoner av menneskekroppen (js/bilde.js forklarer hvordan de er laget)
- `oye` Øyet: hornhinne (hornhinnen), pupill (pupillen), iris (regnbuehinnen), linse (linsen), glass (glasslegemet), netthinne (netthinnen), gulflekk (den gule flekken), nerve (synsnerven), senehinne (senehinnen)
- `hjerte` Hjertet med fire kammer: ovrehulvene (øvre hulvene), nedrehulvene (nedre hulvene), hforkammer (høyre forkammer), hkammer (høyre hjertekammer), vforkammer (venstre forkammer), vkammer (venstre hjertekammer), skillevegg (skilleveggen), muskel (hjertemuskelen), seilklaff (seilklaff), lommeklaff (lommeklaff), lungepulsaare (lungepuls- åren), lungevene (lungevenene), aorta (hovedpulsåren)
- `blodomlop` Blodomløpet: det lille og det store kretsløpet: lunger (lungene), lungepuls (lungepulsåren), lungeven (lungevenen), lille (det lille kretsløpet), hjerte (hjertet), vener (vener), arterier (arterier), store (det store kretsløpet), kapillar (hårrør (kapillærer)), kropp (cellene i kroppen)
- `blod` Blodet: rod (røde blodceller), hvit (hvit blodcelle), plate (blodplater), plasma (plasma), vegg (veggen i blodåren)
- `blodprove` Blod som har stått i ro i et glass: plasma (plasma), hvite (hvite blodceller og blodplater), rode (røde blodceller)
- `blodarer` Tre slags blodårer: arterie (arterie), kapillar (hårrør (kapillær)), vene (vene), muskel (muskellag), bindevev (bindevev), innerst (innerste cellelag), klaff (klaff)
- `lunger` Lungene og luftveiene: strupehode (strupehodet), luftror (luftrøret), bronkie (hoved- bronkie), bronkioler (små luftrør (bronkioler)), alveoler (lungeblærer (alveoler)), hlunge (høyre lunge), vlunge (venstre lunge), hjerte (hjertet), mellomgulv (mellomgulvet)
- `alveole` Gassutveksling i en lungeblære: alveole (lungeblære (alveole)), vegg (tynn vegg), oksygen (oksygen), karbondioksid (karbondioksid), harror (hårrør), blodcelle (rød blodcelle), fattig (oksygenfattig blod)
- `alveoler` Lungeblærer med hårrør rundt: luftroer (lite luftrør (bronkiole)), blaere (lungeblære (alveole)), apen (åpen lungeblære), nett (nett av hårrør), inn (oksygenfattig blod inn), ut (oksygenrikt blod ut)
- `fordoyelse` Fordøyelsessystemet: munn (munnen), spytt (spyttkjertler), spiseror (spiserøret), lever (leveren), galle (galleblæren), magesekk (magesekken), bukspytt (bukspytt- kjertelen), tolvfinger (tolvfinger- tarmen), tynntarm (tynntarmen), tykktarm (tykktarmen), blindtarm (blindtarmen), endetarm (endetarmen)
- `tarmtott` En tarmtott i tynntarmen: naering (næringsstoffer), overflate (mikrototter), celle (ett lag med celler), slim (slimcelle), harror (hårrør), lymfe (lymfeåre), arterie (arterie), vene (vene)
- `nyre` En nyre i snitt: bark (nyrebarken), marg (nyremargen), kalk (nyrekalk), bekken (nyrebekkenet), arterie (nyrearterien), vene (nyrevenen), urinleder (urinlederen), kapsel (nyrekapselen)
- `nefron` Et nefron: nyrens lille filter: glomerulus (glomerulus), kapsel (Bowmans kapsel), proksimal (proksimale tubulus), henle (Henles sløyfe), distal (distale tubulus), samleror (samlerør), harror (hårrør), inn (blod inn)
- `urinveier` Nyrene og urinveiene: nyre (nyre), binyre (binyre), aorta (hovedpulsåren), hulvene (nedre hulvene), urinleder (urinleder), blaere (urinblæren), urin (urin), urinror (urinrøret)
- `hud` Huden i snitt: haar (hår), pore (pore), overhud (overhuden), laerhud (lærhuden), underhud (underhuden), talg (talgkjertel), muskel (hårmuskel), svette (svettekjertel), blodaare (blodårer), folelegeme (følelegeme), trykk (trykklegeme)
- `tann` En tann i snitt: krone (kronen), rot (roten), emalje (emaljen), tannbein (tannbeinet), pulpa (tannmargen (pulpa)), kjott (tannkjøttet), rotkanal (rotkanalen), bein (kjevebeinet), nerve (nerver og blodårer)
- `karies` Hull i tannen, steg for steg: frisk (frisk tann), emaljehull (hull i emaljen), tannbeinhull (hull i tannbeinet), betennelse (betennelse i tannmargen)
- `ore` Øret: ytre (det ytre øret), gang (øregangen), trommehinne (trommehinnen), hammer (hammeren), ambolt (ambolten), stigboyle (stigbøylen), buegang (buegangene), snegle (sneglehuset), nerve (hørselsnerven), trompet (øretrompeten)
- `nese` Nesen og luktesansen: duft (duftstoffer), nesebor (neseboret), nesehule (nesehulen), lukt (luktesanseceller), kolbe (luktekolben), nerve (luktebanen), hjerne (hjernen), gane (ganen), svelg (svelget)
- `tunge` Tunga og en smaksløk: tunga (tunga), papiller (papiller), smakslok (smaksløk), stoff (smaksstoffer), pore (smakspore), sanseceller (sanseceller), nerve (nerve)
- `smaker` De fem grunnsmakene: sott (søtt), surt (surt), salt (salt), bittert (bittert), umami (umami)
- `sanser` De fem sansene: syn (synet), horsel (hørselen), lukt (luktesansen), smak (smakssansen), foles (følesansen)
- `kroppsdeler` Kroppen utenpå: haar (hår), oye (øye), nese (nese), munn (munn), skulder (skulder), arm (arm), mage (mage), laar (lår), kne (kne), ta (tå), ore (øre), hals (hals), finger (finger), haand (hånd), albue (albue), bein (bein), fot (fot)
- `skjelett` Skjelettet: kranium (kraniet), kjeve (underkjeven), krageben (kragebein), skulderblad (skulderblad), ribbein (ribbein), brystben (brystbein), overarm (overarmsbein), ryggrad (ryggraden), spolebein (spolebein), albuebein (albuebein), bekken (bekkenet), laarbein (lårbein), kneskjel (kneskål), skinneben (skinnebein), leggben (leggbein), fotben (fotbein)
- `muskler` Musklene forfra: ansikt (ansiktsmuskler), delta (skulder- muskelen), bryst (brystmuskelen), biceps (biceps), skraa (skrå mage- muskler), mage (rett magemuskel), underarm (underarms- muskler), innside (lårets innside), skredder (skredder- muskelen), laar (lårmusklene), knesene (sene), skinn (skinnleggs- muskelen)
- `musklerbak` Musklene bakfra: kappe (kappemuskelen), delta (skulder- muskelen), skulderblad (muskler på skulderbladet), triceps (triceps), rygg (den brede ryggmuskelen), underarm (underarms- muskler), sete (setemuskelen), hamstring (hamstrings- musklene), legg (leggmuskelen), akilles (akillessenen)
- `ledd` Kneleddet skåret gjennom, sett fra siden: laarbein (lårbein), sene (sene), kneskaal (kneskål), brusk (brusk), vaeske (leddvæske), menisk (menisk), kapsel (leddkapsel), leddbaand (leddbånd), skinnebein (skinnebein)
- `kne` Kneleddet forfra, uten kneskål: laarbein (lårbein), fremre (fremre korsbånd), bakre (bakre korsbånd), brusk (brusk), menisk (menisk), ytre (ytre sidebånd), indre (indre sidebånd), skinnebein (skinnebein), leggbein (leggbein)
- `knokkel` En knokkel skåret gjennom: brusk (leddbrusk), svamp (svampaktig bein), rod (rød beinmarg), kompakt (tett bein), marg (gul beinmarg), hinne (beinhinne), aare (blodåre)
- `hjerne` Hjernen sett fra siden: panne (pannelappen), isse (isselappen), nakke (nakkelappen), tinning (tinninglappen), lille (lillehjernen), stamme (hjernestammen)
- `hjernekart` Hva de ulike delene av hjernebarken gjør: planer (planer og valg), beveg (bevegelse), foles (berøring), tale (tale), spraak (forstå språk), horsel (hørsel), syn (syn), balanse (balanse)
- `hjernesnitt` Hjernen delt på midten: store (storehjernen), bjelke (hjernebjelken), thalamus (thalamus), hypothalamus (hypothalamus), hypofyse (hypofysen), hippocampus (hippocampus), lille (lillehjernen), stamme (hjernestammen), marg (ryggmargen)
- `nervesystem` Nervesystemet: hjerne (hjernen), marg (ryggmargen), nerver (nerver), isjias (isjiasnerven)
- `nervecelle` En nervecelle: dendritt (dendritter), kropp (cellekropp), kjerne (cellekjerne), akson (akson), myelin (myelin), innsnoring (innsnøring), ende (endeknopper)
- `synapse` Synapsen: der nerveceller møtes: sender (nervecellen som sender), mito (mitokondrie), sekker (blærer med signalstoff), stoff (signalstoff), pumpe (pumpe), mottakere (mottaker (reseptor)), mottaker (nervecellen som mottar)
- `synapserus` Slik kan et rusmiddel virke i synapsen: vanlig (vanlig), medrus (med rusmiddel), pumpe (pumpen virker), rus (pumpen er tett)
- `refleks` Refleksbuen: hånden trekkes bort før du rekker å tenke: sanse (sansecelle i huden), sansenerve (sansenerve), marg (ryggmargen), bryter (bryternerve), beveg (bevegelsesnerve), muskel (muskel), hjerne (til hjernen)
- `aksjonspotensial` Et nervesignal: aksjonspotensialet: hvile (hvile), terskel (terskel), opp (natrium inn), ned (kalium ut), under (kort pause)
- `hormoner` Kjertlene som lager hormoner: hypofyse (hypofysen), kongle (konglekjertelen), skjold (skjoldbrusk- kjertelen), binyre (binyrene), bukspytt (bukspytt- kjertelen), eggstokk (eggstokkene), testikkel (testiklene)
- `temperatur` Huden når du er varm, og når du fryser: svette (svette), varme (varme ut), vide (vide blodårer), haar (reiste hår), muskel (hårmuskel), trange (trange blodårer)
- `forsvar` Kroppens ytre forsvar: taarer (tårer), slim (slim og flimmerhår), spytt (spytt), hud (huden), syre (magesyre), gode (gode bakterier), mikrober (mikrober)
- `immun` Immunforsvaret steg for steg: spise (eteceller), hjelpe (T-hjelpecelle), b (B-celle), plasma (plasmacelle), antistoff (antistoffer), husk (hukommelses- celle), drepe (T-drepecelle), syk (infisert celle)
- `vaksine` Antistoff i blodet etter vaksine og smitte: dose1 (1. dose), svar1 (første svar), dose2 (2. dose), svar2 (sterkere svar), smitte (smittet), svar3 (raskt svar), uten (uten vaksine)
- `vaksinering` Å ta vaksine: sproyte (sprøyte), arm (overarmen), helse (helsesykepleier)
- `smitte` Slik smitter vi, og slik stopper vi smitten: draaper (dråper), beroring (berøring), vask (vask hendene), albue (host i albuen)
- `livmor` Livmoren, egglederne og eggstokkene: eggleder (eggleder), eggstokk (eggstokk), egg (eggcelle), livmor (livmorens muskelvegg), slimhinne (slimhinnen), hals (livmorhalsen), skjede (skjeden)
- `testikkel` Testikkelen skåret gjennom, og en sædcelle: kanaler (sædkanaler), bitestikkel (bitestikkel), saedleder (sædleder), aarer (blodårer), pung (pungen), hode (hode med DNA), midt (mitokondrier), hale (hale)
- `menssyklus` Menstruasjonssyklusen i 28 dager: folikkel (egget modnes), losning (eggløsning), gult (det gule legemet), ostrogen (østrogen), lh (LH), progesteron (progesteron), mens (mens), slimhinne (slimhinnen vokser)
- `befruktning` Fra egg og sædcelle til en liten klump av celler: egg (eggcelle), saed (sædcelle), kjerne (cellekjerne), en (1 celle), to (2), fire (4), klump (klump), blastocyst (festes i livmoren)
- `foster` Slik vokser fosteret: u5 (uke 5), u8 (uke 8), u12 (uke 12), u20 (uke 20), u40 (uke 40)
- `gravid` Fosteret i livmoren: morkake (morkaken), snor (navlestrengen), vann (fostervann), foster (fosteret), livmor (livmoren), hals (livmorhalsen)
- `tallerken` Tallerkenmodellen: gront (grønnsaker), korn (poteter, fullkornspasta, ris eller grovt brød), protein (fisk, bønner, egg eller kjøtt), vann (vann)
- `naeringsstoffer` Næringsstoffene i maten: karbo (karbohydrater), fett (fett), protein (proteiner), vitamin (vitaminer og mineraler), fiber (fiber), vann (vann)
- `folelser` Følelser: glad (glad), trist (trist), sint (sint), redd (redd), overrasket (overrasket), rolig (rolig)
- `tenner` Melketenner og voksentenner: melk (20 melketenner), voksen (32 voksentenner), fortenner (fortenner), hjornetann (hjørnetann), jeksler (jeksler)
- `blodtyper` Blodtypene i ABO-systemet: a (A), b (B), ab (AB), null (0), antigen (antigener på blodcellene), antistoff (antistoffer i plasma)
- `saar` Slik gror et sår: s1 (1. såret blør), s2 (2. blodet størkner), s3 (3. skorpe), s4 (4. ny hud)
- `muskelfiber` Fra muskel til muskelfiber: muskel (muskel), bunt (bunt), fiber (muskelfiber), fibrill (myofibril), aktin (aktin), myosin (myosin), kort (trukket sammen)
- `regulering` Kroppen holder temperaturen på omtrent 37 °C: varm (for varm), svette (svetter, årene utvider seg), hjerne (hypothalamus måler og styrer), kald (for kald), skjelve (skjelver, årene trekker seg sammen), normal (37 °C)
- `leddtyper` Fire typer ledd: kule (kuleledd), hengsel (hengselledd), drei (dreieledd), sadel (sadelledd)
- `roykelunger` En frisk lunge og en lunge etter mange års røyking: frisk (frisk lunge), royk (røykerens lunge), svulst (svulst), kols (ødelagte lungeblærer)
- `pubertet` Puberteten: kroppen blir voksen: hoyde (vokser fort), kviser (kviser), bryst (bryster), hofter (bredere hofter), stemme (dypere stemme), skuldre (bredere skuldre), haar (hår på kroppen), svette (mer svette)
- `prevensjon` Noen vanlige prevensjonsmidler: kondom (kondom), pille (p-piller), stav (p-stav), spiral (spiral), ring (p-ring), nod (nødprevensjon)
- modell `pust` Slik puster du. Stilles: v = Luft i hvert pust 0.5–3 L, f = Pust i minuttet 8–48 ganger. Tall: minutt, volum, frekvens. Kan spilles av
- modell `arm` Musklene som bøyer og strekker armen. Stilles: v = Bøy i albuen 0–130 °. Tall: vinkel, biceps, triceps. Kan spilles av
- modell `blodsukker` Blodsukkeret etter et måltid. Stilles: k = Karbohydrater 10–120 g, v = Kroppen frisk/uten/med. Tall: topp, etterTo. Kan spilles av
- modell `puls` Pulsen fra hvile til løping. Stilles: i = Hvor hardt 0–100 %, a = Alder 6–80 år. Tall: puls, maks, hvile. Kan spilles av
- funksjoner: `F.matvare` (se forklaringen øverst i filen)

## kunst
Kunst og håndverk: farge, form, tegning, rom, foto, mønster, grafisk formgiving, film og tegneserie  
LISTENE med lovlige navn ligger på F: F.FARGENAVN, F.PALETT, F.STREK, F.SKRAVERING, F.STRUKTUR, F.GRUNNFORM, F.BYGDAV, F.ANSIKTSUTTRYKK, F.ALDER, F.UTSNITT, F.KOMPOSISJON, F.TEGNESTEG, F.MOTIV,  
F.MONSTERREGEL, F.RUTEFARGER, F.SKRIFT, F.PLAKATSLAG, F.PLAKATTEMA, F.PIKTOGRAM, F.TING, F.BILDEREKKE, F.SERIER, F.UTTRYKK. Et ukjent navn gir en feil som lister opp de lovlige. navn: true skriver navnet på bildet (røper svaret i en oppgave).  
FARGE  (pigment = maling, lys = skjerm. Malingen regnes med hvordan fargestoffer slipper lys gjennom; det er et anslag, og ekte maling varierer)  
F.fargesirkel({ deler: 12 | 6, navn, merk: ["gul", "fiolett"], slag: "primær" | "sekundær" | "tertiær" | "varm" | "kald", skjul: ["oransje"], tall, system: "maling" | "trykk" | "lys" (se F.fargesirkel.system) })  
F.farge("rødoransje") | F.farge(["gul", ["min farge", "#12aa88"]], { navn: false, tall, slag: "strok" | "klatt" })   F.farge.hex(navn), .bland({ gul: 2, cyan: 1 }) og .avstand(a, b) (under 2 knapt synlig, 6 nær)  
F.blanding(["gul", "blå"], { skjul: true (viser ?), deler: [2, 1], svar: "grønn" (teksten under) })   tuber: gul magenta cyan rød blå grønn hvit svart oker brun  
F.fargetrapp("blå", { slag: "lyshet" | "metning" | "kulør" | "hvit" | "svart" | "grå", n: 7, merk, tall })   F.palett("varm", { n, navn })   F.fargemotiv("landskap" | "stilleben" | "by", paletten eller fem farger, { navn })  
STREK, FORM, STRUKTUR  
F.strekslag("tynn")  (F.strek finnes i kjemi)   F.skravering("kryss", tone 0–1, { trapp: 6 (lys til mørk), tall })   F.struktur("bark")   F.grunnform("trekant", { farge, fyll: false })  
F.bygdav("katt", { steg: 1 (formene løse) | 2 (satt sammen) | 3 (ferdig tegning) | "alle" })  
LYS OG ROM  
F.kroppsform("kule" | "terning" | "sylinder" | "kjegle", { lys: "venstre" | "høyre" | "bak" | "foran" | "over" | "lavt", stil: "tone" | "blyant", farge })  
F.perspektiv("rom" | "gate" | "kasser", { x, y (forsvinningspunktet), linjer: true })   F.topunkt({ avstand, horisont, hoyde, linjer })  
F.scene("fjell" | "strand", { forgrunn, mellom, bak, horisont, storrelse, overlapp, luft (alle true/false), navn, tall, linje })   F.overlapping({ paa, forminsk, navn })  
MENNESKER  (målene er gjennomsnitt; folk er ulike)  
F.ansiktsuttrykk("glad", { person: 0–7, strek: true })   F.ansiktmaal({ vis: "linjer" | "midt" | "ore" | "bredde" | "ingen", retning: "forfra" | "profil", person, navn, strek })  
F.kroppmaal({ alder: "voksen" eller ["baby", "seks", "voksen"], linjer, navn, tall, lik: true (like høye) })  
FOTO  
F.utsnitt("hund", { linjer })   F.kameravinkel("frosk" | "normal" | "fugl")   F.foto({ blender: 0 (f/2) | 2 | 4 | 6 (f/16), tid: 1 | 3 | 5 | 7, iso: 1 | 3 | 5 })   F.komposisjon("tredel", "fyr" | "tre" | "person" | "båt", { linjer })  
TEGNE I STEG  
F.tegnesteg("kopp", 3 | "alle" | "ferdig", { tekst: true (forklaring til hvert steg), hjelp: false, nr: false, kol })   F.tegnesteg.tekst("kopp", 3)   F.TEGNESTEG[id] = { navn, vansk: 1–5, antall, tekst }  
F.tegnefelt({ format, rute: 4, steg: "kopp" (hjelpestreken i steg 1), bunn })   tomt ark til papir  
MØNSTER OG KODE  
F.monster({ motiv: "blad" eller flere, regel: "speil", kol, rad, farger: [3], skjul: 5 (den ruta blir ?, telt fra 0), linjer, vinkel })   F.motiv("fugl", { snu, speil, farger })  
F.monsterrute(["rggr", "r..r"], { akse: "loddrett" | "vannrett" | "begge" | "skrå", vev: true, bokstaver: true })   én bokstav per rute, se F.RUTEFARGER, . er tom  
F.kodebilde({ start: "farge rød; gjenta 4 { gå 80; snu 90 }", vis: "begge" (verktøy man endrer på) | "kode" | "bilde", endre, rute, fro })  
ordene: gå 60 · hopp 40 (uten strek) · snu 90 (med klokka, -90 mot) · farge blå · tykk 4 · sirkel 30 · firkant 30 · trekant 30 · stjerne 30 · til midten · til finger · gjenta 6 { … } · hvis kant { … } · hvis berørt { … }  
Mønster av sirkler: gjenta 6 { hopp 60; sirkel 40; hopp -60; snu 60 }   (flytt ut, tegn, tilbake, snu). «gjenta 6 { sirkel 40; snu 60 }» tegner seks like sirkler oppå hverandre, for pennen flytter seg ikke.  
Et tall kan være «tilfeldig 10 50», og en farge kan være «tilfeldig». Pennen starter midt på arket (300 x 300) og peker oppover.  
GRAFISK  
F.skrift("antikva", "Hei", { storrelse, farge })   grotesk (uten seriffer), antikva (seriffer), blokk (blokkseriffer), hand, plakat (smal og fet), pynt. Ekte skrifter med kerning  
F.plakat("konsert" | "loppemarked" | "rydding", "god" | "kontrast" | "hierarki" | "trang" | "rotete" | "bunnrot", { linjer: true (leserekkefølge og marg) })   de fem siste er svake utgaver av den samme plakaten  
F.piktogram(["person", "buss"], { slag: "skilt" | "forbud" | "enkel", farge })  
F.infografikk({ slag, data: [["4A", 35], …], tittel, feil })   slag og feil (villedende utgaver):  bilder (ting: "eple", per: 10, enhet: "bøker"; feil "ulik") · stor (én tegning per tall; feil "areal": dobbelt så høy er fire ganger så stor)  
soyler (feil "akse": starter ikke på 0, "utenakse") · andeler (100 prikker; feil "3d", "kake" er en vanlig sirkel) · kart (fem områder på en oppdiktet øy; feil "tilfeldig") · tidslinje (data: [["kamera", 1839], …]; feil "avstand")  
FILM OG TEGNESERIE  
F.bilderekke("ball" | "gaa" | "blomst" | "ansikt" | "fugl" | "fisk", { spill: true (film med knapper), n: 8, rekke: [3, 1, 2] (stokket), skjul: 2, nr: false }) eller F.bilderekke([egne SVG-er], …)   Til «sett i rekkefølge» passer blomst best: de andre går rundt  
F.tegneserie("is" | "lyd" | "tegning", { rekke: [2, 1, 4, 3], bobler: false, nr: true | "bokstav" }) eller egne ruter:  
[{ bak: "ute" | "inne" | "natt" | "skog" | "fart" | "tom", folk: [{ x: 60, hvem: 0–3, gjor: "staar" | "peker" | "jubel" | "loper" | "sitter" | "overrasket" | "trist" | "sint" | "baerer", ting: "is" | "ballong" | "bok" | "blyant" | "gave", speil, munn }], hund: 150,  
boble: { t: "Hei!", slag: "tale" | "tanke" | "rop" | "hvisk", x, y, til: [x, y] }, lyd: ["PANG!", x, y, størrelse, vinkel], tekst: "Neste dag …" }]   En rute er 200 x 200  
F.lydord("Pang!", { farge })   F.boble("Kom!", "rop")   F.uttrykk("sint" | "rolig" | "trist" | "glad" | "redd" | "energisk", { fro: 1, 2, 3 … (nytt bilde) })   abstrakt, bare form og farge  
BILDER med navn (F.bilde): lysogskygge, perspektivrom, dybdebilde, ansiktdeler, skriftdeler, plakatdeler, tegneseriedeler  
MODELLER (F.sim): malingsbland, lysbland, fargekontrast, lyskilde, perspektiv1, perspektiv2, utsnitt, kameravinkel, kamera, mellomtegning  
OPPGAVETYPER (alle trenger sp og losning)  
fargebland   { svar: { gul: 2, cyan: 1 }, tuber: ["gul", "magenta", "cyan", "hvit", "svart"], tol: 6 (4 strengt, 9 romslig) }     { enkel: true, svar: ["gul", "blå"], tuber: ["gul", "rød", "blå"] } velg to klatter  
monsterrute  { svar: ["rggr", "brrb"], start: ["rg..", "br.."], akse, vev, ekstra: "n" (flere farger å velge i) }   høyst 8 ruter bortover og 10 rader  
kodebilde    { slag: "velg", svar: kode, feil: [koder], omvendt: true (velg bildet) }   { slag: "feil", kode: med én feil blokk, svar: riktig kode }   { slag: "lag", start: kode, svar: kode }  
tegnfelt     { sjekk: ["…", "…"], steg: "kopp", under: false, forlegg: "kopp" eller SVG, rute: 4, format: "kvadrat" | "liggende" | "staaende", farger: ["svart", "rød"], bunn: SVG }  
Eleven tegner, ser tegningen ved siden av forlegget og krysser av selv, så den blir alltid riktig. Skriv sjekk som noe man kan se («Den har en ellipse øverst»), aldri om den er fin. Tegningen lagres ikke.  
På papir: F.tegnefelt, F.monsterrute(start), F.kodebilde({ start, vis: "kode" | "bilde" }) og F.farge(F.farge.bland(…)) viser det samme uten knapper.  
SKRIFTENE er baner laget av åpne skrifter, alle under SIL Open Font License 1.1 (navn, opphav og hele lisensen: LISENS-skrift.txt):  
grotesk: Work Sans · antikva: Libre Baskerville · blokk: Arvo · hand: Patrick Hand · plakat: Anton · pynt: Lilita One
- `lysogskygge` Lys og skygge på en kule: hoylys (høylys), lysside (lysside), halvtone (halvtone), kjerneskygge (kjerneskygge), refleks (reflekslys), slagskygge (slagskygge), lyskilde (lyskilden)
- `perspektivrom` Rom i perspektiv: horisont (horisontlinjen), punkt (forsvinningspunktet), dybde (dybdelinjer), loddrett (loddrette linjer)
- `dybdebilde` Forgrunn, mellomgrunn og bakgrunn: bak (bakgrunn), hor (horisonten), mellom (mellomgrunn), for (forgrunn)
- `ansiktdeler` Målene i et ansikt: topp (toppen av hodet), oye (øyelinjen), nese (neselinjen), munn (munnlinjen), hake (haken)
- `skriftdeler` Delene i en skrift: stamme (stamme), seriff (seriff), under (underlengde), grunnlinje (grunnlinje), over (overlengde), xhoyde (x-høyde)
- `plakatdeler` Delene i en plakat: tittel (overskrift), ingress (undertittel), bilde (blikkfang), fakta (fakta), liten (liten tekst)
- `tegneseriedeler` Delene i en tegneserie: rute (rute), boble (snakkeboble), tanke (tankeboble), lyd (lydord), tekst (tekstboks), mellom (mellomrommet)
- modell `malingsbland` Bland maling. Stilles: gul = Gul 0–6 deler, magenta = Magenta 0–6 deler, cyan = Cyan 0–6 deler, hvit = Hvit 0–6 deler, svart = Svart 0–6 deler. Tall: lyshet, metning, deler
- modell `lysbland` Bland lys. Stilles: r = Rødt lys 0–100 %, g = Grønt lys 0–100 %, bl = Blått lys 0–100 %. Tall: rod, gronn, bla
- modell `fargekontrast` Samme farge, ulik bakgrunn. Stilles: par = Bakgrunn lys/varm/komp/metning, str = Størrelse på firkantene 30–110, bro = Bro mellom dem nei/ja. Tall: ingen
- modell `lyskilde` Flytt lyset. Stilles: form = Form alle/kule/terning/sylinder/kjegle, ret = Retning 0–345 °, hoy = Høyde på lyset 20–85 °, stil = Tegnemåte tone/blyant. Tall: retning, hoyde, skyggelengde
- modell `perspektiv1` Perspektiv med ett forsvinningspunkt. Stilles: motiv = Motiv rom/gate/kasser, vx = Forsvinningspunktet 60–320, vy = Horisonten 60–200, linjer = Hjelpelinjer ja/nei. Tall: x, y
- modell `perspektiv2` Perspektiv med to forsvinningspunkter. Stilles: d = Avstand mellom punktene 360–1000, vy = Horisonten 90–200, hoy = Høyde på huset 60–190, linjer = Hjelpelinjer ja/nei. Tall: avstand, horisont
- modell `utsnitt` Velg utsnitt. Stilles: x = Sidelengs 0–100 %, y = Opp og ned 0–100 %, z = Størrelse på rammen 24–100 %, linjer = Hjelpelinjer (tredeling) nei/ja. Tall: storrelse
- modell `kameravinkel` Høyden på kameraet. Stilles: hoy = Høyde på kameraet 0.1–4 m. Tall: hoyde
- modell `kamera` Prøv innstillingene på et kamera. Stilles: bl = Blender 0/2/4/6, ti = Lukkertid (sekund) 1/3/5/7, iso = ISO 1/3/5. Tall: blender, tid, iso, lys
- modell `mellomtegning` Mellomtegninger mellom to hovedtegninger. Stilles: motiv = Motiv ball/figur, n = Mellomtegninger 0–9, fart = Fordeling jevn/myk/opp/ned, ps = Bilder i sekundet 2–24. Tall: antall, tid. Kan spilles av
- funksjoner: `F.fargesirkel`, `F.FARGENAVN`, `F.farge`, `F.blanding`, `F.fargetrapp`, `F.PALETT`, `F.palett`, `F.fargemotiv`, `F.STREK`, `F.strekslag`, `F.SKRAVERING`, `F.skravering`, `F.STRUKTUR`, `F.struktur`, `F.GRUNNFORM`, `F.grunnform`, `F.BYGDAV`, `F.bygdav`, `F.kroppsform`, `F.perspektiv`, `F.topunkt`, `F.ANSIKTSUTTRYKK`, `F.ansiktsuttrykk`, `F.ansiktmaal`, `F.ALDER`, `F.kroppmaal`, `F.scene`, `F.overlapping`, `F.utsnitt`, `F.UTSNITT`, `F.kameravinkel`, `F.foto`, `F.KOMPOSISJON`, `F.komposisjon`, `F.TEGNESTEG`, `F.tegnesteg`, `F.MOTIV`, `F.MONSTERREGEL`, `F.monster`, `F.motiv`, `F.RUTEFARGER`, `F.monsterrute`, `F.kodebilde`, `F.SKRIFT`, `F.skrift`, `F.PLAKATSLAG`, `F.PLAKATTEMA`, `F.plakat`, `F.PIKTOGRAM`, `F.piktogram`, `F.TING`, `F.infografikk`, `F.BILDEREKKE`, `F.bilderekke`, `F.lydord`, `F.boble`, `F.SERIER`, `F.tegneserie`, `F.UTTRYKK`, `F.uttrykk`, `F.stilark`, `F.tegnefelt` (se forklaringen øverst i filen)

## kunstverk
Stjernereisen: ekte kunstverk (kunst og håndverk)  
Bildene ligger i skolen/kunst/<id>.webp (lengste side 1100) og skolen/kunst/s/<id>.webp (360). Alle verkene er falt i det fri, og fotografiene er CC0, merket  
som offentlig eie eller CC BY / CC BY-SA. Kilde, lisens og kreditering for hvert bilde står i skolen/kunst/KILDER.md og i tabellen under.  
Id-ene er faste. Nytt verk: legg inn bildene, en linje i KUNST og en linje i KILDER.md.  
TABELLENE  
F.KUNST[id] = { t tittel, k kunstner (tom når den er ukjent), kn nøkkelen i F.KUNSTNERE, fodt, dod, ar årstall som tekst, n årstallet som tall (minus er før vår  
tidsregning, bare til sortering), land, teknikk, sted museet eller stedet, b, h bildet i piksler, cm [høyde, bredde] når den er kjent, stil, slag, motiv: […],  
alt: "…", om: "…", se: [det er verdt å se etter], virk: [virkemidler], trinn (yngste trinnet verket er tenkt for), kilde, lisens, foto (krediteres), fotograf (gamle bilder av bygg) }  
slag: maleri, grafikk (også tegning), skulptur, tekstil, keramikk, foto, bygg, plakat, bok, gjenstand  
F.KUNSTNERE[nøkkel] = { navn, fodt, dod, land, om }  
BILDER  
F.kunstverk("skrik", {…})     bildet. Valg:  
tittel: true              tittel, kunstner og år under. Røper svaret i «hvem laget det?»  
alt: "…"                  egen tekst for skjermlesere (må brukes når den vanlige røper svaret)  
liten: true               den lille utgaven, til svar å velge i (krediteringen ligger i title)  
utsnitt: [x, y, b, h]     bare et utsnitt, i prosent av bildet  
rute: "tredel"            linjer oppå: "tredel", "midt", "diagonal", eller et tall (4 gir 4 ruter bortover, til å tegne av i rutenett)  
graa: true                bare gråtoner (valører)          speil: true   speilvendt  
kred: false               uten krediteringen. Bare når den står et annet sted på siden  
maks: 300                 største bredde i piksler  
Fotografier med CC BY og CC BY-SA krediteres alltid under bildet.  
F.sammenlign("borgund", "baade_borgund", { tittel: true })      to verk side om side med samme høyde (merket A og B når tittel ikke er med)  
F.detalj("skrik", [[55, 56, 9, "Hendene mot ansiktet"], …])      en til seks detaljer forstørret, med strek. x, y og radius r i prosent av bredden og høyden (r av bredden)  
F.kunsttid({ fra: 1800, til: 1900, ider: [...] })               tidslinje med små bilder. Uten ider tas verkene mellom fra og til (høyst antall: 8). tittel: false gir bare år, aar: false gir «?»  
F.kunstmaal(["skrik", "bjorn"])                                  verkene i riktig størrelse ved siden av et barn på 130 cm (bare verk med cm)  
F.kunst({ land, stil, slag, motiv, virk, k, fra, til, trinn })   id-ene som passer, sortert etter alder. Tekst passer når den finnes i feltet; trinn: 3 gir verk til og med 3. trinn  
F.kunstkilder()                                                  liste med kreditering for alle bildene (til siden med kilder)  
F.kunstkilder(["skrik", …])                                      bare disse, sortert etter tittel (bakerst i lærebøkene)  
BILDER MED DELER (F.bilde og oppgavetypen trykk)  
verk_skrik (himmel, folk, vann, bro, figur) · verk_livets_dans (maane, hvit, rod, svart) · verk_pikene_broen (maane, tre, hus, bro, jenter) ·  
verk_brudeferd (fjell, kirke, spillemann, speiling, brud) · verk_vinternatt (stjerne, fjell, traer) · verk_kampen (lykt, brod, gate, barn, spann) ·  
verk_nokken (ringer, hode, oyne, skog, liljer) · verk_baldishol (hest, april, mai, fugler, kant) · verk_savio_sarvvis (fjell, hjelper, rein, tau, mann) ·  
verk_borgund (spir, drager, tak, sval) · verk_bolgen (bolge, skum, fuji, baater) · verk_neshorn (tekst, ekstra, navn, plater, horn) ·  
verk_innhostning (landskap, tre, korn, arbeid, hvile) · verk_fire_aarstider (vinter, host, sommer, vaar) ·  
verk_nattevakten (flagg, tromme, jente, kaptein, loytnant) · verk_melkepiken (vindu, melk, brod, forkle) · verk_merian (svermer, blomst, larve, puppe) ·  
verk_manuel (drakt, bur, katter, skjaere) · verk_danseklassen (speil, laerer, danser, gulv) · verk_paris_regn (hus, stolpe, par, brostein) ·  
verk_eplekurv (kurv, flaske, kjeks, duk) · verk_grande_jatte (skygge, vann, parasoll, hund, ape) · verk_soverommet (vindu, bilder, stoler, seng) ·  
verk_mondrian_rute (gul, linje, svart, rod, blaa) · verk_notre_dame (taarn, spir, rose, statuer, portal) · verk_nauny (vekt, skrift, anubis, osiris)  
F.bilde("verk_skrik", { navn: true }) o.l. Når en del fremheves (lys, utforsk), vises den i sterk farge mens resten av bildet dempes.
- `verk_skrik` Skrik: himmel (himmelen), folk (to personer), vann (fjorden), bro (broa), figur (figuren)
- `verk_livets_dans` Livets dans: maane (månen og speilingen), hvit (kvinnen i hvitt), rod (kvinnen i rødt), svart (kvinnen i svart)
- `verk_pikene_broen` Pikene på broen: maane (månen), tre (treet), hus (huset), bro (rekkverket), jenter (jentene)
- `verk_brudeferd` Brudeferd i Hardanger: fjell (fjellene), kirke (stavkirken), spillemann (spillemannen), speiling (speilingen), brud (bruden)
- `verk_vinternatt` Vinternatt i Rondane: stjerne (stjernen), fjell (fjellene), traer (trærne)
- `verk_kampen` Kampen for tilværelsen: lykt (gatelykta), brod (brødet), gate (den tomme gata), barn (barna), spann (spannene)
- `verk_nokken` Nøkken: ringer (ringene), hode (hodet), oyne (øynene), skog (skogen i speilbilde), liljer (vannliljene)
- `verk_baldishol` Baldisholteppet: hest (hesten), april (mannen i april), mai (rytteren i mai), fugler (fuglene), kant (kanten)
- `verk_savio_sarvvis` Sarvvis (Ung reinokse): fjell (fjellene), hjelper (den andre mannen), rein (reinen), tau (tauet), mann (mannen)
- `verk_borgund` Borgund stavkirke: spir (spiret), drager (drage- hodene), tak (taket av spon), sval (sval- gangen)
- `verk_bolgen` Den store bølgen utenfor Kanagawa: bolge (bølgen), skum (skummet), fuji (fjellet Fuji), baater (båtene)
- `verk_neshorn` Neshornet: tekst (teksten), ekstra (et horn som ikke finnes), navn (årstall og signatur), plater (platene), horn (hornet på nesen)
- `verk_innhostning` Innhøstingen: landskap (landskapet), tre (treet), korn (kornet), arbeid (de som arbeider), hvile (de som hviler)
- `verk_fire_aarstider` Fire årstider i ett hode: vinter (vinter: stammen), host (høst: epler og druer), sommer (sommer: korn og kirsebær), vaar (vår: blomster)
- `verk_nattevakten` Nattevakten: flagg (flagget), tromme (trommen), jente (jenta i gult), kaptein (kapteinen), loytnant (løytnanten)
- `verk_melkepiken` Melkepiken: vindu (vinduet), melk (melka), brod (brødet), forkle (det blå forkleet)
- `verk_merian` Vindel og vindelsvermer: svermer (svermeren), blomst (blomstene), larve (larven), puppe (puppen)
- `verk_manuel` Manuel Osorio Manrique de Zúñiga: drakt (den røde drakten), bur (buret), katter (kattene), skjaere (skjæra)
- `verk_danseklassen` Danseklassen: speil (speilet), laerer (læreren), danser (danseren foran), gulv (det tomme gulvet)
- `verk_paris_regn` Gate i Paris, regnvær: hus (husene), stolpe (lyktestolpen), par (paret), brostein (brosteinene)
- `verk_eplekurv` Eplekurven: kurv (kurven), flaske (flaska), kjeks (kjeksene), duk (duken)
- `verk_grande_jatte` En søndag på La Grande Jatte: skygge (skyggen), vann (vannet), parasoll (parasollene), hund (hunden), ape (apen)
- `verk_soverommet` Soverommet: vindu (vinduet), bilder (bildene), stoler (stolene), seng (senga)
- `verk_mondrian_rute` Ruteformet komposisjon: gul (gult), linje (linjene), svart (svart), rod (rødt), blaa (blått)
- `verk_notre_dame` Notre-Dame i Paris: taarn (tårnene), spir (spiret), rose (rose- vinduet), statuer (statuene), portal (portalen)
- `verk_nauny` Hjertet veies: vekt (vekten), skrift (skriften), anubis (Anubis), osiris (Osiris)
- funksjoner: `F.KUNSTNERE`, `F.KUNST`, `F.kunstverk`, `F.sammenlign`, `F.kunst`, `F.kunstkilder`, `F.kunsttid`, `F.detalj`, `F.kunstmaal` (se forklaringen øverst i filen)

## mat
Mat og helse: matvarer, retter, smak, næring og merking  
F.mat("gulrot")  én matvare (183). Navnene står i F.matvarer[id] = { navn: "gulrot", art: "en", flertall: "gulrøtter", gruppe: "gront" }, gruppene i F.matgrupper.  
F.rett("taco")   én rett på fat, i skål eller i gryte (63). F.retter[id] = { navn, slag }.  
Valg for begge: b (bredde, ellers 120 og 160), snu: true, skygge: false, alt: "…". Med x og y blir det en indre <svg> som kan legges i en annen tegning.  
alt må settes når tegningen skal beskrives: uten den står det bare «Tegning av en matvare», så svaret ikke røpes. id-en uten æ, ø og å, men «brødskive» går også.  
F.merke("nokkelhull")  merker på maten: nokkelhull, okologisk, eublad, norsk, rettferdig, fiske, betegnelse, glutenfri, laktosefri, vegansk, halal, resirkulering,  
matkontakt, kjolevare, frysevare, pant, grov1 til grov4 (brødskalaen). F.merker[id] = { navn, om }. Egne skisser som viser ideen, ikke de ekte logoene.  
F.vare({ navn, slogan, bilde: "havregryn", slag: "eske" | "pose" | "boks" | "beger", farge: "#c9782c", merker: ["nokkelhull"], vekt: "500 g",  
ingredienser: [["havregryn", 62], ["honning", 12], "salt"], allergener: ["havre"], spor: ["mandler"],  
naering: { energi: 1840, fett: 16, mettet: 1.8, karbo: 58, sukker: 14, fiber: 8, protein: 10, salt: 0.35 }, per: 100, porsjon: 45, enhet: "g", kcal: 1,  
oppbevaring: "Tørt …", dato: ["Best før", "12.03.2027"], opprinnelse: "Norge", produsent: "…", side: "foran" | "bak" | "begge", vis: "naering" })  
En tenkt matpakning. Ord i ingrediensene som inneholder et av allergenene, får fet skrift. porsjon gir en kolonne til. energi er i kJ, kcal: 1 viser også kcal.  
vis markerer ett felt med gult: ingredienser, allergener, naering, oppbevaring, dato, vekt, opprinnelse eller produsent.  
Bilder (F.bilde): matgrupper, matsirkel, grunnsmaker, smaksloker, sansene, tekstur, korn, eggtest, grovhet, fettsyrer, naering, tallerkener, kroppogmat, langsomme,  
allergener, matregnbue, frokost, matpakken, sesong, lokalt. grovhet tar { prosent: false } (uten tallene).  
Modeller (F.sim): tallerkenbygger, sukkerbiter, grovhetssim, blodsukkermat.  
Fakta: kostrådene fra Helsedirektoratet (tallerkenen: halvparten grønt), Brødskala'n, Matvaretabellen (sukker i drikke, runde tall), forskriften om matinformasjon  
(de 14 allergenene) og Statsforvalterens sesongkalender. Kurvene for blodsukker er skisser, ikke målinger.
- `matgrupper` Matvaregruppene i et matskap: gront (grønnsaker), frukt (frukt og bær), korn (korn og brød), potet (poteter), belg (bønner og linser), fisk (fisk og sjømat), meieri (melk og ost), kjott (kjøtt og egg), fett (olje og nøtter)
- `matsirkel` Matsirkelen: hvor mye av hver matgruppe: gront (grønnsaker, frukt og bær), korn (korn og poteter), meieri (melk og ost), protein (fisk, bønner, egg og kjøtt), fett (olje og nøtter), vann (vann)
- `grunnsmaker` De fem grunnsmakene med mat: salt (salt), sott (søtt), surt (surt), bittert (bittert), umami (umami)
- `smaksloker` Smaksløkene: du kjenner alle smakene over hele tunga: tupp (tuppen), side (siden), bak (bakerst), midt (midten), lok (smaksløk), pore (åpning), celle (smaksceller), nerve (nerve til hjernen)
- `sansene` Sansene ved matbordet: syn (synet), lukt (lukten), smak (smaken), horsel (hørselen), folelse (følelsen)
- `tekstur` Hvordan maten kjennes i munnen: spro (sprø), myk (myk), kremet (kremet), seig (seig), saftig (saftig), hard (hard)
- `korn` Et hvetekorn i snitt, og hva mel er laget av: skall (skallet (kliet)), hvite (frøhviten), kim (kimen), skjegg (børsten), sammalt (sammalt mel), siktet (siktet mel)
- `eggtest` Er egget ferskt? Legg det i vann: fersk (ferskt), eldre (noen uker), gammelt (gammelt), luft (luftrommet)
- `grovhet` Fra fint til ekstra grovt brød: fint (fint), halvgrovt (halvgrovt), grovt (grovt), ekstra (ekstra grovt)
- `fettsyrer` Mettet og umettet fett i maten: umettet (mest umettet fett), mettet (mest mettet fett), boyd (bøyde kjeder: flytende), rett (rette kjeder: fast)
- `naering` Hvor finner du viktige næringsstoffer?: jern (jern), kalsium (kalsium), vitc (vitamin C), vitd (vitamin D), b12 (vitamin B12), folat (folat), jod (jod), omega3 (omega-3)
- `tallerkener` Tre balanserte tallerkener: laks (laks og poteter), dal (dal, ris og naan), bonner (bønner og tortilla)
- `kroppogmat` Hva maten gjør i kroppen: hjerne (hjernen), muskler (musklene), mage (magen og tarmen), oyne (øynene), blod (blodet), bein (beina og tennene)
- `langsomme` Blodsukkeret etter fint og grovt brød: fint (fint brød), grovt (grovt brød), start (du spiser)
- `allergener` De 14 allergenene som skal merkes: gluten (gluten), skalldyr (skalldyr), egg (egg), fisk (fisk), peanott (peanøtter), soya (soya), melk (melk), notter (nøtter), selleri (selleri), sennep (sennep), sesam (sesamfrø), sulfitt (sulfitt), lupin (lupin), blotdyr (bløtdyr)
- `matregnbue` Spis regnbuen: frukt og grønt i fem farger: rod (rødt), oransje (oransje og gult), gronn (grønt), bla (blått og lilla), hvit (hvitt)
- `frokost` Et godt frokostbord: grot (havregrøt med bær), brod (grove brødskiver), melk (melk), vann (vann), frukt (frukt), gront (grønnsaker), egg (egg)
- `matpakken` En god matpakke: brod (grovt brød), gront (grønnsaker), frukt (frukt og bær), protein (egg og kikerter), vann (vann)
- `sesong` Norske grønnsaker, frukt og bær gjennom året: vinter (vinter), var (vår), sommer (sommer), host (høst)
- `lokalt` Norske råvarer og hvor de kommer fra: fjell (fjellet), sjo (havet og fjorden), skog (skogen), gard (gården), aker (åkeren), hage (frukthagen)
- modell `tallerkenbygger` Bygg en balansert tallerken. Stilles: gront = Grønnsaker ingen/salat/brokkoli/gulrot/erter, korn = Korn eller potet ingen/potet/ris/pasta/brod, protein = Protein ingen/laks/bonner/egg/kylling, del = Plass til grønt kvart/halv. Tall: gront, grupper, ferdig
- modell `sukkerbiter` Hvor mye sukker er det i drikken?. Stilles: drikke = Drikke vann/melk/juice/saft/iste/brus/energi, ml = Mengde 100–500 ml. Tall: biter, gram
- modell `grovhetssim` Brødskalaen: hvor grovt er brødet?. Stilles: korn = Sammalt mel og hele korn 0–100 %. Tall: korn, felt
- modell `blodsukkermat` Blodsukkeret etter et måltid. Stilles: mat = Mat drikke/fint/grovt, fiber = Tilbehør nei/ja. Tall: topp. Kan spilles av
- funksjoner: `F.matvarer`, `F.matgrupper`, `F.mat`, `F.retter`, `F.rett`, `F.merker`, `F.merke`, `F.vare` (se forklaringen øverst i filen)

## matvei
Mat og helse: matens vei fra råvare til måltid, konservering, matkulturer, forbruk og bærekraft (js/bilde.js og js/sim.js forklarer bildene og modellene)  
Bildene brukes slik: F.bilde("kornvei", { navn: true }). Filen virker uten mat.js og kjokken.js: alt den trenger, er tegnet her.  
F.kjede(["aker", ["molle", "mølla"], "bakeri"], { … })   en egen rekke av steg, fra venstre til høyre og så tilbake. Et steg er en id fra  
listen under, eller [id, eget navn]  
kol: 3, nr: true, navn: true      steg i bredden, tall i hjørnet, navn under  
b: 390, maks, alt                 bredden på tegningen, største bredde på siden, tekst for skjermlesere  
Til oppgaver der stegene skal settes i rekkefølge: bruk navn: false og nr: false, og lag alt-teksten selv  
F.kjedesteg("tresking", { b: 160, alt })   ett steg som et lite bilde (120 x 96)  
F.KJEDESTEG                         alle stegene: F.KJEDESTEG.tresking.navn gir navnet. Id-ene:  
aker tresking molle bakeri butikkbrod brodmat kubeite melking tankbilen meieri butikkmelk melkeglasset lope ostekorn  
myse ostepress saltlake ostelager fiskebaat fiskemottak fiskeforedling kjolebil fiskedisk fiskemiddag settefisk merd  
lakseforedling butikklaks laksemiddag potetsetting potetplante potethosting potetvask butikkpotet potetmat epleblom  
epletre eplehosting epleknusing eplepress eplejuice honsehus eggsamling eggpakkeri butikkegg eggkoking frokostegget  
gaarden dyretransport slakteri kjottforedling butikkjott kjottmiddag reinbeite reinsamling reinslakt reinforedling  
bidoskoking reinmaaltid kakaotre kakaogjaring kakaotorking kakaoskip sjokoladefabrikk sjokoladen risplanting  
risterrasse rishosting risterking rismolle risbolle bananplante bananhosting bananvask bananskip bananmodning  
butikkbanan saafro vanne luke hostegulrot vaskekutt spisegront bieblomst bikuben vokstavle slynge tappehonning  
honningbrod rensebaer kokesylt reneglass fylleglass lokkglass kjoligsylt raavarer fylleboks lukkeboks autoklav boksbad  
hermetikkhylle gahkkudeig gahkkuheve gahkkuform gahkkustek gahkkureist gahkkuspis maiskoke masa masaball  
tortillapresse comal tacofyll naandeig naanheve naanform tandoor naanut naanspis sushiris sushieddik noririsen  
sushifyll sushirull sushikutt lefsedeig lefseemne lefsekjevle lefsetakke lefsesmor lefsebrett fisketur fiskerens  
fiskskyll fiskmel fiskpanne fisktallerken  
F.festbord("jul", { navn: true })   et dekket bord til en høytid: jul, id, paske, diwali, same (samefolkets dag), nouruz. Det samme som  
F.bilde("festjul"), F.bilde("festid") … Bordene er eksempler: folk feirer på ulike måter  
F.reklame({ slagord, vare, … })     en tenkt annonse, uten ekte merker  
vare                              brus, sjokolade, yoghurt, chips, frokost, burger, is, eple, vann, juice, brod, melk, energidrikk  
slag: "plakat"                    eller "post" (i sosiale medier) eller "video"  
merke: "Sprutt", pris: 19         oppdiktet merke og pris (tall eller tekst). farge er bakgrunnen: rosa (vanlig), rød,  
oransje, gul, grønn, blå, lilla, brun eller "#4a9a46". liten: "liten skrift nederst"  
triks: ["hast", "kjent"]          det som tegnes inn: hast (bare i dag), kjent (kjent person), figur (figur for barn), sunn («Naturlig»),  
gratis (kjøp 2, betal 1), glede (hjerter), skjult (liten skrift). slagord, farger og pris får bare tall  
vis: true                         setter tall ved triksene og forklarer dem under. Uten vis røpes ingenting  
F.kvittering([["Melk", 22.9], ["Brød", 2, 34.9]], { … })   [vare, pris] eller [vare, antall, pris per stk]. Summen regnes ut  
butikk, dato, betalt              tekster. rabatt: ["Kupong", -10]. sum: false tar bort summen  
skjul: "sum"                      viser «?» i stedet for summen, eller for prisen på varen med det navnet  
F.prislapp({ navn: "Havregryn", pris: 23.9, mengde: "1,1 kg", enhetspris: "21,73 kr per kg" })   hyllelapp  
for: 49.9                         prisen før tilbudet (gul lapp). skjul: "enhetspris" eller "pris" gir «?»  
enhet: "liter"                    kg, liter eller stk i «? kr per …». Uten valget følger den enhetsprisen eller mengden  
F.MATTALL                           tallene bak klimamat, vannavtrykk, matsvinn, selvforsyning og mattransport. De står først i koden under,  
med kilde, og kan rettes der. Alle er anslag. Selvforsyning og matsvinn bør ses over én gang i året  
Produksjon: kornvei melkvei ostevei fiskevei laksevei potetvei eplevei eggvei kjottvei reinvei kakaovei risvei bananvei gronnsaksvei honningvei  
Konservering: konservering torkfisk klippfisk rokeri graving raking salting sylting safting hermetikk frysing syrning stabbur samiskmat  
njalla kokegrop arran  
Måltider: maltid skolemaaltid frokostverden bordskikk hoytidsmat fest… krydderveien tortillasteg naansteg sushisteg lefsesteg gahkkusteg  
kjokkenhage sanking fiske spisepinner (grepet i tre steg)  
Forbruk: matsvinn rester sorteringskjokken avfallblir sesongvalg mattransport butikken makt matsikkerhet selvforsyning beredskap. Modeller: klimamat  
vannavtrykk. (Kompost står i en annen fil.)
- `kornvei` Fra korn til brød: aker (åkeren), tresking (tresking), molle (mølla), bakeri (bakeriet), butikkbrod (butikken), brodmat (brødskiva)
- `melkvei` Fra ku til glass: kubeite (kua på beite), melking (melking), tankbilen (tankbilen), meieri (meieriet), butikkmelk (kjøledisken), melkeglasset (melkeglasset)
- `ostevei` Fra melk til ost: lope (syre og løype), ostekorn (skjære ostemassen), myse (mysen renner av), ostepress (pressing), saltlake (saltlake), ostelager (lagring)
- `fiskevei` Fra hav til tallerken: fiskebaat (fiskebåten), fiskemottak (fiskemottaket), fiskeforedling (foredling), kjolebil (kjølebilen), fiskedisk (fiskedisken), fiskemiddag (middagen)
- `laksevei` Laksens vei fra anlegg til middag: settefisk (settefisk), merd (merden), lakseforedling (foredling), kjolebil (kjølebilen), butikklaks (butikken), laksemiddag (middagen)
- `potetvei` Fra settepotet til middag: potetsetting (sette poteter), potetplante (planten vokser), potethosting (høsting), potetvask (vask og sortering), butikkpotet (butikken), potetmat (kokte poteter)
- `eplevei` Fra epletre til jus: epleblom (blomstring), epletre (eplene modnes), eplehosting (plukking), epleknusing (vask og kverning), eplepress (pressing), eplejuice (eplejus)
- `eggvei` Fra høne til frokostegg: honsehus (hønene), eggsamling (eggene samles), eggpakkeri (eggpakkeriet), butikkegg (butikken), eggkoking (koking), frokostegget (egg til frokost)
- `kjottvei` Fra gård til middag: gaarden (gården), dyretransport (transport), slakteri (slakteriet), kjottforedling (foredling), butikkjott (butikken), kjottmiddag (middagen)
- `reinvei` Fra reinen på vidda til måltidet: reinbeite (reinen beiter), reinsamling (samling), reinslakt (slakteri), reinforedling (foredling), bidoskoking (bidos kokes), reinmaaltid (måltidet)
- `kakaovei` Fra kakaotre til sjokolade: kakaotre (kakaotreet), kakaogjaring (gjæring), kakaotorking (tørking), kakaoskip (skipet), sjokoladefabrikk (fabrikken), sjokoladen (sjokolade)
- `risvei` Fra risåker til bolle: risplanting (planting), risterrasse (risen vokser), rishosting (høsting), risterking (tresking og tørking), rismolle (rismølla), risbolle (ris på bordet)
- `bananvei` Bananens reise: bananplante (bananplanten), bananhosting (høsting), bananvask (vask og pakking), bananskip (kjøleskipet), bananmodning (modning), butikkbanan (butikken)
- `gronnsaksvei` Fra frø til matfat: saafro (så frø), vanne (vanne), luke (luke ugress), hostegulrot (høste), vaskekutt (vaske og kutte), spisegront (spise)
- `honningvei` Fra blomst til honning: bieblomst (nektar), bikuben (bikubene), vokstavle (ta ut tavler), slynge (slynging), tappehonning (tapping), honningbrod (honning på brød)
- `konservering` Slik holder maten seg: vann (vann), varme (varme), mat (næring), tid (tid), surhet (lite syre), torking (tørking), salting (salting), kulde (frysing), syrning (syrning), koking (hermetisering), royking (røyking)
- `torkfisk` Tørrfisk på hjell: hjell (hjell), fisk (torsk), sol (sol), vind (vind), sjo (havet)
- `klippfisk` Klippfisk: flekke (1 flekke), salte (2 salte), torke (3 tørke), svaberg (svaberg), stabel (stabel), snu (snu fisken)
- `rokeri` Kaldrøyking og varmrøyking: kald (kaldrøyking), varm (varmrøyking), royk (røyk), flis (flis av løvtre), laks (laks), temp (termometer)
- `graving` Gravlaks i lag: press (press), topp (filet med skinnet opp), krydder (salt, sukker og pepper), dill (dill), bunn (filet med skinnet ned), fat (fat i kjøleskap)
- `raking` Rakfisk: lokk (press og lokk), lake (lake), fisk (ørret eller røye), salt (salt), kulde (under 6 grader)
- `salting` Spekemat: tonne (i salt), skinke (spekeskinke), fenalaar (fenalår), polse (spekepølser), luke (luftig og tørt), fat (ferdig spekemat)
- `sylting` Slik lager vi syltetøy: rensebaer (rense), kokesylt (koke med sukker), reneglass (rene, varme glass), fylleglass (fylle), lokkglass (lokk og merke), kjoligsylt (stå kjølig)
- `safting` Saftkoker: baer (bær og sukker), damp (varm damp), samle (safta samles), vann (kokende vann), slange (slange), flaske (varm, ren flaske)
- `hermetikk` Hermetikk: raavarer (råvarer), fylleboks (fylle boksen), lukkeboks (tett lokk), autoklav (sterk varme), boksbad (avkjøling), hermetikkhylle (holder i årevis)
- `frysing` Frysing: temp (−18 grader), merke (merk med dato), flat (pakk flatt og tett), rask (fort), sakte (sakte)
- `syrning` Syrning av kål: vekt (vekt), lake (lake av salt), kaal (finkuttet kål), bobler (gassbobler), bakterier (melkesyrebakterier)
- `stabbur` Stabburet: stolper (stolper), trapp (løs trapp), korn (kornbinge), speke (spekemat), flatbrod (flatbrød), loft (loft), glugge (glugge)
- `samiskmat` Tørking og røyking av reinkjøtt: stativ (tørkestativ), kjott (tørket reinkjøtt), lavvo (lávvu), royk (røyk), luft (sol, vind og kulde), luovvi (luovvi)
- `njalla` Njalla: bu (lafta bu), mat (mat), stamme (én trestamme), stige (stige), dyr (dyrene når ikke opp)
- `kokegrop` Kokegrop: dekke (dekket til), mat (kjøtt eller fisk), steiner (varme steiner), kull (kull og aske), jord (jord)
- `arran` Inne i lávvuen: reahpen (reahpen), kjele (kjele), arran (árran), boassu (boaššu), loaidu (loaidu), ris (bjørkeris)
- `gahkkusteg` Gáhkku: gahkkudeig (deig), gahkkuheve (heve), gahkkuform (forme flate brød), gahkkustek (steke), gahkkureist (på høykant), gahkkuspis (spise)
- `maltid` Et måltid sammen: sende (sende fatet), snakke (prate sammen), smake (smake på nytt), hjelpe (alle hjelper til), felles (felles retter)
- `skolemaaltid` Skolemåltidet: grovt (grovt brød), gront (grønt og frukt), drikke (vann eller melk), vask (rene hender), tid (nok tid), egen (ulik mat)
- `frokostverden` Frokost rundt i verden: norge (Norge), japan (Japan), tyrkia (Tyrkia), mexico (Mexico), india (India), etiopia (Etiopia)
- `spisepinner` Slik holder du spisepinner: ro (nederst: ligger i ro), blyant (øverst: som en blyant), klype (bare den øverste beveger seg)
- `bordskikk` Ulike måter å spise på: pinner (spisepinner), hender (hendene), bestikk (kniv og gaffel), felles (felles fat)
- `festjul` Julebord: ribbe (ribbe), poteter (poteter), kaal (surkål), tytte (tyttebær), kaker (pepperkaker), pynt (gran og lys)
- `festid` Id-bord: dadler (dadler), biryani (biryani), baklava (baklava), maamoul (maamoul), te (te), pynt (lykter)
- `festpaske` Påskebord: lam (lammestek), egg (malte egg), brod (påskebrød), appelsin (appelsiner), blomst (påskeliljer)
- `festdiwali` Diwali-bord: diya (diya), laddu (laddu), barfi (barfi), samosa (samosa), rangoli (rangoli), krans (blomsterkrans)
- `festsame` Samefolkets dag: bidos (bidos), gahkku (gáhkku), kjott (tørket reinkjøtt), multer (multer), kaffe (kaffe), flagg (sameflagget)
- `festnouruz` Nouruz-bord: sabzeh (sabzeh), sib (sib), sir (sir), samanu (samanu), somaq (somaq), serkeh (serkeh), senjed (senjed), speil (speil og lys), egg (malte egg)
- `hoytidsmat` Mat til høytid og fest: jul (jul), id (id), paske (påske), diwali (diwali), same (samefolkets dag), nouruz (nouruz)
- `krydderveien` Krydder på markedet: pepper (pepper), gurkemeie (gurkemeie), kanel (kanel), paprika (paprika), nellik (nellik), kardemomme (kardemomme), muskat (muskat)
- `tortillasteg` Tortilla av mais: maiskoke (koke mais med kalk), masa (male deig), masaball (baller), tortillapresse (presse), comal (steke), tacofyll (fylle)
- `naansteg` Naan: naandeig (deig), naanheve (heve), naanform (forme), tandoor (i tandooren), naanut (ta ut), naanspis (spise)
- `sushisteg` Sushi-ruller (maki): sushiris (koke ris), sushieddik (eddik i risen), noririsen (ris på nori), sushifyll (fyll), sushirull (rulle), sushikutt (skjære og spise)
- `lefsesteg` Potetlefse: lefsedeig (potetdeig), lefseemne (emner), lefsekjevle (kjevle tynt), lefsetakke (steke på takke), lefsesmor (smør og sukker), lefsebrett (brette)
- `fiske` Fra fisketur til panne: fisketur (få fisk), fiskerens (rense), fiskskyll (skylle), fiskmel (vende i mel), fiskpanne (steke), fisktallerken (spise)
- `kjokkenhage` Kjøkkenhagen: tomat (tomater), erter (erter), gulrot (gulrøtter), salat (salat), urter (urter), kompost (kompost), vann (regnvann)
- `sanking` Mat fra naturen: blaabaer (blåbær), tyttebaer (tyttebær), kantarell (kantarell), kontroll (soppkontroll), nesle (brennesle), kurv (kurv)
- `matsvinn` Hvor kastes maten?: gaard (gård), industri (industri), butikk (butikk), hjemme (hjemme)
- `rester` Nytt liv til rester: brod (tørt brød), potet (kokte poteter), banan (brune bananer), gront (slappe grønnsaker)
- `sorteringskjokken` Kildesortering på kjøkkenet: mat (mat), papir (papp og papir), plast (plast), glass (glass og metall), rest (restavfall)
- `avfallblir` Hva avfallet blir til: mat (biogass og jord), papir (aviser og esker), plast (nye ting av plast), glass (nytt glass og metall), rest (varme i husene)
- `sesongvalg` Norsk mat i sesong: vaar (vår), sommer (sommer), host (høst), vinter (vinter)
- `mattransport` Utslipp fra frakt av mat: fly (fly), bil (lastebil), tog (tog), baat (skip)
- `butikken` Slik selger butikken: oye (øyehøyde), bunn (lave hyller), gavl (endehylle), barn (barnas høyde), kasse (ved kassa), frukt (lukt og farger)
- `makt` Slik virker valgene dine: kjop (du velger), butikk (butikken ser salget), produsent (produsenten lager mer), utvalg (utvalget endres), si (si fra)
- `matsikkerhet` Matsikkerhet: fire søyler: nok (nok mat), raad (råd til mat), trygg (trygg mat), stabil (hele tiden)
- `selvforsyning` Laget i Norge?
- `beredskap` Beredskapslager for en uke: penger (lader og kontanter), vann (vann), hermetikk (hermetikk), torr (tørrvarer), varme (kokeapparat), radio (radio), lys (lys og lykt), forst (førstehjelp), pledd (varme klær), hygiene (såpe og papir)
- modell `klimamat` Klimaavtrykket til maten. Stilles: vare = Matvare lam/storfe/ost/laks/svin/kylling/ris/egg/fisk/belg/korn/gront/potet, g = Mengde 50–400 g. Tall: co2, perkg
- modell `vannavtrykk` Vannet bak maten. Stilles: vare = Matvare storfe/svin/kylling/belg/egg/korn/melk/frukt/potet/gront, g = Mengde 100–500 g. Tall: liter, badekar
- funksjoner: `F.KJEDESTEG`, `F.kjede`, `F.kjedesteg`, `F.festbord`, `F.MATTALL`, `F.reklame`, `F.kvittering`, `F.prislapp` (se forklaringen øverst i filen)

## musikk
Musikk: noter, lyd, instrumenter å spille på og musikkoppgaver  
TONER skrives «C4», «F#4», «Bb4» (= B på norsk) og «H4» (H kan også skrives B4). C4 er nøkkelhulls-C. NOTER er en tekst: tone:lengde i slag.  
"G4 G4 A4:2 | r:1 F#4:.5 C5:1.5"   r = pause, uten lengde = 1 slag, :t = triol (1/3 slag), "C4+E4+G4:2" = samklang  
Merker etter lengden: ' staccato, > aksent, ~ bue til neste (samme tone holdes), ^ fermate.   Taktstreker kommer av seg selv når takt er gitt.  
|: og :| repetisjon (spilles to ganger), pp p mp mf f ff styrke, cresc dim gradvis til neste styrke.   "x:1 x:.5" = rytme uten tonehøyde  
ET STYKKE er en slik tekst, eller { n: "…", i: "fiolin", bpm: 100 (eller [80, 140] gradvis), s: .8, spor: [{ n, i, s, o: +12 halvtoner, p: pan }], tr: { basstromme: "x...x...", hihat: "x.x.x.x." }, gj: 2 ganger, sving: .6 }  
tr: ett tegn per sekstendedel (fjerdedels slag). x slag, X sterkt, o svakt, . stille.  Instrumentene og trommene står i /musikk/klang.js (KLANG.NAVN, KLANG.TROMMER) og i F.mus.INSTRUMENT og F.mus.TROMME her.  
F.noter(n, { takt: "4/4", nokkel: "g" | "f" | "slag", toneart: 1 (kryss) / -1 (b), b: 460, tekst: "Fa-der Ja-kob", navn: true, farge: true, akk: ["C", "", "G"], finger: [1, 2], ta: true, merk: [2], tom: true })  
F.rytme(n, { takt, ta: true })                      rytme på én linje  
F.lyd(stykke, { t: "Hør", sakte: true, sloyfe: true })   knapp som spiller  
F.hor(stykke, { t, …valgene til F.noter })          noter med knapp; tonen som høres, lyser  
F.lyder([stykke, stykke], { navn: ["A", "B"] })     flere knapper på rad  
F.klaver({ fra: "C4", til: "C5", merk: { C4: "1" } eller ["C4", "E4"], navn: true, farge: true, spill: true, i: "piano" })  
F.grep("ukulele" | "gitar", "Am")    F.flotegrep("G4", { system: "barokk" })  
F.trommer({ basstromme: "x...x...", … }, { spill: true, bpm })    rytmen som ruter  
Til å lage musikk selv (på papir vises et stillbilde):  
F.trommemaskin({ tr: { … }, bpm, steg: 16, spor: ["basstromme", "skarptromme", "hihat"], navn: { basstromme: "stor tromme" } })  
F.melodibrett({ toner: ["C4", "D4", "E4", "G4", "A4", "C5"], steg: 8, i: "marimba", start: "C4 E4 …", bpm })  
F.mikser({ bpm, spor: [{ navn: "Trommer", tr }, { navn: "Bass", n, i }], paa: ["Trommer"] })  
F.lydbord([{ navn: "Fiolin", s: stykke, ikon: "🎻" }, …])          F.tonelab({ hz: 440, styrke: .5, form: "sine" })  
F.notekode({ start: "C4 D4 E4", i: "piano", takt: "4/4" })          F.tonehoyde({ tone: "A4" })  (mikrofon)  
Oppgavetyper (i tillegg til de vanlige): klaviatur, notelinje, taktslag og trommebrett. Se bunnen av filen. Musikk som hører til en oppgave, legges i feltet hor på oppgaven (alle typene), med hortekst for den som ikke kan høre.
- funksjoner: `F.noter`, `F.rytme`, `F.lyd`, `F.lyder`, `F.hor`, `F.klaver`, `F.grep`, `F.flotegrep`, `F.trommer`, `F.trommemaskin`, `F.melodibrett`, `F.mikser`, `F.lydbord`, `F.bolge`, `F.tonelab`, `F.notekode`, `F.tonehoyde`, `F.mus`, `F.baller` (se forklaringen øverst i filen)

## musikkliv
Musikkliv: dans, kroppsrytme, musikkhistorien, Norge og Sápmi, verden, å lage og dele musikk  
DANS  
F.danser("svikt", { navn: true })            én dansepositur (id-ene i F.POSITURER). F.koreografi(["klar", "svikt", "snurr"], { takt: "4/4" })   positurer på rad med tellingen under  
F.dansetrinn("vals", { rolle: "forer" })     golvkart med nummererte fotspor. V og H = venstre og høyre. Dansene står i F.DANSER (id, navn, takt, roller).  
rolle: "forer" | "folger", del: [1, 2] bare noen av delene, kort: true uten tekst, tittel: false, om: false, b: bredde. Alle dansene er enkle grunntrinn; mange har lokale varianter  
KROPP OG RYTME  
F.kropp("klapp", { navn: true })             klapp, lår, tramp, knips, bryst (F.KROPPSLYDER). F.kroppsrytme("t t k . | l l k .", { puls: 2, navn: true })   puls = ruter i hvert slag; t tramp, k klapp, l lår, n knips, b bryst, . pause, ? tom rute, | ny linje  
HISTORIE  
F.musikktid({ fra: "barokk", til: "romantikk" })   tidslinje med små bilder og år. Eller { kun: ["barokk", "jazz"], merk: "jazz", utennavn: true, utenaar: true, per: 3 }. Id-ene står i F.MUSIKKTIDER  
FORM OG MELODI  
F.formkart(["A", "A", "B", "A"], { navn: { A: "vers", B: "refreng" } })   også ["intro", "vers", "refreng"], takter: [8, 8, 8, 8] (bredde), spor: 2 (spørsmålstegn på nr. 2, telles fra 0), merk: 1  
F.kurve("C4 D4 E4:2 r:1 G4", { navn: true })       melodien som en linje, skrevet som i F.noter eller «c d e». merk: "topp" | "bunn" | [1, 2], til: "…" (en melodi til, stiplet), akse: false, stolper: false  
BILDER   F.bilde("jazz1920", { navn: true, utforsk: true … })  
Historie: steinalderfloyte antikkmusikk gregoriansk middelalderspill renessansemusikk barokkmusikk klassisisme romantikk romantikkorkester nasjonalromantikk jazz1920 swingband blues rocknroll pop1960 disco punk hiphop elektronisk popstudio  
Norge og Sápmi: spelemann kveding samisk_konsert lavvo_joik julebukk stjernespill syttendemai_korps lur_fjell  
Verden: verden_vestafrika verden_zimbabwe verden_indonesia verden_india verden_japan verden_brasil verden_trinidad verden_mexico verden_klezmer verden_flamenco verden_midtosten verden_skottland  
Å lage og dele: daw lydkort midi lytteskjema tonekurve konsert oving penger_musikk horselvern  
MODELLER   F.sim("svikt", { dans: "vals" })   vals, springar (= hallingspringar), reinlender.   F.sim("strommepenger", { ada: 10, bo: 90, maate: "samlet" })   samlet = én felles pott, bruker = hver lytter for seg
- `steinalderfloyte` Musikk i steinalderen: floyte (beinfløyte), hull (fingerhull), maleri (hulemalerier), baal (bål), klapp (klapping), klaer (skinnklær)
- `antikkmusikk` Musikk i det gamle Hellas: lyre (lyre), aulos (aulos), tilhorer (sanger), soyle (søyle), stol (krakk)
- `gregoriansk` Sang i klosteret: munker (munker som synger), noter (neumer), bok (sangbok), bue (hvelving), lys (stearinlys)
- `middelalderspill` Spillemenn på torget i middelalderen: fidel (fidel), tromme (enhåndsfløyte og tromme), dreielire (dreielire), dans (folk som danser), penger (hatt til penger)
- `renessansemusikk` Musikk i renessansen: lutt (lutt), gambe (gambe), kor (sangere), noter (stemmebøker), krage (pipekrage)
- `barokkmusikk` Konsert på slottet i barokken: cembalo (cembalo), stryk (fioliner), cello (cello), orgel (orgel), parykk (parykk)
- `klassisisme` Strykekvartett i klassisismen: fiolin1 (førstefiolin), fiolin2 (andrefiolin), bratsj (bratsj), cello (cello), noter (notestativer)
- `romantikk` Musikk hjemme i romantikken: flygel (flygel), pianist (pianist), sanger (sanger), tilhorere (gjester), maleri (naturmaleri)
- `romantikkorkester` Stort orkester i romantikken: dirigent (dirigent), strykere (strykere), tre (treblåsere), messing (messingblåsere), pauker (pauker), harpe (harpe)
- `nasjonalromantikk` Folkemusikken inn i konsertsalen: fele (hardingfele), komponist (komponist), noter (noter), fjell (fjell og fjord), dans (dansere)
- `jazz1920` Jazz i New Orleans rundt 1920: kornett (trompet eller kornett), klarinett (klarinett), trombone (trombone), banjo (banjo), tromme (trommer)
- `swingband` Storband og swing på 1930-tallet: saks (saksofoner), trombone (tromboner), trompet (trompeter), komp (komp), sanger (sanger), dans (dansepar)
- `blues` Blues på verandaen: gitar (gitar), sang (sanger), munnspill (munnspill), veranda (veranda), jorde (bomullsåker)
- `rocknroll` Rock ’n’ roll på 1950-tallet: gitar (elgitar), bass (kontrabass), jukeboks (jukeboks), dans (ungdommer som danser), tromme (trommer)
- `pop1960` Pop og rock på 1960-tallet: bass (elbass), tromme (trommesett), gitar (elgitar), sang (to som synger), forsterker (forsterker), fans (fans)
- `disco` Disco på 1970-tallet: kule (diskokule), dj (DJ), dansere (dansere), klaer (glitter og vide bukser), golv (dansegulv med lys)
- `punk` Punk på 1970-tallet: hanekam (hanekam), gitar (elgitar), bass (elbass), tromme (trommer), jakke (skinnjakke med nagler), plakat (hjemmelaget plakat)
- `hiphop` Hiphop i Bronx på 1970-tallet: dj (DJ), platespillere (to platespillere og mikser), mc (MC), breaking (breaking), graffiti (graffiti), hoyttaler (høyttalere)
- `elektronisk` Elektronisk musikk: synth (synthesizer), trommemaskin (trommemaskin), modul (modulsynth), musiker (musikere), lys (lydbølger)
- `popstudio` Å lage pop på 2020-tallet: pc (musikkprogram), produsent (produsent), artist (artist), mikrofon (studiomikrofon), keyboard (MIDI-keyboard), skum (lyddempende plater)
- `spelemann` Spelemann med hardingfele: fele (hardingfele), understrenger (understrenger), bue (bue), tramp (tramp), bunad (bunad)
- `kveding` Kveding: kveder (kveder), ung (ung kveder), lyttere (lyttere), krull (krull)
- `samisk_konsert` Samisk konsert: artist (artist som joiker), kofte (kofte (gákti)), gitar (elgitar), tangent (synthesizer), tromme (trommer), publikum (publikum)
- `lavvo_joik` Joik ved bålet: lavvo (lavvo), joiker (en som joiker), svarer (en som er med), baal (bål), lys (nordlys)
- `julebukk` Julebukk i romjula: doer (døra åpnes), maske (maske), bukk (bukkehode på stang), sang (julesang), godt (noe godt)
- `stjernespill` Stjernespill: stjerne (stjernen), konger (de tre kongene), skjorter (hvite skjorter), sang (sangen), sno (snøen)
- `syttendemai_korps` Skolekorps på 17. mai: drill (tamburmajor), trompet (trompet), klarinett (klarinett), tuba (tuba), tromme (skarptromme), stor (basstromme)
- `lur_fjell` Lur og kulokk på setra: lur (lur), budeie (budeie), kulokk (kulokk), kyr (kyr), seter (seter)
- `verden_vestafrika` Djembe og balafon i Vest-Afrika: djembe (djembe), balafon (balafon), kalebasser (kalebasser), dans (dans), baobab (baobabtre)
- `verden_zimbabwe` Mbira i Zimbabwe: mbira (mbira), kalebass (kalebass), hosho (hosho), tunger (metalltunger), korker (skjell eller korker)
- `verden_indonesia` Gamelan i Indonesia: gong (stor gong), bonang (bonang), saron (saron), kendang (kendang), drakt (batikk)
- `verden_india` Sitar og tabla i India: sitar (sitar), tabla (tabla), tanpura (tanpura), teppe (scene med teppe)
- `verden_japan` Taiko i Japan: odaiko (stor taiko), taiko (taiko), bachi (trommestikker (bachi)), happi (happi)
- `verden_brasil` Samba i Brasil: surdo (surdo), tamborim (tamborim), agogo (agogô), dans (sambadans), gate (karneval)
- `verden_trinidad` Steelband på Trinidad: tenor (tenorpanne), bass (basspanner), toner (hver bulk er en tone), stikker (stikker med gummi)
- `verden_mexico` Mariachi i Mexico: trompet (trompet), fiolin (fiolin), vihuela (vihuela), guitarron (guitarrón), drakt (charrodrakt)
- `verden_klezmer` Klezmer: klarinett (klarinett), fiolin (fiolin), trekkspill (trekkspill), bass (kontrabass), fest (bryllupsfest)
- `verden_flamenco` Flamenco i Spania: sang (sanger), gitar (gitar), cajon (cajón), dans (danser), palmas (klapping)
- `verden_midtosten` Oud og darbuka i Midtøsten: oud (oud), darbuka (darbuka), riqq (riqq), sang (sanger), gitter (utskåret treverk)
- `verden_skottland` Sekkepipe i Skottland: sekk (sekken), borduner (tre bordunpiper), spillepipe (spillepipe), kilt (kilt), tromme (skarptromme)
- `daw` Skjermen i et musikkprogram: knapper (avspillingsknapper), spor (spor), klipp (lydklipp), midi (MIDI-klipp), hode (avspillingshode), mikser (mikser)
- `lydkort` Fra mikrofon til høyttaler: mikrofon (mikrofon), lydkort (lydkort), pc (datamaskin), hoyttaler (høyttaler), bolge (jevn bølge), tall (måling for måling)
- `midi` MIDI: keyboard og pianorull: rull (pianorull), note (én tone), styrke (anslagsstyrke), keyboard (MIDI-keyboard), tangent (tangent som holdes nede)
- `oving` En gruppe som øver sammen: tangenter (keyboard), bass (bass), sang (sanger), ukulele (ukulele), tromme (tromme), form (formen på veggen)
- `konsert` Konsert: scene (scene), lys (lys), hoyttalere (høyttalere), publikum (publikum), lydbord (lydbord), utgang (rømningsvei)
- `penger_musikk` Hvem får betalt når en låt strømmes?: lytter (lytter), tjeneste (strømme- tjeneste), selskap (plateselskap), artist (artist), tono (TONO og forlag), skriver (låtskriver)
- `horselvern` Ta vare på hørselen: oreklokker (øreklokker), orepropper (ørepropper), volum (ikke for høyt), pause (pauser)
- `lytteskjema` Et skjema til å lytte med: instrument (instrumenter), tempo (tempo), styrke (styrke), stemning (stemning), form (form)
- `tonekurve` En melodi tegnet som en linje: trinn (trinn oppover), sprang (sprang), topp (toppunkt), lik (samme tone to ganger), ned (nedover), slutt (hvile)
- modell `svikt` Svikt: kroppen går ned og opp i takt. Stilles: dans = Dans vals/springar/reinlender, tempo = Tempo 60–150 slag i minuttet. Tall: slag, svikter. Kan spilles av
- modell `strommepenger` To måter å dele strømmepengene på (oppdiktet eksempel). Stilles: ada = Ada spiller artist X 5–100 ganger, bo = Bo spiller artist Y 5–100 ganger, maate = Fordeling samlet/bruker. Tall: x, y, n
- funksjoner: `F.POSITURER`, `F.danser`, `F.koreografi`, `F.DANSER`, `F.dansetrinn`, `F.kropp`, `F.KROPPSLYDER`, `F.kroppsrytme`, `F.MUSIKKTIDER`, `F.musikktid`, `F.formkart`, `F.kurve` (se forklaringen øverst i filen)

## natur
Stjernereisen: planter, sopp, leveområder, næringskjeder, økologi og evolusjon (js/bilde.js og js/sim.js forklarer hvordan bilder og modeller er laget)  
FUNKSJONER  
F.plante("bjork", { b: 160 })     én art som en liten tegning (120 x 140). Alle id-ene: F.plante.alle. Navnet: F.plante.navn("bjork")  
del: "blad" | "frukt"             bare bladet eller frukten (kongle, nøtt, rakle, bær), der den finnes: F.plante.deler("bjork")  
tid: "var" | "sommer" | "host" | "vinter"     trærne følger årstiden  
bunn: false                       uten bakgrunn.   alt: ""  uten navn for skjermlesere (når eleven skal finne ut hva det er)  
Arter: bjork osp eik lonn rogn selje or gran furu einer, blabaer tyttebaer molte markjordbaer bringebaer krekling tranebaer, rosslyng hestehov hvitveis blaveis lovetann  
prestekrage blaklokke klover engsoleie tiriltunge brennesle soleihov nokkerose konvall revebjelle tistel reinrose soldogg myrull takror gress, bregne bjornemose torvmose  
reinlav blaeretang sukkertare, kantarell steinsopp fluesopp hvitfluesopp (giftige: fluesopp, hvitfluesopp, konvall, revebjelle), fremmede: lupin rynkerose springfro  
Listene under tar id-er fra F.dyr (tegn/dyr.js) og F.plante, og dessuten: sol lov korn alger planteplankton dyreplankton krill lodde larve bladlus sopp bakterier nedbrytere menneske.  
Vil du ha et annet navn, skriv ["rev", "rødrev"]. Ukjente id-er blir en nøytral sirkel med navnet. lett: true gir enklere og mye lettere dyr (bruk det når mange skal vises samtidig)  
F.naeringskjede(["gress", "hare", "rev"])      pilene går fra den som blir spist, til den som spiser. Lange kjeder får to rader  
sol: true  sola først.   nedbrytere: true  nedbryterne under.   roller: true  produsent, førsteforbruker …   spor: 1 eller "hare"  spørsmålstegn der.   navn: false.   pil: "#2f7fd0"  farge på pilene  
F.naeringsnett([["gress", "bjork"], ["hare", "elg"], ["rev"]], [["gress", "hare"], ["bjork", "elg"], ["hare", "rev"]])      nivåene nedenfra, så pilene [maten, den som spiser]. "" i et nivå er en tom plass  
fjern: ["hare"]  arten er borte (krysset over, pilene stiplet).   lys: ["hare"]  framhevet med alle pilene sine.   navn: false  
F.energipyramide(["gress", "hare", "rev"], { start: 10000, andel: .1 })      energien i hvert ledd (F.pyramide er befolkningspyramiden i js/kart.js)  
verdier: [10000, 900, 80]  egne tall.   enhet: "kJ"  (eller "" / "kg").   tall: false.   tap: false  uten pilene som viser hvor mye som går videre (resten er brukt til å leve, og blir varme).   skala: true  bredden er i riktig forhold til tallene  
F.artstre(["torsk", { e: "fire bein", g: ["frosk", ["hare", "menneske"]] }])      slektstre: en liste er et sted greina deler seg, e er en egenskap som oppsto på greina  
felles: ["frosk", "hare"]  viser veien til siste felles stamfar.   egenskaper: false, akse: false, ikoner: false, navn: false  
BILDER med valg: F.bilde("fro", { steg: 3 })   F.bilde("arringer", { antall: 9 })  (så mange år gammelt er treet)   F.bilde("fotosyntese", { formel: false })  (uten CO₂ og O₂ for de yngste)
- `skog` Skogen: gran (gran), furu (furu), bjork (bjørk), flaggspett (flaggspett), elg (elg), ekorn (ekorn), maurtue (maurtue), rev (rødrev), blabaer (blåbær), fluesopp (rød fluesopp), mose (mose), bregne (bregne)
- `fjaere` Fjæra: tjeld (tjeld), flomaal (høyvann), fjaere (lavvann), rur (rur), strandsnegl (strandsnegl), blaeretang (blæretang), blaaskjell (blåskjell), krabbe (strandkrabbe), sjostjerne (sjøstjerne), kraakebolle (kråkebolle), sukkertare (sukkertare), anemone (sjøanemone)
- `tjern` Tjernet: takror (takrør), soleihov (soleihov), and (stokkand), nokkerose (hvit nøkkerose), oyenstikker (øyenstikker), frosk (frosk), vannloper (vannløper), rumpetroll (rumpetroll), orret (ørret), ryggsvommer (ryggsvømmer), damsnegl (damsnegl), bunndyr (øyenstikker- larve)
- `hav` Havet: lunde (lunde), alger (planteplankton), dyreplankton (raudåte), sild (sild), makrell (makrell), sel (havert), hval (vågehval), manet (brennmanet), torsk (torsk), tare (tareskog), hummer (hummer), korall (korallrev)
- `fjell` Fjellet: orn (kongeørn), sno (snøfonn), tregrense (tregrensa), rein (villrein), rype (fjellrype), fjellrev (fjellrev), lemen (lemen), reinlav (reinlav), reinrose (reinrose), krekling (krekling), dvergbjork (dvergbjørk)
- `eng` Blomsterenga: laerke (sanglerke), sommerfugl (sommerfugl), humle (humle), prestekrage (prestekrage), klover (rødkløver), blaklokke (blåklokke), engsoleie (engsoleie), gress (gress), gresshoppe (gresshoppe), edderkopp (edderkopp), marihone (marihøne), mus (markmus)
- `myr` Myra: trane (trane), furu (myrfuru), myrull (myrull), tjonn (myrtjern), molte (molte), soldogg (soldogg), frosk (frosk), torvmose (torvmose), torv (torv), stubbe (gammel stubbe), leire (leire)
- `nedbrytere` Nedbryterne i jorda: sopp (sopp), stokk (død stokk), strolag (strølag), mold (mold), undergrunn (undergrunn), mycel (sopptråder), meitemark (meitemark), skrukketroll (skrukketroll), tusenbein (tusenbein), spretthale (spretthale), midd (midd), bakterier (bakterier)
- `planten` Delene i en plante: blomst (blomst), knopp (knopp), stengel (stengel), blad (blad), bladnerve (bladnerve), hovedrot (hovedrot), siderot (siderot), rothar (rothår)
- `blomst` Blomsten delt i to: kronblad (kronblad), begerblad (begerblad), stovknapp (støvknapp), stovtrad (støvtråd), arr (arr), griffel (griffel), fruktknute (fruktknute), froemne (frøemne), nektar (nektar), blomsterstilk (blomsterstilk)
- `pollinering` Pollinering og befruktning: bie (bie), pollen (pollen), stovknapp (støvknapp), arr (arr), pollenror (pollenslange), froemne (frøemne), nektar (nektar)
- `fro` Fra frø til plante: froe (frø), kimrot (kimrot), kimstengel (kimstengel), froblad (frøblad), lovblad (løvblad), rot (rotsystem)
- `bladsnitt` Bladet fra innsiden: kutikula (vokslag), overhud (overhud), palisade (palisadeceller), gronnkorn (grønnkorn), svampvev (svampvev), ledning (ledningsstreng), spalte (spalteåpning), lukkecelle (lukkecelle)
- `fotosyntese` Fotosyntesen: sol (sollys), co2 (karbondioksid inn), vann (vann inn), oksygen (oksygen ut), sukker (sukker), blad (blad)
- `tre` Treet: krone (krone), grein (grein), stamme (stamme), bark (bark), rot (røtter)
- `arringer` Årringer: bark (bark), vekstlag (vekstlag), lys (lys ring: vår), mork (mørk ring: sensommer), smal (smale ringer), marg (marg)
- `frukt` Fra blomst til eple: blomst (blomst), fruktknute (fruktknute), kart (kart), eple (modent eple), kjerne (frø), rest (rest av blomsten)
- `naeringskjede` En næringskjede: sol (sola), gress (produsent), hare (førsteforbruker), rev (andre- forbruker), pil (energi), nedbrytere (nedbrytere)
- `naeringsnett` Næringsnettet i skogen: gress (gress), blabaer (blåbær), bjork (bjørk), hare (hare), mus (mus), elg (elg), larve (larve), rev (rev), ugle (ugle), kjottmeis (kjøttmeis), gaupe (gaupe)
- `pyramide` Energipyramiden: gress (produsenter), mus (førsteforbrukere), kjottmeis (andreforbrukere), ugle (topprovdyr)
- `hoste` Vi høster fra naturen: plukker (bærplukker), kurv (sopp i kurv), kantarell (kantarell), botte (blåbær), tyttebaer (tyttebær), kniv (soppkniv), fluesopp (rød fluesopp), folk (allemannsretten)
- `systematikk` Livets domener og riker: bakterier (bakterier), arkeer (arkeer), protister (protister), planter (planter), sopp (sopp), dyr (dyr), euk (domene: eukaryoter), stamfar (siste felles stamfar)
- `finker` Darwinfinker: nebb og føde: fro (tykt nebb), kaktus (langt, spisst nebb), insekt (tynt nebb), pinne (nebb og pinne), felles (felles stamfar)
- `artstre` Et slektstre: naalevende (lever i dag), grein (grein), stamfar (felles stamfar), bein (fire bein), fjaer (fjær), pels (pels og melk)
- `artsdanning` Slik kan én art bli til to: en (én bestand), skille (skilt av havet), ulike (ulike forhold), to (to arter)
- `menneskelinje` Slektningene våre: sjimpanse (sjimpanser), ardi (ardipithecus), para (paranthropus), austra (australopithecus), habilis (Homo habilis), erectus (Homo erectus), neander (neandertalere), sapiens (Homo sapiens)
- `fossil` Fossiler i lagene: yngst (yngste lag), mammut (mammuttann), dino (dinosaur), ammonitt (ammonitt), bregne (avtrykk av bregne), trilobitt (trilobitt), orto (blekksprut med rett skall), eldst (eldste lag)
- `toleranse` Toleransekurven for ørret: optimum (optimum), stress1 (for kaldt), stress2 (for varmt), grense (tålegrense), faktor (abiotisk faktor)
- `suksesjon` Suksesjon: fra bart fjell til skog: bre (isbre), pioner (pionerarter), gress (gress og lyng), lov (løvskog), gammel (gammel skog), jord (jordsmonn)
- `fremmedarter` Fremmede arter i Norge: lupin (hagelupin), rynkerose (rynkerose), springfro (kjempespringfrø), snegl (brunskogsnegl), oesters (stillehavsøsters), krabbe (kongekrabbe)
- `rodliste` Leveområdet blir delt opp: for (før), etter (etter), livskraftig (livskraftig), nt (nær truet), truet (truede arter), re (utdødd i Norge)
- `feltarbeid` Feltarbeid: haav (håv), rute (prøverute), lupe (lupe), bok (feltbok), balje (balje), term (termometer), kikkert (kikkert)
- `krepsdyr` Små krepsdyr i ferskvann: vannloppe (vannloppe), ore (antenner), oye (øye), egg (egg), hoppekreps (hoppekreps), marflo (marflo)
- `plankton` Plankton i havet: kiselalger (kiselalger), fure (fureflagellat), raudaate (raudåte), krabbe (krabbelarve), fisk (fiskelarve)
- `miljogift` Miljøgift hoper seg opp: plankton (dyreplankton), lodde (lodde), torsk (torsk), sel (sel), gift (miljøgift)
- `reindrift` Reindrift gjennom de åtte årstidene: var (giđđa vår), varsommer (giđđageassi vårsommer), sommer (geassi sommer), hostsommer (čakčageassi høstsommer), host (čakča høst), hostvinter (čakčadálvi høstvinter), vinter (dálvi vinter), varvinter (giđđadálvi vårvinter)
- `soppen` Soppen over og under jorda: hatt (hatt), skiver (skiver), sporer (sporer), stilk (stilk), mycel (mycel), rot (sopprot)
- `frospredning` Slik sprer frøene seg: vind (med vinden), dyr (i magen), pels (i pelsen), sprett (med sprett)
- modell `utvalg` Naturlig utvalg: biller på bark. Stilles: bark = Barken mork/lys, fugler = Fugler som jakter 0–5. Tall: lyse, morke. Kan spilles av
- modell `populasjon` Vekst i en bestand. Stilles: type = Vekst eks/log, r = Vekstrate 0.2–1 per år, K = Bæreevne 100–500 dyr. Tall: slutt, baereevne. Kan spilles av
- modell `rovdyrbytte` Rovdyr og bytte. Stilles: harer = Harer ved start 20–200, gauper = Gauper ved start 5–40. Tall: flestHarer, flestGauper. Kan spilles av
- funksjoner: `F.plante`, `F.naeringskjede`, `F.naeringsnett`, `F.energipyramide`, `F.artstre` (se forklaringen øverst i filen)

## rom
Stjernereisen: illustrasjoner og modeller av verdensrommet (js/bilde.js og js/sim.js forklarer hvordan de er laget)  
F.planet("saturn", { b: 180, natt: true, navn: false, sol: [x, y, z] })  
en planet alene. Navn: sola, merkur, venus, jorda, mars, jupiter, saturn, uranus, neptun, pluto, manen  
b = bredden i punkter, natt: false gir gjennomsiktig bunn, navn: true skriver navnet under, og sol er retningen lyset kommer fra  
(x mot høyre, y opp, z mot oss). Til månen: F.planet("manen", { sol: [1, 0, 0] }) er første kvarter sett fra Norge.  
Til jorda: { lon: 10, lat: 40 } er stedet midt på kloden.  
F.planetinfo("mars")            tallene: { navn, diameter (km), avstand (millioner km), au, aar (omløpstid i jordår), dogn (timer), masse (jorda = 1), g, maner, type, temp }  
F.manefase(6, { b: 120 })       månen så mange dager etter nymåne, slik den ser ut fra Norge (0–29,5)  
F.hr({ merk: ["sola", "sirius"], omraader: true, navn: true, spor: "vega", spormal: [temperatur, lysstyrke], punkt: [[t, l, "A"], …], liv: true })  
HR-diagram. merk: stjerner som får navn (nøklene står i F.hr.stjerner: [navn, kelvin, lysstyrke mot sola]), spor: et spørsmålstegn på en stjerne,  
punkt: egne punkter, liv: pilene viser hvordan en stjerne som sola flytter seg gjennom livet, omraader: false skjuler feltene  
F.lyskurve({ dybde: 1, periode: 4, dager: 14, forste: 1.6 })    lyskurven til en stjerne med en planet som går foran. dybde i prosent, resten i dager
- `solsystemet` Solsystemet: planetene i rekkefølge fra sola: sola (sola), merkur (Merkur), venus (Venus), jorda (jorda), mars (Mars), asteroidebelte (asteroidebeltet), jupiter (Jupiter), saturn (Saturn), uranus (Uranus), neptun (Neptun)
- `storrelse` Hvor store planetene er mot hverandre: sola (sola), merkur (Merkur), venus (Venus), jorda (jorda), mars (Mars), jupiter (Jupiter), saturn (Saturn), uranus (Uranus), neptun (Neptun)
- `sola` Sola i snitt: kjerne (kjernen), straling (strålingssonen), stromning (strømningssonen), overflate (overflaten), flekk (solflekk), protuberans (protuberans), korona (koronaen)
- `manen` Månen slik vi ser den fra Norge: hoyland (høylandet), regnhavet (Regnhavet), stormhavet (Storm- havet), klarhetshavet (Klarhetens hav), stillhetshavet (Stillhetens hav), kopernikus (Kopernikus), tycho (Tycho)
- `jordkloden` Jorda sett fra verdensrommet: hav (havet), land (land), skyer (skyer), is (is), atmosfaere (atmosfæren)
- `mars` Mars på nært hold: olympus (Olympus Mons), vulkaner (vulkaner), valles (Valles Marineris), iskalott (is ved polen), morkt (mørk stein), sand (rødt støv)
- `jupiter` Jupiter og de fire store månene: soner (lyse soner), belter (mørke belter), flekk (den store røde flekken), stormer (små stormer), io (Io), europa (Europa), ganymedes (Ganymedes), callisto (Callisto)
- `saturn` Saturn og ringene: kloden (gasskloden), bring (B-ringen), cassini (Cassinis deling), aring (A-ringen), cring (C-ringen), skygge (skyggen fra planeten)
- `dagognatt` Dag og natt på jorda: sola (sola), dag (dag), natt (natt), akse (jordaksen)
- `manefasene` Månefasene sett fra Norge: ny (nymåne), voksesigd (voksende månesigd), forstekvarter (første kvarter), voksende (voksende måne), full (fullmåne), minkende (minkende måne), sistekvarter (siste kvarter), minkesigd (minkende månesigd)
- `jordbanen` Jorda går rundt sola på ett år: sola (sola), sommer (sommer i Norge), host (høst), vinter (vinter i Norge), var (vår), akse (jordaksen), bane (banen)
- `solformorkelse` Solformørkelse: sola (sola), maanen (månen), jorda (jorda), helskygge (helskyggen), halvskygge (halvskyggen), delvis (delvis), total (total), ring (ringformet)
- `maneformorkelse` Måneformørkelse: sola (sola), jorda (jorda), helskygge (helskyggen), halvskygge (halvskyggen), maanen (månen), bane (månens bane), gang (slik ser månen ut underveis)
- `tidevannet` Flo og fjære: maanen (månen), jorda (jorda), bule (vannet buler ut), flo (flo), fjaere (fjære)
- `stjernehimmel` Stjernehimmelen mot nord, sett fra Norge: karlsvogna (Karlsvogna), pekere (pekestjernene), polaris (Polarstjernen), lillebjorn (Lille bjørn), kassiopeia (Kassiopeia)
- `orion` Vinterhimmelen mot sør, med Orion: betelgeuse (Betelgeuse), rigel (Rigel), belte (Orionbeltet), taake (Oriontåken), sirius (Sirius), aldebaran (Aldebaran), pleiadene (Pleiadene)
- `solbane` Sola på himmelen om sommeren og vinteren: sommer (sommersol), hostvar (vår- og høstsol), vinter (vintersol), ost (øst), vest (vest)
- `stjerneliv` Livet til en stjerne: taake (gasståke), solstjerne (stjerne som sola), rodkjempe (rød kjempe), planettaake (planetarisk tåke), hvitdverg (hvit dverg), tungstjerne (tung stjerne), superkjempe (rød superkjempe), supernova (supernova), noytron (nøytron- stjerne), hull (sort hull)
- `hrdiagram` HR-diagrammet: stjernene sortert etter temperatur og lysstyrke: hovedserien (hovedserien), kjemper (røde kjemper), superkjemper (superkjemper), hvitedverger (hvite dverger), sola (sola)
- `fusjonstjerne` Lagene i en tung stjerne rett før den eksploderer: hydrogen (hydrogen), helium (helium), karbon (karbon), neon (neon), oksygen (oksygen), silisium (silisium), jern (jern)
- `protonkjede` Fusjon i sola: fire hydrogenkjerner blir til helium: proton (protoner), deuterium (tungt hydrogen), positron (positron), noytrino (nøytrino), gamma (gammastråling), he3 (helium-3), he4 (helium-4), tilbake (to protoner blir til overs)
- `nukleosyntese` Her ble grunnstoffene til: bigbang (big bang), lette (stjerner som sola), tunge (tunge stjerner), dverg (eksploderende hvite dverger), noytron (nøytronstjerner som kolliderer), kosmisk (kosmisk stråling)
- `galakse` Melkeveien, galaksen vår: sentrum (sentrum), stav (staven), arm (spiralarm), sola (her er vi), side (skiva sett fra siden), hoper (kulehoper)
- `galaksetyper` Ulike typer galakser: elliptisk (elliptisk galakse), spiral (spiralgalakse), stavspiral (stavspiral), uregelmessig (uregelmessig galakse)
- `bigbang` Universets historie fra big bang til i dag: start (big bang), kjerner (de første atomkjernene), straling (bakgrunns- strålingen), stjerner (de første stjernene), galakser (galaksene), sola (sola og jorda), idag (i dag)
- `bakgrunn` Den kosmiske bakgrunnsstrålingen: varm (litt varmere), kald (litt kaldere), kart (hele himmelen)
- `avstander` Så lang tid bruker lyset: maane (jorda til månen 1,3 sekunder), sol (sola til jorda 8 min 20 s), neptun (sola til Neptun 4 timer), proxima (nabostjernen 4,2 år), melkevei (over Melkeveien 100 000 år), andromeda (til Andromeda 2,5 mill. år)
- `sorthull` Et sort hull som suger til seg gass: skygge (det sorte hullet), skive (skive av gass), ring (bøyd lys), straale (gasstråle)
- `livsvilkar` Den beboelige sonen: der vann kan være flytende: varm (varm stjerne), sol (som sola), rod (rød dverg), het (for varmt), sone (passe), kald (for kaldt)
- `rakett` Snitt gjennom en rakett: nyttelast (satellitt), nese (nesekjegle), andre (andre trinn), forste (første trinn), oksygen (flytende oksygen), drivstoff (drivstoff), pumper (pumper), motor (motorer), gass (varm gass)
- `romstasjon` En romstasjon i bane rundt jorda: panel (solcellepaneler), fagverk (bærebjelke), lab (laboratorium), radiator (radiator), romskip (romskip), arm (robotarm), kuppel (utkikkskuppel), jorda (jorda)
- `romdrakt` Romdrakten holder astronauten i live: hjelm (hjelm), visir (visir), sekk (ryggsekk), panel (kontrollpanel), hansker (hanske), lag (mange lag), stovler (støvler), spor (fotspor)
- `teleskop` To slags teleskoper: linse (linse), linseteleskop (linseteleskop), okular (okular), stort (hulspeil), lite (lite speil), speilteleskop (speilteleskop), lys (stjernelys)
- `romteleskop` Et romteleskop som ser varmestråling: speil (hovedspeil), hjelp (lite speil), maaler (måleinstrumenter), skjold (solskjold), sol (solcellepanel), antenne (antenne)
- `nordlys` Nordlys over en fjord: gront (grønt lys), rodt (rødt og lilla lys), fjord (fjorden)
- `solvind` Slik blir nordlyset til: sola (sola), vind (solvind), felt (jordas magnetfelt), hale (halen), nordlys (nordlys), sorlys (sørlys)
- `komet` En komet med to haler: sola (sola), koma (koma), gasshale (gasshale), stovhale (støvhale), kjerne (kjerne)
- `asteroide` Asteroider og asteroidebeltet: asteroide (asteroide), krater (krater), belte (asteroidebeltet), jupiter (Jupiters bane), mars (Mars' bane)
- `stjerneskudd` Fra stein i rommet til meteoritt på bakken: meteoroide (meteoroide), meteor (meteor), meteoritt (meteoritt), atmosfaere (atmosfæren)
- modell `solsystem` Planetene går rundt sola. Stilles: planet = Velg en planet merkur/venus/jorda/mars/jupiter/saturn/uranus/neptun. Tall: aar, avstand, fart, nummer. Kan spilles av
- modell `indrebaner` Banene til de fire indre planetene, sett ovenfra. Stilles: aar = Tid 0–4 år. Tall: merkur, venus, jorda, mars
- modell `ytrebaner` Banene til de fire ytre planetene, sett ovenfra. Stilles: aar = Tid 0–170 år. Tall: jupiter, saturn, uranus, neptun
- modell `dogn` Jorda snurrer: dag og natt. Stilles: kl = Klokka 0–24, sted = Sted oslo/tromso, dag = Dag i året vinter/jevn/sommer. Tall: solhoyde, dagslengde, dag. Kan spilles av
- modell `manefaser` Månefasene sett fra Norge. Stilles: dag = Dager etter nymåne 0–29.5. Tall: belyst, dag, fase. Kan spilles av
- modell `arstidsbane` Hvorfor vi har årstider. Stilles: dag = Dag i året 1–365. Tall: dag, dagslengde, solhoyde, deklinasjon. Kan spilles av
- modell `formorkelse` Formørkelser: månen foran sola, eller i skyggen fra jorda. Stilles: type = Hva skjer sol/ring/maane, x = Månen flytter seg -3–3. Tall: dekket
- modell `tidevann` Månen og sola lager flo og fjære. Stilles: dag = Dager etter nymåne 0–29.5. Tall: forskjell, dag. Kan spilles av
- modell `nordhimmel` Stjernehimmelen dreier rundt Polarstjernen. Stilles: kl = Klokka 0–24, mnd = Måned 1–12. Tall: lst, karlsvogna, solhoyde. Kan spilles av
- modell `rodforskyvning` Rødforskyvning: lyset fra fjerne galakser blir strukket. Stilles: d = Avstand til galaksen 0–2000 mill. lysår. Tall: fart, z, linje. Kan spilles av
- modell `utvidelse` Rommet utvider seg. Stilles: a = Så mye har rommet vokst 1–2 ganger, hjem = Du er på oss/b/d. Tall: vekst, naer, fjern
- modell `eksoplanet` Vi finner planeter når de går foran stjernen. Stilles: r = Størrelsen på planeten 1–14 × jorda, p = Omløpstid 2–12 dager. Tall: dybde, antall, avstand. Kan spilles av
- modell `beboelig` Finn den beboelige sonen. Stilles: stjerne = Stjernen er rod/sol/varm, d = Avstand til planeten 0.05–4 AU. Tall: inn, ut, lys, ok. Kan spilles av
- modell `kometbane` Halen peker alltid bort fra sola. Stilles: sted = Hvor kometen er i banen 0–100 %. Tall: avstand, fart, x, y, hale. Kan spilles av
- funksjoner: `F.planetinfo`, `F.planet`, `F.manefase`, `F.hr`, `F.lyskurve` (se forklaringen øverst i filen)

## sanger
Sangboka: sanger, regler, sangleker, danser, instrumentalstykker, kanoner, grooves og akkordrekker til musikkfaget  
F.sang("lisa_gikk")                       noter med tekst under, akkorder over og spilleknapp  
{ vers: 1 (hvilket vers som står under notene), takter: [1, 4] (opptakten følger med), i: "blokkfloyte", bpm, akk: false, tekst: false, komp: false (bare melodien),  
uten: "melodi" (syng selv: bare kompet høres) | "tekst" | "noter" (bare knappen), flytt: 2 (halvtoner opp eller ned, også akkordene), b: 340 (bredden notene brytes etter), og alle valgene til F.noter (navn, farge, finger, ta …) }  
F.sangtekst(id, { vers: [1, 2], akk: true, uttale: true, oversatt: true, opphav: true, lek: true })   versene, med akkordene over ordene i vers 1  
F.sangstykke(id, { takter, i, komp, uten, bpm, flytt, gj })   stykket til KLANG, F.hor og F.lyd  
F.kanon(id, stemmer, { ganger: 2 })       notene med nummer der hver stemme begynner, og en knapp som spiller alle stemmene  
F.sangliste({ trinn: 2, slag: "sanglek" | [...], tema: "jul", spr: "no", sok: "fugl" })   id-ene som passer, i rekkefølgen her  
F.sanglek(id)                             «Slik gjør dere» som nummerert liste  
F.SANGER[id] = { t tittel, o opphav og hvorfor den er fri, slag, trinn: [fra, til], tema, takt, toneart (kryss +, b −), bpm, n noter (med taktstreker), tx stavelser til vers 1 (én per note, "_" når den holdes; tx2, tx3 … til de andre versene når de finnes),  
akk ett felt per hel takt («G | C D7 | Am:3 D:1», «.» = samme akkord), vers: ["linje\nlinje", …], spr språket, uttale, oversatt, lek: ["steg", …], inn: takter mellom stemmene i en kanon, omf: omfanget («C4–D5»),  
komp: { stil, i, tr trommer, bass egne basstoner }, bar: true når den bare er rytme }  
slag: sang, sanglek, regle, rap, kanon, dans, instrumental, groove (trommer), akkorder (akkordrekke med komp), riff (riff og basslinjer).  
Opphavsrett: alt her er folkemusikk, verk der opphaverne (også oversetteren) døde i 1955 eller før, eller laget til Skolen. Legg aldri til noe som er nyere. Joik står ikke her: den hører til personer og familier.  
Prøves med skriptet prov.js (takter, stavelser, akkorder, omfang og bredde), som ligger utenfor repoet.
- funksjoner: `F.sangstykke`, `F.sang`, `F.sangtekst`, `F.sanglek`, `F.kanon`, `F.sangliste`, `F.SANGER`, `F.sangbiter` (se forklaringen øverst i filen)

## spansk
Spansk: verb, tall, klokka, gloser og uttaleøving  
Alt ligger i F.es. Planen må ha tegn: ["spansk"] på kapitlene som bruker det.  
F.es.verb("hablar", "yo", "presente")       -> "hablo". Personene: yo tu el nosotros vosotros ellos (også 0–5). Refleksive: verb("llamarse", "yo") -> "me llamo"  
tider: presente indefinido imperfecto perfecto pluscuamperfecto futuro condicional subjuntivo subjimperfecto, og imperativo (bare tu, el (= usted), nosotros, vosotros, ellos (= ustedes))  
Et verb som ikke står i VERB, gir feil: legg det til der, så er bøyningen kontrollert (node skolen/tegn/spansk-test.js).  
F.es.gerundio("leer") -> "leyendo"          F.es.participio("ver") -> "visto"          F.es.betyr("hablar") -> "snakke"  
F.es.PRON[i] / F.es.HVEM[i]                 "él, ella, usted" / "han, hun"  
F.es.skjema("tener", "presente", { skjul: [2] })   bøyningen som tabell. { nb: false } uten norsk  
F.es.tall(21) -> "veintiuno"   F.es.tall(21, "m") -> "veintiún" (foran et ord i hankjønn)   F.es.tall(21, "f") -> "veintiuna"  
F.es.klokka(7, 45) -> "Son las ocho menos cuarto"  
F.es.flertall("la canción") -> "las canciones"      F.es.artikkel("el agua") -> "f" / "m"  
GLOSER. En liste med ord: [spansk, norsk, "Setning med [ordet] i klammer.", "Setningen på norsk.", emoji]. De to siste kan mangle.  
Flere riktige skilles med |, den vanligste først: ["el ordenador|la computadora", "datamaskin|pc", "Mi [ordenador] es nuevo.", "Datamaskinen min er ny."]  
const G = [ … minst 20 ord … ];  
oppgave: (n, r) => F.es.gloser(G, n, r)   lager oppgaver på de fem gradene (velge, pare, lytte, skrive, fylle inn, bygge setninger)  
rask: (r, n) => F.es.raskGlose(G, r, n)   til hurtigtreningen  
F.es.glosebord(G, 0, 8)                   ordene 0 til 8 som tabell, til forklaringen og boka  
Ordene man bommer på, kommer oftere igjen (GLOSEVEKT i js/app.js).  
BØYNING. F.es.boying(["hablar", "comer"], "presente", n, r)  -> en oppgave: velge, pare, finne personen, skrive  
Oppgavetypen snakk: høre, si høyt, ta opp seg selv og sammenlikne. Den teller når man har krysset av for det man skal høre etter.  
{ type: "snakk", sp: "Hør, og si det høyt.", svar: "Me llamo Ana.", betyr: "Jeg heter Ana.", sjekk: ["Dobbel l høres ut som j"], losning: "…" }  
skjul: true    viser ikke teksten før man trykker «Vis et eksempel» (når man skal si noe eget)  
Ferdigheter som bare har snakk, må ha uprovd: true.
- funksjoner: `F.es` (se forklaringen øverst i filen)

## stoff

- `partikler` Partiklene i fast stoff, væske og gass: fast (fast stoff), vaske (væske), gass (gass)
- `faser` Faseovergangene: fast (fast stoff), vaske (væske), gass (gass), smelte (smelter), storkne (størkner (fryser)), fordampe (fordamper), kondensere (kondenserer), sublimere (sublimerer), deponere (avsettes (blir rim))
- `losning` Salt løses i vann: krystall (saltkrystall), vann (vannmolekyl), natriumion (natriumion), kloridion (kloridion), losning (saltløsning), salt (salt som ikke er løst)
- `rentstoff` Grunnstoff, kjemisk forbindelse og blanding: grunnstoff (grunnstoff), forbindelse (kjemisk forbindelse), blanding (blanding)
- `blanding` Homogene og heterogene blandinger: losning (saft og vann), olje (olje og vann), grus (sand og stein i vann)
- `filtrering` Filtrering: blanding (sand og vann), glasstav (glasstav), filterpapir (filterpapir), rest (rest), trakt (trakt), filtrat (filtrat), stativ (stativ)
- `inndamping` Inndamping av saltvann: vanndamp (vanndamp), losning (saltvann), salt (saltkrystaller), skaal (porselensskål), trefot (trefot med netting), brenner (gassbrenner)
- `destillasjon` Destillasjon: termometer (termometer), kolbe (rundkolbe med blanding), kjoler (kjøler), ut (kjølevann ut), inn (kjølevann inn), destillat (destillat), varme (varmekilde)
- `kromatografi` Papirkromatografi: papir (filterpapir), front (væskefronten), farger (fargestoffene), start (startstrek), vaske (løpevæske), beger (begerglass)
- `magnetskille` Skille jern fra sand med magnet: magnet (magnet), jern (jernspon), sand (sand), blanding (blanding)
- `faremerker` De ni faremerkene: eksplosjonsfarlig (eksplosjonsfarlig), brannfarlig (brannfarlig), oksiderende (oksiderende), gass (gass under trykk), etsende (etsende), giftig (akutt giftig), helsefare (helsefare), kronisk (kronisk helsefare), miljofare (miljøfare)
- `avlesing` Slik leser du av en målesylinder: skala (skala), menisk (menisken), riktig (riktig), hoyt (for høyt oppe), lavt (for lavt nede)
- `vekt` To slags vekter: digital (digital vekt), display (display), skaalvekt (skålvekt), lodd (lodd), skaal (skål)
- `verneutstyr` Verneutstyr på laben: briller (vernebriller), haar (hår satt opp), frakk (labfrakk), hansker (hansker), lufting (avtrekk)
- `brannslukking` Utstyr og hjelp når det brenner: varsler (røykvarsler), apparat (slokkeapparat), teppe (brannteppe), lokk (lokk på kjelen), slange (brannslange), ring (ring 110)
- `branntrekant` Branntrekanten: varme (varme), oksygen (oksygen), brensel (brennbart stoff), flamme (brann)
- `forbrenning` Et stearinlys brenner: oksygen (oksygen inn), co2 (karbondioksid ut), vann (vanndamp ut), flamme (flamme), veke (veke), smelte (smeltet stearin), stearin (stearin)
- `fyrstikk` Fyrstikken: flamme (flamme), hode (fyrstikkhode), stikke (trepinne), kull (forkullet tre), rive (riveflate), eske (eske)
- `rust` Når ruster en spiker?: begge (vann og luft: ruster), kokt (bare vann: ruster ikke), tort (bare luft: ruster ikke), rust (rust), olje (olje), torke (tørke- middel), propp (propp)
- `gjaer` Gjær lager karbondioksid: ballong (ballong), gass (karbondioksid), blanding (gjær, sukker og lunkent vann), celle (gjærcelle), knopp (ny gjærcelle), sukker (sukker)
- `bakepulver` Natron og eddik: eddik (eddik), natron (natron), skum (skum), gass (karbondioksid)
- `massebevaring` Massen er den samme før og etter: for (før), etter (etter), lokk (tett lokk), tablett (brusetablett), gass (gass (CO₂))
- `phskala` pH-skalaen: sitron (sitron), kaffe (kaffe), vann (rent vann), natron (natron), salmiakk (salmiakk), cola (cola), melk (melk), sape (såpe), avlop (avløpsåpner), sur (surt (syre)), basisk (basisk (base))
- `syrebase` Sure og basiske stoffer i hverdagen: sitron (sitron), eddik (eddik), tomat (tomat), cola (cola), sape (såpe), natron (natron), salmiakk (salmiakk), avlop (avløpsåpner), syrer (syrer), baser (baser)
- `flammeprover` Flammeprøver: li (litium), na (natrium), k (kalium), ca (kalsium), cu (kobber), ba (barium)
- `gassprover` Slik påviser vi tre gasser: hydrogen (hydrogen), smell (smell!), oksygen (oksygen), pinne (glødende pinne tar fyr), karbondioksid (karbondioksid), kalkvann (kalkvann blir hvitt)
- `tetthet` Stoffer med ulik massetetthet: rodsprit (rødsprit 0,81 g/cm³), olje (matolje 0,92 g/cm³), vann (vann 1 g/cm³), sape (oppvaskmiddel 1,05 g/cm³), honning (honning 1,42 g/cm³), kork (kork), isbit (plastkloss), drue (drue), mutter (mutter av stål)
- `atomdeler` Delene i et atom: kjerne (atomkjernen), proton (proton), noytron (nøytron), elektron (elektron), skall (elektronskall)
- `isotoper` Isotopene av hydrogen: h1 (hydrogen-1), h2 (hydrogen-2 (deuterium)), h3 (hydrogen-3 (tritium)), proton (proton), noytron (nøytroner)
- `atomnotasjon` Slik skrives et atom: massetall (massetall), atomnummer (atomnummer), symbol (atomsymbol), kjernen (kjernen)
- `modeller` Atommodeller gjennom historien: dalton (kulemodellen Dalton, ca. 1803), thomson (rosinbollen Thomson, 1904), rutherford (kjernemodellen Rutherford, 1911), bohr (skallmodellen Bohr, 1913), sky (elektronskyen ca. 1926)
- `periodesystemet` Periodesystemet: H (H), He (He), Li (Li), Be (Be), B (B), C (C), N (N), O (O), F (F), Ne (Ne), Na (Na), Mg (Mg), Al (Al), Si (Si), P (P), S (S), Cl (Cl), Ar (Ar), K (K), Ca (Ca), Sc (Sc), Ti (Ti), V (V), Cr (Cr), Mn (Mn), Fe (Fe), Co (Co), Ni (Ni), Cu (Cu), Zn (Zn), Ga (Ga), Ge (Ge), As (As), Se (Se), Br (Br), Kr (Kr), Rb (Rb), Sr (Sr), Y (Y), Zr (Zr), Nb (Nb), Mo (Mo), Tc (Tc), Ru (Ru), Rh (Rh), Pd (Pd), Ag (Ag), Cd (Cd), In (In), Sn (Sn), Sb (Sb), Te (Te), I (I), Xe (Xe), Cs (Cs), Ba (Ba), La (La), Ce (Ce), Pr (Pr), Nd (Nd), Pm (Pm), Sm (Sm), Eu (Eu), Gd (Gd), Tb (Tb), Dy (Dy), Ho (Ho), Er (Er), Tm (Tm), Yb (Yb), Lu (Lu), Hf (Hf), Ta (Ta), W (W), Re (Re), Os (Os), Ir (Ir), Pt (Pt), Au (Au), Hg (Hg), Tl (Tl), Pb (Pb), Bi (Bi), Po (Po), At (At), Rn (Rn), Fr (Fr), Ra (Ra), Ac (Ac), Th (Th), Pa (Pa), U (U), Np (Np), Pu (Pu), Am (Am), Cm (Cm), Bk (Bk), Cf (Cf), Es (Es), Fm (Fm), Md (Md), No (No), Lr (Lr), Rf (Rf), Db (Db), Sg (Sg), Bh (Bh), Hs (Hs), Mt (Mt), Ds (Ds), Rg (Rg), Cn (Cn), Nh (Nh), Fl (Fl), Mc (Mc), Lv (Lv), Ts (Ts), Og (Og)
- `grunnstoffrute` En rute i periodesystemet: nummer (atomnummer), symbol (symbol), navnet (navn), masse (atommasse)
- `periodedeler` Slik er periodesystemet bygd opp: gruppe (en gruppe), periode (en periode), metaller (metaller), ikke (ikke-metaller), halv (halvmetaller)
- `ion` Natrium gir et elektron til klor: na (natriumatom), cl (kloratom), e (elektronet flytter), naion (natriumion, Na⁺), clion (kloridion, Cl⁻)
- `saltgitter` Ionegitteret i vanlig salt: salt (saltkorn), na (natriumion, Na⁺), cl (kloridion, Cl⁻), binding (ionebinding)
- `metallbinding` Slik henger et metall sammen: ting (kobbertråd), ion (positivt metallion), e (fritt elektron)
- `kovalent` Atomer deler elektroner: h2 (hydrogen, H₂), vann (vann, H₂O), par (felles elektronpar), ledig (elektronpar som ikke er delt)
- `materialer` Materialer: tre (tre), metall (metall), plast (plast), glass (glass), ull (ull), stein (stein)
- `materialer2` Flere materialer: papir (papir), gummi (gummi), bomull (bomull), kork (kork), laer (lær), keramikk (keramikk)
- `flytsynk` Flyter eller synker: badeand (badeand), korkpropp (kork), trepinne (trepinne), eple (eple), stein (stein), spiker (spiker), glasskule (glasskule), nokkel (nøkkel)
- `magnettest` Hva trekker en magnet på?: magnet (magnet), spiker (spiker), binders (binders), nokkel (messingnøkkel), kobbertrad (kobbertråd), trepinne (trepinne), viskelaer (viskelær)
- `stromtest` Hva leder strøm?: batteri (batteri), paere (lyspære), ledning (ledning), spiker (spiker: leder strøm), trepinne (trepinne: leder ikke strøm)
- `egenskaper` Egenskaper til materialer: flyte (flyter eller synker), magnetisk (magnetisk), leder (leder strøm), gjennomsiktig (gjennomsiktig)
- `kildesortering` Kildesortering: mat (matavfall), papir (papp og papir), plast (plast- emballasje), glass (glass og metall), rest (restavfall), farlig (farlig avfall), tekstil (tekstiler), pant (pant)
- `plast` Livsløpet til plast: olje (råolje), korn (plastkorn), ting (ting av plast), sorter (kildesortering), gjenvinn (gjenvinning), brenn (forbrenning), hav (plast i havet), mikro (mikroplast)
- `glassutstyr` Utstyr på laboratoriet: begerglass (begerglass), erlenmeyerkolbe (erlenmeyer- kolbe), malesylinder (målesylinder), reagensror (reagensrør), trakt (trakt), bunsenbrenner (gassbrenner), digel (digel), rundkolbe (rundkolbe)
- `labutstyr` Mer utstyr på laboratoriet: malekolbe (målekolbe), skilletrakt (skilletrakt), sprutflaske (sprutflaske), stativ (stativ), morter (morter), petriskal (petriskål), trefot (trefot), digeltang (digeltang)
- modell `partikkelsim` Partiklene i vann ved ulike temperaturer. Stilles: t = Temperatur -100–200 °C. Tall: temperatur, fase, kelvin. Kan spilles av
- modell `oppvarming` Oppvarming av is til vann og vanndamp. Stilles: q = Tilført varme 0–100 %. Tall: temperatur, varme, del. Kan spilles av
- modell `indikator` Indikatorer skifter farge med pH. Stilles: ph = pH 0–14, ind = Indikator rodkal/btb/fenol/universal. Tall: ph
- modell `materialtest` Undersøk ting: vann, magnet og strøm. Stilles: test = Prøv med vann/magnet/strom, ting = Ting spiker/binders/nokkel/kobbertrad/grafitt/trepinne/korkpropp/badeand/glasskule/stein/viskelaer. Tall: flyter, magnetisk, leder
- funksjoner: `F.grunnstoffer`, `F.utstyr`, `F.partikkelboks`, `F.fare`, `F.avles`, `F.digitalvekt`, `F.hverdagsstoff`, `F.indikator`, `F.flammeprove`, `F.atom`, `F.kjerne`, `F.periodesystem`, `F.grunnstoff`, `F.materiale`, `F.ting`, `F.dunk` (se forklaringen øverst i filen)

## tro
Stjernereisen: religion, livssyn, filosofi og etikk (KRLE 1.–10. trinn, religion og etikk på VG3).  
Slik er det tegnet, og slik skal det brukes:  
- Muhammed er aldri tegnet, heller ikke som skygge eller silhuett. «muhammedsteder» viser bare steder.  
- Noa, Moses, Abraham og Daniel er også profeter i islam. De fortellingene vises med steder, dyr og ting, uten personen selv.  
- Jesus vises bare i kristen sammenheng: som barn i krybben (også i rute 1 av «jesuliv») og på krusifiks, ikoner og alterbilder. Resten av «jesuliv» og «paske» viser  
steder og ting. Bildene med Jesus skal ikke brukes i oppgaver om islam, der han også er profet.  
- Bønn vises med enkle figurer uten ansikt. Skrift i Toraen, Koranen og på Kaba er et mønster, ikke ekte ord.  
- Klær, mat og skikker varierer mye innenfor hver religion. Skriv «mange» og «noen», ikke «alle».  
Funksjoner (alle unntatt F.symbol tar også valgene til F.bilde: navn, lys, utforsk, spor …):  
F.symbol("islam")            ett symbol. Navnene står i F.symbol.navn: kristendom ortodoks islam jodedom menora hinduisme buddhisme lotus  
sikhisme humanisme samisk bahai jainisme taoisme shinto norron. { b: bredde, flate: "#fff" (farge bak), alt: "tekst" }  
F.rute("moses", "tavler")    én rute fra et bilde med flere ruter (uten navn og nummer). Rutene heter det samme som delene i bildet.  
Gjelder jesuliv paske skapelsen moses samaritan bortkomne bonn muhammedsteder barmitsva siddharta turban etikk  
familier helligeboker mat musikk kunst. F.bilde("moses", { nr: false }) tar bort tallene, så rekkefølgen kan gjettes.  
F.filosof("sokrates")        ett portrett: sokrates platon aristoteles hypatia konfucius kant mill naess (F.filosof.navn). Portrettene er  
tegnet fritt. Ingen vet hvordan Hypatia og Konfucius så ut.  
F.hoytidshjul({ mnd: 4.5 })  årshjulet «kalender». mnd (1 til 12,99) setter en rød pil: 4.5 er midt i april. Datoene er det vanlige tidspunktet.  
F.bilde("hanukka", { antall: 3 })      0–8 tente lys (pluss hjelpelyset). Uten antall er alle tent.  
F.bilde("adventsstake", { antall: 2 }) 0–4 tente lys.
- `symboler` Symboler i religioner og livssyn: kristendom (kristendom), jodedom (jødedom), islam (islam), hinduisme (hinduisme), buddhisme (buddhisme), sikhisme (sikhisme), humanisme (humanisme), samisk (samisk religion), bahai (bahá'í), jainisme (jainisme), taoisme (taoisme), shinto (shinto)
- `hinduguder` Tre av gudene i hinduismen: ganesha (Ganesha), lakshmi (Lakshmi), krishna (Krishna)
- `kirke` Inne i en kirke: alter (alteret), alterbilde (alterbildet), altering (alterringen), dopefont (døpefonten), prekestol (prekestolen), orgel (orgelet), benker (benkene), midtgang (midtgangen), vindu (vinduene)
- `kirkeute` En kirke utenfra: taarn (tårnet), spir (spiret), kors (korset), klokker (kirkeklokkene), skip (kirkeskipet), kor (koret), port (inngangen), grav (kirkegården)
- `stavkirke` En stavkirke: drage (dragehodene), takrytter (takrytteren), kors (korset), tak (bratte tak med trespon), kor (koret), apsis (apsis), portal (portalen), sval (svalgangen)
- `katolsk` Inne i en katolsk kirke: krusifiks (krusifikset), alter (alteret), tabernakel (tabernakelet), lampe (det evige lyset), skriftestol (skriftestolen), maria (Maria-statuen), lys (lysene), vievann (vievannet)
- `ortodoks` Ikonostasen i en ortodoks kirke: ikonostase (ikonostasen), kors (korset), nattverd (den siste nattverden), dorer (kongedørene), maria (Maria-ikonet), kristus (Kristus-ikonet), sidedor (sidedør med erkeengel), lys (lysene)
- `moske` Inne i en moské: kuppel (kuppelen), mihrab (mihrab), minbar (minbar), imam (imamen), teppe (bønneteppet), vask (vaskeplassen), koran (Koranen), tider (bønnetidene)
- `moskeute` En moské utenfra: kuppel (kuppelen), minaret (minareten), halvmane (månesigden), svalgang (buegangen), inngang (inngangen), fontene (vannet)
- `synagoge` Inne i en synagoge: lys (det evige lyset), skap (toraskapet), forheng (forhenget), menora (menoraen), bima (bimaen), tora (torarullen), benker (benkene), galleri (galleriet)
- `hindutempel` Inne i et hindutempel (mandir): helligdom (helligdommen), murti (gudebildet (murti)), klokke (klokken), prest (presten), aarti (arti-lampen), gaver (gavene), kolam (mønster på gulvet)
- `buddhisttempel` Et buddhistisk tempel: stupa (stupaen), flagg (bønneflagg), buddha (Buddha-figuren), lotus (lotusblomster), royk (røkelse), lys (levende lys), munk (munk som mediterer)
- `gurdwara` Inne i en gurdwara: chandoa (baldakinen), khanda (khandaen), bok (Guru Granth Sahib), chaur (viften (chaur)), leser (granthien), rumala (rumala), gulv (alle sitter på gulvet), musikk (musikere)
- `julekrybbe` Julekrybben: stjerne (stjernen), engel (engelen), stall (stallen), barn (Jesusbarnet), maria (Maria), josef (Josef), dyr (dyrene), gjetere (gjeterne), vise (de vise mennene)
- `adventsstake` Adventsstaken: lys1 (første søndag), lys2 (andre søndag), lys3 (tredje søndag), lys4 (fjerde søndag), stake (staken)
- `jesuliv` Livet til Jesus slik Bibelen forteller det: fodsel (fødselen), dap (dåpen), disipler (disiplene), brod (brød og fisk), maltid (det siste måltidet), kors (korset), oppstandelse (oppstandelsen)
- `paske` Påsken: palme (palmesøndag), skjaer (skjærtorsdag), lang (langfredag), dag (påskedag)
- `pinse` Pinse: Den hellige ånd: due (duen), flammer (ildtunger), vind (vinden), disipler (disiplene)
- `dap` Dåp i kirken: font (døpefonten), vann (vannet), kjole (dåpskjolen), prest (presten), fadder (faddere og familie), lys (dåpslyset)
- `konfirmasjon` Konfirmasjon i kirken: kappe (hvit kappe), prest (presten), familie (familien), kors (korset), blomst (blomster)
- `nattverd` Nattverd: kalk (kalken med vin), oblat (oblatene), brod (brødet), druer (druene), duk (alterduken)
- `skapelsen` Skapelsen i sju dager: d1 (lys og mørke), d2 (himmel og hav), d3 (jord og planter), d4 (sol, måne og stjerner), d5 (fisk og fugl), d6 (dyr og mennesker), d7 (hvile)
- `noa` Noas ark: ark (arken), regnbue (regnbuen), due (duen), par (to av hvert dyr), fjell (fjellet)
- `moses` Moses: siv (sivkurven), busk (den brennende busken), havet (havet deler seg), tavler (steintavlene)
- `abraham` Abraham: felles stamfar: stjerner (stjernene), jode (jødedom), krist (kristendom), islam (islam), stamme (Abraham (Ibrahim)), telt (teltene)
- `daniel` Løvehulen: aapning (åpningen), konge (kongen), lys (lyset), lover (løvene), pledd (plassen til Daniel)
- `samaritan` Den barmhjertige samaritan: overfalt (overfalt), forbi (to går forbi), hjelp (samaritanen hjelper), herberge (på herberget)
- `bortkomne` Den bortkomne sønnen: drar (han drar), sloser (pengene tar slutt), griser (sulten hos grisene), hjem (hjem igjen)
- `id` Id: fest etter ramadan: mat (god mat), kaker (søte kaker), klaer (finklær), gave (gaver), lykt (lykter)
- `ramadan` Ramadan: fastemåneden: dag (om dagen: faste), natt (etter solnedgang), dadler (dadler og vann), suppe (varm mat), koran (Koranen), lykt (lykt)
- `hajj` Hajj: pilegrimsferden: kaba (Kaba i Mekka), mina (Mina), muz (Muzdalifa), arafat (Arafat), klaer (pilegrimer), tid (reisen)
- `bonn` Bønnen i islam: loft (hendene løftes), staa (man står), boye (man bøyer seg), kne (pannen mot gulvet), sitte (man sitter), fred (hodet til siden)
- `femsoyler` Islams fem søyler: tro (trosbekjennelsen), bonn (bønnen), almisse (almissen), faste (fasten), ferd (pilegrimsferden)
- `muhammedsteder` Steder i fortellingen om Muhammed: mekka (Mekka), hira (hulen Hira), reisen (reisen til Medina), medina (moskeen i Medina)
- `sabbat` Sabbat hjemme: lys (sabbatslysene), vin (vinen), brod (brødene), stjerner (tre stjerner), familie (familien)
- `hanukka` Hanukka: lys (åtte lys), tjener (tjenerlyset), stake (hanukkiaen), snurre (dreidel), boller (mat stekt i olje)
- `pesach` Sedertallerkenen: bein (beinet), egg (egget), maror (pepperrot), karpas (persille), charoset (eplemos), salat (bitter salat), matse (usyret brød), vin (vinen)
- `barmitsva` Bar mitsva og bat mitsva: bar (bar mitsva), bat (bat mitsva)
- `diwali` Diwali: lysfesten: diya (diyaer), rangoli (rangoli), girlander (girlandere), stjerneskudd (stjerneskudd), fyr (fyrverkeri)
- `holi` Holi: fargefesten: pulver (fargepulver), vann (fargevann), folk (alle er med), skaal (skåler med farger), baal (bålet)
- `puja` Puja ved husalteret: gud (gudebilder), lys (lampen), royk (røkelse), klokke (klokken), gaver (blomster og frukt), tikka (rødt merke)
- `samsara` Samsara: livets kretsløp: fodsel (fødsel), barn (barndom), voksen (voksen), alder (alderdom), dod (død), ny (gjenfødsel), fri (frigjøring)
- `siddharta` Siddharta blir Buddha: fodt (prinsen blir født), palass (i palasset), syn (de fire synene), drar (han drar), tre (under treet), laere (han underviser)
- `vesak` Vesak: lykter (lykter), baby (den lille Buddha), vann (vann), blomster (blomster), maane (fullmånen), folk (gode gjerninger)
- `attedeltevei` Den åttedelte veien: syn (rett forståelse), tanke (rett tanke), tale (rett tale), handling (rett handling), levevei (rett levevei), anstrengelse (rett anstrengelse), oppmerksom (rett opp- merksomhet), konsentrasjon (rett kon- sentrasjon)
- `buddhistmunk` Buddhistisk munk og nonne: hode (barbert hode), kappe (kappen), skaal (skålen), gave (gaven), nonne (nonnen), munk (enkelt liv)
- `vaisakhi` Vaisakhi: fem (de fem), flagg (Nishan Sahib), vogn (Guru Granth Sahib), toget (opptoget), vei (rene gater)
- `turban` Turbanen: haar (håret), start (rundt hodet), ferdig (ferdig turban), kvinne (kvinner), barn (barn), fem (de fem K-ene)
- `langar` Langar: alle spiser sammen: server (frivillige), mat (vegetarmat), gulv (alle sitter likt), gratis (gratis for alle)
- `humankonfirmasjon` Humanistisk konfirmasjon: tale (talerstolen), ungdom (konfirmantene), klaer (finklær), bevis (kursbeviset), musikk (musikk)
- `navnefest` Navnefest: barnet (barnet), foreldre (foreldrene), tale (en som taler), gjester (gjester), lys (lys og blomster)
- `livssyn` De store spørsmålene: himmel (universet), sporsmal (spørsmålene), menneske (mennesket), jord (jorda)
- `runebomme` Samisk tromme (runebomme): skinn (trommeskinnet), sol (sola), rein (reinsdyr), mennesker (mennesker og hjelpere), hammer (hammeren), viser (viseren), ramme (rammen)
- `sieidi` Sieidi: et hellig sted: stein (sieidien), offer (gaver), vann (vannet), fjell (hellig fjell), vern (vis respekt)
- `norron` Norrøn mytologi: tre (Yggdrasil), aasgard (Åsgard), midgard (Midgard), nidhogg (Nidhogg), odin (Odin), froya (Frøya), tor (Tor)
- `gresk` Greske guder: zevs (Zevs), lyn (lynet), orn (ørnen), atene (Atene), ugle (uglen), tempel (tempelet)
- `filosof-sokrates` Sokrates
- `filosof-platon` Platon
- `filosof-aristoteles` Aristoteles
- `filosof-hypatia` Hypatia
- `filosof-konfucius` Konfucius
- `filosof-kant` Immanuel Kant
- `filosof-mill` John Stuart Mill
- `filosof-naess` Arne Næss
- `filosofer` Åtte filosofer: sokrates (Sokrates), platon (Platon), aristoteles (Aristoteles), hypatia (Hypatia), konfucius (Konfucius), kant (Kant), mill (Mill), naess (Arne Næss)
- `hule` Platons hulelignelse: fanger (fangene), skygger (skyggene), baerere (de som bærer ting), baal (bålet), fri (en slipper fri), sol (sola)
- `trikk` Trikkeproblemet: vogn (vognen), fem (fem mennesker), en (ett menneske), spak (spaken), deg (hva gjør du?)
- `etikk` Fire måter å tenke etikk på: plikt (pliktetikk), konsekvens (konsekvensetikk), dyd (dydsetikk), naerhet (nærhetsetikk)
- `gyldenregel` Den gylne regel: regel (Vær mot andre som du vil de skal være mot deg), kristendom (kristendom), jodedom (jødedom), islam (islam), hinduisme (hinduisme), buddhisme (buddhisme), sikhisme (sikhisme), humanisme (humanisme)
- `samtale` En god samtale: snakker (en snakker), lytter (de andre lytter), ulike (ulike livssyn), ring (alle får plass), lys (lyset)
- `familier` Familier er forskjellige: morfar (mamma, pappa og barn), mammaer (to mammaer), pappaer (to pappaer), alene (én forelder), storfamilie (mange generasjoner), tohjem (to hjem)
- `menneskerett` Menneskerettighetene: hender (alle mennesker), jord (hele verden), due (fred og frihet), ark (erklæringen)
- `begravelse` Å ta farvel: kiste (kisten), blomster (blomster), lys (lys), sorg (de som sørger), minner (minner)
- `helligeboker` Hellige skrifter: bibelen (Bibelen), koranen (Koranen), toraen (Toraen), vedaene (Vedaene), tripitaka (Tripitaka), guru (Guru Granth Sahib)
- `kalender` Høytider gjennom året: jul (jul), paske (påske), pinse (pinse), pesach (pesach), rosh (rosh hashana), hanukka (hanukka), diwali (diwali), holi (holi), vesak (vesak), vaisakhi (vaisakhi), humanist (humanistdagen), islam (ramadan og id flytter seg)
- `mat` Mat og religion: halal (halal), kosher (kosher), vegetar (vegetarmat), faste (faste)
- `klaer` Klær og tradisjoner: hijab (hijab), kippa (kippa), turban (turban), alba (alba og stola), kofte (kofte)
- `musikk` Musikk i religionene: orgel (orgel), shofar (sjofar), tromme (rammetromme), harmonium (harmonium og tabla), bolle (syngebolle), klokker (bjeller)
- `kunst` Kunst i religionene: mosaikk (mosaikk), ikon (ikon), mandala (mandala), arabesk (arabesk)
- funksjoner: `F.symbol`, `F.rute`, `F.filosof`, `F.hoytidshjul` (se forklaringen øverst i filen)
