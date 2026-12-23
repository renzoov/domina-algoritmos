<?php

// @mostrar
function veces(int $n): array
{
    $cuenta = array_fill(0, $n + 1, 0);
    fib($n, $cuenta);
    return $cuenta;
}

function fib(int $k, array &$cuenta): int // fib tal como se define, sin memoria
{
    $cuenta[$k]++;
    return $k < 2 ? $k : fib($k - 1, $cuenta) + fib($k - 2, $cuenta);
}
// @fin

echo implode(' ', veces(6)), "\n";
