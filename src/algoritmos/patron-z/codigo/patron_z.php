<?php

// @mostrar
function tablaZ(string $t): array
{
    $n = strlen($t);
    $z = array_fill(0, $n, 0);
    $z[0] = $n;
    $izq = $der = 0; // el tramo conocido que llega más lejos: [izq, der)
    for ($i = 1; $i < $n; $i++) {
        if ($i < $der) $z[$i] = min($der - $i, $z[$i - $izq]); // se copia lo que ya se sabe
        while ($i + $z[$i] < $n && $t[$z[$i]] === $t[$i + $z[$i]]) $z[$i]++; // se compara solo lo nuevo
        if ($i + $z[$i] > $der) [$izq, $der] = [$i, $i + $z[$i]];
    }
    return $z;
}
// @fin

echo implode(' ', tablaZ('ABABCABAB')), "\n";
