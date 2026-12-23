<?php

// @mostrar
function reinas(int $n): array
{
    $columnas = []; // $columnas[f] = dónde está la reina de la fila f
    poner($n, $columnas);
    return $columnas;
}

function poner(int $n, array &$columnas): bool
{
    if (count($columnas) === $n) return true; // todas puestas
    for ($c = 0; $c < $n; $c++) {
        if (!libre($columnas, $c)) continue;
        $columnas[] = $c; // elegir
        if (poner($n, $columnas)) return true; // seguir
        array_pop($columnas); // deshacer
    }
    return false; // en esta fila no cabe
}

function libre(array $columnas, int $c): bool
{
    $f = count($columnas);
    foreach ($columnas as $g => $q) {
        if ($q === $c || abs($q - $c) === $f - $g) return false;
    }
    return true;
}
// @fin

echo implode(' ', reinas(4)), "\n";
echo implode(' ', reinas(8)), "\n";
