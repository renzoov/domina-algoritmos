<?php

// @mostrar
function esPotencia(int $x): bool
{
    return $x > 0 && ($x & ($x - 1)) === 0; // un solo 1
}

function siguiente(int $x): int // la menor potencia de dos que llega a $x
{
    $p = 1;
    while ($p < $x) $p <<= 1; // el doble
    return $p;
}
// @fin

echo esPotencia(64) ? 'si' : 'no', "\n";
echo esPotencia(40) ? 'si' : 'no', "\n";
echo siguiente(40), "\n";
