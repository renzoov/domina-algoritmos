<?php

// @mostrar
function pasos(array $mapa): int
{
    [$filas, $columnas] = [count($mapa), strlen($mapa[0])];
    $pista = fn(int $f, int $c): int => ($filas - 1 - $f) + ($columnas - 1 - $c); // sin muros
    $dados = ['0,0' => 0]; // pasos dados hasta cada casilla
    $monticulo = new SplMinHeap();
    $monticulo->insert([$pista(0, 0), 0, 0]); // [dados + pista, fila, columna]
    while (!$monticulo->isEmpty()) {
        [$total, $f, $c] = $monticulo->extract();
        $d = $dados["$f,$c"];
        if ($f === $filas - 1 && $c === $columnas - 1) return $d;
        if ($total > $d + $pista($f, $c)) continue; // pareja vieja
        foreach ([[$f - 1, $c], [$f + 1, $c], [$f, $c - 1], [$f, $c + 1]] as [$x, $y]) {
            if ($x < 0 || $x >= $filas || $y < 0 || $y >= $columnas || $mapa[$x][$y] === '#') continue;
            if ($d + 1 < ($dados["$x,$y"] ?? INF)) {
                $dados["$x,$y"] = $d + 1;
                $monticulo->insert([$d + 1 + $pista($x, $y), $x, $y]);
            }
        }
    }
    return -1;
}
// @fin

$m = ['..#...', '.#..#.', '...#..', '.#.#..', '...#..'];
echo pasos($m), "\n";
