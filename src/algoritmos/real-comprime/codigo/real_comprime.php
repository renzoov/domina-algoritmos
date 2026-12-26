<?php

// @mostrar
function diferencias(array $xs): array // cada uno, menos el anterior
{
    return array_map(fn($i) => $xs[$i] - ($xs[$i - 1] ?? 0), array_keys($xs));
}

function rachas(array $xs): array
{
    $sale = [];
    foreach ($xs as $x) {
        $n = count($sale);
        if ($n && $sale[$n - 1][0] === $x) $sale[$n - 1][1]++;
        else $sale[] = [$x, 1];
    }
    return $sale;
}

function recupera(array $rs): array // al revés, sin perder nada
{
    [$xs, $va] = [[], 0];
    foreach ($rs as [$d, $veces])
        for ($i = 0; $i < $veces; $i++) $xs[] = $va += $d;
    return $xs;
}
// @fin

$fila = [10, 12, 14, 16, 18, 20, 20, 20, 20];
echo count(rachas($fila)), "\n";
$rs = rachas(diferencias($fila));
echo implode(' ', array_map(fn($r) => "$r[0]x$r[1]", $rs)), "\n";
if (recupera($rs) !== $fila) echo "mal\n";
