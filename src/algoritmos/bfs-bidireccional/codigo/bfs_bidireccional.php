<?php

// @mostrar
function pasos(array $red, int $a, int $b): int
{
    if ($a === $b) return 0;
    [$dist, $otra] = [[$a => 0], [$b => 0]]; // lo visto desde cada lado
    [$capa, $capaOtra] = [[$a], [$b]];
    while ($capa && $capaOtra) {
        if (count($capa) > count($capaOtra)) { // avanza siempre la más pequeña
            [$dist, $otra] = [$otra, $dist];
            [$capa, $capaOtra] = [$capaOtra, $capa];
        }
        $nueva = [];
        foreach ($capa as $nodo) {
            foreach ($red[$nodo] as $v) {
                if (isset($otra[$v])) return $dist[$nodo] + 1 + $otra[$v]; // las dos ondas se tocan
                if (!isset($dist[$v])) {
                    $dist[$v] = $dist[$nodo] + 1;
                    $nueva[] = $v;
                }
            }
        }
        $capa = $nueva;
    }
    return -1;
}
// @fin

$g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
echo pasos($g, 5, 6), "\n";
echo pasos($g, 0, 5), "\n";
