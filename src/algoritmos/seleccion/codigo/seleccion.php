<?php

// @mostrar
function ordenar(array &$lista): void
{
    $n = count($lista);
    for ($i = 0; $i < $n - 1; $i++) {
        $menor = $i;
        for ($j = $i + 1; $j < $n; $j++) {
            if ($lista[$j] < $lista[$menor]) $menor = $j; // se guarda la posición
        }
        [$lista[$i], $lista[$menor]] = [$lista[$menor], $lista[$i]];
    }
}
// @fin

$lista = [5, 2, 4, 1, 3];
ordenar($lista);
echo implode(' ', $lista), "\n";
