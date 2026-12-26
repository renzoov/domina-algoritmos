<?php

// @mostrar
function comprueba(array $numeros, array $grupo, int $objetivo): bool // rápido: una pasada
{
    return array_sum(array_map(fn($i) => $numeros[$i], $grupo)) === $objetivo;
}

function busca(array $numeros, int $objetivo): array // lento: hasta 2^n grupos
{
    $total = 1 << count($numeros);
    for ($m = 0; $m < $total; $m++) { // cada número en binario es un grupo
        $grupo = array_filter(array_keys($numeros), fn($i) => $m >> $i & 1);
        if (comprueba($numeros, $grupo, $objetivo)) return [$grupo, $m + 1];
    }
    return [null, $total];
}
// @fin

$xs = [14, 23, 8, 31, 17, 42, 5, 29];
[$grupo, $probados] = busca($xs, 130);
echo implode(' ', array_map(fn($i) => $xs[$i], $grupo)), "\n$probados\n";
echo comprueba($xs, $grupo, 130) ? 'si' : 'no', "\n";
