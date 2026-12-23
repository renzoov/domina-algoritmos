<?php

// @mostrar
class Conjuntos
{
    private array $padre;
    private array $tam; // tamaño del grupo de cada raíz

    public function __construct(public int $cuantos) // grupos que quedan
    {
        $this->padre = range(0, $cuantos - 1);
        $this->tam = array_fill(0, $cuantos, 1);
    }

    private function raiz(int $x): int
    {
        while ($this->padre[$x] !== $x) {
            $this->padre[$x] = $this->padre[$this->padre[$x]]; // colgar del abuelo
            $x = $this->padre[$x];
        }
        return $x;
    }

    public function une(int $a, int $b): bool // ¿ha unido algo?
    {
        [$a, $b] = [$this->raiz($a), $this->raiz($b)];
        if ($a === $b) return false;
        if ($this->tam[$a] < $this->tam[$b]) [$a, $b] = [$b, $a];
        $this->padre[$b] = $a; // el pequeño cuelga del grande
        $this->tam[$a] += $this->tam[$b];
        $this->cuantos--;
        return true;
    }

    public function tamano(int $x): int
    {
        return $this->tam[$this->raiz($x)];
    }
}
// @fin

$c = new Conjuntos(6);
echo $c->une(0, 1) ? 'si' : 'no', "\n";
echo $c->une(1, 2) ? 'si' : 'no', "\n";
echo $c->une(0, 2) ? 'si' : 'no', "\n";
echo $c->tamano(2), "\n";
echo $c->cuantos, "\n";
