<?php

// @mostrar
class ArbolPerezoso
{
    private int $n;
    private array $t;    // sumas, ya al día
    private array $pend; // lo que falta pasar a los hijos

    public function __construct(array $xs)
    {
        $this->n = count($xs);
        $this->t = $this->pend = array_fill(0, 4 * $this->n, 0);
        foreach ($xs as $p => $v) $this->agrega($p, $p, $v);
    }

    private function aplica(int $i, int $largo, int $d): void
    {
        $this->t[$i] += $d * $largo;
        $this->pend[$i] += $d;
    }

    private function baja(int $i, int $x, int $m, int $y): void // repartir lo pendiente
    {
        $this->aplica(2 * $i, $m - $x + 1, $this->pend[$i]);
        $this->aplica(2 * $i + 1, $y - $m, $this->pend[$i]);
        $this->pend[$i] = 0;
    }

    public function agrega(int $a, int $b, int $d): void
    {
        $this->pon($a, $b, $d, 1, 0, $this->n - 1);
    }

    private function pon(int $a, int $b, int $d, int $i, int $x, int $y): void
    {
        if ($y < $a || $b < $x) return;
        if ($a <= $x && $y <= $b) { // dentro del todo: apuntar y parar
            $this->aplica($i, $y - $x + 1, $d);
            return;
        }
        $m = intdiv($x + $y, 2);
        $this->baja($i, $x, $m, $y);
        $this->pon($a, $b, $d, 2 * $i, $x, $m);
        $this->pon($a, $b, $d, 2 * $i + 1, $m + 1, $y);
        $this->t[$i] = $this->t[2 * $i] + $this->t[2 * $i + 1];
    }

    public function suma(int $a, int $b): int
    {
        return $this->pide($a, $b, 1, 0, $this->n - 1);
    }

    private function pide(int $a, int $b, int $i, int $x, int $y): int
    {
        if ($y < $a || $b < $x) return 0;
        if ($a <= $x && $y <= $b) return $this->t[$i];
        $m = intdiv($x + $y, 2);
        $this->baja($i, $x, $m, $y); // antes de mirar a los hijos
        return $this->pide($a, $b, 2 * $i, $x, $m) + $this->pide($a, $b, 2 * $i + 1, $m + 1, $y);
    }
}
// @fin

$t = new ArbolPerezoso([3, 1, 4, 1, 5, 9, 2, 6]);
$t->agrega(0, 3, 10);
echo $t->suma(2, 5), "\n";
$t->agrega(2, 7, 1);
echo $t->suma(0, 7), "\n";
