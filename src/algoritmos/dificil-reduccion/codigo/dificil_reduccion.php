<?php

// @mostrar
function todosAmigos(array $son, int $k): ?array // un grupo de $k en el que todos se conocen
{
    for ($m = 0; $m < 1 << count($son); $m++) {
        $g = array_values(array_filter(array_keys($son), fn($i) => $m >> $i & 1));
        if (count($g) !== $k) continue;
        foreach ($g as $a)
            foreach ($g as $b)
                if ($a !== $b && !$son[$a][$b]) continue 3; // estos dos no: otro grupo
        return $g;
    }
    return null;
}

function nadieSeConoce(array $son, int $k): ?array // no se resuelve: se traduce
{
    return todosAmigos(array_map(fn($fila) => array_map(fn($x) => !$x, $fila), $son), $k);
}
// @fin

$son = array_fill(0, 6, array_fill(0, 6, false));
foreach ([[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]] as [$a, $b]) $son[$a][$b] = $son[$b][$a] = true;
echo implode(' ', todosAmigos($son, 3)), "\n", implode(' ', nadieSeConoce($son, 2)), "\n";
