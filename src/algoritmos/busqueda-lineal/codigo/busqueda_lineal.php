<?php

// @mostrar
function buscar(array $lista, int $buscado): int
{
    for ($i = 0; $i < count($lista); $i++) {
        if ($lista[$i] === $buscado) return $i;
    }
    return -1;
}
// @fin

$numeros = [7, 3, 8, 9, 2, 5];
echo buscar($numeros, 9), "\n", buscar($numeros, 6), "\n";
