<?php

// @mostrar
class Nodo
{
    public function __construct(
        public int $valor,
        public ?Nodo $izq = null,
        public ?Nodo $der = null,
    ) {}
}

function minimo(Nodo $n): int
{
    while ($n->izq !== null) $n = $n->izq;
    return $n->valor;
}

function sucesor(?Nodo $n, int $x): int
{
    $mejor = -1; // -1: no hay ninguno mayor
    while ($n !== null) {
        if ($n->valor > $x) {
            $mejor = $n->valor; // sirve; ¿habrá uno más cercano?
            $n = $n->izq;
        } else $n = $n->der;
    }
    return $mejor;
}

function predecesor(?Nodo $n, int $x): int
{
    $mejor = -1;
    while ($n !== null) {
        if ($n->valor < $x) {
            $mejor = $n->valor;
            $n = $n->der;
        } else $n = $n->izq;
    }
    return $mejor;
}
// @fin

$raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
echo minimo($raiz), "\n";
echo sucesor($raiz, 8), "\n";
echo predecesor($raiz, 8), "\n";
