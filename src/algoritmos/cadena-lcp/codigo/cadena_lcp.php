<?php

// @mostrar
function lcp(string $t, array $sufijos): array
{
    $n = strlen($t);
    $puesto = array_flip($sufijos); // en qué puesto quedó cada sufijo
    $res = array_fill(0, $n, 0);
    $h = 0;
    for ($i = 0; $i < $n; $i++) { // en el orden del texto, no en el del arreglo
        if ($puesto[$i] === 0) { $h = 0; continue; } // el primero no tiene anterior
        $j = $sufijos[$puesto[$i] - 1]; // el sufijo que va justo antes
        while ($i + $h < $n && $j + $h < $n && $t[$i + $h] === $t[$j + $h]) $h++;
        $res[$puesto[$i]] = $h;
        $h = max(0, $h - 1); // el siguiente comparte, como mínimo, una menos
    }
    return $res;
}
// @fin

echo implode(' ', lcp('banana', [5, 3, 1, 0, 4, 2])), "\n";
