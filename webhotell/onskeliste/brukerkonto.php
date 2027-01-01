<?php
// Den felles kontoen for skuff.no: innlogging, hvem som slipper inn hvor, resultatene, og siden til admin (skuff.no/konto/).
// Funksjonene ligger i app/konto.php. (Heter ikke konto.php, for /konto/ er en side på ønskelisten.) Klienten er /konto.js, som pinmur.js laster på alle sidene.
//
//   GET  ?gjor=hvem                   hvem er dette, og hva slipper de inn på?
//   POST ?gjor=inn | ny | ut | be       innlogging, ny bruker, logg ut, be om tilgang (JSON)
//   POST ?gjor=resultat                { resultater: [...] } fra ferdige spill. Sendes som text/plain når siden lukkes.
//   GET  ?gjor=min                      kontoen til den som spør: tilgang, resultater og hva som er lagret
//   GET  ?gjor=profiler                 profilene til den voksne. POST profil (ny eller endret) og slettprofil.
//   POST ?gjor=eier                     sender eieren lenken som gir adminrettigheter
//   Bare admin: GET brukere. POST bruker, lagbruker, nyttpassord, innstilling.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

function cors(bool $kreves): void {
    $opphav = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
    if (in_array($opphav, array_merge(['https://skuff.no', 'https://www.skuff.no'], array_filter([(string)cfg('varsel_opphav')])), true)) {
        header('Access-Control-Allow-Origin: ' . $opphav); header('Access-Control-Allow-Credentials: true'); header('Vary: Origin');
    } elseif ($opphav !== '' || $kreves) json_ut(['ok' => false, 'feil' => 'Bare sidene på skuff.no kan bruke denne.'], 403);
}
function nei(string $feil, int $status = 400, array $mer = []): never { json_ut(['ok' => false, 'feil' => $feil] + $mer, $status); }
// Riktig opphav og JSON (som gir forhåndssjekk i nettleseren) hindrer andre nettsteder i å gjøre noe for brukeren.
function kropp(int $maks = 8000): array {
    cors(true);
    if (!str_starts_with((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) nei('Feil format.', 415);
    $d = json_decode((string)file_get_contents('php://input', false, null, 0, $maks), true, 8);
    return is_array($d) ? $d : [];
}
function meg(): array {
    $b = bruker(); if (!$b) nei('Du er ikke logget inn.', 401, ['innlogget' => false]);
    if (feil_konto($b)) nei('Du har byttet konto i en annen fane. Last siden på nytt.', 401);
    return $b;
}
function admin(): array { $b = meg(); if (!ko_tilgang((int)$b['id'])['admin']) nei('Bare for admin.', 403); return $b; }
function omraader(mixed $v): array { $v = is_array($v) ? array_values(array_unique(array_filter($v, 'is_string'))) : []; return in_array('alt', $v, true) ? ['alt'] : array_values(array_intersect($v, KO_OMRAADER)); }
function kort(array $b): array {
    $t = ko_tilgang((int)$b['id']); $skjult = $t['under18'] ? ko_skjult() : [];
    return ['innlogget' => true, 'id' => (int)$b['id'], 'navn' => (string)$b['fornavn'], 'status' => $t['status'], 'admin' => $t['admin'], 'omraader' => array_values(array_diff($t['omraader'], $skjult, $t['av'])),
        'mangler' => $t['fodt'] === null, 'under18' => $t['under18'], 'voksen' => $t['voksen'], 'skjult' => $skjult, 'av' => $t['av'], 'profil' => $t['forelder'] > 0, 'figur' => (string)($b['figur'] ?? ''), 'bedt' => $t['raa'] === 'venter', 'kontoer' => kontoer($b, $t['voksen']),
        'eier' => !$t['admin'] && ko_eier((string)$b['epost']), 'spill' => (int)verdi('SELECT versjon FROM sk_lager WHERE bruker_id = ? AND app = "spill"', [$b['id']])];
}
// Familien (kontoen og profilene) og de andre kontoene på enheten. Bare en voksen kan bytte til en voksen uten passord, ellers var det nok for et barn
// å trykke på navnet. «passord» er navnet på den som har passordet: en profil har ikke eget.
function kontoer(?array $b, bool $voksen): array {
    $meg = (int)($b['id'] ?? 0); $familie = $meg ? ko_familie($meg) : []; $ider = array_values(array_diff(array_unique(array_merge($familie, array_keys(enhet_kontoer()))), [$meg])); if (!$ider) return []; $r = [];
    foreach (q('SELECT b.id, b.fornavn, b.fodt, b.forelder, b.figur, f.fornavn eier, t.rolle, t.status FROM ol_brukere b LEFT JOIN ol_brukere f ON f.id = b.forelder LEFT JOIN ko_tilgang t ON t.bruker_id = b.id WHERE b.id IN (' . implode(',', $ider) . ')') as $x) $r[(int)$x['id']] = $x;
    return array_values(array_map(function ($id) use ($r, $voksen, $familie) {
        $laast = !$voksen && !ko_alder($r[$id])['under18'];
        return ['id' => $id, 'navn' => (string)$r[$id]['fornavn'], 'laast' => $laast, 'profil' => $r[$id]['forelder'] !== null, 'familie' => in_array($id, $familie, true), 'figur' => (string)$r[$id]['figur']] + ($laast ? ['passord' => (string)($r[$id]['eier'] ?? $r[$id]['fornavn'])] : []);
    }, array_filter($ider, fn($id) => isset($r[$id]))));
}
function svar_konto(array $b): never { json_ut(['ok' => true, 'pin' => ko_meta('ko_pin') !== '0'] + kort($b)); }
function bytt(): never {
    $d = kropp(1000); $id = is_int($d['id'] ?? null) ? $d['id'] : 0; $naa = bruker();
    $b = rad('SELECT * FROM ol_brukere WHERE id = ?', [$id]);
    if ($b && $naa && (int)$naa['id'] === $id) svar_konto($b);
    $familie = $naa && in_array($id, ko_familie((int)$naa['id']), true); // profilene sine når man uten å ha brukt dem på denne enheten før
    if (!$b || !$familie && !isset(enhet_kontoer()[$id])) nei('Den kontoen er ikke pålogget her lenger. Velg «Legg til konto» og logg inn på nytt.', 404);
    if (!($naa && ko_tilgang((int)$naa['id'])['voksen']) && !ko_tilgang($id)['under18']) {
        $eier = empty($b['forelder']) ? $b : (rad('SELECT * FROM ol_brukere WHERE id = ?', [$b['forelder']]) ?? $b);
        if (!is_string($d['passord'] ?? null) || $d['passord'] === '') nei('Skriv passordet til ' . $eier['fornavn'] . '.', 403, ['passord' => true]);
        [$status, , $inne] = ko_prov_inn(['epost' => $eier['epost'], 'passord' => $d['passord']]);
        if (!$inne) nei($status === 429 ? 'For mange forsøk. Vent et kvarter og prøv igjen.' : 'Feil passord.', $status === 429 ? 429 : 403, ['passord' => true]);
        if ((int)$eier['id'] !== $id) logg_inn($id, true);
    } elseif ($familie && !isset(enhet_kontoer()[$id])) logg_inn($id, true);
    elseif (!bytt_konto($id)) nei('Fikk ikke byttet. Logg inn på nytt.', 404);
    svar_konto($b);
}
// Datoen legges inn én gang. Etterpå er det bare admin som kan rette den, ellers kunne man gjort seg eldre selv.
function fodt(): never {
    $d = kropp(200); $b = meg(); $t = ko_tilgang((int)$b['id']); $dato = ko_dato($d['fodt'] ?? null) ?? nei('Fødselsdatoen ser ikke riktig ut.');
    if ($t['fodt'] !== null && !$t['admin']) nei('Fødselsdatoen er allerede lagt inn. Eieren kan rette den.', 403);
    q('UPDATE ol_brukere SET fodt = ? WHERE id = ?', [$dato, $b['id']]); svar_konto($b);
}

function hvem(): never { cors(false); $b = bruker(); session_write_close(); json_ut(['ok' => true, 'pin' => ko_meta('ko_pin') !== '0'] + ($b ? kort($b) : ['innlogget' => false, 'kontoer' => kontoer(null, false)])); }
function resultat(): never {
    cors(true); $b = meg(); session_write_close(); $d = json_decode((string)file_get_contents('php://input', false, null, 0, 60000), true, 6);
    if (!is_array($d['resultater'] ?? null)) nei('Feil format.');
    if (!bremse('ko-resultat|' . $b['id'], 200, 600)) nei('For mange på kort tid.', 429);
    $n = 0;
    foreach (array_slice($d['resultater'], 0, 40) as $h) {
        if (!is_array($h) || ($tekst = ko_ren($h['tekst'] ?? '', 200)) === '') continue;
        $data = isset($h['data']) ? json_encode($h['data'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : null; $alder = is_int($h['alder'] ?? null) ? max(0, min(30 * 86400, $h['alder'])) : 0;
        q('INSERT INTO ko_resultater (bruker_id, tid, side, tekst, data) VALUES (?, ?, ?, ?, ?)', [$b['id'], time() - $alder, ko_sti($h['side'] ?? ''), $tekst, is_string($data) && strlen($data) <= 8000 ? $data : null]); $n++;
    }
    json_ut(['ok' => true, 'lagret' => $n]);
}
function min_konto(): never {
    cors(false); $b = meg(); session_write_close(); $id = (int)$b['id'];
    json_ut(['ok' => true] + kort($b) + [
        'fullt' => fullt_navn($b), 'epost' => empty($b['forelder']) ? (string)$b['epost'] : '', 'eies' => empty($b['forelder']) ? '' : (string)verdi('SELECT fornavn FROM ol_brukere WHERE id = ?', [$b['forelder']]), 'fodt' => ko_tilgang($id)['fodt'],
        'resultater' => array_map(fn($r) => ['id' => (int)$r['id'], 'tid' => (int)$r['tid'], 'side' => (string)$r['side'], 'tekst' => (string)$r['tekst'], 'data' => $r['data'] ? json_decode((string)$r['data'], true) : null], q('SELECT * FROM ko_resultater WHERE bruker_id = ? ORDER BY tid DESC, id DESC LIMIT 200', [$id])->fetchAll()),
        'lagret' => array_map(fn($r) => ['app' => $r['app'], 'endret' => (int)$r['endret']], q('SELECT app, endret FROM sk_lager WHERE bruker_id = ? AND LENGTH(data) > 60', [$id])->fetchAll()),
    ]);
}
function send_passordlenke(array $b, string $emne, string $tekst): bool {
    return send_epost((string)$b['epost'], $emne, "Hei {$b['fornavn']}!\n\n$tekst\n\n" . abs_url('nyttpassord/?til=konto&t=' . lag_nokkel((int)$b['id'], 'passord', 60)) . "\n\nLenken virker i én time. Ba du ikke om dette, kan du se bort fra e-posten.");
}
function eier(): never {
    kropp(200); $b = meg();
    if (!ko_eier((string)$b['epost'])) nei('Dette gjelder bare eieren.', 403);
    if (!bremse('ko-eier|' . $b['id'], 3, 900)) nei('Lenken er nettopp sendt. Se i søppelposten, eller vent et kvarter.', 429);
    if (!send_passordlenke($b, 'Bli admin på skuff.no', 'Trykk på lenken og velg et passord. Da har du bekreftet at adressen er din, og får adminrettigheter på skuff.no:')) nei('Fikk ikke sendt e-posten. Prøv igjen om litt.', 500);
    json_ut(['ok' => true]);
}

// ---------- Profilene: bare for den voksne som eier kontoen ----------

function forelder(): array {
    $b = meg(); $t = ko_tilgang((int)$b['id']);
    if ($t['forelder'] || !$t['voksen']) nei('Bare den voksne som eier kontoen, kan gjøre dette.', 403);
    return $b;
}
function profiler(): never {
    cors(false); $b = forelder(); session_write_close(); $t = ko_tilgang((int)$b['id']); $alle = in_array('alt', $t['omraader'], true) ? KO_OMRAADER : $t['omraader'];
    $ut = array_map(fn($r) => ['id' => (int)$r['id'], 'navn' => (string)$r['fornavn'], 'figur' => (string)$r['figur'], 'fodt' => substr((string)$r['fodt'], 0, 7), 'av' => json_decode((string)$r['av'], true) ?: []] + array_intersect_key(ko_alder($r), ['alder' => 1, 'under18' => 1]),
        q('SELECT b.id, b.fornavn, b.figur, b.fodt, t.av FROM ol_brukere b LEFT JOIN ko_tilgang t ON t.bruker_id = b.id WHERE b.forelder = ? ORDER BY b.id', [$b['id']])->fetchAll());
    $kan = (bool)verdi('SELECT 1 FROM sk_lager WHERE bruker_id = ? AND app IN ("barn", "spill") AND LENGTH(data) > 60 LIMIT 1', [$b['id']]);
    if (!$kan) { try { $kan = (bool)verdi('SELECT 1 FROM tg_tegninger WHERE bruker_id = ? AND slettet = 0 LIMIT 1', [$b['id']]); } catch (PDOException $e) { /* tabellen finnes ikke ennå */ } }
    json_ut(['ok' => true, 'profiler' => $ut, 'sider' => $alle, 'skjult' => ko_skjult(), 'figurer' => KO_FIGURER, 'maks' => KO_MAKS_PROFILER, 'kopi' => $kan]);
}
function lagre_profil(): never {
    $d = kropp(3000); $b = forelder(); $meg = (int)$b['id']; $id = is_int($d['id'] ?? null) ? $d['id'] : 0;
    if ($id && !in_array($id, array_slice(ko_familie($meg), 1), true)) nei('Finner ikke profilen.', 404);
    $navn = ko_ren($d['navn'] ?? '', 40); if ($navn === '') nei('Skriv et navn eller kallenavn.');
    $fodt = ko_maaned($d['fodt'] ?? null) ?? nei('Velg måneden og året personen er født.');
    $figur = in_array($d['figur'] ?? '', KO_FIGURER, true) ? (string)$d['figur'] : KO_FIGURER[0];
    $av = array_values(array_intersect(KO_OMRAADER, is_array($d['av'] ?? null) ? array_filter($d['av'], 'is_string') : []));
    if ($id) {
        q('UPDATE ol_brukere SET fornavn = ?, fodt = ?, figur = ? WHERE id = ?', [$navn, $fodt, $figur, $id]);
        q('UPDATE ko_tilgang SET av = ?, endret = ? WHERE bruker_id = ?', [json_encode($av), time(), $id]);
        json_ut(['ok' => true, 'lagret' => $id] + kort($b));
    }
    if (count(ko_familie($meg)) > KO_MAKS_PROFILER) nei('Du kan ha høyst ' . KO_MAKS_PROFILER . ' profiler.');
    if (!bremse('ko-profil|' . $meg, 20, 3600)) nei('For mange nye profiler på kort tid. Prøv igjen om en stund.', 429);
    $id = ko_profil_ny($meg, $navn, $fodt, $figur, $av); $feil = '';
    if (!empty($d['kopier'])) { try { ko_kopier($meg, $id); } catch (Throwable $e) { error_log('konto: kopien til en profil: ' . $e->getMessage()); $feil = 'Profilen er laget, men ikke alt ble kopiert.'; } }
    json_ut(['ok' => true, 'lagret' => $id, 'beskjed' => $feil] + kort($b));
}
function slett_profil(): never {
    $d = kropp(200); $b = forelder(); $id = is_int($d['id'] ?? null) ? $d['id'] : 0;
    if (!in_array($id, array_slice(ko_familie((int)$b['id']), 1), true)) nei('Finner ikke profilen.', 404);
    ko_slett_bruker($id); json_ut(['ok' => true] + kort($b));
}

// ---------- Bare for admin ----------

function brukere(): never {
    cors(false); admin(); session_write_close(); $ut = [];
    foreach (q('SELECT b.id, b.fornavn, b.etternavn, b.epost, UNIX_TIMESTAMP(b.sist_inn) sett, b.fodt, t.status, t.rolle, t.omraader, (SELECT COUNT(*) FROM ol_brukere p WHERE p.forelder = b.id) profiler FROM ol_brukere b LEFT JOIN ko_tilgang t ON t.bruker_id = b.id WHERE b.forelder IS NULL ORDER BY b.fornavn, b.id') as $r) {
        $o = json_decode((string)$r['omraader'], true);
        $ut[] = ['id' => (int)$r['id'], 'navn' => fullt_navn($r), 'epost' => (string)$r['epost'], 'status' => $r['status'] ?? 'ny', 'omraader' => is_array($o) ? $o : [], 'sett' => (int)$r['sett'], 'profiler' => (int)$r['profiler']] + ko_alder($r);
    }
    json_ut(['ok' => true, 'brukere' => $ut, 'pin' => ko_meta('ko_pin') !== '0', 'skjult' => ko_skjult()]);
}
function sett_bruker(): never {
    $d = kropp(); admin(); $id = is_int($d['id'] ?? null) ? $d['id'] : 0;
    $b = rad('SELECT * FROM ol_brukere WHERE id = ?', [$id]); if (!$b) nei('Finner ikke brukeren.', 404);
    if (ko_tilgang($id)['admin']) nei('Admin kan ikke endres her.');   // så du ikke stenger deg selv ute
    if (!empty($b['forelder'])) nei('Den voksne bestemmer over profilene sine.');
    $status = in_array($d['status'] ?? '', ['venter', 'aktiv', 'sperret'], true) ? (string)$d['status'] : nei('Ukjent status.'); $o = omraader($d['omraader'] ?? []);
    if (isset($d['fodt'])) q('UPDATE ol_brukere SET fodt = ? WHERE id = ?', [$d['fodt'] === '' ? null : (ko_dato($d['fodt']) ?? nei('Fødselsdatoen ser ikke riktig ut.')), $id]); // tom: brukeren blir spurt
    $for = ko_tilgang($id);
    q('INSERT INTO ko_tilgang (bruker_id, status, omraader, endret) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE status = VALUES(status), omraader = VALUES(omraader), endret = VALUES(endret)', [$id, $status, json_encode($o), time()]);
    if ($status === 'aktiv' && $for['raa'] === 'venter' && $o) send_epost((string)$b['epost'], 'Du har fått tilgang til skuff.no', "Hei {$b['fornavn']}!\n\nDu har sluppet inn. Logg inn her:\n\nhttps://skuff.no/");
    json_ut(['ok' => true]);
}
function lag_bruker(): never {
    $d = kropp(); admin(); $navn = ko_ren($d['fornavn'] ?? '', 60); $inn = mb_strtolower(ko_ren($d['innlogging'] ?? '', 190)); $p = is_string($d['passord'] ?? null) ? $d['passord'] : '';
    if ($navn === '') nei('Skriv et navn.');
    if (!ko_brukernavn($inn) && !filter_var($inn, FILTER_VALIDATE_EMAIL)) nei('Brukernavnet må ha 3 til 30 tegn: små bokstaver, tall, punktum og bindestrek. En e-postadresse går også.');
    if (strlen($p) < 8 || strlen($p) > 500) nei('Passordet må ha minst 8 tegn.');
    $fodt = ko_dato($d['fodt'] ?? null) ?? nei('Skriv fødselsdatoen.');
    if (verdi('SELECT 1 FROM ol_brukere WHERE epost = ?', [$inn])) nei('Brukernavnet er tatt.');
    q('INSERT INTO ol_brukere (fornavn, etternavn, epost, pass_hash, nyhetsbrev, fodt) VALUES (?, ?, ?, ?, 0, ?)', [$navn, ko_ren($d['etternavn'] ?? '', 60), $inn, password_hash($p, PASSWORD_DEFAULT), $fodt]);
    $id = (int)db()->lastInsertId(); $o = omraader($d['omraader'] ?? []);
    q('INSERT INTO ko_tilgang (bruker_id, status, omraader, endret) VALUES (?, "aktiv", ?, ?)', [$id, json_encode($o), time()]);
    json_ut(['ok' => true, 'id' => $id]);
}
function nytt_passord(): never {
    $d = kropp(); admin(); $b = rad('SELECT * FROM ol_brukere WHERE id = ?', [is_int($d['id'] ?? null) ? $d['id'] : 0]); if (!$b || !empty($b['forelder'])) nei('Finner ikke brukeren.', 404);
    if (filter_var($b['epost'], FILTER_VALIDATE_EMAIL)) { // den som har e-post, velger selv
        if (!bremse('ko-nytt|' . $b['id'], 3, 900) || !send_passordlenke($b, 'Nytt passord på skuff.no', 'Trykk på lenken for å velge et nytt passord:')) nei('Fikk ikke sendt e-posten. Prøv igjen om litt.', 500);
        json_ut(['ok' => true, 'sendt' => true]);
    }
    $p = is_string($d['passord'] ?? null) ? $d['passord'] : ''; if (strlen($p) < 8 || strlen($p) > 500) nei('Passordet må ha minst 8 tegn.');
    q('UPDATE ol_brukere SET pass_hash = ? WHERE id = ?', [password_hash($p, PASSWORD_DEFAULT), $b['id']]); q('DELETE FROM ol_nokler WHERE bruker_id = ?', [$b['id']]);
    json_ut(['ok' => true]);
}
function innstilling(): never {
    $d = kropp(1000); admin(); $n = 0;
    if (is_bool($d['pin'] ?? null)) { q('REPLACE INTO ol_meta (k, v) VALUES ("ko_pin", ?)', [$d['pin'] ? '1' : '0']); $n++; }
    if (is_array($d['skjult'] ?? null)) { q('REPLACE INTO ol_meta (k, v) VALUES ("ko_18", ?)', [implode(',', array_diff(omraader($d['skjult']), ['alt']))]); $n++; }
    $n ? json_ut(['ok' => true]) : nei('Ukjent innstilling.');
}

try {
    $gjor = (string)($_GET['gjor'] ?? '');
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') { cors(true); header('Access-Control-Allow-Methods: GET, POST'); header('Access-Control-Allow-Headers: Content-Type'); header('Access-Control-Max-Age: 86400'); http_response_code(204); exit; }
    start_okt(); ko_tabeller();
    db()->exec('CREATE TABLE IF NOT EXISTS sk_lager (bruker_id INT UNSIGNED NOT NULL, app VARCHAR(20) NOT NULL, data MEDIUMTEXT NOT NULL, versjon INT UNSIGNED NOT NULL, endret INT UNSIGNED NOT NULL, PRIMARY KEY (bruker_id, app)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci');
    if (er_post()) {
        if ($gjor === 'inn' || $gjor === 'ny') { $d = kropp(); [$status, $feil, $b] = $gjor === 'inn' ? ko_prov_inn($d) : ko_ny_bruker($d + ['fodt' => '']); if (!$b) nei($feil, $status); $t = ko_tilgang((int)$b['id']);
            // Voksne slipper inn på barnas sider med en gang, og spør selv om resten (knappen på låsen og på kontosiden). Bare de under 18 settes på ventelisten her.
            if ($t['under18'] && $t['status'] !== 'aktiv' && !in_array($d['omraade'] ?? '', KO_BARNA, true)) ko_be($b); svar_konto($b); }
        if ($gjor === 'ut') { $d = kropp(100); logg_ut(!empty($d['alle'])); json_ut(['ok' => true, 'innlogget' => false, 'kontoer' => kontoer(null, false)]); }
        if ($gjor === 'bytt') bytt();
        if ($gjor === 'fodt') fodt();
        if ($gjor === 'be') { $d = kropp(200); $b = meg(); $o = in_array($d['omraade'] ?? '', KO_OMRAADER, true) ? (string)$d['omraade'] : '';
            if (!empty($b['forelder'])) nei('Spør den voksne som eier kontoen.', 403);
            if (ko_tilgang((int)$b['id'])['under18'] && in_array($o, ko_skjult(), true)) nei('Den siden er for dem over 18 år.', 403); ko_be($b, $o); json_ut(['ok' => true]); }
        if ($gjor === 'resultat') resultat();
        if ($gjor === 'profil') lagre_profil();
        if ($gjor === 'slettprofil') slett_profil();
        if ($gjor === 'eier') eier();
        if ($gjor === 'bruker') sett_bruker();
        if ($gjor === 'lagbruker') lag_bruker();
        if ($gjor === 'nyttpassord') nytt_passord();
        if ($gjor === 'innstilling') innstilling();
    } else {
        if ($gjor === 'hvem') hvem();
        if ($gjor === 'min') min_konto();
        if ($gjor === 'profiler') profiler();
        if ($gjor === 'brukere') brukere();
        if ($gjor === 'tilbake') { // en omdirigering til et annet nettsted rett etter et skjema stoppes av nettleseren (CSP form-action), så siden går videre selv
            $til = e(ko_side()); header('Content-Type: text/html; charset=utf-8');
            exit('<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=' . $til . '"><title>skuff.no</title></head><body style="font:17px/1.5 system-ui,sans-serif;padding:2rem"><p>Passordet er lagret. <a href="' . $til . '">Gå til kontoen din</a></p></body></html>');
        }
    }
    nei('Finnes ikke.', 404, ['tjeneste' => 'konto']);
} catch (Throwable $e) {
    error_log('konto: ' . $e->getMessage()); nei('Noe gikk galt på serveren. Prøv igjen om litt.', 500);
}
