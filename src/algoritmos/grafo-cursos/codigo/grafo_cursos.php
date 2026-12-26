<?php

// @mostrar
function necesarios(int $n, array $requisitos): ?array
{
    $abre = $previos = array_fill(0, $n, []); // qué abre cada uno, y todo lo que hace falta para él
    $faltan = array_fill(0, $n, 0);
    foreach ($requisitos as [$antes, $despues]) {
        $abre[$antes][] = $despues;
        $faltan[$despues]++;
    }
    $listos = array_keys($faltan, 0);
    for ($i = 0; $i < count($listos); $i++) { // la lista crece mientras se recorre
        $c = $listos[$i];
        foreach ($abre[$c] as $d) {
            $previos[$d] += $previos[$c] + [$c => true]; // hereda lo de c, y el propio c
            if (--$faltan[$d] === 0) $listos[] = $d;
        }
    }
    return count($listos) === $n ? $previos : null; // null: se piden en círculo
}
// @fin

$p = necesarios(5, [[0, 1], [1, 3], [0, 2], [3, 4]]);
echo isset($p[4][0]) ? 'si' : 'no', ' ', isset($p[4][2]) ? 'si' : 'no', "\n";
