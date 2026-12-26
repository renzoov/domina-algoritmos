<?php

// @mostrar
function pasos(int $n, int $i = 0): int // el texto son $n letras a, sin ninguna b
{
    $cuenta = 0;
    for ($fin = $n; $fin > $i; $fin--) { // un a+ desde $i: primero, todo lo que pueda; después, una menos
        $cuenta += 1 + pasos($n, $fin); // otra vuelta del + de fuera; la b nunca aparece
    }
    return $cuenta;
}
// @fin

foreach ([5, 10, 20] as $n) echo pasos($n), "\n";
