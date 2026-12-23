/* ============================================================
   Gitarboka: sanger, melodier, øvelser og slagmønstre

   Tonene er slik de klinger på gitaren (E4 = løs streng 1), og
   vises en oktav høyere på notearket, som alltid for gitar.
     "G3 A3:.5 B3@4:1.5 r C3+E3"   @4 = spill den på streng 4
   opptakt: slag før første taktstrek. akk: én akkord per takt, eller
   «C:2 G7:2» når den skifter inni takten. tekst: én stavelse per
   tone, «_» der stavelsen holdes over flere toner.
   Alle melodiene er falt i det fri (opph sier hvorfor), eller laget
   til boka. Test: taktene skal gå opp, og taben gi samme tone.
   ============================================================ */
const SANGER = (() => {
  const G = typeof GREP !== "undefined" ? GREP : require("./grep.js");
  const EGEN = "Laget til Gitarboka.";

  const LISTE = [
    /* ---------- Sanger og melodier som er falt i det fri ---------- */
    { id: "varme-boller", t: "Varme boller", niv: 1, opph: "Gammel engelsk barnesang («Hot Cross Buns»). Norsk tekst laget til boka.", tempo: 84, toneart: 0, tone: "C",
      noter: "E4 D4 C4:2 | E4 D4 C4:2 | C4:.5 C4:.5 C4:.5 C4:.5 D4:.5 D4:.5 D4:.5 D4:.5 | E4 D4 C4:2", akk: "C C C:2 G7:2 C",
      tekst: "Bol- le- deig, bol- le- deig, vi skal ba- ke sto- re bol- ler! Bol- le- deig!" },
    { id: "lille-lam", t: "Lille lam", niv: 1, opph: "Amerikansk melodi fra 1800-tallet («Mary Had a Little Lamb»). Norsk tekst laget til boka.", tempo: 92, toneart: 0,
      noter: "E4 D4 C4 D4 | E4 E4 E4:2 | D4 D4 D4:2 | E4 G4 G4:2 | E4 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:4", akk: "C C G7 C C C G7 C",
      tekst: "Lam- met mitt er hvitt som snø, hvitt som snø, hvitt som snø! Lam- met mitt er hvitt som snø, og det li- ker klø- ver." },
    { id: "lisa", t: "Lisa gikk til skolen", niv: 1, opph: "Gammel folkemelodi, kjent i mange land.", tempo: 100, toneart: 1,
      noter: "G3 A3 B3 C4 | D4:2 D4:2 | E4 E4 E4 E4 | D4:4 | C4 C4 C4 C4 | B3:2 B3:2 | A3 A3 A3 A3 | G3:4", akk: "G G C G D7 G D7 G" },
    { id: "lille-hans", t: "Lille Hans", niv: 1, opph: "Tysk folkemelodi fra 1800-tallet («Hänschen klein»). Norsk tekst laget til boka.", tempo: 96, toneart: 0,
      noter: "G4 E4 E4:2 | F4 D4 D4:2 | C4 D4 E4 F4 | G4 G4 G4:2 | G4 E4 E4:2 | F4 D4 D4:2 | C4 E4 G4 G4 | C4:4", akk: "C G7 C C C G7 C C",
      tekst: "Hans vil gå helt a- lein ut i ver- den på små bein. Stokk og hatt har han tatt, snart er han hjem- me." },
    { id: "stjerne", t: "Stjerne liten", niv: 1, opph: "Fransk melodi fra 1700-tallet («Ah! vous dirai-je, maman»), den samme som «Twinkle, Twinkle, Little Star». Norsk tekst laget til boka.", tempo: 88, toneart: 1,
      noter: "G3 G3 D4 D4 | E4 E4 D4:2 | C4 C4 B3 B3 | A3 A3 G3:2 | D4 D4 C4 C4 | B3 B3 A3:2 | D4 D4 C4 C4 | B3 B3 A3:2 | G3 G3 D4 D4 | E4 E4 D4:2 | C4 C4 B3 B3 | A3 A3 G3:2",
      akk: "G C:2 G:2 C:2 G:2 D7:2 G:2 G:2 C:2 G:2 D7:2 G:2 C:2 G:2 D7:2 G C:2 G:2 C:2 G:2 D7:2 G:2",
      tekst: "Stjer- ne li- ten, stjer- ne klar, ly- ser der hvor nat- ten var. Høyt på him- mel- bu- en blå kan vi se deg blin- ke nå. Stjer- ne li- ten, stjer- ne klar, ly- ser der hvor nat- ten var." },
    { id: "fader-jakob", t: "Fader Jakob", niv: 1, opph: "Fransk folkesang fra 1700-tallet («Frère Jacques»), med gammel norsk tekst.", tempo: 100, toneart: 1,
      noter: "G3 A3 B3 G3 | G3 A3 B3 G3 | B3 C4 D4:2 | B3 C4 D4:2 | D4:.5 E4:.5 D4:.5 C4:.5 B3 G3 | D4:.5 E4:.5 D4:.5 C4:.5 B3 G3 | G3 D3 G3:2 | G3 D3 G3:2", akk: "G G G G G G G G",
      tekst: "Fa- der Ja- kob, fa- der Ja- kob, so- ver du? So- ver du? Hø- rer du ei klok- ken? Hø- rer du ei klok- ken? Bim, bam, bom. Bim, bam, bom." },
    { id: "ode", t: "Ode til gleden", niv: 1, opph: "Ludwig van Beethoven, fra den niende symfonien (1824).", tempo: 100, toneart: 0,
      noter: "E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:.5 D4:2 | E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2", akk: "C G7 C G7 C G7 C G7:2 C:2" },
    { id: "clair", t: "I månens skinn", niv: 2, opph: "Fransk folkesang fra 1700-tallet («Au clair de la lune»).", tempo: 100, toneart: 0,
      noter: "C4 C4 C4 D4 | E4:2 D4:2 | C4 E4 D4 D4 | C4:4 | C4 C4 C4 D4 | E4:2 D4:2 | C4 E4 D4 D4 | C4:4 | D4 D4 D4 D4 | A3:2 A3:2 | D4 C4 B3 A3 | G3:4 | C4 C4 C4 D4 | E4:2 D4:2 | C4 E4 D4 D4 | C4:4",
      akk: "C C:2 G:2 C:2 G:2 C C C:2 G:2 C:2 G:2 C G Am D7 G C C:2 G:2 C:2 G:2 C" },
    { id: "jingle", t: "Jingle Bells", niv: 2, opph: "James Lord Pierpont (1857), med hans egen engelske tekst.", tempo: 120, toneart: 0,
      noter: "E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:.5 | E4:4 | F4 F4 F4:1.5 F4:.5 | F4 E4 E4 E4:.5 E4:.5 | E4 D4 D4 E4 | D4:2 G4:2 | E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:.5 | E4:4 | F4 F4 F4:1.5 F4:.5 | F4 E4 E4 E4:.5 E4:.5 | G4 G4 F4 D4 | C4:4",
      akk: "C C C C F C D7 G7 C C C C F C G7 C",
      tekst: "Jin- gle bells, jin- gle bells, jin- gle all the way! Oh, what fun it is to ride in a one‑ horse o- pen sleigh, hey! Jin- gle bells, jin- gle bells, jin- gle all the way! Oh, what fun it is to ride in a one‑ horse o- pen sleigh!" },
    { id: "enebaer", t: "Så går vi rundt om en enebærbusk", niv: 2, opph: "Folkesang som er brukt på juletrefester i mer enn hundre år.", tempo: 116, toneart: 1,
      noter: "D4 D4:.5 E4:.5 D4 D4:.5 E4:.5 | D4 D4:.5 C4:.5 B3 r | C4 C4:.5 B3:.5 A3 r | D4 D4:.5 C4:.5 B3 r | D4 D4:.5 E4:.5 D4 D4:.5 E4:.5 | D4 D4:.5 C4:.5 B3 r | C4 A3 D4 F#3 | A3:2 G3:2",
      akk: "G G D7 G G G D7 D7:2 G:2",
      tekst: "Så går vi rundt om en e- ne- bær- busk, e- ne- bær- busk, e- ne- bær- busk. Så går vi rundt om en e- ne- bær- busk tid- lig man- dag mor- gen." },
    { id: "row", t: "Ro, ro, ro en båt", niv: 1, opph: "Amerikansk kanon fra 1852 («Row, Row, Row Your Boat»). Norsk tekst laget til boka.", tempo: 84, takt: "6/8", toneart: 1,
      noter: "G3:1.5 G3:1.5 | G3 A3:.5 B3:1.5 | B3 A3:.5 B3 C4:.5 | D4:3 | G4:.5 G4:.5 G4:.5 D4:.5 D4:.5 D4:.5 | B3:.5 B3:.5 B3:.5 G3:.5 G3:.5 G3:.5 | D4 C4:.5 B3 A3:.5 | G3:3", akk: "G G G G G G G G",
      tekst: "Ro, ro, ro en båt sak- te ned en å. Plas- ke- ti, plas- ke- ti, plas- ke- ti, plas- ke- ti! Him- me- len er blå." },
    { id: "london", t: "London Bridge", niv: 2, opph: "Engelsk barnesang fra 1700-tallet, med gammel engelsk tekst.", tempo: 104, toneart: 0,
      noter: "G4:1.5 A4:.5 G4 F4 | E4 F4 G4:2 | D4 E4 F4:2 | E4 F4 G4:2 | G4:1.5 A4:.5 G4 F4 | E4 F4 G4:2 | D4:2 G4:2 | E4 C4:3", akk: "C C G7 C C C G7 C",
      tekst: "Lon- don Bridge is fall- ing down, fall- ing down, fall- ing down. Lon- don Bridge is fall- ing down, my fair la- dy." },
    { id: "noa", t: "Gubben Noa", niv: 2, opph: "Carl Michael Bellman (1700-tallet). Melodien er den samme som i «Bjørnen sover».", tempo: 100, toneart: 0,
      noter: "C4 C4 C4 E4 | D4 D4 D4 F4 | E4 E4 D4 D4 | C4:4 | E4 E4 E4 E4 | G4:2 F4:2 | D4 D4 D4 D4 | F4:2 E4:2 | C4 C4 C4 E4 | D4 D4 D4 F4 | E4 E4 D4 D4 | C4:4", akk: "C G7 C:2 G7:2 C C C:2 G7:2 G7 G7:2 C:2 C G7 C:2 G7:2 C" },
    { id: "bonden", t: "Bonden og dyrene", niv: 2, opph: "Melodien er den gamle folkesangen «Old MacDonald». Norsk tekst laget til boka.", tempo: 108, toneart: 1,
      noter: "G3 G3 G3 D3 | E3 E3 D3:2 | B3 B3 A3 A3 | G3:3 D3 | G3 G3 G3 D3 | E3 E3 D3:2 | B3 B3 A3 A3 | G3:3 D3:.5 D3:.5 | G3 G3 G3 D3:.5 D3:.5 | G3 G3 G3:2 | G3:.5 G3:.5 G3 G3:.5 G3:.5 G3 | G3:.5 G3:.5 G3:.5 G3:.5 G3 G3 | G3 G3 G3 D3 | E3 E3 D3:2 | B3 B3 A3 A3 | G3:4",
      akk: "G C:2 G:2 G:2 D7:2 G G C:2 G:2 G:2 D7:2 G G G G G G C:2 G:2 G:2 D7:2 G",
      tekst: "Bon- den vår har man- ge dyr, hei og hopp og hå! Og inn i fjø- set står ei ku, hei og hopp og hå! Med et mø, mø her og et mø, mø der. Her et mø, der et mø, o- ver- alt et mø, mø! Bon- den vår har man- ge dyr, hei og hopp og hå!" },
    { id: "bursdag", t: "Happy Birthday", niv: 2, opph: "Mildred J. Hill (død 1916) og Patty Hill (død 1946). Falt i det fri i 2017.", tempo: 96, takt: "3/4", opptakt: 1, toneart: 1,
      noter: "D3:.5 D3:.5 | E3 D3 G3 | F#3:2 D3:.5 D3:.5 | E3 D3 A3 | G3:2 D3:.5 D3:.5 | D4 B3 G3 | F#3 E3 C4:.5 C4:.5 | B3 G3 A3 | G3:2", akk: "G D7 D7 G G C G:2 D7:1 G:2", monster: "vals",
      tekst: "Hap- py birth- day to you, hap- py birth- day to you, hap- py birth- day, kjæ- re venn, hap- py birth- day to you!" },
    { id: "saints", t: "When the Saints", niv: 2, opph: "Amerikansk spiritual, tradisjonell tekst og melodi.", tempo: 116, opptakt: 3, toneart: 1,
      noter: "G3 B3 C4 | D4:4 | r G3 B3 C4 | D4:4 | r G3 B3 C4 | D4:2 B3:2 | G3:2 B3:2 | A3:4 | r B3 B3 A3 | G3:4 | B3:2 D4:2 | D4 C4:3 | r:2 B3 C4 | D4:2 B3:2 | G3:2 A3:2 | G3:4",
      akk: "G G G G G G D7 D7 G G7 C C G G:2 D7:2 G", monster: "ned-ned-opp",
      tekst: "Oh, when the saints go march- ing in, oh, when the saints go march- ing in, I want to be in that num- ber, when the saints go march- ing in." },
    { id: "amazing", t: "Amazing Grace", niv: 3, opph: "Tekst av John Newton (1779), melodien «New Britain» er fra 1829.", tempo: 84, takt: "3/4", opptakt: 1, toneart: 1,
      noter: "D3 | G3:2 B3:.5 G3:.5 | B3:2 A3 | G3:2 E3 | D3:2 D3 | G3:2 B3:.5 G3:.5 | B3:2 A3 | D4:3 | D4:2 B3 | D4:1.5 B3:.5 D4:.5 B3:.5 | G3:2 D3 | E3:1.5 G3:.5 G3:.5 E3:.5 | D3:2 D3 | G3:2 B3:.5 G3:.5 | B3:2 A3 | G3:3 | G3:2",
      akk: "G G C G G G D D7 G G C G G D7 G G:2", monster: "vals",
      tekst: "A- ma- zing _ grace, how sweet the sound that saved a _ wretch like me. _ I once _ was _ lost, but now _ am _ found, was blind, but _ now I see. _" },
    { id: "glade-jul", t: "Glade jul", niv: 3, opph: "Franz Xaver Gruber (1818). Teksten er av B.S. Ingemann (død 1862).", tempo: 66, takt: "6/8", toneart: 0,
      noter: "G3:.75 A3:.25 G3:.5 E3:1.5 | G3:.75 A3:.25 G3:.5 E3:1.5 | D4 D4:.5 B3 B3:.5 | C4 C4:.5 G3:1.5 | A3 A3:.5 C4:.75 B3:.25 A3:.5 | G3:.75 A3:.25 G3:.5 E3:1.5 | A3 A3:.5 C4:.75 B3:.25 A3:.5 | G3:.75 A3:.25 G3:.5 E3:1.5 | D4:.5 D4:.5 D4:.5 F4:.75 D4:.25 B3:.5 | C4:1.5 E4:1.5 | C4:.75 G3:.25 E3:.5 G3:.75 F3:.25 D3:.5 | C3:3",
      akk: "C C G7 C F C F C G7 C C:1.5 G7:1.5 C", monster: "seks-atte",
      tekst: "Gla- _ de jul, hel- li- ge jul! Eng- ler da- ler ned i skjul. Hit de fly- ver med pa- ra- dis- grønt, hvor de ser hva for Gud _ er skjønt. Lønn- lig i- blant oss de går, _ lønn- lig i- blant oss de går." },
    { id: "tannen", t: "O Tannenbaum", niv: 3, opph: "Gammel tysk folkemelodi, brukt som julesang siden 1824.", tempo: 92, takt: "3/4", opptakt: 1, toneart: 1,
      noter: "D3 | G3:.75 G3:.25 G3 A3 | B3:.75 B3:.25 B3:1.5 B3:.5 | A3:.5 B3:.5 C4 F#3 | A3 G3 D3 | G3:.75 G3:.25 G3 A3 | B3:.75 B3:.25 B3:1.5 B3:.5 | A3:.5 B3:.5 C4 F#3 | A3 G3 r:.5 D4:.5 | D4:.5 B3:.5 E4:1.5 D4:.5 | D4:.75 C4:.25 C4:1.5 C4:.5 | C4:.5 A3:.5 D4:1.5 C4:.5 | C4:.75 B3:.25 B3 D3 | G3:.75 G3:.25 G3 A3 | B3:.75 B3:.25 B3:1.5 B3:.5 | A3:.5 B3:.5 C4 F#3 | A3 G3",
      akk: "G G D7 D7:1 G:2 G G D7 D7:1 G:2 G D7 D7 G G G D7 D7:1 G:1", monster: "vals" },
    { id: "ojul", t: "O jul med din glede", niv: 3, opph: "Tekst av Gustava Kielland (død 1889), gammel melodi.", tempo: 92, opptakt: .5, toneart: 0,
      noter: "C3:.5 | G3 G3:.5 G3:.5 E3 C3:.5 C3:.5 | A3 A3:.5 A3:.5 G3 r:.5 F3:.5 | C4 G3:.5 F3:.5 E3 G3:.5 E3:.5 | D3:2 C3 r:.5 C3:.5 | G3 G3:.5 G3:.5 E3 C3:.5 C3:.5 | A3 A3:.5 A3:.5 G3 r:.5 F3:.5 | C4 G3:.5 F3:.5 E3 G3:.5 E3:.5 | D3:2 C3 r:.5 C4:.5 | B3:.5 B3:.25 C4:.25 D4:.5 B3:.5 G3 C4 | B3:.5 C4:.5 D4:.5 B3:.5 G3 C4 | B3 A3 G3 F3 | E3 D3 C3 E3 | D3:.5 E3:.5 F3:.5 A3:.5 G3 F3:.5 B2:.5 | D3:2 C3 E3 | D3:2 C3:1.5",
      akk: "C F:2 C:2 C G7:2 C:2 C F:2 C:2 C G7:2 C:2 G7:2 C:2 G7:2 C:2 F:2 G7:2 C:2 Am:2 F:2 G7:2 G7:2 C:2 G7:2 C:1.5",
      tekst: "O jul med din gle- de og barn- li- ge lyst, vi øn- sker deg al- le vel- kom- men. Vi hil- ser deg al- le med jub- len- de røst, ti- tu- sen- de gan- ger vel- kom- men! Vi klap- per i hen- de- ne, vi syn- ger og vi ler, så glad er vi, så glad er vi! Vi svin- ger oss i kret- sen og nei- er og buk- ker." },
    { id: "paal", t: "Pål sine høner", niv: 2, opph: "Norsk folkevise.", tempo: 112, toneart: 1,
      noter: "G3 G3:.5 B3:.5 D4 D4:.5 B3:.5 | E4 E4:.5 C4:.5 D4 D4 | C4 C4:.5 A3:.5 B3 B3:.5 G3:.5 | A3 A3:.5 F#3:.5 G3:2 | D4:1.5 B3:.5 G3 G3:.5 B3:.5 | A3 A3:.5 G3:.5 F#3 D3 | D4:1.5 B3:.5 G3 G3:.5 B3:.5 | A3 A3:.5 G3:.5 F#3 D3 | G3 G3:.5 B3:.5 D4 D4:.5 B3:.5 | E4 E4:.5 C4:.5 D4 D4 | C4 C4:.5 A3:.5 B3 B3:.5 G3:.5 | A3 A3:.5 F#3:.5 G3:2",
      akk: "G C:2 G:2 D7:2 G:2 D7:2 G:2 G D7 G D7 G C:2 G:2 D7:2 G:2 D7:2 G:2" },
    { id: "kjerringa", t: "Kjerringa med staven", niv: 2, opph: "Norsk folkevise (springdans).", tempo: 132, takt: "3/4", toneart: 1,
      noter: "D4 D4 B3:.75 B3:.25 | D4:2 B3 | D4 D4:.75 D4:.25 B3:.75 B3:.25 | D4:2 B3 | G3:.75 A3:.25 B3:.75 C4:.25 D4:.75 B3:.25 | A3:.75 B3:.25 C4:.75 D4:.25 B3 | G3:.75 A3:.25 B3:.75 C4:.25 D4:.75 B3:.25 | A3:.75 B3:.25 C4:.75 D4:.25 B3 | G3 B3 A3:.75 F#3:.25 | G3:2 G3",
      akk: "G G G G G D7 G D7 G:2 D7:1 G", monster: "vals",
      tekst: "Kjer- rin- ga med sta- ven, høgt opp- i Ha- ka- da- len. Åt- te pot- ter røm- me, fi- re mer- ker smør, så _ kin- na Ka- ri, O- la had- de før. Kjer- rin- ga med sta- ven." },
    { id: "largo", t: "Largo", niv: 2, opph: "Antonín Dvořák, fra symfonien «Fra den nye verden» (1893).", tempo: 66, toneart: 0,
      noter: "E4:1.5 G4:.5 G4:2 | E4:1.5 D4:.5 C4:2 | D4:1.5 E4:.5 G4:1.5 E4:.5 | D4:4 | E4:1.5 G4:.5 G4:2 | E4:1.5 D4:.5 C4:2 | D4:1.5 E4:.5 D4:1.5 C4:.5 | C4:4", akk: "C C G G7 C Am G7 C" },
    { id: "cancan", t: "Cancan", niv: 3, opph: "Jacques Offenbach, fra «Orfeus i underverdenen» (1858).", tempo: 132, toneart: 1,
      noter: "G3:4 | A3 C4 B3 A3 | D4:2 D4:2 | D4 E4 B3 C4 | A3:2 A3:2 | A3 C4 B3 A3 | G3 G4 F#4 E4 | D4 C4 B3 A3 | G3:4", akk: "G D7 G C D7 D7 G D7 G" },
    { id: "morgen", t: "Morgenstemning", niv: 3, opph: "Edvard Grieg, fra musikken til «Peer Gynt» (1875).", tempo: 76, takt: "6/8", toneart: 1,
      noter: "D4:.5 B3:.5 A3:.5 G3:.5 A3:.5 B3:.5 | D4:.5 B3:.5 A3:.5 G3:.5 A3:.25 B3:.25 A3:.25 B3:.25 | D4:.5 B3:.5 D4:.5 E4:.5 B3:.5 E4:.5 | D4:.5 B3:.5 A3:.5 G3:1.5", akk: "G G Em G" },
    { id: "dovre", t: "I Dovregubbens hall", niv: 3, opph: "Edvard Grieg, fra musikken til «Peer Gynt» (1875).", tempo: 92, toneart: 1, riff: true,
      noter: "E2:.5 F#2:.5 G2:.5 A2:.5 B2:.5 G2:.5 B2 | A#2:.5 F#2:.5 A#2 A2:.5 F2:.5 A2 | E2:.5 F#2:.5 G2:.5 A2:.5 B2:.5 G2:.5 B2:.5 E3:.5 | D3:.5 B2:.5 G2:.5 B2:.5 D3:2 | E2:.5 F#2:.5 G2:.5 A2:.5 B2:.5 G2:.5 B2 | A#2:.5 F#2:.5 A#2 A2:.5 F2:.5 A2 | E2:.5 F#2:.5 G2:.5 A2:.5 B2:.5 G2:.5 B2:.5 E3:.5 | D3:.5 B2:.5 G2:.5 B2:.5 E2:2" },
    { id: "elise", t: "Für Elise", niv: 4, opph: "Ludwig van Beethoven (1810), begynnelsen.", tempo: 60, takt: "3/8", opptakt: .5, toneart: 0, riff: true,
      noter: "E4:.25 D#4:.25 | E4:.25 D#4:.25 E4:.25 B3:.25 D4:.25 C4:.25 | A3:.5 r:.25 C3:.25 E3:.25 A3:.25 | B3:.5 r:.25 E3:.25 G#3:.25 B3:.25 | C4:.5 r:.25 E3:.25 E4:.25 D#4:.25 | E4:.25 D#4:.25 E4:.25 B3:.25 D4:.25 C4:.25 | A3:.5 r:.25 C3:.25 E3:.25 A3:.25 | B3:.5 r:.25 E3:.25 C4:.25 B3:.25 | A3" },
    { id: "brahms", t: "Vuggevise", niv: 3, opph: "Johannes Brahms (1868).", tempo: 76, takt: "3/4", opptakt: 1, toneart: 0,
      noter: "E3:.5 E3:.5 | G3:1.5 E3:.5 E3 | G3:2 E3:.5 G3:.5 | C4 B3:1.5 A3:.5 | A3 G3 D3:.5 E3:.5 | F3 D3 D3:.5 E3:.5 | F3:2 D3:.5 F3:.5 | B3:.5 A3:.5 G3 B3 | C4:2 C3:.5 C3:.5 | C4:2 A3:.5 F3:.5 | G3:2 E3:.5 C3:.5 | F3 G3 A3 | G3:2 C3:.5 C3:.5 | C4:2 A3:.5 F3:.5 | G3:2 E3:.5 C3:.5 | F3 E3 D3 | C3:2",
      akk: "C C C G7 G7 G7 G7 C F C F C F C G7 C:2", monster: "vals" },
    { id: "greensleeves", t: "Greensleeves", niv: 4, opph: "Engelsk folkevise fra 1500-tallet.", tempo: 84, takt: "6/8", opptakt: .5, toneart: 0,
      noter: "A3:.5 | C4 D4:.5 E4:.75 F#4:.25 E4:.5 | D4 B3:.5 G3:.75 A3:.25 B3:.5 | C4 A3:.5 A3:.75 G#3:.25 A3:.5 | B3 G#3:.5 E3 A3:.5 | C4 D4:.5 E4:.75 F#4:.25 E4:.5 | D4 B3:.5 G3:.75 A3:.25 B3:.5 | C4:.75 B3:.25 A3:.5 G#3:.75 F#3:.25 G#3:.5 | A3:3 | G4:1.5 G4:.75 F#4:.25 E4:.5 | D4 B3:.5 G3:.75 A3:.25 B3:.5 | C4 A3:.5 A3:.75 G#3:.25 A3:.5 | B3 G#3:.5 E3:1.5 | G4:1.5 G4:.75 F#4:.25 E4:.5 | D4 B3:.5 G3:.75 A3:.25 B3:.5 | C4:.75 B3:.25 A3:.5 G#3:.75 F#3:.25 G#3:.5 | A3:2.5",
      akk: "Am G Am E Am G Am:1.5 E:1.5 Am C G Am E C G Am:1.5 E:1.5 Am:2.5", monster: "seks-atte" },
    { id: "aura", t: "Aura Lee", niv: 3, opph: "George R. Poulton (1861).", tempo: 84, toneart: 1,
      noter: "D3 G3 F#3 G3 | A3 E3 A3:2 | G3 F#3 E3 F#3 | G3:4 | D3 G3 F#3 G3 | A3 E3 A3:2 | G3 F#3 E3 F#3 | G3:4 | B3:1.5 B3:.5 B3:2 | B3:1.5 B3:.5 B3:2 | B3 A3 G3 A3 | B3:4 | B3 B3 C4 B3 | A3 E3 A3:1.5 G3:.5 | G3 F#3 B3:1.5 A3:.5 | G3:4",
      akk: "G A7 D7 G G A7 D7 G G B7 Em G G A7 D7 G", monster: "ballade" },
    { id: "kanon", t: "Kanon", niv: 4, opph: "Johann Pachelbel (slutten av 1600-tallet). Melodien er forenklet.", tempo: 76, toneart: 1,
      noter: "B3:2 A3:2 | G3:2 F#3:2 | E3:2 D3:2 | E3:2 F#3:2 | G4:2 F#4:2 | E4:2 D4:2 | C4:2 B3:2 | C4:2 A3:2 | G3:4", akk: "G:2 D:2 Em:2 Bm:2 C:2 G:2 C:2 D:2 G:2 D:2 Em:2 Bm:2 C:2 G:2 C:2 D:2 G", monster: "fire" },

    /* ---------- Små stykker og øvelser laget til boka ---------- */
    { id: "elefant", ov: 1, t: "Elefanten går", niv: 1, opph: EGEN, tempo: 76, noter: "E2 E2 E2 E2 | A2 A2 A2 A2 | E2 E2 A2 A2 | E2:4", akk: "Em Am Em:2 Am:2 Em" },
    { id: "regndraaper", ov: 1, t: "Regndråper", niv: 1, opph: EGEN, tempo: 84, noter: "E4 E4 B3 B3 | G3 G3 B3:2 | E4 B3 G3 B3 | E4:4", akk: "Em Em Em Em" },
    { id: "klokker", ov: 1, t: "Klokkene i tårnet", niv: 1, opph: EGEN, tempo: 84, toneart: 1, noter: "D3 G3 B3 E4 | E4 B3 G3 D3 | A2 D3 G3 B3 | E4:2 E4:2 | E4 B3 G3 B3 | E4 B3 G3 D3 | A2 A2 D3 D3 | G3:4", akk: "Em Em G Em Em G D7 G" },
    { id: "stopp-gaa", ov: 1, t: "Stopp og gå", niv: 1, opph: EGEN, tempo: 88, noter: "E4 r E4 r | B3 B3 B3 r | G3 r G3 r | B3 B3 E4 r" },
    { id: "forste-finger", ov: 1, t: "Hei, pekefinger!", niv: 1, opph: EGEN, tempo: 80, noter: "E4 F4 E4 F4 | E4 E4 F4:2 | F4 E4 F4 E4 | F4 F4 E4:2" },
    { id: "trappa", ov: 1, t: "Opp trappa", niv: 1, opph: EGEN, tempo: 80, noter: "E4 F4 G4:2 | G4 F4 E4:2 | E4 G4 F4 G4 | E4 F4 E4:2" },
    { id: "fuglen", ov: 1, t: "Fuglen på tråden", niv: 1, opph: EGEN, tempo: 84, noter: "B3 C4 D4:2 | D4 C4 B3:2 | B3 D4 C4 B3 | C4 D4 B3:2" },
    { id: "bjornen", ov: 1, t: "Bjørnen i kjelleren", niv: 2, opph: EGEN, tempo: 80, noter: "E2 F2 G2:2 | A2 B2 C3:2 | C3 B2 A2 G2 | F2 F2 E2:2 | E2 G2 A2 C3 | B2 A2 G2:2 | F2 G2 F2 G2 | E2:4" },
    { id: "pent-em", ov: 1, t: "Fem toner i Em", niv: 3, opph: EGEN, tempo: 84, toneart: 1, noter: "E2:.5 G2:.5 A2:.5 B2:.5 D3:.5 E3:.5 G3:.5 A3:.5 | B3:.5 D4:.5 E4:.5 G4:.5 G4:.5 E4:.5 D4:.5 B3:.5 | A3:.5 G3:.5 E3:.5 D3:.5 B2:.5 A2:.5 G2:.5 E2:.5 | E2:4" },
    { id: "pent-am", ov: 1, t: "Boksen i femte bånd", niv: 3, opph: EGEN, tempo: 80, pos: 5, noter: "A2:.5 C3:.5 D3:.5 E3:.5 G3:.5 A3:.5 C4:.5 D4:.5 | E4:.5 G4:.5 A4:.5 C5:.5 C5:.5 A4:.5 G4:.5 E4:.5 | D4:.5 C4:.5 A3:.5 G3:.5 E3:.5 D3:.5 C3:.5 A2:.5 | A2:4" },
    { id: "blues", ov: 1, t: "Traktorblues", niv: 3, opph: EGEN, tempo: 92, toneart: 1, riff: true,
      noter: "E2:.5 E2:.5 G2:.5 E2:.5 A2:.5 G2:.5 E2 | E2:.5 E2:.5 G2:.5 E2:.5 B2:.5 A2:.5 G2 | A2:.5 A2:.5 C3:.5 A2:.5 D3:.5 C3:.5 A2 | E2:.5 E2:.5 G2:.5 A2:.5 G2:.5 G2:.5 E2" },
    { id: "blues-solo", ov: 1, t: "Blå katt på taket", niv: 3, opph: EGEN, tempo: 80, toneart: 1, riff: true,
      noter: "B3:.5 D4:.5 E4 r:.5 G4:.5 E4 | D4:.5 E4:.5 D4:.5 B3:.5 A3 G3 | A3:.5 B3:.5 D4 r:.5 B3:.5 A3 | G3:.5 A3:.5 G3:.5 E3:.5 E3:2", akk: "Em Em Am Em" },
    { id: "hamre", ov: 1, t: "Hakkespetten", niv: 3, opph: EGEN, tempo: 76, toneart: 1, riff: true, noter: "E4:.5 G4:.5 r E4:.5 G4:.5 r | B3:.5 D4:.5 r B3:.5 D4:.5 r | G3:.5 A3:.5 G3:.5 A3:.5 B3:.5 D4:.5 E4 | E4:4", buer: "h" },
    { id: "trekke", ov: 1, t: "Sklia", niv: 3, opph: EGEN, tempo: 76, toneart: 1, riff: true, noter: "G4:.5 E4:.5 r G4:.5 E4:.5 r | D4:.5 B3:.5 r D4:.5 B3:.5 r | G4:.5 E4:.5 D4:.5 B3:.5 A3:.5 G3:.5 E3 | E3:4", buer: "p" },
    { id: "kraft", ov: 1, t: "Motoren", niv: 3, opph: EGEN, tempo: 100, toneart: 1, riff: true,
      noter: "E2+B2:.5 E2+B2:.5 E2+B2:.5 E2+B2:.5 G2@6+D3@5 A2@6+E3@5 | E2+B2:.5 E2+B2:.5 E2+B2:.5 E2+B2:.5 A2@6+E3@5 G2@6+D3@5 | E2+B2:.5 E2+B2:.5 E2+B2:.5 E2+B2:.5 G2@6+D3@5 A2@6+E3@5 | B2@6+F#3@5 A2@6+E3@5 E2+B2:2" },
    { id: "boogie", ov: 1, t: "Boogie i A", niv: 3, opph: EGEN + " Selve mønsteret er vanlig i all blues.", tempo: 104, toneart: 3, riff: true,
      noter: "A2+E3:.5 A2+E3:.5 A2+F#3:.5 A2+F#3:.5 A2+E3:.5 A2+E3:.5 A2+F#3:.5 A2+F#3:.5 | D3+A3:.5 D3+A3:.5 D3+B3@3:.5 D3+B3@3:.5 D3+A3:.5 D3+A3:.5 D3+B3@3:.5 D3+B3@3:.5 | E2+B2:.5 E2+B2:.5 E2+C#3@5:.5 E2+C#3@5:.5 E2+B2:.5 E2+B2:.5 E2+C#3@5:.5 E2+C#3@5:.5 | A2+E3:.5 A2+E3:.5 A2+F#3:.5 A2+F#3:.5 A2+E3:2" },
    { id: "skala-c", ov: 1, t: "C-durskalaen", niv: 3, opph: EGEN, tempo: 92, noter: "C3 D3 E3 F3 | G3 A3 B3 C4 | C4 B3 A3 G3 | F3 E3 D3 C3" },
    { id: "skala-g", ov: 1, t: "G-durskalaen", niv: 3, opph: EGEN, tempo: 92, toneart: 1, noter: "G2 A2 B2 C3 | D3 E3 F#3 G3 | G3 F#3 E3 D3 | C3 B2 A2 G2" },
    { id: "spansk", ov: 1, t: "Spansk kveld", niv: 4, opph: EGEN, tempo: 84, takt: "3/4", riff: true,
      noter: "E2+E4 B3:.5 E4:.5 B3:.5 E4:.5 | F2+F4 C4:.5 F4:.5 C4:.5 F4:.5 | G2+G4 F4:.5 E4:.5 F4 | E2+E4:3 | A2+E4 C4:.5 E4:.5 C4:.5 E4:.5 | G2+D4 B3:.5 D4:.5 B3:.5 D4:.5 | F2+C4 A3:.5 C4:.5 A3:.5 C4:.5 | E2+B3 G#3:.5 B3:.5 E4" },

    /* ---------- Fingerspill: tonene lages av grepene ---------- */
    { id: "arp-em", ov: 1, t: "Bølger på stranda", niv: 3, opph: EGEN, tempo: 72, toneart: 1, arp: "Em Em Am Am Em Em Am Em", plukk: "p i m a", lengde: 1 },
    { id: "arp-pimami", ov: 1, t: "Karusellen", niv: 3, opph: EGEN, tempo: 80, takt: "6/8", arp: "Am C G Em Am C G Am", plukk: "p i m a m i", lengde: .5 },
    { id: "arp-regn", ov: 1, t: "Regn på ruta", niv: 3, opph: EGEN, tempo: 76, toneart: 1, arp: "Em C G D Em C G G", plukk: "p i m a m i m i", lengde: .5 },
    { id: "arp-tommel", ov: 1, t: "Tommelen på tur", niv: 4, opph: EGEN, tempo: 80, arp: "C C Am Am G G C C", plukk: "p i P m p i P a", lengde: .5 },
    { id: "arp-klem", ov: 1, t: "To og to", niv: 3, opph: EGEN, tempo: 80, takt: "3/4", arp: "C Am Dm G C Am G C", plukk: "p ima ima", lengde: 1 },
    { id: "arp-kanon", ov: 1, t: "Kanon med fingrene", niv: 4, opph: "Akkordene er fra Johann Pachelbels Kanon.", tempo: 72, toneart: 1, arp: "G D Em Bm7 C G C D", plukk: "p i m a m i m i", lengde: .5 },

    /* ---------- Akkordrunder uten melodi ---------- */
    { id: "runde-em", ov: 1, t: "Em-dans", niv: 1, opph: EGEN, tempo: 80, akk: "Em Em Em Em", monster: "fire" },
    { id: "leirbaal", ov: 1, t: "Leirbålet", niv: 2, opph: EGEN, tempo: 84, akk: "G G C G Em Em D7 D7 G G C G D7 D7 G G", monster: "leirbaal", vers: "Laget til boka. Finn på din egen tekst!" },
    { id: "nattog", ov: 1, t: "Nattoget", niv: 3, opph: EGEN, tempo: 88, akk: "Em C G D Em C G D Am Am Em Em C D Em Em", monster: "leirbaal" },
    { id: "havet", ov: 1, t: "Havet om vinteren", niv: 3, opph: EGEN, tempo: 76, akk: "Am G F E Am G F E C G Am Em F G Am Am", monster: "ballade" },
    { id: "sommer", ov: 1, t: "Sommerferie", niv: 3, opph: EGEN, tempo: 104, akk: "D A G D D A G A D A G D G A D D", monster: "ned-ned-opp" },
    { id: "bluesrunde", ov: 1, t: "Tolv takter blues", niv: 3, opph: "Tolvtaktersblues, et mønster som er brukt i tusenvis av sanger.", tempo: 96, akk: "E7 E7 E7 E7 A7 A7 E7 E7 B7 A7 E7 B7", monster: "aattedeler" }
  ];

  /* ---------- Slagmønstre ----------
     Ett tegn per åttedel. n = ned, o = opp, - = la hånda gå uten å treffe, B = bare bassen,
     l = lett ned på de tynne strengene, m = dempet ned, x = «tsjakk» (demp og slå). Store bokstaver = trykk. */
  const MONSTER = {
    fire: { navn: "Fire ned", takt: 4, m: "N - n - n - n -", si: "Ned på hvert slag." },
    aattedeler: { navn: "Ned og opp", takt: 4, m: "N o n o n o n o", si: "Ned på tallene, opp på «og»." },
    "ned-ned-opp": { navn: "Ned, ned-opp", takt: 4, m: "N - n o N - n o", si: "Ned, ned-opp, ned, ned-opp." },
    leirbaal: { navn: "Leirbålet", takt: 4, m: "N - n o - o n o", si: "Ned, ned-opp, opp, ned-opp. Hånda går hele tiden." },
    ballade: { navn: "Rolig ballade", takt: 4, m: "N - - - n - n o", si: "Ett langt slag, så ned, ned-opp." },
    bass: { navn: "Bass og slag", takt: 4, m: "B - l - B - l -", si: "Først en dyp streng, så resten." },
    vals: { navn: "Vals", takt: 3, m: "B - l - l -", si: "Dyp, lett, lett. Tell til tre." },
    "seks-atte": { navn: "Gynge (6/8)", takt: 3, m: "N n n N n n", si: "Én-to-tre, fire-fem-seks." },
    demp: { navn: "Dempet motor", takt: 4, m: "M m m m M m m m", si: "Siden av hånda hviler ved stolen." },
    tsjakk: { navn: "Tsjakk", takt: 4, m: "N - X - n o X o", si: "Demp strengene på to og fire." }
  };
  function monster(id) {
    const q = MONSTER[id] || MONSTER.fire;
    return { id, ...q, slag: q.m.split(" ").map((c, i) => {
      const lav = c.toLowerCase();
      return { i, t: i * .5, r: c === "-" ? null : lav === "o" ? "opp" : "ned", luft: i % 2 && c === "-" ? "opp" : "ned", hvor: lav === "b" ? "bass" : lav === "l" ? "lyse" : "alle", demp: lav === "m", dod: lav === "x", trykk: c !== "-" && c === c.toUpperCase() };
    }) };
  }

  /* ---------- Gjør en sang klar til bruk ---------- */
  const midi = n => { const m = /^([A-G])(#|b)?(\d)$/.exec(n); return (+m[3] + 1) * 12 + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0); };
  const NN = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const navn = m => NN[m % 12] + (Math.floor(m / 12) - 1);
  const taktlengde = s => { const [a, b] = (s.takt || "4/4").split("/").map(Number); return a * 4 / b; };

  // Flere toner samtidig må ligge på hver sin streng.
  function legg(toner, s) {
    const brukt = new Set(), ut = [];
    toner.filter(x => x.st).forEach(x => { ut.push([x.st, x.m - G.STEMMING[6 - x.st], x]); brukt.add(x.st); });
    toner.filter(x => !x.st).sort((a, b) => b.m - a.m).forEach(x => {
      const mul = [];
      for (let st = 1; st <= 6; st++) { const b = x.m - G.STEMMING[6 - st]; if (b < 0 || b > 14 || brukt.has(st)) continue; const p = s.pos || 0; mul.push([st, b, p ? (b >= p && b <= p + 4 ? 0 : 50) + b : (b > 4 ? 50 : 0) + b]); }
      mul.sort((a, b) => a[2] - b[2] || a[0] - b[0]);
      if (mul.length) { ut.push([mul[0][0], mul[0][1], x]); brukt.add(mul[0][0]); }
    });
    return ut.sort((a, b) => b[0] - a[0]).map(q => [q[0], q[1]]);
  }

  // Tommelen tar grunntonen, og den dype naboen på P. Pekefinger, langfinger og ringfinger har streng 3, 2 og 1.
  function lagArp(s) {
    const noter = [], tab = [], plukk = [];
    s.arp.split(" ").forEach(a => {
      const g = G.grep(a), rot = G.del(a).pc, brukbare = [6, 5, 4].filter(x => g.b[6 - x] !== null);
      const bass = brukbare.find(x => G.tone(x, g.b[6 - x]) % 12 === rot) || brukbare[0], bass2 = brukbare.find(x => x < bass) || bass;
      s.plukk.split(" ").forEach(p => {
        const st = [...p].map(c => c === "p" ? bass : c === "P" ? bass2 : c === "i" ? 3 : c === "m" ? 2 : 1);
        tab.push(st.map(x => [x, g.b[6 - x] || 0]));
        noter.push(st.map(x => navn(G.tone(x, g.b[6 - x] || 0))).join("+") + ":" + s.lengde);
        plukk.push(p.toLowerCase());
      });
    });
    return { noter: noter.join(" "), tab, plukk, akk: s.arp };
  }

  const klar = new Map();
  function hent(id) {
    if (klar.has(id)) return klar.get(id);
    const s = LISTE.find(x => x.id === id); if (!s) return null;
    const r = { takt: "4/4", toneart: 0, opptakt: 0, tempo: 90, monster: { 3: "vals" }[taktlengde(s)] || "fire", ...s, taktlengde: taktlengde(s) };
    if (!s.monster && r.takt === "6/8") r.monster = "seks-atte";
    if (s.arp) Object.assign(r, lagArp(s));
    if (r.noter) {
      const tok = r.noter.trim().split(/\s+/).filter(t => t !== "|");
      let pos = 0; r.hend = [];
      r.noter = tok.map((t, i) => {
        const [a, d] = t.split(":"), len = d === undefined ? 1 : +d;
        const toner = a === "r" ? [] : a.split("+").map(x => { const [n, st] = x.split("@"); return { n, m: midi(n), st: st ? +st : 0 }; });
        const plass = s.arp ? r.tab[i] : legg(toner, r);
        // Tonene i samme rekkefølge som plassene (dypeste streng først)
        r.hend.push({ i, t: pos, d: len, pause: a === "r", toner: s.arp ? toner.map(x => x.n) : plass.map(([st, b]) => navn(G.tone(st, b))), plass, plukk: r.plukk ? r.plukk[i] : null });
        pos += len;
        return (a === "r" ? "r" : toner.map(x => x.n).join("+")) + (len === 1 ? "" : ":" + len);
      }).join(" ");
      r.lengde = pos;
    }
    if (r.akk) {
      let t = r.opptakt; r.akkorder = [];
      r.akk.trim().split(/\s+/).forEach(x => { const [a, d] = x.split(":"), l = d === undefined ? r.taktlengde : +d; r.akkorder.push({ a, t, d: l, takt: Math.floor((t - r.opptakt) / r.taktlengde + .001) }); t += l; });
      r.akkslutt = t;
      if (!r.lengde) r.lengde = t;
      r.akkordnavn = [...new Set(r.akkorder.map(x => x.a))];
    }
    r.takter = Math.ceil((r.lengde - r.opptakt) / r.taktlengde - .001);
    // Teksten per takt, til akkordarket
    if (r.tekst && r.hend) {
      const st = r.tekst.trim().split(/\s+/); let k = 0; r.taktTekst = Array.from({ length: r.takter + 1 }, () => "");
      r.stavelser = st.length;
      r.hend.forEach(h => { if (h.pause) return; const o = st[k++]; if (!o || o === "_") return; const tk = h.t < r.opptakt - .001 ? 0 : 1 + Math.floor((h.t - r.opptakt) / r.taktlengde + .001); r.taktTekst[tk] += o.endsWith("-") ? o.slice(0, -1) : o + " "; });
    }
    klar.set(id, r);
    return r;
  }
  const sanger = () => LISTE.filter(s => !s.ov), alt = () => LISTE;
  return { LISTE, MONSTER, monster, hent, sanger, alt, midi, navn, taktlengde };
})();
if (typeof window !== "undefined") window.SANGER = SANGER;
if (typeof module !== "undefined") module.exports = SANGER;
