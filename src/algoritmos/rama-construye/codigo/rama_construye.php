<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $izq = null, public ?Nodo $der = null) {}
}

function construye(array $pre, array $ino): ?Nodo
{
    $donde = array_flip($ino); // dónde está cada uno en el inorden
    $k = 0;
    $tramo = function (int $desde, int $hasta) use (&$tramo, &$k, $pre, $donde): ?Nodo { // sin contar $hasta
        if ($desde === $hasta) return null;
        $v = $pre[$k++]; // la siguiente del preorden es la raíz
        $corte = $donde[$v];
        return new Nodo($v, $tramo($desde, $corte), $tramo($corte + 1, $hasta));
    };
    return $tramo(0, count($ino));
}

function postorden(?Nodo $n): array
{
    return $n ? [...postorden($n->izq), ...postorden($n->der), $n->valor] : [];
}
// @fin

echo implode(' ', postorden(construye([3, 9, 1, 2, 7], [1, 9, 2, 3, 7]))), "\n";
