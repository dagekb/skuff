<?php
defined('OL') or exit;
if (er_post()) {
    logg_ut();
    flash('Du er logget ut.', 'info');
}
redirect('');
