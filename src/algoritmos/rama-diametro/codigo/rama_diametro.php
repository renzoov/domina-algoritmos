<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $izq = null, public ?Nodo $der = null) {}
}

function diametro(?Nodo $raiz): int
{
    $mejor = 0;
    $hondo = function (?Nodo $n) use (&$hondo, &$mejor): int { // ramas hasta su hoja más lejana
        if (!$n) return -1;
        $izq = $hondo($n->izq) + 1;
        $der = $hondo($n->der) + 1;
        $mejor = max($mejor, $izq + $der); // el camino que gira en n
        return max($izq, $der); // arriba solo puede subir un lado
    };
    $hondo($raiz);
    return $mejor;
}
// @fin

echo diametro(new Nodo(1, new Nodo(2, new Nodo(4, new Nodo(6)), new Nodo(5, null, new Nodo(7))))), "\n";
