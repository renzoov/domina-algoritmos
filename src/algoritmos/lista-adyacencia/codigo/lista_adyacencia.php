<?php

// @mostrar
class Red
{
    private array $v; // una lista por nodo

    public function __construct(int $n)
    {
        $this->v = array_fill(0, $n, []);
    }

    public function une(int $a, int $b): void
    {
        $this->v[$a][] = $b; // en los dos sentidos
        $this->v[$b][] = $a;
    }

    public function vecinos(int $a): array
    {
        return $this->v[$a]; // ya están juntos
    }
}
// @fin

$g = new Red(5);
$g->une(0, 1);
$g->une(0, 2);
$g->une(1, 2);
$g->une(1, 3);
$g->une(3, 4);
echo implode(' ', $g->vecinos(1)), "\n";
echo implode(' ', $g->vecinos(4)), "\n";
