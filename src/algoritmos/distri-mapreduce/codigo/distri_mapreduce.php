<?php

// @mostrar
function mapea(string $texto): array // una máquina, un texto
{
    return array_map(fn($palabra) => [$palabra, 1], explode(' ', $texto));
}

function reparte(array $parejas, int $maquinas): array // la misma palabra va siempre a la misma máquina
{
    $cajas = array_fill(0, $maquinas, []);
    foreach ($parejas as [$clave, $valor]) {
        $caja = array_sum(array_map(ord(...), str_split($clave))) % $maquinas;
        $cajas[$caja][$clave][] = $valor;
    }
    return $cajas;
}

function reduce(array $valores): int // una máquina, una palabra
{
    return array_sum($valores);
}

function cuenta(array $textos, int $maquinas): array
{
    $parejas = array_merge(...array_map(mapea(...), $textos));
    return array_merge(...array_map(fn($caja) => array_map(reduce(...), $caja), reparte($parejas, $maquinas)));
}
// @fin

$r = cuenta(['sol mar sol', 'mar luz', 'rio sol mar'], 2);
ksort($r);
foreach ($r as $palabra => $veces) echo "$palabra $veces\n";
