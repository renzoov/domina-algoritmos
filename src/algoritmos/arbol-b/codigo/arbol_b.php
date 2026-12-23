<?php

// @mostrar
class Nodo
{
    // $hijos está vacío si es una hoja
    public function __construct(public array $claves = [], public array $hijos = []) {}

    // La primera posición con una clave mayor o igual que $x
    public function posicion(int $x): int
    {
        $i = 0;
        while ($i < count($this->claves) && $this->claves[$i] < $x) $i++;
        return $i;
    }
}

class ArbolB
{
    private Nodo $raiz;

    public function __construct(private int $maximo)
    {
        $this->raiz = new Nodo();
    }

    public function insertarTodos(array $xs): void
    {
        foreach ($xs as $x) {
            $sube = $this->mete($this->raiz, $x);
            if ($sube) $this->raiz = new Nodo([$sube[0]], [$this->raiz, $sube[1]]); // un nivel más
        }
    }

    private function mete(Nodo $n, int $x): ?array
    {
        $i = $n->posicion($x);
        if (($n->claves[$i] ?? null) === $x) return null; // ya estaba
        if (!$n->hijos) array_splice($n->claves, $i, 0, [$x]);
        elseif ($sube = $this->mete($n->hijos[$i], $x)) { // un hijo se ha dividido
            array_splice($n->claves, $i, 0, [$sube[0]]);
            array_splice($n->hijos, $i + 1, 0, [$sube[1]]);
        }
        if (count($n->claves) <= $this->maximo) return null;
        $m = intdiv(count($n->claves), 2); // dividir: sube la del medio
        $clave = $n->claves[$m];
        $der = new Nodo(array_slice($n->claves, $m + 1), array_slice($n->hijos, $m + 1));
        $n->claves = array_slice($n->claves, 0, $m);
        $n->hijos = array_slice($n->hijos, 0, $m + 1);
        return [$clave, $der];
    }

    public function esta(int $x): bool
    {
        for ($n = $this->raiz; ; $n = $n->hijos[$i]) {
            $i = $n->posicion($x);
            if (($n->claves[$i] ?? null) === $x) return true;
            if (!$n->hijos) return false;
        }
    }

    public function niveles(): int
    {
        $c = 1;
        for ($n = $this->raiz; $n->hijos; $n = $n->hijos[0]) $c++;
        return $c;
    }
}
// @fin

$a = new ArbolB(3);
$a->insertarTodos([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
echo $a->niveles(), "\n";
echo $a->esta(7) ? 'si' : 'no', "\n";
echo $a->esta(11) ? 'si' : 'no', "\n";
