<?php

// @mostrar
class Nodo
{
    public ?Nodo $izq = null;
    public ?Nodo $der = null;
    public int $alto = 0; // se guarda para no recalcularla

    public function __construct(public int $valor) {}
}

function alto(?Nodo $n): int
{
    return $n ? $n->alto : -1;
}

function medir(Nodo $n): void
{
    $n->alto = 1 + max(alto($n->izq), alto($n->der));
}

function rotarDerecha(Nodo $n): Nodo
{
    $sube = $n->izq;
    $n->izq = $sube->der;
    $sube->der = $n;
    medir($n); // primero el que baja
    medir($sube);
    return $sube;
}

function rotarIzquierda(Nodo $n): Nodo
{
    $sube = $n->der;
    $n->der = $sube->izq;
    $sube->izq = $n;
    medir($n);
    medir($sube);
    return $sube;
}

function equilibrar(Nodo $n): Nodo
{
    medir($n);
    $resta = alto($n->izq) - alto($n->der);
    if ($resta > 1) { // pesa a la izquierda
        if (alto($n->izq->izq) < alto($n->izq->der)) $n->izq = rotarIzquierda($n->izq); // era un zigzag
        return rotarDerecha($n);
    }
    if ($resta < -1) { // pesa a la derecha
        if (alto($n->der->der) < alto($n->der->izq)) $n->der = rotarDerecha($n->der);
        return rotarIzquierda($n);
    }
    return $n;
}

function insertar(?Nodo $n, int $x): Nodo
{
    if ($n === null) return new Nodo($x);
    if ($x < $n->valor) $n->izq = insertar($n->izq, $x);
    elseif ($x > $n->valor) $n->der = insertar($n->der, $x);
    return equilibrar($n); // lo único nuevo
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
echo alto($raiz), "\n";
echo implode(' ', enOrden($raiz)), "\n";
