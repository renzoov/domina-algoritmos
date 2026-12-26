<?php

// @mostrar
function hunde(array &$m, int $f, int $c): void
{
    if (($m[$f][$c] ?? '0') !== '1') return;
    $m[$f][$c] = '0';
    foreach ([[1, 0], [-1, 0], [0, 1], [0, -1]] as [$df, $dc]) hunde($m, $f + $df, $c + $dc);
}

function islas(array $mapa, bool $soloInteriores): int
{
    $m = array_map(str_split(...), $mapa); // una copia: se va a borrar
    $alto = count($m);
    $ancho = count($m[0]);
    if ($soloInteriores) { // primero, fuera las que tocan el borde
        for ($f = 0; $f < $alto; $f++) { hunde($m, $f, 0); hunde($m, $f, $ancho - 1); }
        for ($c = 0; $c < $ancho; $c++) { hunde($m, 0, $c); hunde($m, $alto - 1, $c); }
    }
    $cuantas = 0;
    for ($f = 0; $f < $alto; $f++) {
        for ($c = 0; $c < $ancho; $c++) {
            if ($m[$f][$c] === '1') { // una que no se había visto
                $cuantas++;
                hunde($m, $f, $c);
            }
        }
    }
    return $cuantas;
}
// @fin

$mapa = ['0000011', '0110001', '0100100', '0000100', '1000000'];
echo islas($mapa, false), ' ', islas($mapa, true), "\n";
