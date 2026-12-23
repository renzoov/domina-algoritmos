<?php

// @mostrar
const M = 1_000_000_007;

class Combinaciones
{
    private array $fact = [1];
    private array $inv;

    public function __construct(int $n)
    {
        for ($i = 1; $i <= $n; $i++) $this->fact[$i] = $this->fact[$i - 1] * $i % M;
        [$r, $b] = [1, $this->fact[$n]];
        for ($e = M - 2; $e > 0; $e >>= 1, $b = $b * $b % M) {
            if ($e & 1) $r = $r * $b % M; // un solo inverso con potencia
        }
        $this->inv = array_fill(0, $n + 1, $r);
        for ($i = $n; $i > 0; $i--) $this->inv[$i - 1] = $this->inv[$i] * $i % M; // los demás, hacia atrás
    }

    public function cuantas(int $n, int $k): int
    {
        if ($k < 0 || $k > $n) return 0;
        return $this->fact[$n] * $this->inv[$k] % M * $this->inv[$n - $k] % M;
    }
}
// @fin

$tabla = new Combinaciones(1000);
echo $tabla->cuantas(5, 2), "\n";
echo $tabla->cuantas(1000, 500), "\n";
