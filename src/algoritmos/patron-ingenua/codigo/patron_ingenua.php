<?php

// @mostrar
function buscar(string $texto, string $patron): array
{
    $n = strlen($texto);
    $m = strlen($patron);
    $donde = [];
    for ($i = 0; $i + $m <= $n; $i++) { // cada comienzo posible
        $j = 0;
        while ($j < $m && $texto[$i + $j] === $patron[$j]) $j++; // otra letra que coincide
        if ($j === $m) $donde[] = $i; // coincidieron todas
    }
    return $donde;
}
// @fin

echo implode(' ', buscar('banana', 'ana')), "\n";
