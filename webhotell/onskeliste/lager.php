<?php
// Felles lagring for sider på skuff.no som lagrer alt som én JSON per bruker (Livsplan, Pengeplanleggeren og
// fremgangen i barnas lærespill, der en voksen er logget inn).
// Samme oppbygging som matplan.php, men med appen som parameter. Man logger inn med ønskeliste-brukeren.
//
//   GET  ?app=livsplan&gjor=hent      { innlogget, navn, versjon, data }
//   POST ?app=livsplan&gjor=lagre     JSON { versjon, data }. 409 hvis den er endret fra en annen enhet i mellomtiden.
//   GET  ?app=livsplan&gjor=logginn   innlogging og tilbake til siden etterpå.
//   POST ?app=livsplan&gjor=inn       JSON { epost, passord }: innlogging rett fra siden (Livsplanleggeren). Huskes i 90 dager.
//   POST ?app=livsplan&gjor=ut        logger ut.
//   POST ?app=livsplan&gjor=ny        JSON { fornavn, etternavn, epost, passord }: ny bruker rett fra siden (som nybruker.php).
//
// Tabellen heter sk_lager, med én rad per bruker og app.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';

const SK_APPER = ['livsplan', 'penger', 'barn'];
const SK_OPPHAV = ['https://skuff.no', 'https://www.skuff.no'];
const SK_MAKS_BYTE = 2000000;

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

// Siden på skuff.no. Lokalt kan adressen settes med skuff_url i _config.php.
const SK_SIDER = ['livsplan' => 'livsplanleggeren', 'penger' => 'pengeplan', 'barn' => 'barn'];
function sk_side(string $app): string { return rtrim((string)(cfg('skuff_url') ?: 'https://skuff.no'), '/') . '/' . (SK_SIDER[$app] ?? $app) . '/'; }

function sk_tabeller(): void {
    try {
        if ((int)verdi('SELECT v FROM ol_meta WHERE k = "sk_skjema"') >= 1) return;
    } catch (PDOException $e) { /* ønskelistens tabeller finnes ikke ennå */ }
    sjekk_skjema();
    $m = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    db()->exec("CREATE TABLE IF NOT EXISTS sk_lager (
        bruker_id INT UNSIGNED NOT NULL, app VARCHAR(20) NOT NULL, data MEDIUMTEXT NOT NULL,
        versjon INT UNSIGNED NOT NULL, endret INT UNSIGNED NOT NULL, PRIMARY KEY (bruker_id, app)) $m");
    q("REPLACE INTO ol_meta (k, v) VALUES ('sk_skjema', '1')");
}

function sk_json(array $d, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// Bare sidene på skuff.no får lese og skrive.
function sk_cors(bool $kreves): void {
    $opphav = $_SERVER['HTTP_ORIGIN'] ?? '';
    $tillatt = array_merge(SK_OPPHAV, array_filter([(string)cfg('varsel_opphav')]));
    if (in_array($opphav, $tillatt, true)) {
        header('Access-Control-Allow-Origin: ' . $opphav);
        header('Access-Control-Allow-Credentials: true');
        header('Vary: Origin');
    } elseif ($opphav !== '' || $kreves) {
        sk_json(['ok' => false, 'feil' => 'Bare sidene på skuff.no kan bruke denne.'], 403);
    }
}

function sk_hent(string $app): never {
    sk_cors(false);
    $b = bruker();
    if (!$b) sk_json(['ok' => true, 'innlogget' => false]);
    $r = rad('SELECT data, versjon, endret FROM sk_lager WHERE bruker_id = ? AND app = ?', [$b['id'], $app]);
    $svar = json_encode([
        'ok' => true, 'innlogget' => true, 'bruker' => (int)$b['id'], 'navn' => (string)$b['fornavn'],
        'versjon' => $r ? (int)$r['versjon'] : 0, 'endret' => $r ? (int)$r['endret'] : 0,
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    // Dataene sendes slik de ble lagret, så tomme {} ikke blir til [].
    header('Content-Type: application/json; charset=utf-8');
    echo substr($svar, 0, -1) . ',"data":' . ($r ? (string)$r['data'] : 'null') . '}';
    exit;
}

function sk_lagre(string $app): never {
    // Riktig Origin og JSON (som gir forhåndssjekk i nettleseren) hindrer andre sider i å lagre for brukeren.
    sk_cors(true);
    if (!str_starts_with((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) sk_json(['ok' => false, 'feil' => 'Feil format.'], 415);
    $b = bruker();
    if (!$b) sk_json(['ok' => false, 'innlogget' => false, 'feil' => 'Du er ikke logget inn.'], 401);
    $inn = json_decode((string)file_get_contents('php://input', false, null, 0, SK_MAKS_BYTE + 1000), false, 64);
    if (!is_object($inn) || !is_object($inn->data ?? null)) sk_json(['ok' => false, 'feil' => 'Dataene mangler.'], 400);
    $data = json_encode($inn->data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($data === false || strlen($data) > SK_MAKS_BYTE) sk_json(['ok' => false, 'feil' => 'For mye til å lagres.'], 413);
    if (!bremse('sk|' . $app . '|' . $b['id'], 240, 3600)) sk_json(['ok' => false, 'feil' => 'Mange lagringer på kort tid. Prøv igjen om litt.'], 429);

    $kjent = is_int($inn->versjon ?? null) ? $inn->versjon : -1;
    $db = db();
    $db->beginTransaction();
    $r = rad('SELECT versjon FROM sk_lager WHERE bruker_id = ? AND app = ? FOR UPDATE', [$b['id'], $app]);
    $naa = $r ? (int)$r['versjon'] : 0;
    if ($kjent !== $naa) {
        $db->rollBack();
        sk_json(['ok' => false, 'konflikt' => true, 'versjon' => $naa, 'feil' => 'Endret fra en annen enhet.'], 409);
    }
    $ny = $naa + 1;
    q('INSERT INTO sk_lager (bruker_id, app, data, versjon, endret) VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE data = VALUES(data), versjon = VALUES(versjon), endret = VALUES(endret)', [$b['id'], $app, $data, $ny, time()]);
    $db->commit();
    sk_json(['ok' => true, 'versjon' => $ny]);
}

// Innlogging rett fra sidene på skuff.no, så man slipper å gå via ønskelisten. Samme bremser som logginn.php,
// og «husk meg» alltid på: én innlogging gjelder Livsplanleggeren, Matplan, Pengeplanleggeren og ønskelisten.
function sk_json_inn(int $maks): array {
    if (!str_starts_with((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) sk_json(['ok' => false, 'feil' => 'Feil format.'], 415);
    $inn = json_decode((string)file_get_contents('php://input', false, null, 0, $maks), true, 8);
    return is_array($inn) ? $inn : [];
}
function sk_inn(): never {
    sk_cors(true);
    $inn = sk_json_inn(4000);
    $epost = mb_strtolower(mb_substr(trim((string)($inn['epost'] ?? '')), 0, 190));
    $passord = mb_substr((string)($inn['passord'] ?? ''), 0, 500);
    if (!bremse('inn|' . $epost, 8, 900) || !bremse('inn-ip|' . ip_hash(), 30, 900)) {
        sk_json(['ok' => false, 'feil' => 'For mange forsøk. Vent et kvarter og prøv igjen.'], 429);
    }
    $b = filter_var($epost, FILTER_VALIDATE_EMAIL) ? rad('SELECT * FROM ol_brukere WHERE epost = ?', [$epost]) : null;
    if (!$b || $passord === '' || !password_verify($passord, (string)$b['pass_hash'])) {
        sk_json(['ok' => false, 'feil' => 'Feil e-postadresse eller passord.'], 401);
    }
    logg_inn((int)$b['id'], true);
    sk_json(['ok' => true, 'innlogget' => true, 'navn' => (string)$b['fornavn']]);
}
function sk_ny(): never {
    sk_cors(true);
    $inn = sk_json_inn(4000);
    $fornavn = mb_substr(trim((string)($inn['fornavn'] ?? '')), 0, 60);
    $etternavn = mb_substr(trim((string)($inn['etternavn'] ?? '')), 0, 60);
    $epost = mb_strtolower(mb_substr(trim((string)($inn['epost'] ?? '')), 0, 190));
    $p = mb_substr((string)($inn['passord'] ?? ''), 0, 500);
    $feil = '';
    if ($fornavn === '' || $etternavn === '') $feil = 'Skriv inn både fornavn og etternavn.';
    elseif (!filter_var($epost, FILTER_VALIDATE_EMAIL)) $feil = 'E-postadressen ser ikke riktig ut.';
    elseif (strlen($p) < 8) $feil = 'Passordet må ha minst 8 tegn.';
    elseif (!bremse('nybruker|' . ip_hash(), 5, 3600)) sk_json(['ok' => false, 'feil' => 'For mange nye brukere herfra nå. Prøv igjen om en stund.'], 429);
    elseif (verdi('SELECT 1 FROM ol_brukere WHERE epost = ?', [$epost])) $feil = 'Det finnes allerede en bruker med denne e-postadressen. Logg inn i stedet.';
    if ($feil !== '') sk_json(['ok' => false, 'feil' => $feil], 400);
    q('INSERT INTO ol_brukere (fornavn, etternavn, epost, pass_hash, nyhetsbrev) VALUES (?, ?, ?, ?, 0)',
        [$fornavn, $etternavn, $epost, password_hash($p, PASSWORD_DEFAULT)]);
    logg_inn((int)db()->lastInsertId(), true);
    sk_json(['ok' => true, 'innlogget' => true, 'navn' => $fornavn]);
}
function sk_ut(): never {
    sk_cors(true);
    sk_json_inn(100);
    logg_ut();
    sk_json(['ok' => true, 'innlogget' => false]);
}

try {
    $app = (string)($_GET['app'] ?? '');
    $gjor = (string)($_GET['gjor'] ?? '');
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
        sk_cors(true);
        header('Access-Control-Allow-Methods: GET, POST');
        header('Access-Control-Allow-Headers: Content-Type');
        header('Access-Control-Max-Age: 86400');
        http_response_code(204);
        exit;
    }
    if (!in_array($app, SK_APPER, true)) { http_response_code(404); echo 'Finnes ikke.'; exit; }
    start_okt();
    sk_tabeller();
    if ($gjor === 'hent') sk_hent($app);
    if ($gjor === 'lagre' && er_post()) sk_lagre($app);
    if ($gjor === 'inn' && er_post()) sk_inn();
    if ($gjor === 'ut' && er_post()) sk_ut();
    if ($gjor === 'ny' && er_post()) sk_ny();
    if ($gjor === 'logginn') {
        if (bruker()) redirect(sk_side($app));
        $_SESSION['etter_inn'] = url('lager.php?app=' . $app . '&gjor=tilbake');
        redirect('logginn/');
    }
    if ($gjor === 'tilbake') {
        // Nettleseren stopper en omdirigering til et annet nettsted rett etter innloggingsskjemaet (CSP form-action),
        // så denne siden går videre selv.
        $til = e(sk_side($app));
        header('Content-Type: text/html; charset=utf-8');
        echo '<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
            . '<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=' . $til . '"><title>skuff.no</title></head>'
            . '<body style="font:17px/1.5 system-ui,sans-serif;padding:2rem"><p>Du er logget inn. <a href="' . $til . '">Gå tilbake</a></p></body></html>';
        exit;
    }
    http_response_code(404);
    echo 'Finnes ikke.';
} catch (Throwable $e) {
    error_log('lager: ' . $e->getMessage());
    sk_json(['ok' => false, 'feil' => 'Noe gikk galt på serveren. Prøv igjen om litt.'], 500);
}
