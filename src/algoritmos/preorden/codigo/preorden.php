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

function preorden(?Nodo $n): array
{
    if ($n === null) return [];
    // primero el nodo
    return [$n->valor, ...preorden($n->izq), ...preorden($n->der)];
}

function conPila(?Nodo $raiz): array
{
    [$sale, $pila] = [[], [$raiz]];
    while ($pila) {
        $n = array_pop($pila);
        if ($n === null) continue;
        $sale[] = $n->valor;
        $pila[] = $n->der; // la derecha entra antes...
        $pila[] = $n->izq; // ...para que la izquierda salga antes
    }
    return $sale;
}
// @fin

$raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
echo implode(' ', preorden($raiz)), "\n";
echo implode(' ', conPila($raiz)), "\n";
