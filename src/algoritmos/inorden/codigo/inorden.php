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

function inorden(?Nodo $n): array
{
    if ($n === null) return [];
    // el nodo, en medio
    return [...inorden($n->izq), $n->valor, ...inorden($n->der)];
}

function conPila(?Nodo $raiz): array
{
    [$sale, $pila, $n] = [[], [], $raiz];
    while ($n || $pila) {
        while ($n) { // baja por la izquierda
            $pila[] = $n;
            $n = $n->izq;
        }
        $n = array_pop($pila);
        $sale[] = $n->valor;
        $n = $n->der; // y ahora, su derecha
    }
    return $sale;
}
// @fin

$raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
echo implode(' ', inorden($raiz)), "\n";
echo implode(' ', conPila($raiz)), "\n";
