<?php

// @mostrar
class Bolsa
{
    private array $xs = []; // los elementos, sin huecos
    private array $donde = []; // elemento -> su posición en $xs

    public function meter(int $x): bool
    {
        if (isset($this->donde[$x])) return false;
        $this->donde[$x] = count($this->xs);
        $this->xs[] = $x;
        return true;
    }

    public function sacar(int $x): bool
    {
        if (!isset($this->donde[$x])) return false;
        $i = $this->donde[$x];
        unset($this->donde[$x]);
        $ultimo = array_pop($this->xs); // quitar el último es barato
        if ($ultimo !== $x) {
            $this->xs[$i] = $ultimo; // y tapa el hueco
            $this->donde[$ultimo] = $i;
        }
        return true;
    }

    public function alAzar(): int
    {
        return $this->xs[random_int(0, count($this->xs) - 1)];
    }
}
// @fin

$b = new Bolsa();
$di = fn($v) => $v ? 'si' : 'no';
echo implode(' ', array_map(fn($x) => $di($b->meter($x)), [5, 7, 5])), "\n";
echo $di($b->sacar(5)), ' ', $b->alAzar(), "\n";
