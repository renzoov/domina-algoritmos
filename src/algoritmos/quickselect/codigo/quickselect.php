<?php

// @mostrar
function particion(array &$lista, int $desde, int $hasta): int
{
    $medio = intdiv($desde + $hasta, 2); // el pivote, del medio al final
    [$lista[$medio], $lista[$hasta]] = [$lista[$hasta], $lista[$medio]];
    $i = $desde;
    for ($j = $desde; $j < $hasta; $j++) {
        if ($lista[$j] < $lista[$hasta]) {
            [$lista[$i], $lista[$j]] = [$lista[$j], $lista[$i]];
            $i++;
        }
    }
    [$lista[$i], $lista[$hasta]] = [$lista[$hasta], $lista[$i]];
    return $i;
}

function kMenor(array $lista, int $k): int
{
    [$desde, $hasta] = [0, count($lista) - 1];
    while (true) {
        $p = particion($lista, $desde, $hasta);
        if ($p === $k - 1) return $lista[$p];
        if ($p < $k - 1) $desde = $p + 1; // está a la derecha
        else $hasta = $p - 1; // está a la izquierda
    }
}
// @fin

echo kMenor([6, 2, 8, 1, 7, 3, 4], 3), "\n", kMenor([6, 2, 8, 1, 7, 3, 4], 6), "\n";
