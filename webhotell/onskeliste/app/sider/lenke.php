<?php
defined('OL') or exit;
// Innlogging med lenke fra e-post. Lenken logger inn først når knappen trykkes, så e-postprogrammer
// som forhåndsåpner lenker ikke bruker den opp.
$side['tittel'] = 'Logg inn';
$side['klasse'] = 'slim';
$side['noindex'] = true;
$t = (string)($_GET['t'] ?? $_POST['t'] ?? '');
if (!preg_match('/^[a-f0-9]{64}$/', $t) || !bruk_nokkel($t, 'lenke', false)) {
    flash('Lenken er brukt opp eller for gammel. Be om en ny.', 'error');
    redirect('logginn/');
}
if (er_post()) {
    $id = bruk_nokkel($t, 'lenke');
    if ($id) {
        logg_inn($id, true);
        $etter = $_SESSION['etter_inn'] ?? null;
        unset($_SESSION['etter_inn']);
        redirect($etter && str_starts_with($etter, cfg('base')) ? substr($etter, strlen(cfg('base'))) : 'yours/');
    }
    redirect('logginn/');
}
?>
<h1>Logg inn</h1>
<p>Trykk på knappen for å logge inn.</p>
<form method="post" action="<?= e(url('lenke/')) ?>">
<?= csrf_felt() ?>
<input type="hidden" name="t" value="<?= e($t) ?>">
<button type="submit" class="btn btn-big">Logg inn</button>
</form>
