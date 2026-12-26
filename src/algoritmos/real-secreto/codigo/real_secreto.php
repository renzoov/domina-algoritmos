<?php

// @mostrar
function potencia(int $base, int $exp, int $p): int // $base^$exp, y el resto entre $p
{
    $sale = 1;
    while ($exp) {
        if ($exp % 2) $sale = $sale * $base % $p;
        $base = $base * $base % $p;
        $exp = intdiv($exp, 2);
    }
    return $sale;
}

[$p, $g] = [23, 5]; // públicos: los conoce todo el mundo
[$secretoAna, $secretoLuis] = [6, 15]; // no salen nunca de casa
[$enviaAna, $enviaLuis] = [potencia($g, $secretoAna, $p), potencia($g, $secretoLuis, $p)]; // esto sí se ve pasar
// @fin

echo "$enviaAna $enviaLuis\n";
echo potencia($enviaLuis, $secretoAna, $p), ' ', potencia($enviaAna, $secretoLuis, $p), "\n";
