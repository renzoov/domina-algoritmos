<?php

// @mostrar
const BASE = 256;
const M = 1_000_003;

class Huellas
{
    private array $h = [0]; // $h[$i]: huella de las $i primeras letras
    private array $pot = [1];

    public function __construct(string $t)
    {
        for ($i = 0; $i < strlen($t); $i++) {
            $this->h[] = ($this->h[$i] * BASE + ord($t[$i])) % M;
            $this->pot[] = $this->pot[$i] * BASE % M;
        }
    }

    public function tramo(int $i, int $j): int // huella de las letras $i a $j - 1, sin mirarlas
    {
        return ($this->h[$j] + M - $this->h[$i] * $this->pot[$j - $i] % M) % M;
    }
}
// @fin

$x = new Huellas('banana');
echo $x->tramo(1, 4) === $x->tramo(3, 6) ? 'si' : 'no', "\n";
echo $x->tramo(0, 3) === $x->tramo(1, 4) ? 'si' : 'no', "\n";
