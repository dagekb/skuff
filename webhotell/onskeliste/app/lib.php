<?php
// Felles funksjoner for ønskelisten: database, innlogging, skjemasikring, e-post og små hjelpere.
declare(strict_types=1);
defined('OL') or exit;

const ANLEDNINGER = [
    11 => ['Babyshower', 'babyshower'], 9 => ['Bryllup', 'bryllup'], 1 => ['Bursdag', 'bursdag'],
    5 => ['Dåp', 'dap'], 4 => ['Farsdag', 'farsdag'], 8 => ['Forlovelsesfest', 'forlovelse'],
    12 => ['Innflytting', 'innflytting'], 2 => ['Jul', 'jul'], 7 => ['Konfirmasjon', 'konfirmasjon'],
    3 => ['Morsdag', 'morsdag'], 6 => ['Navnefest', 'navnefest'], 10 => ['Annet', 'annet'],
];
const TEMAER = ['' => 'Standard', 'jul' => 'Jul', 'bryllup' => 'Bryllup', 'baby' => 'Baby', 'bursdag' => 'Bursdag', 'konfirmasjon' => 'Konfirmasjon', 'enkel' => 'Enkel hvit'];
const TYPER = ['vanlig' => 'Vanlig ønske', 'gavekort' => 'Gavekort', 'penger' => 'Penger', 'overraskelse' => 'Overraskelse'];

function cfg(?string $k = null): mixed {
    static $c = null;
    if ($c === null) {
        $fil = dirname(__DIR__) . '/_config.php';
        if (!is_file($fil)) { http_response_code(500); exit('Mangler oppsett på serveren.'); }
        $c = (require $fil) + ['base' => '/', 'url' => '', 'epost_fra' => 'noreply@skuff.no', 'epost_admin' => '', 'navn' => 'Ønskeliste', 'tld' => '.skuff.no', 'drift' => 'skuff.no'];
    }
    return $k === null ? $c : ($c[$k] ?? null);
}

function db(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        try {
            $pdo = new PDO(
                sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', cfg('db_host'), (int)(cfg('db_port') ?: 3306), cfg('db_name')),
                cfg('db_user'), cfg('db_pass'),
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]
            );
        } catch (PDOException $e) {
            error_log('onskeliste db: ' . $e->getMessage());
            http_response_code(503);
            exit('Får ikke kontakt med databasen akkurat nå. Prøv igjen om litt.');
        }
    }
    return $pdo;
}

function q(string $sql, array $p = []): PDOStatement {
    $st = db()->prepare($sql);
    $st->execute($p);
    return $st;
}
function rad(string $sql, array $p = []): ?array { $r = q($sql, $p)->fetch(); return $r ?: null; }
function verdi(string $sql, array $p = []): mixed { $r = q($sql, $p)->fetchColumn(); return $r === false ? null : $r; }

function e(mixed $s): string { return htmlspecialchars((string)$s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function url(string $sti = ''): string { return cfg('base') . ltrim($sti, '/'); }
function abs_url(string $sti = ''): string {
    $rot = cfg('url') ?: ((er_https() ? 'https' : 'http') . '://' . ($_SERVER['HTTP_HOST'] ?? 'localhost'));
    return rtrim($rot, '/') . url($sti);
}
function er_https(): bool {
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
}
function redirect(string $sti): never { header('Location: ' . (str_starts_with($sti, 'http') ? $sti : url($sti)), true, 303); exit; }
function ikke_funnet(): never { throw new IkkeFunnet(); }
class IkkeFunnet extends Exception {}

function kode(int $len = 10): string {
    $alfa = 'abcdefghjkmnpqrstuvwxyz23456789';
    $ut = '';
    for ($i = 0; $i < $len; $i++) $ut .= $alfa[random_int(0, strlen($alfa) - 1)];
    return $ut;
}
function hemmelig(string $s): string { return hash_hmac('sha256', $s, 'ol|' . cfg('db_pass')); }
function ip_hash(): string { return substr(hemmelig('ip|' . ($_SERVER['REMOTE_ADDR'] ?? '')), 0, 32); }

function post(string $k, int $maks = 5000): string {
    $v = $_POST[$k] ?? '';
    if (!is_string($v)) return '';
    return mb_substr(trim(str_replace("\0", '', $v)), 0, $maks);
}
function er_post(): bool { return ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST'; }
function vil_ha_json(): bool { return str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json'); }
function json_ut(array $d, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// ---------- Økt, tema og skjemasikring ----------

function start_okt(): void {
    session_name('onskeliste');
    session_set_cookie_params(['lifetime' => 0, 'path' => cfg('base'), 'secure' => er_https(), 'httponly' => true, 'samesite' => 'Lax']);
    ini_set('session.use_strict_mode', '1');
    ini_set('session.gc_maxlifetime', '86400');
    session_start();
    if (isset($_GET['tema']) && in_array($_GET['tema'], ['mork', 'lys'], true)) {
        sett_kake('ol_tema', $_GET['tema'] === 'mork' ? 'dark' : 'light', 31536000, false);
        $_COOKIE['ol_tema'] = $_GET['tema'] === 'mork' ? 'dark' : 'light';
        redirect(strtok($_SERVER['REQUEST_URI'] ?? url(), '?') ?: url());
    }
}
function sett_kake(string $navn, string $v, int $sek, bool $httponly = true): void {
    setcookie($navn, $v, ['expires' => $sek > 0 ? time() + $sek : 1, 'path' => cfg('base'), 'secure' => er_https(), 'httponly' => $httponly, 'samesite' => 'Lax']);
}
function tema(): string { return ($_COOKIE['ol_tema'] ?? '') === 'dark' ? 'dark' : 'light'; }

function csrf(): string { return $_SESSION['csrf'] ??= bin2hex(random_bytes(16)); }
function csrf_felt(): string { return '<input type="hidden" name="csrf" value="' . csrf() . '">'; }
function csrf_sjekk(): void {
    if (!hash_equals(csrf(), (string)($_POST['csrf'] ?? ''))) {
        if (vil_ha_json()) json_ut(['ok' => false, 'error' => 'Skjemaet var utløpt. Last siden på nytt og prøv igjen.'], 400);
        flash('Skjemaet var utløpt. Prøv en gang til.', 'error');
        redirect($_SERVER['REQUEST_URI'] ?? '');
    }
}
function honningkrukke(): bool { return ($_POST['nettsted'] ?? '') !== ''; }
function hp_felt(): string { return '<div class="hp" aria-hidden="true"><label>Nettsted <input type="text" name="nettsted" tabindex="-1" autocomplete="off"></label></div>'; }

function flash(string $tekst, string $type = 'success'): void { $_SESSION['flash'][] = [$type, $tekst]; }
function flash_ut(): string {
    $ut = '';
    foreach ($_SESSION['flash'] ?? [] as [$type, $tekst]) $ut .= '<p class="flash flash-' . e($type) . '" role="status">' . e($tekst) . '</p>';
    unset($_SESSION['flash']);
    return $ut;
}

// Enkel bremse mot gjetting og spam: maks $maks forsøk per $sek sekunder for en nøkkel.
function bremse(string $nokkel, int $maks, int $sek): bool {
    $n = substr(hemmelig($nokkel), 0, 40);
    if (random_int(1, 50) === 1) q('DELETE FROM ol_bremse WHERE tid < ?', [time() - 86400]);
    if ((int)verdi('SELECT COUNT(*) FROM ol_bremse WHERE nokkel = ? AND tid > ?', [$n, time() - $sek]) >= $maks) return false;
    q('INSERT INTO ol_bremse (nokkel, tid) VALUES (?, ?)', [$n, time()]);
    return true;
}

// ---------- Brukere ----------

function bruker(): ?array {
    static $b = false;
    if ($b !== false) return $b;
    $b = null;
    if (!empty($_SESSION['uid'])) $b = rad('SELECT * FROM ol_brukere WHERE id = ?', [$_SESSION['uid']]);
    // Byttes passordet, logges alle andre økter ut også, ikke bare «husk meg».
    if ($b && ($_SESSION['pm'] ??= passordmerke($b['pass_hash'])) !== passordmerke($b['pass_hash'])) $b = null;
    if (!$b && !empty($_COOKIE['ol_husk'])) {
        $t = rad('SELECT * FROM ol_nokler WHERE type = "husk" AND hash = ? AND utloper > NOW()', [hash('sha256', (string)$_COOKIE['ol_husk'])]);
        if ($t && ($b = rad('SELECT * FROM ol_brukere WHERE id = ?', [$t['bruker_id']]))) {
            session_regenerate_id(true);
            $_SESSION['uid'] = (int)$b['id'];
            $_SESSION['pm'] = passordmerke($b['pass_hash']);
            // «Husk meg» fornyes hver gang den brukes, så man er innlogget så lenge man er innom minst hver 90. dag.
            q('UPDATE ol_nokler SET utloper = DATE_ADD(NOW(), INTERVAL 90 DAY) WHERE type = "husk" AND hash = ?', [hash('sha256', (string)$_COOKIE['ol_husk'])]);
            if (!headers_sent()) sett_kake('ol_husk', (string)$_COOKIE['ol_husk'], 90 * 86400);
        } else {
            sett_kake('ol_husk', '', -1);
        }
    }
    if (!$b) unset($_SESSION['uid']);
    return $b;
}
function passordmerke(string $hash): string { return substr(hemmelig('pm|' . $hash), 0, 16); }
function krev_innlogging(): array {
    $b = bruker();
    if (!$b) {
        $_SESSION['etter_inn'] = $_SERVER['REQUEST_URI'] ?? url('yours/');
        redirect('logginn/');
    }
    return $b;
}
function logg_inn(int $id, bool $husk): void {
    session_regenerate_id(true);
    $_SESSION['uid'] = $id;
    $_SESSION['pm'] = passordmerke((string)verdi('SELECT pass_hash FROM ol_brukere WHERE id = ?', [$id]));
    unset($_SESSION['csrf']);
    q('UPDATE ol_brukere SET sist_inn = NOW() WHERE id = ?', [$id]);
    if ($husk) {
        $k = enhet_kontoer();
        if (isset($k[$id])) q('DELETE FROM ol_nokler WHERE type = "husk" AND hash = ?', [hash('sha256', $k[$id])]);
        unset($k[$id]);
        $t = bin2hex(random_bytes(32));
        q('INSERT INTO ol_nokler (bruker_id, type, hash, utloper) VALUES (?, "husk", ?, DATE_ADD(NOW(), INTERVAL 90 DAY))', [$id, hash('sha256', $t)]);
        sett_enhet_kontoer($k + [$id => $t], $t);
    }
}
// Logger ut den som er i bruk. De andre kontoene på enheten står igjen, men ingen av dem tas i bruk av seg selv.
function logg_ut(bool $alle = false): void {
    $k = enhet_kontoer();
    $meg = (int)($_SESSION['uid'] ?? 0) ?: (int)array_search($_COOKIE['ol_husk'] ?? '', $k, true);
    $familie = $meg ? ko_familie($meg) : []; // kontoen og profilene logges ut sammen
    foreach ($k as $id => $t) {
        if (!$alle && !in_array($id, $familie, true)) continue;
        q('DELETE FROM ol_nokler WHERE type = "husk" AND hash = ?', [hash('sha256', $t)]);
        unset($k[$id]);
    }
    sett_enhet_kontoer($k, '');
    $_SESSION = [];
    session_regenerate_id(true);
}

// Man kan være pålogget med flere kontoer på samme enhet. Hver har sin egen «husk meg»-nøkkel. ol_husk er den som er i bruk,
// ol_kontoer er alle, med punktum mellom. Byttes passordet, slettes nøklene i basen, og kontoen forsvinner fra enheten.
const MAKS_KONTOER = 16;
function enhet_kontoer(): array { // [bruker-id => nøkkel], eldste først
    $tekst = fn(string $k) => is_string($_COOKIE[$k] ?? null) ? $_COOKIE[$k] : '';
    $n = [];
    foreach (explode('.', $tekst('ol_kontoer') . '.' . $tekst('ol_husk')) as $t) if (preg_match('/^[0-9a-f]{64}$/', $t) && count($n) <= MAKS_KONTOER) $n[hash('sha256', $t)] = $t;
    if (!$n) return [];
    $eier = q('SELECT hash, bruker_id FROM ol_nokler WHERE type = "husk" AND utloper > NOW() AND hash IN (' . implode(',', array_fill(0, count($n), '?')) . ')', array_keys($n))->fetchAll(PDO::FETCH_KEY_PAIR);
    $ut = [];
    foreach ($n as $h => $t) if (isset($eier[$h])) $ut[(int)$eier[$h]] = $t;
    return $ut;
}
function sett_enhet_kontoer(array $k, string $iBruk): void {
    foreach (['ol_kontoer' => implode('.', array_slice($k, -MAKS_KONTOER, null, true)), 'ol_husk' => $iBruk] as $navn => $v) {
        sett_kake($navn, $v, $v === '' ? -1 : 90 * 86400);
        $_COOKIE[$navn] = $v;
    }
}
// Økten beholder nummeret sitt, så andre sider som henter noe akkurat nå, ikke logger den forrige inn igjen.
function bytt_konto(int $id): bool {
    $k = enhet_kontoer();
    $hash = isset($k[$id]) ? verdi('SELECT pass_hash FROM ol_brukere WHERE id = ?', [$id]) : null;
    if (!$hash) return false;
    $_SESSION = ['uid' => $id, 'pm' => passordmerke((string)$hash)];
    q('UPDATE ol_nokler SET utloper = DATE_ADD(NOW(), INTERVAL 90 DAY) WHERE type = "husk" AND hash = ?', [hash('sha256', $k[$id])]);
    q('UPDATE ol_brukere SET sist_inn = NOW() WHERE id = ?', [$id]);
    sett_enhet_kontoer($k, $k[$id]);
    return true;
}
// Sidene sier hvem de lagrer for (?som=). Har noen byttet konto i en annen fane, skal ingenting havne på feil person.
function feil_konto(array $b): bool { return isset($_GET['som']) && (int)$_GET['som'] !== (int)$b['id']; }
function lag_nokkel(int $brukerId, string $type, int $minutter): string {
    $t = bin2hex(random_bytes(32));
    q('DELETE FROM ol_nokler WHERE utloper < NOW()');
    q('INSERT INTO ol_nokler (bruker_id, type, hash, utloper) VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL ? MINUTE))', [$brukerId, $type, hash('sha256', $t), $minutter]);
    return $t;
}
function bruk_nokkel(string $t, string $type, bool $slett = true): ?int {
    $r = rad('SELECT id, bruker_id FROM ol_nokler WHERE type = ? AND hash = ? AND utloper > NOW()', [$type, hash('sha256', $t)]);
    if (!$r) return null;
    if ($slett) q('DELETE FROM ol_nokler WHERE id = ?', [$r['id']]);
    return (int)$r['bruker_id'];
}
function fullt_navn(array $b): string { return trim($b['fornavn'] . ' ' . $b['etternavn']); }

// Giver uten bruker: en tilfeldig nøkkel i en informasjonskapsel, så egne kjøp kan angres.
function gjest(): array {
    $d = json_decode(base64_decode((string)($_COOKIE['ol_gjest'] ?? ''), true) ?: '', true);
    if (!is_array($d) || !preg_match('/^[a-f0-9]{32}$/', (string)($d['t'] ?? ''))) $d = ['t' => bin2hex(random_bytes(16)), 'n' => ''];
    $d['n'] = mb_substr((string)($d['n'] ?? ''), 0, 60);
    return $d;
}
function lagre_gjest(array $d): void {
    $v = base64_encode(json_encode(['t' => $d['t'], 'n' => $d['n']], JSON_UNESCAPED_UNICODE));
    sett_kake('ol_gjest', $v, 400 * 86400);
    $_COOKIE['ol_gjest'] = $v;
}
function gjest_hash(array $g): string { return hash('sha256', 'gjest|' . $g['t']); }

// ---------- E-post ----------

function send_epost(string $til, string $emne, string $tekst): bool {
    if (!filter_var($til, FILTER_VALIDATE_EMAIL)) return false;
    $tekst .= "\n\n–\n" . cfg('navn') . cfg('tld') . "\n" . abs_url();
    if (cfg('epost_logg')) { file_put_contents(cfg('epost_logg'), "TIL: $til\nEMNE: $emne\n$tekst\n-----\n", FILE_APPEND); return true; }
    $fra = cfg('epost_fra');
    $hoder = [
        'From: ' . mb_encode_mimeheader(cfg('navn') . cfg('tld')) . " <$fra>",
        'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit',
    ];
    return @mail($til, mb_encode_mimeheader($emne), $tekst, implode("\r\n", $hoder), '-f' . $fra);
}

// ---------- Visning ----------

function kr(?int $ore): string { return $ore === null || $ore <= 0 ? '' : number_format($ore, 0, ',', "\u{00A0}") . "\u{00A0}kr"; }
function tolk_pris(string $s): ?int {
    $s = preg_replace('/[^\d,.]/u', '', str_replace(["\u{00A0}", ' '], '', $s));
    if ($s === '' || $s === null) return null;
    $s = preg_replace('/[.,](\d{1,2})$/', '', $s); // dropp øre
    $n = (int)preg_replace('/\D/', '', (string)$s);
    return $n > 0 && $n < 100000000 ? $n : null;
}
function dato_no(?string $d): string {
    if (!$d) return '';
    $t = strtotime($d);
    $mnd = ['', 'januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
    return (int)date('j', $t) . '. ' . $mnd[(int)date('n', $t)] . (date('Y', $t) !== date('Y') ? ' ' . date('Y', $t) : '');
}
function anledning_navn(int $id): string { return ANLEDNINGER[$id][0] ?? ''; }
function bilde_url(string $fil): string { return $fil === '' ? '' : url('bilder/' . $fil); }
function thumb(string $fil, string $alt = '', string $ekstra = ''): string {
    if ($fil !== '') return '<img class="thumb ' . $ekstra . '" src="' . e(bilde_url($fil)) . '" alt="' . e($alt) . '" loading="lazy">';
    return '<span class="thumb thumb-empty ' . $ekstra . '" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1.5-3-5-3-5-1s3 1 5 1zm0 0c1.5-3 5-3 5-1s-3 1-5 1z"/></svg></span>';
}
function vert(string $lenke): string {
    $h = parse_url($lenke, PHP_URL_HOST) ?: '';
    return preg_replace('/^www\./', '', $h);
}
function linjer(string $s): string { return nl2br(e($s), false); }
function valg(array $alt, mixed $valgt): string {
    $ut = '';
    foreach ($alt as $k => $v) $ut .= '<option value="' . e($k) . '"' . ((string)$k === (string)$valgt ? ' selected' : '') . '>' . e($v) . '</option>';
    return $ut;
}

require_once __DIR__ . '/konto.php';

// ---------- Lister ----------

function hent_liste(string $kode): ?array {
    return rad('SELECT l.*, b.fornavn, b.etternavn FROM ol_lister l JOIN ol_brukere b ON b.id = l.bruker_id WHERE l.kode = ?', [$kode]);
}
function min_liste(string $kode): array {
    $b = krev_innlogging();
    $l = hent_liste($kode);
    if (!$l || (int)$l['bruker_id'] !== (int)$b['id']) ikke_funnet();
    return $l;
}
function hent_onsker(int $listeId): array {
    return q('SELECT * FROM ol_onsker WHERE liste_id = ? ORDER BY pos, id', [$listeId])->fetchAll();
}
// Kjøp og reservasjoner per ønske: [onske_id => [rader]]
function hent_kjop(int $listeId): array {
    $ut = [];
    foreach (q('SELECT k.* FROM ol_kjop k JOIN ol_onsker o ON o.id = k.onske_id WHERE o.liste_id = ? ORDER BY k.id', [$listeId]) as $k) $ut[(int)$k['onske_id']][] = $k;
    return $ut;
}
// Hvor mye av et ønske som er tatt: [kjøpt, reservert, ledig]
function status_onske(array $o, array $kjop): array {
    $kjopt = $res = 0;
    $spleis = false;
    foreach ($kjop as $k) {
        if ($k['status'] === 'spleis') { $spleis = true; continue; }
        if ($k['status'] === 'kjopt') $kjopt += (int)$k['antall']; else $res += (int)$k['antall'];
    }
    $ubegrenset = in_array($o['type'], ['penger', 'gavekort'], true) && (int)$o['antall'] <= 1;
    $ledig = $ubegrenset ? 1 : max(0, (int)$o['antall'] - $kjopt - $res);
    return ['kjopt' => $kjopt, 'reservert' => $res, 'ledig' => $ledig, 'spleis' => $spleis, 'ubegrenset' => $ubegrenset];
}
