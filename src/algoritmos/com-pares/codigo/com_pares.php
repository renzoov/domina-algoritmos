<?php

// @mostrar
function pares(array $numeros, int $k): int
{
    $vistos = array_fill(0, $k, 0); // cuántos han pasado con cada resto
    $total = 0;
    foreach ($numeros as $x) {
        $r = $x % $k;
        $total += $vistos[($k - $r) % $k]; // los que completan a $x
        $vistos[$r]++;
    }
    return $total;
}
// @fin

echo pares([3, 1, 4, 1, 5, 9, 2, 6], 5), "\n";
echo pares(range(1, 200000), 5), "\n";
