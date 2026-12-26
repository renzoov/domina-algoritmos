<?php

// @mostrar
function aplica(int $n, array $cambios): array
{
    $d = array_fill(0, $n + 1, 0); // un hueco más, para los que llegan al final
    foreach ($cambios as [$desde, $hasta, $x]) {
        $d[$desde] += $x; // aquí empieza
        $d[$hasta + 1] -= $x; // aquí ya no
    }
    for ($i = 1; $i < $n; $i++) $d[$i] += $d[$i - 1]; // sumas de prefijos: cada uno, con todo lo anterior
    return array_slice($d, 0, $n);
}
// @fin

echo implode(' ', aplica(6, [[1, 3, 2], [2, 5, 3], [0, 1, -1]])), "\n";
