<?php
// Inngangen til ønskelisten: alle adresser sendes hit (se .htaccess) og fordeles til riktig side.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';
require __DIR__ . '/app/oppsett.php';

header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('X-Frame-Options: SAMEORIGIN');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; style-src 'self'; script-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'self'; base-uri 'self'; object-src 'none'; manifest-src 'self'; worker-src 'self'");
header('Cache-Control: no-store, no-cache, must-revalidate');

$sti = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$base = cfg('base');
if (str_starts_with($sti, $base)) $sti = substr($sti, strlen($base));
if (str_starts_with($sti, 'index.php')) $sti = (string)substr($sti, 9);
$sti = trim($sti, '/');
$deler = $sti === '' ? [] : explode('/', $sti);

$ruter = [
    '' => 'forside', 'nybruker' => 'nybruker', 'logginn' => 'logginn', 'loggut' => 'loggut',
    'glemtpassord' => 'glemtpassord', 'nyttpassord' => 'nyttpassord', 'lenke' => 'lenke', 'konto' => 'konto',
    'yours' => 'mine', 'ny' => 'ny', 'rediger' => 'rediger', 'l' => 'liste', 'legg-til' => 'leggtil', 'hent-info' => 'hentinfo',
    'all' => 'andre', 'search' => 'sok', 'gaveideer' => 'gaveideer', 'nissevenn' => 'nissevenn',
    'verktoy' => 'verktoy', 'om' => 'om', 'vilkar' => 'vilkar', 'personvern' => 'personvern',
    'feedback' => 'feedback', 'for-butikker' => 'butikker',
];

$side = ['tittel' => '', 'klasse' => '', 'noindex' => false, 'beskrivelse' => '', 'sidefelt' => '', 'aktiv' => $deler[0] ?? ''];
$innhold = '';
try {
    $fil = $ruter[$deler[0] ?? ''] ?? null;
    if ($fil === null || !preg_match('/^[a-z0-9\-\/]*$/', $sti)) throw new IkkeFunnet();
    start_okt();
    sjekk_skjema();
    if (er_post()) csrf_sjekk();
    $arg = array_slice($deler, 1);
    ob_start();
    require __DIR__ . '/app/sider/' . $fil . '.php';
    $innhold = ob_get_clean();
} catch (IkkeFunnet $e) {
    while (ob_get_level() > 0) ob_end_clean();
    if (session_status() !== PHP_SESSION_ACTIVE) start_okt();
    http_response_code(404);
    $side = ['tittel' => 'Fant ikke siden', 'klasse' => '', 'noindex' => true, 'beskrivelse' => '', 'sidefelt' => '', 'aktiv' => ''];
    $innhold = '<h1>Fant ikke siden</h1><p>Adressen finnes ikke, eller listen er slettet. Har du fått en lenke, kan du sjekke at hele lenken kom med.</p>'
        . '<p><a class="btn" href="' . e(url()) . '">Til forsiden</a> <a class="btn btn-light" href="' . e(url('search/')) . '">Søk etter en liste</a></p>';
}
vis_side($side, $innhold);
