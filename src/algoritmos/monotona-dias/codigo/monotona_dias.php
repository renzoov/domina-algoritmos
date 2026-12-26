<?php

// @mostrar
function dias(array $temperaturas): array
{
    $espera = array_fill(0, count($temperaturas), 0);
    for ($i = count($temperaturas) - 2; $i >= 0; $i--) { // de atrás hacia delante
        $j = $i + 1;
        while ($temperaturas[$j] <= $temperaturas[$i] && $espera[$j]) $j += $espera[$j]; // salta a uno más cálido que $j
        if ($temperaturas[$j] > $temperaturas[$i]) $espera[$i] = $j - $i;
    }
    return $espera;
}
// @fin

echo implode(' ', dias([20, 18, 19, 23, 21, 24])), "\n";
