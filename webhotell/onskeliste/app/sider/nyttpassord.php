<?php
defined('OL') or exit;
$side['tittel'] = 'Nytt passord';
$side['klasse'] = 'slim';
$side['noindex'] = true;
$t = (string)($_GET['t'] ?? $_POST['t'] ?? '');
if (!preg_match('/^[a-f0-9]{64}$/', $t) || !bruk_nokkel($t, 'passord', false)) {
    flash('Lenken er brukt opp eller for gammel. Be om en ny.', 'error');
    redirect('glemtpassord/');
}
if (er_post()) {
    $p = (string)($_POST['passord'] ?? '');
    if (strlen($p) < 8) flash('Passordet må ha minst 8 tegn.', 'error');
    elseif ($p !== (string)($_POST['passord2'] ?? '')) flash('Passordene er ikke like.', 'error');
    elseif ($id = bruk_nokkel($t, 'passord')) {
        q('UPDATE ol_brukere SET pass_hash = ? WHERE id = ?', [password_hash($p, PASSWORD_DEFAULT), $id]);
        q('DELETE FROM ol_nokler WHERE bruker_id = ?', [$id]); // logger ut alle andre enheter
        $eier = ko_eier_bekreftet($id); // lenken kom fra e-posten, så adressen er bekreftet
        $til = $eier || ($_POST['til'] ?? '') === 'konto';
        ko_logg('konto', 'Valgte nytt passord fra e-posten', $id);
        logg_inn($id, $til);
        if ($til) redirect('brukerkonto.php?gjor=tilbake');
        flash('Passordet er endret.');
        redirect('yours/');
    }
}
?>
<h1>Nytt passord</h1>
<form method="post" action="<?= e(url('nyttpassord/')) ?>" class="form">
<?= csrf_felt() ?>
<input type="hidden" name="t" value="<?= e($t) ?>">
<?php if (($_GET['til'] ?? $_POST['til'] ?? '') === 'konto'): ?><input type="hidden" name="til" value="konto">
<?php endif; ?>
<div class="field"><label for="n-p">Nytt passord</label><input type="password" id="n-p" name="passord" autocomplete="new-password" required minlength="8"><small>Minst 8 tegn.</small></div>
<div class="field"><label for="n-p2">Gjenta passord</label><input type="password" id="n-p2" name="passord2" autocomplete="new-password" required minlength="8"></div>
<button type="submit" class="btn">Lagre passord</button>
</form>
