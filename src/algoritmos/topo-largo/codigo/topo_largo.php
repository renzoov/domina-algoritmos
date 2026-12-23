<?php

// @mostrar
function termina(array $red, array $dura): array
{
    $faltan = array_fill(0, count($red), 0);
    foreach ($red as $vecinos) {
        foreach ($vecinos as $v) $faltan[$v]++;
    }
    $fin = $dura; // si no espera a nadie, acaba en lo que dura
    $cola = array_keys($faltan, 0, true);
    for ($i = 0; $i < count($cola); $i++) {
        $nodo = $cola[$i]; // su fin ya es definitivo
        foreach ($red[$nodo] as $v) {
            $fin[$v] = max($fin[$v], $fin[$nodo] + $dura[$v]); // espera al más tardío
            if (--$faltan[$v] === 0) $cola[] = $v;
        }
    }
    return $fin;
}
// @fin

$g = [[2], [2, 3], [4], [4], [5], []];
$d = [3, 2, 4, 1, 2, 5];
echo implode(' ', termina($g, $d)), "\n";
