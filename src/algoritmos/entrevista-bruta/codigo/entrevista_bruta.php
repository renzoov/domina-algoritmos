<?php

// @mostrar
function seguidos(array $xs): int
{
    $mejor = 0;
    foreach ($xs as $x) { // cada número puede ser el comienzo
        $largo = 1;
        while (in_array($x + $largo, $xs)) $largo++; // ¡esto recorre la lista entera!
        $mejor = max($mejor, $largo);
    }
    return $mejor;
}
// @fin

echo seguidos([8, 3, 20, 5, 4, 6]), "\n";
