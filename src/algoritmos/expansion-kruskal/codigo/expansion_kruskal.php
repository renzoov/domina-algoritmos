<?php

// @mostrar
function kruskal(int $n, array $aristas): array
{
    $jefe = range(0, $n - 1); // unión-búsqueda: cada nodo, su propio jefe
    $busca = function (int $x) use (&$jefe): int {
        while ($jefe[$x] !== $x) $x = $jefe[$x] = $jefe[$jefe[$x]]; // acorta el camino
        return $x;
    };
    usort($aristas, fn($x, $y) => $x[2] <=> $y[2]); // de barata a cara
    $elegidas = [];
    foreach ($aristas as [$a, $b, $precio]) {
        [$ra, $rb] = [$busca($a), $busca($b)];
        if ($ra !== $rb) { // une dos grupos distintos
            $jefe[$ra] = $rb;
            $elegidas[] = $precio;
        }
    }
    return $elegidas;
}
// @fin

$a = [[0, 1, 6], [0, 2, 5], [1, 2, 2], [1, 3, 7], [2, 3, 8], [2, 4, 9], [3, 4, 3], [3, 5, 4], [4, 5, 1]];
echo implode(' ', kruskal(6, $a)), "\n";
