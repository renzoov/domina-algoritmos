<?php

// @mostrar
function potencia(int $base, int $n): int
{
    if ($n === 0) return 1;
    $mitad = potencia($base, intdiv($n, 2)); // una sola llamada
    $cuadrado = $mitad * $mitad;
    return $n % 2 ? $cuadrado * $base : $cuadrado; // impar: falta una
}
// @fin

echo potencia(3, 13), "\n";
echo potencia(2, 20), "\n";
