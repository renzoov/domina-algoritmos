<?php

// @mostrar
function huffman(array $veces): array
{
    $codigos = array_fill(0, count($veces), '');
    $grupos = array_map(fn($n, $i) => [$n, [$i]], $veces, array_keys($veces)); // cada letra, un grupo
    while (count($grupos) > 1) {
        sort($grupos); // con un montículo sería más rápido
        [[$n1, $izq], [$n2, $der]] = $grupos; // los dos más pequeños
        foreach ($izq as $i) $codigos[$i] = '0' . $codigos[$i];
        foreach ($der as $i) $codigos[$i] = '1' . $codigos[$i];
        $grupos = [...array_slice($grupos, 2), [$n1 + $n2, [...$izq, ...$der]]];
    }
    return $codigos;
}
// @fin

$xs = [45, 13, 12, 16, 9, 5];
echo implode(' ', huffman($xs)), "\n";
