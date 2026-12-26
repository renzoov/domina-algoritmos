<?php

// @mostrar
const BASE = 256;
const M = 1_000_003; // un primo

function buscar(string $texto, string $patron): int
{
    $n = strlen($texto);
    $m = strlen($patron);
    if ($m > $n) return -1;
    $huella = $ventana = 0;
    $alta = 1; // lo que vale la primera letra
    for ($i = 1; $i < $m; $i++) $alta = $alta * BASE % M;
    for ($i = 0; $i < $m; $i++) {
        $huella = ($huella * BASE + ord($patron[$i])) % M;
        $ventana = ($ventana * BASE + ord($texto[$i])) % M;
    }
    for ($i = 0; $i + $m <= $n; $i++) {
        if ($ventana === $huella && substr($texto, $i, $m) === $patron) return $i; // misma huella: se comprueba
        if ($i + $m === $n) break;
        $queda = ($ventana + M - ord($texto[$i]) * $alta % M) % M; // sale una letra…
        $ventana = ($queda * BASE + ord($texto[$i + $m])) % M; // …y entra otra
    }
    return -1;
}
// @fin

echo buscar('3141592653', '265'), "\n";
