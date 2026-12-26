<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $sig = null) {}
}

function entrada(Nodo $inicio): ?Nodo
{
    $lento = $rapido = $inicio;
    while ($rapido?->sig) {
        $lento = $lento->sig;
        $rapido = $rapido->sig->sig;
        if ($lento === $rapido) { // hay ciclo
            $otro = $inicio;
            while ($otro !== $lento) [$otro, $lento] = [$otro->sig, $lento->sig]; // los dos, de uno en uno
            return $otro;
        }
    }
    return null;
}
// @fin

$ultimo = new Nodo(6);
$tres = new Nodo(3, new Nodo(4, new Nodo(5, $ultimo)));
$ultimo->sig = $tres;
echo entrada(new Nodo(1, new Nodo(2, $tres)))->valor, "\n";
