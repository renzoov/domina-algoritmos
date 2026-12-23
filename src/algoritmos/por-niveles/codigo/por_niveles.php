<?php

// @mostrar
class Nodo
{
    public function __construct(
        public int $valor,
        public ?Nodo $izq = null,
        public ?Nodo $der = null,
    ) {}
}

function porNiveles(?Nodo $raiz): array
{
    [$sale, $cola] = [[], [$raiz]];
    for ($i = 0; $i < count($cola); $i++) { // $i es el frente de la cola
        $n = $cola[$i];
        if ($n === null) continue;
        $sale[] = $n->valor;
        array_push($cola, $n->izq, $n->der);
    }
    return $sale;
}
// @fin

$raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
echo implode(' ', porNiveles($raiz)), "\n";
