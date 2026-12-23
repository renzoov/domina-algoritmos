<?php

// @mostrar
function subida(array $xs): int
{
    $d = []; // $d[$i]: la más larga que acaba justo en $i
    foreach ($xs as $i => $x) {
        $d[$i] = 1;
        for ($j = 0; $j < $i; $j++) if ($xs[$j] < $x) $d[$i] = max($d[$i], $d[$j] + 1);
    }
    return $d ? max($d) : 0;
}

function subidaRapida(array $xs): int
{
    $finales = []; // $finales[$k]: el menor final de una subida de k + 1
    foreach ($xs as $x) {
        [$a, $b] = [0, count($finales)]; // búsqueda binaria del primero que no es menor que $x
        while ($a < $b) {
            $m = intdiv($a + $b, 2);
            if ($finales[$m] < $x) $a = $m + 1;
            else $b = $m;
        }
        $finales[$a] = $x; // sustituye, o añade si va al final
    }
    return count($finales);
}
// @fin

$xs = [3, 1, 4, 1, 5, 9, 2, 6];
echo subida($xs), "\n";
echo subidaRapida($xs), "\n";
