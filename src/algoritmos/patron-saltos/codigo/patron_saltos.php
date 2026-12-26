<?php

// @mostrar
function buscar(string $texto, string $patron): int
{
    $n = strlen($texto);
    $m = strlen($patron);
    $salto = []; // cuánto avanzar según la última letra de la ventana
    for ($i = 0; $i < $m - 1; $i++) $salto[$patron[$i]] = $m - 1 - $i; // si se repite, vale la de más a la derecha
    for ($i = 0; $i + $m <= $n;) {
        $j = $m - 1;
        while ($j >= 0 && $texto[$i + $j] === $patron[$j]) $j--; // de derecha a izquierda
        if ($j < 0) return $i;
        $i += $salto[$texto[$i + $m - 1]] ?? $m; // si no está en el patrón, se salta entero
    }
    return -1;
}
// @fin

echo buscar('UN GATO Y UN PERRO', 'PERRO'), "\n";
