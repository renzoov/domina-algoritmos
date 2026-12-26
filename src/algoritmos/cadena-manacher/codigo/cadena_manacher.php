<?php

// @mostrar
function palindromoMasLargo(string $texto): string
{
    $t = '|' . implode('|', str_split($texto)) . '|'; // con separadores, todos tienen una letra en el centro
    $n = strlen($t);
    $r = array_fill(0, $n, 0); // $r[$i]: cuánto crece desde $i hacia cada lado
    $centro = $der = $m = 0; // $centro y $der: el palíndromo que llega más a la derecha
    for ($i = 0; $i < $n; $i++) {
        if ($i < $der) $r[$i] = min($der - $i, $r[2 * $centro - $i]); // lo que dice su espejo
        while ($i - $r[$i] > 0 && $i + $r[$i] + 1 < $n && $t[$i - $r[$i] - 1] === $t[$i + $r[$i] + 1]) $r[$i]++;
        if ($i + $r[$i] > $der) [$centro, $der] = [$i, $i + $r[$i]];
        if ($r[$i] > $r[$m]) $m = $i; // el mejor hasta ahora
    }
    return substr($texto, intdiv($m - $r[$m], 2), $r[$m]);
}
// @fin

echo palindromoMasLargo('bananas'), "\n";
echo palindromoMasLargo('xnoonz'), "\n";
