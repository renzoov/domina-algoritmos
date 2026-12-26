<?php

// @mostrar
function diff(array $a, array $b): array
{
    [$n, $m] = [count($a), count($b)];
    // $largo[$i][$j]: cuántas líneas comunes hay, en orden, desde $a[$i] y $b[$j]
    $largo = array_fill(0, $n + 1, array_fill(0, $m + 1, 0));
    for ($i = $n - 1; $i >= 0; $i--)
        for ($j = $m - 1; $j >= 0; $j--)
            $largo[$i][$j] = $a[$i] === $b[$j] ? 1 + $largo[$i + 1][$j + 1] : max($largo[$i + 1][$j], $largo[$i][$j + 1]);
    [$i, $j, $sale] = [0, 0, []];
    while ($i < $n || $j < $m) {
        if ($i < $n && $j < $m && $a[$i] === $b[$j]) {
            $sale[] = '= ' . $a[$i++];
            $j++;
        } elseif ($j === $m || $i < $n && $largo[$i + 1][$j] >= $largo[$i][$j + 1]) {
            $sale[] = '- ' . $a[$i++]; // quitarla no pierde nada común
        } else $sale[] = '+ ' . $b[$j++];
    }
    return $sale;
}
// @fin

echo implode("\n", diff(explode(' ', 'pan leche huevos cafe'), explode(' ', 'pan huevos te cafe'))), "\n";
