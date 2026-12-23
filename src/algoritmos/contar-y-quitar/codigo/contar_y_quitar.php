<?php

// @mostrar
function contar(array $palabras): array
{
    $veces = [];
    foreach ($palabras as $p) {
        $veces[$p] = ($veces[$p] ?? 0) + 1;
    }
    return $veces;
}

function sinRepetir(array $palabras): array
{
    $vistas = [];
    $resultado = [];
    foreach ($palabras as $p) {
        if (!isset($vistas[$p])) {
            $vistas[$p] = true;
            $resultado[] = $p;
        }
    }
    return $resultado;
}
// @fin

$palabras = explode(' ', 'sol mar sol luz mar sol');
echo contar($palabras)['sol'], "\n", implode(' ', sinRepetir($palabras)), "\n";
