<?php

// @mostrar
const NADA = 1_000_000_000;

function prepara(int $n, array $calles): array // una vez, con calma
{
    $d = array_fill(0, $n, array_fill(0, $n, NADA));
    foreach ($calles as [$a, $b, $km]) $d[$a][$b] = $d[$b][$a] = $km;
    for ($v = 0; $v < $n; $v++) // quita los cruces, del menos al más importante
        for ($a = $v + 1; $a < $n; $a++)
            for ($b = $v + 1; $b < $n; $b++) $d[$a][$b] = min($d[$a][$b], $d[$a][$v] + $d[$v][$b]); // y deja un atajo
    return $d;
}

function sube(array $d, int $desde): array // siempre a cruces más importantes
{
    $km = [$desde => 0];
    for ($v = $desde; $v < count($d); $v++) {
        if (!isset($km[$v])) continue;
        for ($w = $v + 1; $w < count($d); $w++)
            if ($d[$v][$w] < NADA) $km[$w] = min($km[$w] ?? NADA, $km[$v] + $d[$v][$w]);
    }
    return $km;
}
// @fin

$d = prepara(10, [[0, 5, 2], [5, 1, 3], [1, 7, 2], [7, 2, 4], [2, 8, 1], [8, 3, 3],
    [3, 6, 2], [6, 4, 1], [5, 6, 9], [4, 9, 2], [9, 0, 5], [7, 8, 4]]);
[$a, $b] = [sube($d, 0), sube($d, 3)];
echo min(array_map(fn($v) => $a[$v] + $b[$v], array_keys(array_intersect_key($a, $b)))), "\n"; // el mejor encuentro
echo count($a), ' ', count($b), "\n";
