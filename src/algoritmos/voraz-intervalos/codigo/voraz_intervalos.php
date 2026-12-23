<?php

// @mostrar
function une(array $ratos): array
{
    sort($ratos); // por su inicio
    $unidos = [];
    foreach ($ratos as [$inicio, $fin]) {
        $k = array_key_last($unidos);
        if ($k !== null && $inicio <= $unidos[$k][1]) {
            $unidos[$k][1] = max($unidos[$k][1], $fin); // se pega al último
        } else {
            $unidos[] = [$inicio, $fin]; // hay un hueco: rato nuevo
        }
    }
    return array_map(fn($r) => "$r[0]-$r[1]", $unidos);
}
// @fin

$xs = [[8, 10], [1, 3], [4, 5], [14, 16], [2, 6], [9, 12]];
echo implode(' ', une($xs)), "\n";
