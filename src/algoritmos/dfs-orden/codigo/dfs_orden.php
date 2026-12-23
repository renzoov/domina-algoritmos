<?php

// @mostrar
function dfs(array $red, int $inicio): array
{
    $vistos = [];
    $baja = function (int $nodo) use (&$baja, &$vistos, $red): void {
        $vistos[$nodo] = true;
        foreach ($red[$nodo] as $v) {
            if (!isset($vistos[$v])) $baja($v); // hasta el fondo, antes de mirar el siguiente
        }
    };
    $baja($inicio);
    return array_keys($vistos); // en el orden en que entraron
}

function dfsPila(array $red, int $inicio): array
{
    [$vistos, $pila] = [[], [$inicio]];
    while ($pila) {
        $nodo = array_pop($pila);
        if (isset($vistos[$nodo])) continue; // pudo entrar varias veces
        $vistos[$nodo] = true;
        foreach (array_reverse($red[$nodo]) as $v) { // al revés: el primero queda arriba
            if (!isset($vistos[$v])) $pila[] = $v;
        }
    }
    return array_keys($vistos);
}
// @fin

$g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
echo implode(' ', dfs($g, 0)), "\n";
echo implode(' ', dfsPila($g, 0)), "\n";
