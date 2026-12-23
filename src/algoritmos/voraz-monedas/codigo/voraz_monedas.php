<?php

// @mostrar
function cambio(array $monedas, int $falta): array // monedas de mayor a menor
{
    $devueltas = [];
    foreach ($monedas as $m) {
        while ($falta >= $m) { // mientras quepa la más grande
            $devueltas[] = $m;
            $falta -= $m;
        }
    }
    return $devueltas;
}
// @fin

$xs = [50, 20, 10, 5, 2, 1];
$ys = [4, 3, 1];
echo implode(' ', cambio($xs, 88)), "\n";
echo implode(' ', cambio($ys, 6)), "\n";
