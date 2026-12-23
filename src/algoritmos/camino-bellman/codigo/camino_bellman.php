<?php

// @mostrar
function distancias(int $n, array $aristas, int $inicio): array
{
    $dist = array_fill(0, $n, INF);
    $dist[$inicio] = 0;
    for ($ronda = 0; $ronda < $n; $ronda++) {
        $cambia = false;
        foreach ($aristas as [$a, $b, $peso]) {
            if ($dist[$a] + $peso < $dist[$b]) {
                $dist[$b] = $dist[$a] + $peso;
                $cambia = true;
            }
        }
        if (!$cambia) return $dist; // una ronda sin mejoras: terminado
    }
    return []; // mejora en la ronda n: hay un ciclo negativo
}
// @fin

$a = [[1, 3, 2], [2, 1, -3], [0, 1, 4], [0, 2, 5]];
echo implode(' ', distancias(4, $a, 0)), "\n";
