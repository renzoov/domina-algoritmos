<?php

// @mostrar
function cabe(int $n, float $limite = 1e8): string
{
    $f = 1;
    for ($i = 2; $i <= $n && $f <= $limite; $i++) $f *= $i; // factorial, parando en cuanto se pasa
    return match (true) {
        $f <= $limite => 'n!',
        2 ** $n <= $limite => '2^n',
        $n ** 3 <= $limite => 'n^3',
        $n ** 2 <= $limite => 'n^2',
        $n * log($n, 2) <= $limite => 'n log n',
        $n <= $limite => 'n',
        default => 'log n',
    };
}
// @fin

foreach ([10, 20, 300, 5000, 100000, 10000000, 1000000000] as $n) echo $n, ' ', cabe($n), "\n";
