<?php

// @mostrar
function escalera(int $n, array $saltos): int
{
    $maneras = [1]; // al suelo se llega de una manera
    for ($i = 1; $i <= $n; $i++) {
        $maneras[$i] = 0;
        foreach ($saltos as $s) {
            if ($s <= $i) $maneras[$i] += $maneras[$i - $s]; // el último salto fue de $s
        }
    }
    return $maneras[$n];
}
// @fin

$xs = [1, 2];
$ys = [1, 2, 3];
echo escalera(8, $xs), "\n";
echo escalera(8, $ys), "\n";
