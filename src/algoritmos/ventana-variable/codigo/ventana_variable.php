<?php

// @mostrar
function masLargo(array $xs, int $limite): int
{
    $izq = $suma = $mejor = 0;
    foreach ($xs as $der => $x) {
        $suma += $x; // entra uno por la derecha
        while ($suma > $limite) $suma -= $xs[$izq++]; // mientras no valga, sale uno por la izquierda
        $mejor = max($mejor, $der - $izq + 1); // aquí la ventana siempre vale
    }
    return $mejor;
}
// @fin

echo masLargo([3, 1, 2, 1, 4, 1, 1], 7), "\n";
