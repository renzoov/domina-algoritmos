<?php

// @mostrar
function medidas(int $elementos, float $error): array
{
    $bits = (int) ceil($elementos * log(1 / $error) / M_LN2 ** 2);
    return [$bits, (int) round($bits / $elementos * M_LN2)];
}

function casillas(int $h1, int $h2, int $bits, int $funciones): array // dos hashes bastan: los demás salen de ellos
{
    return array_map(fn($i) => ($h1 + $i * $h2) % $bits, range(0, $funciones - 1));
}
// @fin

echo implode(' ', medidas(1000, 0.01)), "\n";
echo implode(' ', medidas(1000, 0.001)), "\n";
echo implode(' ', casillas(5, 7, 20, 4)), "\n";
