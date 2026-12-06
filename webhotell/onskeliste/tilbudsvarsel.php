<?php
// E-postvarsel for skuff.no/tilbud: folk ber om e-post når en vare de følger med på, kommer på tilbud.
//
// Ligger sammen med ønskelisten fordi det er her databasen og e-posten finnes, men er en egen liten tjeneste.
// Den låner bare oppsett, database og bremse fra app/lib.php. Tabellene heter tv_*.
//
//   POST gjor=meld      fra skuff.no/tilbud: e-post, søkeord og butikker. Sender en e-post med bekreftelseslenke.
//   GET  ?a=…&k=…       siden der mottakeren ser, bekrefter og fjerner varslene sine. Lenken står i hver e-post.
//   POST gjor=send      fra GitHub etter dagens henting: får dagens tilbud og sender e-post om det som er nytt.
//
// Ingen andre enn mottakeren ser adressen. Den brukes bare til disse varslene og slettes når siste varsel fjernes.
declare(strict_types=1);
const OL = true;

require __DIR__ . '/app/lib.php';
require __DIR__ . '/app/skjema.php';

const TV_SIDE = 'https://skuff.no/tilbud/';
const TV_OPPHAV = ['https://skuff.no', 'https://www.skuff.no'];
const TV_MAKS_VARSLER = 25;        // per e-postadresse
const TV_MAKS_I_EPOST = 40;        // tilbud i én e-post. Resten kommer dagen etter.
const TV_MAKS_EPOSTER = 500;       // per kjøring
const TV_UBEKREFTET_DAGER = 7;
const TV_HUSK_SENDT_DAGER = 60;    // samme tilbud varsles ikke på nytt før det har vært borte så lenge
const TV_KJEDER = [
    'extra' => 'Extra', 'mega' => 'Coop Mega', 'prix' => 'Coop Prix', 'obs' => 'Obs', 'marked' => 'Coop Marked',
    'meny' => 'Meny', 'spar' => 'Spar', 'joker' => 'Joker', 'kiwi' => 'Kiwi', 'rema' => 'Rema 1000',
];

header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

function tv_tabeller(): void {
    try {
        if ((int)verdi('SELECT v FROM ol_meta WHERE k = "tv_skjema"') >= 1) return;
    } catch (PDOException $e) { /* ønskelistens tabeller finnes ikke ennå */ }
    sjekk_skjema();
    $m = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    db()->exec("CREATE TABLE IF NOT EXISTS tv_abonnenter (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, epost VARCHAR(190) NOT NULL, salt CHAR(16) NOT NULL,
        opprettet INT UNSIGNED NOT NULL, UNIQUE KEY (epost)) $m");
    db()->exec("CREATE TABLE IF NOT EXISTS tv_varsler (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, abonnent INT UNSIGNED NOT NULL, sok VARCHAR(60) NOT NULL,
        kjeder VARCHAR(120) NOT NULL DEFAULT '', bekreftet TINYINT NOT NULL DEFAULT 0, opprettet INT UNSIGNED NOT NULL,
        UNIQUE KEY (abonnent, sok, kjeder)) $m");
    db()->exec("CREATE TABLE IF NOT EXISTS tv_sendt (
        varsel INT UNSIGNED NOT NULL, tilbud CHAR(40) NOT NULL, tid INT UNSIGNED NOT NULL,
        PRIMARY KEY (varsel, tilbud), KEY (tid)) $m");
    q("REPLACE INTO ol_meta (k, v) VALUES ('tv_skjema', '1')");
}

// Lenken i e-postene: nummeret til abonnenten og en nøkkel som bare serveren kan regne ut.
function tv_nokkel(array $a): string { return substr(hemmelig('tv|' . $a['id'] . '|' . $a['salt']), 0, 40); }
function tv_lenke(array $a, string $ekstra = ''): string {
    $rot = rtrim((string)(cfg('url') ?: 'https://onskeliste.skuff.no'), '/');
    return $rot . '/tilbudsvarsel.php?a=' . $a['id'] . '&k=' . tv_nokkel($a) . $ekstra;
}
function tv_abonnent_fra_lenke(): ?array {
    $id = (string)($_POST['a'] ?? $_GET['a'] ?? '');
    $k = (string)($_POST['k'] ?? $_GET['k'] ?? '');
    if (!ctype_digit($id) || strlen($id) > 10 || $k === '') return null;
    $a = rad('SELECT * FROM tv_abonnenter WHERE id = ?', [(int)$id]);
    return $a && hash_equals(tv_nokkel($a), $k) ? $a : null;
}

// Samme forenkling som søkefeltet på siden: små bokstaver, og å/é/ö uten tegn over. Æ og ø beholdes.
function tv_enkel(string $s): string {
    $s = mb_strtolower($s, 'UTF-8');
    if (class_exists('Normalizer')) {
        $n = Normalizer::normalize($s, Normalizer::FORM_D);
        if (is_string($n)) return (string)preg_replace('/\p{Mn}+/u', '', $n);
    }
    return strtr($s, ['å' => 'a', 'é' => 'e', 'è' => 'e', 'ê' => 'e', 'ä' => 'a', 'ö' => 'o', 'ü' => 'u', 'ô' => 'o', 'á' => 'a', 'ó' => 'o', 'í' => 'i', 'ñ' => 'n', 'ç' => 'c']);
}

function tv_kjedenavn(string $kjeder): string {
    if ($kjeder === '') return 'alle butikker';
    $navn = array_map(fn($k) => TV_KJEDER[$k] ?? ucfirst($k), explode(',', $kjeder));
    return count($navn) > 1 ? implode(', ', array_slice($navn, 0, -1)) . ' og ' . end($navn) : $navn[0];
}

function tv_epost(string $til, string $emne, string $tekst, string $stopplenke): bool {
    if (!filter_var($til, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $til . $emne)) return false;
    if (cfg('epost_logg')) { file_put_contents(cfg('epost_logg'), "TIL: $til\nEMNE: $emne\n$tekst\n-----\n", FILE_APPEND); return true; }
    $fra = cfg('epost_fra');
    $hoder = [
        'From: ' . mb_encode_mimeheader('Tilbud på skuff.no') . " <$fra>",
        'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit',
        'List-Unsubscribe: <' . $stopplenke . '>', 'Auto-Submitted: auto-generated',
    ];
    return @mail($til, mb_encode_mimeheader($emne), $tekst, implode("\r\n", $hoder), '-f' . $fra);
}

function tv_json(array $d, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// ---------- Påmelding fra skuff.no/tilbud ----------

function tv_meld(): never {
    $opphav = $_SERVER['HTTP_ORIGIN'] ?? '';
    $tillatt = array_merge(TV_OPPHAV, array_filter([(string)cfg('varsel_opphav')]));
    if (in_array($opphav, $tillatt, true)) { header('Access-Control-Allow-Origin: ' . $opphav); header('Vary: Origin'); }
    elseif ($opphav !== '') tv_json(['ok' => false, 'feil' => 'Påmelding gjøres fra skuff.no/tilbud.'], 403);

    $ok = ['ok' => true, 'melding' => 'Sjekk e-posten din og trykk på lenken der for å bekrefte.'];
    if (honningkrukke()) tv_json($ok);   // roboter får samme svar, men ingenting lagres

    $epost = mb_strtolower(post('epost', 190), 'UTF-8');
    $sok = trim((string)preg_replace('/\s+/u', ' ', post('sok', 200)));
    if (!filter_var($epost, FILTER_VALIDATE_EMAIL) || strlen($epost) > 190) tv_json(['ok' => false, 'feil' => 'E-postadressen ser ikke riktig ut.'], 400);
    // Søkeordet havner i en e-post, så bare vanlige tegn slipper gjennom. Da kan det ikke brukes til å sende lenker.
    if (mb_strlen($sok) > 40 || !preg_match('/^[\p{L}\p{N} ,&%+\'-]+$/u', $sok) || mb_strlen((string)preg_replace('/[^\p{L}\p{N}]/u', '', $sok)) < 3) {
        tv_json(['ok' => false, 'feil' => 'Skriv et søkeord på 3 til 40 tegn, bare bokstaver og tall.'], 400);
    }
    $kjeder = array_values(array_unique(array_filter(explode(',', post('kjeder', 200)), fn($k) => isset(TV_KJEDER[$k]))));
    sort($kjeder);
    if (count($kjeder) === count(TV_KJEDER)) $kjeder = [];
    $kjeder = implode(',', $kjeder);

    if (!bremse('tv-ip|' . ip_hash(), 10, 3600) || !bremse('tv-epost|' . $epost, 5, 86400)) {
        tv_json(['ok' => false, 'feil' => 'Det er sendt mange forespørsler herfra. Prøv igjen senere.'], 429);
    }

    $a = rad('SELECT * FROM tv_abonnenter WHERE epost = ?', [$epost]);
    if (!$a) {
        q('INSERT INTO tv_abonnenter (epost, salt, opprettet) VALUES (?, ?, ?)', [$epost, bin2hex(random_bytes(8)), time()]);
        $a = rad('SELECT * FROM tv_abonnenter WHERE epost = ?', [$epost]);
    }
    $finnes = rad('SELECT * FROM tv_varsler WHERE abonnent = ? AND sok = ? AND kjeder = ?', [$a['id'], $sok, $kjeder]);
    $varselId = $finnes['id'] ?? null;
    if (!$finnes) {
        if ((int)verdi('SELECT COUNT(*) FROM tv_varsler WHERE abonnent = ?', [$a['id']]) >= TV_MAKS_VARSLER) {
            tv_json(['ok' => false, 'feil' => 'Denne adressen har allerede ' . TV_MAKS_VARSLER . ' varsler. Fjern noen via lenken i en av e-postene.'], 400);
        }
        q('INSERT INTO tv_varsler (abonnent, sok, kjeder, opprettet) VALUES (?, ?, ?, ?)', [$a['id'], $sok, $kjeder, time()]);
        $varselId = (int)db()->lastInsertId();
    }
    // Hvert nytt varsel må bekreftes fra innboksen, så ingen kan melde på andre.
    if (!$finnes || !$finnes['bekreftet']) {
        $lenke = tv_lenke($a);
        tv_epost($epost, "Bekreft varsel om tilbud på «{$sok}»",
            "Hei!\n\nNoen, forhåpentlig du, har bedt om e-post når «{$sok}» kommer på tilbud i " . tv_kjedenavn($kjeder) . ".\n\n"
            . "Trykk her for å bekrefte:\n" . $lenke . "&gjor=bekreft&v=" . $varselId . "\n\n"
            . "Var det ikke deg, trenger du ikke å gjøre noe. Da sendes det ingen flere e-poster, og adressen slettes etter "
            . TV_UBEKREFTET_DAGER . " dager.\n\n–\nTilbud på skuff.no\n" . TV_SIDE . "\n", $lenke);
    }
    tv_json($ok);
}

// ---------- Siden mottakeren kommer til fra e-posten ----------

function tv_minside(): never {
    header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
    header('Content-Type: text/html; charset=utf-8');
    $a = tv_abonnent_fra_lenke();
    $melding = '';
    if ($a && er_post()) {
        $gjor = (string)($_POST['gjor'] ?? '');
        if ($gjor === 'fjern' && ctype_digit((string)($_POST['varsel'] ?? ''))) {
            q('DELETE FROM tv_sendt WHERE varsel IN (SELECT id FROM tv_varsler WHERE id = ? AND abonnent = ?)', [(int)$_POST['varsel'], $a['id']]);
            q('DELETE FROM tv_varsler WHERE id = ? AND abonnent = ?', [(int)$_POST['varsel'], $a['id']]);
            $melding = 'Varselet er fjernet.';
        } elseif ($gjor === 'slett') {
            tv_slett_abonnent((int)$a['id']);
            $a = null;
            $melding = 'Alle varslene og e-postadressen din er slettet. Du får ingen flere e-poster.';
        } elseif ($gjor === 'bekreft') {
            q('UPDATE tv_varsler SET bekreftet = 1 WHERE abonnent = ?', [$a['id']]);
            $melding = 'Varslene er bekreftet.';
        }
        // Var det siste varsel som ble fjernet, er det ingen grunn til å ha adressen lenger.
        if ($a && (int)verdi('SELECT COUNT(*) FROM tv_varsler WHERE abonnent = ?', [$a['id']]) === 0) {
            tv_slett_abonnent((int)$a['id']);
            $a = null;
            $melding = 'Det siste varselet er fjernet, og e-postadressen din er slettet.';
        }
    } elseif ($a && ($_GET['gjor'] ?? '') === 'bekreft') {
        // Lenken bekrefter bare det ene varselet den ble sendt for.
        $v = ctype_digit((string)($_GET['v'] ?? '')) ? rad('SELECT * FROM tv_varsler WHERE id = ? AND abonnent = ?', [(int)$_GET['v'], $a['id']]) : null;
        if ($v && !$v['bekreftet']) q('UPDATE tv_varsler SET bekreftet = 1 WHERE id = ?', [$v['id']]);
        $melding = !$v ? 'Dette varselet finnes ikke lenger.' : 'Takk! Varselet om «' . $v['sok'] . '» er bekreftet. Du får e-post når det kommer tilbud.';
    }

    echo '<!doctype html><html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="robots" content="noindex"><title>Tilbudsvarsel</title><style>'
        . ':root{--bg:#f5f1eb;--fg:#26221e;--muted:#746a60;--line:#e2d9cd;--card:#fffdf9;--accent:#b4623a}'
        . '@media (prefers-color-scheme:dark){:root{--bg:#1c1917;--fg:#f1ece4;--muted:#a69b8f;--line:#3a342e;--card:#26221e;--accent:#e08a5c}}'
        . 'body{margin:0;background:var(--bg);color:var(--fg);font:17px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}'
        . 'main{max-width:34rem;margin:0 auto;padding:1.5rem 1.2rem 3rem}h1{font-size:1.8rem;margin:.6rem 0}a{color:var(--accent)}'
        . '.melding{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:10px;padding:.8rem 1rem}'
        . 'ul{list-style:none;padding:0;margin:1rem 0}li{display:flex;gap:1rem;align-items:center;justify-content:space-between;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:.8rem 1rem;margin:.5rem 0}'
        . 'small{color:var(--muted);display:block}form{margin:0}button{font:inherit;border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:999px;padding:.45rem 1rem;cursor:pointer}'
        . 'button.hoved{background:var(--accent);border-color:var(--accent);color:#fff}.fare{color:var(--muted);margin-top:2rem}'
        . '</style></head><body><main><p><a href="' . e(TV_SIDE) . '">← Tilbud</a></p><h1>Tilbudsvarsel</h1>';
    if ($melding !== '') echo '<p class="melding" role="status">' . e($melding) . '</p>';
    if (!$a) {
        if ($melding === '') echo '<p>Lenken virker ikke lenger. Varslene kan være slettet. Du kan lage nye på <a href="' . e(TV_SIDE) . '">skuff.no/tilbud</a>.</p>';
        echo '</main></body></html>';
        exit;
    }
    $skjult = '<input type="hidden" name="a" value="' . e($a['id']) . '"><input type="hidden" name="k" value="' . e(tv_nokkel($a)) . '">';
    $varsler = q('SELECT * FROM tv_varsler WHERE abonnent = ? ORDER BY sok', [$a['id']])->fetchAll();
    echo '<p>Varsler til <strong>' . e($a['epost']) . '</strong>. Du får e-post de dagene det kommer nye tilbud.</p><ul>';
    $ubekreftet = false;
    foreach ($varsler as $v) {
        if (!$v['bekreftet']) $ubekreftet = true;
        echo '<li><div><strong>' . e($v['sok']) . '</strong><small>' . e(ucfirst(tv_kjedenavn($v['kjeder']))) . ($v['bekreftet'] ? '' : ' · ikke bekreftet') . '</small></div>'
            . '<form method="post">' . $skjult . '<input type="hidden" name="gjor" value="fjern"><input type="hidden" name="varsel" value="' . e($v['id']) . '"><button>Fjern</button></form></li>';
    }
    echo '</ul>';
    if ($ubekreftet) echo '<form method="post">' . $skjult . '<input type="hidden" name="gjor" value="bekreft"><button class="hoved">Bekreft varslene</button></form>';
    echo '<p>Nye varsler lager du på <a href="' . e(TV_SIDE) . '">skuff.no/tilbud</a>: søk etter en vare og skriv inn e-postadressen din.</p>'
        . '<form method="post" class="fare">' . $skjult . '<input type="hidden" name="gjor" value="slett"><p>Vil du ikke ha flere e-poster?</p><button>Fjern alle varslene og slett adressen min</button></form>'
        . '</main></body></html>';
    exit;
}

function tv_slett_abonnent(int $id): void {
    q('DELETE FROM tv_sendt WHERE varsel IN (SELECT id FROM tv_varsler WHERE abonnent = ?)', [$id]);
    q('DELETE FROM tv_varsler WHERE abonnent = ?', [$id]);
    q('DELETE FROM tv_abonnenter WHERE id = ?', [$id]);
}

// ---------- Utsending, startet av GitHub etter dagens henting ----------

function tv_dato(string $d): string {
    $mnd = ['jan', 'feb', 'mars', 'april', 'mai', 'juni', 'juli', 'aug', 'sep', 'okt', 'nov', 'des'];
    return preg_match('/^\d{4}-(\d\d)-(\d\d)$/', $d, $m) && isset($mnd[(int)$m[1] - 1]) ? (int)$m[2] . '. ' . $mnd[(int)$m[1] - 1] : '';
}

function tv_linje(array $t, string $idag): string {
    $tekst = '- ' . $t['navn'] . ': ' . $t['pristekst'] . ' hos ' . (TV_KJEDER[$t['kjede']] ?? ucfirst($t['kjede']));
    $ekstra = [];
    if ($t['for'] !== '') $ekstra[] = 'før ' . $t['for'];
    if ($t['spart'] > 0 && !str_starts_with($t['pristekst'], '-')) $ekstra[] = 'spar ' . $t['spart'] . ' %';
    if ($ekstra) $tekst .= ' (' . implode(', ', $ekstra) . ')';
    if ($t['start'] > $idag && tv_dato($t['start']) !== '') $tekst .= ', gjelder fra ' . tv_dato($t['start']) . (tv_dato($t['tom']) !== '' ? ' til ' . tv_dato($t['tom']) : '');
    elseif (tv_dato($t['tom']) !== '') $tekst .= ', til og med ' . tv_dato($t['tom']);
    return $tekst;
}

function tv_send(): never {
    $inn = json_decode((string)file_get_contents('php://input'), true);
    if (!is_array($inn) || !is_string($inn['nokkel'] ?? null) || !hash_equals((string)cfg('db_pass'), $inn['nokkel'])) {
        sleep(2);
        tv_json(['ok' => false, 'feil' => 'Feil nøkkel.'], 403);
    }
    if (!is_array($inn['tilbud'] ?? null)) tv_json(['ok' => false, 'feil' => 'Mangler tilbud.'], 400);
    @set_time_limit(240);
    $idag = is_string($inn['oppdatert'] ?? null) && tv_dato($inn['oppdatert']) !== '' ? $inn['oppdatert'] : date('Y-m-d');

    // Bare tekst og tall tas med videre, og ingenting med linjeskift.
    $rens = fn($v, int $maks = 160) => is_scalar($v) ? mb_substr(trim((string)preg_replace('/[\x00-\x1f\x7f]+/u', ' ', (string)$v)), 0, $maks) : '';
    $tilbud = [];
    foreach ($inn['tilbud'] as $t) {
        if (!is_array($t)) continue;
        $kjede = $rens($t['kjede'] ?? '', 20); $id = $rens($t['id'] ?? '', 100); $pris = $rens($t['pristekst'] ?? '', 40);
        $navn = $rens(($t['vare'] ?? '') !== '' ? $t['vare'] : ($t['tittel'] ?? ''));
        if ($kjede === '' || $id === '' || $pris === '' || $navn === '') continue;
        $tilbud[] = [
            'kjede' => $kjede, 'navn' => $navn, 'pristekst' => $pris, 'nokkel' => sha1("$kjede|$id|$pris"),
            'sok' => tv_enkel($rens($t['tittel'] ?? '') . ' ' . $rens($t['vare'] ?? '')),
            'for' => is_numeric($t['for'] ?? null) ? ((float)$t['for'] == (int)$t['for'] ? (int)$t['for'] . ',-' : number_format((float)$t['for'], 2, ',', '')) : '',
            'spart' => is_numeric($t['spart'] ?? null) ? (int)$t['spart'] : 0,
            'start' => $rens($t['start'] ?? '', 10), 'tom' => $rens($t['tom'] ?? '', 10),
        ];
    }

    // Rydd: ubekreftede påmeldinger, adresser uten varsler og gamle merker for sendte tilbud.
    q('DELETE FROM tv_varsler WHERE bekreftet = 0 AND opprettet < ?', [time() - TV_UBEKREFTET_DAGER * 86400]);
    q('DELETE FROM tv_abonnenter WHERE opprettet < ? AND id NOT IN (SELECT abonnent FROM tv_varsler)', [time() - 3600]);
    q('DELETE FROM tv_sendt WHERE tid < ? OR varsel NOT IN (SELECT id FROM tv_varsler)', [time() - TV_HUSK_SENDT_DAGER * 86400]);

    $sendt = $varslet = $feilet = 0;
    $abonnenter = q('SELECT * FROM tv_abonnenter WHERE id IN (SELECT abonnent FROM tv_varsler WHERE bekreftet = 1) ORDER BY id')->fetchAll();
    foreach ($abonnenter as $a) {
        if ($sendt >= TV_MAKS_EPOSTER) break;
        $deler = []; $merk = []; $ord = []; $tatt = []; $igjen = TV_MAKS_I_EPOST;
        foreach (q('SELECT * FROM tv_varsler WHERE abonnent = ? AND bekreftet = 1 ORDER BY sok', [$a['id']])->fetchAll() as $v) {
            if ($igjen <= 0) break;
            $alt = array_flip(q('SELECT tilbud FROM tv_sendt WHERE varsel = ?', [$v['id']])->fetchAll(PDO::FETCH_COLUMN));
            $sokeord = array_values(array_filter(explode(' ', tv_enkel($v['sok'])), fn($o) => $o !== ''));
            $kjeder = $v['kjeder'] === '' ? null : array_flip(explode(',', $v['kjeder']));
            $linjer = [];
            foreach ($tilbud as $t) {
                if ($igjen <= 0) break;
                if (isset($alt[$t['nokkel']]) || ($kjeder !== null && !isset($kjeder[$t['kjede']]))) continue;
                foreach ($sokeord as $o) if (!str_contains($t['sok'], $o)) continue 2;
                $merk[] = [$v['id'], $t['nokkel']];
                if (isset($tatt[$t['nokkel']])) continue;   // samme tilbud under to søkeord nevnes én gang
                $tatt[$t['nokkel']] = true;
                $linjer[] = tv_linje($t, $idag);
                $igjen--;
            }
            if ($linjer) {
                $deler[] = mb_strtoupper($v['sok'], 'UTF-8') . ' i ' . tv_kjedenavn($v['kjeder']) . "\n" . implode("\n", $linjer)
                    . "\nSe på siden: " . TV_SIDE . '?sok=' . rawurlencode($v['sok']);
                $ord[] = $v['sok'];
            }
        }
        if (!$deler) continue;
        $lenke = tv_lenke($a);
        $emne = 'Tilbud på ' . (count($ord) > 3 ? implode(', ', array_slice($ord, 0, 3)) . ' med mer' : implode(count($ord) === 2 ? ' og ' : ', ', $ord));
        $tekst = "Hei!\n\nDette er nytt på tilbud av det du følger med på:\n\n" . implode("\n\n", $deler)
            . "\n\nPrisene er hentet fra kjedenes egne tilbudssider. Sjekk prisen i butikken før du handler.\n\n–\n"
            . "Du får denne e-posten fordi du ba om varsel på skuff.no/tilbud.\nEndre eller stopp varslene: " . $lenke . "\n";
        if (!tv_epost($a['epost'], $emne, $tekst, $lenke)) { $feilet++; continue; }
        $sendt++;
        $varslet += count($tatt);
        foreach ($merk as [$varsel, $nokkel]) q('INSERT IGNORE INTO tv_sendt (varsel, tilbud, tid) VALUES (?, ?, ?)', [$varsel, $nokkel, time()]);
    }
    // Svaret havner i en åpen logg på GitHub, så det inneholder bare antall.
    tv_json(['ok' => true, 'tilbud_mottatt' => count($tilbud), 'abonnenter' => count($abonnenter), 'eposter_sendt' => $sendt, 'tilbud_varslet' => $varslet, 'eposter_feilet' => $feilet]);
}

// ---------- Fordeling ----------

try {
    tv_tabeller();
    $gjor = (string)($_GET['gjor'] ?? $_POST['gjor'] ?? '');
    if (er_post() && $gjor === 'send') tv_send();
    if (er_post() && $gjor === 'meld') tv_meld();
    tv_minside();
} catch (Throwable $e) {
    error_log('tilbudsvarsel: ' . $e->getMessage());
    if (!headers_sent()) http_response_code(500);
    echo 'Noe gikk galt. Prøv igjen om litt.';
}
