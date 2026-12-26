<?php
// Henter navn, pris og bilde fra en produktside, og tar imot opplastede bilder.
// Alt som hentes utenfra går gjennom trygg_hent(), som nekter interne adresser (databasen står på et internt nett).
declare(strict_types=1);
defined('OL') or exit;

const BILDE_MAKS = 5 * 1024 * 1024;

function er_offentlig_ip(string $ip): bool {
    if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4 | FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) return false;
    $n = ip2long($ip);
    return !(($n & 0xFFC00000) === ip2long('100.64.0.0'))   // delt adresserom hos nettleverandører
        && !(($n & 0xFFFFFF00) === ip2long('192.0.0.0'))
        && !(($n & 0xF0000000) === ip2long('224.0.0.0'));   // multicast
}

function hent_pinnet(string $url, string $vert, int $port, string $ip, int $maks): ?array {
    $data = '';
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RESOLVE => ["$vert:$port:$ip"],
        CURLOPT_PROXY => '',
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTP | CURLPROTO_HTTPS,
        CURLOPT_CONNECTTIMEOUT => 4,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_ENCODING => '',
        CURLOPT_HEADER => false,
        CURLOPT_USERAGENT => 'Mozilla/5.0 (compatible; Onskeliste/1.0; +' . abs_url('om/') . ')',
        CURLOPT_HTTPHEADER => ['Accept: text/html,application/xhtml+xml,image/*;q=0.9,*/*;q=0.5', 'Accept-Language: nb,no;q=0.9,en;q=0.6'],
        CURLOPT_WRITEFUNCTION => function ($ch, $bit) use (&$data, $maks) {
            $data .= $bit;
            return strlen($data) > $maks ? -1 : strlen($bit);
        },
    ]);
    curl_exec($ch);
    $info = curl_getinfo($ch);
    $feil = curl_errno($ch);
    curl_close($ch);
    if ($feil && $feil !== CURLE_WRITE_ERROR) return null;
    return ['status' => (int)$info['http_code'], 'type' => (string)($info['content_type'] ?? ''), 'body' => $data,
            'videre' => (string)($info['redirect_url'] ?? ''), 'avkortet' => $feil === CURLE_WRITE_ERROR];
}

function trygg_hent(string $url, int $maks): ?array {
    for ($i = 0; $i < 4; $i++) {
        $d = parse_url($url);
        $skjema = strtolower($d['scheme'] ?? '');
        $vert = strtolower($d['host'] ?? '');
        if (!in_array($skjema, ['http', 'https'], true) || $vert === '' || isset($d['user'])) return null;
        $port = (int)($d['port'] ?? ($skjema === 'https' ? 443 : 80));
        if (!in_array($port, [80, 443], true)) return null;
        if (filter_var($vert, FILTER_VALIDATE_IP) || !str_contains($vert, '.')) return null;
        $ipr = gethostbynamel($vert) ?: [];
        if (!$ipr) return null;
        foreach ($ipr as $ip) if (!er_offentlig_ip($ip)) return null;
        $svar = hent_pinnet($url, $vert, $port, $ipr[0], $maks);
        if (!$svar) return null;
        if ($svar['status'] >= 300 && $svar['status'] < 400 && $svar['videre'] !== '') { $url = $svar['videre']; continue; }
        if ($svar['status'] !== 200) return null;
        $svar['url'] = $url;
        return $svar;
    }
    return null;
}

function absolutt(string $lenke, string $base): string {
    $lenke = trim(html_entity_decode($lenke, ENT_QUOTES | ENT_HTML5, 'UTF-8'));
    if ($lenke === '') return '';
    if (preg_match('~^https?://~i', $lenke)) return $lenke;
    $b = parse_url($base);
    $rot = ($b['scheme'] ?? 'https') . '://' . ($b['host'] ?? '') . (isset($b['port']) ? ':' . $b['port'] : '');
    if (str_starts_with($lenke, '//')) return ($b['scheme'] ?? 'https') . ':' . $lenke;
    if (str_starts_with($lenke, '/')) return $rot . $lenke;
    return $rot . rtrim(dirname($b['path'] ?? '/'), '/') . '/' . $lenke;
}

// Noen butikker svarer med en robotsperre i stedet for varen. Da er tittelen på siden ikke et produktnavn.
function er_sperretittel(string $navn, string $url): bool {
    $navn = trim($navn);
    if (strcasecmp(preg_replace('/^www\./i', '', $navn) ?? '', vert($url)) === 0) return true;
    return (bool)preg_match('/^(client challenge|just a moment|one moment,? please|(bare )?et øyeblikk|attention required|access (to this page has been )?denied'
        . '|pardon our interruption|robot check|(bot|human) (verification|challenge|check)|are you (a )?(human|robot)|you have been blocked|sorry, you have been blocked'
        . '|(vercel )?security (check|checkpoint|verification)\b|verify(ing)? (that )?you|checking your browser|ddos-guard|request (blocked|rejected)'
        . '|(vent litt|please wait|captcha|forbidden|unauthorized)\s*([|.…!–-]|$)'
        . '|(error )?(401|403|404|429|50[023])\b[\s:–-]*(forbidden|access|not found|too many|error|service|unauthorized|bad|$))/iu', $navn);
}

// Lager et navn av selve lenken når butikken ikke slipper oss inn: «…/Rosa-genser-str-38/p/44-5900» blir «Rosa genser str 38».
function navn_fra_lenke(string $lenke): string {
    $navn = '';
    foreach (explode('/', rawurldecode((string)parse_url($lenke, PHP_URL_PATH))) as $del) {
        if (!mb_check_encoding($del, 'UTF-8') || preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-/i', $del)) continue;
        $del = preg_replace('/\.(html?|php|aspx?)$/i', '', $del) ?? '';
        $del = trim(preg_replace('/[-_+\s]+/u', ' ', $del) ?? '');
        $del = preg_replace('/(\s+(p|id|art|prod)?\s?\d{5,})+$/i', '', $del) ?? ''; // varenummeret til slutt
        if (preg_match_all('/\p{L}{2,}/u', $del) >= 2) $navn = $del; // den siste delen med minst to ord er varen, de før er kategorier
    }
    return mb_substr(mb_strtoupper(mb_substr($navn, 0, 1)) . mb_substr($navn, 1), 0, 200);
}

// Leser navn, pris og bildeadresse ut av HTML-en til en produktside. Alt er tomt når siden er en robotsperre.
function tolk_produktside(string $html, string $url): array {
    $ut = ['name' => '', 'price' => null, 'image' => ''];
    $html = mb_convert_encoding($html, 'UTF-8', 'UTF-8');
    $meta = [];
    if (preg_match_all('/<meta\b[^>]*>/i', $html, $m)) {
        foreach ($m[0] as $tag) {
            if (!preg_match('/\b(?:property|name|itemprop)\s*=\s*["\']([^"\']+)["\']/i', $tag, $k)) continue;
            if (!preg_match('/\bcontent\s*=\s*"([^"]*)"|\bcontent\s*=\s*\'([^\']*)\'/i', $tag, $v)) continue;
            $nokkel = strtolower($k[1]);
            if (!isset($meta[$nokkel])) $meta[$nokkel] = html_entity_decode($v[1] !== '' ? $v[1] : ($v[2] ?? ''), ENT_QUOTES | ENT_HTML5, 'UTF-8');
        }
    }
    // schema.org/Product i JSON-LD
    if (preg_match_all('~<script[^>]+type\s*=\s*["\']application/ld\+json["\'][^>]*>(.*?)</script>~is', $html, $m)) {
        foreach ($m[1] as $json) {
            $d = json_decode(trim($json), true);
            if (!is_array($d)) continue;
            $ko = isset($d['@graph']) && is_array($d['@graph']) ? $d['@graph'] : (array_is_list($d) ? $d : [$d]);
            foreach ($ko as $n) {
                if (!is_array($n)) continue;
                $type = $n['@type'] ?? '';
                if (!in_array('Product', (array)$type, true)) continue;
                if ($ut['name'] === '' && is_string($n['name'] ?? null)) $ut['name'] = $n['name'];
                $bilde = $n['image'] ?? '';
                if (is_array($bilde)) $bilde = $bilde['url'] ?? ($bilde[0]['url'] ?? ($bilde[0] ?? ''));
                if ($ut['image'] === '' && is_string($bilde)) $ut['image'] = $bilde;
                $tilbud = $n['offers'] ?? null;
                if (is_array($tilbud)) {
                    if (array_is_list($tilbud)) $tilbud = $tilbud[0] ?? [];
                    $p = $tilbud['price'] ?? ($tilbud['lowPrice'] ?? ($tilbud['priceSpecification']['price'] ?? null));
                    if ($ut['price'] === null && (is_numeric($p) || is_string($p))) $ut['price'] = (int)round((float)str_replace(',', '.', (string)$p));
                }
            }
        }
    }
    $vare = $ut['name'] !== ''; // butikken sier selv at dette er en vare
    if ($ut['name'] === '') $ut['name'] = $meta['og:title'] ?? ($meta['twitter:title'] ?? '');
    if ($ut['name'] === '' && preg_match('~<title[^>]*>(.*?)</title>~is', $html, $t)) $ut['name'] = html_entity_decode(strip_tags($t[1]), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    if ($ut['name'] !== '' && !$vare && er_sperretittel($ut['name'], $url)) return ['name' => '', 'price' => null, 'image' => ''];
    if ($ut['image'] === '') $ut['image'] = $meta['og:image:secure_url'] ?? ($meta['og:image'] ?? ($meta['twitter:image'] ?? ($meta['image'] ?? '')));
    if ($ut['price'] === null) {
        $p = $meta['product:price:amount'] ?? ($meta['og:price:amount'] ?? ($meta['price'] ?? ''));
        if ($p !== '' && is_numeric(str_replace(',', '.', $p))) $ut['price'] = (int)round((float)str_replace(',', '.', $p));
    }
    if ($ut['price'] !== null && ($ut['price'] <= 0 || $ut['price'] > 99999999)) $ut['price'] = null;
    $ut['name'] = mb_substr(trim(preg_replace('/\s+/u', ' ', $ut['name']) ?? ''), 0, 200);
    $ut['image'] = absolutt($ut['image'], $url);
    return $ut;
}

function bildemappe(): string { return dirname(__DIR__) . '/bilder'; }

// Lagrer et bilde trygt: sjekker at det virkelig er et bilde, skalerer ned og lagrer som JPEG.
function lagre_bilde(string $data): string {
    if ($data === '' || strlen($data) > BILDE_MAKS) return '';
    $info = @getimagesizefromstring($data);
    $typer = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_WEBP => 'webp', IMAGETYPE_GIF => 'gif'];
    if (!$info || !isset($typer[$info[2]]) || $info[0] < 1 || $info[1] < 1 || $info[0] * $info[1] > 40000000) return '';
    $navn = kode(20);
    if (function_exists('imagecreatefromstring') && ($bilde = @imagecreatefromstring($data))) {
        $b = imagesx($bilde); $h = imagesy($bilde);
        $f = min(1, 800 / max($b, $h));
        $nb = max(1, (int)round($b * $f)); $nh = max(1, (int)round($h * $f));
        $ny = imagecreatetruecolor($nb, $nh);
        imagefill($ny, 0, 0, imagecolorallocate($ny, 255, 255, 255));
        imagecopyresampled($ny, $bilde, 0, 0, 0, 0, $nb, $nh, $b, $h);
        $fil = $navn . '.jpg';
        $ok = imagejpeg($ny, bildemappe() . '/' . $fil, 85);
        imagedestroy($bilde); imagedestroy($ny);
        return $ok ? $fil : '';
    }
    $fil = $navn . '.' . $typer[$info[2]];
    return file_put_contents(bildemappe() . '/' . $fil, $data) !== false ? $fil : '';
}
function lagre_bilde_fra_url(string $url): string {
    $svar = trygg_hent($url, BILDE_MAKS);
    return $svar && !$svar['avkortet'] ? lagre_bilde($svar['body']) : '';
}
function lagre_opplastet(string $felt): string {
    $f = $_FILES[$felt] ?? null;
    if (!$f || ($f['error'] ?? 4) !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name']) || $f['size'] > BILDE_MAKS) return '';
    return lagre_bilde((string)file_get_contents($f['tmp_name']));
}
function gyldig_bildefil(string $fil): bool {
    return (bool)preg_match('/^[a-z0-9]{20}\.(jpg|png|webp|gif)$/', $fil) && is_file(bildemappe() . '/' . $fil);
}
function slett_bilde(string $fil): void {
    if ($fil === '' || !preg_match('/^[a-z0-9]{20}\.(jpg|png|webp|gif)$/', $fil)) return;
    if ((int)verdi('SELECT COUNT(*) FROM ol_onsker WHERE bilde = ?', [$fil]) === 0) @unlink(bildemappe() . '/' . $fil);
}
// Rydder bort bilder som ble hentet, men aldri lagret på et ønske.
function rydd_bilder(): void {
    $brukt = array_flip(q('SELECT bilde FROM ol_onsker WHERE bilde <> ""')->fetchAll(PDO::FETCH_COLUMN));
    foreach (glob(bildemappe() . '/*.{jpg,png,webp,gif}', GLOB_BRACE) ?: [] as $sti) {
        if (!isset($brukt[basename($sti)]) && filemtime($sti) < time() - 86400) @unlink($sti);
    }
}

function slett_onske(int $id): void {
    $o = rad('SELECT bilde FROM ol_onsker WHERE id = ?', [$id]);
    q('DELETE FROM ol_kjop WHERE onske_id = ?', [$id]);
    q('DELETE FROM ol_onsker WHERE id = ?', [$id]);
    if ($o) slett_bilde($o['bilde']);
}
function slett_liste(int $id): void {
    foreach (q('SELECT id FROM ol_onsker WHERE liste_id = ?', [$id])->fetchAll(PDO::FETCH_COLUMN) as $oid) slett_onske((int)$oid);
    q('DELETE FROM ol_kommentarer WHERE liste_id = ?', [$id]);
    q('DELETE FROM ol_lister WHERE id = ?', [$id]);
}

// Leser et ønske fra skjemaet (brukes både når et ønske legges til og når det endres).
function onske_fra_skjema(): array {
    $o = [
        'navn' => post('navn', 200), 'lenke' => post('lenke', 1000), 'pris' => tolk_pris(post('pris', 30)),
        'merknad' => post('merknad', 1000), 'seksjon' => post('seksjon', 60),
        'type' => isset(TYPER[post('type', 15)]) ? post('type', 15) : 'vanlig',
        'stjerne' => empty($_POST['stjerne']) ? 0 : 1,
        'antall' => max(1, min(99, (int)($_POST['antall'] ?? 1))),
    ];
    if ($o['lenke'] !== '' && !preg_match('~^https?://~i', $o['lenke'])) $o['lenke'] = 'https://' . $o['lenke'];
    if ($o['lenke'] !== '' && (!filter_var($o['lenke'], FILTER_VALIDATE_URL) || !preg_match('~^https?://[^/]+\.[^/]+~i', $o['lenke']))) $o['lenke'] = '';
    if ($o['navn'] === '' && $o['lenke'] !== '') $o['navn'] = navn_fra_lenke($o['lenke']) ?: vert($o['lenke']);
    return $o;
}
