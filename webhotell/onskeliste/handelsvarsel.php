<?php
// E-post når «Ekte handel» på skuff.no/trading kjøper eller selger.
//
// Siden handler i nettleseren og kan ikke sende e-post selv. Den sender derfor handlene hit, og denne tjenesten sender
// e-posten. Ligger sammen med ønskelisten fordi databasen og e-posten finnes her (som tilbudsvarsel.php), og låner
// bare oppsett, database og bremse fra app/lib.php. Tabellene heter hv_*.
//
//   POST gjor=meld     fra siden: e-postadresse og en nøkkel nettleseren har laget. Sender en e-post med lenke.
//   GET  ?a=…&k=…      siden mottakeren kommer til fra e-posten: bekrefter med en knapp, eller stopper varslene.
//   POST gjor=status   fra siden: er nøkkelen bekreftet?
//   POST gjor=send     fra siden: handlene som er gjort. Sender én e-post med dem.
//   POST gjor=prove    fra siden: sender en prøve-e-post.
//   POST gjor=stopp    fra siden: sletter nøkkelen og adressen.
//
// Sikkerhet: e-post sendes bare til en adresse som er bekreftet fra innboksen, og bare av den som har nøkkelen. Nøkkelen
// ligger i nettleseren som slo på varselet, og her bare som SHA-256. E-posten settes sammen her av tall og korte
// tekster med et snevert tegnsett, så tjenesten ikke kan brukes til å sende lenker eller fri tekst. Det er bremser per
// adresse, per nøkkel og per IP. Adressene finnes bare i databasen: aldri i svar, logger eller på GitHub.
// Nøklene til børsen kommer aldri hit.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';

const HV_SIDE = 'https://skuff.no/trading/#ekte';
const HV_OPPHAV = ['https://skuff.no', 'https://www.skuff.no'];
const HV_MAKS_PER_ADRESSE = 5;      // nøkler (enheter) per e-postadresse
const HV_MAKS_HANDLER = 20;         // handler i én e-post
const HV_UBEKREFTET_DAGER = 7;
const HV_HUSK_SENDT_DAGER = 30;     // samme handel sendes ikke to ganger
const HV_VALUTAER = ['USDT', 'USDC'];

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

function hv_tabeller(): void {
    try {
        if ((int)verdi('SELECT v FROM ol_meta WHERE k = "hv_skjema"') >= 1) return;
    } catch (PDOException $e) { /* ønskelistens tabeller finnes ikke ennå */ }
    sjekk_skjema();
    $m = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    db()->exec("CREATE TABLE IF NOT EXISTS hv_mottakere (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, epost VARCHAR(190) NOT NULL, salt CHAR(16) NOT NULL,
        nokkel CHAR(64) NOT NULL, bekreftet TINYINT NOT NULL DEFAULT 0, opprettet INT UNSIGNED NOT NULL,
        UNIQUE KEY (nokkel), KEY (epost)) $m");
    db()->exec("CREATE TABLE IF NOT EXISTS hv_sendt (
        mottaker INT UNSIGNED NOT NULL, handel CHAR(40) NOT NULL, tid INT UNSIGNED NOT NULL,
        PRIMARY KEY (mottaker, handel), KEY (tid)) $m");
    q("REPLACE INTO ol_meta (k, v) VALUES ('hv_skjema', '1')");
}

function hv_json(array $d, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// Bare siden på skuff.no får bruke tjenesten fra en nettleser.
function hv_cors(): void {
    $opphav = $_SERVER['HTTP_ORIGIN'] ?? '';
    $tillatt = array_merge(HV_OPPHAV, array_filter([(string)cfg('varsel_opphav')]));
    if (in_array($opphav, $tillatt, true)) { header('Access-Control-Allow-Origin: ' . $opphav); header('Vary: Origin'); }
    elseif ($opphav !== '') hv_json(['ok' => false, 'feil' => 'Dette gjøres fra skuff.no/trading.'], 403);
}

// Lenken i e-postene: nummeret til mottakeren og en nøkkel som bare serveren kan regne ut.
function hv_lenkenokkel(array $m): string { return substr(hemmelig('hv|' . $m['id'] . '|' . $m['salt']), 0, 40); }
function hv_lenke(array $m): string {
    $rot = rtrim((string)(cfg('url') ?: 'https://onskeliste.skuff.no'), '/');
    return $rot . '/handelsvarsel.php?a=' . $m['id'] . '&k=' . hv_lenkenokkel($m);
}
function hv_fra_lenke(): ?array {
    $id = (string)($_POST['a'] ?? $_GET['a'] ?? '');
    $k = (string)($_POST['k'] ?? $_GET['k'] ?? '');
    if (!ctype_digit($id) || strlen($id) > 10 || $k === '') return null;
    $m = rad('SELECT * FROM hv_mottakere WHERE id = ?', [(int)$id]);
    return $m && hash_equals(hv_lenkenokkel($m), $k) ? $m : null;
}
// Nøkkelen nettleseren har: 64 heksadesimale tegn. Her ligger bare SHA-256 av den.
function hv_nokkel_inn(): ?string {
    $n = post('nokkel', 64);
    return preg_match('/^[a-f0-9]{64}$/', $n) ? hash('sha256', $n) : null;
}
function hv_fra_nokkel(): ?array {
    $h = hv_nokkel_inn();
    return $h === null ? null : rad('SELECT * FROM hv_mottakere WHERE nokkel = ?', [$h]);
}
function hv_slett(int $id): void {
    q('DELETE FROM hv_sendt WHERE mottaker = ?', [$id]);
    q('DELETE FROM hv_mottakere WHERE id = ?', [$id]);
}

function hv_epost(string $til, string $emne, string $tekst, string $stopplenke): bool {
    if (!filter_var($til, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $til . $emne)) return false;
    if (cfg('epost_logg')) { file_put_contents(cfg('epost_logg'), "TIL: $til\nEMNE: $emne\n$tekst\n-----\n", FILE_APPEND); return true; }
    $fra = cfg('epost_fra');
    $hoder = [
        'From: ' . mb_encode_mimeheader('Trading på skuff.no') . " <$fra>",
        'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit',
        'List-Unsubscribe: <' . $stopplenke . '>', 'Auto-Submitted: auto-generated',
    ];
    return @mail($til, mb_encode_mimeheader($emne), $tekst, implode("\r\n", $hoder), '-f' . $fra);
}

// ---------- Tall og tekst i e-posten ----------

function hv_tall(float $x, int $des = 2): string { return ($x < 0 ? '−' : '') . number_format(abs($x), $des, ',', ' '); }
function hv_fortegn(float $x, int $des = 2): string { return ($x > 0 ? '+' : ($x < 0 ? '−' : '')) . number_format(abs($x), $des, ',', ' '); }
function hv_pris(float $p): string { $a = abs($p); return hv_tall($p, $a >= 100 ? 2 : ($a >= 1 ? 4 : 6)); }
function hv_antall(float $x): string {
    $s = number_format($x, 8, ',', ' ');
    return str_contains($s, ',') ? rtrim(rtrim($s, '0'), ',') : $s;
}
function hv_tid(int $ms): string {
    $mnd = ['jan.', 'feb.', 'mars', 'april', 'mai', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'des.'];
    $d = (new DateTimeImmutable('@' . intdiv($ms, 1000)))->setTimezone(new DateTimeZone('Europe/Oslo'));
    return (int)$d->format('j') . '. ' . $mnd[(int)$d->format('n') - 1] . ' kl. ' . $d->format('H:i');
}
// Korte tekster fra siden (navnet på strategien, grunnen til handelen): bare vanlige tegn, og ingenting som kan bli en lenke.
function hv_tekst(mixed $v, int $maks): string {
    if (!is_scalar($v)) return '';
    $s = (string)preg_replace('/[^\p{L}\p{N} .,:;%+\-–·()«»\']+/u', ' ', (string)$v);
    $s = (string)preg_replace('/\.(?=\p{L})/u', '. ', $s);          // «eksempel.no» blir ikke en adresse
    $s = (string)preg_replace('/(https?|www)\b/iu', ' ', $s);
    return mb_substr(trim((string)preg_replace('/\s+/u', ' ', $s)), 0, $maks);
}
function hv_num(mixed $v, float $min, float $maks): ?float {
    if (!is_int($v) && !is_float($v)) return null;
    $x = (float)$v;
    return is_finite($x) && $x >= $min && $x <= $maks ? $x : null;
}

// Én handel fra siden, kontrollert felt for felt. null hvis noe ikke stemmer.
function hv_les_handel(mixed $h): ?array {
    if (!is_array($h)) return null;
    $side = $h['side'] ?? '';
    $mynt = is_string($h['mynt'] ?? null) ? $h['mynt'] : '';
    $valuta = $h['valuta'] ?? '';
    $id = is_string($h['id'] ?? null) ? $h['id'] : '';
    $tid = hv_num($h['tid'] ?? null, 1.6e12, (time() + 86400) * 1000.0);
    $antall = hv_num($h['antall'] ?? null, 1e-12, 1e12);
    $pris = hv_num($h['pris'] ?? null, 1e-12, 1e12);
    $verdi = hv_num($h['verdi'] ?? null, 0, 1e12);
    if (!in_array($side, ['kjop', 'selg'], true) || !preg_match('/^[A-Z0-9]{2,12}$/', $mynt) || !in_array($valuta, HV_VALUTAER, true)
        || !preg_match('/^[A-Za-z0-9_.:|-]{1,80}$/', $id) || $tid === null || $antall === null || $pris === null || $verdi === null) return null;
    return [
        'side' => $side, 'mynt' => $mynt, 'valuta' => $valuta, 'tid' => (int)$tid, 'antall' => $antall, 'pris' => $pris, 'verdi' => $verdi,
        'gebyr' => hv_num($h['gebyr'] ?? null, 0, 1e9), 'resultat' => hv_num($h['resultat'] ?? null, -1e12, 1e12), 'pst' => hv_num($h['pst'] ?? null, -1, 1000),
        'stopp' => hv_num($h['stopp'] ?? null, 1e-12, 1e12), 'mal' => hv_num($h['mal'] ?? null, 1e-12, 1e12),
        'strategi' => hv_tekst($h['strategi'] ?? '', 90), 'grunn' => hv_tekst($h['grunn'] ?? '', 140),
        'merke' => sha1($id . '|' . (int)$tid . '|' . $side . '|' . $mynt),
    ];
}

function hv_handel_tekst(array $h): string {
    $l = [($h['side'] === 'kjop' ? 'KJØP ' : 'SALG ') . $h['mynt'] . ' · ' . hv_tid($h['tid'])];
    $l[] = hv_antall($h['antall']) . ' ' . $h['mynt'] . ' til kurs ' . hv_pris($h['pris']) . ' = ' . hv_tall($h['verdi']) . ' ' . $h['valuta']
        . ($h['gebyr'] !== null ? ' (gebyr ' . hv_tall($h['gebyr']) . ' USD)' : '');
    if ($h['side'] === 'selg' && $h['resultat'] !== null) {
        $l[] = 'Resultat etter gebyrer: ' . hv_fortegn($h['resultat']) . ' USD' . ($h['pst'] !== null ? ' (' . hv_fortegn($h['pst'] * 100) . ' %)' : '');
    }
    if ($h['strategi'] !== '') $l[] = 'Strategi: ' . $h['strategi'];
    if ($h['grunn'] !== '') $l[] = 'Grunn: ' . $h['grunn'];
    if ($h['side'] === 'kjop' && $h['stopp'] !== null) $l[] = 'Stopp: ' . hv_pris($h['stopp']) . ($h['mal'] !== null ? ' · kursmål: ' . hv_pris($h['mal']) : '');
    return implode("\n", $l);
}
function hv_emne(array $handler): string {
    if (count($handler) === 1) {
        $h = $handler[0];
        if ($h['side'] === 'kjop') return 'Ekte handel: kjøpte ' . $h['mynt'] . ' for ' . hv_tall($h['verdi']) . ' ' . $h['valuta'];
        return 'Ekte handel: solgte ' . $h['mynt'] . ($h['resultat'] !== null ? ' (' . hv_fortegn($h['resultat']) . ' USD)' : '');
    }
    $liste = fn(array $a) => count($a) > 1 ? implode(', ', array_slice($a, 0, -1)) . ' og ' . end($a) : ($a[0] ?? '');
    $deler = [];
    foreach (['kjop' => 'kjøpte ', 'selg' => 'solgte '] as $side => $ord) {
        $m = array_values(array_unique(array_map(fn($h) => $h['mynt'], array_filter($handler, fn($h) => $h['side'] === $side))));
        if ($m) $deler[] = $ord . $liste(count($m) > 4 ? array_merge(array_slice($m, 0, 3), [(count($m) - 3) . ' til']) : $m);
    }
    return 'Ekte handel: ' . implode(', ', $deler);
}
function hv_bunn(array $m): string {
    return "\n\n–\nDu får denne e-posten fordi varsel om handler er slått på i «Ekte handel» på skuff.no/trading.\n"
        . "Stopp varslene: " . hv_lenke($m) . "\n";
}

// ---------- Fra siden ----------

function hv_meld(): never {
    $epost = mb_strtolower(post('epost', 190), 'UTF-8');
    $hash = hv_nokkel_inn();
    if ($hash === null) hv_json(['ok' => false, 'feil' => 'Mangler nøkkel.'], 400);
    if (!filter_var($epost, FILTER_VALIDATE_EMAIL) || strlen($epost) > 190) hv_json(['ok' => false, 'feil' => 'E-postadressen ser ikke riktig ut.'], 400);
    $m = rad('SELECT * FROM hv_mottakere WHERE nokkel = ?', [$hash]);
    if ($m && $m['epost'] === $epost && $m['bekreftet']) hv_json(['ok' => true, 'bekreftet' => true]);
    if (!bremse('hv-meld-ip|' . ip_hash(), 10, 3600) || !bremse('hv-meld|' . $epost, 5, 86400)) {
        hv_json(['ok' => false, 'feil' => 'Det er sendt mange forespørsler herfra. Prøv igjen senere.'], 429);
    }
    if ($m) {
        // Samme nettleser, ny adresse (eller ny e-post med lenken): start på nytt med ny lenkenøkkel.
        q('UPDATE hv_mottakere SET epost = ?, salt = ?, bekreftet = 0, opprettet = ? WHERE id = ?', [$epost, bin2hex(random_bytes(8)), time(), $m['id']]);
        q('DELETE FROM hv_sendt WHERE mottaker = ?', [$m['id']]);
    } else {
        q('DELETE FROM hv_mottakere WHERE epost = ? AND bekreftet = 0 AND opprettet < ?', [$epost, time() - 3600]);
        if ((int)verdi('SELECT COUNT(*) FROM hv_mottakere WHERE epost = ?', [$epost]) >= HV_MAKS_PER_ADRESSE) {
            hv_json(['ok' => false, 'feil' => 'Denne adressen har allerede varsel på ' . HV_MAKS_PER_ADRESSE . ' enheter. Stopp ett av dem med lenken i en av e-postene.'], 400);
        }
        q('INSERT INTO hv_mottakere (epost, salt, nokkel, opprettet) VALUES (?, ?, ?, ?)', [$epost, bin2hex(random_bytes(8)), $hash, time()]);
    }
    $m = rad('SELECT * FROM hv_mottakere WHERE nokkel = ?', [$hash]);
    $lenke = hv_lenke($m);
    // Må bekreftes fra innboksen, så ingen kan melde på andre. Bekreftelsen er en knapp på siden, ikke selve lenken:
    // da slår den ikke til av seg selv når et e-postprogram åpner lenker for å sjekke dem.
    $sendt = hv_epost($epost, 'Bekreft e-post om handler fra skuff.no/trading',
        "Hei!\n\nNoen, forhåpentlig du, har bedt om e-post hver gang «Ekte handel» på skuff.no/trading kjøper eller selger.\n\n"
        . "Åpne denne siden og trykk «Bekreft»:\n" . $lenke . "\n\n"
        . "Var det ikke deg, trenger du ikke å gjøre noe. Da sendes det ingen flere e-poster, og adressen slettes etter "
        . HV_UBEKREFTET_DAGER . " dager.\n\n–\nTrading på skuff.no\n", $lenke);
    if (!$sendt) hv_json(['ok' => false, 'feil' => 'Klarte ikke å sende e-posten. Prøv igjen om litt.'], 502);
    hv_json(['ok' => true, 'bekreftet' => false]);
}

function hv_send(array $m): never {
    if (!$m['bekreftet']) hv_json(['ok' => false, 'feil' => 'Adressen er ikke bekreftet ennå.', 'bekreftet' => false], 403);
    $inn = json_decode(post('handler', 60000), true);
    if (!is_array($inn) || !$inn || !array_is_list($inn)) hv_json(['ok' => false, 'feil' => 'Mangler handler.'], 400);
    $handler = []; $sett = [];
    foreach (array_slice($inn, 0, HV_MAKS_HANDLER) as $r) {
        $h = hv_les_handel($r);
        if ($h === null) hv_json(['ok' => false, 'feil' => 'En av handlene kunne ikke leses.'], 400);
        if (isset($sett[$h['merke']])) continue;
        $sett[$h['merke']] = true;
        $handler[] = $h;
    }
    // Det som alt er sendt, sendes ikke igjen (siden prøver på nytt når den ikke fikk svar). Hver handel merkes som
    // sendt før e-posten går, så to forespørsler samtidig ikke gir to e-poster. Går ikke e-posten, fjernes merkene igjen.
    $nye = [];
    foreach ($handler as $h) {
        if (q('INSERT IGNORE INTO hv_sendt (mottaker, handel, tid) VALUES (?, ?, ?)', [$m['id'], $h['merke'], time()])->rowCount() === 1) $nye[] = $h;
    }
    if (!$nye) hv_json(['ok' => true, 'sendt' => 0, 'kjent' => count($handler)]);
    $angre = function () use ($m, $nye): void { foreach ($nye as $h) q('DELETE FROM hv_sendt WHERE mottaker = ? AND handel = ?', [$m['id'], $h['merke']]); };
    if (!bremse('hv-send-time|' . $m['id'], 20, 3600) || !bremse('hv-send|' . $m['id'], 100, 86400)) {
        $angre();
        hv_json(['ok' => false, 'feil' => 'Det er sendt mange e-poster den siste tiden. Resten kommer senere.', 'vent' => true], 429);
    }
    usort($nye, fn($a, $b) => $a['tid'] <=> $b['tid']);
    $sum = json_decode(post('sum', 400), true);
    $verdi = is_array($sum) ? hv_num($sum['verdi'] ?? null, 0, 1e12) : null;
    $satt = is_array($sum) ? hv_num($sum['inn'] ?? null, 0, 1e12) : null;
    $tekst = "Hei!\n\n«Ekte handel» på skuff.no/trading har " . (count($nye) === 1 ? ($nye[0]['side'] === 'kjop' ? 'kjøpt' : 'solgt') : 'gjort ' . count($nye) . ' handler')
        . " på Binance-kontoen din:\n\n" . implode("\n\n", array_map('hv_handel_tekst', $nye)) . "\n\n"
        . ($verdi !== null && $satt !== null ? 'Oppsettene dine er nå verdt ' . hv_tall($verdi) . ' USD. Satt inn: ' . hv_tall($satt) . " USD.\n\n" : '')
        . "Se alt: " . HV_SIDE . "\n\n"
        . "E-posten sendes av siden mens den er åpen. Slår en stopp inn hos Binance mens siden er lukket, kommer e-posten neste gang du åpner siden.";
    if (!hv_epost($m['epost'], hv_emne($nye), $tekst . hv_bunn($m), hv_lenke($m))) { $angre(); hv_json(['ok' => false, 'feil' => 'Klarte ikke å sende e-posten.'], 502); }
    if (random_int(1, 20) === 1) {
        q('DELETE FROM hv_sendt WHERE tid < ?', [time() - HV_HUSK_SENDT_DAGER * 86400]);
        q('DELETE FROM hv_mottakere WHERE bekreftet = 0 AND opprettet < ?', [time() - HV_UBEKREFTET_DAGER * 86400]);
    }
    hv_json(['ok' => true, 'sendt' => count($nye), 'kjent' => count($handler) - count($nye)]);
}

function hv_prove(array $m): never {
    if (!$m['bekreftet']) hv_json(['ok' => false, 'feil' => 'Adressen er ikke bekreftet ennå.', 'bekreftet' => false], 403);
    if (!bremse('hv-prove|' . $m['id'], 5, 86400)) hv_json(['ok' => false, 'feil' => 'Det er sendt flere prøver i dag. Prøv igjen i morgen.'], 429);
    $ok = hv_epost($m['epost'], 'Prøve: e-post om handler virker',
        "Hei!\n\nDette er en prøve fra «Ekte handel» på skuff.no/trading. Slik e-post får du hver gang siden kjøper eller selger.\n\n"
        . "E-posten sendes av siden mens den er åpen. Slår en stopp inn hos Binance mens siden er lukket, kommer e-posten neste gang du åpner siden."
        . hv_bunn($m), hv_lenke($m));
    hv_json($ok ? ['ok' => true] : ['ok' => false, 'feil' => 'Klarte ikke å sende e-posten.'], $ok ? 200 : 502);
}

function hv_fra_siden(string $gjor): never {
    hv_cors();
    if (!bremse('hv-ip|' . ip_hash(), 600, 3600)) hv_json(['ok' => false, 'feil' => 'For mange forespørsler. Prøv igjen senere.', 'vent' => true], 429);
    if ($gjor === 'meld') hv_meld();
    $m = hv_fra_nokkel();
    // Nøkkelen er ukjent: varselet er stoppet (med lenken i en e-post) eller aldri laget.
    if (!$m) hv_json(['ok' => false, 'feil' => 'Varselet finnes ikke lenger.', 'ukjent' => true], 404);
    if ($gjor === 'status') hv_json(['ok' => true, 'bekreftet' => (bool)$m['bekreftet']]);
    if ($gjor === 'send') hv_send($m);
    if ($gjor === 'prove') hv_prove($m);
    if ($gjor === 'stopp') { hv_slett((int)$m['id']); hv_json(['ok' => true]); }
    hv_json(['ok' => false, 'feil' => 'Ukjent forespørsel.'], 400);
}

// ---------- Siden mottakeren kommer til fra e-posten ----------

function hv_minside(): never {
    header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
    header('Content-Type: text/html; charset=utf-8');
    $m = hv_fra_lenke();
    $melding = '';
    if ($m && er_post()) {
        $gjor = (string)($_POST['gjor'] ?? '');
        if ($gjor === 'bekreft') {
            q('UPDATE hv_mottakere SET bekreftet = 1 WHERE id = ?', [$m['id']]);
            $m['bekreftet'] = 1;
            $melding = 'Takk! Adressen er bekreftet. Du får e-post hver gang «Ekte handel» kjøper eller selger.';
        } elseif ($gjor === 'slett') {
            hv_slett((int)$m['id']);
            $m = null;
            $melding = 'Varslene er stoppet, og e-postadressen din er slettet. Du får ingen flere e-poster.';
        }
    }
    echo '<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="robots" content="noindex"><title>E-post om handler</title><style>'
        . ':root{--bg:#f5f1eb;--fg:#26221e;--muted:#746a60;--line:#e2d9cd;--card:#fffdf9;--accent:#b4623a}'
        . '@media (prefers-color-scheme:dark){:root{--bg:#1c1917;--fg:#f1ece4;--muted:#a69b8f;--line:#3a342e;--card:#26221e;--accent:#e08a5c}}'
        . 'body{margin:0;background:var(--bg);color:var(--fg);font:17px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}'
        . 'main{max-width:34rem;margin:0 auto;padding:1.5rem 1.2rem 3rem}h1{font-size:1.8rem;margin:.6rem 0}a{color:var(--accent)}'
        . '.melding{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:10px;padding:.8rem 1rem}'
        . 'form{margin:1rem 0}button{font:inherit;border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:999px;padding:.55rem 1.2rem;cursor:pointer}'
        . 'button.hoved{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}.fare{color:var(--muted);margin-top:2.5rem}'
        . '</style></head><body><main><p><a href="' . e(HV_SIDE) . '">← Trading</a></p><h1>E-post om handler</h1>';
    if ($melding !== '') echo '<p class="melding" role="status">' . e($melding) . '</p>';
    if (!$m) {
        if ($melding === '') echo '<p>Lenken virker ikke lenger. Varselet kan være stoppet. Du kan slå det på igjen under «Ekte handel» på <a href="' . e(HV_SIDE) . '">skuff.no/trading</a>.</p>';
        echo '</main></body></html>';
        exit;
    }
    $skjult = '<input type="hidden" name="a" value="' . e($m['id']) . '"><input type="hidden" name="k" value="' . e(hv_lenkenokkel($m)) . '">';
    if (!$m['bekreftet']) {
        echo '<p>Vil du ha e-post til <strong>' . e($m['epost']) . '</strong> hver gang «Ekte handel» på skuff.no/trading kjøper eller selger?</p>'
            . '<form method="post">' . $skjult . '<input type="hidden" name="gjor" value="bekreft"><button class="hoved">Bekreft</button></form>'
            . '<p>Var det ikke du som ba om dette, kan du lukke siden. Da sendes det ingenting.</p>';
    } else {
        echo '<p>E-post om handler sendes til <strong>' . e($m['epost']) . '</strong>. Gå tilbake til <a href="' . e(HV_SIDE) . '">skuff.no/trading</a>: der står det at varselet er på.</p>';
    }
    echo '<form method="post" class="fare">' . $skjult . '<input type="hidden" name="gjor" value="slett"><p>Vil du ikke ha disse e-postene?</p><button>Stopp varslene og slett adressen min</button></form>'
        . '</main></body></html>';
    exit;
}

// ---------- Fordeling ----------

try {
    hv_tabeller();
    $gjor = (string)($_POST['gjor'] ?? '');
    if (er_post() && in_array($gjor, ['meld', 'status', 'send', 'prove', 'stopp'], true)) hv_fra_siden($gjor);
    hv_minside();
} catch (Throwable $e) {
    error_log('handelsvarsel: ' . $e->getMessage());
    if (!headers_sent()) http_response_code(500);
    echo 'Noe gikk galt. Prøv igjen om litt.';
}
