<?php

// @mostrar
function llena(array $sacos, int $caben): int // cada saco: [valor, kilos]
{
    usort($sacos, fn($a, $b) => $b[0] / $b[1] <=> $a[0] / $a[1]); // más valor por kilo, antes
    $total = 0;
    foreach ($sacos as [$valor, $kilos]) {
        $lleva = min($kilos, $caben); // entero, o el trozo que quepa
        $total += intdiv($valor * $lleva, $kilos); // aquí sale exacto
        $caben -= $lleva;
    }
    return $total;
}
// @fin

$xs = [[50, 5], [40, 2], [18, 6], [60, 4]];
echo llena($xs, 10), "\n";
