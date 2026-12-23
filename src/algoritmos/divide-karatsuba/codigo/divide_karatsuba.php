<?php

// @mostrar
function karatsuba(int $x, int $y): int
{
    if ($x < 10 || $y < 10) return $x * $y; // una cifra: tabla de multiplicar
    $corte = 10 ** intdiv(strlen((string) max($x, $y)), 2);
    [$a, $b] = [intdiv($x, $corte), $x % $corte]; // $x = $a · $corte + $b
    [$c, $d] = [intdiv($y, $corte), $y % $corte];
    $altas = karatsuba($a, $c);
    $bajas = karatsuba($b, $d);
    $medio = karatsuba($a + $b, $c + $d) - $altas - $bajas; // el tercer producto
    return $altas * $corte * $corte + $medio * $corte + $bajas;
}
// @fin

echo karatsuba(1234, 5678), "\n";
