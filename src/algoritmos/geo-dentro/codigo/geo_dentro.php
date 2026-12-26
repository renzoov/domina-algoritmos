<?php

// @mostrar
function dentro(array $figura, float $px, float $py): bool
{
    $esta = false;
    [$ax, $ay] = end($figura);
    foreach ($figura as [$bx, $by]) { // cada lado, de a hasta b
        if (($ay > $py) !== ($by > $py)) { // el lado pasa por la altura del punto
            $corte = $ax + ($py - $ay) * ($bx - $ax) / ($by - $ay);
            if ($px < $corte) $esta = !$esta; // un cruce a la derecha
        }
        [$ax, $ay] = [$bx, $by];
    }
    return $esta;
}
// @fin

$u = [[0, 0], [6, 0], [6, 5], [4, 5], [4, 2], [2, 2], [2, 5], [0, 5]];
echo implode(' ', array_map(fn($p) => dentro($u, ...$p) ? 'si' : 'no', [[1, 3], [3, 4], [7, 1]])), "\n";
