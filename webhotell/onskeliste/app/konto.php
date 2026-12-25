<?php
// Den felles kontoen for skuff.no: hvem som slipper inn hvor, loggen og det admin kan gjøre.
// Brukerne er de samme som på ønskelisten (ol_brukere). Dette er bare funksjonene; adressene ligger i brukerkonto.php i roten.
//
// Tabeller: ko_tilgang (status, rolle og områder per bruker), ko_logg (alt som skjer), ko_enheter, ko_kopi (sikkerhetskopier av sk_lager).
// Innstillinger ligger i ol_meta: ko_pin (1 = pinkoden slipper inn uten konto) og ko_behold (dager loggen beholdes, 0 = alltid).
declare(strict_types=1);
defined('OL') or exit;

// Områdene man kan gi tilgang til. Nøkkelen er mappen på skuff.no, og «voksenspill» er /spill/18-pluss/.
const KO_OMRAADER = ['spill', 'voksenspill', 'barn', 'skolen', 'skriveboka', 'tegnebrettet', 'pianoboka', 'gitarboka', 'floyteboka', 'bokstaver',
    'tilbud', 'livsplanleggeren', 'matplan', 'pengeplan', 'huset', 'slektstre', 'trading'];
// Eierens e-postadresse som SHA-256, fordi repoet er åpent. Å kjenne adressen gir ingenting: rettighetene kommer først når
// passordet er valgt fra en lenke som er sendt dit (ko_eier_bekreftet, kalt fra nyttpassord.php).
// «eier_hash» i _config.php brukes bare i de lokale testene.
const KO_EIER = 'df334679fb3104e36f9d6415e1cc6200162cc5b0b9a9e6089a2cc5d8ca6fa561';
const KO_TYPER = ['trykk', 'resultat', 'lagret', 'feil'];

function ko_tabeller(): void {
    static $klar = false;
    if ($klar) return;
    try {
        if ((int)verdi('SELECT v FROM ol_meta WHERE k = "ko_skjema"') >= 1) { $klar = true; return; }
    } catch (PDOException $e) { /* ønskelistens tabeller finnes ikke ennå */ }
    sjekk_skjema();
    $m = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    foreach ([
        "CREATE TABLE IF NOT EXISTS ko_tilgang (bruker_id INT UNSIGNED PRIMARY KEY, status VARCHAR(10) NOT NULL, rolle VARCHAR(10) NOT NULL DEFAULT '',
            omraader VARCHAR(600) NOT NULL DEFAULT '', bedt INT UNSIGNED NOT NULL DEFAULT 0, endret INT UNSIGNED NOT NULL DEFAULT 0) $m",
        "CREATE TABLE IF NOT EXISTS ko_logg (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, tid INT UNSIGNED NOT NULL, bruker_id INT UNSIGNED NULL,
            enhet CHAR(16) NOT NULL DEFAULT '', type VARCHAR(12) NOT NULL, side VARCHAR(80) NOT NULL DEFAULT '', tekst VARCHAR(200) NOT NULL DEFAULT '',
            sek INT UNSIGNED NOT NULL DEFAULT 0, data TEXT NULL, KEY (bruker_id, id), KEY (type, id), KEY (tid)) $m",
        "CREATE TABLE IF NOT EXISTS ko_enheter (enhet CHAR(16) NOT NULL, bruker_id INT UNSIGNED NOT NULL DEFAULT 0, navn VARCHAR(60) NOT NULL DEFAULT '',
            forst INT UNSIGNED NOT NULL, sist INT UNSIGNED NOT NULL, PRIMARY KEY (enhet, bruker_id), KEY (bruker_id)) $m",
        "CREATE TABLE IF NOT EXISTS ko_kopi (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, bruker_id INT UNSIGNED NOT NULL, app VARCHAR(20) NOT NULL,
            data MEDIUMTEXT NOT NULL, tid INT UNSIGNED NOT NULL, KEY (bruker_id, app, tid)) $m",
        "INSERT IGNORE INTO ol_meta (k, v) VALUES ('ko_pin', '1'), ('ko_behold', '0')",
        "REPLACE INTO ol_meta (k, v) VALUES ('ko_skjema', '1')",
    ] as $s) db()->exec($s);
    $klar = true;
}
function ko_meta(string $k): string { return (string)verdi('SELECT v FROM ol_meta WHERE k = ?', [$k]); }

// ---------- Loggen ----------

function ko_enhetskode(mixed $v): string { return is_string($v) && preg_match('/^[a-f0-9]{16}$/', $v) ? $v : ''; }
function ko_ren(mixed $v, int $maks): string { return is_string($v) ? mb_substr(trim((string)preg_replace('/[\x00-\x1f\x7f]+/u', ' ', $v)), 0, $maks) : ''; }
// Bare stien, aldri det som står etter ? eller #. Der kan det ligge nøkler og romkoder.
function ko_sti(mixed $v): string { $s = is_string($v) ? strtok($v, '?#') : ''; return preg_match('~^/[A-Za-z0-9/_.-]{0,79}$~', (string)$s) ? (string)$s : ''; }
function ko_logg(string $type, string $tekst = '', ?int $bruker = null, string $side = '', string $enhet = '', ?string $data = null, int $alder = 0): int {
    try {
        ko_tabeller();
        q('INSERT INTO ko_logg (tid, bruker_id, enhet, type, side, tekst, data) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [time() - max(0, min(86400, $alder)), $bruker, $enhet, $type, $side, mb_substr($tekst, 0, 200), $data]);
        $id = (int)db()->lastInsertId();
        if (random_int(1, 300) === 1 && ($d = (int)ko_meta('ko_behold')) > 0) q('DELETE FROM ko_logg WHERE tid < ?', [time() - $d * 86400]);
        return $id;
    } catch (Throwable $e) { error_log('konto logg: ' . $e->getMessage()); return 0; }  // loggen skal aldri stoppe det brukeren holder på med
}
function ko_enhetsnavn(): string {
    $u = (string)($_SERVER['HTTP_USER_AGENT'] ?? '');
    $hva = match (true) { str_contains($u, 'iPhone') => 'iPhone', str_contains($u, 'iPad') => 'iPad', str_contains($u, 'Android') => 'Android', str_contains($u, 'Windows') => 'Windows', str_contains($u, 'Macintosh') => 'Mac eller iPad', str_contains($u, 'Linux') => 'Linux', default => 'Ukjent enhet' };
    $med = match (true) { str_contains($u, 'Edg') => 'Edge', str_contains($u, 'OPR/') => 'Opera', str_contains($u, 'Firefox/') || str_contains($u, 'FxiOS') => 'Firefox', str_contains($u, 'CriOS') || str_contains($u, 'Chrome/') => 'Chrome', str_contains($u, 'Safari/') => 'Safari', default => '' };
    return $hva . ($med ? ', ' . $med : '');
}

// ---------- Tilgang ----------

function ko_eier(string $epost): bool { return hash_equals((string)(cfg('eier_hash') ?: KO_EIER), hash('sha256', 'skuff-eier|' . mb_strtolower(trim($epost)))); }
function ko_tilgang(int $id): array {
    ko_tabeller();
    $r = rad('SELECT * FROM ko_tilgang WHERE bruker_id = ?', [$id]);
    $o = $r ? json_decode((string)$r['omraader'], true) : [];
    return ['status' => $r ? (string)$r['status'] : 'ny', 'admin' => $r && $r['rolle'] === 'admin' && $r['status'] === 'aktiv',
        'omraader' => is_array($o) ? array_values(array_filter($o, 'is_string')) : [], 'bedt' => $r ? (int)$r['bedt'] : 0];
}
// Kalles når passordet er valgt fra en lenke i e-posten. Da vet vi at den som sitter der, har postkassen.
function ko_eier_bekreftet(int $id): bool {
    $epost = (string)verdi('SELECT epost FROM ol_brukere WHERE id = ?', [$id]);
    if (!ko_eier($epost)) return false;
    ko_tabeller();
    q('INSERT INTO ko_tilgang (bruker_id, status, rolle, omraader, endret) VALUES (?, "aktiv", "admin", "[\"alt\"]", ?)
       ON DUPLICATE KEY UPDATE status = "aktiv", rolle = "admin", omraader = VALUES(omraader), endret = VALUES(endret)', [$id, time()]);
    ko_logg('admin', 'Eieren bekreftet adressen og fikk adminrettigheter', $id);
    return true;
}
// Setter brukeren på ventelisten og sier fra til admin. Gjør ingenting for den som allerede er godkjent eller sperret.
function ko_be(array $b, string $om = ''): void {
    $t = ko_tilgang((int)$b['id']);
    if ($t['status'] === 'sperret' || ($t['status'] === 'aktiv' && $om === '')) return;
    if ($t['status'] === 'ny') q('INSERT IGNORE INTO ko_tilgang (bruker_id, status, bedt, endret) VALUES (?, "venter", ?, ?)', [$b['id'], time(), time()]);
    if (ko_eier((string)$b['epost'])) return;
    if ($t['status'] !== 'ny' && $om === '') return;
    if (!bremse('ko-be|' . $b['id'] . '|' . $om, 1, 86400)) return;
    ko_logg('tilgang', $om === '' ? 'Ba om å få slippe inn' : 'Ba om tilgang til ' . $om, (int)$b['id']);
    foreach (q('SELECT b.epost FROM ko_tilgang t JOIN ol_brukere b ON b.id = t.bruker_id WHERE t.rolle = "admin" AND t.status = "aktiv"')->fetchAll(PDO::FETCH_COLUMN) as $til) {
        send_epost((string)$til, 'Noen vil inn på skuff.no', fullt_navn($b) . ' (' . $b['epost'] . ') ' . ($om === '' ? 'har logget inn og venter på å slippe inn.' : 'ber om tilgang til «' . $om . "».") . "\n\nDu bestemmer her:\n\n" . ko_side() . '#brukere');
    }
}
function ko_side(): string { return rtrim((string)(cfg('skuff_url') ?: 'https://skuff.no'), '/') . '/konto/'; }

// ---------- Innlogging og nye brukere (brukes av brukerkonto.php og lager.php) ----------

// Barn og andre uten e-post får et brukernavn av admin. Det står i samme kolonne som e-posten.
function ko_brukernavn(string $s): bool { return (bool)preg_match('/^[a-z0-9æøå][a-z0-9æøå._-]{2,29}$/u', $s); }
function ko_prov_inn(array $inn): array {
    $epost = mb_strtolower(mb_substr(trim(is_string($inn['epost'] ?? null) ? $inn['epost'] : ''), 0, 190));
    $passord = mb_substr(is_string($inn['passord'] ?? null) ? $inn['passord'] : '', 0, 500);
    if (!bremse('inn|' . $epost, 8, 900) || !bremse('inn-ip|' . ip_hash(), 30, 900)) return [429, 'For mange forsøk. Vent et kvarter og prøv igjen.', null];
    $b = filter_var($epost, FILTER_VALIDATE_EMAIL) || ko_brukernavn($epost) ? rad('SELECT * FROM ol_brukere WHERE epost = ?', [$epost]) : null;
    if (!$b || $passord === '' || !password_verify($passord, (string)$b['pass_hash'])) {
        ko_logg('avvist', $b ? 'Feil passord' : 'Ukjent bruker', $b ? (int)$b['id'] : null, '', ko_enhetskode($inn['enhet'] ?? ''));
        return [401, 'Feil brukernavn eller passord.', null];
    }
    logg_inn((int)$b['id'], true);
    return [200, '', $b];
}
function ko_ny_bruker(array $inn): array {
    $t = fn(string $k, int $n) => mb_substr(trim(is_string($inn[$k] ?? null) ? $inn[$k] : ''), 0, $n);
    $f = $t('fornavn', 60); $l = $t('etternavn', 60); $epost = mb_strtolower($t('epost', 190)); $p = mb_substr(is_string($inn['passord'] ?? null) ? $inn['passord'] : '', 0, 500);
    if ($f === '' || $l === '') return [400, 'Skriv inn både fornavn og etternavn.', null];
    if (!filter_var($epost, FILTER_VALIDATE_EMAIL)) return [400, 'E-postadressen ser ikke riktig ut.', null];
    if (strlen($p) < 8) return [400, 'Passordet må ha minst 8 tegn.', null];
    if (!bremse('nybruker|' . ip_hash(), 5, 3600)) return [429, 'For mange nye brukere herfra nå. Prøv igjen om en stund.', null];
    if (verdi('SELECT 1 FROM ol_brukere WHERE epost = ?', [$epost])) return [400, 'Det finnes allerede en bruker med denne e-postadressen. Logg inn i stedet.', null];
    q('INSERT INTO ol_brukere (fornavn, etternavn, epost, pass_hash, nyhetsbrev) VALUES (?, ?, ?, ?, 0)', [$f, $l, $epost, password_hash($p, PASSWORD_DEFAULT)]);
    $id = (int)db()->lastInsertId();
    ko_logg('konto', 'Laget konto', $id, '', ko_enhetskode($inn['enhet'] ?? ''));
    logg_inn($id, true);
    return [200, '', rad('SELECT * FROM ol_brukere WHERE id = ?', [$id])];
}
// Alt den felles kontoen vet om en bruker, slettes sammen med brukeren (konto.php under app/sider).
function ko_slett(int $id): void {
    foreach (['ko_tilgang', 'ko_logg', 'ko_enheter', 'ko_kopi'] as $t) { try { q("DELETE FROM $t WHERE bruker_id = ?", [$id]); } catch (PDOException $e) { /* tabellen finnes ikke ennå */ } }
}
