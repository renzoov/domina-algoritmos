<?php

// @mostrar
function lenta(array $xs): int // la mayor suma de dos: prueba todas las parejas
{
    $mejor = PHP_INT_MIN;
    for ($i = 0; $i < count($xs); $i++) {
        for ($j = 0; $j < $i; $j++) $mejor = max($mejor, $xs[$i] + $xs[$j]);
    }
    return $mejor;
}

function rapida(array $xs): int // se queda con los dos mayores. Tiene un fallo
{
    $primero = $segundo = 0;
    foreach ($xs as $x) {
        if ($x > $primero) [$primero, $segundo] = [$x, $primero];
        elseif ($x > $segundo) $segundo = $x;
    }
    return $primero + $segundo;
}

function buscaFallo(): array
{
    for ($a = -1; $a <= 2; $a++) { // todos los casos pequeños
        for ($b = -1; $b <= 2; $b++) {
            foreach ([[$a, $b], [$a, $b, 0], [$a, $b, 1]] as $xs) {
                if (lenta($xs) !== rapida($xs)) return $xs;
            }
        }
    }
    return [];
}
// @fin

echo implode(' ', buscaFallo()), "\n";
