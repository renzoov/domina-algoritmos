<?php

// @mostrar
$texto = 'año👍';
$largo = strlen($texto);                        // 8: cuenta bytes
$puntos = unpack('N*', iconv('UTF-8', 'UTF-32BE', $texto)); // un número por punto
$datos = str_split($texto);                     // un byte en cada casilla
// @fin
echo count($puntos), ' ', count($datos), "\n";
echo implode(' ', $puntos), "\n";
