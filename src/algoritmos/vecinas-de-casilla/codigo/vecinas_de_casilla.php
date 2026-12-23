<?php

// @mostrar
const PASOS = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // arriba, abajo, izquierda, derecha

function vecinas(int $filas, int $columnas, int $f, int $c): array
{
    $r = [];
    foreach (PASOS as [$df, $dc]) {
        [$x, $y] = [$f + $df, $c + $dc];
        if ($x >= 0 && $x < $filas && $y >= 0 && $y < $columnas) $r[] = $x * $columnas + $y; // ¿dentro?
    }
    return $r;
}
// @fin

echo implode(' ', vecinas(4, 5, 1, 2)), "\n";
echo implode(' ', vecinas(4, 5, 0, 0)), "\n";
