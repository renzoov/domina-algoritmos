<?php

// @mostrar
function pareja(array $numeros, int $objetivo): array
{
    $n = count($numeros);
    for ($i = 0; $i < $n; $i++) {
        for ($j = $i + 1; $j < $n; $j++) { // solo hacia la derecha: sin repetir parejas
            if ($numeros[$i] + $numeros[$j] === $objetivo) return [$numeros[$i], $numeros[$j]];
        }
    }
    return []; // se probaron todas: no existe
}
// @fin

$xs = [2, 9, 5, 1, 7, 4];
echo implode(' ', pareja($xs, 12)), "\n";
