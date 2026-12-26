<?php

// @mostrar
function muestra(iterable $flujo, int $k, int $semilla = 2026): array
{
    $elegidos = [];
    $vistos = 0; // los que han pasado antes que $x
    foreach ($flujo as $x) {
        if ($vistos < $k) $elegidos[] = $x; // los primeros $k entran
        else {
            $semilla = $semilla * 48271 % 2147483647;
            $j = $semilla % ($vistos + 1); // un puesto entre todos los vistos
            if ($j < $k) $elegidos[$j] = $x; // le ha tocado un sitio
        }
        $vistos++;
    }
    return $elegidos;
}
// @fin

echo implode(' ', muestra(range(1, 100), 3)), "\n";
