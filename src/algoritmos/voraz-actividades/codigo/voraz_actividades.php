<?php

// @mostrar
function elige(array $charlas): array
{
    usort($charlas, fn($a, $b) => $a[1] <=> $b[1]); // la que antes acaba
    $elegidas = [];
    $libre = 0; // desde cuándo estás libre
    foreach ($charlas as [$inicio, $fin]) {
        if ($inicio >= $libre) {
            $elegidas[] = "$inicio-$fin";
            $libre = $fin;
        }
    }
    return $elegidas;
}
// @fin

$xs = [[0, 6], [1, 4], [4, 8], [7, 9], [5, 11], [8, 12]];
echo implode(' ', elige($xs)), "\n";
