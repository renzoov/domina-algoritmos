<?php

// @mostrar
function mcd(int $a, int $b): int
{
    while ($b !== 0) {
        [$a, $b] = [$b, $a % $b];
    }
    return $a;
}
// @fin

// Cada línea de la entrada trae dos números
while (($linea = fgets(STDIN)) !== false) {
    if (trim($linea) === '') continue;
    [$a, $b] = array_map('intval', preg_split('/\s+/', trim($linea)));
    echo mcd($a, $b), "\n";
}
