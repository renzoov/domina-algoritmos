<?php

// @mostrar
function casilla(string $texto, int $casillas): int
{
    $h = 0;
    for ($i = 0; $i < strlen($texto); $i++) {
        $h = ($h * 31 + ord($texto[$i])) % $casillas;
    }
    return $h;
}
// @fin

echo casilla('amor', 101), "\n", casilla('roma', 101), "\n";
