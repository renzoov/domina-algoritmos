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

function soloHijos(?Nodo $n): bool // ¡mal!: solo mira a los hijos
{
    if ($n === null) return true;
    if ($n->izq && $n->izq->valor >= $n->valor) return false;
    if ($n->der && $n->der->valor <= $n->valor) return false;
    return soloHijos($n->izq) && soloHijos($n->der);
}

function valido(?Nodo $n, float $menor = -INF, float $mayor = INF): bool
{
    if ($n === null) return true;
    if ($n->valor <= $menor || $n->valor >= $mayor) return false;
    return valido($n->izq, $menor, $n->valor) && valido($n->der, $n->valor, $mayor);
}
// @fin

$raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(9)), new Nodo(10, null, new Nodo(14)));
echo soloHijos($raiz) ? 'si' : 'no', "\n";
echo valido($raiz) ? 'si' : 'no', "\n";
