<?php

// @mostrar
function sudoku(array $t): array // 0 = vacía
{
    rellenar($t, 0);
    return array_map(fn($fila) => implode('', $fila), $t);
}

function rellenar(array &$t, int $casilla): bool
{
    $n = count($t);
    if ($casilla === $n * $n) return true; // tablero lleno
    [$f, $c] = [intdiv($casilla, $n), $casilla % $n];
    if ($t[$f][$c]) return rellenar($t, $casilla + 1); // ya venía puesta
    for ($x = 1; $x <= $n; $x++) {
        if (!cabe($t, $f, $c, $x)) continue;
        $t[$f][$c] = $x; // elegir
        if (rellenar($t, $casilla + 1)) return true; // seguir
        $t[$f][$c] = 0; // deshacer
    }
    return false;
}

function cabe(array $t, int $f, int $c, int $x): bool
{
    $lado = (int) sqrt(count($t)); // 2 en el de 4 × 4, 3 en el de 9 × 9
    for ($i = 0; $i < count($t); $i++) {
        $cuadro = $t[$f - $f % $lado + intdiv($i, $lado)][$c - $c % $lado + $i % $lado];
        if (in_array($x, [$t[$f][$i], $t[$i][$c], $cuadro], true)) return false;
    }
    return true;
}
// @fin

$t = [[1, 0, 0, 0], [0, 0, 3, 0], [0, 4, 0, 0], [0, 0, 0, 2]];
echo implode(' ', sudoku($t)), "\n";
