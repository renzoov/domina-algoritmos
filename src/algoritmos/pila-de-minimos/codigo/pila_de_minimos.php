<?php

// @mostrar
class PilaDeMinimos
{
    private array $datos = [];
    private array $minimos = [];

    public function poner(int $valor): void
    {
        $this->datos[] = $valor;
        $antes = $this->minimos ? end($this->minimos) : $valor;
        $this->minimos[] = min($valor, $antes);
    }

    public function quitar(): int
    {
        array_pop($this->minimos);
        return array_pop($this->datos);
    }

    public function minimo(): int
    {
        return end($this->minimos);
    }
}
// @fin

$pila = new PilaDeMinimos();
foreach ([5, 7, 3] as $n) $pila->poner($n);
echo $pila->minimo(), "\n";
$pila->quitar();
echo $pila->minimo(), "\n";
