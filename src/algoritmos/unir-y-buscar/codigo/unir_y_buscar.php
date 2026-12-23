<?php

// @mostrar
class Conjuntos
{
    private array $padre;

    public function __construct(int $n)
    {
        $this->padre = range(0, $n - 1); // cada uno, solo en su grupo
    }

    public function raiz(int $x): int
    {
        while ($this->padre[$x] !== $x) $x = $this->padre[$x]; // la raíz es su propio padre
        return $x;
    }

    public function une(int $a, int $b): void
    {
        $this->padre[$this->raiz($a)] = $this->raiz($b);
    }

    public function juntos(int $a, int $b): bool
    {
        return $this->raiz($a) === $this->raiz($b);
    }
}
// @fin

$c = new Conjuntos(6);
$c->une(0, 1);
$c->une(2, 3);
$c->une(1, 3);
echo $c->juntos(0, 2) ? 'si' : 'no', "\n";
echo $c->juntos(0, 5) ? 'si' : 'no', "\n";
