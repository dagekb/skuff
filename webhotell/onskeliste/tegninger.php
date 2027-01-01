<?php
// Tegningene fra Tegnebrettet på kontoen, så de er på alle enhetene til brukeren (eieren ba om det 31. desember 2026).
// Man er logget inn med den felles kontoen. Klienten er tegnebrettet/js/synk.js.
//
//   GET  ?gjor=liste&siden=<rev>      { innlogget, tilgang, rev, brukt, maks, tegninger: [{ id, v, n, slettet, meta }] }: det som er endret etter rev
//   GET  ?gjor=mini&id=               miniatyren (JPEG)
//   GET  ?gjor=hent&id=&v=            hele tegningen, slik LAGER.pakkUt() laget den. 409 hvis den har kommet i en ny utgave.
//   POST ?gjor=bit&opp=<32 hex>&fra=  en bit av en tegning (octet-stream), lagt til etter de første «fra» bytene
//   POST ?gjor=ferdig                 JSON { id, opp, n, sjekk (SHA-256), kjent (utgaven enheten har), meta, mini (base64) }. 409 hvis noen andre har endret den.
//   POST ?gjor=slett                  JSON { id, kjent }
//   GET  ?gjor=status                 { ok, mappe: om det går an å lagre filer }: brukes når tjenesten publiseres
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';
require __DIR__ . '/app/tegninger.php';

const TG_OPPHAV = ['https://skuff.no', 'https://www.skuff.no'];

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

function tg_json(array $d, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function tg_cors(bool $kreves): void {
    $opphav = $_SERVER['HTTP_ORIGIN'] ?? '';
    if (in_array($opphav, array_merge(TG_OPPHAV, array_filter([(string)cfg('varsel_opphav')])), true)) {
        header('Access-Control-Allow-Origin: ' . $opphav);
        header('Access-Control-Allow-Credentials: true');
        header('Vary: Origin');
    } elseif ($opphav !== '' || $kreves) tg_json(['ok' => false, 'feil' => 'Bare sidene på skuff.no kan bruke denne.'], 403);
}
// Hvem dette er, og at de får lagre her. Økten slippes med en gang, så flere forespørsler kan gå samtidig.
function tg_hvem(bool $kreves = true): ?array {
    $b = bruker();
    session_write_close();
    if ($b && !feil_konto($b) && (!$kreves || tg_kan($b))) return $b;
    if (!$kreves) return null;
    if (!$b || feil_konto($b)) tg_json(['ok' => false, 'innlogget' => false, 'feil' => 'Du er ikke logget inn.'], 401);
    tg_json(['ok' => false, 'feil' => 'Kontoen har ikke tilgang til Tegnebrettet.'], 403);
}
function tg_id(mixed $v): string {
    if (!is_string($v) || !preg_match('/^[a-z0-9]{3,40}$/', $v)) tg_json(['ok' => false, 'feil' => 'Ugyldig tegning.'], 400);
    return $v;
}
function tg_inn(int $maks): object {
    if (!str_starts_with((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) tg_json(['ok' => false, 'feil' => 'Feil format.'], 415);
    $inn = json_decode((string)file_get_contents('php://input', false, null, 0, $maks), false, 32);
    if (!is_object($inn)) tg_json(['ok' => false, 'feil' => 'Dataene mangler.'], 400);
    return $inn;
}

function tg_liste(): never {
    $b = tg_hvem(false);
    if (!$b) tg_json(['ok' => true, 'innlogget' => false]);
    if (!tg_kan($b)) tg_json(['ok' => true, 'innlogget' => true, 'bruker' => (int)$b['id'], 'tilgang' => false]);
    $id = (int)$b['id']; $rev = tg_nesterev($id) - 1; // før listen leses: det som kommer imens, blir med neste gang også
    $l = q('SELECT id, v, n, slettet, meta, rev FROM tg_tegninger WHERE bruker_id = ? AND rev > ? ORDER BY rev DESC', [$id, max(0, (int)($_GET['siden'] ?? 0))])->fetchAll();
    $ut = array_map(fn($r) => ['id' => $r['id'], 'v' => (int)$r['v'], 'n' => (int)$r['n'], 'slettet' => (bool)$r['slettet'], 'meta' => $r['slettet'] ? null : json_decode((string)$r['meta'])], $l);
    tg_json(['ok' => true, 'innlogget' => true, 'bruker' => $id, 'tilgang' => true, 'rev' => $rev] + array_combine(['brukt', 'maks'], tg_grense($id)) + ['tegninger' => $ut]);
}
function tg_mini(): never {
    $b = tg_hvem();
    $m = verdi('SELECT mini FROM tg_tegninger WHERE bruker_id = ? AND id = ? AND slettet = 0', [$b['id'], tg_id($_GET['id'] ?? null)]);
    if (!is_string($m) || $m === '') tg_json(['ok' => false, 'feil' => 'Finnes ikke.'], 404);
    header('Content-Type: image/jpeg');
    header('Content-Length: ' . strlen($m));
    echo $m;
    exit;
}
function tg_hent(): never {
    $b = tg_hvem();
    $r = rad('SELECT v, n, fil FROM tg_tegninger WHERE bruker_id = ? AND id = ? AND slettet = 0', [$b['id'], tg_id($_GET['id'] ?? null)]);
    if (!$r) tg_json(['ok' => false, 'feil' => 'Finnes ikke.'], 404);
    if ((int)$r['v'] !== (int)($_GET['v'] ?? 0)) tg_json(['ok' => false, 'feil' => 'Det finnes en nyere utgave.'], 409);
    $fil = tg_filsti((string)$r['fil']);
    if (!is_file($fil) || filesize($fil) !== (int)$r['n']) { error_log('tegninger: filen mangler for ' . $b['id'] . '/' . $_GET['id']); tg_json(['ok' => false, 'feil' => 'Filen mangler på serveren.'], 500); }
    while (ob_get_level()) ob_end_clean();
    @set_time_limit(300);
    header('Content-Type: application/octet-stream');
    header('Content-Length: ' . $r['n']);
    readfile($fil);
    exit;
}
function tg_bit(): never {
    $b = tg_hvem();
    if (!str_starts_with((string)($_SERVER['CONTENT_TYPE'] ?? ''), 'application/octet-stream')) tg_json(['ok' => false, 'feil' => 'Feil format.'], 415);
    $opp = (string)($_GET['opp'] ?? ''); $fra = (int)($_GET['fra'] ?? -1);
    if (!preg_match('/^[0-9a-f]{32}$/', $opp) || $fra < 0) tg_json(['ok' => false, 'feil' => 'Ugyldig opplasting.'], 400);
    if (!bremse('tg|' . $b['id'], 4000, 3600)) tg_json(['ok' => false, 'feil' => 'Mange lagringer på kort tid. Prøv igjen om litt.'], 429);
    $data = (string)file_get_contents('php://input', false, null, 0, TG_MAKS_BIT + 1);
    if ($data === '' || strlen($data) > TG_MAKS_BIT || $fra + strlen($data) > TG_MAKS_FIL) tg_json(['ok' => false, 'feil' => 'For stor tegning.', 'stor' => true], 413);
    if ($fra === 0) {
        tg_rydd((int)$b['id']);
        [$brukt, $maks] = tg_grense((int)$b['id']);
        if ($brukt >= $maks) tg_json(['ok' => false, 'feil' => 'Kontoen er full.', 'full' => true], 413);
    }
    $f = @fopen(tg_delfil((int)$b['id'], $opp), 'c+b');
    if (!$f || !flock($f, LOCK_EX)) { error_log('tegninger: kan ikke skrive i mappen'); tg_json(['ok' => false, 'feil' => 'Serveren får ikke lagret filer.'], 500); }
    // Kommer en bit to ganger fordi svaret ble borte på veien, skrives den på samme sted.
    if (fstat($f)['size'] < $fra) tg_json(['ok' => false, 'feil' => 'En bit mangler.', 'har' => fstat($f)['size']], 409);
    ftruncate($f, $fra); fseek($f, $fra);
    if (fwrite($f, $data) !== strlen($data) || !fflush($f)) { ftruncate($f, $fra); tg_json(['ok' => false, 'feil' => 'Det er ikke plass på serveren.', 'full' => true], 507); }
    flock($f, LOCK_UN); fclose($f);
    tg_json(['ok' => true, 'har' => $fra + strlen($data)]);
}
function tg_ferdig(): never {
    $b = tg_hvem(); $bid = (int)$b['id'];
    $inn = tg_inn(1_500_000);
    $id = tg_id($inn->id ?? null); $opp = (string)($inn->opp ?? ''); $n = (int)($inn->n ?? 0); $sjekk = (string)($inn->sjekk ?? '');
    if (!preg_match('/^[0-9a-f]{32}$/', $opp) || !preg_match('/^[0-9a-f]{64}$/', $sjekk) || !is_object($inn->meta ?? null)) tg_json(['ok' => false, 'feil' => 'Dataene mangler.'], 400);
    $meta = (string)json_encode($inn->meta, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $mini = base64_decode((string)($inn->mini ?? ''), true);
    if (strlen($meta) > 300_000 || $mini === false || strlen($mini) > 600_000 || ($mini !== '' && !str_starts_with($mini, "\xFF\xD8\xFF"))) tg_json(['ok' => false, 'feil' => 'Ugyldig tegning.'], 400);
    $del = tg_delfil($bid, $opp);
    if (!is_file($del) || filesize($del) !== $n || !hash_equals($sjekk, (string)hash_file('sha256', $del))) { @unlink($del); tg_json(['ok' => false, 'feil' => 'Tegningen kom ikke hel fram. Prøv igjen.'], 400); }
    $kjent = (int)($inn->kjent ?? 0); $ny = bin2hex(random_bytes(16)) . '.bin'; $gml = '';
    $svar = tg_laast($bid, function () use ($bid, $id, $kjent, $del, $ny, $n, $sjekk, $meta, $mini, &$gml): array {
        $r = rad('SELECT v, n, fil, sjekk, slettet FROM tg_tegninger WHERE bruker_id = ? AND id = ?', [$bid, $id]); $naa = $r ? (int)$r['v'] : 0;
        if ($r && !$r['slettet'] && $r['sjekk'] === $sjekk) return [200, ['ok' => true, 'v' => $naa, 'brukt' => tg_grense($bid)[0]]]; // sendt før, men svaret kom aldri fram
        if ($naa !== $kjent) return [409, ['ok' => false, 'konflikt' => true, 'v' => $naa, 'slettet' => (bool)($r['slettet'] ?? false), 'feil' => 'Endret fra en annen enhet.']];
        [$brukt, $maks] = tg_grense($bid);
        if ($brukt - ($r && !$r['slettet'] ? (int)$r['n'] : 0) + $n > $maks || (!$r && (int)verdi('SELECT COUNT(*) FROM tg_tegninger WHERE bruker_id = ? AND slettet = 0', [$bid]) >= TG_MAKS_ANTALL))
            return [413, ['ok' => false, 'full' => true, 'feil' => 'Kontoen er full.']];
        if (!rename($del, tg_filsti($ny))) throw new RuntimeException('kunne ikke flytte filen på plass');
        try {
            q('INSERT INTO tg_tegninger (bruker_id, id, v, rev, n, sjekk, fil, meta, mini, slettet, tid) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)
               ON DUPLICATE KEY UPDATE v = VALUES(v), rev = VALUES(rev), n = VALUES(n), sjekk = VALUES(sjekk), fil = VALUES(fil), meta = VALUES(meta), mini = VALUES(mini), slettet = 0, tid = VALUES(tid)',
                [$bid, $id, $naa + 1, tg_nesterev($bid), $n, $sjekk, $ny, $meta, $mini, time()]);
        } catch (Throwable $e) { tg_fjern($ny); throw $e; }
        $gml = $r ? (string)$r['fil'] : '';
        return [200, ['ok' => true, 'v' => $naa + 1, 'brukt' => tg_grense($bid)[0]]];
    });
    @unlink($del); tg_fjern($gml);
    tg_json($svar[1], $svar[0]);
}
function tg_slett(): never {
    $b = tg_hvem(); $bid = (int)$b['id']; $inn = tg_inn(2000); $id = tg_id($inn->id ?? null); $kjent = (int)($inn->kjent ?? 0); $gml = '';
    $svar = tg_laast($bid, function () use ($bid, $id, $kjent, &$gml): array {
        $r = rad('SELECT v, fil, slettet FROM tg_tegninger WHERE bruker_id = ? AND id = ?', [$bid, $id]);
        if (!$r || $r['slettet']) return [200, ['ok' => true, 'v' => $r ? (int)$r['v'] : 0]];
        // Er den tegnet videre på en annen enhet, slettes den ikke. Da har ikke den som slettet, sett hvordan den er nå.
        if ((int)$r['v'] !== $kjent) return [409, ['ok' => false, 'konflikt' => true, 'v' => (int)$r['v'], 'feil' => 'Endret fra en annen enhet.']];
        q('UPDATE tg_tegninger SET slettet = 1, v = v + 1, rev = ?, n = 0, sjekk = "", fil = "", meta = NULL, mini = NULL, tid = ? WHERE bruker_id = ? AND id = ?', [tg_nesterev($bid), time(), $bid, $id]);
        $gml = (string)$r['fil'];
        return [200, ['ok' => true, 'v' => $kjent + 1]];
    });
    tg_fjern($gml);
    tg_json($svar[1], $svar[0]);
}
function tg_status(): never {
    $f = tg_mappe() . '/opp-0-' . bin2hex(random_bytes(16)) . '.del';
    $ok = @file_put_contents($f, 'x') === 1; @unlink($f);
    tg_json(['ok' => true, 'tjeneste' => 'tegninger', 'mappe' => $ok]);
}

try {
    $gjor = (string)($_GET['gjor'] ?? '');
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
        tg_cors(true);
        header('Access-Control-Allow-Methods: GET, POST');
        header('Access-Control-Allow-Headers: Content-Type');
        header('Access-Control-Max-Age: 86400');
        http_response_code(204);
        exit;
    }
    // Riktig Origin på alt som skriver, hindrer andre sider i å gjøre noe for brukeren.
    tg_cors(er_post());
    start_okt();
    tg_tabeller();
    ko_tabeller();
    if (er_post()) match ($gjor) { 'bit' => tg_bit(), 'ferdig' => tg_ferdig(), 'slett' => tg_slett(), default => null };
    else match ($gjor) { 'liste' => tg_liste(), 'mini' => tg_mini(), 'hent' => tg_hent(), 'status' => tg_status(), default => null };
    tg_json(['ok' => false, 'feil' => 'Finnes ikke.'], 404);
} catch (Throwable $e) {
    error_log('tegninger: ' . $e->getMessage());
    tg_json(['ok' => false, 'feil' => 'Noe gikk galt på serveren. Prøv igjen om litt.'], 500);
}
