<?php

// @mostrar
function colorea(array $red, array $orden): array
{
    $color = array_fill(0, count($red), 0); // 0: todavía sin color
    foreach ($orden as $x) {
        $usados = array_map(fn($v) => $color[$v], $red[$x]); // los de sus vecinos
        $k = 1;
        while (in_array($k, $usados, true)) $k++;
        $color[$x] = $k; // el primero que esté libre
    }
    return $color;
}
// @fin

$g = [[1, 3], [0, 2, 3, 4], [1, 4], [0, 1, 4], [1, 2, 3]];
$p = [0, 2, 3, 1, 4];
$q = [1, 3, 4, 0, 2];
echo implode(' ', colorea($g, $p)), "\n";
echo implode(' ', colorea($g, $q)), "\n";
