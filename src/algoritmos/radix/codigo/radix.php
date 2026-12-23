<?php

// @mostrar
function porCifra(array $lista, int $lugar): array
{
    $inicio = array_fill(0, 11, 0);
    foreach ($lista as $x) $inicio[intdiv($x, $lugar) % 10 + 1]++;
    for ($c = 1; $c <= 10; $c++) $inicio[$c] += $inicio[$c - 1]; // dónde empieza cada cifra
    $sale = array_fill(0, count($lista), 0);
    foreach ($lista as $x) $sale[$inicio[intdiv($x, $lugar) % 10]++] = $x;
    return $sale;
}

function ordenar(array $lista): array
{
    $mayor = max($lista);
    for ($lugar = 1; $mayor >= $lugar; $lugar *= 10) { // unidades, decenas…
        $lista = porCifra($lista, $lugar);
    }
    return $lista;
}
// @fin

$lista = [170, 45, 75, 90, 2, 24, 66];
$lista = ordenar($lista);
echo implode(' ', $lista), "\n";
