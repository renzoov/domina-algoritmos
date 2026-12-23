<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $siguiente = null) {}
}

function insertarDespues(Nodo $nodo, int $valor): void
{
    $nodo->siguiente = new Nodo($valor, $nodo->siguiente);
}

function borrar(?Nodo $inicio, int $valor): ?Nodo
{
    if ($inicio === null) return null;
    if ($inicio->valor === $valor) return $inicio->siguiente;
    $anterior = $inicio;
    while ($anterior->siguiente !== null) {
        if ($anterior->siguiente->valor === $valor) {
            $anterior->siguiente = $anterior->siguiente->siguiente;
            break;
        }
        $anterior = $anterior->siguiente;
    }
    return $inicio;
}
// @fin

$inicio = new Nodo(7, new Nodo(3, new Nodo(9)));
insertarDespues($inicio->siguiente, 5);
$inicio = borrar($inicio, 7);
for ($nodo = $inicio; $nodo !== null; $nodo = $nodo->siguiente) echo $nodo->valor, "\n";
