<?php

// @mostrar
function ordenar(array &$lista, int $desde = 0, ?int $hasta = null): void
{
    $hasta ??= count($lista) - 1;
    if ($desde >= $hasta) return;
    $pivote = $lista[intdiv($desde + $hasta, 2)];
    [$a, $i, $b] = [$desde, $desde, $hasta];
    while ($i <= $b) {
        $x = $lista[$i];
        if ($x < $pivote) {
            $lista[$i++] = $lista[$a];
            $lista[$a++] = $x;
        } elseif ($x > $pivote) {
            $lista[$i] = $lista[$b]; // i no avanza: falta mirarlo
            $lista[$b--] = $x;
        } else $i++;
    }
    ordenar($lista, $desde, $a - 1);
    ordenar($lista, $b + 1, $hasta); // los iguales no se tocan
}
// @fin

$lista = [4, 1, 4, 7, 4, 2, 6];
ordenar($lista);
echo implode(' ', $lista), "\n";
