<?php

// @mostrar
function raiz(array &$jefe, int $v): int
{
    while ($jefe[$v] !== $v) $v = $jefe[$v] = $jefe[$jefe[$v]]; // de paso, acorta el camino
    return $v;
}

function grupos(int $n, array $cables): int
{
    $jefe = range(0, $n - 1); // cada una manda en su grupo
    $cuantos = $n;
    foreach ($cables as [$a, $b]) {
        $a = raiz($jefe, $a);
        $b = raiz($jefe, $b);
        if ($a === $b) continue;
        $jefe[$a] = $b; // une dos grupos distintos
        $cuantos--;
    }
    return $cuantos;
}

function mover(int $n, array $cables): int
{
    return count($cables) >= $n - 1 ? grupos($n, $cables) - 1 : -1;
}
// @fin

$cables = [[0, 1], [1, 2], [0, 2], [3, 4]];
echo grupos(5, $cables), ' ', mover(5, $cables), "\n";
