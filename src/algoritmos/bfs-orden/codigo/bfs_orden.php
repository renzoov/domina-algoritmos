<?php

// @mostrar
function bfs(array $red, int $inicio): array
{
    $vistos = [$inicio => true];
    $cola = new SplQueue();
    $cola->enqueue($inicio);
    $orden = [];
    while (!$cola->isEmpty()) {
        $nodo = $cola->dequeue(); // el que más lleva esperando
        $orden[] = $nodo;
        foreach ($red[$nodo] as $v) {
            if (!isset($vistos[$v])) {
                $vistos[$v] = true; // se marca al entrar, no al salir
                $cola->enqueue($v);
            }
        }
    }
    return $orden;
}
// @fin

$g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
echo implode(' ', bfs($g, 0)), "\n";
