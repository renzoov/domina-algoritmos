<?php

// @mostrar
function area(array $figura): float
{
    $doble = 0;
    $a = end($figura);
    foreach ($figura as $b) {
        $doble += $a[0] * $b[1] - $a[1] * $b[0]; // el triángulo con el origen, con su signo
        $a = $b;
    }
    return abs($doble) / 2;
}
// @fin

echo area([[0, 0], [5, 1], [3, 4], [1, 4]]), "\n";
