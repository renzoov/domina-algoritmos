<?php

// @mostrar
function cambios(string $a, string $b): int
{
    $t = [];
    for ($f = 0; $f <= strlen($a); $f++) {
        for ($c = 0; $c <= strlen($b); $c++) {
            $t[$f][$c] = match (true) {
                $f === 0 || $c === 0 => $f + $c, // los bordes: todo borrar o añadir
                $a[$f - 1] === $b[$c - 1] => $t[$f - 1][$c - 1], // iguales: gratis
                default => 1 + min($t[$f - 1][$c - 1], $t[$f - 1][$c], $t[$f][$c - 1]), // cambiar, borrar o añadir
            };
        }
    }
    return $t[strlen($a)][strlen($b)];
}
// @fin

echo cambios('CASA', 'CALLE'), "\n";
echo cambios('PATO', 'GATOS'), "\n";
