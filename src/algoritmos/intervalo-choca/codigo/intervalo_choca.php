<?php

// @mostrar
function primerChoque(array $citas): ?array
{
    sort($citas); // por la hora de empezar
    for ($i = 1; $i < count($citas); $i++) { // basta con las vecinas
        if ($citas[$i][0] < $citas[$i - 1][1]) return [$citas[$i - 1], $citas[$i]]; // empieza antes de que acabe la otra
    }
    return null;
}
// @fin

$r = primerChoque([[9, 10], [13, 15], [10, 12], [14, 16], [17, 18]]);
echo $r ? implode(' ', array_map(fn($x) => implode('-', $x), $r)) : 'ninguna', "\n";
