<?php

// @mostrar
function menosCuentas(array $lados): int // la matriz $i mide $lados[$i] × $lados[$i + 1]
{
    $n = count($lados) - 1;
    $d = array_fill(0, $n, array_fill(0, $n, 0)); // $d[$i][$j]: multiplicar de la i a la j
    for ($largo = 2; $largo <= $n; $largo++) { // primero los tramos cortos
        for ($i = 0; $i + $largo <= $n; $i++) {
            $j = $i + $largo - 1;
            $d[$i][$j] = PHP_INT_MAX;
            for ($k = $i; $k < $j; $k++) { // $k: dónde va la última multiplicación
                $cuentas = $d[$i][$k] + $d[$k + 1][$j] + $lados[$i] * $lados[$k + 1] * $lados[$j + 1];
                $d[$i][$j] = min($d[$i][$j], $cuentas);
            }
        }
    }
    return $d[0][$n - 1];
}
// @fin

$ls = [10, 20, 5, 30, 6];
echo menosCuentas($ls), "\n";
