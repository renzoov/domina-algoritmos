<?php

// @mostrar
function corta(array $precios): array // $precios[$k]: lo que vale un trozo de k + 1 metros
{
    [$mejor, $primero, $n] = [[0], [0], count($precios)];
    for ($largo = 1; $largo <= $n; $largo++) {
        $mejor[$largo] = 0;
        for ($t = 1; $t <= $largo; $t++) {
            $valor = $precios[$t - 1] + $mejor[$largo - $t];
            if ($valor > $mejor[$largo]) {
                $mejor[$largo] = $valor;
                $primero[$largo] = $t; // se apunta el primer corte
            }
        }
    }
    $salida = [$mejor[$n]];
    for ($queda = $n; $queda > 0; $queda -= $primero[$queda]) $salida[] = $primero[$queda];
    return $salida;
}
// @fin

$ps = [1, 5, 8, 9, 10, 17, 17, 20];
echo implode(' ', corta($ps)), "\n";
