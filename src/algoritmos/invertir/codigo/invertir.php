<?php

// @mostrar
function invertir(array &$lista): void
{
    $izquierda = 0;
    $derecha = count($lista) - 1;
    while ($izquierda < $derecha) {
        [$lista[$izquierda], $lista[$derecha]] = [$lista[$derecha], $lista[$izquierda]];
        $izquierda++;
        $derecha--;
    }
}
// @fin

// Cada línea de la entrada trae una lista
while (($linea = fgets(STDIN)) !== false) {
    if (trim($linea) === '') continue;
    $lista = array_map('intval', preg_split('/\s+/', trim($linea)));
    invertir($lista);
    echo implode(' ', $lista), "\n";
}
