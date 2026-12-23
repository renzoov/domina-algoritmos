<?php

// @mostrar
function particion(array &$lista, int $desde, int $hasta): int
{
    $pivote = $lista[$hasta];
    $i = $desde; // aquí irá el próximo menor
    for ($j = $desde; $j < $hasta; $j++) {
        if ($lista[$j] < $pivote) {
            [$lista[$i], $lista[$j]] = [$lista[$j], $lista[$i]];
            $i++;
        }
    }
    [$lista[$i], $lista[$hasta]] = [$lista[$hasta], $lista[$i]];
    return $i; // el sitio del pivote
}

function ordenar(array &$lista, int $desde = 0, ?int $hasta = null): void
{
    $hasta ??= count($lista) - 1;
    if ($desde >= $hasta) return;
    $p = particion($lista, $desde, $hasta);
    ordenar($lista, $desde, $p - 1);
    ordenar($lista, $p + 1, $hasta);
}
// @fin

$lista = [6, 2, 8, 1, 7, 3, 4];
ordenar($lista);
echo implode(' ', $lista), "\n";
