<?php

// @mostrar
function trios(array $xs): array
{
    sort($xs);
    $sale = [];
    for ($f = 0; $f < count($xs) - 2; $f++) { // el primero, fijo
        if ($f > 0 && $xs[$f] === $xs[$f - 1]) continue; // ya se probó con este valor
        $i = $f + 1;
        $j = count($xs) - 1;
        while ($i < $j) {
            $suma = $xs[$f] + $xs[$i] + $xs[$j];
            if ($suma < 0) $i++;
            elseif ($suma > 0) $j--;
            else {
                $sale[] = [$xs[$f], $xs[$i], $xs[$j]];
                do $i++; while ($i < $j && $xs[$i] === $xs[$i - 1]); // salta los iguales
                $j--;
            }
        }
    }
    return $sale;
}
// @fin

foreach (trios([2, -1, 0, 1, -1, 2, -3]) as $t) echo implode(' ', $t), "\n";
