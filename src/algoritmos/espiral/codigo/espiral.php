<?php

// @mostrar
function espiral(array $matriz): array
{
    $resultado = [];
    $arriba = 0;
    $abajo = count($matriz) - 1;
    $izquierda = 0;
    $derecha = count($matriz[0]) - 1;
    while ($arriba <= $abajo && $izquierda <= $derecha) {
        for ($c = $izquierda; $c <= $derecha; $c++) $resultado[] = $matriz[$arriba][$c];
        $arriba++;
        for ($f = $arriba; $f <= $abajo; $f++) $resultado[] = $matriz[$f][$derecha];
        $derecha--;
        if ($arriba <= $abajo) {
            for ($c = $derecha; $c >= $izquierda; $c--) $resultado[] = $matriz[$abajo][$c];
            $abajo--;
        }
        if ($izquierda <= $derecha) {
            for ($f = $abajo; $f >= $arriba; $f--) $resultado[] = $matriz[$f][$izquierda];
            $izquierda++;
        }
    }
    return $resultado;
}
// @fin

// Cada línea trae las filas, las columnas y los números de la matriz
while (($linea = fgets(STDIN)) !== false) {
    $numeros = array_map('intval', preg_split('/\s+/', trim($linea)));
    echo implode(' ', espiral(array_chunk(array_slice($numeros, 2), $numeros[1]))), "\n";
}
