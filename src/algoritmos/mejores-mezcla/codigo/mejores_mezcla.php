<?php

// @mostrar
function mezclar(array $listas): array
{
    $cabezas = new SplMinHeap(); // [valor, lista, posición]: se comparan en ese orden
    foreach ($listas as $l => $xs) if ($xs) $cabezas->insert([$xs[0], $l, 0]);
    $sale = [];
    while (!$cabezas->isEmpty()) {
        [$x, $l, $i] = $cabezas->extract(); // la menor de todas
        $sale[] = $x;
        if (isset($listas[$l][$i + 1])) $cabezas->insert([$listas[$l][$i + 1], $l, $i + 1]); // la siguiente de su lista
    }
    return $sale;
}
// @fin

echo implode(' ', mezclar([[1, 4, 9], [2, 3, 8], [5, 6, 7]])), "\n";
