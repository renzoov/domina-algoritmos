<?php

// @mostrar
function ordenar(array $lista, int $tope = 100): array
{
    $n = count($lista);
    $cubetas = array_fill(0, $n, []);
    foreach ($lista as $x) $cubetas[intdiv($x * $n, $tope)][] = $x; // de 0 a n - 1
    $sale = [];
    foreach ($cubetas as $c) {
        sort($c); // son muy pocos
        array_push($sale, ...$c);
    }
    return $sale;
}
// @fin

$lista = [42, 7, 58, 31, 49, 12, 85, 37];
$lista = ordenar($lista);
echo implode(' ', $lista), "\n";
