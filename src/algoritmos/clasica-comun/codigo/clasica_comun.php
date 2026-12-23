<?php

// @mostrar
function comun(string $a, string $b): int
{
    $t = array_fill(0, strlen($a) + 1, array_fill(0, strlen($b) + 1, 0)); // $t[$f][$c]: f letras de a, c de b
    for ($f = 1; $f <= strlen($a); $f++) {
        for ($c = 1; $c <= strlen($b); $c++) {
            $t[$f][$c] = $a[$f - 1] === $b[$c - 1]
                ? $t[$f - 1][$c - 1] + 1 // la misma letra: se aprovecha
                : max($t[$f - 1][$c], $t[$f][$c - 1]); // se descarta una u otra
        }
    }
    return $t[strlen($a)][strlen($b)];
}
// @fin

echo comun('GASTO', 'GATOS'), "\n";
