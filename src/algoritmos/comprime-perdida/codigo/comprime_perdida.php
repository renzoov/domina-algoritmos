<?php

// @mostrar
function redondea(array $tonos, int $paso): array
{
    return array_map(fn($x) => intdiv($x + intdiv($paso, 2), $paso) * $paso, $tonos); // al múltiplo más cercano
}

function mayorError(array $a, array $b): int
{
    return max(array_map(fn($x, $y) => abs($x - $y), $a, $b));
}
// @fin

$tonos = [98, 101, 97, 103, 180, 184, 181, 186];
$nuevos = redondea($tonos, 32);
echo implode(' ', $nuevos), "\n";
echo mayorError($tonos, $nuevos), "\n";
