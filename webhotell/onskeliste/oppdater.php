<?php
// Tar imot nye versjoner av ønskelisten fra GitHub Actions, slik at det ikke trengs SFTP.
//
// Denne filen lastes opp én gang for hånd til mappen nettstedet viser (public_html/onskeliste).
// Deretter sender GitHub filene hit som JSON over HTTPS. Den skriver aldri over seg selv.
//
// Hvem som får oppdatere:
//  - Finnes _config.php fra før, må databasepassordet som sendes være likt det som står der.
//  - Finnes den ikke, må passordet som sendes gi en virkelig tilkobling til databasen på webhotellet.
//    Databaseadressen, navnet og brukeren står fast her, så ingen kan peke den mot en egen database.
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

const ROT = __DIR__;
const OPPSETT = ROT . '/_config.php';
const LISTE = ROT . '/app/_filer.json';
const FREDET = ['_config.php', 'oppdater.php'];
const OPPSETT_NOKLER = ['db_pass', 'base', 'url', 'epost_fra', 'epost_admin'];
const DATABASE = ['db_host' => '10.201.61.17', 'db_name' => 'db-161000', 'db_user' => 'db-161000'];

function svar(int $kode, array $data): never {
    http_response_code($kode);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT), "\n";
    exit;
}

function avvis(string $grunn): never {
    sleep(2); // gjør det tregt å gjette passord
    svar(403, ['ok' => false, 'feil' => $grunn]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    svar(200, [
        'ok' => true,
        'melding' => 'Oppdatereren er på plass.',
        'php' => PHP_VERSION,
        'har_oppsett' => is_file(OPPSETT),
    ]);
}

if (empty($_SERVER['HTTPS']) || $_SERVER['HTTPS'] === 'off') {
    if (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') !== 'https') svar(400, ['ok' => false, 'feil' => 'Bruk HTTPS.']);
}

$inn = json_decode((string)file_get_contents('php://input'), true);
if (!is_array($inn) || !is_array($inn['oppsett'] ?? null) || !is_array($inn['filer'] ?? null)) {
    svar(400, ['ok' => false, 'feil' => 'Forventet JSON med «oppsett» og «filer».']);
}

// Innstillingene som er sendt, bare kjente nøkler og bare tekst eller tall.
$nytt = [];
foreach (OPPSETT_NOKLER as $k) {
    if (!array_key_exists($k, $inn['oppsett'])) continue;
    $v = $inn['oppsett'][$k];
    if (!is_string($v) && !is_int($v)) svar(400, ['ok' => false, 'feil' => "Ugyldig verdi for $k."]);
    $nytt[$k] = $v;
}
if (!is_string($nytt['db_pass'] ?? null) || $nytt['db_pass'] === '') svar(400, ['ok' => false, 'feil' => 'Mangler db_pass.']);
$nytt = DATABASE + $nytt;

function kan_koble_til(array $c): ?string {
    try {
        new PDO(
            sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $c['db_host'] ?? '', (int)($c['db_port'] ?? 3306), $c['db_name'] ?? ''),
            (string)($c['db_user'] ?? ''), (string)$c['db_pass'],
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_TIMEOUT => 10]
        );
        return null;
    } catch (Throwable $e) {
        return $e->getMessage();
    }
}

$gammelt = is_file(OPPSETT) ? (require OPPSETT) : null;
if (is_array($gammelt)) {
    if (!hash_equals((string)($gammelt['db_pass'] ?? ''), $nytt['db_pass'])) avvis('Feil passord.');
} else {
    $feil = kan_koble_til($nytt);
    if ($feil !== null) {
        error_log('onskeliste oppdater: ' . $feil);
        avvis('Fikk ikke koblet til databasen med innstillingene som ble sendt.');
    }
}

// Godkjent. Skriv oppsettet hvis det er nytt eller endret.
function skriv(string $fil, string $innhold): void {
    $mappe = dirname($fil);
    if (!is_dir($mappe) && !mkdir($mappe, 0755, true) && !is_dir($mappe)) throw new RuntimeException("Kan ikke lage $mappe");
    $tmp = $mappe . '/.ny-' . bin2hex(random_bytes(6));
    if (file_put_contents($tmp, $innhold, LOCK_EX) === false) throw new RuntimeException("Kan ikke skrive $fil");
    @chmod($tmp, 0644);
    if (!rename($tmp, $fil)) { @unlink($tmp); throw new RuntimeException("Kan ikke flytte på plass $fil"); }
}

$oppsettEndret = false;
if (!is_array($gammelt) || $gammelt != $nytt) {
    $linjer = [];
    foreach ($nytt as $k => $v) $linjer[] = '    ' . var_export($k, true) . ' => ' . var_export($v, true) . ',';
    skriv(OPPSETT, "<?php\nreturn [\n" . implode("\n", $linjer) . "\n];\n");
    @chmod(OPPSETT, 0600);
    if (function_exists('opcache_invalidate')) @opcache_invalidate(OPPSETT, true);
    $oppsettEndret = true;
}

// Sjekk alle stiene før noe skrives.
function trygg_sti(string $sti): bool {
    if ($sti === '' || strlen($sti) > 200) return false;
    if (!preg_match('~^[A-Za-z0-9._/-]+$~', $sti)) return false;
    if ($sti[0] === '/' || str_contains($sti, '//')) return false;
    foreach (explode('/', $sti) as $del) if ($del === '' || $del === '.' || $del === '..') return false;
    if (str_starts_with(basename($sti), '.ny-')) return false;
    return true;
}

$filer = [];
foreach ($inn['filer'] as $sti => $b64) {
    $sti = (string)$sti;
    if (!trygg_sti($sti)) svar(400, ['ok' => false, 'feil' => "Ugyldig filnavn: $sti"]);
    if (in_array($sti, FREDET, true) || $sti === 'app/_filer.json') continue;
    if (str_starts_with($sti, 'bilder/') && !in_array($sti, ['bilder/.htaccess', 'bilder/.gitkeep'], true)) continue;
    $data = is_string($b64) ? base64_decode($b64, true) : false;
    if ($data === false) svar(400, ['ok' => false, 'feil' => "Ugyldig innhold i $sti"]);
    $filer[$sti] = $data;
}
if (!isset($filer['index.php'], $filer['app/lib.php'])) svar(400, ['ok' => false, 'feil' => 'Pakken ser ufullstendig ut.']);

$skrevet = $uendret = 0;
try {
    foreach ($filer as $sti => $data) {
        $fil = ROT . '/' . $sti;
        if (is_file($fil) && hash_file('sha256', $fil) === hash('sha256', $data)) { $uendret++; continue; }
        skriv($fil, $data);
        if (function_exists('opcache_invalidate') && str_ends_with($sti, '.php')) @opcache_invalidate($fil, true);
        $skrevet++;
    }

    // Fjern filer som var med forrige gang, men ikke er med nå.
    $slettet = [];
    $forrige = is_file(LISTE) ? json_decode((string)file_get_contents(LISTE), true) : [];
    foreach (is_array($forrige) ? $forrige : [] as $sti) {
        if (!is_string($sti) || !trygg_sti($sti) || isset($filer[$sti]) || in_array($sti, FREDET, true)) continue;
        if (is_file(ROT . '/' . $sti) && @unlink(ROT . '/' . $sti)) $slettet[] = $sti;
    }
    skriv(LISTE, json_encode(array_keys($filer), JSON_UNESCAPED_SLASHES));
} catch (Throwable $e) {
    error_log('onskeliste oppdater: ' . $e->getMessage());
    svar(500, ['ok' => false, 'feil' => $e->getMessage(), 'skrevet' => $skrevet]);
}

svar(200, [
    'ok' => true,
    'skrevet' => $skrevet,
    'uendret' => $uendret,
    'slettet' => $slettet,
    'oppsett_endret' => $oppsettEndret,
]);
