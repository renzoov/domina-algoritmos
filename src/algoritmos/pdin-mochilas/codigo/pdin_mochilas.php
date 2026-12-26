<?php

// @mostrar
function unaVez(array $xs, int $meta): int
{
    $d = [1, ...array_fill(0, $meta, 0)];
    foreach ($xs as $x) {
        for ($s = $meta; $s >= $x; $s--) $d[$s] += $d[$s - $x]; // de mayor a menor: cada $x se usa una vez
    }
    return $d[$meta];
}

function sinLimite(array $xs, int $meta): int
{
    $d = [1, ...array_fill(0, $meta, 0)];
    foreach ($xs as $x) {
        for ($s = $x; $s <= $meta; $s++) $d[$s] += $d[$s - $x]; // de menor a mayor: $x se puede repetir
    }
    return $d[$meta];
}

function conOrden(array $xs, int $meta): int
{
    $d = [1, ...array_fill(0, $meta, 0)];
    for ($s = 1; $s <= $meta; $s++) { // las sumas, por fuera
        foreach ($xs as $x) if ($x <= $s) $d[$s] += $d[$s - $x]; // cualquiera puede ser el último
    }
    return $d[$meta];
}
// @fin

$xs = [1, 2, 3];
echo unaVez($xs, 4), ' ', sinLimite($xs, 4), ' ', conOrden($xs, 4), "\n";
