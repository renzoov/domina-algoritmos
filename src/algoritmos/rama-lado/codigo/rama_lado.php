<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $izq = null, public ?Nodo $der = null) {}
}

function desdeLaDerecha(?Nodo $raiz): array
{
    $nivel = $raiz ? [$raiz] : [];
    $sale = [];
    while ($nivel) {
        $sale[] = end($nivel)->valor; // el último del nivel tapa a los demás
        $otro = [];
        foreach ($nivel as $n) foreach ([$n->izq, $n->der] as $h) if ($h) $otro[] = $h;
        $nivel = $otro;
    }
    return $sale;
}
// @fin

echo implode(' ', desdeLaDerecha(new Nodo(1, new Nodo(2, null, new Nodo(5, new Nodo(6))), new Nodo(3)))), "\n";
