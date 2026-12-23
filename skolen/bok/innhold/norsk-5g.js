/* Norsk 5, kapittel 7: Stemmer. Tegnesakene og rammen er forklart øverst i norsk-5.js. */
{
const { NATT, SNO, SNO2, SNO3, VARM, TRE, TRE2, PAP, BLEKK, TX5, p5, c5, e5, r5, g5, t5, ark5, ton5, glod5, klipp5, snofall5, folk5, byste5, rygg5, hytte5, rypestrek5, spor5, scene5, bokark5, bordet5, lykt5, bok5, hund5, O, marg5, lapp5, felt5 } = BOKER["norsk-5"].v;
// Forenklet omriss av Norge etter fylkeskartet til Kartverket (CC BY 4.0), delt i fem områder
const NORGE5 = { ost: "M127 425L133 432L129 437L125 429L127 427ZM146 445L147 460L144 470L139 472L138 464L130 462L130 459L128 461L126 451L132 441L137 443L138 440L142 445L146 444ZM125 429L127 432L124 436L126 446L122 447L122 431ZM121 415L132 419L130 411L137 412L138 409L149 432L150 443L146 445L138 440L127 449L126 439L127 435L128 439L131 437L133 432L122 420ZM70 420L77 405L72 400L89 386L105 400L107 408L114 412L118 406L120 415L127 425L122 431L121 447L120 442L114 441L115 448L109 450L104 447L103 436L93 420L73 420ZM88 387L86 381L91 370L85 368L85 362L79 361L79 348L89 346L96 340L108 341L117 346L126 341L124 336L128 331L140 332L150 345L162 347L159 369L171 383L167 394L158 395L164 414L161 431L149 438L148 428L138 409L137 412L130 411L132 419L123 418L118 406L114 412L107 408L106 400L90 386ZM121 447L123 456L113 466L109 466L109 448L115 448L115 441L120 442ZM110 450L109 464L104 460L108 465L99 469L102 471L100 473L93 464L89 465L88 469L85 465L74 463L70 455L69 439L62 431L73 420L93 420L97 423L107 450Z", vest: "M42 483L29 472L26 464L30 454L32 459L34 457L39 462L43 457L50 456L38 460L36 453L47 446L42 447L40 443L50 437L45 438L46 436L38 443L38 440L43 440L38 436L33 441L37 440L37 444L32 445L33 437L30 445L26 436L30 437L34 430L44 435L52 427L54 433L62 431L63 435L59 437L55 455L47 461L47 469L43 470L46 474L44 482ZM23 446L26 440L23 448ZM70 420L62 431L54 433L52 427L44 435L40 435L37 431L44 428L38 425L47 416L45 413L56 406L53 418L57 408L65 405L49 406L39 420L39 413L37 414L41 405L34 414L30 404L33 399L36 403L41 403L43 394L40 402L37 403L34 398L43 391L33 398L30 387L36 393L36 387L32 387L31 385L33 378L55 382L61 379L67 384L67 392L67 383L74 384L78 380L74 380L73 376L79 370L73 373L73 381L67 382L60 377L56 381L45 377L38 379L32 370L40 368L34 369L33 366L42 365L38 363L40 359L35 358L35 355L38 355L43 349L53 353L52 356L54 353L56 356L55 354L67 354L39 349L43 344L40 338L46 348L57 348L62 352L77 351L79 361L85 362L85 368L91 373L86 381L87 390L80 392L72 400L77 406L72 418ZM27 377L32 374L28 379ZM33 349L36 348L41 350L38 351L35 353L36 351ZM26 407L27 402L29 406L29 410L26 409ZM27 437L30 431L33 428L30 437ZM29 422L30 419L33 426L30 426ZM31 419L37 416L34 422ZM46 346L47 339L53 340L52 347L55 342L57 345L55 338L62 335L64 341L63 336L69 333L76 340L70 332L60 331L68 332L62 327L76 327L83 332L86 330L81 328L92 325L75 324L74 317L81 314L84 318L92 317L100 327L93 313L101 323L100 319L103 318L97 316L109 313L115 326L107 328L112 334L109 340L93 341L77 351L62 352L57 348L46 348ZM47 338L53 337L49 340ZM52 338L54 332L58 335L54 338ZM82 315L88 311L88 315L85 317ZM91 302L97 299L98 303L94 304ZM98 307L102 307L103 310L99 311ZM107 310L102 307L107 305L105 303L109 305L107 308Z", sor: "M100 473L94 474L96 476L75 494L52 496L54 493L46 492L43 490L47 486L41 484L46 478L44 470L47 466L47 461L56 452L54 447L59 437L63 435L69 439L68 446L74 463L85 465L88 469L89 465L93 464L96 471Z", tro: "M97 316L96 312L109 310L107 302L113 302L112 307L117 305L114 303L120 301L114 300L122 296L124 296L127 303L124 308L130 308L130 303L142 304L140 302L143 298L138 301L139 298L152 292L146 290L153 285L151 283L140 290L144 288L143 294L129 302L125 296L130 291L121 293L132 285L128 286L131 284L128 285L130 279L136 276L137 271L140 271L138 269L144 268L145 263L149 268L154 268L157 264L154 259L160 257L159 253L170 252L163 251L154 257L152 254L163 246L173 252L182 246L200 246L189 266L196 270L193 287L176 284L163 301L159 312L163 322L159 336L162 347L150 345L140 332L128 331L124 336L126 341L117 346L108 341L112 334L107 328L115 326L111 315L101 314ZM100 292L110 288L109 292L103 293ZM100 300L105 295L112 294L115 298L103 301Z", nord: "M254 121L252 142L243 136L236 144L231 158L228 158L231 176L216 196L218 204L204 209L205 221L200 246L182 246L175 252L168 251L164 247L173 245L179 238L172 244L169 240L172 236L166 241L169 228L174 234L171 226L176 216L179 214L183 217L176 210L190 205L189 210L190 205L198 201L182 207L188 201L183 202L181 194L185 196L189 193L185 193L186 189L190 189L186 186L194 184L191 179L198 177L198 174L200 177L205 175L201 173L202 171L211 168L210 171L213 169L218 174L214 165L202 168L211 156L220 164L221 157L219 159L214 154L216 150L224 151L218 148L208 153L214 150L208 148L212 144L225 142L223 139L216 140L218 136L221 134L223 137L226 132L226 139L232 148L228 140L232 141L229 136L232 133L228 130L234 133L234 131L229 127L242 126L245 131L242 126L249 124L245 123L246 120L240 124L233 122L253 118ZM227 121L221 129L217 127L220 123L212 131L218 115L221 106L224 106L226 113L220 120L221 123L225 118L226 122ZM163 246L167 241L169 244L168 247L164 246ZM170 212L175 205L176 209L173 211ZM171 217L174 213L180 213L174 217ZM181 146L187 136L183 145ZM191 137L192 131L198 128L201 131L193 137ZM201 134L204 126L215 124L208 132ZM204 116L208 110L208 113L214 110L214 103L216 113L218 116L213 120L210 117L214 113L205 118ZM221 105L219 109L218 105L223 98L227 93L224 103ZM304 98L299 91L294 90L291 95L292 100L287 97L279 101L283 109L278 119L282 121L279 126L253 118L237 120L233 124L234 117L250 109L245 108L245 104L254 98L251 95L253 87L258 90L258 96L258 91L264 91L257 85L262 83L269 92L268 95L270 94L264 86L265 76L273 73L274 85L273 80L277 81L274 78L279 66L281 79L276 93L282 81L285 82L282 74L288 68L289 73L291 65L303 73L299 65L301 64L290 57L298 61L302 58L309 74L313 76L312 81L306 82L310 91L308 97ZM227 121L225 118L221 123L220 120L223 115L226 113L223 118L226 116L229 114L228 109L233 111L232 120L229 120ZM227 126L229 121L231 122L228 127ZM236 102L240 99L238 89L245 88L242 88L243 84L247 87L245 82L247 86L247 82L252 86L252 97L244 97L242 103L239 104L241 101ZM251 83L255 82L255 75L258 74L259 78L259 72L264 75L261 83L254 85ZM260 69L264 64L268 65L272 66L268 73L265 74L263 71ZM269 72L273 66L273 72ZM269 58L271 56L275 61L275 64L272 61ZM280 63L282 57L285 59L286 63L283 64ZM290 57L293 53L298 56L299 52L303 54L303 59L304 54L312 56L304 62L313 58L314 66L319 63L315 59L318 58L315 54L318 53L315 53L319 51L317 51L322 43L327 43L324 41L326 36L331 37L325 30L329 32L328 25L330 24L338 30L338 24L344 27L338 39L338 57L352 22L354 29L351 33L354 33L355 44L360 38L359 28L363 25L358 22L359 17L363 18L363 13L366 17L370 14L371 18L375 17L373 24L367 25L372 26L367 32L374 27L371 37L377 34L378 21L383 19L387 25L392 24L391 26L397 23L397 30L401 27L408 30L410 35L397 46L382 47L396 50L398 59L404 55L404 52L408 58L407 53L411 53L415 61L410 63L405 59L406 67L397 75L396 86L392 83L396 69L392 61L382 59L374 50L364 59L357 59L351 70L354 94L344 112L331 104L321 112L310 110L304 98L310 96L306 83L312 81L313 76L309 74L302 58L298 61L293 58ZM298 41L303 41L305 37L307 41L306 36L310 39L313 31L316 34L310 44L301 46L302 42L299 42ZM304 51L309 49L312 53L305 53ZM309 48L316 40L318 43L316 51L310 49ZM318 40L318 35L324 38L321 43L319 40ZM335 21L341 19L338 17L344 16L342 19L347 19L344 23L336 22Z" };
const dialektkart = () => { const F5 = { ost: "#e6b84c", vest: "#6fa8d6", sor: "#d98a6a", tro: "#8fbf78", nord: "#a893cf" }, merke = (x, y, k, navn, ord, tx, ty) => { const b = Math.max(navn.length * 8.6, ord.length * 9.200) + 26; return p5(`M${x} ${y}L${tx} ${ty}`, "none", TX5, 1.600) + c5(tx, ty, 3.500, TX5) + r5(x - b / 2, y - 25, b, 50, "#fff", 9, `stroke="${F5[k]}" stroke-width="3.500"`) + t5(x, y - 5, navn, { s: 14, f: "#4b5568" }) + t5(x, y + 15, ord, { s: 17 }); }; return ark5(680, 530, r5(0, 0, 680, 530, "#e9f1f8", 12) + g5(140, 8, 1, Object.entries(NORGE5).map(([k, d]) => p5(d, F5[k], F5[k], 1.600)).join("")) + merke(235, 96, "nord", "Nord-Norge", "æ · ikkje", 415, 140) + merke(130, 285, "tro", "Trøndelag", "æ · itj", 262, 330) + merke(74, 385, "vest", "Vestlandet", "eg · ikkje", 180, 410) + merke(445, 440, "ost", "Østlandet", "jæ, je · ikke, itte", 262, 440) + merke(368, 502, "sor", "Sørlandet", "kage, ude", 205, 492), 560, "Kart over Norge delt i fem områder, med ordene for jeg og ikke i hvert område"); };
// Hytter som snakker sammen på radio
const radiofigur = () => ark5(600, 210, klipp5(r5(0, 0, 600, 210, "#000", 12), r5(0, 0, 600, 210, "#bcd6ee") + c5(520, 44, 20, "#ffe9a8") + rygg5([[0, 120], [70, 60], [130, 104], [210, 40], [300, 110], [370, 66], [450, 112], [540, 58], [600, 100]], 210, "#8fb0d4", "#fff") + p5("M0 150C120 120 220 160 330 142S520 124 600 150V210H0Z", "#fff") + [[74, 138, .3, "Krokbu"], [196, 160, .3, "Blåfonn"], [312, 150, .42, "Stormbu"], [430, 146, .3, "Granlibua"], [538, 160, .3, "Skardhytta"]].map(([x, y, s, n]) => g5(x, y, s, hytte5({ skilt: n === "Stormbu" ? "STORMBU" : "" })) + [16, 26, 36].map(q => p5(`M${x + 26 - q * .7} ${y - 44 * (s / .3) - q * .55}A${q} ${q} 0 0 1 ${x + 26 + q * .7} ${y - 44 * (s / .3) - q * .55}`, "none", "#c23f1c", 2.400)).join("") + t5(x, y + 30, n, { s: 13.500, f: "#33435e" })).join("")), 560, "Fem hytter på et snødekt fjell. Fra hver hytte går det radiobølger.");
// Rypa som gjekk: spora til le under berget
const rypebilde = () => { const [d1, u1] = ton5(["#40588a", "#a9bfe0"]); return ark5(640, 330, klipp5(r5(0, 0, 640, 330, "#000", 12), r5(0, 0, 640, 330, "#40588a") + `<defs>${d1}</defs>` + r5(0, 0, 640, 200, u1) + rygg5([[0, 160], [90, 90], [170, 150], [270, 70], [380, 150], [470, 96], [640, 160]], 330, "#7f9ac6", "#dbe7f7") + snofall5(640, 200, 60, 9, 3) + p5("M0 196C140 168 260 210 400 186S560 176 640 190V330H0Z", "#e9f1fb") + p5("M430 330C436 270 420 236 452 196C486 150 560 128 640 132V330Z", "#5e6b84") + p5("M430 330C452 300 470 262 520 252C566 244 610 250 640 262V330Z", "#dfe9f7") + p5("M452 196C486 150 560 128 640 132V150C566 146 498 166 462 214Z", "#fff") + p5("M170 252C150 226 168 196 208 196C250 196 262 232 244 252Z", "#6b7891") + p5("M160 226C164 196 186 184 212 186C240 188 254 206 252 222C226 206 190 208 160 226Z", "#fff") + p5("M300 330C312 296 306 268 330 240C340 226 338 212 350 192L372 190C362 214 366 230 356 248C340 276 346 300 344 330Z", "#a8c8e8") + p5("M312 282L340 284M322 262L348 262", "none", "#fff", 2.500) + spor5(30, 290, 6, 24, -3, "#8296bd", 1.150) + spor5(180, 276, 5, 24, -1, "#8296bd", 1.150) + spor5(306, 270, 2, 22, 0, "#6f8fc0", 1.150) + spor5(366, 276, 6, 23, 4, "#8296bd", 1.150) + [[20, 226, 60], [74, 234, 66], [262, 210, 66]].map(([x, y, b]) => F.dyr("rypevinter", { x, y, b, snu: true, skygge: false })).join("") + F.dyr("rypevinter", { x: 512, y: 232, b: 92, skygge: false })), 600, "Ryper går etter spor i snøen, rundt en stor stein og over en frossen bekk. Under berget sitter ei rype og venter."); };
// Jostedalen: brevsteinen i dalmunningen
const dalbilde = () => ark5(560, 270, klipp5(r5(0, 0, 560, 270, "#000", 12), r5(0, 0, 560, 270, "#cfe2f3") + p5("M170 0H390L330 92H232Z", "#eaf4fd") + p5("M200 52C240 40 320 40 362 50L330 100C300 118 262 118 232 100Z", "#a9d2ec") + p5("M226 66l16 26M258 56l6 44M296 54l-4 46M330 60l-14 32", "none", "#fff", 3) + p5("M0 34L46 12L84 40L128 8L168 46L206 66L236 104L262 132L0 230Z", "#7d94ad") + p5("M0 34L46 12L84 40L128 8L168 46L206 66L190 74L166 62L146 78L126 48L104 70L84 58L60 82L44 50L20 76L0 62Z", "#fff") + p5("M560 26L520 6L478 40L440 14L398 52L356 70L326 104L300 132L560 230Z", "#6b829c") + p5("M560 26L520 6L478 40L440 14L398 52L356 70L372 78L398 66L418 84L438 52L460 72L480 60L502 84L520 48L540 70L560 56Z", "#fff") + p5("M60 82L70 170M126 78L140 146M500 88L486 160M430 90L420 140", "none", "rgba(255,255,255,.18)", 5) + p5("M0 200C120 150 200 126 280 122S470 150 560 196V270H0Z", "#b9cf9f") + p5("M262 128C300 160 250 190 300 220S290 250 310 270H262C250 246 262 230 240 210S266 160 254 128Z", "#8fc0e4") + [[60, 176], [92, 166], [470, 160], [500, 172]].map(([x, y]) => p5(`M${x} ${y - 40}L${x + 15} ${y}H${x - 15}Z`, "#4d7a57")).join("") + g5(150, 168, 1, r5(-16, -14, 32, 18, "#8a5a37") + p5("M-21 -13L0 -28L21 -13Z", "#6a4128") + r5(-5, -8, 9, 12, "#3b2418")) + g5(206, 152, .7, r5(-16, -14, 32, 18, "#8a5a37") + p5("M-21 -13L0 -28L21 -13Z", "#6a4128")) + p5("M384 256C372 220 392 192 430 190C472 188 492 218 484 256Z", "#8b8f98") + p5("M392 214C400 196 424 188 444 192C430 204 410 206 392 214Z", "#b4b8c0") + g5(400, 252, 1, `<g transform="rotate(-9)">` + r5(-26, -14, 44, 26, "#fbf3df", 2, `stroke="#b98d58" stroke-width="1.600"`) + p5("M-26 -14L-4 2L18 -14", "none", "#b98d58", 1.600) + c5(-4, 2, 4.500, "#c23f1c") + "</g>")), 520, "En trang dal under en isbre. To små hus uten røyk fra pipa. Foran ligger en stor stein med et brev stukket inn under kanten.");
// Kart med samiske navn: elv, vann og nes
const samiskkart = () => { const navn = (x, y, t, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">${t5(0, 0, t, { s: 17, f: "#1d3a5f", halo: "#fff" })}</g>`; return ark5(600, 330, klipp5(r5(0, 0, 600, 330, "#000", 12), r5(0, 0, 600, 330, "#dfeac8") + p5("M0 216C40 206 90 214 120 236C150 256 190 250 230 262C270 274 300 262 330 268C370 276 420 262 470 276C520 290 560 276 600 286V330H0Z", "#9fcbe8") + p5("M212 250C216 270 226 296 250 316C262 324 280 318 276 304C268 286 262 270 268 250Z", "#dfeac8") + p5("M212 252C216 270 226 296 250 316C262 324 280 318 276 304C268 286 262 280 266 266", "none", "#8fae72", 2) + p5("M208 244L220 262L262 272L276 250Z", "#dfeac8") + p5("M0 216C40 206 90 214 120 236C150 256 190 250 214 256M266 268C300 262 300 262 330 268C370 276 420 262 470 276C520 290 560 276 600 286", "none", "#8fae72", 2) + p5("M410 60C450 40 520 48 536 80C548 106 510 130 462 126C416 124 380 82 410 60Z", "#9fcbe8", "#6faad2", 2) + p5("M408 100C360 120 360 150 310 160S180 160 150 190S110 214 104 232", "none", "#6faad2", 9) + [[60, 60, 70], [150, 40, 88], [250, 74, 62]].map(([x, y, h]) => p5(`M${x - h * .8} ${y + h}L${x} ${y}L${x + h * .8} ${y + h}Z`, "#b2a58c") + p5(`M${x - h * .24} ${y + h * .3}L${x} ${y}L${x + h * .24} ${y + h * .3}L${x + h * .08} ${y + h * .24}L${x - h * .06} ${y + h * .36}Z`, "#fff")).join("") + F.dyr("rein", { x: 512, y: 100, b: 76, skygge: false }) + F.dyr("rein", { x: 452, y: 128, b: 60, snu: true, skygge: false }) + F.dyr("orret", { x: 196, y: 168, b: 60, skygge: false }) + navn(462, 92, "Boazojávri") + navn(262, 146, "Guollejohka", -8) + navn(250, 288, "Guhkesnjárga") + g5(556, 40, 1, p5("M0 22V-18M-8 -8L0 -20L8 -8", "none", TX5, 2.600) + t5(0, -24, "N", { s: 13 }))), 560, "Et tegnet kart med et vann øverst til høyre, ei elv som renner fra vannet til sjøen, og et langt nes. De har navnene Boazojávri, Guollejohka og Guhkesnjárga."); };
// Stjernejakta: reinoksen, jegerne og Boahji
const jaktbilde = () => { const st = (x, y, r = 2.6, f = "#fff") => p5(`M${x} ${y - r * 2}L${x + r * .5} ${y - r * .5}L${x + r * 2} ${y}L${x + r * .5} ${y + r * .5}L${x} ${y + r * 2}L${x - r * .5} ${y + r * .5}L${x - r * 2} ${y}L${x - r * .5} ${y - r * .5}Z`, f); const [d1, u1] = ton5(["#0f1a3c", "#2c3f78"]); const rein = [[330, 150], [352, 118], [338, 92], [368, 96], [384, 70], [390, 112], [420, 142], [470, 140], [520, 146], [534, 176], [532, 222], [512, 224], [508, 184], [436, 182], [430, 224], [410, 222], [404, 178], [362, 160]].map(([x, y]) => [x - 60, y]), L = i => rein[i].join(" "); return ark5(640, 340, klipp5(r5(0, 0, 640, 340, "#000", 12), `<defs>${d1}</defs>` + r5(0, 0, 640, 340, u1) + Array.from({ length: 90 }, (_, i) => c5((i * 197) % 640, (i * 83) % 290, i % 7 ? 1 : 1.700, "#cfdcff")).join("") + p5(`M${L(0)}L${L(17)}L${L(16)}L${L(15)}M${L(16)}L${L(14)}L${L(13)}L${L(12)}M${L(12)}L${L(11)}L${L(10)}L${L(9)}L${L(8)}L${L(7)}L${L(6)}L${L(17)}M${L(6)}L${L(5)}L${L(1)}L${L(0)}M${L(1)}L${L(2)}M${L(1)}L${L(3)}L${L(4)}M${L(5)}L${L(4)}M${L(14)}L${L(13)}`, "none", "rgba(190,210,255,.55)", 1.800) + rein.map(([x, y]) => st(x, y)).join("") + [[506, 236], [530, 224], [554, 212]].map(([x, y]) => st(x, y, 3.400, "#ffe08a")).join("") + st(400, 34, 5, "#fff6cf") + p5("M0 300C120 270 240 296 340 284S540 270 640 296V340H0Z", "#dbe6f6") + g5(74, 296, 1, p5("M-34 0L0 -54L34 0Z", "#c9a06a") + p5("M-6 0L0 -26L8 0Z", "#ffcf6b") + p5("M-6 -60L0 -48M7 -61L0 -48", "none", "#7a5230", 3)) + t5(400, 64, "Boahji", { s: 15, f: "#fff6cf" }) + t5(376, 250, "Sarvvis", { s: 15, f: "#dbe6ff" }) + t5(530, 262, "Gállábártnit", { s: 15, f: "#ffe08a" })), 600, "Stjernehimmel over et telt. Mellom stjernene er det tegnet en stor reinokse. Bak den er det tre stjerner på rad. Høyt oppe står én klar stjerne."); };
// Padda på tromma foran himmelporten
const paddebilde = () => ark5(600, 300, klipp5(r5(0, 0, 600, 300, "#000", 12), r5(0, 0, 600, 300, "#f6d9a6") + p5("M0 0H600V120C480 90 380 130 300 104S120 90 0 124Z", "#f1c27a") + [[70, 250, 90], [190, 276, 110], [330, 262, 90], [470, 270, 120], [580, 250, 80]].map(([x, y, r]) => e5(x, y, r, r * .42, "#fff8ea")).join("") + g5(420, 0, 1, r5(-96, 60, 26, 170, "#b5382c") + r5(70, 60, 26, 170, "#b5382c") + r5(-70, 84, 140, 146, "#8f2a22") + p5("M0 84V230", "none", "#5e1a16", 3) + [-46, -20, 20, 46].map(x => [108, 140, 172, 204].map(y => c5(x, y, 4.500, "#f0c453")).join("")).join("") + p5("M-140 66C-100 50 -70 30 -60 14H60C70 30 100 50 140 66C120 70 108 66 98 62H-98C-108 66 -120 70 -140 66Z", "#2f6e5e") + p5("M-60 14H60L54 4H-54Z", "#245648")) + g5(196, 0, 1, p5("M-58 176L-40 250M58 176L40 250", "none", "#7a4a26", 8) + r5(-62, 128, 124, 76, "#c23f1c", 14) + e5(0, 132, 62, 17, "#fbeed2", `stroke="#7a2a16" stroke-width="5"`) + [-44, -15, 15, 44].map(x => c5(x, 166, 4.500, "#f0c453")).join("")) + F.dyr("padde", { x: 140, y: 58, b: 112, snu: true, skygge: false }) + F.dyr("krabbe", { x: 20, y: 206, b: 74, skygge: false }) + F.dyr("bie", { x: 262, y: 66, b: 38, snu: true, skygge: false }) + F.dyr("bie", { x: 290, y: 110, b: 32, snu: true, skygge: false }) + F.dyr("rev", { x: 266, y: 204, b: 100, snu: true, skygge: false }) + F.dyr("bjorn", { x: 462, y: 184, b: 124, skygge: false })), 560, "Ei padde sitter på ei stor tromme foran en rød port på en sky. Rundt den er det ei krabbe, to bier, en rev og en bjørn.");

BOKER["norsk-5"].mer = [...(BOKER["norsk-5"].mer || []), () => [
  {
    navn: "Stemmer",
    laer: ["Kjenne igjen noen dialekter og sammenligne dem med ditt eget talespråk", "Lese enkel svensk og dansk", "Forstå vanlige nynorske ord i hele tekster", "Skrive en liten tekst på nynorsk", "Uttale samiske navn og kjenne noen samiske ord", "Lese fortellinger fra samisk kultur og fra andre land, og snakke om verdiene i dem"],
    inn: [
      { les: "Dag 7", av: "Søndag 21. februar", tekst: `Sola sto rett inn gjennom kjøkkenvinduet og viste alle fingermerkene. For første gang på en uke kunne de se hele Vindskaret. Det lå der så hvitt og rent at det var vanskelig å tro at det hadde hylt.

«Ned te vedskjulet», sa Bergljot. «Itj en meter lenger. Hør.»

De hørte. Langt borte sa det *vrumm*, som når noen flytter en diger kommode i etasjen over.

«Det va snøen i Lidalen», sa hun. «Han e itj ferdig.»

De fikk måkt fram solcella, og klokka ni satte Bergljot radioen midt på bordet. Hver søndag i februar melder alle hyttene i fjellet seg, én etter én, så ingen blir glemt. Det ble en underlig stund. På seks dager hadde de bare hørt hverandre og damen fra Røde Kors, og nå var stua plutselig full av folk.

Etterpå fant Sunniva fram arket fra den femte hytteboka. «I dag les vi heile», sa hun.

Bergljot tok jakka fra knaggen. «Æ ska måk av solcella», sa hun.

«D-den er måkt», sa Mattis.

Men døra hadde alt gått igjen.` },
      { tenk: "Hvorfor går Bergljot ut akkurat nå? Finn to forklaringer: én hvis solcella er viktig, og én hvis den ikke er det.", svar: "For eksempel: Det kan ha kommet mer snø på den. Eller hun vil ikke være der når eventyret blir lest. Mattis sier at solcella alt er måkt, så den andre forklaringen er mest sannsynlig.", linjer: 3 }
    ],
    del: [
      {
        navn: "Fem stemmer på radioen", ferd: ["l5-dialekter"], km: "KM14178 KM14179", antall: [1, 1, 1, 1, 1],
        inn: [
          `Idris skrev ned det som ble sagt i radioen, *slik han hørte det*. Les høyt, og prøv å høre stemmene.`,
          { les: "Radioringen", av: "Søndag klokka ni", f: radiofigur(), t: "Fem hytter i samme fjell. Gjestene kommer fra hele landet.", tekst: `**Krokbu:** «Krokbu her, vi e fem stykka fra Tromsø! Æ ska ikkje klage, men no har han blåst i seks daga, og æ har hatt kjeks til frokost i fire. Over!»

**Blåfonn:** «God morgon frå Blåfonn. Eg heiter Torunn, og me har det bra. Men eg veit ikkje kor me har gjort av skiene. Dei står under snøen ein stad. Over.»

**Granlibua:** «Ja, dette er Granlibua. Je er åleine her, så je har itte så mye å si. Men je har kaffe. Over.»

**Skardhytta:** «Hei! Vi kommer oss ikkje ud, og nå er kaga slutt. Over.»

**Stormbu:** «Stormbu her», sa Bergljot. «Vi e ni og ei bikkje. Æ har itj tenkt å send nån herfra før i morra. Over og ut.»` },
          `Alle snakker norsk, og alle forstår hverandre. Likevel låter ingen likt. Måten folk snakker på der de kommer fra, heter **dialekt**. Alle har en, også du.

Vil du gjette hvor noen kommer fra, lytter du først etter to ord som nesten alltid dukker opp: **jeg** og **ikke**.`,
          { f: dialektkart(), t: "Et grovt kart. Dialektene følger ikke grensene til fylkene, og det finnes mange unntak. (Kart: Kartverket, CC BY 4.0, forenklet.)", stor: true },
          `Både Tromsø og Trondheim sier *æ*. Da må du ha det andre ordet også: *Æ veit ikkje* peker mot nord, og *æ veit itj* peker mot Trøndelag. **Ett ord er et hint. To ord er et spor.**`,
          { tab: [["Lytt etter", "Hva du kan høre", "Hvor er det vanlig?"], ["**Spørreord**", "*ka, kem, kor, korsen* i stedet for *hva, hvem, hvor, hvordan*", "Nord-Norge, Trøndelag, Vestlandet"], ["**Skarre-r**", "r-en lages i halsen, som i fransk", "Bergen, Stavanger, Kristiansand og mange steder rundt"], ["**Tykk l**", "tunga slår i munnen: *sol, gul, dal*", "store deler av Østlandet og Trøndelag"], ["**Bløte konsonanter**", "p, t, k blir b, d, g: *kake* blir *kage*", "ytterst på Sørlandet og litt oppover vestkysten"], ["**Andre ord**", "*jente* kan hete *jinte, taus, veikje* eller *jænte*", "Spør noen som er gamle!"]], t: "Flere spor" },
          { eks: "Hvor kommer denne personen fra? *«Æ skjønne itj ka du meine.»*", los: ["*Æ* betyr *jeg*. Da er vi i Trøndelag eller Nord-Norge.", "*Itj* betyr *ikke*. Det sier de i Trøndelag.", "*Ka* for *hva* sier de begge steder, så det hjelper oss ikke videre.", "**Svar:** Trolig Trøndelag."] },
          `### En stemme er en del av den du er
Hør hva Herman svarte da Idris spurte om han alltid har snakket bergensk.`,
          { les: "Da bestemor ikke kjente meg igjen", av: "Herman, fortalt over kaffekoppen", tekst: `Jeg var ti år da vi flyttet fra Bergen til Lillestrøm. Den første dagen i ny klasse sa jeg: «Eg heter Herman, og eg har ikkje gymtøy.» Det ble latter. Ikke slem latter, tror jeg nå. Men det visste jeg ikke da.

Resten av uka sa jeg nesten ingenting. Jeg hørte etter. *Jæ*, sa de. *Ikke. Skoa.* Jeg øvde på badet med låst dør. R-en var verst. Den satt langt bak i halsen som en bit knekkebrød, og jeg måtte flytte den fram med makt.

I november var jeg ferdig. Ingen lo lenger. Jeg hørtes ut som alle andre.

Så ringte bestemor fra Bergen, og jeg tok telefonen og sa hei.

«Hei», sa hun høflig. «Er Herman der?»

Jeg ble stående helt stille.

«Det e *meg*, bestemor», sa jeg, og r-en falt på plass i halsen av seg selv.

«Der var du», sa hun.

Nå snakker jeg bergensk med alle. Noen ganger hermer dere etter meg, og det gjør ingenting. Da snakker jeg bare litt tydeligere.` },
          { visste: "I denne boka er det meste av det Herman sier, skrevet på bokmål, mens Bergljot snakker trøndersk på papiret. Slik er det i mange bøker. Den som skriver, velger hvilke stemmer vi skal *høre*. Bla tilbake til kapittel 1 og les replikkene til Herman høyt med skarre-r. Blir han en annen?" },
          `### Naboene våre
Norsk, svensk og dansk ligner så mye at vi ofte kan snakke sammen uten å bytte språk. Her er samme setning tre ganger:`,
          { tab: [["Norsk", "Svensk", "Dansk"], ["Jeg vet ikke hva jenta heter.", "Jag vet inte vad flickan heter.", "Jeg ved ikke, hvad pigen hedder."], ["kake, mat, ut", "kaka, mat, ut", "kage, mad, ud"], ["morsom", "kul, rolig", "sjov"]], t: "Se på *kage, mad, ud*. Hvilken norsk dialekt ligner det på?" },
          `Noen ord ser kjente ut, men lurer oss. På svensk betyr *rolig* morsom, og *glass* er iskrem. På dansk er *frokost* det du spiser midt på dagen, og en som er *rar*, er snill og hyggelig.

Her begynner to berømte bøker. Les høyt, sakte, og gjett deg fram:`,
          { les: "Svensk: Nils Holgersson", av: "Selma Lagerlöf, 1906", tekst: `Det var en gång en pojke. Han var så där en fjorton år gammal, lång och ranglig och linhårig. Inte stort dugde han till: han hade mest av allt lust att sova och äta, och därnäst tyckte han om att ställa till odygd.` },
          { les: "Dansk: Den grimme ælling", av: "H.C. Andersen, 1843. Skrevet med dagens rettskriving.", tekst: `Der var så dejligt ude på landet; det var sommer, kornet stod gult, havren grøn, høet var rejst i stakke nede i de grønne enge, og der gik storken på sine lange, røde ben og snakkede ægyptisk, for det sprog havde han lært af sin moder.` },
          { feil: "Mange tror at noen dialekter er penere, mer riktige eller smartere enn andre.", rett: "Ingen dialekt er feil. De har bare forskjellige regler, og alle kan brukes til å si noe klokt eller noe tullete. Ler du av måten noen snakker på, ler du av bestemoren deres også." },
          { gjor: "**Dialektkart over folk du kjenner.** Spør fem personer om lov til å notere hva de sier for *jeg, ikke, hva, hvordan* og *å leke*. Velg gjerne én som er over 60 år, og én som har lært norsk som voksen. Lag en tabell. Hvem ligner mest på deg? Hvor har de bodd?" },
          { snakk: "Herman la bort dialekten sin for å passe inn. Hva fikk han, og hva mistet han? Har du noen gang endret måten du snakker eller skriver på for å bli med i en gjeng?" }
        ],
        oppg: [
          O(1, "Hvem av stemmene i radioringen sier *æ*? Hvilket ord må du se på for å skille dem fra hverandre?", "Krokbu og Stormbu (Bergljot). Se på ordet for *ikke*: Krokbu sier *ikkje*, og Bergljot sier *itj*."),
          O(2, "Skriv det Granlibua sier, på bokmål.", "Ja, dette er Granlibua. Jeg er alene her, så jeg har ikke så mye å si. Men jeg har kaffe. Over.", { linjer: 3 }),
          O(3, "Hva ville du ha sagt i radioen? Skriv to setninger slik du *snakker*, ikke slik du vanligvis skriver. Bruk ordene *jeg* og *ikke*.", "Du vurderer selv. Les det høyt. Hørtes det ut som deg?", { linjer: 3 }),
          O(4, "Oversett begynnelsen på *Nils Holgersson* til norsk. Hva tror du *ställa till odygd* betyr?", "Det var en gang en gutt. Han var sånn omtrent fjorten år gammel, lang og ulenkelig og lyshåret. Han dugde ikke til stort: Han hadde mest av alt lyst til å sove og spise, og nest etter det likte han å finne på ugagn. *Ställa till odygd* er å gjøre ugagn eller rampestreker.", { linjer: 6 }),
          O(5, "Forklar slutten på fortellingen til Herman. Hva mener bestemoren med «Der var du»? Sammenlign med et sted du føler at du kan snakke helt som deg selv.", "For eksempel: Hun hadde hele tida snakket med Herman, men kjente ham ikke igjen før han brukte sin egen stemme. For henne er dialekten en del av ham.", { linjer: 6 })
        ]
      },
      {
        navn: "Rypa som gjekk", ferd: ["l5-nynorsk"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Norge har **to norske skriftspråk**: bokmål og nynorsk. De er like mye verdt, og du skal kunne lese begge.

Hvorfor to? I flere hundre år skrev folk i Norge dansk, fordi landet var i union med Danmark. Etter 1814 ville mange ha et eget språk. Noen gjorde dansken norskere, litt etter litt. Det ble til bokmål. Andre ville begynne med det folk faktisk *sa*. I 1840-årene reiste bondesønnen **Ivar Aasen** fra Ørsta gjennom landet, fra gard til gard, og skrev ned ord fra dialektene. Av dem bygde han et skriftspråk. Det ble til nynorsk.

Derfor er nynorsk ofte lettest når du leser det **høyt**. Mange av ordene har du hørt før.`,
          { tab: [["Bokmål", "Nynorsk", "Husk"], ["jeg, ikke, hun", "eg, ikkje, ho", "De tre du møter oftest"], ["hva, hvem, hvor, hvorfor, hvordan", "kva, kven, kvar, kvifor, korleis", "hv blir ofte kv"], ["se, vet, drøm, høre", "sjå, veit, draum, høyre", "ofte to vokaler: ei, au, øy"], ["noen, noe, mye, bare", "nokon, noko, mykje, berre", "Si dem høyt!"], ["nå, dere, de", "no, de, dei", "**Pass på!** Se under."]], t: "Ord du får bruk for i de neste tekstene" },
          { feil: "*No* og *de* lurer nesten alle. «No kjem de» blir lest som «Nei, kommer de».", rett: "**No** betyr *nå*. **De** betyr *dere*, og **dei** betyr *de*. «No kjem de» er altså «Nå kommer dere»." },
          { regel: "**1.** Les hele setningen før du stopper.\n\n**2.** Si det ukjente ordet høyt. Ligner det på et ord du har hørt, i din dialekt eller i en annen?\n\n**3.** Bruk ordene rundt. Hva *må* det bety for at setningen skal henge sammen?\n\n**4.** Fant du det ikke? Slå opp i Nynorskordboka. Den ligger gratis på ordbøkene.no.", navn: "Når du ikke forstår et ord" },
          `Sunniva kommer fra Sogn, og det gjør dette sagnet også. Hun har hørt det så mange ganger at hun skrev det ned uten å slå opp noe.`,
          { f: dalbilde(), t: "Steinen ved inngangen til dalen" },
          { les: "Jostedalsrypa", av: "Segn frå Sogn, skriven av Sunniva", tekst: `For nesten sju hundre år sidan kom svartedauden til Noreg. Sjukdomen følgde skipa og vegane, og gard etter gard vart tom.

Inst i Sogn ligg Jostedalen, ein trong dal under ein stor isbre. Dit flykta nokre familiar, blir det sagt. Dei avtala at ingen skulle få kome inn i dalen før sjukdomen var over. Brev skulle leggjast under ein stor stein nede ved vegen. Han vart kalla Brevsteinen.

Likevel kom sjukdomen. Kanskje låg han i eit brev.

Lenge etterpå kom det folk frå nabobygda over fjellet. Husa stod der, men det kom ingen røyk frå pipene. Kyrne gjekk lause i skogen. Då såg dei spor i graset, små spor etter berre føter.

Dei fann ei jente. Ho sprang frå dei, lett og sky som ein fugl. Då dei endeleg fekk tak i henne, var det berre nokre få ord dei forstod. «Mor», sa ho. Og så: «Vetle rjupa.» Det betyr *vesle rypa*. Kanskje var det det mora hadde kalla henne.

Ho hadde klart seg heilt aleine. Dei tok henne med heim, ho voks opp, og ho fekk ein familie. Dei som var i slekt med henne, vart kalla Rypeætta.` },
          { eks: "Hva betyr *inst* i «Inst i Sogn ligg Jostedalen»?", los: ["Les hele setningen: *Inst i Sogn ligg Jostedalen, ein trong dal under ein stor isbre.* Det handler om *hvor* dalen ligger.", "Si ordet høyt. *Inst* ligner på *innerst*.", "Passer det? *Innerst i Sogn ligger Jostedalen.* Ja, en trang dal under en bre ligger gjerne langt inne.", "**Svar:** innerst"] },
          `Er det sant? Sagnet ble trykt første gang i 1833, nesten fem hundre år etter at det skulle ha skjedd. De som forsker på det, tror ikke at det har hendt akkurat slik. Men svartedauden var sann, og mange garder ble virkelig stående tomme.

### Arket fra 1967
Så leste Sunniva det andre, det som Anna Lid hadde skrevet. Du har fått vite hvordan det slutter. Her er hele.`,
          { les: "Rypa som gjekk", av: "Fortalt av ei som ikkje ville skrive. Skrive ned av A. Lid.", tekst: `Det var ein gong ei rype som ikkje flaug.

Ho hadde venger som dei andre, og fjører heilt ut på tærne. Men når flokken letta, vart ho ståande att på bakken.

«Kvifor flyg du ikkje?» spurde dei andre.

«Eg går», sa rypa.

Det var sant, men det var ikkje heile sanninga. Kvar morgon før det vart lyst, hadde ho hoppa frå den same tua, og kvar gong fekk ho berre snø i nebbet. Det sa ho ikkje til nokon. Ho sa at ho hadde vondt i ein fot, eller at ho likte utsikta nedanfrå.

Dei andre flaug til neste dal på to minutt. Rypa brukte heile dagen. Ho gjekk rundt steinane og over bekkene, og ho lærte kvar isen var trygg, og kvar det var le når det bles. Bak henne låg spora, tre små strekar og tre til. Bak dei andre låg snøen glatt. Ingen kunne sjå at dei hadde vore der.

Så kom den vinteren alle snakka om etterpå. Flokken sat langt heimanfrå og åt bjørkeknoppar då det vart mørkt midt på dagen. Vinden kom frå to kantar samtidig. Dei som letta, vart slengde ned att.

«Kvar er heim?» ropa dei. Ingen svara. Dei hadde berre sett vegen ovanfrå.

Då stakk den eldste rypa hovudet ned i le av ein stein. Der, der vinden ikkje fekk tak, låg det tre små strekar i snøen. Og tre til.

«Det er spor», sa ho. «Nokon har gått her.»

Og så gjorde flokken noko han aldri hadde gjort før. Han gjekk. Den eine etter den andre følgde dei spora, rundt den store steinen, over bekken der isen var trygg, og inn under berget.

Der sat rypa. Ho hadde grave plass i snøen til alle saman.

«De vart lenge», sa ho.

Det var stilt ei stund. «Vi trudde ikkje at du *kunne* flyge», sa den yngste.

Rypa såg ned på føtene sine. Så såg ho opp.

«Æ flyg itj», sa ho. «Æ går.»

Det var fyrste gongen ho sa det høgt. Ingen lo.

Den vinteren lærte rypene å gå. Og på vegger og steinar rundt om på fjellet står det:

*Den som flyg, er fort framme. Den som går, set spor.*` },
          { f: rypebilde(), t: "«Nokon har gått her.»", stor: true },
          `Sunniva la ned arket. Det var bare ovnen som sa noe.

«Det er feil i det», sa Idris. «Anna Lid var fra Jølster. Hun skriver *eg*. Hun har skrevet *eg* før i samme eventyr. Hvorfor står det *æ* der?»

«Kanskje hun glemte seg», sa Kasper.

«En lærer?» sa Linh.

Det var Risten som svarte. Hun oversetter bøker og har tenkt på slikt i tjue år. «Noen ganger er det *ett* ord du ikke får til å bytte ut. Du ser at det ikke passer. Men bytter du det, blir den som snakker, borte.»

Ylva fant fram hytteboka og slo opp på 18. februar. Rypa med for mange tær sto der den alltid hadde stått, med den ene foten i været. «Jeg trodde hun skulle til å fly», sa Ylva. «Men hun *går*.» Så la hun fingeren på navnene. Oslo. Oslo. Jølster. Ved det fjerde stoppet den.

Ute skrapte ei snøskuffe mot solcella, fram og tilbake, enda det ikke var mer snø der. Alle hørte det, og alle tenkte det samme, og ingen sa det.

Kasper hadde fått røde ører. «Jeg gjør sånn selv», sa han plutselig. «Når det er noe jeg ikke får til. Jeg finner på noe morsomt, så ingen skal spørre.»

«Hvis noen har v-ventet i seksti år med å si noe», sa Mattis, «så må hun f-få si det selv.»`,
          { tenk: "Hvor i landet kommer den som fortalte eventyret, fra? Hvem av de fire navnene i hytteboka peker det mot?", svar: "*Æ flyg itj* er trøndersk. Det peker mot Olav Moen fra Trondheim, eller mot noen som var sammen med ham.", linjer: 3 }
        ],
        oppg: [
          O(1, "Hva betyr ordene i eventyret?\n\na) kvifor b) nokon c) berre d) fyrste e) heim", "a) hvorfor b) noen c) bare d) første e) hjem"),
          O(1, "Hvem sier dette i «Rypa som gjekk»?\n\na) «Nokon har gått her.» b) «De vart lenge.» c) «Vi trudde ikkje at du kunne flyge.»", "a) den eldste rypa b) rypa som går c) den yngste"),
          O(2, "«De vart lenge», sier rypa. Hvem er *de*? Skriv setningen på bokmål.", "*De* betyr *dere*, altså flokken. På bokmål: «Dere ble lenge (borte)», eller «Dere brukte lang tid»."),
          O(3, "Hva var det rypa ikke fortalte de andre? Hva sa hun i stedet?", "At hun hadde prøvd å fly hver morgen uten å få det til. Hun sa at hun hadde vondt i en fot, eller at hun likte utsikten nedenfra.", { linjer: 3 }),
          O(4, "Hvorfor kunne rypa som gikk, finne hjem i stormen, mens de andre ikke kunne det?", "Hun hadde gått på bakken og kjente hver stein, bekk og le. De andre hadde bare sett veien ovenfra, og ovenfra så de ingenting i stormen.", { linjer: 3 }),
          O(5, "«Jostedalsrypa» og «Rypa som gjekk» handler begge om spor og om å klare seg alene. Hva er likt, og hva er forskjellig? Hvilken av dem er et sagn, og hvilken er et eventyr? Begrunn.", "For eksempel: I begge er noen alene, og andre finner fram på grunn av spor. «Jostedalsrypa» er et sagn: Det er knyttet til et bestemt sted og en bestemt tid og ble fortalt som sant. «Rypa som gjekk» er et eventyr: Dyrene snakker, og stedet og tida er ikke bestemt.", { linjer: 6 }),
          O(5, "Rypa sier det samme to ganger: først «Eg går», og til slutt «Æ flyg itj. Æ går.» Hva er forskjellen?", "For eksempel: Første gang skjuler hun noe. Andre gang sier hun hele sannheten, og hun sier det med sin egen stemme.", { linjer: 5 })
        ]
      },
      {
        navn: "Skriv nynorsk sjølv", km: "KM14175",
        inn: [
          `«Må man komme fra Sogn for å skrive sånn?» spurte Kasper.

«Nei», sa Sunniva. «Du må berre tole å skrive litt feil dei første gongene.»

Den målformen du ikke skriver til vanlig, heter **sidemål**. Er bokmål det vanlige for deg, øver du på nynorsk her. Skriver du nynorsk til vanlig, gjør du det motsatte: Du skriver oppgavene på bokmål, og du har et stort forsprang.

Du trenger ikke kunne alt på en gang. Ta ett trinn om gangen.`,
          { regel: "**Trinn 1. Bytt småordene.** jeg → eg, ikke → ikkje, hva → kva, en → ein, et → eit, fra → frå. Da ser teksten alt nynorsk ut.\n\n**Trinn 2. Rett verbene.** Se tabellen.\n\n**Trinn 3. Rett substantivene i flertall.** Gutter blir *gutar*, og fugler blir *fuglar*.\n\n**Trinn 4. Les høyt og slå opp.** Ordbøkene.no viser hvordan ordet bøyes.", navn: "Fire trinn" },
          { tab: [["", "Bokmål", "Nynorsk"], ["**Verb på -ar**", "kaster – kastet", "kastar – kasta"], ["", "lager – laget", "lagar – laga"], ["**Verb på -er**", "hører – hørte", "høyrer – høyrde"], ["**Korte i nåtid**", "kommer – kom", "kjem – kom"], ["", "ligger – lå", "ligg – låg"], ["", "skriver – skrev", "skriv – skreiv"], ["**Må læres**", "vet, sier, spør, går", "veit, seier, spør, går"]], t: "Mange verb mister endelsen i nåtid" },
          { tab: [["Kjønn", "Én", "Den ene", "Flere", "Alle"], ["hankjønn", "ein gut", "guten", "gut**ar**", "gut**ane**"], ["hunkjønn", "ei jente", "jenta", "jent**er**", "jent**ene**"], ["intetkjønn", "eit hus", "huset", "hus", "hus**a**"]], t: "Substantiv på nynorsk. Noen få ord går andre veier, og da spør du ordboka." },
          `Og så er det en ting som er annerledes enn du kanskje er vant til. På nynorsk er ting *han* eller *ho*, ikke *den*: *Kvar er boka? **Ho** ligg her. Kvar er steinen? **Han** ligg der.*

Her er det første Kasper skrev. Sunniva fikk bare lov til å gi hint.`,
          marg5([["Eg **heter** Kasper, og eg kan **ikke** lage graut.", "Småordene. To av dem er bokmål ennå."], ["I går **laget** eg **den** likevel.", "Verbet: Hva blir *laget*? Og grauten er hankjønn. Hva skal *den* være?"], ["**Guttene** og jentene åt kvar si skei. Så sa dei takk og gjekk.", "*Åt* er helt riktig, bra! Flertall av *gut*?"], ["No **ligger** resten ute til **fuglene**. Dei har heller ikkje sagt noko.", "Kort i nåtid. Og fugl går som gut. Slutten er kjempegod."]], "", "Kaspers første forsøk, med Sunnivas hint"),
          { les: "Graut", av: "Kasper, etter retting", tekst: `Eg heiter Kasper, og eg kan ikkje lage graut. I går laga eg han likevel. Gutane og jentene åt kvar si skei. Så sa dei takk og gjekk. No ligg resten ute til fuglane. Dei har heller ikkje sagt noko.` },
          { feil: "Noen setter *-a* og *au* overalt og håper at det blir nynorsk: *Eg kasta ballan mot bauksa.*", rett: "Nynorsk har regler, akkurat som bokmål. Er du usikker, slå opp ett ord om gangen: *Eg kasta ballen mot buksa.*" },
          `Sunniva skrev et dikt samme kveld. På skolen er hun den eneste i klassen som har nynorsk.`,
          { les: "To bokstavar", av: "Sunniva", dikt: true, tekst: `Når eg ringjer heim til Sogn,
seier mormor:
No høyrest du ut som deg sjølv.
Då har eg ikkje sagt anna enn hei.

På skulen les eg *jeg*.
Eg skriv *eg*.
Det er to bokstavar,
og begge er mine.` },
          `### Slik så nynorsk ut før
Språk forandrer seg. Sommeren 1860 gikk **Aasmund Olavsson Vinje** til fots mot Trondheim. I fjellet ved Rondane så han et landskap som minnet ham om det han kjente fra han var ung, og han skrev:`,
          { les: "Ved Rundarne (første del)", av: "Aasmund Olavsson Vinje, 1861", dikt: true, tekst: `No seer eg atter slike Fjøll og Dalar,
som deim eg i min fyrste Ungdom saag,
og sama Vind den heite Panna svalar;
og Gullet ligg paa Snjo, som fyrr det laag.` },
          `Den gang het nynorsk *landsmål*, *å* ble skrevet *aa*, og substantivene hadde stor bokstav. Les det høyt to ganger. *Atter* betyr igjen, *deim* betyr dem, *fyrr* betyr før, og *svalar* betyr kjøler. Hva tror du gullet på snøen er?`,
          { eks: "Skriv om til nynorsk: *Hun vet ikke hvorfor hundene ligger ute.*", los: ["**Småord:** *hun* → *ho*, *ikke* → *ikkje*, *hvorfor* → *kvifor*.", "**Verb:** *vet* → *veit*, *ligger* → *ligg*.", "**Substantiv:** *hund* er hankjønn. *Hundene* → *hundane*.", "**Svar:** *Ho veit ikkje kvifor hundane ligg ute.*"] }
        ],
        oppg: [
          O(1, "Skriv på nynorsk: a) jeg b) ikke c) hva d) hvem e) noen f) nå", "a) eg b) ikkje c) kva d) kven e) nokon f) no"),
          O(2, "Skriv i flertall på nynorsk, både flere og alle:\n\na) ein bil b) ei bok (pass på vokalen!) c) eit tre d) ein stein", "a) bilar – bilane b) bøker – bøkene c) tre – trea d) steinar – steinane"),
          O(2, "*Han* eller *ho*? Bruk riktig ord på nynorsk.\n\na) Kvar er jakka? … heng der. b) Kvar er sekken? … ligg ute. c) Kvar er skeia? … er i skuffa.", "a) Ho b) Han c) Ho"),
          O(3, "Skriv om til nynorsk:\n\na) Jeg hører noe. b) Hvem kommer? c) Guttene kastet snøballer. d) Hva sier du?", "a) Eg høyrer noko. b) Kven kjem? c) Gutane kasta snøballar. d) Kva seier du?", { linjer: 4 }),
          O(4, "Hva tror du Sunniva mener med «Det er to bokstavar, og begge er mine»? Sammenlign med det Herman fortalte om bestemoren sin.", "For eksempel: *Eg* er hennes eget ord for seg selv, både når hun snakker, og når hun skriver. Hun vil ikke bytte det ut selv om alle andre skriver *jeg*. Herman byttet ut måten han snakket på, og da kjente ikke bestemoren ham igjen.", { linjer: 5 }),
          O(5, "Skriv seks til åtte setninger på sidemålet ditt om noe du har laget, ødelagt eller mistet. Følg de fire trinnene, og la en annen gi deg hint i margen, ikke svar.", "Du vurderer selv. Sjekk hvert verb og hvert substantiv i flertall i ordboka.", { linjer: 9 })
        ]
      },
      {
        navn: "Navn som er kart", ferd: ["l5-samisk"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Linh hadde ropt på hunden i en uke før hun spurte hva navnet betyr. «*Muohta* er snø», sa Risten. «Hun er den eneste snøen som kommer når du roper.»

Risten er fra Kárášjohka, som også heter Karasjok. Hjemme snakker hun **nordsamisk**. Det finnes flere samiske språk, og i Norge er nordsamisk, lulesamisk og sørsamisk mest i bruk. Samisk er ikke en norsk dialekt. Det er i slekt med finsk. Samene bor i Norge, Sverige, Finland og Russland, og hele området heter *Sápmi*. I Norge er samisk og norsk likeverdige språk.

### Noen nye bokstaver
Nordsamisk har bokstaver du ikke finner i det norske alfabetet. Kan du dem, kan du lese navnene riktig.`,
          { tab: [["Bokstav", "Slik høres den ut", "Finn den i"], ["**č**", "tsj", "čakča (høst)"], ["**š**", "sj", "Kárášjohka"], ["**ŋ**", "ng, som i *lang*", "Porsáŋgu (Porsanger)"], ["**đ**", "th, som i engelsk {en:that}", "ođđa (ny)"], ["**ŧ**", "th, som i engelsk {en:thing}", "Ikke så vanlig, men den finnes."], ["**á**", "en lang, åpen a", "áhkku (bestemor)"]], t: "Haken gir en sj-lyd. Streken gir en th-lyd." },
          { regel: "Trykket ligger på den **første** stavelsen: **BU**-res, **GII**-tu, **KÁ**-rášjohka.\n\nTa det sakte første gang, del i stavelser, og spør gjerne: «Sier jeg det riktig?» Det er en fin ting å spørre om.", navn: "Slik sier du det" },
          `### Navnet forteller hvordan det ser ut
Mange samiske stedsnavn er satt sammen av to ord. Det siste ordet sier hva slags sted det er. Kan du noen få av dem, er navnet nesten et kart.`,
          { tab: [["Landskap", "Betyr", "Første del", "Betyr"], ["johka", "elv", "guolli (guolle-)", "fisk"], ["jávri", "innsjø", "boazu (boazo-)", "rein"], ["várri", "fjell", "guhkes", "lang"], ["njárga", "nes", "čáhci (čáhce-)", "vann"], ["suolu", "øy", "", ""], ["vuotna", "fjord", "", ""]], t: "Byggeklosser til navn" },
          { f: samiskkart(), t: "Et kart med tre navn. Tegneren har funnet på stedet, men navnene er bygd slik ekte navn er bygd." },
          { eks: "Byen Vadsø heter *Čáhcesuolu* på nordsamisk. Hva betyr det?", los: ["Del navnet i to: *čáhce* + *suolu*.", "*Suolu* er øy. Da vet vi hva slags sted det er.", "*Čáhci* er vann.", "**Svar:** Vannøya. Det norske navnet kommer av det gamle navnet *Vatnsøy*, og det betyr det samme! Trolig heter øya det fordi det gikk an å hente drikkevann der."] },
          `Mange steder har både norsk og samisk navn, og noen har kvensk navn i tillegg. Ofte er det samiske navnet det eldste. På skiltet står de side om side.

Personnavn kan også fortelle noe. Noen har navnet til faren foran sitt eget: *Ánte Niillas* er Niillas, sønn av Ánte.

### Et navn på en knagg`,
          { les: "Knaggen", av: "Risten", tekst: `Den første dagen på skolen sto det KRISTIN over knaggen min.

Læreren hadde funnet navnet mitt på lista, Risten, og trodd at noen hadde skrevet feil. Så hadde hun rettet det. Hun var snill. Hun hadde tegnet en liten sol ved siden av.

Jeg sa ingenting. Jeg var seks år og tenkte at det kanskje var slik det var å gå på skolen, at man fikk et nytt navn.

Áhkku hadde fulgt meg. Hun ble stående foran knaggen lenge. Da hun selv var barn, var det ikke lov å snakke samisk på skolen, ikke engang i friminuttene. Det visste jeg ikke da. Jeg så bare at hun lette etter noe i veska.

Det var en penn. Hun strøk over K-en, så forsiktig at det nesten ikke syntes. Så gjorde hun den siste I-en om til en E.

«Unnskyld», sa læreren, som kom ut i gangen. «Er det så nøye med et par bokstaver?»

«Nei», sa áhkku. «Derfor kan vi vel bruke de riktige.»

Læreren ble rød. Så gikk hun inn og hentet et nytt ark, og denne gangen skrev hun av etter meg.

Sola tegnet hun på nytt. Den ble større.` },
          `Det áhkku opplevde som barn, skjedde med mange. I over hundre år prøvde staten å få samer og kvener til å bruke bare norsk. Det kalles **fornorsking**. Mange mistet språket sitt. I dag har samiske barn rett til opplæring i samisk, og mange lærer språket som besteforeldrene måtte slutte med.`,
          { tab: [["Nordsamisk", "Norsk", "Nordsamisk", "Norsk"], ["bures", "hei", "okta", "1"], ["giitu", "takk", "guokte", "2"], ["beana", "hund", "golbma", "3"], ["girji", "bok", "njeallje", "4"], ["áhkku", "bestemor", "vihtta", "5"]], t: "Lær ti ord av Risten" },
          { visste: "Samefolkets dag er 6. februar. Den er lagt til datoen for det første store samiske møtet over landegrensene, som ble holdt i Trondheim i 1917. En av dem som tok initiativet, var Elsa Laula Renberg." },
          { feil: "Mange tror at det norske navnet er det ekte, og at det samiske er en oversettelse.", rett: "Det er ofte omvendt. *Karasjok* er for eksempel en norsk måte å skrive *Kárášjohka* på. Hør på slutten: *-jok* er *johka*, elv." }
        ],
        oppg: [
          O(1, "Se på kartet. Hvilket navn er en elv, hvilket er en innsjø, og hvilket er et nes?", "Guollejohka er en elv, Boazojávri er en innsjø, og Guhkesnjárga er et nes."),
          O(2, "Hva betyr de tre navnene på kartet?", "Guollejohka: Fiskeelva. Boazojávri: Reinvannet (Reinsjøen). Guhkesnjárga: Det lange neset (Langneset)."),
          O(2, "Hvor ligger trykket? Sett strek under stavelsen, og les ordene høyt: a) giitu b) jávri c) Kárášjohka d) Guovdageaidnu", "På den første stavelsen i alle: a) **gii**tu b) **jáv**ri c) **Ká**rášjohka d) **Guov**dageaidnu"),
          O(3, "Hvorfor sa ikke Risten noe da hun så feil navn på knaggen? Og hvorfor sa læreren «et par bokstaver»? Hva visste de to ikke om hverandre?", "For eksempel: Risten var seks år og trodde det skulle være slik. Læreren mente ikke noe vondt, men skjønte ikke at navnet var riktig, eller at det betydde mye for bestemoren, som hadde opplevd at språket hennes var forbudt på skolen.", { linjer: 5 }),
          O(4, "Finn stedsnavn der du bor. Hva betyr den siste delen (*-vik, -dal, -nes, -rud, -heim, -vann* …)? Forklar minst tre navn.", "For eksempel: *vik* er en liten bukt, *nes* er land som stikker ut i vann, *dal* er lavt land mellom fjell, *-rud* er en rydning i skogen, og *-heim* er et sted der folk bor.", { linjer: 6 }),
          O(5, "«Nei. Derfor kan vi vel bruke de riktige.» Forklar hvorfor det er et godt svar. Finn et annet sted i denne boka der et navn, eller mangelen på et navn, betyr mye.", "For eksempel: Hun er høflig, men sier at hvis et par bokstaver ikke er så farlig, er det heller ikke vanskelig å skrive dem riktig. Navnet som mangler i hytteboka fra 1967, er et annet sted.", { linjer: 7 })
        ]
      },
      {
        navn: "Under stjernene", km: "KM14184",
        inn: [
          `Klokka ni om kvelden kledde de på seg og gikk ut på trappa. Ikke lenger. Det var tretten minusgrader og ikke en sky. Risten pekte rett mot nord, på en stjerne som sto alene. «Den der flytter seg aldri», sa hun. «Resten er på jakt.»`,
          { les: "Den store jakta", av: "Etter samisk fortellertradisjon, gjenfortalt av Risten", f: jaktbilde(), t: "Slik kan du tenke deg stjernene", tekst: `Over himmelen løper Sarvvis. Han er en reinokse, så stor at geviret alene er et stjernebilde. Noen steder i Sápmi sier de at han er en elg. Han har løpt så lenge det har vært natt.

Bak ham kommer jegerne. Først tre brødre på ski, Gállábártnit. Det var de som fant opp skiene, sier noen. Du kan se dem om vinteren: tre klare stjerner på skrå rad. Så kommer Fávdna med buen sin. Den er så stor at andre folk har trodd at det var ei vogn. Og etter dem kommer ei gammel kone, også hun på ski, med to hundevalper. «Etter ham!» roper hun. «Får dere tak i ham, skal dere få det beste stykket!»

Men øverst står Boahji. Han går ikke på ski. Han står på samme sted hele natta med spent bue og venter på at Sarvvis skal komme nær nok.

Det må han ikke gjøre. For skyter Boahji, sier de gamle, da faller alle stjernene ned.

Derfor er det godt at Sarvvis er rask. Hver kveld begynner jakta på nytt. Hver morgen har han sluppet unna, og himmelen henger der den skal.` },
          `De sto en stund og så.

«Så vi heier på reinen?» sa Linh.

«Vi heier på at ingen vinner», sa Risten.

Du kan finne figurene selv. Boahji er **Polarstjerna**, Gállábártnit er de tre stjernene i **Orions belte**, og buen til Fávdna er den stjernegruppa som på norsk heter **Karlsvogna**.

### Hva er viktig i teksten?
En fortelling sier noe om hva folk har syntes er viktig. Det kalles **verdier**. De står sjelden rett ut. Du må lete etter dem i det som skjer.`,
          { tab: [["Spor i teksten", "Hva det kan fortelle om verdiene"], ["Himmelen er full av ski, buer, hunder og rein.", "Jakt og dyr var en del av livet. Folk kjente seg igjen der oppe."], ["Ingen skal vinne jakta.", "Man skal ikke ta alt. Verden holder så lenge det er balanse."], ["Ei gammel kone er med.", "De gamle hører til i flokken og kan noe de andre trenger."], ["Hver stjerne har en plass og en rolle.", "Kunnskap om naturen er livsviktig. Den som husket fortellingen, fant også veien og visste hva klokka var."]], t: "Fra spor til verdi" },
          { regel: "**1. Spør hva som er viktig** for personene i teksten. Hva er de redde for å miste?\n\n**2. Finn stedet** i teksten som viser det.\n\n**3. Sammenlign med deg selv.** Er det viktig for deg også?\n\n**4. Husk at en tekst ikke er et helt folk.** Samer er like forskjellige som andre. Noen har rein, de fleste har ikke, og noen kan ikke navnet på en eneste stjerne.", navn: "Når du leser etter verdier" },
          { eks: "Hvilken verdi finner du i «Knaggen»?", los: ["Hva er viktig? At navnet er riktig skrevet.", "Hvor ser vi det? Áhkku finner fram en penn i stedet for å gå hjem. Hun er høflig, men hun gir seg ikke.", "**Svar:** Språk og navn er noe du kan være stolt av. Og man kan si fra uten å være sint."] },
          `### Samiske stemmer på biblioteket`,
          { tab: [["Hvem", "Hva"], ["**Johan Turi** (1854–1936)", "Skrev *Muitalus sámiid birra* (Beretning om samene) i 1910. Det var den første boka på samisk skrevet av en same, om noe annet enn religion."], ["**Marry Áilonieida Somby** (født 1953)", "Skrev *Ámmul ja alit oarbmælli* i 1976, en av de aller første barnebøkene på samisk."], ["**Nils-Aslak Valkeapää**, kalt Áillohaš (1943–2001)", "Dikter, musiker og kunstner. Han fikk Nordisk råds litteraturpris i 1991 og joiket da OL åpnet på Lillehammer i 1994."]], t: "Spør etter dem, og spør hva som er nytt" },
          `En **joik** er en gammel samisk måte å synge på. Man sier ikke at man joiker *om* noen. Man joiker *noen*. Joiken er personen, eller fjellet, eller hunden. Har du fått din egen joik, har du fått noe andre kan hente fram når du er langt borte.`
        ],
        oppg: [
          O(1, "Les navnene høyt med trykk på første stavelse: *Sarvvis, Gállábártnit, Fávdna, Boahji*. Hvem av dem går på ski, og hvem står stille?", "Gállábártnit går på ski, og Boahji står stille. (Kona går også på ski.)"),
          O(2, "Hvorfor må ikke Boahji skyte?", "Da faller alle stjernene ned, sier fortellingen."),
          O(3, "Hvordan kan fortellingen hjelpe noen å finne veien om natta?", "Den lærer deg at Boahji, Polarstjerna, alltid står på samme sted, og det er mot nord. Når du finner den, kan du finne de andre himmelretningene også.", { linjer: 3 }),
          O(4, "«Vi heier på at ingen vinner.» Hva mener Risten? Finner du noe i verden i dag som det passer på?", "For eksempel: Det viktigste er at alt fortsetter. Tar man alt, blir det ingenting igjen. Det kan passe på fiske, jakt og bruk av natur.", { linjer: 5 }),
          O(5, "Lag ditt eget stjernebilde. Tegn åtte til tolv prikker, trekk streker mellom dem, og skriv en fortelling på en halv side om hvem det er, og hvorfor det står på himmelen. Fortellingen skal vise noe som er viktig der *du* kommer fra, uten å si det rett ut.", "Du vurderer selv. La noen lese den og gjette hva som er viktig for dem som bor der.", { fri: true })
        ]
      },
      {
        navn: "Fortellinger som har reist", km: "KM14176",
        inn: [
          `Den siste kvelden tok Linh sleiva. Bestemoren hennes heter Bà på vietnamesisk, i alle fall når det er Linh som roper. Det betyr nettopp bestemor. Hun har fortalt den samme historien hver gang det har vært tørt i kjøkkenhagen.`,
          { f: paddebilde(), t: "Padda foran porten. Tigeren har gjemt seg." },
          { les: "Padda som klaget til himmelen", av: "Folkeeventyr fra Vietnam, gjenfortalt av Linh", tekst: `Det hadde ikke regnet på tre år. Elva var blitt en vei, og jorda hadde så dype sprekker at man kunne miste sandalen sin i dem.

Padda satt på bunnen av det som hadde vært en dam. «Noen må si fra», sa den.

«Til hvem da?» spurte krabba.

«Til himmelkeiseren.»

Padda var ikke stor og ikke pen, og den kunne ikke fly. Men den begynte å hoppe. Krabba ble med. På veien møtte de bjørnen, reven, tigeren og en hel sverm bier. Alle var tørste, og alle sa at det ikke nyttet. Så ble de med likevel.

Foran himmelporten sto det ei stor tromme. Padda så seg rundt. «Krabbe, gjem deg i vannkrukka der», hvisket den. «Bier, bak døra. Dere andre, bak skyene.» Så hoppet den opp på tromma. BOM!

Himmelkeiseren stakk hodet ut. Han så til høyre, han så til venstre, og til slutt så han ned. «Ei *padde*?» Han ble så fornærmet at han sendte ut hanen for å jage den. Men bak skya satt reven, og hanen løp. Han sendte ut hunden for å jage reven. Men bak neste sky satt bjørnen. Da sendte han tordenguden selv, med øks. Biene stakk ham på nesa, han stupte hodet i vannkrukka for å kjøle den, og der satt krabba.

Det ble svært stille i himmelen.

«Kjære onkel», sa keiseren til padda og bukket. «Hva var det du ville?»

«Det har ikke regnet på tre år», sa padda.

«Har det ikke?» sa keiseren. Han gikk inn, og de hørte ham rope på noen som hadde sovnet. Og så begynte det å regne. Det regnet i krabbas dam og paddas dam og på taket til bestemora mi.

«Neste gang trenger du ikke gå helt hit», sa keiseren fort. «Bare gni tennene mot hverandre, så hører jeg det.»

Derfor sier de i Vietnam at padda er onkelen til himmelen. Når den gnisser og kvekker, tar folk inn klesvasken.` },
          `Eventyr reiser. De går fra bestemor til barnebarn, fra by til by og fra språk til språk, og de forandrer seg litt hver gang. Derfor kan du kjenne igjen noe fra et norsk eventyr i et fra Vietnam: den lille som ingen regner med, hjelperne underveis og tre forsøk før det går.

### Hun som reddet livet med fortellinger
I kapittel 3 lovte vi at du skulle få møte Sjeherasad. Hun er hovedpersonen i **rammefortellingen** til *Tusen og én natt*, og den ble samlet av fortellere fra Persia, India og de arabiske landene gjennom mange hundre år.`,
          { les: "Den første natta", av: "Etter Tusen og én natt", tekst: `Det var en gang en konge som var blitt sviktet av den han stolte mest på. Han bestemte seg for aldri å stole på noen igjen. Hver dag giftet han seg med en ny kvinne, og hver morgen måtte hun dø, så hun aldri kunne svikte ham.

Til slutt var hele byen redd. Da kom Sjeherasad til faren sin. «Gift meg bort til kongen», sa hun.

Faren gråt og sa nei. Men Sjeherasad hadde lest tusen bøker, og hun hadde en plan.

Den kvelden ba hun kongen om å få ta farvel med lillesøsteren sin. Søsteren kom og sa det de var blitt enige om: «Fortell meg noe, så natta blir kortere.»

Sjeherasad begynte. Hun fortalte om en kjøpmann, en ånd og en daddelstein, og hun fortalte så godt at kongen satte seg nærmere. Akkurat da ånden løftet sverdet, ble det lyst ute.

«Og så?» sa kongen.

«Det er morgen», sa Sjeherasad. «Resten er enda bedre. Men den får du vel ikke høre.»

Kongen så på døra. Han så på henne. «I morgen», sa han.

Slik gikk det tusen og én natt.` },
          `Da den siste natta var over, hadde kongen glemt å være redd. Han hadde hørt om hundrevis av mennesker som ikke lignet på det han trodde om dem.

Se hvor smart det er gjort: Vi *leser* om noen som *hører* en fortelling, og vi får stoppe på samme sted som kongen. Da vil vi også ha resten.`,
          { tab: [["Spør", "Padda", "Sjeherasad", "Rypa som gjekk"], ["Hvem er liten?", "ei stygg padde", "en kvinne alene mot en konge", "ei rype som ikke flyr"], ["Hva er problemet?", "det regner ikke, og ingen sier fra", "kongen stoler ikke på noen", "hun tør ikke si at hun ikke kan"], ["Hva redder dem?", "mot, venner og en plan", "fortellinger", "spor"], ["Hva er forandret til slutt?", "keiseren lytter", "kongen", "hele flokken"]], t: "Tre fortellinger fra tre steder" },
          { regel: "**1.** Still de samme spørsmålene til begge.\n\n**2.** Finn det som er **likt**.\n\n**3.** Finn det som er **forskjellig**, og spør hvorfor. Kommer det av stedet, tida eller den som forteller?\n\n**4.** Bruk ord som *begge, derimot, mens* og *på samme måte*.", navn: "Slik sammenligner du to tekster" },
          { visste: "Du har nettopp lest noe som er fortalt på vietnamesisk og på arabisk, uten å kunne noen av delene. Det er en **oversetter** du kan takke for det. Neste gang du leser ei bok fra et annet land, ser du etter navnet på en av de første sidene." },
          { gjor: "Lag en side om **stemmen din**. Den skal ha minst tre av disse:\n\n- navnet ditt, og hva det betyr eller hvem du er oppkalt etter\n- et ord som bare brukes hjemme hos deg\n- en setning på dialekten din, eller på et annet språk du kan\n- et ord du liker lyden av\n- noen linjer på sidemålet ditt\n\nSkriv den i skriveboka, og skriv datoen under.", navn: "Din side i hytteboka" }
        ],
        oppg: [
          O(1, "Hvem hjelper padda? Hvor gjemmer de seg?", "Krabba i vannkrukka, biene bak døra, og bjørnen, reven og tigeren bak skyene."),
          O(2, "Keiseren sier først «Ei *padde*?» og til slutt «Kjære onkel». Hva har forandret seg?", "Først ser han ned på padda. Så oppdager han at den er klok og har venner, og da må han vise respekt."),
          O(3, "Hvorfor stopper Sjeherasad akkurat når ånden løfter sverdet?", "Fordi det er det mest spennende stedet. Kongen vil vite hvordan det går, og da må han la henne leve til neste natt.", { linjer: 3 }),
          O(4, "Finn et norsk eventyr der den minste eller den ingen tror på, klarer det til slutt. Sammenlign det med eventyret om padda. Skriv to ting som er like, og to som er forskjellige.", "For eksempel et eventyr om Askeladden. Likt: Ingen tror på ham, og han får hjelp fordi han er lur eller snill. Forskjellig: Askeladden vinner ofte prinsessa og halve riket for seg selv, mens padda skaffer regn til alle.", { linjer: 5 }),
          O(5, "Skriv begynnelsen på en rammefortelling: Noen må fortelle for å oppnå noe (slippe leksa, holde seg våken, få lov til å bli). Skriv hvem som forteller, hvem som lytter, og hvor den første fortellingen stopper.", "Du vurderer selv. Stopper den på et sted der *du* også vil vite mer?", { fri: true })
        ]
      }
    ],
    sam: ["Alle har en dialekt, og ingen er finere enn andre. Ordene for *jeg* og *ikke* er gode spor.", "Norsk, svensk og dansk ligner så mye at du kan lese alle tre hvis du leser høyt og gjetter litt.", "På nynorsk blir *hv* ofte *kv*, og mange ord har to vokaler: *veit, draum, høyre*. *No* betyr nå, og *de* betyr dere.", "Når du skriver nynorsk, bytter du småordene først, så verbene, så substantivene. Etterpå slår du opp.", "Samisk har egne bokstaver, og trykket ligger på første stavelse. Mange stedsnavn forteller hvordan landskapet ser ut.", "En tekst viser verdier gjennom det som skjer. Finn stedet i teksten som viser det.", "Fortellinger reiser mellom land. Still de samme spørsmålene til to tekster når du skal sammenligne dem."]
  }
]];
}
