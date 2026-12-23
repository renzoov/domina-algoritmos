<?php

// @mostrar
const M = 1_000_000_007;

function por(array $a, array $b): array // dos matrices de 2 × 2
{
    return array_map(fn($f) => [
        ($f[0] * $b[0][0] + $f[1] * $b[1][0]) % M,
        ($f[0] * $b[0][1] + $f[1] * $b[1][1]) % M,
    ], $a);
}

function fibonacci(int $n): int
{
    $r = [[1, 0], [0, 1]]; // la que no cambia nada, como el 1
    $b = [[1, 1], [1, 0]]; // un paso de Fibonacci
    while ($n > 0) {
        if ($n & 1) $r = por($r, $b);
        $b = por($b, $b);
        $n >>= 1;
    }
    return $r[0][1];
}
// @fin

echo fibonacci(10), "\n";
echo fibonacci(1000000000), "\n";
