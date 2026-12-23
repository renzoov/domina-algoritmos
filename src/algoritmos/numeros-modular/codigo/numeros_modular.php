<?php

// @mostrar
function resta(int $a, int $b, int $m): int
{
    return (($a - $b) % $m + $m) % $m; // el resto puede salir negativo: se suma una vuelta
}

function inverso(int $a, int $m): int
{
    [$r, $r2] = [$m, $a % $m]; // los restos de Euclides
    [$t, $t2] = [0, 1]; // cuántas veces $a hay en cada resto
    while ($r2 !== 0) {
        $q = intdiv($r, $r2);
        [$r, $r2] = [$r2, $r - $q * $r2];
        [$t, $t2] = [$t2, $t - $q * $t2];
    }
    return ($t + $m) % $m; // solo si el último resto, $r, es 1
}
// @fin

echo resta(3, 8, 12), "\n";
echo inverso(3, 11), "\n";
