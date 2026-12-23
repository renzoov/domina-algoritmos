<?php

// @mostrar
class ArbolSuma
{
    private int $n;
    private array $t;

    public function __construct(array $xs)
    {
        $this->n = count($xs);
        $this->t = array_fill(0, 4 * $this->n, 0);
        $this->construye($xs, 1, 0, $this->n - 1);
    }

    private function construye(array $xs, int $i, int $x, int $y): void // el nodo i resume de x a y
    {
        if ($x === $y) {
            $this->t[$i] = $xs[$x];
            return;
        }
        $m = intdiv($x + $y, 2);
        $this->construye($xs, 2 * $i, $x, $m);
        $this->construye($xs, 2 * $i + 1, $m + 1, $y);
        $this->t[$i] = $this->t[2 * $i] + $this->t[2 * $i + 1];
    }

    public function suma(int $a, int $b): int
    {
        return $this->pide($a, $b, 1, 0, $this->n - 1);
    }

    private function pide(int $a, int $b, int $i, int $x, int $y): int
    {
        if ($y < $a || $b < $x) return 0; // fuera del todo
        if ($a <= $x && $y <= $b) return $this->t[$i]; // dentro del todo
        $m = intdiv($x + $y, 2); // a medias: bajar
        return $this->pide($a, $b, 2 * $i, $x, $m) + $this->pide($a, $b, 2 * $i + 1, $m + 1, $y);
    }

    public function cambia(int $p, int $v): void
    {
        $this->pon($p, $v, 1, 0, $this->n - 1);
    }

    private function pon(int $p, int $v, int $i, int $x, int $y): void
    {
        if ($x === $y) {
            $this->t[$i] = $v;
            return;
        }
        $m = intdiv($x + $y, 2);
        if ($p <= $m) $this->pon($p, $v, 2 * $i, $x, $m);
        else $this->pon($p, $v, 2 * $i + 1, $m + 1, $y);
        $this->t[$i] = $this->t[2 * $i] + $this->t[2 * $i + 1]; // rehacer al volver
    }
}
// @fin

$t = new ArbolSuma([3, 1, 4, 1, 5, 9, 2, 6]);
echo $t->suma(2, 6), "\n";
$t->cambia(4, 0);
echo $t->suma(2, 6), "\n";
