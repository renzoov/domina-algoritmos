<?php

// @mostrar
function orden(array $red): array
{
    $faltan = array_fill(0, count($red), 0); // flechas que le llegan a cada uno
    foreach ($red as $vecinos) {
        foreach ($vecinos as $v) $faltan[$v]++;
    }
    $cola = new SplQueue();
    foreach ($faltan as $n => $f) {
        if ($f === 0) $cola->enqueue($n);
    }
    $hechos = [];
    while (!$cola->isEmpty()) {
        $nodo = $cola->dequeue();
        $hechos[] = $nodo;
        foreach ($red[$nodo] as $v) {
            $faltan[$v]--; // una espera menos
            if ($faltan[$v] === 0) $cola->enqueue($v);
        }
    }
    return count($hechos) === count($red) ? $hechos : []; // vacío: hay un ciclo
}
// @fin

$g = [[2], [2, 3], [4], [4], [5], []];
echo implode(' ', orden($g)), "\n";
