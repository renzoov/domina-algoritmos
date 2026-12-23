<?php

// @mostrar
function insertar(array &$lista, int $cantidad, int $posicion, int $valor): void
{
    for ($i = $cantidad; $i > $posicion; $i--) {
        $lista[$i] = $lista[$i - 1];
    }
    $lista[$posicion] = $valor;
}

function borrar(array &$lista, int $cantidad, int $posicion): void
{
    for ($i = $posicion; $i < $cantidad - 1; $i++) {
        $lista[$i] = $lista[$i + 1];
    }
}
// @fin

// Cada línea trae «insertar posición valor lista» o «borrar posición lista»
while (($linea = fgets(STDIN)) !== false) {
    $campos = preg_split('/\s+/', trim($linea));
    $numeros = array_map('intval', array_slice($campos, 1));
    if ($campos[0] === 'insertar') {
        $lista = array_slice($numeros, 2);
        $cantidad = count($lista);
        $lista[] = 0;
        insertar($lista, $cantidad, $numeros[0], $numeros[1]);
    } else {
        $lista = array_slice($numeros, 1);
        borrar($lista, count($lista), $numeros[0]);
        array_pop($lista);
    }
    echo implode(' ', $lista), "\n";
}
