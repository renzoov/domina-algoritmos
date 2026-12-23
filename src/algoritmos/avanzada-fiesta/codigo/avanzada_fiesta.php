<?php

// @mostrar
function fiesta(array $hijos, array $alegria): int
{
    return max(mira($hijos, $alegria, 0));
}

function mira(array $hijos, array $alegria, int $i): array // devuelve dos números: si va $i, y si no va
{
    [$va, $noVa] = [$alegria[$i], 0];
    foreach ($hijos[$i] as $h) {
        [$hVa, $hNoVa] = mira($hijos, $alegria, $h);
        $va += $hNoVa; // si va el jefe, este se queda en casa
        $noVa += max($hVa, $hNoVa); // si no, lo que más convenga
    }
    return [$va, $noVa];
}
// @fin

$hijos = [[1, 2], [3, 4], [5], [], [], []];
$alegria = [3, 9, 4, 2, 3, 8];
echo fiesta($hijos, $alegria), "\n";
