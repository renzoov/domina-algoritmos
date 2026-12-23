<?php

// @mostrar
const PAREJA = [')' => '(', ']' => '[', '}' => '{'];

function equilibrado(string $texto): bool
{
    $pila = [];
    foreach (str_split($texto) as $c) {
        if (in_array($c, PAREJA)) $pila[] = $c;
        elseif (isset(PAREJA[$c])) {
            if (array_pop($pila) !== PAREJA[$c]) return false;
        }
    }
    return $pila === [];
}
// @fin

foreach (['{[()]}', '([)]', '(()', 'f(a[0])'] as $texto) echo equilibrado($texto) ? 'si' : 'no', "\n";
