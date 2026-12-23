<?php

// @mostrar
function minimas(array $monedas, int $total): int // -1 si no se puede
{
    $d = [0];
    for ($i = 1; $i <= $total; $i++) {
        $d[$i] = $total + 1; // hace de «imposible»
        foreach ($monedas as $m) {
            if ($m <= $i) $d[$i] = min($d[$i], 1 + $d[$i - $m]); // la última moneda fue $m
        }
    }
    return $d[$total] <= $total ? $d[$total] : -1;
}

function maneras(array $monedas, int $total): int
{
    $d = [1, ...array_fill(0, $total, 0)];
    foreach ($monedas as $m) { // primero las monedas: así 1+3 y 3+1 son la misma
        for ($i = $m; $i <= $total; $i++) $d[$i] += $d[$i - $m];
    }
    return $d[$total];
}
// @fin

$ms = [1, 3, 4];
echo minimas($ms, 6), "\n";
echo maneras($ms, 6), "\n";
