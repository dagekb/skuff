<?php
// Rom til spillene på skuff.no/spill/ («Flere spillere» i Flagg og Mattestykker): flere spiller mot hverandre på hver sin enhet,
// med oppgaver der man velger ett av svarene. Siden bruker spill/rom.js. Et nytt spill legges til i SR_SPILL.
//
// Ligger sammen med ønskelisten fordi databasen er her (som tilbudsvarsel.php), og låner bare oppsett, database og bremse
// fra app/lib.php. Tabellene heter sr_*. Ingen innlogging og ingen informasjonskapsler.
//
// Alt er POST med vanlige skjemafelt, så nettleseren slipper forhåndssjekk for hvert spørsmål til tjenesten. Alle svar har
// hele tilstanden til rommet (sr_tilstand), og enhetene spør omtrent én gang i sekundet.
//
//   gjor=lag      spill, navn, figur, innst     nytt rom. Gir kode, id og nøkkel.
//   gjor=med      spill, kode, navn, figur      bli med. Gir id og nøkkel. Samme navn som en som er borte: man får plassen tilbake.
//   gjor=hent     kode, id, nokkel              tilstanden nå.
//   gjor=svar     … omgang, nr, valg, ms        svar på oppgave nummer nr. Bare det første teller.
//   gjor=ut       …                             gå ut av rommet.
//  Bare den som styrer (vert):
//   gjor=innst    … innst                       endre nivå, antall og tid før start.
//   gjor=start    … spm                         oppgavene og svarene å velge i, laget på enheten til verten.
//   gjor=vis      … nr                          vis svaret uten å vente på resten.
//   gjor=neste    … nr                          neste oppgave, eller resultatet.
//   gjor=omigjen  …                             tilbake til rommet, med de samme spillerne.
//   gjor=fjern    … spiller                     ta en spiller ut av rommet.
//
// Fasene er lobby → spm → svar → spm → … → slutt. Svarene til de andre sendes først i fasen «svar», når alle har svart eller
// tiden er ute. Klokka er databasens, så det ikke spiller noen rolle om enhetene går feil.
//
// Det som lagres, er kallenavnet, figuren og svarene. Rom som ikke har vært i bruk på tre timer, slettes når noen lager et nytt,
// og et rom slettes med en gang når alle har gått ut.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';

const SR_OPPHAV = ['https://skuff.no', 'https://www.skuff.no'];
const SR_MAKS_SPILLERE = 20;
const SR_MAKS_OPPGAVER = 20;
const SR_FIGURER = 24;            // antall figurer i spill/rom.js
const SR_BORTE = 12;              // sekunder uten livstegn før vi ikke venter på en spiller
const SR_VERT_BORTE = 20;         // sekunder før en annen får styre
const SR_GAMMELT = 3 * 3600;
// Nivåene hvert spill har, og hvordan en oppgave og et svar kan se ut. Reglene er snevre, så ingen kan bruke rommene til å
// sende tekst til andre: Flagg har bare landkoder, og Mattestykker bare regnestykker og hele tall.
const SR_SPILL = [
    'flagg' => ['nivaaer' => ['1', '2', '3', '4', '5', 'Europa', 'Asia', 'Afrika', 'Nord-Amerika', 'Sør-Amerika', 'Oseania'],
        'oppgave' => '/^[A-Z]{2}$/D', 'svar' => '/^[A-Z]{2}$/D'],
    'matte' => ['nivaaer' => ['1', '2', '3', '4', '5', '6', 'pluss', 'minus', 'gange', 'dele', 'venner', 'dobbelt'],
        'oppgave' => '/^(?:Det dobbelte av |Halvparten av )?(?:[0-9x+−·:=?()%\/²³√ ]|av){1,30}$/Du', 'svar' => '/^−?[0-9]{1,6}$/Du'],
];
const SR_ANTALL = [5, 10, 15, 20];
const SR_TIDER = [0, 10, 20, 30];

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

function sr_tabeller(): void {
    try {
        if ((int)verdi('SELECT v FROM ol_meta WHERE k = "sr_skjema"') >= 1) return;
    } catch (PDOException $e) { /* ønskelistens tabeller finnes ikke ennå */ }
    sjekk_skjema();
    $m = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    db()->exec("CREATE TABLE IF NOT EXISTS sr_rom (
        kode CHAR(5) PRIMARY KEY, spill VARCHAR(10) NOT NULL, fase VARCHAR(6) NOT NULL DEFAULT 'lobby', omgang INT UNSIGNED NOT NULL DEFAULT 0,
        nr INT NOT NULL DEFAULT 0, antall INT NOT NULL DEFAULT 0, innst VARCHAR(200) NOT NULL, spm TEXT NOT NULL,
        start BIGINT NOT NULL DEFAULT 0, frist BIGINT NOT NULL DEFAULT 0, vert INT UNSIGNED NOT NULL DEFAULT 0,
        sist INT UNSIGNED NOT NULL, KEY (sist)) $m");
    db()->exec("CREATE TABLE IF NOT EXISTS sr_spillere (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, rom CHAR(5) NOT NULL, navn VARCHAR(20) NOT NULL, figur INT NOT NULL,
        nokkel CHAR(64) NOT NULL, sist INT UNSIGNED NOT NULL, ute TINYINT NOT NULL DEFAULT 0, KEY (rom)) $m");
    db()->exec("CREATE TABLE IF NOT EXISTS sr_svar (
        rom CHAR(5) NOT NULL, nr INT NOT NULL, spiller INT UNSIGNED NOT NULL, valg INT NOT NULL,
        poeng INT NOT NULL, PRIMARY KEY (rom, nr, spiller)) $m");
    q("REPLACE INTO ol_meta (k, v) VALUES ('sr_skjema', '1')");
}

function sr_ut(array $d, int $status = 200): never {
    if (db()->inTransaction()) db()->rollBack();
    json_ut($d, $status);
}
function sr_feil(string $tekst, int $status = 400, array $mer = []): never { sr_ut(['ok' => false, 'feil' => $tekst] + $mer, $status); }

// Bare sidene på skuff.no får bruke tjenesten fra en nettleser.
function sr_cors(): void {
    $opphav = $_SERVER['HTTP_ORIGIN'] ?? '';
    $tillatt = array_merge(SR_OPPHAV, array_filter([(string)cfg('varsel_opphav')]));
    if (!in_array($opphav, $tillatt, true)) json_ut(['ok' => false, 'feil' => 'Dette gjøres fra skuff.no.'], 403);
    header('Access-Control-Allow-Origin: ' . $opphav);
    header('Vary: Origin');
}

// ---------- Det som kommer inn ----------

function sr_navn(): string {
    $n = trim((string)preg_replace('/\s+/u', ' ', (string)preg_replace('/[^\p{L}\p{N} .\'\-]/u', '', post('navn', 60))));
    $n = trim(mb_substr($n, 0, 14));
    if ($n === '') sr_feil('Skriv navnet ditt først.');
    return $n;
}
function sr_figur(): int { return min(SR_FIGURER - 1, max(0, (int)post('figur', 3))); }
function sr_spill(): string {
    $s = post('spill', 10);
    if (!isset(SR_SPILL[$s])) sr_feil('Ukjent spill.');
    return $s;
}
function sr_innst(string $spill): string {
    $i = json_decode(post('innst', 200), true);
    $ok = is_array($i) && in_array($i['niva'] ?? null, SR_SPILL[$spill]['nivaaer'], true) && in_array($i['antall'] ?? null, SR_ANTALL, true) && in_array($i['tid'] ?? null, SR_TIDER, true);
    if (!$ok) sr_feil('Innstillingene stemmer ikke. Last siden på nytt.');
    return json_encode(['niva' => $i['niva'], 'antall' => $i['antall'], 'tid' => $i['tid']], JSON_UNESCAPED_UNICODE);
}
// Oppgavene: [["NO", ["SE", "NO", "DK"], 1], …], altså oppgaven, svarene å velge i og nummeret på det riktige.
function sr_spm(string $spill): array {
    $inn = json_decode(post('spm', 8000), true);
    $regel = SR_SPILL[$spill];
    $tekst = fn(mixed $t, string $r): bool => is_string($t) && preg_match($r, $t) === 1;
    if (!is_array($inn) || !array_is_list($inn) || !$inn || count($inn) > SR_MAKS_OPPGAVER) sr_feil('Oppgavene mangler.');
    foreach ($inn as $s) {
        $v = is_array($s) && array_is_list($s) && count($s) === 3 ? $s[1] : null;
        $ok = is_array($v) && array_is_list($v) && count($v) >= 2 && count($v) <= 6 && $tekst($s[0], $regel['oppgave']) && is_int($s[2]) && isset($v[$s[2]]);
        foreach ($ok ? $v : [] as $t) $ok = $ok && $tekst($t, $regel['svar']);
        if (!$ok || count(array_unique($v)) !== count($v)) sr_feil('Oppgavene stemmer ikke.');
    }
    return $inn;
}

// ---------- Rommet ----------

// Rommet, med databasens klokke i millisekunder («naa»). Med $laas kan ingen andre endre rommet før vi er ferdige.
function sr_rom(string $kode, bool $laas = false): ?array {
    $r = rad('SELECT *, ROUND(UNIX_TIMESTAMP(NOW(3)) * 1000) AS naa FROM sr_rom WHERE kode = ?' . ($laas ? ' FOR UPDATE' : ''), [$kode]);
    if (!$r) return null;
    foreach (['omgang', 'nr', 'antall', 'start', 'frist', 'vert', 'sist', 'naa'] as $k) $r[$k] = (int)$r[$k];
    $r['innst'] = json_decode($r['innst'], true);
    $r['spm'] = json_decode($r['spm'], true) ?: [];
    return $r;
}
function sr_borte(): never { sr_feil('Rommet er lukket, eller du er ikke med lenger.', 404, ['borte' => true]); }

// Spilleren som spør. Nøkkelen ligger på enheten, og her bare som SHA-256.
function sr_meg(): array {
    $s = rad('SELECT * FROM sr_spillere WHERE id = ? AND rom = ? AND nokkel = ? AND ute = 0', [(int)post('id', 10), post('kode', 5), hash('sha256', post('nokkel', 32))]);
    if (!$s) sr_borte();
    $s['id'] = (int)$s['id'];
    return $s;
}
function sr_ny_spiller(string $kode, string $navn, int $figur, int $sek): array {
    $nokkel = bin2hex(random_bytes(16));
    q('INSERT INTO sr_spillere (rom, navn, figur, nokkel, sist) VALUES (?, ?, ?, ?, ?)', [$kode, $navn, $figur, hash('sha256', $nokkel), $sek]);
    return [(int)db()->lastInsertId(), $nokkel];
}
function sr_slett(string $kode): void {
    foreach (['DELETE FROM sr_svar WHERE rom = ?', 'DELETE FROM sr_spillere WHERE rom = ?', 'DELETE FROM sr_rom WHERE kode = ?'] as $s) q($s, [$kode]);
}
// Riktig svar gir 50 poeng, og opptil 50 til for å svare fort. Uten tidsgrense er alle riktige svar like mye verdt.
function sr_poeng(array $spm, int $valg, int $ms, int $tid): int {
    if ($valg !== $spm[2]) return 0;
    return $tid ? 50 + (int)round(50 * max(0, 1 - $ms / ($tid * 1000))) : 100;
}

// Alt enhetene trenger for å tegne rommet. Går også videre til «svar» når alle har svart eller tiden er ute, og gir rommet en
// ny vert når den forrige er borte. Begge deler er én UPDATE med vilkår, så det er ufarlig at flere spør samtidig.
function sr_tilstand(string $kode, int $meg, array $mer = []): never {
    $r = sr_rom($kode) ?? sr_borte();
    $sek = intdiv($r['naa'], 1000);
    q('UPDATE sr_spillere SET sist = ? WHERE id = ? AND sist < ?', [$sek, $meg, $sek - 2]);
    if ($r['sist'] < $sek - 300) q('UPDATE sr_rom SET sist = ? WHERE kode = ?', [$sek, $kode]);

    $spillere = q('SELECT id, navn, figur, sist, ute FROM sr_spillere WHERE rom = ? ORDER BY id', [$kode])->fetchAll();
    $her = fn(array $s, int $grense = SR_BORTE): bool => (int)$s['id'] === $meg || (!(int)$s['ute'] && (int)$s['sist'] > $sek - $grense);

    $vert = array_values(array_filter($spillere, fn($s) => (int)$s['id'] === $r['vert']))[0] ?? null;
    if (!$vert || !$her($vert, SR_VERT_BORTE)) {
        foreach ($spillere as $s) if ($her($s)) {
            q('UPDATE sr_rom SET vert = ? WHERE kode = ? AND vert = ?', [$s['id'], $kode, $r['vert']]);
            $r['vert'] = (int)$s['id'];
            break;
        }
    }

    $svart = [];
    if ($r['fase'] === 'spm' || $r['fase'] === 'svar') {
        foreach (q('SELECT spiller, valg, poeng FROM sr_svar WHERE rom = ? AND nr = ?', [$kode, $r['nr']]) as $v) $svart[(int)$v['spiller']] = [(int)$v['valg'], (int)$v['poeng']];
    }
    if ($r['fase'] === 'spm') {
        $mangler = array_filter($spillere, fn($s) => $her($s) && !isset($svart[(int)$s['id']]));
        if ((!$mangler && $svart) || ($r['frist'] && $r['naa'] > $r['frist'] + 700)) {
            q('UPDATE sr_rom SET fase = "svar" WHERE kode = ? AND fase = "spm" AND omgang = ? AND nr = ?', [$kode, $r['omgang'], $r['nr']]);
            $r['fase'] = 'svar';
        }
    }

    // Poengene for oppgaven man holder på med, telles ikke med før svaret vises, ellers kunne man se hvem som har rett.
    $sum = [];
    if ($r['fase'] !== 'lobby') {
        foreach (q('SELECT spiller, SUM(poeng) AS p, SUM(poeng > 0) AS n FROM sr_svar WHERE rom = ? AND nr <= ? GROUP BY spiller', [$kode, $r['fase'] === 'spm' ? $r['nr'] - 1 : $r['nr']]) as $v) $sum[(int)$v['spiller']] = [(int)$v['p'], (int)$v['n']];
    }

    $ut = ['ok' => true, 'kode' => $kode, 'fase' => $r['fase'], 'omgang' => $r['omgang'], 'nr' => $r['nr'], 'antall' => $r['antall'], 'innst' => $r['innst'], 'vert' => $r['vert'], 'meg' => $meg, 'spillere' => []];
    foreach ($spillere as $s) {
        $id = (int)$s['id'];
        $ut['spillere'][] = ['id' => $id, 'navn' => $s['navn'], 'figur' => (int)$s['figur'], 'her' => $her($s), 'svart' => isset($svart[$id]), 'poeng' => $sum[$id][0] ?? 0, 'riktige' => $sum[$id][1] ?? 0];
    }
    if ($r['fase'] === 'spm' || $r['fase'] === 'svar') {
        $ut['spm'] = $r['spm'][$r['nr']];
        $ut['neste'] = $r['spm'][$r['nr'] + 1][0] ?? null;   // så bildet er hentet når det trengs
        $ut['tilStart'] = $r['start'] - $r['naa'];
    }
    if (isset($svart[$meg])) $ut['mitt'] = $svart[$meg][0];
    if ($r['fase'] === 'svar') $ut['svar'] = array_map(fn($id) => [$id, ...$svart[$id]], array_keys($svart));
    if ($r['fase'] === 'slutt') {
        $ut['oppgaver'] = $r['spm'];
        $ut['svar'] = array_map(fn($v) => [(int)$v['nr'], (int)$v['spiller'], (int)$v['valg']], q('SELECT nr, spiller, valg FROM sr_svar WHERE rom = ? ORDER BY nr, spiller', [$kode])->fetchAll());
    }
    json_ut($ut + $mer);
}

// ---------- Handlingene ----------

function sr_lag(): never {
    $spill = sr_spill(); $navn = sr_navn(); $figur = sr_figur(); $innst = sr_innst($spill);
    if (!bremse('sr-lag|' . ip_hash(), 40, 3600)) sr_feil('Det er laget mange rom herfra. Vent litt og prøv igjen.', 429);
    $sek = (int)verdi('SELECT UNIX_TIMESTAMP()');
    foreach (q('SELECT kode FROM sr_rom WHERE sist < ? LIMIT 50', [$sek - SR_GAMMELT])->fetchAll() as $g) sr_slett($g['kode']);
    for ($i = 0; ; $i++) {
        $kode = (string)random_int(10000, 99999);
        try {
            q('INSERT INTO sr_rom (kode, spill, innst, spm, sist) VALUES (?, ?, ?, "[]", ?)', [$kode, $spill, $innst, $sek]);
            break;
        } catch (PDOException $e) { if ($e->getCode() !== '23000' || $i > 20) throw $e; }   // koden er i bruk
    }
    [$id, $nokkel] = sr_ny_spiller($kode, $navn, $figur, $sek);
    q('UPDATE sr_rom SET vert = ? WHERE kode = ?', [$id, $kode]);
    sr_tilstand($kode, $id, ['nokkel' => $nokkel]);
}

function sr_med(): never {
    $spill = sr_spill(); $navn = sr_navn(); $figur = sr_figur(); $kode = post('kode', 5);
    // Bare gale koder teller i bremsen, så en hel skoleklasse på samme nett slipper inn, men ingen kan lete etter rom.
    $bremse = 'sr-kode|' . ip_hash();
    if ((int)verdi('SELECT COUNT(*) FROM ol_bremse WHERE nokkel = ? AND tid > ?', [substr(hemmelig($bremse), 0, 40), time() - 600]) >= 40) sr_feil('For mange gale koder. Vent ti minutter og prøv igjen.', 429);
    db()->beginTransaction();
    $r = preg_match('/^\d{5}$/D', $kode) ? sr_rom($kode, true) : null;
    if (!$r) {
        db()->rollBack();
        bremse($bremse, 1000, 600);
        sr_feil('Finner ikke noe rom med den koden. Sjekk tallene og prøv igjen.', 404);
    }
    // Koden til et annet spill: siden sender dem dit.
    if ($r['spill'] !== $spill) sr_feil('Den koden hører til et annet spill.', 409, ['spill' => $r['spill']]);
    $sek = intdiv($r['naa'], 1000);
    $alle = q('SELECT id, navn, figur, sist, ute FROM sr_spillere WHERE rom = ?', [$kode])->fetchAll();
    $lik = fn(string $a, string $b): bool => mb_strtolower($a) === mb_strtolower($b);
    foreach ($alle as $s) {
        if (!$lik($s['navn'], $navn) || (!(int)$s['ute'] && (int)$s['sist'] > $sek - SR_BORTE)) continue;
        $nokkel = bin2hex(random_bytes(16));
        q('UPDATE sr_spillere SET nokkel = ?, sist = ?, ute = 0 WHERE id = ?', [hash('sha256', $nokkel), $sek, $s['id']]);
        db()->commit();
        sr_tilstand($kode, (int)$s['id'], ['nokkel' => $nokkel]);
    }
    if (count($alle) >= SR_MAKS_SPILLERE) sr_feil('Rommet er fullt.', 409);
    for ($n = 2, $eget = $navn; array_filter($alle, fn($s) => $lik($s['navn'], $eget)); $n++) $eget = $navn . ' ' . $n;
    $tatt = array_map(fn($s) => (int)$s['figur'], $alle);
    for ($i = 0; $i < SR_FIGURER && in_array($figur, $tatt, true); $i++) $figur = ($figur + 1) % SR_FIGURER;
    [$id, $nokkel] = sr_ny_spiller($kode, $eget, $figur, $sek);
    db()->commit();
    sr_tilstand($kode, $id, ['nokkel' => $nokkel]);
}

function sr_svar(array $meg): never {
    $kode = $meg['rom']; $nr = (int)post('nr', 3); $valg = post('valg', 1);
    db()->beginTransaction();
    $r = sr_rom($kode, true) ?? sr_borte();
    // Kommer svaret for sent, får man bare tilstanden tilbake.
    if ($r['fase'] === 'spm' && $r['nr'] === $nr && $r['omgang'] === (int)post('omgang', 10) && ctype_digit($valg) && isset($r['spm'][$nr][1][(int)$valg]) && $r['naa'] >= $r['start']) {
        // Enheten sier hvor lang tid det tok, men får høyst to sekunder for nettet.
        $brukt = $r['naa'] - $r['start'];
        $ms = max(0, $brukt - 2000, min($brukt, (int)post('ms', 9)));
        q('INSERT IGNORE INTO sr_svar (rom, nr, spiller, valg, poeng) VALUES (?, ?, ?, ?, ?)', [$kode, $nr, $meg['id'], (int)$valg, sr_poeng($r['spm'][$nr], (int)$valg, $ms, $r['innst']['tid'])]);
    }
    db()->commit();
    sr_tilstand($kode, $meg['id']);
}

function sr_gaa_ut(array $meg): never {
    $kode = $meg['rom'];
    db()->beginTransaction();
    $r = sr_rom($kode, true) ?? sr_borte();
    if ($r['fase'] === 'lobby') q('DELETE FROM sr_spillere WHERE id = ?', [$meg['id']]);
    else q('UPDATE sr_spillere SET ute = 1 WHERE id = ?', [$meg['id']]);
    if (!verdi('SELECT 1 FROM sr_spillere WHERE rom = ? AND ute = 0 LIMIT 1', [$kode])) sr_slett($kode);
    db()->commit();
    json_ut(['ok' => true]);
}

// Det bare verten kan gjøre. Er man ikke vert lenger, eller har rommet gått videre, skjer det ingenting.
function sr_styr(array $meg, string $gjor): never {
    $kode = $meg['rom']; $nr = (int)post('nr', 3);
    db()->beginTransaction();
    $r = sr_rom($kode, true) ?? sr_borte();
    if ($r['vert'] !== $meg['id']) { db()->rollBack(); sr_tilstand($kode, $meg['id']); }
    $f = $r['fase']; $tid = $r['innst']['tid'] * 1000;
    if ($gjor === 'innst' && $f === 'lobby') q('UPDATE sr_rom SET innst = ? WHERE kode = ?', [sr_innst($r['spill']), $kode]);
    if ($gjor === 'start' && $f === 'lobby') {
        $spm = sr_spm($r['spill']); $start = $r['naa'] + 4000;   // tid til å telle ned, så alle er med fra starten
        q('DELETE FROM sr_svar WHERE rom = ?', [$kode]);
        q('UPDATE sr_rom SET fase = "spm", omgang = omgang + 1, nr = 0, antall = ?, spm = ?, start = ?, frist = ? WHERE kode = ?', [count($spm), json_encode($spm, JSON_UNESCAPED_UNICODE), $start, $tid ? $start + $tid : 0, $kode]);
    }
    if ($gjor === 'vis' && $f === 'spm' && $r['nr'] === $nr && $r['naa'] > $r['start']) q('UPDATE sr_rom SET fase = "svar" WHERE kode = ?', [$kode]);
    if ($gjor === 'neste' && $f === 'svar' && $r['nr'] === $nr) {
        $start = $r['naa'] + 2200;
        if ($nr + 1 >= $r['antall']) q('UPDATE sr_rom SET fase = "slutt" WHERE kode = ?', [$kode]);
        else q('UPDATE sr_rom SET fase = "spm", nr = nr + 1, start = ?, frist = ? WHERE kode = ?', [$start, $tid ? $start + $tid : 0, $kode]);
    }
    if ($gjor === 'omigjen' && $f === 'slutt') {
        q('DELETE FROM sr_svar WHERE rom = ?', [$kode]);
        q('DELETE FROM sr_spillere WHERE rom = ? AND ute = 1', [$kode]);
        q('UPDATE sr_rom SET fase = "lobby", nr = 0, antall = 0, spm = "[]" WHERE kode = ?', [$kode]);
    }
    if ($gjor === 'fjern' && $f === 'lobby' && (int)post('spiller', 10) !== $meg['id']) q('DELETE FROM sr_spillere WHERE id = ? AND rom = ?', [(int)post('spiller', 10), $kode]);
    db()->commit();
    sr_tilstand($kode, $meg['id']);
}

try {
    if (!er_post()) { sr_tabeller(); json_ut(['ok' => true, 'tjeneste' => 'spillrom']); }
    sr_cors();
    sr_tabeller();
    $gjor = post('gjor', 10);
    if ($gjor === 'lag') sr_lag();
    if ($gjor === 'med') sr_med();
    $meg = sr_meg();
    if ($gjor === 'hent') sr_tilstand($meg['rom'], $meg['id']);
    if ($gjor === 'svar') sr_svar($meg);
    if ($gjor === 'ut') sr_gaa_ut($meg);
    if (in_array($gjor, ['innst', 'start', 'vis', 'neste', 'omigjen', 'fjern'], true)) sr_styr($meg, $gjor);
    sr_feil('Ukjent handling.');
} catch (Throwable $e) {
    error_log('spillrom: ' . $e->getMessage());
    json_ut(['ok' => false, 'feil' => 'Noe gikk galt på serveren. Prøv igjen om litt.'], 500);
}
