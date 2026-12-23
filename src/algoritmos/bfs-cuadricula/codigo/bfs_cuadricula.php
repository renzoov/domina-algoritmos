<?php

// @mostrar
function pasos(array $mapa): int
{
    [$filas, $columnas] = [count($mapa), strlen($mapa[0])];
    $dist = array_fill(0, $filas, array_fill(0, $columnas, -1)); // -1: sin visitar
    $dist[0][0] = 0;
    $cola = new SplQueue();
    $cola->enqueue([0, 0]);
    while (!$cola->isEmpty()) {
        [$f, $c] = $cola->dequeue();
        foreach ([[$f - 1, $c], [$f + 1, $c], [$f, $c - 1], [$f, $c + 1]] as [$x, $y]) {
            $dentro = $x >= 0 && $x < $filas && $y >= 0 && $y < $columnas;
            if ($dentro && $mapa[$x][$y] !== '#' && $dist[$x][$y] === -1) {
                $dist[$x][$y] = $dist[$f][$c] + 1;
                $cola->enqueue([$x, $y]);
            }
        }
    }
    return $dist[$filas - 1][$columnas - 1];
}
// @fin

$m = ['..#...', '.#..#.', '...#..', '.#.#..', '...#..'];
echo pasos($m), "\n";
