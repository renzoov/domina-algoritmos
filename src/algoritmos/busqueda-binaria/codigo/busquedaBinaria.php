<?php

// @mostrar
function busquedaBinaria(array $lista, int $objetivo): int
{
    [$izquierda, $derecha] = [0, count($lista) - 1]; // @paso inicio
    while ($izquierda <= $derecha) {
        $medio = intdiv($izquierda + $derecha, 2); // @paso medio
        if ($lista[$medio] === $objetivo) { // @paso comparar
            return $medio; // @paso encontrado
        }
        if ($lista[$medio] < $objetivo) {
            $izquierda = $medio + 1; // @paso subir
        } else {
            $derecha = $medio - 1; // @paso bajar
        }
    }
    return -1; // @paso noesta
}
// @fin

// Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
while (($linea = fgets(STDIN)) !== false) {
    if (trim($linea) === '') continue;
    $numeros = array_map('intval', preg_split('/\s+/', trim($linea)));
    echo busquedaBinaria(array_slice($numeros, 1), $numeros[0]), "\n";
}
