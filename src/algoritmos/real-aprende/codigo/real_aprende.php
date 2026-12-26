<?php

// @mostrar
function aprende(array $xs, array $ys, int $pasos, float $ritmo = 0.05): array
{
    $w = $b = 0; // empieza sin saber nada
    while ($pasos--) {
        $errores = array_map(fn($x, $y) => $w * $x + $b - $y, $xs, $ys); // cuánto se pasa en cada ejemplo
        $bajaW = 2 * array_sum(array_map(fn($e, $x) => $e * $x, $errores, $xs)) / count($xs);
        $bajaB = 2 * array_sum($errores) / count($xs);
        $w -= $ritmo * $bajaW; // un paso cuesta abajo
        $b -= $ritmo * $bajaB;
    }
    return [$w, $b];
}
// @fin

foreach ([10, 1000] as $pasos) {
    echo implode(' ', array_map(fn($v) => round($v * 100), aprende([1, 2, 3, 4], [3, 5, 7, 9], $pasos))), "\n";
}
