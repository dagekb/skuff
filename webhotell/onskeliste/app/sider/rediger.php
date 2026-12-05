<?php
defined('OL') or exit;
require_once __DIR__ . '/../hent.php';
require_once __DIR__ . '/../listeskjema.php';
$l = min_liste($arg[0] ?? '');
$kode = $l['kode'];
$lid = (int)$l['id'];
$her = 'rediger/' . $kode . '/';
$side['tittel'] = 'Rediger ' . $l['navn'];
$side['noindex'] = true;
$side['aktiv'] = 'yours';

// Skjemafeltene for et ønske (nytt eller eksisterende).
function onske_felter(?array $o, string $p): string {
    $o ??= ['lenke' => '', 'navn' => '', 'merknad' => '', 'pris' => null, 'antall' => 1, 'type' => 'vanlig', 'stjerne' => 0, 'bilde' => ''];
    $ny = $p === 'ny';
    ob_start(); ?>
<div class="grid-item">
<div class="field f-link"><label for="<?= $p ?>-l">Lenke til produktet <span class="muted">(valgfritt)</span></label><input type="url" id="<?= $p ?>-l" name="lenke" value="<?= e($o['lenke']) ?>" maxlength="1000" placeholder="Lim inn lenken fra nettbutikken" inputmode="url"<?= $ny ? ' data-fetch-link' : '' ?>></div>
<div class="field f-name"><label for="<?= $p ?>-n">Hva ønsker du deg?</label><input type="text" id="<?= $p ?>-n" name="navn" value="<?= e($o['navn']) ?>" maxlength="200"<?= $ny ? '' : ' required' ?>></div>
<div class="field f-note"><label for="<?= $p ?>-m">Kommentar <span class="muted">(størrelse, farge …)</span></label><input type="text" id="<?= $p ?>-m" name="merknad" value="<?= e($o['merknad']) ?>" maxlength="1000"></div>
<div class="field f-price"><label for="<?= $p ?>-p">Pris <span class="muted">(kr)</span></label><input type="text" id="<?= $p ?>-p" name="pris" value="<?= e($o['pris'] ?? '') ?>" inputmode="numeric" maxlength="12"></div>
<div class="field f-qty"><label for="<?= $p ?>-a">Antall</label><input type="number" id="<?= $p ?>-a" name="antall" value="<?= (int)$o['antall'] ?>" min="1" max="99"></div>
<div class="field f-img2"><label for="<?= $p ?>-b">Bilde <span class="muted">(valgfritt)</span></label>
  <div class="img-row"><img class="thumb thumb-small img-preview" src="<?= e(bilde_url($o['bilde'])) ?>" alt=""<?= $o['bilde'] === '' ? ' hidden' : '' ?>><input type="file" id="<?= $p ?>-b" name="bildefil" accept="image/jpeg,image/png,image/webp,image/gif"><input type="hidden" name="bilde" value=""></div></div>
<div class="field f-type"><label for="<?= $p ?>-t">Type</label><select id="<?= $p ?>-t" name="type"><?= valg(TYPER, $o['type']) ?></select></div>
<label class="check f-star"><input type="checkbox" name="stjerne" value="1"<?= $o['stjerne'] ? ' checked' : '' ?>> Ønsker meg mest</label>
</div>
<?php
    return ob_get_clean();
}

function onske_li(array $o, string $kode, bool $forst, bool $sist): string {
    $id = (int)$o['id'];
    $meta = array_filter([kr($o['pris'] === null ? null : (int)$o['pris']), (int)$o['antall'] > 1 ? (int)$o['antall'] . ' stk.' : '', $o['type'] !== 'vanlig' ? TYPER[$o['type']] : '']);
    ob_start(); ?>
<li class="edit-item" data-id="<?= $id ?>">
  <span class="handle" title="Dra for å flytte" aria-hidden="true">⠿</span>
  <?= thumb($o['bilde'], '', 'thumb-small') ?>
  <div class="edit-item-main">
    <span><strong><?= e($o['navn']) ?></strong><?= $o['stjerne'] ? ' <span class="tag tag-star">★ Ønsker meg mest</span>' : '' ?></span>
<?php if ($meta): ?>    <span class="meta"><?= e(implode(' · ', $meta)) ?></span><?php endif; ?>
<?php if ($o['lenke'] !== ''): ?>    <a class="item-link" href="<?= e($o['lenke']) ?>" target="_blank" rel="noopener nofollow"><?= e(vert($o['lenke'])) ?></a><?php endif; ?>
<?php if ($o['merknad'] !== ''): ?>    <span class="note"><?= e($o['merknad']) ?></span><?php endif; ?>
  </div>
  <div class="edit-item-tools">
    <form method="post" action="<?= e(url('rediger/' . $kode . '/')) ?>"><?= csrf_felt() ?><input type="hidden" name="id" value="<?= $id ?>">
      <button type="submit" class="icon-btn" name="do" value="up" title="Flytt opp" aria-label="Flytt opp"<?= $forst ? ' disabled' : '' ?>>▲</button>
      <button type="submit" class="icon-btn" name="do" value="down" title="Flytt ned" aria-label="Flytt ned"<?= $sist ? ' disabled' : '' ?>>▼</button>
    </form>
    <form method="post" action="<?= e(url('rediger/' . $kode . '/')) ?>" data-confirm="Slette «<?= e($o['navn']) ?>»?"><?= csrf_felt() ?><input type="hidden" name="id" value="<?= $id ?>">
      <button type="submit" class="icon-btn danger" name="do" value="delete" title="Slett" aria-label="Slett">✕</button>
    </form>
  </div>
  <details class="edit-item-form">
    <summary>Endre</summary>
    <form method="post" action="<?= e(url('rediger/' . $kode . '/')) ?>" enctype="multipart/form-data"><?= csrf_felt() ?><input type="hidden" name="id" value="<?= $id ?>">
      <?= onske_felter($o, 'o' . $id) ?>
      <div class="row-actions"><button type="submit" class="btn btn-small" name="do" value="edit">Lagre</button>
<?php if ($o['bilde'] !== ''): ?><label class="check small"><input type="checkbox" name="fjern_bilde" value="1"> Fjern bildet</label><?php endif; ?></div>
    </form>
  </details>
</li>
<?php
    return ob_get_clean();
}

if (er_post()) {
    $gjor = post('do', 20);
    $id = (int)($_POST['id'] ?? 0);
    $mitt = fn() => $id ? rad('SELECT * FROM ol_onsker WHERE id = ? AND liste_id = ?', [$id, $lid]) : null;
    $json = vil_ha_json();
    $rort = fn() => q('UPDATE ol_lister SET endret = NOW() WHERE id = ?', [$lid]);

    if ($gjor === 'add') {
        $o = onske_fra_skjema();
        $bilde = post('bilde', 40);
        $bilde = gyldig_bildefil($bilde) ? $bilde : '';
        $opplastet = lagre_opplastet('bildefil');
        if ($opplastet !== '') $bilde = $opplastet;
        // Uten JavaScript (eller rett fra «Del»): hent navn, pris og bilde her.
        if ($o['lenke'] !== '' && (post('navn', 200) === '' || $bilde === '') && bremse('hent|' . ip_hash(), 60, 3600)) {
            $svar = trygg_hent($o['lenke'], 2 * 1024 * 1024);
            if ($svar && stripos($svar['type'], 'html') !== false) {
                $info = tolk_produktside($svar['body'], $svar['url']);
                if (post('navn', 200) === '' && $info['name'] !== '') $o['navn'] = $info['name'];
                if ($o['pris'] === null) $o['pris'] = $info['price'];
                if ($bilde === '' && $info['image'] !== '') $bilde = lagre_bilde_fra_url($info['image']);
            }
        }
        $antall = (int)verdi('SELECT COUNT(*) FROM ol_onsker WHERE liste_id = ?', [$lid]);
        $feil = $o['navn'] === '' ? 'Skriv hva du ønsker deg, eller lim inn en lenke.' : ($antall >= 300 ? 'Listen er full (300 ønsker).' : '');
        if ($feil !== '') {
            if ($json) json_ut(['ok' => false, 'error' => $feil]);
            flash($feil, 'error');
            redirect($her);
        }
        $pos = (int)verdi('SELECT COALESCE(MAX(pos), 0) + 1 FROM ol_onsker WHERE liste_id = ?', [$lid]);
        q('INSERT INTO ol_onsker (liste_id, pos, navn, lenke, pris, merknad, type, stjerne, antall, bilde) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [$lid, $pos, $o['navn'], $o['lenke'], $o['pris'], $o['merknad'], $o['type'], $o['stjerne'], $o['antall'], $bilde]);
        $ny = rad('SELECT * FROM ol_onsker WHERE id = ?', [db()->lastInsertId()]);
        $rort();
        if ($json) json_ut(['ok' => true, 'html' => onske_li($ny, $kode, $antall === 0, true), 'count' => $antall + 1, 'message' => 'Lagt til «' . $ny['navn'] . '»']);
        flash('Lagt til «' . $ny['navn'] . '».');
    } elseif ($gjor === 'edit' && ($gml = $mitt())) {
        $o = onske_fra_skjema();
        if ($o['navn'] === '') { flash('Ønsket må ha et navn.', 'error'); redirect($her); }
        $bilde = $gml['bilde'];
        $opplastet = lagre_opplastet('bildefil');
        if ($opplastet !== '') $bilde = $opplastet;
        elseif (!empty($_POST['fjern_bilde'])) $bilde = '';
        q('UPDATE ol_onsker SET navn = ?, lenke = ?, pris = ?, merknad = ?, type = ?, stjerne = ?, antall = ?, bilde = ? WHERE id = ?',
            [$o['navn'], $o['lenke'], $o['pris'], $o['merknad'], $o['type'], $o['stjerne'], $o['antall'], $bilde, $id]);
        if ($bilde !== $gml['bilde']) slett_bilde($gml['bilde']);
        $rort();
        flash('Lagret.');
    } elseif ($gjor === 'delete' && $mitt()) {
        slett_onske($id);
        $rort();
        flash('Ønsket er slettet.', 'info');
    } elseif (in_array($gjor, ['up', 'down'], true) && $mitt()) {
        $ider = array_map('intval', q('SELECT id FROM ol_onsker WHERE liste_id = ? ORDER BY pos, id', [$lid])->fetchAll(PDO::FETCH_COLUMN));
        $i = array_search($id, $ider, true);
        $j = $gjor === 'up' ? $i - 1 : $i + 1;
        if ($i !== false && isset($ider[$j])) { [$ider[$i], $ider[$j]] = [$ider[$j], $ider[$i]]; }
        foreach ($ider as $n => $oid) q('UPDATE ol_onsker SET pos = ? WHERE id = ?', [$n + 1, $oid]);
    } elseif ($gjor === 'reorder') {
        $onsket = array_values(array_unique(array_map('intval', explode(',', post('order', 4000)))));
        $ider = array_map('intval', q('SELECT id FROM ol_onsker WHERE liste_id = ? ORDER BY pos, id', [$lid])->fetchAll(PDO::FETCH_COLUMN));
        $rekke = array_merge(array_values(array_intersect($onsket, $ider)), array_values(array_diff($ider, $onsket)));
        foreach ($rekke as $n => $oid) q('UPDATE ol_onsker SET pos = ? WHERE id = ?', [$n + 1, $oid]);
        json_ut(['ok' => true]);
    } elseif ($gjor === 'settings') {
        $n = liste_fra_skjema();
        if ($n['navn'] === '') { flash('Listen må ha et navn.', 'error'); redirect($her . '#innstillinger'); }
        q('UPDATE ol_lister SET navn = ?, anledning = ?, dato = ?, beskrivelse = ?, sokbar = ?, tema = ?, vipps = ?, pengetekst = ?, endret = NOW() WHERE id = ?',
            [$n['navn'], $n['anledning'], $n['dato'], $n['beskrivelse'], $n['sokbar'], $n['tema'], $n['vipps'], $n['pengetekst'], $lid]);
        flash('Innstillingene er lagret.');
    } elseif ($gjor === 'nullstill') {
        q('DELETE k FROM ol_kjop k JOIN ol_onsker o ON o.id = k.onske_id WHERE o.liste_id = ?', [$lid]);
        q('DELETE FROM ol_kommentarer WHERE liste_id = ?', [$lid]);
        flash('Alle kjøp og reservasjoner er fjernet. Listen er klar til å brukes på nytt.');
    } elseif ($gjor === 'slett-liste') {
        slett_liste($lid);
        flash('Listen er slettet.', 'info');
        redirect('yours/');
    }
    redirect($her);
}

$onsker = hent_onsker($lid);
$n = count($onsker);
$lenke = abs_url('l/' . $kode . '/');
$del = 'Her er ønskelisten min: ' . $lenke;

ob_start(); ?>
<div class="box">
  <h2>Del listen</h2>
  <p class="small muted">Alle med lenken kan se listen og krysse av. Du ser ikke hva de kjøper.</p>
  <div class="copy-row"><label for="del-lenke" class="sr-only">Lenke til listen</label><input type="text" id="del-lenke" value="<?= e($lenke) ?>" readonly data-select-on-focus><button type="button" class="btn btn-small" data-copy="#del-lenke">Kopier</button></div>
  <ul class="share-links">
    <li><button type="button" class="linklike" data-share-url="<?= e($lenke) ?>" data-share-title="<?= e($l['navn']) ?>" hidden>Del fra telefonen</button></li>
    <li><a href="sms:?&amp;body=<?= e(rawurlencode($del)) ?>">Send på SMS</a></li>
    <li><a href="mailto:?subject=<?= e(rawurlencode($l['navn'])) ?>&amp;body=<?= e(rawurlencode($del)) ?>">Send på e-post</a></li>
    <li><button type="button" class="linklike" data-qr-toggle="#qr">Vis QR-kode</button></li>
  </ul>
  <div class="qr-box" id="qr" hidden><canvas data-qr="<?= e($lenke) ?>" width="200" height="200"></canvas><p class="small muted">Skriv ut eller ta skjermbilde til invitasjonen.</p></div>
</div>
<div class="box">
  <h2>Se og takk</h2>
  <ul class="share-links">
    <li><a href="<?= e(url('l/' . $kode . '/')) ?>">Se listen slik giverne ser den</a></li>
    <li><a href="<?= e(url('l/' . $kode . '/takk/')) ?>">Takkeliste: hvem ga hva</a></li>
  </ul>
</div>
<?php $side['sidefelt'] = ob_get_clean(); ?>
<p class="crumbs"><a href="<?= e(url('yours/')) ?>">← Mine lister</a></p>
<div class="list-head">
  <p class="kicker"><?= e(anledning_navn((int)$l['anledning'])) ?><?= $l['dato'] ? ' · ' . e(dato_no($l['dato'])) : '' ?><?= $l['sokbar'] ? ' <span class="tag">Søkbar</span>' : '' ?></p>
  <h1><?= e($l['navn']) ?></h1>
</div>

<h2>Legg til et ønske</h2>
<form method="post" action="<?= e(url($her)) ?>" enctype="multipart/form-data" class="form card" data-ajax-add data-fetch-info="<?= e(url('hent-info/')) ?>">
<?= csrf_felt() ?><input type="hidden" name="do" value="add">
<div class="quick-kinds"><span class="small muted">Hurtigvalg:</span>
  <button type="button" class="chip" data-kind="gavekort" data-name="Gavekort hos ">Gavekort</button>
  <button type="button" class="chip" data-kind="penger" data-name="Penger til ">Penger</button>
  <button type="button" class="chip" data-kind="overraskelse" data-name="Overraskelse">Overraskelse</button>
</div>
<?= onske_felter(null, 'ny') ?>
<div class="row-actions"><button type="submit" class="btn">Legg til</button><span class="fetch-status small" role="status"></span></div>
</form>

<h2 class="section-title">Ønskene dine <span class="muted" data-item-count>(<?= $n ?>)</span></h2>
<p class="muted empty-hint"<?= $n ? ' hidden' : '' ?>>Listen er tom. Lim inn en lenke fra en nettbutikk over, eller skriv inn det du ønsker deg.</p>
<ol class="edit-items" data-sortable data-csrf="<?= csrf() ?>" data-action="<?= e(url($her)) ?>"<?= $n ? '' : ' hidden' ?>>
<?php foreach ($onsker as $i => $o) echo onske_li($o, $kode, $i === 0, $i === $n - 1); ?>
</ol>
<p class="small muted">Dra i ⠿ eller bruk pilene for å endre rekkefølgen.</p>

<details class="fold mt" id="innstillinger">
<summary><h2>Innstillinger for listen</h2><span class="muted small">Navn, dato, Vipps, utseende og søkbarhet</span></summary>
<form method="post" action="<?= e(url($her)) ?>" class="form">
<?= csrf_felt() ?><input type="hidden" name="do" value="settings">
<?= liste_felter($l, true) ?>
<button type="submit" class="btn">Lagre innstillingene</button>
</form>
</details>
<details class="fold" id="flere">
<summary><h2>Nullstill eller slett</h2><span class="muted small">Bruk listen på nytt neste år, eller fjern den</span></summary>
<div class="more-actions">
<form method="post" action="<?= e(url($her)) ?>" data-confirm="Fjerne alle kjøp, reservasjoner og meldinger på listen? Dette kan ikke angres.">
<?= csrf_felt() ?><input type="hidden" name="do" value="nullstill">
<span class="check">Fjerner alt giverne har krysset av, så listen kan brukes på nytt. Ønskene blir stående.</span>
<button type="submit" class="btn btn-light">Nullstill kjøp</button>
</form>
<form method="post" action="<?= e(url($her)) ?>" data-confirm="Slette hele listen «<?= e($l['navn']) ?>»? Dette kan ikke angres.">
<?= csrf_felt() ?><input type="hidden" name="do" value="slett-liste">
<span class="check">Sletter listen, alle ønskene og alt giverne har registrert.</span>
<button type="submit" class="btn btn-danger">Slett listen</button>
</form>
</div>
</details>
