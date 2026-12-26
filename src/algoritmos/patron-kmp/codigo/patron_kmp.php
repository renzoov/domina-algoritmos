<?php

// @mostrar
function tabla(string $p): array
{
    $b = [0]; // $b[$i]: el borde más largo de las letras 0 a $i
    for ($i = 1, $k = 0; $i < strlen($p); $i++) {
        while ($k > 0 && $p[$i] !== $p[$k]) $k = $b[$k - 1]; // no sigue: se prueba un borde más corto
        if ($p[$i] === $p[$k]) $k++;
        $b[$i] = $k;
    }
    return $b;
}

function buscar(string $texto, string $p): array
{
    $b = tabla($p);
    $donde = [];
    $k = 0; // cuántas letras del patrón ya coinciden
    for ($i = 0; $i < strlen($texto); $i++) { // $i nunca retrocede
        while ($k > 0 && $texto[$i] !== $p[$k]) $k = $b[$k - 1];
        if ($texto[$i] === $p[$k]) $k++;
        if ($k === strlen($p)) {
            $donde[] = $i - $k + 1;
            $k = $b[$k - 1]; // se sigue buscando
        }
    }
    return $donde;
}
// @fin

echo implode(' ', tabla('ABABC')), "\n";
echo implode(' ', buscar('ABABABC', 'ABABC')), "\n";
