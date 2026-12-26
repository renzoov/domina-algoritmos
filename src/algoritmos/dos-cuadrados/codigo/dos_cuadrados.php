<?php

// @mostrar
function cuadrados(array $xs): array
{
    $sale = array_fill(0, count($xs), 0);
    $i = 0;
    $j = count($xs) - 1;
    for ($k = count($xs) - 1; $k >= 0; $k--) { // se llena desde el final
        $x = abs($xs[$i]) > abs($xs[$j]) ? $xs[$i++] : $xs[$j--]; // el mayor está en una de las puntas
        $sale[$k] = $x * $x;
    }
    return $sale;
}
// @fin

echo implode(' ', cuadrados([-7, -2, 0, 3, 5])), "\n";
