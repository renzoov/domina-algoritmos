<?php

// @mostrar
function camaras(array $calles): array
{
    $puestas = [];
    foreach ($calles as [$a, $b]) {
        if (isset($puestas[$a]) || isset($puestas[$b])) continue; // ya está vigilada
        $puestas[$a] = $puestas[$b] = true; // en las dos puntas
    }
    ksort($puestas);
    return array_keys($puestas);
}
// @fin

echo implode(' ', camaras([[0, 1], [0, 2], [0, 3], [3, 4], [3, 5], [5, 6]])), "\n";
