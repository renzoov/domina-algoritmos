<?php

// @mostrar
function cercanos(array $ps, int $k): array
{
    $lejos = fn($p) => $p[0] ** 2 + $p[1] ** 2; // sin raíz: el orden es el mismo
    $desde = 0;
    $hasta = count($ps) - 1;
    while ($desde < $hasta) {
        $pivote = $lejos($ps[$hasta]);
        $corte = $desde;
        for ($i = $desde; $i < $hasta; $i++) { // los más cercanos que el pivote, delante
            if ($lejos($ps[$i]) >= $pivote) continue;
            [$ps[$i], $ps[$corte]] = [$ps[$corte], $ps[$i]];
            $corte++;
        }
        [$ps[$corte], $ps[$hasta]] = [$ps[$hasta], $ps[$corte]];
        if ($corte === $k) break; // delante quedan justo k
        if ($corte < $k) $desde = $corte + 1;
        else $hasta = $corte - 1;
    }
    return array_slice($ps, 0, $k);
}
// @fin

$r = cercanos([[3, 3], [5, -1], [-2, 4], [1, 1], [0, -3]], 2);
sort($r);
echo implode(' ', array_map(fn($p) => implode(',', $p), $r)), "\n";
