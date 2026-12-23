<?php

// @mostrar
$texto = 'sol,mar,luz';
$largo = strlen($texto);                       // 11 bytes
$tramo = substr($texto, 4, 3);                 // mar: desde 4, 3 letras
$donde = strpos($texto, 'mar');                // 4; false si no está
$grande = strtoupper($texto);                  // SOL,MAR,LUZ
$nuevo = str_replace('mar', 'rio', $texto);    // sol,rio,luz
$partes = explode(',', $texto);                // sol / mar / luz
$unido = implode('-', array_reverse($partes)); // luz-mar-sol
// @fin
echo "$largo\n$tramo\n$donde\n$grande\n$nuevo\n$unido\n";
