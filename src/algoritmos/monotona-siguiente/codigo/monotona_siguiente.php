<?php

// @mostrar
function siguienteMayor(array $xs): array
{
    $sale = array_fill(0, count($xs), -1); // -1: no hay ninguno
    $esperan = []; // posiciones que aún no lo han encontrado
    foreach ($xs as $i => $x) {
        while ($esperan && $xs[end($esperan)] < $x) $sale[array_pop($esperan)] = $x; // la respuesta que esperaba
        $esperan[] = $i;
    }
    return $sale;
}
// @fin

echo implode(' ', siguienteMayor([2, 1, 5, 3, 4])), "\n";
