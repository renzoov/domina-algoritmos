<?php

// @mostrar
function ordenes(array $letras): array
{
    $hallados = [];
    $usada = array_fill(0, count($letras), false);
    probar($letras, $usada, [], $hallados);
    return $hallados;
}

function probar(array $letras, array $usada, array $orden, array &$hallados): void
{
    if (count($orden) === count($letras)) {
        $hallados[] = implode('', $orden);
        return;
    }
    foreach ($letras as $i => $letra) {
        if ($usada[$i]) continue; // ya está puesta
        $usada[$i] = true; // elegir
        $orden[] = $letra;
        probar($letras, $usada, $orden, $hallados); // seguir
        array_pop($orden); // deshacer las dos cosas
        $usada[$i] = false;
    }
}
// @fin

$xs = ['A', 'B', 'C'];
echo implode(' ', ordenes($xs)), "\n";
