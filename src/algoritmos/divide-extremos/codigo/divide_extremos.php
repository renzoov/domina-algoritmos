<?php

// @mostrar
function extremos(array $xs, int $desde, int $hasta): array
{
    if ($desde === $hasta) return [$xs[$desde], $xs[$desde]]; // un solo número: respuesta inmediata
    $medio = intdiv($desde + $hasta, 2); // 1. partir
    [$menorA, $mayorA] = extremos($xs, $desde, $medio); // 2. resolver cada mitad
    [$menorB, $mayorB] = extremos($xs, $medio + 1, $hasta);
    return [min($menorA, $menorB), max($mayorA, $mayorB)]; // 3. juntar
}
// @fin

$xs = [7, 2, 9, 4, 1, 8, 6, 3];
echo implode(' ', extremos($xs, 0, 7)), "\n";
