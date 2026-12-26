<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $izq = null, public ?Nodo $der = null) {}
}

function caminos(?Nodo $raiz, int $k): int
{
    $vistas = [0 => 1]; // sumas desde la raíz, solo de esta rama
    $baja = function (?Nodo $n, int $suma) use (&$baja, &$vistas, $k): int {
        if (!$n) return 0;
        $suma += $n->valor;
        $cuantos = $vistas[$suma - $k] ?? 0; // caminos que acaban en n
        $vistas[$suma] = ($vistas[$suma] ?? 0) + 1;
        $cuantos += $baja($n->izq, $suma) + $baja($n->der, $suma);
        $vistas[$suma]--; // al salir, se borra la huella
        return $cuantos;
    };
    return $baja($raiz, 0);
}
// @fin

echo caminos(new Nodo(10, new Nodo(5, new Nodo(3, new Nodo(3), new Nodo(-2)), new Nodo(2, null, new Nodo(1))), new Nodo(-3, null, new Nodo(11))), 8), "\n";
