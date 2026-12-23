<?php

// @mostrar
function mezclar(array $a, array $b): array
{
    [$sale, $i, $j] = [[], 0, 0];
    while ($i < count($a) && $j < count($b)) {
        if ($a[$i] <= $b[$j]) $sale[] = $a[$i++]; // en un empate, primero el de a
        else $sale[] = $b[$j++];
    }
    while ($i < count($a)) $sale[] = $a[$i++]; // solo una de las dos tiene algo
    while ($j < count($b)) $sale[] = $b[$j++];
    return $sale;
}
// @fin

echo implode(' ', mezclar([2, 5, 8], [1, 4, 6, 9])), "\n";
