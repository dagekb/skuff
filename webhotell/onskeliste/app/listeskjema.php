<?php
// Feltene for navn, anledning, dato og innstillinger på en liste (brukes når listen lages og endres).
declare(strict_types=1);
defined('OL') or exit;

function liste_fra_skjema(): array {
    $dato = post('dato', 10);
    $vipps = preg_replace('/\D/', '', post('vipps', 20)) ?? '';
    return [
        'navn' => post('navn', 120),
        'anledning' => isset(ANLEDNINGER[(int)($_POST['anledning'] ?? 0)]) ? (int)$_POST['anledning'] : 10,
        'dato' => preg_match('/^\d{4}-\d{2}-\d{2}$/', $dato) && strtotime($dato) ? $dato : null,
        'beskrivelse' => post('beskrivelse', 2000),
        'sokbar' => empty($_POST['sokbar']) || !empty(bruker()['forelder']) ? 0 : 1, // en profil (ofte et barn) skal aldri kunne søkes opp
        'tema' => isset(TEMAER[post('tema', 20)]) ? post('tema', 20) : '',
        'vipps' => strlen($vipps) >= 5 && strlen($vipps) <= 12 ? $vipps : '',
        'pengetekst' => post('pengetekst', 200),
    ];
}

function liste_felter(array $l, bool $alle): string {
    $anl = [];
    foreach (ANLEDNINGER as $id => [$navn]) $anl[$id] = $navn;
    asort($anl, SORT_LOCALE_STRING);
    unset($anl[10]); $anl[10] = 'Annet';
    ob_start(); ?>
<div class="field"><label for="l-n">Navn på listen</label><input type="text" id="l-n" name="navn" value="<?= e($l['navn']) ?>" maxlength="120" required placeholder="For eksempel «Emmas juleønsker»"></div>
<div class="grid-2">
<div class="field"><label for="l-a">Anledning</label><select id="l-a" name="anledning"><?= valg($anl, $l['anledning']) ?></select></div>
<div class="field"><label for="l-d">Dato <span class="muted">(valgfritt)</span></label><input type="date" id="l-d" name="dato" value="<?= e($l['dato'] ?? '') ?>"></div>
</div>
<div class="field"><label for="l-b">Hilsen til giverne <span class="muted">(valgfritt)</span></label><textarea id="l-b" name="beskrivelse" rows="3" maxlength="2000" placeholder="For eksempel størrelser, favorittfarger eller «brukt er supert»"><?= e($l['beskrivelse']) ?></textarea></div>
<?php if ($alle): ?>
<div class="grid-2">
<div class="field"><label for="l-v">Vipps-nummer for pengeønsker <span class="muted">(valgfritt)</span></label><input type="tel" id="l-v" name="vipps" value="<?= e($l['vipps']) ?>" inputmode="numeric" maxlength="14" placeholder="Mobilnummer eller Vipps-nummer"></div>
<div class="field"><label for="l-p">Hva sparer du til? <span class="muted">(valgfritt)</span></label><input type="text" id="l-p" name="pengetekst" value="<?= e($l['pengetekst']) ?>" maxlength="200" placeholder="For eksempel «Ny sykkel»"></div>
</div>
<div class="field"><label for="l-t">Utseende</label><select id="l-t" name="tema"><?= valg(TEMAER, $l['tema']) ?></select><small>En stripe øverst og en egen papirfarge på listen.</small></div>
<?php endif; ?>
<label class="check"><input type="checkbox" name="sokbar" value="1"<?= $l['sokbar'] ? ' checked' : '' ?>> La listen være søkbar. Da kan folk finne den med navnet ditt eller navnet på listen, og den vises under «Andres lister». Ellers ser bare de som får lenken den.</label>
<?php
    return ob_get_clean();
}
