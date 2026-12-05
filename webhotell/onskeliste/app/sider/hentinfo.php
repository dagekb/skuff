<?php
defined('OL') or exit;
// Henter navn, pris og bilde fra en produktlenke (brukes av skjemaet «Legg til et ønske»).
require_once __DIR__ . '/../hent.php';
if (!er_post()) ikke_funnet();
if (!bruker()) json_ut(['ok' => false, 'error' => 'Logg inn på nytt.'], 403);
if (!bremse('hent|' . ip_hash(), 60, 3600)) json_ut(['ok' => false, 'error' => 'Mange oppslag nå. Skriv inn navn og pris selv.']);

$url = post('url', 1000);
if ($url !== '' && !preg_match('~^https?://~i', $url)) $url = 'https://' . $url;
$svar = filter_var($url, FILTER_VALIDATE_URL) ? trygg_hent($url, 2 * 1024 * 1024) : null;
if (!$svar || stripos($svar['type'], 'html') === false) json_ut(['ok' => false, 'error' => 'Fikk ikke hentet info fra butikken. Skriv inn navn og pris selv.']);

$info = tolk_produktside($svar['body'], $svar['url']);
$bilde = $info['image'] !== '' ? lagre_bilde_fra_url($info['image']) : '';
if (random_int(1, 20) === 1) rydd_bilder();
if ($info['name'] === '' && $info['price'] === null && $bilde === '') json_ut(['ok' => false, 'error' => 'Fant ikke navn, pris eller bilde på siden. Skriv det inn selv.']);
json_ut(['ok' => true, 'name' => $info['name'], 'price' => $info['price'], 'image' => $bilde, 'image_url' => bilde_url($bilde)]);
