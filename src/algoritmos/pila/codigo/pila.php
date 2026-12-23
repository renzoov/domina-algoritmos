<?php

// @mostrar
class Pila
{
    private array $datos = [];

    public function vacia(): bool
    {
        return $this->datos === [];
    }

    public function poner(mixed $valor): void
    {
        $this->datos[] = $valor;
    }

    public function quitar(): mixed
    {
        if ($this->vacia()) throw new UnderflowException('la pila está vacía');
        return array_pop($this->datos);
    }

    public function cima(): mixed
    {
        if ($this->vacia()) throw new UnderflowException('la pila está vacía');
        return $this->datos[count($this->datos) - 1];
    }
}
// @fin

$pila = new Pila();
foreach ([7, 3, 9] as $n) $pila->poner($n);
echo $pila->quitar(), "\n", $pila->cima(), "\n";
