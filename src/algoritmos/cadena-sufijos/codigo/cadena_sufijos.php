<?php

// @mostrar
function arregloDeSufijos(string $t): array
{
    $s = range(0, strlen($t) - 1);
    usort($s, fn($a, $b) => strcmp(substr($t, $a), substr($t, $b))); // posiciones, ordenadas por su sufijo
    return $s;
}

function buscar(string $t, array $sufijos, string $patron): array
{
    $primero = function (int $minimo) use ($t, $sufijos, $patron): int { // búsqueda binaria
        $izq = 0;
        $der = count($sufijos);
        while ($izq < $der) {
            $m = intdiv($izq + $der, 2);
            $c = strcmp(substr($t, $sufijos[$m], strlen($patron)), $patron);
            if (($c <=> 0) >= $minimo) $der = $m;
            else $izq = $m + 1;
        }
        return $izq;
    };
    $desde = $primero(0); // el primero igual o mayor
    $donde = array_slice($sufijos, $desde, $primero(1) - $desde); // los del patrón están juntos
    sort($donde);
    return $donde;
}
// @fin

$t = 'banana';
$s = arregloDeSufijos($t);
echo implode(' ', $s), "\n";
echo implode(' ', buscar($t, $s, 'ana')), "\n";
