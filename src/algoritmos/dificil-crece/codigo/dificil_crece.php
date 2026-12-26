<?php

// @mostrar
function mayor(callable $coste, int $limite): int // el n más grande que aún cabe
{
    $n = 0;
    while ($coste($n + 1) <= $limite) $n++;
    return $n;
}

$costes = [fn($n) => $n ** 2, fn($n) => $n ** 3, fn($n) => 2 ** $n, fn($n) => array_product(range(1, $n))];
// @fin

echo implode(' ', array_map(fn($c) => mayor($c, 10 ** 9), $costes)), "\n";
echo implode(' ', array_map(fn($c) => mayor($c, 10 ** 12), $costes)), "\n";
