<?php

// @mostrar
function mochila(array $cajas, int $caben): int // una sola fila
{
    $d = array_fill(0, $caben + 1, 0);
    foreach ($cajas as [$kilos, $valor]) {
        for ($c = $caben; $c >= $kilos; $c--) { // de derecha a izquierda
            $d[$c] = max($d[$c], $valor + $d[$c - $kilos]);
        }
    }
    return $d[$caben];
}

function comun(string $a, string $b): int // dos filas: la de arriba y la que se escribe
{
    $arriba = array_fill(0, strlen($b) + 1, 0);
    foreach (str_split($a) as $x) {
        $fila = [0];
        for ($c = 1; $c <= strlen($b); $c++) {
            $fila[$c] = $x === $b[$c - 1] ? $arriba[$c - 1] + 1 : max($arriba[$c], $fila[$c - 1]);
        }
        $arriba = $fila;
    }
    return $arriba[strlen($b)];
}
// @fin

$cs = [[1, 1], [3, 4], [4, 5], [5, 7]];
echo mochila($cs, 7), "\n";
echo comun('GASTO', 'GATOS'), "\n";
