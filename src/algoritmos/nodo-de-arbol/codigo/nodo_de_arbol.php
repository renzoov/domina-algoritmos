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

function cuenta(?Nodo $n): int
{
    return $n === null ? 0 : 1 + cuenta($n->izq) + cuenta($n->der);
}

function altura(?Nodo $n): int
{
    // El árbol vacío vale -1 para que una hoja valga 0
    return $n === null ? -1 : 1 + max(altura($n->izq), altura($n->der));
}
// @fin

$raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), null)), new Nodo(10, null, new Nodo(14)));
echo cuenta($raiz), "\n";
echo altura($raiz), "\n";
