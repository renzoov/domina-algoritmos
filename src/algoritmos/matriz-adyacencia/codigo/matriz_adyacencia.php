<?php

// @mostrar
class Matriz
{
    private array $m; // una fila por nodo

    public function __construct(int $n)
    {
        $this->m = array_fill(0, $n, array_fill(0, $n, false));
    }

    public function une(int $a, int $b): void
    {
        $this->m[$a][$b] = $this->m[$b][$a] = true; // en los dos sentidos
    }

    public function hay(int $a, int $b): bool
    {
        return $this->m[$a][$b];
    }

    public function grado(int $a): int
    {
        return count(array_filter($this->m[$a])); // hay que mirar la fila entera
    }
}
// @fin

$g = new Matriz(5);
$g->une(0, 1);
$g->une(0, 2);
$g->une(1, 2);
$g->une(1, 3);
$g->une(3, 4);
echo $g->hay(1, 3) ? 'si' : 'no', "\n";
echo $g->hay(1, 4) ? 'si' : 'no', "\n";
echo $g->grado(1), "\n";
