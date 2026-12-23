<?php

// @mostrar
function enOrden(array $lista): array
{
    sort($lista); // aquí $lista ya es una copia: se pasó por valor
    return $lista;
}
// @fin

$lista = [5, 10, 1, 9];
echo implode(' ', enOrden($lista)), "\n", implode(' ', $lista), "\n";
