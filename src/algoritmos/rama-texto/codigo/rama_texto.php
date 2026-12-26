<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $izq = null, public ?Nodo $der = null) {}
}

function escribe(?Nodo $n): string
{
    return $n ? "$n->valor " . escribe($n->izq) . ' ' . escribe($n->der) : '-'; // el hueco también se escribe
}

function lee(array &$piezas): ?Nodo
{
    $x = array_shift($piezas);
    return $x === '-' ? null : new Nodo((int) $x, lee($piezas), lee($piezas)); // primero la izquierda, después la derecha
}
// @fin

$texto = escribe(new Nodo(1, new Nodo(2), new Nodo(3, new Nodo(4), new Nodo(5))));
echo $texto, "\n";
$piezas = explode(' ', $texto);
echo escribe(lee($piezas)), "\n";
