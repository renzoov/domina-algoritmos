<?php

// @mostrar
function hasta(array $xs, int $k): int // tramos con $k distintos o menos
{
    $dentro = [];
    $izq = $total = 0;
    foreach ($xs as $der => $x) {
        $dentro[$x] = ($dentro[$x] ?? 0) + 1;
        while (count($dentro) > $k) {
            $y = $xs[$izq++];
            if (--$dentro[$y] === 0) unset($dentro[$y]); // sin esto, seguiría contando
        }
        $total += $der - $izq + 1; // los que acaban aquí
    }
    return $total;
}

function justo(array $xs, int $k): int
{
    return hasta($xs, $k) - hasta($xs, $k - 1); // exactamente $k
}
// @fin

echo justo([1, 1, 2, 3, 3], 2), "\n";
