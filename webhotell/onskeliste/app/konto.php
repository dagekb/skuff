<?php
// Den felles kontoen for skuff.no: hvem som slipper inn hvor, og det admin kan gjøre.
// Brukerne er de samme som på ønskelisten (ol_brukere). Dette er bare funksjonene; adressene ligger i brukerkonto.php i roten.
//
// Tabeller: ko_tilgang (status, rolle og områder per bruker), ko_resultater (ferdige spill, vises for brukeren selv), ko_kopi (sikkerhetskopier av sk_lager).
// Fødselsdatoen er ol_brukere.fodt. I ol_meta: ko_pin (1 = pinkoden slipper inn uten konto) og ko_18 (områdene som skjules for dem under 18).
// Besøk, tid og trykk skal IKKE registreres. Eieren mente «huske det folk gjør til neste gang», ikke overvåking (avklart 25. desember 2026).
declare(strict_types=1);
defined('OL') or exit;

// Områdene man kan gi tilgang til. Nøkkelen er mappen på skuff.no, og «voksenspill» er /spill/18-pluss/.
const KO_OMRAADER = ['spill', 'voksenspill', 'barn', 'skolen', 'skriveboka', 'tegnebrettet', 'oppskrifter', 'pianoboka', 'gitarboka', 'floyteboka', 'bokstaver',
    'tilbud', 'kino', 'livsplanleggeren', 'matplan', 'pengeplan', 'huset', 'slektstre', 'trading'];
// Åpne for alle, også uten konto. Må være lik AAPNE i pinmur.js. Den som lager konto her, vil bare lagre det de gjør: eieren får ikke
// e-post, og de kommer ikke på ventelisten før de åpner en side som er låst (da spør konto.js for dem).
const KO_AAPNE = ['skolen'];
// Eierens e-postadresse som SHA-256, fordi repoet er åpent. Å kjenne adressen gir ingenting: rettighetene kommer først når
// passordet er valgt fra en lenke som er sendt dit (ko_eier_bekreftet, kalt fra nyttpassord.php).
// «eier_hash» i _config.php brukes bare i de lokale testene.
const KO_EIER = 'df334679fb3104e36f9d6415e1cc6200162cc5b0b9a9e6089a2cc5d8ca6fa561';

function ko_versjon(): int { try { return (int)verdi('SELECT v FROM ol_meta WHERE k = "ko_skjema"'); } catch (PDOException $e) { return 0; /* ønskelistens tabeller finnes ikke ennå */ } }
function ko_tabeller(): void {
    static $klar = false;
    if ($klar || ko_versjon() >= 3) { $klar = true; return; }
    sjekk_skjema();
    verdi('SELECT GET_LOCK("ko_skjema", 10)');
    try {
        $gml = ko_versjon();
        if ($gml < 2) {
            $m = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
            foreach ([
                "CREATE TABLE IF NOT EXISTS ko_tilgang (bruker_id INT UNSIGNED PRIMARY KEY, status VARCHAR(10) NOT NULL, rolle VARCHAR(10) NOT NULL DEFAULT '',
                    omraader VARCHAR(600) NOT NULL DEFAULT '', bedt INT UNSIGNED NOT NULL DEFAULT 0, endret INT UNSIGNED NOT NULL DEFAULT 0) $m",
                "CREATE TABLE IF NOT EXISTS ko_resultater (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, bruker_id INT UNSIGNED NOT NULL, tid INT UNSIGNED NOT NULL,
                    side VARCHAR(80) NOT NULL DEFAULT '', tekst VARCHAR(200) NOT NULL DEFAULT '', data TEXT NULL, KEY (bruker_id, id)) $m",
                "CREATE TABLE IF NOT EXISTS ko_kopi (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, bruker_id INT UNSIGNED NOT NULL, app VARCHAR(20) NOT NULL,
                    data MEDIUMTEXT NOT NULL, tid INT UNSIGNED NOT NULL, KEY (bruker_id, app, tid)) $m",
                "INSERT IGNORE INTO ol_meta (k, v) VALUES ('ko_pin', '1')",
            ] as $s) db()->exec($s);
            // Den første utgaven førte logg over besøk og trykk. Resultatene beholdes, resten slettes.
            if ($gml === 1) q('INSERT INTO ko_resultater (bruker_id, tid, side, tekst, data) SELECT bruker_id, tid, side, tekst, data FROM ko_logg WHERE type = "resultat" AND bruker_id IS NOT NULL ORDER BY id');
            foreach (["DROP TABLE IF EXISTS ko_logg, ko_enheter", "DELETE FROM ol_meta WHERE k = 'ko_behold'", "REPLACE INTO ol_meta (k, v) VALUES ('ko_skjema', '2')"] as $s) db()->exec($s);
        }
        if ($gml < 3) { // fødselsdatoen
            if (!verdi('SELECT 1 FROM information_schema.columns WHERE table_schema = DATABASE() AND table_name = "ol_brukere" AND column_name = "fodt"')) db()->exec('ALTER TABLE ol_brukere ADD COLUMN fodt DATE NULL');
            q('REPLACE INTO ol_meta (k, v) VALUES ("ko_skjema", "3")');
        }
        $klar = true;
    } finally { verdi('SELECT RELEASE_LOCK("ko_skjema")'); }
}
function ko_meta(string $k): string { return (string)verdi('SELECT v FROM ol_meta WHERE k = ?', [$k]); }

function ko_ren(mixed $v, int $maks): string { return is_string($v) ? mb_substr(trim((string)preg_replace('/[\x00-\x1f\x7f]+/u', ' ', $v)), 0, $maks) : ''; }
// Bare stien, aldri det som står etter ? eller #. Der kan det ligge nøkler og romkoder.
function ko_sti(mixed $v): string { $s = is_string($v) ? strtok($v, '?#') : ''; return preg_match('~^/[A-Za-z0-9/_.-]{0,79}$~', (string)$s) ? (string)$s : ''; }

// ---------- Tilgang ----------

function ko_eier(string $epost): bool { return hash_equals((string)(cfg('eier_hash') ?: KO_EIER), hash('sha256', 'skuff-eier|' . mb_strtolower(trim($epost)))); }
function ko_tilgang(int $id): array {
    ko_tabeller();
    $r = rad('SELECT b.fodt, t.status, t.rolle, t.omraader, t.bedt FROM ol_brukere b LEFT JOIN ko_tilgang t ON t.bruker_id = b.id WHERE b.id = ?', [$id]) ?: [];
    $o = json_decode((string)($r['omraader'] ?? ''), true);
    return ['status' => (string)($r['status'] ?? 'ny'), 'omraader' => is_array($o) ? array_values(array_filter($o, 'is_string')) : [], 'bedt' => (int)($r['bedt'] ?? 0)] + ko_alder($r);
}
// ---------- Alder ----------

// En ekte dato fra «åååå-mm-dd», ikke fram i tid og ikke for lenge siden.
function ko_dato(mixed $v): ?string {
    if (!is_string($v) || !preg_match('/^(\d{4})-(\d\d)-(\d\d)$/', $v, $m) || !checkdate((int)$m[2], (int)$m[3], (int)$m[1])) return null;
    $idag = new DateTimeImmutable('today', new DateTimeZone('Europe/Oslo'));
    return $v <= $idag->format('Y-m-d') && $v >= $idag->modify('-120 years')->format('Y-m-d') ? $v : null;
}
// Fra en rad med fodt, rolle og status. Admin regnes alltid som voksen. Mangler datoen, er man verken voksen eller under 18.
function ko_alder(array $r): array {
    $fodt = $r['fodt'] ?? null; $admin = ($r['rolle'] ?? '') === 'admin' && ($r['status'] ?? '') === 'aktiv';
    $alder = $fodt ? (new DateTimeImmutable((string)$fodt, new DateTimeZone('Europe/Oslo')))->diff(new DateTimeImmutable('today', new DateTimeZone('Europe/Oslo')))->y : null;
    return ['admin' => $admin, 'fodt' => $fodt, 'alder' => $alder, 'voksen' => $admin || ($alder ?? 0) >= 18, 'under18' => !$admin && $alder !== null && $alder < 18];
}
// Områdene som skjules for dem under 18, uansett hva de ellers har tilgang til. Eieren velger, men Spill 18+ er alltid med.
function ko_skjult(): array {
    $v = verdi('SELECT v FROM ol_meta WHERE k = "ko_18"');
    return array_values(array_intersect(KO_OMRAADER, array_merge(['voksenspill'], is_string($v) ? explode(',', $v) : ['trading'])));
}

// Kalles når passordet er valgt fra en lenke i e-posten. Da vet vi at den som sitter der, har postkassen.
function ko_eier_bekreftet(int $id): bool {
    $epost = (string)verdi('SELECT epost FROM ol_brukere WHERE id = ?', [$id]);
    if (!ko_eier($epost)) return false;
    ko_tabeller();
    q('INSERT INTO ko_tilgang (bruker_id, status, rolle, omraader, endret) VALUES (?, "aktiv", "admin", "[\"alt\"]", ?)
       ON DUPLICATE KEY UPDATE status = "aktiv", rolle = "admin", omraader = VALUES(omraader), endret = VALUES(endret)', [$id, time()]);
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
    $fodt = ko_dato($inn['fodt'] ?? null); // Livsplanleggerens eget skjema spør ikke. Da spør låsen på skuff.no etterpå.
    if (isset($inn['fodt']) && !$fodt) return [400, 'Fødselsdatoen ser ikke riktig ut.', null];
    if (!bremse('nybruker|' . ip_hash(), 5, 3600)) return [429, 'For mange nye brukere herfra nå. Prøv igjen om en stund.', null];
    if (verdi('SELECT 1 FROM ol_brukere WHERE epost = ?', [$epost])) return [400, 'Det finnes allerede en bruker med denne e-postadressen. Logg inn i stedet.', null];
    q('INSERT INTO ol_brukere (fornavn, etternavn, epost, pass_hash, nyhetsbrev, fodt) VALUES (?, ?, ?, ?, 0, ?)', [$f, $l, $epost, password_hash($p, PASSWORD_DEFAULT), $fodt]);
    $id = (int)db()->lastInsertId();
    logg_inn($id, true);
    return [200, '', rad('SELECT * FROM ol_brukere WHERE id = ?', [$id])];
}
// Alt den felles kontoen vet om en bruker, slettes sammen med brukeren (konto.php under app/sider).
function ko_slett(int $id): void {
    foreach (['ko_tilgang', 'ko_resultater', 'ko_kopi'] as $t) { try { q("DELETE FROM $t WHERE bruker_id = ?", [$id]); } catch (PDOException $e) { /* tabellen finnes ikke ennå */ } }
    require_once __DIR__ . '/tegninger.php';
    tg_slett_bruker($id); // tegningene fra Tegnebrettet
}
