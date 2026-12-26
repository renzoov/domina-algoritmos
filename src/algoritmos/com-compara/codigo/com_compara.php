<?php

// @mostrar
function lento(array $xs): int // prueba todos los trozos: seguro que acierta
{
    $mejor = PHP_INT_MIN;
    foreach ($xs as $i => $_)
        for ($j = $i, $suma = 0; $j < count($xs); $j++) $mejor = max($mejor, $suma += $xs[$j]);
    return $mejor;
}

function rapido(array $xs): int // el que quieres enviar
{
    $mejor = $actual = 0;
    foreach ($xs as $x) {
        $actual = max($actual + $x, 0);
        $mejor = max($mejor, $actual);
    }
    return $mejor;
}

function compara(int $s): ?array
{
    for ($n = 1; $n <= 6; $n++) // primero, casos diminutos
        for ($vez = 0; $vez < 100; $vez++) {
            $xs = [];
            while (count($xs) < $n) $xs[] = ($s = $s * 48271 % 2147483647) % 7 - 3;
            if (lento($xs) !== rapido($xs)) return [$xs, lento($xs), rapido($xs)];
        }
    return null;
}
// @fin

echo implode(' ', array_map('json_encode', compara(2026))), "\n";
