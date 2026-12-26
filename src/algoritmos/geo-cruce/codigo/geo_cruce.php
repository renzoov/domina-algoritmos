<?php

// @mostrar
function lado(array $a, array $b, array $c): int // 1 izquierda, -1 derecha, 0 en la recta
{
    return ($b[0] - $a[0]) * ($c[1] - $a[1]) <=> ($b[1] - $a[1]) * ($c[0] - $a[0]);
}

function dentro(array $a, array $b, array $p): bool // $p ya está en la recta: ¿cae entre $a y $b?
{
    return min($a[0], $b[0]) <= $p[0] && $p[0] <= max($a[0], $b[0])
        && min($a[1], $b[1]) <= $p[1] && $p[1] <= max($a[1], $b[1]);
}

function seCruzan(array $a, array $b, array $c, array $d): bool
{
    [$l1, $l2, $l3, $l4] = [lado($a, $b, $c), lado($a, $b, $d), lado($c, $d, $a), lado($c, $d, $b)];
    if ($l1 !== $l2 && $l3 !== $l4) return true; // cada uno separa las puntas del otro
    return ($l1 === 0 && dentro($a, $b, $c)) || ($l2 === 0 && dentro($a, $b, $d))
        || ($l3 === 0 && dentro($c, $d, $a)) || ($l4 === 0 && dentro($c, $d, $b));
}
// @fin

$casos = [[[0, 0], [6, 4], [1, 4], [5, 0]], [[0, 0], [2, 4], [3, 0], [6, 1]], [[0, 0], [4, 2], [4, 2], [6, 0]]];
echo implode(' ', array_map(fn($x) => seCruzan(...$x) ? 'si' : 'no', $casos)), "\n";
