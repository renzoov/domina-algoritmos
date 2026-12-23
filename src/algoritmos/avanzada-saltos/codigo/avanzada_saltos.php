<?php

// @mostrar
function saltos(array $premios, int $k): int
{
    $d = []; // $d[$i]: lo mejor al llegar a $i
    $cola = new SplDoublyLinkedList(); // posiciones, de mejor a peor
    foreach ($premios as $i => $premio) {
        if (count($cola) && $cola->bottom() < $i - $k) $cola->shift(); // se quedó demasiado atrás
        $d[$i] = $premio + (count($cola) ? $d[$cola->bottom()] : 0);
        while (count($cola) && $d[$cola->top()] <= $d[$i]) $cola->pop(); // nunca volverá a ganar
        $cola->push($i);
    }
    return $d[count($d) - 1];
}
// @fin

$xs = [2, -1, -4, 3, -2, -5, 4];
echo saltos($xs, 3), "\n";
