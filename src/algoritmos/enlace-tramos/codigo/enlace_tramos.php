<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $sig = null) {}
}

function porTramos(?Nodo $inicio, int $k): ?Nodo
{
    $antes = $centinela = new Nodo(0, $inicio);
    while (true) {
        $fin = $antes;
        for ($i = 0; $i < $k; $i++) { // ¿quedan k nodos?
            $fin = $fin->sig;
            if (!$fin) return $centinela->sig; // no: el resto se queda igual
        }
        $primero = $nodo = $antes->sig;
        $previo = $fin->sig;
        for ($i = 0; $i < $k; $i++) { // el primero acabará señalando al resto
            $proximo = $nodo->sig;
            $nodo->sig = $previo;
            $previo = $nodo;
            $nodo = $proximo;
        }
        $antes->sig = $previo; // se engancha el tramo girado
        $antes = $primero; // que ahora es el último
    }
}
// @fin

$lista = null;
for ($x = 8; $x > 0; $x--) $lista = new Nodo($x, $lista);
$sale = [];
for ($n = porTramos($lista, 3); $n; $n = $n->sig) $sale[] = $n->valor;
echo implode(' ', $sale), "\n";
