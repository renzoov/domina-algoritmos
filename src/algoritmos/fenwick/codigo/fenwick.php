<?php

// @mostrar
class Fenwick
{
    private array $t;

    public function __construct(array $xs)
    {
        $this->t = array_fill(0, count($xs) + 1, 0); // la casilla 0 no se usa
        foreach ($xs as $i => $x) $this->agrega($i + 1, $x);
    }

    public function agrega(int $i, int $d): void // posiciones desde 1
    {
        for ($n = count($this->t); $i < $n; $i += $i & -$i) $this->t[$i] += $d; // el siguiente que contiene a i
    }

    public function primeros(int $i): int // suma de los i primeros
    {
        $s = 0;
        for (; $i > 0; $i -= $i & -$i) $s += $this->t[$i]; // quitar el último 1
        return $s;
    }
}
// @fin

$f = new Fenwick([3, 1, 4, 1, 5, 9, 2, 6]);
echo $f->primeros(6), "\n";
$f->agrega(3, 10);
echo $f->primeros(6), "\n";
echo $f->primeros(2), "\n";
