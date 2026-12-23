<?php

// @mostrar
function grados(int $n, array $aristas): array
{
    $g = array_fill(0, $n, 0);
    foreach ($aristas as [$a, $b]) { // cada arista cuenta para sus dos extremos
        $g[$a]++;
        $g[$b]++;
    }
    return $g;
}
// @fin

$a = [[0, 1], [0, 2], [1, 2], [1, 3], [3, 4]];
echo implode(' ', grados(5, $a)), "\n";
