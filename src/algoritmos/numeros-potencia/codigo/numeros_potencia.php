<?php

// @mostrar
function potencia(int $base, int $n, int $m): int
{
    $r = 1;
    $base %= $m;
    while ($n > 0) {
        if ($n & 1) $r = $r * $base % $m; // este bit de $n hace falta
        $base = $base * $base % $m; // la siguiente: al cuadrado
        $n >>= 1;
    }
    return $r;
}
// @fin

echo potencia(7, 13, 11), "\n";
echo potencia(2, 1000000, 1000000007), "\n";
