<?php

// @mostrar
function prim(array $red): array
{
    $fuera = array_fill(0, count($red), INF); // el cable más barato que une a cada uno con la zona
    $fuera[0] = 0;
    $elegidas = [];
    while ($fuera) {
        $cable = min($fuera);
        $nodo = array_search($cable, $fuera, true);
        unset($fuera[$nodo]); // entra en la zona
        if ($nodo !== 0) $elegidas[] = $cable;
        foreach ($red[$nodo] as [$v, $precio]) {
            if (isset($fuera[$v])) $fuera[$v] = min($fuera[$v], $precio); // solo el precio, sin sumar
        }
    }
    return $elegidas;
}
// @fin

$g = [[[1, 6], [2, 5]], [[0, 6], [2, 2], [3, 7]], [[0, 5], [1, 2], [3, 8], [4, 9]], [[1, 7], [2, 8], [4, 3], [5, 4]], [[2, 9], [3, 3], [5, 1]], [[3, 4], [4, 1]]];
echo implode(' ', prim($g)), "\n";
