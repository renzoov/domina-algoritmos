<?php

// @mostrar
function sigue(int $n): int // la «flecha» de n
{
    $s = 0;
    for (; $n > 0; $n = intdiv($n, 10)) $s += ($n % 10) ** 2;
    return $s;
}

function llegaAUno(int $n): bool
{
    $lento = $rapido = $n;
    do {
        $lento = sigue($lento);
        $rapido = sigue(sigue($rapido));
    } while ($lento !== $rapido); // siempre acaban en un ciclo
    return $lento === 1; // el del 1 se señala a sí mismo
}
// @fin

echo llegaAUno(19) ? 'si' : 'no', ' ', llegaAUno(4) ? 'si' : 'no', "\n";
