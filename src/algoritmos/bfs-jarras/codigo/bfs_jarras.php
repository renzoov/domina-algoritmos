<?php

// @mostrar
function jarras(int $ca, int $cb, int $meta): int // ca y cb: lo que cabe en cada una
{
    $dist = ['0,0' => 0]; // el estado, como texto
    $cola = new SplQueue();
    $cola->enqueue([0, 0]);
    while (!$cola->isEmpty()) {
        [$a, $b] = $cola->dequeue();
        $d = $dist["$a,$b"];
        if ($a === $meta || $b === $meta) return $d;
        [$x, $y] = [min($a, $cb - $b), min($b, $ca - $a)]; // lo que se puede pasar
        foreach ([[$ca, $b], [$a, $cb], [0, $b], [$a, 0], [$a - $x, $b + $x], [$a + $y, $b - $y]] as $s) {
            $clave = implode(',', $s);
            if (!isset($dist[$clave])) {
                $dist[$clave] = $d + 1;
                $cola->enqueue($s);
            }
        }
    }
    return -1;
}
// @fin

echo jarras(3, 5, 4), "\n";
echo jarras(2, 4, 3), "\n";
