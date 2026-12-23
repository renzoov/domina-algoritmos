<?php

// @mostrar
class ArbolIntervalos
{
    private array $c;         // por inicio
    private array $tope = []; // el final más tardío del subárbol

    public function __construct(array $citas)
    {
        sort($citas);
        $this->c = $citas;
        $this->prepara(0, count($citas) - 1);
    }

    private function prepara(int $x, int $y): int // la raíz del tramo es el medio
    {
        if ($x > $y) return PHP_INT_MIN;
        $m = intdiv($x + $y, 2);
        return $this->tope[$m] = max($this->c[$m][1], $this->prepara($x, $m - 1), $this->prepara($m + 1, $y));
    }

    public function chocan(int $a, int $b): int
    {
        return $this->cuenta($a, $b, 0, count($this->c) - 1);
    }

    private function cuenta(int $a, int $b, int $x, int $y): int
    {
        if ($x > $y) return 0;
        $m = intdiv($x + $y, 2);
        if ($this->tope[$m] < $a) return 0; // aquí todo acaba antes
        $n = $this->cuenta($a, $b, $x, $m - 1);
        [$ini, $fin] = $this->c[$m];
        if ($ini <= $b) { // si no, a la derecha tampoco
            if ($fin >= $a) $n++;
            $n += $this->cuenta($a, $b, $m + 1, $y);
        }
        return $n;
    }
}
// @fin

$t = new ArbolIntervalos([[1, 3], [2, 8], [5, 6], [7, 12], [10, 11], [14, 15]]);
echo $t->chocan(6, 7), "\n";
echo $t->chocan(4, 4), "\n";
echo $t->chocan(13, 13), "\n";
