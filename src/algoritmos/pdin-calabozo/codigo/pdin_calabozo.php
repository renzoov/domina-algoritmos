<?php

// @mostrar
function vidaMinima(array $sala): int
{
    [$alto, $ancho] = [count($sala), count($sala[0])];
    $d = []; // $d[$f][$c]: la vida con la que hay que entrar ahí
    for ($f = $alto - 1; $f >= 0; $f--) { // desde el final hacia el principio
        for ($c = $ancho - 1; $c >= 0; $c--) {
            $sale = $f === $alto - 1 && $c === $ancho - 1
                ? 1 // al final basta con salir con 1
                : min($d[$f + 1][$c] ?? PHP_INT_MAX, $d[$f][$c + 1] ?? PHP_INT_MAX);
            $d[$f][$c] = max(1, $sale - $sala[$f][$c]); // nunca se puede entrar con menos de 1
        }
    }
    return $d[0][0];
}
// @fin

echo vidaMinima([[-1, -4, 2], [-3, -2, 5], [4, -6, -1]]), "\n";
