<?php

// @mostrar
const FECHA = '/(\d{4})-(\d{2})-(\d{2})/'; // las barras de los extremos la delimitan

function fechas(string $texto): array
{
    preg_match_all(FECHA, $texto, $m);
    return $m[0]; // $m[0], las enteras; $m[1], los años…
}

function darLaVuelta(string $texto): string
{
    return preg_replace(FECHA, '$3/$2/$1', $texto); // cada paréntesis, por su número
}
// @fin

$t = 'del 2026-12-25 al 2027-01-06';
echo implode(' ', fechas($t)), "\n";
echo darLaVuelta($t), "\n";
