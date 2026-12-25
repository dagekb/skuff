<?php
// Den felles kontoen for skuff.no: innlogging, hvem som slipper inn hvor, loggen, og siden til admin (skuff.no/konto/).
// Funksjonene ligger i app/konto.php. (Heter ikke konto.php, for /konto/ er en side på ønskelisten.) Klienten er /konto.js, som pinmur.js laster på alle sidene.
//
//   GET  ?gjor=hvem&side=&enhet=&via=   hvem er dette, og hva slipper de inn på? Besøket logges.
//   POST ?gjor=inn | ny | ut | be       innlogging, ny bruker, logg ut, be om tilgang (JSON)
//   POST ?gjor=logg                     { enhet, besok, sek, hendelser: [...] }. Sendes som text/plain når siden lukkes.
//   GET  ?gjor=min                      alt som er lagret om den som spør: konto, logg, resultater, enheter
//   POST ?gjor=eier                     sender eieren lenken som gir adminrettigheter
//   Bare admin: GET brukere, logg, loggfil. POST bruker, lagbruker, nyttpassord, innstilling.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

function cors(bool $kreves): void {
    $opphav = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
    if (in_array($opphav, array_merge(['https://skuff.no', 'https://www.skuff.no'], array_filter([(string)cfg('varsel_opphav')])), true)) {
        header('Access-Control-Allow-Origin: ' . $opphav); header('Access-Control-Allow-Credentials: true'); header('Vary: Origin');
    } elseif ($opphav !== '' || $kreves) json_ut(['ok' => false, 'feil' => 'Bare sidene på skuff.no kan bruke denne.'], 403);
}
function nei(string $feil, int $status = 400, array $mer = []): never { json_ut(['ok' => false, 'feil' => $feil] + $mer, $status); }
// Riktig opphav og JSON (som gir forhåndssjekk i nettleseren) hindrer andre nettsteder i å gjøre noe for brukeren.
function kropp(int $maks = 8000): array {
    cors(true);
    if (!str_starts_with((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) nei('Feil format.', 415);
    $d = json_decode((string)file_get_contents('php://input', false, null, 0, $maks), true, 8);
    return is_array($d) ? $d : [];
}
function meg(): array { $b = bruker(); if (!$b) nei('Du er ikke logget inn.', 401, ['innlogget' => false]); return $b; }
function admin(): array { $b = meg(); if (!ko_tilgang((int)$b['id'])['admin']) nei('Bare for admin.', 403); return $b; }
function omraader(mixed $v): array { $v = is_array($v) ? array_values(array_unique(array_filter($v, 'is_string'))) : []; return in_array('alt', $v, true) ? ['alt'] : array_values(array_intersect($v, KO_OMRAADER)); }
function kort(array $b): array {
    $t = ko_tilgang((int)$b['id']);
    return ['innlogget' => true, 'id' => (int)$b['id'], 'navn' => (string)$b['fornavn'], 'status' => $t['status'], 'admin' => $t['admin'], 'omraader' => $t['omraader'],
        'eier' => !$t['admin'] && ko_eier((string)$b['epost']), 'spill' => (int)verdi('SELECT versjon FROM sk_lager WHERE bruker_id = ? AND app = "spill"', [$b['id']])];
}
function loggrad(array $r): array { return ['id' => (int)$r['id'], 'tid' => (int)$r['tid'], 'bruker' => $r['bruker_id'] === null ? null : (int)$r['bruker_id'], 'enhet' => (string)$r['enhet'], 'type' => (string)$r['type'], 'side' => (string)$r['side'], 'tekst' => (string)$r['tekst'], 'sek' => (int)$r['sek']]; }

function hvem(): never {
    cors(false);
    $b = bruker(); session_write_close();
    $enhet = ko_enhetskode($_GET['enhet'] ?? ''); $side = ko_sti($_GET['side'] ?? ''); $via = in_array($_GET['via'] ?? '', ['pin', 'spillkode', 'aapen'], true) ? (string)$_GET['via'] : '';
    $svar = ['ok' => true, 'pin' => ko_meta('ko_pin') !== '0'] + ($b ? kort($b) : ['innlogget' => false]);
    if ($side !== '' && $enhet !== '' && isset($_SERVER['HTTP_ORIGIN']) && bremse('ko-side|' . ip_hash(), 400, 600)) {
        $id = $b ? (int)$b['id'] : 0;
        $svar['besok'] = ko_logg('side', $b ? (($_GET['laast'] ?? '') === '1' ? 'Stoppet: har ikke tilgang' : '') : match ($via) { 'pin' => 'Gjest med pinkoden', 'spillkode' => 'Gjest med spillkoden', 'aapen' => '', default => 'Kom ikke forbi låsen' }, $b ? $id : null, $side, $enhet);
        q('INSERT INTO ko_enheter (enhet, bruker_id, navn, forst, sist) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE navn = VALUES(navn), sist = VALUES(sist)', [$enhet, $id, ko_enhetsnavn(), time(), time()]);
    }
    json_ut($svar);
}
function logg(): never {
    cors(true);
    $b = bruker(); session_write_close(); $id = $b ? (int)$b['id'] : null;
    $d = json_decode((string)file_get_contents('php://input', false, null, 0, 60000), true, 6); $enhet = ko_enhetskode($d['enhet'] ?? '');
    if (!is_array($d) || $enhet === '') nei('Feil format.');
    if (!bremse('ko-logg|' . ($id ?? ip_hash()), $b ? 400 : 100, 600)) nei('For mange på kort tid.', 429);
    if (is_int($d['besok'] ?? null) && is_int($d['sek'] ?? null)) q('UPDATE ko_logg SET sek = GREATEST(sek, ?) WHERE id = ? AND enhet = ? AND type = "side"', [max(0, min(43200, $d['sek'])), $d['besok'], $enhet]);
    $n = 0;
    foreach (array_slice(is_array($d['hendelser'] ?? null) ? $d['hendelser'] : [], 0, $b ? 60 : 15) as $h) {
        if (!is_array($h) || !in_array($h['type'] ?? '', KO_TYPER, true)) continue;
        $data = isset($h['data']) ? json_encode($h['data'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : null;
        if (ko_logg((string)$h['type'], ko_ren($h['tekst'] ?? '', 200), $id, ko_sti($h['side'] ?? ''), $enhet, is_string($data) && strlen($data) <= 8000 ? $data : null, is_int($h['alder'] ?? null) ? $h['alder'] : 0)) $n++;
    }
    json_ut(['ok' => true, 'logget' => $n]);
}
function min_konto(): never {
    cors(false); $b = meg(); session_write_close(); $id = (int)$b['id'];
    json_ut(['ok' => true] + kort($b) + [
        'fullt' => fullt_navn($b), 'epost' => (string)$b['epost'],
        'resultater' => array_map(fn($r) => loggrad($r) + ['data' => $r['data'] ? json_decode((string)$r['data'], true) : null], q('SELECT * FROM ko_logg WHERE bruker_id = ? AND type = "resultat" ORDER BY id DESC LIMIT 200', [$id])->fetchAll()),
        'logg' => array_map('loggrad', q('SELECT * FROM ko_logg WHERE bruker_id = ? ORDER BY id DESC LIMIT 300', [$id])->fetchAll()),
        'enheter' => array_map(fn($r) => ['navn' => $r['navn'], 'forst' => (int)$r['forst'], 'sist' => (int)$r['sist']], q('SELECT navn, forst, sist FROM ko_enheter WHERE bruker_id = ? ORDER BY sist DESC LIMIT 20', [$id])->fetchAll()),
        'lagret' => array_map(fn($r) => ['app' => $r['app'], 'endret' => (int)$r['endret'], 'byte' => (int)$r['byte']], q('SELECT app, endret, LENGTH(data) byte FROM sk_lager WHERE bruker_id = ?', [$id])->fetchAll()),
    ]);
}
function send_passordlenke(array $b, string $emne, string $tekst): bool {
    return send_epost((string)$b['epost'], $emne, "Hei {$b['fornavn']}!\n\n$tekst\n\n" . abs_url('nyttpassord/?til=konto&t=' . lag_nokkel((int)$b['id'], 'passord', 60)) . "\n\nLenken virker i én time. Ba du ikke om dette, kan du se bort fra e-posten.");
}
function eier(): never {
    kropp(200); $b = meg();
    if (!ko_eier((string)$b['epost'])) nei('Dette gjelder bare eieren.', 403);
    if (!bremse('ko-eier|' . $b['id'], 3, 900)) nei('Lenken er nettopp sendt. Se i søppelposten, eller vent et kvarter.', 429);
    if (!send_passordlenke($b, 'Bli admin på skuff.no', 'Trykk på lenken og velg et passord. Da har du bekreftet at adressen er din, og får adminrettigheter på skuff.no:')) nei('Fikk ikke sendt e-posten. Prøv igjen om litt.', 500);
    json_ut(['ok' => true]);
}

// ---------- Bare for admin ----------

function brukere(): never {
    cors(false); admin(); session_write_close(); $uke = time() - 7 * 86400;
    $bruk = []; foreach (q('SELECT bruker_id, COUNT(*) n, SUM(sek) sek FROM ko_logg WHERE type = "side" AND tid > ? GROUP BY bruker_id', [$uke]) as $r) $bruk[(int)$r['bruker_id']] = [(int)$r['n'], (int)$r['sek']];
    $sett = q('SELECT bruker_id, MAX(sist) FROM ko_enheter GROUP BY bruker_id')->fetchAll(PDO::FETCH_KEY_PAIR);
    $ut = [];
    foreach (q('SELECT b.id, b.fornavn, b.etternavn, b.epost, UNIX_TIMESTAMP(b.opprettet) laget, t.status, t.rolle, t.omraader, t.bedt FROM ol_brukere b LEFT JOIN ko_tilgang t ON t.bruker_id = b.id ORDER BY b.fornavn, b.id') as $r) {
        $id = (int)$r['id']; $o = json_decode((string)$r['omraader'], true);
        $ut[] = ['id' => $id, 'navn' => fullt_navn($r), 'epost' => (string)$r['epost'], 'laget' => (int)$r['laget'], 'status' => $r['status'] ?? 'ny', 'admin' => $r['rolle'] === 'admin', 'omraader' => is_array($o) ? $o : [], 'bedt' => (int)$r['bedt'],
            'sett' => (int)($sett[$id] ?? 0), 'besok' => $bruk[$id][0] ?? 0, 'sek' => $bruk[$id][1] ?? 0];
    }
    json_ut(['ok' => true, 'brukere' => $ut, 'gjester' => ['sett' => (int)($sett[0] ?? 0), 'besok' => $bruk[0][0] ?? 0, 'sek' => $bruk[0][1] ?? 0], 'pin' => ko_meta('ko_pin') !== '0', 'behold' => (int)ko_meta('ko_behold'), 'antall' => (int)verdi('SELECT COUNT(*) FROM ko_logg')]);
}
function sett_bruker(): never {
    $d = kropp(); $a = admin(); $id = is_int($d['id'] ?? null) ? $d['id'] : 0;
    $b = rad('SELECT * FROM ol_brukere WHERE id = ?', [$id]); if (!$b) nei('Finner ikke brukeren.', 404);
    if (ko_tilgang($id)['admin']) nei('Admin kan ikke endres her.');   // så du ikke stenger deg selv ute
    $status = in_array($d['status'] ?? '', ['venter', 'aktiv', 'sperret'], true) ? (string)$d['status'] : nei('Ukjent status.'); $o = omraader($d['omraader'] ?? []);
    $for = ko_tilgang($id);
    q('INSERT INTO ko_tilgang (bruker_id, status, omraader, endret) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE status = VALUES(status), omraader = VALUES(omraader), endret = VALUES(endret)', [$id, $status, json_encode($o), time()]);
    ko_logg('admin', fullt_navn($b) . ': ' . ['venter' => 'satt på vent', 'aktiv' => 'har tilgang til ' . ($o ? implode(', ', $o) : 'ingenting'), 'sperret' => 'sperret'][$status], (int)$a['id']);
    if ($status === 'aktiv' && $for['status'] === 'venter' && $o) send_epost((string)$b['epost'], 'Du har fått tilgang til skuff.no', "Hei {$b['fornavn']}!\n\nDu har sluppet inn. Logg inn her:\n\nhttps://skuff.no/");
    json_ut(['ok' => true]);
}
function lag_bruker(): never {
    $d = kropp(); $a = admin(); $navn = ko_ren($d['fornavn'] ?? '', 60); $inn = mb_strtolower(ko_ren($d['innlogging'] ?? '', 190)); $p = is_string($d['passord'] ?? null) ? $d['passord'] : '';
    if ($navn === '') nei('Skriv et navn.');
    if (!ko_brukernavn($inn) && !filter_var($inn, FILTER_VALIDATE_EMAIL)) nei('Brukernavnet må ha 3 til 30 tegn: små bokstaver, tall, punktum og bindestrek. En e-postadresse går også.');
    if (strlen($p) < 8 || strlen($p) > 500) nei('Passordet må ha minst 8 tegn.');
    if (verdi('SELECT 1 FROM ol_brukere WHERE epost = ?', [$inn])) nei('Brukernavnet er tatt.');
    q('INSERT INTO ol_brukere (fornavn, etternavn, epost, pass_hash, nyhetsbrev) VALUES (?, ?, ?, ?, 0)', [$navn, ko_ren($d['etternavn'] ?? '', 60), $inn, password_hash($p, PASSWORD_DEFAULT)]);
    $id = (int)db()->lastInsertId(); $o = omraader($d['omraader'] ?? []);
    q('INSERT INTO ko_tilgang (bruker_id, status, omraader, endret) VALUES (?, "aktiv", ?, ?)', [$id, json_encode($o), time()]);
    ko_logg('admin', 'Laget bruker for ' . $navn, (int)$a['id']); json_ut(['ok' => true, 'id' => $id]);
}
function nytt_passord(): never {
    $d = kropp(); $a = admin(); $b = rad('SELECT * FROM ol_brukere WHERE id = ?', [is_int($d['id'] ?? null) ? $d['id'] : 0]); if (!$b) nei('Finner ikke brukeren.', 404);
    if (filter_var($b['epost'], FILTER_VALIDATE_EMAIL)) { // den som har e-post, velger selv
        if (!bremse('ko-nytt|' . $b['id'], 3, 900) || !send_passordlenke($b, 'Nytt passord på skuff.no', 'Trykk på lenken for å velge et nytt passord:')) nei('Fikk ikke sendt e-posten. Prøv igjen om litt.', 500);
        ko_logg('admin', 'Sendte passordlenke til ' . fullt_navn($b), (int)$a['id']); json_ut(['ok' => true, 'sendt' => true]);
    }
    $p = is_string($d['passord'] ?? null) ? $d['passord'] : ''; if (strlen($p) < 8 || strlen($p) > 500) nei('Passordet må ha minst 8 tegn.');
    q('UPDATE ol_brukere SET pass_hash = ? WHERE id = ?', [password_hash($p, PASSWORD_DEFAULT), $b['id']]); q('DELETE FROM ol_nokler WHERE bruker_id = ?', [$b['id']]);
    ko_logg('admin', 'Byttet passord for ' . fullt_navn($b), (int)$a['id']); json_ut(['ok' => true]);
}
function innstilling(): never {
    $d = kropp(); $a = admin();
    if (is_bool($d['pin'] ?? null)) { q('REPLACE INTO ol_meta (k, v) VALUES ("ko_pin", ?)', [$d['pin'] ? '1' : '0']); ko_logg('admin', $d['pin'] ? 'Slo på pinkoden' : 'Slo av pinkoden: alle må ha konto', (int)$a['id']); }
    if (in_array($d['behold'] ?? null, [0, 90, 365, 1095], true)) { q('REPLACE INTO ol_meta (k, v) VALUES ("ko_behold", ?)', [(string)$d['behold']]); ko_logg('admin', 'Loggen beholdes ' . ($d['behold'] ? $d['behold'] . ' dager' : 'for alltid'), (int)$a['id']); }
    json_ut(['ok' => true]);
}
function loggsporring(int $antall): array {
    $h = ['1 = 1']; $p = [];
    if (($_GET['bruker'] ?? '') !== '') { if ($_GET['bruker'] === '0') $h[] = 'l.bruker_id IS NULL'; else { $h[] = 'l.bruker_id = ?'; $p[] = (int)$_GET['bruker']; } }
    if (preg_match('/^[a-z]{2,12}$/', (string)($_GET['type'] ?? ''))) { $h[] = 'l.type = ?'; $p[] = $_GET['type']; }
    if (preg_match('/^\d{4}-\d\d-\d\d$/', (string)($_GET['dag'] ?? '')) && ($t = strtotime($_GET['dag'] . ' 00:00 Europe/Oslo'))) { $h[] = 'l.tid BETWEEN ? AND ?'; array_push($p, $t, strtotime($_GET['dag'] . ' 23:59:59 Europe/Oslo')); }
    if (($s = ko_ren($_GET['sok'] ?? '', 60)) !== '') { $h[] = '(l.tekst LIKE ? OR l.side LIKE ?)'; $s = '%' . addcslashes($s, '%_\\') . '%'; array_push($p, $s, $s); }
    if ((int)($_GET['for'] ?? 0) > 0) { $h[] = 'l.id < ?'; $p[] = (int)$_GET['for']; }
    return q('SELECT l.*, b.fornavn, b.etternavn, e.navn enhetsnavn FROM ko_logg l LEFT JOIN ol_brukere b ON b.id = l.bruker_id LEFT JOIN ko_enheter e ON e.enhet = l.enhet AND e.bruker_id = COALESCE(l.bruker_id, 0) WHERE ' . implode(' AND ', $h) . ' ORDER BY l.id DESC LIMIT ' . $antall, $p)->fetchAll();
}
function hele_loggen(): never {
    cors(false); admin(); session_write_close();
    $r = loggsporring(101); json_ut(['ok' => true, 'mer' => count($r) > 100, 'logg' => array_map(fn($x) => loggrad($x) + ['navn' => $x['bruker_id'] === null ? 'Gjest' : trim($x['fornavn'] . ' ' . $x['etternavn']), 'enhetsnavn' => (string)$x['enhetsnavn'], 'data' => $x['data'] ? json_decode((string)$x['data'], true) : null], array_slice($r, 0, 100))]);
}
function loggfil(): never {
    cors(false); admin(); session_write_close();
    header('Content-Type: text/csv; charset=utf-8'); header('Content-Disposition: attachment; filename="skuff-logg-' . date('Y-m-d') . '.csv"');
    $f = fopen('php://output', 'w'); fwrite($f, "\xEF\xBB\xBF"); $trygg = fn($s) => preg_match('/^[=+\-@\t\r]/', (string)$s) ? "'" . $s : (string)$s; // et regneark skal ikke kjøre det noen har skrevet
    fputcsv($f, ['Tid', 'Hvem', 'Hva', 'Side', 'Tekst', 'Sekunder', 'Enhet', 'Detaljer'], ';', '"', '');
    foreach (loggsporring(50000) as $x) fputcsv($f, array_map($trygg, [(new DateTime('@' . $x['tid']))->setTimezone(new DateTimeZone('Europe/Oslo'))->format('Y-m-d H:i:s'), $x['bruker_id'] === null ? 'Gjest' : trim($x['fornavn'] . ' ' . $x['etternavn']), $x['type'], $x['side'], $x['tekst'], $x['sek'], $x['enhetsnavn'], $x['data']]), ';', '"', '');
    exit;
}

try {
    $gjor = (string)($_GET['gjor'] ?? '');
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') { cors(true); header('Access-Control-Allow-Methods: GET, POST'); header('Access-Control-Allow-Headers: Content-Type'); header('Access-Control-Max-Age: 86400'); http_response_code(204); exit; }
    start_okt(); ko_tabeller();
    db()->exec('CREATE TABLE IF NOT EXISTS sk_lager (bruker_id INT UNSIGNED NOT NULL, app VARCHAR(20) NOT NULL, data MEDIUMTEXT NOT NULL, versjon INT UNSIGNED NOT NULL, endret INT UNSIGNED NOT NULL, PRIMARY KEY (bruker_id, app)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci');
    if (er_post()) {
        if ($gjor === 'inn' || $gjor === 'ny') { $d = kropp(); [$status, $feil, $b] = $gjor === 'inn' ? ko_prov_inn($d) : ko_ny_bruker($d); if (!$b) nei($feil, $status); ko_be($b); json_ut(['ok' => true, 'pin' => ko_meta('ko_pin') !== '0'] + kort($b)); }
        if ($gjor === 'ut') { kropp(100); logg_ut(); json_ut(['ok' => true, 'innlogget' => false]); }
        if ($gjor === 'be') { $d = kropp(200); $b = meg(); ko_be($b, in_array($d['omraade'] ?? '', KO_OMRAADER, true) ? (string)$d['omraade'] : ''); json_ut(['ok' => true]); }
        if ($gjor === 'logg') logg();
        if ($gjor === 'eier') eier();
        if ($gjor === 'bruker') sett_bruker();
        if ($gjor === 'lagbruker') lag_bruker();
        if ($gjor === 'nyttpassord') nytt_passord();
        if ($gjor === 'innstilling') innstilling();
    } else {
        if ($gjor === 'hvem') hvem();
        if ($gjor === 'min') min_konto();
        if ($gjor === 'brukere') brukere();
        if ($gjor === 'logg') hele_loggen();
        if ($gjor === 'loggfil') loggfil();
        if ($gjor === 'tilbake') { // en omdirigering til et annet nettsted rett etter et skjema stoppes av nettleseren (CSP form-action), så siden går videre selv
            $til = e(ko_side()); header('Content-Type: text/html; charset=utf-8');
            exit('<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=' . $til . '"><title>skuff.no</title></head><body style="font:17px/1.5 system-ui,sans-serif;padding:2rem"><p>Passordet er lagret. <a href="' . $til . '">Gå til kontoen din</a></p></body></html>');
        }
    }
    nei('Finnes ikke.', 404, ['tjeneste' => 'konto']);
} catch (Throwable $e) {
    error_log('konto: ' . $e->getMessage()); nei('Noe gikk galt på serveren. Prøv igjen om litt.', 500);
}
