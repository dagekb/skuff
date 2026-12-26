<?php
defined('OL') or exit;
// Tar imot et ønske fra bokmerket, «Del»-menyen på mobilen eller en knapp i en nettbutikk.
require_once __DIR__ . '/../hent.php';
$side['tittel'] = 'Legg i ønskeliste';
$side['noindex'] = true;
$side['klasse'] = 'slim';

// «Del» på Android legger ofte lenken i tekstfeltet.
$url = trim((string)($_GET['url'] ?? ''));
$tekst = trim((string)($_GET['tekst'] ?? ''));
if ($url === '' && preg_match('~https?://\S+~i', $tekst, $m)) $url = $m[0];
$tittel = mb_substr(trim((string)($_GET['tittel'] ?? '')), 0, 200);
$url = mb_substr($url, 0, 1000);
// Bokmerket leser pris og bilde i nettleseren til den som handler, for noen butikker slipper ikke tjenesten inn.
$pris = tolk_pris(mb_substr((string)($_GET['pris'] ?? ''), 0, 30));
$bildeurl = trim((string)($_GET['bilde'] ?? ''));
if (strlen($bildeurl) > 1000 || !preg_match('~^https?://~i', $bildeurl)) $bildeurl = '';
$popup = !empty($_GET['popup']);
$inn = array_filter(['url' => $url, 'tittel' => $tittel, 'pris' => $pris, 'bilde' => $bildeurl, 'popup' => $popup ? 1 : null]);

if (!bruker()) {
    $_SESSION['etter_inn'] = url('legg-til/') . ($inn ? '?' . http_build_query($inn) : '');
    flash('Logg inn for å legge ønsket i listen din.', 'info');
    redirect('logginn/');
}
$b = bruker();
$lister = q('SELECT id, kode, navn FROM ol_lister WHERE bruker_id = ? ORDER BY endret DESC', [$b['id']])->fetchAll();
if (!$lister) {
    $_SESSION['legg_til'] = $inn;
    flash('Lag en liste først, så legger vi ønsket inn etterpå.', 'info');
    redirect('ny/');
}
unset($_SESSION['legg_til']);

if (er_post()) {
    $l = min_liste(post('liste', 16));
    $o = onske_fra_skjema();
    $bilde = '';
    $bildeurl = post('bildeurl', 1000);
    if (($o['lenke'] !== '' || $bildeurl !== '') && bremse('hent|' . ip_hash(), 60, 3600)) {
        if ($bildeurl !== '') $bilde = lagre_bilde_fra_url($bildeurl);
        $trengs = $o['lenke'] !== '' && (post('navn', 200) === '' || $o['pris'] === null || $bilde === '');
        $svar = !$trengs ? null : trygg_hent($o['lenke'], 2 * 1024 * 1024);
        if ($svar && stripos($svar['type'], 'html') !== false) {
            $info = tolk_produktside($svar['body'], $svar['url']);
            if (post('navn', 200) === '' && $info['name'] !== '') $o['navn'] = $info['name'];
            if ($o['pris'] === null) $o['pris'] = $info['price'];
            if ($bilde === '' && $info['image'] !== '') $bilde = lagre_bilde_fra_url($info['image']);
        }
    }
    if ($o['navn'] === '') { flash('Skriv hva du ønsker deg, eller lim inn en lenke.', 'error'); redirect('legg-til/?' . http_build_query($inn)); }
    if ((int)verdi('SELECT COUNT(*) FROM ol_onsker WHERE liste_id = ?', [$l['id']]) >= 300) { flash('Listen er full (300 ønsker).', 'error'); redirect('legg-til/?' . http_build_query($inn)); }
    $pos = (int)verdi('SELECT COALESCE(MAX(pos), 0) + 1 FROM ol_onsker WHERE liste_id = ?', [$l['id']]);
    q('INSERT INTO ol_onsker (liste_id, pos, navn, lenke, pris, merknad, bilde) VALUES (?, ?, ?, ?, ?, ?, ?)', [$l['id'], $pos, $o['navn'], $o['lenke'], $o['pris'], $o['merknad'], $bilde]);
    q('UPDATE ol_lister SET endret = NOW() WHERE id = ?', [$l['id']]);
    $_SESSION['lagt_til'] = ['navn' => $o['navn'], 'liste' => $l['navn'], 'kode' => $l['kode']];
    redirect('legg-til/?ferdig=1' . ($popup ? '&popup=1' : ''));
}

if (!empty($_GET['ferdig']) && !empty($_SESSION['lagt_til'])) {
    $f = $_SESSION['lagt_til'];
    unset($_SESSION['lagt_til']); ?>
<h1>Lagt til ✓</h1>
<p>«<?= e($f['navn']) ?>» ligger nå i <strong><?= e($f['liste']) ?></strong>.</p>
<div class="row-actions">
<?php if ($popup): ?><button type="button" class="btn" data-close-window>Lukk vinduet</button><?php endif; ?>
<a class="btn<?= $popup ? ' btn-light' : '' ?>" href="<?= e(url('rediger/' . $f['kode'] . '/')) ?>"<?= $popup ? ' target="_blank"' : '' ?>>Åpne listen</a>
</div>
<?php
    return;
}
$valgt = (string)($_GET['liste'] ?? $lister[0]['kode']);
?>
<h1>Legg i ønskeliste</h1>
<form method="post" action="<?= e(url('legg-til/') . ($popup ? '?popup=1' : '')) ?>" class="form">
<?= csrf_felt() ?><input type="hidden" name="bildeurl" value="<?= e($bildeurl) ?>">
<div class="field"><label for="a-l">Lenke til produktet</label><input type="url" id="a-l" name="lenke" value="<?= e($url) ?>" maxlength="1000" placeholder="Lim inn lenken fra nettbutikken"></div>
<div class="field"><label for="a-n">Hva ønsker du deg?</label><input type="text" id="a-n" name="navn" value="<?= e($tittel) ?>" maxlength="200"><small><?= $bildeurl !== '' ? 'Vi prøver å ta med bildet fra butikken.' : 'Står feltet tomt, henter vi navnet fra butikken. Bilde og pris hentes når butikken slipper oss inn.' ?></small></div>
<div class="field"><label for="a-p">Pris <span class="muted">(kr)</span></label><input type="text" id="a-p" name="pris" value="<?= e($pris ?? '') ?>" inputmode="numeric" maxlength="12"></div>
<div class="field"><label for="a-m">Kommentar <span class="muted">(størrelse, farge …)</span></label><input type="text" id="a-m" name="merknad" maxlength="1000"></div>
<div class="field"><label for="a-v">Legg i listen</label><select id="a-v" name="liste"><?php foreach ($lister as $x) echo '<option value="' . e($x['kode']) . '"' . ($x['kode'] === $valgt ? ' selected' : '') . '>' . e($x['navn']) . '</option>'; ?></select></div>
<div class="row-actions"><button type="submit" class="btn btn-big">Legg til</button><a href="<?= e(url('ny/')) ?>" class="small">Lag en ny liste</a></div>
</form>
