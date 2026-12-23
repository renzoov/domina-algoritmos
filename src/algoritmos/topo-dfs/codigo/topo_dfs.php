<?php

// @mostrar
function orden(array $red): array
{
    [$vistos, $sale] = [[], []];
    $baja = function (int $nodo) use (&$baja, &$vistos, &$sale, $red): void {
        $vistos[$nodo] = true;
        foreach ($red[$nodo] as $v) {
            if (!isset($vistos[$v])) $baja($v);
        }
        $sale[] = $nodo; // al salir: todo lo que va después ya está
    };
    foreach (array_keys($red) as $n) {
        if (!isset($vistos[$n])) $baja($n);
    }
    return array_reverse($sale); // se da la vuelta una sola vez
}
// @fin

$g = [[2], [2, 3], [4], [4], [5], []];
echo implode(' ', orden($g)), "\n";
