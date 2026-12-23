<?php

// @mostrar
function particion(array &$lista, int $desde, int $hasta): int
{
    $pivote = $lista[intdiv($desde + $hasta, 2)];
    [$i, $j] = [$desde, $hasta];
    while (true) {
        while ($lista[$i] < $pivote) $i++;
        while ($lista[$j] > $pivote) $j--;
        if ($i >= $j) return $j; // el corte va después de j
        [$lista[$i], $lista[$j]] = [$lista[$j], $lista[$i]];
        $i++;
        $j--;
    }
}

function ordenar(array &$lista, int $desde = 0, ?int $hasta = null): void
{
    $hasta ??= count($lista) - 1;
    if ($desde >= $hasta) return;
    $corte = particion($lista, $desde, $hasta);
    ordenar($lista, $desde, $corte); // corte incluido
    ordenar($lista, $corte + 1, $hasta);
}
// @fin

$lista = [6, 2, 8, 4, 7, 3, 1];
ordenar($lista);
echo implode(' ', $lista), "\n";
