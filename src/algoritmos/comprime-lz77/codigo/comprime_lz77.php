<?php

// @mostrar
const VENTANA = 32;
const MINIMO = 3;

function comprime(string $t): array
{
    $piezas = [];
    $n = strlen($t);
    for ($i = 0; $i < $n;) {
        $mejor = $atras = 0;
        for ($j = max(0, $i - VENTANA); $j < $i; $j++) { // cada comienzo ya leído
            $k = 0;
            while ($i + $k < $n && $t[$j + $k] === $t[$i + $k]) $k++;
            if ($k > $mejor) [$mejor, $atras] = [$k, $i - $j];
        }
        if ($mejor >= MINIMO) {
            $piezas[] = [$atras, $mejor]; // vuelve $atras y copia $mejor
            $i += $mejor;
        } else $piezas[] = $t[$i++]; // la letra tal cual
    }
    return $piezas;
}

function descomprime(array $piezas): string
{
    $sale = '';
    foreach ($piezas as $p) {
        if (is_string($p)) $sale .= $p;
        else for ($k = 0; $k < $p[1]; $k++) $sale .= $sale[-$p[0]]; // de una en una: puede pisarse
    }
    return $sale;
}
// @fin

$c = comprime('tres tristes tigres');
foreach ($c as $p) echo is_string($p) ? $p : "($p[0],$p[1])";
echo "\n", descomprime($c), "\n";
