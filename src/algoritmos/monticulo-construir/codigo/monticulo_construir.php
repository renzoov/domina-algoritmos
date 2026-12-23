<?php

// @mostrar
function construir(array &$xs): void
{
    // Las hojas ya cumplen: se empieza por el último padre
    for ($i = intdiv(count($xs), 2) - 1; $i >= 0; $i--) hundir($xs, $i);
}

function hundir(array &$xs, int $i): void
{
    $n = count($xs);
    while (2 * $i + 1 < $n) {
        $h = 2 * $i + 1;
        if ($h + 1 < $n && $xs[$h + 1] < $xs[$h]) $h++;
        if ($xs[$i] <= $xs[$h]) break;
        [$xs[$i], $xs[$h]] = [$xs[$h], $xs[$i]];
        $i = $h;
    }
}
// @fin

$xs = [9, 7, 5, 3, 8, 2, 1];
construir($xs);
echo implode(' ', $xs), "\n";
