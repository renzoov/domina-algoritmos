<?php

// @mostrar
function condensa(array $red, array $grupo): array
{
    $flechas = []; // como claves no se repiten
    foreach ($red as $a => $vecinos) {
        foreach ($vecinos as $b) {
            if ($grupo[$a] !== $grupo[$b]) $flechas["{$grupo[$a]}-{$grupo[$b]}"] = true; // las de dentro sobran
        }
    }
    return array_keys($flechas);
}
// @fin

$g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];
$c = [0, 0, 0, 1, 1, 1, 2, 2];
echo implode(' ', condensa($g, $c)), "\n";
