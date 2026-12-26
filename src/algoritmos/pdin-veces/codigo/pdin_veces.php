<?php

// @mostrar
function formas(string $a, string $b): int
{
    [$n, $m] = [strlen($a), strlen($b)];
    $t = array_fill(0, $n + 1, [1, ...array_fill(0, $m, 0)]); // el texto vacío: 1 forma, tachándolo todo
    for ($f = 1; $f <= $n; $f++) {
        for ($c = 1; $c <= $m; $c++) {
            $t[$f][$c] = $t[$f - 1][$c]; // se tacha la última letra de $a
            if ($a[$f - 1] === $b[$c - 1]) $t[$f][$c] += $t[$f - 1][$c - 1]; // o se usa
        }
    }
    return $t[$n][$m];
}
// @fin

echo formas('casasa', 'casa'), "\n";
