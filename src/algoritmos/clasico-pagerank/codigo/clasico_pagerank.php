<?php

// @mostrar
function importancia(array $enlaces): array
{
    $n = count($enlaces);
    $peso = array_fill(0, $n, 1 / $n); // al empezar, todas igual
    for ($vuelta = 0; $vuelta < 50; $vuelta++) {
        $nuevo = array_fill(0, $n, 0.15 / $n); // quien se cansa salta a cualquiera
        foreach ($enlaces as $pagina => $salidas) {
            $destinos = $salidas ?: array_keys($enlaces); // sin enlaces: también a cualquiera
            foreach ($destinos as $v) $nuevo[$v] += 0.85 * $peso[$pagina] / count($destinos);
        }
        $peso = $nuevo;
    }
    return array_map(fn($p) => (int) round(100 * $p), $peso);
}
// @fin

$g = [[1, 2], [2], [0], [2]];
echo implode(' ', importancia($g)), "\n";
