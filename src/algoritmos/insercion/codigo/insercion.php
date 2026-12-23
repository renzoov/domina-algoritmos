<?php

// @mostrar
function ordenar(array &$lista): void
{
    for ($i = 1; $i < count($lista); $i++) {
        $valor = $lista[$i];
        $j = $i;
        while ($j > 0 && $lista[$j - 1] > $valor) {
            $lista[$j] = $lista[$j - 1]; // el mayor se corre
            $j--;
        }
        $lista[$j] = $valor;
    }
}
// @fin

$lista = [5, 2, 4, 1, 3];
ordenar($lista);
echo implode(' ', $lista), "\n";
