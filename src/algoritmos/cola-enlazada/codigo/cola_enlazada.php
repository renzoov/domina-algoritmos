<?php

// @mostrar
class Nodo
{
    public ?Nodo $siguiente = null;

    public function __construct(public int $valor) {}
}

class Cola
{
    private ?Nodo $frente = null;
    private ?Nodo $final = null;

    public function meter(int $valor): void
    {
        $nuevo = new Nodo($valor);
        if ($this->final === null) $this->frente = $nuevo; // estaba vacía
        else $this->final->siguiente = $nuevo;
        $this->final = $nuevo;
    }

    public function sacar(): int
    {
        if ($this->frente === null) throw new UnderflowException('la cola está vacía');
        $valor = $this->frente->valor;
        $this->frente = $this->frente->siguiente;
        if ($this->frente === null) $this->final = null; // se quedó vacía
        return $valor;
    }
}
// @fin

$cola = new Cola();
$cola->meter(7);
$cola->meter(3);
echo $cola->sacar(), "\n", $cola->sacar(), "\n";
$cola->meter(9);
echo $cola->sacar(), "\n";
