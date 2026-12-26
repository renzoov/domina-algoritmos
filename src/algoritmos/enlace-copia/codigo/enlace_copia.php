<?php

// @mostrar
class Nodo
{
    public ?Nodo $sig = null;
    public ?Nodo $atajo = null;
    public function __construct(public int $valor) {}
}

function copiar(Nodo $inicio): Nodo
{
    $copia = new SplObjectStorage(); // original → su copia
    for ($n = $inicio; $n; $n = $n->sig) $copia[$n] = new Nodo($n->valor); // 1. los nodos, sin flechas
    for ($n = $inicio; $n; $n = $n->sig) { // 2. las flechas, traducidas
        $copia[$n]->sig = $n->sig ? $copia[$n->sig] : null;
        $copia[$n]->atajo = $n->atajo ? $copia[$n->atajo] : null;
    }
    return $copia[$inicio];
}
// @fin

[$a, $b, $c] = [new Nodo(7), new Nodo(3), new Nodo(9)];
[$a->sig, $b->sig, $a->atajo, $b->atajo, $c->atajo] = [$b, $c, $c, $b, $a];
$nueva = copiar($a);
$a->valor = $b->valor = $c->valor = 0;
$sale = [];
for ($n = $nueva; $n; $n = $n->sig) $sale[] = $n->valor . '-' . $n->atajo->valor;
echo implode(' ', $sale), "\n";
