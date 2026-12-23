<?php

// @mostrar
class Flujo
{
    private SplMaxHeap $bajos; // da el mayor
    private SplMinHeap $altos; // da el menor

    public function __construct()
    {
        $this->bajos = new SplMaxHeap();
        $this->altos = new SplMinHeap();
    }

    public function meter(int $x): void
    {
        $this->bajos->insert($x);
        $this->altos->insert($this->bajos->extract()); // pasa el mayor
        if (count($this->altos) > count($this->bajos)) {
            $this->bajos->insert($this->altos->extract()); // vuelve el menor
        }
    }

    public function mediana(): float
    {
        if (count($this->bajos) > count($this->altos)) return $this->bajos->top();
        return ($this->bajos->top() + $this->altos->top()) / 2;
    }
}
// @fin

$f = new Flujo();
$f->meter(5);
$f->meter(2);
$f->meter(8);
echo $f->mediana(), "\n";
$f->meter(9);
$f->meter(1);
echo $f->mediana(), "\n";
