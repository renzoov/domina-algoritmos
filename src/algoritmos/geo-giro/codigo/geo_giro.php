<?php

// @mostrar
function giro(array $a, array $b, array $c): string
{
    $cruz = ($b[0] - $a[0]) * ($c[1] - $a[1]) - ($b[1] - $a[1]) * ($c[0] - $a[0]);
    if ($cruz > 0) return 'izquierda';
    return $cruz < 0 ? 'derecha' : 'recto';
}
// @fin

echo giro([0, 0], [4, 1], [5, 4]), ' ', giro([0, 0], [4, 1], [6, 0]), ' ', giro([0, 0], [2, 1], [6, 3]), "\n";
