<?php

// @mostrar
function comprime(string $t, string $letras): array
{
    $dic = array_flip(str_split($letras));
    $sale = [];
    $w = '';
    foreach (str_split($t) as $c) {
        if (isset($dic[$w . $c])) $w .= $c; // se alarga mientras se conozca
        else {
            $sale[] = $dic[$w];
            $dic[$w . $c] = count($dic); // entrada nueva: lo conocido y una letra más
            $w = $c;
        }
    }
    $sale[] = $dic[$w];
    return $sale;
}

function descomprime(array $codigos, string $letras): string
{
    $dic = str_split($letras);
    $sale = $w = $dic[array_shift($codigos)];
    foreach ($codigos as $k) {
        $e = $dic[$k] ?? $w . $w[0]; // el código que aún se está creando
        $sale .= $e;
        $dic[] = $w . $e[0]; // la misma entrada que creó el otro
        $w = $e;
    }
    return $sale;
}
// @fin

$c = comprime('ABABABA', 'AB');
echo implode(' ', $c), "\n";
echo descomprime($c, 'AB'), "\n";
