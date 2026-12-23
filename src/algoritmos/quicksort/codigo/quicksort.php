<?php

// @mostrar
function ordenar(array $lista): array
{
    if (count($lista) < 2) return $lista;
    $pivote = array_pop($lista);
    $menores = array_values(array_filter($lista, fn($x) => $x < $pivote));
    $mayores = array_values(array_filter($lista, fn($x) => $x >= $pivote));
    return [...ordenar($menores), $pivote, ...ordenar($mayores)];
}
// @fin

$lista = [6, 2, 8, 1, 7, 3, 4];
$lista = ordenar($lista);
echo implode(' ', $lista), "\n";
