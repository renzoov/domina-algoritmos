<?php

// @mostrar
function mcd(int $a, int $b): int // ya hecho, con la extensión gmp: gmp_gcd
{
    while ($b !== 0) [$a, $b] = [$b, $a % $b]; // el divisor y el resto
    return $a;
}

function mcm(int $a, int $b): int
{
    return intdiv($a, mcd($a, $b)) * $b; // dividir antes, para que no crezca
}
// @fin

echo mcd(48, 18), "\n";
echo mcm(48, 18), "\n";
