<?php

// @mostrar
function componentes(array $red): array
{
    $grupo = array_fill(0, count($red), -1); // -1: todavía sin grupo
    $k = 0;
    foreach (array_keys($red) as $inicio) {
        if ($grupo[$inicio] !== -1) continue; // ya lo alcanzó otro
        $grupo[$inicio] = $k;
        $pila = [$inicio];
        while ($pila) { // todo lo que se alcanza es del grupo k
            foreach ($red[array_pop($pila)] as $v) {
                if ($grupo[$v] === -1) {
                    $grupo[$v] = $k;
                    $pila[] = $v;
                }
            }
        }
        $k++;
    }
    return $grupo;
}
// @fin

$g = [[1, 2], [0, 2], [0, 1, 3], [2], [5], [4, 6], [5], [], []];
echo implode(' ', componentes($g)), "\n";
