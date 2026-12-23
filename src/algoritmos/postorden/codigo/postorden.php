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

function postorden(?Nodo $n): array
{
    if ($n === null) return [];
    // el nodo, al final
    return [...postorden($n->izq), ...postorden($n->der), $n->valor];
}

function suma(?Nodo $n): int
{
    if ($n === null) return 0;
    return suma($n->izq) + suma($n->der) + $n->valor;
}
// @fin

$raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
echo implode(' ', postorden($raiz)), "\n";
echo suma($raiz), "\n";
