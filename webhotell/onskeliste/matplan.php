<?php
// Lagring for skuff.no/matplan: planen til hver bruker ligger i databasen, så den er lik på alle enheter.
//
// Ligger sammen med ønskelisten fordi databasen og brukerne finnes her. Man logger inn med ønskeliste-brukeren.
// Matplanleggeren selv ligger på skuff.no og snakker med denne filen (CORS med informasjonskapsler, samme nettsted).
//
//   GET  ?gjor=hent      planen til den innloggede brukeren: { innlogget, navn, versjon, data }
//   POST ?gjor=lagre     JSON { versjon, data }. Avvises med 409 hvis planen er endret fra en annen enhet i mellomtiden.
//   GET  ?gjor=logginn   sender til innloggingen og tilbake til skuff.no/matplan etterpå.
//   GET  ?gjor=tilbake   dit innloggingen sender brukeren når den er ferdig.
//
// Tabellen heter mp_planer. Planen lagres som JSON, slik matplanleggeren har den i nettleseren.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';

const MP_SIDE = 'https://skuff.no/matplan/';
const MP_OPPHAV = ['https://skuff.no', 'https://www.skuff.no'];
const MP_MAKS_BYTE = 3000000;

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

// Lokalt kan siden ligge et annet sted (matplan_side i _config.php).
function mp_side(): string { return (string)(cfg('matplan_side') ?: MP_SIDE); }

function mp_tabeller(): void {
    try {
        if ((int)verdi('SELECT v FROM ol_meta WHERE k = "mp_skjema"') >= 1) return;
    } catch (PDOException $e) { /* ønskelistens tabeller finnes ikke ennå */ }
    sjekk_skjema();
    $m = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    db()->exec("CREATE TABLE IF NOT EXISTS mp_planer (
        bruker_id INT UNSIGNED PRIMARY KEY, data MEDIUMTEXT NOT NULL,
        versjon INT UNSIGNED NOT NULL, endret INT UNSIGNED NOT NULL) $m");
    q("REPLACE INTO ol_meta (k, v) VALUES ('mp_skjema', '1')");
}

function mp_json(array $d, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// Bare matplanleggeren på skuff.no får lese og skrive. Andre nettsteder får ikke svar med brukerens data.
function mp_cors(bool $kreves): void {
    $opphav = $_SERVER['HTTP_ORIGIN'] ?? '';
    $tillatt = array_merge(MP_OPPHAV, array_filter([(string)cfg('varsel_opphav')]));
    if (in_array($opphav, $tillatt, true)) {
        header('Access-Control-Allow-Origin: ' . $opphav);
        header('Access-Control-Allow-Credentials: true');
        header('Vary: Origin');
    } elseif ($opphav !== '' || $kreves) {
        mp_json(['ok' => false, 'feil' => 'Bare matplanleggeren på skuff.no kan bruke denne.'], 403);
    }
}

function mp_hent(): never {
    mp_cors(false);
    $b = bruker();
    if (!$b) mp_json(['ok' => true, 'innlogget' => false]);
    $r = rad('SELECT data, versjon, endret FROM mp_planer WHERE bruker_id = ?', [$b['id']]);
    $svar = json_encode([
        'ok' => true, 'innlogget' => true, 'bruker' => (int)$b['id'], 'navn' => (string)$b['fornavn'],
        'versjon' => $r ? (int)$r['versjon'] : 0, 'endret' => $r ? (int)$r['endret'] : 0,
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    // Planen sendes slik den ble lagret. Å pakke den ut i PHP ville gjort tomme {} om til [].
    header('Content-Type: application/json; charset=utf-8');
    echo substr($svar, 0, -1) . ',"data":' . ($r ? (string)$r['data'] : 'null') . '}';
    exit;
}

function mp_lagre(): never {
    // Kravet om riktig Origin og JSON (som gir en forhåndssjekk i nettleseren) hindrer andre sider i å lagre for brukeren.
    mp_cors(true);
    if (!str_starts_with((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) mp_json(['ok' => false, 'feil' => 'Feil format.'], 415);
    $b = bruker();
    if (!$b || feil_konto($b)) mp_json(['ok' => false, 'innlogget' => false, 'feil' => 'Du er ikke logget inn.'], 401);
    $ra = (string)file_get_contents('php://input', false, null, 0, MP_MAKS_BYTE + 1000);
    // Pakkes ut som objekter, ikke lister, så tomme {} forblir {} når planen skrives tilbake.
    $inn = json_decode($ra, false, 64);
    if (!is_object($inn) || !is_object($inn->data ?? null) || !is_object($inn->data->settings ?? null)) mp_json(['ok' => false, 'feil' => 'Planen mangler.'], 400);
    $data = json_encode($inn->data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($data === false || strlen($data) > MP_MAKS_BYTE) mp_json(['ok' => false, 'feil' => 'Planen er for stor til å lagres.'], 413);
    if (!bremse('mp|' . $b['id'], 240, 3600)) mp_json(['ok' => false, 'feil' => 'Mange lagringer på kort tid. Prøv igjen om litt.'], 429);

    $kjent = is_int($inn->versjon ?? null) ? $inn->versjon : -1;
    $db = db();
    $db->beginTransaction();
    $r = rad('SELECT versjon FROM mp_planer WHERE bruker_id = ? FOR UPDATE', [$b['id']]);
    $naa = $r ? (int)$r['versjon'] : 0;
    if ($kjent !== $naa) {
        $db->rollBack();
        mp_json(['ok' => false, 'konflikt' => true, 'versjon' => $naa, 'feil' => 'Planen er endret fra en annen enhet.'], 409);
    }
    $ny = $naa + 1;
    q('INSERT INTO mp_planer (bruker_id, data, versjon, endret) VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE data = VALUES(data), versjon = VALUES(versjon), endret = VALUES(endret)', [$b['id'], $data, $ny, time()]);
    $db->commit();
    mp_json(['ok' => true, 'versjon' => $ny]);
}

try {
    $gjor = (string)($_GET['gjor'] ?? '');
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
        mp_cors(true);
        header('Access-Control-Allow-Methods: GET, POST');
        header('Access-Control-Allow-Headers: Content-Type');
        header('Access-Control-Max-Age: 86400');
        http_response_code(204);
        exit;
    }
    start_okt();
    mp_tabeller();
    if ($gjor === 'hent') mp_hent();
    if ($gjor === 'lagre' && er_post()) mp_lagre();
    if ($gjor === 'logginn') {
        if (bruker()) redirect(mp_side());
        $_SESSION['etter_inn'] = url('matplan.php?gjor=tilbake');
        redirect('logginn/');
    }
    if ($gjor === 'tilbake') {
        // Innloggingsskjemaet sender hit med en omdirigering. Nettleseren stopper en omdirigering videre til et annet
        // nettsted etter et skjema (CSP form-action), så siden går videre til skuff.no selv.
        $til = e(mp_side());
        header('Content-Type: text/html; charset=utf-8');
        echo '<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
            . '<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=' . $til . '"><title>Matplan</title></head>'
            . '<body style="font:17px/1.5 system-ui,sans-serif;padding:2rem"><p>Du er logget inn. <a href="' . $til . '">Tilbake til Matplan</a></p></body></html>';
        exit;
    }
    http_response_code(404);
    echo 'Finnes ikke.';
} catch (Throwable $e) {
    error_log('matplan: ' . $e->getMessage());
    mp_json(['ok' => false, 'feil' => 'Noe gikk galt på serveren. Prøv igjen om litt.'], 500);
}
