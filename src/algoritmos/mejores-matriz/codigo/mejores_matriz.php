<?php

// @mostrar
function cuantos(array $m, int $x): int // cuántos hay menores o iguales que $x
{
    $n = count($m);
    $total = $c = 0;
    $f = $n - 1; // desde la esquina de abajo a la izquierda
    while ($f >= 0 && $c < $n) {
        if ($m[$f][$c] <= $x) {
            $total += $f + 1; // toda la columna, de $f hacia arriba
            $c++;
        } else $f--;
    }
    return $total;
}

function kEsimo(array $m, int $k): int
{
    [$desde, $hasta] = [$m[0][0], end($m)[count($m) - 1]];
    while ($desde < $hasta) {
        $medio = $desde + intdiv($hasta - $desde, 2); // hacia abajo también con negativos
        if (cuantos($m, $medio) >= $k) $hasta = $medio;
        else $desde = $medio + 1;
    }
    return $desde;
}
// @fin

echo kEsimo([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8), "\n";
