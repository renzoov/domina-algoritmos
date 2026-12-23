<?php

// @mostrar
function corte(array $cabe, int $inicio, int $fin): array
{
    [$resto, $lado] = [$cabe, []];
    $empuja = function (int $nodo) use (&$empuja, &$resto, &$lado, $fin): bool { // manda un litro, si hay camino
        $lado[$nodo] = true;
        if ($nodo === $fin) return true;
        foreach (array_keys($resto) as $v) {
            if ($resto[$nodo][$v] > 0 && !isset($lado[$v]) && $empuja($v)) {
                $resto[$nodo][$v]--;
                $resto[$v][$nodo]++;
                return true;
            }
        }
        return false;
    };
    while ($empuja($inicio)) $lado = [];
    $cortadas = []; // en $lado quedan los nodos a los que aún se llega
    foreach ($cabe as $a => $fila) {
        foreach ($fila as $b => $c) {
            if ($c > 0 && isset($lado[$a]) && !isset($lado[$b])) $cortadas[] = "$a-$b";
        }
    }
    return $cortadas;
}
// @fin

$g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]];
echo implode(' ', corte($g, 0, 5)), "\n";
