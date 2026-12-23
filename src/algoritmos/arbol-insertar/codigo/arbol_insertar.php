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

function insertar(?Nodo $n, int $x): Nodo
{
    if ($n === null) return new Nodo($x); // aquí hay un hueco: es su sitio
    if ($x < $n->valor) $n->izq = insertar($n->izq, $x);
    elseif ($x > $n->valor) $n->der = insertar($n->der, $x);
    return $n; // si ya estaba, no cambia nada
}

function enOrden(?Nodo $n): array
{
    return $n ? [...enOrden($n->izq), $n->valor, ...enOrden($n->der)] : [];
}
// @fin

$raiz = null;
$raiz = insertar($raiz, 8);
$raiz = insertar($raiz, 3);
$raiz = insertar($raiz, 10);
$raiz = insertar($raiz, 1);
$raiz = insertar($raiz, 6);
$raiz = insertar($raiz, 3);
echo implode(' ', enOrden($raiz)), "\n";
