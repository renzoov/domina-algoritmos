<?php

// @mostrar
function distancias(array $red, int $inicio): array
{
    $dist = array_fill(0, count($red), INF);
    $dist[$inicio] = 0;
    $abiertos = $dist; // los que faltan, con su distancia
    while ($abiertos) {
        $nodo = array_search(min($abiertos), $abiertos, true); // el más cercano sin cerrar
        if ($dist[$nodo] === INF) break; // a los demás no se llega
        unset($abiertos[$nodo]); // su distancia ya es definitiva
        foreach ($red[$nodo] as [$v, $peso]) {
            if ($dist[$nodo] + $peso < $dist[$v]) { // ¿mejora pasando por aquí?
                $dist[$v] = $abiertos[$v] = $dist[$nodo] + $peso;
            }
        }
    }
    return $dist;
}
// @fin

$g = [[[1, 7], [2, 3]], [[0, 7], [2, 2], [3, 4]], [[0, 3], [1, 2], [3, 8], [4, 9]], [[1, 4], [2, 8], [4, 2], [5, 5]], [[2, 9], [3, 2], [5, 1]], [[3, 5], [4, 1]]];
echo implode(' ', distancias($g, 0)), "\n";
