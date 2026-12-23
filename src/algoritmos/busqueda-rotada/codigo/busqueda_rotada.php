<?php

// @mostrar
function buscar(array $lista, int $x): int
{
    [$izq, $der] = [0, count($lista) - 1];
    while ($izq <= $der) {
        $medio = intdiv($izq + $der, 2);
        if ($lista[$medio] === $x) return $medio;
        if ($lista[$izq] <= $lista[$medio]) { // izquierda en orden
            if ($lista[$izq] <= $x && $x < $lista[$medio]) $der = $medio - 1;
            else $izq = $medio + 1;
        } else { // derecha en orden
            if ($lista[$medio] < $x && $x <= $lista[$der]) $izq = $medio + 1;
            else $der = $medio - 1;
        }
    }
    return -1;
}
// @fin

$lista = [30, 40, 50, 60, 5, 10, 20];
echo buscar($lista, 10), "\n", buscar($lista, 7), "\n";
