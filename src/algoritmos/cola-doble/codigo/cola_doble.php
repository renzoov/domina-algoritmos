<?php

// @mostrar
function girar(array $valores, int $k): SplDoublyLinkedList
{
    $cola = new SplDoublyLinkedList();
    foreach ($valores as $x) $cola->push($x);
    for ($i = 0; $i < abs($k); $i++) {
        if ($k > 0) $cola->unshift($cola->pop()); // del final al principio
        else $cola->push($cola->shift());         // del principio al final
    }
    return $cola;
}
// @fin

foreach ([2, -1] as $k) echo implode(' ', iterator_to_array(girar([1, 2, 3, 4, 5], $k))), "\n";
