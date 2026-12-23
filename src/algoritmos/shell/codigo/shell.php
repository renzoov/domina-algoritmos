<?php

// @mostrar
function ordenar(array &$lista): void
{
    $n = count($lista);
    for ($salto = intdiv($n, 2); $salto > 0; $salto = intdiv($salto, 2)) {
        for ($i = $salto; $i < $n; $i++) {
            $valor = $lista[$i];
            $j = $i;
            while ($j >= $salto && $lista[$j - $salto] > $valor) {
                $lista[$j] = $lista[$j - $salto];
                $j -= $salto;
            }
            $lista[$j] = $valor;
        }
    }
}
// @fin

$lista = [8, 5, 3, 7, 1, 6, 2, 4];
ordenar($lista);
echo implode(' ', $lista), "\n";
