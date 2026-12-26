<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $sig = null) {}
}

function mezclar(?Nodo $a, ?Nodo $b): ?Nodo
{
    $ultimo = $centinela = new Nodo(0);
    while ($a && $b) {
        if ($b->valor < $a->valor) [$a, $b] = [$b, $a]; // el menor de los dos, siempre en a
        $ultimo->sig = $a; // se engancha
        $ultimo = $a;
        $a = $a->sig;
    }
    $ultimo->sig = $a ?? $b; // lo que quede, entero
    return $centinela->sig;
}
// @fin

$sale = [];
for ($n = mezclar(new Nodo(1, new Nodo(4, new Nodo(6))), new Nodo(2, new Nodo(3, new Nodo(7)))); $n; $n = $n->sig) $sale[] = $n->valor;
echo implode(' ', $sale), "\n";
