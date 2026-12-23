<?php

// @mostrar
function evaluar(string $expresion): int
{
    $pila = [];
    foreach (explode(' ', $expresion) as $pieza) {
        if (is_numeric($pieza)) {
            $pila[] = (int) $pieza;
            continue;
        }
        $b = array_pop($pila); // el de arriba es el segundo
        $a = array_pop($pila);
        $pila[] = match ($pieza) {
            '+' => $a + $b,
            '-' => $a - $b,
            '*' => $a * $b,
            '/' => intdiv($a, $b),
        };
    }
    return array_pop($pila);
}
// @fin

echo evaluar('3 4 2 * +'), "\n", evaluar('8 2 - 3 /'), "\n";
