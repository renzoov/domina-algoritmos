<?php

// @mostrar
function horasCon(array $pilas, int $k): int
{
    $total = 0;
    foreach ($pilas as $p) $total += intdiv($p + $k - 1, $k); // hacia arriba
    return $total;
}

function platosPorHora(array $pilas, int $horas): int
{
    [$izq, $der] = [1, max($pilas)];
    while ($izq <= $der) {
        $k = intdiv($izq + $der, 2);
        if (horasCon($pilas, $k) <= $horas) $der = $k - 1; // llega: prueba con menos
        else $izq = $k + 1; // no llega: hace falta más
    }
    return $izq;
}
// @fin

echo platosPorHora([3, 6, 7, 10], 8), "\n", platosPorHora([3, 6, 7, 10], 4), "\n";
