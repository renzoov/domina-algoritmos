<?php

// @mostrar
const NIVELES = 16;

class Nodo
{
    public array $sig; // el siguiente en cada nivel

    public function __construct(public int $valor, int $alto)
    {
        $this->sig = array_fill(0, $alto, null);
    }
}

class SkipList
{
    private Nodo $cabeza;

    public function __construct()
    {
        $this->cabeza = new Nodo(0, NIVELES);
    }

    private function anteriores(int $x): array // el último menor que $x, por nivel
    {
        $n = $this->cabeza;
        $ant = [];
        for ($k = NIVELES - 1; $k >= 0; $k--) {
            while ($n->sig[$k] !== null && $n->sig[$k]->valor < $x) $n = $n->sig[$k];
            $ant[$k] = $n; // y se baja un nivel
        }
        return $ant;
    }

    public function insertar(int $x): void
    {
        $ant = $this->anteriores($x);
        $alto = 1;
        while ($alto < NIVELES && random_int(0, 1) === 0) $alto++; // una moneda
        $nuevo = new Nodo($x, $alto);
        for ($k = 0; $k < $alto; $k++) {
            $nuevo->sig[$k] = $ant[$k]->sig[$k];
            $ant[$k]->sig[$k] = $nuevo;
        }
    }

    public function esta(int $x): bool
    {
        return $this->anteriores($x)[0]->sig[0]?->valor === $x;
    }

    public function valores(): array // el nivel 0 los tiene todos
    {
        $r = [];
        for ($n = $this->cabeza->sig[0]; $n; $n = $n->sig[0]) $r[] = $n->valor;
        return $r;
    }
}
// @fin

$s = new SkipList();
$s->insertar(19);
$s->insertar(3);
$s->insertar(26);
$s->insertar(7);
$s->insertar(12);
echo $s->esta(19) ? 'si' : 'no', "\n";
echo $s->esta(20) ? 'si' : 'no', "\n";
echo implode(' ', $s->valores()), "\n";
