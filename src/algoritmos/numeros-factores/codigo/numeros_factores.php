<?php

// @mostrar
function factores(int $n): array
{
    $primos = [];
    for ($p = 2; $p * $p <= $n; $p++) { // n va bajando, y la raíz también
        while ($n % $p === 0) {
            $primos[] = $p;
            $n = intdiv($n, $p);
        }
    }
    if ($n > 1) $primos[] = $n; // lo que queda es primo
    return $primos;
}
// @fin

echo implode(' ', factores(360)), "\n";
echo implode(' ', factores(84)), "\n";
