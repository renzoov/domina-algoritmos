<?php

// @mostrar
function distancias(array $red, array $origenes): array
{
    $dist = array_fill(0, count($red), -1);
    $cola = new SplQueue();
    foreach ($origenes as $o) { // todos a distancia 0 y a la cola
        $dist[$o] = 0;
        $cola->enqueue($o);
    }
    while (!$cola->isEmpty()) {
        $nodo = $cola->dequeue();
        foreach ($red[$nodo] as $v) {
            if ($dist[$v] === -1) {
                $dist[$v] = $dist[$nodo] + 1;
                $cola->enqueue($v);
            }
        }
    }
    return $dist;
}
// @fin

$g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
$o = [5, 6];
echo implode(' ', distancias($g, $o)), "\n";
