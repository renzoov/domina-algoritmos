<?php

// @mostrar
function ordenar(array $lista): array
{
    $veces = array_fill(0, max($lista) + 1, 0); // una casilla por valor
    foreach ($lista as $x) $veces[$x]++;
    $sale = [];
    foreach ($veces as $valor => $n) {
        for ($i = 0; $i < $n; $i++) $sale[] = $valor;
    }
    return $sale;
}
// @fin

$lista = [3, 0, 2, 3, 0, 5];
$lista = ordenar($lista);
echo implode(' ', $lista), "\n";
