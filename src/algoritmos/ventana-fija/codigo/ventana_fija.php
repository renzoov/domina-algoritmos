<?php

// @mostrar
function mejorSuma(array $xs, int $k): int
{
    $suma = $mejor = array_sum(array_slice($xs, 0, $k)); // la primera ventana, entera
    for ($i = $k; $i < count($xs); $i++) {
        $suma += $xs[$i] - $xs[$i - $k]; // entra uno y sale otro
        $mejor = max($mejor, $suma);
    }
    return $mejor;
}
// @fin

echo mejorSuma([2, 1, 5, 1, 3, 2], 3), "\n";
