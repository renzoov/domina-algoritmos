<?php

// @mostrar
function casas(array $monedas): array
{
    $mejor = []; // $mejor[$i]: usando solo las casas 0 a $i
    foreach ($monedas as $i => $hay) {
        $sinElla = $mejor[$i - 1] ?? 0;
        $conElla = $hay + ($mejor[$i - 2] ?? 0);
        $mejor[] = max($sinElla, $conElla);
    }
    return $mejor;
}
// @fin

$xs = [6, 7, 1, 3, 8, 2, 4];
echo implode(' ', casas($xs)), "\n";
