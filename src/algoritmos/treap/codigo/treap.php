<?php

// @mostrar
class Nodo
{
    public ?Nodo $izq = null;
    public ?Nodo $der = null;
    public int $prio;

    public function __construct(public int $valor)
    {
        // Aquí iría random_int(). Con esta cuenta sale siempre lo mismo
        $this->prio = $valor * 40503 % 65536;
    }
}

function rotarDerecha(Nodo $n): Nodo
{
    $sube = $n->izq;
    $n->izq = $sube->der;
    $sube->der = $n;
    return $sube;
}

function rotarIzquierda(Nodo $n): Nodo
{
    $sube = $n->der;
    $n->der = $sube->izq;
    $sube->izq = $n;
    return $sube;
}

function insertar(?Nodo $n, int $x): Nodo
{
    if ($n === null) return new Nodo($x);
    if ($x < $n->valor) {
        $n->izq = insertar($n->izq, $x);
        if ($n->izq->prio > $n->prio) return rotarDerecha($n); // el hijo manda más: sube
    } elseif ($x > $n->valor) {
        $n->der = insertar($n->der, $x);
        if ($n->der->prio > $n->prio) return rotarIzquierda($n);
    }
    return $n;
}

function altura(?Nodo $n): int
{
    return $n === null ? -1 : 1 + max(altura($n->izq), altura($n->der));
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
echo altura($raiz), "\n";
echo implode(' ', enOrden($raiz)), "\n";
