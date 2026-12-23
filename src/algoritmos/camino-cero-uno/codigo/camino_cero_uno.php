<?php

// @mostrar
function romper(array $mapa): int
{
    [$filas, $columnas] = [count($mapa), strlen($mapa[0])];
    $rotos = array_fill(0, $filas, array_fill(0, $columnas, PHP_INT_MAX));
    $rotos[0][0] = 0;
    $cola = new SplDoublyLinkedList(); // se puede meter por los dos lados
    $cola->push([0, 0]);
    while (!$cola->isEmpty()) {
        [$f, $c] = $cola->shift();
        foreach ([[$f - 1, $c], [$f + 1, $c], [$f, $c - 1], [$f, $c + 1]] as [$x, $y]) {
            if ($x < 0 || $x >= $filas || $y < 0 || $y >= $columnas) continue;
            $muro = $mapa[$x][$y] === '#' ? 1 : 0;
            if ($rotos[$f][$c] + $muro >= $rotos[$x][$y]) continue;
            $rotos[$x][$y] = $rotos[$f][$c] + $muro;
            if ($muro) $cola->push([$x, $y]); // cuesta 1: al final
            else $cola->unshift([$x, $y]); // gratis: delante de todos
        }
    }
    return $rotos[$filas - 1][$columnas - 1];
}
// @fin

$m = ['..#..#', '#.#.#.', '####..', '..#.##', '#...#.'];
echo romper($m), "\n";
