<?php

// @mostrar
class Conjuntos
{
    private array $padre;
    private array $rango; // altura del árbol de cada raíz

    public function __construct(int $n)
    {
        $this->padre = range(0, $n - 1);
        $this->rango = array_fill(0, $n, 0);
    }

    private function raiz(int $x): int
    {
        while ($this->padre[$x] !== $x) $x = $this->padre[$x];
        return $x;
    }

    public function une(int $a, int $b): void
    {
        [$a, $b] = [$this->raiz($a), $this->raiz($b)];
        if ($a === $b) return;
        if ($this->rango[$a] < $this->rango[$b]) [$a, $b] = [$b, $a]; // que «a» sea la más alta
        $this->padre[$b] = $a; // la baja cuelga de la alta
        if ($this->rango[$a] === $this->rango[$b]) $this->rango[$a]++; // solo crece si empatan
    }

    public function ramas(int $x): int
    {
        for ($c = 0; $this->padre[$x] !== $x; $c++) $x = $this->padre[$x];
        return $c;
    }
}
// @fin

$c = new Conjuntos(5);
$c->une(0, 1);
$c->une(0, 2);
$c->une(0, 3);
$c->une(0, 4);
echo $c->ramas(4), "\n";
echo $c->ramas(0), "\n";
