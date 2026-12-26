<?php

// @mostrar
function porFrecuencia(string $texto): string
{
    $veces = [];
    foreach (str_split($texto) as $c) $veces[$c] = ($veces[$c] ?? 0) + 1; // la primera vez, desde 0
    $letras = array_keys($veces);
    usort($letras, fn($x, $y) => $veces[$y] <=> $veces[$x] ?: $x <=> $y); // más veces primero; si empatan, por letra
    return implode(' ', array_map(fn($c) => $c . $veces[$c], $letras));
}
// @fin

echo porFrecuencia('banana'), "\n";
