<?php

// @mostrar
function baraja(array $xs, int $semilla): array // en tu código: shuffle
{
    for ($i = count($xs) - 1; $i > 0; $i--) { // del final al principio
        $semilla = $semilla * 48271 % 2147483647; // el siguiente número
        $j = $semilla % ($i + 1); // un puesto de 0 a $i
        [$xs[$i], $xs[$j]] = [$xs[$j], $xs[$i]];
    }
    return $xs;
}
// @fin

$xs = [1, 2, 3, 4, 5, 6];
echo implode(' ', baraja($xs, 2026)), "\n";
