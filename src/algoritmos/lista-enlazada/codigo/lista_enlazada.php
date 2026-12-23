<?php

// @mostrar
class Nodo
{
    public function __construct(public int $valor, public ?Nodo $siguiente = null) {}
}

class Lista
{
    private ?Nodo $inicio = null;

    public function agregarAlPrincipio(int $valor): void
    {
        $this->inicio = new Nodo($valor, $this->inicio);
    }

    public function posicion(int $valor): int
    {
        $i = 0;
        for ($nodo = $this->inicio; $nodo !== null; $nodo = $nodo->siguiente) {
            if ($nodo->valor === $valor) return $i;
            $i++;
        }
        return -1;
    }

    public function valores(): array
    {
        $vistos = [];
        for ($nodo = $this->inicio; $nodo !== null; $nodo = $nodo->siguiente) {
            $vistos[] = $nodo->valor;
        }
        return $vistos;
    }
}
// @fin

$lista = new Lista();
foreach ([9, 3, 7] as $n) $lista->agregarAlPrincipio($n);
echo implode(' ', $lista->valores()), "\n";
echo $lista->posicion(9), ' ', $lista->posicion(4), "\n";
