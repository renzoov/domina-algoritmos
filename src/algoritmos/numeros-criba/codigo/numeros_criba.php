<?php

// @mostrar
function criba(int $n): array
{
    $tachado = array_fill(0, $n + 1, false);
    $primos = [];
    for ($p = 2; $p <= $n; $p++) {
        if ($tachado[$p]) continue;
        $primos[] = $p;
        for ($m = $p * $p; $m <= $n; $m += $p) $tachado[$m] = true; // lo de antes ya está tachado
    }
    return $primos;
}
// @fin

echo implode(' ', criba(50)), "\n";
