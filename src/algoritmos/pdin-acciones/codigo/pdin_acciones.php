<?php

// @mostrar
function ganancia(array $precios): int
{
    $tengo = $vendo = -INF;
    $libre = 0;
    foreach ($precios as $p) {
        [$tengo, $vendo, $libre] = [
            max($tengo, $libre - $p), // la tenía, o la compro hoy
            $tengo + $p, // la vendo hoy
            max($libre, $vendo), // sigo sin nada, o descanso tras vender ayer
        ];
    }
    return max($vendo, $libre);
}
// @fin

echo ganancia([3, 5, 1, 4, 6, 2, 7]), "\n";
