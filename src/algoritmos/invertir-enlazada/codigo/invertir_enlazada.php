<?php

class Nodo
{
    public function __construct(public int $valor, public ?Nodo $siguiente = null) {}
}

// @mostrar
function invertir(?Nodo $inicio): ?Nodo
{
    $previo = null;
    $nodo = $inicio;
    while ($nodo !== null) {
        $proximo = $nodo->siguiente;
        $nodo->siguiente = $previo;
        $previo = $nodo;
        $nodo = $proximo;
    }
    return $previo;
}
// @fin

$lista = new Nodo(7, new Nodo(3, new Nodo(9, new Nodo(5))));
for ($n = invertir($lista); $n !== null; $n = $n->siguiente) echo $n->valor, "\n";
