<?php

// @mostrar
function conTabla(int $n): int
{
    $tabla = [0, 1];
    for ($i = 2; $i <= $n; $i++) $tabla[$i] = $tabla[$i - 1] + $tabla[$i - 2];
    return $tabla[$n];
}

function conDos(int $n): int
{
    [$a, $b] = [0, 1]; // fib(0) y fib(1)
    for ($i = 0; $i < $n; $i++) [$a, $b] = [$b, $a + $b]; // avanzan una casilla
    return $a;
}
// @fin

echo conTabla(50), "\n";
echo conDos(50), "\n";
