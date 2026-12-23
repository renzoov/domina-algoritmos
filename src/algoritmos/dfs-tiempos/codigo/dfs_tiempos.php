<?php

// @mostrar
class Tiempos
{
    private array $entra = [];
    private array $sale = [];
    private int $reloj = 0;

    public function __construct(array $red)
    {
        $this->baja($red, 0);
    }

    private function baja(array $red, int $nodo): void
    {
        $this->entra[$nodo] = ++$this->reloj; // al llegar
        foreach ($red[$nodo] as $v) {
            if (!isset($this->entra[$v])) $this->baja($red, $v);
        }
        $this->sale[$nodo] = ++$this->reloj; // al irse
    }

    public function dentro(int $a, int $b): bool // ¿b cuelga de a?
    {
        return $this->entra[$a] < $this->entra[$b] && $this->sale[$b] < $this->sale[$a];
    }
}
// @fin

$g = [[1, 2], [3, 4], [5], [], [], []];
$t = new Tiempos($g);
echo $t->dentro(1, 4) ? 'si' : 'no', "\n";
echo $t->dentro(2, 4) ? 'si' : 'no', "\n";
echo $t->dentro(0, 5) ? 'si' : 'no', "\n";
