<?php

// @mostrar
function masBarato(array $precio): int
{
    $d = []; // $d[$f][$c]: lo mínimo para llegar ahí
    foreach ($precio as $f => $fila) {
        foreach ($fila as $c => $p) {
            $arriba = $d[$f - 1][$c] ?? PHP_INT_MAX;
            $izquierda = $d[$f][$c - 1] ?? PHP_INT_MAX;
            $antes = $f + $c === 0 ? 0 : min($arriba, $izquierda);
            $d[$f][$c] = $antes + $p;
        }
    }
    return $d[$f][$c]; // la última casilla
}
// @fin

$t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]];
echo masBarato($t), "\n";
