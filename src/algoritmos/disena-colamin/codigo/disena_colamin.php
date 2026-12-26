<?php

// @mostrar
class PilaMin
{
    public array $xs = []; // parejas: valor y mínimo hasta ahí

    public function poner(int $x): void
    {
        $this->xs[] = [$x, min($x, $this->minimo())];
    }
    public function quitar(): int
    {
        return array_pop($this->xs)[0];
    }
    public function minimo(): int
    {
        return $this->xs ? end($this->xs)[1] : PHP_INT_MAX;
    }
}

class ColaMin
{
    private PilaMin $entra;
    private PilaMin $sale;

    public function __construct()
    {
        [$this->entra, $this->sale] = [new PilaMin(), new PilaMin()];
    }
    public function poner(int $x): void
    {
        $this->entra->poner($x);
    }
    public function quitar(): int
    {
        if (!$this->sale->xs) { // se da la vuelta solo cuando hace falta
            while ($this->entra->xs) $this->sale->poner($this->entra->quitar());
        }
        return $this->sale->quitar();
    }
    public function minimo(): int
    {
        return min($this->entra->minimo(), $this->sale->minimo());
    }
}
// @fin

$c = new ColaMin();
foreach ([5, 3, 4] as $x) $c->poner($x);
echo $c->minimo(), "\n";
echo $c->quitar(), ' ', $c->quitar(), "\n";
echo $c->minimo(), "\n";
