<?php
defined('OL') or exit;
$side['tittel'] = 'Glemt passord';
$side['noindex'] = true;
if (er_post()) {
    $epost = mb_strtolower(post('epost', 190));
    $b = filter_var($epost, FILTER_VALIDATE_EMAIL) ? rad('SELECT * FROM ol_brukere WHERE epost = ?', [$epost]) : null;
    if ($b && bremse('glemt|' . $epost, 3, 900) && bremse('glemt-ip|' . ip_hash(), 10, 3600)) {
        $t = lag_nokkel((int)$b['id'], 'passord', 60);
        send_epost($b['epost'], 'Lag nytt passord', "Hei {$b['fornavn']}!\n\nTrykk på lenken for å lage et nytt passord. Den virker i én time:\n\n" . abs_url('nyttpassord/?' . (($_POST['til'] ?? '') === 'konto' ? 'til=konto&' : '') . 't=' . $t) . "\n\nHvis du ikke ba om dette, kan du se bort fra e-posten.");
    }
    flash('Hvis det finnes en bruker med den adressen, har vi sendt en lenke. Sjekk e-posten din.', 'info');
    redirect('glemtpassord/');
}
?>
<h1>Glemt passord</h1>
<p>Skriv inn e-postadressen din, så sender vi deg en lenke der du kan lage et nytt passord.</p>
<form method="post" action="<?= e(url('glemtpassord/')) ?>" class="form narrow">
<?= csrf_felt() ?>
<?php if (($_GET['til'] ?? '') === 'konto'): ?><input type="hidden" name="til" value="konto">
<?php endif; ?>
<div class="field"><label for="g-e">E-postadresse</label><input type="email" id="g-e" name="epost" autocomplete="email" required></div>
<button type="submit" class="btn">Send lenke</button>
</form>
