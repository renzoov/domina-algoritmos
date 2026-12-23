<?php

// @mostrar
class Nodo
{
    public ?Nodo $izq = null;
    public ?Nodo $der = null;
    public bool $roja = true; // los nuevos entran en rojo

    public function __construct(public int $valor) {}
}

function esRoja(?Nodo $n): bool
{
    return $n !== null && $n->roja; // el vacío cuenta como negro
}

function rotarIzquierda(Nodo $n): Nodo
{
    $sube = $n->der;
    $n->der = $sube->izq;
    $sube->izq = $n;
    $sube->roja = $n->roja; // hereda el color
    $n->roja = true;
    return $sube;
}

function rotarDerecha(Nodo $n): Nodo
{
    $sube = $n->izq;
    $n->izq = $sube->der;
    $sube->der = $n;
    $sube->roja = $n->roja;
    $n->roja = true;
    return $sube;
}

function mete(?Nodo $n, int $x): Nodo
{
    if ($n === null) return new Nodo($x);
    if ($x < $n->valor) $n->izq = mete($n->izq, $x);
    elseif ($x > $n->valor) $n->der = mete($n->der, $x);
    if (esRoja($n->der) && !esRoja($n->izq)) $n = rotarIzquierda($n); // rojo a la derecha
    if (esRoja($n->izq) && esRoja($n->izq->izq)) $n = rotarDerecha($n); // dos rojos seguidos
    if (esRoja($n->izq) && esRoja($n->der)) {
        $n->roja = true; // el rojo sube
        $n->izq->roja = $n->der->roja = false;
    }
    return $n;
}

function insertar(?Nodo $raiz, int $x): Nodo
{
    $raiz = mete($raiz, $x);
    $raiz->roja = false; // la raíz, siempre negra
    return $raiz;
}

function negros(?Nodo $n): int // por cualquier camino da lo mismo
{
    return $n === null ? 0 : negros($n->izq) + ($n->roja ? 0 : 1);
}

function enOrden(?Nodo $n): array
{
    return $n ? [...enOrden($n->izq), $n->valor, ...enOrden($n->der)] : [];
}
// @fin

$raiz = null;
$raiz = insertar($raiz, 1);
$raiz = insertar($raiz, 2);
$raiz = insertar($raiz, 3);
$raiz = insertar($raiz, 4);
$raiz = insertar($raiz, 5);
$raiz = insertar($raiz, 6);
$raiz = insertar($raiz, 7);
echo negros($raiz), "\n";
echo implode(' ', enOrden($raiz)), "\n";
