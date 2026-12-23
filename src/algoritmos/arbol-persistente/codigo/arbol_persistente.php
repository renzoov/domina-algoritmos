<?php

// @mostrar
final readonly class Nodo // un nodo no se puede cambiar
{
    public function __construct(
        public int $valor,
        public ?Nodo $izq = null,
        public ?Nodo $der = null,
    ) {}
}

class Versiones
{
    private array $raices = [null]; // la versión 0, vacía
    public int $creados = 0;

    private function con(?Nodo $n, int $x): Nodo // un árbol nuevo que tiene $x
    {
        $this->creados++;
        if ($n === null) return new Nodo($x);
        if ($x < $n->valor) return new Nodo($n->valor, $this->con($n->izq, $x), $n->der);
        return new Nodo($n->valor, $n->izq, $this->con($n->der, $x));
    }

    public function inserta(int $x): void
    {
        $this->raices[] = $this->con(array_last($this->raices), $x);
    }

    public function esta(int $version, int $x): bool
    {
        $n = $this->raices[$version];
        while ($n && $n->valor !== $x) $n = $x < $n->valor ? $n->izq : $n->der;
        return $n !== null;
    }
}
// @fin

$v = new Versiones();
$v->inserta(4);
$v->inserta(2);
$v->inserta(6);
$v->inserta(8);
echo $v->esta(3, 8) ? 'si' : 'no', "\n";
echo $v->esta(4, 8) ? 'si' : 'no', "\n";
echo $v->creados, "\n";
