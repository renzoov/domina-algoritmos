<?php

// @mostrar
function camino(array $red, int $a, int $b): array
{
    $padre = [$a => $a]; // quién descubrió a cada uno
    $cola = new SplQueue();
    $cola->enqueue($a);
    while (!$cola->isEmpty() && !isset($padre[$b])) {
        $nodo = $cola->dequeue();
        foreach ($red[$nodo] as $v) {
            if (!isset($padre[$v])) {
                $padre[$v] = $nodo;
                $cola->enqueue($v);
            }
        }
    }
    if (!isset($padre[$b])) return []; // no se puede llegar
    $pasos = [$b];
    while ($b !== $a) { // del final al principio
        $b = $padre[$b];
        $pasos[] = $b;
    }
    return array_reverse($pasos);
}
// @fin

$g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
echo implode(' ', camino($g, 0, 5)), "\n";
echo implode(' ', camino($g, 5, 6)), "\n";
