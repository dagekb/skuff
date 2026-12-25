<?php
// Kalenderabonnement og morgenbrev for Livsplanleggeren (skuff.no/livsplanleggeren).
//
// Nettleseren vet mest (planen, matplanen, været), så den lager en ferdig «feed» som sendes hit når noe er endret
// (livsplanleggeren/js/varsling.js). Her blir den til en kalender telefonen abonnerer på, og til en e-post om morgenen.
// Ligger sammen med ønskelisten fordi databasen, brukerne og e-posten finnes her. Tabellene heter kv_*.
//
//   GET  ?k=<nøkkel>              kalenderen (.ics). Den hemmelige adressen telefonen abonnerer på.
//   GET  ?gjor=status             fra siden: hva er slått på, og adressen til kalenderen.
//   POST ?gjor=innst              fra siden: slå av og på, og velg hva som er med.
//   POST ?gjor=feed               fra siden: hendelsene og dagene, som JSON.
//   POST ?gjor=middager           fra Matplan: bare middagene og det som skal tines, når de er endret der.
//   POST ?gjor=nyadresse          fra siden: ny kalenderadresse. Den gamle slutter å virke.
//   POST ?gjor=vis, ?gjor=prove   fra siden: forhåndsvis morgenbrevet, eller send det nå.
//   GET/POST ?gjor=bekreft&k=…    siden der mottakeren bekrefter e-postadressen.
//   GET/POST ?gjor=avmeld&k=…     siden der morgenbrevet stoppes. Lenken står i hvert brev (List-Unsubscribe).
//   POST ?gjor=send               fra GitHub hver time om morgenen (.github/workflows/morgenbrev.yml): sender brevene.
//
// Sikkerhet: nøklene i adressene er 160 biter, regnet ut av databasepassordet og et tilfeldig salt. I tabellen ligger
// bare saltet og SHA-256 av nøkkelen, så adressen kan vises igjen uten å være lagret. Morgenbrevet sendes bare til
// adressen på brukerkontoen, og først når den er bekreftet fra innboksen (kontoen kan være laget med en annens adresse).
// Adressene står aldri i svar, logger eller på GitHub.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';

const KV_OPPHAV = ['https://skuff.no', 'https://www.skuff.no'];
const KV_MAKS_BYTE = 600000;
const KV_MAKS_HENDELSER = 1500;
const KV_MAKS_DAGER = 30;
const KV_MAKS_BREV = 300;          // per kjøring
const KV_FERSK_DAGER = 3;          // eldre enn dette: brevet sier fra, og utelater det som kan ha endret seg
const KV_PAUSE_DAGER = 14;         // ikke åpnet på så lenge: ett siste brev, og så pause til siden åpnes igjen
const KV_TIDLIG_MIN = 20;          // GitHub kjører et par minutter før hel time og er ofte forsinket
const KV_SENEST = 12;              // etter klokka tolv er det ikke noe morgenbrev lenger
const KV_SISTE_KJORING = 10;       // GitHub sender sjelden noe etter dette, så da er det morgendagens brev som er det neste
const KV_SONE = 'Europe/Oslo';
const KV_TYPER = [                 // type => merket foran tittelen i kalenderen
    'middag' => '🍽️', 'avtale' => '', 'bursdag' => '🎂', 'reise' => '🧳', 'barn' => '👧', 'oppgave' => '✅', 'frist' => '⏰',
];
const KV_UKEDAG = ['', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag', 'søndag'];
const KV_MND = ['', 'januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];

mb_internal_encoding('UTF-8');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

function kv_tabeller(): void {
    try {
        if ((int)verdi('SELECT v FROM ol_meta WHERE k = "kv_skjema"') >= 1) return;
    } catch (PDOException $e) { /* ønskelistens tabeller finnes ikke ennå */ }
    sjekk_skjema();
    $m = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    db()->exec("CREATE TABLE IF NOT EXISTS kv_brukere (
        bruker_id INT UNSIGNED PRIMARY KEY,
        kal_paa TINYINT NOT NULL DEFAULT 0, kal_salt CHAR(32) NOT NULL, kal_hash CHAR(64) NOT NULL,
        kal_valg VARCHAR(120) NOT NULL DEFAULT '', kal_hentet INT UNSIGNED NOT NULL DEFAULT 0,
        brev_paa TINYINT NOT NULL DEFAULT 0, brev_salt CHAR(32) NOT NULL, brev_hash CHAR(64) NOT NULL,
        brev_time TINYINT UNSIGNED NOT NULL DEFAULT 6, brev_hverdag TINYINT NOT NULL DEFAULT 0, brev_uke TINYINT NOT NULL DEFAULT 1,
        brev_bekreftet CHAR(64) NOT NULL DEFAULT '', brev_sist DATE NULL, brev_pause TINYINT NOT NULL DEFAULT 0,
        opprettet INT UNSIGNED NOT NULL,
        UNIQUE KEY (kal_hash), UNIQUE KEY (brev_hash)) $m");
    db()->exec("CREATE TABLE IF NOT EXISTS kv_feed (
        bruker_id INT UNSIGNED PRIMARY KEY, data MEDIUMTEXT NOT NULL, sum CHAR(64) NOT NULL,
        laget INT UNSIGNED NOT NULL, endret INT UNSIGNED NOT NULL) $m");
    q("REPLACE INTO ol_meta (k, v) VALUES ('kv_skjema', '1')");
}

// ---------- Tid (alltid norsk tid, uansett hva serveren er satt til) ----------

function kv_naa(): int { return (int)(cfg('test_naa') ?: time()); }   // test_naa finnes bare i lokale tester
function kv_sone(): DateTimeZone { static $z = null; return $z ??= new DateTimeZone(KV_SONE); }
function kv_lokal(int $ts): DateTimeImmutable { return (new DateTimeImmutable('@' . $ts))->setTimezone(kv_sone()); }
function kv_idag(): string { return kv_lokal(kv_naa())->format('Y-m-d'); }
function kv_pluss(string $d, int $n): string { return (new DateTimeImmutable($d . ' 12:00', new DateTimeZone('UTC')))->modify(($n >= 0 ? '+' : '') . $n . ' days')->format('Y-m-d'); }
function kv_mellom(string $a, string $b): int {
    $u = new DateTimeZone('UTC');
    return (int)round(((new DateTimeImmutable($b . ' 12:00', $u))->getTimestamp() - (new DateTimeImmutable($a . ' 12:00', $u))->getTimestamp()) / 86400);
}
function kv_ukedag(string $d): int { return (int)(new DateTimeImmutable($d . ' 12:00', new DateTimeZone('UTC')))->format('N'); }   // 1 = mandag
function kv_datotekst(string $d): string { return (int)substr($d, 8, 2) . '. ' . KV_MND[(int)substr($d, 5, 2)]; }
function kv_klokke(string $kl): string { return str_replace(':', '.', $kl); }
// «i dag», «i morgen», «fredag» eller «fredag 2. januar», sett fra en dag
function kv_naar(string $d, string $fra): string {
    $n = kv_mellom($fra, $d);
    if ($n === 0) return 'i dag';
    if ($n === 1) return 'i morgen';
    if ($n === -1) return 'i går';
    return KV_UKEDAG[kv_ukedag($d)] . ($n > 1 && $n < 7 ? '' : ' ' . kv_datotekst($d));
}
function kv_stor(string $s): string { return mb_strtoupper(mb_substr($s, 0, 1)) . mb_substr($s, 1); }
function kv_liste(array $a): string { return count($a) > 1 ? implode(', ', array_slice($a, 0, -1)) . ' og ' . end($a) : (string)($a[0] ?? ''); }

// ---------- Nøklene i adressene ----------

function kv_nokkel(string $slag, int $bruker, string $salt): string {
    $ra = hash_hmac('sha256', "kv|$slag|$bruker|$salt", hemmelig('kv-nokkel'), true);
    $alfa = 'abcdefghijklmnopqrstuvwxyz234567';
    $bit = ''; $ut = '';
    foreach (str_split(substr($ra, 0, 20)) as $c) $bit .= str_pad(decbin(ord($c)), 8, '0', STR_PAD_LEFT);
    foreach (str_split($bit, 5) as $f) $ut .= $alfa[bindec($f)];
    return $ut;   // 32 tegn, 160 biter
}
function kv_rot(): string { return rtrim((string)(cfg('url') ?: 'https://onskeliste.skuff.no'), '/') . '/kalender.php'; }
function kv_side(string $sti = '/livsplanleggeren/'): string { return rtrim((string)(cfg('skuff_url') ?: 'https://skuff.no'), '/') . $sti; }
// Er databasepassordet byttet siden adressen ble laget, virker den gamle adressen fortsatt, men kan ikke vises igjen.
function kv_kaladresse(array $r): ?string {
    $k = kv_nokkel('kal', (int)$r['bruker_id'], $r['kal_salt']);
    return hash_equals($r['kal_hash'], hash('sha256', $k)) ? kv_rot() . '?k=' . $k : null;
}
function kv_eposthash(string $epost): string { return hemmelig('kv-epost|' . mb_strtolower($epost)); }
// Nøkkelen i brevene hører til e-postadressen. Ellers kunne man bekrefte med sin egen adresse, bytte adresse på kontoen
// og bruke den samme lenken til å bekrefte for en annen.
function kv_brevnokkel(int $bruker, string $salt, string $epost): string { return kv_nokkel('brev', $bruker, $salt . '|' . kv_eposthash($epost)); }
function kv_brevlenke(array $r, string $gjor): string {
    $k = kv_brevnokkel((int)$r['bruker_id'], $r['brev_salt'], $r['epost']);
    if (!hash_equals($r['brev_hash'], hash('sha256', $k))) q('UPDATE kv_brukere SET brev_hash = ? WHERE bruker_id = ?', [hash('sha256', $k), $r['bruker_id']]);
    return kv_rot() . '?gjor=' . $gjor . '&k=' . $k;
}

// Raden slås opp på hashen av nøkkelen. Gjettes det mye fra samme sted, stoppes det uten flere oppslag,
// men en riktig nøkkel virker alltid (mange kalendertjenester henter fra samme adresse).
function kv_fra_nokkel(string $slag): ?array {
    $k = $_GET['k'] ?? '';
    if (is_string($k) && preg_match('/^[a-z2-7]{32}$/', $k)) {
        $r = rad('SELECT v.*, b.fornavn, b.epost FROM kv_brukere v JOIN ol_brukere b ON b.id = v.bruker_id WHERE v.' . ($slag === 'kal' ? 'kal_hash' : 'brev_hash') . ' = ?', [hash('sha256', $k)]);
        if ($r) return $r;
    }
    if (!bremse('kv-feil|' . ip_hash(), 40, 3600)) { http_response_code(429); header('Retry-After: 3600'); header('Content-Type: text/plain; charset=utf-8'); echo 'For mange forsøk.'; exit; }
    return null;
}

// ---------- Svar og opphav ----------

function kv_json(array $d, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function kv_cors(bool $kreves): void {
    $opphav = $_SERVER['HTTP_ORIGIN'] ?? '';
    $tillatt = array_merge(KV_OPPHAV, array_filter([(string)cfg('varsel_opphav')]));
    if (in_array($opphav, $tillatt, true)) {
        header('Access-Control-Allow-Origin: ' . $opphav);
        header('Access-Control-Allow-Credentials: true');
        header('Vary: Origin');
    } elseif ($opphav !== '' || $kreves) {
        kv_json(['ok' => false, 'feil' => 'Bare sidene på skuff.no kan bruke denne.'], 403);
    }
}
// Riktig opphav og JSON (som gir forhåndssjekk i nettleseren) hindrer andre sider i å gjøre noe for brukeren.
function kv_inn(int $maks): array {
    if (!str_starts_with((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) kv_json(['ok' => false, 'feil' => 'Feil format.'], 415);
    $ra = (string)file_get_contents('php://input', false, null, 0, $maks + 1);
    if (strlen($ra) > $maks) kv_json(['ok' => false, 'feil' => 'For mye på en gang.'], 413);
    $inn = json_decode($ra, true, 12);
    if (!is_array($inn)) kv_json(['ok' => false, 'feil' => 'Dataene mangler.'], 400);
    return $inn;
}
function kv_bruker(): array {
    start_okt();
    $b = bruker();
    session_write_close();   // siden kan hente og sende samtidig uten å vente på seg selv
    if (!$b || feil_konto($b)) kv_json(['ok' => false, 'innlogget' => false, 'feil' => 'Du er ikke logget inn.'], 401);
    return $b;
}
function kv_rad(int $bruker, bool $lag = false): ?array {
    $hent = fn() => rad('SELECT v.*, b.fornavn, b.epost FROM kv_brukere v JOIN ol_brukere b ON b.id = v.bruker_id WHERE v.bruker_id = ?', [$bruker]);
    $r = $hent();
    if ($r || !$lag) return $r;
    $ks = bin2hex(random_bytes(16)); $bs = bin2hex(random_bytes(16));
    $epost = (string)verdi('SELECT epost FROM ol_brukere WHERE id = ?', [$bruker]);
    q('INSERT IGNORE INTO kv_brukere (bruker_id, kal_salt, kal_hash, kal_valg, brev_salt, brev_hash, opprettet) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [$bruker, $ks, hash('sha256', kv_nokkel('kal', $bruker, $ks)), implode(',', array_keys(KV_TYPER)), $bs, hash('sha256', kv_brevnokkel($bruker, $bs, $epost)), kv_naa()]);
    return $hent();
}

// ---------- Feeden: alt kontrolleres og kortes ned ----------

// Tekst uten kontrolltegn, linjeskift og tegn som snur skriveretningen.
function kv_tekst(mixed $v, int $maks): string {
    if (!is_scalar($v)) return '';
    $s = (string)preg_replace('/[\p{Cc}\x{2028}\x{2029}\x{202A}-\x{202E}\x{2066}-\x{2069}\x{FEFF}]+/u', ' ', (string)$v);
    return trim(mb_substr(trim((string)preg_replace('/\s+/u', ' ', $s)), 0, $maks));
}
function kv_dato(mixed $v, int $fra = -70, int $til = 440): ?string {
    if (!is_string($v) || !preg_match('/^(\d{4})-(\d\d)-(\d\d)$/D', $v, $m) || !checkdate((int)$m[2], (int)$m[3], (int)$m[1])) return null;
    $n = kv_mellom(kv_idag(), $v);
    return $n >= $fra && $n <= $til ? $v : null;
}
function kv_tall(mixed $v, float $min, float $maks): ?float {
    return (is_int($v) || is_float($v)) && is_finite((float)$v) && $v >= $min && $v <= $maks ? (float)$v : null;
}
// Lenker går bare til skuff.no, så brevet og kalenderen aldri kan peke et annet sted.
function kv_sti(mixed $v): string {
    return is_string($v) && preg_match('~^/(?!/)[A-Za-z0-9/_.?=&%#:-]{0,200}$~D', $v) ? $v : '';
}

function kv_les_hendelse(mixed $h): ?array {
    if (!is_array($h)) return null;
    $t = $h['t'] ?? ''; $id = $h['id'] ?? '';
    $d = kv_dato($h['d'] ?? null); $s = kv_tekst($h['s'] ?? '', 160);
    if (!is_string($t) || !isset(KV_TYPER[$t]) || !is_string($id) || !preg_match('/^[A-Za-z0-9._-]{1,80}$/D', $id) || $d === null || $s === '') return null;
    $ut = ['t' => $t, 'id' => $id, 'd' => $d, 's' => $s];
    $til = kv_dato($h['til'] ?? null, -70, 800);
    if ($til !== null && $til > $d && kv_mellom($d, $til) <= 366) $ut['til'] = $til;
    if (is_string($h['kl'] ?? null) && preg_match('/^([01]\d|2[0-3]):[0-5]\d$/D', $h['kl'])) {
        $ut['kl'] = $h['kl'];
        $ut['min'] = (int)(kv_tall($h['min'] ?? null, 5, 1440) ?? 60);
    }
    foreach (['b' => 400, 'sted' => 120] as $k => $maks) if (($x = kv_tekst($h[$k] ?? '', $maks)) !== '') $ut[$k] = $x;
    if (($x = kv_sti($h['l'] ?? '')) !== '') $ut['l'] = $x;
    if (!empty($h['v'])) $ut['v'] = 1;   // viktig
    return $ut;
}
function kv_les_vaer(mixed $v): ?array {
    if (!is_array($v)) return null;
    $maks = kv_tall($v['maks'] ?? null, -70, 60); $min = kv_tall($v['min'] ?? null, -70, 60); $kode = kv_tall($v['kode'] ?? null, 0, 99);
    if ($maks === null || $min === null || $kode === null) return null;
    return ['kode' => (int)$kode, 'maks' => $maks, 'min' => $min, 'ned' => kv_tall($v['ned'] ?? null, 0, 500) ?? 0.0,
        'sj' => kv_tall($v['sj'] ?? null, 0, 100), 'vind' => kv_tall($v['vind'] ?? null, 0, 100)];
}
function kv_les_dag(mixed $d): array {
    $ut = [];
    if (!is_array($d)) return $ut;
    if ($v = kv_les_vaer($d['v'] ?? null)) $ut['v'] = $v;
    $liste = function (string $k, int $antall, callable $les) use ($d, &$ut): void {
        if (!is_array($d[$k] ?? null) || !array_is_list($d[$k])) return;
        $l = array_values(array_filter(array_map($les, array_slice($d[$k], 0, $antall))));
        if ($l) $ut[$k] = $l;
    };
    // Forslag til middag når ingen er planlagt
    if (is_array($d['mf'] ?? null) && ($s = kv_tekst($d['mf']['s'] ?? '', 120)) !== '') $ut['mf'] = ['s' => $s, 'l' => kv_sti($d['mf']['l'] ?? '')];
    // Det som må tas opp av fryseren denne dagen: vare, til hvilken middag, og om det er usikkert om den ligger der.
    $liste('frys', 8, fn($x) => is_array($x) && ($s = kv_tekst($x['s'] ?? '', 80)) !== '' ? ['s' => $s, 'til' => kv_tekst($x['til'] ?? '', 120), 'u' => empty($x['u']) ? 0 : 1] : null);
    $liste('ut', 12, fn($x) => is_array($x) && ($s = kv_tekst($x['s'] ?? '', 80)) !== '' && ($dt = kv_dato($x['d'] ?? null)) !== null ? ['s' => $s, 'd' => $dt] : null);
    $liste('husk', 8, fn($x) => is_array($x) && ($s = kv_tekst($x['s'] ?? '', 160)) !== '' ? ['s' => $s, 'l' => kv_sti($x['l'] ?? '')] : null);
    return $ut;
}
function kv_les_feed(array $inn): ?array {
    if (!is_array($inn['hendelser'] ?? null) || !array_is_list($inn['hendelser']) || !is_array($inn['dager'] ?? null)) return null;
    $hendelser = []; $sett = [];
    foreach ($inn['hendelser'] as $r) {
        if (count($hendelser) >= KV_MAKS_HENDELSER) break;
        $h = kv_les_hendelse($r);
        if ($h === null || isset($sett[$h['id']])) continue;   // samme id to ganger ville gjort kalenderen ugyldig
        $sett[$h['id']] = true;
        $hendelser[] = $h;
    }
    $dager = [];
    foreach ($inn['dager'] as $d => $r) {
        if (count($dager) >= KV_MAKS_DAGER) break;
        if (($d = kv_dato((string)$d, -2, 60)) !== null && ($x = kv_les_dag($r))) $dager[$d] = $x;
    }
    $ut = ['barn' => kv_tekst($inn['barn'] ?? '', 40) ?: 'barnet', 'hendelser' => $hendelser, 'dager' => $dager];
    $lat = kv_tall($inn['sted']['lat'] ?? null, -90, 90); $lon = kv_tall($inn['sted']['lon'] ?? null, -180, 180);
    if ($lat !== null && $lon !== null) $ut['sted'] = ['lat' => round($lat, 2), 'lon' => round($lon, 2)];
    return $ut;
}
function kv_feed(int $bruker): ?array {
    $r = rad('SELECT * FROM kv_feed WHERE bruker_id = ?', [$bruker]);
    if (!$r) return null;
    $d = json_decode((string)$r['data'], true);
    return is_array($d) ? $d + ['laget' => (int)$r['laget'], 'endret' => (int)$r['endret'], 'sum' => (string)$r['sum']] : null;
}

// ---------- Fra siden ----------

function kv_status(array $b): never {
    $r = kv_rad((int)$b['id']);
    $f = $r ? rad('SELECT laget, endret FROM kv_feed WHERE bruker_id = ?', [$b['id']]) : null;
    kv_json([
        'ok' => true, 'innlogget' => true, 'bruker' => (int)$b['id'],
        'kalender' => [
            'paa' => (bool)($r['kal_paa'] ?? false), 'valg' => $r ? array_values(array_filter(explode(',', $r['kal_valg']))) : array_keys(KV_TYPER),
            'adresse' => $r && $r['kal_paa'] ? kv_kaladresse($r) : null, 'hentet' => (int)($r['kal_hentet'] ?? 0),
        ],
        'brev' => [
            'paa' => (bool)($r['brev_paa'] ?? false), 'bekreftet' => $r && hash_equals($r['brev_bekreftet'], kv_eposthash($r['epost'])),
            'time' => (int)($r['brev_time'] ?? 6), 'hverdag' => (bool)($r['brev_hverdag'] ?? false), 'uke' => (bool)($r['brev_uke'] ?? true),
            'sist' => $r['brev_sist'] ?? null, 'pause' => (bool)($r['brev_pause'] ?? false), 'neste' => $r && $r['brev_paa'] ? kv_neste($r) : null,
        ],
        'laget' => (int)($f['laget'] ?? 0), 'endret' => (int)($f['endret'] ?? 0),
    ]);
}

function kv_innst(array $b, array $inn): never {
    if (!bremse('kv-innst|' . $b['id'], 120, 3600)) kv_json(['ok' => false, 'feil' => 'Mange endringer på kort tid. Prøv igjen om litt.'], 429);
    $r = kv_rad((int)$b['id'], true);
    $k = is_array($inn['kalender'] ?? null) ? $inn['kalender'] : [];
    $v = is_array($inn['brev'] ?? null) ? $inn['brev'] : [];
    if (is_bool($k['paa'] ?? null)) $r['kal_paa'] = (int)$k['paa'];
    if (is_array($k['valg'] ?? null)) $r['kal_valg'] = implode(',', array_values(array_filter(array_keys(KV_TYPER), fn($t) => in_array($t, $k['valg'], true))));
    if (is_int($v['time'] ?? null) && $v['time'] >= 5 && $v['time'] <= 9) $r['brev_time'] = $v['time'];
    if (is_bool($v['hverdag'] ?? null)) $r['brev_hverdag'] = (int)$v['hverdag'];
    if (is_bool($v['uke'] ?? null)) $r['brev_uke'] = (int)$v['uke'];
    $sendBekreft = false;
    if (is_bool($v['paa'] ?? null)) {
        $sendBekreft = $v['paa'] && !hash_equals($r['brev_bekreftet'], kv_eposthash($r['epost'])) && (!$r['brev_paa'] || !empty($v['igjen']));
        $r['brev_paa'] = (int)$v['paa'];
        if ($v['paa']) $r['brev_pause'] = 0;
    }
    if ($sendBekreft) kv_send_bekreft($r);
    q('UPDATE kv_brukere SET kal_paa = ?, kal_valg = ?, brev_paa = ?, brev_time = ?, brev_hverdag = ?, brev_uke = ?, brev_pause = ? WHERE bruker_id = ?',
        [$r['kal_paa'], $r['kal_valg'], $r['brev_paa'], $r['brev_time'], $r['brev_hverdag'], $r['brev_uke'], $r['brev_pause'], $r['bruker_id']]);
    // Er alt slått av, er det ingen grunn til å ha dataene liggende.
    if (!$r['kal_paa'] && !$r['brev_paa']) q('DELETE FROM kv_feed WHERE bruker_id = ?', [$r['bruker_id']]);
    kv_status($b);
}

function kv_lagre_feed(array $b, array $inn): never {
    $r = kv_rad((int)$b['id']);
    if (!$r || (!$r['kal_paa'] && !$r['brev_paa'])) kv_json(['ok' => false, 'av' => true, 'feil' => 'Ingenting er slått på.'], 409);
    if (!bremse('kv-feed|' . $b['id'], 60, 3600)) kv_json(['ok' => false, 'feil' => 'Mange oppdateringer på kort tid. Prøv igjen om litt.', 'vent' => true], 429);
    $f = kv_les_feed($inn);
    if ($f === null) kv_json(['ok' => false, 'feil' => 'Dataene kunne ikke leses.'], 400);
    kv_skriv_feed((int)$b['id'], $f, kv_naa());
    if ($r['brev_pause']) q('UPDATE kv_brukere SET brev_pause = 0 WHERE bruker_id = ?', [$b['id']]);   // siden er i bruk igjen
    kv_json(['ok' => true, 'hendelser' => count($f['hendelser']), 'dager' => count($f['dager'])]);
}

// «endret» er når innholdet sist ble annerledes (DTSTAMP i kalenderen), «laget» når siden sist var åpen (morgenbrevet).
function kv_skriv_feed(int $bruker, array $f, int $laget): void {
    $data = json_encode($f, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($data === false) kv_json(['ok' => false, 'feil' => 'Dataene kunne ikke leses.'], 400);
    q('INSERT INTO kv_feed (bruker_id, data, sum, laget, endret) VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE endret = IF(sum = VALUES(sum), endret, VALUES(endret)), data = VALUES(data), sum = VALUES(sum), laget = VALUES(laget)',
        [$bruker, $data, hash('sha256', $data), $laget, kv_naa()]);
}

// Middagene er endret i Matplan, som ikke kjenner resten av planen: bytt ut bare dem. «laget» står, for oppgavene er like gamle.
function kv_lagre_middager(array $b, array $inn): never {
    $r = kv_rad((int)$b['id']);
    if (!$r || (!$r['kal_paa'] && !$r['brev_paa'])) kv_json(['ok' => false, 'av' => true, 'feil' => 'Ingenting er slått på.'], 409);
    if (!bremse('kv-feed|' . $b['id'], 60, 3600)) kv_json(['ok' => false, 'feil' => 'Mange oppdateringer på kort tid. Prøv igjen om litt.', 'vent' => true], 429);
    $ny = kv_les_feed($inn); $f = kv_feed((int)$b['id']);
    if ($ny === null) kv_json(['ok' => false, 'feil' => 'Dataene kunne ikke leses.'], 400);
    if (!$f) kv_json(['ok' => false, 'tom' => true, 'feil' => 'Planen er ikke sendt hit ennå.'], 409);
    $laget = $f['laget']; unset($f['laget'], $f['endret'], $f['sum']);
    $middag = fn($h) => $h['t'] === 'middag';
    $f['hendelser'] = array_merge(array_values(array_filter($ny['hendelser'], $middag)), array_values(array_filter($f['hendelser'], fn($h) => !$middag($h))));
    foreach ($f['dager'] as $d => $x) unset($f['dager'][$d]['frys'], $f['dager'][$d]['ut']);
    foreach ($ny['dager'] as $d => $x) foreach (['frys', 'ut'] as $k) if (isset($x[$k])) $f['dager'][$d][$k] = $x[$k];
    $f['dager'] = array_filter($f['dager']);
    kv_skriv_feed((int)$b['id'], $f, $laget);
    kv_json(['ok' => true]);
}

function kv_ny_adresse(array $b): never {
    if (!bremse('kv-ny|' . $b['id'], 10, 86400)) kv_json(['ok' => false, 'feil' => 'Du har laget mange nye adresser i dag. Prøv igjen i morgen.'], 429);
    $r = kv_rad((int)$b['id'], true);
    $salt = bin2hex(random_bytes(16));
    q('UPDATE kv_brukere SET kal_salt = ?, kal_hash = ?, kal_hentet = 0 WHERE bruker_id = ?', [$salt, hash('sha256', kv_nokkel('kal', (int)$b['id'], $salt)), $b['id']]);
    kv_status($b);
}

// Forhåndsvisning av neste brev, eller av ukebrevet neste søndag.
function kv_vis(array $b, array $inn): never {
    $r = kv_rad((int)$b['id'], true); $f = kv_feed((int)$b['id']);
    if (!$f) kv_json(['ok' => false, 'feil' => 'Planen er ikke sendt hit ennå. Prøv igjen om et øyeblikk.', 'tom' => true], 409);
    $uke = ($inn['type'] ?? '') === 'uke'; $idag = kv_idag();
    if ($uke) $d = kv_pluss($idag, (7 - kv_ukedag($idag)) % 7);
    else { $d = kv_pluss($idag, 1); while (kv_brevtype($r, $d) !== 'dag') $d = kv_pluss($d, 1); }   // hopper over helg og ukebrevet når de ikke gir vanlig brev
    $brev = kv_brev($r, $f, $d, $uke, 0);
    kv_json(['ok' => true, 'dato' => $d, 'emne' => $brev['emne'], 'html' => $brev['html'], 'tekst' => $brev['tekst']]);
}
function kv_prove(array $b, array $inn): never {
    $r = kv_rad((int)$b['id'], true); $f = kv_feed((int)$b['id']);
    if (!hash_equals($r['brev_bekreftet'], kv_eposthash($r['epost']))) kv_json(['ok' => false, 'bekreftet' => false, 'feil' => 'E-postadressen er ikke bekreftet ennå. Åpne e-posten fra oss og trykk «Bekreft» først.'], 403);
    if (!$f) kv_json(['ok' => false, 'feil' => 'Planen er ikke sendt hit ennå. Prøv igjen om et øyeblikk.', 'tom' => true], 409);
    if (!bremse('kv-prove|' . $b['id'], 6, 86400)) kv_json(['ok' => false, 'feil' => 'Det er sendt flere prøvebrev i dag. Prøv igjen i morgen.'], 429);
    $brev = kv_brev($r, $f, kv_idag(), ($inn['type'] ?? '') === 'uke', 0, '', true);
    if (!kv_epost($r['epost'], $brev['emne'], $brev['tekst'], $brev['html'], kv_brevlenke($r, 'avmeld'))) kv_json(['ok' => false, 'feil' => 'Klarte ikke å sende e-posten. Prøv igjen om litt.'], 502);
    kv_json(['ok' => true]);
}

// ---------- Kalenderen (.ics, RFC 5545) ----------

function kv_ics_tekst(string $s): string {
    return str_replace(['\\', ';', ',', "\n"], ['\\\\', '\\;', '\\,', '\\n'], $s);
}
// Linjer kan ha høyst 75 oktetter. Lengre linjer deles, aldri midt i et tegn (æ, ø, å og emojier er flere oktetter).
function kv_ics_linje(string $s): string {
    $ut = ''; $plass = 75;
    while (strlen($s) > $plass) {
        $del = mb_strcut($s, 0, $plass, 'UTF-8');
        $ut .= $del . "\r\n ";
        $s = substr($s, strlen($del));
        $plass = 74;   // mellomrommet først på linjen teller med
    }
    return $ut . $s . "\r\n";
}
function kv_ics(array $r, ?array $f): string {
    $valg = explode(',', $r['kal_valg']);
    $merke = substr(hemmelig('kv-uid|' . $r['bruker_id']), 0, 12);
    $utc = fn(int $ts) => gmdate('Ymd\THis\Z', $ts);
    $stempel = $utc($f['endret'] ?? (int)$r['opprettet']);
    $l = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//skuff.no//Livsplanleggeren//NO', 'CALSCALE:GREGORIAN',
        'X-WR-CALNAME:Livsplan', 'NAME:Livsplan', 'X-WR-TIMEZONE:' . KV_SONE, 'X-WR-CALDESC:' . kv_ics_tekst('Fra Livsplanleggeren på skuff.no. Oppdaterer seg selv.'),
        'X-APPLE-CALENDAR-COLOR:#7C5CD6', 'REFRESH-INTERVAL;VALUE=DURATION:PT1H', 'X-PUBLISHED-TTL:PT1H',
        'BEGIN:VTIMEZONE', 'TZID:' . KV_SONE,
        'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'TZNAME:CEST', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
        'BEGIN:STANDARD', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'TZNAME:CET', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
        'END:VTIMEZONE'];
    $dato = fn(string $d) => str_replace('-', '', $d);
    foreach ($f['hendelser'] ?? [] as $h) {
        if (!in_array($h['t'], $valg, true)) continue;
        $tittel = $h['t'] === 'frist' ? 'Frist: ' . $h['s'] : $h['s'];
        array_push($l, 'BEGIN:VEVENT', 'UID:' . $h['id'] . '.' . $merke . '@skuff.no', 'DTSTAMP:' . $stempel);
        if (isset($h['kl']) && !isset($h['til'])) {
            $start = new DateTimeImmutable($h['d'] . ' ' . $h['kl'], kv_sone());
            $slutt = kv_lokal($start->getTimestamp() + $h['min'] * 60);
            array_push($l, 'DTSTART;TZID=' . KV_SONE . ':' . $start->format('Ymd\THis'), 'DTEND;TZID=' . KV_SONE . ':' . $slutt->format('Ymd\THis'));
        } else {
            // Heldags: sluttdatoen er dagen etter den siste.
            array_push($l, 'DTSTART;VALUE=DATE:' . $dato($h['d']), 'DTEND;VALUE=DATE:' . $dato(kv_pluss($h['til'] ?? $h['d'], 1)), 'TRANSP:TRANSPARENT');
        }
        $l[] = 'SUMMARY:' . kv_ics_tekst(trim(KV_TYPER[$h['t']] . ' ' . $tittel));
        $tekst = ($h['b'] ?? '') . (isset($h['l']) ? (isset($h['b']) ? "\n\n" : '') . ($h['t'] === 'middag' ? 'Oppskriften: ' : '') . kv_side($h['l']) : '');
        if ($tekst !== '') $l[] = 'DESCRIPTION:' . kv_ics_tekst($tekst);
        if (isset($h['sted'])) $l[] = 'LOCATION:' . kv_ics_tekst($h['sted']);
        if (isset($h['l'])) $l[] = 'URL:' . kv_side($h['l']);
        $l[] = 'END:VEVENT';
    }
    $l[] = 'END:VCALENDAR';
    return implode('', array_map('kv_ics_linje', $l));
}
function kv_kalender(): never {
    // Noen kalendere henter først uten kryptering (webcal://). Send dem videre, så ikke selve kalenderen går åpent.
    if (!er_https() && str_starts_with((string)cfg('url'), 'https://')) {
        header('Location: https://' . parse_url((string)cfg('url'), PHP_URL_HOST) . ($_SERVER['REQUEST_URI'] ?? '/'), true, 301);
        exit;
    }
    $r = kv_fra_nokkel('kal');
    if (!$r || !$r['kal_paa']) { http_response_code(404); header('Content-Type: text/plain; charset=utf-8'); echo 'Finnes ikke.'; exit; }
    if ((int)$r['kal_hentet'] < kv_naa() - 300) q('UPDATE kv_brukere SET kal_hentet = ? WHERE bruker_id = ?', [kv_naa(), $r['bruker_id']]);
    $ics = kv_ics($r, kv_feed((int)$r['bruker_id']));
    $merke = sha1($ics);
    header('Cache-Control: private, no-cache');
    header('ETag: "' . $merke . '"');
    if (str_contains((string)($_SERVER['HTTP_IF_NONE_MATCH'] ?? ''), $merke)) { http_response_code(304); exit; }
    header('Content-Type: text/calendar; charset=utf-8');
    header('Content-Disposition: inline; filename="livsplan.ics"');
    echo $ics;
    exit;
}

// ---------- Været i brevet ----------

function kv_er_sno(int $k): bool { return ($k >= 71 && $k <= 77) || $k === 85 || $k === 86; }
// Samme ikoner, ord og «fint nok for ute» som i Livsplanleggeren (app.js).
function kv_vaerikon(int $k): string {
    return $k === 0 ? '☀️' : ($k <= 2 ? '🌤️' : ($k === 3 ? '☁️' : ($k === 45 || $k === 48 ? '🌫️' : ($k >= 51 && $k <= 57 ? '🌦️' : (kv_er_sno($k) ? '🌨️' : ($k >= 95 ? '⛈️' : '🌧️'))))));
}
function kv_vaerord(int $k): string {
    return $k === 0 ? 'sol' : ($k <= 2 ? 'lettskyet' : ($k === 3 ? 'overskyet' : ($k === 45 || $k === 48 ? 'tåke' : ($k >= 51 && $k <= 57 ? 'yr' : (kv_er_sno($k) ? 'snø' : ($k >= 95 ? 'torden' : 'regn'))))));
}
function kv_fint(array $v): bool {
    return $v['ned'] < 1 && ($v['sj'] === null || $v['sj'] < 50) && $v['maks'] >= 2 && ($v['vind'] === null || $v['vind'] < 12)
        && $v['kode'] < 95 && !kv_er_sno($v['kode']) && !in_array($v['kode'], [66, 67], true);
}
function kv_grad(float $t): string { $n = (int)round($t); return ($n < 0 ? '−' : '') . abs($n); }
function kv_grader(array $v): string { $a = kv_grad($v['min']); $b = kv_grad($v['maks']); return $a === $b ? $b . '°' : $a . ' til ' . $b . '°'; }

// Fersk værmelding når brevet sendes, så den ikke er fra i går kveld. Går det ikke, brukes den siden sendte sist.
function kv_fersk_vaer(array $sted): ?array {
    static $husket = [], $brukt = 0.0;
    $n = $sted['lat'] . ',' . $sted['lon'];
    if (array_key_exists($n, $husket)) return $husket[$n];
    $husket[$n] = null;
    if ($brukt > 40) return null;   // er tjenesten treg, skal ikke brevene vente på den
    $start = microtime(true);
    $sporring = 'latitude=' . $sted['lat'] . '&longitude=' . $sted['lon']
        . '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max'
        . '&wind_speed_unit=ms&timezone=Europe%2FOslo&forecast_days=9';
    $svar = null;
    try {
        if (cfg('vaer_url')) $svar = @file_get_contents(cfg('vaer_url') . '?' . $sporring, false, stream_context_create(['http' => ['timeout' => 5]])) ?: null;   // lokal test
        elseif (function_exists('curl_init')) {
            require_once __DIR__ . '/app/hent.php';
            $svar = trygg_hent('https://api.open-meteo.com/v1/forecast?' . $sporring, 200000)['body'] ?? null;
        }
    } catch (Throwable $e) { $svar = null; }
    $brukt += microtime(true) - $start;
    $d = is_string($svar) ? (json_decode($svar, true)['daily'] ?? null) : null;
    if (!is_array($d) || !is_array($d['time'] ?? null)) return null;
    $ut = [];
    foreach ($d['time'] as $i => $t) {
        $v = kv_les_vaer(['kode' => $d['weather_code'][$i] ?? null, 'maks' => $d['temperature_2m_max'][$i] ?? null, 'min' => $d['temperature_2m_min'][$i] ?? null,
            'ned' => $d['precipitation_sum'][$i] ?? null, 'sj' => $d['precipitation_probability_max'][$i] ?? null, 'vind' => $d['wind_speed_10m_max'][$i] ?? null]);
        if ($v && is_string($t)) $ut[$t] = $v;
    }
    return $husket[$n] = $ut ?: null;
}

// ---------- Innholdet i morgenbrevet ----------

// Hendelsene som gjelder en dag, delt etter type.
function kv_paa_dag(array $f, string $d): array {
    $ut = array_fill_keys(array_keys(KV_TYPER), []);
    foreach ($f['hendelser'] as $h) if ($h['d'] <= $d && ($h['til'] ?? $h['d']) >= $d) $ut[$h['t']][] = $h;
    usort($ut['avtale'], fn($a, $b) => ($a['kl'] ?? '00') <=> ($b['kl'] ?? '00'));
    return $ut;
}
function kv_avtaletekst(array $h): string { return (isset($h['kl']) && !isset($h['til']) ? 'kl. ' . kv_klokke($h['kl']) . ' ' : '') . $h['s']; }
function kv_vaerlinje(array $v, bool $grader = true): string {
    $s = kv_stor(kv_vaerord($v['kode'])) . ($grader ? ', ' . kv_grader($v) : '') . '.';
    if ($v['ned'] >= 0.5) $s .= ' ' . number_format($v['ned'], 1, ',', '') . ' mm nedbør.';
    if ($v['vind'] !== null && $v['vind'] >= 8) $s .= ' Vind ' . (int)round($v['vind']) . ' m/s.';
    return $s;
}
// Hvem som er hjemme. Sier ingenting for den som ikke bruker kalenderen til det.
function kv_hvem(array $f, string $d): string {
    $Navn = kv_stor($f['barn']);
    $g = kv_paa_dag($f, kv_pluss($d, -1)); $a = kv_paa_dag($f, $d); $m = kv_paa_dag($f, kv_pluss($d, 1));
    $bruker = (bool)array_filter($f['hendelser'], fn($h) => $h['t'] === 'barn');
    $ut = [];
    if ($a['reise']) $ut[] = 'Du er borte' . (kv_erreise($a['reise'][0]) ? ': ' . $a['reise'][0]['s'] : '') . '.';
    if ($a['barn']) $ut[] = $Navn . ($g['barn'] ? ' er hos deg i dag' : ' kommer i dag') . ($m['barn'] ? '.' : ', og drar i morgen.');
    elseif (!$a['reise'] && $bruker) $ut[] = 'En dag for deg selv.' . ($m['barn'] ? ' ' . $Navn . ' kommer i morgen.' : '');
    elseif ($m['barn']) $ut[] = $Navn . ' kommer i morgen.';
    if (!$a['reise'] && $m['reise']) $ut[] = kv_erreise($m['reise'][0]) ? 'I morgen reiser du: ' . $m['reise'][0]['s'] . '.' : 'I morgen er du borte.';
    return implode(' ', $ut);
}
function kv_erreise(array $h): bool { return mb_strtolower($h['s']) !== 'borte'; }

function kv_brev(array $r, array $f, string $d, bool $uke, int $alder, string $melding = '', bool $prove = false): array {
    $fersk = $alder <= KV_FERSK_DAGER;
    $a = kv_paa_dag($f, $d); $x = $f['dager'][$d] ?? [];
    $imorgen = kv_pluss($d, 1); $m = kv_paa_dag($f, $imorgen); $y = $f['dager'][$imorgen] ?? [];
    $borte = (bool)$a['reise'];
    $S = [];   // seksjoner: [ikon, tittel, [[tekst, liten tekst, lenke, lenketekst], …]]

    $rader = [];
    foreach ($a['bursdag'] as $h) $rader[] = ['🎂 ' . $h['s'] . ' har bursdag i dag!', '', '', ''];
    foreach ($a['frist'] as $h) $rader[] = ['⏰ Frist i dag: ' . $h['s'], '', '', ''];
    foreach ($m['frist'] as $h) $rader[] = ['⏰ Frist i morgen: ' . $h['s'], '', '', ''];
    if ($fersk) foreach ($x['husk'] ?? [] as $h) $rader[] = [$h['s'], '', $h['l'], 'Åpne'];
    if ($rader) $S[] = ['🔔', 'Husk', $rader];

    if ($a['avtale']) $S[] = ['📅', 'Avtaler', array_map(fn($h) => [kv_stor(kv_avtaletekst($h)), $h['sted'] ?? '', '', ''], $a['avtale'])];
    if ($fersk && !$borte && $a['oppgave']) $S[] = ['✅', count($a['oppgave']) === 1 ? 'Dagens oppgave' : 'Dagens oppgaver', array_map(fn($h) => [$h['s'], $h['b'] ?? '', '', ''], $a['oppgave'])];
    if (!$borte && $a['middag']) $S[] = ['🍽️', 'Middag', array_map(fn($h) => [$h['s'], '', $h['l'] ?? '', 'Se oppskriften'], array_slice($a['middag'], 0, 1))];
    elseif (!$borte && $fersk && isset($x['mf'])) $S[] = ['🍽️', 'Middag', [['Ingen middag er planlagt.', 'Forslag: ' . $x['mf']['s'], $x['mf']['l'], 'Se oppskriften']]];
    if (!empty($x['frys'])) $S[] = ['🧊', 'Ta opp av fryseren', array_map(fn($h) => [
        $h['u'] ? 'Ligger det ' . mb_strtolower(mb_substr($h['s'], 0, 1)) . mb_substr($h['s'], 1) . ' i fryseren? Ta det opp i dag.' : $h['s'], $h['til'] !== '' ? 'Til ' . $h['til'] : '', '', ''], $x['frys'])];
    if ($fersk && !empty($x['ut'])) $S[] = ['🥛', 'Bør brukes snart', array_map(fn($h) => [$h['s'], $h['d'] < $d ? 'gikk ut ' . kv_naar($h['d'], $d) : 'går ut ' . kv_naar($h['d'], $d), '', ''], $x['ut'])];

    if ($uke) {
        $S = array_merge($S, kv_ukedel($f, $d, $fersk));
    } else {
        $linjer = [];
        if (!empty($y['v'])) $linjer[] = kv_vaerikon($y['v']['kode']) . ' ' . kv_stor(kv_vaerord($y['v']['kode'])) . ', ' . kv_grader($y['v']);
        if ($m['reise']) $linjer[] = '🧳 ' . (kv_erreise($m['reise'][0]) ? $m['reise'][0]['s'] : 'Du er borte');
        if ($m['barn']) $linjer[] = '👧 ' . kv_stor($f['barn']);
        foreach ($m['bursdag'] as $h) $linjer[] = '🎂 ' . $h['s'];
        foreach ($m['avtale'] as $h) $linjer[] = '📅 ' . kv_stor(kv_avtaletekst($h));
        if ($fersk && !$m['reise']) foreach ($m['oppgave'] as $h) $linjer[] = '✅ ' . $h['s'];
        if (!$m['reise'] && $m['middag']) $linjer[] = '🍽️ ' . $m['middag'][0]['s'];
        $S[] = ['🌙', 'I morgen, ' . KV_UKEDAG[kv_ukedag($imorgen)], $linjer ? array_map(fn($t) => [$t, '', '', ''], $linjer) : [['Ingenting spesielt ennå.', '', '', '']]];
    }

    if (!$fersk && $melding === '') $melding = 'Livsplanleggeren ble sist åpnet ' . kv_naar(kv_lokal($f['laget'])->format('Y-m-d'), $d)
        . '. Avtaler, bursdager og faste dager er med, men oppgavene og varene i kjøleskapet er utelatt, for de kan ha endret seg siden.';
    $v = $x['v'] ?? null;
    return kv_lag_brev($r, [
        'dato' => $d, 'uke' => $uke, 'melding' => $melding, 'prove' => $prove, 'vaer' => $v, 'hvem' => kv_hvem($f, $d), 'seksjoner' => $S,
        'fint' => $v && $fersk && !$borte && kv_fint($v), 'laget' => $f['laget'],
        'kort' => implode('. ', array_filter([
            $v ? kv_grader($v) . ' og ' . kv_vaerord($v['kode']) : '',
            $a['avtale'] ? kv_stor(kv_avtaletekst($a['avtale'][0])) . (count($a['avtale']) > 1 ? ' og ' . (count($a['avtale']) - 1) . ' til' : '') : '',
            !$borte && $a['middag'] ? 'Middag: ' . $a['middag'][0]['s'] : '',
        ])),
    ]);
}

// Uken som kommer, i ukebrevet på søndag.
function kv_ukedel(array $f, string $d, bool $fersk): array {
    $man = kv_pluss($d, 8 - kv_ukedag($d)); $S = []; $rader = []; $middager = 0; $antOppg = 0;
    for ($i = 0; $i < 7; $i++) {
        $dag = kv_pluss($man, $i); $a = kv_paa_dag($f, $dag); $v = $f['dager'][$dag]['v'] ?? null; $u = [];
        if ($a['reise']) $u[] = '🧳 ' . (kv_erreise($a['reise'][0]) ? $a['reise'][0]['s'] : 'Borte');
        if ($a['barn']) $u[] = '👧 ' . kv_stor($f['barn']);
        foreach ($a['bursdag'] as $h) $u[] = '🎂 ' . $h['s'];
        foreach ($a['avtale'] as $h) $u[] = '📅 ' . kv_stor(kv_avtaletekst($h));
        foreach ($a['frist'] as $h) $u[] = '⏰ ' . $h['s'];
        if ($a['middag'] && !$a['reise']) { $u[] = '🍽️ ' . $a['middag'][0]['s']; $middager++; }
        $antOppg += count($a['oppgave']);
        $rader[] = [kv_stor(KV_UKEDAG[kv_ukedag($dag)]) . ' ' . kv_datotekst($dag) . ($v ? ' ' . kv_vaerikon($v['kode']) . ' ' . kv_grad($v['maks']) . '°' : ''),
            $u ? implode(' · ', $u) : 'Ingenting planlagt', '', ''];
    }
    $nr = (int)(new DateTimeImmutable($man . ' 12:00', new DateTimeZone('UTC')))->format('W');
    $S[] = ['🗓️', "Uken som kommer (uke $nr)", $rader];
    $plan = [];
    if ($fersk && $antOppg) $plan[] = [$antOppg === 1 ? 'Én oppgave er lagt på uken.' : $antOppg . ' oppgaver er lagt på uken.', '', '/livsplanleggeren/#uke', 'Se planen'];
    if ($fersk && !$middager) $plan[] = ['Matplanen for uken er ikke laget ennå.', '', '/matplan/?uke=' . $man, 'Lag matplanen'];
    if ($plan) $S[] = ['🧭', 'Før uken begynner', $plan];
    $bd = array_values(array_filter($f['hendelser'], fn($h) => $h['t'] === 'bursdag' && $h['d'] > kv_pluss($man, 6) && $h['d'] <= kv_pluss($man, 27)));
    usort($bd, fn($a, $b) => $a['d'] <=> $b['d']);
    if ($bd) $S[] = ['🎂', 'Bursdager ukene etter', array_map(fn($h) => [$h['s'], kv_stor(KV_UKEDAG[kv_ukedag($h['d'])]) . ' ' . kv_datotekst($h['d']), '', ''], array_slice($bd, 0, 8))];
    return $S;
}

// Samme innhold som ren tekst og som HTML. Alt fra brukeren går gjennom e() i HTML-en.
function kv_lag_brev(array $r, array $i): array {
    $d = $i['dato']; $dag = KV_UKEDAG[kv_ukedag($d)]; $navn = kv_tekst($r['fornavn'] ?? '', 40);
    $emne = ($i['prove'] ? 'Prøve: ' : '') . ($i['uke'] ? 'Ukebrevet, ' : 'God morgen! ') . ($i['uke'] ? $dag : kv_stor($dag)) . ' ' . kv_datotekst($d);
    $hilsen = 'God morgen' . ($navn !== '' ? ', ' . $navn : '') . '!';
    $oppdatert = 'Planen ble sist oppdatert ' . kv_naar(kv_lokal($i['laget'])->format('Y-m-d'), kv_idag()) . ' kl. ' . kv_lokal($i['laget'])->format('H.i') . '.';
    $stopp = kv_brevlenke($r, 'avmeld'); $innst = kv_side('/livsplanleggeren/#innst');

    $t = $hilsen . "\n" . kv_stor($dag) . ' ' . kv_datotekst($d) . "\n";
    if ($i['melding'] !== '') $t .= "\n" . $i['melding'] . "\n";
    if ($i['vaer']) $t .= "\n" . kv_vaerikon($i['vaer']['kode']) . ' ' . kv_vaerlinje($i['vaer']) . ($i['fint'] ? ' Fint vær for uteoppgaver.' : '') . "\n";
    if ($i['hvem'] !== '') $t .= ($i['vaer'] ? '' : "\n") . $i['hvem'] . "\n";
    foreach ($i['seksjoner'] as [$ikon, $tittel, $rader]) {
        $t .= "\n" . mb_strtoupper($tittel) . "\n";
        foreach ($rader as [$s, $u, $l, $lt]) $t .= '- ' . $s . ($u !== '' ? ' (' . $u . ')' : '') . ($l !== '' ? "\n  " . $lt . ': ' . kv_side($l) : '') . "\n";
    }
    $t .= "\nÅpne Livsplanleggeren: " . kv_side() . "\n\n–\n" . $oppdatert . "\nEndre klokkeslett og innhold: " . $innst . "\nStopp morgenbrevet: " . $stopp . "\n";

    $rad = function (array $x, bool $siste): string {
        [$s, $u, $l, $lt] = $x;
        return '<div class="linje" style="padding:9px 0;' . ($siste ? '' : 'border-bottom:1px solid #ece6de;') . '"><div class="tekst" style="color:#1d1b19;font-size:16px;line-height:1.4">' . e($s) . '</div>'
            . ($u !== '' ? '<div class="svak" style="color:#75695f;font-size:14px;line-height:1.4">' . e($u) . '</div>' : '')
            . ($l !== '' ? '<div style="padding-top:4px"><a class="lenke" href="' . e(kv_side($l)) . '" style="color:#a94f1d;font-size:15px;font-weight:600">' . e($lt) . '</a></div>' : '') . '</div>';
    };
    $kort = fn(string $inn) => '<div class="kort" style="background:#ffffff;border-radius:16px;padding:14px 18px;margin:0 0 12px">' . $inn . '</div>';
    $h = '';
    if ($i['melding'] !== '') $h .= '<div class="varsel" style="background:#fbeed5;border-radius:16px;padding:12px 18px;margin:0 0 12px;color:#6b4600;font-size:15px;line-height:1.45">' . e($i['melding']) . '</div>';
    if ($i['vaer'] || $i['hvem'] !== '') {
        $h .= $kort(($i['vaer'] ? '<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="font-size:40px;line-height:1;padding-right:14px">' . kv_vaerikon($i['vaer']['kode']) . '</td>'
            . '<td class="tekst" style="color:#1d1b19"><div style="font-size:22px;font-weight:700;line-height:1.2">' . e(kv_grader($i['vaer'])) . '</div>'
            . '<div class="svak" style="color:#75695f;font-size:15px;line-height:1.4">' . e(kv_vaerlinje($i['vaer'], false) . ($i['fint'] ? ' Fint vær for uteoppgaver.' : '')) . '</div></td></tr></table>' : '')
            . ($i['hvem'] !== '' ? '<div class="tekst" style="color:#1d1b19;font-size:16px;line-height:1.45;' . ($i['vaer'] ? 'padding-top:10px' : '') . '">' . e($i['hvem']) . '</div>' : ''));
    }
    foreach ($i['seksjoner'] as [$ikon, $tittel, $rader]) {
        $inn = '<div class="tekst" style="color:#1d1b19;font-size:15px;font-weight:700;padding-bottom:2px">' . $ikon . '&nbsp; ' . e($tittel) . '</div>';
        foreach ($rader as $n => $x) $inn .= $rad($x, $n === count($rader) - 1);
        $h .= $kort($inn);
    }
    $html = '<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>' . e($emne) . '</title><style>'
        . ':root{color-scheme:light dark;supported-color-schemes:light dark}body{margin:0;padding:0}'
        . '@media (prefers-color-scheme:dark){.bg{background:#1a1430!important}.kort{background:#2a2046!important}.tekst{color:#f3eeff!important}.svak{color:#b9add6!important}'
        . '.linje{border-color:#40345f!important}.lenke{color:#c9b6ff!important}.varsel{background:#3a2f1c!important;color:#ffd9a3!important}.knapp{background:#c9b6ff!important;color:#24163f!important}}'
        . '</style></head><body class="bg" style="margin:0;padding:0;background:#f3f0eb;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif">'
        . '<div style="display:none;max-height:0;overflow:hidden;opacity:0">' . e($i['kort']) . '</div>'
        . '<table role="presentation" class="bg" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f3f0eb"><tr><td align="center" style="padding:24px 12px 32px">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px"><tr><td align="left">'
        . '<div class="svak" style="color:#75695f;font-size:15px;padding:0 6px">' . e($hilsen) . '</div>'
        . '<div class="tekst" style="color:#1d1b19;font-size:30px;font-weight:800;letter-spacing:-.02em;line-height:1.15;padding:2px 6px 16px">' . e(kv_stor($dag)) . ' ' . e(kv_datotekst($d)) . '</div>'
        . $h
        . '<div style="padding:8px 0 20px"><a class="knapp" href="' . e(kv_side()) . '" style="display:block;text-align:center;background:#1d1b19;color:#ffffff;text-decoration:none;font-size:16px;font-weight:700;padding:14px 18px;border-radius:14px">Åpne Livsplanleggeren</a></div>'
        . '<div class="svak" style="color:#75695f;font-size:13px;line-height:1.5;padding:0 6px">' . e($oppdatert) . '<br>'
        . '<a class="svak" href="' . e($innst) . '" style="color:#75695f">Endre klokkeslett og innhold</a> · <a class="svak" href="' . e($stopp) . '" style="color:#75695f">Stopp morgenbrevet</a></div>'
        . '</td></tr></table></td></tr></table></body></html>';
    return ['emne' => $emne, 'tekst' => $t, 'html' => $html];
}

// ---------- E-post ----------

// Ren tekst og HTML i samme e-post. Innholdet kodes som base64, så lange linjer og rare tegn aldri kan ødelegge noe.
function kv_epost(string $til, string $emne, string $tekst, ?string $html, string $stopp): bool {
    if (!filter_var($til, FILTER_VALIDATE_EMAIL) || preg_match('/[\x00-\x1f\x7f]/', $til . $emne . $stopp)) return false;
    $fra = (string)cfg('epost_fra');
    $del = fn(string $s) => rtrim(chunk_split(base64_encode($s), 76, "\n"));
    $hoder = ['From: ' . mb_encode_mimeheader('Livsplanleggeren', 'UTF-8') . " <$fra>", 'MIME-Version: 1.0', 'Auto-Submitted: auto-generated'];
    if ($stopp !== '') array_push($hoder, 'List-Unsubscribe: <' . $stopp . '>', 'List-Unsubscribe-Post: List-Unsubscribe=One-Click');
    if ($html === null) {
        array_push($hoder, 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64');
        $kropp = $del($tekst) . "\n";
    } else {
        $g = '=_kv_' . bin2hex(random_bytes(12));
        $hoder[] = 'Content-Type: multipart/alternative; boundary="' . $g . '"';
        $kropp = '';
        foreach (['text/plain' => $tekst, 'text/html' => $html] as $type => $s) {
            $kropp .= "--$g\nContent-Type: $type; charset=UTF-8\nContent-Transfer-Encoding: base64\n\n" . $del($s) . "\n\n";
        }
        $kropp .= "--$g--\n";
    }
    $emne = mb_encode_mimeheader($emne, 'UTF-8');
    if (cfg('epost_logg')) return file_put_contents(cfg('epost_logg'), "To: $til\nSubject: " . str_replace("\r\n", "\n", $emne) . "\n" . implode("\n", $hoder) . "\n\n" . $kropp . "\n-----\n", FILE_APPEND | LOCK_EX) !== false;
    return @mail($til, $emne, $kropp, implode("\r\n", $hoder), '-f' . $fra);
}

function kv_send_bekreft(array $r): void {
    if (!bremse('kv-bekreft|' . $r['epost'], 5, 86400) || !bremse('kv-bekreft-ip|' . ip_hash(), 15, 86400)) {
        kv_json(['ok' => false, 'feil' => 'Det er sendt flere bekreftelser i dag. Se i innboksen (og søppelposten), eller prøv igjen i morgen.'], 429);
    }
    $ok = kv_epost($r['epost'], 'Bekreft morgenbrevet fra Livsplanleggeren',
        "Hei!\n\nNoen, forhåpentlig du, har slått på morgenbrevet i Livsplanleggeren på skuff.no.\n\n"
        . "Åpne denne siden og trykk «Bekreft»:\n" . kv_brevlenke($r, 'bekreft') . "\n\n"
        . "Var det ikke deg, trenger du ikke å gjøre noe. Da sendes det ingen brev.\n\n–\nLivsplanleggeren på skuff.no\n", null, '');
    if (!$ok) kv_json(['ok' => false, 'feil' => 'Klarte ikke å sende e-posten. Prøv igjen om litt.'], 502);
}

// ---------- Utsending, startet av GitHub ----------

// Hva slags brev denne dagen: «dag», «uke» eller ingenting.
function kv_brevtype(array $r, string $d): ?string {
    $u = kv_ukedag($d);
    if ($u === 7 && $r['brev_uke']) return 'uke';
    return $u >= 6 && $r['brev_hverdag'] ? null : 'dag';
}
function kv_neste(array $r): ?string {
    $idag = kv_idag(); $time = (int)kv_lokal(kv_naa())->format('G');
    for ($i = 0; $i < 8; $i++) {
        $d = kv_pluss($idag, $i);
        if (!kv_brevtype($r, $d) || ($i === 0 && ($r['brev_sist'] === $idag || $time >= KV_SISTE_KJORING))) continue;
        return $d;
    }
    return null;
}
// Er klokka blitt så mye som brukeren har valgt? Regnes i norsk tid, så sommer- og vintertid går av seg selv.
function kv_er_tid(array $r, int $naa): bool {
    $l = kv_lokal($naa); $min = (int)$l->format('G') * 60 + (int)$l->format('i');
    return $min >= (int)$r['brev_time'] * 60 - KV_TIDLIG_MIN && $min < KV_SENEST * 60;
}

function kv_send(): never {
    $inn = json_decode((string)file_get_contents('php://input', false, null, 0, 4000), true);
    if (!is_array($inn) || !is_string($inn['nokkel'] ?? null) || !hash_equals((string)cfg('db_pass'), $inn['nokkel'])) {
        sleep(2);
        kv_json(['ok' => false, 'feil' => 'Feil nøkkel.'], 403);
    }
    @set_time_limit(240);
    ignore_user_abort(true);
    // Rydd etter brukere som er slettet, og data ingen har rørt på et halvt år.
    q('DELETE FROM kv_brukere WHERE bruker_id NOT IN (SELECT id FROM ol_brukere)');
    q('DELETE FROM kv_feed WHERE laget < ? OR bruker_id NOT IN (SELECT bruker_id FROM kv_brukere)', [kv_naa() - 183 * 86400]);

    $naa = kv_naa(); $idag = kv_idag();
    $ant = ['paa' => 0, 'venter' => 0, 'sendt' => 0, 'pause' => 0, 'feilet' => 0];
    $rader = q('SELECT v.*, b.fornavn, b.epost FROM kv_brukere v JOIN ol_brukere b ON b.id = v.bruker_id WHERE v.brev_paa = 1 ORDER BY v.bruker_id')->fetchAll();
    foreach ($rader as $r) {
        if ($ant['sendt'] >= KV_MAKS_BREV) break;
        if (!hash_equals($r['brev_bekreftet'], kv_eposthash($r['epost'])) || $r['brev_pause']) continue;
        $ant['paa']++;
        $type = kv_brevtype($r, $idag);
        if (!$type || ($r['brev_sist'] !== null && $r['brev_sist'] >= $idag)) continue;
        if (!kv_er_tid($r, $naa)) { $ant['venter']++; continue; }
        try {
            $f = kv_feed((int)$r['bruker_id']);
            if (!$f) continue;
            // Dagen merkes før brevet lages og sendes, i én spørring: kommer to kjøringer samtidig, får bare den ene lov.
            if (q('UPDATE kv_brukere SET brev_sist = ? WHERE bruker_id = ? AND (brev_sist IS NULL OR brev_sist < ?)', [$idag, $r['bruker_id'], $idag])->rowCount() !== 1) continue;
            $alder = max(0, kv_mellom(kv_lokal($f['laget'])->format('Y-m-d'), $idag));
            $slutt = $alder >= KV_PAUSE_DAGER;
            if ($slutt) {
                $brev = kv_lag_brev($r, ['dato' => $idag, 'uke' => false, 'prove' => false, 'vaer' => null, 'hvem' => '', 'fint' => false, 'laget' => $f['laget'], 'seksjoner' => [], 'kort' => 'Morgenbrevet tar pause.',
                    'melding' => 'Du har ikke åpnet Livsplanleggeren på ' . $alder . ' dager, så planen er for gammel til å sende. Morgenbrevet tar pause nå, og begynner igjen av seg selv når du åpner Livsplanleggeren.']);
                $brev['emne'] = 'Morgenbrevet tar pause';
            } else {
                // Været fra siden er fra sist den var åpen. Hent nytt, og bruk det gamle bare når det er fra i dag eller i går.
                $vaer = isset($f['sted']) ? kv_fersk_vaer($f['sted']) : null;
                foreach (array_keys($f['dager']) as $k) if ($vaer || $alder > 1) unset($f['dager'][$k]['v']);
                foreach ($vaer ?? [] as $k => $v) $f['dager'][$k]['v'] = $v;
                $brev = kv_brev($r, $f, $idag, $type === 'uke', $alder);
            }
            if (!kv_epost($r['epost'], $brev['emne'], $brev['tekst'], $brev['html'], kv_brevlenke($r, 'avmeld'))) {
                // Ikke tatt imot av e-posttjeneren: fjern merket, så neste kjøring prøver igjen.
                q('UPDATE kv_brukere SET brev_sist = ? WHERE bruker_id = ?', [$r['brev_sist'], $r['bruker_id']]);
                $ant['feilet']++;
                continue;
            }
            if ($slutt) { q('UPDATE kv_brukere SET brev_pause = 1 WHERE bruker_id = ?', [$r['bruker_id']]); $ant['pause']++; }
            $ant['sendt']++;
        } catch (Throwable $e) {
            error_log('kalender, brev: ' . get_class($e) . ' linje ' . $e->getLine());   // én feil skal ikke stoppe brevene til de andre
            $ant['feilet']++;
        }
    }
    // Svaret havner i en åpen logg på GitHub, så det inneholder bare antall.
    kv_json(['ok' => true, 'klokka' => kv_lokal($naa)->format('H:i')] + $ant);
}

// ---------- Sidene mottakeren kommer til fra e-posten ----------

// Er lenken laget for adressen kontoen har nå?
function kv_gjelder_epost(array $r): bool { return hash_equals($r['brev_hash'], hash('sha256', kv_brevnokkel((int)$r['bruker_id'], $r['brev_salt'], $r['epost']))); }

function kv_minside(string $gjor): never {
    $r = kv_fra_nokkel('brev');
    if ($r && $gjor === 'bekreft' && !kv_gjelder_epost($r)) $r = null;
    $melding = '';
    if ($r && er_post()) {
        if ($gjor === 'bekreft') {
            q('UPDATE kv_brukere SET brev_bekreftet = ?, brev_paa = 1, brev_pause = 0 WHERE bruker_id = ?', [kv_eposthash($r['epost']), $r['bruker_id']]);
            $r = kv_rad((int)$r['bruker_id']);
            $neste = kv_neste($r);
            $melding = 'Takk! Morgenbrevet er på. Det første kommer ' . ($neste ? kv_naar($neste, kv_idag()) : 'snart') . ', omtrent kl. ' . $r['brev_time'] . '.';
        } else {
            // Også ett-trykks avmelding fra e-postprogrammet (List-Unsubscribe-Post) kommer hit.
            q('UPDATE kv_brukere SET brev_paa = 0 WHERE bruker_id = ?', [$r['bruker_id']]);
            if (!$r['kal_paa']) q('DELETE FROM kv_feed WHERE bruker_id = ?', [$r['bruker_id']]);
            $r['brev_paa'] = 0;
            $melding = 'Morgenbrevet er stoppet. Du får ingen flere. Vil du ha det igjen, slår du det på under Innstillinger i Livsplanleggeren.';
        }
    }
    header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
    header('Content-Type: text/html; charset=utf-8');
    if (!$r) http_response_code(404);
    echo '<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="robots" content="noindex"><meta name="color-scheme" content="light dark"><title>Morgenbrevet</title><style>'
        . ':root{--bg:#f3f0eb;--fg:#1d1b19;--muted:#75695f;--line:#e2d9cd;--card:#fff;--accent:#1d1b19;--paa:#fff}'
        . '@media (prefers-color-scheme:dark){:root{--bg:#1a1430;--fg:#f3eeff;--muted:#b9add6;--line:#40345f;--card:#2a2046;--accent:#c9b6ff;--paa:#24163f}}'
        . 'body{margin:0;background:var(--bg);color:var(--fg);font:17px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}'
        . 'main{max-width:34rem;margin:0 auto;padding:1.5rem 1.2rem 3rem}h1{font-size:1.8rem;margin:.6rem 0}a{color:inherit}.kort{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:1rem 1.2rem}'
        . 'button{font:inherit;font-weight:700;width:100%;min-height:50px;border:0;background:var(--accent);color:var(--paa);border-radius:14px;padding:.7rem 1.2rem;cursor:pointer}small{color:var(--muted)}'
        . '</style></head><body><main><p><a href="' . e(kv_side()) . '">← Livsplanleggeren</a></p><h1>☀️ Morgenbrevet</h1><div class="kort">';
    if (!$r) echo '<p>Lenken virker ikke lenger. Du styrer morgenbrevet under <a href="' . e(kv_side('/livsplanleggeren/#innst')) . '">Innstillinger i Livsplanleggeren</a>.</p>';
    elseif ($melding !== '') echo '<p role="status">' . e($melding) . '</p>';
    elseif ($gjor === 'bekreft' && hash_equals($r['brev_bekreftet'], kv_eposthash($r['epost'])) && $r['brev_paa']) echo '<p>Morgenbrevet er allerede bekreftet og slått på.</p>';
    elseif ($gjor === 'bekreft') echo '<p>Vil du ha en e-post om morgenen med dagen i dag: været, avtalene, oppgavene og middagen?</p><form method="post"><button>Bekreft</button></form><p><small>Var det ikke du som ba om dette, kan du lukke siden. Da sendes det ingenting.</small></p>';
    elseif (!$r['brev_paa']) echo '<p>Morgenbrevet er stoppet. Du får ingen.</p>';
    else echo '<p>Vil du slutte å få morgenbrevet?</p><form method="post"><button>Stopp morgenbrevet</button></form><p><small>Kalenderen på telefonen fortsetter som før.</small></p>';
    echo '</div></main></body></html>';
    exit;
}

// ---------- Fordeling ----------

try {
    $gjor = is_string($_GET['gjor'] ?? null) ? $_GET['gjor'] : '';
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
        kv_cors(true);
        header('Access-Control-Allow-Methods: GET, POST');
        header('Access-Control-Allow-Headers: Content-Type');
        header('Access-Control-Max-Age: 86400');
        http_response_code(204);
        exit;
    }
    kv_tabeller();
    if ($gjor === 'send' && er_post()) kv_send();
    if ($gjor === 'bekreft' || $gjor === 'avmeld') kv_minside($gjor);
    if ($gjor === 'status') {
        kv_cors(false);
        start_okt();
        $b = bruker();
        session_write_close();
        if (!$b) kv_json(['ok' => true, 'innlogget' => false]);
        kv_status($b);
    }
    if (er_post() && in_array($gjor, ['innst', 'feed', 'middager', 'nyadresse', 'vis', 'prove'], true)) {
        kv_cors(true);
        $inn = kv_inn($gjor === 'feed' || $gjor === 'middager' ? KV_MAKS_BYTE : 4000);
        $b = kv_bruker();
        if ($gjor === 'innst') kv_innst($b, $inn);
        if ($gjor === 'feed') kv_lagre_feed($b, $inn);
        if ($gjor === 'middager') kv_lagre_middager($b, $inn);
        if ($gjor === 'nyadresse') kv_ny_adresse($b);
        if ($gjor === 'vis') kv_vis($b, $inn);
        kv_prove($b, $inn);
    }
    if (isset($_GET['k'])) kv_kalender();
    http_response_code(404);
    echo 'Finnes ikke.';
} catch (Throwable $e) {
    error_log('kalender: ' . $e->getMessage());
    kv_json(['ok' => false, 'feil' => 'Noe gikk galt på serveren. Prøv igjen om litt.'], 500);
}
