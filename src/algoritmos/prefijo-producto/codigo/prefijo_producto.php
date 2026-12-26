<?php

// @mostrar
function menosUno(array $xs): array
{
    $sale = [];
    $antes = $despues = 1;
    foreach ($xs as $i => $x) {
        $sale[$i] = $antes; // producto de los de su izquierda
        $antes *= $x;
    }
    for ($i = count($xs) - 1; $i >= 0; $i--) {
        $sale[$i] *= $despues; // por el de los de su derecha
        $despues *= $xs[$i];
    }
    return $sale;
}
// @fin

echo implode(' ', menosUno([2, 3, 4, 5])), "\n";
