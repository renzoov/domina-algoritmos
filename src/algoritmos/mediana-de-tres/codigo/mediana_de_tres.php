<?php

// @mostrar
// La posición de la mediana entre el primero, el medio y el último
function elegir(array $lista): int
{
    [$a, $b, $c] = [0, intdiv(count($lista), 2), count($lista) - 1];
    if ($lista[$a] > $lista[$b]) [$a, $b] = [$b, $a];
    if ($lista[$b] > $lista[$c]) $b = $lista[$c] > $lista[$a] ? $c : $a;
    return $b;
}
// @fin

echo elegir([9, 2, 5, 7, 4]), "\n", elegir([1, 2, 3, 4, 5]), "\n";
