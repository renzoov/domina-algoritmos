<?php

// @mostrar
function cuantos(array $xs, int $k): int
{
    $vistos = [0 => 1]; // antes de empezar, la suma es 0
    $suma = $total = 0;
    foreach ($xs as $x) {
        $suma += $x;
        $total += $vistos[$suma - $k] ?? 0; // comienzos que dejan justo $k
        $vistos[$suma] = ($vistos[$suma] ?? 0) + 1;
    }
    return $total;
}
// @fin

echo cuantos([2, 3, -1, 4, 1, -2], 4), "\n";
