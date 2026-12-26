<?php

// @mostrar
function horas(array $sucesos): array
{
    [$reloj, $enViaje, $sale] = [[], [], []];
    foreach ($sucesos as [$maquina, $que, $mensaje]) {
        $antes = $reloj[$maquina] ?? 0;
        if ($que === 'recibe') $antes = max($antes, $enViaje[$mensaje]); // nunca antes de que lo enviaran
        $reloj[$maquina] = $antes + 1;
        if ($que === 'envia') $enViaje[$mensaje] = $antes + 1; // la hora viaja con el mensaje
        $sale[] = $antes + 1;
    }
    return $sale;
}
// @fin

echo implode(' ', horas([['A', 'algo', ''], ['A', 'envia', 'm1'], ['B', 'algo', ''], ['B', 'recibe', 'm1'],
    ['C', 'algo', ''], ['B', 'envia', 'm2'], ['C', 'recibe', 'm2']])), "\n";
