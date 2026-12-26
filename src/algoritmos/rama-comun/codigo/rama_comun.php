<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $izq = null, public ?Nodo $der = null) {}
}

function comun(?Nodo $n, int $a, int $b): ?Nodo
{
    if (!$n || $n->valor === $a || $n->valor === $b) return $n; // nada, o uno de los dos
    $izq = comun($n->izq, $a, $b);
    $der = comun($n->der, $a, $b);
    if ($izq && $der) return $n; // uno por cada lado: es este
    return $izq ?? $der; // lo que haya encontrado un lado
}
// @fin

$raiz = new Nodo(3, new Nodo(5, new Nodo(6), new Nodo(2, new Nodo(7), new Nodo(4))), new Nodo(1, new Nodo(0), new Nodo(8)));
echo comun($raiz, 7, 6)->valor, ' ', comun($raiz, 5, 4)->valor, ' ', comun($raiz, 7, 8)->valor, "\n";
