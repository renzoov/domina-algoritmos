<?php

// @mostrar
function camino(array $red, int $a, int $b): array
{
    $dist = array_fill(0, count($red), INF);
    $dist[$a] = 0;
    $padre = [];
    $monticulo = new SplMinHeap();
    $monticulo->insert([0, $a]); // [distancia, nodo]
    while (!$monticulo->isEmpty()) {
        [$d, $nodo] = $monticulo->extract();
        if ($d > $dist[$nodo]) continue; // pareja vieja: ya había algo mejor
        if ($nodo === $b) break; // al salir, su distancia es definitiva
        foreach ($red[$nodo] as [$v, $peso]) {
            if ($d + $peso < $dist[$v]) {
                $dist[$v] = $d + $peso;
                $padre[$v] = $nodo;
                $monticulo->insert([$dist[$v], $v]);
            }
        }
    }
    if ($dist[$b] === INF) return [];
    $pasos = [$b];
    while ($b !== $a) {
        $b = $padre[$b];
        $pasos[] = $b;
    }
    return array_reverse($pasos);
}
// @fin

$g = [[[1, 7], [2, 3]], [[0, 7], [2, 2], [3, 4]], [[0, 3], [1, 2], [3, 8], [4, 9]], [[1, 4], [2, 8], [4, 2], [5, 5]], [[2, 9], [3, 2], [5, 1]], [[3, 5], [4, 1]]];
echo implode(' ', camino($g, 0, 5)), "\n";
