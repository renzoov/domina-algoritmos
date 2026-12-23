<?php

// @mostrar
function mitades(array $xs): bool
{
    $total = array_sum($xs);
    if ($total % 2) return false; // impar: imposible
    $meta = intdiv($total, 2);
    $sePuede = [true, ...array_fill(0, $meta, false)]; // al principio, solo la suma 0
    foreach ($xs as $x) {
        for ($s = $meta; $s >= $x; $s--) { // de derecha a izquierda
            if ($sePuede[$s - $x]) $sePuede[$s] = true;
        }
    }
    return $sePuede[$meta];
}
// @fin

$xs = [7, 5, 4, 2];
$ys = [7, 5, 4];
echo mitades($xs) ? 'si' : 'no', "\n";
echo mitades($ys) ? 'si' : 'no', "\n";
