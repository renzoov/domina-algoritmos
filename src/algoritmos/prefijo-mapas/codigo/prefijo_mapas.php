<?php

// @mostrar
function equilibrado(array $bits): int
{
    $primera = [0 => -1]; // el balance 0 está antes de empezar
    $balance = $mejor = 0;
    foreach ($bits as $i => $b) {
        $balance += $b ? 1 : -1; // uno suma, cero resta
        $primera[$balance] ??= $i; // solo la primera vez: así sale más largo
        $mejor = max($mejor, $i - $primera[$balance]);
    }
    return $mejor;
}
// @fin

echo equilibrado([1, 0, 1, 1, 1, 0, 0]), "\n";
