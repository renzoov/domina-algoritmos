<?php

// @mostrar
function masGente(array $visitas): array
{
    $cambios = [];
    foreach ($visitas as [$entra, $sale]) array_push($cambios, [$entra, 1], [$sale, -1]);
    sort($cambios); // a la misma hora, primero el -1: salen antes
    $dentro = $mejor = $cuando = 0;
    foreach ($cambios as [$hora, $x]) {
        $dentro += $x;
        if ($dentro > $mejor) [$mejor, $cuando] = [$dentro, $hora];
    }
    return [$mejor, $cuando];
}
// @fin

echo implode(' ', masGente([[9, 12], [10, 11], [11, 14], [11, 13], [13, 15]])), "\n";
