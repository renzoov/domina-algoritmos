<?php

// @mostrar
function venElMar(array $alturas): array
{
    $pila = []; // posiciones, de más alto a más bajo
    foreach ($alturas as $i => $h) {
        while ($pila && $alturas[end($pila)] <= $h) array_pop($pila); // el nuevo le tapa la vista para siempre
        $pila[] = $i;
    }
    return $pila;
}
// @fin

echo implode(' ', venElMar([3, 5, 2, 4, 1])), "\n";
