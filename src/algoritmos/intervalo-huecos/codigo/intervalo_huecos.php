<?php

// @mostrar
function huecos(array $agendas): array
{
    $todas = array_merge(...$agendas); // juntas y en orden
    sort($todas);
    $libres = [];
    $ocupado = $todas[0][1]; // hasta qué hora hay alguien ocupado
    foreach ($todas as [$desde, $hasta]) {
        if ($desde > $ocupado) $libres[] = [$ocupado, $desde]; // nadie hasta aquí: hueco
        $ocupado = max($ocupado, $hasta); // el máximo: puede acabar antes
    }
    return $libres;
}
// @fin

$r = huecos([[[1, 3], [6, 7]], [[2, 4]], [[2, 5], [9, 12]]]);
echo implode(' ', array_map(fn($x) => implode('-', $x), $r)), "\n";
