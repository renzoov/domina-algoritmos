<?php

// @mostrar
function reparto(array $xs, bool $justa, int $i, array &$veces): void
{
    if ($i === count($xs)) { // $veces: cada orden y cuántas suertes llevan a él
        $orden = implode('', $xs);
        $veces[$orden] = ($veces[$orden] ?? 0) + 1;
        return;
    }
    for ($j = $justa ? $i : 0; $j < count($xs); $j++) { // la justa solo elige entre los que quedan
        $ys = $xs; // una copia: así no hay que deshacer
        [$ys[$i], $ys[$j]] = [$ys[$j], $ys[$i]];
        reparto($ys, $justa, $i + 1, $veces); // todas las suertes, no una al azar
    }
}
// @fin

foreach ([false, true] as $justa) {
    $veces = [];
    reparto([1, 2, 3], $justa, 0, $veces);
    ksort($veces);
    echo implode(' ', $veces), "\n";
}
