<?php

// @mostrar
function porVector(array $m, array $v): array // solo n × n pasos
{
    return array_map(fn($fila) => array_sum(array_map(fn($a, $x) => $a * $x, $fila, $v)), $m);
}

function pareceBien(array $a, array $b, array $c, int $pruebas = 20): bool // ¿$a × $b = $c?
{
    $semilla = 2026;
    while ($pruebas-- > 0) {
        $r = [];
        foreach ($c as $_) {
            $semilla = $semilla * 48271 % 2147483647;
            $r[] = intdiv($semilla, 1000) % 2; // un 0 o un 1 al azar
        }
        if (porVector($a, porVector($b, $r)) !== porVector($c, $r)) return false; // seguro que está mal
    }
    return true; // casi seguro que está bien
}
// @fin

[$a, $b] = [[[1, 2, 0], [3, 1, 4], [0, 5, 2]], [[2, 1, 3], [0, 4, 1], [1, 2, 2]]];
[$bien, $mal] = [[[2, 9, 5], [10, 15, 18], [2, 24, 9]], [[2, 9, 5], [10, 15, 18], [2, 24, 8]]];
echo pareceBien($a, $b, $bien) ? 'si' : 'no', ' ', pareceBien($a, $b, $mal) ? 'si' : 'no', "\n";
