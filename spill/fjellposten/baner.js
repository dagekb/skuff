// Fjellposten: banene. Mål i meter, y peker nedover. jord er bakken fra venstre til høyre (den lukkes nedover av motor.js), stein er lukkede
// former i lufta, brev er det som skal hentes, maal er postkassen, pigg er tornebusker, sopp [x, y, sprett, dytt], is og vind er firkanter
// [x0, y0, x1, y1(, ax, ay)]. rute er bare et hint til lag/bot.js om veien. Endres en bane, må lag/bot.js kjøres på nytt.
(function (rot) {
'use strict';
const V = 'M-7 -22 L-6 -20 L-6 0 ', H = (x, y) => ` L${x} ${y} L${x} ${y - 20} l1 -2`; // veggen til venstre og til høyre
const Baner = [
  { id: 'morgen', navn: 'Morgenrunden', tips: 'Gi gass, og slipp litt før toppene.', start: [0, 0, 1], maal: [84, -1], brev: [[17, -2.9], [38, .4], [62, -3.3]],
    jord: V + 'L8 0 C12 0 13 -2 17 -2 C21 -2 23 1.4 28 1.4 L42 1.4 C48 1.4 52 -2.4 58 -2.4 L66 -2.4 C71 -2.4 73 0 78 0' + H(90, 0) },
  { id: 'kneika', navn: 'Kneika', tips: 'Len deg framover i bratta, ellers steiler mopeden.', start: [0, 0, 1], maal: [76, -9], brev: [[22, -5], [40, -9.6], [57, -4.6]],
    jord: V + 'L10 0 C16 0 18 -4 22 -4 L28 -4 C33 -4 35 -8.6 40 -8.6 C45 -8.6 46 -3.6 52 -3.6 L60 -3.6 C66 -3.6 66 -8 72 -8' + H(82, -8) },
  { id: 'gruva', navn: 'Gruva', tips: 'Lavt under taket. En steiling ender i hjelmen.', start: [0, 0, 1], maal: [80, 5], brev: [[20, 3], [42, 5], [60, 2.6]],
    jord: V + 'L8 0 C12 0 14 4 18 4 L26 4 C31 4 33 6 38 6 L46 6 C52 6 54 3.600 58 3.600 L62 3.600 C68 3.600 69 6 73 6' + H(86, 6), stein: ['M11 -18 L10 -4 C14 -3 15 .8 19 .8 L26 .8 C31 .8 33 2.6 38 2.6 L46 2.6 C51 2.6 53 .2 58 .2 L62 .2 C68 .2 69 2.200 73 2.200 L76 -18'], pigg: [[23, 1], [42, 2.8], [60, .4]] },
  { id: 'blaais', navn: 'Blåisen', tips: 'På isen får du nesten ikke feste. Ta fart før du kommer dit.', start: [0, 0, 1], maal: [88, -4.500], brev: [[24, -1], [46, -3.4], [70, -.4]],
    jord: V + 'L14 0 L34 0 C39 0 41 -2.400 46 -2.400 C51 -2.400 53 .6 60 .6 L74 .6 C78 .6 79 -3.500 84 -3.500' + H(94, -3.5), is: [[14, -1, 42, 1], [54, -1, 74, 2]] },
  { id: 'glemt', navn: 'Glemte noe hjemme', tips: 'Snu med snuknappen. Postkassen står der du startet.', start: [0, 0, 1], maal: [-3, -1], brev: [[16, -3], [33, 1.8], [50, -2.9]],
    jord: V + 'L8 0 C12 0 13 -2 16 -2 C20 -2 22 2.8 27 2.8 L38 2.8 C44 2.8 45 -2 50 -2' + H(56, -2) },
  { id: 'bekken', navn: 'Over bekken', tips: 'I lufta vrir du mopeden ved å lene deg. Land på begge hjul.', start: [0, 0, 1], maal: [92, -1], brev: [[25, -5], [50, -4.4], [74, -4.6]],
    jord: V + 'L12 0 C16 0 18 -1 21 -2.2 L21.5 6 L28.500 6 L29 -.6 C32 0 34 0 38 0 C42 0 44 -1 47 -2 L47.500 6 L54 6 L54.500 -.4 C58 0 60 0 62 0 C66 0 68 -1 71 -2.200 L71.500 6 L79 6 L79.500 -.6 C82 0 84 0 86 0' + H(98, 0), pigg: [[23, 5.7], [25, 5.7], [27, 5.7], [49, 5.7], [51, 5.7], [53, 5.7], [73, 5.7], [75, 5.7], [77, 5.7]] },
  { id: 'sopp', navn: 'Soppskogen', tips: 'Soppene kaster deg rett til værs. Styr mopeden vannrett i lufta.', start: [0, 0, 1], maal: [66, -10], brev: [[14, -5], [27, -6.4], [48, -9.6]],
    jord: V + 'L18 0 L18.500 -4 L32 -4 L32.500 -1 L41 -1 L41.500 -8.400 L52 -8.400 C56 -8.400 58 -9 60 -9' + H(72, -9), sopp: [[14, 0, 12.5], [37, -1, 15]] },
  { id: 'skaret', navn: 'Vindskaret', tips: 'Vinden bærer deg over juvet, men bare hvis du holder mopeden rett.', start: [0, 0, 1], maal: [82, -5], brev: [[20, -3], [36, -7], [62, -5.4]],
    jord: V + 'L10 0 C15 0 18 -1.500 22 -2.600 L22.500 12 L48 12 L48.500 -4 L64 -4.400 C68 -4.400 70 -4 74 -4' + H(88, -4), vind: [[22, -26, 48, 12, 1, -7.6]], pigg: [[25, 11.7], [29, 11.7], [33, 11.7], [37, 11.7], [41, 11.7], [45, 11.7]] },
  { id: 'roys', navn: 'Steinrøysa', tips: 'Kjør rolig. Hold hjulene i bakken og hodet unna steinene.', start: [0, 0, 1], maal: [78, -3], brev: [[18, -2.4], [38, -3.2], [58, -2.6]],
    jord: V + 'L7 0 L9 -.8 L10.500 -.2 L12.500 -1.300 L14 -.5 L16.500 -1.500 L19.500 -1.400 L21 -.3 L23 -1.100 L25 0 L27 -.9 L29.500 -2 L31.500 -1.200 L34 -2.300 L39.500 -2.200 L41.500 -.9 L43.500 -1.700 L45.500 -.5 L48 -1.600 L50 -.6 L53 -1.800 L55 -1 L57 -1.700 L60 -1.600 L62 -.6 L64.500 -1.900 L67 -1.200 L70 -2.100' + H(84, -2) },
  { id: 'dalen', navn: 'Dyrdalen', tips: 'Ta fart fram og tilbake til du kommer opp.', start: [0, 0, 1], maal: [46, -5], brev: [[-5.600, -3.400], [20, 5.4], [39, -5]],
    jord: 'M-9 -30 L-8 -28 L-8 -9 C-8 -3 -5 0 0 0 C6 0 8 6.400 15 6.400 L25 6.400 C33 6.400 33 -4 40 -4' + H(52, -4) },
  { id: 'lokka', navn: 'Trollsvingen', tips: 'Ta fart opp veggen, len deg framover i lufta, og land på hylla over deg.', start: [0, 0, 1], maal: [17.500, -7], brev: [[34, -1], [51.400, -6], [30, -7]],
    jord: V + 'L40 0 C48 0 52 -3 52 -8 L51 -13 L53 -20 l1 -2', stein: ['M14 -6 L41 -6 L42.500 -5.400 L41 -4.800 L18 -4.600 L14 -5.200'], pigg: [[24, -4.4], [29, -4.4]] },
  { id: 'toppen', navn: 'Siste post til toppen', tips: 'Alt du har lært, på én tur.', start: [0, 0, 1], maal: [116, -19], brev: [[20, -4.6], [41, -9.6], [60, -8.200], [95, -17.2]],
    jord: V + 'L10 0 C14 0 16 -1 19 -2 L19.500 6 L26 6 L26.500 -1 C30 -1 31 -1 34 -1 L36 -1 L36.500 -8.500 L46 -8.500 C50 -8.500 52 -7 56 -7 L66 -7 C70 -7 71 -9 75 -9 L87 -9 L87.500 -16 L99 -16 C104 -16 105 -18 109 -18' + H(121, -18), sopp: [[32, -1, 15.5], [81, -9, 14.5]], is: [[54, -8, 68, -6]], pigg: [[21.5, 5.7], [24, 5.7]] },
];
if (typeof module !== 'undefined' && module.exports) module.exports = Baner; else rot.Baner = Baner;
})(typeof self !== 'undefined' ? self : globalThis);
