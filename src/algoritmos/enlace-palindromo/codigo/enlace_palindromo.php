<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $sig = null) {}
}

function esPalindromo(?Nodo $inicio): bool
{
    $lento = $rapido = $inicio;
    while ($rapido?->sig) { // 1. el nodo del medio
        $lento = $lento->sig;
        $rapido = $rapido->sig->sig;
    }
    $previo = null;
    while ($lento) { // 2. la segunda mitad, al revés
        $proximo = $lento->sig;
        $lento->sig = $previo;
        $previo = $lento;
        $lento = $proximo;
    }
    for (; $previo; $previo = $previo->sig, $inicio = $inicio->sig) { // 3. se comparan las dos mitades
        if ($previo->valor !== $inicio->valor) return false;
    }
    return true;
}
// @fin

$a = new Nodo(1, new Nodo(2, new Nodo(3, new Nodo(2, new Nodo(1)))));
$b = new Nodo(1, new Nodo(2, new Nodo(3)));
echo esPalindromo($a) ? 'si' : 'no', ' ', esPalindromo($b) ? 'si' : 'no', "\n";
