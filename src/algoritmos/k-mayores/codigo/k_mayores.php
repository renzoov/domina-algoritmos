<?php

// @mostrar
function kMayores(array $xs, int $k): array
{
    $m = array_slice($xs, 0, $k); // los k primeros, en un montículo de mínimos
    for ($i = intdiv($k, 2) - 1; $i >= 0; $i--) hundir($m, $i);
    foreach (array_slice($xs, $k) as $x) {
        if ($x > $m[0]) { // gana al peor de los elegidos
            $m[0] = $x;
            hundir($m, 0);
        }
    }
    return $m;
}

function hundir(array &$m, int $i): void
{
    while (2 * $i + 1 < count($m)) {
        $h = 2 * $i + 1;
        if ($h + 1 < count($m) && $m[$h + 1] < $m[$h]) $h++;
        if ($m[$i] <= $m[$h]) break;
        [$m[$i], $m[$h]] = [$m[$h], $m[$i]];
        $i = $h;
    }
}
// @fin

echo implode(' ', kMayores([5, 2, 9, 4, 7, 1, 8], 3)), "\n";
