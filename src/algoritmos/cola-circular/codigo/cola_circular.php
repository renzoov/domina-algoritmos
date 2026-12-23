<?php

// @mostrar
class Cola
{
    private array $datos;
    private int $frente = 0;
    public int $cantidad = 0;

    public function __construct(private int $capacidad)
    {
        $this->datos = array_fill(0, $capacidad, null);
    }

    public function meter(int $valor): bool
    {
        if ($this->cantidad === $this->capacidad) return false; // está llena
        $libre = ($this->frente + $this->cantidad) % $this->capacidad;
        $this->datos[$libre] = $valor;
        $this->cantidad++;
        return true;
    }

    public function sacar(): int
    {
        if ($this->cantidad === 0) throw new UnderflowException('la cola está vacía');
        $valor = $this->datos[$this->frente];
        $this->datos[$this->frente] = null;
        $this->frente = ($this->frente + 1) % $this->capacidad;
        $this->cantidad--;
        return $valor;
    }
}
// @fin

$cola = new Cola(3);
foreach ([7, 3, 9] as $n) $cola->meter($n);
echo $cola->sacar(), "\n";
$cola->meter(5);
while ($cola->cantidad > 0) echo $cola->sacar(), "\n";
