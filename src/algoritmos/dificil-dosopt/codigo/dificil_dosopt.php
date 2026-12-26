<?php

// @mostrar
function tramo(array $p, array $q): int // calles en cuadrícula
{
    return abs($p[0] - $q[0]) + abs($p[1] - $q[1]);
}

function largo(array $ruta): int // ida y vuelta
{
    $s = 0;
    foreach ($ruta as $i => $p) $s += tramo($p, $ruta[($i + 1) % count($ruta)]);
    return $s;
}

function aLaMasCercana(array $quedan): array
{
    $ruta = [array_shift($quedan)];
    while ($quedan) {
        $lejos = array_map(fn($q) => tramo(end($ruta), $q), $quedan);
        $ruta[] = array_splice($quedan, array_search(min($lejos), $lejos), 1)[0];
    }
    return $ruta;
}

function mejora(array $ruta): array
{
    do { // hasta que ningún cambio ayude
        $sigue = false;
        for ($i = 1; $i < count($ruta) - 1; $i++) {
            for ($j = $i + 1; $j < count($ruta); $j++) {
                $otra = $ruta;
                array_splice($otra, $i, $j - $i + 1, array_reverse(array_slice($ruta, $i, $j - $i + 1))); // un trozo, al revés
                if (largo($otra) < largo($ruta)) [$ruta, $sigue] = [$otra, true];
            }
        }
    } while ($sigue);
    return $ruta;
}
// @fin

$ruta = aLaMasCercana([[4, 4], [9, 3], [5, 1], [0, 2], [3, 1], [6, 2], [6, 1], [5, 0]]);
echo largo($ruta), ' ', largo(mejora($ruta)), "\n";
