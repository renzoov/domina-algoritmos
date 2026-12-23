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

function rotarDerecha(Nodo $n): Nodo
{
    $sube = $n->izq;
    if ($sube === null) return $n;
    $n->izq = $sube->der; // el del medio cambia de padre
    $sube->der = $n;
    return $sube; // la nueva raíz
}

function rotarIzquierda(Nodo $n): Nodo
{
    $sube = $n->der;
    if ($sube === null) return $n;
    $n->der = $sube->izq;
    $sube->izq = $n;
    return $sube;
}

function preorden(?Nodo $n): array
{
    return $n ? [$n->valor, ...preorden($n->izq), ...preorden($n->der)] : [];
}
// @fin

$raiz = new Nodo(6, new Nodo(4, new Nodo(2), new Nodo(5)), new Nodo(7));
echo implode(' ', preorden($raiz)), "\n";
$raiz = rotarDerecha($raiz);
echo implode(' ', preorden($raiz)), "\n";
$raiz = rotarIzquierda($raiz);
echo implode(' ', preorden($raiz)), "\n";
