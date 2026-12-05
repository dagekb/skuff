<?php
// Databasetabellene. Kjøres automatisk første gang, og når SKJEMA_VERSJON økes.
declare(strict_types=1);
defined('OL') or exit;

const SKJEMA_VERSJON = 1;

function sjekk_skjema(): void {
    try {
        if ((int)verdi('SELECT v FROM ol_meta WHERE k = "skjema"') >= SKJEMA_VERSJON) return;
    } catch (PDOException $e) { /* tabellene finnes ikke ennå */ }
    $m = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
    $sql = [
        "CREATE TABLE IF NOT EXISTS ol_meta (k VARCHAR(40) PRIMARY KEY, v VARCHAR(200) NOT NULL) $m",
        "CREATE TABLE IF NOT EXISTS ol_brukere (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            fornavn VARCHAR(60) NOT NULL, etternavn VARCHAR(60) NOT NULL,
            epost VARCHAR(190) NOT NULL UNIQUE, pass_hash VARCHAR(255) NOT NULL,
            nyhetsbrev TINYINT(1) NOT NULL DEFAULT 0,
            opprettet DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, sist_inn DATETIME NULL) $m",
        "CREATE TABLE IF NOT EXISTS ol_nokler (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, bruker_id INT UNSIGNED NOT NULL,
            type VARCHAR(10) NOT NULL, hash CHAR(64) NOT NULL, utloper DATETIME NOT NULL,
            KEY (hash), KEY (bruker_id)) $m",
        "CREATE TABLE IF NOT EXISTS ol_lister (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, bruker_id INT UNSIGNED NOT NULL,
            kode VARCHAR(16) NOT NULL UNIQUE, navn VARCHAR(120) NOT NULL,
            anledning TINYINT UNSIGNED NOT NULL DEFAULT 10, dato DATE NULL,
            beskrivelse TEXT NOT NULL, sokbar TINYINT(1) NOT NULL DEFAULT 0,
            tema VARCHAR(20) NOT NULL DEFAULT '', vipps VARCHAR(20) NOT NULL DEFAULT '',
            pengetekst VARCHAR(200) NOT NULL DEFAULT '',
            opprettet DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, endret DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            KEY (bruker_id), KEY (sokbar, anledning)) $m",
        "CREATE TABLE IF NOT EXISTS ol_onsker (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, liste_id INT UNSIGNED NOT NULL,
            pos INT NOT NULL DEFAULT 0, navn VARCHAR(200) NOT NULL, lenke VARCHAR(1000) NOT NULL DEFAULT '',
            pris INT UNSIGNED NULL, merknad VARCHAR(1000) NOT NULL DEFAULT '', seksjon VARCHAR(60) NOT NULL DEFAULT '',
            type VARCHAR(15) NOT NULL DEFAULT 'vanlig', stjerne TINYINT(1) NOT NULL DEFAULT 0,
            antall SMALLINT UNSIGNED NOT NULL DEFAULT 1, bilde VARCHAR(80) NOT NULL DEFAULT '',
            opprettet DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            KEY (liste_id, pos)) $m",
        "CREATE TABLE IF NOT EXISTS ol_kjop (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, onske_id INT UNSIGNED NOT NULL,
            navn VARCHAR(60) NOT NULL, antall SMALLINT UNSIGNED NOT NULL DEFAULT 1,
            status VARCHAR(10) NOT NULL, melding VARCHAR(300) NOT NULL DEFAULT '',
            gjest_hash CHAR(64) NOT NULL, bruker_id INT UNSIGNED NULL,
            opprettet DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            KEY (onske_id)) $m",
        "CREATE TABLE IF NOT EXISTS ol_kommentarer (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, liste_id INT UNSIGNED NOT NULL,
            navn VARCHAR(60) NOT NULL, tekst VARCHAR(1000) NOT NULL, gjest_hash CHAR(64) NOT NULL,
            opprettet DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            KEY (liste_id)) $m",
        "CREATE TABLE IF NOT EXISTS ol_nisse (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, kode VARCHAR(24) NOT NULL UNIQUE,
            navn VARCHAR(100) NOT NULL, budsjett INT UNSIGNED NULL, dato DATE NULL,
            epost VARCHAR(190) NOT NULL DEFAULT '', melding VARCHAR(1000) NOT NULL DEFAULT '',
            opprettet DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP) $m",
        "CREATE TABLE IF NOT EXISTS ol_nisse_deltakere (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, nisse_id INT UNSIGNED NOT NULL,
            navn VARCHAR(60) NOT NULL, epost VARCHAR(190) NOT NULL DEFAULT '',
            kode VARCHAR(24) NOT NULL UNIQUE, gir_til INT UNSIGNED NULL,
            onsker VARCHAR(2000) NOT NULL DEFAULT '', sett TINYINT(1) NOT NULL DEFAULT 0,
            KEY (nisse_id)) $m",
        "CREATE TABLE IF NOT EXISTS ol_meldinger (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, type VARCHAR(12) NOT NULL DEFAULT 'feedback',
            navn VARCHAR(100) NOT NULL DEFAULT '', epost VARCHAR(190) NOT NULL DEFAULT '',
            tekst TEXT NOT NULL, liste_id INT UNSIGNED NULL,
            opprettet DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP) $m",
        "CREATE TABLE IF NOT EXISTS ol_bremse (nokkel CHAR(40) NOT NULL, tid INT UNSIGNED NOT NULL, KEY (nokkel, tid)) $m",
        "REPLACE INTO ol_meta (k, v) VALUES ('skjema', '" . SKJEMA_VERSJON . "')",
    ];
    foreach ($sql as $s) db()->exec($s);
}
