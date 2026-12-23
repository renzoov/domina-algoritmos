<?php

// @mostrar
function bolsas(array $cosas): array
{
    $halladas = [];
    decidir($cosas, 0, [], $halladas);
    return $halladas;
}

function decidir(array $cosas, int $k, array $bolsa, array &$halladas): void
{
    if ($k === count($cosas)) { // todo decidido
        $halladas[] = implode('+', $bolsa) ?: 'nada';
        return;
    }
    $bolsa[] = $cosas[$k]; // sí lo llevo
    decidir($cosas, $k + 1, $bolsa, $halladas);
    array_pop($bolsa); // deshacer
    decidir($cosas, $k + 1, $bolsa, $halladas); // no lo llevo
}
// @fin

$xs = ['pan', 'uva', 'sal'];
echo implode(' ', bolsas($xs)), "\n";
