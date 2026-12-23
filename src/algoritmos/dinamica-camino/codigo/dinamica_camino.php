<?php

// @mostrar
function camino(array $precio): string
{
    $d = $precio; // 1. la tabla, como siempre
    $lee = function (int $f, int $c) use (&$d) { return $d[$f][$c] ?? PHP_INT_MAX; };
    foreach ($precio as $f => $fila) {
        foreach ($fila as $c => $p) {
            if ($f + $c > 0) $d[$f][$c] = $p + min($lee($f - 1, $c), $lee($f, $c - 1));
        }
    }
    [$f, $c, $pasos] = [count($d) - 1, count($d[0]) - 1, '']; // 2. desde el final, hacia atrás
    while ($f + $c > 0) {
        if ($lee($f - 1, $c) <= $lee($f, $c - 1)) {
            $pasos = 'A' . $pasos; // se vino de arriba
            $f--;
        } else {
            $pasos = 'D' . $pasos; // se vino de la izquierda
            $c--;
        }
    }
    return $pasos;
}
// @fin

$t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]];
echo camino($t), "\n";
