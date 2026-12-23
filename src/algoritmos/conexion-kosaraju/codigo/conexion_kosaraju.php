<?php

// @mostrar
function grupos(array $red): array
{
    $n = count($red);
    $alReves = array_fill(0, $n, []);
    foreach ($red as $a => $vecinos) {
        foreach ($vecinos as $b) $alReves[$b][] = $a;
    }

    [$vistos, $sale] = [[], []];
    $primera = function (int $x) use (&$primera, &$vistos, &$sale, $red): void {
        $vistos[$x] = true;
        foreach ($red[$x] as $v) if (!isset($vistos[$v])) $primera($v);
        $sale[] = $x; // apunta cada nodo al salir
    };
    for ($x = 0; $x < $n; $x++) if (!isset($vistos[$x])) $primera($x);

    $grupo = array_fill(0, $n, -1);
    $k = 0;
    foreach (array_reverse($sale) as $inicio) { // del último que salió al primero
        if ($grupo[$inicio] !== -1) continue;
        $grupo[$inicio] = $k;
        $pila = [$inicio];
        while ($pila) { // con las flechas al revés
            foreach ($alReves[array_pop($pila)] as $v) {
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

$g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];
echo implode(' ', grupos($g)), "\n";
