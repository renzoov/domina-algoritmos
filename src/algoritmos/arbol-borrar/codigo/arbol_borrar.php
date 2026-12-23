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

function borrar(?Nodo $n, int $x): ?Nodo
{
    if ($n === null) return null; // no estaba
    if ($x < $n->valor) $n->izq = borrar($n->izq, $x);
    elseif ($x > $n->valor) $n->der = borrar($n->der, $x);
    elseif ($n->izq === null) return $n->der; // cero hijos, o solo el derecho
    elseif ($n->der === null) return $n->izq; // solo el izquierdo
    else { // dos: sube el menor de la derecha
        $menor = $n->der;
        while ($menor->izq !== null) $menor = $menor->izq;
        $n->valor = $menor->valor;
        $n->der = borrar($n->der, $menor->valor);
    }
    return $n;
}

function enOrden(?Nodo $n): array
{
    return $n ? [...enOrden($n->izq), $n->valor, ...enOrden($n->der)] : [];
}
// @fin

$raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
$raiz = borrar($raiz, 4);
echo implode(' ', enOrden($raiz)), "\n";
$raiz = borrar($raiz, 10);
echo implode(' ', enOrden($raiz)), "\n";
$raiz = borrar($raiz, 3);
echo implode(' ', enOrden($raiz)), "\n";
