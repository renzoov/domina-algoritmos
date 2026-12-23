<?php

// @mostrar
function ordenar(array $lista): array
{
    if (count($lista) < 2) return $lista; // uno solo ya está en orden
    $medio = intdiv(count($lista), 2);
    return mezclar(ordenar(array_slice($lista, 0, $medio)), ordenar(array_slice($lista, $medio)));
}

function mezclar(array $a, array $b): array
{
    [$sale, $i, $j] = [[], 0, 0];
    while ($i < count($a) && $j < count($b)) {
        if ($a[$i] <= $b[$j]) $sale[] = $a[$i++];
        else $sale[] = $b[$j++];
    }
    return [...$sale, ...array_slice($a, $i), ...array_slice($b, $j)];
}
// @fin

$lista = [6, 3, 8, 1, 7, 2, 5, 4];
$lista = ordenar($lista);
echo implode(' ', $lista), "\n";
