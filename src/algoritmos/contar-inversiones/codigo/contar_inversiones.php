<?php

// @mostrar
// Ordena la lista y devuelve cuántas inversiones tenía
function contar(array &$lista): int
{
    if (count($lista) < 2) return 0;
    $medio = intdiv(count($lista), 2);
    [$a, $b] = [array_slice($lista, 0, $medio), array_slice($lista, $medio)];
    $total = contar($a) + contar($b);
    [$i, $j] = [0, 0];
    for ($k = 0; $k < count($lista); $k++) {
        if ($j === count($b) || ($i < count($a) && $a[$i] <= $b[$j])) $lista[$k] = $a[$i++];
        else {
            $lista[$k] = $b[$j++];
            $total += count($a) - $i; // adelanta a todos los que quedan en a
        }
    }
    return $total;
}
// @fin

$una = [5, 2, 4, 1, 3];
$otra = [1, 2, 3];
echo contar($una), "\n", contar($otra), "\n";
