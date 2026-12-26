<?php

// @mostrar
function separar(string $texto, array $palabras): ?string
{
    $n = strlen($texto);
    $desde = [0]; // $desde[$i]: dónde empieza la última palabra de los $i primeros
    for ($i = 1; $i <= $n; $i++) {
        $desde[$i] = -1; // de momento, no se puede
        for ($j = 0; $j < $i && $desde[$i] < 0; $j++) {
            if ($desde[$j] >= 0 && in_array(substr($texto, $j, $i - $j), $palabras)) $desde[$i] = $j;
        }
    }
    if ($desde[$n] < 0) return null;
    $sale = [];
    for ($i = $n; $i > 0; $i = $desde[$i]) array_unshift($sale, substr($texto, $desde[$i], $i - $desde[$i]));
    return implode(' ', $sale);
}
// @fin

echo separar('panaltos', ['pan', 'panal', 'al', 'altos']), "\n";
