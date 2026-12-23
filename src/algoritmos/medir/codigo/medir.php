<?php

// @mostrar
function medir(callable $tarea, int $veces): float
{
    $mejor = INF;
    for ($i = 0; $i < $veces; $i++) {
        $inicio = hrtime(true);
        $tarea();
        $mejor = min($mejor, hrtime(true) - $inicio);
    }
    return $mejor / 1_000_000;
}
// @fin

$tiempo = medir(fn () => array_sum(range(1, 100_000)), 5);
echo $tiempo >= 0 && $tiempo < 10_000 ? 'medido' : 'error', "\n";
