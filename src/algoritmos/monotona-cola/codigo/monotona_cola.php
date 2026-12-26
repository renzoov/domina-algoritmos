<?php

// @mostrar
function maximos(array $xs, int $k): array
{
    $cola = new SplDoublyLinkedList(); // posiciones, de mayor a menor valor
    $sale = [];
    foreach ($xs as $i => $x) {
        while (!$cola->isEmpty() && $xs[$cola->top()] <= $x) $cola->pop(); // nunca más será el mayor
        $cola->push($i);
        if ($cola->bottom() === $i - $k) $cola->shift(); // el mayor ha salido de la ventana
        if ($i >= $k - 1) $sale[] = $xs[$cola->bottom()]; // el mayor está siempre delante
    }
    return $sale;
}
// @fin

echo implode(' ', maximos([4, 2, 1, 5, 3, 2, 1], 3)), "\n";
