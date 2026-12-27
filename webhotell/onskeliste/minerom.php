<?php
// Rom til Minesveiper på skuff.no/spill/minesveiper/: to spiller på samme brett fra hver sin enhet, og andre med koden kan se på.
//
// Ligger sammen med ønskelisten fordi databasen er her (som sjakkrom.php), og låner bare oppsett, database og bremse fra
// app/lib.php. Tabellen heter mi_rom. Ingen innlogging og ingen informasjonskapsler.
//
// Tjenesten legger minene og avgjør hvert trekk. Enhetene får bare vite hva som ligger i rutene som er åpnet, og resten av minene
// først når partiet er over, så ingen kan lese fasiten i nettleseren. Reglene er de samme som i spill/minesveiper/motor.js.
//
// Alt er POST med vanlige skjemafelt, så nettleseren slipper forhåndssjekk. Enhetene spør omtrent én gang i sekundet.
//
//   gjor=lag      navn, str (a–f), start (h/j/?)   nytt rom. Gir kode og nøkkel. Den som lager rommet, er «h» (rød), den andre «j» (blå).
//   gjor=med      kode, navn                       sett deg ved brettet. Gir nøkkel, eller rolle «s» (ser på) når begge plassene er tatt.
//                                                  Samme navn som en som er borte: man får plassen tilbake.
//   gjor=hent     kode, nokkel, v                  tilstanden nå, eller bare hvem som er her når ingenting er endret siden v.
//   gjor=trekk    …, g, nr, t                      trekk nummer nr i parti g: «34» åpner rute 34, «b34» bomber rundt den.
//                                                  Er trekket alt gjort, skjer det ingenting, så det er trygt å sende det på nytt.
//   gjor=oppgi    …, g                             gi opp.
//   gjor=omkamp   …, g                             nytt parti når begge vil. Den andre begynner da.
//
// Rom der ingen ble med, slettes etter et døgn, og andre når de ikke har vært åpnet på 30 dager. Det skjer når noen lager et nytt.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';

const MI_OPPHAV = ['https://skuff.no', 'https://www.skuff.no'];
const MI_BORTE = 12;              // sekunder uten livstegn før en spiller vises som borte
const MI_TOMT = 86400;            // rom der ingen ble med
const MI_GAMMELT = 30 * 86400;
// Ruter bortover, ruter nedover og miner. Som STR i motor.js. «l» og «s» er de første brettene, med flere miner: rom som ble laget
// med dem, spiller ferdig partiet, og får brettet i MI_ERSTATT ved omkamp.
const MI_STR = ['a' => [10, 10, 15], 'b' => [16, 16, 39], 'c' => [22, 22, 73], 'd' => [16, 8, 19], 'e' => [24, 12, 43], 'f' => [30, 16, 73], 'l' => [16, 16, 51], 's' => [10, 10, 21]];
const MI_ERSTATT = ['l' => 'b', 's' => 'a'];

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

function mi_tabeller(): void {
    try {
        $v = (int)verdi('SELECT v FROM ol_meta WHERE k = "mi_skjema"');
        if ($v >= 2) return;
    } catch (PDOException $e) { $v = 0; /* ønskelistens tabeller finnes ikke ennå */ }
    sjekk_skjema();
    db()->exec("CREATE TABLE IF NOT EXISTS mi_rom (
        kode CHAR(5) PRIMARY KEY, str CHAR(1) NOT NULL, v INT UNSIGNED NOT NULL DEFAULT 1,
        g INT UNSIGNED NOT NULL DEFAULT 1, start CHAR(1) NOT NULL, kart VARCHAR(1000) NOT NULL, trekk TEXT NOT NULL,
        opp CHAR(1) NOT NULL DEFAULT '', omk CHAR(1) NOT NULL DEFAULT '',
        h_navn VARCHAR(20) NOT NULL, j_navn VARCHAR(20) NOT NULL DEFAULT '',
        h_nokkel CHAR(64) NOT NULL, j_nokkel CHAR(64) NOT NULL DEFAULT '',
        h_sist INT UNSIGNED NOT NULL DEFAULT 0, j_sist INT UNSIGNED NOT NULL DEFAULT 0,
        sist INT UNSIGNED NOT NULL, KEY (sist)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    if ($v === 1) db()->exec('ALTER TABLE mi_rom MODIFY kart VARCHAR(1000) NOT NULL');   // større brett
    q("REPLACE INTO ol_meta (k, v) VALUES ('mi_skjema', '2')");
}

function mi_feil(string $tekst, int $status = 400, array $mer = []): never {
    if (db()->inTransaction()) db()->rollBack();
    json_ut(['ok' => false, 'feil' => $tekst] + $mer, $status);
}

// Bare sidene på skuff.no får bruke tjenesten fra en nettleser.
function mi_cors(): void {
    $opphav = $_SERVER['HTTP_ORIGIN'] ?? '';
    $tillatt = array_merge(MI_OPPHAV, array_filter([(string)cfg('varsel_opphav')]));
    if (!in_array($opphav, $tillatt, true)) json_ut(['ok' => false, 'feil' => 'Dette gjøres fra skuff.no.'], 403);
    header('Access-Control-Allow-Origin: ' . $opphav);
    header('Vary: Origin');
}

function mi_navn(): string {
    $n = trim((string)preg_replace('/\s+/u', ' ', (string)preg_replace('/[^\p{L}\p{N} .\'\-]/u', '', post('navn', 60))));
    return trim(mb_substr($n, 0, 14));
}

// ---------- Brettet ----------

function mi_rundt(int $b, int $h, int $i, int $r): array {
    $y = intdiv($i, $b); $x = $i % $b; $ut = [];
    for ($v = max(0, $y - $r); $v <= min($h - 1, $y + $r); $v++) for ($u = max(0, $x - $r); $u <= min($b - 1, $x + $r); $u++) $ut[] = $v * $b + $u;
    return $ut;
}
// Ett tegn per rute: x er en mine, ellers tallet i ruta. Naboen til seg selv er med i rundt(), men en rute uten mine teller ikke seg selv.
function mi_kart(string $str): string {
    [$b, $h, $m] = MI_STR[$str]; $n = $b * $h;
    $alle = range(0, $n - 1); $mine = [];
    for ($i = 0; $i < $m; $i++) { $j = random_int($i, $n - 1); [$alle[$i], $alle[$j]] = [$alle[$j], $alle[$i]]; $mine[$alle[$i]] = true; }
    return mi_tegn($str, $mine);
}
function mi_tegn(string $str, array $mine): string {
    [$b, $h] = MI_STR[$str]; $kart = '';
    for ($i = 0; $i < $b * $h; $i++) $kart .= isset($mine[$i]) ? 'x' : (string)count(array_filter(mi_rundt($b, $h, $i, 1), fn($x) => isset($mine[$x])));
    return $kart;
}
// Det første trykket i et parti treffer aldri en mine: ligger det en der, flyttes den til en tilfeldig ledig rute.
function mi_trygg_start(string $kart, string $str, int $felt): string {
    if (($kart[$felt] ?? '') !== 'x') return $kart;
    $mine = []; $ledig = [];
    for ($i = 0; $i < strlen($kart); $i++) if ($kart[$i] === 'x') $mine[$i] = true; else $ledig[] = $i;
    unset($mine[$felt]); $mine[$ledig[random_int(0, count($ledig) - 1)]] = true;
    return mi_tegn($str, $mine);
}
function mi_ny(array $r): array {
    [$b, $h, $m] = MI_STR[$r['str']];
    return ['b' => $b, 'h' => $h, 'kart' => $r['kart'], 'aapen' => [], 'poeng' => ['h' => 0, 'j' => 0], 'bombe' => ['h' => true, 'j' => true], 'tur' => $r['start'], 'nr' => 0, 'maal' => intdiv($m + 1, 2), 'vinner' => ''];
}
// Gjør trekket på $s. Usann hvis det ikke er lov.
function mi_gjor(array &$s, string $t): bool {
    if (!preg_match('/^(b?)(\d{1,3})$/D', $t, $m) || (int)$m[2] >= $s['b'] * $s['h'] || $s['vinner'] !== '') return false;
    $hvem = $s['tur']; $andre = $hvem === 'h' ? 'j' : 'h'; $felt = (int)$m[2]; $bombe = $m[1] === 'b';
    if ($bombe && (!$s['bombe'][$hvem] || $s['poeng'][$hvem] >= $s['poeng'][$andre])) return false;
    $ko = array_filter($bombe ? mi_rundt($s['b'], $s['h'], $felt, 2) : [$felt], fn($i) => !isset($s['aapen'][$i]));
    if (!$ko) return false;
    $funnet = 0;
    while ($ko) {
        $i = array_pop($ko);
        if (isset($s['aapen'][$i])) continue;
        $s['aapen'][$i] = true;
        if ($s['kart'][$i] === 'x') $funnet++;
        elseif ($s['kart'][$i] === '0') foreach (mi_rundt($s['b'], $s['h'], $i, 1) as $n) if (!isset($s['aapen'][$n])) $ko[] = $n;
    }
    if ($bombe) $s['bombe'][$hvem] = false;
    $s['poeng'][$hvem] += $funnet; $s['nr']++;
    if ($s['poeng'][$hvem] >= $s['maal']) $s['vinner'] = $hvem;
    elseif (!$funnet) $s['tur'] = $andre;
    return true;
}
function mi_spill(array $r): array {
    $s = mi_ny($r);
    foreach (array_filter(explode(' ', $r['trekk']), 'strlen') as $t) mi_gjor($s, $t);
    if ($s['vinner'] === '' && $r['opp'] !== '') $s['vinner'] = $r['opp'] === 'h' ? 'j' : 'h';
    return $s;
}

// ---------- Rommet ----------

// Med $laas kan ingen andre endre rommet før vi er ferdige. Klokka er databasens.
function mi_rom(string $kode, bool $laas = false): ?array {
    if (!preg_match('/^\d{5}$/D', $kode)) return null;
    $r = rad('SELECT *, UNIX_TIMESTAMP() AS naa FROM mi_rom WHERE kode = ?' . ($laas ? ' FOR UPDATE' : ''), [$kode]);
    if (!$r) return null;
    foreach (['v', 'g', 'h_sist', 'j_sist', 'sist', 'naa'] as $k) $r[$k] = (int)$r[$k];
    return $r;
}
// Bare gale koder teller i bremsen, så mange på samme nett slipper inn, men ingen kan lete etter rom. Den som alt spiller i
// rommet (har nøkkelen), stoppes aldri av at andre på samme nett taster feil.
function mi_finn(string $kode, bool $laas = false): array {
    $bremse = 'mi-kode|' . ip_hash();
    $stengt = (int)verdi('SELECT COUNT(*) FROM ol_bremse WHERE nokkel = ? AND tid > ?', [substr(hemmelig($bremse), 0, 40), time() - 600]) >= 40;
    if ($laas) db()->beginTransaction();
    $r = mi_rom($kode, $laas);
    $n = hash('sha256', post('nokkel', 32));
    if ($stengt && !($r && (hash_equals($r['h_nokkel'], $n) || hash_equals($r['j_nokkel'], $n)))) mi_feil('For mange gale koder. Vent ti minutter og prøv igjen.', 429);
    if ($r) return $r;
    if ($laas) db()->rollBack();
    bremse($bremse, 1000, 600);
    mi_feil('Finner ikke noe rom med den koden. Sjekk tallene og prøv igjen.', 404, ['borte' => true]);
}
// Nøkkelen ligger på enheten, og her bare som SHA-256. Uten nøkkel ser man på.
function mi_rolle(array $r): string {
    $n = post('nokkel', 32);
    if ($n === '') return 's';
    $n = hash('sha256', $n);
    if (hash_equals($r['h_nokkel'], $n)) return 'h';
    if ($r['j_nokkel'] !== '' && hash_equals($r['j_nokkel'], $n)) return 'j';
    mi_feil('Du spiller dette partiet på en annen enhet nå.', 409, ['overtatt' => true]);
}
function mi_ut(array $r, string $rolle, array $mer = []): never {
    $med = $r['j_nokkel'] !== '';
    $her = fn(string $k): bool => $rolle === $k || $r[$k . '_sist'] > $r['naa'] - MI_BORTE;
    $ut = ['ok' => true, 'v' => $r['v'], 'rolle' => $rolle, 'her' => ['h' => $her('h'), 'j' => $med && $her('j')]];
    if ((int)post('v', 10) !== $r['v'] || $mer) {
        // Bare rutene som er åpnet, og resten av kartet når partiet er over
        $s = mi_spill($r); $kart = $r['kart'];
        if ($s['vinner'] === '') for ($i = 0; $i < strlen($kart); $i++) if (!isset($s['aapen'][$i])) $kart[$i] = '.';
        $ut += ['kode' => $r['kode'], 'str' => $r['str'], 'g' => $r['g'], 'start' => $r['start'], 'med' => $med, 'navn' => ['h' => $r['h_navn'], 'j' => $r['j_navn']],
            'trekk' => $r['trekk'], 'kart' => $kart, 'tur' => $s['tur'], 'poeng' => $s['poeng'], 'vinner' => $s['vinner'], 'opp' => $r['opp'], 'omk' => $r['omk']];
    }
    json_ut($ut + $mer);
}
// Lagrer og svarer med den nye tilstanden
function mi_lagre(array $r, string $rolle, string $sett, array $p): never {
    q("UPDATE mi_rom SET $sett, v = v + 1, {$rolle}_sist = ?, sist = ? WHERE kode = ?", [...$p, $r['naa'], $r['naa'], $r['kode']]);
    $r = mi_rom($r['kode']);
    db()->commit();
    mi_ut($r, $rolle);
}

// ---------- Handlingene ----------

function mi_lag(): never {
    $str = post('str', 1); $start = post('start', 1);
    if (!isset(MI_STR[$str]) || !in_array($start, ['h', 'j', '?'], true)) mi_feil('Valgene stemmer ikke. Last siden på nytt.');
    if ($start === '?') $start = random_int(0, 1) ? 'h' : 'j';
    if (!bremse('mi-lag|' . ip_hash(), 40, 3600)) mi_feil('Det er laget mange rom herfra. Vent litt og prøv igjen.', 429);
    $naa = (int)verdi('SELECT UNIX_TIMESTAMP()');
    q('DELETE FROM mi_rom WHERE sist < ? AND (j_nokkel = "" OR sist < ?) LIMIT 100', [$naa - MI_TOMT, $naa - MI_GAMMELT]);
    $nokkel = bin2hex(random_bytes(16)); $navn = mi_navn(); $kart = mi_kart($str);
    for ($i = 0; ; $i++) {
        $kode = (string)random_int(10000, 99999);
        try {
            q('INSERT INTO mi_rom (kode, str, start, kart, trekk, h_navn, h_nokkel, h_sist, sist) VALUES (?, ?, ?, ?, "", ?, ?, ?, ?)', [$kode, $str, $start, $kart, $navn, hash('sha256', $nokkel), $naa, $naa]);
            break;
        } catch (PDOException $e) { if ($e->getCode() !== '23000' || $i > 20) throw $e; }   // koden er i bruk
    }
    mi_ut(mi_rom($kode), 'h', ['nokkel' => $nokkel]);
}

function mi_med(): never {
    $navn = mi_navn();
    $r = mi_finn(post('kode', 5), true);
    $rolle = 's';
    if ($r['j_nokkel'] === '') $rolle = 'j';
    elseif ($navn !== '') foreach (['j', 'h'] as $k) {
        if (mb_strtolower($r[$k . '_navn']) === mb_strtolower($navn) && $r[$k . '_sist'] <= $r['naa'] - MI_BORTE) { $rolle = $k; break; }
    }
    if ($rolle === 's') { db()->commit(); mi_ut($r, 's', ['nokkel' => '']); }
    $nokkel = bin2hex(random_bytes(16));
    if ($r['j_nokkel'] === '') q('UPDATE mi_rom SET j_navn = ?, v = v + 1 WHERE kode = ?', [$navn, $r['kode']]);
    // $rolle er alltid «h» eller «j» her
    q("UPDATE mi_rom SET {$rolle}_nokkel = ?, {$rolle}_sist = ?, sist = ? WHERE kode = ?", [hash('sha256', $nokkel), $r['naa'], $r['naa'], $r['kode']]);
    $r = mi_rom($r['kode']);
    db()->commit();
    mi_ut($r, $rolle, ['nokkel' => $nokkel]);
}

function mi_hent(): never {
    $r = mi_finn(post('kode', 5));
    $rolle = mi_rolle($r);
    // Livstegn skrives bare hvert tredje sekund, og bare av dem som spiller
    if ($rolle !== 's' && $r[$rolle . '_sist'] < $r['naa'] - 2) q("UPDATE mi_rom SET {$rolle}_sist = ?, sist = ? WHERE kode = ?", [$r['naa'], $r['naa'], $r['kode']]);
    mi_ut($r, $rolle);
}

// Trekk, gi opp og omkamp. Gjelder det et parti eller et trekk som alt er forbi, får man bare tilstanden tilbake.
function mi_handling(string $gjor): never {
    $r = mi_finn(post('kode', 5), true);
    $rolle = mi_rolle($r);
    if ($rolle === 's') mi_feil('Du ser bare på i dette rommet.', 403);
    if ($r['j_nokkel'] === '') mi_feil('Vent til den andre er med.', 409);
    if ((int)post('g', 6) === $r['g']) {
        $s = mi_spill($r);
        if ($gjor === 'trekk' && $s['vinner'] === '' && post('nr', 4) === (string)$s['nr']) {
            $t = post('t', 4);
            if ($s['tur'] !== $rolle) mi_feil('Det er ikke din tur.', 409);
            if ($s['nr'] === 0 && ctype_digit($t)) $s['kart'] = mi_trygg_start($s['kart'], $r['str'], (int)$t);
            if (!mi_gjor($s, $t)) mi_feil('Det trekket går ikke.', 409);
            mi_lagre($r, $rolle, 'trekk = ?, kart = ?', [trim($r['trekk'] . ' ' . $t), $s['kart']]);
        }
        if ($gjor === 'oppgi' && $s['vinner'] === '') mi_lagre($r, $rolle, 'opp = ?', [$rolle]);
        if ($gjor === 'omkamp' && $s['vinner'] !== '' && $r['omk'] !== $rolle) {
            if ($r['omk'] === '') mi_lagre($r, $rolle, 'omk = ?', [$rolle]);
            $str = MI_ERSTATT[$r['str']] ?? $r['str'];
            mi_lagre($r, $rolle, 'g = g + 1, str = ?, start = ?, kart = ?, trekk = "", opp = "", omk = ""', [$str, $r['start'] === 'h' ? 'j' : 'h', mi_kart($str)]);
        }
    }
    db()->commit();
    mi_ut($r, $rolle);
}

try {
    if (!er_post()) { mi_tabeller(); json_ut(['ok' => true, 'tjeneste' => 'minerom']); }
    mi_cors();
    mi_tabeller();
    $gjor = post('gjor', 10);
    match ($gjor) {
        'lag' => mi_lag(), 'med' => mi_med(), 'hent' => mi_hent(), 'trekk', 'oppgi', 'omkamp' => mi_handling($gjor),
        default => mi_feil('Ukjent handling.'),
    };
} catch (Throwable $e) {
    error_log('minerom: ' . $e->getMessage());
    json_ut(['ok' => false, 'feil' => 'Noe gikk galt på serveren. Prøv igjen om litt.'], 500);
}
