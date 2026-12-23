<?php

// @mostrar
function recorrido(array $lineas): array // $lineas[$a][$b]: cuántas unen $a con $b
{
    $quedan = $lineas;
    $impares = array_keys(array_filter($lineas, fn($fila) => array_sum($fila) % 2 === 1));
    if (count($impares) > 2) return []; // imposible
    $pila = [$impares[0] ?? 0];
    $camino = [];
    while ($pila) {
        $x = array_last($pila);
        $v = array_find_key($quedan[$x], fn($c) => $c > 0);
        if ($v === null) {
            $camino[] = array_pop($pila); // sin salida: se apunta y se retrocede
        } else {
            $quedan[$x][$v]--; // se borra la línea en los dos sentidos
            $quedan[$v][$x]--;
            $pila[] = $v;
        }
    }
    return $camino;
}
// @fin

$g = [[0, 1, 1, 1, 0], [1, 0, 1, 1, 0], [1, 1, 0, 1, 1], [1, 1, 1, 0, 1], [0, 0, 1, 1, 0]];
echo implode(' ', recorrido($g)), "\n";
