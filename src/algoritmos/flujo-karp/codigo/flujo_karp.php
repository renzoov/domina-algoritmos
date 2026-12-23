<?php

// @mostrar
function caminos(array $cabe, int $inicio, int $fin): array
{
    [$resto, $pasan] = [$cabe, []];
    while (true) {
        $viene = [$inicio => $inicio]; // BFS: de dónde se llegó a cada nodo
        $cola = [$inicio];
        for ($i = 0; $i < count($cola); $i++) {
            foreach ($resto[$cola[$i]] as $v => $hueco) {
                if ($hueco === 0 || isset($viene[$v])) continue;
                $viene[$v] = $cola[$i];
                $cola[] = $v;
            }
        }
        if (!isset($viene[$fin])) return $pasan; // ya no hay camino con hueco
        $pasa = PHP_INT_MAX;
        for ($v = $fin; $v !== $inicio; $v = $viene[$v]) $pasa = min($pasa, $resto[$viene[$v]][$v]); // el más estrecho
        for ($v = $fin; $v !== $inicio; $v = $viene[$v]) {
            $resto[$viene[$v]][$v] -= $pasa;
            $resto[$v][$viene[$v]] += $pasa; // se apunta la vuelta
        }
        $pasan[] = $pasa;
    }
}
// @fin

$g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]];
echo implode(' ', caminos($g, 0, 5)), "\n";
