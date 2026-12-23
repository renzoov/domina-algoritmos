<?php

// @mostrar
class SumasPrefijo
{
    private array $p = [0]; // $p[i]: suma de los i primeros

    public function __construct(array $xs)
    {
        foreach ($xs as $i => $x) $this->p[] = $this->p[$i] + $x;
    }

    public function suma(int $a, int $b): int // de a hasta b, los dos incluidos
    {
        return $this->p[$b + 1] - $this->p[$a];
    }
}
// @fin

$s = new SumasPrefijo([3, 1, 4, 1, 5, 9, 2, 6]);
echo $s->suma(2, 5), "\n";
echo $s->suma(0, 7), "\n";
