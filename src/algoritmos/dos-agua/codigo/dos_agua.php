<?php

// @mostrar
function masAgua(array $paredes): int
{
    $i = $mejor = 0;
    $j = count($paredes) - 1;
    while ($i < $j) {
        $baja = min($paredes[$i], $paredes[$j]); // el agua llega a la más baja
        $mejor = max($mejor, $baja * ($j - $i));
        if ($paredes[$i] < $paredes[$j]) $i++; // la baja ya no puede dar más
        else $j--;
    }
    return $mejor;
}
// @fin

echo masAgua([3, 7, 2, 5, 4, 6, 1]), "\n";
