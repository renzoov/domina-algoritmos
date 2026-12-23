<?php

// @mostrar
function islas(array $mapa): int
{
    $inunda = function (int $f, int $c) use (&$inunda, &$mapa): void {
        if ($f < 0 || $f >= count($mapa) || $c < 0 || $c >= strlen($mapa[$f])) return;
        if ($mapa[$f][$c] !== '#') return; // agua, o ya inundada
        $mapa[$f][$c] = '.';
        $inunda($f - 1, $c);
        $inunda($f + 1, $c);
        $inunda($f, $c - 1);
        $inunda($f, $c + 1);
    };
    $cuantas = 0;
    for ($f = 0; $f < count($mapa); $f++) {
        for ($c = 0; $c < strlen($mapa[$f]); $c++) {
            if ($mapa[$f][$c] === '#') { // tierra nueva: otra isla
                $cuantas++;
                $inunda($f, $c);
            }
        }
    }
    return $cuantas;
}
// @fin

$m = ['##..#', '#...#', '..#..', '##.##'];
echo islas($m), "\n";
