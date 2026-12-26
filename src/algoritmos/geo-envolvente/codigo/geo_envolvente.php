<?php

// @mostrar
function cruz(array $a, array $b, array $c): int
{
    return ($b[0] - $a[0]) * ($c[1] - $a[1]) - ($b[1] - $a[1]) * ($c[0] - $a[0]);
}

function media(array $orden): array
{
    $m = [];
    foreach ($orden as $p) {
        while (count($m) > 1 && cruz($m[count($m) - 2], end($m), $p) <= 0) array_pop($m); // el último se quedaba hacia dentro
        $m[] = $p;
    }
    array_pop($m); // la punta la pone la otra media
    return $m;
}

function envolvente(array $ps): array
{
    sort($ps); // de izquierda a derecha
    if (count($ps) < 3) return $ps;
    return [...media($ps), ...media(array_reverse($ps))]; // la de abajo y la de arriba
}
// @fin

$r = envolvente([[0, 1], [1, 4], [2, 0], [2, 2], [4, 2], [5, 4], [6, 1]]);
echo implode(' ', array_map(fn($p) => implode(',', $p), $r)), "\n";
