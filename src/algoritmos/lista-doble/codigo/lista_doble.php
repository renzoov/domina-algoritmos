<?php

// @mostrar
class Nodo
{
    public ?Nodo $anterior = null;
    public ?Nodo $siguiente = null;
    public function __construct(public int $valor) {}
}

class ListaDoble
{
    public ?Nodo $inicio = null;
    public ?Nodo $fin = null;

    public function agregar(int $valor): Nodo
    {
        $nodo = new Nodo($valor);
        $nodo->anterior = $this->fin;
        if ($this->fin === null) $this->inicio = $nodo;
        else $this->fin->siguiente = $nodo;
        $this->fin = $nodo;
        return $nodo;
    }

    public function quitar(Nodo $nodo): void
    {
        if ($nodo->anterior === null) $this->inicio = $nodo->siguiente;
        else $nodo->anterior->siguiente = $nodo->siguiente;
        if ($nodo->siguiente === null) $this->fin = $nodo->anterior;
        else $nodo->siguiente->anterior = $nodo->anterior;
    }
}
// @fin

$lista = new ListaDoble();
$lista->agregar(7);
$medio = $lista->agregar(3);
$lista->agregar(9);
$lista->quitar($medio);
for ($nodo = $lista->fin; $nodo !== null; $nodo = $nodo->anterior) echo $nodo->valor, "\n";
