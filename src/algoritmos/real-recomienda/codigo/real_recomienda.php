<?php

// @mostrar
function producto(array $a, array $b): int
{
    return array_sum(array_map(fn($x, $y) => $x * $y, $a, $b));
}

function parecido(array $a, array $b): float // 1: mismos gustos; 0: nada en común
{
    return producto($a, $b) / sqrt(producto($a, $a) * producto($b, $b));
}

function recomienda(array $notas, int $yo): array
{
    $gustos = array_map(fn($suyas) => parecido($notas[$yo], $suyas), $notas);
    unset($gustos[$yo]);
    $otro = array_search(max($gustos), $gustos);
    $nuevas = array_filter($notas[$otro], fn($p) => $notas[$yo][$p] === 0, ARRAY_FILTER_USE_KEY); // las que no he visto
    return [$otro, array_search(max($nuevas), $nuevas)];
}
// @fin

$notas = [[5, 4, 1, 0, 0], [1, 0, 5, 0, 4], [5, 5, 0, 3, 1], [0, 1, 4, 2, 5]];
[$otro, $pelicula] = recomienda($notas, 0);
echo $otro, ' ', (int) (parecido($notas[0], $notas[$otro]) * 100), ' ', $pelicula, "\n";
