<?php

// @mostrar
function extremo(array $lista, int $x, bool $haciaIzquierda): int
{
    [$izq, $der, $respuesta] = [0, count($lista) - 1, -1];
    while ($izq <= $der) {
        $medio = intdiv($izq + $der, 2);
        if ($lista[$medio] === $x) {
            $respuesta = $medio; // se anota y se sigue
            if ($haciaIzquierda) $der = $medio - 1;
            else $izq = $medio + 1;
        } elseif ($lista[$medio] < $x) $izq = $medio + 1;
        else $der = $medio - 1;
    }
    return $respuesta;
}
// @fin

$lista = [1, 3, 3, 3, 3, 5, 8, 9];
echo extremo($lista, 3, true), "\n", extremo($lista, 3, false), "\n";
