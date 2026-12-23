<?php

// @mostrar
function donde(array $lista, int $x): int
{
    [$izq, $der] = [0, count($lista) - 1];
    while ($izq <= $der) {
        $medio = intdiv($izq + $der, 2);
        if ($lista[$medio] < $x) $izq = $medio + 1;
        else $der = $medio - 1;
    }
    return $izq; // el primero que no es menor que x
}

function insertar(array &$lista, int $x): void
{
    array_splice($lista, donde($lista, $x), 0, [$x]);
}
// @fin

$lista = [2, 5, 8, 12];
echo donde($lista, 6), "\n";
foreach ([6, 20] as $x) insertar($lista, $x);
echo implode(' ', $lista), "\n";
