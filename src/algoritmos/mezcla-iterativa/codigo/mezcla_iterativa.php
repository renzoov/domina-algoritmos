<?php

// @mostrar
function ordenar(array $lista): array
{
    $n = count($lista);
    [$origen, $destino] = [$lista, $lista];
    for ($tam = 1; $tam < $n; $tam *= 2) {
        for ($desde = 0; $desde < $n; $desde += 2 * $tam) {
            [$medio, $fin] = [min($desde + $tam, $n), min($desde + 2 * $tam, $n)];
            [$i, $j] = [$desde, $medio];
            for ($k = $desde; $k < $fin; $k++) {
                if ($j === $fin || ($i < $medio && $origen[$i] <= $origen[$j])) $destino[$k] = $origen[$i++];
                else $destino[$k] = $origen[$j++];
            }
        }
        [$origen, $destino] = [$destino, $origen]; // cambian de papel
    }
    return $origen;
}
// @fin

$lista = [6, 3, 8, 1, 7];
$lista = ordenar($lista);
echo implode(' ', $lista), "\n";
