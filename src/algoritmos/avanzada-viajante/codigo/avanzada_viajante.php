<?php

// @mostrar
function vuelta(array $km): array
{
    $n = count($km);
    $todas = (1 << $n) - 1; // todos los bits encendidos
    $d = array_fill(0, $todas + 1, array_fill(0, $n, INF)); // $d[$grupo][$a]: acabando en $a
    $antes = []; // de qué ciudad se vino
    $d[1][0] = 0; // solo la 0
    for ($g = 1; $g <= $todas; $g++) {
        for ($a = 0; $a < $n; $a++) {
            for ($b = 1; $b < $n; $b++) {
                if ($g >> $b & 1) continue; // $b ya está en el grupo
                [$nuevo, $total] = [$g | 1 << $b, $d[$g][$a] + $km[$a][$b]];
                if ($total < $d[$nuevo][$b]) {
                    $d[$nuevo][$b] = $total;
                    $antes[$nuevo][$b] = $a;
                }
            }
        }
    }
    $a = 1; // la última antes de volver
    for ($c = 2; $c < $n; $c++) if ($d[$todas][$c] + $km[$c][0] < $d[$todas][$a] + $km[$a][0]) $a = $c;
    $ruta = [0];
    for ($g = $todas; $g > 1; ) { // se deshace el camino
        array_unshift($ruta, $a);
        [$g, $a] = [$g ^ 1 << $a, $antes[$g][$a]];
    }
    return [0, ...$ruta];
}
// @fin

$km = [[0, 4, 9, 7], [4, 0, 3, 8], [9, 3, 0, 2], [7, 8, 2, 0]];
echo implode(' ', vuelta($km)), "\n";
