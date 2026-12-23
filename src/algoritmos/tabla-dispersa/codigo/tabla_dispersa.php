<?php

// @mostrar
class TablaDispersa
{
    private array $t; // $t[k][i]: mínimo de 2^k desde i

    public function __construct(array $xs)
    {
        $this->t = [$xs];
        for ($w = 1, $n = count($xs); 2 * $w <= $n; $w *= 2) {
            $u = $this->t[count($this->t) - 1];
            $fila = [];
            for ($i = 0; $i + 2 * $w <= $n; $i++) $fila[] = min($u[$i], $u[$i + $w]);
            $this->t[] = $fila;
        }
    }

    public function minimo(int $a, int $b): int
    {
        $k = strlen(decbin($b - $a + 1)) - 1; // la mayor potencia que cabe
        return min($this->t[$k][$a], $this->t[$k][$b - 2 ** $k + 1]);
    }
}
// @fin

$t = new TablaDispersa([5, 2, 4, 7, 1, 3, 6]);
echo $t->minimo(0, 3), "\n";
echo $t->minimo(1, 6), "\n";
echo $t->minimo(2, 3), "\n";
