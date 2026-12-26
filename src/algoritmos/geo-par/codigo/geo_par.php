<?php

// @mostrar
function masCercanos(array $puntos): int // conviene barajarlos antes
{
    $mejor = PHP_INT_MAX;
    $rejilla = [];
    $indice = function ($v) use (&$mejor) { // el lado es la mejor distancia hasta ahora
        return $mejor === PHP_INT_MAX ? 0 : (int) floor($v / sqrt($mejor));
    };
    foreach ($puntos as $i => [$x, $y]) {
        [$cx, $cy, $d] = [$indice($x), $indice($y), $mejor];
        for ($a = $cx - 1; $a <= $cx + 1; $a++) {
            for ($b = $cy - 1; $b <= $cy + 1; $b++) {
                foreach ($rejilla["$a,$b"] ?? [] as [$qx, $qy]) $d = min($d, ($x - $qx) ** 2 + ($y - $qy) ** 2);
            }
        }
        if ($d === 0) return 0; // dos en el mismo sitio
        if ($d < $mejor) { // mejora: rejilla nueva, más fina
            $mejor = $d;
            $rejilla = [];
            foreach (array_slice($puntos, 0, $i) as $q) $rejilla[$indice($q[0]) . ',' . $indice($q[1])][] = $q;
        }
        $rejilla[$indice($x) . ',' . $indice($y)][] = [$x, $y];
    }
    return $mejor;
}
// @fin

echo masCercanos([[1, 1], [8, 6], [3, 7], [7, 1], [4, 4], [5, 3], [9, 9]]), "\n";
