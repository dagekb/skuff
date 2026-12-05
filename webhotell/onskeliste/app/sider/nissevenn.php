<?php
defined('OL') or exit;
// Nissevenn: /nissevenn/ (lag trekning), /nissevenn/a/KODE/ (arrangørens side) og /nissevenn/d/KODE/ (deltakerens hemmelige side).
$del = $arg[0] ?? '';
$kode = $arg[1] ?? '';
if (!in_array($del, ['', 'a', 'd'], true) || isset($arg[2]) || ($del !== '' && !preg_match('/^[a-z0-9]{16,24}$/', $kode))) ikke_funnet();
$side['tittel'] = 'Nissevenn – hemmelig julenisse';

// ---------- Deltakerens side ----------
if ($del === 'd') {
    $meg = rad('SELECT * FROM ol_nisse_deltakere WHERE kode = ?', [$kode]);
    if (!$meg) ikke_funnet();
    $n = rad('SELECT * FROM ol_nisse WHERE id = ?', [$meg['nisse_id']]);
    $til = rad('SELECT navn, onsker FROM ol_nisse_deltakere WHERE id = ?', [$meg['gir_til']]);
    $side['noindex'] = true;
    $side['tittel'] = $n['navn'];
    if (er_post()) {
        q('UPDATE ol_nisse_deltakere SET onsker = ? WHERE id = ?', [post('onsker', 2000), $meg['id']]);
        flash('Ønskene dine er lagret. Nissen din ser dem.');
        redirect('nissevenn/d/' . $kode . '/');
    }
    if (!$meg['sett']) q('UPDATE ol_nisse_deltakere SET sett = 1 WHERE id = ?', [$meg['id']]);
    ?>
<p class="kicker">Nissevenn<?= $n['dato'] ? ' · ' . e(dato_no($n['dato'])) : '' ?><?= $n['budsjett'] ? ' · ca. ' . e(kr((int)$n['budsjett'])) : '' ?></p>
<h1><?= e($n['navn']) ?></h1>
<?php if ($n['melding'] !== ''): ?><p class="list-desc"><?= linjer($n['melding']) ?></p><?php endif; ?>
<div class="card santa-reveal">
  <p>Hei, <strong><?= e($meg['navn']) ?></strong>! Du skal gi gave til …</p>
  <details class="reveal">
    <summary><span class="btn btn-brand btn-big">Vis hvem jeg har trukket</span></summary>
    <p class="santa-name"><?= e($til['navn']) ?></p>
    <p class="muted small">Hold det hemmelig. Denne siden er bare din.</p>
  </details>
</div>
<h2 class="mt">Dette ønsker <?= 'nissevennen din' ?> seg</h2>
<details class="reveal">
  <summary><span class="linklike">Vis ønskene</span></summary>
<?php if ($til['onsker'] !== ''): ?>
  <p class="list-desc"><?= linjer($til['onsker']) ?></p>
<?php else: ?>
  <p class="muted">Har ikke skrevet noen ønsker ennå. Kom tilbake senere.</p>
<?php endif; ?>
</details>
<h2 class="mt">Hva ønsker du deg?</h2>
<p class="muted small">Nissen din ser det du skriver her. Lenker til en ønskeliste går også fint.</p>
<form method="post" action="<?= e(url('nissevenn/d/' . $kode . '/')) ?>" class="form"><?= csrf_felt() ?>
  <div class="field"><label for="n-o" class="sr-only">Ønskene dine</label><textarea id="n-o" name="onsker" rows="4" maxlength="2000" placeholder="For eksempel: «Ullsokker str. 42, sjokolade eller en god bok»"><?= e($meg['onsker']) ?></textarea></div>
  <button type="submit" class="btn">Lagre ønskene</button>
</form>
<div class="cta-box mt">
<strong>Har du mange ønsker?</strong>
<span>Lag en ønskeliste med bilder og lenker, og lim inn lenken i feltet over.</span>
<a class="btn btn-light" href="<?= e(url(bruker() ? 'ny/' : 'nybruker/')) ?>">Lag ønskeliste</a>
</div>
<?php
    return;
}

// ---------- Arrangørens side ----------
if ($del === 'a') {
    $n = rad('SELECT * FROM ol_nisse WHERE kode = ?', [$kode]);
    if (!$n) ikke_funnet();
    $side['noindex'] = true;
    $side['tittel'] = 'Styreside – ' . $n['navn'];
    $her = 'nissevenn/a/' . $kode . '/';
    if (er_post() && post('do', 10) === 'slett') {
        q('DELETE FROM ol_nisse_deltakere WHERE nisse_id = ?', [$n['id']]);
        q('DELETE FROM ol_nisse WHERE id = ?', [$n['id']]);
        flash('Trekningen er slettet.', 'info');
        redirect('nissevenn/');
    }
    $deltakere = q('SELECT * FROM ol_nisse_deltakere WHERE nisse_id = ? ORDER BY navn', [$n['id']])->fetchAll();
    ?>
<p class="kicker">Nissevenn · styreside</p>
<h1><?= e($n['navn']) ?></h1>
<p>Trekningen er gjort. Send hver deltaker sin egen lenke. <strong>Ikke åpne lenkene selv</strong> – da ser du hvem de har trukket.</p>
<p class="flash flash-info">Ta vare på adressen til denne siden. Det er den eneste veien tilbake hit.</p>
<div class="table santa-links">
  <div class="thead"><span>Deltaker</span><span>Hemmelig lenke</span><span></span></div>
<?php foreach ($deltakere as $i => $d): $lenke = abs_url('nissevenn/d/' . $d['kode'] . '/'); ?>
  <div class="trow">
    <span><strong><?= e($d['navn']) ?></strong><?= $d['sett'] ? ' <span class="tag tag-green">✓ Har åpnet</span>' : '' ?><?= $d['epost'] !== '' ? '<span class="note">Sendt til ' . e($d['epost']) . '</span>' : '' ?></span>
    <span class="copy-row"><label for="nl<?= $i ?>" class="sr-only">Lenke til <?= e($d['navn']) ?></label><input type="text" id="nl<?= $i ?>" value="<?= e($lenke) ?>" readonly data-select-on-focus></span>
    <span class="cell-actions"><button type="button" class="btn btn-small" data-copy="#nl<?= $i ?>">Kopier</button>
      <a class="btn btn-small btn-light" href="sms:?&amp;body=<?= e(rawurlencode('Hei ' . $d['navn'] . '! Her er nissevenn-lenken din til «' . $n['navn'] . '»: ' . $lenke)) ?>">SMS</a></span>
  </div>
<?php endforeach; ?>
</div>
<details class="fold mt">
<summary><h2>Slett trekningen</h2></summary>
<form method="post" action="<?= e(url($her)) ?>" data-confirm="Slette trekningen? Alle lenkene slutter å virke."><?= csrf_felt() ?><input type="hidden" name="do" value="slett">
<button type="submit" class="btn btn-danger">Slett trekningen</button></form>
</details>
<?php
    return;
}

// ---------- Lag trekning ----------
$inn = ['navn' => '', 'budsjett' => '', 'dato' => '', 'epost' => '', 'deltakere' => '', 'melding' => ''];
if (er_post()) {
    foreach ($inn as $k => $_) $inn[$k] = post($k, $k === 'deltakere' ? 8000 : 1000);
    $folk = [];
    foreach (preg_split('/\R/u', $inn['deltakere']) as $linje) {
        $linje = trim(preg_replace('/[\s,;]+/u', ' ', $linje) ?? '');
        if ($linje === '') continue;
        $ord = explode(' ', $linje);
        $ep = '';
        if (count($ord) > 1 && filter_var(trim(end($ord), '<>'), FILTER_VALIDATE_EMAIL)) $ep = mb_strtolower(trim(array_pop($ord), '<>'));
        $folk[] = [mb_substr(implode(' ', $ord), 0, 60), $ep];
    }
    $navnene = array_map(fn($f) => mb_strtolower($f[0]), $folk);
    $dato = preg_match('/^\d{4}-\d{2}-\d{2}$/', $inn['dato']) && strtotime($inn['dato']) ? $inn['dato'] : null;
    $feil = '';
    if ($inn['navn'] === '') $feil = 'Gi trekningen et navn.';
    elseif (count($folk) < 3) $feil = 'Det må være minst tre deltakere, ellers blir det ikke hemmelig.';
    elseif (count($folk) > 100) $feil = 'Maks 100 deltakere.';
    elseif (count(array_unique($navnene)) !== count($navnene)) $feil = 'To deltakere har samme navn. Legg til en bokstav eller et etternavn, så de kan skilles.';
    elseif ($inn['epost'] !== '' && !filter_var($inn['epost'], FILTER_VALIDATE_EMAIL)) $feil = 'E-postadressen din ser ikke riktig ut.';
    elseif (!bremse('nisse|' . ip_hash(), 5, 3600)) $feil = 'Mange trekninger herfra nå. Prøv igjen om en stund.';
    if ($feil !== '') {
        flash($feil, 'error');
    } else {
        $akode = kode(20);
        q('INSERT INTO ol_nisse (kode, navn, budsjett, dato, epost, melding) VALUES (?, ?, ?, ?, ?, ?)',
            [$akode, mb_substr($inn['navn'], 0, 100), tolk_pris($inn['budsjett']), $dato, mb_strtolower($inn['epost']), $inn['melding']]);
        $nid = (int)db()->lastInsertId();
        $ider = [];
        foreach ($folk as [$navn, $ep]) {
            q('INSERT INTO ol_nisse_deltakere (nisse_id, navn, epost, kode) VALUES (?, ?, ?, ?)', [$nid, $navn, $ep, kode(20)]);
            $ider[] = (int)db()->lastInsertId();
        }
        // Trekk: stokk rekkefølgen, og la hver gi til nestemann i ringen. Da får ingen seg selv.
        $ring = $ider;
        for ($i = count($ring) - 1; $i > 0; $i--) { $j = random_int(0, $i); [$ring[$i], $ring[$j]] = [$ring[$j], $ring[$i]]; }
        foreach ($ring as $i => $id) q('UPDATE ol_nisse_deltakere SET gir_til = ? WHERE id = ?', [$ring[($i + 1) % count($ring)], $id]);
        foreach (q('SELECT * FROM ol_nisse_deltakere WHERE nisse_id = ? AND epost <> ""', [$nid]) as $d) {
            send_epost($d['epost'], 'Nissevenn: ' . $inn['navn'], "Hei {$d['navn']}!\n\nDu er med i nissevenn-trekningen «{$inn['navn']}».\nÅpne den hemmelige lenken din for å se hvem du skal gi gave til:\n\n" . abs_url('nissevenn/d/' . $d['kode'] . '/')
                . ($inn['melding'] !== '' ? "\n\nHilsen fra arrangøren:\n{$inn['melding']}" : ''));
        }
        if ($inn['epost'] !== '') send_epost($inn['epost'], 'Styreside for ' . $inn['navn'], "Her er styresiden for nissevenn-trekningen «{$inn['navn']}»:\n\n" . abs_url('nissevenn/a/' . $akode . '/') . "\n\nDer finner du lenkene til alle deltakerne.");
        flash('Trekningen er gjort!');
        redirect('nissevenn/a/' . $akode . '/');
    }
}
?>
<h1>Nissevenn – hemmelig julenisse</h1>
<p>Trekk hvem som skal gi gave til hvem – for familien, vennegjengen, klassen eller jobben. Gratis, og ingen trenger å lage bruker.</p>
<ol class="steps">
<li><strong>Skriv inn deltakerne</strong><span>Ett navn per linje, gjerne med e-post.</span></li>
<li><strong>Trekk</strong><span>Alle får sin egen hemmelige lenke. Ikke engang du vet hvem som har hvem.</span></li>
<li><strong>Ønskelister</strong><span>Hver deltaker kan legge inn ønsker, så nissen vet hva hen skal kjøpe.</span></li>
</ol>
<form method="post" action="<?= e(url('nissevenn/')) ?>" class="form card">
<?= csrf_felt() ?>
<div class="grid-2">
<div class="field"><label for="s-n">Navn på trekningen</label><input type="text" id="s-n" name="navn" value="<?= e($inn['navn']) ?>" maxlength="100" placeholder="For eksempel «Familien Hansen jul <?= date('Y') ?>»" required></div>
<div class="field"><label for="s-b">Budsjett per gave <span class="muted">(kr, valgfritt)</span></label><input type="text" id="s-b" name="budsjett" value="<?= e($inn['budsjett']) ?>" inputmode="numeric" placeholder="300"></div>
<div class="field"><label for="s-d">Dato for gaveutveksling <span class="muted">(valgfritt)</span></label><input type="date" id="s-d" name="dato" value="<?= e($inn['dato']) ?>"></div>
<div class="field"><label for="s-e">Din e-post <span class="muted">(valgfritt – får styrelenken)</span></label><input type="email" id="s-e" name="epost" value="<?= e($inn['epost']) ?>"></div>
</div>
<div class="field"><label for="s-p">Deltakere – ett navn per linje <span class="muted">(e-post etter navnet er valgfritt)</span></label>
<textarea id="s-p" name="deltakere" rows="7" required placeholder="Kari kari@example.no&#10;Ola&#10;Per per@example.no&#10;Lise"><?= e($inn['deltakere']) ?></textarea></div>
<div class="field"><label for="s-m">Hilsen til deltakerne <span class="muted">(valgfritt)</span></label><textarea id="s-m" name="melding" rows="2" maxlength="1000" placeholder="For eksempel: «Gavene deles ut på julaften kl. 17»"><?= e($inn['melding']) ?></textarea></div>
<button type="submit" class="btn btn-big">Lag trekning</button>
</form>
