<?php

// @mostrar
function masCorto(array $xs, int $meta): int
{
    $izq = $suma = 0;
    $mejor = PHP_INT_MAX; // aún no hay ninguno
    foreach ($xs as $der => $x) {
        $suma += $x;
        while ($suma >= $meta) { // mientras valga…
            $mejor = min($mejor, $der - $izq + 1); // …se apunta…
            $suma -= $xs[$izq++]; // …y se intenta más corto
        }
    }
    return $mejor === PHP_INT_MAX ? 0 : $mejor;
}
// @fin

echo masCorto([1, 4, 2, 5, 1, 3], 7), "\n";
echo masCorto([1, 4, 2, 5, 1, 3], 100), "\n";
