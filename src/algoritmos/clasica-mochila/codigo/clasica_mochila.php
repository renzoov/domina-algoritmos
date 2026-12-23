<?php

// @mostrar
function mochila(array $cajas, int $caben): int // cada caja: [kilos, valor]
{
    $arriba = array_fill(0, $caben + 1, 0); // sin cajas, todo vale 0
    foreach ($cajas as [$kilos, $valor]) {
        $fila = $arriba; // sin esta caja
        for ($c = $kilos; $c <= $caben; $c++) {
            $fila[$c] = max($fila[$c], $valor + $arriba[$c - $kilos]); // con ella
        }
        $arriba = $fila; // la siguiente solo mira esta
    }
    return $arriba[$caben];
}
// @fin

$cs = [[1, 1], [3, 4], [4, 5], [5, 7]];
echo mochila($cs, 7), "\n";
