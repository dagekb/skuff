<?php
// Den felles kontoen for skuff.no: innlogging, hvem som slipper inn hvor, resultatene, og siden til admin (skuff.no/konto/).
// Funksjonene ligger i app/konto.php. (Heter ikke konto.php, for /konto/ er en side på ønskelisten.) Klienten er /konto.js, som pinmur.js laster på alle sidene.
//
//   GET  ?gjor=hvem                   hvem er dette, og hva slipper de inn på?
//   POST ?gjor=inn | ny | ut | be       innlogging, ny bruker, logg ut, be om tilgang (JSON)
//   POST ?gjor=resultat                { resultater: [...] } fra ferdige spill. Sendes som text/plain når siden lukkes.
//   GET  ?gjor=min                      kontoen til den som spør: tilgang, resultater og hva som er lagret
//   POST ?gjor=eier                     sender eieren lenken som gir adminrettigheter
//   Bare admin: GET brukere. POST bruker, lagbruker, nyttpassord, innstilling.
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

function hvem(): never { cors(false); $b = bruker(); session_write_close(); json_ut(['ok' => true, 'pin' => ko_meta('ko_pin') !== '0'] + ($b ? kort($b) : ['innlogget' => false])); }
function resultat(): never {
    cors(true); $b = meg(); session_write_close(); $d = json_decode((string)file_get_contents('php://input', false, null, 0, 60000), true, 6);
    if (!is_array($d['resultater'] ?? null)) nei('Feil format.');
    if (!bremse('ko-resultat|' . $b['id'], 200, 600)) nei('For mange på kort tid.', 429);
    $n = 0;
    foreach (array_slice($d['resultater'], 0, 40) as $h) {
        if (!is_array($h) || ($tekst = ko_ren($h['tekst'] ?? '', 200)) === '') continue;
        $data = isset($h['data']) ? json_encode($h['data'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : null; $alder = is_int($h['alder'] ?? null) ? max(0, min(30 * 86400, $h['alder'])) : 0;
        q('INSERT INTO ko_resultater (bruker_id, tid, side, tekst, data) VALUES (?, ?, ?, ?, ?)', [$b['id'], time() - $alder, ko_sti($h['side'] ?? ''), $tekst, is_string($data) && strlen($data) <= 8000 ? $data : null]); $n++;
    }
    json_ut(['ok' => true, 'lagret' => $n]);
}
function min_konto(): never {
    cors(false); $b = meg(); session_write_close(); $id = (int)$b['id'];
    json_ut(['ok' => true] + kort($b) + [
        'fullt' => fullt_navn($b), 'epost' => (string)$b['epost'],
        'resultater' => array_map(fn($r) => ['id' => (int)$r['id'], 'tid' => (int)$r['tid'], 'side' => (string)$r['side'], 'tekst' => (string)$r['tekst'], 'data' => $r['data'] ? json_decode((string)$r['data'], true) : null], q('SELECT * FROM ko_resultater WHERE bruker_id = ? ORDER BY tid DESC, id DESC LIMIT 200', [$id])->fetchAll()),
        'lagret' => array_map(fn($r) => ['app' => $r['app'], 'endret' => (int)$r['endret']], q('SELECT app, endret FROM sk_lager WHERE bruker_id = ?', [$id])->fetchAll()),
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
    cors(false); admin(); session_write_close(); $ut = [];
    foreach (q('SELECT b.id, b.fornavn, b.etternavn, b.epost, UNIX_TIMESTAMP(b.sist_inn) sett, t.status, t.rolle, t.omraader FROM ol_brukere b LEFT JOIN ko_tilgang t ON t.bruker_id = b.id ORDER BY b.fornavn, b.id') as $r) {
        $o = json_decode((string)$r['omraader'], true);
        $ut[] = ['id' => (int)$r['id'], 'navn' => fullt_navn($r), 'epost' => (string)$r['epost'], 'status' => $r['status'] ?? 'ny', 'admin' => $r['rolle'] === 'admin', 'omraader' => is_array($o) ? $o : [], 'sett' => (int)$r['sett']];
    }
    json_ut(['ok' => true, 'brukere' => $ut, 'pin' => ko_meta('ko_pin') !== '0']);
}
function sett_bruker(): never {
    $d = kropp(); admin(); $id = is_int($d['id'] ?? null) ? $d['id'] : 0;
    $b = rad('SELECT * FROM ol_brukere WHERE id = ?', [$id]); if (!$b) nei('Finner ikke brukeren.', 404);
    if (ko_tilgang($id)['admin']) nei('Admin kan ikke endres her.');   // så du ikke stenger deg selv ute
    $status = in_array($d['status'] ?? '', ['venter', 'aktiv', 'sperret'], true) ? (string)$d['status'] : nei('Ukjent status.'); $o = omraader($d['omraader'] ?? []);
    $for = ko_tilgang($id);
    q('INSERT INTO ko_tilgang (bruker_id, status, omraader, endret) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE status = VALUES(status), omraader = VALUES(omraader), endret = VALUES(endret)', [$id, $status, json_encode($o), time()]);
    if ($status === 'aktiv' && $for['status'] === 'venter' && $o) send_epost((string)$b['epost'], 'Du har fått tilgang til skuff.no', "Hei {$b['fornavn']}!\n\nDu har sluppet inn. Logg inn her:\n\nhttps://skuff.no/");
    json_ut(['ok' => true]);
}
function lag_bruker(): never {
    $d = kropp(); admin(); $navn = ko_ren($d['fornavn'] ?? '', 60); $inn = mb_strtolower(ko_ren($d['innlogging'] ?? '', 190)); $p = is_string($d['passord'] ?? null) ? $d['passord'] : '';
    if ($navn === '') nei('Skriv et navn.');
    if (!ko_brukernavn($inn) && !filter_var($inn, FILTER_VALIDATE_EMAIL)) nei('Brukernavnet må ha 3 til 30 tegn: små bokstaver, tall, punktum og bindestrek. En e-postadresse går også.');
    if (strlen($p) < 8 || strlen($p) > 500) nei('Passordet må ha minst 8 tegn.');
    if (verdi('SELECT 1 FROM ol_brukere WHERE epost = ?', [$inn])) nei('Brukernavnet er tatt.');
    q('INSERT INTO ol_brukere (fornavn, etternavn, epost, pass_hash, nyhetsbrev) VALUES (?, ?, ?, ?, 0)', [$navn, ko_ren($d['etternavn'] ?? '', 60), $inn, password_hash($p, PASSWORD_DEFAULT)]);
    $id = (int)db()->lastInsertId(); $o = omraader($d['omraader'] ?? []);
    q('INSERT INTO ko_tilgang (bruker_id, status, omraader, endret) VALUES (?, "aktiv", ?, ?)', [$id, json_encode($o), time()]);
    json_ut(['ok' => true, 'id' => $id]);
}
function nytt_passord(): never {
    $d = kropp(); admin(); $b = rad('SELECT * FROM ol_brukere WHERE id = ?', [is_int($d['id'] ?? null) ? $d['id'] : 0]); if (!$b) nei('Finner ikke brukeren.', 404);
    if (filter_var($b['epost'], FILTER_VALIDATE_EMAIL)) { // den som har e-post, velger selv
        if (!bremse('ko-nytt|' . $b['id'], 3, 900) || !send_passordlenke($b, 'Nytt passord på skuff.no', 'Trykk på lenken for å velge et nytt passord:')) nei('Fikk ikke sendt e-posten. Prøv igjen om litt.', 500);
        json_ut(['ok' => true, 'sendt' => true]);
    }
    $p = is_string($d['passord'] ?? null) ? $d['passord'] : ''; if (strlen($p) < 8 || strlen($p) > 500) nei('Passordet må ha minst 8 tegn.');
    q('UPDATE ol_brukere SET pass_hash = ? WHERE id = ?', [password_hash($p, PASSWORD_DEFAULT), $b['id']]); q('DELETE FROM ol_nokler WHERE bruker_id = ?', [$b['id']]);
    json_ut(['ok' => true]);
}
function innstilling(): never {
    $d = kropp(200); admin(); if (!is_bool($d['pin'] ?? null)) nei('Ukjent innstilling.');
    q('REPLACE INTO ol_meta (k, v) VALUES ("ko_pin", ?)', [$d['pin'] ? '1' : '0']); json_ut(['ok' => true]);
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
        if ($gjor === 'resultat') resultat();
        if ($gjor === 'eier') eier();
        if ($gjor === 'bruker') sett_bruker();
        if ($gjor === 'lagbruker') lag_bruker();
        if ($gjor === 'nyttpassord') nytt_passord();
        if ($gjor === 'innstilling') innstilling();
    } else {
        if ($gjor === 'hvem') hvem();
        if ($gjor === 'min') min_konto();
        if ($gjor === 'brukere') brukere();
        if ($gjor === 'tilbake') { // en omdirigering til et annet nettsted rett etter et skjema stoppes av nettleseren (CSP form-action), så siden går videre selv
            $til = e(ko_side()); header('Content-Type: text/html; charset=utf-8');
            exit('<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=' . $til . '"><title>skuff.no</title></head><body style="font:17px/1.5 system-ui,sans-serif;padding:2rem"><p>Passordet er lagret. <a href="' . $til . '">Gå til kontoen din</a></p></body></html>');
        }
    }
    nei('Finnes ikke.', 404, ['tjeneste' => 'konto']);
} catch (Throwable $e) {
    error_log('konto: ' . $e->getMessage()); nei('Noe gikk galt på serveren. Prøv igjen om litt.', 500);
}
