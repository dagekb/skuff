<?php
defined('OL') or exit;
// Henter navn, pris og bilde fra en produktlenke (brukes av skjemaet «Legg til et ønske»).
require_once __DIR__ . '/../hent.php';
if (!er_post()) ikke_funnet();
if (!bruker()) json_ut(['ok' => false, 'error' => 'Logg inn på nytt.'], 403);
if (!bremse('hent|' . ip_hash(), 60, 3600)) json_ut(['ok' => false, 'error' => 'Mange oppslag nå. Skriv inn navn og pris selv.']);

$url = post('url', 1000);
if ($url !== '' && !preg_match('~^https?://~i', $url)) $url = 'https://' . $url;
$gyldig = (bool)filter_var($url, FILTER_VALIDATE_URL);
$svar = $gyldig ? trygg_hent($url, 2 * 1024 * 1024) : null;
$info = $svar && stripos($svar['type'], 'html') !== false ? tolk_produktside($svar['body'], $svar['url']) : ['name' => '', 'price' => null, 'image' => ''];
$bilde = $info['image'] !== '' ? lagre_bilde_fra_url($info['image']) : '';
if (random_int(1, 20) === 1) rydd_bilder();
$ut = ['ok' => true, 'name' => $info['name'], 'price' => $info['price'], 'image' => $bilde, 'image_url' => bilde_url($bilde)];
if ($info['name'] === '' && $info['price'] === null && $bilde === '') {
    // Butikken slapp oss ikke inn (eller siden var tom): bruk navnet i lenken, og si tydelig hva som mangler.
    $ut['name'] = $gyldig ? navn_fra_lenke($url) : '';
    if ($ut['name'] === '') json_ut(['ok' => false, 'error' => 'Fikk ikke hentet info fra butikken. Skriv inn navn og pris selv.']);
    $ut['melding'] = 'Butikken slapp oss ikke inn, så navnet er laget av lenken. Se over det, og legg inn pris og bilde selv.';
    $ut['tips'] = ['tekst' => 'Bokmerket får med prisen', 'url' => url('verktoy/')];
}
json_ut($ut);
