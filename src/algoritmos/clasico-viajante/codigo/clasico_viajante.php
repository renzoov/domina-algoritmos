<?php

// @mostrar
function viajante(array $km): int
{
    $n = count($km);
    $mejor = array_fill(0, 1 << $n, array_fill(0, $n, INF)); // [grupo][a]: visitar el grupo y acabar en a
    $mejor[1][0] = 0; // el grupo {0}
    for ($grupo = 1; $grupo < 1 << $n; $grupo++) {
        for ($a = 0; $a < $n; $a++) {
            if ($mejor[$grupo][$a] === INF) continue;
            for ($b = 0; $b < $n; $b++) {
                if ($grupo >> $b & 1) continue; // b ya está en el grupo
                $nuevo = $grupo | 1 << $b;
                $mejor[$nuevo][$b] = min($mejor[$nuevo][$b], $mejor[$grupo][$a] + $km[$a][$b]);
            }
        }
    }
    return min(array_map(fn($a) => $mejor[(1 << $n) - 1][$a] + $km[$a][0], range(0, $n - 1)));
}
// @fin

$g = [[0, 18, 14, 25, 14, 11], [18, 0, 22, 10, 8, 11], [14, 22, 0, 32, 15, 21], [25, 10, 32, 0, 18, 15], [14, 8, 15, 18, 0, 12], [11, 11, 21, 15, 12, 0]];
echo viajante($g), "\n";
