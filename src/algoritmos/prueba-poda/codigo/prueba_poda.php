<?php

// @mostrar
function grupos(array $numeros, int $meta): array // todos positivos
{
    return probar($numeros, $meta, 0, 0, array_sum($numeros));
}

function probar(array $numeros, int $meta, int $k, int $suma, int $resto): array
{
    if ($suma === $meta) return [1, 1];
    if ($suma > $meta || $suma + $resto < $meta) return [0, 1]; // se pasó, o ya no llega: se corta
    $x = $numeros[$k];
    $con = probar($numeros, $meta, $k + 1, $suma + $x, $resto - $x);
    $sin = probar($numeros, $meta, $k + 1, $suma, $resto - $x);
    return [$con[0] + $sin[0], $con[1] + $sin[1] + 1]; // hallados y nodos
}
// @fin

$xs = [7, 5, 4, 2];
echo implode(' ', grupos($xs, 9)), "\n";
