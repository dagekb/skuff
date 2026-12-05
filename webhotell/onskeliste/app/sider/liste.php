<?php
defined('OL') or exit;
// En ønskeliste slik giverne ser den: /l/KODE/ (kort), /l/KODE/kjop/ (kryss av) og /l/KODE/takk/ (eierens takkeliste).
$l = preg_match('/^[a-z0-9]{6,16}$/', $arg[0] ?? '') ? hent_liste($arg[0]) : null;
if (!$l) ikke_funnet();
$del = $arg[1] ?? '';
if (!in_array($del, ['', 'kjop', 'takk'], true) || isset($arg[2])) ikke_funnet();

$kode = $l['kode'];
$lid = (int)$l['id'];
$b = bruker();
$eier = $b && (int)$b['id'] === (int)$l['bruker_id'];
$eierNavn = fullt_navn($l);
$her = 'l/' . $kode . '/';
$side['noindex'] = !$l['sokbar'] || $del !== '';
$side['klasse'] = 'bare list-page' . ($l['tema'] !== '' ? ' theme-' . $l['tema'] : '');
$side['aktiv'] = '';
$side['tittel'] = $l['navn'];
$side['beskrivelse'] = 'Ønskelisten «' . $l['navn'] . '» fra ' . $eierNavn . '. Se ønskene og kryss av for det du kjøper.';

$onsker = hent_onsker($lid);
$kjop = hent_kjop($lid);
$gjest = gjest();
if ($gjest['n'] === '' && $b) $gjest['n'] = $b['fornavn'];
$meg = gjest_hash($gjest);

function listehode(array $l, string $eierNavn): string {
    ob_start(); ?>
<div class="list-head">
  <p class="kicker"><?= e(anledning_navn((int)$l['anledning'])) ?><?= $l['dato'] ? ' · ' . e(dato_no($l['dato'])) : '' ?></p>
  <h1><?= e($l['navn']) ?></h1>
  <p class="byline">Ønskeliste fra <?= e($eierNavn) ?></p>
<?php if ($l['beskrivelse'] !== ''): ?>  <p class="list-desc"><?= linjer($l['beskrivelse']) ?></p><?php endif; ?>
<?php if ($l['vipps'] !== ''): ?>  <p class="money-box"><strong>Pengeønske<?= $l['pengetekst'] !== '' ? ': ' . e($l['pengetekst']) : '' ?></strong><span>Vipps til <?= e($l['vipps']) ?></span></p><?php endif; ?>
</div>
<?php
    return ob_get_clean();
}

// ---------- Takkelisten (bare eieren) ----------
if ($del === 'takk') {
    if (!$eier) { if (!$b) krev_innlogging(); ikke_funnet(); }
    $side['tittel'] = 'Takkeliste – ' . $l['navn'];
    $for = !$l['dato'] || $l['dato'] >= date('Y-m-d');
    if (er_post()) { $_SESSION['takk'][$lid] = true; redirect($her . 'takk/'); }
    $vis = !$for || !empty($_SESSION['takk'][$lid]);
    echo '<p class="crumbs"><a href="' . e(url('rediger/' . $kode . '/')) . '">← Tilbake til listen</a></p>';
    echo '<h1>Takkeliste</h1><p class="byline">' . e($l['navn']) . '</p>';
    if (!$vis) { ?>
<div class="box spoiler">
  <h2>Vil du se hvem som har kjøpt hva?</h2>
  <p><?= $l['dato'] ? 'Dagen er ikke over ennå (' . e(dato_no($l['dato'])) . ').' : 'Listen har ingen dato.' ?> Åpner du takkelisten nå, ser du hva giverne har krysset av, og da er overraskelsen borte.</p>
  <form method="post" action="<?= e(url($her . 'takk/')) ?>"><?= csrf_felt() ?>
    <div class="row-actions"><button type="submit" class="btn btn-danger">Vis likevel</button><a class="btn btn-light" href="<?= e(url('rediger/' . $kode . '/')) ?>">Nei, jeg venter</a></div>
  </form>
</div>
<?php   return;
    }
    $per = [];
    $navnAv = array_column($onsker, null, 'id');
    foreach ($kjop as $oid => $rader) foreach ($rader as $k) {
        $per[$k['navn']][] = [$navnAv[$oid]['navn'] ?? '', $k];
    }
    ksort($per, SORT_FLAG_CASE | SORT_STRING);
    if (!$per) { echo '<p class="muted">Ingen har krysset av for noe ennå.</p>'; return; }
    echo '<p>Her ser du hvem som ga hva, så du kan takke hver enkelt.</p><div class="thanks">';
    foreach ($per as $navn => $gaver) {
        echo '<div class="box thanks-person"><h2>' . e($navn) . '</h2><ul class="plain">';
        foreach ($gaver as [$hva, $k]) {
            $merke = ['kjopt' => '', 'reservert' => ' <span class="tag tag-yellow">Reservert</span>', 'spleis' => ' <span class="tag">Spleis</span>'][$k['status']] ?? '';
            echo '<li>' . e($hva) . ((int)$k['antall'] > 1 ? ' × ' . (int)$k['antall'] : '') . $merke . ($k['melding'] !== '' ? '<span class="note">' . e($k['melding']) . '</span>' : '') . '</li>';
        }
        echo '</ul></div>';
    }
    echo '</div><p class="row-actions"><button type="button" class="btn btn-light" data-print>Skriv ut</button></p>';
    return;
}

// ---------- Kryss av: kjøp, reserver eller spleis ----------
if ($del === 'kjop') {
    if ($eier) { flash('Dette er din egen liste. Du ser ikke hva giverne har krysset av – det får du se i takkelisten etterpå.', 'info'); redirect($her); }
    $side['tittel'] = 'Kryss av – ' . $l['navn'];
    $tilbake = $her . 'kjop/';

    if (er_post()) {
        $gjor = post('do', 20);
        $navn = post('giver', 60);
        if ($navn !== '') { $gjest['n'] = $navn; lagre_gjest($gjest); } else { lagre_gjest($gjest); }
        $navn = $gjest['n'];
        if (!bremse('kjop|' . ip_hash(), 120, 3600)) { flash('Mange registreringer nå. Prøv igjen om litt.', 'error'); redirect($tilbake); }

        if ($gjor === 'navn') {
            flash('Navnet er lagret.');
        } elseif ($gjor === 'kryss') {
            $oid = (int)($_POST['onske'] ?? 0);
            $status = in_array(post('status', 10), ['kjopt', 'reservert', 'spleis'], true) ? post('status', 10) : 'kjopt';
            $antall = max(1, min(99, (int)($_POST['antall'] ?? 1)));
            $o = rad('SELECT * FROM ol_onsker WHERE id = ? AND liste_id = ?', [$oid, $lid]);
            if (!$o) ikke_funnet();
            if ($navn === '') { flash('Skriv navnet ditt, så de andre giverne ser hvem som har tatt gaven.', 'error'); redirect($tilbake . '#o' . $oid); }
            // Lås ønsket mens vi sjekker, så to ikke kan ta det samme samtidig.
            db()->beginTransaction();
            q('SELECT id FROM ol_onsker WHERE id = ? FOR UPDATE', [$oid]);
            $st = status_onske($o, q('SELECT * FROM ol_kjop WHERE onske_id = ?', [$oid])->fetchAll());
            if ($status !== 'spleis' && !$st['ubegrenset'] && $antall > $st['ledig']) {
                db()->rollBack();
                flash($st['ledig'] === 0 ? 'Noen andre rakk å ta «' . $o['navn'] . '» før deg.' : 'Det er bare ' . $st['ledig'] . ' igjen av «' . $o['navn'] . '».', 'error');
                redirect($tilbake . '#o' . $oid);
            }
            q('INSERT INTO ol_kjop (onske_id, navn, antall, status, melding, gjest_hash, bruker_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [$oid, $navn, $status === 'spleis' ? 1 : $antall, $status, post('melding', 300), $meg, $b['id'] ?? null]);
            db()->commit();
            flash(['kjopt' => 'Registrert: du har kjøpt «' . $o['navn'] . '».', 'reservert' => 'Reservert: «' . $o['navn'] . '» står på deg.', 'spleis' => 'Du er med på spleisen på «' . $o['navn'] . '».'][$status]);
            redirect($tilbake . '#o' . $oid);
        } elseif ($gjor === 'angre' || $gjor === 'kjopt-na') {
            $k = rad('SELECT k.* FROM ol_kjop k JOIN ol_onsker o ON o.id = k.onske_id WHERE k.id = ? AND o.liste_id = ?', [(int)($_POST['id'] ?? 0), $lid]);
            if ($k && ($k['gjest_hash'] === $meg || ($b && (int)$k['bruker_id'] === (int)$b['id']))) {
                if ($gjor === 'angre') { q('DELETE FROM ol_kjop WHERE id = ?', [$k['id']]); flash('Angret. Gaven er ledig igjen.', 'info'); }
                else { q('UPDATE ol_kjop SET status = "kjopt" WHERE id = ? AND status = "reservert"', [$k['id']]); flash('Registrert som kjøpt.'); }
            } else {
                flash('Du kan bare endre det du selv har registrert, fra samme nettleser.', 'error');
            }
        } elseif ($gjor === 'kommentar') {
            $tekst = post('tekst', 1000);
            if ($navn === '' || $tekst === '') flash('Skriv både navn og melding.', 'error');
            else { q('INSERT INTO ol_kommentarer (liste_id, navn, tekst, gjest_hash) VALUES (?, ?, ?, ?)', [$lid, $navn, $tekst, $meg]); flash('Meldingen er lagt ut til de andre giverne.'); redirect($tilbake . '#meldinger'); }
        } elseif ($gjor === 'slett-kommentar') {
            q('DELETE FROM ol_kommentarer WHERE id = ? AND liste_id = ? AND gjest_hash = ?', [(int)($_POST['id'] ?? 0), $lid, $meg]);
        }
        redirect($tilbake);
    }

    $kommentarer = q('SELECT * FROM ol_kommentarer WHERE liste_id = ? ORDER BY id', [$lid])->fetchAll();
    echo '<p class="crumbs"><a href="' . e(url($her)) . '">← Tilbake til listen</a></p>';
    echo listehode($l, $eierNavn); ?>
<div class="buyer-bar">
  <form method="post" action="<?= e(url($tilbake)) ?>" class="search-row"><?= csrf_felt() ?><input type="hidden" name="do" value="navn">
    <label for="giver"><strong>Navnet ditt:</strong></label>
    <input type="text" id="giver" name="giver" value="<?= e($gjest['n']) ?>" maxlength="60" placeholder="For eksempel «Tante Kari»" required>
    <button type="submit" class="btn btn-small btn-light">Lagre</button>
  </form>
  <p class="small muted"><?= e($l['fornavn']) ?> ser ikke denne siden. Navnet vises bare for de andre giverne.</p>
</div>
<?php if (!$onsker): ?><p class="muted">Listen har ingen ønsker ennå.</p><?php endif; ?>
<ul class="buy-items">
<?php foreach ($onsker as $o):
    $oid = (int)$o['id'];
    $rader = $kjop[$oid] ?? [];
    $st = status_onske($o, $rader);
    $klasse = !$st['ubegrenset'] && $st['ledig'] === 0 ? ($st['kjopt'] >= (int)$o['antall'] ? ' buy-done' : ' buy-reserved') : ''; ?>
  <li class="buy-item<?= $klasse ?>" id="o<?= $oid ?>">
    <?= thumb($o['bilde'], '', 'thumb-small') ?>
    <div class="buy-main">
      <strong><?= e($o['navn']) ?></strong>
      <span class="meta"><?= e(implode(' · ', array_filter([kr($o['pris'] === null ? null : (int)$o['pris']), (int)$o['antall'] > 1 ? 'ønsker ' . (int)$o['antall'] . ' stk., ' . $st['ledig'] . ' igjen' : '', $o['type'] !== 'vanlig' ? TYPER[$o['type']] : '']))) ?></span>
<?php if ($o['merknad'] !== ''): ?>      <span class="note"><?= e($o['merknad']) ?></span><?php endif; ?>
<?php if ($o['lenke'] !== ''): ?>      <a class="item-link" href="<?= e($o['lenke']) ?>" target="_blank" rel="noopener nofollow">Se hos <?= e(vert($o['lenke'])) ?></a><?php endif; ?>
    </div>
    <div class="buy-status">
<?php if ($st['ubegrenset'] || $st['ledig'] > 0): ?>
      <form method="post" action="<?= e(url($tilbake)) ?>" class="buy-form"><?= csrf_felt() ?><input type="hidden" name="do" value="kryss"><input type="hidden" name="onske" value="<?= $oid ?>">
<?php   if ($gjest['n'] === ''): ?>        <input type="text" name="giver" maxlength="60" placeholder="Navnet ditt" aria-label="Navnet ditt" required class="buy-name"><?php endif; ?>
<?php   if ($st['ledig'] > 1): ?>        <select name="antall" aria-label="Antall"><?php for ($i = 1; $i <= $st['ledig']; $i++) echo "<option>$i</option>"; ?></select><?php endif; ?>
        <select name="status" aria-label="Hva gjør du?"><option value="kjopt">Jeg har kjøpt</option><option value="reservert">Jeg reserverer</option><option value="spleis">Jeg vil spleise</option></select>
        <button type="submit" class="btn btn-small">Kryss av</button>
      </form>
<?php else: ?>
      <span class="tag <?= $klasse === ' buy-done' ? 'tag-green' : 'tag-yellow' ?>"><?= $klasse === ' buy-done' ? '✓ Kjøpt' : 'Reservert' ?></span>
<?php endif; ?>
    </div>
<?php if ($rader): ?>
    <ul class="buyers">
<?php   foreach ($rader as $k):
          $min = $k['gjest_hash'] === $meg || ($b && (int)$k['bruker_id'] === (int)$b['id']);
          $tekst = ['kjopt' => 'Kjøpt av', 'reservert' => 'Reservert av', 'spleis' => 'Vil spleise:'][$k['status']] ?? ''; ?>
      <li class="<?= ['reservert' => 'buyer-reserved', 'spleis' => 'buyer-split'][$k['status']] ?? '' ?>">
        <?= e($tekst) ?> <strong><?= e($k['navn']) ?></strong><?= (int)$k['antall'] > 1 ? ' (' . (int)$k['antall'] . ' stk.)' : '' ?> <span class="muted">· <?= e(dato_no($k['opprettet'])) ?></span><?= $k['melding'] !== '' ? ' – ' . e($k['melding']) : '' ?>
<?php     if ($min): ?>
        <form method="post" action="<?= e(url($tilbake)) ?>" class="inline"><?= csrf_felt() ?><input type="hidden" name="id" value="<?= (int)$k['id'] ?>">
<?php       if ($k['status'] === 'reservert'): ?><button type="submit" name="do" value="kjopt-na" class="linklike small">Nå har jeg kjøpt</button> · <?php endif; ?>
          <button type="submit" name="do" value="angre" class="linklike small">Angre</button></form>
<?php     endif; ?>
      </li>
<?php   endforeach; ?>
    </ul>
<?php endif; ?>
  </li>
<?php endforeach; ?>
</ul>
<p class="small muted">Spleis: skriv deg på, og avtal med de andre i meldingene under. Den som kjøper gaven, krysser av «Jeg har kjøpt».</p>

<h2 class="section-title" id="meldinger">Meldinger mellom giverne</h2>
<p class="small muted"><?= e($l['fornavn']) ?> ser ikke disse meldingene.</p>
<?php if ($kommentarer): ?>
<ul class="comments">
<?php foreach ($kommentarer as $k): ?>
  <li><strong><?= e($k['navn']) ?></strong> <span class="muted small">· <?= e(dato_no($k['opprettet'])) ?></span>
<?php   if ($k['gjest_hash'] === $meg): ?> <form method="post" action="<?= e(url($tilbake)) ?>" class="inline"><?= csrf_felt() ?><input type="hidden" name="id" value="<?= (int)$k['id'] ?>"><button type="submit" name="do" value="slett-kommentar" class="linklike small">Slett</button></form><?php endif; ?>
    <p><?= linjer($k['tekst']) ?></p></li>
<?php endforeach; ?>
</ul>
<?php endif; ?>
<form method="post" action="<?= e(url($tilbake)) ?>" class="form"><?= csrf_felt() ?><input type="hidden" name="do" value="kommentar">
<?php if ($gjest['n'] === ''): ?><div class="field narrow"><label for="k-n">Navnet ditt</label><input type="text" id="k-n" name="giver" maxlength="60" required></div><?php endif; ?>
  <div class="field"><label for="k-t">Skriv til de andre giverne</label><textarea id="k-t" name="tekst" rows="2" maxlength="1000" required placeholder="For eksempel: «Skal vi spleise på sykkelen?»"></textarea></div>
  <button type="submit" class="btn btn-small">Legg ut</button>
</form>
<?php
    return;
}

// ---------- Listen som kort ----------
if ($eier) { ?>
<p class="flash flash-info owner-bar"><span>Dette er din liste. Du ser ikke hva giverne har krysset av.</span>
  <a class="btn btn-small" href="<?= e(url('rediger/' . $kode . '/')) ?>">Rediger listen</a></p>
<?php }
echo listehode($l, $eierNavn);
if (!$onsker) {
    echo '<p class="muted">Listen har ingen ønsker ennå.</p>';
} else { ?>
<div class="list-toolbar no-print">
  <label class="sort small">Sorter: <select data-sort-target="#onsker"><option value="pos">Eierens rekkefølge</option><option value="star">Ønsker seg mest</option><option value="price-asc">Pris, lav til høy</option><option value="price-desc">Pris, høy til lav</option></select></label>
<?php if (!$eier): ?>
  <label class="check small"><input type="checkbox" data-filter-open="#onsker"> Vis bare det som er ledig</label>
  <a class="btn btn-brand" href="<?= e(url($her . 'kjop/')) ?>">Kryss av det du kjøper</a>
<?php endif; ?>
</div>
<div id="onsker">
<ul class="cards" data-sortable-view>
<?php foreach ($onsker as $i => $o):
    $oid = (int)$o['id'];
    $st = status_onske($o, $kjop[$oid] ?? []);
    $ledig = $st['ubegrenset'] || $st['ledig'] > 0;
    $navnene = implode(', ', array_unique(array_map(fn($k) => $k['navn'], array_filter($kjop[$oid] ?? [], fn($k) => $k['status'] !== 'spleis')))); ?>
  <li class="wish" id="o<?= $oid ?>" data-pos="<?= $i ?>" data-price="<?= (int)$o['pris'] ?>" data-star="<?= (int)$o['stjerne'] ?>" data-open="<?= $eier || $ledig ? 1 : 0 ?>">
    <div class="wish-img"><?= thumb($o['bilde'], '') ?><?= $o['stjerne'] ? '<span class="wish-star">★ Ønsker seg mest</span>' : '' ?></div>
    <div class="wish-body">
      <span class="wish-name"><?= e($o['navn']) ?></span>
<?php if ($o['merknad'] !== ''): ?>      <span class="note"><?= e($o['merknad']) ?></span><?php endif; ?>
<?php if ($o['type'] !== 'vanlig'): ?>      <span class="tag"><?= e(TYPER[$o['type']]) ?></span><?php endif; ?>
      <span class="meta"><?= e(kr($o['pris'] === null ? null : (int)$o['pris'])) ?><?= (int)$o['antall'] > 1 ? ' <span class="muted">' . (int)$o['antall'] . ' stk.</span>' : '' ?></span>
    </div>
    <div class="wish-actions no-print">
<?php if ($eier): ?>
<?php   if ($o['lenke'] !== ''): ?>      <a class="btn btn-light" href="<?= e($o['lenke']) ?>" target="_blank" rel="noopener nofollow">Se hos <?= e(vert($o['lenke'])) ?></a><?php endif; ?>
<?php elseif ($ledig): ?>
<?php   if ($o['lenke'] !== ''): ?>      <a class="btn btn-buy" href="<?= e($o['lenke']) ?>" target="_blank" rel="noopener nofollow" data-buy-prompt="<?= e(url($her . 'kjop/#o' . $oid)) ?>" data-name="<?= e($o['navn']) ?>">Kjøp hos <?= e(vert($o['lenke'])) ?></a><?php endif; ?>
      <a class="btn<?= $o['lenke'] !== '' ? ' btn-light' : '' ?>" href="<?= e(url($her . 'kjop/#o' . $oid)) ?>">Kryss av</a>
<?php   if ($st['spleis'] || $st['kjopt'] + $st['reservert'] > 0): ?>      <span class="wish-claim muted"><?= $st['spleis'] ? 'Noen vil spleise' : e($st['kjopt'] + $st['reservert']) . ' tatt' ?></span><?php endif; ?>
<?php else: ?>
      <span class="wish-claim"><span class="tag <?= $st['reservert'] > 0 ? 'tag-yellow' : 'tag-green' ?>"><?= $st['reservert'] > 0 ? 'Reservert' : '✓ Kjøpt' ?><?= $navnene !== '' ? ' av ' . e($navnene) : '' ?></span></span>
<?php endif; ?>
    </div>
  </li>
<?php endforeach; ?>
</ul>
</div>
<?php } ?>
<ul class="list-actions no-print">
<?php if (!$eier): ?>
  <li><a href="<?= e(url($b ? 'ny/' : 'nybruker/')) ?>">Lag din egen ønskeliste</a></li>
  <li><a href="<?= e(url('feedback/?liste=' . $kode)) ?>">Rapporter listen</a></li>
<?php endif; ?>
  <li><button type="button" class="linklike" data-print>Skriv ut</button></li>
</ul>
