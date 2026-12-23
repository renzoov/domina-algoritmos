<?php

// @mostrar
class ColaIndexada
{
    private array $m = []; // montículo de tareas
    private array $pos;    // dónde está cada una
    private array $pri;

    public function __construct(int $n) // tareas de la 0 a la n - 1
    {
        $this->pos = array_fill(0, $n, -1);
        $this->pri = array_fill(0, $n, 0);
    }

    public function pon(int $t, int $p): void // añade, o cambia si ya estaba
    {
        $this->pri[$t] = $p;
        if ($this->pos[$t] === -1) {
            $this->pos[$t] = count($this->m);
            $this->m[] = $t;
        }
        $this->sube($this->pos[$t]); // solo una de las dos hará algo
        $this->baja($this->pos[$t]);
    }

    public function saca(): int
    {
        $t = $this->m[0];
        $this->cambia(0, count($this->m) - 1);
        array_pop($this->m);
        $this->pos[$t] = -1;
        $this->baja(0);
        return $t;
    }

    private function cambia(int $i, int $j): void // el único sitio que toca pos
    {
        [$this->m[$i], $this->m[$j]] = [$this->m[$j], $this->m[$i]];
        $this->pos[$this->m[$i]] = $i;
        $this->pos[$this->m[$j]] = $j;
    }

    private function menor(int $i, int $j): bool
    {
        return $this->pri[$this->m[$i]] < $this->pri[$this->m[$j]];
    }

    private function sube(int $i): void
    {
        while ($i > 0 && $this->menor($i, $p = intdiv($i - 1, 2))) {
            $this->cambia($i, $p);
            $i = $p;
        }
    }

    private function baja(int $i): void
    {
        for ($n = count($this->m); ($h = 2 * $i + 1) < $n; $i = $h) {
            if ($h + 1 < $n && $this->menor($h + 1, $h)) $h++;
            if (!$this->menor($h, $i)) return;
            $this->cambia($i, $h);
        }
    }
}
// @fin

$q = new ColaIndexada(3);
$q->pon(0, 50);
$q->pon(1, 20);
$q->pon(2, 30);
$q->pon(0, 10);
echo $q->saca(), "\n";
echo $q->saca(), "\n";
echo $q->saca(), "\n";
