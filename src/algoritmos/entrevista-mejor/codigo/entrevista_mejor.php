<?php

// @mostrar
function seguidos(array $xs): int
{
    $hay = array_flip($xs); // los números, como llaves. Mirar si está: O(1)
    $mejor = 0;
    foreach ($hay as $x => $_) {
        if (isset($hay[$x - 1])) continue; // no es un comienzo: ya se contará desde antes
        $largo = 1;
        while (isset($hay[$x + $largo])) $largo++;
        $mejor = max($mejor, $largo);
    }
    return $mejor;
}
// @fin

echo seguidos([8, 3, 20, 5, 4, 6]), "\n";
