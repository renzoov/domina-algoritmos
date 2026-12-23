<?php

// @mostrar
function espera(array $minutos): int
{
    $total = $reloj = 0;
    foreach ($minutos as $m) {
        $total += $reloj; // lo que ha esperado esta persona
        $reloj += $m;
    }
    return $total;
}
// @fin

$xs = [6, 1, 4, 2];
$ys = [1, 2, 4, 6];
echo espera($xs), "\n";
echo espera($ys), "\n";
