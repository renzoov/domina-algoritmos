<?php

// @mostrar
function factorial(int $n): int
{
    if ($n === 0) {
        return 1;
    }
    return $n * factorial($n - 1);
}
// @fin

// Cada línea de la entrada trae un número
while (($linea = fgets(STDIN)) !== false) {
    if (trim($linea) !== '') echo factorial((int) $linea), "\n";
}
