<?php

// @mostrar
function llegaATodos(int $n, array $cables, int $origen): int
{
    $tiempo = array_fill(0, $n, INF);
    $tiempo[$origen] = 0;
    $faltan = $tiempo;
    while ($faltan) {
        $u = array_search(min($faltan), $faltan); // el que antes lo recibe
        unset($faltan[$u]);
        foreach ($cables as [$a, $b, $tarda]) {
            if ($a !== $u) continue;
            $tiempo[$b] = min($tiempo[$b], $tiempo[$u] + $tarda);
            if (isset($faltan[$b])) $faltan[$b] = $tiempo[$b];
        }
    }
    $peor = max($tiempo);
    return $peor === INF ? -1 : $peor; // INF: a alguno no le llega
}
// @fin

echo llegaATodos(4, [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 6], [2, 3, 1]], 0), "\n";
