<?php

// @mostrar
function bastan(array $calles, int $k): bool
{
    if (!$calles) return true; // todas vigiladas
    if ($k === 0) return false;
    foreach ($calles[0] as $x) { // una punta u otra
        $quedan = array_values(array_filter($calles, fn($c) => !in_array($x, $c)));
        if (bastan($quedan, $k - 1)) return true;
    }
    return false;
}
// @fin

$calles = [[0, 1], [0, 2], [0, 3], [3, 4], [3, 5], [5, 6]];
echo bastan($calles, 2) ? 'si' : 'no', ' ', bastan($calles, 3) ? 'si' : 'no', "\n";
