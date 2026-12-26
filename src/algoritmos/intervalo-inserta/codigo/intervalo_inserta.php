<?php

// @mostrar
function inserta(array $ratos, array $nuevo): array
{
    [$desde, $hasta] = $nuevo;
    $i = 0;
    $n = count($ratos);
    $sale = [];
    while ($i < $n && $ratos[$i][1] < $desde) $sale[] = $ratos[$i++]; // acaban antes: iguales
    for (; $i < $n && $ratos[$i][0] <= $hasta; $i++) { // se tocan: se pegan al nuevo
        $desde = min($desde, $ratos[$i][0]);
        $hasta = max($hasta, $ratos[$i][1]);
    }
    return [...$sale, [$desde, $hasta], ...array_slice($ratos, $i)]; // empiezan después: iguales
}
// @fin

$r = inserta([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]);
echo implode(' ', array_map(fn($x) => implode('-', $x), $r)), "\n";
