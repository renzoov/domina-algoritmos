<?php

// @mostrar
function despuesDe(array $orden, int $x): int
{
    [$a, $b] = [0, count($orden)];
    while ($a < $b) {
        $m = intdiv($a + $b, 2);
        if ($orden[$m] > $x) $b = $m;
        else $a = $m + 1;
    }
    return $a;
}

function guardar(array &$orden, int $x): void
{
    array_splice($orden, despuesDe($orden, $x), 0, [$x]); // mueve los demás
}
// @fin

$orden = [];
foreach ([8, 3, 10, 1, 6] as $x) guardar($orden, $x);
echo implode(' ', $orden), "\n", $orden[0], "\n", $orden[despuesDe($orden, 6)], "\n";
