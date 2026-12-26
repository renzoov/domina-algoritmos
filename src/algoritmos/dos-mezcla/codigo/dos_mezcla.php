<?php

// @mostrar
function mezcla(array &$a, int $n, array $b): void // $a tiene $n datos, y detrás hueco para $b
{
    $i = $n - 1;
    $j = count($b) - 1;
    for ($k = count($a) - 1; $j >= 0; $k--) { // desde el final, mientras quede algo en $b
        $a[$k] = $i >= 0 && $a[$i] > $b[$j] ? $a[$i--] : $b[$j--];
    }
}
// @fin

$a = [1, 4, 7, 0, 0, 0];
mezcla($a, 3, [2, 5, 6]);
echo implode(' ', $a), "\n";
