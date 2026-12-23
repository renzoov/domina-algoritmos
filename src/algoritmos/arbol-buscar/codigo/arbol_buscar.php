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

function esta(?Nodo $n, int $x): bool
{
    while ($n !== null) {
        if ($x === $n->valor) return true;
        $n = $x < $n->valor ? $n->izq : $n->der;
    }
    return false; // se acabó el camino
}

function estaRecursivo(?Nodo $n, int $x): bool
{
    if ($n === null) return false;
    if ($x === $n->valor) return true;
    return estaRecursivo($x < $n->valor ? $n->izq : $n->der, $x);
}
// @fin

$raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
echo esta($raiz, 7) ? 'si' : 'no', "\n";
echo esta($raiz, 5) ? 'si' : 'no', "\n";
echo estaRecursivo($raiz, 7) ? 'si' : 'no', "\n";
echo estaRecursivo($raiz, 5) ? 'si' : 'no', "\n";
