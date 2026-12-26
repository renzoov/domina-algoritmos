<?php

// @mostrar
function comparaciones(array $xs, bool $alAzar): int
{
    [$semilla, $cuenta] = [2026, 0];
    $pendientes = [[0, count($xs) - 1]]; // una pila en vez de recursión: aquí se haría muy honda
    while ($pendientes) {
        [$a, $b] = array_pop($pendientes);
        if ($a >= $b) continue;
        if ($alAzar) {
            $semilla = $semilla * 48271 % 2147483647;
            $j = $a + $semilla % ($b - $a + 1); // cualquiera del tramo, al final
            [$xs[$j], $xs[$b]] = [$xs[$b], $xs[$j]];
        }
        $corte = $a;
        for ($i = $a; $i < $b; $i++) {
            $cuenta++;
            if ($xs[$i] >= $xs[$b]) continue;
            [$xs[$i], $xs[$corte]] = [$xs[$corte], $xs[$i]];
            $corte++;
        }
        [$xs[$corte], $xs[$b]] = [$xs[$b], $xs[$corte]];
        array_push($pendientes, [$a, $corte - 1], [$corte + 1, $b]);
    }
    return $cuenta;
}
// @fin

$xs = range(0, 999);
echo comparaciones($xs, false), ' ', comparaciones($xs, true), "\n";
