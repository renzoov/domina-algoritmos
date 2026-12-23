<?php

// @mostrar
function flujoMaximo(array $cabe, int $inicio, int $fin): int
{
    $resto = $cabe; // lo que aún cabe en cada sentido
    $vistos = [];
    $empuja = function (int $nodo, int $agua) use (&$empuja, &$resto, &$vistos, $fin): int {
        if ($nodo === $fin) return $agua;
        $vistos[$nodo] = true;
        foreach (array_keys($resto) as $v) {
            if ($resto[$nodo][$v] === 0 || isset($vistos[$v])) continue;
            $pasa = $empuja($v, min($agua, $resto[$nodo][$v]));
            if ($pasa > 0) {
                $resto[$nodo][$v] -= $pasa;
                $resto[$v][$nodo] += $pasa; // se podrá devolver
                return $pasa;
            }
        }
        return 0;
    };
    $total = 0;
    while ($pasa = $empuja($inicio, PHP_INT_MAX)) {
        $total += $pasa;
        $vistos = [];
    }
    return $total;
}
// @fin

$g = [[0, 3, 3, 0], [0, 0, 3, 3], [0, 0, 0, 3], [0, 0, 0, 0]];
echo flujoMaximo($g, 0, 3), "\n";
