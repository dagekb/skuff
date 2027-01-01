<?php
// Tegningene fra Tegnebrettet (skuff.no/tegnebrettet/), lagret på kontoen. Funksjonene; adressene ligger i tegninger.php i roten.
// Innholdet ligger som filer med tilfeldige navn i mappen tegninger/, som er stengt for alle. Tabellen sier hvem som eier hva.
declare(strict_types=1);
defined('OL') or exit;

const TG_MAKS_FIL = 60_000_000;          // én tegning
const TG_MAKS_BRUKER = 1_000_000_000;    // alle tegningene til én bruker
const TG_MAKS_FRI = 150_000_000;         // en familie som har laget konto selv, med alle profilene
const TG_MAKS_FRI_ALLE = 4_000_000_000;  // alle slike familier til sammen, så ikke hvem som helst kan fylle webhotellet
const TG_MAKS_ANTALL = 3000;
const TG_MAKS_BIT = 1_100_000;           // én bit under opplasting

function tg_mappe(): string { return dirname(__DIR__) . '/tegninger'; }
function tg_tabeller(): void {
    try {
        if ((int)verdi('SELECT v FROM ol_meta WHERE k = "tg_skjema"') >= 1) return;
    } catch (PDOException $e) { /* ønskelistens tabeller finnes ikke ennå */ }
    sjekk_skjema();
    // v er utgaven av tegningen, rev teller alle endringene til brukeren, så en enhet kan spørre om det som er nytt siden sist.
    db()->exec('CREATE TABLE IF NOT EXISTS tg_tegninger (
        bruker_id INT UNSIGNED NOT NULL, id VARCHAR(40) CHARACTER SET ascii COLLATE ascii_bin NOT NULL, v INT UNSIGNED NOT NULL, rev INT UNSIGNED NOT NULL,
        n INT UNSIGNED NOT NULL DEFAULT 0, sjekk CHAR(64) CHARACTER SET ascii NOT NULL DEFAULT "", fil VARCHAR(40) CHARACTER SET ascii NOT NULL DEFAULT "",
        meta MEDIUMTEXT NULL, mini MEDIUMBLOB NULL, slettet TINYINT NOT NULL DEFAULT 0, tid INT UNSIGNED NOT NULL,
        PRIMARY KEY (bruker_id, id), KEY (bruker_id, rev)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci');
    q("REPLACE INTO ol_meta (k, v) VALUES ('tg_skjema', '1')");
}

// Bare de som har tilgang til Tegnebrettet, får lagre. Kontoer eieren ikke har sluppet inn selv, har mindre plass (tg_grense).
function tg_kan(array $b): bool {
    $t = ko_tilgang((int)$b['id']);
    if ($t['admin']) return true;
    return $t['status'] === 'aktiv' && (bool)array_intersect(['alt', 'tegnebrettet'], $t['omraader']) && !in_array('tegnebrettet', $t['av'], true) && !($t['under18'] && in_array('tegnebrettet', ko_skjult(), true));
}
function tg_brukt(int $bruker): int { return (int)verdi('SELECT COALESCE(SUM(n), 0) FROM tg_tegninger WHERE bruker_id = ? AND slettet = 0', [$bruker]); }

// [brukt, høyst] for den som skal lagre noe
function tg_grense(int $bruker): array {
    if (ko_tilgang($bruker)['godkjent']) return [tg_brukt($bruker), TG_MAKS_BRUKER];
    $brukt = array_sum(array_map('tg_brukt', ko_familie($bruker)));
    $alle = (int)verdi('SELECT COALESCE(SUM(g.n), 0) FROM tg_tegninger g JOIN ol_brukere b ON b.id = g.bruker_id LEFT JOIN ko_tilgang t ON t.bruker_id = COALESCE(b.forelder, b.id) WHERE g.slettet = 0 AND (t.status IS NULL OR t.status <> "aktiv")');
    return [$brukt, $alle >= TG_MAKS_FRI_ALLE ? min($brukt, TG_MAKS_FRI) : TG_MAKS_FRI];
}
// En kopi av alle tegningene til en ny profil. De får nye id-er, for lageret på enheten er felles for alle kontoene der. Id-en står også inne i filen
// ([lengden på teksten][JSON][resten], se pakk() i tegnebrettet/js/lager.js), og den nye er like lang, så resten av filen er uendret.
function tg_kopier(int $fra, int $til): int {
    tg_tabeller(); @set_time_limit(300);
    $rader = q('SELECT id, n, fil, meta, mini FROM tg_tegninger WHERE bruker_id = ? AND slettet = 0 ORDER BY rev', [$fra])->fetchAll(); $bytt = []; $antall = 0;
    foreach ($rader as $r) { do { $ny = ''; while (strlen($ny) < strlen($r['id'])) $ny .= 'abcdefghijklmnopqrstuvwxyz0123456789'[random_int(0, 35)]; } while (isset($bytt['"' . $ny . '"']) || in_array('"' . $ny . '"', $bytt, true)); $bytt['"' . $r['id'] . '"'] = '"' . $ny . '"'; }
    tg_laast($til, function () use ($rader, $bytt, $til, &$antall): void {
        foreach ($rader as $r) {
            [$brukt, $maks] = tg_grense($til); if ($brukt + (int)$r['n'] > $maks) break;
            $inn = @fopen(tg_filsti((string)$r['fil']), 'rb'); if (!$inn) continue;
            $hode = (string)fread($inn, 4); $n = strlen($hode) === 4 ? unpack('V', $hode)[1] : -1; $tekst = $n > 0 && $n < TG_MAKS_FIL ? (string)stream_get_contents($inn, $n) : '';
            if (strlen($tekst) !== $n) { fclose($inn); continue; }
            $fil = bin2hex(random_bytes(16)) . '.bin'; $ut = @fopen(tg_filsti($fil), 'xb'); if (!$ut) { fclose($inn); return; }
            $skrevet = (int)fwrite($ut, $hode . strtr($tekst, $bytt)) + (int)stream_copy_to_stream($inn, $ut); fclose($inn); fclose($ut);
            if ($skrevet !== (int)$r['n']) { tg_fjern($fil); continue; }
            q('INSERT INTO tg_tegninger (bruker_id, id, v, rev, n, sjekk, fil, meta, mini, slettet, tid) VALUES (?, ?, 1, ?, ?, ?, ?, ?, ?, 0, ?)',
                [$til, trim($bytt['"' . $r['id'] . '"'], '"'), tg_nesterev($til), $r['n'], hash_file('sha256', tg_filsti($fil)), $fil, strtr((string)$r['meta'], $bytt), $r['mini'], time()]); $antall++;
        }
    });
    return $antall;
}

function tg_filsti(string $fil): string { return tg_mappe() . '/' . $fil; }
function tg_fjern(string $fil): void { if (preg_match('/^[0-9a-f]{32}\.bin$/', $fil)) @unlink(tg_filsti($fil)); }
// Bitene samles i en fil per opplasting. Navnet har bruker-id-en i seg, så ingen kan legge noe til i en annens.
function tg_delfil(int $bruker, string $opp): string { return tg_mappe() . '/opp-' . $bruker . '-' . $opp . '.del'; }
function tg_rydd(int $bruker): void { // opplastinger som aldri ble ferdige: de som har stått en time, og alt utover de ti nyeste til brukeren
    foreach (glob(tg_mappe() . '/opp-*.del') ?: [] as $f) if (@filemtime($f) < time() - 3600) @unlink($f);
    $mine = []; foreach (glob(tg_mappe() . '/opp-' . $bruker . '-*.del') ?: [] as $f) $mine[$f] = (int)@filemtime($f);
    arsort($mine); foreach (array_slice(array_keys($mine), 10) as $f) @unlink($f);
}

// Én endring om gangen per bruker, så rev alltid øker og to enheter ikke skriver over hverandre.
function tg_laast(int $bruker, callable $f): mixed {
    if ((int)verdi('SELECT GET_LOCK(?, 15)', ['tg-' . $bruker]) !== 1) throw new RuntimeException('fikk ikke låsen');
    try { return $f(); } finally { verdi('SELECT RELEASE_LOCK(?)', ['tg-' . $bruker]); }
}
function tg_nesterev(int $bruker): int { return 1 + (int)verdi('SELECT COALESCE(MAX(rev), 0) FROM tg_tegninger WHERE bruker_id = ?', [$bruker]); }

// Alt slettes sammen med brukeren (kalles fra ko_slett).
function tg_slett_bruker(int $bruker): void {
    try {
        foreach (q('SELECT fil FROM tg_tegninger WHERE bruker_id = ?', [$bruker])->fetchAll(PDO::FETCH_COLUMN) as $f) tg_fjern((string)$f);
        q('DELETE FROM tg_tegninger WHERE bruker_id = ?', [$bruker]);
    } catch (PDOException $e) { /* tabellen finnes ikke ennå */ }
    foreach (glob(tg_mappe() . '/opp-' . $bruker . '-*.del') ?: [] as $f) @unlink($f);
}
