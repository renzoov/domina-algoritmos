<?php

// @mostrar
function divisores(int $n): array
{
    $pequenos = $grandes = [];
    for ($d = 1; $d * $d <= $n; $d++) { // hasta la raíz
        if ($n % $d !== 0) continue;
        $pequenos[] = $d;
        if ($d * $d !== $n) $grandes[] = intdiv($n, $d); // la raíz, una sola vez
    }
    return [...$pequenos, ...array_reverse($grandes)];
}
// @fin

echo implode(' ', divisores(36)), "\n";
