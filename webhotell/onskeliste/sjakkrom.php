<?php
// Rom til sjakken på skuff.no/spill/sjakk/: to spiller mot hverandre på hver sin enhet, og andre med koden kan se på.
//
// Ligger sammen med ønskelisten fordi databasen er her (som spillrom.php), og låner bare oppsett, database og bremse fra
// app/lib.php. Tabellen heter sj_rom. Ingen innlogging og ingen informasjonskapsler.
//
// Alt er POST med vanlige skjemafelt, så nettleseren slipper forhåndssjekk. Enhetene spør omtrent én gang i sekundet.
//
//   gjor=lag      navn, farge (w/b)             nytt rom. Gir kode og nøkkel. Den som lager rommet, er «h», den som blir med, er «j».
//   gjor=med      kode, navn                    sett deg ved bordet. Gir nøkkel, eller rolle «s» (ser på) når begge plassene er tatt.
//                                               Samme navn som en som er borte: man får plassen tilbake (ny mobil, tømt nettleser).
//   gjor=hent     kode, nokkel, v               tilstanden nå, eller bare hvem som er her når ingenting er endret siden v.
//   gjor=spill    kode, nokkel, halv            lagre min egen halvdel.
//
// Hver spiller eier sin egen «halvdel» og kan aldri skrive i den andres:
//   {n navn, g parti nr, m alle trekk til nå, q ga opp, d tilbød remis ved dette halvtrekket, a vil ha omkamp, s løpenummer}
// Reglene i sjakk ligger i nettleseren (motor.js): begge enhetene regner ut partiet av de to halvdelene og bruker aldri et
// ulovlig trekk. Her sjekkes bare formen, så rommene ikke kan brukes til å sende annet enn trekk og kallenavn.
//
// Rom der ingen ble med, slettes etter et døgn, og andre når de ikke har vært åpnet på 30 dager. Det skjer når noen lager et nytt.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';

const SJ_OPPHAV = ['https://skuff.no', 'https://www.skuff.no'];
const SJ_BORTE = 12;              // sekunder uten livstegn før en spiller vises som borte
const SJ_TOMT = 86400;            // rom der ingen ble med
const SJ_GAMMELT = 30 * 86400;

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

function sj_tabeller(): void {
    try {
        if ((int)verdi('SELECT v FROM ol_meta WHERE k = "sj_skjema"') >= 1) return;
    } catch (PDOException $e) { /* ønskelistens tabeller finnes ikke ennå */ }
    sjekk_skjema();
    db()->exec("CREATE TABLE IF NOT EXISTS sj_rom (
        kode CHAR(5) PRIMARY KEY, farge CHAR(1) NOT NULL, v INT UNSIGNED NOT NULL DEFAULT 1,
        h TEXT NOT NULL, j TEXT NOT NULL, h_nokkel CHAR(64) NOT NULL, j_nokkel CHAR(64) NOT NULL DEFAULT '',
        h_sist INT UNSIGNED NOT NULL DEFAULT 0, j_sist INT UNSIGNED NOT NULL DEFAULT 0,
        sist INT UNSIGNED NOT NULL, KEY (sist)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    q("REPLACE INTO ol_meta (k, v) VALUES ('sj_skjema', '1')");
}

function sj_feil(string $tekst, int $status = 400, array $mer = []): never {
    if (db()->inTransaction()) db()->rollBack();
    json_ut(['ok' => false, 'feil' => $tekst] + $mer, $status);
}

// Bare sidene på skuff.no får bruke tjenesten fra en nettleser.
function sj_cors(): void {
    $opphav = $_SERVER['HTTP_ORIGIN'] ?? '';
    $tillatt = array_merge(SJ_OPPHAV, array_filter([(string)cfg('varsel_opphav')]));
    if (!in_array($opphav, $tillatt, true)) json_ut(['ok' => false, 'feil' => 'Dette gjøres fra skuff.no.'], 403);
    header('Access-Control-Allow-Origin: ' . $opphav);
    header('Vary: Origin');
}

// ---------- Det som kommer inn ----------

function sj_vask_navn(string $n): string {
    $n = trim((string)preg_replace('/\s+/u', ' ', (string)preg_replace('/[^\p{L}\p{N} .\'\-]/u', '', $n)));
    return trim(mb_substr($n, 0, 14));
}
function sj_ny_halv(string $navn, int $g = 1): array { return ['n' => $navn, 'g' => $g, 'm' => '', 'q' => false, 'd' => -1, 'a' => false, 's' => 1]; }
function sj_halv(string $navn): array {
    $h = json_decode(post('halv', 4500), true);
    $ok = is_array($h) && is_int($h['g'] ?? null) && $h['g'] >= 1 && $h['g'] <= 9999 && is_int($h['s'] ?? null) && $h['s'] >= 1 && $h['s'] <= 1000000
        && is_int($h['d'] ?? null) && $h['d'] >= -1 && $h['d'] <= 2000 && is_bool($h['q'] ?? null) && is_bool($h['a'] ?? null)
        && is_string($h['m'] ?? null) && strlen($h['m']) <= 4000;
    if ($ok && $h['m'] !== '') foreach (explode(' ', $h['m']) as $t) if (!preg_match('/^[a-h][1-8][a-h][1-8][qrbn]?$/D', $t)) { $ok = false; break; }
    if (!$ok) sj_feil('Trekket stemmer ikke. Last siden på nytt.');
    return ['n' => $navn, 'g' => $h['g'], 'm' => $h['m'], 'q' => $h['q'], 'd' => $h['d'], 'a' => $h['a'], 's' => $h['s']];
}

// ---------- Rommet ----------

// Med $laas kan ingen andre endre rommet før vi er ferdige. Klokka er databasens.
function sj_rom(string $kode, bool $laas = false): ?array {
    if (!preg_match('/^\d{5}$/D', $kode)) return null;
    $r = rad('SELECT *, UNIX_TIMESTAMP() AS naa FROM sj_rom WHERE kode = ?' . ($laas ? ' FOR UPDATE' : ''), [$kode]);
    if (!$r) return null;
    foreach (['v', 'h_sist', 'j_sist', 'sist', 'naa'] as $k) $r[$k] = (int)$r[$k];
    $r['h'] = json_decode($r['h'], true);
    $r['j'] = $r['j'] === '' ? null : json_decode($r['j'], true);
    return $r;
}
// Bare gale koder teller i bremsen, så mange på samme nett slipper inn, men ingen kan lete etter rom. Den som alt spiller i
// rommet (har nøkkelen), stoppes aldri av at andre på samme nett taster feil.
function sj_finn(string $kode, bool $laas = false): array {
    $bremse = 'sj-kode|' . ip_hash();
    $stengt = (int)verdi('SELECT COUNT(*) FROM ol_bremse WHERE nokkel = ? AND tid > ?', [substr(hemmelig($bremse), 0, 40), time() - 600]) >= 40;
    if ($laas) db()->beginTransaction();
    $r = sj_rom($kode, $laas);
    $n = hash('sha256', post('nokkel', 32));
    if ($stengt && !($r && (hash_equals($r['h_nokkel'], $n) || hash_equals($r['j_nokkel'], $n)))) sj_feil('For mange gale koder. Vent ti minutter og prøv igjen.', 429);
    if ($r) return $r;
    if ($laas) db()->rollBack();
    bremse($bremse, 1000, 600);
    sj_feil('Finner ikke noe rom med den koden. Sjekk tallene og prøv igjen.', 404, ['borte' => true]);
}
// Nøkkelen ligger på enheten, og her bare som SHA-256. Uten riktig nøkkel ser man på.
function sj_rolle(array $r): string {
    $n = post('nokkel', 32);
    if ($n === '') return 's';
    $n = hash('sha256', $n);
    if (hash_equals($r['h_nokkel'], $n)) return 'h';
    if ($r['j_nokkel'] !== '' && hash_equals($r['j_nokkel'], $n)) return 'j';
    // Plassen er overtatt fra en annen enhet
    sj_feil('Du spiller dette partiet på en annen enhet nå.', 409, ['overtatt' => true]);
}
function sj_ut(array $r, string $rolle, array $mer = []): never {
    $her = fn(string $k): bool => $rolle === $k || $r[$k . '_sist'] > $r['naa'] - SJ_BORTE;
    $ut = ['ok' => true, 'v' => $r['v'], 'rolle' => $rolle, 'her' => ['h' => $her('h'), 'j' => $r['j'] !== null && $her('j')]];
    if ((int)post('v', 10) !== $r['v'] || $mer) $ut += ['kode' => $r['kode'], 'farge' => $r['farge'], 'h' => $r['h'], 'j' => $r['j']];
    json_ut($ut + $mer);
}

// ---------- Handlingene ----------

function sj_lag(): never {
    $farge = post('farge', 1);
    if ($farge !== 'w' && $farge !== 'b') sj_feil('Velg hvit eller svart.');
    if (!bremse('sj-lag|' . ip_hash(), 40, 3600)) sj_feil('Det er laget mange rom herfra. Vent litt og prøv igjen.', 429);
    $naa = (int)verdi('SELECT UNIX_TIMESTAMP()');
    q('DELETE FROM sj_rom WHERE sist < ? AND (j = "" OR sist < ?) LIMIT 100', [$naa - SJ_TOMT, $naa - SJ_GAMMELT]);
    $nokkel = bin2hex(random_bytes(16));
    $halv = json_encode(sj_ny_halv(sj_vask_navn(post('navn', 60))), JSON_UNESCAPED_UNICODE);
    for ($i = 0; ; $i++) {
        $kode = (string)random_int(10000, 99999);
        try {
            q('INSERT INTO sj_rom (kode, farge, h, j, h_nokkel, h_sist, sist) VALUES (?, ?, ?, "", ?, ?, ?)', [$kode, $farge, $halv, hash('sha256', $nokkel), $naa, $naa]);
            break;
        } catch (PDOException $e) { if ($e->getCode() !== '23000' || $i > 20) throw $e; }   // koden er i bruk
    }
    sj_ut(sj_rom($kode), 'h', ['nokkel' => $nokkel]);
}

function sj_med(): never {
    $navn = sj_vask_navn(post('navn', 60));
    $r = sj_finn(post('kode', 5), true);
    $rolle = 's';
    if ($r['j'] === null) $rolle = 'j';
    elseif ($navn !== '') foreach (['j', 'h'] as $k) {
        if (mb_strtolower($r[$k]['n']) === mb_strtolower($navn) && $r[$k . '_sist'] <= $r['naa'] - SJ_BORTE) { $rolle = $k; break; }
    }
    if ($rolle === 's') { db()->commit(); sj_ut($r, 's', ['nokkel' => '']); }
    $nokkel = bin2hex(random_bytes(16));
    // $rolle er alltid «h» eller «j» her
    q("UPDATE sj_rom SET {$rolle}_nokkel = ?, {$rolle}_sist = ?, sist = ? WHERE kode = ?", [hash('sha256', $nokkel), $r['naa'], $r['naa'], $r['kode']]);
    if ($r['j'] === null) q('UPDATE sj_rom SET j = ?, v = v + 1 WHERE kode = ?', [json_encode(sj_ny_halv($navn, $r['h']['g']), JSON_UNESCAPED_UNICODE), $r['kode']]);
    $r = sj_rom($r['kode']);
    db()->commit();
    sj_ut($r, $rolle, ['nokkel' => $nokkel]);
}

function sj_hent(): never {
    $r = sj_finn(post('kode', 5));
    $rolle = sj_rolle($r);
    // Livstegn skrives bare hvert tredje sekund, og bare av dem som spiller
    if ($rolle !== 's' && $r[$rolle . '_sist'] < $r['naa'] - 2) q("UPDATE sj_rom SET {$rolle}_sist = ?, sist = ? WHERE kode = ?", [$r['naa'], $r['naa'], $r['kode']]);
    sj_ut($r, $rolle);
}

function sj_spill(): never {
    $r = sj_finn(post('kode', 5), true);
    $rolle = sj_rolle($r);
    if ($rolle === 's') sj_feil('Du ser bare på i dette rommet.', 403);
    $ny = sj_halv($r[$rolle]['n']);
    $gml = $r[$rolle];
    // I samme parti kan man bare legge til trekk, ikke ta tilbake eller bytte ut det som er spilt
    if ($ny['s'] > $gml['s'] && $ny['g'] === $gml['g'] && $gml['m'] !== '' && $ny['m'] !== $gml['m'] && !str_starts_with($ny['m'], $gml['m'] . ' ')) sj_feil('Partiet er spilt videre et annet sted. Gå inn i rommet på nytt.', 409);
    // … og ett trekk mer enn den andre har, for man kan ikke flytte to ganger på rad eller for motstanderen
    $andre = $r[$rolle === 'h' ? 'j' : 'h'];
    $ant = fn(string $m): int => $m === '' ? 0 : substr_count($m, ' ') + 1;
    if ($ny['s'] > $gml['s'] && ($andre['g'] ?? 0) <= $ny['g'] && $ant($ny['m']) > 1 + (($andre['g'] ?? 0) === $ny['g'] ? $ant($andre['m']) : 0)) sj_feil('Det er ikke din tur.', 409);
    // En gammel melding som kommer sent, skal ikke ta partiet tilbake
    if ($ny['s'] > $gml['s'] && $ny['g'] >= $gml['g']) {
        q("UPDATE sj_rom SET $rolle = ?, v = v + 1, {$rolle}_sist = ?, sist = ? WHERE kode = ?", [json_encode($ny, JSON_UNESCAPED_UNICODE), $r['naa'], $r['naa'], $r['kode']]);
        $r = sj_rom($r['kode']);
    }
    db()->commit();
    sj_ut($r, $rolle);
}

try {
    if (!er_post()) { sj_tabeller(); json_ut(['ok' => true, 'tjeneste' => 'sjakkrom']); }
    sj_cors();
    sj_tabeller();
    match (post('gjor', 10)) {
        'lag' => sj_lag(), 'med' => sj_med(), 'hent' => sj_hent(), 'spill' => sj_spill(),
        default => sj_feil('Ukjent handling.'),
    };
} catch (Throwable $e) {
    error_log('sjakkrom: ' . $e->getMessage());
    json_ut(['ok' => false, 'feil' => 'Noe gikk galt på serveren. Prøv igjen om litt.'], 500);
}
