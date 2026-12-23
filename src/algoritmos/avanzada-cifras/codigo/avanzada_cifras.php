<?php

// @mostrar
function sinCuatro(int $n): int
{
    [$libres, $pegado] = [0, true]; // los que ya van por debajo, y si el límite sigue valiendo
    foreach (str_split((string) $n) as $letra) {
        $cifra = (int) $letra;
        $libres *= 9; // a los libres les vale cualquiera menos el 4
        if ($pegado) $libres += $cifra > 4 ? $cifra - 1 : $cifra; // las menores que la del límite, sin el 4
        $pegado = $pegado && $cifra !== 4;
    }
    return $pegado ? $libres + 1 : $libres; // el propio límite, si no lleva ningún 4
}
// @fin

echo sinCuatro(2745), "\n";
echo sinCuatro(1000000000), "\n";
