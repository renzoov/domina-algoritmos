<?php

// @mostrar
function busca(array $indice, string $ciudad, int $desde, int $hasta): array
{
    [$a, $b] = [0, count($indice)];
    while ($a < $b) { // salta al primero que puede valer
        $m = intdiv($a + $b, 2);
        if ($indice[$m] < [$ciudad, $desde, -1]) $a = $m + 1;
        else $b = $m;
    }
    [$filas, $miradas] = [[], 0];
    foreach (array_slice($indice, $a) as [$c, $edad, $fila]) {
        $miradas++;
        if ($c !== $ciudad || $edad > $hasta) break; // todo lo demás ya queda fuera
        $filas[] = $fila;
    }
    return [$filas, $miradas];
}
// @fin

$personas = [['Lima', 35], ['Quito', 28], ['Lima', 52], ['Bogota', 40], ['Lima', 30], ['Quito', 33], ['Lima', 19], ['Bogota', 25]];
$indice = [];
foreach ($personas as $fila => [$ciudad, $edad]) $indice[] = [$ciudad, $edad, $fila];
sort($indice); // por ciudad y luego por edad
[$filas, $miradas] = busca($indice, 'Lima', 30, 40);
echo implode(' ', $filas), "\n$miradas\n";
