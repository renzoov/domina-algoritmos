<?php

// @mostrar
function pareja(array $xs, int $meta): ?array
{
    $i = 0;
    $j = count($xs) - 1;
    while ($i < $j) { // dos elementos distintos
        $suma = $xs[$i] + $xs[$j];
        if ($suma === $meta) return [$i, $j];
        if ($suma < $meta) $i++; // falta: el pequeño no sirve con nadie
        else $j--; // sobra: el grande no sirve con nadie
    }
    return null;
}
// @fin

foreach ([10, 20] as $meta) echo implode(' ', pareja([1, 3, 4, 6, 8, 11], $meta) ?? ['no']), "\n";
