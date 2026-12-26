<?php

// @mostrar
function masFrecuentes(array $xs, int $k): array
{
    $cubetas = array_fill(0, count($xs) + 1, []); // $cubetas[$v]: los que salen $v veces
    foreach (array_count_values($xs) as $x => $v) $cubetas[$v][] = $x;
    return array_slice(array_merge(...array_reverse($cubetas)), 0, $k); // de más veces a menos
}
// @fin

echo implode(' ', masFrecuentes([5, 3, 5, 9, 3, 5, 7], 2)), "\n";
