<?php

// @mostrar
function prefijos(array $m): array
{
    $p = array_fill(0, count($m) + 1, array_fill(0, count($m[0]) + 1, 0)); // una fila y una columna de ceros
    foreach ($m as $f => $fila)
        foreach ($fila as $c => $x)
            $p[$f + 1][$c + 1] = $x + $p[$f][$c + 1] + $p[$f + 1][$c] - $p[$f][$c];
    return $p;
}

function rectangulo(array $p, int $f1, int $c1, int $f2, int $c2): int // con los extremos dentro
{
    return $p[$f2 + 1][$c2 + 1] - $p[$f1][$c2 + 1] - $p[$f2 + 1][$c1] + $p[$f1][$c1];
}
// @fin

$p = prefijos([[3, 1, 4, 2], [1, 5, 9, 2], [6, 5, 3, 5]]);
echo rectangulo($p, 1, 1, 2, 2), "\n";
