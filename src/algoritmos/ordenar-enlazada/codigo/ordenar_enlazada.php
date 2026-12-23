<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $sig = null) {}
}

function ordenar(?Nodo $cabeza): ?Nodo
{
    if (!$cabeza?->sig) return $cabeza;
    [$lento, $rapido] = [$cabeza, $cabeza->sig];
    while ($rapido?->sig) {
        $lento = $lento->sig;
        $rapido = $rapido->sig->sig;
    }
    $b = $lento->sig;
    $lento->sig = null; // se corta en dos
    return mezclar(ordenar($cabeza), ordenar($b));
}

function mezclar(?Nodo $a, ?Nodo $b): ?Nodo
{
    $fin = $centinela = new Nodo(0);
    while ($a && $b) {
        if ($a->valor <= $b->valor) { $fin->sig = $a; $a = $a->sig; }
        else { $fin->sig = $b; $b = $b->sig; }
        $fin = $fin->sig;
    }
    $fin->sig = $a ?? $b; // el resto se engancha entero
    return $centinela->sig;
}
// @fin

$lista = null;
foreach ([2, 3, 1, 4] as $x) $lista = new Nodo($x, $lista);
$sale = [];
for ($n = ordenar($lista); $n; $n = $n->sig) $sale[] = $n->valor;
echo implode(' ', $sale), "\n";
