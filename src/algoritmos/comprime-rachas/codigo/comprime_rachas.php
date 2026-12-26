<?php

// @mostrar
function comprime(string $t): string
{
    $sale = '';
    for ($i = $j = 0; $i < strlen($t); $i = $j) {
        while ($j < strlen($t) && $t[$j] === $t[$i]) $j++; // la racha sigue
        $sale .= ($j - $i) . $t[$i]; // cuántas y cuál
    }
    return $sale;
}

function descomprime(string $c): string
{
    $sale = '';
    $veces = 0;
    foreach (str_split($c) as $x) {
        if (ctype_digit($x)) $veces = $veces * 10 + (int) $x; // puede tener varias cifras
        else {
            $sale .= str_repeat($x, $veces);
            $veces = 0;
        }
    }
    return $sale;
}
// @fin

$c = comprime('.....##....#');
echo $c, "\n";
echo descomprime($c), "\n";
