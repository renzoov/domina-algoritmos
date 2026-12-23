<?php

// @mostrar
class Ancestros
{
    private array $prof = [0];
    private array $arr; // $arr[k][v]: subir 2^k

    public function __construct(array $padres) // cada padre va antes que sus hijos
    {
        $n = count($padres);
        for ($v = 1; $v < $n; $v++) $this->prof[$v] = $this->prof[$padres[$v]] + 1;
        $u = array_map(fn($p) => max($p, 0), $padres);
        $this->arr = [$u];
        for ($w = 1; $w < $n; $w *= 2) {
            $u = array_map(fn($p) => $u[$p], $u);
            $this->arr[] = $u;
        }
    }

    public function sube(int $v, int $k): int
    {
        foreach ($this->arr as $j => $salto) {
            if ($k >> $j & 1) $v = $salto[$v]; // el bit j de k es 1
        }
        return $v;
    }

    public function comun(int $a, int $b): int
    {
        if ($this->prof[$a] < $this->prof[$b]) [$a, $b] = [$b, $a];
        $a = $this->sube($a, $this->prof[$a] - $this->prof[$b]); // 1. igualar
        if ($a === $b) return $a;
        foreach (array_reverse($this->arr) as $salto) { // 2. subir sin llegar a juntarse
            if ($salto[$a] !== $salto[$b]) [$a, $b] = [$salto[$a], $salto[$b]];
        }
        return $this->arr[0][$a]; // 3. el padre
    }
}
// @fin

$t = new Ancestros([-1, 0, 1, 2, 3, 4, 1, 6, 7]);
echo $t->comun(5, 8), "\n";
echo $t->comun(5, 3), "\n";
echo $t->sube(5, 3), "\n";
