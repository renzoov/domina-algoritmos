<?php

// @mostrar
class Distancias
{
    private array $d;

    public function __construct(int $n, array $aristas)
    {
        $d = array_fill(0, $n, array_fill(0, $n, INF));
        for ($i = 0; $i < $n; $i++) $d[$i][$i] = 0;
        foreach ($aristas as [$a, $b, $peso]) $d[$a][$b] = min($d[$a][$b], $peso);
        for ($k = 0; $k < $n; $k++) { // ahora también se puede pasar por k
            for ($i = 0; $i < $n; $i++) {
                for ($j = 0; $j < $n; $j++) {
                    $d[$i][$j] = min($d[$i][$j], $d[$i][$k] + $d[$k][$j]);
                }
            }
        }
        $this->d = $d;
    }

    public function entre(int $a, int $b): int|float
    {
        return $this->d[$a][$b];
    }
}
// @fin

$a = [[0, 1, 3], [1, 2, 2], [2, 3, 1], [0, 2, 8], [3, 0, 4]];
$t = new Distancias(4, $a);
echo $t->entre(0, 3), "\n";
echo $t->entre(2, 1), "\n";
