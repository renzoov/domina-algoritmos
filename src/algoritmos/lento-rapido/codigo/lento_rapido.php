<?php

class Nodo
{
    public function __construct(public int $valor, public ?Nodo $siguiente = null) {}
}

// @mostrar
function mitad(?Nodo $inicio): ?Nodo
{
    $lento = $rapido = $inicio;
    while ($rapido?->siguiente !== null) {
        $lento = $lento->siguiente;
        $rapido = $rapido->siguiente->siguiente;
    }
    return $lento;
}

function hayCiclo(?Nodo $inicio): bool
{
    $lento = $rapido = $inicio;
    while ($rapido?->siguiente !== null) {
        $lento = $lento->siguiente;
        $rapido = $rapido->siguiente->siguiente;
        if ($lento === $rapido) return true;
    }
    return false;
}
// @fin

$cinco = new Nodo(5);
$tres = new Nodo(3, new Nodo(4, $cinco));
$lista = new Nodo(1, new Nodo(2, $tres));
echo mitad($lista)->valor, "\n";
echo (int) hayCiclo($lista), "\n";
$cinco->siguiente = $tres;
echo (int) hayCiclo($lista), "\n";
