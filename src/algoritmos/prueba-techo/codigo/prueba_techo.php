<?php

// @mostrar
function mochila(array $cajas, int $caben): int // [valor, kilos], de más a menos valor por kilo
{
    $mejor = 0;
    probar($cajas, 0, 0, $caben, $mejor);
    return $mejor;
}

function probar(array $cajas, int $k, int $valor, int $quedan, int &$mejor): void
{
    $mejor = max($mejor, $valor);
    if (techo($cajas, $k, $valor, $quedan) <= $mejor) return; // ni con suerte mejora: se corta
    [$v, $kilos] = $cajas[$k];
    if ($kilos <= $quedan) probar($cajas, $k + 1, $valor + $v, $quedan - $kilos, $mejor); // con la caja
    probar($cajas, $k + 1, $valor, $quedan, $mejor); // sin la caja
}

function techo(array $cajas, int $k, int $valor, int $quedan): float // lo máximo, si se pudieran partir
{
    foreach (array_slice($cajas, $k) as [$v, $kilos]) {
        if ($kilos > $quedan) return $valor + $v * $quedan / $kilos;
        $valor += $v;
        $quedan -= $kilos;
    }
    return $valor;
}
// @fin

$cs = [[40, 2], [60, 4], [50, 5], [18, 6]];
echo mochila($cs, 10), "\n";
