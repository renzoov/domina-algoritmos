<?php

// @mostrar
function construye(array $paginas): array // de cada palabra, en qué páginas está y cuántas veces
{
    $indice = [];
    foreach ($paginas as $p => $texto)
        foreach (array_count_values(explode(' ', $texto)) as $palabra => $veces) $indice[$palabra][$p] = $veces;
    return $indice;
}

function busca(array $indice, int $cuantas, string $consulta): array
{
    $puntos = [];
    foreach (explode(' ', $consulta) as $palabra) {
        $donde = $indice[$palabra] ?? [];
        foreach ($donde as $p => $veces) // las palabras raras valen más
            $puntos[$p] = ($puntos[$p] ?? 0) + $veces * log($cuantas / count($donde));
    }
    ksort($puntos);
    arsort($puntos);
    return array_keys($puntos);
}
// @fin

$paginas = ['el gato duerme y el gato come', 'el gato y el perro', 'un gato negro', 'el perro come'];
echo implode(' ', busca(construye($paginas), count($paginas), 'gato negro')), "\n";
