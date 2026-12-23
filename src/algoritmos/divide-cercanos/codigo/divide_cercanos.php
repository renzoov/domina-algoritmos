<?php

// @mostrar
function cercanos(array $puntos): int // vienen ordenados por x
{
    $n = count($puntos);
    if ($n < 2) return PHP_INT_MAX;
    $medio = intdiv($n, 2);
    $linea = $puntos[$medio][0];
    $mejor = min(cercanos(array_slice($puntos, 0, $medio)), cercanos(array_slice($puntos, $medio)));
    $franja = array_values(array_filter($puntos, fn($p) => ($p[0] - $linea) ** 2 < $mejor));
    usort($franja, fn($a, $b) => $a[1] <=> $b[1]); // de arriba abajo
    foreach ($franja as $i => $a) {
        foreach (array_slice($franja, $i + 1) as $b) {
            $dy = ($b[1] - $a[1]) ** 2;
            if ($dy >= $mejor) break; // los siguientes están aún más lejos
            $mejor = min($mejor, ($a[0] - $b[0]) ** 2 + $dy);
        }
    }
    return $mejor;
}
// @fin

$p = [[2, 3], [5, 14], [8, 7], [13, 12], [18, 4], [22, 10], [25, 11], [29, 3], [33, 14], [38, 6]];
echo cercanos($p), "\n";
